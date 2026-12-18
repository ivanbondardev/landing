#!/usr/bin/env node
/**
 * Zero-dependency local HTTP server for previewing the SSG dist/ output.
 * Usage: node scripts/serve-dist.mjs [port]  (default: 4174)
 */

import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIST_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");
const PORT = Number(process.argv[2] || process.env.PORT || 4174);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

async function tryFile(abs) {
  try {
    const s = await fs.stat(abs);
    if (s.isFile()) return abs;
  } catch {
    // ignore
  }
  return null;
}

const server = http.createServer(async (req, res) => {
  const u = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const safe = path.normalize(decodeURIComponent(u.pathname)).replace(/^(\.\.[/\\])+/, "");
  const rel = safe.replace(/^\/+/, "");

  let target =
    (await tryFile(path.join(DIST_DIR, rel))) ||
    (await tryFile(path.join(DIST_DIR, rel, "index.html")));

  let status = 200;
  if (!target) {
    target = await tryFile(path.join(DIST_DIR, "404.html"));
    status = 404;
  }

  if (!target) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 Not Found");
    return;
  }

  const ext = path.extname(target).toLowerCase();
  res.writeHead(status, { "Content-Type": MIME[ext] || "application/octet-stream" });
  res.end(await fs.readFile(target));
});

const HOST = process.env.HOST || "0.0.0.0";

server.listen(PORT, HOST, () => {
  console.log(`Serving ivbon.dev SSG build at http://localhost:${PORT}/`);
});
