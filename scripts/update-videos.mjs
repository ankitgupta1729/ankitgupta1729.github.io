// Finds the newest full-length videos of the channels in src/data/channels.json and src/data/channels-more.json (the visitor-chosen feed). Runs in .github/workflows/deploy.yml, before update-fresh.mjs.
// It uses YouTube's public feeds, so there is no key and no cost. If a channel doesn't answer, its last good list stays.
import { XMLParser } from "fast-xml-parser";
import { readFileSync, writeFileSync } from "node:fs";
const FILE = "src/data/news/videos.json", UA = "Mozilla/5.0 (compatible; PolymathNews/1.0; +https://ankitgupta1729.github.io/channels/)", KEEP = 15;
const read = (f, d) => { try { return JSON.parse(readFileSync(f, "utf8")); } catch { return d; } };
const xml = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@", processEntities: true, htmlEntities: true });
const arr = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]), wait = (ms) => new Promise((f) => setTimeout(f, ms));
const get = async (u, tries = 2) => { for (let k = 1; ; k++) try { const r = await fetch(u, { headers: { "User-Agent": UA, "Accept-Language": "en", Cookie: "SOCS=CAI" }, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error("HTTP " + r.status); return await r.text(); } catch (e) { if (k >= tries) throw e; await wait(1500); } };
/** The channel's id, from its @handle. */
export async function channelId(h) { const page = await get(`https://www.youtube.com/@${h}`); const id = (/<link rel="canonical" href="https:\/\/www\.youtube\.com\/channel\/(UC[\w-]{22})"/.exec(page) ?? /"externalId":"(UC[\w-]{22})"/.exec(page))?.[1]; if (!id) throw new Error("no channel at this address"); return id; }
export async function channelFeed(id) {
  const base = "https://www.youtube.com/feeds/videos.xml?"; let main; const f = xml.parse((main = await get(base + "channel_id=" + id))).feed, name = String(f.title ?? "");
  // The channel's "videos" list leaves out Shorts and live streams. Some channels don't have one, so the main feed is the fallback.
  let list = arr(f.entry); try { const l = arr(xml.parse(await get(base + "playlist_id=UULF" + id.slice(2), 1)).feed.entry); if (l.length) list = l; } catch {}
  return { name, videos: list.map((e) => ({ v: String(e["yt:videoId"]), t: String(e.title).replace(/\s+/g, " ").trim(), d: Date.parse(e.published), s: /\/shorts\//.test(arr(e.link)[0]?.["@href"] ?? "") })).filter((x) => /^[\w-]{11}$/.test(x.v) && x.t && x.d && !x.s && !/#shorts?\b/i.test(x.t)).map(({ v, t, d }) => ({ v, t, d })) };
}
/** Matches names loosely, so "NPTEL" fits "nptelhrd", but another channel's name doesn't. */
export const plain = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, ""), same = (a, b) => plain(a).includes(plain(b).slice(0, 6)) || plain(b).includes(plain(a).slice(0, 6));
if (process.argv[1]?.endsWith("update-videos.mjs")) {
  const old = read(FILE, { channels: {} }), out = { updated: old.updated, channels: {} }, list = [...read("src/data/channels.json", []), ...read("src/data/channels-more.json", [])].flatMap((g) => g.channels), log = []; let good = 0;
  const one = async (c) => {
    const was = old.channels[c.h];
    try {
      const id = was?.id ?? (await channelId(c.h)), { name, videos } = await channelFeed(id); if (!same(name, c.n)) throw new Error("this is " + name);
      const seen = new Set(), all = [...videos, ...(was?.videos ?? [])].filter((x) => !seen.has(x.v) && seen.add(x.v)).sort((a, b) => b.d - a.d).slice(0, KEEP);
      out.channels[c.h] = { id, name, videos: all }; good++; log.push(`ok ${c.h} ${name} ${all.length}`);
    } catch (e) { if (was) out.channels[c.h] = was; log.push(`-- ${c.h}: ${e.message}`); }
  };
  for (let i = 0; i < list.length; i += 4) await Promise.all(list.slice(i, i + 4).map(one)); // four at a time, to be gentle
  console.log(log.join("\n")); console.log(`videos: ${good} of ${list.length} channels answered`); if (good) out.updated = new Date().toISOString();
  writeFileSync(FILE, JSON.stringify({ updated: out.updated, channels: Object.fromEntries(list.filter((c) => out.channels[c.h]).map((c) => [c.h, out.channels[c.h]])) }));
}
