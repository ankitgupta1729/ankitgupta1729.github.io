import * as T from "three"; import { Stage, C, mat, mesh, V, TAU } from "../stage"; import type { Get, Sim } from "../types";
// Shared pieces for the evolution models: a bone, a way to lay it between two points, and a soft body that can change shape.
export const BONE = { hum: 0xf2b84b, rad: 0xff6f52, uln: 0x7cc7ff, wrist: 0xb08cff, dig: 0x4fc38a };
let bg: T.LatheGeometry | null = null;
/** A long bone one unit tall and one unit wide at its knobbly ends, standing on the y axis from -0.5 to 0.5. */
export function boneGeo() { if (bg) return bg; const p = [[0, -0.5], [0.62, -0.49], [0.95, -0.45], [1, -0.4], [0.78, -0.32], [0.5, -0.2], [0.42, 0], [0.5, 0.2], [0.78, 0.32], [1, 0.4], [0.95, 0.45], [0.62, 0.49], [0, 0.5]].map(([r, y]) => new T.Vector2(r * 0.5, y)); bg = new T.LatheGeometry(p, 14); return bg; }
const UP = V(0, 1, 0), D = V();
/** Puts a unit bone (or any unit-tall thing) from a to b with radius r. */
export function place(o: T.Object3D, a: T.Vector3, b: T.Vector3, r: number) { D.subVectors(b, a); const l = D.length() || 1e-6; o.position.copy(a).addScaledVector(D, 0.5); o.quaternion.setFromUnitVectors(UP, D.multiplyScalar(1 / l)); o.scale.set(r * 2, l, r * 2); }
const O = new T.Object3D();
export function placeAt(m: T.InstancedMesh, i: number, a: T.Vector3, b: T.Vector3, r: number) { place(O, a, b, r); O.updateMatrix(); m.setMatrixAt(i, O.matrix); }
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t, clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x)), smooth = (x: number) => { x = clamp(x); return x * x * (3 - 2 * x); };
/** Reads a value at s (0 to 1) from evenly spaced samples. */
export function sample(a: number[], s: number) { const f = clamp(s) * (a.length - 1), i = Math.min(a.length - 2, Math.floor(f)); return lerp(a[i], a[i + 1], f - i); }
/** Morphs between key stages: m runs from 0 to the number of stages less one. */
export function mix(rows: number[][], m: number) { const i = Math.min(rows.length - 2, Math.floor(m)), f = smooth(m - i); return rows[i].map((v, k) => lerp(v, rows[i + 1][k], f)); }
/** A soft body: rings along a centre line, each ring an ellipse. Call set() with functions of s. */
export class Tube extends T.Mesh {
  pos: Float32Array;
  constructor(public n: number, public m: number, material: T.Material) { const g = new T.BufferGeometry(), pos = new Float32Array((n + 1) * (m + 1) * 3), idx: number[] = []; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); } g.setAttribute("position", new T.BufferAttribute(pos, 3)); g.setIndex(idx); super(g, material); this.pos = pos; this.castShadow = true; this.frustumCulled = false; }
  /** c(s) is the centre, h(s) and w(s) the half height and half width; flat(s) squashes the belly (0 round, 1 flat). */
  set(c: (s: number, v: T.Vector3) => void, h: (s: number) => number, w: (s: number) => number, flat: (s: number) => number = () => 0) { const v = V(); let k = 0; for (let i = 0; i <= this.n; i++) { const s = i / this.n, cap = Math.sqrt(Math.max(0, 1 - (2 * s - 1) ** 40)); c(s, v); const hh = h(s) * cap, ww = w(s) * cap, fl = flat(s); for (let j = 0; j <= this.m; j++) { const a = (j / this.m) * TAU, sy = Math.sin(a), cy = Math.cos(a); const y = sy < 0 ? -Math.pow(-sy, 1 + fl * 2.5) * (1 - fl * 0.35) : sy; this.pos[k++] = v.x; this.pos[k++] = v.y + hh * y; this.pos[k++] = v.z + ww * cy; } } this.geometry.attributes.position.needsUpdate = true; this.geometry.computeVertexNormals(); this.geometry.computeBoundingSphere(); }
}
/** A thin fin along the back and belly of the tail: a strip of quads, updated with the body. */
export class Fin extends T.Mesh {
  pos: Float32Array;
  constructor(public n: number, material: T.Material) { const g = new T.BufferGeometry(), pos = new Float32Array((n + 1) * 3 * 3), idx: number[] = []; for (let i = 0; i < n; i++) { const a = i * 3; idx.push(a, a + 3, a + 1, a + 1, a + 3, a + 4, a, a + 2, a + 3, a + 2, a + 5, a + 3); } g.setAttribute("position", new T.BufferAttribute(pos, 3)); g.setIndex(idx); super(g, material); this.pos = pos; this.frustumCulled = false; }
  set(c: (s: number, v: T.Vector3) => void, top: (s: number) => number, bot: (s: number) => number, s0: number, s1: number) { const v = V(); let k = 0; for (let i = 0; i <= this.n; i++) { const s = lerp(s0, s1, i / this.n); c(s, v); for (const y of [0, top(s), -bot(s)]) { this.pos[k++] = v.x; this.pos[k++] = v.y + y; this.pos[k++] = v.z; } } this.geometry.attributes.position.needsUpdate = true; this.geometry.computeVertexNormals(); this.geometry.computeBoundingSphere(); }
}
export const skin = (color: number, opacity = 1) => new T.MeshPhysicalMaterial({ color, roughness: 0.55, clearcoat: 0.3, clearcoatRoughness: 0.5, transparent: true, opacity, side: T.DoubleSide, depthWrite: opacity > 0.9 });

// Four animals, as stages. Each row of numbers is one stage, so the shape can be blended between them.
export const FISH = [
  { name: "Eusthenopteron, a lobe-finned fish", when: "About 385 million years ago", digits: "None: a fin with rays", air: "Gills, and probably a simple lung", neck: "No: head joined to the shoulder", home: "Open water" },
  { name: "Tiktaalik, a fish with a neck", when: "About 375 million years ago", digits: "None yet: fin rays, but wrist-like bones", air: "Gills and lungs", neck: "Yes: it could turn its head", home: "Shallow streams" },
  { name: "Acanthostega, an early four-legged animal", when: "About 365 million years ago", digits: "8 on each hand", air: "Gills and lungs", neck: "Yes", home: "Swampy water; probably poor at walking on land" },
  { name: "Hylonomus, an early reptile", when: "About 312 million years ago", digits: "5 on each hand and foot", air: "Lungs only", neck: "Yes", home: "Dry land, eggs with a shell" },
];
// Body half-heights and half-widths from tail tip (s = 0) to snout (s = 1).
const H = [[0.05, 0.14, 0.22, 0.31, 0.38, 0.43, 0.45, 0.43, 0.37, 0.29, 0.16], [0.04, 0.09, 0.14, 0.19, 0.24, 0.27, 0.28, 0.24, 0.17, 0.13, 0.07], [0.05, 0.08, 0.12, 0.17, 0.22, 0.25, 0.26, 0.22, 0.15, 0.12, 0.06], [0.02, 0.04, 0.07, 0.11, 0.17, 0.21, 0.22, 0.16, 0.15, 0.12, 0.06]];
const W = [[0.03, 0.08, 0.13, 0.2, 0.26, 0.3, 0.31, 0.3, 0.27, 0.22, 0.12], [0.03, 0.09, 0.15, 0.23, 0.31, 0.36, 0.37, 0.3, 0.33, 0.29, 0.15], [0.03, 0.07, 0.12, 0.19, 0.27, 0.32, 0.33, 0.26, 0.29, 0.25, 0.13], [0.02, 0.045, 0.08, 0.13, 0.22, 0.27, 0.28, 0.16, 0.19, 0.16, 0.07]];
// Per stage: body height, sway, fin top, fin bottom, flat belly, humerus, forearm, digit length, fin length, digits, hind size, water level, walking.
const K = [[1.25, 0.26, 0.34, 0.3, 0, 0.21, 0.15, 0, 0.62, 0, 0.75, 2.4, 0], [0.46, 0.13, 0.1, 0.08, 0.6, 0.3, 0.22, 0, 0.36, 0, 0.6, 0.75, 0.35], [0.47, 0.12, 0.17, 0.12, 0.6, 0.33, 0.24, 0.26, 0, 8, 1, 0.72, 0.7], [0.6, 0.07, 0, 0, 0.2, 0.32, 0.34, 0.24, 0, 5, 1.05, 0, 1]];
// Directions of humerus, forearm and hand (left side; the right side is a mirror image).
const DIR = [[[-0.85, -0.35, 0.4], [-0.9, -0.25, 0.3], [-1, -0.15, 0.25]], [[-0.25, -0.55, 0.8], [0.35, -0.9, 0.25], [0.75, -0.2, 0.6]], [[-0.25, -0.35, 0.9], [-0.15, -0.95, 0.25], [-0.3, -0.1, 0.9]], [[0.05, -0.12, 1], [0.05, -1, 0.08], [0.75, -0.02, 0.6]]];

export default function (st: Stage, get: Get): Sim {
  st.view(0.9, 1.9, 5.4, 0, 0.7, 0, 2.5, 16); st.floor(0, 9).material = mat(0x6d6450, { roughness: 1 }); const g = st.root;
  const water = mesh(new T.CylinderGeometry(4.2, 4.2, 1, 64, 1, true), new T.MeshPhysicalMaterial({ color: 0x3f8fd8, transparent: true, opacity: 0.14, roughness: 0.1, depthWrite: false, side: T.DoubleSide }), g); water.castShadow = water.receiveShadow = false;
  const surf = mesh(new T.CircleGeometry(4.2, 64), new T.MeshPhysicalMaterial({ color: 0x7fc2ff, transparent: true, opacity: 0.22, roughness: 0.05, depthWrite: false, side: T.DoubleSide }), g); surf.rotation.x = -Math.PI / 2; surf.castShadow = false;
  const bodyM = skin(0x7a8f6a), finM = skin(0x9aa886, 0.6), body = new Tube(90, 26, bodyM), fin = new Fin(40, finM); g.add(body, fin);
  const boneM = (c: number) => mat(c, { roughness: 0.4, emissive: c, emissiveIntensity: 0.18 });
  const NL = 4, bones = { hum: [] as T.Mesh[], rad: [] as T.Mesh[], uln: [] as T.Mesh[], wrist: [] as T.Mesh[] };
  for (let i = 0; i < NL; i++) { bones.hum.push(mesh(boneGeo(), boneM(BONE.hum), g)); bones.rad.push(mesh(boneGeo(), boneM(BONE.rad), g)); bones.uln.push(mesh(boneGeo(), boneM(BONE.uln), g)); bones.wrist.push(mesh(new T.SphereGeometry(0.5, 16, 12), boneM(BONE.wrist), g)); }
  const digits = new T.InstancedMesh(boneGeo(), boneM(BONE.dig), NL * 8 * 3), rays = new T.InstancedMesh(new T.CylinderGeometry(0.5, 0.5, 1, 5), mat(0xe9e2c8, { roughness: 0.5 }), NL * 12), webs = new T.InstancedMesh(new T.SphereGeometry(1, 20, 10), skin(0xa8b48e, 0.5), NL); digits.castShadow = rays.castShadow = true; g.add(digits, rays, webs);
  const spine = new T.InstancedMesh(new T.SphereGeometry(1, 12, 8), mat(0xf3ead2, { roughness: 0.5 }), 44); g.add(spine);
  const eyes = [0, 1].map(() => mesh(new T.SphereGeometry(0.045, 16, 12), mat(0x15182a, { roughness: 0.15 }), g));
  const tag = (t: string, on: () => boolean) => { const o = new T.Object3D(); g.add(o); st.label(t, o, () => get<boolean>("labels") && on()); return o; };
  let k: number[] = K[0], h = H[0], w = W[0], phase = 0, m = -1, sway = 0;
  const L = { hum: tag("Humerus (upper arm)", () => true), rad: tag("Radius", () => true), uln: tag("Ulna", () => true), wrist: tag("Wrist bones", () => true), dig: tag("Fingers", () => k[9] > 1), ray: tag("Fin rays", () => k[8] > 0.08), neck: tag("Neck", () => m > 0.7), tail: tag("Tail fin", () => k[2] > 0.08) };
  const centre = (s: number, v: T.Vector3) => { const x = -2.1 + 4.2 * s, a = sway * Math.pow(1 - s, 1.6) * Math.sin(TAU * (1.1 * s - phase)); v.set(x, k[0] + (k[2] > 0 ? 0 : 0) - (1 - s) * (1 - s) * 0.08 * (m > 2 ? 1 : 0), a); };
  const rot = (d: number[], side: number, yaw: number, lift: number) => { const v = V(d[0], d[1] + lift, d[2] * side).normalize(); return v.applyAxisAngle(UP, yaw * side); };
  const update = () => {
    const mm = get("time"); if (mm !== m) { m = mm; k = mix(K, m); h = mix(H, m); w = mix(W, m); }
    sway = k[1] * (get<boolean>("move") ? 1 : 0.15);
    body.set(centre, (s) => sample(h, s), (s) => sample(w, s), (s) => k[4] * clamp(s * 1.4 - 0.2));
    fin.set(centre, (s) => sample(h, s) * 0.9 + k[2] * Math.pow(Math.max(0, 1 - s / 0.42), 0.7), (s) => sample(h, s) * 0.9 + k[3] * Math.pow(Math.max(0, 1 - s / 0.3), 0.8), 0, 0.45); fin.visible = k[2] > 0.01;
    const c = V(); centre(0.47, c); for (let i = 0; i < 44; i++) { const s = 0.02 + (i / 43) * 0.84, p = V(); centre(s, p); const r = sample(h, s) * 0.16 + 0.01; O.position.copy(p); O.scale.set(r * 0.9, r, r); O.quaternion.identity(); O.updateMatrix(); spine.setMatrixAt(i, O.matrix); } spine.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < 2; i++) { const s = m < 1 ? 0.93 : 0.91, p = V(); centre(s, p); const side = i ? -1 : 1, up = lerp(0.25, 0.62, clamp(m)) - (m > 2 ? (m - 2) * 0.15 : 0); eyes[i].position.set(p.x, p.y + sample(h, s) * up, p.z + side * sample(w, s) * (m < 1 ? 0.85 - m * 0.35 : 0.5 + (m > 2 ? (m - 2) * 0.35 : 0))); }
    const walk = k[12], dg = k[9], fl = k[8]; let di = 0, ri = 0;
    for (let l = 0; l < NL; l++) {
      const fore = l < 2, side = l % 2 ? -1 : 1, s = fore ? 0.74 : 0.43, sc = fore ? 1 : k[10], p = V(); centre(s, p);
      const gait = phase * TAU + (fore ? 0 : Math.PI) + (side < 0 ? Math.PI : 0), yaw = get<boolean>("move") ? Math.sin(gait) * lerp(0.25, 0.45, walk) : 0, lift = get<boolean>("move") ? Math.max(0, Math.cos(gait)) * 0.35 * walk : 0;
      const i0 = Math.min(2, Math.floor(m)), f = smooth(m - i0), d = [0, 1, 2].map((j) => { const a = DIR[i0][j], b = DIR[i0 + 1][j]; return [0, 1, 2].map((q) => lerp(a[q], b[q], f)); });
      const dh = rot(d[0], side, yaw, lift), df = rot(d[1], side, yaw * 0.6, 0), dd = rot(d[2], side, yaw * 0.3, 0);
      if (!fore) { dh.x *= -0.4; dh.normalize(); }
      const a = V(p.x, p.y - sample(h, s) * 0.45, p.z + side * sample(w, s) * 0.75), e = a.clone().addScaledVector(dh, k[5] * sc), wr = e.clone().addScaledVector(df, k[6] * sc); wr.y = Math.max(wr.y, 0.05); const sd = V().crossVectors(UP, dd).normalize(), r0 = 0.055 * sc * (0.75 + walk * 0.25);
      place(bones.hum[l], a, e, r0 * 1.25); place(bones.rad[l], e.clone().addScaledVector(sd, r0 * 0.75), wr.clone().addScaledVector(sd, r0 * 0.85), r0 * 0.8); place(bones.uln[l], e.clone().addScaledVector(sd, -r0 * 0.75), wr.clone().addScaledVector(sd, -r0 * 0.85), r0 * 0.75);
      const wc = wr.clone().addScaledVector(dd, r0 * 0.9); bones.wrist[l].position.copy(wc); bones.wrist[l].scale.set(r0 * 2.6, r0 * 1.4, r0 * 2.6);
      const n = 8; for (let j = 0; j < n; j++) { const on = clamp(dg - j) * clamp(Math.min(1, dg)); const ang = ((j - (n - 1) / 2) / n) * (dg > 6 ? 1.5 : 1.25) * (Math.min(dg, 8) / 8 + 0.3), dir = dd.clone().applyAxisAngle(V().crossVectors(dd, sd).normalize(), ang * 0.75), len = k[7] * sc * on * (0.75 + 0.25 * Math.cos(((j - (Math.min(dg, 8) - 1) / 2) / 4) * 1.4)); let q = wc.clone().addScaledVector(dir, r0 * 1.1); for (const [z, rr] of [[0.42, 0.4], [0.33, 0.34], [0.25, 0.28]]) { const q2 = q.clone().addScaledVector(dir, len * z + 1e-4); q2.y = Math.max(q2.y, 0.025); placeAt(digits, di++, q, q2, r0 * rr * Math.max(on, 0.001)); q = q2.addScaledVector(dir, len * 0.03); } }
      for (let j = 0; j < 12; j++) { const ang = ((j - 5.5) / 5.5) * 0.55, dir = dd.clone().applyAxisAngle(V().crossVectors(dd, sd).normalize(), ang), len = fl * sc * (1 - Math.abs(ang) * 0.6); placeAt(rays, ri++, wc, wc.clone().addScaledVector(dir, len + 1e-4), 0.006 * Math.max(fl > 0.02 ? 1 : 0, 0.001)); }
      O.position.copy(wc).addScaledVector(dd, fl * sc * 0.42); O.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(dd, V().crossVectors(sd, dd).normalize(), sd)); O.scale.set(fl * sc * 0.55 + 1e-4, 0.012, fl * sc * 0.32 + 1e-4); O.updateMatrix(); webs.setMatrixAt(l, O.matrix);
      if (l === 0) { L.hum.position.lerpVectors(a, e, 0.5); L.rad.position.lerpVectors(e, wr, 0.5).addScaledVector(sd, 0.1); L.uln.position.lerpVectors(e, wr, 0.5).addScaledVector(sd, -0.1).y -= 0.02; L.wrist.position.copy(wc); L.dig.position.copy(wc).addScaledVector(dd, k[7]); L.ray.position.copy(wc).addScaledVector(dd, fl * 0.9); }
    }
    digits.instanceMatrix.needsUpdate = rays.instanceMatrix.needsUpdate = webs.instanceMatrix.needsUpdate = true; webs.visible = fl > 0.02; rays.visible = fl > 0.02;
    centre(0.8, L.neck.position); L.neck.position.y += sample(h, 0.8) + 0.05; centre(0.1, L.tail.position); L.tail.position.y += sample(h, 0.1) + k[2] * 0.7;
    const wl = k[11]; water.visible = surf.visible = wl > 0.02; water.scale.y = Math.max(wl, 0.01); water.position.y = wl / 2; surf.position.y = wl;
    const xr = get<boolean>("xray"); bodyM.opacity = xr ? 0.42 : 1; bodyM.depthWrite = !xr; finM.opacity = xr ? 0.35 : 0.75;
    bodyM.color.setHex(m < 1.5 ? 0x7a8f6a : 0x8b7a55).lerp(new T.Color(0x6f7f8f), clamp(1 - m));
  };
  update();
  return {
    frame(dt) { phase = (phase + dt * (get<boolean>("move") ? lerp(0.9, 0.55, clamp(m / 3)) : 0)) % 1; update(); },
    read() { const s = FISH[Math.round(m)]; return [["Animal", s.name], ["When", s.when], ["Fingers", s.digits], ["Breathes with", s.air], ["Lives in", s.home]]; },
  };
}
