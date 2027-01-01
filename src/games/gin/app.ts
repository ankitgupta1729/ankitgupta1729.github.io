// The Gin Rummy page: three ways to play, melds laid out for you, hints with reasons, a fair undo, scoring and a saved match.
import { newMatch, nextHand, matchOver, finalTotals, draw, discard, canDiscard, canKnockWith, advise, bestLayout, shuffled, rng, short, spoken, red, value, KNOCK_MAX, GIN_LEVELS, type State } from "./engine";

type Mode = "ai" | "friends" | "watch";
interface Settings { mode: Mode; level: number; l0: number; l1: number; speed: number; target: number }
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const KEY = "polymath:gin:v1";
let S: Settings = { mode: "ai", level: 1, l0: 2, l1: 1, speed: 1, target: 100 };
let s: State = newMatch(seed()), snap = "", knockMode = false, covered = false, paused = false, ticket = 0, busy = false, hint: { card: number; pile: "stock" | "pile" | "" } | null = null, lastDrawn = -1;
function seed() { return (Math.random() * 2 ** 31) >>> 0; }

const names = () => (S.mode === "ai" ? ["You", "Computer"] : S.mode === "friends" ? ["Player 1", "Player 2"] : [`Computer 1 (${GIN_LEVELS[S.l0].name})`, `Computer 2 (${GIN_LEVELS[S.l1].name})`]);
const isHuman = (p: number) => S.mode === "friends" || (S.mode === "ai" && p === 0);
const humanTurn = () => s.phase !== "over" && isHuman(s.turn) && !covered;
// Whose cards face the reader at the bottom of the table.
const viewer = () => (S.mode === "friends" ? s.turn : 0);

function save() { try { localStorage.setItem(KEY, JSON.stringify({ S, s, snap })); } catch {} }
function load() { try { const d = JSON.parse(localStorage.getItem(KEY) || "null"); if (d && d.s && d.s.hands) { S = { ...S, ...d.S }; s = d.s; snap = d.snap || ""; if (S.mode === "friends" && s.phase !== "over") covered = true; return true; } } catch {} return false; }

function cardEl(c: number, opts: { button?: boolean; cls?: string; mini?: boolean } = {}) {
  const e = document.createElement(opts.button ? "button" : "span"); e.className = `gcard${red(c) ? " red" : ""}${opts.mini ? " mini" : ""}${opts.cls ? " " + opts.cls : ""}`;
  if (opts.button) (e as HTMLButtonElement).type = "button";
  e.setAttribute(opts.button ? "aria-label" : "title", spoken(c)); if (!opts.button) e.setAttribute("role", "img"), e.setAttribute("aria-label", spoken(c));
  const r = document.createElement("span"); r.className = "r"; r.textContent = short(c).slice(0, -1); r.setAttribute("aria-hidden", "true");
  const su = document.createElement("span"); su.className = "s"; su.textContent = short(c).slice(-1); su.setAttribute("aria-hidden", "true");
  e.append(r, su); return e;
}
const back = () => { const e = document.createElement("span"); e.className = "gcard gback"; e.setAttribute("aria-hidden", "true"); return e; };

// Lay a hand out as melds first, then the deadwood.
function groups(cards: number[]) { const L = bestLayout(cards); return { L, gs: [...L.melds.map((m) => ({ meld: true, cards: m })), ...(L.dead.length ? [{ meld: false, cards: L.dead }] : [])] }; }

function renderHand(box: HTMLElement, cards: number[], clickable: boolean) {
  box.innerHTML = ""; const { L, gs } = groups(cards);
  for (const g of gs) {
    const grp = document.createElement("div"); grp.className = "gin-group" + (g.meld ? " meld" : ""); grp.setAttribute("role", "group"); grp.setAttribute("aria-label", g.meld ? "Meld" : `Deadwood, ${g.cards.reduce((a, c) => a + value(c), 0)} points`);
    for (const c of g.cards) {
      const ok = clickable && (knockMode ? canKnockWith(s, c) : canDiscard(s, c));
      const e = cardEl(c, { button: clickable, cls: [c === lastDrawn && s.phase === "discard" ? "new" : "", hint?.card === c ? "hintc" : "", clickable && !ok ? "dim" : ""].filter(Boolean).join(" ") });
      if (clickable) { const b = e as HTMLButtonElement; b.disabled = !ok; b.setAttribute("aria-label", `${spoken(c)}${c === s.took ? ", just taken, can't be thrown back" : ok ? (knockMode ? ", throw and knock" : ", throw") : ""}`); b.onclick = () => human(c); }
      grp.append(e);
    }
    box.append(grp);
  }
  return L;
}

function render() {
  const nm = names(), me = viewer(), op = 1 - me, faceUp = S.mode === "watch" || s.phase === "over";
  $("opp-name").textContent = `${nm[op]}: ${s.hands[op].length} cards${s.turn === op && s.phase !== "over" ? ", to play" : ""}`;
  $("me-name").textContent = `${S.mode === "ai" ? "Your cards" : nm[me] + (S.mode === "friends" ? "'s cards" : "")}${s.turn === me && s.phase !== "over" ? ", to play" : ""}`;
  const opp = $("opp"); if (faceUp) renderHand(opp, s.hands[op], false); else { opp.innerHTML = ""; const row = document.createElement("div"); row.className = "gin-group backs"; for (let i = 0; i < s.hands[op].length; i++) row.append(back()); opp.append(row); opp.setAttribute("aria-label", `${s.hands[op].length} cards, face down`); }
  $("cover").hidden = !covered; $("cover-text").textContent = `${nm[s.turn]}'s turn. Pass the device to ${nm[s.turn]}, then tap below.`;
  const mine = $("me"); let L = null;
  if (covered) { mine.innerHTML = ""; $("dw").textContent = ""; }
  else { L = renderHand(mine, s.hands[me], humanTurn() && s.phase === "discard" && me === s.turn); $("dw").textContent = `Deadwood: ${L.dw}${L.dw <= KNOCK_MAX && s.hands[me].length === 10 ? ", low enough to knock after your next draw" : ""}`; }
  const top = s.pile[s.pile.length - 1], canDraw = humanTurn() && s.phase === "draw" && !busy;
  const pt = $("pile-top"); pt.innerHTML = ""; if (top !== undefined) pt.append(cardEl(top)); else pt.append(Object.assign(document.createElement("span"), { className: "gcard", style: "opacity:.3" }));
  ($("stock") as HTMLButtonElement).disabled = !canDraw; ($("pile") as HTMLButtonElement).disabled = !canDraw || top === undefined;
  $("stock").setAttribute("aria-label", `Stock, ${s.stock.length} cards${canDraw ? ". Draw the top card" : ""}`); $("pile").setAttribute("aria-label", top === undefined ? "Discard pile, empty" : `Discard pile, top card ${spoken(top)}${canDraw ? ". Take it" : ""}`);
  $("stock-n").textContent = `Stock, ${s.stock.length} left`;
  $("stock").classList.toggle("hintc", hint?.pile === "stock"); $("pile").classList.toggle("hintc", hint?.pile === "pile");
  const kn = $("knock") as HTMLButtonElement, canK = humanTurn() && s.phase === "discard" && s.hands[s.turn].some((c) => canKnockWith(s, c));
  kn.hidden = S.mode === "watch"; kn.disabled = !canK && !knockMode; kn.textContent = knockMode ? "Cancel knock" : "Knock";
  ($("hint") as HTMLButtonElement).hidden = S.mode === "watch"; ($("hint") as HTMLButtonElement).disabled = !humanTurn() || busy;
  ($("undo") as HTMLButtonElement).hidden = S.mode !== "ai"; ($("undo") as HTMLButtonElement).disabled = !snap || s.phase === "over" || busy;
  ($("pause") as HTMLButtonElement).hidden = S.mode !== "watch"; $("pause").textContent = paused ? "Resume" : "Pause";
  $("target").textContent = String(s.target);
  $("scores").innerHTML = nm.map((n, i) => `<tr><td class="py-1 pr-3 font-semibold">${n}</td><td class="py-1">${s.scores[i]}</td><td class="py-1">${s.won[i]}</td></tr>`).join("");
  $("log").innerHTML = s.log.map((t) => `<li>${t}</li>`).join(""); const lb = $("log").parentElement!; lb.scrollTop = lb.scrollHeight;
  status(L); overPanel();
}

function status(L: { dw: number } | null) {
  const nm = names(); let t = "";
  if (s.phase === "over") t = "The hand is over.";
  else if (covered) t = `Waiting for ${nm[s.turn]}.`;
  else if (!isHuman(s.turn)) t = paused ? "Paused." : `${nm[s.turn]} is thinking…`;
  else if (s.phase === "draw") t = `${S.mode === "ai" ? "Your" : nm[s.turn] + "'s"} turn: take the top card of the stock or of the discard pile.`;
  else if (knockMode) t = "Choose the card to throw face down. Only cards that leave 10 or less deadwood can be chosen.";
  else t = `Now throw one card.${L && s.hands[s.turn].some((c) => canKnockWith(s, c)) ? " You can knock this turn." : ""}`;
  $("status").textContent = t;
}

function layoutBlock(title: string, melds: number[][], dead: number[], laid: number[] = []) {
  const wrap = document.createElement("div"); wrap.className = "over-hand";
  const h = document.createElement("p"); h.className = "font-semibold"; h.textContent = title; wrap.append(h);
  const row = document.createElement("div"); row.className = "mt-1 flex flex-wrap gap-2";
  for (const m of melds) { const g = document.createElement("div"); g.className = "gin-group meld"; m.forEach((c) => g.append(cardEl(c, { mini: true, cls: laid.includes(c) ? "laid" : "" }))); row.append(g); }
  if (dead.length) { const g = document.createElement("div"); g.className = "gin-group"; dead.forEach((c) => g.append(cardEl(c, { mini: true }))); row.append(g); }
  wrap.append(row); return wrap;
}

function overPanel() {
  const box = $("over"); if (s.phase !== "over" || !s.result) { box.hidden = true; return; }
  box.hidden = false; const r = s.result, nm = names(), H = $("over-hands"); H.innerHTML = "";
  const subj = (p: number) => (S.mode === "ai" && p === 0 ? "You" : nm[p]);
  let title = "", text = "";
  if (r.kind === "draw") { title = "This hand is a draw"; text = "The stock ran down to two cards with no knock, so nobody scores."; }
  else {
    const k = r.knocker, d = 1 - k;
    if (r.kind === "gin") { title = `${subj(k)} went gin`; text = `${subj(k)} scored ${r.points}: ${25} for gin plus ${r.points - 25} points of deadwood left in ${subj(d) === "You" ? "your" : nm[d] + "'s"} hand.`; }
    else if (r.kind === "knock") { title = `${subj(k)} knocked and won the hand`; text = `${subj(k)} knocked with ${r.knock.dw} deadwood. ${subj(d)} ${r.def!.laid.length ? `laid off ${r.def!.laid.map(short).join(" ")} and ` : ""}had ${r.def!.dw} left, so ${subj(k) === "You" ? "you score" : subj(k) + " scores"} the difference, ${r.points}.`; }
    else { title = `${subj(d)} undercut the knock`; text = `${subj(k)} knocked with ${r.knock.dw}, but ${subj(d) === "You" ? "you" : subj(d)} ${r.def!.laid.length ? `laid off ${r.def!.laid.map(short).join(" ")} and ` : ""}had only ${r.def!.dw}. That's an undercut: ${r.points} points, the difference plus 25.`; }
    if (r.def) { H.append(layoutBlock(`${nm[k]} (knocked)${r.def.laid.length ? ". Cards laid off on these melds are outlined in orange" : ""}`, r.def.knockerMelds, r.knock.dead, r.def.laid)); H.append(layoutBlock(nm[d], r.def.defMelds, r.def.defDead)); }
    else { H.append(layoutBlock(`${nm[k]} (gin)`, r.knock.melds, r.knock.dead)); if (r.defLayout) H.append(layoutBlock(nm[d], r.defLayout.melds, r.defLayout.dead)); }
  }
  const next = $("next");
  if (matchOver(s)) { const f = finalTotals(s); title += `. ${subj(f.winner)} won the match!`; text += ` Final totals with bonuses (100 for the match, 25 a hand won${f.shutout ? ", doubled for a shut-out" : ""}): ${nm[0]} ${f.totals[0]}, ${nm[1]} ${f.totals[1]}.`; next.textContent = "Play a new match"; }
  else next.textContent = "Next hand";
  $("over-title").textContent = title; $("over-text").textContent = text;
}

const logTurn = (who: number, took: number, threw: number, knocked: boolean) => {
  const nm = names(); const subj = S.mode === "ai" && who === 0 ? "You" : nm[who];
  s.log.push(`${subj} ${took >= 0 ? `took ${short(took)} from the pile` : "drew from the stock"} and ${knocked ? "knocked, throwing " + short(threw) : "threw " + short(threw)}.`);
};

// A human move: a click on a card throws it (or knocks with it).
function humanDraw(from: "stock" | "pile") {
  if (!humanTurn() || s.phase !== "draw" || busy) return;
  if (S.mode === "ai") snap = JSON.stringify(s);
  lastDrawn = draw(s, from); hint = null; $("hint-box").hidden = true; save(); render();
  const b = document.querySelector<HTMLButtonElement>("#me button.gcard:not(:disabled)"); b?.focus();
}
function human(c: number) {
  if (!humanTurn() || s.phase !== "discard") return;
  const k = knockMode; if (k ? !canKnockWith(s, c) : !canDiscard(s, c)) return;
  const who = s.turn, took = s.took; discard(s, c, k); logTurn(who, took, c, k); knockMode = false; hint = null; lastDrawn = -1; $("hint-box").hidden = true;
  if (s.phase !== "over" && S.mode === "friends") covered = true;
  save(); render(); if (s.phase !== "over") schedule(); else $("next").focus();
}

function delay() { return S.mode === "watch" ? [1400, 700, 250][S.speed] : 650; }
function schedule() {
  const my = ++ticket; if (paused) return;
  if (s.phase === "over") { if (S.mode === "watch" && !matchOver(s)) setTimeout(() => { if (my === ticket && s.phase === "over" && !paused) { nextHand(s); save(); render(); schedule(); } }, delay() * 4); return; }
  if (isHuman(s.turn)) return;
  busy = true; render();
  setTimeout(() => {
    if (my !== ticket || paused) { busy = false; return; }
    const lv = S.mode === "ai" ? S.level : s.turn === 0 ? S.l0 : S.l1, who = s.turn;
    if (s.phase === "draw") { const a = advise(s, who, lv); draw(s, a.take ? "pile" : "stock", who); } lastDrawn = -1; render();
    setTimeout(() => {
      if (my !== ticket) { busy = false; return; }
      const b = advise(s, who, lv), took = s.took; discard(s, b.discard, b.knock); logTurn(who, took, b.discard, b.knock); busy = false; save(); render();
      schedule();
    }, delay());
  }, delay());
}

$("stock").onclick = () => humanDraw("stock");
$("pile").onclick = () => humanDraw("pile");
$("reveal").onclick = () => { covered = false; render(); ($("stock") as HTMLButtonElement).disabled ? null : $("stock").focus(); };
$("knock").onclick = () => { knockMode = !knockMode; render(); };
$("hint").onclick = () => {
  if (!humanTurn()) return; const a = advise(s, s.turn, 2);
  hint = s.phase === "draw" ? { card: -1, pile: a.take ? "pile" : "stock" } : { card: a.discard, pile: "" };
  $("hint-text").textContent = a.why; $("hint-box").hidden = false; render();
};
$("undo").onclick = () => {
  if (!snap || s.phase === "over") return; ++ticket; busy = false;
  const old = JSON.parse(snap) as State, r = rng(seed()); old.stock = shuffled(r, old.stock); s = old; snap = ""; knockMode = false; hint = null; lastDrawn = -1;
  save(); render(); $("status").textContent = "Your turn is undone. The stock was shuffled, so undo can't show you what's coming.";
};
$("pause").onclick = () => { paused = !paused; if (!paused) schedule(); else ++ticket; busy = false; render(); };
$("next").onclick = () => {
  if (matchOver(s)) s = newMatch(seed(), S.target); else nextHand(s);
  snap = ""; knockMode = false; hint = null; lastDrawn = -1; covered = S.mode === "friends"; save(); render(); schedule();
  (covered ? $("reveal") : $("stock")).focus();
};

const form = $("gsetup") as HTMLFormElement;
const showFor = () => { const m = (form.elements.namedItem("mode") as RadioNodeList).value; form.querySelectorAll<HTMLElement>("[data-for]").forEach((e) => (e.hidden = e.dataset.for !== m)); };
form.addEventListener("change", showFor);
form.onsubmit = (e) => {
  e.preventDefault(); const f = new FormData(form);
  S = { mode: f.get("mode") as Mode, level: +f.get("level")!, l0: +f.get("l0")!, l1: +f.get("l1")!, speed: +f.get("speed")!, target: +f.get("target")! };
  ++ticket; busy = false; paused = false; s = newMatch(seed(), S.target); snap = ""; knockMode = false; hint = null; lastDrawn = -1; covered = S.mode === "friends"; $("hint-box").hidden = true;
  save(); render(); schedule(); document.getElementById("table")!.scrollIntoView({ behavior: "smooth", block: "start" });
};
function syncForm() {
  (form.querySelector(`input[name=mode][value=${S.mode}]`) as HTMLInputElement).checked = true;
  for (const k of ["level", "l0", "l1", "speed", "target"] as const) (form.elements.namedItem(k) as HTMLSelectElement).value = String(S[k]);
  showFor();
}

load(); syncForm(); render(); schedule();
