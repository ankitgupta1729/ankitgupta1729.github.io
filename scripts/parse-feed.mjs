// Reads RSS, Atom and RDF feeds into { t: title, u: address, d: time }. A podcast's items also have a: audio address, m: minutes.
import { XMLParser } from "fast-xml-parser";
const xml = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@", trimValues: true, processEntities: true, htmlEntities: true });
const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", ndash: "–", mdash: "—", hellip: "…" };
const decode = (s) => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&([a-z]+);/gi, (m, n) => NAMED[n.toLowerCase()] ?? m);
export const text = (v) => decode(decode(String(v && typeof v === "object" ? v["#text"] ?? "" : v ?? ""))).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
export const arr = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);
const sound = (i) => { const e = arr(i.enclosure).find((x) => /^audio\//.test(x?.["@type"] ?? "")), a = text(e?.["@url"]).replace(/^http:/, "https:"), m = minutes(i["itunes:duration"]); return /^https:\/\//.test(a) ? { a, ...(m && { m }) } : {}; };
/** Podcast feeds can hold every episode ever made. The newest come first, so the rest is cut off after a whole item. */
export const head = (src, max = 6e5) => { if (src.length <= max) return src; const i = src.lastIndexOf("</item>", max); return i < 0 ? src : src.slice(0, i + 7) + "</channel></rss>"; };
export const feedName = (src) => text(xml.parse(head(src)).rss?.channel?.title);
const minutes = (v) => { const p = text(v).split(":").map(Number); if (!p.length || p.some((n) => !Number.isFinite(n))) return 0; return Math.round(p.reduce((s, n) => s * 60 + n, 0) / 60); };
export function parse(src) {
  const d = xml.parse(src), items = arr(d.rss?.channel?.item ?? d.rss?.channel?.[0]?.item ?? d["rdf:RDF"]?.item ?? d.feed?.entry);
  return items.map((i) => {
    const l = Array.isArray(i.link) ? (i.link.find((x) => x["@rel"] === "alternate" || !x["@rel"]) ?? i.link[0]) : i.link;
    const link = text(typeof l === "object" ? l["@href"] ?? l["#text"] : l) || text(i.guid), t = Date.parse(text(i.pubDate ?? i["dc:date"] ?? i.published ?? i.updated ?? i["prism:publicationDate"]));
    return { t: text(i.title), u: link.replace(/[?&](utm_[a-z]+|at_[a-z]+|traffic_source|maca)=[^&#]*/gi, "").replace(/\?$|(?<=\?)&/g, ""), d: Number.isFinite(t) ? t : 0, ...sound(i) };
  }).filter((x) => x.t.length > 12 && x.t.length < 240 && /^https?:\/\//.test(x.u));
}
