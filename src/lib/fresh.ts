import data from "../data/fresh.json";
import { CATEGORIES } from "../consts";
import type { Video } from "./videos";
/** What scripts/update-fresh.mjs gathered: things to watch, read and study for each subject. Titles, links and dates only. */
/** a and m: a podcast episode's sound file and its length in minutes. pick: added by hand, so d is the day it was added and not the day it came out. */
export interface Fresh { t: string; u: string; s: string; d: number; pick?: 1; a?: string; m?: number }
export type Kind = "w" | "r" | "s" | "l";
const raw = data as unknown as { updated: string; subjects: Record<string, Record<Kind, Fresh[]>>; exams: Record<string, Fresh[]> };
export const FRESH_UPDATED = raw.updated;
export const KINDS: { id: Kind; name: string; icon: string; verb: string }[] = [{ id: "w", name: "Videos", icon: "circle-play", verb: "Watch" }, { id: "r", name: "Articles", icon: "book-open", verb: "Read" }, { id: "s", name: "Research papers", icon: "file-text", verb: "Study" }, { id: "l", name: "Podcasts", icon: "headphones", verb: "Listen" }];
export const freshFor = (slug: string): Record<Kind, Fresh[]> => raw.subjects[slug] ?? { w: [], r: [], s: [], l: [] };
export const asVideo = (x: Fresh): Video => ({ v: x.u.split("v=")[1], t: x.t, d: x.d, by: x.s, h: "", group: "", pick: x.pick });
export const examVideos = (slug: string) => (raw.exams[slug] ?? []).map(asVideo);
/** Everything once, newest first, with every subject it belongs to. */
export const ALL = (() => { const m = new Map<string, Fresh & { k: Kind; c: string[] }>(); for (const c of CATEGORIES) for (const { id } of KINDS) for (const x of freshFor(c.slug)[id] ?? []) { const o = m.get(x.u); if (o) o.c.push(c.slug); else m.set(x.u, { ...x, k: id, c: [c.slug] }); } return [...m.values()].sort((a, b) => b.d - a.d); })();
export const SOURCE_COUNT = new Set(ALL.map((x) => x.s)).size;
export const SUGGEST = "https://github.com/ankitgupta1729/ankitgupta1729.github.io/issues/new?template=add-source.yml";
