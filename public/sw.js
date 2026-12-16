/* ARCHRON Service Worker (Bible Vol.08 Layer 4) — app-shell + static data cache.
   Cache-first for same-origin static assets & public/data/*.json,
   network-first for navigations (fresh HTML when online, cache offline). */
const CACHE = "archron-v1";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      cache.addAll(["/", "/manifest.webmanifest", "/spiral-of-becoming.svg", "/archron-logo.jpg"]).catch(() => undefined),
    ),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isNavigation = req.mode === "navigate";
  const isStatic =
    /\.(js|css|woff2?|svg|jpg|jpeg|png|webp|avif|webmanifest|json)$/.test(url.pathname) ||
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/data/");

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      if (isNavigation) {
        try {
          const fresh = await fetch(req);
          if (fresh.ok) cache.put(req, fresh.clone());
          return fresh;
        } catch {
          const cached = await cache.match(req);
          if (cached) return cached;
          return cache.match("/");
        }
      }
      if (isStatic) {
        const cached = await cache.match(req);
        if (cached) return cached;
        const fresh = await fetch(req);
        if (fresh.ok) cache.put(req, fresh.clone());
        return fresh;
      }
      return fetch(req);
    })(),
  );
});
