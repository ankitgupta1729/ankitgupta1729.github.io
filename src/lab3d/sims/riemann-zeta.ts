import * as T from "three"; import { Stage, C, mat, mesh, box, fix, V, empty } from "../stage"; import type { Get, Sim } from "../types";
// The Riemann zeta function, computed for real. For Re(s) >= 1/2 it uses Borwein's speeded-up alternating series for the eta function,
// eta(s) = (1 - 2^(1-s)) zeta(s); to the left it uses the functional equation zeta(s) = 2^s pi^(s-1) sin(pi s/2) Gamma(1-s) zeta(1-s).
// The zeros on the critical line are found from sign changes of the real function Z(t) = e^(i theta(t)) zeta(1/2 + it), then bisected.
// The prime panel uses the explicit formula psi(x) = x - sum over zeros of x^rho/rho - ln(2 pi) - ln(1 - x^-2)/2.
const LN2 = Math.log(2), LNPI = Math.log(Math.PI), LNK = new Float64Array(400); for (let k = 1; k < 400; k++) LNK[k] = Math.log(k);
const DK: Record<number, Float64Array> = {};
function dks(n: number) { if (DK[n]) return DK[n]; const d = new Float64Array(n + 1); let t = 1 / n, s = t; d[0] = n * s; for (let i = 1; i <= n; i++) { t *= ((n + i - 1) * 4 * (n - i + 1)) / ((2 * i - 1) * (2 * i)); s += t; d[i] = n * s; } return (DK[n] = d); }
function lgamma(re: number, im: number): [number, number] { let sr = 0, si = 0; while (re < 10) { sr += Math.log(Math.hypot(re, im)); si += Math.atan2(im, re); re += 1; } const lr = Math.log(Math.hypot(re, im)), li = Math.atan2(im, re); let ar = (re - 0.5) * lr - im * li - re + 0.5 * Math.log(2 * Math.PI), ai = (re - 0.5) * li + im * lr - im; const d = re * re + im * im, zr = re / d, zi = -im / d, z2r = zr * zr - zi * zi, z2i = 2 * zr * zi, c = [1 / 12, -1 / 360, 1 / 1260, -1 / 1680]; let pr = c[3], pi = 0; for (let k = 2; k >= 0; k--) { const nr = pr * z2r - pi * z2i + c[k], ni = pr * z2i + pi * z2r; pr = nr; pi = ni; } ar += pr * zr - pi * zi; ai += pr * zi + pi * zr; return [ar - sr, ai - si]; }
function zetaB(sr: number, si: number): [number, number] { const n = Math.min(380, Math.max(30, Math.ceil((Math.PI * Math.abs(si) / 2 + 40) / 1.76))), d = dks(n), dn = d[n]; let er = 0, ei = 0; for (let k = 0; k < n; k++) { const w = (k % 2 ? -1 : 1) * (d[k] - dn), l = LNK[k + 1], m = Math.exp(-sr * l), a = -si * l; er += w * m * Math.cos(a); ei += w * m * Math.sin(a); } er /= -dn; ei /= -dn; const m2 = Math.exp((1 - sr) * LN2), a2 = -si * LN2, qr = 1 - m2 * Math.cos(a2), qi = -m2 * Math.sin(a2), q = qr * qr + qi * qi; return [(er * qr + ei * qi) / q, (ei * qr - er * qi) / q]; }
export function zeta(sr: number, si: number): [number, number] { if (sr >= 0.5) return zetaB(sr, si); const [zr, zi] = zetaB(1 - sr, -si), [gr, gi] = lgamma(1 - sr, -si), lr = sr * LN2 + (sr - 1) * LNPI + gr, li = si * LN2 + si * LNPI + gi, x = (Math.PI * sr) / 2, y = (Math.PI * si) / 2, snr = Math.sin(x) * Math.cosh(y), sni = Math.cos(x) * Math.sinh(y), m = Math.exp(lr), cr = m * Math.cos(li), ci = m * Math.sin(li), kr = cr * snr - ci * sni, ki = cr * sni + ci * snr; return [kr * zr - ki * zi, kr * zi + ki * zr]; }
const theta = (t: number) => (t / 2) * Math.log(t / (2 * Math.PI)) - t / 2 - Math.PI / 8 + 1 / (48 * t) + 7 / (5760 * t ** 3);
const Zt = (t: number) => { const [r, i] = zetaB(0.5, t), h = theta(t); return r * Math.cos(h) - i * Math.sin(h); };
let ZEROS: number[] = [];
function findZeros() { if (ZEROS.length) return ZEROS; const z: number[] = []; let prev = Zt(10); for (let t = 10.05; z.length < 100; t += 0.05) { const v = Zt(t); if (v * prev < 0) { let a = t - 0.05, b = t, fa = prev; for (let j = 0; j < 36; j++) { const m = (a + b) / 2, fm = Zt(m); if (fm * fa < 0) b = m; else { a = m; fa = fm; } } z.push((a + b) / 2); } prev = v; } return (ZEROS = z); }
const NS = 56, NT = 240, SPAN = 40, XW = 3, ZD = 10;
export default function (st: Stage, get: Get): Sim {
  st.view(0, 5.6, 11.5, 0, 1.4, -0.4, 5, 30); const g = st.root, lab = () => get<boolean>("labels"), zs = findZeros();
  const pz = (s: number) => 1.1 - (s - 0.5) * (XW / 2), px = (t: number, t0: number) => -ZD / 2 + ((t - t0) / SPAN) * ZD, hgt = (m: number) => Math.min(2.2, 0.7 * Math.log(1 + m));
  // The landscape: height is the size of zeta, colour is its direction (phase) in the complex plane.
  const geo = new T.BufferGeometry(), pos = new Float32Array((NS + 1) * (NT + 1) * 3), col = new Float32Array(pos.length), idx: number[] = []; for (let j = 0; j < NT; j++) for (let i = 0; i < NS; i++) { const a = j * (NS + 1) + i, b = a + 1, c = a + NS + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  geo.setIndex(idx); geo.setAttribute("position", new T.BufferAttribute(pos, 3)); geo.setAttribute("color", new T.BufferAttribute(col, 3));
  const land = mesh(geo, mat(0xffffff, { vertexColors: true, roughness: 0.55, side: T.DoubleSide }), g); land.castShadow = false;
  mesh(box(ZD + 0.5, 0.12, XW + 0.5, 0.05), mat(0x222a63), g, 0, -0.08, 1.1);
  const strip = mesh(new T.PlaneGeometry(ZD, XW / 2), new T.MeshBasicMaterial({ color: 0x3a4590, transparent: true, opacity: 0.55 }), g, 0, -0.015, 1.1); strip.rotation.x = -Math.PI / 2; strip.receiveShadow = false;
  const crit = new T.Line(new T.BufferGeometry(), new T.LineBasicMaterial({ color: 0xffffff })); g.add(crit);
  const dots = new T.InstancedMesh(new T.SphereGeometry(0.075, 18, 12), new T.MeshBasicMaterial({ color: 0xfff3b0 }), 40); g.add(dots); const M4 = new T.Matrix4();
  const probe = mesh(new T.SphereGeometry(0.1, 20, 14), mat(C.white, { emissive: C.white, emissiveIntensity: 0.6 }), g);
  const tl = { crit: new T.Object3D(), zero: new T.Object3D(), pole: new T.Object3D(), left: new T.Object3D(), up: new T.Object3D(), panel: new T.Object3D(), gold: new T.Object3D(), coral: new T.Object3D() }; Object.values(tl).forEach((o) => g.add(o));
  st.label("Critical line: real part ½", tl.crit, lab); const zl = st.label("A zero", tl.zero, () => lab() && tl.zero.visible); st.label("Pole at s = 1", tl.pole, () => lab() && get("t0") < 3); st.label("← real part →", tl.left, lab); st.label("Height t up the strip →", tl.up, lab);
  st.label("Gold: weighted count of primes ψ(x)", tl.gold, lab); const cl = st.label("Built from zeros", tl.coral, lab);
  let t0 = -1, tz = 0;
  function rebuild() { t0 = get("t0"); for (let j = 0; j <= NT; j++) { const t = t0 + (j / NT) * SPAN; for (let i = 0; i <= NS; i++) { const s = -0.5 + (i / NS) * 2, k = (j * (NS + 1) + i) * 3; let [re, im] = Math.abs(s - 1) + Math.abs(t) < 1e-9 ? [1e9, 0] : zeta(s, t); if (!isFinite(re) || !isFinite(im)) [re, im] = [1e9, 0]; const m = Math.hypot(re, im), h = hgt(m); pos[k] = px(t, t0); pos[k + 1] = h; pos[k + 2] = pz(s); const c = new T.Color().setHSL(((Math.atan2(im, re) / (2 * Math.PI)) + 1) % 1, 0.78, 0.26 + 0.28 * Math.min(1, h / 2)); col[k] = c.r; col[k + 1] = c.g; col[k + 2] = c.b; } }
    geo.attributes.position.needsUpdate = geo.attributes.color.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere();
    const lp: T.Vector3[] = []; for (let j = 0; j <= 400; j++) { const t = t0 + (j / 400) * SPAN, [re, im] = zeta(0.5, t); lp.push(V(px(t, t0), hgt(Math.hypot(re, im)) + 0.012, pz(0.5))); } crit.geometry.dispose(); crit.geometry = new T.BufferGeometry().setFromPoints(lp);
    const inw = zs.filter((z) => z >= t0 && z <= t0 + SPAN); dots.count = Math.min(40, inw.length); inw.slice(0, 40).forEach((z, i) => dots.setMatrixAt(i, M4.makeTranslation(px(z, t0), 0.02, pz(0.5)))); dots.instanceMatrix.needsUpdate = true;
    tl.zero.visible = inw.length > 0; if (inw.length) { tl.zero.position.set(px(inw[0], t0), 0.1, pz(0.5)); zl.textContent = "Zero at ½ + " + fix(inw[0], 2) + "i"; }
    tl.crit.position.set(ZD / 2 + 0.1, 0.3, pz(0.5)); tl.pole.position.set(px(0, t0), 2.4, pz(1)); tl.left.position.set(-ZD / 2 - 0.55, 0.1, pz(0.2)); tl.up.position.set(0, 0.05, pz(-0.5) + 0.5);
  }
  // The prime panel, a wall to the right.
  const panel = new T.Group(); panel.position.set(-3.6, 1.2, -1.6); g.add(panel); const PW = 7.2, PH = 3.1; mesh(box(PW + 0.3, PH + 0.3, 0.08, 0.06), mat(0x1b2150), panel, PW / 2, PH / 2, -0.06);
  const wall = new T.Group(); panel.add(wall);
  function plot() { empty(wall); const X = get("xmax"), K = get("zeros"), sx = PW / X, sy = PH / (X * 1.12); const line = (p: T.Vector3[], c: number, o = 1, w = 0.018) => { const v: number[] = []; for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, nx = (-dy / l) * w, ny = (dx / l) * w, ex = (dx / l) * w * 0.7, ey = (dy / l) * w * 0.7; v.push(a.x - ex + nx, a.y - ey + ny, a.z, a.x - ex - nx, a.y - ey - ny, a.z, b.x + ex + nx, b.y + ey + ny, b.z, b.x + ex + nx, b.y + ey + ny, b.z, a.x - ex - nx, a.y - ey - ny, a.z, b.x + ex - nx, b.y + ey - ny, b.z); } const q = new T.BufferGeometry(); q.setAttribute("position", new T.Float32BufferAttribute(v, 3)); const m = new T.Mesh(q, new T.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, side: T.DoubleSide })); wall.add(m); return m; };
    for (let k = 1; k <= 4; k++) { const y = (k / 4) * PH; line([V(0, y, 0), V(PW, y, 0)], 0x3a4590, 1, 0.006); }
    line([V(0, 0, 0.005), V(PW, X * sy, 0.005)], 0x8890c8, 0.6);
    // True psi(x): add ln p at every prime power.
    const st1: T.Vector3[] = [V(0, 0, 0.01)]; let psi = 0; for (let n = 2; n <= X; n++) { let m = n, p = 0; for (let q = 2; q * q <= m; q++) if (m % q === 0) { p = q; while (m % q === 0) m /= q; break; } if (!p) p = n; else if (m !== 1) p = 0; if (p) { st1.push(V(n * sx, psi * sy, 0.01)); psi += Math.log(p); st1.push(V(n * sx, psi * sy, 0.01)); } } st1.push(V(PW, psi * sy, 0.01)); line(st1, C.gold, 1, 0.03);
    const ex: T.Vector3[] = []; for (let i = 0; i <= 700; i++) { const x = 1.6 + (i / 700) * (X - 1.6), lx = Math.log(x); let y = x - Math.log(2 * Math.PI) - 0.5 * Math.log(1 - 1 / (x * x)); for (let k = 0; k < K; k++) { const g2 = zs[k], m = Math.sqrt(x), a = g2 * lx, c = Math.cos(a), s = Math.sin(a), d = 0.25 + g2 * g2; y -= (2 * m * (0.5 * c + g2 * s)) / d; } ex.push(V(x * sx, Math.max(-0.3, Math.min(PH + 0.2, y * sy)), 0.02)); } line(ex, C.sky, 1, 0.02);
    tl.gold.position.set(PW * 0.22, PH * 0.62, 0); tl.coral.position.set(PW * 0.78, PH * 0.42, 0); panel.add(tl.gold, tl.coral); cl.textContent = K ? `Blue: built from ${K} zeros` : "Blue: from no zeros, so just x";
  }
  rebuild(); plot();
  const psiTrue = (x: number) => { let s = 0; for (let n = 2; n <= x; n++) { let m = n, p = 0; for (let q = 2; q * q <= m; q++) if (m % q === 0) { p = q; while (m % q === 0) m /= q; break; } if (!p) p = n; else if (m !== 1) p = 0; if (p) s += Math.log(p); } return s; };
  return {
    frame(dt) { if (get("t0") !== t0) rebuild(); tz = (tz + dt * 2.2) % SPAN; const t = t0 + tz, [re, im] = zeta(0.5, t); probe.position.set(px(t, t0), hgt(Math.hypot(re, im)) + 0.1, pz(0.5)); probe.visible = get<boolean>("probe"); },
    read() { const t = t0 + tz, z = Zt(Math.max(1, t)), inw = zs.filter((v) => v >= t0 && v <= t0 + SPAN).length, x = get("xmax"); return [["Zeros found so far", "100, every one with real part ½"], ["Zeros in this view", String(inw)], ["Marker at", `½ + ${fix(t, 1)}i, Z(t) = ${fix(z, 3)}`], [`ψ(${x}) true / from ${get("zeros")} zeros`, `${fix(psiTrue(x), 2)} / ${fix(expl(x, get("zeros")), 2)}`]]; },
    change(id) { if (id === "zeros" || id === "xmax") plot(); },
  };
  function expl(x: number, K: number) { const lx = Math.log(x), m = Math.sqrt(x); let y = x - Math.log(2 * Math.PI) - 0.5 * Math.log(1 - 1 / (x * x)); for (let k = 0; k < K; k++) { const g2 = zs[k], a = g2 * lx; y -= (2 * m * (0.5 * Math.cos(a) + g2 * Math.sin(a))) / (0.25 + g2 * g2); } return y; }
}
