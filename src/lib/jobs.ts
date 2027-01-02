// Openings in India, collected by scripts/update-jobs.mjs, and the government notices checked by hand.
import { readFileSync, existsSync } from "node:fs";
import { KINDS as RAW } from "../../scripts/jobs-lib.mjs";
import hand from "../data/jobs-govt.json";
export interface Job { id: string; t: string; o: string; c: string[]; a?: string; k: string; u: string; p: string; f: string; s: string[]; x: string; y?: [number, number | null]; l?: "intern" | "fresher"; w?: "remote" | "hybrid" | "onsite"; e?: string; j?: string; m?: string }
export interface Govt { org: string; post: string; n?: number; open: string; end: string; need?: string; age?: string; pay?: string; ref?: string; u: string; apply?: string; checked?: string; src?: string }
const file = "src/data/jobs.json";
const raw = (existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : { updated: "", jobs: [], govt: [] }) as { updated: string; jobs: Job[]; govt: Govt[] };
export const UPDATED = raw.updated;
export const TODAY = new Date(Date.now() + 5.5 * 36e5).toISOString().slice(0, 10);
export const JOBS = raw.jobs.filter((j) => !j.e || j.e >= TODAY).sort((a, b) => (b.p || "").localeCompare(a.p || "") || a.id.localeCompare(b.id));
/** The order readers see. RAW's own order is the order in which titles are tested, so a kind missing here goes after these. */
const ORDER = ["software-engineer", "qa", "security", "data-analyst", "data-scientist", "data-engineer", "ml-engineer", "ai-engineer", "mlops", "devops", "it-support", "hardware", "product", "design", "finance", "sales", "support", "people"];
const place = (id: string) => (ORDER.includes(id) ? ORDER.indexOf(id) : ORDER.length);
export const KINDS = [...[...new Map((RAW as [string, string, RegExp][]).map(([id, name]) => [id, { id, name }])).values()].sort((a, b) => place(a.id) - place(b.id)), { id: "other", name: "Other work" }];
export const kindName = (id: string) => KINDS.find((k) => k.id === id)?.name ?? "Other work";
export const EMPLOYERS = new Set(JOBS.map((j) => j.o)).size;
/** Hand-checked notices first, then the ones the official pages bring. Sorted by the day they close. */
const words = (t: string) => new Set(t.toLowerCase().match(/[a-z]{4,}/g) || []);
/** The same notice typed by hand, with more detail: same reference, or same employer and last day with three words in common. */
const typed = (g: Govt) => (hand as Govt[]).some((h) => (g.ref && h.ref === g.ref) || (h.org === g.org && h.end && h.end === g.end && [...words(h.post)].filter((w) => words(g.post).has(w)).length >= 3));
export const GOVT: Govt[] = [...(hand as Govt[]), ...raw.govt.filter((g) => !typed(g))].filter((g) => !g.end || g.end >= TODAY).sort((a, b) => (a.end || "9").localeCompare(b.end || "9") || b.open.localeCompare(a.open));
export const day = (d: string) => (d ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(d + "T00:00:00Z")) : "");
export const yearsText = (j: Job) => (j.l === "intern" ? "Internship" : j.y ? (j.y[1] ? `${j.y[0]} to ${j.y[1]} years` : j.y[0] ? `${j.y[0]}+ years` : "Freshers") : j.l === "fresher" ? "Freshers" : "Experience not stated");
export const MODE = { remote: "Remote", hybrid: "Hybrid", onsite: "On site" } as const;
export const placeText = (j: Job) => [j.c.join(", ") || j.a || (j.w === "remote" ? "" : "India"), j.w ? MODE[j.w] : ""].filter(Boolean).join(" · ") || "India";
