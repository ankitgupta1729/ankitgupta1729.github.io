import * as T from "three"; import { Stage, mat, mesh, V, TAU, rad } from "../stage"; import type { Get, Sim } from "../types"; import { globe } from "./seasons";
// The spread of Homo sapiens across the world, on a globe. Each route is a line that grows between dated places.
// Dates are rounded central estimates; many are debated, and the labels say so.
const R0 = 1.4;
/** A point on the globe from latitude and longitude, matching the globe's texture. */
export const ll = (lat: number, lon: number, r = R0) => V(r * Math.cos(lat * rad) * Math.cos(lon * rad), r * Math.sin(lat * rad), -r * Math.cos(lat * rad) * Math.sin(lon * rad));
type Route = { pts: number[][]; end: string; area: string };
const ROUTES: Route[] = [
  { pts: [[5.4, 35.9, 200], [20, 38, 192], [32.7, 35.0, 185]], end: "Misliya, Israel: about 180,000 years ago (an early group that left little or no trace)", area: "" },
  { pts: [[5.4, 35.9, 70], [12.6, 43.3, 66], [17, 52, 64], [22, 66, 62], [20, 78, 60.5], [18, 94, 59], [12, 104, 58], [2, 110, 57], [-8, 120, 56], [-12.5, 132.9, 55]], end: "Australia: about 65,000 to 50,000 years ago (debated)", area: "Southern Asia and Australia" },
  { pts: [[12.6, 43.3, 66], [22, 40, 60], [32, 36, 55], [38, 33, 50], [42.9, 25.4, 45], [46, 10, 43], [44.5, 1, 42]], end: "Europe: by about 45,000 years ago (Bacho Kiro, Bulgaria)", area: "Europe" },
  { pts: [[32, 36, 55], [38, 55, 50], [42, 68, 47], [50, 85, 44], [55, 105, 40], [70.7, 135.4, 32]], end: "Arctic Siberia: about 32,000 years ago (Yana)", area: "Northern Asia" },
  { pts: [[12, 104, 58], [22, 108, 50], [30, 112, 45], [39.7, 115.9, 40]], end: "Tianyuan, China: about 40,000 years ago", area: "East Asia" },
  { pts: [[70.7, 135.4, 32], [66, 170, 27], [64, -165, 25], [60, -145, 24], [52, -130, 23.5], [40, -120, 23], [32.8, -106.3, 22]], end: "White Sands footprints, USA: about 23,000 to 21,000 years ago (debated)", area: "North America" },
  { pts: [[32.8, -106.3, 22], [18, -97, 19], [8, -80, 17], [-5, -78, 16], [-20, -70, 15], [-41.5, -73.2, 14.5]], end: "Monte Verde, Chile: about 14,500 years ago", area: "South America" },
  { pts: [[-6, 147, 3.4], [-10, 160, 3.2], [-17.7, 168.3, 3.0], [-17, 178, 2.9], [-13.8, -172, 2.8]], end: "Vanuatu to Samoa: about 3,000 years ago (Lapita voyagers)", area: "Western Pacific islands" },
  { pts: [[-13.8, -172, 1.2], [-17.5, -149.5, 1.1], [0, -152, 1.03], [19.9, -155.6, 0.95]], end: "Hawaii: about 1,000 years ago", area: "Hawaii" },
  { pts: [[-17.5, -149.5, 0.9], [-30, -165, 0.82], [-41, 174, 0.75]], end: "New Zealand: about 750 years ago, the last big land reached", area: "New Zealand" },
];
const START: [number, number, string][] = [[31.9, -8.9, "Jebel Irhoud, Morocco: about 300,000 years ago"], [5.4, 35.9, "Omo, Ethiopia: about 230,000 years ago"]];
const K = 4, ka = (s: number) => (300 * (Math.exp(K * (1 - s / 100)) - 1)) / (Math.exp(K) - 1);
const years = (k: number) => k < 0.05 ? "Today" : "About " + (k >= 10 ? Math.round(k) * 1000 : Math.round(k * 20) * 50).toLocaleString("en-GB") + " years ago";
/** A path of great-circle arcs through the waypoints, with the same share of the curve for each leg, so time maps simply onto it. */
class Path extends T.Curve<T.Vector3> {
  constructor(private p: T.Vector3[], private r: number) { super(); }
  getPoint(t: number, out = new T.Vector3()) { const n = this.p.length - 1, f = Math.min(n - 1e-6, Math.max(0, t * n)), i = Math.floor(f), u = f - i, a = this.p[i], b = this.p[i + 1], w = Math.acos(Math.max(-1, Math.min(1, a.dot(b) / (a.length() * b.length())))) || 1e-6; out.copy(a).multiplyScalar(Math.sin((1 - u) * w) / Math.sin(w)).addScaledVector(b, Math.sin(u * w) / Math.sin(w)).setLength(this.r + Math.sin(u * Math.PI) * 0.03 * w); return out; }
  getUtoTmapping(u: number) { return u; }
}
/** Paints the low sea levels and ice sheets of the last ice age, roughly, over a copy of the globe's picture. */
function iceAge(base: HTMLCanvasElement, ice: boolean) {
  const c = document.createElement("canvas"); c.width = base.width; c.height = base.height; const x = c.getContext("2d")!, w = c.width, h = c.height; x.drawImage(base, 0, 0);
  const poly = (p: number[][], fill: string) => { x.beginPath(); p.forEach(([lo, la], i) => x[i ? "lineTo" : "moveTo"](((lo + 180) / 360) * w, ((90 - la) / 180) * h)); x.closePath(); x.fillStyle = fill; x.fill(); };
  const land = "#8fb873";
  poly([[-180, 71], [-157, 71], [-157, 66], [-166, 60], [-175, 59], [-180, 60]], land); poly([[163, 61], [180, 60], [180, 71], [170, 70]], land);
  poly([[95, 7], [104, 12], [110, 10], [117, 7], [119, 1], [117, -7], [107, -8.5], [97, -4]], land); poly([[129, -9], [136, -6], [141, -2], [151, -9], [145, -12], [141, -11], [136, -13], [130, -13]], land); poly([[143, -38], [149, -37.5], [149, -41], [144, -41]], land);
  poly([[-6, 49.5], [2, 50.5], [8, 53.5], [7, 56], [-1, 57], [-6, 55]], land); poly([[48, 30], [56, 26], [56, 24], [50, 25]], land);
  if (ice) { const wh = "rgba(245,248,252,0.92)"; poly([[-168, 66], [-140, 70], [-100, 76], [-70, 80], [-60, 70], [-55, 52], [-70, 42], [-90, 39], [-110, 46], [-125, 49], [-135, 58], [-150, 60]], wh); poly([[-11, 54], [-5, 52], [5, 53], [15, 52], [30, 53], [45, 60], [62, 68], [65, 74], [30, 78], [10, 74], [-8, 64]], wh); poly([[-55, 60], [-20, 60], [-15, 72], [-25, 84], [-60, 82]], wh); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
}
export default function (st: Stage, get: Get): Sim {
  st.view(0.3, 1.1, 5.3, 0, 0.15, 0, 2.6, 12); const g = st.root, lab = () => get<boolean>("labels"); st.scene.environmentIntensity = 0.25; st.sun.position.set(4, 6, 10); st.sun.intensity = 2.6; st.sun.castShadow = false;
  const earth = new T.Group(); earth.rotation.x = 0.25; g.add(earth); const spin = new T.Group(); earth.add(spin);
  const now = globe(2048), base = now.image as HTMLCanvasElement, low = iceAge(base, false), cold = iceAge(base, true);
  const gm = new T.MeshStandardMaterial({ map: now, roughness: 0.85 }); const ball = mesh(new T.SphereGeometry(R0, 96, 64), gm, spin); ball.castShadow = false;
  // Africa, where Homo sapiens arose, and the ranges of two other kinds of human.
  const cap = (lat: number, lon: number, deg: number, c: number) => { const m = new T.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.3, depthWrite: false }), o = mesh(new T.SphereGeometry(R0 + 0.006, 48, 12, 0, TAU, 0, deg * rad), m, spin); o.castShadow = false; o.quaternion.setFromUnitVectors(V(0, 1, 0), ll(lat, lon, 1)); return o; };
  const africa = cap(3, 22, 34, 0xf2b84b), nean = cap(47, 30, 24, 0x7cc7ff), deni = cap(45, 95, 22, 0xb08cff);
  // Routes grow as time passes; a bright dot marks each front.
  const routeM = mat(0xffc85a, { emissive: 0xffa020, emissiveIntensity: 0.6, roughness: 0.4 }), early = mat(0xffe2a8, { emissive: 0x806020, emissiveIntensity: 0.4, transparent: true, opacity: 0.6 }), dotM = new T.MeshBasicMaterial({ color: 0xffffff });
  const routes = ROUTES.map((r, i) => { const path = new Path(r.pts.map((p) => ll(p[0], p[1], 1)), R0 + 0.012), segs = (r.pts.length - 1) * 20, geo = new T.TubeGeometry(path, segs, 0.012, 6, false), m = mesh(geo, i === 0 ? early : routeM, spin); m.castShadow = false; const front = mesh(new T.SphereGeometry(0.03, 12, 8), dotM, spin); const end = mesh(new T.SphereGeometry(0.028, 12, 8), mat(0xff6f52, { emissive: 0xff6f52, emissiveIntensity: 0.5 }), spin); end.position.copy(ll(r.pts[r.pts.length - 1][0], r.pts[r.pts.length - 1][1], R0 + 0.015)); return { r, path, geo, segs, m, front, end, f: 0 }; });
  const starts = START.map(([la, lo]) => { const o = mesh(new T.SphereGeometry(0.03, 12, 8), mat(0xff6f52, { emissive: 0xff6f52, emissiveIntensity: 0.5 }), spin); o.position.copy(ll(la, lo, R0 + 0.015)); return o; });
  const W = V(), facing = (o: T.Object3D) => { o.getWorldPosition(W); return W.clone().normalize().dot(st.camera.position.clone().sub(W).normalize()) > 0.3; };
  routes.forEach((q) => st.label(q.r.end.split(":")[0] + ": " + q.r.end.split(": ")[1].replace(" years ago", "").replace("about ", "≈ "), q.end, () => lab() && q.f >= 1 && facing(q.end)));
  START.forEach(([, , t], i) => st.label(t.replace(" years ago", "").replace("about ", "≈ "), starts[i], () => lab() && facing(starts[i])));
  const nt = new T.Object3D(), dt2 = new T.Object3D(); nt.position.copy(ll(52, 22, R0 + 0.02)); dt2.position.copy(ll(52, 98, R0 + 0.02)); spin.add(nt, dt2); st.label("Neanderthals", nt, () => lab() && nean.visible && facing(nt)); st.label("Denisovans", dt2, () => lab() && deni.visible && facing(dt2));
  let s = get("time"), playing = false, turn = 0;
  const K0 = () => ka(s);
  const update = () => {
    const k = K0();
    routes.forEach((q) => { const p = q.r.pts, n = p.length - 1; let f = 0; if (k <= p[n][2]) f = 1; else if (k < p[0][2]) { for (let i = 0; i < n; i++) if (k <= p[i][2] && k > p[i + 1][2]) { f = (i + (p[i][2] - k) / (p[i][2] - p[i + 1][2])) / n; break; } } q.f = f; q.geo.setDrawRange(0, Math.floor(f * q.segs) * 6 * 6); q.m.visible = f > 0; q.front.visible = f > 0 && f < 1; if (q.front.visible) q.path.getPoint(f, q.front.position); q.end.visible = f >= 1; });
    gm.map = k <= 70 && k >= 11 ? (k <= 30 && k >= 15 ? cold : low) : now; gm.needsUpdate = true;
    const others = get<boolean>("others"); nean.visible = others && k >= 40; deni.visible = others && k >= 45;
    (africa.material as T.MeshBasicMaterial).opacity = k > 70 ? 0.32 : 0.16;
  };
  update();
  return {
    frame(dt) {
      if (playing && dt > 0) { s = Math.min(100, s + dt * 2.2); if (s >= 100) playing = false; update(); }
      // Turn the globe so that the newest growing route faces you.
      if (get<boolean>("follow") && dt > 0) { const act = routes.filter((q) => q.f > 0 && q.f < 1).pop() ?? routes.filter((q) => q.f >= 1).pop(); let lon = 30; if (act) { const P = act.front.visible ? act.front.position : act.end.position; lon = Math.atan2(-P.z, P.x) / rad; } const target = -(lon + 90) * rad; let d = target - turn; d = Math.atan2(Math.sin(d), Math.cos(d)); turn += d * Math.min(1, dt * 1.5); }
      else if (dt > 0) turn += dt * 0.15;
      spin.rotation.y = turn;
    },
    read() {
      const k = K0(), reached = routes.filter((q) => q.f >= 1 && q.r.area).map((q) => q.r.area), latest = routes.filter((q) => q.f > 0).pop();
      const others = [k >= 40 && k <= 400 ? "Neanderthals" : "", k >= 45 ? "Denisovans" : "", k <= 1900 && k >= 110 ? "Homo erectus" : "", k <= 100 && k >= 60 ? "H. floresiensis" : ""].filter(Boolean);
      return [["Time", years(k)], ["Homo sapiens lives in", ["Africa", ...reached].join(", ")], ["Latest step", latest ? latest.r.end : "Still only in Africa"], ["Other kinds of human alive", others.length ? others.join(", ") : "None: we are the last"]];
    },
    change(id) { if (id === "time") { s = get("time"); playing = false; } update(); },
    press(id) { if (id === "play") { if (s >= 99.9) s = 0; playing = true; } },
  };
}
