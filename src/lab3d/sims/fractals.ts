import * as T from "three"; import { Stage, C, mat, mesh, empty, fix, V } from "../stage"; import type { Get, Sim } from "../types";
// Fractals built level by level with their true rules: the Menger sponge (keep 20 of 27 small cubes), the Sierpinski
// tetrahedron (keep 4 half-size copies), a tree whose branches split in three, and the Koch snowflake, stacked in tiers.
const UP = V(0, 1, 0);
export default function (st: Stage, get: Get): Sim {
  const g = st.root; st.floor(0, 9); st.view(4.6, 4.2, 6.6, 0, 1.8, 0, 3, 20); const hold = new T.Group(); g.add(hold); let grow = 1, n = 0, kind = "menger", spinA = 0.5;
  const M = new T.Matrix4(), Q = new T.Quaternion(), P = V(), S = V(), col = new T.Color(), A = new T.Color(), B = new T.Color();
  let anim: (k: number) => void = () => {};
  const lab = (t: string, x: number, y: number, z: number) => { const o = new T.Object3D(); o.position.set(x, y, z); hold.add(o); st.label(t, o, () => get<boolean>("labels")); };
  const build = () => {
    empty(hold); st.clearLabels(); kind = get<string>("kind"); if (kind === "koch") st.view(3.2, 5.6, 5.4, 0, 0.7, 0, 3, 20); else st.view(4.6, 4.2, 6.6, 0, 1.8, 0, 3, 20); n = Math.min(get("level"), kind === "menger" ? 3 : 6); grow = 0;
    if (kind === "menger") {
      const cs: [T.Vector3, T.Vector3, number][] = []; const rec = (c: T.Vector3, par: T.Vector3, s: number, k: number) => { if (!k) { cs.push([c, par, s]); return; } for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let l = -1; l <= 1; l++) { if ((i === 0 ? 1 : 0) + (j === 0 ? 1 : 0) + (l === 0 ? 1 : 0) >= 2) continue; rec(V(c.x + (i * s) / 3, c.y + (j * s) / 3, c.z + (l * s) / 3), k === 1 ? c : par, s / 3, k - 1); } };
      rec(V(0, 1.75, 0), V(0, 1.75, 0), 3, n); const im = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), mat(0xffffff, { roughness: 0.6, metalness: 0.0, envMapIntensity: 0.5 }), cs.length); im.castShadow = im.receiveShadow = true; hold.add(im);
      A.set(0x3346c8); B.set(0x56a8f0); cs.forEach(([c], i) => im.setColorAt(i, col.lerpColors(A, B, (c.y - 0.25) / 3).lerp(new T.Color(C.violet), Math.max(0, (c.x + c.z) / 6 + 0.1) * 0.5)));
      anim = (k) => { cs.forEach(([c, par, s], i) => { P.lerpVectors(par, c, k); S.setScalar(s * (0.55 + 0.45 * k) * 0.999); M.compose(P, Q, S); im.setMatrixAt(i, M); }); im.instanceMatrix.needsUpdate = true; };
      lab(n ? "Each cube is cut into 27; the middle and the 6 face centres are removed" : "A solid cube to start", 0, 3.4, 0);
    } else if (kind === "sierpinski") {
      const r3 = Math.sqrt(3), vs = [V(0, 0, 1 / r3), V(-0.5, 0, -0.5 / r3), V(0.5, 0, -0.5 / r3), V(0, Math.sqrt(2 / 3), 0)], gg = new T.BufferGeometry().setFromPoints([0, 2, 1, 0, 1, 3, 1, 2, 3, 2, 0, 3].map((i) => vs[i])); gg.computeVertexNormals();
      const ts: [T.Vector3, T.Vector3, number][] = []; const rec = (o: T.Vector3, par: T.Vector3, e: number, k: number) => { if (!k) { ts.push([o, par, e]); return; } for (const v of vs) rec(o.clone().addScaledVector(v, e / 2), k === 1 ? o : par, e / 2, k - 1); };
      rec(V(0, 0.05, 0), V(0, 0.05, 0), 3.5, n); const im = new T.InstancedMesh(gg, mat(0xffffff, { roughness: 0.35, metalness: 0.15, flatShading: true }), ts.length); im.castShadow = im.receiveShadow = true; hold.add(im);
      A.set(C.coral); B.set(C.gold); ts.forEach(([o], i) => im.setColorAt(i, col.lerpColors(A, B, o.y / 2.86)));
      anim = (k) => { ts.forEach(([o, par, e], i) => { P.lerpVectors(par, o, k); S.setScalar(e * (0.6 + 0.4 * k)); M.compose(P, Q, S); im.setMatrixAt(i, M); }); im.instanceMatrix.needsUpdate = true; };
      lab(n ? "4 copies, each half as tall: the middle is left empty" : "A tetrahedron to start", 0, 3.1, 0);
    } else if (kind === "tree") {
      const r = get("ratio"), br: [T.Vector3, T.Vector3, number, number, number][] = [], tips: T.Vector3[] = [], spread = 0.62;
      const rec = (p: T.Vector3, d: T.Vector3, l: number, w: number, k: number, tw: number) => { br.push([p, d, l, w, n - k]); const e = p.clone().addScaledVector(d, l); if (!k) { tips.push(e); return; } const side = V().crossVectors(d, Math.abs(d.y) < 0.9 ? UP : V(1, 0, 0)).normalize(); for (let c = 0; c < 3; c++) { const ax = side.clone().applyAxisAngle(d, tw + (c * Math.PI * 2) / 3), nd = d.clone().applyAxisAngle(ax, spread).normalize(); rec(e, nd, l * r, w * 0.68, k - 1, tw + 2.4); } };
      rec(V(0, 0, 0), V(0, 1, 0), 1.5, 0.12, n, 0.3); const cyl = new T.CylinderGeometry(0.7, 1, 1, 10).translate(0, 0.5, 0), im = new T.InstancedMesh(cyl, mat(0xffffff, { roughness: 0.75 }), br.length); im.castShadow = true; hold.add(im);
      A.set(0x7a4a2a); B.set(0xa0c060); br.forEach(([, , , , dep], i) => im.setColorAt(i, col.lerpColors(A, B, n ? (dep / n) ** 1.6 : 0)));
      const lv = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), mat(C.green, { roughness: 0.6, flatShading: true }), Math.max(1, tips.length)); lv.castShadow = true; hold.add(lv); lv.visible = n > 0;
      anim = (k) => { br.forEach(([p, d, l, w, dep], i) => { const s = Math.max(0.0001, Math.min(1, k * (n + 1) - dep)); Q.setFromUnitVectors(UP, d); S.set(w, l * s, w); M.compose(p, Q, S); im.setMatrixAt(i, M); }); Q.identity(); tips.forEach((t, i) => { S.setScalar(Math.max(0.0001, Math.min(1, k * (n + 1) - n) * 0.45 * 1.5 * Math.pow(r, n))); M.compose(t, Q, S); lv.setMatrixAt(i, M); }); im.instanceMatrix.needsUpdate = true; lv.instanceMatrix.needsUpdate = true; };
      lab("Each branch splits into 3 shorter ones", 0, 1.0, 0);
    } else {
      const R0 = 2.1, flake = (k: number) => { let p: T.Vector2[] = [0, 1, 2].map((i) => new T.Vector2(R0 * Math.sin((i * 2 * Math.PI) / 3), R0 * Math.cos((i * 2 * Math.PI) / 3))); for (let s = 0; s < k; s++) { const q: T.Vector2[] = []; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], d = b.clone().sub(a).multiplyScalar(1 / 3), p1 = a.clone().add(d), p3 = a.clone().addScaledVector(d, 2), p2 = p1.clone().add(d.clone().rotateAround(new T.Vector2(), Math.PI / 3)); q.push(a, p1, p2, p3); } p = q; } return p; };
      const tiers: T.Mesh[] = []; A.set(C.violet); B.set(C.sky);
      for (let k = n; k >= 0; k--) { const pts = flake(k), sh = new T.Shape(pts.map((v) => new T.Vector2(v.x, -v.y))), ge = new T.ExtrudeGeometry(sh, { depth: 0.26, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.015, bevelSegments: 1, curveSegments: 1 }).rotateX(-Math.PI / 2); const m = mesh(ge, mat(col.lerpColors(A, B, n ? k / n : 0).getHex(), { roughness: 0.35, metalness: 0.15 }), hold); m.userData.y = 0.02 + k * 0.3; tiers.push(m); }
      anim = (k) => tiers.forEach((m, i) => { m.position.y = m.userData.y * (i === 0 ? 0.4 + 0.6 * k : 1); m.scale.y = i === 0 ? 0.2 + 0.8 * k : 1; });
      lab(n ? `Level ${n} on top, the plain triangle (level 0) at the bottom` : "Level 0: a triangle", 0, 0.45 + n * 0.3, 0);
    }
    anim(0);
  };
  build();
  return {
    frame(dt) { if (grow < 1) { grow = Math.min(1, grow + dt * 1.3); anim(1 - (1 - grow) ** 3); } if (get<boolean>("spin")) spinA += dt * 0.25; hold.rotation.y = spinA; },
    read() {
      const p = (x: number) => fix(x * 100, x < 0.1 ? 2 : 1) + "%", big = (x: number) => Math.round(x).toLocaleString("en-GB");
      if (kind === "menger") return [["Small cubes", `20^${n} = ${big(20 ** n)}`], ["Volume left", `(20/27)^${n} = ${p((20 / 27) ** n)}`], ["Surface area", `${fix(2 * (20 / 9) ** n + 4 * (8 / 9) ** n, 2)} × one face of the cube (grows without limit)`], ["Fractal dimension", "log 20 / log 3 ≈ 2.727" + (get("level") > 3 ? " (shown up to level 3)" : "")]];
      if (kind === "sierpinski") return [["Small tetrahedra", `4^${n} = ${big(4 ** n)}`], ["Volume left", `(1/2)^${n} = ${p(0.5 ** n)}`], ["Surface area", "the same at every level as the first tetrahedron"], ["Fractal dimension", "log 4 / log 2 = 2"]];
      if (kind === "tree") { const r = get("ratio"); let L = 0; for (let k = 0; k <= n; k++) L += (3 * r) ** k; return [["Branches", `${big((3 ** (n + 1) - 1) / 2)}, with ${big(3 ** n)} tips`], ["Total length", `${fix(L, 2)} × the trunk` + (3 * r < 1 ? " (stays finite)" : " (grows without limit)")], ["Dimension of the tips", `log 3 / log(1/${fix(r, 2)}) ≈ ${fix(Math.log(3) / Math.log(1 / r), 3)}`]]; }
      return [["Edges", `3 × 4^${n} = ${big(3 * 4 ** n)}`], ["Perimeter", `(4/3)^${n} = ${fix((4 / 3) ** n, 3)} × the triangle's`], ["Area", `${fix(1.6 - 0.6 * (4 / 9) ** n, 4)} × the triangle's (never more than 1.6)`], ["Fractal dimension", "log 4 / log 3 ≈ 1.262"]];
    },
    change(id) { if (id === "kind" || id === "level" || (id === "ratio" && kind === "tree")) build(); },
  };
}
