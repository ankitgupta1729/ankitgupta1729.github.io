import * as T from "three"; import { Stage, C, mat, mesh, fix, V, box, Arrow } from "../stage"; import type { Get, Sim } from "../types";
// Water flowing past an obstacle, solved for real with the lattice Boltzmann method (D2Q9) on a 200 × 80 grid.
// Each cell holds 9 little streams of fluid that move to the next cell and then relax towards balance; on average they obey
// the Navier–Stokes equations. A small eddy term (Smagorinsky) keeps the coarse grid steady at high Reynolds numbers.
const NX = 200, NY = 80, N = NX * NY, D = 12, X0 = 48, Y0 = 40, W = 12, H = 4.8, U = 0.1, STEPS = 5;
function solver() {
  let A = new Float32Array(N * 9), B = new Float32Array(N * 9); const solid = new Uint8Array(N), ux = new Float32Array(N), uy = new Float32Array(N);
  const eq = (F: Float32Array, k: number, r: number, u: number, v: number) => { const uu = 1.5 * (u * u + v * v), a = r / 9, b = r / 36; F[k] = 4 * a * (1 - uu); F[N + k] = a * (1 + 3 * u + 4.5 * u * u - uu); F[2 * N + k] = a * (1 + 3 * v + 4.5 * v * v - uu); F[3 * N + k] = a * (1 - 3 * u + 4.5 * u * u - uu); F[4 * N + k] = a * (1 - 3 * v + 4.5 * v * v - uu); let s = u + v; F[5 * N + k] = b * (1 + 3 * s + 4.5 * s * s - uu); s = v - u; F[6 * N + k] = b * (1 + 3 * s + 4.5 * s * s - uu); s = -u - v; F[7 * N + k] = b * (1 + 3 * s + 4.5 * s * s - uu); s = u - v; F[8 * N + k] = b * (1 + 3 * s + 4.5 * s * s - uu); };
  const L = { solid, ux, uy, tau: 0.6,
    // Starts with even flow and a little sideways push behind the obstacle, so that any wobble shows up sooner.
    reset() { for (let k = 0; k < N; k++) { const y = (k / NX) | 0, x = k % NX, g = 0.3 * U * Math.exp(-((x - X0 - D) ** 2 + (y - Y0 - D * 0.3) ** 2) / (D * D)); eq(A, k, 1, U, solid[k] ? 0 : g); ux[k] = solid[k] ? 0 : U; uy[k] = 0; } },
    step() {
      const t0 = L.tau, c2 = 18 * Math.SQRT2 * 0.01;
      for (let y = 0; y < NY; y++) {
        const ym = ((y + NY - 1) % NY) * NX, yp = ((y + 1) % NY) * NX, y0 = y * NX;
        for (let x = 1; x < NX; x++) {
          const k = y0 + x; if (solid[k]) continue; const xm = x - 1, xp = x < NX - 1 ? x + 1 : x; let s: number;
          // Streaming: pull each stream from its upwind neighbour; a stream that would come out of the obstacle bounces back.
          const f0 = A[k];
          s = y0 + xm; const f1 = solid[s] ? A[3 * N + k] : A[N + s];
          s = ym + x; const f2 = solid[s] ? A[4 * N + k] : A[2 * N + s];
          s = y0 + xp; const f3 = solid[s] ? A[N + k] : A[3 * N + s];
          s = yp + x; const f4 = solid[s] ? A[2 * N + k] : A[4 * N + s];
          s = ym + xm; const f5 = solid[s] ? A[7 * N + k] : A[5 * N + s];
          s = ym + xp; const f6 = solid[s] ? A[8 * N + k] : A[6 * N + s];
          s = yp + xp; const f7 = solid[s] ? A[5 * N + k] : A[7 * N + s];
          s = yp + xm; const f8 = solid[s] ? A[6 * N + k] : A[8 * N + s];
          const r = f0 + f1 + f2 + f3 + f4 + f5 + f6 + f7 + f8, ir = 1 / r, u = (f1 - f3 + f5 - f6 - f7 + f8) * ir, v = (f2 - f4 + f5 + f6 - f7 - f8) * ir;
          const uu = 1.5 * (u * u + v * v), a = r / 9, b = r / 36;
          const e0 = 4 * a * (1 - uu), e1 = a * (1 + 3 * u + 4.5 * u * u - uu), e2 = a * (1 + 3 * v + 4.5 * v * v - uu), e3 = a * (1 - 3 * u + 4.5 * u * u - uu), e4 = a * (1 - 3 * v + 4.5 * v * v - uu);
          let q = u + v; const e5 = b * (1 + 3 * q + 4.5 * q * q - uu); q = v - u; const e6 = b * (1 + 3 * q + 4.5 * q * q - uu); q = -u - v; const e7 = b * (1 + 3 * q + 4.5 * q * q - uu); q = u - v; const e8 = b * (1 + 3 * q + 4.5 * q * q - uu);
          const d1 = f1 - e1, d2 = f2 - e2, d3 = f3 - e3, d4 = f4 - e4, d5 = f5 - e5, d6 = f6 - e6, d7 = f7 - e7, d8 = f8 - e8;
          // Collision: relax towards balance. The rate comes from the viscosity, plus the eddy term where the flow shears hard.
          const pxx = d1 + d3 + d5 + d6 + d7 + d8, pyy = d2 + d4 + d5 + d6 + d7 + d8, pxy = d5 - d6 + d7 - d8, Q = Math.sqrt(pxx * pxx + pyy * pyy + 2 * pxy * pxy), om = 2 / (t0 + Math.sqrt(t0 * t0 + c2 * Q * ir));
          B[k] = f0 + om * (e0 - f0); B[N + k] = f1 - om * d1; B[2 * N + k] = f2 - om * d2; B[3 * N + k] = f3 - om * d3; B[4 * N + k] = f4 - om * d4; B[5 * N + k] = f5 - om * d5; B[6 * N + k] = f6 - om * d6; B[7 * N + k] = f7 - om * d7; B[8 * N + k] = f8 - om * d8;
          ux[k] = u; uy[k] = v;
        }
        eq(B, y0, 1, U, 0); // water comes in evenly on the left
      }
      const t = A; A = B; B = t;
    } };
  return L;
}
export default function (st: Stage, get: Get): Sim {
  st.view(0.3, 8.6, 10.4, 0.3, -0.9, 0.9, 5, 26); st.floor(-0.8, 10); const g = st.root, lab = () => get<boolean>("labels"), F = solver();
  const wx = (x: number) => (x / (NX - 1) - 0.5) * W, wz = (y: number) => H / 2 - (y / (NY - 1)) * H;
  mesh(box(W + 0.36, 0.34, H + 0.36, 0.08), mat(0x262e66, { roughness: 0.7 }), g, 0, -0.6, 0);
  // The water: a sheet whose colour comes from a texture with one pixel per cell, and whose height can show the spin.
  const px = new Uint8Array(N * 4), tex = new T.DataTexture(px, NX, NY, T.RGBAFormat); tex.magFilter = tex.minFilter = T.LinearFilter; tex.colorSpace = T.SRGBColorSpace; tex.needsUpdate = true;
  const geo = new T.PlaneGeometry(W, H, NX / 2, NY / 2), sheet = mesh(geo, mat(0xffffff, { map: tex, roughness: 0.32, metalness: 0.02, side: T.DoubleSide }), g); sheet.rotation.x = -Math.PI / 2; sheet.castShadow = false;
  const pos = geo.attributes.position as T.BufferAttribute, uv = geo.attributes.uv as T.BufferAttribute, near = new Int32Array(pos.count), fade = new Float32Array(pos.count);
  for (let i = 0; i < pos.count; i++) { const x = uv.getX(i) * (NX - 1), y = uv.getY(i) * (NY - 1), r = Math.hypot(x - X0, y - Y0) / D; near[i] = Math.round(y) * NX + Math.round(x); fade[i] = Math.min(1, Math.max(0, (r - 0.75) / 0.6)) * Math.min(1, x / 8); }
  const obs = new T.Group(); g.add(obs); const om = metal(0xd9deea);
  function metal(c: number) { return mat(c, { metalness: 0.6, roughness: 0.28 }); }
  for (let i = 0; i < 3; i++) new Arrow(C.sky, 0.04, g).set(V(-W / 2 + 0.15, 0.3, (i - 1) * 1.4), V(0.6, 0, 0));
  const inL = new T.Object3D(), obL = new T.Object3D(), aL = new T.Object3D(), bL = new T.Object3D(); inL.position.set(-W / 2 + 0.6, 0.4, -1.4); g.add(inL, obL, aL, bL);
  st.label("Water flows in", inL, lab); st.label("Obstacle", obL, lab); st.label("Whirl turning anticlockwise", aL, lab); st.label("Whirl turning clockwise", bL, lab);
  const wv = new Float32Array(N), dye = new Float32Array(N), dye2 = new Float32Array(N); let n = 0, side = 0, cross: number[] = [], since = 0;
  function shape() {
    obs.clear(); const s = get<string>("shape"), c = (W / (NX - 1)), h = 1.3; F.solid.fill(0);
    for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { const dx = x - X0, dy = y - Y0; if (s === "round" ? dx * dx + dy * dy < (D / 2) ** 2 : s === "square" ? Math.abs(dx) < D / 2 && Math.abs(dy) < D / 2 : Math.abs(dx) < 1.1 && Math.abs(dy) < D / 2 + 0.5) F.solid[y * NX + x] = 1; }
    skin.length = 0; for (let k = NX; k < N - NX; k++) if (!F.solid[k] && (F.solid[k - 1] || F.solid[k + 1] || F.solid[k - NX] || F.solid[k + NX])) skin.push(k);
    const o = s === "round" ? mesh(new T.CylinderGeometry(D / 2 * c, D / 2 * c, h, 48), om, obs) : s === "square" ? mesh(box(D * c, h, D * c, 0.03), om, obs) : mesh(box(2.2 * c, h, (D + 1) * c, 0.02), om, obs);
    o.position.set(wx(X0), h / 2 - 0.43, wz(Y0)); obL.position.set(wx(X0), h, wz(Y0)); F.reset(); for (let k = 0; k < N; k++) dye[k] = F.solid[k] ? 0 : band((k / NX) | 0); n = 0; cross = []; since = 0; for (let i = 0; i < 600; i++) F.step(); paint();
  }
  const band = (y: number) => (y % 8 < 2 ? 0.4 : 0), skin: number[] = [];
  // Dye is carried along by the flow (traced back along the velocity), fed in as stripes at the left.
  function carry(k: number) { const ux = F.ux, uy = F.uy; for (let y = 0; y < NY; y++) for (let x = 1; x < NX; x++) { const i = y * NX + x; if (F.solid[i]) { dye2[i] = 0; continue; } let sx = x - ux[i] * k, sy = y - uy[i] * k; sx = Math.max(0, Math.min(NX - 1.001, sx)); sy = Math.max(0, Math.min(NY - 1.001, sy)); const ix = sx | 0, iy = sy | 0, fx = sx - ix, fy = sy - iy, j = iy * NX + ix; dye2[i] = (dye[j] * (1 - fx) + dye[j + 1] * fx) * (1 - fy) + (dye[j + NX] * (1 - fx) + dye[j + NX + 1] * fx) * fy; } for (let y = 0; y < NY; y++) dye2[y * NX] = band(y); for (const i of skin) dye2[i] = 1; dye.set(dye2); }
  const cA = new T.Color(0xff7a52), cB = new T.Color(0x6fd0ff), c0 = new T.Color(0x16205a), cg = new T.Color(0xffd27a), tmp = new T.Color(), sp = [new T.Color(0x14195a), new T.Color(0x1f6fb0), new T.Color(0x3fc7a0), new T.Color(0xf6e27a), new T.Color(0xff8a5c)];
  let best: [number, number, number, number] = [0, 0, 0, 0];
  function paint() {
    const ux = F.ux, uy = F.uy, s = get<string>("show"), lift = get<boolean>("hills"); best = [0, 0, 0, 0];
    for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) {
      const k = y * NX + x, xp = Math.min(NX - 1, x + 1), xm = Math.max(0, x - 1), yp = ((y + 1) % NY) * NX, ym = ((y + NY - 1) % NY) * NX; const w = F.solid[k] || F.solid[y * NX + xp] || F.solid[y * NX + xm] || F.solid[yp + x] || F.solid[ym + x] ? 0 : ((uy[y * NX + xp] - uy[y * NX + xm]) - (ux[yp + x] - ux[ym + x])) * 0.5 * (D / U); wv[k] = w;
      if (x > X0 + 2.5 * D && x < NX - 10) { if (w > best[0]) { best[0] = w; best[1] = k; } if (w < best[2]) { best[2] = w; best[3] = k; } }
      if (F.solid[k]) tmp.setRGB(0.05, 0.06, 0.15);
      else if (s === "spin") { const t = Math.tanh(w / 2.2); tmp.copy(c0).lerp(t > 0 ? cA : cB, Math.abs(t)); }
      else if (s === "speed") { const t = Math.min(0.999, Math.hypot(ux[k], uy[k]) / (1.7 * U)) * 4, i = t | 0; tmp.copy(sp[i]).lerp(sp[i + 1], t - i); }
      else { tmp.copy(c0).lerp(cg, Math.min(1, dye[k] * 1.25)); }
      tmp.convertLinearToSRGB(); px[k * 4] = tmp.r * 255; px[k * 4 + 1] = tmp.g * 255; px[k * 4 + 2] = tmp.b * 255; px[k * 4 + 3] = 255;
    }
    tex.needsUpdate = true;
    for (let i = 0; i < pos.count; i++) { const k = near[i], a = k % NX ? wv[k - 1] : 0, b = (k + 1) % NX ? wv[k + 1] : 0; pos.setZ(i, lift ? 0.32 * fade[i] * Math.tanh((2 * wv[k] + a + b + wv[(k + NX) % N] + wv[(k + N - NX) % N]) / 18) : 0); }; pos.needsUpdate = true; geo.computeVertexNormals();
    const at = (o: T.Object3D, k: number) => { o.position.set(wx(k % NX), 0.45, wz((k / NX) | 0)); };
    at(aL, best[1]); at(bL, best[3]); aL.visible = bL.visible = best[0] > 0.8;
  }
  F.tau = 3 * U * D / get("re") + 0.5; shape();
  // The wake's rhythm: count the times the sideways flow behind the obstacle changes direction.
  const probe = Y0 * NX + X0 + 3 * D;
  function regime(): [string, string] {
    const re = get("re"); if (cross.length < 4 || since > 5000) { const back = F.ux[Y0 * NX + X0 + Math.round(D * 0.8)] < 0; return [back ? "Two whirls sit still behind it" : "Smooth: the flow closes up behind it", "no rhythm yet"]; }
    const c = cross.slice(-9), d = c.slice(1).map((v, i) => v - c[i]), m = d.reduce((a, b) => a + b, 0) / d.length, sd = Math.sqrt(d.reduce((a, b) => a + (b - m) ** 2, 0) / d.length), st_ = D / (2 * m * U);
    return [sd / m > 0.12 ? "Whirls shed unevenly, the wake wanders" : re > 200 ? "Vortex street (a real 3D wake turns turbulent here)" : "A steady vortex street", fix(st_, 2)];
  }
  return {
    frame(dt) {
      if (!dt) return; for (let i = 0; i < STEPS; i++) { F.step(); n++; since++; const p = F.uy[probe], sg = p > 0.004 ? 1 : p < -0.004 ? -1 : 0; if (sg && sg !== side) { if (side) { cross.push(n); since = 0; if (cross.length > 20) cross.shift(); } side = sg; } }
      carry(STEPS); paint();
    },
    read() { const re = get("re"), [w, s] = regime(); return [["Reynolds number", fix(re, 0)], ["What the wake does", w], ["Strouhal number (measured)", s], ["Same as a 1 cm rod in water at", fix(re * 0.01, 2) + " cm/s"]]; },
    change(id) { if (id === "re") { F.tau = 3 * U * D / get("re") + 0.5; cross = []; since = 0; } else if (id === "shape" || id === "restart") shape(); else paint(); },
    press(id) { if (id === "restart") shape(); },
  };
}
