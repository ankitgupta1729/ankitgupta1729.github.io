import * as T from "three"; import { Stage, mat, mesh, V, TAU } from "../stage"; import { pin } from "./lungs"; import { boneGeo, place, placeAt } from "./fish-to-land"; import { skull, HOM } from "./human-evolution"; import type { Get, Sim } from "../types";
// A stylised adult skeleton, about 1.75 m tall, facing you. One scene unit is 25 cm. Each group of bones has its own material so it can be lit up.
export const GROUPS: Record<string, [name: string, count: number, parts: string, job: string]> = {
  skull: ["Skull", 29, "22 in the skull (8 round the brain, 14 in the face), the hyoid in the neck, and 6 tiny ear bones", "Guards the brain; holds the eyes, ears and teeth"],
  spine: ["Spine", 26, "7 in the neck, 12 in the chest, 5 in the lower back, then the sacrum and the tailbone, each made of bones that fused", "Holds you upright, bends and twists, and guards the spinal cord"],
  ribs: ["Ribs and breastbone", 25, "12 pairs of ribs and the breastbone (sternum)", "Guard the heart and lungs, and move to help you breathe"],
  shoulder: ["Shoulder girdle", 4, "A collarbone (clavicle) and a shoulder blade (scapula) on each side", "Joins each arm to the body and lets it swing in almost any direction"],
  arms: ["Arms", 6, "Upper arm bone (humerus), then the radius and ulna in the forearm, on each side", "Reach and lift; the forearm bones cross to turn the palm over"],
  hands: ["Hands", 54, "27 in each: 8 wrist bones, 5 palm bones and 14 finger bones", "Grip and fine work; the thumb can touch each fingertip"],
  pelvis: ["Hips (pelvis)", 2, "Two hip bones, each grown from three bones that fused; the sacrum joins them at the back", "Carries the weight of the upper body to the legs and holds the organs of the belly"],
  legs: ["Legs", 8, "Thigh bone (femur), kneecap, shin bone (tibia) and fibula, on each side", "Carry your weight and walk; the femur is the longest bone, about a quarter of your height"],
  feet: ["Feet", 52, "26 in each: 7 ankle bones, 5 long foot bones and 14 toe bones", "Arches spread your weight and spring each step"],
};
export default function (st: Stage, get: Get): Sim {
  st.view(2.6, 4.4, 11.5, 0, 3.55, 0, 4, 24); const g = st.root; st.floor(0, 4);
  const col = 0xece2c8, M: Record<string, T.MeshStandardMaterial> = {}; for (const k in GROUPS) M[k] = mat(col, { roughness: 0.55, emissive: 0xffb020, emissiveIntensity: 0 });
  const dark = mat(0x2a2030, { roughness: 0.9 }), B = (m: T.Material, a: T.Vector3, b: T.Vector3, r: number, to: T.Object3D) => { const o = mesh(boneGeo(), m, to); place(o, a, b, r); return o; };
  const ell = (m: T.Material, to: T.Object3D, x: number, y: number, z: number, rx: number, ry: number, rz: number, seg = 20) => { const o = mesh(new T.SphereGeometry(1, seg, Math.round(seg * 0.7)), m, to, x, y, z); o.scale.set(rx, ry, rz); return o; };
  // The body: hips go up and down a little while walking; the torso hangs from them.
  const body = new T.Group(); g.add(body);
  // Skull, from the skull shared with the human evolution model.
  const sk = skull(HOM.find((h) => h.id === "sap")!.sk, M.skull, dark); sk.g.scale.setScalar(0.86); sk.g.rotation.y = -Math.PI / 2; sk.g.position.set(0, 6.62, 0.04); body.add(sk.g);
  // Spine: the middle of each vertebra follows an S curve seen from the side. n from 0 (top of the neck) to 23 (lowest back bone).
  const vy = (n: number) => 6.18 - n * 0.092 - Math.max(0, n - 7) * 0.012, vz = (y: number) => -0.3 + 0.07 * Math.sin(((y - 4.0) / 2.2) * TAU * 0.95 + 0.4) - 0.05 * Math.exp(-(((y - 6.0) / 0.25) ** 2));
  const vb = new T.InstancedMesh(new T.CylinderGeometry(1, 1, 1, 16), M.spine, 24), vp = new T.InstancedMesh(new T.ConeGeometry(1, 1, 8), M.spine, 24), m4 = new T.Matrix4(), q = new T.Quaternion(), sc = V(), ps = V();
  for (let n = 0; n < 24; n++) { const y = vy(n), r = 0.055 + n * 0.0035, h = 0.06 + n * 0.0016, z = vz(y); vb.setMatrixAt(n, m4.compose(ps.set(0, y, z), q.identity(), sc.set(r * 1.25, h, r))); q.setFromAxisAngle(V(1, 0, 0), -Math.PI / 2 - 0.35); vp.setMatrixAt(n, m4.compose(ps.set(0, y - 0.02, z - r - 0.05), q, sc.set(0.025, 0.12, 0.03))); }
  vb.castShadow = vp.castShadow = true; body.add(vb, vp);
  const sac = ell(M.spine, body, 0, 3.75, -0.3, 0.17, 0.26, 0.09); sac.rotation.x = 0.35; ell(M.spine, body, 0, 3.47, -0.23, 0.04, 0.07, 0.04);
  // Ribs: 12 pairs, each an arc from the spine round to the front, falling as it goes; costal cartilage (paler) joins most of them to the breastbone.
  const cart = mat(0xdde7ee, { roughness: 0.4 }); const ribGeos: T.BufferGeometry[] = [], cartGeos: T.BufferGeometry[] = [];
  const yst = (i: number) => 5.5 - i * 0.115; // where rib i's cartilage meets the breastbone
  for (let i = 0; i < 12; i++) { const y0 = vy(7 + i), a = 0.3 + 0.36 * Math.sin((Math.PI * (i + 1.6)) / 14.5), b = 0.32 + 0.06 * Math.sin((Math.PI * (i + 1)) / 13), zc = vz(y0) + b - 0.02, end = i < 7 ? 0.84 - i * 0.02 : i < 10 ? 0.72 - (i - 7) * 0.04 : 0.5, drop = i < 7 ? y0 - yst(i) + 0.1 + i * 0.03 : 0.42 + (i - 7) * 0.04;
    for (const s of [-1, 1]) { const pt = (t: number) => V(s * a * Math.sin(t * Math.PI), y0 - drop * Math.sin((t / end) * Math.PI * 0.5) ** 1.4, zc - b * Math.cos(t * Math.PI)); const pts = Array.from({ length: 14 }, (_, k) => pt((k / 13) * end)); ribGeos.push(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 40, 0.028 - i * 0.0006, 6));
      if (i < 10) { const e = pt(end), to = i < 7 ? V(s * 0.06, yst(i), zc + b + 0.03) : V(s * (0.14 + (i - 7) * 0.06), yst(6) - 0.06 - (i - 7) * 0.1, e.z + 0.05); cartGeos.push(new T.TubeGeometry(new T.CatmullRomCurve3([e, e.clone().lerp(to, 0.5).add(V(0, -0.03, 0.03)), to]), 12, 0.024, 6)); } } }
  const merge = (gs: T.BufferGeometry[]) => { const pos: number[] = [], nor: number[] = []; for (const q2 of gs) { const n = q2.toNonIndexed(); pos.push(...n.attributes.position.array); nor.push(...n.attributes.normal.array); } const m = new T.BufferGeometry(); m.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); m.setAttribute("normal", new T.Float32BufferAttribute(nor, 3)); return m; };
  mesh(merge(ribGeos), M.ribs, body); mesh(merge(cartGeos), cart, body);
  const stern = mesh(new T.CylinderGeometry(0.07, 0.05, 0.85, 12), M.ribs, body, 0, 5.15, 0.36); stern.scale.z = 0.35; stern.rotation.x = 0.18; ell(M.ribs, body, 0, 5.6, 0.34, 0.1, 0.07, 0.035);
  // Shoulder girdle: collarbones and shoulder blades.
  const shoulderAt = (s: number) => V(s * 0.74, 5.72, -0.05);
  for (const s of [-1, 1]) { mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(s * 0.08, 5.64, 0.3), V(s * 0.3, 5.7, 0.28), V(s * 0.55, 5.78, 0.1), shoulderAt(s).add(V(-s * 0.04, 0.08, 0.02))]), 24, 0.032, 8), M.shoulder, body);
    const sh = new T.Shape([new T.Vector2(0, 0), new T.Vector2(0.4, 0.04), new T.Vector2(0.12, -0.78)].map((v) => v)); const sg = new T.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.02, bevelSegments: 2 }); const scap = mesh(sg, M.shoulder, body, s * 0.24, 5.62, -0.5); scap.scale.set(s * 0.9, 0.85, 1); scap.rotation.y = s * 0.45; ell(M.shoulder, body, s * 0.66, 5.66, -0.12, 0.07, 0.07, 0.07); }
  // Pelvis: the wings of the hip bones, the ring in front, and the sockets for the thigh bones.
  for (const s of [-1, 1]) { const wing = mesh(new T.SphereGeometry(0.34, 28, 18, 0, Math.PI * 0.9, Math.PI * 0.18, Math.PI * 0.5), M.pelvis, body, s * 0.2, 3.82, -0.12); wing.material.side = T.DoubleSide; wing.scale.set(1, 1.05, 0.75); wing.rotation.set(-0.15, s > 0 ? -0.35 : Math.PI + 0.35, 0);
    const ring = mesh(new T.TorusGeometry(0.075, 0.04, 10, 24), M.pelvis, body, s * 0.15, 3.5, 0.12); ring.rotation.set(0, s * 0.55, 0); ell(M.pelvis, body, s * 0.3, 3.7, 0.02, 0.1, 0.1, 0.1); }
  const brim = mesh(new T.TorusGeometry(0.27, 0.045, 10, 40), M.pelvis, body, 0, 3.68, 0.0); brim.rotation.x = Math.PI / 2 - 0.9; brim.scale.set(1.08, 0.85, 1); ell(M.pelvis, body, 0, 3.53, 0.17, 0.05, 0.08, 0.04);
  // Limbs hang from joints that can turn, for walking.
  type Limb = { top: T.Group; mid: T.Group; end: T.Group };
  const leg = (s: number): Limb => { const top = new T.Group(); top.position.set(s * 0.33, 3.68, 0.03); body.add(top); B(M.legs, V(0, 0.05, 0), V(-s * 0.05, -1.66, 0), 0.085, top); ell(M.legs, top, 0, 0, 0, 0.09, 0.09, 0.09); B(M.legs, V(s * 0.09, 0.02, -0.02), V(s * 0.1, -0.12, -0.02), 0.07, top);
    const mid = new T.Group(); mid.position.set(-s * 0.05, -1.68, 0); top.add(mid); ell(M.legs, mid, 0, 0.04, 0.1, 0.055, 0.07, 0.03); B(M.legs, V(0, -0.02, 0), V(0, -1.55, -0.02), 0.08, mid); B(M.legs, V(s * 0.1, -0.08, -0.04), V(s * 0.1, -1.5, -0.04), 0.035, mid);
    const end = new T.Group(); end.position.set(0, -1.6, -0.02); mid.add(end); return { top, mid, end }; };
  const arm = (s: number): Limb => { const top = new T.Group(); top.position.copy(shoulderAt(s)); body.add(top); B(M.arms, V(0, 0, 0), V(s * 0.08, -1.18, 0), 0.07, top); ell(M.arms, top, 0, 0, 0, 0.075, 0.075, 0.075);
    const mid = new T.Group(); mid.position.set(s * 0.08, -1.2, 0); top.add(mid); B(M.arms, V(s * 0.05, -0.02, -0.03), V(s * 0.04, -1.0, -0.04), 0.045, mid); B(M.arms, V(-s * 0.04, -0.02, 0.03), V(s * 0.08, -1.0, 0.04), 0.04, mid);
    const end = new T.Group(); end.position.set(s * 0.06, -1.03, 0); end.scale.setScalar(1.3); mid.add(end); return { top, mid, end }; };
  const L = [leg(-1), leg(1)], A = [arm(-1), arm(1)];
  // Hands (palms forward, thumbs outward) and feet, with instanced small bones.
  const small = (m: T.Material, n: number) => { const o = new T.InstancedMesh(boneGeo(), m, n); o.castShadow = true; return o; }, nub = (m: T.Material, n: number) => { const o = new T.InstancedMesh(new T.SphereGeometry(1, 10, 8), m, n); o.castShadow = true; return o; };
  A.forEach((a, h) => { const s = h ? 1 : -1, fb = small(M.hands, 19), cb = nub(M.hands, 8); a.end.add(fb, cb); let k = 0;
    for (let c = 0; c < 8; c++) cb.setMatrixAt(c, m4.compose(ps.set(s * (-0.06 + (c % 4) * 0.04), -0.05 - Math.floor(c / 4) * 0.055, 0), q.identity(), sc.setScalar(0.032)));
    for (let f = 0; f < 5; f++) { const thumb = f === 0, x0 = s * (thumb ? 0.07 : 0.055 - (f - 1) * 0.037), base = V(thumb ? s * 0.05 : x0 * 0.7, -0.14, thumb ? 0.03 : 0), dir = thumb ? V(s * 0.3, -0.9, 0.35).normalize() : V(x0 * 0.6, -1, 0).normalize(), lens = thumb ? [0.17, 0.12, 0.09] : [0.24, 0.13 - Math.abs(f - 2.5) * 0.01, 0.08, 0.06].map((l, i) => (f === 4 ? l * 0.82 : l) * (i ? 1 : 1)); let p = base.clone();
      for (let j = 0; j < lens.length; j++) { const e = p.clone().addScaledVector(dir, lens[j]); placeAt(fb, k++, p, e, j ? 0.026 : 0.03); p = e.addScaledVector(dir, 0.012); dir.z += 0.08; dir.normalize(); } } fb.count = k; });
  L.forEach((l, h) => { const s = h ? 1 : -1, fb = small(M.feet, 19), tb = nub(M.feet, 7); l.end.add(fb, tb); let k = 0;
    const tars: [number, number, number, number][] = [[0, -0.12, -0.02, 0.09], [0, -0.22, -0.16, 0.1], [0, -0.17, 0.1, 0.065], [s * 0.08, -0.22, 0.12, 0.055], [-s * 0.07, -0.2, 0.2, 0.042], [-s * 0.02, -0.21, 0.21, 0.04], [s * 0.03, -0.22, 0.21, 0.04]];
    tars.forEach(([x, y, z, r], i) => tb.setMatrixAt(i, m4.compose(ps.set(x, y, z), q.identity(), sc.set(r, r * (i === 1 ? 0.85 : 0.9), r * (i === 1 ? 1.5 : 1.1)))));
    for (let t = 0; t < 5; t++) { const x = -s * 0.1 + s * t * 0.055, base = V(x * 0.7, -0.22, 0.25), dir = V(x * 0.25, -0.33, 1).normalize(), lens = t === 0 ? [0.3, 0.1, 0.07] : [0.28 - t * 0.02, 0.06, 0.035, 0.03]; let p = base.clone(); for (let j = 0; j < lens.length; j++) { const e = p.clone().addScaledVector(dir, lens[j]); placeAt(fb, k++, p, e, t === 0 ? (j ? 0.03 : 0.035) : j ? 0.018 : 0.022); p = e.addScaledVector(dir, 0.01); dir.y = j ? -0.15 : 0.0; dir.normalize(); } } fb.count = k; });
  // Names, set beside each group.
  const show = () => get<boolean>("labels"), pick = () => get<string>("group"), tags: [string, T.Object3D][] = [["skull", pin(body, 0.45, 6.95, 0)], ["spine", pin(body, -0.15, 4.4, -0.3)], ["ribs", pin(body, 0.55, 5.0, 0.2)], ["shoulder", pin(body, -0.7, 5.95, 0)], ["arms", pin(A[1].top, 0.25, -0.6, 0)], ["hands", pin(A[0].end, -0.1, -0.5, 0.05)], ["pelvis", pin(body, 0.55, 3.95, 0.1)], ["legs", pin(L[0].mid, -0.15, -0.5, 0)], ["feet", pin(L[1].end, 0.25, -0.1, 0.3)]];
  for (const [k, o] of tags) st.label(GROUPS[k][0], o, () => show() && (pick() === "none" || pick() === k));
  const light = () => { const p = pick(); for (const k in M) { M[k].emissiveIntensity = k === p ? 0.55 : 0; M[k].color.set(k === p || p === "none" ? col : 0xb9b2a4); } };
  light(); let t = 0, w = 0;
  return {
    frame(dt) { const walk = get<string>("pose") === "walk"; w += ((walk ? 1 : 0) - w) * Math.min(1, dt * 3); t += dt * get("speed");
      const ph = t * TAU, k = w; body.position.y = k * (0.04 * Math.cos(2 * ph) - 0.03);
      L.forEach((l, i) => { const p = ph + i * Math.PI; l.top.rotation.x = -k * 0.42 * Math.sin(p); l.mid.rotation.x = k * (0.55 * Math.max(0, Math.sin(p + 1.9)) + 0.08); l.end.rotation.x = -k * 0.25 * Math.sin(p + 0.6); });
      A.forEach((a, i) => { const p = ph + (1 - i) * Math.PI; a.top.rotation.x = -k * 0.35 * Math.sin(p); a.mid.rotation.x = -k * (0.25 + 0.15 * Math.sin(p)); a.top.rotation.z = (i ? 1 : -1) * 0.05; }); },
    change(id) { if (id === "group") light(); },
    read() { const p = pick(); if (p === "none" || !GROUPS[p]) return [["Bones in an adult", "About 206"], ["At birth", "About 270 to 300, many of which later fuse"], ["Share of body mass", "Roughly 15%"], ["Tip", "Pick a group to light it up"]]; const [n, c, parts, job] = GROUPS[p]; return [["Group", n], ["Bones", `${c} of the 206`], ["Made of", parts], ["Its job", job]]; },
  };
}
