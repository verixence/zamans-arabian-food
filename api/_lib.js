import crypto from "node:crypto";
import { readyStore as getStore } from "./_db.js";
import { publicMenu, seed } from "./_seed.js";

const SESSION_MS = 12 * 60 * 60 * 1000;
const MAX_FAILS = 5;
const LOCK_MS = 5 * 60 * 1000;
const COOKIE = "zamans_hq";

export function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

export function methodGuard(req, res, allowed) {
  if (!allowed.includes(req.method)) {
    res.setHeader("Allow", allowed.join(", "));
    send(res, 405, { error: "Method not allowed" });
    return false;
  }
  if (req.method === "OPTIONS") {
    send(res, 204, {});
    return false;
  }
  return true;
}

export function parseBody(req) {
  const b = req.body;
  if (b && typeof b === "object" && !Buffer.isBuffer(b)) return b;
  if (typeof b === "string") {
    try { return JSON.parse(b); } catch { return {}; }
  }
  if (Buffer.isBuffer(b)) {
    try { return JSON.parse(b.toString("utf8")); } catch { return {}; }
  }
  return {};
}

export async function readBody(req) {
  if (req.body !== undefined && req.body !== null && req.body !== "") return parseBody(req);
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  if (!chunks.length) return {};
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8")); } catch { return {}; }
}

export function validPin(pin) {
  return typeof pin === "string" && pin.length >= 4 && pin.length <= 32;
}

export function safeEqual(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  if (x.length !== y.length) return false;
  return crypto.timingSafeEqual(x, y);
}

export function hashPin(pin, saltHex) {
  return crypto.scryptSync(pin, Buffer.from(saltHex, "hex"), 32).toString("hex");
}

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 16) throw new Error("NO_SESSION_SECRET");
  return s;
}

export function signSession() {
  const exp = Date.now() + SESSION_MS;
  const payload = Buffer.from(JSON.stringify({ v: 1, exp })).toString("base64url");
  const sig = crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function readCookies(req) {
  const raw = req.headers.cookie || "";
  const out = {};
  raw.split(";").forEach((part) => {
    const i = part.indexOf("=");
    if (i === -1) return;
    const k = part.slice(0, i).trim();
    const v = part.slice(i + 1).trim();
    out[k] = decodeURIComponent(v);
  });
  return out;
}

export function readSession(req) {
  const token = readCookies(req)[COOKIE];
  if (!token) return null;
  const [payload, sig] = String(token).split(".");
  if (!payload || !sig) return null;
  const expected = crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
  if (!safeEqual(sig, expected)) return null;
  let data;
  try { data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")); }
  catch { return null; }
  if (!data || data.exp < Date.now()) return null;
  return data;
}

function cookieSecure() {
  return process.env.VERCEL_ENV === "production" || process.env.NODE_ENV === "production";
}

export function setSessionCookie(res, token) {
  const parts = [
    `${COOKIE}=${token}`,
    "HttpOnly",
    "SameSite=Lax",
    "Path=/",
    `Max-Age=${Math.floor(SESSION_MS / 1000)}`,
  ];
  if (cookieSecure()) parts.push("Secure");
  res.setHeader("Set-Cookie", parts.join("; "));
}

export function clearSessionCookie(res) {
  const parts = [`${COOKIE}=`, "HttpOnly", "SameSite=Lax", "Path=/", "Max-Age=0"];
  if (cookieSecure()) parts.push("Secure");
  res.setHeader("Set-Cookie", parts.join("; "));
}

export function originOk(req) {
  const host = req.headers.host;
  if (!host) return false;
  const origin = req.headers.origin;
  if (origin) {
    try { return new URL(origin).host === host; } catch { return false; }
  }
  const referer = req.headers.referer;
  if (!referer) return true;
  try { return new URL(referer).host === host; } catch { return false; }
}

export function requireAuth(req, res) {
  if (!readSession(req)) {
    send(res, 401, { error: "Unauthorized" });
    return false;
  }
  return true;
}

export function requireAuthWrite(req, res) {
  if (!originOk(req)) {
    send(res, 403, { error: "Forbidden" });
    return false;
  }
  return requireAuth(req, res);
}

export function newId(prefix) {
  const d = new Date();
  const ist = new Date(d.getTime() + 5.5 * 60 * 60 * 1000);
  const stamp = ist.toISOString().slice(0, 10).replace(/-/g, "");
  const rand = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `${prefix}-${stamp}-${rand}`;
}

export function nowIso() {
  return new Date().toISOString();
}

export function istDate(d = new Date()) {
  return new Date(d.getTime() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

export async function verifyPin(pin) {
  const salt = process.env.ADMIN_PIN_SALT;
  const hash = process.env.ADMIN_PIN_HASH;
  if (!salt || !hash) throw new Error("NO_ADMIN_HASH");
  if (!validPin(pin)) return false;
  const computed = hashPin(pin, salt);
  return safeEqual(computed, hash);
}

export async function loginAllowed() {
  const store = await getStore();
  const meta = (await store.read("authMeta")) || { failCount: 0, lockedUntil: 0 };
  if (meta.lockedUntil && meta.lockedUntil > Date.now()) {
    return { ok: false, locked: true, retryAfterMs: meta.lockedUntil - Date.now(), meta };
  }
  return { ok: true, locked: false, meta };
}

export async function recordLoginFail(meta) {
  const store = await getStore();
  const fails = (meta.failCount || 0) + 1;
  const next = fails >= MAX_FAILS
    ? { failCount: 0, lockedUntil: Date.now() + LOCK_MS }
    : { failCount: fails, lockedUntil: 0 };
  await store.write("authMeta", next);
  return next;
}

export async function recordLoginOk() {
  const store = await getStore();
  await store.write("authMeta", { failCount: 0, lockedUntil: 0 });
}

export function wrap(handler) {
  return async function (req, res) {
    try {
      await handler(req, res);
    } catch (err) {
      const msg = err && err.message ? err.message : String(err);
      if (msg === "NO_DATABASE") return send(res, 503, { error: "Storage is not configured" });
      if (msg === "NO_SESSION_SECRET" || msg === "NO_ADMIN_HASH") return send(res, 503, { error: "Server is not configured" });
      console.error("api error:", err && err.stack ? err.stack : err);
      send(res, 500, { error: "Server error" });
    }
  };
}

export { getStore, publicMenu, seed, MAX_FAILS, LOCK_MS };
