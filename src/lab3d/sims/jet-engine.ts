import * as T from "three"; import { Stage, C, mat, metal, mesh, empty, fix, V, TAU } from "../stage"; import type { Get, Sim } from "../types";
// A cut-away two-spool turbofan. The gas at each station comes from a simple Brayton-cycle calculation with typical
// component efficiencies; thrust from the momentum of the two jets. The engine's axis is x, air flows from left to right.
type Pt = [number, number][];
const at = (p: Pt, x: number) => { if (x <= p[0][0]) return p[0][1]; for (let i = 1; i < p.length; i++) if (x <= p[i][0]) { const t = (x - p[i - 1][0]) / (p[i][0] - p[i - 1][0]); return p[i - 1][1] + t * (p[i][1] - p[i - 1][1]); } return p[p.length - 1][1]; };
const HUB: Pt = [[-2.78, 0], [-2.55, 0.25], [-2.3, 0.42], [-2.0, 0.44], [-1.4, 0.42], [0, 0.38], [0.08, 0.3], [0.72, 0.3], [0.8, 0.4], [1.05, 0.4], [1.9, 0.38], [2.6, 0.15], [3.0, 0.02]];
const CASE: Pt = [[-2.0, 0.62], [-1.4, 0.58], [0, 0.46], [0.08, 0.55], [0.72, 0.55], [0.8, 0.5], [1.05, 0.53], [1.9, 0.68], [2.6, 0.5]];
const COWL: Pt = [[-2.02, 0.63], [-1.0, 0.76], [0.7, 0.74], [2.6, 0.52]];
const NAC_IN: Pt = [[-3.05, 1.3], [-2.6, 1.26], [-2.0, 1.25], [0, 1.15], [0.7, 1.0], [3.6, 0.92]];
const NAC_OUT: Pt = [[-3.05, 1.3], [-2.85, 1.42], [-2.4, 1.47], [-1.2, 1.48], [0, 1.32], [0.7, 1.02]];
export default function (st: Stage, get: Get): Sim {
  st.view(2.6, 2.0, 9.2, 0, 0.45, 0, 3.5, 22); const g = st.root, eng = new T.Group(); g.add(eng); st.floor(-1.9, 9);
  const HALF = Math.PI * 1.5, cut = (p: [number, number][], m: T.Material, seg = 72) => { const o = mesh(new T.LatheGeometry(p.map(([x, r]) => new T.Vector2(r, x)), seg, 0, HALF), m, eng); o.rotation.z = -Math.PI / 2; return o; };
  const ds = { side: T.DoubleSide };
  // Nacelle: outer skin and inner wall joined at the lip and the trailing edge, so it reads as a solid ring.
  const nac: [number, number][] = []; for (let x = 0.7; x >= -3.05; x -= 0.05) nac.push([x, at(NAC_OUT, x)]); for (let i = 1; i <= 8; i++) { const a = Math.PI / 2 + (i / 8) * Math.PI; nac.push([-3.05 + Math.cos(a) * 0.1 + 0.0, 1.36 + Math.sin(a) * 0.06]); } for (let x = -3.0; x <= 0.7; x += 0.05) nac.push([x, at(NAC_IN, x)]);
  cut(nac, mat(0xe9ecf3, { roughness: 0.35, metalness: 0.2, ...ds }));
  const cowl: [number, number][] = []; for (let x = -2.02; x <= 2.6; x += 0.05) cowl.push([x, at(COWL, x)]); for (let x = 2.6; x >= -2.0; x -= 0.05) cowl.push([x, at(CASE, x) + 0.005]); cut(cowl, mat(0xc4cad6, { roughness: 0.4, metalness: 0.5, ...ds }));
  const hub: [number, number][] = []; for (let x = -2.0; x <= 3.0; x += 0.05) hub.push([x, at(HUB, x) - 0.005]); cut(hub, metal(0x8790a4, ds));
  const spin = new T.Group(); eng.add(spin); const sp: T.Vector2[] = []; for (let i = 0; i <= 16; i++) { const x = -2.78 + (i / 16) * 0.78; sp.push(new T.Vector2(at(HUB, x), x)); } const cone = mesh(new T.LatheGeometry(sp, 40), metal(0x4a5168, { roughness: 0.25 }), spin); cone.rotation.z = -Math.PI / 2;
  // Combustor: a glowing ring where fuel burns.
  const burn = mat(0xff8a3d, { emissive: 0xff5a1f, emissiveIntensity: 1, roughness: 0.6, ...ds }), comb: [number, number][] = []; for (let i = 0; i <= 24; i++) { const a = (i / 24) * TAU; comb.push([0.4 + Math.cos(a) * 0.3, 0.425 + Math.sin(a) * 0.09]); } cut(comb, burn, 64);
  // Blades: one twisted plate, copied round the axis with instancing.
  const blade = (chord: number, span: number, twistHub: number, twistTip: number, sweep = 0, su = 4, sv = 10) => { const p = new T.PlaneGeometry(1, 1, su, sv), a = p.attributes.position as T.BufferAttribute; for (let i = 0; i < a.count; i++) { const u = a.getX(i) * chord * (1 - a.getY(i) * 0.15 - 0.075), v = a.getY(i) + 0.5, tw = (twistHub + (twistTip - twistHub) * v) * Math.PI / 180, y = v * span; a.setXYZ(i, u * Math.cos(tw) + sweep * v * v, y, u * Math.sin(tw) + Math.sin((a.getX(i) + 0.5) * Math.PI) * chord * 0.04); } p.computeVertexNormals(); return p; };
  const M = new T.Matrix4(), Q = new T.Quaternion(), X = V(1, 0, 0);
  const rows = (to: T.Object3D, list: [number, number, number, number][], color: number, tw: [number, number]) => { const tot = list.reduce((s, r) => s + r[3], 0), geo = blade(1, 1, tw[0], tw[1], 0, 2, 2), im = new T.InstancedMesh(geo, metal(color, { side: T.DoubleSide, roughness: 0.3 }), tot); let k = 0; for (const [x, chord, , n] of list) { const r0 = at(HUB, x), r1 = at(CASE, x), span = r1 - r0 - 0.01; for (let i = 0; i < n; i++) { Q.setFromAxisAngle(X, (i / n) * TAU); M.compose(V(x, 0, 0), Q, V(chord, span, chord)); M.multiply(new T.Matrix4().makeTranslation(0, r0 / span, 0)); im.setMatrixAt(k++, M); } } im.castShadow = false; to.add(im); return im; };
  const lp = new T.Group(), hp = new T.Group(); eng.add(lp, hp);
  const fan = new T.InstancedMesh(blade(0.42, 0.82, 62, 18, 0.06), metal(0x9ba4b8, { side: T.DoubleSide, roughness: 0.28 }), 22); for (let i = 0; i < 22; i++) { Q.setFromAxisAngle(X, (i / 22) * TAU); M.compose(V(-2.3, 0, 0), Q, V(1, 1, 1)); M.multiply(new T.Matrix4().makeTranslation(0, 0.42, 0)); fan.setMatrixAt(i, M); } fan.castShadow = true; lp.add(fan);
  const booster: [number, number, number, number][] = [[-1.85, 0.09, 0, 30], [-1.68, 0.08, 0, 30], [-1.52, 0.08, 0, 30]], hpc: [number, number, number, number][] = []; for (let i = 0; i < 9; i++) hpc.push([-1.25 + i * 0.135, 0.07 - i * 0.003, 0, 36]);
  const hpt: [number, number, number, number][] = [[0.86, 0.08, 0, 40], [0.99, 0.08, 0, 40]], lpt: [number, number, number, number][] = []; for (let i = 0; i < 5; i++) lpt.push([1.15 + i * 0.16, 0.09, 0, 40]);
  rows(lp, [...booster, ...lpt], 0x9aa3b8, [50, 40]); rows(hp, [...hpc, ...hpt], 0xd9b98a, [50, 40]); rows(eng, [...booster, ...hpc, ...hpt, ...lpt].map(([x, c, s, n]) => [x + c * 0.9, c * 0.8, s, n]), 0x6f778c, [-45, -35]);
  mesh(new T.CylinderGeometry(0.05, 0.05, 4.6, 16), metal(0x5d657a), lp, 0.1).rotation.z = Math.PI / 2;
  // Air: one instanced dot per parcel, coloured by its temperature.
  const NB = 520, NC = 260, dots = new T.InstancedMesh(new T.SphereGeometry(0.022, 6, 4), new T.MeshBasicMaterial({ color: 0xffffff }), NB + NC); dots.frustumCulled = false; g.add(dots);
  const par = Array.from({ length: NB + NC }, (_, i) => ({ core: i >= NB, x: -3.6 + Math.random() * 7.2, f: 0.12 + Math.random() * 0.76, a: Math.random() * TAU }));
  // Pressure and temperature along the engine, drawn above it.
  const chart = new T.Group(); chart.position.y = 1.75; g.add(chart); const base = mesh(new T.BoxGeometry(6.6, 0.012, 0.012), new T.MeshBasicMaterial({ color: 0x8890b0 }), chart, -0.1, 0, 0); base.castShadow = false; const pL = new T.Object3D(), tL = new T.Object3D(); chart.add(pL, tL); st.label("Pressure", pL, () => get<boolean>("labels")); st.label("Temperature", tL, () => get<boolean>("labels"));
  const names: [string, number, number][] = [["Fan", -2.3, 1.3], ["Compressor", -0.7, 0.62], ["Combustor", 0.4, 0.62], ["Turbine", 1.45, 0.72], ["Nozzle", 2.7, 0.45], ["Bypass air", 0.3, 0.98]]; for (const [n, x, r] of names) { const o = new T.Object3D(); o.position.set(x, r * 0.72, r * 0.72); eng.add(o); st.label(n, o, () => get<boolean>("labels")); }
  let cyc = { st: [] as [number, number, number][], F: 0, fuel: 0, T4: 0, m: 0, bpr: 0, ok: true, v9: 0, v19: 0, n: 0 }; let a1 = 0, a2 = 0;
  const cycle = () => {
    const thr = get("throttle") / 100, cruise = get<string>("flight") === "cruise", bpr = get("bpr"), cpc = 1005, cph = 1150, gh = 1.33, ec = 0.88, ef = 0.92, et = 0.92, k = 0.2857, kh = (gh - 1) / gh;
    const T0 = cruise ? 216.65 : 288.15, p0 = cruise ? 22.63 : 101.325, M0 = cruise ? 0.8 : 0, V0 = M0 * Math.sqrt(1.4 * 287 * T0), T2 = T0 * (1 + 0.2 * M0 * M0), p2 = p0 * (1 + 0.2 * M0 * M0) ** 3.5;
    const fpr = 1 + 0.5 * thr * thr, opr = 1 + 39 * thr ** 1.5, T4 = 900 + ((cruise ? 1550 : 1800) - 900) * thr;
    const T13 = T2 * (1 + (fpr ** k - 1) / ef), p13 = p2 * fpr, T3 = T2 * (1 + (opr ** k - 1) / ec), p3 = p2 * opr, p4 = 0.95 * p3, f = (cph * T4 - cpc * T3) / (0.99 * 43e6 - cph * T4);
    const dHP = (cpc * (T3 - T13)) / ((1 + f) * cph), dLP = (cpc * (T13 - T2) * (1 + bpr)) / ((1 + f) * cph), T45 = T4 - dHP, T5 = T45 - dLP, p45 = p4 * ((T4 - dHP / et) / T4) ** (1 / kh), p5 = p45 * Math.max(0.01, (T45 - dLP / et) / T45) ** (1 / kh);
    const m = 500 * thr * (p2 / 101.325) / Math.sqrt(T2 / 288.15), mc = m / (1 + bpr), mb = m - mc, ok = p5 > p0 * 1.02 && T45 - dLP / et > 0;
    const v9 = ok ? Math.sqrt(2 * cph * T5 * 0.98 * (1 - (p0 / p5) ** kh)) : 0, v19 = Math.sqrt(2 * cpc * T13 * 0.98 * Math.max(0, 1 - (p0 / p13) ** k)), T9 = ok ? T5 * (p0 / p5) ** kh : T5;
    const F = ok ? mc * ((1 + f) * v9 - V0) + mb * (v19 - V0) : 0;
    cyc = { st: [[-3.4, T0, p0], [-2.4, T2, p2], [-2.1, T13, p13], [0, T3, p3], [0.08, T3, p4], [0.75, T4, p4], [1.05, T45, p45], [1.9, T5, p5], [2.7, T9, p0], [3.4, T9, p0]], F, fuel: f * mc, T4, m, bpr, ok, v9, v19, n: thr };
    empty(chart.children.find((o) => o.userData.lines) ?? new T.Group()); chart.children.filter((o) => o.userData.lines).forEach((o) => chart.remove(o)); const lines = new T.Group(); lines.userData.lines = 1; chart.add(lines);
    const curve = (val: (s: [number, number, number]) => number, color: number, lab: T.Object3D) => { const pts = cyc.st.map((s) => V(s[0], val(s), 0)); const c = new T.CatmullRomCurve3(pts, false, "catmullrom", 0.1); mesh(new T.TubeGeometry(c, 120, 0.022, 8), new T.MeshBasicMaterial({ color }), lines).castShadow = false; const e = pts[5]; lab.position.copy(e).add(V(0.15, 0.1, 0)); for (const p of pts.slice(1, -1)) mesh(new T.SphereGeometry(0.04, 12, 8), new T.MeshBasicMaterial({ color }), lines, p.x, p.y, 0); };
    curve((s) => (s[1] / 2000) * 1.15, C.coral, tL); curve((s) => (s[2] / (101.325 * 40 * 0.95)) * 1.15, C.gold, pL); pL.position.set(0.2, (p3 / (101.325 * 38)) * 1.15 + 0.12, 0);
    burn.emissiveIntensity = 0.3 + 1.6 * ((T4 - 900) / 900); burn.color.setHSL(0.07 - 0.03 * thr, 1, 0.55);
  };
  const tempCol = (t: number, c: T.Color) => { const s = [[220, 0x7cc7ff], [330, 0xd8f0ff], [700, 0xffd27a], [1200, 0xff8a3d], [1800, 0xff3b2f]] as [number, number][]; if (t <= s[0][0]) return c.set(s[0][1]); for (let i = 1; i < s.length; i++) if (t <= s[i][0]) return c.set(s[i - 1][1]).lerp(new T.Color(s[i][1]), (t - s[i - 1][0]) / (s[i][0] - s[i - 1][0])); return c.set(0xff3b2f); };
  const Tx = (x: number, core: boolean) => { if (!core) return x < -2.3 ? cyc.st[1][1] : cyc.st[2][1]; const s = cyc.st; for (let i = 1; i < s.length; i++) if (x <= s[i][0]) return s[i - 1][1] + ((x - s[i - 1][0]) / (s[i][0] - s[i - 1][0])) * (s[i][1] - s[i - 1][1]); return s[s.length - 1][1]; };
  const P = V(), col = new T.Color(), ONE = V(1, 1, 1), Qi = new T.Quaternion();
  cycle();
  return {
    frame(dt) {
      const n = cyc.n, sp1 = (0.25 + n) * 2.2, sp2 = sp1 * 1.9; a1 += dt * sp1; a2 += dt * sp2; lp.rotation.x = spin.rotation.x = a1; hp.rotation.x = a2;
      dots.visible = get<boolean>("air"); if (dots.visible) par.forEach((p, i) => {
        const x = p.x; let r: number; if (p.core && x > -2.05) { const lo = at(HUB, x) + 0.02, hi = x < 2.6 ? at(CASE, x) - 0.02 : at(HUB, x) + 0.35; r = lo + (hi - lo) * p.f; } else if (!p.core && x > -2.05) { const lo = x < 2.6 ? at(COWL, x) + 0.03 : 0.5, hi = at(NAC_IN, x) - 0.03; r = lo + (hi - lo) * p.f; } else { const hi = at(NAC_IN, x) - 0.03, lo = Math.max(0.05, at(HUB, x) + 0.03), split = 0.62 + (hi - 0.62) * 0; void split; r = p.core ? lo + (0.6 - lo) * p.f : 0.66 + (hi - 0.66) * p.f; }
        const v = p.core ? (x < -2 ? 1.2 : x < 0 ? 0.8 : x < 0.8 ? 0.6 : x < 1.9 ? 1.4 : 0.8 + (cyc.v9 / 300) * 1.4) : x < -2 ? 1.2 : 0.9 + (cyc.v19 / 300) * 0.9; p.x += dt * v * (0.35 + n) * 0.9; if (p.x > 3.6) { p.x = -3.6; p.f = 0.12 + Math.random() * 0.76; }
        p.a += dt * (x > -2.3 && x < 1.9 && p.core ? 0.6 : 0); P.set(x, -r * Math.sin(p.a), r * Math.cos(p.a)); M.compose(P, Qi, ONE); dots.setMatrixAt(i, M); dots.setColorAt(i, tempCol(Tx(x, p.core), col));
      });
      dots.instanceMatrix.needsUpdate = true; if (dots.instanceColor) dots.instanceColor.needsUpdate = true;
    },
    read() { const c = cyc; if (!c.ok) return [["Thrust", "None"], ["Why", "The turbine can't drive a fan this big"], ["Hottest gas", fix(c.T4 - 273, 0) + " °C"]]; return [["Thrust", fix(c.F / 1000, 0) + " kN"], ["Fuel burnt", `${fix(c.fuel, 2)} kg/s (${fix(c.fuel * 3.6, 1)} t an hour)`], ["Fuel for each kN of thrust", fix((c.fuel * 1e6) / c.F, 1) + " g per second"], ["Air through the fan", `${fix(c.m, 0)} kg/s, ${fix((c.bpr / (1 + c.bpr)) * 100, 0)}% goes round the core`], ["Hottest gas", fix(c.T4 - 273, 0) + " °C"]]; },
    change(id) { if (id !== "labels" && id !== "air") cycle(); },
  };
}
