/* Indian income tax for individuals and firms, AY 2024-25 to AY 2027-28, under both regimes.
   For learning and estimates; it is not a substitute for the official utility or a tax adviser. */
(function (g) {
  const L = 100000, CR = 10000000, INF = Infinity;
  const NEW = {
    2024: { slabs: [[3 * L, 0], [6 * L, 0.05], [9 * L, 0.1], [12 * L, 0.15], [15 * L, 0.2], [INF, 0.3]], limit: 7 * L, max: 25000, std: 50000 },
    2025: { slabs: [[3 * L, 0], [7 * L, 0.05], [10 * L, 0.1], [12 * L, 0.15], [15 * L, 0.2], [INF, 0.3]], limit: 7 * L, max: 25000, std: 75000 },
    2026: { slabs: [[4 * L, 0], [8 * L, 0.05], [12 * L, 0.1], [16 * L, 0.15], [20 * L, 0.2], [24 * L, 0.25], [INF, 0.3]], limit: 12 * L, max: 60000, std: 75000 },
  };
  NEW[2027] = NEW[2026];
  const YEARS = [2027, 2026, 2025, 2024], n = (v) => { const x = Number(v); return isFinite(x) ? x : 0; }, r10 = (v) => Math.round(v / 10) * 10;
  const label = (y) => "AY " + y + "-" + String(y + 1).slice(2) + (y >= 2027 ? " (tax year " + (y - 1) + "-" + String(y).slice(2) + ")" : "");
  const yearOf = (s) => { const m = String(s || "").match(/\d{4}/); return m ? +m[0] : 2026; };
  function rules(year, regime, age) {
    const y = Math.min(2027, Math.max(2024, year)), exact = y === year;
    const gains = y <= 2024 ? { st: 0.15, lt: 0.1, free: 1 * L } : { st: 0.2, lt: 0.125, free: 1.25 * L };
    if (regime === "new") return { y, exact, ...NEW[y], ...gains, base: NEW[y].slabs[0][0], cap: 0.25 };
    const b = age >= 80 ? 5 * L : age >= 60 ? 3 * L : 2.5 * L;
    return { y, exact, slabs: [[b, 0], ...(b < 5 * L ? [[5 * L, 0.05]] : []), [10 * L, 0.2], [INF, 0.3]], limit: 5 * L, max: 12500, std: 50000, ...gains, base: b, cap: 0.37 };
  }
  const slab = (x, S) => { let t = 0, lo = 0; for (const [hi, r] of S) { if (x <= lo) break; t += (Math.min(x, hi) - lo) * r; lo = hi; } return t; };
  /* o: { year, regime, type: "individual" | "firm", age, resident, salary, house, business, stcg, ltcg, other, deductions, employerNps, relief, interest, tds, advance, self } */
  function compute(o) {
    const firm = o.type === "firm", regime = firm ? "firm" : o.regime === "old" ? "old" : "new", R = rules(n(o.year) || 2026, regime === "old" || firm ? "old" : "new", n(o.age)), res = o.resident !== false, notes = [];
    const std = firm ? 0 : Math.min(R.std, Math.max(0, n(o.salary)));
    let house = n(o.house); if (house < 0) { const allowed = regime === "new" ? 0 : -2 * L; if (house < allowed) { notes.push(regime === "new" ? "A house-property loss can't be set off under the new regime." : "House-property loss is capped at ₹2,00,000 a year."); house = allowed; } }
    const st = Math.max(0, n(o.stcg)), lt = Math.max(0, n(o.ltcg)), business = n(o.business);
    const normalGross = Math.max(0, n(o.salary) - std + house + business + n(o.other)), gross = normalGross + st + lt;
    let ded = 0; if (!firm) { const nps = Math.max(0, n(o.employerNps)); ded = Math.min(normalGross, regime === "new" ? nps : nps + Math.max(0, n(o.deductions))); if (regime === "new" && n(o.deductions) > 0) notes.push("The new regime doesn't allow 80C, 80D and most other Chapter VI-A deductions, so they were left out."); }
    else ded = Math.min(normalGross, Math.max(0, n(o.deductions)));
    const normal = r10(normalGross - ded), total = normal + r10(st) + r10(lt);
    const calc = (N) => { // tax before rebate for a given normal income
      let s = st, l = Math.max(0, lt - R.free); if (!firm && res) { let gap = Math.max(0, R.base - N); const a = Math.min(gap, s); s -= a; gap -= a; l -= Math.min(gap, l); }
      return { tn: firm ? N * 0.3 : slab(N, R.slabs), ts: s * R.st, tl: l * R.lt }; };
    const T = calc(normal), special = T.ts + T.tl; let rebate = 0, relief87 = 0;
    if (!firm && res) {
      const base = regime === "old" ? T.tn + T.ts : T.tn;
      if (total <= R.limit) rebate = Math.min(base, R.max);
      else if (regime === "new" && base > total - R.limit && special === 0) { relief87 = base - (total - R.limit); rebate = relief87; notes.push("Marginal relief applied: just above the rebate limit, the tax can't exceed the extra income."); }
    }
    const tax = Math.max(0, T.tn + special - rebate);
    const rate = (tot, sp) => { if (firm) return tot > CR ? 0.12 : 0; const ex = tot - sp; if (ex > 5 * CR) return Math.min(0.37, R.cap); if (ex > 2 * CR) return 0.25; return tot > CR ? 0.15 : tot > 50 * L ? 0.1 : 0; };
    const sur = (t, sp, r) => (t - sp) * r + sp * (firm ? r : Math.min(r, 0.15));
    const r = rate(total, st + lt); let surcharge = sur(tax, special, r);
    if (r) { const steps = firm ? [CR] : [50 * L, CR, 2 * CR, 5 * CR], th = steps.filter((x) => x < total).pop(), cut = total - th;
      if (cut < normal) { const A = calc(normal - cut), a = A.tn + A.ts + A.tl, ra = rate(th, st + lt), most = a + sur(a, A.ts + A.tl, ra) + cut; if (tax + surcharge > most) { surcharge = Math.max(0, most - tax); notes.push("Marginal relief on surcharge applied."); } } }
    const cess = (tax + surcharge) * 0.04, liability = tax + surcharge + cess, relief = Math.min(liability, Math.max(0, n(o.relief))), net = r10(liability - relief), paid = n(o.tds) + n(o.advance) + n(o.self), balance = r10(net + n(o.interest) - paid);
    if (!R.exact) notes.push("Rates for this year aren't built in, so " + label(R.y) + " rates were used.");
    if (R.y === 2025 && (st || lt)) notes.push("Capital gains use the rates for sales on or after 23 July 2024.");
    const k = Math.round;
    return { regime, year: R.y, standardDeduction: k(std), house: k(house), gross: k(gross), deductions: k(ded), total: k(total), normalIncome: k(normal), taxNormal: k(T.tn), taxSpecial: k(special), taxBeforeRebate: k(T.tn + special), rebate: k(rebate), tax: k(tax), surcharge: k(surcharge), cess: k(cess), liability: k(liability), relief: k(relief), net, paid: k(paid), interest: k(n(o.interest)), balance, notes, rate: total ? net / total : 0 };
  }
  const compare = (o) => { const a = compute({ ...o, regime: "new" }), b = compute({ ...o, regime: "old" }); return { new: a, old: b, better: a.net === b.net ? "same" : a.net < b.net ? "new" : "old", saving: Math.abs(a.net - b.net) }; };
  g.Tax = { compute, compare, rules, YEARS, label, yearOf };
})(typeof window === "undefined" ? globalThis : window);
