import * as T from "three"; import { Stage, C, mat, mesh, fix, V, empty, rad } from "../stage"; import type { Get, Sim } from "../types";
// Collatz paths, computed for real: halve an even number, triple an odd one and add 1, until you reach 1.
// Every path is drawn backwards from 1, so paths that meet share a branch. Each halving turns the branch one way,
// each 3n + 1 step turns it the other way, and the twist lifts the picture out of the flat page.
const nx = (m: number) => (m % 2 ? 3 * m + 1 : m / 2);
function path(n: number) { const p = [n]; while (n !== 1) { n = nx(n); p.push(n); } return p; }
export default function (st: Stage, get: Get): Sim {
  st.view(0.5, 3.6, 11.2, 0, 3, 0, 4, 30); st.floor(0, 7); mesh(new T.CylinderGeometry(0.5, 0.65, 0.25, 40), mat(0x2b3470), st.root, 0, 0.125, 0); const g = st.root, lab = () => get<boolean>("labels"), tree = new T.Group(); g.add(tree);
  const hold = new T.Group(); g.add(hold); let bead: T.Mesh, pick: number[] = [], pts: T.Vector3[] = [], u = 0, best = [1, 0], peak = 0;
  const bl = new T.Object3D(), rl = new T.Object3D(), pl = new T.Object3D(); g.add(bl, rl, pl); const beadLab = st.label("27", bl, () => true); st.label("Every path ends at 1", rl, lab); const pathLab = st.label("Your number", pl, lab);
  function build() {
    empty(tree); empty(hold); const N = get("count"), P = Math.round(get("pick")), a = 8 * rad, b = 15 * rad, tw = get("twist") * rad;
    const id = new Map<number, number>(), par: number[] = [0], val: number[] = [1], steps: number[] = [0], pass: number[] = [0]; id.set(1, 0);
    best = [1, 0]; const add = (n: number) => { const fresh: number[] = []; let m = n; while (!id.has(m)) { fresh.push(m); m = nx(m); } for (let i = fresh.length - 1; i >= 0; i--) { const v = fresh[i], p = id.get(nx(v))!; id.set(v, val.length); val.push(v); par.push(p); steps.push(steps[p] + 1); pass.push(0); } let k = id.get(n)!; for (;;) { pass[k]++; if (!k) break; k = par[k]; } if (steps[id.get(n)!] > best[1] && n <= N) best = [n, steps[id.get(n)!]]; };
    for (let n = 2; n <= N; n++) add(n); add(P);
    // Place the nodes, parents first.
    const q = [new T.Quaternion()], pos = [V(0, 0, 0)], L = 0.06, X = V(0, 0, 1), Y = V(0, 1, 0), qe = new T.Quaternion().setFromAxisAngle(X, a).multiply(new T.Quaternion().setFromAxisAngle(Y, tw)), qo = new T.Quaternion().setFromAxisAngle(X, -b).multiply(new T.Quaternion().setFromAxisAngle(Y, -tw * 0.5));
    for (let k = 1; k < val.length; k++) { const p = par[k], qq = q[p].clone().multiply(val[k] % 2 ? qo : qe); q.push(qq); pos.push(pos[p].clone().addScaledVector(Y.clone().applyQuaternion(qq), L)); }
    const cen = V(); for (const p of pos) cen.add(p); cen.normalize(); const up = new T.Quaternion().setFromUnitVectors(cen.lengthSq() ? cen : Y, Y); for (const p of pos) p.applyQuaternion(up);
    const box = new T.Box3().setFromPoints(pos), sz = box.getSize(V()), s = Math.min(5.8 / Math.max(sz.y, 0.01), 4.2 / Math.max(-box.min.x, box.max.x, -box.min.z, box.max.z, 0.01));
    for (const p of pos) p.set(p.x * s, (p.y - box.min.y) * s + 0.25, p.z * s);
    const onPath = new Set(path(P)), n = val.length - 1, im = new T.InstancedMesh(new T.CylinderGeometry(1, 1, 1, 6, 1, true), mat(0xffffff, { roughness: 0.45, emissive: 0x30305a }), n), M = new T.Matrix4(), Q = new T.Quaternion(), D = V(), S = V(), c = new T.Color(), maxS = Math.max(...steps);
    for (let k = 1; k <= n; k++) { const A = pos[par[k]], B = pos[k]; D.subVectors(B, A); const l = D.length(), r = (0.011 + 0.011 * Math.log10(1 + pass[k]) ** 1.3) * (onPath.has(val[k]) ? 1.35 : 1); Q.setFromUnitVectors(Y, D.normalize()); M.compose(A.clone().lerp(B, 0.5), Q, S.set(r, l * 1.15, r)); im.setMatrixAt(k - 1, M); im.setColorAt(k - 1, onPath.has(val[k]) ? c.setRGB(1, 0.62, 0.08) : c.setHSL(0.55 + 0.42 * (steps[k] / maxS) ** 0.8, 0.6, 0.55)); }
    im.castShadow = true; tree.add(im);
    mesh(new T.SphereGeometry(0.12, 24, 16), mat(C.white, { emissive: C.white, emissiveIntensity: 0.4 }), tree, pos[0].x, pos[0].y, pos[0].z); rl.position.copy(pos[0]);
    // The chosen number's path, as a glowing tube.
    pick = path(P); peak = Math.max(...pick); pts = pick.map((v) => pos[id.get(v)!].clone()); bead = mesh(new T.SphereGeometry(0.09, 20, 14), mat(C.white, { emissive: 0xffffff, emissiveIntensity: 0.8 }), hold); pl.position.copy(pts[0]); pathLab.textContent = `${P.toLocaleString("en")} takes ${pick.length - 1} steps`; u = 0;
  }
  build();
  return {
    frame(dt) { u += dt * Math.max(4, pick.length / 6); if (u > pick.length + 6) u = 0; const i = Math.min(pick.length - 1, Math.floor(u)), f = Math.min(1, u - i), j = Math.min(pick.length - 1, i + 1); bead.position.lerpVectors(pts[i], pts[j], f); bl.position.copy(bead.position); beadLab.textContent = pick[i].toLocaleString("en"); },
    read() { const P = pick[0]; return [["Your number", `${P.toLocaleString("en")} reaches 1 in ${pick.length - 1} steps`], ["Highest value on the way", peak.toLocaleString("en")], [`Longest path up to ${get("count").toLocaleString("en")}`, `${best[0].toLocaleString("en")}, ${best[1]} steps`], ["Now at", pick[Math.min(pick.length - 1, Math.floor(u))].toLocaleString("en")]]; },
    change(id) { if (id !== "labels") build(); },
  };
}
