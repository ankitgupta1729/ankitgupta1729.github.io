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
  "sql.js/dist/sql-wasm.js": "sql-wasm.js",
  "sql.js/dist/sql-wasm.wasm": "sql-wasm.wasm",
};
for (const [from, to] of Object.entries(files)) cpSync(nm + from, `${out}/${to}`);
mkdirSync(`${out}/fonts`);
for (const f of readdirSync(nm + "katex/dist/fonts")) if (f.endsWith(".woff2")) cpSync(`${nm}katex/dist/fonts/${f}`, `${out}/fonts/${f}`);
// Python for the interview coding lab.
mkdirSync(`${out}/pyodide`);
for (const f of ["pyodide.mjs", "pyodide.asm.mjs", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json"]) cpSync(`${nm}pyodide/${f}`, `${out}/pyodide/${f}`);
// Compilers and interpreters for the /code editor. Go and Octave's extra scripts are in public/go and public/octave.
const copy = (from, to, keep = () => true) => cpSync(nm + from, `${out}/${to}`, { recursive: true, filter: (f) => keep(f) });
copy("@live-codes/clang-wasm/assets", "clang"); copy("@live-codes/java-wasm/dist", "java", (f) => !f.endsWith(".d.ts")); copy("@liudonghua123/octave-wasm/dist", "octave", (f) => !/index\.html|server3\.py/.test(f));
for (const f of ["R.js", "R.wasm", "libRblas.so", "libRlapack.so", "webr-worker.js", "vfs"]) copy("webr/dist/" + f, "webr/" + f, (x) => !/help\.data|doc\.data|\/help\.js|\/doc\.js/.test(x));
for (const f of ["pglite.wasm", "initdb.wasm", "pglite.data"]) copy("@electric-sql/pglite/dist/" + f, "pg/" + f);
for (const f of ["core.js", "lists.js"]) copy("tau-prolog/modules/" + f, "prolog/" + f);
await import("./runtimes.mjs");
