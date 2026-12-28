import * as T from "three"; import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js"; import { Stage, C, mat, metal, mesh, box, rod, empty, V } from "../stage"; import type { Get, Sim } from "../types";
// A paper-tape Turing machine. The tape slides under a fixed head that reads one cell, writes, and moves one cell.
// Each program is a real rule table: (state, symbol read) -> (symbol to write, move, next state).
type Rule = [w: string, d: number, n: string];
type Prog = { states: [string, string][]; syms: string[]; rules: Record<string, Record<string, Rule>>; tape: string; start: number; halts: string[] };
const two = (w: string, d: number, n: string): Rule => [w, d, n];
const PROGS: Record<string, Prog> = {
  count: { states: [["R", "Find the end"], ["C", "Carry"]], syms: ["_", "0", "1"], tape: "0", start: 0, halts: [],
    rules: { R: { _: two("_", -1, "C"), 0: two("0", 1, "R"), 1: two("1", 1, "R") }, C: { _: two("1", 1, "R"), 0: two("1", 1, "R"), 1: two("0", -1, "C") } } },
  add: { states: [["A", "Pass first 1s"], ["B", "Find the end"], ["E", "Erase one"]], syms: ["_", "1", "+"], tape: "111+11", start: 0, halts: ["Halt"],
    rules: { A: { 1: two("1", 1, "A"), "+": two("1", 1, "B") }, B: { _: two("_", -1, "E"), 1: two("1", 1, "B") }, E: { 1: two("_", 0, "Halt") } } },
  pal: { states: [["S", "Start"], ["Z", "Saw 0, go right"], ["O", "Saw 1, go right"], ["Y", "Last must be 0"], ["W", "Last must be 1"], ["K", "Go back"]], syms: ["_", "0", "1"], tape: "1011101", start: 0, halts: ["Yes", "No"],
    rules: { S: { _: two("_", 0, "Yes"), 0: two("_", 1, "Z"), 1: two("_", 1, "O") }, Z: { _: two("_", -1, "Y"), 0: two("0", 1, "Z"), 1: two("1", 1, "Z") }, O: { _: two("_", -1, "W"), 0: two("0", 1, "O"), 1: two("1", 1, "O") },
      Y: { _: two("_", 0, "Yes"), 0: two("_", -1, "K"), 1: two("1", 0, "No") }, W: { _: two("_", 0, "Yes"), 0: two("0", 0, "No"), 1: two("_", -1, "K") }, K: { _: two("_", 1, "S"), 0: two("0", -1, "K"), 1: two("1", -1, "K") } } },
  bb3: { states: [["A", "A"], ["B", "B"], ["C", "C"]], syms: ["_", "1"], tape: "", start: 0, halts: ["Halt"],
    rules: { A: { _: two("1", 1, "B"), 1: two("1", 1, "Halt") }, B: { _: two("_", 1, "C"), 1: two("1", 1, "B") }, C: { _: two("1", -1, "C"), 1: two("1", -1, "A") } } },
  bb4: { states: [["A", "A"], ["B", "B"], ["C", "C"], ["D", "D"]], syms: ["_", "1"], tape: "", start: 0, halts: ["Halt"],
    rules: { A: { _: two("1", 1, "B"), 1: two("1", -1, "B") }, B: { _: two("1", -1, "A"), 1: two("_", -1, "C") }, C: { _: two("1", 1, "Halt"), 1: two("1", -1, "D") }, D: { _: two("1", 1, "D"), 1: two("_", 1, "A") } } },
};
PROGS.pal2 = { ...PROGS.pal, tape: "1100101" };
const SC = [0x7cc7ff, 0xf2b84b, 0xb08cff, 0xff8fc8, 0x3fd0c9, 0xff9a3c], HC: Record<string, number> = { Halt: 0xf4f5fb, Yes: 0x4fc38a, No: 0xe5484d };
const W = 0.6, N = 17, TY = 0.6, HALF = 8;
export default function (st: Stage, get: Get): Sim {
  const g = st.root; st.floor(-0.6, 11); st.view(0, 4.6, 12, 0, 2.3, 0, 4, 26); const world = new T.Group(); g.add(world);
  // Symbol shapes, standing on the tape like printed digits: a gold bar for 1, a blue ring for 0, a coral cross for +.
  const g1 = box(0.12, 0.5, 0.14, 0.035), g0 = new T.TorusGeometry(0.145, 0.045, 12, 32).scale(1, 1.35, 1), gp = mergeGeometries([new T.BoxGeometry(0.38, 0.1, 0.1), new T.BoxGeometry(0.1, 0.38, 0.1)]);
  const SHAPE: Record<string, [T.BufferGeometry, T.Material]> = { 1: [g1, metal(C.gold, { roughness: 0.25 })], 0: [g0, mat(0x5b9bff, { roughness: 0.3, metalness: 0.2 })], "+": [gp, mat(C.coral, { roughness: 0.35 })] };
  const blankG = new T.TorusGeometry(0.15, 0.018, 4, 4).rotateZ(Math.PI / 4), blankM = mat(0x8890a8, { roughness: 0.6 });
  let P = PROGS.count, tape = new Map<number, string>(), pos = 0, state = "R", steps = 0, halted = false, ph = -1, f = 0, rule: Rule | null = null, wrote = false, oldSym = "_", queued = 0, written = 0;
  let inst: Record<string, T.InstancedMesh> = {}, ticks: T.InstancedMesh, reels: T.Group[] = [], lampM: T.MeshStandardMaterial, coneM: T.MeshBasicMaterial, stamp: T.Group, hl: T.Mesh, stateEl: HTMLElement | null = null, cell: Record<string, T.Vector3> = {};
  const lab = (text: string, at: T.Object3D | T.Vector3, mid = false) => { let o = at as T.Object3D; if (at instanceof T.Vector3) { o = new T.Object3D(); o.position.copy(at); world.add(o); } return st.label(text, o, () => get<boolean>("labels"), mid); };
  const col = (s: string) => HC[s] ?? SC[P.states.findIndex((x) => x[0] === s)] ?? 0xffffff;
  const token = (s: string, to: T.Object3D, x: number, y: number, z: number, k = 1) => { if (s === "_") { const o = mesh(blankG, blankM, to, x, y, z); o.scale.setScalar(k * 1.1); return o; } const o = mesh(SHAPE[s][0], SHAPE[s][1], to, x, y, z); o.scale.setScalar(k); return o; };
  const build = () => {
    empty(world); st.clearLabels(); P = PROGS[get<string>("prog")]; reels = []; cell = {}; inst = {};
    tape = new Map(); [...P.tape].forEach((c, i) => tape.set(i, c)); pos = P.start; state = P.states[0][0]; steps = 0; halted = false; ph = -1; f = 0; rule = null; queued = 0; written = 0;
    // The bench: a wooden plinth, the paper tape and two reels.
    const wd = mat(C.wood, { roughness: 0.65 }); mesh(box(10.6, 0.24, 1.7, 0.06), wd, world, 0, TY - 0.13, 0); for (const x of [-4.9, 4.9]) for (const z of [-0.65, 0.65]) mesh(box(0.16, TY + 0.48, 0.16, 0.03), wd, world, x, (TY - 0.6) / 2 - 0.12, z);
    mesh(new T.BoxGeometry(11.8, 0.025, 0.72), mat(0xf3ead6, { roughness: 0.85 }), world, 0, TY - 0.012, 0);
    for (const s of [-1, 1]) {
      const r = new T.Group(); r.position.set(s * 5.9, TY - 0.5, 0); world.add(r); reels.push(r); const zr = (gg: T.BufferGeometry) => gg.rotateX(Math.PI / 2);
      mesh(zr(new T.CylinderGeometry(0.49, 0.49, 0.7, 48)), mat(0xf0e6cf, { roughness: 0.85 }), r); const fl = metal(0x8c95aa);
      for (const z of [-0.38, 0.38]) { mesh(zr(new T.CylinderGeometry(0.68, 0.68, 0.04, 48)), fl, r, 0, 0, z); for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2; mesh(zr(new T.CylinderGeometry(0.12, 0.12, 0.05, 20)), mat(C.dark), r, Math.cos(a) * 0.42, Math.sin(a) * 0.42, z * 1.03); } }
      mesh(zr(new T.CylinderGeometry(0.07, 0.07, 1.4, 16)), metal(), world, s * 5.9, TY - 0.5, -0.3); rod(V(s * 5.9, -0.6, -0.95), V(s * 5.9, TY - 0.5, -0.95), 0.07, metal(0x6d7690), world); mesh(new T.CylinderGeometry(0.3, 0.34, 0.06, 28), metal(0x6d7690), world, s * 5.9, -0.57, -0.95);
    }
    for (const s of P.syms) if (s !== "_") { const m = new T.InstancedMesh(SHAPE[s][0], SHAPE[s][1], N); m.castShadow = true; m.frustumCulled = false; world.add(m); inst[s] = m; }
    ticks = new T.InstancedMesh(new T.BoxGeometry(0.016, 0.006, 0.72), mat(0x9b8f78), 2 * HALF + 3); ticks.frustumCulled = false; world.add(ticks);
    // The head on its gantry: a state lamp in front, a reading light below and a stamp that writes.
    const gm = metal(0x9aa3b8); rod(V(0, TY, -0.68), V(0, 2.1, -0.68), 0.07, gm, world); mesh(new T.SphereGeometry(0.07, 16, 12), gm, world, 0, 2.1, -0.68); rod(V(0, 2.1, -0.68), V(0, 2.1, 0), 0.06, gm, world); rod(V(0, 2.1, 0), V(0, 1.8, 0), 0.045, gm, world); mesh(new T.CylinderGeometry(0.16, 0.2, 0.06, 24), gm, world, 0, TY + 0.03, -0.68);
    const head = mesh(box(0.8, 0.6, 0.72, 0.1), mat(0x3d4a86, { roughness: 0.35, metalness: 0.4 }), world, 0, 1.48, 0);
    lampM = mat(0xffffff, { emissive: 0xffffff, emissiveIntensity: 1, roughness: 0.2 }); mesh(new T.SphereGeometry(0.13, 24, 16), lampM, world, 0, 1.52, 0.37); mesh(new T.CylinderGeometry(0.07, 0.08, 0.05, 20), mat(0x111428), world, 0.24, 1.17, 0.16);
    coneM = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, depthWrite: false, side: T.DoubleSide }); const cone = new T.Mesh(new T.ConeGeometry(0.32, 0.58, 32, 1, true), coneM); cone.position.set(0, TY + 0.29, 0); world.add(cone);
    stamp = new T.Group(); world.add(stamp); mesh(new T.CylinderGeometry(0.03, 0.03, 0.2, 12), metal(), stamp, 0, 0.1, 0); mesh(box(0.2, 0.05, 0.36, 0.015), mat(0x2a2f48), stamp, 0, 0, 0);
    // The rule table: one row per state, one column per symbol that can be read.
    const nr = P.states.length, nc = P.syms.length, HC0 = 1.9, CW = 1.3, RH = 0.5, BW = HC0 + nc * CW, BH = 0.75 + nr * RH, by = 2.4, bz = -2, left = -BW / 2;
    mesh(box(BW, BH, 0.08, 0.06), mat(0x1a2052, { roughness: 0.6 }), world, 0, by + BH / 2, bz); for (const s of [-1, 1]) rod(V(s * (BW / 2 - 0.3), -0.6, bz - 0.05), V(s * (BW / 2 - 0.3), by + 0.1, bz - 0.05), 0.045, metal(0x6d7690), world);
    hl = mesh(new T.BoxGeometry(1.2, 0.44, 0.02), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.28, depthWrite: false }), world, 0, 0, bz + 0.05);
    const top = by + BH, fz = bz + 0.08, oct = new T.CylinderGeometry(0.1, 0.1, 0.04, 8).rotateX(Math.PI / 2), dot = new T.SphereGeometry(0.085, 16, 12), arrow = new T.ConeGeometry(0.07, 0.24, 14), stay = new T.CylinderGeometry(0.06, 0.06, 0.03, 16).rotateX(Math.PI / 2);
    const mark = (s: string, x: number, y: number) => mesh(P.halts.includes(s) ? oct : dot, mat(col(s), { emissive: col(s), emissiveIntensity: 0.35 }), world, x, y, fz);
    P.syms.forEach((s, c) => { const x = left + HC0 + (c + 0.5) * CW; token(s, world, x, top - 0.42, fz, 0.6); lab(s === "_" ? (nc === 2 ? "reads 0 (blank)" : "reads blank") : `reads ${s}`, V(x, top - 0.18, fz)); });
    P.states.forEach(([id, name], r) => {
      const y = top - 0.75 - (r + 0.5) * RH; mark(id, left + 0.22, y); lab(name, V(left + 1.05, y, fz), true);
      P.syms.forEach((s, c) => { const x = left + HC0 + (c + 0.5) * CW, ru = P.rules[id][s]; cell[id + s] = V(x, y, bz + 0.05); if (!ru) return; token(ru[0], world, x - 0.36, y - 0.1, fz, 0.4); if (ru[1]) { const a = mesh(arrow, mat(C.white), world, x, y, fz); a.rotation.z = -ru[1] * Math.PI / 2; } else mesh(stay, mat(C.white), world, x, y, fz); mark(ru[2], x + 0.36, y); });
    });
    lab("Rule table", V(left + 0.95, top - 0.38, fz), true); lab("Head: reads, writes, moves", V(-1.85, 1.5, 0.4), true); lab("Paper tape", V(-3.3, TY + 0.05, 0.5)); lab("Reel", V(5.9, TY + 0.25, 0)); stateEl = lab("", V(1.75, 1.5, 0.4), true); show(); light();
  };
  const sym = (k: number) => tape.get(k) ?? "_";
  const light = () => { const c = col(state); lampM.color.setHex(c); lampM.emissive.setHex(c); coneM.color.setHex(c); const at = cell[state + sym(pos)]; hl.visible = !halted && !!at && !!P.rules[state]?.[sym(pos)]; if (at) hl.position.copy(at); (hl.material as T.MeshBasicMaterial).color.setHex(c); if (stateEl) stateEl.textContent = "State: " + (P.states.find((s) => s[0] === state)?.[1] ?? state); };
  const M = new T.Matrix4(), Q = new T.Quaternion(), S = V(), Pv = V();
  const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
  const show = () => {
    const shift = ph >= 0 && rule ? rule[1] * W * ease((f - 0.55) / 0.45) : 0, cnt: Record<string, number> = {};
    for (const s in inst) cnt[s] = 0;
    for (let j = -HALF; j <= HALF; j++) {
      const k = pos + j, x = j * W - shift, edge = Math.max(0, Math.min(1, (5.0 - Math.abs(x)) / 0.45)); let s = sym(k), sc = edge;
      if (j === 0 && ph >= 0 && rule) { const wf = (f - 0.25) / 0.3; if (wf > 0 && wf < 1) { s = wf < 0.5 ? oldSym : rule[0]; sc *= wf < 0.5 ? 1 - ease(wf * 2) * 0.9 : 0.1 + 0.9 * ease(wf * 2 - 1); } }
      if (s === "_" || !inst[s] || sc <= 0.001) continue; Pv.set(x, TY + 0.27, 0); S.setScalar(sc); M.compose(Pv, Q, S); inst[s].setMatrixAt(cnt[s]++, M);
    }
    for (const s in inst) { inst[s].count = cnt[s]; inst[s].instanceMatrix.needsUpdate = true; }
    for (let j = -HALF - 1; j <= HALF + 1; j++) { const x = (j + 0.5) * W - shift; S.set(1, 1, Math.abs(x) < 5.25 ? 1 : 0.0001); Pv.set(x, TY + 0.003, 0); M.compose(Pv, Q, S); ticks.setMatrixAt(j + HALF + 1, M); }
    ticks.instanceMatrix.needsUpdate = true; const tx = -pos * W - shift; for (const r of reels) r.rotation.z = -tx / 0.49;
    const wf = (f - 0.25) / 0.3, down = ph >= 0 && wf > 0 && wf < 1 ? Math.sin(wf * Math.PI) : 0; stamp.position.set(0, 1.12 - down * 0.15, 0);
    coneM.opacity = halted ? 0.06 : ph >= 0 && f < 0.25 ? 0.18 + 0.3 * Math.sin((f / 0.25) * Math.PI) : 0.14;
  };
  const start = () => { const s = sym(pos), r = P.rules[state]?.[s]; if (!r) { halted = true; light(); return false; } rule = r; oldSym = s; ph = 0; f = 0; wrote = false; return true; };
  const finish = () => { if (!rule) return; pos += rule[1]; state = rule[2]; steps++; ph = -1; queued = Math.max(0, queued - 1); if (P.halts.includes(state)) halted = true; rule = null; light(); };
  build();
  return {
    frame(dt) {
      if (dt <= 0) return; const sp = get("speed"); let guard = 0, left = dt * sp;
      while (left > 0 && guard++ < 60) {
        if (ph < 0) { if (halted || (!get<boolean>("run") && queued <= 0) || !start()) break; }
        const need = 1 - f, use = Math.min(need, left); f += use; left -= use;
        if (f >= 0.4 && !wrote && rule) { if (rule[0] !== oldSym) written++; if (rule[0] === "_") tape.delete(pos); else tape.set(pos, rule[0]); wrote = true; }
        if (f >= 1) finish();
      }
      show();
    },
    read() {
      const s = sym(pos), name = (x: string) => (x === "_" ? (P.syms.length === 2 ? "0 (blank)" : "blank") : x), out: [string, string][] = [];
      const sn = (x: string) => P.states.find((q) => q[0] === x)?.[1] ?? x, r = rule ?? P.rules[state]?.[s];
      out.push(["State", halted ? (state === "Yes" ? "Halted: yes, it reads the same both ways" : state === "No" ? "Halted: no, not a palindrome" : "Halted") : sn(state)]);
      if (!halted && r) out.push(["Rule in use", `reading ${name(rule ? oldSym : s)}: write ${name(r[0])}, ${r[1] ? (r[1] > 0 ? "move right" : "move left") : "stay"}, then ${P.halts.includes(r[2]) ? "stop (" + r[2] + ")" : "go to " + sn(r[2])}`]);
      out.push(["Steps taken", String(steps)]);
      const ks = [...tape.keys()].sort((a, b) => a - b), ones = [...tape.values()].filter((v) => v === "1").length; const p = get<string>("prog");
      if (p === "count") { const bits = ks.map((k) => tape.get(k)).join("").replace(/^0+(?=.)/, ""); out.push(["Number on the tape", `${parseInt(bits || "0", 2)} (${bits || "0"} in binary)`]); }
      else if (p === "add") out.push(["1s on the tape", String(ones)]);
      else if (p.startsWith("bb")) out.push(["1s on the tape", String(ones)]);
      else out.push(["Symbols left to check", String(ks.length)]);
      return out;
    },
    change(id) { if (id === "prog") build(); },
    press(id) { if (id === "reset") build(); if (id === "step") queued++; },
  };
}
