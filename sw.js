/* Service worker for Zaman’s Arabian Food — caches the public shell for offline reading.
   Menu prices and orders still go to the network when it is available. */
const VERSION = "1e9f1db8e8";
const SHELL = "zamans-shell-" + VERSION;
const PAGES = ["/", "/menu", "/order", "/party", "/branches", "/gallery", "/about", "/contact", "/offline"];
const ASSETS = [
  "/assets/css/public.css?v=" + VERSION,
  "/assets/js/site.js?v=" + VERSION,
  "/favicon.svg",
  "/favicon.ico",
  "/icon-192.png",
  "/icon-512.png",
  "/apple-touch-icon.png",
  "/site.webmanifest",
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL);
    await Promise.all([...PAGES, ...ASSETS].map((u) => cache.add(u).catch(() => null)));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith("zamans-shell-") && k !== SHELL).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/admin")) return;
  if (url.pathname.startsWith("/assets/js/experience")) {
    event.respondWith(fetch(req).catch(() => caches.match(req)));
    return;
  }
  if (url.pathname.startsWith("/assets/") || url.pathname.match(/\.(css|js|woff2|png|svg|ico|webmanifest|webp|jpg)$/)) {
    event.respondWith(caches.match(req).then((hit) => {
      const fresh = fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(SHELL).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || fresh;
    }));
    return;
  }
  // Navigations: network first, cached page, then offline shell.
  if (req.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const res = await fetch(req);
        if (res && res.ok) {
          const cache = await caches.open(SHELL);
          cache.put(req, res.clone());
        }
        return res;
      } catch (_) {
        return (await caches.match(req)) || (await caches.match("/offline")) || (await caches.match("/"));
      }
    })());
  }
});
