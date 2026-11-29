import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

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

function imgTag(id, { className = "", sizes = "100vw", alt } = {}) {
  const image = seed.images.find((i) => i.id === id);
  if (!image) return "";
  const base = `/assets/images/${image.file}`;
  const a = esc(alt || image.alt);
  return `<picture class="${esc(className)}">
    <source type="image/webp" srcset="${base}-800.webp 800w, ${base}-1200.webp 1200w, ${base}-1600.webp 1600w" sizes="${esc(sizes)}">
    <img src="${base}-1200.webp" alt="${a}" width="1200" height="800" loading="lazy" decoding="async">
  </picture>`;
}

function captioned(id, opts = {}) {
  const image = seed.images.find((i) => i.id === id);
  return `<figure class="photo-frame reveal">
    ${imgTag(id, opts)}
    <figcaption class="photo-caption" data-i18n="representative">${esc(image ? image.caption : "Representative image")}</figcaption>
  </figure>`;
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

function head(page) {
  const title = esc(page.title);
  const desc = esc(page.description);
  const url = SITE_URL + (page.path === "/" ? "/" : page.path);
  const og = `${SITE_URL}/og-image.jpg`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  ${page.noIndex ? `<meta name="robots" content="noindex">` : ""}
  <link rel="canonical" href="${esc(url)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Zaman’s Arabian Food">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:url" content="${esc(url)}">
  <meta property="og:image" content="${esc(og)}">
  <meta property="og:locale" content="en_IN">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${desc}">
  <meta name="twitter:image" content="${esc(og)}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/favicon-32.png" sizes="32x32">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="preload" href="/assets/fonts/cormorant-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/css/public.css">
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

function header(pageKey) {
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="header-inner">
    <a class="wordmark" href="/">
      <span class="wordmark__name">Zaman’s</span>
      <span class="wordmark__sub">Arabian Food</span>
    </a>
    <nav class="nav" aria-label="Primary">${navLinks(pageKey)}</nav>
    <button type="button" class="cart-btn" data-cart-open data-i18n-aria="open_cart" aria-label="Open cart">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 7h15l-1.5 9h-12L5 4H2"/><circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/></svg>
      <span class="cart-count" data-cart-count>0</span>
    </button>
    <div class="lang-switch" role="group" aria-label="Language">
      <button type="button" data-lang="en" aria-pressed="true">EN</button>
      <button type="button" data-lang="ar" aria-pressed="false">ع</button>
      <button type="button" data-lang="ur" aria-pressed="false">اردو</button>
    </div>
    <button type="button" class="nav-toggle" data-nav-toggle aria-expanded="false" data-i18n-aria="open_menu" aria-label="Open menu">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
    </button>
  </div>
  <div class="nav-drawer" data-nav-drawer>${navLinks(pageKey)}</div>
</header>`;
}

function footer() {
  const cols = seed.branches.map((b) => `
    <div>
      <h3 style="color:var(--cream-50);font-size:1.25rem">${esc(b.name)}</h3>
      <p>${b.addressLines.map(esc).join("<br>")}</p>
      <p><a href="tel:${esc(b.phoneTel)}">${esc(b.phoneDisplay)}</a><br>
      <a href="${esc(waUrl(b))}" rel="noopener" target="_blank" data-i18n="cta_whatsapp">WhatsApp</a>
      · <a href="${esc(mapsUrl(b))}" rel="noopener" target="_blank" data-i18n="cta_directions">Directions</a></p>
      <p class="muted">${esc(seed.site.hoursDisclaimer)}<br>${esc(b.hoursListed)}</p>
    </div>`).join("");
  return `<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>
      <div class="footer-brand">Zaman’s Arabian Food</div>
      <p>${esc(seed.site.tagline)}.</p>
      <p>${esc(seed.site.focus)}</p>
    </div>
    ${cols}
  </div>
  <div class="wrap footer-copy">
    <span>Hyderabad</span>
    <span><span data-i18n="powered">Powered by</span> <a href="${esc(seed.site.amersphere)}" target="_blank" rel="noopener">Amersphere.com</a></span>
  </div>
</footer>`;
}

function cartDrawer() {
  return `<div class="cart-drawer" data-cart-drawer hidden-open>
    <div class="cart-drawer__shade" data-cart-shade></div>
    <aside class="cart-drawer__panel" aria-label="Cart">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem">
        <h2 data-i18n="cart">Your cart</h2>
        <button type="button" class="icon-btn" data-cart-close aria-label="Close" style="color:var(--emerald-900);border-color:var(--line)">×</button>
      </div>
      <div data-cart-lines></div>
      <div class="cart-total"><span data-i18n="total">Reference total</span><span data-cart-total>₹0</span></div>
      <p class="muted" data-i18n="prices_vary">${esc(seed.site.priceDisclaimer)}</p>
      <a class="btn btn--gold" href="/order" data-i18n="checkout">Send order on WhatsApp</a>
    </aside>
  </div>`;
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

function branchOptions() {
  return seed.branches.map((b) => `<option value="${esc(b.id)}">${esc(b.name)}</option>`).join("");
}

function branchesScript() {
  const slim = seed.branches.map((b) => ({ id: b.id, name: b.name, whatsapp: b.whatsapp, phoneTel: b.phoneTel }));
  return `<script>window.__ZAMANS_BRANCHES = ${JSON.stringify(slim)};</script>`;
}

function seedMenuScript() {
  return `<script type="application/json" id="seed-menu">${JSON.stringify(publicMenuJson())}</script>`;
}

function scripts() {
  return `${branchesScript()}
  <script src="/assets/js/site.js" defer></script>`;
}

function layout(pageKey, page, body) {
  return `${head(page)}
<body data-page="${esc(pageKey)}">
${header(pageKey)}
<main id="main">${body}</main>
${footer()}
${cartDrawer()}
${scripts()}
</body>
</html>
`;
}

function pageHero(kicker, title, lede) {
  return `<section class="page-hero"><div class="wrap">
    <div class="kicker">${esc(kicker)}</div>
    <h1>${esc(title)}</h1>
    ${lede ? `<p class="lede" style="color:var(--cream-200);max-width:40rem">${lede}</p>` : ""}
  </div></section>`;
}

function homePage() {
  const sigs = seed.signatures.map((s) => `<article class="card sig-card reveal"><h3>${esc(s.name)}</h3><p class="muted">${esc(s.note)}</p></article>`).join("");
  const branchCards = seed.branches.map((b) => branchCard(b)).join("");
  return `
<section class="hero">
  <div class="hero__media">${imgTag("mandi", { sizes: "100vw", alt: seed.images[0].alt }).replace("loading=\"lazy\"", "loading=\"eager\" fetchpriority=\"high\"")}</div>
  <div class="hero__shade"></div>
  <div class="hero__content">
    <div class="kicker">Hyderabad</div>
    <h1>Zaman’s Arabian Food</h1>
    <p class="lede">${esc(seed.site.tagline)}. ${esc(seed.site.focus)} Two branches: Santosh Nagar and Vijaya Nagar Colony.</p>
    <div class="actions">
      <a class="btn btn--gold" href="/menu" data-i18n="cta_menu">View the menu</a>
      <a class="btn btn--ghost" href="/order" data-i18n="cta_order">Order online</a>
    </div>
  </div>
</section>
<section class="section"><div class="wrap">
  <div class="section__head reveal">
    <div class="kicker" style="color:var(--gold-700)">The kitchen’s craft</div>
    <h2>Arabian, Afghani, Yemeni and Middle Eastern dishes</h2>
    <div class="ornament"></div>
    <p>${esc(seed.site.focus)} Dining, takeaway and delivery are listed at both Hyderabad branches.</p>
  </div>
  <div class="card-grid">
    <div class="reveal">${captioned("spread", { sizes: "(min-width: 800px) 50vw, 100vw" })}</div>
    <div class="reveal">
      <p>This is a public website for Zaman’s Arabian Food. The photographs on these pages are generic, licensed stock images used for atmosphere. They are not photographs of Zaman’s kitchen, staff or plated dishes.</p>
      <p class="muted">${esc(seed.site.priceDisclaimer)}</p>
      <a class="btn btn--line" href="/about" data-i18n="nav_about">About</a>
    </div>
  </div>
</div></section>
<section class="section section--emerald"><div class="wrap">
  <div class="section__head reveal">
    <div class="kicker">Specialities</div>
    <h2>Dishes guests often come for</h2>
    <div class="ornament"></div>
    <p>Names taken from public menu listings. Availability should be confirmed with the branch.</p>
  </div>
  <div class="sig-grid">${sigs}</div>
</div></section>
<section class="section"><div class="wrap">
  <div class="section__head reveal">
    <div class="kicker" style="color:var(--gold-700)">Visit</div>
    <h2>Two branches in Hyderabad</h2>
    <div class="ornament"></div>
  </div>
  <div class="branch-grid">${branchCards}</div>
</div></section>
<section class="section section--charcoal"><div class="wrap" style="display:grid;gap:1.5rem;grid-template-columns:repeat(auto-fit,minmax(16rem,1fr));align-items:center">
  <div class="reveal">
    <div class="kicker">Gatherings</div>
    <h2>Party and bulk orders</h2>
    <p>Advance bulk dishes listed on the existing public menu include 30- and 50-member handi, bulk Bukhari rice, Mutton Mandi, Mutton Pulao and Beef Pulao.</p>
    <p>${esc(seed.site.partyPolicyNote)}</p>
    <a class="btn btn--gold" href="/party" data-i18n="nav_party">Party Orders</a>
  </div>
  <div class="reveal">${captioned("kunafa", { sizes: "(min-width: 800px) 50vw, 100vw" })}</div>
</div></section>`;
}

function branchCard(b) {
  return `<article class="branch-card reveal">
    <h3>${esc(b.name)}</h3>
    <p>${b.addressLines.map(esc).join("<br>")}</p>
    <p class="muted">${esc(b.landmark)}</p>
    <p><strong data-i18n="hours">Listed hours</strong><br>${esc(b.hoursListed)}<br><span class="muted" data-i18n="hours_note">${esc(seed.site.hoursDisclaimer)}</span></p>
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
  return `<div class="chips" role="tablist" aria-label="Menu categories">${all}${rest}</div>`;
}

function menuPage() {
  return `${pageHero("Our menu", "A searchable reference menu", esc(seed.site.priceDisclaimer))}
  <section class="section"><div class="wrap">
    <div class="menu-tools">
      <label class="visually-hidden" for="menu-search" data-i18n="search_placeholder">Search the menu</label>
      <input class="search" id="menu-search" type="search" data-menu-search data-i18n-placeholder="search_placeholder" placeholder="Search the menu" autocomplete="off">
      ${chips()}
    </div>
    <p class="note" data-i18n="prices_vary">${esc(seed.site.priceDisclaimer)}</p>
    <div data-menu-root></div>
  </div></section>
  ${seedMenuScript()}`;
}

function branchesPage() {
  return `${pageHero("Our branches", "Santosh Nagar and Vijaya Nagar Colony", "Both branches are in Hyderabad. Listed hours and the Vijaya Nagar Colony phone number should be confirmed with the management.")}
  <section class="section"><div class="wrap"><div class="branch-grid">${seed.branches.map(branchCard).join("")}</div></div></section>`;
}

function orderPage() {
  return `${pageHero("Order online", "Choose a branch, build a cart, send it on WhatsApp", "There is no payment gateway. Your itemised order is recorded for the branch and then opens in WhatsApp so the team can confirm it.")}
  <section class="section"><div class="wrap" style="display:grid;gap:2rem">
    <form class="form" data-order-form novalidate>
      <div class="field">
        <label for="order-branch" data-i18n="branch">Branch</label>
        <select id="order-branch" name="branchId" data-branch-select required>
          <option value="" data-i18n="choose_branch">Choose a branch</option>
          ${branchOptions()}
        </select>
      </div>
      <div class="field">
        <label for="order-name" data-i18n="name">Name</label>
        <input id="order-name" name="name" required autocomplete="name">
      </div>
      <div class="field">
        <label for="order-mobile" data-i18n="mobile">Mobile number</label>
        <input id="order-mobile" name="mobile" required inputmode="tel" autocomplete="tel">
      </div>
      <div class="field">
        <label for="order-fulfillment" data-i18n="fulfilment">How would you like to receive this?</label>
        <select id="order-fulfillment" name="fulfillment">
          <option value="takeaway" data-i18n="takeaway">Takeaway</option>
          <option value="dining" data-i18n="dining">Dine-in</option>
          <option value="delivery" data-i18n="delivery">Delivery</option>
        </select>
      </div>
      <div class="field" data-address-field hidden>
        <label for="order-address" data-i18n="address">Delivery address</label>
        <textarea id="order-address" name="address"></textarea>
        <p class="muted" data-i18n="delivery_note">${esc("Delivery availability and charges will be confirmed by the branch on WhatsApp.")}</p>
      </div>
      <div class="field">
        <label for="order-notes" data-i18n="notes">Notes (optional)</label>
        <textarea id="order-notes" name="notes"></textarea>
      </div>
      <p class="hp"><label>Company <input name="company" tabindex="-1" autocomplete="off"></label></p>
      <p class="note" data-i18n="prices_vary">${esc(seed.site.priceDisclaimer)}</p>
      <p class="form-status" data-form-status></p>
      <button class="btn btn--gold" type="submit" data-i18n="checkout">Send order on WhatsApp</button>
    </form>
    <div>
      <h2>Add dishes</h2>
      <div class="menu-tools">
        <input class="search" type="search" data-menu-search data-i18n-placeholder="search_placeholder" placeholder="Search the menu" autocomplete="off">
        ${chips()}
      </div>
      <div data-menu-root data-allow-add="true"></div>
    </div>
  </div></section>
  ${seedMenuScript()}`;
}

function partyPage() {
  const offers = seed.site.partyOfferings.map((o) => `<li>${esc(o)}</li>`).join("");
  return `${pageHero("Party orders", "Bulk food for gatherings", esc(seed.site.partyPolicyNote))}
  <section class="section"><div class="wrap" style="display:grid;gap:2rem;grid-template-columns:repeat(auto-fit,minmax(17rem,1fr))">
    <div>
      <h2>Listed bulk offerings</h2>
      <p>The existing public menu advertises advance bulk orders for:</p>
      <ul>${offers}</ul>
      <p class="note">${esc(seed.site.partyPolicyNote)}</p>
    </div>
    <form class="form" data-party-form novalidate>
      <div class="field">
        <label for="party-branch" data-i18n="branch">Branch</label>
        <select id="party-branch" name="branchId" required>
          <option value="" data-i18n="choose_branch">Choose a branch</option>
          ${branchOptions()}
        </select>
      </div>
      <div class="field"><label for="party-name" data-i18n="name">Name</label><input id="party-name" name="name" required autocomplete="name"></div>
      <div class="field"><label for="party-mobile" data-i18n="mobile">Mobile number</label><input id="party-mobile" name="mobile" required inputmode="tel" autocomplete="tel"></div>
      <div class="field"><label for="party-date" data-i18n="event_date">Event date</label><input id="party-date" name="eventDate" type="date" required></div>
      <div class="field"><label for="party-location" data-i18n="location">Event location</label><input id="party-location" name="location" required></div>
      <div class="field"><label for="party-guests" data-i18n="guests">Number of guests</label><input id="party-guests" name="guests" inputmode="numeric" required></div>
      <div class="field"><label for="party-dishes" data-i18n="dishes">Preferred dishes</label><textarea id="party-dishes" name="dishes"></textarea></div>
      <div class="field"><label for="party-budget" data-i18n="budget">Budget (optional)</label><input id="party-budget" name="budget"></div>
      <p class="hp"><label>Company <input name="company" tabindex="-1" autocomplete="off"></label></p>
      <p class="form-status" data-form-status></p>
      <button class="btn btn--gold" type="submit" data-i18n="send_enquiry">Send enquiry on WhatsApp</button>
    </form>
  </div></section>`;
}

function galleryPage() {
  const figs = seed.images.map((im) => captioned(im.id, { sizes: "(min-width: 800px) 33vw, 50vw" })).join("");
  return `${pageHero("Gallery", "Representative photographs", "These are licensed stock photographs of Arabian and Middle Eastern food, used to set a tone for the website. They are not photographs of Zaman’s kitchen, interiors or plated dishes.")}
  <section class="section"><div class="wrap"><div class="gallery-grid">${figs}</div>
    <p class="muted" style="margin-top:1.5rem">Photographers are credited in CREDITS.md. Every image is labelled “Representative image”.</p>
  </div></section>`;
}

function aboutPage() {
  return `${pageHero("About us", "Zaman’s Arabian Food", esc(seed.site.tagline))}
  <section class="section"><div class="wrap" style="display:grid;gap:2rem;grid-template-columns:repeat(auto-fit,minmax(17rem,1fr))">
    <div>
      <p>Zaman’s Arabian Food serves Arabian, Afghani, Yemeni and Middle Eastern dishes in Hyderabad. The kitchen’s focus is grilled meats, traditional rice preparations, breads and Arabian desserts.</p>
      <p>There are two branches: Santosh Nagar and Vijaya Nagar Colony. Public listings describe dining, takeaway and delivery at both.</p>
      <p>This page does not invent a founding story, awards or years in business. Those details can be added when the management shares them.</p>
      <p class="muted">${esc(seed.site.tagline)} is a suggested tagline pending the client’s approval.</p>
    </div>
    ${captioned("kebab-grill", { sizes: "(min-width: 800px) 50vw, 100vw" })}
  </div></section>`;
}

function contactPage() {
  const cards = seed.branches.map((b) => branchCard(b)).join("");
  return `${pageHero("Contact us", "WhatsApp, a call, or directions", "Choose the branch you need. The Vijaya Nagar Colony number is taken from a public listing and should be confirmed.")}
  <section class="section"><div class="wrap">
    <div class="contact-grid">${cards}</div>
    <h2 style="margin-top:2.5rem">Share a word with the team</h2>
    <p class="muted">This short form is recorded for the branch. It is not a public review.</p>
    <form class="form" data-feedback-form novalidate style="max-width:32rem">
      <div class="field"><label for="fb-name" data-i18n="name">Name</label><input id="fb-name" name="name" autocomplete="name"></div>
      <div class="field"><label for="fb-mobile" data-i18n="mobile">Mobile number</label><input id="fb-mobile" name="mobile" inputmode="tel" autocomplete="tel"></div>
      <div class="field"><label for="fb-branch" data-i18n="branch">Branch</label>
        <select id="fb-branch" name="branchId"><option value="">Either branch</option>${branchOptions()}</select>
      </div>
      <div class="field"><label for="fb-message">Message</label><textarea id="fb-message" name="message" required></textarea></div>
      <p class="hp"><label>Company <input name="company" tabindex="-1" autocomplete="off"></label></p>
      <p class="form-status" data-form-status></p>
      <button class="btn btn--gold" type="submit" data-i18n="feedback_send">Send feedback</button>
    </form>
  </div></section>`;
}

function notFoundPage() {
  return `${pageHero("404", "This page is not on the menu", "The link may be out of date.")}
  <section class="section"><div class="wrap"><a class="btn btn--gold" href="/">Back to the home page</a></div></section>`;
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
    for (const width of [800, 1200, 1600]) {
      const dest = path.join(outDir, `${image.file}-${width}.webp`);
      await sharp(src).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toFile(dest);
    }
  }
}

async function makeIcons() {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="12" fill="#0b221a"/>
  <path d="M12 46 V22 Q32 8 52 22 V46 Q32 58 12 46 Z" fill="none" stroke="#c9a44a" stroke-width="2.2"/>
  <text x="32" y="40" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#fbf7ef">Z</text>
</svg>`;
  await fs.writeFile(path.join(root, "favicon.svg"), svg);
  const buf = Buffer.from(svg);
  for (const [name, size] of [["favicon-32.png", 32], ["favicon-48.png", 48], ["apple-touch-icon.png", 180], ["icon-192.png", 192], ["icon-512.png", 512]]) {
    await sharp(buf).resize(size, size).png().toFile(path.join(root, name));
  }
  const ogSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#06140f"/>
  <rect x="48" y="48" width="1104" height="534" fill="none" stroke="#c9a44a" stroke-width="2"/>
  <text x="600" y="300" text-anchor="middle" font-family="Georgia, serif" font-size="92" fill="#fbf7ef">Zaman’s</text>
  <text x="600" y="370" text-anchor="middle" font-family="Georgia, serif" font-size="42" letter-spacing="8" fill="#c9a44a">ARABIAN FOOD</text>
  <text x="600" y="450" text-anchor="middle" font-family="Georgia, serif" font-size="28" fill="#e5d4b0">Hyderabad</text>
</svg>`;
  await sharp(Buffer.from(ogSvg)).jpeg({ quality: 86 }).toFile(path.join(root, "og-image.jpg"));
  await fs.writeFile(path.join(root, "site.webmanifest"), JSON.stringify({
    name: "Zaman’s Arabian Food",
    short_name: "Zaman’s",
    start_url: "/",
    display: "standalone",
    background_color: "#06140f",
    theme_color: "#0b221a",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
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

async function copyStatic() {
  await copyFile(path.join(root, "src/css/public.css"), path.join(root, "assets/css/public.css"));
  await copyFile(path.join(root, "src/js/site.js"), path.join(root, "assets/js/site.js"));
}

await fs.mkdir(path.join(root, "assets/css"), { recursive: true });
await fs.mkdir(path.join(root, "assets/js"), { recursive: true });
await processImages();
await makeIcons();
await copyStatic();
await writePages();
console.log("Built public site for", SITE_URL);
