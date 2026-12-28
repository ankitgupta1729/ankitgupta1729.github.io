import * as T from "three"; import { Stage, mat, mesh, V, TAU, fix } from "../stage"; import type { Get, Sim } from "../types";
// Neuro-evolution: each creature has a tiny neural network (4 inputs, a hidden layer, 2 outputs) that steers it towards food.
// Nobody trains the networks. After each generation the best eaters have young whose weights are copied, mixed and slightly mutated.
const POP = 30, FOOD = 45, ARENA = 3.6, GEN = 20, STEP = 0.05, RANGE = 2.2, VMAX = 1.3, NIN = 4, NOUT = 2;
type Mind = { w: number[]; hue: number };
type Bug = { m: Mind; x: number; z: number; a: number; food: number; act: number[]; hid: number[]; out: number[] };
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(TAU * Math.random());
/** Runs a network: inputs → hidden (tanh) → outputs (tanh). The last weight in each row is a bias. */
export function think(w: number[], H: number, inp: number[], hid: number[], out: number[]) {
  let k = 0; for (let h = 0; h < H; h++) { let s = 0; for (let i = 0; i < NIN; i++) s += w[k++] * inp[i]; hid[h] = Math.tanh(s); }
  for (let o = 0; o < NOUT; o++) { let s = 0; for (let h = 0; h < H; h++) s += w[k++] * hid[h]; s += w[k++]; out[o] = Math.tanh(s); }
}
const genes = (H: number) => H * NIN + NOUT * (H + 1);
export default function (st: Stage, get: Get): Sim {
  st.view(0, 5.0, 9.0, 0, 0.7, -1.0, 3, 20); const g = st.root, lab = () => get<boolean>("labels");
  const floor = mesh(new T.CircleGeometry(ARENA + 0.2, 96), mat(0x24306a, { roughness: 0.9 }), g); floor.rotation.x = -Math.PI / 2; floor.castShadow = false; const rim = mesh(new T.TorusGeometry(ARENA + 0.2, 0.06, 10, 120), mat(0x5b74ff, { emissive: 0x5b74ff, emissiveIntensity: 0.3 }), g); rim.rotation.x = Math.PI / 2;
  // Creatures: a round body with two eyes; colour follows family lines, so you can watch one family take over.
  const bodyG = new T.SphereGeometry(1, 20, 14); bodyG.scale(0.17, 0.1, 0.13); bodyG.translate(0, 0.1, 0); const bodies = new T.InstancedMesh(bodyG, mat(0xffffff, { roughness: 0.45 }), POP); bodies.castShadow = true; g.add(bodies);
  const eyeG = new T.SphereGeometry(0.035, 10, 8), eyes = new T.InstancedMesh(eyeG, new T.MeshBasicMaterial({ color: 0xffffff }), POP * 2); g.add(eyes);
  const foodM = new T.InstancedMesh(new T.SphereGeometry(0.06, 10, 8), mat(0x6ee06a, { emissive: 0x2a8a2a, emissiveIntensity: 0.6 }), FOOD); g.add(foodM);
  const ring = mesh(new T.TorusGeometry(0.28, 0.02, 8, 40), mat(0xf2b84b, { emissive: 0xf2b84b, emissiveIntensity: 0.7 }), g); ring.rotation.x = Math.PI / 2; ring.castShadow = false; st.label("Watched creature", ring, lab);
  // Panels: the watched creature's network, and the fitness over generations.
  const panel = (x: number) => { const p = new T.Group(); p.position.set(x, 1.75, -4.6); p.rotation.x = -0.15; p.scale.setScalar(1.3); g.add(p); mesh(new T.BoxGeometry(3.4, 2.0, 0.05), mat(0x161c48, { roughness: 0.8 }), p, 0, 0, -0.04); return p; };
  const netP = panel(-2.3), chartP = panel(2.3);
  const MAXH = 12, nodeM = new T.InstancedMesh(new T.SphereGeometry(0.075, 14, 10), new T.MeshBasicMaterial({ color: 0xffffff }), NIN + MAXH + NOUT), edgeM = new T.InstancedMesh(new T.CylinderGeometry(1, 1, 1, 5), new T.MeshBasicMaterial({ color: 0xffffff }), MAXH * NIN + NOUT * MAXH + NOUT); netP.add(edgeM, nodeM);
  const inNames = ["Food to the left", "Food to the right", "Wall ahead", "Always on"], outNames = ["Turn", "Go"]; const inTags = inNames.map((t, i) => { const o = new T.Object3D(); o.position.set(-1.35, 0.6 - i * 0.4, 0.05); netP.add(o); st.label(t, o, lab, true); return o; }); outNames.forEach((t, i) => { const o = new T.Object3D(); o.position.set(1.4, 0.25 - i * 0.5, 0.05); netP.add(o); st.label(t, o, lab, true); }); void inTags;
  const nt = new T.Object3D(); nt.position.set(0, 1.12, 0); netP.add(nt); st.label("The watched creature's brain", nt, lab);
  const ct = new T.Object3D(); ct.position.set(0, 1.12, 0); chartP.add(ct); st.label("Food eaten per generation: best (gold) and average (blue)", ct, lab);
  const HIST = 60, mkLine = (c: number) => { const geo = new T.BufferGeometry(); geo.setAttribute("position", new T.BufferAttribute(new Float32Array(HIST * 3), 3)); geo.setDrawRange(0, 0); const l = new T.Line(geo, new T.LineBasicMaterial({ color: c })); chartP.add(l); return l; }, bestL = mkLine(0xf2b84b), avgL = mkLine(0x7cc7ff);
  mesh(new T.BoxGeometry(3.0, 0.015, 0.01), mat(0x8890b8), chartP, 0, -0.8, 0); mesh(new T.BoxGeometry(0.015, 1.6, 0.01), mat(0x8890b8), chartP, -1.5, 0, 0);
  const O = new T.Object3D(), col = new T.Color(), npos: T.Vector3[] = [];
  let H = 6, pop: Bug[] = [], food: number[][] = [], gen = 0, gt = 0, acc = 0, watched = 0, best: number[] = [], avg: number[] = [];
  const spawn = () => { const r = ARENA * 0.95 * Math.sqrt(Math.random()), a = Math.random() * TAU; return [r * Math.cos(a), r * Math.sin(a)]; };
  const place = (m: Mind): Bug => { const [x, z] = spawn(); return { m, x, z, a: Math.random() * TAU, food: 0, act: [0, 0, 0, 1], hid: new Array(H).fill(0), out: [0, 0] }; };
  const fresh = () => { H = Math.round(get("brain")); gen = 0; gt = 0; best = []; avg = []; pop = Array.from({ length: POP }, (_, i) => place({ w: Array.from({ length: genes(H) }, () => gauss()), hue: i / POP })); food = Array.from({ length: FOOD }, spawn); layoutNet(); drawChart(); colour(); };
  const colour = () => { pop.forEach((b, i) => bodies.setColorAt(i, col.setHSL(b.m.hue % 1, 0.75, 0.58))); bodies.instanceColor!.needsUpdate = true; };
  // A new generation: the five best go on unchanged; the rest are young of two good parents, mixed gene by gene, then mutated.
  const breed = () => {
    const f = pop.map((b) => b.food), sorted = pop.slice().sort((a, b) => b.food - a.food); best.push(Math.max(...f)); avg.push(f.reduce((s, x) => s + x, 0) / POP); if (best.length > HIST) { best.shift(); avg.shift(); }
    const pick = () => { const a = sorted[Math.floor(Math.random() * POP * 0.4)], b = sorted[Math.floor(Math.random() * POP * 0.4)]; return a.food >= b.food ? a : b; }, mu = get("mut");
    const next: Mind[] = sorted.slice(0, 5).map((b) => ({ w: b.m.w.slice(), hue: b.m.hue }));
    while (next.length < POP) { const p = pick(), q = pick(), w = p.m.w.map((x, i) => (Math.random() < 0.5 ? x : q.m.w[i]) + gauss() * mu); next.push({ w, hue: p.m.hue + gauss() * 0.01 }); }
    pop = next.map(place); food = Array.from({ length: FOOD }, spawn); gen++; colour(); drawChart();
  };
  // One small step of the world: sense, think, move, eat.
  const step = () => {
    for (const b of pop) {
      let L = 0, Rr = 0; for (const [fx, fz] of food) { const dx = fx - b.x, dz = fz - b.z, d = Math.hypot(dx, dz); if (d > RANGE) continue; let rel = Math.atan2(dz, dx) - b.a; rel = Math.atan2(Math.sin(rel), Math.cos(rel)); const s = 1 - d / RANGE; if (rel > 0 && rel < 1.2) L += s; else if (rel <= 0 && rel > -1.2) Rr += s; }
      const cx = Math.cos(b.a), cz = Math.sin(b.a), pd = b.x * cx + b.z * cz, ahead = -pd + Math.sqrt(Math.max(0, pd * pd - (b.x * b.x + b.z * b.z - ARENA * ARENA)));
      b.act[0] = Math.min(2, L); b.act[1] = Math.min(2, Rr); b.act[2] = Math.max(0, 1 - ahead / 1.5); b.act[3] = 1; if (b.hid.length !== H) b.hid = new Array(H).fill(0);
      think(b.m.w, H, b.act, b.hid, b.out);
      b.a += b.out[0] * 3 * STEP; const v = ((b.out[1] + 1) / 2) * VMAX; b.x += Math.cos(b.a) * v * STEP; b.z += Math.sin(b.a) * v * STEP; const r = Math.hypot(b.x, b.z); if (r > ARENA) { b.x *= ARENA / r; b.z *= ARENA / r; }
      for (let i = 0; i < FOOD; i++) { const f = food[i]; if ((f[0] - b.x) ** 2 + (f[1] - b.z) ** 2 < 0.04) { b.food++; food[i] = spawn(); } }
    }
    gt += STEP; if (gt >= GEN) { gt = 0; breed(); }
  };
  const layoutNet = () => { npos.length = 0; for (let i = 0; i < NIN; i++) npos.push(V(-0.75, 0.6 - i * 0.4, 0)); for (let h = 0; h < H; h++) npos.push(V(0.25, H === 1 ? 0 : 0.8 - (h / (H - 1)) * 1.6, 0)); for (let o = 0; o < NOUT; o++) npos.push(V(1.05, 0.25 - o * 0.5, 0)); nodeM.count = npos.length; npos.forEach((p, i) => { O.position.copy(p); O.quaternion.identity(); O.scale.setScalar(1); O.updateMatrix(); nodeM.setMatrixAt(i, O.matrix); nodeM.setColorAt(i, col.set(0x8890b8)); }); nodeM.instanceMatrix.needsUpdate = true; };
  const edgesFor = (w: number[]) => { let k = 0, e = 0; const put = (a: T.Vector3, b: T.Vector3, x: number) => { const d = b.clone().sub(a), l = d.length(); O.position.copy(a).addScaledVector(d, 0.5); O.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); const r = 0.004 + Math.min(0.03, Math.abs(x) * 0.012); O.scale.set(r, l, r); O.updateMatrix(); edgeM.setMatrixAt(e, O.matrix); edgeM.setColorAt(e, col.set(x >= 0 ? 0x7cc7ff : 0xff6f52)); e++; };
    for (let h = 0; h < H; h++) for (let i = 0; i < NIN; i++) put(npos[i], npos[NIN + h], w[k++]); for (let o = 0; o < NOUT; o++) { for (let h = 0; h < H; h++) put(npos[NIN + h], npos[NIN + H + o], w[k++]); k++; } edgeM.count = e; edgeM.instanceMatrix.needsUpdate = true; edgeM.instanceColor!.needsUpdate = true; };
  const drawChart = () => { const top = Math.max(5, ...best), n = best.length; for (const [l, data] of [[bestL, best], [avgL, avg]] as [T.Line, number[]][]) { const a = l.geometry.attributes.position as T.BufferAttribute; data.forEach((v, i) => a.setXYZ(i, -1.45 + (n < 2 ? 0 : (i / (HIST - 1)) * 2.9), -0.78 + (v / top) * 1.55, 0.01)); a.needsUpdate = true; l.geometry.setDrawRange(0, n); l.geometry.computeBoundingSphere(); } };
  fresh(); edgeM.setColorAt(0, col); nodeM.setColorAt(0, col);
  let lastW: number[] | null = null;
  return {
    frame(dt) {
      if (dt > 0) { acc += dt * get("speed"); let n = 0; while (acc >= STEP && n < 400) { step(); acc -= STEP; n++; } }
      // Watch whoever has eaten most so far this generation.
      let wi = 0; pop.forEach((b, i) => { if (b.food > pop[wi].food) wi = i; }); if (pop[watched]?.food < pop[wi].food || !pop[watched]) watched = wi; const wb = pop[watched]; if (wb.m.w !== lastW) { edgesFor(wb.m.w); lastW = wb.m.w; }
      pop.forEach((b, i) => { O.position.set(b.x, 0, b.z); O.rotation.set(0, -b.a, 0); O.scale.setScalar(1 + Math.min(0.3, b.food * 0.015)); O.updateMatrix(); bodies.setMatrixAt(i, O.matrix); for (const s of [-1, 1]) { O.position.set(b.x + Math.cos(b.a) * 0.13 + Math.cos(b.a + Math.PI / 2) * s * 0.06, 0.16, b.z + Math.sin(b.a) * 0.13 + Math.sin(b.a + Math.PI / 2) * s * 0.06); O.rotation.set(0, 0, 0); O.scale.setScalar(1); O.updateMatrix(); eyes.setMatrixAt(i * 2 + (s > 0 ? 1 : 0), O.matrix); } }); bodies.instanceMatrix.needsUpdate = true; eyes.instanceMatrix.needsUpdate = true;
      food.forEach((f, i) => { O.position.set(f[0], 0.07, f[1]); O.rotation.set(0, 0, 0); O.scale.setScalar(1); O.updateMatrix(); foodM.setMatrixAt(i, O.matrix); }); foodM.instanceMatrix.needsUpdate = true;
      ring.position.set(wb.x, 0.03, wb.z);
      const acts = [...wb.act, ...wb.hid, ...wb.out]; acts.forEach((v, i) => { if (i >= nodeM.count) return; const k = Math.min(1, Math.abs(v)); nodeM.setColorAt(i, col.setRGB(0.35 + 0.65 * k, 0.38 + 0.5 * k * (v >= 0 ? 1 : 0.4), 0.55 + 0.45 * k * (v >= 0 ? 1 : 0.2))); O.position.copy(npos[i]); O.quaternion.identity(); O.scale.setScalar(0.8 + 0.6 * k); O.updateMatrix(); nodeM.setMatrixAt(i, O.matrix); }); nodeM.instanceColor!.needsUpdate = true; nodeM.instanceMatrix.needsUpdate = true;
    },
    read() { const n = best.length; return [["Generation", String(gen) + ` (${fix((gt / GEN) * 100, 0)}% through)`], ["Food eaten last generation: best", n ? String(best[n - 1]) : "Not finished yet"], ["Food eaten last generation: average", n ? fix(avg[n - 1], 1) : "Not finished yet"], ["Each brain", `4 inputs, ${H} hidden neurons, 2 outputs: ${genes(H)} numbers to evolve`]]; },
    change(id) { if (id === "brain") fresh(); },
    press(id) { if (id === "again") fresh(); },
  };
}
