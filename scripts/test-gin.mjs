// Tests Gin Rummy: meld finding, lay-offs, scoring, and full computer games to the end.
// Run: node --experimental-strip-types scripts/test-gin.mjs
import { bestLayout, layoff, newMatch, draw, discard, computerTurn, nextHand, matchOver, finalTotals, advise, rng, deadwood } from "../src/games/gin/engine.ts";
let bad = 0; const ok = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); if (!c) bad++; };
const C = (s) => s.split(" ").map((t) => { const su = "SHDC".indexOf(t.slice(-1)), r = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"].indexOf(t.slice(0, -1)); if (su < 0 || r < 0) throw t; return su * 13 + r; });
{ const L = bestLayout(C("AS 2S 3S 4S 7H 7D 7C KC QC 5D")); ok(L.dw === 25 && L.melds.length === 2, `run and set, deadwood ${L.dw}`); }
{ // the 7 of spades could join a run or a set; the best choice matters
  const L = bestLayout(C("4S 5S 6S 7S 7H 7D 8S 9S 10S KC")); ok(L.dw === 10, `the 7 of spades goes to the set, leaving two runs a card shared by run and set: ${L.dw}`); }
{ const L = bestLayout(C("QS KS AS 2H 3D 4C 6H 8D 10C JH")); ok(L.melds.length === 0 && L.dw === 1+2+3+4+6+8+10+10+10+10, `no wrap-around runs: ${L.dw}`); }
{ const L = bestLayout(C("5H 5D 5C 5S 6S 7S")); ok(L.dw === 0, `four of a kind sharing one card with a run: ${L.dw}`); }
{ const lo = layoff([C("5H 6H 7H"), C("9S 9D 9C")], C("8H 9H 4H 9H".replace("9H 4H 9H", "4H 2C 3D KS"))); ok(lo.laid.length === 2 && lo.dw === 2 + 3 + 10, `lay-offs onto a run at both ends: laid ${lo.laid.length}, left ${lo.dw}`); }
{ const lo = layoff([C("5H 6H 7H")], C("8H 9H 10H")); ok(lo.dw === 0, `keeps its own run or lays off, either way 0: ${lo.dw}`); }
{ const lo = layoff([C("4S 5S 6S"), C("JD JC JH")], C("JS 7S 8S KD")); ok(lo.dw === 10, `jack on the set, 7 then 8 on the run: ${lo.dw}`); }
{ // scoring: a knock that gets undercut
  const s = newMatch(5); s.hands = [C("AS 2S 3S 4H 5H 6H 7D 7C 7S 2D"), C("AD AC AH 9S 9H 9D 2C 3C 4C 3H")]; s.stock = C("KS KH KD"); s.pile = C("QD"); s.turn = 0; s.phase = "draw";
  draw(s, "pile"); discard(s, C("QD")[0] === s.took ? C("2D")[0] : C("QD")[0], true); ok(s.result.kind === "undercut" && s.result.winner === 1, `undercut: ${s.result.kind}, ${s.result.points} points`);
}
{ const s = newMatch(6); s.hands = [C("AS 2S 3S 4H 5H 6H 7D 7C 7S KD"), C("KS QS JH 9S 9H 8D 2C 3C 5C 3H")]; s.stock = C("KH AD"); s.pile = C("JC"); s.turn = 0; s.phase = "draw";
  draw(s, "stock"); ok(s.hands[0].length === 11, "11 cards after the draw"); discard(s, C("KD")[0], true); ok(s.result.kind === "knock" || s.result.kind === "gin", `knock or gin: ${s.result.kind} for ${s.result.points}`); }
{ const s = newMatch(7); s.turn = 0; s.phase = "draw"; const top = s.pile[s.pile.length - 1]; draw(s, "pile"); let threw = false; try { discard(s, top); } catch { threw = true; } ok(threw, "a card taken from the pile may not be thrown straight back"); }
// Full matches between levels
const play = (lv, seed) => { const s = newMatch(seed), r = rng(seed + 99); let turns = 0, t0 = Date.now(), hands = 0;
  while (!matchOver(s)) { while (s.phase !== "over") { computerTurn(s, lv[s.turn], r); if (++turns > 20000) throw new Error("too long"); } hands++; if (!matchOver(s)) nextHand(s); }
  return { ...finalTotals(s), turns, hands, ms: Date.now() - t0 }; };
let tot = { w: [0, 0], ms: 0, turns: 0, hands: 0 };
for (let i = 0; i < 24; i++) { const sw = i % 2, lv = sw ? [2, 0] : [0, 2], r = play(lv, 1000 + i); const strongWon = (r.winner === 1) !== !!sw; tot.w[strongWon ? 1 : 0]++; tot.ms += r.ms; tot.turns += r.turns; tot.hands += r.hands; }
ok(tot.w[1] >= 15, `Strong beats Beginner in ${tot.w[1]} of 24 matches (${tot.hands} hands, ${(tot.ms / tot.turns).toFixed(1)} ms a turn)`);
{ // Strong against Casual, hand by hand (fixed seeds, so the result is repeatable)
  let won = 0, lost = 0, pts = 0; for (let i = 0; i < 60; i++) { const s = newMatch(5000 + i), r = rng(i + 7), sw = i % 2, lv = sw ? [2, 1] : [1, 2], strong = sw ? 0 : 1;
    for (let h = 0; h < 6; h++) { while (s.phase !== "over") computerTurn(s, lv[s.turn], r); const x = s.result; if (x.winner === strong) { won++; pts += x.points; } else if (x.winner >= 0) { lost++; pts -= x.points; } nextHand(s); } }
  ok(won > lost && pts > 0, `Strong against Casual: ${won} hands won, ${lost} lost, ${(pts / 360).toFixed(2)} points a hand`); }
{ const s = newMatch(11); const a = advise(s); ok(a.why.length > 20, "a hint comes with a reason: " + a.why); }
console.log(bad ? `${bad} failed` : "all passed"); process.exit(bad ? 1 : 0);
