import * as T from "three"; import { Stage, C, mat, mesh, V, TAU, empty } from "../stage"; import type { Get, Sim } from "../types";
// From simple molecules to bubbles with chains inside, in water at a deep-sea vent or in a pool that dries and refills.
// The molecules are drawn many millions of times larger than the scenery around them.
const STAGES: [string, string, string][] = [
  ["Simple molecules", "Water, carbon dioxide, hydrogen, ammonia, methane and hydrogen cyanide drift about.", "Evidence: rocks and crystals show early Earth had water and these kinds of gases and minerals."],
  ["Building blocks", "Amino acids, nucleotides (the letters of RNA) and fatty acids form from the simple molecules.", "Shown in labs: amino acids in 1952 (Miller and Urey), RNA letters in 2009, all under chosen conditions. Also found in meteorites."],
  ["Chains", "Building blocks join into short chains: RNA from nucleotides, small peptides from amino acids.", "Partly shown: short RNA chains form on clay and in drying pools. An RNA that copies itself well has not yet been made."],
  ["Membrane bubbles", "Fatty acids gather into hollow bubbles that trap chains inside: a first protocell.", "Shown: fatty acids make bubbles by themselves. That life began this way is a hypothesis, not a known fact."],
];
const sm = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
export default function (st: Stage, get: Get): Sim {
  st.view(0.4, 2.3, 8.2, 0.3, 1.5, 0, 3, 18); const g = st.root; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, rs = () => rnd() * 2 - 1;
  const scenery = new T.Group(); g.add(scenery); let level = 1, warm: T.InstancedMesh | null = null, water: T.Mesh | null = null, top: T.Mesh | null = null;
  const tags: T.Object3D[] = []; const tag = (s: string, on = () => get<boolean>("labels")) => { const o = new T.Object3D(); g.add(o); st.label(s, o, on); tags.push(o); return o; };
  const placeLbl = tag("Chimney", () => get<boolean>("labels") && get<string>("setting") === "vent"), poolLbl = tag("Pool that dries and refills", () => get<boolean>("labels") && get<string>("setting") === "pond");
  // The scenery for each setting.
  function build() {
    empty(scenery); warm = water = top = null; const vent = get<string>("setting") === "vent";
    st.scene.background = new T.Color(vent ? 0x061a2c : 0x2c4f86); st.scene.fog = vent ? new T.FogExp2(0x061a2c, 0.06) : null;
    if (vent) {
      const bed = new T.CircleGeometry(7, 64, 0, TAU); const p = bed.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 1.3) * Math.cos(p.getY(i) * 1.1) * 0.12); bed.computeVertexNormals(); const b = mesh(bed, mat(0x2b3440, { roughness: 1 }), scenery); b.rotation.x = -Math.PI / 2; b.castShadow = false;
      const chim = (x: number, z: number, h: number, r: number) => { const pts: T.Vector2[] = []; for (let i = 0; i <= 24; i++) { const y = (i / 24) * h; pts.push(new T.Vector2(r * (1 - 0.62 * (i / 24)) * (1 + 0.12 * Math.sin(i * 2.1 + x * 3)), y)); } const geo = new T.LatheGeometry(pts, 28), q = geo.attributes.position; for (let i = 0; i < q.count; i++) { const k = 1 + 0.07 * Math.sin(q.getY(i) * 9 + Math.atan2(q.getZ(i), q.getX(i)) * 5); q.setX(i, q.getX(i) * k); q.setZ(i, q.getZ(i) * k); } geo.computeVertexNormals(); return mesh(geo, mat(0xe6dcc6, { roughness: 0.9 }), scenery, x, 0, z); };
      chim(-2.9, -0.4, 3.6, 0.75); chim(-2.0, -1.4, 2.0, 0.45); chim(-3.6, -1.6, 1.5, 0.4); chim(2.9, -1.8, 1.3, 0.35); placeLbl.position.set(-2.9, 3.4, -0.4);
      // Warm water seeping out of the chimney and its pores.
      warm = new T.InstancedMesh(new T.SphereGeometry(0.035, 8, 6), new T.MeshBasicMaterial({ color: 0xffb86b, transparent: true, opacity: 0.7 }), 90); warm.userData.p = Array.from({ length: 90 }, () => [rnd(), rnd() * TAU, 0.2 + rnd() * 0.5]); scenery.add(warm);
    } else {
      const ground = mesh(new T.CircleGeometry(7, 64), mat(0x7a6247, { roughness: 1 }), scenery); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.01; ground.castShadow = false;
      const mud = mesh(new T.CircleGeometry(3.05, 64), mat(0x4e3d2c, { roughness: 1 }), scenery, 0.3, 0.01, 0); mud.rotation.x = -Math.PI / 2; mud.castShadow = false;
      const rock = new T.DodecahedronGeometry(1, 1), rp = rock.attributes.position; for (let i = 0; i < rp.count; i++) { const k = 1 + 0.18 * Math.sin(rp.getX(i) * 4 + rp.getY(i) * 3); rp.setXYZ(i, rp.getX(i) * k, rp.getY(i) * k * 0.7, rp.getZ(i) * k); } rock.computeVertexNormals();
      const rocks = new T.InstancedMesh(rock, mat(0x6b625a, { roughness: 0.95 }), 34), d = new T.Object3D(); for (let i = 0; i < 34; i++) { const a = (i / 34) * TAU + rs() * 0.05, r = 3.2 + rnd() * 0.3; d.position.set(0.3 + Math.cos(a) * r * 1.0, 0.05, Math.sin(a) * r * 0.75); d.scale.setScalar(0.18 + rnd() * 0.22); d.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); d.updateMatrix(); rocks.setMatrixAt(i, d.matrix); } rocks.castShadow = rocks.receiveShadow = true; scenery.add(rocks);
      for (const [x, z, h] of [[-4.5, -4, 2.6], [-1.6, -5.4, 3.4], [3.8, -4.6, 2.2]]) { const v = mesh(new T.ConeGeometry(h * 0.8, h, 48, 6), mat(0x6a5140, { roughness: 1 }), scenery, x, h / 2, z); v.castShadow = false; }
      water = mesh(new T.BoxGeometry(6.0, 1, 4.4), new T.MeshPhysicalMaterial({ color: 0x5fa7d6, transparent: true, opacity: 0.22, roughness: 0.1, depthWrite: false }), scenery, 0.3, 0.5, 0); water.castShadow = false;
      top = mesh(new T.PlaneGeometry(6.0, 4.4), new T.MeshPhysicalMaterial({ color: 0x9fd4f5, transparent: true, opacity: 0.35, roughness: 0.05, depthWrite: false, side: T.DoubleSide }), scenery, 0.3, 1, 0); top.rotation.x = -Math.PI / 2; top.castShadow = false;
      const sun = mesh(new T.SphereGeometry(0.4, 24, 16), new T.MeshBasicMaterial({ color: 0xffe9a0 }), scenery, 4.6, 5.6, -6); sun.castShadow = false; poolLbl.position.set(2.9, 0.4, 1.6);
    }
  }
  // Simple molecules: [colour, radius, x, y, z] for each atom.
  const H = 0xf4f5fb, O = 0xe5484d, Cc = 0x3a3f4f, N = 0x5b74ff;
  const KINDS: [number, number, number, number, number][][] = [
    [[O, 0.1, 0, 0, 0], [H, 0.06, 0.085, 0.065, 0], [H, 0.06, -0.085, 0.065, 0]],
    [[Cc, 0.09, 0, 0, 0], [O, 0.09, 0.16, 0, 0], [O, 0.09, -0.16, 0, 0]],
    [[H, 0.065, 0.05, 0, 0], [H, 0.065, -0.05, 0, 0]],
    [[N, 0.095, 0, 0, 0], [H, 0.06, 0.09, -0.04, 0], [H, 0.06, -0.045, -0.04, 0.08], [H, 0.06, -0.045, -0.04, -0.08]],
    [[Cc, 0.095, 0, 0, 0], [H, 0.06, 0.08, 0.08, 0.08], [H, 0.06, -0.08, -0.08, 0.08], [H, 0.06, -0.08, 0.08, -0.08], [H, 0.06, 0.08, -0.08, -0.08]],
    [[H, 0.06, -0.15, 0, 0], [Cc, 0.09, -0.04, 0, 0], [N, 0.09, 0.1, 0, 0]],
  ];
  const NM = 48, mols = Array.from({ length: NM }, (_, i) => ({ k: KINDS[i % KINDS.length], p: [rs(), rnd(), rs()], w: [rs(), rs(), rs()], f: rnd() * TAU })); const NA = mols.reduce((s, m) => s + m.k.length, 0);
  const atoms = new T.InstancedMesh(new T.SphereGeometry(1, 14, 10), mat(0xffffff, { roughness: 0.35 }), NA); g.add(atoms); { let j = 0; const c = new T.Color(); for (const m of mols) for (const a of m.k) atoms.setColorAt(j++, c.setHex(a[0])); }
  // Nucleotides (a gold backbone bead and a coloured base), amino acids and fatty acids.
  const CH = 6, L = 12, NN = CH * L, BASES = [0xff6f52, 0x4fc38a, 0xf2b84b, 0x7cc7ff];
  const bead = new T.InstancedMesh(new T.SphereGeometry(0.055, 12, 8), mat(0xe8c46a, { roughness: 0.35 }), NN), base = new T.InstancedMesh(new T.BoxGeometry(0.06, 0.15, 0.03), mat(0xffffff, { roughness: 0.5 }), NN), link = new T.InstancedMesh(new T.CylinderGeometry(0.018, 0.018, 1, 6), mat(0xe8c46a), CH * (L - 1)); g.add(bead, base, link);
  const nuc = Array.from({ length: NN }, (_, i) => { base.setColorAt(i, new T.Color(BASES[Math.floor(rnd() * 4)])); return { p: [rs(), rnd(), rs()], w: [rs(), rs(), rs()], f: rnd() * TAU, at: V() }; });
  const PC = 8, PL = 5, NAA = PC * PL, amino = new T.InstancedMesh(new T.IcosahedronGeometry(0.06, 1), mat(0xb08cff, { roughness: 0.4 }), NAA); g.add(amino); const aa = Array.from({ length: NAA }, () => ({ p: [rs(), rnd(), rs()], w: [rs(), rs(), rs()], f: rnd() * TAU }));
  const NB = 3, bub = [[-0.6, 1.3, 0.2], [0.8, 2.0, -0.4], [1.8, 1.0, 0.5]], R0 = 0.5, fib = (n: number, r: number) => Array.from({ length: n }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / n, s = Math.sqrt(1 - y * y), a = i * 2.39996; return V(Math.cos(a) * s * r, y * r, Math.sin(a) * s * r); });
  const lip: { b: number; at: T.Vector3; n: T.Vector3; p: number[]; w: number[]; f: number }[] = []; for (let b = 0; b < NB; b++) for (const [n, r, s] of [[380, R0, 1], [150, R0 - 0.2, -1]] as [number, number, number][]) for (const at of fib(n, r)) lip.push({ b, at, n: at.clone().normalize().multiplyScalar(s), p: [rs(), rnd(), rs()], w: [rs(), rs(), rs()], f: rnd() * TAU });
  for (let i = lip.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [lip[i], lip[j]] = [lip[j], lip[i]]; }
  const NL = lip.length, head = new T.InstancedMesh(new T.IcosahedronGeometry(0.032, 0), mat(0x7cc7ff, { roughness: 0.4 }), NL), tailG = new T.CylinderGeometry(0.011, 0.011, 0.08, 5, 1, true); tailG.translate(0, -0.055, 0); const tail = new T.InstancedMesh(tailG, mat(0xf3e6b0, { roughness: 0.6 }), NL); g.add(head, tail);
  const shell = Array.from({ length: NB }, (_, b) => { const o = mesh(new T.SphereGeometry(R0 + 0.03, 40, 28), new T.MeshPhysicalMaterial({ color: 0xa9d8ff, transparent: true, opacity: 0.1, roughness: 0.1, depthWrite: false }), g); o.position.fromArray(bub[b]); o.castShadow = false; return o; });
  for (const o of [atoms, bead, base, link, amino, head, tail]) { o.castShadow = true; o.frustumCulled = false; }
  const sr = (a: number, b: number) => () => get<boolean>("labels") && get<number>("stage") >= a && get<number>("stage") < b; const aaL = tag("Amino acids", sr(0.4, 2.6)), nuL = tag("Nucleotides (RNA letters)", sr(0.4, 1.3)), faL = tag("Fatty acids", sr(0.4, 1.8)), smL = tag("Simple molecules", sr(0, 1.6)), chL = tag("RNA chain", sr(1.3, 2.4)), buL = tag("Bubble with chains inside", sr(2.4, 9));
  // Where a drifting thing is at time t, inside the water.
  const box = { x: 2.6, y0: 0.35, y1: 3.0, z: 1.4, cx: 0.3 }; const drift = (p: number[], w: number[], f: number, t: number, out: T.Vector3) => { const sp = 0.25; out.set(box.cx + box.x * Math.sin(p[0] * 2 + t * sp * w[0] * 0.3 + f) * 0.95, box.y0 + (box.y1 - box.y0) * (0.5 + 0.5 * Math.sin(p[1] * 6 + t * sp * w[1] * 0.4 + f * 2)), box.z * Math.sin(p[2] * 2 + t * sp * w[2] * 0.3 - f)); return out; };
  const M = new T.Matrix4(), Q = new T.Quaternion(), Q2 = new T.Quaternion(), E = new T.Euler(), S = new T.Vector3(), P = new T.Vector3(), P2 = new T.Vector3(), A = new T.Vector3(), D = new T.Vector3(), UP = V(0, 1, 0), Z = new T.Vector3(1e-4, 1e-4, 1e-4);
  const put = (im: T.InstancedMesh, i: number, p: T.Vector3, q: T.Quaternion, s: number | T.Vector3) => { im.setMatrixAt(i, M.compose(p, q, typeof s === "number" ? (s < 1e-4 ? Z : S.setScalar(s)) : s)); };
  let t = 0; build();
  return {
    frame(dt) {
      t += dt * get("speed"); const s = get("stage"), a1 = sm(s), a2 = sm(s - 1), a3 = sm(s - 2), vent = get<string>("setting") === "vent";
      // A pool dries in the sun and refills with rain, so what is dissolved in it gets crowded.
      if (!vent) { level = 0.55 + 0.45 * (0.5 + 0.5 * Math.cos(t * 0.35)); const h = 3.1 * level; water!.scale.y = h; water!.position.y = h / 2; top!.position.y = h; box.y1 = Math.max(0.75, h - 0.15); box.y0 = 0.22; box.cx = 0.3; box.x = 2.5; } else { level = 1; box.y0 = 0.35; box.y1 = 3.0; box.cx = 0.75; box.x = 2.0; }
      if (warm) { const p = warm.userData.p as number[][]; for (let i = 0; i < p.length; i++) { const u = (p[i][0] + t * 0.12) % 1; P.set(-2.9 + Math.cos(p[i][1]) * p[i][2] * (0.4 + u), 3.4 * u + 0.3 + (i % 3 === 0 ? -1.5 * (1 - u) : 0), -0.4 + Math.sin(p[i][1]) * p[i][2] * (0.4 + u)); put(warm, i, P, Q.identity(), 1.2 - u); } warm.instanceMatrix.needsUpdate = true; }
      // Simple molecules: fewer remain as they are used up.
      let j = 0; mols.forEach((m, i) => { const vis = i / NM < 1 - 0.55 * a1 - 0.2 * a2 ? 1 : 0; drift(m.p, m.w, m.f, t, P); Q.setFromEuler(E.set(t * m.w[0], t * m.w[1] + m.f, t * m.w[2])); for (const at of m.k) { A.set(at[2], at[3], at[4]).multiplyScalar(1.1).applyQuaternion(Q).add(P); put(atoms, j++, A, Q, at[1] * 1.1 * vis); } if (i === 3) smL.position.copy(P); }); atoms.instanceMatrix.needsUpdate = true;
      // Nucleotides: free letters, then chains, then chains held inside bubbles.
      const cen = (c: number, out: T.Vector3) => { drift([c * 0.37, c * 0.21 + 0.1, c * 0.53], [0.6, 0.5, 0.4], c * 1.7, t * 0.6, out); out.lerp(P2.fromArray(bub[c % NB]), a3); return out; };
      for (let c = 0; c < CH; c++) { cen(c, D); const tw = c * 1.3 + t * 0.2; for (let k = 0; k < L; k++) { const i = c * L + k, n = nuc[i], u = (k - (L - 1) / 2) * (0.12 - 0.05 * a3); drift(n.p, n.w, n.f, t, P); const ch = A.set(u * Math.cos(tw), 0.06 * Math.sin(k * 0.8 + t), u * Math.sin(tw)).add(D); if (a3 > 0) { const r = 0.16, an = (k / L) * TAU + c; ch.lerp(P2.set(D.x + Math.cos(an + t * 0.3) * r, D.y + (k / L - 0.5) * 0.25, D.z + Math.sin(an + t * 0.3) * r), a3); } P.lerp(ch, a2); n.at.copy(P); put(bead, i, P, Q.identity(), a1); const nrm = P2.set(Math.cos(tw + Math.PI / 2), 0.4 * Math.sin(k + t), Math.sin(tw + Math.PI / 2)).normalize(); Q.setFromEuler(E.set(t * n.w[0] + n.f, t * n.w[1], 0)); Q2.setFromUnitVectors(UP, nrm); Q.slerp(Q2, a2); A.set(0, 0.09, 0).applyQuaternion(Q).add(P); put(base, i, A, Q, a1); } }
      for (let c = 0; c < CH; c++) for (let k = 0; k < L - 1; k++) { const p = nuc[c * L + k].at, q = nuc[c * L + k + 1].at; D.subVectors(q, p); const l = D.length(); Q.setFromUnitVectors(UP, D.normalize()); P.addVectors(p, q).multiplyScalar(0.5); put(link, c * (L - 1) + k, P, Q, a2 > 0.02 ? S.set(1, l, 1) : 0); }
      chL.position.copy(nuc[2 * L + 6].at); nuL.position.copy(nuc[50].at);
      bead.instanceMatrix.needsUpdate = base.instanceMatrix.needsUpdate = link.instanceMatrix.needsUpdate = true;
      // Amino acids join into short peptides.
      for (let c = 0; c < PC; c++) { drift([c * 0.29 + 0.5, c * 0.17, c * 0.41 + 0.2], [0.5, 0.6, 0.5], c * 2.3, t * 0.6, D); for (let k = 0; k < PL; k++) { const i = c * PL + k, m = aa[i]; drift(m.p, m.w, m.f, t, P); P.lerp(A.set(D.x + (k - 2) * 0.1, D.y + 0.04 * Math.sin(k * 2 + t), D.z + (k % 2) * 0.05), a2); put(amino, i, P, Q.identity(), a1); if (i === 12) aaL.position.copy(P); } } amino.instanceMatrix.needsUpdate = true;
      // Fatty acids: a few free at first, then they gather into double-layered bubbles.
      const shown = NL * (0.06 * a1 + 0.94 * a3); for (let i = 0; i < NL; i++) { const f = lip[i]; drift(f.p, f.w, f.f, t, P); Q.setFromEuler(E.set(t * f.w[0] + f.f, t * f.w[1], f.f)); const c = P2.fromArray(bub[f.b]); A.copy(f.at).applyAxisAngle(UP, t * 0.1).add(c); P.lerp(A, a3); Q2.setFromUnitVectors(UP, D.copy(f.n).applyAxisAngle(UP, t * 0.1)); Q.slerp(Q2, a3); const v = i < shown ? 1 : 0; put(head, i, P, Q, v); put(tail, i, P, Q, v); if (i === 5) faL.position.copy(P); } head.instanceMatrix.needsUpdate = tail.instanceMatrix.needsUpdate = true;
      shell.forEach((o, b) => { o.scale.setScalar(Math.max(1e-3, a3)); o.visible = a3 > 0.01; if (b === 1) buL.position.set(o.position.x, o.position.y + R0 + 0.1, o.position.z); });
    },
    read() { const s = get("stage"), k = Math.min(3, Math.round(s)), vent = get<string>("setting") === "vent"; return [["Stage", STAGES[k][0]], ["What happens", STAGES[k][1]], ["Evidence or hypothesis?", STAGES[k][2]], ["Setting", vent ? "Deep-sea vent: warm alkaline water, minerals, natural energy from the rock" : level < 0.72 ? "Pool drying out: molecules crowd together and join" : "Pool refilled: rain and runoff bring new molecules"], ["When", "Some time between about 4.4 and 3.5 billion years ago"]]; },
    change(id) { if (id === "setting") build(); },
    dispose() { st.scene.fog = null; },
  };
}
