// Every language worker speaks the same small protocol:
//   in:  { id, code, stdin, opt }
//   out: { id, t: "status" | "out" | "err" | "img" | "table" | "done", ... }
let cur = 0, sent = 0;
const MAX = 400000;
export const post = (t, o = {}) => self.postMessage({ id: cur, t, ...o });
export const status = (s) => post("status", { s });
export function text(t, s) { if (!s || sent > MAX) return; sent += s.length; post(t, { s: sent > MAX ? s.slice(0, 2000) + "\n[Output stopped here: too long]\n" : s }); }
export const out = (s) => text("out", s), err = (s) => text("err", s);
/** fn returns the exit code, or nothing for success. */
export function serve(fn) {
  let chain = Promise.resolve();
  self.onmessage = (e) => { if (!e.data || typeof e.data.id !== "number") return; const m = e.data; chain = chain.then(async () => {
    cur = m.id; sent = 0; let code = 1; const t0 = performance.now();
    try { code = (await fn(m)) ?? 0; } catch (x) { err((x && x.message ? x.message : String(x)) + "\n"); }
    post("done", { code, ms: Math.round((self.__ran ?? performance.now() - t0)) }); self.__ran = undefined;
  }); };
}
/** Report only the program's own running time, not the download or the compiler. */
export const timed = async (f) => { const t = performance.now(); try { return await f(); } finally { self.__ran = performance.now() - t; } };
export async function gunzip(url) { const r = await fetch(url); if (!r.ok) throw new Error("Couldn't download " + url.split("/").pop() + ". Check your connection."); const b = new Uint8Array(await r.arrayBuffer()); if (b[0] !== 0x1f || b[1] !== 0x8b) return b; return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()); }
