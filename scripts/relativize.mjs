// Makes the finished build portable. Every root-absolute link to a page or file
// in /dist becomes relative, so the same folder works at a domain root, under
// a GitHub Pages project path, or opened from any sub-folder.
//   node scripts/relativize.mjs          -> pretty URLs (../blog/)
//   FLAT=1 node scripts/relativize.mjs   -> explicit files (../blog/index.html)
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { createHash } from "node:crypto";
const dist = process.env.DIST || "dist", flat = process.env.FLAT === "1";
const base = (process.env.SITE_URL ? new URL(process.env.SITE_URL).pathname : "/vidyorbit/").replace(/\/?$/, "/");
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
// Bundled apps already use relative paths; never touch their code.
const files = walk(dist).filter((f) => !relative(dist, f).startsWith("apps/"));
let n = 0; const missing = new Map();
for (const f of files.filter((f) => f.endsWith(".html"))) {
  const depth = relative(dist, f).split("/").length - 1;
  // A 404 page can be served at any depth, so it alone needs the real base path.
  const is404 = relative(dist, f) === "404.html";
  const up = is404 && !flat ? base : depth ? "../".repeat(depth) : "./";
  let t = readFileSync(f, "utf8");
  t = t.replace(/((?:=|\(|,|\[|:|\s|\?|\+)\\?(?:"|'|`|&quot;|&#34;)|url\()\/(?!\/)([\w\-./~%]*)(?=[?#"'`&)\\]|$)/g, (m, pre, path, at, all) => {
    let p = path;
    const file = join(dist, p);
    if (p === "") { if (!/(href|action)=$/i.test(all.slice(Math.max(0, at - 6), at + 1))) return m; n++; // a bare "/" elsewhere is a character, not a link
      return pre + up + (flat ? "index.html" : ""); }
    if (existsSync(file) && statSync(file).isFile()) { n++; return pre + up + p; }
    if (existsSync(join(file, "index.html"))) { n++; return pre + up + p.replace(/\/?$/, "/") + (flat ? "index.html" : ""); }
    missing.set(p, f); return m;
  });
  t = t.replace("<head>", `<head><script>window.__root=${JSON.stringify(up)};window.__flat=${flat}</script>`);
  writeFileSync(f, t);
}
for (const f of files.filter((f) => f.endsWith(".css"))) {
  const up = "../".repeat(relative(dist, f).split("/").length - 1) || "./";
  writeFileSync(f, readFileSync(f, "utf8").replace(/url\((["']?)\/(?!\/)/g, `url($1${up}`));
}
// Stamp each bundled app's scripts and styles with a content hash, so an update never mixes old and new files.
for (const f of walk(join(dist, "apps")).filter((f) => f.endsWith(".html") && !f.includes("/madrigal/"))) {
  const t = readFileSync(f, "utf8").replace(/(src|href)="([^":?]+\.(?:js|css))"/g, (m, a, p) => { const x = join(f, "..", p); return existsSync(x) ? `${a}="${p}?v=${createHash("sha1").update(readFileSync(x)).digest("hex").slice(0, 8)}"` : m; });
  writeFileSync(f, t);
}
console.log(`relativize: ${n} links in ${files.length} files${flat ? " (flat)" : ""}`);
if (missing.size) console.log("left as is:", [...missing].slice(0, 20).map(([a, b]) => `/${a} (${relative(dist, b)})`).join("  "));
