#!/usr/bin/env node
// Run the website AND the admin panel on this computer, with test storage in .data/ (never the live data).
//   ADMIN_PASSWORD=yourtestpassword node dev-server.mjs [port]   ->  http://127.0.0.1:8080/admin
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SITE = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.argv[2]) || 8080;
process.env.YD_LOCAL_DATA ||= path.join(SITE, ".data");
process.env.ADMIN_PASSWORD ||= "localtest123";
delete process.env.KV_REST_API_URL;
delete process.env.UPSTASH_REDIS_REST_URL;
delete process.env.BLOB_READ_WRITE_TOKEN;

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".svg": "image/svg+xml", ".ico": "image/x-icon", ".mp4": "video/mp4", ".mov": "video/quicktime", ".webm": "video/webm",
  ".mp3": "audio/mpeg", ".woff2": "font/woff2", ".txt": "text/plain",
};

// /enquire?category=Dance&course=Kathak -> enquire/category-dance__course-kathak.html (same as serve.py and vercel.json)
function variantName(query) {
  return [...new URLSearchParams(query)].map(([k, v]) => `${k}-${v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`).join("__") + ".html";
}

function resolve(urlPath, query) {
  if (urlPath.startsWith("/dev-uploads/")) {
    const f = path.join(process.env.YD_LOCAL_DATA, "uploads", path.basename(urlPath));
    return fs.existsSync(f) ? f : null;
  }
  const full = path.normalize(path.join(SITE, decodeURIComponent(urlPath)));
  if (!full.startsWith(SITE) || /[\\/](\.data|node_modules|backup|api)([\\/]|$)/.test(full.slice(SITE.length))) return null;
  if (fs.existsSync(full) && fs.statSync(full).isFile()) return full;
  if (fs.existsSync(full) && fs.statSync(full).isDirectory()) {
    if (query) {
      const v = path.join(full, variantName(query));
      if (fs.existsSync(v)) return v;
    }
    for (const n of ["index.html", "all-courses.html"]) if (fs.existsSync(path.join(full, n))) return path.join(full, n);
  }
  return null;
}

function sendFile(req, res, file, status = 200) {
  const size = fs.statSync(file).size;
  const headers = { "content-type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream", "accept-ranges": "bytes", "cache-control": "no-cache" };
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range || "");
  if (m && status === 200) {
    const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
    const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
    res.writeHead(206, { ...headers, "content-range": `bytes ${start}-${end}/${size}`, "content-length": end - start + 1 });
    return fs.createReadStream(file, { start, end }).pipe(res);
  }
  res.writeHead(status, { ...headers, "content-length": size });
  if (req.method === "HEAD") return res.end();
  fs.createReadStream(file).pipe(res);
}

async function api(req, res, name) {
  const file = path.join(SITE, "api", `${name}.js`);
  if (!/^[a-z-]+$/.test(name) || !fs.existsSync(file)) return res.writeHead(404).end();
  const mod = await import(pathToFileURL(file).href);
  const handler = mod[req.method];
  if (!handler) return res.writeHead(405).end();
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const request = new Request(`http://${req.headers.host}${req.url}`, {
    method: req.method,
    headers: Object.entries(req.headers).filter(([, v]) => typeof v === "string"),
    body: ["GET", "HEAD"].includes(req.method) ? undefined : Buffer.concat(chunks),
  });
  const response = await handler(request);
  const headers = {};
  response.headers.forEach((v, k) => (headers[k] = v));
  res.writeHead(response.status, headers);
  res.end(Buffer.from(await response.arrayBuffer()));
}

http
  .createServer(async (req, res) => {
    try {
      const u = new URL(req.url, "http://x");
      if (u.pathname.startsWith("/api/")) return await api(req, res, u.pathname.slice(5).replace(/\.js$/, ""));
      const file = resolve(u.pathname, u.search.slice(1));
      if (file) return sendFile(req, res, file);
      sendFile(req, res, path.join(SITE, "404.html"), 404);
    } catch (e) {
      console.error(e);
      if (!res.headersSent) res.writeHead(500);
      res.end("server error");
    }
  })
  .listen(PORT, "127.0.0.1", () => {
    console.log(`Site:  http://127.0.0.1:${PORT}\nAdmin: http://127.0.0.1:${PORT}/admin  (test password: ${process.env.ADMIN_PASSWORD})\nTest data is kept in ${process.env.YD_LOCAL_DATA}`);
  });
