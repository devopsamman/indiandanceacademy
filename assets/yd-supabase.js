// The website's connection to Supabase: used by every page, the two forms and the admin panel.
// The key below is the public one. It is meant to be seen: what it may do is limited by the access
// rules in supabase/migrations/. Never put the "secret" or "service_role" key here.
export const URL_BASE = "https://uvsoggrmwpvbzoeveywg.supabase.co";
export const KEY = "sb_publishable_HIelSWe85pzKBVspjfo_fQ_izi1IBMm";
export const BUCKET = "site";

// "media/abc.jpg" -> the file's public web address
export const fileUrl = (path) => (path ? `${URL_BASE}/storage/v1/object/public/${BUCKET}/${path}` : "");

// The parts of the website that show photos and videos from the admin panel. The titles are the headings
// visitors see there. assets/site-live.js knows where each one is on its page (MOUNTS, same ids).
export const PLACES = [
  { id: "home-showcase", page: "Home page", title: "Let the music be heard", note: "Photos go in the gallery; videos and links go first in the Performances row.", url: "/#performances" },
  { id: "home-courses", page: "Home page", title: "What can you learn here? (courses)", note: "Shown under the course pictures.", url: "/#courses" },
  { id: "home-community", page: "Home page", title: "One academy. Many voices. One resonance.", note: "Shown under the community picture.", url: "/#community" },
  { id: "home-events", page: "Home page", title: "Music grows when it is shared (events)", note: "Shown under the list of events.", url: "/#events" },
  { id: "instructor-gallery", page: "Our Instructor", title: "Moments with our instructor", note: "Shown first in the photo gallery.", url: "/guruji" },
  { id: "about-story", page: "About Us", title: "Our Story and Our Mission", note: "Shown under the two texts.", url: "/about" },
  { id: "education-certificates", page: "Education", title: "Milestones that mark the journey (certificates)", note: "Shown under “Affiliated To”.", url: "/education#certification" },
  { id: "studio", page: "Studio Recording", title: "Talk about your song (studio)", note: "Shown under the contact buttons.", url: "/studio-recording" },
];

// ---------- Links to videos on Facebook, Instagram and YouTube ----------
// Understands a pasted link (or a pasted embed code) and gives back:
//   { link, from, tall }  the tidy address to keep, the website it is from, and whether it is probably an upright video
//   { lookup, tall }      a short share link whose real address must be found first
//   null                  not a video we can show
export function readLink(text) {
  let s = String(text).trim().replace(/&amp;/g, "&");
  s = (s.match(/https?:\/\/[^\s"'<>]+/i) || [/^[\w-]+(\.[\w-]+)+\//.test(s) ? "https://" + s : ""])[0];
  let u;
  try { u = new URL(s); } catch { return null; }
  const host = u.hostname.toLowerCase().replace(/^(www|m|web|mbasic|mobile)\./, "");
  const path = u.pathname;
  let m;
  if (host === "facebook.com") {
    if (path.startsWith("/plugins/") && u.searchParams.get("href")) return readLink(u.searchParams.get("href"));
    if (/^\/share\/([rv]\/)?[\w-]{5,}\/?$/.test(path)) return { lookup: `https://www.facebook.com${path}`, tall: path.startsWith("/share/r/") };
    m = path.match(/\/reels?\/(\d{5,25})(\/|$)/) || path.match(/\/videos\/(?:[^/]+\/)?(\d{5,25})(\/|$)/);
    const id = m ? m[1] : /^\/(watch|video\.php)/.test(path) && /^\d{5,25}$/.test(u.searchParams.get("v") || "") ? u.searchParams.get("v") : "";
    return id ? { link: `https://www.facebook.com/reel/${id}`, from: "Facebook", tall: /\/reels?\//.test(path) } : null;
  }
  if (host === "fb.watch") {
    m = path.match(/^\/([\w-]{5,40})\/?$/);
    return m ? { link: `https://fb.watch/${m[1]}`, from: "Facebook", tall: false } : null;
  }
  if (host === "instagram.com") {
    if (/^\/share\//.test(path)) return { lookup: `https://www.instagram.com${path}`, tall: true };
    m = path.match(/\/(?:reels?|p|tv)\/([\w-]{8,60})(\/|$)/);
    return m ? { link: `https://www.instagram.com/p/${m[1]}`, from: "Instagram", tall: true } : null;
  }
  if (host === "youtube.com" || host === "youtu.be") {
    const id = host === "youtu.be" ? path.slice(1, 12) : u.searchParams.get("v") || (path.match(/^\/(?:shorts|live|embed)\/([\w-]{11})/) || [])[1];
    return /^[\w-]{11}$/.test(id || "") ? { link: `https://www.youtube.com/watch?v=${id}`, from: "YouTube", tall: path.startsWith("/shorts/") } : null;
  }
  return null;
}

// The address of the player for a link kept by readLink().
export function embedUrl(link) {
  const u = new URL(link);
  if (u.hostname === "www.instagram.com") return `${link}/embed/`;
  if (u.hostname === "www.youtube.com") return `https://www.youtube-nocookie.com/embed/${u.searchParams.get("v")}`;
  return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(link)}&show_text=false`;
}

// Turns what the database sends into what the pages use (full addresses instead of storage paths).
export function readSite(d) {
  return {
    settings: { ...d.settings, logo: fileUrl(d.settings.logo) },
    media: d.media.map((m) => ({ ...m, url: m.link ? embedUrl(m.link) : fileUrl(m.path), poster: fileUrl(m.poster) })),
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
