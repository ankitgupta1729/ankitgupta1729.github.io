// Checks what someone sent and adds it to a subject: a YouTube channel or a feed, which then keeps adding by itself, or one video, article or paper. Run by .github/workflows/add-source.yml, or by hand:
//   ADDRESS=https://www.youtube.com/@numberphile NAME=Numberphile SUBJECT=mathematics MAY_ADD=true node scripts/add-source.mjs
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import { channelFeed, channelId, same } from "./update-videos.mjs";
import { parse, head, feedName, text } from "./parse-feed.mjs";
const E = process.env, body = E.ISSUE_BODY ?? "", part = (h) => { const m = new RegExp(`### ${h.replace("?", "\\?")}\\s+([\\s\\S]*?)(?=\\n### |$)`).exec(body.replace(/\r/g, "")); const v = m?.[1].trim(); return v === "_No response_" ? "" : v; };
const clean = (s, n) => String(s ?? "").replace(/[\u0000-\u001f<>`]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
const address = clean(E.ADDRESS || part("Address"), 300), name = clean(E.NAME || part("Name"), 60), subject = clean(E.SUBJECT || part("Subject"), 30), about = clean(E.ABOUT || part("What is it good for?"), 90);
const say = (t, added) => { writeFileSync("result.txt", t + "\n"); console.log(t); if (E.GITHUB_OUTPUT) appendFileSync(E.GITHUB_OUTPUT, `added=${added ? "yes" : "no"}\n`); };
const read = (f) => JSON.parse(readFileSync(f, "utf8")), save = (f, d) => writeFileSync(f, JSON.stringify(d, null, 1));
const sources = read("src/data/sources.json"), groups = read("src/data/channels.json"), day = (d) => new Date(d).toISOString().slice(0, 10);
try {
  if (!sources[subject]) throw new Error(`There is no subject called "${subject}".`);
  let u; try { u = new URL(address); } catch { throw new Error("That isn't a full address. It should start with https://"); } if (u.protocol !== "https:") throw new Error("The address has to start with https://");
  let found, add; const kind = clean(E.KIND || part("What is it?"), 60).toLowerCase(), one = /^one (video|article|paper)/.exec(kind)?.[1];
  const pick = (k, t, s, addr) => { const picks = read("src/data/picks.json"); if (picks.some((p) => p.u === addr && p.c === subject)) throw new Error("That is already on this page."); return () => { picks.push({ c: subject, k, t, u: addr, s, d: Date.now() }); save("src/data/picks.json", picks); }; };
  const video = /(^|\.)youtube\.com$/.test(u.hostname) && u.pathname === "/watch" ? u.searchParams.get("v") : u.hostname === "youtu.be" ? u.pathname.slice(1) : null;
  if (video != null) {
    if (!/^[\w-]{11}$/.test(video)) throw new Error("That isn't a video's address."); const addr = "https://www.youtube.com/watch?v=" + video;
    // YouTube answers here only for public videos that may be played on other sites.
    const r = await fetch("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent(addr), { signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error("YouTube says that video is private, deleted or can't be played on other sites.");
    const v = await r.json(), t = clean(v.title, 200), s = clean(v.author_name, 80); if (!t || !s) throw new Error("YouTube didn't give the video's title."); found = `The video "${t}" by ${s} works.`; add = pick("w", t, s, addr);
  } else if (one === "video") throw new Error("That isn't a YouTube video's address. It should look like https://www.youtube.com/watch?v=...");
  else if (/(^|\.)youtube\.com$/.test(u.hostname)) {
    const h = /^\/@([\w.-]{3,30})/.exec(u.pathname)?.[1]; if (!h) throw new Error("Use the channel's @ address, such as https://www.youtube.com/@numberphile");
    const known = groups.flatMap((g) => g.channels).find((c) => c.h.toLowerCase() === h.toLowerCase()); if (known?.s?.includes(subject)) throw new Error(`${known.n} is already on the ${subject} page.`);
    const f = await channelFeed(await channelId(h)); if (!f.videos.length) throw new Error("That channel has no full-length videos yet."); if (name && !same(f.name, name)) throw new Error(`That address belongs to "${clean(f.name, 80)}", which doesn't match the name given.`);
    found = `The channel "${clean(f.name, 80)}" works. Its newest video is from ${day(f.videos[0].d)}.`;
    add = () => { if (known) known.s = [...(known.s ?? []), subject]; else { const g = groups.find((g) => g.channels.some((c) => c.s?.includes(subject) && c.s.length === 1)) ?? groups.find((g) => g.channels.some((c) => c.s?.includes(subject))) ?? groups[0]; g.channels.push({ h, n: name || clean(f.name, 60), d: about || "Recommended by a reader.", s: [subject] }); } save("src/data/channels.json", groups); };
  } else {
    if (/^(localhost|[\d.]+|\[.*\])$/.test(u.hostname) || !u.hostname.includes(".")) throw new Error("That address isn't a public website.");
    if (one) {
      const r = await fetch(u, { headers: { "User-Agent": "PolymathNews/1.0 (+https://ankitgupta1729.github.io/fresh/)" }, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error(`The address answered with an error (${r.status}).`);
      const h = (await r.text()).slice(0, 600000), meta = (p) => { const m = h.match(new RegExp(`<meta[^>]+(?:property|name)=["']${p}["'][^>]*>`, "i"))?.[0]; return m ? text(/content="([^"]*)"|content='([^']*)'/i.exec(m)?.slice(1).find(Boolean)) : ""; };
      const t = clean(meta("citation_title") || meta("og:title") || text(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(h)?.[1]) || name, 200), s = clean(meta("og:site_name") || meta("citation_journal_title") || name || u.hostname.replace(/^www\./, ""), 60);
      if (t.length < 8) throw new Error("That page has no title to show."); found = `The page "${t}" from ${s} works.`; add = pick(one === "paper" ? "s" : "r", t, s, u.href);
    } else {
    if (Object.values(sources).some((s) => s.read?.some((r) => r[1] === u.href) && sources[subject] === s)) throw new Error("That feed is already on this page.");
    const r = await fetch(u, { headers: { "User-Agent": "PolymathNews/1.0 (+https://ankitgupta1729.github.io/fresh/)" }, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error(`The address answered with an error (${r.status}).`);
    const raw = head(await r.text()); let items = []; try { items = parse(raw).filter((x) => x.d); } catch {} if (!items.length) throw new Error("That page isn't a feed with dated items. Look for the site's RSS or Atom address.");
    found = `The feed works. It has ${items.length} items, and the newest is from ${day(Math.max(...items.map((x) => x.d)))}.`; add = () => { (sources[subject].read ??= []).push([name || u.hostname.replace(/^www\./, ""), u.href]); save("src/data/sources.json", sources); };
    // A feed whose newest items carry sound is a podcast. It is kept under the name in its feed, which update-fresh.mjs checks each time.
    if (items.slice(0, 5).filter((x) => x.a).length > 2) { const shows = read("src/data/podcasts.json"), n = clean(feedName(raw), 80), was = shows.find((p) => p.u === u.href || p.n === n); if (!n) throw new Error("That podcast's feed has no name."); if (was?.s.includes(subject)) throw new Error("That podcast is already on this page."); found = `The podcast "${n}" works. Its newest episode is from ${day(Math.max(...items.map((x) => x.d)))}.`; add = () => { if (was) was.s.push(subject); else shows.push({ n, u: u.href, s: [subject] }); writeFileSync("src/data/podcasts.json", "[\n" + shows.map((p) => " " + JSON.stringify(p)).join(",\n") + "\n]\n"); }; } }
  }
  if (E.MAY_ADD === "true") { add(); say(`${found} It's been added to the ${subject} page, which updates in a few minutes.`, true); } else say(`${found} Thank you. The site's owner will look at it, and it's added once they approve it.`, false);
} catch (e) { say(`This couldn't be added. ${e.message}`, false); }
