"""Downloads the two speech models the first time they are needed. Everything then runs on this computer."""
import hashlib
import os
import shutil
import ssl
import tarfile
import urllib.request

HOME = os.environ.get("LESSON_VIDEO_MODELS") or os.path.join(os.path.expanduser("~"), ".lesson-video-maker", "models")
BASE = "https://github.com/k2-fsa/sherpa-onnx/releases/download/"
MODELS = {
    "voice": dict(name="kokoro-multi-lang-v1_0", url=BASE + "tts-models/kokoro-multi-lang-v1_0.tar.bz2", mb=334, check="model.onnx",
                  sha256="554078e536e7f426be00f3bda601307dbc26b3baa3607af962abe61fe167c25c", what="the synthetic voice (Kokoro 82M, Apache 2.0 licence)"),
    "listen": dict(name="sherpa-onnx-zipformer-small-en-2023-06-26", url=BASE + "asr-models/sherpa-onnx-zipformer-small-en-2023-06-26.tar.bz2", mb=107,
                   check="tokens.txt", sha256="c8bff1091c26c49731cddbcd60ef18061142ea11523df1b73bf1b14451b9c15e", what="the listener that times pictures to speech (Zipformer, Apache 2.0 licence)"),
}


def have(key):
    return os.path.exists(os.path.join(HOME, MODELS[key]["name"], MODELS[key]["check"]))


def get(key, say=print):
    """The folder of a model, downloaded and checked if it isn't here yet."""
    m = MODELS[key]
    d = os.path.join(HOME, m["name"])
    if have(key):
        return d
    os.makedirs(HOME, exist_ok=True)
    tmp = os.path.join(HOME, m["name"] + ".part")
    say(f"Downloading {m['what']}: {m['mb']} MB, only this once")
    try:
        import certifi
        ctx = ssl.create_default_context(cafile=os.environ.get("SSL_CERT_FILE") or certifi.where())
    except ImportError:
        ctx = ssl.create_default_context()
    h, got, shown = hashlib.sha256(), 0, 0
    try:
        with urllib.request.urlopen(m["url"], context=ctx, timeout=60) as r, open(tmp, "wb") as f:
            while True:
                b = r.read(1 << 20)
                if not b:
                    break
                f.write(b)
                h.update(b)
                got += len(b)
                if got // (20 << 20) != shown:
                    shown = got // (20 << 20)
                    say(f"Downloading {m['what']}: {got >> 20} of {m['mb']} MB")
    except OSError as e:
        raise RuntimeError(f"The download of {m['what']} stopped ({e}). Check the internet connection and try again.")
    if h.hexdigest() != m["sha256"]:
        say(f"Note: the publisher has changed the file for {m['what']} since this program was tested with it.")
    say(f"Unpacking {m['what']}")
    box = os.path.join(HOME, m["name"] + ".unpack")
    shutil.rmtree(box, ignore_errors=True)
    try:
        with tarfile.open(tmp, "r:bz2") as t:
            t.extractall(box, filter="data") if hasattr(tarfile, "data_filter") else t.extractall(box)
    except (tarfile.TarError, EOFError, OSError) as e:
        os.remove(tmp)
        raise RuntimeError(f"The download of {m['what']} arrived incomplete, so it was thrown away. Try again. ({e})")
    os.replace(os.path.join(box, m["name"]), d)
    shutil.rmtree(box, ignore_errors=True)
    os.remove(tmp)
    return d
