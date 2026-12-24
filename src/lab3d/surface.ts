import * as T from "three"; import { V } from "./stage";
const RAMP = [0x2a3bd1, 0x2f8fe0, 0x3fc79a, 0xf2c14b, 0xff6f52].map((c) => new T.Color(c));
export function shade(t: number, out: T.Color) { const x = Math.min(0.9999, Math.max(0, t)) * 4, i = Math.floor(x); return out.copy(RAMP[i]).lerp(RAMP[i + 1], x - i); }
/** A height map: y = f(x, z), coloured by height, with grid lines drawn on it. */
export class Surface {
  mesh: T.Mesh; lines: T.LineSegments; lo = 0; hi = 1;
  constructor(to: T.Object3D, public half: number, public n = 110) {
    const g = new T.PlaneGeometry(half * 2, half * 2, n, n); g.rotateX(-Math.PI / 2); g.setAttribute("color", new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3)); this.mesh = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 0.5, metalness: 0.05, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })); this.mesh.receiveShadow = true; to.add(this.mesh);
    const idx: number[] = [], w = n + 1, k = 5; for (let i = 0; i <= n; i += k) for (let j = 0; j < n; j++) idx.push(i * w + j, i * w + j + 1, j * w + i, (j + 1) * w + i); const l = new T.BufferGeometry(); l.setAttribute("position", g.attributes.position); l.setIndex(idx); this.lines = new T.LineSegments(l, new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.2 })); to.add(this.lines);
  }
  /** f gives the height; clip keeps wild functions on screen. */
  set(f: (x: number, z: number) => number, clip = Infinity, range?: [number, number]) {
    const p = this.mesh.geometry.attributes.position as T.BufferAttribute, c = this.mesh.geometry.attributes.color as T.BufferAttribute, col = new T.Color(); let lo = Infinity, hi = -Infinity; for (let i = 0; i < p.count; i++) { let y = f(p.getX(i), p.getZ(i)); if (!Number.isFinite(y)) y = NaN; else { y = Math.max(-clip, Math.min(clip, y)); lo = Math.min(lo, y); hi = Math.max(hi, y); } p.setY(i, y); } if (range) [lo, hi] = range; if (!(hi - lo > 1e-9)) { lo -= 0.5; hi = lo + 1; } this.lo = lo; this.hi = hi; for (let i = 0; i < p.count; i++) { shade((p.getY(i) - lo) / (hi - lo), col); c.setXYZ(i, col.r, col.g, col.b); } p.needsUpdate = c.needsUpdate = true; this.mesh.geometry.computeVertexNormals(); this.mesh.geometry.boundingSphere = this.lines.geometry.boundingSphere = new T.Sphere(V(), this.half * 3);
  }
}
