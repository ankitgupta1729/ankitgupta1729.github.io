import * as T from "three"; import { Stage, mat, mesh, V, fix, TAU } from "../stage"; import { blob, pin, rng } from "./lungs"; import { taper } from "./ear"; import type { Get, Sim } from "../types";
// The gut from mouth to rectum, seen from the front (the person's right is on your left), and a close-up of villi.
// A meal is split into parcels. Each leaves the stomach at its own time, crosses the small intestine in a few hours and the large intestine in a day or more; nutrients are taken up along the way.
type Meal = { name: string; t50: number; beta: number; si: number; colon: number }; // stomach half-emptying time (h), shape, small-intestine and colon transit (h)
const MEALS: Record<string, Meal> = { mixed: { name: "Mixed meal", t50: 1.75, beta: 1.4, si: 4, colon: 36 }, drink: { name: "Sweet drink", t50: 0.4, beta: 1, si: 3, colon: 36 }, fatty: { name: "Fatty meal", t50: 2.6, beta: 1.5, si: 4.5, colon: 36 }, fibre: { name: "High-fibre meal", t50: 1.9, beta: 1.4, si: 3.8, colon: 26 } };
// Share of each nutrient still not taken up after a parcel has gone a fraction u along the small intestine.
const left = { sugar: (u: number) => Math.exp(-8 * u), protein: (u: number) => Math.exp(-7 * u), fat: (u: number) => 0.04 + 0.96 * Math.exp(-5 * u) };
const SWALLOW = 0.03; // hours in the mouth and oesophagus
export default function (st: Stage, get: Get): Sim {
  st.view(0.3, 1.9, 11.2, 0, 1.55, 0, 4, 20); const g = st.root, show = () => get<boolean>("labels"), view = () => get<string>("view");
  const gut = new T.Group(), vil = new T.Group(); g.add(gut, vil);
  const glass = (c: number, o: number) => new T.MeshPhysicalMaterial({ color: c, transparent: true, opacity: o, roughness: 0.3, depthWrite: false, side: T.DoubleSide });
  // A see-through body for context: head, neck and torso.
  const bodyM = glass(0xb7c2ff, 0.07); mesh(new T.SphereGeometry(0.62, 40, 28), bodyM, gut, 0, 4.25, 0).scale.set(0.85, 1, 0.95); const torso = mesh(new T.LatheGeometry([[0, -1.9], [1.2, -1.75], [1.45, -0.6], [1.35, 0.6], [1.45, 2.3], [1.3, 3.0], [0.45, 3.35], [0.3, 3.75], [0, 3.8]].map(([r, y]) => new T.Vector2(r, y)), 48), bodyM, gut); torso.scale.z = 0.55; torso.castShadow = torso.receiveShadow = false;
  // The path the food takes, piece by piece. Each piece: points, tube radius, colour.
  const P = (a: number[][]) => a.map(([x, y, z]) => V(x, y, z ?? 0));
  const mouthPts = P([[0, 4.02, 0.5], [0, 3.95, 0.25], [0, 3.75, -0.05]]), oesPts = P([[0, 3.75, -0.05], [0.04, 3.2, -0.15], [0.1, 2.75, -0.12], [0.3, 2.45, 0]]);
  const stomPts = P([[0.3, 2.45, 0], [0.65, 2.6, 0.05], [0.95, 2.3, 0.08], [0.93, 1.85, 0.1], [0.65, 1.55, 0.12], [0.2, 1.52, 0.12]]);
  const duoPts = P([[0.2, 1.52, 0.12], [-0.25, 1.45, 0.05], [-0.38, 1.1, 0], [-0.1, 0.88, 0], [0.32, 0.98, 0]]);
  // The small intestine, about 6 m long in life, coiled back and forth in rows.
  const siPts: T.Vector3[] = [V(0.32, 0.98, 0)]; const ROWS = 7; for (let r = 0; r < ROWS; r++) { const y = 0.72 - r * 0.25, dir = r % 2 ? 1 : -1; for (let k = 0; k <= 8; k++) { const f = k / 8, x = (r % 2 ? -1 : 1) * (0.82 - 1.64 * f); void dir; siPts.push(V(x * (1 - 0.15 * Math.abs(r - 3) / 3), y + 0.09 * Math.sin(f * TAU * 2 + r), 0.22 * Math.sin(f * TAU * 1.5 + r * 1.3))); } } siPts.push(V(-0.75, -1.0, 0.1), V(-0.95, -0.82, 0.05));
  const colPts = P([[-0.95, -0.82, 0.05], [-1.12, -0.55, 0], [-1.15, 0.2, 0], [-1.1, 1.1, 0], [-0.85, 1.32, 0.2], [0, 1.2, 0.32], [0.85, 1.3, 0.25], [1.18, 1.45, 0], [1.22, 0.5, 0], [1.2, -0.55, 0], [0.9, -1.0, 0.1], [0.35, -0.95, 0.1], [0.05, -1.25, -0.05], [0, -1.7, -0.08]]);
  const parts: { pts: T.Vector3[]; r: (u: number) => number; c: number; name: string }[] = [
    { pts: mouthPts, r: () => 0.07, c: 0xe8838d, name: "mouth" }, { pts: oesPts, r: () => 0.07, c: 0xe8838d, name: "oes" },
    { pts: stomPts, r: (u) => 0.1 + 0.42 * Math.sin(Math.min(1, u * 1.25) * Math.PI) ** 0.7 * (1 - 0.35 * u), c: 0xe58b8f, name: "stomach" },
    { pts: duoPts, r: () => 0.085, c: 0xf0a49a, name: "duo" }, { pts: siPts, r: () => 0.08, c: 0xf0a49a, name: "si" },
    { pts: colPts, r: (u) => (u > 0.92 ? 0.13 : 0.17) * (1 + 0.12 * Math.sin(u * 140)), c: 0xd99a7a, name: "colon" }];
  const curves: Record<string, T.CatmullRomCurve3> = {}; for (const p of parts) { const c = new T.CatmullRomCurve3(p.pts, false, "catmullrom", 0.3); curves[p.name] = c; const seg = Math.max(40, Math.round(c.getLength() * 60)); mesh(taper(c, seg, 18, p.r), new T.MeshPhysicalMaterial({ color: p.c, roughness: 0.45, sheen: 0.5, sheenColor: new T.Color(0xffd0d0), clearcoat: 0.2, transparent: true, opacity: 0.82, depthWrite: false }), gut).castShadow = false; }
  mesh(taper(new T.CatmullRomCurve3(P([[-1.02, -0.85, 0.08], [-1.0, -1.05, 0.12], [-0.92, -1.15, 0.12]])), 20, 10, (u) => 0.045 * (1 - 0.5 * u)), mat(0xd99a7a), gut);
  // The organs that help: liver, gallbladder, pancreas.
  const liver = mesh(blob(48, (v) => { v.set(v.x * 0.95, v.y * 0.42 - 0.12 * v.x, v.z * 0.5); }), glass(0x8c3b3b, 0.55), gut, -0.48, 2.45, 0.12); liver.rotation.z = -0.15;
  mesh(new T.SphereGeometry(1, 20, 14), mat(0x6fae5a, { roughness: 0.4 }), gut, -0.45, 2.02, 0.32).scale.set(0.1, 0.16, 0.1);
  mesh(taper(new T.CatmullRomCurve3(P([[-0.25, 1.25, -0.2], [0.3, 1.35, -0.28], [0.85, 1.55, -0.25], [1.05, 1.7, -0.2]])), 30, 12, (u) => 0.12 - 0.06 * u), mat(0xf2c38a, { roughness: 0.5 }), gut);
  // The meal: parcels that move along the gut, turning from bright to brown as their goodness is taken up.
  const N = 56, R = rng(11), parcels = Array.from({ length: N }, (_, i) => ({ q: (i + 0.5) / N, si: R(), co: R(), j: [R() - 0.5, R() - 0.5, R() - 0.5], te: 0, ts: 0, tc: 0 }));
  const dots = new T.InstancedMesh(new T.SphereGeometry(0.055, 12, 9), new T.MeshStandardMaterial({ roughness: 0.4, emissive: 0x332200 }), N); dots.instanceColor = new T.InstancedBufferAttribute(new Float32Array(N * 3), 3); dots.frustumCulled = false; gut.add(dots);
  const plan = () => { const m = MEALS[get<string>("meal")] ?? MEALS.mixed, tau = m.t50 / Math.log(2) ** (1 / m.beta); for (const p of parcels) { p.te = SWALLOW + tau * (-Math.log(1 - p.q)) ** (1 / m.beta); p.ts = Math.max(1.5, m.si * (0.7 + 0.6 * p.si)); p.tc = m.colon * (0.55 + 0.9 * p.co); } };
  // Names.
  const lab = (t: string, x: number, y: number, z = 0.3, mid = false) => st.label(t, pin(gut, x, y, z), () => show() && view() === "gut", mid);
  lab("Mouth: chewing; saliva starts on starch", 0, 4.15, 0.55); lab("Oesophagus", -0.55, 3.15); lab("Stomach: acid and churning", 1.25, 2.55); lab("Liver: makes bile", -1.35, 2.7); lab("Gallbladder", -0.95, 2.0, 0.35); lab("Pancreas: enzymes", 1.45, 1.75, 0);
  lab("Small intestine: most food taken up", 0.25, -0.3, 0.5); lab("Large intestine: water and salts", 2.15, 0.2); lab("Appendix", -1.35, -1.15); lab("Rectum", 0.45, -1.55);
  // ---- Villi, close up: finger-like folds of the small intestine's lining.
  const wallM = new T.MeshPhysicalMaterial({ color: 0xe88a92, roughness: 0.5, sheen: 0.6, sheenColor: new T.Color(0xffd8d8) }), wall = mesh(new T.BoxGeometry(5.6, 0.4, 3.0, 1, 1, 1), wallM, vil, 0, -0.2, 0); void wall;
  const fp: T.Vector2[] = [new T.Vector2(0.21, 0), new T.Vector2(0.16, 0.08)]; for (let i = 1; i <= 10; i++) fp.push(new T.Vector2(0.15 - 0.03 * (i / 10), 0.08 + (i / 10) * 1.2)); for (let i = 1; i <= 8; i++) { const a2 = (i / 8) * (Math.PI / 2); fp.push(new T.Vector2(0.12 * Math.cos(a2), 1.28 + 0.12 * Math.sin(a2))); } const fing = new T.LatheGeometry(fp, 18);
  const vpos: number[][] = []; for (let x = -2.6; x <= 2.6; x += 0.42) for (let z = -1.3; z <= 1.3; z += 0.42) { const jx = x + (R() - 0.5) * 0.12, jz = z + (Math.round(x / 0.42) % 2 ? 0.21 : 0) + (R() - 0.5) * 0.12; if (Math.abs(jx) < 0.45 && jz > 0.6) continue; if (Math.abs(jz) < 1.45) vpos.push([jx, jz, R()]); }
  const villi = new T.InstancedMesh(fing, wallM, vpos.length); vpos.forEach(([x, z, r2], i) => { const m4 = new T.Matrix4().compose(V(x, 0, z), new T.Quaternion().setFromEuler(new T.Euler((r2 - 0.5) * 0.15, 0, (r2 - 0.5) * 0.2)), V(1, 0.85 + 0.3 * r2, 1)); villi.setMatrixAt(i, m4); }); villi.castShadow = true; villi.receiveShadow = true; vil.add(villi);
  // One villus in front, see-through, with its blood capillaries and central lacteal.
  const cut = mesh(fing.clone(), glass(0xf2a3a9, 0.28), vil, 0, 0, 1.0); cut.scale.set(2, 1.35, 2); cut.castShadow = false;
  const capPts = (s: number) => Array.from({ length: 40 }, (_, i) => { const t = i / 39, a = t * TAU * 3.2 + s; return V(0.21 * Math.cos(a), 0.05 + t * 1.75, 1.0 + 0.21 * Math.sin(a)); }); const art = new T.CatmullRomCurve3(capPts(0)), vein = new T.CatmullRomCurve3(capPts(Math.PI).reverse());
  mesh(new T.TubeGeometry(art, 120, 0.03, 8), mat(0xe5484d, { roughness: 0.35 }), vil); mesh(new T.TubeGeometry(vein, 120, 0.03, 8), mat(0x5b74ff, { roughness: 0.35 }), vil); const lacteal = new T.CatmullRomCurve3(P([[0, 1.85, 1.0], [0, 1.0, 1.0], [0, 0.05, 1.0], [0, -0.3, 1.0]])); mesh(new T.TubeGeometry(lacteal, 40, 0.06, 10), mat(0xfff1b8, { roughness: 0.3 }), vil);
  const mic = new T.InstancedMesh(new T.CylinderGeometry(0.008, 0.008, 0.07, 4), mat(0xffd0d4), 260); for (let i = 0; i < 260; i++) { const t = (i * 0.618) % 1, a = i * 2.399, y = 0.15 + t * 1.75, rr = 0.32 * (1 - 0.25 * (y / 2)) * (y > 1.75 ? 0.6 : 1) + 0.035; const n = V(Math.cos(a), 0, Math.sin(a)); mic.setMatrixAt(i, new T.Matrix4().compose(V(rr * n.x, y, 1.0 + rr * n.z), new T.Quaternion().setFromUnitVectors(V(0, 1, 0), n), V(1, 1, 1))); } vil.add(mic);
  // Nutrients falling in: sugars (green) and amino acids (blue) go into the blood, fats (gold) into the lacteal.
  const NN = 60, nut = new T.InstancedMesh(new T.SphereGeometry(0.045, 10, 8), new T.MeshBasicMaterial(), NN); nut.instanceColor = new T.InstancedBufferAttribute(new Float32Array(NN * 3), 3); const nc = [new T.Color(0x6dff9a), new T.Color(0x7cc7ff), new T.Color(0xffd24a)]; for (let i = 0; i < NN; i++) nut.setColorAt(i, nc[i % 3]); vil.add(nut); const nu = Array.from({ length: NN }, (_, i) => (i * 0.37) % 1), na = Array.from({ length: NN }, () => R() * TAU);
  const vl = (t: string, x: number, y: number, z: number) => st.label(t, pin(vil, x, y, z), () => show() && view() === "villi");
  vl("Villus, about 1 mm tall in life", -1.3, 1.65, 0.6); vl("Blood capillaries: sugars and amino acids", 0.95, 1.4, 1.1); vl("Lacteal: fats", -0.55, 2.0, 1.1); vl("Microvilli: a brush on every cell", 0.65, 2.25, 1.0); vl("Wall of the small intestine", 2.0, 0.1, 1.5);
  // State.
  let t = 0; plan(); const M4 = new T.Matrix4(), Q = V(), c0 = new T.Color(), bright = new T.Color(0xffe066), brown = new T.Color(0x7a4a22), green = new T.Color(0x9adf6a); let st0 = { stom: 1, si: 0, col: 0, out: 0, sugar: 0, protein: 0, fat: 0, water: 0 };
  const where = (p: (typeof parcels)[0], out: T.Vector3) => { const j = p.j; let s = 0; // returns how much of its goodness is left, and puts it in place
    if (t < SWALLOW) { const u = t / SWALLOW; (u < 0.3 ? curves.mouth.getPointAt(u / 0.3, out) : curves.oes.getPointAt((u - 0.3) / 0.7, out)); return { stage: 0, u: 0 }; }
    if (t < p.te) { s = 0; const c = curves.stomach.getPointAt(0.35 + 0.35 * ((p.q * 7.3 + j[0] + 0.5) % 1), out); c.x += j[0] * 0.35; c.y += j[1] * 0.3 + 0.04 * Math.sin(t * 9 + p.q * 20); c.z += j[2] * 0.25; return { stage: 1, u: 0 }; }
    if (t < p.te + p.ts) { const u = (t - p.te) / p.ts; (u < 0.06 ? curves.duo.getPointAt(u / 0.06, out) : curves.si.getPointAt((u - 0.06) / 0.94, out)); return { stage: 2, u }; }
    if (t < p.te + p.ts + p.tc) { const u = (t - p.te - p.ts) / p.tc; curves.colon.getPointAt(Math.min(0.96, u), out); return { stage: 3, u }; }
    out.set(0, -2.4, 0); void s; return { stage: 4, u: 1 }; };
  const step = () => { let cs = [0, 0, 0, 0, 0], sg = 0, pr = 0, ft = 0, wa = 0;
    parcels.forEach((p, i) => { const w = where(p, Q); cs[Math.min(3, Math.max(0, w.stage - 1)) + (w.stage === 4 ? 1 : 0)]++; const usi = w.stage < 2 ? 0 : w.stage === 2 ? w.u : 1;
      const a = 1 - left.sugar(usi), b = 1 - left.protein(usi), c = 1 - left.fat(usi); sg += a; pr += b; ft += c; const wsi = 0.8 * (1 - Math.exp(-2 * usi)) / (1 - Math.exp(-2)), wc = w.stage === 3 ? w.u : w.stage === 4 ? 1 : 0; wa += Math.min(0.99, wsi + (1 - 0.8) * 0.93 * wc);
      const sz = w.stage === 4 ? 0 : w.stage === 3 ? 1.5 : 1; M4.makeScale(sz, sz, sz).setPosition(Q); dots.setMatrixAt(i, M4); c0.copy(bright).lerp(green, w.stage === 1 ? 0.35 : 0).lerp(brown, Math.min(1, (a + b + c) / 3 + (w.stage === 3 ? 0.3 : 0))); dots.setColorAt(i, c0); });
    dots.instanceMatrix.needsUpdate = true; dots.instanceColor!.needsUpdate = true; st0 = { stom: cs[0] / N, si: cs[1] / N, col: cs[2] / N, out: cs[4] / N, sugar: sg / N, protein: pr / N, fat: ft / N, water: wa / N }; };
  step(); let nt = 0;
  return {
    frame(dt) { t += dt * get("speed"); if (t > 80) t = 0; step(); gut.visible = view() === "gut"; vil.visible = !gut.visible;
      if (vil.visible) { nt += dt; for (let i = 0; i < NN; i++) { nu[i] = (nu[i] + dt * 0.16) % 1; const u = nu[i], k = i % 3; if (k < 2) { if (u < 0.45) Q.set(0.6 * Math.cos(na[i]) * (1 - u / 0.45), 3.2 - u * 3.0, 1.0 + 0.6 * Math.sin(na[i]) * (1 - u / 0.45)); else (k === 0 ? art : vein).getPointAt(Math.max(0, 1 - (u - 0.45) / 0.55) * 0.999, Q); } else { if (u < 0.4) Q.set(0.6 * Math.cos(na[i]) * (1 - u / 0.4), 3.2 - u * 3.4, 1.0 + 0.6 * Math.sin(na[i]) * (1 - u / 0.4)); else lacteal.getPointAt((u - 0.4) / 0.6, Q); } nut.setMatrixAt(i, M4.makeTranslation(Q.x, Q.y, Q.z)); } nut.instanceMatrix.needsUpdate = true; } },
    change(id) { if (id === "meal") plan(); if (id === "view") { if (view() === "villi") st.view(0.4, 2.7, 6.4, 0, 0.9, 0.4, 3, 14); else st.view(0.3, 1.9, 11.2, 0, 1.55, 0, 4, 20); } },
    press(id) { if (id === "eat") { t = 0; plan(); } },
    read() { const m = MEALS[get<string>("meal")] ?? MEALS.mixed, pc = (x: number) => `${Math.round(x * 100)}%`, h = t < 1 ? `${Math.round(t * 60)} minutes` : `${fix(t, 1)} hours`;
      const here = st0.stom > 0.5 ? "Stomach: alcohol and a little water" : st0.si >= Math.max(st0.stom, st0.col) && st0.si > 0 ? "Small intestine: sugars, amino acids, fats, vitamins; iron early, vitamin B12 near the end" : st0.col > 0.3 ? "Large intestine: water, salts, and vitamins made by gut bacteria" : st0.out > 0.9 ? "Almost all of the leftovers have left the body" : "Spread along the gut";
      return [["Since the meal", `${h} (${m.name.toLowerCase()})`], ["Where it is", `stomach ${pc(st0.stom)}, small intestine ${pc(st0.si)}, large intestine ${pc(st0.col)}, gone ${pc(st0.out)}`], ["Taken up so far", `sugars ${pc(st0.sugar)}, proteins ${pc(st0.protein)}, fats ${pc(st0.fat)}`], ["Water taken back", pc(st0.water)], ["Taken up here", here]]; },
  };
}
