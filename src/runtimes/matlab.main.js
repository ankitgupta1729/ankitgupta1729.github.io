// MATLAB syntax with plots: numbl, by Jeremy Magland and Dan Fortunato. Runs on the page and starts its own worker.
import { createNumblSession } from "numbl/browser"; import { FigureView, figuresReducer, initialFiguresState } from "numbl/graphics"; import { createRoot } from "react-dom/client"; import { createElement } from "react";
export async function start({ onOut, onErr, onStatus, plots }) {
  let s = null, roots = [], n = 0;
  const boot = async () => { onStatus("Loading the MATLAB engine…"); s = await createNumblSession({ mip: false, persistSystem: false, onOutput: (t) => onOut(t) }); };
  return {
    plots(el) { plots = el; },
    async run({ code, stdin }) {
      roots.forEach((r) => r.unmount()); roots = []; plots.innerHTML = ""; if (!s) await boot(); const me = s; onStatus("Running…"); const t = performance.now();
      // input() can't wait for typing here, so it takes its answers from the input box.
      const lines = (stdin || "").split("\n"); const src = code.replace(/\binput\s*\(\s*(?:'[^'\n]*'|"[^"\n]*")?\s*(,\s*(?:'s'|"s")\s*)?\)/g, (_, txt) => { const v = lines.shift() ?? ""; return txt ? `'${v.replace(/'/g, "''")}'` : `(${v.trim() || "[]"})`; });
      // The program runs from a file, so that it may define its own functions. A new name each time avoids stale copies.
      const name = "script_" + ++n; if (/^\s*function\b/m.test(src)) me.writeFile(name + ".m", src); await me.execute("clear all; close all"); const own = /^\s*function\b/m.test(src); let r = await me.execute(own ? name : src); if (own && !r.ok && (r.error || "").includes(`'${name}'`)) r = await me.execute(src); const ms = Math.round(performance.now() - t); if (!r.ok) onErr((r.error || "Error").replaceAll("/project/", "").replaceAll(name, "script") + "\n");
      let st = initialFiguresState; for (const i of r.plotInstructions) st = figuresReducer(st, i);
      for (const f of Object.values(st.figs)) { if (!Object.keys(f.axes).length) continue; const d = document.createElement("div"); d.className = "plot"; plots.append(d); const q = createRoot(d); q.render(createElement(FigureView, { figure: f, interactive: false })); roots.push(q); }
      return { code: r.ok ? 0 : 1, ms };
    },
    stop() { s && s.dispose(); s = null; },
  };
}
