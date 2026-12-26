import * as T from "three"; import { Stage, C, mat, mesh, fix, V, TAU } from "../stage"; import { pin, rng } from "./lungs"; import type { Get, Sim } from "../types";
/** A tube along a curve whose radius changes along its length, with a colour attribute to paint. Shared by other body models. */
export function taper(curve: T.Curve<T.Vector3>, seg: number, rs: number, rad: (u: number) => number) {
  const fr = curve.computeFrenetFrames(seg, false), n = (seg + 1) * (rs + 1), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3).fill(1), idx: number[] = [], p = V(), d = V();
  for (let i = 0; i <= seg; i++) { const u = i / seg; curve.getPointAt(u, p); const r = rad(u); for (let j = 0; j <= rs; j++) { const a = (j / rs) * TAU, k = i * (rs + 1) + j; d.copy(fr.normals[i]).multiplyScalar(Math.cos(a)).addScaledVector(fr.binormals[i], Math.sin(a)); d.toArray(nor, k * 3); p.clone().addScaledVector(d, r).toArray(pos, k * 3); if (i < seg && j < rs) idx.push(k, k + rs + 1, k + 1, k + 1, k + rs + 1, k + rs + 2); } }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(pos, 3)); g.setAttribute("normal", new T.BufferAttribute(nor, 3)); g.setAttribute("color", new T.BufferAttribute(col, 3)); g.setIndex(idx); return g;
}
// Greenwood's place map for the human cochlea: a sound of frequency f makes the membrane move most at a fraction x of the way from the tip (apex).
const GA = 165.4, Ga = 2.1, Gk = 0.88, LEN = 35; // Hz, per unit length, no unit, mm
const place = (f: number) => Math.log10(f / GA + Gk) / Ga, freqAt = (x: number) => GA * (10 ** (Ga * x) - Gk);
const NOTES = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
export default function (st: Stage, get: Get): Sim {
  const g = st.root, ear = new T.Group(), un = new T.Group(); g.add(ear, un); const R = rng(5);
  const hz = () => 20 * 2 ** get("oct"), fromBase = () => 1 - place(hz()); // 0 at the base (by the oval window), 1 at the apex
  const skin = new T.MeshPhysicalMaterial({ color: 0xdca98c, roughness: 0.55, sheen: 0.4, sheenColor: new T.Color(0xffd9c4) }), bone = mat(0xf1e4c8, { roughness: 0.5 }), glass = (c: number, o = 0.28) => new T.MeshPhysicalMaterial({ color: c, roughness: 0.25, transparent: true, opacity: o, depthWrite: false, side: T.DoubleSide });

  // Outer ear: a soft shape with a rolled rim (the helix), an inner ridge and a bowl (the concha) leading into the canal. It is turned so you can see its face.
  const pinna = new T.Group(); pinna.position.set(-3.0, 0.15, 0.2); pinna.rotation.y = -0.85; ear.add(pinna);
  const ol = [[0.1, -1.25], [0.5, -1.1], [0.72, -0.7], [0.86, -0.1], [0.9, 0.5], [0.75, 1.0], [0.4, 1.3], [-0.05, 1.32], [-0.4, 1.12], [-0.55, 0.78], [-0.5, 0.42], [-0.62, 0.1], [-0.56, -0.26], [-0.42, -0.62], [-0.26, -1.0]].map(([x, y]) => V(x, y, 0)), oc = new T.CatmullRomCurve3(ol, true, "centripetal"), sh = new T.Shape(oc.getSpacedPoints(90).map((p) => new T.Vector2(p.x, p.y)));
  mesh(new T.ExtrudeGeometry(sh, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.07, bevelSegments: 4, curveSegments: 12 }), skin, pinna, 0, 0, -0.05);
  const part = (pts: number[][], r: number) => mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(([x, y, z]) => V(x, y, z ?? 0.12))), 60, r, 12), skin, pinna);
  part([[0.55, -1.0], [0.8, -0.4], [0.86, 0.3], [0.72, 0.95], [0.4, 1.24], [-0.05, 1.26], [-0.38, 1.06], [-0.5, 0.72], [-0.36, 0.42], [-0.12, 0.3, 0.16]], 0.1);
  part([[0.25, -0.75], [0.42, -0.3], [0.5, 0.25], [0.42, 0.62], [0.12, 0.85]], 0.07); part([[0.48, 0.3], [0.2, 0.55, 0.1], [-0.1, 0.7, 0.08]], 0.05); part([[-0.5, -0.05, 0.14], [-0.42, -0.35, 0.16]], 0.09);
  mesh(new T.SphereGeometry(1, 32, 20), mat(0xb87c66, { roughness: 0.7 }), pinna, -0.06, -0.12, 0.08).scale.set(0.36, 0.4, 0.08);
  mesh(new T.SphereGeometry(1, 24, 16), skin, pinna, 0.12, -1.0, 0.06).scale.set(0.3, 0.26, 0.1);
  const mouth = V(-0.1, -0.15, 0.05); pinna.updateMatrixWorld(); pinna.localToWorld(mouth);

  // Ear canal, eardrum, the air-filled middle ear and the three smallest bones in the body.
  mesh(new T.TubeGeometry(new T.CatmullRomCurve3([mouth.clone(), V(-2.1, 0.0, 0.05), V(-1.2, 0.08, 0), V(-0.48, 0, 0)]), 40, 0.21, 20, false), glass(0xd88f7c, 0.35), ear).castShadow = false;
  const drum = mesh(new T.ConeGeometry(0.3, 0.09, 36, 1, true), glass(0xe2dcef, 0.75), ear, -0.43, 0, 0); drum.rotation.z = -Math.PI / 2 + 0.25; drum.castShadow = false;
  mesh(new T.SphereGeometry(1, 32, 20), glass(0x9fc4ff, 0.1), ear, 0.0, 0.25, 0).scale.set(0.55, 0.62, 0.4);
  mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(0.05, -0.3, 0), V(0.25, -1.0, 0.2), V(0.55, -1.75, 0.45)]), 24, 0.09, 12), glass(0xe58f8f, 0.45), ear).castShadow = false;
  const os = new T.Group(); ear.add(os); const t3 = (pts: number[][], r: number, to: T.Object3D) => mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(([x, y, z]) => V(x, y, z ?? 0))), 16, r, 10), bone, to);
  const mal = new T.Group(), inc = new T.Group(), sta = new T.Group(); os.add(mal, inc, sta); // malleus (hammer), incus (anvil), stapes (stirrup)
  mal.position.set(-0.27, 0.52, 0); inc.position.set(-0.12, 0.52, 0); t3([[-0.11, -0.54], [-0.06, -0.25], [0, -0.05]], 0.03, mal); mesh(new T.SphereGeometry(0.09, 20, 14), bone, mal); t3([[0, 0], [-0.05, 0.12]], 0.035, mal);
  mesh(new T.SphereGeometry(0.1, 20, 14), bone, inc).scale.set(1, 1.1, 0.9); t3([[0.04, 0.03], [0.2, 0.1]], 0.035, inc); t3([[0.02, 0], [0.12, -0.2], [0.14, -0.4], [0.22, -0.43]], 0.025, inc);
  sta.position.set(0.12, 0.09, 0); for (const z of [-0.07, 0.07]) t3([[0, 0, 0], [0.12, 0.02, z * 1.2], [0.28, 0, z]], 0.014, sta); mesh(new T.SphereGeometry(0.035, 12, 10), bone, sta); mesh(new T.SphereGeometry(1, 20, 12), bone, sta, 0.29, 0, 0).scale.set(0.025, 0.06, 0.11);

  // Inner ear: the vestibule, three balance canals, and the coiled cochlea (about two and a half turns).
  const shellM = mat(0xf3d6c4, { roughness: 0.45 }), vest = mesh(new T.SphereGeometry(0.17, 24, 16), shellM, ear, 0.6, 0.12, -0.02); vest.scale.set(1, 1.15, 0.9);
  const ring = (x: number, y: number, z: number, rx: number, ry: number) => { const o = mesh(new T.TorusGeometry(0.3, 0.042, 12, 48, TAU * 0.8), glass(0xf3d6c4, 0.95), ear, x, y, z); o.rotation.set(rx, ry, 0); };
  ring(0.82, 0.48, -0.02, 0, 0.5); ring(0.98, 0.32, -0.15, 0, -1.0); ring(0.88, 0.22, 0.08, Math.PI / 2, 0);
  const CC = V(1.02, -0.38, 0), coilPts: T.Vector3[] = []; for (let i = 0; i <= 120; i++) { const k = i / 120, th = 2.35 - k * 2.6 * TAU, r = 0.52 - 0.4 * k; coilPts.push(V(CC.x + r * Math.cos(th), CC.y + r * Math.sin(th), CC.z + 0.38 * k ** 0.8)); }
  const coilCurve = new T.CatmullRomCurve3([V(0.6, 0.02, -0.02), ...coilPts]), coilG = taper(coilCurve, 260, 16, (u) => 0.15 - 0.09 * u), coilM = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, emissive: 0xffffff, emissiveIntensity: 0 }); mesh(coilG, coilM, ear);
  mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(1.02, -0.38, 0.1), V(1.7, -0.2, -0.1), V(2.4, 0.05, -0.25), V(3.0, 0.2, -0.3)]), 30, 0.075, 12), mat(0xf3d36b, { roughness: 0.5 }), ear);
  const sig = new T.InstancedMesh(new T.SphereGeometry(0.045, 8, 6), new T.MeshBasicMaterial({ color: 0xfff3b0 }), 14), sigC = new T.CatmullRomCurve3([V(1.02, -0.38, 0.1), V(1.7, -0.2, -0.1), V(2.4, 0.05, -0.25), V(3.0, 0.2, -0.3)]), sigT = Array.from({ length: 14 }, (_, i) => i / 14); sig.frustumCulled = false; ear.add(sig);
  const waves = Array.from({ length: 5 }, () => { const o = mesh(new T.TorusGeometry(0.9, 0.025, 6, 40, Math.PI * 0.7), new T.MeshBasicMaterial({ color: C.sky, transparent: true, opacity: 0.6 }), ear); o.rotation.set(0, Math.PI / 2, Math.PI * 0.65); o.castShadow = false; return o; });

  // The cochlea unrolled: the basilar membrane is narrow and stiff at the base, wide and floppy at the apex.
  const NX = 160, NZ = 8, X0 = -3.2, XL = 7, wid = (t: number) => 0.3 + 1.05 * t, mg = new T.BufferGeometry(), mp = new Float32Array((NX + 1) * (NZ + 1) * 3), mc = new Float32Array(mp.length), mi: number[] = [];
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { const k = i * (NZ + 1) + j; mi.push(k, k + 1, k + NZ + 1, k + 1, k + NZ + 2, k + NZ + 1); }
  mg.setAttribute("position", new T.BufferAttribute(mp, 3)); mg.setAttribute("color", new T.BufferAttribute(mc, 3)); mg.setIndex(mi); const memb = mesh(mg, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, side: T.DoubleSide }), un); memb.frustumCulled = false;
  mesh(taper(new T.LineCurve3(V(X0 - 0.3, 0, 0), V(X0 + XL + 0.15, 0, 0)), 4, 40, (u) => 0.9 - 0.08 * u), glass(0x9fc4ff, 0.1), un).castShadow = false;
  const ovalW = mesh(new T.SphereGeometry(1, 20, 12), glass(0xe2dcef, 0.8), un, X0 - 0.33, 0.32, 0); ovalW.scale.set(0.03, 0.17, 0.2); const roundW = mesh(new T.SphereGeometry(1, 20, 12), glass(0xe2dcef, 0.8), un, X0 - 0.3, -0.36, 0); roundW.scale.set(0.03, 0.15, 0.15);
  const sta2 = new T.Group(); un.add(sta2); sta2.position.set(X0 - 0.95, 0.32, 0); for (const z of [-0.1, 0.1]) t3([[0, 0, 0], [0.3, 0.04, z * 1.2], [0.58, 0, z]], 0.02, sta2); mesh(new T.SphereGeometry(0.05, 12, 10), bone, sta2); mesh(new T.SphereGeometry(1, 20, 12), bone, sta2, 0.6, 0, 0).scale.set(0.035, 0.12, 0.2);
  const NH = 70, hair = new T.InstancedMesh(new T.CylinderGeometry(0.012, 0.012, 0.12, 5), new T.MeshBasicMaterial({ color: 0xffffff }), NH); hair.frustumCulled = false; un.add(hair);

  // Labels, and the marks of frequency along the unrolled membrane.
  const lb = (t: string, o: T.Object3D, v: string) => st.label(t, o, () => get<boolean>("labels") && get<string>("view") === v);
  lb("Outer ear", pin(ear, -3.25, 1.45, 0.3), "ear"); lb("Ear canal", pin(ear, -1.6, 0.3, 0), "ear"); lb("Eardrum", pin(ear, -0.55, -0.42, 0), "ear"); lb("Hammer, anvil, stirrup", pin(ear, -0.15, 0.82, 0), "ear"); lb("Balance canals", pin(ear, 0.95, 0.92, 0), "ear"); lb("Cochlea", pin(ear, 1.15, -0.95, 0.2), "ear"); lb("Hearing nerve, to the brain", pin(ear, 2.55, 0.35, -0.3), "ear"); lb("Tube to the throat", pin(ear, 0.55, -1.75, 0.45), "ear");
  lb("Stirrup pushes here", pin(un, X0 - 0.7, 0.55, 0), "unrolled"); lb("Base: narrow and stiff", pin(un, X0 + 0.3, -0.55, 0.4), "unrolled"); lb("Apex: wide and floppy", pin(un, X0 + XL - 0.4, -0.55, 0.5), "unrolled");
  for (const f of [16000, 4000, 1000, 250, 50]) { const t = 1 - place(f); st.label(f >= 1000 ? f / 1000 + " kHz" : f + " Hz", pin(un, X0 + XL * t, 0.02, 0.6), () => get<string>("view") === "unrolled"); }
  const setView = () => { const u = get<string>("view") === "unrolled"; ear.visible = !u; un.visible = u; if (u) st.view(-0.1, 6.0, 5.9, -0.15, -0.1, 0, 3, 16); else st.view(-0.6, 0.9, 8.6, -0.7, -0.1, 0, 3, 18); }; setView();
  const base = new T.Color(0xeeb3a3), hot = new T.Color(0xffd21f), cb = new T.Color(), m4 = new T.Matrix4(), P = V(), Q = new T.Quaternion(), S = V(1, 1, 1), up = V(0, 1, 0);
  const paintCoil = () => { const c = coilG.attributes.color as T.BufferAttribute, t0 = fromBase(); for (let i = 0; i <= 260; i++) { const u = i / 260, k = Math.exp(-(((u - 0.03 - t0 * 0.97) / 0.05) ** 2)); cb.copy(base).lerp(hot, k); for (let j = 0; j <= 16; j++) c.setXYZ(i * 17 + j, cb.r, cb.g, cb.b); } c.needsUpdate = true; };
  paintCoil(); let time = 0;
  const env = (t: number, t0: number) => (t < t0 ? Math.exp(-(((t0 - t) / 0.2) ** 2)) : Math.exp(-(((t - t0) / 0.035) ** 2))); // grows slowly, peaks, then dies away quickly
  const phase = (t: number, t0: number) => TAU * 3 * (t < t0 ? (t / t0) ** 2 : 1 + 2 * (t - t0) / t0);
  return {
    frame(dt) {
      time += dt; const amp = 0.03 + 0.3 * (get("loud") / 120), vf = 0.8 + get("oct") * 0.12, w = TAU * vf * time, t0 = fromBase(), on = get("loud") > 0;
      if (ear.visible) {
        const s = Math.sin(w) * amp; drum.position.x = -0.43 + s * 0.06; mal.rotation.z = s * 0.25; inc.rotation.z = s * 0.25; sta.position.x = 0.12 + s * 0.025;
        waves.forEach((o, i) => { const k = (time * 0.5 + i / 5) % 1; o.position.set(-5.4 + k * 2.2, 0.15, 0.4 + k * 0.1); (o.material as T.MeshBasicMaterial).opacity = on ? (0.15 + 0.6 * (get("loud") / 120)) * Math.sin(k * Math.PI) : 0; });
        const rate = on ? 0.15 + 0.6 * (get("loud") / 120) : 0; for (let i = 0; i < 14; i++) { sigT[i] = (sigT[i] + dt * rate) % 1; sigC.getPointAt(sigT[i], P); sig.setMatrixAt(i, m4.makeScale(on ? 1 : 0, on ? 1 : 0, on ? 1 : 0).setPosition(P)); } sig.instanceMatrix.needsUpdate = true;
      }
      if (un.visible) {
        for (let i = 0; i <= NX; i++) { const t = i / NX, e = env(t, t0), y = amp * 1.6 * e * Math.sin(w - phase(t, t0)), wd = wid(t); cb.set(0x8fb0e8).lerp(new T.Color(0xf0a7b8), t).lerp(hot, Math.min(1, e * 1.2)); for (let j = 0; j <= NZ; j++) { const v = j / NZ - 0.5, k = (i * (NZ + 1) + j) * 3; mp[k] = X0 + XL * t; mp[k + 1] = y * Math.cos(Math.PI * v); mp[k + 2] = v * wd; mc[k] = cb.r; mc[k + 1] = cb.g; mc[k + 2] = cb.b; } }
        mg.attributes.position.needsUpdate = true; mg.attributes.color.needsUpdate = true; mg.computeVertexNormals();
        for (let i = 0; i < NH; i++) { const t = (i + 0.5) / NH, e = env(t, t0), y = amp * 1.6 * e * Math.sin(w - phase(t, t0)); P.set(X0 + XL * t, y + 0.06, 0); hair.setMatrixAt(i, m4.compose(P, Q.setFromUnitVectors(up, up), S)); hair.setColorAt(i, cb.set(0x6a7598).lerp(hot, Math.min(1, e * 1.3))); } hair.instanceMatrix.needsUpdate = true; hair.instanceColor!.needsUpdate = true;
        const s = Math.sin(w) * amp; sta2.position.x = X0 - 0.95 + s * 0.08; ovalW.scale.x = 0.03 + Math.max(0, s) * 0.1; roundW.position.x = X0 - 0.3 - s * 0.08;
      }
    },
    change(id) { if (id === "view") setView(); if (id === "oct") paintCoil(); },
    read() { const f = hz(), d = fromBase() * LEN, db = get("loud"), pa = 20e-6 * 10 ** (db / 20), n = Math.round(12 * Math.log2(f / 440) + 69), x = 1e-11 * 10 ** (db / 20);
      const note = f >= 27.5 && f <= 4200 ? ", close to " + NOTES[n % 12] + (Math.floor(n / 12) - 1) + " on a piano" : f > 4200 ? ", above the top piano key" : ", below the lowest piano key";
      const safe = db < 85 ? "Safe to listen to for a long time" : db < 95 ? "Can harm hearing after hours" : db < 120 ? "Can harm hearing in minutes" : "Painful: harm can be almost instant";
      return [["Pitch", (f >= 1000 ? fix(f / 1000, 2) + " kHz" : Math.round(f) + " Hz") + note], ["Loudest place on the membrane", fix(d, 1) + " mm from the base, of about 35 mm"], ["Sound pressure", (pa < 0.01 ? fix(pa * 1e6, 0) + " µPa" : pa < 1 ? fix(pa * 1000, 1) + " mPa" : fix(pa, 1) + " Pa")], ["Eardrum moves roughly", x < 1e-9 ? fix(x * 1e12, 0) + " picometres" : x < 1e-6 ? fix(x * 1e9, 1) + " nanometres" : fix(x * 1e6, 1) + " micrometres"], ["Hearing safety", safe]]; },
  };
}
