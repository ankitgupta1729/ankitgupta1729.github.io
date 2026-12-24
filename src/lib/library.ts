import { CHANNELS, type Video } from "./videos";
import { ALL } from "./fresh";
import { CATEGORIES, EXAMS } from "../consts";
/** Every video the site knows, once, newest first, with the subjects and exams it belongs to. */
export interface LibraryVideo { v: string; t: string; d: number; s: string; c: string[]; pick?: 1 }
const tags = new Map(ALL.filter((x) => x.k === "w").map((x) => [x.u.split("v=")[1], x]));
export const LIBRARY: LibraryVideo[] = (() => {
  const m = new Map<string, LibraryVideo>(), add = (v: Pick<Video, "v" | "t" | "d" | "pick">, s: string, c: string[]) => { const o = m.get(v.v); if (o) o.c = [...new Set([...o.c, ...c])]; else m.set(v.v, { v: v.v, t: v.t, d: v.d, s, c: [...new Set(c)], pick: v.pick }); };
  // A channel about everything has its videos sorted by title in update-fresh.mjs, so only those tags are used for it.
  for (const g of CHANNELS) for (const c of g.channels as any[]) for (const v of c.videos) add(v, c.n, [...(c.w ? [] : c.s ?? []), ...(c.x ?? []).map((x: string) => "exam:" + x), ...(tags.get(v.v)?.c ?? [])]);
  for (const [v, x] of tags) add({ v, t: x.t, d: x.d, pick: x.pick }, x.s, x.c);
  return [...m.values()].sort((a, b) => b.d - a.d);
})();
export const LIBRARY_TOPICS = [...CATEGORIES.map((c) => ({ id: c.slug as string, name: c.name })), ...EXAMS.map((e) => ({ id: "exam:" + e.slug, name: e.name + " exam" }))].filter((t) => LIBRARY.some((v) => v.c.includes(t.id)));
