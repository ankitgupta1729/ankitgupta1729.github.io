// A small, fast chess engine written for this site. It runs in a web worker in the visitor's browser.
// Board: 0x88. Search: alpha-beta with iterative deepening, a transposition table, quiescence, killer moves and check extensions.
// Evaluation: material and piece-square tables, with a king that walks to the centre in the endgame.
// scripts/test-chess.mjs checks the move generator against known perft counts and against chess.js (BSD-2-Clause).

const P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6;
const VAL = [0, 100, 320, 330, 500, 900, 0];
const PST = [
  [],
  [0, 0, 0, 0, 0, 0, 0, 0, 50, 50, 50, 50, 50, 50, 50, 50, 10, 10, 20, 30, 30, 20, 10, 10, 5, 5, 10, 25, 25, 10, 5, 5, 0, 0, 0, 20, 20, 0, 0, 0, 5, -5, -10, 0, 0, -10, -5, 5, 5, 10, 10, -20, -20, 10, 10, 5, 0, 0, 0, 0, 0, 0, 0, 0],
  [-50, -40, -30, -30, -30, -30, -40, -50, -40, -20, 0, 0, 0, 0, -20, -40, -30, 0, 10, 15, 15, 10, 0, -30, -30, 5, 15, 20, 20, 15, 5, -30, -30, 0, 15, 20, 20, 15, 0, -30, -30, 5, 10, 15, 15, 10, 5, -30, -40, -20, 0, 5, 5, 0, -20, -40, -50, -40, -30, -30, -30, -30, -40, -50],
  [-20, -10, -10, -10, -10, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 10, 10, 5, 0, -10, -10, 5, 5, 10, 10, 5, 5, -10, -10, 0, 10, 10, 10, 10, 0, -10, -10, 10, 10, 10, 10, 10, 10, -10, -10, 5, 0, 0, 0, 0, 5, -10, -20, -10, -10, -10, -10, -10, -10, -20],
  [0, 0, 0, 0, 0, 0, 0, 0, 5, 10, 10, 10, 10, 10, 10, 5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, 0, 0, 0, 5, 5, 0, 0, 0],
  [-20, -10, -10, -5, -5, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 5, 5, 5, 0, -10, -5, 0, 5, 5, 5, 5, 0, -5, 0, 0, 5, 5, 5, 5, 0, -5, -10, 5, 5, 5, 5, 5, 0, -10, -10, 0, 5, 0, 0, 0, 0, -10, -20, -10, -10, -5, -5, -10, -10, -20],
  [-30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -20, -30, -30, -40, -40, -30, -30, -20, -10, -20, -20, -20, -20, -20, -20, -10, 20, 20, 0, 0, 0, 0, 20, 20, 20, 30, 10, 0, 0, 10, 30, 20],
];
const KEND = [-50, -40, -30, -20, -20, -30, -40, -50, -30, -20, -10, 0, 0, -10, -20, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -30, 0, 0, 0, 0, -30, -30, -50, -30, -30, -30, -30, -30, -30, -50];
const KN = [33, 31, 18, 14, -33, -31, -18, -14], KG = [1, -1, 16, -16, 15, 17, -15, -17], DIAG = [15, 17, -15, -17], ORTH = [1, -1, 16, -16];
export const MATE = 100000;
// 0x88 square to table index (a8 = 0 ... h1 = 63) for White; Black mirrors the rank.
const tw = (s: number) => (7 - (s >> 4)) * 8 + (s & 7), tb = (s: number) => (s >> 4) * 8 + (s & 7);
const name = (s: number) => "abcdefgh"[s & 7] + ((s >> 4) + 1), sq = (n: string) => n.charCodeAt(0) - 97 + 16 * (+n[1] - 1);

// Zobrist keys, two 32-bit halves.
let seed = 0x9e3779b9; const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return seed >>> 0; };
const ZA = Array.from({ length: 13 * 128 }, rnd), ZB = Array.from({ length: 13 * 128 }, rnd), ZSA = rnd(), ZSB = rnd();
const ZCA = Array.from({ length: 16 }, rnd), ZCB = Array.from({ length: 16 }, rnd), ZEA = Array.from({ length: 128 }, rnd), ZEB = Array.from({ length: 128 }, rnd);
const zi = (p: number, s: number) => (p + 6) * 128 + s;

// A move: from | to << 7 | promotion piece << 14 | flags << 17. Flags: 1 double push, 2 en passant, 4 castle.
const mv = (f: number, t: number, pr = 0, fl = 0) => f | (t << 7) | (pr << 14) | (fl << 17);
export const FROM = (m: number) => m & 127, TO = (m: number) => (m >> 7) & 127, PROMO = (m: number) => (m >> 14) & 7, FLAGS = (m: number) => m >> 17;
export const lan = (m: number) => name(FROM(m)) + name(TO(m)) + (PROMO(m) ? " pnbrqk"[PROMO(m)] : "");

interface Undo { m: number; cap: number; castle: number; ep: number; half: number; ha: number; hb: number }
export class Board {
  b = new Int8Array(128); side = 1; castle = 0; ep = -1; half = 0; kw = 0; kb = 0; ha = 0; hb = 0;
  hist: number[] = []; stack: Undo[] = [];
  constructor(fen: string) {
    const [pos, s, c = "-", e = "-", h = "0"] = fen.trim().split(/\s+/); let r = 7, f = 0;
    for (const ch of pos) {
      if (ch === "/") { r--; f = 0; } else if (/\d/.test(ch)) f += +ch;
      else { const t = " pnbrqk".indexOf(ch.toLowerCase()), p = ch === ch.toUpperCase() ? t : -t, x = r * 16 + f; this.b[x] = p; if (p === K) this.kw = x; if (p === -K) this.kb = x; f++; }
    }
    this.side = s === "b" ? -1 : 1; this.castle = (c.includes("K") ? 1 : 0) | (c.includes("Q") ? 2 : 0) | (c.includes("k") ? 4 : 0) | (c.includes("q") ? 8 : 0);
    this.ep = e !== "-" ? sq(e) : -1; this.half = +h || 0; this.rehash();
  }
  rehash() {
    let a = 0, b = 0; for (let s = 0; s < 128; s++) if (!(s & 0x88) && this.b[s]) { a ^= ZA[zi(this.b[s], s)]; b ^= ZB[zi(this.b[s], s)]; }
    if (this.side < 0) { a ^= ZSA; b ^= ZSB; } a ^= ZCA[this.castle]; b ^= ZCB[this.castle]; if (this.ep >= 0) { a ^= ZEA[this.ep]; b ^= ZEB[this.ep]; }
    this.ha = a; this.hb = b;
  }
  key() { return (this.ha >>> 0) * 2097152 + (this.hb >>> 11); }
  attacked(s: number, by: number): boolean {
    const b = this.b, pd = by > 0 ? -16 : 16;
    let x = s + pd - 1; if (!(x & 0x88) && b[x] === by * P) return true;
    x = s + pd + 1; if (!(x & 0x88) && b[x] === by * P) return true;
    for (const d of KN) { x = s + d; if (!(x & 0x88) && b[x] === by * N) return true; }
    for (const d of KG) { x = s + d; if (!(x & 0x88) && b[x] === by * K) return true; }
    for (const d of DIAG) for (x = s + d; !(x & 0x88); x += d) { const p = b[x]; if (p) { if (p === by * B || p === by * Q) return true; break; } }
    for (const d of ORTH) for (x = s + d; !(x & 0x88); x += d) { const p = b[x]; if (p) { if (p === by * R || p === by * Q) return true; break; } }
    return false;
  }
  inCheck(side = this.side) { return this.attacked(side > 0 ? this.kw : this.kb, -side); }
  /** Pseudo-legal moves; with caps, only captures and promotions. */
  gen(caps = false): number[] {
    const b = this.b, us = this.side, out: number[] = [];
    for (let s = 0; s < 128; s++) {
      if (s & 0x88) { s += 7; continue; } const p = b[s]; if (!p || (p > 0 ? 1 : -1) !== us) continue; const t = p > 0 ? p : -p;
      if (t === P) {
        const fw = us > 0 ? 16 : -16, start = us > 0 ? 1 : 6, last = us > 0 ? 7 : 0, x = s + fw;
        const add = (to: number) => { if (to >> 4 === last) { out.push(mv(s, to, Q), mv(s, to, R), mv(s, to, B), mv(s, to, N)); } else out.push(mv(s, to)); };
        if (!(x & 0x88) && !b[x]) { if (!caps || x >> 4 === last) add(x); if (!caps && s >> 4 === start && !b[x + fw]) out.push(mv(s, x + fw, 0, 1)); }
        for (const d of [fw - 1, fw + 1]) { const y = s + d; if (y & 0x88) continue; if (b[y] && (b[y] > 0 ? 1 : -1) === -us) add(y); else if (y === this.ep) out.push(mv(s, y, 0, 2)); }
      } else if (t === N || t === K) {
        for (const d of t === N ? KN : KG) { const y = s + d; if (y & 0x88) continue; const q = b[y]; if (q ? (q > 0 ? 1 : -1) === -us : !caps) out.push(mv(s, y)); }
        if (t === K && !caps) {
          const r = us > 0 ? 0 : 0x70, ks = us > 0 ? 1 : 4, qs = us > 0 ? 2 : 8;
          if (s === r + 4 && this.castle & ks && !b[r + 5] && !b[r + 6] && b[r + 7] === us * R && !this.attacked(r + 4, -us) && !this.attacked(r + 5, -us) && !this.attacked(r + 6, -us)) out.push(mv(s, r + 6, 0, 4));
          if (s === r + 4 && this.castle & qs && !b[r + 3] && !b[r + 2] && !b[r + 1] && b[r] === us * R && !this.attacked(r + 4, -us) && !this.attacked(r + 3, -us) && !this.attacked(r + 2, -us)) out.push(mv(s, r + 2, 0, 4));
        }
      } else {
        for (const d of t === B ? DIAG : t === R ? ORTH : KG) for (let y = s + d; !(y & 0x88); y += d) { const q = b[y]; if (q) { if ((q > 0 ? 1 : -1) === -us) out.push(mv(s, y)); break; } if (!caps) out.push(mv(s, y)); }
      }
    }
    return out;
  }
  private zx(p: number, s: number) { this.ha ^= ZA[zi(p, s)]; this.hb ^= ZB[zi(p, s)]; }
  /** Plays a pseudo-legal move. Returns false, and takes it back, if it would leave the mover's king in check. */
  make(m: number): boolean {
    const b = this.b, f = FROM(m), t = TO(m), fl = FLAGS(m), pr = PROMO(m), p = b[f], us = this.side, back = us > 0 ? 16 : -16;
    const cap = fl & 2 ? b[t - back] : b[t];
    this.stack.push({ m, cap, castle: this.castle, ep: this.ep, half: this.half, ha: this.ha, hb: this.hb }); this.hist.push(this.key());
    this.ha ^= ZCA[this.castle]; this.hb ^= ZCB[this.castle]; if (this.ep >= 0) { this.ha ^= ZEA[this.ep]; this.hb ^= ZEB[this.ep]; }
    this.zx(p, f); b[f] = 0;
    if (fl & 2) { this.zx(cap, t - back); b[t - back] = 0; } else if (cap) this.zx(cap, t);
    const np = pr ? us * pr : p; b[t] = np; this.zx(np, t);
    if (fl & 4) { const r = t & 0x70, rf = (t & 7) === 6 ? r + 7 : r, rt = (t & 7) === 6 ? r + 5 : r + 3; this.zx(b[rf], rf); b[rt] = b[rf]; b[rf] = 0; this.zx(b[rt], rt); }
    if (p === K) this.kw = t; else if (p === -K) this.kb = t;
    if (this.castle) for (const s of [f, t]) { if (s === 0x04) this.castle &= ~3; else if (s === 0x74) this.castle &= ~12; else if (s === 0x00) this.castle &= ~2; else if (s === 0x07) this.castle &= ~1; else if (s === 0x70) this.castle &= ~8; else if (s === 0x77) this.castle &= ~4; }
    this.ep = fl & 1 ? (f + t) >> 1 : -1; this.half = p === P || p === -P || cap ? 0 : this.half + 1;
    this.ha ^= ZCA[this.castle]; this.hb ^= ZCB[this.castle]; if (this.ep >= 0) { this.ha ^= ZEA[this.ep]; this.hb ^= ZEB[this.ep]; }
    this.side = -us; this.ha ^= ZSA; this.hb ^= ZSB;
    if (this.inCheck(us)) { this.unmake(); return false; }
    return true;
  }
  unmake() {
    const u = this.stack.pop()!, b = this.b, m = u.m, f = FROM(m), t = TO(m), fl = FLAGS(m); this.hist.pop();
    this.side = -this.side; const us = this.side, p = PROMO(m) ? us * P : b[t];
    b[f] = p; b[t] = 0;
    if (fl & 2) b[t - (us > 0 ? 16 : -16)] = u.cap; else b[t] = u.cap;
    if (fl & 4) { const r = t & 0x70, rf = (t & 7) === 6 ? r + 7 : r, rt = (t & 7) === 6 ? r + 5 : r + 3; b[rf] = b[rt]; b[rt] = 0; }
    if (p === K) this.kw = f; else if (p === -K) this.kb = f;
    this.castle = u.castle; this.ep = u.ep; this.half = u.half; this.ha = u.ha; this.hb = u.hb;
  }
  legal(): number[] { return this.gen().filter((m) => { if (this.make(m)) { this.unmake(); return true; } return false; }); }
  /** True if this position came up before since the last capture or pawn move. */
  repeated(): boolean { const k = this.key(), h = this.hist; for (let i = h.length - 2, n = 2; i >= 0 && n <= this.half; i -= 2, n += 2) if (h[i] === k) return true; return false; }
  /** Score for the side to move, in centipawns. */
  eval(): number {
    const b = this.b; let s = 0, heavy = 0, bw = 0, bb = 0;
    for (let x = 0; x < 128; x++) { if (x & 0x88) { x += 7; continue; } const p = b[x]; if (!p) continue; const t = p > 0 ? p : -p; if (t > P && t < K) heavy += VAL[t]; if (p === B) bw++; else if (p === -B) bb++; }
    const end = heavy <= 1700;
    for (let x = 0; x < 128; x++) {
      if (x & 0x88) { x += 7; continue; } const p = b[x]; if (!p) continue; const w = p > 0, t = w ? p : -p, i = w ? tw(x) : tb(x);
      const v = VAL[t] + (t === K && end ? KEND[i] : PST[t][i]); s += w ? v : -v;
    }
    if (bw >= 2) s += 30; if (bb >= 2) s -= 30;
    return s * this.side;
  }
}

export interface Result { move: string; score: number; depth: number; nodes: number; pv: string[]; ranked: { move: string; score: number }[] }

/** Finds a move for the side to move. history holds the earlier positions' fens, for repetitions. Score is for the side to move. */
export function search(fen: string, history: string[], opts: { depth: number; ms: number; noise?: number }): Result | null {
  const g = new Board(fen); for (const f of history) g.hist.push(new Board(f).key());
  const stop = Date.now() + opts.ms, tt = new Map<number, { d: number; s: number; m: number; f: 0 | 1 | 2 }>(), killers: number[][] = Array.from({ length: 128 }, () => [0, 0]);
  let nodes = 0, out = false;
  const score = (m: number, best: number, ply: number) => {
    if (m === best) return 1e7; const c = g.b[TO(m)], pr = PROMO(m);
    if (c) return 1e6 + 10 * VAL[c > 0 ? c : -c] - VAL[Math.abs(g.b[FROM(m)])]; if (FLAGS(m) & 2) return 1e6 + 900; if (pr) return 9e5 + VAL[pr];
    const kl = killers[ply]; if (kl[0] === m) return 8e5; if (kl[1] === m) return 7e5; return 0;
  };
  const sorted = (ms: number[], best: number, ply: number) => ms.map((m) => [m, score(m, best, ply)]).sort((x, y) => y[1] - x[1]).map((x) => x[0]);
  const qs = (a: number, b: number, ply: number): number => {
    nodes++; const stand = g.eval(); if (stand >= b) return stand; if (stand > a) a = stand; if (ply > 10) return a;
    for (const m of sorted(g.gen(true), 0, 127)) { if (!g.make(m)) continue; const v = -qs(-b, -a, ply + 1); g.unmake(); if (v >= b) return v; if (v > a) a = v; }
    return a;
  };
  const neg = (d: number, a: number, b: number, ply: number): number => {
    if ((++nodes & 2047) === 0 && Date.now() > stop) out = true; if (out) return 0;
    if (g.half >= 100 || g.repeated()) return 0;
    const chk = g.inCheck(); if (chk && ply < 40) d++;
    if (d <= 0) return qs(a, b, 0);
    const k = g.key(), e = tt.get(k), a0 = a;
    if (e && e.d >= d) { if (e.f === 0) return e.s; if (e.f === 1 && e.s >= b) return e.s; if (e.f === 2 && e.s <= a) return e.s; }
    let best = -Infinity, bm = 0, any = false;
    for (const m of sorted(g.gen(), e?.m ?? 0, Math.min(ply, 127))) {
      if (!g.make(m)) continue; any = true; const v = -neg(d - 1, -b, -a, ply + 1); g.unmake(); if (out) return 0;
      if (v > best) { best = v; bm = m; } if (v > a) a = v;
      if (a >= b) { if (!g.b[TO(m)] && ply < 128) { const kl = killers[ply]; if (kl[0] !== m) { kl[1] = kl[0]; kl[0] = m; } } break; }
    }
    if (!any) return chk ? -MATE + ply : 0;
    // Mate scores depend on the ply, so they are not stored.
    if (Math.abs(best) < MATE - 1000) tt.set(k, { d, s: best, m: bm, f: best <= a0 ? 2 : best >= b ? 1 : 0 });
    return best;
  };
  const root = g.legal(); if (!root.length) return null;
  const margin = (opts.noise ?? 0) * 2 + 1; let done: Result | null = null, scored: { m: number; s: number }[] = [], bestM = 0;
  for (let d = 1; d <= opts.depth; d++) {
    const now: { m: number; s: number }[] = []; let a = -Infinity;
    for (const m of sorted(root, bestM, 0)) { g.make(m); const v = -neg(d - 1, -Infinity, -(a - margin), 1); g.unmake(); if (out) break; now.push({ m, s: v }); if (v > a) a = v; }
    if (out && done) break;
    if (now.length) { scored = now.sort((x, y) => y.s - x.s); bestM = scored[0].m; done = { move: lan(bestM), score: scored[0].s, depth: d, nodes, pv: [], ranked: [] }; }
    if (out || scored[0].s > MATE - 200) break;
  }
  if (!done) return null;
  let pick = scored[0];
  if (opts.noise && scored.length > 1 && Math.abs(scored[0].s) < MATE - 200) pick = scored.map((x) => ({ x, s: x.s + (Math.random() - 0.5) * 2 * opts.noise! })).sort((p, q) => q.s - p.s)[0].x;
  done.move = lan(pick.m); done.score = pick.s; done.nodes = nodes;
  done.ranked = scored.slice(0, 5).map((x) => ({ move: lan(x.m), score: x.s }));
  // The expected line, read back from the table.
  const line = [pick.m]; g.make(pick.m);
  for (let i = 0; i < 5; i++) { const e = tt.get(g.key()); if (!e?.m || !g.legal().includes(e.m)) break; line.push(e.m); g.make(e.m); }
  done.pv = line.map(lan);
  return done;
}

/** Counts leaf positions to a depth, to test the move generator. */
export function perft(fen: string, depth: number): number {
  const g = new Board(fen); const go = (d: number): number => { if (!d) return 1; let n = 0; for (const m of g.gen()) { if (!g.make(m)) continue; n += go(d - 1); g.unmake(); } return n; }; return go(depth);
}

/** Levels: how deep the engine looks, how long it may think, and how much it errs on purpose. */
export const LEVELS = [
  { name: "Beginner", depth: 1, ms: 300, noise: 250 },
  { name: "Casual", depth: 2, ms: 500, noise: 100 },
  { name: "Club", depth: 3, ms: 1000, noise: 35 },
  { name: "Strong", depth: 5, ms: 1500, noise: 8 },
  { name: "Expert", depth: 7, ms: 3000, noise: 0 },
  { name: "Master", depth: 12, ms: 6000, noise: 0 },
];
