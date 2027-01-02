"""Makes a first script from a Polymath lesson. It is a starting point to rewrite in your own words, not a finished one."""
import html
import os
import re
import ssl
import urllib.request

import yaml

from .draw import MathBox
from .script import split_sentences
from .speak import math as say_math

RAW = "https://raw.githubusercontent.com/ankitgupta1729/ankitgupta1729.github.io/main/src/data/lessons/"


def fetch(where):
    """The lesson's text, from a file, its short name, or its address on the site."""
    if os.path.exists(where):
        with open(where, encoding="utf-8") as f:
            return f.read()
    m = re.search(r"/lessons/([a-z0-9-]+)", where) or re.fullmatch(r"\s*([a-z0-9][a-z0-9-]+)\s*", where)
    if not m:
        raise RuntimeError("Give a Polymath lesson's address, its short name such as conditional-probability-bayes, or a lesson file.")
    try:
        import certifi
        ctx = ssl.create_default_context(cafile=os.environ.get("SSL_CERT_FILE") or certifi.where())
    except ImportError:
        ctx = ssl.create_default_context()
    try:
        with urllib.request.urlopen(RAW + m[1] + ".md", context=ctx, timeout=30) as r:
            return r.read().decode("utf-8")
    except OSError as e:
        raise RuntimeError(f"The lesson '{m[1]}' could not be fetched ({e}).")


def plain(s):
    """Narration text: formulas become words, and sentences whose formula can't be read aloud are marked with None."""
    s = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", s)
    s = re.sub(r"<[^>]+>", "", s)
    s = re.sub(r"\*\*|__|(?<!\w)\*(?=\S)|(?<=\S)\*(?!\w)|`", "", s)
    bad = False

    def f(m):
        nonlocal bad
        w = say_math(m[1])
        if w is None:
            bad = True
            return ""
        return w
    s = re.sub(r"\$([^$]+)\$", f, s.replace("\\$", "\u0001")).replace("\u0001", "$")
    s = re.sub(r"[{}]", "", html.unescape(s))
    return None if bad else re.sub(r"\s+", " ", s).strip()


def ok_math(x):
    try:
        MathBox(x, 60)
        return True
    except Exception:
        return False


def lessons_parts(text):
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    head = {}
    for line in (m[1] if m else "").split("\n"):
        k, _, v = line.partition(":")
        if v.strip() and not k.startswith((" ", "-")):
            head[k.strip()] = v.strip()
    body = text[m.end():] if m else text
    secs = []
    for part in re.split(r"(?m)^## ", body)[1:]:
        name, _, rest = part.partition("\n")
        if re.match(r"(test yourself|exercises|practice|references|further)", name.strip(), re.I):
            continue
        figs = [(c.strip(), s) for c, s in re.findall(r"(?ms)^```figure ([^\n]*)\n(.*?)^```", rest)]
        code = re.findall(r"(?ms)^```(python|c|sql)\n(.*?)^```", rest)
        t = re.sub(r"(?ms)^```.*?^```", "", rest)
        t = re.sub(r"(?s)<details>.*?</details>", "", t)
        eqs = [re.sub(r"\s+", " ", e).strip().rstrip(".,") for e in re.findall(r"(?s)\$\$(.+?)\$\$", t)]
        t = re.sub(r"(?s)\$\$.+?\$\$", "\n\n", t)
        bullets = [b for b in re.findall(r"(?m)^\s*(?:[-*]|\d+\.)\s+(.+)$", t)]
        paras = [" ".join(p.split("\n")) for p in re.split(r"\n\s*\n", t) if p.strip() and not re.match(r"\s*(?:[-*|>#]|\d+\.\s)", p)]
        secs.append(dict(name=re.sub(r"\$[^$]*\$|[*`]", "", name).strip(), figs=figs, code=code, eqs=eqs, bullets=bullets, paras=paras))
    return head, secs


def block(v):
    class D(yaml.SafeDumper):
        pass
    D.add_representer(str, lambda d, s: d.represent_scalar("tag:yaml.org,2002:str", s, style="|" if "\n" in s else None))
    return "```show\n" + yaml.dump(v, Dumper=D, allow_unicode=True, sort_keys=False, width=1000).strip() + "\n```"


def talk(sec, limit):
    """The sentences of a section that work out loud, up to a number of words."""
    out, n = [], 0
    for p in sec["paras"]:
        mine = []
        for s in split_sentences(p):
            w = plain(s)
            if not w or len(w) < 12 or w.endswith((":", ",")) or re.match(r"(Worked example|Example|Answer|Proof|Solution|Figure|Table)\b", w) or len(w.split()) > 42:
                continue
            if not re.search(r"[.!?]$", w):
                w += "."
            if n + len(w.split()) > limit:
                break
            mine.append(w)
            n += len(w.split())
        if mine:
            out.append(" ".join(mine))
        if n > limit * 0.8:
            break
    return out


def draft(where, limit=70, most=9):
    """Returns (short name, script text, {file name: SVG of a figure})."""
    text = fetch(where)
    head, secs = lessons_parts(text)
    title = re.sub(r"[*`$]", "", head.get("title", "Lesson"))
    slug = head.get("slug") or re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")
    summary = plain(head.get("summary", "")) or ""
    first = (split_sentences(summary) or [f"This is a short lesson on {title}."])[0]
    top = dict(title=title, subtitle=head.get("subject", ""), voice="me", theme="paper", size="1080p", site="Polymath", credits=[f"From the Polymath lesson {title}"])
    out = ["---", yaml.safe_dump(top, allow_unicode=True, sort_keys=False, width=1000).strip(), "---", "",
           "<!-- A first draft made from the lesson. Read it aloud, cut what sounds written, and say it your way. -->", "",
           "# Opening", first, "", block(dict(type="title", title=title, subtitle=head.get("subject", ""))), ""]
    made, files = 0, {}
    for s in secs:
        if made >= most:
            break
        words = talk(s, limit)
        if not words:
            continue
        show = None
        eqs = [e for e in s["eqs"] if len(e) < 170 and ok_math(e)]
        pts = [b for b in (re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", re.sub(r"<[^>]+>", "", b)).strip() for b in s["bullets"]) if 8 < len(b) < 130
               and all(ok_math(x) for x in re.findall(r"\$([^$]+)\$", b))]
        for cap, svg in s["figs"]:
            from .visuals import Figure
            from .draw import Theme
            try:
                Figure(dict(svg=svg), (0, 0, 1600, 800), Theme())
            except Exception:
                continue
            files[f"figure-{len(files) + 1}.svg"] = svg.strip() + "\n"
            show = dict(type="figure", heading=s["name"], file=list(files)[-1])
            break
        if not show and eqs:
            show = dict(type="equation", heading=s["name"], lines=eqs[:3])
        if not show and len(pts) >= 2:
            show = dict(type="points", heading=s["name"], items=pts[:5])
        if not show and s["code"] and len(s["code"][0][1].split("\n")) <= 18:
            show = dict(type="code", heading=s["name"], code=s["code"][0][1])
        if not show:
            line = min((x for p in words for x in split_sentences(p)), key=lambda x: abs(len(x) - 70))
            show = dict(type="statement", text=line.replace("$", "\\$"))
        out += ["# " + s["name"], "\n\n".join(words), "", block(show), ""]
        made += 1
    if not made:
        raise RuntimeError("No sections that work out loud were found in this lesson. Write the script by hand, starting from examples/bayes.")
    return slug, "\n".join(out), files
