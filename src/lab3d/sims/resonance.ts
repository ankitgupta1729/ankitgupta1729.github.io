import * as T from "three"; import { Stage, C, mat, metal, mesh, fix, V, TAU } from "../stage"; import type { Get, Sim } from "../types";
// A weight on a spring, shaken at the top. Close to its own frequency the swing grows large: resonance.
export default function (st: Stage, get: Get): Sim {
  st.view(4.6, 3.2, 7.4, 0.4, 2.5, 0, 3, 18); st.floor(0, 6); const g = st.root;
  mesh(new T.BoxGeometry(0.2, 4.4, 0.2), mat(C.dark), g, -1.3, 2.2, 0); mesh(new T.BoxGeometry(1.6, 0.14, 0.3), mat(C.dark), g, -0.6, 4.3, 0);
  const shaker = mesh(new T.BoxGeometry(0.7, 0.16, 0.5), metal(C.coral), g, 0, 4.1, 0); const wheel = mesh(new T.CylinderGeometry(0.22, 0.22, 0.08, 32), metal(C.gold), g, -0.55, 4.55, 0.2); wheel.rotation.x = Math.PI / 2;
  const coils = 18, sp = new Float32Array((coils * 16 + 1) * 3), spring = new T.Line(new T.BufferGeometry().setAttribute("position", new T.BufferAttribute(sp, 3)), new T.LineBasicMaterial({ color: 0xdfe4fc })); spring.frustumCulled = false; g.add(spring);
  const weight = mesh(new T.CylinderGeometry(0.32, 0.32, 0.4, 36), metal(C.blue), g, 0, 2, 0);
  // the response curve, drawn on a panel beside the spring
  const panel = new T.Group(); panel.position.set(1.9, 2.2, -0.4); g.add(panel); mesh(new T.BoxGeometry(2.6, 2.2, 0.04), mat(0x0e1445, { roughness: 0.9 }), panel, 0, 0, -0.03);
  const curve = new T.Line(new T.BufferGeometry(), new T.LineBasicMaterial({ color: 0x7cc7ff })); panel.add(curve); const dot = mesh(new T.SphereGeometry(0.06, 16, 12), mat(C.coral, { emissive: C.coral, emissiveIntensity: 0.6 }), panel); const axis = new T.Line(new T.BufferGeometry().setFromPoints([V(-1.15, -0.95, 0), V(1.15, -0.95, 0)]), new T.LineBasicMaterial({ color: 0x5b74ff })); panel.add(axis);
  st.label("How big the swing gets at each shaking speed", panel, () => get<boolean>("names")); st.label("Shaker", shaker, () => get<boolean>("names"));
  let x = 0, v = 0, t = 0, peak = 0, seenPeak = 0;
  const w0 = () => Math.sqrt(get("k") / get("m")), amp = (w: number) => { const z = get("damp"), wn = w0(); return (0.06 * w * w) / Math.sqrt((wn * wn - w * w) ** 2 + (2 * z * wn * w) ** 2); }; // steady swing for a top moved 6 cm
  const drawCurve = () => { const pts: T.Vector3[] = [], top = Math.max(...Array.from({ length: 120 }, (_, i) => amp((i / 119) * 3 * w0() + 0.01))); for (let i = 0; i < 160; i++) { const w = (i / 159) * 3 * w0() + 0.01; pts.push(V(-1.15 + (2.3 * i) / 159, -0.95 + (1.8 * amp(w)) / top, 0)); } curve.geometry.dispose(); curve.geometry = new T.BufferGeometry().setFromPoints(pts); return top; };
  let top = drawCurve();
  return {
    frame(dt) {
      const w = get("drive") * TAU, n = Math.ceil(dt / 0.002), h = n ? dt / n : 0, k = get("k"), m = get("m"), c = 2 * get("damp") * Math.sqrt(k * m);
      for (let i = 0; i < n; i++) { const y0 = 0.06 * Math.sin(w * t), a = (-k * (x - y0) - c * v) / m; v += a * h; x += v * h; t += h; } // x is measured from the rest point
      const y0 = 0.06 * Math.sin(w * t), topY = 4.0 + y0, wy = 2.0 + Math.max(-1.1, Math.min(1.5, x * 4)); shaker.position.y = 4.1 + y0; wheel.rotation.z = w * t;
      for (let i = 0; i <= coils * 16; i++) { const f = i / (coils * 16), a = f * coils * TAU, r = i < 8 || i > coils * 16 - 8 ? 0 : 0.2; sp.set([Math.cos(a) * r, topY - f * (topY - wy - 0.2), Math.sin(a) * r], i * 3); } spring.geometry.attributes.position.needsUpdate = true; weight.position.y = wy;
      peak = Math.max(peak * Math.exp(-dt / 3), Math.abs(x)); seenPeak = peak; const wd = get("drive") * TAU; dot.position.set(-1.15 + (2.3 * Math.min(wd, 3 * w0())) / (3 * w0()), -0.95 + (1.8 * amp(wd)) / top, 0.02);
    },
    read() { return [["Natural frequency", fix(w0() / TAU, 2) + " Hz"], ["Shaking at", fix(get("drive"), 2) + " Hz"], ["Swing now (biggest lately)", fix(seenPeak * 100, 1) + " cm"], ["Steady swing expected", fix(amp(get("drive") * TAU) * 100, 1) + " cm"]]; },
    change(id) { if (["k", "m", "damp"].includes(id)) top = drawCurve(); }, press() { x = v = 0; peak = 0; },
  };
}
