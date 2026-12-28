import * as T from "three"; import { Stage, C, mat, metal, mesh, rod, fix, V, TAU, Arrow } from "../stage"; import type { Get, Sim } from "../types"; import { globe } from "./rocket-to-orbit";
// A stylised modular space station in a circular orbit, seen from beside it. The station flies along +z with the Earth below (-y), so
// in the station's frame the ground and the Sun both turn about the x axis once per lap. Orbit speed and period come from v = √(GM/r)
// and T = 2π√(r³/GM); gravity at the station's height from (R/r)². The station is not a copy of any real one, and much smaller.
const MU = 3.986004e14, RE = 6.371e6, RU = 600, BETA = 0.32;
const SPOT: Record<string, [number, number, number, number, number, number]> = {
  all: [9.8, 5.2, 12.5, 0, -0.2, 0.7], living: [3.0, 0.9, 2.3, 0, -0.05, 1.95], solar: [10.5, 4.2, 6.5, 4.6, 0.6, 0.4], radiators: [6.2, -0.4, 5.6, 2.4, -0.9, 0], dock: [3.2, 1.6, 8.6, 0, -0.1, 4.4], arm: [4.8, 4.6, 5.2, 1.2, 1.7, 0],
};
export default function (st: Stage, get: Get): Sim {
  const g = st.root; st.scene.background = new T.Color(0x02030a); st.scene.environmentIntensity = 0.3; const hemi = st.scene.children.find((o) => (o as T.HemisphereLight).isHemisphereLight) as T.HemisphereLight;
  // Earth, its glow, and stars.
  const earthG = new T.Group(); g.add(earthG); const earth = mesh(new T.SphereGeometry(RU, 160, 96), new T.MeshStandardMaterial({ map: globe(2048), color: 0xb8c4d8, roughness: 0.95 }), earthG); earth.castShadow = false; earth.rotation.set(0.2, 1.1, 0);
  const halo = new T.Mesh(new T.SphereGeometry(RU * 1.03, 96, 48), new T.ShaderMaterial({ side: T.BackSide, transparent: true, blending: T.AdditiveBlending, depthWrite: false, uniforms: { uR: { value: RU }, uH: { value: RU * 0.03 }, uS: { value: new T.Vector3() } }, vertexShader: "varying vec3 vW,vC;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vC=(modelMatrix*vec4(0,0,0,1)).xyz;gl_Position=projectionMatrix*viewMatrix*w;}", fragmentShader: "uniform float uR,uH;uniform vec3 uS;varying vec3 vW,vC;void main(){vec3 d=normalize(vW-cameraPosition),oc=vC-cameraPosition;float t=dot(oc,d),q=t<0.?length(oc):sqrt(max(0.,dot(oc,oc)-t*t)),x=(q-uR)/uH,i=x<0.?0.:exp(-x*4.);vec3 p=normalize(cameraPosition+d*max(t,0.)-vC);float day=smoothstep(-.25,.25,dot(p,uS));gl_FragColor=vec4(vec3(.36,.62,1.)*i*1.25*(.08+.92*day),1.);}" })); earthG.add(halo);
  const sp: number[] = []; for (let i = 0; i < 1600; i++) { const v = V().randomDirection().multiplyScalar(2500); sp.push(v.x, v.y, v.z); } const sg = new T.BufferGeometry(); sg.setAttribute("position", new T.Float32BufferAttribute(sp, 3)); g.add(new T.Points(sg, new T.PointsMaterial({ color: 0xc8d0ff, size: 1.5, sizeAttenuation: false })));
  // Each part keeps its own materials, so that the chosen part can glow.
  const parts: Record<string, T.MeshStandardMaterial[]> = { living: [], solar: [], radiators: [], dock: [], arm: [] };
  const M = (part: string | null, m: T.MeshStandardMaterial) => { if (part) parts[part].push(m); return m; };
  const stn = new T.Group(); g.add(stn);
  const shell = () => mat(0xeef0f4, { roughness: 0.55, metalness: 0.1 });
  const module = (to: T.Object3D, z0: number, z1: number, r: number, m: T.Material, cap0 = true, cap1 = true) => { const p: T.Vector2[] = [], L = z1 - z0; p.push(new T.Vector2(0.0001, -r * 0.35 * +cap0)); for (let i = 1; i <= 6; i++) { const a = (i / 6) * Math.PI / 2; p.push(new T.Vector2(r * Math.sin(a), -r * 0.35 * Math.cos(a) * +cap0)); } p.push(new T.Vector2(r, L)); for (let i = 1; i <= 6; i++) { const a = (i / 6) * Math.PI / 2; p.push(new T.Vector2(r * Math.cos(a), L + r * 0.35 * Math.sin(a) * +cap1)); } const o = mesh(new T.LatheGeometry(p, 40), m, to); o.rotation.x = Math.PI / 2; o.position.z = z0; return o; };
  const ringsOn = (to: T.Object3D, z0: number, z1: number, r: number, n: number, m: T.Material) => { for (let i = 0; i <= n; i++) { const o = mesh(new T.TorusGeometry(r, 0.012, 6, 40), m, to); o.position.z = z0 + ((z1 - z0) * i) / n; } };
  const trim = metal(0xb5bcc9, { roughness: 0.4 });
  // Pressurised modules along the direction of flight.
  const node = shell(); module(stn, -0.55, 0.55, 0.47, node, false, false); ringsOn(stn, -0.5, 0.5, 0.475, 2, trim);
  const lab = shell(); module(stn, -3.4, -0.55, 0.42, lab, true, false); ringsOn(stn, -3.2, -0.7, 0.425, 4, trim);
  const livM = M("living", mat(0xf2efe6, { roughness: 0.55, transparent: true })); const liv = module(stn, 0.55, 3.35, 0.42, livM, false, false); ringsOn(stn, 0.7, 3.2, 0.425, 4, M("living", metal(0xb5bcc9, { roughness: 0.4 })));
  const node2 = shell(); module(stn, 3.35, 4.05, 0.45, node2, false, false);
  const cup = mesh(new T.LatheGeometry([[0.001, -0.2], [0.14, -0.2], [0.2, -0.12], [0.24, 0]].map(([r, y]) => new T.Vector2(r, y)), 8), metal(0x2a3350, { roughness: 0.1 }), stn, 0, -0.42, 0); void cup;
  // Inside the living module: a floating crew member (a plain mannequin), a sleeping bag and handrails.
  const inside = new T.Group(); stn.add(inside); const suit = mat(0x3d5fa8, { roughness: 0.7 }), skin = mat(0xc9a27e, { roughness: 0.6 });
  const crew = new T.Group(); crew.position.set(0, 0, 1.95); inside.add(crew);
  const limb = (a: T.Vector3, b: T.Vector3, r: number, m: T.Material) => { const o = mesh(new T.CapsuleGeometry(r, a.distanceTo(b), 4, 10), m, crew); o.position.copy(a).add(b).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), V().subVectors(b, a).normalize()); return o; };
  limb(V(0, -0.07, 0), V(0, 0.1, 0), 0.075, suit); mesh(new T.SphereGeometry(0.062, 20, 14), skin, crew, 0, 0.25, 0); limb(V(0.045, -0.12, 0), V(0.1, -0.36, 0.06), 0.034, suit); limb(V(-0.045, -0.12, 0), V(-0.08, -0.37, -0.05), 0.034, suit);
  limb(V(0.08, 0.12, 0), V(0.25, 0.05, 0.07), 0.027, suit); limb(V(-0.08, 0.12, 0), V(-0.24, 0.2, -0.05), 0.027, suit); for (const [x, y, z] of [[0.27, 0.04, 0.08], [-0.26, 0.21, -0.06]]) mesh(new T.SphereGeometry(0.03, 10, 8), skin, crew, x, y, z);
  for (const [x, y, z] of [[0.11, -0.4, 0.07], [-0.09, -0.41, -0.06]]) mesh(new T.BoxGeometry(0.06, 0.04, 0.09), mat(0x2b2f3a), crew, x, y, z);
  mesh(new T.CapsuleGeometry(0.07, 0.3, 4, 10), mat(0x4f8f6a, { roughness: 0.8 }), inside, -0.3, 0.05, 1.2); for (const z of [0.9, 1.6, 2.3, 3.0]) rod(V(0.26, 0.26, z - 0.2), V(0.26, 0.26, z + 0.2), 0.012, mat(C.gold), inside);
  mesh(new T.BoxGeometry(0.16, 0.12, 0.1), mat(0x8a8f9c), inside, 0.25, -0.22, 2.6); mesh(new T.BoxGeometry(0.2, 0.18, 0.22), mat(0xd8d0b8, { roughness: 0.9 }), inside, -0.22, -0.2, 2.9);
  const lamp = new T.PointLight(0xfff2dd, 0, 2, 1.5); lamp.position.set(0, 0.25, 1.9); inside.add(lamp);
  // Docking port and a visiting crew capsule (a generic shape).
  const dockM = M("dock", metal(0xc7ccd6, { roughness: 0.35 })); mesh(new T.CylinderGeometry(0.26, 0.3, 0.26, 32), dockM, stn, 0, 0, 4.15).rotation.x = Math.PI / 2; mesh(new T.TorusGeometry(0.27, 0.03, 8, 32), dockM, stn, 0, 0, 4.29);
  const capM = M("dock", mat(0xf4f5f8, { roughness: 0.4 })), cap = mesh(new T.LatheGeometry([[0.001, 0], [0.2, 0], [0.24, 0.05], [0.44, 0.75], [0.46, 0.82], [0.4, 0.9], [0.001, 0.9]].map(([r, y]) => new T.Vector2(r, y)), 40), capM, stn, 0, 0, 4.31); cap.rotation.x = Math.PI / 2;
  mesh(new T.CylinderGeometry(0.46, 0.46, 0.45, 40), M("dock", mat(0x2b3048, { roughness: 0.6 })), stn, 0, 0, 5.44).rotation.x = Math.PI / 2;
  for (const a of [0.6, 2.2, 3.8]) mesh(new T.SphereGeometry(0.035, 10, 8), mat(0x1a2035, { metalness: 0.8, roughness: 0.1 }), stn, Math.cos(a) * 0.3, Math.sin(a) * 0.3, 4.55);
  // The truss: a long beam across the flight direction carrying the arrays, the radiators and the arm.
  const TY = 0.82; mesh(new T.CylinderGeometry(0.12, 0.12, 0.42, 16), trim, stn, 0, 0.55, 0);
  const beamM = metal(0xa9b0bf, { roughness: 0.45 }); for (const [y, z] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) mesh(new T.BoxGeometry(11.4, 0.045, 0.045), beamM, stn, 0, TY + y * 0.17, z * 0.17);
  const NS = 24, brace = new T.InstancedMesh(new T.CylinderGeometry(0.014, 0.014, 1, 6), beamM, NS * 4 + NS + 1); { const m = new T.Matrix4(), q = new T.Quaternion(); let k = 0; const put = (a: T.Vector3, b: T.Vector3) => { const d = V().subVectors(b, a), l = d.length(); q.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.compose(a.clone().add(b).multiplyScalar(0.5), q, V(1, l, 1)); brace.setMatrixAt(k++, m); };
    for (let i = 0; i < NS; i++) { const x0 = -5.7 + (11.4 * i) / NS, x1 = x0 + 11.4 / NS, f = i % 2 ? 1 : -1; put(V(x0, TY - 0.17 * f, 0.17), V(x1, TY + 0.17 * f, 0.17)); put(V(x0, TY - 0.17 * f, -0.17), V(x1, TY + 0.17 * f, -0.17)); put(V(x0, TY + 0.17, -0.17 * f), V(x1, TY + 0.17, 0.17 * f)); put(V(x0, TY - 0.17, -0.17 * f), V(x1, TY - 0.17, 0.17 * f)); }
    for (let i = 0; i <= NS; i++) { const x = -5.7 + (11.4 * i) / NS; put(V(x, TY - 0.17, 0.17), V(x, TY + 0.17, 0.17)); } } stn.add(brace);
  // Solar arrays: on each end a rotating joint carries two pairs of long wings, kept facing the Sun.
  const cellT = (() => { const cv = document.createElement("canvas"); cv.width = 64; cv.height = 256; const x = cv.getContext("2d")!; x.fillStyle = "#c9a54a"; x.fillRect(0, 0, 64, 256); for (let i = 0; i < 4; i++) for (let j = 0; j < 16; j++) { x.fillStyle = (i + j) % 2 ? "#1d2f6b" : "#22377a"; x.fillRect(2 + i * 15.5, 2 + j * 15.9, 14, 14.4); } const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; })();
  const solM = M("solar", new T.MeshStandardMaterial({ map: cellT, roughness: 0.3, metalness: 0.55 })), mastM = M("solar", metal(0xd9dde6));
  const alpha = [1, -1].map((sd) => { const j = new T.Group(); j.position.set(sd * 4.95, TY, 0); stn.add(j); mesh(new T.CylinderGeometry(0.2, 0.2, 0.3, 24), mastM, j).rotation.z = Math.PI / 2; for (const dx of [-0.45, 0.45]) for (const dz of [1, -1]) { const w = mesh(new T.BoxGeometry(0.82, 0.015, 3.5), solM, j, dx, 0, dz * 2.0); w.castShadow = true; rod(V(dx, 0, dz * 0.2), V(dx, 0, dz * 3.8), 0.02, mastM, j); } rod(V(-0.45, 0, 0), V(0.45, 0, 0), 0.06, mastM, j); return j; });
  // Radiators: white panels that shed waste heat as infrared, kept edge-on to the Sun.
  const radM = M("radiators", mat(0xf6f7fb, { roughness: 0.7 })), rads = [1, -1].map((sd) => { const r = new T.Group(); r.position.set(sd * 2.4, TY - 0.2, 0); stn.add(r); rod(V(0, 0, 0), V(0, -2.75, 0), 0.025, M("radiators", metal(0x9aa3b4)), r); for (let i = 0; i < 4; i++) mesh(new T.BoxGeometry(0.95, 0.62, 0.02), radM, r, 0, -0.45 - i * 0.66, 0); return r; });
  // The robotic arm: two booms with three joints, mounted on top of the truss.
  const armM = M("arm", mat(0xf1f2f5, { roughness: 0.45 })), jointM = M("arm", metal(0x8b93a6)); const base = new T.Group(); base.position.set(1.2, TY + 0.2, 0); stn.add(base); mesh(new T.CylinderGeometry(0.11, 0.13, 0.12, 20), jointM, base);
  const sh = new T.Group(); sh.position.y = 0.08; base.add(sh); mesh(new T.SphereGeometry(0.09, 16, 12), jointM, sh); const b1 = mesh(new T.CylinderGeometry(0.05, 0.05, 1.5, 16), armM, sh, 0, 0.75, 0); void b1;
  const el = new T.Group(); el.position.y = 1.5; sh.add(el); mesh(new T.SphereGeometry(0.085, 16, 12), jointM, el); mesh(new T.CylinderGeometry(0.05, 0.05, 1.4, 16), armM, el, 0, 0.7, 0);
  const wr = new T.Group(); wr.position.y = 1.4; el.add(wr); mesh(new T.SphereGeometry(0.075, 16, 12), jointM, wr); mesh(new T.CylinderGeometry(0.07, 0.05, 0.2, 16), jointM, wr, 0, 0.12, 0);
  // Forces: gravity and speed, and the path "straight on" against the real, curving path.
  const fG = new Arrow(C.coral, 0.06, g), fV = new Arrow(C.green, 0.06, g);
  const arc = new T.Line(new T.BufferGeometry().setFromPoints(Array.from({ length: 200 }, () => V())), new T.LineBasicMaterial({ color: C.green })), straight = new T.Line(new T.BufferGeometry().setFromPoints([V(0, 0, -80), V(0, 0, 160)]), new T.LineDashedMaterial({ color: 0xffffff, dashSize: 1.2, gapSize: 0.9, transparent: true, opacity: 0.6 })); straight.computeLineDistances(); g.add(arc, straight);
  const tagS = new T.Object3D(); tagS.position.set(0, 0.3, 40); g.add(tagS); const tagA = new T.Object3D(); g.add(tagA); const tagG = new T.Object3D(); g.add(tagG); const tagV = new T.Object3D(); g.add(tagV);
  // Labels.
  const on = () => get<boolean>("labels"), pick = () => get<string>("part"), F = () => get<boolean>("forces"), at = (o: T.Object3D, x: number, y: number, z: number) => { const a = new T.Object3D(); a.position.set(x, y, z); o.add(a); return a; };
  const L: [string, string, T.Object3D, string][] = [["Living module", "Living module: crew sleep, eat and work here", at(stn, 0, 0.43, 2.4), "living"], ["Solar arrays", "Solar arrays turn sunlight into electricity", at(alpha[0], 0.5, 0.1, 3.0), "solar"], ["Radiators", "Radiators glow away waste heat as infrared", at(rads[0], 0.5, -2.2, 0), "radiators"], ["Docking port", "Docking port, with a visiting crew capsule", at(stn, 0.3, 0.45, 4.9), "dock"], ["Robotic arm", "Robotic arm moves cargo and helps spacewalkers", at(wr, 0, 0.25, 0), "arm"], ["Laboratory module", "", at(stn, 0, 0.43, -2.2), "lab"], ["Floating crew member", "", at(crew, 0, 0.32, 0), "crew"]];
  const els = L.map(([a, b, o, k]) => ({ el: st.label(a, o, () => on() && (k === "lab" ? pick() === "all" : k === "crew" ? pick() === "living" : pick() === "all" || pick() === k)), a, b, k }));
  st.label("Gravity pulls it towards the Earth", tagG, () => on() && F()); st.label("Its speed carries it sideways", tagV, () => on() && F()); st.label("Straight on, if there were no gravity", tagS, () => on() && F()); st.label("Its real path: always falling, never landing", tagA, () => on() && F());
  // Time and orbit.
  let psi = 0.9, tm = 0;
  const geom = () => { const h = get("height") * 1000, r = RE + h; return { h, r, v: Math.sqrt(MU / r), P: TAU * Math.sqrt(r ** 3 / MU), gr: (RE / r) ** 2, d: (RU * h) / RE }; };
  const focus = () => { const s = SPOT[pick()]; st.view(s[0], s[1], s[2], s[3], s[4], s[5], 1.6, 60); };
  const place = () => {
    const o = geom(), cy = -(RU + o.d); earthG.position.set(0, cy, 0);
    // Sun direction in the station's frame; in the Earth's shadow when it points into the Earth's disc.
    const sd = V(BETA, Math.cos(psi), Math.sin(psi)).normalize(), dip = Math.asin(RU / (RU + o.d)), shade = sd.angleTo(V(0, -1, 0)) < dip; (halo.material as T.ShaderMaterial).uniforms.uS.value.copy(sd);
    st.sun.position.copy(sd).multiplyScalar(16); st.sun.intensity = shade ? 0 : 2.4; hemi.intensity = shade ? 0.06 : 0.35; st.scene.environmentIntensity = shade ? 0.04 : 0.3;
    const a = Math.atan2(sd.z, sd.y); alpha.forEach((j) => (j.rotation.x = a)); rads.forEach((r) => (r.rotation.y = Math.atan2(-sd.z, sd.x)));
    // Chosen part glows softly; the living module opens up to show inside.
    const k = pick(), pulse = 0.35 + 0.25 * Math.sin(tm * 3); for (const [n, ms] of Object.entries(parts)) for (const m of ms) { m.emissive.setHex(n === k ? 0x3a5cff : 0); m.emissiveIntensity = n === k ? pulse : 0; }
    for (const e of els) if (e.b) e.el.textContent = k === e.k ? e.b : e.a;
    livM.opacity = k === "living" ? 0.13 : 1; livM.depthWrite = k !== "living"; inside.visible = k === "living"; lamp.intensity = k === "living" ? 1.2 : 0;
    crew.rotation.set(0.4 + tm * 0.11, tm * 0.17, 0.3 + Math.sin(tm * 0.3) * 0.4); crew.position.set(Math.sin(tm * 0.21) * 0.08, Math.sin(tm * 0.27) * 0.06, 1.95 + Math.sin(tm * 0.13) * 0.25);
    sh.rotation.set(0.5 + 0.25 * Math.sin(tm * 0.2), 0.8 * Math.sin(tm * 0.11), 0); el.rotation.set(-1.6 + 0.35 * Math.sin(tm * 0.17), 0, 0); wr.rotation.set(-0.6 + 0.3 * Math.sin(tm * 0.23), 0, 0);
    const f = F(); fG.visible = fV.visible = arc.visible = straight.visible = f; if (f) { fG.set(V(-1.7, -1.0, 0), V(0, -2.6 * o.gr, 0)); fV.set(V(-1.7, -1.0, 0), V(0, 0, 3.0 * o.v / 7800)); tagG.position.set(-1.7, -1.0 - 2.6 * o.gr, 0); tagV.position.set(-1.7, -0.8, 3.2 * o.v / 7800);
      const R = RU + o.d, p = arc.geometry.attributes.position as T.BufferAttribute; for (let i = 0; i < 200; i++) { const b = -0.12 + (i / 199) * 0.36; p.setXYZ(i, 0, cy + R * Math.cos(b), R * Math.sin(b)); } p.needsUpdate = true; arc.geometry.computeBoundingSphere(); tagA.position.set(0, cy + R * Math.cos(0.11), R * Math.sin(0.11)); }
  };
  focus(); place();
  return {
    frame(dt) { if (dt) { const o = geom(), w = (TAU / o.P) * get("pace"); psi += w * dt; earth.rotateOnWorldAxis(V(1, 0, 0), w * dt); tm += dt; } place(); },
    change(id) { if (id === "part") focus(); place(); },
    read() { const o = geom(); return [["Orbit speed", fix(o.v / 1000, 2) + " km/s, " + Math.round((o.v * 3.6) / 100) * 100 + " km/h"], ["One lap of the Earth", fix(o.P / 60, 1) + " min"], ["Gravity up here", Math.round(o.gr * 100) + "% of that on the ground"], ["Sunrises seen each day", fix(86400 / o.P, 1)], ["Pull on a 70 kg astronaut", Math.round(70 * 9.81 * o.gr) + " N (687 N on the ground), yet they float"]]; },
  };
}
