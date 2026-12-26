import * as T from "three"; import { Stage, mat, mesh, V, TAU } from "../stage"; import type { Get, Sim } from "../types";
// A host cell takes in a bacterium that becomes a mitochondrion, and later (on the way to plants) a cyanobacterium that becomes a chloroplast.
const STEPS: [string, string][] = [
  ["A host cell meets a bacterium", "The host was an archaeon, a relative of today's Asgard archaea, which have long thin arms. The bacterium could use oxygen to release energy from food."],
  ["The host takes the bacterium in", "Instead of being digested, the bacterium survives inside. Exactly how it got in is still debated."],
  ["The partner becomes a mitochondrion", "It hands most of its genes to the host's nucleus, makes energy (ATP) for its host and divides on its own."],
  ["A second partner: a cyanobacterium", "A cell that already has mitochondria takes in a bacterium that can make food from sunlight."],
  ["The partner becomes a chloroplast", "It makes sugar from sunlight for its host. This cell is the ancestor of algae and plants."],
];
const CLUES = ["Mitochondria and chloroplasts have their own small ring of DNA, like bacteria.", "They are wrapped in two membranes: their own and one from the host.", "They divide by splitting in two, as bacteria do, and the cell cannot make new ones from scratch.", "Their ribosomes and DNA are closest to alphaproteobacteria (mitochondria) and cyanobacteria (chloroplasts).", "Lynn Margulis argued for this in 1967. It was doubted then, and is now accepted."];
const sm = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
export default function (st: Stage, get: Get): Sim {
  st.view(0.9, 2.2, 9.2, 0.5, 0, 0, 3.5, 18); const g = st.root; st.renderer.localClippingEnabled = true; const clip = [new T.Plane(V(0, 0, -1), 0)], none: T.Plane[] = [];
  let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, rs = () => rnd() * 2 - 1, R = 2.1;
  // The host: a soft, see-through cell whose membrane can fold inward.
  const hostG = new T.SphereGeometry(R, 96, 64), base = Float32Array.from(hostG.attributes.position.array as Float32Array), hostM = new T.MeshPhysicalMaterial({ color: 0x9aa8ff, transparent: true, opacity: 0.32, roughness: 0.25, side: T.DoubleSide, depthWrite: false, clearcoat: 0.6 });
  const host = mesh(hostG, hostM, g); host.castShadow = false; host.renderOrder = 2;
  const cytoM = mat(0x5560c8, { transparent: true, opacity: 0.12, depthWrite: false, side: T.BackSide }); const cyto = mesh(new T.SphereGeometry(R * 0.985, 48, 32), cytoM, g); cyto.castShadow = false;
  const dots = new T.InstancedMesh(new T.IcosahedronGeometry(0.018, 0), mat(0x8f99de, { roughness: 0.7 }), 260), Mx = new T.Matrix4(); for (let i = 0; i < 260; i++) { const v = V(rs(), rs(), rs()); while (v.length() > 0.92) v.set(rs(), rs(), rs()); v.multiplyScalar(R); dots.setMatrixAt(i, Mx.makeTranslation(v.x, v.y, v.z)); } g.add(dots);
  // Long thin arms, like those of the Asgard archaea grown in the lab. They shrink away later.
  const arms: T.Mesh[] = [], armTip = new T.Vector3(); for (let i = 0; i < 7; i++) { const d = V(rs(), rs() * 0.6, rs() - 0.3).normalize(), p: T.Vector3[] = []; for (let k = 0; k <= 6; k++) p.push(d.clone().multiplyScalar(R + k * 0.22).add(V(Math.sin(k + i) * 0.06 * k, Math.cos(k * 1.3 + i) * 0.05 * k, 0))); if (i === 0) armTip.copy(p[6]); const a = mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p), 24, 0.045, 6), hostM, g); a.castShadow = false; arms.push(a); }
  const nucM = new T.MeshPhysicalMaterial({ color: 0x8a5bd6, transparent: true, opacity: 0.55, roughness: 0.3 }), nuc = mesh(new T.SphereGeometry(0.72, 40, 28), nucM, g, -0.55, -0.2, -0.3); nuc.castShadow = false; const nucleolus = mesh(new T.SphereGeometry(0.25, 20, 14), mat(0x5a2f9c), nuc, 0.15, 0.1, 0);
  // A bacterium, then a mitochondrion: a capsule with folded inner membranes.
  const mito = () => { const o = new T.Group(), skin = new T.MeshPhysicalMaterial({ color: 0xff8a5c, transparent: true, opacity: 0.55, roughness: 0.3, depthWrite: false }), fold = mat(0xd9532c, { transparent: true, opacity: 0, roughness: 0.5 }); const c = mesh(new T.CapsuleGeometry(0.2, 0.5, 8, 18), skin, o); c.rotation.z = Math.PI / 2; c.castShadow = false; for (let k = -2; k <= 2; k++) { const f = mesh(new T.CapsuleGeometry(0.02, 0.14 + 0.08 * (2 - Math.abs(k)) * 0.5, 4, 8), fold, o, k * 0.14, (k % 2 ? 0.05 : -0.05), 0); f.castShadow = false; } o.userData = { skin, fold }; g.add(o); return o; };
  const cyano = () => { const o = new T.Group(), skin = new T.MeshPhysicalMaterial({ color: 0x3fae6a, transparent: true, opacity: 0.6, roughness: 0.3, depthWrite: false }), inner = mat(0x1f6e3c, { roughness: 0.5 }); const c = mesh(new T.SphereGeometry(0.34, 32, 22), skin, o); c.scale.set(1.25, 0.85, 0.85); c.castShadow = false; for (let k = 0; k < 5; k++) { const s = mesh(new T.CylinderGeometry(0.075, 0.075, 0.018, 18), inner, o, (k - 2) * 0.1, ((k * 7) % 3 - 1) * 0.05, 0); for (let j = 1; j < 4; j++) mesh(new T.CylinderGeometry(0.075, 0.075, 0.018, 18), inner, s, 0, j * 0.03, 0); s.rotation.x = 0.3; } o.userData = { skin }; g.add(o); return o; };
  const vesM = new T.MeshPhysicalMaterial({ color: 0xb9c3ff, transparent: true, opacity: 0.22, roughness: 0.2, depthWrite: false }), vesicle = (r: number, l: number) => { const v = mesh(new T.CapsuleGeometry(r, l, 8, 18), vesM, g); v.rotation.z = Math.PI / 2; v.castShadow = false; return v; };
  const mitos = [mito(), mito(), mito(), mito()], cps = [cyano(), cyano(), cyano()], v1 = vesicle(0.27, 0.5), v2 = vesicle(0.36, 0.34);
  const homes = [V(0.9, 0.4, 0.4), V(0.3, -0.9, 0.7), V(-0.4, 0.9, 0.6), V(1.1, -0.5, -0.6)], cHomes = [V(0.5, 0.1, 0.9), V(-1.1, -0.9, 0.5), V(0.4, 1.2, -0.5)];
  // A wiggling tail for the free bacterium.
  let flag: T.Mesh | null = null; const flagM = mat(0xffb08a);
  const genes = new T.InstancedMesh(new T.IcosahedronGeometry(0.04, 1), mat(0xf2b84b, { emissive: 0xf2b84b, emissiveIntensity: 0.5 }), 14); g.add(genes);
  const tag = (s: string, on: () => boolean) => { const o = new T.Object3D(); g.add(o); st.label(s, o, on); return o; }, L = () => get<boolean>("labels");
  const lHost = tag("Host cell (an archaeon)", () => L()), lBac = tag("Bacterium", () => L() && S() < 2.3), lMito = tag("Mitochondrion", () => L() && S() >= 2.3), lNuc = tag("Nucleus", () => L() && S() > 2.3), lCy = tag("Cyanobacterium", () => L() && S() > 3 && S() < 4.3), lCp = tag("Chloroplast", () => L() && S() >= 4.3), lArm = tag("Thin arms", () => L() && S() < 1.2), lGene = tag("Genes move to the nucleus", () => L() && S() > 2.25 && S() < 3);
  const plant = () => get<string>("path") === "plant", S = () => (plant() ? get("stage") : Math.min(3, get("stage")));
  const d1 = V(1, 0.35, 0.55).normalize(), d2 = V(-0.3, 0.75, 0.6).normalize(), P = new T.Vector3(), Q = new T.Vector3(), Z = new T.Matrix4().makeScale(0, 0, 0);
  // Folds the membrane inward around a partner that is sinking in, as a cup.
  const fold = (cups: [T.Vector3, number, number][]) => { const p = hostG.attributes.position; for (let i = 0; i < p.count; i++) { P.set(base[i * 3], base[i * 3 + 1], base[i * 3 + 2]); const n = Q.copy(P).normalize(); let r = R + 0.03 * Math.sin(n.x * 5 + t) * Math.cos(n.y * 4 - t * 0.7); for (const [d, depth, w] of cups) if (depth > 0) { const a = Math.acos(Math.min(1, n.dot(d))); r -= depth * Math.exp(-((a / w) ** 4)); } p.setXYZ(i, n.x * r, n.y * r, n.z * r); } p.needsUpdate = true; hostG.computeVertexNormals(); };
  let t = 0; const q0 = new T.Quaternion().setFromUnitVectors(V(1, 0, 0), d1.clone().negate()), qa = new T.Quaternion();
  // One partner's journey: from outside, into a cup, into its own bubble, then to its place.
  const journey = (s: number, d: T.Vector3, size: number, out: T.Vector3) => { const a = sm(s), b = sm(s - 1); const dist = 3.7 - (3.7 - (R + size)) * a - (R + size - (R - 0.95)) * b; out.copy(d).multiplyScalar(dist); out.y += 0.25 * Math.sin(t * 0.8) * (1 - a); return { depth: b < 0.92 ? (R + size - dist + size) * (b > 0 ? 1 : 0) : 0, inside: b >= 0.92 }; };
  return {
    frame(dt) {
      t += dt * get("speed"); const s = S(), cut = get<boolean>("cut"); for (const m of [hostM, cytoM, nucM]) m.clippingPlanes = cut ? clip : none; for (const o of [...mitos, ...cps]) o.traverse((c) => { const m = (c as T.Mesh).material as T.Material; if (m) m.clippingPlanes = none; });
      hostM.opacity = cut ? 0.5 : 0.3; arms.forEach((a, i) => { const k = 1 - sm(s - 0.6 - i * 0.1); a.scale.setScalar(Math.max(0.001, 0.4 + 0.6 * k)); a.visible = k > 0.02; }); lArm.position.copy(armTip);
      // First partner.
      const j1 = journey(s, d1, 0.36, P), m0 = mitos[0]; const into = sm(s - 2); m0.position.copy(P).lerp(homes[0], into); m0.lookAt(m0.position.clone().add(V(-d1.z, 0.2, d1.x))); m0.rotateY(Math.PI / 2 + t * 0.05); qa.copy(m0.quaternion); m0.quaternion.copy(q0).slerp(qa, sm(s - 1.6));
      v1.visible = j1.inside; v1.position.copy(m0.position); v1.quaternion.copy(m0.quaternion); v1.rotateZ(Math.PI / 2); (v1.material as T.MeshPhysicalMaterial).opacity = 0.22 * (1 - sm((s - 2.2) * 2) * 0.4);
      for (const [k, o] of mitos.entries()) { const u = o.userData as { skin: T.MeshPhysicalMaterial; fold: T.MeshStandardMaterial }; u.skin.color.setHex(0xffb08a).lerp(new T.Color(0xf0643c), sm(s - 1.8)); u.fold.opacity = sm((s - 2) * 2); u.fold.transparent = u.fold.opacity < 1; if (k) { const b = sm((s - 2.3 - k * 0.15) * 3); o.visible = b > 0.01; o.position.copy(homes[0]).lerp(homes[k], b); o.rotation.set(k, t * 0.05 + k * 2, k * 0.7); o.scale.setScalar(0.7 + 0.3 * b); } }
      // The tail of the free bacterium.
      if (flag) { flag.geometry.dispose(); g.remove(flag); flag = null; } if (s < 1.4) { const pts: T.Vector3[] = [], back = V(-1, 0, 0).applyQuaternion(m0.quaternion); for (let k = 0; k < 10; k++) pts.push(m0.position.clone().addScaledVector(back, 0.42 + k * 0.08).add(V(0, Math.sin(t * 9 - k) * 0.04 * k * 0.25, Math.cos(t * 9 - k) * 0.03 * k * 0.25))); flag = mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 20, 0.012, 5), flagM, g); flag.castShadow = false; }
      // Second partner, on the way to plants only.
      const s2 = plant() ? s - 3 : -1, j2 = journey(Math.max(0, s2 * 2), d2, 0.42, P), c0 = cps[0]; c0.visible = s2 > 0; const into2 = sm((s2 - 1) * 1.3); c0.position.copy(P).lerp(cHomes[0], into2); c0.rotation.set(0.3, t * 0.06, 0.2 + into2 * 0.4);
      v2.visible = s2 > 0 && j2.inside; v2.position.copy(c0.position); v2.rotation.set(0.2 + into2 * 0.4, t * 0.06, Math.PI / 2 + 0.3);
      for (const [k, o] of cps.entries()) { const u = o.userData as { skin: T.MeshPhysicalMaterial }; u.skin.color.setHex(0x52b9a0).lerp(new T.Color(0x3c9e3a), sm((s2 - 0.8) * 2)); o.children[0].scale.set(1.25 + 0.25 * into2, 0.85 - 0.25 * into2, 0.85); if (k) { const b = sm((s2 - 1.25 - k * 0.12) * 4); o.visible = s2 > 0 && b > 0.01; o.position.copy(cHomes[0]).lerp(cHomes[k], b); o.rotation.set(k * 0.8, t * 0.05 + k, 0.5); } }
      fold([[d1, j1.depth, 0.32], [d2, s2 > 0 ? j2.depth : 0, 0.36]]);
      // The nucleus forms, and genes travel to it from the new partner.
      const nk = sm((s - 1.9) * 1.6); nuc.scale.setScalar(Math.max(0.001, nk)); nuc.visible = nk > 0.01; nucM.opacity = 0.5 * nk + 0.05;
      const gk = s > 2.2 && s < 3.05 ? 1 : 0; for (let i = 0; i < 14; i++) { const u = (t * 0.25 + i / 14) % 1; P.copy(homes[0]).lerp(nuc.position, u); P.y += Math.sin(u * Math.PI) * 0.4; genes.setMatrixAt(i, gk ? Mx.makeTranslation(P.x, P.y, P.z) : Z); if (i === 7) lGene.position.copy(P); } genes.instanceMatrix.needsUpdate = true;
      lHost.position.set(-1.3, R + 0.15, -0.6); lBac.position.copy(m0.position).add(V(0, 0.3, 0)); lMito.position.copy(mitos[0].position).add(V(0, 0.28, 0)); lNuc.position.copy(nuc.position).add(V(0, 0.72, 0)); lCy.position.copy(c0.position).add(V(0, 0.35, 0)); lCp.position.copy(cps[1].visible ? cps[1].position : c0.position).add(V(0, 0.3, 0));
    },
    read() { const s = S(), k = Math.min(4, Math.floor(s + 0.0001)); const cl = CLUES[Math.min(CLUES.length - 1, Math.floor(s))]; return [["Now", STEPS[Math.min(k, plant() ? 4 : 2)][0]], ["What happens", !plant() && get("stage") > 3 ? "On the way to animals and fungi there is no second partner. Switch the path to plants to see one." : STEPS[Math.min(k, plant() ? 4 : 2)][1]], ["When", s < 3 ? "Roughly 2 billion years ago (estimates differ a lot)" : "Perhaps about 1.5 billion years ago (estimates differ)"], ["A clue that it happened", cl]]; },
    dispose() { st.renderer.localClippingEnabled = false; },
  };
}
