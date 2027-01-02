/* Science tools for the playground: orbits, the three-body problem, the Riemann zeta function, genetic drift, a PID controller, a decision tree, an earthquake locator, a protein-folding toy and an epidemic model. No dependencies. */
(function () {
  const { tools, axes, line, clamp, rng } = Lab;
  const f2 = (v, d = 2) => (Math.abs(v) >= 1e4 || (Math.abs(v) < 1e-3 && v) ? v.toExponential(2) : v.toFixed(d));

  /* ---------- Gravity and orbits ---------- */
  tools["orbits"] = (ui) => {
    // Units: the star's GM = 1. A planet is launched from where you press, with the speed and direction you drag.
    let P = null, trail = [], sweep = [], t = 0, lastSweep = 0, aim = null, launches = 0;
    const GM = 1, scale = () => Math.min(cv.w, cv.h) / 5.2, dt = 0.002;
    const sp = ui.slider("Time speed", 1, 20, 1, 6, null, { fmt: (v) => v + "×" });
    const areas = ui.check("Shade equal times (Kepler's second law)", true);
    ui.text("Press anywhere on the picture and drag to launch a planet. The drag sets its speed and direction. Or choose a preset:");
    const row = ui.row();
    const launch = (x, y, vx, vy) => { P = { x, y, vx, vy }; trail = []; sweep = []; t = 0; lastSweep = 0; launches++; lp.start(); play.sync(); };
    ui.button("Circle", () => launch(1.5, 0, 0, Math.sqrt(GM / 1.5)), { in: row });
    ui.button("Ellipse", () => launch(1.8, 0, 0, 0.5), { in: row });
    ui.button("Comet", () => launch(2.3, 0, 0, 0.22), { in: row });
    ui.button("Escape", () => launch(1.2, 0, 0, 1.35), { in: row });
    const stats = ui.stats();
    const cv = ui.canvas("A star with an orbiting planet and its path. Press and drag to launch a planet.", 0.75, (g, w, h, C) => {
      const s = scale(), cx = w / 2, cy = h / 2;
      g.fillStyle = C.bg; g.fillRect(0, 0, w, h);
      if (areas.v) sweep.forEach((wedge, k) => { g.fillStyle = C.c[k % 2 ? 2 : 0]; g.globalAlpha = 0.22; g.beginPath(); g.moveTo(cx, cy); wedge.forEach(([x, y]) => g.lineTo(cx + x * s, cy - y * s)); g.closePath(); g.fill(); g.globalAlpha = 1; });
      if (trail.length > 1) line(g, trail.map(([x, y]) => [cx + x * s, cy - y * s]), C.mut, 1.5);
      const grad = g.createRadialGradient(cx, cy, 2, cx, cy, 22); grad.addColorStop(0, "#fff6c9"); grad.addColorStop(0.4, "#ffc53d"); grad.addColorStop(1, "rgba(255,170,40,0)"); g.fillStyle = grad; g.beginPath(); g.arc(cx, cy, 22, 0, 7); g.fill();
      if (P) { g.fillStyle = C.c[0]; g.beginPath(); g.arc(cx + P.x * s, cy - P.y * s, 7, 0, 7); g.fill(); }
      if (aim) { g.strokeStyle = C.c[1]; g.lineWidth = 2.5; g.beginPath(); g.moveTo(aim[0], aim[1]); g.lineTo(aim[2], aim[3]); g.stroke(); g.fillStyle = C.c[1]; g.beginPath(); g.arc(aim[0], aim[1], 6, 0, 7); g.fill(); }
      g.fillStyle = C.mut; g.font = g.font.replace(/\d+px/, "13px"); g.fillText(P ? `time ${t.toFixed(1)}` : "Press and drag to launch", 12, h - 12);
    });
    cv.drag((x, y, phase) => {
      if (phase === "down") { aim = [x, y, x, y]; lp.stop(); } else if (aim) { aim[2] = x; aim[3] = y; }
      cv.draw();
    }, () => { if (!aim) return; const s = scale(), px = (aim[0] - cv.w / 2) / s, py = -(aim[1] - cv.h / 2) / s, k = 0.012; aim[2] === aim[0] && aim[3] === aim[1] ? launch(px, py, -py * 0.7 / Math.max(0.3, Math.hypot(px, py)) ** 1.5, px * 0.7 / Math.max(0.3, Math.hypot(px, py)) ** 1.5) : launch(px, py, (aim[2] - aim[0]) * k, -(aim[3] - aim[1]) * k); aim = null; cv.draw(); });
    const orbit = () => {
      if (!P) return {}; const r = Math.hypot(P.x, P.y), v2 = P.vx ** 2 + P.vy ** 2, E = v2 / 2 - GM / r, L = P.x * P.vy - P.y * P.vx, e = Math.sqrt(Math.max(0, 1 + (2 * E * L * L) / (GM * GM)));
      const out = { Energy: f2(E), Eccentricity: f2(e), Shape: E >= 0 ? "Escapes: an open path" : e < 0.02 ? "Circle" : "Ellipse" };
      if (E < 0) { const a = -GM / (2 * E); out["Period"] = f2(2 * Math.PI * Math.sqrt(a ** 3 / GM)); out["Longest distance"] = f2(a * (1 + e)); out["Closest distance"] = f2(a * (1 - e)); }
      return out;
    };
    const lp = ui.loop(() => {
      if (!P) return; let wedge = sweep[sweep.length - 1];
      for (let i = 0; i < sp.v * 8; i++) {
        // Velocity Verlet: keeps energy steady over many orbits.
        const r3 = Math.hypot(P.x, P.y) ** 3, ax = -GM * P.x / r3, ay = -GM * P.y / r3;
        P.x += P.vx * dt + 0.5 * ax * dt * dt; P.y += P.vy * dt + 0.5 * ay * dt * dt;
        const q3 = Math.hypot(P.x, P.y) ** 3, bx = -GM * P.x / q3, by = -GM * P.y / q3; P.vx += 0.5 * (ax + bx) * dt; P.vy += 0.5 * (ay + by) * dt; t += dt;
        if (Math.hypot(P.x, P.y) < 0.06) { P = null; stats({ Result: "The planet fell into the star." }); lp.stop(); play.sync(); cv.draw(); return; }
        if (t - lastSweep >= 0.6 || !wedge) { lastSweep = t; wedge = []; sweep.push(wedge); if (sweep.length > 12) sweep.shift(); }
        if (i % 4 === 0) wedge.push([P.x, P.y]);
      }
      trail.push([P.x, P.y]); if (trail.length > 1500) trail.shift();
      if (Math.hypot(P.x, P.y) > 12) { stats({ ...orbit(), Result: "Gone: the planet escaped." }); lp.stop(); play.sync(); }
      else stats(orbit()); cv.draw();
    });
    const play = ui.play(lp, "Run", "Pause"); launch(1.8, 0, 0, 0.5);
  };

  /* ---------- The three-body problem ---------- */
  tools["three-body"] = (ui) => {
    const PRE = {
      eight: { name: "Figure eight (stable)", m: [1, 1, 1], s: [[0.97000436, -0.24308753, 0.466203685, 0.43236573], [-0.97000436, 0.24308753, 0.466203685, 0.43236573], [0, 0, -0.93240737, -0.86473146]], view: 1.4 },
      pyth: { name: "Pythagorean (chaotic)", m: [3, 4, 5], s: [[1, 3, 0, 0], [-2, -1, 0, 0], [1, -1, 0, 0]], view: 5 },
      lagrange: { name: "Equal triangle", m: [1, 1, 1], s: (() => { const r = 1, v = Math.sqrt(1 / (Math.sqrt(3) * r)); return [0, 1, 2].map((k) => { const a = (k * 2 * Math.PI) / 3; return [r * Math.cos(a), r * Math.sin(a), -v * Math.sin(a), v * Math.cos(a)]; }); })(), view: 1.8 },
    };
    let A, Bs, m, t, hist, view, trails;
    const which = ui.select("Starting arrangement", Object.entries(PRE).map(([k, p]) => [k, p.name]), "eight", () => reset());
    const nudge = ui.slider("Nudge for the twin", -9, -1, 1, -6, () => reset(), { fmt: (v) => "10^" + v });
    const sp = ui.slider("Speed", 1, 10, 1, 4);
    ui.text("A faint twin starts with one body moved by the nudge, far too small to see. The lower chart shows how far apart the twins drift.");
    const stats = ui.stats();
    const acc = (s) => { const a = s.map(() => [0, 0]); for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) { const dx = s[j][0] - s[i][0], dy = s[j][1] - s[i][1], r2 = dx * dx + dy * dy + 1e-6, r3 = r2 * Math.sqrt(r2); a[i][0] += m[j] * dx / r3; a[i][1] += m[j] * dy / r3; a[j][0] -= m[i] * dx / r3; a[j][1] -= m[i] * dy / r3; } return a; };
    const step = (s, h) => { const a = acc(s); for (let i = 0; i < 3; i++) { s[i][2] += 0.5 * h * a[i][0]; s[i][3] += 0.5 * h * a[i][1]; s[i][0] += h * s[i][2]; s[i][1] += h * s[i][3]; } const b = acc(s); for (let i = 0; i < 3; i++) { s[i][2] += 0.5 * h * b[i][0]; s[i][3] += 0.5 * h * b[i][1]; } };
    const energy = (s) => { let E = 0; for (let i = 0; i < 3; i++) { E += 0.5 * m[i] * (s[i][2] ** 2 + s[i][3] ** 2); for (let j = i + 1; j < 3; j++) E -= m[i] * m[j] / Math.hypot(s[j][0] - s[i][0], s[j][1] - s[i][1]); } return E; };
    let E0 = 0;
    function reset() { const p = PRE[which.v]; m = p.m; A = p.s.map((r) => r.slice()); Bs = p.s.map((r) => r.slice()); Bs[0][0] += 10 ** nudge.v; t = 0; hist = []; view = p.view; trails = [[], [], []]; E0 = energy(A); cv && cv.draw(); chart && chart.draw(); }
    const cols = (C) => [C.c[0], C.c[1], C.c[2]];
    const cv = ui.canvas("Three bodies moving under each other's gravity, with their paths.", 0.75, (g, w, h, C) => {
      g.fillStyle = C.bg; g.fillRect(0, 0, w, h); const s = Math.min(w, h) / (2 * view * 1.15), X = (x) => w / 2 + x * s, Y = (y) => h / 2 - y * s;
      trails.forEach((tr, i) => tr.length > 1 && line(g, tr.map(([x, y]) => [X(x), Y(y)]), cols(C)[i], 1.4));
      Bs.forEach((b, i) => { g.globalAlpha = 0.35; g.fillStyle = cols(C)[i]; g.beginPath(); g.arc(X(b[0]), Y(b[1]), 4 + m[i], 0, 7); g.fill(); g.globalAlpha = 1; });
      A.forEach((b, i) => { g.fillStyle = cols(C)[i]; g.beginPath(); g.arc(X(b[0]), Y(b[1]), 4 + m[i] * 1.6, 0, 7); g.fill(); });
    });
    const chart = ui.canvas("How far the twin simulations have drifted apart over time, on a log scale.", 0.32, (g, w, h, C) => {
      const T = Math.max(10, t), ax = axes(g, w, h, C, { x: [0, T], y: [-10, 1], fy: (v) => "10^" + Math.round(v) });
      if (hist.length > 1) line(g, hist.map(([tt, d]) => [ax.X(tt), ax.Y(clamp(Math.log10(d), -10, 1))]), C.c[3], 2);
    });
    const lp = ui.loop(() => {
      const h = 0.001; for (let k = 0; k < sp.v * 12; k++) { step(A, h); step(Bs, h); t += h; }
      A.forEach((b, i) => { trails[i].push([b[0], b[1]]); if (trails[i].length > 900) trails[i].shift(); });
      const d = Math.hypot(...[0, 1, 2].flatMap((i) => [A[i][0] - Bs[i][0], A[i][1] - Bs[i][1]])); hist.push([t, d || 1e-12]); if (hist.length > 4000) hist.splice(0, 2);
      stats({ Time: t.toFixed(1), "Twin gap": f2(d), "Energy error": f2(Math.abs((energy(A) - E0) / E0)) });
      cv.draw(); chart.draw();
    });
    const play = ui.play(lp, "Run", "Pause"); ui.button("Restart", () => { reset(); }); reset(); lp.start(); play.sync();
  };

  /* ---------- Riemann zeta zeros ---------- */
  tools["zeta"] = (ui) => {
    const theta = (t) => (t / 2) * Math.log(t / (2 * Math.PI)) - t / 2 - Math.PI / 8 + 1 / (48 * t) + 7 / (5760 * t ** 3);
    // Hardy's Z(t) by the Riemann–Siegel formula with two correction terms. Z(t) is real and has the same zeros as zeta on the critical line.
    const Phi = (p) => Math.cos(2 * Math.PI * (p * p - p - 1 / 16)) / Math.cos(2 * Math.PI * p);
    const d3 = (p) => { let q = p; if (Math.abs(Math.cos(2 * Math.PI * q)) < 1e-3) q += 2e-3; const e = 1e-3; return (Phi(q + 2 * e) - 2 * Phi(q + e) + 2 * Phi(q - e) - Phi(q - 2 * e)) / (2 * e ** 3); };
    const Z = (t) => { const a = Math.sqrt(t / (2 * Math.PI)), N = Math.floor(a), p = a - N, th = theta(t); let s = 0; for (let n = 1; n <= N; n++) s += Math.cos(th - t * Math.log(n)) / Math.sqrt(n); const u = Math.pow(t / (2 * Math.PI), -0.25); return 2 * s + (N % 2 ? 1 : -1) * u * (Phi(p) - (u * u * d3(p)) / (96 * Math.PI ** 2)); };
    const zeros = []; { let prev = Z(10), t = 10; while (t < 300) { const nt = t + 0.02, v = Z(nt); if (prev * v < 0) { let a = t, b = nt; for (let k = 0; k < 40; k++) { const c = (a + b) / 2; Z(a) * Z(c) <= 0 ? (b = c) : (a = c); } zeros.push((a + b) / 2); } prev = v; t = nt; } }
    const KNOWN = [14.134725, 21.02204, 25.010858, 30.424876, 32.935062, 37.586178, 40.918719, 43.327073, 48.005151, 49.773832];
    const T = ui.slider("Height on the critical line (t up to)", 20, 120, 1, 50, () => { a.draw(); b.draw(); show(); });
    const K = ui.slider("Zeros used for the prime staircase", 0, Math.min(150, zeros.length), 1, 10, () => c.draw());
    ui.text("Top: Hardy's Z(t), which crosses zero exactly where zeta has a zero on the critical line. Middle: zeta(½ + it) traced in the complex plane; each zero is a pass through the centre. Bottom: the prime-counting staircase rebuilt from the zeros.");
    const stats = ui.stats();
    const show = () => { const n = zeros.filter((z) => z <= T.v).length, err = Math.max(...KNOWN.map((k, i) => Math.abs((zeros[i] ?? 0) - k))); stats({ "Zeros up to t": n, "First zero": zeros[0].toFixed(3), "Largest error vs published": err.toExponential(1), "Zeros found to t=300": zeros.length }); };
    const a = ui.canvas("Hardy's Z function along the critical line, with its zeros marked.", 0.38, (g, w, h, C) => {
      const ax = axes(g, w, h, C, { x: [10, T.v], y: [-4, 4] }), pts = []; for (let i = 0; i <= 600; i++) { const t = 10 + (T.v - 10) * i / 600; pts.push([ax.X(t), ax.Y(clamp(Z(t), -4, 4))]); }
      g.strokeStyle = C.line; g.beginPath(); g.moveTo(ax.X(10), ax.Y(0)); g.lineTo(ax.X(T.v), ax.Y(0)); g.stroke(); line(g, pts, C.c[0], 2);
      g.fillStyle = C.c[1]; zeros.filter((z) => z <= T.v).forEach((z) => { g.beginPath(); g.arc(ax.X(z), ax.Y(0), 3.5, 0, 7); g.fill(); });
    });
    const b = ui.canvas("The values of zeta along the critical line, drawn as a path in the complex plane.", 0.6, (g, w, h, C) => {
      g.fillStyle = C.bg; g.fillRect(0, 0, w, h); const s = Math.min(w, h) / 8, X = (x) => w / 2 + x * s, Y = (y) => h / 2 - y * s;
      g.strokeStyle = C.line; g.beginPath(); g.moveTo(0, Y(0)); g.lineTo(w, Y(0)); g.moveTo(X(0), 0); g.lineTo(X(0), h); g.stroke();
      const pts = []; for (let i = 0; i <= 1600; i++) { const t = 10 + (T.v - 10) * i / 1600, z = Z(t), th = theta(t); pts.push([X(clamp(z * Math.cos(th), -4, 4)), Y(clamp(-z * Math.sin(th), -4, 4))]); }
      line(g, pts, C.c[2], 1.6); g.fillStyle = C.c[1]; g.beginPath(); g.arc(X(0), Y(0), 4, 0, 7); g.fill(); g.fillStyle = C.mut; g.fillText("0", X(0) + 7, Y(0) - 7);
    });
    // Chebyshev's psi(x) and Riemann's explicit formula: psi(x) ≈ x − Σ 2 Re(x^ρ / ρ) − log 2π − ½ log(1 − x⁻²).
    const vm = (n) => { for (let p = 2; p * p <= n; p++) if (n % p === 0) { let q = n; while (q % p === 0) q /= p; return q === 1 ? Math.log(p) : 0; } return n > 1 ? Math.log(n) : 0; };
    const c = ui.canvas("The prime staircase psi(x) and Riemann's explicit formula built from the chosen number of zeros.", 0.38, (g, w, h, C) => {
      const X0 = 2, X1 = 50, ax = axes(g, w, h, C, { x: [X0, X1], y: [0, 55] }), st = []; let s = 0;
      for (let n = 2; n <= X1; n++) { st.push([ax.X(n), ax.Y(s)]); s += vm(n); st.push([ax.X(n), ax.Y(s)]); }
      line(g, st, C.mut, 2);
      const pts = []; for (let i = 0; i <= 700; i++) { const x = X0 + (X1 - X0) * i / 700, lx = Math.log(x); let v = x - Math.log(2 * Math.PI) - 0.5 * Math.log(1 - 1 / (x * x));
        for (let k = 0; k < K.v; k++) { const gm = zeros[k], r = Math.sqrt(x), ang = gm * lx, re = r * Math.cos(ang), im = r * Math.sin(ang), den = 0.25 + gm * gm; v -= 2 * (re * 0.5 + im * gm) / den; }
        pts.push([ax.X(x), ax.Y(v)]); }
      line(g, pts, C.c[0], 2);
    });
    show();
  };

  /* ---------- Genetic drift and selection ---------- */
  tools["genetic-drift"] = (ui) => {
    const N = ui.slider("Population size (gene copies)", 10, 2000, 10, 100, () => run());
    const p0 = ui.slider("Starting share of the variant", 0.01, 0.99, 0.01, 0.5, () => run(), { fmt: (v) => Math.round(v * 100) + "%" });
    const s = ui.slider("Selection advantage", -0.1, 0.1, 0.005, 0, () => run(), { fmt: (v) => (v > 0 ? "+" : "") + (v * 100).toFixed(1) + "%" });
    const L = ui.slider("Populations side by side", 1, 40, 1, 20, () => run());
    const G = ui.slider("Generations", 50, 1000, 50, 200, () => run());
    ui.button("Run again", () => run(), { primary: true });
    const stats = ui.stats(); let lines = [], seed = 1;
    const binom = (n, p, r) => { if (n < 60) { let k = 0; for (let i = 0; i < n; i++) if (r() < p) k++; return k; } const m = n * p, sd = Math.sqrt(n * p * (1 - p)); return clamp(Math.round(m + sd * r.n()), 0, n); };
    const cv = ui.canvas("The share of the variant in each population, generation by generation.", 0.55, (g, w, h, C) => {
      const ax = axes(g, w, h, C, { x: [0, G.v], y: [0, 1], fy: (v) => Math.round(v * 100) + "%" });
      lines.forEach((l, i) => line(g, l.map((v, k) => [ax.X(k), ax.Y(v)]), C.c[i % 10], 1.4));
    });
    function run() {
      const r = rng(seed++), n = N.v, out = [];
      for (let j = 0; j < L.v; j++) { let p = p0.v; const l = [p]; for (let k = 0; k < G.v; k++) { const w = (p * (1 + s.v)) / (p * (1 + s.v) + (1 - p)); p = binom(n, w, r) / n; l.push(p); } out.push(l); }
      lines = out; const fixed = out.filter((l) => l[l.length - 1] === 1).length, lost = out.filter((l) => l[l.length - 1] === 0).length;
      // Kimura's diffusion formula for the chance of fixation, in its form for n gene copies: (1 − e^(−2nsp)) / (1 − e^(−2ns)).
      const S = n * s.v, kim = Math.abs(S) < 1e-9 ? p0.v : (1 - Math.exp(-2 * S * p0.v)) / (1 - Math.exp(-2 * S));
      stats({ "Took over": `${fixed} of ${L.v}`, "Died out": `${lost} of ${L.v}`, "Still mixed": `${L.v - fixed - lost} of ${L.v}`, "Kimura's predicted chance of taking over": Math.round(kim * 100) + "%" });
      cv.draw();
    }
    run();
  };

  /* ---------- PID controller ---------- */
  tools["pid"] = (ui) => {
    const kp = ui.slider("Proportional, P", 0, 10, 0.1, 2, () => sim()), ki = ui.slider("Integral, I", 0, 5, 0.05, 0.5, () => sim()), kd = ui.slider("Derivative, D", 0, 5, 0.05, 1, () => sim());
    const wind = ui.slider("Wind pushing down", 0, 3, 0.1, 1, () => sim()), noise = ui.slider("Sensor noise", 0, 0.3, 0.01, 0, () => sim());
    const row = ui.row(); ui.button("P only", () => { kp.v = 3; ki.v = 0; kd.v = 0; sim(); }, { in: row }); ui.button("PD", () => { kp.v = 3; ki.v = 0; kd.v = 2; sim(); }, { in: row }); ui.button("Well tuned", () => { kp.v = 3.2; ki.v = 1.2; kd.v = 2.4; sim(); }, { in: row });
    const stats = ui.stats(); let res = null;
    const cv = ui.canvas("A drone's height over time as the controller steers it to the target, with the motor's effort below.", 0.62, (g, w, h, C) => {
      if (!res) return; const top = h * 0.62, ax = axes(g, w, top, C, { x: [0, 20], y: [0, 2] }); g.strokeStyle = C.c[2]; g.setLineDash([6, 5]); g.beginPath(); g.moveTo(ax.X(0), ax.Y(1)); g.lineTo(ax.X(20), ax.Y(1)); g.stroke(); g.setLineDash([]);
      line(g, res.y.map((v, i) => [ax.X(i * res.dt), ax.Y(clamp(v, 0, 2))]), C.c[0], 2.2);
      g.save(); g.translate(0, top); const bx = axes(g, w, h - top, C, { x: [0, 20], y: [0, 4] }); line(g, res.u.map((v, i) => [bx.X(i * res.dt), bx.Y(clamp(v, 0, 4))]), C.c[1], 1.6); g.restore();
      g.fillStyle = C.mut; g.fillText("height (target dashed)", 52, 18); g.fillText("motor effort", 52, top + 16);
    });
    function sim() {
      const dt = 0.01, n = 2000, r = rng(7), y = [], u = []; let x = 0, v = 0, I = 0, prev = 0, peak = 0, settle = 0;
      for (let k = 0; k < n; k++) {
        const meas = x + noise.v * r.n(), e = 1 - meas; I = clamp(I + e * dt, -5, 5); const d = k ? (e - prev) / dt : 0; prev = e;
        const thrust = clamp(kp.v * e + ki.v * I + kd.v * d + 1, 0, 4); // the +1 roughly holds the drone up against gravity
        const a = thrust - 1 - wind.v * 0.3 - 0.4 * v; v += a * dt; x = Math.max(0, x + v * dt); if (x === 0 && v < 0) v = 0;
        y.push(x); u.push(thrust); peak = Math.max(peak, x); if (Math.abs(x - 1) > 0.05) settle = (k + 1) * dt;
      }
      res = { y, u, dt }; const end = y.slice(-200).reduce((s2, q) => s2 + q, 0) / 200;
      stats({ Overshoot: Math.max(0, Math.round((peak - 1) * 100)) + "%", "Settles within 5% after": settle >= 19.9 ? "never, in 20 s" : settle.toFixed(1) + " s", "Final error": Math.round((1 - end) * 100) + "%" });
      cv.draw();
    }
    sim();
  };
  /* ---------- Self-making molecules (autocatalytic sets) ---------- */
  tools["autocatalytic"] = (ui) => {
    // The binary polymer model: molecules are bit strings up to length n; food is every string of length 1 or 2.
    // Reactions join two strings or split one. Each molecule catalyses each reaction with chance f / (number of reactions).
    const n = ui.slider("Longest molecule", 4, 8, 1, 6, () => build()), f = ui.slider("Reactions each molecule speeds up (average)", 0.25, 3, 0.25, 2.5, () => build(), { fmt: (v) => v.toFixed(2) });
    ui.button("New random network", () => build(), { primary: true }); ui.button("Chart: how often a self-making set appears", () => sweep());
    const stats = ui.stats(), say = ui.status(); let res = null, curve = [], seed = 3;
    function model(N, F, r) {
      const mols = []; for (let L = 1; L <= N; L++) for (let k = 0; k < 1 << L; k++) mols.push(k.toString(2).padStart(L, "0"));
      const id = new Map(mols.map((m, i) => [m, i])), R = [];
      for (const m of mols) if (m.length > 1) for (let c = 1; c < m.length; c++) { const a = id.get(m.slice(0, c)), b = id.get(m.slice(c)), ab = id.get(m); R.push({ in: [a, b], out: [ab] }, { in: [ab], out: [a, b] }); }
      const p = F / R.length; for (const x of R) { x.cat = []; for (let i = 0; i < mols.length; i++) if (r() < p) x.cat.push(i); }
      const food = mols.map((m) => m.length <= 2);
      // Hordijk and Steel's algorithm: keep removing reactions that can't run from food or have no catalyst that can be made.
      let keep = R.slice(), changed = true;
      while (changed) {
        const have = food.slice(); let grow = true;
        while (grow) { grow = false; for (const x of keep) if (x.in.every((i) => have[i])) for (const o of x.out) if (!have[o]) { have[o] = true; grow = true; } }
        const next = keep.filter((x) => x.in.every((i) => have[i]) && x.cat.some((c) => have[c])); changed = next.length !== keep.length; keep = next;
      }
      const made = new Set(); keep.forEach((x) => x.out.forEach((o) => !food[o] && made.add(o)));
      return { mols, R, keep, made: [...made].map((i) => mols[i]) };
    }
    const cv = ui.canvas("The molecules made by the self-making set, as bit strings, longest at the bottom.", 0.5, (g, w, h, C) => {
      g.fillStyle = C.bg; g.fillRect(0, 0, w, h); if (!res) return; const by = {}; res.made.forEach((m) => (by[m.length] = by[m.length] || []).push(m));
      if (!res.made.length) { g.fillStyle = C.mut; g.fillText("No self-making set in this network.", 14, h / 2 - 10); g.fillText("Raise the catalysis or make another.", 14, h / 2 + 12); return; }
      let y = 26; g.font = g.font.replace(/\d+px/, "12px"); Object.keys(by).sort((a, b) => a - b).forEach((L) => { let x = 12; g.fillStyle = C.mut; g.fillText("length " + L, x, y); x += 70; by[L].slice(0, 40).forEach((m) => { g.fillStyle = C.c[(+L) % 10]; const tw = g.measureText(m).width + 10; if (x + tw > w - 8) return; g.globalAlpha = 0.18; g.fillRect(x - 4, y - 13, tw, 18); g.globalAlpha = 1; g.fillStyle = C.ink; g.fillText(m, x + 1, y); x += tw + 4; }); if (by[L].length > 40) { g.fillStyle = C.mut; } y += 24; });
    });
    const ch = ui.canvas("Chance that a random network contains a self-making set, against the catalysis level.", 0.36, (g, w, h, C) => {
      const ax = axes(g, w, h, C, { x: [0.25, 3], y: [0, 1], fy: (v) => Math.round(v * 100) + "%" }); if (curve.length > 1) line(g, curve.map(([x, y]) => [ax.X(x), ax.Y(y)]), C.c[0], 2.2);
      g.strokeStyle = C.c[1]; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(ax.X(f.v), ax.Y(0)); g.lineTo(ax.X(f.v), ax.Y(1)); g.stroke(); g.setLineDash([]);
    });
    function build() { const t = Date.now(); res = model(n.v, f.v, rng(seed++)); stats({ Molecules: res.mols.length, Reactions: res.R.length, "Reactions in the self-making set": res.keep.length, "New molecules it makes": res.made.length }); say(`Built in ${Date.now() - t} ms.`); cv.draw(); ch.draw(); }
    function sweep() { say("Running 20 networks at each level…"); setTimeout(() => { curve = []; for (let F = 0.25; F <= 3.001; F += 0.25) { let hit = 0; for (let k = 0; k < 20; k++) if (model(Math.min(n.v, 7), F, rng(1000 + k + F * 100)).keep.length) hit++; curve.push([F, hit / 20]); } say("Each point is 20 random networks. Notice how suddenly the chance rises."); ch.draw(); }, 30); }
    build(); sweep();
  };

  /* ---------- An honest Drake equation ---------- */
  tools["drake"] = (ui) => {
    // Each factor gets a range, drawn on a log scale. N = R* · fp · ne · fl · fi · fc · L.
    const F = [["New stars a year in our galaxy", 1, 100], ["Share of stars with planets", 0.1, 1], ["Habitable planets per such star", 0.1, 1], ["Share where life starts", 1e-30, 1], ["Share of those where intelligence evolves", 1e-3, 1], ["Share that become detectable", 1e-2, 1], ["Years a civilisation stays detectable", 100, 1e10]];
    const lg = (v) => Math.log10(v), fmt = (v) => (v >= 1e4 || v < 0.01 ? "10^" + lg(v).toFixed(0) : String(+v.toPrecision(2)));
    const S = F.map(([name, a, b]) => { const lo = ui.slider(name + ": from", lg(a) - 2, lg(b), 0.5, lg(a), () => run(), { fmt: (v) => fmt(10 ** v) }), hi = ui.slider("to", lg(a), lg(b) + 2, 0.5, lg(b), () => run(), { fmt: (v) => fmt(10 ** v) }); return [lo, hi]; });
    const point = ui.check("Also mark the answer from the middle of each range", true, () => run());
    const stats = ui.stats(); let logs = [];
    const cv = ui.canvas("How many civilisations we could detect in our galaxy: the spread of answers from many random draws.", 0.5, (g, w, h, C) => {
      const lo = -40, hi = 12, bins = 52, cnt = new Array(bins).fill(0); logs.forEach((v) => cnt[clamp(Math.floor(((v - lo) / (hi - lo)) * bins), 0, bins - 1)]++);
      const mx = Math.max(1, ...cnt), ax = axes(g, w, h, C, { x: [lo, hi], y: [0, mx / logs.length], fx: (v) => "10^" + v, fy: (v) => Math.round(v * 100) + "%" }), bw = (ax.X(hi) - ax.X(lo)) / bins;
      cnt.forEach((c, i) => { const x = ax.X(lo + (i * (hi - lo)) / bins); g.fillStyle = lo + (i * (hi - lo)) / bins < 0 ? C.c[1] : C.c[0]; g.fillRect(x + 1, ax.Y(c / logs.length), bw - 2, ax.Y(0) - ax.Y(c / logs.length)); });
      g.strokeStyle = C.ink; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(ax.X(0), ax.Y(0)); g.lineTo(ax.X(0), 8); g.stroke(); g.setLineDash([]); g.fillStyle = C.mut; g.fillText("fewer than one ←   → more than one", ax.X(0) - 118, 20);
      if (point.v) { const mid = S.reduce((s2, [a, b]) => s2 + (a.v + b.v) / 2, 0); g.strokeStyle = C.c[2]; g.lineWidth = 3; g.beginPath(); g.moveTo(ax.X(clamp(mid, lo, hi)), ax.Y(0)); g.lineTo(ax.X(clamp(mid, lo, hi)), ax.Y(mx / logs.length)); g.stroke(); }
    });
    function run() {
      const r = rng(11), out = []; for (let k = 0; k < 20000; k++) { let s2 = 0; for (const [a, b] of S) { const x = Math.min(a.v, b.v), y = Math.max(a.v, b.v); s2 += x + (y - x) * r(); } out.push(s2); }
      logs = out; const alone = out.filter((v) => v < 0).length / out.length, sorted = out.slice().sort((a, b) => a - b), med = sorted[out.length >> 1];
      stats({ "Chance of fewer than one (an empty galaxy)": Math.round(alone * 100) + "%", "Chance of more than 1,000": Math.round((out.filter((v) => v > 3).length / out.length) * 100) + "%", "Middle of the spread": "10^" + med.toFixed(1) });
      cv.draw();
    }
    run();
  };

  /* ---------- Genetic algorithm for the travelling salesperson ---------- */
  tools["genetic-tsp"] = (ui) => {
    const nC = ui.slider("Cities", 8, 60, 1, 30, () => reset()), pop = ui.slider("Population", 20, 300, 10, 120, () => reset()), mut = ui.slider("Mutation rate", 0, 0.5, 0.01, 0.08, null, { fmt: (v) => Math.round(v * 100) + "%" });
    const sp = ui.slider("Generations per frame", 1, 30, 1, 5);
    const stats = ui.stats(); let C = [], P = [], best = null, gen = 0, hist = [], greedy = 0, seed = 5, r = rng(1);
    const dist = (t) => { let d = 0; for (let i = 0; i < t.length; i++) { const a = C[t[i]], b = C[t[(i + 1) % t.length]]; d += Math.hypot(a[0] - b[0], a[1] - b[1]); } return d; };
    const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const ox = (a, b) => { const n = a.length, i = Math.floor(r() * n), j = i + Math.floor(r() * (n - i)), child = new Array(n).fill(-1), used = new Set(); for (let k = i; k <= j; k++) { child[k] = a[k]; used.add(a[k]); } let q = 0; for (let k = 0; k < n; k++) { if (child[k] >= 0) continue; while (used.has(b[q])) q++; child[k] = b[q++]; } return child; };
    const mutate = (t) => { if (r() < mut.v) { const i = Math.floor(r() * t.length), j = Math.floor(r() * t.length); const [a, b] = [Math.min(i, j), Math.max(i, j)]; t.splice(a, b - a + 1, ...t.slice(a, b + 1).reverse()); } return t; };
    function reset() {
      r = rng(seed++); C = Array.from({ length: nC.v }, () => [0.05 + 0.9 * r(), 0.05 + 0.9 * r()]); P = Array.from({ length: pop.v }, () => shuffle([...Array(nC.v).keys()])); gen = 0; hist = []; best = null;
      // Nearest-neighbour tour, a simple yardstick.
      const left = new Set([...Array(nC.v).keys()]), t = [0]; left.delete(0); while (left.size) { const a = C[t[t.length - 1]]; let bj = -1, bd = 9; for (const j of left) { const d = Math.hypot(a[0] - C[j][0], a[1] - C[j][1]); if (d < bd) { bd = d; bj = j; } } t.push(bj); left.delete(bj); } greedy = dist(t);
      step(); cv.draw(); ch.draw();
    }
    function step() {
      const scored = P.map((t) => [t, dist(t)]).sort((a, b) => a[1] - b[1]); if (!best || scored[0][1] < best[1]) best = [scored[0][0].slice(), scored[0][1]];
      const pick = () => { const a = scored[Math.floor(r() * scored.length)], b = scored[Math.floor(r() * scored.length)]; return (a[1] < b[1] ? a : b)[0]; };
      const next = scored.slice(0, 2).map((x) => x[0].slice()); while (next.length < P.length) next.push(mutate(ox(pick(), pick()))); P = next; gen++; hist.push(best[1]);
    }
    const cv = ui.canvas("Cities and the best route found so far.", 0.75, (g, w, h, Cc) => {
      g.fillStyle = Cc.bg; g.fillRect(0, 0, w, h); const X = (v) => v * w, Y = (v) => v * h;
      if (best) { g.strokeStyle = Cc.c[0]; g.lineWidth = 2; g.beginPath(); best[0].forEach((i, k) => (k ? g.lineTo(X(C[i][0]), Y(C[i][1])) : g.moveTo(X(C[i][0]), Y(C[i][1])))); g.closePath(); g.stroke(); }
      g.fillStyle = Cc.c[1]; C.forEach(([x, y]) => { g.beginPath(); g.arc(X(x), Y(y), 4.5, 0, 7); g.fill(); });
    });
    const ch = ui.canvas("Length of the best route, generation by generation, with the nearest-neighbour route dashed.", 0.3, (g, w, h, Cc) => {
      if (hist.length < 2) return; const ax = axes(g, w, h, Cc, { x: [0, Math.max(50, gen)], y: [Math.min(greedy, ...hist) * 0.95, Math.max(...hist) * 1.02] }); line(g, hist.map((v, i) => [ax.X(i), ax.Y(v)]), Cc.c[0], 2); line(g, [[ax.X(0), ax.Y(greedy)], [ax.X(Math.max(50, gen)), ax.Y(greedy)]], Cc.c[2], 1.5, [6, 5]);
    });
    const lp = ui.loop(() => { for (let k = 0; k < sp.v; k++) step(); if (hist.length > 3000) hist = hist.filter((_, i) => i % 2 === 0); stats({ Generation: gen, "Best route": best[1].toFixed(3), "Nearest-neighbour route": greedy.toFixed(3), "Better than nearest neighbour by": Math.round((1 - best[1] / greedy) * 100) + "%" }); cv.draw(); ch.draw(); });
    const play = ui.play(lp, "Evolve", "Pause"); ui.button("New cities", () => reset()); reset(); stats({ Generation: 0, "Nearest-neighbour route": greedy.toFixed(3) });
  };
  /* ---------- Decision tree ---------- */
  tools["decision-tree"] = (ui) => {
    const shape = ui.select("Data", [["moons", "Two moons"], ["xor", "Four corners (XOR)"], ["rings", "Ring inside a ring"], ["blank", "Empty: draw your own"]], "moons", () => make());
    const add = ui.select("A tap adds a point of", [["0", "class A (blue)"], ["1", "class B (orange)"]], "0");
    const depth = ui.slider("Deepest question chain (max depth)", 1, 10, 1, 3, () => grow()), leaf = ui.slider("Fewest points in a leaf", 1, 15, 1, 2, () => grow());
    const noise = ui.slider("Noise in the data", 0, 0.3, 0.01, 0.12, () => make());
    const stats = ui.stats(); let train = [], test = [], tree = null, seed = 3;
    const gini = (a, b) => { const n = a + b; return n ? 1 - (a / n) ** 2 - (b / n) ** 2 : 0; };
    function build(pts, d) {
      const n1 = pts.filter((p) => p[2]).length, n0 = pts.length - n1, node = { cls: n1 > n0 ? 1 : 0, n: pts.length, n0, n1 };
      if (d >= depth.v || pts.length < 2 * leaf.v || !n0 || !n1) return node;
      let best = null;
      for (const k of [0, 1]) { const s = [...pts].sort((a, b) => a[k] - b[k]); let a0 = 0, a1 = 0;
        for (let i = 0; i < s.length - 1; i++) { s[i][2] ? a1++ : a0++; if (s[i][k] === s[i + 1][k] || i + 1 < leaf.v || s.length - i - 1 < leaf.v) continue;
          const l = i + 1, r = s.length - l, g = (l * gini(a0, a1) + r * gini(n0 - a0, n1 - a1)) / s.length; if (!best || g < best.g) best = { g, k, t: (s[i][k] + s[i + 1][k]) / 2 }; } }
      if (!best || best.g >= gini(n0, n1) - 1e-9) return node;
      node.k = best.k; node.t = best.t; node.gain = gini(n0, n1) - best.g;
      node.lo = build(pts.filter((p) => p[best.k] < best.t), d + 1); node.hi = build(pts.filter((p) => p[best.k] >= best.t), d + 1); return node;
    }
    const predict = (nd, x, y) => { while (nd.k != null) nd = (nd.k ? y : x) < nd.t ? nd.lo : nd.hi; return nd.cls; };
    const count = (nd) => (nd.k == null ? [1, 0] : ((a, b) => [a[0] + b[0], 1 + Math.max(a[1], b[1])])(count(nd.lo), count(nd.hi)));
    const cv = ui.canvas("Shaded regions are the tree's answers. Filled dots train the tree; hollow dots are held back to test it. Lines are the questions it asks.", 0.8, (g, w, h, C) => {
      if (!tree) return; const cell = 6;
      for (let x = 0; x < w; x += cell) for (let y = 0; y < h; y += cell) { g.fillStyle = predict(tree, (x + 3) / w, 1 - (y + 3) / h) ? "rgba(255,140,60,.18)" : "rgba(80,110,255,.16)"; g.fillRect(x, y, cell, cell); }
      const lines = (nd, x0, x1, y0, y1) => { if (nd.k == null) return; g.strokeStyle = C.ink; g.lineWidth = 1.4; g.beginPath();
        if (nd.k === 0) { const X = nd.t * w; g.moveTo(X, (1 - y0) * h); g.lineTo(X, (1 - y1) * h); g.stroke(); lines(nd.lo, x0, nd.t, y0, y1); lines(nd.hi, nd.t, x1, y0, y1); }
        else { const Y = (1 - nd.t) * h; g.moveTo(x0 * w, Y); g.lineTo(x1 * w, Y); g.stroke(); lines(nd.lo, x0, x1, y0, nd.t); lines(nd.hi, x0, x1, nd.t, y1); } };
      lines(tree, 0, 1, 0, 1);
      for (const [pts, hollow] of [[train, false], [test, true]]) for (const p of pts) { g.beginPath(); g.arc(p[0] * w, (1 - p[1]) * h, 4.5, 0, 7); const c = p[2] ? "#f08c2e" : "#3b5bdb"; if (hollow) { g.strokeStyle = c; g.lineWidth = 2; g.stroke(); } else { g.fillStyle = c; g.fill(); } }
    });
    cv.drag((x, y, phase) => { if (phase !== "down") return; train.push([x / cv.w, 1 - y / cv.h, +add.v]); grow(); });
    function make() {
      const r = rng(seed++), pts = [], n = shape.v === "blank" ? 0 : 160;
      for (let i = 0; i < n; i++) { let x, y, c;
        if (shape.v === "moons") { c = i % 2; const a = Math.PI * r(); x = c ? 0.62 - 0.3 * Math.cos(a) : 0.38 + 0.3 * Math.cos(a); y = c ? 0.55 - 0.28 * Math.sin(a) : 0.45 + 0.28 * Math.sin(a); }
        else if (shape.v === "xor") { x = r(); y = r(); c = (x < 0.5) !== (y < 0.5) ? 1 : 0; }
        else { c = i % 2; const a = 2 * Math.PI * r(), rad = c ? 0.36 : 0.15; x = 0.5 + rad * Math.cos(a); y = 0.5 + rad * Math.sin(a); }
        pts.push([clamp(x + noise.v * 0.5 * r.n(), 0.01, 0.99), clamp(y + noise.v * 0.5 * r.n(), 0.01, 0.99), c]); }
      train = pts.filter((_, i) => i % 10 >= 3); test = pts.filter((_, i) => i % 10 < 3); grow();
    }
    function grow() {
      tree = train.length ? build(train, 0) : null; cv.draw(); if (!tree) return stats({ Points: 0, Tip: "Tap the picture to add points" });
      const acc = (pts) => (pts.length ? Math.round((100 * pts.filter((p) => predict(tree, p[0], p[1]) === p[2]).length) / pts.length) + "%" : "none held back");
      const [leaves, d] = count(tree);
      stats({ "First question": tree.k == null ? "none yet" : `Is ${tree.k ? "y" : "x"} < ${tree.t.toFixed(2)}?`, "Depth used": d, Leaves: leaves, "Right on training dots": acc(train), "Right on held-back dots": acc(test) });
    }
    make();
  };

  /* ---------- Earthquake locator ---------- */
  tools["earthquake"] = (ui) => {
    const VP = 6, VS = 3.5, SIZE = 600, ST = [[110, 480, "Alpha"], [470, 430, "Bravo"], [300, 110, "Charlie"]];
    const circles = ui.check("Draw each station's distance circle", false, () => { report(); cv.draw(); });
    const row = ui.row(); ui.button("New earthquake", () => quake(), { in: row, primary: true }); ui.button("Reveal the epicentre", () => { shown = true; report(); cv.draw(); }, { in: row });
    const stats = ui.stats(); let E = null, guess = null, shown = false, seed = 11;
    const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    const cv = ui.canvas("Top: the map, 600 km across, with three stations. Tap to place your guess. Below: each station's record. P waves arrive first and small; S waves later and bigger.", 1.8, (g, w, h, C) => {
      if (!E) return; const mh = w, k = w / SIZE, px = (p) => [p[0] * k, mh - p[1] * k];
      g.strokeStyle = C.line; for (let i = 0; i <= 6; i++) { g.beginPath(); g.moveTo(i * 100 * k, 0); g.lineTo(i * 100 * k, mh); g.moveTo(0, mh - i * 100 * k); g.lineTo(w, mh - i * 100 * k); g.stroke(); }
      ST.forEach((s, i) => { const [x, y] = px(s); if (circles.v) { g.strokeStyle = C.c[i + 1]; g.lineWidth = 1.6; g.setLineDash([6, 4]); g.beginPath(); g.arc(x, y, dist(s, E) * k, 0, 7); g.stroke(); g.setLineDash([]); }
        g.fillStyle = C.c[i + 1]; g.beginPath(); g.moveTo(x, y - 9); g.lineTo(x + 8, y + 6); g.lineTo(x - 8, y + 6); g.fill(); g.fillStyle = C.ink; g.fillText(s[2], x + 10, y + 4); });
      if (guess) { const [x, y] = px(guess); g.strokeStyle = C.ink; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x - 8, y - 8); g.lineTo(x + 8, y + 8); g.moveTo(x + 8, y - 8); g.lineTo(x - 8, y + 8); g.stroke(); }
      if (shown) { const [x, y] = px(E); g.fillStyle = "#e03131"; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); g.strokeStyle = "#e03131"; for (const r of [14, 22]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); } }
      const top = mh + 10, each = (h - top - 22) / 3, tmax = 140, T = (t) => 60 + (t / tmax) * (w - 72);
      g.fillStyle = C.mut; for (let t = 0; t <= tmax; t += 20) g.fillText(t + " s", T(t) - 8, h - 6);
      ST.forEach((s, i) => { const d = dist(s, E), tp = d / VP, ts = d / VS, y0 = top + each * (i + 0.5), r = rng(seed * 31 + i);
        g.fillStyle = C.c[i + 1]; g.fillText(s[2], 4, y0 + 4); g.strokeStyle = C.ink; g.lineWidth = 1; g.beginPath();
        for (let t = 0; t <= tmax; t += 0.25) { let a = 0.6 * r.n(); if (t > tp) a += 5 * Math.exp(-(t - tp) / 6) * Math.sin(t * 9) * (1 + 0.3 * r.n()); if (t > ts) a += 13 * Math.exp(-(t - ts) / 9) * Math.sin(t * 4.3) * (1 + 0.3 * r.n()); const Y = y0 - clamp(a, -each / 2.2, each / 2.2); t ? g.lineTo(T(t), Y) : g.moveTo(T(t), Y); } g.stroke();
        g.strokeStyle = C.c[0]; g.setLineDash([3, 3]); for (const t of [tp, ts]) { g.beginPath(); g.moveTo(T(t), y0 - each / 2.3); g.lineTo(T(t), y0 + each / 2.3); g.stroke(); } g.setLineDash([]);
        g.fillStyle = C.mut; g.fillText(`S−P ${(ts - tp).toFixed(1)} s`, 4, y0 + 18); });
    });
    cv.drag((x, y, phase) => { if (phase !== "down" || y > cv.w) return; guess = [(x / cv.w) * SIZE, ((cv.w - y) / cv.w) * SIZE]; report(); cv.draw(); });
    function report() { const o = {}; ST.forEach((s) => (o[`${s[2]}: S − P gap`] = `${(dist(s, E) / VS - dist(s, E) / VP).toFixed(1)} s` + (shown || circles.v ? ` → ${Math.round(dist(s, E))} km` : "")));
      if (guess) o["Your guess is off by"] = shown ? Math.round(dist(guess, E)) + " km" : "press Reveal to see"; stats(o); }
    function quake() { const r = rng(seed++ * 97); E = [60 + r() * 480, 60 + r() * 480]; guess = null; shown = false; report(); cv.draw(); }
    quake();
  };

  /* ---------- Protein folding toy ---------- */
  tools["protein-fold"] = (ui) => {
    const SEQS = [["HPHPPHHPHPPHPHHPPHPH", "20 beads (best known: 9 contacts)", 9], ["HHPPHPPHPPHPPHPPHPPHPPHH", "24 beads (best known: 9 contacts)", 9], ["PPHPPHHPPPPHHPPPPHHPPPPHH", "25 beads (best known: 8 contacts)", 8], ["HHHPPHPHPHPPHPHPHPPH", "20 beads, greasy start"]];
    const pick = ui.select("Chain", SEQS.map((s, i) => [String(i), s[1]]), "0", () => reset());
    const T0 = ui.slider("Starting temperature", 0.3, 3, 0.1, 1.6), speed = ui.slider("Steps a frame", 50, 5000, 50, 800);
    const stats = ui.stats(); let seq = "", dirs = [], cur = [], best = [], bestE = 0, curE = 0, steps = 0, temp = 1, seed = 5, r = rng(5), pb = null;
    const D = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    const place = (ds) => { const p = [[0, 0]], seen = new Set(["0,0"]); let x = 0, y = 0, h = 0; for (const t of ds) { h = (h + t + 4) % 4; x += D[h][0]; y += D[h][1]; const k = x + "," + y; if (seen.has(k)) return null; seen.add(k); p.push([x, y]); } return p; };
    const energy = (p) => { const at = new Map(p.map((q, i) => [q[0] + "," + q[1], i])); let e = 0; p.forEach((q, i) => { if (seq[i] !== "H") return; for (const [dx, dy] of D) { const j = at.get(q[0] + dx + "," + (q[1] + dy)); if (j != null && j > i + 1 && seq[j] === "H") e--; } }); return e; };
    function reset() { seq = SEQS[+pick.v][0]; dirs = Array(seq.length - 1).fill(0); cur = place(dirs); curE = bestE = energy(cur); best = cur; steps = 0; temp = T0.v; r = rng(seed++); seen = []; lp.stop(); pb && pb.sync(); report(); cv.draw(); fv && fv.draw(); }
    const cv = ui.canvas("The best fold found so far on a square grid. Dark beads are H (they avoid water), light beads are P. Each dashed red link is an H–H contact, worth one point.", 0.8, (g, w, h, C) => {
      const p = best; if (!p.length) return; const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]), minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
      const s = Math.min((w - 40) / (maxx - minx + 1), (h - 40) / (maxy - miny + 1), 46), X = (q) => w / 2 + (q[0] - (minx + maxx) / 2) * s, Y = (q) => h / 2 - (q[1] - (miny + maxy) / 2) * s;
      const at = new Map(p.map((q, i) => [q[0] + "," + q[1], i])); g.strokeStyle = "#e03131"; g.setLineDash([4, 4]); g.lineWidth = 2;
      p.forEach((q, i) => { if (seq[i] !== "H") return; for (const [dx, dy] of D) { const j = at.get(q[0] + dx + "," + (q[1] + dy)); if (j != null && j > i + 1 && seq[j] === "H") { g.beginPath(); g.moveTo(X(q), Y(q)); g.lineTo(X(p[j]), Y(p[j])); g.stroke(); } } });
      g.setLineDash([]); g.strokeStyle = C.mut; g.lineWidth = 3; g.beginPath(); p.forEach((q, i) => (i ? g.lineTo(X(q), Y(q)) : g.moveTo(X(q), Y(q)))); g.stroke();
      p.forEach((q, i) => { g.beginPath(); g.arc(X(q), Y(q), s * 0.3, 0, 7); g.fillStyle = seq[i] === "H" ? C.ink : C.bg; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 1.5; g.stroke(); });
    });
    // The funnel: every fold the search keeps, plotted as energy against how many of the best fold's contacts it already has.
    let seen = [];
    const contacts = (p) => { const at = new Map(p.map((q, i) => [q[0] + "," + q[1], i])), out = new Set(); p.forEach((q, i) => { if (seq[i] !== "H") return; for (const [dx, dy] of D) { const j = at.get(q[0] + dx + "," + (q[1] + dy)); if (j != null && j > i + 1 && seq[j] === "H") out.add(i + "-" + j); } }); return out; };
    const fv = ui.canvas("The folding funnel: each dot is a fold the search kept, with its energy (down is better) against the share of the best fold's contacts it has. A funnel shape means the search is steered towards the best fold rather than finding it by luck.", 0.55, (g, w, h, C) => {
      const bc = contacts(best), lo = Math.min(-1, bestE), ax = axes(g, w, h, C, { x: [0, 1], y: [lo, 0], fx: (v) => Math.round(v * 100) + "%" });
      if (!bc.size) { g.fillStyle = C.mut; g.fillText("Press Fold to fill this chart", 60, h / 2); return; }
      g.fillStyle = C.c[0]; g.globalAlpha = 0.35; for (const f of seen) { let k = 0; for (const c of f.c) if (bc.has(c)) k++; g.fillRect(ax.X(k / bc.size) - 2, ax.Y(f.e) - 2, 4, 4); } g.globalAlpha = 1;
    });
    // Simulated annealing over the chain's turns: change one turn (or two, for a crankshaft), keep the move if the chain still doesn't cross itself and the energy test passes.
    const lp = ui.loop(() => {
      for (let k = 0; k < speed.v; k++) {
        const nd = [...dirs], i = Math.floor(r() * nd.length); nd[i] = [-1, 0, 1][Math.floor(r() * 3)]; if (r() < 0.3 && i + 1 < nd.length) nd[i + 1] = [-1, 0, 1][Math.floor(r() * 3)];
        const p = place(nd); if (!p) continue; const e = energy(p);
        if (e <= curE || r() < Math.exp((curE - e) / temp)) { dirs = nd; cur = p; curE = e; if (e < bestE) { bestE = e; best = p; } if (r() < 0.02 && seen.length < 4000) seen.push({ e, c: contacts(p) }); }
        steps++; temp = Math.max(0.12, temp * 0.99995);
      }
      report(); cv.draw(); fv.draw();
    });
    function report() { const S = SEQS[+pick.v]; stats({ "Contacts in the best fold": -bestE, ...(S[2] ? { "Best known for this chain": S[2] } : {}), "Contacts now": -curE, Temperature: temp.toFixed(2), "Moves tried": steps.toLocaleString(), "Possible shapes to check one by one": "about 3^" + (seq.length - 2) + " ≈ " + (3 ** (seq.length - 2)).toExponential(1) }); }
    pb = ui.play(lp, "Fold", "Pause"); ui.button("Start over", () => reset()); reset();
  };

  /* ---------- Epidemic model ---------- */
  tools["epidemic"] = (ui) => {
    const R0 = ui.slider("R₀: people one case infects in a fully susceptible group", 0.5, 8, 0.1, 2.5, () => sim());
    const days = ui.slider("Days a person stays infectious", 2, 20, 1, 7, () => sim());
    const vax = ui.slider("Share immune at the start (vaccinated)", 0, 0.95, 0.01, 0, () => sim(), { fmt: (v) => Math.round(v * 100) + "%" });
    const cut = ui.slider("Contacts cut by distancing", 0, 0.8, 0.05, 0, () => sim(), { fmt: (v) => Math.round(v * 100) + "%" });
    const from = ui.slider("Distancing starts on day", 0, 200, 5, 30, () => sim());
    const stats = ui.stats(); let out = null;
    const cv = ui.canvas("Share of the population that is susceptible (blue), infected now (orange) and recovered or immune (green), day by day.", 0.6, (g, w, h, C) => {
      if (!out) return; const ax = axes(g, w, h, C, { x: [0, 365], y: [0, 1], fy: (v) => Math.round(v * 100) + "%" });
      if (cut.v > 0) { g.fillStyle = C.line; g.fillRect(ax.X(from.v), 12, ax.X(365) - ax.X(from.v), h - 40); }
      const hi = 1 - 1 / Math.max(1, R0.v); if (R0.v > 1) { g.strokeStyle = C.mut; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(ax.X(0), ax.Y(hi)); g.lineTo(ax.X(365), ax.Y(hi)); g.stroke(); g.setLineDash([]); g.fillStyle = C.mut; g.fillText("herd immunity line", ax.X(250), ax.Y(hi) - 5); }
      line(g, out.S.map((v, i) => [ax.X(i), ax.Y(v)]), C.c[0], 2); line(g, out.I.map((v, i) => [ax.X(i), ax.Y(v)]), C.c[1], 2.4); line(g, out.R.map((v, i) => [ax.X(i), ax.Y(v)]), C.c[2], 2);
    });
    function sim() {
      // The SIR model: dS = −βSI, dI = βSI − γI, dR = γI, with γ = 1 / days and β = R₀γ. Small steps of a tenth of a day.
      const gam = 1 / days.v, dt = 0.1; let S = 1 - vax.v - 1e-4, I = 1e-4, R = vax.v, peak = 0, pday = 0; const o = { S: [S], I: [I], R: [R] };
      for (let d = 1; d <= 365; d++) { for (let k = 0; k < 10; k++) { const b = R0.v * gam * (d >= from.v ? 1 - cut.v : 1), inf = b * S * I * dt, rec = gam * I * dt; S -= inf; I += inf - rec; R += rec; } o.S.push(S); o.I.push(I); o.R.push(R); if (I > peak) { peak = I; pday = d; } }
      out = o; const ever = 1 - S - vax.v, hit = R0.v > 1 ? 1 - 1 / R0.v : 0;
      stats({ "Most infected at once": (peak * 100).toFixed(1) + "% on day " + pday, "Ever infected in a year": Math.max(0, ever * 100).toFixed(1) + "%", "Herd immunity share, 1 − 1/R₀": Math.round(hit * 100) + "%", "Effective R at the start": (R0.v * (1 - vax.v)).toFixed(2) });
      cv.draw();
    }
    sim();
  };
  /* ---------- Matter and antimatter ---------- */
  tools["antimatter"] = (ui) => {
    const eps = ui.slider("Extra matter made per billion pairs", 0, 2000, 1, 1, () => reset(), { fmt: (v) => v + " per billion" });
    const N = ui.slider("Pairs made (billions)", 1, 1000, 1, 10, () => reset());
    const stats = ui.stats(); let pts = [], t = 0, m = 0, a = 0, M0 = 0, A0 = 0, seed = 3;
    // The toy: N billion pairs are made, with a tiny surplus of matter. Matter and antimatter meet and annihilate until one side runs out. We draw a sample of 600 dots; the counts are exact.
    const cv = ui.canvas("Blue dots are matter, orange are antimatter. When they meet, both vanish in a flash of light. What is left at the end is the universe we live in.", 0.6, (g, w, h, C) => {
      for (const p of pts) { if (!p.alive) continue; g.fillStyle = p.anti ? "#f08c2e" : C.c[0]; g.beginPath(); g.arc(p.x * w, p.y * h, 3.2, 0, 7); g.fill(); }
      g.fillStyle = C.mut; g.fillText(`time step ${t}`, 10, h - 10);
    });
    function reset() {
      const r = rng(seed++); const pairs = N.v * 1e9; M0 = pairs + N.v * eps.v; A0 = pairs; m = M0; a = A0; t = 0;
      pts = []; for (let i = 0; i < 600; i++) pts.push({ x: r(), y: r(), vx: (r() - 0.5) * 0.01, vy: (r() - 0.5) * 0.01, anti: i % 2 === 1, alive: true });
      lp.stop(); pb && pb.sync(); report(); cv.draw();
    }
    const lp = ui.loop(() => {
      t++; const frac = Math.exp(-t / 40); a = Math.round(A0 * frac); m = M0 - (A0 - a);
      const aliveAnti = pts.filter((p) => p.alive && p.anti).length, want = Math.round(300 * frac);
      for (const p of pts) { if (!p.alive) continue; p.x = (p.x + p.vx + 1) % 1; p.y = (p.y + p.vy + 1) % 1; }
      let kill = aliveAnti - want; for (const p of pts) { if (kill <= 0) break; if (p.alive && p.anti) { const q = pts.find((o) => o.alive && !o.anti); if (q) { p.alive = false; q.alive = false; kill--; } } }
      if (a < 1) { a = 0; m = M0 - A0; pts.forEach((p) => (p.alive = false)); lp.stop(); pb && pb.sync(); }
      report(); cv.draw();
    });
    function report() { const left = M0 - A0, share = left / M0;
      stats({ "Matter left now": m.toLocaleString(), "Antimatter left now": a.toLocaleString(), "Matter surviving at the end": left.toLocaleString() + (left ? ` (${(share * 100).toPrecision(2)}% of what was made)` : ", nothing: an empty universe"), "Our universe": "about 1 survivor per billion pairs" }); }
    let pb = null; pb = ui.play(lp, "Let them meet", "Pause"); reset();
  };
  /* ---------- Galaxy rotation and dark matter ---------- */
  tools["galaxy-rotation"] = (ui) => {
    // Units: kiloparsecs, km/s and solar masses. G in those units:
    const G = 4.30091e-6, Rd = 3, Lum = 3e10, BUL = 5e9, A_B = 0.6;
    // Modified Bessel functions, polynomial fits from Abramowitz and Stegun (9.8.1 to 9.8.8).
    const I0 = (x) => { const t = x / 3.75; if (x < 3.75) { const y = t * t; return 1 + y * (3.5156229 + y * (3.0899424 + y * (1.2067492 + y * (0.2659732 + y * (0.0360768 + y * 0.0045813))))); } const y = 1 / t; return (Math.exp(x) / Math.sqrt(x)) * (0.39894228 + y * (0.01328592 + y * (0.00225319 + y * (-0.00157565 + y * (0.00916281 + y * (-0.02057706 + y * (0.02635537 + y * (-0.01647633 + y * 0.00392377)))))))); };
    const I1 = (x) => { const t = x / 3.75; if (x < 3.75) { const y = t * t; return x * (0.5 + y * (0.87890594 + y * (0.51498869 + y * (0.15084934 + y * (0.02658733 + y * (0.00301532 + y * 0.00032411)))))); } const y = 1 / t; return (Math.exp(x) / Math.sqrt(x)) * (0.39894228 + y * (-0.03988024 + y * (-0.00362018 + y * (0.00163801 + y * (-0.01031555 + y * (0.02282967 + y * (-0.02895312 + y * (0.01787654 - y * 0.00420059)))))))); };
    const K0 = (x) => { if (x <= 2) { const y = (x * x) / 4; return -Math.log(x / 2) * I0(x) + (-0.57721566 + y * (0.4227842 + y * (0.23069756 + y * (0.0348859 + y * (0.00262698 + y * (0.0001075 + y * 0.0000074)))))); } const y = 2 / x; return (Math.exp(-x) / Math.sqrt(x)) * (1.25331414 + y * (-0.07832358 + y * (0.02189568 + y * (-0.01062446 + y * (0.00587872 + y * (-0.0025154 + y * 0.00053208)))))); };
    const K1 = (x) => { if (x <= 2) { const y = (x * x) / 4; return Math.log(x / 2) * I1(x) + (1 / x) * (1 + y * (0.15443144 + y * (-0.67278579 + y * (-0.18156897 + y * (-0.01919402 + y * (-0.00110404 - y * 0.00004686)))))); } const y = 2 / x; return (Math.exp(-x) / Math.sqrt(x)) * (1.25331414 + y * (0.23498619 + y * (-0.0365562 + y * (0.01504268 + y * (-0.00780353 + y * (0.00325614 - y * 0.00068245)))))); };
    // Circular speed squared from each part: a thin exponential disc of stars (Freeman 1970), a small central bulge, and a dark halo with a soft core.
    const vDisk2 = (r, ml) => { const M = ml * Lum, S0 = M / (2 * Math.PI * Rd * Rd), y = r / (2 * Rd); return 4 * Math.PI * G * S0 * Rd * y * y * (I0(y) * K0(y) - I1(y) * K1(y)); };
    const vBul2 = (r) => (G * BUL * r) / ((r + A_B) * (r + A_B));
    const vHalo2 = (r, rho, rc) => 4 * Math.PI * G * rho * rc * rc * (1 - (rc / r) * Math.atan(r / rc));
    // MOND (Milgrom 1983) with the "simple" interpolation: below a0 = 1.2e-10 m/s², about 3,700 (km/s)² per kpc, gravity falls off more slowly.
    const mondV2 = (r, v2N) => { const gN = v2N / r, a0 = 3703; return r * (gN / 2 + Math.sqrt((gN * gN) / 4 + gN * a0)); };
    const ml = ui.slider("Stars' mass for each unit of light (mass-to-light ratio)", 0.1, 2, 0.05, 0.5, () => draw());
    const halo = ui.check("Add a dark matter halo", false, () => draw());
    const rho = ui.slider("Halo's central density (million suns per cubic kiloparsec)", 1, 60, 1, 15, () => draw()), rc = ui.slider("Halo's core radius (kiloparsecs)", 0.5, 15, 0.5, 4, () => draw());
    const mond = ui.check("Try MOND instead: change gravity's law, no dark matter", false, () => draw());
    const stats = ui.stats();
    // The data: a simulated galaxy, built from a known disc and halo with 5 km/s of noise, so you can check your fit against the truth.
    const R = rng(12), data = []; for (let r = 1.5; r <= 30; r += 1.5) { const v = Math.sqrt(vDisk2(r, 0.5) + vBul2(r) + vHalo2(r, 1.5e7, 4)); data.push([r, v + 5 * R.n()]); }
    const model = (r) => { const vis = vDisk2(r, ml.v) + vBul2(r); if (mond.v) return Math.sqrt(mondV2(r, vis)); return Math.sqrt(vis + (halo.v ? vHalo2(r, rho.v * 1e6, rc.v) : 0)); };
    const cv = ui.canvas("Speed of stars and gas around the galaxy's centre against distance. Dots are the simulated measurements; the thick line is your model; thin lines show the stars, the bulge and the halo separately.", 0.62, (g, w, h, C) => {
      const ax = axes(g, w, h, C, { x: [0, 32], y: [0, 260], fx: (v) => v + " kpc" });
      const rs = []; for (let r = 0.3; r <= 32; r += 0.3) rs.push(r);
      line(g, rs.map((r) => [ax.X(r), ax.Y(Math.sqrt(vDisk2(r, ml.v)))]), C.c[3], 1.4, [5, 4]);
      line(g, rs.map((r) => [ax.X(r), ax.Y(Math.sqrt(vBul2(r)))]), C.c[4], 1.4, [2, 3]);
      if (halo.v && !mond.v) line(g, rs.map((r) => [ax.X(r), ax.Y(Math.sqrt(vHalo2(r, rho.v * 1e6, rc.v)))]), C.c[2], 1.4, [8, 4]);
      line(g, rs.map((r) => [ax.X(r), ax.Y(model(r))]), C.c[0], 2.6);
      g.fillStyle = C.c[1]; for (const [r, v] of data) { g.beginPath(); g.arc(ax.X(r), ax.Y(v), 3.5, 0, 7); g.fill(); g.strokeStyle = C.c[1]; g.beginPath(); g.moveTo(ax.X(r), ax.Y(v - 5)); g.lineTo(ax.X(r), ax.Y(v + 5)); g.stroke(); }
      g.fillStyle = C.mut; g.fillText("speed (km/s)", 50, 20);
    });
    function draw() {
      const chi = data.reduce((a, [r, v]) => a + ((v - model(r)) / 5) ** 2, 0) / data.length, r30 = 30;
      const vis30 = vDisk2(r30, ml.v) + vBul2(r30), tot30 = data[data.length - 1][1] ** 2;
      stats({ "Fit (1 is as good as the noise allows)": chi.toFixed(1), "Visible matter alone at 30 kpc": Math.round(Math.sqrt(vis30)) + " km/s", "Measured at 30 kpc": Math.round(Math.sqrt(tot30)) + " km/s", "Share of mass inside 30 kpc that is unseen": Math.max(0, Math.round(100 * (1 - vis30 / tot30))) + "%" });
      cv.draw();
    }
    draw();
  };
})();
