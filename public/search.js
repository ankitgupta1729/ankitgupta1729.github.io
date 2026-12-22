// Small full-text ranker (BM25 over title, heading and body). Shared by the
// search page, the command palette and the assistant.
window.PolySearch = (function () {
  const STOP = new Set("a an and are as at be but by can did do does for from had has have how i in is it its me my of on or so that the their them then there these they this to was we were what when where which who why will with you your about explain tell please could would should much many work works working mean means between difference vs give".split(" "));
  const stem = (w) => (w.length > 4 ? w.replace(/(ations?|ingly|ings?|edly|ed|ies|es|s|ly)$/, (m) => (m === "ies" ? "y" : "")) : w.replace(/s$/, ""));
  const words = (s) => (String(s).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").match(/[\p{L}\p{N}]+/gu) || []);
  const toks = (s) => words(s).filter((w) => !STOP.has(w)).map((w) => stem(w.replace(/iz(?=[eai])/, "is")));
  let P = null;
  function ready() {
    return P || (P = Poly.searchIndex().then((d) => {
      const df = new Map(); let total = 0;
      const docs = d.rows.map((r) => {
        const tf = new Map(); const add = (s, w) => { for (const t of toks(s)) tf.set(t, (tf.get(t) || 0) + w); };
        add(r[0], r[1] ? 2.5 : 5); add(r[1], 4); add(r[4], 1); add(r[5] || "", 1);
        let len = 0; tf.forEach((v) => (len += v)); total += len;
        for (const t of tf.keys()) df.set(t, (df.get(t) || 0) + 1);
        return { title: r[0], head: r[1], url: r[2], kind: r[3], text: r[4], intro: r[5] !== undefined, tf, len };
      });
      return { docs, df, avg: total / docs.length, vocab: [...df.keys()], exams: d.exams, quiz: d.quiz };
    }).catch((e) => { P = null; throw e; }));
  }
  function near(a, b) { // edit distance of at most one, for typos
    if (Math.abs(a.length - b.length) > 1) return false; let i = 0, j = 0, d = 0;
    while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; } else { if (++d > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } } }
    return d + (a.length - i) + (b.length - j) <= 1;
  }
  async function query(q, opt) {
    opt = opt || {}; const ix = await ready(), N = ix.docs.length, qs = [...new Set(toks(q))]; if (!qs.length) return [];
    const phrase = words(q).join(" ");
    const terms = qs.map((t, i) => {
      const m = new Map(); if (ix.df.has(t)) m.set(t, 1);
      if (opt.prefix && i === qs.length - 1 && t.length > 1) for (const v of ix.vocab) if (v.startsWith(t) && !m.has(v)) m.set(v, 0.6);
      if (!m.size && t.length > 3) for (const v of ix.vocab) if (near(t, v)) m.set(v, 0.5);
      return m;
    });
    const out = [];
    // Rare words count for more when judging how much of the question a passage covers.
    const wt = terms.map((m) => { let w = m.size ? 0 : Math.log(1 + N); m.forEach((v, t) => (w = Math.max(w, Math.log(1 + N / ix.df.get(t))))); return w; }), all = wt.reduce((a, b) => a + b, 0);
    for (const d of ix.docs) {
      let s = 0, hit = 0, got = 0;
      terms.forEach((m, k) => { let best = 0; m.forEach((w, t) => { const f = d.tf.get(t); if (f) { const n = ix.df.get(t); best = Math.max(best, w * Math.log(1 + (N - n + 0.5) / (n + 0.5)) * (f * 2.2) / (f + 1.2 * (0.35 + 0.65 * d.len / ix.avg))); } }); if (best) { hit++; s += best; got += wt[k]; } });
      if (!hit) continue;
      s *= Math.pow(hit / terms.length, 1.4);
      if (words(d.title).join(" ").includes(phrase)) s *= 1.6;
      out.push({ d, s, cover: got / all });
    }
    return out.sort((a, b) => b.s - a.s).slice(0, opt.limit || 20);
  }
  function snippet(text, q, len) {
    len = len || 190; const qs = new Set(toks(q)); const re = /[\p{L}\p{N}]+/gu; let m, at = -1;
    while ((m = re.exec(text))) if (qs.has(stem(m[0].toLowerCase()))) { at = m.index; break; }
    let from = Math.max(0, at - 60); if (from) from = text.indexOf(" ", from) + 1;
    const cut = text.slice(from, from + len);
    const html = Poly.esc(cut).replace(/[\p{L}\p{N}]+/gu, (w) => (qs.has(stem(w.toLowerCase())) ? "<mark>" + w + "</mark>" : w));
    return (from ? "… " : "") + html + (from + len < text.length ? " …" : "");
  }
  return { ready, query, snippet, toks };
})();
