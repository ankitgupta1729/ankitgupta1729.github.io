import * as T from "three"; import { Stage, C, mesh, TAU, fix, V } from "../stage"; import type { Get, Sim } from "../types";
// A Milky Way-like spiral of 40,000 stars. Speeds come from a real mass model: a bulge (Hernquist), an exponential disc of stars
// and gas (Freeman's exact formula, with Bessel functions) and, if chosen, a dark matter halo (NFW) scaled so the Sun moves at 230 km/s.
// Arms are drawn as a density wave: every star keeps its own orbital speed, but the orbits are slightly oval and turned a little
// more at each radius, so stars crowd into two arms that last while the stars pass through them.
const G = 4.30091e-6; // kpc (km/s)² per solar mass
function I0(x: number) { const a = Math.abs(x); if (a < 3.75) { const y = (x / 3.75) ** 2; return 1 + y * (3.5156229 + y * (3.0899424 + y * (1.2067492 + y * (0.2659732 + y * (0.0360768 + y * 0.0045813))))); } const y = 3.75 / a; return (Math.exp(a) / Math.sqrt(a)) * (0.39894228 + y * (0.01328592 + y * (0.00225319 + y * (-0.00157565 + y * (0.00916281 + y * (-0.02057706 + y * (0.02635537 + y * (-0.01647633 + y * 0.00392377)))))))); }
function I1(x: number) { const a = Math.abs(x); if (a < 3.75) { const y = (x / 3.75) ** 2; return a * (0.5 + y * (0.87890594 + y * (0.51498869 + y * (0.15084934 + y * (0.02658733 + y * (0.00301532 + y * 0.00032411)))))); } const y = 3.75 / a; let r = 0.02282967 + y * (-0.02895312 + y * (0.01787654 - y * 0.00420059)); r = 0.39894228 + y * (-0.03988024 + y * (-0.00362018 + y * (0.00163801 + y * (-0.01031555 + y * r)))); return (r * Math.exp(a)) / Math.sqrt(a); }
function K0(x: number) { if (x <= 2) { const y = (x * x) / 4; return -Math.log(x / 2) * I0(x) + (-0.57721566 + y * (0.4227842 + y * (0.23069756 + y * (0.0348859 + y * (0.00262698 + y * (0.0001075 + y * 0.0000074)))))); } const y = 2 / x; return (Math.exp(-x) / Math.sqrt(x)) * (1.25331414 + y * (-0.07832358 + y * (0.02189568 + y * (-0.01062446 + y * (0.00587872 + y * (-0.0025154 + y * 0.00053208)))))); }
function K1(x: number) { if (x <= 2) { const y = (x * x) / 4; return Math.log(x / 2) * I1(x) + (1 / x) * (1 + y * (0.15443144 + y * (-0.67278579 + y * (-0.18156897 + y * (-0.01919402 + y * (-0.00110404 + y * -0.00004686)))))); } const y = 2 / x; return (Math.exp(-x) / Math.sqrt(x)) * (1.25331414 + y * (0.23498619 + y * (-0.0365562 + y * (0.01504268 + y * (-0.00780353 + y * (0.00325614 + y * -0.00068245)))))); }
const Mb = 1e10, ab = 0.6, Md = 6e10, Rd = 2.6, rs = 16, SUN = 8.2;
const vis2 = (r: number) => { const y = r / (2 * Rd); return (G * Mb * r) / (r + ab) ** 2 + 2 * G * (Md / (Rd * Rd)) * Rd * y * y * (I0(y) * K0(y) - I1(y) * K1(y)); };
const nfw = (x: number) => Math.log(1 + x) - x / (1 + x), rho = ((230 ** 2 - vis2(SUN)) * SUN) / (G * 4 * Math.PI * rs ** 3 * nfw(SUN / rs));
const dm2 = (r: number) => (G * 4 * Math.PI * rho * rs ** 3 * nfw(r / rs)) / r, speed = (r: number, dm: boolean) => Math.sqrt(vis2(r) + (dm ? dm2(r) : 0));
const KM = 1.0227e-3, OP = 26 * KM, TW = 2.7, S = 0.5; // km/s per kpc to radians per million years; pattern speed; twist per kpc; scene units per kpc
const VS = `attribute float a, m0, w1, w2, yo, sz, ec, kd; attribute vec3 col; uniform float t1, t2, px; varying vec3 vC;
void main(){ float T=t1+t2; float f=m0+w1*t1+w2*t2-${OP.toFixed(6)}*T; vec2 q=vec2(a*cos(f), a*(1.-ec)*sin(f)); float th=-${TW}*log(max(a,.3)/2.)+${OP.toFixed(6)}*T; vec2 p=vec2(q.x*cos(th)-q.y*sin(th), q.x*sin(th)+q.y*cos(th));
vec4 mv=modelViewMatrix*vec4(p.x*${S}, yo, -p.y*${S}, 1.); vC=col; float s=sz;
if(kd>.5){ float d=abs(mod(atan(p.y,p.x)-th+1.5708,3.14159)-1.5708); float b=exp(-d*d/.1); vC*=.04+1.5*b; s*=.5+b; }
gl_Position=projectionMatrix*mv; gl_PointSize=s*px/(-mv.z); }`;
const FS = `varying vec3 vC; void main(){ vec2 d=gl_PointCoord-.5; float r=dot(d,d)*4.; if(r>1.)discard; gl_FragColor=vec4(vC*exp(-r*3.2),1.); }`;
export default function (st: Stage, get: Get): Sim {
  st.view(1.3, 9.6, 8.6, 1.3, 0, 0.4, 3, 30); const g = st.root; st.scene.background = new T.Color(0x03040c); st.scene.environmentIntensity = 0.1;
  const N = 40000, at = { a: new Float32Array(N), m0: new Float32Array(N), w1: new Float32Array(N), w2: new Float32Array(N), yo: new Float32Array(N), sz: new Float32Array(N), ec: new Float32Array(N), kd: new Float32Array(N), col: new Float32Array(N * 3) }, c = new T.Color(), gs = () => { let s = 0; for (let k = 0; k < 6; k++) s += Math.random(); return s / 3 - 1; };
  for (let i = 0; i < N; i++) {
    const bulge = i < 6000, young = !bulge && i > 24000; let r = bulge ? 0.6 * Math.abs(gs()) * 2.2 + 0.05 : -Rd * Math.log(1 - Math.random() * 0.995) + 0.6; if (r > 16) r = 3 + Math.random() * 13;
    at.a[i] = r; at.m0[i] = Math.random() * TAU; at.w1[i] = (speed(r, true) / r) * KM; at.w2[i] = (speed(r, false) / r) * KM; at.ec[i] = bulge ? 0.15 : 0.13 * Math.min(1, r / 3.5); at.kd[i] = young ? 1 : 0;
    at.yo[i] = bulge ? gs() * 0.55 * Math.exp(-r / 2) : gs() * (young ? 0.03 : 0.1) * (0.4 + r / 16);
    if (bulge) c.setHSL(0.1 + Math.random() * 0.03, 0.75, 0.62 + Math.random() * 0.1).multiplyScalar(0.3); else if (young) c.setHSL(Math.random() < 0.18 ? 0.95 : 0.6 + Math.random() * 0.04, 0.8, 0.7).multiplyScalar(0.8); else c.setHSL(0.1 + Math.random() * 0.04, 0.3, 0.7).multiplyScalar(0.42);
    c.toArray(at.col, i * 3); at.sz[i] = bulge ? 4 + Math.random() * 5 : young ? 5 + Math.random() * 8 : 3 + Math.random() * 4;
  }
  const geo = new T.BufferGeometry(); geo.setAttribute("position", new T.BufferAttribute(new Float32Array(N * 3), 3)); for (const k of ["a", "m0", "w1", "w2", "yo", "sz", "ec", "kd"] as const) geo.setAttribute(k, new T.BufferAttribute(at[k], 1)); geo.setAttribute("col", new T.BufferAttribute(at.col, 3)); geo.boundingSphere = new T.Sphere(V(), 12);
  const u = { t1: { value: 0 }, t2: { value: 0 }, px: { value: 300 } }, pts = new T.Points(geo, new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: u, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); g.add(pts);
  const glow = new T.Sprite(new T.SpriteMaterial({ map: (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 128; const x = cv.getContext("2d")!, q = x.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, "rgba(255,225,170,1)"); q.addColorStop(0.25, "rgba(255,190,120,.45)"); q.addColorStop(1, "rgba(255,160,90,0)"); x.fillStyle = q; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(cv); })(), blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.85 })); glow.scale.set(2.6, 2.6, 1); g.add(glow);
  const sky = new T.BufferGeometry(), sp = new Float32Array(3000); for (let i = 0; i < 1000; i++) V().randomDirection().multiplyScalar(80 + Math.random() * 40).toArray(sp, i * 3); sky.setAttribute("position", new T.BufferAttribute(sp, 3)); g.add(new T.Points(sky, new T.PointsMaterial({ color: 0x8890b8, size: 0.25 })));
  const sun = mesh(new T.SphereGeometry(0.06, 18, 12), new T.MeshBasicMaterial({ color: 0xffe066 }), g), ring = new T.LineLoop(new T.BufferGeometry().setFromPoints(Array.from({ length: 128 }, (_, i) => V(Math.cos((i / 128) * TAU) * SUN * S, 0, Math.sin((i / 128) * TAU) * SUN * S))), new T.LineBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.35 })); g.add(ring); sun.castShadow = false;
  // The speed curve stands on one radius, like a fence, and stays still while the galaxy turns.
  const chart = new T.Group(); chart.position.set(0, 0, 0.02); g.add(chart); const H = 0.0075, line = (f: (r: number) => number, col: number) => { const l = new T.Line(new T.BufferGeometry().setFromPoints(Array.from({ length: 120 }, (_, i) => { const r = 0.2 + (i / 119) * 15.8; return V(r * S, f(r) * H, 0); })), new T.LineBasicMaterial({ color: col })); chart.add(l); return l; };
  line((r) => speed(r, true), C.green); line((r) => speed(r, false), C.coral); for (const v of [100, 200]) line(() => v, 0x5560a0); chart.add(new T.Line(new T.BufferGeometry().setFromPoints([V(0, 0, 0), V(0, 260 * H, 0)]), new T.LineBasicMaterial({ color: 0x8890c8 })));
  const pane = mesh(new T.PlaneGeometry(8, 270 * H), new T.MeshBasicMaterial({ color: 0x1a2250, transparent: true, opacity: 0.3, side: T.DoubleSide, depthWrite: false }), chart, 4, 135 * H); pane.castShadow = false;
  const ldm = new T.Object3D(), lno = new T.Object3D(), lsun = new T.Object3D(), lmid = new T.Object3D(); ldm.position.set(11 * S, speed(11, true) * H, 0); lno.position.set(15.6 * S, speed(15.6, false) * H, 0); lsun.position.set(SUN * S, speed(SUN, true) * H, 0); chart.add(ldm, lno, lsun); g.add(lmid);
  const dot = mesh(new T.SphereGeometry(0.06, 14, 10), new T.MeshBasicMaterial({ color: 0xffe066 }), chart); dot.position.copy(lsun.position);
  let t = 0; const dm = () => get<string>("dark") === "with"; const on = () => get<boolean>("labels"), cv = () => get<boolean>("curve"); st.label("The Sun", sun, on); st.label("Centre, with a giant black hole", lmid, on); st.label("Speed with dark matter", ldm, () => on() && cv()); st.label("Speed from stars and gas only", lno, () => on() && cv()); const sl = st.label("", lsun, () => on() && cv()); const say = () => { sl.textContent = "Sun: " + fix(speed(SUN, dm()), 0) + " km/s"; dot.position.y = lsun.position.y = speed(SUN, dm()) * H; };
  
  say();
  return {
    change(id) { if (id === "dark") say(); },
    frame(dt) { const k = dt * get("speed"); if (dm()) u.t1.value += k; else u.t2.value += k; t += k; u.px.value = st.renderer.domElement.height * 0.0065; chart.visible = cv(); const f = at0 + (dm() ? 0 : 0), w = (sw1 * u.t1.value + sw2 * u.t2.value) + f; sun.position.set(Math.cos(w) * SUN * S, 0, -Math.sin(w) * SUN * S); },
    read() { const v = speed(SUN, dm()), v20 = speed(20, dm()), lap = (TAU * SUN * 3.0857e16) / v / 3.156e13; return [["Time passed", fix(t, 0) + " million years"], ["The Sun's speed", fix(v, 0) + " km/s"], ["One lap of the Sun", fix(lap, 0) + " million years"], ["Speed 65,000 light years out", fix(v20, 0) + " km/s"]]; },
  };
}
const at0 = 2.2, sw1 = (speed(SUN, true) / SUN) * KM, sw2 = (speed(SUN, false) / SUN) * KM;
