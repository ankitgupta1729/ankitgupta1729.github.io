import topics from "../data/topics.json";
import learn from "../data/learn.json";
import archive from "../data/archive.json";
import courses from "../data/courses.json";
import { CATEGORIES } from "../consts";
import type { Fresh, Kind } from "./fresh";
/** The topics inside each subject. scripts/update-learn.mjs fills in the lasting material, scripts/update-fresh.mjs the newest. */
export interface Topic { id: string; name: string; subject: string; subjectName: string; key: string; url: string; re: RegExp }
export interface Course { t: string; u: string; y?: number }
export interface Playlist { p: string; t: string; by: string; v: string; n: number }
type Item = Fresh & { k: Kind; c: string[] };
const data = learn as unknown as { at: Record<string, number>; topics: Record<string, { at: number; intro?: { t: string; x: string; u: string }; courses: Course[]; lists: string[] }>; lists: Record<string, Omit<Playlist, "p">>; books: Record<string, Course[]> };
export const TOPICS: Topic[] = CATEGORIES.flatMap((c) => ((topics as Record<string, { id: string; name: string; words: string }[]>)[c.slug] ?? []).map((t) => ({ id: t.id, name: t.name, subject: c.slug, subjectName: c.name, key: `${c.slug}/${t.id}`, url: `/topics/${c.slug}/${t.id}`, re: new RegExp(t.words, "i") })));
export const topicsOf = (subject: string) => TOPICS.filter((t) => t.subject === subject);
export const topic = (key: string) => TOPICS.find((t) => t.key === key)!;
const by = new Map<string, Item[]>(); for (const x of archive as unknown as Item[]) for (const k of x.c) by.set(k, [...(by.get(k) ?? []), x]);
/** The newest items of a kind in one or more topics, once each. */
export const newest = (keys: string[], kind: Kind, n: number) => { const m = new Map<string, Item>(); for (const k of keys) for (const x of by.get(k) ?? []) if (x.k === kind) m.set(x.u, x); return [...m.values()].sort((a, b) => b.d - a.d).slice(0, n); };
export const introOf = (key: string) => data.topics[key]?.intro;
export const coursesOf = (key: string) => data.topics[key]?.courses ?? [];
/** Complete video courses: the ones chosen by hand first, then MIT's. */
export const playlistsOf = (key: string): Playlist[] => { const ids = [...new Set([...(courses as { p: string; topics: string[] }[]).filter((c) => c.topics.includes(key)).map((c) => c.p), ...(data.topics[key]?.lists ?? [])])]; const seen = new Set<string>(); return ids.filter((p) => data.lists[p]).map((p) => ({ p, ...data.lists[p] })).filter((x) => { const k = x.t.toLowerCase(); return seen.has(k) ? false : seen.add(k); }); };
export const booksOf = (t: Topic) => { const l = data.books[t.subject] ?? [], fit = l.filter((b) => t.re.test(b.t)); return [...fit, ...l.filter((b) => !fit.includes(b))].slice(0, 3); };
export const PLAYLISTS = Object.keys(data.lists).length;
/** Topics with the most new things in the last seven days, from at least three sources, and no more than two from one subject. */
export const busy = (n: number) => { const from = Math.max(0, ...(archive as unknown as Item[]).filter((x) => !x.pick).map((x) => x.d)) - 7 * 864e5, per: Record<string, number> = {}; return TOPICS.map((t) => { const l = (by.get(t.key) ?? []).filter((x) => x.d > from && !x.pick); return { t, n: l.length, from: new Set(l.map((x) => x.s)).size }; }).filter((x) => x.from >= 3).sort((a, b) => b.n - a.n || b.from - a.from).filter((x) => (per[x.t.subject] = (per[x.t.subject] ?? 0) + 1) <= 2).slice(0, n); };
/** The site's subjects that each exam draws on. */
export const EXAM_SUBJECTS: Record<string, string[]> = { "iit-jee": ["physics", "chemistry", "mathematics"], neet: ["biology", "physics", "chemistry"], gate: ["technology", "mathematics", "data-science", "machine-learning"], "isi-cmi": ["mathematics", "data-science"], cmi: ["mathematics", "technology", "data-science"], tifr: ["mathematics", "physics", "technology"], imsc: ["mathematics", "physics", "technology"], jest: ["physics", "technology"], "iit-jam": ["mathematics", "physics", "data-science"], "iiser-nest": ["physics", "chemistry", "mathematics", "biology"], cat: ["mathematics", "economics", "psychology", "philosophy"], upsc: ["politics", "history", "economics", "environment", "law"] };
/** Topics that go with each interview track. */
export const TRACK_TOPICS: Record<string, string[]> = { maths: ["mathematics/linear-algebra", "mathematics/calculus"], probability: ["data-science/probability", "data-science/statistics"], experiments: ["data-science/experiments", "data-science/statistics"], "ml-foundations": ["machine-learning/supervised-learning", "machine-learning/training-and-optimisation"], algorithms: ["machine-learning/supervised-learning", "machine-learning/unsupervised-learning"], "deep-learning": ["machine-learning/neural-networks", "machine-learning/training-and-optimisation"], vision: ["ai/computer-vision", "machine-learning/neural-networks"], nlp: ["machine-learning/transformers", "ai/large-language-models"], llms: ["ai/large-language-models", "machine-learning/transformers"], "genai-apps": ["ai/ai-agents", "ai/generative-ai"], "time-series": ["data-science/forecasting", "data-science/statistics"], python: ["technology/programming", "data-science/data-analysis"], sql: ["technology/databases", "data-science/data-engineering"], dsa: ["technology/algorithms", "technology/theory-of-computation"], "cs-fundamentals": ["technology/operating-systems", "technology/computer-networks", "technology/databases"], "data-engineering": ["data-science/data-engineering", "technology/databases"], mlops: ["machine-learning/machine-learning-in-practice", "technology/software-engineering"], "system-design": ["technology/software-engineering", "technology/computer-networks"] };
