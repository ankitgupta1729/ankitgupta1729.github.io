// Tools shared by every 3D model: look (wireframe, grid, views, turn by itself), measure (size, parts, triangles, frame rate),
// and take away (a photo, a short video, and the model as STL, GLB or OBJ for a 3D printer or another program).
import * as T from "three";
import type { Stage } from "./stage";

/** Size, parts and triangles of what the model is made of (the floor and helpers are left out). */
export function facts(st: Stage) {
  let meshes = 0, tris = 0; const box = new T.Box3();
  st.root.updateMatrixWorld(true);
  st.root.traverseVisible((o) => { const m = o as T.Mesh; if (!m.isMesh || !m.geometry) return; meshes++; const g = m.geometry; tris += (g.index ? g.index.count : g.attributes.position?.count ?? 0) / 3; box.expandByObject(m); });
  const s = box.isEmpty() ? new T.Vector3() : box.getSize(new T.Vector3());
  return { meshes, tris: Math.round(tris), size: s };
}

const wired = new WeakMap<T.Material, boolean>();
export function wireframe(st: Stage, on: boolean) {
  st.root.traverse((o) => { const m = (o as T.Mesh).material; if (!(o as T.Mesh).isMesh || !m) return; for (const k of [m].flat()) { if (!wired.has(k)) wired.set(k, (k as T.MeshStandardMaterial).wireframe ?? false); (k as T.MeshStandardMaterial).wireframe = on || wired.get(k)!; } });
}

const helperOf = new WeakMap<Stage, T.Group>();
export function grid(st: Stage, on: boolean) {
  let helpers = helperOf.get(st) ?? null;
  if (on && !helpers) { helpers = new T.Group(); helpers.name = "helpers"; const g = new T.GridHelper(12, 24, 0x8ea0ff, 0x3a4380); (g.material as T.Material).transparent = true; (g.material as T.Material).opacity = 0.55; g.position.y = 0.002; helpers.add(g, new T.AxesHelper(2.2)); helperOf.set(st, helpers); }
  if (!helpers) return; if (on) st.scene.add(helpers); else st.scene.remove(helpers);
}

/** Look from the front, the side or above, keeping the same distance. */
export function look(st: Stage, side: "front" | "side" | "top") {
  const t = st.orbit.target, d = st.camera.position.distanceTo(t);
  st.camera.position.copy(t).add(side === "front" ? new T.Vector3(0, d * 0.12, d) : side === "side" ? new T.Vector3(d, d * 0.12, 0) : new T.Vector3(0, d, 0.001)); st.orbit.update();
}

const save = (blob: Blob, name: string) => { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };

/** A photo of the model as it is now. Drawn again first, because the picture is only kept until the next frame. */
export function photo(st: Stage, name: string) {
  return new Promise<void>((ok) => { st.render(); st.renderer.domElement.toBlob((b) => { if (b) save(b, name + ".png"); ok(); }, "image/png"); });
}

/** Records the model for a few seconds as a WebM video. */
export function record(st: Stage, name: string, seconds: number, tick: (left: number) => void) {
  const cv = st.renderer.domElement as HTMLCanvasElement; if (!cv.captureStream || !(window as any).MediaRecorder) return Promise.reject(new Error("This browser can't record video."));
  const type = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm", "video/mp4"].find((t) => MediaRecorder.isTypeSupported(t)) || "";
  const rec = new MediaRecorder(cv.captureStream(30), type ? { mimeType: type, videoBitsPerSecond: 5e6 } : undefined), parts: Blob[] = [];
  rec.ondataavailable = (e) => e.data.size && parts.push(e.data);
  return new Promise<void>((ok) => { rec.onstop = () => { save(new Blob(parts, { type: rec.mimeType || "video/webm" }), name + (/mp4/.test(rec.mimeType) ? ".mp4" : ".webm")); ok(); }; rec.start(250); let left = seconds; tick(left); const t = setInterval(() => { left--; tick(left); if (left <= 0) { clearInterval(t); rec.stop(); } }, 1000); });
}

/**
 * The model as a file. STL is what slicers for 3D printers read (shapes only, in millimetres, Z up).
 * GLB keeps colours and materials, for Blender, a game engine or a web viewer. OBJ is the oldest common format.
 * Lines, points and labels have no thickness, so they are left out.
 */
export async function download(st: Stage, kind: "stl" | "glb" | "obj", name: string, mm = 50) {
  const copy = new T.Group(); st.root.updateMatrixWorld(true);
  st.root.traverseVisible((o) => { const m = o as T.Mesh; if (!m.isMesh || !m.geometry || (m as any).isInstancedMesh) return; const g = m.geometry.clone().applyMatrix4(m.matrixWorld); const k = [m.material].flat()[0] as T.MeshStandardMaterial; copy.add(new T.Mesh(g, kind === "stl" ? undefined : new T.MeshStandardMaterial({ color: k?.color ?? 0xcccccc, metalness: k?.metalness ?? 0, roughness: k?.roughness ?? 0.6 }))); });
  st.root.traverseVisible((o) => { const m = o as T.InstancedMesh; if (!m.isInstancedMesh) return; const M = new T.Matrix4(); for (let i = 0; i < m.count; i++) { m.getMatrixAt(i, M); copy.add(new T.Mesh(m.geometry.clone().applyMatrix4(M.premultiply(m.matrixWorld)), kind === "stl" ? undefined : new T.MeshStandardMaterial({ color: ([m.material].flat()[0] as any)?.color ?? 0xcccccc }))); } });
  if (!copy.children.length) throw new Error("There is nothing solid to save in this view.");
  if (kind === "stl") { // scale so the longest side is mm millimetres, sit it on the bed, and turn Y up into Z up
    const b = new T.Box3().setFromObject(copy), s = b.getSize(new T.Vector3()), k = mm / Math.max(s.x, s.y, s.z, 1e-6);
    copy.children.forEach((c) => (c as T.Mesh).geometry.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2).scale(k, k, k).rotateX(Math.PI / 2));
    const { STLExporter } = await import("three/examples/jsm/exporters/STLExporter.js");
    const out = new STLExporter().parse(copy, { binary: true }) as DataView; save(new Blob([out.buffer as ArrayBuffer], { type: "model/stl" }), name + ".stl");
  } else if (kind === "obj") {
    const { OBJExporter } = await import("three/examples/jsm/exporters/OBJExporter.js"); save(new Blob([new OBJExporter().parse(copy)], { type: "model/obj" }), name + ".obj");
  } else {
    const { GLTFExporter } = await import("three/examples/jsm/exporters/GLTFExporter.js");
    const out = (await new GLTFExporter().parseAsync(copy, { binary: true })) as ArrayBuffer; save(new Blob([out], { type: "model/gltf-binary" }), name + ".glb");
  }
  copy.traverse((o) => (o as T.Mesh).geometry?.dispose());
}

/** Frames drawn per second, measured over the last second. */
export class Rate { private n = 0; private t = 0; value = 0; tick(now: number) { this.n++; if (!this.t) this.t = now; if (now - this.t >= 1000) { this.value = Math.round((this.n * 1000) / (now - this.t)); this.n = 0; this.t = now; } } }

/** Settings in the address, so that a model can be shared exactly as it is. */
export const pack = (v: Record<string, unknown>) => btoa(unescape(encodeURIComponent(JSON.stringify(v)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
export function unpack(s: string): Record<string, unknown> | null { try { return JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/"))))); } catch { return null; } }
