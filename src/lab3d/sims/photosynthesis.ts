import * as T from "three"; import { Stage, mat, mesh, V, fix, TAU } from "../stage"; import { pin, rng } from "./lungs"; import { Plot } from "./muscle"; import type { Get, Sim } from "../types";
// A leaf cut open, and one chloroplast. The rate comes from the Farquhar, von Caemmerer and Berry model of a typical C3 leaf:
// the rate is the lower of what Rubisco can fix from the CO2 available and what the light reactions can supply, minus the leaf's own respiration.
const Rg = 8.314, K25 = 298.15, O2 = 210; // gas constant, 25 °C in kelvin, oxygen in mmol/mol
const arr = (Ha: number, Tk: number) => Math.exp((Ha * (Tk - K25)) / (K25 * Rg * Tk)), peak = (Ha: number, Hd: number, S: number, Tk: number) => (arr(Ha, Tk) * (1 + Math.exp((S * K25 - Hd) / (Rg * K25)))) / (1 + Math.exp((S * Tk - Hd) / (Rg * Tk)));
/** Net CO2 fixed, in µmol per m² of leaf per second, and what limits it. I: light (µmol photons m⁻² s⁻¹), ca: CO2 in the air (ppm), t: °C. */
export function leafRate(I: number, ca: number, t: number) { const Tk = t + 273.15, ci = 0.7 * ca; // inside the leaf, CO2 is about 70% of the air's
  const gs = 42.75 * arr(37830, Tk), Kc = 404.9 * arr(79430, Tk), Ko = 278.4 * arr(36380, Tk), Vc = 60 * peak(73637, 149252, 486, Tk), Jm = 120 * peak(50300, 152044, 495, Tk), Rd = 1.0 * 2 ** ((t - 25) / 10) * (t > 40 ? Math.max(0.3, 1 - (t - 40) / 15) : 1);
  const a = 0.3 * I, th = 0.7, J = (a + Jm - Math.sqrt((a + Jm) ** 2 - 4 * th * a * Jm)) / (2 * th);
  const Ac = Math.max(0, (Vc * (ci - gs)) / (ci + Kc * (1 + O2 / Ko))), Aj = Math.max(0, ((J / 4) * (ci - gs)) / (ci + 2 * gs)), gross = Math.min(Ac, Aj);
  return { A: gross - Rd, gross, Ac, Aj, Rd, J, by: Aj < Ac ? "light" : "co2" }; }
export default function (st: Stage, get: Get): Sim {
  st.view(0, 1.6, 10.6, 0, -0.35, 0, 4, 20); const g = st.root, show = () => get<boolean>("labels"), view = () => get<string>("view"), R = rng(9);
  const leaf = new T.Group(), chl = new T.Group(); leaf.position.y = chl.position.y = 0.55; g.add(leaf, chl);
  const glass = (c: number, o: number) => new T.MeshPhysicalMaterial({ color: c, roughness: 0.3, transparent: true, opacity: o, depthWrite: false });
  const chloroM = mat(0x2fa84f, { roughness: 0.45, emissive: 0x0b3a14 });
  // ---- The leaf, cut open: waxy top, tall palisade cells, loose spongy cells with air between, a vein, and the underside with stomata.
  const W = 6, D = 2.4; mesh(new T.BoxGeometry(W, 0.04, D), glass(0xd9ffd8, 0.35), leaf, 0, 1.12, 0).castShadow = false;
  const epiG = new T.SphereGeometry(1, 16, 10), epi = new T.InstancedMesh(epiG, glass(0xdcf5d0, 0.55), 2 * 16 * 7); let k = 0; const M4 = new T.Matrix4(), Q = new T.Quaternion(), S = V(), P = V();
  for (const [y, sy] of [[1.02, 0.08], [-1.02, 0.07]]) for (let i = 0; i < 16; i++) for (let j = 0; j < 7; j++) epi.setMatrixAt(k++, M4.compose(P.set(-W / 2 + 0.19 + i * 0.375, y, -D / 2 + 0.17 + j * 0.343), Q.identity(), S.set(0.18, sy, 0.165))); epi.castShadow = false; leaf.add(epi);
  const cellM = glass(0xbfe8a8, 0.42), pal: number[][] = []; for (let i = 0; i < 17; i++) for (let j = 0; j < 7; j++) pal.push([-W / 2 + 0.18 + i * 0.35 + (j % 2) * 0.08, -D / 2 + 0.17 + j * 0.343]);
  const palI = new T.InstancedMesh(new T.CapsuleGeometry(0.14, 0.56, 4, 12), cellM, pal.length); pal.forEach(([x, z], i) => palI.setMatrixAt(i, M4.makeTranslation(x, 0.55, z))); palI.castShadow = false; leaf.add(palI);
  const spo: number[][] = []; for (let n = 0; n < 400 && spo.length < 46; n++) { const x = (R() - 0.5) * (W - 0.4), y = -0.75 + R() * 0.6, z = (R() - 0.5) * (D - 0.35), r = 0.19 + R() * 0.08; if (Math.abs(x - 1.0) < 0.5 && y > -0.75) continue; if (spo.every((s) => Math.hypot(s[0] - x, s[1] - y, s[2] - z) > s[3] + r + 0.05)) spo.push([x, y, z, r]); }
  const spoI = new T.InstancedMesh(new T.SphereGeometry(1, 18, 12), cellM, spo.length); spo.forEach(([x, y, z, r], i) => spoI.setMatrixAt(i, M4.compose(P.set(x, y, z), Q.identity(), S.set(r * 1.2, r, r)))); spoI.castShadow = false; leaf.add(spoI);
  const nCh = pal.length * 10 + spo.length * 5, chI = new T.InstancedMesh(new T.SphereGeometry(1, 8, 6), chloroM, nCh); k = 0;
  for (const [x, z] of pal) for (let c = 0; c < 10; c++) { const a = (c / 10) * TAU * 2.3 + x, y = 0.55 + (c / 9 - 0.5) * 0.6; chI.setMatrixAt(k++, M4.compose(P.set(x + 0.12 * Math.cos(a), y, z + 0.12 * Math.sin(a)), Q.setFromAxisAngle(V(0, 1, 0), a), S.set(0.045, 0.06, 0.025))); }
  for (const [x, y, z, r] of spo) for (let c = 0; c < 5; c++) { const a = c * 1.3, b = c * 2.1; P.set(Math.cos(a) * Math.sin(b), Math.cos(b), Math.sin(a) * Math.sin(b)).multiplyScalar(r * 0.88); chI.setMatrixAt(k++, M4.compose(P.add(V(x, y, z)), Q.identity(), S.set(0.045, 0.03, 0.04))); } leaf.add(chI);
  // The vein: water comes in up the xylem (blue), sugar leaves down the phloem (orange).
  mesh(new T.CylinderGeometry(0.42, 0.42, D, 24).rotateX(Math.PI / 2), glass(0xe8f0c0, 0.4), leaf, 1.0, -0.45, 0).castShadow = false; for (const [dx, dy, c] of [[-0.12, 0.08, 0x6aa8ff], [0.1, 0.1, 0x6aa8ff], [0.0, -0.18, 0xffa24a], [0.16, -0.12, 0xffa24a]]) mesh(new T.CylinderGeometry(0.075, 0.075, D + 0.02, 14).rotateX(Math.PI / 2), mat(c, { roughness: 0.4 }), leaf, 1.0 + dx, -0.45 + dy, 0);
  // Stomata: two guard cells round a pore on the underside.
  const stoX = [-2.1, -0.5, 2.3]; for (const x of stoX) for (const s of [-1, 1]) { const gcell = mesh(new T.TorusGeometry(0.13, 0.06, 10, 20, Math.PI), mat(0x7fcf6a, { roughness: 0.4 }), leaf, x, -1.07, 0.3); gcell.rotation.set(Math.PI / 2, 0, s > 0 ? Math.PI / 2 : -Math.PI / 2); gcell.scale.set(1.2, 1, 1); }
  // Sunlight from above.
  const beamM = new T.MeshBasicMaterial({ color: 0xfff3a0, transparent: true, opacity: 0.2, depthWrite: false, blending: T.AdditiveBlending }), beams = [-2.2, -1.1, 0, 1.1, 2.2].map((x, i) => { const b = mesh(new T.CylinderGeometry(0.12, 0.12, 2.2, 12, 1, true), beamM, leaf, x + 0.2, 2.25, (i % 2 ? 0.4 : -0.3)); b.rotation.z = 0.12; b.castShadow = false; return b; }); void beams;
  // Moving molecules: CO2 in and O2 out through the stomata, water up the xylem, sugar down the phloem.
  const mol = (c: number, n: number, r = 0.045, to: T.Object3D = leaf) => { const o = new T.InstancedMesh(new T.SphereGeometry(r, 10, 8), new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.35, roughness: 0.4 }), n); o.frustumCulled = false; to.add(o); return o; };
  const NM = 36, co2 = mol(0x8a8f9e, NM), o2 = mol(0x9fe8ff, NM), h2o = mol(0x4f8dff, 24), sug = mol(0xffc44a, 24); const ph = Array.from({ length: NM }, (_, i) => [(i * 0.618) % 1, R(), R(), R()]);
  // ---- One chloroplast, cut open.
  mesh(new T.SphereGeometry(1, 48, 32), glass(0x8fdc7a, 0.26), chl).scale.set(2.6, 1.05, 1.35); mesh(new T.SphereGeometry(1, 48, 32), new T.MeshBasicMaterial({ color: 0x9fe890, transparent: true, opacity: 0.3, side: T.BackSide, depthWrite: false }), chl).scale.set(2.63, 1.08, 1.38); const inner = mesh(new T.SphereGeometry(1, 48, 32), glass(0xb8f0a0, 0.12), chl); inner.scale.set(2.48, 0.97, 1.25);
  const NG = 7, discs: number[][] = []; for (let i = 0; i < NG; i++) { const x = -1.8 + i * 0.6, z = (i % 2 ? 0.3 : -0.3), h = 5 + (i % 3) * 2; for (let d = 0; d < h; d++) discs.push([x, -0.45 + d * 0.085 + (i % 2) * 0.05, z]); }
  const thy = new T.InstancedMesh(new T.CylinderGeometry(0.27, 0.27, 0.06, 24), mat(0x2f9a45, { roughness: 0.35, emissive: 0x0d3a14 }), discs.length); discs.forEach(([x, y, z], i) => thy.setMatrixAt(i, M4.makeTranslation(x, y, z))); chl.add(thy);
  for (let i = 0; i < NG - 1; i++) { const a = V(-1.8 + i * 0.6, -0.3 + (i % 3) * 0.12, i % 2 ? 0.3 : -0.3), b = V(-1.2 + i * 0.6, -0.25 + ((i + 1) % 3) * 0.12, i % 2 ? -0.3 : 0.3), m = mesh(new T.BoxGeometry(1, 0.025, 0.14), mat(0x3fae55), chl); m.position.copy(a).lerp(b, 0.5); m.scale.x = a.distanceTo(b); m.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x); m.rotation.z = Math.atan2(b.y - a.y, Math.hypot(b.x - a.x, b.z - a.z)); }
  const calvin = new T.Group(); calvin.position.set(0.3, 0.55, 0.55); chl.add(calvin); const ring = mesh(new T.TorusGeometry(0.42, 0.035, 10, 48, TAU * 0.9), mat(0xffc44a, { emissive: 0x6a4a00 }), calvin); void ring; for (let i = 0; i < 3; i++) { const c = mesh(new T.ConeGeometry(0.08, 0.2, 14), mat(0xffc44a, { emissive: 0x6a4a00 }), calvin); const a = (i / 3) * TAU; c.position.set(0.42 * Math.cos(a), 0.42 * Math.sin(a), 0); c.rotation.z = a; }
  const NC2 = 30, cIn = mol(0x8a8f9e, NC2, 0.05, chl), cO2 = mol(0x9fe8ff, NC2, 0.05, chl), cW = mol(0x4f8dff, NC2, 0.05, chl), cS = mol(0xffc44a, NC2, 0.05, chl), phot = new T.InstancedMesh(new T.CylinderGeometry(0.015, 0.015, 0.35, 5), new T.MeshBasicMaterial({ color: 0xfff1a0 }), 40); phot.frustumCulled = false; chl.add(phot);
  // ---- Three small charts: the rate against light, CO2 and temperature, each with the other two as set.
  const plots = [new Plot(1.9, 1.0, [0, 2000], [-3, 35]), new Plot(1.9, 1.0, [0, 1500], [-3, 35]), new Plot(1.9, 1.0, [0, 50], [-3, 35])]; plots.forEach((p, i) => { p.position.set(-2.35 + i * 2.35, -2.05, 0.6); g.add(p); });
  const NP = 80, curves = plots.map((p) => p.line(0x7be08a, NP)), dots = plots.map((p) => p.dot(0xffd166, 0.06)), zero = plots.map((p) => p.line(0x55608f, 2));
  ["Light", "Carbon dioxide", "Temperature"].forEach((t, i) => st.label(`Rate against ${t.toLowerCase()}`, pin(plots[i], 0, 0.68, 0), show));
  // Names.
  const inL = () => show() && view() === "leaf", inC = () => show() && view() === "chloro", lab = (t: string, to: T.Object3D, x: number, y: number, z: number, on: () => boolean) => st.label(t, pin(to, x, y, z), on);
  lab("Waxy top layer", leaf, -2.3, 1.15, 1.2, inL); lab("Palisade cells: most of the chloroplasts", leaf, -1.0, 0.75, 1.3, inL); lab("Spongy cells, with air between", leaf, -2.0, -0.4, 1.3, inL); lab("Vein: water in (blue), sugar out (orange)", leaf, 1.0, -0.15, 1.3, inL); lab("Stoma: CO₂ in, oxygen and water vapour out", leaf, -0.5, -1.2, 0.4, inL); lab("Sunlight", leaf, -1.5, 3.1, -0.3, inL);
  lab("Thylakoid stacks: light splits water, oxygen leaves", chl, -1.2, 0.35, 0.3, inC); lab("Stroma: the Calvin cycle fixes CO₂ into sugar", chl, 0.6, 1.08, 0.55, inC); lab("Two membranes", chl, 2.2, 0.75, 0.3, inC); lab("Water in", chl, -2.9, -0.4, 0, inC); lab("Oxygen out", chl, -1.0, 1.55, 0, inC); lab("CO₂ in", chl, 2.5, 1.35, 0.6, inC); lab("Sugar out", chl, 2.8, -0.5, 0.6, inC);
  // State.
  let res = leafRate(600, 420, 25), time = 0; const flow = () => Math.max(0, res.A) / 25, X = V();
  const plotAll = () => { const I = get("light"), ca = get("co2"), t = get("temp"); res = leafRate(I, ca, t); const xs: number[] = [], ys: number[][] = [[], [], []];
    for (let i = 0; i < NP; i++) { const f = i / (NP - 1); xs.push(f); ys[0].push(leafRate(f * 2000, ca, t).A); ys[1].push(leafRate(f * 1500, ca, t).A); ys[2].push(leafRate(I, ca, f * 50).A); }
    const sc = [2000, 1500, 50]; curves.forEach((c, i) => c.set(xs.map((x) => x * sc[i]), ys[i])); zero.forEach((z, i) => z.set([0, sc[i]], [0, 0])); dots[0](I, res.A); dots[1](ca, res.A); dots[2](t, res.A); beamM.opacity = 0.04 + 0.3 * (I / 2000); };
  plotAll();
  const along = (pts: T.Vector3[], u: number, out: T.Vector3) => { const f = u * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)); return out.copy(pts[i]).lerp(pts[i + 1], f - i); };
  return {
    frame(dt) { time += dt; const f = flow(), lt = get("light") / 2000; leaf.visible = view() === "leaf"; chl.visible = !leaf.visible;
      if (leaf.visible) { const n = Math.round(NM * Math.min(1, 0.1 + f)); for (let i = 0; i < NM; i++) { const p = ph[i]; p[0] = (p[0] + dt * (0.08 + 0.25 * f)) % 1; const sx = stoX[i % 3], u = p[0], tx = -2.6 + p[1] * 5.2, tz = (p[2] - 0.5) * 1.8;
          along([V(sx, -1.7, 0.3), V(sx, -1.07, 0.3), V(sx + (tx - sx) * 0.4, -0.6, (tz + 0.3) / 2), V(tx, -0.2, tz), V(tx, 0.4, tz)], u, X); co2.setMatrixAt(i, M4.makeTranslation(X.x, X.y, X.z));
          along([V(tx, 0.5, tz), V(tx, -0.15, tz), V(sx + (tx - sx) * 0.4, -0.65, (tz + 0.3) / 2), V(sx, -1.07, 0.3), V(sx + 0.3 * (p[3] - 0.5), -1.8, 0.3)], u, X); o2.setMatrixAt(i, M4.makeTranslation(X.x, X.y, X.z)); }
        co2.count = o2.count = n; co2.instanceMatrix.needsUpdate = o2.instanceMatrix.needsUpdate = true;
        for (let i = 0; i < 24; i++) { const u = ((i / 24) + time * (0.04 + 0.12 * f)) % 1; h2o.setMatrixAt(i, M4.makeTranslation(1.0 + (i % 2 ? 0.1 : -0.12), -0.37 + (i % 2 ? 0.02 : 0), -D / 2 - 0.1 + u * (D + 0.2))); const w = ((i / 24) + time * (0.04 + 0.12 * f)) % 1; sug.setMatrixAt(i, M4.makeTranslation(1.0 + (i % 2 ? 0.16 : 0), -0.6 + (i % 2 ? 0.03 : 0), D / 2 + 0.1 - w * (D + 0.2))); }
        h2o.count = sug.count = Math.round(24 * Math.min(1, 0.15 + f)); h2o.instanceMatrix.needsUpdate = sug.instanceMatrix.needsUpdate = true; }
      else { calvin.rotation.z -= dt * (0.3 + 2 * f); const n = Math.round(NC2 * Math.min(1, 0.1 + f)), np = Math.round(40 * lt);
        for (let i = 0; i < NC2; i++) { const u = ((i / NC2) + time * (0.06 + 0.2 * f)) % 1, gx = -1.8 + (i % NG) * 0.6, gz = (i % NG) % 2 ? 0.3 : -0.3;
          along([V(-3.4, -0.4 + (i % 3) * 0.1, 0), V(-2.5, -0.35, 0), V(gx, -0.2, gz)], u, X); cW.setMatrixAt(i, M4.makeTranslation(X.x, X.y, X.z));
          along([V(gx, 0.1, gz), V(gx * 0.7, 0.8, gz), V(gx * 0.5 - 0.6, 1.7 + (i % 3) * 0.1, 0)], u, X); cO2.setMatrixAt(i, M4.makeTranslation(X.x, X.y, X.z));
          along([V(3.2, 1.5, 0.6), V(1.6, 1.0, 0.6), V(0.3 + 0.42 * Math.cos(i), 0.55 + 0.42 * Math.sin(i), 0.55)], u, X); cIn.setMatrixAt(i, M4.makeTranslation(X.x, X.y, X.z));
          along([V(0.6, 0.2, 0.55), V(1.6, -0.2, 0.6), V(3.4, -0.55 + (i % 3) * 0.1, 0.6)], u, X); cS.setMatrixAt(i, M4.makeTranslation(X.x, X.y, X.z)); }
        for (const o of [cW, cO2, cIn, cS]) { o.count = n; o.instanceMatrix.needsUpdate = true; } cS.count = Math.round(n / 3);
        for (let i = 0; i < 40; i++) { const u = ((i / 40) * 1.7 + time * 0.9) % 1, gx = -1.8 + (i % NG) * 0.6; phot.setMatrixAt(i, M4.compose(P.set(gx + 0.2 - u * 0.2, 2.6 - u * 2.4, (i % NG) % 2 ? 0.3 : -0.3), Q.setFromAxisAngle(V(0, 0, 1), 0.08), S.set(1, 1, 1))); } phot.count = np; phot.instanceMatrix.needsUpdate = true; } },
    change(id) { if (id === "view") { if (view() === "chloro") st.view(0, 1.3, 9.6, 0, -0.2, 0, 4, 20); else st.view(0, 1.6, 10.6, 0, -0.35, 0, 4, 20); } plotAll(); },
    read() { const t = get("temp"), A = res.A, gl = Math.max(0, A) * 3600 * 180e-6 / 6, lim = res.by === "light" ? "Light" : "Carbon dioxide", hot = t > 35 ? " (and heat is slowing the enzymes)" : t < 12 ? " (and cold is slowing the enzymes)" : "";
      return [["Net rate", `${fix(A, 1)} µmol CO₂ per m² per second`], ["Sugar made", `${fix(gl, 2)} g of glucose per m² of leaf per hour`], ["Oxygen out", `${fix(Math.max(0, A), 1)} µmol per m² per second`], ["Limited by", A <= 0 ? "Too little: the leaf burns more sugar than it makes" : lim + hot], ["Leaf's own respiration", `${fix(res.Rd, 1)} µmol CO₂ per m² per second`]]; },
  };
}
