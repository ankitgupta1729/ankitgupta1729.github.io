// Checks lessons (src/data/lessons/*.md) and solved papers (src/data/pyq/*.md) against docs/CONTENT.md.
//   node scripts/check-content.mjs                      -> every lesson and paper
//   node scripts/check-content.mjs src/data/pyq/x.md    -> just these files
//   add --run to also run every ```python block and report the ones that fail
// Prints ✓ or ✗ for each file, with the problems under it, and exits with 1 if any file has errors.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import katex from "katex";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const args = process.argv.slice(2), RUN = args.includes("--run");
let files = args.filter((a) => !a.startsWith("--"));
if (!files.length) files = ["src/data/lessons", "src/data/pyq"].flatMap((d) => fs.readdirSync(path.join(ROOT, d)).filter((f) => f.endsWith(".md")).map((f) => path.join(d, f)));

const LESSONS = new Set(fs.readdirSync(path.join(ROOT, "src/data/lessons")).map((f) => f.replace(/\.md$/, "")));
const WIDGETS = new Set([...fs.readFileSync(path.join(ROOT, "public/lesson-widgets.js"), "utf8").matchAll(/\bW\.([a-z][\w-]*)\s*=/g)].map((m) => m[1]));
const SIMS = new Set(fs.readdirSync(path.join(ROOT, "src/lab3d/sims")).map((f) => f.replace(/\.ts$/, "")));
const EXAMS = new Set([...fs.readFileSync(path.join(ROOT, "src/consts.ts"), "utf8").matchAll(/slug: "([a-z-]+)"/g), ...fs.readFileSync(path.join(ROOT, "src/data/syllabus.ts"), "utf8").matchAll(/exam: "([a-z-]+)"/g)].map((m) => m[1]));
const KINDS = new Set(["mcq", "msq", "tf", "num", "long"]);

function front(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return null;
  const meta = {}, lists = {}; let list = null;
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv && !line.startsWith(" ")) { if (kv[2] === "") { list = kv[1]; lists[list] = []; } else { meta[kv[1]] = kv[2]; list = null; } }
    else if (list && /^\s*-\s/.test(line)) lists[list].push(line.replace(/^\s*-\s*/, ""));
  }
  return { meta, lists, body: raw.slice(m[0].length) };
}
function maths(text, err) {
  const t = text.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  for (const m of t.matchAll(/\$\$([\s\S]+?)\$\$/g)) try { katex.renderToString(m[1], { displayMode: true, throwOnError: true, strict: false }); } catch (e) { err(`maths: ${e.message.split("\n")[0].slice(0, 140)} in $$${m[1].slice(0, 60)}$$`); }
  const inline = t.replace(/\$\$[\s\S]+?\$\$/g, "");
  const IN = /(?<!\\)\$((?:\\\$|[^$\n])+?)(?<!\\)\$/g;
  for (const m of inline.matchAll(IN)) try { katex.renderToString(m[1], { throwOnError: true, strict: false }); } catch (e) { err(`maths: ${e.message.split("\n")[0].slice(0, 140)} in $${m[1].slice(0, 60)}$`); }
  const dollars = (inline.replace(IN, "").replace(/\\\$/g, "").match(/\$/g) || []).length;
  if (dollars) err(`maths: ${dollars} unmatched $ (write \\$ or "Rs" for money)`);
}
function links(text, err, warn) {
  for (const m of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    const u = m[1];
    if (u.startsWith("http://")) err(`link is not https: ${u}`);
    const l = u.match(/^\/lessons\/([\w-]+)\/?/); if (l && !LESSONS.has(l[1])) warn(`links to a lesson that doesn't exist yet: ${u}`);
  }
}
function figures(text, err) {
  let n = 0;
  for (const m of text.matchAll(/```figure (.*)\n([\s\S]*?)```/g)) {
    n++; const [, cap, svg] = m;
    if (!cap.trim()) err("a figure has no caption");
    if (!/^<svg[^>]*viewBox="[\d.\s-]+"/.test(svg.trim())) err(`figure "${cap.slice(0, 40)}": must start with <svg ... viewBox="...">`);
    if (!/role="img"/.test(svg) || !/aria-label="[^"]{8,}"/.test(svg)) err(`figure "${cap.slice(0, 40)}": needs role="img" and a real aria-label`);
    if (!/<\/svg>\s*$/.test(svg.trim())) err(`figure "${cap.slice(0, 40)}": doesn't end with </svg>`);
    if (/<script|on\w+=|href="(?!#)/i.test(svg)) err(`figure "${cap.slice(0, 40)}": no scripts, event handlers or links in a figure`);
    if (/\n\s*\n/.test(svg)) err(`figure "${cap.slice(0, 40)}": no blank lines inside the SVG`);
  }
  return n;
}
function python(text, err) {
  if (!RUN) return;
  let i = 0;
  for (const m of text.matchAll(/```python\n([\s\S]*?)```/g)) {
    i++;
    try { execFileSync("python3", ["-c", m[1]], { timeout: 30000, stdio: "pipe" }); } catch (e) { err(`python block ${i} fails: ${String(e.stderr || e.message).trim().split("\n").pop().slice(0, 160)}`); }
  }
}
const wordsOf = (t) => t.replace(/```[\s\S]*?```/g, "").replace(/<\/?[a-z][^>]*>/gi, " ").split(/\s+/).filter(Boolean).length;

function lesson(file, raw, err, warn) {
  const f = front(raw); if (!f) return err("no frontmatter");
  const { meta, lists, body } = f;
  for (const k of ["slug", "title", "subject", "unit", "exams", "level", "summary"]) if (!meta[k]) err(`frontmatter: ${k} is missing`);
  if (meta.slug && meta.slug !== path.basename(file, ".md")) err(`slug ${meta.slug} doesn't match the file name`);
  for (const e of (meta.exams || "").split(",").map((s) => s.trim()).filter(Boolean)) if (!EXAMS.has(e)) err(`unknown exam slug: ${e}`);
  const refs = lists.refs || []; if (refs.length < 2) err("refs: give at least two reliable sources");
  for (const r of refs) { const [t, u] = r.split(" | "); if (!t || !u || !/^https:\/\//.test(u.trim())) err(`refs: "${r.slice(0, 60)}" must be "Title | https://..."`); }
  for (const s of lists.sims || []) { const id = s.split(" | ")[0].trim(); if (!SIMS.has(id)) err(`sims: no 3D model called ${id}`); }
  const secs = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1]); if (secs.length < 5) err(`only ${secs.length} sections (## headings); give at least 5`);
  if (!secs.some((s) => /test yourself/i.test(s))) err('no "## Test yourself" section');
  const details = (body.match(/<details><summary>/g) || []).length; if (details < 4) err(`only ${details} test questions; give at least 4, each as <details><summary>…</summary> … </details>`);
  if ((body.match(/<details>/g) || []).length !== (body.match(/<\/details>/g) || []).length) err("a <details> is not closed");
  for (const m of body.matchAll(/<summary>([\s\S]*?)<\/summary>/g)) if (/\$/.test(m[1])) err(`a question summary uses $maths$, which doesn't render there; write it in plain text: ${m[1].slice(0, 60)}`);
  for (const m of body.matchAll(/<details><summary>[\s\S]*?<\/summary>\n(?!\n)/g)) err("leave a blank line after </summary> so the answer is read as Markdown");
  for (const m of body.matchAll(/```widget ([\w-]+)/g)) if (!WIDGETS.has(m[1])) err(`no widget called ${m[1]} in public/lesson-widgets.js`);
  const nfig = figures(body, err); if (!nfig) err("no ```figure: every lesson needs at least one teaching figure");
  const w = wordsOf(body); if (w < 900) err(`only ${w} words; a lesson should be about 1,300 to 3,000`); else if (w < 1200) warn(`${w} words: on the short side`); else if (w > 4500) warn(`${w} words: consider splitting`);
  if (/—/.test(body + (meta.summary || ""))) err("em dash (—) found: use a comma, colon or full stop");
  maths(body, err); links(body, err, warn); python(body, err);
  if (/^#\s/m.test(body)) err("use ## for sections; # is the page title");
  return `${w} words, ${secs.length} sections, ${nfig} figures, ${details} questions`;
}

function paper(file, raw, err, warn) {
  const f = front(raw); if (!f) return err("no frontmatter");
  const { meta, body } = f;
  for (const k of ["id", "exam", "year", "subject", "title", "paper", "key", "marking"]) if (!meta[k]) err(`frontmatter: ${k} is missing`);
  if (meta.id && meta.id !== path.basename(file, ".md")) err(`id ${meta.id} doesn't match the file name`);
  if (meta.exam && !EXAMS.has(meta.exam)) err(`unknown exam slug: ${meta.exam}`);
  if (meta.source && !["official", "unofficial"].includes(meta.source)) err("source must be official or unofficial");
  if (meta.status && !["verified", "unverified"].includes(meta.status)) err("status must be verified or unverified");
  if (meta.paper && !/^https:\/\//.test(meta.paper)) err("paper must be an https link");
  if (/—/.test(body)) err("em dash (—) found: use a comma, colon or full stop");
  const chunks = body.split(/\n## /).slice(1), seen = new Set(), leaks = [], stems = []; let unver = 0;
  if (!chunks.length) err("no questions (each starts with ## <number> | <kind> | <topic> | <answer>)");
  for (const c of chunks) {
    const [head, ...rest] = c.split("\n"), text = rest.join("\n");
    const [n, kind, topic, ans = "", flags = ""] = head.split("|").map((x) => x.trim());
    const q = (s) => err(`${n}: ${s}`);
    if (seen.has(n)) q("question number used twice"); seen.add(n);
    if (!/^[A-Za-z]*\d+[a-z]?$/.test(n)) q(`question number "${n}" should look like Q12, A3 or GA4`);
    if (!KINDS.has(kind)) { q(`kind "${kind}" must be one of ${[...KINDS].join(", ")}`); continue; }
    if (!topic || !topic.includes("·")) q('topic should be "Subject · subtopic"');
    if (/(?:^|\s)unverified\b/.test(flags) || meta.status === "unverified") unver++;
    for (const fl of flags.replace(/note="[^"]*"/, "").replace(/hint="[^"]*"/, "").split(/\s+/).filter(Boolean)) if (!/^(m=\d+(\.\d+)?|neg=\d+(\.\d+)?|part=[\w-]+|unverified)$/.test(fl)) q(`unknown flag "${fl}"`);
    const parts = text.split(/\n### /), stem = parts[0];
    const opts = [...stem.matchAll(/^- (.+)$/gm)];
    if (kind === "mcq" || kind === "msq") {
      if (opts.length < 2) q("needs its options as '- ' lines under the question");
      const keys = ans.split(";").map((x) => x.trim());
      if (kind === "mcq" && !/^[a-h]$/.test(ans)) q(`answer "${ans}" must be one letter`);
      if (kind === "msq" && !keys.every((k) => /^[a-h]$/.test(k))) q(`answer "${ans}" must be letters joined by ;`);
      for (const k of keys) if ("abcdefgh".indexOf(k) >= opts.length) q(`answer ${k} but only ${opts.length} options`);
    }
    if (kind === "tf" && !/^[TF]$/.test(ans)) q("answer must be T or F");
    if (kind === "num" && !/^-?\d+(\.\d+)?(\.\.-?\d+(\.\d+)?)?$/.test(ans)) q(`answer "${ans}" must be a number or a range lo..hi`);
    if (kind === "long" && ans && ans !== "-") q('a long answer has "-" as its answer');
    if (stem.trim().length < 15) q("the question is missing");
    // Nothing shown before the answer may give it away: the question, its options and its hint. A note is shown only after.
    const hint = (flags.match(/hint="([^"]*)"/) || [])[1] || "", note = (flags.match(/note="([^"]*)"/) || [])[1] || "", before = stem + "\n" + hint;
    if (/\*\*Answer|\bAnswer:|answer is \(|\(correct\)|[✓✔]/.test(before)) q("the question, its options or its hint shows the answer; put it in the solution or the note");
    if (/expected answer|typed answer|answer on the paper:|official answer|key (gives|accepts|marks)|accepts? (\(|option|answers?\b)|marks to all|\bMTA\b/i.test(hint)) q("the hint talks about the answer or the key; that belongs in the note, which shows only after answering");
    if ((kind === "mcq" || kind === "msq") && ans.split(";").some((k) => new RegExp(`\\(${k.trim()}\\)|option ${k.trim()}\\b`, "i").test(hint))) q("the hint names the right option");
    if (kind === "num" && ans) { const [lo, hi] = ans.includes("..") ? ans.split("..").map(Number) : [+ans, +ans]; for (const m of hint.matchAll(/(?<![\w.])-?\d+(?:\.\d+)?/g)) if (+m[0] >= Math.min(lo, hi) && +m[0] <= Math.max(lo, hi)) q(`the hint shows the answer (${m[0]})`); }
    for (const m of note.matchAll(/(?:typed as|Typed answer on the paper:|written as)\s*([^\s(.;]{3,})/g)) leaks.push([n, m[1].replace(/[,.]$/, "")]);
    stems.push(before);
    const methods = parts.slice(1).filter((p) => /^Method \d/.test(p)), src = parts.slice(1).find((p) => /^Sources/.test(p));
    if (!methods.length) q('no "### Method 1: ..." section');
    if (methods[0] && !/^Method 1: Shortcut/.test(methods[0])) q('Method 1 should be "Method 1: Shortcut, ..." (the quickest way)');
    for (const m of methods) if (m.split("\n").slice(1).join("\n").trim().length < 30) q(`${m.split("\n")[0]} is empty`);
    if (!src) q('no "### Sources" section'); else if (!/^- \[.+?\]\((https:\/\/|\/)[^)\s]+\)/m.test(src)) q("Sources needs at least one '- [title](https://...)' line");
    for (const p of parts.slice(1)) if (/^Plot/.test(p)) try { JSON.parse(p.split("\n").slice(1).join("\n")); } catch { q("Plot is not valid JSON"); }
    for (const p of parts.slice(1)) { const t = p.split("\n")[0]; if (!/^(Method \d+: .+|Sources|Check it.*|Plot.*)$/.test(t)) q(`unknown section "### ${t}"`); }
  }
  // The paper's own notes, key and marking lines show before any answer, and so do every question and hint.
  const top = ["notes", "key", "marking"].map((k) => meta[k] || "").join("\n");
  if (/(corrected (as|to)|answer (is|was)) (\([A-Ha-h]\)|[A-H]\b|option [A-Ha-h]\b)/.test(top)) err("the paper's notes, key or marking line gives a question's answer");
  for (const [n, v] of leaks) { if (top.includes(v)) err(`the paper's notes, key or marking line shows ${n}'s answer (${v})`); if (stems.some((t) => t.includes(v))) err(`a question or hint shows ${n}'s answer (${v})`); }
  maths(body, err); links(body, err, warn); python(body, err);
  return `${chunks.length} questions, ${unver} not verified`;
}

let bad = 0;
for (const file of files) {
  const raw = fs.readFileSync(path.resolve(ROOT, file), "utf8").replace(/\r\n/g, "\n"), errs = [], warns = [];
  const isPaper = file.includes("/pyq/");
  const sum = (isPaper ? paper : lesson)(file, raw, (e) => errs.push(e), (w) => warns.push(w));
  if (errs.length) bad++;
  console.log(`${errs.length ? "✗" : "✓"} ${file}${sum ? `  (${sum})` : ""}`);
  for (const e of errs) console.log("   ERROR " + e);
  for (const w of warns) console.log("   note  " + w);
}
console.log(`${files.length - bad} of ${files.length} files pass`);
process.exit(bad ? 1 : 0);
