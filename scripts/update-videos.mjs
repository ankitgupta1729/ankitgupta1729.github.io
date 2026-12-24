// Finds the newest videos of the channels in src/data/channels.json. Run by .github/workflows/deploy.yml after the news.
// It uses YouTube's public feeds, so there is no key and no cost. If a channel doesn't answer, its last good list stays.
import { XMLParser } from "fast-xml-parser";
import { readFileSync, writeFileSync } from "node:fs";
const FILE = "src/data/news/videos.json", UA = "Mozilla/5.0 (compatible; PolymathNews/1.0; +https://ankitgupta1729.github.io/channels/)";
const read = (f, d) => { try { return JSON.parse(readFileSync(f, "utf8")); } catch { return d; } };
const xml = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@", processEntities: true, htmlEntities: true });
const old = read(FILE, { channels: {} }), out = { updated: old.updated, channels: {} }, arr = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);
const get = async (u) => { for (let k = 0; ; k++) try { const r = await fetch(u, { headers: { "User-Agent": UA, "Accept-Language": "en", Cookie: "SOCS=CAI" }, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error("HTTP " + r.status); return await r.text(); } catch (e) { if (k) throw e; await new Promise((f) => setTimeout(f, 1500)); } };
/** Matches names loosely, so "CS50" fits "CS50" and "3Blue1Brown" fits "3blue1brown", but another channel's name doesn't. */
const plain = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");
let good = 0; const list = read("src/data/channels.json", []).flatMap((g) => g.channels), log = [];
for (const c of list) {
  const was = old.channels[c.h]; let id = was?.id;
  try {
    if (!id) { const page = await get(`https://www.youtube.com/@${c.h}`); id = (/<link rel="canonical" href="https:\/\/www\.youtube\.com\/channel\/(UC[\w-]{22})"/.exec(page) ?? /"externalId":"(UC[\w-]{22})"/.exec(page))?.[1]; if (!id) throw new Error("no channel at this address"); }
    const f = xml.parse(await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${id}`)).feed, name = String(f.title ?? "");
    if (!plain(name).includes(plain(c.n).slice(0, 6)) && !plain(c.n).includes(plain(name).slice(0, 6))) throw new Error("this is " + name);
    // Shorts are left out: the page is for learning.
    const v = arr(f.entry).map((e) => ({ v: String(e["yt:videoId"]), t: String(e.title).trim(), d: Date.parse(e.published), s: /\/shorts\//.test(arr(e.link)[0]?.["@href"] ?? "") })).filter((x) => /^[\w-]{11}$/.test(x.v) && x.t && x.d && !x.s && !/#shorts?\b/i.test(x.t)).sort((a, b) => b.d - a.d).slice(0, 3).map(({ v, t, d }) => ({ v, t, d }));
    out.channels[c.h] = { id, name, videos: v.length ? v : was?.videos ?? [] }; good++; log.push(`ok ${c.h} ${name} ${v.length}`);
  } catch (e) { if (was) out.channels[c.h] = was; log.push(`-- ${c.h}: ${e.message}`); }
}
console.log(log.join("\n")); console.log(`videos: ${good} of ${list.length} channels answered`);
if (good) out.updated = new Date().toISOString();
writeFileSync(FILE, JSON.stringify(out));
