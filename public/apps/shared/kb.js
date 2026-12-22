/* Keyword search (BM25) over the site's own articles, notes, formulas and questions. */
window.KB = (function () {
  const root = document.currentScript.src.replace(/apps\/shared\/.*$/, ""); let p = null; const meta = { exams: [] };
  const STOP = new Set("a an and are as at be been being but by can could did do does for from give had has have how i if in into is it its me my of on or our please should show so some tell than that the their them then there these they this to us use used using was we were what when where which who why will with would you your explain about describe define definition example examples step steps meaning mean means works work difference between help vs".split(" "));
  const stem = (w) => w.replace(/(isation|ization)$/, "is").replace(/(ise|ize|ised|ized|ising|izing)$/, "is").replace(/isability|izability|isable|izable/, "is").replace(/ies$/, "y").replace(/(ing|ed|es|s|ly)$/, (m) => (w.length - m.length > 3 ? "" : m)).replace(/e$/, "");
  const words = (s) => (s.toLowerCase().replace(/<[^>]+>/g, " ").replace(/[’']/g, "").match(/[\p{L}\p{N}]+(?:\+\+|\*)?/gu) || []).filter((w) => (w.length > 1 || /\d|\*$/.test(w)) && !STOP.has(w)).map(stem);
  function index(docs) {
    const df = {}, D = docs.map((d) => { const t = {}, add = (s, k) => words(s || "").forEach((w) => (t[w] = (t[w] || 0) + k)); add(d.title, 4); add(d.alias, 3); add(d.head, 2); add(d.text, 1); let n = 0; for (const w in t) { df[w] = (df[w] || 0) + 1; n += t[w]; } return { d, t, n }; }), N = D.length, avg = D.reduce((a, x) => a + x.n, 0) / N || 1, idf = (w) => Math.log(1 + (N - (df[w] || 0) + 0.5) / ((df[w] || 0) + 0.5));
    return (q, k = 5) => { const Q = [...new Set(words(q))]; if (!Q.length) return []; const top = Q.reduce((a, w) => a + idf(w), 0); return D.map((x) => { let s = 0, hit = 0; for (const w of Q) { const f = x.t[w]; if (f) { s += (idf(w) * f * 2.2) / (f + 1.2 * (0.25 + (0.75 * x.n) / avg)); hit += idf(w); } } return { ...x.d, score: s * (x.d.boost || 1), cover: hit / top }; }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, k); };
  }
  const site = () => p || (p = fetch(root + "search-index.json").then((r) => (r.ok ? r.json() : Promise.reject(new Error("index " + r.status)))).then((j) => { meta.exams = j.exams || []; return j.rows.map((r) => ({ title: r[0], head: r[1], url: root + r[2], kind: r[3], text: r[4], alias: r[5] })); }).catch((e) => { p = null; throw e; }));
  return { index, site, meta, words, root };
})();
