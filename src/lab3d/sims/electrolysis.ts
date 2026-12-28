import * as T from "three"; import { Stage, C, mat, metal, mesh, box, rod, fix, V } from "../stage"; import type { Get, Sim } from "../types";
// A Hofmann voltameter splitting water. The current comes from the supply voltage minus the about 1.8 V that the
// electrodes need before anything happens, over the resistance of the liquid. Gas amounts follow Faraday's law:
// moles of electrons = I t / F, hydrogen = half of that, oxygen = a quarter. Volumes use 24.5 L per mole (25 °C, 1 atm).
const F = 96485, VM = 24.5, VSTART = 1.8, RCELL = { acid: 5, pure: 2e6 } as Record<string, number>, XL = -1.2, XR = 1.2, TOP = 4.9, MLU = 0.064, NB = 220, NI = 36;
export default function (st: Stage, get: Get): Sim {
  const g = st.root; st.floor(0, 10); st.view(1.1, 3.9, 11.6, 0.9, 3.1, 0, 4, 24); st.renderer.localClippingEnabled = true;
  const glass = mat(0xdbe9ff, { transparent: true, opacity: 0.16, roughness: 0.05, metalness: 0, depthWrite: false }), steel = metal(0x8c95aa), dark = mat(0x2a2f48, { roughness: 0.5 });
  const nc = (m: T.Mesh) => { m.castShadow = false; return m; };
  // Stand and base.
  mesh(box(4.6, 0.12, 2.2, 0.04), metal(0x4a5270, { roughness: 0.5 }), g, 0.4, 0.06, -0.1); rod(V(0, 0.12, -0.75), V(0, 6.7, -0.75), 0.05, steel, g);
  for (const y of [2.2, 4.4]) { rod(V(0, y, -0.75), V(0, y, -0.1), 0.03, steel, g); rod(V(XL, y, -0.1), V(XR, y, -0.1), 0.03, steel, g); for (const x of [XL, 0, XR]) mesh(new T.TorusGeometry(0.25, 0.025, 8, 24).rotateX(Math.PI / 2), steel, g, x, y, 0); }
  mesh(box(3.0, 0.5, 0.5, 0.06), mat(0x39428a, { roughness: 0.5 }), g, 0, 0.37, 0);
  // Glass: two gas tubes with taps, the reservoir in the middle with its bulb, and the tube that joins them at the bottom.
  for (const x of [XL, XR]) { nc(mesh(new T.CylinderGeometry(0.23, 0.23, TOP - 0.85, 32, 1, true), glass, g, x, (TOP + 0.85) / 2, 0)); nc(mesh(new T.SphereGeometry(0.23, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), glass, g, x, 0.85, 0)); nc(mesh(new T.CylinderGeometry(0.06, 0.23, 0.3, 24, 1, true), glass, g, x, TOP + 0.15, 0)); rod(V(x, TOP + 0.3, 0), V(x, TOP + 0.65, 0), 0.05, glass, g); mesh(new T.CylinderGeometry(0.07, 0.07, 0.32, 16).rotateZ(Math.PI / 2), mat(0xe8e2d0, { roughness: 0.4 }), g, x, TOP + 0.45, 0); mesh(box(0.06, 0.18, 0.04, 0.01), mat(0xe8e2d0), g, x + 0.2, TOP + 0.52, 0); }
  nc(mesh(new T.CylinderGeometry(0.16, 0.16, 4.4, 28, 1, true), glass, g, 0, 3.1, 0)); nc(mesh(new T.SphereGeometry(0.58, 32, 20), glass, g, 0, 5.85, 0)); nc(mesh(new T.CylinderGeometry(0.12, 0.12, 0.45, 20, 1, true), glass, g, 0, 6.6, 0));
  nc(mesh(new T.CylinderGeometry(0.13, 0.13, 2.4, 24, 1, true).rotateZ(Math.PI / 2), glass, g, 0, 0.95, 0));
  const ticks = new T.InstancedMesh(new T.TorusGeometry(0.235, 0.006, 4, 32).rotateX(Math.PI / 2), mat(C.white, { emissive: C.white, emissiveIntensity: 0.4 }), 22); let ti = 0; const Mx = new T.Matrix4();
  for (const x of [XL, XR]) for (let ml = 0; ml <= 50; ml += 5) { Mx.makeTranslation(x, TOP - ml * MLU, 0); if (ml % 10) Mx.scale(V(1, 1, 1)); ticks.setMatrixAt(ti++, Mx); } g.add(ticks);
  // Liquid, cut off at its level with a clipping plane, and a flat top at each level.
  const water = (y: number) => { const p = new T.Plane(V(0, -1, 0), y), m = mat(0x6fb6ff, { transparent: true, opacity: 0.42, roughness: 0.1, clippingPlanes: [p], depthWrite: false }); return { p, m }; };
  const wl = water(TOP), wr = water(TOP), wc = water(5);
  for (const [x, w] of [[XL, wl], [XR, wr]] as const) { nc(mesh(new T.CylinderGeometry(0.205, 0.205, TOP - 0.86, 28), w.m, g, x, (TOP + 0.86) / 2, 0)); nc(mesh(new T.SphereGeometry(0.205, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), w.m, g, x, 0.86, 0)); }
  nc(mesh(new T.CylinderGeometry(0.14, 0.14, 4.4, 24), wc.m, g, 0, 3.1, 0)); nc(mesh(new T.SphereGeometry(0.56, 32, 20), wc.m, g, 0, 5.85, 0)); nc(mesh(new T.CylinderGeometry(0.115, 0.115, 2.4, 20).rotateZ(Math.PI / 2), mat(0x6fb6ff, { transparent: true, opacity: 0.42, roughness: 0.1, depthWrite: false }), g, 0, 0.95, 0));
  const capM = mat(0x9fd0ff, { transparent: true, opacity: 0.55, roughness: 0.1, depthWrite: false }), cap = () => nc(mesh(new T.CircleGeometry(1, 32).rotateX(-Math.PI / 2), capM, g)); const capL = cap(), capR = cap(), capC = cap();
  // Electrodes: platinum plates, wires to the power supply (black to −, red to +).
  const pt = metal(0xd8dce6, { roughness: 0.2 }); for (const x of [XL, XR]) { mesh(new T.BoxGeometry(0.2, 0.42, 0.02), pt, g, x, 1.38, 0); rod(V(x, 1.17, 0), V(x, 0.62, 0), 0.012, pt, g); mesh(new T.CylinderGeometry(0.06, 0.06, 0.08, 16), x < 0 ? mat(0x222222) : mat(C.red), g, x, 0.62, 0); }
  const ps = new T.Group(); ps.position.set(3.25, 0.12, 0.45); g.add(ps); mesh(box(1.5, 0.95, 0.95, 0.08), mat(0x3d4a86, { roughness: 0.4, metalness: 0.3 }), ps, 0, 0.475, 0); const scr = mat(0x0d1f16, { emissive: 0x2bff88, emissiveIntensity: 0.25 }); mesh(new T.BoxGeometry(0.8, 0.28, 0.02), scr, ps, -0.15, 0.62, 0.48); const knob = mesh(new T.CylinderGeometry(0.11, 0.11, 0.08, 24).rotateX(Math.PI / 2), mat(0xdde2ee), ps, 0.5, 0.62, 0.5); mesh(new T.BoxGeometry(0.02, 0.09, 0.02), dark, knob, 0, 0.06, 0.04);
  for (const [x, c] of [[-0.25, 0x222222], [0.25, C.red]] as const) mesh(new T.CylinderGeometry(0.06, 0.06, 0.1, 16).rotateX(Math.PI / 2), mat(c), ps, x, 0.25, 0.5);
  const wire = (a: T.Vector3, b: T.Vector3, c: number) => mesh(new T.TubeGeometry(new T.CatmullRomCurve3([a, V(a.x, 0.2, a.z + 0.3), V((a.x + b.x) / 2, 0.16, 0.9), V(b.x, 0.2, b.z + 0.25), b]), 64, 0.025, 8), mat(c, { roughness: 0.5 }), g);
  wire(V(XL, 0.62, 0), V(3.0, 0.37, 1.0), 0x222222); wire(V(XR, 0.62, 0), V(3.5, 0.37, 1.0), C.red);
  // Bubbles of gas and ions in the liquid.
  const bub = new T.InstancedMesh(new T.SphereGeometry(1, 10, 8), mat(0xffffff, { transparent: true, opacity: 0.75, roughness: 0.05 }), NB); bub.frustumCulled = false; g.add(bub);
  const hI = new T.InstancedMesh(new T.SphereGeometry(0.035, 10, 8), mat(C.coral, { emissive: C.coral, emissiveIntensity: 0.6 }), NI), nI = new T.InstancedMesh(new T.SphereGeometry(0.055, 12, 8), mat(C.violet, { emissive: C.violet, emissiveIntensity: 0.5 }), NI); for (const m of [hI, nI]) { m.frustumCulled = false; g.add(m); }
  const L = (t: string, x: number, y: number, z = 0, on = () => true) => { const o = new T.Object3D(); o.position.set(x, y, z); g.add(o); return st.label(t, o, () => get<boolean>("labels") && on()); };
  L("Hydrogen collects here", XL - 0.15, TOP - 0.4, 0, () => vh > 3); L("Oxygen collects here", XR + 0.15, TOP - 0.4, 0, () => vo > 3); L("− electrode", XL - 0.55, 1.3); L("+ electrode", XR + 0.55, 1.3); L("Reservoir", -0.6, 6.0); L("Water with a little acid", 0, 0.55, 0.4, () => get<string>("water") === "acid"); L("Pure water", 0, 0.55, 0.4, () => get<string>("water") === "pure"); L("Power supply", 3.25, 1.2, 0.45); L("H⁺ ions (red) go to −", XL + 0.6, 1.95, 0.3, () => get<boolean>("ions")); L("negative ions (violet) go to +", XR - 0.4, 2.35, 0.3, () => get<boolean>("ions"));
  let t = 0, q = 0, vh = 0, vo = 0, full = false, I = 0; const bubs: { x: number; y: number; z: number; s: number; v: number; side: number }[] = []; let acc = [0, 0];
  const path = (u: number, out: T.Vector3) => { const d = u * 3.2; if (d < 0.4) return out.set(XL, 1.35 - d, 0); if (d < 2.8) return out.set(XL + (d - 0.4), 0.95, 0); return out.set(XR, 0.95 + (d - 2.8), 0); };
  const ions = [0, 1].map(() => Array.from({ length: NI }, () => ({ u: Math.random(), a: Math.random() * 6.3, r: Math.random() * 0.08 })));
  const reset = () => { t = q = vh = vo = 0; full = false; bubs.length = 0; };
  const current = () => Math.max(0, get("volts") - VSTART) / RCELL[get<string>("water")];
  const M = new T.Matrix4(), Q = new T.Quaternion(), P = V(), S = V();
  const draw = () => {
    const yl = TOP - vh * MLU, yr = TOP - vo * MLU, yc = 5.0 + ((vh + vo) / 75) * 1.2; wl.p.constant = yl; wr.p.constant = yr; wc.p.constant = yc;
    capL.position.set(XL, yl, 0); capL.scale.setScalar(0.205); capR.position.set(XR, yr, 0); capR.scale.setScalar(0.205); const rb = yc > 5.32 ? Math.sqrt(Math.max(0, 0.56 ** 2 - (yc - 5.85) ** 2)) : 0.14; capC.position.set(0, yc, 0); capC.scale.setScalar(rb);
    let k = 0; for (const b of bubs) { if (k >= NB) break; P.set(b.x, b.y, b.z); S.setScalar(b.s); M.compose(P, Q, S); bub.setMatrixAt(k++, M); } bub.count = k; bub.instanceMatrix.needsUpdate = true;
    const show = get<boolean>("ions"), few = get<string>("water") === "pure" ? 4 : NI; [hI, nI].forEach((m, s) => { m.visible = show; let c = 0; for (const o of ions[s].slice(0, few)) { path(o.u, P); P.x += Math.cos(o.a) * o.r * (Math.abs(P.y - 0.95) < 0.01 ? 0 : 1); P.y += Math.abs(P.y - 0.95) < 0.01 ? Math.sin(o.a) * o.r * 0.9 : 0; P.z += Math.sin(o.a) * o.r; M.makeTranslation(P.x, P.y, P.z); m.setMatrixAt(c++, M); } m.count = c; m.instanceMatrix.needsUpdate = true; });
    knob.rotation.z = -(get("volts") / 12) * 4.5 + 2.25; scr.emissiveIntensity = 0.25 + Math.min(1, I) * 0.5;
  };
  reset(); I = current(); draw();
  return {
    frame(dt) {
      if (dt > 0) {
        I = full ? 0 : current(); const h = dt * get("speed"); t += h; q += I * h; vh = ((q / F / 2) * VM * 1000); vo = vh / 2; if (vh >= 50) { vh = 50; vo = 25; full = true; }
        const yl = TOP - vh * MLU, yr = TOP - vo * MLU, rate = Math.min(140, (I * 70 * Math.min(1, get("speed") / 20) + (I > 1e-4 ? 6 : 0)));
        for (const side of [0, 1]) { acc[side] += dt * rate * (side ? 0.5 : 1); while (acc[side] >= 1 && bubs.length < NB) { acc[side]--; const x = side ? XR : XL; bubs.push({ x: x + (Math.random() - 0.5) * 0.18, y: 1.2 + Math.random() * 0.36, z: (Math.random() - 0.5) * 0.06 + 0.02, s: 0.018 + Math.random() * 0.025, v: 0.8 + Math.random() * 0.8, side }); } if (acc[side] > 1) acc[side] = 0; }
        for (let i = bubs.length - 1; i >= 0; i--) { const b = bubs[i]; b.y += b.v * dt; b.x += Math.sin(b.y * 9 + i) * 0.002; if (b.y > (b.side ? yr : yl) - b.s) bubs.splice(i, 1); }
        const drift = Math.min(1.2, I * 0.6 + (I > 1e-4 ? 0 : 0.002)); ions.forEach((arr, s) => arr.forEach((o) => { o.u += (s ? 1 : -1) * drift * dt * (0.5 + 0.5 * Math.sin(o.a * 3)) * 0.3 + (Math.random() - 0.5) * dt * 0.05; o.a += dt * 2; if (o.u < 0 || o.u > 1) o.u = s ? Math.random() * 0.3 : 0.7 + Math.random() * 0.3; }));
      }
      draw();
    },
    read() {
      const mm = (x: number) => (x < 1e-5 ? fix(x * 1e6, 3) + " µmol" : fix(x * 1000, 3) + " mmol"), ml = (x: number) => fix(x, x < 1 ? 3 : 1) + " mL", tm = `${Math.floor(t / 60)} min ${Math.floor(t % 60)} s`;
      const cur = full ? 0 : current();
      return [["Current", cur < 0.01 ? fix(cur * 1e6, 1) + " µA" : fix(cur, 2) + " A" + (get("volts") <= VSTART ? " (below about 1.8 V nothing happens)" : "")], ["Time and charge passed", `${tm}, Q = I t = ${fix(q, q < 10 ? 3 : 0)} C`], ["Hydrogen at the − electrode", `${mm(q / F / 2)} = ${ml(vh)}`], ["Oxygen at the + electrode", `${mm(q / F / 4)} = ${ml(vo)}` + (full ? " (tube full: press Empty)" : "")]];
    },
    change(id) { if (id === "water") reset(); },
    press(id) { if (id === "empty") reset(); },
  };
}
