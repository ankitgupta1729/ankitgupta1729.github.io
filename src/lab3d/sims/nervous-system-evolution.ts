import * as T from "three"; import { Stage, mat, mesh, V, TAU, empty, fix } from "../stage"; import type { Get, Sim } from "../types";
// Six nervous systems, from none (a sponge) to a brain and spinal cord (a fish). Press "touch": the signal spreads through the network
// at a rough real speed for that kind of nerve, slowed down, crossing each link in (length ÷ speed) plus a short delay at each ganglion.
type Node = { p: T.Vector3; r: number; hub: boolean };
type Net = { nodes: Node[]; edges: [number, number][]; touch: number; body: T.Group; speed: number; len: number; unit: number };
export const ANIMALS: Record<string, { name: string; kind: string; speed: string; v: number; len: number; neurons: string }> = {
  sponge: { name: "Sponge", kind: "None: no nerve cells at all", speed: "No nerve signal: a slow wave of contraction, over minutes", v: 0, len: 0.2, neurons: "None" },
  jelly: { name: "Jellyfish", kind: "Nerve net: spread over the body, no centre (plus rings at the rim)", speed: "About 0.5 m/s", v: 0.5, len: 0.1, neurons: "Thousands, spread out (varies by species)" },
  flatworm: { name: "Flatworm (planarian)", kind: "A simple brain (two ganglia) and two nerve cords like a ladder", speed: "Roughly 0.3 m/s (slow, no myelin)", v: 0.3, len: 0.015, neurons: "Several thousand, most in the head" },
  insect: { name: "Insect (cockroach)", kind: "A brain and a chain of ganglia along the belly", speed: "About 5 m/s in its giant escape fibres", v: 5, len: 0.03, neurons: "About a million (a fruit fly has about 140,000)" },
  octopus: { name: "Octopus", kind: "A big brain, and a nerve cord with many ganglia down each arm", speed: "About 3 m/s (a rough figure)", v: 3, len: 0.6, neurons: "About 500 million, two thirds of them in the arms" },
  fish: { name: "Fish (a vertebrate)", kind: "A brain and a spinal cord along the back, with nerves wrapped in myelin", speed: "About 50 m/s in fast nerves with myelin (up to 120 m/s in mammals)", v: 50, len: 0.3, neurons: "About 10 million in a zebrafish; 86 billion in a human" },
};
const glass = (c: number, o = 0.22) => new T.MeshPhysicalMaterial({ color: c, transparent: true, opacity: o, roughness: 0.3, depthWrite: false, side: T.DoubleSide });
const crv = (p: number[][]) => new T.CatmullRomCurve3(p.map((q) => V(q[0], q[1], q[2])));
function nearest(nodes: Node[], k: number, max = 9): [number, number][] { const e: [number, number][] = [], seen = new Set<string>(); nodes.forEach((a, i) => { nodes.map((b, j) => [j, a.p.distanceTo(b.p)] as [number, number]).filter(([j, d]) => j !== i && d < max).sort((x, y) => x[1] - y[1]).slice(0, k).forEach(([j]) => { const key = i < j ? i + "," + j : j + "," + i; if (!seen.has(key)) { seen.add(key); e.push([i, j]); } }); }); return e; }
function build(id: string): Net {
  const body = new T.Group(), nodes: Node[] = [], edges: [number, number][] = [], A = ANIMALS[id];
  const add = (p: T.Vector3, hub = false, r = 0.035) => nodes.push({ p, r: hub ? r * 2.6 : r, hub }) - 1, link = (a: number, b: number) => edges.push([a, b]);
  const chain = (pts: T.Vector3[], hub = false, r = 0.035) => { const ids = pts.map((p) => add(p, hub, r)); for (let i = 1; i < ids.length; i++) link(ids[i - 1], ids[i]); return ids; };
  let touch = 0;
  if (id === "sponge") {
    const pr: T.Vector2[] = []; for (let i = 0; i <= 30; i++) { const t = i / 30; pr.push(new T.Vector2(0.45 + 0.35 * Math.sin(t * Math.PI * 0.9) + 0.05 * Math.sin(t * 20), t * 2.4)); } const sp = mesh(new T.LatheGeometry(pr, 48), new T.MeshStandardMaterial({ color: 0xe8b04a, roughness: 0.85, side: T.DoubleSide }), body); sp.castShadow = true;
    const pm = mat(0x6a4a1a, { roughness: 0.9 }); for (let i = 0; i < 90; i++) { const t = 0.08 + Math.random() * 0.88, a = Math.random() * TAU, r = 0.45 + 0.35 * Math.sin(t * Math.PI * 0.9) + 0.05 * Math.sin(t * 20) + 0.005; const d = mesh(new T.SphereGeometry(0.035, 8, 6), pm, body, r * Math.cos(a), t * 2.4, r * Math.sin(a)); d.scale.set(1, 1, 0.4); d.lookAt(0, t * 2.4, 0); }
    for (let i = 0; i < 40; i++) { const t = 0.1 + (i % 10) * 0.085, a = Math.floor(i / 10) * 0.25 - 0.4 + (i % 2) * 0.1, r = 0.45 + 0.35 * Math.sin(t * Math.PI * 0.9) + 0.05 * Math.sin(t * 20) + 0.02; add(V(r * Math.cos(a), t * 2.4, r * Math.sin(a)), false, 0.03); } touch = 14;
  } else if (id === "jelly") {
    const pr: T.Vector2[] = []; for (let i = 0; i <= 24; i++) { const t = i / 24; pr.push(new T.Vector2(1.15 * Math.sin((t * Math.PI) / 2), 2.2 + 0.85 * Math.cos((t * Math.PI) / 2) - 0.15 * t * t)); } mesh(new T.LatheGeometry(pr, 64), glass(0xa9d8ff, 0.28), body).castShadow = false;
    for (let k = 0; k < 16; k++) { const a = (k / 16) * TAU; mesh(new T.TubeGeometry(crv([[1.1 * Math.cos(a), 2.05, 1.1 * Math.sin(a)], [1.05 * Math.cos(a + 0.1), 1.4, 1.05 * Math.sin(a + 0.1)], [1.15 * Math.cos(a - 0.05), 0.75, 1.15 * Math.sin(a - 0.05)], [1.1 * Math.cos(a + 0.1), 0.25, 1.1 * Math.sin(a + 0.1)]]), 20, 0.015, 5), glass(0xffc0d8, 0.5), body); }
    for (let k = 0; k < 4; k++) { const a = (k / 4) * TAU + 0.4; mesh(new T.TorusGeometry(0.22, 0.04, 8, 30), glass(0xff9ac0, 0.55), body, 0.42 * Math.cos(a), 2.55, 0.42 * Math.sin(a)).rotation.x = Math.PI / 2; }
    const net: Node[] = []; for (let i = 0; i < 110; i++) { const t = 0.12 + 0.86 * Math.sqrt(Math.random()), a = Math.random() * TAU, r = 1.15 * Math.sin((t * Math.PI) / 2) + 0.02, y = 2.2 + 0.85 * Math.cos((t * Math.PI) / 2) - 0.15 * t * t + 0.02; net.push({ p: V(r * Math.cos(a), y, r * Math.sin(a)), r: 0.03, hub: false }); }
    nodes.push(...net); edges.push(...nearest(nodes, 3, 0.6)); const ring = chain(Array.from({ length: 28 }, (_, i) => V(1.16 * Math.cos((i / 28) * TAU), 2.06, 1.16 * Math.sin((i / 28) * TAU))), false, 0.03); link(ring[27], ring[0]);
    ring.forEach((r, i) => { if (i % 2) return; let best = 0, bd = 9; for (let j = 0; j < 110; j++) { const d = nodes[j].p.distanceTo(nodes[r].p); if (d < bd) { bd = d; best = j; } } link(r, best); }); touch = ring[0];
  } else if (id === "flatworm") {
    const sh = new T.Shape(); sh.moveTo(1.55, 0); sh.bezierCurveTo(1.55, 0.35, 1.3, 0.5, 1.15, 0.36); sh.bezierCurveTo(0.9, 0.5, 0.2, 0.5, -0.8, 0.32); sh.bezierCurveTo(-1.4, 0.2, -1.55, 0.06, -1.6, 0); sh.bezierCurveTo(-1.55, -0.06, -1.4, -0.2, -0.8, -0.32); sh.bezierCurveTo(0.2, -0.5, 0.9, -0.5, 1.15, -0.36); sh.bezierCurveTo(1.3, -0.5, 1.55, -0.35, 1.55, 0);
    const fw = mesh(new T.ExtrudeGeometry(sh, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 3, curveSegments: 24 }), glass(0x9a7a6a, 0.42), body, 0, 0.12, 0); fw.rotation.x = Math.PI / 2; fw.castShadow = false;
    for (const s of [-1, 1]) mesh(new T.SphereGeometry(0.05, 12, 8), mat(0x111111), body, 1.25, 0.12, s * 0.12);
    const L = chain(Array.from({ length: 13 }, (_, i) => V(1.05 - i * 0.2, 0.1, -0.15 * (1 - i / 20))), false, 0.03), Rr = chain(Array.from({ length: 13 }, (_, i) => V(1.05 - i * 0.2, 0.1, 0.15 * (1 - i / 20))), false, 0.03);
    for (let i = 1; i < 13; i += 2) link(L[i], Rr[i]); const gl = add(V(1.12, 0.12, -0.11), true, 0.03), gr = add(V(1.12, 0.12, 0.11), true, 0.03); link(gl, gr); link(gl, L[0]); link(gr, Rr[0]);
    for (let i = 2; i < 13; i += 3) for (const s of [-1, 1]) { const n = add(V(1.05 - i * 0.2, 0.1, s * 0.33 * (1 - i / 22)), false, 0.022); link(n, s < 0 ? L[i] : Rr[i]); } touch = L[12];
  } else if (id === "insect") {
    const gm = glass(0xb08850, 0.3); const el = (x: number, y: number, sx: number, sy: number, sz: number) => { const o = mesh(new T.SphereGeometry(1, 32, 20), gm, body, x, y, 0); o.scale.set(sx, sy, sz); o.castShadow = false; };
    el(1.15, 0.42, 0.22, 0.2, 0.22); el(0.45, 0.38, 0.45, 0.2, 0.28); el(-0.6, 0.36, 0.75, 0.22, 0.34);
    const legs: T.Vector3[][] = []; for (let k = 0; k < 3; k++) for (const s of [-1, 1]) { const x = 0.7 - k * 0.27, pts = [V(x, 0.28, s * 0.15), V(x + (k - 1) * 0.25, 0.45, s * 0.6), V(x + (k - 1) * 0.55, 0.02, s * 0.85)]; mesh(new T.TubeGeometry(crv(pts.map((p) => p.toArray())), 12, 0.03, 6), gm, body).castShadow = false; legs.push(pts); }
    for (const s of [-1, 1]) { mesh(new T.TubeGeometry(crv([[1.3, 0.5, s * 0.08], [1.8, 0.75, s * 0.4], [2.3, 0.7, s * 0.7]]), 16, 0.01, 4), gm, body); mesh(new T.TubeGeometry(crv([[-1.3, 0.38, s * 0.08], [-1.6, 0.42, s * 0.2]]), 6, 0.02, 4), gm, body); }
    const br = add(V(1.15, 0.5, 0), true, 0.035), sub = add(V(1.05, 0.3, 0), true, 0.025); link(br, sub);
    const gang = chain([V(0.72, 0.25, 0), V(0.45, 0.24, 0), V(0.18, 0.24, 0), V(-0.1, 0.25, 0), V(-0.35, 0.25, 0), V(-0.6, 0.25, 0), V(-0.85, 0.26, 0), V(-1.1, 0.28, 0)], true, 0.022); link(sub, gang[0]);
    legs.forEach((pts, k) => { const g0 = gang[Math.floor(k / 2)], a = add(pts[0].clone().lerp(pts[1], 0.5)), b = add(pts[1].clone()), c = add(pts[1].clone().lerp(pts[2], 0.6)); link(g0, a); link(a, b); link(b, c); });
    const cl = add(V(-1.5, 0.41, -0.17), false, 0.03), cr = add(V(-1.5, 0.41, 0.17), false, 0.03); link(cl, gang[7]); link(cr, gang[7]); touch = cl;
  } else if (id === "octopus") {
    const sk = glass(0xd9776a, 0.32); const mn = mesh(new T.SphereGeometry(1, 40, 28), sk, body, -0.15, 0.9, 0); mn.scale.set(0.55, 0.6, 0.5); mn.castShadow = false; const hd = mesh(new T.SphereGeometry(1, 40, 28), sk, body, 0.3, 0.45, 0); hd.scale.set(0.32, 0.3, 0.34); hd.castShadow = false;
    for (const s of [-1, 1]) mesh(new T.SphereGeometry(0.07, 14, 10), mat(0x222222), body, 0.42, 0.6, s * 0.22);
    const br = add(V(0.3, 0.5, 0), true, 0.06), ol = add(V(0.38, 0.55, -0.16), true, 0.035), orr = add(V(0.38, 0.55, 0.16), true, 0.035); link(br, ol); link(br, orr);
    const bases: number[] = []; for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU + 0.2, pts: number[][] = []; for (let i = 0; i <= 10; i++) { const u = i / 10, r = 0.3 + u * 1.7; pts.push([0.35 + r * Math.cos(a + Math.sin(u * 4 + k) * 0.25), 0.25 * (1 - u) + 0.04, r * Math.sin(a + Math.sin(u * 4 + k) * 0.25)]); } const c = crv(pts); mesh(new T.TubeGeometry(c, 40, 0.07, 8), sk, body).castShadow = false; const ids = chain(Array.from({ length: 12 }, (_, i) => c.getPoint(0.05 + (i / 11) * 0.93).add(V(0, 0.04, 0))), false, 0.024); bases.push(ids[0]); link(br, ids[0]); }
    for (let k = 0; k < 8; k++) link(bases[k], bases[(k + 1) % 8]); touch = bases[2] + 11;
  } else {
    const pr: T.Vector2[] = []; for (let i = 0; i <= 40; i++) { const t = i / 40; pr.push(new T.Vector2(Math.max(0.01, 0.42 * Math.sin(Math.PI * Math.min(1, 0.05 + t * 1.05)) ** 0.8 * (1 - 0.6 * t) + 0.02), 1.3 - t * 2.6)); } const fb = mesh(new T.LatheGeometry(pr, 40), glass(0x8fb0c8, 0.3), body, 0, 0.8, 0); fb.rotation.z = -Math.PI / 2; fb.scale.set(1, 1, 0.55); fb.castShadow = false;
    const ts = new T.Shape(); ts.moveTo(0, 0); ts.lineTo(-0.55, 0.45); ts.quadraticCurveTo(-0.4, 0, -0.55, -0.45); ts.lineTo(0, 0); const tl = mesh(new T.ShapeGeometry(ts), glass(0x8fb0c8, 0.35), body, -1.25, 0.8, 0); tl.castShadow = false;
    const df = new T.Shape(); df.moveTo(0.3, 0); df.quadraticCurveTo(0, 0.45, -0.4, 0); mesh(new T.ShapeGeometry(df), glass(0x8fb0c8, 0.35), body, 0, 1.15, 0).castShadow = false;
    for (const s of [-1, 1]) mesh(new T.SphereGeometry(0.07, 14, 10), mat(0x111111), body, 1.0, 0.92, s * 0.15);
    const b = chain([V(1.05, 0.95, 0), V(0.88, 0.97, 0), V(0.7, 0.95, 0)], true, 0.035), cord = chain(Array.from({ length: 14 }, (_, i) => V(0.55 - i * 0.13, 0.98 - i * i * 0.0006, 0)), false, 0.028); link(b[2], cord[0]);
    let tailSide = 0; for (let i = 1; i < 14; i += 2) for (const s of [-1, 1]) { const w = 0.2 * (1 - i / 16), m = add(V(0.55 - i * 0.13, 0.75, s * w), false, 0.022), lo = add(V(0.55 - i * 0.13 - 0.05, 0.55 + i * 0.012, s * w * 0.6), false, 0.02); link(cord[i], m); link(m, lo); if (i === 13 && s > 0) tailSide = m; } touch = tailSide;
  }
  return { nodes, edges, touch, body, speed: A.v, len: A.len, unit: id === "flatworm" ? 3.15 : id === "insect" ? 3 : id === "octopus" ? 3.6 : id === "jelly" ? 2.3 : id === "sponge" ? 2.4 : 2.7 };
}
export default function (st: Stage, get: Get): Sim {
  st.floor(0, 8); const g = st.root, lab = () => get<boolean>("labels");
  let net: Net, arrive: number[] = [], maxT = 0, el = -1, react = 0, nodeM: T.InstancedMesh, edgeM: T.InstancedMesh, pulseM: T.InstancedMesh, id = "";
  const O = new T.Object3D(), col = new T.Color(), DIM = new T.Color(0x3a4a8a), HUB = new T.Color(0x6a7ad0), LIT = new T.Color(0xffe27a), HOT = new T.Color(0xffffff), A = V(), Bv = V(), UP = V(0, 1, 0);
  const setup = () => {
    empty(g); st.clearLabels(); id = get<string>("animal"); net = build(id); g.add(net.body); el = -1; react = 0;
    const views: Record<string, number[]> = { sponge: [2.4, 2.2, 4.4, 0, 1.2, 0], jelly: [3.0, 2.9, 5.4, 0, 1.55, 0], flatworm: [1.2, 2.4, 3.2, 0, 0.1, 0], insect: [1.6, 2.0, 3.6, 0, 0.35, 0], octopus: [2.4, 3.8, 5.2, 0.35, 0.3, 0], fish: [1.0, 1.6, 3.6, 0, 0.8, 0] };
    const v = views[id]; st.view(v[0], v[1], v[2], v[3], v[4], v[5], 1.5, 14);
    const n = net.nodes.length, e = net.edges.length;
    nodeM = new T.InstancedMesh(new T.SphereGeometry(1, 14, 10), new T.MeshBasicMaterial({ color: 0xffffff }), n); edgeM = new T.InstancedMesh(new T.CylinderGeometry(1, 1, 1, 6), new T.MeshBasicMaterial({ color: 0xffffff }), Math.max(1, e)); pulseM = new T.InstancedMesh(new T.SphereGeometry(1, 10, 8), new T.MeshBasicMaterial({ color: 0xffffff }), Math.max(1, e)); g.add(edgeM, nodeM, pulseM); edgeM.setColorAt(0, DIM); if (!e) { edgeM.count = 0; pulseM.count = 0; }
    net.nodes.forEach((q, i) => { O.position.copy(q.p); O.quaternion.identity(); O.scale.setScalar(q.r); O.updateMatrix(); nodeM.setMatrixAt(i, O.matrix); nodeM.setColorAt(i, q.hub ? HUB : DIM); });
    net.edges.forEach(([a, b], i) => { A.copy(net.nodes[a].p); Bv.copy(net.nodes[b].p); const d = Bv.clone().sub(A), l = d.length(); O.position.copy(A).addScaledVector(d, 0.5); O.quaternion.setFromUnitVectors(UP, d.normalize()); O.scale.set(0.009, l, 0.009); O.updateMatrix(); edgeM.setMatrixAt(i, O.matrix); edgeM.setColorAt(i, DIM); });
    if (id === "sponge") { nodeM.visible = false; edgeM.visible = false; }
    // Arrival times: shortest path from the touched spot, where each link takes (real length ÷ speed), plus 1 ms at each ganglion or brain.
    const m = net.len / net.unit; arrive = net.nodes.map(() => Infinity); arrive[net.touch] = 0; const done = new Set<number>(), adj: [number, number][][] = net.nodes.map(() => []); net.edges.forEach(([a, b]) => { const w = net.speed ? (net.nodes[a].p.distanceTo(net.nodes[b].p) * m) / net.speed : 0; adj[a].push([b, w]); adj[b].push([a, w]); });
    for (let k = 0; k < n; k++) { let u = -1; for (let i = 0; i < n; i++) if (!done.has(i) && (u < 0 || arrive[i] < arrive[u])) u = i; if (u < 0 || arrive[u] === Infinity) break; done.add(u); for (const [w, c] of adj[u]) { const t = arrive[u] + c + (net.nodes[w].hub ? 0.001 : 0); if (t < arrive[w]) arrive[w] = t; } }
    maxT = Math.max(...arrive.filter((t) => t < Infinity));
    const tag = (t: string, p: T.Vector3, on = lab) => { const o = new T.Object3D(); o.position.copy(p); g.add(o); st.label(t, o, on); };
    const hubs = net.nodes.map((q, i) => [q, i] as [Node, number]).filter(([q]) => q.hub); tag("Touch here", net.nodes[net.touch].p, () => true);
    if (id === "sponge") tag("No nerves: only nearby cells react", V(0, 2.6, 0)); else if (id === "jelly") tag("Nerve net: no brain", V(0, 3.15, 0)); else if (hubs.length) tag(id === "insect" ? "Brain, then a chain of ganglia" : id === "flatworm" ? "Simple brain (two ganglia)" : id === "octopus" ? "Brain" : "Brain", hubs[0][0].p.clone().add(V(0, 0.25, 0)));
    if (id === "fish") tag("Spinal cord", net.nodes[10].p.clone().add(V(0, 0.15, 0))); if (id === "octopus") tag("Nerve cord in each arm", net.nodes[14].p.clone().add(V(0, 0.15, 0))); if (id === "flatworm") tag("Two nerve cords", net.nodes[8].p.clone().add(V(0, 0.1, 0)));
    paint(); nodeM.instanceColor!.needsUpdate = true; edgeM.instanceColor!.needsUpdate = true; el = -0.8 / get("slow");
  };
  const paint = () => { net.body.visible = get<boolean>("body"); };
  setup();
  return {
    frame(dt) {
      if (el > -1 && dt > 0) el += dt / get("slow"); const slowE = el * get("slow");
      if (id === "sponge") { // A slow, local wave, drawn far faster than real (real sponges take many minutes).
        const r = el < 0 ? 0 : Math.min(1, slowE / 12) * 1.2, sp = net.body.children[0] as T.Mesh; (sp.material as T.MeshStandardMaterial).emissive.setRGB(0, 0, 0); net.nodes.forEach((q, i) => { const d = q.p.distanceTo(net.nodes[net.touch].p); O.position.copy(q.p); O.quaternion.identity(); O.scale.setScalar(el >= 0 && d < r ? 0.05 : 0.0001); O.updateMatrix(); nodeM.setMatrixAt(i, O.matrix); nodeM.setColorAt(i, LIT); }); nodeM.visible = el >= 0; nodeM.instanceMatrix.needsUpdate = true; nodeM.instanceColor!.needsUpdate = true; net.body.scale.set(1 - 0.06 * Math.min(1, slowE / 12) * (el >= 0 ? 1 : 0), 1, 1 - 0.06 * Math.min(1, slowE / 12) * (el >= 0 ? 1 : 0)); return; }
      if (el < 0) return;
      net.nodes.forEach((q, i) => { const a = arrive[i], s = el - a; if (s >= 0) { const k = Math.exp(-s / Math.max(0.002, maxT * 0.25)); col.copy(LIT).lerp(HOT, k); O.position.copy(q.p); O.quaternion.identity(); O.scale.setScalar(q.r * (1 + 0.8 * k)); O.updateMatrix(); nodeM.setMatrixAt(i, O.matrix); nodeM.setColorAt(i, col); } });
      net.edges.forEach(([a, b], i) => { const [p, q] = arrive[a] <= arrive[b] ? [a, b] : [b, a], t0 = arrive[p], t1 = arrive[q] > t0 ? arrive[q] : t0 + 1e-4, f = (el - t0) / (t1 - t0); edgeM.setColorAt(i, f >= 1 ? LIT : DIM); O.position.copy(net.nodes[p].p).lerp(net.nodes[q].p, Math.min(1, Math.max(0, f))); O.quaternion.identity(); O.scale.setScalar(f > 0 && f < 1 ? 0.04 : 0.0001); O.updateMatrix(); pulseM.setMatrixAt(i, O.matrix); });
      nodeM.instanceMatrix.needsUpdate = true; nodeM.instanceColor!.needsUpdate = true; edgeM.instanceColor!.needsUpdate = true; pulseM.instanceMatrix.needsUpdate = true;
      // When the signal has reached everywhere, the animal reacts.
      if (el > maxT && dt > 0) react = Math.min(1, react + dt * 1.5); const k = Math.sin(react * Math.PI);
      net.body.position.set(0, 0, 0); g.rotation.set(0, 0, 0);
      if (id === "jelly") net.body.scale.set(1 - 0.12 * k, 1 + 0.06 * k, 1 - 0.12 * k); else if (id === "fish") g.rotation.y = 0.35 * k; else if (id === "flatworm") g.rotation.y = -0.3 * k; else if (id === "insect") g.position.x = 0.25 * react; else if (id === "octopus") g.position.y = 0.06 * k;
    },
    read() {
      const a = ANIMALS[id], reached = el < 0 ? 0 : arrive.filter((t) => t <= el).length / arrive.length;
      return [["Nervous system", a.kind], ["Signal speed (rough)", a.speed], ["Time to reach every part", a.v ? (maxT >= 0.1 ? fix(maxT, 2) + " s" : fix(maxT * 1000, 1) + " thousandths of a second") + ` (body about ${a.len * 100 >= 1 ? Math.round(a.len * 100) + " cm" : a.len * 1000 + " mm"})` : "Minutes"], ["Now", el < 0 ? "Press touch" : id === "sponge" ? "Nearby cells slowly squeeze" : reached < 1 ? `Spreading: ${Math.round(reached * 100)}% reached` : "Everywhere reached: the animal reacts"], ["Neurons", a.neurons]];
    },
    change(id2) { if (id2 === "animal") setup(); else if (id2 === "body") paint(); },
    press(b) { if (b === "touch") { el = 0; react = 0; net.nodes.forEach((q, i) => nodeM.setColorAt(i, q.hub ? HUB : DIM)); net.edges.forEach((_, i) => edgeM.setColorAt(i, DIM)); net.nodes.forEach((q, i) => { O.position.copy(q.p); O.quaternion.identity(); O.scale.setScalar(q.r); O.updateMatrix(); nodeM.setMatrixAt(i, O.matrix); }); nodeM.instanceMatrix.needsUpdate = true; } },
  };
}
