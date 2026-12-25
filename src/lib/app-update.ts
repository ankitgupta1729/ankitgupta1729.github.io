// Tells readers of the installed app (phone or computer) when the site has a new version.
// On every visit the app reads version.json. If the version differs from the one it last saw, it shows a
// notice with what changed. Readers can also turn on notifications: where the browser supports periodic
// background sync (installed apps on Android, Chrome and Edge), the service worker checks twice a day even
// when the app is closed, and shows a phone or desktop notification.
const KEY = "polyAppVersion";
const base = () => ((window as any).polyUrl ? (window as any).polyUrl("") : "/");
const url = (p: string) => base() + p;
const installed = () => matchMedia("(display-mode: standalone)").matches || matchMedia("(display-mode: window-controls-overlay)").matches || (navigator as any).standalone === true || /Pake|Tauri/i.test(navigator.userAgent) || /source=(app|pwa)/.test(location.search);
const META = "pmeta";
interface V { app: string; note: string; date: string; recent: { id: string; date: string; note: string }[] }

async function rememberForWorker(v: string) {
  try { const c = await caches.open(META); await c.put(new URL("__seen-version", new URL(base(), location.href)).href, new Response(v)); } catch {}
}

function notice(v: V, old: string) {
  if (document.getElementById("app-update")) return;
  const since = v.recent.findIndex((c) => c.id === old);
  const list = (since > 0 ? v.recent.slice(0, since) : v.recent.slice(0, 1)).slice(0, 4);
  const box = document.createElement("div");
  box.id = "app-update"; box.className = "app-update"; box.setAttribute("role", "status");
  box.innerHTML = `<div class="app-update-in"><b>Polymath has been updated</b><ul></ul><div class="app-update-btns"><button type="button" class="btn btn-primary" data-act="reload">Reload now</button><button type="button" class="btn btn-line" data-act="notify" hidden>Notify me next time</button><button type="button" class="app-update-x" data-act="close" aria-label="Close">×</button></div></div>`;
  const ul = box.querySelector("ul")!;
  for (const c of list) { const li = document.createElement("li"); li.textContent = c.note; ul.appendChild(li); }
  const nb = box.querySelector<HTMLButtonElement>('[data-act="notify"]')!;
  if ("Notification" in window && Notification.permission === "default") nb.hidden = false;
  box.addEventListener("click", async (e) => {
    const act = (e.target as HTMLElement).closest("button")?.dataset.act;
    if (act === "reload") { localStorage.setItem(KEY, v.app); const r = await navigator.serviceWorker?.getRegistration(); await r?.update().catch(() => {}); location.reload(); }
    if (act === "close") { localStorage.setItem(KEY, v.app); box.remove(); }
    if (act === "notify") { await PolyUpdates.enable(); nb.hidden = true; }
  });
  document.body.appendChild(box);
}

async function check(force = false) {
  let v: V;
  try { const r = await fetch(url("version.json"), { cache: "no-store" }); if (!r.ok) return; v = await r.json(); } catch { return; }
  const old = localStorage.getItem(KEY);
  rememberForWorker(v.app);
  if (!old) { localStorage.setItem(KEY, v.app); return; }
  if (old !== v.app && (installed() || force)) notice(v, old);
  else if (old !== v.app) localStorage.setItem(KEY, v.app); // in a browser tab the reader already has the new version
}

export const PolyUpdates = {
  /** "on", "off", "blocked" or "unsupported" */
  async state() {
    if (!("Notification" in window) || !("serviceWorker" in navigator)) return "unsupported";
    if (Notification.permission === "denied") return "blocked";
    if (Notification.permission !== "granted") return "off";
    return "on";
  },
  /** true when the browser can check while the app is closed */
  async background() {
    try { const r = await Promise.race([navigator.serviceWorker.ready, new Promise<null>((ok) => setTimeout(() => ok(null), 1500))]); return !!r && "periodicSync" in r; } catch { return false; }
  },
  async enable() {
    if (!("Notification" in window)) return "unsupported";
    const p = await Notification.requestPermission();
    if (p !== "granted") return p === "denied" ? "blocked" : "off";
    try {
      const r: any = await Promise.race([navigator.serviceWorker.ready, new Promise((_, no) => setTimeout(() => no(0), 4000))]);
      if (r.periodicSync) {
        const s = await (navigator.permissions as any).query({ name: "periodic-background-sync" }).catch(() => ({ state: "granted" }));
        if (s.state !== "denied") await r.periodicSync.register("poly-version", { minInterval: 12 * 3600e3 });
      }
      r.showNotification("Update alerts are on", { body: "Polymath will tell you here when a new version is out.", icon: url("icon-192.png"), tag: "poly-update" });
    } catch {}
    return "on";
  },
  check,
};
(window as any).PolyUpdates = PolyUpdates;

let last = 0;
const tick = () => { if (Date.now() - last > 30 * 60e3) { last = Date.now(); check(); } };
if (document.readyState === "complete") tick(); else addEventListener("load", tick);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") tick(); });
