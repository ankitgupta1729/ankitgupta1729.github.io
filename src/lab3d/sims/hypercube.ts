import * as T from "three"; import { Stage, C, mat, fix, V } from "../stage"; import type { Get, Sim } from "../types";
// Shapes in four dimensions, turned in a chosen plane and then projected into 3D, the way a lamp casts the shadow of a
// 3D wire frame onto a flat wall. Every point (x, y, z, w) is rotated exactly, then seen from a viewer at w = 3.
type Shape = { v: number[][]; e: [number, number][]; f: number[][]; name: string; counts: [number, number, number, number]; cell: string; face: string };
const D4 = 3;
function shape(id: string): Shape {
  let v: number[][] = [], f: number[][] = [], name = "", cell = "", face = "";
  if (id === "tesseract") { for (let i = 0; i < 16; i++) v.push([0, 1, 2, 3].map((k) => ((i >> k) & 1 ? 1 : -1))); for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) { const o = [0, 1, 2, 3].filter((k) => k !== a && k !== b); for (let s = 0; s < 4; s++) { const base = ((s & 1) << o[0]) | (((s >> 1) & 1) << o[1]); f.push([base, base | (1 << a), base | (1 << a) | (1 << b), base | (1 << b)]); } } name = "Tesseract (4D cube)"; cell = "cubes"; face = "squares"; }
  else if (id === "five") { const s = 1 / Math.sqrt(5); v = [[1, 1, 1, -s], [1, -1, -1, -s], [-1, 1, -1, -s], [-1, -1, 1, -s], [0, 0, 0, 4 * s]]; name = "5-cell (4D triangle pyramid)"; cell = "tetrahedra"; face = "triangles"; }
  else { for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) for (const sa of [-1, 1]) for (const sb of [-1, 1]) { const p = [0, 0, 0, 0]; p[a] = sa; p[b] = sb; v.push(p); } name = "24-cell"; cell = "octahedra"; face = "triangles"; }
  const r = Math.max(...v.map((p) => Math.hypot(...p))); v = v.map((p) => p.map((x) => x / r));
  const dist = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2], a[3] - b[3]); let m = 9; for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) m = Math.min(m, dist(v[i], v[j]));
  const e: [number, number][] = [], adj = v.map(() => new Set<number>()); for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) if (dist(v[i], v[j]) < m * 1.01) { e.push([i, j]); adj[i].add(j); adj[j].add(i); }
  if (id !== "tesseract") for (const [i, j] of e) for (const k of adj[i]) if (k > j && adj[j].has(k)) f.push([i, j, k]);
  const cells = { tesseract: 8, five: 5, c24: 24 } as Record<string, number>;
  return { v, e, f, name, counts: [v.length, e.length, f.length, cells[id]], cell, face };
}
const PLANES: Record<string, [number, number][]> = { xw: [[0, 3]], yw: [[1, 3]], zw: [[2, 3]], double: [[0, 1], [2, 3]], xy: [[0, 1]] };
export default function (st: Stage, get: Get): Sim {
  const g = st.root; st.floor(0, 9); st.view(3.3, 3.7, 6.8, 0, 2.6, 0, 3, 18); const hold = new T.Group(); hold.position.y = 2.7; hold.rotation.set(0.32, 0.55, 0); g.add(hold);
  const NEAR = new T.Color(C.coral), MID = new T.Color(C.violet), FAR = new T.Color(C.sky), tmp = new T.Color();
  const wcol = (w: number, c: T.Color) => (w > 0 ? c.lerpColors(MID, NEAR, Math.min(1, w)) : c.lerpColors(MID, FAR, Math.min(1, -w)));
  let S: Shape, edges!: T.InstancedMesh, dots!: T.InstancedMesh, faces!: T.Mesh, pos: Float32Array, cols: Float32Array, ang = 0; const p3: T.Vector3[] = [], w4: number[] = [];
  const nearO = new T.Object3D(), farO = new T.Object3D(); hold.add(nearO, farO);
  st.label("Nearer in the 4th dimension", nearO, () => get<boolean>("labels")); st.label("Farther in the 4th dimension", farO, () => get<boolean>("labels"));
  const build = () => {
    for (const o of [edges, dots, faces]) if (o) { hold.remove(o); o.geometry.dispose(); (o.material as T.Material).dispose(); }
    S = shape(get<string>("shape")); p3.length = 0; w4.length = 0; S.v.forEach(() => { p3.push(V()); w4.push(0); });
    edges = new T.InstancedMesh(new T.CylinderGeometry(1, 1, 1, 12), mat(0xffffff, { roughness: 0.3, metalness: 0.3 }), S.e.length); edges.castShadow = true; edges.frustumCulled = false; hold.add(edges);
    dots = new T.InstancedMesh(new T.SphereGeometry(1, 18, 12), mat(0xffffff, { roughness: 0.25, metalness: 0.2, emissive: 0x222233 }), S.v.length); dots.castShadow = true; dots.frustumCulled = false; hold.add(dots);
    const tris: number[] = []; for (const q of S.f) for (let k = 1; k + 1 < q.length; k++) tris.push(q[0], q[k], q[k + 1]);
    const gg = new T.BufferGeometry(); pos = new Float32Array(S.v.length * 3); cols = new Float32Array(S.v.length * 3); gg.setAttribute("position", new T.BufferAttribute(pos, 3)); gg.setAttribute("color", new T.BufferAttribute(cols, 3)); gg.setIndex(tris);
    faces = new T.Mesh(gg, new T.MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: 0.13, side: T.DoubleSide, depthWrite: false, roughness: 0.3 })); faces.frustumCulled = false; hold.add(faces);
  };
  const M = new T.Matrix4(), Q = new T.Quaternion(), P = V(), Sc = V(), UP = V(0, 1, 0), Dv = V();
  const place = () => {
    const th = ang + get("angle") * (Math.PI / 180), planes = PLANES[get<string>("plane")], persp = get<string>("proj") === "persp", sz = 2.0; let hiW = -9, loW = 9, hi = 0, lo = 0;
    S.v.forEach((p0, i) => { const p = p0.slice(); for (const [a, b] of planes) { const c = Math.cos(th), s = Math.sin(th), x = p[a], y = p[b]; p[a] = c * x - s * y; p[b] = s * x + c * y; } const k = persp ? sz * (D4 - 1) / (D4 - p[3]) : sz; p3[i].set(p[0] * k, p[1] * k, p[2] * k); w4[i] = p[3]; if (p[3] > hiW) { hiW = p[3]; hi = i; } if (p[3] < loW) { loW = p[3]; lo = i; }
      const r = 0.08 * (persp ? (D4 - 1) / (D4 - p[3]) : 1); Sc.setScalar(r); M.compose(p3[i], Q, Sc); dots.setMatrixAt(i, M); dots.setColorAt(i, wcol(p[3], tmp)); p3[i].toArray(pos, i * 3); tmp.toArray(cols, i * 3); });
    S.e.forEach(([a, b], k) => { const A = p3[a], B = p3[b]; Dv.subVectors(B, A); const l = Dv.length(); P.addVectors(A, B).multiplyScalar(0.5); Q.setFromUnitVectors(UP, Dv.multiplyScalar(1 / l)); const r = 0.032 * (persp ? (D4 - 1) / (D4 - (w4[a] + w4[b]) / 2) : 1); Sc.set(r, l, r); M.compose(P, Q, Sc); edges.setMatrixAt(k, M); edges.setColorAt(k, wcol((w4[a] + w4[b]) / 2, tmp)); });
    Q.identity(); for (const m of [edges, dots]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
    faces.geometry.attributes.position.needsUpdate = true; faces.geometry.attributes.color.needsUpdate = true; faces.geometry.computeVertexNormals();
    nearO.position.copy(p3[hi]); farO.position.copy(p3[lo]);
  };
  build(); place();
  return {
    frame(dt) { ang += dt * get("speed") * (Math.PI / 180); place(); },
    read() {
      const [v, e, f, c] = S.counts, deg = (((ang * 180) / Math.PI + get("angle")) % 360 + 360) % 360, pl = get<string>("plane");
      return [["Shape", `${S.name}: ${v} corners, ${e} edges, ${f} ${S.face}, ${c} ${S.cell}`], ["Euler's count V − E + F − C", `${v} − ${e} + ${f} − ${c} = ${v - e + f - c}`], ["Turned", `${fix(deg, 0)}° in the ${pl === "double" ? "XY and ZW planes at once" : pl.toUpperCase() + " plane"}`], ["Nearest and farthest w", `${fix(Math.max(...w4), 2)} and ${fix(Math.min(...w4), 2)}`]];
    },
    change(id) { if (id === "shape") build(); place(); },
  };
}
