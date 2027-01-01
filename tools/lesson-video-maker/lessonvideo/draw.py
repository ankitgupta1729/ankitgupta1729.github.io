"""Drawing helpers: colours, easing, text that wraps, and maths set as vector shapes."""
import functools
import math
import os
import re

import skia

HERE = os.path.dirname(os.path.abspath(__file__))

# ---------------------------------------------------------------- colours

THEMES = {
    "paper": dict(bg="#fbfbfe", bg2="#f1f3fd", ink="#0d1130", muted="#5a5e7e", line="#d9ddf0", card="#ffffff",
                  neutral="#c5cbe2", blue="#2a3bd1", coral="#e8553a", green="#0f7a3d", gold="#c98a12",
                  violet="#7c3aed", teal="#0e7c86", caption_bg="#0d1130", caption_ink="#ffffff"),
    "night": dict(bg="#0b0f2a", bg2="#121842", ink="#f3f4ff", muted="#a9aed0", line="#2a3166", card="#141a45",
                  neutral="#414a86", blue="#8b9bff", coral="#ff8a70", green="#6fd49a", gold="#f0c05a",
                  violet="#b794ff", teal="#5fd3dc", caption_bg="#000000", caption_ink="#ffffff"),
}
ACCENTS = ["blue", "coral", "green", "gold", "violet", "teal"]


class Theme:
    def __init__(self, name="paper"):
        if name not in THEMES:
            raise ValueError(f"There is no theme called '{name}'. Use one of: {', '.join(THEMES)}.")
        self.name = name
        self.c = THEMES[name]

    def __getitem__(self, key):
        return rgba(self.c.get(key, key))


def rgba(c, alpha=1.0):
    """'#rrggbb' or an int colour, with an extra alpha, as a Skia colour int."""
    if isinstance(c, str):
        h = c.lstrip("#")
        if len(h) == 3:
            h = "".join(x * 2 for x in h)
        try:
            v = 0xFF000000 | int(h[:6], 16)
        except ValueError:
            raise ValueError(f"'{c}' is not a colour. Use a name ({', '.join(ACCENTS)}, ink, muted) or #rrggbb.")
    else:
        v = c
    a = ((v >> 24) & 255) * max(0.0, min(1.0, alpha))
    return (int(round(a)) << 24) | (v & 0xFFFFFF)


def mix(a, b, t):
    t = max(0.0, min(1.0, t))
    a, b = rgba(a), rgba(b)
    out = 0
    for s in (24, 16, 8, 0):
        x, y = (a >> s) & 255, (b >> s) & 255
        out |= int(round(x + (y - x) * t)) << s
    return out


# ---------------------------------------------------------------- motion

def clamp(x, lo=0.0, hi=1.0):
    return lo if x < lo else hi if x > hi else x


def ease(x):
    """Starts and stops gently."""
    x = clamp(x)
    return x * x * x * (x * (6 * x - 15) + 10)


def ease_out(x):
    return 1 - (1 - clamp(x)) ** 3


def lerp(a, b, t):
    return a + (b - a) * t


# ---------------------------------------------------------------- text

_state = {}


def _fonts():
    """Loads the fonts once per process."""
    if _state:
        return _state
    import matplotlib
    tl = skia.textlayout
    prov = tl.TypefaceFontProvider()
    keep = []
    fdir = os.path.join(HERE, "fonts")
    for f in sorted(os.listdir(fdir)):
        if f.endswith(".ttf"):
            t = skia.Typeface.MakeFromFile(os.path.join(fdir, f))
            prov.registerTypeface(t, f[:-4])
            keep.append(t)
    dj = os.path.join(matplotlib.get_data_path(), "fonts", "ttf")
    for n, f in (("DejaVu", "DejaVuSans.ttf"), ("DejaVuBold", "DejaVuSans-Bold.ttf")):
        t = skia.Typeface.MakeFromFile(os.path.join(dj, f))
        prov.registerTypeface(t, n)
        keep.append(t)
    fc = tl.FontCollection()
    fc.setDefaultFontManager(prov)
    _state.update(prov=prov, fc=fc, keep=keep, uni=skia.Unicodes.ICU.Make())
    return _state


FAMILIES = {
    "sans": ["Hanken-Regular", "HankenExt-Regular", "NotoDeva-Regular", "DejaVu"],
    "bold": ["Hanken-SemiBold", "HankenExt-SemiBold", "NotoDeva-SemiBold", "DejaVuBold"],
    "title": ["Literata-SemiBold", "LiterataExt-SemiBold", "NotoDeva-SemiBold", "DejaVuBold"],
    "mono": ["JetBrains-Regular", "JetBrainsExt-Regular", "NotoDeva-Regular", "DejaVu"],
}


@functools.lru_cache(maxsize=6000)
def _para(text, size, font, color):
    s = _fonts()
    tl = skia.textlayout
    ts = tl.TextStyle()
    ts.setFontFamilies(FAMILIES[font])
    ts.setFontSize(size)
    ts.setColor(color)
    ps = tl.ParagraphStyle()
    ps.setTextStyle(ts)
    b = tl.ParagraphBuilder.make(ps, s["fc"], s["uni"])
    b.pushStyle(ts)
    b.addText(text)
    p = b.Build()
    p.layout(100000)
    return p


class TextBox:
    def __init__(self, text, size, font="sans", color=0xFF000000):
        self.text, self.size, self.font, self.color = text, size, font, color
        p = _para(text, size, font, color)
        self.w = p.MaxIntrinsicWidth
        self.asc, self.desc = size * 0.76, size * 0.24
        self._base = p.AlphabeticBaseline

    def draw(self, c, x, y, color=None):
        _para(self.text, self.size, self.font, self.color if color is None else color).paint(c, x, y - self._base)


# ---------------------------------------------------------------- maths

_FIX = [
    (r"\\displaystyle|\\textstyle|\\limits|\\nolimits", ""), (r"\\tfrac|\\cfrac", r"\\frac"),
    (r"\\operatorname\*?\s*\{([^{}]*)\}", r"\\mathrm{\1}\\,"), (r"\\pmod\s*\{([^{}]*)\}", r"\\;(\\mathrm{mod}\\;\1)"),
    (r"\\pmod\s*(\w)", r"\\;(\\mathrm{mod}\\;\1)"),
    (r"\\bmod(?![a-zA-Z])", r"\\;\\mathrm{mod}\\;"), (r"\\(lvert|rvert)(?![a-zA-Z])", "|"), (r"\\(lVert|rVert)(?![a-zA-Z])", r"\\|"),
    (r"\\iff(?![a-zA-Z])", r"\\;\\Leftrightarrow\\;"), (r"\\implies(?![a-zA-Z])", r"\\;\\Rightarrow\\;"),
    (r"\\land(?![a-zA-Z])", r"\\wedge "), (r"\\lor(?![a-zA-Z])", r"\\vee "), (r"\\texttt", r"\\mathtt"), (r"\\textbf", r"\\mathbf"),
    (r"\\(text|mbox|textrm|textit)\s*(?=\{)", r"\\text"), (r"\\ne(?![a-zA-Z])", r"\\neq "), (r"\\le(?![a-zA-Z])", r"\\leq "),
    (r"\\ge(?![a-zA-Z])", r"\\geq "), (r"\\(bigl|bigr|Bigl|Bigr|big|Big|bigg|Bigg|biggl|biggr)(?![a-zA-Z])", ""),
    (r"\\blacksquare", r"\\blacksquare "), (r"\\top(?![a-zA-Z])", r"\\mathsf{T}"), (r"\\gets", r"\\leftarrow"),
    (r"\\underbrace\s*\{([^{}]*)\}(_\{[^{}]*\})?", r"\1"), (r"\\boldsymbol", r"\\mathbf"), (r"~", r"\\ "), (r"\\dots(?![a-zA-Z])", r"\\ldots "),
    (r"\\tag\{[^{}]*\}", ""), (r"\\lt(?![a-zA-Z])", "<"), (r"\\gt(?![a-zA-Z])", ">"), (r"\\nmid(?![a-zA-Z])", r"\\nmid "),
    (r"\\dbinom", r"\\binom"), (r"\\degree", r"^\\circ"), (r"\\lnot(?![a-zA-Z])", r"\\neg "), (r"\\#", r"\\mathrm{\\#}"), (r"\\middle\s*\|", r"\\mid "),
]
_FIX = [(re.compile(a), b) for a, b in _FIX]


_ARGS = {"frac": 2, "dfrac": 2, "binom": 2, "sqrt": 1, "mathbb": 1, "mathbf": 1, "mathcal": 1, "mathrm": 1, "mathsf": 1, "mathtt": 1,
         "mathfrak": 1, "hat": 1, "bar": 1, "vec": 1, "tilde": 1, "dot": 1, "ddot": 1, "overline": 1, "widehat": 1, "widetilde": 1}
_CMD = re.compile(r"\\([a-zA-Z]+)")


def _brace_args(s):
    """Writes \\frac12 as \\frac{1}{2}, as the formula engine needs."""
    out, i = [], 0
    while i < len(s):
        m = _CMD.match(s, i)
        if not m:
            if s[i] == "\\":
                out.append(s[i:i + 2])
                i += 2
            else:
                out.append(s[i])
                i += 1
            continue
        out.append(m[0])
        i = m.end()
        if m[1] == "sqrt" and i < len(s) and s[i] == "[":
            j = s.find("]", i) + 1
            out.append(s[i:j])
            i = j
        for _ in range(_ARGS.get(m[1], 0)):
            while i < len(s) and s[i] == " ":
                i += 1
            if i >= len(s):
                break
            if s[i] == "{":
                body, i = _braced(s, i)
            else:
                k = _CMD.match(s, i)
                body, i = (k[0], k.end()) if k else (s[i], i + 1)
            # a bold or calligraphic Greek letter has no glyph of its own, so it is set plain
            inner = _brace_args(body)
            if m[1].startswith("math") and re.fullmatch(r"\\[a-zA-Z]+", inner.strip()):
                out[-1] = "" if out[-1] == m[0] else out[-1]
            out.append("{" + inner + "}")
    return "".join(out)


def fix_latex(s):
    s = s.replace("\n", " ")
    for a, b in _FIX:
        s = a.sub(b, s)
    if s.count("\\left") != s.count("\\right") - s.count("\\rightarrow"):
        s = re.sub(r"\\(left|right)(?![a-zA-Z])\.?", "", s)
    return _brace_args(s).strip()


@functools.lru_cache(maxsize=2000)
def _math_path(latex):
    """A Skia path of the formula at size 100, with width, height above and depth below the baseline."""
    from matplotlib import rcParams
    from matplotlib.font_manager import FontProperties
    from matplotlib.textpath import TextToPath
    rcParams["mathtext.fontset"] = "cm"
    ttp = TextToPath()
    prop = FontProperties(size=100)
    s = "$" + latex + "$"
    w, h, d = ttp.get_text_width_height_descent(s, prop, ismath=True)
    verts, codes = ttp.get_text_path(prop, s, ismath=True)
    p = skia.Path()
    i, n = 0, len(codes)
    while i < n:
        k = codes[i]
        v = verts[i]
        if k == 1:
            p.moveTo(float(v[0]), -float(v[1]))
        elif k == 2:
            p.lineTo(float(v[0]), -float(v[1]))
        elif k == 3:
            e = verts[i + 1]
            p.quadTo(float(v[0]), -float(v[1]), float(e[0]), -float(e[1]))
            i += 1
        elif k == 4:
            m, e = verts[i + 1], verts[i + 2]
            p.cubicTo(float(v[0]), -float(v[1]), float(m[0]), -float(m[1]), float(e[0]), -float(e[1]))
            i += 2
        elif k == 79:
            p.close()
        i += 1
    return p, float(w), float(h - d), float(d)


class _Glyphs:
    def __init__(self, latex, size):
        self.path, w, a, d = _math_path(latex)
        k = size / 100
        self.k, self.w, self.asc, self.desc = k, w * k, max(a * k, size * 0.5), max(d * k, size * 0.05)

    def draw(self, c, x, y, color):
        c.save()
        c.translate(x, y)
        c.scale(self.k, self.k)
        c.drawPath(self.path, skia.Paint(AntiAlias=True, Color=color))
        c.restore()


def _braced(s, i):
    """s[i] is '{': returns the text inside and the place after the closing brace."""
    depth = 0
    for j in range(i, len(s)):
        if s[j] == "{" and (j == 0 or s[j - 1] != "\\"):
            depth += 1
        elif s[j] == "}" and s[j - 1] != "\\":
            depth -= 1
            if depth == 0:
                return s[i + 1:j], j + 1
    raise ValueError("A { has no matching } in the formula: " + s)


_ENV = re.compile(r"\\begin\{(\w+\*?)\}|\\color\{([#\w]+)\}\s*(?=\{)|\\(boxed)\s*(?=\{)")
_REL = r"(=|<|>|\\leq?|\\geq?|\\neq?|\\approx|\\equiv|\\to|\\Rightarrow|\\mapsto|\+|-|\\cdot|\\times|\\in|\\;)"


class MathBox:
    """One formula. Handles matrices, cases and aligned lines, and \\color{coral}{...} at the top level."""

    def __init__(self, latex, size, color=0xFF000000, theme=None):
        self.size, self.color = size, color
        self.parts = []  # (box, x, dy, colour or None)
        x = 0.0
        asc, desc = size * 0.5, size * 0.1
        for kind, body, extra in self._split(latex):
            col = None
            if kind == "plain":
                t = body
                lead = re.match(r"\s*" + _REL, t)
                trail = re.search(_REL + r"\s*$", t)
                t = fix_latex(t)
                if not t:
                    continue
                if x and lead:
                    x += size * 0.24
                box = _Glyphs(t, size)
                self.parts.append((box, x, 0, None))
                x += box.w + (size * 0.24 if trail else 0)
            elif kind in ("color", "boxed"):
                box = MathBox(body, size, color, theme)
                col = theme[extra] if (kind == "color" and theme) else None
                pad = size * 0.3 if kind == "boxed" else 0
                if kind == "color" and x:
                    x += size * 0.06
                self.parts.append((box, x + pad, 0, col))
                x += box.w + 2 * pad + (size * 0.06 if kind == "color" else 0)
            else:
                box = _Env(body, extra, size, color, theme)
                x += size * 0.06 if x else 0
                self.parts.append((box, x, 0, None))
                x += box.w + size * 0.06
            asc, desc = max(asc, box.asc), max(desc, box.desc)
        self.w, self.asc, self.desc = x, asc, desc
        if not self.parts:
            raise ValueError("The formula is empty.")

    @staticmethod
    def _split(s):
        out, i = [], 0
        while True:
            m = _ENV.search(s, i)
            # only split where braces are balanced, so a matrix inside a fraction stays put
            if not m or s.count("{", 0, m.start()) - s.count("\\{", 0, m.start()) != s.count("}", 0, m.start()) - s.count("\\}", 0, m.start()):
                out.append(("plain", s[i:], None))
                return [o for o in out if o[0] != "plain" or o[1].strip()]
            out.append(("plain", s[i:m.start()], None))
            if m[1]:
                end = s.find("\\end{%s}" % m[1], m.end())
                if end < 0:
                    raise ValueError("\\begin{%s} has no matching \\end." % m[1])
                out.append(("env", s[m.end():end], m[1].rstrip("*")))
                i = end + len("\\end{%s}" % m[1])
            else:
                body, i = _braced(s, m.end())
                out.append(("color", body, m[2]) if m[2] else ("boxed", body, None))

    def draw(self, c, x, y, color=None):
        color = self.color if color is None else color
        a = (color >> 24) / 255
        for box, dx, dy, col in self.parts:
            box.draw(c, x + dx, y + dy, color if col is None else rgba(col, a))


class _Env:
    def __init__(self, body, env, size, color, theme):
        rows = [r.strip() for r in re.split(r"\\\\(?:\[[^\]]*\])?", body) if r.strip()]
        if env == "array":
            rows = [re.sub(r"^\{[^{}]*\}", "", rows[0]).strip()] + rows[1:]
        rows = [re.sub(r"\\hline", "", r) for r in rows]
        cells = [[(MathBox(x.strip() or r"\;", size, color, theme)) for x in re.split(r"(?<!\\)&", r)] for r in rows]
        nc = max(len(r) for r in cells)
        aligned = env in ("aligned", "align", "split")
        gap = size * (0.05 if aligned else 0.75 if env != "cases" else 0.9)
        cw = [max((r[j].w for r in cells if j < len(r)), default=0) for j in range(nc)]
        self.size, self.env = size, env
        self.pl = size * 0.36 if env in ("pmatrix", "bmatrix", "vmatrix", "cases") else 0
        self.pr = self.pl if env != "cases" else 0
        lead = size * (0.42 if aligned else 0.3)
        y, self.items = 0.0, []
        for r in cells:
            a, d = max(b.asc for b in r), max(b.desc for b in r)
            y += a
            x = self.pl
            for j, b in enumerate(r):
                if aligned:
                    off = cw[j] - b.w if j % 2 == 0 else 0
                elif env == "cases":
                    off = 0
                else:
                    off = (cw[j] - b.w) / 2
                self.items.append((b, x + off, y))
                x += cw[j] + gap + (size * 0.2 if aligned and j % 2 == 0 else 0)
            y += d + lead
        h = y - lead
        self.w = self.pl + sum(cw) + gap * (nc - 1) + self.pr + (size * 0.2 if aligned else 0)
        mid = size * 0.26
        self.asc, self.desc = h / 2 + mid + size * 0.08, h / 2 - mid + size * 0.08
        self.h = h

    def draw(self, c, x, y, color):
        top = y - self.asc + self.size * 0.08
        for b, dx, dy in self.items:
            b.draw(c, x + dx, top + dy, color)
        t, b = y - self.asc, y + self.desc
        s = self.size
        p = skia.Paint(AntiAlias=True, Color=color, Style=skia.Paint.kStroke_Style, StrokeWidth=s * 0.045, StrokeCap=skia.Paint.kRound_Cap)
        r = x + self.w
        q = skia.Path()
        k = s * 0.2
        if self.env == "pmatrix":
            q.moveTo(x + k, t); q.quadTo(x - k * 0.35, (t + b) / 2, x + k, b)
            q.moveTo(r - k, t); q.quadTo(r + k * 0.35, (t + b) / 2, r - k, b)
        elif self.env == "bmatrix":
            q.moveTo(x + k, t); q.lineTo(x + k * 0.4, t); q.lineTo(x + k * 0.4, b); q.lineTo(x + k, b)
            q.moveTo(r - k, t); q.lineTo(r - k * 0.4, t); q.lineTo(r - k * 0.4, b); q.lineTo(r - k, b)
        elif self.env == "vmatrix":
            q.moveTo(x + k * 0.5, t); q.lineTo(x + k * 0.5, b); q.moveTo(r - k * 0.5, t); q.lineTo(r - k * 0.5, b)
        elif self.env == "cases":
            m, w = (t + b) / 2, k * 0.9
            q.moveTo(x + w, t); q.quadTo(x + w * 0.45, t, x + w * 0.45, t + w)
            q.lineTo(x + w * 0.45, m - w); q.quadTo(x + w * 0.45, m, x, m); q.quadTo(x + w * 0.45, m, x + w * 0.45, m + w)
            q.lineTo(x + w * 0.45, b - w); q.quadTo(x + w * 0.45, b, x + w, b)
        c.drawPath(q, p)


# ---------------------------------------------------------------- rich text: **accent**, $maths$, `code`

_TOK = re.compile(r"(\$[^$]+\$|\*\*.+?\*\*|`[^`]+`)")


class Rich:
    """Wrapped text with words, maths and accents. Each piece can fade in on its own."""

    def __init__(self, text, size, width, theme, font="sans", color="ink", accent="coral", align="left", leading=1.36, balance=False):
        if balance:  # the narrowest width with the same number of lines, so that no word is left alone
            n = len(Rich(text, size, width, theme, font, color, accent, align, leading).lines)
            lo, hi = width * 0.4, width
            while n > 1 and hi - lo > 12:
                mid = (lo + hi) / 2
                r = Rich(text, size, mid, theme, font, color, accent, align, leading)
                lo, hi = (lo, mid) if len(r.lines) <= n and r.w <= mid else (mid, hi)
            wide, width = width, hi
        self.items, self.lines = [], []
        base = theme[color]
        toks = []  # (box, space_before, colour)
        for part in _TOK.split(str(text).replace("\\$", "\u0001")):
            if not part:
                continue
            if part[0] == "$" and part[-1] == "$" and len(part) > 2:
                toks.append((MathBox(part[1:-1], size * 1.04, base, theme), False, base))
                continue
            f, col = font, base
            if part.startswith("**"):
                part, f, col = part[2:-2], ("bold" if font == "sans" else font), theme[accent]
            elif part[0] == "`":
                part, f = part[1:-1], "mono"
            part = part.replace("\u0001", "$")
            for w in re.findall(r"\s+|\S+", part):
                if w.isspace():
                    toks.append((None, w.count("\n") > 0, None))
                else:
                    toks.append((TextBox(w, size * (0.9 if f == "mono" and font != "mono" else 1), f, col), False, col))
        space = size * (0.6 if font == "mono" else 0.25)
        line, x, gap, glue = [], 0.0, False, []
        groups, cur = [], []  # keep punctuation stuck to the formula before it
        for t in toks:
            if t[0] is None:
                if cur:
                    groups.append(cur)
                cur = []
                if t[1]:
                    groups.append("\n")
            else:
                cur.append(t)
        if cur:
            groups.append(cur)
        for g in groups:
            if g == "\n":
                self.lines.append(line)
                line, x = [], 0.0
                continue
            w = sum(t[0].w for t in g)
            if line and x + space + w > width:
                self.lines.append(line)
                line, x = [], 0.0
            if line:
                x += space
            for t in g:
                line.append((t[0], x, t[2]))
                x += t[0].w
        if line:
            self.lines.append(line)
        y = 0.0
        self.w = max((l[-1][1] + l[-1][0].w for l in self.lines if l), default=0)
        for l in self.lines:
            a = max([size * 0.76] + [b.asc for b, _, _ in l])
            d = max([size * 0.24] + [b.desc for b, _, _ in l])
            y += a
            lw = (l[-1][1] + l[-1][0].w) if l else 0
            off = {"left": 0, "center": (width - lw) / 2, "right": width - lw}[align]
            for b, bx, col in l:
                self.items.append((b, bx + off, y, col))
            y += d + size * (leading - 1)
        self.h = y - size * (leading - 1) if self.lines else 0
        self.width = width

    def draw(self, c, x, y, p=1.0, rise=14, stagger=True):
        """p runs from 0 to 1. Words come in one after another, which reads as being written."""
        n = len(self.items)
        if p <= 0 or not n:
            return
        if p >= 1:
            for b, bx, by, col in self.items:
                b.draw(c, x + bx, y + by, col)
            return
        span = 0.55 if stagger and n > 1 else 0
        for i, (b, bx, by, col) in enumerate(self.items):
            q = ease_out((p - span * i / max(1, n - 1)) / (1 - span)) if span else ease_out(p)
            if q <= 0:
                continue
            fade(c, q, skia.Rect.MakeLTRB(x + bx - 20, y + by - b.asc * 1.6, x + bx + b.w + 20, y + by + b.desc * 1.9 + 30),
                 lambda: b.draw(c, x + bx, y + by + (1 - q) * rise, col))


def fade(c, alpha, bounds, fn):
    """Draws fn() at the given opacity."""
    if alpha <= 0.003:
        return
    if alpha >= 0.997:
        fn()
        return
    c.saveLayerAlpha(bounds, int(round(alpha * 255)))
    fn()
    c.restore()


def fit_rich(text, size, width, height, theme, min_size=22, **kw):
    """The largest size up to `size` at which the text fits in the box."""
    while True:
        r = Rich(text, size, width, theme, **kw)
        if (r.h <= height and r.w <= width + 1) or size <= min_size:
            return r, size
        size = max(min_size, size * 0.93)


# ---------------------------------------------------------------- shapes

def fill(color, alpha=1.0):
    return skia.Paint(AntiAlias=True, Color=rgba(color, alpha))


def stroke(color, width, alpha=1.0, dash=None):
    p = skia.Paint(AntiAlias=True, Color=rgba(color, alpha), Style=skia.Paint.kStroke_Style, StrokeWidth=width,
                   StrokeCap=skia.Paint.kRound_Cap, StrokeJoin=skia.Paint.kRound_Join)
    if dash:
        p.setPathEffect(skia.DashPathEffect.Make(list(dash), 0))
    return p


def trim(path, t):
    """The first part of a path, for drawing it on."""
    if t >= 1:
        return path
    out = skia.Path()
    if t <= 0:
        return out
    lens = []
    m = skia.PathMeasure(path, False)
    while True:
        lens.append(m.getLength())
        if not m.nextContour():
            break
    left = sum(lens) * t
    m = skia.PathMeasure(path, False)
    for ln in lens:
        if left <= 0:
            break
        m.getSegment(0, min(ln, left), out, True)
        left -= ln
        if not m.nextContour():
            break
    return out


def arrow_head(c, x, y, angle, size, color, alpha=1.0):
    p = skia.Path()
    p.moveTo(x, y)
    for s in (0.42, -0.42):
        p.lineTo(x - size * math.cos(angle + s), y - size * math.sin(angle + s))
    p.close()
    c.drawPath(p, fill(color, alpha))


def card(c, rect, theme, alpha=1.0, radius=22, fillc="card", border="line", width=2):
    rr = skia.RRect.MakeRectXY(rect, radius, radius)
    c.drawRRect(rr, fill(theme[fillc], alpha))
    c.drawRRect(rr, stroke(theme[border], width, alpha))
