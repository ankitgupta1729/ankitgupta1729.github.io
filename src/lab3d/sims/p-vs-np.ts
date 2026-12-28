import * as T from "three"; import { Stage, C, mat, mesh, fix, V, TAU, metal, empty } from "../stage"; import type { Get, Sim } from "../types";
// The travelling salesman: visit every city once and come home by the shortest road. Searching means trying every order,
// (n-1)!/2 tours, and the search tree grows by a factor at every level. Checking one proposed tour takes only n additions.
// The search here is real: it goes through every order of the cities, keeping the shortest found.
const fact = (n: number) => { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f; };
const big = (x: number) => (x < 1e6 ? Math.round(x).toLocaleString("en") : x < 1e9 ? fix(x / 1e6, 1) + " million" : x < 1e12 ? fix(x / 1e9, 1) + " billion" : `${fix(x / 10 ** Math.floor(Math.log10(x)), 1)} × 10^${Math.floor(Math.log10(x))}`);
const span = (s: number) => (s < 1e-3 ? "under a thousandth of a second" : s < 1 ? fix(s * 1000, 0) + " thousandths of a second" : s < 120 ? fix(s, 0) + " seconds" : s < 7200 ? fix(s / 60, 0) + " minutes" : s < 172800 ? fix(s / 3600, 0) + " hours" : s < 3.156e7 * 2 ? fix(s / 86400, 0) + " days" : big(s / 3.156e7) + " years");
export default function (st: Stage, get: Get): Sim {
  st.view(0.2, 5.4, 12.5, 0, 2.0, 0, 4, 26); st.floor(0, 10); const g = st.root, lab = () => get<boolean>("labels");
  // The map.
  const map = new T.Group(); map.position.set(-2.6, 0, 1.9); g.add(map); mesh(new T.CylinderGeometry(2.3, 2.4, 0.18, 72), mat(0x2c6a5a, { roughness: 0.85 }), map, 0, 0.09, 0);
  const cityG = new T.Group(); map.add(cityG); const tourG = new T.Group(); map.add(tourG);
  // The search tree.
  const tree = new T.Group(); tree.position.set(2.3, 0.15, 0.6); g.add(tree);
  // The growth wall: how many steps each method needs, on a log scale.
  const wall = new T.Group(); wall.position.set(-3.3, 0, -2.4); g.add(wall);
  const ns = [4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24], sc = 0.19, series: [string, (n: number) => number, number][] = [["Try every tour", (n) => fact(n - 1) / 2, C.coral], ["Best known exact method (Held and Karp, 1962)", (n) => n * n * 2 ** n, C.gold], ["Check one answer", (n) => n, C.green]];
  const colG = new T.BoxGeometry(0.1, 1, 0.1), X0 = -2.2, DX = 0.44; colG.translate(0, 0.5, 0);
  series.forEach(([name, f, col], si) => { const m = mat(col, { emissive: col, emissiveIntensity: 0.2, roughness: 0.4 }); ns.forEach((n, i) => { const h = Math.max(0.03, Math.log10(f(n)) * sc), o = mesh(colG, m, wall, X0 + i * DX + (si - 1) * 0.11, 0, 0); o.scale.y = h; if (i === ns.length - 1) { const l = new T.Object3D(); l.position.set(o.position.x + 0.1, h + 0.15, 0); wall.add(l); st.label(name, l, lab); } }); });
  const hi = new T.Mesh(new T.BoxGeometry(0.4, 4.6, 0.4), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.08, depthWrite: false })); hi.position.y = 2.3; wall.add(hi);
  { const l = new T.Object3D(); l.position.set(-1.6, 4.9, 0); wall.add(l); st.label("Steps needed, each step up = 10 times more", l, lab); }
  const camL = new T.Object3D(); camL.position.set(0, 0.3, 2.35); map.add(camL); st.label("Cities: find the shortest round trip", camL, lab); const trL = new T.Object3D(); tree.add(trL); const treeLab = st.label("", trL, () => lab() && get<boolean>("tree"));
  let N = 0, pts: T.Vector3[] = [], d: number[][] = [], perm: number[] = [], done = false, tried = 0, best = Infinity, bestT: number[] = [], guessT: number[] = [], guessL = 0, depth = 0, seed = 11, t = 0;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  let bestTube: T.Mesh, shown = ""; let child: number[][] = [], npos: T.Vector3[] = [], cur: T.Line, bestLine: T.Line, guessLine: T.Line, nowLine: T.Line;
  const tourPts = (tr: number[], y: number) => { const a = [0, ...tr, 0].map((i) => pts[i].clone().setY(y)); return a; };
  const lenOf = (tr: number[]) => { let s = d[0][tr[0]]; for (let i = 0; i + 1 < tr.length; i++) s += d[tr[i]][tr[i + 1]]; return s + d[tr[tr.length - 1]][0]; };
  function nextPerm(a: number[]) { let i = a.length - 2; while (i >= 0 && a[i] >= a[i + 1]) i--; if (i < 0) return false; let j = a.length - 1; while (a[j] <= a[i]) j--; [a[i], a[j]] = [a[j], a[i]]; for (let l = i + 1, r = a.length - 1; l < r; l++, r--) [a[l], a[r]] = [a[r], a[l]]; return true; }
  function build(fresh: boolean) {
    N = Math.round(get("cities")); if (fresh) seed = 11 + Math.floor(Math.random() * 1e6);
    empty(cityG); empty(tourG); empty(tree); mesh(new T.CylinderGeometry(0.3, 0.4, 0.3, 32), metal(0x3a4378), tree, 0, 0, 0); tree.add(trL);
    pts = []; let tries = 0; while (pts.length < N && tries++ < 5000) { const a = rnd() * TAU, r = 1.95 * Math.sqrt(rnd()), p = V(r * Math.cos(a), 0.18, r * Math.sin(a)); if (pts.every((q) => q.distanceTo(p) > 0.45)) pts.push(p); }
    d = pts.map((p) => pts.map((q) => p.distanceTo(q) * 100)); // 1 unit = 100 km
    pts.forEach((p, i) => { const pin = mesh(new T.CylinderGeometry(0.06, 0.06, 0.32, 14), metal(i ? C.white : C.gold), cityG, p.x, 0.34, p.z); mesh(new T.SphereGeometry(i ? 0.11 : 0.15, 20, 14), mat(i ? C.sky : C.gold, { emissive: i ? 0x103050 : 0x553300, emissiveIntensity: 0.4 }), pin, 0, 0.2, 0); });
    // Quick guess: always go to the nearest city not yet visited.
    guessT = []; { const left = new Set(Array.from({ length: N - 1 }, (_, i) => i + 1)); let at = 0; while (left.size) { let b = -1; for (const j of left) if (b < 0 || d[at][j] < d[at][b]) b = j; guessT.push(b); left.delete(b); at = b; } guessL = lenOf(guessT); }
    perm = Array.from({ length: N - 1 }, (_, i) => i + 1); tried = 0; best = Infinity; bestT = []; done = false; shown = "";
    const line = (c: number, w = 1) => { const l = new T.Line(new T.BufferGeometry(), new T.LineBasicMaterial({ color: c, linewidth: w })); tourG.add(l); return l; };
    guessLine = line(0x6ff0b0); bestLine = line(C.gold); cur = line(0xff8c6e); bestTube = mesh(new T.BufferGeometry(), mat(C.gold, { emissive: C.gold, emissiveIntensity: 0.5 }), tourG); hi.position.x = X0 + ((N - 4) / 2) * DX;
    // The tree: level k holds every way to choose the first k cities in order. Draw as many levels as fit in 6,000 nodes.
    child = []; npos = []; const levels: number[][] = [[0]]; npos.push(V(0, 0.2, 0)); child.push([]); depth = 0; let total = 1, cnt = 1;
    const H = 4.4 / Math.max(1, N - 1), R = 2.0;
    const ang: [number, number][] = [[0, TAU]];
    for (let k = 1; k <= N - 1; k++) { cnt *= N - k; if (total + cnt > 6000) break; total += cnt; depth = k; const lv: number[] = []; for (const p of levels[k - 1]) { const kids = N - k, [a0, a1] = ang[p]; for (let c = 0; c < kids; c++) { const id = npos.length, aa = a0 + ((a1 - a0) * (c + 0.5)) / kids, rr = R * Math.pow(k / (N - 1), 0.8); npos.push(V(rr * Math.cos(aa), 0.2 + k * H, rr * Math.sin(aa))); ang.push([a0 + ((a1 - a0) * c) / kids, a0 + ((a1 - a0) * (c + 1)) / kids]); child.push([]); child[p].push(id); lv.push(id); } } levels.push(lv); }
    const sg = new T.SphereGeometry(1, 8, 6), nm = new T.InstancedMesh(sg, mat(C.violet, { emissive: 0x3a2080, emissiveIntensity: 0.5 }), npos.length), M4 = new T.Matrix4(), q = new T.Quaternion(), s = V(); let lvl = 0, lvlEnd = 1, run = 1;
    for (let i = 0; i < npos.length; i++) { if (i >= lvlEnd) { lvl++; run *= N - lvl; lvlEnd += run; } const r = Math.max(0.012, 0.09 / Math.sqrt(lvl + 1) / Math.max(1, Math.pow(npos.length, 0.18) / 2.5)); M4.compose(npos[i], q, s.setScalar(r)); nm.setMatrixAt(i, M4); }
    tree.add(nm); const ep: number[] = []; child.forEach((ks, p) => ks.forEach((c) => ep.push(npos[p].x, npos[p].y, npos[p].z, npos[c].x, npos[c].y, npos[c].z)));
    const eg = new T.BufferGeometry(); eg.setAttribute("position", new T.Float32BufferAttribute(ep, 3)); tree.add(new T.LineSegments(eg, new T.LineBasicMaterial({ color: 0x9d86ff, transparent: true, opacity: Math.max(0.12, 0.6 - npos.length / 9000) })));
    nowLine = new T.Line(new T.BufferGeometry(), new T.LineBasicMaterial({ color: 0xffb199 })); tree.add(nowLine); trL.position.set(0, 0.2 + (depth + 0.6) * H, 0);
    treeLab.textContent = depth < N - 1 ? `Search tree: first ${depth} of ${N - 1} levels drawn, the rest is too big` : `Search tree: ${big(fact(N - 1))} branches, one per order`;
  }
  build(false);
  const setLine = (l: T.Line, a: T.Vector3[]) => { l.geometry.dispose(); l.geometry = new T.BufferGeometry().setFromPoints(a); };
  return {
    frame(dt) {
      t += dt; tree.visible = get<boolean>("tree"); guessLine.visible = get<boolean>("guess");
      if (dt > 0 && !done) { const n = Math.round(get("speed")); for (let i = 0; i < n; i++) { if (perm[0] < perm[perm.length - 1] || N <= 3) { tried++; const L = lenOf(perm); if (L < best - 1e-9) { best = L; bestT = perm.slice(); } } if (!nextPerm(perm)) { done = true; break; } } }
      setLine(cur, tourPts(perm, 0.42)); if (bestT.length && shown !== bestT.join()) { shown = bestT.join(); bestTube.geometry.dispose(); bestTube.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(tourPts(bestT, 0.45), false, "catmullrom", 0), (N + 1) * 8, 0.035, 8, false); } bestTube.visible = bestT.length > 0; bestLine.visible = false; setLine(guessLine, tourPts(guessT, 0.52)); cur.visible = !done;
      // Show the branch being tried in the tree.
      const a: T.Vector3[] = [npos[0]]; let node = 0; const left = Array.from({ length: N - 1 }, (_, i) => i + 1); for (let k = 0; k < depth; k++) { const ci = left.indexOf(perm[k]); left.splice(ci, 1); node = child[node][ci]; a.push(npos[node]); } setLine(nowLine, a); nowLine.visible = !done;
    },
    read() {
      const all = fact(N - 1) / 2, sec = all / 1e9;
      return [["Tours to try", `${big(all)} (that is (n−1)!/2)`], ["Searched", `${big(tried)} tours${done ? ", all done" : ` (${fix((tried / all) * 100, 1)}%)`}`], ["Shortest found", best < Infinity ? `${fix(best, 0)} km${get<boolean>("guess") ? `; quick guess ${fix(guessL, 0)} km` : ""}` : "none yet"], ["Checking one answer", `${N} additions, instant`], ["Searching all, at a billion tours a second", `${span(sec)} here; ${span(fact(29) / 2 / 1e9)} for 30 cities`]];
    },
    change(id) { if (id === "cities") build(false); },
    press(id) { if (id === "new") build(true); if (id === "again") { perm = Array.from({ length: N - 1 }, (_, i) => i + 1); tried = 0; best = Infinity; bestT = []; done = false; shown = ""; } },
  };
}
