import * as T from "three"; import { Stage, C, mat, metal, mesh, fix, V, Trail } from "../stage"; import type { Get, Sim } from "../types";
// Special relativity with two light clocks. Each clock is a flash of light bouncing between two mirrors 2 units apart; light moves at
// CV units per second in every frame. Whatever moves relative to the chosen frame has its clock advance by dt/γ and its length along
// the motion shrunk by 1/γ, with γ = 1/√(1 − β²). Nothing else is faked: the slanted path of the moving flash comes from moving the
// clock while its own time runs slow.
const CV = 3, LC = 2, SPAN = 17, POST = 2.5, NP = 220;
export default function (st: Stage, get: Get): Sim {
  st.view(1.4, 3.6, 19.5, 0, 1.9, 0, 6, 36); const g = st.root; st.scene.background = new T.Color(0x070a1f); st.sun.position.set(4, 10, 9);
  const sp: number[] = []; for (let i = 0; i < 900; i++) { const v = V().randomDirection().multiplyScalar(80 + Math.random() * 40); if (v.z > -10) v.z = -Math.abs(v.z) - 20; sp.push(v.x, v.y, v.z); } const sg = new T.BufferGeometry(); sg.setAttribute("position", new T.Float32BufferAttribute(sp, 3)); g.add(new T.Points(sg, new T.PointsMaterial({ color: 0xb8c2ff, size: 0.25 })));
  const glowT = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 64; const x = cv.getContext("2d")!, q = x.createRadialGradient(32, 32, 2, 32, 32, 32); q.addColorStop(0, "rgba(255,240,190,1)"); q.addColorStop(0.35, "rgba(255,210,110,.5)"); q.addColorStop(1, "rgba(255,180,80,0)"); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(cv); })();
  // A light clock: a glass tube, a mirror at each end and a flash of light.
  const clock = (to: T.Object3D, y0: number) => { const c = new T.Group(); c.position.y = y0; to.add(c); const mir = metal(0xdfe6f5, { roughness: 0.08 }); mesh(new T.CylinderGeometry(0.42, 0.46, 0.08, 40), mir, c, 0, 0, 0); mesh(new T.CylinderGeometry(0.46, 0.42, 0.08, 40), mir, c, 0, LC + 0.08, 0); mesh(new T.CylinderGeometry(0.5, 0.5, 0.06, 40), mat(0x3a4266), c, 0, -0.07, 0); mesh(new T.CylinderGeometry(0.5, 0.5, 0.06, 40), mat(0x3a4266), c, 0, LC + 0.15, 0);
    const tube = new T.Mesh(new T.CylinderGeometry(0.44, 0.44, LC, 40, 1, true), new T.MeshStandardMaterial({ color: 0xbfd6ff, transparent: true, opacity: 0.14, roughness: 0.05, metalness: 0.1, side: T.DoubleSide, depthWrite: false })); tube.position.y = LC / 2 + 0.04; c.add(tube);
    const ph = mesh(new T.SphereGeometry(0.09, 16, 12), new T.MeshBasicMaterial({ color: 0xfff2c8 }), c); const s = new T.Sprite(new T.SpriteMaterial({ map: glowT, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); s.scale.setScalar(0.9); ph.add(s); return { c, ph }; };
  // The platform where you stand, with lamp posts.
  const deck = mesh(new T.BoxGeometry(2 * SPAN + 4, 0.25, 2.6), mat(0x39406a, { roughness: 0.7, metalness: 0.3 }), g, 0, -1.25, 1.9); deck.receiveShadow = true;
  mesh(new T.BoxGeometry(2 * SPAN + 4, 0.06, 0.1), mat(C.gold, { emissive: C.gold, emissiveIntensity: 0.5 }), g, 0, -1.1, 0.62);
  const posts = new T.InstancedMesh(new T.CylinderGeometry(0.05, 0.07, 1.4, 10).translate(0, 0.7, 0), metal(0x8d96b0), NP), lamps = new T.InstancedMesh(new T.SphereGeometry(0.11, 12, 8), new T.MeshStandardMaterial({ color: 0x9fd3ff, emissive: 0x7cc7ff, emissiveIntensity: 1 }), NP); g.add(posts, lamps); posts.frustumCulled = lamps.frustumCulled = false;
  const plat = new T.Group(); plat.position.set(0, -1.12, 1.9); g.add(plat); const mine = clock(plat, 0.1); mesh(new T.CylinderGeometry(0.55, 0.65, 0.12, 40), mat(0x2b3150), plat, 0, 0, 0);
  // A sleek visiting ship carrying the same kind of clock on its back.
  const ship = new T.Group(); ship.position.set(0, 2.5, -1.2); g.add(ship);
  const hullP = [[0, -3.2], [0.32, -3.15], [0.62, -2.9], [0.78, -2.3], [0.82, -1], [0.8, 1.2], [0.72, 2.4], [0.5, 3.0], [0.2, 3.3], [0, 3.35]].map(([r, x]) => new T.Vector2(r, x));
  const hull = mesh(new T.LatheGeometry(hullP, 48), mat(0xe9edf5, { roughness: 0.35, metalness: 0.25 }), ship); hull.rotation.z = -Math.PI / 2;
  const stripe = mesh(new T.CylinderGeometry(0.825, 0.825, 0.12, 48, 1, true), mat(C.blue, { emissive: C.blue, emissiveIntensity: 0.25, side: T.DoubleSide }), ship, 1.6, 0, 0); stripe.rotation.z = Math.PI / 2; const stripe2 = stripe.clone(); stripe2.position.x = -1.8; ship.add(stripe2);
  for (const wx of [2.55, 2.2, 1.0, -0.9, -1.25, -2.3]) mesh(new T.SphereGeometry(0.09, 12, 8), mat(0x1c2442, { metalness: 0.8, roughness: 0.1, emissive: 0x7cc7ff, emissiveIntensity: 0.3 }), ship, wx, 0.28, 0.74);
  const glowE = mesh(new T.SphereGeometry(0.45, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), new T.MeshBasicMaterial({ color: 0x8fb4ff, transparent: true, opacity: 0.7, blending: T.AdditiveBlending, depthWrite: false }), ship, -3.15, 0, 0); glowE.rotation.z = Math.PI / 2;
  mesh(new T.CylinderGeometry(0.55, 0.7, 0.2, 40), mat(0x2b3150), ship, 0, 0.82, 0); const theirs = clock(ship, 0.92);
  const trail = new Trail(700, C.gold, g); (trail.material as T.LineBasicMaterial).transparent = true; (trail.material as T.LineBasicMaterial).opacity = 0.8;
  const on = () => get<boolean>("labels"), fr = () => get<string>("frame");
  const tagMine = new T.Object3D(); tagMine.position.y = LC + 0.55; plat.add(tagMine); const tagThem = new T.Object3D(); tagThem.position.y = LC + 1.45; ship.add(tagThem);
  const lMine = st.label("", tagMine, on), lThem = st.label("", tagThem, on); const tagS = new T.Object3D(); tagS.position.set(0, -0.6, 0.9); ship.add(tagS); st.label("Moving things are shorter along their motion", tagS, () => on() && get("beta") > 0.3 && fr() === "ground"); const tagP = new T.Object3D(); tagP.position.set(0, -0.55, 1.5); plat.add(tagP); st.label("Moving things are shorter along their motion", tagP, () => on() && get("beta") > 0.3 && fr() === "ship");
  let tg = 0, ts = 0, x = -SPAN, px = 0;
  const gam = () => 1 / Math.sqrt(1 - get("beta") ** 2);
  const flashY = (tau: number) => { const p = ((CV * tau) / LC) % 2; return 0.08 + LC * (p < 1 ? p : 2 - p) - 0.02; };
  const M4 = new T.Matrix4(), Q = new T.Quaternion();
  const place = () => {
    const G = gam(), groundView = fr() === "ground";
    ship.position.x = groundView ? x : 0; ship.scale.x = groundView ? 1 / G : 1; plat.position.x = groundView ? 0 : px; plat.scale.x = groundView ? 1 : 1 / G;
    // Lamp posts at rest spacing in your frame, squeezed together when the platform is the thing moving.
    const spc = groundView ? POST : POST / G, off = groundView ? 0 : ((px % spc) + spc) % spc, n = Math.min(NP, Math.ceil((2 * SPAN + 4) / spc)); for (let i = 0; i < NP; i++) { const xx = -SPAN - 2 + off + i * spc; const ok = i < n && xx <= SPAN + 2; M4.compose(V(xx, -1.12, 3.0), Q, ok ? V(groundView ? 1 : 1 / G, 1, 1) : V(0, 0, 0)); posts.setMatrixAt(i, M4); M4.compose(V(xx, 0.33, 3.0), Q, ok ? V(groundView ? 1 : 1 / G, 1, 1) : V(0, 0, 0)); lamps.setMatrixAt(i, M4); } posts.instanceMatrix.needsUpdate = lamps.instanceMatrix.needsUpdate = true;
    mine.ph.position.y = flashY(tg); theirs.ph.position.y = flashY(ts);
    lMine.textContent = "Your clock: " + fix(tg * CV / (2 * LC), 1) + " ticks"; lThem.textContent = "Traveller's clock: " + fix(ts * CV / (2 * LC), 1) + " ticks";
  };
  const wipe = () => trail.wipe();
  place();
  return {
    frame(dt) {
      if (dt) { const G = gam(), b = get("beta"); if (fr() === "ground") { tg += dt; ts += dt / G; x += b * CV * dt; if (x > SPAN) { x = -SPAN; wipe(); } } else { ts += dt; tg += dt / G; px -= b * CV * dt; if (px < -SPAN) { px = SPAN; wipe(); } } }
      place(); if (get<boolean>("trail") && dt) { const w = V(); (fr() === "ground" ? theirs : mine).ph.getWorldPosition(w); trail.add(w); } trail.visible = get<boolean>("trail");
    },
    change(id) { if (id === "frame" || id === "beta") wipe(); place(); },
    press() { tg = ts = 0; x = -SPAN; px = SPAN * 0.6; wipe(); place(); },
    read() { const b = get("beta"), G = gam(), mov = fr() === "ground" ? "The traveller's" : "Your"; return [["Speed", fix(b, 2) + " c = " + Math.round(b * 299792.458).toLocaleString("en") + " km/s"], ["Time stretch γ = 1/√(1 − v²/c²)", fix(G, 3)], [mov + " clock runs at", fix(100 / G, 1) + "% of the rate of the other"], ["Length along the motion", fix(100 / G, 1) + "% of its length at rest"], ["While one clock ticks 100 times, the moving one ticks", fix(100 / G, 1)]]; },
  };
}
