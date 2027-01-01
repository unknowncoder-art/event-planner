const CACHE = "events-v1";
self.addEventListener("install", (e) => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  const res = await fetch("/", { cache: "reload" });
  const assets = (await res.clone().text()).match(/\/assets\/[^"']+/g) ?? [];
  await cache.put("/", res);
  await cache.addAll(assets);
  await self.skipWaiting();
})()));
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const key of await caches.keys()) if (key !== CACHE) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  // bookings aur admin data kabhi cache nahi hota
  if (req.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api/")) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (req.mode === "navigate") {
      try {
        const res = await fetch(req);
        if (res.ok) await cache.put("/", res.clone());
        return res;
      } catch { return (await cache.match("/")) ?? Response.error(); }
    }
    const hit = await cache.match(req);
    const fresh = fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; });
    if (hit) { e.waitUntil(fresh.catch(() => {})); return hit; }
    return fresh;
  })());
});
