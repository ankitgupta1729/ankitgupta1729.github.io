// Finds lasting material for every topic in src/data/topics.json: an introduction, complete video courses, university courses and textbooks.
//   introductions     Wikipedia's summary service (CC BY-SA 4.0, always shown with its source)
//   courses           MIT Learn's open catalogue: MIT OpenCourseWare courses and lecture playlists
//   video courses     the playlists in src/data/courses.json. One is used only if YouTube says it belongs to the expected channel.
//   textbooks         OpenStax's catalogue
// Runs in .github/workflows/deploy.yml. Each topic is looked up again about once a week, a few at a time, so no service is asked for much at once.
import { XMLParser } from "fast-xml-parser";
import { readFileSync, writeFileSync } from "node:fs";
import { TOPICS } from "./topics.mjs";
import { plain } from "./update-videos.mjs";
const V = 2; // raise this to have every topic looked up again
const FILE = "src/data/learn.json", now = Date.now(), DAY = 864e5, WEEK = 7 * DAY, UA = "PolymathLearn/1.0 (+https://ankitgupta1729.github.io/; ankitgupta1729@gmail.com)", LIMIT = +(process.env.LEARN_LIMIT ?? 0), END = now + 200e3;
const read = (f, d) => { try { return JSON.parse(readFileSync(f, "utf8")); } catch { return d; } }, arr = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]), wait = (ms) => new Promise((f) => setTimeout(f, ms));
const old = read(FILE, {}), out = { topics: old.topics ?? {}, lists: old.lists ?? {}, books: old.books ?? {}, at: old.at ?? {}, failing: {} };
const xml = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@", processEntities: true, htmlEntities: true });
const get = async (u, json = true) => { for (let k = 1; ; k++) try { const r = await fetch(u, { headers: { "User-Agent": UA, "Accept-Language": "en", ...(json && { Accept: "application/json" }) }, signal: AbortSignal.timeout(25000) }); if (!r.ok) throw new Error("HTTP " + r.status); return json ? await r.json() : await r.text(); } catch (e) { if (k > 1 || /HTTP 4(?!29)/.test(e.message)) throw e; await wait(2500); } };
const tidy = (s) => String(s ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
/** Whole sentences only, up to about 420 letters. */
const short = (s) => { const parts = s.match(/[^.!?]+(?:[.!?](?!\s+[A-Z"(]|$)[^.!?]*)*[.!?]+(?=\s|$)/g) ?? [s]; let o = ""; for (const p of parts) { if (o && (o + p).length > 420) break; o += p; } return o.trim(); };
export async function intro(title) {
  const j = await get("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title.replace(/ /g, "_"))); if (j.type !== "standard" || !j.extract) throw new Error("no summary for " + title);
  return { t: j.titles?.normalized ?? j.title, x: short(tidy(j.extract)), u: j.content_urls.desktop.page };
}
const MIT = "https://api.learn.mit.edu/api/v1/learning_resources_search/?";
export async function courses(t) {
  const j = await get(MIT + new URLSearchParams({ q: t.q ?? t.name, resource_type: "course", platform: "ocw", limit: "12" })), seen = new Set();
  // The title has to fit. Failing that, a course counts only if it came near the top and its description uses several of the topic's words.
  const said = (s) => new Set((s.match(new RegExp(t.words, "gi")) ?? []).map((x) => x.toLowerCase())).size;
  const fit = arr(j.results).map((x, i) => ({ t: tidy(x.title), u: x.url, n: x.views ?? 0, y: +(/(20\d\d|19\d\d)\/?$/.exec(x.url)?.[1] ?? 0), fit: t.re.test(x.title) ? 2 : i < 4 && said(tidy(x.description).slice(0, 600)) > 2 ? 1 : 0 })).filter((x) => /^https:\/\/ocw\.mit\.edu\/courses\//.test(x.u) && x.fit && x.t.length < 140);
  return fit.sort((a, b) => b.fit - a.fit || b.n - a.n).filter((x) => { const k = plain(x.t); return seen.has(k) ? false : seen.add(k); }).slice(0, 4).map(({ t, u, y }) => ({ t, u, ...(y && { y }) }));
}
export async function lectures(t) {
  const j = await get(MIT + new URLSearchParams({ q: t.q ?? t.name, resource_type: "video_playlist", limit: "8" }));
  return arr(j.results).map((x) => ({ p: x.readable_id, t: tidy(x.title), n: x.video_playlist?.video_count ?? 0, by: x.video_playlist?.channel?.title ?? "MIT OpenCourseWare" })).filter((x) => /^PL[\w-]{14,40}$/.test(x.p) && x.n >= 5 && t.re.test(x.t)).slice(0, 2);
}
/** Checks a playlist against YouTube's own feed, and finds its first video. */
export async function playlist(p) { const f = xml.parse(await get("https://www.youtube.com/feeds/videos.xml?playlist_id=" + p, false)).feed, e = arr(f?.entry); if (!e.length) throw new Error("empty playlist " + p); return { t: tidy(f.title), by: tidy(f.author?.name), v: String(e[0]["yt:videoId"]), n: e.length }; }
export async function books() {
  const j = await get("https://openstax.org/apps/cms/api/books/?format=json"), out = {};
  const FIT = { mathematics: /algebra|calculus|contemporary math/i, "data-science": /statistic|data science/i, technology: /computer science|python|information systems/i, physics: /physics/i, chemistry: /chemistry/i, biology: /biology|anatomy/i, astronomy: /astronomy/i, medicine: /anatomy|nursing|nutrition|pharmacology|microbiology|health/i, psychology: /psycholog|lifespan|sociology/i, economics: /economics/i, finance: /finance|accounting/i, history: /history|anthropology/i, politics: /government|political/i, philosophy: /philosophy|ethics/i, literature: /writing guide|writing/i, law: /business law/i };
  const l = arr(j.books).filter((b) => b.book_state === "live" && /^books\/[\w-]+$/.test(b.slug) && !/\bAP®?|corequisite|volumen|\btom\b|[áéíóúñąęłśżź]|fizyka|psychologia|ekonomia|clinical|high school/i.test(b.title));
  if (l.length < 20) throw new Error("only " + l.length + " books"); for (const s in FIT) out[s] = l.filter((b) => FIT[s].test(b.title)).map((b) => ({ t: tidy(b.title), u: "https://openstax.org/details/" + b.slug })); return out;
}
if (process.argv[1]?.endsWith("update-learn.mjs")) {
  const known = new Set(TOPICS.map((t) => t.key)), fail = (k, e) => { out.failing[k] = String(e.message ?? e).slice(0, 90); };
  for (const k in out.topics) if (!known.has(k)) delete out.topics[k];
  if (now - (out.at.books ?? 0) > WEEK) try { out.books = await books(); out.at.books = now; } catch (e) { fail("OpenStax", e); }
  // Checked by hand once, then by this script every week. A list that has moved to another owner, or gone, isn't used.
  const mine = read("src/data/courses.json", []), check = async (p, by, word) => { const was = out.lists[p]; if (was && now - was.at < WEEK) return; try { const f = await playlist(p); if (by && !plain(f.by).includes(plain(by)) && !plain(by).includes(plain(f.by) || "-")) throw new Error(`belongs to ${f.by}, not ${by}`); if (word && !f.t.toLowerCase().includes(word.toLowerCase())) throw new Error(`is called "${f.t}"`); out.lists[p] = { ...was, ...f, n: Math.max(f.n, was?.n ?? 0), at: now }; } catch (e) { fail(p, e); if (!/HTTP 5|timeout|fetch/i.test(e.message)) delete out.lists[p]; } };
  for (let i = 0; i < mine.length; i += 4) await Promise.all(mine.slice(i, i + 4).map((c) => check(c.p, c.by, c.word)));
  // First the topics that have nothing, then the oldest. After the first round about a seventh is renewed each day.
  const todo = TOPICS.map((t) => [t, out.topics[t.key]?.v === V ? out.topics[t.key].at : 0]).filter(([, at]) => now - at > WEEK).sort((a, b) => a[1] - b[1]).map(([t]) => t), fresh = todo.filter((t) => out.topics[t.key]?.v !== V).length, queue = todo.slice(0, LIMIT || Math.max(fresh, 16)); let done = 0;
  const one = async (t) => {
    const was = out.topics[t.key] ?? {}, x = { at: now, v: V, intro: was.intro, courses: was.courses ?? [], lists: was.lists ?? [] }; let good = 0;
    try { x.intro = await intro(t.wiki); good++; } catch (e) { fail("Wikipedia: " + t.wiki, e); }
    try { x.courses = await courses(t); good++; } catch (e) { fail("MIT courses: " + t.key, e); }
    try { const l = await lectures(t); for (const p of l) { await check(p.p, p.by); if (out.lists[p.p]) Object.assign(out.lists[p.p], { t: p.t, n: p.n }); } x.lists = l.filter((p) => out.lists[p.p]).map((p) => p.p); good++; } catch (e) { fail("MIT lectures: " + t.key, e); }
    if (good) { if (good < 3) x.at = now - WEEK + DAY / 2; out.topics[t.key] = x; done++; }
  };
  await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length && Date.now() < END) await one(queue.shift()); }));
  const used = new Set([...mine.map((c) => c.p), ...Object.values(out.topics).flatMap((t) => t.lists)]); for (const p in out.lists) if (!used.has(p)) delete out.lists[p];
  console.log(Object.entries(out.failing).map(([k, v]) => `-- ${k}: ${v}`).join("\n")); console.log(`learn: ${done} topics looked up, ${queue.length} left for next time; ${Object.keys(out.topics).length} of ${TOPICS.length} have material, ${Object.keys(out.lists).length} video courses, ${Object.values(out.books).flat().length} textbooks`);
  // One topic to a line, so that each save changes only the lines that changed.
  const lines = (o) => "{\n" + Object.entries(o).sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n") + "\n}";
  writeFileSync(FILE, `{"at": ${JSON.stringify(out.at)},\n"topics": ${lines(out.topics)},\n"lists": ${lines(out.lists)},\n"books": ${lines(out.books)},\n"failing": ${lines(out.failing)}}\n`);
}
