# tools

`blob-client-entry.js` is bundled into `admin/vendor/blob-client.js` (the browser part of Vercel Blob
used by the admin panel to upload files). Rebuild after updating `@vercel/blob`:

    npx esbuild tools/blob-client-entry.js --bundle --format=esm --platform=browser --minify --legal-comments=eof --outfile=admin/vendor/blob-client.js
