import * as T from "three"; import { Stage, C, mat, mesh, fix, V, TAU } from "../stage"; import type { Get, Sim } from "../types";
// Two pictures that do not fit together. Large: mass curves spacetime (drawn as a dented sheet, a picture only).
// Tiny: quantum theory says nothing sits still, so at the Planck length spacetime itself may froth (Wheeler's idea, never seen).
// The Planck length, energy and time are computed from hbar, G and c; the energy needed to see a size uses E = hbar c / length.
const HB = 1.054571817e-34, G = 6.6743e-11, CL = 2.99792458e8, EV = 1.602176634e-19, MS = 1.989e30, RS = 6.957e8;
const LP = Math.sqrt((HB * G) / CL ** 3), EP = Math.sqrt((HB * CL ** 5) / G), TP = LP / CL;
const VS = `uniform vec3 uA, uB; uniform float uFoam, uT; varying float vD; varying vec2 vW; varying float vN;
float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 p=position; vec2 w=p.xy; float d=-uA.z/sqrt(dot(w-uA.xy,w-uA.xy)+.6)-uB.z/sqrt(dot(w-uB.xy,w-uB.xy)+.08);
 float nz=(n3(vec3(w*1.4,uT*.9))-.5)*1.0+(n3(vec3(w*3.2,uT*1.6+3.))-.5)*.45; vN=nz; d=d*(1.-uFoam)+uFoam*nz*0.75; p.z=d; vD=d; vW=w; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const FS = `uniform float uFoam; uniform float uS; varying float vD; varying vec2 vW; varying float vN;
void main(){vec2 g=abs(fract(vW*uS)-.5)/fwidth(vW*uS); float l=1.-min(min(g.x,g.y),1.); float fade=smoothstep(6.,4.,length(vW));
 vec3 base=mix(vec3(.05,.08,.22),vec3(.02,.03,.1),clamp(-vD*.35,0.,1.)); vec3 line=mix(vec3(.35,.75,1.),vec3(.75,.55,1.),uFoam);
 vec3 c=base+line*l*(.85+.6*uFoam*vN)+uFoam*vec3(.25,.12,.4)*smoothstep(.1,.45,vN); gl_FragColor=vec4(c*fade,fade);}`;
export default function (st: Stage, get: Get): Sim {
  st.view(0, 6.6, 11.6, 0, 0.9, 0, 4, 26); st.floor(-1.2, 10); const g = st.root, lab = () => get<boolean>("labels");
  const u = { uA: { value: new T.Vector3() }, uB: { value: new T.Vector3() }, uFoam: { value: 0 }, uT: { value: 0 }, uS: { value: 1.6 } };
  const sheet = new T.Mesh(new T.PlaneGeometry(12, 12, 180, 180), new T.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS, transparent: true, side: T.DoubleSide, depthWrite: true })); sheet.rotation.x = -Math.PI / 2; sheet.position.y = 1.6; g.add(sheet);
  // The star and its planet, sitting in their dents.
  const star = mesh(new T.SphereGeometry(0.55, 48, 32), new T.MeshStandardMaterial({ color: 0xffb84d, emissive: 0xff8a1a, emissiveIntensity: 0.85 }), g); star.castShadow = false; const glow = new T.PointLight(0xffc070, 8, 12, 1.6); star.add(glow);
  const planet = mesh(new T.SphereGeometry(0.2, 32, 20), mat(0x5fa8ff, { roughness: 0.6 }), g); const orbit = new T.Line(new T.BufferGeometry(), new T.LineBasicMaterial({ color: 0x9fb4ff, transparent: true, opacity: 0.45 })); g.add(orbit);
  // Idea 1: strings, tiny loops that vibrate. Idea 2: a spin network, space made of links and nodes.
  const NS = 7, NB = 90, sI = new T.InstancedMesh(new T.SphereGeometry(0.035, 8, 6), new T.MeshBasicMaterial({ color: 0xffd27a }), NS * NB); g.add(sI); const sp: number[][] = []; for (let i = 0; i < NS; i++) sp.push([(Math.random() - 0.5) * 6, 2.4 + Math.random() * 1.2, (Math.random() - 0.5) * 4, 0.35 + Math.random() * 0.3, Math.random() * TAU, 2 + Math.floor(Math.random() * 4), Math.random() * 3, Math.random() * 3]);
  const net = new T.Group(); g.add(net); const nodes: T.Vector3[] = []; let sd = 5; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 34; i++) nodes.push(V((rnd() - 0.5) * 7, 2.2 + rnd() * 1.8, (rnd() - 0.5) * 5)); const ln: number[] = []; nodes.forEach((a, i) => { const near = nodes.map((b, j) => [a.distanceTo(b), j]).sort((x, y) => x[0] - y[0]).slice(1, 4); for (const [, j] of near) if (j > i) ln.push(a.x, a.y, a.z, nodes[j].x, nodes[j].y, nodes[j].z); });
  const lg = new T.BufferGeometry(); lg.setAttribute("position", new T.Float32BufferAttribute(ln, 3)); net.add(new T.LineSegments(lg, new T.LineBasicMaterial({ color: 0x9dffd6, transparent: true, opacity: 0.8 }))); const nI = new T.InstancedMesh(new T.SphereGeometry(0.08, 14, 10), mat(C.green, { emissive: C.green, emissiveIntensity: 0.7 }), nodes.length); net.add(nI); const M4 = new T.Matrix4(); nodes.forEach((p, i) => { M4.makeTranslation(p.x, p.y, p.z); nI.setMatrixAt(i, M4); });
  const L = (s: string, to: T.Object3D, x: number, y: number, z: number, on: () => boolean) => { const o = new T.Object3D(); o.position.set(x, y, z); to.add(o); return st.label(s, o, on); };
  const big = () => get("zoom") > 4, foamOn = () => get("zoom") < -28;
  L("Star: its mass curves spacetime", star, 0, 0.75, 0, () => lab() && big()); L("Planet: follows the curve", planet, 0, 0.35, 0, () => lab() && big());
  const capL = L("", g, 0, 4.6, -1.5, () => true); const ideaL = L("", g, 0, 0.2, 4.6, () => foamOn() && get<string>("idea") !== "none");
  let t = 0, ang = 0; const depth = (x: number, z: number, a: T.Vector3, b: T.Vector3) => -a.z / Math.sqrt((x - a.x) ** 2 + (z + a.y) ** 2 + 0.6) - b.z / Math.sqrt((x - b.x) ** 2 + (z + b.y) ** 2 + 0.08);
  return {
    frame(dt) {
      t += dt; const zm = get("zoom"), M = get("mass"), show = Math.min(1, Math.max(0, (zm - 4) / 3)), foam = Math.min(1, Math.max(0, (-28 - zm) / 6)), idea = get<string>("idea");
      ang += dt * 0.45 * Math.sqrt(M); const R = 3.3, px = R * Math.cos(ang), pz = R * Math.sin(ang);
      // The sheet's plane: x across, y into the screen (so world z = -y).
      u.uA.value.set(0, 0, show * 0.55 * Math.pow(M, 0.3)); u.uB.value.set(px, -pz, show * 0.12); u.uFoam.value = foam; u.uT.value = t; u.uS.value = 1.6;
      star.visible = planet.visible = orbit.visible = show > 0.02; star.scale.setScalar(Math.max(0.001, (0.5 + 0.22 * Math.cbrt(M)) * show)); planet.scale.setScalar(Math.max(0.001, show));
      star.position.set(0, 1.6 + depth(0.5 * star.scale.x, 0, u.uA.value, u.uB.value) + 0.45 * star.scale.x, 0); planet.position.set(px, 1.6 + depth(px, pz, u.uA.value, u.uB.value) + 0.2, pz);
      if (orbit.visible) { const p: T.Vector3[] = []; for (let i = 0; i <= 96; i++) { const a = (i / 96) * TAU, x = R * Math.cos(a), z = R * Math.sin(a); p.push(V(x, 1.62 + depth(x, z, u.uA.value, V()), z)); } orbit.geometry.dispose(); orbit.geometry = new T.BufferGeometry().setFromPoints(p); }
      capL.textContent = zm > 4 ? "Large: gravity is curved spacetime (Einstein, 1915)" : zm > -9 ? "Everyday to atoms: spacetime looks smooth and flat" : zm > -19.5 ? "Inside the proton: still smooth as far as we can tell" : zm > -28 ? "Far smaller than any experiment can see" : "Near the Planck length: does spacetime froth? (an idea)";
      sI.visible = foam > 0.3 && idea === "strings"; net.visible = foam > 0.3 && idea === "loops"; ideaL.textContent = idea === "strings" ? "Idea: string theory. Everything is tiny vibrating strings. No evidence yet" : "Idea: loop quantum gravity. Space is a network of tiny pieces. No evidence yet";
      if (sI.visible) { let k = 0; for (const [x, y, z, r, ph, m, a1, a2] of sp) { const q = new T.Quaternion().setFromEuler(new T.Euler(a1 + t * 0.2, a2, 0)); for (let i = 0; i < NB; i++) { const a = (i / NB) * TAU, rr = r * (1 + 0.22 * Math.sin(m * a + ph + t * 4)), p = V(rr * Math.cos(a), 0.06 * Math.sin((m + 1) * a - t * 3), rr * Math.sin(a)).applyQuaternion(q); M4.makeTranslation(x + p.x, y + p.y, z + p.z); sI.setMatrixAt(k++, M4); } } sI.instanceMatrix.needsUpdate = true; }
      if (net.visible) net.rotation.y = Math.sin(t * 0.2) * 0.15;
    },
    read() {
      const zm = get("zoom"), len = 10 ** zm, E = (HB * CL) / len / EV, M = get("mass");
      const sz = (x: number) => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${fix(m, 1)} × 10^${e}`; };
      const out: [string, string][] = [["Size you are looking at", `${sz(len)} m`], ["Energy needed to see it (ħc ÷ size)", E < 1e9 ? `${sz(E)} eV` : `${sz(E / 1e9)} GeV${E > 1.36e13 ? `, ${sz(E / 1.36e13)} × the LHC` : ""}`], ["Planck length and energy", `${sz(LP)} m; ${sz(EP / EV / 1e9)} GeV (Planck time ${sz(TP)} s)`]];
      if (zm > 4) out.push(["This star", `a black hole if squeezed inside ${fix(2.953 * M, 1)} km; bends grazing light ${fix((4 * G * M * MS) / (CL * CL * RS) * 206264.8, 2)}″ at the Sun's radius`]);
      return out;
    },
  };
}
