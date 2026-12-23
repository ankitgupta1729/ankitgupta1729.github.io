// Python, with Pyodide. The core comes from this site; NumPy, pandas and friends from Pyodide's own package server, only when imported.
import { serve, status, out, err, post, timed } from "./common.js"; let py; const CDN = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";
serve(async ({ code, stdin }) => {
  if (!py) { status("Loading Python (about 6 MB, only the first time)…"); const base = new URL("../pyodide/", self.location.href).href; const { loadPyodide } = await import(/* @vite-ignore */ base + "pyodide.mjs"); const d1 = new TextDecoder(), d2 = new TextDecoder(); py = await loadPyodide({ indexURL: base, packageBaseUrl: CDN, env: { MPLBACKEND: "AGG", HOME: "/home/pyodide" } }); py.setStdout({ write: (b) => (out(d1.decode(b, { stream: true })), b.length) }); py.setStderr({ write: (b) => (err(d2.decode(b, { stream: true })), b.length) }); self._img = (b) => post("img", { png: b.toJs() });
    py.runPython(`
import sys, traceback, warnings, js
warnings.filterwarnings('ignore', message='.*parameter as float was deprecated.*')
from pyodide.code import eval_code_async
def _figs():
    if "matplotlib.pyplot" not in sys.modules: return
    import io; from pyodide.ffi import create_proxy; plt = sys.modules["matplotlib.pyplot"]
    for n in plt.get_fignums():
        b = io.BytesIO(); plt.figure(n).savefig(b, format="png", dpi=110, bbox_inches="tight"); js._img(create_proxy(b.getvalue()))
    plt.close("all")
async def _run(code):
    ns = {"__name__": "__main__"}
    if "matplotlib.pyplot" in sys.modules: sys.modules["matplotlib.pyplot"].show = lambda *a, **k: _figs()
    try:
        v = await eval_code_async(code, ns, filename="main.py")
        if v is not None: print(repr(v))
        _figs(); return 0
    except SystemExit as e: return e.code if isinstance(e.code, int) else int(e.code is not None)
    except BaseException:
        t = traceback.format_exc().split("\\n"); i = next((k for k, l in enumerate(t) if 'File "main.py"' in l), 1)
        print("\\n".join((["Traceback (most recent call last):"] if i and 'line' in t[i] and not 'SyntaxError' in t[-2] else []) + t[i:]).rstrip(), file=sys.stderr); return 1
    finally: sys.stdout.flush(); sys.stderr.flush()
`); }
  const lines = (stdin || "").split("\n"); py.setStdin({ stdin: () => (lines.length ? lines.shift() : null) });
  try { let first = true; await py.loadPackagesFromImports(code, { messageCallback: (m) => { if (first && /^Loading/.test(m)) { first = false; status(m.replace(/^Loading/, "Downloading") + "…"); } }, errorCallback: () => {} }); } catch (e) { if (!/Syntax/.test(e.message)) err("A package couldn't be downloaded. Check your connection.\n"); }
  if (/\b(matplotlib|seaborn)\b/.test(code)) await py.runPythonAsync("import matplotlib.pyplot").catch(() => {}); status("Running…"); const f = py.globals.get("_run"); try { return await timed(() => f(code)); } finally { f.destroy(); }
});
