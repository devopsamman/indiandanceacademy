// Admin login: one password, kept in the ADMIN_PASSWORD environment variable on Vercel.
// A signed cookie keeps the admin signed in for 7 days. Changing the password signs everyone out.
import crypto from "node:crypto";

const COOKIE = "yd_admin";
const DAYS = 7;

export const passwordSet = () => Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.length >= 8);

function key() {
  const secret = process.env.SESSION_SECRET || process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "local";
  return crypto.createHash("sha256").update(`yd-admin|${process.env.ADMIN_PASSWORD}|${secret}`).digest();
}

function sign(text) {
  return crypto.createHmac("sha256", key()).update(text).digest("base64url");
}

export function checkPassword(given) {
  if (!passwordSet() || typeof given !== "string") return false;
  const a = crypto.createHash("sha256").update(given).digest();
  const b = crypto.createHash("sha256").update(process.env.ADMIN_PASSWORD).digest();
  return crypto.timingSafeEqual(a, b);
}

function cookieAttrs(request, maxAge) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`;
}

export function sessionCookie(request) {
  const exp = Date.now() + DAYS * 86400 * 1000;
  return `${COOKIE}=${exp}.${sign(`admin|${exp}`)}; ${cookieAttrs(request, DAYS * 86400)}`;
}

export function clearCookie(request) {
  return `${COOKIE}=; ${cookieAttrs(request, 0)}`;
}

export function isAdmin(request) {
  if (!passwordSet()) return false;
  const raw = (request.headers.get("cookie") || "").split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`));
  if (!raw) return false;
  const [exp, sig] = raw.slice(COOKIE.length + 1).split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const want = Buffer.from(sign(`admin|${exp}`));
  const got = Buffer.from(sig);
  return want.length === got.length && crypto.timingSafeEqual(want, got);
}
