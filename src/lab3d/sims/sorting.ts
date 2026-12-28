import * as T from "three"; import { Stage, C, mat, mesh, box, empty, V } from "../stage"; import type { Get, Sim } from "../types";
// Five sorting methods run on the same list of bars. Each method is a real algorithm written as a generator that
// stops at every comparison, swap or write, so the counts shown are exactly the work each method does.
type Op = { k: "cmp" | "swp" | "set" | "fin" | "piv" | "rng"; i: number; j: number; v?: number };
const op = (k: Op["k"], i: number, j = -1, v?: number): Op => ({ k, i, j, v });
function* bubble(a: number[]): Generator<Op> { const n = a.length; for (let e = n - 1; e > 0; e--) { let sw = false; for (let i = 0; i < e; i++) { yield op("cmp", i, i + 1); if (a[i] > a[i + 1]) { yield op("swp", i, i + 1); sw = true; } } yield op("fin", e); if (!sw) { for (let k = 0; k < e; k++) yield op("fin", k); return; } } yield op("fin", 0); }
function* insertion(a: number[]): Generator<Op> { for (let i = 1; i < a.length; i++) { let j = i; while (j > 0) { yield op("cmp", j - 1, j); if (a[j - 1] > a[j]) { yield op("swp", j - 1, j); j--; } else break; } } for (let k = 0; k < a.length; k++) yield op("fin", k); }
function* merge(a: number[], lo = 0, hi = a.length - 1, top = true): Generator<Op> {
  if (hi > lo) { const m = (lo + hi) >> 1; yield* merge(a, lo, m, false); yield* merge(a, m + 1, hi, false); yield op("rng", lo, hi); const aux = a.slice(lo, hi + 1); let i = 0, j = m + 1 - lo; const mid = m - lo, end = hi - lo;
    for (let k = lo; k <= hi; k++) { let v: number; if (i > mid) v = aux[j++]; else if (j > end) v = aux[i++]; else { yield op("cmp", lo + i, lo + j); v = aux[j] < aux[i] ? aux[j++] : aux[i++]; } yield op("set", k, -1, v); } }
  if (top) { yield op("rng", -1, -1); for (let k = 0; k < a.length; k++) yield op("fin", k); }
}
function* quick(a: number[], lo = 0, hi = a.length - 1): Generator<Op> {
  if (lo > hi) return; if (lo === hi) { yield op("fin", lo); return; } yield op("piv", hi); let i = lo;
  for (let j = lo; j < hi; j++) { yield op("cmp", j, hi); if (a[j] < a[hi]) { if (i !== j) yield op("swp", i, j); i++; } }
  if (i !== hi) yield op("swp", i, hi); yield op("piv", -1); yield op("fin", i); yield* quick(a, lo, i - 1); yield* quick(a, i + 1, hi);
}
function* heap(a: number[]): Generator<Op> {
  const n = a.length; function* sift(i: number, size: number): Generator<Op> { for (;;) { const l = 2 * i + 1; if (l >= size) return; let c = l; if (l + 1 < size) { yield op("cmp", l, l + 1); if (a[l + 1] > a[l]) c = l + 1; } yield op("cmp", i, c); if (a[c] > a[i]) { yield op("swp", i, c); i = c; } else return; } }
  for (let i = (n >> 1) - 1; i >= 0; i--) yield* sift(i, n); for (let e = n - 1; e > 0; e--) { yield op("rng", 0, e); yield op("swp", 0, e); yield op("fin", e); yield* sift(0, e); } yield op("rng", -1, -1); yield op("fin", 0);
}
const ALGO: Record<string, (a: number[]) => Generator<Op>> = { bubble, insertion, merge: (a) => merge(a), quick: (a) => quick(a), heap };
const L = 12, HMAX = 4.6;
export default function (st: Stage, get: Get): Sim {
  const g = st.root; st.floor(0, 11); st.view(0, 3.4, 13.6, 0, 2.1, 0, 4, 26); const world = new T.Group(); g.add(world);
  mesh(box(L + 0.9, 0.32, 2.2, 0.1), mat(0x2a3270, { roughness: 0.5, metalness: 0.2 }), g, 0, 0.16, 0); mesh(box(L + 0.5, 0.05, 1.6, 0.02), mat(0x39428a, { roughness: 0.4 }), g, 0, 0.345, 0);
  const lo = new T.Color(C.blue), mid = new T.Color(C.violet), hi = new T.Color(C.coral), top = new T.Color(C.gold), W = new T.Color(0xffffff), tmp = new T.Color();
  const hue = (t: number, c: T.Color) => (t < 0.33 ? c.lerpColors(lo, mid, t / 0.33) : t < 0.66 ? c.lerpColors(mid, hi, (t - 0.33) / 0.33) : c.lerpColors(hi, top, (t - 0.66) / 0.34));
  const ptrM = mat(C.white, { emissive: C.white, emissiveIntensity: 0.5 }), ptrs = [0, 1].map(() => { const o = mesh(new T.ConeGeometry(0.13, 0.32, 18), ptrM, g); o.rotation.x = Math.PI; return o; });
  const piv = mesh(new T.ConeGeometry(0.15, 0.36, 18), mat(C.gold, { emissive: C.gold, emissiveIntensity: 0.6 }), g); piv.rotation.x = Math.PI;
  const rng = mesh(new T.BoxGeometry(1, 0.05, 0.12), mat(C.sky, { emissive: C.sky, emissiveIntensity: 0.6 }), g); rng.castShadow = false;
  let n = 0, init: number[] = [], a: number[] = [], gen: Generator<Op> | null = null, cur: Op | null = null, f = 0, done = false, fin: boolean[] = [], cmp = 0, swp = 0, wr = 0, old = 0, bars!: T.InstancedMesh, dots!: T.InstancedMesh, pv = -1, rg: [number, number] = [-1, -1], ops = 0;
  const lab = (text: string, at: T.Object3D) => st.label(text, at, () => get<boolean>("labels") && at.visible);
  const make = () => {
    n = get("n"); const ord = get<string>("order"); init = Array.from({ length: n }, (_, i) => i + 1);
    if (ord === "few") init = init.map((_, i) => 1 + Math.floor((i * 4) / n) * Math.floor(n / 4));
    if (ord === "reversed") init.reverse(); else if (ord === "nearly") { for (let k = 0; k < Math.max(1, n / 8); k++) { const i = Math.floor(Math.random() * (n - 1)); [init[i], init[i + 1]] = [init[i + 1], init[i]]; } }
    else for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [init[i], init[j]] = [init[j], init[i]]; }
    empty(world); bars = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), mat(0xffffff, { roughness: 0.3, metalness: 0.15 }), n); bars.castShadow = bars.receiveShadow = true; bars.frustumCulled = false; world.add(bars);
    dots = new T.InstancedMesh(new T.SphereGeometry(1, 12, 8), mat(C.green, { emissive: C.green, emissiveIntensity: 0.7 }), n); dots.frustumCulled = false; world.add(dots); restart();
  };
  const restart = () => { a = init.slice(); gen = ALGO[get<string>("algo")](a); cur = null; f = 0; done = false; fin = a.map(() => false); cmp = swp = wr = ops = 0; pv = -1; rg = [-1, -1]; };
  const xs = (i: number) => (n === 1 ? 0 : -L / 2 + (L / n) * (i + 0.5)), hh = (v: number) => 0.25 + (HMAX * v) / n;
  const M = new T.Matrix4(), Q = new T.Quaternion(), P = V(), S = V();
  const next = () => { for (;;) { const r = gen!.next(); if (r.done) { done = true; cur = null; fin.fill(true); pv = -1; rg = [-1, -1]; return; } const o = r.value; if (o.k === "fin") { fin[o.i] = true; continue; } if (o.k === "piv") { pv = o.i; continue; } if (o.k === "rng") { rg = [o.i, o.j]; continue; } cur = o; f = 0; ops++; if (o.k === "cmp") cmp++; else if (o.k === "swp") swp++; else { wr++; old = a[o.i]; } return; } };
  const apply = () => { if (!cur) return; if (cur.k === "swp") [a[cur.i], a[cur.j]] = [a[cur.j], a[cur.i]]; if (cur.k === "set") a[cur.i] = cur.v!; cur = null; };
  const ease = (x: number) => x * x * (3 - 2 * x);
  const draw = () => {
    const w = (L / n) * 0.78, e = ease(Math.min(1, f));
    for (let i = 0; i < n; i++) {
      let x = xs(i), z = 0, y = 0.37, v = a[i];
      if (cur?.k === "swp" && (i === cur.i || i === cur.j)) { const o = i === cur.i ? cur.j : cur.i; x = xs(i) + (xs(o) - xs(i)) * e; z = Math.sin(Math.PI * e) * 0.7 * (i === cur.i ? 1 : -1); y += Math.sin(Math.PI * e) * 0.15; }
      if (cur?.k === "set" && i === cur.i) v = old + (cur.v! - old) * e;
      P.set(x, y, z); S.set(w, hh(v), Math.min(0.9, w)); M.compose(P, Q, S); bars.setMatrixAt(i, M);
      hue((v - 1) / Math.max(1, n - 1), tmp); const lit = cur && (i === cur.i || i === cur.j) ? (cur.k === "cmp" ? 0.55 : 0.3) : 0; if (rg[0] >= 0 && (i < rg[0] || i > rg[1]) && !fin[i]) tmp.multiplyScalar(0.45); if (fin[i]) tmp.lerp(W, 0.08); bars.setColorAt(i, tmp.lerp(W, lit));
      P.set(xs(i), 0.36, 0.95); S.setScalar(fin[i] ? Math.min(0.09, w * 0.35) : 0.0001); M.compose(P, Q, S); dots.setMatrixAt(i, M);
    }
    bars.instanceMatrix.needsUpdate = true; if (bars.instanceColor) bars.instanceColor.needsUpdate = true; dots.instanceMatrix.needsUpdate = true;
    const show = cur && (cur.k === "cmp" || cur.k === "swp"); ptrs.forEach((p, k) => { p.visible = !!show; if (show) { const i = k ? cur!.j : cur!.i; p.position.set(xs(i), 0.37 + hh(a[i]) + 0.35, 0); } });
    piv.visible = pv >= 0; if (pv >= 0) piv.position.set(xs(pv), 0.37 + hh(a[pv]) + 0.75, 0);
    rng.visible = rg[0] >= 0; if (rng.visible) { const x0 = xs(rg[0]) - L / n / 2, x1 = xs(rg[1]) + L / n / 2; rng.position.set((x0 + x1) / 2, 0.39, 0.82); rng.scale.x = x1 - x0; }
  };
  lab("Being compared", ptrs[0]); lab("Pivot", piv); const rl = lab("Working on this part", rng);
  make(); draw();
  return {
    frame(dt) {
      if (dt > 0 && !done) { let left = dt * get("speed"), guard = 0; while (left > 0 && guard++ < 400 && !done) { if (!cur) { next(); if (!cur) break; } const use = Math.min(1 - f, left); f += use; left -= use; if (f >= 1) apply(); } }
      rl.textContent = get<string>("algo") === "heap" ? "Still a heap" : get<string>("algo") === "merge" ? "Merging this part" : "Working on this part"; draw();
    },
    read() {
      const algo = get<string>("algo"), lg = n * Math.log2(n), quad = (n * (n - 1)) / 2;
      return [["Comparisons", String(cmp)], algo === "merge" ? ["Writes into the list", String(wr)] : ["Swaps", String(swp)], ["Yardsticks for " + n + " bars", `n(n−1)/2 = ${quad}, n log₂ n ≈ ${Math.round(lg)}`], ["Status", done ? "Sorted" : cur?.k === "cmp" ? "Comparing two bars" : cur?.k === "swp" ? "Swapping two bars" : cur?.k === "set" ? "Writing a bar back" : "Working"]];
    },
    change(id) { if (id === "n" || id === "order") make(); else if (id === "algo") restart(); },
    press(id) { if (id === "shuffle") make(); if (id === "again") restart(); },
  };
}
