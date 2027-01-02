"""Tells the synthetic voice how to say words that its own word list does not have, so that none is skipped."""
import ctypes
import functools
import os
import re

# The little words as people say them inside a sentence, not one by one
WEAK = {"a": "ɐ", "the": "ð ə", "thee": "ð i"}
LETTERS = {"a": "ˈ A", "b": "b ˈ i", "c": "s ˈ i", "d": "d ˈ i", "e": "ˈ i", "f": "ˈ ɛ f", "g": "ʤ ˈ i", "h": "ˈ A ʧ", "i": "ˈ I", "j": "ʤ ˈ A", "k": "k ˈ A", "l": "ˈ ɛ l",
           "m": "ˈ ɛ m", "n": "ˈ ɛ n", "o": "ˈ O", "p": "p ˈ i", "q": "k j ˈ u", "r": "ˈ ɑ ɹ", "s": "ˈ ɛ s", "t": "t ˈ i", "u": "j ˈ u", "v": "v ˈ i", "w": "d ˈ ʌ b ᵊ l j u",
           "x": "ˈ ɛ k s", "y": "w ˈ I", "z": "z ˈ i"}
# eSpeak's way of writing sounds -> the voice's way
E2K = [("d^ʒ", "ʤ"), ("t^ʃ", "ʧ"), ("dʒ", "ʤ"), ("tʃ", "ʧ"), ("^", ""), ("eɪ", "A"), ("aɪ", "I"), ("aʊ", "W"), ("ɔɪ", "Y"), ("oʊ", "O"), ("əʊ", "Q"), ("ɛɹ", "ɛɹ"),
       ("əl", "ᵊl"), ("ɚ", "əɹ"), ("ɝ", "ɜɹ"), ("ɜː", "ɜɹ"), ("ɹɹ", "ɹ"), ("ᵻ", "ɪ"), ("ɐ", "ə"), ("r", "ɹ"), ("g", "ɡ"), ("x", "k"), ("ʔ", "t"), ("ɬ", "l"), ("ː", ""), ("\u0329", ""), ("-", ""), ("_", "")]


@functools.lru_cache(2)
def wordlist(path):
    out = {}
    with open(path, encoding="utf-8") as f:
        for line in f:
            w, _, p = line.rstrip("\n").partition(" ")
            out.setdefault(w, p)
    return out


@functools.lru_cache(1)
def _espeak():
    import espeakng_loader
    lib = ctypes.CDLL(espeakng_loader.get_library_path())
    lib.espeak_TextToPhonemes.restype = ctypes.c_char_p
    lib.espeak_TextToPhonemes.argtypes = [ctypes.POINTER(ctypes.c_char_p), ctypes.c_int, ctypes.c_int]
    d = espeakng_loader.get_data_path()
    for p in (os.path.dirname(d), d):
        if lib.espeak_Initialize(2, 0, os.fsencode(p), 0x8000) > 0:
            return lib
    return None


def guess(word, british=False):
    """A pronunciation worked out from the spelling."""
    try:
        lib = _espeak()
    except Exception:
        lib = None
    if not lib:
        return None
    if lib.espeak_SetVoiceByName(b"en-gb-x-rp" if british else b"en-us") != 0:
        return None  # eSpeak crashes when asked to read with no voice set
    s = ctypes.c_char_p(word.encode("utf-8"))
    r = lib.espeak_TextToPhonemes(ctypes.byref(s), 1, 0x02)
    p = (r or b"").decode("utf-8", "ignore").strip()
    p = re.sub(r"\([a-z-]+\)", "", p).replace(" ", "")
    for a, b in E2K:
        p = p.replace(a, b)
    return " ".join(p) or None


def ending(base, kind):
    """Adds the sound of -s or -ed to a word."""
    last = base.split()[-1]
    if kind == "s":
        return base + (" ᵻ z" if last in "szʃʒʧʤ" else " s" if last in "ptkfθ" else " z")
    return base + (" ᵻ d" if last in "td" else " t" if last in "pkfθsʃʧ" else " d")


def sounds(word, words, british=False):
    """The sounds of a word that is not in the list."""
    w = word.lower()
    for suf, kind, cuts in (("'s", "s", [""]), ("s'", "s", [""]), ("ies", "s", ["y"]), ("es", "s", ["e", ""]), ("s", "s", [""]), ("ied", "d", ["y"]), ("ed", "d", ["e", ""])):
        if w.endswith(suf) and len(w) > len(suf) + 1:
            stem = w[:-len(suf)]
            for c in cuts + ([None] if suf == "ed" and len(stem) > 2 and stem[-1] == stem[-2] else []):
                b = stem[:-1] if c is None else stem + c
                if b in words and len(b) > 1:
                    return ending(words[b], kind)
            if suf in ("'s", "s'"):
                b = sounds(stem, words, british)
                return ending(b, "s") if b else None
    if w.endswith("ing") and len(w) > 5:
        stem = w[:-3]
        for b in (stem + "e", stem, stem[:-1] if stem[-1] == stem[-2] else stem):
            if b in words:
                return words[b] + " ɪ ŋ"
    if word.isupper() and 1 < len(word) <= 5 or not re.search(r"[aeiouy]", w):
        return " ".join(LETTERS[c] for c in w if c in LETTERS)
    return guess(w, british)


def prepare(text, words, british=False):
    """Returns the text ready for the voice, and the extra words it needs: {word: sounds}."""
    text = text.replace("’", "'")
    text = re.sub(r"\b([Tt])he(?=\s+[aeiouAEIOU])(?!\s+(?:one|once|uni|use|usu|eu|Eu|Uni))", r"\1hee", text)
    extra = {}

    def one(m):
        w = m[0].strip("'")
        if not w:
            return ""
        low = w.lower()
        if w.isupper() and len(w) > 1:  # an acronym that is not a common word gets its own entry, so that IIT is not read as a word
            if low not in words or len(low) <= 3:
                extra[low + "q"] = sounds(w, {}, british) or ""
                return low + "q"
        if low in WEAK or low in words:
            return w
        p = sounds(w, words, british)
        if p:
            extra[low] = p
        return w
    out = re.sub(r"[A-Za-z']+", one, re.sub(r"(?<=[A-Za-z])-(?=[A-Za-z])", " ", text))
    return out, {k: v for k, v in extra.items() if v}


def write_list(path, extra):
    with open(path, "w", encoding="utf-8") as f:
        for k, v in {**WEAK, **extra}.items():
            f.write(f"{k} {v}\n")
