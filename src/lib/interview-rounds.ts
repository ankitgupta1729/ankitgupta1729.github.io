// Interview questions by role, level and round: src/data/interview-rounds/*.md. The format is in docs/CONTENT.md.
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { rawTracks } from "./learn";
import { ROLES } from "../data/interview-roles";
import { PREP } from "./job-prep";

export const LEVELS = [
  { id: "fresher", name: "Fresher", years: "Up to 1 year" },
  { id: "mid", name: "Experienced", years: "2 to 4 years" },
  { id: "senior", name: "Senior", years: "5 to 8 years" },
  { id: "lead", name: "Technical lead", years: "Leads the work" },
  { id: "manager", name: "Manager", years: "Leads people" },
] as const;
export const ROUNDS = [
  { id: "concepts", name: "Technical questions", icon: "brain" },
  { id: "code", name: "Coding and SQL", icon: "square-terminal" },
  { id: "design", name: "Design and cases", icon: "blocks" },
  { id: "project", name: "Your project", icon: "folder-kanban" },
  { id: "manager", name: "Managerial round", icon: "users" },
  { id: "hr", name: "HR round", icon: "handshake" },
] as const;
/** How the jobs are grouped on the overview. A file that isn't named here stops the build. */
export const GROUPS: [string, string[]][] = [
  ["Data and AI", ["data-scientist", "ml-engineer", "ai-engineer", "data-analyst", "data-engineer", "mlops-engineer"]],
  ["Software, testing and systems", ["software-engineer", "automation-engineer", "software-tester", "devops-engineer", "cyber-security", "it-support", "embedded-hardware"]],
  ["Business, people and design", ["product-manager", "finance-accounts", "sales-marketing", "customer-support", "human-resources", "design-content"]],
  ["Every job", ["everyone"]],
];
export interface RQ { id: string; level: string; round: string; q: string; a: string; qh: string; ah: string }
export interface Stage { name: string; what: string; href: string }
export interface Level { id: string; about: string; stages: Stage[]; learn: { id: string; title: string }[]; qa: RQ[] }
export interface Role { slug: string; name: string; icon: string; role: string; prep: string; order: number; line: string; levels: Level[] }

const files = import.meta.glob("../data/interview-rounds/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
const lessons = new Map(rawTracks().flatMap((t) => [[t.slug, t.title] as const, ...t.lessons.map((l) => [`${t.slug}/${l.slug}`, l.title] as const)]));
const PAGES = ["lab", "test", "mock", "questions"];

function parse(src: string, file: string): Role {
  const slug = file.replace(/^.*\/|\.md$/g, ""), bad = (m: string) => { throw new Error(`interview-rounds/${slug}: ${m}`); };
  const [head, ...parts] = src.split(/^=== /m), meta = Object.fromEntries([...head.matchAll(/^(\w+):[ \t]*(.*)$/gm)].map((m) => [m[1], m[2].trim()]));
  for (const k of ["name", "icon", "order", "line"]) if (!meta[k]) bad(`${k} is missing`);
  if (meta.role && !ROLES.some((r) => r.slug === meta.role)) bad(`no role ${meta.role} in interview-roles.ts`);
  if (meta.prep && !PREP.some((p) => p.slug === meta.prep)) bad(`no job page ${meta.prep}`);
  const levels = parts.map((part) => {
    const nl = part.indexOf("\n"), id = part.slice(0, nl).trim(); if (!LEVELS.some((l) => l.id === id)) bad(`unknown level ${id}`);
    const [top, ...rounds] = part.slice(nl + 1).split(/^## /m), L: Level = { id, about: /^> (.+)$/m.exec(top)?.[1] || bad(`${id}: no "> " line`)!, stages: [], learn: [], qa: [] };
    for (const [, line] of top.matchAll(/^- (.+)$/gm)) {
      const [name, what, href] = line.split(" | ").map((x) => x.trim()), to = href?.replace(/^\/interview\//, "");
      if (!href || !(lessons.has(to) || PAGES.includes(to))) bad(`${id}: round "${line}" needs a name, a text and a page of this site`); L.stages.push({ name, what, href });
    }
    for (const x of (/^~ (.+)$/m.exec(top)?.[1] || "").split(",").map((s) => s.trim()).filter(Boolean)) { const title = lessons.get(x) || bad(`${id}: no lesson ${x}`)!; L.learn.push({ id: x, title }); }
    for (const r of rounds) {
      const e = r.indexOf("\n"), round = r.slice(0, e).trim(); if (!ROUNDS.some((x) => x.id === round)) bad(`${id}: unknown round ${round}`);
      for (const one of r.slice(e + 1).split(/^(?=Q: )/m)) { if (!one.trim()) continue; const m = /^Q: (.+)\nA: ([\s\S]+)$/.exec(one.trim()); if (!m) bad(`${id}/${round}: "${one.slice(0, 60)}" isn't a Q: line with an A: line under it`); L.qa.push({ id: `rounds/${slug}/${id}-${round}-${L.qa.filter((x) => x.round === round).length}`, level: id, round, q: m![1], a: m![2].trim(), qh: "", ah: "" }); }
    }
    return L;
  });
  return { slug, name: meta.name, icon: meta.icon, role: meta.role || "", prep: meta.prep || "", order: +meta.order, line: meta.line, levels };
}
export const ROUND_ROLES = Object.entries(files).map(([f, s]) => parse(s, f)).sort((a, b) => a.order - b.order);
for (const r of ROUND_ROLES) if (!GROUPS.some(([, l]) => l.includes(r.slug))) throw new Error(`interview-rounds/${r.slug}: add it to GROUPS`);
export const ROUND_COUNT = ROUND_ROLES.reduce((n, r) => n + r.levels.reduce((a, l) => a + l.qa.length, 0), 0);
/** Everybody is asked these, so every role's page shows them too. */
export const EVERYONE = ROUND_ROLES.find((r) => r.slug === "everyone")!;
let done: Promise<Role[]> | undefined;
export const getRoundRoles = () => (done ??= (async () => {
  const md = await createMarkdownProcessor({ remarkPlugins: [remarkMath], rehypePlugins: [[rehypeKatex, { strict: false, throwOnError: true }] as any], shikiConfig: { themes: { light: "github-light", dark: "github-dark" }, wrap: true } as any });
  const R = async (s: string) => (await md.render(s)).code;
  for (const r of ROUND_ROLES) for (const l of r.levels) for (const x of l.qa) { x.qh = (await R(x.q)).trim().replace(/^<p>([\s\S]*)<\/p>$/, "$1"); x.ah = await R(x.a); }
  return ROUND_ROLES;
})());
