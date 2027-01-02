// Tests Connect Four: moves, wins in every direction, undo, the search taking wins and blocks, and full computer games.
// Run: node --experimental-strip-types scripts/test-connect4.mjs
import { Board, search, choose, hint, W, H } from "../src/games/connect4/engine.ts";
let bad = 0; const ok = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); if (!c) bad++; };
const seq = (s) => { const b = new Board(); for (const ch of s) b.play(+ch); return b; };
{ const b = seq("0101010"); ok(b.lastWinner() === 1, "vertical four wins for the first player"); }
{ const b = seq("0011223"); ok(b.lastWinner() === 1, "horizontal four wins"); }
{ const b = seq("01122323353"); ok(b.lastWinner() === 1, "diagonal four wins: " + b.lastWinner()); }
{ const b = seq("3323"); const before = b.key(); b.play(4); b.undo(); ok(b.key() === before && b.moves === 4, "undo restores the position"); ok(b.at(3, 0) === 1 && b.at(3, 1) === 2 && b.at(2, 0) === 1, "cells read back correctly"); }
{ const b = new Board(); for (let i = 0; i < H; i++) b.play(0); ok(!b.canPlay(0), "a full column can't take more"); }
{ const b = seq("001122"); ok(b.winsWith(3), "sees a winning move"); const r = search(b, 6); ok(r.move === 3, "search takes the win: column " + r.move); }
{ const b = seq("01010"); const r = search(b, 6); ok(r.move === 0, "search blocks three in a column: " + r.move); const h = hint(b); ok(h.move === 0 && /block/.test(h.why), "hint blocks, with a reason: " + h.why); }
{ const t = Date.now(), r = search(new Board(), 12, 3000); console.log(`empty board: depth ${r.depth}, ${r.nodes} nodes, ${Date.now() - t} ms, move ${r.move}`); ok(r.move === 3, "opens in the middle column"); }
const game = (lv, seed) => { const b = new Board(); let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); while (!b.lastWinner() && !b.full()) { const m = choose(b, lv[b.moves % 2], r).move; if (!b.canPlay(m)) throw new Error("illegal move"); b.play(m); } return b.lastWinner(); };
{ let strong = 0; const t = Date.now(); for (let i = 0; i < 6; i++) { const sw = i % 2, w = game(sw ? [0, 2] : [2, 0], 7 + i); if (w === (sw ? 2 : 1)) strong++; } ok(strong >= 5, `Strong beats Beginner in ${strong} of 6 games (${((Date.now() - t) / 1000).toFixed(1)} s)`); }
console.log(bad ? `${bad} failed` : "all passed"); process.exit(bad ? 1 : 0);
