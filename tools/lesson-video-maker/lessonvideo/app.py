"""The program's own small web page. It runs on this computer only, and nobody else can open it."""
import hashlib
import json
import mimetypes
import os
import re
import shutil
import subprocess
import sys
import threading
import time
import urllib.parse
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from . import __version__, models, render
from .draw import THEMES
from .lesson import draft
from .media import NOWIN
from .script import ScriptError, parse
from .visuals import SpecError
from .voice import EXT, VOICES

HERE = os.path.dirname(os.path.abspath(__file__))
TOOL = os.path.dirname(HERE)
LOCK = threading.Lock()  # pictures are drawn one at a time
BLANK = """---
title: My first video
subtitle: ""
voice: me
theme: paper
size: 1080p
site: ""
---

# Opening
Write what you will say here, the way you would say it to a friend. {1} A mark like the one before this sentence brings in the next step of the picture.

{2} Keep sentences short. Read them aloud, and change whatever trips you up.

```show
type: points
heading: A good script
items:
  - "Sounds like **you** talking"
  - "Uses **short** sentences"
```
"""


class Problem(Exception):
    pass


class Job:
    """The video being made, in a process of its own."""

    def __init__(self):
        self.p, self.info = None, dict(state="idle")

    def start(self, folder, name):
        if self.p and self.p.poll() is None:
            raise Problem("A video is already being made. Stop it first, or wait for it.")
        os.makedirs(os.path.join(folder, ".cache"), exist_ok=True)
        stop = os.path.join(folder, ".cache", "stop")
        if os.path.exists(stop):
            os.remove(stop)
        with open(os.path.join(folder, "script.md"), encoding="utf-8") as f:
            title = parse(f.read(), folder).meta["title"]
        out = os.path.join(folder, (re.sub(r"[^\w \-]", "", str(title)).strip()[:80] or "video") + ".mp4")
        env = dict(os.environ, PYTHONPATH=TOOL + os.pathsep + os.environ.get("PYTHONPATH", ""), PYTHONIOENCODING="utf-8", PYTHONUTF8="1")
        self.info = dict(state="working", project=name, progress=0, say="Starting", warn=[], started=time.time(), file=os.path.basename(out))
        self.stopfile = stop
        self.p = subprocess.Popen([sys.executable, "-m", "lessonvideo", "make", os.path.join(folder, "script.md"), "-o", out, "--json", "--stop-file", stop],
                                  stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, encoding="utf-8", errors="replace", env=env, cwd=folder, **NOWIN)
        threading.Thread(target=self.follow, args=(self.p, self.info), daemon=True).start()

    def follow(self, p, info):
        err = []
        t = threading.Thread(target=lambda: err.extend(p.stderr.readlines()), daemon=True)
        t.start()
        for line in p.stdout:
            try:
                d = json.loads(line)
            except ValueError:
                continue
            if "warn" in d:
                info["warn"].append(d["warn"])
            info.update({k: v for k, v in d.items() if k != "warn"})
        code = p.wait()
        t.join(5)
        if code == 0:
            info.update(state="done", progress=1, seconds=round(time.time() - info["started"]))
        elif os.path.exists(self.stopfile):
            info.update(state="stopped", say="Stopped")
        else:
            txt = "".join(err)
            m = re.search(r"Stopped: (.*)", txt, re.S)
            info.update(state="failed", say=(m[1] if m else txt.strip()[-700:]) or "The program closed without saying why.")

    def stop(self):
        if self.p and self.p.poll() is None:
            open(self.stopfile, "w").close()
            self.info["say"] = "Stopping"


class App(BaseHTTPRequestHandler):
    root = None
    port = 0
    job = Job()
    protocol_version = "HTTP/1.1"

    def log_message(self, *a):
        pass

    # ------------------------------------------------ answers

    def send(self, code, body, kind="application/json", extra=()):
        b = body if isinstance(body, bytes) else json.dumps(body, ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(b)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        for k, v in extra:
            self.send_header(k, v)
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(b)

    def file(self, path, kind=None, name=None):
        size = os.path.getsize(path)
        a, b, code = 0, size - 1, 200
        m = re.match(r"bytes=(\d*)-(\d*)", self.headers.get("Range", ""))
        if m and (m[1] or m[2]) and size:
            a, b = (int(m[1]), min(int(m[2] or size - 1), size - 1)) if m[1] else (max(0, size - int(m[2])), size - 1)
            if a > b:
                return self.send(416, b"", "text/plain", [("Content-Range", f"bytes */{size}")])
            code = 206
        self.send_response(code)
        self.send_header("Content-Type", kind or mimetypes.guess_type(path)[0] or "application/octet-stream")
        self.send_header("Content-Length", str(b - a + 1))
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", "no-store")
        if code == 206:
            self.send_header("Content-Range", f"bytes {a}-{b}/{size}")
        if name:
            self.send_header("Content-Disposition", "attachment; filename*=UTF-8''" + urllib.parse.quote(name))
        self.end_headers()
        with open(path, "rb") as f:
            f.seek(a)
            left = b - a + 1
            while left > 0:
                d = f.read(min(1 << 18, left))
                if not d:
                    break
                self.wfile.write(d)
                left -= len(d)

    # ------------------------------------------------ safety: only this page on this computer

    def allowed(self):
        ok = {f"127.0.0.1:{self.port}", f"localhost:{self.port}"}
        if self.headers.get("Host") not in ok:
            return False
        o = self.headers.get("Origin")
        if o and o not in {"http://" + h for h in ok}:
            return False
        return self.headers.get("Sec-Fetch-Site", "same-origin") in ("same-origin", "none")

    def folder(self, name):
        if not name or not re.fullmatch(r"[\w][\w \-]{0,79}", name):
            raise Problem("That is not the name of a video.")
        d = os.path.join(self.root, name)
        if not os.path.isfile(os.path.join(d, "script.md")):
            raise Problem(f"There is no video called '{name}'.")
        return d

    def go(self, fn):
        try:
            if not self.allowed():
                return self.send(403, dict(error="This page only works on this computer."))
            fn()
        except (Problem, ScriptError, SpecError, RuntimeError) as e:
            self.send(400, dict(error=str(e)))
        except (BrokenPipeError, ConnectionError):
            pass
        except Exception as e:
            self.send(500, dict(error=f"Something went wrong: {type(e).__name__}: {e}"))

    def do_GET(self):
        self.go(self.get)

    do_HEAD = do_GET

    def do_POST(self):
        self.go(self.post)

    # ------------------------------------------------ pages

    def get(self):
        u = urllib.parse.urlparse(self.path)
        q = {k: v[0] for k, v in urllib.parse.parse_qs(u.query).items()}
        if u.path == "/":
            return self.file(os.path.join(HERE, "static", "index.html"), "text/html; charset=utf-8")
        m = re.fullmatch(r"/fonts/([\w-]+\.ttf)", u.path)
        if m:
            return self.file(os.path.join(HERE, "fonts", m[1]), "font/ttf")
        if u.path == "/api/state":
            ps = []
            for n in os.listdir(self.root):
                f = os.path.join(self.root, n, "script.md")
                if os.path.isfile(f) and re.fullmatch(r"[\w][\w \-]{0,79}", n):
                    ps.append((os.path.getmtime(f), n))
            return self.send(200, dict(projects=[n for _, n in sorted(ps, reverse=True)], voices={k: v[1] for k, v in VOICES.items()}, sizes=list(render.SIZES), themes=list(THEMES),
                                       models={k: models.have(k) for k in models.MODELS}, mb={k: v["mb"] for k, v in models.MODELS.items()}, root=self.root, version=__version__, job=self.job.info))
        if u.path == "/api/job":
            return self.send(200, self.job.info)
        d = self.folder(q.get("name"))
        if u.path == "/api/project":
            with open(os.path.join(d, "script.md"), encoding="utf-8") as f:
                text = f.read()
            vids = sorted((f for f in os.listdir(d) if f.endswith(".mp4") and os.path.exists(os.path.join(d, f[:-4] + ".srt"))), key=lambda f: -os.path.getmtime(os.path.join(d, f)))
            return self.send(200, dict(name=q["name"], script=text, recordings=self.recordings(d), videos=[dict(file=f, mb=round(os.path.getsize(os.path.join(d, f)) / 1e6, 1), t=int(os.path.getmtime(os.path.join(d, f)))) for f in vids]))
        if u.path == "/api/look":
            with open(os.path.join(d, "script.md"), encoding="utf-8") as f:
                s = parse(f.read(), d)
            i = int(q.get("scene", 0))
            if not 0 <= i < len(s.scenes):
                raise Problem("There is no such scene.")
            key = hashlib.sha1(json.dumps([s.scenes[i].visual, s.meta["theme"], s.meta["size"], s.meta["site"]], default=str).encode()).hexdigest()[:16]
            p = os.path.join(d, ".cache", "looks", key + ".png")
            if not os.path.exists(p) or s.scenes[i].visual.get("type") in ("picture", "clip", "split", "figure"):
                os.makedirs(os.path.dirname(p), exist_ok=True)
                with LOCK:
                    render.poster(s, p, i, 720 if render.SIZES[str(s.meta["size"])][0] >= render.SIZES[str(s.meta["size"])][1] else 400)
            return self.file(p, "image/png")
        if u.path == "/api/file":
            f = os.path.basename(q.get("file", ""))
            p = os.path.join(d, "recordings", f) if q.get("in") == "recordings" else os.path.join(d, f)
            if not f or f.startswith(".") or not os.path.isfile(p):
                raise Problem("That file is not here.")
            return self.file(p, name=f if q.get("save") else None)
        self.send(404, dict(error="Not found"))

    def recordings(self, d):
        r = os.path.join(d, "recordings")
        out = {}
        if os.path.isdir(r):
            for f in os.listdir(r):
                m = re.fullmatch(r"scene-0*(\d+)", os.path.splitext(f)[0])
                if m and f.lower().endswith(EXT):
                    try:
                        with open(os.path.join(r, os.path.splitext(f)[0] + ".txt"), encoding="utf-8") as h:
                            said = h.read()
                    except OSError:
                        said = None
                    out[m[1]] = dict(file=f, said=said, t=int(os.path.getmtime(os.path.join(r, f)) * 1000))
        for x in (d, r):
            if os.path.isdir(x):
                for f in os.listdir(x):
                    if os.path.splitext(f)[0] in ("narration", "voice") and f.lower().endswith(EXT):
                        out["one"] = f
        return out

    def body(self, most):
        n = int(self.headers.get("Content-Length") or 0)
        if n > most:
            raise Problem("That file is too large.")
        return self.rfile.read(n)

    def post(self):
        u = urllib.parse.urlparse(self.path)
        q = {k: v[0] for k, v in urllib.parse.parse_qs(u.query).items()}
        if u.path == "/api/record":
            d = self.folder(q.get("name"))
            b = self.body(600 << 20)
            ext = q.get("ext", "webm").lower()
            if "." + ext not in EXT:
                raise Problem("This kind of sound file can't be used. Use wav, mp3, m4a, webm, ogg or flac.")
            r = os.path.join(d, "recordings")
            os.makedirs(r, exist_ok=True)
            if q.get("scene") == "all":
                stem, text = "narration", None
            else:
                i = int(q["scene"])
                with open(os.path.join(d, "script.md"), encoding="utf-8") as f:
                    s = parse(f.read(), d)
                if not 1 <= i <= len(s.scenes):
                    raise Problem("There is no such scene.")
                stem, text = f"scene-{i:02d}", s.scenes[i - 1].text
            for x in (r, d):
                for f in os.listdir(x):
                    if os.path.splitext(f)[0] == stem and f.lower().endswith(EXT):
                        os.remove(os.path.join(x, f))
            with open(os.path.join(r, f"{stem}.{ext}"), "wb") as f:
                f.write(b)
            if text:
                with open(os.path.join(r, stem + ".txt"), "w", encoding="utf-8") as f:
                    f.write(text)
            return self.send(200, dict(recordings=self.recordings(d)))
        if "application/json" not in self.headers.get("Content-Type", ""):
            raise Problem("Send JSON.")
        o = json.loads(self.body(8 << 20) or b"{}")
        if u.path == "/api/new":
            return self.new(o)
        if u.path == "/api/stop":
            self.job.stop()
            return self.send(200, self.job.info)
        d = self.folder(o.get("name"))
        if u.path == "/api/save":
            p = os.path.join(d, "script.md")
            with open(p + ".new", "w", encoding="utf-8", newline="\n") as f:
                f.write(o["script"].replace("\r\n", "\n"))
            os.replace(p + ".new", p)
            return self.send(200, self.look_over(o["script"], d))
        if u.path == "/api/drop":
            k = o.get("scene")
            r = os.path.join(d, "recordings")
            stem = "narration" if k == "all" else f"scene-{int(k):02d}"
            for f in os.listdir(r) if os.path.isdir(r) else []:
                if os.path.splitext(f)[0] == stem:
                    os.remove(os.path.join(r, f))
            return self.send(200, dict(recordings=self.recordings(d)))
        if u.path == "/api/make":
            self.job.start(d, o["name"])
            return self.send(200, self.job.info)
        if u.path == "/api/folder":
            if sys.platform == "win32":
                os.startfile(d)
            else:
                subprocess.Popen(["open" if sys.platform == "darwin" else "xdg-open", d], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            return self.send(200, dict(folder=d))
        self.send(404, dict(error="Not found"))

    def look_over(self, text, d):
        """Checks a script and describes its scenes, without raising."""
        try:
            s = parse(text, d)
            with LOCK:
                _, steps = render.check(s)
        except (ScriptError, SpecError) as e:
            return dict(ok=False, error=str(e))
        n = sum(len(x.words) for c in s.scenes for x in c.sentences)
        return dict(ok=True, meta={k: s.meta[k] for k in ("title", "voice", "size", "theme", "captions")}, seconds=round(n / 145 * 60 + len(s.scenes) * 1.4),
                    scenes=[dict(name=c.name, line=c.line, text=c.text, sentences=[[x.text, x.para_end] for x in c.sentences], steps=k, type=c.visual.get("type"),
                                 key=hashlib.sha1(json.dumps([c.visual, s.meta["theme"], s.meta["size"], s.meta["site"]], default=str).encode()).hexdigest()[:12]) for c, k in zip(s.scenes, steps)])

    def new(self, o):
        kind, v = o.get("kind"), str(o.get("value", "")).strip()
        src, files = None, {}
        if kind == "lesson":
            name, text, files = draft(v)
        elif kind == "example":
            src = os.path.join(TOOL, "examples", "gallery" if v == "gallery" else "bayes")
            name = "every-kind-of-picture" if v == "gallery" else "bayes-example"
            with open(os.path.join(src, "script.md"), encoding="utf-8") as f:
                text = f.read()
        else:
            name, text = v or "my-video", BLANK.replace("My first video", (v or "My first video").replace(":", " ").replace('"', ""))
        name = re.sub(r"[^\w\- ]", "", name).strip(" -")[:60] or "my-video"
        base, k = name, 2
        while os.path.exists(os.path.join(self.root, name)):
            name, k = f"{base}-{k}", k + 1
        d = os.path.join(self.root, name)
        os.makedirs(d)
        if src:
            for f in os.listdir(src):
                p = os.path.join(src, f)
                if os.path.isfile(p) and f != "script.md" and (f.endswith((".jpg", ".png")) or f == "moving-night.mp4"):
                    shutil.copy(p, d)
        with open(os.path.join(d, "script.md"), "w", encoding="utf-8", newline="\n") as f:
            f.write(text)
        for k, v in files.items():
            with open(os.path.join(d, k), "w", encoding="utf-8", newline="\n") as f:
                f.write(v)
        self.send(200, dict(name=name))


def serve(port=8642, root=None, browser=True):
    App.root = os.path.abspath(root or os.path.join(os.path.expanduser("~"), "Lesson videos"))
    os.makedirs(App.root, exist_ok=True)
    mimetypes.add_type("audio/webm", ".webm")
    srv = None
    for p in range(port, port + 20):
        try:
            ThreadingHTTPServer.allow_reuse_address = os.name != "nt"
            srv = ThreadingHTTPServer(("127.0.0.1", p), App)
            break
        except OSError:
            continue
    if not srv:
        raise RuntimeError("No free port was found. Close other copies of this program and try again.")
    App.port = srv.server_port
    srv.daemon_threads = True
    url = f"http://127.0.0.1:{App.port}/"
    print(f"\n  Lesson Video Maker is open at  {url}\n  Your videos are kept in        {App.root}\n\n  Leave this window open while you use it. Close it, or press Ctrl+C, to quit.\n")
    if browser:
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        App.job.stop()
        print("Closed.")
