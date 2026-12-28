import * as T from "three"; import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js"; import { Stage, mat, mesh, V, TAU } from "../stage"; import type { Get, Sim } from "../types";
// A living population of beetles on coloured ground. Birds catch the beetles that stand out more often; the survivors have young
// whose colour is the parent's colour plus a small random change (a mutation). Nothing is scripted: the colours drift towards the ground's
// colour only because of who gets eaten.
const GROUND: Record<string, number[]> = { grass: [0.36, 0.54, 0.23], sand: [0.85, 0.75, 0.54], soot: [0.23, 0.21, 0.19], snow: [0.9, 0.92, 0.93], red: [0.64, 0.32, 0.18] };
const N = 120, RAD = 3.5, GEN = 4, HIST = 24;
type Bug = { c: number[]; x: number; z: number; a: number; taken: number; grow: number };
const hex = (c: number[]) => "#" + c.map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, "0")).join("");
/** How much a colour stands out from the ground, 0 (identical) to 1 (black on white). Weighted like the eye: green differences count most. */
export const contrast = (a: number[], b: number[]) => Math.sqrt((2 * (a[0] - b[0]) ** 2 + 4 * (a[1] - b[1]) ** 2 + 3 * (a[2] - b[2]) ** 2) / 9);
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(TAU * Math.random());
export default function (st: Stage, get: Get): Sim {
  st.view(0, 6.6, 7.4, 0, -0.3, 0.1, 3, 18); const g = st.root, lab = () => get<boolean>("labels");
  // The ground: a speckled disc in the chosen colour.
  const cv = document.createElement("canvas"); cv.width = cv.height = 512; const tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace;
  const gc = () => GROUND[get<string>("ground")] ?? GROUND.grass;
  const paint = () => { const x = cv.getContext("2d")!, c = gc(); x.fillStyle = hex(c); x.fillRect(0, 0, 512, 512); let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); for (let i = 0; i < 6000; i++) { const k = 0.82 + r() * 0.36; x.fillStyle = hex(c.map((v) => v * k)); x.beginPath(); x.arc(r() * 512, r() * 512, 1 + r() * 3.5, 0, TAU); x.fill(); } tex.needsUpdate = true; };
  const ground = mesh(new T.CircleGeometry(4.2, 96), new T.MeshStandardMaterial({ map: tex, roughness: 0.95 }), g); ground.rotation.x = -Math.PI / 2; ground.castShadow = false;
  const rim = mesh(new T.TorusGeometry(4.2, 0.06, 10, 120), mat(0x2a3160, { roughness: 0.7 }), g); rim.rotation.x = Math.PI / 2;
  // One beetle shape: shell (takes the beetle's colour), head and legs (dark). Instance colour multiplies the vertex colour.
  const part = (geo: T.BufferGeometry, k: number) => { const n = geo.attributes.position.count, a = new Float32Array(n * 3).fill(k); geo.setAttribute("color", new T.BufferAttribute(a, 3)); return geo; };
  const shell = new T.SphereGeometry(1, 22, 14), sp = shell.attributes.position as T.BufferAttribute; for (let i = 0; i < sp.count; i++) { const y = sp.getY(i); sp.setXYZ(i, sp.getX(i) * 0.13, (y < 0 ? y * 0.25 : y) * 0.075, sp.getZ(i) * 0.085); } shell.translate(-0.02, 0.05, 0); shell.computeVertexNormals();
  const thorax = new T.SphereGeometry(1, 14, 10); thorax.scale(0.045, 0.04, 0.065); thorax.translate(0.12, 0.05, 0);
  const head = new T.SphereGeometry(0.035, 10, 8); head.translate(0.175, 0.045, 0);
  const legs: T.BufferGeometry[] = []; for (const s of [-1, 1]) for (const k of [-1, 0, 1]) { const l = new T.CylinderGeometry(0.008, 0.006, 0.12, 5); l.rotateX(s * 1.15); l.rotateY(k * 0.5); l.translate(0.04 + k * 0.06, 0.025, s * 0.1); legs.push(part(l, 0.12)); }
  const bugGeo = mergeGeometries([part(shell, 1), part(thorax, 0.82), part(head, 0.14), ...legs])!;
  const bugs = new T.InstancedMesh(bugGeo, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.05 }), N); bugs.castShadow = true; g.add(bugs);
  // History: the average colour of each generation, oldest on the left.
  const hist = new T.InstancedMesh(new T.BoxGeometry(0.24, 0.12, 0.24), mat(0xffffff, { roughness: 0.6 }), HIST); g.add(hist); const O = new T.Object3D(), col = new T.Color();
  for (let i = 0; i < HIST; i++) { const a = Math.PI * (0.78 - (i / (HIST - 1)) * 0.56); O.position.set(4.65 * Math.cos(a), 0.07, -4.65 * Math.sin(a)); O.rotation.set(0, a - Math.PI / 2, 0); O.scale.setScalar(1); O.updateMatrix(); hist.setMatrixAt(i, O.matrix); hist.setColorAt(i, col.set(0x3a4170)); }
  const histTag = new T.Object3D(); histTag.position.set(0, 0.3, -4.75); g.add(histTag); st.label("Average colour, generation by generation", histTag, lab);
  // Birds circle overhead and dive for the beetle they spotted.
  type Bird = { o: T.Group; w: T.Object3D[]; ph: number; t: number; from: T.Vector3; to: Bug | null };
  const birdM = mat(0x30364a, { roughness: 0.6 }), belly = mat(0xd9d2c0, { roughness: 0.7 }), beakM = mat(0xe0a63a);
  const birds: Bird[] = [0, 1, 2].map((i) => { const o = new T.Group(); g.add(o); const b = mesh(new T.SphereGeometry(1, 18, 12), birdM, o); b.scale.set(0.2, 0.08, 0.085); const bl = mesh(new T.SphereGeometry(1, 14, 10), belly, o, 0.02, -0.025, 0); bl.scale.set(0.15, 0.055, 0.07); mesh(new T.SphereGeometry(0.065, 14, 10), birdM, o, 0.2, 0.03, 0); const bk = mesh(new T.ConeGeometry(0.022, 0.08, 10), beakM, o, 0.29, 0.02, 0); bk.rotation.z = -Math.PI / 2; const tl = mesh(new T.BoxGeometry(0.14, 0.01, 0.1), birdM, o, -0.24, 0.01, 0); tl.rotation.z = 0.1; const w = [-1, 1].map((s) => { const p = new T.Object3D(); p.position.set(0.02, 0.03, s * 0.06); o.add(p); const f = mesh(new T.SphereGeometry(1, 16, 8), birdM, p, -0.02, 0, s * 0.2); f.scale.set(0.1, 0.012, 0.22); return p; }); o.traverse((m) => (m.castShadow = true)); return { o, w, ph: (i / 3) * TAU, t: 0, from: V(), to: null }; });
  st.label("A bird hunting", birds[0].o, lab);
  const best = new T.Object3D(), worst = new T.Object3D(); g.add(best, worst); st.label("Best hidden", best, lab); st.label("Easiest to spot", worst, lab);
  let pop: Bug[] = [], gen = 0, gt = 0, caught = 0, lastCaught = 0, time = 0, hi: number[][] = [];
  const fresh = () => { pop = Array.from({ length: N }, () => { const r = Math.sqrt(Math.random()) * RAD, a = Math.random() * TAU; return { c: [0, 0, 0].map(() => 0.1 + Math.random() * 0.8), x: r * Math.cos(a), z: r * Math.sin(a), a: Math.random() * TAU, taken: 0, grow: 1 }; }); gen = 0; gt = 0; caught = 0; lastCaught = 0; hi = []; for (const b of birds) b.to = null; record(); };
  const alive = () => pop.filter((b) => b.taken === 0);
  const avg = (l: Bug[]) => [0, 1, 2].map((k) => l.reduce((s, b) => s + b.c[k], 0) / Math.max(1, l.length));
  const record = () => { hi.push(avg(pop)); if (hi.length > HIST) hi.shift(); for (let i = 0; i < HIST; i++) { const c = hi[i - (HIST - hi.length)]; hist.setColorAt(i, c ? col.setRGB(c[0], c[1], c[2], T.SRGBColorSpace) : col.set(0x3a4170)); } hist.instanceColor!.needsUpdate = true; };
  const paintBugs = () => { pop.forEach((b, i) => bugs.setColorAt(i, col.setRGB(b.c[0], b.c[1], b.c[2], T.SRGBColorSpace))); bugs.instanceColor!.needsUpdate = true; };
  // The survivors have young: each young beetle copies one surviving parent's colour, with a small random change in red, green and blue.
  const breed = () => { const s = alive(), m = get("mut"); if (!s.length) { fresh(); paintBugs(); return; } lastCaught = caught; caught = 0; pop = Array.from({ length: N }, () => { const p = s[Math.floor(Math.random() * s.length)], r = 0.35 * Math.sqrt(Math.random()), a = Math.random() * TAU; let x = p.x + r * Math.cos(a), z = p.z + r * Math.sin(a); const d = Math.hypot(x, z); if (d > RAD) { x *= RAD / d; z *= RAD / d; } return { c: p.c.map((v) => Math.max(0, Math.min(1, v + gauss() * m))), x, z, a: Math.random() * TAU, taken: 0, grow: 0 }; }); gen++; record(); paintBugs(); };
  paint(); fresh(); paintBugs();
  const P = V(), Q = V();
  return {
    frame(dt) {
      const sp = get("speed"), sdt = dt * sp, hunt = get("hunt"), gcol = gc(); time += sdt;
      if (sdt > 0) {
        gt += sdt; if (gt >= GEN) { gt -= GEN; breed(); }
        // Each beetle has a chance of being spotted that grows steeply with how much it stands out. Hunting pauses once only a quarter are left.
        const n = alive().length;
        if (n > N * 0.25) for (const b of pop) if (b.taken === 0 && Math.random() < hunt * 0.35 * (0.03 + 3 * contrast(b.c, gcol) ** 2) * sdt) { b.taken = 0.7; caught++; const free = birds.find((q) => !q.to); if (free) { free.to = b; free.t = 0; free.from.copy(free.o.position); } }
      }
      let bi = -1, wi = -1, bc = 9, wc = -1;
      pop.forEach((b, i) => {
        if (b.taken === 0) { b.a += (Math.random() - 0.5) * sdt * 3; const d = Math.hypot(b.x, b.z); if (d > RAD * 0.97) b.a = Math.atan2(-b.z, -b.x) + (Math.random() - 0.5); b.x += Math.cos(b.a) * 0.16 * sdt; b.z += Math.sin(b.a) * 0.16 * sdt; const c = contrast(b.c, gcol); if (c < bc) { bc = c; bi = i; } if (c > wc) { wc = c; wi = i; } }
        else if (b.taken > 0) { b.taken = Math.max(-1, b.taken - sdt); if (b.taken <= 0) b.taken = -1; }
        b.grow = Math.min(1, b.grow + sdt * 1.5);
        const s = b.taken === -1 ? 0 : (0.4 + 0.6 * b.grow) * (b.taken > 0 ? Math.min(1, b.taken / 0.25) : 1);
        O.position.set(b.x, 0, b.z); O.rotation.set(0, -b.a, 0); O.scale.setScalar(Math.max(1e-4, s)); O.updateMatrix(); bugs.setMatrixAt(i, O.matrix);
      });
      bugs.instanceMatrix.needsUpdate = true;
      if (bi >= 0) best.position.set(pop[bi].x, 0.12, pop[bi].z); if (wi >= 0) worst.position.set(pop[wi].x, 0.12, pop[wi].z);
      birds.forEach((b, i) => {
        const ph = b.ph + time * 0.35, home = Q.set(3.2 * Math.cos(ph + i), 2.6 + 0.3 * Math.sin(ph * 2), 3.2 * Math.sin(ph + i));
        if (b.to) { b.t += sdt / 0.7; const tgt = P.set(b.to.x, 0.12, b.to.z), k = Math.min(1, b.t); if (b.t < 1) { const e = k * k * (3 - 2 * k); b.o.position.lerpVectors(b.from, tgt, e); b.o.position.y += Math.sin(e * Math.PI) * 0.3; } else { b.o.position.lerpVectors(tgt, home, Math.min(1, b.t - 1)); if (b.t >= 2) b.to = null; } }
        else b.o.position.lerp(home, sdt > 0 ? Math.min(1, sdt * 3) : 0);
        const ahead = b.to && b.t < 1 ? P.set(b.to.x, 0.12, b.to.z) : Q.set(3.2 * Math.cos(ph + i + 0.2), b.o.position.y, 3.2 * Math.sin(ph + i + 0.2)); if (ahead.distanceTo(b.o.position) > 1e-3) { b.o.lookAt(ahead); b.o.rotateY(-Math.PI / 2); }
        const f = Math.sin(time * (b.to ? 8 : 14) + i) * (b.to && b.t < 1 ? 0.25 : 0.65); b.w[0].rotation.x = f; b.w[1].rotation.x = -f;
      });
    },
    read() { const l = alive(), a = avg(l), gcol = gc(), hid = l.reduce((s, b) => s + (1 - contrast(b.c, gcol)), 0) / Math.max(1, l.length); return [["Generation", String(gen)], ["Average colour", hex(a) + " (ground " + hex(gcol) + ")"], ["How well hidden, on average", Math.round(hid * 100) + "%"], ["Caught this generation", `${caught} of ${N}` + (gen ? ` (last: ${lastCaught})` : "")]]; },
    change(id) { if (id === "ground") paint(); },
    press(id) { if (id === "again") { fresh(); paintBugs(); } },
  };
}
