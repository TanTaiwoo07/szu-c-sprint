// Node 24. Only upload code to the existing Worker. Never provision or migrate D1.
import { createHash, randomBytes } from 'node:crypto';
import { appendFileSync, readFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
import { isDeepStrictEqual } from 'node:util';

const worker = 'szu-c-sprint-sync';
const endpoint = 'https://szu-c-sprint-sync.taiwoo-chen.workers.dev';
const sites = {
  SITE: 'https://tantaiwoo07.github.io',
  PAGES_SITE: 'https://szu-sprint.pages.dev',
  IELTS_SITE: 'https://szu-ielts-sprint.taiwoo-chen.workers.dev',
};
const databaseFingerprint = '86ba2c7eac6a84cfc6af4ec480dc9e72465dad1f559604d57539688ee68fa35b';
const { CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_WORKERS_API_TOKEN: token, GITHUB_SHA: sha } = process.env;
const required = (ok, message) => { if (!ok) throw new Error(message); };
required(/^[a-f0-9]{32}$/.test(account) && token && /^[a-f0-9]{40}$/.test(sha), 'Missing or invalid deployment settings.');
const base = 'https://api.cloudflare.com/client/v4/accounts/' + account + '/workers/scripts/' + worker;
const summary = line => {
  console.log(line);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, line + '\n\n');
};

async function api(path, body) {
  const headers = { Authorization: 'Bearer ' + token };
  if (body && !(body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(body);
  }
  const response = await fetch(base + path, {
    method: body ? 'POST' : 'GET', body, headers, redirect: 'error', signal: AbortSignal.timeout(30000),
  });
  const data = await response.json();
  const codes = data.errors?.map(e => Number(e.code)).join(',') || 'unknown';
  required(response.ok && data.success && data.result, 'Cloudflare ' + path + ' HTTP ' + response.status + ', codes ' + codes);
  return data.result;
}

async function current() {
  const [live] = (await api('/deployments')).deployments;
  required(live?.versions.length === 1 && live.versions[0].percentage === 100, 'Expected one active version. Leaving split traffic alone.');
  return { deployment: live.id, version: live.versions[0].version_id };
}

// Copy the serving version, never a draft. Fail closed on missing or unrecognised configuration.
function config(resources) {
  const runtime = resources.script_runtime;
  required(runtime.compatibility_date === '2026-01-01' && !runtime.compatibility_flags?.length, 'Review changed runtime settings.');
  const bindings = resources.bindings;
  const db = bindings.find(b => b.name === 'DB' && b.type === 'd1');
  const id = db?.database_id ?? db?.id;
  required(id && createHash('sha256').update(id).digest('hex') === databaseFingerprint, 'Unexpected production database.');
  const expected = [
    { name: 'DB', type: 'd1', database_id: id },
    ...Object.entries(sites).map(([name, text]) => ({ name, text, type: 'plain_text' })),
    ...[['AUTH_LIMIT', '604912', 20], ['WRITE_LIMIT', '604913', 100], ['REG_LIMIT', '604914', 5]]
      .map(([name, namespace_id, limit]) => ({ name, namespace_id, type: 'ratelimit', simple: { limit, period: 60 } })),
  ];
  const normalized = bindings.map(b => b === db ? expected[0] : b);
  required(normalized.length === expected.length && expected.every(b => normalized.some(n => isDeepStrictEqual(n, b))),
    'Unexpected Worker bindings. Check the site origins and rate limits before deploying.');
  return { compatibility_date: runtime.compatibility_date, bindings: expected };
}

async function promote(version, message) {
  return api('/deployments', {
    strategy: 'percentage', versions: [{ version_id: version, percentage: 100 }],
    annotations: { 'workers/message': message },
  });
}

async function smoke() {
  const res = await fetch(endpoint + '/health', { redirect: 'error', signal: AbortSignal.timeout(8000) });
  const status = await res.json();
  required(res.ok && status.ok === true && status.service === 'szu-c-sprint', 'Worker health check failed.');
  // An unissued session exercises the indexed D1 lookup without logging in, saving or logging out.
  const headers = { 'content-type': 'application/json', authorization: 'Bearer ' + randomBytes(32).toString('hex') };
  const probes = [[endpoint, sites.SITE, ''], [endpoint, sites.IELTS_SITE, 'ielts/'],
    ...['', 'calc/', 'la/', 'ielts/'].map(course => [sites.PAGES_SITE, sites.PAGES_SITE, course])];
  await Promise.all(probes.map(async ([host, origin, course]) => {
    const response = await fetch(host + '/v1/' + course + 'read', {
      method: 'POST', body: '{}', headers: { ...headers, origin }, redirect: 'error', signal: AbortSignal.timeout(8000),
    });
    required(response.status === 401 && response.headers.get('access-control-allow-origin') === origin &&
      (await response.json()).error === 'session', 'Read check failed for ' + origin + '/' + course);
  }));
}

const previous = await current();
const settings = config((await api('/versions/' + previous.version)).resources);
summary('Previous version: ' + previous.version);
await smoke();
const form = new FormData();
form.set('metadata', JSON.stringify({
  main_module: 'worker.mjs', ...settings,
  annotations: { 'workers/message': 'GitHub ' + sha, 'workers/tag': sha.slice(0, 12) },
}));
form.set('worker.mjs', new Blob([readFileSync('worker/worker.mjs')], { type: 'application/javascript+module' }), 'worker.mjs');
const next = (await api('/versions', form)).id;
required(next, 'Missing uploaded version ID.');
const candidate = await api('/versions/' + next);
required(isDeepStrictEqual(config(candidate.resources), settings), 'Uploaded bindings differ from production.');
required((await current()).deployment === previous.deployment, 'Production changed during validation. Not switching traffic.');
const release = await promote(next, 'Publish ' + sha);
summary('Deployment: ' + release.id + ' / version: ' + next);

for (let attempt = 1; ; attempt++) {
  await sleep(4000);
  try {
    const live = await current();
    required(live.deployment === release.id && live.version === next, 'Waiting for new deployment.');
    await smoke();
    break;
  } catch (error) {
    if (attempt < 5) continue;
    const live = await current();
    if (live.deployment === release.id && live.version === next) {
      await promote(previous.version, 'Restore after failed checks for ' + sha);
      summary('Requested rollback to ' + previous.version);
      required((await current()).version === previous.version, 'Check rollback status in Cloudflare.');
    }
    throw error;
  }
}
summary('Verified ' + sha + ' on the sync Worker. Existing bindings and read checks passed.');
