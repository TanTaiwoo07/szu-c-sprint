import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { migrate, Stop } from './engine.mjs';
import { simulate } from './local.mjs';
import { baseline, inventory, records } from './schema.mjs';

const schema = readFileSync(new URL('../../worker/schema.sql', import.meta.url), 'utf8');
const history = { name: '0001_history.json', change: { op: 'history' } };
const column = { name: '0002_notes.json', change: { op: 'add_column', table: 'students', name: 'notes', type: 'TEXT' } };
const index = { name: '0003_index.json', change: { op: 'create_index', table: 'students', name: 'notes_index', columns: ['notes'] } };
const undo = (n, step) => ({ name: '000' + n + '_undo.json', change: { op: 'undo', target: step.name } });
const sha = 'a'.repeat(40);
const bookmark = '00000001-00000002-00000003-00000004';

async function manifest(...changes) {
  const plan = [history, ...changes];
  const db = new DatabaseSync(':memory:');
  try {
    db.exec(schema);
    return { mode: 'apply', sha, plan, hashes: await simulate(db, plan) };
  } finally {
    db.close();
  }
}

function fixture(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  db.exec(schema);
  db.exec(`
    INSERT INTO students VALUES ('id','verifier',1,'old-c',100);
    INSERT INTO sessions VALUES ('ticket','id',9000000000000);
    INSERT INTO math_progress VALUES ('id','calc',2,'old-calc',101), ('id','la',3,'old-la',102);
    INSERT INTO ielts_progress VALUES ('id','ielts',4,'old-ielts',103);
  `);
  const data = () => ['students', 'sessions', 'math_progress', 'ielts_progress']
    .map(table => db.prepare('SELECT * FROM ' + table + ' ORDER BY rowid').all());
  const events = [];
  const backups = new Map();
  const faults = {};
  // D1 prepares each SQL statement on the server in batch order. A later
  // statement can reference a table created by an earlier statement.
  const session = {
    prepare(sql) {
      return {
        sql, args: [],
        bind(...args) { return { sql, args }; },
        all() { return { results: db.prepare(sql).all() }; },
      };
    },
    getBookmark() { return faults.noBookmark ? null : bookmark; },
    async batch(statements) {
      events.push('batch');
      db.exec('BEGIN');
      try {
        for (const { sql, args } of statements) db.prepare(sql).run(...args);
        db.exec('COMMIT');
      } catch (error) {
        db.exec('ROLLBACK');
        throw error;
      }
      if (faults.loseReply) throw new Error('Lost response after commit');
      return statements.map(() => ({ success: true }));
    },
  };
  const env = {
    DB: { withSession(mode) { assert.equal(mode, 'first-primary'); return session; } },
    RECOVERY: {
      async put(key, value, options) {
        await Promise.resolve();
        if (faults.noBackup) throw new Error('KV unavailable');
        backups.set(key, { ...JSON.parse(value), ttl: options.expirationTtl });
        events.push('backup');
        faults.afterBackup?.();
      },
    },
  };
  return { db, env, events, backups, faults, data };
}

test('first deployment saves its recovery point outside D1 before creating the ledger', async t => {
  const { db, env, events, backups, data } = fixture(t);
  const before = data();
  const input = await manifest();
  const result = await migrate(input, env);
  assert.equal(result.applied, 1);
  assert.equal(result.version, 1);
  assert.deepEqual(events, ['backup', 'batch']);
  const row = db.prepare('SELECT * FROM _szu_migrations').get();
  assert.equal(row.name, history.name);
  assert.equal(row.revision, sha);
  assert.match(row.recovery_key, /^before\//);
  assert.deepEqual(backups.get(row.recovery_key), {
    database: 'szu-c-progress', bookmark, utc: result.backupUtc, sha, from: 0, to: 1,
    schema: baseline, ttl: 7 * 24 * 3600,
  });
  assert.deepEqual(data(), before);
  for (const mode of ['apply', 'verify']) {
    assert.deepEqual(await migrate({ ...input, mode }, env), { applied: 0, version: 1 });
  }
  assert.deepEqual(events, ['backup', 'batch']);
});

test('missing recovery point, KV outage and verify with pending changes never write', async t => {
  const { env, db, faults, events } = fixture(t);
  const input = await manifest(column);
  const before = db.prepare(inventory).all();
  await assert.rejects(migrate({ ...input, mode: 'verify' }, env), /unapplied/);
  faults.noBookmark = true;
  await assert.rejects(migrate(input, env), /recovery point unavailable/);
  faults.noBookmark = false;
  faults.noBackup = true;
  await assert.rejects(migrate(input, env), /persist recovery point/);
  assert.deepEqual(events, []);
  assert.deepEqual(db.prepare(inventory).all(), before);
});

test('rewriting or removing applied migrations, schema drift and ledger tampering stop before backup', async t => {
  const { db, env, events } = fixture(t);
  const applied = await manifest(column);
  await migrate(applied, env);
  const rewrite = { ...column, change: { ...column.change, type: 'BLOB' } };
  await assert.rejects(migrate(await manifest(rewrite), env), /history mismatch/);
  await assert.rejects(migrate(await manifest(), env), /history mismatch/);
  db.exec('CREATE INDEX drift ON students (version)');
  await assert.rejects(migrate(applied, env), /unexpected live schema/);
  db.exec("DROP INDEX drift; UPDATE _szu_migrations SET digest='modified' WHERE seq=1");
  await assert.rejects(migrate(applied, env), /history mismatch/);
  assert.deepEqual(events, ['backup', 'batch']);
});

test('guard failure rolls back earlier DDL and ledger changes while retaining a concurrent write', async t => {
  const { db, env, events, faults } = fixture(t);
  await migrate(await manifest(column, index), env);
  const before = db.prepare(records).all();
  faults.afterBackup = () => db.exec("UPDATE students SET notes='', ciphertext='new-c', version=2");
  const rollback = await manifest(column, index, undo(4, index), undo(5, column));
  await assert.rejects(migrate(rollback, env), /batch failed/);
  assert.deepEqual(events, ['backup', 'batch', 'backup', 'batch']);
  assert.deepEqual(db.prepare(records).all(), before);
  const row = db.prepare('SELECT * FROM students INDEXED BY notes_index').get();
  assert.equal(row.notes, '');
  assert.equal(row.ciphertext, 'new-c');
  assert.equal(row.version, 2);
});

test('undoing an unused column preserves progress saved after the first migration', async t => {
  const { db, env, data, backups } = fixture(t);
  const expected = data();
  Object.assign(expected[2].find(row => row.course === 'la'), { ciphertext: 'new-la', version: 9 });
  await migrate(await manifest(column), env);
  db.exec("UPDATE math_progress SET ciphertext='new-la', version=9 WHERE course='la'");
  const result = await migrate(await manifest(column, undo(3, column)), env);
  assert.equal(result.applied, 1);
  assert.equal(result.version, 3);
  assert.equal(backups.size, 2);
  assert.deepEqual(data(), expected);
});

test('a new row in a migration-created table blocks undo, even when all fields are null', async t => {
  const { db, env } = fixture(t);
  const table = {
    name: '0002_notes.json',
    change: { op: 'create_table', table: 'notes', columns: [{ name: 'body', type: 'TEXT' }] },
  };
  await migrate(await manifest(table), env);
  db.exec('INSERT INTO notes DEFAULT VALUES');
  const rollback = await manifest(table, undo(3, table));
  await assert.rejects(migrate(rollback, env), /batch failed/);
  assert.equal(db.prepare('SELECT count(*) AS n FROM notes').get().n, 1);
  assert.equal(db.prepare(records).all().length, 2);
});

test('a lost commit response is reconciled from history without replaying DDL', async t => {
  const { env, db, faults, events } = fixture(t);
  const input = await manifest(column, index);
  faults.loseReply = true;
  await assert.rejects(migrate(input, env), Stop);
  assert.equal(db.prepare(records).all().length, 3);
  assert.deepEqual(await migrate(input, env), { applied: 0, version: 3 });
  assert.deepEqual(events, ['backup', 'batch']);
});
