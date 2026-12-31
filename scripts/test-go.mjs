// Tests Go rules and the search: captures, suicide, ko, scoring, and that the player takes a free capture.
// Run: node --experimental-strip-types scripts/test-go.mjs
import { Go, think, deadStones, BLACK, WHITE } from "../src/games/go/engine.ts";
let bad = 0; const ok = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); if (!c) bad++; };
const at = (g, s) => g.p(s.charCodeAt(0) - 97, +s.slice(1) - 1);
const setup = (n, blacks, whites, turn = BLACK) => { const g = new Go(n); for (const s of blacks) g.b[at(g, s)] = BLACK; for (const s of whites) g.b[at(g, s)] = WHITE; g.turn = turn; return g; };
{ const g = setup(9, ["b1", "a2"], ["a1"]); ok(g.b[at(g, "a1")] === WHITE, "setup"); const h = setup(9, ["b1"], ["a1"]); ok(h.play(at(h, "a2"), BLACK) === 1 && h.b[at(h, "a1")] === 0, "corner capture removes the stone"); }
{ const g = setup(9, ["b1", "a2"], [], WHITE); ok(!g.legal(at(g, "a1"), WHITE), "suicide is illegal"); }
{ // ko: black takes, white may not retake at once
  const g = setup(9, ["b1", "a2", "c2", "b3"], ["c1", "d2", "c3"], BLACK); g.b[at(g, "b2")] = 0;
  const g2 = setup(9, ["c1", "b2", "c3"], ["b1", "a2", "b3", "d2"], WHITE); // white takes c2 point? build a standard ko
  const k = setup(9, ["d4", "c5", "d6"], ["e4", "f5", "e6", "d5"], BLACK);
  ok(k.play(at(k, "e5"), BLACK) === 1, "black captures in the ko"); ok(!k.legal(at(k, "d5"), WHITE), "white may not retake the ko at once");
  k.play(at(k, "a9"), WHITE); k.play(at(k, "b9"), BLACK); ok(k.legal(at(k, "d5"), WHITE), "after a move elsewhere, the ko may be retaken");
}
{ const g = setup(5, ["c1", "c2", "c3", "c4", "c5"], ["d1", "d2", "d3", "d4", "d5"]); const sc = g.score(0.5); ok(sc.black === 15 && sc.white === 10.5, `area score ${sc.black} to ${sc.white}`); }
{ // free capture: white stone in atari
  const g = setup(9, ["d5", "e6", "f5"], ["e5"], BLACK); const t = Date.now(), r = think(g, 7.5, { playouts: 3000, ms: 3000 });
  ok(r.move === at(g, "e4"), `takes the stone in atari (${g.xy(r.move)}), ${r.playouts} playouts in ${Date.now() - t} ms, win ${r.win.toFixed(2)}`);
}
{ const g = new Go(9); const t = Date.now(), r = think(g, 7.5, { playouts: 100000, ms: 2000 }); console.log(`empty 9x9: ${r.playouts} playouts in ${Date.now() - t} ms, move ${g.xy(r.move)}, win ${r.win.toFixed(2)}`); ok(r.move >= 0, "opens with a move, not a pass"); }
{ // dead stones at the end of a game: a white stone left inside black's area
  const g = setup(5, ["a3", "b3", "c3", "d3", "e3", "a4", "e4", "b5", "d5"], ["a2", "b2", "c2", "d2", "e2", "b1", "d1", "c4"]); const dead = deadStones(g, 0.5, 600), d = dead.map((p) => g.xy(p).join()).sort();
  ok(d.join(" ") === "2,3", `dead stones: ${d.join(" ")}`);
  const sc = g.score(0.5, new Set(dead)); ok(sc.black === 15 && sc.white === 10.5, `score after removing dead stones ${sc.black} to ${sc.white}`);
}
console.log(bad ? `${bad} failed` : "all passed"); process.exit(bad ? 1 : 0);
