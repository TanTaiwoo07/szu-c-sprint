import { createRemoteJWKSet, jwtVerify } from 'jose';

const issuer = 'https://token.actions.githubusercontent.com';
const jwks = createRemoteJWKSet(new URL(issuer + '/.well-known/jwks'));
const repository = 'TanTaiwoo07/szu-c-sprint';
const ref = 'refs/heads/main';
const workflow = repository + '/.github/workflows/cloudflare-sync.yml@' + ref;
const audienceBase = 'https://szu-sprint-migrations.taiwoo-chen.workers.dev/';

// Hash the exact request text. Even reformatting the JSON requires a new token.
export async function authorize(request, bodyText) {
  try {
    const match = /^Bearer ([^\s,]+)$/i.exec(request.headers.get('authorization') ?? '');
    if (!match || typeof bodyText !== 'string') throw new Error();
    const { sha } = JSON.parse(bodyText);
    if (typeof sha !== 'string' || !/^[0-9a-f]{40}$/.test(sha)) throw new Error();

    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(bodyText));
    const audience = audienceBase + Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('');
    const { payload } = await jwtVerify(match[1], jwks, {
      issuer, audience, algorithms: ['RS256'], requiredClaims: ['exp', 'iat'], maxTokenAge: 600,
    });
    // Pin stable IDs as well as names. GitHub can change its subject formatting.
    if (payload.aud !== audience || payload.event_name !== 'push' || payload.ref !== ref ||
        payload.repository !== repository || payload.repository_id !== '1504984485' ||
        payload.repository_owner_id !== '66187846' || payload.workflow_ref !== workflow ||
        payload.sha !== sha || (payload.workflow_sha !== undefined && payload.workflow_sha !== sha) ||
        (payload.job_workflow_ref !== undefined && payload.job_workflow_ref !== workflow)) {
      throw new Error();
    }
    return payload;
  } catch {
    // JOSE errors may include claims. Do not pass these to callers or logs.
    throw new Error('Unauthorized');
  }
}
