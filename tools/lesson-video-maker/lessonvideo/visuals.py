"""The pictures. Each kind of visual draws itself at a moment t, and brings its steps in on their cues."""
import ast
import json
import math
import os
import random
import re
import subprocess
import xml.etree.ElementTree as ET

import numpy as np
import skia

from .draw import (ACCENTS, MathBox, Rich, TextBox, arrow_head, card, clamp, ease, ease_out, fade, fill, fit_rich, lerp, mix, rgba,
                   stroke, trim)


class SpecError(ValueError):
    """A problem in the script that its writer can fix."""


class Timing:
    """When each step of a visual starts, in seconds from the start of its scene."""

    def __init__(self, cues, dur):
        self.cues, self.dur = cues, dur

    def cue(self, k):
        if k <= 0:
            return 0.0
        return self.cues[min(k, len(self.cues)) - 1] if self.cues else 0.0


class Visual:
    steps = 0
    heading_size = 54

    def __init__(self, spec, area, theme, folder="."):
        self.spec, self.theme, self.folder = spec, theme, folder
        x, y, w, h = area
        self.head = None
        if spec.get("heading"):
            self.head = Rich(spec["heading"], self.heading_size, w, theme, font="title", accent="coral", leading=1.2, balance=True)
            self.hx, self.hy = x, y
            y += self.head.h + 40
            h -= self.head.h + 40
        self.x, self.y, self.w, self.h = x, y, w, h
        self.setup()

    def setup(self):
        pass

    def need(self, key, what):
        v = self.spec.get(key)
        if v in (None, "", [], {}):
            raise SpecError(f"A '{self.spec.get('type')}' visual needs '{key}': {what}.")
        return v

    def p(self, tm, t, k, dur=0.8, delay=0.0):
        return clamp((t - tm.cue(k) - delay) / dur)

    def draw(self, c, t, tm):
        if self.head:
            self.head.draw(c, self.hx, self.hy, clamp(t / 0.9))
        self.paint(c, t, tm)

    def paint(self, c, t, tm):
        raise NotImplementedError

    def colour(self, v, i=0):
        return self.theme[v if v else ACCENTS[i % len(ACCENTS)]]


# ---------------------------------------------------------------- words

class Title(Visual):
    def setup(self):
        w = min(self.w, 1500)
        self.t, _ = fit_rich(self.need("title", "the words to show"), 104, w, self.h * 0.62, self.theme, font="title", leading=1.16, balance=True)
        self.s = Rich(self.spec["subtitle"], 46, w, self.theme, color="muted") if self.spec.get("subtitle") else None
        self.k = Rich(self.spec["kicker"], 34, w, self.theme, font="bold", color="blue") if self.spec.get("kicker") else None

    def paint(self, c, t, tm):
        h = self.t.h + (self.s.h + 36 if self.s else 0) + (self.k.h + 30 if self.k else 0)
        y = self.y + (self.h - h) / 2
        bar = ease(clamp(t / 0.9))
        c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(self.x, y, 10, h * bar), 5, 5), fill(self.theme["coral"]))
        x = self.x + 52
        if self.k:
            self.k.draw(c, x, y, clamp((t - 0.15) / 0.7))
            y += self.k.h + 30
        self.t.draw(c, x, y, clamp((t - 0.25) / 1.2), rise=26)
        y += self.t.h + 36
        if self.s:
            self.s.draw(c, x, y, clamp((t - 0.9) / 1.0))


class Statement(Visual):
    """One or more big sentences, one per step. The newest is dark and the earlier ones step back."""

    def setup(self):
        lines = self.spec.get("lines") or [self.need("text", "the sentence to show")]
        self.steps = len(lines)
        size = 84
        while True:
            self.r = [Rich(s, size, min(self.w, 1560), self.theme, font="title", leading=1.24, balance=True) for s in lines]
            gap = size * 0.7
            tot = sum(r.h for r in self.r) + gap * (len(lines) - 1)
            if tot <= self.h or size < 30:
                break
            size *= 0.93
        self.gap, self.tot = gap, tot

    def paint(self, c, t, tm):
        y = self.y + (self.h - self.tot) / 2
        for i, r in enumerate(self.r):
            p = self.p(tm, t, i + 1, 1.0)
            back = ease(self.p(tm, t, i + 2, 0.6)) if i + 1 < len(self.r) else 0
            fade(c, 1 - 0.5 * back, skia.Rect.MakeXYWH(self.x - 40, y - 60, self.w + 80, r.h + 120), lambda: r.draw(c, self.x, y, p, rise=24))
            y += r.h + self.gap


class Points(Visual):
    def setup(self):
        items = self.need("items", "a list of short points")
        self.steps = len(items)
        size = 62
        while True:
            self.r = [Rich(s, size, self.w - 90, self.theme) for s in items]
            gap = size * 0.85
            tot = sum(r.h for r in self.r) + gap * (len(items) - 1)
            if tot <= self.h or size < 26:
                break
            size *= 0.94
        self.size, self.gap, self.tot = size, gap, tot

    def paint(self, c, t, tm):
        y = self.y + max(0, (self.h - self.tot) * (0.4 if self.head else 0.5))
        for i, r in enumerate(self.r):
            p = self.p(tm, t, i + 1, 0.9)
            if p > 0:
                q = ease_out(p * 1.6)
                cy = y + (r.lines and r.items[0][2] or 0) - self.size * 0.27
                n = TextBox(str(i + 1), self.size * 0.56, "bold", self.theme["card"])
                fade(c, q, skia.Rect.MakeXYWH(self.x - 10, cy - 50, 100, 100), lambda: (
                    c.drawCircle(self.x + 27, cy, self.size * 0.46 * (0.6 + 0.4 * q), fill(self.theme["blue"])),
                    n.draw(c, self.x + 27 - n.w / 2, cy + self.size * 0.2)))
                r.draw(c, self.x + 86, y, p)
            y += r.h + self.gap


class Number(Visual):
    """A big number that counts from one value to the next."""

    def setup(self):
        v = self.need("values", "a list such as [95, 17]")
        self.v = [float(x) for x in v]
        self.steps = len(v)
        self.labels = self.spec.get("labels") or []
        self.dec = int(self.spec.get("decimals", max((len(str(x).split(".")[1]) if "." in str(x) else 0) for x in v)))
        self.r = [Rich(s, 54, min(self.w, 1400), self.theme, align="center", color="muted") for s in self.labels]
        self.cols = self.spec.get("colors") or ["muted"] * (len(v) - 1) + ["coral"]

    def paint(self, c, t, tm):
        size = min(380, self.h * 0.55)
        if t < tm.cue(1):
            return
        val, col = self.v[0], self.theme[self.cols[0]]
        for k in range(1, len(self.v)):
            p = ease(self.p(tm, t, k + 1, 1.5))
            val, col = lerp(val, self.v[k], p), mix(col, self.theme[self.cols[min(k, len(self.cols) - 1)]], p)
        s = f"{self.spec.get('prefix', '')}{val:,.{self.dec}f}{self.spec.get('suffix', '')}"
        b = TextBox(s, size, "title", col)
        a = ease_out(self.p(tm, t, 1, 0.7))
        cx, by = self.x + self.w / 2, self.y + self.h * 0.56
        fade(c, a, skia.Rect.MakeXYWH(self.x, self.y - 50, self.w, self.h + 50), lambda: b.draw(c, cx - b.w / 2, by + (1 - a) * 40))
        for i, r in enumerate(self.r):
            out = ease(self.p(tm, t, i + 2, 0.4)) if i + 1 < len(self.r) else 0
            p = self.p(tm, t, i + 1, 0.9, 0.3)
            fade(c, 1 - out, skia.Rect.MakeXYWH(self.x, by + 20, self.w, 300), lambda: r.draw(c, cx - r.width / 2, by + 90, p))


# ---------------------------------------------------------------- maths

_RELS = re.compile(r"=|\\approx(?![a-z])|\\leq?(?![a-zA-Z])|\\geq?(?![a-zA-Z])|\\equiv(?![a-z])|<|>|\\Rightarrow(?![a-z])|\\to(?![a-z])")


def at_relation(s):
    """Where the first = or similar stands outside any brackets, or None."""
    for m in _RELS.finditer(s):
        h = s[:m.start()]
        if h.count("{") - h.count("\\{") == h.count("}") - h.count("\\}") and h.count("(") == h.count(")") and "\\begin" not in h:
            return m.start()
    return None


def big_fractions(s):
    """Sets fractions large, except inside other fractions, powers and roots."""
    out, stack = [], []
    for m in re.finditer(r"\\color\{[#\w]+\}\s*\{|\\frac(?![a-z])|\\[a-zA-Z]+|\\.|[{}]|[^\\{}]", s):
        t = m[0]
        if t.startswith("\\color"):
            stack.append(False)  # inside a colour is still the top level
        elif t == "{":
            stack.append(True)
        elif t == "}" and stack:
            stack.pop()
        elif t == "\\frac" and not any(stack):
            t = "\\dfrac"
        out.append(t)
    return "".join(out)


class Equation(Visual):
    """Lines of maths, written on one at a time and lined up at their = signs, with an optional remark under each."""

    def setup(self):
        lines = self.need("lines", "a list of LaTeX formulas")
        notes = self.spec.get("notes") or []
        self.steps = len(lines)
        size = float(self.spec.get("size", 84))
        cuts = [at_relation(s) for s in lines]
        line_up = len(lines) > 1 and self.spec.get("align", True) and sum(c is not None for c in cuts) > 1
        while True:
            self.m = []  # for each line: (left part or None, right part, width of the left part)
            for s, k in zip(lines, cuts):
                try:
                    if line_up and k:
                        parts = (MathBox(big_fractions(s[:k]), size, self.theme["ink"], self.theme), MathBox(big_fractions(s[k:]), size, self.theme["ink"], self.theme))
                    else:
                        parts = (None, MathBox(big_fractions(s), size, self.theme["ink"], self.theme))
                    self.m.append(parts)
                except Exception as e:
                    raise SpecError(f"This formula could not be read: {s}\n  ({str(e).strip().splitlines()[-1]})")
            g = size * 0.26
            lw = [(a.w + g if a else 0) for a, _ in self.m]
            if line_up:
                L = max(lw)
                R = max(b.w for (_, b), k in zip(self.m, cuts) if k is not None)
                free = [b.w for (_, b), k in zip(self.m, cuts) if k is None]
                width = max([L + R] + free)
                x0 = (self.w - (L + R)) / 2
                self.at = [x0 + L - v if k is not None else (self.w - b.w) / 2 for (_, b), v, k in zip(self.m, lw, cuts)]
            else:
                width = max(b.w for _, b in self.m)
                self.at = [(self.w - b.w) / 2 for _, b in self.m]
            self.lw = lw
            self.asc = [max(b.asc, a.asc if a else 0) for a, b in self.m]
            self.desc = [max(b.desc, a.desc if a else 0) for a, b in self.m]
            self.n = [Rich(notes[i], 38, self.w, self.theme, color="muted", align="center") if i < len(notes) and notes[i] else None for i in range(len(lines))]
            self.gap = size * (0.7 if len(lines) < 5 else 0.45)
            tot = sum(self.asc) + sum(self.desc) + sum(n.h + 22 for n in self.n if n) + self.gap * (len(lines) - 1)
            if (tot <= self.h and width <= self.w) or size < 24:
                break
            size *= 0.94
        self.tot, self.size = tot, size

    def paint(self, c, t, tm):
        y = self.y + max(0, (self.h - self.tot) / 2)
        for i, (l, r) in enumerate(self.m):
            w, h = self.lw[i] + r.w, self.asc[i] + self.desc[i]
            p = self.p(tm, t, i + 1, 0.5 + min(1.1, w / 900))
            if p > 0:
                x = self.x + self.at[i]
                if self.spec.get("box") and i == len(self.m) - 1:
                    q = ease(self.p(tm, t, i + 1, 0.7, 0.9))
                    card(c, skia.Rect.MakeLTRB(x - 40, y - 26, x + w + 44, y + h + 26), self.theme, q, border="coral", width=4)

                def both():
                    if l:
                        l.draw(c, x, y + self.asc[i])
                    r.draw(c, x + self.lw[i], y + self.asc[i])
                wipe(c, x - 10, y - 30, w + 20, h + 60, ease(p), both)
            y += h
            if self.n[i]:
                self.n[i].draw(c, self.x, y + 22, self.p(tm, t, i + 1, 0.9, 0.7))
                y += self.n[i].h + 22
            y += self.gap


def wipe(c, x, y, w, h, p, fn, soft=90):
    """Shows fn() from left to right behind a soft edge, as if it were being written."""
    if p >= 1:
        fn()
        return
    if p <= 0:
        return
    edge = x + (w + soft) * p
    c.saveLayer(skia.Rect.MakeXYWH(x, y, w, h))
    fn()
    sh = skia.GradientShader.MakeLinear([skia.Point(edge - soft, 0), skia.Point(edge, 0)], [0xFF000000, 0x00000000])
    c.drawRect(skia.Rect.MakeXYWH(x, y, w, h), skia.Paint(Shader=sh, BlendMode=skia.BlendMode.kDstIn))
    c.restore()


_FN = {k: getattr(np, k) for k in "sin cos tan exp sqrt abs floor ceil sinh cosh tanh sign".split()}
_FN.update(ln=np.log, log=np.log, log2=np.log2, log10=np.log10, asin=np.arcsin, acos=np.arccos, atan=np.arctan, min=np.minimum, max=np.maximum)
_OK = (ast.Expression, ast.BinOp, ast.UnaryOp, ast.Call, ast.Name, ast.Load, ast.Constant, ast.Add, ast.Sub, ast.Mult, ast.Div, ast.Pow,
       ast.USub, ast.UAdd, ast.Mod, ast.Compare, ast.Lt, ast.Gt, ast.LtE, ast.GtE, ast.IfExp)


def function(src, params=()):
    """Turns 'x^2 * sin(x)' into a function, allowing arithmetic and the usual functions and nothing else."""
    try:
        tree = ast.parse(str(src).replace("^", "**"), mode="eval")
    except SyntaxError:
        raise SpecError(f"This function could not be read: {src}")
    names = {"x", "pi", "e", *params}
    for n in ast.walk(tree):
        if not isinstance(n, _OK) or (isinstance(n, ast.Name) and n.id not in names and n.id not in _FN) or \
           (isinstance(n, ast.Constant) and not isinstance(n.value, (int, float))) or (isinstance(n, ast.Call) and not isinstance(n.func, ast.Name)):
            raise SpecError(f"A plot can use numbers, x, pi, e, + - * / ^ and {', '.join(sorted(_FN))}. It could not use: {src}")
    code = compile(tree, "<function>", "eval")

    def f(x, **kw):
        with np.errstate(all="ignore"):
            y = eval(code, {"__builtins__": {}}, {**_FN, "pi": math.pi, "e": math.e, "x": x, **kw})
        return np.broadcast_to(np.asarray(y, float), np.shape(x)).copy()
    return f


def nice_ticks(a, b, n=6):
    raw = (b - a) / max(1, n)
    mag = 10 ** math.floor(math.log10(raw))
    st = min((m * mag for m in (1, 2, 2.5, 5, 10)), key=lambda s: abs(s - raw))
    k = math.ceil(a / st - 1e-9)
    out = []
    while k * st <= b + 1e-9:
        out.append(round(k * st, 10) + 0.0)
        k += 1
    return out


def num(v):
    return f"{v:,.6g}".replace("-", "\u2212")


class Plot(Visual):
    """Axes, curves that draw themselves, shaded areas and marked points. Steps run: curves, areas, points."""

    def setup(self):
        s = self.spec
        self.xr = [float(v) for v in self.need("x", "the range, such as [0, 10]")]
        self.params = {k: [float(a) for a in v] for k, v in (s.get("params") or {}).items()}
        self.curves = [dict(d, fn=function(d["f"], self.params)) for d in s.get("curves") or []]
        self.areas = [dict(d, fn=function(d["f"], self.params)) for d in s.get("areas") or []]
        self.points = s.get("points") or []
        self.data = s.get("data") or []
        if not (self.curves or self.points or self.data):
            raise SpecError("A 'plot' visual needs 'curves', 'data' or 'points'.")
        xs = np.linspace(*self.xr, 600)
        if "y" in s:
            self.yr = [float(v) for v in s["y"]]
        else:
            ys = [d["fn"](xs, **{k: v[j] for k, v in self.params.items()}) for d in self.curves for j in (0, -1)]
            ys += [np.array([float(p["y"]) for p in self.points])] if self.points else []
            ys += [np.array([float(p[1]) for p in d["points"]]) for d in self.data]
            a = np.concatenate([y[np.isfinite(y)] for y in ys])
            lo, hi = min(0, np.percentile(a, 1)), np.percentile(a, 99)
            pad = (hi - lo or 1) * 0.1
            self.yr = [lo - (pad if lo < 0 else 0), hi + pad]
        self.steps = len(self.curves) + len(self.data) + len(self.areas) + len(self.points) + (1 if self.params else 0)
        self.px, self.py = self.x + 110, self.y + 30
        self.pw, self.ph = self.w - 150, self.h - 110

    def X(self, v):
        return self.px + (v - self.xr[0]) / (self.xr[1] - self.xr[0]) * self.pw

    def Y(self, v):
        return self.py + self.ph - (v - self.yr[0]) / (self.yr[1] - self.yr[0]) * self.ph

    def paint(self, c, t, tm):
        th = self.theme
        a = ease(clamp(t / 0.8))
        y0 = self.Y(clamp(0, *self.yr))
        x0 = self.X(clamp(0, *self.xr))
        for v in nice_ticks(*self.yr, 5):
            y = self.Y(v)
            c.drawLine(self.px, y, self.px + self.pw * a, y, stroke(th["line"], 2, a * 0.8))
            b = TextBox(num(v), 28, "sans", rgba(th["muted"], a))
            b.draw(c, self.px - 20 - b.w, y + 9)
        for v in nice_ticks(*self.xr, max(3, min(8, self.pw / 170))):
            b = TextBox(num(v), 28, "sans", rgba(th["muted"], a))
            b.draw(c, self.X(v) - b.w / 2, self.py + self.ph + 42)
        c.drawLine(self.px, y0, self.px + self.pw * a, y0, stroke(th["muted"], 3, a))
        c.drawLine(x0, self.py + self.ph, x0, self.py + self.ph * (1 - a), stroke(th["muted"], 3, a))
        if self.spec.get("xlabel"):
            b = Rich(self.spec["xlabel"], 32, self.pw, th, color="muted", align="right")
            b.draw(c, self.px, self.py + self.ph + 56, a)
        if self.spec.get("ylabel"):
            Rich(self.spec["ylabel"], 32, 700, th, color="muted").draw(c, self.px + 16, self.py - 26, a)
        nc, nd, na = len(self.curves), len(self.data), len(self.areas)
        kw = {}
        if self.params:
            q = ease(self.p(tm, t, self.steps, float(self.spec.get("seconds", 3))))
            kw = {k: lerp(v[0], v[-1], q) for k, v in self.params.items()}
        c.save()
        c.clipRect(skia.Rect.MakeXYWH(self.px - 3, self.py - 3, self.pw + 6, self.ph + 6), skia.ClipOp.kIntersect, True)
        for i, d in enumerate(self.areas):
            p = ease(self.p(tm, t, nc + nd + i + 1, 1.1))
            if p > 0:
                lo, hi = float(d.get("from", self.xr[0])), float(d.get("to", self.xr[1]))
                xs = np.linspace(lo, lerp(lo, hi, p), 200)
                ys = np.nan_to_num(d["fn"](xs, **kw))
                pts = [(self.X(x), self.Y(y)) for x, y in zip(xs, ys)]
                path = skia.Path()
                path.moveTo(pts[0][0], y0)
                for q in pts:
                    path.lineTo(*q)
                path.lineTo(pts[-1][0], y0)
                path.close()
                c.drawPath(path, fill(self.colour(d.get("color"), i + 1), 0.28))
        for i, d in enumerate(self.curves):
            p = ease(self.p(tm, t, i + 1, 1.6, 0.2 if i == 0 else 0))
            if p > 0:
                c.drawPath(trim(self.curve(d["fn"], kw), p), stroke(self.colour(d.get("color"), i), 6))
        for i, d in enumerate(self.data):
            p = ease(self.p(tm, t, nc + i + 1, 1.6))
            path = skia.Path()
            for j, (x, y) in enumerate(d["points"]):
                (path.lineTo if j else path.moveTo)(self.X(float(x)), self.Y(float(y)))
            c.drawPath(trim(path, p), stroke(self.colour(d.get("color"), nc + i), 6))
        c.restore()
        taken = []
        for i, d in enumerate(self.curves + self.data + self.areas):
            if not d.get("label"):
                continue
            q = self.p(tm, t, i + 1, 0.6, 1.0)
            r = Rich(d["label"], 36, 620, th, font="bold")
            lx, ly = self.place(d, i, r, taken)
            if q > 0:
                col = self.colour(d.get("color"), i if i < nc + nd else i - nc - nd + 1)
                e = ease_out(q)
                for b, bx, by, _ in r.items:
                    b.draw(c, lx + bx, ly + by + (1 - e) * 12, rgba(col, e))
        for i, d in enumerate(self.points):
            p = self.p(tm, t, nc + nd + na + i + 1, 0.6)
            if p <= 0:
                continue
            x, y, e = self.X(float(d["x"])), self.Y(float(d["y"])), ease_out(p)
            col = self.colour(d.get("color"), 1)
            if d.get("drop"):
                c.drawLine(x, y, x, lerp(y, y0, e), stroke(col, 3, 0.7, (10, 10)))
            c.drawCircle(x, y, 26 * e, fill(col, 0.2))
            c.drawCircle(x, y, 12 * e, fill(col))
            if d.get("label"):
                r = Rich(d["label"], 36, 560, th, font="bold", color=d.get("color") or "coral")
                lx, ly = self.beside(float(d["x"]), x, y, r, kw)
                r.draw(c, lx, ly, self.p(tm, t, nc + nd + na + i + 1, 0.6, 0.2))

    def beside(self, vx, x, y, r, kw):
        """The corner next to a point where its label crosses the curves least."""
        best = None
        for k, (lx, ly) in enumerate(((x + 30, y + 16), (x + 30, y - r.h - 16), (x - 30 - r.w, y - r.h - 16), (x - 30 - r.w, y + 16))):
            bad = 0.1 * k
            if lx < self.px + 6 or lx + r.w > self.px + self.pw or ly < self.py or ly + r.h > self.py + self.ph:
                bad += 30
            xs = np.linspace(lx - 8, lx + r.w + 8, 24)
            vs = self.xr[0] + (xs - self.px) / self.pw * (self.xr[1] - self.xr[0])
            for d in self.curves:
                ys = self.py + self.ph - (np.nan_to_num(d["fn"](vs, **kw)) - self.yr[0]) / (self.yr[1] - self.yr[0]) * self.ph
                bad += int(np.sum((ys > ly - 8) & (ys < ly + r.h + 8)))
            if best is None or bad < best[0]:
                best = (bad, lx, ly)
        return best[1], best[2]

    def curve(self, fn, kw):
        xs = np.linspace(*self.xr, 700)
        ys = fn(xs, **kw)
        path, pen = skia.Path(), False
        span = self.yr[1] - self.yr[0]
        last = None
        for x, y in zip(xs, ys):
            if not np.isfinite(y) or abs(y - self.yr[0]) > 50 * span or (last is not None and abs(y - last) > 3 * span):
                pen, last = False, None
                continue
            (path.lineTo if pen else path.moveTo)(self.X(x), self.Y(y))
            pen, last = True, y
        return path

    def place(self, d, i, r, taken):
        if d.get("at"):
            return self.X(float(d["at"][0])), self.Y(float(d["at"][1])) - r.h
        if "fn" in d:
            hi = float(d.get("to", self.xr[1]))
            lo = float(d.get("from", self.xr[0]))
            best = None
            for f in (0.86, 0.72, 0.58, 0.44, 0.3, 0.15):
                x = lerp(lo, hi, f)
                y = float(np.nan_to_num(d["fn"](np.array([x]), **{k: v[0] for k, v in self.params.items()}))[0])
                if not self.yr[0] <= y <= self.yr[1]:
                    continue
                px, py = self.X(x) - r.w / 2, self.Y(y) - r.h - 24
                px = clamp(px, self.px + 10, self.px + self.pw - r.w)
                py = max(py, self.py)
                clash = sum(abs(py - q[1]) < 46 and abs(px - q[0]) < (r.w + q[2]) / 2 + 20 for q in taken)
                if best is None or clash < best[0]:
                    best = (clash, px, py)
                if not clash:
                    break
            if best:
                taken.append((best[1], best[2], r.w))
                return best[1], best[2]
        px, py = self.px + 30, self.py + 20 + 50 * i
        taken.append((px, py, r.w))
        return px, py


class Grid(Visual):
    """What a 2 by 2 matrix does to the plane."""

    def setup(self):
        m = self.need("matrix", "two rows, such as [[2, 1], [1, 2]]")
        self.m = np.array(m, float)
        if self.m.shape != (2, 2):
            raise SpecError("A 'grid' visual needs a 2 by 2 matrix.")
        self.vec = self.spec.get("vectors") or []
        self.steps = 2
        self.u = self.h / float(self.spec.get("span", 8))

    def paint(self, c, t, tm):
        th = self.theme
        a = ease(self.p(tm, t, 1, 0.9))
        q = ease(self.p(tm, t, 2, float(self.spec.get("seconds", 2.5))))
        M = np.eye(2) + (self.m - np.eye(2)) * q
        cx, cy, u = self.x + self.w / 2, self.y + self.h / 2, self.u

        def P(x, y):
            v = M @ (x, y)
            return float(cx + v[0] * u), float(cy - v[1] * u)
        c.save()
        c.clipRect(skia.Rect.MakeXYWH(self.x, self.y, self.w, self.h))
        R = 14
        for i in range(-R, R + 1):
            if i:
                c.drawLine(cx + i * u, self.y, cx + i * u, self.y + self.h, stroke(th["line"], 1.5, 0.6 * a))
                c.drawLine(self.x, cy + i * u, self.x + self.w, cy + i * u, stroke(th["line"], 1.5, 0.6 * a))
        for i in range(-R, R + 1):
            w, al = (4, a) if i == 0 else (2.5, 0.45 * a)
            c.drawLine(*P(i, -R), *P(i, R), stroke(th["blue"], w, al))
            c.drawLine(*P(-R, i), *P(R, i), stroke(th["blue"], w, al))
        c.restore()
        for i, d in enumerate(self.vec):
            col = self.colour(d.get("color"), i + 1)
            x, y = P(*[float(v) * a for v in d["v"]])
            ang = math.atan2(y - cy, x - cx)
            c.drawLine(cx, cy, x - 18 * math.cos(ang), y - 18 * math.sin(ang), stroke(col, 8, a))
            arrow_head(c, x, y, ang, 34, col, a)
            if d.get("label"):
                r = Rich(d["label"], 42, 600, th, font="bold", color=d.get("color") or ACCENTS[(i + 1) % 6])
                card(c, skia.Rect.MakeXYWH(x + 20, y - r.h - 8, r.w + 24, r.h + 12), th, 0.85 * a, 12, "bg", "bg", 0)
                r.draw(c, x + 32, y - r.h - 2, a)


# ---------------------------------------------------------------- numbers and people

class Dots(Visual):
    """A crowd drawn one dot per person, recoloured and regrouped step by step."""

    def setup(self):
        s = self.spec
        g = self.need("groups", "a list such as - {name: ill, count: 10}")
        self.names = [str(d["name"]) for d in g]
        self.counts = [int(d["count"]) for d in g]
        n = sum(self.counts)
        if not 1 <= n <= 2000:
            raise SpecError("A 'dots' visual can show from 1 to 2000 dots.")
        self.n = n
        who = np.repeat(np.arange(len(g)), self.counts)
        rng = random.Random(7)
        order = list(range(n))
        if s.get("shuffle", True):
            rng.shuffle(order)
        self.who = who
        self.rand = np.array([rng.random() for _ in range(n)])
        st = self.need("changes", "a list of steps, each with 'color' or 'keep'")
        self.steps = len(st)
        foot = 120
        W, H = self.w, self.h - foot
        cols = max(1, int(math.ceil(math.sqrt(n * W / H))))
        rows = math.ceil(n / cols)
        pitch = min(W / cols, H / rows)
        ox = self.x + (W - pitch * (cols - 1)) / 2
        oy = self.y + (H - pitch * (rows - 1)) / 2
        home = np.zeros((n, 2))
        for slot, i in enumerate(order):
            home[i] = ox + (slot % cols) * pitch, oy + (slot // cols) * pitch
        r0 = pitch * 0.36
        neutral = self.theme["neutral"]
        state = dict(pos=home, col=[neutral] * n, al=np.ones(n), r=r0, labels=[], legend=[])
        self.states = [state]
        cur = {nm: neutral for nm in self.names}
        for d in st:
            state = dict(state, labels=[], legend=[])
            for nm, col in (d.get("color") or {}).items():
                if nm not in cur:
                    raise SpecError(f"The dots have no group called '{nm}'. The groups are: {', '.join(self.names)}.")
                cur[nm] = self.theme[col]
            state["col"] = [cur[self.names[w]] for w in who]
            for lg in d.get("legend") or []:
                state["legend"].append((self.theme[lg["color"]], lg["text"]))
            if d.get("keep"):
                sets = [k if isinstance(k, dict) else {"groups": [k], "label": k} for k in d["keep"]]
                sets = [dict(k, groups=[k["groups"]] if isinstance(k["groups"], str) else k["groups"]) for k in sets]
                pos, al = state["pos"].copy(), np.zeros(n)
                mem = []
                for k in sets:
                    for nm in k["groups"]:
                        if nm not in self.names:
                            raise SpecError(f"The dots have no group called '{nm}'. The groups are: {', '.join(self.names)}.")
                    mem.append([i for i in range(n) if self.names[who[i]] in k["groups"]])
                big = max(len(m) for m in mem)
                cw = W / len(sets)
                side = math.ceil(math.sqrt(big * 1.25))
                pt = min(pitch * 2.2, cw * 0.8 / side, (H - 60) / math.ceil(big / side))
                for j, (k, m) in enumerate(zip(sets, mem)):
                    sd = max(1, math.ceil(math.sqrt(len(m) * 1.25)))
                    rw = math.ceil(len(m) / sd)
                    bx = self.x + cw * (j + 0.5) - pt * (sd - 1) / 2
                    by = self.y + (H - pt * (rw - 1)) / 2
                    for q, i in enumerate(m):
                        pos[i] = bx + (q % sd) * pt, by + (q // sd) * pt
                        al[i] = 1
                    lab = k.get("label") or " and ".join(k["groups"])
                    state["labels"].append((self.x + cw * (j + 0.5), cw - 40, f"**{len(m)}** {lab}" if k.get("count", True) else lab))
                state.update(pos=pos, al=al, r=pt * 0.36)
            self.states.append(state)

    def paint(self, c, t, tm):
        k = 0
        while k < self.steps and t >= tm.cue(k + 1):
            k += 1
        a, b = self.states[max(0, k - 1)], self.states[k]
        el = t - tm.cue(k) if k else 99
        q = np.clip((el - self.rand * 0.7) / 1.3, 0, 1)
        q = q * q * q * (q * (6 * q - 15) + 10)
        if k == 0:
            q = np.ones(self.n)
        pos = a["pos"] + (b["pos"] - a["pos"]) * q[:, None]
        al = a["al"] + (b["al"] - a["al"]) * q
        r = a["r"] + (b["r"] - a["r"]) * q
        birth = np.clip((t - self.rand * 0.6) / 0.5, 0, 1)
        r = r * birth * (2 - birth)
        paint = skia.Paint(AntiAlias=True)
        for i in range(self.n):
            if al[i] < 0.01 or r[i] <= 0:
                continue
            ca, cb = a["col"][i], b["col"][i]
            paint.setColor(rgba(ca if ca == cb else mix(ca, cb, float(q[i])), float(al[i])))
            c.drawCircle(float(pos[i, 0]), float(pos[i, 1]), float(r[i]), paint)
        yb = self.y + self.h - 92
        for st, pr in ((a, 1 - clamp(el / 0.4)), (b, clamp((el - 0.9) / 0.8))):
            if st is a and a is b or pr <= 0:
                continue
            for cx, w, text in st["labels"]:
                rr = Rich(text, 50, w, self.theme, align="center")
                rr.draw(c, cx - w / 2, yb, pr, stagger=False)
            if st["legend"]:
                items = [(col, Rich(tx, 42, 900, self.theme)) for col, tx in st["legend"]]
                tw = sum(r.w + 50 for _, r in items) + 70 * (len(items) - 1)
                x = self.x + (self.w - tw) / 2
                for col, rr in items:
                    c.drawCircle(x + 14, yb + 26, 14, fill(col, ease_out(pr)))
                    rr.draw(c, x + 50, yb, pr, stagger=False)
                    x += rr.w + 120


class Bars(Visual):
    def setup(self):
        b = self.need("bars", "a list such as - {label: Healthy, value: 495}")
        self.b, self.steps = b, len(b)
        self.max = float(self.spec.get("max", max(float(d["value"]) for d in b)))
        self.lab = [Rich(d["label"], 42, self.w * 0.3, self.theme, align="right") for d in b]
        self.lw = max(r.w for r in self.lab) + 30

    def paint(self, c, t, tm):
        n = len(self.b)
        row = min(150, self.h / n)
        y = self.y + (self.h - row * n) / 2
        room = self.w - self.lw - 260
        for i, d in enumerate(self.b):
            p = ease(self.p(tm, t, i + 1, 1.2))
            col = self.colour(d.get("color"), i)
            v = float(d["value"])
            cy = y + row * (i + 0.5)
            r = self.lab[i]
            r.draw(c, self.x + self.lw - 30 - r.width, cy - r.h / 2, self.p(tm, t, i + 1, 0.6))
            w = room * v / self.max * p
            if p > 0:
                c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(self.x + self.lw, cy - row * 0.3, max(4, w), row * 0.6), 10, 10), fill(col))
                dec = len(str(d["value"]).split(".")[1]) if "." in str(d["value"]) else 0
                b = TextBox(f"{self.spec.get('prefix', '')}{v * p:,.{dec}f}{self.spec.get('unit', '')}", 46, "bold", rgba(self.theme["ink"], clamp(p * 3)))
                b.draw(c, self.x + self.lw + w + 24, cy + 16)


class Table(Visual):
    def setup(self):
        rows = self.need("rows", "a list of rows")
        self.headr = self.spec.get("head")
        allr = ([self.headr] if self.headr else []) + rows
        n = max(len(r) for r in allr)
        self.steps = len(rows)
        size = 44
        while True:
            cells = [[Rich(str(v), size, self.w / n - 50, self.theme, font="bold" if self.headr and i == 0 else "sans",
                           color="blue" if self.headr and i == 0 else "ink") for v in r] for i, r in enumerate(allr)]
            hs = [max(x.h for x in r) + size * 0.95 for r in cells]
            if sum(hs) <= self.h or size < 22:
                break
            size *= 0.94
        need = [max((r[j].w for r in cells if j < len(r)), default=0) + 60 for j in range(n)]
        k = self.w / sum(need) if sum(need) > self.w else min(1.5, self.w / sum(need))
        self.cw = [v * k for v in need]
        self.cells, self.hs = cells, hs

    def paint(self, c, t, tm):
        W = sum(self.cw)
        x0, y = self.x + (self.w - W) / 2, self.y + max(0, (self.h - sum(self.hs)) / 2)
        for i, r in enumerate(self.cells):
            k = i if self.headr else i + 1
            p = self.p(tm, t, k, 0.8, 0.2 if k == 0 else 0)
            h, x = self.hs[i], x0
            if p > 0:
                if self.headr and i == 0:
                    c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x0, y, W, h), 12, 12), fill(self.theme["bg2"], ease(p)))
                else:
                    c.drawLine(x0, y + h, x0 + W * ease(p), y + h, stroke(self.theme["line"], 2))
                for j, rr in enumerate(r):
                    rr.draw(c, x + 30, y + (h - rr.h) / 2, p, stagger=False)
                    x += self.cw[j]
            y += h


# ---------------------------------------------------------------- diagrams

class Diagram(Visual):
    """Boxes or circles joined by lines. x and y run from 0 to 1 across the picture."""

    def setup(self):
        nodes = self.need("nodes", "a list such as - {id: a, text: Start, x: 0.1, y: 0.5}")
        self.nodes = {}
        auto = 1
        for i, d in enumerate(nodes):
            nid = str(d.get("id", d.get("text", i)))
            size = float(d.get("size", 40))
            r = Rich(d.get("text", nid), size, float(d.get("width", 0.22)) * self.w, self.theme, align="center", color="ink", font="bold")
            r2 = Rich(d.get("text", nid), size, r.w + 4, self.theme, align="center", color="ink", font="bold")
            st = d.get("step", auto if self.spec.get("one_by_one", True) else 1)
            auto += 1
            x = self.x + float(d.get("x", (i + 0.5) / len(nodes))) * self.w
            y = self.y + float(d.get("y", 0.5)) * self.h
            shape = d.get("shape", "box")
            rad = math.hypot(r2.w, r2.h) / 2 + 16
            hw, hh = (rad, rad) if shape == "circle" else (r2.w / 2 + 34, r2.h / 2 + 24)
            self.nodes[nid] = dict(r=r2, x=x, y=y, hw=hw, hh=hh, shape=shape, step=int(st), col=d.get("color"))
        self.edges = []
        for d in self.spec.get("edges") or []:
            a, b = str(d["from"]), str(d["to"])
            for k in (a, b):
                if k not in self.nodes:
                    raise SpecError(f"An edge points to '{k}', but no node has that id. The ids are: {', '.join(self.nodes)}.")
            st = int(d.get("step", max(self.nodes[a]["step"], self.nodes[b]["step"])))
            self.edges.append(dict(d, a=a, b=b, step=st))
        self.steps = max([n["step"] for n in self.nodes.values()] + [e["step"] for e in self.edges])

    def edge_point(self, n, ang, gap=8):
        ca, sa = math.cos(ang), math.sin(ang)
        if n["shape"] == "circle":
            k = n["hw"]
        elif n["shape"] == "none":
            k = min(abs(n["hw"] / ca) if ca else 1e9, abs(n["hh"] / sa) if sa else 1e9)
        else:
            k = min(abs(n["hw"] / ca) if ca else 1e9, abs(n["hh"] / sa) if sa else 1e9)
        return n["x"] + ca * (k + gap), n["y"] + sa * (k + gap)

    def paint(self, c, t, tm):
        th = self.theme
        for e in self.edges:
            p = ease(self.p(tm, t, e["step"], 0.8))
            if p <= 0:
                continue
            a, b = self.nodes[e["a"]], self.nodes[e["b"]]
            ang = math.atan2(b["y"] - a["y"], b["x"] - a["x"])
            x1, y1 = self.edge_point(a, ang)
            x2, y2 = self.edge_point(b, ang + math.pi)
            col = th[e["color"]] if e.get("color") else th["muted"]
            ex, ey = lerp(x1, x2, p), lerp(y1, y2, p)
            c.drawLine(x1, y1, ex, ey, stroke(col, 4, 1, (12, 12) if e.get("dashed") else None))
            if e.get("arrow", True):
                arrow_head(c, ex, ey, ang, 24, col, clamp(p * 4))
            if e.get("label"):
                r = Rich(e["label"], 34, 420, th, font="bold", color=e.get("color") or "muted")
                mx, my = (x1 + x2) / 2, (y1 + y2) / 2
                q = self.p(tm, t, e["step"], 0.6, 0.4)
                c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(mx - r.w / 2 - 12, my - r.h / 2 - 6, r.w + 24, r.h + 12), 10, 10), fill(th["bg"], ease(q)))
                r.draw(c, mx - r.w / 2, my - r.h / 2, q, stagger=False)
        for n in self.nodes.values():
            p = self.p(tm, t, n["step"], 0.7)
            if p <= 0:
                continue
            e = ease_out(p)
            rect = skia.Rect.MakeXYWH(n["x"] - n["hw"], n["y"] - n["hh"], n["hw"] * 2, n["hh"] * 2)

            def body():
                col = th[n["col"]] if n["col"] else th["blue"]
                if n["shape"] == "circle":
                    c.drawCircle(n["x"], n["y"], n["hw"], fill(mix(th["bg"], col, 0.12)))
                    c.drawCircle(n["x"], n["y"], n["hw"], stroke(col, 4))
                elif n["shape"] != "none":
                    rr = skia.RRect.MakeRectXY(rect, 18, 18)
                    c.drawRRect(rr, fill(mix(th["bg"], col, 0.1)))
                    c.drawRRect(rr, stroke(col, 4))
                n["r"].draw(c, n["x"] - n["r"].width / 2, n["y"] - n["r"].h / 2)
            c.save()
            k = 0.85 + 0.15 * e
            c.translate(n["x"], n["y"])
            c.scale(k, k)
            c.translate(-n["x"], -n["y"])
            fade(c, e, rect.makeOutset(20, 20), body)
            c.restore()


class Tree(Diagram):
    """A probability tree. Step 1 shows the first branches, step 2 the second, step 3 the results at the ends."""

    def setup(self):
        br = self.need("branches", "a list such as - {text: Ill, p: 0.01, then: [...]}")
        nodes = [dict(id="root", text=self.spec.get("root", "Start"), x=0.07, y=0.5, step=1, shape="box")]
        edges, leaf, res = [], 0, []
        tot = sum(max(1, len(b.get("then") or [])) for b in br)
        for i, b in enumerate(br):
            kids = b.get("then") or []
            k = max(1, len(kids))
            nodes.append(dict(id=f"b{i}", text=b["text"], x=0.36, y=(leaf + k / 2) / tot, step=1, color=b.get("color")))
            edges.append({"from": "root", "to": f"b{i}", "label": str(b.get("p", "")), "color": b.get("color"), "arrow": False})
            for j, d in enumerate(kids):
                y = (leaf + j + 0.5) / tot
                nodes.append(dict(id=f"b{i}k{j}", text=d["text"], x=0.68, y=y, step=2, color=d.get("color") or b.get("color")))
                edges.append({"from": f"b{i}", "to": f"b{i}k{j}", "label": str(d.get("p", "")), "color": d.get("color") or b.get("color"), "arrow": False})
                if d.get("result") is not None:
                    nodes.append(dict(id=f"r{i}{j}", text=str(d["result"]), x=0.92, y=y, step=3, shape="none", size=46))
            leaf += k
        self.spec = dict(self.spec, nodes=nodes, edges=edges)
        super().setup()


# ---------------------------------------------------------------- figures from a lesson

def _style(e, inh):
    st = dict(inh)
    for k in ("fill", "stroke", "stroke-width", "font-size", "font-weight", "font-style", "font-family", "text-anchor", "stroke-dasharray",
              "marker-end", "marker-start", "letter-spacing"):
        if e.get(k) is not None:
            st[k] = e.get(k)
    st["o"] = inh.get("o", 1.0) * float(e.get("opacity", 1))
    st["fo"] = float(e.get("fill-opacity", inh.get("fo", 1)))
    st["so"] = float(e.get("stroke-opacity", inh.get("so", 1)))
    return st


def _n(v, d=0.0):
    m = re.match(r"\s*(-?[\d.]+(?:e-?\d+)?)", str(v)) if v is not None else None
    return float(m[1]) if m else d


class _Pen:
    """Lets fontTools read an SVG path into a Skia path."""

    def __init__(self):
        self.path, self.last = skia.Path(), (0, 0)

    def moveTo(self, p):
        self.path.moveTo(*map(float, p))

    def lineTo(self, p):
        self.path.lineTo(*map(float, p))

    def curveTo(self, a, b, p):
        self.path.cubicTo(*map(float, (*a, *b, *p)))

    def qCurveTo(self, a, p):
        self.path.quadTo(*map(float, (*a, *p)))

    def closePath(self):
        self.path.close()

    def endPath(self):
        pass

    def arcTo(self, rx, ry, rot, large, sweep, p):
        self.path.arcTo(rx, ry, rot, skia.Path.ArcSize.kLarge_ArcSize if large else skia.Path.ArcSize.kSmall_ArcSize,
                        skia.PathDirection.kCW if sweep else skia.PathDirection.kCCW, *map(float, p))


_NAMES = {"white": "#ffffff", "black": "#000000", "red": "#d93025", "green": "#15803d", "blue": "#2a3bd1", "gray": "#808080", "grey": "#808080", "orange": "#e08a00", "gold": "#b7791f", "none": None}


class Figure(Visual):
    """A hand-made SVG figure, the kind Polymath lessons use, drawn on piece by piece."""

    def setup(self):
        svg = self.spec.get("svg")
        if self.spec.get("file"):
            f = os.path.join(self.folder, str(self.spec["file"]))
            if not os.path.exists(f):
                raise SpecError(f"The file '{self.spec['file']}' was not found next to the script.")
            with open(f, encoding="utf-8") as h:
                svg = h.read()
        if not svg:
            raise SpecError("A 'figure' visual needs 'file', the name of an SVG file next to the script, or 'svg', the SVG itself.")
        try:
            root = ET.fromstring(re.sub(r"<(?=[^a-zA-Z/!?])", "&lt;", svg.strip()))
        except ET.ParseError as e:
            raise SpecError(f"The figure is not well-formed SVG: {e}")
        vb = [float(v) for v in (root.get("viewBox") or f"0 0 {_n(root.get('width'), 560)} {_n(root.get('height'), 300)}").replace(",", " ").split()]
        cap = self.spec.get("caption")
        self.cap = Rich(cap, 36, self.w * 0.9, self.theme, color="muted", align="center") if cap else None
        room = self.h - (self.cap.h + 34 if self.cap else 0)
        self.k = min(self.w / vb[2], room / vb[3])
        self.ox = self.x + (self.w - vb[2] * self.k) / 2 - vb[0] * self.k
        self.oy = self.y + (room - vb[3] * self.k) / 2 - vb[1] * self.k
        self.room, self.vb = room, vb
        self.items, self.markers, self.clips, self.back = [], {}, {}, None
        for e in root.iter():
            tag = e.tag.split("}")[-1]
            if tag == "marker":
                self.markers[e.get("id")] = e
            elif tag == "clipPath":
                p = skia.Path()
                for ch in e:
                    q = self.shape(ch)
                    if q:
                        p.addPath(q)
                self.clips[e.get("id")] = p
        self.walk(root, {"fill": "#000000", "font-size": "16"}, skia.Matrix())
        self.steps = int(self.spec.get("steps", 0))

    def shape(self, e):
        t, g = e.tag.split("}")[-1], e.get
        p = skia.Path()
        if t == "rect":
            r = skia.Rect.MakeXYWH(_n(g("x")), _n(g("y")), _n(g("width")), _n(g("height")))
            rx = _n(g("rx"), _n(g("ry")))
            p.addRoundRect(r, rx, rx) if rx else p.addRect(r)
        elif t == "circle":
            p.addCircle(_n(g("cx")), _n(g("cy")), _n(g("r")))
        elif t == "ellipse":
            p.addOval(skia.Rect.MakeLTRB(_n(g("cx")) - _n(g("rx")), _n(g("cy")) - _n(g("ry")), _n(g("cx")) + _n(g("rx")), _n(g("cy")) + _n(g("ry"))))
        elif t == "line":
            p.moveTo(_n(g("x1")), _n(g("y1")))
            p.lineTo(_n(g("x2")), _n(g("y2")))
        elif t in ("polyline", "polygon"):
            v = [float(x) for x in re.findall(r"-?[\d.]+(?:e-?\d+)?", g("points", ""))]
            for i in range(0, len(v) - 1, 2):
                (p.lineTo if i else p.moveTo)(v[i], v[i + 1])
            if t == "polygon":
                p.close()
        elif t == "path":
            from fontTools.svgLib.path import parse_path
            pen = _Pen()
            parse_path(g("d", ""), pen)
            p = pen.path
        else:
            return None
        return p

    def matrix(self, tr, m):
        for name, args in re.findall(r"(\w+)\(([^)]*)\)", tr or ""):
            v = [float(x) for x in re.findall(r"-?[\d.]+", args)]
            q = skia.Matrix()
            if name == "translate":
                q.setTranslate(v[0], v[1] if len(v) > 1 else 0)
            elif name == "rotate":
                q.setRotate(v[0], *(v[1:3] if len(v) > 2 else (0, 0)))
            elif name == "scale":
                q.setScale(v[0], v[-1])
            m = skia.Matrix.Concat(m, q)
        return m

    def walk(self, e, inh, m):
        for ch in e:
            tag = ch.tag.split("}")[-1] if isinstance(ch.tag, str) else ""
            if tag in ("defs", "marker", "clipPath", "title", "desc", "style", ""):
                continue
            st, mm = _style(ch, inh), self.matrix(ch.get("transform"), m)
            if tag == "g":
                self.walk(ch, st, mm)
            elif tag == "text":
                runs, f = [], _n(st["font-size"], 16)
                if ch.text and ch.text.strip():
                    runs.append((ch.text, st, 0))
                for sp in ch:
                    s2 = _style(sp, st)
                    bs = sp.get("baseline-shift")
                    dy = {"sub": 0.22 * f, "super": -0.35 * f}.get(bs, _n(sp.get("dy")))
                    if sp.text:
                        runs.append((sp.text, s2, dy))
                    if sp.tail and sp.tail.strip():
                        runs.append((sp.tail, st, 0))
                if runs:
                    self.items.append(("text", (_n(ch.get("x")), _n(ch.get("y")), runs), st, mm, None))
            else:
                p = self.shape(ch)
                if p is None:
                    continue
                b = p.getBounds()
                if tag == "rect" and b.width() >= self.vb[2] * 0.98 and b.height() >= self.vb[3] * 0.98:
                    self.back = st.get("fill")  # the figure's own background becomes a card
                    continue
                cl = re.search(r"#([\w-]+)", ch.get("clip-path") or "")
                self.items.append((tag, p, st, mm, self.clips.get(cl[1]) if cl else None))

    def paintc(self, v):
        if not v or v in ("none", "transparent"):
            return None
        v = _NAMES.get(v, v)
        if v is None or v.startswith("url"):
            return None
        if v.startswith("rgb"):
            v = "#%02x%02x%02x" % tuple(int(float(x)) for x in re.findall(r"[\d.]+", v)[:3])
        if v == "currentColor" or not v.startswith("#"):
            v = "#1b2160"
        return rgba(v)

    def paint(self, c, t, tm):
        n = len(self.items)
        end = min(max(2.5, tm.dur * 0.62), 14)
        e = ease(clamp(t / 0.7))
        r = skia.Rect.MakeXYWH(self.ox + self.vb[0] * self.k, self.oy + self.vb[1] * self.k, self.vb[2] * self.k, self.vb[3] * self.k)
        rr = skia.RRect.MakeRectXY(r, 20, 20)
        c.drawRRect(rr, fill("#f7f8fe", e))
        c.drawRRect(rr, stroke(self.theme["line"], 2, e))
        c.save()
        c.clipRRect(rr, skia.ClipOp.kIntersect, True)
        c.translate(self.ox, self.oy)
        c.scale(self.k, self.k)
        for i, (tag, g, st, m, clip) in enumerate(self.items):
            p = clamp((t - 0.35 - (end - 1.2) * i / max(1, n - 1)) / 0.85)
            if p <= 0:
                continue
            c.save()
            c.concat(m)
            if clip:
                c.clipPath(clip, skia.ClipOp.kIntersect, True)
            (self.text if tag == "text" else self.piece)(c, g, st, ease(p), tag)
            c.restore()
        c.restore()
        if self.cap:
            self.cap.draw(c, self.x + self.w * 0.05, self.y + self.room + 34, clamp((t - 0.8) / 1.2))

    def text(self, c, g, st, p, _):
        x, y, runs = g
        bx, w = [], 0
        for s, s2, dy in runs:
            f = _n(s2.get("font-size"), 16)
            font = "mono" if "mono" in s2.get("font-family", "") else "bold" if s2.get("font-weight") in ("bold", "600", "700", "800") else "sans"
            col = self.paintc(s2.get("fill")) or 0xFF1B2160
            b = TextBox(re.sub(r"\s+", " ", s), round(f * 20, 2), font, rgba(col, p * st["o"]))  # large, then scaled, so that hinting stays smooth
            bx.append((b, w, dy, s2.get("font-style") == "italic"))
            w += b.w / 20
        x -= {"middle": w / 2, "end": w}.get(st.get("text-anchor"), 0)
        for b, dx, dy, it in bx:
            c.save()
            c.translate(x + dx, y + dy + (1 - p) * 3)
            if it:
                c.skew(-0.18, 0)
            c.scale(0.05, 0.05)
            b.draw(c, 0, 0)
            c.restore()

    def piece(self, c, path, st, p, tag):
        fc, sc = self.paintc(st.get("fill")), self.paintc(st.get("stroke"))
        if fc and tag != "line":
            c.drawPath(path, fill(fc, p * st["o"] * st["fo"]))
        if sc:
            dash = [float(v) for v in re.findall(r"[\d.]+", st.get("stroke-dasharray", ""))]
            if len(dash) % 2:
                dash *= 2
            pt = stroke(sc, _n(st.get("stroke-width"), 1), st["o"] * st["so"], dash or None)
            part = trim(path, p)
            c.drawPath(part, pt)
            for key, at in (("marker-end", 1), ("marker-start", 0)):
                mk = re.search(r"#([\w-]+)", st.get(key) or "")
                if mk and mk[1] in self.markers:
                    self.marker(c, part if at else path, at, self.markers[mk[1]], _n(st.get("stroke-width"), 1), p * st["o"])

    def marker(self, c, path, at, mk, sw, a):
        pm = skia.PathMeasure(path, False)
        L = pm.getLength()
        if L <= 0:
            return
        r = pm.getPosTan(L if at else 0)
        try:
            pos, tan = (r[0], r[1]) if len(r) == 2 else (r[1], r[2])
        except TypeError:
            return
        vb = [float(v) for v in (mk.get("viewBox") or f"0 0 {_n(mk.get('markerWidth'), 3)} {_n(mk.get('markerHeight'), 3)}").split()]
        k = _n(mk.get("markerWidth"), 3) / (vb[2] or 1) * (1 if mk.get("markerUnits") == "userSpaceOnUse" else sw)
        ang = math.degrees(math.atan2(tan.y(), tan.x()))
        if not at and mk.get("orient") == "auto-start-reverse":
            ang += 180
        c.save()
        c.translate(pos.x(), pos.y())
        c.rotate(ang)
        c.scale(k, k)
        c.translate(-_n(mk.get("refX")), -_n(mk.get("refY")))
        for ch in mk:
            p = self.shape(ch)
            if p:
                f = self.paintc(ch.get("fill", "#000000"))
                if f:
                    c.drawPath(p, fill(f, a))
                if self.paintc(ch.get("stroke")):
                    c.drawPath(p, stroke(self.paintc(ch.get("stroke")), _n(ch.get("stroke-width"), 1), a))
        c.restore()


# ---------------------------------------------------------------- code, pictures, clips

class Code(Visual):
    def setup(self):
        code = str(self.need("code", "the program text")).rstrip("\n").expandtabs(4)
        self.rows = code.split("\n")
        self.hl = self.spec.get("highlight") or []
        self.steps = max(1, len(self.hl)) + (1 if self.spec.get("output") else 0)
        self.out = str(self.spec["output"]).rstrip("\n").split("\n") if self.spec.get("output") else []
        n = len(self.rows) + (len(self.out) + 1.6 if self.out else 0)
        wide = max(len(r) for r in self.rows + self.out)
        self.size = min(44, (self.h - 90) / (n * 1.5), (self.w - 160) / (wide * 0.6))
        self.lh = self.size * 1.5
        self.toks = self.colours(code)

    def colours(self, code):
        kw = set("def return if else elif for while in import from as class and or not is None True False with lambda yield break continue try except "
                 "int float char void struct const static include define select where join on group by order having insert into values".split())
        out, tri = [], False
        for r in code.split("\n"):
            row = []
            for m in re.finditer(r"(#.*|//.*|--\s.*)|(\"[^\"]*\"|'[^']*')|(\b\d+\.?\d*\b)|([A-Za-z_]\w*)|(\s+)|(.)", r):
                col = "muted" if m[1] else "green" if m[2] else "gold" if m[3] else "blue" if m[4] and (m[4] in kw or m[4].lower() in kw) else \
                    "violet" if m[4] and r[m.end():m.end() + 1] == "(" else "ink"
                row.append((m[0], m.start(), col))
            out.append(row)
        return out

    def paint(self, c, t, tm):
        th, cw = self.theme, self.size * 0.6
        H = (len(self.rows) + (len(self.out) + 1.6 if self.out else 0)) * self.lh + 80
        W = max(max(len(r) for r in self.rows + self.out) * cw + 150, self.w * 0.5)
        x, y = self.x + (self.w - W) / 2, self.y + max(0, (self.h - H) / 2)
        card(c, skia.Rect.MakeXYWH(x, y, W, H), th, ease(clamp(t / 0.6)))
        k = sum(1 for i in range(len(self.hl)) if t >= tm.cue(i + 1))
        cur = self.hl[k - 1] if k else None
        cur = [cur] if isinstance(cur, int) else cur
        q = ease(self.p(tm, t, k, 0.5)) if k else 0
        done = bool(self.out) and t >= tm.cue(self.steps)
        for i, row in enumerate(self.toks):
            p = ease_out(clamp((t - 0.25 - i * 0.07) / 0.5))
            if p <= 0:
                continue
            on = cur is None or i + 1 in cur or done
            by = y + 40 + self.lh * (i + 0.72)
            if cur and i + 1 in cur and not done:
                c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x + 14, y + 40 + self.lh * i, W - 28, self.lh), 8, 8), fill(th["coral"], 0.14 * q))
            a = p * (1 if on else 1 - 0.6 * q)
            TextBox(str(i + 1), self.size * 0.8, "mono", rgba(th["neutral"], p)).draw(c, x + 34, by)
            for s, col, cc in row:
                if not s.isspace():
                    TextBox(s, self.size, "mono", rgba(th[cc], a)).draw(c, x + 100 + col * cw, by)
        if done:
            p = self.p(tm, t, self.steps, 0.6)
            oy = y + 40 + self.lh * (len(self.rows) + 0.5)
            c.drawLine(x + 30, oy, x + 30 + (W - 60) * ease(p), oy, stroke(th["line"], 2))
            for j, s in enumerate(self.out):
                TextBox(s, self.size, "mono", rgba(th["green"], ease_out(p))).draw(c, x + 100, oy + self.lh * (j + 1.15))


SOURCES = ("mine", "open", "ai")


class _Media(Visual):
    def source(self):
        s = str(self.spec.get("source", "")).lower()
        if s not in SOURCES:
            raise SpecError(f"Say where '{self.spec.get('file')}' comes from with source: mine (you made it), source: open (openly licensed or public domain, "
                            "with a credit), or source: ai (made with AI, which the video will say).")
        if s == "open" and not self.spec.get("credit"):
            raise SpecError(f"'{self.spec.get('file')}' is openly licensed, so give the maker and the licence in 'credit'.")
        return s

    def find(self):
        f = os.path.join(self.folder, str(self.need("file", "the file name")))
        if not os.path.exists(f):
            raise SpecError(f"The file '{self.spec['file']}' was not found next to the script.")
        return f

    def foot(self, c, r, t):
        bits = [self.spec["credit"]] if self.spec.get("credit") else []
        if self.src == "ai":
            bits.insert(0, "Made with AI")
        if bits:
            b = Rich(" · ".join(bits), 30, r.width() - 40, self.theme, color="muted")
            b.draw(c, r.left() + 4, r.bottom() + 12, clamp((t - 0.4) / 0.6), stagger=False)

    def picture(self, c, img, r, z=1.0, a=1.0):
        iw, ih = img.width(), img.height()
        k = max(r.width() / iw, r.height() / ih) * z
        sw, sh = r.width() / k, r.height() / k
        src = skia.Rect.MakeXYWH((iw - sw) / 2, (ih - sh) / 2, sw, sh)
        c.save()
        c.clipRRect(skia.RRect.MakeRectXY(r, 22, 22), skia.ClipOp.kIntersect, True)
        c.drawImageRect(img, src, r, skia.SamplingOptions(skia.FilterMode.kLinear, skia.MipmapMode.kLinear), skia.Paint(Alphaf=a))
        c.restore()

    def box(self, iw, ih):
        h = self.h - 50
        k = min(self.w / iw, h / ih)
        return skia.Rect.MakeXYWH(self.x + (self.w - iw * k) / 2, self.y + (h - ih * k) / 2, iw * k, ih * k)


class Picture(_Media):
    """A still picture with a slow, slight zoom."""

    def setup(self):
        self.src = self.source()
        self.img = skia.Image.open(self.find())
        self.r = self.box(self.img.width(), self.img.height())

    def paint(self, c, t, tm):
        z = 1 + 0.06 * clamp(t / max(1, tm.dur)) if self.spec.get("zoom", True) else 1
        self.picture(c, self.img, self.r, z, ease(clamp(t / 0.7)))
        self.foot(c, self.r, t)


class Clip(_Media):
    """A piece of video without its sound."""

    def setup(self):
        from .media import clip_frames
        self.src = self.source()
        self.frames, self.fps = clip_frames(self.find(), self.folder, int(min(self.w, 1600)))
        self.cache = (-1, None)
        im = skia.Image.open(self.frames[0])
        self.r = self.box(im.width(), im.height())

    def paint(self, c, t, tm):
        i = int(t * self.fps * float(self.spec.get("speed", 1)))
        i = i % len(self.frames) if self.spec.get("loop") else min(i, len(self.frames) - 1)
        if self.cache[0] != i:
            self.cache = (i, skia.Image.open(self.frames[i]))
        self.picture(c, self.cache[1], self.r, 1, ease(clamp(t / 0.5)))
        self.foot(c, self.r, t)


class Split(Visual):
    """Two visuals side by side, or one above the other in a tall video."""

    def setup(self):
        kids = [self.need("left", "a visual"), self.need("right", "a visual")]
        f = float(self.spec.get("ratio", 0.5))
        g = 70
        if self.w > self.h * 0.9:
            a1, a2 = (self.x, self.y, (self.w - g) * f, self.h), (self.x + (self.w - g) * f + g, self.y, (self.w - g) * (1 - f), self.h)
        else:
            a1, a2 = (self.x, self.y, self.w, (self.h - g) * f), (self.x, self.y + (self.h - g) * f + g, self.w, (self.h - g) * (1 - f))
        self.kids = [make(k, a, self.theme, self.folder) for k, a in zip(kids, (a1, a2))]
        self.steps = sum(k.steps for k in self.kids)

    def paint(self, c, t, tm):
        n = self.kids[0].steps
        self.kids[0].draw(c, t, Timing(tm.cues[:n], tm.dur))
        cues = tm.cues[n:]
        t0 = cues[0] if cues and n else 0
        if t >= t0:
            self.kids[1].draw(c, t, Timing(cues, tm.dur))


KINDS = dict(title=Title, statement=Statement, points=Points, number=Number, equation=Equation, plot=Plot, grid=Grid, dots=Dots, bars=Bars, table=Table,
             diagram=Diagram, tree=Tree, figure=Figure, code=Code, picture=Picture, clip=Clip, split=Split)


def make(spec, area, theme, folder="."):
    kind = str(spec.get("type", "")).lower()
    if kind not in KINDS:
        raise SpecError(f"There is no visual called '{kind}'. Use one of: {', '.join(KINDS)}.")
    try:
        return KINDS[kind](spec, area, theme, folder)
    except SpecError:
        raise
    except (KeyError, TypeError, ValueError, IndexError, AttributeError) as e:
        msg = f"'{e.args[0]}' is missing" if isinstance(e, KeyError) else str(e).strip().split("\n")[0]
        raise SpecError(f"The '{kind}' visual has a mistake in its settings: {msg}.")
