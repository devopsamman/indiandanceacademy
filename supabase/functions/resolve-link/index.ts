// Finds the full address behind a short Facebook or Instagram share link, such as facebook.com/share/r/abc.
// The admin panel needs it because a browser may not read where another website's links lead,
// and Facebook's player does not accept the short ones. Only for people in public.admins.
const HOSTS = /^((www|m|web|mbasic)\.)?(facebook\.com|instagram\.com)$/;
const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "authorization, apikey, content-type",
  "access-control-allow-methods": "POST, OPTIONS",
};
const reply = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { ...CORS, "content-type": "application/json" } });

async function isAdmin(req: Request): Promise<boolean> {
  const authorization = req.headers.get("authorization");
  const apikey = req.headers.get("apikey");
  if (!authorization || !apikey) return false;
  const r = await fetch(`${Deno.env.get("SUPABASE_URL")}/rest/v1/admins?select=user_id`, { headers: { authorization, apikey } });
  const rows = r.ok ? await r.json() : [];
  return Array.isArray(rows) && rows.length === 1;
}

function allowed(text: string): URL | null {
  try {
    const u = new URL(text);
    return u.protocol === "https:" && !u.port && !u.username && HOSTS.test(u.hostname) ? u : null;
  } catch {
    return null;
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (req.method !== "POST") return reply({ error: "method" }, 405);
  if (!(await isAdmin(req))) return reply({ error: "forbidden" }, 403);
  const body = await req.json().catch(() => null);
  let url = allowed(String(body?.url ?? "").replace(/^http:/, "https:").slice(0, 1000));
  if (!url) return reply({ error: "bad-link" }, 400);

  // Follow the redirects one by one and never leave Facebook or Instagram.
  for (let i = 0; i < 5; i++) {
    const r = await fetch(url, { redirect: "manual", headers: { "user-agent": "facebookexternalhit/1.1" }, signal: AbortSignal.timeout(8000) }).catch(() => null);
    await r?.body?.cancel();
    const to = r && r.status >= 300 && r.status < 400 ? r.headers.get("location") : null;
    if (!to) break;
    let next = allowed(new URL(to, url).href);
    // Sent to the sign-in page: the real address is in "next".
    if (next && /^\/(login|accounts\/login)/.test(next.pathname)) next = allowed(new URL(next.searchParams.get("next") ?? "", url).href);
    if (!next) break;
    url = next;
  }
  return reply({ url: url.href });
});
