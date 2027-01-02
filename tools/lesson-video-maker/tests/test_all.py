"""Quick checks. Run with the program's own Python: .venv/bin/python tests/test_all.py (Windows: .venv\\Scripts\\python.exe tests\\test_all.py)"""
import os
import sys
import tempfile
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
from lessonvideo import models, pronounce, render, script, speak, visuals, voice  # noqa: E402
from lessonvideo.draw import MathBox, Theme  # noqa: E402

GOOD = "# One\nHello there. {1} A point.\n\n```show\ntype: points\nitems: [\"a\"]\n```\n"


class Words(unittest.TestCase):
    def test_numbers_are_read_as_people_say_them(self):
        for a, b in {"9,900 people": "nine thousand nine hundred people", "1/6": "one sixth", "16.7%": "sixteen point seven percent", "the 2nd": "the second",
                     "in 1763": "in seventeen sixty-three", "20 km/h": "twenty kilometres an hour", "-5": "minus five"}.items():
            self.assertEqual(speak.spoken(a), b)

    def test_a_word_missing_from_the_list_still_gets_sounds(self):
        ws = {"make": "m ˌ A k", "box": "b ˈ ɑ k s", "stop": "s t ˈ ɑ p"}
        self.assertEqual(pronounce.sounds("makes", ws), "m ˌ A k s")
        self.assertEqual(pronounce.sounds("boxes", ws), "b ˈ ɑ k s ᵻ z")
        self.assertEqual(pronounce.sounds("stopped", ws), "s t ˈ ɑ p t")
        self.assertTrue(pronounce.sounds("Ramanujan", ws))


class Matching(unittest.TestCase):
    def test_the_last_good_take_wins(self):
        want = "the test is good but not perfect".split()
        said = "the test is um the test is good but not perfect".split()
        self.assertEqual(voice.align(want, said, [len(want)]), [4, 5, 6, 7, 8, 9, 10])

    def test_a_word_nobody_said_is_left_empty(self):
        self.assertEqual(voice.align("one big dog".split(), "one dog".split(), [3]), [0, None, 1])


class Scripts(unittest.TestCase):
    def test_marks_and_sentences(self):
        s = script.parse(GOOD)
        self.assertEqual([x.text for x in s.scenes[0].sentences], ["Hello there.", "A point."])
        self.assertEqual(s.scenes[0].sentences[1].cues, {0: 1})

    def test_mistakes_are_explained(self):
        for bad, words in ((GOOD.replace("{1}", "{2}"), "only 1 step"), (GOOD.replace("points", "pints"), "no visual called"), ("hello", "start a scene"),
                           ("---\ncolour: red\n---\n" + GOOD, "not a setting"), (GOOD.replace('["a"]', '["a"'), "could not be read")):
            with self.assertRaises((script.ScriptError, visuals.SpecError)) as e:
                render.check(script.parse(bad))
            self.assertIn(words, str(e.exception))

    def test_a_plot_runs_only_maths(self):
        for f in ("__import__('os')", "x.real", "open('a')", "[1 for i in x]"):
            with self.assertRaises(visuals.SpecError):
                visuals.function(f)

    def test_a_picture_must_say_where_it_is_from(self):
        with self.assertRaises(visuals.SpecError):
            visuals.make(dict(type="picture", file="a.jpg"), (0, 0, 100, 100), Theme())

    def test_examples_have_no_mistakes(self):
        for n in ("bayes", "gallery"):
            d = os.path.join(ROOT, "examples", n)
            with open(os.path.join(d, "script.md"), encoding="utf-8") as f:
                for size in ("1080p", "tall", "square"):
                    f.seek(0)
                    s = script.parse(f.read(), d)
                    s.meta["size"] = size
                    render.check(s)

    def test_formulas(self):
        for m in (r"\frac12", r"A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}", r"\color{coral}{x} \le \sqrt2", r"\begin{cases} 1 & x>0 \\ 0 & x \le 0 \end{cases}"):
            self.assertGreater(MathBox(m, 50, 0xFF000000, Theme()).w, 10)


@unittest.skipUnless(models.have("voice") and models.have("listen"), "the speech models are not downloaded yet")
class Whole(unittest.TestCase):
    def test_script_to_video_and_back(self):
        with tempfile.TemporaryDirectory() as d:
            s = script.parse("---\nvoice: heart\nsize: 720p\n---\n" + GOOD, d)
            s.meta["title"] = "Test"
            out = os.path.join(d, "a.mp4")
            plan = render.make_video(s, out, say=lambda m: None, workers=2, want="cpu")
            heard = [w for w, _, _ in voice.hear(voice.read_audio(out))]
            self.assertIn("hello", heard)
            self.assertIn("synthetic", plan["scenes"][-1]["notes"][0])
            os.makedirs(os.path.join(d, "recordings"))
            os.replace(out, os.path.join(d, "recordings", "scene-01.mp4"))  # now as if a person had recorded it
            s.meta["voice"] = "me"
            plan = render.make_video(s, out, say=lambda m: None, workers=2, want="cpu")
            self.assertFalse(plan["synth"])
            self.assertTrue(os.path.getsize(out) > 20000)


if __name__ == "__main__":
    unittest.main()
