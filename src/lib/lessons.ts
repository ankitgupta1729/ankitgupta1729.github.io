// Lessons for exam preparation: src/data/lessons/*.md.
// Frontmatter: title, slug, subject, unit, exams (comma list), level, summary, refs (one "title | url" per line under refs:),
// sims (optional "3d-id | label" lines). The body is Markdown with maths, plus two extra blocks:
//   ```widget name            → an interactive simulator from public/lesson-widgets.js (JSON options on the next lines)
//   ```figure caption         → hand-written SVG, drawn as a figure with that caption
// Each "## " section becomes a chapter in the contents and scenes in the narrated walkthrough.
import { md, type Step } from "./solutions";
import { speak } from "./speech.js";
import { SYLLABI, examsFor } from "../data/syllabus";

export interface Lesson {
  slug: string; title: string; subject: string; unit: string; exams: string[]; level: string; summary: string;
  refs: [string, string][]; sims: [string, string][]; html: string; toc: { id: string; t: string }[]; steps: Step[]; words: number;
}
const unesc = (s: string) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const slugify = (s: string) => s.toLowerCase().replace(/<[^>]+>|\$[^$]*\$/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

function blocks(body: string, keep: string[]) {
  return body
    .replace(/```widget (\w[\w-]*)\n([\s\S]*?)```/g, (_, name, opts) => `\n\n@@L${keep.push(`<div class="lw" data-widget="${name}" data-opts="${esc(opts.trim() || "{}")}"><noscript>This simulator needs JavaScript.</noscript></div>`) - 1}@@\n\n`)
    .replace(/```figure (.*)\n([\s\S]*?)```/g, (_, cap, svg) => `\n\n@@L${keep.push(`<figure class="lfig">${svg.trim()}<figcaption>${md(cap).replace(/^<p>|<\/p>\s*$/g, "")}</figcaption></figure>`) - 1}@@\n\n`);
}
const restore = (h: string, keep: string[]) => h.replace(/<p>@@L(\d+)@@<\/p>/g, (_, i) => keep[+i]).replace(/@@L(\d+)@@/g, (_, i) => keep[+i]);

/** The narrated walkthrough: a title scene, then each paragraph, list, equation or figure as one scene, chapter by chapter. */
function walkthrough(title: string, summary: string, body: string): Step[] {
  const out: Step[] = [{ show: `<h3 class="sv-title">${esc(title)}</h3><p>${md(summary).replace(/^<p>|<\/p>\s*$/g, "")}</p>`, say: `Hi, I'm Poly. In this lesson: ${speak(title)}. ${speak(summary)} Let's begin.` }];
  const parts = body.split(/\n(?=## )/);
  for (const part of parts) {
    const h = part.match(/^## (.+)/); const rest = h ? part.slice(h[0].length) : part;
    if (h) out.push({ show: `<h3 class="sv-title">${md(h[1]).replace(/^<p>|<\/p>\s*$/g, "")}</h3>`, say: speak(h[1]) + "." });
    const chunks = rest.replace(/```widget[\s\S]*?```/g, "\n\n@@WIDGET@@\n\n").split(/\n\s*\n/).map((c) => c.trim()).filter(Boolean);
    for (const c of chunks) {
      if (c === "@@WIDGET@@") { out.push({ show: `<p class="sv-tryit">▶ Try the simulator at this point in the lesson.</p>`, say: "At this point in the lesson there's a simulator. Pause me, try it out, and come back." }); continue; }
      const fig = c.match(/^```figure (.*)\n([\s\S]*?)```$/);
      if (fig) { out.push({ show: `<figure class="lfig">${fig[2].trim()}<figcaption>${md(fig[1]).replace(/^<p>|<\/p>\s*$/g, "")}</figcaption></figure>`, say: "Have a look at this picture. " + speak(fig[1]) }); continue; }
      if (/^```/.test(c)) { out.push({ show: md(c), say: "Here's the code. Read it line by line; the lesson explains each part." }); continue; }
      if (/^### /.test(c)) { out.push({ show: `<h4>${md(c.slice(4)).replace(/^<p>|<\/p>\s*$/g, "")}</h4>`, say: speak(c.slice(4)) + "." }); continue; }
      if (/^\|/.test(c)) { out.push({ show: md(c), say: "This table sums it up. Take a moment to read it." }); continue; }
      out.push({ show: md(c), say: speak(c) });
    }
  }
  out.push({ show: `<p class="sol-final">That's the lesson.</p>`, say: "And that's it. Replay any step, try the simulators, and then test yourself with the questions at the end." });
  return out;
}

export function parseLesson(raw: string): Lesson {
  const fm = raw.match(/^---\n([\s\S]*?)\n---\n?/)!;
  const meta: Record<string, string> = {}; let list: string | null = null; const lists: Record<string, string[]> = { refs: [], sims: [] };
  for (const line of fm[1].split("\n")) {
    const m = line.match(/^(\w+):\s*(.*)$/);
    if (m && !line.startsWith(" ")) { if (m[2] === "" && m[1] in lists) list = m[1]; else { meta[m[1]] = m[2].replace(/^["']|["']$/g, ""); list = null; } }
    else if (list && /^\s*-\s/.test(line)) lists[list].push(line.replace(/^\s*-\s*/, ""));
  }
  const body = raw.slice(fm[0].length);
  const keep: string[] = [];
  const toc: { id: string; t: string }[] = [];
  let html = restore(md(blocks(body, keep)), keep).replace(/<table>/g, '<table tabindex="0">');
  html = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, t) => { const plain = unesc(t.replace(/<[^>]+>/g, "")); const id = slugify(plain) || `s${toc.length}`; toc.push({ id, t: plain }); return `<h2 id="${id}">${t}</h2>`; });
  const pair = (s: string) => { const [a, b] = s.split(" | "); return [a.trim(), (b || "").trim()] as [string, string]; };
  return {
    slug: meta.slug, title: meta.title, subject: meta.subject, unit: meta.unit || "", exams: (meta.exams || "").split(",").map((s) => s.trim()).filter(Boolean),
    level: meta.level || "", summary: meta.summary || "", refs: lists.refs.map(pair), sims: lists.sims.map(pair), html, toc,
    steps: walkthrough(meta.title, meta.summary || "", body), words: body.replace(/```[\s\S]*?```/g, "").split(/\s+/).length,
  };
}

const files = import.meta.glob("../data/lessons/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
export const LESSONS: Lesson[] = Object.values(files).map(parseLesson).map((l) => ({ ...l, exams: [...new Set([...l.exams, ...examsFor(l.slug)])].filter((e) => SYLLABI.some((s) => s.exam === e)) })).sort((a, b) => a.subject.localeCompare(b.subject) || a.title.localeCompare(b.title));
export const lessonBySlug = (s: string) => LESSONS.find((l) => l.slug === s);
