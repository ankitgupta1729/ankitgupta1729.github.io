"""Finds ffmpeg, reads and writes sound, and takes clips apart."""
import hashlib
import json
import os
import re
import shutil
import subprocess
import wave

import numpy as np

RATE = 48000
NOWIN = {"creationflags": 0x08000000} if os.name == "nt" else {}


def ffmpeg():
    """The copy of ffmpeg that comes with imageio-ffmpeg, or the one already on this computer."""
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        f = shutil.which("ffmpeg")
        if f:
            return f
        raise RuntimeError("ffmpeg was not found. Run the start file again, or install ffmpeg.")


def run(args, **kw):
    r = subprocess.run([ffmpeg(), "-hide_banner", "-nostdin", "-y", *map(str, args)], capture_output=True, **NOWIN, **kw)
    if r.returncode:
        tail = r.stderr.decode("utf-8", "replace").strip().splitlines()[-4:]
        raise RuntimeError("ffmpeg could not finish a step:\n" + "\n".join(tail))
    return r


def read_audio(path, rate=RATE):
    """Any sound file as one channel of numbers from -1 to 1."""
    r = run(["-v", "error", "-i", path, "-vn", "-ac", "1", "-ar", rate, "-f", "f32le", "-"])
    return np.frombuffer(r.stdout, "<f4").astype(np.float32)


def write_wav(path, x, rate=RATE):
    x = np.clip(np.nan_to_num(x), -1, 1)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(rate)
        w.writeframes((x * 32767).astype("<i2").tobytes())


def loudness(path):
    r = run(["-i", path, "-af", "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"])
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", r.stderr.decode("utf-8", "replace"))
    return json.loads(m[0])


def clip_frames(path, folder, width):
    """Takes a clip apart into pictures once, and remembers them."""
    st = os.stat(path)
    key = hashlib.sha1(f"{os.path.abspath(path)}{st.st_mtime_ns}{st.st_size}{width}".encode()).hexdigest()[:16]
    d = os.path.join(folder, ".cache", "clip-" + key)
    if not os.path.exists(os.path.join(d, "done")):
        os.makedirs(d, exist_ok=True)
        run(["-v", "error", "-i", path, "-an", "-vf", f"fps=30,scale='min({width},iw)':-2", "-q:v", "3", os.path.join(d, "%06d.jpg")])
        open(os.path.join(d, "done"), "w").close()
    fr = sorted(os.path.join(d, f) for f in os.listdir(d) if f.endswith(".jpg"))
    if not fr:
        raise RuntimeError(f"No pictures could be read from {os.path.basename(path)}.")
    return fr, 30


_enc = {}


def encoder(want="auto"):
    """A fast encoder on the graphics card if one works, else x264 on the processor."""
    if want in _enc:
        return _enc[want]
    tries = {"h264_nvenc": ["-preset", "p6", "-rc", "vbr", "-cq", "19", "-b:v", "0"], "h264_videotoolbox": ["-q:v", "65"], "h264_qsv": ["-global_quality", "20"],
             "h264_amf": ["-quality", "quality", "-rc", "cqp", "-qp_i", "19", "-qp_p", "21"]}
    cpu = ("libx264", ["-preset", "medium", "-crf", "18", "-tune", "animation"])
    got = cpu
    if want == "auto":
        for n, a in tries.items():
            r = subprocess.run([ffmpeg(), "-hide_banner", "-v", "error", "-f", "lavfi", "-i", "color=c=blue:s=1280x720:r=30:d=0.3", "-pix_fmt", "yuv420p", "-c:v", n, *a, "-f", "null", "-"],
                               capture_output=True, **NOWIN)
            if r.returncode == 0:
                got = (n, a)
                break
    _enc[want] = got
    return got
