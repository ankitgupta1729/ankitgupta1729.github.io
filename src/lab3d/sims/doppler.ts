import * as T from "three"; import { Stage, C, mat, mesh, fix, V, TAU, rad } from "../stage"; import type { Get, Sim } from "../types";
// A small jet flies straight past a listener. Every 0.55 s (slowed time) it sends out a sound wave front, a sphere that grows at the speed
// of sound from where the jet was. What the listener hears now was sent at the "retarded" time t_e that solves c(t − t_e) = |L − S(t_e)|;
// its pitch is f / |1 − M cos θ|. Faster than sound there are no solutions until the shock cone arrives (the boom), then two at once.
const CS = 343, CV = 1.8, HY = 3, LZ = 4.2, X0 = -11, EMIT = 0.55, NR = 48, RSEG = 96;
export default function (st: Stage, get: Get): Sim {
  st.view(-3.5, 10, 16.5, 0, 0.6, 0.5, 5, 40); const g = st.root; st.scene.background = new T.Color(0x9cc4ec); st.scene.fog = new T.Fog(0x9cc4ec, 30, 70);
  const ground = mesh(new T.PlaneGeometry(80, 50), mat(0x5d8a55, { roughness: 1 }), g); ground.rotation.x = -Math.PI / 2; ground.castShadow = false;
  const road = mesh(new T.PlaneGeometry(80, 1.6), mat(0x4a4f5c, { roughness: 0.9 }), g, 0, 0.01, 0); road.rotation.x = -Math.PI / 2; road.castShadow = false;
  for (let i = -20; i <= 20; i++) { const d = mesh(new T.PlaneGeometry(0.8, 0.1), mat(0xf4f5fb), g, i * 2, 0.02, 0); d.rotation.x = -Math.PI / 2; d.castShadow = false; }
  // Trees for a sense of place.
  const trunk = new T.InstancedMesh(new T.CylinderGeometry(0.08, 0.11, 0.7, 8).translate(0, 0.35, 0), mat(C.wood), 40), crown = new T.InstancedMesh(new T.IcosahedronGeometry(0.55, 1), mat(0x3f7a45, { roughness: 0.9 }), 40); { const M = new T.Matrix4(); let k = 7; const r = () => ((k = (k * 16807) % 2147483647) / 2147483647); for (let i = 0; i < 40; i++) { const x = -22 + r() * 44, z = (r() < 0.5 ? -1 : 1) * (3 + r() * 9); if (Math.abs(x) < 2 && z > 2 && z < 7) continue; const s = 0.7 + r() * 0.8; M.compose(V(x, 0, z), new T.Quaternion(), V(s, s, s)); trunk.setMatrixAt(i, M); M.compose(V(x, 0.95 * s, z), new T.Quaternion(), V(s, s * 1.15, s)); crown.setMatrixAt(i, M); } trunk.castShadow = crown.castShadow = true; g.add(trunk, crown); }
  // The jet: a plain civil design.
  const jet = new T.Group(); jet.position.y = HY; g.add(jet); const white = mat(0xf2f4f8, { roughness: 0.35, metalness: 0.2 }), blue = mat(C.blue, { roughness: 0.4 });
  const fus = mesh(new T.LatheGeometry([[0, -1.1], [0.12, -1.05], [0.17, -0.8], [0.18, 0.4], [0.16, 0.8], [0.1, 1.05], [0, 1.15]].map(([r, y]) => new T.Vector2(r, y)), 32), white, jet); fus.rotation.z = -Math.PI / 2;
  const wing = (span: number, root: number, tip: number, sweep: number, th: number) => { const s = new T.Shape(); s.moveTo(-root / 2, 0); s.lineTo(root / 2, 0); s.lineTo(tip / 2 - sweep, span); s.lineTo(-tip / 2 - sweep, span); s.closePath(); return new T.ExtrudeGeometry(s, { depth: th, bevelEnabled: false }).translate(0, 0, -th / 2); };
  for (const sd of [1, -1]) { const w = mesh(wing(1.0, 0.6, 0.22, 0.35, 0.035), white, jet, 0.05, -0.05, 0); w.rotation.x = sd * Math.PI / 2; const t = mesh(wing(0.38, 0.28, 0.12, 0.14, 0.025), white, jet, -0.9, 0.04, 0); t.rotation.x = sd * Math.PI / 2; }
  const fin = mesh(wing(0.4, 0.32, 0.12, 0.2, 0.025), blue, jet, -0.88, 0.1, 0); void fin;
  mesh(new T.CylinderGeometry(0.182, 0.182, 0.05, 32), blue, jet, 0.55, 0, 0).rotation.z = Math.PI / 2;
  for (const wx of [0.75, 0.6, 0.45, 0.3, 0.15, 0, -0.15]) mesh(new T.SphereGeometry(0.025, 8, 6), mat(0x1c2442, { metalness: 0.8, roughness: 0.2 }), jet, wx, 0.07, 0.17);
  mesh(new T.SphereGeometry(0.06, 12, 8, 0, TAU, 0, Math.PI / 2), mat(0x223055, { metalness: 0.8, roughness: 0.1 }), jet, 0.98, 0.07, 0).rotation.z = -1.2;
  // The listener: a plain standing figure.
  const man = new T.Group(); man.position.set(0, 0, LZ); g.add(man); const coat = mat(0xc2563f, { roughness: 0.7 }), skin = mat(0xc9a27e);
  mesh(new T.CapsuleGeometry(0.16, 0.42, 4, 12), coat, man, 0, 0.88, 0); mesh(new T.SphereGeometry(0.13, 16, 12), skin, man, 0, 1.36, 0); for (const sx of [0.08, -0.08]) mesh(new T.CapsuleGeometry(0.065, 0.5, 4, 8), mat(0x2f3550), man, sx, 0.33, 0);
  for (const sx of [0.21, -0.21]) { const a = mesh(new T.CapsuleGeometry(0.05, 0.4, 4, 8), coat, man, sx, 0.9, 0); a.rotation.z = sx > 0 ? 0.12 : -0.12; }
  const earGlow = new T.Mesh(new T.TorusGeometry(0.3, 0.025, 8, 40), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 })); earGlow.position.y = 1.36; earGlow.rotation.x = Math.PI / 2; man.add(earGlow);
  // Wave fronts: where each sphere cuts the jet's height (blue), and where it reaches the ground (gold).
  const ringGeo = new T.BufferGeometry().setFromPoints(Array.from({ length: RSEG }, (_, i) => V(Math.cos((i / RSEG) * TAU), 0, Math.sin((i / RSEG) * TAU))));
  const rings = Array.from({ length: NR }, () => { const a = new T.LineLoop(ringGeo, new T.LineBasicMaterial({ color: 0x2c49c9, transparent: true })), b = new T.LineLoop(ringGeo, new T.LineBasicMaterial({ color: 0xf2b84b, transparent: true })); a.visible = b.visible = false; g.add(a, b); return { a, b, te: 0, x: 0, on: false }; });
  const cone = new T.Mesh(new T.ConeGeometry(1, 1, 64, 1, true), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.09, side: T.DoubleSide, depthWrite: false })); g.add(cone);
  const on = () => get<boolean>("labels"); const tagC = new T.Object3D(); g.add(tagC);
  st.label("Sound source", jet, on); st.label("Listener", (() => { const o = new T.Object3D(); o.position.y = 1.65; man.add(o); return o; })(), on); st.label("Shock cone: the sonic boom", tagC, () => on() && get("mach") > 1); const tagF = new T.Object3D(); g.add(tagF); st.label("Wave fronts, bunched up ahead", tagF, () => on() && get("mach") > 0.2 && get("mach") < 1);
  // Sound, made only after the switch is turned on.
  let ac: AudioContext | null = null, osc: OscillatorNode | null = null, gain: GainNode | null = null;
  const audio = (want: boolean) => { try { if (want && !ac) { ac = new AudioContext(); osc = ac.createOscillator(); osc.type = "triangle"; gain = ac.createGain(); gain.gain.value = 0; osc.connect(gain).connect(ac.destination); osc.start(); } if (ac) { ac.resume(); if (!want && gain) gain.gain.setTargetAtTime(0, ac.currentTime, 0.05); } } catch { /* no sound here */ } };
  const boomSound = () => { if (!ac) return; try { const n = ac.sampleRate * 0.6, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ac.sampleRate * 0.12)) * (i < 200 ? i / 200 : 1); const s = ac.createBufferSource(), f = ac.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 320; s.buffer = b; s.connect(f).connect(ac.destination); s.start(); } catch { /* no sound here */ } };
  let t = 0, nextE = 0, boomAt = -1, prevN = 0, glow = 0; let heard: number[] = [];
  const M = () => get("mach"), Lp = V(0, 1.36, LZ), S = (te: number) => V(X0 + M() * CV * te, HY, 0);
  // Roots of c(t − te) = |L − S(te)|, found by scanning back in time and refining.
  const roots = () => { const out: number[] = [], f = (te: number) => CV * (t - te) - Lp.distanceTo(S(te)); let a = t, fa = f(a); for (let k = 1; k <= 800; k++) { const b = t - k * 0.05, fb = f(b); if ((fa < 0) !== (fb < 0)) { let lo = b, hi = a; for (let j = 0; j < 30; j++) { const m = (lo + hi) / 2; if ((f(m) < 0) === (fb < 0)) lo = m; else hi = m; } out.push((lo + hi) / 2); } a = b; fa = fb; } return out; };
  const pitch = (te: number) => { const s = S(te), d = V().subVectors(Lp, s).normalize(); return get("pitch") / Math.abs(1 - M() * d.x); };
  const reset = () => { t = 0; nextE = 0; boomAt = -1; prevN = 0; rings.forEach((r) => (r.on = r.a.visible = r.b.visible = false)); };
  const place = () => {
    const sx = X0 + M() * CV * t; jet.position.x = sx; tagF.position.set(sx + 2.2, HY, -1.2);
    for (const r of rings) { if (!r.on) continue; const R = CV * (t - r.te); if (R > 20) { r.on = r.a.visible = r.b.visible = false; continue; } r.a.visible = true; r.a.position.set(r.x, HY, 0); r.a.scale.setScalar(Math.max(0.001, R)); const fade = Math.max(0, 1 - R / 20); (r.a.material as T.LineBasicMaterial).opacity = 0.85 * fade; const Rg = R > HY ? Math.sqrt(R * R - HY * HY) : 0; r.b.visible = Rg > 0; r.b.position.set(r.x, 0.03, 0); r.b.scale.setScalar(Math.max(0.001, Rg)); (r.b.material as T.LineBasicMaterial).opacity = 0.9 * fade; }
    const m = M(); cone.visible = m > 1; if (m > 1) { const half = Math.asin(1 / m), L = Math.max(0.01, Math.min(m * CV * t, 13)); cone.scale.set(L * Math.tan(half), L, L * Math.tan(half)); cone.rotation.z = -Math.PI / 2; cone.position.set(sx - L / 2, HY, 0); tagC.position.set(sx - L * 0.55, HY + L * 0.55 * Math.tan(half), 0); }
    (earGlow.material as T.MeshBasicMaterial).opacity = glow; earGlow.scale.setScalar(1 + (1 - glow) * 1.5);
  };
  reset(); place();
  return {
    frame(dt) {
      if (dt) { t += dt; while (nextE <= t) { const r = rings.find((q) => !q.on) ?? rings[0]; r.on = true; r.te = nextE; r.x = X0 + M() * CV * nextE; nextE += EMIT; } if (X0 + M() * CV * t > 24 && CV * t > 60) reset(); }
      heard = roots().map(pitch); if (dt) { glow = Math.max(0, glow - dt * 2.5); const n = heard.length; if (M() > 1 && prevN === 0 && n > 0) { boomAt = t; glow = 1; boomSound(); } prevN = n; for (const r of rings) if (r.on) { const R = CV * (t - r.te), d = Lp.distanceTo(V(r.x, HY, 0)); if (Math.abs(R - d) < CV * dt * 1.01) glow = Math.max(glow, 0.5); } }
      if (ac && osc && gain) { const want = get<boolean>("sound") && heard.length > 0, f = heard.length ? heard[heard.length - 1] : 0, dist = Lp.distanceTo(S(t)); if (want) osc.frequency.setTargetAtTime(Math.min(4000, f), ac.currentTime, 0.02); gain.gain.setTargetAtTime(want ? Math.min(0.12, 0.6 / (1 + dist * 0.3)) : 0, ac.currentTime, 0.05); }
      place();
    },
    change(id) { if (id === "sound") audio(get<boolean>("sound")); if (id === "mach") reset(); place(); },
    press() { reset(); place(); },
    dispose() { try { osc?.stop(); ac?.close(); } catch { /* already closed */ } },
    read() {
      const m = M(), v = m * CS, hz = (f: number) => Math.round(f).toLocaleString("en") + " Hz";
      const now = heard.length === 0 ? (m > 1 && boomAt < 0 ? "nothing yet: the boom has not reached you" : "nothing yet") : heard.length === 1 ? hz(heard[0]) : "two at once: " + hz(heard[0]) + " and " + hz(heard[1]);
      return [["Speed of the source", fix(m, 2) + " × sound = " + Math.round(v) + " m/s (" + Math.round(v * 3.6).toLocaleString("en") + " km/h)"], ["Pitch it sends", hz(get("pitch"))], ["Pitch you hear now", now], ["Ahead / behind it", m < 1 ? hz(get("pitch") / (1 - m)) + " / " + hz(get("pitch") / (1 + m)) : "ahead: silence / behind: " + hz(get("pitch") / (1 + m))], ["Shock cone half-angle, sin α = 1/M", m > 1 ? fix(Math.asin(1 / m) / rad, 1) + "°" : "no shock: slower than sound"]];
    },
  };
}
