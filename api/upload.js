// POST /api/upload — lets the signed-in admin upload photos, videos and the logo straight to Vercel Blob.
// The browser sends the file directly to Blob storage, so large videos don't pass through this function.
import fs from "node:fs";
import path from "node:path";
import { isAdmin } from "./_lib/auth.js";
import { guarded, json, newId, sameOrigin } from "./_lib/http.js";
import { storageKind } from "./_lib/store.js";

const TYPES = ["image/jpeg", "image/png", "image/webp", "video/mp4", "video/quicktime", "video/webm"];
const MAX_BYTES = 300 * 1024 * 1024;

export const POST = guarded(async (request) => {
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  if (!isAdmin(request)) return json({ error: "signed-out" }, 401);

  // On this computer (dev-server.mjs) files are saved in .data/uploads instead.
  if (storageKind === "local") {
    const type = request.headers.get("content-type") || "";
    if (!TYPES.includes(type)) return json({ error: "file-type" }, 400);
    const ext = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "video/mp4": "mp4", "video/quicktime": "mov", "video/webm": "webm" }[type];
    const name = `${newId()}.${ext}`;
    const dir = path.join(process.env.YD_LOCAL_DATA, "uploads");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, name), Buffer.from(await request.arrayBuffer()));
    return json({ url: `/dev-uploads/${name}` });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) return json({ error: "blob-missing" }, 503);
  const body = await request.json();
  if (body?.type !== "blob.generate-client-token") return json({ error: "bad-request" }, 400);
  const { handleUpload } = await import("@vercel/blob/client");
  const result = await handleUpload({
    body,
    request,
    onBeforeGenerateToken: async (pathname) => {
      if (!/^(media|logo)\/[\w.-]{1,120}$/.test(pathname)) throw new Error("bad file name");
      return { allowedContentTypes: TYPES, maximumSizeInBytes: MAX_BYTES, addRandomSuffix: true, cacheControlMaxAge: 31536000 };
    },
  });
  return json(result);
});
