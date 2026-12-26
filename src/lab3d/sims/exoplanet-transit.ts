import * as T from "three"; import { Stage, C, fix, V, TAU } from "../stage"; import type { Get, Sim } from "../types";
// A planet passes in front of a Sun-like star, as seen by a telescope far away along +z. The light curve comes from the true sizes and
// orbit: the planet's disc is laid over the star's disc, which is brighter in the middle (quadratic limb darkening, u1 = 0.44, u2 = 0.23,
// about right for the Sun in visible light), and the hidden light is added up point by point. Sizes are true; orbit sizes are squashed,
// so the scene's angle is stretched near the transit to stay in step with the real crossing.
const ZR = 3.2, DC = 15.6, PAR = DC / (DC - ZR), RSUN = 696000, U1 = 0.44, U2 = 0.23, RS = 2;
const PL: Record<string, { name: string; k: number; P: number; aR: number; rd: number; km: number }> = {
  earth: { name: "Earth", k: 6371 / RSUN, P: 365.25, aR: 215.0, rd: 6, km: 6371 },
  jupiter: { name: "Jupiter", k: 69911 / RSUN, P: 4332.6, aR: 1118, rd: 7, km: 69911 },
  hot: { name: "A hot Jupiter", k: (1.3 * 69911) / RSUN, P: 3.5, aR: 9.7, rd: 4.2, km: 1.3 * 69911 },
};
const SFS = `uniform float uLimb, uT; varying vec3 vN, vV, vO; float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){ float mu=clamp(dot(normalize(vN),normalize(vV)),0.,1.); float I=mix(1.,1.-${U1}*(1.-mu)-${U2}*(1.-mu)*(1.-mu),uLimb); float g=n3(vO*40.+uT*.2)*.5+n3(vO*90.-uT*.3)*.5; vec3 c=mix(vec3(1.,.5,.2),vec3(1.,.96,.86),clamp(I*1.25-.25,0.,1.))*I*(.95+.07*g); gl_FragColor=vec4(c*1.2,1.); }`;
const SVS = `varying vec3 vN, vV, vO; void main(){ vO=position; vN=normalMatrix*normal; vec4 mv=modelViewMatrix*vec4(position,1.); vV=-mv.xyz; gl_Position=projectionMatrix*mv; }`;
const bands = (cols: string[]) => { const cv = document.createElement("canvas"); cv.width = 8; cv.height = 128; const x = cv.getContext("2d")!; for (let i = 0; i < 128; i++) { x.fillStyle = cols[Math.floor((Math.sin(i * 0.31) * 0.5 + 0.5 + Math.sin(i * 0.11) * 0.3) * cols.length * 0.77) % cols.length]; x.fillRect(0, i, 8, 1); } const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; return t; };
export default function (st: Stage, get: Get): Sim {
  st.view(2.2, 2.0, 15.5, 0, -0.9, 0, 4, 34); const g = st.root; st.scene.background = new T.Color(0x03040c); st.sun.intensity = 0; st.scene.environmentIntensity = 0.05;
  const light = new T.PointLight(0xfff1dd, 60, 0, 1.6); g.add(light);
  const su = { uLimb: { value: 1 }, uT: { value: 0 } }, star = new T.Mesh(new T.SphereGeometry(RS, 96, 64), new T.ShaderMaterial({ uniforms: su, vertexShader: SVS, fragmentShader: SFS, toneMapped: false })); g.add(star);
  const glowT = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 128; const x = cv.getContext("2d")!, q = x.createRadialGradient(64, 64, 20, 64, 64, 64); q.addColorStop(0, "rgba(255,200,120,.35)"); q.addColorStop(0.5, "rgba(255,170,90,.08)"); q.addColorStop(1, "rgba(255,150,80,0)"); x.fillStyle = q; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(cv); })();
  const glow = new T.Sprite(new T.SpriteMaterial({ map: glowT, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); glow.scale.setScalar(RS * 3.3); g.add(glow);
  // Background stars.
  const sp: number[] = []; for (let i = 0; i < 900; i++) { const v = V().randomDirection().multiplyScalar(60 + Math.random() * 30); sp.push(v.x, v.y, v.z); } const sg = new T.BufferGeometry(); sg.setAttribute("position", new T.Float32BufferAttribute(sp, 3)); g.add(new T.Points(sg, new T.PointsMaterial({ color: 0xaab4ff, size: 0.18 })));
  const planet = new T.Mesh(new T.SphereGeometry(1, 48, 32), new T.MeshStandardMaterial({ roughness: 0.8 })); g.add(planet);
  const mats: Record<string, T.MeshStandardMaterial> = { earth: new T.MeshStandardMaterial({ color: 0x3f7fe0, roughness: 0.6 }), jupiter: new T.MeshStandardMaterial({ map: bands(["#d9b98f", "#c08a5a", "#efe0c4", "#a8744c", "#e6cfa8"]), roughness: 0.8 }), hot: new T.MeshStandardMaterial({ map: bands(["#5a2a24", "#7a3a2a", "#3d1d1d", "#8f4a30"]), roughness: 0.8, emissive: 0x551a08, emissiveIntensity: 0.6 }) };
  const ringT = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 64; const x = cv.getContext("2d")!; x.strokeStyle = "rgba(124,199,255,.9)"; x.lineWidth = 3; x.beginPath(); x.arc(32, 32, 26, 0, TAU); x.stroke(); return new T.CanvasTexture(cv); })();
  const mark = new T.Sprite(new T.SpriteMaterial({ map: ringT, transparent: true, depthWrite: false, depthTest: false })); mark.scale.setScalar(0.42); g.add(mark);
  const orbit = new T.Line(new T.BufferGeometry().setFromPoints(Array.from({ length: 241 }, () => V())), new T.LineBasicMaterial({ color: 0x5b74ff, transparent: true, opacity: 0.45 })); g.add(orbit);
  // The telescope's record, on a panel under the star.
  const board = new T.Group(); board.position.set(0, -4.3, 1.5); board.lookAt(2.2, 2.0, 15.5); g.add(board); const PX = 0, PY = 0, PZ = 0, PW = 9.6, PH = 2.3, panel = new T.Mesh(new T.PlaneGeometry(PW + 0.6, PH + 0.7), new T.MeshBasicMaterial({ color: 0x0d1232, transparent: true, opacity: 0.88 })); panel.position.set(PX, PY, PZ - 0.01); board.add(panel);
  const NC = 260, model = new T.Line(new T.BufferGeometry().setFromPoints(Array.from({ length: NC }, () => V())), new T.LineBasicMaterial({ color: 0x5664a8 })), live = new T.Line(new T.BufferGeometry().setFromPoints(Array.from({ length: NC }, () => V())), new T.LineBasicMaterial({ color: C.gold })); board.add(model, live);
  const dot = new T.Mesh(new T.SphereGeometry(0.07, 16, 10), new T.MeshBasicMaterial({ color: C.gold })); board.add(dot);
  const tag = new T.Object3D(); tag.position.set(PX - PW / 2 + 1.4, PY + PH / 2 + 0.2, PZ); board.add(tag); const tag2 = new T.Object3D(); tag2.position.set(PX, PY - PH / 2 - 0.15, PZ); board.add(tag2);
  const on = () => get<boolean>("labels"); const pl = st.label("", planet, on); st.label("Star like the Sun", glow, on); const lt = st.label("", tag, on), lx = st.label("", tag2, on);
  let pd = 0.35, depth = 0, lastIn = false, tSun = 0; const liveF: number[] = [];
  const pick = () => PL[get<string>("planet")], b = () => get("b");
  // Light hidden by a planet of radius k (in star radii) at distance d from the star's centre, as a fraction of all the light.
  const total = Math.PI * (1 - U1 / 3 - U2 / 6), I = (r2: number) => { if (r2 >= 1) return 0; const m = 1 - Math.sqrt(1 - r2); return get<boolean>("limb") ? 1 - U1 * m - U2 * m * m : 1; };
  const hidden = (d: number, k: number) => { if (d >= 1 + k) return 0; const n = 14, m = 36; let s = 0; for (let i = 0; i < n; i++) { const rr = ((i + 0.5) / n) * k, ar = (2 * Math.PI * rr * k) / n / m; for (let j = 0; j < m; j++) { const a = (j / m) * TAU, x = d + rr * Math.cos(a), y = rr * Math.sin(a); s += I(x * x + y * y) * ar; } } return s / (get<boolean>("limb") ? total : Math.PI); };
  const win = () => { const p = pick(); return 1.6 * Math.asin(Math.min(1, (1 + p.k) / p.aR)); }, wind = () => { const p = pick(); return 1.6 * Math.asin(Math.min(0.95, (1 + p.k) * RS / (p.rd * PAR))); };
  const toTrue = (phd: number) => { const W = win(), Wd = wind(), s = Math.sign(phd), x = Math.abs(phd); return x < Wd ? (phd * W) / Wd : s * (W + ((x - Wd) * (Math.PI - W)) / (Math.PI - Wd)); };
  const flux = (th: number) => { const p = pick(); if (Math.cos(th) <= 0) return 1; const X = p.aR * Math.sin(th); return 1 - hidden(Math.hypot(X, b()), p.k); };
  const gx = (th: number) => PX - PW / 2 + ((th / win() + 1) / 2) * PW;
  let scale = 1; const gy = (f: number) => PY + PH / 2 - 0.25 - ((1 - f) / scale) * (PH - 0.5);
  const build = () => {
    const p = pick(); planet.material = mats[get<string>("planet")]; planet.scale.setScalar(p.k * RS); mark.visible = p.k < 0.05; su.uLimb.value = +get<boolean>("limb");
    const y0 = (b() * RS) / PAR, zr = ZR, op = orbit.geometry.attributes.position as T.BufferAttribute; for (let i = 0; i <= 240; i++) { const a = (i / 240) * TAU; op.setXYZ(i, p.rd * Math.sin(a), y0 * Math.cos(a), zr * Math.cos(a)); } op.needsUpdate = true;
    const W = win(), f0 = 1 - hidden(0, p.k); let lo = 1; const mp = model.geometry.attributes.position as T.BufferAttribute, fs: number[] = []; for (let i = 0; i < NC; i++) { const f = flux(-W + (2 * W * i) / (NC - 1)); fs.push(f); lo = Math.min(lo, f); }
    scale = Math.max(1 - Math.min(lo, f0), 1e-6) * 1.25; fs.forEach((f, i) => mp.setXYZ(i, gx(-W + (2 * W * i) / (NC - 1)), gy(f), PZ)); mp.needsUpdate = true; model.geometry.computeBoundingSphere();
    lt.textContent = "Telescope: brightness of the star"; const hrs = ((W / TAU) * p.P * 24); lx.textContent = "Time: " + (hrs > 48 ? fix(hrs / 24, 1) + " days" : fix(hrs, 1) + " hours") + " either side of the middle";
    liveF.length = 0; depth = 0;
  };
  const place = () => { const p = pick(), th = toTrue(pd), y0 = (b() * RS) / PAR, zr = ZR; planet.position.set(p.rd * Math.sin(pd), y0 * Math.cos(pd), zr * Math.cos(pd)); planet.rotation.y += 0.01; mark.position.copy(planet.position); pl.textContent = p.name;
    const f = flux(th), W = win(), inW = Math.abs(th) < W && Math.cos(th) > 0; if (inW) { if (!lastIn) { liveF.length = 0; } liveF.push(th, f); if (1 - f > depth) depth = 1 - f; } lastIn = inW;
    const lp = live.geometry.attributes.position as T.BufferAttribute, n = Math.min(NC, liveF.length / 2), off = liveF.length / 2 - n; for (let i = 0; i < NC; i++) { const j = Math.min(i, n - 1) + off; if (n > 0) lp.setXYZ(i, gx(liveF[j * 2]), gy(liveF[j * 2 + 1]), PZ + 0.01); } lp.needsUpdate = true; live.geometry.setDrawRange(0, n); live.geometry.computeBoundingSphere();
    dot.visible = inW; if (inW) dot.position.set(gx(th), gy(f), PZ + 0.02); };
  build(); place();
  return {
    frame(dt) { if (!dt) return; tSun += dt; su.uT.value = tSun; const Wd = wind(), inWin = Math.abs(pd) < Wd; const v = get("speed") * (inWin ? (2 * Wd) / 5 : (TAU - 2 * Wd) / 4); pd += dt * v; if (pd > Math.PI) pd -= TAU; if (liveF.length > 2 * NC * 3) liveF.splice(0, liveF.length - 2 * NC * 3); place(); },
    change(id) { if (id === "planet") pd = -wind() * 1.05; build(); place(); },
    read() { const p = pick(), th = toTrue(pd), f = flux(th), d = 1 - f, pp = (x: number) => (x < 0.001 ? fix(x * 1e6, 0) + " parts per million" : fix(x * 100, x < 0.01 ? 3 : 2) + "%");
      const dur = (p.P / Math.PI) * Math.asin(Math.min(1, Math.sqrt(Math.max(0, (1 + p.k) ** 2 - b() ** 2)) / p.aR)) * 24, est = Math.sqrt(depth) * RSUN;
      return [["Starlight blocked now", d > 0 ? pp(d) : "none"], ["Deepest dip measured", depth > 0 ? pp(depth) : "wait for a transit"], ["Size from the dip, R = R★√dip", depth > 0 ? (Math.round(est / 10) * 10).toLocaleString("en") + " km (true " + Math.round(p.km).toLocaleString("en") + " km)" : "not yet"], ["Transit lasts", dur > 0 ? fix(dur, 1) + " hours" : "it misses the star"], ["Time between transits (period)", p.P < 30 ? fix(p.P, 1) + " days" : p.P < 1000 ? fix(p.P, 2) + " days" : fix(p.P / 365.25, 1) + " years"]]; },
  };
}
