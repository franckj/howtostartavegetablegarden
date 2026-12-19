// Cloudflare Pages middleware, runs on every request.
// 1. Logs the request to the events counter's request log (ops events/README.md, `hits`: bots included),
//    through the HITS service binding (wrangler.toml). Never blocks or breaks the page: waitUntil + catch.
// 2. Sends www and the howtostartavegetablegarden.pages.dev copy to howtostartavegetablegarden.com; everything else is static.
// Per-deploy preview URLs (<hash>.howtostartavegetablegarden.pages.dev) stay reachable; Cloudflare serves them with noindex.
const ASSET = /\.(png|jpe?g|gif|webp|avif|svg|ico|css|js|mjs|map|woff2?|ttf|otf|json|xml|txt)$/i;

export async function onRequest(context) {
  const { request, env } = context;
  try {
    const url = new URL(request.url);
    if (env.HITS && !ASSET.test(url.pathname)) {
      context.waitUntil(
        env.HITS.log({
          site: url.hostname,
          path: url.pathname,
          ua: request.headers.get('user-agent') || '',
          ip: request.headers.get('cf-connecting-ip') || '',
          referer: request.headers.get('referer') || '',
          cf: request.cf || {},
        }).catch(() => {})
      );
    }
    if (url.hostname === 'www.howtostartavegetablegarden.com' || url.hostname === 'howtostartavegetablegarden.pages.dev') {
      url.hostname = 'howtostartavegetablegarden.com';
      return Response.redirect(url.toString(), 301);
    }
  } catch {}
  return context.next();
}
