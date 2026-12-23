// Bundles the language workers in src/runtimes into public/vendor/run.
import { build } from "esbuild"; import { readdirSync } from "node:fs"; import { builtinModules } from "node:module";
const files = readdirSync("src/runtimes").filter((f) => f.endsWith(".js") && f !== "common.js" && (!process.argv[2] || process.argv.includes(f)));
// Some libraries mention Node's modules in code that never runs in a browser.
const stub = { name: "stub", setup(b) { b.onResolve({ filter: new RegExp(`^(node:.*|ws|readline-sync|${builtinModules.join("|")})$`) }, (a) => ({ path: a.path, namespace: "stub" })); b.onLoad({ filter: /.*/, namespace: "stub" }, () => ({ contents: "module.exports = {}", loader: "js" })); } };
await build({ entryPoints: files.map((f) => "src/runtimes/" + f), bundle: true, format: "esm", outdir: "public/vendor/run", minify: true, target: "es2022", plugins: [stub], define: { "process.env.NODE_ENV": '"production"' }, logLevel: "error" });
