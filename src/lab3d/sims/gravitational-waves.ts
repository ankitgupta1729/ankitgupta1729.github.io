import * as T from "three"; import { Stage, C, fix, V, TAU, Trail, tone } from "../stage"; import type { Get, Sim } from "../types";
// Two black holes in orbit lose energy to gravitational waves and spiral together. Inside, lengths are in units of GM/c² and times in
// GM/c³ (M = total mass), so one set of equations serves every mass. The orbit shrinks by the quadrupole formula
// da/dt = -(64/5) η / a³ (η = m1 m2 / M²), and the orbit turns at ω = a^(-3/2) (Kepler). The waves have twice the orbit's frequency.
// Real time runs far too fast to watch, so it is slowed down by a changing factor that the readings show.
const MSUN_S = 4.925e-6, MSUN_KM = 1.477, A0 = 12, AM = 2.2, K = 0.27, VW = 2.6, HS = 1 / 60, NH = 1400; // K: scene units per GM/c²; VW: wave speed in the scene
const ringTex = () => { const cv = document.createElement("canvas"); cv.width = cv.height = 128; const x = cv.getContext("2d")!, q = x.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, "rgba(0,0,0,0)"); q.addColorStop(0.6, "rgba(0,0,0,0)"); q.addColorStop(0.67, "rgba(190,215,255,.95)"); q.addColorStop(0.75, "rgba(120,150,255,.25)"); q.addColorStop(1, "rgba(60,80,200,0)"); x.fillStyle = q; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(cv); };
export default function (st: Stage, get: Get): Sim {
  st.view(0, 4.9, 10.6, 0, -0.2, 0, 3, 24); const g = st.root, bg = new T.Color(0x05071a); st.scene.background = bg; st.sun.intensity = 0.9; st.sun.castShadow = false;
  // The sheet stands for space. Its dents show each hole's pull; its ripples are the waves, drawn hugely exaggerated.
  const NR = 96, NS = 150, RMAX = 8.6, Y0 = -1.0, pos: number[] = [], idx: number[] = [], rr: number[] = [], ang: number[] = [];
  for (let i = 0; i <= NR; i++) for (let j = 0; j < NS; j++) { const r = RMAX * (i / NR) ** 1.1, t = (j / NS) * TAU; pos.push(r * Math.cos(t), 0, -r * Math.sin(t)); rr.push(r); ang.push(t); }
  for (let i = 0; i < NR; i++) for (let j = 0; j < NS; j++) { const a0 = i * NS + j, a1 = i * NS + ((j + 1) % NS), b0 = a0 + NS, b1 = a1 + NS; idx.push(a0, b0, a1, a1, b0, b1); }
  const sg = new T.BufferGeometry(); sg.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); sg.setIndex(idx); const sp = sg.attributes.position as T.BufferAttribute, nv = sp.count, col = new Float32Array(nv * 3); sg.setAttribute("color", new T.BufferAttribute(col, 3));
  const sheet = new T.Mesh(sg, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide })); sheet.position.y = Y0; g.add(sheet);
  const tex = ringTex(), hole = (to: T.Object3D) => { const o = new T.Group(); const b = new T.Mesh(new T.SphereGeometry(1, 40, 24), new T.MeshBasicMaterial({ color: 0x000000 })); const r = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); r.scale.setScalar(3.4); o.add(b, r); to.add(o); return o; };
  const h1 = hole(g), h2 = hole(g), hf = hole(g); const t1 = new Trail(110, C.gold, g), t2 = new Trail(110, C.sky, g);
  // The signal a detector would record: wave height against time, scrolling.
  const NW = 320, wl = new T.Line(new T.BufferGeometry().setFromPoints(Array.from({ length: NW }, () => V())), new T.LineBasicMaterial({ color: C.coral })); wl.frustumCulled = false; g.add(wl);
  const axis = new T.Line(new T.BufferGeometry().setFromPoints([V(-4, 1.9, -5), V(4, 1.9, -5)]), new T.LineBasicMaterial({ color: 0x3a4690 })); g.add(axis);
  const sig = new T.Object3D(); sig.position.set(-4.6, 2.5, -5); g.add(sig); const dent = new T.Object3D(); dent.position.set(5.4, Y0 + 0.2, 3.4); g.add(dent);
  const on = () => get<boolean>("labels"); const l1 = st.label("", h1, () => on() && h1.visible), l2 = st.label("", h2, () => on() && h2.visible); st.label("Merged black hole", hf, () => on() && hf.visible); st.label("What a detector records", sig, on); st.label("Ripples in space, exaggerated", dent, on);
  // History of the orbit, so that each point of the sheet can show the wave that left the centre r / v seconds ago.
  const hPh = new Float64Array(NH), hAm = new Float32Array(NH); let hn = 0, acc = 0;
  let a = A0, ph = 0, phase: "in" | "ring" | "rest" = "in", tr = 0, rate = 0.5, slow = 1, beep = 0, tReal = 0, wob = 0;
  const M = () => get("m1") + get("m2"), eta = () => (get("m1") * get("m2")) / M() ** 2, rev = (x: number) => 0.45 * (A0 / x) ** 0.8;
  const spin = () => { const e = eta(); return Math.min(0.95, 2 * Math.sqrt(3) * e - 3.87 * e * e); }, erad = () => 0.048 * (4 * eta()) ** 2;
  const fRing = () => { const Mf = M() * (1 - erad()); return (1 / (TAU * Mf * MSUN_S)) * (1 - 0.63 * (1 - spin()) ** 0.3); };
  const amp = () => (phase === "in" ? (6 * eta()) / a : (6 * eta() / AM) * Math.exp(-tr / 0.55));
  const start = () => { a = A0; ph = 0; phase = "in"; tr = 0; hn = 0; acc = 0; tReal = 0; hPh.fill(0); hAm.fill(0); t1.wipe(); t2.wipe(); };
  const look = (back: number) => { const k = hn - 1 - back / HS; if (k < 0 || hn === 0) return [0, 0]; const i = Math.floor(k), f = k - i, j = ((i % NH) + NH) % NH, j2 = (j + 1) % NH; if (hn - 1 - i >= NH - 1) return [0, 0]; return [hPh[j] + (hPh[j2] - hPh[j]) * f, hAm[j] + (hAm[j2] - hAm[j]) * f]; };
  const place = () => {
    const m1 = get("m1"), m2 = get("m2"), Mt = m1 + m2, s1 = K * 2 * (m1 / Mt), s2 = K * 2 * (m2 / Mt), x1 = (a * m2) / Mt, x2 = (-a * m1) / Mt, c = Math.cos(ph), s = Math.sin(ph);
    const inn = phase === "in"; h1.visible = h2.visible = inn; hf.visible = !inn; h1.scale.setScalar(s1); h2.scale.setScalar(s2);
    h1.position.set(K * x1 * c, Y0 + s1 - (0.5 * m1) / Mt / Math.sqrt(0.2), -K * x1 * s); h2.position.set(K * x2 * c, Y0 + s2 - (0.5 * m2) / Mt / Math.sqrt(0.2), -K * x2 * s); hf.position.y = Y0 + K * 2 * (1 - erad()) - 0.5 / Math.sqrt(0.2); const Rf = K * 2 * (1 - erad()), w = 1 + 0.18 * Math.exp(-tr / 0.55) * Math.cos(2 * ph); hf.scale.set(Rf * w, Rf, Rf / w); hf.rotation.y = ph;
    l1.textContent = fix(m1, 0) + " Suns"; l2.textContent = fix(m2, 0) + " Suns";
    // The sheet: a dent under each hole and the outgoing waves.
    const R1 = h1.position, R2 = h2.position, MF = 1 - erad();
    for (let i = 0; i <= NR; i++) {
      const r = rr[i * NS], [p, A] = look(r / VW), wa = (A / Math.sqrt(r * r + 1.4)) * 1.3, fade = Math.max(0, Math.min(1, (RMAX - r) / 2.4));
      for (let j = 0; j < NS; j++) {
        const k = i * NS + j, x = sp.getX(k), z = sp.getZ(k), yw = wa * Math.cos(2 * (ang[k] - p)) * fade;
        const yd = inn ? (0.5 * m1) / Mt / Math.sqrt((x - R1.x) ** 2 + (z - R1.z) ** 2 + 0.2) + (0.5 * m2) / Mt / Math.sqrt((x - R2.x) ** 2 + (z - R2.z) ** 2 + 0.2) : (0.5 * MF) / Math.sqrt(r * r + 0.2);
        sp.setY(k, yw - yd * fade); const c = Math.max(-1, Math.min(1, yw * 2.2)), lit = fade * (0.55 + 0.45 * c) / (1 + yd * fade * 1.2), hi = Math.max(0, c) * fade;
        col[k * 3] = bg.r + 0.06 * lit + 0.42 * hi; col[k * 3 + 1] = bg.g + 0.1 * lit + 0.4 * hi; col[k * 3 + 2] = bg.b + 0.36 * lit + 0.38 * hi;
      }
    }
    sp.needsUpdate = true; (sg.attributes.color as T.BufferAttribute).needsUpdate = true;
    const wp = wl.geometry.attributes.position as T.BufferAttribute; for (let i = 0; i < NW; i++) { const back = ((NW - 1 - i) / (NW - 1)) * 6, [p, A] = look(back); wp.setXYZ(i, -4 + (8 * i) / (NW - 1), 1.9 + A * 2.6 * Math.cos(2 * p), -5); } wp.needsUpdate = true;
  };
  const fGw = () => (phase === "in" ? a ** -1.5 / Math.PI / (M() * MSUN_S) : fRing());
  place();
  return {
    frame(dt) {
      if (!dt) return; const d = dt * get("pace"); if (!d) return; const e = eta();
      if (phase === "in") {
        // Real time passes at slow-motion speed: the screen shows `rate` turns a second.
        rate = rev(a); const w = a ** -1.5, dtau = (d * rate * TAU) / w; let left = dtau; while (left > 0) { const step = Math.min(left, (0.02 * a ** 4) / ((64 / 5) * e)); a -= ((64 / 5) * e * step) / a ** 3; left -= step; if (a <= AM) break; }
        slow = w / TAU / (M() * MSUN_S) / rate; tReal += dtau * M() * MSUN_S; ph += d * rate * TAU; if (a <= AM) { a = AM; phase = "ring"; tr = 0; wob = fRing() / (AM ** -1.5 / TAU / (M() * MSUN_S)) / 2; }
        t1.add(h1.position.clone()); t2.add(h2.position.clone());
      } else { tr += d; ph += d * rate * TAU * Math.min(wob, 1.05); if (tr > 1.2) { t1.wipe(); t2.wipe(); } if (phase === "ring" && tr > 3) phase = "rest"; if (tr > 6) start(); }
      acc += d; while (acc >= HS) { acc -= HS; const j = hn % NH; hPh[j] = ph; hAm[j] = amp(); hn++; }
      if (get<boolean>("sound") && phase !== "rest" && (beep -= dt) <= 0) { beep = 0.32; const f = fGw(); if (f >= 15 && f < 3000) tone(Math.max(40, f), phase === "in" ? 0.05 + 0.1 * (A0 - a) / A0 : 0.12 * Math.exp(-tr)); }
      place();
    },
    change(id) { if (id === "m1" || id === "m2") start(); place(); },
    press() { start(); place(); },
    read() {
      const Mt = M(), tl = phase === "in" ? ((5 / 256) * (a ** 4 - AM ** 4) / eta()) * Mt * MSUN_S : 0, ms = (s: number) => (s >= 1 ? fix(s, 2) + " s" : fix(s * 1000, 0) + " ms");
      const Mc = (get("m1") * get("m2")) ** 0.6 / Mt ** 0.2;
      if (phase === "in") return [["Wave frequency", fix(fGw(), fGw() < 100 ? 1 : 0) + " Hz"], ["Distance between them", fix(a * Mt * MSUN_KM, 0) + " km"], ["Time left before they merge", ms(tl)], ["Speed of the lighter hole", fix((Math.sqrt(1 / a) * 100 * Math.max(get("m1"), get("m2"))) / Mt, 0) + "% of light speed"], ["Shown slowed down", "about " + (slow > 100 ? Math.round(slow / 10) * 10 : Math.round(slow)) + " times"]];
      return [["Merged black hole", fix(Mt * (1 - erad()), 1) + " Suns, spin " + fix(spin(), 2)], ["Energy carried off as waves", fix(Mt * erad(), 1) + " Suns' worth (E = mc²)"], ["Ringing at", fix(fRing(), 0) + " Hz"], ["Chirp mass", fix(Mc, 1) + " Suns"]];
    },
  };
}
