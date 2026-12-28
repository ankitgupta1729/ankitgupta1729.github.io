import * as T from "three"; import { Stage, mat, mesh, V, fix, TAU } from "../stage"; import { blob, pin, rng } from "./lungs"; import { Plot } from "./muscle"; import type { Get, Sim } from "../types";
// A small model of one infection, worked out day by day, and a patch of tissue that shows what the numbers mean.
// Virus V grows and is held back by the quick, general (innate) defence N, killer T cells and antibodies A.
// Antibodies come from plasma cells P, which multiply while a signal D from the virus lasts. Memory means many ready cells, better antibodies and a hair trigger.
type Case = { P0: number; A0: number; aff: number; g: number; T0: number; h: number };
const CASES: Record<string, Case> = { first: { P0: 1, A0: 0, aff: 1, g: 1.4, T0: 1, h: 1e4 }, second: { P0: 3000, A0: 0.05, aff: 4, g: 2, T0: 200, h: 20 }, vaccine: { P0: 1000, A0: 0.02, aff: 3, g: 2, T0: 50, h: 40 } };
const DAYS = 28, STEP = 0.002, ILL = 1e6;
/** Runs one infection. Returns, for each tenth of a day: log10 of the virus, antibodies, killer T cells and the general defence. */
export function infect(c: Case, dose: number) { let v = dose, n = 0, p = c.P0, a = c.A0, t = 0, d = 0; const out: number[][] = [];
  for (let k = 0; k <= DAYS / STEP; k++) { if (k % 50 === 0) out.push([Math.log10(Math.max(1, v)), a, t, n]);
    const act = v / (v + c.h); d += (act - 0.7 * d) * STEP; const drive = Math.min(1, d);
    const dv = 2.2 * v * (1 - v / 1e9) - 0.7 * n * v - c.aff * a * v - 1e-4 * t * v, dn = (1.2 * v) / (v + 1e5) - 0.6 * n, dt = 1.6 * drive * (t + c.T0) - 0.25 * t, dp = c.g * drive * p * (1 - p / 3e6) - 0.12 * p * (1 - drive), da = 2e-5 * p - 0.04 * a;
    v = v + dv * STEP; if (v < 1e-3) v = 0; n += dn * STEP; t += dt * STEP; p += dp * STEP; a += da * STEP; }
  return out; }
export default function (st: Stage, get: Get): Sim {
  st.view(0, 5.2, 9.4, 0, 1.4, 0, 4, 20); const g = st.root, show = () => get<boolean>("labels"), R = rng(5);
  // Tissue: a patch of body cells. Infected ones turn purple.
  const NC = 66, cells = new T.InstancedMesh(blob(20, (v) => v.set(v.x * 0.42, v.y * 0.16 + (v.y > 0 ? 0.02 : 0), v.z * 0.42)), new T.MeshPhysicalMaterial({ roughness: 0.5, sheen: 0.5, sheenColor: new T.Color(0xffdede) }), NC); cells.instanceColor = new T.InstancedBufferAttribute(new Float32Array(NC * 3), 3); cells.receiveShadow = true; g.add(cells);
  const cellP: number[][] = []; for (let i = 0; i < 11; i++) for (let j = 0; j < 6; j++) { const x = -3.6 + i * 0.72 + (j % 2) * 0.36, z = -1.3 + j * 0.64; cellP.push([x, z, R()]); cells.setMatrixAt(cellP.length - 1, new T.Matrix4().compose(V(x, 0, z), new T.Quaternion().setFromAxisAngle(V(0, 1, 0), R() * 3), V(0.95 + R() * 0.15, 1, 0.95 + R() * 0.15))); }
  mesh(new T.BoxGeometry(8.4, 0.2, 4.4), mat(0x6b2f45, { roughness: 0.8 }), g, 0, -0.17, 0.3).receiveShadow = true;
  // Viruses: small balls with spikes.
  const vg = new T.IcosahedronGeometry(0.08, 1), spikes: T.BufferGeometry[] = [vg]; const ico = new T.IcosahedronGeometry(1, 0).attributes.position; const seen = new Set<string>(); for (let i = 0; i < ico.count; i++) { const d = V().fromBufferAttribute(ico, i).normalize(), key = d.toArray().map((x) => x.toFixed(2)).join(); if (seen.has(key)) continue; seen.add(key); const c = new T.CylinderGeometry(0.012, 0.012, 0.06, 5).translate(0, 0.1, 0); c.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d)); const k = new T.SphereGeometry(0.022, 6, 4).translate(0, 0.135, 0); k.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d)); spikes.push(c.toNonIndexed(), k.toNonIndexed()); }
  const merge = (gs: T.BufferGeometry[]) => { const pos: number[] = [], nor: number[] = []; for (const q of gs) { q.deleteAttribute("uv"); pos.push(...q.attributes.position.array); nor.push(...q.attributes.normal.array); } const m = new T.BufferGeometry(); m.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); m.setAttribute("normal", new T.Float32BufferAttribute(nor, 3)); return m; };
  const NV = 360, virus = new T.InstancedMesh(merge(spikes), mat(0xff5a6a, { roughness: 0.4, emissive: 0x501018 }), NV); virus.frustumCulled = false; g.add(virus); const vP = Array.from({ length: NV }, () => [R() * 7.6 - 3.8, 0.15 + R() * 1.5, R() * 3.6 - 1.5, R() * TAU, 0.5 + R()]);
  // Antibodies: little Y shapes. Some float, some stick to viruses.
  const yG = merge([new T.CylinderGeometry(0.012, 0.012, 0.09, 5).translate(0, -0.045, 0).toNonIndexed(), new T.CylinderGeometry(0.012, 0.012, 0.08, 5).translate(0, 0.04, 0).rotateZ(0.7).translate(0, 0, 0).toNonIndexed(), new T.CylinderGeometry(0.012, 0.012, 0.08, 5).translate(0, 0.04, 0).rotateZ(-0.7).toNonIndexed()]);
  const NA = 420, abs = new T.InstancedMesh(yG, mat(0xffd24a, { roughness: 0.3, emissive: 0x6a4a00 }), NA); abs.frustumCulled = false; g.add(abs); const aP = Array.from({ length: NA }, () => [R() * 7.6 - 3.8, 0.2 + R() * 1.6, R() * 3.6 - 1.5, R() * TAU, R() * TAU]);
  // White blood cells: two kinds of eating cells that come fast (innate), killer T cells, and B cells that become antibody makers. Memory cells glow blue.
  const wb = (sx: number, wob: number, seed: number) => blob(36, (v) => { const n = Math.sin(v.x * 5 + seed) * Math.sin(v.y * 4 + seed * 2) * Math.sin(v.z * 6 + seed); v.multiplyScalar(sx * (1 + wob * n)); });
  const NM = 4, mac = Array.from({ length: NM }, (_, i) => { const o = mesh(wb(0.4, 0.25, i * 1.7), new T.MeshPhysicalMaterial({ color: 0x9cc0ff, roughness: 0.45, sheen: 0.6 }), g); o.scale.y = 0.65; return o; });
  const NT = 24, tc = new T.InstancedMesh(wb(0.16, 0.12, 3), new T.MeshPhysicalMaterial({ color: 0x7fe0a8, roughness: 0.4, sheen: 0.5 }), NT); g.add(tc); const NB = 16, bc = new T.InstancedMesh(wb(0.19, 0.08, 5), new T.MeshPhysicalMaterial({ color: 0xc59bff, roughness: 0.4, sheen: 0.5 }), NB); g.add(bc);
  const NMEM = 8, mem = new T.InstancedMesh(new T.SphereGeometry(0.14, 20, 14), new T.MeshStandardMaterial({ color: 0x7cc7ff, emissive: 0x2a7fff, emissiveIntensity: 0.6 }), NMEM); g.add(mem); const wP = Array.from({ length: 60 }, () => [R() * 7 - 3.5, R() * 3.2 - 1.3, R() * TAU, 0.3 + R() * 0.5]);
  // The chart: virus on a log scale, antibodies as a share of their highest level in the first meeting.
  const plot = new Plot(5.6, 1.9, [0, DAYS], [0, 9.5]); plot.position.set(0, 3.25, -1.6); plot.rotation.x = -0.25; g.add(plot);
  const xs = Array.from({ length: DAYS * 10 + 1 }, (_, i) => i / 10), lV0 = plot.line(0xff8a96, xs.length), lA0 = plot.line(0xb9993a, xs.length), lV = plot.line(0xff3d55, xs.length), lA = plot.line(0xffd24a, xs.length), illL = plot.line(0x7a84b8, 2);
  const now = plot.line(0xffffff, 2); const vDot = plot.dot(0xff3d55, 0.07), aDot = plot.dot(0xffd24a, 0.07);
  st.label("Virus (each step up is 10 times more)", pin(plot, -1.2, 1.15, 0), show); st.label("Antibodies", pin(plot, 1.6, 1.15, 0), show).style.color = "#ffd24a"; st.label("ill above this line", pin(plot, 2.2, -0.95 + (6 / 9.5) * 1.9 + 0.12, 0), show, true); st.label("day 0", pin(plot, -2.8, -1.15, 0), show, true); st.label("day 14", pin(plot, 0, -1.15, 0), show, true); st.label("day 28", pin(plot, 2.8, -1.15, 0), show, true);
  const fade = () => get<string>("meet") !== "first"; st.label("faint lines: the first meeting", pin(plot, 0, -1.42, 0), () => show() && fade(), true);
  // Names in the tissue.
  const vt = pin(g, 0, 0, 0), mt = pin(g, 0, 0, 0), tt = pin(g, 0, 0, 0), bt = pin(g, 0, 0, 0), at = pin(g, 0, 0, 0), memt = pin(g, 0, 0, 0);
  st.label("Virus", vt, () => show() && cur[0] > 2); st.label("Eating cell (macrophage)", mt, () => show() && cur[3] > 0.15); st.label("Killer T cell", tt, () => show() && cur[2] > 20); st.label("B cell making antibodies", bt, () => show() && cur[1] > 0.5); st.label("Antibodies", at, () => show() && cur[1] > 1); st.label("Memory cells, ready from before", memt, () => show() && fade() && day < 3); st.label("Body cells", pin(g, -3.3, 0.2, 2.1), show);
  // The state.
  let first: number[][] = [], run: number[][] = [], day = 0, cur = [0, 0, 0, 0], aMax = 1;
  const plan = () => { const dose = 10 ** get("dose"); first = infect(CASES.first, dose); run = infect(CASES[get<string>("meet")] ?? CASES.first, dose); aMax = Math.max(...first.map((r) => r[1])); const sa = (r: number[]) => Math.min(9.5, (r[1] / aMax) * 3.5);
    lV.set(xs, run.map((r) => r[0])); lA.set(xs, run.map(sa)); lV0.set(xs, first.map((r) => r[0])); lA0.set(xs, first.map(sa)); lV0.obj.visible = lA0.obj.visible = fade(); illL.set([0, DAYS], [6, 6]); day = 0; };
  plan(); const M4 = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), P = V(), S = V(), c0 = new T.Color(), pink = new T.Color(0xf2b3b8), purple = new T.Color(0x9a5fd0); let time = 0;
  const sample = (d: number) => { const f = Math.min(run.length - 1, d * 10), i = Math.floor(f), k = f - i, a = run[i], b = run[Math.min(run.length - 1, i + 1)]; return a.map((x, j) => x + (b[j] - x) * k); };
  return {
    frame(dt) { time += dt; day = Math.min(DAYS, day + dt * get("speed")); cur = sample(day); const [lv, A, Tk, N] = cur;
      now.set([day, day], [0, 9.5]); vDot(day, lv); aDot(day, Math.min(9.5, (A / aMax) * 3.5));
      // How many viruses to draw: one more for every rise in the virus, on a log scale.
      const nv = Math.round(Math.max(0, lv - 1) / 7.5 * NV), coat = Math.min(1, A / (aMax * 0.15)); let ka = 0;
      for (let i = 0; i < NV; i++) { const p = vP[i]; if (i < nv) { P.set(p[0] + 0.15 * Math.sin(time * p[4] + p[3]), p[1] + 0.1 * Math.sin(time * 0.7 * p[4] + i), p[2] + 0.15 * Math.cos(time * p[4] * 0.8 + p[3])); Q.setFromEuler(E.set(time * p[4], p[3], 0)); M4.compose(P, Q, S.setScalar(1)); virus.setMatrixAt(i, M4);
          const stick = Math.floor(coat * 5 * ((i * 0.37) % 1 + 0.4)); for (let s2 = 0; s2 < stick && ka < NA; s2++) { const a2 = s2 * 2.4 + i, d2 = V(Math.cos(a2) * Math.sin(s2 + 1), Math.cos(s2 + 1), Math.sin(a2) * Math.sin(s2 + 1)).normalize(); Q.setFromUnitVectors(V(0, -1, 0), d2); abs.setMatrixAt(ka++, M4.compose(P.clone().addScaledVector(d2, 0.17), Q, S.setScalar(1))); } } }
      virus.count = nv; virus.instanceMatrix.needsUpdate = true;
      const free = Math.round(Math.min(1, Math.log10(1 + A * 30) / 3.6) * (NA - 160)); for (let i = 0; i < free && ka < NA; i++) { const p = aP[i]; Q.setFromEuler(E.set(time * 0.6 + p[3], p[4], time * 0.4)); abs.setMatrixAt(ka++, M4.compose(P.set(p[0] + 0.2 * Math.sin(time * 0.3 + i), p[1] + 0.1 * Math.sin(time * 0.5 + p[3]), p[2]), Q, S.setScalar(1))); } abs.count = ka; abs.instanceMatrix.needsUpdate = true;
      // Infected body cells.
      const inf = Math.min(1, Math.max(0, (lv - 3) / 5)); for (let i = 0; i < NC; i++) { c0.copy(pink).lerp(purple, cellP[i][2] < inf * 0.7 ? 0.85 : 0); cells.setColorAt(i, c0); } cells.instanceColor!.needsUpdate = true;
      // White cells crawl over the tissue; more come as the fight grows.
      const nm = Math.min(NM, Math.round(N * 2.2)); mac.forEach((o, i) => { o.visible = i < nm; const w = wP[i]; o.position.set(w[0] + 0.4 * Math.sin(time * 0.3 + w[2]), 0.25, w[1] + 0.3 * Math.cos(time * 0.25 + w[2])); o.rotation.y = time * 0.2 + w[2]; o.scale.set(1 + 0.08 * Math.sin(time * 2 + i), 0.65, 1 - 0.08 * Math.sin(time * 2 + i)); });
      if (nm) mt.position.copy(mac[0].position).setY(0.55);
      const nt = Math.min(NT, Math.round(Math.log10(1 + Tk) * 6)); for (let i = 0; i < nt; i++) { const w = wP[10 + i]; tc.setMatrixAt(i, M4.makeTranslation(w[0] + 0.3 * Math.sin(time * 0.5 + w[2]), 0.3 + 0.05 * Math.sin(time * 2 + i), w[1] + 0.3 * Math.cos(time * 0.4 + w[2]))); } tc.count = nt; tc.instanceMatrix.needsUpdate = true; if (nt) tt.position.set(wP[10][0] + 0.3 * Math.sin(time * 0.5 + wP[10][2]), 0.5, wP[10][1] + 0.3 * Math.cos(time * 0.4 + wP[10][2]));
      const nb = Math.min(NB, Math.round(Math.log10(1 + A * 50) * 4)); for (let i = 0; i < nb; i++) { const w = wP[36 + i]; bc.setMatrixAt(i, M4.makeTranslation(w[0], 0.32, w[1])); } bc.count = nb; bc.instanceMatrix.needsUpdate = true; if (nb) bt.position.set(wP[36][0], 0.55, wP[36][1]);
      const nmm = fade() ? NMEM : 0; for (let i = 0; i < nmm; i++) { const w = wP[52 + i]; mem.setMatrixAt(i, M4.makeTranslation(w[0], 0.3, w[1])); } mem.count = nmm; mem.instanceMatrix.needsUpdate = true; if (nmm) memt.position.set(wP[52][0], 0.5, wP[52][1]);
      if (nv) vt.position.set(vP[0][0], vP[0][1] + 0.15, vP[0][2]); at.position.set(aP[3][0], aP[3][1] + 0.1, aP[3][2]); },
    change(id) { if (id !== "labels" && id !== "speed") plan(); },
    press(id) { if (id === "again") day = 0; },
    read() { const ill = run.filter((r) => r[0] >= Math.log10(ILL)).length / 10, pk = run.reduce((m, r, i) => (r[0] > m[0] ? [r[0], i / 10] : m), [0, 0]), clear = run.findIndex((r, i) => i / 10 > pk[1] && r[0] < 0.01), lv = cur[0];
      return [["Day", `${fix(day, 1)} of ${DAYS}`], ["Virus now", lv < 0.01 ? "none left" : `about 10^${fix(lv, 1)} (relative)`], ["Antibodies now", `${(cur[1] / aMax) * 100 < 10 ? fix((cur[1] / aMax) * 100, 1) : Math.round((cur[1] / aMax) * 100)}% of the first meeting's highest`], ["This infection", `virus peaks on day ${fix(pk[1], 1)} at 10^${fix(pk[0], 1)}, gone by day ${clear < 0 ? "28+" : fix(clear / 10, 1)}`], ["Days feeling ill (rough)", ill ? fix(ill, 1) : "none"]]; },
  };
}
