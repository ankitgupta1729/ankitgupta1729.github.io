/* Shared toolkit for the AI playground: controls, canvases, a seeded random source and a small neural-network library. No dependencies. */
window.Lab = (function () {
  const tools = {}, esc = (s) => Poly.esc(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const dark = () => document.documentElement.classList.contains("dark");
  const col = () => (dark() ? { ink: "#e9ebfa", mut: "#a9aed0", line: "rgba(255,255,255,.16)", bg: "#141a45", c: ["#8a99ff", "#ff8a70", "#3cc7ac", "#f0bd4a", "#cf93f0", "#6cc3ee", "#f27fb0", "#c99a5e", "#a9aed0", "#7fd08c"] } : { ink: "#14173a", mut: "#5a5e7e", line: "rgba(20,23,58,.14)", bg: "#f8f8fc", c: ["#2a3bd1", "#f2583a", "#08807c", "#b77700", "#8a45bd", "#1b7fb8", "#bd2f73", "#85571d", "#5a5e7e", "#2b7d37"] });
  function rng(seed) { let s = seed >>> 0; const r = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; r.n = () => { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.283185307 * r()); }; r.i = (n) => Math.floor(r() * n); return r; }
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  let uid = 0;

  function mount(root, slug) {
    root.innerHTML = ""; const g = el("div", "lab-grid"), stage = el("div", "lab-stage"), side = el("div", "lab-side"); g.append(stage, side); root.append(g);
    const redraws = [], ui = {
      root, stage, side, el, esc, col, rng, clamp,
      head(t, where) { const h = el("h3", "lab-h", esc(t)); (where || side).append(h); return h; },
      text(t, where, cls) { const p = el("p", cls || "lab-p", t); (where || side).append(p); return p; },
      html(h, where, cls) { const d = el("div", cls || "", h); (where || stage).append(d); return d; },
      row(where) { const d = el("div", "lab-row"); (where || side).append(d); return d; },
      button(label, fn, o) { o = o || {}; const b = el("button", "btn " + (o.primary ? "btn-primary" : "btn-line"), esc(label)); b.type = "button"; b.addEventListener("click", () => fn(b)); (o.in || side).append(b); return b; },
      slider(label, min, max, step, val, fn, o) { o = o || {}; const id = "l" + ++uid, f = o.fmt || ((v) => v), d = el("div", "lab-f", '<label for="' + id + '"><span>' + esc(label) + '</span><output for="' + id + '"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '">'), i = d.querySelector("input"), out = d.querySelector("output"); i.value = val; const p = () => (out.textContent = f(+i.value)); p(); i.addEventListener("input", () => { p(); fn && fn(+i.value); }); (o.in || side).append(d); return { get v() { return +i.value; }, set v(x) { i.value = x; p(); }, input: i, box: d }; },
      select(label, opts, val, fn, o) { o = o || {}; const id = "l" + ++uid, d = el("div", "lab-f", '<label for="' + id + '">' + esc(label) + '</label><select class="field" id="' + id + '">' + opts.map((x) => { const [v, n] = Array.isArray(x) ? x : [x, x]; return '<option value="' + esc(v) + '">' + esc(n) + "</option>"; }).join("") + "</select>"), s = d.querySelector("select"); s.value = val; s.addEventListener("change", () => fn && fn(s.value)); (o.in || side).append(d); return { get v() { return s.value; }, set v(x) { s.value = x; }, input: s, box: d }; },
      check(label, val, fn, o) { const id = "l" + ++uid, d = el("div", "lab-c", '<input type="checkbox" id="' + id + '"><label for="' + id + '">' + esc(label) + "</label>"), i = d.firstChild; i.checked = val; i.addEventListener("change", () => fn && fn(i.checked)); ((o && o.in) || side).append(d); return { get v() { return i.checked; }, set v(x) { i.checked = x; }, box: d }; },
      area(label, val, fn, o) { o = o || {}; const id = "l" + ++uid, d = el("div", "lab-f", '<label for="' + id + '">' + esc(label) + "</label>" + (o.line ? '<input class="field" id="' + id + '">' : '<textarea class="field" rows="' + (o.rows || 5) + '" id="' + id + '" spellcheck="false"></textarea>')), i = d.lastChild; i.value = val; i.addEventListener("input", () => fn && fn(i.value)); (o.in || side).append(d); return { get v() { return i.value; }, set v(x) { i.value = x; }, input: i, box: d }; },
      // A canvas that keeps real pixel sizes at any width. draw(g, w, h) runs on resize and theme change.
      canvas(label, ratio, draw, o) {
        o = o || {}; const c = el("canvas", "lab-cv"); c.setAttribute("role", "img"); c.setAttribute("aria-label", label); (o.in || stage).append(c); const g2 = c.getContext("2d", { willReadFrequently: !!o.read }); const me = { cv: c, g: g2, w: 0, h: 0 };
        me.draw = () => { const w = Math.max(120, Math.round(c.clientWidth)); if (!c.clientWidth) return; const h = Math.round(o.px || w * ratio), d = Math.min(2, devicePixelRatio || 1); if (c.width !== w * d || c.height !== h * d) { c.width = w * d; c.height = h * d; c.style.height = h + "px"; } me.w = w; me.h = h; g2.setTransform(d, 0, 0, d, 0, 0); g2.clearRect(0, 0, w, h); g2.font = "500 14px " + getComputedStyle(document.body).fontFamily; g2.textBaseline = "alphabetic"; g2.textAlign = "left"; draw(g2, w, h, col()); };
        me.at = (e) => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
        me.drag = (fn, up) => { c.style.touchAction = "none"; let on = false; c.addEventListener("pointerdown", (e) => { on = true; try { c.setPointerCapture(e.pointerId); } catch (x) {} fn(...me.at(e), "down", e); }); c.addEventListener("pointermove", (e) => { if (on) fn(...me.at(e), "move", e); }); const end = (e) => { if (on) { on = false; up && up(e); } }; c.addEventListener("pointerup", end); c.addEventListener("pointercancel", end); };
        redraws.push(me.draw); const ro = new ResizeObserver(() => { if (Math.round(c.clientWidth) !== me.w) me.draw(); }); ro.observe(c); requestAnimationFrame(me.draw); return me;
      },
      stats(where) { const d = el("dl", "lab-stats"); (where || stage).append(d); return (o) => { d.innerHTML = Object.entries(o).map(([k, v]) => "<div><dt>" + esc(k) + "</dt><dd>" + esc(v) + "</dd></div>").join(""); }; },
      status(where) { const d = el("p", "lab-status"); d.setAttribute("role", "status"); (where || stage).append(d); return (t) => { d.textContent = t; }; },
      // Animation loop that only runs while the tool is on screen.
      loop(step) { let on = false, id = 0, vis = true; const f = () => { if (!on) return; if (vis && !document.hidden) step(); id = requestAnimationFrame(f); }; new IntersectionObserver((e) => (vis = e[0].isIntersecting)).observe(stage); return { get on() { return on; }, start() { if (!on) { on = true; f(); } }, stop() { on = false; cancelAnimationFrame(id); } }; },
      play(lp, a, b, o) { const x = ui.button(a, () => { lp.on ? lp.stop() : lp.start(); x.sync(); }, Object.assign({ primary: true }, o)); x.sync = () => { x.textContent = lp.on ? b : a; x.setAttribute("aria-pressed", lp.on); }; return x; },
      images(onImage, o) { return images(ui, onImage, o || {}); }, pad(o) { return pad(ui, o || {}); }, axes, line,
    };
    new MutationObserver(() => redraws.forEach((f) => f())).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    ui.redraw = () => redraws.forEach((f) => f());
    Promise.resolve(tools[slug](ui)).catch((e) => { console.error(e); stage.prepend(el("p", "lab-err", "This tool couldn't start: " + esc(e.message) + ". Reload the page to try again.")); });
  }

  /* ---------- pictures: samples, upload, paste, drop, camera ---------- */
  const SAMPLES = { cat: "Cat", coffee: "Coffee cup", camera: "Photographer", coins: "Coins", rocket: "Rocket launch", motorcycle: "Motorcycle" };
  function images(ui, onImage, o) {
    const max = o.max || 640, names = o.samples || Object.keys(SAMPLES).slice(0, 5), r = el("div", "lab-imgs"); (o.in || ui.side).append(r); let live = null;
    const fit = (src, w, h) => { const k = Math.min(1, max / Math.max(w, h)), c = el("canvas"); c.width = Math.round(w * k); c.height = Math.round(h * k); c.getContext("2d", { willReadFrequently: true }).drawImage(src, 0, 0, c.width, c.height); return c; };
    const load = (url, n) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(fit(i, i.naturalWidth, i.naturalHeight)); i.onerror = () => no(new Error("That file isn't a picture this browser can open")); i.src = url; }).then((c) => { stop(); return onImage(c, n); }).catch((e) => Poly.toast(e.message));
    const file = (f) => { if (!f) return; const u = URL.createObjectURL(f); load(u, f.name).then(() => URL.revokeObjectURL(u)); };
    r.innerHTML = '<p class="lab-h">Picture</p><div class="lab-thumbs">' + names.map((n) => '<button type="button" data-n="' + n + '" aria-label="' + SAMPLES[n] + '"><img src="' + polyUrl("play/data/" + n + ".jpg") + '" alt="" width="64" height="64"></button>').join("") + '</div><div class="lab-row"><label class="btn btn-line lab-file">Your picture<input type="file" accept="image/*"></label>' + (o.camera === false ? "" : '<button type="button" class="btn btn-line" data-cam>Camera</button>') + '</div><p class="lab-p">Pictures stay on your device.</p>';
    r.addEventListener("click", (e) => { const b = e.target.closest("[data-n]"); if (b) load(polyUrl("play/data/" + b.dataset.n + ".jpg"), SAMPLES[b.dataset.n]); });
    r.querySelector("input").addEventListener("change", (e) => { file(e.target.files[0]); e.target.value = ""; });
    ui.root.addEventListener("dragover", (e) => e.preventDefault()); ui.root.addEventListener("drop", (e) => { e.preventDefault(); file([...e.dataTransfer.files].find((f) => f.type.startsWith("image/"))); });
    addEventListener("paste", (e) => { const f = [...(e.clipboardData ? e.clipboardData.files : [])].find((x) => x.type.startsWith("image/")); if (f) file(f); });
    const cam = r.querySelector("[data-cam]");
    function stop() { if (!live) return; live.run = false; live.s.getTracks().forEach((t) => t.stop()); live = null; if (cam) cam.textContent = "Camera"; }
    cam && cam.addEventListener("click", async () => {
      if (live) return stop();
      try {
        const s = await navigator.mediaDevices.getUserMedia({ video: { width: 640, facingMode: "environment" } }), v = el("video"); v.muted = true; v.playsInline = true; v.srcObject = s; await v.play(); live = { s, run: true }; const me = live; cam.textContent = "Stop camera";
        (async function next() { while (me.run) { if (!document.hidden && v.videoWidth) { try { await onImage(fit(v, v.videoWidth, v.videoHeight), "Camera", true); } catch (e) { console.warn(e); stop(); } } await new Promise((k) => requestAnimationFrame(k)); } })();
      } catch (e) { Poly.toast(e.name === "NotAllowedError" ? "Camera access was refused. You can upload a picture instead." : "No camera is available here. You can upload a picture instead."); }
    });
    if (o.first !== false) load(polyUrl("play/data/" + (o.first || names[0]) + ".jpg"), SAMPLES[o.first || names[0]]);
    return { load, stop };
  }

  /* ---------- 28 by 28 drawing pad ---------- */
  function pad(ui, o) {
    const data = new Float32Array(784), size = o.size || 300, c = el("canvas", "lab-pad"); c.width = c.height = 280; c.style.maxWidth = size + "px"; c.setAttribute("role", "img"); c.setAttribute("aria-label", "Drawing area. Draw with a mouse, pen or finger."); (o.in || ui.stage).append(c); const g = c.getContext("2d", { willReadFrequently: true });
    const wipe = () => { g.fillStyle = "#0d1130"; g.fillRect(0, 0, 280, 280); }; wipe(); let last = null;
    function read() { // shrink, then centre by mass the way MNIST was prepared
      const im = g.getImageData(0, 0, 280, 280).data; let x0 = 280, x1 = -1, y0 = 280, y1 = -1; for (let y = 0; y < 280; y += 2) for (let x = 0; x < 280; x += 2) if (im[(y * 280 + x) * 4] > 90) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      data.fill(0); if (x1 < 0) return data; const w = x1 - x0 + 1, h = y1 - y0 + 1, k = 20 / Math.max(w, h, 60), t = el("canvas"); t.width = t.height = 28; const q = t.getContext("2d", { willReadFrequently: true }); q.fillStyle = "#000"; q.fillRect(0, 0, 28, 28); q.imageSmoothingQuality = "high"; q.drawImage(c, x0, y0, w, h, 14 - (w * k) / 2, 14 - (h * k) / 2, w * k, h * k);
      const d = q.getImageData(0, 0, 28, 28).data; for (let i = 0; i < 784; i++) data[i] = clamp((d[i * 4] - 13) / 225, 0, 1); let sx = 0, sy = 0, s = 0; for (let i = 0; i < 784; i++) { s += data[i]; sx += data[i] * (i % 28); sy += data[i] * Math.floor(i / 28); } const dx = Math.round(13.5 - sx / s), dy = Math.round(13.5 - sy / s), out = new Float32Array(784); for (let y = 0; y < 28; y++) for (let x = 0; x < 28; x++) { const a = x - dx, b = y - dy; if (a >= 0 && a < 28 && b >= 0 && b < 28) out[y * 28 + x] = data[b * 28 + a]; } data.set(out); return data;
    }
    c.style.touchAction = "none"; const p = (e) => { const r = c.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 280, ((e.clientY - r.top) / r.height) * 280]; };
    const stroke = (a, b) => { g.strokeStyle = "#fff"; g.lineWidth = o.pen || 22; g.lineCap = g.lineJoin = "round"; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); };
    c.addEventListener("pointerdown", (e) => { try { c.setPointerCapture(e.pointerId); } catch (x) {} last = p(e); stroke(last, [last[0] + 0.1, last[1]]); o.onDraw && o.onDraw(read()); }); c.addEventListener("pointermove", (e) => { if (!last) return; const n = p(e); stroke(last, n); last = n; o.onDraw && o.onDraw(read()); }); ["pointerup", "pointercancel"].forEach((t) => c.addEventListener(t, () => (last = null)));
    return { cv: c, data, clear() { wipe(); data.fill(0); o.onDraw && o.onDraw(data); }, set(v) { const t = gray(v, 28); wipe(); g.imageSmoothingEnabled = true; g.drawImage(t, 0, 0, 280, 280); data.set(v); o.onDraw && o.onDraw(data); }, read };
  }
  // Float pixels (0 to 1) to a small canvas
  function gray(v, w, map) { const h = v.length / w, c = el("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"), d = g.createImageData(w, h); for (let i = 0; i < v.length; i++) { const q = map ? map(v[i]) : [13 + 242 * v[i], 17 + 238 * v[i], 48 + 207 * v[i]]; d.data[i * 4] = q[0]; d.data[i * 4 + 1] = q[1]; d.data[i * 4 + 2] = q[2]; d.data[i * 4 + 3] = 255; } g.putImageData(d, 0, 0); return c; }
  const diverge = (v) => (v >= 0 ? [255 - 213 * Math.min(1, v), 255 - 196 * Math.min(1, v), 255 - 46 * Math.min(1, v)] : [255 - 13 * Math.min(1, -v), 255 - 167 * Math.min(1, -v), 255 - 197 * Math.min(1, -v)]);
  function blit(g, src, x, y, w, h) { g.imageSmoothingEnabled = false; g.drawImage(src, x, y, w, h); g.imageSmoothingEnabled = true; }

  /* ---------- charts ---------- */
  const nice = (a, b, n) => { const s = (b - a || 1) / n, m = Math.pow(10, Math.floor(Math.log10(s))), q = [1, 2, 5, 10].find((k) => k * m >= s) * m, o = []; for (let v = Math.ceil(a / q) * q; v <= b + q * 1e-6; v += q) o.push(+v.toPrecision(10)); return o; };
  const short = (v) => (Math.abs(v) >= 1e6 ? +(v / 1e6).toFixed(1) + "M" : Math.abs(v) >= 1e4 ? +(v / 1e3).toFixed(1) + "k" : String(+v.toPrecision(3)));
  function axes(g, w, h, C, o) { const L = o.left == null ? 44 : o.left, B = o.bottom == null ? 28 : o.bottom, T = o.top || (o.yl ? 28 : 12), R = o.right || 12, X = (v) => L + ((v - o.x[0]) / (o.x[1] - o.x[0] || 1)) * (w - L - R), Y = (v) => h - B - ((v - o.y[0]) / (o.y[1] - o.y[0] || 1)) * (h - T - B); g.lineWidth = 1; g.strokeStyle = C.line; g.fillStyle = C.mut; g.font = g.font.replace(/\d+px/, "13px"); g.textAlign = "right"; nice(o.y[0], o.y[1], 4).forEach((v) => { g.beginPath(); g.moveTo(L, Y(v)); g.lineTo(w - R, Y(v)); g.stroke(); g.fillText((o.fy || short)(v), L - 6, Y(v) + 4); }); g.textAlign = "center"; nice(o.x[0], o.x[1], w < 420 ? 4 : 7).forEach((v) => g.fillText((o.fx || short)(v), X(v), h - B + 18)); if (o.xl) { g.textAlign = "right"; g.fillText(o.xl, w - R, h - B - 6); } g.textAlign = "left"; if (o.yl) g.fillText(o.yl, Math.max(2, L - 34), 14); return { X, Y, L, B, T, R }; }
  function line(g, pts, color, width, dash) { g.strokeStyle = color; g.lineWidth = width || 2; g.setLineDash(dash || []); g.beginPath(); let up = true; for (const [x, y] of pts) { if (!isFinite(y)) { up = true; continue; } up ? g.moveTo(x, y) : g.lineTo(x, y); up = false; } g.stroke(); g.setLineDash([]); }

  /* ---------- weights and data ---------- */
  const cache = {};
  const json = (n) => cache[n] || (cache[n] = fetch(polyUrl("play/data/" + n)).then((r) => { if (!r.ok) throw new Error("could not load " + n); return r.json(); }).catch((e) => { delete cache[n]; throw e; }));
  const bytes = (b) => { const s = atob(b), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; };
  // {name:{s:shape,k:scale,d:base64 int8}} to float tensors
  async function weights(n) { const j = await json(n), o = {}; for (const k in j) { const t = j[k]; if (!t || t.d === undefined) { o[k] = t; continue; } const b = bytes(t.d); if (t.k == null) { o[k] = b; continue; } const i = new Int8Array(b.buffer), f = new Float32Array(i.length); for (let q = 0; q < f.length; q++) f[q] = i[q] * t.k; f.shape = t.s; o[k] = f; } return o; }
  // y = xW + b with W stored [in, out]
  function dense(x, W, b, out) { const m = b.length, n = x.length; out = out || new Float32Array(m); out.set(b); for (let i = 0; i < n; i++) { const v = x[i]; if (v === 0) continue; const r = i * m; for (let j = 0; j < m; j++) out[j] += v * W[r + j]; } return out; }
  function mlpRun(w, pre, x, last) { let i = 0; while (w[pre + i + "w"]) { x = dense(x, w[pre + i + "w"], w[pre + i + "b"]); if (w[pre + (i + 1) + "w"]) for (let k = 0; k < x.length; k++) if (x[k] < 0) x[k] *= last === "relu" ? 0 : 0.1; i++; } return x; }
  const softmax = (a, T) => { T = T || 1; let m = -1e9; for (const v of a) m = Math.max(m, v); let s = 0; const o = Float32Array.from(a, (v) => { const e = Math.exp((v - m) / T); s += e; return e; }); for (let i = 0; i < o.length; i++) o[i] /= s; return o; };

  /* ---------- a small trainable network ---------- */
  const ACT = { relu: [(v) => (v > 0 ? v : 0), (v, y) => (v > 0 ? 1 : 0)], leaky: [(v) => (v > 0 ? v : 0.2 * v), (v) => (v > 0 ? 1 : 0.2)], tanh: [Math.tanh, (v, y) => 1 - y * y], sigmoid: [(v) => 1 / (1 + Math.exp(-v)), (v, y) => y * (1 - y)], linear: [(v) => v, () => 1] };
  class Net {
    constructor(sizes, act, out, seed) { this.sizes = sizes; this.act = act; this.out = out || "linear"; const r = rng(seed || 1); this.L = sizes.slice(1).map((m, k) => { const n = sizes[k], s = Math.sqrt((act === "relu" || act === "leaky" ? 2 : 1) / n), W = new Float32Array(n * m), z = () => new Float32Array(n * m), y = () => new Float32Array(m); for (let i = 0; i < W.length; i++) W[i] = r.n() * s; return { n, m, W, b: y(), gW: z(), gb: y(), mW: z(), vW: z(), mb: y(), vb: y(), z: y(), a: y() }; }); this.t = 0; }
    forward(x) { this.x = x; this.L.forEach((l, k) => { const f = ACT[k === this.L.length - 1 ? this.out : this.act][0], { n, m, W, b, z, a } = l; z.set(b); for (let i = 0; i < n; i++) { const v = x[i]; if (v) for (let j = 0, r = i * m; j < m; j++) z[j] += v * W[r + j]; } for (let j = 0; j < m; j++) a[j] = f(z[j]); x = a; }); return x; }
    // dOut: loss gradient at the output. Adds to stored gradients and returns the gradient at the input.
    backward(dOut) { let d = dOut; for (let k = this.L.length - 1; k >= 0; k--) { const l = this.L[k], f = ACT[k === this.L.length - 1 ? this.out : this.act][1], x = k ? this.L[k - 1].a : this.x, { n, m, W, gW, gb, z, a } = l, e = new Float32Array(m), p = new Float32Array(n); for (let j = 0; j < m; j++) { e[j] = d[j] * f(z[j], a[j]); gb[j] += e[j]; } for (let i = 0; i < n; i++) { let s = 0; for (let j = 0, r = i * m, v = x[i]; j < m; j++) { gW[r + j] += v * e[j]; s += W[r + j] * e[j]; } p[i] = s; } d = p; } return d; }
    step(lr, n, o) { o = o || {}; this.t++; const b1 = o.b1 == null ? 0.9 : o.b1, c1 = 1 - Math.pow(b1, this.t), c2 = 1 - Math.pow(0.999, this.t); for (const l of this.L) for (const [w, g, m, v, reg] of [[l.W, l.gW, l.mW, l.vW, 1], [l.b, l.gb, l.mb, l.vb, 0]]) for (let i = 0; i < w.length; i++) { let q = g[i] / n; g[i] = 0; if (reg && o.l2) q += o.l2 * w[i]; if (reg && o.l1) q += o.l1 * Math.sign(w[i]); if (o.sgd) { w[i] -= lr * q; continue; } m[i] = b1 * m[i] + (1 - b1) * q; v[i] = 0.999 * v[i] + 0.001 * q * q; w[i] -= (lr * (m[i] / c1)) / (Math.sqrt(v[i] / c2) + 1e-8); } }
    zero() { for (const l of this.L) { l.gW.fill(0); l.gb.fill(0); } }
  }
  // Two-dimensional toy datasets, points in roughly [-1, 1]
  const DATA = { moons: "Two moons", circles: "Circles", xor: "XOR", spiral: "Spiral", blobs: "Blobs" };
  function points(kind, n, noise, r, k) { const o = []; for (let i = 0; i < n; i++) { let c = i % (k || 2), x, y; if (kind === "moons") { const t = r() * Math.PI; [x, y] = c ? [0.5 - Math.cos(t), 0.25 - Math.sin(t)] : [Math.cos(t) - 0.0, Math.sin(t)]; x = (x - 0.25) * 0.62; y = (y - 0.12) * 0.62; if (c) { x += 0.31 * 0; } } else if (kind === "circles") { const t = r() * 6.283, R = c ? 0.3 : 0.78; x = R * Math.cos(t); y = R * Math.sin(t); } else if (kind === "xor") { x = r() * 1.7 - 0.85; y = r() * 1.7 - 0.85; x += Math.sign(x) * 0.07; y += Math.sign(y) * 0.07; c = x * y > 0 ? 1 : 0; } else if (kind === "spiral") { const q = Math.floor(i / 2) / (n / 2), t = q * 9 + (c ? Math.PI : 0); x = q * 0.92 * Math.cos(t); y = q * 0.92 * Math.sin(t); } else { const a = (6.283 * c) / (k || 2) + 0.5; x = 0.55 * Math.cos(a) + 0.12 * r.n(); y = 0.55 * Math.sin(a) + 0.12 * r.n(); } o.push([x + r.n() * noise, y + r.n() * noise, c]); } return o; }

  return { tools, mount, el, rng, col, rgb, clamp, gray, diverge, blit, json, bytes, weights, dense, mlpRun, softmax, Net, ACT, DATA, points, short, line, axes, esc };
})();
