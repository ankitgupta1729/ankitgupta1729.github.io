import * as T from "three"; import { Stage, C, mat, metal, mesh, rod, fix, Trail, V, rad } from "../stage"; import type { Get, Sim } from "../types";
// Two double pendulums that start a hair apart. The equations are the exact ones, solved with small Runge–Kutta steps.
const G = 9.81;
export default function (st: Stage, get: Get): Sim {
  st.view(0, 2.4, 10.5, 0, 2.2, 0, 4, 22); st.floor(-1.2, 6); const g = st.root;
  mesh(new T.BoxGeometry(3.4, 0.12, 0.3), mat(C.dark), g, 0, 3.2, 0); for (const x of [-1.6, 1.6]) mesh(new T.BoxGeometry(0.12, 4.5, 0.12), mat(C.dark), g, x, 1, -0.2);
  const top = V(0, 3.1, 0);
  const make = (c: number, z: number) => { const m1 = mesh(new T.SphereGeometry(0.16, 24, 16), metal(c), g), m2 = mesh(new T.SphereGeometry(0.16, 24, 16), metal(c), g), r1 = rod(V(), V(0, 1, 0), 0.025, metal(), g), r2 = rod(V(), V(0, 1, 0), 0.025, metal(), g), tr = new Trail(1400, c, g); return { m1, m2, r1, r2, tr, z, s: [0, 0, 0, 0] }; };
  const A = make(C.coral, 0.12), B = make(C.sky, -0.12); mesh(new T.SphereGeometry(0.07, 16, 12), metal(C.gold), g, 0, 3.1, 0);
  let t = 0, apart = 0;
  const L1 = () => get("l1"), L2 = () => 2.6 - get("l1"), M = () => get("mass");
  const d = (s: number[]) => { const [a, b, p, q] = s, m1 = 1, m2 = M(), l1 = L1(), l2 = L2(), dd = a - b, den = 2 * m1 + m2 - m2 * Math.cos(2 * dd);
    const pp = (-G * (2 * m1 + m2) * Math.sin(a) - m2 * G * Math.sin(a - 2 * b) - 2 * Math.sin(dd) * m2 * (q * q * l2 + p * p * l1 * Math.cos(dd))) / (l1 * den);
    const qq = (2 * Math.sin(dd) * (p * p * l1 * (m1 + m2) + G * (m1 + m2) * Math.cos(a) + q * q * l2 * m2 * Math.cos(dd))) / (l2 * den); return [p, q, pp, qq]; };
  const rk = (s: number[], h: number) => { const k1 = d(s), k2 = d(s.map((x, i) => x + (h / 2) * k1[i])), k3 = d(s.map((x, i) => x + (h / 2) * k2[i])), k4 = d(s.map((x, i) => x + h * k3[i])); return s.map((x, i) => x + (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])); };
  const energy = (s: number[]) => { const [a, b, p, q] = s, m2 = M(), l1 = L1(), l2 = L2(), y1 = -l1 * Math.cos(a), y2 = y1 - l2 * Math.cos(b); const v1 = (l1 * p) ** 2, v2 = (l1 * p) ** 2 + (l2 * q) ** 2 + 2 * l1 * l2 * p * q * Math.cos(a - b); return 0.5 * v1 + 0.5 * m2 * v2 + G * (y1 + m2 * y2); };
  let e0 = 0;
  const start = () => { A.s = [get("a1") * rad, get("a2") * rad, 0, 0]; B.s = [get("a1") * rad + get("nudge") * rad, get("a2") * rad, 0, 0]; t = 0; apart = 0; A.tr.wipe(); B.tr.wipe(); e0 = energy(A.s); };
  const draw = (P: typeof A) => { const [a, b] = P.s, p1 = V(top.x + L1() * Math.sin(a), top.y - L1() * Math.cos(a), P.z), p2 = V(p1.x + L2() * Math.sin(b), p1.y - L2() * Math.cos(b), P.z); P.m1.position.copy(p1); P.m2.position.copy(p2); P.m2.scale.setScalar(0.7 + 0.5 * Math.cbrt(M())); const o = V(top.x, top.y, P.z); const lay = (r: T.Object3D, a1: T.Vector3, b1: T.Vector3) => { const D = b1.clone().sub(a1), l = D.length(); r.position.copy(a1).addScaledVector(D, 0.5); r.scale.set(1, l, 1); r.quaternion.setFromUnitVectors(V(0, 1, 0), D.normalize()); }; lay(P.r1, o, p1); lay(P.r2, p1, p2); return p2; };
  start(); draw(A); draw(B);
  return {
    frame(dt) {
      if (dt) { const n = Math.ceil(dt / 0.002), h = (dt * get("slow")) / n; for (let i = 0; i < n; i++) { A.s = rk(A.s, h); if (get<boolean>("two")) B.s = rk(B.s, h); } t += dt * get("slow"); }
      const pa = draw(A), pb = draw(B); B.m1.visible = B.m2.visible = B.r1.visible = B.r2.visible = B.tr.visible = get<boolean>("two"); A.tr.visible = get<boolean>("trail"); B.tr.visible &&= get<boolean>("trail"); if (dt) { A.tr.add(pa); if (get<boolean>("two")) B.tr.add(pb); } apart = pa.distanceTo(pb.clone().setZ(pa.z));
    },
    read() { return [["Time", fix(t, 1) + " s"], ["Gap between the two lower balls", get<boolean>("two") ? fix(apart * 100, 0) + " cm" : "—"], ["Energy kept", fix((100 * energy(A.s)) / (e0 || 1), 2) + "%"], ["Lower arm", fix(L2(), 2) + " m"]]; },
    change(id) { if (["a1", "a2", "nudge", "l1", "mass"].includes(id)) start(); }, press() { start(); },
  };
}
