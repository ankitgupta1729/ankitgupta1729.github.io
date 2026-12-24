import * as T from "three"; import { Stage, C, mat, metal, mesh, box, rad, fix, V } from "../stage"; import type { Get, Sim } from "../types";
const L1 = 1.8, L2 = 1.6, L3 = 0.75, H = 0.95; // upper arm, forearm, hand, shoulder height
export default function (st: Stage, get: Get): Sim {
  st.view(5.4, 3.6, 5.6, 0, 1.4, 0, 3, 18); st.floor(0, 6); const g = st.root;
  mesh(new T.CylinderGeometry(0.75, 0.9, 0.35, 48), mat(C.dark), g, 0, 0.175); const yaw = new T.Group(); yaw.position.y = 0.35; g.add(yaw); mesh(new T.CylinderGeometry(0.55, 0.6, 0.18, 48), metal(), yaw, 0, 0.09); for (const z of [-0.3, 0.3]) mesh(box(0.5, 0.75, 0.12, 0.12), mat(C.blue), yaw, 0, 0.5, z);
  const joint = (to: T.Object3D, r = 0.24, w = 0.62) => { mesh(new T.CylinderGeometry(r, r, w, 36), metal(), to).rotation.x = Math.PI / 2; mesh(new T.CylinderGeometry(r * 0.55, r * 0.55, w + 0.08, 6), mat(C.gold, { metalness: 0.5 }), to).rotation.x = Math.PI / 2; };
  const link = (to: T.Object3D, l: number, w: number, c: number) => { mesh(box(l, w, 0.34, w / 2.2), mat(c), to, l / 2); mesh(box(l * 0.55, w * 0.4, 0.36, w * 0.18), mat(C.dark), to, l / 2); };
  const sh = new T.Group(), el = new T.Group(), wr = new T.Group(); sh.position.y = H - 0.35; yaw.add(sh); link(sh, L1, 0.42, C.coral); joint(sh, 0.27, 0.8); el.position.x = L1; sh.add(el); link(el, L2, 0.34, C.white); joint(el); wr.position.x = L2; el.add(wr); joint(wr, 0.18, 0.5); mesh(box(0.34, 0.3, 0.34, 0.06), mat(C.blue), wr, 0.24);
  const fingers = [1, -1].map((k) => { const f = new T.Group(); f.position.set(0.4, k * 0.1, 0); wr.add(f); mesh(box(0.38, 0.08, 0.2, 0.03), metal(C.steel), f, 0.18, 0); mesh(box(0.1, 0.06, 0.2, 0.02), mat(C.dark), f, 0.32, -k * 0.05); return f; });
  const ball = mesh(new T.SphereGeometry(0.12, 28, 20), mat(C.gold, { emissive: C.gold, emissiveIntensity: 0.4 }), g), tip = new T.Object3D(); tip.position.x = L3; wr.add(tip);
  const reach = mesh(new T.SphereGeometry(L1 + L2 + L3, 48, 32, 0, Math.PI * 2, 0, Math.PI / 1.7), new T.MeshBasicMaterial({ color: C.sky, transparent: true, opacity: 0.07, side: T.DoubleSide, depthWrite: false }), g, 0, H); reach.castShadow = reach.receiveShadow = false; const wire = new T.LineSegments(new T.WireframeGeometry(new T.SphereGeometry(L1 + L2 + L3, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2)), new T.LineBasicMaterial({ color: C.sky, transparent: true, opacity: 0.12 })); reach.add(wire);
  st.label("Target", ball, () => get<string>("mode") === "reach");
  const q = [0.4, 1.2, -1.4, -0.8], want = [...q]; let ok = true; const p = V();
  const goal = () => {
    if (get<string>("mode") === "joints") { want[0] = get("waist") * rad; want[1] = get("shoulder") * rad; want[2] = get("elbow") * rad; want[3] = get("wrist") * rad; ok = true; return; }
    const x = get("x"), y = get("y"), z = get("z"), a = -rad * get("pitch"), r = Math.hypot(x, z), wx = r - L3 * Math.cos(a), wy = y - H - L3 * Math.sin(a), d = Math.hypot(wx, wy), dd = Math.min(L1 + L2 - 1e-4, Math.max(Math.abs(L1 - L2) + 1e-4, d)); ok = Math.abs(dd - d) < 1e-3;
    const e = -Math.acos((dd * dd - L1 * L1 - L2 * L2) / (2 * L1 * L2)), s = Math.atan2(wy, wx) - Math.atan2(L2 * Math.sin(e), L1 + L2 * Math.cos(e)); want[0] = Math.atan2(-z, x); want[1] = s; want[2] = e; want[3] = a - s - e;
  };
  return {
    frame(dt) { goal(); const k = dt ? 1 - Math.exp(-dt * 7) : 1; want.forEach((w, i) => { let d = w - q[i]; if (i === 0) d = Math.atan2(Math.sin(d), Math.cos(d)); q[i] += d * k; }); yaw.rotation.y = q[0]; sh.rotation.z = q[1]; el.rotation.z = q[2]; wr.rotation.z = q[3]; const o = (1 - get("grip") / 100) * 0.12; fingers[0].position.y = 0.05 + o; fingers[1].position.y = -0.05 - o; const m = get<string>("mode") === "reach"; ball.visible = m; ball.position.set(get<number>("x"), get<number>("y"), get<number>("z")); (ball.material as T.MeshStandardMaterial).color.set(ok ? C.gold : C.red); (ball.material as T.MeshStandardMaterial).emissive.set(ok ? C.gold : C.red); reach.visible = get<boolean>("space"); },
    read() { yaw.updateWorldMatrix(true, true); tip.getWorldPosition(p); const d = q.map((a) => fix(Math.atan2(Math.sin(a), Math.cos(a)) / rad, 0) + "°"); return [["Waist, shoulder", d[0] + ", " + d[1]], ["Elbow, wrist", d[2] + ", " + d[3]], ["Fingertips at", `${fix(p.x, 1)}, ${fix(p.y, 1)}, ${fix(p.z, 1)}`], ["Target", get<string>("mode") !== "reach" ? "Not used" : ok ? "In reach" : "Too far or too close"]]; },
  };
}
