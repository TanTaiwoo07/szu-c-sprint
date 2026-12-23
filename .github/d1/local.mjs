import { DatabaseSync } from 'node:sqlite';
import { readdirSync, readFileSync, lstatSync } from 'node:fs';
import { join } from 'node:path';
import { baseline, batchFor, fingerprint, inventory, stepsFor } from './schema.mjs';

export function readPlan(dir = 'worker') {
  const folder = join(dir, 'migrations');
  return readdirSync(folder).filter(name => name.endsWith('.json')).sort().map(name => {
    const path = join(folder, name);
    if (!lstatSync(path).isFile()) throw Error('Expected a regular migration file');
    return { name, change: JSON.parse(readFileSync(path, 'utf8')) };
  });
}

export async function simulate(db, plan) {
  const schema = () => fingerprint(db.prepare(inventory).all());
  const hashes = [await schema()];
  if (hashes[0] !== baseline) throw Error('worker/schema.sql is the existing baseline. Append a numbered change in worker/migrations/.');
  const steps = await stepsFor(plan);
  for (let i = 0; i < steps.length; i++) {
    db.exec('BEGIN');
    try {
      for (const [sql, ...values] of batchFor(steps.slice(0,i+1),i,'offline','local','test')) {
        db.prepare(sql).run(...values);
      }
      if (db.prepare('PRAGMA foreign_key_check').get()) throw Error('Foreign key violation');
      hashes.push(await schema());
      db.exec('COMMIT');
    } catch (e) {
      db.exec('ROLLBACK');
      throw e;
    }
  }
  return hashes;
}

export async function manifest(sha, mode) {
  const db = new DatabaseSync(':memory:');
  try {
    db.exec('PRAGMA foreign_keys = ON');
    db.exec(readFileSync('worker/schema.sql', 'utf8'));
    const plan = readPlan();
    return { sha, mode, plan, hashes: await simulate(db, plan) };
  } finally {
    db.close();
  }
}
