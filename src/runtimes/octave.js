// GNU Octave 7.2, compiled to WebAssembly. No plots: the MATLAB engine draws those.
import { serve, status, out, err, timed, gunzip } from "./common.js"; let M, inp = new Uint8Array(), at = 0, quiet = true;
serve(async ({ code, stdin }) => {
  if (!M) { status("Loading GNU Octave (about 7 MB, only the first time)…"); const base = new URL("../octave/", self.location.href).href, r = await fetch(base + "octave.js"); if (!r.ok) throw new Error("Couldn't load Octave. Check your connection."); (0, eval)((await r.text()) + ";globalThis.OCTAVE=OCTAVE"); await new Promise((ok, no) => { M = { locateFile: (f) => base + f, stdin: () => (at < inp.length ? inp[at++] : null), print: (t) => quiet || out(t + "\n"), printErr: (t) => quiet || err(t + "\n"), postRun: [ok], onAbort: () => { M = null; no(new Error("Octave stopped. Run again to restart it.")); } }; const p = OCTAVE(M); p && p.catch && p.catch(no); }); M.execute_interp(); // Function files that this build of Octave leaves out, from the Octave 7.2 sources (GPL).
    const ms = JSON.parse(new TextDecoder().decode(await gunzip(new URL("../../octave/scripts.json.gz", self.location.href).href))), dirs = new Set(); for (const [f, text] of Object.entries(ms)) { const d = f.split("/").slice(0, -1).join("/"); if (!dirs.has(d)) { M.FS_createPath("/", "m/" + d, true, true); dirs.add(d); } M.FS_createDataFile("/m/" + f, null, text, true, true); }
    M.eval_string(`addpath("/m", ${[...dirs].filter((d) => !/private|[+@]/.test(d)).map((d) => `"/m/${d}"`).join(",")}, "-end");`); }
  quiet = false; inp = new TextEncoder().encode(stdin || ""); at = 0; M.eval_string("clear -all; format short");
  if (/^\s*(plot|figure|surf|mesh|bar|hist|imagesc|contour|scatter)\b/m.test(code)) err("Plots need the other engine: choose “MATLAB” above.\n");
  const r = await timed(async () => { try { return M.eval_string(code + "\n"); } catch (e) { M = null; throw new Error("Octave stopped: " + (e.message || e)); } }); return r ? 1 : 0;
});
