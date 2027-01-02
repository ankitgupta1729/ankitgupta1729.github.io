// Connect Four: a 7-column, 6-row board stored as two bitboards, and a negamax search with alpha-beta pruning,
// move ordering and a transposition table. Columns are 0..6; each column uses 7 bits (6 cells and one spare on top).

export const W = 7, H = 6, H1 = H + 1;
const BOTTOM = (() => { let b = 0n; for (let c = 0; c < W; c++) b |= 1n << BigInt(c * H1); return b; })();
const FULL = BOTTOM * ((1n << BigInt(H)) - 1n);
const ORDER = [3, 2, 4, 1, 5, 0, 6];

export class Board {
  cur = 0n; // stones of the player to move
  mask = 0n; // all stones
  moves = 0;
  history: number[] = [];
  clone() { const b = new Board(); b.cur = this.cur; b.mask = this.mask; b.moves = this.moves; b.history = [...this.history]; return b; }
  canPlay(c: number) { return (this.mask & (1n << BigInt(c * H1 + H - 1))) === 0n; }
  play(c: number) { this.cur ^= this.mask; this.mask |= this.mask + (1n << BigInt(c * H1)); this.moves++; this.history.push(c); }
  undo() { const c = this.history.pop(); if (c === undefined) return; const col = ((1n << BigInt(H)) - 1n) << BigInt(c * H1), top = this.topBit(c); this.mask &= ~top; this.cur ^= this.mask; this.moves--; void col; }
  private topBit(c: number) { let b = 0n; for (let r = H - 1; r >= 0; r--) { const bit = 1n << BigInt(c * H1 + r); if (this.mask & bit) { b = bit; break; } } return b; }
  /** Would playing column c win for the player to move? */
  winsWith(c: number) { const pos = this.cur | ((this.mask + (1n << BigInt(c * H1))) & colMask(c)); return aligned(pos); }
  /** The stone (0 empty, 1 first player, 2 second) at column c, row r from the bottom. */
  at(c: number, r: number) { const bit = 1n << BigInt(c * H1 + r); if (!(this.mask & bit)) return 0; const mine = (this.cur & bit) !== 0n; const toMove = this.moves % 2 === 0 ? 1 : 2; return mine ? toMove : 3 - toMove; }
  lastWinner(): number { const prev = this.cur ^ this.mask; return aligned(prev) ? (this.moves % 2 === 1 ? 1 : 2) : 0; }
  winningCells(): [number, number][] { const prev = this.cur ^ this.mask; const out: [number, number][] = []; for (const d of [1, H1, H1 - 1, H1 + 1]) { const D = BigInt(d); let m = prev & (prev >> D); m &= m >> (2n * D); for (let i = 0; i < W * H1; i++) if ((m >> BigInt(i)) & 1n) for (let k = 0; k < 4; k++) { const j = i + k * d; out.push([Math.floor(j / H1), j % H1]); } } return out; }
  full() { return this.moves === W * H; }
  key() { return this.cur + this.mask; }
}
const colMask = (c: number) => ((1n << BigInt(H)) - 1n) << BigInt(c * H1);
function aligned(pos: bigint) {
  for (const d of [1n, BigInt(H1), BigInt(H1 - 1), BigInt(H1 + 1)]) { const m = pos & (pos >> d); if (m & (m >> (2n * d))) return true; }
  return false;
}
// Cells where the player with stones `pos` would complete four (empty or not).
function winningSpots(pos: bigint) {
  let r = (pos << 1n) & (pos << 2n) & (pos << 3n); // vertical
  for (const d of [BigInt(H1), BigInt(H1 - 1), BigInt(H1 + 1)]) {
    let p = (pos << d) & (pos << (2n * d)); r |= p & (pos << (3n * d)); r |= p & (pos >> d);
    p = (pos >> d) & (pos >> (2n * d)); r |= p & (pos << d); r |= p & (pos >> (3n * d));
  }
  return r & FULL;
}
const popcount = (x: bigint) => { let n = 0; while (x) { x &= x - 1n; n++; } return n; };

export interface SearchResult { move: number; score: number; depth: number; nodes: number; scores: (number | null)[] }
export const C4_LEVELS = [{ name: "Beginner", depth: 2, blunder: 0.3 }, { name: "Casual", depth: 5, blunder: 0 }, { name: "Strong", depth: 10, blunder: 0 }, { name: "Expert", depth: 42, blunder: 0 }];
const WIN = 1000;

/** Negamax with alpha-beta. Scores: positive means the player to move wins; a quicker win scores higher. */
export function search(b0: Board, maxDepth: number, ms = 1500): SearchResult {
  const t0 = Date.now(); let nodes = 0, stop = false; const tt = new Map<bigint, number>();
  const heur = (b: Board) => { // threats: open winning spots for each side, weighted by how soon they can be used
    const me = winningSpots(b.cur) & ~b.mask, opp = winningSpots(b.cur ^ b.mask) & ~b.mask; return popcount(me) - popcount(opp);
  };
  const neg = (b: Board, depth: number, alpha: number, beta: number): number => {
    nodes++; if ((nodes & 4095) === 0 && Date.now() - t0 > ms) stop = true; if (stop) return 0;
    if (b.full()) return 0;
    for (let c = 0; c < W; c++) if (b.canPlay(c) && b.winsWith(c)) return WIN - b.moves;
    if (depth === 0) return heur(b);
    const k = b.key() * 64n + BigInt(depth); const hit = tt.get(k); if (hit !== undefined && hit >= beta) return hit;
    // Moves that don't hand the opponent an immediate win come first; a move under an opponent's winning spot loses at once.
    const oppSpots = winningSpots(b.cur ^ b.mask);
    const moves = ORDER.filter((c) => b.canPlay(c)).map((c) => { const bit = (b.mask + (1n << BigInt(c * H1))) & colMask(c); const above = bit << 1n; const bad = (above & oppSpots) !== 0n; return { c, bad, s: popcount(winningSpots(b.cur | bit) & ~b.mask) }; }).sort((x, y) => Number(x.bad) - Number(y.bad) || y.s - x.s);
    let best = -Infinity;
    for (const m of moves) { b.play(m.c); const v = -neg(b, depth - 1, -beta, -alpha); b.undo(); if (stop) return 0; if (v > best) best = v; if (v > alpha) alpha = v; if (alpha >= beta) break; }
    if (best >= beta) tt.set(k, best);
    return best;
  };
  let result: SearchResult = { move: ORDER.find((c) => b0.canPlay(c)) ?? 0, score: 0, depth: 0, nodes: 0, scores: Array(W).fill(null) };
  for (let d = 1; d <= Math.min(maxDepth, W * H - b0.moves); d++) {
    const b = b0.clone(), scores: (number | null)[] = Array(W).fill(null); let best = -Infinity, bm = -1;
    for (const c of ORDER) { if (!b.canPlay(c)) continue; if (b.winsWith(c)) { scores[c] = WIN - b.moves; if (scores[c]! > best) { best = scores[c]!; bm = c; } continue; } b.play(c); const v = -neg(b, d - 1, -Infinity, Infinity); b.undo(); if (stop) break; scores[c] = v; if (v > best) { best = v; bm = c; } }
    if (stop) break;
    result = { move: bm, score: best, depth: d, nodes, scores };
    if (Math.abs(best) > WIN - 100) break;
  }
  result.nodes = nodes; return result;
}

export function choose(b: Board, level: number, r: () => number = Math.random): SearchResult {
  const L = C4_LEVELS[level]; const res = search(b, L.depth, level >= 3 ? 2500 : 1200);
  if (L.blunder && r() < L.blunder) { const opts = ORDER.filter((c) => b.canPlay(c)); res.move = opts[Math.floor(r() * opts.length)]; }
  return res;
}

const COLS = "ABCDEFG";
export const colName = (c: number) => COLS[c];
/** A hint for the player to move, with the reason in plain words. */
export function hint(b: Board) {
  for (let c = 0; c < W; c++) if (b.canPlay(c) && b.winsWith(c)) return { move: c, why: `Play column ${COLS[c]}: it makes four in a row and wins now.` };
  const opp = b.clone(); opp.cur ^= opp.mask; // pretend the opponent moves
  for (let c = 0; c < W; c++) if (b.canPlay(c) && opp.winsWith(c)) return { move: c, why: `Play column ${COLS[c]} to block: your opponent would make four there on their next move.` };
  const res = search(b, 12, 1500);
  let why = `Column ${COLS[res.move]} looks best after looking ${res.depth} moves ahead.`;
  if (res.score > WIN - 100) why += " It leads to a forced win.";
  else if (res.score < -(WIN - 100)) why += " Every move loses against perfect play, so this one holds out longest.";
  else { const bit = (b.mask + (1n << BigInt(res.move * H1))) & colMask(res.move); const before = popcount(winningSpots(b.cur) & ~b.mask), after = popcount(winningSpots(b.cur | bit) & ~(b.mask | bit)); if (after > before) why += ` It adds ${after - before === 1 ? "a new square" : `${after - before} new squares`} where you could finish four later.`; if (res.move === 3) why += " The middle column takes part in the most lines of four."; }
  return { move: res.move, why };
}
