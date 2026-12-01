import crypto from "node:crypto";
import { CONTENT } from "./i18n/content.mjs";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import * as esbuild from "esbuild";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const seed = JSON.parse(await fs.readFile(path.join(root, "data/seed.json"), "utf8"));
const SITE_URL = (process.env.SITE_URL || seed.site.siteUrl).replace(/\/$/, "");

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function mapsUrl(branch) {
  return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(branch.mapsQuery);
}

function waUrl(branch, text) {
  const msg = text ? "?text=" + encodeURIComponent(text) : "";
  return "https://wa.me/" + branch.whatsapp + msg;
}

const IMG_DIMS = {};
const BUILD_ID = crypto.createHash("sha1")
  .update(await fs.readFile(path.join(root, "src/css/public.css")))
  .update(await fs.readFile(path.join(root, "src/js/site.js")))
  .update(await fs.readFile(path.join(root, "src/js/experience.js")))
  .update(await fs.readFile(path.join(root, "src/sw.js")))
  .update(await fs.readFile(path.join(root, "src/i18n/content.mjs")))
  .digest("hex").slice(0, 10);

function imgTag(id, { className = "", sizes = "100vw", alt, eager = false } = {}) {
  const image = seed.images.find((i) => i.id === id);
  if (!image) return "";
  const base = `/assets/images/${image.file}`;
  const a = esc(alt || image.alt);
  const load = eager ? `loading="eager" fetchpriority="high"` : `loading="lazy"`;
  return `<picture class="${esc(className)}">
    <source type="image/webp" srcset="${base}-480.webp 480w, ${base}-800.webp 800w, ${base}-1200.webp 1200w, ${base}-1600.webp 1600w" sizes="${esc(sizes)}">
    <img src="${base}-1200.webp" alt="${a}" width="${IMG_DIMS[id]?.w || 1200}" height="${IMG_DIMS[id]?.h || 800}" ${load} decoding="${eager ? "sync" : "async"}">
  </picture>`;
}

function captioned(id, opts = {}) {
  const image = seed.images.find((i) => i.id === id);
  const cls = opts.reveal === false ? "" : ` reveal ${opts.revealClass || ""}`;
  return `<figure class="photo-frame${cls}${opts.tilt ? " tilt" : ""}"${opts.tilt ? " data-tilt" : ""}>
    ${imgTag(id, opts)}
    <figcaption class="photo-caption" data-i18n="representative">${esc(image ? image.caption : "Representative image")}</figcaption>
    ${opts.tilt ? `<span class="tilt__shine" aria-hidden="true"></span>` : ""}
  </figure>`;
}

/* Eight-point star (khatim) used for the logo mark and the 3D hero ornament. */
function starPath(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const rr = i % 2 === 0 ? r : r * 0.72;
    const a = (Math.PI / 8) * i - Math.PI / 2;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
}

function markSvg(cls = "wordmark__mark") {
  return `<svg class="${cls}" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
    <rect x="8" y="8" width="24" height="24" fill="none" stroke="#c9a44a" stroke-width="1.6"/>
    <rect x="8" y="8" width="24" height="24" fill="none" stroke="#c9a44a" stroke-width="1.6" transform="rotate(45 20 20)"/>
    <circle cx="20" cy="20" r="5" fill="#e0c46a"/>
  </svg>`;
}

function ornamentSvg() {
  const ring = (r, dash = "") => `<circle cx="200" cy="200" r="${r}" fill="none" stroke="#e0c46a" stroke-opacity="0.55" stroke-width="1.2" ${dash}/>`;
  const petals = Array.from({ length: 16 }, (_, i) => `<ellipse cx="200" cy="62" rx="16" ry="46" fill="none" stroke="#c9a44a" stroke-opacity="0.6" stroke-width="1.1" transform="rotate(${i * 22.5} 200 200)"/>`).join("");
  const layer1 = `<svg viewBox="0 0 400 400" aria-hidden="true" focusable="false">${ring(196)}${ring(180, 'stroke-dasharray="2 8"')}${petals}${ring(120)}</svg>`;
  const layer2 = `<svg viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <rect x="70" y="70" width="260" height="260" fill="none" stroke="#e0c46a" stroke-opacity="0.8" stroke-width="2"/>
      <rect x="70" y="70" width="260" height="260" fill="none" stroke="#e0c46a" stroke-opacity="0.8" stroke-width="2" transform="rotate(45 200 200)"/>
      ${ring(130)}${ring(90, 'stroke-dasharray="1 6"')}
    </svg>`;
  const layer3 = `<svg viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <defs><linearGradient id="og" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4e7c2"/><stop offset="0.5" stop-color="#c9a44a"/><stop offset="1" stop-color="#7d6120"/></linearGradient></defs>
      <path d="${starPath(200, 200, 190)}" fill="url(#og)" fill-opacity="0.9"/>
      <path d="${starPath(200, 200, 120)}" fill="#0b221a" fill-opacity="0.85"/>
      <circle cx="200" cy="200" r="40" fill="url(#og)"/>
    </svg>`;
  return `<div class="hero__orn" aria-hidden="true"><div class="orn3d" data-orn>
    <div class="orn3d__layer orn3d__layer--1">${layer1}</div>
    <div class="orn3d__layer orn3d__layer--2">${layer2}</div>
    <div class="orn3d__glow"></div>
    <div class="orn3d__layer orn3d__layer--3">${layer3}</div>
  </div></div>`;
}

function flatStar(cls) {
  return `<svg class="${cls}" viewBox="0 0 400 400" aria-hidden="true" focusable="false"><path d="${starPath(200, 200, 196)}" fill="none" stroke="#e0c46a" stroke-width="2"/><path d="${starPath(200, 200, 140)}" fill="none" stroke="#e0c46a" stroke-width="1.5"/><circle cx="200" cy="200" r="70" fill="none" stroke="#e0c46a" stroke-width="1.2"/></svg>`;
}

const pages = {
  home: { path: "/", title: "Zaman’s Arabian Food, Hyderabad", description: seed.site.description, file: "index.html" },
  menu: { path: "/menu", title: "Menu — Zaman’s Arabian Food", description: "Searchable reference menu for Zaman’s Arabian Food in Hyderabad, with categories and prices. Prices may vary.", file: "menu.html" },
  branches: { path: "/branches", title: "Branches — Zaman’s Arabian Food", description: "Zaman’s Arabian Food branches at Santosh Nagar and Vijaya Nagar Colony, Hyderabad, with directions and listed contact numbers.", file: "branches.html" },
  order: { path: "/order", title: "Order Online — Zaman’s Arabian Food", description: "Order from Zaman’s Arabian Food in Hyderabad. Choose a branch, add dishes, and send an itemised order on WhatsApp.", file: "order.html" },
  party: { path: "/party", title: "Party Orders — Zaman’s Arabian Food", description: "Enquire about party and bulk food orders from Zaman’s Arabian Food, Hyderabad.", file: "party.html" },
  gallery: { path: "/gallery", title: "Gallery — Zaman’s Arabian Food", description: "Representative stock photographs of Arabian and Middle Eastern dishes. These are not photographs from Zaman’s kitchen.", file: "gallery.html" },
  about: { path: "/about", title: "About — Zaman’s Arabian Food", description: "Zaman’s Arabian Food serves Arabian, Afghani, Yemeni and Middle Eastern dishes at two Hyderabad branches.", file: "about.html" },
  contact: { path: "/contact", title: "Contact — Zaman’s Arabian Food", description: "Call, WhatsApp or get directions to Zaman’s Arabian Food at Santosh Nagar and Vijaya Nagar Colony, Hyderabad.", file: "contact.html" },
  notFound: { path: "/404", title: "Page not found — Zaman’s Arabian Food", description: seed.site.description, file: "404.html", noIndex: true },
};

function jsonLd() {
  const graph = seed.branches.map((b) => ({
    "@type": "Restaurant",
    "@id": `${SITE_URL}/branches#${b.id}`,
    name: "Zaman’s Arabian Food",
    image: `${SITE_URL}/og-image.jpg`,
    url: SITE_URL,
    servesCuisine: seed.site.cuisine,
    priceRange: "₹₹",
    telephone: b.phoneTel,
    address: {
      "@type": "PostalAddress",
      streetAddress: b.addressLines[0] + (b.addressLines[1] ? ", " + b.addressLines[1] : ""),
      addressLocality: b.name,
      addressRegion: "Telangana",
      postalCode: b.id === "santosh-nagar" ? "500059" : "500057",
      addressCountry: "IN",
    },
    hasMap: mapsUrl(b),
    areaServed: { "@type": "City", name: "Hyderabad" },
    acceptsReservations: "False",
  }));
  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}


function head(page, pageKey) {
  const title = esc(page.title);
  const desc = esc(page.description);
  const url = SITE_URL + (page.path === "/" ? "/" : page.path);
  const og = `${SITE_URL}/og-image.jpg`;
  const heroPreload = pageKey === "home"
    ? `<link rel="preload" as="image" href="/assets/images/mandi-1200.webp" imagesrcset="/assets/images/mandi-480.webp 480w, /assets/images/mandi-800.webp 800w, /assets/images/mandi-1200.webp 1200w, /assets/images/mandi-1600.webp 1600w" imagesizes="100vw" fetchpriority="high">`
    : "";
  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  ${page.noIndex ? `<meta name="robots" content="noindex">` : ""}
  <meta name="theme-color" content="#06140f">
  <meta name="format-detection" content="telephone=no">
  <link rel="canonical" href="${esc(url)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Zaman’s Arabian Food">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:url" content="${esc(url)}">
  <meta property="og:image" content="${esc(og)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Zaman’s Arabian Food, Hyderabad">
  <meta property="og:locale" content="en_IN">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${desc}">
  <meta name="twitter:image" content="${esc(og)}">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <script>(function(){var d=document.documentElement;d.classList.add("js");try{var l=localStorage.getItem("zamans-lang");if(l==="ar"||l==="ur"){d.lang=l;d.dir="rtl";d.classList.add("i18n-pending");window.__zI18n=fetch("/assets/i18n/"+l+".json?v=${BUILD_ID}").then(function(r){return r.json()});setTimeout(function(){d.classList.remove("i18n-pending")},2500);}}catch(e){}if(!("onpagereveal" in window))d.classList.add("js-fallback-vt");})();</script>
  ${heroPreload}
  <link rel="preload" href="/assets/fonts/cormorant-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/css/public.css?v=${BUILD_ID}">
  <script type="application/ld+json">${JSON.stringify(jsonLd())}</script>
</head>`;
}

const navItems = [
  ["home", "nav_home", "/"],
  ["menu", "nav_menu", "/menu"],
  ["branches", "nav_branches", "/branches"],
  ["order", "nav_order", "/order"],
  ["party", "nav_party", "/party"],
  ["gallery", "nav_gallery", "/gallery"],
  ["about", "nav_about", "/about"],
  ["contact", "nav_contact", "/contact"],
];

function navLinks(pageKey, className = "") {
  return navItems.map(([key, i18n, href]) => {
    const cur = key === pageKey ? ` aria-current="page"` : "";
    return `<a href="${href}" class="${className}" data-i18n="${i18n}"${cur}>${esc({
      home: "Home", menu: "Menu", branches: "Branches", order: "Order Online",
      party: "Party Orders", gallery: "Gallery", about: "About", contact: "Contact",
    }[key])}</a>`;
  }).join("\n");
}


function langSwitch(extraClass = "") {
  return `<div class="lang-switch ${extraClass}" role="group" aria-label="Language">
      <button type="button" data-lang="en" lang="en" aria-pressed="true">EN</button>
      <button type="button" data-lang="ar" lang="ar" aria-pressed="false" aria-label="العربية">عربي</button>
      <button type="button" data-lang="ur" lang="ur" aria-pressed="false" aria-label="اردو">اردو</button>
    </div>`;
}

function header(pageKey) {
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header" data-header>
  <div class="header-inner">
    <a class="wordmark" href="/" aria-label="Zaman’s Arabian Food, home" data-keep-en>
      ${markSvg()}
      <span class="wordmark__text">
        <span class="wordmark__name">Zaman’s</span>
        <span class="wordmark__sub">Arabian Food</span>
      </span>
    </a>
    <nav class="nav" aria-label="Primary">${navLinks(pageKey)}</nav>
    <button type="button" class="cart-btn" data-cart-open data-i18n-aria="open_cart" aria-label="Open cart" aria-haspopup="dialog">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 7h15l-1.5 9h-12L5 4H2"/><circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/></svg>
      <span class="cart-count" data-cart-count aria-hidden="true">0</span>
    </button>
    ${langSwitch("lang-switch--header")}
    <button type="button" class="nav-toggle" data-nav-toggle aria-expanded="false" aria-controls="nav-drawer" data-i18n-aria="open_menu" aria-label="Open menu">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
    </button>
  </div>
  <div class="progress" aria-hidden="true"></div>
</header>
<div class="nav-drawer" id="nav-drawer" data-nav-drawer>
  <div class="nav-drawer__shade" data-nav-shade></div>
  <nav class="nav-drawer__panel" aria-label="Primary" tabindex="-1">
    <div class="nav-drawer__head">
      ${markSvg("nav-drawer__mark")}
      <button type="button" class="icon-btn" data-nav-close data-i18n-aria="close_menu" aria-label="Close menu">×</button>
    </div>
    <div class="nav-drawer__inner">${navLinks(pageKey)}</div>
    <div class="drawer-lang"><span data-i18n="language">Language</span>${langSwitch()}</div>
  </nav>
</div>`;
}

function footer() {
  const cols = seed.branches.map((b) => `
    <div>
      <h2 class="footer-h">${esc(b.name)}</h2>
      <p>${b.addressLines.map(esc).join("<br>")}</p>
      <p><a href="tel:${esc(b.phoneTel)}">${esc(b.phoneDisplay)}</a><br>
      <a href="${esc(waUrl(b))}" rel="noopener" target="_blank" data-i18n="cta_whatsapp">WhatsApp</a>
      · <a href="${esc(mapsUrl(b))}" rel="noopener" target="_blank" data-i18n="cta_directions">Directions</a></p>
      <p class="muted">${esc(seed.site.hoursDisclaimer)}<br>${esc(b.hoursListed)}</p>
    </div>`).join("");
  return `<footer class="site-footer">
  <div class="pattern-bg" aria-hidden="true"></div>
  <div class="wrap footer-grid">
    <div>
      <div class="footer-brand">Zaman’s Arabian Food</div>
      <p>${esc(seed.site.tagline)}.</p>
      <p>${esc(seed.site.focus)}</p>
    </div>
    ${cols}
  </div>
  <div class="wrap footer-copy">
    <span>Hyderabad, Telangana</span>
    <button type="button" class="text-btn" data-toggle-3d data-i18n="toggle_3d">3D atmosphere</button>
    <span><span data-i18n="powered">Powered by</span> <a href="${esc(seed.site.amersphere)}" target="_blank" rel="noopener">Amersphere.com</a></span>
  </div>
</footer>`;
}

function cartDrawer() {
  return `<div class="cart-drawer" data-cart-drawer>
    <div class="cart-drawer__shade" data-cart-shade></div>
    <aside class="cart-drawer__panel" role="dialog" aria-modal="true" aria-labelledby="cart-title" tabindex="-1">
      <div class="cart-drawer__head">
        <h2 id="cart-title" data-i18n="cart">Your cart</h2>
        <button type="button" class="icon-btn" data-cart-close aria-label="Close cart">×</button>
      </div>
      <div data-cart-lines aria-live="polite"></div>
      <div class="cart-total"><span data-i18n="total">Reference total</span><span data-cart-total>₹0</span></div>
      <p class="muted" style="font-size:0.85rem" data-i18n="prices_vary">${esc(seed.site.priceDisclaimer)}</p>
      <a class="btn btn--gold" href="/order#order-form" data-cart-checkout><span data-i18n="checkout">Send order on WhatsApp</span></a>
    </aside>
  </div>
  <button type="button" class="cart-fab" data-cart-fab aria-label="Open cart"><span><span data-i18n="view_cart">View cart</span> · <span data-fab-count>0</span></span><b data-fab-total>₹0</b></button>`;
}

function publicMenuJson() {
  return {
    disclaimer: seed.site.priceDisclaimer,
    updatedAt: 0,
    categories: seed.categories,
    items: seed.items.map(publicItem),
  };
}

function publicItem(it) {
  return {
    id: it.id,
    name: it.name,
    category: it.category,
    portion: it.portion,
    unit: it.unit,
    websitePrice: it.websitePrice,
    priceMin: it.priceMin,
    priceMax: it.priceMax,
    priceNote: it.priceNote,
    description: it.description,
    dietary: it.dietary,
    available: it.available,
    branches: it.branches,
    bestseller: it.bestseller,
  };
}


/* Server-rendered menu (same markup as site.js paintMenu in English), so the page does not shift when JS runs. */
function moneyStr(n) {
  const num = Number(n);
  if (!Number.isFinite(num)) return "";
  return "₹" + num.toLocaleString("en-IN");
}
function priceLabelStr(item) {
  if (item.priceMin != null && item.priceMax != null) return moneyStr(item.priceMin) + "–" + moneyStr(item.priceMax).replace("₹", "");
  let s = moneyStr(item.websitePrice);
  if (item.unit === "piece") s += " / piece";
  return s;
}
function menuHtml(withAdd) {
  const menu = publicMenuJson();
  const cats = menu.categories.slice().sort((a, b) => (a.order || 0) - (b.order || 0));
  let i = 0;
  return cats.map((c) => {
    const items = menu.items.filter((it) => it.category === c.id);
    if (!items.length) return "";
    return `<section class="menu-section" id="cat-${esc(c.id)}"><h2>${esc(c.name)} <small>${items.length}</small></h2><ul class="menu-list">${items.map((it) => {
      const meta = [it.portion, it.unit === "piece" ? "per piece" : "", it.priceNote, it.available === false ? "Currently unavailable" : ""].filter(Boolean).join(" · ");
      return `<li class="menu-item${it.available === false ? " is-unavailable" : ""}" data-item-id="${esc(it.id)}" style="--i:${i++}">
          <div class="menu-item__name">${esc(it.name)}</div>
          <div class="menu-item__price">${esc(priceLabelStr(it))}</div>
          <div class="menu-item__meta">${esc(meta)}</div>
          ${withAdd ? `<button type="button" class="menu-item__add" data-add="${esc(it.id)}" aria-label="${esc("Add: " + it.name)}" ${it.available === false ? "disabled" : ""}><span aria-hidden="true">+</span> <span data-add-label>Add</span></button>` : ""}
        </li>`;
    }).join("")}</ul></section>`;
  }).join("");
}

function branchOptions() {
  return seed.branches.map((b) => `<option value="${esc(b.id)}">${esc(b.name)}</option>`).join("");
}

function branchesScript() {
  const coords = {
    "santosh-nagar": { lat: 17.35215, lng: 78.50627, geoNote: "Listed restaurant location, Fatima Shopping Plaza." },
    "vijaya-nagar": { lat: 17.39522, lng: 78.45608, geoNote: "Approximate area of the listed address (Syed Azam Colony, near Hussaini Masjid)." },
  };
  const slim = seed.branches.map((b) => ({
    id: b.id, name: b.name, whatsapp: b.whatsapp, phoneTel: b.phoneTel,
    hoursListed: b.hoursListed, services: b.services,
    ...(coords[b.id] || {}),
  }));
  return `<script>window.__ZAMANS_BRANCHES = ${JSON.stringify(slim)};</script>`;
}

function seedMenuScript() {
  return `<script type="application/json" id="seed-menu">${JSON.stringify(publicMenuJson())}</script>`;
}

function scripts() {
  return `${branchesScript()}
  <script>window.__ZAMANS_BUILD=${JSON.stringify(BUILD_ID)};</script>
  <script src="/assets/js/site.js?v=${BUILD_ID}" defer></script>`;
}

function preloader() {
  return `<div class="preloader" data-preloader role="status">
  <button type="button" class="preloader__skip" data-preloader-skip data-i18n="skip_intro">Skip</button>
  ${markSvg("preloader__mark")}
  <p class="preloader__name">Zaman’s</p>
  <p class="preloader__sub">Arabian Food</p>
</div>`;
}

function layout(pageKey, page, body) {
  return `${head(page, pageKey)}
<body data-page="${esc(pageKey)}">
${preloader()}
${header(pageKey)}
<main id="main" tabindex="-1">${body}</main>
${footer()}
${cartDrawer()}
${scripts()}
</body>
</html>
`;
}

function pageHero(kicker, title, lede) {
  return `<section class="page-hero">${flatStar("page-hero__star")}<div class="wrap">
    <div class="kicker">${esc(kicker)}</div>
    <h1>${esc(title)}</h1>
    ${lede ? `<p class="lede">${lede}</p>` : ""}
  </div></section>`;
}

function marquee() {
  const words = [...seed.signatures.map((s) => s.name), ...seed.site.cuisine.map((c) => `${c} kitchen`)];
  const group = (hidden) => `<div class="marquee__group"${hidden ? ` aria-hidden="true"` : ""}>${words.map((w) => `<span>${esc(w)}</span>`).join("")}</div>`;
  return `<div class="marquee" role="presentation"><div class="marquee__track">${group(false)}${group(true)}</div></div>`;
}

function homePage() {
  const sigs = seed.signatures.map((s, i) => `<div class="flip reveal" style="--d:${i % 3}" data-flip>
      <button type="button" class="flip__btn">
        <span class="flip__inner">
          <span class="flip__face flip__front">
            <span class="flip__num">${String(i + 1).padStart(2, "0")}</span>
            <span class="flip__title">${esc(s.name)}</span>
            <span class="flip__hint" aria-hidden="true">Tap to reveal ↻</span>
          </span>
          <span class="flip__face flip__back">
            <span><span class="flip__title">${esc(s.name)}</span><span class="flip__note">${esc(s.note)}</span></span>
            <span class="flip__hint" aria-hidden="true">Ask the branch about today’s availability</span>
          </span>
        </span>
      </button>
    </div>`).join("");
  const branchCards = seed.branches.map((b, i) => branchCard(b, i)).join("");
  const stats = [
    [seed.items.length, "Dishes on the reference menu"],
    [seed.categories.length, "Menu categories"],
    [seed.site.cuisine.length, "Cuisines: Arabian, Afghani, Yemeni, Middle Eastern"],
    [seed.branches.length, "Branches in Hyderabad"],
  ].map(([n, l], i) => `<div class="stat reveal" style="--d:${i}"><span class="stat__num" data-count="${n}">${n}</span><span class="stat__label">${esc(l)}</span></div>`).join("");
  return `
<section class="hero" data-hero>
  <div class="hero__media" data-parallax>${imgTag("mandi", { sizes: "100vw", alt: seed.images[0].alt, eager: true })}</div>
  <div class="hero__shade"></div>
  <canvas class="hero__canvas" data-hero-canvas aria-hidden="true"></canvas>
  ${ornamentSvg()}
  <div class="hero__content">
    <div class="kicker">Arabian kitchen · Hyderabad</div>
    <h1><span class="line"><span>Zaman’s</span></span><span class="line"><span class="gold-text">Arabian Food</span></span></h1>
    <p class="lede">${esc(seed.site.tagline)}. ${esc(seed.site.focus)}</p>
    <div class="actions">
      <a class="btn btn--gold" href="/menu"><span data-i18n="cta_menu">View the menu</span> <svg class="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
      <a class="btn btn--ghost" href="/order"><span data-i18n="cta_order">Order online</span></a>
    </div>
    <ul class="hero__facts">
      <li>Santosh Nagar</li>
      <li>Vijaya Nagar Colony</li>
      <li>Dining · Takeaway · Delivery</li>
    </ul>
  </div>
  <a class="scroll-cue" href="#intro" aria-label="Scroll to the next section"></a>
</section>
${marquee()}
<section class="section" id="intro"><div class="wrap">
  <div class="card-grid">
    <div class="reveal reveal--left">${captioned("spread", { sizes: "(min-width: 800px) 50vw, 100vw", reveal: false, tilt: true })}</div>
    <div class="reveal reveal--right">
      <div class="kicker kicker--dark">The kitchen’s craft</div>
      <h2>Arabian, Afghani, Yemeni and Middle Eastern dishes</h2>
      <div class="ornament"></div>
      <p>${esc(seed.site.focus)} Dining, takeaway and delivery are listed at both Hyderabad branches.</p>
      <p class="muted">The photographs on this website are licensed stock images used for atmosphere. They are not photographs of Zaman’s kitchen, staff or plated dishes.</p>
      <p class="muted" style="font-size:0.9rem">${esc(seed.site.priceDisclaimer)}</p>
      <div class="actions">
        <a class="btn btn--line" href="/about" data-i18n="nav_about">About</a>
        <a class="btn btn--line" href="/gallery" data-i18n="nav_gallery">Gallery</a>
      </div>
    </div>
  </div>
  <div class="stats" style="margin-top:3rem">${stats}</div>
</div></section>
<section class="section section--pattern" data-pattern-section>
  <canvas class="pattern-canvas" data-pattern-canvas aria-hidden="true"></canvas>
  <div class="wrap pattern-copy reveal">
    <div class="kicker">Geometry</div>
    <h2>A pattern drawn from Arabian ornament</h2>
    <div class="ornament"></div>
    <p>An eight-pointed star motif, used as this site’s mark, assembling in space. It is a decorative homage, not a historical reconstruction.</p>
  </div>
</section>
<section class="section section--emerald"><div class="pattern-bg" aria-hidden="true"></div><div class="wrap" style="position:relative">
  <div class="section__head reveal">
    <div class="kicker">Specialities</div>
    <h2>Dishes guests often come for</h2>
    <div class="ornament"></div>
    <p>Names taken from public menu listings. Availability should be confirmed with the branch.</p>
  </div>
  <div class="sig-stage" data-sig-stage>
    <div class="sig-stage__scene">
      <div class="sig-ring" data-sig-ring>${sigs}</div>
    </div>
    <div class="sig-stage__nav">
      <button type="button" class="icon-btn" data-sig-prev data-i18n-aria="prev_dish" aria-label="Previous dish">‹</button>
      <button type="button" class="icon-btn" data-sig-next data-i18n-aria="next_dish" aria-label="Next dish">›</button>
    </div>
  </div>
  <div class="sig-grid sig-grid--static">${sigs}</div>
  <div class="actions reveal" style="margin-top:2rem"><a class="btn btn--gold" href="/menu"><span data-i18n="cta_menu">View the menu</span> <svg class="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div>
</div></section>
<section class="section section--sand"><div class="wrap">
  <div class="section__head reveal">
    <div class="kicker kicker--dark">Visit</div>
    <h2>Two branches in Hyderabad</h2>
    <div class="ornament"></div>
  </div>
  <div class="branch-grid">${branchCards}</div>
</div></section>
<section class="section section--charcoal"><div class="wrap split split--center">
  <div class="reveal reveal--left">
    <div class="kicker">Gatherings</div>
    <h2>Party and bulk orders</h2>
    <p>Advance bulk dishes listed on the existing public menu include 30- and 50-member handi, bulk Bukhari rice, Mutton Mandi, Mutton Pulao and Beef Pulao.</p>
    <p class="muted">${esc(seed.site.partyPolicyNote)}</p>
    <a class="btn btn--gold" href="/party"><span data-i18n="nav_party">Party Orders</span> <svg class="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
  </div>
  <div class="reveal reveal--right">${captioned("kunafa", { sizes: "(min-width: 800px) 50vw, 100vw", reveal: false, tilt: true })}</div>
</div></section>`;
}

function branchCard(b, i = 0) {
  return `<article class="branch-card reveal tilt" data-tilt style="--d:${i}">
    <span class="tilt__shine" aria-hidden="true"></span>
    <div class="branch-card__badge">Branch ${String(i + 1).padStart(2, "0")}</div>
    <h3>${esc(b.name)}</h3>
    <p>${b.addressLines.map(esc).join("<br>")}</p>
    <p class="muted">${esc(b.landmark)}</p>
    <p><strong data-i18n="hours">Listed hours</strong><br>${esc(b.hoursListed)}
      <br><span class="open-badge" data-open-badge data-branch-hours="${esc(b.id)}" hidden></span>
      <br><span class="muted" data-i18n="hours_note">${esc(seed.site.hoursDisclaimer)}</span></p>
    <p><a href="tel:${esc(b.phoneTel)}">${esc(b.phoneDisplay)}</a>${b.phoneStatus === "unconfirmed" ? `<br><span class="muted">This number is from a public listing and should be confirmed.</span>` : ""}</p>
    ${b.fssai ? `<p class="muted">FSSAI (as listed): ${esc(b.fssai)}</p>` : ""}
    <div class="actions">
      <a class="btn btn--gold" href="${esc(waUrl(b))}" target="_blank" rel="noopener" data-i18n="cta_whatsapp">WhatsApp</a>
      <a class="btn btn--line" href="tel:${esc(b.phoneTel)}" data-i18n="cta_call">Call</a>
      <a class="btn btn--line" href="${esc(mapsUrl(b))}" target="_blank" rel="noopener" data-i18n="cta_directions">Directions</a>
    </div>
  </article>`;
}

function chips() {
  const all = `<button type="button" class="chip" data-chip="" aria-pressed="true" data-i18n="all">All</button>`;
  const rest = seed.categories.map((c) => `<button type="button" class="chip" data-chip="${esc(c.id)}" aria-pressed="false">${esc(c.name)}</button>`).join("");
  return `<div class="chips" role="group" aria-label="Menu categories">${all}${rest}</div>`;
}

function menuTools(id) {
  return `<div class="menu-tools menu-tools--sticky">
      <label class="visually-hidden" for="${id}" data-i18n="search_placeholder">Search the menu</label>
      <div class="search-wrap">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input class="search" id="${id}" type="search" data-menu-search data-i18n-placeholder="search_placeholder" placeholder="Search the menu" autocomplete="off" enterkeyhint="search">
      </div>
      ${chips()}
      <p class="menu-count" data-menu-count aria-live="polite">${seed.items.length} dishes shown</p>
    </div>`;
}

function explorerTools() {
  return `<div class="explorer-tools">
      <div class="chips chips--diet" role="group" aria-label="Dietary filter" data-i18n-aria="diet_filter">
        <button type="button" class="chip" data-diet="" aria-pressed="true" data-i18n="all">All</button>
        <button type="button" class="chip" data-diet="vegetarian" aria-pressed="false" data-i18n="diet_veg">Vegetarian</button>
        <button type="button" class="chip" data-diet="non-vegetarian" aria-pressed="false" data-i18n="diet_nonveg">Non-vegetarian</button>
      </div>
      <p class="muted explorer-note" data-i18n="spice_note">Spice levels are not listed on the public menu, so they are not shown here.</p>
    </div>
    <div class="specials" data-specials hidden></div>
    <aside class="platter" data-platter>
      <h2 data-i18n="platter_title">Build a mandi platter</h2>
      <p class="muted" data-i18n="platter_lede">Choose a listed mandi or rice speciality and a portion size. Prices are the reference menu prices.</p>
      <div data-platter-list></div>
    </aside>`;
}

function menuPage() {
  return `${pageHero("Our menu", "A searchable reference menu", esc(seed.site.priceDisclaimer))}
  <section class="section" style="padding-top:1.5rem"><div class="wrap">
    ${menuTools("menu-search")}
    ${explorerTools()}
    <p class="note" data-i18n="prices_vary">${esc(seed.site.priceDisclaimer)}</p>
    <div data-menu-root data-ssr>${menuHtml(false)}</div>
    <div class="actions" style="margin-top:1rem"><a class="btn btn--gold" href="/order"><span data-i18n="cta_order">Order online</span> <svg class="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div>
  </div></section>
  ${seedMenuScript()}`;
}

function branchesPage() {
  return `${pageHero("Our branches", "Santosh Nagar and Vijaya Nagar Colony", "Both branches are in Hyderabad. Listed hours and the Vijaya Nagar Colony phone number should be confirmed with the management.")}
  <section class="section section--sand"><div class="wrap"><h2 class="visually-hidden">Branch details</h2><div class="branch-grid">${seed.branches.map((b, i) => branchCard(b, i)).join("")}</div></div></section>`;
}

function orderPage() {
  return `${pageHero("Order online", "Choose a branch, build a cart, send it on WhatsApp", "There is no payment gateway. Your itemised order is recorded for the branch and then opens in WhatsApp so the team can confirm it.")}
  <section class="section" style="padding-top:1.5rem"><div class="wrap order-layout">
    <div class="order-menu">
      <h2>Add dishes</h2>
      <a class="btn btn--line jump-details" href="#order-form">Go to your details ↓</a>
      ${menuTools("order-search")}
      ${explorerTools()}
      <div data-menu-root data-allow-add="true" data-ssr>${menuHtml(true)}</div>
    </div>
    <form class="form" id="order-form" data-order-form novalidate>
      <h2 class="form__title" style="font-size:1.8rem">Your details</h2>
      <div class="field">
        <label for="order-branch" data-i18n="branch">Branch</label>
        <select id="order-branch" name="branchId" data-branch-select required>
          <option value="" data-i18n="choose_branch">Choose a branch</option>
          ${branchOptions()}
        </select>
        <button type="button" class="btn btn--line locate-btn" data-locate-branch data-i18n="use_location">Use my location</button>
        <p class="muted locate-status" data-locate-status role="status"></p>
        <p class="open-badge" data-open-badge-form hidden></p>
        <button type="button" class="text-btn" data-reorder hidden data-i18n="order_again">Order again</button>
      </div>
      <div class="field-row">
        <div class="field">
          <label for="order-name" data-i18n="name">Name</label>
          <input id="order-name" name="name" required autocomplete="name">
        </div>
        <div class="field">
          <label for="order-mobile" data-i18n="mobile">Mobile number</label>
          <input id="order-mobile" name="mobile" type="tel" required inputmode="tel" autocomplete="tel" placeholder="10-digit mobile">
        </div>
      </div>
      <div class="field">
        <label for="order-fulfillment" data-i18n="fulfilment">How would you like to receive this?</label>
        <select id="order-fulfillment" name="fulfillment">
          <option value="takeaway" data-i18n="takeaway">Takeaway</option>
          <option value="dining" data-i18n="dining">Dine-in</option>
          <option value="delivery" data-i18n="delivery">Delivery</option>
        </select>
      </div>
      <div class="field">
        <label for="order-slot" data-i18n="time_slot">Requested time (optional)</label>
        <select id="order-slot" name="timeSlot" data-time-slot>
          <option value="" data-i18n="no_preference">No preference</option>
        </select>
        <p class="muted" style="font-size:0.85rem;margin:0" data-i18n="hours_note">${esc(seed.site.hoursDisclaimer)}</p>
      </div>
      <div class="field" data-address-field hidden>
        <label for="order-address" data-i18n="address">Delivery address</label>
        <textarea id="order-address" name="address" autocomplete="street-address"></textarea>
        <p class="muted" style="font-size:0.85rem;margin:0" data-i18n="delivery_note">${esc("Delivery availability and charges will be confirmed by the branch on WhatsApp.")}</p>
      </div>
      <div class="field">
        <label for="order-notes" data-i18n="notes">Notes (optional)</label>
        <textarea id="order-notes" name="notes"></textarea>
      </div>
      <p class="hp" aria-hidden="true"><label>Company <input name="company" tabindex="-1" autocomplete="off"></label></p>
      <p class="order-summary"><span data-i18n="total">Reference total</span><span><span data-summary-count>0</span> · <span data-cart-total>₹0</span></span></p>
      <p class="muted" style="font-size:0.85rem;margin:0" data-i18n="prices_vary">${esc(seed.site.priceDisclaimer)}</p>
      <p class="form-status" data-form-status role="status"></p>
      <button class="btn btn--gold" type="submit" data-i18n="checkout">Send order on WhatsApp</button>
    </form>
  </div></section>
  ${seedMenuScript()}`;
}

function partyPage() {
  const offers = seed.site.partyOfferings.map((o) => `<li>${esc(o)}</li>`).join("");
  return `${pageHero("Party orders", "Bulk food for gatherings", esc(seed.site.partyPolicyNote))}
  <section class="section"><div class="wrap split">
    <div class="reveal reveal--left">
      <h2>Listed bulk offerings</h2>
      <div class="ornament"></div>
      <p>The existing public menu advertises advance bulk orders for:</p>
      <ul class="list-gold">${offers}</ul>
      <p class="note">${esc(seed.site.partyPolicyNote)}</p>
      ${captioned("kebab-flame", { sizes: "(min-width: 800px) 45vw, 100vw", reveal: false, tilt: true })}
    </div>
    <form class="form reveal reveal--right" data-party-form novalidate>
      <h2 class="form__title" style="font-size:1.8rem">Send an enquiry</h2>
      <div class="field">
        <label for="party-branch" data-i18n="branch">Branch</label>
        <select id="party-branch" name="branchId" required>
          <option value="" data-i18n="choose_branch">Choose a branch</option>
          ${branchOptions()}
        </select>
      </div>
      <div class="field-row">
        <div class="field"><label for="party-name" data-i18n="name">Name</label><input id="party-name" name="name" required autocomplete="name"></div>
        <div class="field"><label for="party-mobile" data-i18n="mobile">Mobile number</label><input id="party-mobile" name="mobile" type="tel" required inputmode="tel" autocomplete="tel" placeholder="10-digit mobile"></div>
      </div>
      <div class="field-row">
        <div class="field"><label for="party-date" data-i18n="event_date">Event date</label><input id="party-date" name="eventDate" type="date" required></div>
        <div class="field"><label for="party-guests" data-i18n="guests">Number of guests</label>
          <input id="party-guests" name="guests" type="number" min="1" max="400" step="1" inputmode="numeric" required>
          <input type="range" min="1" max="400" step="1" value="30" data-guest-slider data-i18n-aria="guests_slider" aria-label="Number of guests">
        </div>
      </div>
      <div class="field"><label for="party-location" data-i18n="location">Event location</label><input id="party-location" name="location" required></div>
      <div class="tray-guide" data-tray-guide>
        <h3 data-i18n="tray_title">Tray guide (estimate only)</h3>
        <p data-tray-text></p>
        <p class="muted" data-i18n="tray_disclaimer">This is a rough quantity guide, not a quote and not a price. Confirm trays, packing and any payment with the branch.</p>
      </div>
      <div class="field"><label for="party-dishes" data-i18n="dishes">Preferred dishes</label><textarea id="party-dishes" name="dishes"></textarea></div>
      <div class="field"><label for="party-budget" data-i18n="budget">Budget (optional)</label><input id="party-budget" name="budget" inputmode="numeric"></div>
      <p class="hp" aria-hidden="true"><label>Company <input name="company" tabindex="-1" autocomplete="off"></label></p>
      <p class="form-status" data-form-status role="status"></p>
      <button class="btn btn--gold" type="submit" data-i18n="send_enquiry">Send enquiry on WhatsApp</button>
    </form>
  </div></section>`;
}

function galleryPage() {
  const figs = seed.images.map((im, i) => `<figure class="photo-frame reveal reveal--zoom tilt" data-tilt data-gallery style="--d:${i % 3}">
      <button type="button" data-lightbox="/assets/images/${esc(im.file)}-1600.webp" data-alt="${esc(im.alt)}" aria-label="Enlarge: ${esc(im.alt)}">
        ${imgTag(im.id, { sizes: "(min-width: 800px) 33vw, 50vw" })}
      </button>
      <figcaption class="photo-caption" data-i18n="representative">${esc(im.caption)}</figcaption>
      <span class="tilt__shine" aria-hidden="true"></span>
    </figure>`).join("");
  return `${pageHero("Gallery", "Representative photographs", "These are licensed stock photographs of Arabian and Middle Eastern food, used to set a tone for the website. They are not photographs of Zaman’s kitchen, interiors or plated dishes.")}
  <section class="section"><div class="wrap"><div class="gallery-grid">${figs}</div>
    <p class="muted" style="margin-top:1.5rem">Photographers are credited in CREDITS.md. Every image is labelled “Representative image”.</p>
  </div></section>
  <dialog class="lightbox" data-lightbox-dialog aria-label="Enlarged photograph">
    <button type="button" class="icon-btn" data-lightbox-close aria-label="Close">×</button>
    <img alt="" data-lightbox-img width="1600" height="1067">
    <p data-i18n="representative">Representative image</p>
  </dialog>`;
}

function aboutPage() {
  return `${pageHero("About us", "Zaman’s Arabian Food", esc(seed.site.tagline))}
  <section class="section"><div class="wrap split split--center">
    <div class="reveal reveal--left">
      <div class="kicker kicker--dark">Our story so far</div>
      <p>Zaman’s Arabian Food serves Arabian, Afghani, Yemeni and Middle Eastern dishes in Hyderabad. The kitchen’s focus is grilled meats, traditional rice preparations, breads and Arabian desserts.</p>
      <p>There are two branches: Santosh Nagar and Vijaya Nagar Colony. Public listings describe dining, takeaway and delivery at both.</p>
      <p>This page does not invent a founding story, awards or years in business. Those details can be added when the management shares them.</p>
      <p class="muted">${esc(seed.site.tagline)} is a suggested tagline pending the client’s approval.</p>
      <div class="actions"><a class="btn btn--gold" href="/menu" data-i18n="cta_menu">View the menu</a><a class="btn btn--line" href="/branches" data-i18n="nav_branches">Branches</a></div>
    </div>
    <div class="reveal reveal--right">${captioned("kebab-grill", { sizes: "(min-width: 800px) 50vw, 100vw", reveal: false, tilt: true })}</div>
  </div></section>
  ${marquee()}`;
}

function contactPage() {
  const cards = seed.branches.map((b, i) => branchCard(b, i)).join("");
  return `${pageHero("Contact us", "WhatsApp, a call, or directions", "Choose the branch you need. The Vijaya Nagar Colony number is taken from a public listing and should be confirmed.")}
  <section class="section section--sand"><div class="wrap">
    <h2 class="visually-hidden">Branch details</h2>
    <div class="contact-grid">${cards}</div>
  </div></section>
  <section class="section"><div class="wrap split">
    <div class="reveal">
      <h2>Share a word with the team</h2>
      <div class="ornament"></div>
      <p class="muted">This short form is recorded for the branch. It is not a public review.</p>
    </div>
    <form class="form reveal" data-feedback-form novalidate>
      <div class="field-row">
        <div class="field"><label for="fb-name" data-i18n="name">Name</label><input id="fb-name" name="name" autocomplete="name"></div>
        <div class="field"><label for="fb-mobile" data-i18n="mobile">Mobile number</label><input id="fb-mobile" name="mobile" type="tel" inputmode="tel" autocomplete="tel"></div>
      </div>
      <div class="field"><label for="fb-branch" data-i18n="branch">Branch</label>
        <select id="fb-branch" name="branchId"><option value="" data-i18n="either_branch">Either branch</option>${branchOptions()}</select>
      </div>
      <div class="field"><label for="fb-message" data-i18n="message">Message</label><textarea id="fb-message" name="message" required></textarea></div>
      <p class="hp" aria-hidden="true"><label>Company <input name="company" tabindex="-1" autocomplete="off"></label></p>
      <p class="form-status" data-form-status role="status"></p>
      <button class="btn btn--gold" type="submit" data-i18n="feedback_send">Send feedback</button>
    </form>
  </div></section>`;
}

function notFoundPage() {
  return `${pageHero("404", "This page is not on the menu", "The link may be out of date.")}
  <section class="section"><div class="wrap"><div class="actions"><a class="btn btn--gold" href="/">Back to the home page</a><a class="btn btn--line" href="/menu" data-i18n="cta_menu">View the menu</a></div></div></section>`;
}

async function copyFile(from, to) {
  await fs.mkdir(path.dirname(to), { recursive: true });
  await fs.copyFile(from, to);
}

async function processImages() {
  const srcDir = path.join(root, "assets/images/src");
  const outDir = path.join(root, "assets/images");
  await fs.mkdir(outDir, { recursive: true });
  for (const image of seed.images) {
    const src = path.join(srcDir, `${image.file}.jpg`);
    for (const width of [480, 800, 1200, 1600]) {
      const dest = path.join(outDir, `${image.file}-${width}.webp`);
      const info = await sharp(src).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 64, effort: 6, smartSubsample: true }).toFile(dest);
      if (width === 1200) IMG_DIMS[image.id] = { w: info.width, h: info.height };
    }
  }
}

function icoFromPngs(pngs) {
  /* ICO container with embedded PNG images (supported by all current browsers). */
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  const dir = Buffer.alloc(16 * pngs.length);
  let offset = 6 + dir.length;
  pngs.forEach(({ size, buf }, i) => {
    const o = i * 16;
    dir.writeUInt8(size >= 256 ? 0 : size, o); dir.writeUInt8(size >= 256 ? 0 : size, o + 1);
    dir.writeUInt8(0, o + 2); dir.writeUInt8(0, o + 3);
    dir.writeUInt16LE(1, o + 4); dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(buf.length, o + 8); dir.writeUInt32LE(offset, o + 12);
    offset += buf.length;
  });
  return Buffer.concat([header, dir, ...pngs.map((p) => p.buf)]);
}

async function makeIcons() {
  /* Path-only logo mark (no text), so it renders identically everywhere. */
  const iconSvg = (pad) => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4e7c2"/><stop offset="0.5" stop-color="#e0c46a"/><stop offset="1" stop-color="#a8842e"/></linearGradient></defs>
  <rect width="64" height="64" rx="${pad ? 0 : 14}" fill="#0b221a"/>
  <path d="${starPath(32, 32, pad ? 19 : 25)}" fill="url(#g)"/>
  <path d="${starPath(32, 32, pad ? 12 : 16)}" fill="#0b221a"/>
  <circle cx="32" cy="32" r="${pad ? 5 : 6.5}" fill="url(#g)"/>
</svg>`;
  const svg = iconSvg(false);
  await fs.writeFile(path.join(root, "favicon.svg"), svg);
  const buf = Buffer.from(svg);
  const padded = Buffer.from(iconSvg(true));
  for (const [name, size, src] of [["favicon-32.png", 32, buf], ["favicon-48.png", 48, buf], ["apple-touch-icon.png", 180, padded], ["icon-192.png", 192, padded], ["icon-512.png", 512, padded]]) {
    await sharp(src, { density: 600 }).resize(size, size).png().toFile(path.join(root, name));
  }
  const icoParts = [];
  for (const size of [16, 32, 48]) icoParts.push({ size, buf: await sharp(buf, { density: 600 }).resize(size, size).png().toBuffer() });
  await fs.writeFile(path.join(root, "favicon.ico"), icoFromPngs(icoParts));
  const star = (cx, cy, r, fill, op = 1) => `<path d="${starPath(cx, cy, r)}" fill="${fill}" fill-opacity="${op}"/>`;
  const ogSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="bg" cx="0.8" cy="0.1" r="1"><stop offset="0" stop-color="#1b4b3b"/><stop offset="0.6" stop-color="#0b221a"/><stop offset="1" stop-color="#06140f"/></radialGradient>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4e7c2"/><stop offset="0.5" stop-color="#e0c46a"/><stop offset="1" stop-color="#a8842e"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  ${star(1010, 315, 260, "none")}
  <path d="${starPath(1010, 315, 260)}" fill="none" stroke="#c9a44a" stroke-opacity="0.35" stroke-width="2"/>
  <path d="${starPath(1010, 315, 190)}" fill="none" stroke="#c9a44a" stroke-opacity="0.5" stroke-width="2"/>
  ${star(1010, 315, 110, "url(#g)", 0.9)}
  ${star(1010, 315, 70, "#0b221a")}
  <rect x="48" y="48" width="1104" height="534" fill="none" stroke="#c9a44a" stroke-width="2"/>
  <text x="110" y="290" font-family="Georgia, serif" font-size="104" fill="#fbf7ef">Zaman’s</text>
  <text x="114" y="365" font-family="Georgia, serif" font-size="40" letter-spacing="10" fill="#e0c46a">ARABIAN FOOD</text>
  <text x="114" y="440" font-family="Georgia, serif" font-size="28" fill="#e5d4b0">Arabian · Afghani · Yemeni · Middle Eastern — Hyderabad</text>
</svg>`;
  await sharp(Buffer.from(ogSvg)).jpeg({ quality: 86 }).toFile(path.join(root, "og-image.jpg"));
  await fs.writeFile(path.join(root, "site.webmanifest"), JSON.stringify({
    name: "Zaman’s Arabian Food",
    short_name: "Zaman’s",
    start_url: "/",
    scope: "/",
    id: "/",
    display: "standalone",
    lang: "en",
    dir: "ltr",
    description: "Reference menu, WhatsApp ordering and party enquiries for Zaman’s Arabian Food, Hyderabad.",
    background_color: "#06140f",
    theme_color: "#0b221a",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" },
    ],
  }, null, 2));
  const robots = `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nSitemap: ${SITE_URL}/sitemap.xml\n`;
  await fs.writeFile(path.join(root, "robots.txt"), robots);
  const urls = ["/", "/menu", "/branches", "/order", "/party", "/gallery", "/about", "/contact"];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE_URL}${u === "/" ? "/" : u}</loc></url>`).join("\n")}
</urlset>
`;
  await fs.writeFile(path.join(root, "sitemap.xml"), sitemap);
}

async function writePages() {
  const bodies = {
    home: homePage(),
    menu: menuPage(),
    branches: branchesPage(),
    order: orderPage(),
    party: partyPage(),
    gallery: galleryPage(),
    about: aboutPage(),
    contact: contactPage(),
    notFound: notFoundPage(),
  };
  for (const [key, page] of Object.entries(pages)) {
    const html = layout(key, page, bodies[key]);
    await fs.writeFile(path.join(root, page.file), html);
  }
}

async function writeI18n() {
  await fs.mkdir(path.join(root, "assets/i18n"), { recursive: true });
  ["ar", "ur"].forEach(() => {});
  for (const [i, lang] of [[0, "ar"], [1, "ur"]]) {
    const dict = Object.fromEntries(Object.entries(CONTENT).map(([en, tr]) => [en, tr[i]]));
    await fs.writeFile(path.join(root, `assets/i18n/${lang}.json`), JSON.stringify(dict));
  }
}

async function writeOffline() {
  const html = `${head({ title: "You’re offline — Zaman’s Arabian Food", description: "This page is shown when the connection drops.", path: "/offline", noIndex: true }, "offline")}
<body data-page="offline">
${header("home")}
<main id="main" class="section"><div class="wrap">
  <h1>You’re offline</h1>
  <p>The last saved pages of this site may still be available. Menu prices and new orders need a connection so they can reach the branch.</p>
  <a class="btn btn--gold" href="/">Back to the home page</a>
</div></main>
${footer()}
${scripts()}
</body></html>`;
  await fs.writeFile(path.join(root, "offline.html"), html);
}

async function writeSw() {
  const src = await fs.readFile(path.join(root, "src/sw.js"), "utf8");
  await fs.writeFile(path.join(root, "sw.js"), src.replaceAll("BUILD_ID", BUILD_ID));
}

async function bundleExperience() {
  await esbuild.build({
    entryPoints: [path.join(root, "src/js/experience.js")],
    bundle: true,
    format: "esm",
    minify: true,
    outfile: path.join(root, "assets/js/experience.js"),
    target: ["es2020"],
    legalComments: "none",
    logLevel: "warning",
  });
}

async function copyStatic() {
  await copyFile(path.join(root, "src/css/public.css"), path.join(root, "assets/css/public.css"));
  await copyFile(path.join(root, "src/js/site.js"), path.join(root, "assets/js/site.js"));
  await bundleExperience();
}

await fs.mkdir(path.join(root, "assets/css"), { recursive: true });
await fs.mkdir(path.join(root, "assets/js"), { recursive: true });
await processImages();
await makeIcons();
await copyStatic();
await writeI18n();
await writePages();
await writeOffline();
await writeSw();
console.log("Built public site for", SITE_URL);
