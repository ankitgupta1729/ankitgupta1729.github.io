// Offline reading. Pages are network-first with a cached copy; hashed assets are
// cache-first. Works at any path, because everything is relative to the scope.
const CACHE = "polymath-r6", SCOPE = new URL(self.registration.scope), at = (p) => new URL(p, SCOPE).href;
// Other projects published on the same domain look after themselves.
const OTHER = /^(madrigal-influence-|items-income-tax-system|IncomeTaxEvaluationSystem|polymath\/|vidyorbit\/)/;
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["./", "offline.html", "site.js", "favicon.png", "logo-orbit.webp"].map(at))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => /^polymath/.test(k) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== SCOPE.origin || !u.pathname.startsWith(SCOPE.pathname) || /\/demo-data\//.test(u.pathname) || OTHER.test(u.pathname.slice(SCOPE.pathname.length))) return; // the demo's data is too big to keep
  const put = (res) => { if (res.status === 200) { const c = res.clone(); caches.open(CACHE).then((k) => k.put(r, c)); } return res; };
  if (/\/(bundle|vendor)\//.test(u.pathname)) e.respondWith(caches.match(r).then((h) => h || fetch(r).then(put)));
  else e.respondWith(fetch(r).then(put).catch(() => caches.match(r, { ignoreSearch: r.mode === "navigate" }).then((h) => h || (r.mode === "navigate" ? caches.match(at("offline.html")) : Response.error()))));
});
