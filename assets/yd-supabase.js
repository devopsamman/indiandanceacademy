// The website's connection to Supabase: used by every page, the two forms and the admin panel.
// The key below is the public one. It is meant to be seen: what it may do is limited by the access
// rules in supabase/migrations/. Never put the "secret" or "service_role" key here.
export const URL_BASE = "https://uvsoggrmwpvbzoeveywg.supabase.co";
export const KEY = "sb_publishable_HIelSWe85pzKBVspjfo_fQ_izi1IBMm";
export const BUCKET = "site";

// "media/abc.jpg" -> the file's public web address
export const fileUrl = (path) => (path ? `${URL_BASE}/storage/v1/object/public/${BUCKET}/${path}` : "");

// Turns what the database sends into what the pages use (full addresses instead of storage paths).
export function readSite(d) {
  return {
    settings: { ...d.settings, logo: fileUrl(d.settings.logo) },
    media: d.media.map((m) => ({ ...m, url: fileUrl(m.path), poster: fileUrl(m.poster) })),
    events: d.events,
  };
}

// Contact details, logo, photos, videos and events for the website.
export async function getSite() {
  const r = await fetch(`${URL_BASE}/rest/v1/rpc/site_data`, { headers: { apikey: KEY }, cache: "no-cache" });
  if (!r.ok) throw new Error(String(r.status));
  return readSite(await r.json());
}

// Sends a free trial or feedback form to the admin panel. Fails with "429" after too many messages.
export async function sendLead(lead) {
  const r = await fetch(`${URL_BASE}/rest/v1/rpc/submit_lead`, {
    method: "POST",
    headers: { apikey: KEY, "content-type": "application/json" },
    body: JSON.stringify({ lead }),
  });
  if (!r.ok) throw new Error(String(r.status));
}
