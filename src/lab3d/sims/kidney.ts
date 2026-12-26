import * as T from "three"; import { Stage, C, mat, mesh, fix, V, TAU } from "../stage"; import { blob, tubes, pin, rng, along, lens } from "./lungs"; import type { Get, Sim } from "../types";
// Water balance for a day, in litres. Urine = what you drink + water in food (0.7) + water made by burning food (0.3) − sweat and breath (0.8) − faeces (0.1).
// The kidneys must also get rid of about 600 mOsm of waste a day, and can make urine at most about 1200 mOsm/kg strong, so at least 0.5 L must leave.
const GFR = 180, SOLUTE = 600, MIN = 0.5;
export default function (st: Stage, get: Get): Sim {
  const g = st.root, kid = new T.Group(), neph = new T.Group(); g.add(kid, neph); const R = rng(11);
  const urine = () => Math.max(MIN, get("drink") + 0.1), conc = () => Math.min(1200, Math.max(50, SOLUTE / urine())), uCol = new T.Color();
  const tint = () => uCol.set(0xfff4c2).lerp(new T.Color(0xd98a12), Math.min(1, (conc() - 50) / 1150) ** 0.8);

  // The kidney, cut down the middle. Its dent, the hilum, faces right, where vessels and the ureter enter.
  const bean = (v: T.Vector3) => { const x0 = v.x; v.set(0.95 * v.x - (x0 > 0 ? 0.58 * x0 * Math.exp(-(v.y * v.y) / 0.08) : 0), 1.5 * v.y, Math.min(0, 0.62 * v.z)); };
  const out = (t: number) => { const v = V(Math.cos(t), Math.sin(t), 0); bean(v); return v; };
  mesh(blob(72, bean), new T.MeshPhysicalMaterial({ color: 0xa2403a, roughness: 0.5, clearcoat: 0.3 }), kid);
  const face = new T.Shape(); for (let i = 0; i <= 120; i++) { const p = out((i / 120) * TAU); i ? face.lineTo(p.x * 0.985, p.y * 0.985) : face.moveTo(p.x * 0.985, p.y * 0.985); } mesh(new T.ShapeGeometry(face, 1), mat(0xd9705c, { roughness: 0.7 }), kid, 0, 0, 0.003).castShadow = false;
  const cen = V(0.22, 0), PEL = V(0.42, 0, 0.02), pyr: T.Vector3[] = [], stripes: T.Vector3[] = [], pm = mat(0x8f2d3c, { roughness: 0.6 }), angles = [0.75, 1.25, 1.75, 2.35, 3.14, 3.93, 4.53, 5.03, 5.53];
  for (const a of angles) { const at = (t: number, k: number) => cen.clone().lerp(out(t), k), apex = at(a, 0.34), s = new T.Shape(); const p0 = at(a - 0.2, 0.8), p1 = at(a, 0.86), p2 = at(a + 0.2, 0.8); s.moveTo(apex.x, apex.y); s.quadraticCurveTo(at(a - 0.14, 0.55).x, at(a - 0.14, 0.55).y, p0.x, p0.y); s.quadraticCurveTo(p1.x * 1.03, p1.y * 1.03, p2.x, p2.y); s.quadraticCurveTo(at(a + 0.14, 0.55).x, at(a + 0.14, 0.55).y, apex.x, apex.y); mesh(new T.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false }), pm, kid, 0, 0, 0.004).castShadow = false; pyr.push(apex); for (let k = -3; k <= 3; k++) { stripes.push(V(apex.x, apex.y, 0.03), at(a + k * 0.045, 0.78).setZ(0.03)); } }
  kid.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(stripes), new T.LineBasicMaterial({ color: 0xc25a62 })));
  // The collecting system: cups at each pyramid tip, the pelvis, and the ureter down to the bladder.
  const pale = 0xf1dfba, uret = [PEL, V(0.78, -0.25, 0.02), V(1.08, -1.0, 0.02), V(1.05, -2.3, 0.02)], cal = pyr.map((p) => [p.clone().setZ(0.03), p.clone().lerp(PEL, 0.55).setZ(0.03), PEL.clone()]);
  mesh(tubes([...cal.map((p) => ({ pts: p, r: 0.07 })), { pts: uret, r: 0.11 }], 30, 10), mat(pale, { roughness: 0.4 }), kid); mesh(new T.SphereGeometry(0.3, 28, 18).scale(1.05, 1.25, 0.45), mat(pale), kid, PEL.x, PEL.y, 0.02);
  // Artery in (red) and vein out (blue), with branches running up between the pyramids to the cortex.
  const vess = (c: number, y: number, z: number, da: number) => { const L: { pts: T.Vector3[]; r: number }[] = [{ pts: [V(2.4, y + 0.25, z), V(1.3, y + 0.05, z), V(0.55, y, z), V(0.3, y, z)], r: 0.1 }]; angles.slice(0, -1).forEach((a, i) => { const b = (a + angles[i + 1]) / 2 + da, p = (k: number) => cen.clone().lerp(out(b), k).setZ(z); L.push({ pts: [V(0.3, y, z), p(0.38), p(0.7), cen.clone().lerp(out(b + 0.12), 0.84).setZ(z)], r: 0.035 }); }); mesh(tubes(L, 32, 8), mat(c, { roughness: 0.4 }), kid); };
  vess(C.red, 0.22, 0.05, -0.05); vess(C.blue, 0.02, 0.04, 0.06);
  const NU = 110, uDots = new T.InstancedMesh(new T.SphereGeometry(0.032, 8, 6), new T.MeshBasicMaterial({ color: 0xffffff }), NU), uPaths = cal.map((c) => [...c, ...uret.slice(1)]), uL = uPaths.map(lens), UD = Array.from({ length: NU }, () => [Math.floor(R() * uPaths.length), R()]); uDots.frustumCulled = false; kid.add(uDots);

  // One nephron, drawn very large. A kidney has about a million of them.
  const band = new T.PlaneGeometry(16, 9, 1, 36), bc = new Float32Array(band.attributes.position.count * 3), c1 = new T.Color(0x3a2a52), c2 = new T.Color(0x6a2f4a); for (let i = 0; i < band.attributes.position.count; i++) { const y = band.attributes.position.getY(i) - 0.1 * 0, k = y > 0.75 ? 0 : Math.min(1, 0.35 + 0.65 * ((0.75 - y) / 3.2)); (y > 0.75 ? new T.Color(0x2e3566) : c1.clone().lerp(c2, k)).toArray(bc, i * 3); } band.setAttribute("color", new T.BufferAttribute(bc, 3)); mesh(band, new T.MeshBasicMaterial({ vertexColors: true }), neph, 0, 0, -0.9).castShadow = false;
  const GL = V(-1.7, 1.55, 0); let w = V(); const knot: T.Vector3[] = []; for (let i = 0; i < 26; i++) { w = V(Math.sin(i * 2.1) * 0.24, Math.cos(i * 1.37) * 0.22, Math.sin(i * 0.83 + 1) * 0.22); knot.push(w.clone().add(GL)); }
  mesh(tubes([{ pts: [V(-3.4, 2.1, 0), V(-2.4, 1.75, 0), GL.clone().add(V(-0.25, 0.05, 0)), ...knot, GL.clone().add(V(-0.25, -0.08, 0)), V(-2.4, 1.2, 0), V(-2.2, 0.4, 0.2), V(-1.0, 0.2, 0.35), V(0.45, -0.2, 0.4), V(0.55, -1.9, 0.4), V(0.75, -2.08, 0.4)], r: 0.045, c0: C.red }, { pts: [V(0.75, -2.08, 0.4), V(0.95, -1.9, 0.4), V(0.95, -0.4, 0.4), V(1.4, 0.6, 0.3), V(2.3, 0.7, -0.1), V(3.4, 0.9, -0.1)], r: 0.045, c0: C.blue }], 200, 8), mat(0xffffff, { vertexColors: true }), neph);
  const cap = mesh(new T.SphereGeometry(0.5, 32, 20, Math.PI * 0.72, Math.PI * 1.56), new T.MeshPhysicalMaterial({ color: 0xf6e4c8, transparent: true, opacity: 0.35, side: T.DoubleSide, depthWrite: false, roughness: 0.3 }), neph, GL.x, GL.y, GL.z); cap.rotation.y = Math.PI; cap.castShadow = false;
  const segs: [number, T.Vector3[], number][] = [
    [C.gold, [V(-1.25, 1.45, 0), V(-0.9, 1.1, 0.2), V(-0.5, 1.6, -0.1), V(-0.2, 1.2, 0.25), V(0.1, 1.75, 0), V(0.35, 1.3, 0)], 0.11],
    [C.sky, [V(0.35, 1.3, 0), V(0.3, 0.4, 0), V(0.25, -1.2, 0), V(0.38, -2.05, 0)], 0.075],
    [C.violet, [V(0.38, -2.05, 0), V(0.62, -2.0, 0), V(0.72, -1.0, 0), V(0.75, 0.75, 0)], 0.09],
    [C.green, [V(0.75, 0.75, 0), V(0.3, 1.0, 0.25), V(-1.1, 1.05, 0.2), V(-0.4, 2.05, 0), V(0.7, 2.1, -0.1), V(1.7, 1.95, 0)], 0.1],
    [0xe9ecf6, [V(1.7, 1.95, 0), V(1.95, 1.4, 0), V(2.0, -0.5, 0), V(2.05, -2.75, 0)], 0.15]];
  const segMats = segs.map(([c]) => mat(c, { transparent: true, opacity: 0.62, roughness: 0.35, depthWrite: false })); segs.forEach(([, p, r], i) => mesh(tubes([{ pts: p, r }], 70, 14), segMats[i], neph));
  // Fluid filtered from the blood runs along the tubule. Most of it is taken back on the way: blue dots leaving are water going back to the blood.
  const curves = segs.map(([, p]) => new T.CatmullRomCurve3(p)), segLen = curves.map((c) => c.getLength()), tot = segLen.reduce((a, b) => a + b), cut = segLen.reduce((a, l, i) => (a.push((i ? a[i - 1] : 0) + l / tot), a), [] as number[]);
  const at = (u: number, o: T.Vector3) => { let i = 0; while (i < 4 && u > cut[i]) i++; const s0 = i ? cut[i - 1] : 0; return curves[i].getPointAt(Math.min(1, (u - s0) / (cut[i] - s0)), o); };
  const NF = 260, fl = new T.InstancedMesh(new T.SphereGeometry(0.045, 8, 6), new T.MeshBasicMaterial({ color: 0xffffff }), NF), F = Array.from({ length: NF }, () => ({ u: R(), th: 2, out: -1, d: V(), p: V() })); fl.frustumCulled = false; neph.add(fl);
  const pick = (f: (typeof F)[0]) => { const r = R(), left = urine() / GFR, b = (k: number, a: number, z: number) => a + (z - a) * k; f.th = r < 0.65 ? b(R(), 0.02, cut[0]) : r < 0.8 ? b(R(), cut[0], cut[1] * 0.98) : r < 0.86 ? b(R(), cut[2], cut[3]) : r < 1 - left ? b(R() ** 0.7, cut[3] + 0.02, 0.985) : 2; f.out = -1; };
  F.forEach(pick); const NS = 40, salt = new T.InstancedMesh(new T.SphereGeometry(0.03, 6, 5), new T.MeshBasicMaterial({ color: C.gold }), NS), SD = Array.from({ length: NS }, () => [R(), R()]); salt.frustumCulled = false; neph.add(salt);

  const lb = (t: string, o: T.Object3D, v: string) => st.label(t, o, () => get<boolean>("labels") && get<string>("view") === v);
  lb("Cortex: where blood is filtered", pin(kid, -0.62, 1.05, 0.05), "kidney"); lb("Pyramid in the medulla", pin(kid, -0.42, -0.25, 0.05), "kidney"); lb("Renal pelvis", pin(kid, 0.42, 0.0, 0.05), "kidney"); lb("Ureter, to the bladder", pin(kid, 1.06, -1.9, 0.05), "kidney"); lb("Artery in", pin(kid, 2.0, 0.6, 0.05), "kidney"); lb("Vein out", pin(kid, 2.05, -0.2, 0.05), "kidney");
  lb("Glomerulus: the filter", pin(neph, -1.7, 2.1, 0), "nephron"); lb("First tubule: takes back most water and all the sugar", pin(neph, -0.35, 2.35, 0), "nephron"); lb("Loop of Henle", pin(neph, 0.5, -2.2, 0), "nephron"); lb("Collecting duct: ADH sets how much water it takes back", pin(neph, 2.0, -1.4, 0), "nephron"); lb("Cortex", pin(neph, -3, 0.95, -0.8), "nephron"); lb("Medulla: saltier deeper down", pin(neph, -2.3, -2.3, -0.8), "nephron"); lb("Urine", pin(neph, 2.05, -2.65, 0), "nephron"); lb("Blood in", pin(neph, -3.2, 2.3, 0), "nephron");
  const setView = () => { const n = get<string>("view") === "nephron"; kid.visible = !n; neph.visible = n; if (n) st.view(0.3, 0.2, 9.4, 0, -0.1, 0, 4, 18); else st.view(0.4, 0.3, 7.2, 0.45, -0.25, 0, 3, 16); }; setView();
  const P = V(), M = new T.Matrix4(), cw = new T.Color(0x7cc7ff), cf = new T.Color(), Z = new T.Matrix4().makeScale(0, 0, 0);
  return {
    frame(dt) {
      tint();
      if (kid.visible) { const sp = 0.06 + 0.05 * urine(); for (let i = 0; i < NU; i++) { const d = UD[i]; d[1] = (d[1] + dt * sp * (0.8 + 0.4 * ((i * 7) % 5) / 5)) % 1; along(uPaths[d[0]], uL[d[0]], d[1], P); uDots.setMatrixAt(i, M.makeTranslation(P.x, P.y, P.z + 0.1)); uDots.setColorAt(i, uCol); } uDots.instanceMatrix.needsUpdate = true; uDots.instanceColor!.needsUpdate = true; }
      if (neph.visible) { for (let i = 0; i < NF; i++) { const f = F[i]; if (f.out < 0) { f.u += dt * 0.05; if (f.u >= f.th) { f.out = 0; at(f.th, f.p); f.d.set(R() - 0.5, R() - 0.5, R() * 0.6 + 0.2).normalize(); } else if (f.u > 1) { f.u = 0; pick(f); } } if (f.out >= 0) { f.out += dt * 1.2; if (f.out > 1) { f.u = 0; pick(f); fl.setMatrixAt(i, Z); continue; } P.copy(f.p).addScaledVector(f.d, 0.15 + f.out * 0.5); const s = 1 - f.out * 0.7; fl.setMatrixAt(i, M.makeScale(s, s, s).setPosition(P)); fl.setColorAt(i, cw); continue; } at(f.u, P); fl.setMatrixAt(i, M.makeTranslation(P.x, P.y, P.z)); fl.setColorAt(i, cf.set(0xfff8dc).lerp(uCol, Math.max(0, (f.u - cut[3]) / (1 - cut[3])))); } fl.instanceMatrix.needsUpdate = true; fl.instanceColor!.needsUpdate = true;
        for (let i = 0; i < NS; i++) { const s = SD[i]; s[1] += dt * 0.6; if (s[1] > 1) { s[0] = R(); s[1] = 0; } curves[2].getPointAt(0.15 + s[0] * 0.8, P); P.x += 0.12 + s[1] * 0.7; P.z += Math.sin(i) * 0.2 * s[1]; salt.setMatrixAt(i, M.makeTranslation(P.x, P.y, P.z)); } salt.instanceMatrix.needsUpdate = true;
        segMats[4].color.set(0xe9ecf6).lerp(uCol, 0.35); }
    },
    change(id) { if (id === "view") setView(); if (id === "drink") F.forEach((f) => { if (f.out < 0 && f.u < f.th) pick(f); }); },
    read() { const u = urine(), c = conc(), adh = c > 700 ? "High: saving water" : c > 250 ? "Medium" : "Low: letting water go", r: [string, string][] = [["Filtered from the blood", "About 180 litres a day"], ["Urine made", fix(u, 1) + " litres a day"], ["Water taken back", fix(100 * (1 - u / GFR), 1) + "%"], ["Urine strength", Math.round(c) + " mOsm/kg, " + (c > 800 ? "dark yellow" : c > 350 ? "straw yellow" : "pale")], ["ADH, the save-water signal", adh]]; if (get("drink") + 0.1 < MIN) r[1][1] += ": too little to drink, you will get thirsty"; return r; },
  };
}
