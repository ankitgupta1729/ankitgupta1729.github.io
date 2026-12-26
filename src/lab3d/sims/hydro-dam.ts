import * as T from "three"; import { Stage, C, mat, metal, mesh, box, rod, fix, V, TAU } from "../stage"; import type { Get, Sim } from "../types";
// A slice through a concrete gravity dam and its power house, like a museum section model. 1 unit = 40 m.
// Flow through the turbine comes from the wicket-gate opening and the net head; power is P = ρ g Q H η.
const U = 40, TW = 0.5, RHO = 1000, G = 9.81, D = 5, A0 = 2.6, CREST = 5.8;
export default function (st: Stage, get: Get): Sim {
  st.view(2.4, 4.4, 14.4, 1.3, 2.3, -1, 5, 30); const g = st.root; st.floor(-1.35, 13);
  const lab = (t: string, x: number, y: number, z: number) => { const o = new T.Object3D(); o.position.set(x, y, z); g.add(o); st.label(t, o, () => get<boolean>("labels")); return o; };
  // The ground, cut open at the front.
  mesh(box(14.2, 1.3, 3.5, 0.06), mat(0x6e5a46, { roughness: 0.95 }), g, 1.3, -0.65, -1.45); mesh(new T.BoxGeometry(14.1, 0.04, 3.4), mat(0x5d6b4a, { roughness: 1 }), g, 1.3, -0.02, -1.45);
  // The dam: a wedge of concrete, upright on the water side and sloping on the dry side.
  const sh = new T.Shape(); sh.moveTo(0, 0); sh.lineTo(0, CREST); sh.lineTo(0.65, CREST); sh.lineTo(0.65, CREST - 0.7); sh.lineTo(4.6, 0); sh.closePath();
  const dg = new T.ExtrudeGeometry(sh, { depth: 3.2, bevelEnabled: false }); dg.translate(0, 0, -3.2); mesh(dg, mat(0xc9c6bd, { roughness: 0.85 }), g);
  // Crest road and the hoist that lifts the intake gate.
  mesh(new T.BoxGeometry(0.7, 0.06, 3.2), mat(0x55585f), g, 0.32, CREST + 0.03, -1.6);
  const hoist = new T.Group(); hoist.position.set(-0.05, CREST, 0); g.add(hoist); const steel = metal(0x6f7a8c); for (const z of [-0.32, 0.12]) rod(V(0, 0, z), V(0, 0.7, z), 0.04, steel, hoist); mesh(new T.BoxGeometry(0.22, 0.14, 0.6), metal(C.gold, { roughness: 0.4 }), hoist, 0, 0.72, -0.1);
  // Reservoir and river. The water is see-through so the intake shows.
  const water = mat(0x3f8fd8, { transparent: true, opacity: 0.5, roughness: 0.1, metalness: 0, depthWrite: false }), res = mesh(new T.BoxGeometry(5.4, 1, 3.2), water, g, -2.7, 0, -1.6); res.castShadow = false;
  const surf = mesh(new T.PlaneGeometry(5.4, 3.2, 1, 1), mat(0x7cc0ff, { transparent: true, opacity: 0.55, roughness: 0.05, metalness: 0.1, depthWrite: false }), g, -2.7, 0, -1.6); surf.rotation.x = -Math.PI / 2; surf.castShadow = false;
  const river = mesh(new T.BoxGeometry(1.75, TW, 2.3), water, g, 7.52, TW / 2, -1.15); river.castShadow = false;
  // Intake, penstock and the gate that can shut it.
  const IY = 0.95, pipe = metal(0x8e5b3a, { roughness: 0.5, metalness: 0.6 });
  const path = new T.CatmullRomCurve3([V(-0.25, IY, 0), V(0.9, IY, 0), V(3.3, 0.78, 0), V(4.6, 0.62, 0), V(5.05, 0.58, 0)], false, "catmullrom", 0.2);
  mesh(new T.TubeGeometry(path, 80, 0.2, 20), pipe, g); const bell = mesh(new T.CylinderGeometry(0.2, 0.32, 0.25, 24, 1, true), metal(0x6a7180, { side: T.DoubleSide }), g, -0.3, IY, 0); bell.rotation.z = Math.PI / 2;
  const gate = mesh(box(0.08, 0.6, 0.6, 0.02), metal(0x4b5568, { roughness: 0.35 }), g, -0.47, IY, 0); rod(V(-0.47, IY, 0), V(-0.47, CREST + 0.6, 0), 0.015, metal(0x9aa3b5), g).name = "cable"; const cable = g.getObjectByName("cable") as T.Mesh;
  // Power house at the foot of the dam, cut open at the front.
  const ph = new T.Group(); ph.position.set(5.6, 0, 0); g.add(ph); const wall = mat(0xd8d3c6, { roughness: 0.8 });
  mesh(new T.BoxGeometry(2.0, 2.6, 0.12), wall, ph, 0, 1.3, -1.55); mesh(new T.BoxGeometry(0.12, 2.2, 1.6), wall, ph, 0.95, 1.5, -0.8); mesh(new T.BoxGeometry(2.1, 0.12, 1.0), mat(0x8d97a8, { roughness: 0.6 }), ph, 0, 2.66, -1.05); mesh(new T.BoxGeometry(2.0, 0.08, 1.6), mat(0x9aa0aa, { roughness: 0.9 }), ph, 0, 1.05, -0.8);
  const TY = 0.58, runner = new T.Group(); runner.position.set(0, TY, 0); ph.add(runner);
  // Spiral case (see-through), wicket gates and the runner.
  const sp: T.Vector3[] = []; for (let i = 0; i <= 40; i++) { const a = Math.PI + (i / 40) * TAU * 0.92, r = 0.82 - 0.3 * (i / 40); sp.push(V(Math.cos(a) * r, TY, Math.sin(a) * r)); }
  const spiral = mesh(new T.TubeGeometry(new T.CatmullRomCurve3(sp), 80, 0.17, 16), metal(0x8e5b3a, { transparent: true, opacity: 0.35, depthWrite: false, roughness: 0.5 }), ph); spiral.castShadow = false;
  const wk = new T.InstancedMesh(new T.BoxGeometry(0.16, 0.22, 0.02), metal(0xc9ced8, { roughness: 0.3 }), 16); ph.add(wk);
  const crown = new T.LatheGeometry([V(0.0, 0.12), V(0.3, 0.1), V(0.36, 0.04), V(0.36, 0.0)].map((p) => new T.Vector2(p.x, p.y)), 36); mesh(crown, metal(0xb8a06a, { roughness: 0.3 }), runner);
  const bl = new T.PlaneGeometry(0.3, 0.22, 4, 3), ba = bl.attributes.position as T.BufferAttribute; for (let i = 0; i < ba.count; i++) { const x = ba.getX(i), y = ba.getY(i); ba.setXYZ(i, x + 0.15, y - 0.08, Math.sin((x + 0.15) * 6) * 0.06 + y * 0.25); } bl.computeVertexNormals();
  const blades = new T.InstancedMesh(bl, metal(0xd6b878, { side: T.DoubleSide, roughness: 0.25 }), 13); const M = new T.Matrix4(), Q = new T.Quaternion(), Y = V(0, 1, 0), ONE = V(1, 1, 1); for (let i = 0; i < 13; i++) { Q.setFromAxisAngle(Y, (i / 13) * TAU); M.compose(V(), Q, ONE); blades.setMatrixAt(i, M); } runner.add(blades);
  const draft = new T.CatmullRomCurve3([V(0, TY - 0.15, 0), V(0, 0.18, 0), V(0.4, 0.12, 0), V(1.2, 0.18, 0)], false, "catmullrom", 0.3); mesh(new T.TubeGeometry(draft, 40, 0.2, 16), metal(0x66707f, { transparent: true, opacity: 0.45, depthWrite: false }), ph).castShadow = false;
  // Shaft and generator: a spinning rotor with 40 magnet poles inside a fixed stator (cut open).
  const rot = new T.Group(); rot.position.set(0, 0, 0); ph.add(rot); rod(V(0, TY, 0), V(0, 1.95, 0), 0.045, metal(0xa9b1c0), rot); const GY = 1.62;
  const stator = mesh(new T.LatheGeometry([new T.Vector2(0.62, -0.24), new T.Vector2(0.72, -0.24), new T.Vector2(0.72, 0.24), new T.Vector2(0.62, 0.24)], 64, Math.PI * 0.25, Math.PI * 1.5), metal(0x3d4a6a, { side: T.DoubleSide, roughness: 0.4 }), ph, 0, GY, 0);
  mesh(new T.CylinderGeometry(0.5, 0.5, 0.42, 48), metal(0x5a6274), rot, 0, GY, 0); const poles = new T.InstancedMesh(new T.BoxGeometry(0.06, 0.4, 0.09), mat(0xc0603a, { roughness: 0.4, metalness: 0.5 }), 40); for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU; Q.setFromAxisAngle(Y, -a); M.compose(V(Math.cos(a) * 0.54, GY, Math.sin(a) * 0.54), Q, ONE); poles.setMatrixAt(i, M); } rot.add(poles);
  mesh(new T.CylinderGeometry(0.3, 0.3, 0.18, 32), metal(0x707a8c), rot, 0, 2.0, 0);
  // Transformer on the roof and a pylon taking the power away.
  mesh(box(0.55, 0.5, 0.45, 0.04), mat(0x6c7a5a, { roughness: 0.6 }), ph, -0.4, 2.97, -1.1); const fin = mat(0x58664a); for (let i = -2; i <= 2; i++) mesh(new T.BoxGeometry(0.02, 0.4, 0.5), fin, ph, -0.4 + i * 0.1, 2.95, -0.84);
  const py = new T.Group(); py.position.set(7.6, 0, -2.7); g.add(py); const lat = metal(0x9aa3b5, { roughness: 0.5 }); for (const [x, z] of [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]]) rod(V(x, 0, z), V(x * 0.25, 3.4, z * 0.25), 0.025, lat, py); for (const y of [2.6, 3.2]) rod(V(-0.7, y, 0), V(0.7, y, 0), 0.025, lat, py);
  for (const [k, y] of [[-0.6, 2.6], [0.6, 2.6], [0, 3.2]] as [number, number][]) { const a = V(5.2 + k * 0.3, 3.1, -1.1), b = V(7.6 + k, y, -2.7), c = new T.CatmullRomCurve3([a, a.clone().lerp(b, 0.5).add(V(0, -0.2, 0)), b]); mesh(new T.TubeGeometry(c, 16, 0.012, 5), mat(0x222533), g).castShadow = false; }
  // The head: from the river's surface up to the reservoir's.
  const dash = mat(C.gold, { emissive: C.gold, emissiveIntensity: 0.4 }); mesh(new T.BoxGeometry(13.6, 0.02, 0.02), dash, g, 1.3, TW, 0.12).castShadow = false; const hBar = mesh(new T.BoxGeometry(0.04, 1, 0.04), dash, g, -4.9, 0, 0.12); hBar.castShadow = false; const hTop = mesh(new T.BoxGeometry(0.4, 0.03, 0.03), dash, g, -4.9, 0, 0.12); const hMid = new T.Object3D(); g.add(hMid); const hLab = st.label("", hMid);
  const resLab = lab("Reservoir", -3.2, 0, -0.4); lab("Intake gate", -0.5, IY + 0.4, 0.3); lab("Penstock (pipe)", 2.6, 1.15, 0.2); lab("Dam", 1.6, 3.4, 0); lab("Wicket gates and turbine", 5.6, 0.95, 0.5); lab("Generator", 5.6, 2.15, 0.6); lab("Power lines", 7.6, 3.6, -2.7); lab("River", 7.5, TW + 0.15, 0.1);
  // Water parcels running along the intake, the penstock, round the runner and out of the draft tube.
  const full = new T.CurvePath<T.Vector3>(); full.add(new T.LineCurve3(V(-4.5, IY + 0.1, -0.2), V(-0.25, IY, 0))); full.add(path); const sw: T.Vector3[] = []; for (let i = 0; i <= 20; i++) { const a = Math.PI + (i / 20) * TAU * 0.9, r = 0.55 - 0.4 * (i / 20); sw.push(V(5.6 + Math.cos(a) * r, TY - 0.08 * (i / 20), Math.sin(a) * r)); } full.add(new T.CatmullRomCurve3([V(5.05, 0.58, 0), ...sw])); full.add(new T.CatmullRomCurve3(draft.points.map((p) => p.clone().add(V(5.6, 0, 0))).concat([V(8.0, 0.25, 0)])));
  const NP = 320, drops = new T.InstancedMesh(new T.SphereGeometry(0.03, 8, 6), new T.MeshBasicMaterial({ color: 0xd8f0ff }), NP); drops.frustumCulled = false; g.add(drops); const ps = Array.from({ length: NP }, () => ({ s: Math.random(), o: V((Math.random() - 0.5) * 0.24, (Math.random() - 0.5) * 0.24, (Math.random() - 0.5) * 0.24) })), P = V(), Qi = new T.Quaternion(), len = full.getLength();
  let r = { Q: 0, v: 0, hf: 0, Hn: 0, eta: 0, P: 0, run: false }, ang = 0;
  const solve = () => {
    const H = get("head"), a = get("gate") / 100, open = get<boolean>("intake"), L = 60 + 1.2 * H, Ap = Math.PI * D * D / 4; let Hn = H, Q = 0, v = 0, hf = 0;
    if (open && a > 0) for (let k = 0; k < 20; k++) { Q = 0.95 * a * A0 * Math.sqrt(2 * G * Hn); v = Q / Ap; hf = (0.012 * (L / D) + 0.5) * v * v / (2 * G); Hn = H - hf; }
    const eta = Math.max(0, 0.94 - 0.55 * (a - 0.8) ** 2) * 0.98, P = RHO * G * Q * Hn * eta; r = { Q, v, hf, Hn, eta, P, run: P > 0 };
    const top = TW + H / U; res.scale.y = top; res.position.y = top / 2; surf.position.y = top + 0.003; hBar.scale.y = top - TW; hBar.position.y = (top + TW) / 2; hTop.position.y = top; hMid.position.set(-4.9, (top + TW) / 2 + 0.1, 0.12); hLab.textContent = `Head ${fix(H, 0)} m`;
    resLab.position.y = top + 0.1; gate.position.y = open ? IY + 0.65 : IY; cable.scale.y = CREST + 0.6 - gate.position.y; cable.position.y = (CREST + 0.6 + gate.position.y) / 2;
    for (let i = 0; i < 16; i++) { const t = (i / 16) * TAU; Q_.setFromAxisAngle(Y, -t - Math.PI / 2 + (1 - a) * 1.25 - 0.15); M.compose(V(Math.cos(t) * 0.5, TY, Math.sin(t) * 0.5), Q_, ONE); wk.setMatrixAt(i, M); } wk.instanceMatrix.needsUpdate = true;
  };
  const Q_ = new T.Quaternion(); solve();
  return {
    frame(dt) {
      // A real generator turns at a fixed 150 rpm to make 50 Hz; here it is slowed ten times.
      if (r.run) ang += dt * (150 / 60) * TAU * 0.1; runner.rotation.y = rot.rotation.y = -ang; surf.position.y += Math.sin(performance.now() / 700) * 0.0004;
      drops.visible = get<boolean>("water") && r.Q > 0; if (!drops.visible) return; const sp = (0.15 + r.v * 0.12) / len * 3.2;
      ps.forEach((p, i) => { p.s += dt * sp; if (p.s > 1) p.s -= 1; full.getPointAt(p.s, P); P.add(p.o); M.compose(P, Qi, ONE); drops.setMatrixAt(i, M); }); drops.instanceMatrix.needsUpdate = true;
    },
    read() {
      if (!get<boolean>("intake")) return [["Power", "0 MW"], ["Why", "The intake gate is shut, so no water reaches the turbine"]];
      if (r.Q === 0) return [["Power", "0 MW"], ["Why", "The wicket gates are closed"]];
      return [["Power", `${fix(r.P / 1e6, 1)} MW`], ["Water through the turbine", `${fix(r.Q, 1)} m³ (tonnes) a second`], ["Speed in the pipe", `${fix(r.v, 1)} m/s, losing ${fix(r.hf, 1)} m of head to friction`], ["Turbine and generator together", `${fix(r.eta * 100, 0)}% efficient`], ["Energy in a day", `${fix(r.P * 24 / 1e9, 2)} GWh`]];
    },
    change(id) { if (id !== "labels" && id !== "water") solve(); },
  };
}
