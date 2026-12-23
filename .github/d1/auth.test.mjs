import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';
import { exportJWK, generateKeyPair, SignJWT } from 'jose';
import { authorize } from './auth.mjs';

const issuer = 'https://token.actions.githubusercontent.com';
const host = 'https://szu-sprint-migrations.taiwoo-chen.workers.dev/';
const sha = 'a'.repeat(40);
const text = JSON.stringify({ sha, name: '测试迁移' });
const aud = host + createHash('sha256').update(text, 'utf8').digest('hex');
const repository = 'TanTaiwoo07/szu-c-sprint';
const ref = 'refs/heads/main';
const workflow = repository + '/.github/workflows/cloudflare-sync.yml@' + ref;
const request = value => new Request(host, { method: 'POST', headers: { authorization: value } });

test('only a main push from the designated workflow can authorize this exact request', async t => {
  const { privateKey, publicKey } = await generateKeyPair('RS256');
  const jwk = { ...await exportJWK(publicKey), kid: 'local', alg: 'RS256', use: 'sig' };
  const getKeys = t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(String(url), issuer + '/.well-known/jwks');
    assert.equal(options.method, 'GET');
    assert.equal(options.redirect, 'manual');
    assert.equal(options.headers.has('authorization'), false);
    return Response.json({ keys: [jwk] });
  });
  const now = Math.floor(Date.now() / 1000);
  const claims = {
    iss: issuer, aud, iat: now - 10, nbf: now - 10, exp: now + 300,
    sub: 'repo:' + repository + ':ref:' + ref, sha, repository, ref,
    repository_id: '1504984485', repository_owner_id: '66187846', event_name: 'push',
    workflow_ref: workflow, workflow_sha: sha, run_id: '1234',
  };
  const signed = async (changes = {}, key = privateKey, alg = 'RS256') =>
    'Bearer ' + await new SignJWT({ ...claims, ...changes }).setProtectedHeader({ kid: 'local', alg }).sign(key);
  const bearer = await signed();
  const rejected = (header, body = text) =>
    assert.rejects(authorize(request(header), body), { message: 'Unauthorized' });

  await t.test('valid signed request returns the verified claims', async () => {
    assert.deepEqual(await authorize(request(bearer), text), claims);
    assert.equal(getKeys.mock.callCount(), 1);
  });
  await t.test('a different body, whitespace or malformed input is refused', async () => {
    await rejected(bearer, JSON.stringify({ sha, name: '变更' }));
    await rejected(bearer, text + '\n');
    await rejected(bearer, '{');
    await rejected(bearer, null);
    await rejected(bearer, '{}');
  });
  await t.test('only a single Bearer token is accepted', async () => {
    await rejected('');
    await rejected('Basic abc');
    await rejected('Bearer bad-format');
    await rejected(bearer + ', ' + bearer);
  });
  await t.test('a different signing key or algorithm is refused', async () => {
    await rejected(await signed({}, (await generateKeyPair('RS256')).privateKey));
    await rejected(await signed({}, (await generateKeyPair('ES256')).privateKey, 'ES256'));
  });
  for (const [label, changes] of Object.entries({
    issuer: { iss: 'https://other.example' },
    audience: { aud: host },
    'multiple audiences': { aud: [aud, 'other'] },
    'missing expiry': { exp: undefined },
    expired: { exp: now - 5 },
    future: { nbf: now + 300 },
    'missing issued-at': { iat: undefined },
    stale: { iat: now - 900 },
    branch: { ref: 'refs/heads/other' },
    event: { event_name: 'pull_request' },
    repository: { repository: 'other/szu-c-sprint' },
    'repository ID': { repository_id: '999' },
    'owner ID': { repository_owner_id: '999' },
    workflow: { workflow_ref: repository + '/.github/workflows/other.yml@' + ref },
    'reusable workflow': { job_workflow_ref: 'other/repo/.github/workflows/run.yml@main' },
    'workflow revision': { workflow_sha: 'b'.repeat(40) },
    'body revision': { sha: 'b'.repeat(40), workflow_sha: 'b'.repeat(40) },
  })) {
    await t.test('reject incorrect ' + label, async () => rejected(await signed(changes)));
  }
});
