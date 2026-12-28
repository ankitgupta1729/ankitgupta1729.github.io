import * as T from "three"; import { Stage, C, mat, mesh, fix, V, TAU, box } from "../stage"; import type { Get, Sim } from "../types";
// A galaxy cluster bends the light of galaxies far behind it. The sky panel at the back is lensed for real, pixel by pixel,
// with the point-mass lens equation beta = theta - thetaE^2 theta / |theta|^2. The Einstein radius comes from the cluster's mass:
// thetaE = sqrt(4GM/c^2 * Dls / (Dl Ds)), with the cluster 1 billion parsecs away and the galaxies behind it at 2 billion (simplified distances).
const G = 6.674e-11, MS = 1.989e30, c = 2.998e8, GPC = 3.0857e25, ARC = 206264.8;
const DL = 1 * GPC, DS = 2 * GPC, DLS = 1 * GPC, U = 40; /* arcseconds per unit on the sky panel */
const thetaE = (m14: number) => Math.sqrt(((4 * G * m14 * 1e14 * MS) / (c * c)) * (DLS / (DL * DS))) * ARC; // arcseconds
const FS = `precision highp float; varying vec2 vU; uniform float uE, uB, uT, uOn; uniform vec2 uS;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 gal(vec2 p, vec2 q, float s, float e, float a, vec3 col, float arms){vec2 d=p-q; float ca=cos(a), sa=sin(a); d=vec2(ca*d.x+sa*d.y,(-sa*d.x+ca*d.y)/e); float r=length(d)/s; float b=exp(-r*r*2.2)*1.2+exp(-r*5.)*.5; if(arms>0.){float t=atan(d.y,d.x); b+=arms*exp(-r*1.6)*(.5+.5*cos(2.*t-5.*log(r+.05)))*smoothstep(.05,.3,r);} return col*b;}
vec3 field(vec2 p){vec3 c=vec3(.006,.008,.03); vec2 g=p/0.95; vec2 i=floor(g); for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 k=i+vec2(x,y); float r=h(k); if(r<.25)continue; vec2 q=(k+vec2(h(k+1.7),h(k+3.1)))*0.95; float s=.08+.13*h(k+5.3); float e=.35+.6*h(k+7.9); vec3 col=mix(vec3(.55,.7,1.),vec3(1.,.72,.45),step(.6,h(k+9.2))); c+=gal(p,q,s,e,h(k+2.2)*6.28,col,step(.55,h(k+4.4))*.6)*.9;}
 vec2 st=floor(p*14.); float z=h(st); if(z>.985){c+=vec3(.9,.92,1.)*smoothstep(.09,0.,length(fract(p*14.)-.5))*1.2;} return c;}
void main(){vec2 th=vU; float r2=max(dot(th,th),1e-4); vec2 be=th-uOn*uE*uE*th/r2; vec3 c=field(be+vec2(3.7,1.3));
 c+=gal(be,uS,.32,.62,.5,vec3(.45,.75,1.),1.)*1.6*uB;
 vec2 e=abs(vU)/vec2(8.,4.5); float edge=smoothstep(1.,.97,max(e.x,e.y)); gl_FragColor=vec4(pow(c/(1.+c*.4),vec3(.9))*edge,1.);}`;
const HALO = `varying vec3 vN, vV; uniform vec3 uC; uniform float uA; void main(){float f=abs(dot(normalize(vN),normalize(vV))); gl_FragColor=vec4(uC*pow(f,2.2)*uA,1.);}`;
const HV = `varying vec3 vN, vV; void main(){vec4 w=modelMatrix*vec4(position,1.); vN=normalize(mat3(modelMatrix)*normal); vV=cameraPosition-w.xyz; gl_Position=projectionMatrix*viewMatrix*w;}`;
export default function (st: Stage, get: Get): Sim {
  st.view(0.8, 4.4, 17.5, -0.6, 3.6, -1.5, 5, 28); st.floor(0, 11); const g = st.root, lab = () => get<boolean>("labels");
  // The sky behind: a framed panel lensed in a shader.
  const su = { uE: { value: 1 }, uB: { value: 1 }, uT: { value: 0 }, uOn: { value: 1 }, uS: { value: new T.Vector2() } };
  const frame = mesh(box(16.5, 9.5, 0.3, 0.25), mat(0x2a3160, { roughness: 0.6 }), g, 0, 4.9, -5.3);
  const sky = new T.Mesh(new T.PlaneGeometry(16, 9), new T.ShaderMaterial({ uniforms: su, vertexShader: "varying vec2 vU; void main(){vU=(position.xy); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: FS, toneMapped: false })); sky.position.set(0, 4.9, -5.12); g.add(sky); frame.castShadow = false;
  // The cluster: one big central galaxy and a swarm of smaller ones, in front of the sky.
  const cl = new T.Group(); cl.position.set(0, 4.9, -2); g.add(cl);
  const cm = new T.MeshStandardMaterial({ color: 0xfff1c4, emissive: 0xffc35a, emissiveIntensity: 0.45, roughness: 0.6 }); const n = 46, im = new T.InstancedMesh(new T.SphereGeometry(1, 16, 12), cm, n); const M4 = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler();
  let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < n; i++) { const r = 0.25 + 1.5 * Math.pow(rnd(), 1.6), a = rnd() * TAU, z = (rnd() - 0.5) * 1.2, sz = 0.05 + 0.07 * rnd(); M4.compose(V(r * Math.cos(a), r * Math.sin(a) * 0.8, z), Q.setFromEuler(E.set(rnd() * 3, rnd() * 3, rnd() * 3)), V(sz * 1.5, sz, sz)); im.setMatrixAt(i, M4); }
  im.castShadow = false; cl.add(im); const bcg = mesh(new T.SphereGeometry(0.22, 32, 20), cm, cl); bcg.scale.set(1.35, 1, 1); bcg.castShadow = false;
  // The dark matter, shown three ways. Each is only an idea.
  const halo = new T.Mesh(new T.SphereGeometry(2.4, 48, 32), new T.ShaderMaterial({ uniforms: { uC: { value: new T.Color(0x8a6cff) }, uA: { value: 0.32 } }, vertexShader: HV, fragmentShader: HALO, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); cl.add(halo);
  const NW = 380, wimp = new T.InstancedMesh(new T.SphereGeometry(0.018, 8, 6), new T.MeshBasicMaterial({ color: 0xb6a2ff, transparent: true, opacity: 0.7 }), NW), orb: number[][] = [];
  for (let i = 0; i < NW; i++) { const r = 0.3 + 2.1 * Math.cbrt(rnd()), ax = V(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(); orb.push([r, ax.x, ax.y, ax.z, rnd() * TAU, (0.5 / r) * (rnd() > 0.5 ? 1 : -1)]); } cl.add(wimp);
  const wg = new T.SphereGeometry(2.0, 64, 40), w0 = Float32Array.from(wg.attributes.position.array as Float32Array), wave = new T.Mesh(wg, new T.MeshBasicMaterial({ color: 0x9d86ff, wireframe: true, transparent: true, opacity: 0.22, depthWrite: false })); cl.add(wave);
  const grid = new T.Group(); cl.add(grid); for (let k = 1; k <= 4; k++) { const t = new T.Mesh(new T.TorusGeometry(k * 0.55, 0.008, 6, 96), new T.MeshBasicMaterial({ color: 0x7cc7ff, transparent: true, opacity: 0.5 })); grid.add(t); }
  // The make-up of the universe today (Planck 2018), as a ring on the floor.
  const pie = new T.Group(); pie.position.set(-6.4, 0, 2.6); g.add(pie); const parts: [string, number, number][] = [["Ordinary matter 4.9%", 0.049, C.gold], ["Dark matter 26.4%", 0.264, C.violet], ["Dark energy 68.5%", 0.685, C.blue]]; let a0 = 0;
  for (const [name, f, col] of parts) { const h = 0.25 + f * 0.9, sec = mesh(new T.CylinderGeometry(1.35, 1.35, h, 64, 1, false, a0 * TAU, f * TAU), mat(col, { roughness: 0.35, emissive: col, emissiveIntensity: 0.12 }), pie, 0, h / 2, 0); const am = (a0 + f / 2) * TAU, o = new T.Object3D(); o.position.set(Math.sin(am) * 1.0, h + 0.05, Math.cos(am) * 1.0); pie.add(o); st.label(name, o, lab); a0 += f; void sec; }
  mesh(new T.CylinderGeometry(0.4, 0.4, 1.3, 40), mat(0x1d2558), pie, 0, 0.6, 0);
  // Labels.
  const L = (t: string, x: number, y: number, z: number, on: () => boolean, to: T.Object3D = g) => { const o = new T.Object3D(); o.position.set(x, y, z); to.add(o); return st.label(t, o, on); };
  L("Galaxy cluster: the light we can see", 0, 0.5, 0.6, lab, cl); const idL = L("", 0, 2.55, 0, () => lab() && get<boolean>("dark"), cl); L("Galaxies far behind, bent into arcs", 5.2, 3.9, 0.1, lab, sky);
  let t = 0; const P = V(), ax = V(), q = new T.Quaternion();
  const names: Record<string, string> = { wimp: "Idea: heavy slow particles (WIMPs)", axion: "Idea: a light wave-like field (axions)", mond: "Idea: no dark matter, gravity changes" };
  return {
    frame(dt) {
      t += dt; const m = get("mass"), te = thetaE(m) / U, off = get("offset"), idea = get<string>("idea"), on = get<boolean>("dark");
      su.uE.value = te; su.uOn.value = +get<boolean>("bend"); su.uS.value.set(off * te, 0.15 * te); su.uB.value = 1;
      halo.visible = on && idea !== "mond"; (halo.material as T.ShaderMaterial).uniforms.uA.value = 0.10 + 0.007 * m; halo.scale.setScalar(0.8 + 0.06 * Math.sqrt(m) * 2.2);
      wimp.visible = on && idea === "wimp"; wave.visible = on && idea === "axion"; grid.visible = on && idea === "mond"; idL.textContent = names[idea];
      if (wimp.visible) for (let i = 0; i < NW; i++) { const o = orb[i]; ax.set(o[1], o[2], o[3]); P.set(o[2], -o[1], 0); if (P.lengthSq() < 1e-4) P.set(1, 0, 0); P.normalize().multiplyScalar(o[0]); q.setFromAxisAngle(ax, o[4] + o[5] * t); P.applyQuaternion(q); M4.makeTranslation(P.x, P.y * 0.85, P.z); wimp.setMatrixAt(i, M4); }
      wimp.instanceMatrix.needsUpdate = true;
      if (wave.visible) { const p = wg.attributes.position.array as Float32Array; for (let i = 0; i < p.length; i += 3) { const x = w0[i], y = w0[i + 1], z = w0[i + 2], k = 1 + 0.05 * Math.sin(5 * x + 2.1 * t) * Math.sin(5 * y - 1.7 * t) + 0.04 * Math.sin(6 * z + 2.6 * t); p[i] = x * k; p[i + 1] = y * k; p[i + 2] = z * k; } wg.attributes.position.needsUpdate = true; wave.rotation.y = t * 0.08; }
      if (grid.visible) grid.children.forEach((o, k) => { o.rotation.x = Math.PI / 2 + 0.25 * Math.sin(t * 0.5 + k); o.rotation.y = 0.2 * Math.cos(t * 0.4 + k); });
      cl.rotation.y = Math.sin(t * 0.15) * 0.12;
    },
    read() {
      const m = get("mass"), te = thetaE(m), u = get("offset"), mu = u < 1e-3 ? Infinity : (u * u + 2) / (u * Math.sqrt(u * u + 4)), ly = (te / ARC) * (DL / 9.4607e15);
      return [["Einstein radius", `${fix(te, 0)}″ of sky, about ${fix(ly / 1e6, 1)} million light-years at the cluster`], ["Background galaxy looks", get<boolean>("bend") ? (mu === Infinity || mu > 200 ? "a full ring" : `×${fix(mu, 2)} brighter, in 2 images`) : "as it really is (bending off)"], ["Cluster mass", `${fix(m, 0)} × 10¹⁴ Suns, about 85% dark matter, 13% hot gas, 2% stars`], ["Universe today (Planck 2018)", "4.9% ordinary, 26.4% dark matter, 68.5% dark energy"]];
    },
  };
}
