// C and C++ with Clang 22 compiled to WebAssembly.
import { createCompiler } from "@live-codes/clang-wasm"; import { serve, status, out, err } from "./common.js";
const cc = {};
// The compiler's bits/stdc++.h leaves out some headers, so the ones a program uses are added.
const MORE = { regex: /\b[sw]?regex\b|\bsmatch\b/, random: /mt19937|_distribution|random_device/, chrono: /chrono/, optional: /optional|nullopt/, variant: /variant|\bvisit\b/, any: /\bany(_cast)?\b/, bit: /popcount|bit_ceil|bit_width|has_single_bit|countl_|countr_|bit_cast/, ranges: /ranges::|views::/, format: /\bformat\b/, print: /\bprintln?\s*\(/, complex: /complex/, valarray: /valarray/, numbers: /numbers::/, span: /\bspan\b/, ratio: /\bratio\b/, stdexcept: /_error|invalid_argument|out_of_range/, exception: /exception/, fstream: /fstream/, typeinfo: /typeid/, concepts: /concept|integral|same_as/, compare: /<=>|_ordering/, forward_list: /forward_list/, scoped_allocator: /scoped_alloc/, locale: /locale/, ctime: /\b(time|clock|localtime|strftime)\s*\(/, initializer_list: /initializer_list/, coroutine: /co_(yield|return|await)/, expected: /expected/, mdspan: /mdspan/, source_location: /source_location/, charconv: /(from|to)_chars/, atomic: /atomic/ };
// The standard library here has no unwinder, so a throw reports the type and stops the program.
const THROW = `
#include <cstdio>
#include <cstdlib>
#include <typeinfo>
extern "C" char* __cxa_demangle(const char*, char*, size_t*, int*);
extern "C" void* __cxa_allocate_exception(size_t n) noexcept { return std::malloc(n); }
extern "C" void __cxa_free_exception(void* p) noexcept { std::free(p); }
extern "C" [[noreturn]] void __cxa_throw(void*, std::type_info* t, void* (*)(void*)) { std::fflush(stdout); int s; const char* n = __cxa_demangle(t->name(), nullptr, nullptr, &s); std::fprintf(stderr, "The program threw an exception of type %s\\n", n ? n : t->name()); std::_Exit(1); }
`;
serve(async ({ code, stdin, opt }) => {
  const lang = opt?.lang === "c" ? "c" : "cpp", exc = lang === "cpp" && /\b(try\s*\{|throw\b)/.test(code.replace(/\/\/.*|\/\*[\s\S]*?\*\/|"(\\.|[^"\\\n])*"/g, "")); if (!cc[lang]) { status("Loading the compiler (about 29 MB, only the first time)…"); cc[lang] = await createCompiler(lang, { baseUrl: new URL("../clang/", self.location.href).href, compileArgs: ["-Wall", "-O1"], onProgress: (v) => status(`Loading the compiler… ${Math.round(v * 100)}%`) }); }
  status("Compiling and running…"); const r = await cc[lang].run(exc ? code + THROW : code, stdin || "", { compileArgs: [...(exc ? ["-fcxx-exceptions", "-fexceptions", "-fignore-exceptions"] : []), ...(lang === "cpp" && /bits\/stdc\+\+\.h/.test(code) ? Object.entries(MORE).flatMap(([h, r]) => (r.test(code) ? ["-include", h] : [])) : [])], fileName: lang === "c" ? "main.c" : "main.cpp" }); self.__ran = r.runMs; if (r.stdout) out(r.stdout); const e = [r.stderr, r.errors].flat().filter(Boolean).map((x) => (typeof x === "string" ? x : x.message || JSON.stringify(x))); if (e.length) err([...new Set(e)].join("\n")); if (exc && (r.exitCode ?? 1)) err("\nNote: in this browser version of C++, an exception that is thrown ends the program, and catch blocks don't run.\n"); return r.exitCode ?? (e.length ? 1 : 0);
});
