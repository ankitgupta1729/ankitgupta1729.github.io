// Once a day: what the content pipeline added in the last 24 hours.
// Writes src/data/updates.json (newest first, last 60 days), which becomes /updates and /updates.xml,
// and prints the report as Markdown on stdout for the GitHub issue comment that emails the owner.
import fs from "node:fs";
import { execSync } from "node:child_process";

const DAY = 864e5, now = Date.now(), since = now - DAY;
const read = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const sh = (c) => { try { return execSync(c, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim(); } catch { return ""; } };
const SITE = "https://ankitgupta1729.github.io";
const KIND = { w: "videos", r: "articles", s: "research papers", l: "podcast episodes" };
const today = new Date(now + 5.5 * 36e5).toISOString().slice(0, 10); // India date

const fresh = read("src/data/fresh.json");
const bySubject = [], totals = { w: 0, r: 0, s: 0, l: 0 };
for (const [slug, kinds] of Object.entries(fresh.subjects || {})) {
  const row = { slug, n: 0, top: [] };
  for (const [k, items] of Object.entries(kinds)) for (const x of items || []) if (x.d >= since && !x.pick) { totals[k] = (totals[k] || 0) + 1; row.n++; if (row.top.length < 3) row.top.push({ t: x.t, u: x.u, k }); }
  if (row.n) bySubject.push(row);
}
bySubject.sort((a, b) => b.n - a.n);
let examItems = 0; for (const items of Object.values(fresh.exams || {})) for (const x of items || []) if (x.d >= since) examItems++;

let headlines = 0, sections = 0;
try { const n = read("src/data/news/latest.json"); for (const s of Object.values(n.sections || {})) { sections++; for (const x of (Array.isArray(s) ? s : s.items || [])) if (!x.d || new Date(x.d).getTime() >= since) headlines++; } } catch {}
const digest = fs.existsSync(`src/data/daily/${today}.json`);

let channelVideos = 0;
try { const v = read("src/data/news/videos.json"); for (const c of Object.values(v.channels || {})) for (const x of (Array.isArray(c) ? c : c.videos || [])) if ((x.d || 0) >= since) channelVideos++; } catch {}

const added = sh(`git log --since="24 hours ago" --diff-filter=A --name-only --pretty=format: -- src/content`).split("\n").filter((f) => /\.(md|mdx)$/.test(f));
const posts = [...new Set(added)].map((f) => { const m = fs.existsSync(f) ? fs.readFileSync(f, "utf8").match(/^title:\s*["']?(.+?)["']?\s*$/m) : null; return { t: m ? m[1] : f, u: `${SITE}/${f.includes("/blog/") ? "blog/" + f.split("/").pop().replace(/\.mdx?$/, "") : ""}` }; });
const builds = Number(sh(`git log --since="24 hours ago" --oneline | wc -l`)) || 0;

const report = {
  date: today, at: new Date(now).toISOString(), totals, examItems, headlines, sections, digest, channelVideos, builds,
  posts, subjects: bySubject.slice(0, 12).map((r) => ({ slug: r.slug, n: r.n, top: r.top })),
};
const all = fs.existsSync("src/data/updates.json") ? read("src/data/updates.json") : [];
const keep = [report, ...all.filter((r) => r.date !== today)].slice(0, 60);
fs.writeFileSync("src/data/updates.json", JSON.stringify(keep, null, 1) + "\n");

const n = Object.values(totals).reduce((a, b) => a + b, 0);
const md = [
  `### Polymath, ${today}: ${n + posts.length} new things in the last 24 hours`,
  "",
  `- **Subjects:** ${Object.entries(totals).filter(([, v]) => v).map(([k, v]) => `${v} ${KIND[k]}`).join(", ") || "nothing new"}`,
  `- **Exam pages:** ${examItems} new items · **YouTube channels:** ${channelVideos} new videos`,
  `- **News:** ${headlines} headlines in ${sections} sections · today's digest ${digest ? "published" : "not out yet"}`,
  posts.length ? `- **New articles:** ${posts.map((p) => `[${p.t}](${p.u})`).join(", ")}` : `- **New articles:** none today`,
  `- **Site rebuilt** ${builds} times`,
  "",
  ...bySubject.slice(0, 8).map((r) => `**${r.slug}** (${r.n}): ${r.top.map((x) => `[${x.t.replace(/[[\]]/g, "")}](${x.u})`).join(" · ")}`),
  "",
  `Full list: ${SITE}/updates · What's new: ${SITE}/fresh`,
].join("\n");
process.stdout.write(md + "\n");
