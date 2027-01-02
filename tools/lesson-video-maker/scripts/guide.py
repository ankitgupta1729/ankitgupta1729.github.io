"""Writes Guide.html from GUIDE.md. Needs: pip install markdown"""
import os
import re

import markdown

here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
with open(os.path.join(here, "GUIDE.md"), encoding="utf-8") as f:
    text = f.read()
body = markdown.markdown(text, extensions=["tables", "fenced_code", "toc"])
body = re.sub(r"<table>", '<div class="t"><table>', body).replace("</table>", "</table></div>")
css = """:root{color-scheme:light dark;--bg:#fbfbfe;--ink:#0d1130;--muted:#5a5e7e;--line:#dfe2f0;--soft:#eef1fe;--blue:#2a3bd1}
@media(prefers-color-scheme:dark){:root{--bg:#0b0f2a;--ink:#f3f4ff;--muted:#a9aed0;--line:#2a3166;--soft:#141a45;--blue:#8b9bff}}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:44rem;margin:auto;padding:2.5rem 1.25rem 5rem}h1,h2,h3{font-family:Georgia,Cambria,serif;line-height:1.25;text-wrap:balance}h1{font-size:2.1rem}h2{margin-top:2.6rem;font-size:1.5rem}h3{margin-top:1.8rem}
a{color:var(--blue)}code{background:var(--soft);padding:.1em .35em;border-radius:4px;font-size:.9em}pre{background:var(--soft);padding:1rem;border-radius:10px;overflow:auto}pre code{padding:0;background:none}
.t{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:.95rem}td,th{text-align:left;padding:.5rem .7rem;border-bottom:1px solid var(--line);vertical-align:top}li{margin:.3rem 0}"""
with open(os.path.join(here, "Guide.html"), "w", encoding="utf-8") as f:
    f.write(f'<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Lesson Video Maker: guide</title><style>{css}</style></head><body><main>\n{body}\n</main></body></html>\n')
print("Guide.html written")
