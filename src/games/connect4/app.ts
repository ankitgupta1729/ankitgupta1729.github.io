// The Connect Four page: three ways to play, hints with reasons, undo, a saved game and keyboard play.
import { Board, W, H, C4_LEVELS, colName } from "./engine";

type Mode = "ai" | "friends" | "watch";
interface Settings { mode: Mode; you: number; level: number; l1: number; l2: number; speed: number }
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const KEY = "polymath:c4:v1", NS = "http://www.w3.org/2000/svg";
const worker = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
let reqId = 0; const waiting = new Map<number, (r: any) => void>();
worker.onmessage = (e) => { const f = waiting.get(e.data.id); waiting.delete(e.data.id); f?.(e.data.result); };
const ask = <T,>(kind: "move" | "hint", level = 0) => new Promise<T>((res) => { const id = ++reqId; waiting.set(id, res); worker.postMessage({ id, kind, history: b.history, level }); });

let S: Settings = { mode: "ai", you: 1, level: 1, l1: 2, l2: 1, speed: 1 };
let b = new Board(), busy = false, ticket = 0, paused = false, cursor = 3, hintCol = -1;
const names = () => (S.mode === "ai" ? (S.you === 1 ? ["You", "Computer"] : ["Computer", "You"]) : S.mode === "friends" ? ["Player 1 (red)", "Player 2 (yellow)"] : [`Red (${C4_LEVELS[S.l1].name})`, `Yellow (${C4_LEVELS[S.l2].name})`]);
const toMove = () => (b.moves % 2 === 0 ? 1 : 2);
const over = () => b.lastWinner() > 0 || b.full();
const humanTurn = () => !over() && (S.mode === "friends" || (S.mode === "ai" && toMove() === S.you));
function save() { try { localStorage.setItem(KEY, JSON.stringify({ S, h: b.history })); } catch {} }
function load() { try { const d = JSON.parse(localStorage.getItem(KEY) || "null"); if (d && Array.isArray(d.h)) { S = { ...S, ...d.S }; b = new Board(); for (const c of d.h) if (b.canPlay(c) && !over()) b.play(c); } } catch {} }

const svg = $("c4") as unknown as SVGSVGElement;
function el(tag: string, a: Record<string, string | number>, parent: Element = svg) { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(a)) e.setAttribute(k, String(v)); parent.append(e); return e; }
function draw() {
  const cell = 60, pad = 10, w = pad * 2 + cell * W, h = pad * 2 + cell * H + 24; svg.setAttribute("viewBox", `0 0 ${w} ${h}`); svg.innerHTML = "";
  el("rect", { x: 0, y: 24, width: w, height: h - 24, rx: 14, class: "c4-frame" });
  const win = new Set(over() && b.lastWinner() ? b.winningCells().map(([c, r]) => c + "," + r) : []);
  const last = b.history.length ? b.history[b.history.length - 1] : -1;
  for (let c = 0; c < W; c++) {
    el("text", { x: pad + c * cell + cell / 2, y: 16, class: "c4-label" }).textContent = colName(c);
    for (let r = 0; r < H; r++) {
      const v = b.at(c, r), cx = pad + c * cell + cell / 2, cy = 24 + pad + (H - 1 - r) * cell + cell / 2;
      el("circle", { cx, cy, r: 24, class: v === 1 ? "c4-red" : v === 2 ? "c4-yel" : "c4-hole" });
      if (win.has(c + "," + r)) el("circle", { cx, cy, r: 11, class: "c4-win" });
      else if (c === last && v && r === topRow(c)) el("circle", { cx, cy, r: 6, class: "c4-last" });
    }
    if (hintCol === c) el("rect", { x: pad + c * cell + 3, y: 27, width: cell - 6, height: cell * H + pad * 2 - 6, rx: 10, class: "c4-hint" });
  }
  if (humanTurn() && svg.matches(":focus-visible")) el("rect", { x: pad + cursor * cell + 2, y: 26, width: cell - 4, height: cell * H + pad * 2 - 4, rx: 10, class: "c4-cursor" });
  svg.setAttribute("aria-label", `Connect Four board, ${b.moves} discs played. ${humanTurn() ? `Column ${colName(cursor)} selected. Use the left and right arrows and Enter to drop a disc.` : ""}`);
}
const topRow = (c: number) => { for (let r = H - 1; r >= 0; r--) if (b.at(c, r)) return r; return -1; };

function status() {
  const nm = names(); let t: string;
  if (b.lastWinner()) t = `${nm[b.lastWinner() - 1]} ${nm[b.lastWinner() - 1] === "You" ? "win" : "wins"}! Four in a row.`;
  else if (b.full()) t = "The board is full: a draw.";
  else if (!humanTurn()) t = paused ? "Paused." : `${nm[toMove() - 1]} is thinking…`;
  else t = `${nm[toMove() - 1] === "You" ? "Your" : nm[toMove() - 1] + "'s"} turn: choose a column.`;
  $("status").textContent = t;
  ($("hint") as HTMLButtonElement).disabled = !humanTurn() || busy; ($("hint") as HTMLButtonElement).hidden = S.mode === "watch";
  ($("undo") as HTMLButtonElement).disabled = !b.history.length || S.mode === "watch" || busy; ($("undo") as HTMLButtonElement).hidden = S.mode === "watch";
  ($("pause") as HTMLButtonElement).hidden = S.mode !== "watch"; $("pause").textContent = paused ? "Resume" : "Pause";
  $("again").hidden = !over();
  $("moves").innerHTML = b.history.map((c, i) => `<li>${i + 1}. ${i % 2 ? "Yellow" : "Red"} ${colName(c)}</li>`).join("");
}
function render() { draw(); status(); }

function drop(c: number) {
  if (!humanTurn() || busy || !b.canPlay(c)) return;
  b.play(c); hintCol = -1; $("hint-box").hidden = true; save(); render(); schedule();
}
function schedule() {
  const my = ++ticket; if (over() || humanTurn() || paused) return;
  busy = true; render();
  const lv = S.mode === "ai" ? S.level : toMove() === 1 ? S.l1 : S.l2, delay = S.mode === "watch" ? [900, 350, 60][S.speed] : 250, t0 = Date.now();
  ask<{ move: number }>("move", lv).then((r) => {
    setTimeout(() => {
      if (my !== ticket) return; busy = false; if (!r || !b.canPlay(r.move)) { render(); return; }
      b.play(r.move); save(); render(); schedule();
    }, Math.max(0, delay - (Date.now() - t0)));
  });
}

svg.addEventListener("click", (e) => { const pt = svg.createSVGPoint(); pt.x = (e as MouseEvent).clientX; pt.y = (e as MouseEvent).clientY; const m = svg.getScreenCTM(); if (!m) return; const q = pt.matrixTransform(m.inverse()); const c = Math.floor((q.x - 10) / 60); if (c >= 0 && c < W) { cursor = c; drop(c); } });
svg.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") { cursor = (cursor + W - 1) % W; draw(); e.preventDefault(); } else if (e.key === "ArrowRight") { cursor = (cursor + 1) % W; draw(); e.preventDefault(); } else if (e.key === "Enter" || e.key === " ") { drop(cursor); e.preventDefault(); } else if (/^[1-7]$/.test(e.key)) { cursor = +e.key - 1; drop(cursor); } });
// Redraw on focus only for keyboard focus: redrawing under a mouse press would swallow the click.
svg.addEventListener("focus", () => { if (svg.matches(":focus-visible")) draw(); }); svg.addEventListener("blur", () => draw());
$("hint").onclick = async () => { if (!humanTurn() || busy) return; busy = true; status(); $("hint-text").textContent = "Thinking…"; $("hint-box").hidden = false; const h = await ask<{ move: number; why: string }>("hint"); busy = false; if (h) { hintCol = h.move; $("hint-text").textContent = h.why; } render(); };
$("undo").onclick = () => { if (busy) return; ++ticket; b.undo(); if (S.mode === "ai" && b.history.length && toMove() !== S.you) b.undo(); hintCol = -1; $("hint-box").hidden = true; save(); render(); schedule(); };
$("pause").onclick = () => { paused = !paused; ++ticket; busy = false; render(); schedule(); };
$("again").onclick = () => { ++ticket; busy = false; b = new Board(); hintCol = -1; if (S.mode === "ai" && S.you === 0) S.you = 1; save(); render(); schedule(); };

const form = $("c4setup") as HTMLFormElement;
const showFor = () => { const m = (form.elements.namedItem("mode") as RadioNodeList).value; form.querySelectorAll<HTMLElement>("[data-for]").forEach((e) => (e.hidden = e.dataset.for !== m)); };
form.addEventListener("change", showFor);
form.onsubmit = (e) => {
  e.preventDefault(); const f = new FormData(form); const you = f.get("you") === "r" ? (Math.random() < 0.5 ? 1 : 2) : +f.get("you")!;
  S = { mode: f.get("mode") as Mode, you, level: +f.get("level")!, l1: +f.get("l1")!, l2: +f.get("l2")!, speed: +f.get("speed")! };
  ++ticket; busy = false; paused = false; b = new Board(); hintCol = -1; $("hint-box").hidden = true; save(); render(); schedule(); svg.scrollIntoView({ behavior: "smooth", block: "center" });
};
function syncForm() { (form.querySelector(`input[name=mode][value=${S.mode}]`) as HTMLInputElement).checked = true; for (const k of ["level", "l1", "l2", "speed"] as const) (form.elements.namedItem(k) as HTMLSelectElement).value = String(S[k]); (form.elements.namedItem("you") as HTMLSelectElement).value = String(S.you); showFor(); }
load(); syncForm(); render(); schedule();
