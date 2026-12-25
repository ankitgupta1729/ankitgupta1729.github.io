import { useCallback, useEffect, useRef, useState } from "react";
import type { Control, Meta, Read, Sim, Value, Get } from "./types";
import { LOAD, defaults } from "./loader";
import { unpack, pack, Rate } from "./tools";
/** Settings from a shared link (#s=…) are used when they fit this model's controls. */
const start = (meta: Meta, hash = true) => { const v = defaults(meta); const s = hash && typeof location !== "undefined" && location.hash.startsWith("#s=") ? unpack(location.hash.slice(3)) : null; if (s) for (const c of meta.controls) if (c.id in s && c.kind !== "button" && typeof s[c.id] === typeof v[c.id]) v[c.id] = s[c.id] as Value; return v; };
const SPEEDS = [0.25, 0.5, 1, 2, 4];
/** Which controls matter depends on others in a few simulations. */
const HIDE: Record<string, (v: Record<string, Value>, id: string) => boolean> = { "robot-arm": (v, id) => (v.mode === "reach" ? ["waist", "shoulder", "elbow", "wrist"] : ["x", "y", "z", "pitch"]).includes(id), waves: (v, id) => id === "gap" && !v.two, molecules: (v, id) => id === "lone" && v.style === "fill" };
const PRESETS: Record<string, number[]> = { rotate: [0.71, -0.71, 0, 0.71, 0.71, 0, 0, 0, 1], stretch: [2, 0, 0, 0, 0.6, 0, 0, 0, 1], shear: [1, 1, 0, 0, 1, 0, 0, 0, 1], flat: [1, 0, 0, 0, 1, 0, 0, 0, 0], mirror: [-1, 0, 0, 0, 1, 0, 0, 0, 1], mix: [1.2, 0.5, 0, 0.5, 1.1, 0.3, 0, 0.3, 0.8] };

function Field({ c, v, set, press }: { c: Control; v: Value; set: (id: string, v: Value) => void; press: (id: string) => void }) {
  if (c.kind === "button") return <button type="button" className="btn btn-line" onClick={() => press(c.id)}>{c.label}</button>;
  if (c.kind === "toggle") return <label className="flex min-h-9 cursor-pointer items-center gap-3"><input type="checkbox" className="h-5 w-5 accent-[#2a3bd1] dark:accent-[#8ea0ff]" checked={v as boolean} onChange={(e) => set(c.id, e.target.checked)} />{c.label}</label>;
  if (c.kind === "choice") return c.options.length > 6
    ? <label className="block"><span className="mb-1 block font-semibold">{c.label}</span><select className="field" value={v as string} onChange={(e) => set(c.id, e.target.value)}>{c.options.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
    : <fieldset><legend className="mb-1.5 font-semibold">{c.label}</legend><div className="flex flex-wrap gap-2">{c.options.map(([k, l]) => <button type="button" key={k} aria-pressed={v === k} className={"filter-chip" + (v === k ? " active" : "")} onClick={() => set(c.id, k)}>{l}</button>)}</div></fieldset>;
  if (c.kind === "text") return <label className="block"><span className="mb-1 block font-semibold">{c.label}</span><input className="field font-mono" value={v as string} maxLength={120} spellCheck={false} autoCapitalize="off" autoComplete="off" onChange={(e) => set(c.id, e.target.value)} /></label>;
  if (c.kind === "matrix") return <fieldset><legend className="mb-1.5 font-semibold">{c.label}</legend><div className="grid max-w-64 grid-cols-3 gap-2">{(v as number[]).map((n, i) => <Cell key={i} n={n} name={`Row ${Math.floor(i / 3) + 1}, column ${(i % 3) + 1}`} set={(x) => set(c.id, (v as number[]).map((o, k) => (k === i ? x : o)))} />)}</div></fieldset>;
  const id = "c-" + c.id;
  return <div><div className="flex items-baseline justify-between gap-3"><label htmlFor={id} className="font-semibold">{c.label}</label><output htmlFor={id} className="whitespace-nowrap tabular-nums">{c.unit === "±" ? "±" : ""}{(v as number).toLocaleString("en", { maximumFractionDigits: 3, minimumFractionDigits: String(c.step).split(".")[1]?.length ?? 0 }).replace("-", "−")}{c.unit && c.unit !== "±" ? (/^[°%×]/.test(c.unit) ? "" : " ") + c.unit : ""}</output></div><input id={id} type="range" className="mt-1 w-full accent-[#2a3bd1] dark:accent-[#8ea0ff]" min={c.min} max={c.max} step={c.step} value={v as number} onChange={(e) => set(c.id, +e.target.value)} /></div>;
}
function Cell({ n, name, set }: { n: number; name: string; set: (n: number) => void }) {
  const [t, setT] = useState(String(n)); useEffect(() => { if (parseFloat(t) !== n) setT(String(n)); }, [n]);
  return <input className="field !px-2 text-center tabular-nums" aria-label={name} inputMode="decimal" value={t} onChange={(e) => { setT(e.target.value); const x = parseFloat(e.target.value.replace("−", "-")); if (Number.isFinite(x) && Math.abs(x) <= 100) set(x); }} onBlur={() => setT(String(n))} />;
}

export default function Lab({ meta }: { meta: Meta }) {
  const [vals, setVals] = useState(() => defaults(meta)), [read, setRead] = useState<Read>([]), [run, setRun] = useState(true), [state, setState] = useState<"load" | "ok" | "fail">("load"), [full, setFull] = useState(false), [can, setCan] = useState(false);
  const [speed, setSpeed] = useState(1), [auto, setAuto] = useState(false), [wire, setWire] = useState(false), [grid, setGrid] = useState(false), [info, setInfo] = useState(false), [rec, setRec] = useState(0), [note, setNote] = useState(""), [fx, setFx] = useState<{ fps: number; tris: number; meshes: number; size: string } | null>(null);
  const host = useRef<HTMLDivElement>(null), shell = useRef<HTMLDivElement>(null), live = useRef(vals), sim = useRef<Sim | null>(null), stage = useRef<any>(null), going = useRef(true), pace = useRef(1), rate = useRef(new Rate());
  live.current = vals; going.current = run; pace.current = speed;
  const tools = () => import("./tools");
  const tell = (s: string) => { setNote(s); setTimeout(() => setNote((x) => (x === s ? "" : x)), 4000); };
  // A shared link's settings are read after the page has loaded, so the buttons show them too
  useEffect(() => { if (location.hash.startsWith("#s=")) { const n = start(meta); live.current = n; setVals(n); } }, [meta.id]);
  useEffect(() => {
    let dead = false, raf = 0, seen = true, last = 0, tick = 0; const el = host.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setRun(false); going.current = false; }
    const io = new IntersectionObserver((e) => { seen = e[0].isIntersecting; }, { rootMargin: "80px" }); io.observe(el);
    (async () => {
      try {
        const [{ Stage }, m] = await Promise.all([import("./stage"), LOAD[meta.id]()]); if (dead) return; await document.fonts?.ready; if (dead) return;
        const st = new Stage(el); stage.current = st; st.orbit.enableZoom = document.activeElement === el; const s = m.default(st, ((id: string) => live.current[id]) as Get); sim.current = s; s.frame(0); st.render(); setRead(s.read()); setState("ok");
        const loop = (t: number) => { raf = requestAnimationFrame(loop); if (!seen || document.hidden) { last = 0; return; } const dt = last ? Math.min(0.05, (t - last) / 1000) : 0; last = t; rate.current.tick(t);
          // Faster than real time is done in small steps, so the physics stays as accurate as at normal speed
          if (going.current && dt) { let left = dt * pace.current; while (left > 1e-6) { const h = Math.min(0.05, left); s.frame(h); left -= h; } } else s.frame(0); st.render(); if (t - tick > 160) { tick = t; const r = s.read(); setRead((o) => (JSON.stringify(o) === JSON.stringify(r) ? o : r)); } }; raf = requestAnimationFrame(loop);
        (el as any).lab = { st, s, vals: live };
      } catch (e) { console.warn(e); if (!dead) setState("fail"); }
    })();
    return () => { dead = true; cancelAnimationFrame(raf); io.disconnect(); sim.current?.dispose?.(); stage.current?.dispose(); stage.current = sim.current = null; };
  }, [meta.id]);
  useEffect(() => { setCan(!!document.fullscreenEnabled); const f = () => { const on = document.fullscreenElement === shell.current; setFull(on); const st = stage.current; if (st) { st.renderer.domElement.style.touchAction = on ? "none" : "pan-y"; if (on) st.orbit.enableZoom = true; } }; document.addEventListener("fullscreenchange", f); return () => document.removeEventListener("fullscreenchange", f); }, []);
  const set = useCallback((id: string, v: Value) => { let n = { ...live.current, [id]: v }; const extra: string[] = []; if (id === "preset") { n.matrix = PRESETS[v as string]; extra.push("matrix"); } if (id === "matrix") n.preset = ""; if (id === "example") { n.formula = v; extra.push("formula"); if (v === "sqrt(4 - x^2)") { n.from = -2; n.to = 2; } } if (id === "formula") n.example = ""; live.current = n; setVals(n); for (const k of [id, ...extra]) sim.current?.change?.(k); if (sim.current) setRead(sim.current.read()); }, []);
  const reset = () => { const n = start(meta, false); live.current = n; setVals(n); for (const c of meta.controls) if (c.kind !== "button") sim.current?.change?.(c.id); stage.current?.again(); };
  const step = () => { const s = sim.current, st = stage.current; if (!s || !st) return; s.frame(1 / 30); st.render(); setRead(s.read()); };
  const view = (k: "front" | "side" | "top") => { if (stage.current) tools().then((t) => t.look(stage.current, k)); };
  const name = meta.id + "-polymath";
  const shot = () => stage.current && tools().then((t) => t.photo(stage.current, name)).then(() => tell("Photo saved to your downloads."));
  const film = () => { if (!stage.current) return; if (!run) setRun(true); tools().then((t) => t.record(stage.current, name, 8, (l) => setRec(Math.max(0, l)))).then(() => { setRec(0); tell("Video saved to your downloads."); }, (e) => { setRec(0); tell(e.message); }); };
  const file = (k: "stl" | "glb" | "obj") => stage.current && tools().then((t) => t.download(stage.current, k, name)).then(() => tell(k === "stl" ? "STL saved, 50 mm on its longest side. Open it in a slicer such as Cura, PrusaSlicer or Bambu Studio, scale it, and check walls are thick enough before printing." : `${k.toUpperCase()} saved. Blender, online viewers and game engines can open it.`), (e) => tell(e.message));
  const share = () => { const u = location.href.split("#")[0] + "#s=" + pack(live.current); history.replaceState(null, "", u); (window as any).Poly?.copy(u, "Link copied, with your settings"); };
  const key = (k: string) => { const m: Record<string, () => void> = { " ": () => setRun((r) => !r), ".": step, r: () => stage.current?.again(), R: () => stage.current?.again(), "1": () => view("front"), "2": () => view("side"), "3": () => view("top"), a: () => setAuto((x) => !x), w: () => setWire((x) => !x), g: () => setGrid((x) => !x), f: () => can && (document.fullscreenElement ? document.exitFullscreen() : shell.current?.requestFullscreen()) }; const f = m[k]; if (f) f(); return !!f; };
  useEffect(() => { const st = stage.current; if (!st) return; st.orbit.autoRotate = auto; st.orbit.autoRotateSpeed = 1.6; }, [auto, state]);
  useEffect(() => { const st = stage.current; if (st) tools().then((t) => t.wireframe(st, wire)); }, [wire, state]);
  useEffect(() => { const st = stage.current; if (st) tools().then((t) => t.grid(st, grid)); }, [grid, state]);
  useEffect(() => { if (!info) return; const go = () => { const st = stage.current; if (!st) return; tools().then((t) => { const f = t.facts(st); setFx({ fps: rate.current.value, tris: f.tris, meshes: f.meshes, size: Math.max(f.size.x, f.size.y, f.size.z).toFixed(1) }); }); }; go(); const i = setInterval(go, 1000); return () => clearInterval(i); }, [info, state]);
  const hide = HIDE[meta.id], shown = meta.controls.filter((c) => !hide?.(vals, c.id));
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="min-w-0">
        <div ref={shell} className="lab-shell">
          <div ref={host} className="lab-stage" tabIndex={0} onFocus={() => { if (stage.current) stage.current.orbit.enableZoom = true; }} onBlur={() => { if (stage.current && !document.fullscreenElement) stage.current.orbit.enableZoom = false; }} onPointerDown={(e) => e.currentTarget.focus({ preventScroll: true })} role="img" aria-label={`${meta.name}. A 3D model that you can turn. ${read.map((r) => r.join(": ")).join(". ")}`}
            onKeyDown={(e) => { const o = stage.current?.orbit; if (!o) return; const c = stage.current.camera.position, t = o.target, d = c.clone().sub(t), a = 0.14; const k = e.key; if (!e.ctrlKey && !e.metaKey && !e.altKey && key(k)) { e.preventDefault(); return; } if (k === "ArrowLeft" || k === "ArrowRight") d.applyAxisAngle({ x: 0, y: 1, z: 0 } as any, k === "ArrowLeft" ? -a : a); else if (k === "ArrowUp" || k === "ArrowDown") { const y = Math.max(-0.95, Math.min(0.98, d.y / d.length() + (k === "ArrowUp" ? a : -a))), l = d.length(), h = Math.hypot(d.x, d.z) || 1e-6, s = Math.sqrt(1 - y * y) * l; d.set((d.x / h) * s, y * l, (d.z / h) * s); } else if (k === "+" || k === "=") d.multiplyScalar(0.9); else if (k === "-") d.multiplyScalar(1.1); else return; e.preventDefault(); c.copy(t).add(d); }}>
            {state === "fail" && <img src={(window as any).polyUrl(`3d/${meta.id}.webp`)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />}
            {state !== "ok" && <p className="lab-wait">{state === "load" ? "Loading the 3D model…" : "This model needs WebGL, which is off or missing in this browser. The explanation below still applies."}</p>}
          </div>
          <div className="lab-bar" role="group" aria-label="Run the model">
            <button type="button" className="lab-run" aria-pressed={run} onClick={() => setRun(!run)}>{run ? "■ Stop" : "▶ Run"}</button>
            <button type="button" onClick={step} disabled={run} title="Move on by one thirtieth of a second (.)">Step</button>
            <label className="lab-sel">Speed <select value={speed} onChange={(e) => setSpeed(+e.target.value)}>{SPEEDS.map((x) => <option key={x} value={x}>{x}×</option>)}</select></label>
            <button type="button" onClick={() => stage.current?.again()}>Reset view</button><button type="button" onClick={reset}>Reset all</button>
            {can && <button type="button" onClick={() => (full ? document.exitFullscreen() : shell.current?.requestFullscreen())}>{full ? "Leave full screen" : "Full screen"}</button>}
          </div>
          <div className="lab-bar lab-tools" role="group" aria-label="View and save">
            <span className="lab-k">View</span><button type="button" onClick={() => view("front")}>Front</button><button type="button" onClick={() => view("side")}>Side</button><button type="button" onClick={() => view("top")}>Top</button>
            <button type="button" aria-pressed={auto} onClick={() => setAuto(!auto)}>Turn by itself</button><button type="button" aria-pressed={wire} onClick={() => setWire(!wire)}>Wireframe</button><button type="button" aria-pressed={grid} onClick={() => setGrid(!grid)}>Grid</button><button type="button" aria-pressed={info} onClick={() => setInfo(!info)}>Model facts</button>
            <span className="lab-k">Save</span><button type="button" onClick={shot}>Photo</button><button type="button" onClick={film} disabled={!!rec}>{rec ? `Recording ${rec} s…` : "Video (8 s)"}</button>
            <label className="lab-sel">3D file <select value="" onChange={(e) => { const k = e.target.value as "stl" | "glb" | "obj"; e.target.value = ""; if (k) file(k); }}><option value="">Choose…</option><option value="stl">STL, to 3D print</option><option value="glb">GLB, with colours</option><option value="obj">OBJ</option></select></label>
            <button type="button" onClick={share}>Copy link</button>
          </div>
          {(info && fx) || note ? <p className="lab-note" role="status">{note || (fx && `${fx.fps} frames a second · ${fx.meshes} parts · ${fx.tris.toLocaleString("en")} triangles · about ${fx.size} units across`)}</p> : null}
        </div>
        <p className="mt-2 text-gray-600 dark:text-gray-300">Drag to turn. Click the model first, then scroll or pinch to zoom. Keys on the model: arrows turn, + and − zoom, Space runs or stops, . steps, R resets the view, 1 2 3 look from the front, side and top, A turns it by itself, W wireframe, G grid, F full screen.</p>
        <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">{read.map(([k, v]) => <div key={k}><dt className="text-gray-600 dark:text-gray-300">{k}</dt><dd className="break-words text-xl font-bold tabular-nums text-gray-900 dark:text-white">{v}</dd></div>)}</dl>
      </div>
      <div className="card flex flex-col gap-5 self-start p-6"><h2 className="font-serif text-xl font-bold text-gray-900 dark:text-white">Controls</h2>{shown.map((c) => <Field key={c.id} c={c} v={c.kind === "button" ? "" : vals[c.id]} set={set} press={(id) => sim.current?.press?.(id)} />)}</div>
    </div>
  );
}
