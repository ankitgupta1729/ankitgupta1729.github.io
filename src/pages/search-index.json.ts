import { ROUND_ROLES } from "../lib/interview-rounds";
import { REPORTS } from "../data/interview-companies";
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { categoryName, plain } from "../lib/utils";
import { PROJECTS, NAV, CREATOR, EXAMS } from "../consts";
import { EXAM_ALERTS } from "../lib/examAlerts";
import { GLOSSARY } from "../data/glossary";
import { FORMULAS } from "../data/formulas";
import { QUIZZES } from "../lib/quizzes";
import { PRACTICE } from "../data/practice";
import { PAPERS } from "../lib/solutions";
import { LESSONS } from "../lib/lessons";
import { SYLLABI } from "../data/syllabus";
import { TOOLS } from "../data/tools";
import { SIMS } from "../lab3d/meta";
import { rawTracks } from "../lib/learn";
import { COUNTRIES, MEASURES, value, fmt } from "../lib/atlas";
import ELEMENTS from "../data/elements.json";
import { TOPICS, introOf } from "../lib/topics";
import { PREP } from "../lib/job-prep";
import { HELP } from "../data/help";
import LIBRARY from "../data/library.json";
import TIMELINE from "../data/timeline.json";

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
  for (const t of TOPICS) rows.push([t.name, "", `topics/${t.key}/`, "Topic", introOf(t.key) ? `${introOf(t.key)!.x} (From Wikipedia, CC BY-SA 4.0.)` : `Courses, videos, podcasts and reading on ${t.name.toLowerCase()}.`, `${t.subjectName} course courses lecture lectures textbook learn topic`]);
  for (const p of PREP) { const url = `jobs/prepare/${p.slug}/`; rows.push([`${p.name}: prepare for the job`, "", url, "Job guide", `${p.line} Also advertised as ${p.titles}.`, "job jobs career role roadmap prepare interview fresher experienced salary india"]); sections(p.slug, p.name, url, "Job guide", p.body); for (const q of p.qa) rows.push([plain(q.q), "", url + "#questions", "Interview question", plain(q.a.replace(/```[\s\S]*?```/g, "")), p.name]); }
  for (const [t, u, x, k] of HELP) rows.push([t, "", u, "Site help", x, k]);
  for (const x of LIBRARY as any[]) { rows.push([x.title + (x.vol ? `, ${x.vol}` : ""), "", `library/read/#${x.id}`, "PDF notes", x.sub, `pdf revision notes ${x.group}`]); if (x.open) for (const [, t, p] of x.toc || []) rows.push([t, x.title, `library/read/#${x.id}/${p}`, "PDF notes", `Page ${p}`]); }
  for (const n of await getCollection("notes")) sections(n.id, n.data.title, `notes/${n.id}/`, "Notes", n.body ?? "");
  for (const t of rawTracks()) for (const l of t.lessons) {
    const url = l.url.slice(1) + "/";
    rows.push([l.title, "", url, "Lesson", plain(l.one), `interview ${t.title}`]);
    sections(l.slug, l.title, url, "Lesson", l.body.replace(/^::.*$/gm, "").replace(/```[\s\S]*?```/g, ""));
    for (const q of l.qa) rows.push([plain(q.q), "", url + "#questions", "Interview question", plain(q.a.replace(/```[\s\S]*?```/g, "")), t.title]);
  }
  for (const r of ROUND_ROLES) { const url = `interview/rounds/${r.slug}/`; rows.push([r.slug === "everyone" ? r.name : `${r.name}: interview questions by level`, "", url, "Interview guide", r.line, "interview rounds fresher experienced senior lead manager hr managerial technical"]); for (const l of r.levels) for (const q of l.qa) rows.push([plain(q.q), "", `${url}#${q.id.slice(7).replace(/\//g, "-")}`, "Interview question", plain(q.a.replace(/```[\s\S]*?```/g, "")), `${r.name} ${l.id}`]); }
  rows.push(["What different employers ask in interviews", "", "interview/companies/", "Interview guide", REPORTS.map((r) => `${r.who}, ${r.role}: ${r.asked}`).join(" "), "company companies service product startup bank tcs infosys amazon google microsoft flipkart"]);
  for (const g of GLOSSARY) rows.push([g.term, "", `glossary/#${g.id}`, "Glossary", g.def]);
  for (const f of FORMULAS) rows.push([f.name, f.topic, `formulas/#${f.id}`, "Formula", `${f.note} $${f.tex}$`]);
  for (const p of PROJECTS.filter((p) => !p.self)) rows.push([p.name, "", `projects/${p.slug}/`, "App", `${p.tagline}. ${p.description} ${p.highlights.join(". ")}. Built with ${p.tech.join(", ")}.`]);
  for (const e of EXAMS) rows.push([`${e.name} preparation`, "", `exams/${e.slug}/`, "Exam", `${e.blurb} Subjects: ${e.subjects.join(", ")}.`]);
  for (const q of QUIZZES) rows.push([q.title, "", `quiz/?id=${q.slug}`, "Mock test", `${q.subject}, ${q.difficulty}, ${q.questions.length} questions in ${q.minutes} minutes.`]);
  for (const l of LESSONS) rows.push([l.title, "", `lessons/${l.slug}/`, "Lesson", `${l.summary}\n\n${l.html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").slice(0, 4000)}`, `${l.subject} ${l.unit} ${l.exams.join(" ")}`]);
  for (const x of SYLLABI) rows.push([`${x.name} syllabus`, "", `syllabus/${x.exam}/`, "Syllabus", x.pattern, x.subjects.map((s) => s.name).join(" ")]);
  for (const p of PAPERS) { rows.push([p.title + ", solved", "", `pyq/${p.id}/`, "Past paper", p.marking, p.subject]); for (const q of p.questions) rows.push([`${p.title} ${q.n}: ${q.topic}`, "", `pyq/${p.id}/#${q.id}`, "Past paper", `${q.q}\n\n${q.methods[0]?.body ?? ""}`, `${p.subject} ${q.topic}`]); }
  for (const p of PRACTICE) rows.push([p.title, "", `practice/#${p.id}`, "Practice", `${p.q}\n\n${p.a}`, `${p.subject} ${p.topic}`]);
  for (const t of TOOLS) rows.push([t.title, "", `playground/${t.slug}/`, "Tool", `${t.blurb} ${t.how.join(" ")}`, t.tags]);
  for (const s of SIMS) rows.push([`${s.name} in 3D`, "", `3d/${s.id}/`, "3D model", `${s.line} ${s.idea.join(" ")} ${s.tries.join(" ")}`, "3d simulation interactive model visualisation animation"]);
  for (const c of COUNTRIES) rows.push([c.name, "", `atlas/${c.slug}/`, "Country", `${c.capital ? `The capital of ${c.name} is ${c.capital}. ` : ""}It is in ${c.sub || c.region}. ${c.langs.length ? `Languages: ${c.langs.join(", ")}. ` : ""}${c.money.length ? `Currency: ${c.money.join(", ")}. ` : ""}${MEASURES.filter((m) => ["pop", "life", "ppp"].includes(m.k) && value(c, m.k) != null).map((m) => `${m.name}: ${fmt(value(c, m.k), m.f)}.`).join(" ")}`, "country capital population currency"]);
  for (const e of ELEMENTS as any[]) rows.push([e[2], "", "elements/", "Element", `${e[2]} (${e[1]}) is element ${e[0]}. ${e[4] === "Unknown" ? "" : `Family: ${e[4].toLowerCase()}. `}${e[3] ? `Atomic mass ${e[3]}. ` : ""}${e[17]}.`, `chemical element ${e[1]}`]);
  for (const t of TIMELINE as any[]) rows.push([t[2], "", "timeline/", "Timeline", `${t[0] < -11999 ? "" : t[0] < 0 ? -t[0] + " BCE. " : t[0] + ". "}${t[3]}`]);
  for (const n of NAV) rows.push([n.name, "", n.href.slice(1) + (n.href === "/" ? "" : "/"), "Page", ""]);
  rows.push([CREATOR.name, "", "about/#creator", "About", CREATOR.bio]);
  return new Response(JSON.stringify({ rows, exams: EXAM_ALERTS.map((e) => ({ name: e.name, org: e.org, date: e.examDate, start: e.applyStart, end: e.applyEnd, firm: e.firm, link: e.link })), quiz: QUIZZES.flatMap((q) => q.questions.map((x) => [q.exam, q.subject, x.topic, x.q, x.options, x.answer, x.explain])) }), { headers: { "Content-Type": "application/json" } });
};
