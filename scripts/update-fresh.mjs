// Gathers new things to watch, read and study for every subject. Runs in .github/workflows/deploy.yml after the news and the videos.
//   what to gather   src/data/sources.json (feeds, arXiv and Europe PMC searches) and src/data/channels.json (YouTube)
//   podcasts         src/data/podcasts.json, each show's own feed
//   topics           every item is also sorted into the topics of src/data/topics.json and kept in src/data/archive.json
//   added by hand    src/data/picks.json (single videos, articles and papers, from scripts/add-source.mjs)
//   what it makes    src/data/fresh.json (the newest items) and src/data/fresh-status.json (which sources answered)
// It keeps titles, links and dates only, and never writes or rewrites content. A source that fails keeps its last items, so a page is never empty.
import { XMLParser } from "fast-xml-parser";
import { readFileSync, writeFileSync } from "node:fs";
import { parse, head, feedName } from "./parse-feed.mjs";
import { sort } from "./topics.mjs";
import { plain } from "./update-videos.mjs";
const now = Date.now(), DAY = 864e5, UA = "PolymathNews/1.0 (+https://ankitgupta1729.github.io/fresh/; ankitgupta1729@gmail.com)", FILE = "src/data/fresh.json", STATUS = "src/data/fresh-status.json";
const read = (f, d) => { try { return JSON.parse(readFileSync(f, "utf8")); } catch { return d; } }, arr = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]), wait = (ms) => new Promise((f) => setTimeout(f, ms));
const sources = read("src/data/sources.json", {}), groups = read("src/data/channels.json", []), clips = read("src/data/news/videos.json", { channels: {} }).channels, picks = read("src/data/picks.json", []), shows = read("src/data/podcasts.json", []), news = read("src/data/news/latest.json", { sections: {} }).sections, old = read(FILE, { subjects: {} }), status = read(STATUS, {});
const LIMIT = { w: 14, r: 24, s: 12, l: 8 }, AGE = { w: 400, r: 120, s: 400, l: 120 }; // how many of each kind, and for how many days
const get = async (u, json) => { for (let k = 1; ; k++) try { const r = await fetch(u, { headers: { "User-Agent": UA, Accept: json ? "application/json" : "application/rss+xml, application/atom+xml, application/xml, text/xml, */*" }, signal: AbortSignal.timeout(25000) }); if (!r.ok) throw new Error("HTTP " + r.status); return json ? await r.json() : await r.text(); } catch (e) { if (k > 1 || /HTTP 4/.test(e.message)) throw e; await wait(1500); } };
const mark = (name, e, n) => { const s = (status[name] ??= {}); if (e) { s.bad ??= new Date(now).toISOString().slice(0, 10); s.why = String(e.message ?? e).slice(0, 80); if (now - Date.parse(s.bad) > 5 * DAY) console.log(`::warning::${name} hasn't answered since ${s.bad} (${s.why}). Fix or remove it in src/data/sources.json.`); } else status[name] = { ok: new Date(now).toISOString().slice(0, 10), n }; };
const xml = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@", processEntities: true, htmlEntities: true }), tidy = (s) => String(s?.["#text"] ?? s ?? "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim().replace(/(?<!\.)\.$/, "");
// Channels that cover everything are sorted by the words in a title. A title that fits nothing isn't used.
const WORDS = { "ai": /\bA\.?I\b|artificial intelligence|chatgpt|\bLLMs?\b|language model|chatbot|\bagents?\b/i, "machine-learning": /machine learning|neural net|deep learning|gradient descent|transformers?\b|reinforcement learning|backprop|CS2(29|24|31)/i, "data-science": /data (science|analy)|statistic|regression|probabilit|bayes/i, "cryptography": /crypto(graph)?\w*|encrypt|cipher|\bRSA\b|\bhash(es|ing)?\b|password|quantum key/i, "technology": /computer|software|programming|algorithm|internet|\bchips?\b|robot|\bCPU\b|linux|coding/i, "medicine": /medic(al|ine)|disease|cancer|vaccin|surger|drug|doctor|heart|blood|immune|antibiotic|health|virus|sleep/i, "biology": /biolog|\bcells?\b|\bDNA\b|\bRNA\b|gene(s|tic)?\b|evolution|protein|bacteria|animals?\b|plants?\b|species|insects?|fish\b|birds?\b/i, "psychology": /psycholog|brain|memory|emotion|anxiety|behaviou?r|mental|habit|bias|therapy/i, "mathematics": /\bmath|calculus|algebra|geometr|theorem|\bprimes?\b|equation|integral|matri(x|ces)|topolog|trigonom|proofs?\b|infinity/i, "physics": /physic|quantum|relativity|thermodynam|electr(on|ic|omag)|gravity|particle|nuclear|\blight\b|energy|motion|force\b/i, "chemistry": /chemi|molecul|\bacids?\b|reaction|periodic table|\batoms?\b|polymer|metal/i, "astronomy": /\bspace\b|planet|\bstars?\b|galax|black hole|universe|\bmoon\b|\bmars\b|asteroid|telescope|big bang|solar|cosm/i, "environment": /climate|ocean|earthquake|volcano|weather|carbon|ecosystem|\briver|forest|pollution|\bice\b|storm/i, "finance": /financ|invest(?!ig)|stock market|\bbanks?\b|money|interest rate|inflation|bitcoin/i, "history": /histor|ancient|empire|\bwars?\b|medieval|roman|egypt|revolution|century|myth/i, "politics": /politic|democra|election|government|constitution|geopolit|congress|parliament/i, "economics": /econom|\btrade\b|\bGDP\b|poverty|labou?r|markets?\b/i, "law": /\blaws?\b|legal|court|justice|crime|rights\b/i, "philosophy": /philosoph|ethic|moral|consciousness|free will|paradox|plato|kant|nietzsche|aristotle|meaning of/i, "literature": /literature|\bnovels?\b|poe(m|try|t)|shakespeare|language|grammar|\bwords?\b|writ(er|ing)|\bbooks?\b/i, "arts": /\bart(s|ist|ists)?\b|music|paint|film|sculpt|architect|colou?r|design/i };
// The site is in English, so titles that are plainly in another language are left out.
const english = (t) => !/[\u0400-\u04ff\u0600-\u06ff\u3040-\u30ff\u4e00-\u9fff]/.test(t) && !(/(^|\s)(der|die|das|und|eine[srmn]?|für|nicht|zur|les|une|dans|pour|para|los|las|una|della)\s/i.test(t) && !/\b(the|of|and|in|to|is|for|how|what|why|with|on|or)\b/i.test(t));
const key = (t) => t.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "").slice(0, 60);
const out = { updated: new Date(now).toISOString(), research: old.research, subjects: {}, exams: {} }, fetched = new Map();
const feed = (name, url) => { if (!fetched.has(url)) fetched.set(url, get(url).then((x) => { const l = parse(x).filter((i) => i.d && i.d <= now + DAY / 2); if (!l.length) throw new Error("no dated items"); mark(name, null, l.length); return l; }).catch((e) => { mark(name, e); return null; })); return fetched.get(url); };
// arXiv asks for one request every three seconds on one connection, and changes once a day, so it is asked twice a day at most.
const study = !old.research || now - Date.parse(old.research) > 11 * 36e5 || process.env.FORCE; let papers = 0;
const arxiv = async (q) => { await wait(3500); const f = xml.parse(await get("https://export.arxiv.org/api/query?max_results=12&sortBy=submittedDate&sortOrder=descending&search_query=" + encodeURIComponent(q))).feed; return arr(f?.entry).filter((e) => /arxiv\.org\/abs/.test(e.id)).map((e) => ({ t: tidy(e.title), u: String(e.id).replace("http:", "https:").replace(/v\d+$/, ""), s: "arXiv preprint", d: Date.parse(e.published) })); };
const epmc = async (q) => { await wait(500); const r = await get("https://www.ebi.ac.uk/europepmc/webservices/rest/search?format=json&resultType=lite&pageSize=20&sort=" + encodeURIComponent("P_PDATE_D desc") + "&query=" + encodeURIComponent(`${q} AND FIRST_PDATE:[${new Date(now - 300 * DAY).toISOString().slice(0, 10)} TO ${new Date(now).toISOString().slice(0, 10)}]`), true); return arr(r.resultList?.result).map((x) => ({ t: tidy(x.title), u: x.doi ? "https://doi.org/" + x.doi : `https://europepmc.org/article/${x.source}/${x.id}`, s: tidy(x.journalTitle) || "Europe PMC", d: Date.parse(x.firstPublicationDate) })); };
const channels = groups.flatMap((g) => g.channels);
// A podcast is used only if its feed carries the name we expect.
const talks = {}; for (let i = 0; i < shows.length; i += 6) await Promise.all(shows.slice(i, i + 6).map(async (p) => { try { const x = head(await get(p.u)), name = feedName(x); if (!plain(name).includes(plain(p.n)) && !plain(p.n).includes(plain(name) || "-")) throw new Error(`this is "${name}"`); const l = parse(x).filter((e) => e.a && e.d && e.d <= now + DAY / 2 && !/\btrailer\b|\bpromo\b/i.test(e.t)); if (!l.length) throw new Error("no episodes"); if (now - l[0].d > 400 * DAY) throw new Error("nothing new for a year"); talks[p.n] = l.slice(0, 30); mark("Podcast: " + p.n, null, l.length); } catch (e) { mark("Podcast: " + p.n, e); } }));
const pool = new Map(), keep = (k, l, id) => { for (const x of l) { const o = pool.get(x.u); if (o) o.subjects.add(id); else pool.set(x.u, { ...x, k, subjects: new Set([id]) }); } };
for (const [id, c] of Object.entries(sources)) {
  const was = old.subjects[id] ?? {}, now3 = { w: [], r: [], s: [], l: [] };
  for (const ch of channels) { const direct = ch.s?.includes(id); if (!direct && !ch.w) continue; for (const x of clips[ch.h]?.videos ?? []) if (direct && !ch.w ? true : WORDS[id]?.test(x.t) || (direct && id === "science")) now3.w.push({ t: x.t, u: "https://www.youtube.com/watch?v=" + x.v, s: ch.n, d: x.d }); }
  for (const s of c.news ?? []) for (const x of news[s]?.items ?? []) if (x.d) now3.r.push({ t: x.t, u: x.u, s: x.s, d: x.d });
  for (const [name, url] of c.read ?? []) for (const x of ((await feed(name, url)) ?? []).slice(0, 8)) now3.r.push({ t: x.t, u: x.u, s: name, d: x.d });
  if (study) for (const [f, q, n] of [[arxiv, c.arxiv, "arXiv for "], [epmc, c.epmc, "Europe PMC for "]]) if (q) try { const l = (await f(q)).filter((x) => x.t && x.d && x.d <= now + DAY); now3.s.push(...l); papers += l.length; mark(n + id, l.length ? null : new Error("nothing found"), l.length); } catch (e) { mark(n + id, e); }
  for (const p of shows) if (p.s.includes(id) || p.w) for (const x of talks[p.n] ?? []) if (!p.w || p.s.includes(id) || WORDS[id]?.test(x.t)) now3.l.push({ t: x.t, u: x.u, s: p.n, d: x.d, a: x.a, m: x.m });
  for (const p of picks) if (p.c === id && now3[p.k]) now3[p.k].push({ t: p.t, u: p.u, s: p.s, d: p.d, pick: 1 });
  const kinds = {};
  for (const k of ["w", "r", "s", "l"]) {
    keep(k, [...now3[k], ...(was[k] ?? []).filter((x) => !x.pick)].filter((x) => /^https?:\/\//.test(x.u) && x.t.length > 7 && english(x.t)), id);
    const seen = new Set(), per = {}, max = k === "s" ? 99 : k === "w" || k === "l" ? 3 : 5; // no single source fills a subject
    // Items gathered before are kept until they are old, so a page grows instead of starting again each time.
    kinds[k] = [...now3[k], ...(was[k] ?? []).filter((x) => !x.pick)].filter((x) => /^https?:\/\//.test(x.u) && x.t.length > 7 && english(x.t) && (x.pick || now - x.d < AGE[k] * DAY)).sort((a, b) => b.d - a.d).filter((x) => { const a = key(x.t); if (seen.has(a) || seen.has(x.u) || (!x.pick && (per[x.s] ?? 0) >= max)) return false; seen.add(a); seen.add(x.u); per[x.s] = (per[x.s] ?? 0) + 1; return true; }).filter((x, i, l) => x.pick || i < LIMIT[k] - l.filter((y) => y.pick).length).map(({ t, u, s, d, pick, a, m }) => ({ t: t.slice(0, 220), u, s, d, ...(pick && { pick }), ...(a && { a }), ...(m && { m }) }));
  }
  out.subjects[id] = kinds;
}
if (study && papers) out.research = new Date(now).toISOString();
for (const ch of channels) for (const x of ch.x ?? []) (out.exams[x] ??= []).push(...(clips[ch.h]?.videos ?? []).slice(0, 4).map((v) => ({ t: v.t, u: "https://www.youtube.com/watch?v=" + v.v, s: ch.n, d: v.d })));
for (const x in out.exams) out.exams[x] = out.exams[x].sort((a, b) => b.d - a.d).slice(0, 8);
const count = (k) => Object.values(out.subjects).reduce((n, s) => n + s[k].length, 0), known = new Set(Object.entries(sources).flatMap(([id, c]) => [...(c.read ?? []).map((x) => x[0]), "arXiv for " + id, "Europe PMC for " + id]).concat(shows.map((p) => "Podcast: " + p.n)));
for (const n in status) if (!known.has(n)) delete status[n];
console.log(Object.entries(status).filter(([, s]) => s.bad).map(([n, s]) => `-- ${n}: ${s.why}`).join("\n")); console.log(Object.entries(out.subjects).map(([k, s]) => `${k} ${s.w.length}/${s.r.length}/${s.s.length}`).join(", ")); console.log(`fresh: ${count("w")} videos, ${count("r")} articles, ${count("s")} papers, ${count("l")} podcast episodes`);
// The archive keeps the newest items of every topic for longer than the subject pages do, so that a topic page grows into a small library.
{
  const FILE2 = "src/data/archive.json", MAX = { w: 16, r: 12, s: 8, l: 6 }, OLD = { w: 1500, r: 400, s: 900, l: 500 }, per = {}, topics = {}, gone = new Set((read("src/data/hidden.json", [])));
  for (const x of read(FILE2, [])) { const p = pool.get(x.u); if (p) x.c.forEach((k) => p.subjects.add(k.split("/")[0])); else pool.set(x.u, { ...x, subjects: new Set(x.c.map((k) => k.split("/")[0])) }); }
  const all = [...pool.values()].filter((x) => !gone.has(x.u) && (x.pick || now - x.d < OLD[x.k] * DAY)).sort((a, b) => b.d - a.d).flatMap((x) => {
    const c = sort(x.t, [...x.subjects]).filter((k) => { const a = `${k} ${x.k}`, b = `${a} ${x.s}`; if (!x.pick && ((topics[a] ?? 0) >= MAX[x.k] || (per[b] ?? 0) >= (x.k === "s" ? 99 : 4))) return false; topics[a] = (topics[a] ?? 0) + 1; per[b] = (per[b] ?? 0) + 1; return true; });
    return c.length ? [{ k: x.k, t: x.t.slice(0, 220), u: x.u, s: x.s, d: x.d, c, ...(x.pick && { pick: 1 }), ...(x.a && { a: x.a }), ...(x.m && { m: x.m }) }] : [];
  });
  if (all.length > 100) writeFileSync(FILE2, "[\n" + all.map((x) => JSON.stringify(x)).join(",\n") + "\n]\n");
  console.log(`archive: ${all.length} items in ${new Set(all.flatMap((x) => x.c)).size} topics`);
}
if (count("w") + count("r") > 60) writeFileSync(FILE, JSON.stringify(out)); else console.log("::warning::Too little came back, so the last good set stays.");
writeFileSync(STATUS, JSON.stringify(Object.fromEntries(Object.entries(status).sort()), null, 1));
