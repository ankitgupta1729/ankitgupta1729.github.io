// Go rules and a Monte Carlo tree search player, written for this site. Runs in a web worker in the visitor's browser.
// Rules: captures, no suicide, simple ko, area scoring (stones plus surrounded points) with komi.
// Player: UCT search with RAVE (all-moves-as-first) statistics and light random playouts that never fill their own eyes.

export const EMPTY = 0, BLACK = 1, WHITE = 2, EDGE = 3;
export const other = (c: number) => 3 - c;

export class Go {
  n: number; w: number; b: Int8Array; ko = -1; caps = [0, 0, 0]; turn = BLACK; passes = 0;
  constructor(n: number) { this.n = n; this.w = n + 2; this.b = new Int8Array(this.w * this.w).fill(EDGE); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) this.b[this.p(x, y)] = EMPTY; }
  p(x: number, y: number) { return (y + 1) * this.w + x + 1; }
  xy(p: number): [number, number] { return [(p % this.w) - 1, Math.floor(p / this.w) - 1]; }
  copy(): Go { const g = Object.create(Go.prototype) as Go; g.n = this.n; g.w = this.w; g.b = this.b.slice(); g.ko = this.ko; g.caps = this.caps.slice(); g.turn = this.turn; g.passes = this.passes; return g; }
  nb(p: number) { const w = this.w; return [p - 1, p + 1, p - w, p + w]; }
  /** The stones of a chain and whether it has at least `need` liberties (stops counting early). */
  libs(p: number, need = 99): { stones: number[]; libs: number } {
    const c = this.b[p], seen = new Set<number>([p]), lib = new Set<number>(), st = [p], stones: number[] = [];
    while (st.length) { const q = st.pop()!; stones.push(q); for (const r of this.nb(q)) { const v = this.b[r]; if (v === EMPTY) { lib.add(r); } else if (v === c && !seen.has(r)) { seen.add(r); st.push(r); } } if (lib.size >= need) return { stones, libs: lib.size }; }
    return { stones, libs: lib.size };
  }
  /** The only liberty of the chain at p, or -1 if it has none or more than one. */
  lib1(p: number): number {
    const c = this.b[p], seen = new Set<number>([p]), st = [p]; let lib = -1;
    while (st.length) { const q = st.pop()!; for (const r of this.nb(q)) { const v = this.b[r]; if (v === EMPTY) { if (lib >= 0 && lib !== r) return -1; lib = r; } else if (v === c && !seen.has(r)) { seen.add(r); st.push(r); } } }
    return lib;
  }
  /** A quick look at a move for colour c: stones it captures, whether it rescues a friendly chain in atari, and whether it puts itself in atari. */
  judge(p: number, c: number): { takes: number; saves: number; selfAtari: boolean; atari: number } {
    let takes = 0, saves = 0, atari = 0;
    for (const r of this.nb(p)) { const v = this.b[r]; if (v === other(c) && this.lib1(r) === p) takes += this.libs(r).stones.length; else if (v === c && this.lib1(r) === p) saves += this.libs(r).stones.length; }
    this.b[p] = c; const me = this.libs(p, 2); let selfAtari = me.libs < 2 && takes === 0;
    for (const r of this.nb(p)) if (this.b[r] === other(c)) { const ch = this.libs(r, 2); if (ch.libs === 1) atari += ch.stones.length; }
    this.b[p] = EMPTY; if (saves && me.libs < 2) selfAtari = true; return { takes, saves: me.libs >= 2 ? saves : 0, selfAtari, atari };
  }
  legal(p: number, c = this.turn): boolean {
    if (p < 0) return true; if (this.b[p] !== EMPTY || p === this.ko) return false;
    for (const r of this.nb(p)) { const v = this.b[r]; if (v === EMPTY) return true; }
    // Every neighbour is a stone or the edge: legal only if it captures, or joins a friendly chain with another liberty.
    this.b[p] = c; let ok = false;
    for (const r of this.nb(p)) { const v = this.b[r]; if (v === other(c) && this.libs(r, 1).libs === 0) { ok = true; break; } if (v === c && this.libs(r, 1).libs > 0) { ok = true; break; } }
    this.b[p] = EMPTY; return ok;
  }
  /** Plays at p (or passes with p = -1). Returns the number of stones captured, or -1 if illegal. */
  play(p: number, c = this.turn): number {
    if (p < 0) { this.passes++; this.ko = -1; this.turn = other(c); return 0; }
    if (!this.legal(p, c)) return -1;
    this.b[p] = c; let got = 0, last = -1;
    for (const r of this.nb(p)) if (this.b[r] === other(c)) { const ch = this.libs(r, 1); if (ch.libs === 0) { for (const s of ch.stones) this.b[s] = EMPTY; got += ch.stones.length; last = ch.stones[0]; } }
    // Simple ko: a single stone that took a single stone and now has one liberty.
    const me = this.libs(p, 2); this.ko = got === 1 && me.stones.length === 1 && me.libs === 1 ? last : -1;
    this.caps[c] += got; this.passes = 0; this.turn = other(c); return got;
  }
  /** True if p is a point that colour c should never fill: all neighbours are c (or edge), and not too many diagonals are the opponent's. */
  eye(p: number, c: number): boolean {
    for (const r of this.nb(p)) { const v = this.b[r]; if (v !== c && v !== EDGE) return false; }
    const w = this.w; let bad = 0, edge = 0; for (const d of [p - w - 1, p - w + 1, p + w - 1, p + w + 1]) { const v = this.b[d]; if (v === EDGE) edge = 1; else if (v === other(c)) bad++; }
    return bad + edge < 2;
  }
  points(): number[] { const out: number[] = []; for (let i = 0; i < this.b.length; i++) if (this.b[i] === EMPTY) out.push(i); return out; }
  /** Area score from Black's side, with dead stones (a set of points) removed first. */
  score(komi: number, dead: Set<number> = new Set()): { black: number; white: number; owner: Int8Array } {
    const b = this.b.slice(); for (const d of dead) b[d] = EMPTY;
    const owner = new Int8Array(b.length), seen = new Uint8Array(b.length); let bl = 0, wh = 0;
    for (let i = 0; i < b.length; i++) {
      if (b[i] === BLACK) { bl++; owner[i] = BLACK; } else if (b[i] === WHITE) { wh++; owner[i] = WHITE; }
      else if (b[i] === EMPTY && !seen[i]) {
        const st = [i], area: number[] = []; let touch = 0; seen[i] = 1;
        while (st.length) { const q = st.pop()!; area.push(q); for (const r of this.nb(q)) { const v = b[r]; if (v === EMPTY && !seen[r]) { seen[r] = 1; st.push(r); } else if (v === BLACK || v === WHITE) touch |= v; } }
        if (touch === BLACK) { bl += area.length; for (const a of area) owner[a] = BLACK; } else if (touch === WHITE) { wh += area.length; for (const a of area) owner[a] = WHITE; }
      }
    }
    return { black: bl, white: wh + komi, owner };
  }
}

/** Plays random moves to the end, never filling own eyes. Returns the final board, and which colour first played each point. */
function playout(g: Go, first: Int8Array, rnd: () => number): Go {
  let passes = 0, moves = 0, last = -1; const max = g.n * g.n * 3;
  while (passes < 2 && moves < max) {
    const c = g.turn; let played = false;
    if (last >= 0 && rnd() < 0.85) {
      for (const r of g.nb(last)) { const v = g.b[r]; if (v !== BLACK && v !== WHITE) continue; const l = g.lib1(r); if (l < 0 || !g.legal(l, c)) continue; if (v === c && g.judge(l, c).selfAtari) continue; g.play(l, c); if (!first[l]) first[l] = c; last = l; played = true; break; }
    }
    if (played) { passes = 0; moves++; continue; }
    const pts = g.points();
    for (let k = pts.length; k > 0; k--) {
      const i = Math.floor(rnd() * k), p = pts[i]; pts[i] = pts[k - 1];
      if (g.eye(p, c) || !g.legal(p, c)) continue;
      g.play(p, c); if (!first[p]) first[p] = c; last = p; played = true; break;
    }
    if (!played) { g.play(-1, c); passes++; last = -1; } else passes = 0; moves++;
  }
  return g;
}

interface Node { move: number; parent: Node | null; kids: Node[] | null; n: number; w: number; rn: number; rw: number; who: number }
export interface GoResult { move: number; win: number; visits: number; playouts: number; top: { move: number; win: number; visits: number }[]; owner: number[] }

/** Searches for the side to move. win is that side's estimated chance of winning, 0 to 1. owner: for each point, -1 (White) to 1 (Black). */
export function think(g0: Go, komi: number, opts: { playouts: number; ms: number }): GoResult {
  let s = (Date.now() ^ 0x5bd1e995) >>> 0; const rnd = () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; };
  const me = g0.turn, root: Node = { move: -2, parent: null, kids: null, n: 0, w: 0, rn: 0, rw: 0, who: other(me) }, stop = Date.now() + opts.ms;
  const own = new Float64Array(g0.b.length); let count = 0;
  const expand = (node: Node, g: Go) => {
    node.kids = []; const c = g.turn;
    const edge = (p: number) => { const [x, y] = g.xy(p); return Math.min(x, y, g.n - 1 - x, g.n - 1 - y); }, early = g.points().length > g.n * g.n * 0.7;
    for (const p of g.points()) if (!g.eye(p, c) && g.legal(p, c)) {
      // Prior knowledge counts as a few imagined playouts: captures and rescues look good, self-atari and the first line early look bad.
      const j = g.judge(p, c); let pn = 0, pw = 0;
      if (j.takes) { pn += 40 + 10 * j.takes; pw += 38 + 10 * j.takes; } if (j.saves) { pn += 30; pw += 26; } if (j.atari) { pn += 6; pw += 4; } if (j.selfAtari) { pn += 20; pw += 1; }
      if (early && edge(p) === 0) { pn += 10; pw += 2; } else if (early && edge(p) === 2 && g.n >= 9) { pn += 6; pw += 4; }
      node.kids.push({ move: p, parent: node, kids: null, n: pn, w: pw, rn: 0, rw: 0, who: c });
    }
    // Passing is allowed, but only chosen when nothing else is worth playing.
    node.kids.push({ move: -1, parent: node, kids: null, n: 0, w: 0, rn: 0, rw: 0, who: c });
  };
  const K = 300; // how long RAVE statistics carry weight
  while (count < opts.playouts && (count < 50 || Date.now() < stop)) {
    const g = g0.copy(); let node = root; const path: Node[] = [root], first = new Int8Array(g.b.length);
    while (node.kids && node.kids.length) {
      let best: Node | null = null, bv = -Infinity; const ln = Math.log(node.n + 1);
      for (const k of node.kids) {
        const q = k.n ? k.w / k.n : 0.5, r = k.rn ? k.rw / k.rn : 0.5, beta = k.rn / (k.rn + k.n + 4 * k.rn * k.n / K + 1e-9);
        const v = (1 - beta) * q + beta * r + 0.3 * Math.sqrt(ln / (k.n + 1)) + (k.move === -1 ? -0.4 : 0);
        if (v > bv) { bv = v; best = k; }
      }
      if (!best) break; node = best; if (g.play(node.move, node.who) < 0) break; if (node.move >= 0) first[node.move] ||= node.who; path.push(node);
      if (g.passes >= 2) break;
    }
    if (!node.kids && node.n >= 1 && g.passes < 2) { expand(node, g); }
    if (g.passes < 2) playout(g, first, rnd);
    const sc = g.score(komi), winner = sc.black > sc.white ? BLACK : WHITE;
    for (let i = 0; i < sc.owner.length; i++) if (sc.owner[i] === BLACK) own[i]++; else if (sc.owner[i] === WHITE) own[i]--;
    for (const nd of path) {
      nd.n++; if (nd.who === winner) nd.w++;
      if (nd.kids) for (const k of nd.kids) if (k.move >= 0 && first[k.move] === k.who) { k.rn++; if (k.who === winner) k.rw++; }
    }
    count++;
  }
  const kids = (root.kids ?? []).filter((k) => k.n > 0).sort((a, b) => b.n - a.n);
  const top = kids.slice(0, 5).map((k) => ({ move: k.move, win: k.w / k.n, visits: k.n }));
  let pick = kids[0] ?? { move: -1, n: 1, w: 0 };
  // Resign-free play: if every move loses badly and the board is settled, passing is honest.
  const owner = Array.from(own, (v) => (count ? v / count : 0));
  return { move: pick.move, win: pick.n ? pick.w / pick.n : 0, visits: pick.n, playouts: count, top, owner };
}

/** Guesses which stones are dead at the end: those whose points mostly end up owned by the other side in random playouts. */
export function deadStones(g: Go, komi: number, playouts = 600): number[] {
  const own = new Float64Array(g.b.length); let s = 12345; const rnd = () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; };
  for (let i = 0; i < playouts; i++) { const h = g.copy(); h.passes = 0; playout(h, new Int8Array(h.b.length), rnd); const o = h.score(komi).owner; for (let p = 0; p < o.length; p++) own[p] += o[p] === BLACK ? 1 : o[p] === WHITE ? -1 : 0; }
  const dead: number[] = [];
  for (let p = 0; p < g.b.length; p++) { const v = g.b[p], r = own[p] / playouts; if ((v === BLACK && r < -0.6) || (v === WHITE && r > 0.6)) dead.push(p); }
  return dead;
}

export const GO_LEVELS = [
  { name: "Beginner", playouts: 300, ms: 400 },
  { name: "Casual", playouts: 1500, ms: 900 },
  { name: "Club", playouts: 5000, ms: 2000 },
  { name: "Strong", playouts: 15000, ms: 4000 },
  { name: "Expert", playouts: 40000, ms: 8000 },
];
