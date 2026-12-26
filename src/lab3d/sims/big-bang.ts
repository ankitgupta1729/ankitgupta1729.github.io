import * as T from "three"; import { Stage, C, fix, V } from "../stage"; import type { Get, Sim } from "../types"; import { blackbody } from "./star-life";
// Expansion of space with Planck 2018 numbers. Galaxies keep their places on a grid (comoving coordinates); the grid stretches by the
// scale factor a. Age is the integral t(a) = ∫ da / (a H(a)), with H = H0 √(Ωr/a⁴ + Ωm/a³ + ΩΛ). The afterglow cools as T = 2.7255 K / a.
const H0 = 67.4, Om = 0.315, Or = 9.1e-5, OL = 1 - Om - Or, HUB = 977.8 / H0; // Hubble time in billions of years
const E = (a: number) => Math.sqrt(Or / a ** 4 + Om / a ** 3 + OL);
export const ageGyr = (a: number) => { const n = 800; let s = 0; for (let i = 0; i <= n; i++) { const x = (i / n) * Math.sqrt(a), aa = x * x, f = i === 0 ? 0 : (2 * x) / (aa * E(aa)), w = i === 0 || i === n ? 1 : i % 2 ? 4 : 2; s += w * f; } return ((s * Math.sqrt(a)) / n / 3) * HUB; };
const GRID = 3, D = 1.0, MARK = V(3, 0, 0); // grid nodes from -3 to 3; the marked galaxy is 3 squares away
export default function (st: Stage, get: Get): Sim {
  st.view(6.4, 4.6, 9.4, 0.8, 0, 0, 3, 40); const g = st.root; st.scene.background = new T.Color(0x000000); st.sun.intensity = 0.3; const fog = new T.FogExp2(0x000000, 0); st.scene.fog = fog;
  const lines = new T.Group(); g.add(lines); const lp: number[] = []; for (let i = -GRID; i <= GRID; i++) for (let j = -2; j <= 2; j++) { lp.push(-GRID, j, i, GRID, j, i, i, j, -GRID, i, j, GRID); if (Math.abs(i) <= 2) for (let k = -GRID; k <= GRID; k++) if (i === j || true) { } } for (let i = -GRID; i <= GRID; i++) for (let k = -GRID; k <= GRID; k++) lp.push(i, -2, k, i, 2, k);
  const lg = new T.BufferGeometry(); lg.setAttribute("position", new T.Float32BufferAttribute(lp, 3)); const lm = new T.LineBasicMaterial({ color: 0x4a5ab0, transparent: true, opacity: 0.32 }); lines.add(new T.LineSegments(lg, lm));
  // Galaxies: one near each grid crossing. They don't grow, because gravity holds each one together.
  const nodes: T.Vector3[] = []; for (let x = -GRID; x <= GRID; x++) for (let y = -2; y <= 2; y++) for (let z = -GRID; z <= GRID; z++) { const home = (x === 0 && y === 0 && z === 0) || (x === 3 && y === 0 && z === 0); nodes.push(V(x, y, z).add(home ? V() : V().randomDirection().multiplyScalar(0.22 * Math.random()))); }
  const gm = new T.InstancedMesh(new T.SphereGeometry(1, 16, 8), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 1, fog: false }), nodes.length), cc = new T.Color(), tilt = nodes.map(() => new T.Quaternion().setFromEuler(new T.Euler(Math.random() * 3, Math.random() * 3, 0))); nodes.forEach((_, i) => gm.setColorAt(i, cc.setHSL(Math.random() < 0.6 ? 0.6 : 0.09, 0.5, 0.75))); g.add(gm);
  const glowT = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 64; const x = cv.getContext("2d")!, q = x.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, "rgba(255,255,255,.9)"); q.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(cv); })();
  const pts = new T.Points(new T.BufferGeometry(), new T.PointsMaterial({ size: 0.5, map: glowT, transparent: true, blending: T.AdditiveBlending, depthWrite: false, color: 0xaab8ff, fog: false })); pts.geometry.setAttribute("position", new T.BufferAttribute(new Float32Array(nodes.length * 3), 3)); g.add(pts);
  // Gas between the galaxies: glowing plasma while hot, then dark, then thin gas once galaxies have formed.
  const hp: number[] = []; for (let i = 0; i < 2600; i++) hp.push((Math.random() * 2 - 1) * GRID, (Math.random() * 2 - 1) * 2, (Math.random() * 2 - 1) * GRID); const haze = new T.Points(new T.BufferGeometry(), new T.PointsMaterial({ size: 0.16, map: glowT, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false })); haze.geometry.setAttribute("position", new T.Float32BufferAttribute(hp, 3)); g.add(haze);
  const us = new T.Object3D(), them = new T.Object3D(), mid = new T.Object3D(); g.add(us, them, mid);
  const ring = (c: number) => { const m = new T.Mesh(new T.TorusGeometry(0.2, 0.012, 8, 48), new T.MeshBasicMaterial({ color: c, fog: false })); g.add(m); return m; }, r1 = ring(C.gold), r2 = ring(C.coral);
  // The afterglow's light between the two: always the same number of waves, so each wave stretches with space.
  const wave = new T.Line(new T.BufferGeometry().setFromPoints(Array.from({ length: 400 }, () => V())), new T.LineBasicMaterial({ color: 0xffffff, fog: false })); g.add(wave);
  const on = () => get<boolean>("labels"); st.label("Our galaxy", us, on); st.label("Marked galaxy", them, on); const wl = st.label("", mid, on);
  const A = () => 10 ** get("size"); let t = 0, s = 1;
  const place = () => {
    const a = A(), Tk = 2.7255 / a, ref = get<string>("from") === "us" ? V() : MARK; s = a ** 0.22; const o = V(0.8, 0, 0).sub(ref.clone().multiplyScalar(0)); lines.scale.setScalar(s); lines.position.copy(ref).multiplyScalar(-s).add(ref);
    const born = Math.min(1, Math.max(0, (Math.log10(a) + 1.5) / 0.7)), m = new T.Matrix4(), p = pts.geometry.attributes.position as T.BufferAttribute;
    nodes.forEach((n, i) => { const q = V().subVectors(n, ref).multiplyScalar(s).add(ref).add(o.clone().multiplyScalar(0)); m.compose(q, tilt[i], V(0.075, 0.016, 0.075).multiplyScalar(Math.max(0.001, born))); gm.setMatrixAt(i, m); p.setXYZ(i, q.x, q.y, q.z); }); gm.instanceMatrix.needsUpdate = true; p.needsUpdate = true; gm.visible = pts.visible = born > 0; (pts.material as T.PointsMaterial).opacity = born * 0.8;
    const P = (n: T.Vector3) => V().subVectors(n, ref).multiplyScalar(s).add(ref); us.position.copy(P(nodes[nodes.findIndex((n) => n.lengthSq() === 0)])); them.position.copy(P(MARK)); r1.position.copy(us.position); r2.position.copy(them.position); r1.lookAt(st.camera.position); r2.lookAt(st.camera.position); mid.position.lerpVectors(us.position, them.position, 0.5).y += 0.25;
    const w = wave.geometry.attributes.position as T.BufferAttribute; for (let i = 0; i < 400; i++) { const f = i / 399; w.setXYZ(i, us.position.x + (them.position.x - us.position.x) * f, Math.sin(f * 9 * Math.PI * 2) * 0.12 * Math.min(1, s * 1.5), 0); } w.needsUpdate = true; wave.geometry.computeBoundingSphere();
    // Colour: the afterglow's black-body colour while it still glows visibly; dull red, then invisible, as it cools.
    const lam = 2.898e-3 / Tk; (wave.material as T.LineBasicMaterial).color.copy(Tk > 1000 ? blackbody(Math.max(Tk, 1000), cc) : cc.setRGB(0.45, 0.45, 0.55)); wl.textContent = lam < 1e-6 ? "Afterglow light: " + fix(lam * 1e9, 0) + " nm" : lam < 1e-3 ? "Afterglow light: " + fix(lam * 1e6, lam < 1e-5 ? 1 : 0) + " µm, infrared" : "Afterglow light: " + fix(lam * 1e3, 1) + " mm, microwaves";
    const hot = Tk > 2970; (st.scene.background as T.Color).copy(hot ? blackbody(Tk, cc).multiplyScalar(Math.min(1, (Tk - 2970) / 3000) * 0.35 + 0.45) : cc.setRGB(0, 0, 0)); fog.color.copy(st.scene.background as T.Color); fog.density = hot ? 0.1 : 0; lm.opacity = hot ? 0.2 : 0.32;
    haze.scale.setScalar(s); haze.position.copy(ref).multiplyScalar(1 - s); const hm = haze.material as T.PointsMaterial; if (Tk > 1500) { hm.color.copy(blackbody(Math.max(Tk, 1000), cc)); hm.opacity = Math.min(1, 0.35 + (Tk - 1500) / 4000); } else { hm.color.setRGB(0.42, 0.46, 0.66); hm.opacity = 0.55 * (1 - born) + 0.12; }
  }; place();
  return {
    change() { place(); },
    frame(dt) { t += dt; if (dt) { r1.lookAt(st.camera.position); r2.lookAt(st.camera.position); } },
    read() { const a = A(), z = 1 / a - 1, age = ageGyr(a), Tk = 2.7255 / a, d = a * 3 * 4.6, yr = (g: number) => (g >= 1 ? fix(g, 2) + " billion years" : g >= 0.001 ? fix(g * 1000, 0) + " million years" : fix(g * 1e6, 0) + " thousand years");
      const now = Tk > 2970 ? "Glowing hot plasma: light can't get through" : z > 30 ? "Dark ages: the first atoms, no stars yet" : z > 6 ? "First stars and galaxies light up" : a < 0.612 ? "Galaxies grow; gravity slows the expansion" : a < 0.995 ? "Dark energy speeds the expansion up" : a < 1.005 ? "Today" : "The future: faster and faster";
      return [["Age of the universe", yr(age)], ["Size compared with today", a < 0.01 ? "1/" + fix(1 / a, 0) : fix(a, 3) + " (redshift " + fix(Math.max(z, -0.999), z > 10 ? 0 : 2) + ")"], ["Afterglow temperature", fix(Tk, Tk < 10 ? 2 : 0) + " K"], ["Distance to marked galaxy", fix(d, 2) + " billion light years"], ["What is happening", now]]; },
  };
}
