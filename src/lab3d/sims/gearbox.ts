import * as T from "three"; import { Stage, C, mat, metal, mesh, TAU, fix } from "../stage"; import type { Get, Sim } from "../types";
const S = 18, P = 15, R = 48, M = 0.1; // teeth, and tooth size
/** Outline of a gear with involute teeth, so the teeth roll on each other as real ones do. */
function outline(z: number, inner = false) {
  const rp = (z * M) / 2, rb = rp * Math.cos(20 * (Math.PI / 180)), ra = rp + M * (inner ? 1.15 : 0.94), rf = rp - M * (inner ? 0.94 : 1.2), inv = (r: number) => { const a = Math.acos(Math.min(1, rb / r)); return Math.tan(a) - a; }, half = Math.PI / (2 * z) + (inner ? 0.004 : -0.004), pts: T.Vector2[] = [], at = (r: number, a: number) => pts.push(new T.Vector2(r * Math.cos(a), r * Math.sin(a)));
  for (let i = 0; i < z; i++) { const c = (i / z) * TAU, r0 = Math.max(rf, rb), g = (r: number) => half + inv(rp) - inv(r); if (rf < rb) at(rf, c - g(r0)); for (let k = 0; k <= 5; k++) { const r = r0 + ((ra - r0) * k) / 5; at(r, c - g(r)); } for (let k = 5; k >= 0; k--) { const r = r0 + ((ra - r0) * k) / 5; at(r, c + g(r)); } if (rf < rb) at(rf, c + g(r0)); }
  return pts;
}
const cut = (s: T.Shape, x: number, y: number, r: number) => { const p = new T.Path(); p.absarc(x, y, r, 0, TAU, true); s.holes.push(p); };
const slab = (s: T.Shape, d: number) => { const g = new T.ExtrudeGeometry(s, { depth: d - 0.03, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.015, bevelSegments: 1, curveSegments: 40 }); g.translate(0, 0, -(d - 0.03) / 2); return g; };
export default function (st: Stage, get: Get): Sim {
  st.view(4, 2.8, 8.4, 0, 0, 0.1, 3, 16); const g = st.root, dist = ((S + P) * M) / 2;
  const sun = new T.Group(), carrier = new T.Group(), ring = new T.Group(); g.add(sun, carrier, ring);
  let s = new T.Shape(outline(S)); cut(s, 0, 0, 0.2); mesh(slab(s, 0.42), metal(C.gold), sun); mesh(new T.CylinderGeometry(0.19, 0.19, 1.7, 32), metal(), sun, 0, 0, 0.55).rotation.x = Math.PI / 2;
  s = new T.Shape(); s.absarc(0, 0, (R * M) / 2 + 0.42, 0, TAU, false); s.holes.push(new T.Path(outline(R, true).reverse())); for (let i = 0; i < 8; i++) cut(s, Math.cos((i / 8) * TAU) * 2.67, Math.sin((i / 8) * TAU) * 2.67, 0.06); mesh(slab(s, 0.42), metal(0x6f83ff, { roughness: 0.38 }), ring);
  const planets = [0, 1, 2].map((i) => { const o = new T.Group(); s = new T.Shape(outline(P)); cut(s, 0, 0, 0.26); for (let k = 0; k < 5; k++) cut(s, Math.cos((k / 5) * TAU + 0.3) * 0.44, Math.sin((k / 5) * TAU + 0.3) * 0.44, 0.07); mesh(slab(s, 0.4), metal(C.coral, { roughness: 0.38 }), o); mesh(new T.TorusGeometry(0.22, 0.05, 12, 32), metal(), o, 0, 0, 0.17); mesh(new T.SphereGeometry(0.05, 12, 8), mat(C.white), o, 0.6, 0, 0.2); g.add(o); const pin = mesh(new T.CylinderGeometry(0.16, 0.16, 0.8, 24), metal(), carrier, dist * Math.cos((i / 3) * TAU), dist * Math.sin((i / 3) * TAU), -0.12); pin.rotation.x = Math.PI / 2; return o; });
  const arm = new T.Shape(); for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU; arm[i ? "lineTo" : "moveTo"](Math.cos(a - 0.2) * 2.02, Math.sin(a - 0.2) * 2.02); arm.absarc(Math.cos(a) * dist, Math.sin(a) * dist, 0.36, a - 1.1, a + 1.1, false); arm.lineTo(Math.cos(a + Math.PI / 3) * 0.75, Math.sin(a + Math.PI / 3) * 0.75); } cut(arm, 0, 0, 0.3); const plate = mesh(slab(arm, 0.16), metal(C.green, { roughness: 0.4 }), carrier, 0, 0, -0.42); mesh(new T.CylinderGeometry(0.3, 0.3, 0.9, 32), metal(), carrier, 0, 0, -0.9).rotation.x = Math.PI / 2; void plate;
  mesh(new T.SphereGeometry(0.06, 12, 8), mat(C.white), sun, 0.66, 0, 0.21); mesh(new T.SphereGeometry(0.08, 12, 8), mat(C.white), ring, 2.62, 0, 0.21);
  const tag = (o: T.Object3D, x: number, y: number, z: number) => { const e = new T.Object3D(); e.position.set(x, y, z); o.add(e); return e; }; const lab = () => get<boolean>("labels");
  st.label("Sun, 18 teeth", tag(sun, 0, 0, 1.5), lab); st.label("Planet, 15 teeth", tag(planets[1], 0, 0, 0.45), lab); st.label("Ring, 48 teeth", tag(g, 0, 2.55, 0.35), lab); st.label("Carrier", tag(g, 0, 0, -1.5), lab);
  let ts = 0, tc = 0, tr = 0, ws = 0, wc = 0, wr = 0;
  const solve = (w: number = get("speed")) => { const h = get<string>("held"); if (h === "ring") [ws, wr, wc] = [w, 0, (w * S) / (S + R)]; else if (h === "carrier") [ws, wc, wr] = [w, 0, (-w * S) / R]; else [ws, wr, wc] = [0, w, (w * R) / (S + R)]; };
  return {
    frame(dt) { solve(); const k = (TAU / 60) * dt; ts += ws * k; tc += wc * k; tr += wr * k; const e = get("apart"); sun.rotation.z = ts; sun.position.z = e * 1.6; ring.rotation.z = tr; ring.position.z = -e * 0.2; carrier.rotation.z = tc; carrier.position.z = -e * 1.7;
      planets.forEach((o, i) => { const f = tc + (i / 3) * TAU; o.position.set(dist * Math.cos(f), dist * Math.sin(f), e * 0.75); o.rotation.z = f + Math.PI + (S * (f - ts) - Math.PI) / P; }); },
    read() { solve(1); const h = get<string>("held"), [i, o] = h === "ring" ? [ws, wc] : h === "carrier" ? [ws, wr] : [wr, wc]; solve(); return [["Sun", fix(ws, 1) + " rpm"], ["Carrier", fix(wc, 1) + " rpm"], ["Ring", fix(wr, 1) + " rpm"], ["Ratio, in to out", fix(i / o, 2) + " to 1"], ["Turning force at output", "× " + fix(Math.abs(i / o), 2)]]; },
  };
}
