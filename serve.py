#!/usr/bin/env python3
"""Run the downloaded YD Indian Music Academy site on your computer.

    python3 serve.py            -> http://127.0.0.1:8080
    python3 serve.py 3000       -> http://127.0.0.1:3000

Every page is served at its normal address (/about, /guruji, /enquire?...).
The forms and the admin panel use the real Supabase project, so changes made here are live.
"""
import http.server, os, re, sys, urllib.parse, mimetypes

SITE = os.path.dirname(os.path.abspath(__file__))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
mimetypes.add_type("text/javascript", ".js")
mimetypes.add_type("video/mp4", ".mp4")
mimetypes.add_type("audio/mpeg", ".mp3")


def variant_name(query):
    """?category=Dance&course=Kathak -> category-dance__course-kathak.html"""
    parts = []
    for k, v in urllib.parse.parse_qsl(query, keep_blank_values=True):
        parts.append(k + "-" + re.sub(r"[^a-z0-9]+", "-", v.lower()).strip("-"))
    return "__".join(parts) + ".html"


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=SITE, **kw)

    def resolve(self):
        parts = urllib.parse.urlsplit(self.path)
        path = urllib.parse.unquote(parts.path)
        full = os.path.normpath(os.path.join(SITE, path.lstrip("/")))
        if not full.startswith(SITE):
            return None
        # Private files and folders (.env, .git) are never served.
        if any(p.startswith(".") for p in os.path.relpath(full, SITE).split(os.sep) if p != "."):
            return None
        if os.path.isfile(full):
            return full
        # Pages opened with a query string (/enquire?category=Dance&course=Kathak)
        # have their own saved copy: enquire/category-dance__course-kathak.html
        if parts.query and os.path.isdir(full):
            variant = os.path.join(full, variant_name(parts.query))
            if os.path.isfile(variant):
                return variant
        # /enquire and /free-trial keep their general page in all-courses.html, not
        # index.html: Vercel would serve index.html before it checks the course rules.
        for name in ("index.html", "all-courses.html"):
            page = os.path.join(full, name)
            if os.path.isfile(page):
                return page
        return None

    def send_file(self, full, status=200, head=False):
        ctype = mimetypes.guess_type(full)[0] or "application/octet-stream"
        size = os.path.getsize(full)
        rng = self.headers.get("Range")
        start, end = 0, size - 1
        if rng and rng.startswith("bytes=") and status == 200:
            a, _, b = rng[6:].partition("-")
            start = int(a) if a else max(0, size - int(b))
            end = int(b) if (a and b) else size - 1
            status = 206
        self.send_response(status)
        self.send_header("Content-Type", ctype)
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Length", str(end - start + 1))
        if status == 206:
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        if head:
            return
        with open(full, "rb") as f:
            f.seek(start)
            remaining = end - start + 1
            while remaining > 0:
                chunk = f.read(min(65536, remaining))
                if not chunk:
                    break
                try:
                    self.wfile.write(chunk)
                except (BrokenPipeError, ConnectionResetError):
                    return
                remaining -= len(chunk)

    def handle_any(self, head=False):
        full = self.resolve()
        if full:
            return self.send_file(full, head=head)
        return self.send_file(os.path.join(SITE, "404.html"), status=404, head=head)

    def do_GET(self):
        self.handle_any()

    def do_HEAD(self):
        self.handle_any(head=True)

    def do_POST(self):
        self.send_error(405)


if __name__ == "__main__":
    print(f"Serving {SITE}\nOpen http://127.0.0.1:{PORT}  (Ctrl+C to stop)")
    http.server.ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
