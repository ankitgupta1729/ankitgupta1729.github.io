// Copies the few browser libraries the site loads on demand into /public/vendor,
// so nothing depends on a third-party CDN at runtime.
import { cpSync, mkdirSync, rmSync, readdirSync } from "node:fs";
const out = "public/vendor";
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const nm = "node_modules/";
const files = {
  "marked/marked.min.js": "marked.js",
  "dompurify/dist/purify.min.js": "purify.js",
  "katex/dist/katex.min.js": "katex.js",
  "katex/dist/katex.min.css": "katex.css",
  "@supabase/supabase-js/dist/umd/supabase.js": "supabase.js",
  "@highlightjs/cdn-assets/highlight.min.js": "highlight.js",
  "@highlightjs/cdn-assets/styles/github-dark.min.css": "highlight.css",
};
for (const [from, to] of Object.entries(files)) cpSync(nm + from, `${out}/${to}`);
mkdirSync(`${out}/fonts`);
for (const f of readdirSync(nm + "katex/dist/fonts")) if (f.endsWith(".woff2")) cpSync(`${nm}katex/dist/fonts/${f}`, `${out}/fonts/${f}`);
