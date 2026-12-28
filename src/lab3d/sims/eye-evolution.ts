import * as T from "three"; import { Stage, mat, mesh, V, TAU, rad, empty, fix } from "../stage"; import type { Get, Sim } from "../types";
// Four stages of eye, cut in half: a flat patch, a cup, a pinhole and a lens eye. Parallel rays from the Sun are traced through the opening
// to the retina. The blur is measured from where the rays through the two edges of the opening land, plus diffraction (1.22 λ / opening).
export const EYES: Record<string, { name: string; where: string }> = {
  patch: { name: "Light-sensitive patch", where: "Today: the skin of earthworms, and single cells like Euglena" },
  cup: { name: "Eye cup", where: "Today: flatworms (planarians) and limpets" },
  pinhole: { name: "Pinhole eye", where: "Today: the nautilus, open to the sea" },
  lens: { name: "Lens eye", where: "Today: fish, octopuses and us" },
};
const R = 1, MM = 5, LAMBDA = 0.0005; // the eye is 10 mm across (1 unit = 5 mm); light of 500 nm
type Trace = { rays: T.Vector3[][]; h1: T.Vector3 | null; h2: T.Vector3 | null; open: number; blur: number; depth: number };
/** The far crossing of a ray with the eyeball, or null. */
function exitHit(o: T.Vector3, d: T.Vector3) { const b = o.dot(d), c = o.lengthSq() - R * R, D = b * b - c; if (D < 0) return null; return o.clone().addScaledVector(d, -b + Math.sqrt(D)); }
function entryHit(o: T.Vector3, d: T.Vector3) { const b = o.dot(d), c = o.lengthSq() - R * R, D = b * b - c; if (D < 0) return null; return o.clone().addScaledVector(d, -b - Math.sqrt(D)); }
export function trace(kind: string, openMM: number, ang: number, strength: number): Trace {
  const d = V(Math.cos(ang * rad), -Math.sin(ang * rad), 0), n = V(-d.y, d.x, 0), rays: T.Vector3[][] = [];
  if (kind === "patch") { for (let i = 0; i < 13; i++) { const y = -0.75 + (i / 12) * 1.5, end = V(-0.02, y, 0), st0 = end.clone().addScaledVector(d, -4); rays.push([st0, end]); } return { rays, h1: V(0, -0.8, 0), h2: V(0, 0.8, 0), open: 1.6 * MM, blur: Math.PI, depth: 0 }; }
  const lensR = 0.45, A = Math.min(openMM / MM, kind === "lens" ? 2 * lensR : 1.9), al = Math.asin(A / 2 / R), E1 = V(-R * Math.cos(al), R * Math.sin(al), 0), E2 = V(-R * Math.cos(al), -R * Math.sin(al), 0), C0 = V(0, 0, 0), f = R / strength;
  // A ray through point p of the opening, followed into the eye (through the lens, for the lens eye).
  const inside = (p: T.Vector3): T.Vector3[] => { if (kind !== "lens") { const h = exitHit(p.clone().addScaledVector(d, -0.001), d)!; return [p, h]; } const t = C0.clone().sub(p).dot(d), L = p.clone().addScaledVector(d, t), F = C0.clone().addScaledVector(d, f), d2 = F.clone().sub(L).normalize(); return [p, L, exitHit(L, d2)!]; };
  const e1 = inside(E1), e2 = inside(E2), h1 = e1[e1.length - 1], h2 = e2[e2.length - 1];
  for (let i = 0; i <= 8; i++) { const p = E1.clone().lerp(E2, i / 8), path = inside(p); rays.push([p.clone().addScaledVector(d, -4), ...path]); }
  for (let i = 0; i < 12; i++) { const s = (i < 6 ? -1 : 1) * (A / 2 + 0.1 + (i % 6) * 0.22), o = n.clone().multiplyScalar(s).addScaledVector(d, -5), e = entryHit(o, d); if (!e) continue; rays.push([o.clone().addScaledVector(d, 1), e]); }
  const mid = h1.clone().add(h2).multiplyScalar(0.5), depth = mid.distanceTo(kind === "lens" ? C0 : V(-R * Math.cos(al), 0, 0)), geo = h1.distanceTo(h2) / depth, diff = (1.22 * LAMBDA) / (A * MM);
  return { rays, h1, h2, open: A * MM, blur: Math.sqrt(geo * geo + diff * diff), depth: depth * MM };
}
export default function (st: Stage, get: Get): Sim {
  st.view(0.4, 1.0, 8.4, -0.3, 0.3, 0, 2.5, 16); const g = st.root, lab = () => get<boolean>("labels");
  const eye = new T.Group(), rayG = new T.Group(); g.add(eye, rayG);
  const sun = mesh(new T.SphereGeometry(0.22, 24, 16), new T.MeshBasicMaterial({ color: 0xffe08a }), g); sun.castShadow = false; const halo = mesh(new T.SphereGeometry(0.36, 24, 16), new T.MeshBasicMaterial({ color: 0xffc040, transparent: true, opacity: 0.25 }), sun); halo.castShadow = false;
  // The picture each eye could form, drawn on a panel and blurred by the computed amount.
  const cv = document.createElement("canvas"); cv.width = 320; cv.height = 200; const tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace;
  const panel = new T.Group(); panel.position.set(2.55, 0.35, 0.3); panel.rotation.y = -0.2; panel.scale.setScalar(1.25); g.add(panel); mesh(new T.PlaneGeometry(1.6, 1.0), new T.MeshBasicMaterial({ map: tex }), panel).castShadow = false; mesh(new T.BoxGeometry(1.7, 1.1, 0.04), mat(0x2a3160), panel, 0, 0, -0.03);
  const ptag = new T.Object3D(); ptag.position.set(0, 0.68, 0); panel.add(ptag); st.label("What it could see", ptag, () => get<boolean>("picture"));
  const tags: { o: T.Object3D; el: HTMLElement }[] = []; const tag = (t: string) => { const o = new T.Object3D(); g.add(o); const el = st.label(t, o, lab); tags.push({ o, el }); return o; };
  const tRet = tag("Light-sensitive cells"), tOpen = tag("Opening"), tLens = tag("Lens"), tSun = tag("Sunlight");
  const retM = mat(0x8a2a5a, { emissive: 0x8a2a5a, emissiveIntensity: 0.15, roughness: 0.6, side: T.DoubleSide }), shellM = mat(0xe9d6c4, { roughness: 0.6, side: T.DoubleSide }), glowM = new T.MeshBasicMaterial({ color: 0xffe27a }), rayM = new T.MeshBasicMaterial({ color: 0xffd65a, transparent: true, opacity: 0.85 }), blockM = new T.MeshBasicMaterial({ color: 0xffd65a, transparent: true, opacity: 0.35 });
  let tr: Trace, kind = "";
  const seg = (a: T.Vector3, b: T.Vector3, m: T.Material, r = 0.008) => { const dd = b.clone().sub(a), l = dd.length(); if (l < 1e-4) return; const c = mesh(new T.CylinderGeometry(r, r, l, 6), m, rayG); c.position.copy(a).addScaledVector(dd, 0.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), dd.normalize()); c.castShadow = false; };
  const build = () => {
    empty(eye); kind = get<string>("eye"); const strength = get("lensf");
    tr = trace(kind, get("open"), get("angle"), strength);
    if (kind === "patch") { const sk = mesh(new T.BoxGeometry(0.25, 1.9, 1.2), mat(0xd8a890, { roughness: 0.7 }), eye, 0.13, 0, -0.6); sk.castShadow = true; const cells = new T.InstancedMesh(new T.CapsuleGeometry(0.025, 0.12, 4, 8), retM, 30), O = new T.Object3D(); for (let i = 0; i < 30; i++) { O.position.set(-0.04, -0.78 + (i % 15) * 0.111, -0.05 - Math.floor(i / 15) * 0.3); O.rotation.set(0, 0, Math.PI / 2); O.updateMatrix(); cells.setMatrixAt(i, O.matrix); } eye.add(cells); mesh(new T.BoxGeometry(0.03, 1.6, 1.0), glowM, eye, -0.13, 0, -0.5).castShadow = false; }
    else {
      const al = Math.asin(tr.open / MM / 2 / R), wrap = new T.Group(); wrap.rotation.z = Math.PI / 2; eye.add(wrap);
      mesh(new T.SphereGeometry(R, 72, 40, Math.PI, Math.PI, al, Math.PI - al), shellM, wrap).castShadow = true;
      mesh(new T.SphereGeometry(R * 0.96, 72, 40, Math.PI, Math.PI, al + 0.12, Math.PI - al - 0.12), retM, wrap);
      // The lit part of the retina: the arc between where the edge rays land.
      const a1 = Math.atan2(tr.h1!.y, tr.h1!.x), a2 = Math.atan2(tr.h2!.y, tr.h2!.x); let da = a2 - a1; da = Math.atan2(Math.sin(da), Math.cos(da)); const pts: T.Vector3[] = []; for (let i = 0; i <= 16; i++) { const a = a1 + (da * i) / 16; pts.push(V(Math.cos(a) * 0.955, Math.sin(a) * 0.955, 0.0)); } if (Math.abs(da) < 0.02) { pts.length = 0; const a = (a1 + a2) / 2; pts.push(V(Math.cos(a - 0.015) * 0.955, Math.sin(a - 0.015) * 0.955, 0), V(Math.cos(a + 0.015) * 0.955, Math.sin(a + 0.015) * 0.955, 0)); }
      const conc = Math.min(1, (tr.open / MM) / Math.max(0.03, tr.h1!.distanceTo(tr.h2!))); glowM.color.setRGB(1, 0.75 + 0.25 * conc, 0.3 + 0.5 * conc); mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 24, 0.035 * (0.5 + conc), 8), glowM, eye).castShadow = false;
      if (kind === "lens") { const ln = mesh(new T.SphereGeometry(0.45, 40, 28), new T.MeshPhysicalMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0.45, roughness: 0.05, depthWrite: false }), eye, 0, 0, 0); ln.castShadow = false; }
      if (kind === "lens" || kind === "pinhole" || kind === "cup") { const fl = mesh(new T.SphereGeometry(R * 0.95, 48, 28, Math.PI, Math.PI, al + 0.02, Math.PI - al - 0.04), new T.MeshPhysicalMaterial({ color: kind === "lens" ? 0x9fd0ff : 0x5aa0d0, transparent: true, opacity: 0.08, depthWrite: false, side: T.DoubleSide }), wrap); fl.castShadow = false; }
    }
    empty(rayG); for (const r of tr.rays) for (let i = 1; i < r.length; i++) seg(r[i - 1], r[i], r.length > 2 || kind === "patch" ? rayM : blockM, r.length > 2 || kind === "patch" ? 0.009 : 0.006);
    const d = V(Math.cos(get("angle") * rad), -Math.sin(get("angle") * rad), 0); sun.position.copy(d).multiplyScalar(-4.4).add(V(0, 0, 0));
    tRet.position.set(kind === "patch" ? -0.1 : 0.85, kind === "patch" ? 0.95 : 0.55, 0); tOpen.position.set(kind === "patch" ? 99 : -1.05, kind === "patch" ? 99 : 0.15 + tr.open / MM / 2, 0); tLens.position.set(kind === "lens" ? 0 : 99, kind === "lens" ? 0.5 : 99, 0); tSun.position.copy(sun.position).add(V(0, 0.45, 0));
    draw();
  };
  const draw = () => {
    const x = cv.getContext("2d")!, W = 320, H = 200, deg = tr.blur / rad, ppd = W / 60, sx = W / 2 + get("angle") * ppd * 0.0 - get("angle") * ppd;
    const bright = kind === "patch" ? 0.8 : Math.min(1, (tr.open / 3) ** 2), shown = Math.pow(bright, 0.35);
    x.save(); x.filter = "none"; x.fillStyle = "#000"; x.fillRect(0, 0, W, H);
    const scene = () => { const sk = x.createLinearGradient(0, 0, 0, H); sk.addColorStop(0, "#5aa8f0"); sk.addColorStop(1, "#cfe8ff"); x.fillStyle = sk; x.fillRect(-60, -60, W + 120, H + 120); x.fillStyle = "#ffe27a"; x.beginPath(); x.arc(sx, 50 + get("angle") * ppd * 0.6, 18, 0, TAU); x.fill(); x.fillStyle = "#4f9a3a"; x.beginPath(); x.moveTo(-60, 150); x.quadraticCurveTo(80, 110, 170, 140); x.quadraticCurveTo(250, 160, W + 60, 125); x.lineTo(W + 60, H + 60); x.lineTo(-60, H + 60); x.fill(); x.fillStyle = "#5a3a22"; x.fillRect(222, 95, 10, 50); x.fillStyle = "#2f6a2a"; x.beginPath(); x.arc(227, 85, 28, 0, TAU); x.fill(); x.fillStyle = "#e5484d"; x.beginPath(); x.arc(90, 132, 9, 0, TAU); x.fill(); };
    if (kind === "patch") { x.fillStyle = `rgb(${Math.round(150 * shown)},${Math.round(180 * shown)},${Math.round(200 * shown)})`; x.fillRect(0, 0, W, H); }
    else { x.filter = `blur(${Math.min(80, deg * ppd * 0.5).toFixed(1)}px)`; scene(); x.filter = "none"; x.fillStyle = `rgba(0,0,0,${(1 - shown).toFixed(3)})`; x.fillRect(0, 0, W, H); }
    x.restore(); tex.needsUpdate = true; panel.visible = get<boolean>("picture");
  };
  build();
  return {
    frame() { /* still: every change is computed at once */ },
    read() { const e = EYES[kind], deg = tr.blur / rad, rel = kind === "patch" ? 0 : (tr.open / 3) ** 2; return [["Eye", e.name], ["Smallest detail it can tell apart", kind === "patch" ? "None: only light or dark" : deg > 40 ? "About " + Math.round(deg) + "°: only roughly where light comes from" : "About " + (deg >= 1 ? fix(deg, 1) : fix(deg * 60, 1) + " arcminutes, i.e. " + fix(deg, 2)) + "° (our eyes: about 0.02°, 1 arcminute)"], ["Light let in, compared with a 3 mm lens eye", kind === "patch" ? "All that falls on it, but no picture" : (rel >= 10 ? Math.round(rel) + "×" : fix(rel * 100, rel < 0.01 ? 2 : 0) + "%")], ["Where found", e.where]]; },
    change(id) { if (id === "picture") draw(); else if (id !== "labels") build(); },
  };
}
