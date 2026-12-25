// Interactive simulators for the lessons (src/data/lessons). Each is a <div class="lw" data-widget="name" data-opts="{json}">.
(() => {
  const h = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === "on") for (const [ev, f] of Object.entries(v)) e.addEventListener(ev, f); else if (k === "class") e.className = v; else if (k in e && typeof v !== "string") e[k] = v; else e.setAttribute(k, v); } for (const k of kids.flat()) e.append(k?.nodeType ? k : document.createTextNode(k ?? "")); return e; };
  const NS = "http://www.w3.org/2000/svg";
  const s = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };
  const W = {};

  // ---------- Turing machine ----------
  // opts: { machines: { name: { blank, start, accept, reject, rules: "state,read -> write,move,next; ..." , input } } }
  W.turing = (el, o) => {
    const ms = o.machines; let m, tape, head, state, steps, timer;
    const parse = (r) => Object.fromEntries(r.split(";").map((x) => x.trim()).filter(Boolean).map((x) => { const [l, rr] = x.split("->").map((y) => y.trim()); const [st, rd] = l.split(","); const [wr, mv, nx] = rr.split(","); return [`${st.trim()},${rd.trim()}`, [wr.trim(), mv.trim(), nx.trim()]]; }));
    const pick = h("select", { "aria-label": "Machine", on: { change: () => load(pick.value) } }, Object.keys(ms).map((k) => h("option", { value: k }, k)));
    const inp = h("input", { "aria-label": "Input on the tape", size: 14 });
    const tapeEl = h("div", { class: "lw-tape", "aria-live": "off", tabindex: "0", role: "region", "aria-label": "Tape" }), info = h("p", { class: "lw-out", role: "status" }), rulesEl = h("p", { class: "lw-out" });
    const stepB = h("button", { type: "button", on: { click: () => step() } }, "Step"), runB = h("button", { type: "button", class: "pri", on: { click: () => run() } }, "Run"), resetB = h("button", { type: "button", on: { click: () => reset() } }, "Reset");
    function load(k) { m = { ...ms[k], R: parse(ms[k].rules) }; inp.value = m.input || ""; rulesEl.textContent = "Rules (state, read → write, move, next state):\n" + ms[k].rules.split(";").map((x) => "  " + x.trim()).filter((x) => x.trim()).join("\n"); reset(); }
    function reset() { clearInterval(timer); runB.textContent = "Run"; tape = {}; [...inp.value].forEach((c, i) => (tape[i] = c)); head = 0; state = m.start; steps = 0; draw(); }
    const read = (i) => tape[i] ?? m.blank;
    function done() { return state === m.accept || state === m.reject || steps > 500; }
    function step() {
      if (done()) return; const r = m.R[`${state},${read(head)}`];
      if (!r) { state = m.reject; draw(); return; }
      tape[head] = r[0]; head += r[1] === "R" ? 1 : r[1] === "L" ? -1 : 0; state = r[2]; steps++; draw();
    }
    function run() { if (timer) { clearInterval(timer); timer = 0; runB.textContent = "Run"; return; } runB.textContent = "Pause"; timer = setInterval(() => { step(); if (done()) { clearInterval(timer); timer = 0; runB.textContent = "Run"; } }, 350); }
    function draw() {
      const ks = Object.keys(tape).map(Number); const lo = Math.min(head, ...ks, 0) - 2, hi = Math.max(head, ...ks, 0) + 3;
      tapeEl.replaceChildren(...Array.from({ length: hi - lo + 1 }, (_, j) => h("span", { class: "lw-cell" + (lo + j === head ? " hd" : "") }, read(lo + j) === m.blank ? "␣" : read(lo + j))));
      const verdict = state === m.accept ? h("span", { class: "lw-ok" }, " Accepted") : state === m.reject ? h("span", { class: "lw-bad" }, " Rejected (no rule, or reject state)") : steps > 500 ? h("span", { class: "lw-bad" }, " Stopped after 500 steps: it may never halt") : "";
      info.replaceChildren(`State: ${state} · steps: ${steps} · head at cell ${head}`, verdict);
    }
    el.append(h("p", { class: "lw-h" }, "Turing machine simulator"), h("div", { class: "lw-row" }, pick, inp, h("button", { type: "button", on: { click: reset } }, "Load input")), tapeEl, h("div", { class: "lw-row" }, stepB, runB, resetB), info, rulesEl);
    load(Object.keys(ms)[0]);
  };

  // ---------- DFA ----------
  // opts: { states:[...], start, accept:[...], alphabet:[...], delta:{ "q0,a":"q1", ...}, pos:{q0:[x,y]}, examples:[...] , title }
  W.dfa = (el, o) => {
    const svg = s("svg", { viewBox: "0 0 520 230", role: "img", "aria-label": o.title || "A finite automaton" });
    const P = o.pos, nodes = {};
    const defs = s("defs"); const mk = s("marker", { id: "ar" + o.title?.length, viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" }); mk.append(s("path", { d: "M0 0L10 5L0 10z", fill: "#55608f" })); defs.append(mk); svg.append(defs);
    const arrowId = "url(#ar" + o.title?.length + ")";
    const groups = {}; for (const [k, v] of Object.entries(o.delta)) { const [a, c] = k.split(","); const key = a + ">" + v; (groups[key] ||= []).push(c); }
    for (const [key, cs] of Object.entries(groups)) {
      const [a, b] = key.split(">"); const [x1, y1] = P[a], [x2, y2] = P[b];
      if (a === b) { svg.append(s("path", { d: `M${x1 - 12} ${y1 - 24} C ${x1 - 30} ${y1 - 70}, ${x1 + 30} ${y1 - 70}, ${x1 + 12} ${y1 - 24}`, fill: "none", stroke: "#55608f", "stroke-width": "1.8", "marker-end": arrowId })); svg.append(s("text", { x: x1, y: y1 - 62, "text-anchor": "middle", "font-size": "15", fill: "#1b2160" }, cs.join(", "))); continue; }
      const back = groups[b + ">" + a] ? 1 : 0; const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L; const off = back ? 16 : 0;
      const sx = x1 + ux * 26 - uy * off * 0.5, sy = y1 + uy * 26 + ux * off * 0.5, ex = x2 - ux * 28 - uy * off * 0.5, ey = y2 - uy * 28 + ux * off * 0.5, mx = (sx + ex) / 2 - uy * off * 1.6, my = (sy + ey) / 2 + ux * off * 1.6;
      svg.append(s("path", { d: `M${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`, fill: "none", stroke: "#55608f", "stroke-width": "1.8", "marker-end": arrowId }));
      svg.append(s("text", { x: mx - uy * 12, y: my + ux * 12 + 5, "text-anchor": "middle", "font-size": "15", fill: "#1b2160" }, cs.join(", ")));
    }
    const [sx0, sy0] = P[o.start]; svg.append(s("path", { d: `M${sx0 - 70} ${sy0} L${sx0 - 28} ${sy0}`, stroke: "#55608f", "stroke-width": "1.8", "marker-end": arrowId })); svg.append(s("text", { x: sx0 - 74, y: sy0 - 8, "font-size": "13", fill: "#55608f" }, "start"));
    for (const q of o.states) { const [x, y] = P[q]; const g = s("g"); const c = s("circle", { cx: x, cy: y, r: 24, fill: "#fff", stroke: "#2a3bd1", "stroke-width": "2.2" }); g.append(c); if (o.accept.includes(q)) g.append(s("circle", { cx: x, cy: y, r: 19, fill: "none", stroke: "#2a3bd1", "stroke-width": "1.6" })); g.append(s("text", { x, y: y + 5, "text-anchor": "middle", "font-size": "15", "font-weight": "700", fill: "#1b2160" }, q)); svg.append(g); nodes[q] = c; }
    const inp = h("input", { "aria-label": "Input string", size: 16, value: o.examples?.[0] ?? "" }), out = h("p", { class: "lw-out", role: "status" });
    let timer;
    const light = (q) => { for (const [k, c] of Object.entries(nodes)) c.setAttribute("fill", k === q ? "#ffd7cc" : "#fff"); };
    function run() {
      clearInterval(timer); const w = inp.value.trim(); let q = o.start, i = 0; const trace = [q]; light(q); out.textContent = `Start in ${q}`;
      if (w && [...w].some((c) => !o.alphabet.includes(c))) { out.textContent = `Only the symbols ${o.alphabet.join(", ")} are allowed.`; return; }
      timer = setInterval(() => {
        if (i >= w.length) { clearInterval(timer); const ok = o.accept.includes(q); out.replaceChildren(trace.join(" → ") + "  ", h("span", { class: ok ? "lw-ok" : "lw-bad" }, ok ? `Accepted: ended in ${q}, an accepting state` : `Rejected: ended in ${q}`)); return; }
        q = o.delta[`${q},${w[i]}`]; trace.push(`(${w[i]}) ${q}`); i++; light(q); out.textContent = trace.join(" → ");
      }, 500);
    }
    el.append(h("p", { class: "lw-h" }, o.title || "Finite automaton"), svg, h("div", { class: "lw-row" }, inp, h("button", { type: "button", class: "pri", on: { click: run } }, "Run"), ...(o.examples || []).map((x) => h("button", { type: "button", on: { click: () => { inp.value = x; run(); } } }, x || "ε (empty)"))), out);
  };

  // ---------- Subnet calculator ----------
  W.subnet = (el, o) => {
    const ip = h("input", { "aria-label": "IP address", value: o.ip || "192.168.10.77", size: 16 }), pre = h("input", { type: "range", min: 8, max: 30, value: o.prefix || 26, "aria-label": "Prefix length" }), pv = h("b", {}), out = h("div", { class: "lw-out", role: "status" });
    const toN = (a) => a.split(".").reduce((x, y) => x * 256 + (+y), 0), toA = (n) => [24, 16, 8, 0].map((b) => (n >>> b) & 255).join("."), bits = (n) => n.toString(2).padStart(32, "0").replace(/(.{8})(?!$)/g, "$1.");
    function calc() {
      const p = +pre.value; pv.textContent = "/" + p; const parts = ip.value.trim().split(".");
      if (parts.length !== 4 || parts.some((x) => !/^\d+$/.test(x) || +x > 255)) { out.textContent = "Type an IPv4 address, four numbers from 0 to 255 separated by dots."; return; }
      const a = toN(ip.value.trim()) >>> 0, mask = p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0, net = (a & mask) >>> 0, bc = (net | (~mask >>> 0)) >>> 0, hosts = Math.max(0, 2 ** (32 - p) - 2);
      out.textContent = `Address     ${toA(a).padEnd(16)} ${bits(a)}\nMask        ${toA(mask).padEnd(16)} ${bits(mask)}\nNetwork     ${toA(net).padEnd(16)} ${bits(net)}\nBroadcast   ${toA(bc).padEnd(16)} ${bits(bc)}\n\nThe first ${p} bits name the network; the last ${32 - p} bits name the host.\nUsable hosts: 2^${32 - p} − 2 = ${hosts.toLocaleString("en-IN")}   (from ${toA(net + 1)} to ${toA(bc - 1)})`;
    }
    ip.addEventListener("input", calc); pre.addEventListener("input", calc);
    el.append(h("p", { class: "lw-h" }, "Subnet calculator"), h("div", { class: "lw-row" }, h("label", {}, "Address ", ip), h("label", {}, "Prefix ", pre, " ", pv)), out); calc();
  };

  // ---------- Pipeline ----------
  // A 5-stage pipeline. Instructions "op dest, src1, src2". Shows stalls with or without forwarding.
  W.pipeline = (el, o) => {
    const progs = o.programs; const sel = h("select", { "aria-label": "Program" }, Object.keys(progs).map((k) => h("option", { value: k }, k)));
    const fw = h("input", { type: "checkbox", checked: true }), wrap = h("div", { style: "overflow-x:auto" }), out = h("p", { class: "lw-out", role: "status" });
    const ST = ["IF", "ID", "EX", "MEM", "WB"];
    function sim() {
      const prog = progs[sel.value].map((l) => { const m = l.match(/^(\w+)\s+(\w+)\s*,\s*(?:-?\d+\((\w+)\)|(\w+))\s*(?:,\s*(\w+))?/); const op = m[1].toLowerCase(), base = m[3], s1 = m[4], s2 = m[5];
        return op === "sw" ? { text: l, op, d: null, s: [m[2], base].filter(Boolean) } : { text: l, op, d: m[2], s: [base, s1, s2].filter(Boolean) }; });
      // Textbook rules. Register file: written in the first half of WB, read in the second half of ID.
      // No forwarding: a consumer's ID can be no earlier than its producer's WB.
      // Forwarding: ALU results reach the next EX with no stall; a load's value is ready after MEM, so the consumer's ID waits until the load's MEM (one bubble).
      const rows = [];
      prog.forEach((ins, i) => {
        const p0 = rows[i - 1]; const IF = p0 ? p0.IF + 1 : 1; let ID = Math.max(IF + 1, p0 ? p0.ID + 1 : 0);
        for (const r of ins.s) for (let j = i - 1; j >= 0; j--) { const p = rows[j]; if (p.ins.d !== r) continue; ID = Math.max(ID, fw.checked ? (p.ins.op === "lw" ? p.MEM : 0) : p.WB); break; }
        rows.push({ ins, IF, ID, EX: ID + 1, MEM: ID + 2, WB: ID + 3 });
      });
      const last = rows[rows.length - 1].WB; const t = h("table", {}, h("tr", {}, h("th", {}, "Instruction"), ...Array.from({ length: last }, (_, c) => h("th", {}, String(c + 1)))));
      let stalls = 0;
      for (const r of rows) { const cells = Array(last).fill(""); cells[r.IF - 1] = "IF"; for (let c = r.IF; c < r.ID - 1; c++) cells[c] = "stall"; cells[r.ID - 1] = "ID"; for (let c = r.ID; c < r.EX - 1; c++) { cells[c] = "stall"; } cells[r.EX - 1] = "EX"; cells[r.MEM - 1] = "MEM"; cells[r.WB - 1] = "WB";
        t.append(h("tr", {}, h("th", { style: "text-align:left;font-family:ui-monospace,monospace" }, r.ins.text), ...cells.map((x) => h("td", { class: x === "stall" ? "stall" : "" }, x === "stall" ? "·" : x)))); }
      stalls = last - (prog.length + 4); t.setAttribute("tabindex", "0"); wrap.replaceChildren(t); out.textContent = `${prog.length} instructions finish in ${last} cycles: ${stalls} stall cycle${stalls === 1 ? "" : "s"} more than the ideal ${prog.length + 4}.`;
    }
    sel.addEventListener("change", sim); fw.addEventListener("change", sim);
    el.append(h("p", { class: "lw-h" }, "Five-stage pipeline"), h("div", { class: "lw-row" }, sel, h("label", {}, fw, " Forwarding (bypassing) on")), wrap, out, h("p", { class: "lw-out" }, "· = a stall (bubble). Without forwarding, an instruction reads a register in ID only once the producer has written it in WB (write in the first half of the cycle, read in the second).")); sim();
  };

  // ---------- Cache ----------
  W.cache = (el, o) => {
    const kind = h("select", { "aria-label": "Mapping" }, [["direct", "Direct-mapped"], ["2way", "2-way set-associative (LRU)"], ["full", "Fully associative (LRU)"]].map(([v, t]) => h("option", { value: v }, t)));
    const seq = h("input", { "aria-label": "Block addresses", value: o.seq || "0 8 0 6 8 0 2 6", size: 26 }), lines = h("select", { "aria-label": "Cache lines" }, [4, 8].map((n) => h("option", { value: n }, n + " lines"))), wrap = h("div", { style: "overflow-x:auto" }), out = h("p", { class: "lw-out", role: "status" });
    function sim() {
      const n = +lines.value, k = kind.value, ways = k === "direct" ? 1 : k === "2way" ? 2 : n, sets = n / ways; const S = Array.from({ length: sets }, () => []);
      const refs = seq.value.trim().split(/[\s,]+/).filter(Boolean).map(Number); if (refs.some(isNaN)) { out.textContent = "Type block numbers separated by spaces."; return; }
      const t = h("table", {}, h("tr", {}, h("th", {}, "Block"), h("th", {}, "Set"), h("th", {}, "Result"), h("th", {}, "Cache after (each set: most recent first)"))); let hits = 0;
      for (const b of refs) { const set = b % sets, L = S[set], i = L.indexOf(b); let res;
        if (i >= 0) { L.splice(i, 1); L.unshift(b); res = "hit"; hits++; } else { L.unshift(b); const ev = L.length > ways ? L.pop() : null; res = "miss" + (ev != null ? ` (evicts ${ev})` : ""); }
        t.append(h("tr", {}, h("td", {}, String(b)), h("td", {}, String(set)), h("td", { class: res === "hit" ? "hit" : "miss" }, res), h("td", { style: "text-align:left" }, S.map((x, j) => `S${j}:[${x.join(",")}]`).join("  ")))); }
      t.setAttribute("tabindex", "0"); wrap.replaceChildren(t); out.textContent = `${hits} hits, ${refs.length - hits} misses: hit ratio ${(hits / refs.length).toFixed(2)}. Set = block mod ${sets}.`;
    }
    [kind, lines].forEach((x) => x.addEventListener("change", sim)); seq.addEventListener("input", sim);
    el.append(h("p", { class: "lw-h" }, "Cache simulator"), h("div", { class: "lw-row" }, kind, lines, h("label", {}, "Blocks ", seq)), wrap, out); sim();
  };

  // ---------- Eigenvectors: a 2×2 matrix acting on the plane ----------
  W.eigen = (el, o) => {
    const ins = ["a", "b", "c", "d"].map((k, i) => h("input", { type: "number", step: "0.5", value: (o.m || [2, 1, 1, 2])[i], "aria-label": "Matrix entry " + k, style: "width:4.5rem" }));
    const ang = h("input", { type: "range", min: 0, max: 360, value: 30, "aria-label": "Direction of the vector" }), svg = s("svg", { viewBox: "-5 -5 10 10", width: "320", height: "320", role: "img", "aria-label": "A vector and its image under the matrix" }), out = h("p", { class: "lw-out", role: "status" });
    function draw() {
      const [a, b, c, d] = ins.map((x) => +x.value || 0), t = (+ang.value * Math.PI) / 180, v = [Math.cos(t) * 2, Math.sin(t) * 2], Av = [a * v[0] + b * v[1], c * v[0] + d * v[1]];
      svg.replaceChildren(); for (let i = -4; i <= 4; i++) { svg.append(s("line", { x1: i, y1: -5, x2: i, y2: 5, stroke: "#e2e5f3", "stroke-width": i ? 0.03 : 0.06 })); svg.append(s("line", { x1: -5, y1: i, x2: 5, y2: i, stroke: "#e2e5f3", "stroke-width": i ? 0.03 : 0.06 })); }
      const tr = (-(a + d)), det = a * d - b * c, disc = tr * tr - 4 * det; let note = "";
      if (disc >= 0) { const ls = [(-tr + Math.sqrt(disc)) / 2, (-tr - Math.sqrt(disc)) / 2];
        ls.forEach((l, i) => { let e = Math.abs(b) > 1e-9 ? [b, l - a] : Math.abs(c) > 1e-9 ? [l - d, c] : i ? [0, 1] : [1, 0]; const n = Math.hypot(...e) || 1; e = [e[0] / n, e[1] / n]; svg.append(s("line", { x1: -e[0] * 6, y1: e[1] * 6, x2: e[0] * 6, y2: -e[1] * 6, stroke: "#ffb3a3", "stroke-width": 0.06, "stroke-dasharray": "0.2 0.15" })); });
        note = `Eigenvalues: λ = ${ls.map((x) => +x.toFixed(3)).join(" and ")} (dashed lines: the eigenvector directions).`; } else note = "No real eigenvalues: this matrix rotates every direction, so no line stays put.";
      const arrow = (p, col) => { svg.append(s("line", { x1: 0, y1: 0, x2: p[0], y2: -p[1], stroke: col, "stroke-width": 0.1, "stroke-linecap": "round" })); svg.append(s("circle", { cx: p[0], cy: -p[1], r: 0.14, fill: col })); };
      arrow(v, "#2a3bd1"); arrow(Av, "#e8553a");
      const cross = v[0] * Av[1] - v[1] * Av[0], same = Math.abs(cross) < 0.15 * Math.hypot(...Av);
      out.textContent = `v = (${v.map((x) => x.toFixed(2)).join(", ")}) in blue, Av = (${Av.map((x) => x.toFixed(2)).join(", ")}) in red.\n${same ? "Av lies on the same line as v: v is (close to) an eigenvector!" : "Av points in a different direction. Turn v until the two arrows line up."}\n${note}`;
    }
    [...ins, ang].forEach((x) => x.addEventListener("input", draw));
    el.append(h("p", { class: "lw-h" }, "What a matrix does to a vector"), h("div", { class: "lw-row" }, "A = [", ins[0], ins[1], "; ", ins[2], ins[3], "]"), h("div", { class: "lw-row" }, h("label", {}, "Turn v: ", ang)), svg, out); draw();
  };

  // ---------- Particle in a box ----------
  W.box = (el) => {
    const n = h("input", { type: "range", min: 1, max: 6, value: 1, "aria-label": "Quantum number n" }), show = h("select", { "aria-label": "Show" }, [["psi", "Wavefunction ψ"], ["prob", "Probability |ψ|²"]].map(([v, t]) => h("option", { value: v }, t)));
    const svg = s("svg", { viewBox: "0 0 420 220", role: "img", "aria-label": "Wavefunction in a box" }), out = h("p", { class: "lw-out", role: "status" });
    function draw() {
      const k = +n.value, P = show.value === "prob"; svg.replaceChildren(s("line", { x1: 30, y1: 10, x2: 30, y2: 210, stroke: "#1b2160", "stroke-width": 4 }), s("line", { x1: 390, y1: 10, x2: 390, y2: 210, stroke: "#1b2160", "stroke-width": 4 }), s("line", { x1: 30, y1: 110, x2: 390, y2: 110, stroke: "#c9cfe8" }));
      let d = ""; for (let i = 0; i <= 200; i++) { const x = i / 200, y = Math.sin(k * Math.PI * x); const v = P ? y * y : y; d += (i ? "L" : "M") + (30 + 360 * x).toFixed(1) + " " + (P ? 200 - 170 * v : 110 - 85 * v).toFixed(1); }
      svg.append(s("path", { d, fill: "none", stroke: P ? "#e8553a" : "#2a3bd1", "stroke-width": 3 })); svg.append(s("text", { x: 30, y: 218, "font-size": 12, fill: "#55608f" }, "x = 0")); svg.append(s("text", { x: 360, y: 218, "font-size": 12, fill: "#55608f" }, "x = L"));
      out.textContent = `n = ${k}: energy Eₙ = n² · E₁ = ${k * k} E₁, where E₁ = π²ħ²/(2mL²).\n${k - 1} node${k - 1 === 1 ? "" : "s"} inside the box (places the particle is never found). ${k} half-wavelength${k > 1 ? "s" : ""} fit across the box: λ = 2L/${k}.`;
    }
    n.addEventListener("input", draw); show.addEventListener("change", draw);
    el.append(h("p", { class: "lw-h" }, "Particle in a box"), h("div", { class: "lw-row" }, h("label", {}, "n = ", n), show), svg, out); draw();
  };

  // ---------- Central limit theorem ----------
  W.clt = (el) => {
    const dist = h("select", { "aria-label": "Population" }, [["die", "One die roll (flat)"], ["exp", "Waiting times (skewed)"], ["coin", "Coin: 0 or 1"]].map(([v, t]) => h("option", { value: v }, t)));
    const nIn = h("input", { type: "range", min: 1, max: 50, value: 1, "aria-label": "Sample size n" }), nv = h("b", {}), svg = s("svg", { viewBox: "0 0 420 200", role: "img", "aria-label": "Histogram of sample means" }), out = h("p", { class: "lw-out", role: "status" });
    const draw1 = { die: () => 1 + Math.floor(Math.random() * 6), exp: () => -Math.log(1 - Math.random()), coin: () => (Math.random() < 0.5 ? 0 : 1) };
    const mu = { die: 3.5, exp: 1, coin: 0.5 }, sd = { die: Math.sqrt(35 / 12), exp: 1, coin: 0.5 }, range = { die: [1, 6], exp: [0, 4], coin: [0, 1] };
    function run() {
      const n = +nIn.value, k = dist.value; nv.textContent = n; const N = 4000, bins = 40, [lo, hi] = range[k], H = Array(bins).fill(0); let sum = 0, sq = 0;
      for (let i = 0; i < N; i++) { let m = 0; for (let j = 0; j < n; j++) m += draw1[k](); m /= n; sum += m; sq += m * m; const b = Math.min(bins - 1, Math.max(0, Math.floor(((m - lo) / (hi - lo)) * bins))); H[b]++; }
      const mx = Math.max(...H); svg.replaceChildren(); H.forEach((c, i) => svg.append(s("rect", { x: 10 + i * 10, y: 185 - (170 * c) / mx, width: 9, height: (170 * c) / mx, fill: "#5b6be0" })));
      svg.append(s("line", { x1: 10, y1: 185, x2: 410, y2: 185, stroke: "#1b2160" }));
      const m = sum / N, sdv = Math.sqrt(sq / N - m * m); out.textContent = `4,000 samples of size n = ${n}. Mean of the sample means: ${m.toFixed(3)} (population mean ${mu[k]}).\nTheir spread (standard deviation): ${sdv.toFixed(3)}; theory says σ/√n = ${(sd[k] / Math.sqrt(n)).toFixed(3)}.\n${n >= 30 ? "With n this large the histogram is close to a bell curve, whatever the population looked like." : "Increase n and watch the shape turn into a bell curve."}`;
    }
    dist.addEventListener("change", run); nIn.addEventListener("input", run);
    el.append(h("p", { class: "lw-h" }, "Sample means and the bell curve"), h("div", { class: "lw-row" }, dist, h("label", {}, "Sample size n = ", nIn, " ", nv), h("button", { type: "button", on: { click: run } }, "Draw again")), svg, out); run();
  };

  // ---------- Two trains: relative speed ----------
  W.trains = (el) => {
    const v1 = h("input", { type: "number", value: 60, "aria-label": "Speed of train A in km/h", style: "width:5rem" }), v2 = h("input", { type: "number", value: 40, "aria-label": "Speed of train B in km/h", style: "width:5rem" }), d = h("input", { type: "number", value: 200, "aria-label": "Distance apart in km", style: "width:5rem" });
    const dir = h("select", { "aria-label": "Direction" }, [["towards", "towards each other"], ["same", "same direction (A behind B)"]].map(([v, t]) => h("option", { value: v }, t)));
    const svg = s("svg", { viewBox: "0 0 420 90", role: "img", "aria-label": "Two trains on a track" }), out = h("p", { class: "lw-out", role: "status" }); let raf, t0;
    function go() {
      cancelAnimationFrame(raf); const a = +v1.value, b = +v2.value, D = +d.value, tow = dir.value === "towards", rel = tow ? a + b : a - b;
      if (rel <= 0) { out.textContent = "With A behind B and not faster, A never catches up."; return; }
      const T = D / rel; out.textContent = `Relative speed = ${tow ? `${a} + ${b}` : `${a} − ${b}`} = ${rel} km/h.\nTime = distance ÷ relative speed = ${D} ÷ ${rel} = ${+T.toFixed(3)} hours (${Math.round(T * 60)} minutes).\nA travels ${+(a * T).toFixed(2)} km, B travels ${+(b * T).toFixed(2)} km.`;
      t0 = performance.now(); const scale = 360 / (tow ? D : D + b * T);
      const frame = (now) => { const p = Math.min(1, (now - t0) / 3000), t = p * T, xa = 30 + a * t * scale, xb = tow ? 30 + D * scale - b * t * scale : 30 + (D + b * t) * scale;
        svg.replaceChildren(s("line", { x1: 10, y1: 60, x2: 410, y2: 60, stroke: "#55608f", "stroke-width": 3 }), s("rect", { x: xa - 22, y: 38, width: 44, height: 18, rx: 4, fill: "#2a3bd1" }), s("text", { x: xa, y: 30, "text-anchor": "middle", "font-size": 12, fill: "#2a3bd1" }, "A"), s("rect", { x: xb - 22, y: 38, width: 44, height: 18, rx: 4, fill: "#e8553a" }), s("text", { x: xb, y: 30, "text-anchor": "middle", "font-size": 12, fill: "#e8553a" }, "B"), s("text", { x: 210, y: 85, "text-anchor": "middle", "font-size": 12, fill: "#55608f" }, `t = ${(t).toFixed(2)} h`));
        if (p < 1) raf = requestAnimationFrame(frame); };
      raf = requestAnimationFrame(frame);
    }
    el.append(h("p", { class: "lw-h" }, "Relative speed, seen"), h("div", { class: "lw-row" }, h("label", {}, "A: ", v1, " km/h"), h("label", {}, "B: ", v2, " km/h"), h("label", {}, "apart: ", d, " km"), dir, h("button", { type: "button", class: "pri", on: { click: go } }, "Go")), svg, out); go();
  };

  // ---------- Cosets: Lagrange's theorem in Z_n ----------
  W.cosets = (el) => {
    const nIn = h("input", { type: "number", min: 2, max: 30, value: 12, "aria-label": "n", style: "width:4.5rem" }), gIn = h("input", { type: "number", min: 0, max: 29, value: 3, "aria-label": "generator", style: "width:4.5rem" }), out = h("div", {}), txt = h("p", { class: "lw-out", role: "status" });
    const COLS = ["#2a3bd1", "#e8553a", "#15803d", "#a16207", "#7e22ce", "#0e7490", "#be185d", "#4d7c0f", "#9a3412", "#1d4ed8", "#b91c1c", "#0f766e"];
    function draw() {
      const n = Math.max(2, Math.min(30, +nIn.value || 12)), g = ((+gIn.value % n) + n) % n; const H = []; let x = 0; do { H.push(x); x = (x + g) % n; } while (x !== 0 && H.length < n);
      const seen = new Map(); let c = 0; for (let a = 0; a < n; a++) if (!seen.has(a)) { for (const hh of H) seen.set((a + hh) % n, c); c++; }
      const svg = s("svg", { viewBox: "-130 -130 260 260", width: 300, height: 300, role: "img", "aria-label": "Cosets drawn as colours on a clock" });
      for (let a = 0; a < n; a++) { const t = (2 * Math.PI * a) / n - Math.PI / 2, X = 100 * Math.cos(t), Y = 100 * Math.sin(t); svg.append(s("circle", { cx: X, cy: Y, r: 13, fill: COLS[seen.get(a) % COLS.length] })); svg.append(s("text", { x: X, y: Y + 4.5, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: "#fff" }, a)); }
      out.replaceChildren(svg); txt.textContent = `H = ⟨${g}⟩ = {${H.join(", ")}} has ${H.length} elements.\nIts ${c} cosets (one colour each) split all ${n} elements into ${c} equal groups of ${H.length}.\nSo |H| = ${H.length} divides |G| = ${n}: ${n} = ${H.length} × ${c}. That is Lagrange's theorem.`;
    }
    [nIn, gIn].forEach((x) => x.addEventListener("input", draw));
    el.append(h("p", { class: "lw-h" }, "Cosets in ℤₙ (addition mod n)"), h("div", { class: "lw-row" }, h("label", {}, "n = ", nIn), h("label", {}, "subgroup generated by ", gIn)), out, txt); draw();
  };

  // ---------- TCP handshake and sliding window ----------
  W.tcp = (el) => {
    const steps = [["Client → Server", "SYN, seq = 100", "“I'd like to talk. My numbers start at 100.”"], ["Server → Client", "SYN-ACK, seq = 300, ack = 101", "“OK. Mine start at 300, and I expect your byte 101 next.”"], ["Client → Server", "ACK, ack = 301", "“Got it, I expect your byte 301 next.” The connection is open."], ["Client → Server", "Data: bytes 101–600", "500 bytes of data."], ["Server → Client", "ACK, ack = 601", "“Received up to 600, send 601 next.”"], ["Client → Server", "FIN", "“I'm done sending.”"], ["Server → Client", "ACK, then FIN", "The server agrees and closes its side too."], ["Client → Server", "ACK", "Closed. (The client waits a little, in TIME_WAIT, before forgetting.)"]];
    let i = 0; const svg = s("svg", { viewBox: "0 0 420 330", role: "img", "aria-label": "Messages between client and server" }), out = h("p", { class: "lw-out", role: "status" });
    function draw() {
      svg.replaceChildren(s("text", { x: 60, y: 18, "text-anchor": "middle", "font-weight": 700, "font-size": 14, fill: "#1b2160" }, "Client"), s("text", { x: 360, y: 18, "text-anchor": "middle", "font-weight": 700, "font-size": 14, fill: "#1b2160" }, "Server"), s("line", { x1: 60, y1: 26, x2: 60, y2: 325, stroke: "#55608f", "stroke-width": 2 }), s("line", { x1: 360, y1: 26, x2: 360, y2: 325, stroke: "#55608f", "stroke-width": 2 }));
      for (let k = 0; k < i; k++) { const [dir, lab] = steps[k], y = 40 + k * 36, r = dir.startsWith("Client"); svg.append(s("line", { x1: r ? 62 : 358, y1: y, x2: r ? 352 : 68, y2: y + 24, stroke: k === i - 1 ? "#e8553a" : "#2a3bd1", "stroke-width": 2 })); svg.append(s("text", { x: 210, y: y + 9, "text-anchor": "middle", "font-size": 12, fill: "#1b2160" }, lab)); }
      out.textContent = i ? `${i}. ${steps[i - 1][0]}: ${steps[i - 1][1]}\n${steps[i - 1][2]}` : "Press Next to send the first message.";
    }
    el.append(h("p", { class: "lw-h" }, "A TCP conversation, one message at a time"), h("div", { class: "lw-row" }, h("button", { type: "button", class: "pri", on: { click: () => { if (i < steps.length) i++; draw(); } } }, "Next"), h("button", { type: "button", on: { click: () => { i = 0; draw(); } } }, "Start again")), svg, out); draw();
  };

  // ---------- Bill to law: a stepper ----------
  W.bill = (el, o) => {
    const st = o.steps; let i = 0; const box = h("div", { role: "status" }), bar = h("div", { class: "lw-row" });
    function draw() { bar.replaceChildren(...st.map((x, k) => h("button", { type: "button", class: k === i ? "on" : "", "aria-pressed": String(k === i), on: { click: () => { i = k; draw(); } } }, `${k + 1}. ${x[0]}`))); box.replaceChildren(h("p", {}, h("b", {}, st[i][0] + ": "), st[i][1])); }
    el.append(h("p", { class: "lw-h" }, o.title || "Step by step"), bar, box, h("div", { class: "lw-row" }, h("button", { type: "button", on: { click: () => { i = Math.max(0, i - 1); draw(); } } }, "Back"), h("button", { type: "button", class: "pri", on: { click: () => { i = Math.min(st.length - 1, i + 1); draw(); } } }, "Next"))); draw();
  };

  const mount = () => document.querySelectorAll(".lw[data-widget]:not([data-on])").forEach((el) => {
    el.dataset.on = "1"; const f = W[el.dataset.widget]; if (!f) return; el.querySelector("noscript")?.remove();
    try { f(el, JSON.parse(el.dataset.opts || "{}")); } catch (e) { el.append(h("p", { class: "lw-bad" }, "This simulator couldn't start.")); console.error(e); }
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
  window.LessonWidgets = { mount, W };
})();
