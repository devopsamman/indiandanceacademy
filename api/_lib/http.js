import crypto from "node:crypto";
import { StorageMissingError } from "./store.js";

export function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });
}

export function clientIp(request) {
  const h = request.headers;
  return (h.get("x-real-ip") || h.get("x-forwarded-for") || "local").split(",")[0].trim().slice(0, 64);
}

// Reject requests sent from another website (on top of the SameSite cookie).
export function sameOrigin(request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

export async function readJson(request, maxBytes = 64 * 1024) {
  if (!(request.headers.get("content-type") || "").includes("application/json")) return null;
  const text = await request.text();
  if (text.length > maxBytes) return null;
  try {
    const v = JSON.parse(text);
    return v && typeof v === "object" ? v : null;
  } catch {
    return null;
  }
}

// Trimmed string limited to max characters ("" for anything that is not a string or number).
export function str(v, max) {
  if (typeof v === "number") v = String(v);
  if (typeof v !== "string") return "";
  return v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, max);
}

export function newId() {
  return Date.now().toString(36) + crypto.randomBytes(5).toString("hex");
}

// Wraps a handler so storage problems become a clear 503 instead of a crash.
export function guarded(fn) {
  return async (request) => {
    try {
      return await fn(request);
    } catch (e) {
      if (e instanceof StorageMissingError) return json({ error: "storage-missing" }, 503);
      console.error(e);
      return json({ error: "server-error" }, 500);
    }
  };
}
