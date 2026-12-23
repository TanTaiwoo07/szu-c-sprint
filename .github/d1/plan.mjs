// Shared by the offline checks and the Worker. The initial schema belongs to
// production and is never pushed onto the stack of reversible changes.
const baseline = {
  students: ['id', 'verifier', 'version', 'ciphertext', 'updated'],
  sessions: ['ticket', 'owner', 'expires'],
  math_progress: ['owner', 'course', 'version', 'ciphertext', 'updated'],
  ielts_progress: ['owner', 'course', 'version', 'ciphertext', 'updated'],
};
const types = new Set(['INTEGER', 'REAL', 'TEXT', 'BLOB']);
const slug = /^[a-z][a-z0-9]*(?:_[a-z0-9]+)*$/;
const reserved = /^(?:(?:sqlite|cf|cloudflare|d1|pragma)(?:_|$)|rowid$|oid$|dbstat$|main$|temp$)/;
const quote = name => '"' + name + '"';

function requireValid(ok, reason) {
  if (!ok) throw new Error(reason);
}

function fields(value, keys) {
  requireValid(value && typeof value === 'object' && !Array.isArray(value) &&
    Object.keys(value).length === keys.length && keys.every(k => Object.hasOwn(value, k)),
    'Missing or unsupported migration fields');
}

function identifier(value) {
  requireValid(typeof value === 'string' && value.length <= 63 && slug.test(value) && !reserved.test(value),
    'Invalid or reserved identifier');
  return value;
}

function columnList(columns, parse) {
  requireValid(Array.isArray(columns) && columns.length > 0 && columns.length <= 100, 'Invalid column list');
  const names = Array.from(columns, parse);
  requireValid(new Set(names).size === names.length, 'Duplicate column');
  return names;
}

export function compile(plan) {
  requireValid(Array.isArray(plan) && plan.length > 0 && plan.length <= 9999, 'Expected an ordered migration plan');
  const tables = new Map(Object.entries(baseline).map(([table, names]) => [table, new Set(names)]));
  const objects = new Set([...tables.keys(), 'expiry', 'signed_in']);
  const stack = [];
  const steps = [];

  for (let i = 0; i < plan.length; i++) {
    fields(plan[i], ['name', 'change']);
    const { name, change } = plan[i];
    const prefix = String(i + 1).padStart(4, '0') + '_';
    requireValid(typeof name === 'string' && name.startsWith(prefix) && name.endsWith('.json') &&
      name.length <= 73 && slug.test(name.slice(prefix.length, -5)), 'Expected migration ' + prefix + '<name>.json');
    if (i === 0) {
      fields(change, ['op']);
      requireValid(name === '0001_history.json' && change.op === 'history', 'The first migration is fixed');
      steps.push({ name, sql: null, guard: null });
      continue;
    }

    if (change?.op === 'undo') {
      fields(change, ['op', 'target']);
      const last = stack.pop();
      requireValid(last && change.target === last.name, 'Only the latest active change can be undone');
      last.remove();
      steps.push({ name, sql: last.inverse, guard: last.guard });
      continue;
    }

    const table = identifier(change?.table);
    const columns = tables.get(table);
    const target = quote(table);
    let sql;
    if (change.op === 'create_table') {
      const keyed = Object.hasOwn(change, 'primaryKey');
      fields(change, keyed ? ['op', 'table', 'columns', 'primaryKey'] : ['op', 'table', 'columns']);
      requireValid(!objects.has(table), 'Table or index already exists');
      const names = columnList(change.columns, col => {
        fields(col, ['name', 'type']);
        requireValid(types.has(col.type), 'Invalid column type');
        return identifier(col.name);
      });
      if (keyed) requireValid(names.includes(change.primaryKey), 'Unknown primary key column');
      const definitions = change.columns.map(col => quote(col.name) + ' ' + col.type +
        (keyed && col.name === change.primaryKey ? ' PRIMARY KEY NOT NULL' : ''));
      sql = 'CREATE TABLE ' + target + ' (' + definitions.join(', ') + ')';
      tables.set(table, new Set(names));
      objects.add(table);
      stack.push({
        name, inverse: 'DROP TABLE ' + target,
        guard: 'SELECT NOT EXISTS (SELECT 1 FROM ' + target + ') AS ok',
        remove() { tables.delete(table); objects.delete(table); },
      });
    } else if (change.op === 'add_column') {
      fields(change, ['op', 'table', 'name', 'type']);
      const column = identifier(change.name);
      requireValid(types.has(change.type), 'Invalid column type');
      requireValid(columns && !columns.has(column) && columns.size < 100, 'Cannot add column to this table');
      sql = 'ALTER TABLE ' + target + ' ADD COLUMN ' + quote(column) + ' ' + change.type;
      columns.add(column);
      stack.push({
        name, inverse: 'ALTER TABLE ' + target + ' DROP COLUMN ' + quote(column),
        guard: 'SELECT NOT EXISTS (SELECT 1 FROM ' + target + ' WHERE ' + target + '.' +
          quote(column) + ' IS NOT NULL) AS ok',
        remove() { columns.delete(column); },
      });
    } else if (change.op === 'create_index') {
      fields(change, ['op', 'table', 'name', 'columns']);
      const index = identifier(change.name);
      requireValid(!objects.has(index), 'Table or index already exists');
      const names = columnList(change.columns, identifier);
      requireValid(columns && names.every(c => columns.has(c)), 'Unknown index table or column');
      sql = 'CREATE INDEX ' + quote(index) + ' ON ' + target + ' (' + names.map(quote).join(', ') + ')';
      objects.add(index);
      stack.push({
        name, inverse: 'DROP INDEX ' + quote(index), guard: null,
        remove() { objects.delete(index); },
      });
    } else {
      throw new Error('Unsupported migration operation');
    }
    steps.push({ name, sql, guard: null });
  }
  return steps;
}
