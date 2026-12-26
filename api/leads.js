// POST /api/leads — the free trial and feedback forms send their details here; they appear in the admin CRM.
import { clientIp, guarded, json, newId, readJson, sameOrigin, str } from "./_lib/http.js";
import { hit, hset } from "./_lib/store.js";
import { KEYS } from "./_lib/site.js";

export const POST = guarded(async (request) => {
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  const body = await readJson(request, 16 * 1024);
  if (!body) return json({ error: "bad-request" }, 400);

  // A hidden field people never see; automated spam fills it in.
  if (str(body.website, 10)) return json({ ok: true });

  if ((await hit(`rl:lead:${clientIp(request)}`, 600)) > 8) return json({ error: "too-many" }, 429);

  const type = body.type === "feedback" ? "feedback" : body.type === "trial" ? "trial" : null;
  if (!type) return json({ error: "bad-request" }, 400);

  const lead = {
    id: newId(),
    type,
    createdAt: new Date().toISOString(),
    status: "new",
    notes: "",
    name: str(body.name, 100),
    contact: str(body.contact, 255),
    email: str(body.email, 255),
    course: str(body.course, 120),
    message: str(body.message, 2000),
    category: str(body.category, 120),
    rating: 0,
    page: str(body.page, 300),
  };
  if (type === "trial") {
    if (!lead.name || lead.contact.length < 5 || !lead.course) return json({ error: "missing" }, 400);
  } else {
    const r = Math.round(Number(body.rating));
    if (!(r >= 1 && r <= 5) || !lead.message) return json({ error: "missing" }, 400);
    lead.rating = r;
  }
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) lead.email = "";

  await hset(KEYS.leads, lead.id, lead);
  return json({ ok: true });
});
