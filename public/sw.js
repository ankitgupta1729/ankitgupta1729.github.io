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

// App updates. releases.json lists the updates worth telling readers about (src/data/releases.json); everything else
// arrives silently. This worker keeps, in the "pmeta" cache, the newest one this device was told about and when. The page
// asks it on opening. Where the browser allows it (installed apps on Android and desktop Chrome or Edge), the browser also
// wakes it about twice a day. Either way each update is told once, and never more than one notice in a week.
const STATE = ["pmeta", at("__told")], WEEK = 7 * 864e5, PAUSE = 6 * 36e5;
const load = () => caches.open(STATE[0]).then((c) => c.match(STATE[1])).then((r) => (r ? r.json() : null)).catch(() => null);
const save = (s) => caches.open(STATE[0]).then((c) => c.put(STATE[1], new Response(JSON.stringify(s))));
async function due() {
  const now = Date.now(), s = await load();
  if (s && now - s.told < WEEK) return [];
  if (s && now - s.checked < PAUSE) return [];
  const r = await fetch(at("releases.json"), { cache: "no-store" }); if (!r.ok) return [];
  const { recent } = await r.json(); if (!recent.length) return [];
  if (!s) { await save({ id: recent[0].id, told: 0, checked: now }); return []; } // a new device has nothing to catch up on
  const news = recent.filter((x) => x.id > s.id);
  await save(news.length ? { id: news[0].id, told: now, checked: now } : { ...s, checked: now });
  return news;
}
let turn = Promise.resolve();
const next = () => (turn = turn.then(due).catch(() => [])); // one at a time, so two windows can't both announce it
async function alertReader() {
  if (!self.Notification || Notification.permission !== "granted") return; // the app itself will say it on opening
  const news = await next(); if (!news.length) return;
  await self.registration.showNotification("New on Polymath", { body: news.slice(0, 3).map((x) => x.title).join("\n"), icon: at("icon-192.png"), badge: at("favicon.png"), tag: "poly-update", data: { url: at("install/#updates") } });
}
self.addEventListener("periodicsync", (e) => { if (e.tag === "poly-version") e.waitUntil(alertReader()); });
self.addEventListener("message", (e) => { if (e.data === "poly-news" && e.ports[0]) e.waitUntil(next().then((n) => e.ports[0].postMessage(n))); });
self.addEventListener("notificationclick", (e) => {
  e.notification.close(); const url = (e.notification.data && e.notification.data.url) || at("./");
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((cs) => { const c = cs.find((x) => x.url.startsWith(SCOPE.href)); return c ? c.focus().then((w) => w && w.navigate(url)) : self.clients.openWindow(url); }));
});
