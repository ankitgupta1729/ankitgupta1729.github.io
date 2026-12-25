import * as T from "three"; import { Stage, C, mat, metal, mesh, fix, V } from "../stage"; import type { Get, Sim } from "../types";
// Bar magnets as pairs of magnetic poles. Field lines are traced through space, and compass needles turn to follow the field.
export default function (st: Stage, get: Get): Sim {
  st.view(0, 6.5, 6.5, 0, 0, 0, 3, 20); st.floor(-0.3, 7); const g = st.root;
  const mags: T.Group[] = []; const bar = (c: number) => { const m = new T.Group(); mesh(new T.BoxGeometry(0.9, 0.3, 0.3), mat(C.red), m, 0.45, 0, 0); mesh(new T.BoxGeometry(0.9, 0.3, 0.3), mat(C.blue), m, -0.45, 0, 0); g.add(m); return m; };
  mags.push(bar(0), bar(0)); const nL = [st.label("N", mags[0].children[0], () => true, true), st.label("S", mags[0].children[1], () => true, true), st.label("N", mags[1].children[0], () => get<boolean>("second"), true), st.label("S", mags[1].children[1], () => get<boolean>("second"), true)];
  const lines = new T.Group(); g.add(lines); const needles: T.Group[] = [];
  for (let i = -4; i <= 4; i++) for (let j = -3; j <= 3; j++) { const n = new T.Group(); n.position.set(i * 0.62, 0, j * 0.62); const a = mesh(new T.ConeGeometry(0.06, 0.24, 10), mat(C.red), n, 0.12, 0, 0); a.rotation.z = -Math.PI / 2; const b = mesh(new T.ConeGeometry(0.06, 0.24, 10), mat(C.white), n, -0.12, 0, 0); b.rotation.z = Math.PI / 2; a.castShadow = b.castShadow = false; g.add(n); needles.push(n); }
  const poles = () => { const out: [T.Vector3, number][] = []; const s = get("strength"); mags.forEach((m, k) => { if (k === 1 && !get<boolean>("second")) return; const d = V(Math.cos(m.rotation.y), 0, -Math.sin(m.rotation.y)); out.push([m.position.clone().addScaledVector(d, 0.8), s], [m.position.clone().addScaledVector(d, -0.8), -s]); }); return out; };
  const field = (p: T.Vector3, P: [T.Vector3, number][]) => { const B = V(); for (const [q, s] of P) { const r = p.clone().sub(q), d = Math.max(0.05, r.length()); B.addScaledVector(r, s / (d * d * d)); } return B; };
  const spot = mesh(new T.TorusGeometry(0.14, 0.025, 8, 32), mat(C.gold, { emissive: C.gold, emissiveIntensity: 0.5 }), g, 0, 0.02, 1.86); spot.rotation.x = Math.PI / 2; st.label("Measured here", spot, () => get<boolean>("needles"));
  let t = 0, here = 0;
  const trace = () => { lines.traverse((o) => (o as T.Line).geometry?.dispose()); lines.clear(); if (!get<boolean>("lines")) return; const P = poles(), M = new T.LineBasicMaterial({ color: 0x8ea0ff, transparent: true, opacity: 0.75 });
    for (const [q, s] of P) { if (s < 0) continue; const k = 14; for (let i = 0; i < k; i++) for (const e of [-0.5, 0, 0.5]) { const a = (i / k) * Math.PI * 2, dir = V(Math.cos(a), e, Math.sin(a)).normalize(), p = q.clone().addScaledVector(dir, 0.12), pts = [p.clone()];
        for (let n = 0; n < 500; n++) { const B = field(p, P), l = B.length(); if (l < 1e-6) break; p.addScaledVector(B, 0.04 / l); pts.push(p.clone()); if (p.length() > 7 || P.some(([r, s2]) => s2 < 0 && r.distanceTo(p) < 0.1)) break; } if (e !== 0 && i % 2) continue; lines.add(new T.Line(new T.BufferGeometry().setFromPoints(pts), M)); } } };
  const place = () => { const gap = get("gap"), two = get<boolean>("second"); mags[0].position.set(two ? -gap / 2 - 0.9 : 0, 0.15, 0); mags[1].position.set(gap / 2 + 0.9, 0.15, 0); mags[1].rotation.y = get<string>("facing") === "attract" ? 0 : Math.PI; mags[1].visible = two; trace(); };
  place();
  return {
    frame(dt) { t += dt; mags[0].rotation.y = get<boolean>("spin") ? t * 0.4 : 0; if (get<boolean>("spin")) trace(); const P = poles(); for (const n of needles) { const near = P.some(([q]) => q.distanceTo(n.position) < 0.35) || mags.some((m, k) => (k === 0 || get<boolean>("second")) && Math.abs(n.position.x - m.position.x) < 1 && Math.abs(n.position.z - m.position.z) < 0.35); n.visible = !near && get<boolean>("needles"); const B = field(n.position, P); n.rotation.y = -Math.atan2(B.z, B.x); } here = field(V(0, 0, 1.86), P).length(); },
    read() { return [["Field strength at the marked spot", fix(here * 10, 2) + " (units)"], ["Second magnet", get<boolean>("second") ? (get<string>("facing") === "attract" ? "North faces south: they pull together" : "North faces north: they push apart") : "Off"], ["Field lines drawn", String(lines.children.length)]]; },
    change(id) { if (id !== "needles") place(); }, press() { t = 0; },
    dispose() { lines.traverse((o) => (o as T.Line).geometry?.dispose()); },
  };
}
