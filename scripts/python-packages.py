"""Collects the Python libraries for /code into public/py, so they come from this site and need no installation.
Usage: python3 scripts/python-packages.py <pyodide release folder> <folder of extra pure-Python wheels> <folder of NLTK data>"""
import sys, os, json, re, shutil, zipfile, hashlib
REL, EXTRA, NLTK = sys.argv[1:4]; OUT = "public/py"; CDN = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/"
WANT = """numpy pandas scipy matplotlib scikit-learn statsmodels sympy networkx pillow opencv-python scikit-image imageio nltk regex tqdm joblib requests beautifulsoup4 lxml html5lib pyyaml sqlalchemy h5py xgboost lightgbm wordcloud
pydantic jinja2 rich termcolor sortedcontainers future six python-dateutil pytz tzdata patsy cycler attrs pyparsing packaging micropip pyodide-http pyarrow duckdb polars xarray altair bokeh cloudpickle toolz more-itertools openai fastapi starlette httpx pytest cryptography
pycryptodome igraph shapely pywavelets autograd narwhals xlrd msgpack orjson simplejson ujson docutils pygments ipython matplotlib-inline traitlets decorator markupsafe click certifi idna charset-normalizer urllib3 sentencepiece tiktoken cvxpy-base highspy gmpy2 mpmath zstandard brotli sqlite3 lzma ssl biopython""".split()
lock = json.load(open(REL + "/pyodide-lock.json")); P = lock["packages"]; norm = lambda n: re.sub(r"[-_.]+", "-", n).lower()
shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT + "/nltk"); keep = set()
def add(n):
    n = norm(n)
    if n in keep or n not in P: return
    keep.add(n); [add(d) for d in P[n]["depends"]]
made = []
for f in sorted(os.listdir(EXTRA)):
    if not f.endswith(".whl"): continue
    path = f"{EXTRA}/{f}"; z = zipfile.ZipFile(path); names = z.namelist(); meta = z.read(next(n for n in names if n.endswith(".dist-info/METADATA"))).decode("utf8", "replace")
    n = norm(re.search(r"^Name: (.+)$", meta, re.M)[1].strip()); v = re.search(r"^Version: (.+)$", meta, re.M)[1].strip()
    req = [norm(re.match(r"[\w.-]+", r)[0]) for r in re.findall(r"^Requires-Dist: (.+)$", meta, re.M) if "extra ==" not in r and "python_version <" not in r and "win32" not in r]
    tops = sorted({x.split("/")[0] for x in names if x.count("/") and x.endswith(".py") and "." not in x.split("/")[0]} - {"tests", "test", "docs", "examples", "benchmarks"} | {x[:-3] for x in names if "/" not in x and x.endswith(".py")})
    P[n] = {"name": n, "version": v, "file_name": f, "install_dir": "site", "sha256": hashlib.sha256(open(path, "rb").read()).hexdigest(), "package_type": "package", "imports": tops, "depends": req, "unvendored_tests": False}; made.append(n); shutil.copy(path, OUT)
for n in made: P[n]["depends"] = [d for d in P[n]["depends"] if d in P or print("  not packaged:", n, "needs", d)]
for n in made + WANT: add(n)
for n, p in P.items():
    if n in keep: (n in made) or shutil.copy(f"{REL}/{p['file_name']}", OUT)
    elif not p["file_name"].startswith("http"): p["file_name"] = CDN + p["file_name"]
json.dump(lock, open(OUT + "/pyodide-lock.json", "w"), separators=(",", ":"))
for r, _, fs in os.walk(NLTK):
    fs = [f for f in fs if f not in ("twitter_samples.zip", "omw-1.4.zip", "reuters.zip")]
    for f in fs: shutil.copy(os.path.join(r, f), f"{OUT}/nltk/{os.path.basename(r)}.{f}")
json.dump({n: P[n]["version"] for n in sorted(keep) if not n.startswith("lib")}, open("src/data/python-libs.json", "w"), indent=0)
print(len(keep), "packages here;", round(sum(os.path.getsize(os.path.join(r, f)) for r, _, fs in os.walk(OUT) for f in fs) / 1e6), "MB")
