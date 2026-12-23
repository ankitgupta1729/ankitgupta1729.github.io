// Runs lab code in a worker with Pyodide (Python compiled to WebAssembly), served from this site.
let py, out = [];
const load = (async () => {
  const { loadPyodide } = await import("./vendor/pyodide/pyodide.mjs");
  py = await loadPyodide({ indexURL: new URL("vendor/pyodide/", self.location.href).href, stdout: (s) => out.length < 200 && out.push(s), stderr: () => {} });
  py.runPython(`
import traceback, json
def _lab(code, tests):
    ns = {}
    try:
        exec(compile(code, "your code", "exec"), ns)
    except BaseException:
        t = traceback.format_exc().split("\\n")
        i = next((k for k, l in enumerate(t) if '"your code"' in l), 1)
        return json.dumps({"err": "\\n".join(t[i:]).strip()})
    res = []
    for call, want in json.loads(tests):
        try:
            w = eval(want, {}); r = eval(call, ns); ok = r == w and isinstance(r, bool) == isinstance(w, bool); res.append([call, repr(r)[:300], bool(ok), repr(w)])
        except BaseException as e:
            res.append([call, type(e).__name__ + ": " + str(e)[:200], False, want])
    return json.dumps({"res": res})
`);
  self.postMessage({ ready: true });
})();
self.onmessage = async (e) => {
  const { id, code, tests } = e.data; try { await load; } catch (x) { return self.postMessage({ id, fail: true, why: String(x) }); }
  out = []; const f = py.globals.get("_lab"), r = JSON.parse(f(code, JSON.stringify(tests))); f.destroy(); self.postMessage({ id, ...r, out: out.join("\n").slice(0, 5000) });
};
