"""Puts everything together: layout, captions, timing, frames and the finished file."""
import json
import multiprocessing as mp
import os
import re
import shutil
import subprocess
import time

import numpy as np
import skia

from . import voice
from .draw import Rich, TextBox, Theme, clamp, ease, ease_out, fade, fill, rgba
from .media import NOWIN, RATE, encoder, ffmpeg, loudness, run, write_wav
from .visuals import SpecError, Timing, make

# name -> (width, height, drawing units across)
SIZES = {"1080p": (1920, 1080, 1920), "720p": (1280, 720, 1920), "4k": (3840, 2160, 1920), "tall": (1080, 1920, 1080), "square": (1080, 1080, 1080)}
LEAD, TAIL = 0.45, 0.6
SYNTH_NOTE = "Narration: synthetic voice"


class Stage:
    """The page that every frame is drawn on."""

    def __init__(self, meta):
        size = str(meta["size"])
        if size not in SIZES:
            raise SpecError(f"There is no size called '{size}'. Use one of: {', '.join(SIZES)}.")
        self.W, self.H, units = SIZES[size]
        self.k = self.W / units
        self.w, self.h = units, self.H / self.k
        self.theme = Theme(str(meta["theme"]))
        self.meta = meta
        mx = 130 if self.w > 1500 else 70
        cap = 190 if meta["captions"] else 90
        top = 100 if self.w >= self.h else 170
        self.area = (mx, top, self.w - 2 * mx, self.h - top - cap - (110 if self.h > self.w else 0))
        self.cap_y = self.h - cap + (20 if self.h <= self.w else -70)
        self.surface = skia.Surface.MakeRaster(skia.ImageInfo.Make(self.W, self.H, skia.ColorType.kBGRA_8888_ColorType, skia.AlphaType.kPremul_AlphaType))

    def background(self, c):
        c.clear(self.theme["bg"])  # one flat colour: a soft gradient turns into visible rings once a video is compressed

    def pixels(self):
        return self.surface.toarray(colorType=skia.ColorType.kBGRA_8888_ColorType)


# ---------------------------------------------------------------- captions

def captions_for(sents, times, offset, wide=True):
    """Short phrases that break where a speaker would breathe."""
    room = 64 if wide else 40
    out = []
    for s, tm in zip(sents, times):
        if tm and tm[-1][1] <= tm[0][0]:
            continue  # this sentence was not in the recording
        cur, n = [], 0
        chunks = []
        for i, w in enumerate(s.words):
            if cur and n + len(w) + 1 > room:
                # go back to the last comma if there is one in the second half
                cut = next((j for j in range(len(cur) - 1, len(cur) // 2, -1) if s.words[cur[j]][-1] in ",;:"), None)
                if cut is not None and cut < len(cur) - 1:
                    chunks.append(cur[:cut + 1])
                    cur = cur[cut + 1:]
                else:
                    chunks.append(cur)
                    cur = []
                n = sum(len(s.words[j]) + 1 for j in cur)
            cur.append(i)
            n += len(w) + 1
        if cur:
            if chunks and len(cur) <= 2:  # no lonely last word
                last = chunks.pop() + cur
                h = (len(last) + 1) // 2
                chunks += [last[:h], last[h:]]
            else:
                chunks.append(cur)
        for ch in chunks:
            out.append(dict(words=[s.words[j] for j in ch], t=[round(tm[j][0] + offset, 3) for j in ch], a=tm[ch[0]][0] + offset, b=tm[ch[-1]][1] + offset))
    for i, c in enumerate(out):
        nx = out[i + 1]["a"] if i + 1 < len(out) else 1e9
        c["a"] = round(max(0, c["a"] - 0.08), 3)
        c["b"] = round(min(c["b"] + 0.5, nx - 0.08), 3) if nx - c["b"] < 1.2 else round(c["b"] + 0.45, 3)
    return out


def srt_time(t):
    ms = int(round(t * 1000))
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


# ---------------------------------------------------------------- the plan: what happens when

def cue_times(scene, sp, steps, dur, offset):
    """When each step of the picture comes in. Marks in the narration decide; steps without one are spread out."""
    marks = {}
    for s, tm in zip(scene.sentences, sp.times):
        for w, k in s.cues.items():
            at = tm[w][0] if w < len(tm) else tm[-1][1]
            marks[k] = min(marks.get(k, 1e9), max(0.0, at + offset - 0.18))
    if steps <= 0:
        return []
    if marks and max(marks) > steps:
        raise SpecError(f"Scene '{scene.name}' has the mark {{{max(marks)}}}, but its picture has only {steps} step{'s' if steps != 1 else ''}.")
    if not marks:
        st = [tm[0][0] + offset - 0.1 for tm in sp.times]
        if steps <= len(st):
            return [round(max(0.1, st[int(i * len(st) / steps)]), 3) for i in range(steps)]
        return [round(0.2 + (dur * 0.82 - 0.2) * i / steps, 3) for i in range(steps)]
    out = [None] * (steps + 1)
    for k, t in marks.items():
        out[k] = t
    nxt = None
    for k in range(steps, 0, -1):  # a step without a mark comes in with the next marked one
        if out[k] is None:
            out[k] = nxt
        nxt = out[k]
    last = 0.1
    for k in range(1, steps + 1):  # and steps after the last mark follow a second apart
        if out[k] is None:
            out[k] = min(last + 1.0, max(last, dur - 1.0))
        last = out[k] = max(out[k], 0.1 if k == 1 else 0)
    return [round(v, 3) for v in out[1:]]


def check(script):
    """Builds every picture once, so that mistakes show before any waiting."""
    st = Stage(script.meta)
    n = []
    for sc in script.scenes:
        try:
            v = make(sc.visual, st.area, st.theme, script.folder)
        except SpecError as e:
            raise SpecError(f"Scene '{sc.name}' (line {sc.line}): {e}")
        top = max([k for s in sc.sentences for k in s.cues.values()] or [0])
        if top > v.steps:
            raise SpecError(f"Scene '{sc.name}' (line {sc.line}) has the mark {{{top}}}, but its picture has only {v.steps} step{'s' if v.steps != 1 else ''}.")
        n.append(v.steps)
    return st, n


def uses_ai(v):
    return isinstance(v, dict) and (str(v.get("source", "")).lower() == "ai" or any(uses_ai(x) for x in v.values() if isinstance(x, dict)))


def media_credits(v, out):
    if isinstance(v, dict):
        if v.get("credit") and v["credit"] not in out:
            out.append(str(v["credit"]))
        for x in v.values():
            media_credits(x, out)
    return out


def build_plan(script, spoken, steps):
    m = script.meta
    synth = str(m["voice"]).lower() != "me"
    st = Stage(m)
    scenes, start, track = [], 0.0, []
    for sc, sp, n in zip(script.scenes, spoken, steps):
        audio = len(sp.audio) / RATE
        dur = round((LEAD + audio + TAIL) * m["fps"]) / m["fps"]
        scenes.append(dict(name=sc.name, visual=sc.visual, dur=dur, start=start, cues=cue_times(sc, sp, n, dur, LEAD),
                           captions=captions_for(sc.sentences, sp.times, LEAD, st.w > st.h)))
        x = np.zeros(int(round(dur * RATE)), np.float32)
        a = int(LEAD * RATE)
        x[a:a + len(sp.audio)] = sp.audio[:len(x) - a]
        track.append(x)
        start += dur
    notes = []
    if synth:
        notes.append("The narration is a synthetic voice (Kokoro).")
    if any(uses_ai(s.visual) for s in script.scenes):
        notes.append("Some pictures or clips were made with AI, and are marked.")
    cr = [str(c) for c in m["credits"]]
    for s in script.scenes:
        media_credits(s.visual, cr)
    if notes or cr or m["site"]:
        d = 4.5
        scenes.append(dict(name="End", end=True, dur=d, start=start, cues=[], captions=[], visual=None, notes=notes, credits=cr))
        track.append(np.zeros(int(d * RATE), np.float32))
        start += d
    return dict(meta={k: v for k, v in m.items() if k != "say"}, synth=synth, scenes=scenes, total=start, folder=os.path.abspath(script.folder)), np.concatenate(track)


# ---------------------------------------------------------------- drawing a moment

class Painter:
    def __init__(self, plan):
        self.plan = plan
        self.st = Stage(plan["meta"])
        self.vis = {}
        self.cap = {}

    def visual(self, i):
        if i not in self.vis:
            if len(self.vis) > 2:
                self.vis.clear()
                self.cap.clear()
            self.vis[i] = make(self.plan["scenes"][i]["visual"], self.st.area, self.st.theme, self.plan["folder"])
        return self.vis[i]

    def frame(self, t):
        sc = self.plan["scenes"]
        i = next((k for k in range(len(sc)) if t < sc[k]["start"] + sc[k]["dur"] - 1e-6), len(sc) - 1)
        s, u = sc[i], t - sc[i]["start"]
        st = self.st
        c = st.surface.getCanvas()
        c.save()
        st.background(c)
        c.scale(st.k, st.k)
        out = ease(clamp((s["dur"] - u) / 0.32)) if i + 1 < len(sc) else 1
        full = skia.Rect.MakeWH(st.w, st.h)

        def body():
            if s.get("end"):
                self.end(c, u, s)
            else:
                self.visual(i).draw(c, u, Timing(s["cues"], s["dur"]))
        if out < 1:
            c.save()
            c.translate(0, -18 * (1 - out))
            fade(c, out, full, body)
            c.restore()
        else:
            body()
        if st.meta["captions"] and not s.get("end"):
            self.caption(c, i, s, u)
        self.corner(c, t)
        c.restore()
        return st.pixels()

    def caption(self, c, i, s, u):
        st = self.st
        for j, cp in enumerate(s["captions"]):
            if not cp["a"] <= u < cp["b"]:
                continue
            key = (i, j)
            if key not in self.cap:
                self.cap[key] = Rich(" ".join(w.replace("$", "\\$").replace("*", "∗").replace("`", "'") for w in cp["words"]), 40 if st.w > 1500 else 44, st.w * 0.86, st.theme, align="center", leading=1.3)
            r = self.cap[key]
            a = ease_out(min((u - cp["a"]) / 0.16, (cp["b"] - u) / 0.12 + 0.05))
            x, y = st.w * 0.07, st.cap_y + (60 - r.h / 2 if r.h < 100 else 0)
            for (b, bx, by, _), tw in zip(r.items, cp["t"]):
                lit = clamp((u - tw + 0.1) / 0.15)
                b.draw(c, x + bx, y + by, rgba(st.theme["ink"], a * (0.42 + 0.58 * lit)))
            return

    def corner(self, c, t):
        """The site's name, and the note about the voice for the first seconds."""
        st, m = self.st, self.plan["meta"]
        y = 62 if st.w >= st.h else 120
        if m["site"]:
            b = TextBox(str(m["site"]), 27, "bold", rgba(st.theme["muted"], 0.75 * ease(clamp(t / 1.0))))
            b.draw(c, st.w - (70 if st.w > 1500 else 50) - b.w, y)
        if self.plan["synth"]:
            a = ease(clamp((t - 0.5) / 0.6)) * ease(clamp((7.0 - t) / 0.6))
            if a > 0:
                b = TextBox(SYNTH_NOTE, 27, "sans", rgba(st.theme["muted"], a))
                x = 70 if st.w > 1500 else 50
                c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x, y - 32, b.w + 36, 46), 23, 23), fill(st.theme["bg2"], a))
                b.draw(c, x + 18, y)

    def end(self, c, u, s):
        st, m = self.st, self.plan["meta"]
        x, y, w, h = st.area
        lines = [Rich(m["title"], 64, w, st.theme, font="title", align="center", leading=1.2, balance=True)]
        if m["site"]:
            lines.append(Rich(str(m["site"]), 42, w, st.theme, font="bold", color="blue", align="center"))
        small = ([f"By {m['author']}"] if m["author"] else []) + s["notes"] + [" · ".join(s["credits"])] * bool(s["credits"])
        lines += [Rich(v, 31, w * 0.9, st.theme, color="muted", align="center") for v in small]
        tot = sum(r.h for r in lines) + 34 * (len(lines) - 1)
        yy = y + (h - tot) / 2
        for i, r in enumerate(lines):
            r.draw(c, x + (w - r.width) / 2, yy, clamp((u - 0.15 - 0.25 * i) / 0.8), stagger=False)
            yy += r.h + 34


def poster(script, path, scene=0, size=None):
    """One still picture of a scene with everything on it, for a quick look."""
    import copy
    s2 = copy.deepcopy(script)
    _, steps = check(s2)
    sc = s2.scenes[scene]
    plan = dict(meta={k: v for k, v in s2.meta.items() if k != "say"}, synth=False, folder=os.path.abspath(s2.folder), total=100,
                scenes=[dict(name=sc.name, visual=sc.visual, dur=100, start=0, cues=[i * 0.01 for i in range(steps[scene])], captions=[])])
    p = Painter(plan)
    p.frame(60.0)
    img = p.st.surface.makeImageSnapshot()
    if size:
        w, h = size, round(size * p.st.H / p.st.W)
        s = skia.Surface(w, h)
        s.getCanvas().drawImageRect(img, skia.Rect.MakeWH(w, h), skia.SamplingOptions(skia.FilterMode.kLinear, skia.MipmapMode.kLinear))
        img = s.makeImageSnapshot()
    img.save(path, skia.kPNG)


# ---------------------------------------------------------------- frames to video

def _work(plan, jobs, enc, threads, count, stop, errs):
    try:
        p = Painter(plan)
        fps = plan["meta"]["fps"]
        name, opts = enc
        while True:
            try:
                a, b, out = jobs.get_nowait()
            except Exception:
                return
            args = [ffmpeg(), "-hide_banner", "-nostdin", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "bgra", "-s", f"{p.st.W}x{p.st.H}", "-r", str(fps), "-i", "-",
                    "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-c:v", name, *opts, "-g", str(fps * 2),
                    "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", *(["-threads", str(threads)] if name == "libx264" else []), out]
            pr = subprocess.Popen(args, stdin=subprocess.PIPE, stderr=subprocess.PIPE, **NOWIN)
            try:
                for f in range(a, b):
                    if stop.is_set():
                        break
                    pr.stdin.write(p.frame(f / fps).tobytes())
                    with count.get_lock():
                        count.value += 1
                pr.stdin.close()
            except (BrokenPipeError, OSError):
                pass
            err = pr.stderr.read().decode("utf-8", "replace")
            if pr.wait() and not stop.is_set():
                raise RuntimeError("The video encoder stopped: " + err.strip()[-400:])
            if stop.is_set():
                return
    except Exception as e:
        stop.set()
        errs.put(f"{type(e).__name__}: {e}")


class Stopped(RuntimeError):
    pass


def frames(plan, work, progress=None, stopped=None, workers=None, want="auto"):
    """Draws the video in pieces, several at once, and returns the pieces in order."""
    fps = plan["meta"]["fps"]
    total = int(round(plan["total"] * fps))
    cores = os.cpu_count() or 2
    enc = encoder(want)
    n = workers or max(1, min(cores - 1 if cores > 2 else cores, 8 if enc[0] == "libx264" else 3))
    step = max(fps * 4, min(fps * 20, total // (n * 3) + 1))
    ctx = mp.get_context("spawn")
    jobs, errs, count, stop = ctx.Queue(), ctx.Queue(), ctx.Value("i", 0), ctx.Event()
    files = []
    for k, a in enumerate(range(0, total, step)):
        f = os.path.join(work, f"part-{k:04d}.mp4")
        files.append(f)
        jobs.put((a, min(total, a + step), f))
    time.sleep(0.2)
    n = min(n, len(files))
    ps = [ctx.Process(target=_work, args=(plan, jobs, enc, max(1, cores // n), count, stop, errs), daemon=True) for _ in range(n)]
    for p in ps:
        p.start()
    while any(p.is_alive() for p in ps):
        time.sleep(0.25)
        if progress:
            progress(count.value / total)
        if stopped and stopped():
            stop.set()
    for p in ps:
        p.join()
    if stopped and stopped():
        raise Stopped("Stopped.")
    if not errs.empty():
        raise RuntimeError(errs.get())
    if count.value != total:
        raise RuntimeError(f"Only {count.value} of {total} frames were drawn. The computer may be short of memory: try size: 720p.")
    return files, total


def sound(track, plan, folder, work):
    """Evens out the voice, sets a comfortable loudness, and lays music under it if there is any."""
    raw = os.path.join(work, "voice.wav")
    write_wav(raw, track * (0.9 / max(0.05, float(np.abs(track).max()))))
    if plan["synth"]:
        chain = "acompressor=threshold=-22dB:ratio=2.2:attack=8:release=160:makeup=1.5"
    else:  # a real voice: only tame the loudest moments, and lay a whisper of room under it so the gaps are not dead
        chain = "acompressor=threshold=-14dB:ratio=1.6:attack=15:release=250"
        rng = np.random.default_rng(3)
        f = np.fft.rfft(rng.normal(size=len(track)))
        hz = np.fft.rfftfreq(len(track), 1 / RATE)
        air = np.fft.irfft(f / np.sqrt(np.maximum(hz, 60)) * (hz < 9000), len(track))
        x = track * (0.9 / max(0.05, float(np.abs(track).max())))
        write_wav(raw, x + (air * (10 ** (-58 / 20) / air.std())).astype(np.float32))
    mid = os.path.join(work, "even.wav")
    run(["-v", "error", "-i", raw, "-af", chain, "-ar", RATE, mid])
    music = plan["meta"].get("music")
    if music:
        f = os.path.join(folder, str(music))
        if not os.path.exists(f):
            raise SpecError(f"The music file '{music}' was not found next to the script.")
        if not plan["meta"]["credits"]:
            raise SpecError("Music needs a credit. Add a line such as: credits: [\"Music: Title by Maker, CC BY 4.0\"]. Write \"Music: my own\" if you made it.")
        mixed = os.path.join(work, "mixed.wav")
        t = plan["total"]
        run(["-v", "error", "-i", mid, "-stream_loop", "-1", "-i", f, "-filter_complex",
             f"[1:a]aformat=sample_rates=48000:channel_layouts=mono,loudnorm=I=-32:TP=-6,atrim=0:{t:.3f},afade=t=in:d=2,afade=t=out:st={max(0, t - 4):.3f}:d=4[m];"
             "[0:a]asplit[v][k];[m][k]sidechaincompress=threshold=0.02:ratio=5:attack=60:release=700[d];[v][d]amix=inputs=2:duration=first:normalize=0[o]",
             "-map", "[o]", "-ar", RATE, mixed])
        mid = mixed
    m = loudness(mid)
    out = os.path.join(work, "final.wav")
    run(["-v", "error", "-i", mid, "-af", f"loudnorm=I=-16:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:"
         f"measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true", "-ar", RATE, "-ac", "2", out])
    return out


def _stamp(t):
    t = int(t)
    return f"{t // 3600}:{t // 60 % 60:02d}:{t % 60:02d}" if t >= 3600 else f"{t // 60}:{t % 60:02d}"


def describe(plan):
    """A text to paste under the video: what it is, chapters, credits and the notes about AI."""
    m = plan["meta"]
    out = [m["title"]] + ([m["subtitle"]] if m["subtitle"] else []) + [""]
    sc = [s for s in plan["scenes"] if not s.get("end")]
    if len(sc) >= 3:
        out.append("Chapters")
        last = -99
        for s in sc:
            if s["start"] - last >= 10:  # YouTube wants at least ten seconds in each chapter
                out.append(f"{_stamp(s['start'])} {s['name']}")
                last = s["start"]
        out.append("")
    if m["site"]:
        out += [str(m["site"]), ""]
    end = plan["scenes"][-1]
    if end.get("end"):
        if end["credits"]:
            out += ["Credits", *end["credits"], ""]
        out += end["notes"]
    return "\n".join(out).strip() + "\n"


def make_video(script, out, say=print, warn=None, progress=None, stopped=None, workers=None, want="auto"):
    """The whole way from a script to a finished file. Returns the plan."""
    warn = warn or (lambda s: say("Note: " + s))
    progress = progress or (lambda f: None)
    folder = os.path.abspath(script.folder)
    cache = os.path.join(folder, ".cache")
    say("Checking the script")
    _, steps = check(script)
    synth = str(script.meta["voice"]).lower() != "me"
    say("Making the narration" if synth else "Cleaning and timing your recording")

    def pv(f):
        if stopped and stopped():
            raise Stopped("Stopped.")
        progress(0.2 * f)
    sp = voice.synthetic(script, os.path.join(cache, "voice"), say, pv) if synth else voice.recorded(script, folder, os.path.join(cache, "voice"), say, warn, pv)
    if stopped and stopped():
        raise Stopped("Stopped.")
    plan, track = build_plan(script, sp, steps)
    work = os.path.join(cache, "work")
    shutil.rmtree(work, ignore_errors=True)
    os.makedirs(work)
    with open(os.path.join(cache, "plan.json"), "w", encoding="utf-8") as f:
        json.dump(plan, f, ensure_ascii=False, indent=1)
    wav = sound(track, plan, folder, work)
    say(f"Drawing {_stamp(plan['total'])} of video")
    t0 = time.time()
    files, total = frames(plan, work, lambda f: progress(0.22 + 0.75 * f), stopped, workers, want)
    say("Joining picture and sound")
    lst = os.path.join(work, "parts.txt")
    with open(lst, "w", encoding="utf-8") as f:
        f.writelines(f"file '{os.path.basename(p)}'\n" for p in files)
    esc = lambda s: re.sub(r"([=;#\\\n])", r"\\\1", str(s))
    meta = os.path.join(work, "meta.txt")
    notes = " ".join(plan["scenes"][-1].get("notes", []))
    with open(meta, "w", encoding="utf-8") as f:
        f.write(f";FFMETADATA1\ntitle={esc(script.meta['title'])}\nartist={esc(script.meta['author'])}\ncomment={esc(notes)}\n")
        for s in plan["scenes"]:
            f.write(f"[CHAPTER]\nTIMEBASE=1/1000\nSTART={int(s['start'] * 1000)}\nEND={int((s['start'] + s['dur']) * 1000)}\ntitle={esc(s['name'])}\n")
    out = os.path.abspath(out)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    tmp = out + ".part.mp4"
    run(["-v", "error", "-f", "concat", "-safe", "0", "-i", lst, "-i", wav, "-i", meta, "-map", "0:v", "-map", "1:a", "-map_metadata", "2", "-map_chapters", "2",
         "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", tmp])
    os.replace(tmp, out)
    base = os.path.splitext(out)[0]
    with open(base + ".srt", "w", encoding="utf-8") as f:
        k = 0
        for s in plan["scenes"]:
            for cp in s["captions"]:
                k += 1
                f.write(f"{k}\n{srt_time(s['start'] + cp['a'])} --> {srt_time(s['start'] + cp['b'])}\n{' '.join(cp['words'])}\n\n")
    with open(base + " - description.txt", "w", encoding="utf-8") as f:
        f.write(describe(plan))
    shutil.rmtree(work, ignore_errors=True)
    progress(1.0)
    say(f"Done in {_stamp(time.time() - t0)}: {os.path.basename(out)}")
    return plan
