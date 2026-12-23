// The real Go compiler and linker (cmd/compile, cmd/link), built for js/wasm, with files in memory.
import { serve, status, out, err, gunzip, timed } from "./common.js";
const base = new URL("../../go/", self.location.href), enc = new TextEncoder(), dec = new TextDecoder();
const F = new Map(), fds = new Map(); let nextFd = 10, stdin = new Uint8Array(), pos0 = 0, onOut, onErr, d1, d2;
const E = (c) => Object.assign(new Error(c), { code: c }), dirs = new Set(["/", "/tmp", "/w", "/pkg"]);
const norm = (p) => { p = p.startsWith("/") ? p : "/w/" + p; const o = []; for (const s of p.split("/")) { if (!s || s === ".") continue; if (s === "..") o.pop(); else o.push(s); } return "/" + o.join("/"); };
const st = (f, dir) => ({ dev: 1, ino: 1, mode: dir ? 0o40755 : 0o100755, nlink: 1, uid: 0, gid: 0, rdev: 0, size: f ? f.n : 0, blksize: 4096, blocks: 0, atimeMs: 0, mtimeMs: 0, ctimeMs: 0, isDirectory: () => !!dir });
const grow = (f, n) => { if (n > f.b.length) { const b = new Uint8Array(Math.max(n, f.b.length * 2, 4096)); b.set(f.b.subarray(0, f.n)); f.b = b; } if (n > f.n) f.n = n; };
const C = { O_RDONLY: 0, O_WRONLY: 1, O_RDWR: 2, O_CREAT: 64, O_EXCL: 128, O_TRUNC: 512, O_APPEND: 1024, O_DIRECTORY: 65536 };
const put = (p, b) => F.set(norm(p), { b, n: b.length });
const wrap = (f) => (...a) => { const cb = a.pop(); let r, e = null; try { r = f(...a); } catch (x) { e = x; } cb(e, r); };
const stat = (p) => { p = norm(p); const f = F.get(p); if (f) return st(f); if (dirs.has(p)) return st(null, true); throw E("ENOENT"); };
const nope = wrap(() => { throw E("ENOSYS"); }), fine = wrap(() => undefined);
const writeSync = (fd, buf) => { if (fd === 1) onOut(buf); else if (fd === 2) onErr(buf); else { const h = fds.get(fd); if (!h) throw E("EBADF"); if (h.app) h.p = h.f.n; grow(h.f, h.p + buf.length); h.f.b.set(buf, h.p); h.p += buf.length; } return buf.length; };
globalThis.fs = {
  constants: C, writeSync,
  write(fd, buf, off, len, pos, cb) { try { const b = buf.subarray(off, off + len); if (pos === null || fd < 3) cb(null, writeSync(fd, b)); else { const h = fds.get(fd); if (!h) throw E("EBADF"); grow(h.f, pos + len); h.f.b.set(b, pos); cb(null, len); } } catch (e) { cb(e); } },
  read(fd, buf, off, len, pos, cb) { if (fd === 0) { const b = stdin.subarray(pos0, pos0 + len); buf.set(b, off); pos0 += b.length; return cb(null, b.length); } const h = fds.get(fd); if (!h || !h.f) return cb(E("EBADF")); const p = pos === null ? h.p : pos, b = h.f.b.subarray(p, Math.min(h.f.n, p + len)); buf.set(b, off); if (pos === null) h.p += b.length; cb(null, b.length); },
  open: wrap((p, fl) => { p = norm(p); let f = F.get(p); if (!f && dirs.has(p)) { fds.set(++nextFd, { dir: true }); return nextFd; } if (!f) { if (!(fl & C.O_CREAT)) throw E("ENOENT"); f = { b: new Uint8Array(0), n: 0 }; F.set(p, f); } else if (fl & C.O_EXCL && fl & C.O_CREAT) throw E("EEXIST"); if (fl & C.O_TRUNC) f.n = 0; fds.set(++nextFd, { f, p: 0, app: !!(fl & C.O_APPEND) }); return nextFd; }),
  close: wrap((fd) => { fds.delete(fd); }), fstat: wrap((fd) => { if (fd < 3) return { ...st(null), mode: 0o20666, isDirectory: () => false }; const h = fds.get(fd); if (!h) throw E("EBADF"); return st(h.f, h.dir); }),
  stat: wrap(stat), lstat: wrap(stat), unlink: wrap((p) => { if (!F.delete(norm(p))) throw E("ENOENT"); }), rename: wrap((a, b) => { a = norm(a); const f = F.get(a); if (!f) throw E("ENOENT"); F.delete(a); F.set(norm(b), f); }),
  mkdir: wrap((p) => { p = norm(p); if (dirs.has(p)) throw E("EEXIST"); dirs.add(p); }), rmdir: wrap((p) => { dirs.delete(norm(p)); }), readdir: wrap((p) => { p = norm(p); const s = new Set(); for (const k of [...F.keys(), ...dirs]) if (k !== p && k.startsWith(p === "/" ? "/" : p + "/")) s.add(k.slice(p === "/" ? 1 : p.length + 1).split("/")[0]); return [...s]; }),
  ftruncate: wrap((fd, n) => { const f = fds.get(fd).f; if (n > f.n) grow(f, n); f.n = n; }), truncate: nope, chmod: fine, fchmod: fine, chown: fine, fchown: fine, lchown: fine, utimes: fine, fsync: fine, link: nope, symlink: nope, readlink: wrap(() => { throw E("EINVAL"); }),
};
globalThis.process = { getuid: () => 0, getgid: () => 0, geteuid: () => 0, getegid: () => 0, getgroups: () => [], pid: 1, ppid: 0, umask: () => 18, cwd: () => "/w", chdir() {} };
globalThis.path = { resolve: (...s) => norm(s.join("/")) };
const tools = {}; let man;
const ready = (async () => { await import(/* @vite-ignore */ new URL("wasm_exec.js", base).href); man = await (await fetch(new URL("manifest.json", base))).json(); })();
const tool = (n) => (tools[n] ||= gunzip(new URL(n + ".wasm.gz", base).href).then((b) => WebAssembly.compile(b)).catch((e) => { delete tools[n]; throw e; }));
async function exec(mod, argv, env = {}) { const go = new Go(); let code = 0; go.argv = argv; go.env = { TMPDIR: "/tmp", HOME: "/w", ...env }; go.exit = (c) => (code = c); await go.run(await WebAssembly.instantiate(mod, go.importObject)); return code; }
const got = new Map();
async function packages(src) {
  // Read the imports from the top of the file; the compiler reports anything unknown.
  const clean = src.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/^\s*\/\/.*$/gm, ""), names = new Set(["runtime"]);
  for (const m of clean.matchAll(/^\s*import\s*(?:\(([\s\S]*?)\)|(.+))$/gm)) for (const q of (m[1] ?? m[2]).matchAll(/"([^"]+)"/g)) names.add(q[1]);
  const need = new Set(), add = (n) => { if (need.has(n) || !man.pkgs[n]) return; need.add(n); man.pkgs[n].forEach(add); }; names.forEach(add);
  await Promise.all([...need].map(async (n) => { if (!got.has(n)) got.set(n, gunzip(new URL("pkg/" + n.replace(/\//g, ".") + ".a.gz", base).href).then((b) => put("/pkg/" + n + ".a", b)).catch((e) => { got.delete(n); throw e; })); await got.get(n); }));
  return [...need];
}
serve(async ({ code, stdin: inp, opt }) => {
  status("Loading the Go compiler…"); await ready; const sink = (s, f) => (b) => f(s.decode(b, { stream: true })); const o = new TextDecoder(), e = new TextDecoder(); let msgs = "";
  onOut = sink(o, out); onErr = sink(e, err); put("/w/main.go", enc.encode(code));
  if (opt && opt.format) { stdin = enc.encode(code); pos0 = 0; let s = ""; onOut = (b) => (s += dec.decode(b)); const c = await exec(await tool("gofmt"), ["gofmt"]); if (!c) self.postMessage({ t: "formatted", s }); return c; }
  const [cc, need] = await Promise.all([tool("compile"), packages(code), tool("link")]);
  put("/w/cfg", enc.encode(need.map((n) => `packagefile ${n}=/pkg/${n}.a`).join("\n") + "\n")); F.delete("/w/main.a"); F.delete("/w/main.wasm");
  status("Compiling…"); const env = { GOOS: "js", GOARCH: "wasm", GOROOT: "/go" }, tidy = (b) => (msgs += dec.decode(b).replace(/\/w\//g, "").replace(/^could not import (\S+) .*$/gm, "$&")); onOut = tidy; onErr = tidy;
  let c = await exec(cc, ["compile", "-p", "main", "-complete", "-pack", "-importcfg", "/w/cfg", "-o", "/w/main.a", "main.go"], env);
  if (!c) { put("/w/cfgl", enc.encode(`packagefile main=/w/main.a\n` + need.map((n) => `packagefile ${n}=/pkg/${n}.a`).join("\n") + "\n")); status("Linking…"); c = await exec(await tool("link"), ["link", "-importcfg", "/w/cfgl", "-buildmode=exe", "-s", "-w", "-o", "/w/main.wasm", "/w/main.a"], env); }
  if (c) { err(msgs.replace(/: could not import (\S+) \(open : .*?\)/g, ": package $1 isn't available here (standard library only)")); return c; }
  const f = F.get("/w/main.wasm"), mod = await WebAssembly.compile(f.b.subarray(0, f.n)); stdin = enc.encode(inp || ""); pos0 = 0; onOut = sink(o, out); onErr = sink(e, err); status("Running…");
  return timed(() => exec(mod, ["main"], { GOOS: "js" }));
});
