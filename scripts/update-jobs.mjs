// Collects today's openings in India from employers' own public job boards, and government notices from ISRO, IBPS, BARC and BEL. UPSC's server refuses programs (HTTP 403), so it isn't asked.
// Run by .github/workflows/deploy.yml with the news. It works twice a day at most: if the last good run is under 11 hours old it stops at once.
//   node scripts/update-jobs.mjs              -> live boards
//   FORCE=1 node scripts/update-jobs.mjs      -> even if the last run is recent
//   FIXTURES=dir OUT=dir node scripts/update-jobs.mjs -> reads dir/<system>-<board>.json instead (for tests)
// A posting that has left the employer's board leaves the site on the next run. A board that doesn't answer keeps its last jobs for three days, then they go too.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { read, isro, ibps, barc, bel } from "./jobs-lib.mjs";
const RULES = 5; // raise this when the reading rules in jobs-lib.mjs change, so the next publish reads every board again
const DIR = process.env.OUT || "src/data", now = process.env.NOW ? Date.parse(process.env.NOW) : Date.now(), HOUR = 36e5, DAY = 24 * HOUR, FX = process.env.FIXTURES;
const load = (f, d) => { try { return JSON.parse(readFileSync(f, "utf8")); } catch { return d; } };
const sources = load(process.env.SOURCES || "src/data/jobs-sources.json", []), old = load(DIR + "/jobs.json", { updated: "", jobs: [], govt: [], seen: {} }), hidden = new Set(load("src/data/jobs-hidden.json", []));
if (!process.env.FORCE && !FX && old.rules === RULES && old.updated && now - Date.parse(old.updated) < 11 * HOUR) { console.log("jobs: checked", old.updated, "so nothing to do yet"); process.exit(0); }
const UA = "PolymathJobs/1.0 (+https://ankitgupta1729.github.io/jobs/)", today = new Date(now + 5.5 * HOUR).toISOString().slice(0, 10), OLDEST = new Date(now - 365 * DAY).toISOString().slice(0, 10);
const ADDRESS = { greenhouse: (b) => `https://boards-api.greenhouse.io/v1/boards/${b}/jobs?content=true`, lever: (b) => `https://api.lever.co/v0/postings/${b}?mode=json`, ashby: (b) => `https://api.ashbyhq.com/posting-api/job-board/${encodeURIComponent(b)}?includeCompensation=true` };
async function get(url, name, json = true) {
  if (FX) { const f = `${FX}/${name}`; if (!existsSync(f)) throw new Error("no fixture"); const t = readFileSync(f, "utf8"); return json ? JSON.parse(t) : t; }
  for (let k = 0; ; k++) try { const r = await fetch(url, { headers: { "User-Agent": UA, Accept: json ? "application/json" : "text/html" }, signal: AbortSignal.timeout(20e3) }); if (!r.ok) throw Object.assign(new Error("HTTP " + r.status), { final: r.status < 500 && r.status !== 429 }); return json ? await r.json() : await r.text(); }
  catch (e) { if (e.final || k >= 1) throw e; await new Promise((ok) => setTimeout(ok, 3000)); }
}
const status = {}, seen = {}, jobs = new Map(), key = (s) => `${s.ats[0]}-${s.id}-`;
const STOP = Date.now() + 5 * 60e3; // the whole round takes five minutes at most, so a slow day never holds up the news
async function board(s) {
  const k = key(s);
  try {
    if (Date.now() > STOP) throw new Error("out of time");
    const raw = await get(ADDRESS[s.ats](s.id), `${s.ats}-${s.id}.json`), list = Array.isArray(raw) ? raw : raw.jobs; if (!Array.isArray(list)) throw new Error("not a list of jobs");
    // A board that carries another employer's name isn't the one we chose.
    const by = s.say && list.find((x) => x.company_name && !new RegExp(s.say, "i").test(x.company_name)); if (by) throw new Error("the board now says " + by.company_name);
    const mine = []; for (const x of list) try { const j = read(s.ats, s, x); if (j && !hidden.has(j.id) && !hidden.has(j.u) && (!j.p || j.p >= OLDEST) && !(j.e && j.e < today)) mine.push(j); } catch (e) { console.log("skipped one of", s.name, e.message); }
    mine.forEach((j) => jobs.set(j.id, j)); seen[k] = new Date(now).toISOString(); status[s.name] = `${mine.length} in India, of ${list.length}`;
  } catch (e) {
    const last = Date.parse(old.seen?.[k] || ""), keep = now - last < 3 * DAY ? old.jobs.filter((j) => j.id.startsWith(k) && !hidden.has(j.id) && !(j.e && j.e < today)) : [];
    keep.forEach((j) => jobs.set(j.id, j)); if (keep.length) seen[k] = old.seen[k]; status[s.name] = `no answer (${String(e.message).slice(0, 80)})` + (keep.length ? `, kept ${keep.length} from the last check` : "");
  }
}
const queue = [...sources]; await Promise.all(Array.from({ length: 6 }, async () => { for (let s; (s = queue.shift()); ) await board(s); }));
const govt = [];
for (const [name, src, url, parse] of [["ISRO", "feed", "https://www.isro.gov.in/CurrentOpportunities.html", isro], ["IBPS", "ibps", "https://www.ibps.in/", ibps],
  ["BARC", "barc", "https://www.barc.gov.in/careers/recruitment.html", barc], ["BEL", "bel", "https://bel-india.in/job-notifications/", bel]]) {
  try { const got = parse(await get(url, src + ".html", false), today); govt.push(...got); status[name] = `${got.length} open`; }
  catch (e) { if (e.cause?.code) e.message += " " + e.cause.code; const keep = (old.govt || []).filter((g) => g.src === src && (g.end ? g.end >= today : Date.parse(today) - Date.parse(g.open) < 24 * DAY)); govt.push(...keep); status[name] = `no answer (${String(e.message).slice(0, 80)}), kept ${keep.length}`; }
}
// The same opening posted twice by one employer in the same places is shown once: the newest stays.
const once = new Map(); for (const j of [...jobs.values()].sort((a, b) => (b.p || "").localeCompare(a.p || "") || a.id.localeCompare(b.id))) { const k = [j.o, j.t.toLowerCase(), j.c.join(), j.w || ""].join("|"); if (!once.has(k)) once.set(k, j); }
const list = [...once.values()], answered = Object.values(status).filter((s) => !/^no answer/.test(s)).length;
console.log(Object.entries(status).map(([a, b]) => `${a}: ${b}`).join("\n")); console.log(`jobs: ${list.length} from ${new Set(list.map((j) => j.o)).size} employers; ${answered} of ${sources.length + 4} sources answered`);
writeFileSync(DIR + "/jobs-status.json", JSON.stringify(status, null, 1));
if (!answered) { console.log("Nobody answered, so the last list stays."); process.exit(0); }
// `f` is the day a job first appeared here, for "new today". On the very first run that is the day it was posted.
const first = new Map(old.jobs.map((j) => [j.id, j.f])); for (const j of list) j.f = first.get(j.id) || (old.jobs.length ? today : j.p || today);
// One job to a line, in a steady order, so each day's change stays small in the repository.
list.sort((a, b) => a.id.localeCompare(b.id));
writeFileSync(DIR + "/jobs.json", `{"rules":${RULES},"updated":${JSON.stringify(new Date(now).toISOString())},"seen":${JSON.stringify(seen)},"govt":${JSON.stringify(govt)},"jobs":[\n${list.map((j) => JSON.stringify(j)).join(",\n")}\n]}\n`);
