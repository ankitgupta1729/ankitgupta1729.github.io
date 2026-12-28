import * as T from "three"; import { Stage, mesh, V, TAU } from "../stage"; import { blob, pin } from "./lungs"; import { taper } from "./ear"; import type { Get, Sim } from "../types";
// A stylised human brain seen from the left, front on your left. Each half is a sphere bent into shape; the folds are drawn where a sum of waves crosses zero.
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x)), sm = (x: number, w = 0.05) => { const t = cl((x + w) / (2 * w)); return t * t * (3 - 2 * t); };
const xc = (y: number) => -0.3 + 0.42 * cl((y + 0.05) / 1.1); // the central groove, between moving (in front) and touch (behind)
const ys = (x: number) => -0.32 + 0.36 * cl((x + 0.8) / 1.45); // the deep side groove above the temporal lobe
const occ = (y: number) => 1.08 - 0.14 * y; // where the occipital lobe begins, at the back
const LOBE = { frontal: 0x7f9dff, parietal: 0xf4c25a, temporal: 0x5fc99a, occipital: 0xff8a76 };
type Spot = [x: number, y: number, r: number, k: number, side: number]; // side: 0 both halves, 1 left only. r −1 is the moving strip, −2 the touch strip.
type Job = { name: string; main: string; also: string; spots: Spot[]; deep: string[]; paths: number[][][]; tags: [string, number, number][] };
const JOBS: Record<string, Job> = {
  lobes: { name: "None: just the lobes", main: "Frontal, parietal, temporal and occipital lobes", also: "Cerebellum, brainstem and the deep parts", spots: [], deep: [], paths: [], tags: [] },
  see: { name: "Seeing", main: "Visual cortex, at the back of the occipital lobe", also: "Thalamus passes signals on from the eyes; parietal areas work out where things are, lower temporal areas what they are", spots: [[1.55, -0.05, 0.36, 1, 0], [0.75, 0.62, 0.28, 0.45, 0], [0.62, -0.5, 0.3, 0.45, 0]], deep: ["thal"], paths: [[[-1.75, -0.55, 0.32], [-1.0, -0.62, 0.22], [-0.25, -0.42, 0.2], [0.1, -0.12, 0.2], [0.8, -0.05, 0.3], [1.5, -0.05, 0.32]]], tags: [["Visual cortex", 1.48, -0.05]] },
  hear: { name: "Hearing", main: "Hearing cortex, on the top of the temporal lobe", also: "Brainstem and thalamus pass signals on from the ears; Wernicke's area helps make sense of speech", spots: [[0.05, -0.3, 0.2, 1, 0], [0.6, -0.12, 0.17, 0.45, 1]], deep: ["thal", "stem"], paths: [[[0.15, -0.95, 0.95], [0.18, -0.9, 0.25], [0.12, -0.5, 0.18], [0.1, -0.12, 0.2], [0.1, -0.25, 0.5], [0.05, -0.3, 0.66]]], tags: [["Hearing cortex", 0.05, -0.3]] },
  move: { name: "Moving", main: "Motor strip, just in front of the central groove", also: "Planning areas in front of it, the basal ganglia deep inside, the cerebellum for timing and balance, and the brainstem and spinal cord", spots: [[0, 0, -1, 1, 0], [-0.55, 0.72, 0.24, 0.4, 0]], deep: ["basal", "cereb", "stem"], paths: [[[0.05, 1.02, 0.36], [0.0, 0.55, 0.3], [0.05, -0.1, 0.18], [0.12, -0.8, 0.06], [0.32, -1.5, 0], [0.42, -2.25, 0]], [[0.3, -0.95, 0.1], [0.85, -0.85, 0.35], [0.45, -0.3, 0.2], [0.05, 0.55, 0.32]]], tags: [["Motor strip", 0.0, 0.78], ["Planning", -0.55, 0.72]] },
  touch: { name: "Feeling touch", main: "Touch strip, just behind the central groove", also: "Spinal cord, brainstem and thalamus carry the signals up; parietal areas build a map of the body", spots: [[0, 0, -2, 1, 0], [0.5, 0.7, 0.22, 0.4, 0]], deep: ["thal", "stem"], paths: [[[0.42, -2.25, 0], [0.32, -1.5, 0], [0.12, -0.75, 0.05], [0.1, -0.1, 0.2], [0.25, 0.5, 0.32], [0.24, 1.0, 0.36]]], tags: [["Touch strip", 0.24, 0.8]] },
  speak: { name: "Speaking", main: "Broca's area (making speech) and Wernicke's area (understanding it), on the left side in most people", also: "The motor strip for lips and tongue, the hearing cortex, the cerebellum, and many links between them", spots: [[-0.68, -0.08, 0.17, 1, 1], [0.6, -0.12, 0.18, 1, 1], [-0.22, 0.12, 0.12, 0.5, 0], [0.05, -0.3, 0.13, 0.35, 0]], deep: ["cereb"], paths: [[[0.6, -0.12, 0.66], [0.45, 0.25, 0.68], [-0.1, 0.32, 0.7], [-0.55, 0.12, 0.7], [-0.68, -0.08, 0.66]]], tags: [["Broca's area", -0.68, -0.08], ["Wernicke's area", 0.6, -0.12]] },
  remember: { name: "Remembering", main: "The hippocampus, deep in each temporal lobe, to form new memories of facts and events", also: "The front of the frontal lobe holds things in mind; memories are stored across the cortex; the amygdala adds feeling; the cerebellum and basal ganglia hold skills", spots: [[-1.25, 0.32, 0.4, 0.8, 0]], deep: ["hippo", "amyg"], paths: [[[0.55, -0.28, 0.4], [0.15, -0.15, 0.45], [-0.6, 0.2, 0.5], [-1.3, 0.32, 0.45]], [[-0.45, -0.52, 0.45], [-0.1, -0.48, 0.44], [0.45, -0.32, 0.4]]], tags: [["Front of the frontal lobe", -1.25, 0.32]] },
};
export default function (st: Stage, get: Get): Sim {
  st.view(0.9, 0.55, 6.6, 0.1, -0.35, 0, 3, 16); const g = st.root; st.floor(-2.45, 6);
  // One half of the big brain. s is +1 for the left half (towards you) and −1 for the right.
  const shape = (ux: number, uy: number, uz: number, s: number, o: T.Vector3) => {
    const w = uz * s, x = 1.62 * ux; let y: number;
    if (uy >= 0) y = 1.22 * uy * (1 - 0.1 * Math.max(0, -ux - 0.4));
    else { const tl = Math.exp(-(((x + 0.0) / 0.7) ** 2)) * cl(w + 0.35); y = uy * (0.52 + 0.55 * tl) + 0.08 * Math.max(0, x - 0.6) * -uy; }
    let z = w > 0 ? 0.66 * w : 0.07 * w; z *= 1 - 0.2 * Math.max(0, -ux - 0.25) - 0.08 * Math.max(0, ux - 0.5);
    return o.set(x, y + 0.05, s * (z + 0.05));
  };
  const dirs = Array.from({ length: 11 }, (_, i) => { const a = i * 2.39996, z = 1 - (2 * (i + 0.5)) / 11; return [Math.cos(a) * Math.sqrt(1 - z * z), z, Math.sin(a) * Math.sqrt(1 - z * z), 11 + (i % 4) * 1.6, i * 1.7]; });
  const halves: { geo: T.BufferGeometry; p: number[][]; s: number }[] = [], cortexM = new T.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.6, sheen: 0.4, sheenColor: new T.Color(0xffe0d8), transparent: true, opacity: 1 }), q = V(), cen = V();
  for (const s of [1, -1]) {
    const p: number[][] = []; const geo = blob(245, (v) => {
      const ux = v.x, uy = v.y, uz = v.z, w = uz * s; let n = 0; for (const d of dirs) n += Math.sin((d[0] * ux + d[1] * uy + d[2] * uz) * d[3] + d[4]);
      shape(ux, uy, uz, s, q); let gr = 0.05 * Math.max(0, 1 - Math.abs(n) / 1.1) ** 1.6, main = 0;
      if (w > -0.2 && q.y > ys(q.x) + 0.02) main = Math.max(main, Math.exp(-(((q.x - xc(q.y)) / 0.03) ** 2)));
      if (w > 0 && q.x > -0.85 && q.x < 0.7) main = Math.max(main, Math.exp(-(((q.y - ys(q.x)) / 0.045) ** 2)) * (q.x < 0.55 ? 1 : (0.7 - q.x) / 0.15));
      gr += 0.1 * main; if (w < 0.02) gr *= 0.35; p.push([q.x, q.y, w, Math.min(1, gr / 0.06)]);
      cen.set(q.x * 0.55, -0.15, s * 0.3); v.copy(q).sub(cen).multiplyScalar(1 - gr / Math.max(0.35, q.distanceTo(cen))).add(cen);
    });
    geo.setAttribute("color", new T.BufferAttribute(new Float32Array(geo.attributes.position.count * 3), 3)); halves.push({ geo, p, s }); mesh(geo, cortexM, g);
  }
  // The cerebellum, tucked under the back, with fine folds; the brainstem and spinal cord below.
  const cerebM = new T.MeshPhysicalMaterial({ color: 0xd99aa2, roughness: 0.6, sheen: 0.4, emissive: 0xffc93c, emissiveIntensity: 0 });
  const cereb = mesh(blob(110, (v) => { const f = 0.02 * Math.max(-0.4, Math.sin((v.y + 0.25 * v.x * v.x) * 26)), mid = 0.12 * Math.exp(-((v.z / 0.1) ** 2)) * Math.max(0, -v.x); v.set(v.x * (0.52 + f), v.y * (0.36 + f), v.z * (0.88 + f * 0.5) * (1 - mid)); }), cerebM, g, 0.92, -0.74, 0); cereb.rotation.z = 0.22;
  const stemM = new T.MeshPhysicalMaterial({ color: 0xe8bca4, roughness: 0.55, emissive: 0xffc93c, emissiveIntensity: 0 });
  const stem = mesh(taper(new T.CatmullRomCurve3([V(0.12, -0.2, 0), V(0.16, -0.75, 0), V(0.3, -1.45, 0), V(0.42, -2.45, 0)]), 60, 20, (u) => 0.23 - 0.12 * u), stemM, g); mesh(new T.SphereGeometry(1, 32, 20), stemM, stem, 0.08, -0.82, 0).scale.set(0.24, 0.24, 0.3);
  // Deep parts, seen when the outside is made see-through.
  const deepM = (c: number) => new T.MeshPhysicalMaterial({ color: c, roughness: 0.4, emissive: 0xffc93c, emissiveIntensity: 0 }), deep: Record<string, T.MeshPhysicalMaterial> = { thal: deepM(0xb48cdc), basal: deepM(0x6fb7e0), hippo: deepM(0xf2a35e), amyg: deepM(0xe8788a) };
  for (const s of [1, -1]) {
    mesh(new T.SphereGeometry(1, 28, 18), deep.thal, g, 0.1, -0.05, 0.17 * s).scale.set(0.3, 0.18, 0.14);
    mesh(taper(new T.CatmullRomCurve3([V(-0.7, 0.05, 0.25 * s), V(-0.35, 0.38, 0.24 * s), V(0.2, 0.4, 0.22 * s), V(0.6, 0.12, 0.27 * s), V(0.55, -0.2, 0.38 * s)]), 40, 12, (u) => 0.13 - 0.09 * u), deep.basal, g); mesh(new T.SphereGeometry(1, 24, 16), deep.basal, g, -0.22, -0.08, 0.42 * s).scale.set(0.34, 0.22, 0.09);
    mesh(taper(new T.CatmullRomCurve3([V(-0.38, -0.45, 0.4 * s), V(0.05, -0.42, 0.4 * s), V(0.45, -0.28, 0.37 * s), V(0.62, -0.02, 0.27 * s)]), 40, 14, (u) => 0.1 - 0.06 * u), deep.hippo, g); mesh(new T.SphereGeometry(0.1, 20, 14), deep.amyg, g, -0.48, -0.44, 0.38 * s);
  }
  // A point on the outside of the left half at (x, y), for names.
  const surf = (x: number, y: number, out = 0.05) => { let z = 0; const a = halves[0].geo.attributes.position; for (let i = 0; i < a.count; i++) { const [px, py, w] = halves[0].p[i]; if (w > 0.1 && Math.abs(px - x) < 0.05 && Math.abs(py - y) < 0.05) z = Math.max(z, a.getZ(i)); } return pin(g, x, y, (z || 0.6) + out); };
  const job = () => JOBS[get<string>("job")] ?? JOBS.lobes, show = () => get<boolean>("labels"), inside = () => get<boolean>("inside");
  for (const [t, x, y] of [["Frontal lobe", -0.85, 0.5], ["Parietal lobe", 0.55, 0.72], ["Temporal lobe", -0.1, -0.55], ["Occipital lobe", 1.35, 0.25]] as [string, number, number][]) st.label(t, surf(x, y), () => show() && get<string>("job") === "lobes", true);
  st.label("Cerebellum", pin(g, 1.25, -1.0, 0.75), show); st.label("Brainstem", pin(g, 0.12, -1.0, 0.3), show); st.label("Spinal cord", pin(g, 0.42, -2.0, 0.15), show);
  st.label("Hippocampus", pin(g, 0.15, -0.45, 0.5), () => show() && inside()); st.label("Thalamus", pin(g, 0.1, 0.05, 0.25), () => show() && inside()); st.label("Basal ganglia", pin(g, -0.35, 0.45, 0.3), () => show() && inside()); st.label("Amygdala", pin(g, -0.5, -0.6, 0.5), () => show() && inside());
  for (const k in JOBS) for (const [t, x, y] of JOBS[k].tags) st.label(t, surf(x, y, 0.08), () => show() && get<string>("job") === k, true);
  st.label("From the eyes", pin(g, -1.75, -0.55, 0.32), () => show() && get<string>("job") === "see"); st.label("From the ear", pin(g, 0.15, -0.95, 0.95), () => show() && get<string>("job") === "hear");
  // Signals running along the main paths of the chosen job.
  const ND = 90, dots = new T.InstancedMesh(new T.SphereGeometry(0.04, 10, 8), new T.MeshBasicMaterial({ color: 0xfff1a6 }), ND); dots.frustumCulled = false; g.add(dots); let curves: T.CatmullRomCurve3[] = []; const u0 = Array.from({ length: ND }, (_, i) => (i * 0.618) % 1);
  const glow = new T.Color(0xffb51f), grey = new T.Color(0xb39497), pale = new T.Color(0xe8c4bc), dark = new T.Color(0x6a3c48), c0 = new T.Color(), c1 = new T.Color(), lc = Object.fromEntries(Object.entries(LOBE).map(([k, v]) => [k, new T.Color(v)])) as Record<keyof typeof LOBE, T.Color>;
  const lobeCol = (x: number, y: number, o: T.Color) => { o.copy(lc.frontal).lerp(lc.parietal, sm(x - xc(y))).lerp(lc.occipital, sm(x - occ(y), 0.06)); c1.copy(lc.temporal).lerp(lc.occipital, sm(x - occ(y), 0.06)); const tm = x > -0.95 ? sm(ys(x) - y) : 0; return o.lerp(c1, tm); };
  const paint = () => { const j = job(), plain = get<string>("job") === "lobes";
    for (const { geo, p, s } of halves) { const c = geo.attributes.color as T.BufferAttribute; for (let i = 0; i < p.length; i++) { const [x, y, w, gr] = p[i];
      if (plain) lobeCol(x, y, c0).lerp(pale, w < 0.05 ? 0.4 : 0.1);
      else { let e = 0; for (const [sx, sy, r, k, side] of j.spots) { if (side && s < 0) continue; let f: number; if (r < 0) { const b = xc(y) + (r === -1 ? -0.075 : 0.075); f = y > ys(x) + 0.04 && w > -0.3 ? Math.exp(-(((x - b) / 0.075) ** 2)) : 0; } else f = Math.exp(-((x - sx) ** 2 + (y - sy) ** 2) / (1.6 * r * r)) * (w > -0.2 ? 1 : 0.5); e = Math.max(e, f * k); } lobeCol(x, y, c0).lerp(grey, 0.82).lerp(glow, Math.min(1, e * 1.5)); }
      c0.lerp(dark, gr * 0.55); c.setXYZ(i, c0.r, c0.g, c0.b); } c.needsUpdate = true; }
    curves = j.paths.map((pp) => new T.CatmullRomCurve3(pp.map(([x, y, z]) => V(x, y, z)))); dots.visible = curves.length > 0; };
  const see = () => { const t = inside(); cortexM.opacity = t ? 0.2 : 1; cortexM.depthWrite = !t; cerebM.transparent = t; cerebM.opacity = t ? 0.5 : 1; cerebM.needsUpdate = true; };
  paint(); see(); const M = new T.Matrix4(), Q = V(); let time = 0;
  return {
    frame(dt) { time += dt; const j = job();
      if (curves.length) { for (let i = 0; i < ND; i++) { u0[i] = (u0[i] + dt * 0.22) % 1; curves[i % curves.length].getPointAt(u0[i], Q); const k = 0.6 + 0.4 * Math.sin(u0[i] * Math.PI); dots.setMatrixAt(i, M.makeScale(k, k, k).setPosition(Q)); } dots.instanceMatrix.needsUpdate = true; }
      const pulse = 0.75 + 0.25 * Math.sin(time * TAU * 0.8); for (const k in deep) deep[k].emissiveIntensity = j.deep.includes(k) ? 0.9 * pulse : 0; cerebM.emissiveIntensity = j.deep.includes("cereb") ? 0.5 * pulse : 0; stemM.emissiveIntensity = j.deep.includes("stem") ? 0.5 * pulse : 0; },
    change(id) { if (id === "job") paint(); if (id === "inside") see(); },
    read() { const j = job(), r: [string, string][] = [["Job", j.name], ["Main regions", j.main], ["Also involved", j.also]]; if (j.deep.some((k) => k !== "stem" && k !== "cereb") && !inside()) r.push(["Tip", "Turn on see-through to find the deep parts"]); r.push(["Whole brain", "About 86 billion nerve cells in about 1.3 kg"]); return r; },
  };
}
