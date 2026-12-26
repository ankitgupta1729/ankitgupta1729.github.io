import * as T from "three"; import { Stage, C, mat, mesh, box, fix, V, empty, TAU } from "../stage"; import type { Get, Sim } from "../types";
// Every whole number up to the limit, placed on a helix, an Ulam square spiral or a Sacks spiral. Primes come from a real sieve.
// Twin primes are pairs p, p + 2 that are both prime. The panel compares the true count of primes with x / ln x and Li(x).
const MAX = 20000, SIEVE = new Uint8Array(MAX + 3).fill(1); SIEVE[0] = SIEVE[1] = 0; for (let i = 2; i * i <= MAX + 2; i++) if (SIEVE[i]) for (let j = i * i; j <= MAX + 2; j += i) SIEVE[j] = 0;
const isP = (n: number) => n >= 2 && n <= MAX + 2 && SIEVE[n] === 1, twin = (n: number) => isP(n) && (isP(n - 2) || isP(n + 2));
const Li = (x: number) => { let s = 0, a = 2; const n = 400, h = (x - a) / n; for (let i = 0; i <= n; i++) s += (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) / Math.log(a + i * h); return (s * h) / 3; };
function ulam(N: number) { const p: [number, number][] = [[0, 0]]; let x = 0, y = 0, step = 1; const d = [[1, 0], [0, 1], [-1, 0], [0, -1]]; let k = 0; while (p.length < N) { for (let r = 0; r < 2; r++) { for (let s = 0; s < step && p.length < N; s++) { x += d[k][0]; y += d[k][1]; p.push([x, y]); } k = (k + 1) % 4; } step++; } return p; }
export default function (st: Stage, get: Get): Sim {
  st.floor(0, 9); const g = st.root, lab = () => get<boolean>("labels"), hold = new T.Group(); g.add(hold);
  const gb = { a: new T.Object3D(), b: new T.Object3D(), t: new T.Object3D(), one: new T.Object3D(), ch: new T.Object3D() }; Object.values(gb).forEach((o) => g.add(o));
  const la = st.label("p", gb.a, () => true), lb = st.label("q", gb.b, () => true); st.label("Coral: twin primes", gb.t, () => lab() && get<boolean>("twins")); st.label("Start: 1", gb.one, lab); st.label("Gold: true count · blue: Li(x) · white: x/ln x", gb.ch, lab);
  let shape = "", pairs = 0, gp: [number, number] = [0, 0];
  const pos = (n: number, N: number, sh: string, k: number): T.Vector3 => { if (sh === "helix") { const a = (TAU * (n - 1)) / k; return V(2.1 * Math.cos(a) - 1.4, 0.35 + (4.9 * (n - 1)) / N, 2.1 * Math.sin(a)); } if (sh === "sacks") { const r = Math.sqrt(n), s = 3.1 / Math.sqrt(N), a = TAU * r; return V(r * s * Math.cos(a) - 1.4, 0.06, r * s * Math.sin(a)); } return V(0, 0, 0); };
  function build() {
    empty(hold); const N = get("count"), k = get("turn"), sh = get<string>("shape"), tw = get<boolean>("twins"), U = sh === "ulam" ? ulam(N) : [], us = 6.2 / Math.sqrt(N);
    if (sh !== shape) { shape = sh; if (sh === "helix") st.view(0.6, 4.2, 11.5, 0.6, 2.6, 0, 4, 30); else st.view(0.6, 9.6, 6.4, 0.6, 0.4, 0, 4, 30); }
    const P = (n: number) => (sh === "ulam" ? V(U[n - 1][0] * us - 1.4, 0.06, -U[n - 1][1] * us) : pos(n, N, sh, k));
    const primes: number[] = []; for (let n = 2; n <= N; n++) if (isP(n)) primes.push(n);
    const sz = Math.max(0.02, Math.min(0.09, (sh === "helix" ? 0.9 : 0.55) * us * 0.7)), im = new T.InstancedMesh(new T.SphereGeometry(1, 10, 8), mat(0xffffff, { roughness: 0.35, emissive: 0x222222 }), primes.length), M = new T.Matrix4(), c = new T.Color();
    primes.forEach((p, i) => { im.setMatrixAt(i, M.makeScale(sz, sz, sz).setPosition(P(p))); im.setColorAt(i, tw && twin(p) ? c.setHex(C.coral) : c.setHex(C.gold)); }); im.castShadow = false; hold.add(im);
    const cp: number[] = []; for (let n = 1; n <= N; n++) if (!isP(n)) { const v = P(n); cp.push(v.x, v.y, v.z); } const pg = new T.BufferGeometry(); pg.setAttribute("position", new T.Float32BufferAttribute(cp, 3)); hold.add(new T.Points(pg, new T.PointsMaterial({ color: 0x6f7cc0, size: Math.max(0.03, sz * 1.6), sizeAttenuation: true })));
    if (sh === "helix") { mesh(new T.CylinderGeometry(2.3, 2.3, 0.08, 64), mat(0x252d68), hold, -1.4, 0.04, 0); }
    gb.one.position.copy(P(1)); const tp = primes.find((p) => twin(p) && p > N * 0.6) ?? 5; gb.t.position.copy(P(tp));
    // Goldbach: split the even number into two primes, every way.
    const E = Math.min(get("even"), 2 * N); pairs = 0; gp = [0, 0]; for (let p = 2; p <= E / 2; p++) if (isP(p) && isP(E - p)) { pairs++; if (!gp[0]) gp = [p, E - p]; }
    const big = mat(C.white, { emissive: C.white, emissiveIntensity: 0.7 }); if (gp[0]) { const A = P(gp[0]), B = P(gp[1]); mesh(new T.SphereGeometry(sz * 1.9, 18, 12), big, hold, A.x, A.y, A.z); mesh(new T.SphereGeometry(sz * 1.9, 18, 12), big, hold, B.x, B.y, B.z); gb.a.position.copy(A); gb.b.position.copy(B); la.textContent = String(gp[0]); lb.textContent = String(gp[1]); gb.a.visible = gb.b.visible = true; } else gb.a.visible = gb.b.visible = false;
    // The prime number theorem panel.
    const pan = new T.Group(); if (sh === "helix") { pan.position.set(2.3, 0.3, -1.2); pan.rotation.y = -0.35; } else { pan.position.set(2.5, 0.15, 1.6); pan.rotation.set(-1.05, -0.12, 0, "YXZ"); } hold.add(pan); const W = 2.6, H = 3.6; mesh(box(W + 0.25, H + 0.25, 0.06, 0.05), mat(0x141a44, { roughness: 1 }), pan, W / 2, H / 2, -0.05);
    const ymax = Li(N) * 1.08, rib = (pts: [number, number][], col: number, w: number) => { const v: number[] = []; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], ax = (x0 / N) * W, ay = (y0 / ymax) * H, bx = (x1 / N) * W, by = (y1 / ymax) * H, dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1, nx = (-dy / l) * w, ny = (dx / l) * w; v.push(ax + nx, ay + ny, 0, ax - nx, ay - ny, 0, bx + nx, by + ny, 0, bx + nx, by + ny, 0, ax - nx, ay - ny, 0, bx - nx, by - ny, 0); } const gg = new T.BufferGeometry(); gg.setAttribute("position", new T.Float32BufferAttribute(v, 3)); pan.add(new T.Mesh(gg, new T.MeshBasicMaterial({ color: col, side: T.DoubleSide }))); };
    const cnt: [number, number][] = [[2, 0]]; let c2 = 0; for (const p of primes) { cnt.push([p, c2]); c2++; cnt.push([p, c2]); } cnt.push([N, c2]); rib(cnt, C.gold, 0.022);
    const xl: [number, number][] = [], li: [number, number][] = []; for (let i = 0; i <= 120; i++) { const x = 3 + (i / 120) * (N - 3); xl.push([x, x / Math.log(x)]); li.push([x, Li(x)]); } rib(xl, 0xe8eaf6, 0.012); rib(li, C.sky, 0.014); gb.ch.position.set(W * 0.4, H + 0.2, 0); pan.add(gb.ch);
  }
  build();
  return {
    frame() { },
    read() { const N = get("count"); let n = 0, t = 0; for (let p = 2; p <= N; p++) if (isP(p)) { n++; if (isP(p + 2) && p + 2 <= N) t++; } const E = Math.min(get("even"), 2 * N); return [[`Primes up to ${N.toLocaleString("en")}`, `${n.toLocaleString("en")} (x/ln x says ${Math.round(N / Math.log(N)).toLocaleString("en")}, Li(x) says ${Math.round(Li(N)).toLocaleString("en")})`], ["Twin prime pairs", t.toLocaleString("en")], [`Goldbach: ${E}`, gp[0] ? `${gp[0]} + ${gp[1]}, one of ${pairs} ways` : "no way found"], ["Share of numbers that are prime", fix((100 * n) / N, 1) + "%"]]; },
    change(id) { if (id !== "labels") build(); },
  };
}
