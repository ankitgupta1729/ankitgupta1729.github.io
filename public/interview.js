// Shared logic for the interview section: progress, spaced repetition, questions.
// Everything is kept in this browser. Cards share the "srs" store with /flashcards.
(function () {
  if (window.IV) return; const DAY = 864e5, st = Poly.store;
  const IV = (window.IV = {
    done: () => st.get("ivDone", {}),
    setDone(id, on) { const d = IV.done(); if (on) d[id] = Date.now(); else delete d[id]; st.set("ivDone", d); IV.paint(); },
    srs: () => st.get("srs", {}),
    // SM-2 with whole-day steps; a miss returns after ten minutes. Same rule as /flashcards.
    next(s, g) { s = s || { e: 2.5, i: 0, n: 0 }; const e = Math.max(1.3, s.e + [-0.2, -0.15, 0, 0.15][g]); let i = s.i, n = s.n; if (g === 0) return { e, i: 0, n: 0, due: Date.now() + 6e5 }; n++; if (n === 1) i = [0, 1, 1, 4][g]; else if (n === 2 && g > 1) i = Math.max(i + 1, g === 3 ? 7 : 3); else i = Math.max(i + 1, Math.round(i * (g === 1 ? 1.2 : g === 3 ? e * 1.3 : e))); return { e, i, n, due: Date.now() + i * DAY }; },
    span: (s) => (s.i ? (s.i > 60 ? Math.round(s.i / 30) + " months" : s.i + (s.i === 1 ? " day" : " days")) : "10 min"),
    /** Put a lesson's cards into the queue for tomorrow, without touching cards already in progress. */
    queue(ids) { const s = IV.srs(); let n = 0; ids.forEach((i) => { if (!s["i:" + i]) { s["i:" + i] = { e: 2.5, i: 0, n: 0, due: Date.now() + DAY * 0.6 }; n++; } }); st.set("srs", s); return n; },
    due: () => { const now = Date.now(), s = IV.srs(); return Object.keys(s).filter((k) => k.startsWith("i:") && s[k].due <= now); },
    mark(id, ok) { const q = st.get("ivQ", {}), v = q[id] || [0, 0]; v[ok ? 0 : 1]++; v[2] = ok ? 1 : 0; q[id] = v; st.set("ivQ", q); },
    shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    data: () => (IV._d = IV._d || fetch(Poly.url("interview/data.json")).then((r) => { if (!r.ok) throw 0; return r.json(); }).catch((e) => { IV._d = null; throw e; })),
    md: (s) => Poly.markdown(s),
    async mdInline(s) { return (await Poly.markdown(s)).trim().replace(/^<p>([\s\S]*)<\/p>$/, "$1"); },
    link: (id) => Poly.url("interview/" + id.split("/").slice(0, 2).join("/")) + (id.startsWith("rounds/") ? "#" + id.slice(7).replace(/\//g, "-") : ""), // questions by role have their own pages
    paint() {
      const d = IV.done();
      document.querySelectorAll("[data-lesson]").forEach((e) => { const on = !!d[e.dataset.lesson]; e.classList.toggle("is-done", on); const t = e.querySelector("[data-said]"); if (t) t.textContent = on ? "Learned" : ""; });
      document.querySelectorAll("[data-prog]").forEach((e) => { const ids = e.dataset.prog.split(" "), n = ids.filter((i) => d[i]).length; const b = e.querySelector("i"); if (b) b.style.width = (100 * n) / ids.length + "%"; const t = e.querySelector("[data-n]"); if (t) t.textContent = n + " of " + ids.length; });
    },
  });
  const cur = document.querySelector(".ivnav [aria-current]"); if (cur) { const u = cur.closest("ul"); u.scrollLeft = cur.offsetLeft - u.offsetLeft - 40; }
  // Multiple-choice questions rendered in a lesson
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".mcq[data-id] .opt"); if (!b) return; const f = b.closest(".mcq"), ok = +f.dataset.a, i = +b.dataset.i; if (f.dataset.done) return; f.dataset.done = 1;
    f.querySelectorAll(".opt").forEach((o, k) => { o.disabled = true; if (k === ok) { o.classList.add("ok"); o.querySelector(".mk").textContent = "✓"; } else if (k === i) { o.classList.add("no"); o.querySelector(".mk").textContent = "✗"; } });
    const w = f.querySelector(".why"); w.querySelector("b").textContent = i === ok ? "Right. " : "Not quite. "; w.hidden = false; w.focus(); IV.mark(f.dataset.id, i === ok);
  });
  document.addEventListener("DOMContentLoaded", IV.paint); if (document.readyState !== "loading") IV.paint();
})();
