import * as T from "three"; import { Stage, C, mat, mesh, fix, V } from "../stage"; import type { Get, Sim } from "../types";
// Knots as closed tubes. The crossings in the shadow are counted exactly: the curve is projected along the sunlight
// and every pair of segments is tested. Known invariants (crossing number, unknotting number, determinant) are from
// the standard knot tables.
type K = { name: string; f: (t: number, l: number) => T.Vector3; cr: number; un: number; det: number };
const torus = (p: number, q: number) => (t: number) => { const r = Math.cos(q * t) + 2.2; return V(r * Math.cos(p * t), -0.9 * Math.sin(q * t), r * Math.sin(p * t)); };
const KN: Record<string, K> = {
  unknot: { name: "Tangled unknot (0₁)", cr: 0, un: 0, det: 1, f: (t, l) => { const a = 1.25 * (1 - l), h = 0.9 * (1 - l), R = 2.4, c = V(R * Math.cos(t), R * Math.sin(t), h * Math.sin(2 * t)), n = V(-Math.cos(t), -Math.sin(t), 0), b = V(0, 0, 1); return c.addScaledVector(n, a * Math.cos(5 * t)).addScaledVector(b, a * Math.sin(5 * t)); } },
  trefoil: { name: "Trefoil (3₁)", cr: 3, un: 1, det: 3, f: (t) => V(Math.sin(t) + 2 * Math.sin(2 * t), -Math.sin(3 * t), Math.cos(t) - 2 * Math.cos(2 * t)) },
  eight: { name: "Figure-eight knot (4₁)", cr: 4, un: 1, det: 5, f: (t) => V((2 + Math.cos(2 * t)) * Math.cos(3 * t), Math.sin(4 * t), (2 + Math.cos(2 * t)) * Math.sin(3 * t)) },
  t25: { name: "Torus knot (2, 5), the cinquefoil (5₁)", cr: 5, un: 2, det: 5, f: torus(2, 5) },
  t27: { name: "Torus knot (2, 7) (7₁)", cr: 7, un: 3, det: 7, f: torus(2, 7) },
  t34: { name: "Torus knot (3, 4) (8₁₉)", cr: 8, un: 3, det: 3, f: torus(3, 4) },
  t35: { name: "Torus knot (3, 5) (10₁₂₄)", cr: 10, un: 4, det: 1, f: torus(3, 5) },
};
const NS = 520;
export default function (st: Stage, get: Get): Sim {
  const g = st.root; st.floor(0, 10); st.view(0, 6.0, 9.2, 0, 2.1, 0, 3, 20); const hold = new T.Group(); hold.position.y = 2.6; g.add(hold);
  const tubeM = mat(0xffffff, { vertexColors: true, roughness: 0.28, metalness: 0.15 }); let tube: T.Mesh | null = null, pts: T.Vector3[] = [], curve: T.CatmullRomCurve3, crossings = 0, last = -1, spin = 0, u = 0, K0 = KN.trefoil;
  const bead = mesh(new T.SphereGeometry(0.26, 24, 16), mat(C.white, { emissive: C.white, emissiveIntensity: 0.6 }), hold); const beadL = new T.Object3D(); hold.add(beadL);
  st.label("One closed loop: follow the bead", beadL, () => get<boolean>("labels") && get<boolean>("bead")); const sh = new T.Object3D(); sh.position.set(-1.9, 0.05, 1.5); g.add(sh); st.label("Its shadow is a knot diagram", sh, () => get<boolean>("labels"));
  const stops = [C.sky, C.violet, C.coral, C.gold, C.green, C.sky].map((c) => new T.Color(c)), tmp = new T.Color();
  const build = () => {
    K0 = KN[get<string>("shape")]; const l = get<string>("shape") === "unknot" ? get("untangle") : 0; pts = []; for (let i = 0; i < NS; i++) pts.push(K0.f((i / NS) * Math.PI * 2, l));
    const r = Math.max(...pts.map((p) => p.length())), s = 2.3 / r; pts.forEach((p) => p.multiplyScalar(s));
    curve = new T.CatmullRomCurve3(pts, true, "centripetal"); const gg = new T.TubeGeometry(curve, NS * 2, 0.17, 14, true), n = gg.attributes.position.count, cols = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const k = Math.floor(i / 15) / (NS * 2), x = k * 5, j = Math.min(4, Math.floor(x)); tmp.lerpColors(stops[j], stops[j + 1], x - j).toArray(cols, i * 3); }
    gg.setAttribute("color", new T.BufferAttribute(cols, 3)); if (tube) { hold.remove(tube); tube.geometry.dispose(); } tube = mesh(gg, tubeM, hold); last = -1;
  };
  const Ld = V(6, 11, 7).normalize(), ax = V().crossVectors(Ld, V(0, 1, 0)).normalize(), ay = V().crossVectors(ax, Ld).normalize(), w = V();
  const count = () => { hold.updateMatrixWorld(); const q: [number, number][] = pts.map((p) => { w.copy(p).applyMatrix4(hold.matrixWorld); return [w.dot(ax), w.dot(ay)]; }); let c = 0; const n = q.length;
    for (let i = 0; i < n; i++) { const [a, b] = q[i], [c2, d] = q[(i + 1) % n]; for (let j = i + 2; j < n; j++) { if (i === 0 && j === n - 1) continue; const [e, f] = q[j], [g2, h] = q[(j + 1) % n]; const d1 = (c2 - a) * (f - b) - (d - b) * (e - a), d2 = (c2 - a) * (h - b) - (d - b) * (g2 - a); if (d1 * d2 >= 0) continue; const d3 = (g2 - e) * (b - f) - (h - f) * (a - e), d4 = (g2 - e) * (d - f) - (h - f) * (c2 - e); if (d3 * d4 < 0) c++; } } return c; };
  build(); hold.rotation.set(0.25, 0, 0.12);
  return {
    frame(dt) {
      if (get<boolean>("spin")) spin += dt * 0.3; hold.rotation.y = spin; u = (u + dt * 0.05) % 1; bead.visible = get<boolean>("bead"); if (bead.visible) { const p = curve.getPointAt(u); bead.position.copy(p); beadL.position.copy(p); }
      const now = Math.floor(spin * 8); if (now !== last) { last = now; crossings = count(); }
    },
    read() { const k = K0; return [["Knot", k.name], ["Crossing number (fewest in any picture)", String(k.cr)], ["Crossings in its shadow now", String(crossings)], ["Unknotting number", k.un ? `${k.un} (crossings to change to untie it)` : "0: it is not knotted at all"], ["Can be coloured with 3 colours", k.det % 3 === 0 ? "yes (determinant " + k.det + ")" : "no (determinant " + k.det + ")"]]; },
    change(id) { if (id === "shape" || id === "untangle") build(); },
  };
}
