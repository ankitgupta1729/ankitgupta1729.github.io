// The interview section. Lessons are written in src/data/interview/*.md in a small,
// readable format (documented in the README) and turned into HTML here at build time.
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { flow, plot, bars, figure, esc } from "./figures";
import { FIGS } from "./figs";
import { TOOLS } from "../data/tools";

export interface QA { id: string; q: string; a: string; qh: string; ah: string }
export interface MCQ { id: string; q: string; options: string[]; answer: number; explain: string; qh: string; oh: string[]; eh: string }
export interface Lesson { track: string; slug: string; url: string; title: string; level: 1 | 2 | 3; one: string; oneH: string; picture: string; body: string; html: string; heads: { text: string; slug: string }[]; traps: string[]; hook: string; hookH: string; qa: QA[]; mcq: MCQ[]; play: string[]; mins: number }
export interface Track { slug: string; title: string; icon: string; color: string; blurb: string; why: string; group: string; lessons: Lesson[] }
export const LEVELS = { 1: "Core", 2: "Often asked", 3: "Deeper" } as const;
export const TRACK_GROUPS = ["Maths and statistics", "Machine learning", "Language models and agents", "Code and data", "Production and design", "Testing and quality", "The interview itself"];

const files = import.meta.glob("../data/interview/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
const hash = (s: string) => { let h = 7; for (const c of s) h = (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0; return h; };

export function parse(src: string, file: string): Track {
  const [head, ...parts] = src.split(/^=== /m);
  const meta = Object.fromEntries([...head.matchAll(/^(\w+): (.+)$/gm)].map((m) => [m[1], m[2].trim()]));
  const slug = file.replace(/^.*\/\d+-|\.md$/g, "");
  const t: Track = { slug, title: head.match(/^# (.+)/m)![1], icon: meta.icon, color: meta.color, blurb: meta.blurb, why: meta.why, group: meta.group, lessons: [] };
  for (const part of parts) {
    const nl = part.indexOf("\n"), [ls, title, lv] = part.slice(0, nl).split(" | ").map((s) => s.trim());
    const L: Lesson = { track: slug, slug: ls, url: `/interview/${slug}/${ls}`, title, level: +lv as 1, one: "", oneH: "", picture: "", body: "", html: "", heads: [], traps: [], hook: "", hookH: "", qa: [], mcq: [], play: [], mins: 0 };
    let mode = "", code = false; const body: string[] = []; let raw: any = null; const mcqs: any[] = [];
    for (const line of part.slice(nl + 1).split("\n")) {
      if (/^```/.test(line)) code = !code;
      if (!code || mode === "") {
        let m: RegExpMatchArray | null;
        if (!code && (m = line.match(/^> (.+)/)) && !L.one) { L.one = m[1]; continue; }
        if (!code && (m = line.match(/^@ (.+)/))) { L.picture = m[1]; continue; }
        if (!code && (m = line.match(/^!! (.+)/))) { L.traps.push(m[1]); mode = ""; continue; }
        if (!code && (m = line.match(/^%% (.+)/))) { L.hook = m[1]; mode = ""; continue; }
        if (!code && (m = line.match(/^::play (.+)/))) { L.play.push(...m[1].split(",").map((s) => s.trim())); continue; }
        if (!code && (m = line.match(/^Q: (.+)/))) { L.qa.push({ id: `${slug}/${ls}/${L.qa.length}`, q: m[1], a: "", qh: "", ah: "" }); mode = "a"; continue; }
        if (!code && mode === "a" && (m = line.match(/^A: (.*)/))) { L.qa.at(-1)!.a = m[1]; continue; }
        if (!code && (m = line.match(/^\? (.+)/))) { raw = { q: m[1], opts: [], explain: "" }; mcqs.push(raw); mode = "m"; continue; }
        if (!code && mode === "m" && (m = line.match(/^([-+]) (.+)/))) { raw.opts.push([m[2], m[1] === "+"]); continue; }
        if (!code && mode === "m" && (m = line.match(/^= (.+)/))) { raw.explain = m[1]; continue; }
      }
      if (mode === "a") L.qa.at(-1)!.a += "\n" + line; else if (mode === "") body.push(line); else if (line.trim()) throw new Error(`${slug}/${ls}: stray line "${line}"`);
    }
    L.body = body.join("\n").trim(); L.qa.forEach((x) => (x.a = x.a.trim()));
    // Options are shuffled once, by a hash of the question, so the right one is never in a habitual place.
    L.mcq = mcqs.map((x, i) => { const id = `${slug}/${ls}/m${i}`, o = x.opts.map((v: any) => ({ v, k: hash(id + v[0]) })).sort((a: any, b: any) => a.k - b.k).map((y: any) => y.v); return { id, q: x.q, options: o.map((v: any) => v[0]), answer: o.findIndex((v: any) => v[1]), explain: x.explain, qh: "", oh: [], eh: "" }; });
    L.mins = Math.max(2, Math.round((L.body.split(/\s+/).length + L.qa.reduce((s, x) => s + x.a.split(/\s+/).length, 0) + 60) / 170));
    for (const s of L.play) if (!TOOLS.some((x) => x.slug === s)) throw new Error(`${slug}/${ls}: unknown tool ${s}`);
    t.lessons.push(L);
  }
  return t;
}

/** Figure directives become raw HTML; `::sim name` marks a spot for a simulation. */
function directives(body: string, where: string) {
  return body.replace(/^::(flow|plot|bars|fig|sim) (.+)$/gm, (_, kind, rest) => {
    const [spec, cap = ""] = rest.split(" || ").map((s: string) => s.trim());
    if (kind === "flow") return flow(spec, cap); if (kind === "plot") return plot(spec, cap); if (kind === "bars") return bars(spec, cap);
    if (kind === "sim") return `<div class="sim not-prose" data-sim="${esc(spec)}"><p class="sim-wait">Loading the simulation…</p></div>`;
    if (!FIGS[spec]) throw new Error(`${where}: unknown figure ${spec}`);
    return figure(FIGS[spec](), cap, "fig-draw");
  });
}

async function build(): Promise<Track[]> {
  const md = await createMarkdownProcessor({ remarkPlugins: [remarkMath], rehypePlugins: [[rehypeKatex, { strict: false, throwOnError: true }] as any], shikiConfig: { themes: { light: "github-light", dark: "github-dark" }, wrap: true } as any });
  const R = async (s: string) => (await md.render(s)).code;
  const inline = async (s: string) => (await R(s)).trim().replace(/^<p>([\s\S]*)<\/p>$/, (m, x) => (x.includes("<p>") ? m : x));
  const tracks = Object.entries(files).sort(([a], [b]) => (a < b ? -1 : 1)).map(([f, s]) => parse(s, f));
  for (const t of tracks) for (const L of t.lessons) {
    const out = await md.render(directives(L.body, L.url)); L.html = out.code;
    L.heads = out.metadata.headings.filter((h) => h.depth === 2).map((h) => ({ text: h.text, slug: h.slug }));
    L.oneH = await inline(L.one); L.picture = await inline(L.picture); L.hookH = await inline(L.hook); L.traps = await Promise.all(L.traps.map(inline));
    for (const x of L.qa) { x.qh = await inline(x.q); x.ah = await R(x.a); }
    for (const x of L.mcq) { x.qh = await inline(x.q); x.oh = await Promise.all(x.options.map(inline)); x.eh = await inline(x.explain); }
  }
  return tracks;
}
let cache: Promise<Track[]> | null = null;
export const getTracks = () => (cache ??= build());
/** Raw, unrendered tracks for indexes and counts. */
export const rawTracks = () => Object.entries(files).sort(([a], [b]) => (a < b ? -1 : 1)).map(([f, s]) => parse(s, f));
