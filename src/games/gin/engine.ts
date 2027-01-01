// Gin Rummy rules, meld finding, lay-offs, scoring and a computer player, all in plain TypeScript.
// A card is a number 0..51: suit = floor(c / 13) (0 spades, 1 hearts, 2 diamonds, 3 clubs), rank = c % 13 (0 ace .. 12 king).

export const SUITS = ["♠", "♥", "♦", "♣"], SUIT_NAMES = ["spades", "hearts", "diamonds", "clubs"];
export const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const RANK_NAMES = ["ace", "2", "3", "4", "5", "6", "7", "8", "9", "10", "jack", "queen", "king"];
export const suit = (c: number) => Math.floor(c / 13), rank = (c: number) => c % 13;
export const value = (c: number) => Math.min(rank(c) + 1, 10);
export const short = (c: number) => RANKS[rank(c)] + SUITS[suit(c)];
export const spoken = (c: number) => `${RANK_NAMES[rank(c)]} of ${SUIT_NAMES[suit(c)]}`;
export const red = (c: number) => suit(c) === 1 || suit(c) === 2;
export const KNOCK_MAX = 10, GIN_BONUS = 25, UNDERCUT_BONUS = 25, GAME_BONUS = 100, LINE_BONUS = 25;

export interface Layout { melds: number[][]; dead: number[]; dw: number }

// Every set (3 or 4 of a rank) and run (3 or more in a row of one suit, ace low) that the cards can make.
export function allMelds(cards: number[]): number[][] {
  const out: number[][] = [], byRank: number[][] = Array.from({ length: 13 }, () => []), has = new Set(cards);
  for (const c of cards) byRank[rank(c)].push(c);
  for (const g of byRank) { if (g.length >= 3) out.push([...g]); if (g.length === 4) for (let i = 0; i < 4; i++) out.push(g.filter((_, j) => j !== i)); }
  for (let s = 0; s < 4; s++) for (let a = 0; a < 11; a++) { if (!has.has(s * 13 + a)) continue; const run = [s * 13 + a]; for (let b = a + 1; b < 13 && has.has(s * 13 + b); b++) { run.push(s * 13 + b); if (run.length >= 3) out.push([...run]); } }
  return out;
}

// The arrangement into melds that leaves the least deadwood (exact search over card subsets).
export function bestLayout(cards: number[]): Layout {
  const n = cards.length, idx = new Map(cards.map((c, i) => [c, i])), melds = allMelds(cards).map((m) => m.reduce((b, c) => b | (1 << idx.get(c)!), 0));
  const memo = new Map<number, number>(), choice = new Map<number, number>();
  const f = (mask: number): number => {
    if (!mask) return 0; const hit = memo.get(mask); if (hit !== undefined) return hit;
    const i = 31 - Math.clz32(mask & -mask); let best = value(cards[i]) + f(mask & ~(1 << i)), pick = -1;
    for (let k = 0; k < melds.length; k++) { const m = melds[k]; if (m & (1 << i) && (m & mask) === m) { const v = f(mask & ~m); if (v < best) { best = v; pick = k; } } }
    memo.set(mask, best); choice.set(mask, pick); return best;
  };
  const full = (1 << n) - 1, dw = f(full), out: number[][] = [], dead: number[] = [];
  for (let mask = full; mask;) { const i = 31 - Math.clz32(mask & -mask), k = choice.get(mask)!; if (k < 0) { dead.push(cards[i]); mask &= ~(1 << i); } else { out.push(cards.filter((_, j) => melds[k] & (1 << j))); mask &= ~melds[k]; } }
  return { melds: out.map(sortMeld), dead: sortCards(dead), dw };
}
export const deadwood = (cards: number[]) => bestLayout(cards).dw;
const sortMeld = (m: number[]) => [...m].sort((a, b) => rank(a) - rank(b) || suit(a) - suit(b));
export const sortCards = (cs: number[]) => [...cs].sort((a, b) => suit(a) - suit(b) || rank(a) - rank(b));
const isRun = (m: number[]) => m.length >= 2 && suit(m[0]) === suit(m[1]) && rank(m[0]) !== rank(m[1]);

// Can card c be added to meld m (a set of three gets its fourth, a run grows at either end)?
function fits(m: number[], c: number): boolean {
  if (!isRun(m)) return m.length === 3 && rank(m[0]) === rank(c);
  const lo = rank(m[0]), hi = rank(m[m.length - 1]); return suit(c) === suit(m[0]) && (rank(c) === lo - 1 || rank(c) === hi + 1);
}

export interface Layoff { defMelds: number[][]; defDead: number[]; laid: number[]; dw: number; knockerMelds: number[][] }
// The defender arranges their cards and lays deadwood onto the knocker's melds in the way that leaves the least deadwood.
export function layoff(knockerMelds: number[][], defender: number[]): Layoff {
  const melds = allMelds(defender), n = defender.length; let best: Layoff | null = null;
  const tryDead = (chosen: number[][], dead: number[]) => {
    const km = knockerMelds.map((m) => [...m]); let left = [...dead], laid: number[] = [], moved = true;
    while (moved) { moved = false; for (const c of [...left].sort((a, b) => Number(isRunFit(km, b)) - Number(isRunFit(km, a)))) { const m = km.find((x) => fits(x, c)); if (m) { m.push(c); m.sort((a, b) => rank(a) - rank(b)); left = left.filter((x) => x !== c); laid.push(c); moved = true; } } }
    const dw = left.reduce((s, c) => s + value(c), 0);
    if (!best || dw < best.dw) best = { defMelds: chosen.map(sortMeld), defDead: sortCards(left), laid, dw, knockerMelds: km };
  };
  const walk = (start: number, used: Set<number>, chosen: number[][]) => {
    tryDead(chosen, defender.filter((c) => !used.has(c)));
    for (let k = start; k < melds.length; k++) if (melds[k].every((c) => !used.has(c))) { const u = new Set(used); melds[k].forEach((c) => u.add(c)); walk(k + 1, u, [...chosen, melds[k]]); }
  };
  if (n) walk(0, new Set(), []);
  return best!;
}
const isRunFit = (km: number[][], c: number) => km.some((m) => isRun(m) && fits(m, c));

// Seeded shuffle, so a saved game can be rebuilt.
export function rng(seed: number) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
export function shuffled(r: () => number, cards: number[] = Array.from({ length: 52 }, (_, i) => i)) { const a = [...cards]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

export interface HandResult { kind: "gin" | "knock" | "undercut" | "draw"; knocker: number; winner: number; points: number; knock: Layout; def: Layoff | null; defLayout: Layout | null }
export interface State {
  stock: number[]; pile: number[]; hands: number[][]; turn: number; phase: "draw" | "discard" | "over";
  took: number; // the card just taken from the discard pile, which may not be thrown straight back (-1 if none)
  dealer: number; scores: number[]; won: number[]; target: number; seed: number; handNo: number;
  seen: { picked: number[][]; dropped: number[][] }; // cards each player took from or threw onto the discard pile, in the open
  result: HandResult | null; log: string[];
}

export function newMatch(seed: number, target = 100): State {
  const s: State = { stock: [], pile: [], hands: [[], []], turn: 0, phase: "draw", took: -1, dealer: 1, scores: [0, 0], won: [0, 0], target, seed, handNo: 0, seen: { picked: [[], []], dropped: [[], []] }, result: null, log: [] };
  deal(s); return s;
}
export function deal(s: State) {
  const d = shuffled(rng(s.seed * 7919 + s.handNo * 104729 + 1));
  s.hands = [d.slice(0, 10), d.slice(10, 20)]; s.pile = [d[20]]; s.stock = d.slice(21);
  s.turn = 1 - s.dealer; s.phase = "draw"; s.took = -1; s.result = null; s.seen = { picked: [[], []], dropped: [[], []] }; s.log = [];
}
export function nextHand(s: State) { s.handNo++; s.dealer = 1 - s.dealer; deal(s); }
export const matchOver = (s: State) => s.scores.some((x) => x >= s.target);

export function draw(s: State, from: "stock" | "pile", who = s.turn) {
  if (s.phase !== "draw" || who !== s.turn) throw new Error("not your draw");
  const c = from === "stock" ? s.stock.pop()! : s.pile.pop()!; s.hands[who].push(c);
  if (from === "pile") { s.took = c; s.seen.picked[who].push(c); } else s.took = -1;
  s.phase = "discard"; return c;
}
export const canDiscard = (s: State, c: number) => s.phase === "discard" && c !== s.took && s.hands[s.turn].includes(c);
export const canKnockWith = (s: State, c: number) => canDiscard(s, c) && deadwood(s.hands[s.turn].filter((x) => x !== c)) <= KNOCK_MAX;

// Throw card c. With knock set, the player lays down their hand and the hand is scored.
export function discard(s: State, c: number, knock = false) {
  if (!canDiscard(s, c)) throw new Error("cannot discard that card");
  const who = s.turn; s.hands[who] = s.hands[who].filter((x) => x !== c); s.pile.push(c); s.seen.dropped[who].push(c); s.took = -1;
  if (knock) { if (deadwood(s.hands[who]) > KNOCK_MAX) throw new Error("too much deadwood to knock"); score(s, who); return; }
  if (s.stock.length <= 2) { s.phase = "over"; s.result = { kind: "draw", knocker: -1, winner: -1, points: 0, knock: bestLayout([]), def: null, defLayout: null }; return; }
  s.turn = 1 - who; s.phase = "draw";
}

function score(s: State, k: number) {
  const d = 1 - k, kl = bestLayout(s.hands[k]); let r: HandResult;
  if (kl.dw === 0) { const dl = bestLayout(s.hands[d]); r = { kind: "gin", knocker: k, winner: k, points: GIN_BONUS + dl.dw, knock: kl, def: null, defLayout: dl }; }
  else {
    const lo = layoff(kl.melds, s.hands[d]);
    r = lo.dw <= kl.dw ? { kind: "undercut", knocker: k, winner: d, points: UNDERCUT_BONUS + kl.dw - lo.dw, knock: kl, def: lo, defLayout: null } : { kind: "knock", knocker: k, winner: k, points: lo.dw - kl.dw, knock: kl, def: lo, defLayout: null };
  }
  s.scores[r.winner] += r.points; s.won[r.winner]++; s.result = r; s.phase = "over";
}

// Final match totals: points, plus 100 for the game and 25 for every hand won; a shut-out (the loser won no hands) doubles the winner's total.
export function finalTotals(s: State) {
  const w = s.scores[0] >= s.scores[1] ? 0 : 1, t = s.scores.map((x, i) => x + s.won[i] * LINE_BONUS + (i === w ? GAME_BONUS : 0));
  const shutout = s.won[1 - w] === 0; if (shutout) t[w] *= 2; return { winner: w, totals: t, shutout };
}

// The computer player. It sees only its own cards, the discard pile and what each side took or threw in the open.
export const W = { g: 1, d: 0.3, hold: 0 }; // weights tuned by self-play: how much future chances and danger to the opponent count
export const GIN_LEVELS = [{ name: "Beginner" }, { name: "Casual" }, { name: "Strong" }];
export interface Advice { take: boolean; discard: number; knock: boolean; why: string }

const unseenBy = (s: State, who: number) => { const known = new Set([...s.hands[who], ...s.pile, ...s.seen.picked[1 - who]]); return Array.from({ length: 52 }, (_, i) => i).filter((c) => !known.has(c)); };

// How much does card c look likely to help the opponent, from what they took and threw?
function danger(s: State, who: number, c: number) {
  const opp = 1 - who; let d = 0;
  for (const p of s.seen.picked[opp]) { if (rank(p) === rank(c)) d += 6; else if (suit(p) === suit(c) && Math.abs(rank(p) - rank(c)) <= 2) d += 6 - 2 * Math.abs(rank(p) - rank(c)); }
  for (const p of s.seen.dropped[opp]) { if (rank(p) === rank(c)) d -= 2; else if (suit(p) === suit(c) && Math.abs(rank(p) - rank(c)) === 1) d -= 1; }
  return d;
}

// Score a 10-card hand after a discard: deadwood now, less how much the unseen cards could improve it.
function evalHand(cards: number[], unseen: number[]) {
  const L = bestLayout(cards); if (L.dw === 0) return { dw: 0, gain: 0, L };
  let g = 0; for (const u of unseen) { const M = bestLayout([...cards, u]); const drop = M.dead.length ? Math.max(...M.dead.map(value)) : 0; g += Math.max(0, L.dw - (M.dw - drop)); }
  return { dw: L.dw, gain: unseen.length ? g / unseen.length : 0, L };
}

function chooseDiscard(s: State, who: number, level: number, r: () => number) {
  const hand = s.hands[who], unseen = unseenBy(s, who), opts = hand.filter((c) => c !== s.took);
  const scored = opts.map((c) => {
    const rest = hand.filter((x) => x !== c);
    if (level === 0) { const dw = deadwood(rest); return { c, v: dw - value(c) * 0.05, dw, gain: 0, dz: 0 }; }
    if (level === 1) { const dw = deadwood(rest); return { c, v: dw - value(c) * 0.05, dw, gain: 0, dz: 0 }; }
    const e = evalHand(rest, unseen), dz = danger(s, who, c); return { c, v: e.dw - W.g * e.gain + W.d * Math.max(0, dz) - 0.02 * value(c), dw: e.dw, gain: e.gain, dz };
  }).sort((a, b) => a.v - b.v);
  let pick = scored[0]; if (level === 0 && r() < 0.4) pick = scored[Math.min(scored.length - 1, Math.floor(r() * Math.ceil(scored.length / 2)))];
  return { pick, scored };
}

export function advise(s: State, who = s.turn, level = 2, r: () => number = Math.random): Advice {
  const hand = s.hands[who];
  if (s.phase === "draw") {
    const top = s.pile[s.pile.length - 1], now = deadwood(hand);
    let take = false, why = "";
    if (top !== undefined) {
      const with11 = [...hand, top], opts = hand.map((c) => { const rest = with11.filter((x) => x !== c); return { c, L: bestLayout(rest) }; }).sort((a, b) => a.L.dw - b.L.dw), best = opts[0];
      const inMeld = best.L.melds.find((m) => m.includes(top));
      take = !!inMeld && best.L.dw < now && (level > 0 || best.L.dw <= now - 3);
      if (level >= 2 && !take && best.L.dw < now && value(top) <= 2 && best.L.dw <= KNOCK_MAX + 3) { take = true; why = `Take the ${spoken(top)}: it's a low card, and your deadwood falls from ${now} to ${best.L.dw} after you throw the ${spoken(best.c)}, close enough to knock.`; }
      if (take && !why) why = `Take the ${spoken(top)} from the discard pile: it completes ${inMeld!.map(short).join(" ")}, and your deadwood falls from ${now} to ${best.L.dw} after you throw the ${spoken(best.c)}.`;
      if (!take) why = `Draw from the stock: the ${spoken(top)} doesn't complete a meld for you, and taking it shows your opponent what you collect.`;
    } else why = "Draw from the stock.";
    return { take, discard: -1, knock: false, why };
  }
  const { pick, scored } = chooseDiscard(s, who, level, r), rest = hand.filter((x) => x !== pick.c), L = bestLayout(rest);
  // Knock as soon as allowed, except that a strong player holds out for gin when very close early on and knocking looks risky.
  let knock = L.dw <= KNOCK_MAX;
  if (knock && W.hold && level >= 2 && L.dw > 0 && L.dw <= 3 && s.stock.length > 24 && s.seen.picked[1 - who].length >= 3) knock = false;
  let why: string;
  if (L.dw === 0) why = `Throw the ${spoken(pick.c)} and go gin: all ten other cards are in melds, worth ${GIN_BONUS} points plus your opponent's deadwood.`;
  else if (knock) why = `Throw the ${spoken(pick.c)} and knock: your deadwood is ${L.dw}, at most ${KNOCK_MAX} is allowed. Your opponent can still lay off cards on your melds, so a lower count is safer.`;
  else {
    const bits = [`Throw the ${spoken(pick.c)}.`, `It isn't part of a meld, and your deadwood becomes ${L.dw}.`];
    if (level >= 2) { const alt = scored.find((x) => x.dw < pick.dw); if (alt) bits.push(`Throwing the ${spoken(alt.c)} would leave less deadwood now (${alt.dw}), but it breaks up cards that are more likely to make a meld.`); if (pick.dz < 0) bits.push("Your opponent threw cards like it, so it probably won't help them."); else if (scored.some((x) => x.dz >= 6 && x.c !== pick.c)) bits.push("Avoid cards next to ones your opponent took from the pile: they may be collecting them."); }
    if (L.dw <= KNOCK_MAX + 5 && L.dw > KNOCK_MAX) bits.push(`You need ${L.dw - KNOCK_MAX} less to knock.`);
    why = bits.join(" ");
  }
  return { take: false, discard: pick.c, knock, why };
}

// One full computer turn: draw, then throw (and maybe knock). Returns what it did, for the move list.
export function computerTurn(s: State, level: number, r: () => number = Math.random) {
  const who = s.turn, a = advise(s, who, level, r), top = s.pile[s.pile.length - 1];
  const c = draw(s, a.take ? "pile" : "stock", who); const b = advise(s, who, level, r); discard(s, b.discard, b.knock);
  return { took: a.take ? top : -1, drew: c, threw: b.discard, knocked: b.knock };
}
