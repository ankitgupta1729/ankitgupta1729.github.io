"""Turns written text into the words a person would say, so 9,900 and 1/6 are read properly."""
import re

ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
ORD = {"one": "first", "two": "second", "three": "third", "five": "fifth", "eight": "eighth", "nine": "ninth", "twelve": "twelfth"}


def words(n):
    """A whole number in words."""
    n = int(n)
    if n < 0:
        return "minus " + words(-n)
    if n < 20:
        return ONES[n]
    if n < 100:
        return TENS[n // 10] + ("-" + ONES[n % 10] if n % 10 else "")
    if n < 1000:
        return ONES[n // 100] + " hundred" + (" and " + words(n % 100) if n % 100 else "")
    for size, name in ((10**12, "trillion"), (10**9, "billion"), (10**6, "million"), (1000, "thousand")):
        if n >= size:
            r = n % size
            return words(n // size) + " " + name + ((" and " if r < 100 else " ") + words(r) if r else "")


def ordinal(n):
    w = words(n)
    head, sep, last = w.rpartition("-") if "-" in w.split(" ")[-1] else w.rpartition(" ")
    if last in ORD:
        last = ORD[last]
    elif last.endswith("y"):
        last = last[:-1] + "ieth"
    else:
        last += "th"
    return head + sep + last


def number(s):
    s = s.replace(",", "")
    if "." in s:
        a, b = s.split(".", 1)
        return words(a or 0) + " point " + " ".join(ONES[int(d)] for d in b)
    return words(s)


def fraction(a, b):
    a, b = int(a), int(b)
    if b > 20 or b == 0:
        return f"{words(a)} over {words(b)}"
    d = {1: "whole", 2: "half", 4: "quarter"}.get(b) or ordinal(b)
    return words(a) + " " + ((d + "s" if d != "half" else "halves") if a != 1 else d)


def year(n):
    n = int(n)
    if n % 1000 < 10 and n >= 2000:
        return words(n)
    a, b = n // 100, n % 100
    return words(a) + " " + ("hundred" if b == 0 else "oh " + words(b) if b < 10 else words(b))


SYMBOLS = {"=": "equals", "+": "plus", "×": "times", "÷": "divided by", "≈": "is about", "≠": "is not equal to", "<": "is less than", ">": "is greater than",
           "≤": "is at most", "≥": "is at least", "→": "to", "−": "minus", "%": "percent", "&": "and", "√": "the square root of", "π": "pi", "∞": "infinity",
           "°": "degrees", "·": "times", "λ": "lambda", "θ": "theta", "α": "alpha", "β": "beta", "σ": "sigma", "μ": "mu", "Δ": "delta", "ε": "epsilon", "φ": "phi", "ω": "omega",
           "²": "squared", "³": "cubed", "₹": "rupees"}
UNITS = {"m/s²": "metres per second squared", "m/s squared": "metres per second squared", "m/s": "metres per second", "km/h": "kilometres an hour", "kg": "kilograms", "km": "kilometres",
         "cm": "centimetres", "mm": "millimetres", "nm": "nanometres", "ml": "millilitres", "MB": "megabytes", "GB": "gigabytes", "Hz": "hertz", "kJ": "kilojoules", "ms": "milliseconds"}
_N = r"\d[\d,]*(?:\.\d+)?"


def spoken(text, say=None):
    """The words to say for a piece of written text."""
    s = text
    for k, v in (say or {}).items():
        s = re.sub(r"(?<!\w)" + re.escape(str(k)) + r"(?!\w)", str(v), s)
    s = re.sub(r"(\d)(?:st|nd|rd|th)\b", lambda m: m[0], s)
    s = re.sub(r"\b(\d[\d,]*)(st|nd|rd|th)\b", lambda m: ordinal(m[1].replace(",", "")), s)
    s = re.sub(r"(?:Rs\.?|₹)\s*(" + _N + ")", r"\1 rupees", s)
    s = re.sub(r"\$(" + _N + ")", r"\1 dollars", s)
    s = re.sub(r"\b(1[1-9]\d\d|20\d\d)\b(?![,.]?\d|\s*(?:%|people|×|\+|=|/))", lambda m: year(m[1]), s)
    s = re.sub(r"(?<![\d./])(\d{1,3})/(\d{1,3})(?![\d/])", lambda m: fraction(m[1], m[2]), s)
    s = re.sub(r"(?<=\d)\s*/\s*(?=\d)", " over ", s)
    s = re.sub(r"(?<![\w.,)])[-−](?=\d)", "minus ", s)
    s = re.sub(r"(?<=\d)\s*[-–]\s*(?=\d)", " to ", s)
    s = re.sub(_N, lambda m: number(m[0].rstrip(",")) + ("," if m[0].endswith(",") else ""), s)
    for k, v in SYMBOLS.items():
        s = s.replace(k, f" {v} ")
    s = re.sub(r"(?<=[a-z]) ?(" + "|".join(map(re.escape, UNITS)) + r")(?![\w/])", lambda m: " " + UNITS[m[1]], s) if re.search(r"\d\s*(?:" + "|".join(map(re.escape, UNITS)) + r")(?![\w/])", text) else s
    return re.sub(r"\s+([,.;:?!])", r"\1", re.sub(r"\s+", " ", s)).strip()


# ---------------------------------------------------------------- simple maths, read aloud

_GREEK = "alpha beta gamma delta epsilon varepsilon zeta eta theta iota kappa lambda mu nu xi pi rho sigma tau phi varphi chi psi omega".split()
_WORD = {"cdot": "times", "times": "times", "div": "divided by", "pm": "plus or minus", "le": "is at most", "leq": "is at most", "ge": "is at least", "geq": "is at least",
         "ne": "is not equal to", "neq": "is not equal to", "approx": "is about", "equiv": "is congruent to", "to": "goes to", "infty": "infinity", "mid": "given",
         "cap": "and", "cup": "or", "in": "is in", "sin": "sine", "cos": "cos", "tan": "tan", "log": "log", "ln": "log", "ldots": "and so on", "dots": "and so on",
         "cdots": "and so on", "Rightarrow": "so", "propto": "is proportional to", "det": "the determinant of", "circ": "degrees", "top": "transpose", "forall": "for every",
         "exists": "there is"}


def math(latex):
    """A reading of a short formula, or None when it is better seen than heard."""
    s = latex.strip()
    if len(s) > 60 or re.search(r"\\(begin|sum|int|prod|lim|underbrace|oint|binom|partial)|\\\\", s):
        return None
    s = re.sub(r"\\(left|right|displaystyle|,|;|!|quad|qquad|big|Big)(?![a-zA-Z])", " ", s)
    s = re.sub(r"\\(text|mathrm|mathbf|mathbb|operatorname|mathcal|hat|bar|vec)\s*\{([^{}]*)\}", r" \2 ", s)
    s = re.sub(r"\\mathbf\s*(\w)", r" \1 ", s)
    for _ in range(3):
        s = re.sub(r"\\[dt]?frac\s*\{\s*(\d+)\s*\}\s*\{\s*(\d+)\s*\}", lambda m: f" {m[1]}/{m[2]} ", s)
        s = re.sub(r"\\[dt]?frac\s*(\d)\s*(\d)", r" \1/\2 ", s)
        s = re.sub(r"\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}", r" \1 over \2 ", s)
        s = re.sub(r"\\sqrt\s*\{([^{}]*)\}", r" the square root of \1 ", s)
    s = re.sub(r"\b([A-Z])\s*\(([^()]*)\)", r"\1 of \2 ", s) if not re.search(r"\bP\s*\(", s) else re.sub(r"\bP\s*\(([^()]*)\)", r" the probability of \1 ", s)
    s = re.sub(r"\b([a-z])\s*\(([^()]*)\)", r"\1 of \2 ", s)
    s = re.sub(r"\^\{?2\}?(?!\d)", " squared ", s)
    s = re.sub(r"\^\{?3\}?(?!\d)", " cubed ", s)
    s = re.sub(r"\^\{?\\circ\}?", " degrees ", s)
    s = re.sub(r"\^\{([^{}]*)\}|\^(\w)", lambda m: f" to the {m[1] or m[2]} ", s)
    s = re.sub(r"_\{([^{}]*)\}|_(\w)", lambda m: f" {m[1] or m[2]} ", s)
    s = re.sub(r"!(?!=)", " factorial ", s)
    s = re.sub(r"(?<=\d)\s*-\s*|(?<=\w)\s*-\s*", " minus ", s)
    s = re.sub(r"^\s*-", "minus ", s)
    s = s.replace("\\%", "%").replace("|", " given " if "probability" in s else " ")

    def cmd(m):
        w = m[1]
        return f" {_WORD.get(w) or (w.replace('var', '') if w.lower().replace('var', '') in _GREEK or w in _GREEK else chr(0))} "
    s = re.sub(r"\\([a-zA-Z]+)", cmd, s)
    if "\0" in s or re.search(r"[\\{}&^_]", s):
        return None
    return re.sub(r"\s+", " ", s).strip()
