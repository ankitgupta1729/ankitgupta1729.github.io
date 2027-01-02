// Solutions: past papers (src/data/pyq/*.md), and the shared pieces every solution uses: Markdown with maths
// rendered at build time, the narrated "video" steps, and reliable sources for each topic.
import { marked } from "marked";
import katex from "katex";
import { speak } from "./speech.js";

// Lessons that exist, so that a link to one not written yet shows as plain text rather than a broken link.
const LESSON_FILES = new Set(Object.keys(import.meta.glob("../data/lessons/*.md")).map((k) => k.replace(/^.*\/|\.md$/g, "")));
export const lessonExists = (href: string) => { const m = href.match(/^\/lessons\/([\w-]+)\/?(?:#.*)?$/); return !m || LESSON_FILES.has(m[1]); };
export const md = (s: string) => {
  const keep: string[] = [], hold = (h: string) => `@@${keep.push(h) - 1}@@`;
  const t = String(s || "")
    .replace(/```[\s\S]*?```/g, (m) => hold(marked.parse(m) as string))
    // Inline code keeps its dollar signs: `$` in code is never maths.
    .replace(/(?<!`)`([^`\n]+)`(?!`)/g, (m) => hold((marked.parseInline(m) as string)))
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, x) => hold(katex.renderToString(x, { displayMode: true, throwOnError: false, strict: false })))
    // \$ is a plain dollar sign (money, or a parser's end marker); inside $...$ it is KaTeX's own \$.
    .replace(/(?<!\\)\$((?:\\\$|[^$\n])+?)(?<!\\)\$/g, (_, x) => hold(katex.renderToString(x, { throwOnError: false, strict: false })))
    .replace(/\\\$/g, () => hold("$"));
  return (marked.parse(t) as string).replace(/@@(\d+)@@/g, (_, i) => keep[+i]).replace(/<pre>/g, '<pre tabindex="0">').replace(/<a href="(\/lessons\/[^"]*)">([\s\S]*?)<\/a>/g, (m, h, t) => (lessonExists(h) ? m : t)).replace(/<a href="http/g, '<a target="_blank" rel="noopener" href="http');
};

export interface Step { show: string; say: string }
const OPEN = ["Let's look at this one.", "Here's the question.", "Let's work through this together.", "OK, here's what we're asked.", "Let's think about this one carefully."];
const LINK = ["", "Next, ", "Now, ", "Then, ", "So, "];
/** Breaks a worked method into narrated steps: each numbered step or paragraph becomes one scene. */
export function steps(question: string, method: string, answer: string, seed = 0): Step[] {
  const blocks = method.replace(/```[\s\S]*?```/g, "").split(/\n(?=\d+\.\s)|\n\s*\n/).map((b) => b.replace(/^\d+\.\s*/, "").trim()).filter(Boolean);
  const out: Step[] = [{ show: md(question), say: OPEN[seed % OPEN.length] + " " + speak(question) }];
  blocks.forEach((b, i) => out.push({ show: md(b), say: (i ? LINK[(i + seed) % LINK.length] : "") + speak(b) }));
  if (answer) out.push({ show: `<div class="sol-final">${md(answer)}</div>`, say: "So the answer is " + speak(answer.replace(/<[^>]+>/g, "")) + "." });
  else out.push({ show: `<p class="sol-final">That's the solution.</p>`, say: "And that's the solution. Pause and replay any step you'd like to see again." });
  return out;
}

export interface Method { name: string; body: string }
export interface PYQ {
  id: string; n: string; part: string; kind: "mcq" | "msq" | "tf" | "num" | "long"; topic: string; q: string; options: string[];
  answer: string; methods: Method[]; code: string; refs: [string, string][]; plot: any | null;
  /** What the browser checks against: a letter, letters joined by ";", T/F, or a number or range "lo..hi". Empty for long answers. */
  key: string; marks: number | null; neg: number | null; verified: boolean; note: string; hint: string;
}
export interface Paper {
  id: string; exam: string; year: number; subject: string; title: string; paper: string; key: string; marking: string; notes: string; questions: PYQ[];
  /** official: the exam body's own paper. unofficial: a reliable copy, because the exam body doesn't publish it. */
  source: "official" | "unofficial";
  /** verified: every answer agrees with an official key. unverified: there is no official key for this paper. */
  status: "verified" | "unverified";
}
const LETTER = "abcdefgh";
export function parsePaper(raw: string): Paper {
  const fm = raw.match(/^---\n([\s\S]*?)\n---/)!;
  const meta: Record<string, string> = {};
  fm[1].split("\n").forEach((l) => { const i = l.indexOf(":"); if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim(); });
  const body = raw.slice(fm[0].length);
  const questions = body.split(/\n## /).slice(1).map((chunk) => {
    const [head, ...rest] = chunk.split("\n"), text = rest.join("\n");
    const [n, kind, topic, ans = "", flags = ""] = head.split("|").map((x) => x.trim());
    // flags: m=<marks> neg=<marks lost> part=<part> unverified note="..." hint="..."
    // hint is shown before the answer, so it must never give the answer away; note is shown only after
    // the question is answered or its solution is opened.
    const flag = (k: string) => flags.match(new RegExp(`(?:^|\\s)${k}=(\\S+)`))?.[1];
    const unverified = /(?:^|\s)unverified\b/.test(flags) || meta.status === "unverified";
    const parts = text.split(/\n### /), stem = parts[0];
    const choice = kind === "mcq" || kind === "msq";
    const options = choice ? [...stem.matchAll(/^- (.+)$/gm)].map((m) => m[1]) : [];
    const q = (choice ? stem.replace(/^- .+$/gm, "") : stem).trim();
    const methods: Method[] = [], refs: [string, string][] = []; let code = "", plot = null;
    for (const p of parts.slice(1)) {
      const [title, ...lines] = p.split("\n"), content = lines.join("\n").trim();
      if (/^Sources/.test(title)) for (const m of content.matchAll(/^- \[(.+?)\]\(((?:https?:|\/)[^)\s]+)\)/gm)) { if (lessonExists(m[2])) refs.push([m[1], m[2]]); }
      else if (/^Check it/.test(title)) code = content.replace(/^```\w*\n?|```$/g, "").trim();
      else if (/^Plot/.test(title)) plot = JSON.parse(content);
      else methods.push({ name: title.trim(), body: content });
    }
    const k = kind as PYQ["kind"];
    const range = (a: string) => a.replace("..", " to ");
    const answer = k === "tf" ? (ans === "T" ? "True" : "False") : k === "mcq" ? `(${ans}) ${options[LETTER.indexOf(ans)] ?? ""}` : k === "msq" ? ans.split(";").map((x) => `(${x.trim()}) ${options[LETTER.indexOf(x.trim())] ?? ""}`).join("; ") : k === "num" ? range(ans) : "";
    const num = (v?: string) => (v == null || v === "" || isNaN(+v) ? null : +v);
    return { id: n.toLowerCase(), n, part: flag("part") ?? (/^Q\d/.test(n) ? "" : n.replace(/\d.*$/, "")), kind: k, topic, q, options, answer, methods, code, refs, plot,
      key: k === "long" ? "" : k === "msq" ? ans.split(";").map((x) => x.trim()).sort().join(";") : ans, marks: num(flag("m")), neg: num(flag("neg")), verified: !unverified, note: (flags.match(/note="([^"]*)"/) || [])[1] || "", hint: (flags.match(/hint="([^"]*)"/) || [])[1] || "" };
  });
  return { id: meta.id, exam: meta.exam, year: +meta.year, subject: meta.subject, title: meta.title, paper: meta.paper, key: meta.key, marking: meta.marking, notes: meta.notes || "", questions,
    source: meta.source === "unofficial" ? "unofficial" : "official", status: meta.status === "unverified" ? "unverified" : "verified" };
}
const RAW = import.meta.glob("../data/pyq/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
export const PAPERS: Paper[] = Object.values(RAW).map(parsePaper).sort((a, b) => a.exam.localeCompare(b.exam) || b.year - a.year);
export const POLY = { name: "Poly", handle: "@poly", role: "Polymath's solutions account" };

// Reliable sources by topic, for practice questions and tests. The first rule that matches wins; the subject rule is the fallback.
const W = (t: string) => [`Wikipedia: ${t.replace(/_/g, " ")}`, `https://en.wikipedia.org/wiki/${t}`] as [string, string];
const OS = (t: string, slug: string) => [`OpenStax: ${t}`, `https://openstax.org/details/books/${slug}`] as [string, string];
const OCW = (t: string, slug: string) => [`MIT OpenCourseWare: ${t}`, `https://ocw.mit.edu/courses/${slug}/`] as [string, string];
const NCERT: [string, string] = ["NCERT textbooks (free, official)", "https://ncert.nic.in/textbook.php"];
const RULES: [RegExp, [string, string][]][] = [
  [/software testing|test automation/i, [["ISTQB: Foundation Level syllabus (free)", "https://www.istqb.org/certifications/certified-tester-foundation-level/"], ["Selenium documentation", "https://www.selenium.dev/documentation/"], ["Playwright documentation", "https://playwright.dev/docs/intro"]]],
  [/^The HR round/i, [W("Job_interview"), W("Situation,_task,_action,_result")]],
  [/^Managerial and lead/i, [["DORA: research on how teams deliver software", "https://dora.dev/"], W("Situation,_task,_action,_result")]],
  [/recurrence|master theorem|complexity|sorting|algorithm|hashing|heap|data structure|graph/i, [OCW("6.006 Introduction to Algorithms", "6-006-introduction-to-algorithms-spring-2020"), W("Master_theorem_(analysis_of_algorithms)"), W("Analysis_of_algorithms")]],
  [/operating system|scheduling|deadlock|process/i, [["Operating Systems: Three Easy Pieces (free book)", "https://pages.cs.wisc.edu/~remzi/OSTEP/"], W("Scheduling_(computing)"), W("Deadlock_(computer_science)")]],
  [/dbms|normalis|normaliz|transaction|functional dependenc|key/i, [W("Database_normalization"), W("Functional_dependency"), W("ACID")]],
  [/network|tcp|ip address|protocol/i, [W("Transmission_Control_Protocol"), W("Classless_Inter-Domain_Routing"), W("OSI_model")]],
  [/automata|theory of computation|formal language|computab/i, [W("Finite-state_machine"), W("Regular_language"), W("Computability_theory")]],
  [/digital logic|electronics/i, [W("Boolean_algebra"), W("Logic_gate")]],
  [/signals/i, [W("Fourier_transform"), OCW("6.003 Signals and Systems", "6-003-signals-and-systems-fall-2011")]],
  [/linear algebra|matri|eigen/i, [OCW("18.06 Linear Algebra", "18-06-linear-algebra-spring-2010"), W("Eigenvalues_and_eigenvectors")]],
  [/probab|bayes|distribution|estimation|statistic|metrics|model selection|regularis/i, [OS("Introductory Statistics", "introductory-statistics-2e"), OCW("18.05 Probability and Statistics", "18-05-introduction-to-probability-and-statistics-spring-2022"), W("Bayes'_theorem")]],
  [/group|ring|algebra$|polynomial/i, [OCW("18.701 Algebra I", "18-701-algebra-i-fall-2010"), W("Group_theory")]],
  [/topolog|metric/i, [W("Topological_space"), W("Metric_space")]],
  [/analysis|series|sequence|limit|continu|calculus|derivative|integral|differential/i, [OS("Calculus Volume 1", "calculus-volume-1"), OS("Calculus Volume 2", "calculus-volume-2"), OCW("18.100A Real Analysis", "18-100a-real-analysis-fall-2020")]],
  [/complex analysis/i, [W("Complex_analysis"), W("Cauchy's_integral_formula")]],
  [/number theory|divisib|modular|divisor|factorial|lcm|prime/i, [W("Modular_arithmetic"), W("Fundamental_theorem_of_arithmetic"), W("Fermat's_little_theorem")]],
  [/combinator|counting|permutation|pigeonhole/i, [OCW("6.042J Mathematics for Computer Science", "6-042j-mathematics-for-computer-science-fall-2010"), W("Combination"), W("Pigeonhole_principle")]],
  [/inequalit/i, [W("Inequality_of_arithmetic_and_geometric_means"), W("Cauchy–Schwarz_inequality")]],
  [/quadratic|sequences & series|irrational|functions|geometry|logarithm/i, [NCERT, OS("Algebra and Trigonometry", "algebra-and-trigonometry-2e")]],
  [/rotation|newton|kinematic|mechanic|work|energy|gravitation|oscillation|wave|projectile/i, [OS("University Physics Volume 1", "university-physics-volume-1"), NCERT, OCW("8.01SC Classical Mechanics", "8-01sc-classical-mechanics-fall-2016")]],
  [/electro|current|electric|magnet|optic/i, [OS("University Physics Volume 2", "university-physics-volume-2"), OS("University Physics Volume 3", "university-physics-volume-3"), NCERT]],
  [/quantum|atomic|relativity|thermal|thermodynamic|statistical physics|estimation|mathematical methods/i, [OS("University Physics Volume 3", "university-physics-volume-3"), OCW("8.04 Quantum Physics I", "8-04-quantum-physics-i-spring-2016"), OS("University Physics Volume 2", "university-physics-volume-2")]],
  [/mole|redox|bonding|ionic|atomic structure|periodic|stoichiometr|chemistry/i, [OS("Chemistry 2e", "chemistry-2e"), NCERT]],
  [/genetic|cell|molecular|physiolog|respiration|plant|neural|excretion|circulation|endocrine|biology|body/i, [OS("Biology 2e", "biology-2e"), NCERT, ["Khan Academy: Biology", "https://www.khanacademy.org/science/biology"]]],
  [/polity|judiciary|fundamental rights|parliament|local government|directive/i, [["The Constitution of India (official text)", "https://legislative.gov.in/constitution-of-india/"], NCERT]],
  [/econom/i, [OS("Principles of Economics", "principles-economics-3e"), ["Reserve Bank of India: Publications", "https://www.rbi.org.in/Scripts/Publications.aspx"]]],
  [/history/i, [NCERT, W("Indian_independence_movement")]],
  [/geography|environment|earth|geology|climate/i, [NCERT, ["NASA Earth Observatory", "https://earthobservatory.nasa.gov/"]]],
  [/space|astronom/i, [OS("Astronomy 2e", "astronomy-2e"), ["NASA Science", "https://science.nasa.gov/"]]],
  [/medicine|psychology/i, [OS("Psychology 2e", "psychology-2e"), ["MedlinePlus (US National Library of Medicine)", "https://medlineplus.gov/"]]],
  [/arithmetic|percent|profit|interest|average|ratio|time|speed|mixture|alligation|number system/i, [["NCERT Mathematics, Classes 6 to 10", "https://ncert.nic.in/textbook.php"], ["Khan Academy: Arithmetic", "https://www.khanacademy.org/math/arithmetic"]]],
  [/verbal|reasoning|language|literature|art|music|philosophy|law|politics/i, [["Khan Academy", "https://www.khanacademy.org/"], ["Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/"]]],
];
export function refsFor(...words: string[]): [string, string][] {
  const s = words.join(" ");
  for (const [re, r] of RULES) if (re.test(s)) return r;
  return [NCERT, ["Khan Academy", "https://www.khanacademy.org/"]];
}
