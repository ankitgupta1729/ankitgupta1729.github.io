// Preparation pages for each kind of job: src/data/job-prep/*.md, one file per role. The format is in docs/CONTENT.md.
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import { rawTracks } from "./learn";
import { LESSONS } from "./lessons";
export interface Video { v: string; t: string; by: string; l: string }
export interface Prep { slug: string; name: string; icon: string; order: number; kinds: string[]; line: string; titles: string; topics: string[]; tracks: string[]; lessons: string[]; role: string; videos: Video[]; refs: { t: string; u: string }[]; body: string; html: string; heads: { text: string; slug: string }[]; qa: { q: string; a: string; qh: string; ah: string; level: string }[]; quiz: { q: string; qh: string; o: string[]; answer: number; why: string }[] }
const files = import.meta.glob("../data/job-prep/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
const hash = (s: string) => { let h = 7; for (const c of s) h = (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0; return h; };
function parse(src: string, file: string): Prep {
  const slug = file.replace(/^.*\/|\.md$/g, ""), m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(src); if (!m) throw new Error(`${slug}: no front matter`);
  const meta: Record<string, string> = {}, lists: Record<string, string[]> = {}; let key = "";
  for (const l of m[1].split("\n")) { const a = /^(\w+):\s*(.*)$/.exec(l), b = /^\s+- (.+)$/.exec(l); if (a) { key = a[1]; meta[key] = a[2].trim(); lists[key] = []; } else if (b) lists[key].push(b[1].trim()); }
  const split = (s = "") => s.split(",").map((x) => x.trim()).filter(Boolean), [text, rest = ""] = m[2].split(/^=== questions$/m), [ask, mc = ""] = rest.split(/^=== quiz$/m);
  const P: Prep = { slug, name: meta.name, icon: meta.icon, order: +meta.order, kinds: split(meta.kinds), line: meta.line, titles: meta.titles, topics: split(meta.topics), tracks: split(meta.tracks), lessons: split(meta.lessons), role: meta.role || "",
    videos: (lists.videos || []).map((x) => { const [v, t, by, l = ""] = x.split(" | "); if (!/^[\w-]{11}$/.test(v) || !t || !by) throw new Error(`${slug}: video "${x}"`); return { v, t, by, l }; }), refs: (lists.refs || []).map((x) => { const [t, u] = x.split(" | "); if (!/^https:\/\//.test(u || "")) throw new Error(`${slug}: ref "${x}"`); return { t, u }; }), body: text.trim(), html: "", heads: [], qa: [], quiz: [] };
  let level = ""; for (const part of ask.split(/^(?=## |Q: )/m)) { const h = /^## (.+)/.exec(part), q = /^Q: (.+)\nA: ([\s\S]+)$/.exec(part.trim()); if (h) level = h[1]; else if (q) P.qa.push({ q: q[1], a: q[2].trim(), qh: "", ah: "", level }); else if (part.trim()) throw new Error(`${slug}: question "${part.slice(0, 60)}"`); }
  for (const part of mc.split(/^(?=\? )/m)) { if (!part.trim()) continue; const l = part.trim().split("\n"), o = l.filter((x) => /^[-+] /.test(x)).map((x) => ({ t: x.slice(2), ok: x[0] === "+" })).sort((a, b) => hash(l[0] + a.t) - hash(l[0] + b.t)), why = l.find((x) => /^= /.test(x)); if (o.length < 3 || o.filter((x) => x.ok).length !== 1 || !why) throw new Error(`${slug}: quiz "${l[0]}"`); P.quiz.push({ q: l[0].slice(2), qh: "", o: o.map((x) => x.t), answer: o.findIndex((x) => x.ok), why: why.slice(2) }); }
  return P;
}
export const PREP = Object.entries(files).map(([f, s]) => parse(s, f)).sort((a, b) => a.order - b.order);
const tracks = rawTracks();
/** The interview topics this role needs, and the syllabus lessons that fit. A wrong name stops the build. */
export const tracksOf = (p: Prep) => p.tracks.map((s) => { const t = tracks.find((x) => x.slug === s); if (!t) throw new Error(`${p.slug}: no track ${s}`); return t; });
export const lessonsOf = (p: Prep) => p.lessons.map((s) => { const l = (LESSONS as any[]).find((x) => x.slug === s); if (!l) throw new Error(`${p.slug}: no lesson ${s}`); return l; });
let done: Promise<Prep[]> | undefined;
export const getPrep = () => (done ??= (async () => {
  const md = await createMarkdownProcessor({ shikiConfig: { themes: { light: "github-light", dark: "github-dark" }, wrap: true } as any }), R = async (s: string) => (await md.render(s)).code, inline = async (s: string) => (await R(s)).trim().replace(/^<p>([\s\S]*)<\/p>$/, "$1");
  for (const p of PREP) { const out = await md.render(p.body); p.html = out.code.replace(/<table>/g, '<div class="overflow-x-auto"><table>').replace(/<\/table>/g, "</table></div>"); p.heads = out.metadata.headings.filter((h) => h.depth === 2).map((h) => ({ text: h.text, slug: h.slug }));
    for (const x of p.qa) { x.qh = await inline(x.q); x.ah = await R(x.a); } for (const x of p.quiz) { x.qh = await inline(x.q); x.o = await Promise.all(x.o.map(inline)); x.why = await inline(x.why); } }
  return PREP;
})());
