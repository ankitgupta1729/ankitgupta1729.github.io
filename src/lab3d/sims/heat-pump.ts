import * as T from "three"; import { Stage, C, mat, metal, mesh, box, fix, V, TAU } from "../stage"; import type { Get, Sim } from "../types";
// A vapour-compression loop with refrigerant R-134a. Pressures come from its real saturation table; the coefficient of
// performance is compared with the Carnot limit, and the real machine is taken to reach about half of it.
const SAT: [number, number][] = [[-40, 0.512], [-30, 0.844], [-20, 1.327], [-10, 2.006], [0, 2.928], [10, 4.146], [20, 5.717], [30, 7.702], [40, 10.166], [50, 13.18], [60, 16.82], [70, 21.17]];
const psat = (t: number) => { const c = Math.max(-40, Math.min(70, t)); for (let i = 1; i < SAT.length; i++) if (c <= SAT[i][0]) { const a = SAT[i - 1], b = SAT[i], u = (c - a[0]) / (b[0] - a[0]); return Math.exp(Math.log(a[1]) + u * (Math.log(b[1]) - Math.log(a[1]))); } return SAT[SAT.length - 1][1]; };
const MODES: Record<string, [string, string, string]> = { ac: ["Inside the room", "Outside", "cooling"], fridge: ["Inside the fridge", "The kitchen", "cooling"], heat: ["Outside in the cold", "Inside the room", "heating"] };
export default function (st: Stage, get: Get): Sim {
  st.view(0.2, 2.5, 11.2, 0, 1.9, 0, 4, 24); const g = st.root; st.floor(0, 10);
  const lab = (t: string, x: number, y: number, z = 0.3) => { const o = new T.Object3D(); o.position.set(x, y, z); g.add(o); return st.label(t, o, () => get<boolean>("labels")); };
  // The wall between the two places, with a hole for the pipes.
  const brick = mat(0xb7775a, { roughness: 0.95 }); mesh(box(0.34, 4.6, 2.6, 0.03), brick, g, 0, 2.3, -0.6);
  const leftTag = lab("", -3.2, 4.4, 0), rightTag = lab("", 3.2, 4.4, 0);
  // Pipe route: valve → evaporator (up) → suction line → compressor → discharge → condenser (down) → liquid line → valve.
  const coil = (x0: number, x1: number, y0: number, y1: number, n: number, up: boolean, fromLeft = false) => { const p: T.Vector3[] = []; for (let i = 0; i < n; i++) { const y = up ? y0 + ((y1 - y0) * i) / (n - 1) : y1 - ((y1 - y0) * i) / (n - 1), fw = (i % 2 === 0) !== fromLeft, a = fw ? x1 : x0, b = fw ? x0 : x1; p.push(V(a, y, 0), V(b, y, 0)); } return p; };
  const evap = coil(-4.2, -2.3, 1.1, 3.2, 7, true), cond = coil(2.3, 4.2, 1.1, 3.2, 6, false, true);
  const pts = [V(-1.4, 0.35, 0), V(-1.4, 0.75, 0), V(-2.0, 1.1, 0), ...evap, V(-4.5, 3.5, 0), V(-3.5, 3.75, 0), V(1.25, 3.75, 0), V(1.25, 2.3, 0), V(1.25, 1.75, 0), V(1.6, 1.4, 0), V(1.9, 1.7, 0), V(1.9, 3.5, 0), V(2.1, 3.2, 0), ...cond, V(1.9, 1.0, 0), V(1.7, 0.35, 0), V(-1.0, 0.35, 0)];
  const loop = new T.CatmullRomCurve3(pts, true, "centripetal"); const N = 900, LP = loop.getSpacedPoints(N), segS = (p: T.Vector3) => { let b = 0, d = 1e9; LP.forEach((q, i) => { const e = q.distanceToSquared(p); if (e < d) { d = e; b = i; } }); return b / N; };
  const S = { valve: segS(V(-1.4, 0.55, 0)), evIn: segS(evap[0]), evOut: segS(evap[evap.length - 1]), comp: segS(V(1.25, 1.9, 0)), cOut: segS(V(1.9, 1.75, 0)), coIn: segS(cond[0]), coOut: segS(cond[cond.length - 1]) };
  mesh(new T.TubeGeometry(loop, 900, 0.075, 12, true), metal(0xd08a58, { roughness: 0.3, transparent: true, opacity: 0.38, depthWrite: false }), g).castShadow = true;
  // Fins on both coils, the indoor fan and the outdoor fan.
  const fins = new T.InstancedMesh(new T.BoxGeometry(0.018, 2.4, 0.55), metal(0xd6dbe4, { roughness: 0.4, transparent: true, opacity: 0.55 }), 2 * 22), M = new T.Matrix4(), Qn = new T.Quaternion(), ONE = V(1, 1, 1); let k = 0; for (const x0 of [-4.2, 2.3]) for (let i = 0; i < 22; i++) { M.makeTranslation(x0 + 0.05 + i * 0.087, 2.15, 0); fins.setMatrixAt(k++, M); } fins.castShadow = false; g.add(fins);
  const fanL = new T.Group(), fanR = new T.Group(); fanL.position.set(-3.25, 2.15, -0.75); fanR.position.set(3.25, 2.15, -0.75); g.add(fanL, fanR); const bladeM = mat(0x39405a, { roughness: 0.4, side: T.DoubleSide }); for (const f of [fanL, fanR]) { mesh(new T.CylinderGeometry(0.12, 0.12, 0.1, 20), mat(0x23283a), f).rotation.x = Math.PI / 2; for (let i = 0; i < 4; i++) { const b = mesh(new T.CircleGeometry(0.45, 18, -0.35, 0.7), bladeM, f); b.rotation.z = (i / 4) * TAU; b.rotation.y = 0.35; } const ring = mesh(new T.TorusGeometry(0.98, 0.03, 8, 48), metal(0x8a92a6), f); ring.castShadow = false; }
  // Compressor: a sealed dome on feet. Expansion valve: a small brass body.
  const comp = new T.Group(); comp.position.set(1.6, 0.35, -0.35); g.add(comp); const cm = mat(0x1d2230, { roughness: 0.35, metalness: 0.4 }); mesh(new T.CylinderGeometry(0.42, 0.42, 1.0, 32), cm, comp, 0, 0.75, 0); mesh(new T.SphereGeometry(0.42, 32, 12, 0, TAU, 0, Math.PI / 2), cm, comp, 0, 1.25, 0); mesh(new T.SphereGeometry(0.42, 32, 12, 0, TAU, Math.PI / 2, Math.PI / 2), cm, comp, 0, 0.25, 0); mesh(box(1.0, 0.06, 0.8), metal(0x6a7284), comp, 0, 0.0, 0);
  const valve = mesh(new T.CylinderGeometry(0.13, 0.13, 0.32, 18), metal(C.gold, { roughness: 0.3 }), g, -1.4, 0.55, 0); mesh(new T.CylinderGeometry(0.05, 0.05, 0.24, 12), metal(C.gold), valve, 0.15, 0, 0).rotation.z = Math.PI / 2;
  const fl = mesh(box(5.4, 0.06, 3.4, 0.02), mat(0x9a6a44, { roughness: 0.7 }), g, -2.85, 0.03, -0.3), fr = mesh(box(5.4, 0.06, 3.4, 0.02), mat(0x7d8592, { roughness: 0.95 }), g, 2.85, 0.03, -0.3), wood = fl.material, pave = fr.material; mesh(box(2.4, 0.1, 1.8, 0.03), metal(0x8a92a6, { roughness: 0.5 }), g, 3.0, 0.1, 0);
  const tLow = lab("", -3.25, 0.75), tHigh = lab("", 3.25, 0.75); lab("Evaporator: the liquid boils and takes in heat", -3.25, 3.25 + 0.75); lab("Compressor", 1.6, 1.9 + 0.35, 0); lab("Condenser: the gas turns to liquid and gives out heat", 3.25, 3.25 + 0.75); lab("Expansion valve", -1.4, 0.25, 0.3);
  // Refrigerant parcels (liquid ones packed close, gas ones moving faster and further apart) and the air blown past each coil.
  const NR = 260, dots = new T.InstancedMesh(new T.SphereGeometry(0.052, 10, 8), new T.MeshBasicMaterial({ color: 0xffffff }), NR); dots.frustumCulled = false; g.add(dots); const rs = Array.from({ length: NR }, (_, i) => i / NR);
  const NA = 160, air = new T.InstancedMesh(new T.SphereGeometry(0.035, 6, 4), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 }), NA); air.frustumCulled = false; g.add(air); const as = Array.from({ length: NA }, (_, i) => ({ left: i < NA / 2, t: Math.random(), y: 1.1 + Math.random() * 2.1, x: Math.random() * 1.9 }));
  let c = { te: 0, tc: 40, tdis: 60, pl: 3, ph: 10, cop: 3, carnot: 6, qc: 3500, w: 1000, lift: 40 };
  const solve = () => {
    const tin = get("tin"), tout = get("tout"), mode = get<string>("mode"), s = get("speed") / 100, coldSide = mode === "heat" ? tout : tin, hotSide = mode === "heat" ? tin : tout;
    const te = Math.max(-40, coldSide - 15), tc = Math.min(70, Math.max(te + 8, hotSide + 12)), Tc = te + 273.15, Th = tc + 273.15, heating = mode === "heat";
    const carnot = heating ? Th / (Th - Tc) : Tc / (Th - Tc), pl = psat(te), ph = psat(tc), cop = carnot * 0.5;
    // Gas is squeezed with about 70% of ideal efficiency; R-134a vapour behaves roughly like a gas with γ ≈ 1.1.
    const ts = Tc + 5, tdis = ts + (ts * ((ph / pl) ** (0.1 / 1.1) - 1)) / 0.7 - 273.15, qc = 3500 * s * (pl / psat(4)), w = heating ? qc / (cop - 1) : qc / cop;
    c = { te, tc, tdis, pl, ph, cop, carnot, qc, w, lift: tc - te };
    fl.material = heating ? pave : wood; fr.material = heating ? wood : pave; const [L, R] = MODES[mode]; leftTag.textContent = L; rightTag.textContent = R; tLow.textContent = `Low pressure ${fix(pl, 1)} bar, boils at ${fix(te, 0)} °C`; tHigh.textContent = `High pressure ${fix(ph, 1)} bar, condenses at ${fix(tc, 0)} °C`;
  };
  // The refrigerant's temperature and state at each point of the loop.
  const state = (s: number): [number, boolean] => { const { te, tc, tdis } = c; if (s >= S.valve && s < S.evIn) return [te, true]; if (s >= S.evIn && s < S.evOut) return [te, (s - S.evIn) / (S.evOut - S.evIn) < 0.85]; if (s >= S.evOut && s < S.comp) return [te + 5, false]; if (s >= S.comp && s < S.cOut) return [te + 5 + (tdis - te - 5) * ((s - S.comp) / (S.cOut - S.comp)), false]; if (s >= S.cOut && s < S.coIn) return [tdis, false]; if (s >= S.coIn && s < S.coOut) { const u = (s - S.coIn) / (S.coOut - S.coIn); return u < 0.15 ? [tdis + (tc - tdis) * (u / 0.15), false] : u < 0.85 ? [tc, u > 0.5] : [tc - 5 * ((u - 0.85) / 0.15), true]; } return [tc - 5, true]; };
  const col = new T.Color(), K = new T.Color(), STOPS: [number, number][] = [[-20, 0x3d6dff], [5, 0x6fc3ff], [20, 0xd8f0ff], [32, 0xffd27a], [50, 0xff8a3d], [75, 0xff3b2f]], tcol = (t: number) => { if (t <= STOPS[0][0]) return col.set(STOPS[0][1]); for (let i = 1; i < STOPS.length; i++) if (t <= STOPS[i][0]) return col.set(STOPS[i - 1][1]).lerp(K.set(STOPS[i][1]), (t - STOPS[i - 1][0]) / (STOPS[i][0] - STOPS[i - 1][0])); return col.set(0xff3b2f); };
  solve(); const P = V(), Sc = V(), Qi = new T.Quaternion(); let spin = 0;
  return {
    frame(dt) {
      const s = get("speed") / 100; spin += dt * s * 9; fanL.rotation.z = spin; fanR.rotation.z = -spin;
      for (let i = 0; i < NR; i++) { const [t, liq] = state(rs[i]); rs[i] = (rs[i] + dt * s * (liq ? 0.012 : 0.034)) % 1; loop.getPointAt(rs[i], P); Sc.setScalar(liq ? 1.05 : 0.65); M.compose(P, Qi, Sc); dots.setMatrixAt(i, M); dots.setColorAt(i, tcol(t)); } dots.instanceMatrix.needsUpdate = true; if (dots.instanceColor) dots.instanceColor.needsUpdate = true;
      const coldAir = get<string>("mode") === "heat" ? get("tout") : get("tin"); for (let i = 0; i < NA; i++) { const a = as[i]; a.t += dt * s * 0.6; if (a.t > 1) { a.t = 0; a.y = 1.1 + Math.random() * 2.1; a.x = Math.random() * 1.9; } const x0 = a.left ? -4.2 : 2.3; P.set(x0 + a.x, a.y, -1.0 + a.t * 2.6); Sc.setScalar(s > 0.01 ? 1 : 0.001); M.compose(P, Qi, Sc); air.setMatrixAt(i, M); air.setColorAt(i, tcol(a.left ? coldAir - 6 * a.t : c.tc - 4 - 8 * (1 - a.t))); } air.instanceMatrix.needsUpdate = true; if (air.instanceColor) air.instanceColor.needsUpdate = true;
    },
    read() {
      const heat = get<string>("mode") === "heat", s = get("speed"); if (s === 0) return [["Compressor", "Off: nothing flows, so no heat is moved"], ["Pressures", `${fix(c.pl, 1)} to ${fix(c.ph, 1)} bar when running`]];
      return [[heat ? "Heat given to the room" : "Heat taken out", `${fix((heat ? c.qc + c.w : c.qc) / 1000, 2)} kW`], ["Electricity used", `${fix(c.w / 1000, 2)} kW`], [heat ? "Heat given out per unit of electricity" : "Heat moved per unit of electricity", `${fix(c.cop, 1)} (the Carnot limit is ${fix(c.carnot, 1)})`], ["Hottest gas, after the compressor", `${fix(c.tdis, 0)} °C`], ["Squeezed from", `${fix(c.pl, 1)} to ${fix(c.ph, 1)} bar (×${fix(c.ph / c.pl, 1)})`]];
    },
    change(id) { if (id !== "labels") solve(); },
  };
}
