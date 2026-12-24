// The room every simulation stands in: camera, light, floor, labels and clean-up.
import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
export const C = { blue: 0x5b74ff, coral: 0xff6f52, gold: 0xf2b84b, green: 0x4fc38a, sky: 0x7cc7ff, violet: 0xb08cff, white: 0xf4f5fb, steel: 0xaab3c5, dark: 0x343b5c, red: 0xe5484d, wood: 0x9a6238 };
export class Stage {
  scene = new T.Scene(); root = new T.Group(); camera: T.PerspectiveCamera; renderer: T.WebGLRenderer; orbit: OrbitControls;
  private labels: { el: HTMLElement; at: T.Object3D; on: () => boolean; mid: boolean; w: number }[] = []; private box: HTMLElement; private ro: ResizeObserver; private v = new T.Vector3(); private size = new T.Vector2(1, 1); private home: [T.Vector3, T.Vector3] = [new T.Vector3(), new T.Vector3()];
  constructor(host: HTMLElement) {
    this.renderer = new T.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); this.renderer.toneMapping = T.NeutralToneMapping; this.renderer.toneMappingExposure = 1; this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = T.PCFShadowMap;
    const cv = this.renderer.domElement; cv.style.cssText = "display:block;width:100%;height:100%;touch-action:pan-y"; host.append(cv);
    this.box = document.createElement("div"); this.box.className = "lab-labels"; this.box.setAttribute("aria-hidden", "true"); host.append(this.box);
    this.scene.background = new T.Color(0x11163a); const pm = new T.PMREMGenerator(this.renderer), room = new RoomEnvironment(); this.scene.environment = pm.fromScene(room, 0.04).texture; this.scene.environmentIntensity = 0.42; pm.dispose();
    this.camera = new T.PerspectiveCamera(38, 1, 0.05, 400); this.orbit = new OrbitControls(this.camera, cv); this.orbit.enableDamping = true; this.orbit.dampingFactor = 0.09; this.orbit.enablePan = false; cv.style.touchAction = "pan-y"; /* so that a page can still be scrolled past the model with a finger */
    const sun = new T.DirectionalLight(0xffffff, 2.2); sun.position.set(6, 11, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, far: 40 }); this.sun = sun;
    this.scene.add(sun, new T.HemisphereLight(0xcdd6ff, 0x20264f, 0.5), this.root);
    this.ro = new ResizeObserver(() => this.fit(host)); this.ro.observe(host); this.fit(host);
  }
  sun: T.DirectionalLight;
  private fit(h: HTMLElement) { const w = h.clientWidth || 1, t = h.clientHeight || 1; this.size.set(w, t); this.renderer.setSize(w, t, false); this.camera.aspect = w / t; this.camera.fov = w / t < 1 ? 38 + (1 - w / t) * 26 : 38; this.camera.updateProjectionMatrix(); this.dirty = true; }
  dirty = true;
  view(x: number, y: number, z: number, tx = 0, ty = 0, tz = 0, near = 2, far = 40) { this.home = [new T.Vector3(x, y, z), new T.Vector3(tx, ty, tz)]; this.orbit.minDistance = near; this.orbit.maxDistance = far; this.again(); }
  again() { this.camera.position.copy(this.home[0]); this.orbit.target.copy(this.home[1]); this.orbit.update(); }
  floor(y = 0, r = 9) { const m = new T.Mesh(new T.CircleGeometry(r, 72), new T.MeshStandardMaterial({ color: 0x1d2558, roughness: 0.92, metalness: 0 })); m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true; this.scene.add(m); return m; }
  /** Names a thing. The name sits just above it, or on it when mid is set. */
  label(text: string, at: T.Object3D, on: () => boolean = () => true, mid = false) { const el = document.createElement("span"); el.textContent = text; this.box.append(el); this.labels.push({ el, at, on, mid, w: 0 }); return el; }
  clearLabels() { this.labels.forEach((l) => l.el.remove()); this.labels = []; }
  render() {
    this.orbit.update(); this.renderer.render(this.scene, this.camera);
    const put: [number, number, number][] = [];
    for (const l of this.labels) {
      l.at.getWorldPosition(this.v); this.v.project(this.camera); const show = l.on() && this.v.z < 1 && Math.abs(this.v.x) < 1.05 && Math.abs(this.v.y) < 1.05; l.el.style.display = show ? "" : "none";
      if (!show) continue; l.w ||= l.el.offsetWidth; const h = 26, x = Math.max(l.w / 2 + 4, Math.min(this.size.x - l.w / 2 - 4, ((this.v.x + 1) / 2) * this.size.x)); let y = ((1 - this.v.y) / 2) * this.size.y - (l.mid ? 0 : 24);
      if (!l.mid) { for (let k = 0; k < 12; k++) { const o = put.find((q) => Math.abs(q[1] - y) < h && Math.abs(q[0] - x) < (q[2] + l.w) / 2 + 3); if (!o) break; y = o[1] - h; } y = Math.max(15, y); put.push([x, y, l.w]); }
      l.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`;
    }
  }
  dispose() {
    this.ro.disconnect(); this.orbit.dispose(); this.clearLabels(); this.box.remove(); empty(this.scene); this.scene.environment?.dispose(); this.renderer.dispose(); this.renderer.forceContextLoss(); this.renderer.domElement.remove();
  }
}
/** Removes everything inside a group and frees its memory. */
export function empty(g: T.Object3D) { g.traverse((o) => { const m = o as T.Mesh; if (o === g) return; m.geometry?.dispose(); for (const k of [m.material].flat()) if (k) { (k as T.MeshStandardMaterial).map?.dispose(); k.dispose(); } }); g.clear(); }
export const mat = (color: number, o: T.MeshStandardMaterialParameters = {}) => new T.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.05, ...o });
export const metal = (color = C.steel, o: T.MeshStandardMaterialParameters = {}) => mat(color, { metalness: 0.85, roughness: 0.32, ...o });
export function mesh(g: T.BufferGeometry, m: T.Material, to?: T.Object3D, x = 0, y = 0, z = 0) { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; to?.add(o); return o; }
export const box = (w: number, h: number, d: number, r = 0.04) => { const s = new T.Shape(), a = w / 2 - r, b = h / 2 - r; s.absarc(a, b, r, 0, Math.PI / 2, false); s.absarc(-a, b, r, Math.PI / 2, Math.PI, false); s.absarc(-a, -b, r, Math.PI, Math.PI * 1.5, false); s.absarc(a, -b, r, Math.PI * 1.5, Math.PI * 2, false); const g = new T.ExtrudeGeometry(s, { depth: d - 2 * Math.min(r, d / 4), bevelEnabled: true, bevelSize: 0, bevelThickness: Math.min(r, d / 4), bevelSegments: 1, curveSegments: 5 }); g.translate(0, 0, -(d - 2 * Math.min(r, d / 4)) / 2); return g; };
/** A round bar from a to b. */
export function rod(a: T.Vector3, b: T.Vector3, r: number, m: T.Material, to?: T.Object3D) { const o = mesh(new T.CylinderGeometry(r, r, 1, 20), m, to); lay(o, a, b); return o; }
const UP = new T.Vector3(0, 1, 0), D = new T.Vector3();
export function lay(o: T.Object3D, a: T.Vector3, b: T.Vector3) { D.subVectors(b, a); const l = D.length() || 1e-6; o.position.copy(a).addScaledVector(D, 0.5); o.scale.set(1, l, 1); o.quaternion.setFromUnitVectors(UP, D.multiplyScalar(1 / l)); }
/** An arrow whose length and direction can be set. */
export class Arrow extends T.Group {
  private s: T.Mesh; private h: T.Mesh;
  constructor(color: number, private w = 0.05, to?: T.Object3D) { super(); const m = mat(color, { emissive: color, emissiveIntensity: 0.35 }); this.s = mesh(new T.CylinderGeometry(w, w, 1, 14), m, this); this.h = mesh(new T.ConeGeometry(w * 2.6, w * 7, 18), m, this); this.s.castShadow = this.h.castShadow = false; to?.add(this); }
  set(from: T.Vector3, dir: T.Vector3) { const l = dir.length(); this.visible = l > 0.02; if (!this.visible) return this; const k = Math.min(this.w * 7, l * 0.5); this.position.copy(from); this.quaternion.setFromUnitVectors(UP, D.copy(dir).normalize()); this.h.scale.setScalar(k / (this.w * 7)); this.h.position.y = l - k / 2; this.s.scale.y = Math.max(0.001, l - k); this.s.position.y = (l - k) / 2; return this; }
}
/** A line that grows, and forgets its oldest points. */
export class Trail extends T.Line {
  private n = 0; private a: Float32Array;
  constructor(private max: number, color: number, to?: T.Object3D) { const g = new T.BufferGeometry(), a = new Float32Array(max * 3); g.setAttribute("position", new T.BufferAttribute(a, 3)); g.setDrawRange(0, 0); super(g, new T.LineBasicMaterial({ color })); this.a = a; this.frustumCulled = false; to?.add(this); }
  add(p: T.Vector3): this; add(...o: T.Object3D[]): this;
  add(p: any): this { if (!(p instanceof T.Vector3)) return super.add(p); if (!this.a) return this; if (this.n === this.max) { this.a.copyWithin(0, 3); this.n--; } p.toArray(this.a, this.n++ * 3); this.geometry.attributes.position.needsUpdate = true; this.geometry.setDrawRange(0, this.n); return this; }
  wipe() { this.n = 0; this.geometry.setDrawRange(0, 0); }
}
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const fix = (n: number, d = 2) => { const s = (Math.abs(n) < 0.5 * 10 ** -d ? 0 : n).toFixed(d).replace("-", "−"); return s; };
export const TAU = Math.PI * 2, rad = Math.PI / 180;
/** A soft tone, for the machines that make music. The sound starts only after a press, as browsers require. */
let ac: AudioContext | null = null;
export function tone(hz: number, vol = 0.18) { try { ac ??= new AudioContext(); ac.resume(); const t = ac.currentTime; for (const [k, v] of [[1, 1], [2, 0.35], [3, 0.12]]) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = hz * k; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0008, t + 1.1 / k); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 1.2); } } catch { /* no sound here */ } }
