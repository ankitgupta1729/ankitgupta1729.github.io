// Checks a YouTube channel or a feed and adds it to a subject. Run by .github/workflows/add-source.yml, or by hand:
//   ADDRESS=https://www.youtube.com/@numberphile NAME=Numberphile SUBJECT=mathematics MAY_ADD=true node scripts/add-source.mjs
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import { channelFeed, channelId, same } from "./update-videos.mjs";
import { parse } from "./parse-feed.mjs";
const E = process.env, body = E.ISSUE_BODY ?? "", part = (h) => { const m = new RegExp(`### ${h.replace("?", "\\?")}\\s+([\\s\\S]*?)(?=\\n### |$)`).exec(body.replace(/\r/g, "")); const v = m?.[1].trim(); return v === "_No response_" ? "" : v; };
const clean = (s, n) => String(s ?? "").replace(/[\u0000-\u001f<>`]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
const address = clean(E.ADDRESS || part("Address"), 300), name = clean(E.NAME || part("Name"), 60), subject = clean(E.SUBJECT || part("Subject"), 30), about = clean(E.ABOUT || part("What is it good for?"), 90);
const say = (t, added) => { writeFileSync("result.txt", t + "\n"); console.log(t); if (E.GITHUB_OUTPUT) appendFileSync(E.GITHUB_OUTPUT, `added=${added ? "yes" : "no"}\n`); };
const read = (f) => JSON.parse(readFileSync(f, "utf8")), save = (f, d) => writeFileSync(f, JSON.stringify(d, null, 1));
const sources = read("src/data/sources.json"), groups = read("src/data/channels.json"), day = (d) => new Date(d).toISOString().slice(0, 10);
try {
  if (!sources[subject]) throw new Error(`There is no subject called "${subject}".`); if (!name) throw new Error("A name is needed.");
  let u; try { u = new URL(address); } catch { throw new Error("That isn't a full address. It should start with https://"); } if (u.protocol !== "https:") throw new Error("The address has to start with https://");
  let found, add;
  if (/(^|\.)youtube\.com$/.test(u.hostname)) {
    const h = /^\/@([\w.-]{3,30})/.exec(u.pathname)?.[1]; if (!h) throw new Error("Use the channel's @ address, such as https://www.youtube.com/@numberphile");
    const known = groups.flatMap((g) => g.channels).find((c) => c.h.toLowerCase() === h.toLowerCase()); if (known?.s?.includes(subject)) throw new Error(`${known.n} is already on the ${subject} page.`);
    const f = await channelFeed(await channelId(h)); if (!f.videos.length) throw new Error("That channel has no full-length videos yet."); if (!same(f.name, name)) throw new Error(`That address belongs to "${clean(f.name, 80)}", which doesn't match the name given.`);
    found = `The channel "${clean(f.name, 80)}" works. Its newest video is from ${day(f.videos[0].d)}.`;
    add = () => { if (known) known.s = [...(known.s ?? []), subject]; else { const g = groups.find((g) => g.channels.some((c) => c.s?.includes(subject) && c.s.length === 1)) ?? groups.find((g) => g.channels.some((c) => c.s?.includes(subject))) ?? groups[0]; g.channels.push({ h, n: name, d: about || "Recommended by a reader.", s: [subject] }); } save("src/data/channels.json", groups); };
  } else {
    if (/^(localhost|[\d.]+|\[.*\])$/.test(u.hostname) || !u.hostname.includes(".")) throw new Error("That address isn't a public website.");
    if (Object.values(sources).some((s) => s.read?.some((r) => r[1] === u.href) && sources[subject] === s)) throw new Error("That feed is already on this page.");
    const r = await fetch(u, { headers: { "User-Agent": "PolymathNews/1.0 (+https://ankitgupta1729.github.io/fresh/)" }, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error(`The address answered with an error (${r.status}).`);
    let items = []; try { items = parse(await r.text()).filter((x) => x.d); } catch {} if (!items.length) throw new Error("That page isn't a feed with dated items. Look for the site's RSS or Atom address.");
    found = `The feed works. It has ${items.length} items, and the newest is from ${day(Math.max(...items.map((x) => x.d)))}.`; add = () => { (sources[subject].read ??= []).push([name, u.href]); save("src/data/sources.json", sources); };
  }
  if (E.MAY_ADD === "true") { add(); say(`${found} It's been added to the ${subject} page, which updates in a few minutes.`, true); } else say(`${found} Thank you. The site's owner will look at it, and it's added once they approve it.`, false);
} catch (e) { say(`This couldn't be added. ${e.message}`, false); }
