import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const credFile = process.env.ADMIN_CREDENTIAL_FILE || path.join(root, "ADMIN-CREDENTIAL.txt");
const base = (process.env.SITE_URL || "https://zamans-arabian-food.vercel.app").replace(/\/$/, "");

function readPin() {
  const text = fs.readFileSync(credFile, "utf8");
  const m = text.match(/^PIN:\s*(\S+)/m);
  if (!m) throw new Error("PIN not found in credential file");
  return m[1];
}

const results = [];
function ok(name, pass, detail = "") {
  results.push({ name, pass, detail });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? " — " + detail : ""}`);
}

function noOverflow(metrics) {
  return metrics.scrollWidth <= metrics.clientWidth + 1;
}

const pin = readPin();
const browser = await chromium.launch({ args: ["--disable-dev-shm-usage"] });
const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
  userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1",
});
const desktop = await browser.newContext({ viewport: { width: 1280, height: 800 } });

try {
  const m = await mobile.newPage();
  for (const p of ["/", "/menu", "/order", "/party", "/admin"]) {
    const resp = await m.goto(base + p, { waitUntil: "domcontentloaded", timeout: 60000 });
    ok(`live ${p} loads`, !!resp && resp.ok(), resp ? String(resp.status()) : "no response");
    const metrics = await m.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    ok(`live iPhone 14 ${p}: no horizontal overflow`, noOverflow(metrics), JSON.stringify(metrics));
  }

  const page = await desktop.newPage();
  await page.goto(base + "/menu", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForSelector("[data-menu-root] .menu-item", { timeout: 20000 });
  const before = await page.locator("[data-menu-root] .menu-item").count();
  await page.fill("[data-menu-search]", "Kunafa");
  await page.waitForTimeout(80);
  const mid = await page.locator("[data-menu-root] .menu-item").count();
  ok("live menu search works", mid > 0 && mid < before, `${mid} of ${before}`);

  const stamp = "LiveTest " + Date.now();
  await page.goto(base + "/order", { waitUntil: "domcontentloaded" });
  await page.waitForSelector(".menu-item__add", { timeout: 20000 });
  await page.selectOption("[data-branch-select]", "santosh-nagar");
  await page.fill("#order-name", stamp);
  await page.fill("#order-mobile", "9876501234");
  await page.locator(".menu-item__add").first().click();
  let waOrder = "";
  await page.route("https://wa.me/**", (route) => { waOrder = route.request().url(); return route.abort(); });
  await page.click("[data-order-form] button[type=submit]");
  await page.waitForTimeout(1200);
  ok("live order WhatsApp link builds", /wa\.me\/919100043090/.test(waOrder) && decodeURIComponent(waOrder).includes(stamp), "ok");

  const partyStamp = "Party " + Date.now();
  await page.unroute("https://wa.me/**");
  await page.goto(base + "/party", { waitUntil: "domcontentloaded" });
  await page.selectOption("#party-branch", "vijaya-nagar");
  await page.fill("#party-name", partyStamp);
  await page.fill("#party-mobile", "9876501235");
  await page.fill("#party-date", "2026-12-28");
  await page.fill("#party-location", "Hyderabad");
  await page.fill("#party-guests", "30");
  await page.fill("#party-dishes", "Bulk Bukhari rice");
  let waParty = "";
  await page.route("https://wa.me/**", (route) => { waParty = route.request().url(); return route.abort(); });
  await page.click("[data-party-form] button[type=submit]");
  await page.waitForTimeout(1200);
  ok("live party WhatsApp link builds", /wa\.me\/919849272686/.test(waParty) && decodeURIComponent(waParty).includes(partyStamp), "ok");

  const unauth = await page.request.get(base + "/api/orders");
  ok("live unauthenticated API is rejected", unauth.status() === 401, String(unauth.status()));

  await page.goto(base + "/admin", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.fill("#pin", "0000");
  await page.click("#login-form button[type=submit]");
  await page.waitForTimeout(1200);
  const wrong = (await page.locator("#login-error").textContent() || "").trim();
  ok("live wrong PIN is rejected", /wrong|pin/i.test(wrong), wrong.slice(0, 80));
  await page.fill("#pin", pin);
  await page.click("#login-form button[type=submit]");
  try {
    await page.waitForSelector("#app.is-on", { timeout: 20000 });
    ok("live admin login works", true);
  } catch (err) {
    const msg = (await page.locator("#login-error").textContent() || err.message || "").slice(0, 120);
    ok("live admin login works", false, msg);
    const failed = results.filter((r) => !r.pass);
    console.log(`\n${results.length - failed.length}/${results.length} passed`);
    process.exitCode = 1;
    return;
  }

  await page.click('[data-view="orders"]');
  await page.waitForTimeout(800);
  const orderText = await page.locator("#main").innerText();
  ok("live website order appears in live orders", orderText.includes(stamp), "found");
  await page.click('[data-view="kitchen"]');
  await page.waitForTimeout(800);
  const kit = await page.locator("#main").innerText();
  ok("live order appears on the kitchen board", kit.includes(stamp), "found");
  if (await page.locator("[data-order-status]").count()) {
    await page.locator("[data-order-status]").first().selectOption("ready");
    await page.waitForTimeout(800);
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForSelector("#app.is-on", { timeout: 15000 });
    await page.click('[data-view="kitchen"]');
    await page.waitForTimeout(800);
    const st = await page.locator("[data-order-status]").first().inputValue();
    ok("live kitchen status can change", st === "ready", st);
  } else {
    ok("live kitchen status can change", false, "no status control");
  }

  await page.click('[data-view="party"]');
  await page.waitForTimeout(800);
  const partyAdmin = await page.locator("#main").innerText();
  ok("live party enquiry appears in admin", partyAdmin.includes(partyStamp), "found");

  await page.click('[data-view="menu"]');
  await page.waitForSelector("#menu-table", { timeout: 15000 });
  await page.fill("#menu-filter", "ZAF-STA-HUMMUS");
  const row = page.locator("tr[data-item-id='ZAF-STA-HUMMUS']");
  const original = await row.locator('[data-f="websitePrice"]').inputValue();
  const nextPrice = String(Number(original) + 1);
  await row.locator('[data-f="websitePrice"]').fill(nextPrice);
  await row.locator("[data-save]").click();
  await page.waitForTimeout(1000);
  const pub = await page.request.get(base + "/api/menu");
  const menuJson = await pub.json();
  const item = (menuJson.items || []).find((i) => i.id === "ZAF-STA-HUMMUS");
  ok("live menu price edit appears on the public menu", item && String(item.websitePrice) === nextPrice, item ? String(item.websitePrice) : "missing");
  // Restore the original reference price so we do not leave a test bump in production.
  await row.locator('[data-f="websitePrice"]').fill(original);
  await row.locator("[data-save]").click();
  await page.waitForTimeout(800);
} finally {
  await mobile.close();
  await desktop.close();
  await browser.close();
}

const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
if (failed.length) process.exitCode = 1;
