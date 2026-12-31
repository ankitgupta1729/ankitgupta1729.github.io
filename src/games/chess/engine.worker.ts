// Runs the chess engine off the page's main thread, so the board stays smooth while it thinks.
import { search } from "./engine";
self.onmessage = (e: MessageEvent) => {
  const { id, fen, history, opts } = e.data;
  let result = null; try { result = search(fen, history ?? [], opts); } catch (err) { result = null; }
  (self as unknown as Worker).postMessage({ id, result });
};
