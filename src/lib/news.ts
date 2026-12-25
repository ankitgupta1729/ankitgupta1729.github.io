import latest from "../data/news/latest.json";
import { GLOSSARY } from "../data/glossary";
import { QUIZZES } from "../lib/quizzes";
export interface Item { t: string; u: string; s: string; d: number; o?: 1 }
export interface Digest { date: string; made?: string; news: Record<string, Item[]>; history: { y: number; t: string; u: string }[]; picture: null | { src: string; w: number; h: number; alt: string; by: string; licence: string; page: string }; featured: null | { t: string; d: string; u: string } }
const raw = latest as unknown as { updated: string; sections: Record<string, { name: string; items: Item[] }> };
const ORDER = ["ailabs", "ai", "technology", "software", "security", "science", "maths", "physics", "space", "biology", "chemistry", "engineering", "health", "world", "india", "politics", "economy", "environment", "education", "culture"];
export const NEWS = { ...raw, sections: Object.fromEntries([...ORDER, ...Object.keys(raw.sections)].filter((k, i, a) => raw.sections[k] && a.indexOf(k) === i).map((k) => [k, raw.sections[k]])) };
const files = import.meta.glob("../data/daily/*.json", { eager: true }) as Record<string, { default: Digest }>;
export const DIGESTS = Object.values(files).map((m) => m.default).sort((a, b) => b.date.localeCompare(a.date));
export const longDate = (d: string) => new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d + "T00:00:00Z"));
export const SECTION_NAMES = Object.fromEntries(Object.entries(NEWS.sections).map(([k, s]) => [k, s.name]));
export const SECTION_ICONS: Record<string, string> = { world: "globe", india: "map-pin", politics: "vote", science: "flask-conical", health: "stethoscope", technology: "cpu", ailabs: "sparkles", ai: "brain-circuit", software: "code-xml", security: "shield-check", maths: "sigma", physics: "atom", space: "telescope", biology: "dna", chemistry: "test-tubes", engineering: "bot", environment: "trees", economy: "hand-coins", education: "graduation-cap", culture: "palette" };
const questions = QUIZZES.flatMap((q) => q.questions).filter((q) => q.q.length < 260);
/** Front-page picks skip the most distressing stories. They still appear in full on the News page. */
export const gentle = (t: string) => !/suicid|detonat|explosives?\b|firearms?\b|cartridges?;|pistol|weapons? (seiz|haul)|seiz\w* .*(gun|weapon|drug)|crime branch|criminal plot|\brap(e|ed|ist)\b|murder|kill|stab|massacre|abuse|assault|dead|death|died|dies|miscarr|stillb|wrapped blanket|terror|hijack|jihad|qaeda|hostage|gunm[ae]n|shooting|genocid|lynch|tortur|claims? (the )?li[fv]es?|claims \w+ of|blaze|arrested|bomb|coup|crash|execut/i.test(t);

/** The same idea and question for everyone on a given day. */
export function pick(date: string) {
  const n = Math.floor(Date.parse(date + "T00:00:00Z") / 864e5);
  return { term: GLOSSARY[(n * 37) % GLOSSARY.length], question: questions[(n * 53) % questions.length], n };
}
