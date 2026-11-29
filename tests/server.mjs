import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json",
};

const apiModules = new Map();

async function loadApi(rel) {
  const full = path.join(root, rel);
  if (!apiModules.has(rel)) {
    const mod = await import(pathToFileURL(full).href + "?t=" + Date.now());
    apiModules.set(rel, mod.default);
  }
  return apiModules.get(rel);
}

function matchApi(pathname) {
  const clean = pathname.replace(/\/$/, "") || "/";
  const exact = path.join(root, clean + ".js");
  if (fs.existsSync(exact)) return { file: clean.slice(1) + ".js", query: {} };
  const parts = clean.split("/").filter(Boolean); // api, orders, ID
  if (parts[0] !== "api" || parts.length < 3) return null;
  const dir = parts.slice(0, -1).join("/");
  const idFile = path.join(root, dir, "[id].js");
  if (fs.existsSync(idFile)) return { file: dir + "/[id].js", query: { id: parts[parts.length - 1] } };
  return null;
}

function sendStatic(res, file) {
  const ext = path.extname(file).toLowerCase();
  res.statusCode = 200;
  res.setHeader("Content-Type", TYPES[ext] || "application/octet-stream");
  fs.createReadStream(file).pipe(res);
}

export function startServer() {
  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, `http://127.0.0.1:${server.address()?.port || 4173}`);
      if (url.pathname.startsWith("/api/")) {
        const match = matchApi(url.pathname);
        if (!match) {
          res.statusCode = 404;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "Not found" }));
          return;
        }
        req.query = Object.fromEntries(url.searchParams);
        Object.assign(req.query, match.query);
        const chunks = [];
        for await (const c of req) chunks.push(c);
        const raw = Buffer.concat(chunks).toString("utf8");
        if (raw) {
          try { req.body = JSON.parse(raw); } catch { req.body = raw; }
        } else {
          req.body = {};
        }
        const handler = await loadApi(match.file);
        await handler(req, res);
        return;
      }
      let pathname = decodeURIComponent(url.pathname);
      if (pathname === "/") pathname = "/index.html";
      if (pathname === "/admin" || pathname === "/admin/") pathname = "/admin/index.html";
      if (!path.extname(pathname)) pathname += ".html";
      const file = path.normalize(path.join(root, pathname));
      if (!file.startsWith(root)) {
        res.statusCode = 403;
        res.end("Forbidden");
        return;
      }
      if (fs.existsSync(file) && fs.statSync(file).isFile()) return sendStatic(res, file);
      const fallback = path.join(root, "404.html");
      res.statusCode = 404;
      if (fs.existsSync(fallback)) return sendStatic(res, fallback);
      res.end("Not found");
    } catch (err) {
      console.error(err);
      if (!res.headersSent) {
        res.statusCode = 500;
        res.end("Server error");
      }
    }
  });
  return new Promise((resolve) => {
    const port = Number(process.env.PORT || 4173);
    server.listen(port, "127.0.0.1", () => resolve(server));
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.env.ZAMANS_MEMORY_DB = process.env.ZAMANS_MEMORY_DB || "1";
  const server = await startServer();
  console.log("listening on http://127.0.0.1:" + server.address().port);
}
