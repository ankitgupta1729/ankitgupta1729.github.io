import * as T from "three"; import { Stage, C, mat, metal, mesh, box, empty, fix, V } from "../stage"; import type { Get, Sim } from "../types";
// A bridge solved as a plane frame by the direct stiffness method: every member is a beam element (axial and bending stiffness),
// K u = F is solved by Cholesky for each of the two side frames, and each member's push or pull is N = EA/L × its change in length.
// Units inside: metres, newtons. Shown at 1 unit = 12 m.
const S = 1 / 12, L = 120, PANEL = 10, NP = 12, Es = 210e9, Ec = 35e9;
type El = { a: number; b: number; E: number; A: number; I: number; role: string; r: number };
type Frame = { x: number[]; y: number[]; fix: [boolean, boolean, boolean][]; els: El[]; deck: number[] };
function build(kind: string): Frame {
  const x: number[] = [], y: number[] = [], fx: [boolean, boolean, boolean][] = [], els: El[] = [];
  const node = (px: number, py: number, f: [boolean, boolean, boolean] = [false, false, false]) => { x.push(px); y.push(py); fx.push(f); return x.length - 1; };
  const el = (a: number, b: number, role: string, A: number, I: number, r: number, E = Es) => els.push({ a, b, E, A, I, role, r });
  const deck: number[] = []; for (let i = 0; i <= NP; i++) deck.push(node(i * PANEL, 0, i === 0 ? [true, true, false] : i === NP ? [false, true, false] : [false, false, false]));
  const thin = (A: number) => A * 0.02; // pins in all but name: a slender member has almost no bending stiffness
  if (kind === "truss") {
    // Pratt truss, 12 m deep. Diagonals lean down towards the middle, so the deck's weight pulls them.
    for (let i = 0; i < NP; i++) el(deck[i], deck[i + 1], "Bottom chord", 0.03, thin(0.03), 0.05);
    const top: number[] = []; for (let i = 1; i < NP; i++) top[i] = node(i * PANEL, 12);
    for (let i = 1; i < NP - 1; i++) el(top[i], top[i + 1], "Top chord", 0.03, thin(0.03), 0.06);
    el(deck[0], top[1], "End post", 0.03, thin(0.03), 0.06); el(deck[NP], top[NP - 1], "End post", 0.03, thin(0.03), 0.06);
    for (let i = 1; i < NP; i++) el(deck[i], top[i], "Vertical", 0.012, thin(0.012), 0.035);
    for (let i = 1; i <= 5; i++) el(top[i], deck[i + 1], "Diagonal", 0.012, thin(0.012), 0.035);
    for (let i = 7; i <= 11; i++) el(top[i], deck[i - 1], "Diagonal", 0.012, thin(0.012), 0.035);
  } else if (kind === "arch") {
    // Tied arch: the deck is the string of a bow and holds the arch's feet together.
    for (let i = 0; i < NP; i++) el(deck[i], deck[i + 1], "Deck tie", 0.04, 0.03, 0.05);
    const a: number[] = [deck[0]]; for (let i = 1; i < NP; i++) { const u = (i * PANEL) / L; a[i] = node(i * PANEL, 4 * 24 * u * (1 - u)); } a[NP] = deck[NP];
    for (let i = 0; i < NP; i++) el(a[i], a[i + 1], "Arch", 0.06, 0.06, 0.08);
    for (let i = 1; i < NP; i++) el(a[i], deck[i], "Hanger", 0.004, 1e-6, 0.012);
  } else if (kind === "suspension") {
    for (let i = 0; i < NP; i++) el(deck[i], deck[i + 1], "Deck girder", 0.05, 0.03, 0.05);
    for (const [tx, bx] of [[0, -32], [L, L + 32]]) { const base = node(tx, -12, [true, true, true]), top = node(tx, 15); el(base, top, "Tower", 6, 8, 0.11, Ec); const k = node(bx, -4, [true, true, true]); el(top, k, "Back stay", 0.06, 1e-5, 0.03); }
    const t0 = NP + 2, t1 = NP + 5, c: number[] = [t0]; for (let i = 1; i < NP; i++) { const u = (i * PANEL) / L; c[i] = node(i * PANEL, 15 - 4 * 13.5 * u * (1 - u)); } c[NP] = t1;
    for (let i = 0; i < NP; i++) el(c[i], c[i + 1], "Main cable", 0.06, 1e-5, 0.03);
    for (let i = 1; i < NP; i++) el(c[i], deck[i], "Hanger", 0.003, 1e-7, 0.01);
  } else {
    // Cable-stayed: two towers, each holding the deck up with a fan of straight cables.
    for (let i = 0; i < NP; i++) el(deck[i], deck[i + 1], "Deck girder", 0.05, 0.02, 0.05);
    for (const p of [3, 9]) { const base = node(p * PANEL, -12, [true, true, true]), top = node(p * PANEL, 30); el(base, deck[p], "Tower", 6, 8, 0.11, Ec); el(deck[p], top, "Tower", 6, 8, 0.11, Ec); for (const d of [-3, -2, -1, 1, 2, 3]) el(top, deck[p + d], "Stay cable", 0.02, 1e-7, 0.018); }
    fx[deck[0]] = [false, true, false];
  }
  return { x, y, fix: fx, els, deck };
}
/** Assembles K once, factorises it, and returns a solver for any load vector. */
function solver(f: Frame) {
  const n = f.x.length * 3, map: number[] = []; let m = 0; for (let i = 0; i < n; i++) map[i] = f.fix[Math.floor(i / 3)][i % 3] ? -1 : m++;
  const K = new Float64Array(m * m);
  for (const e of f.els) {
    const dx = f.x[e.b] - f.x[e.a], dy = f.y[e.b] - f.y[e.a], l = Math.hypot(dx, dy), c = dx / l, s = dy / l, ea = (e.E * e.A) / l, ei = (e.E * e.I) / l;
    const k = [[ea, 0, 0, -ea, 0, 0], [0, (12 * ei) / l / l, (6 * ei) / l, 0, (-12 * ei) / l / l, (6 * ei) / l], [0, (6 * ei) / l, 4 * ei, 0, (-6 * ei) / l, 2 * ei], [-ea, 0, 0, ea, 0, 0], [0, (-12 * ei) / l / l, (-6 * ei) / l, 0, (12 * ei) / l / l, (-6 * ei) / l], [0, (6 * ei) / l, 2 * ei, 0, (-6 * ei) / l, 4 * ei]];
    const R = [[c, s, 0], [-s, c, 0], [0, 0, 1]], Tm = (i: number, j: number) => (Math.floor(i / 3) === Math.floor(j / 3) ? R[i % 3][j % 3] : 0), dof = [e.a * 3, e.a * 3 + 1, e.a * 3 + 2, e.b * 3, e.b * 3 + 1, e.b * 3 + 2];
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const p = map[dof[i]], q = map[dof[j]]; if (p < 0 || q < 0) continue; let v = 0; for (let a = 0; a < 6; a++) { const ta = Tm(a, i); if (!ta) continue; for (let b = 0; b < 6; b++) { const tb = Tm(b, j); if (tb) v += ta * k[a][b] * tb; } } K[p * m + q] += v; }
  }
  for (let j = 0; j < m; j++) { let d = K[j * m + j]; for (let k = 0; k < j; k++) d -= K[j * m + k] ** 2; d = Math.sqrt(d); K[j * m + j] = d; for (let i = j + 1; i < m; i++) { let v = K[i * m + j]; for (let k = 0; k < j; k++) v -= K[i * m + k] * K[j * m + k]; K[i * m + j] = v / d; } }
  const z = new Float64Array(m);
  return (F: Float64Array, u: Float64Array) => {
    for (let i = 0; i < n; i++) if (map[i] >= 0) z[map[i]] = F[i];
    for (let i = 0; i < m; i++) { let v = z[i]; for (let k = 0; k < i; k++) v -= K[i * m + k] * z[k]; z[i] = v / K[i * m + i]; }
    for (let i = m - 1; i >= 0; i--) { let v = z[i]; for (let k = i + 1; k < m; k++) v -= K[k * m + i] * z[k]; z[i] = v / K[i * m + i]; }
    for (let i = 0; i < n; i++) u[i] = map[i] >= 0 ? z[map[i]] : 0;
  };
}
const axial = (f: Frame, e: El, u: Float64Array) => { const dx = f.x[e.b] - f.x[e.a], dy = f.y[e.b] - f.y[e.a], l = Math.hypot(dx, dy); return ((e.E * e.A) / l) * (((u[e.b * 3] - u[e.a * 3]) * dx + (u[e.b * 3 + 1] - u[e.a * 3 + 1]) * dy) / l); };
export default function (st: Stage, get: Get): Sim {
  st.view(3.6, 2.6, 11.5, 0, 0.35, 0, 3, 26); const g = st.root, W = 0.5, LANE = 0.22, DEAD = 40e3; // deck weight: 40 kN per metre for the whole width
  // Setting: water, banks and the stone seats at each end.
  const water = mesh(new T.PlaneGeometry(26, 9), mat(0x2f6fae, { roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.88 }), g, 0, -1.0, 0); water.rotation.x = -Math.PI / 2; water.receiveShadow = true; water.castShadow = false;
  for (const s of [-1, 1]) { mesh(box(5, 1.4, 6, 0.1), mat(0x5f7a4c, { roughness: 0.95 }), g, s * 7.6, -0.7, 0); mesh(box(0.7, 1.0, 1.5, 0.05), mat(0xb9ad98, { roughness: 0.9 }), g, s * 5.2, -0.55, 0); }
  const kids = new T.Group(); g.add(kids); const unit = new T.CylinderGeometry(1, 1, 1, 10, 1); unit.translate(0, 0.5, 0);
  let F: Frame, solve: (F: Float64Array, u: Float64Array) => void, im: T.InstancedMesh, slab: T.InstancedMesh, N: Float64Array[] = [], U: Float64Array[] = [], Ld: Float64Array[] = [], ref = 1, xt = -12, labels: T.Object3D[] = [];
  const truck = new T.Group(); g.add(truck); const paint = mat(C.gold, { roughness: 0.4 }), dark = mat(0x22263a, { roughness: 0.7 });
  mesh(box(0.27, 0.22, 0.2, 0.03), paint, truck, 0.52, 0.13, 0); mesh(box(0.9, 0.24, 0.21, 0.02), mat(C.white, { roughness: 0.5 }), truck, -0.12, 0.15, 0); mesh(box(0.1, 0.1, 0.18, 0.02), mat(0x9fd3ff, { roughness: 0.1, metalness: 0.3 }), truck, 0.62, 0.17, 0);
  const wg = new T.CylinderGeometry(0.045, 0.045, 0.22, 16); for (const wx of [0.55, 0.05, -0.38, -0.48]) mesh(wg, dark, truck, wx, 0.045, 0).rotation.x = Math.PI / 2;
  const tl = new T.Object3D(); tl.position.y = 0.4; truck.add(tl); st.label("Truck", tl, () => get<boolean>("labels"));
  const load = (F: Float64Array, share: number, wt: number) => {
    F.fill(0); const dn = F.length; void dn;
    if (get<boolean>("own")) for (let i = 0; i <= NP; i++) F[F_dofY(i)] -= (DEAD / 2) * PANEL * (i === 0 || i === NP ? 0.5 : 1);
    if (xt >= 0 && xt <= L) { const p = Math.min(NP - 1, Math.floor(xt / PANEL)), t = xt / PANEL - p, w = wt * share; F[F_dofY(p)] -= w * (1 - t); F[F_dofY(p + 1)] -= w * t; }
  };
  const F_dofY = (i: number) => F.deck[i] * 3 + 1;
  const make = () => {
    empty(kids); st.clearLabels(); st.label("Truck", tl, () => get<boolean>("labels")); labels = [];
    F = build(get<string>("kind")); solve = solver(F); const n = F.x.length * 3; N = [new Float64Array(F.els.length), new Float64Array(F.els.length)]; U = [new Float64Array(n), new Float64Array(n)]; Ld = [new Float64Array(n), new Float64Array(n)];
    im = new T.InstancedMesh(unit, mat(0xffffff, { roughness: 0.4, metalness: 0.35 }), F.els.length * 2); im.castShadow = true; kids.add(im);
    slab = new T.InstancedMesh(new T.BoxGeometry(1, 0.06, 2 * W - 0.04), mat(0x8d93a3, { roughness: 0.85 }), NP); slab.castShadow = slab.receiveShadow = true; kids.add(slab);
    const line = new T.InstancedMesh(new T.BoxGeometry(0.5, 0.004, 0.03), new T.MeshBasicMaterial({ color: 0xf4f5fb }), NP * 2); kids.add(line); line.userData.line = 1; slab.userData.line = line;
    // The largest force any member reaches with the heaviest truck sets the full colour.
    const keep = xt; let big = 1; for (const at of [L * 0.25, L * 0.5]) { xt = at; for (let s = 0; s < 2; s++) { const F2 = Ld[s]; F2.fill(0); for (let i = 0; i <= NP; i++) F2[F_dofY(i)] -= (DEAD / 2) * PANEL * (i === 0 || i === NP ? 0.5 : 1); const p = Math.floor(xt / PANEL), t = xt / PANEL - p; F2[F_dofY(p)] -= 80e3 * 9.81 * 0.75 * (1 - t); F2[F_dofY(p + 1)] -= 80e3 * 9.81 * 0.75 * t; solve(F2, U[s]); F.els.forEach((e) => (big = Math.max(big, Math.abs(axial(F, e, U[s]))))); } } xt = keep; ref = big;
    const tag = (role: string, text: string) => { const i = F.els.findIndex((e) => e.role === role && Math.abs((F.x[e.a] + F.x[e.b]) / 2 - L * 0.35) < 9) ; const e = F.els[i >= 0 ? i : F.els.findIndex((q) => q.role === role)]; const o = new T.Object3D(); o.position.set(((F.x[e.a] + F.x[e.b]) / 2 - L / 2) * S, ((F.y[e.a] + F.y[e.b]) / 2) * S, -W); kids.add(o); st.label(text, o, () => get<boolean>("labels")); };
    const k = get<string>("kind"); if (k === "truss") { tag("Top chord", "Top chord: squeezed"); tag("Bottom chord", "Bottom chord: pulled"); tag("Diagonal", "Diagonal"); } else if (k === "arch") { tag("Arch", "Arch: squeezed"); tag("Hanger", "Hangers: pulled"); tag("Deck tie", "Deck ties the feet"); } else if (k === "suspension") { tag("Main cable", "Main cable: pulled"); tag("Tower", "Tower: squeezed"); tag("Back stay", "Anchored to the ground"); } else { tag("Stay cable", "Stay cables: pulled"); tag("Tower", "Tower: squeezed"); tag("Deck girder", "Deck"); }
    // Bracing between the two sides: decoration only, it carries no load in the sums.
    const brace = metal(0x7d8598), top = F.x.map((_, i) => i).filter((i) => F.y[i] > 3 && !F.fix[i][0]);
    if (k === "truss" || k === "arch") for (const i of top) { const o = mesh(new T.CylinderGeometry(0.022, 0.022, 2 * W, 8), brace, kids, (F.x[i] - L / 2) * S, F.y[i] * S, 0); o.rotation.x = Math.PI / 2; o.userData.node = i; }
    else for (const i of F.x.map((_, j) => j).filter((j) => F.y[j] >= 14 && !F.fix[j][0] && F.els.some((e) => e.role === "Tower" && (e.a === j || e.b === j)))) { const o = mesh(box(0.2, 0.16, 2 * W + 0.22, 0.03), mat(0xb9bdc8, { roughness: 0.8 }), kids, (F.x[i] - L / 2) * S, F.y[i] * S, 0); o.userData.node = i; }
    st.dirty = true;
  };
  const red = new T.Color(0xff4a3d), blue = new T.Color(0x3d7bff), grey = new T.Color(0xd8dbe4), col = new T.Color(), M = new T.Matrix4(), Q = new T.Quaternion(), P = V(), A = V(), Bv = V(), D = V(), UP = V(0, 1, 0), SC = V();
  const px = (s: number, i: number, k: number) => V((F.x[i] + U[s][i * 3] * k - L / 2) * S, (F.y[i] + U[s][i * 3 + 1] * k) * S, s ? W : -W);
  make();
  return {
    frame(dt) {
      xt += dt * 13; if (xt > L + 14) xt = -14; const wt = get("mass") * 1000 * 9.81, k = get("bend");
      for (let s = 0; s < 2; s++) { load(Ld[s], s ? 0.5 + LANE / (2 * W) : 0.5 - LANE / (2 * W), wt); solve(Ld[s], U[s]); F.els.forEach((e, j) => (N[s][j] = axial(F, e, U[s]))); }
      F.els.forEach((e, j) => { for (let s = 0; s < 2; s++) { A.copy(px(s, e.a, k)); Bv.copy(px(s, e.b, k)); D.subVectors(Bv, A); const l = D.length(); Q.setFromUnitVectors(UP, D.normalize()); SC.set(e.r, l, e.r); M.compose(A, Q, SC); im.setMatrixAt(j * 2 + s, M); const f = N[s][j] / ref, t = Math.min(1, Math.abs(f)) ** 0.6; col.copy(grey).lerp(f > 0 ? blue : red, t); im.setColorAt(j * 2 + s, col); } });
      im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
      const line = slab.userData.line as T.InstancedMesh;
      for (let i = 0; i < NP; i++) { const a = F.deck[i], b = F.deck[i + 1]; A.copy(px(0, a, k)).add(px(1, a, k)).multiplyScalar(0.5); Bv.copy(px(0, b, k)).add(px(1, b, k)).multiplyScalar(0.5); P.addVectors(A, Bv).multiplyScalar(0.5); D.subVectors(Bv, A); Q.setFromAxisAngle(V(0, 0, 1), Math.atan2(D.y, D.x)); M.compose(P, Q, SC.set(D.length() + 0.01, 1, 1)); slab.setMatrixAt(i, M); for (let h = 0; h < 2; h++) { M.compose(V(P.x + (h - 0.5) * 0.42, P.y + 0.032, 0), Q, SC.set(0.8, 1, 1)); line.setMatrixAt(i * 2 + h, M); } }
      slab.instanceMatrix.needsUpdate = line.instanceMatrix.needsUpdate = true;
      kids.children.forEach((o) => { const i = o.userData.node; if (i === undefined) return; const a = px(0, i, k), b = px(1, i, k); o.position.set((a.x + b.x) / 2, (a.y + b.y) / 2, 0); });
      // The truck rides on the bent deck.
      const on = xt >= 0 && xt <= L, p = Math.max(0, Math.min(NP - 1, Math.floor(xt / PANEL))), t = Math.max(0, Math.min(1, xt / PANEL - p)), sy = (s: number) => (U[s][F.deck[p] * 3 + 1] * (1 - t) + U[s][F.deck[p + 1] * 3 + 1] * t) * k * S;
      truck.position.set((xt - L / 2) * S, on ? 0.03 + (sy(0) * (W - LANE) + sy(1) * (W + LANE)) / (2 * W) : 0.03, LANE); truck.visible = xt > -13 && xt < L + 13;
      void dt;
    },
    read() {
      let tn = 0, tj = 0, cn = 0, cj = 0; F.els.forEach((e, j) => { for (let s = 0; s < 2; s++) { const v = N[s][j]; if (v > tn) { tn = v; tj = j; } if (v < cn) { cn = v; cj = j; } } });
      const mid = F.deck[NP / 2], sag = -((U[0][mid * 3 + 1] + U[1][mid * 3 + 1]) / 2) * 1000, kn = (v: number) => Math.round(Math.abs(v) / 1000).toLocaleString("en-GB") + " kN";
      return [["Truck", xt < 0 || xt > L ? "Off the bridge" : `${fix(xt, 0)} m along a ${L} m span`], ["Biggest pull", tn > 1 ? `${kn(tn)} (${F.els[tj].role.toLowerCase()})` : "None"], ["Biggest squeeze", cn < -1 ? `${kn(cn)} (${F.els[cj].role.toLowerCase()})` : "None"], ["Middle of the deck sinks", fix(sag, 0) + " mm"]];
    },
    change(id) { if (id === "kind") make(); },
    dispose() { unit.dispose(); },
  };
}
