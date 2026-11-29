import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "ADMIN-CREDENTIAL.txt");
if (fs.existsSync(out) && !process.argv.includes("--force")) {
  console.error("Refusing to overwrite existing credential file. Pass --force if you mean it.");
  process.exit(1);
}

const pin = Array.from({ length: 8 }, () => crypto.randomInt(0, 10)).join("");
const salt = crypto.randomBytes(16).toString("hex");
const hash = crypto.scryptSync(pin, Buffer.from(salt, "hex"), 32).toString("hex");
const session = crypto.randomBytes(32).toString("hex");
const prefix = "zamans/hq/" + crypto.randomBytes(18).toString("hex");

const text = [
  "Zaman’s Arabian Food — Restaurant HQ",
  "Keep this file private. Do not commit it or paste it into chat.",
  "",
  "Admin URL: https://zamans-arabian-food.vercel.app/admin",
  "PIN: " + pin,
  "Generated (Asia/Calcutta): " + new Date().toLocaleString("en-IN", { timeZone: "Asia/Calcutta" }),
  "",
  "Set these on the Vercel project (Production, Preview and Development):",
  "ADMIN_PIN_SALT=" + salt,
  "ADMIN_PIN_HASH=" + hash,
  "SESSION_SECRET=" + session,
  "ZAMANS_BLOB_PREFIX=" + prefix,
  "",
].join("\n");

fs.writeFileSync(out, text, { mode: 0o600 });
fs.chmodSync(out, 0o600);
console.log("Wrote credential file at", out, "(PIN not printed here).");
