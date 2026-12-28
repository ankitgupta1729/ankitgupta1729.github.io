import * as T from "three"; import { Stage, C, mat, mesh, fix, V, TAU, metal } from "../stage"; import type { Get, Sim } from "../types";
// A patch of the hot early universe. Light makes pairs of a particle and its antiparticle; when the two meet they vanish into light.
// Pairs are made at a rate that follows the Boltzmann factor exp(-mc²/kT), so as the patch cools, making stops but meeting goes on.
// Only the extra matter survives. The temperature and time shown are real for the chosen particle; the size of the extra is hugely exaggerated.
const K = 8.617e-5; /* eV per kelvin */ const MAX = 520, Rb = 2.55;
export default function (st: Stage, get: Get): Sim {
  st.view(0.4, 3.9, 11.8, 0, 2.5, 0.6, 4, 22); st.floor(0, 9); const g = st.root, lab = () => get<boolean>("labels");
  mesh(new T.CylinderGeometry(1.4, 1.7, 0.3, 64), metal(0x3a4378), g, 0, 0.15, 0);
  const glass = new T.Mesh(new T.SphereGeometry(Rb + 0.1, 64, 40), new T.MeshPhysicalMaterial({ color: 0x9fb4ff, transmission: 0.9, roughness: 0.08, thickness: 0.1, transparent: true, opacity: 0.16, depthWrite: false })); glass.position.y = 2.75; g.add(glass);
  const box = new T.Group(); box.position.y = 2.75; g.add(box);
  // Particles: matter warm and solid, antimatter cool with a ring round it.
  const mM = mat(0xffb54a, { emissive: 0xff8a20, emissiveIntensity: 0.35 }), aM = mat(0x6fd0ff, { emissive: 0x2a9cff, emissiveIntensity: 0.45 });
  const sg = new T.SphereGeometry(0.075, 14, 10), mI = new T.InstancedMesh(sg, mM, MAX), aI = new T.InstancedMesh(sg, aM, MAX), rI = new T.InstancedMesh(new T.TorusGeometry(0.1, 0.012, 5, 20), new T.MeshBasicMaterial({ color: 0xbfeaff }), MAX); box.add(mI, aI, rI);
  // Flashes where pairs vanish or appear, and bits of light flying out.
  const NF = 90, fI = new T.InstancedMesh(new T.SphereGeometry(1, 12, 8), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, blending: T.AdditiveBlending, depthWrite: false }), NF); box.add(fI); const fl: { p: T.Vector3; a: number; c: number }[] = [];
  const NP = 260, pI = new T.InstancedMesh(new T.CylinderGeometry(0.012, 0.012, 0.32, 5), new T.MeshBasicMaterial({ color: 0xfff6d0 }), NP); box.add(pI); const ph: { p: T.Vector3; v: T.Vector3; life: number }[] = [];
  type P = { p: T.Vector3; v: T.Vector3; m: boolean; spin: number };
  let ps: P[] = [], th = 1, ramp = -1, made = 0, gone = 0, t = 0;
  const rnd = Math.random, rv = (s: number) => V(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize().multiplyScalar(s), inside = () => { for (;;) { const p = V(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1).multiplyScalar(Rb - 0.15); if (p.length() < Rb - 0.15) return p; } };
  const flash = (p: T.Vector3, c: number) => { if (fl.length >= NF) fl.shift(); fl.push({ p: p.clone(), a: 0, c }); };
  const light = (p: T.Vector3, d: T.Vector3) => { if (ph.length >= NP) ph.shift(); ph.push({ p: p.clone(), v: d.clone().normalize().multiplyScalar(6), life: 1 }); };
  const pair = (p: T.Vector3) => { const d = rv(1), s = 0.6 + 0.6 * Math.sqrt(th); ps.push({ p: p.clone().addScaledVector(d, 0.05), v: d.clone().multiplyScalar(s), m: true, spin: rnd() * TAU }, { p: p.clone().addScaledVector(d, -0.05), v: d.clone().multiplyScalar(-s), m: false, spin: rnd() * TAU }); made++; flash(p, 1); };
  function reset() { ps = []; made = gone = 0; const n = 150, ex = Math.round((n * get("extra")) / 100); for (let i = 0; i < n; i++) pair(inside()); for (let i = 0; i < ex; i++) ps.push({ p: inside(), v: rv(0.8), m: true, spin: 0 }); made = 0; fl.length = 0; }
  reset();
  // The three Sakharov conditions (1967), as lamps: green = seen, amber = seen but too weak, red = never seen.
  const sak: [string, number, number][] = [["1. Something must change the number of matter particles: never seen", C.red, -1.9], ["2. Matter and antimatter must behave differently: seen (CP violation), far too weak", C.gold, 0], ["3. The universe must fall out of balance: yes, it cooled fast", C.green, 1.9]], sg2 = new T.Group(); g.add(sg2);
  for (const [s, c, x] of sak) { const b = mesh(new T.CylinderGeometry(0.22, 0.26, 0.5, 32), metal(0x4a5490), sg2, x * 1.15, 0.25, 3.1 - Math.abs(x) * 0.25); const l = mesh(new T.SphereGeometry(0.17, 24, 16), mat(c, { emissive: c, emissiveIntensity: 0.9 }), b, 0, 0.36, 0); l.castShadow = false; st.label(s, l, () => lab() && get<boolean>("sakharov")); }
  const L = (s: string, x: number, y: number, z: number, on = lab) => { const o = new T.Object3D(); o.position.set(x, y, z); g.add(o); return st.label(s, o, on); };
  L("Matter (warm)", -2.3, 4.7, 0); L("Antimatter (cool, ringed)", 2.3, 4.7, 0); const capL = L("", 0, 5.75, 0, () => true);
  const M4 = new T.Matrix4(), Q = new T.Quaternion(), S = V(), UP = V(0, 1, 0), Z = new T.Quaternion(), D = V();
  const mc2 = () => (get<string>("kind") === "p" ? 938.272e6 : 0.511e6);
  const tAfter = (kT: number) => { const mev = kT / 1e6, gs = mev > 150 ? 61.75 : 10.75; return (2.42 / Math.sqrt(gs)) * (1 / mev) ** 2; };
  const when = (s: number) => (s < 1e-6 ? fix(s * 1e9, s < 1e-8 ? 2 : 0) + " billionths of a second" : s < 1e-3 ? fix(s * 1e6, 1) + " millionths of a second" : s < 1 ? fix(s * 1e3, 1) + " thousandths of a second" : s < 120 ? fix(s, 1) + " seconds" : fix(s / 60, 1) + " minutes");
  return {
    frame(dt) {
      t += dt; if (ramp >= 0 && dt > 0) { ramp += dt; th = 2 * Math.pow(0.04 / 2, Math.min(1, ramp / 22)); if (ramp > 22) ramp = -1; } else if (ramp < 0) th = get("temp");
      const anti = ps.some((q) => !q.m); capL.textContent = th > 0.35 ? "Hot: light keeps making new pairs" : th > 0.12 ? "Cooling: fewer and fewer new pairs" : anti ? "Cold: no new pairs, the last ones meet" : ps.length ? "Cold: only the extra matter is left" : "Cold: nothing is left at all";
      if (dt > 0) {
        // Make pairs. Light with enough energy for a pair gets rarer as exp(-mc²/kT).
        const rate = 420 * Math.exp(-1 / th); let k = rate * dt; while (k > 0 && ps.length < MAX - 2) { if (k >= 1 || rnd() < k) pair(inside()); k--; }
        const sp = 0.5 + 0.7 * Math.sqrt(Math.min(th, 2));
        for (const q of ps) { q.v.addScaledVector(rv(1), 3 * dt).clampLength(0, sp * 1.4); q.p.addScaledVector(q.v, dt); const r = q.p.length(); if (r > Rb - 0.1) { q.p.multiplyScalar((Rb - 0.1) / r); D.copy(q.p).normalize(); q.v.addScaledVector(D, -2 * q.v.dot(D)); } q.spin += dt * 2; }
        // A particle meeting its antiparticle: both vanish into two flashes of light.
        const ms = ps.filter((q) => q.m), as = ps.filter((q) => !q.m), dead = new Set<P>();
        for (const a of as) { let best: P | null = null, bd = 1e9; for (const m of ms) { if (dead.has(m)) continue; const d2 = a.p.distanceToSquared(m.p); if (d2 < bd) { bd = d2; best = m; } if (a.p.distanceToSquared(m.p) < 0.03) { dead.add(a); dead.add(m); const c = a.p.clone().lerp(m.p, 0.5); flash(c, 0); const d = rv(1); light(c, d); light(c, d.negate()); gone++; break; } }
          // Opposite charges attract, which matters once the particles slow down.
          if (best && !dead.has(a)) { D.subVectors(best.p, a.p).normalize().multiplyScalar(Math.min(3, (th < 0.3 ? 0.3 : 0.12) / Math.max(bd, 0.02)) * dt); a.v.add(D); best.v.sub(D); } }
        if (dead.size) ps = ps.filter((q) => !dead.has(q));
        // Background light, more of it when hot.
        if (rnd() < th * 6 * dt * 10) light(inside(), rv(1));
      }
      let nm = 0, na = 0;
      for (const q of ps) { M4.makeTranslation(q.p.x, q.p.y, q.p.z); if (q.m) mI.setMatrixAt(nm++, M4); else { aI.setMatrixAt(na, M4); Q.setFromAxisAngle(UP, q.spin); M4.compose(q.p, Q, S.set(1, 1, 1)); rI.setMatrixAt(na++, M4); } }
      mI.count = nm; aI.count = na; rI.count = na; mI.instanceMatrix.needsUpdate = aI.instanceMatrix.needsUpdate = rI.instanceMatrix.needsUpdate = true;
      for (const f of fl) f.a += dt * 2.2; while (fl.length && fl[0].a > 1) fl.shift();
      fl.forEach((f, i) => { M4.compose(f.p, Z, S.setScalar(0.02 + 0.14 * Math.sin(Math.PI * Math.min(1, f.a)) * (f.c ? 0.6 : 1))); fI.setMatrixAt(i, M4); }); fI.count = fl.length; fI.instanceMatrix.needsUpdate = true;
      for (const p of ph) { p.p.addScaledVector(p.v, dt); p.life -= dt * 0.7; } for (let i = ph.length - 1; i >= 0; i--) if (ph[i].p.length() > Rb || ph[i].life <= 0) ph.splice(i, 1);
      ph.forEach((p, i) => { Q.setFromUnitVectors(UP, D.copy(p.v).normalize()); M4.compose(p.p, Q, S.set(1, 1, 1)); pI.setMatrixAt(i, M4); }); pI.count = ph.length; pI.instanceMatrix.needsUpdate = true;
      box.rotation.y = t * 0.05;
    },
    read() {
      const e = mc2(), kT = th * e, TK = kT / K, nm = ps.filter((q) => q.m).length, na = ps.length - nm, ttl = tAfter(kT);
      return [["Temperature", `${TK >= 1e12 ? fix(TK / 1e12, 1) + " trillion" : fix(TK / 1e9, TK >= 1e11 ? 0 : 1) + " billion"} degrees (kT = ${kT >= 1e6 ? fix(kT / 1e6, kT >= 1e8 ? 0 : 1) + " MeV" : fix(kT / 1e3, 0) + " keV"})`], ["Time after the Big Bang", "about " + when(ttl)], ["In the box now", `${nm} matter, ${na} antimatter`], ["Real leftover", "about 1 extra matter particle per billion pairs"]];
    },
    change(id) { if (id === "extra" || id === "kind") { reset(); ramp = -1; } if (id === "temp") ramp = -1; },
    press(id) { if (id === "again") { reset(); ramp = -1; } if (id === "cool") { reset(); ramp = 0; } },
  };
}
