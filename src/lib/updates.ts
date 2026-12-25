// What the content pipeline added each day (written by scripts/daily-report.mjs). Shown at /updates and in /updates.xml.
import raw from "../data/updates.json";
export interface Report { date: string; at: string; totals: Record<string, number>; examItems: number; headlines: number; sections: number; digest: boolean; channelVideos: number; builds: number; posts: { t: string; u: string }[]; subjects: { slug: string; n: number; top: { t: string; u: string; k: string }[] }[] }
export const REPORTS = raw as Report[];
export const KIND_NAME: Record<string, string> = { w: "videos", r: "articles", s: "research papers", l: "podcast episodes" };
export const total = (r: Report) => Object.values(r.totals).reduce((a, b) => a + b, 0) + r.posts.length;
export const summary = (r: Report) => [Object.entries(r.totals).filter(([, v]) => v).map(([k, v]) => `${v} ${KIND_NAME[k]}`).join(", ") || "no new subject items", `${r.examItems} for exam pages`, `${r.channelVideos} channel videos`, `${r.headlines} news headlines`, r.posts.length ? `${r.posts.length} new articles` : ""].filter(Boolean).join(" · ");
