import * as T from "three"; import { Stage, C, mat, mesh, TAU, fix } from "../stage"; import { Surface } from "../surface"; import type { Get, Sim } from "../types";
export default function (st: Stage, get: Get): Sim {
  st.view(0, 6.4, 8.2, 0, 0, 0, 3, 22); const g = st.root, s = new Surface(g, 4, 150); s.lines.visible = false; (s.mesh.material as T.MeshStandardMaterial).roughness = 0.25; const a = mesh(new T.SphereGeometry(0.12, 20, 16), mat(C.white), g), b = mesh(new T.SphereGeometry(0.12, 20, 16), mat(C.white), g), probe = mesh(new T.SphereGeometry(0.1, 20, 16), mat(C.coral, { emissive: C.coral, emissiveIntensity: 0.5 }), g); st.label("Source 1", a); st.label("Source 2", b, () => get<boolean>("two")); st.label("Float", probe); let t = 0;
  const one = (r: number, k: number) => (Math.cos(k * r - t) * 0.32) / Math.sqrt(1 + r * 1.2), h = (x: number, z: number) => { const d = get("gap") / 2, k = TAU / get("wave"); let y = one(Math.hypot(x + d, z + 2.6), k); if (get<boolean>("two")) y += one(Math.hypot(x - d, z + 2.6), k); return y; };
  return {
    frame(dt) { t += dt * 3.2; s.set(h, 2, [-0.5, 0.5]); const d = get("gap") / 2; a.position.set(-d, h(-d, -2.6) + 0.1, -2.6); b.position.set(d, h(d, -2.6) + 0.1, -2.6); b.visible = get<boolean>("two"); const x = get("px"), z = 2.4; probe.position.set(x, h(x, z) + 0.06, z); },
    read() { const d = get("gap") / 2, x = get("px"), p = Math.abs(Math.hypot(x + d, 5) - Math.hypot(x - d, 5)), w = p / get("wave"), n = Math.abs(w - Math.round(w)); return [["Path difference at the float", fix(p, 2)], ["In wavelengths", fix(w, 2)], ["The float feels", !get<boolean>("two") ? "One wave" : n < 0.12 ? "Waves adding up" : n > 0.38 ? "Waves cancelling" : "Something between"], ["Wavelength", fix(get("wave"), 2)]]; },
  };
}
