import * as T from "three"; import { Stage, C, mat, metal, mesh, empty, fix, V, TAU } from "../stage"; import type { Get, Sim } from "../types";
// Particles go one at a time through two slits; each lands at a place drawn at random from the true far-field pattern,
//   I(θ) ∝ cos²(π d sinθ / λ) · sinc²(π a sinθ / λ) · cos³θ   (the last factor for a flat screen),
// or, when a detector watches which slit, from the same pattern without the interference term. Slit width a = 1 µm, screen 50 cm away.
// On screen, the slits are magnified far more than the distance to the screen, keeping the angles true, so the ripples line up with the hits.
const H = 6.62607015e-34, ME = 9.1093837e-31, CL = 299792458, EV = 1.602176634e-19, A = 1, LS = 0.5, LV = 3.75, ZV = 3, MAXH = 9000, SY = 1.0, K = 0.22;
const FS = `uniform float uT,uK,uD,uA,uW,uX;uniform vec3 uC;varying vec2 vP;
float sinc(float x){return abs(x)<1e-4?1.:sin(x)/x;}
void main(){float x=vP.x,z=vP.y,v;
 if(x<0.){float p=cos(uK*(x-uX)-uT);v=p*p*.32*smoothstep(-4.1,-3.6,x);}
 else{float r1=length(vec2(x,z-uD*.5)),r2=length(vec2(x,z+uD*.5));float s1=(z-uD*.5)/max(r1,1e-3),s2=(z+uD*.5)/max(r2,1e-3);
  float e1=sinc(3.14159*uA*s1*uK/6.28318),e2=sinc(3.14159*uA*s2*uK/6.28318);float p1=cos(uK*r1-uT)*e1/sqrt(r1*1.3+.35),p2=cos(uK*r2-uT)*e2/sqrt(r2*1.3+.35);
  v=mix((p1+p2)*(p1+p2),2.*(p1*p1+p2*p2),uW)*.75;}
 gl_FragColor=vec4(vec3(.03,.04,.09)+uC*v,1.);}`;
export default function (st: Stage, get: Get): Sim {
  st.view(-2.2, 8.2, 7.4, 0.6, -0.8, 0, 4, 26); const g = st.root; st.scene.background = new T.Color(0x0a0d24);
  const dark = mat(0x2b3150, { roughness: 0.6, metalness: 0.4 }), steel = metal(0x9aa3b8);
  // Ripple tank floor showing the wave, from the source to the screen.
  const U = { uT: { value: 0 }, uK: { value: 80 }, uD: { value: 0.36 }, uA: { value: 0.12 }, uW: { value: 0 }, uX: { value: 0 }, uC: { value: new T.Color() } };
  const fl = new T.Mesh(new T.PlaneGeometry(LV + 4.4, ZV * 2), new T.ShaderMaterial({ uniforms: U, vertexShader: "varying vec2 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}", fragmentShader: FS })); fl.rotation.x = -Math.PI / 2; fl.position.set((LV - 4.4) / 2, -SY - 0.02, 0); g.add(fl);
  mesh(new T.BoxGeometry(LV + 4.6, 0.12, ZV * 2 + 0.2), mat(0x1a1f3a, { roughness: 0.8 }), g, (LV - 4.4) / 2, -SY - 0.09, 0);
  // Source: a lamp or an electron gun, aimed along +x.
  const src = new T.Group(); src.position.set(-4.4, 0, 0); g.add(src); const body = mesh(new T.CylinderGeometry(0.32, 0.36, 1.1, 32), dark, src); body.rotation.z = Math.PI / 2;
  const accentM = mat(C.green, { emissive: C.green, emissiveIntensity: 0.8 }); const nose = mesh(new T.CylinderGeometry(0.2, 0.3, 0.25, 32), steel, src, 0.67, 0, 0); nose.rotation.z = Math.PI / 2; const lens = mesh(new T.SphereGeometry(0.17, 24, 12, 0, TAU, 0, Math.PI / 2), accentM, src, 0.79, 0, 0); lens.rotation.z = -Math.PI / 2;
  const coil = new T.Group(); src.add(coil); for (let i = 0; i < 4; i++) { const c = mesh(new T.TorusGeometry(0.37, 0.03, 8, 32), mat(0xc98a3a, { metalness: 0.7, roughness: 0.3 }), coil, -0.35 + i * 0.12, 0, 0); c.rotation.y = Math.PI / 2; }
  mesh(new T.BoxGeometry(0.5, SY - 0.35, 0.3), dark, src, 0, -(SY + 0.35) / 2 + 0.0, 0);
  // The barrier with two slits, rebuilt when the gap changes, and a small detector over each slit.
  const bar = new T.Group(); g.add(bar); const det = [0, 1].map(() => { const d = new T.Group(); g.add(d); mesh(new T.BoxGeometry(0.22, 0.16, 0.18), dark, d); const l = mesh(new T.SphereGeometry(0.06, 16, 10), mat(0x553322, { emissive: 0xff5a2a, emissiveIntensity: 0 }), d, -0.12, -0.02, 0); return { d, l: l.material as T.MeshStandardMaterial }; });
  // The screen, dark so the hits show, and the predicted pattern drawn along its foot.
  mesh(new T.BoxGeometry(0.08, SY * 2 + 0.3, ZV * 2 + 0.2), mat(0x0c0f22, { roughness: 0.9 }), g, LV + 0.05, 0, 0); mesh(new T.BoxGeometry(0.12, 0.08, ZV * 2 + 0.3), steel, g, LV + 0.05, SY + 0.17, 0);
  const curve = new T.Line(new T.BufferGeometry().setFromPoints(Array.from({ length: 400 }, () => V())), new T.LineBasicMaterial({ color: C.gold })); g.add(curve);
  const hp = new Float32Array(MAXH * 3), hg = new T.BufferGeometry(); hg.setAttribute("position", new T.BufferAttribute(hp, 3)); hg.setDrawRange(0, 0);
  const dotT = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 32; const x = cv.getContext("2d")!, q = x.createRadialGradient(16, 16, 0, 16, 16, 16); q.addColorStop(0, "rgba(255,255,255,1)"); q.addColorStop(0.35, "rgba(255,255,255,.7)"); q.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = q; x.fillRect(0, 0, 32, 32); return new T.CanvasTexture(cv); })();
  const hitM = new T.PointsMaterial({ size: 0.075, map: dotT, transparent: true, depthWrite: false, blending: T.AdditiveBlending }), hits = new T.Points(hg, hitM); hits.frustumCulled = false; g.add(hits);
  // Particles in flight and the flashes where they land.
  const NF = 24, flyM = new T.MeshBasicMaterial({ color: 0xffffff }), fly = new T.InstancedMesh(new T.SphereGeometry(0.05, 12, 8), flyM, NF); fly.frustumCulled = false; g.add(fly);
  const flashes = Array.from({ length: 10 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: dotT, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); s.visible = false; g.add(s); return { s, t: 9 }; });
  const ring = new T.Mesh(new T.RingGeometry(0.96, 1, 64, 1, -Math.PI / 2, Math.PI), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false })); ring.rotation.set(-Math.PI / 2, 0, 0); g.add(ring); let ringT = 9;
  const on = () => get<boolean>("labels"), watch = () => get<boolean>("watch"), el = () => get<string>("what") === "electrons";
  const tag = (x: number, y: number, z: number) => { const o = new T.Object3D(); o.position.set(x, y, z); g.add(o); return o; };
  const srcL = st.label("", tag(-4.4, 0.45, 0), on); st.label("Two narrow slits", tag(0, SY + 0.25, 0), on); st.label("Screen: each dot is one particle arriving", tag(LV, SY + 0.45, 0), on); st.label("The wave, spreading from both slits", tag(1.6, -SY, 1.9), () => on() && !watch()); st.label("Predicted pattern", tag(LV - 0.5, -SY + 0.05, -2.4), on); st.label("Detectors: which slit?", tag(0, SY + 0.55, 0.9), () => on() && watch());
  // State.
  let n = 0, acc = 0, tm = 0; const flying: { a: number; z: number; s: number }[] = [];
  const lam = () => get("lambda") * 1e-9, d = () => get("gap") * 1e-6, DV = () => K * get("gap"), AV = K * A;
  const pat = (tn: number) => { const th = Math.atan(tn), s = Math.sin(th), b = (Math.PI * A * 1e-6 * s) / lam(), env = Math.abs(b) < 1e-6 ? 1 : (Math.sin(b) / b) ** 2; return (watch() ? 1 : Math.cos((Math.PI * d() * s) / lam()) ** 2) * env * Math.cos(th) ** 3; };
  const sample = () => { for (let k = 0; k < 4000; k++) { const tn = (Math.random() * 2 - 1) * (ZV / LV); if (Math.random() < pat(tn)) return tn; } return 0; };
  const build = () => {
    empty(bar); const D = DV(), a = AV, W = ZV + 0.1, h = SY * 2 + 0.2, th = 0.06, segs: [number, number][] = [[-W, -D / 2 - a / 2], [-D / 2 + a / 2, D / 2 - a / 2], [D / 2 + a / 2, W]];
    for (const [z0, z1] of segs) if (z1 > z0 + 0.005) mesh(new T.BoxGeometry(th, h, z1 - z0), mat(0x8890a8, { metalness: 0.6, roughness: 0.35 }), bar, 0, 0, (z0 + z1) / 2);
    mesh(new T.BoxGeometry(th + 0.03, 0.1, 2 * W), steel, bar, 0, h / 2 + 0.05, 0);
    det.forEach((q, i) => { q.d.position.set(-0.15, SY + 0.2, (i ? -1 : 1) * D / 2); q.d.visible = watch(); }); U.uD.value = D; U.uA.value = a; U.uK.value = TAU / (K * get("lambda") * 1e-3);
    const lc = el() ? new T.Color(C.sky) : (() => { const nm = get("lambda"); let r = 0, gg = 0, b = 0; if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { gg = (nm - 440) / 50; b = 1; } else if (nm < 510) { gg = 1; b = (510 - nm) / 20; } else if (nm < 580) { r = (nm - 510) / 70; gg = 1; } else if (nm < 645) { r = 1; gg = (645 - nm) / 65; } else r = 1; return new T.Color().setRGB(r, gg, b, T.SRGBColorSpace); })();
    U.uC.value.copy(lc).multiplyScalar(0.9); hitM.color.copy(lc); flyM.color.copy(lc); accentM.color.copy(lc); accentM.emissive.copy(lc); flashes.forEach((f) => f.s.material.color.copy(lc)); (ring.material as T.MeshBasicMaterial).color.copy(lc);
    coil.visible = el(); srcL.textContent = el() ? "Electron gun: one electron at a time" : "Dim lamp: one photon at a time";
    const cp = curve.geometry.attributes.position as T.BufferAttribute; for (let i = 0; i < 400; i++) { const z = -ZV + (2 * ZV * i) / 399; cp.setXYZ(i, LV - 0.08 - 0.9 * pat(z / LV), -SY + 0.04, z); } cp.needsUpdate = true; curve.geometry.computeBoundingSphere();
    n = 0; hg.setDrawRange(0, 0); flying.length = 0;
  };
  const land = (tn: number) => { if (n >= MAXH) return; const z = tn * LV, y = (Math.random() * 2 - 1) * (SY - 0.08); hp[n * 3] = LV - 0.02; hp[n * 3 + 1] = y; hp[n * 3 + 2] = z; n++; hg.attributes.position.needsUpdate = true; hg.setDrawRange(0, n); const f = flashes.find((q) => q.t > 0.35) ?? flashes[0]; f.t = 0; f.s.position.set(LV - 0.05, y, z); };
  build();
  const M = new T.Matrix4(), P = V(), Z = new T.Quaternion(), S1 = V(1, 1, 1);
  return {
    frame(dt) {
      tm += dt; U.uT.value = tm * 5.5; U.uW.value = +watch();
      if (dt) {
        const rate = get("rate"), show = rate <= 30; acc += dt * rate;
        while (acc >= 1) { acc -= 1; const tn = sample(), s = Math.random() < 0.5 ? 0 : 1; if (show && flying.length < NF) flying.push({ a: 0, z: tn, s }); else { land(tn); if (watch()) det[s].l.emissiveIntensity = 2; } }
        for (let i = flying.length - 1; i >= 0; i--) { const f = flying[i], was = f.a; f.a += dt * 0.9; if (was < 0.5 && f.a >= 0.5) { if (watch()) det[f.s].l.emissiveIntensity = 2.5; else { ringT = 0; } } if (f.a >= 1) { land(f.z); flying.splice(i, 1); } }
        for (const q of det) q.l.emissiveIntensity = Math.max(0, q.l.emissiveIntensity - dt * 6);
      }
      // Draw: up to the slits a particle travels straight; past them it is drawn only when the detector has seen which slit.
      const D = DV(); for (let i = 0; i < NF; i++) { const f = flying[i]; let vis = !!f; if (f) { if (f.a < 0.5) P.set(-3.5 + (f.a / 0.5) * 3.5, 0, 0); else { const u = (f.a - 0.5) / 0.5, z0 = (f.s ? -1 : 1) * D / 2; P.set(u * LV, 0, z0 + (f.z * LV - z0) * u); vis = watch(); } } M.compose(P, Z, vis ? S1 : V(0, 0, 0)); fly.setMatrixAt(i, M); } fly.instanceMatrix.needsUpdate = true;
      ringT += dt; const rr = 0.1 + ringT * 3.2; ring.scale.setScalar(rr); ring.position.set(0, 0.0, 0); (ring.material as T.MeshBasicMaterial).opacity = watch() ? 0 : Math.max(0, 0.6 * (1 - ringT / 1.1));
      for (const f of flashes) { f.t += dt; f.s.visible = f.t < 0.35; f.s.scale.setScalar(0.28 * (1 - f.t / 0.35) + 0.06); }
    },
    change(id) { if (id !== "labels" && id !== "rate") build(); },
    read() {
      const l = lam(), sp = (l * LS) / d(), v = H / (ME * l);
      return [["Particles so far", n.toLocaleString("en") + (n >= MAXH ? " (screen full)" : "")], ["Pattern", watch() ? "one broad patch: no stripes" : n < 60 ? "too few dots to tell yet" : "bright and dark stripes"], ["Bright stripes apart on a screen 50 cm away, λL/d", watch() ? "no stripes" : fix(sp * 100, 1) + " cm"], el() ? ["An electron with this wavelength moves at", fix(v / 1000, 2) + " km/s"] : ["Energy of each photon", fix((H * CL) / l / EV, 2) + " eV"]];
    },
  };
}
