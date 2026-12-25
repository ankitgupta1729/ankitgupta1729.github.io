import * as T from "three"; import { Stage, C, mat, metal, mesh, fix, V, TAU } from "../stage"; import type { Get, Sim } from "../types";
// Pendulums whose lengths are chosen so that in one cycle the longest swings N times, the next N+1, and so on.
const G = 9.81;
export default function (st: Stage, get: Get): Sim {
  // drawn at true size, in metres: the strings are 25–35 cm long, as on a real lecture-room model
  st.view(1.25, 0.72, 1.15, 0, 0.55, 0, 0.5, 5); st.floor(0, 2); const g = st.root;
  mesh(new T.BoxGeometry(0.04, 0.04, 1.36), mat(C.dark), g, 0, 0.92, 0); for (const z of [-0.66, 0.66]) for (const x of [-1, 1]) { const leg = mesh(new T.CylinderGeometry(0.012, 0.012, 0.95, 10), mat(C.dark), g, x * 0.115, 0.46, z); leg.rotation.z = x * 0.25; }
  let bobs: { s: T.Group; L: number; w: number }[] = [], t = 0, ang0 = 0;
  const build = () => { bobs.forEach((b) => { b.s.traverse((o) => (o as T.Mesh).geometry?.dispose()); g.remove(b.s); }); bobs = []; const n = get("count"), cyc = get("cycle"), first = get("first");
    for (let i = 0; i < n; i++) { const k = first + i, w = (TAU * k) / cyc, L = G / (w * w), s = new T.Group(); s.position.set(0, 0.9, -0.6 + (1.2 * i) / Math.max(1, n - 1)); g.add(s); const str = mesh(new T.CylinderGeometry(0.0018, 0.0018, L, 6), mat(C.white), s, 0, -L / 2, 0); str.castShadow = false; mesh(new T.SphereGeometry(Math.min(0.028, 0.5 / n), 24, 16), metal(new T.Color().setHSL(i / n, 0.7, 0.6).getHex()), s, 0, -L, 0); bobs.push({ s, L, w }); } };
  const start = () => { t = 0; ang0 = get("angle") * (Math.PI / 180); };
  build(); start();
  return {
    frame(dt) { t += dt; for (const b of bobs) b.s.rotation.z = ang0 * Math.cos(b.w * t); },
    read() { const cyc = get("cycle"), ph = (t % cyc) / cyc; return [["Time in the cycle", fix(t % cyc, 1) + " of " + cyc + " s"], ["Pattern", ph < 0.04 || ph > 0.96 ? "All together, a line" : Math.abs(ph - 0.5) < 0.03 ? "Two groups, swinging opposite" : Math.abs(ph - 1 / 3) < 0.02 || Math.abs(ph - 2 / 3) < 0.02 ? "Three groups" : Math.abs(ph - 0.25) < 0.02 || Math.abs(ph - 0.75) < 0.02 ? "Four groups" : "A travelling wave"], ["Longest string", fix(bobs[0]?.L ?? 0, 2) + " m"], ["Shortest string", fix(bobs[bobs.length - 1]?.L ?? 0, 2) + " m"]]; },
    change(id) { if (id === "angle") { ang0 = get("angle") * (Math.PI / 180); return; } build(); start(); }, press() { start(); },
  };
}
