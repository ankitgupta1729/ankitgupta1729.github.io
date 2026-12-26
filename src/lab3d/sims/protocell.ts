import * as T from "three"; import { Stage, mat, V, TAU, fix } from "../stage"; import type { Get, Sim } from "../types";
// Fatty acids in water: below a critical concentration they stay single; above it the extra ones gather into a hollow,
// double-layered bubble, which takes in more molecules, grows to twice its area and splits into two.
const sm = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
export default function (st: Stage, get: Get): Sim {
  st.view(0.3, 1.1, 7.4, 0, 0, 0, 3, 18); const g = st.root; let seed = 3; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, rs = () => rnd() * 2 - 1;
  const R0 = 1.0, R1 = Math.SQRT2, D = 0.32, AREA = 0.0125, NO = Math.ceil((4 * Math.PI * R1 * R1) / AREA), NI = Math.ceil((4 * Math.PI * (R1 - D) ** 2) / AREA), NF = 170;
  const fibo = (n: number) => { const a = Array.from({ length: n }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / n, s = Math.sqrt(1 - y * y), t = i * 2.399963; return V(Math.cos(t) * s, y, Math.sin(t) * s); }); for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const outer = fibo(NO), inner = fibo(NI), N = NO + NI + NF, free = Array.from({ length: N }, () => ({ p: [rs(), rs(), rs()], w: [rs(), rs(), rs()], f: rnd() * TAU, d: rnd() }));
  const hg = new T.IcosahedronGeometry(0.048, 1), tg = new T.CylinderGeometry(0.016, 0.011, 0.13, 6, 1); tg.translate(0, -0.105, 0);
  const head = new T.InstancedMesh(hg, mat(0x6fb8ff, { roughness: 0.35 }), N), tail = new T.InstancedMesh(tg, mat(0xf0dc9a, { roughness: 0.55 }), N); g.add(head, tail);
  const NC = 46, cargo = new T.InstancedMesh(new T.IcosahedronGeometry(0.07, 1), mat(0xff6f52, { roughness: 0.4, emissive: 0xff6f52, emissiveIntensity: 0.15 }), NC); g.add(cargo); const inside = Array.from({ length: NC }, () => { const v = V(rs(), rs(), rs()); while (v.length() > 1) v.set(rs(), rs(), rs()); return v; });
  for (const o of [head, tail, cargo]) { o.castShadow = false; o.frustumCulled = false; }
  // Labels follow chosen molecules.
  const tag = (s: string, on: () => boolean) => { const o = new T.Object3D(); g.add(o); st.label(s, o, on); return o; }, L = () => get<boolean>("labels"), up = () => form > 0.6;
  const hL = tag("Water-loving head", () => L()), tL = tag("Oily tail", () => L()), dL = tag("Double layer", () => L() && up() && get<boolean>("cut")), wL = tag("Water inside", () => L() && up() && get<boolean>("cut")), cL = tag("Trapped molecules", () => L() && up() && get<boolean>("cut"));
  let form = 0, grow = 0, split = 0, apart = 0, gen = 0, t = 0;
  const M = new T.Matrix4(), Q = new T.Quaternion(), Qf = new T.Quaternion(), E = new T.Euler(), P = new T.Vector3(), F = new T.Vector3(), Nn = new T.Vector3(), W = new T.Vector3(), S1 = V(1, 1, 1), Z = V(1e-4, 1e-4, 1e-4), UP = V(0, 1, 0);
  const drift = (i: number, out: T.Vector3) => { const f = free[i]; return out.set(4.2 * Math.sin(f.p[0] * 2 + t * 0.07 * f.w[0] + f.f), 2.3 * Math.sin(f.p[1] * 2 + t * 0.09 * f.w[1] + f.f * 1.3), 1.8 * Math.sin(f.p[2] * 2 + t * 0.06 * f.w[2] - f.f)); };
  // Where a membrane slot sits: one bubble of radius R, or, while splitting, two daughters side by side.
  const cx = (sx: number) => (sx > 0 ? R0 * 1.04 * (1 - sm(apart)) : -R0 * 1.04 - apart * 4.5);
  const slot = (u: T.Vector3, layer: number, R: number, out: T.Vector3, nrm: T.Vector3) => {
    const r = layer ? R - D : R; out.copy(u).multiplyScalar(r); nrm.copy(u); const e = sm(split); if (e <= 0) return 1;
    const sx = u.x >= 0 ? 1 : -1, th = Math.acos(Math.min(1, Math.abs(u.x))), k = Math.hypot(u.y, u.z) || 1, th2 = Math.min(Math.PI, 2 * th), rd = layer ? R0 - D : R0;
    W.set(sx * Math.cos(th2), (Math.sin(th2) * u.y) / k, (Math.sin(th2) * u.z) / k); out.lerp(F.set(cx(sx) + W.x * rd, W.y * rd, W.z * rd), e); nrm.lerp(W, e).normalize(); return sx;
  };
  const put = (im: T.InstancedMesh, i: number, p: T.Vector3, q: T.Quaternion, show: boolean) => im.setMatrixAt(i, M.compose(p, q, show ? S1 : Z));
  return {
    frame(dt) {
      const sp = get("speed"), c = get("conc"), cut = get<boolean>("cut"); t += dt * sp;
      // Above the critical level the extra molecules gather into a bubble; below it the bubble falls apart.
      form = Math.min(1, Math.max(0, form + dt * sp * (c > 1 ? 0.35 : -0.5))); if (form <= 0) { grow = split = apart = 0; }
      if (form >= 1) { if (split <= 0) { grow += dt * sp * (c - 1) * 0.06; if (grow >= 1) { grow = 1; split = 0.0001; } } else if (split < 1) split = Math.min(1, split + dt * sp * 0.22); else { apart += dt * sp * 0.25; if (apart >= 1) { gen++; grow = split = apart = 0; } } }
      const R = R0 * Math.sqrt(1 + grow), no = Math.round((4 * Math.PI * R * R) / AREA), ni = Math.round((4 * Math.PI * (R - D) ** 2) / AREA), nf = Math.round(NF * Math.min(c, 1));
      const lipid = (i: number, u: T.Vector3 | null, layer: number, on: boolean) => {
        drift(i, F); const f = free[i]; Qf.setFromEuler(E.set(t * 0.4 * f.w[0] + f.f, t * 0.3 * f.w[1], f.f * 2));
        if (!u || form <= 0) { put(head, i, F, Qf, on); put(tail, i, F, Qf, on); return; }
        const sx = slot(u, layer, R, P, Nn); if (layer) Nn.negate(); const a = sm(form * 1.6 - f.d * 0.6); P.lerp(F, 1 - a); Q.setFromUnitVectors(UP, Nn).slerp(Qf, 1 - a);
        const hidden = cut && a > 0.5 && P.z > 0, gone = split > 0 && sx < 0 && apart > 0.75;
        put(head, i, P, Q, on && !hidden && !gone); put(tail, i, P, Q, on && !hidden && !gone);
      };
      let i = 0; for (let k = 0; k < NO; k++, i++) lipid(i, outer[k], 0, form > 0 && k < no); for (let k = 0; k < NI; k++, i++) lipid(i, inner[k], 1, form > 0 && k < ni);
      for (let k = 0; k < NF; k++, i++) lipid(i, null, 0, k < nf); head.instanceMatrix.needsUpdate = tail.instanceMatrix.needsUpdate = true;
      // Molecules trapped inside are shared out between the daughters.
      for (let k = 0; k < NC; k++) { const v = inside[k], e = sm(split), sx = v.x >= 0 ? 1 : -1; P.copy(v).multiplyScalar((R - D - 0.15) * 0.95); P.applyAxisAngle(UP, t * 0.05); if (e > 0) { F.set(cx(sx) + (v.x - sx * 0.5) * 0.9, v.y * 0.55, v.z * 0.55); P.lerp(F, e); } put(cargo, k, P, Q.identity(), form > 0.7 && !(split > 0 && sx < 0 && apart > 0.75)); } cargo.instanceMatrix.needsUpdate = true;
      drift(NO + NI + 1, hL.position); hL.position.y += 0.05; drift(NO + NI + 1, tL.position); tL.position.y -= 0.32; dL.position.set(-R + D / 2, 0.15, 0); wL.position.set(0.15, -0.35, 0); P.copy(inside[3]).multiplyScalar((R - D - 0.15) * 0.95); cL.position.copy(P);
    },
    read() {
      const c = get("conc"), R = R0 * Math.sqrt(1 + grow), state = c <= 1 ? (form > 0 ? "Too few molecules: the bubble falls apart" : "Below the critical level: the molecules stay single") : form < 1 ? "Molecules gather into a hollow bubble" : split <= 0 ? "Taking in more molecules and growing" : apart <= 0 ? "Pinching into two" : "Two bubbles drift apart";
      const n = form > 0 ? Math.round((4 * Math.PI * (R * R + (R - D) ** 2)) / AREA) : 0;
      return [["What happens", state], ["Concentration", fix(c, 1) + " × the critical level"], ["Molecules in the membrane", form > 0 ? n.toLocaleString("en") + " (drawn)" : "None"], ["Surface area", form > 0 ? fix(1 + grow, 2) + " × the starting area" : "None"], ["Splits so far", String(gen)]];
    },
  };
}
