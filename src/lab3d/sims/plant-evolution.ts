import * as T from "three"; import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js"; import { Stage, mat, mesh, V, TAU } from "../stage"; import type { Get, Sim } from "../types";
// Five plants from water to dry land, in the order their new ideas appeared: a green alga, a moss, a fern, a conifer and a flowering plant.
// The front of the ground is see-through, so roots show. Dry air lowers the pond and dries the moss; water climbs the veins of the others.
export const PLANTS: Record<string, { name: string; when: string; idea: string; solved: string; x: number }> = {
  alga: { name: "Green alga (a stonewort)", when: "Green algae: over a billion years ago", idea: "None needed yet", solved: "Water holds it up and bathes every cell", x: -4.15 },
  moss: { name: "Moss", when: "About 470 million years ago (the first land plants)", idea: "A waxy skin and tough-walled spores", solved: "Not drying out in air", x: -1.95 },
  fern: { name: "Fern", when: "Veins about 430, roots about 400 million years ago", idea: "Veins (tubes stiffened with lignin) and roots", solved: "Lifting water high, so the plant can stand tall", x: 0 },
  conifer: { name: "Conifer (pine)", when: "Seeds about 365, conifers about 300 million years ago", idea: "Seeds and pollen", solved: "Breeding without swimming sperm: wind carries pollen, and a seed packs food in a coat", x: 2.15 },
  flower: { name: "Flowering plant", when: "About 130 million years ago (oldest clear fossils)", idea: "Flowers and fruit", solved: "Animals carry pollen to the right flower, and fruit gets animals to spread the seeds", x: 4.25 },
};
const Z = 1.35, crv = (p: number[][]) => new T.CatmullRomCurve3(p.map((q) => V(q[0], q[1], q[2])));
export default function (st: Stage, get: Get): Sim {
  const g = st.root, lab = () => get<boolean>("labels"), O = new T.Object3D(), M4 = new T.Matrix4(), col = new T.Color();
  const frame = () => { const f = get<string>("focus"), p = PLANTS[f]; if (!p) st.view(0.2, 3.0, 11.8, 0.2, 0.5, 0.4, 3, 22); else st.view(p.x + 0.6, f === "conifer" ? 1.9 : 1.2, Z + (f === "conifer" ? 4.6 : 3.4), p.x, f === "conifer" ? 1.0 : f === "alga" ? -0.35 : 0.45, Z - 0.2, 1.5, 20); };
  frame();
  // Ground: a slab of soil with see-through sides, a grassy top, and a pond on the left.
  const soil = mat(0x8a6040, { transparent: true, opacity: 0.34, roughness: 0.9, depthWrite: false }); const slab = mesh(new T.BoxGeometry(8.4, 1, 3.6), soil, g, 1.4, -0.5, 0.2); slab.castShadow = false;
  const greenTop = mat(0x5f8f3c, { roughness: 0.95 }), top = mesh(new T.BoxGeometry(8.4, 0.04, 3.6), greenTop, g, 1.4, -0.02, 0.2); top.castShadow = false;
  const dryTop = mat(0x8a7a4a, { roughness: 0.95 });
  mesh(new T.BoxGeometry(2.8, 0.1, 3.6), mat(0x5a4a3a, { roughness: 0.9 }), g, -4.2, -0.95, 0.2);
  for (let i = 0; i < 14; i++) { const r = mesh(new T.SphereGeometry(0.06 + Math.random() * 0.06, 10, 8), mat(0x7d7466, { roughness: 0.8 }), g, -5.4 + Math.random() * 2.4, -0.88, -1.3 + Math.random() * 3.1); r.scale.y = 0.6; }
  const waterM = new T.MeshPhysicalMaterial({ color: 0x3f8fd0, transparent: true, opacity: 0.32, roughness: 0.08, depthWrite: false }); const water = mesh(new T.BoxGeometry(2.78, 1, 3.58), waterM, g, -4.2, -0.5, 0.2); water.castShadow = false;
  const surf = mesh(new T.PlaneGeometry(2.78, 3.58), new T.MeshPhysicalMaterial({ color: 0x8cc6f0, transparent: true, opacity: 0.35, roughness: 0.05, depthWrite: false, side: T.DoubleSide }), g, -4.2, 0, 0.2); surf.rotation.x = -Math.PI / 2; surf.castShadow = false;
  const level = () => -0.04 - Math.max(0, get("dry") - 0.35) / 0.65 * 0.72;
  // ALGA: a stonewort (Chara), the closest living algal relatives of land plants: a jointed stem with whorls of branchlets.
  const algaM = mat(0x5fae4a, { roughness: 0.5 }), algae: T.Object3D[][] = [];
  const node = () => { const parts: T.BufferGeometry[] = [new T.CylinderGeometry(0.012, 0.014, 0.13, 6).translate(0, 0.065, 0)]; for (let k = 0; k < 7; k++) { const a = (k / 7) * TAU, c = crv([[0, 0.12, 0], [0.06 * Math.cos(a), 0.15, 0.06 * Math.sin(a)], [0.1 * Math.cos(a), 0.2, 0.1 * Math.sin(a)]]); parts.push(new T.TubeGeometry(c, 5, 0.006, 4)); } return mergeGeometries(parts.map((p) => p.toNonIndexed()))!; }; const nodeGeo = node();
  for (const [x, z, n] of [[-4.55, 1.1, 6], [-4.1, 0.65, 6], [-3.65, 1.35, 5], [-4.0, 1.6, 5]]) { const chain: T.Object3D[] = []; let parent: T.Object3D = g; for (let k = 0; k < n; k++) { const o = new T.Object3D(); if (k === 0) o.position.set(x, -0.9, z); else o.position.y = 0.13; parent.add(o); const m = mesh(nodeGeo, algaM, o); m.castShadow = false; chain.push(o); parent = o; } algae.push(chain); }
  // MOSS: a cushion of tiny leafy shoots on a damp stone, with spore capsules on thin stalks.
  const mx = PLANTS.moss.x; const stone = mesh(new T.SphereGeometry(0.5, 24, 16), mat(0x8a8478, { roughness: 0.85 }), g, mx + 0.45, 0.02, Z - 0.35); stone.scale.set(1, 0.45, 0.8);
  const mossM = mat(0x4f9a3a, { roughness: 0.75 }), shoot = mergeGeometries([new T.ConeGeometry(0.022, 0.1, 6).translate(0, 0.05, 0), new T.ConeGeometry(0.03, 0.05, 6).translate(0, 0.03, 0)].map((q) => q.toNonIndexed()))!, NM = 260, moss = new T.InstancedMesh(shoot, mossM, NM), mossP: number[][] = []; g.add(moss);
  for (let i = 0; i < NM; i++) { const r = 0.5 * Math.sqrt(Math.random()), a = Math.random() * TAU, h = 0.12 * Math.sqrt(1 - (r / 0.5) ** 2); mossP.push([mx + r * Math.cos(a), h, Z + r * Math.sin(a) * 0.8, (Math.random() - 0.5) * 0.4, (Math.random() - 0.5) * 0.4]); }
  const setas = new T.InstancedMesh(new T.CylinderGeometry(0.004, 0.004, 1, 4).translate(0, 0.5, 0), mat(0xa0582c), 12), caps = new T.InstancedMesh(new T.SphereGeometry(0.022, 10, 8), mat(0x8a4a24, { roughness: 0.6 }), 12); g.add(setas, caps);
  for (let i = 0; i < 12; i++) { const p = mossP[i * 7], h = 0.16 + Math.random() * 0.06, tl = (Math.random() - 0.5) * 0.3; O.position.set(p[0], p[1], p[2]); O.rotation.set(tl, 0, -tl); O.scale.set(1, h, 1); O.updateMatrix(); setas.setMatrixAt(i, O.matrix); O.position.set(p[0] - Math.sin(-tl) * h, p[1] + h, p[2] + Math.sin(tl) * h); O.rotation.set(0, 0, 0.6); O.scale.set(1, 1.6, 1); O.updateMatrix(); caps.setMatrixAt(i, O.matrix); }
  // FERN: arching fronds of paired leaflets, a curled young frond, and fibrous roots.
  const fx = PLANTS.fern.x, leafGeo = new T.SphereGeometry(1, 10, 6), lp = leafGeo.attributes.position as T.BufferAttribute; for (let i = 0; i < lp.count; i++) { const x = lp.getX(i); lp.setXYZ(i, (x + 1) / 2, lp.getY(i) * 0.05, lp.getZ(i) * 0.16 * (1 - 0.6 * ((x + 1) / 2))); } leafGeo.computeVertexNormals();
  const fernM = mat(0x3f9a45, { roughness: 0.6, side: T.DoubleSide }), stemM = mat(0x5a7a32, { roughness: 0.6 }), fronds: { o: T.Object3D; a: number }[] = [], fernVeins: T.Curve<T.Vector3>[] = [];
  for (let f = 0; f < 9; f++) {
    const a = (f / 9) * TAU + 0.3, L = 0.85 + (f % 3) * 0.12, pv = new T.Object3D(); pv.position.set(fx, 0.04, Z); pv.rotation.y = -a; g.add(pv);
    const c = crv([[0, 0, 0], [L * 0.12, L * 0.45, 0], [L * 0.45, L * 0.78, 0], [L * 0.85, L * 0.72, 0], [L, L * 0.55, 0]]); mesh(new T.TubeGeometry(c, 24, 0.012, 5), stemM, pv); fernVeins.push(c);
    const NP = 22, pin = new T.InstancedMesh(leafGeo, fernM, NP * 2); pin.castShadow = true; pv.add(pin);
    for (let k = 0; k < NP; k++) { const u = 0.18 + (k / NP) * 0.8, p = c.getPoint(u), t = c.getTangent(u), size = 0.2 * Math.sin(Math.PI * Math.min(1, (u - 0.1) / 0.95)) + 0.03; for (const s of [-1, 1]) { const sd = V(0, 0, s).addScaledVector(t, 0.35).normalize(), n = V().crossVectors(sd, t).normalize().multiplyScalar(s); M4.makeBasis(sd, n, V().crossVectors(sd, n)); O.position.copy(p); O.quaternion.setFromRotationMatrix(M4); O.scale.setScalar(size); O.updateMatrix(); pin.setMatrixAt(k * 2 + (s > 0 ? 1 : 0), O.matrix); } }
    fronds.push({ o: pv, a });
  }
  const coil: number[][] = []; for (let i = 0; i <= 30; i++) { const u = i / 30, r = 0.07 * (1 - u * 0.85), an = u * 1.8 * TAU; coil.push([0.02 + r * Math.sin(an) * 0.9, 0.25 + r * Math.cos(an), 0]); } mesh(new T.TubeGeometry(crv([[0, 0, 0], [0.01, 0.12, 0], ...coil]), 50, 0.012, 6), stemM, g, fx + 0.05, 0.03, Z + 0.1);
  const rootM = mat(0xe2cba0, { roughness: 0.7, emissive: 0x2a2010 }), roots: Record<string, T.Curve<T.Vector3>[]> = { fern: [], conifer: [], flower: [] };
  const grow = (k: string, x: number, n: number, depth: number, spread: number, r: number) => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU + Math.random(), d = depth * (0.6 + Math.random() * 0.4), s = spread * (0.5 + Math.random() * 0.6); const c = crv([[x, -0.02, Z], [x + Math.cos(a) * s * 0.3, -d * 0.3, Z + Math.sin(a) * s * 0.3 * 0.5], [x + Math.cos(a) * s * 0.7, -d * 0.65, Z + Math.sin(a) * s * 0.35], [x + Math.cos(a) * s, -d, Z + Math.sin(a) * s * 0.4]]); mesh(new T.TubeGeometry(c, 14, r * (0.6 + Math.random() * 0.5), 5), rootM, g).castShadow = false; roots[k].push(c); } };
  grow("fern", fx, 12, 0.55, 0.45, 0.009);
  // CONIFER: a tapering trunk, tiers of needle-covered branches, seed cones and small pollen cones.
  const cx = PLANTS.conifer.x, bark = mat(0x6b4a30, { roughness: 0.85 }), needle = mat(0x2d6a3e, { roughness: 0.8 }); mesh(new T.CylinderGeometry(0.035, 0.1, 2.7, 12).translate(0, 1.35, 0), bark, g, cx, 0, Z);
  for (let k = 0; k < 7; k++) { const u = k / 6, r = 0.8 - u * 0.62, h = 0.62 - u * 0.2, y = 0.55 + u * 1.85, cg = new T.ConeGeometry(r, h, 28, 3), cp = cg.attributes.position as T.BufferAttribute; for (let i = 0; i < cp.count; i++) { const x = cp.getX(i), yy = cp.getY(i), z = cp.getZ(i), an = Math.atan2(z, x), w = 1 + 0.12 * Math.sin(an * 9 + k) * (0.5 - yy / h), dr = yy < -h / 2 + 0.01 ? -0.06 * (1 + Math.sin(an * 9 + k)) : 0; cp.setXYZ(i, x * w, yy + dr, z * w); } cg.computeVertexNormals(); mesh(cg, needle, g, cx, y, Z); }
  const coneM = mat(0x8a5a32, { roughness: 0.7 }), pollM = mat(0xe8c24a, { roughness: 0.6, emissive: 0x4a3a00 }), pollenAt: T.Vector3[] = [];
  for (const [a, y, r] of [[0.3, 1.25, 0.56], [2.4, 1.0, 0.62], [4.2, 1.6, 0.45], [5.3, 0.85, 0.66]]) { const c = mesh(new T.SphereGeometry(0.06, 14, 10), coneM, g, cx + r * Math.cos(a), y - 0.08, Z + r * Math.sin(a)); c.scale.y = 1.6; }
  for (const [a, y, r] of [[1.2, 0.62, 0.7], [3.3, 0.6, 0.72], [5.9, 0.95, 0.6], [0.8, 0.9, 0.62]]) { for (let j = 0; j < 4; j++) { const p = V(cx + r * Math.cos(a + j * 0.08), y - 0.05 - j * 0.015, Z + r * Math.sin(a + j * 0.08)); const c = mesh(new T.SphereGeometry(0.022, 8, 6), pollM, g, p.x, p.y, p.z); c.scale.y = 1.5; } pollenAt.push(V(cx + r * Math.cos(a), y - 0.05, Z + r * Math.sin(a))); }
  grow("conifer", cx, 9, 0.85, 0.75, 0.016); roots.conifer.push(crv([[cx, 0, Z], [cx + 0.02, -0.4, Z], [cx - 0.02, -0.88, Z]])); mesh(new T.TubeGeometry(roots.conifer[roots.conifer.length - 1], 10, 0.03, 6), rootM, g);
  const trunk = crv([[cx, 0, Z], [cx, 1.4, Z], [cx, 2.6, Z]]);
  // FLOWERING PLANT: branching stems, broad leaves with a network of veins, five-petalled flowers and a bee.
  const wx = PLANTS.flower.x, stems: T.Curve<T.Vector3>[] = [], heads: T.Vector3[] = [];
  for (const [a, h, b] of [[0, 1.15, 0.05], [1.9, 0.95, 0.28], [3.9, 1.02, 0.3], [5.4, 0.85, 0.25], [2.9, 0.78, 0.33]]) { const c = crv([[wx, 0, Z], [wx + Math.cos(a) * b * 0.3, h * 0.4, Z + Math.sin(a) * b * 0.3], [wx + Math.cos(a) * b, h, Z + Math.sin(a) * b]]); mesh(new T.TubeGeometry(c, 16, 0.016, 6), stemM, g); stems.push(c); heads.push(c.getPoint(1)); }
  const bl = new T.SphereGeometry(1, 20, 12), bp = bl.attributes.position as T.BufferAttribute; for (let i = 0; i < bp.count; i++) { const x = (bp.getX(i) + 1) / 2; bp.setXYZ(i, x, bp.getY(i) * 0.04 + x * (1 - x) * 0.3, bp.getZ(i) * 0.42 * Math.sin(Math.PI * Math.min(1, x * 1.05)) ** 0.8); } bl.computeVertexNormals();
  const leaves = new T.InstancedMesh(bl, mat(0x4a9a3a, { roughness: 0.55, side: T.DoubleSide }), 30); leaves.castShadow = true; g.add(leaves); let li = 0;
  stems.forEach((c, si) => { for (let k = 0; k < 6; k++) { const u = 0.2 + k * 0.12, p = c.getPoint(u), a = si * 1.3 + k * 2.4; O.position.copy(p); O.rotation.set(0, a, -0.35 - (k % 2) * 0.2); O.scale.setScalar(0.34 - k * 0.025); O.updateMatrix(); leaves.setMatrixAt(li++, O.matrix); } });
  const petal = new T.SphereGeometry(1, 12, 8), pp = petal.attributes.position as T.BufferAttribute; for (let i = 0; i < pp.count; i++) { const x = (pp.getX(i) + 1) / 2; pp.setXYZ(i, x * 0.2, pp.getY(i) * 0.014 + x * x * 0.05, pp.getZ(i) * 0.1 * Math.sin(Math.PI * Math.min(1, x * 0.95 + 0.05)) ** 0.6); } petal.computeVertexNormals();
  const petals = new T.InstancedMesh(petal, mat(0xf27a9a, { roughness: 0.5, side: T.DoubleSide }), heads.length * 5); g.add(petals); const flowerM = mat(0xf6c840, { roughness: 0.5, emissive: 0x3a2a00 });
  heads.forEach((h, i) => { for (let k = 0; k < 5; k++) { O.position.copy(h); O.rotation.set(0, (k / 5) * TAU + i, 0.3); O.scale.setScalar(1); O.updateMatrix(); petals.setMatrixAt(i * 5 + k, O.matrix); } mesh(new T.SphereGeometry(0.045, 12, 8), flowerM, g, h.x, h.y + 0.015, h.z); });
  const fruitM = mat(0xd23a3a, { roughness: 0.35 }); for (const [si, u, dz] of [[1, 0.72, 0.06], [3, 0.7, -0.06], [2, 0.66, 0.07]]) { const p = stems[si].getPoint(u); mesh(new T.CylinderGeometry(0.004, 0.004, 0.07, 4), stemM, g, p.x, p.y - 0.035, p.z + dz * 0.5); mesh(new T.SphereGeometry(0.04, 14, 10), fruitM, g, p.x, p.y - 0.08, p.z + dz * 0.5); }
  grow("flower", wx, 10, 0.6, 0.5, 0.011);
  const bee = new T.Group(); g.add(bee); const bY = mat(0xf2b81a, { roughness: 0.5 }), bK = mat(0x2a2418, { roughness: 0.6 }); for (const [x, r, m] of [[0.035, 0.022, bK], [0, 0.03, bY], [-0.04, 0.032, bK], [-0.065, 0.024, bY]] as [number, number, T.Material][]) mesh(new T.SphereGeometry(r, 12, 8), m, bee, x, 0, 0);
  const wingM = new T.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, roughness: 0.1, side: T.DoubleSide }), bw = [-1, 1].map((s) => { const p = new T.Object3D(); p.position.set(0.005, 0.025, s * 0.01); bee.add(p); const w = mesh(new T.CircleGeometry(0.04, 12), wingM, p, -0.01, 0, s * 0.04); w.rotation.x = -Math.PI / 2; w.scale.set(1.3, 0.7, 1); return p; });
  // Moving water (blue) and spreading spores, pollen and seeds (brown and yellow).
  const NW = 150, drops = new T.InstancedMesh(new T.SphereGeometry(0.018, 8, 6), new T.MeshBasicMaterial({ color: 0x5fc0ff }), NW), DP: { k: string; r: number; c: number; s: number }[] = []; g.add(drops);
  const pick: Record<string, () => T.Curve<T.Vector3>> = { fern: () => fernVeins[Math.floor(Math.random() * 9)], conifer: () => trunk, flower: () => stems[Math.floor(Math.random() * stems.length)] };
  for (let i = 0; i < NW; i++) { const k = ["fern", "conifer", "flower", "moss"][i % 4]; DP.push({ k, r: Math.floor(Math.random() * 30), c: Math.floor(Math.random() * 9), s: Math.random() * 2 }); }
  const NS = 120, spores = new T.InstancedMesh(new T.SphereGeometry(0.014, 6, 5), new T.MeshBasicMaterial({ color: 0xffffff }), NS), SP: { p: T.Vector3; v: T.Vector3; life: number; kind: number }[] = []; g.add(spores);
  for (let i = 0; i < NS; i++) SP.push({ p: V(), v: V(), life: -Math.random() * 3, kind: i % 3 });
  const fernTip = (f: number) => { const fr = fronds[f % 9]; return fernVeins[f % 9].getPoint(0.7).clone().applyEuler(fr.o.rotation).add(fr.o.position); };
  // Names.
  const tag = (t: string, p: T.Vector3, mid = false) => { const o = new T.Object3D(); o.position.copy(p); g.add(o); st.label(t, o, lab, mid); };
  tag("Green alga", V(PLANTS.alga.x, -0.05, Z)); tag("Moss", V(mx, 0.35, Z)); tag("Fern", V(fx, 1.05, Z)); tag("Conifer", V(cx, 2.85, Z)); tag("Flowering plant", V(wx, 1.35, Z));
  tag("in water, no roots", V(PLANTS.alga.x, -0.62, 2.05), true); tag("Waxy skin, spores", V(mx, -0.35, 2.05), true); tag("Veins and roots", V(fx, -0.35, 2.05), true); tag("Seeds and pollen", V(cx, -0.35, 2.05), true); tag("Flowers and fruit", V(wx, -0.35, 2.05), true);
  let time = 0, beeT = 0;
  const P = V(), Q = V();
  return {
    frame(dt) {
      const sp = get("speed"), d = dt * sp, dry = get("dry"), lv = level(); time += d;
      water.scale.y = lv + 0.9; water.position.y = (-0.9 + lv) / 2; surf.position.y = lv;
      top.material = dry > 0.6 ? dryTop : greenTop;
      // A stonewort is held up by water: joints above the surface flop over.
      algae.forEach((ch, i) => { let y = -0.9; ch.forEach((o, k) => { y += 0.13; const out = y > lv ? Math.min(1, (y - lv) / 0.13) : 0; const sway = Math.sin(time * 1.3 + i + k * 0.6) * 0.06; o.rotation.z = THREEclamp(o.rotation.z + ((out ? 0.55 * out : sway) - o.rotation.z) * Math.min(1, dt * 4 + (dt === 0 ? 0 : 0)), -1, 1); o.rotation.x = sway * 0.5; if (k === 0) o.rotation.z = sway * 0.3; }); });
      // Moss dries, curls up and turns brown, but can recover when it gets wet again.
      const md = Math.max(0, Math.min(1, (dry - 0.45) / 0.3)); mossM.color.setRGB(0.31 + md * 0.2, 0.6 - md * 0.2, 0.23, T.SRGBColorSpace); for (let i = 0; i < NM; i++) { const p = mossP[i]; O.position.set(p[0], p[1] * (1 - 0.3 * md), p[2]); O.rotation.set(p[3], 0, p[4]); O.scale.set(1 - 0.45 * md, 1 - 0.25 * md, 1 - 0.45 * md); O.updateMatrix(); moss.setMatrixAt(i, O.matrix); } moss.instanceMatrix.needsUpdate = true;
      // Fern fronds droop when the air is very dry and the ground dries out.
      const wilt = Math.max(0, (dry - 0.75) / 0.25); fronds.forEach((f, i) => { f.o.rotation.set(0, -f.a, -wilt * 0.6 + Math.sin(time * 0.9 + i) * 0.02, "YXZ"); });
      // Water: in the veined plants it climbs from the roots to the leaves, faster in drier air, as leaves lose more water; in the moss it only creeps.
      const rate = dry > 0.92 ? 0.2 : 0.25 + 1.1 * dry, on = get<boolean>("water");
      DP.forEach((q, i) => {
        if (!on) { O.scale.setScalar(0); }
        else if (q.k === "moss") { q.s = (q.s + d * 0.05 * (md < 1 ? 1 : 0)) % 1; const p = mossP[(i * 3) % NM]; O.position.set(p[0], -0.03 + q.s * (p[1] + 0.1), p[2]); O.scale.setScalar(0.8); }
        else { q.s += d * rate * 0.5; if (q.s >= 2) { q.s = 0; q.r = Math.floor(Math.random() * 30); q.c = Math.floor(Math.random() * 9); } const rl = roots[q.k], r = rl[q.r % rl.length]; if (q.s < 1) { r.getPoint(1 - q.s, P); } else { const c = q.k === "fern" ? fernVeins[q.c] : q.k === "conifer" ? trunk : stems[q.c % stems.length]; c.getPoint(Math.min(1, q.s - 1) * (q.k === "fern" ? 0.85 : 1), P); if (q.k === "fern") { const fr = fronds[q.c]; P.applyEuler(fr.o.rotation).add(fr.o.position); } if (q.k === "conifer" && q.s > 1.5) { const a = q.c * 0.7, rr = (q.s - 1.5) * 1.2; P.add(Q.set(Math.cos(a) * rr * 0.55, -rr * 0.25, Math.sin(a) * rr * 0.55)); } } O.position.copy(P); O.scale.setScalar(1); }
        O.rotation.set(0, 0, 0); O.updateMatrix(); drops.setMatrixAt(i, O.matrix);
      }); drops.instanceMatrix.needsUpdate = true;
      // Spores drift from the moss capsules and fern leaves; pollen blows from the conifer's small cones.
      const show = get<boolean>("spread");
      SP.forEach((s, i) => {
        if (d > 0) { s.life -= d; if (s.life <= 0 && show) { s.life = 2.5 + Math.random() * 2; if (s.kind === 0) { const p = mossP[(i * 7) % 84]; s.p.set(p[0], 0.3, p[2]); s.v.set(0.1 + Math.random() * 0.1, 0.06, (Math.random() - 0.5) * 0.1); } else if (s.kind === 1) { s.p.copy(fernTip(i)); s.v.set(0.12 + Math.random() * 0.1, -0.02, (Math.random() - 0.5) * 0.1); } else { s.p.copy(pollenAt[i % 4]); s.v.set(0.3 + Math.random() * 0.2, 0.05 + Math.random() * 0.05, (Math.random() - 0.5) * 0.15); } } s.v.y -= d * 0.02; s.v.x += Math.sin(time + i) * d * 0.05; s.p.addScaledVector(s.v, d); }
        const vis = show && s.life > 0 && s.p.y > 0.01; O.position.copy(s.p); O.scale.setScalar(vis ? (s.kind === 2 ? 1 : 0.8) : 0); O.updateMatrix(); spores.setMatrixAt(i, O.matrix); spores.setColorAt(i, col.set(s.kind === 2 ? 0xf2d24a : 0x9a6a3a));
      }); spores.instanceMatrix.needsUpdate = true; spores.instanceColor!.needsUpdate = true;
      // The bee visits one flower after another, carrying pollen between them.
      beeT += d * 0.45; const n = heads.length, k0 = Math.floor(beeT) % n, k1 = (k0 + 2) % n, f = beeT % 1, e = Math.min(1, Math.max(0, (f - 0.45) / 0.55)), ee = e * e * (3 - 2 * e); P.copy(heads[k0]).lerp(heads[k1], ee); P.y += 0.07 + Math.sin(ee * Math.PI) * 0.25; bee.position.copy(P); Q.copy(heads[k1]).sub(heads[k0]); bee.rotation.set(0, -Math.atan2(Q.z, Q.x), 0); bee.visible = show; const fl = Math.sin(time * 60) * 0.7; bw[0].rotation.x = fl; bw[1].rotation.x = -fl;
    },
    read() {
      const f = get<string>("focus"), p = PLANTS[f], dry = get("dry"), lv = level();
      const state: Record<string, string> = { alga: lv > -0.13 ? "Under water and upright" : "Stranded: it flops over without water to hold it up", moss: dry < 0.45 ? "Green and growing" : dry < 0.75 ? "Drying and curling up" : "Dried out, waiting for rain (it can recover)", fern: dry < 0.75 ? "Fine, but its sperm need damp ground to swim" : "Wilting as the soil dries", conifer: "Fine: narrow, waxy needles lose little water", flower: dry < 0.9 ? "Fine: pores in its leaves open and close" : "Closing its pores to save water" };
      if (!p) return [["Dry air", Math.round(dry * 100) + "%"], ["Green alga", state.alga], ["Moss", state.moss], ["Fern", state.fern]];
      return [[p.name, p.when], ["New idea", p.idea], ["What it solved", p.solved], ["In this dry air", state[f]]];
    },
    change(id) { if (id === "focus") frame(); },
  };
}
const THREEclamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
