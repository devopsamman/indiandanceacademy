// /api/admin?action=... — everything the admin panel does. Every action except "me" and "login" needs the admin cookie.
import { checkPassword, clearCookie, isAdmin, passwordSet, sessionCookie } from "./_lib/auth.js";
import { clientIp, guarded, json, newId, readJson, sameOrigin, str } from "./_lib/http.js";
import { getJSON, getMany, hdel, hget, hgetall, hit, hset, setJSON, storageKind, storageReady } from "./_lib/store.js";
import { DEFAULT_SETTINGS, KEYS, LEAD_STATUSES, cleanEvent, cleanMedia, cleanSettings } from "./_lib/site.js";

const blobReady = storageKind === "local" || Boolean(process.env.BLOB_READ_WRITE_TOKEN);

// Deletes an uploaded file from the Blob store; never fails the request.
async function removeFile(url) {
  if (!url || storageKind !== "redis" || !process.env.BLOB_READ_WRITE_TOKEN) return;
  try {
    const { del } = await import("@vercel/blob");
    await del(url);
  } catch (e) {
    console.error("could not delete file", e);
  }
}

export const GET = guarded(async (request) => {
  const action = new URL(request.url).searchParams.get("action");
  if (action === "me") {
    return json({ admin: isAdmin(request), passwordSet: passwordSet(), storage: storageKind, blob: blobReady });
  }
  if (!isAdmin(request)) return json({ error: "signed-out" }, 401);
  if (action === "data") {
    const [settings, media, events] = await getMany([KEYS.settings, KEYS.media, KEYS.events]);
    const leads = Object.values(await hgetall(KEYS.leads)).sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
    return json({
      settings: { ...DEFAULT_SETTINGS, ...(settings || {}) },
      media: media || [],
      events: events || [],
      leads,
      storage: storageKind,
      blob: blobReady,
    });
  }
  return json({ error: "unknown-action" }, 400);
});

export const POST = guarded(async (request) => {
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  const action = new URL(request.url).searchParams.get("action");
  const body = (await readJson(request)) || {};

  if (action === "login") {
    if (!passwordSet()) return json({ error: "no-password" }, 503);
    if (storageReady && (await hit(`rl:login:${clientIp(request)}`, 900)) > 8) return json({ error: "too-many" }, 429);
    if (!checkPassword(body.password)) return json({ error: "wrong-password" }, 401);
    return json({ ok: true }, 200, { "set-cookie": sessionCookie(request) });
  }
  if (action === "logout") return json({ ok: true }, 200, { "set-cookie": clearCookie(request) });

  if (!isAdmin(request)) return json({ error: "signed-out" }, 401);

  if (action === "settings") {
    const r = cleanSettings(body);
    if (r.error) return json({ error: "invalid", fields: r.error }, 400);
    const old = (await getJSON(KEYS.settings)) || {};
    await setJSON(KEYS.settings, r.value);
    if (old.logo && old.logo !== r.value.logo) await removeFile(old.logo);
    return json({ ok: true, settings: r.value });
  }

  if (action === "media-add") {
    const item = cleanMedia(body);
    if (!item) return json({ error: "invalid" }, 400);
    const media = (await getJSON(KEYS.media)) || [];
    const full = { id: newId(), createdAt: new Date().toISOString(), ...item };
    media.unshift(full);
    await setJSON(KEYS.media, media.slice(0, 300));
    return json({ ok: true, media });
  }

  if (action === "media-save") {
    // Caption changes and new order, sent as [{id, caption}] in display order.
    const media = (await getJSON(KEYS.media)) || [];
    const byId = new Map(media.map((m) => [m.id, m]));
    const list = Array.isArray(body.items) ? body.items : [];
    const next = [];
    for (const it of list) {
      const m = byId.get(str(it.id, 40));
      if (!m) continue;
      byId.delete(m.id);
      next.push({ ...m, caption: str(it.caption, 120) });
    }
    next.push(...byId.values());
    await setJSON(KEYS.media, next);
    return json({ ok: true, media: next });
  }

  if (action === "media-delete") {
    const media = (await getJSON(KEYS.media)) || [];
    const gone = media.find((m) => m.id === str(body.id, 40));
    const next = media.filter((m) => m !== gone);
    await setJSON(KEYS.media, next);
    if (gone) await Promise.all([removeFile(gone.url), removeFile(gone.poster)]);
    return json({ ok: true, media: next });
  }

  if (action === "events-save") {
    const list = Array.isArray(body.events) ? body.events.slice(0, 30) : [];
    const events = list.map(cleanEvent).filter(Boolean).map((e, i) => ({ id: str(list[i]?.id, 40) || newId(), ...e }));
    await setJSON(KEYS.events, events);
    return json({ ok: true, events });
  }

  if (action === "lead-update") {
    const id = str(body.id, 40);
    const lead = await hget(KEYS.leads, id);
    if (!lead) return json({ error: "not-found" }, 404);
    if (body.status !== undefined) {
      if (!LEAD_STATUSES.includes(body.status)) return json({ error: "invalid" }, 400);
      lead.status = body.status;
    }
    if (body.notes !== undefined) lead.notes = str(body.notes, 2000);
    lead.updatedAt = new Date().toISOString();
    await hset(KEYS.leads, id, lead);
    return json({ ok: true, lead });
  }

  if (action === "lead-delete") {
    await hdel(KEYS.leads, str(body.id, 40));
    return json({ ok: true });
  }

  return json({ error: "unknown-action" }, 400);
});
