// Runs the Go player off the page's main thread.
import { Go, think, deadStones } from "./engine";
self.onmessage = (e: MessageEvent) => {
  const { id, kind, n, b, turn, ko, komi, opts } = e.data; const g = new Go(n); g.b = Int8Array.from(b); g.turn = turn; g.ko = ko;
  let result: unknown = null;
  try { result = kind === "dead" ? deadStones(g, komi, 800) : think(g, komi, opts); } catch { result = null; }
  (self as unknown as Worker).postMessage({ id, result });
};
