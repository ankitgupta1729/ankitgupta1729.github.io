// Every language worker speaks the same small protocol:
//   in:  { id, code, stdin, opt }
//   out: { id, t: "status" | "out" | "err" | "img" | "table" | "done", ... }
let cur = 0, sent = 0;
const MAX = 400000;
export const post = (t, o = {}) => self.postMessage({ id: cur, t, ...o });
export const status = (s) => post("status", { s });
export function text(t, s) { if (!s || sent > MAX) return; sent += s.length; post(t, { s: sent > MAX ? s.slice(0, 2000) + "\n[Output stopped here: too long]\n" : s }); }
export const out = (s) => text("out", s), err = (s) => text("err", s);
/** Rows of a CSV or TSV file, with a type for each column. */
export function csv(buf) { let s = new TextDecoder().decode(buf).replace(/^\ufeff/, ""); const head = s.slice(0, s.indexOf("\n") + 1 || s.length), sep = [",", "\t", ";", "|"].sort((a, b) => head.split(b).length - head.split(a).length)[0], rows = []; let r = [], v = "", q = false; for (let i = 0; i < s.length; i++) { const c = s[i]; if (q) { if (c === '"') { if (s[i + 1] === '"') { v += '"'; i++; } else q = false; } else v += c; } else if (c === '"' && !v) q = true; else if (c === sep) { r.push(v); v = ""; } else if (c === "\n") { r.push(v.replace(/\r$/, "")); v = ""; rows.push(r); r = []; } else v += c; } if (v || r.length) { r.push(v); rows.push(r); }
  const seen = new Set(), cols = (rows.shift() || []).map((c, i) => { let n = c.trim().replace(/\W+/g, "_").replace(/^_+|_+$/g, "").toLowerCase() || "column_" + (i + 1); if (/^\d/.test(n)) n = "c" + n; while (seen.has(n)) n += "_"; seen.add(n); return n; }), body = rows.filter((x) => x.length > 1 || x[0] !== "").map((x) => cols.map((_, i) => (x[i] === undefined || x[i] === "" ? null : x[i])));
  return { cols, body, types: cols.map((_, i) => { const vs = body.map((x) => x[i]).filter((x) => x !== null); return !vs.length ? "TEXT" : vs.every((x) => /^-?(0|[1-9]\d{0,14})$/.test(x)) ? "BIGINT" : vs.every((x) => /^-?\d+(\.\d+)?(e[-+]?\d+)?$/i.test(x) && !/^-?0\d/.test(x)) ? "DOUBLE PRECISION" : vs.every((x) => /^\d{4}-\d\d-\d\d$/.test(x)) ? "DATE" : "TEXT"; }) }; }
export const tableName = (f) => { const n = f.replace(/\.[^.]*$/, "").replace(/\W+/g, "_").toLowerCase(); return /^\d/.test(n) ? "t" + n : n; };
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
