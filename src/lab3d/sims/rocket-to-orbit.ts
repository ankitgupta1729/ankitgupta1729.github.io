import * as T from "three"; import { Stage, C, mat, metal, mesh, fix, V, TAU, Trail } from "../stage"; import type { Get, Sim } from "../types"; import LAND from "../land.json";
// A stylised two-stage launcher flies from the ground to a low circular orbit. The flight is worked out step by step in the plane of
// the orbit: the Earth's gravity (GM/r²), air drag from an exponential atmosphere, and engine thrust whose mass flow empties the tanks,
// so the speed gained obeys the rocket equation. The Earth's spin is left out. Stage sizes are round numbers for a medium launcher.
// Steering is deliberately simple: tip over gradually with height, then keep the climb rate small while speeding up sideways, and stop
// the engine once the sideways speed is enough for a circular orbit. In the "follow" view the rocket is drawn hugely enlarged and
// heights are squashed (logarithmically); in the "whole Earth" view distances are to scale.
const MU = 3.986004e14, RE = 6.371e6, G0 = 9.80665, HS = 8500, KM = 0.2 / 1000, RU = RE * KM, U = 17.5, H0 = 100, A0 = H0 / U, GMAX = 4;
type Stg = { dry: number; prop: number; F: number; isl: number; iv: number };
const TWO: Stg[] = [{ dry: 26e3, prop: 410e3, F: 7.6e6, isl: 283, iv: 312 }, { dry: 4e3, prop: 108e3, F: 0.93e6, isl: 348, iv: 348 }];
const ONE: Stg[] = [{ dry: 30e3, prop: 518e3, F: 8.53e6, isl: 283, iv: 312 }];
const FAIR = 1900;
// The Earth's map, drawn from the site's outline data. Rings that cross the 180° line are unwrapped and drawn on both sides, so no sliver runs round the globe.
export function globe(w = 2048) { const c = document.createElement("canvas"), hh = w / 2; c.width = w; c.height = hh; const x = c.getContext("2d")!, g = x.createLinearGradient(0, 0, 0, hh); g.addColorStop(0, "#5d8fd6"); g.addColorStop(0.5, "#2a62c4"); g.addColorStop(1, "#5d8fd6"); x.fillStyle = g; x.fillRect(0, 0, w, hh); x.fillStyle = "#6fae6a";
  for (const p of LAND as number[][][]) for (const off of [-w, 0, w]) { x.beginPath(); for (const r of p) { let last = r[0], sh = 0; for (let i = 0; i < r.length; i += 2) { if (i && Math.abs(r[i] - last) > 180) sh += r[i] < last ? 360 : -360; last = r[i]; x[i ? "lineTo" : "moveTo"](((r[i] + sh + 180) / 360) * w + off, ((90 - r[i + 1]) / 180) * hh); } x.closePath(); } x.fill("evenodd"); }
  x.globalCompositeOperation = "source-atop"; for (const [a, b] of [[0, 0.13], [1, 0.84]]) { const q = x.createLinearGradient(0, a * hh, 0, b * hh); q.addColorStop(0, "rgba(255,255,255,.95)"); q.addColorStop(0.6, "rgba(255,255,255,.75)"); q.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = q; x.fillRect(0, 0, w, hh); } const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
const vis = (h: number) => A0 * Math.log(1 + Math.max(0, h) / H0);
type Bit = { x: number; y: number; vx: number; vy: number; m: number; cda: number; o: T.Object3D; o0: T.Vector3; dir: T.Vector3; spin: number; side: number; t: number; trail?: Trail; down: boolean };
export default function (st: Stage, get: Get): Sim {
  const g = st.root; st.sun.position.set(-5, 12, 8);
  // The Earth, turned so that the launch site (about 5° N, on the coast) is on top and east points along +x.
  const earthG = new T.Group(); g.add(earthG);
  const earth = mesh(new T.SphereGeometry(RU, 256, 128), new T.MeshStandardMaterial({ map: globe(2048), color: 0xa9b6cc, roughness: 0.95, metalness: 0 }), earthG); earth.castShadow = false;
  { const lat = 5.2 * Math.PI / 180, pu = ((-52.8 + 180) / 360) * TAU, th = Math.PI / 2 - lat, s = V(-Math.cos(pu) * Math.sin(th), Math.cos(th), Math.sin(pu) * Math.sin(th)), e = V(Math.sin(pu), 0, Math.cos(pu)), z = V().crossVectors(e, s); earth.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(e, s, z).transpose()); }
  const cap = mesh(new T.SphereGeometry(RU + 0.03, 48, 6, 0, TAU, 0, 30 / RU), mat(0x5f8f55, { roughness: 0.95 }), earthG); cap.castShadow = false;
  const halo = new T.Mesh(new T.SphereGeometry(RU * 1.03, 96, 48), new T.ShaderMaterial({ side: T.BackSide, transparent: true, blending: T.AdditiveBlending, depthWrite: false, vertexShader: "varying vec3 vW,vC;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vC=(modelMatrix*vec4(0,0,0,1)).xyz;gl_Position=projectionMatrix*viewMatrix*w;}", fragmentShader: `uniform float uR,uH;varying vec3 vW,vC;void main(){vec3 d=normalize(vW-cameraPosition),oc=vC-cameraPosition;float t=dot(oc,d),q=t<0.?length(oc):sqrt(max(0.,dot(oc,oc)-t*t)),x=(q-uR)/uH,i=x<0.?0.:exp(-x*4.);gl_FragColor=vec4(vec3(.36,.62,1.)*i*1.25,1.);}`, uniforms: { uR: { value: RU }, uH: { value: RU * 0.03 } } })); earthG.add(halo);
  const skyU = { uTop: { value: new T.Color() }, uHor: { value: new T.Color() } }, skyD = new T.Mesh(new T.SphereGeometry(3000, 32, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: skyU, vertexShader: "varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "uniform vec3 uTop,uHor;varying vec3 vD;void main(){gl_FragColor=vec4(mix(uHor,uTop,pow(clamp(vD.y+.04,0.,1.),.45)),1.);}" })); skyD.renderOrder = -2; g.add(skyD);
  const sp: number[] = []; for (let i = 0; i < 1800; i++) { const v = V().randomDirection().multiplyScalar(5200); sp.push(v.x, v.y, v.z); } const sg = new T.BufferGeometry(); sg.setAttribute("position", new T.Float32BufferAttribute(sp, 3)); const starM = new T.PointsMaterial({ color: 0xc8d0ff, size: 1.6, sizeAttenuation: false, transparent: true }); g.add(new T.Points(sg, starM));
  // The pad and its tower, at rocket scale.
  const pad = new T.Group(); pad.position.y = RU + 0.03; earthG.add(pad);
  const conc = mat(0x9aa0aa, { roughness: 0.9 }), red = mat(0xc2473a, { roughness: 0.6, metalness: 0.3 });
  mesh(new T.CylinderGeometry(1.5, 1.7, 0.14, 48), conc, pad, 0, -0.07, 0); mesh(new T.CylinderGeometry(0.26, 0.3, 0.06, 32), mat(0x3a3f50), pad, 0, 0.03, 0);
  const tw = new T.Group(); tw.position.set(-0.56, 0, -0.56); tw.rotation.y = -Math.PI / 4; pad.add(tw); for (const [x, z] of [[-0.14, -0.14], [0.14, -0.14], [-0.14, 0.14], [0.14, 0.14]]) mesh(new T.BoxGeometry(0.035, 5.0, 0.035), red, tw, x, 2.5, z);
  const bars = new T.InstancedMesh(new T.BoxGeometry(0.28, 0.022, 0.022), red, 13 * 4); { const M = new T.Matrix4(), Q = new T.Quaternion(); let k = 0; for (let i = 0; i < 13; i++) for (let j = 0; j < 4; j++) { Q.setFromAxisAngle(V(0, 1, 0), (j * Math.PI) / 2); const o = V(0, 0, 0.14).applyQuaternion(Q); M.compose(V(o.x, 0.2 + i * 0.38, o.z), Q, V(1, 1, 1)); bars.setMatrixAt(k++, M); } } bars.castShadow = true; tw.add(bars);
  const armP = new T.Group(); armP.position.set(0.14, 3.7, 0); tw.add(armP); mesh(new T.BoxGeometry(0.46, 0.06, 0.08), red, armP, 0.23, 0, 0);
  // Liftoff steam, made of soft puffs that roll out along the ground.
  const NP = 70, puffs = new T.InstancedMesh(new T.IcosahedronGeometry(1, 2), new T.MeshStandardMaterial({ color: 0xe4e8ef, roughness: 1, transparent: true, opacity: 0.7, depthWrite: false }), NP); puffs.castShadow = false; pad.add(puffs);
  const pa = Array.from({ length: NP }, (_, i) => ({ a: (i % 2 ? -Math.PI / 4 : (3 * Math.PI) / 4) + (((i * 0.618) % 1) - 0.5) * 1.1, s: 0.6 + ((i * 37) % 10) / 10, t0: ((i * 0.37) % 1) * 4 }));
  // The rocket. Its stack stands with the engine bells at y = 0; rk turns it about its middle.
  const rk = new T.Group(); rk.position.set(0, 2.2, 0); g.add(rk); const stack = new T.Group(); rk.add(stack);
  const white = mat(0xf3f5f9, { roughness: 0.38, metalness: 0.05 }), dark = mat(0x2b3048, { roughness: 0.5, metalness: 0.3 }), blue = mat(C.blue, { roughness: 0.4 }), bell = metal(0x5b6070, { roughness: 0.35, side: T.DoubleSide });
  const nozzle = (s: number) => new T.LatheGeometry([[0.05, 0], [0.046, 0.04], [0.036, 0.09], [0.026, 0.13], [0.022, 0.15]].map(([r, y]) => new T.Vector2(r * s, y * s)), 28);
  const s1 = new T.Group(); stack.add(s1);
  mesh(new T.CylinderGeometry(0.16, 0.16, 2.5, 48), white, s1, 0, 1.4, 0); const inter = mesh(new T.CylinderGeometry(0.163, 0.163, 0.3, 48), dark, s1, 0, 2.8, 0); mesh(new T.CylinderGeometry(0.163, 0.163, 0.07, 48), blue, s1, 0, 2.2, 0); mesh(new T.CylinderGeometry(0.163, 0.163, 0.07, 48), blue, s1, 0, 0.55, 0);
  mesh(new T.CylinderGeometry(0.163, 0.15, 0.06, 48), dark, s1, 0, 0.15, 0);
  for (const [x, z] of [[0, 0], [0.095, 0], [-0.095, 0], [0, 0.095], [0, -0.095]]) mesh(nozzle(1), bell, s1, x, 0, z);
  const s2 = new T.Group(); stack.add(s2); mesh(new T.CylinderGeometry(0.16, 0.16, 0.6, 48), white, s2, 0, 3.25, 0); mesh(nozzle(1.9), bell, s2, 0, 2.66, 0); mesh(new T.CylinderGeometry(0.185, 0.16, 0.05, 48), dark, s2, 0, 3.575, 0);
  const sat = new T.Group(); sat.position.y = 3.6; s2.add(sat); const foil = metal(0xd9a441, { roughness: 0.28 }), cell = mat(0x23306e, { roughness: 0.25, metalness: 0.6 });
  mesh(new T.BoxGeometry(0.17, 0.22, 0.17), foil, sat, 0, 0.11, 0); mesh(new T.CylinderGeometry(0.0, 0.07, 0.05, 24), mat(0xe8e8ee), sat, 0, 0.26, 0);
  const wings = [1, -1].map((sd) => { const p = new T.Group(); p.position.set(0.085 * sd, 0.12, 0); sat.add(p); mesh(new T.BoxGeometry(0.42, 0.14, 0.01), cell, p, 0.22 * sd, 0, 0); return p; });
  const fprof: T.Vector2[] = [new T.Vector2(0.186, 3.6), new T.Vector2(0.186, 3.92)]; for (let i = 1; i <= 14; i++) { const u = i / 14; fprof.push(new T.Vector2(Math.max(0.012, 0.186 * Math.sqrt(1 - u * u)), 3.92 + 0.6 * u)); }
  const fairM = mat(0xf3f5f9, { roughness: 0.35, side: T.DoubleSide }), halves = [0, 1].map((i) => { const p = new T.Group(); stack.add(p); mesh(new T.LatheGeometry(fprof, 40, Math.PI * i, Math.PI), fairM, p); return p; });
  // Flames: an inner core and an outer glow, wider when the air is thin.
  // Flames and trail: lathes whose colour and transparency fade along their length.
  const plume = (len: number, rad: (u: number) => number, c0: number, c1: number, a0: number, a1: number, add = true) => { const n = 18, p: T.Vector2[] = []; for (let i = 0; i <= n; i++) p.push(new T.Vector2(Math.max(0.001, rad(i / n)), -(i / n) * len)); const geo = new T.LatheGeometry(p, 28), col: number[] = [], A = new T.Color(c0), B = new T.Color(c1), K = new T.Color(); for (let s = 0; s <= 28; s++) for (let i = 0; i <= n; i++) { const u = i / n; K.copy(A).lerp(B, u); col.push(K.r, K.g, K.b, a0 + (a1 - a0) * u); } geo.setAttribute("color", new T.Float32BufferAttribute(col, 4)); return new T.Mesh(geo, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: add ? T.AdditiveBlending : T.NormalBlending, depthWrite: false })); };
  const tear = (r: number) => (u: number) => r * (0.7 + 0.5 * Math.sin(Math.min(1, u * 3) * Math.PI * 0.5)) * (1 - u) ** 0.8;
  const f1 = new T.Group(); f1.position.y = 0.01; s1.add(f1); f1.add(plume(1.9, tear(0.21), 0xffc070, 0xff4a10, 0.55, 0), plume(0.7, tear(0.13), 0xfff4d8, 0xffa040, 0.8, 0.1));
  const smokeT = plume(16, (u) => 0.22 + 1.6 * u, 0xe6e9ef, 0xc9ced8, 0.0, 0.0, false); smokeT.position.y = -0.9; f1.add(smokeT); { const c = smokeT.geometry.attributes.color as T.BufferAttribute; for (let i = 0; i < c.count; i++) { const u = (i % 19) / 18; c.setW(i, 0.5 * Math.min(1, u * 6) * (1 - u)); } }
  const f2 = new T.Group(); f2.position.y = 2.66; s2.add(f2); f2.add(plume(1.2, tear(0.1), 0xd8e4ff, 0x5a7cff, 0.5, 0), plume(0.45, tear(0.055), 0xffffff, 0xb0c4ff, 0.8, 0.1));
  const light = new T.PointLight(0xffb070, 0, 9, 1.4); light.position.y = -0.4; stack.add(light);
  // The whole-Earth view: a marker for the rocket and the paths, to scale.
  const glowT = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 64; const x = cv.getContext("2d")!, q = x.createRadialGradient(32, 32, 2, 32, 32, 32); q.addColorStop(0, "rgba(255,240,200,1)"); q.addColorStop(0.3, "rgba(255,190,90,.6)"); q.addColorStop(1, "rgba(255,150,60,0)"); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(cv); })();
  const mark = new T.Sprite(new T.SpriteMaterial({ map: glowT, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); mark.scale.setScalar(90); earthG.add(mark);
  const path = new Trail(900, C.gold, earthG); let s1pathOn = false; const s1pathT = new Trail(400, C.coral, earthG);
  const on = () => get<boolean>("labels"), near = () => get<string>("view") === "near";
  const at = (o: T.Object3D, x: number, y: number, z = 0) => { const a = new T.Object3D(); a.position.set(x, y, z); o.add(a); return a; };
  const lab1 = at(s1, 0.17, 1.4), lab2 = at(s2, 0.17, 3.2), labF = at(halves[0], 0.19, 4.1), labS = at(sat, 0.1, 0.25), labE = at(s1, 0.12, -0.05), labT = at(tw, 0, 5.05);
  let ph = "pad", s1On = true, fairOn = true; const bits: Bit[] = [];
  st.label("First stage", lab1, () => on() && near() && s1On && ph !== "pad"); st.label("Second stage", lab2, () => on() && near()); st.label("Nose fairing, shields the satellite", labF, () => on() && near() && fairOn); st.label("Satellite", labS, () => on() && near() && !fairOn); st.label("Engines", labE, () => on() && near() && s1On); st.label("Launch tower", labT, () => on() && near() && pad.visible && h < 300);
  st.label("Launch site", pad, () => on() && !near()); st.label("Rocket", mark, () => on() && !near()); const fallL = new T.Object3D(); earthG.add(fallL); st.label("First stage falls back", fallL, () => on() && !near() && s1pathOn);
  // Flight state, in metres and seconds, Earth's centre at the origin, launch site on +y.
  let S = TWO, si = 0, prop = 0, fair = FAIR, x = 0, y = RE, vx = 0, vy = 0, t = -4, h = 0, coast = 0, theta = 0, pc = 2.2, aNow = 0, maxQ = 0, qNow = 0, maxG = 0, tick = 0, msg = "";
  const mass = () => { let m = get("payload") * 1000 + fair + S[si].dry + prop; for (let i = si + 1; i < S.length; i++) m += S[i].dry + S[i].prop; return m; };
  const reset = () => {
    S = get<string>("stages") === "two" ? TWO : ONE; inter.material = S.length === 2 ? dark : white; si = 0; prop = S[0].prop; fair = FAIR; x = 0; y = RE; vx = vy = 0; t = -4; h = 0; coast = 0; theta = 0; pc = 2.2; ph = "pad"; aNow = 0; maxQ = 0; maxG = 0; msg = "";
    s1On = fairOn = true; stack.add(s1); halves.forEach((p) => { stack.add(p); p.position.set(0, 0, 0); p.rotation.set(0, 0, 0); }); bits.length = 0; path.wipe(); s1pathT.wipe(); s1pathOn = false; wings.forEach((w, i) => (w.rotation.z = (i ? -1 : 1) * Math.PI / 2));
  };
  const drop = (o: T.Object3D, m: number, cda: number, side: number, trail?: Trail) => { const w = V(); o.getWorldPosition(w); g.attach(o); bits.push({ x, y, vx, vy, m, cda, o, o0: w.sub(rk.position), dir: V(Math.cos(theta), -Math.sin(theta), 0), spin: (side || 1) * 0.6, side, t: 0, trail, down: false }); };
  const step = (dt: number) => {
    const r = Math.hypot(x, y), ux = x / r, uy = y / r, ex = uy, ey = -ux, vr = vx * ux + vy * uy, vh = vx * ex + vy * ey, v = Math.hypot(vx, vy); h = r - RE;
    const rho = 1.225 * Math.exp(-h / HS), pr = Math.exp(-h / HS), m = mass(); let ax = (-MU * x) / r ** 3, ay = (-MU * y) / r ** 3; qNow = 0.5 * rho * v * v; if (ph !== "orbit") maxQ = Math.max(maxQ, qNow);
    if (v > 1) { const D = qNow * 0.3 * 10.8; ax -= (D * vx) / v / m; ay -= (D * vy) / v / m; }
    aNow = 0;
    if (ph === "burn") {
      const s = S[si], md = s.F / (s.isl * G0), F = md * (s.isl + (s.iv - s.isl) * (1 - pr)) * G0, thr = Math.min(1, (GMAX * G0 * m) / F), aT = (F * thr) / m; aNow = aT; maxG = Math.max(maxG, aT / G0);
      const hold = si > 0 || (S.length === 1 && h > 65e3 && Math.atan2(vr, vh) < 0.61);
      let dx: number, dy: number;
      if (!hold) { const a = Math.min(70, 90 * Math.sqrt(Math.max(0, h - 500) / 150e3)) * Math.PI / 180; dx = ux * Math.cos(a) + ex * Math.sin(a); dy = uy * Math.cos(a) + ey * Math.sin(a); }
      else { const sg = Math.max(-0.15, Math.min(0.9, (-vr / 60 + MU / r / r - (vh * vh) / r) / aT)), cg = Math.sqrt(1 - sg * sg); dx = ux * sg + ex * cg; dy = uy * sg + ey * cg; }
      theta = Math.atan2(dx * ex + dy * ey, dx * ux + dy * uy); ax += aT * dx; ay += aT * dy; prop -= md * thr * dt;
      if (fair && h > 110e3) { fair = 0; fairOn = false; halves.forEach((p, i) => drop(p, FAIR / 2, 12, i ? -1 : 1)); }
      if ((si > 0 || S.length === 1) && vh >= Math.sqrt(MU / r)) { ph = "orbit"; prop = Math.max(0, prop); msg = "engine off: in orbit"; }
      else if (prop <= 0) { prop = 0; if (si < S.length - 1) { ph = "coast"; coast = 3; s1On = false; s1pathOn = true; drop(s1, S[0].dry, 30, 0, s1pathT); si++; prop = S[si].prop; } else { ph = "out"; msg = "out of propellant"; } }
    } else if (ph === "coast") { coast -= dt; theta = Math.atan2(vh, vr); if (coast <= 0) ph = "burn"; }
    else theta = Math.atan2(vh, vr);
    vx += ax * dt; vy += ay * dt; x += vx * dt; y += vy * dt; t += dt;
    if (Math.hypot(x, y) < RE && ph !== "pad") { ph = "down"; const k = RE / Math.hypot(x, y); x *= k; y *= k; vx = vy = 0; msg = "came down " + Math.round(Math.atan2(x, y) * RE / 1000).toLocaleString("en") + " km from the launch site"; }
  };
  const stepBit = (b: Bit, dt: number) => { if (b.down) return; const r = Math.hypot(b.x, b.y), hh = r - RE, v = Math.hypot(b.vx, b.vy); let ax = (-MU * b.x) / r ** 3, ay = (-MU * b.y) / r ** 3; if (v > 1) { const D = 0.5 * 1.225 * Math.exp(-hh / HS) * v * v * b.cda; ax -= (D * b.vx) / v / b.m; ay -= (D * b.vy) / v / b.m; } b.vx += ax * dt; b.vy += ay * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.t += dt; if (Math.hypot(b.x, b.y) < RE) b.down = true; };
  const place = (dt: number) => {
    const r = Math.hypot(x, y), phi = Math.atan2(x, y), ux = x / r, uy = y / r, ex = uy, ey = -ux, nv = near();
    rk.visible = nv; mark.visible = !nv; mark.position.set(r * KM * ux, r * KM * uy, 0); pad.visible = nv ? h < 20000 : true;
    if (nv) { earthG.position.set(0, -vis(h) - RU, 0); earthG.rotation.z = phi; } else { earthG.position.set(0, 0, 0); earthG.rotation.z = 0; }
    const sky = Math.exp(-h / 9000) ** 0.35; skyD.visible = nv; skyU.uTop.value.setRGB(0.01 + 0.17 * sky, 0.014 + 0.36 * sky, 0.04 + 0.78 * sky, T.SRGBColorSpace); skyU.uHor.value.setRGB(0.02 + 0.68 * sky ** 0.6, 0.03 + 0.8 * sky ** 0.6, 0.08 + 0.87 * sky ** 0.6, T.SRGBColorSpace); (st.scene.background as T.Color).setRGB(0.012 + (0.33 - 0.012) * sky, 0.016 + (0.55 - 0.016) * sky, 0.05 + (0.86 - 0.05) * sky, T.SRGBColorSpace); if (!nv) (st.scene.background as T.Color).setRGB(0.008, 0.01, 0.03);
    path.visible = !nv; s1pathT.visible = !nv && s1pathOn;
    starM.opacity = nv ? Math.min(1, Math.max(0, (h - 25e3) / 40e3)) : 1; halo.visible = !nv || h > 50e3; st.scene.environmentIntensity = 0.42;
    rk.rotation.z = -theta; const target = s1On ? 2.2 : fairOn ? 3.45 : 3.15; pc += (target - pc) * Math.min(1, dt * 1.5); stack.position.y = -pc;
    const burning = ph === "burn" || (ph === "pad" && t > -1.2), pr = Math.exp(-h / HS), flick = 0.93 + 0.07 * Math.sin(t * 61) * Math.sin(t * 23), grow = ph === "pad" ? Math.min(1, (t + 1.2) / 0.8) : 1;
    f1.visible = s1On && burning && si === 0; f1.scale.set((1 + 2.2 * (1 - pr)) * flick, (1 + 0.8 * (1 - pr)) * flick * grow, (1 + 2.2 * (1 - pr)) * flick); smokeT.visible = h < 40e3; (smokeT.material as T.MeshBasicMaterial).opacity = pr ** 0.7 * Math.min(1, Math.max(0, t) / 4);
    f2.visible = si === 1 && ph === "burn"; f2.scale.set((1.6 + 0.2 * flick), 1.4 * flick, 1.6 + 0.2 * flick); light.intensity = f1.visible ? 30 : f2.visible ? 6 : 0;
    // Steam: puffs spread out from the pad in the first seconds and fade.
    const M = new T.Matrix4(), Q = new T.Quaternion(); pa.forEach((p, i) => { const age = t + 1.2 - p.t0; let sc = 0, R = 0; if (age > 0 && age < 9) { R = 0.3 + p.s * 1.3 * Math.sqrt(age); sc = (0.1 + 0.13 * age) * Math.min(1, (9 - age) / 3); } M.compose(V(Math.cos(p.a) * R, sc * 0.6, Math.sin(p.a) * R), Q, V(sc, sc * 0.75, sc)); puffs.setMatrixAt(i, M); }); puffs.instanceMatrix.needsUpdate = true;
    armP.rotation.y = ph === "pad" ? -Math.min(1.3, Math.max(0, t + 3.2) * 0.9) : -1.3;
    if (!fairOn && ph === "orbit") wings.forEach((w) => (w.rotation.z -= w.rotation.z * Math.min(1, dt * 0.8)));
    for (const b of bits) { const dx = b.x - x, dy = b.y - y, loc = V((dx * ex + dy * ey) / U, (dx * ux + dy * uy) / U, 0).addScaledVector(b.dir, (b.side * b.t * 2) / U); b.o.position.copy(rk.position).add(b.o0).add(loc); b.o.rotation.z += b.spin * dt * 0.3; b.o.rotation.x += b.side * dt * 0.2; b.o.visible = nv && loc.length() < 60; }
    const fb = bits.find((b) => b.trail); if (fb) fallL.position.set(fb.x * KM, fb.y * KM, 0);
  };
  reset(); place(0);
  const setView = () => { if (near()) { st.view(5.6, 2.6, 9.4, 0, 2.0, 0, 3, 40); st.camera.near = 0.05; st.camera.far = 6500; } else { st.view(1500, 3200, 2500, 0, 300, 0, 1700, 9000); st.camera.near = 20; st.camera.far = 30000; } st.camera.updateProjectionMatrix(); };
  setView();
  const clock = (s: number) => { const a = Math.abs(Math.round(s)); return (s < 0 ? "T−" : "T+") + (a >= 60 ? Math.floor(a / 60) + " min " : "") + (a % 60) + " s"; };
  return {
    frame(dt) {
      if (dt) { let left = dt * get("pace"); while (left > 1e-9) { const big = ph === "orbit" || ph === "out" ? 1 : 0.1, d = Math.min(left, big); if (ph === "pad") { t += d; if (t >= 0) { t = 0; ph = "burn"; } } else if (ph !== "down") step(d); else t += d; for (const b of bits) stepBit(b, d); left -= d; tick += d; if (tick > (ph === "orbit" || ph === "out" ? 15 : 1.5)) { tick = 0; if (ph !== "pad" && ph !== "down") path.add(V(x * KM, y * KM, 0)); const fb = bits.find((b) => b.trail && !b.down); if (fb) fb.trail!.add(V(fb.x * KM, fb.y * KM, 0)); } } }
      h = Math.hypot(x, y) - RE; place(dt);
    },
    change(id) { if (id === "payload" || id === "stages") { reset(); place(0); } if (id === "view") { setView(); place(0); } },
    press(id) { if (id === "again") { reset(); place(0); } },
    read() {
      const r = Math.hypot(x, y), v = Math.hypot(vx, vy), vc = Math.sqrt(MU / r), E = (v * v) / 2 - MU / r, hh = x * vy - y * vx;
      let dv = 0; { let above = get("payload") * 1000 + fair; for (let i = S.length - 1; i >= si; i--) { const p = i === si ? prop : S[i].prop, m0 = above + S[i].dry + p; dv += S[i].iv * G0 * Math.log(m0 / (m0 - p)); above = m0; } }
      const doing = ph === "pad" ? "on the pad" : ph === "burn" ? (si === 0 ? (S.length === 2 ? "first stage firing" : "engines firing") : "second stage firing") : ph === "coast" ? "stages separating" : ph === "orbit" ? "coasting in orbit" : ph === "down" ? "flight over" : "engines off";
      let pathS = "";
      if (ph === "pad") pathS = "waiting for liftoff";
      else if (ph === "down") pathS = msg;
      else if (E >= 0) pathS = "escaping the Earth";
      else { const a = -MU / (2 * E), e = Math.sqrt(Math.max(0, 1 + (2 * E * hh * hh) / MU / MU)), rp = a * (1 - e) - RE, ra = a * (1 + e) - RE; pathS = rp > 120e3 ? "orbit " + Math.round(rp / 1000) + " × " + Math.round(ra / 1000) + " km, " + Math.round((TAU * Math.sqrt(a ** 3 / MU)) / 60) + " min a lap" : ph === "burn" || ph === "coast" ? "would fall back if the engines stopped now" : "falling back to Earth"; }
      return [["Mission time", clock(t) + ", " + doing], ["Height", h < 10000 ? fix(h / 1000, 2) + " km" : Math.round(h / 1000) + " km"], ["Speed, and sideways speed an orbit here needs", fix(v / 1000, 2) + " km/s, needs " + fix(vc / 1000, 2) + " km/s"], ["Push left in the tanks, by the rocket equation", fix(dv / 1000, 2) + " km/s" + (aNow ? ", accelerating at " + fix(aNow / G0, 1) + " g" : "")], ["Path", pathS]];
    },
  };
}
