// Python, with Pyodide. The interpreter and its libraries come from this site (public/py). A library that isn't there is fetched from PyPI if it is pure Python.
import { serve, status, out, err, post, timed } from "./common.js"; let py; const BASE = new URL("../pyodide/", self.location.href).href, PKG = new URL("../../py/", self.location.href).href;
const SETUP = String.raw`
import linecache, sys, os, io, ast, json, types, traceback, warnings, builtins, js, importlib, importlib.util
warnings.filterwarnings('ignore', message='.*parameter as float was deprecated.*')
from pyodide.code import eval_code_async, find_imports
from pyodide.ffi import create_proxy, to_js
HOME = "/home/pyodide"; os.chdir(HOME); sys.path.insert(0, HOME) if HOME not in sys.path else None
NATIVE = {"torch": "PyTorch", "torchvision": "PyTorch", "torchaudio": "PyTorch", "tensorflow": "TensorFlow", "keras": "Keras", "jax": "JAX", "transformers": "Transformers", "datasets": "Hugging Face Datasets", "pyspark": "PySpark", "spacy": "spaCy", "numba": "Numba", "gensim": "Gensim", "langchain": "LangChain", "langchain_core": "LangChain", "langchain_openai": "LangChain", "langchain_community": "LangChain", "langgraph": "LangGraph", "streamlit": "Streamlit", "mlflow": "MLflow", "theano": "Theano", "psycopg2": "psycopg2", "ray": "Ray", "dask": "Dask", "prophet": "Prophet", "catboost": "CatBoost", "umap": "UMAP", "shap": "SHAP", "faiss": "Faiss"}
INSTEAD = {"torch": "autograd or scikit-learn's MLPClassifier", "tensorflow": "autograd or scikit-learn's MLPClassifier", "keras": "scikit-learn's MLPClassifier", "spacy": "nltk", "gensim": "nltk with scikit-learn", "pyspark": "pandas, polars or duckdb", "dask": "polars or duckdb", "catboost": "xgboost or lightgbm", "psycopg2": "the PostgreSQL language in this editor", "umap": "sklearn.manifold.TSNE", "shap": "lime"}
PYPI = {"cv2": "opencv-python", "sklearn": "scikit-learn", "skimage": "scikit-image", "PIL": "pillow", "bs4": "beautifulsoup4", "yaml": "pyyaml", "dotenv": "python-dotenv", "docx": "python-docx", "pptx": "python-pptx", "Crypto": "pycryptodome", "dateutil": "python-dateutil", "fpdf": "fpdf2", "imblearn": "imbalanced-learn", "skopt": "scikit-optimize", "attr": "attrs"}
_ns = {"__name__": "__main__"}; _seen = {}
def _imports(code):
    try: return {n.split(".")[0] for n in find_imports(code)}
    except Exception: return set()
def _missing(code):
    out = []
    for n in _imports(code):
        if n in sys.modules or n in sys.stdlib_module_names: continue
        try: ok = importlib.util.find_spec(n) is not None
        except Exception: ok = True
        if not ok: out.append(n)
    return to_js(sorted(out))
def _native(n): return to_js([NATIVE.get(n), INSTEAD.get(n)])
def _pypi(n): return PYPI.get(n, n)
def _fetch(url):
    x = js.XMLHttpRequest.new(); x.open("GET", url, False); x.responseType = "arraybuffer"; x.send(None)
    if x.status != 200: raise OSError(f"Couldn't download {url}")
    return x.response.to_py().tobytes()
# nltk.download() and missing NLTK data are served from this site.
DATA = {"punkt": "tokenizers.punkt_tab", "punkt_tab": "tokenizers.punkt_tab", "averaged_perceptron_tagger": "taggers.averaged_perceptron_tagger_eng", "averaged_perceptron_tagger_eng": "taggers.averaged_perceptron_tagger_eng", "universal_tagset": "taggers.universal_tagset", "maxent_ne_chunker": "chunkers.maxent_ne_chunker_tab", "maxent_ne_chunker_tab": "chunkers.maxent_ne_chunker_tab", "vader_lexicon": "sentiment.vader_lexicon", **{c: "corpora." + c for c in "stopwords wordnet words names movie_reviews brown gutenberg treebank inaugural".split()}}
def _nltk(name, *a, **k):
    if name in ("omw-1.4", "omw"): return True
    if name not in DATA: print(f"NLTK's '{name}' isn't available here. Try: " + ", ".join(sorted(DATA)), file=sys.stderr); return False
    import zipfile; kind, f = DATA[name].split("."); d = f"/nltk_data/{kind}"
    if not os.path.exists(f"{d}/{f}"): os.makedirs(d, exist_ok=True); z = _fetch(js._pkg + "nltk/" + DATA[name] + ".zip"); open(f"{d}/{f}.zip", "wb").write(z); zipfile.ZipFile(io.BytesIO(z)).extractall(d)
    return True
def _patch():
    if "nltk" in sys.modules and not hasattr(sys.modules["nltk"], "_here"):
        import nltk, re; nltk._here = True; nltk.data.path.insert(0, "/nltk_data"); nltk.download = _nltk; find0 = nltk.data.find
        def find(name, paths=None):
            try: return find0(name, paths)
            except LookupError:
                m = re.search(r"(?:tokenizers|taggers|corpora|chunkers|sentiment)/([\w.-]+?)(?:\.zip)?(?:/|$)", str(name))
                if m and m[1] in DATA: _nltk(m[1]); return find0(name, paths)
                raise
        nltk.data.find = find
        for m in list(sys.modules.values()):
            if getattr(m, "__name__", "").startswith("nltk") and getattr(m, "find", None) is find0: m.find = find
    if "matplotlib.pyplot" in sys.modules: sys.modules["matplotlib.pyplot"].show = lambda *a, **k: _figs()
    if "PIL.Image" in sys.modules: sys.modules["PIL.Image"].Image.show = lambda self, *a, **k: _pil(self)
    if "cv2" in sys.modules:
        import cv2; cv2.imshow = lambda title, im: _pil(im); cv2.waitKey = lambda *a: -1; cv2.destroyAllWindows = lambda: None
    if "plotly" in sys.modules and "plotly.basedatatypes" in sys.modules: sys.modules["plotly.basedatatypes"].BaseFigure.show = lambda self, *a, **k: js._plot(self.to_json())
def _pil(im):
    if not hasattr(im, "save"):
        import cv2; js._img(create_proxy(cv2.imencode(".png", im)[1].tobytes())); return
    b = io.BytesIO(); im.save(b, format="PNG"); js._img(create_proxy(b.getvalue()))
def _figs():
    if "matplotlib.pyplot" not in sys.modules: return
    plt = sys.modules["matplotlib.pyplot"]
    for n in plt.get_fignums():
      with warnings.catch_warnings():
        warnings.simplefilter("ignore"); b = io.BytesIO(); plt.figure(n).savefig(b, format="png", dpi=110, bbox_inches="tight"); js._img(create_proxy(b.getvalue()))
    plt.close("all")
def _show(v):
    if v is None: return
    t = type(v); m = t.__module__.split(".")[0]
    if m == "pandas" and t.__name__ in ("DataFrame", "Series"):
        d = v.to_frame() if t.__name__ == "Series" else v
        if len(d.columns) <= 60:
            h = d.head(200); idx = [" / ".join(map(str, i)) if isinstance(i, tuple) else str(i) for i in h.index]
            js._table(json.dumps({"cols": [str(d.index.name or "")] + [" / ".join(map(str, c)) if isinstance(c, tuple) else str(c) for c in d.columns], "rows": [[i] + [None if x != x else (round(x, 6) if isinstance(x, float) else x if isinstance(x, int) else str(x)) for x in r] for i, r in zip(idx, h.astype(object).values.tolist())], "n": len(d), "idx": True}, default=str)); return
    if m == "PIL": return _pil(v)
    if m == "plotly" and hasattr(v, "to_json"): return js._plot(v.to_json())
    if m == "matplotlib": return
    print(repr(v))
builtins.display = lambda *a, **k: [_show(x) for x in a] and None
def _vars():
    out = []
    for k, v in list(_ns.items()):
        if k.startswith("_") or isinstance(v, (types.ModuleType, types.FunctionType, type, types.BuiltinFunctionType)): continue
        try:
            sh = getattr(v, "shape", None); size = "×".join(map(str, sh)) if isinstance(sh, tuple) else str(len(v)) if hasattr(v, "__len__") else ""
            r = "" if type(v).__name__ in ("DataFrame", "Series") else repr(v) if not hasattr(v, "__len__") or len(v) < 2000 else ""
            out.append([k, type(v).__name__, size, " ".join(r.split())[:120]])
        except Exception: pass
    return json.dumps(out[:200])
def _snap(): return {f: os.stat(f).st_mtime_ns for f in os.listdir(HOME) if os.path.isfile(f)}
def _begin(files):
    global _seen
    keep = set()
    for f in files:
        n = os.path.basename(f["n"]); keep.add(n); open(n, "wb").write(bytes(f["b"]) if not isinstance(f["b"], str) else f["b"].encode()); m = n[:-3]
        if n.endswith(".py") and m in sys.modules: del sys.modules[m]
    importlib.invalidate_caches(); _seen = _snap()
def _made(): return to_js([f for f, t in _snap().items() if _seen.get(f) != t and os.path.getsize(f) <= 20_000_000][:40])
_src = ["main.py", ""]
def _tb():
    getattr(linecache, "_interactive_cache", {}).clear(); linecache.cache[_src[0]] = (len(_src[1]), None, [l + "\n" for l in _src[1].split("\n")], _src[0])
    t = traceback.format_exc().split("\n"); i = next((k for k, l in enumerate(t) if 'File "main.py"' in l or 'File "<console>"' in l), 1)
    return "\n".join((["Traceback (most recent call last):"] if i and 'line' in t[i] and not 'SyntaxError' in t[-2] else []) + t[i:]).rstrip()
async def _run(code, repl=False):
    global _ns
    if not repl: _ns = {"__name__": "__main__", "__file__": "main.py", "__builtins__": builtins}
    names = _imports(code); src = "<console>" if repl else "main.py"
    for n, m in (("nltk", "nltk"), ("cv2", "cv2"), ("plotly", "plotly.basedatatypes"), ("PIL", "PIL.Image"), ("matplotlib", "matplotlib.pyplot"), ("seaborn", "matplotlib.pyplot")):
        if n in names:
            try: importlib.import_module(m)
            except Exception: pass
    _src[:] = [src, code]; _patch(); sys.argv = ["main.py"]
    try:
        v = await eval_code_async(code, _ns, filename=src); _patch()
        if v is not None: _show(v); _ns["_"] = v
        _figs(); return 0
    except SystemExit as e: return e.code if isinstance(e.code, int) else int(e.code is not None)
    except BaseException: print(_tb(), file=sys.stderr); return 1
    finally: sys.stdout.flush(); sys.stderr.flush()
def _stale():
    c = sys.modules.get("pandas.compat.pyarrow"); return bool(c and not c.HAS_PYARROW and importlib.util.find_spec("pyarrow"))
def _complete(text):
    try:
        v = None
        for i, n in enumerate(text.rstrip(".").split(".")): v = (_ns[n] if n in _ns else getattr(builtins, n)) if not i else getattr(v, n)
        return to_js(sorted({n for n in dir(v) if not n.startswith("_")}, key=str.lower))
    except Exception: return to_js([])
`;
const note = (m) => { if (/^Loading/.test(m)) status(m.replace(/^Loading/, "Getting") + "…"); };
async function load() {
  status("Starting Python (about 6 MB, only the first time)…"); const { loadPyodide } = await import(/* @vite-ignore */ BASE + "pyodide.mjs"), d1 = new TextDecoder(), d2 = new TextDecoder();
  const p = await loadPyodide({ indexURL: BASE, lockFileURL: PKG + "pyodide-lock.json", packageBaseUrl: PKG, env: { MPLBACKEND: "AGG", HOME: "/home/pyodide" } });
  p.setStdout({ write: (b) => (out(d1.decode(b, { stream: true })), b.length) }); p.setStderr({ write: (b) => (err(d2.decode(b, { stream: true })), b.length) });
  self._img = (b) => post("img", { png: b.toJs() }); self._table = (s) => post("table", JSON.parse(s)); self._plot = (s) => post("plot", { json: s }); self._pkg = PKG; p.runPython(SETUP); return p;
}
const G = (n, ...a) => { const f = py.globals.get(n); try { return f(...a); } finally { f.destroy(); } };
/** Everything the program imports is ready before it starts. */
async function libs(code) {
  const opt = { messageCallback: note, errorCallback: () => {}, checkIntegrity: false }; let bad = 0;
  try { await py.loadPackagesFromImports(code, opt); } catch (e) { if (!/Syntax/.test(e.message)) err("A library couldn't be downloaded. Check your connection.\n"); }
  const also = [[/read_excel|to_excel/, "openpyxl"], [/to_markdown/, "tabulate"], [/read_html|["']lxml["']/, "lxml"], [/read_parquet|to_parquet/, "pyarrow"], [/https?:\/\/|load_dataset|fetch_/, "pyodide-http"], [/plotly/, "pandas"], [/xgboost|lightgbm/, "scikit-learn"]].filter(([r]) => r.test(code)).map((x) => x[1]); if (also.length) await py.loadPackage(also, opt).catch(() => {});
  if (also.includes("pyodide-http")) py.runPython("import pyodide_http; pyodide_http.patch_all()");
  for (const n of G("_missing", code)) { const [name, use] = G("_native", n); if (name) { err(`${name} can't run inside a web browser, because it needs native code.${use ? ` Here you can use ${use}.` : ""} For ${name} itself, use Google Colab or your own computer.\n`); bad = 1; continue; }
    status(`Getting ${n} from PyPI…`); try { await py.loadPackage("micropip", opt); const m = py.pyimport("micropip"); await m.install(G("_pypi", n)); m.destroy(); } catch (e) { const t = String(e.message); if (!/wheel|find/i.test(t)) err(`${n} couldn't be downloaded. Check your connection.\n`); } }
  if (/\b(matplotlib|seaborn|sklearn|pandas)\b/.test(code) && /plot|matplotlib|seaborn/.test(code)) await py.runPythonAsync("import matplotlib.pyplot").catch(() => {}); return bad;
}
serve(async ({ code, stdin, opt = {} }) => {
  py ||= await load(); const files = opt.files || []; if (opt.complete != null) { let r = []; try { r = G("_complete", opt.complete); } catch (e) {} post("complete", { list: r }); return 0; }
  if (!opt.repl) G("_begin", py.toPy(files.map((f) => ({ n: f.n, b: f.b }))));
  const src = [code, ...files.filter((f) => f.n.endsWith(".py")).map((f) => f.b)].join("\n"); await libs(src);
  // pandas looks for pyarrow only once, when it starts. If pyarrow arrived later, a fresh interpreter puts that right.
  if (!opt.repl && G("_stale")) { py = await load(); G("_begin", py.toPy(files.map((f) => ({ n: f.n, b: f.b })))); await libs("import pyarrow\n" + src); } const lines = (stdin || "").split("\n"); py.setStdin({ stdin: () => (lines.length ? lines.shift() : null) });
  status("Running…"); const f = py.globals.get("_run"); let c; try { c = await timed(() => f(code, !!opt.repl)); } finally { f.destroy(); }
  post("vars", { list: JSON.parse(G("_vars")) }); const made = []; for (const n of G("_made")) made.push({ n, b: py.FS.readFile("/home/pyodide/" + n) }); if (made.length) post("files", { files: made }); return c;
});
