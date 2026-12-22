import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { categoryName, plain } from "../lib/utils";
import { PROJECTS, NAV, CREATOR, EXAMS } from "../consts";
import { EXAM_ALERTS } from "../lib/examAlerts";
import { GLOSSARY } from "../data/glossary";
import { FORMULAS } from "../data/formulas";
import { QUIZZES } from "../lib/quizzes";
import { PRACTICE } from "../data/practice";
import { TOOLS } from "../data/tools";

// One index feeds the command palette, the search page and the assistant.
// Row: [title, section heading, url, kind, text, extra keywords]
export const GET: APIRoute = async () => {
  const rows: [string, string, string, string, string, string?][] = [];
  const sections = (id: string, title: string, url: string, kind: string, body: string) => {
    const text = body.replace(/^---[\s\S]*?---/, "").replace(/^import .*$/gm, "");
    const slugs = new Map<string, number>();
    for (const part of text.split(/^(?=#{2,3} )/m)) {
      const m = part.match(/^#{2,3} (.+)/); const head = m ? plain(m[1]) : "";
      const t = plain(m ? part.slice(part.indexOf("\n")) : part); if (t.length < 40) continue;
      let slug = head.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").trim().replace(/\s/g, "-");
      const n = slugs.get(slug) ?? 0; slugs.set(slug, n + 1); if (n) slug += "-" + n;
      rows.push([title, head, url + (head ? "#" + slug : ""), kind, t]);
    }
  };
  for (const p of (await getCollection("blog")).filter((p) => !p.data.draft)) {
    rows.push([p.data.title, "", `blog/${p.id}/`, "Article", p.data.description, `${categoryName(p.data.category)} ${p.data.tags.join(" ")}`]);
    sections(p.id, p.data.title, `blog/${p.id}/`, "Article", p.body ?? "");
  }
  for (const n of await getCollection("notes")) sections(n.id, n.data.title, `notes/${n.id}/`, "Notes", n.body ?? "");
  for (const g of GLOSSARY) rows.push([g.term, "", `glossary/#${g.id}`, "Glossary", g.def]);
  for (const f of FORMULAS) rows.push([f.name, f.topic, `formulas/#${f.id}`, "Formula", `${f.note} $${f.tex}$`]);
  for (const p of PROJECTS.filter((p) => !p.self)) rows.push([p.name, "", `projects/${p.slug}/`, "App", `${p.tagline}. ${p.description} ${p.highlights.join(". ")}. Built with ${p.tech.join(", ")}.`]);
  for (const e of EXAMS) rows.push([`${e.name} preparation`, "", `exams/${e.slug}/`, "Exam", `${e.blurb} Subjects: ${e.subjects.join(", ")}.`]);
  for (const q of QUIZZES) rows.push([q.title, "", `quiz/?id=${q.slug}`, "Mock test", `${q.subject}, ${q.difficulty}, ${q.questions.length} questions in ${q.minutes} minutes.`]);
  for (const p of PRACTICE) rows.push([p.title, "", `practice/#${p.id}`, "Practice", `${p.q}\n\n${p.a}`, `${p.subject} ${p.topic}`]);
  for (const t of TOOLS) rows.push([t.title, "", `playground/${t.slug}/`, "Tool", `${t.blurb} ${t.how.join(" ")}`, t.tags]);
  for (const n of NAV) rows.push([n.name, "", n.href.slice(1) + (n.href === "/" ? "" : "/"), "Page", ""]);
  rows.push([CREATOR.name, "", "about/#creator", "About", CREATOR.bio]);
  return new Response(JSON.stringify({ rows, exams: EXAM_ALERTS.map((e) => ({ name: e.name, org: e.org, date: e.examDate, start: e.applyStart, end: e.applyEnd, firm: e.firm, link: e.link })), quiz: QUIZZES.flatMap((q) => q.questions.map((x) => [q.exam, q.subject, x.topic, x.q, x.options, x.answer, x.explain])) }), { headers: { "Content-Type": "application/json" } });
};
