/* TextBlob's default sentiment analyser (Pattern, by De Smedt and Daelemans; lexicon PDDL), rewritten in JavaScript.
   Same tokeniser, same rules, same 3,000-word lexicon, so the scores match Python's TextBlob(text).sentiment. */
window.Sentiment = (function () {
  let L; const base = document.currentScript.src.replace(/[^/]*$/, ""), PUN = ".,;:!?()[]{}`''\"@#$^&*+-|=~_", NOPER = PUN.replace(/\./g, ""), NEG = new Set(["no", "not", "n't", "never"]);
  const REP = { "'d": " 'd", "'m": " 'm", "'s": " 's", "'ll": " 'll", "'re": " 're", "'ve": " 've", "n't": " n't" }, EOS = "END-OF-SENTENCE", END = new Set(["...", ".", "!", "?", EOS]), TRAIL = new Set(["'", '"', "”", "’", "...", ".", "!", "?", ")", EOS]);
  const ready = async () => { if (!L) { const r = await fetch(base + "sentiment.json"); if (!r.ok) throw new Error("The word list didn't load"); const j = await r.json(); L = { w: new Map(Object.entries(j.w)), e: j.e, ab: new Set(j.ab) }; EMO = new RegExp("(" + Object.keys(j.e).sort((a, b) => b.length - a.length).map((e) => [...e].map((c) => c.replace(/[^\w\s]/g, "\\$&")).join(" ?")).join("|") + ")($|\\s)", "gi"); } return L; };
  function tokens(s) {
    for (const k in REP) s = s.split(k).join(REP[k]); s = s.replace(/[“”‘’'"]/g, " $& ").replace(/\r\n/g, "\n").replace(/\n{2,}/g, " " + EOS + " ").replace(/\s+/g, " ");
    const T = []; for (let t of (s + " ").match(/\S+(?=\s)/g) || []) { const tail = []; while (t && NOPER.includes(t[0]) && !(t in REP)) { T.push(t[0]); t = t.slice(1); } while (t && PUN.includes(t[t.length - 1]) && !(t in REP)) { if (NOPER.includes(t[t.length - 1])) { tail.push(t[t.length - 1]); t = t.slice(0, -1); } if (t.endsWith("...")) { tail.push("..."); t = t.slice(0, -3).replace(/\.+$/, ""); } if (t.endsWith(".")) { if (L.ab.has(t) || /^[A-Za-z]\.$/.test(t) || /^([A-Za-z]\.)+$/.test(t) || /^[A-Z][bcdfghjklmnpqrstvwxz|]+.$/.test(t)) break; tail.push("."); t = t.slice(0, -1); } } if (t) T.push(t); T.push(...tail.reverse()); }
    const S = [[]]; let i = 0, j = 0; while (j < T.length) { if (END.has(T[j])) { while (j < T.length && TRAIL.has(T[j])) { if ((T[j] === "'" || T[j] === '"') && S[S.length - 1].filter((x) => x === T[j]).length % 2 === 0) break; j++; } S[S.length - 1].push(...T.slice(i, j).filter((x) => x !== EOS)); S.push([]); i = j; } j++; } S[S.length - 1].push(...T.slice(i, j));
    return S.filter((x) => x.length).map((x) => x.join(" ").replace(/\( ?! ?\)/g, "(!)").replace(EMO, (m, a, b) => a.replace(/ /g, "") + b)).join(" ").split(/\s+/).filter(Boolean);
  }
  let EMO; const cl = (v) => Math.max(-1, Math.min(1, v));
  function assess(W) {
    const a = []; let m = null, n = null;
    for (const w0 of W) { const w = w0.toLowerCase(), k = L.w.get(w);
      if (k) { const [p, s, i, rb] = k; if (m == null) a.push({ w: [w], p, s, i, n: 1 }); else { const x = a[a.length - 1]; x.w.push(w); x.p = cl(p * x.i); x.s = cl(s * x.i); x.i = i; } if (n != null) { const x = a[a.length - 1]; x.w.unshift(n); x.i = 1 / x.i; x.n = -1; } m = n = null; if (rb) m = w; if (NEG.has(w)) n = w; }
      else { if (NEG.has(w)) n = w; else if (n && w.replace(/^'+|'+$/g, "").length > 1) n = null; if (n != null && m != null && m.endsWith("ly")) { const x = a[a.length - 1]; x.w.push(n); x.n = -1; n = null; } else if (m && w.length > 2) m = null; if (w === "!" && a.length) { const x = a[a.length - 1]; x.w.push("!"); x.p = cl(x.p * 1.25); } if (w === "(!)") a.push({ w: [w], p: 0, s: 1, i: 1, n: 1 }); if (!/^\p{L}+$/u.test(w) && w.length <= 5 && !PUN.includes(w) && w in L.e) a.push({ w: [w], p: L.e[w], s: 1, i: 1, n: 1 }); } }
    return a.map((x) => ({ words: x.w, polarity: x.n < 0 ? x.p * -0.5 : x.p, subjectivity: x.s }));
  }
  async function analyse(text, o) {
    await ready(); text = String(text == null ? "" : text); if (o && o.contractions) text = text.replace(/\bcan['’]t\b/gi, "can not").replace(/\bwon['’]t\b/gi, "will not").replace(/n['’]t\b/gi, " not");
    const a = assess(tokens(text)), avg = (k) => (a.length ? a.reduce((s, x) => s + x[k], 0) / a.length : 0), p = avg("polarity"), s = avg("subjectivity"), r = (v) => Math.round(v * 100) / 100;
    return { polarity: r(p), subjectivity: r(s), assessment: p > 0 ? "positive" : p < 0 ? "negative" : "neutral", details: a, raw: [p, s] };
  }
  return { analyse, ready };
})();
