import { authorize } from './auth.mjs';
import { migrate, Stop } from './engine.mjs';

function reply(payload, status = 200) {
  return Response.json(payload, { status, headers: { 'cache-control': 'no-store' } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method !== 'POST' || url.origin !== 'https://szu-sprint-migrations.taiwoo-chen.workers.dev'
        || url.pathname !== '/v1/migrate' || url.search) return reply({}, 404);
    if (!request.headers.has('authorization')) return reply({}, 401);
    const size = Number(request.headers.get('content-length'));
    if (!size || size > 262144) return reply({}, 413);
    const text = await request.text();
    try { await authorize(request, text); }
    catch { return reply({}, 401); }
    try { return reply(await migrate(JSON.parse(text), env)); }
    catch (error) {
      return error instanceof Stop ? reply({ error: error.message }, 409) : reply({ error: 'Check D1 configuration and migration plan' }, 500);
    }
  },
};
