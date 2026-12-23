import { appendFileSync } from 'node:fs';
import { manifest } from './local.mjs';
import { digest } from './schema.mjs';

const { GITHUB_SHA, ACTIONS_ID_TOKEN_REQUEST_URL, ACTIONS_ID_TOKEN_REQUEST_TOKEN, GITHUB_STEP_SUMMARY } = process.env;
const endpoint = 'https://szu-sprint-migrations.taiwoo-chen.workers.dev/';
const mode = process.argv[2];
if (!['verify', 'apply'].includes(mode)) throw Error('Expected verify or apply');
const body = JSON.stringify(await manifest(GITHUB_SHA, mode));
const url = new URL(ACTIONS_ID_TOKEN_REQUEST_URL);
url.searchParams.set('audience', endpoint + await digest(body));
const oidc = await fetch(url, { headers: { authorization: 'Bearer ' + ACTIONS_ID_TOKEN_REQUEST_TOKEN },
  redirect: 'error', signal: AbortSignal.timeout(20000) });
if (!oidc.ok) throw Error('GitHub identity request failed: ' + oidc.status);
const { value } = await oidc.json();
if (!value) throw Error('Missing GitHub identity');
console.log('::add-mask::' + value);
const response = await fetch(endpoint + 'v1/migrate', {
  method: 'POST', body, redirect: 'error', signal: AbortSignal.timeout(90000),
  headers: { 'content-type': 'application/json', authorization: 'Bearer ' + value },
});
if (!response.ok) {
  const info = response.status === 409 ? (await response.json()).error : '';
  throw Error('D1 check failed: HTTP ' + response.status + ' ' + info);
}
const { version, applied, backupUtc } = await response.json();
if (!Number.isInteger(applied) || version !== JSON.parse(body).plan.length || (applied && (!backupUtc || mode !== 'apply')))
  throw Error('Unconfirmed migration result');
const result = 'Schema v' + version + ', applied ' + applied +
  (applied ? '. Pre-migration D1 recovery point saved privately at ' + backupUtc : '. No database changes.');
console.log(result);
appendFileSync(GITHUB_STEP_SUMMARY, result + '\n');
