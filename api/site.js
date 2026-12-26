// GET /api/site — public: contact details, logo, uploaded media and events for the website.
// Kept by Vercel for 15 seconds, so admin changes show on the site within about a minute.
import { json } from "./_lib/http.js";
import { getMany, storageReady } from "./_lib/store.js";
import { DEFAULT_SETTINGS, KEYS } from "./_lib/site.js";

export async function GET() {
  let settings = null;
  let media = null;
  let events = null;
  if (storageReady) {
    try {
      [settings, media, events] = await getMany([KEYS.settings, KEYS.media, KEYS.events]);
    } catch (e) {
      console.error(e);
      return json({ settings: DEFAULT_SETTINGS, media: [], events: [] }, 200, { "cache-control": "public, max-age=0, must-revalidate", "vercel-cdn-cache-control": "max-age=5" });
    }
  }
  return json(
    {
      settings: { ...DEFAULT_SETTINGS, ...(settings || {}) },
      media: Array.isArray(media) ? media : [],
      events: Array.isArray(events) ? events : [],
    },
    200,
    // Browsers always ask again; Vercel's servers keep a copy for 15 seconds.
    { "cache-control": "public, max-age=0, must-revalidate", "vercel-cdn-cache-control": "max-age=15, stale-while-revalidate=60" },
  );
}
