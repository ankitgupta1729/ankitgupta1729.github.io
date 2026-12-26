import * as T from "three"; import { Stage, mat, mesh, V, TAU } from "../stage"; import type { Get, Sim } from "../types"; import { BONE, Tube, place, placeAt, lerp, clamp, smooth, mix, skin, boneGeo } from "./fish-to-land";
// How whales went back to the sea: four animals as stages, blended by the computer.
export const WHALE = [
  { name: "Pakicetus", when: "About 50 million years ago", len: "About 1 to 2 m", legs: "Four long legs for walking", nose: "At the tip of the snout", home: "On land, wading in streams" },
  { name: "Ambulocetus (\"walking whale\")", when: "About 49 million years ago", len: "About 3 m", legs: "Short legs, big paddling feet", nose: "At the tip of the snout", home: "Shallow coastal water and shore" },
  { name: "Dorudon", when: "About 40 to 34 million years ago", len: "About 5 m", legs: "Tiny back legs, too small to walk", nose: "Part way back along the snout", home: "Fully in the sea" },
  { name: "Humpback whale, today", when: "Today; the baleen whale group goes back about 35 million years", len: "About 12 to 16 m", legs: "None outside; a small hip bone inside", nose: "Blowholes on top of the head", home: "Open ocean" },
];
// Centre line from tail tip (s = 0) to snout tip (s = 1): x and y of 9 points per stage, then half heights and half widths.
const PX = [[-2.15, -1.6, -1.05, -0.6, 0, 0.5, 0.85, 1.12, 1.6], [-2.2, -1.6, -1.05, -0.6, 0, 0.5, 0.8, 1.05, 1.75], [-2.2, -1.6, -0.95, -0.35, 0.2, 0.7, 1.0, 1.25, 1.85], [-2.25, -1.65, -1.0, -0.3, 0.35, 0.9, 1.25, 1.55, 1.95]];
const PY = [[0.7, 0.78, 0.86, 0.92, 0.93, 0.96, 1.1, 1.2, 1.08], [0.38, 0.43, 0.48, 0.5, 0.5, 0.5, 0.52, 0.55, 0.48], [1.25, 1.27, 1.3, 1.32, 1.32, 1.32, 1.32, 1.32, 1.27], [1.3, 1.31, 1.33, 1.35, 1.35, 1.35, 1.36, 1.38, 1.3]];
const HH = [[0.02, 0.035, 0.06, 0.17, 0.2, 0.19, 0.1, 0.11, 0.035], [0.03, 0.07, 0.12, 0.19, 0.21, 0.2, 0.13, 0.11, 0.035], [0.03, 0.08, 0.18, 0.29, 0.32, 0.29, 0.22, 0.15, 0.035], [0.03, 0.1, 0.24, 0.37, 0.41, 0.39, 0.33, 0.24, 0.07]];
const WW = [[0.02, 0.03, 0.05, 0.14, 0.17, 0.16, 0.08, 0.09, 0.03], [0.03, 0.07, 0.12, 0.2, 0.23, 0.22, 0.13, 0.12, 0.035], [0.02, 0.06, 0.15, 0.26, 0.29, 0.27, 0.2, 0.13, 0.03], [0.02, 0.08, 0.2, 0.34, 0.39, 0.38, 0.33, 0.25, 0.08]];
// Per stage: front upper, lower, hand lengths; flipper (0 to 1); hind upper, lower, foot; hind size; fluke span; nostril place along s; teeth; baleen; ears; water level; walking; swimming; colour index.
const K = [[0.42, 0.44, 0.16, 0, 0.36, 0.42, 0.2, 1, 0, 0.995, 1, 0, 1, 0, 1, 0, 0], [0.24, 0.2, 0.2, 0, 0.24, 0.2, 0.36, 1, 0, 0.99, 1, 0, 0.4, 0.62, 0.6, 0.4, 1], [0.13, 0.13, 0.24, 1, 0.06, 0.05, 0.045, 1, 0.62, 0.935, 1, 0, 0, 1.95, 0, 1, 2], [0.18, 0.3, 0.62, 1, 0, 0, 0, 0, 0.95, 0.86, 0, 1, 0, 1.95, 0, 1, 3]];
// Directions of the three limb parts (upper, lower, hand or foot), z is turned outwards on each side.
const FRONT = [[[0.1, -1, 0.05], [-0.06, -1, 0], [1, -0.08, 0.1]], [[0.25, -1, 0.45], [-0.15, -1, 0.15], [1, -0.05, 0.35]], [[-0.3, -0.8, 0.55], [-0.6, -0.5, 0.6], [-0.75, -0.35, 0.6]], [[-0.15, -0.75, 0.7], [-0.45, -0.5, 0.75], [-0.5, -0.45, 0.75]]];
const HIND = [[[0.3, -1, 0.05], [-0.28, -1, 0], [1, -0.08, 0.1]], [[0.35, -1, 0.5], [-0.3, -1, 0.1], [-0.6, -0.12, 0.45]], [[-0.4, -0.7, 0.5], [-0.6, -0.5, 0.4], [-0.8, -0.3, 0.3]], [[-0.4, -0.7, 0.5], [-0.6, -0.5, 0.4], [-0.8, -0.3, 0.3]]];
const COL = [0x8b6a47, 0x6d6a52, 0x5a6c7d, 0x3e4a5e];

export default function (st: Stage, get: Get): Sim {
  st.view(0.4, 2.7, 6.4, -0.1, 0.95, 0, 2.5, 16); st.floor(0, 6.5); const g = st.root;
  const water = mesh(new T.CylinderGeometry(4.6, 4.6, 1, 64, 1, true), new T.MeshPhysicalMaterial({ color: 0x3f8fd8, transparent: true, opacity: 0.14, roughness: 0.1, depthWrite: false, side: T.DoubleSide }), g); water.castShadow = water.receiveShadow = false;
  const surf = mesh(new T.CircleGeometry(4.6, 64), new T.MeshPhysicalMaterial({ color: 0x7fc2ff, transparent: true, opacity: 0.2, roughness: 0.05, depthWrite: false, side: T.DoubleSide }), g); surf.rotation.x = -Math.PI / 2; surf.castShadow = false;
  const bodyM = skin(COL[0]), body = new Tube(110, 30, bodyM); g.add(body);
  const boneM = (c: number) => mat(c, { roughness: 0.42, emissive: c, emissiveIntensity: 0.15 });
  // Four limbs, each three bones (the hand or foot is three thin finger bones), and a flipper that covers the front ones.
  const limbs = [0, 1, 2, 3].map((i) => ({ front: i < 2, side: i % 2 ? -1 : 1, parts: [BONE.hum, BONE.rad].map((c) => mesh(new T.CapsuleGeometry(0.5, 1, 4, 12), boneM(c), g)) }));
  const digits = new T.InstancedMesh(boneGeo(), boneM(BONE.dig), 4 * 4); g.add(digits);
  const flipM = skin(COL[2]), flips = [0, 1].map(() => mesh(new T.SphereGeometry(1, 28, 14), flipM, g));
  const fs = new T.Shape(); fs.moveTo(0.06, 0); fs.quadraticCurveTo(0.02, 0.55, -0.42, 1); fs.quadraticCurveTo(-0.22, 0.45, -0.28, 0.02); fs.lineTo(-0.28, -0.02); fs.quadraticCurveTo(-0.22, -0.45, -0.42, -1); fs.quadraticCurveTo(0.02, -0.55, 0.06, 0);
  const flG = new T.ExtrudeGeometry(fs, { depth: 0.02, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2, curveSegments: 16 }); flG.translate(0, 0, -0.01); flG.rotateX(Math.PI / 2);
  const fluke = mesh(flG, flipM, g);
  const teeth = new T.InstancedMesh(new T.ConeGeometry(0.5, 1, 6), mat(0xf6f1e4), 20); g.add(teeth);
  const baleen = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), mat(0x2a2622, { roughness: 0.8 }), 24); g.add(baleen);
  const ears = [0, 1].map(() => mesh(new T.ConeGeometry(0.035, 0.09, 12), bodyM, g));
  const eyes = [0, 1].map(() => mesh(new T.SphereGeometry(0.025, 14, 10), mat(0x0e0e12, { roughness: 0.1 }), g));
  const nose = mesh(new T.SphereGeometry(0.022, 12, 8), mat(0x15151a, { roughness: 0.3 }), g); nose.scale.set(1.6, 0.5, 1);
  const spine = new T.InstancedMesh(new T.SphereGeometry(1, 12, 8), mat(0xf3ead2), 44); g.add(spine);
  const pelvis = mesh(new T.CapsuleGeometry(0.5, 1, 4, 10), boneM(BONE.wrist), g);
  const O = new T.Object3D(), M4 = new T.Matrix4();
  const tag = (t: string, on: () => boolean) => { const o = new T.Object3D(); g.add(o); return { o, el: st.label(t, o, () => get<boolean>("labels") && on()) }; };
  let k = K[0], hh = HH[0], ww = WW[0], m = -1, ph = 0, curve = new T.CatmullRomCurve3();
  const L = { nose: tag("Nostrils", () => true), legs: tag("Back legs", () => k[7] > 0.3 && k[4] > 0.1), tiny: tag("Tiny back legs", () => k[7] > 0.3 && k[4] <= 0.1 && k[4] > 0.03), pelvis: tag("Hip bone", () => get<boolean>("xray")), flip: tag("Flipper", () => k[3] > 0.5), fluke: tag("Tail fluke", () => k[8] > 0.3), mouth: tag("Teeth", () => k[10] > 0.5 || k[11] > 0.5), ear: tag("Ear", () => k[12] > 0.5), water: tag("Water", () => k[13] > 0.3) };
  const at = (u: number) => curve.getPoint(clamp(u)), rI = (a: number[], u: number) => { const f = clamp(u) * (a.length - 1), i = Math.min(a.length - 2, Math.floor(f)), t = f - i; return lerp(a[i], a[i + 1], t * t * (3 - 2 * t)); };
  const dirs = (set: number[][][], sg: number, swing: number) => { const i0 = Math.min(set.length - 2, Math.floor(m)), f = smooth(m - i0); return [0, 1, 2].map((j) => { const d = set[i0][j].map((q, n) => lerp(q, set[i0 + 1][j][n], f)); return V(d[0], d[1], d[2] * sg).normalize().applyAxisAngle(V(0, 0, 1), swing); }); };
  const update = () => {
    const mm = get("time"); if (mm !== m) { m = mm; k = mix(K, m); hh = mix(HH, m); ww = mix(WW, m); const px = mix(PX, m), py = mix(PY, m); curve = new T.CatmullRomCurve3(px.map((x, i) => V(x, py[i], 0))); const i0 = Math.min(2, Math.floor(m)), c = new T.Color(COL[i0]).lerp(new T.Color(COL[i0 + 1]), smooth(m - i0)); bodyM.color.copy(c); flipM.color.copy(c); }
    const xr = get<boolean>("xray"), mv = get<boolean>("move") ? 1 : 0, walk = k[14] * mv, swim = k[15] * mv;
    for (const q of [bodyM, flipM]) { q.opacity = xr ? 0.32 : 1; q.depthWrite = !xr; } body.renderOrder = xr ? 2 : 0;
    // Whales swim by beating the tail up and down, the way a running mammal bends its back, not side to side like a fish.
    const wave = (s: number) => swim * 0.16 * Math.sin(ph * TAU * 0.9 - s * 5) * (1 - s) ** 2.2 - walk * 0.015 * Math.abs(Math.sin(ph * TAU));
    body.set((s, v) => { v.copy(at(s)); v.y += wave(s); }, (s) => rI(hh, s), (s) => rI(ww, s), (s) => 0.25 * clamp(1 - Math.abs(s - 0.45) * 3) * (1 - clamp(m - 1.5)));
    const P = (s: number) => { const p = at(s); p.y += wave(s); return p; };
    // Limbs
    let di = 0;
    for (const L4 of limbs) {
      const sg = L4.side, s0 = L4.front ? 0.66 : 0.375, sc = L4.front ? 1 : k[7], swing = walk * 0.38 * Math.sin(ph * TAU + (L4.front ? 0 : Math.PI) + (sg < 0 ? Math.PI : 0)) + (L4.front ? 0 : swim * 0.25 * Math.sin(ph * TAU * 1.2 + (sg < 0 ? Math.PI : 0)) * (1 - clamp(m - 1.6) * 1));
      const len = L4.front ? [k[0], k[1], k[2]] : [k[4], k[5], k[6]].map((x) => x * sc), d = dirs(L4.front ? FRONT : HIND, sg, swing), c = P(s0), a = V(c.x, c.y - rI(hh, s0) * 0.35, sg * rI(ww, s0) * 0.62);
      const e = a.clone().addScaledVector(d[0], len[0]), w = e.clone().addScaledVector(d[1], len[1]), on = len[0] > 0.004;
      const rr = (xr ? 0.4 : 1) * (L4.front ? lerp(0.075, 0.05, k[3]) : 0.07) * (L4.front ? 1 : Math.min(1, sc * 4 * (len[0] / 0.36 + 0.3)));
      L4.parts.forEach((o, j) => { o.visible = on; const q = o.material as T.MeshStandardMaterial; q.color.set(xr ? [BONE.hum, BONE.rad][j] : bodyM.color.getHex()); q.emissiveIntensity = xr ? 0.15 : 0; });
      if (on) { place(L4.parts[0], a, e, rr); L4.parts[0].scale.y = Math.max(1e-3, len[0] - rr); place(L4.parts[1], e, w, rr * 0.8); L4.parts[1].scale.y = Math.max(1e-3, len[1] - rr * 0.8); }
      const up = V().crossVectors(d[1], V(0, 0, 1)).normalize();
      for (let j = 0; j < 4; j++) { const a2 = (j - 1.5) * (L4.front ? lerp(0.22, 0.12, k[3]) : 0.3), d2 = d[2].clone().applyAxisAngle(up.lengthSq() > 0.01 ? up : V(0, 1, 0), a2), l = len[2] * (j === 0 || j === 3 ? 0.8 : 1); placeAt(digits, di++, w, on ? w.clone().addScaledVector(d2, l) : w, on ? rr * (xr ? 0.8 : 0.55) : 1e-4); }
      if (L4.front) { const f = flips[sg > 0 ? 0 : 1], tip = w.clone().addScaledVector(d[2], len[2]), mid = e.clone().lerp(tip, 0.5), x = V().subVectors(tip, e), lx = x.length(); x.normalize(); const z = V().crossVectors(x, V(0, 1, 0)).normalize(), y = V().crossVectors(z, x); M4.makeBasis(x, y, z); f.quaternion.setFromRotationMatrix(M4); f.position.copy(mid); const fl = k[3]; f.scale.set(lx * 0.58 * fl + 1e-4, 0.035 * fl + 1e-4, lerp(0.1, 0.085, clamp(m - 2)) * fl + 1e-4); f.visible = fl > 0.02; if (sg > 0) L.flip.o.position.copy(tip); }
      else if (sg > 0) { L.legs.o.position.copy(w); L.tiny.o.position.copy(w); }
    }
    digits.instanceMatrix.needsUpdate = true; { const q = digits.material as T.MeshStandardMaterial; q.color.set(xr ? BONE.dig : bodyM.color.getHex()); q.emissiveIntensity = xr ? 0.15 : 0; }
    // Tail fluke, flat and sideways: horizontal, unlike a fish's upright tail.
    const tp = P(0.015), tq = P(0.06), td = V().subVectors(tp, tq).normalize(); fluke.position.copy(tp).addScaledVector(td, -0.02); fluke.rotation.set(0, 0, Math.atan2(td.y, td.x) + Math.PI); fluke.scale.set(k[8] + 1e-4, 1, k[8] * 0.62 + 1e-4); fluke.visible = k[8] > 0.02; L.fluke.o.position.copy(tp).add(V(-0.15, 0.05, 0));
    // Head
    const hdir = V().subVectors(P(1), P(0.94)).normalize();
    for (let i = 0; i < 20; i++) { const u = 0.915 + (i % 10) * 0.008, p = P(u), z = (i < 10 ? 1 : -1) * rI(ww, u) * 0.72; O.position.set(p.x, p.y - rI(hh, u) * 0.55, z); O.rotation.set(0, 0, Math.PI); O.scale.set(0.02, (i % 10 === 2 ? 0.055 : 0.035), 0.02).multiplyScalar(k[10] + 1e-4); O.updateMatrix(); teeth.setMatrixAt(i, O.matrix); } teeth.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < 24; i++) { const u = 0.87 + (i % 12) * 0.0095, p = P(u), z = (i < 12 ? 1 : -1) * rI(ww, u) * 0.62; O.position.set(p.x, p.y - rI(hh, u) * 0.45, z); O.rotation.set(0, 0, 0); O.scale.set(0.014, 0.1 * k[11] + 1e-4, 0.05 * k[11] + 1e-4); O.updateMatrix(); baleen.setMatrixAt(i, O.matrix); } baleen.instanceMatrix.needsUpdate = true;
    const hp = P(0.885); eyes.forEach((o, i) => o.position.set(hp.x + 0.02, hp.y + rI(hh, 0.885) * lerp(0.3, -0.25, clamp(m - 2)), (i ? -1 : 1) * rI(ww, 0.885) * 0.85));
    ears.forEach((o, i) => { o.position.set(hp.x - 0.06, hp.y + rI(hh, 0.86) * 0.95, (i ? -1 : 1) * rI(ww, 0.86) * 0.5); o.scale.setScalar(k[12] + 1e-4); o.rotation.set((i ? -1 : 1) * 0.3, 0, 0.3); });
    const nu = k[9], np = P(nu); nose.position.set(np.x, np.y + rI(hh, nu) * lerp(0.55, 0.97, clamp((0.99 - nu) * 8)), 0); nose.scale.set(1.6, 0.5, lerp(1, 2.2, clamp(m - 2)));
    L.nose.el.textContent = m > 2.5 ? "Blowholes" : "Nostrils"; L.nose.o.position.copy(nose.position); L.mouth.el.textContent = k[11] > 0.5 ? "Baleen (no teeth)" : "Teeth"; L.mouth.o.position.copy(P(0.95)).y -= 0.12; L.ear.o.position.copy(ears[0].position);
    // Skeleton: backbone and hip bone. The hip bone shrinks and comes loose from the backbone.
    spine.visible = pelvis.visible = xr;
    for (let i = 0; i < 44; i++) { const u = 0.02 + (i / 43) * 0.86, p = P(u), r = rI(hh, u) * 0.16 + 0.006; O.position.copy(p); O.rotation.set(0, 0, 0); O.scale.setScalar(r); O.updateMatrix(); spine.setMatrixAt(i, O.matrix); } spine.instanceMatrix.needsUpdate = true;
    const ps = 0.375, pp = P(ps), drop = clamp(m - 1.4) * rI(hh, ps) * 0.45, plen = lerp(0.34, 0.08, clamp(m - 1)) ; place(pelvis, V(pp.x + plen * 0.4, pp.y - drop, 0), V(pp.x - plen * 0.6, pp.y - drop - plen * 0.5, 0), lerp(0.05, 0.018, clamp(m - 1))); L.pelvis.o.position.copy(pelvis.position);
    const wl = k[13]; water.visible = surf.visible = wl > 0.02; water.scale.y = Math.max(wl, 0.01); water.position.y = wl / 2; surf.position.y = wl; L.water.o.position.set(-3.2, wl, 1.6);
  };
  update();
  return {
    frame(dt) { ph = (ph + dt * 0.8) % 10; update(); },
    read() { const s = WHALE[Math.round(m)]; return [["Animal", s.name], ["When", s.when], ["Real length", s.len], ["Back legs", s.legs], ["Nostrils", s.nose]]; },
  };
}
