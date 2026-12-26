import * as T from "three"; import { Stage, C, mat, metal, mesh, box, fix, V, TAU } from "../stage"; import type { Get, Sim } from "../types";
// Two shear buildings on the same shaking ground. Each floor is a mass, each storey a spring and damper, and the
// equations M x'' + C x' + K x = −M a_g are stepped forward every half millisecond. The sway is drawn 10 times larger.
const S = 1 / 8, H = 3.5, FLOOR = 400e3, SHOW = 10, g = 9.81;
type Node = { m: number; x: number; v: number }; type Link = { i: number; j: number; k: number; c: number };
type Bld = { nodes: Node[]; links: Link[]; base: number; floors: number[]; tmd: number; pk: number; drift: number; g: T.Group; slabs: T.Mesh[]; cols: T.InstancedMesh; glass: T.InstancedMesh; mass?: T.Mesh; bear?: T.InstancedMesh; f?: Float64Array };
export default function (st: Stage, get: Get): Sim {
  st.view(1.2, 3.4, 13, 0, 2.2, 0, 4, 34); const root = st.root; st.floor(-0.3, 12);
  const plate = mesh(box(9.5, 0.3, 4.4, 0.05), mat(0x6b5a48, { roughness: 0.95 }), root, 0, -0.15, 0); const stripes = new T.Group(); plate.add(stripes); for (let i = -4; i <= 4; i++) mesh(new T.BoxGeometry(0.06, 0.012, 4.2), mat(0x8a7560, { roughness: 1 }), stripes, i, 0.15, 0);
  const gl = new T.Object3D(); gl.position.set(-4.2, 0.1, 2.2); plate.add(gl); st.label("Shaking ground", gl, () => get<boolean>("labels"));
  let A: Bld, B: Bld, w1 = 1, t = 0, xg = 0, vg = 0, ag = 0, quake: [number, number, number][] = [], qnorm = 1, peakG = 0;
  const unitBox = new T.BoxGeometry(1, 1, 1); unitBox.translate(0, 0.5, 0);
  const make = (ox: number, kind: string): Bld => {
    const n = get("storeys"), mu = 0.05, nodes: Node[] = [], links: Link[] = [], th = Math.PI / (2 * n + 1);
    // Storey stiffness chosen so the building sways naturally once every 0.1 × storeys seconds, a common rule of thumb.
    w1 = TAU / (0.1 * n); const k = FLOOR * (w1 / (2 * Math.sin(th / 2))) ** 2, beta = (2 * 0.02) / w1; const iso = kind === "isolation" || kind === "both", tmd = kind === "damper" || kind === "both";
    let below = -1, base = -1; if (iso) { const M = FLOOR * (n + 1), kb = M * (TAU / 2.5) ** 2; nodes.push({ m: FLOOR, x: 0, v: 0 }); base = 0; links.push({ i: 0, j: -1, k: kb, c: 2 * 0.15 * Math.sqrt(kb * M) }); below = 0; }
    const floors: number[] = []; for (let s = 0; s < n; s++) { nodes.push({ m: FLOOR, x: 0, v: 0 }); const i = nodes.length - 1; links.push({ i, j: below, k, c: beta * k }); floors.push(i); below = i; }
    let td = -1; if (tmd) { let mm = 0; for (let s = 1; s <= n; s++) mm += FLOOR * (Math.sin(s * th) / Math.sin(n * th)) ** 2; const md = mu * FLOOR * n, r = md / mm, wd = w1 / (1 + r), zd = Math.sqrt((3 * r) / (8 * (1 + r) ** 3)); nodes.push({ m: md, x: 0, v: 0 }); td = nodes.length - 1; links.push({ i: td, j: below, k: md * wd * wd, c: 2 * zd * md * wd }); }
    const gr = new T.Group(); gr.position.x = ox; root.add(gr); const W = 2.25, hs = H * S, slabs: T.Mesh[] = [];
    const slabM = mat(0xd9dce6, { roughness: 0.7 }); for (let s = 0; s < n; s++) slabs.push(mesh(box(W + 0.1, 0.07, W + 0.1, 0.02), slabM, gr));
    const baseY = 0.16; mesh(box(W + 0.5, 0.16, W + 0.5, 0.03), mat(0x9a9fae, { roughness: 0.9 }), gr, 0, 0.08, 0);
    const cols = new T.InstancedMesh(unitBox, mat(C.green, { roughness: 0.55 }), n * 4), glass = new T.InstancedMesh(unitBox, new T.MeshPhysicalMaterial({ color: 0x8fc4ff, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.32, depthWrite: false }), n * 4); cols.castShadow = true; glass.castShadow = false; gr.add(cols, glass);
    const b: Bld = { nodes, links, base, floors, tmd: td, pk: 0, drift: 0, g: gr, slabs, cols, glass }; gr.userData.y0 = baseY + (iso ? 0.24 : 0);
    if (iso) { const pad = mesh(box(W + 0.3, 0.12, W + 0.3, 0.03), mat(0xb7bbc7, { roughness: 0.8 }), gr, 0, baseY + 0.18, 0); slabs.unshift(pad); b.bear = new T.InstancedMesh(new T.CylinderGeometry(0.12, 0.12, 0.12, 20), mat(0x23262f, { roughness: 0.9 }), 9); b.bear.castShadow = true; root.add(b.bear); const o = new T.Object3D(); o.position.set(ox + W / 2 + 0.3, 0.2, W / 2); root.add(o); st.label("Rubber bearings", o, () => get<boolean>("labels")); }
    if (tmd) { const hold = new T.Group(); gr.add(hold); hold.position.y = baseY + (iso ? 0.24 : 0) + n * hs + 0.03; for (const z of [-0.35, 0.35]) mesh(new T.BoxGeometry(1.5, 0.05, 0.08), metal(0x8a92a6), hold, 0, 0.03, z); b.mass = mesh(box(0.62, 0.42, 0.62, 0.06), metal(C.gold, { roughness: 0.25 }), hold, 0, 0.27, 0); const o = new T.Object3D(); o.position.y = 0.5; b.mass.add(o); st.label("Damper: a heavy weight on springs", o, () => get<boolean>("labels")); }
    const top = new T.Object3D(); top.position.y = baseY + n * hs + (tmd ? 1.1 : 0.4); gr.add(top); st.label(kind === "none" ? "Ordinary building" : kind === "damper" ? "With a tuned mass damper" : kind === "isolation" ? "On base isolation" : "Damper and isolation", top, () => get<boolean>("labels"));
    return b;
  };
  const clear = (b?: Bld) => { if (!b) return; b.g.traverse((o) => { const m = o as T.Mesh; if (m.geometry && m.geometry !== unitBox) m.geometry.dispose(); }); root.remove(b.g); if (b.bear) { b.bear.geometry.dispose(); root.remove(b.bear); } };
  const synth = () => {
    // A made-up earthquake: many waves with random timing, strongest near the chosen frequency (a Kanai–Tajimi shape), rising and dying away.
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647); const wg = TAU * get("freq"); quake = [];
    for (let i = 0; i < 48; i++) { const w = TAU * 0.25 * Math.pow(32, i / 47), r = w / wg, Sg = (1 + 1.0 * r * r * 0.64) / ((1 - r * r) ** 2 + 4 * 0.16 * r * r); quake.push([w, Math.sqrt(Sg * w * 0.1), rnd() * TAU]); }
    qnorm = 1e-9; for (let s = 0; s < 25; s += 0.01) qnorm = Math.max(qnorm, Math.abs(acc(s, true)));
  };
  const env = (s: number) => (s < 2 ? (s / 2) ** 2 : s < 10 ? 1 : Math.exp(-0.35 * (s - 10)));
  const acc = (s: number, raw = false) => { if (get<string>("shake") === "steady") return -get("strength") * g * Math.sin(TAU * get("freq") * s); let a = 0; for (const [w, m, p] of quake) a += m * Math.sin(w * s + p); return raw ? a * env(s) : (a * env(s) * get("strength") * g) / qnorm; };
  const rebuild = () => { clear(A); clear(B); st.clearLabels(); st.label("Shaking ground", gl, () => get<boolean>("labels")); A = make(-2.3, "none"); B = make(2.3, get<string>("protect")); t = 0; xg = vg = 0; peakG = 0; synth(); st.dirty = true; };
  const step = (b: Bld, h: number) => {
    const f = (b.f ??= new Float64Array(b.nodes.length)); b.nodes.forEach((n, i) => (f[i] = -n.m * ag));
    for (const l of b.links) { const xi = b.nodes[l.i], xj = l.j < 0 ? null : b.nodes[l.j], dx = xi.x - (xj ? xj.x : 0), dv = xi.v - (xj ? xj.v : 0), F = l.k * dx + l.c * dv; f[l.i] -= F; if (l.j >= 0) f[l.j] += F; }
    b.nodes.forEach((n, i) => { n.v += (f[i] / n.m) * h; n.x += n.v * h; });
  };
  const col = new T.Color(), green = new T.Color(C.green), gold = new T.Color(C.gold), red = new T.Color(C.red), M4 = new T.Matrix4(), SH = new T.Matrix4();
  const draw = (b: Bld, dt: number) => {
    const n = b.floors.length, hs = H * S, W = 2.25, y0 = b.g.userData.y0 as number, gx = xg * SHOW * S, iso = b.base >= 0, baseX = iso ? b.nodes[b.base].x : 0; let worst = 0;
    b.g.position.x = (b.g.position.x > 0 ? 2.3 : -2.3) + gx; if (iso) b.slabs[0].position.x = baseX * SHOW * S;
    for (let s = 0; s < n; s++) {
      const lo = s === 0 ? baseX : b.nodes[b.floors[s - 1]].x, hi = b.nodes[b.floors[s]].x, d = Math.abs(hi - lo) / H; worst = Math.max(worst, d); const sl = b.slabs[iso ? s + 1 : s]; sl.position.set(hi * SHOW * S, y0 + (s + 1) * hs, 0);
      const shear = ((hi - lo) * SHOW * S) / hs, ys = y0 + s * hs, x0 = lo * SHOW * S; if (d >= 0.01) col.copy(gold).lerp(red, Math.min(1, (d - 0.01) / 0.015)); else col.copy(green).lerp(gold, d / 0.01);
      for (let c = 0; c < 4; c++) { const cx = (c & 1 ? 1 : -1) * (W / 2 - 0.08), cz = (c & 2 ? 1 : -1) * (W / 2 - 0.08); SH.set(1, shear, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1); M4.makeTranslation(x0 + cx, ys, cz).multiply(SH).multiply(new T.Matrix4().makeScale(0.13, hs, 0.13)); b.cols.setMatrixAt(s * 4 + c, M4); b.cols.setColorAt(s * 4 + c, col);
        const front = c < 2, side = c & 1 ? 1 : -1; M4.makeTranslation(x0 + (front ? 0 : side * (W / 2 - 0.02)), ys + 0.035, front ? side * (W / 2 - 0.02) : 0).multiply(SH).multiply(new T.Matrix4().makeScale(front ? W - 0.2 : 0.02, hs - 0.07, front ? 0.02 : W - 0.2)); b.glass.setMatrixAt(s * 4 + c, M4); }
    }
    b.cols.instanceMatrix.needsUpdate = b.glass.instanceMatrix.needsUpdate = true; if (b.cols.instanceColor) b.cols.instanceColor.needsUpdate = true;
    if (b.mass) { const xt = b.nodes[b.floors[n - 1]].x; b.mass.parent!.position.x = xt * SHOW * S; b.mass.position.x = (b.nodes[b.tmd].x - xt) * SHOW * S; }
    if (b.bear) for (let i = 0; i < 9; i++) { const px = ((i % 3) - 1) * 0.85, pz = (Math.floor(i / 3) - 1) * 0.85, sh = (baseX * SHOW * S) / 0.12; SH.set(1, sh, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1); M4.makeTranslation(b.g.position.x + px, 0.16, pz).multiply(SH).multiply(new T.Matrix4().makeTranslation(0, 0.06, 0)); b.bear.setMatrixAt(i, M4); }
    if (b.bear) b.bear.instanceMatrix.needsUpdate = true;
    const top = Math.abs(b.nodes[b.floors[n - 1]].x), dec = Math.exp(-dt / 4); b.pk = Math.max(top, b.pk * dec); b.drift = Math.max(worst, b.drift * dec);
  };
  rebuild();
  return {
    frame(dt) {
      if (dt > 0) { const h = 0.0005, k = Math.round(dt / h); for (let i = 0; i < k; i++) { t += h; const tt = get<string>("shake") === "quake" ? t % 25 : t; ag = acc(tt); vg += ag * h; xg += vg * h; vg -= (xg * 0.6 + vg * 0.9) * h; step(A, h); step(B, h); } peakG = Math.max(Math.abs(ag) / g, peakG * Math.exp(-dt / 3)); }
      plate.position.x = xg * SHOW * S; draw(A, dt); draw(B, dt);
    },
    read() { const pct = (v: number) => fix(v * 100, 1) + "%"; return [["Shaking / natural sway", `${fix(get<string>("shake") === "steady" ? get("freq") : get("freq"), 2)} Hz / ${fix(w1 / TAU, 2)} Hz`], ["Ground shaking now", fix(peakG, 2) + " g"], ["Top sways: ordinary / protected", `${fix(A.pk, 2)} m / ${fix(B.pk, 2)} m`], ["Worst storey lean: ordinary / protected", `${pct(A.drift)} / ${pct(B.drift)}`]]; },
    change(id) { if (id === "storeys" || id === "protect") rebuild(); if (id === "freq" || id === "shake") { synth(); t = 0; } },
    dispose() { unitBox.dispose(); },
  };
}
