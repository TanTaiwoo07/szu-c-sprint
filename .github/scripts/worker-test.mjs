// Usage: node .github/scripts/worker-test.mjs worker (Node 24)
// Exercise the actual request handler with synthetic data and an in-memory D1 stand-in.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { pathToFileURL } from 'node:url';
import { readPlan, simulate } from '../d1/local.mjs';

const dir = resolve(process.argv[2] || 'worker');
globalThis.fetch = () => { throw Error('Unexpected network request in offline test'); };
const { default: worker } = await import(pathToFileURL(resolve(dir, 'worker.mjs')));
const db = new DatabaseSync(':memory:');
db.exec('PRAGMA foreign_keys = ON;');
db.exec(readFileSync(resolve(dir, 'schema.sql'), 'utf8'));

const DB = {
  prepare(sql) {
    const stmt = db.prepare(sql);
    return {
      bind: (...args) => ({
        first(column) {
          const row = stmt.get(...args);
          return (column ? row?.[column] : row) ?? null;
        },
        run: () => ({ meta: { changes: stmt.run(...args).changes } }),
      }),
    };
  },
  batch(statements) {
    db.exec('BEGIN');
    try {
      const results = statements.map(s => s.run());
      db.exec('COMMIT');
      return results;
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  },
};
const allow = { limit: () => ({ success: true }) };
const env = {
  DB, AUTH_LIMIT: allow, WRITE_LIMIT: allow, REG_LIMIT: allow,
  SITE: 'https://github.example', PAGES_SITE: 'https://pages.example',
  IELTS_SITE: 'https://english.example',
};

// Health probes must not query D1 or consume any user's rate limit.
const probeBindings = {
  DB: { prepare() { throw Error('Unexpected health query'); } },
  ...Object.fromEntries(['AUTH_LIMIT', 'REG_LIMIT', 'WRITE_LIMIT'].map(key =>
    [key, { limit() { throw Error('Unexpected health rate limit'); } }])),
};
for (const missing of [null, ...Object.keys(probeBindings)]) {
  const bindings = { ...probeBindings };
  if (missing) delete bindings[missing];
  for (const method of ['HEAD', 'GET']) {
    const response = await worker.fetch(new Request('https://sync.example/health', { method }), bindings);
    assert.equal(response.status, missing ? 503 : 200);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    if (method === 'HEAD') assert.equal(response.body, null);
    else assert.deepEqual(await response.json(), { service: 'szu-c-sprint', ok: !missing });
  }
}

// Seed the previous storage format directly. Registering through the new handler
// alone would miss changes that break existing accounts or invalidate sessions.
const hash = s => createHash('sha256').update(s).digest('hex');
const credentials = { id: hash('student'), proof: hash('proof') };
const { id, proof } = credentials;
const verifier = hash('auth:' + id + ':' + proof);
const oldToken = hash('existing session');
const courses = ['', 'calc', 'la', 'ielts'];
const blob = label => Buffer.from('opaque test data for saved study progress ' + label).toString('base64');
const snapshots = {};
for (const [i, course] of courses.entries()) {
  const version = 11 + i, ciphertext = blob('old-' + course), updated = 1700000000000 + i;
  snapshots[course] = { version, ciphertext, updated };
  if (!course) {
    db.prepare('INSERT INTO students (id,verifier,version,ciphertext,updated) VALUES (?,?,?,?,?)')
      .run(id, verifier, version, ciphertext, updated);
  } else {
    const table = course === 'ielts' ? 'ielts_progress' : 'math_progress';
    db.prepare(`INSERT INTO ${table} (owner,course,version,ciphertext,updated) VALUES (?,?,?,?,?)`)
      .run(id, course, version, ciphertext, updated);
  }
}
db.prepare('INSERT INTO sessions (ticket,owner,expires) VALUES (?,?,?)')
  .run(hash('ticket:' + oldToken), id, Date.now() + 3600000);

// Run the entire upgrade on data written by a previous version of the Worker.
await simulate(db, readPlan(dir));

async function call(course, action, token, body = {}, status = 200, origin = env.PAGES_SITE) {
  const path = '/v1/' + (course ? course + '/' : '') + action;
  const headers = { origin, 'content-type': 'application/json' };
  if (token) headers.authorization = 'Bearer ' + token;
  const res = await worker.fetch(new Request('https://sync.example' + path, {
    method: 'POST', headers, body: JSON.stringify(body),
  }), env);
  assert.equal(res.status, status, `${path}: expected ${status}, got ${res.status}`);
  assert.equal(res.headers.get('access-control-allow-origin'), status === 403 ? null : origin);
  assert.equal(res.headers.get('cache-control'), 'no-store');
  return res.json();
}

async function checkSnapshots(token, origin) {
  for (const course of courses) {
    assert.deepEqual(await call(course, 'read', token, {}, 200, origin), snapshots[course]);
  }
}

await checkSnapshots(oldToken, env.SITE);
for (const course of courses) {
  assert.deepEqual(await call(course, 'read', null, {}, 401), { error: 'session' });
  await call(course, 'save', null, snapshots[course], 401);
  await call(course, 'save', oldToken, snapshots[course], 403, 'https://other.example');
  const current = snapshots[course];
  assert.deepEqual(await call(course, 'read', oldToken, { version: current.version }),
    { ...current, ciphertext: null });
}
assert.deepEqual(await call('ielts', 'read', oldToken, {}, 200, env.IELTS_SITE), snapshots.ielts);
await call('calc', 'read', oldToken, {}, 403, env.IELTS_SITE);
await call('', 'login', null, { id, proof: hash('wrong') }, 401);
await call('', 'register', null, credentials, 409);
const { token, expires, ...first } = await call('', 'login', null, credentials);
assert.match(token, /^[a-f0-9]{64}$/);
assert.ok(expires > Date.now());
assert.deepEqual(first, snapshots['']);
await checkSnapshots(token, env.PAGES_SITE);

for (const course of courses) {
  const previous = snapshots[course];
  const ciphertext = blob('new-' + course);
  const saved = await call(course, 'save', token, { version: previous.version, ciphertext });
  assert.equal(saved.version, previous.version + 1);
  assert.ok(saved.updated > previous.updated);
  snapshots[course] = { ...saved, ciphertext };
  // A second device must receive the current snapshot, never overwrite it.
  assert.deepEqual(await call(course, 'save', oldToken, previous, 409), snapshots[course]);
  await checkSnapshots(oldToken, env.SITE);
}
await call('', 'logout', token);
await call('la', 'read', token, {}, 401);
await checkSnapshots(oldToken, env.PAGES_SITE);
assert.equal(db.prepare('SELECT verifier FROM students WHERE id=?').get(id).verifier, verifier);
assert.deepEqual(db.prepare('PRAGMA foreign_key_check').all(), []);
db.close();
console.log('Offline sync checks passed: existing login and session, origins, four snapshots and conflicts.');
