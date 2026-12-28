// Keeps the installed app (phone or computer) current without bothering the reader.
// Pages come straight from the site, so ordinary updates need no notice. Only an entry in src/data/releases.json is
// announced, once per device: as a phone or desktop notification if the reader turned alerts on and the browser can check
// in the background, otherwise as a small notice in the app. public/sw.js decides, so the two never repeat each other.
const url = (p: string) => ((window as any).polyUrl ? (window as any).polyUrl(p) : "/" + p);
const installed = () => matchMedia("(display-mode: standalone)").matches || matchMedia("(display-mode: window-controls-overlay)").matches || (navigator as any).standalone === true || /Pake|Tauri/i.test(navigator.userAgent) || /source=(app|pwa)/.test(location.search);
const within = <T,>(p: Promise<T>, ms: number) => Promise.race([p, new Promise<null>((ok) => setTimeout(() => ok(null), ms))]);
interface Release { id: string; title: string; note: string }

function notice(list: Release[]) {
  if (!list.length || document.getElementById("app-update")) return;
  const box = document.createElement("div");
  box.id = "app-update"; box.className = "app-update"; box.setAttribute("role", "status");
  box.innerHTML = `<div class="app-update-in"><b>New on Polymath</b><ul></ul><div class="app-update-btns"><a class="btn btn-primary">See what's new</a><button type="button" class="btn btn-line" data-act="notify" hidden>Notify me next time</button><button type="button" class="app-update-x" data-act="close" aria-label="Close">×</button></div></div>`;
  box.querySelector("a")!.href = url("install/#updates");
  const ul = box.querySelector("ul")!;
  for (const r of list.slice(0, 4)) { const li = document.createElement("li"); li.textContent = r.title; ul.appendChild(li); }
  const nb = box.querySelector<HTMLButtonElement>('[data-act="notify"]')!;
  if ("Notification" in window && Notification.permission === "default") nb.hidden = false;
  box.addEventListener("click", async (e) => {
    const el = e.target as HTMLElement, act = el.closest("button")?.dataset.act;
    if (act === "close" || el.closest("a")) box.remove();
    if (act === "notify") { await PolyUpdates.enable(); nb.hidden = true; }
  });
  document.body.appendChild(box);
}

/** Asks the service worker what this device hasn't been told yet. It answers with an empty list if nothing is due. */
async function check() {
  if (!installed() || !("serviceWorker" in navigator)) return;
  const worker = (await within(navigator.serviceWorker.ready, 15e3))?.active;
  if (!worker || document.visibilityState !== "visible") return;
  const ch = new MessageChannel(), answer = new Promise<Release[]>((ok) => (ch.port1.onmessage = (e) => ok(e.data || [])));
  worker.postMessage("poly-news", [ch.port2]);
  notice((await within(answer, 15e3)) || []);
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
    try { const r = await within(navigator.serviceWorker.ready, 1500); return !!r && "periodicSync" in r; } catch { return false; }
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
      r.showNotification("Update alerts are on", { body: "Polymath will tell you here when there is something new, at most once a week.", icon: url("icon-192.png"), tag: "poly-update" });
    } catch {}
    return "on";
  },
};
(window as any).PolyUpdates = PolyUpdates;

// An installed app can stay open for days. When the reader comes back after six hours away to a page they only read,
// it reloads by itself. A page they have typed or pressed anything in is left alone.
const AWAY = 6 * 3600e3;
let left = 0, used = false;
for (const t of ["input", "keydown", "click"]) addEventListener(t, () => (used = true), { capture: true, passive: true });
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") { left = Date.now(); return; }
  if (left && Date.now() - left > AWAY && !used && navigator.onLine && installed()) location.reload(); else check();
});
if (document.readyState === "complete") check(); else addEventListener("load", () => check());
