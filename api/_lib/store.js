// Data storage for the admin panel.
// On Vercel: Upstash Redis (added from the Vercel Storage tab).
// On this computer: dev-server.mjs sets YD_LOCAL_DATA and everything is kept in .data/store.json.
import fs from "node:fs";
import path from "node:path";

const redisUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export const storageReady = Boolean(process.env.YD_LOCAL_DATA || (redisUrl && redisToken));
export const storageKind = process.env.YD_LOCAL_DATA ? "local" : redisUrl && redisToken ? "redis" : "none";

let redis = null;
async function getRedis() {
  if (!redis) {
    const { Redis } = await import("@upstash/redis");
    redis = new Redis({ url: redisUrl, token: redisToken });
  }
  return redis;
}

// ---- Local file store (only used by dev-server.mjs) ----
const localFile = process.env.YD_LOCAL_DATA ? path.join(process.env.YD_LOCAL_DATA, "store.json") : null;
function readLocal() {
  try {
    return JSON.parse(fs.readFileSync(localFile, "utf8"));
  } catch {
    return { kv: {}, hashes: {}, counters: {} };
  }
}
function writeLocal(db) {
  fs.mkdirSync(path.dirname(localFile), { recursive: true });
  fs.writeFileSync(localFile, JSON.stringify(db, null, 2));
}

export class StorageMissingError extends Error {}
function need() {
  if (storageKind === "none") throw new StorageMissingError("Storage is not connected yet");
}

export async function getJSON(key) {
  need();
  if (localFile) return readLocal().kv[key] ?? null;
  return (await getRedis()).get(key);
}

export async function getMany(keys) {
  need();
  if (localFile) {
    const db = readLocal();
    return keys.map((k) => db.kv[k] ?? null);
  }
  return (await getRedis()).mget(...keys);
}

export async function setJSON(key, value) {
  need();
  if (localFile) {
    const db = readLocal();
    db.kv[key] = value;
    return writeLocal(db);
  }
  await (await getRedis()).set(key, value);
}

export async function hset(key, field, value) {
  need();
  if (localFile) {
    const db = readLocal();
    (db.hashes[key] ||= {})[field] = value;
    return writeLocal(db);
  }
  await (await getRedis()).hset(key, { [field]: value });
}

export async function hget(key, field) {
  need();
  if (localFile) return readLocal().hashes[key]?.[field] ?? null;
  return (await getRedis()).hget(key, field);
}

export async function hdel(key, field) {
  need();
  if (localFile) {
    const db = readLocal();
    if (db.hashes[key]) delete db.hashes[key][field];
    return writeLocal(db);
  }
  await (await getRedis()).hdel(key, field);
}

export async function hgetall(key) {
  need();
  if (localFile) return readLocal().hashes[key] ?? {};
  return (await (await getRedis()).hgetall(key)) ?? {};
}

// Counts requests per key within a time window; returns the count so far.
export async function hit(key, windowSeconds) {
  need();
  if (localFile) {
    const db = readLocal();
    const now = Date.now();
    const c = db.counters[key];
    db.counters[key] = c && c.until > now ? { n: c.n + 1, until: c.until } : { n: 1, until: now + windowSeconds * 1000 };
    writeLocal(db);
    return db.counters[key].n;
  }
  const r = await getRedis();
  const n = await r.incr(key);
  if (n === 1) await r.expire(key, windowSeconds);
  return n;
}
