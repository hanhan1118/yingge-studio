#!/usr/bin/env python3
"""Yingge Studio. A standard-library loopback-only server for the compiled web application."""

import re
import sys
import threading
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = (Path(__file__).resolve().parent / "dist").resolve()
MIME = {
    ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ".html": "text/html;charset=utf-8",
    ".css": "text/css;charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".webp": "image/webp",
    ".jpg": "image/jpeg",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".task": "application/octet-stream",
    ".wasm": "application/wasm",
    ".js": "text/javascript;charset=utf-8",
    ".mp4": "video/mp4",
    ".webmanifest": "application/manifest+json",
    ".txt": "text/plain;charset=utf-8",
    ".json": "application/json",
}
POLICY = "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self' blob:; media-src 'self' blob:; worker-src 'self' blob:; base-uri 'self'; object-src 'none'; form-action 'none'; frame-src 'none'"


class Files(BaseHTTPRequestHandler):
    server_version = "YinggePractice/1"

    def log_message(self, fmt, *a):
        pass

    def do_GET(self):
        self.serve(True)

    def do_HEAD(self):
        self.serve(False)

    def serve(self, body):
        if self.headers.get("Host", "").split(":")[0] not in ("localhost", "127.0.0.1"):
            self.send_error(403)
            return
        try:
            url = unquote(urlsplit(self.path).path)
            path = (ROOT / (url.lstrip("/") or "index.html")).resolve()
            if (
                "\\" in url
                or not path.is_file()
                or ROOT not in path.parents
                or path.suffix not in MIME
            ):
                raise ValueError
            size = path.stat().st_size
        except (OSError, ValueError):
            self.send_error(404)
            return
        start, end = 0, size - 1
        fmt = self.headers.get("Range")
        if fmt:
            m = re.fullmatch(r"bytes=(\d*)-(\d*)", fmt)
            if m and m.group(1):
                start = int(m.group(1))
                if m.group(2):
                    end = min(end, int(m.group(2)))
            elif m and m.group(2):
                start = max(0, size - int(m.group(2)))
            else:
                start = size
            if start > end:
                self.send_error(416)
                return
        self.send_response(206 if fmt else 200)
        self.send_header("Content-Type", MIME[path.suffix])
        self.send_header("Content-Security-Policy", POLICY)
        self.send_header(
            "Permissions-Policy",
            "camera=(self), microphone=(), display-capture=(), geolocation=()",
        )
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Content-Length", str(end - start + 1))
        self.send_header("Cache-Control", "private, no-cache")
        self.send_header("Accept-Ranges", "bytes")
        if fmt:
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.end_headers()
        if not body:
            return
        try:
            with path.open("rb") as f:
                f.seek(start)
                remaining = end - start + 1
                while remaining:
                    data = f.read(min(256 * 1024, remaining))
                    if not data:
                        break
                    self.wfile.write(data)
                    remaining -= len(data)
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
            pass


if __name__ == "__main__":
    if not (ROOT / "index.html").exists():
        raise SystemExit("No dist/index.html. Extract all files, or run npm run build.")
    server = None
    for port in range(8866, 8876):
        try:
            server = ThreadingHTTPServer(("127.0.0.1", port), Files)
            break
        except OSError:
            pass
    if server is None:
        raise SystemExit("Local ports are busy. Close other instances and try again.")
    address = "http://127.0.0.1:%d/" % server.server_port
    print(
        "\nYingge Studio - "
        + address
        + "\nPress Ctrl+C or close this window to quit.\n",
        flush=True,
    )
    if "--no-open" not in sys.argv:
        threading.Timer(0.7, lambda: webbrowser.open(address)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
