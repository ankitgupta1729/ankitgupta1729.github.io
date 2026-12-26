import * as T from "three"; import { Stage, C, mat, mesh, fix, V, empty } from "../stage"; import { pin } from "./lungs"; import type { Get, Sim } from "../types";
// A paraxial model eye with real numbers, worked in millimetres and dioptres (1 D = 1 per metre).
// Cornea 43 D at the front, a thin lens 5.6 mm behind it, fluid inside with refractive index 1.336.
// The lens power is set so that a normal eye 24 mm long focuses far things on the retina when relaxed.
// Vergence V (dioptres) changes by the power of each surface, and as light travels a distance t in a medium of index n it becomes V / (1 - tV/n).
const N = 1.336, PC = 43, TL = 0.0056, VERT = 0.012, PUP = 2; // index, cornea power, cornea to lens (m), glasses to cornea (m), pupil radius (mm)
const PL = (() => { const v1 = PC, v2 = v1 / (1 - (TL * v1) / N); return N / (0.024 - TL) - v2; })(); // about 20 D
const LEN: Record<string, number> = { normal: 24, short: 25, long: 23 };
const go = (v: number, t: number, n: number) => v / (1 - (t * v) / n); // carry a vergence forward by t metres
const back = (v: number, t: number, n: number) => v / (1 + (t * v) / n); // and backward
/** The vergence an object must have at the glasses for the eye (length L mm, lens adding a) to focus it exactly. */
const need = (L: number, a: number, G: number) => { const v1 = back(N / (L / 1000 - TL) - PL - a, TL, N), vc = v1 - PC; return back(vc, VERT, 1) - G; };
export default function (st: Stage, get: Get): Sim {
  st.view(-2.0, 1.1, 12.4, -2.25, -0.1, 0, 4, 22); const g = st.root, E = new T.Group(), shell = new T.Group(); E.rotation.z = -Math.PI / 2; E.scale.setScalar(1 / 6); E.position.x = -2; g.add(E); E.add(shell);
  // E works in millimetres: local y runs along the eye's axis from the front of the cornea, local x is the distance from the axis.
  const W = (x: number, y: number, o = V()) => o.set(-2 + y / 6, -x / 6, 0.02);
  const half = (pts: T.Vector2[], m: T.Material, to: T.Object3D = shell) => { const o = mesh(new T.LatheGeometry(pts, 72, Math.PI / 2, Math.PI), m, to); const s = new T.Shape(pts.map((p) => new T.Vector2(p.x, p.y))), s2 = new T.Shape(pts.map((p) => new T.Vector2(-p.x, p.y))); for (const q of [s, s2]) mesh(new T.ShapeGeometry(q, 2), m, o).castShadow = false; return o; };
  const side = { side: T.DoubleSide }, M = { sclera: mat(0xf3eee4, { roughness: 0.55, ...side }), choroid: mat(0x5a2230, { roughness: 0.7, ...side }), retina: mat(0xe8826a, { roughness: 0.6, ...side }), cil: mat(0x7a3b2e, { roughness: 0.6, ...side }), iris: new T.MeshPhysicalMaterial({ color: 0x6b4a2a, roughness: 0.5, clearcoat: 0.4, side: T.DoubleSide }), lens: new T.MeshPhysicalMaterial({ color: 0xdfeaff, roughness: 0.15, transparent: true, opacity: 0.55, clearcoat: 1, side: T.DoubleSide, depthWrite: false }), cornea: new T.MeshPhysicalMaterial({ color: 0xbfe0ff, roughness: 0.1, transparent: true, opacity: 0.32, clearcoat: 1, side: T.DoubleSide, depthWrite: false }), nerve: mat(0xf0d9a8, { roughness: 0.6 }) };
  let L = 24, lens: T.Mesh, spot: T.Mesh; const tags: Record<string, T.Object3D> = {}; for (const k of ["cornea", "iris", "lens", "retina", "fovea", "nerve", "cil", "glasses", "thing"]) tags[k] = pin(g, 0, 0, 0);
  const build = () => {
    empty(shell); L = LEN[get<string>("eye")]; const Lo = L + 1.3, A = (Lo - 2.6) / 1.8754, sc = Lo - A; // an ellipse through the back of the eye and the edge of the cornea
    const rim = (d: number, s: number) => { const a = A - d, b = 12 - d, k = (s - sc) / a; return b * Math.sqrt(Math.max(0, 1 - k * k)); };
    const arc = (d: number, front: number) => { const a = A - d, b = 12 - d, p: T.Vector2[] = [], end = Math.acos(Math.max(-1, (front - sc) / a)); for (let i = 0; i <= 48; i++) { const t = (i / 48) * end; p.push(new T.Vector2(b * Math.sin(t), sc + a * Math.cos(t))); } return p; };
    const layer = (d0: number, d1: number, f0: number, f1: number, m: T.Material) => half([...arc(d0, f0), ...arc(d1, f1).reverse()], m);
    layer(0, 0.7, 2.6, 3.3, M.sclera); layer(0.7, 1.05, 6.5, 6.5, M.choroid); layer(1.05, 1.35, 7, 7.2, M.retina);
    half([new T.Vector2(rim(0.7, 3.5), 3.5), new T.Vector2(rim(0.7, 3.5) - 1.7, 4.3), new T.Vector2(rim(0.7, 5.4) - 1.2, 5.4), new T.Vector2(rim(0.7, 6.6) - 0.3, 6.6), new T.Vector2(rim(0.7, 6.6), 6.6)], M.cil);
    const ir: T.Vector2[] = []; for (let i = 0; i <= 12; i++) { const t = i / 12; ir.push(new T.Vector2(PUP + 0.15 + t * (rim(0.7, 3.6) - 1.4 - PUP), 3.45 - 0.12 * Math.sin(t * Math.PI))); } for (let i = 12; i >= 0; i--) { const t = i / 12; ir.push(new T.Vector2(PUP + 0.15 + t * (rim(0.7, 3.6) - 1.4 - PUP), 3.85 + 0.05 * Math.sin(t * Math.PI))); } half(ir, M.iris);
    const co: T.Vector2[] = []; for (let i = 0; i <= 24; i++) { const r = (5.8 * i) / 24; co.push(new T.Vector2(r, 7.8 - Math.sqrt(7.8 * 7.8 - r * r))); } for (let i = 24; i >= 0; i--) { const r = (5.31 * i) / 24; co.push(new T.Vector2(r, 7.05 - Math.sqrt(6.5 * 6.5 - r * r))); } half(co, M.cornea).castShadow = false;
    const lp: T.Vector2[] = []; for (let i = 0; i <= 40; i++) { const a = -Math.PI / 2 + (i / 40) * Math.PI; lp.push(new T.Vector2(Math.max(0.001, 4.5 * Math.cos(a)), (a < 0 ? 1.6 : 2.2) * Math.sin(a))); } lens = half(lp, M.lens); lens.position.y = 5.6; lens.castShadow = false;
    // Fibres that hold the lens, from its rim to the ciliary muscle. When the muscle tightens they go slack and the lens bulges.
    const zf: T.Vector3[] = []; for (let i = -3; i <= 3; i++) for (const sg of [1, -1]) zf.push(V(sg * 4.4, 5.6 + i * 0.35, 0.05), V(sg * (rim(0.7, 4.8) - 1.5), 4.8 + i * 0.25, 0.05)); shell.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(zf), new T.LineBasicMaterial({ color: 0xf4e7c4, transparent: true, opacity: 0.8 })));
    mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(-1.5, Lo - 0.6, -1), V(-2.5, Lo + 2.5, -2), V(-4, Lo + 7, -2.5)]), 20, 1.6, 16), M.nerve, shell);
    mesh(new T.CircleGeometry(0.9, 24), mat(0xf6c84a, { emissive: 0xf6c84a, emissiveIntensity: 0.2, side: T.DoubleSide }), shell, 0, L - 0.08, 0.03).rotation.x = Math.PI / 2;
    spot = mesh(new T.SphereGeometry(1, 24, 12), new T.MeshBasicMaterial({ color: 0xfff1a8, transparent: true, opacity: 0.75, depthWrite: false }), shell, 0, L - 0.1, 0.1); spot.castShadow = false;
    W(0, 0, tags.cornea.position).add(V(-0.1, 0.9, 0)); W(-5.6, 3.6, tags.iris.position); W(0, 5.6, tags.lens.position).add(V(0, 0.95, 0)); W(-8, Lo - 4, tags.retina.position); W(0, L, tags.fovea.position).add(V(0.25, -0.15, 0)); W(-4, Lo + 6, tags.nerve.position); W(8, 5, tags.cil.position);
  };
  build();
  // Glasses, drawn in front of the eye when their power is not zero: thick in the middle to converge light (+), thick at the edge to spread it (−).
  const gl = new T.Group(); g.add(gl); gl.position.x = -2 - (VERT * 1000) / 6; tags.glasses.position.set(gl.position.x, 1.35, 0);
  const shapeGlasses = (G: number) => { empty(gl); gl.visible = Math.abs(G) > 0.01; if (!gl.visible) return; const R = 1.15, tc = 0.1 + Math.max(0, G) * 0.05, te = 0.1 + Math.max(0, -G) * 0.05, p: T.Vector2[] = []; const f = (r: number) => tc / 2 + ((te - tc) / 2) * (r / R) ** 2; for (let i = 0; i <= 20; i++) p.push(new T.Vector2((R * i) / 20 + 0.001, -f((R * i) / 20))); for (let i = 20; i >= 0; i--) p.push(new T.Vector2((R * i) / 20 + 0.001, f((R * i) / 20))); const o = mesh(new T.LatheGeometry(p, 48), new T.MeshPhysicalMaterial({ color: 0xd6f0ff, roughness: 0.05, transparent: true, opacity: 0.4, clearcoat: 1, depthWrite: false }), gl); o.rotation.z = -Math.PI / 2; o.castShadow = false; mesh(new T.TorusGeometry(R + 0.03, 0.04, 8, 48), mat(C.dark, { roughness: 0.4 }), gl).rotation.y = Math.PI / 2; };
  shapeGlasses(get("glasses"));
  // The thing being looked at. Its distance is squeezed so that both 10 cm and 6 m fit on the screen.
  const thing = mesh(new T.SphereGeometry(0.13, 24, 16), new T.MeshBasicMaterial({ color: C.gold }), g), stem = mesh(new T.CylinderGeometry(0.03, 0.03, 1.4, 10), mat(C.steel), g); thing.castShadow = false;
  const place = () => { const x = -4.8 - (2.8 * Math.log(get("dist") / 0.1)) / Math.log(60); thing.position.set(x, 0, 0.02); stem.position.set(x, -0.77, 0); tags.thing.position.set(x, 0.25, 0); }; place();
  const NR = 9, SEG = 4, ray = new T.InstancedMesh(new T.CylinderGeometry(0.014, 0.014, 1, 6), new T.MeshBasicMaterial({ color: 0xffd36e, transparent: true, opacity: 0.85 }), NR * SEG); ray.frustumCulled = false; g.add(ray);
  const lb = (t: string, k: string, on: () => boolean = () => true) => st.label(t, tags[k], () => get<boolean>("labels") && on());
  lb("Cornea: does most of the bending", "cornea"); lb("Iris, with the pupil", "iris"); lb("Lens: changes shape", "lens"); lb("Retina", "retina"); lb("Fovea: sharpest spot", "fovea"); lb("Optic nerve", "nerve"); lb("Ciliary muscle", "cil"); lb("Glasses", "glasses", () => gl.visible); lb("Thing you look at (distance not to scale)", "thing");
  // Focus: the lens adds as much power as it can (up to its range for this age) to bring the image onto the retina.
  const amp = () => Math.max(0.5, 18.5 - 0.3 * get("age")); // Hofstetter's average amplitude of accommodation
  const solve = () => { const G = get("glasses"), d = Math.max(0.05, get("dist") - VERT), vg = -1 / d, want = need(L, 0, G), A = amp(); // vergence needed with the lens relaxed
    // need() falls as the lens adds power. Find the lens power that matches this object, then keep it within 0..A.
    let a = 0; { let lo = 0, hi = 40; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (need(L, m, G) > vg) lo = m; else hi = m; } a = (lo + hi) / 2; } if (vg > want) a = 0; a = Math.min(A, Math.max(0, a));
    const vc = go(vg + G, VERT, 1) + PC, v2 = go(vc, TL, N) + PL + a, img = TL * 1000 + (1000 * N) / v2, err = v2 - N / (L / 1000 - TL);
    const near = need(L, A, G), far = want; return { a, A, vc, w: vg + G, v2, img, err, near, far, G, rx: need(L, 0, 0) }; };
  let s = solve(), shown = s.a; const P0 = V(), P1 = V(), P2 = V(), P3 = V(), P4 = V(), Q = new T.Object3D();
  const seg = (i: number, a: T.Vector3, b: T.Vector3) => { const d = P0.subVectors(b, a), l = d.length() || 1e-6; Q.position.copy(a).addScaledVector(d, 0.5); Q.scale.set(1, l, 1); Q.quaternion.setFromUnitVectors(UP, d.multiplyScalar(1 / l)); Q.updateMatrix(); ray.setMatrixAt(i, Q.matrix); };
  const UP = V(0, 1, 0);
  return {
    frame(dt) {
      shown = dt === 0 ? s.a : shown + (s.a - shown) * Math.min(1, dt * 5); lens.scale.set(1 - shown * 0.006, 1 + shown * 0.035, 1 - shown * 0.006); // the lens thickens as it adds power (drawn a little larger than life)
      // Ray heights: chosen at the cornea, worked backwards to the glasses, then forwards through the eye with the lens power shown now.
      const vc = s.vc, v2 = go(vc, TL, N) + PL + shown, fi = (1000 * N) / v2, Lr = L - 0.05; let blur = 0;
      for (let k = 0; k < NR; k++) { const h = PUP * 0.95 * (k / (NR - 1) * 2 - 1), hg = h / (1 - VERT * s.w), h2 = h * (1 - (TL * vc) / N), sl = -h2 / fi; let y = Lr; for (let j = 0; j < 4; j++) { const x = h2 + sl * (y - 5.6); y = Lr - (x * x) / 26; } const hr = h2 + sl * (y - 5.6); blur = Math.max(blur, Math.abs(hr));
        P1.copy(thing.position); W(h, 0, P3); if (gl.visible) P2.set(gl.position.x, -hg / 6, 0.02); else P2.lerpVectors(P1, P3, 0.5); W(h2, 5.6, P4); seg(k * SEG, P1, P2); seg(k * SEG + 1, P2, P3); seg(k * SEG + 2, P3, P4); seg(k * SEG + 3, P4, W(hr, y, P0.clone())); }
      ray.instanceMatrix.needsUpdate = true; spot.scale.set(Math.max(0.12, blur), 0.08, Math.max(0.12, blur) * 0.3);
    },
    change(id) { if (id === "eye") build(); if (id === "glasses") shapeGlasses(get("glasses")); if (id === "dist") place(); s = solve(); },
    read() { const { a, A, err, near, far, rx } = s, cm = (v: number) => { const d = -1 / v + VERT; return d >= 1 ? fix(d, 1) + " m" : Math.round(d * 100) + " cm"; }, e = Math.abs(err), state = e < 0.25 ? "Sharp" : e < 0.75 ? "A little blurred" : "Blurred";
      const where = e < 0.25 ? "" : err > 0 ? ": the image forms in front of the retina" : ": the image would form behind the retina";
      const range = near >= 0 ? "Nothing is sharp, even far away" : (far > -0.01 ? "From " + cm(near) + " to far away" : "From " + cm(near) + " to " + cm(far));
      const r4 = Math.round(rx * 4) / 4; return [["Focus", state + where], ["Lens adds", fix(a, 1) + " D of the " + fix(A, 1) + " D it can add at this age"], ["Sharp range", range], ["Glasses this eye needs for far", Math.abs(r4) < 0.125 ? "None" : (r4 > 0 ? "+" : "−") + fix(Math.abs(r4), 2) + " D"]]; },
  };
}
