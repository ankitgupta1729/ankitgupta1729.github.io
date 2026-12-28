import * as T from "three"; import { Stage, C, mat, metal, mesh, fix, V, TAU } from "../stage"; import type { Get, Sim } from "../types";
// Two ways of getting energy from atomic nuclei, for making electricity.
// Fission: a water-cooled reactor core. Its power follows the standard point-kinetics equations with one group of delayed neutrons
//   dn/dt = (ρ − β)/Λ · n + λC,   dC/dt = β/Λ · n − λC   (β = 0.0065, Λ = 10⁻⁴ s, λ = 0.08 /s),
// solved implicitly. Reactivity ρ comes from the control rods (an S-shaped worth curve), the water moderator and a negative temperature
// feedback, as in real water-cooled reactors; k = 1/(1 − ρ). An automatic shutdown drops the rods if power passes 120%, and rods are
// not pulled out further while power rises quickly (reactivity above half of β), as reactor safety systems do.
// Fusion: deuterium–tritium plasma in a tokamak. The reaction rate <σv> is the Bosch–Hale fit; density 10²⁰ m⁻³, energy confinement 3 s.
// The moving neutrons and ions are a small illustrative sample, not the true numbers, which are given in the readings.
const BETA = 0.0065, LAM = 1e-4, DEC = 0.08, W = 0.12, ALPHA = 3.97e-5, KT = 300, T0 = 290, P0 = 3000, NU = 2.43, NV = 260;
const worth = (x: number) => W * (x - Math.sin(TAU * x) / TAU), REX = ALPHA * KT + worth(0.45);
const sigv = (kev: number) => { if (kev < 0.2) return 0; const BG = 34.3827, m = 1124656, C1 = 1.17302e-9, C2 = 1.51361e-2, C3 = 7.51886e-2, C4 = 4.60643e-3, C5 = 1.35e-2, C6 = -1.0675e-4, C7 = 1.366e-5, t = Math.min(kev, 100); const th = t / (1 - (t * (C2 + t * (C4 + t * C6))) / (1 + t * (C3 + t * (C5 + t * C7)))), xi = Math.cbrt((BG * BG) / (4 * th)); return C1 * th * Math.sqrt(xi / (m * t ** 3)) * Math.exp(-3 * xi) * 1e-6; };
const sci = (v: number, d = 1) => { if (v === 0) return "0"; const e = Math.floor(Math.log10(Math.abs(v))), m = v / 10 ** e; return fix(m, d) + " × 10^" + e; };
export default function (st: Stage, get: Get): Sim {
  const g = st.root; st.scene.background = new T.Color(0x0d1130); st.floor(-2.6, 9);
  const mode = () => get<string>("mode"), on = () => get<boolean>("labels");
  const glowT = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 64; const x = cv.getContext("2d")!, q = x.createRadialGradient(32, 32, 2, 32, 32, 32); q.addColorStop(0, "rgba(255,255,255,1)"); q.addColorStop(0.3, "rgba(255,255,255,.5)"); q.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(cv); })();
  const flashes = Array.from({ length: 14 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: glowT, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); s.visible = false; g.add(s); return { s, t: 9 }; });
  const flash = (p: T.Vector3, c: number, size: number) => { const f = flashes.find((q) => q.t > 0.4) ?? flashes[0]; f.t = 0; f.s.position.copy(p); f.s.material.color.setHex(c); f.s.userData.size = size; };
  const tag = (to: T.Object3D, x: number, y: number, z: number) => { const o = new T.Object3D(); o.position.set(x, y, z); to.add(o); return o; };
  // ---------- Fission: the reactor core ----------
  const fis = new T.Group(); g.add(fis); const CUT = Math.PI * 1.5, VR = 2.25;
  const lathe = (p: [number, number][], m: T.Material, to: T.Object3D) => mesh(new T.LatheGeometry(p.map(([r, y]) => new T.Vector2(r, y)), 72, Math.PI * 0.45, CUT), m, to);
  const steel = metal(0x9aa3b6, { roughness: 0.4, side: T.DoubleSide });
  const vp: [number, number][] = [[0.001, -2.55], [0.9, -2.5], [1.7, -2.3], [2.15, -1.9], [VR, -1.5], [VR, 1.6], [2.15, 2.0], [1.6, 2.3], [0.001, 2.42]]; lathe(vp, steel, fis);
  const water = lathe([[0.001, -2.3], [2.1, -2.0], [2.17, -1.5], [2.17, 1.75], [0.001, 1.75]], new T.MeshStandardMaterial({ color: 0x3f8cff, transparent: true, opacity: 0.22, roughness: 0.1, depthWrite: false, side: T.DoubleSide }), fis);
  const fuelPos: [number, number][] = [], rodPos: [number, number][] = []; for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) { const x = i * 0.2, z = j * 0.2; if (x * x + z * z > 1.75 ** 2) continue; if (i % 4 === 2 && j % 4 === 2) rodPos.push([x, z]); else if (((i + 8) % 2 === 0 || (j + 8) % 2 === 0) && !(i % 4 === 2 && j % 4 === 2)) fuelPos.push([x, z]); }
  const fuelM = new T.MeshStandardMaterial({ color: 0xb9a37a, roughness: 0.5, metalness: 0.4, emissive: 0xff7a2a, emissiveIntensity: 0.2 }), fuel = new T.InstancedMesh(new T.CylinderGeometry(0.045, 0.045, 3.2, 10), fuelM, fuelPos.length); { const M = new T.Matrix4(); fuelPos.forEach(([x, z], i) => { M.makeTranslation(x, -0.05, z); fuel.setMatrixAt(i, M); }); } fuel.castShadow = true; fis.add(fuel);
  const rods = new T.InstancedMesh(new T.CylinderGeometry(0.07, 0.07, 3.3, 12), mat(0x23283d, { roughness: 0.35, metalness: 0.6 }), rodPos.length); rods.castShadow = true; fis.add(rods);
  const drives = new T.InstancedMesh(new T.CylinderGeometry(0.06, 0.06, 0.9, 10), metal(0x7a8296), rodPos.length); { const M = new T.Matrix4(); rodPos.forEach(([x, z], i) => { M.makeTranslation(x, 2.85, z); drives.setMatrixAt(i, M); }); } fis.add(drives);
  for (const [a, y] of [[3.3, 0.8], [4.4, -0.4], [2.4, 0.9]] as [number, number][]) { const p = mesh(new T.CylinderGeometry(0.28, 0.28, 1.1, 24), steel, fis, Math.cos(a) * 2.7, y, Math.sin(a) * 2.7 - 0.0); p.rotation.z = Math.PI / 2; p.rotation.y = -a; }
  // Neutrons: a small moving sample.
  const nm = new T.InstancedMesh(new T.SphereGeometry(0.045, 10, 8), new T.MeshBasicMaterial({ color: 0xffffff }), NV); nm.frustumCulled = false; fis.add(nm); const fastC = new T.Color(0xff7a4a), slowC = new T.Color(0x7cc7ff); for (let i = 0; i < NV; i++) nm.setColorAt(i, fastC);
  type Nt = { p: T.Vector3; v: T.Vector3; age: number; slowAt: number; fate: number; life: number; slow: boolean };
  const ns: Nt[] = [];
  st.label("Fuel rods (uranium oxide)", tag(fis, 0.1, 1.62, 1.5), () => on() && mode() === "fission"); st.label("Control rods soak up neutrons", tag(fis, -0.4, 2.0, 0.7), () => on() && mode() === "fission");
  st.label("Water: slows neutrons and carries the heat away", tag(fis, 1.4, -1.6, 1.4), () => on() && mode() === "fission" && get<boolean>("water")); st.label("Steel pressure vessel", tag(fis, -2.3, 0.6, -0.6), () => on() && mode() === "fission");
  st.label("Hot water out, to make steam", tag(fis, 2.95 * Math.cos(2.4), 1.25, 2.95 * Math.sin(2.4)), () => on() && mode() === "fission"); const fl = new T.Object3D(); fis.add(fl); st.label("A nucleus splits: two fragments, energy and 2 or 3 neutrons", fl, () => on() && mode() === "fission" && fission > 0.5);
  // Point kinetics state.
  let n = 1, Cc = BETA / (LAM * DEC), Tf = T0 + KT, x = 0.45, scram = false, held = false, why = "", k = 1, rho = 0, fission = 0, spawnAcc = 0;
  const steady = () => { n = 1; Cc = BETA / (LAM * DEC); Tf = T0 + KT; x = get("rods") / 100; scram = false; ns.length = 0; };
  const kinetics = (dt: number) => {
    const target = scram ? 1 : get("rods") / 100, speed = scram ? 0.7 : 0.02; held = !scram && target < x && rho > 0.5 * BETA; if (!held) x += Math.sign(target - x) * Math.min(Math.abs(target - x), speed * dt);
    rho = REX - worth(x) - ALPHA * (Tf - T0) - (get<boolean>("water") ? 0 : 0.25); k = 1 / (1 - rho);
    const a = 1 + DEC * dt, den = 1 - (dt * (rho - BETA)) / LAM - (dt * DEC * dt * BETA) / (LAM * a); n = Math.max(1e-9, (n + (dt * DEC * Cc) / a + dt * 1e-8) / den); Cc = (Cc + (dt * BETA * n) / LAM) / a;
    Tf += ((T0 + KT * Math.min(n, 50) - Tf) / 4) * dt; if (n > 1.2 && !scram) { scram = true; why = "automatic shutdown: power passed 120%"; }
  };
  const placeRods = () => { const M = new T.Matrix4(); rodPos.forEach(([px, pz], i) => { M.makeTranslation(px, 1.65 - 3.3 * x + 1.65, pz); rods.setMatrixAt(i, M); }); rods.instanceMatrix.needsUpdate = true; };
  const fuelAt = () => { const [px, pz] = fuelPos[(Math.random() * fuelPos.length) | 0]; return V(px, -1.5 + Math.random() * 2.9, pz); };
  const born = (p: T.Vector3) => { if (ns.length >= NV) return; const water = get<boolean>("water"), wRod = 0.02 + 0.5 * x, wLeak = water ? 0.1 : 0.55, wAbs = water ? 0.06 : 0.4, pf = Math.min(0.95, Math.max(0, k / NU)) * (water ? 1 : 0.6), rest = 1 - pf, tot = wRod + wLeak + wAbs; const r = Math.random(); const fate = r < pf ? 0 : r < pf + (rest * wRod) / tot ? 1 : r < pf + (rest * (wRod + wLeak)) / tot ? 2 : 3; ns.push({ p: p.clone(), v: V().randomDirection().multiplyScalar(4.5), age: 0, slowAt: water ? 0.12 + Math.random() * 0.15 : 99, fate, life: fate === 2 ? 3 : 0.6 + Math.random() * 0.9, slow: false }); };
  const stepNeutrons = (dt: number) => {
    const P = n, want = Math.max(0, Math.min(NV, 30 + 55 * Math.log10(Math.max(P, 1e-4) / 1e-4) / 4)); spawnAcc += dt * want * 1.2; while (spawnAcc > 1 && ns.length < want) { spawnAcc -= 1; born(fuelAt()); } if (ns.length >= want) spawnAcc = 0;
    for (let i = ns.length - 1; i >= 0; i--) { const q = ns[i]; q.age += dt; if (!q.slow && q.age > q.slowAt) { q.slow = true; q.v.setLength(0.9); } if (q.slow && Math.random() < dt * 3) q.v.copy(V().randomDirection().multiplyScalar(0.9)); q.p.addScaledVector(q.v, dt); const r = Math.hypot(q.p.x, q.p.z);
      if (q.fate !== 2 && (r > 1.9 || Math.abs(q.p.y) > 1.8)) { q.v.x *= -1; q.v.z *= -1; if (Math.abs(q.p.y) > 1.8) q.v.y *= -1; q.p.addScaledVector(q.v, dt * 2); }
      if (q.age > q.life || r > 3.2) { if (q.fate === 0) { flash(q.p, 0xffd27a, 0.55); fl.position.copy(q.p); fission = 1; const kids = Math.random() < 0.43 ? 3 : 2; for (let j = 0; j < kids && ns.length < want + 6; j++) born(q.p); } else if (q.fate === 1) flash(q.p, 0x7a5cff, 0.25); ns.splice(i, 1); } }
    const M = new T.Matrix4(); for (let i = 0; i < NV; i++) { const q = ns[i]; M.makeTranslation(q ? q.p.x : 0, q ? q.p.y : 0, q ? q.p.z : 0); if (!q) M.scale(V(0, 0, 0)); nm.setMatrixAt(i, M); if (q) nm.setColorAt(i, q.slow ? slowC : fastC); } nm.instanceMatrix.needsUpdate = true; if (nm.instanceColor) nm.instanceColor.needsUpdate = true;
  };
  // ---------- Fusion: a tokamak ----------
  const fus = new T.Group(); g.add(fus); const R0 = 2.0, A = 0.62;
  const ves = mesh(new T.TorusGeometry(R0, 0.92, 40, 96, CUT), metal(0x8f98ab, { roughness: 0.35, side: T.DoubleSide }), fus); ves.rotation.set(Math.PI / 2, 0, Math.PI * 0.583);
  const blanketM = new T.MeshStandardMaterial({ color: 0x6b5a4a, roughness: 0.7, metalness: 0.2, emissive: 0xff5a1f, emissiveIntensity: 0, side: T.DoubleSide }), blanket = mesh(new T.TorusGeometry(R0, 0.84, 40, 96, CUT), blanketM, fus); blanket.rotation.copy(ves.rotation);
  const coilM = mat(0xc98a3a, { metalness: 0.75, roughness: 0.3 }), NC = 12, coils = new T.InstancedMesh(new T.TorusGeometry(1.2, 0.075, 10, 48).scale(0.95, 1.18, 1), coilM, NC); { const M = new T.Matrix4(), Q = new T.Quaternion(); for (let i = 0; i < NC; i++) { const a = (i / NC) * TAU + 0.1; Q.setFromAxisAngle(V(0, 1, 0), -a); M.compose(V(Math.cos(a) * R0, 0, Math.sin(a) * R0), Q, V(1, 1, 1)); coils.setMatrixAt(i, M); } } coils.castShadow = true; fus.add(coils);
  mesh(new T.CylinderGeometry(0.55, 0.55, 3.4, 40), mat(0x5b6177, { metalness: 0.6, roughness: 0.4 }), fus); for (const y of [-1.75, 1.75, -1.2, 1.2]) mesh(new T.TorusGeometry(Math.abs(y) > 1.5 ? 1.6 : 3.25, 0.07, 10, 80), coilM, fus, 0, y, 0).rotation.x = Math.PI / 2;
  const plM = new T.MeshBasicMaterial({ color: 0xff7ad9, transparent: true, opacity: 0.5, blending: T.AdditiveBlending, depthWrite: false }), plasma = new T.Mesh(new T.TorusGeometry(R0, A, 32, 96), plM); plasma.rotation.x = Math.PI / 2; fus.add(plasma);
  const core = new T.Mesh(new T.TorusGeometry(R0, A * 0.45, 24, 96), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, blending: T.AdditiveBlending, depthWrite: false })); core.rotation.x = Math.PI / 2; fus.add(core);
  const NI = 220, ions = new T.InstancedMesh(new T.SphereGeometry(0.03, 8, 6), new T.MeshBasicMaterial({ color: 0xffffff }), NI); ions.frustumCulled = false; fus.add(ions);
  const ion = Array.from({ length: NI }, (_, i) => ({ ph: Math.random() * TAU, th: Math.random() * TAU, r: Math.sqrt(Math.random()) * A * 0.85, sp: 0.7 + Math.random() * 0.6, d: i % 2 === 0 })); ion.forEach((q, i) => ions.setColorAt(i, new T.Color(q.d ? 0x7cc7ff : 0x4fc38a)));
  const NN = 40, neut = new T.InstancedMesh(new T.SphereGeometry(0.04, 8, 6), new T.MeshBasicMaterial({ color: 0xffffff }), NN), alph = new T.InstancedMesh(new T.SphereGeometry(0.045, 8, 6), new T.MeshBasicMaterial({ color: 0xffd34a }), NN); neut.frustumCulled = alph.frustumCulled = false; fus.add(neut, alph);
  const ns2: { p: T.Vector3; v: T.Vector3; t: number }[] = [], al: { ph: number; th: number; r: number; t: number }[] = []; let fusAcc = 0, wallHeat = 0;
  const ionPos = (ph: number, th: number, r: number, o: T.Vector3) => o.set((R0 + r * Math.cos(th)) * Math.cos(ph), r * Math.sin(th), (R0 + r * Math.cos(th)) * Math.sin(ph));
  st.label("Plasma of deuterium and tritium, hotter than the Sun's core", tag(fus, 0, 0.75, R0), () => on() && mode() === "fusion"); st.label("Magnet coils hold the plasma off the walls", tag(fus, R0 * Math.cos(0.1 + TAU / NC * 3), 1.45, R0 * Math.sin(0.1 + TAU / NC * 3)), () => on() && mode() === "fusion");
  st.label("Blanket: stops neutrons; their heat makes steam", tag(fus, R0 * 1.25, -0.95, 0.3), () => on() && mode() === "fusion"); st.label("Central magnet (solenoid)", tag(fus, 0, 1.85, 0), () => on() && mode() === "fusion");
  const fT = new T.Object3D(); fus.add(fT); let fusShown = 0; st.label("D + T → helium + neutron + 17.6 MeV", fT, () => on() && mode() === "fusion" && fusShown > 0.5);
  const keV = () => get("temp") / 11.6045, rateDensity = () => (1e20 / 2) ** 2 * sigv(keV());
  const stepFusion = (dt: number) => {
    const kv = keV(), rate = sigv(kv), want = rate <= 0 ? 0 : Math.max(0, Math.log10(rate / 1e-26)) * 1.6; fusAcc += dt * want; const P = V();
    for (const q of ion) { q.ph += dt * q.sp * (0.25 + Math.sqrt(kv) * 0.12); q.th += dt * q.sp * (0.25 + Math.sqrt(kv) * 0.12) * 3; }
    while (fusAcc > 1) { fusAcc -= 1; const q = ion[(Math.random() * NI) | 0]; ionPos(q.ph, q.th, q.r, P); flash(P, 0xfff0c0, 0.6); fT.position.copy(P); fusShown = 1; if (ns2.length < NN) { const out = V(P.x, 0, P.z).normalize().multiplyScalar(Math.random() < 0.5 ? 1 : -1); ns2.push({ p: P.clone(), v: out.add(V().randomDirection().multiplyScalar(0.8)).normalize().multiplyScalar(3.2), t: 0 }); } if (al.length < NN) al.push({ ph: q.ph, th: q.th, r: q.r, t: 0 }); }
    for (let i = ns2.length - 1; i >= 0; i--) { const q = ns2[i]; q.p.addScaledVector(q.v, dt); q.t += dt; const rr = Math.hypot(Math.hypot(q.p.x, q.p.z) - R0, q.p.y); if (rr > 0.86) { wallHeat = Math.min(1, wallHeat + 0.04); flash(q.p, 0xff8a4a, 0.3); ns2.splice(i, 1); } else if (q.t > 2) ns2.splice(i, 1); }
    for (let i = al.length - 1; i >= 0; i--) { const q = al[i]; q.t += dt; q.ph += dt * 1.4; q.th += dt * 4; if (q.t > 1.4) al.splice(i, 1); }
    wallHeat = Math.max(0, wallHeat - dt * 0.15); blanketM.emissiveIntensity = wallHeat * 0.6;
    const M = new T.Matrix4(); for (let i = 0; i < NI; i++) { const q = ion[i]; ionPos(q.ph, q.th, q.r, P); M.makeTranslation(P.x, P.y, P.z); ions.setMatrixAt(i, M); } ions.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < NN; i++) { const q = ns2[i]; M.makeTranslation(q ? q.p.x : 0, q ? q.p.y : 0, q ? q.p.z : 0); if (!q) M.scale(V(0, 0, 0)); neut.setMatrixAt(i, M); const a = al[i]; if (a) { ionPos(a.ph, a.th, a.r, P); M.makeTranslation(P.x, P.y, P.z); } else M.makeScale(0, 0, 0); alph.setMatrixAt(i, M); } neut.instanceMatrix.needsUpdate = alph.instanceMatrix.needsUpdate = true;
    // Plasma colour: dull red when cool, pink, then white-violet when very hot.
    const u = Math.min(1, Math.log10(get("temp") / 5) / Math.log10(160)); plM.color.setRGB(0.6 + 0.4 * u, 0.15 + 0.45 * u, 0.35 + 0.65 * u, T.SRGBColorSpace); plM.opacity = 0.22 + 0.4 * u; (core.material as T.MeshBasicMaterial).opacity = 0.1 + 0.4 * u;
  };
  // ---------- Switching ----------
  const setMode = () => { const f = mode() === "fission"; fis.visible = f; fus.visible = !f; if (f) st.view(6.3, 4.3, 8.6, 0, 0.55, 0, 4, 22); else st.view(4.2, 4.6, 7.4, 0, -0.2, 0, 4, 22); };
  steady(); placeRods(); setMode();
  return {
    frame(dt) {
      if (dt) { for (const f of flashes) { f.t += dt; f.s.visible = f.t < 0.4; f.s.scale.setScalar((f.s.userData.size ?? 0.5) * (1 - f.t / 0.4) + 0.05); } fission = Math.max(0, fission - dt * 0.6); fusShown = Math.max(0, fusShown - dt * 0.6);
        if (mode() === "fission") { let left = dt; while (left > 1e-9) { const d = Math.min(0.01, left); kinetics(d); left -= d; } placeRods(); stepNeutrons(dt); fuelM.emissiveIntensity = Math.min(1.2, 0.05 + 0.9 * Math.max(0, (Tf - T0) / (KT * 1.2))); }
        else stepFusion(dt); }
    },
    change(id) { if (id === "mode") setMode(); if (id === "rods") { scram = false; why = ""; } },
    press() { scram = true; why = "shut down by hand"; },
    read() {
      if (mode() === "fission") { const P = n * P0, fiss = (P * 1e6) / (200 * 1.602e-13), pop = NU * fiss * LAM, state = Math.abs(k - 1) < 2e-5 ? "steady: each fission causes exactly one more" : k > 1 ? "growing" : "dying away";
        return [["k, new fissions per fission", fix(k, 4) + ", " + state], ["Heat power", (P >= 10 ? Math.round(P).toLocaleString("en") : P >= 0.01 ? fix(P, 2) : sci(P, 1)) + " MW, about " + (P >= 30 ? Math.round(P / 3).toLocaleString("en") : fix(P / 3, 2)) + " MW of electricity"], ["Neutrons in the core right now", sci(pop)], ["Fuel temperature", Math.round(Tf) + " °C"], ["Control rods", Math.round(x * 100) + "% in" + (scram ? ", " + why : held ? ", held: power is rising quickly" : Math.abs(x - get("rods") / 100) > 0.005 ? ", moving" : "")]]; }
      const kv = keV(), sv = sigv(kv), pf = rateDensity() * 17.59 * 1.602e-13, pa = pf * 0.2, pl = (3 * 1e20 * kv * 1000 * 1.602e-19) / 3;
      return [["Plasma temperature", Math.round(get("temp")) + " million °C = " + fix(kv, 1) + " keV"], ["Reaction rate <σv>", sv > 0 ? sci(sv, 2) + " m³/s" : "almost none"], ["Fusion power per cubic metre", pf >= 1e5 ? fix(pf / 1e6, 2) + " MW" : sci(pf, 1) + " W"], ["Heating by helium nuclei vs heat lost", pa > pl ? "self-heating: " + fix(pa / 1e6, 2) + " > " + fix(pl / 1e6, 2) + " MW/m³" : "needs outside heating: " + (pa < 1e3 ? sci(pa, 1) : fix(pa / 1e6, 3)) + " < " + fix(pl / 1e6, 2) + " MW/m³"], ["Triple product n·T·τ (about 3 × 10^21 needed)", sci(1e20 * kv * 3, 1) + " keV·s/m³"]];
    },
  };
}
