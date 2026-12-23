// Fetches the day's headlines and builds the daily digest. Run by .github/workflows/deploy.yml on a schedule.
//   node scripts/update-news.mjs            -> live feeds
//   FIXTURES=dir node scripts/update-news.mjs -> reads dir/<n>.xml instead (for tests)
import { XMLParser } from "fast-xml-parser";
import { readFileSync, writeFileSync, existsSync, readdirSync, unlinkSync, mkdirSync } from "node:fs";
import { SECTIONS } from "./feeds.mjs";
const DIR = process.env.OUT || "src/data", now = Date.now(), DAY = 864e5, UA = "PolymathNews/1.0 (+https://ankitgupta1729.github.io/news/; ankitgupta1729@gmail.com)";
mkdirSync(DIR + "/news", { recursive: true }); mkdirSync(DIR + "/daily", { recursive: true });
const read = (f, d) => { try { return JSON.parse(readFileSync(f, "utf8")); } catch { return d; } };
const xml = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@", trimValues: true, processEntities: true, htmlEntities: true });
const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", ndash: "–", mdash: "—", hellip: "…" };
const decode = (s) => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&([a-z]+);/gi, (m, n) => NAMED[n.toLowerCase()] ?? m);
const text = (v) => decode(decode(String(v && typeof v === "object" ? v["#text"] ?? "" : v ?? ""))).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const arr = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);
export function parse(src) {
  const d = xml.parse(src), items = arr(d.rss?.channel?.item ?? d.rss?.channel?.[0]?.item ?? d["rdf:RDF"]?.item ?? d.feed?.entry);
  return items.map((i) => {
    const l = Array.isArray(i.link) ? (i.link.find((x) => x["@rel"] === "alternate" || !x["@rel"]) ?? i.link[0]) : i.link;
    const link = text(typeof l === "object" ? l["@href"] ?? l["#text"] : l) || text(i.guid), t = Date.parse(text(i.pubDate ?? i["dc:date"] ?? i.published ?? i.updated ?? i["prism:publicationDate"]));
    return { t: text(i.title), u: link.replace(/[?&](utm_[a-z]+|at_[a-z]+|traffic_source|maca)=[^&#]*/gi, "").replace(/\?$|(?<=\?)&/g, ""), d: Number.isFinite(t) ? t : 0 };
  }).filter((x) => x.t.length > 12 && x.t.length < 240 && /^https?:\/\//.test(x.u));
}
let fx = 0;
async function get(url, json) {
  if (process.env.FIXTURES) { const f = `${process.env.FIXTURES}/${json ? "wiki.json" : fx++ + ".xml"}`; if (!existsSync(f)) throw new Error("no fixture"); const t = readFileSync(f, "utf8"); return json ? JSON.parse(t) : t; }
  for (let k = 0; ; k++) try { const r = await fetch(url, { headers: { "User-Agent": UA, Accept: json ? "application/json" : "application/rss+xml, application/atom+xml, application/xml, text/xml, */*" }, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error("HTTP " + r.status); return json ? await r.json() : await r.text(); } catch (e) { if (k) throw e; await new Promise((s) => setTimeout(s, 1500)); }
}
const key = (t) => t.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, "").split(" ").filter((w) => w.length > 3).sort().slice(0, 9).join(" ");
const old = read(DIR + "/news/latest.json", { sections: {} }), out = { updated: new Date(now).toISOString(), sections: {} }, seen = new Set(), report = [];
for (const [id, s] of Object.entries(SECTIONS)) {
  const all = []; const got = await Promise.all(s.feeds.map(async ([name, url]) => { try { const it = parse(await get(url)).filter((x) => x.d <= now + DAY / 2); if (!it.length) throw new Error("empty"); report.push(`ok   ${id} ${name} ${it.length}`); return [name, it]; } catch (e) { report.push(`FAIL ${id} ${name} ${e.message}`); return [name, (old.sections[id]?.items || []).filter((x) => x.s === name)]; } }));
  for (const [name, items] of got) all.push(items.filter((x) => !x.d || now - x.d < 5 * DAY).sort((a, b) => b.d - a.d).slice(0, 10).map((x) => ({ t: x.t, u: x.u, s: name, d: x.d })));
  // Take turns between sources, so no single outlet fills a section.
  const list = []; for (let i = 0; i < 10 && list.length < 24; i++) for (const a of all) { const x = a[i]; if (!x) continue; const k = key(x.t); if (seen.has(k) || seen.has(x.u)) continue; seen.add(k); seen.add(x.u); list.push(x); }
  out.sections[id] = { name: s.name, items: list };
}
const total = Object.values(out.sections).reduce((n, s) => n + s.items.length, 0); console.log(report.join("\n")); console.log("headlines:", total);
if (total < 20) { console.log("Too few headlines, so the last good set stays."); process.exit(0); }
writeFileSync(DIR + "/news/latest.json", JSON.stringify(out, null, 0));

// One digest a day, dated in Indian time. Later runs on the same day leave it alone.
const today = new Date(now + 5.5 * 36e5).toISOString().slice(0, 10), file = `${DIR}/daily/${today}.json`;
if (!existsSync(file) || process.env.FORCE) {
  const [y, m, dd] = today.split("-"); let w = {};
  try { w = await get(`https://en.wikipedia.org/api/rest_v1/feed/featured/${y}/${m}/${dd}`, true); } catch (e) { console.log("wiki", e.message); }
  let otd = arr(w.onthisday); if (!otd.length) try { otd = arr((await get(`https://en.wikipedia.org/api/rest_v1/feed/onthisday/selected/${m}/${dd}`, true)).selected); } catch (e) { console.log("onthisday", e.message); }
  const link = (p) => p?.content_urls?.desktop?.page || "", img = w.image;
  writeFileSync(file, JSON.stringify({
    date: today,
    news: Object.fromEntries(Object.entries(out.sections).map(([id, s]) => { const used = new Set(); return [id, s.items.filter((x) => !used.has(x.s) && used.add(x.s)).slice(0, 3)]; })),
    history: otd.filter((x) => x.year && x.text).slice(0, 6).map((x) => ({ y: x.year, t: text(x.text), u: link(arr(x.pages)[0]) })).sort((a, b) => a.y - b.y),
    picture: img?.thumbnail?.source ? { src: img.thumbnail.source.split("?")[0], w: img.thumbnail.width, h: img.thumbnail.height, alt: text(img.description?.text).slice(0, 400), by: text(img.artist?.text || img.credit?.text).slice(0, 120), licence: text(img.license?.type), page: img.file_page || "" } : null,
    featured: w.tfa ? { t: text(w.tfa.titles?.normalized || w.tfa.title), d: text(w.tfa.description), u: link(w.tfa) } : null,
  }));
  console.log("digest", today);
}
const days = readdirSync(DIR + "/daily").filter((f) => f.endsWith(".json")).sort(); for (const f of days.slice(0, -120)) unlinkSync(`${DIR}/daily/${f}`);
