import { baseline, batchFor, fingerprint, inventory, stepsFor, records } from './schema.mjs';

export class Stop extends Error {}
function check(ok, reason) { if (!ok) throw new Stop(reason); }

export async function migrate({ sha, mode, plan, hashes }, env) {
  check(mode === 'apply' || mode === 'verify', 'bad mode');
  check(/^[0-9a-f]{40}$/.test(sha) && Array.isArray(plan) && Array.isArray(hashes)
    && hashes.length === plan.length + 1 && hashes[0] === baseline, 'invalid plan');
  const steps = await stepsFor(plan);
  const db = env.DB.withSession('first-primary');

  async function inspect() {
    const { results: schema } = await db.prepare(inventory).all();
    const hasHistory = schema.some(row => row.name === '_szu_migrations');
    const applied = hasHistory ? (await db.prepare(records).all()).results : [];
    check(!hasHistory || applied.length > 0, 'empty migration ledger');
    check(applied.every(({ seq, name, digest }, i) =>
      seq === i + 1 && steps[i]?.name === name && steps[i]?.digest === digest),
      'history mismatch: never remove or rewrite an applied migration');
    check(await fingerprint(schema) === hashes[applied.length], 'unexpected live schema');
    check(!(await db.prepare('PRAGMA foreign_key_check').all()).results.length, 'foreign key check failed');
    return applied.length;
  }

  const from = await inspect();
  if (from === steps.length) return { applied: 0, version: from };
  check(mode === 'apply', 'unapplied migrations: finish the schema workflow first');
  check(steps.length - from <= 20, 'too many pending migrations');

  // D1 Time Travel continuously backs up the database. Save its exact restore
  // point OUTSIDE that database before attempting any write, including undo.
  const bookmark = db.getBookmark();
  check(typeof bookmark === 'string' && /^[0-9a-f]+(-[0-9a-f]+){3,}$/i.test(bookmark), 'D1 recovery point unavailable');
  const utc = new Date().toISOString();
  const key = 'before/' + utc + '-' + crypto.randomUUID();
  const backup = { database: 'szu-c-progress', bookmark, utc, sha, from, to: steps.length, schema: hashes[from] };
  try {
    await env.RECOVERY.put(key, JSON.stringify(backup), { expirationTtl: 7 * 24 * 3600 });
  } catch { throw new Stop('could not persist recovery point'); }

  // D1 rolls the whole batch back on a constraint, guard or DDL failure.
  // Never retry an ambiguous result blindly: inspect the ledger on the next run.
  const sql = batchFor(steps, from, sha, key, utc);
  const statements = sql.map(([query, ...args]) => {
    const statement = db.prepare(query);
    return args.length ? statement.bind(...args) : statement;
  });
  try {
    const results = await db.batch(statements);
    check(results.length === sql.length && results.every(r => r.success), 'batch failed');
  } catch { throw new Stop('batch failed or result unknown: check ledger and undo guards'); }
  check(await inspect() === steps.length, 'incomplete migration');
  return { applied: steps.length - from, version: steps.length, backupUtc: utc };
}
