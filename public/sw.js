// Offline reading. Pages are network-first with a cached copy; hashed assets are
// cache-first. Works at any path, because everything is relative to the scope.
const CACHE = "polymath-r9", SCOPE = new URL(self.registration.scope), at = (p) => new URL(p, SCOPE).href;
// Other projects published on the same domain look after themselves.
const OTHER = /^(madrigal-influence-|items-income-tax-system|IncomeTaxEvaluationSystem|polymath\/|vidyorbit\/)/;
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["./", "offline.html", "site.js", "favicon.png", "logo-atom.webp"].map(at))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => /^polymath/.test(k) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== SCOPE.origin || !u.pathname.startsWith(SCOPE.pathname) || /\/demo-data\//.test(u.pathname) || OTHER.test(u.pathname.slice(SCOPE.pathname.length))) return; // the demo's data is too big to keep
  const put = (res) => { if (res.status === 200) { const c = res.clone(); caches.open(CACHE).then((k) => k.put(r, c)); } return res; };
  if (/\/(bundle|vendor)\//.test(u.pathname)) e.respondWith(caches.match(r).then((h) => h || fetch(r).then(put)));
  else e.respondWith(fetch(r).then(put).catch(() => caches.match(r, { ignoreSearch: r.mode === "navigate" }).then((h) => h || (r.mode === "navigate" ? caches.match(at("offline.html")) : Response.error()))));
});

// App updates. The page keeps the version it last saw in the "pmeta" cache. Where the browser allows it
// (installed apps on Android and desktop Chrome or Edge), it wakes this worker about twice a day to check
// version.json and shows a notification when the site has a new version.
const META = "pmeta", VKEY = at("__seen-version");
const seen = () => caches.open(META).then((c) => c.match(VKEY)).then((r) => (r ? r.text() : ""));
const remember = (v) => caches.open(META).then((c) => c.put(VKEY, new Response(v)));
async function checkVersion() {
  const r = await fetch(at("version.json"), { cache: "no-store" }); if (!r.ok) return;
  const v = await r.json(), old = await seen();
  if (!old) return remember(v.app);
  if (old === v.app) return;
  await remember(v.app);
  if (self.Notification && Notification.permission === "granted")
    await self.registration.showNotification("Polymath has been updated", { body: (v.note || "A new version is ready.") + " Open the app to see it.", icon: at("icon-192.png"), badge: at("favicon.png"), tag: "poly-update", data: { url: at("install/#updates") } });
}
self.addEventListener("periodicsync", (e) => { if (e.tag === "poly-version") e.waitUntil(checkVersion().catch(() => {})); });
self.addEventListener("message", (e) => { if (e.data === "check-version") e.waitUntil(checkVersion().catch(() => {})); });
self.addEventListener("notificationclick", (e) => {
  e.notification.close(); const url = (e.notification.data && e.notification.data.url) || at("./");
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((cs) => { const c = cs.find((x) => x.url.startsWith(SCOPE.href)); return c ? c.focus().then((w) => w && w.navigate(url)) : self.clients.openWindow(url); }));
});
