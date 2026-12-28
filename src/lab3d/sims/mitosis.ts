import * as T from "three"; import { Stage, mat, mesh, V, rod, lay, TAU } from "../stage"; import { pin, rng } from "./lungs"; import type { Get, Sim } from "../types";
// One cell dividing. Each chromosome is two sister chromatids joined at a centromere. In meiosis, matching chromosomes from mother (red) and father (blue) pair up and swap pieces first.
const cl = (x: number) => Math.max(0, Math.min(1, x)), ss = (a: number, b: number, x: number) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const MIT: [number, string, string][] = [[0, "Interphase", "The cell grows and copies its DNA. Chromosomes are long, loose threads."], [0.12, "Prophase", "Chromosomes coil up tight and show as X shapes; the nucleus breaks down; the spindle forms."], [0.32, "Metaphase", "Spindle fibres line the chromosomes up across the middle."], [0.46, "Anaphase", "Sister chromatids are pulled apart to opposite ends."], [0.6, "Telophase", "New nuclei form round each set; the chromosomes loosen."], [0.74, "Cytokinesis", "The cell pinches in two. Each new cell has a full, matching set."]];
const MEI: [number, string, string][] = [[0, "Interphase", "The cell copies its DNA."], [0.07, "Prophase I", "Matching chromosomes pair up and swap pieces (crossing over)."], [0.24, "Metaphase I", "Pairs line up across the middle. Which side each partner faces is random."], [0.34, "Anaphase I", "Partners are pulled apart; sister chromatids stay together."], [0.43, "Telophase I and cytokinesis", "Two cells, each with one of every pair."], [0.55, "Metaphase II", "In each cell, chromosomes line up again."], [0.65, "Anaphase II", "Now the sister chromatids are pulled apart."], [0.78, "Telophase II and cytokinesis", "Four cells, each with half the usual number, all slightly different."]];
const LEN = [0.85, 0.68, 0.52, 0.4], CEN = [0.0, 0.18, -0.12, 0.25], R0 = 1.75, RD = R0 / Math.cbrt(2), RQ = RD / Math.cbrt(2), CX = RD; // chromosome lengths and centromere offsets; cell radii; daughter centre
export default function (st: Stage, get: Get): Sim {
  st.view(1.8, 1.5, 9.3, 0, 0, 0, 4, 20); const g = st.root, show = () => get<boolean>("labels"), meio = () => get<string>("kind") === "meiosis";
  // Cell membranes: each is one sphere bent into one or two lobes.
  const memM = new T.MeshPhysicalMaterial({ color: 0x9fe3c8, roughness: 0.25, transparent: true, opacity: 0.2, depthWrite: false, side: T.DoubleSide, clearcoat: 0.6 });
  const mems = [0, 1].map(() => { const geo = new T.SphereGeometry(1, 56, 40), dirs = Float32Array.from(geo.attributes.position.array as Float32Array), o = mesh(geo, memM, g); o.castShadow = o.receiveShadow = false; o.renderOrder = 2; return { o, geo, dirs }; });
  const rimM = new T.MeshBasicMaterial({ color: 0x9fe3c8, transparent: true, opacity: 0.35, side: T.BackSide, depthWrite: false });
  const rims = mems.map((m) => { const r = new T.Mesh(m.geo, rimM); r.scale.setScalar(1.015); m.o.add(r); return r; }); void rims;
  /** Shapes a membrane: lobes at centre ± c along axis, radius r, seen from the centre. */
  const shape = (m: (typeof mems)[0], at: T.Vector3, ax: T.Vector3, c: number, r: number) => { const p = m.geo.attributes.position as T.BufferAttribute, d = V(), L1 = ax.clone().multiplyScalar(c), L2 = ax.clone().multiplyScalar(-c); m.o.position.copy(at);
    const hit = (o: T.Vector3) => { const b = -d.dot(o), q = o.lengthSq() - r * r, D = b * b - q; return D < 0 ? 0 : Math.max(0, b + Math.sqrt(D)); };
    for (let i = 0; i < p.count; i++) { d.set(m.dirs[i * 3], m.dirs[i * 3 + 1], m.dirs[i * 3 + 2]); const a = hit(V(0, 0, 0).sub(L1)), b = hit(V(0, 0, 0).sub(L2)), k = 14, s = (Math.pow(a, k) + Math.pow(b, k)) ** (1 / k); p.setXYZ(i, d.x * s, d.y * s, d.z * s); } p.needsUpdate = true; m.geo.computeVertexNormals(); };
  // Nuclear envelopes and the loose chromatin inside.
  const nucM = new T.MeshPhysicalMaterial({ color: 0xc7a6ff, roughness: 0.3, transparent: true, opacity: 0.25, depthWrite: false }), nucs = [0, 1, 2, 3].map(() => { const o = mesh(new T.SphereGeometry(1, 40, 28), nucM.clone(), g); o.castShadow = false; return o; });
  const R = rng(4), chromatin = new T.Group(); g.add(chromatin); const chromM = new T.MeshBasicMaterial({ vertexColors: false, color: 0xff9db0, transparent: true, opacity: 0.5 }); for (let k = 0; k < 6; k++) { const pts = [V(0, 0, 0)]; for (let i = 0; i < 26; i++) { const n = pts[pts.length - 1].clone().add(V(R() - 0.5, R() - 0.5, R() - 0.5).multiplyScalar(0.35)); if (n.length() > 0.8) n.multiplyScalar(0.8 / n.length()); pts.push(n); } const m = chromM.clone(); m.color.set(k % 2 ? 0x8fb0ff : 0xff9db0); chromatin.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 120, 0.018, 5), m)); }
  // Centrosomes and spindle fibres.
  const poleM = mat(0xfff1a6, { emissive: 0xffd24a, emissiveIntensity: 0.8 }), poles = [0, 1, 2, 3].map(() => mesh(new T.SphereGeometry(0.07, 14, 10), poleM, g)); const fibM = new T.MeshBasicMaterial({ color: 0xe7f0ff, transparent: true, opacity: 0.45 }), NF = 64, fibs = Array.from({ length: NF }, () => { const o = rod(V(), V(0, 1), 0.008, fibM, g); o.castShadow = false; return o; });
  // Chromosomes: up to 4 pairs; pair k has a mother copy (h = 0, red) and a father copy (h = 1, blue), each with two chromatids.
  const RED = new T.Color(0xff5d6c), BLUE = new T.Color(0x5b8cff), cols = [[0xff5d6c, 0x5b8cff], [0xff9a52, 0x3fc7c7], [0xf7c948, 0x5fd38a], [0xff7ad9, 0xa58bff]].map((p) => p.map((c) => new T.Color(c)));
  type Cd = { k: number; h: number; s: number; o: T.Mesh; geo: T.BufferGeometry; L: number; c: number; rnd: number[] }; const cds: Cd[] = [];
  for (let k = 0; k < 4; k++) for (let h = 0; h < 2; h++) for (let s = 0; s < 2; s++) { const L = LEN[k], c = CEN[k] * L, geo = new T.CapsuleGeometry(0.095, L, 6, 14).translate(0, -c, 0); geo.setAttribute("color", new T.BufferAttribute(new Float32Array(geo.attributes.position.count * 3), 3)); const o = mesh(geo, new T.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.4, clearcoat: 0.4, transparent: true }), g); cds.push({ k, h, s, o, geo, L, c, rnd: [R(), R(), R(), R(), R()] }); }
  const paint = (cd: Cd, swap: boolean) => { const p = cd.geo.attributes.position, col = cd.geo.attributes.color as T.BufferAttribute, own = cols[cd.k][cd.h], other = cols[cd.k][1 - cd.h], cut = cd.L * 0.22 - cd.c; for (let i = 0; i < p.count; i++) { const y = p.getY(i), c0 = swap && y > cut ? other : own; col.setXYZ(i, c0.r, c0.g, c0.b); } col.needsUpdate = true; };
  void RED; void BLUE;
  let flips = [0, 0, 0, 0].map(() => R() < 0.5), swapped = false;
  // Names.
  const tag = (t: string, o: T.Object3D, when: () => boolean) => st.label(t, o, () => show() && when());
  const lp = pin(g, 0, 0, 0), ln = pin(g, -0.6, 0.75, 0.6), lc = pin(g, 0, 0, 0), lsp = pin(g, 0, 0, 0), lm = pin(g, 1.3, 1.05, 0.5), lx = pin(g, 0, 0, 0);
  let P = 0; tag("Centrosome", lp, () => P > 0.1); tag("Nucleus", ln, () => P < 0.14); tag("Chromosome: two sister chromatids", lc, () => P > 0.14 && P < (meio() ? 0.34 : 0.46)); tag("Spindle fibres", lsp, () => P > 0.2 && P < 0.75); tag("Cell membrane", lm, () => true); tag("Crossing over: pieces swapped", lx, () => meio() && P > 0.17 && P < 0.36);
  const Q = new T.Quaternion(), UP = V(0, 1, 0), dir = V(), pos = V(), tmp = V();
  const place = (cd: Cd, p: T.Vector3, axis: T.Vector3, op: number) => { cd.o.position.copy(p); Q.setFromUnitVectors(UP, dir.copy(axis).normalize()); cd.o.quaternion.copy(Q); (cd.o.material as T.MeshPhysicalMaterial).opacity = op; cd.o.visible = op > 0.02; };
  let time = 0;
  const update = () => {
    const n = Math.round(get("pairs")), Me = meio(); P = get<boolean>("play") ? (get("progress") + time * 0.035) % 1 : get("progress");
    const cond = Me ? ss(0.06, 0.14, P) : ss(0.1, 0.22, P), relax = Me ? ss(0.86, 0.97, P) : ss(0.64, 0.8, P); // how tightly coiled; when they loosen again
    const want = Me && P > 0.19; if (want !== swapped) { swapped = want; for (const cd of cds) paint(cd, swapped && cd.k < n && ((cd.h === 0 && cd.s === 1) || (cd.h === 1 && cd.s === 0))); }
    // Membranes.
    if (!Me) { const c = ss(0.72, 0.98, P), el = ss(0.46, 0.7, P); shape(mems[0], V(), V(1, 0, 0), c * RD + el * 0.12 * (1 - c), R0 + (RD - R0) * c); mems[1].o.visible = false; mems[0].o.visible = true; }
    else if (P < 0.5) { const c = ss(0.4, 0.5, P); shape(mems[0], V(), V(1, 0, 0), c * RD, R0 + (RD - R0) * c); mems[1].o.visible = false; }
    else { const c = ss(0.82, 0.98, P); mems[1].o.visible = true; for (const [i, sx] of [[0, -1], [1, 1]]) shape(mems[i], V(sx * CX, 0, 0), V(0, 1, 0), c * RQ, RD + (RQ - RD) * c); }
    // Poles and nuclei.
    const pl: T.Vector3[] = []; if (!Me || P < 0.5) { const a = Me ? ss(0.07, 0.24, P) : ss(0.12, 0.32, P), far = 1.0 + 0.55 * a; pl.push(V(-far * a - 0.25 * (1 - a), 0.9 * (1 - a), 0), V(far * a + 0.25 * (1 - a), 0.9 * (1 - a), 0)); } else { const a = ss(0.5, 0.58, P); for (const sx of [-1, 1]) pl.push(V(sx * CX, a * 1.0 + 0.6 * (1 - a), 0.3 * (1 - a)), V(sx * CX, -a * 1.0 + 0.6 * (1 - a), -0.3 * (1 - a))); }
    poles.forEach((o, i) => { o.visible = i < pl.length && P > 0.05; if (o.visible) o.position.copy(pl[i]); }); lp.position.copy(pl[0]).add(V(0, 0.1, 0));
    const nucOp = (x: number) => 0.25 * x; nucs.forEach((o) => (o.visible = false));
    const early = 1 - (Me ? ss(0.1, 0.18, P) : ss(0.14, 0.26, P)); if (early > 0.01) { nucs[0].visible = true; nucs[0].position.set(0, 0, 0); nucs[0].scale.setScalar(0.95); (nucs[0].material as T.MeshPhysicalMaterial).opacity = nucOp(early); }
    chromatin.visible = early > 0.01; chromatin.children.forEach((c) => (((c as T.Mesh).material as T.MeshBasicMaterial).opacity = 0.55 * early * (1 - cond * 0.8)));
    const reform = relax; if (reform > 0.01) { const spots = !Me ? [V(-RD * 0.75, 0, 0), V(RD * 0.75, 0, 0)] : [V(-CX, -RQ * 0.7, 0), V(-CX, RQ * 0.7, 0), V(CX, -RQ * 0.7, 0), V(CX, RQ * 0.7, 0)]; spots.forEach((s, i) => { nucs[i].visible = true; nucs[i].position.copy(s); nucs[i].scale.setScalar(Me ? 0.5 : 0.62); (nucs[i].material as T.MeshPhysicalMaterial).opacity = nucOp(reform); }); }
    if (Me && P > 0.45 && P < 0.55) { const r1 = ss(0.45, 0.5, P) * (1 - ss(0.52, 0.56, P)); [V(-CX, 0, 0), V(CX, 0, 0)].forEach((s, i) => { nucs[i].visible = true; nucs[i].position.copy(s); nucs[i].scale.setScalar(0.62); (nucs[i].material as T.MeshPhysicalMaterial).opacity = nucOp(r1); }); }
    // Chromosomes.
    let nf = 0; const fib = (a: T.Vector3, b: T.Vector3) => { if (nf < NF) { const o = fibs[nf++]; lay(o, a, b); o.visible = true; } };
    for (const cd of cds) { if (cd.k >= n) { cd.o.visible = false; continue; } const r = cd.rnd, idx = cd.k * 2 + cd.h, total = n * 2, side = cd.s ? 1 : -1;
      const home = V((r[0] - 0.5) * 1.0, (r[1] - 0.5) * 1.0, (r[2] - 0.5) * 0.6), homeAx = V(r[3] - 0.5, 1, r[4] - 0.5);
      const op = 0.15 + 0.85 * cond * (1 - 0.75 * relax), thick = 0.4 + 0.6 * cond; cd.o.scale.set(thick, 0.7 + 0.3 * cond, thick);
      if (!Me) { const yPlate = ((idx + 0.5) / total - 0.5) * Math.min(2.4, total * 0.42), plate = V(0, yPlate, 0), m = ss(0.22, 0.4, P), a = ss(0.46, 0.62, P);
        pos.copy(home).lerp(plate, m); pos.x += side * 0.095 * (1 - a); const pole = pl[cd.s]; if (a > 0) { tmp.set(side * (0.25 + 0.95 * a), yPlate * (1 - 0.55 * a), plate.z * (1 - 0.5 * a)); pos.lerp(tmp, Math.min(1, a * 1.2)); }
        const ax = homeAx.clone().lerp(V(0, 0.5, 1), m).lerp(V(-side, 0.25 * Math.sign(yPlate || 1), 0), a); place(cd, pos, ax, op);
        if (P > 0.22 && P < 0.72) fib(pole, pos.clone()); }
      else { const pairY = ((cd.k + 0.5) / n - 0.5) * Math.min(2.0, n * 0.55), pc = V(0, pairY, 0), flip = flips[cd.k] ? 1 : -1, hs = (cd.h ? 1 : -1) * flip; // which side of the plate this copy faces in meiosis I
        const pair = ss(0.08, 0.18, P), m1 = ss(0.18, 0.3, P), a1 = ss(0.34, 0.45, P), m2 = ss(0.52, 0.62, P), a2 = ss(0.65, 0.78, P);
        const near = home.clone().lerp(V(home.x * 0.3 + (cd.h ? 0.12 : -0.12), (cd.k - n / 2) * 0.45, home.z * 0.5), pair); pos.copy(near).lerp(pc.clone().add(V(hs * 0.2, 0, 0)), m1); pos.x += side * 0.095 * (1 - m2);
        const cell = hs; // in meiosis I this copy goes to the left (−1) or right (+1) cell
        if (a1 > 0) pos.lerp(V(cell * (0.4 + 0.9 * a1), pairY * (1 - 0.4 * a1), pc.z * 0.6), a1);
        if (m2 > 0) pos.lerp(V(cell * CX + ((cd.k + 0.5) / n - 0.5) * Math.min(1.3, n * 0.4), side * 0.095, 0), m2);
        if (a2 > 0) { pos.y = side * (0.095 + 0.8 * a2); }
        let ax = homeAx.clone().lerp(V(0, 1, 0), pair).lerp(V(0, 0.5, 1), m1); if (a1 > 0) ax.lerp(V(-cell, 0.3, 0), a1 * (1 - m2)); if (m2 > 0) ax.lerp(V(0.5, 0.02, 1), m2); if (a2 > 0) ax.lerp(V(0.2, -side, 0), a2); place(cd, pos, ax, op);
        if (P > 0.18 && P < 0.46) fib(pl[cell > 0 ? 1 : 0], pos.clone()); else if (P > 0.53 && P < 0.84) fib(pl[(cell > 0 ? 2 : 0) + (side > 0 ? 0 : 1)], pos.clone()); }
      if (idx === 0 && cd.s === 0) lc.position.copy(pos).add(V(0, 0.45, 0)); if (Me && cd.k === 0 && cd.h === 0 && cd.s === 1) lx.position.copy(pos).add(V(0, -0.35, 0)); }
    // A few fibres that reach from pole to pole, and the label for them.
    if (pl.length === 2 && P > 0.2 && P < 0.75) for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; fib(pl[0], pl[1].clone().add(V(0, 0.15 * Math.cos(a), 0.15 * Math.sin(a)))); }
    for (let i = nf; i < NF; i++) fibs[i].visible = false; lsp.position.copy(pl[0]).lerp(pl[1] ?? pl[0], 0.25).add(V(0, 0.3, 0));
  };
  update();
  return {
    frame(dt) { if (get<boolean>("play")) { time += dt; update(); } },
    change(id) { if (id === "play") time = 0; update(); },
    press(id) { if (id === "shuffle") { flips = flips.map(() => Math.random() < 0.5); update(); } },
    read() { const Me = meio(), list = Me ? MEI : MIT; let s = list[0]; for (const x of list) if (P >= x[0]) s = x; const n = Math.round(get("pairs")) * 2, cells = Me ? (P < 0.47 ? 1 : P < 0.9 ? 2 : 4) : P < 0.9 ? 1 : 2, per = Me ? (P < 0.47 ? n : n / 2) : n;
      return [["Stage", s[1]], ["What happens", s[2]], ["Cells", `${cells}`], ["Chromosomes per cell here", `${per}${Me && P > 0.47 ? " (half)" : ""}`], ["In a human", Me ? "46 in the first cell, 23 in each egg or sperm" : "46 in every new body cell"]]; },
  };
}
