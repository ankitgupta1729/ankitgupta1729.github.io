"""Commands: python -m lessonvideo app | make SCRIPT | check SCRIPT | look SCRIPT | draft LESSON"""
import argparse
import json
import os
import sys


def main():
    for s in (sys.stdout, sys.stderr):
        try:
            s.reconfigure(encoding="utf-8", errors="replace", line_buffering=True)
        except Exception:
            pass
    p = argparse.ArgumentParser(prog="lessonvideo", description="Turns a lesson or a script into a finished explainer video.")
    sub = p.add_subparsers(dest="cmd")
    a = sub.add_parser("app", help="open the program in your browser")
    a.add_argument("--port", type=int, default=8642)
    a.add_argument("--projects", help="the folder that holds your videos")
    a.add_argument("--no-browser", action="store_true")
    a = sub.add_parser("make", help="make a video from a script")
    a.add_argument("script")
    a.add_argument("-o", "--out")
    a.add_argument("--voice")
    a.add_argument("--size")
    a.add_argument("--theme")
    a.add_argument("--workers", type=int)
    a.add_argument("--encoder", choices=["auto", "cpu"], default="auto")
    a.add_argument("--json", action="store_true", help=argparse.SUPPRESS)
    a.add_argument("--stop-file", help=argparse.SUPPRESS)
    a = sub.add_parser("check", help="look for mistakes in a script")
    a.add_argument("script")
    a = sub.add_parser("look", help="save a still picture of every scene")
    a.add_argument("script")
    a = sub.add_parser("draft", help="make a first script from a Polymath lesson")
    a.add_argument("lesson", help="a lesson's address, its short name, or a file")
    a.add_argument("-o", "--out")
    o = p.parse_args()
    if not o.cmd:
        o = p.parse_args(["app"])
    from .script import ScriptError, parse
    from .visuals import SpecError
    from .voice import VoiceError
    try:
        if o.cmd == "app":
            from .app import serve
            serve(o.port, o.projects, not o.no_browser)
        elif o.cmd == "draft":
            from .lesson import draft
            name, text, files = draft(o.lesson)
            out = o.out or os.path.join(name, "script.md")
            os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
            with open(out, "w", encoding="utf-8") as f:
                f.write(text)
            for k, v in files.items():
                with open(os.path.join(os.path.dirname(os.path.abspath(out)), k), "w", encoding="utf-8") as f:
                    f.write(v)
            print(f"Wrote {out}. Read it, make it sound like you, then record it.")
        else:
            with open(o.script, encoding="utf-8") as f:
                s = parse(f.read(), os.path.dirname(os.path.abspath(o.script)))
            from . import render
            if o.cmd == "check":
                render.check(s)
                n = sum(len(x.words) for c in s.scenes for x in c.sentences)
                print(f"No mistakes found: {len(s.scenes)} scenes, {n} words, about {max(1, round(n / 145))} min.")
            elif o.cmd == "look":
                d = os.path.join(s.folder, "looks")
                os.makedirs(d, exist_ok=True)
                for i in range(len(s.scenes)):
                    render.poster(s, os.path.join(d, f"scene-{i + 1:02d}.png"), i)
                print(f"Saved {len(s.scenes)} pictures in {d}")
            else:
                for k in ("voice", "size", "theme"):
                    if getattr(o, k):
                        s.meta[k] = getattr(o, k)
                out = o.out or os.path.join(s.folder, "".join(c if c.isalnum() or c in " -_" else "" for c in s.meta["title"]).strip()[:80] + ".mp4")
                last = [-1]
                tell = lambda **k: print(json.dumps(k, ensure_ascii=False))

                def prog(f):
                    if int(f * (200 if o.json else 20)) != last[0]:
                        last[0] = int(f * (200 if o.json else 20))
                        tell(progress=round(f, 3)) if o.json else print(f"  {int(f * 100)}%")
                kw = dict(progress=prog, workers=o.workers, want=o.encoder)
                if o.json:
                    kw.update(say=lambda m: tell(say=m), warn=lambda m: tell(warn=m), stopped=lambda: bool(o.stop_file) and os.path.exists(o.stop_file))
                render.make_video(s, out, **kw)
                print(out)
    except (ScriptError, SpecError, VoiceError, RuntimeError, FileNotFoundError) as e:
        print(f"\nStopped: {e}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
