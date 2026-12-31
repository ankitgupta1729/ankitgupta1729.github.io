// Tests the chess engine: perft counts from the Chess Programming Wiki, a random-game comparison with chess.js, and a few tactics.
// Run: node --experimental-strip-types scripts/test-chess.mjs  (Node 22.6 or later)
import { perft, search, Board, lan } from "../src/games/chess/engine.ts";
import { Chess } from "chess.js";
let bad = 0; const ok = (c, msg) => { console.log((c ? "ok   " : "FAIL ") + msg); if (!c) bad++; };
const P = [
  ["rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", [20, 400, 8902, 197281]],
  ["r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1", [48, 2039, 97862]],
  ["8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1", [14, 191, 2812, 43238]],
  ["r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1", [6, 264, 9467]],
  ["rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8", [44, 1486, 62379]],
  ["r4rk1/1pp1qppp/p1np1n2/2b1p1B1/2B1P1b1/P1NP1N2/1PP1QPPP/R4RK1 w - - 0 10", [46, 2079, 89890]],
];
for (const [fen, want] of P) want.forEach((n, i) => { const t = Date.now(), got = perft(fen, i + 1); ok(got === n, `perft ${i + 1} = ${got} (want ${n}, ${Date.now() - t} ms) ${fen.slice(0, 24)}`); });
// Random games: our legal moves must equal chess.js's at every step.
let games = 0, plies = 0, diff = 0;
for (let gnum = 0; gnum < 40; gnum++) {
  const c = new Chess();
  while (!c.isGameOver() && c.history().length < 200) {
    const ours = new Board(c.fen()).legal().map(lan).sort(), theirs = c.moves({ verbose: true }).map((m) => m.lan).sort();
    if (ours.join() !== theirs.join()) { diff++; console.log("differs at", c.fen(), ours.length, theirs.length); break; }
    const ms = c.moves(); c.move(ms[Math.floor(Math.random() * ms.length)]); plies++;
  }
  games++;
}
ok(diff === 0, `random games: ${games} games, ${plies} positions, ${diff} differences with chess.js`);
const T = [
  ["mate in one", "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1", 4, ["d1d8"]],
  ["wins the queen", "4k3/8/8/3q4/8/8/3R4/3RK3 w - - 0 1", 4, ["d2d5"]],
  ["knight fork", "r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1", 5, ["b5c7"]],
  ["back-rank mate", "6k1/5ppp/8/8/8/8/1Q3PPP/1R4K1 w - - 0 1", 6, ["b2b8"]],
  ["mate in two", "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4", 4, ["h5f7"]],
  ["stops scholar's mate", "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3", 4, ["g7g6", "d8e7", "d8f6"]],
  ["promotes with check", "1k6/4P3/8/8/8/8/8/4K3 w - - 0 1", 4, ["e7e8q", "e7e8r"]],
];
for (const [what, fen, d, want] of T) { const t = Date.now(), r = search(fen, [], { depth: d, ms: 8000 }); ok(want.includes(r?.move), `${what}: ${r?.move} score ${r?.score} depth ${r?.depth} nodes ${r?.nodes} ${Date.now() - t} ms`); }
{ const t = Date.now(), r = search(new Chess().fen(), [], { depth: 12, ms: 3000 }); console.log(`start position in 3 s: ${r.move} depth ${r.depth}, ${Math.round(r.nodes / ((Date.now() - t) / 1000))} nodes a second`); }
// Draw by repetition: with history, a repeating move scores 0.
console.log(bad ? `${bad} failed` : "all passed"); process.exit(bad ? 1 : 0);
