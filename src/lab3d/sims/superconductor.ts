import * as T from "three"; import { Stage, C, mat, mesh, fix, V, TAU, metal, box, empty } from "../stage"; import type { Get, Sim } from "../types";
// A magnet over a superconductor. Below its critical temperature the material pushes magnetic field out (the Meissner effect).
// For a perfect flat superconductor that is the same as a mirror-image magnet pointing the other way, so the field and the
// floating height are computed from a dipole and its image: F = 3 mu0 m^2 / (2 pi d^4), balanced against the magnet's weight.
const MU0 = 4e-7 * Math.PI, U = 0.02; /* metres per scene unit */ const TOP = 0.42;
const MATS: Record<string, [string, number]> = { ybco: ["YBCO", 93], hg: ["Hg-1223", 133], mgb2: ["Magnesium diboride", 39], pb: ["Lead", 7.2] };
// Critical temperatures over time. p = needs huge pressure, x = claim that did not hold up.
const DATA: [number, number, string, string][] = [[1911, 4.2, "Mercury", ""], [1913, 7.2, "", ""], [1930, 9.2, "", ""], [1954, 18, "", ""], [1973, 23, "", ""], [1986, 35, "First copper oxide", ""], [1987, 93, "YBCO", ""], [1988, 125, "", ""], [1993, 133, "Hg-1223", ""], [1994, 164, "", "p"], [2001, 39, "MgB₂", ""], [2008, 55, "Iron-based", ""], [2015, 203, "H₃S", "p"], [2019, 250, "LaH₁₀", "p"], [2026, 151, "", ""], [2026, 270, "La-Sc-H", "p"], [2020, 288, "", "x"], [2023, 400, "LK-99", "x"]];
export default function (st: Stage, get: Get): Sim {
  st.view(0.6, 3.4, 12.8, 0.9, 2.1, 0, 4, 26); st.floor(0, 10); const g = st.root, lab = () => get<boolean>("labels");
  // The dish of coolant and the superconducting disc.
  const rig = new T.Group(); rig.position.set(-2.4, 0, 1.0); g.add(rig);
  const dish = new T.LatheGeometry([V(0, 0), V(2.05, 0), V(2.15, 0.05), V(2.15, 0.5), V(2.05, 0.5), V(2.0, 0.08), V(0, 0.08)].map((p) => new T.Vector2(p.x, p.y)), 72); mesh(dish, metal(0x8f9bb8, { roughness: 0.25 }), rig);
  const liquid = mesh(new T.CylinderGeometry(2.0, 2.0, 0.26, 64), new T.MeshPhysicalMaterial({ color: 0x9fd8ff, transmission: 0.7, roughness: 0.05, transparent: true, opacity: 0.55, emissive: 0x2a6aa0, emissiveIntensity: 0.25 }), rig, 0, 0.21, 0); liquid.castShadow = false;
  const puck = mesh(new T.CylinderGeometry(1.5, 1.5, 0.34, 64), mat(0x2b2b33, { roughness: 0.75, metalness: 0.2 }), rig, 0, TOP - 0.17, 0);
  const mist = new T.InstancedMesh(new T.SphereGeometry(1, 10, 8), new T.MeshBasicMaterial({ color: 0xdff2ff, transparent: true, opacity: 0.045, depthWrite: false }), 40); rig.add(mist); const mp: number[][] = []; for (let i = 0; i < 40; i++) mp.push([Math.random() * TAU, 0.5 + Math.random() * 1.5, Math.random(), 0.15 + Math.random() * 0.25]);
  // The magnet: north half red, south half blue.
  const mag = new T.Group(); rig.add(mag); const mN = mesh(box(1, 0.5, 1, 0.05), mat(C.red, { metalness: 0.5, roughness: 0.3 }), mag, 0, 0.25, 0), mS = mesh(box(1, 0.5, 1, 0.05), mat(C.blue, { metalness: 0.5, roughness: 0.3 }), mag, 0, -0.25, 0); void mN; void mS;
  const lines = new T.LineSegments(new T.BufferGeometry(), new T.LineBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.7 })); rig.add(lines);
  // Inside the material, a schematic: ions in a grid and electrons moving through.
  const ins = new T.Group(); ins.position.set(-2.6, 4.55, -2.0); g.add(ins); const fr = mesh(box(3.6, 1.6, 0.12, 0.08), mat(0x1c2350, { roughness: 0.8 }), ins, 0, 0, -0.25); fr.castShadow = false;
  const IX = 8, IY = 3, ionI = new T.InstancedMesh(new T.SphereGeometry(0.09, 14, 10), mat(0xc0c6dc, { metalness: 0.3 }), IX * IY); ins.add(ionI);
  const NE = 6, eI = new T.InstancedMesh(new T.SphereGeometry(0.06, 12, 8), mat(0x7cf0ff, { emissive: 0x30c0ff, emissiveIntensity: 0.8 }), NE * 2), bondI = new T.InstancedMesh(new T.CylinderGeometry(0.012, 0.012, 1, 6), new T.MeshBasicMaterial({ color: 0x7cf0ff, transparent: true, opacity: 0.6 }), NE); ins.add(eI, bondI);
  const el: { x: number; y: number; vx: number; vy: number; ph: number }[] = []; for (let i = 0; i < NE * 2; i++) el.push({ x: (Math.random() - 0.5) * 3.2, y: (Math.random() - 0.5) * 1.2, vx: 0.6, vy: 0, ph: Math.random() * TAU });
  // The timeline of critical temperatures.
  const ch = new T.Group(); ch.position.set(3.1, 0, -0.6); g.add(ch); const W = 5.4, Hh = 4.2, xOf = (y: number) => ((y - 1905) / (2030 - 1905) - 0.5) * W, yOf = (k: number) => 0.35 + (Math.min(k, 420) / 420) * Hh;
  mesh(box(W + 0.5, Hh + 0.6, 0.12, 0.1), mat(0x1c2350, { roughness: 0.85 }), ch, 0, 0.35 + Hh / 2, -0.12);
  const ref = (k: number, c: number, s: string) => { const l = mesh(new T.BoxGeometry(W, 0.02, 0.02), new T.MeshBasicMaterial({ color: c }), ch, 0, yOf(k), 0); const o = new T.Object3D(); o.position.set(-W / 2 + 0.75, yOf(k) + 0.05, 0); ch.add(o); st.label(s, o, lab); return l; };
  ref(77, 0x7cc7ff, "Liquid nitrogen 77 K"); ref(293, C.green, "Room temperature 293 K"); const tl = mesh(new T.BoxGeometry(W, 0.035, 0.05), new T.MeshBasicMaterial({ color: C.coral }), ch, 0, 1, 0.02);
  const dotA = mat(0x7cc7ff, { emissive: 0x2060a0, emissiveIntensity: 0.6 }), dotP = mat(C.gold, { emissive: 0x805000, emissiveIntensity: 0.6 }), dotX = mat(C.red, { emissive: 0x801010, emissiveIntensity: 0.5 });
  for (const [yr, k, name, f] of DATA) { const o = mesh(f === "x" ? new T.OctahedronGeometry(0.11) : new T.SphereGeometry(0.09, 18, 12), f === "p" ? dotP : f === "x" ? dotX : dotA, ch, xOf(yr), yOf(k), 0.05); if (name) st.label(name + (f === "x" ? " (did not hold up)" : ""), o, lab); }
  { const pts = DATA.filter((d) => !d[3]).sort((a, b) => a[0] - b[0]); let m = 0; const p: T.Vector3[] = []; for (const [yr, k] of pts) { if (k > m) { if (p.length) p.push(V(xOf(yr), yOf(m), 0.03)); m = k; p.push(V(xOf(yr), yOf(m), 0.03)); } } p.push(V(xOf(2028), yOf(m), 0.03)); const l = new T.Line(new T.BufferGeometry().setFromPoints(p), new T.LineBasicMaterial({ color: 0x7cc7ff })); ch.add(l); }
  { const o = new T.Object3D(); o.position.set(0, 0.35 + Hh + 0.2, 0); ch.add(o); st.label("Critical temperatures, 1911 to 2026 (blue: normal pressure, gold: crushed)", o, lab); }
  const L = (s: string, to: T.Object3D, x: number, y: number, z: number, on = lab) => { const o = new T.Object3D(); o.position.set(x, y, z); to.add(o); return st.label(s, o, on); };
  L("Superconductor disc", rig, 1.2, TOP + 0.05, 1.0); L("Magnet", mag, 0.6, 0.4, 0); L("Inside the material (schematic)", ins, 0, 1.0, 0, () => lab() && get<boolean>("pairs")); const pairL = L("", ins, 0, -1.05, 0, () => get<boolean>("pairs"));
  let H = 0, hT = 0, side = 0.5, t = 0, lastH = -1, lastSC = false;
  const Tc = () => MATS[get<string>("mat")][1], sc = () => get("temp") < Tc();
  // The floating height: solve 3 mu0 m^2 / (2 pi d^4) = weight, with d = twice the height of the magnet's centre.
  const lev = () => { const L = get("size") / 1000, m = (1.25 * L ** 3) / MU0, w = 7500 * L ** 3 * 9.81, d = Math.pow((3 * MU0 * m * m) / (2 * Math.PI * w), 0.25); return d / 2; };
  function field() {
    // Trace field lines in one upright plane, then copy them round the magnet's axis.
    const P = V(0, H, 0), Q = V(0, 2 * TOP - H, 0), s = sc(), out: number[] = [], B = (x: number, y: number, o: T.Vector3) => { o.set(0, 0, 0); for (const [c, k] of [[P, 1], [Q, -1]] as [T.Vector3, number][]) { if (k < 0 && !s) continue; const rx = x - c.x, ry = y - c.y, r2 = rx * rx + ry * ry, r = Math.sqrt(r2), mr = ry / r; o.x += (k * (3 * mr * (rx / r))) / (r2 * r); o.y += (k * (3 * mr * (ry / r) - 1)) / (r2 * r); } return o; };
    const v = V(), seg: number[][] = [];
    for (let i = 0; i < 7; i++) { const re = side * (0.62 + i * 0.32); for (const dir of [1, -1]) { let x = re, y = H; const line: number[] = [x, y]; for (let k = 0; k < 500; k++) { B(x, y, v); const l = v.length(); if (!l) break; const st2 = 0.03; x += (dir * v.x / l) * st2; y += (dir * v.y / l) * st2; if (s && y < TOP + 0.015) y = TOP + 0.015; line.push(x, y); if (Math.abs(x) < side * 0.5 && Math.abs(y - H) < side * 0.5) break; if (Math.abs(x) > 3.2 || y > 4 || y < 0.05) break; } seg.push(line); } }
    for (let r = 0; r < 8; r++) { const c = Math.cos((r / 8) * TAU), sn = Math.sin((r / 8) * TAU); for (const ln of seg) for (let k = 0; k + 3 < ln.length; k += 2) out.push(ln[k] * c, ln[k + 1], ln[k] * sn, ln[k + 2] * c, ln[k + 3], ln[k + 2] * sn); }
    lines.geometry.dispose(); lines.geometry = new T.BufferGeometry(); lines.geometry.setAttribute("position", new T.Float32BufferAttribute(out, 3));
  }
  const M4 = new T.Matrix4(), Qn = new T.Quaternion(), Sv = V(), UP = V(0, 1, 0), D = V();
  return {
    frame(dt) {
      t += dt; side = (get("size") / 1000) / U; mag.scale.setScalar(side); const s = sc(), temp = get("temp");
      hT = s ? TOP + lev() / U : TOP + side / 2; if (H === 0) H = hT; H += (hT - H) * (dt > 0 ? 1 - Math.exp(-dt * 3) : 1); mag.position.y = H + (s ? Math.sin(t * 1.6) * 0.01 : 0); mag.rotation.y = t * (s ? 0.25 : 0);
      if (Math.abs(H - lastH) > 0.003 || s !== lastSC) { lastH = H; lastSC = s; field(); } lines.visible = get<boolean>("lines");
      liquid.visible = temp <= 77; (liquid.material as T.MeshPhysicalMaterial).color.setHex(temp <= 20 ? 0xd8f0ff : 0x9fd8ff);
      const cold = Math.max(0, 1 - temp / 120); for (let i = 0; i < 40; i++) { const m = mp[i]; m[2] = (m[2] + dt * 0.15) % 1; const r = m[1], y = 0.4 + m[2] * 1.2; M4.compose(V(Math.cos(m[0] + t * 0.1) * r, y, Math.sin(m[0] + t * 0.1) * r), Qn, Sv.set(m[3] * (0.6 + m[2]) * cold * 1.4, m[3] * 0.35 * cold, m[3] * (0.6 + m[2]) * cold * 1.4)); mist.setMatrixAt(i, M4); } mist.instanceMatrix.needsUpdate = true; mist.visible = cold > 0.05;
      tl.position.y = yOf(temp);
      // The schematic inside.
      ins.visible = get<boolean>("pairs"); pairL.textContent = s ? "Electrons move in pairs and nothing slows them: no resistance" : "Single electrons bump into the shaking ions: resistance";
      if (ins.visible) {
        const shake = 0.004 + 0.03 * Math.min(1, temp / 300);
        for (let i = 0; i < NE * 2; i++) { const e = el[i]; if (s) { const lead = el[i - (i % 2)]; if (i % 2 === 0) { e.x += 0.7 * dt; e.y += Math.sin(t + i) * 0.1 * dt; if (e.x > 1.7) e.x -= 3.4; } else { e.x = lead.x - 0.42; e.y = lead.y + 0.08 * Math.sin(t * 3 + i); } } else { e.vx += (Math.random() - 0.5) * 8 * dt; e.vy += (Math.random() - 0.5) * 8 * dt; e.vx = Math.max(-0.8, Math.min(0.9, e.vx + 0.2 * dt)); e.vy = Math.max(-0.8, Math.min(0.8, e.vy)); e.x += e.vx * dt; e.y += e.vy * dt; if (e.x > 1.7) e.x -= 3.4; if (e.x < -1.7) e.x += 3.4; if (Math.abs(e.y) > 0.62) { e.vy = -e.vy; e.y = Math.sign(e.y) * 0.62; } } }
        for (let i = 0; i < IX * IY; i++) { const ix = -1.5 + (i % IX) * (3 / (IX - 1)), iy = -0.5 + Math.floor(i / IX) * 0.5; let dx = Math.sin(t * 17 + i * 3.1) * shake, dy = Math.cos(t * 13 + i * 1.7) * shake; if (s) for (let k = 0; k < NE * 2; k += 2) { const e = el[k], ex = e.x - 0.21 - ix, ey = e.y - iy, d2 = ex * ex + ey * ey; dx += (ex * 0.05) / (0.05 + d2 * 4); dy += (ey * 0.05) / (0.05 + d2 * 4); } M4.makeTranslation(ix + dx, iy + dy, 0); ionI.setMatrixAt(i, M4); }
        for (let i = 0; i < NE * 2; i++) { M4.makeTranslation(el[i].x, el[i].y, 0.08); eI.setMatrixAt(i, M4); }
        for (let k = 0; k < NE; k++) { const a = el[2 * k], b = el[2 * k + 1]; D.set(a.x - b.x, a.y - b.y, 0); const l = D.length(); Qn.setFromUnitVectors(UP, D.normalize()); M4.compose(V((a.x + b.x) / 2, (a.y + b.y) / 2, 0.08), Qn, Sv.set(1, s && l < 0.8 ? l : 0.0001, 1)); bondI.setMatrixAt(k, M4); }
        ionI.instanceMatrix.needsUpdate = eI.instanceMatrix.needsUpdate = bondI.instanceMatrix.needsUpdate = true;
      }
    },
    read() {
      const s = sc(), [name, tc] = MATS[get<string>("mat")], gap = (lev() - get("size") / 2000) * 1000;
      return [["State", s ? `superconducting (${name} works below ${tc} K)` : `normal: too warm for ${name} (below ${tc} K needed)`], ["Electrical resistance", s ? "zero" : "ordinary"], ["Gap under the magnet", s ? `${fix(gap, 1)} mm (perfect, endless disc)` : "none: the magnet rests on the disc"], ["Warmest known", "about 151 K at normal pressure (reported 2026); about 270 K, but only at 2 million atmospheres (2026)"]];
    },
    change(id) { if (id === "mat" || id === "size") lastH = -1; },
  };
}
