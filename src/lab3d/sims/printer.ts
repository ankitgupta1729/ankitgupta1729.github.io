import * as T from "three"; import { Stage, C, mat, metal, mesh, box, fix, V, TAU } from "../stage"; import type { Get, Sim } from "../types";
// A desktop FDM printer: the bed moves front to back, the head moves left to right, and the gantry climbs one layer at a time.
// The part is 40 mm tall and drawn at 1 unit = 25 mm. Paths, times and filament are worked out from the real numbers.
const MM = 1 / 25, BED = 1.04, H = 40, W = 0.4, PLA = 1.24; // bed top height, part height (mm), line width (mm), g/cm³
type Pt = [number, number]; // mm, from the bed's centre
function outline(shape: string, z: number): Pt[][] {
  const ring = (r: (a: number) => number, n = 96): Pt[] => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * TAU; return [Math.cos(a) * r(a), Math.sin(a) * r(a)]; });
  if (shape === "vase") { const r = 11 + 4 * Math.sin((z / H) * Math.PI * 1.4) + 1.5 * (z / H); return [ring((a) => r * (1 + 0.06 * Math.cos(6 * a + z / 6)))]; }
  if (shape === "gear") { const teeth = 12; return [ring((a) => (((a * teeth) / TAU) % 1 < 0.5 ? 17 : 14.2), 240), ring(() => 5, 40).reverse()]; }
  const s = 14, sq: Pt[] = [[-s, -s], [s, -s], [s, s], [-s, s], [-s, -s]]; return [sq];
}
function infill(shape: string, z: number, pct: number, layer: number): Pt[][] {
  if (shape !== "box" || pct <= 0) return [];
  const s = 14 - W, gap = Math.max(W, (W / (pct / 100)) * 2), out: Pt[][] = [], flip = layer % 2;
  for (let c = -2 * s + gap / 2, k = 0; c < 2 * s; c += gap, k++) { // lines at 45°, crossing each layer
    const pts: Pt[] = []; for (const t of [-s, s]) { const x = t, y = flip ? c - x : x - c; if (Math.abs(y) <= s) pts.push([x, y]); } for (const t of [-s, s]) { const y = t, x = flip ? c - y : y + c; if (Math.abs(x) <= s) pts.push([x, y]); }
    if (pts.length >= 2) { pts.sort((a, b) => a[0] - b[0]); out.push(k % 2 ? [pts[0], pts[pts.length - 1]] : [pts[pts.length - 1], pts[0]]); }
  }
  return out;
}
const len = (p: Pt[]) => { let l = 0; for (let i = 1; i < p.length; i++) l += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return l; };

export default function (st: Stage, get: Get): Sim {
  st.view(3.4, 2.9, 4.6, 0, 1.25, 0, 2.2, 12); st.floor(0, 6); const g = st.root;
  // Frame, bed, gantry, head, spool
  const frame = mat(0x2b3152, { roughness: 0.6 }); mesh(box(3.2, 0.12, 2.6, 0.03), frame, g, 0, 0.06, 0);
  for (const x of [-1.55, 1.55]) mesh(box(0.1, 2.9, 0.1, 0.02), frame, g, x, 1.45, -0.2);
  mesh(box(3.2, 0.1, 0.1, 0.02), frame, g, 0, 2.95, -0.2);
  for (const x of [-0.6, 0.6]) mesh(new T.CylinderGeometry(0.025, 0.025, 2.4, 12), metal(), g, x, 0.36, 0).rotation.x = Math.PI / 2;
  const bed = new T.Group(); g.add(bed); mesh(box(2.1, 0.06, 2.1, 0.02), metal(0x8a93a8), bed, 0, 0.92, 0); const plate = mesh(box(2, 0.03, 2, 0.02), mat(0x232946, { roughness: 0.35, metalness: 0.3 }), bed, 0, 0.98 + 0.03, 0);
  plate.position.y = BED - 0.015; const heat = new T.MeshStandardMaterial({ color: 0xff6f52, transparent: true, opacity: 0.0, emissive: 0xff6f52, emissiveIntensity: 0.25 }); const glow = mesh(new T.PlaneGeometry(1.96, 1.96), heat, bed, 0, BED + 0.001, 0); glow.rotation.x = -Math.PI / 2; glow.castShadow = false;
  const gantry = new T.Group(); g.add(gantry); for (const x of [-1.5, 1.5]) mesh(box(0.22, 0.24, 0.2, 0.03), mat(C.dark), gantry, x, 0, -0.2); mesh(new T.CylinderGeometry(0.03, 0.03, 3, 12), metal(), gantry, 0, 0.06, -0.2).rotation.z = Math.PI / 2; mesh(new T.CylinderGeometry(0.03, 0.03, 3, 12), metal(), gantry, 0, -0.06, -0.2).rotation.z = Math.PI / 2;
  const head = new T.Group(); gantry.add(head); mesh(box(0.34, 0.34, 0.3, 0.04), mat(C.coral), head, 0, 0.12, -0.08); const fan = mesh(new T.CylinderGeometry(0.11, 0.11, 0.04, 24), mat(0x1b1f3a), head, 0, 0.12, 0.09); fan.rotation.x = Math.PI / 2;
  mesh(new T.CylinderGeometry(0.07, 0.07, 0.12, 16), metal(C.gold), head, 0, -0.1, 0); const tip = mesh(new T.ConeGeometry(0.05, 0.1, 16), metal(C.gold), head, 0, -0.21, 0); tip.rotation.x = Math.PI;
  const spool = mesh(new T.CylinderGeometry(0.42, 0.42, 0.28, 40), mat(C.sky, { roughness: 0.5 }), g, 1.95, 2.6, -0.2); spool.rotation.z = Math.PI / 2; mesh(new T.CylinderGeometry(0.46, 0.46, 0.03, 40), mat(0x1b1f3a), spool, 0, 0.15, 0); mesh(new T.CylinderGeometry(0.46, 0.46, 0.03, 40), mat(0x1b1f3a), spool, 0, -0.15, 0);
  st.label("Print head (nozzle at 210 °C)", head); st.label("Heated bed (60 °C)", plate, () => get<boolean>("names")); st.label("Filament spool", spool, () => get<boolean>("names"));
  // The part, layer by layer
  const part = new T.Group(); bed.add(part); const plastic = () => mat(get<string>("colour") === "white" ? 0xf1f1f4 : get<string>("colour") === "blue" ? 0x4d6bff : 0xff7a59, { roughness: 0.55 });
  let pmat = plastic(), pathM = new T.LineBasicMaterial({ color: 0x7cc7ff, transparent: true, opacity: 0.8 });
  const live = new T.Line(new T.BufferGeometry(), new T.LineBasicMaterial({ color: 0xffffff })); live.frustumCulled = false; bed.add(live); const liveA = new Float32Array(3 * 4000); live.geometry.setAttribute("position", new T.BufferAttribute(liveA, 3));
  let layers = 0, n = 0, path: Pt[] = [], moves: boolean[] = [], at = 0, along = 0, done = false, time = 0, mmDone = 0, lineMM = 0, layerMM: number[] = [], shown = 0;
  const lh = () => get("layer"), total = () => Math.round(H / lh());
  const plan = (k: number) => { const z = (k + 0.5) * lh(), segs = [...outline(get<string>("shape"), z), ...infill(get<string>("shape"), z, get("infill"), k)]; const p: Pt[] = [], m: boolean[] = []; segs.forEach((s) => s.forEach((q, i) => { p.push(q); m.push(i === 0); })); return { p, m }; };
  const whole = () => { layerMM = []; let s = 0; for (let k = 0; k < total(); k++) { const { p, m } = plan(k); let l = 0; for (let i = 1; i < p.length; i++) if (!m[i]) l += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); layerMM.push(l); s += l; } lineMM = s; };
  const wall = (k: number) => { // a finished layer becomes a thin solid, drawn from its outline (and its infill, for the box)
    const z = k * lh(), lg = new T.Group(); const shapes = outline(get<string>("shape"), z + lh() / 2), sh = new T.Shape(shapes[0].map(([x, y]) => new T.Vector2(x * MM, -y * MM)));
    if (get<string>("shape") === "gear") sh.holes.push(new T.Path(shapes[1].map(([x, y]) => new T.Vector2(x * MM, -y * MM))));
    const inner = new T.Path(shapes[0].map(([x, y]) => { const r = Math.hypot(x, y) || 1; const k2 = (r - W * (get<string>("shape") === "vase" ? 2 : 3)) / r; return new T.Vector2(x * k2 * MM, -y * k2 * MM); }));
    if (get<string>("shape") !== "gear" && !(get<string>("shape") === "box" && (k < 3 || k >= total() - 3))) sh.holes.push(inner); // the box gets solid floor and lid layers, the vase stays hollow
    const geo = new T.ExtrudeGeometry(sh, { depth: lh() * MM * 0.96, bevelEnabled: false, curveSegments: 1 }); geo.rotateX(-Math.PI / 2); const m = mesh(geo, pmat, lg, 0, BED + z * MM, 0); m.castShadow = k % 4 === 0;
    if (get<string>("shape") === "box" && k >= 3 && k < total() - 3) infill("box", z, get("infill"), k).forEach(([a, b]) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); const r = mesh(new T.BoxGeometry(d * MM, lh() * MM * 0.96, W * MM * 1.3), pmat, lg, ((a[0] + b[0]) / 2) * MM, BED + (z + lh() / 2) * MM, ((a[1] + b[1]) / 2) * MM); r.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); r.castShadow = false; });
    part.add(lg);
  };
  const begin = () => { part.traverse((o) => (o as T.Mesh).geometry?.dispose()); part.clear(); pmat.dispose(); pmat = plastic(); layers = 0; done = false; time = 0; mmDone = 0; shown = 0; whole(); next(); };
  const next = () => { const q = plan(layers); path = q.p; moves = q.m; at = 0; along = 0; n = 0; live.geometry.setDrawRange(0, 0); };
  const place = (x: number, y: number) => { head.position.x = x * MM; bed.position.z = -y * MM; gantry.position.y = BED + (layers + 1) * lh() * MM + 0.26; };
  begin();
  return {
    frame(dt) {
      heat.opacity = 0.08 + 0.04 * Math.sin(performance.now() / 600); spool.rotation.x += dt * (done ? 0 : 0.4);
      if (done || !dt) { if (path.length) place(path[Math.min(at, path.length - 1)][0], path[Math.min(at, path.length - 1)][1]); return; }
      const speed = get("speed"), lapse = get("lapse"); let budget = speed * lapse * dt; // mm the nozzle covers this frame, sped up
      while (budget > 0 && !done) {
        if (at >= path.length - 1) { wall(layers); layers++; if (layers >= total()) { done = true; live.geometry.setDrawRange(0, 0); break; } next(); continue; }
        const a = path[at], b = path[at + 1], seg = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6, travel = moves[at + 1], v = travel ? 3 : 1, step = Math.min(budget * v, seg - along);
        along += step; budget -= step / v; time += step / (speed * v); if (!travel) mmDone += step;
        if (along >= seg - 1e-9) { at++; along = 0; if (!travel && n < 3999) { liveA.set([b[0] * MM, BED + (layers + 0.5) * lh() * MM, b[1] * MM], n * 3); n++; } }
      }
      if (!done) { const a = path[at], b = path[Math.min(at + 1, path.length - 1)], seg = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, k = along / seg; const x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k; place(x, y); if (n && n < 3999 && !moves[at + 1]) { liveA.set([x * MM, BED + (layers + 0.5) * lh() * MM, y * MM], n * 3); live.geometry.setDrawRange(0, n + 1); } else live.geometry.setDrawRange(0, n); live.geometry.attributes.position.needsUpdate = true; if (n === 0 && path.length) { liveA.set([path[0][0] * MM, BED + (layers + 0.5) * lh() * MM, path[0][1] * MM], 0); n = 1; } }
      live.visible = get<boolean>("path"); live.position.set(0, 0, 0); live.rotation.set(0, 0, 0);
      if (shown !== layers) shown = layers;
    },
    read() {
      const vol = lineMM * W * lh() / 1000, grams = vol * PLA, metres = (vol * 1000) / (Math.PI * 0.875 ** 2) / 1000, secs = lineMM / get("speed") * 1.25;
      const hm = (s: number) => (s >= 3600 ? Math.floor(s / 3600) + " h " : "") + Math.round((s % 3600) / 60) + " min";
      return [["Layer", done ? "Finished, " + total() + " layers" : layers + 1 + " of " + total()], ["Printed so far", fix((100 * mmDone) / Math.max(1, lineMM), 0) + "%"], ["Whole print takes about", hm(secs)], ["Filament", fix(metres, 1) + " m, " + fix(grams, 0) + " g of PLA"]];
    },
    change(id) { if (["shape", "layer", "infill", "colour"].includes(id)) begin(); },
    press() { begin(); },
    dispose() { live.geometry.dispose(); pathM.dispose(); },
  };
}
