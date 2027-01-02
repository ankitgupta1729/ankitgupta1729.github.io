// Runs the Connect Four player off the page's main thread.
import { Board, choose, hint } from "./engine";
self.onmessage = (e: MessageEvent) => {
  const { id, kind, history, level } = e.data; const b = new Board(); for (const c of history) b.play(c);
  let result: unknown = null;
  try { result = kind === "hint" ? hint(b) : choose(b, level); } catch { result = null; }
  (self as unknown as Worker).postMessage({ id, result });
};
