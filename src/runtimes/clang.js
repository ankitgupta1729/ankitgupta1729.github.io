// C and C++ with Clang 22 compiled to WebAssembly.
import { createCompiler } from "@live-codes/clang-wasm"; import { serve, status, out, err } from "./common.js";
const cc = {};
serve(async ({ code, stdin, opt }) => {
  const lang = opt?.lang === "c" ? "c" : "cpp"; if (!cc[lang]) { status("Loading the compiler (about 29 MB, only the first time)…"); cc[lang] = await createCompiler(lang, { baseUrl: new URL("../clang/", self.location.href).href, compileArgs: ["-Wall", "-O1"], onProgress: (v) => status(`Loading the compiler… ${Math.round(v * 100)}%`) }); }
  status("Compiling and running…"); const r = await cc[lang].run(code, stdin || "", { fileName: lang === "c" ? "main.c" : "main.cpp" }); self.__ran = r.runMs; if (r.stdout) out(r.stdout); const e = [r.stderr, r.errors].flat().filter(Boolean).map((x) => (typeof x === "string" ? x : x.message || JSON.stringify(x))); if (e.length) err([...new Set(e)].join("\n")); return r.exitCode ?? (e.length ? 1 : 0);
});
