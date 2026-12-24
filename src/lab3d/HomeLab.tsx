import { useEffect, useRef, useState } from "react";
import type { Get, Meta, Sim } from "./types"; import { LOAD, defaults } from "./loader";
/** The model on the home page. It starts by itself on a computer, and on a tap on a phone, so that nobody downloads it by accident. */
export default function HomeLab({ sims, base }: { sims: Pick<Meta, "id" | "name" | "line" | "controls">[]; base: string }) {
  const [at, setAt] = useState(0), [go, setGo] = useState(false), [state, setState] = useState<"idle" | "load" | "ok" | "fail">("idle"), host = useRef<HTMLDivElement>(null), m = sims[at];
  useEffect(() => { const c = (navigator as any).connection; if (matchMedia("(hover: hover) and (min-width: 48rem)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches && !c?.saveData) setGo(true); }, []);
  useEffect(() => {
    if (!go) return; let dead = false, raf = 0, last = 0, seen = true, st: any, s: Sim | undefined; const el = host.current!, v = defaults(m as Meta); setState("load"); const io = new IntersectionObserver((e) => { seen = e[0].isIntersecting; }); io.observe(el);
    (async () => { try { const [{ Stage }, k] = await Promise.all([import("./stage"), LOAD[m.id]()]); if (dead) return; st = new Stage(el); st.orbit.enableZoom = false; s = k.default(st, ((id: string) => v[id]) as Get); s.frame(0); st.render(); setState("ok"); const loop = (t: number) => { raf = requestAnimationFrame(loop); if (!seen || document.hidden) { last = 0; return; } const dt = last ? Math.min(0.05, (t - last) / 1000) : 0; last = t; s!.frame(dt); st.render(); }; raf = requestAnimationFrame(loop); (el as any).lab = { st, s }; } catch (e) { console.warn(e); if (!dead) setState("fail"); } })();
    return () => { dead = true; cancelAnimationFrame(raf); io.disconnect(); s?.dispose?.(); st?.dispose(); };
  }, [go, at]);
  return (
    <div className="lab-shell">
      <div className="relative"><div ref={host} className="lab-stage !h-[21rem] sm:!h-[27rem]" role="img" aria-label={`${m.name}, a 3D model. ${m.line}`}>
        {state !== "ok" && <img src={`${base}${m.id}.webp`} alt="" className="absolute inset-0 h-full w-full object-cover" />}
      </div>
        {!go && <button type="button" onClick={() => setGo(true)} className="btn btn-coral absolute bottom-5 left-5">Start the model</button>}</div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 bg-[#0b0f2c] p-4 sm:px-6"><p className="min-w-0 flex-1 basis-60"><b className="block font-serif text-xl">{m.name}</b>{m.line}</p><a className="btn btn-coral" href={`${base}${m.id}/`}>Open it</a></div>
      <div className="lab-bar" role="group" aria-label="Choose a model">{sims.map((x, i) => <button type="button" key={x.id} aria-pressed={i === at} onClick={() => { setAt(i); setGo(true); }} className={i === at ? "!bg-white/20" : ""}>{x.name}</button>)}</div>
    </div>
  );
}
