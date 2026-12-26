// What the admin can change, with the website's original values as defaults.
import { str } from "./http.js";
import { storageKind } from "./store.js";

export const KEYS = { settings: "site:settings", media: "site:media", events: "site:events", leads: "crm:leads" };

export const DEFAULT_SETTINGS = {
  whatsapp: "9354439057",
  whatsapp2: "9217141257",
  mobile: "9354439057",
  mobile2: "9217141257",
  landline: "011-45535610",
  email: "sursadhna9310@gmail.com",
  logo: "",
};

export const LEAD_STATUSES = ["new", "contacted", "trial", "enrolled", "closed"];

// Indian mobile number -> 10 digits, or null when it is not one.
export function mobile10(v) {
  let d = String(v || "").replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

// Files must come from this site's Blob store (or the local test folder).
export function ownFileUrl(v) {
  const s = str(v, 600);
  if (!s) return "";
  if (storageKind === "local") return s.startsWith("/dev-uploads/") ? s : "";
  try {
    const u = new URL(s);
    return u.protocol === "https:" && u.hostname.endsWith(".public.blob.vercel-storage.com") ? u.href : "";
  } catch {
    return "";
  }
}

// Returns { value } or { error } for the contact and logo form.
export function cleanSettings(input) {
  const out = { ...DEFAULT_SETTINGS };
  const errors = [];
  for (const k of ["whatsapp", "mobile"]) {
    const m = mobile10(input[k]);
    if (!m) errors.push(`${k}`);
    else out[k] = m;
  }
  for (const k of ["whatsapp2", "mobile2"]) {
    if (!str(input[k], 30)) out[k] = "";
    else {
      const m = mobile10(input[k]);
      if (!m) errors.push(k);
      else out[k] = m;
    }
  }
  const land = str(input.landline, 20);
  if (land && !/^[0-9][0-9 -]{6,18}$/.test(land)) errors.push("landline");
  out.landline = land;
  const email = str(input.email, 120);
  if (email && !/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(email)) errors.push("email");
  out.email = email;
  out.logo = input.logo ? ownFileUrl(input.logo) : "";
  if (input.logo && !out.logo) errors.push("logo");
  return errors.length ? { error: errors } : { value: out };
}

export function cleanMedia(input) {
  const kind = input.kind === "video" ? "video" : input.kind === "photo" ? "photo" : null;
  const url = ownFileUrl(input.url);
  if (!kind || !url) return null;
  const w = Math.round(Number(input.width)) || 0;
  const h = Math.round(Number(input.height)) || 0;
  return {
    kind,
    url,
    poster: kind === "video" ? ownFileUrl(input.poster) : "",
    width: w > 0 && w < 20000 ? w : 0,
    height: h > 0 && h < 20000 ? h : 0,
    caption: str(input.caption, 120),
  };
}

export function cleanEvent(input) {
  const title = str(input.title, 100);
  if (!title) return null;
  return { kind: str(input.kind, 40), title, details: str(input.details, 200), when: str(input.when, 60) };
}
