"""Copies the compiled Madrigal demo into public/apps/madrigal and makes it work from any folder.
Usage: python3 scripts/import-madrigal.py <path to madrigal-influence-demo/site>
Changes made to the original build: relative paths, the site's own fonts and theme, and higher text contrast."""
import json, pathlib, re, shutil, sys
src, out = pathlib.Path(sys.argv[1]), pathlib.Path(__file__).resolve().parent.parent / "public/apps/madrigal"
shutil.rmtree(out, ignore_errors=True)
shutil.copytree(src, out)
B = "/madrigal-influence-demo/"
for f in out.rglob("*.html"):
    up = "../" * (len(f.relative_to(out).parts) - 1) or "./"
    s = f.read_text()
    s = re.sub(r'\s*<link rel="preconnect"[^>]*>', "", s)
    s = re.sub(r'\s*<link\s+rel="stylesheet"\s+href="https://fonts\.googleapis[^>]*>', "", s)
    s = s.replace(B, up).replace("</head>", f'  <link rel="stylesheet" href="{up}house.css">\n  </head>')
    f.write_text(s)
for f in list(out.glob("assets/*.js")) + list(out.glob("assets/*.mjs")):
    s = f.read_text()
    n = re.sub(r'"' + re.escape(B) + r'([^"]*)"', lambda m: "(window.__mb+%s)" % json.dumps(m[1]), s)
    if n != s:
        f.write_text(n)
    assert B not in n, f
boot = out / "theme-boot.js"
s = boot.read_text()
s = s.replace("(function () {", "// The folder this build is served from.\nwindow.__mb = new URL('.', document.currentScript.src).pathname;\n(function () {", 1)
# Follow the theme chosen on the site around it.
s = s.replace("var stored =", "var site = null;\n    try { site = localStorage.getItem('theme'); } catch (e) {}\n    var stored =", 1).replace("? cookie('madrigal_theme') : null;", "? cookie('madrigal_theme') : site;", 1)
assert "site;" in s
boot.write_text(s)
(out / "house.css").write_text("""/* The site's fonts under the names this build asks for, and clearer secondary text. */
@font-face { font-family: "Inter"; src: url(../shared/fonts/hanken.woff2) format("woff2"); font-weight: 100 900; font-display: swap; }
@font-face { font-family: "Playfair Display"; src: url(../shared/fonts/literata.woff2) format("woff2"); font-weight: 200 900; font-display: swap; }
:root { --muted: #565b68; --faint: #666b78; }
[data-theme="dark"] { --muted: #a9aeba; --faint: #969ba8; }
.badge--new { background: #0b7269; }
[data-theme="dark"] .eyebrow { color: #ff8f78; }
.pathway__handoff--slow { background: #b93a27; }
a[href*="openstreetmap.org/copyright"] { text-decoration: underline; }
:where(button, a, input, select, summary):focus-visible { outline: 3px solid #ff6f52; outline-offset: 2px; }
""")
# Tidy the data: same values, no spare whitespace.
for f in out.rglob("*.json"):
    f.write_text(json.dumps(json.loads(f.read_text()), separators=(",", ":"), ensure_ascii=False))
print("ok", sum(f.stat().st_size for f in out.rglob("*") if f.is_file()) // 1_000_000, "MB")
