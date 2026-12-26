// Turns Markdown with LaTeX into words for the narrator, so "$\frac{a}{b}$" is read as "a over b" and
// "x^2" as "x squared". Used at build time for the solutions' video tab, and in the browser for tests.
const GREEK = "alpha beta gamma delta epsilon varepsilon zeta eta theta vartheta iota kappa lambda mu nu xi pi rho sigma tau upsilon phi varphi chi psi omega Gamma Delta Theta Lambda Xi Pi Sigma Phi Psi Omega".split(" ");
const WORDS = {
  le: " is at most ", leq: " is at most ", leqslant: " is at most ", ge: " is at least ", geq: " is at least ", geqslant: " is at least ", ne: " is not equal to ", neq: " is not equal to ",
  approx: " is approximately ", sim: " behaves like ", to: " tends to ", rightarrow: " goes to ", Rightarrow: " implies ", implies: " implies ", iff: " if and only if ", mapsto: " maps to ",
  infty: "infinity", times: " times ", cdot: " times ", pm: " plus or minus ", in: " in ", notin: " not in ", subset: " a subset of ", subseteq: " a subset of ", subsetneq: " a proper subset of ",
  cup: " union ", cap: " intersect ", setminus: " minus ", emptyset: "the empty set", varnothing: "the empty set", oplus: " direct sum ", otimes: " tensor ", circ: " composed with ",
  ldots: ", and so on, ", dots: ", and so on, ", cdots: ", and so on, ", sum: "the sum of ", prod: "the product of ", int: "the integral of ", lim: "the limit of ", log: "log ", ln: "log ", exp: "e to the ",
  sin: "sine ", cos: "cos ", tan: "tan ", det: "the determinant of ", sup: "the supremum of ", inf: "the infimum of ", max: "the maximum of ", min: "the minimum of ", gcd: "the g c d of ",
  partial: "partial ", nabla: "del ", forall: "for all ", exists: "there exists ", neg: "not ", mid: " divides ", nmid: " does not divide ", equiv: " is congruent to ", pmod: " mod ", bmod: " mod ",
  cong: " is isomorphic to ", ast: " star ", prime: " prime ", dagger: " dagger ", hbar: "h bar", ell: "l", deg: " degrees",
};
const SET = { R: "R", Q: "Q", Z: "Z", N: "N", C: "C" };
function group(s, i) { // the {…} group that starts at s[i]
  if (s[i] !== "{") { const m = s.slice(i).match(/^\\[a-zA-Z]+|^./); return [m ? m[0] : "", i + (m ? m[0].length : 0)]; }
  let d = 0;
  for (let j = i; j < s.length; j++) { if (s[j] === "{") d++; else if (s[j] === "}" && --d === 0) return [s.slice(i + 1, j), j + 1]; }
  return [s.slice(i + 1), s.length];
}
function power(e) {
  const t = e.trim();
  if (t === "2") return " squared";
  if (t === "3") return " cubed";
  if (t === "-1") return " inverse";
  if (t === "\\top" || t === "T") return " transpose";
  if (t === "\\prime" || t === "'") return " prime";
  return " to the power " + tex(t) + ",";
}
export function tex(s) {
  let out = "", i = 0, bar = false;
  while (i < s.length) {
    const c = s[i];
    if (c === "\\") {
      const m = s.slice(i).match(/^\\([a-zA-Z]+|.)/); if (!m) { i++; continue; } const name = m[1]; i += m[0].length;
      if (name === "frac" || name === "dfrac" || name === "tfrac") { const [a, j] = group(s, i); const [b, k] = group(s, j); i = k; out += " " + (a.trim() === "1" ? "one over " + tex(b) : tex(a) + " over " + tex(b)) + " "; continue; }
      if (name === "binom" || name === "dbinom") { const [a, j] = group(s, i); const [b, k] = group(s, j); i = k; out += " " + tex(a) + " choose " + tex(b) + " "; continue; }
      if (name === "sqrt") { let n = ""; if (s[i] === "[") { const e = s.indexOf("]", i); n = s.slice(i + 1, e); i = e + 1; } const [a, j] = group(s, i); i = j; out += (n === "3" ? " the cube root of " : n ? " the " + n + "th root of " : " the square root of ") + tex(a) + " "; continue; }
      if (name === "mathbb") { const [a, j] = group(s, i); i = j; out += " " + (SET[a] || a) + " "; continue; }
      if (/^(text|mathrm|operatorname|textbf|mathbf|mathcal|mathit|textit|boldsymbol|mathfrak)$/.test(name)) { const [a, j] = group(s, i); i = j; out += " " + (name.startsWith("text") ? a : tex(a)) + " "; continue; }
      if (/^(left|right|big|Big|bigg|Bigg|displaystyle|limits|quad|qquad|,|;|!|:| )$/.test(name)) { out += " "; continue; }
      if (name === "begin" || name === "end") { const [, j] = group(s, i); i = j; out += name === "begin" ? " the matrix " : " "; continue; }
      if (name === "\\") { out += ", "; continue; }
      if (name === "boxed" || name === "underbrace" || name === "overline" || name === "hat" || name === "vec" || name === "bar" || name === "tilde") { const [a, j] = group(s, i); i = j; out += " " + tex(a) + (name === "hat" ? " hat" : name === "bar" || name === "overline" ? " bar" : "") + " "; continue; }
      if (name === "lfloor") { out += " the floor of "; continue; }
      if (name === "rfloor" || name === "rceil") { out += " "; continue; }
      if (name === "lceil") { out += " the ceiling of "; continue; }
      if (name === "{" || name === "}") { out += " "; continue; }
      if (/^(sum|prod|int|oint|lim|sup|inf|max|min|bigcup|bigcap)$/.test(name)) { // read limits: "the sum from k equals 1 to n of"
        let lo = "", hi = "";
        for (let r = 0; r < 2; r++) { while (s[i] === " ") i++; if (s[i] === "\\" && s.slice(i, i + 7) === "\\limits") i += 7; if (s[i] === "_") { const [a, j] = group(s, i + 1); lo = a; i = j; } else if (s[i] === "^") { const [a, j] = group(s, i + 1); hi = a; i = j; } }
        const base = { sum: "the sum", prod: "the product", int: "the integral", oint: "the integral", lim: "the limit", sup: "the supremum", inf: "the infimum", max: "the maximum", min: "the minimum", bigcup: "the union", bigcap: "the intersection" }[name];
        if (name === "lim" || name === "sup" || name === "inf" || name === "max" || name === "min") out += " " + base + (lo ? (name === "lim" ? " as " : " over ") + tex(lo) : "") + ", of ";
        else out += " " + base + (lo ? " from " + tex(lo) : "") + (hi ? " to " + tex(hi) : "") + " of ";
        continue;
      }
      if (GREEK.includes(name)) { out += " " + name.replace(/^var/, "") + " "; continue; }
      out += WORDS[name] !== undefined ? WORDS[name] : " " + name + " ";
      continue;
    }
    if (c === "^") { const [a, j] = group(s, i + 1); i = j; out += power(a); continue; }
    if (c === "_") { const [a, j] = group(s, i + 1); i = j; out += " sub " + tex(a) + " "; continue; }
    if (c === "{" || c === "}") { i++; continue; }
    if (c === "&") { out += " "; i++; continue; }
    if (c === "=") { out += " equals "; i++; continue; }
    if (c === "<") { out += " is less than "; i++; continue; }
    if (c === ">") { out += " is greater than "; i++; continue; }
    if (c === "+") { out += " plus "; i++; continue; }
    if (c === "-") { out += out.trim() === "" || /(equals|plus|minus|times|over|of|power|\()\s*$/.test(out) ? " minus " : " minus "; i++; continue; }
    if (c === "/") { out += " over "; i++; continue; }
    if (c === "|") { out += bar ? " " : " the absolute value of "; bar = !bar; i++; continue; }
    if (c === "!") { out += " factorial "; i++; continue; }
    if (c === "'") { out += " prime "; i++; continue; }
    out += c; i++;
  }
  return out.replace(/\s+/g, " ").trim();
}
/** Markdown with maths → plain sentences for text-to-speech. */
export function speak(md) {
  return String(md || "")
    .replace(/```[\s\S]*?```/g, " (code is shown on screen) ")
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, x) => ", " + tex(x) + ", ")
    .replace(/\$([^$\n]+?)\$/g, (_, x) => tex(x))
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`#>]/g, "")
    .replace(/\bi\.e\./g, "that is").replace(/\be\.g\./g, "for example").replace(/≈/g, " about ").replace(/≤/g, " at most ").replace(/≥/g, " at least ").replace(/→/g, " gives ").replace(/⇒/g, " so ").replace(/×/g, " times ").replace(/−/g, " minus ").replace(/√/g, "root ").replace(/π/g, "pi")
    .replace(/\(([a-d])\)/g, "option $1").replace(/\s+([,.;:])/g, "$1").replace(/,\s*,/g, ",").replace(/\s+/g, " ").trim();
}
