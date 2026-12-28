import * as T from "three"; import { Stage, C, mat, mesh, fix, V, TAU, metal, empty } from "../stage"; import type { Get, Sim } from "../types";
// The HP lattice model (Lau and Dill, 1989): a chain of beads on a cubic grid, each bead water-fearing (H) or water-loving (P).
// Every pair of H beads that touch, without being next to each other along the chain, lowers the energy by 1.
// The chain moves by real Metropolis Monte Carlo: end, corner, crankshaft and pivot moves, accepted with probability min(1, e^(-ΔE/T)).
const SEQ: Record<string, string> = { a: "HPHPPHHPHPPHPHHPPHPH", b: "PPPHHPPHHPPPPPHHHHHHHPPHHPPPPHHPPHPP", c: "PPHPPHHPPHHPPPPPHHHHHHHHHHPPPPPPHHPPHHPPHPPHHHHH" };
const DIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
const ROTS: number[][] = []; { const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]], par = [1, -1, -1, 1, 1, -1]; perms.forEach((p, pi) => { for (let s = 0; s < 8; s++) { const sg = [s & 1 ? -1 : 1, s & 2 ? -1 : 1, s & 4 ? -1 : 1]; if (par[pi] * sg[0] * sg[1] * sg[2] !== 1) continue; const m = [0, 0, 0, 0, 0, 0, 0, 0, 0]; for (let r = 0; r < 3; r++) m[r * 3 + p[r]] = sg[r]; if (!(p[0] === 0 && p[1] === 1 && p[2] === 2 && s === 0)) ROTS.push(m); } }); }
const key = (x: number, y: number, z: number) => ((x + 512) * 1024 + (y + 512)) * 1024 + (z + 512);
const S = 0.56; /* grid step drawn */
export default function (st: Stage, get: Get): Sim {
  st.view(0.3, 3.9, 11.6, 0.4, 2.4, 0, 4, 22); st.floor(0, 9); const g = st.root, lab = () => get<boolean>("labels");
  // The energy funnel: wide and high when unfolded, narrow and low when folded, with small bumps where the chain can get stuck.
  const fun = new T.Group(); fun.position.set(2.7, 0, -0.4); g.add(fun); const prof: T.Vector2[] = [], FH = 3.6, FR = 1.75, rAt = (y: number) => 0.12 + (FR - 0.12) * Math.pow(Math.max(0, y) / FH, 0.75);
  for (let i = 0; i <= 40; i++) { const y = (i / 40) * FH; prof.push(new T.Vector2(rAt(y), y + 0.35)); }
  const fg = new T.LatheGeometry(prof, 96), fp = fg.attributes.position; for (let i = 0; i < fp.count; i++) { const x = fp.getX(i), y = fp.getY(i), z = fp.getZ(i), a = Math.atan2(z, x), k = 1 + 0.045 * Math.sin(7 * a + 9 * y) * Math.sin(5 * y) * Math.min(1, y / 1.2); fp.setXYZ(i, x * k, y, z * k); } fg.computeVertexNormals(); { const cc = new Float32Array(fp.count * 3), lo = new T.Color(0x2fd0b0), hi = new T.Color(0xb08cff), q = new T.Color(); for (let i = 0; i < fp.count; i++) { q.copy(lo).lerp(hi, Math.min(1, (fp.getY(i) - 0.35) / FH)); cc.set([q.r, q.g, q.b], i * 3); } fg.setAttribute("color", new T.BufferAttribute(cc, 3)); }
  const fm = new T.Mesh(fg, new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 0.45, transparent: true, opacity: 0.62, emissive: 0x16205a, emissiveIntensity: 0.5, depthWrite: false })); fun.add(fm);
  
  mesh(new T.CylinderGeometry(0.5, 0.65, 0.35, 40), metal(0x3a4378), fun, 0, 0.17, 0);
  const ball = mesh(new T.SphereGeometry(0.15, 24, 16), mat(C.coral, { emissive: C.coral, emissiveIntensity: 0.6, depthTest: false }), fun); ball.renderOrder = 10; const trail = new T.Line(new T.BufferGeometry(), new T.LineBasicMaterial({ color: 0xffd0c0, transparent: true, opacity: 0.4 })); fun.add(trail); const tp: T.Vector3[] = [];
  // The chain.
  const chain = new T.Group(); chain.position.set(-1.9, 2.85, 0.4); g.add(chain); const inner = new T.Group(); chain.add(inner);
  const water = new T.Mesh(new T.SphereGeometry(2.45, 48, 32), new T.MeshPhysicalMaterial({ color: 0x7cc7ff, roughness: 0.1, transmission: 0.6, transparent: true, opacity: 0.12, depthWrite: false })); water.position.copy(chain.position); g.add(water); mesh(new T.CylinderGeometry(1.0, 1.25, 0.3, 48), metal(0x3a4378), g, -1.8, 0.15, 0.4); const hM = mat(C.gold, { roughness: 0.3, emissive: 0x6a4200, emissiveIntensity: 0.25 }), pM = mat(0x7cc7ff, { roughness: 0.3, emissive: 0x0c3b66, emissiveIntensity: 0.25 }), bM = mat(0xdfe4ff, { roughness: 0.35 });
  let seq = "", N = 0, x: Int32Array, y: Int32Array, z: Int32Array, occ = new Map<number, number>(), E = 0, best = 0, Tk = 1, ramp = -1, acc = 0, tries = 0, t = 0, Eref = -10;
  let hI: T.InstancedMesh, pI: T.InstancedMesh, tube: T.Mesh | null = null, links: T.LineSegments; const draw: T.Vector3[] = [];
  const energy = (X: Int32Array, Y: Int32Array, Z: Int32Array, O: Map<number, number>) => { let c = 0; for (let i = 0; i < N; i++) { if (seq[i] !== "H") continue; for (const d of DIRS) { const j = O.get(key(X[i] + d[0], Y[i] + d[1], Z[i] + d[2])); if (j !== undefined && j > i + 1 && seq[j] === "H") c++; } } return -c; };
  function rebuildOcc() { occ.clear(); for (let i = 0; i < N; i++) occ.set(key(x[i], y[i], z[i]), i); }
  function unfold() { // a random self-avoiding walk, grown bead by bead, restarted if it gets stuck
    for (;;) { const o = new Map<number, number>(); x[0] = y[0] = z[0] = 0; o.set(key(0, 0, 0), 0); let ok = true; for (let i = 1; i < N && ok; i++) { const f = DIRS.filter((d) => !o.has(key(x[i - 1] + d[0], y[i - 1] + d[1], z[i - 1] + d[2]))); if (!f.length) { ok = false; break; } const d = f.length > 1 && i > 1 && Math.random() < 0.55 ? (f.find((q) => q[0] === x[i - 1] - x[i - 2] && q[1] === y[i - 1] - y[i - 2] && q[2] === z[i - 1] - z[i - 2]) ?? f[(Math.random() * f.length) | 0]) : f[(Math.random() * f.length) | 0]; x[i] = x[i - 1] + d[0]; y[i] = y[i - 1] + d[1]; z[i] = z[i - 1] + d[2]; o.set(key(x[i], y[i], z[i]), i); } if (ok) break; }
    rebuildOcc(); E = energy(x, y, z, occ); tp.length = 0;
  }
  function setup() {
    seq = get<string>("seq") === "rand" ? Array.from({ length: 36 }, () => (Math.random() < 0.5 ? "H" : "P")).join("") : SEQ[get<string>("seq")]; N = seq.length; x = new Int32Array(N); y = new Int32Array(N); z = new Int32Array(N);
    empty(inner); const nH = [...seq].filter((c) => c === "H").length, bg = new T.SphereGeometry(0.21, 20, 14); hI = new T.InstancedMesh(bg, hM, nH); pI = new T.InstancedMesh(bg, pM, N - nH); hI.castShadow = pI.castShadow = true; inner.add(hI, pI); tube = null;
    links = new T.LineSegments(new T.BufferGeometry(), new T.LineBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0.8 })); inner.add(links);
    unfold(); best = E; Eref = -Math.max(4, Math.round(nH * 0.95)); draw.length = 0; for (let i = 0; i < N; i++) draw.push(V(x[i] * S, y[i] * S, z[i] * S));
  }
  // One Monte Carlo move. Returns true if accepted.
  const nx = new Int32Array(64), ny = new Int32Array(64), nz = new Int32Array(64); let tryO = new Map<number, number>();
  function move() {
    nx.set(x); ny.set(y); nz.set(z); const r = Math.random(); let lo = 0, hi = -1;
    if (r < 0.15) { const i = Math.random() < 0.5 ? 0 : N - 1, j = i ? N - 2 : 1, d = DIRS[(Math.random() * 6) | 0]; nx[i] = x[j] + d[0]; ny[i] = y[j] + d[1]; nz[i] = z[j] + d[2]; lo = hi = i; }
    else if (r < 0.55) { const i = 1 + ((Math.random() * (N - 2)) | 0), ax = x[i + 1] - x[i - 1], ay = y[i + 1] - y[i - 1], az = z[i + 1] - z[i - 1]; if (Math.abs(ax) + Math.abs(ay) + Math.abs(az) !== 2 || Math.abs(ax) === 2 || Math.abs(ay) === 2 || Math.abs(az) === 2) return false; nx[i] = x[i - 1] + x[i + 1] - x[i]; ny[i] = y[i - 1] + y[i + 1] - y[i]; nz[i] = z[i - 1] + z[i + 1] - z[i]; lo = hi = i; }
    else if (r < 0.8) { const i = 1 + ((Math.random() * (N - 3)) | 0); if (i + 2 >= N) return false; const ax = x[i + 2] - x[i - 1], ay = y[i + 2] - y[i - 1], az = z[i + 2] - z[i - 1]; if (Math.abs(ax) + Math.abs(ay) + Math.abs(az) !== 1) return false; const dx = x[i] - x[i - 1], dy = y[i] - y[i - 1], dz = z[i] - z[i - 1], f = DIRS.filter((d) => d[0] * ax + d[1] * ay + d[2] * az === 0 && !(d[0] === dx && d[1] === dy && d[2] === dz)), d = f[(Math.random() * f.length) | 0]; nx[i] = x[i - 1] + d[0]; ny[i] = y[i - 1] + d[1]; nz[i] = z[i - 1] + d[2]; nx[i + 1] = x[i + 2] + d[0]; ny[i + 1] = y[i + 2] + d[1]; nz[i + 1] = z[i + 2] + d[2]; lo = i; hi = i + 1; }
    else { const k = 1 + ((Math.random() * (N - 2)) | 0), m = ROTS[(Math.random() * ROTS.length) | 0], fw = Math.random() < 0.5; lo = fw ? k + 1 : 0; hi = fw ? N - 1 : k - 1; for (let i = lo; i <= hi; i++) { const a = x[i] - x[k], b = y[i] - y[k], c = z[i] - z[k]; nx[i] = x[k] + m[0] * a + m[1] * b + m[2] * c; ny[i] = y[k] + m[3] * a + m[4] * b + m[5] * c; nz[i] = z[k] + m[6] * a + m[7] * b + m[8] * c; } }
    // Self-avoidance: the moved beads must land on empty sites.
    tryO.clear(); for (let i = 0; i < N; i++) { const q = key(nx[i], ny[i], nz[i]); if (tryO.has(q)) return false; tryO.set(q, i); }
    const En = energy(nx, ny, nz, tryO), dE = En - E; if (dE > 0 && Math.random() >= Math.exp(-dE / Tk)) return false;
    x.set(nx.subarray(0, N)); y.set(ny.subarray(0, N)); z.set(nz.subarray(0, N)); const sw = occ; occ = tryO; tryO = sw; E = En; if (E < best) best = E; void lo; void hi; return true;
  }
  setup();
  const M4 = new T.Matrix4(), cen = V(), tv = V();
  const L = (s: string, to: T.Object3D, px: number, py: number, pz: number) => { const o = new T.Object3D(); o.position.set(px, py, pz); to.add(o); return st.label(s, o, lab); };
  L("Unfolded: many shapes, high energy", fun, 0, FH + 0.6, 0); L("Folded: one shape, lowest energy", fun, 1.1, 0.25, 0.6); L("Energy funnel", fun, FR + 0.2, FH * 0.55, 0);
  const hl = new T.Object3D(), pl = new T.Object3D(); chain.add(hl, pl); st.label("Water-fearing bead (H)", hl, lab); st.label("Water-loving bead (P)", pl, lab);
  let ang = 0, yb = FH;
  return {
    frame(dt) {
      t += dt; if (ramp >= 0 && dt > 0) { ramp += dt; Tk = 2 * Math.pow(0.12 / 2, Math.min(1, ramp / 25)); if (ramp > 28) ramp = -1; } else if (ramp < 0) Tk = get("temp");
      if (dt > 0) { const n = Math.round(get("speed")); for (let i = 0; i < n; i++) { tries++; if (move()) acc++; } if (best < Eref) Eref = best; }
      // Draw: beads glide toward their grid sites, the whole chain kept centred.
      cen.set(0, 0, 0); for (let i = 0; i < N; i++) cen.add(tv.set(x[i], y[i], z[i])); cen.multiplyScalar(S / N); const k = dt > 0 ? 1 - Math.exp(-dt * 10) : 1;
      let h = 0, p = 0; for (let i = 0; i < N; i++) { draw[i].lerp(tv.set(x[i] * S - cen.x, y[i] * S - cen.y, z[i] * S - cen.z), k); M4.makeTranslation(draw[i].x, draw[i].y, draw[i].z); if (seq[i] === "H") { hI.setMatrixAt(h++, M4); if (h === 1) hl.position.copy(draw[i]); } else { pI.setMatrixAt(p++, M4); if (p === 1) pl.position.copy(draw[i]); } }
      hI.instanceMatrix.needsUpdate = pI.instanceMatrix.needsUpdate = true;
      if (tube) { inner.remove(tube); tube.geometry.dispose(); } tube = mesh(new T.TubeGeometry(new T.CatmullRomCurve3(draw, false, "catmullrom", 0.3), N * 5, 0.075, 8, false), bM, inner);
      const lp: number[] = []; if (get<boolean>("contacts")) for (let i = 0; i < N; i++) { if (seq[i] !== "H") continue; for (const d of DIRS) { const j = occ.get(key(x[i] + d[0], y[i] + d[1], z[i] + d[2])); if (j !== undefined && j > i + 1 && seq[j] === "H") lp.push(draw[i].x, draw[i].y, draw[i].z, draw[j].x, draw[j].y, draw[j].z); } }
      links.geometry.setAttribute("position", new T.Float32BufferAttribute(lp, 3)); links.geometry.computeBoundingSphere();
      chain.rotation.y += dt * 0.15;
      // The ball on the funnel: its height is the energy now.
      yb += ((Math.max(0.05, Math.min(1, 1 - E / Eref)) * FH) - yb) * (dt > 0 ? 1 - Math.exp(-dt * 4) : 1); const rr = rAt(yb) * 0.97; ang += dt * (0.6 + Tk); ball.position.set(rr * Math.cos(ang), yb + 0.35 + 0.1, rr * Math.sin(ang));
      if (dt > 0 && (!tp.length || tp[tp.length - 1].distanceTo(ball.position) > 0.05)) { tp.push(ball.position.clone()); if (tp.length > 300) tp.shift(); trail.geometry.dispose(); trail.geometry = new T.BufferGeometry().setFromPoints(tp); }
    },
    read() {
      let rg = 0; const cx = [0, 0, 0]; for (let i = 0; i < N; i++) { cx[0] += x[i] / N; cx[1] += y[i] / N; cx[2] += z[i] / N; } for (let i = 0; i < N; i++) rg += ((x[i] - cx[0]) ** 2 + (y[i] - cx[1]) ** 2 + (z[i] - cx[2]) ** 2) / N;
      const lg = (N - 1) * Math.log10(4.684), yrs = lg - 13 - Math.log10(3.156e7);
      return [["Energy now", `${E} (${-E} water-fearing contacts)`], ["Lowest found so far", String(best)], ["Temperature", fix(Tk, 2) + (ramp >= 0 ? " (cooling)" : "")], ["Radius of gyration (spread)", fix(Math.sqrt(rg), 2) + " grid steps"], ["Trying every shape", `about 10^${fix(lg, 0)} shapes: ${yrs > 0 ? "10^" + fix(yrs, 0) + " years" : "under a year"} at 10 trillion a second`]];
    },
    change(id) { if (id === "seq") { setup(); ramp = -1; } if (id === "temp") ramp = -1; },
    press(id) { if (id === "anneal") { ramp = 0; } if (id === "unfold") { unfold(); ramp = -1; } },
  };
}
