/* ARCHRON Service Worker v2 (Bible Vol.08 Layer 4) - app-shell + static data cache.
   - Auto-disables and unregisters itself on localhost / 127.0.0.1 / [::1] so local dev
     never serves stale JS/CSS/SVG assets.
   - Stale-While-Revalidate for same-origin static assets & public/data/*.json.
   - Network-First for navigations (fresh HTML when online, cache fallback offline). */
const CACHE = "archron-v2";

const IS_LOCALHOST =
  self.location.hostname === "localhost" ||
  self.location.hostname === "127.0.0.1" ||
  self.location.hostname === "[::1]" ||
  self.location.hostname.endsWith(".localhost");

self.addEventListener("install", (event) => {
  if (IS_LOCALHOST) {
    self.skipWaiting();
    return;
  }
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) =>
        cache
          .addAll(["/", "/manifest.webmanifest", "/spiral-of-becoming.svg", "/archron-logo.jpg"])
          .catch(() => undefined),
      ),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  if (IS_LOCALHOST) {
    event.waitUntil(
      caches
        .keys()
        .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
        .then(() => self.registration.unregister())
        .then(() => self.clients.claim())
        .catch(() => undefined),
    );
    return;
  }

  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  if (IS_LOCALHOST) return;

  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isNavigation = req.mode === "navigate";
  const isStatic =
    /\.(js|css|woff2?|svg|jpg|jpeg|png|webp|avif|webmanifest|json)$/.test(url.pathname) ||
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/data/");

  if (isNavigation) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        try {
          const fresh = await fetch(req);
          if (fresh.ok) cache.put(req, fresh.clone());
          return fresh;
        } catch {
          const cached = await cache.match(req);
          if (cached) return cached;
          return (await cache.match("/")) ?? Response.error();
        }
      })(),
    );
    return;
  }

  if (isStatic) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        const cached = await cache.match(req);
        const revalidate = fetch(req)
          .then((fresh) => {
            if (fresh.ok) cache.put(req, fresh.clone());
            return fresh;
          })
          .catch(() => undefined);

        if (cached) {
          event.waitUntil(revalidate);
          return cached;
        }
        const fresh = await revalidate;
        return fresh ?? Response.error();
      })(),
    );
  }
});
