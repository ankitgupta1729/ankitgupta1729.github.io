import * as T from "three"; import { Stage, C, mat, mesh, V, fix, TAU, Arrow } from "../stage"; import { pin, rng } from "./lungs"; import type { Get, Sim } from "../types";
/** A small flat chart that faces you, with lines and dots that can be updated every frame. Shared by other body models. */
export class Plot extends T.Group {
  constructor(public w: number, public h: number, public xr: [number, number], public yr: [number, number]) {
    super(); const bg = new T.Mesh(new T.PlaneGeometry(w + 0.36, h + 0.36), new T.MeshBasicMaterial({ color: 0x0b1030, transparent: true, opacity: 0.85 })); bg.position.z = -0.01; this.add(bg);
    const ax = new T.BufferGeometry().setFromPoints([V(-w / 2, h / 2), V(-w / 2, -h / 2), V(w / 2, -h / 2)]); this.add(new T.Line(ax, new T.LineBasicMaterial({ color: 0x6f7aa8 })));
  }
  at(x: number, y: number, o = V()) { const [a, b] = this.xr, [c, d] = this.yr; return o.set(-this.w / 2 + ((x - a) / (b - a)) * this.w, -this.h / 2 + ((Math.min(d, Math.max(c, y)) - c) / (d - c)) * this.h, 0.005); }
  line(color: number, n: number, width = 1) { const g = new T.BufferGeometry(), a = new Float32Array(n * 3); g.setAttribute("position", new T.BufferAttribute(a, 3)); const l = new T.Line(g, new T.LineBasicMaterial({ color, linewidth: width })); l.frustumCulled = false; this.add(l); const v = V();
    return { obj: l, set: (xs: ArrayLike<number>, ys: ArrayLike<number>, m = xs.length) => { for (let i = 0; i < m; i++) { this.at(xs[i], ys[i], v); a[i * 3] = v.x; a[i * 3 + 1] = v.y; a[i * 3 + 2] = v.z; } g.setDrawRange(0, m); g.attributes.position.needsUpdate = true; } }; }
  dot(color: number, r = 0.055) { const m = new T.Mesh(new T.SphereGeometry(r, 14, 10), new T.MeshBasicMaterial({ color })); this.add(m); return (x: number, y: number) => { this.at(x, y, m.position); m.position.z = 0.02; }; }
}
// Human sarcomere sizes, in micrometres: thick (myosin) filament, its bare middle, thin (actin) filament from the Z disc.
const THICK = 1.6, BARE = 0.17, THIN = 1.27, S = 2.0; // S: scene units per micrometre along the fibre (the width is not to scale)
/** Active force at full activation as a share of the best, from how much the filaments overlap (after Gordon, Huxley and Julian, scaled to human filament lengths). */
export function forceAt(L: number) { const top = 2 * THIN + BARE, end = 2 * THIN + THICK; if (L >= end) return 0; if (L >= top) return (end - L) / (end - top); if (L >= 2 * THIN) return 1; if (L >= 1.7) return 1 - (0.18 * (2 * THIN - L)) / (2 * THIN - 1.7); return Math.max(0, 0.82 * (L - 1.27) / (1.7 - 1.27)); }
const SLOW = 0.25; // seconds of muscle time per real second, so single signals can be seen
export default function (st: Stage, get: Get): Sim {
  st.view(0, 1.6, 8.6, 0, -0.35, 0, 4, 18); const g = st.root, show = () => get<boolean>("labels"), view = () => get<string>("view");
  const sar = new T.Group(), whole = new T.Group(); sar.position.y = whole.position.y = 0.55; g.add(sar, whole);
  // ---- One sarcomere: a lattice of thick filaments with thin filaments between them.
  const D = 0.55, thick: [number, number][] = [[0, 0]]; for (let k = 0; k < 6; k++) thick.push([D * Math.cos((k * TAU) / 6), D * Math.sin((k * TAU) / 6)]);
  const thin: [number, number][] = []; for (const [y, z] of thick) for (let k = 0; k < 6; k++) { const a = TAU / 12 + (k * TAU) / 6, p: [number, number] = [y + (D / Math.sqrt(3)) * Math.cos(a), z + (D / Math.sqrt(3)) * Math.sin(a)]; if (Math.hypot(...p) < 0.8 && !thin.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 0.05)) thin.push(p); }
  const thickM = mat(0xe0566a, { roughness: 0.4 }), thickI = new T.InstancedMesh(new T.CylinderGeometry(0.042, 0.042, THICK * S, 12).rotateZ(Math.PI / 2), thickM, thick.length); thick.forEach(([y, z], i) => thickI.setMatrixAt(i, new T.Matrix4().makeTranslation(0, y, z))); thickI.castShadow = true; sar.add(thickI);
  // Myosin heads: each points at a neighbouring thin filament and swings when it is switched on and in reach.
  type Head = { x: number; y: number; z: number; dy: number; dz: number; ph: number }; const heads: Head[] = [], CR = 12;
  thick.forEach(([y, z], fi) => { for (const sd of [-1, 1]) for (let c = 0; c < CR; c++) for (const off of [0, 3]) { const k = (c + fi + off) % 6, a = TAU / 12 + (k * TAU) / 6; heads.push({ x: sd * (BARE / 2 + 0.02 + (c / (CR - 1)) * (THICK / 2 - BARE / 2 - 0.05)) * S, y, z, dy: Math.cos(a), dz: Math.sin(a), ph: (c * 0.37 + fi * 0.21 + off * 0.5) % 1 }); } });
  const headG = new T.SphereGeometry(1, 10, 7).scale(0.115, 0.04, 0.045).translate(0.155, 0, 0), headM = mat(0xff8a8f, { roughness: 0.35, emissive: 0xff5060, emissiveIntensity: 0 }), headI = new T.InstancedMesh(headG, headM, heads.length); sar.add(headI);
  // Thin filaments: two twisted strands of actin with tropomyosin in the groove.
  const helix = (r: number, tr: number, ph: number, len: number) => new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({ length: 60 }, (_, i) => { const x = (i / 59) * len, a = (x / 0.25) * Math.PI + ph; return V(x, r * Math.cos(a), r * Math.sin(a)); })), 80, tr, 5);
  const actG = new T.BufferGeometry(); { const pa = [helix(0.017, 0.017, 0, THIN * S), helix(0.017, 0.017, Math.PI, THIN * S)].map((q) => q.toNonIndexed()); actG.setAttribute("position", new T.Float32BufferAttribute([...pa[0].attributes.position.array, ...pa[1].attributes.position.array], 3)); actG.setAttribute("normal", new T.Float32BufferAttribute([...pa[0].attributes.normal.array, ...pa[1].attributes.normal.array], 3)); }
  const n2 = thin.length * 2, actI = new T.InstancedMesh(actG, mat(0x8fc4ff, { roughness: 0.45 }), n2), tropM = mat(0x5d6385, { emissive: 0xffd54a, emissiveIntensity: 0 }), tropI = new T.InstancedMesh(helix(0.032, 0.007, Math.PI / 2, THIN * S), tropM, n2); sar.add(actI, tropI);
  const zM = new T.MeshPhysicalMaterial({ color: 0xc8cfe8, roughness: 0.4, transparent: true, opacity: 0.55, side: T.DoubleSide }), zs = [-1, 1].map(() => { const o = mesh(new T.CylinderGeometry(0.98, 0.98, 0.05, 6).rotateZ(Math.PI / 2), zM, sar); o.castShadow = false; return o; });
  const mLine = mesh(new T.CylinderGeometry(0.75, 0.75, 0.03, 6).rotateZ(Math.PI / 2), new T.MeshPhysicalMaterial({ color: C.violet, transparent: true, opacity: 0.35 }), sar); mLine.castShadow = false;
  const titG = new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({ length: 80 }, (_, i) => { const a = i * 0.7; return V(i / 79, 0.018 * Math.cos(a), 0.018 * Math.sin(a)); })), 160, 0.006, 4), titI = new T.InstancedMesh(titG, mat(0xf2b84b), thick.length * 2); sar.add(titI);
  const NCA = 160, caI = new T.InstancedMesh(new T.SphereGeometry(0.028, 8, 6), new T.MeshBasicMaterial({ color: 0x7dff9a }), NCA), r = rng(7), caP = Array.from({ length: NCA }, () => [r() * 2 - 1, r() * TAU, Math.sqrt(r()) * 0.88, r() * TAU]); sar.add(caI);
  // ---- The whole muscle, cut open to show what is inside, each level drawn larger than life.
  const red = new T.MeshPhysicalMaterial({ color: 0xc8424e, roughness: 0.5, sheen: 0.6, sheenColor: new T.Color(0xffc0c0), clearcoat: 0.25 }), tendonM = new T.MeshPhysicalMaterial({ color: 0xf1ead8, roughness: 0.35, sheen: 0.5 });
  const prof: T.Vector2[] = []; for (let i = 0; i <= 60; i++) { const t = i / 60, x = -3.2 + t * 4.0, rr = 0.82 * Math.pow(Math.sin(Math.PI * (0.06 + t * 0.62)), 0.75); prof.push(new T.Vector2(rr, x)); } prof.push(new T.Vector2(0, 0.8));
  const bg = new T.LatheGeometry(prof, 96), bcol = new T.Float32BufferAttribute(new Float32Array(bg.attributes.position.count * 3), 3), bc = new T.Color(); for (let i = 0; i < bcol.count; i++) { const a = Math.atan2(bg.attributes.position.getZ(i), bg.attributes.position.getX(i)), y = bg.attributes.position.getY(i); bc.setRGB(1, 1, 1).multiplyScalar(0.86 + 0.14 * Math.sin(a * 46 + Math.sin(y * 3) * 0.6)); bcol.setXYZ(i, bc.r, bc.g, bc.b); } bg.setAttribute("color", bcol); const belly = mesh(bg, new T.MeshPhysicalMaterial({ color: 0xc8424e, vertexColors: true, roughness: 0.5, sheen: 0.6, sheenColor: new T.Color(0xffc0c0), clearcoat: 0.25 }), whole); belly.rotation.z = -Math.PI / 2;
  const tendon = mesh(new T.LatheGeometry([new T.Vector2(0, -4.1), new T.Vector2(0.1, -4.08), new T.Vector2(0.13, -3.7), new T.Vector2(0.24, -3.25), new T.Vector2(0.1, -2.9), new T.Vector2(0, -2.88)], 32), tendonM, whole); tendon.rotation.z = -Math.PI / 2;
  const sheath = new T.MeshPhysicalMaterial({ color: 0xf3d6cf, roughness: 0.5 }), fasG = new T.CylinderGeometry(0.105, 0.105, 0.08, 14).rotateZ(Math.PI / 2), fasP: number[][] = []; for (let a = -0.8; a <= 0.8; a += 0.23) for (let b = -0.8; b <= 0.8; b += 0.2) { const y = a + (Math.round(b / 0.2) % 2 ? 0.115 : 0), z = b; if (Math.hypot(y, z) < 0.6) fasP.push([y, z]); }
  const fasI = new T.InstancedMesh(fasG, mat(0x9a2433, { roughness: 0.55 }), fasP.length); fasP.forEach(([y, z], i) => fasI.setMatrixAt(i, new T.Matrix4().makeTranslation(0.82, y, z))); whole.add(fasI); mesh(new T.CircleGeometry(0.72, 48).rotateY(Math.PI / 2), sheath, whole, 0.805, 0, 0); whole.scale.setScalar(0.86);
  const fas = mesh(new T.CylinderGeometry(0.27, 0.27, 1.15, 36).rotateZ(Math.PI / 2), red, whole, 1.45, 0.05, 0.1); const fibP: number[][] = []; for (let a = -0.22; a <= 0.22; a += 0.075) for (let b = -0.22; b <= 0.22; b += 0.075) if (Math.hypot(a, b) < 0.22) fibP.push([a, b]);
  const fibI = new T.InstancedMesh(new T.CylinderGeometry(0.032, 0.032, 0.05, 8).rotateZ(Math.PI / 2), mat(0xe2707a), fibP.length); fibP.forEach(([y, z], i) => fibI.setMatrixAt(i, new T.Matrix4().makeTranslation(2.03, 0.05 + y, 0.1 + z))); whole.add(fibI); void fas;
  const striped = (rad: number, len: number, x0: number) => { const geo = new T.CylinderGeometry(rad, rad, len, 28, 220).rotateZ(Math.PI / 2); geo.setAttribute("color", new T.BufferAttribute(new Float32Array(geo.attributes.position.count * 3), 3)); mesh(geo, new T.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.45, sheen: 0.4 }), whole, x0 + len / 2, 0.08, 0.15); return { geo, x0: -len / 2 }; };
  const fibre = striped(0.13, 1.0, 2.05), myo = striped(0.06, 1.05, 3.05);
  const pullL = new Arrow(C.gold, 0.045, whole), pullR = new Arrow(C.gold, 0.045, whole);
  const band = new T.Color(), cI = new T.Color(0xf6c7c9), cA = new T.Color(0xa22c3c), cZ = new T.Color(0x3a1020), cH = new T.Color(0xd65a68);
  const stripe = (s: { geo: T.BufferGeometry; x0: number }, period: number, L: number) => { const p = s.geo.attributes.position, c = s.geo.attributes.color as T.BufferAttribute; for (let i = 0; i < p.count; i++) { const u = ((((p.getX(i) - s.x0) / period) % 1) + 1) % 1, d = Math.abs(u - 0.5) * L; // distance from the M line in micrometres
      if (d > L / 2 - 0.05) band.copy(cZ); else if (d < 0.03) band.copy(cZ); else if (d < THICK / 2) band.copy(d > L / 2 - THIN ? cA : cH); else band.copy(cI); c.setXYZ(i, band.r, band.g, band.b); } c.needsUpdate = true; };
  // ---- Two charts below: force over time, and the force a sarcomere can make at each length.
  const ft = new Plot(3.2, 1.25, [-1, 0], [0, 1.1]), fl = new Plot(3.2, 1.25, [1.4, 4.4], [0, 1.1]); ft.position.set(-1.9, -1.75, 0.3); fl.position.set(1.9, -1.75, 0.3); g.add(ft, fl);
  const NH = 200, hx = Float32Array.from({ length: NH }, (_, i) => -1 + i / (NH - 1)), hF = new Float32Array(NH), hC = new Float32Array(NH), lineF = ft.line(0xffd166, NH), lineC = ft.line(0x3fae63, NH);
  const cx: number[] = [], cy: number[] = []; for (let L = 1.4; L <= 4.4; L += 0.02) { cx.push(L); cy.push(forceAt(L)); } fl.line(0x8fc4ff, cx.length).set(cx, cy); const dotMax = fl.dot(0x8fc4ff, 0.05), dotNow = fl.dot(0xffd166, 0.065);
  st.label("Force over the last second", pin(ft, 0, 0.82, 0), show); st.label("Force at each sarcomere length", pin(fl, 0, 0.82, 0), show); st.label("calcium", pin(ft, -1.3, 0.1, 0), show, true).style.color = "#7dff9a"; st.label("force", pin(ft, -1.3, 0.42, 0), show, true).style.color = "#ffd166"; st.label("2.0 µm", pin(fl, -1.6 + (0.6 / 3) * 3.2, -0.78, 0), show, true); st.label("3.0 µm", pin(fl, -1.6 + (1.6 / 3) * 3.2, -0.78, 0), show, true); st.label("4.0 µm", pin(fl, -1.6 + (2.6 / 3) * 3.2, -0.78, 0), show, true);
  // Names.
  const inS = () => show() && view() === "sarcomere", inW = () => show() && view() === "muscle", zl = pin(sar, 0, 1.0, 0), thl = pin(sar, 0, 0.62, 0), thkl = pin(sar, -1.0, D + 0.05, 0), hdl = pin(sar, 0.9, -D - 0.1, 0.4), til = pin(sar, 0, 0.1, 0.62);
  st.label("Z disc", zl, inS); st.label("Thin filament (actin)", thl, inS); st.label("Thick filament (myosin)", thkl, inS); st.label("Myosin heads", hdl, inS); st.label("M line", pin(sar, 0, 0.8, 0), inS); st.label("Titin (a spring)", til, inS); st.label("Calcium", pin(sar, -0.7, -0.95, 0.2), () => inS() && ca > 0.3, true).style.color = "#7dff9a";
  st.label("Tendon", pin(whole, -3.75, 0.2, 0), inW); st.label("Muscle", pin(whole, -1.4, 0.85, 0), inW); st.label("Fascicle: a bundle of fibres", pin(whole, 1.3, 0.35, 0.1), inW); st.label("Muscle fibre: one long cell", pin(whole, 2.5, -0.35, 0.15), inW, true); st.label("Myofibril", pin(whole, 3.7, 0.2, 0.15), inW); const srl = pin(whole, 3.4, -0.1, 0.15); st.label("One sarcomere", srl, inW, true);
  // ---- The muscle's state. Time runs slowly so each signal can be seen.
  let vel = 0, L = get("length"), ca = 0, F = 0, ph = 0, spikes = 0, flash = 0, hi = 0, ht = 0, time = 0; const M4 = new T.Matrix4(), Q = new T.Quaternion(), X = V(1, 0, 0), dir = V(), sc = V(1, 1, 1), pos = V();
  const free = () => get<string>("hold") === "free", LOAD = 0.15;
  const place = () => { const hx2 = (L * S) / 2; zs[0].position.x = -hx2; zs[1].position.x = hx2; zl.position.x = hx2; thl.position.x = -hx2 + 0.5; til.position.x = Math.min(hx2 - 0.3, (hx2 + THICK * S / 2) / 2 + 0.3); let k = 0; for (const [y, z] of thin) { for (const sd of [-1, 1]) { Q.setFromAxisAngle(V(0, 1, 0), sd < 0 ? 0 : Math.PI); M4.compose(pos.set(sd * hx2, y, z + (sd < 0 ? 0.006 : -0.006)), Q, sc.set(1, 1, 1)); actI.setMatrixAt(k, M4); tropI.setMatrixAt(k, M4); k++; } } actI.instanceMatrix.needsUpdate = tropI.instanceMatrix.needsUpdate = true;
    k = 0; for (const [y, z] of thick) for (const sd of [-1, 1]) { const a = (THICK / 2) * S, len = Math.max(0.001, hx2 - a); Q.setFromAxisAngle(V(0, 1, 0), sd < 0 ? Math.PI : 0); M4.compose(pos.set(sd * a, y + 0.07, z), Q, sc.set(len, 1, 1)); titI.setMatrixAt(k++, M4); } titI.instanceMatrix.needsUpdate = true;
    const per = 0.21; stripe(myo, per, L); stripe(fibre, 0.1, L); srl.position.x = 3.05 + per * 2.5; };
  place(); const restart = () => { L = get("length"); place(); };
  const twitch = () => { ca += 1; spikes++; flash = 1; };
  return {
    frame(dt) {
      const real = dt, L0 = L; dt *= SLOW; time += dt; const rate = get("rate");
      // Up to 4 small steps a frame, so fast signals are not missed.
      const n = Math.max(1, Math.ceil(dt / 0.002)), h = dt / n; for (let i = 0; i < n; i++) { if (rate > 0) { ph += rate * h; if (ph >= 1) { ph -= 1; twitch(); } } ca -= (ca / 0.03) * h; const A = (ca * ca) / (ca * ca + 0.81), fmax = forceAt(L); const target = Math.min(1, (A / 0.93) * fmax); F += ((target - F) / (target > F ? 0.025 : 0.05)) * h;
        if (free()) { const Lset = get("length"); if (F > LOAD) L = Math.max(1.6, L - (6 * (F - LOAD)) / (F + 4 * LOAD) * h * (target > 0.05 ? 1 : 0)); else L += (Lset - L) * Math.min(1, 6 * h); } }
      if (dt > 0) { ht += dt; while (ht > 1 / (NH - 1)) { ht -= 1 / (NH - 1); hF.copyWithin(0, 1); hC.copyWithin(0, 1); hF[NH - 1] = free() ? Math.min(F, LOAD + 0.02 * F) : F; hC[NH - 1] = Math.min(1.05, ca / 4); } }
      lineF.set(hx, hF); lineC.set(hx, hC); dotMax(L, forceAt(L)); dotNow(L, free() ? Math.min(F, LOAD) : F); if (free() || dt === 0) place(); if (dt > 0) vel = (L0 - L) / dt;
      // Heads: they cycle only where they overlap a thin filament and calcium has opened the binding sites.
      const act = Math.min(1, (ca * ca) / (ca * ca + 0.81) / 0.93), tip = (L / 2 - THIN) * S; tropM.emissiveIntensity = act * 0.9; headM.emissiveIntensity = act * 0.25;
      for (let i = 0; i < heads.length; i++) { const hd = heads[i], reach = Math.abs(hd.x) >= tip; let lean = 0.08 * Math.sin(time * 9 + i);
        if (reach && act > 0.05) { hd.ph = (hd.ph + real * 1.4 * (0.4 + act)) % 1; const p = hd.ph; lean = p < 0.45 ? (p / 0.45) * 0.75 : 0.75 * (1 - (p - 0.45) / 0.55); if (hd.ph > 0.45 && Math.sin(i * 12.9898) * 0.5 + 0.5 > act) lean *= 0.3; }
        const toM = -Math.sign(hd.x); dir.set(toM * Math.sin(lean), hd.dy * Math.cos(lean), hd.dz * Math.cos(lean)); Q.setFromUnitVectors(X, dir); M4.compose(pos.set(hd.x, hd.y, hd.z), Q, sc.set(1, 1, 1)); headI.setMatrixAt(i, M4); }
      headI.instanceMatrix.needsUpdate = true;
      const nca = Math.round(NCA * Math.min(1, ca / 2.4)); caI.count = nca; for (let i = 0; i < nca; i++) { const c = caP[i]; M4.makeTranslation(c[0] * (L * S) / 2, c[2] * Math.cos(c[1] + time * 2 + c[3]), c[2] * Math.sin(c[1] + time * 2)); caI.setMatrixAt(i, M4); } caI.instanceMatrix.needsUpdate = true;
      flash = Math.max(0, flash - real * 4); const bulge = 1 + 0.12 * F; belly.scale.set(bulge, 1, bulge); const k = 0.6 + 2.0 * (free() ? Math.min(F, LOAD) : F); pullL.set(V(-4.15, 0, 0), V(-k * 0.5, 0, 0)); pullR.set(V(4.15, 0, 0), V(k * 0.5, 0, 0)); pullL.visible = view() === "muscle" && F > 0.03; pullR.visible = false;
      sar.visible = view() === "sarcomere"; whole.visible = view() === "muscle"; hi = F;
    },
    change(id) { if (id === "length" || id === "hold") restart(); if (id === "view") st.again(); },
    press(id) { if (id === "one") twitch(); },
    read() { const caM = 0.1 + 4 * Math.min(1, ca / 2.6); return [["Nerve signals", `${get("rate")} a second${spikes ? `, ${spikes} so far` : ""}`], ["Calcium inside", `about ${fix(caM, 1)} µM`], free() ? ["Load and speed", vel > 0.02 ? `shortening at ${fix(vel, 1)} µm a second` : L < get("length") - 0.01 ? `holding a ${Math.round(LOAD * 100)}% load, as short as it can go` : vel < -0.02 ? "being stretched back" : "resting"] : ["Force", `${Math.round(hi * 100)}% of the most it can make`], ["Sarcomere length", `${fix(L, 2)} µm`], ["Best possible at this length", `${Math.round(forceAt(L) * 100)}%`]]; },
  };
}
