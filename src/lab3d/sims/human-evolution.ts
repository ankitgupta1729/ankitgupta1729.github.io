import * as T from "three"; import { Stage, C, mat, mesh, V, empty } from "../stage"; import type { Get, Sim } from "../types"; import { boneGeo, place, lerp, clamp } from "./fish-to-land";
// Skulls of human relatives on a branching tree, two skulls side by side, and how walking upright reshaped the skeleton.
// A skull is described by a few numbers: brain volume (cc), vault width and height relative to length, forehead (0 sloping, 1 upright),
// brow ridge, occipital bun, how far the face juts forward, face size, chin, jaw size and how high the vault is widest.
export type Sk = { vol: number; rw: number; rh: number; fore: number; brow: number; occ: number; prog: number; face: number; chin: number; jaw: number; top: number };
export const HOM = [
  { id: "afar", name: "Australopithecus afarensis", short: "A. afarensis", from: 3.9, to: 2.9, when: "About 3.9 to 2.9 million years ago", brain: "About 380 to 550 cc", where: "East Africa", x: -0.9, col: C.coral, sk: { vol: 450, rw: 0.8, rh: 0.66, fore: 0, brow: 0.5, occ: 0, prog: 1, face: 0.95, chin: 0, jaw: 1.15, top: 0 } },
  { id: "habilis", name: "Homo habilis", short: "H. habilis", from: 2.4, to: 1.4, when: "About 2.4 to 1.4 million years ago", brain: "About 500 to 800 cc", where: "East and southern Africa", x: -0.05, col: C.gold, sk: { vol: 610, rw: 0.8, rh: 0.66, fore: 0.3, brow: 0.35, occ: 0, prog: 0.6, face: 0.85, chin: 0, jaw: 0.95, top: 0.2 } },
  { id: "erectus", name: "Homo erectus", short: "H. erectus", from: 1.9, to: 0.11, when: "About 1.9 million to 110,000 years ago", brain: "About 550 to 1,250 cc", where: "Africa and Asia", x: 1.4, col: C.green, sk: { vol: 900, rw: 0.76, rh: 0.55, fore: 0.12, brow: 1, occ: 0.2, prog: 0.5, face: 0.95, chin: 0, jaw: 1, top: -0.4 } },
  { id: "heid", name: "Homo heidelbergensis", short: "H. heidelbergensis", from: 0.7, to: 0.2, when: "About 700,000 to 200,000 years ago", brain: "About 1,100 to 1,400 cc", where: "Africa and Europe (the name is debated)", x: -0.55, col: C.violet, sk: { vol: 1250, rw: 0.77, rh: 0.62, fore: 0.35, brow: 0.85, occ: 0.15, prog: 0.4, face: 1, chin: 0, jaw: 1, top: 0 } },
  { id: "nean", name: "Neanderthals (Homo neanderthalensis)", short: "Neanderthal", from: 0.4, to: 0.04, when: "About 400,000 to 40,000 years ago", brain: "About 1,200 to 1,750 cc", where: "Europe, western and central Asia", x: -1.6, col: C.sky, sk: { vol: 1450, rw: 0.76, rh: 0.58, fore: 0.35, brow: 0.8, occ: 1, prog: 0.55, face: 1.05, chin: 0.15, jaw: 1, top: 0.2 } },
  { id: "sap", name: "Homo sapiens (us)", short: "H. sapiens", from: 0.3, to: 0, when: "About 300,000 years ago to today", brain: "About 1,100 to 1,700 cc (average about 1,350)", where: "Africa, then the whole world", x: 0.4, col: C.blue, sk: { vol: 1350, rw: 0.78, rh: 0.75, fore: 1, brow: 0.1, occ: 0, prog: 0, face: 0.85, chin: 1, jaw: 0.85, top: 0.5 } },
  { id: "flor", name: "Homo floresiensis", short: "H. floresiensis", from: 0.1, to: 0.06, when: "About 100,000 to 60,000 years ago (bones)", brain: "About 400 cc (from one skull)", where: "Flores island, Indonesia", x: 2.4, col: C.red, sk: { vol: 426, rw: 0.82, rh: 0.62, fore: 0.3, brow: 0.5, occ: 0, prog: 0.35, face: 0.7, chin: 0, jaw: 0.8, top: 0 } },
];
const CHIMP: Sk = { vol: 390, rw: 0.75, rh: 0.6, fore: 0, brow: 0.9, occ: 0, prog: 1.4, face: 1, chin: 0, jaw: 1.25, top: 0 };
// Possible family links: parent, child. Several are debated.
const LINKS: [string, string][] = [["afar", "habilis"], ["habilis", "erectus"], ["erectus", "heid"], ["erectus", "flor"], ["heid", "nean"], ["heid", "sap"]];
const ty = (t: number) => 3.25 - 1.55 * Math.sqrt(t);
const fmt = (t: number) => t >= 1 ? `${t.toFixed(t >= 2 ? 1 : 2)} million years ago` : t < 0.005 ? "Today" : `${(Math.round(t * 1000 / (t < 0.1 ? 1 : 10)) * (t < 0.1 ? 1 : 10)).toLocaleString("en-GB")},000 years ago`;
const cc = (s: { sk: Sk }) => s.sk.vol;

/** Builds a stylised skull; its origin is the middle of the braincase, the face points along +x.
 *  The cranium is one smooth surface: for each direction from the centre it takes a soft maximum of several ellipsoids
 *  (braincase, base, face, upper jaw, cheeks), then smooths the result so that they flow into each other like bone. */
export function skull(p: Sk, bone: T.Material, dark: T.Material) {
  const g = new T.Group(), L = Math.cbrt(((p.vol / 1350) * 0.525) / (p.rw * p.rh)), W = L * p.rw, H = L * p.rh, fs = p.face * 1.08;
  const xn = L / 2 - 0.035 + p.prog * 0.05 + p.brow * 0.025, yn = -0.06 - 0.05 * (1 - p.rh / 0.75);
  type E = [T.Vector3, T.Vector3];
  const vault: E = [V(0, 0, 0), V(L / 2, H / 2, W / 2)], base: E = [V(-0.04 * L, -0.12 * H, 0), V(0.36 * L, 0.32 * H, 0.42 * W)];
  const fc = V(xn - 0.13 * fs, yn - 0.15 * fs, 0), fr = V(0.15 * fs, 0.19 * fs, 0.25 * fs), mc = V(xn - 0.1 * fs + p.prog * 0.12 * fs, yn - 0.3 * fs, 0), mr = V((0.1 + 0.05 * p.prog) * fs, 0.095 * fs, 0.15 * fs);
  const ay = yn - 0.14 * fs, cks: E[] = [-1, 1].map((s) => [V(fc.x + 0.01 * fs, ay, s * 0.2 * fs), V(0.07 * fs, 0.055 * fs, 0.05 * fs)] as E);
  const parts: E[] = [base, [fc, fr], [mc, mr], ...cks], q = V(), e = V();
  const hit = ([c, r]: E, d: T.Vector3) => { q.copy(c).negate().divide(r); e.copy(d).divide(r); const A = e.dot(e), B = q.dot(e), D = B * B - A * (q.dot(q) - 1); return D < 0 ? 0 : Math.max(0, (-B + Math.sqrt(D)) / A); };
  const vr = (d: T.Vector3) => { let r = hit(vault, d); if (d.x > 0 && d.y > -0.2) r *= 1 - (1 - p.fore) * 0.42 * d.x * Math.max(0, d.y + 0.2) ** 1.2; if (d.x < 0) r *= 1 + p.occ * 0.16 * d.x * d.x * Math.exp(-(((d.y - 0.02) / 0.3) ** 2)); if (d.y > 0) r *= 1 + p.top * 0.08 * d.y * d.z * d.z; return r; };
  const radius = (d: T.Vector3) => { let s = vr(d) ** 10; for (const pt of parts) s += hit(pt, d) ** 10; return s ** 0.1; };
  const NW = 72, NH = 48, vg = new T.SphereGeometry(1, NW, NH), a = vg.attributes.position as T.BufferAttribute, rr: number[] = [], d = V();
  for (let i = 0; i < a.count; i++) { d.fromBufferAttribute(a, i); rr.push(radius(d)); }
  for (let k = 0; k < 5; k++) { const n = rr.slice(); for (let j = 1; j < NH; j++) for (let i = 0; i <= NW; i++) { const at = (jj: number, ii: number) => rr[jj * (NW + 1) + ((ii + NW) % NW)]; n[j * (NW + 1) + i] = 0.5 * at(j, i) + 0.125 * (at(j - 1, i) + at(j + 1, i) + at(j, i - 1) + at(j, i + 1)); } for (let j = 1; j < NH; j++) n[j * (NW + 1) + NW] = n[j * (NW + 1)]; rr.splice(0, rr.length, ...n); }
  for (let i = 0; i < a.count; i++) { d.fromBufferAttribute(a, i).multiplyScalar(rr[i]); a.setXYZ(i, d.x, d.y, d.z); }
  vg.computeVertexNormals(); mesh(vg, bone, g);
  const surf = (x: number, y: number, z: number) => { d.set(x, y, z).normalize(); return d.multiplyScalar(radius(d) * 0.995).clone(); };
  /** The surface point reached from (x, y, z) by moving along one axis (0 = x, 2 = z) in the direction sg. */
  const onto = (x: number, y: number, z: number, ax: 0 | 2, sg: number) => { const pt = V(x, y, z), inside = (t: number) => { const c = pt.clone(); c.setComponent(ax, t); const l = c.length(); return l < radius(c.normalize()) * 0.99; }; let lo = pt.getComponent(ax), hi = lo + sg * 1.2; for (let k = 0; k < 22; k++) { const m = (lo + hi) / 2; if (inside(m)) lo = m; else hi = m; } pt.setComponent(ax, lo); return pt; };
  const ell = (c: T.Vector3, r: T.Vector3, m = bone) => { const o = mesh(new T.SphereGeometry(1, 24, 16), m, g); o.position.copy(c); o.scale.copy(r); return o; };
  const front = (c: T.Vector3, r: T.Vector3, y: number, z: number) => c.x + r.x * Math.sqrt(Math.max(0, 1 - ((y - c.y) / r.y) ** 2 - (z / r.z) ** 2));
  // Eye sockets, brow ridge and the opening of the nose, set into the surface.
  const oy = yn - 0.06 * fs, orr = 0.064 * fs;
  for (const s of [-1, 1]) { const oz = s * 0.112 * fs, c = onto(0, oy, oz, 0, 1).add(V(-orr * 0.5, 0, 0)); const o = ell(c, V(orr * 0.7, orr, orr * 1.05), dark); o.castShadow = false; }
  const by = oy + orr * 1.02, brR = (0.008 + p.brow * 0.026) * fs, bz = (z: number, dx: number, dy: number) => onto(0, by + dy, z, 0, 1).add(V(dx - brR * 0.3, 0, 0)), bf = bz(0, 0, 0).x;
  mesh(new T.TubeGeometry(new T.CatmullRomCurve3([bz(-0.24 * fs, -0.005, -0.012), bz(-0.12 * fs, 0, 0.004), bz(0, 0, -0.012 * p.brow), bz(0.12 * fs, 0, 0.004), bz(0.24 * fs, -0.005, -0.012)]), 40, brR, 10), bone, g);
  const ny = yn - 0.2 * fs; ell(onto(0, ny, 0, 0, 1).add(V(-0.02 * fs, 0, 0)), V(0.026 * fs, 0.05 * fs, 0.032 * fs), dark).castShadow = false;
  // The arch of bone from each cheek back to the ear hole, and the ear hole itself.
  const earX = -0.06 * L, ey = ay - 0.01;
  for (const s of [-1, 1]) {
    const e1 = onto(earX, ey, 0, 2, s), ck = cks[s < 0 ? 0 : 1][0], arch = new T.CatmullRomCurve3([onto(ck.x - 0.03 * fs, ay, 0, 2, s).add(V(0, 0, -s * 0.01)), onto(lerp(ck.x, earX, 0.5), lerp(ay, ey, 0.5), 0, 2, s).add(V(0, 0, s * 0.014)), e1.clone().add(V(0.05, 0, s * 0.008))]);
    const am = mesh(new T.TubeGeometry(arch, 16, 0.022 * fs, 8), bone, g); am.scale.y = 1.15;
    ell(e1.clone().add(V(0, -0.01, s * 0.004)), V(0.02, 0.024, 0.012), dark).castShadow = false;
    ell(onto(earX - 0.07, ey - 0.06, 0, 2, s).add(V(0, 0, -s * 0.012)), V(0.03, 0.045, 0.026));
  }
  // Upper teeth along a U-shaped row.
  const tf = front(mc, mr, yn - 0.36 * fs, 0) - 0.012 * fs, tyy = yn - 0.375 * fs, back = 0.19 * fs * (1 + p.prog * 0.45), teeth = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), mat(0xf4efe2, { roughness: 0.35 }), 14), O = new T.Object3D();
  for (let i = 0; i < 14; i++) { const u = (i - 6.5) / 6.5, z = u * 0.115 * fs * (0.9 + 0.2 * p.jaw), x = tf - u * u * back; O.position.set(x, tyy, z); O.rotation.set(0, Math.atan2(2 * u * back, 0.115 * fs) * 0.5, 0); O.scale.set(0.026 * fs, (Math.abs(u) < 0.25 ? 0.05 : 0.038) * fs, 0.022 * fs); O.updateMatrix(); teeth.setMatrixAt(i, O.matrix); } g.add(teeth);
  // The lower jaw: a plate swept along a U, deeper with a bigger jaw, with a chin or a receding front, and an upright branch on each side.
  const wj = 0.19 * fs * (0.92 + 0.15 * p.jaw), chinX = tf - 0.012 - (1 - p.chin) * 0.015, xg = earX + 0.075 + 0.04 * p.prog, jt = tyy - 0.035 * fs, hb = 0.1 * fs * (0.8 + 0.25 * p.jaw);
  const U = new T.CatmullRomCurve3([V(xg, 0, -wj), V(lerp(xg, chinX, 0.6), 0, -wj * 0.8), V(chinX, 0, 0), V(lerp(xg, chinX, 0.6), 0, wj * 0.8), V(xg, 0, wj)]);
  const jg = new T.BoxGeometry(1, 1, 1, 48, 6, 2), ja = jg.attributes.position as T.BufferAttribute, P = V(), Tn = V();
  for (let i = 0; i < ja.count; i++) {
    const u = ja.getX(i) + 0.5, v = ja.getY(i) + 0.5, w = ja.getZ(i); U.getPoint(u, P); U.getTangent(u, Tn); const mid = Math.exp(-(((u - 0.5) / 0.09) ** 2)), low = 1 - v;
    const th = 0.03 * fs * (1 + 0.4 * p.jaw * low), push = mid * low * low * (p.chin * 0.035 - (1 - p.chin) * 0.045) * fs;
    ja.setXYZ(i, P.x + Tn.z * w * th + push, jt - (1 - v) * hb * (1 + 0.15 * mid * p.chin), P.z - Tn.x * w * th);
  }
  jg.computeVertexNormals(); mesh(jg, bone, g);
  for (const s of [-1, 1]) {
    const sh = new T.Shape(), yb = jt - hb * 0.92, yc = ey - 0.03, cx = earX + 0.045, rw = 0.085 * fs;
    sh.moveTo(xg - 0.02, yb); sh.quadraticCurveTo(xg - 0.05, yb + 0.01, xg - 0.045, yb + 0.06); sh.lineTo(cx - 0.012, yc - 0.03); sh.quadraticCurveTo(cx - 0.015, yc + 0.012, cx + 0.015, yc + 0.005); sh.quadraticCurveTo(cx + rw * 0.5, yc - 0.05, cx + rw, yc + 0.0); sh.quadraticCurveTo(cx + rw * 1.1, (yc + jt) / 2, xg + rw * 1.2, jt - 0.015); sh.lineTo(xg + 0.04, yb + 0.01); sh.closePath();
    const rg = new T.ExtrudeGeometry(sh, { depth: 0.03 * fs, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 2, curveSegments: 8 }); rg.translate(0, 0, -0.015 * fs); const r = mesh(rg, bone, g); r.position.z = s * wj * 0.97; r.rotation.y = s * 0.05;
  }
  return { g, brow: V(bf, by + brR, 0), chin: V(chinX, jt - hb, 0), face: V(tf, yn - 0.3 * fs, 0), back: V(-L / 2 - p.occ * 0.08 * L, 0, 0), fore: V(L * 0.3 * (0.4 + 0.6 * p.fore), H * 0.42, 0), top: V(0, H / 2 + 0.05, 0), L, H };
}

// Figures for the walking view: chimpanzee, Lucy and a modern human.
type Fig = { name: string; s: number; fem: number; tib: number; hipW: number; valg: number; crouch: number; lean: number; trunk: number; sCurve: number; ilH: number; ilW: number; flare: number; toe: number; arch: number; sk: Sk; skBack: number; funnel: number };
const FIGS: Fig[] = [
  { name: "Chimpanzee: a living cousin, not our ancestor", s: 0.78, fem: 0.36, tib: 0.33, hipW: 0.12, valg: 0, crouch: 0.55, lean: 0.5, trunk: 0.85, sCurve: 0, ilH: 0.36, ilW: 0.15, flare: 0.15, toe: 0.8, arch: 0, sk: CHIMP, skBack: 1, funnel: 1 },
  { name: "Lucy, A. afarensis: about 3.2 million years ago", s: 0.68, fem: 0.38, tib: 0.35, hipW: 0.125, valg: 0.05, crouch: 0.06, lean: 0.04, trunk: 0.78, sCurve: 0.85, ilH: 0.19, ilW: 0.27, flare: 1.25, toe: 0.12, arch: 0.7, sk: HOM[0].sk, skBack: 0.35, funnel: 0.6 },
  { name: "Modern human", s: 1, fem: 0.5, tib: 0.44, hipW: 0.1, valg: 0.045, crouch: 0, lean: 0, trunk: 0.8, sCurve: 1, ilH: 0.2, ilW: 0.24, flare: 1, toe: 0.05, arch: 1, sk: HOM[5].sk, skBack: 0, funnel: 0 },
];

export default function (st: Stage, get: Get): Sim {
  const fl = st.floor(0, 9); const g = st.root;
  const dark = mat(0x2a2320, { roughness: 0.8 }), boneCol = 0xeadfc6;
  let view = "", skM: T.MeshStandardMaterial[] = [], bars: T.Mesh[] = [], plane: T.Mesh | null = null, planeTag: T.Object3D | null = null, planeEl: HTMLElement | null = null;
  const lab = () => get<boolean>("labels");
  const tag = (t: string, to: T.Object3D, p: T.Vector3, on: () => boolean = lab) => { const o = new T.Object3D(); o.position.copy(p); to.add(o); return st.label(t, o, on); };
  const pick = (id: string) => HOM.find((h) => h.id === id) ?? HOM[5];
  const build = () => {
    empty(g); st.clearLabels(); skM = []; bars = []; plane = null; view = get<string>("view"); fl.visible = view !== "tree";
    if (view === "tree") {
      st.view(0.2, 2.1, 7.6, 0.3, 1.8, 0, 3, 16);
      const A = get<string>("a"), B = get<string>("b");
      for (const h of HOM) {
        const bm = mat(h.col, { emissive: h.col, emissiveIntensity: 0.25, transparent: true, opacity: 0.85 }), y0 = ty(h.from), y1 = ty(h.to);
        const bar = mesh(new T.CapsuleGeometry(0.045, 1, 4, 14), bm, g); bar.position.set(h.x, (y0 + y1) / 2, 0); bar.scale.y = Math.max(0.05, y1 - y0) / 1; bar.castShadow = false; bars.push(bar);
        const m = mat(boneCol, { roughness: 0.6 }); skM.push(m); const s = skull(h.sk, m, dark); s.g.scale.setScalar(0.4); s.g.position.set(h.x, y1 + 0.3, 0); g.add(s.g);
        st.label(h.short, s.g, lab).style.borderBottom = `3px solid #${h.col.toString(16).padStart(6, "0")}`;
        if (h.id === A || h.id === B) { const r = mesh(new T.TorusGeometry(0.3, 0.018, 8, 48), mat(h.id === A ? C.gold : C.sky, { emissive: h.id === A ? C.gold : C.sky, emissiveIntensity: 0.5 }), g); r.position.set(h.x, y1 + 0.3, 0); r.castShadow = false; }
      }
      for (const [pa, ch] of LINKS) { const P = pick(pa), Q = pick(ch), t0 = Math.max(Q.from, P.to); const c = new T.CatmullRomCurve3([V(P.x, ty(t0) - 0.02, 0), V(lerp(P.x, Q.x, 0.55), ty(Q.from) - 0.02, 0), V(Q.x, ty(Q.from) + 0.03, 0)]); const l = mesh(new T.TubeGeometry(c, 24, 0.014, 6), mat(0xc9cfe6, { transparent: true, opacity: 0.45 }), g); l.castShadow = false; }
      const axM = mat(0x8a93b8); const ax = mesh(new T.CylinderGeometry(0.012, 0.012, ty(0) - ty(4), 8), axM, g); ax.position.set(-2.7, (ty(0) + ty(4)) / 2, 0);
      for (const [t, s] of [[0, "Today"], [0.1, "100,000 years ago"], [0.5, "500,000"], [1, "1 million"], [2, "2 million"], [3, "3 million"], [4, "4 million years ago"]] as [number, string][]) { const d = mesh(new T.SphereGeometry(0.03, 10, 8), axM, g); d.position.set(-2.7, ty(t), 0); const o = new T.Object3D(); o.position.set(-2.7, ty(t), 0); g.add(o); st.label(s, o, () => true, true).style.opacity = "0.75"; }
      plane = mesh(new T.BoxGeometry(5.9, 0.012, 1.1), mat(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.6, transparent: true, opacity: 0.5 }), g); plane.castShadow = false; plane.position.x = 0.15;
      planeTag = new T.Object3D(); g.add(planeTag); planeEl = st.label("", planeTag, () => true);
    } else if (view === "compare") {
      st.view(0, 1.35, 4.4, 0, 0.95, 0, 2, 10);
      [get<string>("a"), get<string>("b")].forEach((id, i) => {
        const h = pick(id), x = i ? 0.9 : -0.9, m = mat(boneCol, { roughness: 0.6 }), s = skull(h.sk, m, dark); s.g.scale.setScalar(1.15); s.g.position.set(x, 1.15, 0); g.add(s.g);
        const pl = mesh(new T.CylinderGeometry(0.55, 0.62, 0.36, 48), mat(i ? 0x2c3a78 : 0x4a3a2a, { roughness: 0.7 }), g); pl.position.set(x, 0.18, 0);
        tag(h.short, s.g, s.top, () => true).style.borderBottom = `3px solid #${(i ? C.sky : C.gold).toString(16)}`;
        if (h.sk.brow > 0.6) tag("Big brow ridge", s.g, s.brow); if (h.sk.fore > 0.7) tag("Tall forehead", s.g, s.fore); if (h.sk.chin > 0.5) tag("Chin", s.g, s.chin); if (h.sk.prog > 0.5) tag("Face juts forward", s.g, s.face); if (h.sk.occ > 0.5) tag("Bun at the back", s.g, s.back); if (h.sk.rh < 0.6) tag("Long, low braincase", s.g, s.back.clone().lerp(s.top, 0.5));
      });
    } else {
      st.view(0.4, 1.2, 4.9, 0, 1.05, 0, 2, 12);
      FIGS.forEach((f, i) => buildFig(f, (i - 1) * 1.25, i));
    }
    tick();
  };
  // One figure: legs, pelvis, spine, ribs and skull, built from bones.
  const buildFig = (f: Fig, x0: number, i: number) => {
    const fg = new T.Group(); fg.position.x = x0; fg.rotation.y = -0.45; fg.scale.setScalar(f.s); g.add(fg);
    const bM = mat(0xece2cc, { roughness: 0.55 }), pM = mat(C.gold, { roughness: 0.5, emissive: C.gold, emissiveIntensity: 0.12 }), sM = mat(0xf3ead2, { roughness: 0.5 }), toeM = mat(C.coral, { roughness: 0.5, emissive: C.coral, emissiveIntensity: 0.15 });
    const bn = (a: T.Vector3, b: T.Vector3, r: number, m = bM) => { const o = mesh(boneGeo(), m, fg); place(o, a, b, r); return o; };
    const c = f.crouch * 0.5; let hipY = 0, hipX = 0, kneeL = V(), ballL = V();
    for (const sg of [-1, 1]) {
      const ank = V(0, 0.08, sg * (f.hipW - f.valg)), knee = ank.clone().add(V(Math.sin(c) * f.tib, Math.cos(c) * f.tib, 0)), dx = -Math.sin(c * 1.15) * f.fem, hip = V(knee.x + dx, knee.y + Math.sqrt(f.fem ** 2 - dx * dx - f.valg ** 2), sg * f.hipW);
      bn(ank, knee, 0.06); bn(knee, hip, 0.07); const hb = mesh(new T.SphereGeometry(0.042, 16, 12), bM, fg); hb.position.copy(hip); hipY = hip.y; hipX = hip.x; if (sg > 0) kneeL = knee;
      const heel = V(ank.x - 0.05, 0.035, ank.z), ball = V(ank.x + 0.17 + f.toe * 0.03, 0.022, ank.z - sg * 0.01); if (sg > 0) ballL = ball;
      mesh(new T.TubeGeometry(new T.CatmullRomCurve3([heel, V(ank.x + 0.02, 0.045 + f.arch * 0.035, ank.z), V(ank.x + 0.1, 0.035 + f.arch * 0.02, ank.z - sg * 0.005), ball]), 16, 0.028, 10), bM, fg);
      const hl = mesh(new T.SphereGeometry(0.04, 14, 10), bM, fg); hl.position.copy(heel);
      for (let j = 0; j < 5; j++) { const big = j === 0, a = big ? f.toe : (j - 2) * 0.06, d = V(Math.cos(a), -0.08, -sg * Math.sin(a)), b0 = ball.clone().add(V(0, 0, -sg * (0.03 - j * 0.016) + (big ? 0 : 0))), l = (big ? 0.075 : 0.05 - j * 0.004) * (f.toe > 0.4 ? 1.35 : 1); if (big && f.toe > 0.4) b0.x -= 0.06; bn(b0, b0.clone().addScaledVector(d, l), big ? 0.03 : 0.018, big ? toeM : bM); }
    }
    const pc = V(hipX - 0.01, hipY + 0.03, 0);
    for (const sg of [-1, 1]) { const il = mesh(new T.SphereGeometry(1, 28, 16), pM, fg); il.scale.set(0.014, f.ilH / 2, f.ilW / 2); il.position.set(pc.x - 0.03 + Math.sin(f.flare) * 0.02, hipY + f.ilH * 0.42, sg * (f.hipW * 0.55 + Math.sin(f.flare) * f.ilW * 0.3)); il.rotation.set(-sg * 0.2, sg * f.flare, 0, "YXZ"); }
    const sac = mesh(new T.SphereGeometry(1, 16, 12), pM, fg); sac.position.set(pc.x - 0.07, hipY + 0.08, 0); sac.scale.set(0.035, 0.09, 0.055);
    const ring = mesh(new T.TorusGeometry(f.hipW * 0.62, 0.016, 8, 30), pM, fg); ring.position.set(pc.x + 0.02, hipY - 0.03, 0); ring.rotation.set(Math.PI / 2, 0.35, 0); ring.scale.set(0.8, 1, 1);
    const up = new T.Group(); up.position.copy(pc); up.rotation.z = -f.lean; fg.add(up);
    const S = [[-0.07, 0.08], [-0.03, 0.25], [-0.065, 0.45], [-0.1, 0.62], [-0.07, 0.8], [-0.03, 0.9], [-0.02, 0.97]], Cc = [[-0.07, 0.08], [-0.1, 0.27], [-0.125, 0.5], [-0.12, 0.7], [-0.08, 0.86], [-0.03, 0.94], [0.01, 0.98]];
    const k = f.trunk / 0.97, curve = new T.CatmullRomCurve3(S.map((p, j) => V(lerp(Cc[j][0], p[0], f.sCurve) * k, lerp(Cc[j][1], p[1], f.sCurve) * k, 0)));
    const vs = new T.InstancedMesh(new T.SphereGeometry(1, 12, 8), sM, 26), O = new T.Object3D(); for (let j = 0; j < 26; j++) { const u = j / 25, p = curve.getPoint(u); O.position.copy(p); O.scale.set(0.034 - u * 0.012, 0.016, 0.034 - u * 0.012); O.lookAt(p.clone().add(curve.getTangent(u))); O.rotateX(Math.PI / 2); O.updateMatrix(); vs.setMatrixAt(j, O.matrix); } vs.castShadow = true; up.add(vs);
    // Ribs: curved bars from the spine round to the breastbone. A funnel-shaped chest (wide at the bottom) in the chimpanzee, a barrel in us.
    let st0 = V(), st1 = V();
    for (let j = 0; j < 7; j++) { const u = 0.44 + j * 0.05, p = curve.getPoint(u), w = 1.25 * lerp(lerp(0.1, 0.12, Math.sin((j / 6) * Math.PI) * 0.6 + j / 12), lerp(0.08, 0.15, j / 6), f.funnel), dy = -0.05 - j * 0.012;
      for (const sg of [-1, 1]) mesh(new T.TubeGeometry(new T.CatmullRomCurve3([p.clone().add(V(-0.01, 0, sg * 0.02)), p.clone().add(V(0.2 * w, -0.01, sg * w * 0.9)), p.clone().add(V(0.8 * w, dy * 0.6, sg * w)), p.clone().add(V(1.3 * w, dy, sg * w * 0.45))]), 16, 0.011, 6), bM, up);
      const e = p.clone().add(V(1.33 * w, dy, 0)); if (j === 0) st0 = e; st1 = e; }
    mesh(new T.TubeGeometry(new T.LineCurve3(st0.add(V(0, 0.03, 0)), st1), 4, 0.018, 8), bM, up);
    const top = curve.getPoint(1), sks = 0.27, s = skull(f.sk, bM, dark); s.g.scale.setScalar(sks); s.g.position.copy(top).add(V(lerp(0.03, 0.2, f.skBack), lerp(0.2, 0.06, f.skBack), 0)); s.g.rotation.z = -f.skBack * 0.15 + f.lean * 0.6; up.add(s.g);
    const spm = curve.getPoint(i === 2 ? 0.5 : 0.5), skTop = s.g.position.clone().add(V(0, 0.28, 0));
    const lt = (t: string, p: T.Vector3, to: T.Object3D) => tag(t, to, p);
    lt(i === 0 ? "Chimpanzee (a cousin)" : i === 1 ? "Lucy, about 3.2 million years ago" : "Modern human", skTop, up);
    if (i !== 1) { lt(i ? "S-shaped spine" : "C-shaped spine", spm, up); lt(i ? "Short, wide, bowl-like hip" : "Tall, narrow hip", V(pc.x + 0.15, hipY + 0.02, 0), fg); lt(i ? "Knees under the body" : "Knees wide apart, bent", kneeL, fg); lt(i ? "Arched foot, big toe in line" : "Grasping big toe", ballL, fg); lt(i ? "Spine meets skull from below" : "Spine meets skull from behind", top, up); }
    else { lt("Wide hip, knees angled in", V(pc.x, hipY + 0.2, 0), fg); }
  };
  const tick = () => {
    if (view !== "tree" || !plane) return;
    const t = get("when"); plane.position.y = ty(t); planeTag!.position.set(3.25, ty(t), 0); planeEl!.textContent = fmt(t);
    HOM.forEach((h, i) => { const alive = t <= h.from + 1e-6 && t >= h.to - 1e-6; skM[i].color.set(alive ? 0xf6ecd2 : 0x6f6a5e); skM[i].emissive.set(alive ? 0x3a2f18 : 0x000000); (bars[i].material as T.MeshStandardMaterial).emissiveIntensity = alive ? 0.9 : 0.2; });
  };
  build();
  return {
    frame() { /* still pictures: nothing moves by itself */ },
    change(id) { if (id === "view" || id === "a" || id === "b") build(); else tick(); },
    read() {
      if (view === "tree") { const t = get("when"), al = HOM.filter((h) => t <= h.from + 1e-6 && t >= h.to - 1e-6).map((h) => h.short); return [["Time", fmt(t)], ["Alive then (of these 7)", al.length ? al.join(", ") : "none of these"], ["How many at once", String(al.length)]]; }
      if (view === "compare") { const A = pick(get<string>("a")), B = pick(get<string>("b")); return [[A.short, A.when], [A.short + " brain", A.brain], [B.short, B.when], [B.short + " brain", B.brain], ["Typical brain, second ÷ first", "about ×" + (cc(B) / cc(A)).toFixed(1)]]; }
      return [["Spine", "Human: S-shaped; chimp: C-shaped"], ["Hip bone", "Human and Lucy: short and wide; chimp: tall and narrow"], ["Knees", "Angled in under the body in humans and Lucy"], ["Big toe", "In line in humans; grasping in chimps"]];
    },
  };
}
