import * as T from "three"; import { Stage, mat, mesh, V, TAU, rad } from "../stage"; import type { Get, Sim } from "../types"; import LAND from "../land.json";
// Earth's face from its molten start to today. Maps are painted in code; ancient continents are schematic, not real reconstructions.
type Blob = [lon: number, lat: number, r: number];
type Key = { ago: number; name: string; o2: string; temp: string; sky: number; air: number; clouds: number; land: Blob[] | "today" | "none"; thr: number; style: string; tags: [string, number, number][] };
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, isles = (n: number, r0: number, r1: number, s: number): Blob[] => { seed = s; return Array.from({ length: n }, () => [rnd() * 360 - 180, Math.asin(rnd() * 1.6 - 0.8) / rad, r0 + rnd() * (r1 - r0)] as Blob); };
const RODINIA: Blob[] = [[-20, -10, 30], [10, 0, 28], [30, -25, 22], [-10, 20, 22], [0, -40, 20], [-40, 5, 18]];
export const KEYS: Key[] = [
  { ago: 4.54, name: "Molten Earth: a magma ocean", o2: "none", temp: "well over 1,000 °C at the surface (molten rock)", sky: 0xff7a3a, air: 1.2, clouds: 0, land: "none", thr: 1, style: "molten", tags: [["Molten rock (magma ocean)", 20, 10]] },
  { ago: 4.4, name: "The first ocean", o2: "almost none", temp: "unknown; perhaps warm (estimates differ widely)", sky: 0xd6c4a6, air: 0.9, clouds: 0.75, land: isles(12, 2, 5, 3), thr: 0.5, style: "early", tags: [["Hot young ocean", 0, -10], ["Volcanic islands", 0, 0]] },
  { ago: 3.5, name: "An ocean world with early microbes", o2: "almost none (less than a thousandth of a percent)", temp: "uncertain; probably mild, even though the Sun was about 25% dimmer", sky: 0xe8a050, air: 1, clouds: 0.55, land: isles(30, 3, 8, 11), thr: 0.5, style: "early", tags: [["Hazy orange sky (one idea)", 40, 35], ["Small volcanic islands", 0, 0]] },
  { ago: 2.3, name: "First oxygen in the air", o2: "perhaps 0.2 to 2% of the air (estimates differ)", temp: "swinging; ice ages around this time", sky: 0x9fc3e8, air: 0.9, clouds: 0.5, land: isles(9, 9, 16, 21), thr: 0.5, style: "rust", tags: [["Small continents", 0, 0], ["Ocean turning blue as iron rusts out", -60, -20]] },
  { ago: 1.1, name: "Supercontinent Rodinia (schematic)", o2: "low, perhaps around 1% of the air (debated)", temp: "mild (estimate)", sky: 0x8fb8ff, air: 0.85, clouds: 0.45, land: RODINIA, thr: 0.5, style: "bare", tags: [["Rodinia: bare rock, no plants", 0, 0]] },
  { ago: 0.65, name: "Snowball Earth", o2: "rising, perhaps 2 to 10% of the air (debated)", temp: "far below freezing, perhaps −40 °C on average (estimate)", sky: 0xd5e8ff, air: 0.8, clouds: 0.3, land: RODINIA.map(([a, b, r]) => [a * 1.5 + 10, b * 1.3, r * 0.8] as Blob), thr: 0.5, style: "snow", tags: [["Ice reaches the equator", 10, 0]] },
  { ago: 0.38, name: "Green land: the first forests", o2: "roughly 15 to 20% (estimate)", temp: "warm, perhaps around 20 °C (estimate)", sky: 0x7fb6ff, air: 0.85, clouds: 0.5, land: [[20, -50, 34], [-10, -30, 24], [50, -35, 24], [-20, 12, 24], [5, 22, 20], [70, 30, 12]], thr: 0.5, style: "green", tags: [["Forests and swamps", -20, 12], ["Gondwana (schematic)", 20, -45]] },
  { ago: 0.25, name: "Supercontinent Pangaea (schematic)", o2: "roughly 15 to 25% (estimates differ)", temp: "hot, perhaps over 25 °C (estimate)", sky: 0x78b0ff, air: 0.85, clouds: 0.45, land: [[-10, 68, 20], [0, 50, 24], [5, 30, 24], [0, 10, 25], [-5, -10, 27], [5, -30, 27], [20, -50, 25], [40, -66, 20], [40, 42, 20], [62, 46, 18], [50, -38, 20], [72, -25, 16]], thr: 0.5, style: "pangaea", tags: [["Pangaea (schematic)", 0, 10], ["Tethys Sea", 70, 8], ["Dry inland deserts", 5, 25]] },
  { ago: 0, name: "Today", o2: "21% of the air (measured)", temp: "about 15 °C (measured)", sky: 0x6fb0ff, air: 0.9, clouds: 0.6, land: "today", thr: 0.5, style: "today", tags: [["Africa", 20, 5], ["South America", -60, -15]] },
];
// Day length grew as the Moon's tides slowed Earth down. Points from rock layers (tidal rhythmites, cycles in sediments); the oldest is a guess.
const DAY: [number, number][] = [[4.5, 6], [3.2, 13], [1.4, 18.7], [0.62, 21.9], [0, 24]];
const dayAt = (a: number) => { for (let i = 0; i < DAY.length - 1; i++) { const [a0, h0] = DAY[i], [a1, h1] = DAY[i + 1]; if (a <= a0 && a >= a1) return h0 + ((h1 - h0) * (a0 - a)) / (a0 - a1); } return 24; };
/** The young Sun's brightness compared with today's (Gough 1981). */
const sunAt = (ago: number) => 1 / (1 + 0.4 * (1 - (4.57 - ago) / 4.57));
const W = 768, H = 384;
function noise3(seed0: number) { const h = (x: number, y: number, z: number) => { let n = (x * 374761393 + y * 668265263 + z * 1274126177 + seed0 * 974634211) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967295; }, f = (t: number) => t * t * (3 - 2 * t);
  return (x: number, y: number, z: number) => { const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), u = f(x - xi), v = f(y - yi), w = f(z - zi); let s = 0; for (let k = 0; k < 8; k++) { const a = k & 1, b = (k >> 1) & 1, c = k >> 2; s += h(xi + a, yi + b, zi + c) * (a ? u : 1 - u) * (b ? v : 1 - v) * (c ? w : 1 - w); } return s; }; }
function field(s: number, oct: number, base: number) { const n = noise3(s), out = new Float32Array(W * H); for (let j = 0; j < H; j++) { const lat = (0.5 - (j + 0.5) / H) * Math.PI, cl = Math.cos(lat); for (let i = 0; i < W; i++) { const lon = ((i + 0.5) / W) * TAU - Math.PI, x = cl * Math.cos(lon), y = Math.sin(lat), z = cl * Math.sin(lon); let v = 0, a = 0.5, f = base, t = 0; for (let o = 0; o < oct; o++) { v += a * n(x * f + 11, y * f + 7, z * f + 3); t += a; a *= 0.5; f *= 2.03; } out[j * W + i] = v / t; } } return out; }
const lerpC = (a: number[], b: number[], t: number) => a.map((x, i) => x + (b[i] - x) * Math.max(0, Math.min(1, t)));
const hex = (h: number) => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
function todayMask() { const c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d")!; x.fillStyle = "#000"; x.fillRect(0, 0, W, H); x.fillStyle = "#fff"; for (const p of LAND as number[][][]) { x.beginPath(); for (const r of p) { for (let i = 0; i < r.length; i += 2) x[i ? "lineTo" : "moveTo"](((r[i] + 180) / 360) * W, ((90 - r[i + 1]) / 180) * H); x.closePath(); } x.fill("evenodd"); } const d = x.getImageData(0, 0, W, H).data, m = new Float32Array(W * H); for (let k = 0; k < W * H; k++) m[k] = d[k * 4] / 255; return m; }
function paint(k: Key, N1: Float32Array, N2: Float32Array, TM: () => Float32Array) {
  const c = document.createElement("canvas"), e = document.createElement("canvas"); c.width = e.width = W; c.height = e.height = H; const cx = c.getContext("2d")!, ex = e.getContext("2d")!, ci = cx.createImageData(W, H), ei = ex.createImageData(W, H); const tm = k.land === "today" ? TM() : null;
  const blobs = Array.isArray(k.land) ? k.land.map(([lo, la, r]) => [Math.cos(la * rad) * Math.cos(lo * rad), Math.sin(la * rad), Math.cos(la * rad) * Math.sin(lo * rad), r * rad]) : [];
  for (let j = 0; j < H; j++) { const lat = (0.5 - (j + 0.5) / H) * Math.PI, cl = Math.cos(lat), alat = Math.abs(lat) / rad; for (let i = 0; i < W; i++) { const q = j * W + i, lon = ((i + 0.5) / W) * TAU - Math.PI, x = cl * Math.cos(lon), y = Math.sin(lat), z = cl * Math.sin(lon), n1 = N1[q], n2 = N2[q];
    let m = 0; if (tm) m = tm[q] * 0.8 + (n1 - 0.5) * 0.25 + 0.1; else for (const b of blobs) { const d = Math.acos(Math.max(-1, Math.min(1, b[0] * x + b[1] * y + b[2] * z))); m += Math.exp(-((d / b[3]) ** 2)); } if (!tm) m += (n1 - 0.5) * 0.7;
    const sl = Math.max(0, Math.min(1, (m - k.thr) / 0.035 + 0.5)), deep = m - k.thr; let L: number[], S: number[], em = [0, 0, 0];
    switch (k.style) {
      case "molten": { const crack = Math.max(0, 1 - Math.abs(n1 - 0.5) / 0.02) + Math.max(0, 1 - Math.abs(n2 - 0.5) / 0.012), glow = Math.max(0, 0.45 - n2) * 2.2, cr = Math.min(1, crack); L = S = lerpC(lerpC([38, 20, 16], [70, 34, 22], n2), [255, 170, 70], cr); em = [Math.min(255, 255 * (glow + cr)), Math.min(255, 70 * glow + 150 * cr), 10 * glow + 50 * cr]; break; }
      case "early": L = lerpC([70, 60, 54], [116, 96, 80], deep * 3); S = lerpC([34, 74, 76], [52, 96, 92], n2); if (sl > 0.5 && n2 > 0.62) em = [140, 50, 10]; break;
      case "rust": L = lerpC([110, 78, 60], [150, 90, 60], n2); S = lerpC([28, 76, 120], [40, 100, 130], n2); break;
      case "bare": L = lerpC([150, 92, 62], [120, 74, 54], deep * 2 + n2 - 0.5); S = lerpC([24, 70, 140], [34, 90, 160], n2); break;
      case "snow": { const ice = lerpC([228, 238, 248], [196, 216, 236], n2 * 1.4 - 0.3); L = lerpC(ice, [255, 255, 255], 0.3); S = alat < 8 && n1 < 0.42 ? lerpC(ice, [70, 120, 170], Math.min(1, (0.42 - n1) * 30)) : ice; break; }
      case "green": L = lerpC([60, 130, 64], [140, 120, 80], deep * 2.2 + (n2 - 0.5)); S = lerpC([24, 70, 150], [34, 92, 168], n2); break;
      case "pangaea": L = lerpC([66, 128, 62], [212, 176, 118], deep * 2.6 + (n2 - 0.5) * 0.8); S = lerpC([24, 70, 150], [34, 92, 168], n2); break;
      default: { const dry = Math.max(0, Math.min(1, (n2 - 0.47) * 12)) * (alat > 14 && alat < 32 ? 1 : 0); L = lerpC(lerpC([62, 128, 66], [96, 140, 80], n2), [200, 172, 118], dry); S = lerpC([22, 64, 140], [32, 86, 160], n2); }
    }
    const shore = k.style === "snow" || k.style === "molten" ? S : lerpC(S, [80, 150, 175], Math.max(0, 1 - Math.abs(deep + 0.04) / 0.05) * 0.8); let col = lerpC(shore, L, sl);
    const capAt = k.style === "today" ? 72 : k.style === "pangaea" ? 82 : k.style === "green" ? 76 : k.style === "snow" || k.style === "molten" ? 999 : k.style === "early" ? 999 : 80; if (alat + (n1 - 0.5) * 14 > capAt) col = lerpC(col, [240, 246, 252], 0.92);
    ci.data.set([col[0], col[1], col[2], 255], q * 4); ei.data.set([em[0], em[1], em[2], 255], q * 4); } }
  cx.putImageData(ci, 0, 0); ex.putImageData(ei, 0, 0); const t = new T.CanvasTexture(c), te = new T.CanvasTexture(e); t.colorSpace = te.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return [t, te];
}
export default function (st: Stage, get: Get): Sim {
  st.view(0.6, 1.4, 8.4, 0, 0, 0, 3.6, 16); const g = st.root; st.sun.position.set(9, 3, 5); st.sun.castShadow = false; st.scene.environmentIntensity = 0.12;
  const N1 = field(3, 5, 1.6), N2 = field(9, 4, 3.2); let tmc: Float32Array | null = null; const TM = () => (tmc ??= todayMask());
  const maps = KEYS.map((k) => paint(k, N1, N2, TM));
  // A cloud layer: white where the noise is high.
  const cc = document.createElement("canvas"); cc.width = W; cc.height = H; const cxx = cc.getContext("2d")!, cd = cxx.createImageData(W, H), N3 = field(17, 5, 2.4); for (let q = 0; q < W * H; q++) { const v = Math.max(0, Math.min(1, (N3[q] - 0.5) * 5)); cd.data.set([255 * v, 255 * v, 255 * v, 255], q * 4); } cxx.putImageData(cd, 0, 0); const cloudT = new T.CanvasTexture(cc);
  const R = 1.6, spin = new T.Group(); g.add(spin); spin.rotation.z = 23.4 * rad * 0.5;
  const baseM = new T.MeshStandardMaterial({ roughness: 0.75, metalness: 0, emissive: 0xffffff, emissiveIntensity: 1 }), topM = new T.MeshStandardMaterial({ roughness: 0.75, metalness: 0, emissive: 0xffffff, emissiveIntensity: 1, transparent: true, opacity: 0 });
  const base = mesh(new T.SphereGeometry(R, 96, 64), baseM, spin), top = mesh(new T.SphereGeometry(R * 1.002, 96, 64), topM, spin); base.castShadow = top.castShadow = false;
  const cloudM = new T.MeshStandardMaterial({ color: 0xffffff, alphaMap: cloudT, transparent: true, opacity: 0.6, depthWrite: false, roughness: 0.9 }), clouds = mesh(new T.SphereGeometry(R * 1.018, 72, 48), cloudM, g); clouds.castShadow = false;
  // A glowing rim of air, brighter at the edge.
  const airM = new T.ShaderMaterial({ uniforms: { c: { value: new T.Color(0x6fb0ff) }, k: { value: 1 } }, vertexShader: "varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix * vec4(position,1.0); n = normalize(normalMatrix*normal); v = normalize(-p.xyz); gl_Position = projectionMatrix*p; }", fragmentShader: "uniform vec3 c; uniform float k; varying vec3 n; varying vec3 v; void main(){ float f = pow(1.0 - abs(dot(n, v)), 2.6); gl_FragColor = vec4(c * f * k * 0.9, f * k); }", transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.BackSide });
  const air = mesh(new T.SphereGeometry(R * 1.06, 64, 40), airM, g); air.castShadow = false; air.scale.setScalar(1);
  const air2M = airM.clone(); air2M.side = T.FrontSide; const air2 = mesh(new T.SphereGeometry(R * 1.03, 64, 40), air2M, g); air2.castShadow = false;
  // The Moon, drawn much closer and larger than to scale, moving away as time passes.
  const moon = mesh(new T.SphereGeometry(R * 0.27, 40, 28), mat(0xbfc2c8, { roughness: 0.95 }), g); moon.castShadow = false;
  const orbit = new T.Mesh(new T.RingGeometry(1, 1.006, 160), new T.MeshBasicMaterial({ color: 0x8c96c8, transparent: true, opacity: 0.35, side: T.DoubleSide })); orbit.rotation.x = -Math.PI / 2; g.add(orbit);
  // Labels pinned to the surface; each shows only on the side facing us.
  const pins: { o: T.Object3D; k: number }[] = []; const camDir = new T.Vector3(), wp = new T.Vector3(); KEYS.forEach((k, ki) => k.tags.forEach(([s, lo, la]) => { const o = new T.Object3D(); o.position.set(Math.cos(la * rad) * Math.cos(lo * rad) * R * 1.02, Math.sin(la * rad) * R * 1.02, -Math.cos(la * rad) * Math.sin(lo * rad) * R * 1.02); spin.add(o); pins.push({ o, k: ki }); st.label(s, o, () => { if (!get<boolean>("labels") || ki !== near) return false; o.getWorldPosition(wp); camDir.copy(st.camera.position).sub(wp); return wp.normalize().dot(camDir.normalize()) > 0.15; }); }));
  const moonTag = new T.Object3D(); g.add(moonTag); st.label("Moon (not to scale)", moonTag, () => get<boolean>("labels") && get<boolean>("moon"));
  let turn = -Math.PI / 2, mang = -0.9, near = 0, shownA = -1, shownB = -1;
  const ago = () => Math.max(0, 4.54 - get("time"));
  return {
    frame(dt) {
      const a = ago(); let i = 0; while (i < KEYS.length - 2 && a < KEYS[i + 1].ago) i++; const k0 = KEYS[i], k1 = KEYS[i + 1], x = (k0.ago - a) / (k0.ago - k1.ago), f = Math.max(0, Math.min(1, (x - 0.55) / 0.45)), fs = f * f * (3 - 2 * f); near = fs > 0.5 ? i + 1 : i;
      if (shownA !== i) { baseM.map = maps[i][0]; baseM.emissiveMap = maps[i][1]; baseM.needsUpdate = true; shownA = i; } if (shownB !== i + 1) { topM.map = maps[i + 1][0]; topM.emissiveMap = maps[i + 1][1]; topM.needsUpdate = true; shownB = i + 1; } topM.opacity = fs; top.visible = fs > 0.002;
      const hours = dayAt(a); turn += (dt * get("spin") * 24) / hours * 0.35; spin.rotation.y = turn; clouds.rotation.y = turn * 1.04 + 0.3;
      cloudM.opacity = (get<boolean>("clouds") ? 1 : 0) * (k0.clouds + (k1.clouds - k0.clouds) * fs); clouds.visible = cloudM.opacity > 0.01; cloudM.color.set(a > 4 ? 0xd8cfc0 : 0xffffff);
      const sky = new T.Color(k0.sky).lerp(new T.Color(k1.sky), fs), kk = k0.air + (k1.air - k0.air) * fs; for (const m of [airM, air2M]) { m.uniforms.c.value.copy(sky); } airM.uniforms.k.value = kk; air2M.uniforms.k.value = kk * 0.55;
      st.sun.intensity = 2.2 * sunAt(a) / sunAt(0) * 1.15;
      const md = 2.7 + 1.5 * Math.sqrt(1 - a / 4.54); mang += dt * get("spin") * 0.12 * (3.6 / md) ** 1.5; moon.visible = orbit.visible = get<boolean>("moon"); moon.position.set(Math.cos(mang) * md, 0, Math.sin(mang) * md); orbit.scale.setScalar(md); moonTag.position.copy(moon.position).add(V(0, 0.45, 0));
    },
    read() { const a = ago(), k = KEYS[near], when = a < 0.005 ? "Now" : a < 1 ? `About ${Math.round(a * 100) * 10} million years ago` : `About ${a.toFixed(2)} billion years ago`; return [["When", `${when}: ${k.name}`], ["Oxygen in the air (estimate)", k.o2], ["Average temperature (estimate)", k.temp], ["Length of a day (estimate)", `about ${dayAt(a).toFixed(1)} hours`], ["Sun's brightness (calculated)", `${Math.round(sunAt(a) * 100)}% of today's`]]; },
    dispose() { maps.flat().forEach((t) => t.dispose()); cloudT.dispose(); },
  };
}
