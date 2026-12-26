import * as T from "three"; import { Stage, mat, mesh, V, empty } from "../stage"; import type { Get, Sim } from "../types";
// The tree of life grown through time: from LUCA at the bottom to today's groups at the top. Ages in millions of years, rounded from TimeTree and reviews.
type N = { id: string; name: string; age: number; when?: string; kids?: N[]; color: number; first?: number; firstNote?: string; parent?: N; pos?: T.Vector3; leaves?: N[]; mesh?: T.Mesh; m?: T.MeshStandardMaterial; i?: number };
const leaf = (id: string, name: string, color: number, first: number, firstNote: string): N => ({ id, name, age: 0, color, first, firstNote });
const node = (id: string, name: string, age: number, when: string, kids: N[]): N => ({ id, name, age, when, kids, color: 0xdfe3ff });
export const LEAVES = [
  leaf("bacteria", "Bacteria", 0x4fc3c0, 3500, "about 3.5 billion years ago (debated)"),
  leaf("archaea", "Archaea", 0xff8a5c, 3500, "chemical traces, perhaps 3.5 billion years ago (debated)"),
  leaf("plants", "Plants", 0x5cc05c, 470, "land plants: about 470 million years ago"),
  leaf("fungi", "Fungi", 0xd9a066, 900, "about 900 million to 1 billion years ago (debated)"),
  leaf("molluscs", "Molluscs", 0xb08cff, 530, "about 530 million years ago"),
  leaf("insects", "Insects", 0xf2b84b, 400, "about 400 million years ago"),
  leaf("fish", "Ray-finned fish", 0x5b9bff, 420, "about 420 million years ago"),
  leaf("amphibians", "Amphibians", 0x9be15d, 330, "early relatives about 330 million years ago"),
  leaf("mammals", "Mammals", 0xff7a9a, 205, "early relatives about 205 million years ago"),
  leaf("lizards", "Lizards and snakes", 0x3fbf9f, 240, "about 240 million years ago"),
  leaf("crocodiles", "Crocodiles", 0x8fae4f, 230, "crocodile line about 230 million years ago"),
  leaf("birds", "Birds", 0x7cc7ff, 150, "about 150 million years ago (Archaeopteryx)"),
];
const L = Object.fromEntries(LEAVES.map((l) => [l.id, l]));
const ROOT = node("luca", "LUCA, the last universal common ancestor", 4200, "about 4.2 billion years ago (estimates range from about 3.5 to 4.3)", [
  L.bacteria,
  node("ae", "Archaea and the line to eukaryotes part", 2700, "very uncertain, perhaps 2 to 3 billion years ago", [L.archaea,
    node("euk", "First eukaryotes (cells with a nucleus)", 1600, "about 1.6 billion years ago (estimates 1.2 to 1.9)", [L.plants,
      node("of", "Animals and fungi part", 1300, "about 1.3 billion years ago (estimates 1 to 1.5)", [L.fungi,
        node("bil", "First animals with a left and right side", 690, "about 690 million years ago (estimates 600 to 800)", [
          node("pro", "Molluscs and insects part", 640, "about 640 million years ago", [L.molluscs, L.insects]),
          node("ost", "Bony fish and four-legged animals part", 435, "about 435 million years ago", [L.fish,
            node("tet", "Amphibians and egg-on-land animals part", 352, "about 352 million years ago", [L.amphibians,
              node("amn", "Mammals and reptiles part", 319, "about 319 million years ago", [L.mammals,
                node("rep", "Lizards and the crocodile-bird line part", 280, "about 280 million years ago", [L.lizards,
                  node("arc", "Crocodiles and birds part", 245, "about 245 million years ago", [L.crocodiles, L.birds])])])])])])])])])]);
const ALL: N[] = []; (function walk(n: N, p?: N) { n.parent = p; ALL.push(n); n.kids?.forEach((k) => walk(k, n)); n.leaves = n.kids ? n.kids.flatMap((k) => k.leaves!) : [n]; })(ROOT, undefined);
// leaves are filled bottom-up, so fill them again in the right order
(function fill(n: N): N[] { n.leaves = n.kids ? n.kids.flatMap(fill) : [n]; return n.leaves; })(ROOT);
const TOP = 7, MAX = 4200, K = 50;
const sm = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
const said = (a: number) => (a <= 0.5 ? "today" : a < 1000 ? `about ${Math.round(a / (a < 100 ? 5 : 10)) * (a < 100 ? 5 : 10)} million years ago` : `about ${(a / 1000).toFixed(1)} billion years ago`);
/** A branch that fans out quickly and then rises straight, with height exactly in step with u. */
class Branch extends T.Curve<T.Vector3> { constructor(public a: T.Vector3, public b: T.Vector3) { super(); } getPoint(u: number, o = new T.Vector3()) { const e = 1 - (1 - Math.min(1, u * 1.15)) ** 2.6; return o.set(this.a.x + (this.b.x - this.a.x) * e, this.a.y + (this.b.y - this.a.y) * u, this.a.z + (this.b.z - this.a.z) * e); } }
// Small figures for each group, about 0.5 across, made from simple shapes.
function figure(id: string, c: number): T.Group {
  const o = new T.Group(), m = mat(c, { roughness: 0.5 }), d = mat(new T.Color(c).multiplyScalar(0.6).getHex(), { roughness: 0.55 }), eye = mat(0x14182e), sph = (r: number, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1, mm = m, to: T.Object3D = o) => { const s = mesh(new T.SphereGeometry(r, 18, 12), mm, to, x, y, z); s.scale.set(sx, sy, sz); return s; };
  const tube = (p: number[][], r: number, mm = d, to: T.Object3D = o) => mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(([x, y, z]) => V(x, y, z))), 12, r, 5), mm, to);
  if (id === "bacteria") { const b = mesh(new T.CapsuleGeometry(0.09, 0.24, 6, 14), m, o); b.rotation.z = 1.2; tube([[0.15, -0.05, 0], [0.25, -0.02, 0.03], [0.33, -0.08, 0], [0.42, -0.04, 0.02]], 0.01); }
  else if (id === "archaea") { const g = new T.IcosahedronGeometry(0.15, 3), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = V(p.getX(i), p.getY(i), p.getZ(i)), k = 1 + 0.12 * Math.sin(v.x * 30) * Math.cos(v.y * 24); p.setXYZ(i, v.x * k, v.y * k, v.z * k); } g.computeVertexNormals(); mesh(g, m, o); for (let k = 0; k < 5; k++) { const a = (k / 5) * 6.28; tube([[Math.cos(a) * 0.14, Math.sin(a) * 0.14, 0], [Math.cos(a) * 0.24, Math.sin(a) * 0.24, 0.05], [Math.cos(a + 0.3) * 0.32, Math.sin(a + 0.3) * 0.32, 0]], 0.008); } }
  else if (id === "plants") { tube([[0, -0.2, 0], [0.02, 0, 0], [0, 0.22, 0]], 0.018, d); for (const [y, s] of [[-0.08, 1], [0.02, -1], [0.12, 1]] as [number, number][]) { const l = sph(0.09, s * 0.09, y, 0, 1, 0.35, 0.55); l.rotation.z = s * 0.5; } sph(0.06, 0, 0.24, 0, 1, 1, 1, mat(0xffd35c)); }
  else if (id === "fungi") { const cap = mesh(new T.LatheGeometry([V(0, 0.12), V(0.12, 0.1), V(0.2, 0.02), V(0.19, 0), V(0, 0.02)].map((v) => new T.Vector2(v.x, v.y)), 20), m, o); cap.position.y = 0.04; mesh(new T.LatheGeometry([new T.Vector2(0, -0.2), new T.Vector2(0.06, -0.2), new T.Vector2(0.045, -0.05), new T.Vector2(0.05, 0.07), new T.Vector2(0, 0.07)], 14), mat(0xf3e6d0), o); }
  else if (id === "molluscs") { sph(0.08, 0, -0.12, 0, 2.6, 0.6, 1, mat(0xd6c2a8)); for (let k = 0; k < 14; k++) { const a = k * 0.55, r = 0.13 * Math.exp(-k * 0.11); sph(0.07 * Math.exp(-k * 0.1), Math.cos(a) * r - 0.02, Math.sin(a) * r + 0.03, 0.02 * k * 0.3); } tube([[0.17, -0.1, 0], [0.24, 0.02, 0.02], [0.26, 0.08, 0]], 0.01, mat(0xd6c2a8)); }
  else if (id === "insects") { sph(0.06, 0.2, 0, 0, 1, 1, 1, d); sph(0.07, 0.08, 0, 0, 1.2, 0.9, 0.9, d); sph(0.07, -0.13, 0, 0, 2.2, 0.85, 0.85, m); const w = new T.MeshPhysicalMaterial({ color: 0xe8f1ff, transparent: true, opacity: 0.55, roughness: 0.2, side: T.DoubleSide }); for (const s of [-1, 1]) { const wg = sph(0.1, 0.02, 0.06, s * 0.12, 1.8, 0.12, 0.7, w); wg.rotation.x = s * 0.5; for (let k = -1; k <= 1; k++) tube([[0.08 + k * 0.05, -0.03, s * 0.03], [0.1 + k * 0.08, -0.08, s * 0.12], [0.1 + k * 0.1, -0.16, s * 0.16]], 0.007); tube([[0.24, 0.03, s * 0.02], [0.3, 0.1, s * 0.06], [0.36, 0.12, s * 0.08]], 0.005); } }
  else if (id === "fish") { sph(0.1, 0, 0, 0, 2.2, 1.1, 0.6); const t = mesh(new T.ConeGeometry(0.1, 0.14, 4), d, o, -0.27, 0, 0); t.rotation.z = -Math.PI / 2; t.scale.set(1, 1, 0.25); const f = mesh(new T.ConeGeometry(0.05, 0.1, 4), d, o, 0, 0.12, 0); f.scale.set(1, 1, 0.2); sph(0.018, 0.16, 0.03, 0.05, 1, 1, 1, eye); }
  else if (id === "amphibians") { sph(0.12, 0, -0.03, 0, 1.3, 0.75, 1); sph(0.08, 0.13, 0.02, 0, 1.1, 0.7, 1.2); for (const s of [-1, 1]) { sph(0.03, 0.17, 0.08, s * 0.05, 1, 1, 1, m); sph(0.017, 0.185, 0.09, s * 0.06, 1, 1, 1, eye); tube([[-0.08, -0.05, s * 0.1], [-0.02, -0.12, s * 0.2], [-0.14, -0.13, s * 0.18]], 0.025, m); tube([[0.1, -0.07, s * 0.08], [0.14, -0.13, s * 0.14]], 0.018, m); } }
  else if (id === "mammals") { sph(0.12, 0, 0, 0, 1.5, 1, 1); sph(0.08, 0.17, 0.04, 0, 1.3, 1, 1); for (const s of [-1, 1]) { const e = mesh(new T.CylinderGeometry(0.05, 0.05, 0.015, 16), mat(0xffb3c4), o, 0.14, 0.12, s * 0.06); e.rotation.x = Math.PI / 2; e.rotation.z = 0.3; sph(0.014, 0.25, 0.07, s * 0.035, 1, 1, 1, eye); } tube([[-0.17, -0.02, 0], [-0.28, 0.0, 0.03], [-0.36, 0.06, 0]], 0.012, m); for (const x of [-0.09, 0.09]) for (const s of [-1, 1]) mesh(new T.CylinderGeometry(0.02, 0.02, 0.1, 8), m, o, x, -0.11, s * 0.06); }
  else if (id === "lizards") { tube([[0.24, 0.02, 0], [0.12, 0, 0.02], [-0.04, 0, -0.02], [-0.2, -0.01, 0.04], [-0.36, 0.0, -0.04]], 0.045, m); sph(0.05, 0.27, 0.02, 0, 1.5, 0.8, 1); for (const x of [0.1, -0.08]) for (const s of [-1, 1]) tube([[x, -0.01, s * 0.03], [x + 0.03, -0.04, s * 0.1], [x + 0.05, -0.08, s * 0.11]], 0.014, m); }
  else if (id === "crocodiles") { sph(0.1, 0, 0, 0, 2, 0.6, 0.9); const sn = mesh(new T.ConeGeometry(0.06, 0.26, 10), m, o, 0.3, 0, 0); sn.rotation.z = -Math.PI / 2; sn.scale.set(1, 1, 0.45); tube([[-0.18, 0, 0], [-0.3, 0, 0.03], [-0.42, 0.02, -0.02]], 0.04, m); for (const x of [0.1, -0.1]) for (const s of [-1, 1]) tube([[x, -0.02, s * 0.06], [x + 0.02, -0.08, s * 0.11]], 0.018, d); for (const s of [-1, 1]) sph(0.016, 0.17, 0.05, s * 0.04, 1, 1, 1, eye); }
  else if (id === "birds") { sph(0.1, 0, 0, 0, 1.5, 1, 1); sph(0.06, 0.15, 0.07, 0, 1, 1, 1); const b = mesh(new T.ConeGeometry(0.022, 0.09, 8), mat(0xffb347), o, 0.24, 0.07, 0); b.rotation.z = -Math.PI / 2; for (const s of [-1, 1]) { const w = sph(0.1, -0.02, 0.05, s * 0.09, 1.5, 0.25, 0.9, d); w.rotation.x = s * 0.5; sph(0.012, 0.19, 0.09, s * 0.04, 1, 1, 1, eye); } const t = sph(0.06, -0.17, 0.02, 0, 1.6, 0.3, 1, d); t.rotation.z = 0.3; }
  o.traverse((c) => { (c as T.Mesh).castShadow = false; }); return o;
}
export default function (st: Stage, get: Get): Sim {
  st.view(0.4, 5.0, 14.6, 0, 4.1, 0, 5, 28); const g = st.root, tree = new T.Group(); g.add(tree);
  // Leaves sit on an arc around the trunk, so turning the model shows depth.
  LEAVES.forEach((l, i) => { const a = (-76 + (152 * i) / (LEAVES.length - 1)) * (Math.PI / 180); l.i = i; l.pos = V(4.4 * Math.sin(a), TOP, -4.4 * Math.cos(a) + 3.1); });
  let axis = "", built = false, playing = false, anim = 0;
  const Y = (age: number) => (axis === "even" ? TOP * (1 - age / MAX) : TOP * (1 - Math.log(1 + age / K) / Math.log(1 + MAX / K))), AGE = (y: number) => (axis === "even" ? MAX * (1 - y / TOP) : K * (Math.exp((1 - y / TOP) * Math.log(1 + MAX / K)) - 1));
  const lucaM = mat(0xffe2a8, { emissive: 0xffc35c, emissiveIntensity: 0.7 }), luca = mesh(new T.SphereGeometry(0.16, 28, 18), lucaM, g); const lcaM = mat(0xffd35c, { emissive: 0xffc35c, emissiveIntensity: 1 }), lca = mesh(new T.SphereGeometry(0.15, 24, 16), lcaM, g); lca.castShadow = false;
  const halo = mesh(new T.SphereGeometry(0.3, 24, 16), new T.MeshBasicMaterial({ color: 0xffd35c, transparent: true, opacity: 0.22, depthWrite: false }), lca); halo.castShadow = false;
  // The present moment: a faint plane that rises as the tree grows.
  const plane = mesh(new T.CircleGeometry(5.6, 72), new T.MeshBasicMaterial({ color: 0x9fb2ff, transparent: true, opacity: 0.06, side: T.DoubleSide, depthWrite: false }), g); plane.rotation.x = -Math.PI / 2; plane.castShadow = plane.receiveShadow = false; const rim = mesh(new T.TorusGeometry(5.6, 0.015, 6, 120), new T.MeshBasicMaterial({ color: 0x9fb2ff, transparent: true, opacity: 0.5 }), plane); rim.castShadow = false;
  // A ruler of time on the left.
  const rulerM = mat(0x8c96c8, { roughness: 0.6 }), ruler = mesh(new T.CylinderGeometry(0.025, 0.025, TOP, 10), rulerM, g, -5.6, TOP / 2, 0.6); ruler.castShadow = false;
  const TICKS = [4000, 3000, 2000, 1000, 500, 250, 100, 0].map((a) => { const o = mesh(new T.CylinderGeometry(0.012, 0.012, 0.3, 6), rulerM, g); o.rotation.z = Math.PI / 2; o.castShadow = false; const tag = new T.Object3D(); g.add(tag); return { a, o, tag, on: true }; });
  for (const t of TICKS) st.label(t.a === 0 ? "Today" : t.a >= 1000 ? `${t.a / 1000} billion years ago` : `${t.a} million`, t.tag, () => get<boolean>("labels") && t.on, true);
  const nowTag = new T.Object3D(); g.add(nowTag); st.label("Now showing", nowTag, () => false);
  const tips = new Map<N, { dot: T.Mesh; fig: T.Group; tag: T.Object3D }>();
  for (const l of LEAVES) { const dot = mesh(new T.SphereGeometry(0.06, 14, 10), mat(l.color, { emissive: l.color, emissiveIntensity: 0.6 }), g); dot.castShadow = false; const fig = figure(l.id, l.color); fig.scale.setScalar(1.25); g.add(fig); const tag = new T.Object3D(); g.add(tag); st.label(l.name, tag, () => get<boolean>("labels") && fig.visible); tips.set(l, { dot, fig, tag }); }
  const lucaTag = new T.Object3D(); g.add(lucaTag); st.label("LUCA", lucaTag, () => get<boolean>("labels"));
  const stemTag = new T.Object3D(); g.add(stemTag); st.label("Partners move in here (mitochondria)", stemTag, () => get<boolean>("labels") && !pair() && grown() < 2700 && grown() > 1000);
  const lcaTag = new T.Object3D(); g.add(lcaTag); const lcaEl = st.label("", lcaTag, () => lca.visible);
  const nodeDots: T.Mesh[] = [];
  function build() {
    empty(tree); nodeDots.length = 0; ROOT.pos = V(0, Y(ROOT.age), 0.6);
    for (const n of ALL) if (n.kids) { const ls = n.leaves!; const c = ls.reduce((s, l) => s.add(l.pos!), V()).multiplyScalar(1 / ls.length); n.pos = n === ROOT ? ROOT.pos : V(c.x * 0.92, Y(n.age), c.z * 0.92 + 0.05); }
    for (const n of ALL) { if (n.kids) { const d = mesh(new T.SphereGeometry(0.075, 14, 10), mat(0xdfe3ff, { roughness: 0.4 }), tree); d.position.copy(n.pos!); d.castShadow = false; d.userData.n = n; nodeDots.push(d); } if (!n.parent) continue; const r = 0.035 + 0.06 * Math.sqrt(n.leaves!.length / LEAVES.length); n.m = mat(n.kids ? 0xd7dcf5 : n.color, { roughness: 0.45, transparent: true, opacity: 1 }); n.mesh = mesh(new T.TubeGeometry(new Branch(n.parent.pos!, n.pos!), 64, r, 10), n.m, tree); n.mesh.castShadow = false; }
    luca.position.copy(ROOT.pos!); lucaTag.position.copy(ROOT.pos!).add(V(0.5, -0.1, 0));
    const eu = ALL.find((n) => n.id === "euk")!, ae = ALL.find((n) => n.id === "ae")!; stemTag.position.copy(new Branch(ae.pos!, eu.pos!).getPoint(0.6));
    let last = 99; for (const t of [...TICKS].reverse()) { const y = Y(t.a); t.o.position.set(-5.6, y, 0.6); t.on = last - y > 0.42; if (t.on) last = y; t.o.visible = t.on; t.tag.position.set(-6.5, y, 0.6); }
    built = true;
  }
  const grown = () => AGE(TOP * (playing ? anim : get("grow"))), pair = () => get<string>("a") !== get<string>("b");
  const lcaOf = (a: N, b: N) => { const up = new Set<N>(); for (let n: N | undefined = a; n; n = n.parent) up.add(n); let n: N | undefined = b; while (n && !up.has(n)) n = n.parent; return n!; };
  return {
    frame(dt) {
      if (axis !== get<string>("axis")) { axis = get<string>("axis"); build(); }
      if (playing) { anim += dt * 0.075; if (anim >= get("grow")) { anim = get("grow"); playing = false; } }
      const now = grown(), yNow = Y(now), A = L[get<string>("a")], B = L[get<string>("b")], two = A !== B, c = lcaOf(A, B), path = new Set<N>();
      if (two) for (const s of [A, B]) for (let n: N | undefined = s; n && n !== c; n = n.parent) path.add(n);
      plane.position.y = yNow + 0.002; plane.visible = now > 0.5;
      for (const n of ALL) { if (!n.mesh) continue; const a = n.parent!.pos!, b = n.pos!, f = Math.max(0, Math.min(1, (yNow - a.y) / (b.y - a.y))), cnt = n.mesh.geometry.index!.count, seg = Math.ceil(f * 64); n.mesh.geometry.setDrawRange(0, Math.min(cnt, seg * 10 * 6)); n.mesh.visible = f > 0; const on = path.has(n); n.m!.emissive.setHex(on ? 0xffb43a : 0x000000); n.m!.emissiveIntensity = on ? 0.55 : 0; n.m!.color.setHex(on ? 0xffd27a : n.kids ? 0xd7dcf5 : n.color); n.m!.opacity = two && !on ? 0.45 : 1; n.m!.depthWrite = !two || on; }
      for (const d of nodeDots) { const n = d.userData.n as N; d.visible = now <= n.age + 0.01 && n !== ROOT; }
      lca.visible = two && now <= c.age; if (lca.visible) { lca.position.copy(c.pos!); lca.scale.setScalar(1 + 0.12 * Math.sin(performance.now() / 300)); lcaTag.position.copy(c.pos!).add(V(0, -0.15, 0)); lcaEl.textContent = `Last common ancestor: about ${c.age < 1000 ? c.age + " million" : (c.age / 1000).toFixed(1) + " billion"} years ago`; }
      for (const [l, t] of tips) { const p = l.parent!, live = now <= p.age, f = Math.max(0, Math.min(1, (yNow - p.pos!.y) / (l.pos!.y - p.pos!.y))); const at = new Branch(p.pos!, l.pos!).getPoint(f); t.dot.visible = live && now > l.first!; t.dot.position.copy(at); t.fig.visible = live && now <= l.first!; t.fig.position.copy(at).add(V(0, 0.32, 0)); t.fig.rotation.y = Math.sin(performance.now() / 1400 + l.i!) * 0.35 - 0.25; t.tag.position.copy(t.fig.position).add(V(0, l.i! % 2 ? 0.62 : 0.2, 0)); }
      nowTag.position.set(-5.6, yNow, 0.6);
    },
    read() {
      const now = grown(), A = L[get<string>("a")], B = L[get<string>("b")], c = lcaOf(A, B), alive = LEAVES.filter((l) => now <= l.parent!.age).length;
      return [["Time", said(now)], [A === B ? "Pick two different groups" : `Last common ancestor of ${A.name.toLowerCase()} and ${B.name.toLowerCase()}`, A === B ? "Choose a second group to compare" : `${c.name}: ${c.when}`], ["Branches shown", `${alive} of ${LEAVES.length}`], [`First fossils of ${A.name.toLowerCase()}`, A.firstNote!]];
    },
    change(id) { if (id === "grow") playing = false; },
    press(id) { if (id === "play") { playing = true; anim = 0; } },
  };
}
