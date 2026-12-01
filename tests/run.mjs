import { chromium, webkit } from "playwright";
import crypto from "node:crypto";
import { startServer } from "./server.mjs";

process.env.ZAMANS_MEMORY_DB = "1";
process.env.NODE_ENV = "test";
const TEST_PIN = "24680";
const salt = crypto.randomBytes(16).toString("hex");
process.env.ADMIN_PIN_SALT = salt;
process.env.ADMIN_PIN_HASH = crypto.scryptSync(TEST_PIN, Buffer.from(salt, "hex"), 32).toString("hex");
process.env.SESSION_SECRET = crypto.randomBytes(32).toString("hex");

const results = [];
function ok(name, pass, detail = "") {
  results.push({ name, pass, detail });
  const mark = pass ? "PASS" : "FAIL";
  console.log(`${mark}  ${name}${detail ? " — " + detail : ""}`);
}

function noOverflow(metrics) {
  return metrics.scrollWidth <= metrics.clientWidth + 1;
}

async function overflowCheck(page, label) {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  ok(`${label}: no horizontal overflow`, noOverflow(metrics), JSON.stringify(metrics));
}

const server = await startServer();
const port = server.address().port;
const base = `http://127.0.0.1:${port}`;

const browser = await chromium.launch({ args: ["--disable-dev-shm-usage"] });
const iphone = await browser.newContext({
  ...{ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1" },
});
const desktop = await browser.newContext({ viewport: { width: 1280, height: 800 } });

try {
  const mobilePage = await iphone.newPage();
  for (const path of ["/", "/menu", "/order", "/party", "/branches", "/gallery", "/about", "/contact", "/admin"]) {
    await mobilePage.goto(base + path, { waitUntil: "networkidle" });
    await overflowCheck(mobilePage, `iPhone 14 ${path}`);
  }

  // Regression: Arabic/Urdu (RTL) must not widen the page (the off-canvas skip link did, on iOS).
  for (const lang of ["ar", "ur"]) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await ctx.addInitScript((l) => localStorage.setItem("zamans-lang", l), lang);
    const pg = await ctx.newPage();
    for (const path of ["/", "/menu", "/order", "/party", "/contact"]) {
      await pg.goto(base + path, { waitUntil: "networkidle" });
      const m = await pg.evaluate(() => ({ dir: document.documentElement.dir, iw: innerWidth, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
      ok(`${lang} ${path}: RTL without overflow`, m.dir === "rtl" && m.iw === 390 && m.sw <= m.cw + 1, JSON.stringify(m));
    }
    await ctx.close();
  }
  for (const [name, bt] of [["webkit", webkit]]) {
    let wb;
    try { wb = await bt.launch(); } catch (e) { ok(`${name} available`, true, "skipped: " + e.message.split("\n")[0]); continue; }
    const ctx = await wb.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
    await ctx.addInitScript(() => localStorage.setItem("zamans-lang", "ar"));
    const pg = await ctx.newPage();
    await pg.goto(base + "/", { waitUntil: "networkidle" });
    const m = await pg.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    ok(`${name} Arabic home: no horizontal overflow`, m.sw <= m.cw + 1, JSON.stringify(m));
    await wb.close();
  }

  const desk = await desktop.newPage();
  await desk.goto(base + "/", { waitUntil: "networkidle" });
  await overflowCheck(desk, "desktop home");

  await desk.goto(base + "/menu", { waitUntil: "networkidle" });
  await desk.waitForSelector("[data-menu-root] .menu-item");
  const before = await desk.locator("[data-menu-root] .menu-item").count();
  await desk.fill("[data-menu-search]", "Kunafa");
  await desk.waitForTimeout(50);
  const mid = await desk.locator("[data-menu-root] .menu-item").count();
  const names = await desk.locator("[data-menu-root] .menu-item__name").allTextContents();
  ok("menu search filters to Kunafa", mid > 0 && mid < before && names.every((n) => n.toLowerCase().includes("kunafa")), `${mid} of ${before}`);

  // Order WhatsApp link
  await desk.goto(base + "/order", { waitUntil: "networkidle" });
  await desk.waitForSelector(".menu-item__add");
  ok("delivery address hidden for takeaway", !(await desk.locator("[data-address-field]").isVisible()));
  await desk.selectOption("#order-fulfillment", "delivery");
  ok("delivery address shown for delivery", await desk.locator("[data-address-field]").isVisible());
  await desk.selectOption("#order-fulfillment", "takeaway");
  await desk.selectOption("[data-branch-select]", "santosh-nagar");
  await desk.fill("#order-name", "Test Guest");
  await desk.fill("#order-mobile", "9876543210");
  await desk.locator(".menu-item__add").first().click();
  let waOrder = "";
  desk.once("framenavigated", () => {});
  await desk.route("https://wa.me/**", (route) => {
    waOrder = route.request().url();
    return route.abort();
  });
  await desk.click("[data-order-form] button[type=submit]");
  await desk.waitForTimeout(600);
  ok("order WhatsApp link builds", /wa\.me\/919100043090/.test(waOrder) && decodeURIComponent(waOrder).includes("Test Guest") && decodeURIComponent(waOrder).includes("New order"), waOrder.slice(0, 120));

  // Party WhatsApp
  await desk.unroute("https://wa.me/**");
  let waParty = "";
  await desk.goto(base + "/party", { waitUntil: "networkidle" });
  await desk.selectOption("#party-branch", "vijaya-nagar");
  await desk.fill("#party-name", "Amina");
  await desk.fill("#party-mobile", "9123456780");
  await desk.fill("#party-date", "2026-12-20");
  await desk.fill("#party-location", "Hyderabad");
  await desk.fill("#party-guests", "40");
  await desk.fill("#party-dishes", "Mutton Mandi");
  await desk.fill("#party-budget", "25000");
  await desk.route("https://wa.me/**", (route) => {
    waParty = route.request().url();
    return route.abort();
  });
  await desk.click("[data-party-form] button[type=submit]");
  await desk.waitForTimeout(600);
  const partyText = decodeURIComponent(waParty);
  ok("party WhatsApp link builds", /wa\.me\/919849272686/.test(waParty) && partyText.includes("Amina") && partyText.includes("40") && partyText.includes("Mutton Mandi"), waParty.slice(0, 120));

  // Unauthenticated API
  const unauth = await desk.request.get(base + "/api/orders");
  ok("unauthenticated GET /api/orders is rejected", unauth.status() === 401, String(unauth.status()));
  const unauthPatch = await desk.request.patch(base + "/api/menu", { data: { item: { id: "ZAF-STA-FOUL", websitePrice: 1 } }, headers: { Origin: base } });
  ok("unauthenticated PATCH /api/menu is rejected", unauthPatch.status() === 401, String(unauthPatch.status()));

  // Admin login
  await desk.goto(base + "/admin", { waitUntil: "networkidle" });
  await desk.fill("#pin", "0000");
  await desk.click("#login-form button[type=submit]");
  await desk.waitForTimeout(300);
  const wrong = (await desk.locator("#login-error").textContent() || "").toLowerCase();
  ok("wrong PIN is rejected", wrong.includes("wrong") || wrong.includes("pin"), wrong);
  await desk.fill("#pin", TEST_PIN);
  await desk.click("#login-form button[type=submit]");
  await desk.waitForSelector("#app.is-on", { timeout: 8000 });
  ok("admin login works", await desk.locator("#app.is-on").count() === 1);

  // Order appears in live orders + kitchen (from earlier submit; recorded in memory)
  await desk.click('[data-view="orders"]');
  await desk.waitForTimeout(400);
  const orderText = await desk.locator("#main").innerText();
  ok("website order appears in live orders", orderText.includes("Test Guest") && orderText.includes("9876543210"), orderText.slice(0, 200));
  await desk.click('[data-view="kitchen"]');
  await desk.waitForTimeout(400);
  const kit = await desk.locator("#main").innerText();
  ok("website order appears on the kitchen board", kit.includes("Test Guest"), kit.slice(0, 200));
  if (await desk.locator("[data-order-status]").count()) {
    await desk.locator("[data-order-status]").first().selectOption("preparing");
    await desk.waitForTimeout(400);
    await desk.reload({ waitUntil: "networkidle" });
    await desk.waitForSelector("#app.is-on");
    await desk.click('[data-view="kitchen"]');
    await desk.waitForTimeout(400);
    const afterStatus = await desk.locator("[data-order-status]").first().inputValue();
    ok("kitchen order status can change", afterStatus === "preparing", afterStatus);
  } else {
    ok("kitchen order status can change", false, "no status control");
  }

  await desk.click('[data-view="party"]');
  await desk.waitForTimeout(400);
  const partyAdmin = await desk.locator("#main").innerText();
  ok("party enquiry appears in admin", partyAdmin.includes("Amina") && partyAdmin.includes("Mutton Mandi"), partyAdmin.slice(0, 200));

  // Menu price edit
  await desk.click('[data-view="menu"]');
  await desk.waitForSelector("#menu-table");
  await desk.fill("#menu-filter", "ZAF-STA-FOUL");
  const foulRow = desk.locator("tr[data-item-id='ZAF-STA-FOUL']");
  const original = await foulRow.locator('[data-f="websitePrice"]').inputValue();
  const nextPrice = String(Number(original) + 7);
  await foulRow.locator('[data-f="websitePrice"]').fill(nextPrice);
  await foulRow.locator("[data-save]").click();
  await desk.waitForTimeout(600);
  const pub = await desk.request.get(base + "/api/menu");
  const menuJson = await pub.json();
  const foul = (menuJson.items || []).find((i) => i.id === "ZAF-STA-FOUL");
  ok("menu price edit appears on the public menu API", foul && String(foul.websitePrice) === nextPrice, JSON.stringify(foul && foul.websitePrice));
  await desk.goto(base + "/menu", { waitUntil: "networkidle" });
  await desk.fill("[data-menu-search]", "Foul");
  await desk.waitForTimeout(80);
  const foulPrice = await desk.locator("[data-item-id='ZAF-STA-FOUL'] .menu-item__price").textContent();
  ok("public menu page shows the edited price", (foulPrice || "").includes(nextPrice) || (foulPrice || "").includes("₹" + Number(nextPrice).toLocaleString("en-IN")), foulPrice);

  // New public features
  await desk.goto(base + "/menu", { waitUntil: "networkidle" });
  await desk.waitForSelector("[data-menu-root] .menu-item");
  const allCount = await desk.locator("[data-menu-root] .menu-item").count();
  await desk.locator("[data-diet='vegetarian']").click();
  await desk.waitForTimeout(80);
  const vegCount = await desk.locator("[data-menu-root] .menu-item").count();
  ok("veg filter narrows the menu", vegCount > 0 && vegCount < allCount, `${vegCount} of ${allCount}`);

  await desk.goto(base + "/order", { waitUntil: "networkidle" });
  await desk.waitForSelector("[data-platter-select]");
  const optVal = await desk.locator("[data-platter-select]").first().inputValue();
  await desk.locator("[data-platter-add]").first().click();
  await desk.waitForTimeout(200);
  const inCart = await desk.evaluate(() => { try { return JSON.parse(localStorage.getItem("zamans-cart") || "null"); } catch { return null; } });
  // cart key may differ; also look at a badge or summary
  const summary = await desk.locator("[data-summary-count]").textContent();
  ok("platter add puts a listed portion in the cart", (summary && Number(summary) >= 1) || (optVal && JSON.stringify(inCart || {}).includes(optVal)), `summary=${summary} id=${optVal}`);
  ok("nearest-branch control is present", await desk.locator("[data-locate-branch]").count() === 1);
  ok("time slot picker is present", await desk.locator("[data-time-slot]").count() === 1);

  await desk.goto(base + "/party", { waitUntil: "networkidle" });
  await desk.fill("#party-guests", "80");
  await desk.waitForTimeout(50);
  const guide = (await desk.locator("[data-tray-text]").textContent() || "");
  ok("party tray guide updates with guest count", /80/.test(guide) && /estimate|handi|50-member/i.test(guide), guide);
  const sw = await desk.request.get(base + "/sw.js");
  ok("service worker is served", sw.status() === 200 && (await sw.text()).includes("zamans-shell-"), String(sw.status()));
  const off = await desk.request.get(base + "/offline");
  ok("offline shell page is served", off.status() === 200, String(off.status()));
  const man = await desk.request.get(base + "/site.webmanifest");
  const manBody = await man.text();
  ok("PWA manifest has standalone display", man.status() === 200 && manBody.includes("standalone"), manBody.slice(0, 80));

  const webglOff = await desktop.newPage();
  await webglOff.goto(base + "/?noscene=1", { waitUntil: "networkidle" });
  const noCanvasPaint = await webglOff.evaluate(() => !document.documentElement.classList.contains("has-3d"));
  ok("noscene keeps the static hero", noCanvasPaint);
  await overflowCheck(webglOff, "home without 3D");
  await webglOff.close();

} finally {
  await iphone.close();
  await desktop.close();
  await browser.close();
  server.close();
}

const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
if (failed.length) {
  process.exitCode = 1;
}
