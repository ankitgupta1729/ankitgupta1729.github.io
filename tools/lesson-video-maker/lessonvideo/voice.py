"""The narration: your own recording, cleaned, cut and timed to the script, or a synthetic voice."""
import difflib
import functools
import hashlib
import os
import re

import numpy as np

from . import models, pronounce
from .media import RATE, read_audio, run, write_wav
from .speak import spoken

# Kokoro voices that suit English narration: name -> (number in the model, description)
VOICES = {"heart": (3, "warm, American"), "bella": (2, "bright, American"), "nicole": (6, "soft, American"), "michael": (16, "calm, American"),
          "fenrir": (14, "lively, American"), "puck": (18, "friendly, American"), "emma": (21, "clear, British"), "isabella": (22, "gentle, British"),
          "george": (26, "steady, British"), "fable": (25, "storyteller, British")}
EXT = (".wav", ".webm", ".m4a", ".mp3", ".ogg", ".flac", ".aac", ".mp4", ".opus", ".wma", ".mov")


class VoiceError(RuntimeError):
    pass


class Spoken:
    """The sound of one scene, and when each word of each sentence starts and ends."""

    def __init__(self, audio, times):
        self.audio, self.times = audio, times  # times: one list of (start, end) per sentence


# ---------------------------------------------------------------- listening

_ears = {}


def listener(say=print):
    if "r" not in _ears:
        import sherpa_onnx
        d = models.get("listen", say)
        _ears["r"] = sherpa_onnx.OfflineRecognizer.from_transducer(
            encoder=os.path.join(d, "encoder-epoch-99-avg-1.int8.onnx"), decoder=os.path.join(d, "decoder-epoch-99-avg-1.onnx"),
            joiner=os.path.join(d, "joiner-epoch-99-avg-1.int8.onnx"), tokens=os.path.join(d, "tokens.txt"), num_threads=min(4, os.cpu_count() or 2))
    return _ears["r"]


def level(x, hop=480):
    """Loudness in decibels for every 10 milliseconds at 48 kHz."""
    n = len(x) // hop
    if n == 0:
        return np.full(1, -120.0)
    e = np.sqrt(np.mean(x[:n * hop].reshape(n, hop).astype(np.float64) ** 2, axis=1))
    return 20 * np.log10(np.maximum(e, 1e-6))


def quiet_line(db):
    """The level under which this recording counts as silent."""
    lo, hi = np.percentile(db, 8), np.percentile(db, 92)
    return max(lo + 0.3 * (hi - lo), -65)


def stretches(x, min_gap=0.28, min_len=0.12):
    """The stretches of speech between silences, in seconds."""
    db = level(x)
    db = np.convolve(db, np.ones(5) / 5, "same")
    on = db > quiet_line(db)
    out, start, gap = [], None, 0
    for i, v in enumerate(on):
        if v:
            if start is None:
                start = i
            gap, last = 0, i
        elif start is not None:
            gap += 1
            if gap * 0.01 >= min_gap:
                out.append((start * 0.01, (last + 1) * 0.01))
                start = None
    if start is not None:
        out.append((start * 0.01, (last + 1) * 0.01))
    return [(a, b) for a, b in out if b - a >= min_len]


def hear(x, say=print):
    """The words heard in the sound, as (word, start, end)."""
    r = listener(say)
    parts, cur = [], None
    for a, b in stretches(x):
        if cur and b - cur[0] <= 18:
            cur[1] = b
        else:
            cur = [a, b]
            parts.append(cur)
    words = []
    for a, b in parts:
        t0 = max(0, a - 0.35)
        seg = x[int(t0 * RATE):int((b + 0.35) * RATE)]
        pk = np.abs(seg).max() or 1
        seg = np.concatenate([np.zeros(RATE // 5, np.float32), seg * (0.7 / pk), np.zeros(RATE // 3, np.float32)]).astype(np.float32)
        # sherpa's own resampler prints to the screen, so go to 16 kHz here
        seg = lowpass3(seg)[::3]
        st = r.create_stream()
        st.accept_waveform(16000, seg)
        r.decode_stream(st)
        toks, ts = st.result.tokens, st.result.timestamps
        for tok, s in zip(toks, ts):
            s = float(s) - 0.2 + t0
            if tok.startswith((" ", "▁")) or not words or words[-1][3] != a:
                words.append([tok.strip(" ▁"), s, s + 0.12, a])
            else:
                words[-1][0] += tok
                words[-1][2] = s + 0.12
    db = np.convolve(level(x), np.ones(5) / 5, "same")
    line = quiet_line(db)
    for k, v in enumerate(words):  # the first word after a silence is reported early, so move it to where the sound starts
        i, stop = max(0, int(v[1] * 100)), int((words[k + 1][1] - 0.04 if k + 1 < len(words) else v[1] + 1.5) * 100)
        while i < min(stop, len(db) - 4) and db[i:i + 4].min() <= line:
            i += 1
        if i < stop or k + 1 < len(words):
            v[1] = max(v[1], i / 100)
            v[2] = max(v[2], v[1] + 0.06)
    out = []
    for w, s, e, _ in words:
        w = re.sub(r"[^a-z']", "", w.lower())
        if w == "cent" and out and out[-1][0] == "per":
            out[-1] = ("percent", out[-1][1], e)
        elif w:
            out.append((w, max(0.0, s), e))
    return out


@functools.lru_cache(1)
def _lp():
    n = np.arange(-48, 49)
    h = np.sinc(n * 7400 * 2 / RATE) * np.hamming(97)
    return (h / h.sum()).astype(np.float32)


def lowpass3(x):
    return np.convolve(x, _lp(), "same")


# ---------------------------------------------------------------- matching what was heard to the script

@functools.lru_cache(100000)
def alike(a, b):
    if a == b:
        return 1.0
    if a[:1] != b[:1] and a[-2:] != b[-2:]:
        return 0.0
    r = difflib.SequenceMatcher(None, a, b, autojunk=False).ratio()
    return r if r >= 0.55 else 0.0


def sayable(sentence):
    """(word index, spoken word) for every word of a sentence."""
    out = []
    for i, w in enumerate(sentence.words):
        for s in re.split(r"[\s-]+", spoken(w, sentence.say)):
            s = re.sub(r"[^a-z']", "", s.lower().replace("’", "'"))
            if s:
                out.append((i, s))
    return out


def align(script, heard, ends=()):
    """For each script word, the number of the heard word it matches, or None.

    Works like a spelling checker over words. Skipping a run of heard words is cheap, because people repeat themselves and start again,
    and a later take of the same words wins over an earlier one. Skipping in the middle of a sentence costs more (`ends` holds the number of
    script words up to the end of each sentence), so that a sentence isn't patched together from two takes."""
    n, m = len(script), len(heard)
    if not n or not m:
        return [None] * n
    EXT_, SKIP, NEG = -0.02, -0.7, -1e9
    ends = set(ends)
    M = np.full((n + 1, m + 1), NEG)   # best score that ends with a match, or with a script word nobody said
    G = np.full((n + 1, m + 1), NEG)   # best score that ends while skipping heard words
    back = np.zeros((n + 1, m + 1), np.int8)
    gb = np.zeros((n + 1, m + 1), np.int8)
    M[0, 0] = 0
    G[0, 1:] = -0.02 * np.arange(1, m + 1)
    gb[0, 1:] = 1
    gb[0, 1] = 0
    sims = {}
    for i in range(1, n + 1):
        w = script[i - 1]
        if w not in sims:
            sims[w] = np.array([alike(w, h) for h in heard])
        s = sims[w]
        gain = np.where(s > 0, 2 * s - 0.3 + 0.0005 * np.arange(m) / m * 10, -1.2)
        best_prev = np.maximum(M[i - 1], G[i - 1])
        diag = np.full(m + 1, NEG)
        diag[1:] = best_prev[:-1] + gain
        up = best_prev + SKIP
        M[i] = np.maximum(diag, up)
        back[i] = np.where(diag >= up, 1, 2)
        g, row = NEG, M[i]
        OPEN = -0.6 if i in ends else -3.5
        for j in range(1, m + 1):
            a, b = row[j - 1] + OPEN, g + EXT_
            if a >= b:
                g, gb[i, j] = a, 0
            else:
                g, gb[i, j] = b, 1
            G[i, j] = g
    tail = np.maximum(M[n], G[n]) - 0.02 * np.arange(m, -1, -1)
    i, j = n, int(np.argmax(tail))
    gap = G[n, j] > M[n, j]
    out = [None] * n
    while i > 0:
        if gap:
            k = gb[i, j]
            j -= 1
            gap = k == 1
            continue
        if back[i, j] == 1:
            if alike(script[i - 1], heard[j - 1]) > 0:
                out[i - 1] = j - 1
            j -= 1
        i -= 1
        gap = G[i, j] > M[i, j]
    return out


def spread(words, a, b, say=None):
    """Word times by length, for when there is nothing better."""
    ln = np.array([max(2, len(spoken(w, say))) + (4 if w[-1] in ",;:" else 0) for w in words], float)
    e = np.concatenate([[0], np.cumsum(ln)]) / ln.sum() * (b - a) + a
    return [(float(e[i]), float(e[i + 1])) for i in range(len(words))]


def word_times(sentence, pairs, hit, heard, a, b):
    """(start, end) for every written word, filling in the ones that were not heard clearly."""
    n = len(sentence.words)
    t = [None] * n
    for (i, _), h in zip(pairs, hit):
        if h is not None:
            s, e = heard[h][1], heard[h][2]
            t[i] = (min(s, t[i][0]), max(e, t[i][1])) if t[i] else (s, e)
    i = 0
    while i < n:
        if t[i] is None:
            j = i
            while j < n and t[j] is None:
                j += 1
            lo = t[i - 1][1] if i else a
            hi = t[j][0] if j < n else b
            for k, v in enumerate(spread(sentence.words[i:j], lo, max(hi, lo + 0.05), sentence.say)):
                t[i + k] = v
            i = j
        else:
            i += 1
    last = a
    out = []
    for s, e in t:
        s = min(max(s, last), b)
        e = min(max(e, s + 0.02), max(b, s + 0.02))
        out.append((s, e))
        last = s
    return out


def match(pairs, heard):
    """Aligns several sentences at once. Gives one list for all their words."""
    return align([w for p in pairs for _, w in p], [h[0] for h in heard], np.cumsum([len(p) for p in pairs]).tolist())


# ---------------------------------------------------------------- joining

def soft(x, n=240):
    """Takes the click off both ends."""
    x = x.copy()
    n = min(n, len(x) // 2)
    if n:
        r = np.linspace(0, 1, n, dtype=np.float32)
        x[:n] *= r
        x[-n:] *= r[::-1]
    return x


def pause_after(s, i):
    """A natural pause after a sentence. People reading aloud stop for 0.2 to 1.4 seconds between sentences, longer after a long
    sentence, and for 0.4 to 1.8 seconds between paragraphs (Respectus Philologicus, article 17055). Never twice quite the same."""
    w = s.words[-1]
    p = 0.36 + 0.017 * min(len(s.words), 22)
    p += 0.22 if w[-1] == "?" else 0.28 if w.endswith(("...", "…")) else 0
    p += 0.4 if s.para_end else 0
    return p * (1 + 0.18 * np.sin(i * 2.4 + len(s.text))) + s.pause


def breathe(x, tm, words):
    """Gives the synthetic voice a little more time at commas and colons, which it tends to rush. Opens only real gaps in the sound."""
    db = np.convolve(level(x), np.ones(3) / 3, "same")
    cuts = []
    for i, w in enumerate(words[:-1]):
        if w[-1] in ",;:":
            a, b = int(tm[i][0] * 100), int(tm[i + 1][0] * 100) + 12
            k = a + int(np.argmin(db[a:b])) if b > a and b <= len(db) else None
            if k is not None and db[k] < db.max() - 32:
                cuts.append((i, k * 480, (0.2 if w[-1] != "," else 0.11) + 0.07 * np.sin(i * 1.9 + len(words))))
    parts, pos, shift, out = [], 0, 0.0, list(tm)
    for i, k, sec in cuts:
        parts += [soft(x[pos:k], 96), np.zeros(int(sec * RATE), np.float32)]
        pos, shift = k, shift + sec
        out = out[:i + 1] + [(a + sec, b + sec) for a, b in out[i + 1:]]
    return np.concatenate(parts + [soft(x[pos:], 96)]), out


def speakable(text):
    return any(ch.isalpha() and ord(ch) < 0x250 for ch in text)


def synthetic(script, cache, say=print, progress=None):
    """Narrates with the synthetic voice."""
    import sherpa_onnx
    name = str(script.meta["voice"]).lower()
    if name not in VOICES:
        raise VoiceError(f"There is no voice called '{name}'. Use 'me' for your own recording, or one of: {', '.join(VOICES)}.")
    sid = VOICES[name][0]
    british = sid >= 20
    os.makedirs(cache, exist_ok=True)
    use_ears = models.have("listen")
    P = functools.partial(os.path.join, models.get("voice", say))
    lex = P("lexicon-gb-en.txt" if british else "lexicon-us-en.txt")
    words = pronounce.wordlist(lex)
    ready, extra = {}, {}
    for sc in script.scenes:
        for s in sc.sentences:
            if not speakable(s.text):
                raise VoiceError(f"The synthetic voice reads English only, so it cannot read: {s.text[:60]}. Record this script in your own voice instead.")
            tx, ex = pronounce.prepare(s.spoken(), words, british)
            ready[id(s)] = (tx, ex)
            extra.update(ex)
    mine = os.path.join(cache, f"words-{name}.txt")
    pronounce.write_list(mine, extra)
    tts = None
    total, done, out = sum(len(s.sentences) for s in script.scenes), 0, []

    def say_it(text, ex, sp):
        """One stretch of speech, from the cache or freshly made, with the silence at its ends cut off."""
        nonlocal tts
        key = hashlib.sha1(f"v5|{name}|{sp:.4f}|{text}|{sorted(ex.items())}".encode()).hexdigest()[:20]
        f = os.path.join(cache, key + ".wav")
        if not os.path.exists(f):
            if tts is None:
                tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
                    kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(
                        model=P("model.onnx"), voices=P("voices.bin"), tokens=P("tokens.txt"), data_dir=P("espeak-ng-data"), dict_dir=P("dict"),
                        lexicon=",".join([mine, lex, P("lexicon-zh.txt")])),
                    num_threads=max(1, min(6, os.cpu_count() or 2)))))
            a = tts.generate(text, sid=sid, speed=sp)
            x = np.array(a.samples, np.float32)
            if len(x) < 2400:
                raise VoiceError(f"The synthetic voice could not read: {text[:80]}")
            write_wav(f + ".tmp.wav", x, a.sample_rate)
            write_wav(f + ".new", read_audio(f + ".tmp.wav"))
            os.remove(f + ".tmp.wav")
            os.replace(f + ".new", f)
        x = read_audio(f)
        db = level(x)
        on = np.nonzero(db > max(db.max() - 42, -60))[0]
        return x[max(0, on[0] * 480 - 1400):min(len(x), (on[-1] + 1) * 480 + 3000)]

    for sc in script.scenes:
        parts, times, at = [], [], 0.0
        for i, s in enumerate(sc.sentences):
            sp = float(script.meta["speed"]) * (0.95 + 0.025 * np.sin(done * 1.7 + len(s.text))) * (0.97 if s.words[-1][-1] == "?" else 1)
            x = soft(say_it(*ready[id(s)], sp))
            d = len(x) / RATE
            if use_ears:
                pr, hd = sayable(s), hear(x, say)
                tm = word_times(s, pr, align([w for _, w in pr], [h[0] for h in hd]), hd, 0.03, d - 0.06)
                x, tm = breathe(x, tm, s.words)
            else:
                tm = spread(s.words, 0.03, d - 0.06, s.say)
            times.append([(a + at, b + at) for a, b in tm])
            parts.append(x)
            at += len(x) / RATE
            wait = pause_after(s, i) if i < len(sc.sentences) - 1 else s.pause
            if wait:
                parts.append(np.zeros(int(wait * RATE), np.float32))
                at += len(parts[-1]) / RATE
            done += 1
            if progress:
                progress(done / total)
        out.append(Spoken(np.concatenate(parts), times))
    return out


# ---------------------------------------------------------------- your own recording

def find_recordings(folder, n):
    """One file per scene from the recorder, or one file for the whole video."""
    d = os.path.join(folder, "recordings")
    files = sorted(os.listdir(d)) if os.path.isdir(d) else []
    per = {}
    for f in files:
        m = re.fullmatch(r"scene-0*(\d+)", os.path.splitext(f)[0])
        if m and f.lower().endswith(EXT):
            per[int(m[1])] = os.path.join(d, f)
    one = [os.path.join(x, f) for x in (folder, d) if os.path.isdir(x) for f in sorted(os.listdir(x)) if re.fullmatch(r"(narration|voice)", os.path.splitext(f)[0]) and f.lower().endswith(EXT)]
    return {k: v for k, v in per.items() if k <= n}, (one[0] if one else None)


def clean(path, out):
    """Takes out rumble and, where there is any, steady background noise. The timing stays the same.

    Many phones and websites already take the noise out while recording. Doing it twice makes a real voice sound like a machine, so a
    recording whose gaps are already silent is left as it is."""
    raw = read_audio(path)
    done = np.mean(level(raw) < -75) > 0.04
    run(["-v", "error", "-i", path, "-vn", "-ac", "1", "-ar", RATE, "-af", "highpass=f=60" + ("" if done else ",afftdn=nr=8:nt=w:tn=1"), out])
    return read_audio(out)


def grow(db, line, a, b, lo, hi):
    """Moves the ends of a sentence out to the nearest silence, so no word is clipped."""
    i, j = int(a * 100), int(b * 100)
    while i > int(lo * 100) and i < len(db) and db[i] > line:
        i -= 1
    while j < min(int(hi * 100), len(db) - 1) and db[j] > line:
        j += 1
    return max(lo, i / 100 - 0.05), min(hi, j / 100 + 0.09)


def room(x, db):
    """Half a second of the room with nobody speaking, to lay under the pauses."""
    n = 50
    if len(db) < n + 2:
        return np.zeros(RATE // 2, np.float32)
    if np.mean(db < -75) > 0.04:  # the recorder already silences the gaps, so the pauses are silent too
        return np.zeros(RATE // 2, np.float32)
    m = np.convolve(db, np.ones(n) / n, "valid")
    i = int(np.argmin(np.where(m < -75, 0, m)))
    if db[i:i + n].max() > quiet_line(db):  # nobody stopped for half a second, so there is no bare room to borrow
        return np.zeros(RATE // 2, np.float32)
    return x[i * 480:(i + n) * 480]


def fill_pause(tone, sec):
    n = int(sec * RATE)
    if n <= 0:
        return np.zeros(0, np.float32)
    f = min(2400, len(tone) // 4)
    out, pos = np.zeros(n + len(tone), np.float32), 0
    r = np.linspace(0, 1, f, dtype=np.float32)
    t = tone.copy()
    t[:f] *= np.sqrt(r)
    t[-f:] *= np.sqrt(r[::-1])
    while pos < n:
        out[pos:pos + len(t)] += t[:len(out) - pos]
        pos += len(t) - f
    return soft(out[:n], 480)


def cut(x, sents, pairs, hit, heard, warn, where):
    """Keeps the good take of each sentence, and drops coughs, false starts and long waits between them."""
    db = level(x)
    line = quiet_line(db)
    tone = room(x, db)
    found, k = [], 0
    for s, pr in zip(sents, pairs):
        h = [v for v in hit[k:k + len(pr)] if v is not None]
        found.append((hit[k:k + len(pr)], h))
        k += len(pr)
    total = len(x) / RATE
    parts, times, at, prev_end, prev_h, missing = [], [], 0.0, None, None, []
    spans = []
    for s, pr, (hh, h) in zip(sents, pairs, found):
        if len(h) < max(1, 0.34 * len(pr)):
            spans.append(None)
        else:
            spans.append([heard[h[0]][1], heard[h[-1]][2], h[0], h[-1]])
    for i, s in enumerate(sents):
        sp = spans[i]
        if sp is None:
            missing.append(s.text)
            times.append(None)
            continue
        nx = next((q for q in spans[i + 1:] if q), None)
        lo = heard[sp[2] - 1][2] + 0.02 if sp[2] > 0 else 0.0
        hi = heard[sp[3] + 1][1] - 0.02 if sp[3] + 1 < len(heard) else total
        a, b = grow(db, line, sp[0], sp[1], min(lo, sp[0]), max(hi, sp[1]))
        if prev_end is not None:
            junk = sp[2] - prev_h > 1
            want = pause_after(sents[i - 1], i)
            real = a - prev_end
            # the speaker's own pause is part of how they talk, so it stays unless something had to be cut out of it
            g = want if junk or real > 1.8 or real < 0 else max(real, 0.12 + sents[i - 1].pause)
            p = fill_pause(tone, g)
            parts.append(p)
            at += len(p) / RATE
        tm = word_times(s, pairs[i], found[i][0], heard, a, b)
        # a false start inside the sentence: words that were said but are not in the script
        drop, last, lastk = [], None, 0
        for k, h in enumerate(found[i][0]):
            if h is None:
                continue
            if last is not None and (h - last - 1) - (k - lastk - 1) >= 3:
                u = min(heard[last][2] + 0.04, heard[last + 1][1])
                v = heard[h][1] - 0.04
                if v - u > 0.5:
                    drop.append((u, v))
            last, lastk = h, k
        pos, mv = a, []
        for u, v in drop + [(b, b)]:
            seg = soft(x[int(pos * RATE):int(u * RATE)], 300)
            mv.append((pos, u, at - pos))
            parts.append(seg)
            at += len(seg) / RATE
            if v < b:
                g = fill_pause(tone, 0.14)
                parts.append(g)
                at += len(g) / RATE
            pos = v

        def moved(t):
            for p0, p1, d in mv:
                if t <= p1:
                    return max(t, p0) + d
            return t + mv[-1][2]
        times.append([(moved(u), max(moved(v), moved(u) + 0.02)) for u, v in tm])
        prev_end, prev_h = b, sp[3]
    if missing:
        if len(missing) == len(sents):
            raise VoiceError(f"{where}: the recording does not match the script. Record it again, reading the words on the screen.")
        warn(f"{where}: not heard clearly, so left out of the sound: " + " / ".join(m[:70] for m in missing))
        last = 0.0
        for i, t in enumerate(times):
            if t is None:
                times[i] = [(last, last)] * len(sents[i].words)
            else:
                last = t[-1][1]
    return Spoken(np.concatenate(parts), times)


def by_pauses(x, sents):
    """For a language the listener does not know: the longest pauses are taken as the ends of sentences."""
    st = stretches(x, 0.2)
    if not st:
        raise VoiceError("No speech was found in the recording.")
    gaps = sorted(range(len(st) - 1), key=lambda i: st[i][1] - st[i + 1][0])[:len(sents) - 1]
    a, b = st[0][0], st[-1][1]
    if len(gaps) == len(sents) - 1:
        cuts = sorted(gaps)
        bounds = list(zip([a] + [st[i + 1][0] for i in cuts], [st[i][1] for i in cuts] + [b]))
    else:
        bounds = spread([s.text + "." for s in sents], a, b)
    t0 = max(0, a - 0.1)
    return Spoken(soft(x[int(t0 * RATE):int((b + 0.15) * RATE)]), [spread(s.words, p - t0, q - t0, s.say) for s, (p, q) in zip(sents, bounds)])


def recorded(script, folder, cache, say=print, warn=print, progress=None):
    """Narrates with your own recording."""
    n = len(script.scenes)
    per, one = find_recordings(folder, n)
    os.makedirs(cache, exist_ok=True)
    english = all(speakable(s.text) for sc in script.scenes for s in sc.sentences)
    if len(per) < n and not (one and not per):
        miss = [f"{i + 1} ({script.scenes[i].name})" for i in range(n) if i + 1 not in per]
        raise VoiceError("Your voice is missing for scene " + ", ".join(miss) + ". Record it in the Record step, or put one sound file called narration next to the script.")
    out = []
    if per:
        for i, sc in enumerate(script.scenes):
            x = clean(per[i + 1], os.path.join(cache, f"clean-{i + 1:02d}.wav"))
            if english:
                pairs = [sayable(s) for s in sc.sentences]
                heard = hear(x, say)
                hit = match(pairs, heard)
                out.append(cut(x, sc.sentences, pairs, hit, heard, warn, f"Scene {i + 1}, {sc.name}"))
            else:
                out.append(by_pauses(x, sc.sentences))
            if progress:
                progress((i + 1) / n)
        return out
    if not english:
        raise VoiceError("One long recording can only be matched to an English script. For another language, record scene by scene in the Record step.")
    x = clean(one, os.path.join(cache, "clean-all.wav"))
    heard = hear(x, say)
    if progress:
        progress(0.6)
    sents = [s for sc in script.scenes for s in sc.sentences]
    pairs = [sayable(s) for s in sents]
    hit = match(pairs, heard)
    k = a = 0
    for i, sc in enumerate(script.scenes):
        m = len(sc.sentences)
        size = sum(len(p) for p in pairs[a:a + m])
        out.append(cut(x, sc.sentences, pairs[a:a + m], hit[k:k + size], heard, warn, f"Scene {i + 1}, {sc.name}"))
        k, a = k + size, a + m
        if progress:
            progress(0.6 + 0.4 * (i + 1) / n)
    return out
