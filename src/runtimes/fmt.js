// Formatting for every language, and error checking for Python. Each tool loads the first time it is needed.
import { serve, post, status } from "./common.js"; import initRuff, { Workspace, PositionEncoding } from "@astral-sh/ruff-wasm-web"; import initClang, { format as clang } from "@wasm-fmt/clang-format/web"; import { format as sql } from "sql-formatter";
const at = (f) => new URL("../fmt/" + f, self.location.href).href; let ruff, cf, pr; const FILE = { c: "main.c", cpp: "main.cpp", java: "Main.java" };
const getRuff = async () => (ruff ||= (async () => { await initRuff({ module_or_path: at("ruff.wasm") }); return new Workspace({ "line-length": 100, "target-version": "py313", lint: { select: ["E9", "F"], ignore: ["F401", "F403", "F405", "F841"] } }, PositionEncoding?.Utf16 ?? 1); })().catch((e) => { ruff = null; throw e; }));
serve(async ({ code, opt }) => {
  if (opt.lint) { const w = await getRuff(); post("lint", { list: w.check(code).map((d) => ({ m: d.message, c: d.code, l: d.start_location.row, k: d.start_location.column, L: d.end_location.row, K: d.end_location.column })) }); return 0; }
  status("Formatting…"); const l = opt.lang; let s;
  if (l === "py") s = (await getRuff()).format(code);
  else if (l === "sql" || l === "pg") s = sql(code, { language: l === "pg" ? "postgresql" : "sqlite", keywordCase: "upper", tabWidth: 2 }) + "\n";
  else if (l === "js" || l === "ts") { pr ||= await Promise.all(["standalone", "babel", "estree", "typescript"].map((f) => import(/* @vite-ignore */ at(f + ".mjs")))); s = await pr[0].format(code, { parser: l === "ts" ? "typescript" : "babel", plugins: pr.slice(1).map((m) => m.default || m), printWidth: 100 }); }
  else { await (cf ||= initClang(at("clang-format.wasm"))); s = clang(code, FILE[l], "{BasedOnStyle: Google, IndentWidth: 4, ColumnLimit: 100, AllowShortFunctionsOnASingleLine: All}"); }
  post("formatted", { s }); return 0;
});
