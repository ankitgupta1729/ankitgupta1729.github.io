"""Builds the revision library from the pdf/ folders of the AI-ML-DS repository.
Usage: python3 scripts/notes-library.py <checkout of AI-ML-DS>
Writes public/library (PDFs, covers, search text) and src/data/library.json. Needs pymupdf and pillow."""
import sys, os, re, glob, json, io, shutil, pymupdf
from PIL import Image
SRC = sys.argv[1]; OUT = "public/library"
# Notes written in the author's own words. Everything else (course screenshots and transcripts, book text) is listed, but read from the reader's own device.
OPEN = """DS-ML-Revision-Notes DS-ML-Handwritten-Notes-Vol1 SQL-Notes Python-Practice-Notes Python-Decorators-Notes Python-for-Everybody-Notes
PySpark-Notes-Part-1 PySpark-Notes-Part-2 PySpark-Tutorial-Notes Databricks-Fundamentals-Notes GenAI-Databricks-Notes-1 GenAI-Databricks-Notes-2 Generative-AI-with-LLMs-Coursera-Notes Generative-AI-for-Everyone-Notes
GenAI-AgenticAI-Prompt-Engineering-Notes LangGraph-Notes LLMs-with-LangChain-Notes Build-Your-AI-Agent-with-LangGraph-Notes Scalable-AI-Chatbot-with-Memory-Notes RAG-and-Fine-Tuning-LLM-Notes Claude-Code-Deep-Dive-Notes
Hugging-Face-Transformers-Notes ML-Algorithms-from-Scratch-Notes Time-Series-Analysis-Practice-Notes MLflow-Notes CICD-Pipeline-Notes
Git-Notes Debugger-Notes GPU-Setup-Notes GPU-Setup-Guide-macOS-Linux-Windows Pipenv-Notes UV-Package-Manager-Notes UV-Tutorial-Notes Go-Introduction-Notes Go-Programming-Full-Course-Notes Prolog-Practice-Notes""".split()
# These two copy out course text from Part III or IV on, so only their first two parts are published: name -> last page.
PART = {"DS-ML-Revision-Notes": 79, "DS-ML-Handwritten-Notes-Vol1": 57}
SKIP = {"AGENTS", "Interview-Feedback-Notes"}  # repository rules and personal feedback
GROUP = {"foundations": "Foundations", "career": "Interview revision", "machine-learning": "Machine learning", "deep-learning": "Deep learning", "nlp": "Language (NLP)", "computer-vision": "Computer vision", "generative-ai": "Generative AI and agents", "data-engineering": "Data engineering", "mlops": "MLOps and cloud", "dev-tools": "Developer tools", "programming-languages": "Languages", "docs": "Developer tools"}
shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT + "/covers"); items = []; search = []
squash = lambda s: re.sub(r"(?<=\w)- (?=[a-z])", "-", re.sub(r"\s+", " ", s).strip())
for p in sorted(glob.glob(SRC + "/**/pdf/*.pdf", recursive=True) + glob.glob(SRC + "/docs/**/*.pdf", recursive=True)):
    name = os.path.basename(p)[:-4]
    if name in SKIP: continue
    d = pymupdf.open(p); spans = [s for b in d[0].get_text("dict")["blocks"] for l in b.get("lines", []) for s in l["spans"] if s["text"].strip()]
    big = max(s["size"] for s in spans); title = squash(" ".join(s["text"] for s in spans if s["size"] > big - 0.6)).replace("- ", "-") if big > 18 else name
    y = max(s["bbox"][3] for s in spans if s["size"] > big - 0.6); sub = squash(" ".join(s["text"] for s in spans if 9 < s["size"] < big - 4 and y < s["bbox"][1] < y + 90 and not re.match(r"Volume \d", s["text"])))
    vol = re.search(r"-(?:Vol|Part-)(\d)$", name); lines = [s["text"] for s in spans]; vl = next((x for x in lines if re.match(r"Volume \d of \d", x)), "")
    toc = [[l, squash(t), pg] for l, t, pg in d.get_toc() if pg > 0 and l <= 3]
    it = {"id": name.lower(), "file": name + ".pdf", "title": title, "sub": sub, "group": "Generative AI and agents" if "04.Theory/2.GenAI" in p else GROUP[os.path.relpath(p, SRC).split("/")[0]], "pages": len(d), "mb": round(os.path.getsize(p) / 1e6, 1), "open": name in OPEN, "size": os.path.getsize(p)}
    if vl or (vol and "Volume" in vl): it["vol"] = squash(vl.split("·")[0])
    pix = d[0].get_pixmap(dpi=54); Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGB").resize((280, 396)).save(f"{OUT}/covers/{it['id']}.webp", quality=72)
    if it["open"]:
        last = PART.get(name)
        if last: it["here"] = last; toc = [t for t in toc if t[2] <= last]; d.set_toc([t for t in d.get_toc() if t[2] <= last]); d.select(range(last)); d.save(f"{OUT}/{name}.pdf", garbage=4, deflate=True)
        else: shutil.copy(p, f"{OUT}/{name}.pdf")
        it["toc"] = toc
        for i in range(1, len(d)):
            t = squash(d[i].get_text().replace("\u2010\n", "").replace("\u2011", "-"))
            t = re.sub(r"^.{0,140}?\d+ / \d+ (?:YouTube|Databricks Academy|Course notes|Personal notes|Practice notebooks|Digital edition of the handwritten notes)?[^.]{0,20}?(?=[A-Z(\d])", "", t)
            if len(t) > 60: search.append([it["id"], i + 1, t])
    items.append(it)
missing = set(OPEN) - {os.path.splitext(i["file"])[0] for i in items}; assert not missing, missing
json.dump(items, open("src/data/library.json", "w"), ensure_ascii=False, separators=(",", ":")); json.dump(search, open(OUT + "/search.json", "w"), ensure_ascii=False, separators=(",", ":"))
print(len(items), "PDFs,", sum(i["open"] for i in items), "open,", sum(i["pages"] for i in items if i["open"]), "open pages,", round(sum(i["mb"] for i in items if i["open"])), "MB")
for i in items: print(("  " if i["open"] else "x ") + i["group"], "|", i["title"], "|", i.get("vol", ""), "|", i["sub"][:70], "|", i["pages"])
