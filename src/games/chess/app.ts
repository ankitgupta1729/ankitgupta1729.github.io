// The chess page: board, three ways to play, hints with reasons, undo, a review after the game, and a saved game.
import { Chess, type Move, type Square } from "chess.js";
import { Chessboard, COLOR, INPUT_EVENT_TYPE, BORDER_TYPE } from "cm-chessboard/src/Chessboard.js";
import { Markers, MARKER_TYPE } from "cm-chessboard/src/extensions/markers/Markers.js";
import { Arrows, ARROW_TYPE } from "cm-chessboard/src/extensions/arrows/Arrows.js";
import { PromotionDialog, PROMOTION_DIALOG_RESULT_TYPE } from "cm-chessboard/src/extensions/promotion-dialog/PromotionDialog.js";
import { Accessibility } from "cm-chessboard/src/extensions/accessibility/Accessibility.js";
import "cm-chessboard/assets/chessboard.css";
import "cm-chessboard/assets/extensions/markers/markers.css";
import "cm-chessboard/assets/extensions/arrows/arrows.css";
import "cm-chessboard/assets/extensions/promotion-dialog/promotion-dialog.css";
import { LEVELS, MATE, type Result } from "./engine";

type Mode = "ai" | "friends" | "watch";
interface Settings { mode: Mode; you: "w" | "b" | "r"; level: number; wl: number; bl: number; speed: number; flip: boolean }
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const KEY = "polymath:chess:v1", NAMES: Record<string, string> = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };

// The site may be served from a sub-folder or as files, so asset addresses are worked out from where site.js was loaded.
const root = (document.querySelector('script[src$="site.js"]') as HTMLScriptElement | null)?.src.replace(/site\.js.*$/, "") ?? location.origin + "/";
const assets = root + "vendor/cm-chessboard/";

const worker = new Worker(new URL("./engine.worker.ts", import.meta.url), { type: "module" });
let reqId = 0; const waiting = new Map<number, (r: Result | null) => void>();
worker.onmessage = (e) => { const f = waiting.get(e.data.id); waiting.delete(e.data.id); f?.(e.data.result); };
const think = (fen: string, history: string[], opts: { depth: number; ms: number; noise?: number }) => new Promise<Result | null>((res) => { const id = ++reqId; waiting.set(id, res); worker.postMessage({ id, fen, history, opts }); });

const game = new Chess();
let S: Settings = { mode: "ai", you: "w", level: 2, wl: 3, bl: 3, speed: 1, flip: false };
let you: "w" | "b" = "w", busy = 0, ticket = 0, over = "", resigned = "", paused = false, viewing = -1, review: { cls: string[]; best: string[]; loss: number[] } | null = null;
const fens: string[] = [game.fen()];

const board = new Chessboard($("board"), {
  position: game.fen(), assetsUrl: assets, responsive: true,
  style: { cssClass: "chess-club", borderType: BORDER_TYPE.none, showCoordinates: true, aspectRatio: 1, pieces: { file: "pieces/standard.svg" } },
  extensions: [{ class: Markers, props: { autoMarkers: MARKER_TYPE.frame } }, { class: Arrows }, { class: PromotionDialog }, { class: Accessibility, props: { language: "en", brailleNotationInAlt: true, movePieceForm: true, boardAsTable: false, piecesAsList: true, keyboardMoveInput: true, visuallyHidden: true } }],
}) as any;

const say = (t: string) => { $("status").textContent = t; };
const sideName = (c: string) => (c === "w" ? "White" : "Black");
const humanTurn = () => !over && viewing < 0 && (S.mode === "friends" || (S.mode === "ai" && game.turn() === you));
const pawns = (cp: number) => (Math.abs(cp) >= MATE - 200 ? "a forced mate" : `about ${(Math.abs(cp) / 100).toFixed(1)} pawn${Math.abs(cp) === 100 ? "" : "s"}`);

function save() { try { localStorage.setItem(KEY, JSON.stringify({ S, you, moves: game.history({ verbose: true }).map((m) => m.lan), resigned })); } catch {} }

function marks() {
  board.removeMarkers(MARKER_TYPE.square); board.removeMarkers(MARKER_TYPE.circleDanger); board.removeArrows?.();
  const h = game.history({ verbose: true }), last = viewing < 0 ? h[h.length - 1] : h[viewing - 1];
  if (last) { board.addMarker(MARKER_TYPE.square, last.from); board.addMarker(MARKER_TYPE.square, last.to); }
  const g = viewing < 0 ? game : new Chess(fens[viewing]);
  if (g.inCheck()) for (const row of g.board()) for (const c of row) if (c && c.type === "k" && c.color === g.turn()) board.addMarker(MARKER_TYPE.circleDanger, c.square);
}

function material() {
  const count: Record<string, number> = { p: 0, n: 0, b: 0, r: 0, q: 0, P: 0, N: 0, B: 0, R: 0, Q: 0 };
  for (const ch of (viewing < 0 ? game.fen() : fens[viewing]).split(" ")[0]) if (ch in count) count[ch]++;
  const start: Record<string, number> = { p: 8, n: 2, b: 2, r: 2, q: 1 }, val: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9 }, glyph: Record<string, string> = { p: "♟", n: "♞", b: "♝", r: "♜", q: "♛" };
  let wTook = "", bTook = "", diff = 0;
  for (const t of ["q", "r", "b", "n", "p"]) { const lostB = Math.max(0, start[t] - count[t]), lostW = Math.max(0, start[t] - count[t.toUpperCase()]); wTook += glyph[t].repeat(lostB); bTook += glyph[t].repeat(lostW); diff += (count[t.toUpperCase()] - count[t]) * val[t]; }
  $("took-w").textContent = wTook + (diff > 0 ? ` +${diff}` : ""); $("took-b").textContent = bTook + (diff < 0 ? ` +${-diff}` : "");
}

function moveList() {
  const h = game.history(), ol = $("moves"); ol.innerHTML = "";
  for (let i = 0; i < h.length; i += 2) {
    const li = document.createElement("li");
    for (const j of [i, i + 1]) {
      if (j >= h.length) continue; const b = document.createElement("button"); b.type = "button"; b.className = "mv"; b.textContent = h[j]; b.dataset.i = String(j);
      if (j + 1 === viewing || (viewing < 0 && j === h.length - 1)) b.setAttribute("aria-current", "true");
      if (review) { const c = review.cls[j]; if (c && c !== "best" && c !== "good") { b.dataset.cls = c; b.title = c; } }
      b.setAttribute("aria-label", `Move ${Math.floor(j / 2) + 1}, ${sideName(j % 2 ? "b" : "w")}: ${h[j]}${review?.cls[j] ? ", " + review.cls[j] : ""}`);
      b.addEventListener("click", () => view(j + 1)); li.append(b);
    }
    ol.append(li);
  }
  ol.parentElement!.scrollTop = ol.parentElement!.scrollHeight;
}

function endReason(): string {
  if (resigned) return `${sideName(resigned)} resigned. ${sideName(resigned === "w" ? "b" : "w")} wins.`;
  if (game.isCheckmate()) return `Checkmate. ${sideName(game.turn() === "w" ? "b" : "w")} wins.`;
  if (game.isStalemate()) return "Stalemate: the side to move has no legal move but is not in check. It's a draw.";
  if (game.isThreefoldRepetition()) return "Draw: the same position came up three times.";
  if (game.isInsufficientMaterial()) return "Draw: neither side has enough pieces left to checkmate.";
  if (game.isDrawByFiftyMoves()) return "Draw: fifty moves each without a capture or a pawn move.";
  return "";
}

function refresh(animate = true) {
  over = endReason();
  board.setPosition(viewing < 0 ? game.fen() : fens[viewing], animate);
  marks(); material(); moveList();
  $("viewing").hidden = viewing < 0;
  const n = game.history().length;
  ($("undo") as HTMLButtonElement).disabled = !n || S.mode === "watch";
  ($("hint") as HTMLButtonElement).disabled = !humanTurn();
  ($("resign") as HTMLButtonElement).hidden = S.mode === "watch"; ($("resign") as HTMLButtonElement).disabled = !!over || !n;
  ($("pause") as HTMLButtonElement).hidden = S.mode !== "watch"; $("pause").textContent = paused ? "Resume" : "Pause";
  $("over").hidden = !over; $("over-text").textContent = over;
  if (over) say(over);
  else if (busy) say(`${sideName(game.turn())} (computer) is thinking…`);
  else if (S.mode === "ai") say(game.turn() === you ? `Your move, as ${sideName(you)}.${game.inCheck() ? " You are in check." : ""}` : `${sideName(game.turn())} to move.`);
  else say(`${sideName(game.turn())} to move.${game.inCheck() ? " Check." : ""}`);
  input(); save();
}

function input() {
  board.disableMoveInput();
  if (humanTurn() && !busy) board.enableMoveInput(onInput, game.turn() === "w" ? COLOR.white : COLOR.black);
}

function played(m: Move) {
  fens.push(game.fen()); review = null; $("hint-box").hidden = true; $("review").hidden = true;
  if (S.mode === "friends" && S.flip && !game.isGameOver()) board.setOrientation(game.turn() === "w" ? COLOR.white : COLOR.black, true);
  refresh(); next();
}

function onInput(event: any) {
  switch (event.type) {
    case INPUT_EVENT_TYPE.moveInputStarted: {
      const ms = game.moves({ square: event.squareFrom as Square, verbose: true }); board.removeLegalMovesMarkers();
      if (!ms.length) return false; board.addLegalMovesMarkers(ms); return true;
    }
    case INPUT_EVENT_TYPE.validateMoveInput: {
      board.removeLegalMovesMarkers();
      const ms = game.moves({ square: event.squareFrom as Square, verbose: true }).filter((m) => m.to === event.squareTo);
      if (!ms.length) return false;
      if (ms[0].promotion) {
        board.showPromotionDialog(event.squareTo, game.turn() === "w" ? COLOR.white : COLOR.black, (r: any) => {
          if (r.type === PROMOTION_DIALOG_RESULT_TYPE.pieceSelected) { const m = game.move({ from: event.squareFrom, to: event.squareTo, promotion: r.piece.charAt(1) }); played(m); }
          else refresh(false);
        });
        return true;
      }
      const m = game.move({ from: event.squareFrom, to: event.squareTo }); setTimeout(() => played(m)); return true;
    }
    case INPUT_EVENT_TYPE.moveInputCanceled: board.removeLegalMovesMarkers(); break;
    case INPUT_EVENT_TYPE.moveInputFinished: board.removeLegalMovesMarkers(); break;
  }
  return undefined;
}

const history = () => fens.slice(0, -1);
async function next() {
  if (over || viewing >= 0) return;
  const t = game.turn(), auto = S.mode === "watch" || (S.mode === "ai" && t !== you);
  if (!auto || (S.mode === "watch" && paused)) return;
  const lv = LEVELS[(S.mode === "watch" ? (t === "w" ? S.wl : S.bl) : S.level) - 1], token = ++ticket, fen = game.fen(); busy = 1;
  refresh(false);
  const started = Date.now(), r = await think(fen, history(), lv);
  const wait = S.mode === "watch" ? [1400, 700, 150][S.speed] - (Date.now() - started) : 250 - (Date.now() - started);
  if (wait > 0) await new Promise((f) => setTimeout(f, wait));
  if (token !== ticket || !busy || game.fen() !== fen) return; busy = 0;
  if (!r) { refresh(false); return; }
  const m = game.move({ from: r.move.slice(0, 2), to: r.move.slice(2, 4), promotion: r.move[4] });
  if (S.mode === "watch") $("eval").textContent = `Engine's view after ${m.san}: ${r.score === 0 ? "level" : `${sideName(r.score > 0 ? t : t === "w" ? "b" : "w")} ahead by ${pawns(r.score)}`}.`;
  played(m);
}

function stopThinking() { busy = 0; ticket++; for (const f of waiting.values()) f(null); waiting.clear(); }

function start(s: Settings, moves: string[] = [], res = "") {
  stopThinking(); S = s; game.reset(); fens.length = 0; fens.push(game.fen()); over = ""; resigned = res; paused = false; viewing = -1; review = null;
  you = s.you === "r" ? (Math.random() < 0.5 ? "w" : "b") : s.you;
  for (const l of moves) { try { game.move({ from: l.slice(0, 2), to: l.slice(2, 4), promotion: l[4] }); fens.push(game.fen()); } catch { break; } }
  board.setOrientation(s.mode === "ai" ? (you === "w" ? COLOR.white : COLOR.black) : s.mode === "friends" && s.flip ? (game.turn() === "w" ? COLOR.white : COLOR.black) : COLOR.white, false);
  $("hint-box").hidden = true; $("review").hidden = true; $("eval").textContent = "";
  $("players").textContent = s.mode === "ai" ? `You (${sideName(you)}) against the computer, ${LEVELS[s.level - 1].name} level` : s.mode === "friends" ? "Two players on this device" : `Computer (${LEVELS[s.wl - 1].name}) against computer (${LEVELS[s.bl - 1].name})`;
  refresh(false); next();
}

function view(i: number) {
  viewing = i < 0 ? 0 : i >= fens.length - 1 ? -1 : i; refresh(false);
}

// Hint: the engine's best move, drawn as an arrow, with the reason in plain words.
async function hint() {
  if (!humanTurn()) return; const fen = game.fen(), box = $("hint-box"); box.hidden = false; $("hint-text").textContent = "Thinking about the best move…";
  const r = await think(fen, history(), { depth: 6, ms: 1500 }); if (!r || game.fen() !== fen) return;
  const g = new Chess(fen), m = g.move({ from: r.move.slice(0, 2), to: r.move.slice(2, 4), promotion: r.move[4] });
  board.removeArrows(); board.addArrow(ARROW_TYPE.success, m.from, m.to);
  $("hint-text").textContent = `Try ${m.san}. ${reason(new Chess(fen), m, r)}`;
}

function reason(before: Chess, m: Move, r: Result): string {
  const out: string[] = [], opp = m.color === "w" ? "b" : "w";
  if (m.san.endsWith("#")) return "It's checkmate.";
  if (r.score > MATE - 200) out.push(`It leads to checkmate in ${Math.ceil((MATE - r.score) / 2)} moves.`);
  if (m.isKingsideCastle() || m.isQueensideCastle()) out.push("It castles, tucking your king away and bringing a rook towards the centre.");
  if (m.promotion) out.push(`It promotes the pawn to a ${NAMES[m.promotion]}.`);
  if (m.captured) out.push(`It takes the ${NAMES[m.captured]} on ${m.to}.`);
  if (m.san.includes("+") && !m.san.endsWith("#")) out.push("It gives check.");
  if (!m.captured && before.isAttacked(m.from, opp) && m.piece !== "p") out.push(`It moves your ${NAMES[m.piece]} out of danger.`);
  if ((m.piece === "n" || m.piece === "b") && (m.from[1] === "1" || m.from[1] === "8") && before.history().length < 24) out.push(`It develops a ${NAMES[m.piece]} towards the centre.`);
  if (m.piece === "p" && ["d4", "e4", "d5", "e5"].includes(m.to)) out.push("It claims the centre.");
  if (r.pv.length > 1) { const g = new Chess(before.fen()); g.move(r.pv[0]); try { out.push(`The likely reply is ${g.move({ from: r.pv[1].slice(0, 2), to: r.pv[1].slice(2, 4), promotion: r.pv[1][4] }).san}.`); } catch {} }
  const s = r.score; out.push(s > MATE - 200 ? "" : s > 30 ? `After it, you would be ahead by ${pawns(s)}.` : s < -30 ? `Even after it, you would be behind by ${pawns(s)}, but it's the best try.` : "It keeps the position level.");
  return out.filter(Boolean).join(" ");
}

// Review: the engine looks at every position and marks moves that lost ground.
async function runReview() {
  const n = game.history().length; if (!n) return; stopThinking();
  const box = $("review"), bar = $("review-bar") as HTMLProgressElement, list = $("review-list"), sum = $("review-sum"); box.hidden = false; list.innerHTML = ""; sum.textContent = ""; bar.max = n + 1; bar.value = 0; bar.hidden = false;
  $("review-title").textContent = "Reviewing the game…";
  const score: number[] = [], best: string[] = [];
  for (let i = 0; i <= n; i++) {
    const g = new Chess(fens[i]);
    if (g.isCheckmate()) { score.push(-MATE); best.push(""); }
    else if (g.isGameOver()) { score.push(0); best.push(""); }
    else { const r = await think(fens[i], fens.slice(0, i), { depth: 5, ms: 350 }); score.push(r ? r.score : 0); best.push(r ? r.move : ""); }
    bar.value = i + 1;
  }
  const cap = (x: number) => Math.max(-1500, Math.min(1500, x)), cls: string[] = [], loss: number[] = [];
  const h = game.history({ verbose: true });
  for (let i = 0; i < n; i++) {
    const l = Math.max(0, cap(score[i]) + cap(score[i + 1])); loss.push(l);
    cls.push(h[i].lan === best[i] || l <= 30 ? "best" : l <= 90 ? "good" : l <= 180 ? "inaccuracy" : l <= 350 ? "mistake" : "blunder");
  }
  review = { cls, best, loss }; bar.hidden = true; $("review-title").textContent = "Game review";
  const tally = (c: string) => [0, 1].map((p) => cls.filter((x, i) => i % 2 === p && x === c).length);
  const acc = [0, 1].map((p) => { const ls = loss.filter((_, i) => i % 2 === p); return ls.length ? Math.round(100 * ls.filter((x) => x <= 90).length / ls.length) : 0; });
  sum.innerHTML = "";
  const t = document.createElement("table"); t.className = "rv"; t.innerHTML = `<thead><tr><th scope="col"></th><th scope="col">White</th><th scope="col">Black</th></tr></thead>`;
  const tb = document.createElement("tbody");
  for (const [k, lbl] of [["acc", "Good or best moves"], ["inaccuracy", "Inaccuracies"], ["mistake", "Mistakes"], ["blunder", "Blunders"]]) { const v = k === "acc" ? acc.map((x) => x + "%") : tally(k); const tr = document.createElement("tr"); tr.innerHTML = `<th scope="row">${lbl}</th><td>${v[0]}</td><td>${v[1]}</td>`; tb.append(tr); }
  t.append(tb); sum.append(t);
  const g = new Chess(); let shown = 0;
  for (let i = 0; i < n; i++) {
    const before = new Chess(fens[i]); const c = cls[i];
    if ((c === "mistake" || c === "blunder" || c === "inaccuracy") && best[i]) {
      let better = best[i]; try { better = before.move({ from: best[i].slice(0, 2), to: best[i].slice(2, 4), promotion: best[i][4] }).san; } catch {}
      const li = document.createElement("li"), b = document.createElement("button"); b.type = "button"; b.className = "rv-item";
      b.innerHTML = `<b>${Math.floor(i / 2) + 1}${i % 2 ? "…" : "."} ${h[i].san}</b> <span data-cls="${c}">${c}</span><br><span>Better was ${better}. It lost ${pawns(loss[i])}.</span>`;
      b.addEventListener("click", () => { viewing = i; refresh(false); board.removeMarkers(MARKER_TYPE.square); try { const mm = new Chess(fens[i]).move({ from: best[i].slice(0, 2), to: best[i].slice(2, 4), promotion: best[i][4] }); board.addArrow(ARROW_TYPE.danger, h[i].from, h[i].to); board.addArrow(ARROW_TYPE.success, mm.from, mm.to); } catch {} say(`Position before ${Math.floor(i / 2) + 1}${i % 2 ? "…" : "."} ${h[i].san}. Red: the move played. Green: the better move.`); });
      li.append(b); list.append(li); shown++;
    }
    g.move(h[i].san);
  }
  if (!shown) { const li = document.createElement("li"); li.textContent = "No inaccuracies, mistakes or blunders found. Well played."; list.append(li); }
  moveList();
}

// Wiring
function readForm(): Settings {
  const f = $("setup") as HTMLFormElement, d = new FormData(f);
  return { mode: d.get("mode") as Mode, you: d.get("you") as "w" | "b" | "r", level: +d.get("level")!, wl: +d.get("wl")!, bl: +d.get("bl")!, speed: +d.get("speed")!, flip: d.get("flip") === "on" };
}
function showMode() { const m = readForm().mode; for (const el of document.querySelectorAll<HTMLElement>("[data-for]")) el.hidden = !el.dataset.for!.split(" ").includes(m); }
$("setup").addEventListener("change", showMode);
$("setup").addEventListener("submit", (e) => { e.preventDefault(); start(readForm()); $("board").focus?.(); });
$("undo").addEventListener("click", () => {
  stopThinking(); if (viewing >= 0) { viewing = -1; }
  const back = S.mode === "ai" && game.turn() === you && game.history().length >= 2 ? 2 : 1;
  for (let i = 0; i < back && game.history().length; i++) { game.undo(); fens.pop(); }
  resigned = ""; review = null; $("review").hidden = true; $("hint-box").hidden = true; refresh(false); next();
});
$("hint").addEventListener("click", hint);
$("flip").addEventListener("click", () => board.setOrientation(board.getOrientation() === COLOR.white ? COLOR.black : COLOR.white, true));
$("resign").addEventListener("click", () => { if (over) return; if (!confirm("Resign this game?")) return; stopThinking(); resigned = S.mode === "ai" ? you : game.turn(); refresh(false); });
$("pause").addEventListener("click", () => { paused = !paused; if (!paused) next(); else stopThinking(); refresh(false); });
$("live").addEventListener("click", () => { viewing = -1; refresh(false); next(); });
for (const id of ["do-review", "do-review2"]) $(id).addEventListener("click", runReview);
$("again").addEventListener("click", () => start(S));
$("pgn").addEventListener("click", async () => {
  game.header("Event", "Polymath game", "Site", location.href.split("?")[0], "Date", new Date().toISOString().slice(0, 10).replace(/-/g, "."), "White", S.mode === "ai" && you === "b" ? `Polymath engine (${LEVELS[S.level - 1].name})` : S.mode === "watch" ? `Polymath engine (${LEVELS[S.wl - 1].name})` : "Player", "Black", S.mode === "ai" && you === "w" ? `Polymath engine (${LEVELS[S.level - 1].name})` : S.mode === "watch" ? `Polymath engine (${LEVELS[S.bl - 1].name})` : "Player");
  const pgn = game.pgn(); try { await navigator.clipboard.writeText(pgn); $("pgn").textContent = "Copied"; } catch { prompt("Copy the game:", pgn); } setTimeout(() => ($("pgn").textContent = "Copy game (PGN)"), 1800);
});
document.addEventListener("keydown", (e) => {
  if ((e.target as HTMLElement).closest("input, select, textarea, [contenteditable]")) return;
  const cur = viewing < 0 ? fens.length - 1 : viewing;
  if (e.key === "ArrowLeft" && e.altKey) { view(cur - 1); e.preventDefault(); }
  if (e.key === "ArrowRight" && e.altKey) { view(cur + 1); e.preventDefault(); }
});

// Restore a saved game, or start a fresh one against the computer.
try {
  const saved = JSON.parse(localStorage.getItem(KEY) || "null");
  if (saved?.S) {
    const f = $("setup") as HTMLFormElement;
    for (const [k, v] of Object.entries(saved.S)) { const el = f.elements.namedItem(k) as any; if (!el) continue; if (el instanceof RadioNodeList) el.value = String(v); else if (el.type === "checkbox") el.checked = !!v; else el.value = String(v); }
    showMode(); const s = { ...saved.S, you: saved.you ?? saved.S.you }; start(s, saved.moves ?? [], saved.resigned ?? "");
  } else { showMode(); start(readForm()); }
} catch { showMode(); start(readForm()); }
