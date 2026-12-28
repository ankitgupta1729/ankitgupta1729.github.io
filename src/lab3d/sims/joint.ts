import * as T from "three"; import { Stage, C, mat, mesh, V, fix, rod, lay, Arrow } from "../stage"; import { pin } from "./lungs"; import type { Get, Sim } from "../types";
// A right knee seen from the outer side, front on your right. One scene unit is 5 cm. The thigh bone stays still and the shin bone turns about the centre of the thigh bone's rounded end.
const U = 0.05, LS = 0.42, R = 0.82, H = 0.4, TUB = V(0.62, -1.18, 0); // metres per unit, shin length (m), kneecap path radius, half its height, where the tendon joins the shin
const rot = (p: T.Vector3, a: number, o = V()) => o.set(p.x * Math.cos(a) - p.y * Math.sin(a), p.x * Math.sin(a) + p.y * Math.cos(a), p.z);
const pBot = (f: number, o = V()) => o.set(R * Math.cos(f) + H * Math.sin(f), R * Math.sin(f) - H * Math.cos(f), 0), pTop = (f: number, o = V()) => o.set(R * Math.cos(f) - H * Math.sin(f), R * Math.sin(f) + H * Math.cos(f), 0);
const L0 = pBot((55 * Math.PI) / 180).distanceTo(TUB);
/** Where the kneecap sits for a bend t (radians): the patellar tendon cannot stretch, so its angle on its path is found by halving. */
function kneecap(t: number) { const tb = rot(TUB, -t); let lo = -1.6, hi = 1.6; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (pBot(m).distanceTo(tb) > L0) hi = m; else lo = m; } return (lo + hi) / 2; }
const LOADS: Record<string, [number, number, string]> = { two: [0.5, 1, ""], one: [1, 1, "about 2.5 times body weight"], up: [1, 1.05, "about 3 times body weight"], down: [1, 1.2, "about 3.5 times body weight"] }; // share of body weight on this leg, rough extra for moving, measured peak in people with sensor knee implants
export default function (st: Stage, get: Get): Sim {
  st.view(2.6, 0.9, 13, 0.3, -0.3, 0, 4, 22); const g = st.root; const show = () => get<boolean>("labels");
  const boneM = new T.MeshPhysicalMaterial({ color: 0xeee2c8, roughness: 0.55, sheen: 0.3, transparent: true, opacity: 1 }), cartM = new T.MeshPhysicalMaterial({ color: 0xcfe6fa, roughness: 0.25, clearcoat: 0.6, transparent: true, opacity: 0.92 }), ligM = mat(0xf6e7b8, { roughness: 0.5 }), cruM = mat(0xffb35c, { roughness: 0.5 }), tendM = new T.MeshPhysicalMaterial({ color: 0xf5f0e2, roughness: 0.35, sheen: 0.6 });
  const lathe = (pts: [number, number][], seg = 48) => new T.LatheGeometry(pts.map(([r, y]) => new T.Vector2(r, y)), seg);
  // Thigh bone: shaft, the flared lower end, two rounded knuckles (condyles) and the groove in front for the kneecap.
  const fem = new T.Group(); g.add(fem);
  const shaftPts: [number, number][] = [[0, 0.1]]; for (let i = 0; i <= 30; i++) { const y = 0.12 + (i / 30) * 2.9; shaftPts.push([0.27 + 0.42 * Math.exp(-(((y - 0.2) / 0.75) ** 2)), y]); } shaftPts.push([0.22, 3.08], [0, 3.12]);
  const shaft = mesh(lathe(shaftPts), boneM, fem, -0.05, 0, 0); shaft.scale.set(0.9, 1, 1.25);
  for (const s of [1, -1]) { mesh(new T.SphereGeometry(0.44, 48, 32), boneM, fem, 0, 0, 0.46 * s); mesh(new T.SphereGeometry(0.465, 48, 24, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.58), cartM, fem, 0, 0, 0.46 * s).castShadow = false; }
  const tro = new T.SphereGeometry(1, 40, 28); { const p = tro.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setX(i, x - (x > 0 ? 0.25 * Math.exp(-((z / 0.3) ** 2)) * x : 0)); } tro.computeVertexNormals(); } const trm = mesh(tro, boneM, fem, 0.12, 0.38, 0); trm.scale.set(0.42, 0.5, 0.72);
  // The quadriceps, the big muscle at the front of the thigh, and its tendon.
  const quad = mesh(lathe(Array.from({ length: 21 }, (_, i) => { const y = 1.55 + (i / 20) * 1.6; return [0.06 + 0.42 * Math.sin((Math.min(1, (i / 20) * 1.6) * Math.PI) / 2) * (1 - 0.15 * (i / 20)), y] as [number, number]; }).concat([[0, 3.15]])), new T.MeshPhysicalMaterial({ color: 0xd9535f, roughness: 0.5, sheen: 0.5, transparent: true, opacity: 0.75, depthWrite: false }), fem, 0.62, 0, 0); quad.scale.set(0.8, 1, 1.4); quad.castShadow = false;
  // Shin bone, its tendon bump, the fibula beside it, cartilage and the two menisci on top. All turn together.
  const tib = new T.Group(); g.add(tib);
  const tibPts: [number, number][] = [[0, -0.53], [0.6, -0.535], [0.74, -0.58], [0.78, -0.68]]; for (let i = 1; i <= 24; i++) { const y = -0.68 - (i / 24) * 2.7; tibPts.push([0.25 + 0.53 * Math.exp(-(((y + 0.68) / 0.75) ** 2)), y]); } tibPts.push([0.2, -3.48], [0, -3.52]);
  const tshaft = mesh(lathe(tibPts), boneM, tib, -0.02, 0, 0); tshaft.scale.set(0.95, 1, 1.12); mesh(new T.SphereGeometry(1, 28, 20), boneM, tib, 0.5, -1.18, 0).scale.set(0.2, 0.32, 0.24);
  const fib = mesh(new T.SphereGeometry(0.17, 24, 16), boneM, tib, -0.38, -0.95, 0.66); rod(V(-0.38, -0.95, 0.66), V(-0.3, -3.35, 0.58), 0.085, boneM, tib); void fib;
  mesh(new T.CylinderGeometry(0.7, 0.7, 0.035, 48), cartM, tib, -0.02, -0.515, 0).scale.set(0.95, 1, 1.12);
  const menM = new T.MeshPhysicalMaterial({ color: 0xe9eef8, roughness: 0.35, clearcoat: 0.4 }); for (const s of [1, -1]) { const m = mesh(new T.TorusGeometry(0.3, 0.075, 12, 40, Math.PI * 1.65), menM, tib, -0.02, -0.47, 0.44 * s); m.rotation.set(Math.PI / 2, 0, s > 0 ? Math.PI * 0.67 : -Math.PI * 0.33 + Math.PI); m.scale.z = 0.55; }
  // Kneecap and tendons.
  const pat = new T.Group(); g.add(pat); mesh(new T.SphereGeometry(1, 36, 24), boneM, pat).scale.set(0.15, H + 0.04, 0.4); mesh(new T.SphereGeometry(1, 30, 20), cartM, pat, -0.06, 0, 0).scale.set(0.1, H - 0.05, 0.33);
  const ptend = rod(V(), V(0, 1), 0.09, tendM, g), qtend = rod(V(), V(0, 1), 0.1, tendM, g);
  // Ligaments: [name, point on thigh bone, point on shin bone (in the shin's own frame), material].
  const LIGS: [string, T.Vector3, T.Vector3, T.Material, number][] = [["mcl", V(0.0, 0.18, -0.95), V(-0.05, -1.3, -0.85), ligM, 0.07], ["lcl", V(-0.05, 0.15, 0.95), V(-0.38, -0.85, 0.78), ligM, 0.06], ["acl", V(-0.28, 0.02, 0.14), V(0.24, -0.5, 0.03), cruM, 0.065], ["pcl", V(0.12, -0.02, -0.12), V(-0.42, -0.58, -0.03), cruM, 0.065]];
  const ligs = LIGS.map(([, , , m, r]) => rod(V(), V(0, 1), r, m, g));
  // Force arrows, 0.3 units per body weight.
  const aG = new Arrow(C.green, 0.08, g), aT = new Arrow(C.gold, 0.09, g), aP = new Arrow(C.coral, 0.08, g), aK = new Arrow(C.violet, 0.08, g);
  const lG = pin(g, 0, 0, 0), lT = pin(g, 0, 0, 0), lP = pin(g, 0, 0, 0), lK = pin(g, 0, 0, 0), fOn = () => show() && get<boolean>("forces");
  st.label("Ground pushes up", lG, fOn); st.label("Joint force", lT, fOn); st.label("Tendon pull", lP, fOn); st.label("Kneecap presses in", lK, fOn);
  const lab = (t: string, at: T.Object3D, x: number, y: number, on = show) => st.label(t, pin(at, x, y, 1.1), on, true);
  lab("Thigh bone (femur)", fem, -1.75, 2.2); lab("Quadriceps (thigh muscle)", fem, 2.45, 2.55); lab("Cartilage", fem, -1.55, -0.05); lab("Meniscus", fem, -1.7, -0.65); lab("Outer side ligament", fem, -2.0, 0.6); const low = () => show() && get("bend") < 60; lab("Fibula", tib, -1.4, -2.2, low); lab("Shin bone (tibia)", tib, 1.7, -2.5, low);
  const kpl = pin(g, 0, 0, 1.1); st.label("Kneecap (patella)", kpl, show, true); const ptl = pin(g, 0, 0, 1.1); st.label("Patellar tendon", ptl, show, true); const crl = pin(g, 0, -0.25, 1.2); st.label("Cruciate ligaments", crl, () => show() && get<boolean>("inside"), true);
  // The state, worked out again whenever a control changes.
  const tb = V(), pb = V(), pt = V(), u = V(), Fg = V(), Ft = V(), Fs = V(), Fk = V(), uq = V(), tmp = V(), foot = V(), cp = V(); let out = { pt: 0, tf: 0, pf: 0, arm: 0, mom: 0 }, phi = 0;
  const update = () => {
    const t = (get("bend") * Math.PI) / 180, [share, extra] = LOADS[get<string>("load")] ?? LOADS.two; tib.rotation.z = -t; phi = kneecap(t);
    pat.position.copy(rot(V(R, 0, 0), phi)); pat.rotation.z = phi; rot(TUB, -t, tb); pBot(phi, pb); pTop(phi, pt); lay(ptend, pb, tb); ptend.scale.x = 0.55; ptend.scale.z = 2.2; const qa = V(0.62, 1.75, 0); lay(qtend, pt, qa); qtend.scale.x = 0.55; qtend.scale.z = 2.6; ptl.position.copy(pb).lerp(tb, 0.5).add(V(1.45, 0, 1.1)); kpl.position.copy(pat.position).add(V(1.55, 0.15, 1.1));
    LIGS.forEach(([, a, b], i) => lay(ligs[i], a, rot(b, -t, tmp))); 
    // Statics in the plane of the leg. The shin leans forward by 0.45 of the bend and the thigh back by the rest, as in a squat with feet flat; the ground pushes straight up under the middle of the foot, 5 cm in front of the ankle.
    const al = 0.45 * t, be = t - al, W = share * extra; rot(V(0, W, 0), -be, Fg); rot(V(0, -LS / U, 0), -t, foot).add(rot(V(1, 0, 0), -be, tmp)); const mom = foot.x * Fg.y - foot.y * Fg.x; // + straightens the knee
    u.subVectors(pb, tb).normalize(); const per = tb.x * u.y - tb.y * u.x, fpt = Math.max(0, -mom / per); // moment of the tendon pull about the centre
    Ft.copy(Fg).addScaledVector(u, fpt); Fs.copy(Ft).negate(); uq.subVectors(qa, pt).normalize(); Fk.copy(uq).add(tmp.copy(u).negate()).multiplyScalar(fpt).negate(); // the kneecap pushes back on the thigh bone
    out = { pt: fpt, tf: Ft.length(), pf: Fk.length(), arm: Math.abs(per) * U * 100, mom: -mom * U };
    // Arrows: the joint force arrives at the contact under the thigh bone; the ground's push is drawn at the bottom of the shin.
    const k = Math.min(0.55, 3.5 / Math.max(out.tf, out.pf, 1e-3)), Z = V(0, 0, 1.15); rot(V(0, -0.5, 0), -t, cp).add(Z); aT.set(tmp.copy(cp).addScaledVector(Fs, -k), Fs.clone().multiplyScalar(k)); lT.position.copy(cp).addScaledVector(Fs, -k).setZ(1.2);
    const bot = rot(V(0.0, -3.55, 0), -t).add(Z); aG.set(tmp.copy(bot).addScaledVector(Fg, -k), Fg.clone().multiplyScalar(k)); lG.position.copy(bot).addScaledVector(Fg, -k).setZ(1.2);
    aP.set(tmp.copy(tb).add(Z), u.clone().multiplyScalar(fpt * k)); lP.position.copy(tb).addScaledVector(u, fpt * k * 0.5 + 0.2).setZ(1.2);
    const pc = rot(V(R + 0.2, 0, 0), phi).add(Z); aK.set(tmp.copy(pc).addScaledVector(Fk, -k), Fk.clone().multiplyScalar(k)); lK.position.copy(pc).addScaledVector(Fk, -k).setZ(1.2);
    for (const a of [aG, aT, aP, aK]) a.visible = a.visible && get<boolean>("forces");
    const see = get<boolean>("inside"); boneM.opacity = see ? 0.28 : 1; boneM.depthWrite = !see; cartM.opacity = see ? 0.3 : 0.92;
  };
  update();
  return {
    frame() { /* still: the model changes only when a control does */ },
    change() { update(); },
    read() { const W = get("mass") * 9.81, bw = (x: number) => `${fix(x, 1)} × body weight (${Math.round(x * W).toLocaleString("en-GB")} N)`, m = (LOADS[get<string>("load")] ?? LOADS.two)[2]; const r: [string, string][] = [["Joint force, thigh on shin", bw(out.tf)], ["Kneecap on thigh bone", bw(out.pf)], ["Pull in the patellar tendon", bw(out.pt)], ["Bend, and tendon lever", `${get("bend")}°, ${fix(out.arm, 1)} cm`]]; if (m) r.push(["Measured peak in real knees", m]); return r; },
  };
}
