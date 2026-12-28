import * as T from "three"; import { Stage, C, mat, metal, mesh, box, rod, empty, fix, V } from "../stage"; import type { Get, Sim } from "../types";
// A + B -> AB in a flask kept at a set temperature. Molecules move and collide as hard spheres with speeds from the
// Maxwell-Boltzmann spread; an A-B collision reacts only if its energy along the line between centres beats the barrier.
// The box uses a barrier 5 times smaller (in units of kT) so that reactions are frequent enough to watch;
// the readings for k and for the share of energetic collisions use the real Arrhenius equation.
const R = 8.314, SCALE = 5, DH = 30, BX = 2.2, BY = 1.45, BZ = 1.45, RA = 0.12, RP = 0.16, MAXN = 150, CAT = 0.55;
type Mol = { p: T.Vector3; v: T.Vector3; k: 0 | 1 | 2; q: T.Quaternion; w: T.Vector3 };
export default function (st: Stage, get: Get): Sim {
  const g = st.root; st.floor(0, 11); st.view(0, 3.2, 12.6, 0, 1.75, 0, 4, 24); const CY = 1.85;
  // The flask: a glass box on a heated water bath.
  const glass = mat(0xbfd8ff, { transparent: true, opacity: 0.1, roughness: 0.05, metalness: 0, depthWrite: false, side: T.BackSide }); mesh(new T.BoxGeometry(2 * BX + 0.1, 2 * BY + 0.1, 2 * BZ + 0.1), glass, g, 0, CY, 0).castShadow = false;
  const fr = metal(0x9aa3b8); for (const sx of [-1, 1]) for (const sy of [-1, 1]) { rod(V(-BX - 0.05, CY + sy * (BY + 0.05), sx * (BZ + 0.05)), V(BX + 0.05, CY + sy * (BY + 0.05), sx * (BZ + 0.05)), 0.025, fr, g); rod(V(sx * (BX + 0.05), CY - BY - 0.05, sy * (BZ + 0.05)), V(sx * (BX + 0.05), CY + BY + 0.05, sy * (BZ + 0.05)), 0.025, fr, g); rod(V(sx * (BX + 0.05), CY + sy * (BY + 0.05), -BZ - 0.05), V(sx * (BX + 0.05), CY + sy * (BY + 0.05), BZ + 0.05), 0.025, fr, g); }
  const bathM = mat(0x5b74ff, { emissive: 0x5b74ff, emissiveIntensity: 0.4, roughness: 0.3 }); const bath = mesh(box(2 * BX + 0.6, 0.3, 2 * BZ + 0.6, 0.08), bathM, g, 0, 0.15, 0); mesh(box(2 * BX + 0.8, 0.06, 2 * BZ + 0.8, 0.03), metal(0x5d6680), g, 0, 0.03, 0);
  // Molecules: A blue, B gold, the product AB green, the two joined.
  const sg = new T.SphereGeometry(1, 18, 12), mA = mat(C.blue, { roughness: 0.3 }), mB = mat(C.gold, { roughness: 0.3 });
  const iA = new T.InstancedMesh(sg, mA, MAXN), iB = new T.InstancedMesh(sg, mB, MAXN), pA = new T.InstancedMesh(sg, mat(C.green, { roughness: 0.3 }), MAXN), pB = new T.InstancedMesh(sg, mat(0x9be26b, { roughness: 0.3 }), MAXN); for (const m of [iA, iB, pA, pB]) { m.frustumCulled = false; g.add(m); }
  const flash = Array.from({ length: 10 }, () => { const o = new T.Mesh(new T.SphereGeometry(1, 16, 10), new T.MeshBasicMaterial({ color: 0xfff2b0, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending })); o.visible = false; g.add(o); return { o, t: 9 }; }); let fl = 0;
  // Left panel: how the molecules' energies are spread. Right panel: the energy hill the reaction has to climb.
  const panel = (x: number) => { const p = new T.Group(); p.position.set(x, 0.6, -0.4); g.add(p); mesh(box(2.9, 3.3, 0.08, 0.08), mat(0x1a2052, { roughness: 0.6 }), p, 0, 1.55, -0.06); rod(V(0, -0.6, -0.12), V(0, 0, -0.12), 0.05, metal(0x6d7690), p); return p; };
  const left = panel(-4.45), right = panel(4.45); const HW = 1.2, HB = 0.25, HH = 2.6, NB = 20, EMAX = 10;
  const hist = new T.InstancedMesh(new T.BoxGeometry(1, 1, 0.06).translate(0, 0.5, 0), mat(0xffffff, { roughness: 0.4 }), NB); hist.frustumCulled = false; left.add(hist);
  rod(V(-HW, HB, 0.02), V(HW, HB, 0.02), 0.012, mat(C.white), left); rod(V(-HW, HB, 0.02), V(-HW, HB + HH, 0.02), 0.012, mat(C.white), left);
  const bar = mesh(new T.BoxGeometry(0.03, HH, 0.03), mat(C.red, { emissive: C.red, emissiveIntensity: 0.5 }), left, 0, HB + HH / 2, 0.04); const curveG = new T.Group(); left.add(curveG); const hillG = new T.Group(); right.add(hillG);
  const anc = (p: T.Object3D, x: number, y: number, z = 0.05) => { const o = new T.Object3D(); o.position.set(x, y, z); p.add(o); return o; };
  const L = (t: string, o: T.Object3D, mid = false) => st.label(t, o, () => get<boolean>("labels"), mid);
  L("Energies of the molecules", anc(left, 0, 3.05)); L("Fast enough to react", anc(left, 0.6, 2.4)); L("Energy hill of the reaction", anc(right, 0, 3.05)); const catL = anc(right, 0, 0), barL = anc(right, 0, 0); L("Energy barrier", barL); st.label("With catalyst", catL, () => get<boolean>("labels") && get<boolean>("cat")); L("A + B", anc(right, -0.95, 1.05)); L("AB + heat", anc(right, 0.95, 0.3)); L("Water bath sets the temperature", anc(bath, 0, 0.1, 1.9));
  const la = new T.Object3D(), lb = new T.Object3D(), lp = new T.Object3D(); g.add(la, lb, lp); L("A", la); L("B", lb); L("AB", lp);
  let mols: Mol[] = [], made = 0, times: number[] = [], t = 0;
  const kT = () => get("temp") / 300, ea = () => get("ea") * (get<boolean>("cat") ? CAT : 1), estar = () => (ea() * 1000) / (R * 300 * SCALE);
  const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.2832 * Math.random());
  const reset = () => { const n = get("n"), s = Math.sqrt(kT()); mols = []; made = 0; times = []; for (let i = 0; i < 2 * n; i++) { const p = V((Math.random() * 2 - 1) * (BX - RA), CY + (Math.random() * 2 - 1) * (BY - RA), (Math.random() * 2 - 1) * (BZ - RA)); mols.push({ p, v: V(gauss() * s, gauss() * s, gauss() * s), k: (i % 2) as 0 | 1, q: new T.Quaternion(), w: V() }); } };
  const hill = () => {
    empty(hillG); const sc = 1 / 40, base = 1.05, prof = (x: number, e: number) => -DH * (0.5 + 0.5 * Math.tanh(3 * x)) + (e + DH / 2) * Math.exp(-((x / 0.38) ** 2));
    const line = (e: number, c: number, r: number) => { const pts: T.Vector3[] = []; for (let i = 0; i <= 60; i++) { const x = -1.2 + (2.4 * i) / 60; pts.push(V(x, base + prof(x, e) * sc, 0.03)); } mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 120, r, 8), mat(c, { emissive: c, emissiveIntensity: 0.4 }), hillG); };
    const cat = get<boolean>("cat"); line(get("ea"), cat ? 0x8a90b0 : C.coral, cat ? 0.015 : 0.03); if (cat) line(get("ea") * CAT, C.green, 0.03);
    barL.position.set(0, base + get("ea") * sc + 0.1, 0.05); catL.position.set(0.0, base + get("ea") * CAT * sc - 0.18, 0.05); catL.visible = cat;
    const e0 = get("ea") * (cat ? CAT : 1); rod(V(0, base, 0.03), V(0, base + e0 * sc, 0.03), 0.01, mat(C.white), hillG);
    // Left panel: the theoretical Maxwell-Boltzmann spread of energies for this temperature.
    empty(curveG); const kt = kT(), n = mols.length, bw = EMAX / NB, pts: T.Vector3[] = []; for (let i = 0; i <= 80; i++) { const E = (EMAX * i) / 80, f = 2 * Math.sqrt(E / Math.PI) * kt ** -1.5 * Math.exp(-E / kt) * n * bw; pts.push(V(-HW + (2 * HW * E) / EMAX, HB + Math.min(HH, f * hs), 0.05)); }
    mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 160, 0.014, 6), mat(C.white, { emissive: C.white, emissiveIntensity: 0.3 }), curveG); bar.position.x = -HW + (2 * HW * Math.min(EMAX, estar())) / EMAX;
  };
  let hs = 1; const setHs = () => { const n = 2 * get("n"); hs = HH / (n * 0.3); }; // so the tallest bin fills most of the panel
  const M = new T.Matrix4(), S = V(), P = V(), Q = new T.Quaternion(), d = V(), dv = V(), qq = new T.Quaternion(), col = new T.Color(), lo = new T.Color(C.sky), hi = new T.Color(C.coral);
  const step = (h: number) => {
    const es = estar(); for (const m of mols) { m.p.addScaledVector(m.v, h); const r = m.k === 2 ? RP : RA; for (const [ax, lim] of [["x", BX], ["y", BY], ["z", BZ]] as const) { const c = ax === "y" ? CY : 0; if (m.p[ax] - c > lim - r && m.v[ax] > 0) m.v[ax] *= -1; if (m.p[ax] - c < -lim + r && m.v[ax] < 0) m.v[ax] *= -1; } if (m.k === 2) { qq.setFromAxisAngle(d.copy(m.w).normalize(), m.w.length() * h); m.q.premultiply(qq); } }
    const dead = new Set<Mol>();
    for (let i = 0; i < mols.length; i++) { const a = mols[i]; if (dead.has(a)) continue; for (let j = i + 1; j < mols.length; j++) { const b = mols[j]; if (dead.has(b)) continue; const rr = (a.k === 2 ? RP : RA) + (b.k === 2 ? RP : RA); d.subVectors(b.p, a.p); const dd = d.lengthSq(); if (dd > rr * rr || dd < 1e-9) continue; d.multiplyScalar(1 / Math.sqrt(dd)); const vn = dv.subVectors(a.v, b.v).dot(d); if (vn <= 0) continue;
      if (a.k + b.k === 1 && 0.25 * vn * vn > es) { const mid = V().addVectors(a.p, b.p).multiplyScalar(0.5), v = V().addVectors(a.v, b.v).multiplyScalar(0.5); dead.add(a); dead.add(b); mols.push({ p: mid, v, k: 2, q: new T.Quaternion().setFromUnitVectors(V(1, 0, 0), d), w: V(gauss(), gauss(), gauss()).multiplyScalar(2) }); made++; times.push(t); const f = flash[fl++ % flash.length]; f.o.position.copy(mid); f.t = 0; break; }
      const ma = a.k === 2 ? 2 : 1, mb = b.k === 2 ? 2 : 1, jn = (2 * vn) / (1 / ma + 1 / mb); a.v.addScaledVector(d, -jn / ma); b.v.addScaledVector(d, jn / mb); } }
    if (dead.size) mols = mols.filter((m) => !dead.has(m));
  };
  const draw = () => {
    const c = [0, 0, 0, 0]; let fa = false, fb = false, fp = false;
    for (const m of mols) {
      if (m.k === 2) { for (const [im, off] of [[pA, -0.09], [pB, 0.09]] as const) { P.set(off, 0, 0).applyQuaternion(m.q).add(m.p); S.setScalar(RA * 1.02); M.compose(P, Q, S); im.setMatrixAt(c[im === pA ? 2 : 3]++, M); } if (!fp) { lp.position.copy(m.p); fp = true; } }
      else { S.setScalar(RA); M.compose(m.p, Q, S); (m.k ? iB : iA).setMatrixAt(c[m.k]++, M); if (m.k === 0 && !fa) { la.position.copy(m.p); fa = true; } if (m.k === 1 && !fb) { lb.position.copy(m.p); fb = true; } }
    }
    [iA, iB, pA, pB].forEach((m, k) => { m.count = c[k]; m.instanceMatrix.needsUpdate = true; }); la.visible = fa; lb.visible = fb; lp.visible = fp;
    const bins = new Array(NB).fill(0); for (const m of mols) { const e = 0.5 * (m.k === 2 ? 2 : 1) * m.v.lengthSq(); bins[Math.min(NB - 1, Math.floor(e / (EMAX / NB)))]++; }
    const es = estar(); for (let i = 0; i < NB; i++) { const x0 = -HW + (2 * HW * i) / NB; P.set(x0 + HW / NB, HB, 0.03); S.set((2 * HW) / NB * 0.85, Math.max(0.001, Math.min(HH, bins[i] * hs)), 1); M.compose(P, Q, S); hist.setMatrixAt(i, M); hist.setColorAt(i, col.copy((i + 0.5) * (EMAX / NB) > es ? hi : lo)); }
    hist.instanceMatrix.needsUpdate = true; if (hist.instanceColor) hist.instanceColor.needsUpdate = true;
  };
  const tint = () => { const k = (get("temp") - 200) / 600; bathM.color.setRGB(0.35 + 0.6 * k, 0.45 - 0.1 * k, 1 - 0.75 * k); bathM.emissive.copy(bathM.color); };
  setHs(); reset(); hill(); tint(); draw();
  return {
    frame(dt) {
      if (dt > 0) {
        t += dt; const sub = 3, h = dt / sub; for (let s = 0; s < sub; s++) step(h);
        let ke = 0, dof = 0; for (const m of mols) { ke += 0.5 * (m.k === 2 ? 2 : 1) * m.v.lengthSq(); dof += 3; } const cur = (2 * ke) / dof, lam = Math.sqrt(1 + (dt / 0.4) * (kT() / Math.max(1e-6, cur) - 1)); for (const m of mols) m.v.multiplyScalar(lam);
        while (times.length && times[0] < t - 3) times.shift();
        for (const f of flash) { f.t += dt; f.o.visible = f.t < 0.4; if (f.o.visible) { f.o.scale.setScalar(0.1 + f.t * 0.9); (f.o.material as T.MeshBasicMaterial).opacity = 0.8 * (1 - f.t / 0.4); } }
      }
      draw();
    },
    read() {
      const nA = mols.filter((m) => m.k === 0).length, nB = mols.filter((m) => m.k === 1).length, Tk = get("temp"), E = ea() * 1000, rel = Math.exp((-E / R) * (1 / Tk - 1 / 300)) * (get<boolean>("cat") ? Math.exp(((get("ea") * 1000) * (1 - CAT)) / (R * 300)) : 1), share = Math.exp(-E / (R * Tk));
      const big = (x: number) => (x < 1e3 ? x.toPrecision(3).replace(/\.0+$/, "") : x < 1e6 ? fix(x / 1e3, 1) + " thousand" : x < 1e9 ? fix(x / 1e6, 1) + " million" : x < 1e12 ? fix(x / 1e9, 1) + " billion" : x.toExponential(1).replace("e+", " × 10^"));
      const k300 = Math.exp((-get("ea") * 1000) / (R * Tk)) / Math.exp((-get("ea") * 1000) / (R * 300));
      return [["Molecules left: A and B", `${nA} and ${nB}`], ["AB made", `${made}  (${fix(times.length / Math.min(3, Math.max(0.5, t)), 1)} a second now)`], ["Real rate constant k, compared with 300 K and no catalyst", "× " + big(get<boolean>("cat") ? rel : k300)], ["Real share of collisions with enough energy", "1 in " + big(1 / share)]];
    },
    change(id) { if (id === "n") { setHs(); reset(); } if (id === "temp") tint(); hill(); },
    press(id) { if (id === "again") { reset(); hill(); } },
  };
}
