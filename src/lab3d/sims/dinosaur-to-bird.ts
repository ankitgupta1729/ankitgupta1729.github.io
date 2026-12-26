import * as T from "three"; import { Stage, mat, mesh, V, TAU } from "../stage"; import type { Get, Sim } from "../types"; import { BONE, Tube, boneGeo, place, placeAt, lerp, clamp, smooth, mix, skin } from "./fish-to-land";
export const BIRD = [
  { name: "Small feathered dinosaur, like Sinosauropteryx", when: "About 125 million years ago (its relatives lived much earlier too)", tail: "About 60 bones in a long tail", mouth: "Teeth", chest: "Many such dinosaurs had a wishbone; no keel", fly: "No: fluffy feathers for warmth and show" },
  { name: "Archaeopteryx", when: "About 150 million years ago", tail: "About 22 bones in a long bony tail", mouth: "Teeth", chest: "Wishbone yes, keel no", fly: "Probably short flights; scientists still debate how well" },
  { name: "Modern bird (a pigeon)", when: "Today; this group goes back more than 66 million years", tail: "A few bones and a fused stub (pygostyle)", mouth: "Toothless beak", chest: "Wishbone and a deep keel for flight muscles", fly: "Yes: strong flapping flight" },
];
// Centre line from tail tip to snout, as x, y pairs, with body half height and half width at each point.
const PTS = [[-2.3, 1.12, -1.55, 1.07, -0.8, 1.02, 0, 1, 0.55, 1.02, 0.85, 1.14, 1.0, 1.42, 1.18, 1.6, 1.62, 1.55], [-1.75, 1.15, -1.15, 1.1, -0.55, 1.04, 0, 1, 0.5, 1.04, 0.75, 1.2, 0.85, 1.45, 1.0, 1.6, 1.33, 1.56], [-0.62, 1.2, -0.46, 1.12, -0.27, 1.05, 0, 1, 0.42, 1.06, 0.62, 1.24, 0.66, 1.45, 0.77, 1.6, 1.0, 1.56]];
const HH = [[0.02, 0.06, 0.12, 0.22, 0.24, 0.13, 0.08, 0.11, 0.035], [0.02, 0.05, 0.09, 0.19, 0.21, 0.11, 0.075, 0.1, 0.03], [0.01, 0.05, 0.16, 0.3, 0.32, 0.18, 0.11, 0.12, 0.025]];
const WW = [[0.02, 0.06, 0.11, 0.19, 0.2, 0.11, 0.07, 0.09, 0.035], [0.02, 0.05, 0.09, 0.17, 0.18, 0.1, 0.07, 0.085, 0.03], [0.01, 0.05, 0.14, 0.26, 0.27, 0.15, 0.1, 0.1, 0.025]];
// Per stage: humerus, forearm, hand lengths, flight-feather length, flap strength, teeth, beak, keel, tail bones shown, claws, fuzz length.
const K = [[0.3, 0.25, 0.22, 0.1, 0, 1, 0, 0, 30, 1, 0.09], [0.36, 0.4, 0.42, 0.55, 0.45, 1, 0, 0, 22, 1, 0.05], [0.3, 0.36, 0.42, 0.62, 1, 0, 1, 1, 7, 0, 0.02]];
const ARM = [[[0.35, -0.75, 0.35], [0.85, -0.25, 0.2], [0.9, -0.35, 0.1]], [[-0.15, 0.05, 1], [0.2, 0, 1], [-0.1, 0, 1]], [[-0.2, 0.05, 1], [0.25, 0, 1], [-0.25, 0, 1]]];
// Tail feathers per stage: where along the body (0 = tail tip), angle out from the tail, length.
const TF = (st: number, i: number) => { const side = i % 2 ? -1 : 1, j = Math.floor(i / 2); if (st === 0) return [0.02 + j * 0.03, side * 0.9, 0.09]; if (st === 1) return [0.01 + j * 0.026, side * 0.75, 0.3 - j * 0.004]; return [0.13, side * (0.12 + j * 0.05), 0.62 - j * 0.012]; };

export default function (st: Stage, get: Get): Sim {
  st.view(1.6, 1.9, 5.2, -0.2, 1.05, 0, 2.5, 16); st.floor(0, 9); const g = st.root;
  const bodyM = skin(0xa0683e), body = new Tube(110, 28, bodyM); g.add(body);
  const featherG = new T.SphereGeometry(0.5, 14, 6); featherG.translate(0.5, 0, 0);
  const fM = mat(0xffffff, { roughness: 0.75, side: T.DoubleSide }), wingF = new T.InstancedMesh(featherG, fM, 2 * 22), tailF = new T.InstancedMesh(featherG, fM, 24), fuzz = new T.InstancedMesh(featherG, fM, 120); g.add(wingF, tailF, fuzz);
  const bone = (c: number) => mat(c, { roughness: 0.42, emissive: c, emissiveIntensity: 0.15 }), arm = [0, 1].map(() => [BONE.hum, BONE.rad, BONE.uln].map((c) => mesh(boneGeo(), bone(c), g))), hand = new T.InstancedMesh(boneGeo(), bone(BONE.dig), 2 * 9), claws = new T.InstancedMesh(new T.ConeGeometry(0.5, 1, 10), mat(0x2b2422, { roughness: 0.4 }), 2 * 3); g.add(hand, claws);
  const legM = mat(0xc99a4a, { roughness: 0.6 }), legs = [0, 1].map(() => [0, 1, 2, 3, 4, 5].map(() => mesh(new T.CapsuleGeometry(0.5, 1, 4, 10), legM, g)));
  const thighs = [0, 1].map(() => mesh(new T.SphereGeometry(1, 20, 14), bodyM, g));
  const teeth = new T.InstancedMesh(new T.ConeGeometry(0.5, 1, 6), mat(0xf6f1e4), 16); g.add(teeth);
  const beak = mesh(new T.ConeGeometry(0.05, 0.22, 18), mat(0xe2b13c, { roughness: 0.4 }), g);
  const eyes = [0, 1].map(() => mesh(new T.SphereGeometry(0.03, 14, 10), mat(0x101014, { roughness: 0.1 }), g));
  const wish = mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(0, 0.12, 0.13), V(0.05, 0, 0.05), V(0.07, -0.06, 0), V(0.05, 0, -0.05), V(0, 0.12, -0.13)]), 30, 0.014, 8), bone(BONE.hum), g);
  const keel = mesh(new T.CircleGeometry(0.5, 30, Math.PI, Math.PI), new T.MeshStandardMaterial({ color: 0xf3ead2, side: T.DoubleSide, roughness: 0.5 }), g);
  const verts = new T.InstancedMesh(new T.SphereGeometry(1, 12, 8), mat(0xf3ead2), 32); g.add(verts);
  const O = new T.Object3D(), M4 = new T.Matrix4();
  const els: Record<string, HTMLElement> = {}, tag = (t: string, on: () => boolean) => { const o = new T.Object3D(); g.add(o); els[t] = st.label(t, o, () => get<boolean>("labels") && on()); return o; };
  let k = K[0], hh = HH[0], ww = WW[0], m = -1, flap = 0, curve = new T.CatmullRomCurve3();
  const L = { wish: tag("Wishbone", () => get<boolean>("xray")), keel: tag("Keel", () => get<boolean>("xray") && k[7] > 0.3), tail: tag("Long bony tail", () => true), teeth: tag("Teeth", () => k[5] > 0.5), beak: tag("Beak", () => k[6] > 0.5), wing: tag("Flight feathers", () => k[3] > 0.3), claw: tag("Finger claws", () => k[9] > 0.5), hum: tag("Humerus", () => get<boolean>("xray")) };
  const at = (u: number) => curve.getPoint(clamp(u)), rIdx = (a: number[], u: number) => { const f = clamp(u) * (a.length - 1), i = Math.min(a.length - 2, Math.floor(f)), t = f - i; return lerp(a[i], a[i + 1], t * t * (3 - 2 * t)); };
  const put = (m: T.InstancedMesh, i: number, p: T.Vector3, d: T.Vector3, n: T.Vector3, len: number, w: number) => { const z = V().crossVectors(d, n).normalize(), y = V().crossVectors(z, d).normalize(); M4.makeBasis(d, y, z); O.quaternion.setFromRotationMatrix(M4); O.position.copy(p); O.scale.set(Math.max(len, 1e-4), Math.max(w * 0.12, 1e-4), Math.max(w, 1e-4)); O.updateMatrix(); m.setMatrixAt(i, O.matrix); };
  const update = () => {
    const mm = get("time"); if (mm !== m) { m = mm; k = mix(K, m); hh = mix(HH, m); ww = mix(WW, m); const p = mix(PTS, m); curve = new T.CatmullRomCurve3(Array.from({ length: 9 }, (_, i) => V(p[i * 2], p[i * 2 + 1], 0))); const c = new T.Color(0xa0683e).lerp(new T.Color(0x7d6b5a), clamp(m)).lerp(new T.Color(0x8c93a6), clamp(m - 1)); bodyM.color.copy(c); fM.color.copy(new T.Color(0xc47a3e).lerp(new T.Color(0x9a8a74), clamp(m)).lerp(new T.Color(0xaab1c2), clamp(m - 1))); }
    const xr = get<boolean>("xray"), tt = m > 1.5 ? "Short tail stub (pygostyle)" : "Long bony tail"; if (els["Long bony tail"].textContent !== tt) els["Long bony tail"].textContent = tt;
    arm.forEach((a) => a.forEach((o, j) => { const q = o.material as T.MeshStandardMaterial, c = [BONE.hum, BONE.rad, BONE.uln][j]; q.color.set(xr ? c : bodyM.color.getHex()); q.emissiveIntensity = xr ? 0.15 : 0; })); const hq = hand.material as T.MeshStandardMaterial; hq.color.set(xr ? BONE.dig : bodyM.color.getHex()); hq.emissiveIntensity = xr ? 0.15 : 0;
    bodyM.opacity = xr ? 0.35 : 1; bodyM.depthWrite = !xr; body.renderOrder = xr ? 2 : 0;
    body.set((s, v) => v.copy(at(s)), (s) => rIdx(hh, s), (s) => rIdx(ww, s), (s) => 0.15 * clamp(1 - Math.abs(s - 0.4) * 4));
    const theta = Math.sin(flap * TAU) * 0.9 * k[4] * (get<boolean>("flap") ? 1 : 0);
    const chest = at(0.5), sh = V(chest.x - 0.02, chest.y + rIdx(hh, 0.5) * 0.35, 0);
    let wi = 0, hi = 0, ci = 0;
    for (let side = 0; side < 2; side++) {
      const sg = side ? -1 : 1, i0 = Math.min(1, Math.floor(m)), f = smooth(m - i0), dir = [0, 1, 2].map((j) => { const d = ARM[i0][j].map((q, n) => lerp(q, ARM[i0 + 1][j][n], f)); const v = V(d[0], d[1], d[2] * sg).normalize(); return v.applyAxisAngle(V(1, 0, 0), theta * sg * Math.min(1, Math.abs(d[2]) * 1.4)); });
      const a = sh.clone().setZ(sg * rIdx(ww, 0.5) * 0.7), e = a.clone().addScaledVector(dir[0], k[0]), w = e.clone().addScaledVector(dir[1], k[1]), tip = w.clone().addScaledVector(dir[2], k[2]), up = V().crossVectors(dir[1], V(-1, 0, 0)).multiplyScalar(sg).normalize();
      const rr = xr ? 0.022 : 0.045, sd = V().crossVectors(dir[1], up).normalize().multiplyScalar(rr * 0.8);
      place(arm[side][0], a, e, rr * 1.2); place(arm[side][1], e.clone().add(sd), w.clone().add(sd), rr * 0.75); place(arm[side][2], e.clone().sub(sd), w.clone().sub(sd), rr * 0.9);
      for (let j = 0; j < 3; j++) { const ang = (j - 1) * 0.25, d2 = dir[2].clone().applyAxisAngle(up, ang), l = k[2] * (j === 1 ? 1 : 0.7) * (j === 0 ? lerp(1, 0.35, clamp(m - 1)) : 1); let p = w.clone(); for (let q = 0; q < 3; q++) { const p2 = p.clone().addScaledVector(d2, l / 3); placeAt(hand, hi++, p, p2, rr * 0.55); p = p2; } O.position.copy(p).addScaledVector(d2, 0.025); O.quaternion.setFromUnitVectors(V(0, 1, 0), d2.clone().add(V(0, -0.6, 0)).normalize()); O.scale.setScalar(0.05 * k[9] + 1e-4); O.scale.x *= 0.5; O.scale.z *= 0.5; O.updateMatrix(); claws.setMatrixAt(ci++, O.matrix); }
      const back = V(-1, 0, 0).applyAxisAngle(V(1, 0, 0), theta * sg);
      for (let j = 0; j < 22; j++) { const prim = j < 11, u = prim ? (j / 10) : (j - 11) / 10, base = prim ? w.clone().lerp(tip, u) : e.clone().lerp(w, u * 0.95 + 0.05), d = back.clone().addScaledVector(prim ? dir[2] : dir[1], prim ? 0.15 + u * 0.9 : 0.05).normalize(), len = k[3] * (prim ? 0.85 + u * 0.35 : 0.75) * (k[3] > 0.2 ? 1 : 1); put(wingF, wi++, base, d, up, len, len * 0.22); }
      if (side === 0) { L.hum.position.lerpVectors(a, e, 0.5); L.claw.position.copy(tip); L.wing.position.copy(tip).addScaledVector(back, k[3] * 0.8); }
    }
    for (let i = 0; i < 24; i++) { const i0 = Math.min(1, Math.floor(m)), f = smooth(m - i0), A = TF(i0, i), Bq = TF(i0 + 1, i), u = lerp(A[0], Bq[0], f), ang = lerp(A[1], Bq[1], f), len = lerp(A[2], Bq[2], f), p = at(u), t = at(Math.max(0, u - 0.01)).sub(at(u + 0.01)).normalize(), d = t.clone().applyAxisAngle(V(0, 1, 0), ang); put(tailF, i, p, d, V(0, 1, 0), len, len * 0.2); }
    for (let i = 0; i < 120; i++) { const u = 0.3 + (i % 30) / 30 * 0.6, a = Math.floor(i / 30) * 0.8 + 0.6 + (i % 3) * 0.2, p = at(u), r = rIdx(hh, u), q = rIdx(ww, u), n = V(0, Math.sin(a), Math.cos(a) * (i % 2 ? 1 : -1)), base = V(p.x, p.y + r * n.y * 0.95, q * n.z * 0.95), d = n.clone().add(V(-1.6, 0, 0)).normalize(); put(fuzz, i, base, d, V(1, 0, 0), k[10], k[10] * 0.5); }
    wingF.instanceMatrix.needsUpdate = tailF.instanceMatrix.needsUpdate = fuzz.instanceMatrix.needsUpdate = hand.instanceMatrix.needsUpdate = claws.instanceMatrix.needsUpdate = true;
    const hip = at(0.375); for (let side = 0; side < 2; side++) { const z = (side ? -1 : 1) * rIdx(ww, 0.375) * 0.75, kn = V(hip.x + 0.16, 0.62, z), an = V(hip.x - 0.06, 0.26, z), ft = V(hip.x + 0.0, 0.035, z), P = [[V(hip.x, hip.y - 0.1, z), kn, 0.07], [kn, an, 0.04], [an, ft, 0.03]] as [T.Vector3, T.Vector3, number][]; P.forEach(([a, b, r], i) => place(legs[side][i], a, b, r)); [0.25, 0, -0.25].forEach((y, i) => { const d = V(1, 0, 0).applyAxisAngle(V(0, 1, 0), y); place(legs[side][3 + i], ft, ft.clone().addScaledVector(d, 0.2), 0.018); }); legs[side].forEach((o) => (o.scale.y = o.scale.y / 1.5)); thighs[side].position.set(hip.x + 0.06, hip.y - 0.12, z * 0.95); thighs[side].scale.set(0.15, 0.2, 0.09); }
    const head = at(0.9), snout = at(0.995), hd = V().subVectors(snout, at(0.94)).normalize();
    for (let i = 0; i < 16; i++) { const u = 0.93 + (i % 8) * 0.008, p = at(u), z = (i < 8 ? 1 : -1) * rIdx(ww, u) * 0.7; O.position.set(p.x, p.y - rIdx(hh, u) * 0.65, z); O.rotation.set(0, 0, Math.PI); O.scale.setScalar(k[5] * 0.035 + 1e-4); O.scale.x *= 0.6; O.scale.z *= 0.6; O.updateMatrix(); teeth.setMatrixAt(i, O.matrix); } teeth.instanceMatrix.needsUpdate = true;
    beak.position.copy(snout).addScaledVector(hd, 0.02); beak.quaternion.setFromUnitVectors(V(0, 1, 0), hd.clone().add(V(0, -0.35, 0)).normalize()); beak.scale.setScalar(k[6] + 1e-4);
    eyes.forEach((o, i) => o.position.set(head.x + 0.02, head.y + rIdx(hh, 0.9) * 0.35, (i ? -1 : 1) * rIdx(ww, 0.9) * 0.8));
    const ch = at(0.53); wish.position.set(ch.x + 0.08, ch.y - 0.02, 0); wish.visible = keel.visible = verts.visible = xr; keel.position.set(ch.x - 0.02, ch.y - rIdx(hh, 0.5) * 0.35, 0); keel.scale.set(0.42 * k[7] + 0.1, 0.3 * k[7] + 0.02, 1);
    const nv = Math.round(k[8]); for (let i = 0; i < 32; i++) { const u = (i / 31) * 0.36, p = at(u), on = 31 - i < nv * 1.0 || (i === 31 - nv && k[7] > 0.5); const r = rIdx(hh, u) * 0.35 + 0.006, big = k[7] > 0.5 && i === 31 - nv + 1 ? 2.2 : 1; O.position.copy(p); O.rotation.set(0, 0, 0); O.scale.setScalar(on ? r * big : 1e-4); O.updateMatrix(); verts.setMatrixAt(i, O.matrix); } verts.instanceMatrix.needsUpdate = true;
    L.wish.position.copy(wish.position).y += 0.05; L.keel.position.copy(keel.position).y -= 0.12; L.tail.position.copy(at(0.12)); L.teeth.position.copy(at(0.96)); L.beak.position.copy(snout);
  };
  update();
  return {
    frame(dt) { flap = (flap + dt * lerp(1.2, 2.5, clamp(m - 1))) % 1; update(); },
    read() { const s = BIRD[Math.round(m)]; return [["Animal", s.name], ["When", s.when], ["Tail", s.tail], ["Mouth", s.mouth], ["Flight", s.fly]]; },
  };
}
