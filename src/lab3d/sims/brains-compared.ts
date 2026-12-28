import * as T from "three"; import { Stage, mat, mesh, V, empty } from "../stage"; import type { Get, Sim } from "../types";
// Ten vertebrate brains, side by side, with their parts coloured the same way, and bars for size and neuron counts on a log scale.
// Counts are from published studies (mostly Herculano-Houzel and colleagues; Olkowicz and others 2016 for birds). Some are single studies.
type Spec = { olf: number; ox: number; oy: number; cer: number[]; temp: number; tect: number[]; lat: boolean; cbl: number[]; folia: number; stem: number[] };
export const BRAINS: { id: string; name: string; mass: string; g: number; total: string; nt: number | null; cortex: string; nc: number | null; note: string; s: Spec }[] = [
  { id: "fish", name: "Zebrafish", mass: "A few thousandths of a gram", g: 0.003, total: "Roughly 10 million cells", nt: 1e7, cortex: "Not counted in the same way", nc: null, note: "The forebrain is small; big optic lobes handle sight", s: { olf: 0.06, ox: 0.44, oy: 0, cer: [0.15, 0.1, 0.11, 0, 0.27, 0], temp: 0, tect: [0.14, 0.06, 0.04], lat: false, cbl: [0.1, 0.08, 0.08, -0.14, 0.04], folia: 0, stem: [0.38, 0.07, 0] } },
  { id: "frog", name: "Frog", mass: "About 0.1 g", g: 0.1, total: "About 16 million", nt: 1.6e7, cortex: "Not counted in the same way", nc: null, note: "A long, smooth forebrain and a tiny cerebellum", s: { olf: 0.06, ox: 0.47, oy: 0, cer: [0.22, 0.08, 0.09, 0, 0.24, 0], temp: 0, tect: [0.1, -0.03, 0.03], lat: false, cbl: [0.03, 0.04, 0.1, -0.16, 0.02], folia: 0, stem: [0.32, 0.06, 0] } },
  { id: "lizard", name: "Green iguana (a lizard)", mass: "Well under a gram", g: 0.5, total: "About 29 million", nt: 2.9e7, cortex: "Not counted in the same way", nc: null, note: "Reptiles have a simple three-layered cortex", s: { olf: 0.06, ox: 0.5, oy: -0.02, cer: [0.21, 0.12, 0.12, 0, 0.24, 0], temp: 0, tect: [0.09, -0.03, 0.04], lat: false, cbl: [0.05, 0.07, 0.07, -0.14, 0.06], folia: 0, stem: [0.3, 0.06, 0] } },
  { id: "crow", name: "Raven (crow family)", mass: "About 15 g", g: 15, total: "About 2.2 billion", nt: 2.17e9, cortex: "About 1.2 billion (pallium)", nc: 1.2e9, note: "Neurons packed far more densely than in mammals of the same brain size", s: { olf: 0.02, ox: 0.42, oy: -0.05, cer: [0.3, 0.24, 0.23, 0, 0.12, 0.05], temp: 0, tect: [0.09, -0.06, -0.12], lat: true, cbl: [0.12, 0.13, 0.1, -0.25, 0], folia: 1, stem: [0.2, 0.07, -0.6] } },
  { id: "mouse", name: "House mouse", mass: "About 0.4 g", g: 0.4, total: "About 71 million", nt: 7.1e7, cortex: "About 14 million", nc: 1.4e7, note: "A smooth cortex: no folds", s: { olf: 0.08, ox: 0.44, oy: -0.02, cer: [0.3, 0.17, 0.17, 0, 0.1, 0.03], temp: 0, tect: [0.05, -0.17, 0.07], lat: false, cbl: [0.1, 0.12, 0.15, -0.27, 0], folia: 1, stem: [0.15, 0.06, -0.5] } },
  { id: "dog", name: "Dog", mass: "About 70 to 100 g", g: 85, total: "About 2.3 billion (one study)", nt: 2.25e9, cortex: "About 500 to 900 million, by breed (one study)", nc: 7e8, note: "A good sense of smell: big olfactory bulbs", s: { olf: 0.1, ox: 0.47, oy: -0.06, cer: [0.36, 0.22, 0.2, 0.55, 0.05, 0], temp: 0.5, tect: [0, 0, 0], lat: false, cbl: [0.13, 0.14, 0.16, -0.33, -0.08], folia: 1, stem: [0.15, 0.06, -0.8] } },
  { id: "chimp", name: "Chimpanzee", mass: "About 390 g", g: 390, total: "About 28 billion", nt: 2.8e10, cortex: "About 7.4 billion (one count)", nc: 7.4e9, note: "Our closest living relative: a brain like ours but about 3.5 times lighter", s: { olf: 0.03, ox: 0.38, oy: -0.16, cer: [0.44, 0.3, 0.3, 0.8, 0.02, 0.02], temp: 1, tect: [0, 0, 0], lat: false, cbl: [0.13, 0.1, 0.18, -0.3, -0.22], folia: 1, stem: [0.18, 0.06, -1.2] } },
  { id: "dolphin", name: "Bottlenose dolphin", mass: "About 1.6 kg", g: 1600, total: "Not counted", nt: null, cortex: "About 12.7 billion (one count; another estimate 8.7)", nc: 1.27e10, note: "Very folded, wider than long, and no olfactory bulbs at all", s: { olf: 0, ox: 0, oy: 0, cer: [0.38, 0.33, 0.4, 1, 0.02, 0], temp: 0.8, tect: [0, 0, 0], lat: false, cbl: [0.14, 0.12, 0.22, -0.28, -0.2], folia: 1, stem: [0.15, 0.07, -1.1] } },
  { id: "elephant", name: "African elephant", mass: "About 4.6 kg", g: 4600, total: "About 257 billion", nt: 2.57e11, cortex: "About 5.6 billion", nc: 5.6e9, note: "Three times our neurons, but 98% of them are in the cerebellum", s: { olf: 0.05, ox: 0.42, oy: -0.2, cer: [0.42, 0.3, 0.32, 0.85, 0.02, 0], temp: 1, tect: [0, 0, 0], lat: false, cbl: [0.18, 0.15, 0.23, -0.32, -0.2], folia: 1, stem: [0.18, 0.07, -1.1] } },
  { id: "human", name: "Human", mass: "About 1.35 kg", g: 1350, total: "About 86 billion", nt: 8.6e10, cortex: "About 16 billion", nc: 1.63e10, note: "The most neurons in the cortex of any animal counted so far, except some whales and dolphins in a few studies", s: { olf: 0.02, ox: 0.38, oy: -0.2, cer: [0.46, 0.34, 0.31, 1, 0, 0.03], temp: 1, tect: [0, 0, 0], lat: false, cbl: [0.14, 0.09, 0.17, -0.28, -0.25], folia: 1, stem: [0.2, 0.06, -1.35] } },
];
const PART = { cer: 0xe59ab8, olf: 0x4fc38a, tect: 0xf2b84b, cbl: 0x7cc7ff, stem: 0xff8a6a };
/** One brain, about 1 long, front towards +x. Folds and the cerebellum's ridges are bumps pushed along the surface. */
function brain(s: Spec, M: Record<string, T.Material>) {
  const g = new T.Group(), D = V();
  const blob = (k: string, c: T.Vector3, r: T.Vector3, bump: (p: T.Vector3) => number = () => 0, seg = 32) => { const geo = new T.SphereGeometry(1, seg, Math.round(seg * 0.7)), a = geo.attributes.position as T.BufferAttribute; for (let i = 0; i < a.count; i++) { D.fromBufferAttribute(a, i); const p = D.clone().multiply(r).add(c), b = bump(p); D.multiplyScalar(1 + b).multiply(r); a.setXYZ(i, D.x, D.y, D.z); } geo.computeVertexNormals(); return mesh(geo, M[k], g, c.x, c.y, c.z); };
  const [cx, cy, cz, fold, x0, y0] = s.cer, gyri = (p: T.Vector3) => { const n1 = Math.sin(p.x * 19 + 2.5 * Math.sin(p.y * 14 + p.z * 6)) + 0.7 * Math.sin(p.y * 17 + 2 * Math.sin(p.z * 12 + p.x * 5)) + 0.5 * Math.sin(p.z * 21 + 2 * Math.sin(p.x * 11)); return -fold * 0.045 * Math.exp(-(n1 * n1) / 0.05); };
  for (const sd of [-1, 1]) {
    blob("cer", V(x0, y0, (sd * cz) / 2), V(cx, cy, cz * 0.53), gyri, fold ? 72 : 32);
    if (s.temp) blob("cer", V(x0 + cx * 0.08, y0 - cy * 0.5, sd * cz * 0.6), V(cx * 0.5, cy * 0.36, cz * 0.42), gyri, 40);
    if (s.olf) blob("olf", V(s.ox, s.oy, sd * s.olf * 0.7), V(s.olf * 1.3, s.olf * 0.7, s.olf * 0.7));
    if (s.tect[0]) blob("tect", V(s.tect[1], s.tect[2], sd * (s.lat ? cz * 0.85 : s.tect[0] * 0.75)), V(s.tect[0], s.tect[0] * 0.85, s.tect[0] * 0.85));
  }
  const [lx, ly, lz, bx, by] = s.cbl; blob("cbl", V(bx, by, 0), V(lx, ly, lz), (p) => s.folia * 0.03 * Math.sin((p.y - by) * 150 + (p.x - bx) * 60), 40);
  const [sl, sr, sa] = s.stem, dx = -Math.cos(sa), dy = Math.sin(sa), sx = sa < -0.3 ? bx + lx * 0.6 : bx + 0.02, sy = sa < -0.3 ? by + ly * 0.2 : by - 0.02, stm = mesh(new T.CylinderGeometry(sr * 0.75, sr, sl, 18), M.stem, g, sx + dx * sl * 0.5, sy + dy * sl * 0.5, 0); stm.rotation.z = Math.atan2(dy, dx) - Math.PI / 2;
  return g;
}
export default function (st: Stage, get: Get): Sim {
  st.view(0.2, 1.75, 10.2, 0.2, 1.15, 0, 2, 22); st.floor(0, 9); const g = st.root, lab = () => get<boolean>("labels");
  const M = Object.fromEntries(Object.entries(PART).map(([k, c]) => [k, mat(c, { roughness: 0.55 })])) as Record<string, T.Material>;
  const items = new T.Group(); g.add(items); const xs = BRAINS.map((_, i) => -4.28 + i * 0.95);
  const barM = mat(0x5b74ff, { emissive: 0x5b74ff, emissiveIntensity: 0.3, roughness: 0.4 }), selM = mat(0xf2b84b, { emissive: 0xf2b84b, emissiveIntensity: 0.4 });
  const bars = BRAINS.map((_, i) => { const b = mesh(new T.CylinderGeometry(0.11, 0.11, 1, 24), barM, g, xs[i], 0.5, -0.75); b.castShadow = false; return b; }), barTops = BRAINS.map((_, i) => { const o = new T.Object3D(); o.position.set(xs[i], 1, -0.75); g.add(o); return o; });
  const barEls = barTops.map((o) => st.label("", o, () => lab()));
  const ring = mesh(new T.TorusGeometry(0.42, 0.02, 8, 48), selM, g); ring.rotation.x = Math.PI / 2; ring.castShadow = false;
  const holders: T.Group[] = [];
  const build = () => {
    empty(items); holders.length = 0; const same = get<string>("size") === "same";
    BRAINS.forEach((b, i) => { const h = new T.Group(), br = brain(b.s, M), k = same ? 0.78 : 0.062 * Math.cbrt(b.g); br.scale.setScalar(k); h.add(br); h.position.set(xs[i], 0.28 + k * 0.45, 0.3); items.add(h); holders.push(h); const pd = mesh(new T.CylinderGeometry(0.34, 0.38, 0.22, 32), mat(0x2b3470, { roughness: 0.8 }), items, xs[i], 0.11, 0.3); pd.receiveShadow = true; });
  };
  // Names on the floor in front of each brain (always shown, so the row can be read), and the parts on the chosen one.
  BRAINS.forEach((b, i) => { const o = new T.Object3D(); o.position.set(xs[i], 0.05, 0.95); g.add(o); st.label(["Fish", "Frog", "Lizard", "Raven", "Mouse", "Dog", "Chimp", "Dolphin", "Elephant", "Human"][i], o, () => true, true); });
  const partTags: [string, T.Object3D][] = [["Forebrain (cerebrum)", new T.Object3D()], ["Smell (olfactory bulb)", new T.Object3D()], ["Sight (optic lobe)", new T.Object3D()], ["Balance and movement (cerebellum)", new T.Object3D()], ["Brainstem", new T.Object3D()]]; partTags.forEach(([t, o]) => { g.add(o); st.label(t, o, () => lab() && o.visible); });
  const metric = () => get<string>("bar"), val = (b: (typeof BRAINS)[number]) => metric() === "mass" ? b.g : metric() === "total" ? b.nt : b.nc;
  const fmt = (v: number, m: string) => m === "mass" ? (v >= 1000 ? (v / 1000).toFixed(1) + " kg" : v >= 1 ? Math.round(v) + " g" : v >= 0.01 ? v.toFixed(1) + " g" : "a few mg") : v >= 1e9 ? (v / 1e9).toFixed(v >= 1e10 ? 0 : 1) + " bn" : Math.round(v / 1e6) + " million";
  const bar = () => { const m = metric(); BRAINS.forEach((b, i) => { const v = val(b); const hgt = v == null ? 0 : m === "mass" ? 0.34 * (Math.log10(v) + 3) : 0.42 * (Math.log10(v) - 6) + 0.05; bars[i].visible = v != null; bars[i].scale.y = Math.max(0.02, hgt); bars[i].position.y = hgt / 2; barTops[i].position.y = hgt + 0.05; barEls[i].textContent = v == null ? "not counted" : fmt(v, m); bars[i].material = BRAINS[i].id === get<string>("brain") ? selM : barM; }); };
  const select = () => { const i = Math.max(0, BRAINS.findIndex((b) => b.id === get<string>("brain"))), h = holders[i], b = BRAINS[i], k = h.children[0].scale.x, s = b.s; ring.position.set(xs[i], 0.235, 0.3);
    const W = (x: number, y: number, z: number) => V(x, y, z).multiplyScalar(k).add(h.position);
    partTags[0][1].position.copy(W(s.cer[4], s.cer[5] + s.cer[1], 0)); partTags[1][1].visible = s.olf > 0; partTags[1][1].position.copy(W(s.ox, s.oy + 0.08, 0)); partTags[2][1].visible = s.tect[0] > 0; partTags[2][1].position.copy(W(s.tect[1], s.tect[2] + 0.1, 0.1)); partTags[3][1].position.copy(W(s.cbl[3], s.cbl[4] - s.cbl[1], 0.1)); partTags[4][1].position.copy(W(s.cbl[3] + s.cbl[0] * 0.6 - Math.cos(s.stem[2]) * s.stem[0], s.cbl[4] + Math.sin(s.stem[2]) * s.stem[0], 0)); bar(); };
  build(); select();
  let t = 0;
  return {
    frame(dt) { t += dt; holders.forEach((h, i) => (h.rotation.y = BRAINS[i].id === get<string>("brain") ? -0.35 + Math.sin(t * 0.5) * 0.25 : -0.35)); },
    read() { const b = BRAINS.find((x) => x.id === get<string>("brain")) ?? BRAINS[9]; return [[b.name + ": brain mass", b.mass], ["Neurons in the whole brain", b.total], ["Neurons in the cortex (birds: pallium)", b.cortex], ["Worth knowing", b.note]]; },
    change(id) { if (id === "size") { build(); select(); } else if (id === "brain") select(); else bar(); },
  };
}
