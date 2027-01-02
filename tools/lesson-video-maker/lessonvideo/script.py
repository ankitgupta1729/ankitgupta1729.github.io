"""Reads a video script: a plain text file with settings on top, then one '# Scene' after another."""
import re

import yaml

from .speak import spoken

DEFAULTS = dict(title="Untitled", subtitle="", voice="me", theme="paper", size="1080p", fps=30, captions=True, speed=1.0, say={}, music="", credits=[], site="", author="")


class ScriptError(ValueError):
    pass


class Sentence:
    """A sentence of narration. `words` are the written words, each with what to say for it."""

    def __init__(self, text, cues, pause, para_end, say):
        self.text, self.cues, self.pause, self.para_end = text, cues, pause, para_end  # cues: {word index: step number}
        self.words = text.split()
        self.say = say

    def spoken(self):
        return spoken(self.text, self.say)


class Scene:
    def __init__(self, name, sentences, visual, line):
        self.name, self.sentences, self.visual, self.line = name, sentences, visual, line

    @property
    def text(self):
        return " ".join(s.text for s in self.sentences)


class Script:
    def __init__(self, meta, scenes, folder="."):
        self.meta, self.scenes, self.folder = meta, scenes, folder


_ABBR = re.compile(r"\b(?:e\.g|i\.e|etc|Dr|Mr|Mrs|Ms|vs|St|No|Fig|approx|Prof|cf|Rs)\.$")


def split_sentences(text):
    out, cur = [], ""
    for part in re.split(r"(?<=[.?!।…])(\s+)", text):
        cur += part
        if part.isspace():
            continue
        if re.search(r"[.?!।…][\"'”’)]*(\s*\{[^}]*\})*$", cur.strip()) and not _ABBR.search(cur.strip()):
            out.append(cur.strip())
            cur = ""
    if cur.strip():
        out.append(cur.strip())
    # a cue that stands alone belongs to the next sentence
    fixed = []
    for s in out:
        if fixed and re.fullmatch(r"(\{[^}]*\}\s*)+", fixed[-1]):
            fixed[-1] += " " + s
        else:
            fixed.append(s)
    return fixed


def parse_sentence(raw, para_end, say):
    cues, pause, words = {}, 0.0, []
    raw = re.sub(r"(\{[^}]*\})", r" \1 ", raw)
    i = 0
    toks = re.findall(r"\{[^}]*\}|[^\s{}]+", raw)
    for k in toks:
        if k[0] == "{":
            b = k[1:-1].strip()
            m = re.fullmatch(r"pause(?:\s+([\d.]+))?", b)
            if m:
                pause += float(m[1] or 0.8)
            elif b.isdigit():
                cues[len(words)] = int(b)
            else:
                raise ScriptError(f"'{k}' is not something the narration can use. Write {{1}}, {{2}} and so on to bring in a step, or {{pause}}.")
        elif words and re.fullmatch(r"[,.;:?!।…]+", k):
            words[-1] += k
        else:
            words.append(k)
        i += 1
    return Sentence(" ".join(words), cues, pause, para_end, say)


def parse(text, folder="."):
    text = text.replace("\r\n", "\n").lstrip("\ufeff").strip() + "\n"
    meta = dict(DEFAULTS)
    off = 0
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    if m:
        try:
            d = yaml.safe_load(m[1]) or {}
        except yaml.YAMLError as e:
            raise ScriptError(f"The settings at the top could not be read: {_yaml(e)}")
        if not isinstance(d, dict):
            raise ScriptError("The settings at the top must be lines such as 'title: My video'.")
        for k in d:
            if k not in DEFAULTS:
                raise ScriptError(f"'{k}' is not a setting. Use: {', '.join(DEFAULTS)}.")
        meta.update({k: v for k, v in d.items() if v is not None})
        off = m[0].count("\n")
        text = text[m.end():]
    meta["fps"] = int(meta["fps"])
    meta["say"] = dict(meta["say"] or {})
    if isinstance(meta["credits"], str):
        meta["credits"] = [meta["credits"]]
    scenes, cur, block, n0 = [], None, None, 0
    for n, line in enumerate(text.split("\n"), off + 1):
        if block is not None:
            if line.strip() == "```":
                try:
                    v = yaml.safe_load("\n".join(block))
                except yaml.YAMLError as e:
                    raise ScriptError(f"Scene '{cur['name']}': the picture settings that start on line {n0} could not be read. {_yaml(e, n0)}")
                if not isinstance(v, dict) or "type" not in v:
                    raise ScriptError(f"Scene '{cur['name']}': the picture settings on line {n0} need a line such as 'type: points'.")
                cur["visual"], block = v, None
            else:
                block.append(line)
        elif re.match(r"#\s+\S", line):
            cur = dict(name=line.lstrip("# ").strip(), paras=[[]], visual=None, line=n)
            scenes.append(cur)
        elif line.startswith("```"):
            if cur is None:
                raise ScriptError(f"Line {n}: start a scene with '# Scene name' before its picture.")
            if line.strip() not in ("```show", "```yaml show", "```yaml"):
                raise ScriptError(f"Line {n}: a picture starts with ```show.")
            if cur["visual"]:
                raise ScriptError(f"Scene '{cur['name']}' has two pictures. Give each picture its own scene, or use type: split.")
            block, n0 = [], n
        elif line.strip().startswith("<!--"):
            continue
        elif not line.strip():
            if cur:
                cur["paras"].append([])
        elif cur is None:
            raise ScriptError(f"Line {n}: start a scene with '# Scene name' before its words.")
        else:
            cur["paras"][-1].append(line.strip())
    if block is not None:
        raise ScriptError(f"The picture that starts on line {n0} has no closing ``` line.")
    if not scenes:
        raise ScriptError("The script has no scenes yet. Start one with a line such as '# Opening'.")
    out = []
    for s in scenes:
        sents = []
        for p in s["paras"]:
            parts = split_sentences(" ".join(p)) if p else []
            for j, raw in enumerate(parts):
                x = parse_sentence(raw, j == len(parts) - 1, meta["say"])
                if x.words:
                    sents.append(x)
        if not sents:
            raise ScriptError(f"Scene '{s['name']}' has no narration. Write what you will say under its heading.")
        out.append(Scene(s["name"], sents, s["visual"] or {"type": "statement", "text": s["name"]}, s["line"]))
    return Script(meta, out, folder)


def _yaml(e, base=0):
    mk = getattr(e, "problem_mark", None)
    where = f" near line {base + mk.line + 1}" if mk else ""
    return f"{getattr(e, 'problem', e)}{where}. Text with a colon or a # needs quotes around it."
