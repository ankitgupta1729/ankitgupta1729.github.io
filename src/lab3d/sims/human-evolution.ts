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

/** Builds a stylised skull; its origin is the middle of the braincase, the face points along +x. */
export function skull(p: Sk, bone: T.Material, dark: T.Material) {
  const g = new T.Group(), L = Math.cbrt(((p.vol / 1350) * 0.525) / (p.rw * p.rh)), W = L * p.rw, H = L * p.rh, fs = p.face;
  const vg = new T.SphereGeometry(1, 56, 36), a = vg.attributes.position as T.BufferAttribute;
  for (let i = 0; i < a.count; i++) {
    const x = a.getX(i), y = a.getY(i), z = a.getZ(i); let X = (x * L) / 2; const Y = ((y * H) / 2) * (y < 0 ? 0.62 : 1), Z = ((z * W) / 2) * (1 + p.top * 0.16 * y);
    if (x > 0 && y > -0.2) X -= (1 - p.fore) * 0.5 * (L / 2) * x * Math.max(0, y + 0.2) ** 1.2;
    if (x < 0) X -= p.occ * 0.17 * (L / 2) * x * x * Math.exp(-(((y - 0.02) / 0.32) ** 2));
    a.setXYZ(i, X, Y, Z);
  }
  vg.computeVertexNormals(); mesh(vg, bone, g);
  const bx = L / 2 + 0.01 + p.brow * 0.03 + p.prog * 0.05, fc = V(bx - 0.16 * fs + p.prog * 0.03, -0.2 * fs, 0), fr = V(0.17 * fs, 0.2 * fs, 0.25 * fs);
  const ell = (c: T.Vector3, r: T.Vector3, m = bone) => { const o = mesh(new T.SphereGeometry(1, 36, 22), m, g); o.position.copy(c); o.scale.copy(r); return o; };
  const front = (c: T.Vector3, r: T.Vector3, y: number, z: number) => c.x + r.x * Math.sqrt(Math.max(0, 1 - ((y - c.y) / r.y) ** 2 - (z / r.z) ** 2));
  ell(fc, fr);
  const mc = V(0, -0.33 * fs, 0); mc.x = front(fc, fr, -0.3 * fs, 0) - 0.08 * fs + p.prog * 0.11 * fs; const mr = V((0.1 + 0.04 * p.prog) * fs, 0.085 * fs, 0.15 * fs); ell(mc, mr);
  const oy = -0.09 * fs, orr = 0.068 * fs;
  for (const s of [-1, 1]) { const oz = s * 0.115 * fs, ox = front(fc, fr, oy, oz) - orr * 0.82; ell(V(ox, oy, oz), V(orr * 0.9, orr, orr), dark); }
  const by = oy + orr * 0.95, bf = front(fc, fr, by, 0) + 0.004, brR = (0.012 + p.brow * 0.026) * fs;
  mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(bf - 0.09 * fs, by - 0.01, -0.22 * fs), V(bf - 0.01, by + 0.005, -0.12 * fs), V(bf, by - 0.012 * p.brow, 0), V(bf - 0.01, by + 0.005, 0.12 * fs), V(bf - 0.09 * fs, by - 0.01, 0.22 * fs)]), 40, brR, 10), bone, g);
  const ny = -0.22 * fs; ell(V(Math.max(front(fc, fr, ny, 0), front(mc, mr, ny, 0)) - 0.012 * fs, ny, 0), V(0.02 * fs, 0.048 * fs, 0.028 * fs), dark);
  const tf = front(mc, mr, -0.38 * fs, 0) - 0.01 * fs, tyy = -0.4 * fs, teeth = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), mat(0xf4efe2, { roughness: 0.35 }), 14), O = new T.Object3D();
  for (let i = 0; i < 14; i++) { const u = (i - 6.5) / 6.5, z = u * 0.12 * fs * (0.9 + 0.2 * p.jaw), x = tf - u * u * 0.2 * fs * (1 + p.prog * 0.4); O.position.set(x, tyy, z); O.rotation.set(0, Math.atan2(2 * u * 0.2 * (1 + p.prog * 0.4), 0.12 * (0.9 + 0.2 * p.jaw)) * 0.5, 0); O.scale.set(0.026 * fs, (Math.abs(u) < 0.25 ? 0.05 : 0.038) * fs, 0.022 * fs); O.updateMatrix(); teeth.setMatrixAt(i, O.matrix); } g.add(teeth);
  const jr = 0.032 * p.jaw * fs, mx = fc.x - 0.2 * fs, chinX = tf - 0.015 - (1 - p.chin) * 0.05 * fs * (1 + p.prog);
  const half = (s: number) => [V(mx, -0.17 * fs, s * 0.24 * fs), V(mx - 0.01, -0.43 * fs, s * 0.23 * fs), V(lerp(mx, chinX, 0.55), -0.49 * fs, s * 0.15 * fs)];
  mesh(new T.TubeGeometry(new T.CatmullRomCurve3([...half(-1), V(chinX, -0.51 * fs, 0), ...half(1).reverse()]), 60, jr, 10), bone, g);
  if (p.chin > 0.5) ell(V(chinX + 0.012, -0.53 * fs, 0), V(0.03 * fs, 0.035 * fs, 0.05 * fs));
  for (const s of [-1, 1]) { mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(fc.x - 0.04, -0.19 * fs, s * fr.z * 0.9), V(fc.x - 0.15 * fs, -0.21 * fs, s * fr.z * 1.02), V(0.02, -0.25 * H, s * W * 0.46)]), 12, 0.018 * fs, 8), bone, g); ell(V(-0.04 * L, -0.27 * H, s * W * 0.47), V(0.02, 0.028, 0.02), dark); }
  return { g, brow: V(bf, by + brR, 0), chin: V(chinX, -0.53 * fs, 0), face: V(tf, -0.33 * fs, 0), back: V(-L / 2 - p.occ * 0.08 * L, 0, 0), fore: V(L * 0.3 * (0.4 + 0.6 * p.fore), H * 0.42, 0), top: V(0, H / 2 + 0.05, 0), L, H };
}

// Figures for the walking view: chimpanzee, Lucy and a modern human.
type Fig = { name: string; s: number; fem: number; tib: number; hipW: number; valg: number; crouch: number; lean: number; trunk: number; sCurve: number; ilH: number; ilW: number; flare: number; toe: number; arch: number; sk: Sk; skBack: number; funnel: number };
const FIGS: Fig[] = [
  { name: "Chimpanzee: a living cousin, not our ancestor", s: 0.78, fem: 0.36, tib: 0.33, hipW: 0.12, valg: 0, crouch: 0.55, lean: 0.5, trunk: 0.85, sCurve: 0, ilH: 0.36, ilW: 0.15, flare: 0.15, toe: 0.8, arch: 0, sk: CHIMP, skBack: 1, funnel: 1 },
  { name: "Lucy, A. afarensis: about 3.2 million years ago", s: 0.68, fem: 0.38, tib: 0.35, hipW: 0.125, valg: 0.05, crouch: 0.06, lean: 0.04, trunk: 0.78, sCurve: 0.85, ilH: 0.19, ilW: 0.27, flare: 1.25, toe: 0.12, arch: 0.7, sk: HOM[0].sk, skBack: 0.35, funnel: 0.6 },
  { name: "Modern human", s: 1, fem: 0.5, tib: 0.44, hipW: 0.1, valg: 0.045, crouch: 0, lean: 0, trunk: 0.8, sCurve: 1, ilH: 0.2, ilW: 0.24, flare: 1, toe: 0.05, arch: 1, sk: HOM[5].sk, skBack: 0, funnel: 0 },
];

export default function (st: Stage, get: Get): Sim {
  st.floor(0, 9); const g = st.root;
  const dark = mat(0x2a2320, { roughness: 0.8 }), boneCol = 0xeadfc6;
  let view = "", skM: T.MeshStandardMaterial[] = [], bars: T.Mesh[] = [], plane: T.Mesh | null = null, planeTag: T.Object3D | null = null, planeEl: HTMLElement | null = null;
  const lab = () => get<boolean>("labels");
  const tag = (t: string, to: T.Object3D, p: T.Vector3, on: () => boolean = lab) => { const o = new T.Object3D(); o.position.copy(p); to.add(o); return st.label(t, o, on); };
  const pick = (id: string) => HOM.find((h) => h.id === id) ?? HOM[5];
  const build = () => {
    empty(g); st.clearLabels(); skM = []; bars = []; plane = null; view = get<string>("view");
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
      st.view(1.2, 1.5, 6.4, 0, 1.0, 0, 2.5, 14);
      FIGS.forEach((f, i) => buildFig(f, (i - 1) * 1.55, i));
    }
    tick();
  };
  // One figure: legs, pelvis, spine, ribs and skull, built from bones.
  const buildFig = (f: Fig, x0: number, i: number) => {
    const fg = new T.Group(); fg.position.x = x0; fg.rotation.y = -0.75; fg.scale.setScalar(f.s); g.add(fg);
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
    for (let j = 0; j < 7; j++) { const u = 0.42 + j * 0.05, p = curve.getPoint(u), w = lerp(lerp(0.12, 0.1, j / 6), lerp(0.08, 0.14, j / 6) * 1, f.funnel) * (j === 0 ? 0.85 : 1); const r = mesh(new T.TorusGeometry(1, 0.06, 6, 26), bM, up); r.position.set(p.x + w * 0.68, p.y - 0.02, 0); r.scale.set(w * 0.75, w, w); r.rotation.x = Math.PI / 2; r.rotation.y = 0.25; }
    const top = curve.getPoint(1), sks = 0.36, s = skull(f.sk, bM, dark); s.g.scale.setScalar(sks); s.g.position.copy(top).add(V(lerp(0.03, 0.2, f.skBack), lerp(0.2, 0.06, f.skBack), 0)); s.g.rotation.z = -f.skBack * 0.15 + f.lean * 0.6; up.add(s.g);
    const spm = curve.getPoint(i === 2 ? 0.22 : 0.5), skTop = s.g.position.clone().add(V(0, 0.28, 0));
    const lt = (t: string, p: T.Vector3, to: T.Object3D) => tag(t, to, p);
    lt(i === 0 ? "Chimpanzee (a cousin)" : i === 1 ? "Lucy, about 3.2 million years ago" : "Modern human", skTop, up);
    if (i !== 1) { lt(i ? "S-shaped spine" : "C-shaped spine", spm, up); lt(i ? "Short, wide, bowl-like hip" : "Tall, narrow hip", V(pc.x, hipY + 0.2, 0), fg); lt(i ? "Knees under the body" : "Knees wide apart, bent", kneeL, fg); lt(i ? "Arched foot, big toe in line" : "Grasping big toe", ballL, fg); lt(i ? "Spine meets skull from below" : "Spine meets skull from behind", top, up); }
    else { lt("Wide hip, knees angled in", V(pc.x, hipY + 0.2, 0), fg); }
  };
  const tick = () => {
    if (view !== "tree" || !plane) return;
    const t = get("when"); plane.position.y = ty(t); planeTag!.position.set(2.9, ty(t), 0); planeEl!.textContent = fmt(t);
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
