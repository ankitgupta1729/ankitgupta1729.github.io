// The Go page: an SVG board, three ways to play, hints with reasons, a territory view, undo, scoring with dead stones, and a saved game.
import { Go, GO_LEVELS, BLACK, WHITE, other, type GoResult } from "./engine";

type Mode = "ai" | "friends" | "watch";
interface Settings { mode: Mode; you: "b" | "w" | "r"; level: number; bl: number; wl: number; size: number; speed: number }
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const KEY = "polymath:go:v1", KOMI = 7.5, LETTERS = "ABCDEFGHJKLMNOPQRST", NS = "http://www.w3.org/2000/svg";
const colour = (c: number) => (c === BLACK ? "Black" : "White");

const worker = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
let reqId = 0; const waiting = new Map<number, (r: any) => void>();
worker.onmessage = (e) => { const f = waiting.get(e.data.id); waiting.delete(e.data.id); f?.(e.data.result); };
const ask = <T>(kind: "think" | "dead", g: Go, opts?: { playouts: number; ms: number }) => new Promise<T | null>((res) => { const id = ++reqId; waiting.set(id, res); worker.postMessage({ id, kind, n: g.n, b: Array.from(g.b), turn: g.turn, ko: g.ko, komi: KOMI, opts }); });

let S: Settings = { mode: "ai", you: "b", level: 2, bl: 2, wl: 2, size: 9, speed: 1 };
let g = new Go(9), past: Go[] = [], moves: number[] = [], you = BLACK, busy = false, ticket = 0, ended = "", resigned = 0, scoring = false, dead = new Set<number>(), paused = false, showOwn: number[] | null = null, cursor = -1, hintAt = -1;

const name = (p: number) => { if (p < 0) return "pass"; const [x, y] = g.xy(p); return LETTERS[x] + (y + 1); };
const say = (t: string) => { $("status").textContent = t; };
const humanTurn = () => !ended && !scoring && (S.mode === "friends" || (S.mode === "ai" && g.turn === you));

function save() { try { localStorage.setItem(KEY, JSON.stringify({ S, you, moves, resigned, ended: ended && !resigned ? ended : "" })); } catch {} }

// Drawing
const svg = $("goboard") as unknown as SVGSVGElement;
function el(tag: string, attrs: Record<string, string | number>, parent: Element = svg) { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v)); parent.append(e); return e; }
function draw() {
  const n = g.n, cell = 40, pad = 34, size = pad * 2 + cell * (n - 1), at = (i: number) => pad + i * cell;
  svg.setAttribute("viewBox", `0 0 ${size} ${size}`); svg.innerHTML = "";
  const defs = el("defs", {});
  for (const [id, a, b] of [["gb", "#5b5b66", "#08080c"], ["gw", "#ffffff", "#c9cbd6"]]) { const r = el("radialGradient", { id, cx: "35%", cy: "30%", r: "70%" }, defs); el("stop", { offset: "0%", "stop-color": a }, r); el("stop", { offset: "100%", "stop-color": b }, r); }
  el("rect", { x: 0, y: 0, width: size, height: size, rx: 10, class: "go-wood" });
  for (let i = 0; i < n; i++) { el("line", { x1: at(0), y1: at(i), x2: at(n - 1), y2: at(i), class: "go-line" }); el("line", { x1: at(i), y1: at(0), x2: at(i), y2: at(n - 1), class: "go-line" }); }
  for (let i = 0; i < n; i++) { el("text", { x: at(i), y: 18, class: "go-coord" }).textContent = LETTERS[i]; el("text", { x: 14, y: at(n - 1 - i) + 4, class: "go-coord" }).textContent = String(i + 1); }
  const stars = n === 9 ? [2, 6, 4] : n === 13 ? [3, 9, 6] : [3, 9, 15];
  for (const x of stars) for (const y of stars) { if (n === 9 && (x === 4) !== (y === 4)) continue; el("circle", { cx: at(x), cy: at(n - 1 - y), r: 3.6, class: "go-star" }); }
  if (showOwn) for (let p = 0; p < g.b.length; p++) { const v = showOwn[p]; if (g.b[p] === 3 || Math.abs(v) < 0.15) continue; const [x, y] = g.xy(p); const s = 12 * Math.min(1, Math.abs(v)); el("rect", { x: at(x) - s / 2, y: at(n - 1 - y) - s / 2, width: s, height: s, class: v > 0 ? "go-own-b" : "go-own-w" }); }
  const last = moves.length ? moves[moves.length - 1] : -1;
  for (let p = 0; p < g.b.length; p++) {
    const v = g.b[p]; if (v !== BLACK && v !== WHITE) continue; const [x, y] = g.xy(p), cx = at(x), cy = at(n - 1 - y);
    el("circle", { cx: cx + 1.2, cy: cy + 1.8, r: 18.6, class: "go-shadow" });
    el("circle", { cx, cy, r: 18.6, fill: `url(#${v === BLACK ? "gb" : "gw"})`, class: v === WHITE ? "go-w" : "go-b", opacity: dead.has(p) ? 0.45 : 1 });
    if (dead.has(p)) { el("path", { d: `M${cx - 7} ${cy - 7}L${cx + 7} ${cy + 7}M${cx + 7} ${cy - 7}L${cx - 7} ${cy + 7}`, class: "go-dead" }); }
    else if (p === last) el("circle", { cx, cy, r: 6.5, class: v === BLACK ? "go-last-b" : "go-last-w" });
  }
  if (hintAt >= 0) { const [x, y] = g.xy(hintAt); el("circle", { cx: at(x), cy: at(n - 1 - y), r: 17, class: "go-hint" }); }
  if (cursor >= 0 && document.activeElement === svg && svg.matches(":focus-visible")) { const [x, y] = g.xy(cursor); el("rect", { x: at(x) - 20, y: at(n - 1 - y) - 20, width: 40, height: 40, rx: 6, class: "go-cursor" }); }
  svg.setAttribute("aria-label", `Go board, ${n} by ${n}. ${humanTurn() ? "Use the arrow keys to choose a point and Enter to play." : ""}`);
}

function pointFromEvent(e: MouseEvent): number {
  const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const m = svg.getScreenCTM(); if (!m) return -1; const q = pt.matrixTransform(m.inverse());
  const n = g.n, x = Math.round((q.x - 34) / 40), y = n - 1 - Math.round((q.y - 34) / 40); if (x < 0 || y < 0 || x >= n || y >= n) return -1; return g.p(x, y);
}

function status() {
  ($("hint") as HTMLButtonElement).disabled = !humanTurn() || busy; ($("pass") as HTMLButtonElement).disabled = !humanTurn() || busy;
  ($("undo") as HTMLButtonElement).disabled = !moves.length || S.mode === "watch"; ($("resign") as HTMLButtonElement).hidden = S.mode === "watch"; ($("resign") as HTMLButtonElement).disabled = !!ended || scoring;
  ($("pause") as HTMLButtonElement).hidden = S.mode !== "watch"; ($("hint") as HTMLButtonElement).hidden = ($("pass") as HTMLButtonElement).hidden = S.mode === "watch"; $("pause").textContent = paused ? "Resume" : "Pause";
  $("caps").textContent = `Captured: Black has taken ${g.caps[BLACK]}, White has taken ${g.caps[WHITE]}. White gets ${KOMI} points of komi for moving second.`;
  $("scoring").hidden = !scoring; $("over").hidden = !ended; $("over-text").textContent = ended;
  if (ended) say(ended);
  else if (scoring) say("Both players passed. Tap any group you agree is dead, then count the score.");
  else if (busy) say(`${colour(g.turn)} (computer) is thinking…`);
  else if (S.mode === "ai") say(g.turn === you ? `Your move, as ${colour(you)}.` : `${colour(g.turn)} to move.`);
  else say(`${colour(g.turn)} to move.`);
  const ol = $("gmoves"); ol.innerHTML = ""; moves.forEach((m, i) => { const li = document.createElement("li"); li.textContent = `${i + 1}. ${i % 2 === 0 ? "Black" : "White"} ${name2(m, i)}`; ol.append(li); });
  ol.parentElement!.scrollTop = ol.parentElement!.scrollHeight;
  draw(); save();
}
function name2(m: number, i: number) { const h = past[i]; if (m < 0) return "pass"; const [x, y] = h ? h.xy(m) : g.xy(m); return LETTERS[x] + (y + 1); }

function play(p: number): boolean {
  const before = g.copy(); const got = g.play(p); if (got < 0) return false;
  past.push(before); moves.push(p); hintAt = -1; showOwn = null; $("hint-box").hidden = true; $("terr").textContent = "Show territory";
  if (g.passes >= 2) { startScoring(); return true; }
  status(); next(); return true;
}

async function next() {
  if (ended || scoring) return; const auto = S.mode === "watch" || (S.mode === "ai" && g.turn !== you); if (!auto || (S.mode === "watch" && paused)) return;
  const lv = GO_LEVELS[(S.mode === "watch" ? (g.turn === BLACK ? S.bl : S.wl) : S.level) - 1], token = ++ticket, snap = g.copy(); busy = true; status();
  const t0 = Date.now(), r = await ask<GoResult>("think", snap, lv);
  const wait = (S.mode === "watch" ? [1200, 500, 80][S.speed] : 200) - (Date.now() - t0); if (wait > 0) await new Promise((f) => setTimeout(f, wait));
  if (token !== ticket || !busy) return; busy = false; if (!r) { status(); return; }
  const me = g.turn, sign = me === BLACK ? 1 : -1, filled = moves.length;
  // Resign when the game is clearly lost; pass when the best move only fills its own territory, or the other side passed and it is ahead.
  if (r.win < 0.04 && filled > g.n * g.n / 3) { resigned = me; ended = `${colour(me)} (computer) resigns. ${colour(other(me))} wins.`; status(); return; }
  const lastPass = moves.length && moves[moves.length - 1] === -1, own = r.move >= 0 ? r.owner[r.move] * sign : 0;
  let move = r.move;
  if (move >= 0 && own > 0.9 && (lastPass || filled > g.n * g.n * 0.6)) { const j = g.judge(move, me); if (!j.takes && !j.saves) move = -1; }
  if (lastPass && r.win > 0.7) move = -1;
  play(move);
}

async function startScoring() {
  scoring = true; busy = false; dead = new Set(); status(); say("Both players passed. Working out which stones look dead…");
  const d = await ask<number[]>("dead", g.copy()); if (!scoring) return; dead = new Set(d ?? []); status(); showScore();
}
function showScore() { const sc = g.score(KOMI, dead); $("score-text").textContent = `Black ${sc.black}, White ${sc.white} (including komi). ${sc.black > sc.white ? `Black leads by ${sc.black - sc.white}` : `White leads by ${sc.white - sc.black}`}.`; }
function toggleDead(p: number) {
  if (g.b[p] !== BLACK && g.b[p] !== WHITE) return; const chain = g.libs(p).stones, on = !dead.has(p);
  // Mark the whole connected group, and stones of the same colour in the same enclosed area.
  for (const s of chain) on ? dead.add(s) : dead.delete(s); status(); showScore();
}
function finish() {
  const sc = g.score(KOMI, dead); scoring = false; ended = `Final score: Black ${sc.black}, White ${sc.white}. ${sc.black > sc.white ? "Black" : "White"} wins by ${Math.abs(sc.black - sc.white)}.`; status();
}

function stop() { busy = false; ticket++; for (const f of waiting.values()) f(null); waiting.clear(); }

function start(s: Settings, list: number[] = [], res = 0, done = "") {
  stop(); S = s; g = new Go(s.size); past = []; moves = []; ended = ""; resigned = res; scoring = false; dead = new Set(); paused = false; showOwn = null; hintAt = -1;
  you = s.you === "r" ? (Math.random() < 0.5 ? BLACK : WHITE) : s.you === "b" ? BLACK : WHITE; cursor = g.p(Math.floor(g.n / 2), Math.floor(g.n / 2));
  for (const m of list) { const before = g.copy(); if (g.play(m) < 0) break; past.push(before); moves.push(m); }
  if (res) ended = `${colour(res)} resigned. ${colour(other(res))} wins.`; else if (done) ended = done;
  $("players").textContent = s.mode === "ai" ? `You (${colour(you)}) against the computer, ${GO_LEVELS[s.level - 1].name} level, ${s.size}×${s.size}` : s.mode === "friends" ? `Two players on this device, ${s.size}×${s.size}` : `Computer (${GO_LEVELS[s.bl - 1].name}) against computer (${GO_LEVELS[s.wl - 1].name}), ${s.size}×${s.size}`;
  $("hint-box").hidden = true; $("terr").textContent = "Show territory"; status();
  if (!ended && g.passes >= 2) startScoring(); else next();
}

async function hint() {
  if (!humanTurn()) return; const box = $("hint-box"), snap = g.copy(), at = moves.length; box.hidden = false; $("hint-text").textContent = "Thinking about the best move…";
  const r = await ask<GoResult>("think", snap, { playouts: 8000, ms: 2500 }); if (!r || moves.length !== at) return;
  if (r.move < 0) { $("hint-text").textContent = "Passing looks right: the borders are settled, and any move would only fill territory."; return; }
  hintAt = r.move; showOwn = null; draw();
  const j = g.judge(r.move, g.turn), why: string[] = [];
  if (j.takes) why.push(`It captures ${j.takes} stone${j.takes > 1 ? "s" : ""}.`);
  if (j.saves) why.push(`It rescues your ${j.saves} stone${j.saves > 1 ? "s" : ""} that had only one liberty left.`);
  if (j.atari) why.push(`It puts ${j.atari} of your opponent's stone${j.atari > 1 ? "s" : ""} in atari (one liberty left).`);
  if (!why.length) why.push(moves.length < g.n ? "It claims a big area while the board is still open." : "The engine judges it the most valuable point on the board.");
  why.push(`Your estimated chance of winning after it: about ${Math.round(r.win * 100)}%.`);
  $("hint-text").textContent = `Try ${name(r.move)}. ${why.join(" ")}`;
}

async function territory() {
  if (showOwn) { showOwn = null; draw(); $("terr").textContent = "Show territory"; return; }
  $("terr").textContent = "Working it out…"; const r = await ask<GoResult>("think", g.copy(), { playouts: 3000, ms: 1500 }); if (!r) return;
  showOwn = r.owner; draw(); $("terr").textContent = "Hide territory";
  let b = 0, w = 0; for (let p = 0; p < r.owner.length; p++) { if (g.b[p] === 3) continue; if (r.owner[p] > 0.1) b++; else if (r.owner[p] < -0.1) w++; }
  $("hint-box").hidden = false; $("hint-text").textContent = `Small squares show who is likely to own each point. Black looks set for about ${b} points and White about ${w} before komi. It's an estimate from many quick random games.`;
}

// Input
svg.addEventListener("click", (e) => { const p = pointFromEvent(e); if (p < 0) return; if (scoring) return toggleDead(p); if (!humanTurn() || busy) return; cursor = p; if (!play(p)) say(g.b[p] ? "That point is taken." : p === g.ko ? "Ko: you can't retake at once. Play somewhere else first." : "That move would leave your stones with no liberties, which isn't allowed."); });
svg.addEventListener("keydown", (e) => {
  const n = g.n; let [x, y] = g.xy(cursor < 0 ? g.p(0, 0) : cursor);
  if (e.key === "ArrowLeft") x = Math.max(0, x - 1); else if (e.key === "ArrowRight") x = Math.min(n - 1, x + 1); else if (e.key === "ArrowUp") y = Math.min(n - 1, y + 1); else if (e.key === "ArrowDown") y = Math.max(0, y - 1);
  else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (scoring) return toggleDead(cursor); if (humanTurn() && !busy && !play(cursor)) say("You can't play there."); return; } else return;
  e.preventDefault(); cursor = g.p(x, y); draw(); const v = g.b[cursor]; $("cursor-say").textContent = `${name(cursor)}, ${v === BLACK ? "black stone" : v === WHITE ? "white stone" : "empty"}`;
});
svg.addEventListener("focus", () => { if (svg.matches(":focus-visible")) draw(); }); svg.addEventListener("blur", draw);

function readForm(): Settings { const d = new FormData($("gsetup") as HTMLFormElement); return { mode: d.get("mode") as Mode, you: d.get("you") as "b" | "w" | "r", level: +d.get("level")!, bl: +d.get("bl")!, wl: +d.get("wl")!, size: +d.get("size")!, speed: +d.get("speed")! }; }
function showMode() { const m = readForm().mode; for (const e of document.querySelectorAll<HTMLElement>("[data-for]")) e.hidden = !e.dataset.for!.split(" ").includes(m); }
$("gsetup").addEventListener("change", showMode);
$("gsetup").addEventListener("submit", (e) => { e.preventDefault(); start(readForm()); });
$("pass").addEventListener("click", () => { if (humanTurn() && !busy) play(-1); });
$("hint").addEventListener("click", hint);
$("terr").addEventListener("click", territory);
$("undo").addEventListener("click", () => {
  stop(); const back = S.mode === "ai" && g.turn === you && moves.length >= 2 ? 2 : 1;
  for (let i = 0; i < back && past.length; i++) { g = past.pop()!; moves.pop(); }
  ended = ""; resigned = 0; scoring = false; dead = new Set(); hintAt = -1; showOwn = null; status(); next();
});
$("resign").addEventListener("click", () => { if (ended || !confirm("Resign this game?")) return; stop(); resigned = S.mode === "ai" ? you : g.turn; ended = `${colour(resigned)} resigned. ${colour(other(resigned))} wins.`; status(); });
$("pause").addEventListener("click", () => { paused = !paused; if (paused) stop(); else next(); status(); });
$("count").addEventListener("click", finish);
$("resume").addEventListener("click", () => { scoring = false; dead = new Set(); g.passes = 0; status(); next(); });
$("gagain").addEventListener("click", () => start(S));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && hintAt >= 0) { hintAt = -1; draw(); } });

try {
  const saved = JSON.parse(localStorage.getItem(KEY) || "null");
  if (saved?.S) { const f = $("gsetup") as HTMLFormElement; for (const [k, v] of Object.entries(saved.S)) { const e = f.elements.namedItem(k) as any; if (!e) continue; e.value = String(v); } showMode(); start({ ...saved.S, you: saved.you === BLACK ? "b" : saved.you === WHITE ? "w" : saved.S.you }, saved.moves ?? [], saved.resigned ?? 0, saved.ended ?? ""); }
  else { showMode(); start(readForm()); }
} catch { showMode(); start(readForm()); }
