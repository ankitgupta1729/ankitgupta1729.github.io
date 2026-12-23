// Shared by the notes library and its reader: files kept in this browser, and what has been read and revised.
window.Notes = (() => {
  const KEY = "pdf-notes", GAPS = [1, 3, 7, 16, 35], DAY = 864e5;
  const all = () => Poly.store.get(KEY, {}), get = (id) => Object.assign({ p: 1, n: 0, t: 0, marks: [], hl: [], memo: {}, sec: {} }, all()[id]), set = (id, v) => { const a = all(); a[id] = v; return Poly.store.set(KEY, a); };
  let dbp; const db = () => (dbp ||= new Promise((ok) => { try { const r = indexedDB.open("poly-notes", 1); r.onupgradeneeded = () => r.result.createObjectStore("files", { keyPath: "n" }); r.onsuccess = () => ok(r.result); r.onerror = () => ok(null); } catch (e) { ok(null); } }));
  const tx = async (mode, f) => { const d = await db(); if (!d) throw new Error("This browser doesn't let the page keep files."); return new Promise((ok, no) => { const t = d.transaction("files", mode), q = f(t.objectStore("files")); t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => no(t.error || new Error("The file couldn't be saved. The device may be out of space.")); }); };
  const day = (d = 0) => { const x = new Date(Date.now() + d * DAY); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
  return { all, get, set, GAPS, day,
    names: () => tx("readonly", (s) => s.getAllKeys()).catch(() => []), file: (n) => tx("readonly", (s) => s.get(n)).then((r) => r && r.b).catch(() => null), keep: async (n, b) => { await tx("readwrite", (s) => s.put({ n, b, t: Date.now() })); try { navigator.storage?.persist?.(); } catch (e) {} }, drop: (n) => tx("readwrite", (s) => s.delete(n)),
    /** Known: it comes back after a longer gap. Not yet: it comes back tomorrow. */
    grade(id, key, title, page, ok) { const v = get(id), s = v.sec[key] || { l: 0 }; s.l = ok ? Math.min(s.l + 1, GAPS.length) : 0; const gap = GAPS[Math.max(0, s.l - 1)]; v.sec[key] = { t: title, p: page, l: s.l, due: day(gap), at: day() }; set(id, v); return gap; },
    due() { const d = day(), out = []; for (const [id, v] of Object.entries(all())) for (const [k, s] of Object.entries(v.sec || {})) if (s.due <= d) out.push({ id, k, ...s }); return out.sort((a, b) => (a.due < b.due ? -1 : 1)); } };
})();
