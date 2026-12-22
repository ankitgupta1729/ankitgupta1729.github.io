/* Arithmetic with a real parser; never eval(). Returns { expr, v } or null. */
window.Calc = (function () {
  function calc(src) {
    let s = src.toLowerCase().replace(/^(what('?s| is)|calculate|compute|evaluate|solve|how much is)\s+/, "").replace(/[=?]+\s*$/, "").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/(\d),(?=\d{2,3}(\D|$))/g, "$1").replace(/\bsquared\b/g, "^2").replace(/\bcubed\b/g, "^3").replace(/(\d+(?:\.\d+)?)\s*%\s*of\s*/g, "($1/100)*").replace(/\bsquare root of\b/g, "sqrt").replace(/\b(times|multiplied by)\b/g, "*").replace(/\bdivided by\b/g, "/").replace(/\bplus\b/g, "+").replace(/\bminus\b/g, "-").replace(/\bto the power( of)?\b/g, "^").replace(/(\d)\s*lakhs?\b/g, "$1*100000").replace(/(\d)\s*crores?\b/g, "$1*10000000").replace(/\s+(is|in|equals?)\s+(how (many|much)|numbers?|figures)\s*$/, "").replace(/√/g, "sqrt").replace(/π/g, "pi").replace(/\*\*/g, "^").trim();
    if (!/\d|pi/.test(s) || !/[-+*/^!%]|sqrt|sin|cos|tan|ln|log/.test(s)) return null;
    const T = s.match(/\d+(?:\.\d+)?(?:e[+-]?\d+)?|[a-z]+|[-+*/^()!%]|\S/g); let i = 0;
    const F = { sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, log: Math.log10, exp: Math.exp, abs: Math.abs };
    const bad = () => { throw 0; };
    function E() { let v = Tm(); while (T[i] === "+" || T[i] === "-") v = T[i++] === "+" ? v + Tm() : v - Tm(); return v; }
    function Tm() { let v = U(); for (;;) { if (T[i] === "*") { i++; v *= U(); } else if (T[i] === "/") { i++; v /= U(); } else if (T[i] === "(" ) v *= U(); else return v; } }
    function U() { if (T[i] === "-") { i++; return -U(); } if (T[i] === "+") { i++; return U(); } return P(); }
    function P() { let v = A(); while (T[i] === "!" || T[i] === "%") { if (T[i++] === "%") v /= 100; else { if (v < 0 || v > 170 || v % 1) bad(); let r = 1; for (let k = 2; k <= v; k++) r *= k; v = r; } } if (T[i] === "^") { i++; v = Math.pow(v, U()); } return v; }
    function A() { const t = T[i++]; if (t === undefined) bad(); if (/^\d/.test(t)) return +t; if (t === "(") { const v = E(); if (T[i++] !== ")") bad(); return v; } if (t === "pi") return Math.PI; if (t === "e") return Math.E; if (F[t]) return F[t](T[i] === "(" ? (i++, ((v) => (T[i++] === ")" ? v : bad()))(E())) : U()); bad(); }
    try { const v = E(); if (i !== T.length || !isFinite(v)) return null; return { expr: s, v: Math.abs(v) >= 1e15 || (v && Math.abs(v) < 1e-6) ? v.toExponential(6) : String(+v.toPrecision(12)).replace(/^(-?\d+)/, (m) => Number(m).toLocaleString("en-IN")) }; } catch (e) { return null; }
  }
  return calc;
})();
