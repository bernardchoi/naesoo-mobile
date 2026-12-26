const CACHE_NAME = "naesoo-mobile-bc20d2ce27";
const CORE_ASSETS = ["./","./index.html","./manifest.json","./app-icon.svg","./app-icon-192.png","./app-icon-512.png","./app-icon-maskable-512.png","./verses.json","./robots.txt","./archive.json","./archive.html","./bulletins/2026-12-27.json","./bulletins/2026-12-20.json","./bulletins/2026-12-13.json","./bulletins/2026-12-06.json","./bulletins/2026-11-29.json","./bulletins/2026-11-22.json","./bulletins/2026-11-15.json","./bulletins/2026-11-08.json","./bulletins/2026-11-01.json","./bulletins/2026-10-25.json","./bulletins/2026-10-18.json","./bulletins/2026-10-11.json","./bulletins/2026-10-04.json","./bulletins/2026-09-27.json","./bulletins/2026-09-20.json","./bulletins/2026-09-13.json","./bulletins/2026-09-06.json","./bulletins/2026-08-30.json","./bulletins/2026-08-23.json","./bulletins/2026-08-09.json","./bulletins/2026-08-02.json","./bulletins/2026-07-26.json","./bulletins/2026-07-19.json","./bulletins/2026-07-12.json","./bulletins/2026-07-05.json","./bulletins/2026-06-28.json","./bulletins/2026-06-21.json","./bulletins/2026-06-14.json","./original/261227/261227 내수동교회 주보(최종)_7.jpg"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)));
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const isNavigation = event.request.mode === "navigate";
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok && new URL(event.request.url).origin === self.location.origin) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(event.request);
        if (cached) return cached;
        if (isNavigation) return caches.match("./index.html");
        return new Response("Offline", { status: 503, statusText: "Offline" });
      })
  );
});
