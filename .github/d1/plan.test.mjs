import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { compile } from './plan.mjs';

const base = { name: '0001_history.json', change: { op: 'history' } };
const table = {
  op: 'create_table', table: 'notes', primaryKey: 'id',
  columns: [{ name: 'id', type: 'INTEGER' }, { name: 'body', type: 'TEXT' }],
};
const column = { op: 'add_column', table: 'students', name: 'nickname', type: 'TEXT' };
const index = { op: 'create_index', name: 'idx_students_updated', table: 'students', columns: ['updated', 'version'] };
const undo = n => ({ op: 'undo', target: String(n).padStart(4, '0') + '_step.json' });
const plan = (...changes) => [base, ...changes.map((change, i) =>
  ({ name: String(i + 2).padStart(4, '0') + '_step.json', change }))];
const reject = (...changes) => assert.throws(() => compile(plan(...changes)));
function fixture(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  db.exec(readFileSync(new URL('../../worker/schema.sql', import.meta.url), 'utf8'));
  db.exec("INSERT INTO students(id, verifier, version, ciphertext, updated) VALUES ('s', 'test', 8, 'old', 1)");
  return db;
}

test('history is a fixed non-executable marker and filenames are consecutive', () => {
  assert.deepEqual(compile([base]), [{ name: base.name, sql: null, guard: null }]);
  for (const bad of [null, [], {}, [null], [base, base], [{ ...base, name: '0001_init.json' }],
    [{ ...base, change: column }], [{ ...base, change: { op: 'history', sql: 'raw' } }],
    [base, { name: '0002_ok.json', change: column, sql: 'raw' }]]) {
    assert.throws(() => compile(bad));
  }
  for (const name of ['0000_x.json', '0003_x.json', '002_x.json', '0002_.json', '0002_../x.json',
    '0002_x.sql', '0002_x.json\n', '0002_x.json.json', '0002_' + 'a'.repeat(64) + '.json']) {
    assert.throws(() => compile([base, { name, change: column }]));
  }
  reject(base.change);
  reject(undo(1));
  reject({ op: 'undo', target: base.name });
});

test('rejects arbitrary SQL, extra options, duplicate or unknown identifiers', () => {
  for (const bad of [null, {}, 'DELETE FROM students', { op: 'raw', sql: 'SELECT 1' },
    { op: 'drop_table', table: 'students' }, { op: 'drop_column', table: 'students', name: 'id' },
    { ...column, type: 'TEXT DEFAULT 1' }, { ...column, type: 'BOOLEAN' }, { ...column, notNull: true },
    { ...column, default: 'test' }, { ...column, table: 'unknown' }, { ...column, name: 'verifier' },
    { ...table, primaryKey: 'unknown' }, { ...table, columns: [] },
    { ...table, columns: [{ name: 'i', type: 'REAL', references: 'students' }] },
    { ...table, columns: [{ name: 'i', type: 'INTEGER; DELETE FROM students;' }] },
    { ...table, columns: [table.columns[0], table.columns[0]] },
    { ...index, unique: true }, { ...index, table: 'missing' }, { ...index, columns: ['missing'] },
    { ...index, columns: ['id', 'id'] }, { ...index, columns: [] }, { ...index, where: '1' }]) reject(bad);
  for (const name of ['expiry', 'signed_in', 'students', 'sessions', 'math_progress', 'ielts_progress']) {
    reject({ ...index, name });
    reject({ ...table, table: name });
  }
  for (const name of ['', 'Students', 'idx; DROP TABLE students', 'id" DESC', 'sqlite_master',
    'sqlite_sequence', 'd1_migrations', '_szu_migrations', '_cf_KV', 'rowid', 'oid', 'name\n', '__proto__']) {
    reject({ ...column, name });
    reject({ ...index, name });
    reject({ ...table, table: name });
    reject({ ...table, columns: [{ name, type: 'TEXT' }], primaryKey: name });
  }
  reject(column, column);
  reject(index, { ...table, table: index.name });
  reject(table, { ...index, name: table.table });
});

test('undo targets only the active stack top and keeps later compilation consistent', () => {
  const nickIndex = { ...index, columns: ['nickname'] };
  reject(column, nickIndex, undo(2));
  reject(column, undo(2), undo(2));
  reject(column, undo(2), undo(3));
  reject(column, undo(2), nickIndex);
  reject(table, undo(2), { ...column, table: 'notes' });
  reject(column, { ...undo(2), target: '0002_different.json' });
  reject(column, { ...undo(2), sql: 'raw' });
  const steps = compile(plan(column, nickIndex, undo(3), undo(2), column, nickIndex));
  assert.equal(steps[3].sql, 'DROP INDEX "idx_students_updated"');
  assert.equal(steps[3].guard, null);
  assert.equal(steps[4].sql, 'ALTER TABLE "students" DROP COLUMN "nickname"');
  assert.equal(steps[1].sql, steps[5].sql);
  assert.equal(steps[2].sql, steps[6].sql);
});

test('index round trip keeps existing data and baseline indexes intact', t => {
  const db = fixture(t);
  const [ , add, remove ] = compile(plan(index, undo(2)));
  const indexes = () => db.prepare("SELECT name FROM sqlite_schema WHERE type='index' ORDER BY name").all();
  const before = indexes();
  db.exec(add.sql);
  assert.equal(indexes().length, before.length + 1);
  db.exec(remove.sql);
  assert.deepEqual(indexes(), before);
  assert.equal(db.prepare("SELECT ciphertext FROM students WHERE id='s'").get().ciphertext, 'old');
});

test('undo guards reject any new column value including empty strings, zeros and empty blobs', t => {
  const db = fixture(t);
  for (const [type, value] of [['TEXT', ''], ['INTEGER', 0], ['REAL', 0], ['BLOB', Buffer.alloc(0)]]) {
    const [, add, remove] = compile(plan({ ...column, type }, undo(2)));
    db.exec(add.sql);
    const guard = () => db.prepare(remove.guard).get().ok;
    assert.equal(guard(), 1);
    db.prepare('UPDATE students SET nickname=?').run(value);
    assert.equal(guard(), 0);
    db.exec('UPDATE students SET nickname=NULL');
    assert.equal(guard(), 1);
    db.exec(remove.sql);
    assert.equal(db.prepare('SELECT version FROM students').get().version, 8);
  }
});

test('a single row, even one containing only nulls, blocks table removal', t => {
  const db = fixture(t);
  const [, add, remove] = compile(plan(table, undo(2)));
  db.exec(add.sql);
  const guard = () => db.prepare(remove.guard).get().ok;
  assert.equal(guard(), 1);
  db.exec('INSERT INTO notes DEFAULT VALUES');
  assert.equal(guard(), 0);
  db.exec('DELETE FROM notes');
  assert.equal(guard(), 1);
  db.exec(remove.sql);
  const plain = { op: 'create_table', table: 'notes', columns: table.columns };
  db.exec(compile(plan(plain))[1].sql);
  db.exec('INSERT INTO notes DEFAULT VALUES');
  assert.equal(guard(), 0);
});
