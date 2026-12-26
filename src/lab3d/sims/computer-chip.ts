import * as T from "three"; import { Stage, C, mat, metal, mesh, box, empty, fix, V } from "../stage"; import type { Get, Sim } from "../types";
// Cross-sections of silicon transistors. Currents come from the square-law MOSFET model with a small leakage below
// threshold; each gate's output voltage is found by balancing the currents of its transistors (bisection).
const VDD = 1, VTH = 0.35, KN = 0.4e-3, KP = 0.4e-3, LAM = 0.1, RL = 5000, VT = 0.0259;
const ids = (vgs: number, vds: number, k: number) => { if (vds <= 0) return 0; const ov = vgs - VTH, sub = 2e-7 * Math.exp(Math.min(0, ov) / (1.5 * VT)) * (1 - Math.exp(-vds / VT)); if (ov <= 0) return sub; return (vds < ov ? k * (ov * vds - vds * vds / 2) : 0.5 * k * ov * ov) * (1 + LAM * vds) + sub; };
const bis = (f: (x: number) => number, lo = 0, hi = VDD) => { for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; } return (lo + hi) / 2; };
type Strip = { x: number[]; gx: number[]; y: number; s: number; p: boolean; dir: number[] };
type Car = { st: number; chan: number; u: number; v: number; ph: number };
export default function (st: Stage, get: Get): Sim {
  const g = st.root; st.floor(-1.25, 10); const world = new T.Group(); g.add(world); const carriers = new T.InstancedMesh(new T.SphereGeometry(0.045, 8, 6), new T.MeshBasicMaterial({ color: 0xffffff }), 400); carriers.frustumCulled = false; g.add(carriers);
  const nodeM: Record<string, T.MeshStandardMaterial> = {}; for (const k of ["vdd", "gnd", "a", "b", "out", "x"]) nodeM[k] = mat(0x888888, { roughness: 0.35, metalness: 0.6, emissive: 0x000000 });
  const vcol = (v: number, c: T.Color) => c.setRGB(0.25 + 0.7 * v, 0.35 + 0.1 * (1 - Math.abs(v - 0.5) * 2), 0.95 - 0.7 * v);
  let strips: Strip[] = [], cars: Car[] = [], lamp: T.MeshStandardMaterial | null = null, ov: number[][] = [], cur = 0, nodes: Record<string, number> = {};
  const wire = (pts: [number, number, number][], node: string) => { const cp = new T.CurvePath<T.Vector3>(); for (let i = 1; i < pts.length; i++) cp.add(new T.LineCurve3(V(...pts[i - 1]), V(...pts[i]))); mesh(new T.TubeGeometry(cp as unknown as T.Curve<T.Vector3>, pts.length * 8, 0.04, 8), nodeM[node], world); for (const p of pts.slice(1, -1)) mesh(new T.SphereGeometry(0.04, 10, 8), nodeM[node], world, ...p); };
  const term = (x: number, y: number, z: number, node: string, text: string) => { const o = mesh(new T.CylinderGeometry(0.16, 0.16, 0.1, 24), nodeM[node], world, x, y, z); o.rotation.z = Math.PI / 2; const l = new T.Object3D(); l.position.set(x - 0.2, y, z); world.add(l); st.label(text, l, () => get<boolean>("labels")); };
  const tag = (x: number, y: number, z: number, text: string) => { const l = new T.Object3D(); l.position.set(x, y, z); world.add(l); st.label(text, l, () => get<boolean>("labels")); };
  // A strip of silicon with n gates: n+1 doped regions, a thin glass (oxide) layer and a gate over each channel.
  const strip = (n: number, cx: number, cy: number, s: number, p: boolean, dir: number[]) => {
    const W = (n + 1) * 0.8 + n * 0.7 + 0.6, gr = new T.Group(); gr.position.set(cx, cy, 0); gr.scale.setScalar(s); world.add(gr);
    mesh(box(W, 0.9, 1.0, 0.03), mat(p ? 0x9fb4de : 0xd9a8a0, { roughness: 0.7 }), gr, 0, -0.45, 0);
    const xs: number[] = [], gx: number[] = []; let x = -W / 2 + 0.3 + 0.4; for (let i = 0; i <= n; i++) { xs.push(x); mesh(box(0.8, 0.34, 1.0, 0.02), mat(p ? 0xe8867a : 0x5f86e6, { roughness: 0.55 }), gr, x, -0.165, 0.004); mesh(new T.CylinderGeometry(0.09, 0.09, 0.72, 16), metal(0xb9c0cc), gr, x, 0.36, 0); mesh(new T.BoxGeometry(0.3, 0.06, 0.9), metal(0xb9c0cc), gr, x, 0.75, 0); if (i < n) { gx.push(x + 0.75); mesh(new T.BoxGeometry(0.7, 0.06, 1.0), mat(0xeef4ff, { transparent: true, opacity: 0.6, roughness: 0.1 }), gr, x + 0.75, 0.03, 0); mesh(box(0.66, 0.3, 0.96, 0.02), mat(0xb77b4b, { roughness: 0.45, metalness: 0.3 }), gr, x + 0.75, 0.21, 0); } x += 1.5; }
    const sp: Strip = { x: xs.map((v) => cx + v * s), gx: gx.map((v) => cx + v * s), y: cy, s, p, dir }; strips.push(sp); const si = strips.length - 1;
    for (let r = 0; r <= n; r++) for (let k = 0; k < 14; k++) cars.push({ st: si, chan: -1 - r, u: Math.random(), v: Math.random(), ph: Math.random() * 6.3 });
    for (let c = 0; c < n; c++) for (let k = 0; k < 14; k++) cars.push({ st: si, chan: c, u: Math.random(), v: k, ph: Math.random() * 6.3 });
    return sp;
  };
  const lampAt = (x: number, y: number, z: number) => { lamp = mat(0xfff1b0, { emissive: 0xffd34d, emissiveIntensity: 0, roughness: 0.2, transparent: true, opacity: 0.9 }); mesh(new T.SphereGeometry(0.22, 24, 16), lamp, world, x, y, z); mesh(new T.CylinderGeometry(0.13, 0.15, 0.18, 20), metal(0x9aa3b5), world, x, y - 0.24, z); };
  const build = () => {
    empty(world); st.clearLabels(); strips = []; cars = []; lamp = null; const view = get<string>("view");
    if (view === "mosfet") {
      st.view(0.8, 1.6, 7.6, 0, 0.7, 0, 3, 16); const s = strip(1, 0, 0, 1.5, false, [1]); const [xs, xd] = s.x, top = 0.75 * 1.5, gt = 0.36 * 1.5;
      wire([[xs, top, 0], [xs, 2.0, 0]], "gnd"); term(xs, 2.05, 0, "gnd", "Source: 0 V"); wire([[0, gt, 0.3], [0, 2.6, 0.3]], "a"); term(0, 2.65, 0.3, "a", "Gate: input A");
      wire([[xd, top, 0], [xd, 1.75, 0]], "out"); lampAt(xd, 2.0, 0); wire([[xd, 2.22, 0], [xd, 3.0, 0]], "vdd"); term(xd, 3.05, 0, "vdd", "Supply: +1 V");
      tag(xs, -0.75, 0.8, "Source (n-type)"); tag(xd, -0.75, 0.8, "Drain (n-type)"); tag(0, -1.05, 0.8, "p-type silicon"); tag(0.55, gt + 0.1, 0.8, "Gate, on a thin layer of glass"); tag(xd + 0.2, 2.35, 0, "Lamp");
    } else {
      st.view(0.8, 2.2, 11.6, 0, 1.55, 0, 4, 22); const nand = view === "nand", n = nand ? 2 : 1;
      const N = strip(n, 0, 0, 1, false, nand ? [1, 1] : [1]), Pm = strip(n, 0, 2.6, 1, true, nand ? [-1, 1] : [1]), tN = 0.75, tP = 3.35, gN = 0.36, gP = 2.96, L = nand ? -1.5 : -0.75, Rr = nand ? 1.5 : 0.75;
      wire([[L, tN, 0], [L, 1.15, 0], [-2.8, 1.15, 0]], "gnd"); term(-2.85, 1.15, 0, "gnd", "0 V");
      wire([[L, tP, 0], [L, 3.85, 0], [-2.8, 3.85, 0]], "vdd"); term(-2.85, 3.85, 0, "vdd", "+1 V");
      if (nand) {
        wire([[-1.5, 3.85, 0], [1.5, 3.85, 0], [1.5, tP, 0]], "vdd"); wire([[0, tP, -0.3], [0, 3.6, -0.3], [2.6, 3.6, -0.3], [2.6, 1.15, -0.3], [1.5, 1.15, -0.3], [1.5, tN, -0.3]], "out"); wire([[0, tN, 0], [0, 1.05, 0]], "x");
        wire([[0.75, gN, 0.45], [0.75, 1.0, 0.45], [-3.3, 1.0, 0.45], [-3.3, 3.6, 0.45], [-0.75, 3.6, 0.45], [-0.75, gP, 0.45]], "a"); wire([[-3.3, 2.5, 0.45], [-3.9, 2.5, 0.45]], "a"); term(-3.95, 2.5, 0.45, "a", "Input A");
        wire([[-0.75, gN, 0.25], [-0.75, 1.3, 0.25], [-3.0, 1.3, 0.25], [-3.0, 3.42, 0.25], [0.75, 3.42, 0.25], [0.75, gP, 0.25]], "b"); wire([[-3.0, 1.75, 0.25], [-3.9, 1.75, 0.25]], "b"); term(-3.95, 1.75, 0.25, "b", "Input B");
        wire([[2.6, 2.3, -0.3], [3.4, 2.3, 0]], "out"); lampAt(3.6, 2.3, 0); tag(3.6, 2.7, 0, "Output"); tag(0, -1.05, 0.7, "Two n-type transistors in a row: both must be on"); tag(0, 1.65, 0.7, "Two p-type transistors side by side: either can be on");
      } else {
        wire([[Rr, tN, 0], [Rr, 1.15, 0], [1.9, 1.15, 0], [1.9, 3.85, 0], [Rr, 3.85, 0], [Rr, tP, 0]], "out"); wire([[1.9, 2.3, 0], [3.0, 2.3, 0]], "out"); lampAt(3.2, 2.3, 0); tag(3.2, 2.7, 0, "Output");
        wire([[0, gN, 0.4], [0, 1.0, 0.4], [-2.6, 1.0, 0.4], [-2.6, 3.6, 0.4], [0, 3.6, 0.4], [0, gP, 0.4]], "a"); wire([[-2.6, 2.3, 0.4], [-3.2, 2.3, 0.4]], "a"); term(-3.25, 2.3, 0.4, "a", "Input A");
        tag(0, -1.05, 0.7, "n-type transistor: electrons carry the current"); tag(0, 1.65, 0.7, "p-type transistor: holes carry the current");
      }
      void N; void Pm;
    }
    solve();
  };
  const solve = () => {
    const view = get<string>("view"), a = get("a"), b = get<boolean>("b") ? VDD : 0; let out = 0, x = 0;
    if (view === "mosfet") { out = bis((vd) => ids(a, vd, KN) - (VDD - vd) / RL); cur = (VDD - out) / RL; ov = [[a - VTH]]; }
    else if (view === "inverter") { out = bis((vo) => ids(a, vo, KN) - ids(VDD - a, VDD - vo, KP)); cur = ids(a, out, KN); ov = [[a - VTH], [VDD - a - VTH]]; }
    else { const nI = (vo: number) => { x = bis((vx) => ids(b, vx, KN) - ids(a - vx, vo - vx, KN), 0, vo); return ids(b, x, KN); }; out = bis((vo) => nI(vo) - ids(VDD - a, VDD - vo, KP) - ids(VDD - b, VDD - vo, KP)); cur = nI(out); ov = [[b - VTH, a - x - VTH], [VDD - a - VTH, VDD - b - VTH]]; }
    nodes = { vdd: VDD, gnd: 0, a, b, out, x }; for (const k in nodeM) { vcol(nodes[k] ?? 0, nodeM[k].color); nodeM[k].emissive.copy(nodeM[k].color).multiplyScalar(0.25); }
    if (lamp) lamp.emissiveIntensity = view === "mosfet" ? Math.min(2.5, (cur / 1.2e-4) * 2.5) : out * 2.2;
  };
  const logic = (v: number) => (v < 0.3 ? "0" : v > 0.7 ? "1" : "in between"), P = V(), Sc = V(1, 1, 1), M = new T.Matrix4(), Q = new T.Quaternion(), col = new T.Color(), EL = new T.Color(0x7cd8ff), HO = new T.Color(0xff7a5c);
  build(); let t = 0;
  return {
    frame(dt) {
      t += dt; carriers.visible = get<boolean>("carriers"); if (!carriers.visible) return; let k = 0;
      for (const c of cars) {
        const s = strips[c.st], sc = s.s, hole = s.p; let show = true;
        if (c.chan < 0) { const xr = s.x[-1 - c.chan]; c.ph += dt * 3; P.set(xr + ((c.u - 0.5) * 0.66 + Math.sin(c.ph) * 0.03) * sc, s.y + (-0.3 + c.v * 0.26 + Math.cos(c.ph * 1.3) * 0.02) * sc, 0.53 * sc); }
        else { const o = ov[s.p ? 1 : 0]?.[c.chan] ?? 0, n = Math.round(14 * Math.max(0, Math.min(1, o / 0.55))); show = c.v < n; c.u = (((c.u + dt * Math.min(2.5, cur / 4e-5) * 0.35 * s.dir[c.chan]) % 1) + 1) % 1; P.set(s.gx[c.chan] + (c.u - 0.5) * 0.68 * sc, s.y - 0.035 * sc, 0.53 * sc); }
        Sc.setScalar(show ? sc * 0.9 : 0.0001); M.compose(P, Q, Sc); carriers.setMatrixAt(k, M); carriers.setColorAt(k, col.copy(hole ? HO : EL)); k++; if (k >= 400) break;
      }
      carriers.count = k; carriers.instanceMatrix.needsUpdate = true; if (carriers.instanceColor) carriers.instanceColor.needsUpdate = true;
    },
    read() {
      const view = get<string>("view"), a = nodes.a, o = nodes.out, uA = `${fix(cur * 1e6, cur * 1e6 < 0.1 ? 4 : 1)} µA`;
      if (view === "mosfet") return [["Gate voltage", `${fix(a, 2)} V (switches on above ${VTH} V)`], ["Channel", a > VTH ? "Formed: electrons gather under the gate" : "None: no path for current"], ["Current through the lamp", uA]];
      if (view === "inverter") return [["Input A", `${fix(a, 2)} V (logic ${logic(a)})`], ["Output", `${fix(o, 2)} V (logic ${logic(o)})`], ["Current from the supply", uA + (cur > 2e-6 ? ", only while it switches" : "")]];
      return [["Inputs A and B", `${fix(a, 2)} V and ${fix(nodes.b, 0)} V (logic ${logic(a)} and ${logic(nodes.b)})`], ["Output", `${fix(o, 2)} V (logic ${logic(o)})`], ["NAND rule", "Output is 0 only when A and B are both 1"], ["Current from the supply", uA]];
    },
    change(id) { if (id === "view") build(); else if (id === "a" || id === "b") solve(); },
  };
}
