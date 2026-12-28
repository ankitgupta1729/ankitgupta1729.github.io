import * as T from "three"; import { Stage, mat, mesh, rod, V, TAU, empty, Arrow } from "../stage"; import type { Get, Sim } from "../types";
// Five insects built on one body plan: head, thorax (with six legs and four wings) and abdomen, plus their life cycles.
type Kind = "dragonfly" | "beetle" | "butterfly" | "bee" | "ant";
export const BUGS: Record<Kind, { name: string; when: string; hz: number; beat: string; amp: number; s: number; cycle: string; stages: string[] }> = {
  dragonfly: { name: "Dragonfly (Odonata)", when: "Dragonfly relatives about 320 million years ago; some had wings 70 cm across", hz: 38, beat: "about 30 to 40", amp: 0.55, s: 1, cycle: "Incomplete: egg, nymph, adult (no pupa)", stages: ["Eggs laid in a water plant", "Nymph: lives under water and hunts there for months or years", "No pupa: the nymph climbs a stem, splits its skin and the adult crawls out", "Adult: four wings, each moved by its own muscles"] },
  beetle: { name: "Ladybird, a beetle (Coleoptera)", when: "Beetles about 300 million years ago; about 400,000 named kinds today", hz: 85, beat: "roughly 80 (beetles vary a lot)", amp: 0.85, s: 1.45, cycle: "Complete: egg, larva, pupa, adult", stages: ["Eggs: a cluster of yellow eggs on a leaf", "Larva: long, spiky and hungry, nothing like the adult", "Pupa: fixed to a leaf; inside, the body is rebuilt", "Adult: the front wings are hard covers (elytra); only the back wings fly"] },
  butterfly: { name: "Monarch butterfly (Lepidoptera)", when: "Moths about 200 million years ago; butterflies about 100 million", hz: 8, beat: "about 5 to 12", amp: 1.0, s: 1, cycle: "Complete: egg, larva, pupa, adult", stages: ["Egg: a single ridged egg on a milkweed leaf", "Larva (caterpillar): eats and grows, shedding its skin five times", "Pupa (chrysalis): the caterpillar's body is broken down and rebuilt", "Adult: wings covered in tiny scales; it walks on four legs, the front two are tiny"] },
  bee: { name: "Honey bee (Hymenoptera)", when: "Bees about 120 million years ago, from wasp ancestors", hz: 230, beat: "about 230", amp: 0.95, s: 1.6, cycle: "Complete: egg, larva, pupa, adult", stages: ["Egg: one egg standing in each wax cell", "Larva: a legless grub, fed by worker bees", "Pupa: the cell is capped with wax while the body is rebuilt", "Adult: two small wings on each side hook together and beat as one"] },
  ant: { name: "Ant queen (Hymenoptera)", when: "Ants about 140 million years ago (DNA estimate); oldest fossils about 100 million", hz: 0, beat: "not well measured: queens fly once, then shed their wings", amp: 0.85, s: 1.5, cycle: "Complete: egg, larva, pupa, adult", stages: ["Eggs: tiny, cared for by worker ants", "Larva: a legless grub, fed by the workers", "Pupa: often inside a silk cocoon", "Adult: a winged queen; workers never have wings"] },
};
const STAGES = ["egg", "larva", "pupa", "adult"];
type Wing = { p: T.Object3D; side: number; pair: number; rest: T.Euler; elytron?: boolean };
type Built = { g: T.Group; wings: Wing[]; parts: Record<string, T.Mesh[]>; mats: T.Material[] };
const PARTC: Record<string, number> = { head: 0x5b74ff, thorax: 0xf2b84b, abdomen: 0xff6f52 };
/** A wing outline from leading and trailing edges; span along +z, chord along x, with a drawn pattern. */
function wing(kind: string, S: number, C: number, hind: boolean) {
  const sh = new T.Shape();
  if (kind === "butterfly") { if (!hind) { sh.moveTo(0, 0.05 * C); sh.quadraticCurveTo(0.5 * S, 0.32 * C, 0.96 * S, 0.24 * C); sh.quadraticCurveTo(1.02 * S, -0.05 * C, 0.82 * S, -0.5 * C); sh.quadraticCurveTo(0.4 * S, -0.42 * C, 0, -0.1 * C); } else { sh.moveTo(0, 0.02 * C); sh.quadraticCurveTo(0.5 * S, 0.22 * C, 0.68 * S, 0.0); sh.quadraticCurveTo(0.8 * S, -0.55 * C, 0.32 * S, -0.75 * C); sh.quadraticCurveTo(0.05 * S, -0.55 * C, 0, -0.06 * C); } }
  else { const N = 40, fr: [number, number][] = [], bk: [number, number][] = [], b = hind && kind === "dragonfly" ? 0.32 : 0.6; for (let i = 0; i <= N; i++) { const t = i / N, sn = Math.sin(Math.PI * Math.min(0.999, 0.03 + t * 0.97)); fr.push([t * S, C * 0.32 * sn ** 0.45 + 0.01]); bk.push([t * S, -C * 0.68 * sn ** b - 0.01]); } sh.moveTo(fr[0][0], fr[0][1]); fr.slice(1).forEach((q) => sh.lineTo(q[0], q[1])); bk.reverse().forEach((q) => sh.lineTo(q[0], q[1])); }
  const geo = new T.ShapeGeometry(sh, 24), pa = geo.attributes.position as T.BufferAttribute, uv = new Float32Array(pa.count * 2); geo.computeBoundingBox(); const bb = geo.boundingBox!;
  for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i); uv[i * 2] = (x - bb.min.x) / (bb.max.x - bb.min.x); uv[i * 2 + 1] = (y - bb.min.y) / (bb.max.y - bb.min.y); pa.setXYZ(i, y, 0, x); }
  geo.setAttribute("uv", new T.BufferAttribute(uv, 2)); geo.computeVertexNormals();
  // The pattern: veins for clear wings; orange cells, black veins and a dotted black border for the monarch.
  const W = 256, H = 128, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d")!, P = (u: number, v: number): [number, number] => [((u - bb.min.x) / (bb.max.x - bb.min.x)) * W, (1 - (v - bb.min.y) / (bb.max.y - bb.min.y)) * H];
  const pts = sh.getPoints(40); x.beginPath(); pts.forEach((q, i) => x[i ? "lineTo" : "moveTo"](...P(q.x, q.y))); x.closePath();
  if (kind === "butterfly") { x.fillStyle = hind ? "#e98a1e" : "#f08f1c"; x.fill(); x.save(); x.clip(); x.strokeStyle = "#1b1410"; x.lineWidth = 3; for (let k = 0; k < 7; k++) { x.beginPath(); x.moveTo(...P(0, 0)); const q = pts[Math.round(8 + k * 4.2) % pts.length]; x.lineTo(...P(q.x * 0.98, q.y * 0.98)); x.stroke(); } x.restore(); x.beginPath(); pts.forEach((q, i) => x[i ? "lineTo" : "moveTo"](...P(q.x, q.y))); x.closePath(); x.lineWidth = 22; x.strokeStyle = "#16110e"; x.stroke(); x.fillStyle = "#fff"; pts.forEach((q, i) => { if (i % 2 || q.x < S * 0.2) return; const [a, b2] = P(q.x, q.y), [c, d] = P(0, 0), l = Math.hypot(a - c, b2 - d); x.beginPath(); x.arc(a + ((c - a) / l) * 6, b2 + ((d - b2) / l) * 6, 2.6, 0, TAU); x.fill(); }); }
  else { x.fillStyle = kind === "beetle" ? "rgba(200,190,170,0.45)" : "rgba(215,230,250,0.28)"; x.fill(); x.save(); x.clip(); x.strokeStyle = "rgba(40,40,50,0.85)"; x.lineWidth = 1.6; for (let k = 0; k < 6; k++) { x.beginPath(); x.moveTo(...P(0, (k / 5 - 0.6) * C * 0.2)); x.quadraticCurveTo(...P(S * 0.5, (k / 5 - 0.6) * C * 0.75), ...P(S, (k / 5 - 0.5) * C * 0.5)); x.stroke(); } if (kind === "dragonfly") { x.lineWidth = 0.7; for (let k = 0; k < 90; k++) { const u = (k / 90) * S; x.beginPath(); x.moveTo(...P(u, C * 0.4)); x.lineTo(...P(u + 0.01, -C * 0.8)); x.stroke(); } x.fillStyle = "#2a2018"; x.fillRect(...P(S * 0.82, C * 0.3), (0.08 * W) / 1, H * 0.12); } x.restore(); x.lineWidth = 2; x.strokeStyle = "rgba(30,30,40,0.9)"; x.stroke(); }
  const tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace;
  return { geo, m: new T.MeshStandardMaterial({ map: tex, transparent: true, side: T.DoubleSide, depthWrite: kind === "butterfly", roughness: 0.3, metalness: 0.1, alphaTest: kind === "butterfly" ? 0.5 : 0 }) };
}
const curve = (p: number[][]) => new T.CatmullRomCurve3(p.map((q) => V(q[0], q[1], q[2])));
/** A body part turned on a lathe along -x: r(t) gives the radius from front (t = 0) to back (t = 1), col(t) the colour. */
function lathe(L: number, r: (t: number) => number, col: (t: number) => number) { const pts: T.Vector2[] = []; for (let i = 0; i <= 40; i++) { const t = i / 40; pts.push(new T.Vector2(Math.max(0.001, r(t)), -t * L)); } const g = new T.LatheGeometry(pts, 28), pa = g.attributes.position as T.BufferAttribute, c = new Float32Array(pa.count * 3), k = new T.Color(); for (let i = 0; i < pa.count; i++) { k.set(col(-pa.getY(i) / L)); k.toArray(c, i * 3); } g.setAttribute("color", new T.BufferAttribute(c, 3)); g.rotateZ(-Math.PI / 2); return g; }
function adult(kind: Kind, larval = false): Built {
  const g = new T.Group(), wings: Wing[] = [], parts: Record<string, T.Mesh[]> = { head: [], thorax: [], abdomen: [] }, mats: T.Material[] = [];
  const add = (k: string, m: T.Mesh) => { parts[k].push(m); m.userData.nat = m.material; return m; };
  const vc = (o: T.MeshStandardMaterialParameters = {}) => { const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.08, ...o }); mats.push(m); return m; };
  const ell = (k: string, m: T.Material, x: number, y: number, z: number, sx: number, sy: number, sz: number, to: T.Object3D = g) => { const o = mesh(new T.SphereGeometry(1, 28, 18), m, to, x, y, z); o.scale.set(sx, sy, sz); if (k) add(k, o); return o; };
  const legM = mat(0x1c1a1a, { roughness: 0.5 });
  // Body dimensions: body height, thorax half-length, head radius, abdomen length.
  const D = { dragonfly: [0.3, 0.2, 0.12, 1.35], beetle: [0.2, 0.12, 0.08, 0.38], butterfly: [0.36, 0.14, 0.075, 0.55], bee: [0.26, 0.13, 0.1, 0.46], ant: [0.25, 0.17, 0.11, 0.42] }[kind], [hy, th, hr, AL] = D;
  const body = new T.Group(); body.position.y = hy; g.add(body);
  const one = (c: number) => () => c, bands = (a: number, b: number, n: number, w = 0.5) => (t: number) => ((t * n) % 1) < w ? a : b;
  if (kind === "dragonfly") {
    const c = larval ? 0x6a5a3a : 0x2f6fc9; add("thorax", ell("", mat(larval ? 0x6a5a3a : 0x3f7a4a, { roughness: 0.4 }), 0, 0, 0, th * 1.15, 0.13, 0.12, body));
    add("abdomen", mesh(lathe(larval ? 0.75 : AL, (t) => (larval ? 0.13 * Math.sin(Math.PI * (0.15 + t * 0.85)) ** 0.6 + 0.02 : 0.055 * (1 + 0.6 * Math.exp(-(((t - 0.04) / 0.06) ** 2)) - 0.25 * t + 0.25 * t ** 6)), larval ? one(c) : (t) => ((t * 9) % 1 < 0.12 ? 0x10141c : c)), vc(), body, -th * 0.9, 0, 0));
    add("head", ell("", mat(larval ? 0x5a4a30 : 0x2a3a4a), th * 1.2, 0, 0, 0.07, hr * 0.9, hr, body)); for (const s of [-1, 1]) add("head", ell("", mat(larval ? 0x3a3020 : 0x2aa0a0, { roughness: 0.2, metalness: 0.2 }), th * 1.25 + 0.03, 0.05, s * 0.075, 0.1, 0.11, 0.09, body));
  } else if (kind === "beetle") {
    const bk = mat(0x141216, { roughness: 0.35 }); add("abdomen", ell("", bk, -0.16, -0.03, 0, 0.26, 0.09, 0.22, body)); add("thorax", ell("", bk, 0.1, 0.02, 0, 0.1, 0.09, 0.16, body)); for (const s of [-1, 1]) add("thorax", ell("", mat(0xf4f0e6), 0.15, 0.06, s * 0.1, 0.04, 0.03, 0.045, body));
    add("head", ell("", bk, 0.2, -0.01, 0, 0.06, 0.06, 0.08, body)); for (const s of [-1, 1]) add("head", ell("", mat(0xf4f0e6), 0.245, 0.01, s * 0.04, 0.02, 0.022, 0.022, body));
  } else if (kind === "butterfly") {
    const bk = mat(0x1c1716, { roughness: 0.7 }); add("thorax", ell("", bk, 0, 0, 0, th, 0.08, 0.075, body)); add("abdomen", mesh(lathe(AL, (t) => 0.055 * Math.sin(Math.PI * (0.12 + t * 0.85)) ** 0.5, (t) => ((t * 14) % 1 < 0.2 ? 0xeeeeee : 0x1c1716)), vc({ roughness: 0.7 }), body, -th * 0.9, 0, 0));
    add("head", ell("", bk, th + 0.05, 0, 0, hr, hr, hr, body)); for (const s of [-1, 1]) add("head", ell("", mat(0x3a3028, { roughness: 0.3 }), th + 0.08, 0.02, s * 0.05, 0.035, 0.04, 0.035, body));
  } else if (kind === "bee") {
    add("thorax", ell("", mat(0xb07a2a, { roughness: 0.95 }), 0, 0.01, 0, th * 1.1, 0.14, 0.13, body)); add("abdomen", mesh(lathe(AL, (t) => 0.16 * Math.sin(Math.PI * (0.06 + t * 0.9)) ** 0.7, bands(0xd8962a, 0x241a12, 6, 0.55)), vc({ roughness: 0.75 }), body, -th - 0.03, -0.03, 0)).rotation.z = 0.25;
    add("head", ell("", mat(0x2a2018), th + 0.08, -0.01, 0, 0.07, hr, hr * 1.05, body)); for (const s of [-1, 1]) add("head", ell("", mat(0x15110e, { roughness: 0.2 }), th + 0.09, 0.02, s * 0.075, 0.05, 0.075, 0.035, body));
  } else {
    const rc = 0x8a3a1e, dk = 0x2a1a14; add("thorax", ell("", mat(rc, { roughness: 0.35 }), 0, 0.02, 0, th, 0.09, 0.085, body)); add("abdomen", ell("", mat(rc, { roughness: 0.35 }), -th - 0.04, 0.0, 0, 0.04, 0.06, 0.04, body)); add("abdomen", mesh(lathe(AL, (t) => 0.16 * Math.sin(Math.PI * (0.05 + t * 0.9)) ** 0.6, one(dk)), vc({ roughness: 0.3 }), body, -th - 0.08, -0.01, 0)).rotation.z = 0.2;
    add("head", ell("", mat(rc, { roughness: 0.35 }), th + 0.1, 0.02, 0, 0.1, 0.085, 0.09, body)); for (const s of [-1, 1]) { add("head", ell("", mat(0x15110e), th + 0.13, 0.05, s * 0.075, 0.03, 0.03, 0.02, body)); rod(V(th + 0.19, 0, s * 0.03), V(th + 0.25, -0.02, s * 0.0), 0.012, mat(rc), body); }
  }
  // Six legs from the thorax: hip, thigh, shin and foot. The monarch's front pair is tiny.
  for (let k = 0; k < 3; k++) for (const s of [-1, 1]) {
    const ax = th * (0.5 - k * 0.5) * (kind === "dragonfly" ? 0.6 : 1), sm = kind === "butterfly" && k === 0 ? 0.35 : 1, L = ({ dragonfly: 0.3, beetle: 0.18, butterfly: 0.34, bee: 0.27, ant: 0.3 } as Record<Kind, number>)[kind] * sm, a = V(ax, hy - 0.06, s * 0.04), dirx = k === 0 ? 0.7 : k === 1 ? 0.1 : -0.7;
    const knee = V(ax + dirx * L * 0.35, hy + (kind === "dragonfly" ? 0.02 : 0.05) * sm, s * (0.05 + L * 0.55)), foot = sm < 1 ? V(ax + 0.1, hy - 0.08, s * 0.08) : V(ax + dirx * L * 0.6, 0.01, s * (0.07 + L * 0.95)), toe = foot.clone().add(V(dirx * 0.06, 0, s * 0.04));
    rod(a, knee, 0.012 * Math.min(1, sm * 1.5), legM, g); rod(knee, foot, 0.009, legM, g); if (sm === 1) rod(foot, toe, 0.007, legM, g);
    if (kind === "bee" && k === 2) mesh(new T.SphereGeometry(0.035, 10, 8), mat(0xf2c230), g, foot.x * 0.5 + knee.x * 0.5, (foot.y + knee.y) / 2, (foot.z + knee.z) / 2);
  }
  // Antennae.
  const am = mat(0x1c1716, { roughness: 0.5 }), hx = th + (kind === "beetle" ? 0.1 : 0.12);
  for (const s of [-1, 1]) {
    if (kind === "butterfly") { const c = curve([[hx, hy + 0.04, s * 0.02], [hx + 0.2, hy + 0.25, s * 0.08], [hx + 0.38, hy + 0.38, s * 0.14]]); mesh(new T.TubeGeometry(c, 16, 0.007, 5), am, g); mesh(new T.SphereGeometry(0.022, 10, 8), am, g, hx + 0.38, hy + 0.38, s * 0.14).scale.set(1.6, 1, 1); }
    else if (kind === "bee" || kind === "ant") { const e = V(hx + 0.04, hy + 0.12, s * 0.05); rod(V(hx, hy + 0.04, s * 0.03), e, 0.01, am, g); rod(e, V(hx + 0.2, hy + 0.1, s * 0.12), 0.009, am, g); }
    else if (kind === "beetle") { rod(V(hx + 0.08, hy, s * 0.03), V(hx + 0.13, hy + 0.04, s * 0.07), 0.007, am, g); mesh(new T.SphereGeometry(0.012, 8, 6), am, g, hx + 0.13, hy + 0.04, s * 0.07); }
    else rod(V(hx + 0.1, hy + 0.06, s * 0.02), V(hx + 0.16, hy + 0.11, s * 0.04), 0.005, am, g);
  }
  // Wings, hinged on the thorax. Nymphs have only small wing pads.
  if (larval) { for (const s of [-1, 1]) ell("thorax", mat(0x5a4a2c), -0.05, hy + 0.1, s * 0.06, 0.18, 0.015, 0.05); return { g, wings, parts, mats }; }
  const WS: Record<Kind, [number, number, number, number, number]> = { dragonfly: [1.25, 0.2, 1.18, 0.27, 0.15], beetle: [0.75, 0.28, 0.75, 0.28, 0.06], butterfly: [0.95, 0.62, 0.95, 0.62, 0.05], bee: [0.5, 0.17, 0.36, 0.11, 0.06], ant: [0.62, 0.2, 0.44, 0.14, 0.07] };
  const [fs, fc, hs, hc, gap] = WS[kind];
  for (let pair = 0; pair < 2; pair++) for (const s of [-1, 1]) {
    const p = new T.Object3D(); p.position.set(pair ? -gap : gap * 0.6, hy + (kind === "beetle" ? 0.08 : 0.08), s * 0.04); g.add(p);
    if (kind === "beetle" && pair === 0) { const sh = mesh(new T.SphereGeometry(1, 28, 16, s > 0 ? 0 : Math.PI, Math.PI, 0, Math.PI / 2), mat(0xd8261c, { roughness: 0.25, metalness: 0.05, side: T.DoubleSide }), p, -0.16, -0.06, -s * 0.04); sh.scale.set(0.28, 0.2, 0.24); for (const [u, v] of [[0.3, 0.5], [0.65, 0.35], [0.55, 0.8]]) { const sp = mesh(new T.SphereGeometry(0.034, 12, 8), mat(0x111111, { roughness: 0.3 }), p); const th2 = (1 - v) * Math.PI / 2 + 0.15, ph = u * Math.PI * 0.9 + 0.05; sp.position.set(-0.16 - Math.cos(ph) * Math.sin(th2) * 0.28 * 0.98 * (s > 0 ? 1 : 1), -0.06 + Math.cos(th2) * 0.2, -s * 0.04 + s * Math.sin(ph) * Math.sin(th2) * 0.24); sp.scale.y = 0.35; } wings.push({ p, side: s, pair, rest: new T.Euler(), elytron: true }); continue; }
    const w = wing(kind, pair ? hs : fs, pair ? hc : fc, pair === 1); const m = mesh(w.geo, w.m, p); m.castShadow = kind === "butterfly"; if (s < 0) m.scale.z = -1;
    if (kind === "beetle") m.position.x = -0.05;
    const rest = new T.Euler(kind === "butterfly" ? -s * 0.2 : kind === "dragonfly" ? 0 : -s * 0.15, kind === "bee" || kind === "ant" ? s * (pair ? 0.9 : 0.8) : 0, 0); wings.push({ p, side: s, pair, rest });
  }
  return { g, wings, parts, mats };
}
/** The young stages, built from simple smooth pieces. */
function young(kind: Kind, stage: number): T.Group {
  const g = new T.Group(), O = new T.Object3D();
  const seg = (n: number, path: T.Curve<T.Vector3>, r: (t: number) => number, col: (i: number) => number, to = g) => { const im = new T.InstancedMesh(new T.SphereGeometry(1, 16, 12), mat(0xffffff, { roughness: 0.55 }), n), c = new T.Color(); for (let i = 0; i < n; i++) { const t = i / (n - 1), p = path.getPoint(t); O.position.copy(p); O.lookAt(p.clone().add(path.getTangent(t))); O.scale.set(r(t), r(t), r(t) * 0.9); O.updateMatrix(); im.setMatrixAt(i, O.matrix); im.setColorAt(i, c.set(col(i))); } im.castShadow = true; to.add(im); return im; };
  const leaf = (w = 1) => { const l = mesh(new T.SphereGeometry(1, 32, 16), mat(0x4f9a3a, { roughness: 0.6 }), g, 0, 0.02, 0); l.scale.set(0.75 * w, 0.02, 0.42 * w); return l; };
  const cell = (cap: boolean) => { const c = mesh(new T.CylinderGeometry(0.33, 0.33, 0.55, 6, 1, true), mat(0xe9c46a, { roughness: 0.5, side: T.DoubleSide }), g, 0, 0.275, 0); c.rotation.y = Math.PI / 6; mesh(new T.CylinderGeometry(0.33, 0.33, 0.03, 6), mat(0xd9b45a), g, 0, 0.015, 0).rotation.y = Math.PI / 6; if (cap) { const k = mesh(new T.CylinderGeometry(0.32, 0.32, 0.05, 6), mat(0xf0d890, { transparent: true, opacity: 0.45 }), g, 0, 0.57, 0); k.rotation.y = Math.PI / 6; } };
  const egg = (x: number, y: number, z: number, s: number, c: number, ribs = false) => { const e = mesh(new T.SphereGeometry(1, 20, 14), mat(c, { roughness: 0.4 }), g, x, y + s * 1.3, z); e.scale.set(s, s * 1.4, s); if (ribs) for (let k = 0; k < 8; k++) { const r = mesh(new T.TorusGeometry(s * 0.98, s * 0.06, 4, 20, Math.PI), mat(c), g, x, y + s * 1.3, z); r.rotation.y = (k / 8) * Math.PI; r.scale.y = 1.4; } };
  const grub = (s: number, curled: number, col = 0xf3efe4, head = 0xc8a060) => { const c = curve(Array.from({ length: 9 }, (_, i) => { const a = (i / 8) * curled * TAU; return [Math.sin(a) * 0.3 * s, 0.32 * s - Math.cos(a) * 0.3 * s, 0]; })); seg(11, c, (t) => s * (0.1 + 0.05 * Math.sin(Math.PI * t)), (i) => (i === 10 ? head : col)); };
  if (stage === 0) {
    if (kind === "dragonfly") { const st = mesh(new T.CylinderGeometry(0.03, 0.04, 1.1, 10), mat(0x5a8a3a), g, 0, 0.55, 0); st.rotation.z = 0.15; for (let i = 0; i < 14; i++) egg(-0.07 * Math.sin(0.15) + Math.sin(i) * 0.035, 0.15 + i * 0.05, Math.cos(i * 2) * 0.035, 0.022, 0xe8dcb0); }
    else if (kind === "butterfly") { leaf(); egg(0.1, 0.02, 0, 0.09, 0xf0ead0, true); }
    else if (kind === "beetle") { leaf(); for (let i = 0; i < 16; i++) egg(Math.cos(i * 2.4) * 0.03 * Math.sqrt(i) * 1.6, 0.02, Math.sin(i * 2.4) * 0.03 * Math.sqrt(i) * 1.6, 0.04, 0xf2c230); }
    else if (kind === "bee") { cell(false); const e = mesh(new T.CapsuleGeometry(0.035, 0.16, 6, 12), mat(0xf6f2e8), g, 0, 0.14, 0); e.rotation.z = 0.08; }
    else for (let i = 0; i < 12; i++) egg(Math.cos(i * 2.4) * 0.045 * Math.sqrt(i), 0, Math.sin(i * 2.4) * 0.045 * Math.sqrt(i), 0.045, 0xf6f2e8);
  } else if (stage === 1) {
    if (kind === "butterfly") { leaf(1.3); const c = curve([[0.55, 0.12, 0], [0.25, 0.13, 0], [-0.05, 0.14, 0], [-0.4, 0.12, 0]]); seg(13, c, (t) => 0.1 + 0.01 * Math.sin(t * 9), (i) => (i === 0 ? 0x111111 : [0xf2f0e8, 0x111111, 0xf2d020, 0x111111][i % 4])); for (const x of [-0.35, -0.1, 0.15, 0.35]) for (const s of [-1, 1]) mesh(new T.ConeGeometry(0.025, 0.07, 8), mat(0x1a1a1a), g, x, 0.05, s * 0.07).rotation.x = Math.PI; for (const [x, s] of [[0.55, 1], [0.55, -1], [-0.4, 1], [-0.4, -1]]) rod(V(x, 0.2, s * 0.03), V(x + (x > 0 ? 0.08 : -0.08), 0.33, s * 0.06), 0.008, mat(0x111111), g); }
    else if (kind === "beetle") { leaf(1.3); const c = curve([[0.4, 0.1, 0], [0.1, 0.1, 0], [-0.2, 0.09, 0], [-0.45, 0.07, 0]]); seg(10, c, (t) => 0.05 + 0.055 * Math.sin(Math.PI * (0.25 + t * 0.7)), (i) => (i === 0 ? 0x111111 : i === 3 || i === 5 ? 0xe8742a : 0x2a2a34)); for (let k = 0; k < 3; k++) for (const s of [-1, 1]) { const a = V(0.32 - k * 0.08, 0.09, s * 0.04); rod(a, V(a.x + 0.02, 0.12, s * 0.12), 0.01, mat(0x111111), g); rod(V(a.x + 0.02, 0.12, s * 0.12), V(a.x + 0.04, 0.03, s * 0.17), 0.008, mat(0x111111), g); } }
    else if (kind === "bee") { cell(false); g.add(new T.Group()); grub(0.85, 0.55); g.children[g.children.length - 1].position.y = 0.04; }
    else if (kind === "ant") grub(0.8, 0.45, 0xf3efe4, 0xe0d0b0);
    else { const n = adult("dragonfly", true); g.add(n.g); }
  } else if (stage === 2) {
    if (kind === "butterfly") { mesh(new T.CylinderGeometry(0.02, 0.02, 0.9, 8), mat(0x6b4a30), g, 0, 1.0, 0).rotation.z = Math.PI / 2; rod(V(0, 1.0, 0), V(0, 0.9, 0), 0.008, mat(0x111111), g); const ch = mesh(new T.LatheGeometry(Array.from({ length: 24 }, (_, i) => { const t = i / 23; return new T.Vector2(Math.max(0.002, 0.16 * Math.sin(Math.PI * t) ** 0.7 * (1 - 0.3 * t)), 0.9 - t * 0.5); }), 28), mat(0x5fbf6a, { roughness: 0.35 }), g); ch.castShadow = true; const gm = mat(0xf2c84a, { metalness: 0.8, roughness: 0.2 }); for (let k = 0; k < 8; k++) mesh(new T.SphereGeometry(0.014, 8, 6), gm, g, Math.cos(k * 0.8) * 0.14, 0.78 - (k % 3) * 0.02, Math.sin(k * 0.8) * 0.14); }
    else if (kind === "beetle") { leaf(); const d = mesh(new T.SphereGeometry(0.2, 24, 14, 0, TAU, 0, Math.PI / 2), mat(0xe8742a, { roughness: 0.4 }), g, 0, 0.02, 0); d.scale.set(1.2, 0.8, 0.9); for (let k = 0; k < 6; k++) mesh(new T.SphereGeometry(0.03, 10, 8), mat(0x1a1a1a), g, -0.14 + (k % 3) * 0.12, 0.13, (k < 3 ? -1 : 1) * 0.07).scale.y = 0.4; }
    else if (kind === "bee" || kind === "ant") { if (kind === "bee") cell(true); const pu = mesh(new T.LatheGeometry(Array.from({ length: 24 }, (_, i) => { const t = i / 23; return new T.Vector2(Math.max(0.002, (kind === "ant" ? 0.14 : 0.12) * Math.sin(Math.PI * t) ** 0.6), 0.5 - t * 0.45); }), 24), mat(kind === "ant" ? 0xd8c49a : 0xf3eee2, { roughness: 0.6 }), g, 0, kind === "ant" ? -0.03 : 0.02, 0); pu.castShadow = true; if (kind === "bee") for (const s of [-1, 1]) mesh(new T.SphereGeometry(0.03, 10, 8), mat(0x8a3a4a), g, s * 0.05, 0.44, 0.07); }
    else { const n = adult("dragonfly", true); n.g.rotation.z = 1.2; n.g.position.set(0.2, 0.1, 0); g.add(n.g); const st = mesh(new T.CylinderGeometry(0.03, 0.04, 1.2, 10), mat(0x5a8a3a), g, 0.5, 0.6, -0.1); st.castShadow = true; }
  }
  return g;
}
export default function (st: Stage, get: Get): Sim {
  st.view(1.7, 1.75, 3.5, 0, 0.45, -0.2, 1.5, 12); st.floor(0, 6); const g = st.root, lab = () => get<boolean>("labels");
  let main: Built | null = null, holder = new T.Group(), ring = new T.Group(), phase = 0, kind: Kind = "dragonfly", stage = 3; g.add(holder, ring);
  const hl = mesh(new T.TorusGeometry(0.32, 0.015, 8, 48), mat(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.6 }), g); hl.rotation.x = Math.PI / 2; hl.castShadow = false;
  const ringAt = (i: number, n: number) => V((i - (n - 1) / 2) * 0.95, 0, -1.75);
  const rebuild = () => {
    empty(holder); empty(ring); st.clearLabels(); kind = get<string>("insect") as Kind; stage = STAGES.indexOf(get<string>("stage")); main = null;
    const B = BUGS[kind], tag = (t: string, to: T.Object3D, p: T.Vector3, on = lab) => { const o = new T.Object3D(); o.position.copy(p); to.add(o); st.label(t, o, on); };
    if (stage === 3) { main = adult(kind); main.g.scale.setScalar(B.s); holder.add(main.g); const k = B.s, hy = main.g.children[0].position.y * k; tag("Head", holder, V(0.32 * k, hy + 0.12 * k, 0)); tag("Thorax: legs and wings", holder, V(0, hy + 0.25 * k, 0.05)); tag("Abdomen", holder, V(-0.45 * k, hy + 0.05, 0)); if (kind === "beetle") tag("Hard front wings (elytra)", holder, V(-0.2 * k, hy + 0.22 * k, 0.25 * k)); if (kind === "butterfly") tag("Wings covered in scales", holder, V(0, hy, 0.85)); if (kind === "dragonfly") tag("Huge eyes: about 30,000 lenses each", holder, V(0.3, hy + 0.2, 0.15)); }
    else { const y = young(kind, stage); y.scale.setScalar(1.6); holder.add(y); tag(B.stages[stage].split(":")[0], holder, V(0, kind === "butterfly" && stage === 2 ? 1.8 : 0.9, 0), () => true); }
    // The life cycle, small, in a row behind; the highlighted one is shown large in front.
    const list = kind === "dragonfly" ? [0, 1, 3] : [0, 1, 2, 3], n = list.length;
    list.forEach((s, i) => { const p = ringAt(i, n), o = s === 3 ? adult(kind).g : young(kind, s); o.scale.setScalar(s === 3 ? 0.28 * BUGS[kind].s : 0.3); if (s === 3) o.rotation.y = -0.4; o.position.copy(p); ring.add(o); tag(["Egg", kind === "dragonfly" ? "Nymph" : "Larva", "Pupa", "Adult"][s], ring, p.clone().add(V(0, 0.32, 0))); if (i < n - 1) new Arrow(0x9aa6d8, 0.012, ring).set(p.clone().add(V(0.25, 0.08, 0)), V(0.45, 0, 0)); });
    const cur = list.indexOf(stage === 2 && kind === "dragonfly" ? 1 : stage); hl.position.copy(ringAt(Math.max(0, cur), n)).setY(0.01);
    paint();
  };
  const PM: Record<string, T.Material> = Object.fromEntries(Object.entries(PARTC).map(([k, c]) => [k, mat(c, { roughness: 0.5 })]));
  const paint = () => { if (!main) return; const on = get<boolean>("parts"); for (const k in main.parts) for (const m of main.parts[k]) m.material = on ? PM[k] : m.userData.nat; };
  rebuild();
  return {
    frame(dt) {
      if (!main) return; const B = BUGS[kind], f = (B.hz || 100) / get("slow"), shown = Math.min(f, 18); phase += dt * TAU * shown;
      for (const w of main.wings) {
        if (w.elytron) { w.p.rotation.set(-w.side * 0.55, -w.side * 0.25, 0.3); continue; }
        const lag = kind === "dragonfly" ? w.pair * 1.6 : kind === "bee" || kind === "ant" ? 0 : w.pair * 0.25, a = Math.sin(phase - lag), amp = B.amp, flap = kind === "butterfly" ? 0.45 + 0.75 * a : 0.15 + a * amp * 0.6;
        w.p.rotation.set(w.rest.x - w.side * flap, (kind === "bee" || kind === "ant" ? w.side * 0.35 : 0) + (kind === "butterfly" ? 0 : -w.side * 0.15 * Math.cos(phase - lag)), 0);
        const m = (w.p.children[0] as T.Mesh).material as T.MeshStandardMaterial; m.opacity = f > 18 ? 0.45 : 1;
      }
      main.g.position.y = 0.04 * Math.sin(phase * 0.05);
    },
    read() { const B = BUGS[kind], f = B.hz ? B.hz / get("slow") : 0; return [["Insect", B.name], ["First appeared", B.when], ["Wing beats a second", B.hz ? B.beat + (f > 18 ? " (still a blur when slowed " + Math.round(get("slow")) + " times)" : " (shown " + Math.round(get("slow")) + " times slower)") : B.beat], ["Life cycle", B.cycle], ["This stage", B.stages[stage]]]; },
    change(id) { if (id === "insect" || id === "stage") rebuild(); else if (id === "parts") paint(); },
  };
}
