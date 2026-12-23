// Visits the outside links in articles, pages and data, and reports the ones that are gone.
import { readFileSync, readdirSync, statSync } from "node:fs";
const files = (d) => readdirSync(d).flatMap((f) => { const p = `${d}/${f}`; return statSync(p).isDirectory() ? files(p) : /\.(mdx?|astro|ts)$/.test(f) ? [p] : []; });
const from = new Map();
for (const f of files("src")) for (const m of readFileSync(f, "utf8").matchAll(/https:\/\/[^\s"'`<>)\]}|\\]+/g)) { const u = m[0].replace(/[.,;:]+$/, ""); if (!/[${}*]|supabase\.co|w3\.org|schema\.org|blogtrottr|feedly|inoreader|\/api\/|images\.unsplash|image-url|openstreetmap|youtube-nocookie|w\/api/.test(u) && !from.has(u)) from.set(u, f); }
const list = [...from], gone = [], unsure = [];
async function visit([u, f]) { for (let k = 0; ; k++) try { const r = await fetch(u, { redirect: "follow", headers: { "User-Agent": "Mozilla/5.0 (compatible; PolymathLinkCheck/1.0; +https://ankitgupta1729.github.io/)", Accept: "text/html,*/*" }, signal: AbortSignal.timeout(25000) }); if (r.status === 404 || r.status === 410) gone.push(`${r.status} ${u} in ${f}`); else if (!r.ok) unsure.push(`${r.status} ${u}`); return; } catch (e) { if (k) { unsure.push(`${e.cause?.code || e.name} ${u} in ${f}`); return; } } }
await Promise.all(Array.from({ length: 8 }, async () => { while (list.length) await visit(list.pop()); }));
// GitHub shows ten warnings per step, so group them.
for (let i = 0; i < gone.length; i += 12) console.log(`::warning title=Broken links::${gone.slice(i, i + 12).join("%0A")}`);
console.log(`::notice title=Links::${from.size} checked, ${gone.length} gone, ${unsure.length} refused or timed out%0A${unsure.slice(0, 40).join("%0A")}`);
