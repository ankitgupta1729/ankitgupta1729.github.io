import * as T from "three"; import { Stage, C, mat, metal, mesh, box, TAU, fix, tone, rod, V } from "../stage"; import type { Get, Sim } from "../types";
const TUNES: Record<string, number[][]> = { scale: [[0, 1, 2, 3, 4, 5, 6, 7], [7, 6, 5, 4, 3, 2, 1, 0]], twinkle: [[0, 0, 4, 4, 5, 5, 4, -1], [3, 3, 2, 2, 1, 1, 0, -1]], canon: [[7, 4, 5, 2, 3, 0, 3, 4], [9, 6, 7, 4, 5, 2, 5, 6]] }, HZ = [261.63, 293.66, 329.63, 349.23, 392, 440, 493.88, 523.25, 587.33, 659.25];
export default function (st: Stage, get: Get): Sim {
  st.view(0.6, 3.6, 8.2, 0.1, 1.4, 0, 3, 18); st.floor(0, 6.5); const g = st.root, cream = mat(0xf6ead2), navy = mat(0x26306e, { roughness: 0.35 }), wood = mat(C.wood, { roughness: 0.55 });
  mesh(box(5.4, 0.5, 2.9, 0.1), wood, g, 0, 0.27); // the box that holds the cams, its front open to view
  const win = mesh(box(2.3, 0.34, 0.06, 0.06), mat(0x141836), g, -1.15, 0.27, 1.44); win.castShadow = false;
  // the piano
  mesh(box(1.7, 0.42, 2.3, 0.1), navy, g, 1.55, 1.42); for (const [x, z] of [[1, 0.95], [1, -0.95], [2.2, 0]]) mesh(new T.CylinderGeometry(0.09, 0.06, 0.75, 20), navy, g, x, 0.86, z); const lid = mesh(box(1.7, 0.06, 2.3, 0.03), navy, g, 1.75, 2.2, -0.75); lid.rotation.x = 0.95; mesh(new T.CylinderGeometry(0.025, 0.025, 0.95, 10), metal(C.gold), g, 1.9, 2.0, 0.35).rotation.x = -0.35; mesh(box(0.05, 0.42, 1.2, 0.02), navy, g, 1.0, 1.85).rotation.z = -0.2;
  const keys = HZ.map((_, i) => { const k = new T.Group(); k.position.set(0.72, 1.44, 1.0 - i * 0.222); g.add(k); mesh(box(0.62, 0.1, 0.2, 0.02), mat(C.white), k, -0.31); return k; }); [0, 1, 3, 4, 5, 7, 8].forEach((i) => mesh(box(0.34, 0.1, 0.11, 0.02), mat(0x15182a), g, 0.55, 1.53, 0.89 - i * 0.222));
  // the player
  mesh(box(0.8, 0.12, 0.9, 0.05), mat(C.coral), g, -1.0, 1.14); mesh(new T.CylinderGeometry(0.1, 0.16, 0.6, 20), metal(), g, -1.0, 0.8); mesh(new T.CapsuleGeometry(0.42, 0.62, 10, 28), cream, g, -1.0, 1.85); mesh(new T.CylinderGeometry(0.05, 0.05, 0.03, 16), mat(C.coral), g, -0.58, 1.75).rotation.z = Math.PI / 2;
  const head = new T.Group(); head.position.set(-1.0, 2.55, 0); g.add(head); mesh(new T.SphereGeometry(0.42, 36, 28), cream, head, 0, 0.32); for (const z of [0.16, -0.16]) mesh(new T.SphereGeometry(0.06, 16, 12), mat(0x15182a, { roughness: 0.2 }), head, 0.37, 0.36, z); mesh(new T.SphereGeometry(0.44, 36, 20, 0, TAU, 0, 1.2), mat(0x3a2418, { roughness: 0.8 }), head, -0.03, 0.34); for (const z of [0.42, -0.42]) mesh(new T.CylinderGeometry(0.1, 0.1, 0.08, 20), mat(C.coral), head, 0, 0.32, z).rotation.x = Math.PI / 2;
  const arms = [0.42, -0.42].map((z) => { const a = new T.Group(); a.position.set(-0.95, 2.12, z); g.add(a); mesh(new T.CapsuleGeometry(0.11, 1.12, 8, 18), cream, a, 0.55, -0.15).rotation.z = 1.32; mesh(new T.SphereGeometry(0.14, 20, 16), mat(C.coral), a, 1.2, -0.31); return a; });
  // the shaft, two cams and the followers that ride on them
  const shaft = new T.Group(); shaft.position.set(-1.15, 0.27, 1.62); g.add(shaft); mesh(new T.CylinderGeometry(0.05, 0.05, 2.9, 20), metal(), shaft).rotation.z = Math.PI / 2; const camG = [new T.Group(), new T.Group()]; camG.forEach((c, i) => { c.position.x = i ? 0.55 : -0.55; shaft.add(c); });
  const crank = new T.Group(); crank.position.x = -1.5; shaft.add(crank); mesh(box(0.09, 0.75, 0.16, 0.03), metal(C.gold), crank, 0, 0.32); mesh(new T.CylinderGeometry(0.11, 0.11, 0.42, 20), mat(C.coral), crank, -0.24, 0.66).rotation.z = Math.PI / 2;
  const rods = [0, 1].map((i) => { const r = new T.Group(); r.position.set(-1.15 + (i ? 0.55 : -0.55), 0, 1.62); g.add(r); mesh(new T.SphereGeometry(0.06, 16, 12), metal(C.gold), r); mesh(new T.CylinderGeometry(0.035, 0.035, 0.62, 12), metal(), r, 0, 0.32); return r; }), wires = arms.map(() => rod(V(), V(0, 1, 0), 0.018, metal(C.gold), g));
  const shape = get<string>; const R = (i: number, a: number) => { const l = get("lift") / 100, t = (((a + (i ? 0.5 : 0) * TAU) % TAU) + TAU) % TAU / TAU; const k = shape("cam"); return 0.17 + l * (k === "snail" ? 1 - t : k === "heart" ? 1 - Math.abs(2 * t - 1) : (1 + Math.cos(t * TAU)) / 2); }; // distance from the shaft to the rim
  let built = ""; const build = () => { const key = shape("cam") + get("lift"); if (key === built) return; built = key; camG.forEach((c, i) => { const old = c.children[0] as T.Mesh; if (old) { old.geometry.dispose(); (old.material as T.Material).dispose(); c.clear(); } const s = new T.Shape(); for (let k = 0; k <= 120; k++) { const a = (k / 120) * TAU, r = R(i, a); s[k ? "lineTo" : "moveTo"](r * Math.cos(a), r * Math.sin(a)); } const m = mesh(new T.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: false }), mat(i ? C.sky : C.coral), c); m.rotation.y = Math.PI / 2; m.position.x = -0.06; }); };
  st.label("Crank", crank.children[1], () => get<boolean>("labels")); st.label("Cam", camG[1], () => get<boolean>("labels")); st.label("Follower", rods[0].children[0], () => get<boolean>("labels"));
  let turn = 0, hit = [false, false], step = [0, 0], notes = 0, last = 0; const a = V(), b = V(), aim = [1, 0];
  return {
    frame(dt) {
      build(); turn += (get("speed") / 60) * TAU * dt; shaft.rotation.x = -turn; const lift = Math.max(0.01, get("lift") / 100), tune = TUNES[shape("tune")] ?? TUNES.scale;
      // The rim point above the shaft has shaft angle (turn + 90°) in the cam's own frame
      [0, 1].forEach((i) => {
        const r = R(i, turn + Math.PI / 2), up = (r - 0.17) / lift; rods[i].position.y = 0.27 + r + 0.06; const A = arms[i]; const idx = tune[i][step[i] % tune[i].length], n = (idx < 0 ? 0 : idx), key = idx < 0 ? null : keys[n % 10]; aim[i] += (n - aim[i]) * (dt ? 1 - Math.exp(-dt * 12) : 1); const kz = 1.0 - aim[i] * 0.222; A.rotation.y = -Math.atan2(kz - A.position.z, 1.45); const down = 1 - up; A.rotation.z = -0.36 + up * lift * 1.5; const press = down > 0.9 && idx >= 0;
        if (key) key.rotation.z += ((press ? 0.09 : 0) - key.rotation.z) * 0.6; if (press && !hit[i]) { hit[i] = true; notes++; last = n; if (dt && get<boolean>("sound")) tone(HZ[n % 10]); } if (down < 0.6 && hit[i]) { hit[i] = false; step[i]++; }
        a.set(rods[i].position.x, rods[i].position.y + 0.62, 1.62); b.set(-0.55, -0.02, 0).applyEuler(A.rotation).add(A.position); const w = wires[i], d = b.clone().sub(a); w.position.copy(a).addScaledVector(d, 0.5); w.scale.y = d.length(); w.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
      });
      keys.forEach((k) => { if (k.rotation.z > 0) k.rotation.z *= 0.86; }); head.rotation.z = -0.12 + Math.sin(turn) * 0.09;
    },
    read() { return [["Crank turned", fix(((turn / TAU) * 360) % 360, 0) + "°"], ["Notes played", String(notes)], ["Last note", "CDEFGABCDE"[last]], ["Notes a minute", fix(get("speed") * 2, 0)]]; }, press() { notes = 0; step = [0, 0]; hit = [true, true]; },
  };
}
