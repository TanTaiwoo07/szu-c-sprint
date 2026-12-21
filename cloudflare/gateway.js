// Only /v1/* reaches this function. Static course files are served by Pages.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/v1/')) return env.ASSETS.fetch(request);
    if (url.origin !== env.PUBLIC_ORIGIN || request.headers.get('Origin') !== env.PUBLIC_ORIGIN ||
        request.method !== 'POST' || url.search ||
        !/^\/v1\/(?:(?:calc|la|ielts)\/)?(?:login|register|read|save|logout)$/.test(url.pathname)) {
      return Response.json({error:'origin'}, {status:403, headers:{'Cache-Control':'no-store'}});
    }
    return env.SYNC.fetch(request);
  }
};
