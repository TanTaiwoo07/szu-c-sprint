import { compile } from './plan.mjs';

export const baseline = '8a5c83d14a0b44af919f9a3722f7c22abab4cadf629aeee44a454d02273a6180';
export const history = `CREATE TABLE _szu_migrations (
  seq INTEGER PRIMARY KEY NOT NULL,
  name TEXT NOT NULL UNIQUE,
  digest TEXT NOT NULL,
  revision TEXT NOT NULL,
  applied_at TEXT NOT NULL,
  recovery_key TEXT NOT NULL,
  safe INTEGER NOT NULL CHECK(safe=1)
)`;
export const inventory = "SELECT name, sql FROM sqlite_master WHERE sql IS NOT NULL AND name NOT GLOB 'sqlite_*' AND name NOT GLOB '_cf_*' ORDER BY name";
export const records = 'SELECT seq,name,digest FROM _szu_migrations ORDER BY seq';

export async function digest(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('');
}

export function fingerprint(rows) {
  return digest(JSON.stringify(rows.map(({ name, sql }) => [name, sql.replace(/\s+/g, ' ').trim()])));
}

export async function stepsFor(plan) {
  return Promise.all(compile(plan).map(async step => ({
    ...step, sql: step.sql ?? history,
    digest: await digest(JSON.stringify([step.name, step.sql ?? history, step.guard])),
  })));
}

// The guard and DDL execute in the same transaction. A failed guard violates CHECK(safe=1).
export function batchFor(steps, from, sha, key, timestamp) {
  const batch = [];
  for (let i = from; i < steps.length; i++) {
    const { name, digest, sql, guard } = steps[i];
    if (!i) batch.push([history]);
    batch.push([
      'INSERT INTO _szu_migrations (seq,name,digest,revision,applied_at,recovery_key,safe) VALUES (?,?,?,?,?,?,'
        + (guard ? '(' + guard + ')' : '1') + ')',
      i + 1, name, digest, sha, timestamp, key,
    ]);
    if (i) batch.push([sql]);
  }
  return batch;
}
