import * as T from "three"; import { Stage, C, mat, mesh, fix, V, TAU } from "../stage"; import type { Get, Sim } from "../types";
// A light wave travelling along +x: the electric field E and the magnetic field B, at right angles to each other and to the direction of
// travel, rise and fall together. The wavelength on screen is squashed (a power law) so that radio waves and gamma rays both fit;
// the numbers in the readings use the true wavelength. A polarising filter passes only the part of E along its axis (Malus's law).
const H = 6.62607015e-34, CL = 299792458, EV = 1.602176634e-19, X0 = -6, X1 = 6, N = 200, LO = -12, HI = 3;
const BANDS: [string, number, number, number][] = [["Gamma rays", -14, -11, 0xb08cff], ["X-rays", -11, -8, 0x7f8cff], ["Ultraviolet", -8, Math.log10(380e-9), 0x9b6bff], ["Visible light", Math.log10(380e-9), Math.log10(750e-9), 0xffffff], ["Infrared", Math.log10(750e-9), -3, 0xff6f52], ["Microwaves", -3, 0, 0xf2b84b], ["Radio waves", 0, 5, 0x4fc38a]];
// Approximate colour of light of a given wavelength in nm (a common piecewise fit), as an sRGB colour.
function spectral(nm: number) { let r = 0, g = 0, b = 0; if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = (510 - nm) / 20; } else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else r = 1; const f = nm < 420 ? 0.35 + (0.65 * (nm - 380)) / 40 : nm > 700 ? 0.35 + (0.65 * (750 - nm)) / 50 : 1; return new T.Color().setRGB(Math.max(0, r * f), Math.max(0, g * f), Math.max(0, b * f), T.SRGBColorSpace); }
const band = (L: number) => BANDS.find((b) => L >= b[1] && L < b[2]) ?? (L < -11 ? BANDS[0] : BANDS[6]);
const si = (v: number, u: string) => { const P: [number, string][] = [[1e24, "Y"], [1e21, "Z"], [1e18, "E"], [1e15, "P"], [1e12, "T"], [1e9, "G"], [1e6, "M"], [1e3, "k"], [1, ""], [1e-3, "m"], [1e-6, "µ"], [1e-9, "n"], [1e-12, "p"], [1e-15, "f"], [1e-18, "a"], [1e-21, "z"]]; const p = P.find(([k]) => v >= k * 0.9995) ?? P[P.length - 1]; const x = v / p[0]; return (x < 10 ? fix(x, 2) : x < 100 ? fix(x, 1) : fix(x, 0)) + " " + p[1] + u; };
export default function (st: Stage, get: Get): Sim {
  st.view(3.5, 3.4, 12.5, 0, 0.1, 0, 4, 30); const g = st.root; st.scene.background = new T.Color(0x0b0f2a);
  // One arrow shape, copied along the axis for each field.
  const arrowGeo = (() => { const s = new T.CylinderGeometry(0.018, 0.018, 1, 8); s.translate(0, 0.5, 0); return s; })(), headGeo = new T.ConeGeometry(0.05, 0.13, 10).translate(0, -0.065, 0);
  const mE = mat(C.coral, { emissive: C.coral, emissiveIntensity: 0.35 }), mB = mat(C.sky, { emissive: C.sky, emissiveIntensity: 0.3 });
  const shaftE = new T.InstancedMesh(arrowGeo, mE, N), headE = new T.InstancedMesh(headGeo, mE, N), shaftB = new T.InstancedMesh(arrowGeo, mB, N), headB = new T.InstancedMesh(headGeo, mB, N); g.add(shaftE, headE, shaftB, headB);
  const tip = (c: number) => { const l = new T.Line(new T.BufferGeometry().setFromPoints(Array.from({ length: 600 }, () => V())), new T.LineBasicMaterial({ color: c })); l.frustumCulled = false; g.add(l); return l; };
  const tipE = tip(C.coral), tipB = tip(C.sky);
  // Glowing ribbon of the light's own colour, drawn under the E curve.
  const glowLine = tip(0xffffff); (glowLine.material as T.LineBasicMaterial).transparent = true;
  mesh(new T.CylinderGeometry(0.012, 0.012, X1 - X0 + 0.8, 8), mat(0x8890b0), g, 0, 0, 0).rotation.z = Math.PI / 2;
  const dirA = mesh(new T.ConeGeometry(0.08, 0.25, 16), mat(0xdfe3f0), g, X1 + 0.5, 0, 0); dirA.rotation.z = -Math.PI / 2;
  // The source: a small glowing ball.
  const srcM = new T.MeshBasicMaterial({ color: 0xffffff }), src = mesh(new T.SphereGeometry(0.22, 24, 16), srcM, g, X0 - 0.4, 0, 0); src.castShadow = false;
  const glowT = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 64; const x = cv.getContext("2d")!, q = x.createRadialGradient(32, 32, 2, 32, 32, 32); q.addColorStop(0, "rgba(255,255,255,.9)"); q.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(cv); })();
  const halo = new T.Sprite(new T.SpriteMaterial({ map: glowT, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); halo.scale.setScalar(1.4); src.add(halo);
  // A bracket marking one wavelength.
  const brk = new T.Group(); g.add(brk); const bm = mat(0xf4f5fb); const bar = mesh(new T.BoxGeometry(1, 0.025, 0.025), bm, brk); const t0 = mesh(new T.BoxGeometry(0.025, 0.22, 0.025), bm, brk), t1 = mesh(new T.BoxGeometry(0.025, 0.22, 0.025), bm, brk); const brkTag = new T.Object3D(); brk.add(brkTag);
  // The polarising filter: a dark frame with fine lines along its axis.
  const filt = new T.Group(); filt.position.x = 1.6; g.add(filt); mesh(new T.TorusGeometry(1.45, 0.06, 10, 64), mat(0x3a4062, { metalness: 0.5, roughness: 0.4 }), filt).rotation.y = Math.PI / 2;
  const disc = new T.Mesh(new T.CircleGeometry(1.42, 64), new T.MeshStandardMaterial({ color: 0x55607a, transparent: true, opacity: 0.28, side: T.DoubleSide, depthWrite: false })); disc.rotation.y = Math.PI / 2; filt.add(disc);
  const slits = new T.Group(); filt.add(slits); mesh(new T.BoxGeometry(0.03, 2.84, 0.05), mat(C.gold, { emissive: C.gold, emissiveIntensity: 0.4 }), slits); for (let i = -6; i <= 6; i++) { if (!i) continue; const z = i * 0.2, l = 2 * Math.sqrt(Math.max(0, 1.42 ** 2 - z * z)); const s = mesh(new T.BoxGeometry(0.01, l, 0.012), mat(0x9aa4c0), slits, 0, 0, z); s.castShadow = false; }
  // The spectrum: a bar from radio (left) to gamma rays (right), with a marker.
  const sb = new T.Group(); sb.position.set(0, -2.45, 0); g.add(sb); const SW = 11, sx = (L: number) => SW / 2 - ((L - LO) / (HI - LO)) * SW;
  { const segs = 300, geo = new T.BoxGeometry(SW, 0.22, 0.22, segs, 1, 1), p = geo.attributes.position as T.BufferAttribute, col: number[] = []; for (let i = 0; i < p.count; i++) { const L = LO + ((SW / 2 - p.getX(i)) / SW) * (HI - LO), b = band(L), c = b[0] === "Visible light" ? spectral(380 + ((L - b[1]) / (b[2] - b[1])) * 370) : new T.Color(b[3]).multiplyScalar(0.55); col.push(c.r, c.g, c.b); } geo.setAttribute("color", new T.Float32BufferAttribute(col, 3)); mesh(geo, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, emissive: 0x222222 }), sb); }
  const pin = mesh(new T.ConeGeometry(0.11, 0.3, 16), mat(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.4 }), sb); pin.rotation.z = Math.PI;
  const on = () => get<boolean>("labels");
  st.label("Electric field", (() => { const o = new T.Object3D(); o.position.set(-4.6, 1.3, 0); g.add(o); return o; })(), on); st.label("Magnetic field", (() => { const o = new T.Object3D(); o.position.set(X0 + 0.7, -0.35, 1.3); g.add(o); return o; })(), on);
  st.label("Moves at the speed of light", dirA, on); const brkL = st.label("One wavelength", brkTag, on); st.label("Polarising filter: passes only the gold direction", (() => { const o = new T.Object3D(); o.position.set(0, 1.6, 0); filt.add(o); return o; })(), () => on() && get<boolean>("filter"));
  for (const b of BANDS) { if (b[2] <= LO || b[1] >= HI) continue; const o = new T.Object3D(); o.position.set(sx(b[0] === "Ultraviolet" ? -7.7 : (Math.max(b[1], LO) + Math.min(b[2], HI)) / 2), b[0] === "Visible light" ? -0.62 : -0.38, 0); sb.add(o); st.label(b[0].replace(" light", "").replace(" waves", "").replace(" rays", ""), o, on, true); }
  const M4 = new T.Matrix4(), Q = new T.Quaternion(), UP = V(0, 1, 0), D = V(), P = V();
  let ph = 0;
  const L = () => get("lambda"), lamV = () => 0.5 * 16 ** ((L() - LO) / (HI - LO));
  // E at position x (before or after the filter), as a vector in the y–z plane.
  const field = (x: number, out: T.Vector3) => { const k = TAU / lamV(), a = k * x - ph, pol = get<string>("pol"); if (pol === "vertical") out.set(0, Math.cos(a), 0); else if (pol === "horizontal") out.set(0, 0, Math.cos(a)); else out.set(0, Math.cos(a), Math.sin(a)).multiplyScalar(Math.SQRT1_2 * 1.2); if (get<boolean>("filter") && x > filt.position.x) { const t = get("angle") * Math.PI / 180, ax = V(0, Math.cos(t), Math.sin(t)); out.copy(ax.multiplyScalar(out.dot(ax))); } return out.multiplyScalar(1.15); };
  const put = (sh: T.InstancedMesh, hd: T.InstancedMesh, i: number, x: number, v: T.Vector3) => { const l = v.length(); P.set(x, 0, 0); if (l < 0.02) { M4.makeScale(0, 0, 0); sh.setMatrixAt(i, M4); hd.setMatrixAt(i, M4); return; } D.copy(v).multiplyScalar(1 / l); Q.setFromUnitVectors(UP, D); M4.compose(P, Q, V(1, Math.max(0.001, l - 0.1), 1)); sh.setMatrixAt(i, M4); M4.compose(P.clone().addScaledVector(D, l), Q, V(1, 1, 1).multiplyScalar(Math.min(1, l / 0.25))); hd.setMatrixAt(i, M4); };
  const E = V(), B = V();
  const draw = () => {
    for (let i = 0; i < N; i++) { const x = X0 + ((X1 - X0) * i) / (N - 1); field(x, E); B.set(0, -E.z, E.y); put(shaftE, headE, i, x, E); put(shaftB, headB, i, x, B); }
    for (const m of [shaftE, headE, shaftB, headB]) m.instanceMatrix.needsUpdate = true;
    const pe = tipE.geometry.attributes.position as T.BufferAttribute, pb = tipB.geometry.attributes.position as T.BufferAttribute, pg = glowLine.geometry.attributes.position as T.BufferAttribute;
    for (let i = 0; i < 600; i++) { const x = X0 + ((X1 - X0) * i) / 599; field(x, E); pe.setXYZ(i, x, E.y, E.z); pb.setXYZ(i, x, -E.z, E.y); pg.setXYZ(i, x, E.y * 0.985, E.z * 0.985); } pe.needsUpdate = pb.needsUpdate = pg.needsUpdate = true;
  };
  const style = () => {
    const l = L(), b = band(l), nm = 10 ** l * 1e9, col = b[0] === "Visible light" ? spectral(nm) : new T.Color(b[3]); srcM.color.copy(col); (halo.material as T.SpriteMaterial).color.copy(col); (glowLine.material as T.LineBasicMaterial).color.copy(col);
    const lv = lamV(); brk.position.set(-2.2, 1.75, 0); bar.scale.x = lv; t0.position.x = -lv / 2; t1.position.x = lv / 2; brk.visible = lv < 10; brkTag.position.set(0, 0.12, 0);
    const w = 10 ** l; brkL.textContent = "One wavelength: " + (w >= 1 ? si(w, "m") : si(w, "m")) + (lv > 1 ? " (not to scale)" : "");
    pin.position.set(sx(Math.min(HI, Math.max(LO, l))), 0.32, 0); const f = get<boolean>("filter"); filt.visible = f; slits.rotation.x = get("angle") * Math.PI / 180;
  };
  style(); draw();
  return {
    frame(dt) { if (dt) { ph += dt * TAU * 1.6 / lamV(); if (ph > 1e6) ph = 0; } draw(); },
    change() { style(); draw(); },
    read() {
      const w = 10 ** L(), f = CL / w, e = (H * f) / EV, b = band(L()), pol = get<string>("pol"), t = get("angle") * Math.PI / 180, cross = pol === "circular" ? 0.5 : Math.cos(t - (pol === "vertical" ? 0 : Math.PI / 2)) ** 2;
      return [["Kind of light", b[0] + (b[0] === "Visible light" ? ", " + (w * 1e9 < 450 ? "violet" : w * 1e9 < 495 ? "blue" : w * 1e9 < 570 ? "green" : w * 1e9 < 590 ? "yellow" : w * 1e9 < 620 ? "orange" : "red") : "")], ["Wavelength", si(w, "m")], ["Frequency, f = c / λ", si(f, "Hz")], ["Energy of one photon, E = h f", (e >= 0.01 && e < 1e4 ? fix(e, e < 10 ? 3 : 1) + " eV" : si(e, "eV")) + " (" + (H * f).toExponential(2).replace("e", " × 10^").replace("+", "") + " J)"], ["Light passing the filter", get<boolean>("filter") ? Math.round(cross * 100) + "%" : "no filter"]];
    },
  };
}
