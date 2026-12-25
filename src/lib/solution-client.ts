// Brings solutions to life in the browser: the three tabs, the narrated "video" (Poly explains each step aloud
// with the device's own text-to-speech, the step appearing on screen as it is said), and small function plots.
// Pages that build questions in the browser (tests) call window.PolySolution.html(...) and .mount(...).
import { speak } from "./speech.js";

type Step = { show: string; say: string };
const W = window as any;
const esc = (s: string) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// ---------- Tabs ----------
function tabs(root: HTMLElement) {
  const list = [...root.querySelectorAll<HTMLButtonElement>(":scope > .sol-tabs [role=tab]")];
  const pick = (t: HTMLButtonElement, focus = false) => {
    list.forEach((b) => { const on = b === t; b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1; (root.querySelector("#" + b.getAttribute("aria-controls")) as HTMLElement).hidden = !on; });
    if (focus) t.focus();
    const panel = root.querySelector("#" + t.getAttribute("aria-controls")) as HTMLElement;
    const v = panel.querySelector<HTMLElement>("[data-video]"); if (v && !v.dataset.ready) player(v, panel);
    if (!t.id.endsWith("t2")) root.querySelectorAll<HTMLElement>("[data-video]").forEach((x) => (x as any).__stop?.());
  };
  list.forEach((b, i) => { b.onclick = () => pick(b); b.onkeydown = (e) => { const k = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (k) { e.preventDefault(); pick(list[(i + k + list.length) % list.length], true); } else if (e.key === "Home") pick(list[0], true); else if (e.key === "End") pick(list[list.length - 1], true); }; });
}

// ---------- Voices ----------
let voices: SpeechSynthesisVoice[] = [];
const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
const load = () => { voices = synth ? synth.getVoices().filter((v) => /^en/i.test(v.lang)) : []; };
if (synth) { load(); synth.onvoiceschanged = load; }
function score(v: SpeechSynthesisVoice) { // natural, neural voices first; Indian English first among equals, then British, then American
  let s = 0; const n = v.name;
  if (/natural|neural|online|premium|enhanced|wavenet/i.test(n)) s += 40;
  if (/google/i.test(n)) s += 25;
  if (/samantha|daniel|karen|moira|tessa|serena|rishi|veena|neerja|prabhat|aria|jenny|guy|libby|ryan|sonia/i.test(n)) s += 15;
  if (/en-IN/i.test(v.lang)) s += 8; else if (/en-GB/i.test(v.lang)) s += 5; else if (/en-US/i.test(v.lang)) s += 4;
  if (/espeak|robot|compact|novelty|whisper|bad news|bells|zarvox|trinoids|albert|jester|organ|bubbles|cellos/i.test(n)) s -= 60;
  if (v.localService) s += 1;
  return s;
}
const best = () => { const saved = localStorage.getItem("polyVoice"); return voices.find((v) => v.name === saved) || [...voices].sort((a, b) => score(b) - score(a))[0] || null; };
const sentences = (t: string) => (t.match(/[^.!?]+[.!?]*/g) || [t]).map((s) => s.trim()).filter(Boolean).reduce<string[]>((a, s) => { if (a.length && (a[a.length - 1] + " " + s).length < 180) a[a.length - 1] += " " + s; else a.push(s); return a; }, []);

// ---------- The narrated player ----------
function player(host: HTMLElement, panel: HTMLElement) {
  host.dataset.ready = "1";
  const data: Step[] = JSON.parse(panel.querySelector("script[data-steps]")?.textContent || (host as any).__steps || "[]");
  if (!data.length) { host.innerHTML = '<p class="sv-none">There is no video for this one yet.</p>'; return; }
  host.innerHTML = `
    <div class="sv-stage" tabindex="0" aria-label="Video solution. Space plays or pauses, arrows move between steps.">
      <div class="sv-top"><img src="${W.polyUrl ? W.polyUrl("poly-avatar.svg") : "/poly-avatar.svg"}" alt="" class="sv-ava" width="40" height="40"><span><b>Poly explains</b><small class="sv-count"></small></span><span class="sv-live" aria-hidden="true"><i></i><i></i><i></i></span></div>
      <div class="sv-board" tabindex="0" role="region" aria-label="Solution board"><div class="sv-prev prose max-w-none"></div><div class="sv-now prose max-w-none" aria-live="polite"></div></div>
      <p class="sv-cap"></p>
      <button type="button" class="sv-big" aria-label="Play the video solution"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></button>
    </div>
    <div class="sv-bar">
      <button type="button" class="sv-play" aria-label="Play">▶</button>
      <button type="button" class="sv-back" aria-label="Previous step">⏮</button><button type="button" class="sv-next" aria-label="Next step">⏭</button>
      <div class="sv-track" role="group" aria-label="Steps">${data.map((_, i) => `<button type="button" aria-label="Step ${i + 1}" data-i="${i}"><i></i></button>`).join("")}</div>
      <label class="sv-sel">Speed <select class="sv-rate"><option value="0.8">0.8×</option><option value="0.95" selected>1×</option><option value="1.15">1.2×</option><option value="1.35">1.4×</option></select></label>
      <label class="sv-sel sv-vl">Voice <select class="sv-voice"></select></label>
      <button type="button" class="sv-cc" aria-pressed="true" aria-label="CC: captions">CC</button>
      <button type="button" class="sv-fs" aria-label="Full screen">⛶</button>
    </div>
    <p class="sv-note"></p>`;
  const $ = <T extends HTMLElement>(s: string) => host.querySelector(s) as T;
  const stage = $(".sv-stage"), now = $(".sv-now"), prev = $(".sv-prev"), cap = $(".sv-cap"), count = $(".sv-count"), play = $(".sv-play"), big = $(".sv-big"), note = $(".sv-note");
  const rate = $<HTMLSelectElement>(".sv-rate"), voiceSel = $<HTMLSelectElement>(".sv-voice"), dots = [...host.querySelectorAll<HTMLButtonElement>(".sv-track button")];
  rate.value = localStorage.getItem("polyRate") || "0.95";
  const fillVoices = () => { voiceSel.innerHTML = voices.length ? [...voices].sort((a, b) => score(b) - score(a)).map((v) => `<option value="${esc(v.name)}">${esc(v.name.replace(/Microsoft |Google /, ""))} (${esc(v.lang)})</option>`).join("") : '<option value="">Captions only</option>'; const b = best(); if (b) voiceSel.value = b.name; };
  fillVoices(); if (synth) synth.addEventListener?.("voiceschanged", fillVoices);
  note.textContent = synth ? "The voice is your device's own text-to-speech. Choose another under Voice; natural voices sound most human." : "This browser can't speak, so the steps play with captions.";
  let i = 0, part = 0, on = false, timer = 0, run = 0;
  const show = (k: number) => {
    i = Math.max(0, Math.min(data.length - 1, k)); part = 0;
    prev.innerHTML = i > 0 ? data[i - 1].show : ""; now.innerHTML = data[i].show;
    now.classList.remove("sv-in"); void now.offsetWidth; now.classList.add("sv-in");
    count.textContent = `Step ${i + 1} of ${data.length}`; cap.textContent = data[i].say;
    dots.forEach((d, j) => { d.classList.toggle("done", j < i); d.classList.toggle("on", j === i); d.setAttribute("aria-current", j === i ? "step" : "false"); });
    host.querySelectorAll(".sv-board .katex-display").forEach((x) => ((x as HTMLElement).style.overflowX = "auto"));
  };
  const stop = () => { on = false; run++; clearTimeout(timer); synth?.cancel(); stage.classList.remove("talking"); play.textContent = "▶"; play.setAttribute("aria-label", "Play"); big.hidden = false; };
  const say = () => {
    const my = ++run; const bits = sentences(data[i].say);
    const next = () => { if (my !== run) return; if (i < data.length - 1) { show(i + 1); say(); } else { stop(); cap.textContent = "That's it. Replay any step, or switch to the text solution."; } };
    const speakPart = () => {
      if (my !== run || !on) return;
      if (part >= bits.length) { stage.classList.remove("talking"); timer = window.setTimeout(next, 450); return; }
      const t = bits[part];
      if (!synth || !voices.length) { stage.classList.add("talking"); timer = window.setTimeout(() => { part++; speakPart(); }, Math.max(1600, t.split(/\s+/).length * 330 / +rate.value)); return; }
      const u = new SpeechSynthesisUtterance(t); const v = voices.find((x) => x.name === voiceSel.value) || best(); if (v) { u.voice = v; u.lang = v.lang; }
      u.rate = +rate.value; u.pitch = 1;
      u.onstart = () => stage.classList.add("talking");
      u.onend = () => { if (my !== run) return; part++; timer = window.setTimeout(speakPart, 120); };
      u.onerror = () => { if (my !== run) return; part++; speakPart(); };
      synth.speak(u);
    };
    speakPart();
  };
  const go = () => { if (on) return stop(); on = true; big.hidden = true; play.textContent = "❚❚"; play.setAttribute("aria-label", "Pause"); if (i === data.length - 1 && part >= 1) show(0); synth?.cancel(); say(); };
  play.onclick = go; big.onclick = go;
  $(".sv-next").onclick = () => { const was = on; stop(); show(i + 1); if (was) go(); };
  $(".sv-back").onclick = () => { const was = on; stop(); show(i - 1); if (was) go(); };
  dots.forEach((d) => (d.onclick = () => { const was = on; stop(); show(+d.dataset.i!); if (was) go(); }));
  rate.onchange = () => { localStorage.setItem("polyRate", rate.value); if (on) { stop(); go(); } };
  voiceSel.onchange = () => { localStorage.setItem("polyVoice", voiceSel.value); if (on) { stop(); go(); } };
  const cc = $(".sv-cc"); cc.onclick = () => { const v = cc.getAttribute("aria-pressed") !== "true"; cc.setAttribute("aria-pressed", String(v)); cap.hidden = !v; };
  $(".sv-fs").onclick = () => (document.fullscreenElement ? document.exitFullscreen() : host.requestFullscreen?.());
  stage.onkeydown = (e) => { if (e.key === " " || e.key === "k") { e.preventDefault(); go(); } else if (e.key === "ArrowRight") { e.preventDefault(); $(".sv-next").click(); } else if (e.key === "ArrowLeft") { e.preventDefault(); $(".sv-back").click(); } };
  (host as any).__stop = stop;
  document.addEventListener("visibilitychange", () => { if (document.hidden && on) stop(); });
  show(0);
}

// ---------- Plots ----------
const COLORS = ["#ff6f52", "#4d6bff", "#08807c", "#a35f00", "#7440c4"];
function plot(fig: HTMLElement) {
  const p = JSON.parse(fig.dataset.plot!), [x0, x1] = p.x, [y0, y1] = p.y, w = 640, h = 300, X = (x: number) => ((x - x0) / (x1 - x0)) * w, Y = (y: number) => h - ((y - y0) / (y1 - y0)) * h;
  let svg = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(p.note || "Graph")}" class="sol-svg">`;
  if (y0 < 0 && y1 > 0) svg += `<line x1="0" x2="${w}" y1="${Y(0)}" y2="${Y(0)}" class="ax"/>`;
  if (x0 < 0 && x1 > 0) svg += `<line y1="0" y2="${h}" x1="${X(0)}" x2="${X(0)}" class="ax"/>`;
  p.fns.forEach((f: any, k: number) => { const fn = new Function("x", "return " + f.f) as (x: number) => number; let d = ""; for (let j = 0; j <= 600; j++) { const x = x0 + ((x1 - x0) * j) / 600, y = fn(x); if (!isFinite(y)) continue; const yy = Math.max(-20, Math.min(h + 20, Y(y))); d += (d ? "L" : "M") + X(x).toFixed(1) + " " + yy.toFixed(1); } svg += `<path d="${d}" fill="none" stroke="${COLORS[k % 5]}" stroke-width="2.4" stroke-linejoin="round"/>`; });
  svg += "</svg>";
  const legend = `<ul class="sol-legend">${p.fns.map((f: any, k: number) => `<li><i style="background:${COLORS[k % 5]}"></i>${esc(f.label || f.f)}</li>`).join("")}</ul>`;
  fig.insertAdjacentHTML("afterbegin", svg + legend);
}

// ---------- For pages that build questions in the browser ----------
let uid = 0;
/** Steps from a plain explanation: the question, then one scene per sentence group, then the answer. */
function autoSteps(question: string, explain: string, answer: string, showMd: (s: string) => string): Step[] {
  const parts = explain.split(/\n\s*\n|\n(?=\d+\.\s|[-•]\s)|(?<=[.!?])\s+(?=[A-Z(])/).map((s) => s.trim()).filter(Boolean);
  const merged: string[] = []; parts.forEach((s) => { if (merged.length && merged[merged.length - 1].length < 70) merged[merged.length - 1] += " " + s; else merged.push(s); });
  return [{ show: showMd(question), say: "Let's look at this one. " + speak(question) }, ...merged.map((s, k) => ({ show: showMd(s), say: (k ? ["", "Next, ", "Now, ", "So, "][k % 4] : "") + speak(s) })), answer ? { show: `<p class="sol-final">${esc(answer)}</p>`, say: "So the answer is " + speak(answer) + "." } : { show: `<p class="sol-final">That's the answer.</p>`, say: "And that's how I'd answer it. Now try saying it in your own words." }];
}
async function html(d: { question: string; answer: string; explain: string; refs?: [string, string][]; note?: string; textHtml?: string; label?: string }) {
  const M = W.Poly && W.Poly.markdown ? (s: string) => W.Poly.markdown(s) : async (s: string) => `<p>${esc(s)}</p>`;
  const id = "solc" + ++uid, body = d.textHtml ?? (await M(d.explain)), qh = await M(d.question), cache = new Map<string, string>();
  const parts = d.explain.split(/\n\s*\n|\n(?=\d+\.\s|[-•]\s)|(?<=[.!?])\s+(?=[A-Z(])/).map((s) => s.trim()).filter(Boolean);
  await Promise.all(parts.map(async (s) => cache.set(s, await M(s))));
  const steps = autoSteps(d.question, d.explain, d.answer, (s) => (s === d.question ? qh : cache.get(s) || `<p>${esc(s)}</p>`));
  const refs = (d.refs || []).map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a><span>${esc(new URL(u).hostname.replace(/^www\./, ""))}</span></li>`).join("");
  return `<div class="sol" data-sol id="${id}"><div class="sol-head"><a class="sol-by" href="${W.polyUrl ? W.polyUrl("poly/") : "/poly/"}"><img src="${W.polyUrl ? W.polyUrl("poly-avatar.svg") : "/poly-avatar.svg"}" alt="" width="32" height="32"><span><b>Poly</b> <span class="sol-tick" aria-label="verified">✓</span><small>Polymath solutions</small></span></a>${d.answer ? `<p class="sol-ans"><span>Answer</span> <b>${esc(d.answer)}</b></p>` : ""}</div>
    <div class="sol-tabs" role="tablist" aria-label="Solution"><button type="button" role="tab" id="${id}-t1" aria-controls="${id}-p1" aria-selected="true">Text solution</button><button type="button" role="tab" id="${id}-t2" aria-controls="${id}-p2" aria-selected="false" tabindex="-1">Video solution</button><button type="button" role="tab" id="${id}-t3" aria-controls="${id}-p3" aria-selected="false" tabindex="-1">Sources</button></div>
    <div class="sol-panel" role="tabpanel" id="${id}-p1" aria-labelledby="${id}-t1" tabindex="0"><section class="sol-method"><h3 class="sol-h"><span class="sol-mi">Step by step</span>${esc(d.label ?? (d.answer ? "Why " + d.answer : "The answer"))}</h3><div class="prose max-w-none dark:prose-invert">${body}</div></section>${d.note ? `<p class="sol-small">${esc(d.note)}</p>` : ""}</div>
    <div class="sol-panel" role="tabpanel" id="${id}-p2" aria-labelledby="${id}-t2" tabindex="0" hidden><div class="sv" data-video></div><script type="application/json" data-steps>${JSON.stringify(steps).replace(/</g, "\\u003c")}</script></div>
    <div class="sol-panel" role="tabpanel" id="${id}-p3" aria-labelledby="${id}-t3" tabindex="0" hidden><ul class="sol-refs">${refs}</ul><p class="sol-small">Written by Poly. Spotted a mistake? <a class="link" href="${W.polyUrl ? W.polyUrl("feedback/") : "/feedback/"}">Tell us</a>.</p></div></div>`;
}
function mount(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>("[data-sol]:not([data-on])").forEach((s) => { s.dataset.on = "1"; tabs(s); });
  root.querySelectorAll<HTMLElement>("figure[data-plot]:not([data-on])").forEach((f) => { f.dataset.on = "1"; try { plot(f); } catch { /* a bad plot shouldn't stop the page */ } });
  // a closed "Show solution" stops its video
  root.querySelectorAll<HTMLDetailsElement>("details[data-sol-wrap]:not([data-on])").forEach((d) => { d.dataset.on = "1"; d.addEventListener("toggle", () => { if (!d.open) d.querySelectorAll<HTMLElement>("[data-video]").forEach((v) => (v as any).__stop?.()); }); });
}
W.PolySolution = { html, mount };
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => mount()); else mount();
