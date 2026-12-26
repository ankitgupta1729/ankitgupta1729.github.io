import * as T from "three"; import { Stage, C, mat, metal, mesh, box, empty, fix, V } from "../stage"; import type { Get, Sim } from "../types";
// Power from a station to homes over a three-phase line. Heat lost in the wires is 3 I² R, with I = P / (√3 V cos φ).
// The power sent must cover what the homes use plus that loss, so we solve k P² − P + P_homes = 0 for it.
const PF = 0.95, R_KM = 0.06, GEN_KV = 25;
const VOLTS: Record<string, [number, number]> = { "11": [11, 0.42], "33": [33, 0.52], "132": [132, 0.74], "275": [275, 0.9], "400": [400, 1], "765": [765, 1.22] };
const UP = V(0, 1, 0), DIR = V(), MM = new T.Matrix4(), QQ = new T.Quaternion();
/** Many thin bars in one draw call. */
function bars(list: [T.Vector3, T.Vector3, number][], m: T.Material) { const im = new T.InstancedMesh(new T.CylinderGeometry(1, 1, 1, 6), m, Math.max(1, list.length)); list.forEach(([a, b, r], i) => { DIR.subVectors(b, a); const l = DIR.length(); QQ.setFromUnitVectors(UP, DIR.normalize()); MM.compose(a.clone().lerp(b, 0.5), QQ, V(r, l, r)); im.setMatrixAt(i, MM); }); im.count = list.length; im.castShadow = true; return im; }
export default function (st: Stage, get: Get): Sim {
  st.view(0.4, 3.4, 16.5, 0.4, 1.0, 0, 4, 30); const g = st.root; st.floor(-0.02, 12);
  const lab = (t: string, x: number, y: number, z = 0) => { const o = new T.Object3D(); o.position.set(x, y, z); g.add(o); st.label(t, o, () => get<boolean>("labels")); return o; };
  mesh(box(16.5, 0.12, 3.6, 0.04), mat(0x4f7a4a, { roughness: 1 }), g, 0.2, -0.06, 0);
  // Power station: turbine hall, boiler house and chimney.
  const ps = new T.Group(); ps.position.set(-6.6, 0, -0.3); g.add(ps); mesh(box(1.5, 0.9, 1.4, 0.04), mat(0xb9bcc6, { roughness: 0.7 }), ps, 0, 0.45, 0); mesh(box(0.8, 1.4, 1.0, 0.04), mat(0x8e93a3, { roughness: 0.7 }), ps, -0.35, 0.7, -0.1); mesh(new T.CylinderGeometry(0.13, 0.18, 2.6, 24), mat(0xd7d2c8, { roughness: 0.8 }), ps, 0.45, 1.3, -0.35);
  for (let i = 0; i < 4; i++) mesh(new T.BoxGeometry(0.22, 0.12, 0.02), mat(0xffd27a, { emissive: 0xffb347, emissiveIntensity: 0.6 }), ps, -0.5 + i * 0.32, 0.6, 0.71);
  // A transformer: tank, cooling fins and three tall insulated bushings.
  const xf = (x: number, s: number, col: number) => { const t = new T.Group(); t.position.set(x, 0, 0); g.add(t); mesh(box(0.7 * s, 0.55 * s, 0.5 * s, 0.04), mat(col, { roughness: 0.55 }), t, 0, 0.3 * s, 0); for (let i = -3; i <= 3; i++) mesh(new T.BoxGeometry(0.025, 0.42 * s, 0.16 * s), mat(col), t, i * 0.09 * s, 0.3 * s, 0.33 * s); const disc = mat(0xa45a3a, { roughness: 0.35 }); for (let k = -1; k <= 1; k++) for (let j = 0; j < 5; j++) mesh(new T.CylinderGeometry(0.045 * s, 0.045 * s, 0.025, 14), disc, t, k * 0.2 * s, 0.6 * s + j * 0.05 * s, 0); return t; };
  xf(-5.2, 1.1, 0x6f7f62); xf(4.9, 0.9, 0x6f7f62);
  // Substation fence and the homes.
  const fence = mat(0x9aa3b5, { roughness: 0.6 }); g.add(bars([[V(4.2, 0.25, 0.6), V(5.6, 0.25, 0.6), 0.008], [V(4.2, 0.25, -0.6), V(5.6, 0.25, -0.6), 0.008], [V(4.2, 0.25, -0.6), V(4.2, 0.25, 0.6), 0.008], [V(5.6, 0.25, -0.6), V(5.6, 0.25, 0.6), 0.008]], fence));
  const win: T.MeshStandardMaterial = mat(0xffd27a, { emissive: 0xffc14d, emissiveIntensity: 1 }); const homes = new T.Group(); g.add(homes);
  const roofG = new T.ConeGeometry(0.36, 0.26, 4); roofG.rotateY(Math.PI / 4); [[6.3, 0.8], [7.1, 0.9], [6.5, -0.2], [7.3, -0.1], [6.7, -1.1], [7.5, 1.6]].forEach(([x, z], i) => { const h = new T.Group(); h.position.set(x, 0, z); h.rotation.y = (i % 3) * 0.25 - 0.2; homes.add(h); mesh(box(0.46, 0.36, 0.46, 0.02), mat([0xe9ddc8, 0xd7c2a8, 0xc8d1dc][i % 3], { roughness: 0.8 }), h, 0, 0.18, 0); mesh(roofG, mat(0xa4523a, { roughness: 0.7 }), h, 0, 0.49, 0).scale.set(1, 1, 1); mesh(new T.BoxGeometry(0.12, 0.1, 0.01), win, h, -0.1, 0.2, 0.235); mesh(new T.BoxGeometry(0.12, 0.1, 0.01), win, h, 0.1, 0.2, 0.235); });
  // Short low-voltage poles from the substation to the homes.
  const lv: [T.Vector3, T.Vector3, number][] = [[V(5.8, 0, 0.3), V(5.8, 0.8, 0.3), 0.025], [V(5.65, 0.75, 0.3), V(5.95, 0.75, 0.3), 0.012]]; g.add(bars(lv, mat(0x7a5a3a)));
  const lines = new T.Group(); g.add(lines); const wireM = mat(0x2a2d38, { roughness: 0.4, metalness: 0.7, emissive: 0xff4a1f, emissiveIntensity: 0 });
  const NP = 90, pulses = new T.InstancedMesh(new T.SphereGeometry(0.035, 10, 8), new T.MeshBasicMaterial({ color: 0xfff1a8 }), NP); pulses.frustumCulled = false; g.add(pulses);
  let paths: T.CurvePath<T.Vector3>[] = [], ps_ = Array.from({ length: NP }, (_, i) => ({ s: Math.random(), w: i % 3 }));
  const TOW = [-3.6, -1.2, 1.2, 3.6], pyl = lab("Pylons carry the line", 0, 3.2);
  const build = () => {
    empty(lines); const [kv, hs] = VOLTS[get<string>("volts")], H = 2.7 * hs, arm = 0.55 * hs + 0.15, ins = 0.08 + 0.32 * (kv / 765), list: [T.Vector3, T.Vector3, number][] = [], discs: T.Vector3[] = [];
    const tips: T.Vector3[][] = [[], [], []];
    for (const x of TOW) {
      const w = 0.32 * hs + 0.1, leg = (sx: number, sz: number, y: number) => V(x + sx * (w - (w - 0.07) * (y / H)), y, sz * (w - (w - 0.07) * (y / H)));
      const n = 7; for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) for (let i = 0; i < n; i++) list.push([leg(sx, sz, (i / n) * H), leg(sx, sz, ((i + 1) / n) * H), 0.018]);
      for (let i = 0; i < n; i++) { const y0 = (i / n) * H, y1 = ((i + 1) / n) * H; for (const [a, b] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]] as [number, number][][]) { list.push([leg(a[0], a[1], y0), leg(b[0], b[1], y1), 0.008]); list.push([leg(b[0], b[1], y0), leg(a[0], a[1], y1), 0.008]); } }
      // Cross-arms: two phases on the lower arm, one on the upper; insulator strings hang from the tips.
      const ya = H * 0.78, yb = H * 0.95; for (const [y, l] of [[ya, arm], [yb, arm * 0.7]]) { list.push([V(x, y, -l), V(x, y, l), 0.022]); list.push([V(x, y + 0.12, 0), V(x, y, -l), 0.01]); list.push([V(x, y + 0.12, 0), V(x, y, l), 0.01]); }
      const tp = [V(x, ya - ins, -arm), V(x, ya - ins, arm), V(x, yb - ins, arm * 0.7)]; tp.forEach((p, k) => { tips[k].push(p); for (let j = 0; j < Math.max(2, Math.round(ins / 0.045)); j++) discs.push(V(x, ya + (k === 2 ? yb - ya : 0) - 0.03 - j * 0.045, p.z)); });
    }
    lines.add(bars(list, metal(0x9aa3b5, { roughness: 0.45 })));
    const di = new T.InstancedMesh(new T.CylinderGeometry(0.04, 0.04, 0.018, 12), mat(0xc8d8e8, { roughness: 0.2, metalness: 0.1 }), discs.length); discs.forEach((p, i) => { MM.makeTranslation(p.x, p.y, p.z); di.setMatrixAt(i, MM); }); lines.add(di);
    // The wires sag between towers, and run down to the transformers at each end.
    paths = tips.map((tp, k) => { const cp = new T.CurvePath<T.Vector3>(), start = V(-5.2 + (k - 1) * 0.22, 0.95, 0), end = V(4.9 + (k - 1) * 0.18, 0.8, 0); const pts = [start, ...tp, end]; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], sag = i === 1 || i === pts.length - 1 ? 0.05 : 0.22 * hs, mid: T.Vector3[] = []; for (let j = 0; j <= 10; j++) { const t = j / 10; mid.push(a.clone().lerp(b, t).add(V(0, -sag * 4 * t * (1 - t), 0))); } cp.add(new T.CatmullRomCurve3(mid)); } mesh(new T.TubeGeometry(cp as unknown as T.Curve<T.Vector3>, 160, 0.014, 5), wireM, lines).castShadow = false; return cp; });
    pyl.position.set(0, H + 0.5, 0);
  };
  let r = { I: 0, loss: 0, sent: 0, ok: true, kv: 400 };
  const solve = () => { const kv = VOLTS[get<string>("volts")][0], Pd = get("mw") * 1e6, Rt = R_KM * get("km"), V_ = kv * 1e3, k = Rt / (V_ * V_ * PF * PF), d = 1 - 4 * k * Pd; if (d < 0) { r = { I: 0, loss: 0, sent: 0, ok: false, kv }; } else { const Ps = (1 - Math.sqrt(d)) / (2 * k), I = Ps / (Math.sqrt(3) * V_ * PF); r = { I, loss: Ps - Pd, sent: Ps, ok: true, kv }; } const heat = r.ok ? Math.min(1, Math.max(0, (r.I - 700) / 2300)) : 1; wireM.emissiveIntensity = heat * 1.6; wireM.color.setHSL(0.03, 0.2 + 0.6 * heat, 0.17 + 0.25 * heat); win.emissiveIntensity = r.ok ? 1 : 0.02; };
  lab("Power station", -6.6, 2.8, -0.3); lab("Step-up transformer", -5.2, 1.25); lab("Step-down substation", 4.9, 1.1); lab("Homes", 6.9, 0.9, 0.3);
  build(); solve(); const P = V(), M = new T.Matrix4(), Qi = new T.Quaternion(), S = V(1, 1, 1);
  return {
    frame(dt) {
      pulses.visible = get<boolean>("flow") && r.ok && paths.length > 0; if (!pulses.visible) return;
      const sp = dt * 0.12; ps_.forEach((p, i) => { p.s = (p.s + sp) % 1; paths[p.w].getPointAt(p.s, P); M.compose(P, Qi, S); pulses.setMatrixAt(i, M); }); pulses.instanceMatrix.needsUpdate = true;
    },
    read() {
      const up = `${GEN_KV} kV to ${r.kv} kV`; if (!r.ok) return [["Step-up", up], ["Power arriving", "None: at this voltage the wires would waste more than they carry"]];
      return [["Step-up", r.kv > GEN_KV ? `${up} (×${fix(r.kv / GEN_KV, 1)} volts, ÷${fix(r.kv / GEN_KV, 1)} current)` : up], ["Current in each wire", `${fix(r.I, 0)} A${r.I > 2000 ? ", far too much for one wire" : ""}`], ["Lost as heat in the wires", `${fix(r.loss / 1e6, 1)} MW (${fix((r.loss / r.sent) * 100, 1)}% of what is sent)`], ["Power station must send", `${fix(r.sent / 1e6, 1)} MW`]];
    },
    change(id) { if (id === "volts") { build(); solve(); } else if (id === "mw" || id === "km") solve(); },
  };
}
