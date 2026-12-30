/* Ask Poly: the site's assistant.
   Facts that change (who holds an office, a population, the weather) are always looked up live, never remembered.
   Everything else goes to the best engine available:
   1. A chat model on the visitor's own device: Chrome's built-in one where the browser has it, or an opt-in download.
   2. The site's hosted open-weight model (AI.host in src/consts.ts, server/ask-poly), while its free daily allowance lasts.
   3. Claude, only when this page is opened inside Claude and the visitor agrees.
   4. Instant answers: the site's own articles, notes, formulas and tests, then poly-live.js (Wikipedia, Wikidata,
      Wiktionary, Stack Overflow, Open-Meteo). Always works, and needs no key, account or server. */
window.PolyChat = (function () {
  const { esc, store, copy, toast } = window.Poly;
  const CDN = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2";
  const MODELS = window.PolyModels || [];
  const HOST = window.PolyHost || null; // { url, name }
  let liveP = null;
  const liveLib = () => window.PolyLive ? Promise.resolve(window.PolyLive) : liveP || (liveP = new Promise((ok, no) => { const s = document.createElement("script"); s.src = polyUrl("poly-live.js"); s.onload = () => ok(window.PolyLive); s.onerror = () => { liveP = null; no(new Error("live")); }; document.head.appendChild(s); }));
  const MAX = 20;
  let chats = store.get("polyChats", []), chat = null, view = null, busy = false, stopFn = null, sample = null;
  const M = { state: "off", w: null, id: null, pct: 0, text: "", dev: "", seq: 0, cb: {} };
  const newChat = () => ({ id: Date.now().toString(36), title: "", t: Date.now(), msgs: [] });
  function save() { if (!chat.msgs.length) return; chat.t = Date.now(); chats = [chat, ...chats.filter((c) => c.id !== chat.id)].slice(0, MAX); if (!store.set("polyChats", chats)) { chats = chats.slice(0, 5); store.set("polyChats", chats); } }

  /* ---------- on-device model ---------- */
  let gpuP = null;
  const gpu = () => gpuP || (gpuP = (async () => { try { if (!navigator.gpu) return null; const a = await navigator.gpu.requestAdapter(); return a ? { f16: a.features.has("shader-f16") } : null; } catch (e) { return null; } })());
  // Chrome and Edge on a capable computer carry a model of their own, which any page may ask.
  const LANG = { expectedInputs: [{ type: "text", languages: ["en"] }], expectedOutputs: [{ type: "text", languages: ["en"] }] };
  let chromeP = null;
  const chromeAI = () => chromeP || (chromeP = (async () => { try { if (!("LanguageModel" in window)) return "unavailable"; return await window.LanguageModel.availability(LANG); } catch (e) { return "unavailable"; } })());
  const CHROME = { id: "browser", name: "Your browser's own AI", mb: 0, device: "browser" };
  async function options() { const g = await gpu(), c = await chromeAI(); return (c === "available" ? [CHROME] : []).concat(MODELS, c === "downloadable" || c === "downloading" ? [CHROME] : []).filter((m) => m === CHROME || (m.device === "webgpu" ? g && (!m.f16 || g.f16) : true)); }
  const pick = async () => { const o = await options(), want = store.get("polyModel", null); return o.find((m) => m.id === want) || o[0]; };
  const canModel = () => !window.__flat && typeof Worker !== "undefined" && MODELS.length > 0;
  async function tryBrowser() { // downloads the browser's model the first time, with the browser's own rules on size
    const ctl = new AbortController(); M.pending = { cancel: () => ctl.abort() };
    try { const s = await window.LanguageModel.create(Object.assign({ signal: ctl.signal, monitor: (m) => m.addEventListener("downloadprogress", (e) => { M.pct = Math.min(99, Math.round((e.loaded / (e.total || 1)) * 100)); M.text = M.pct + "%"; paintModel(); }) }, LANG)); s.destroy(); return { terminate() {}, postMessage() {} }; }
    catch (e) { throw ctl.signal.aborted ? new Error("cancelled") : e; }
  }
  function tryLoad(m) {
    if (m === CHROME) return tryBrowser();
    return new Promise((ok, no) => {
      let w; try { w = new Worker(polyUrl("poly-worker.js"), { type: "module" }); } catch (e) { return no(e); }
      let last = Date.now(); const dog = setInterval(() => { if (Date.now() - last > 90000) { fail(new Error("The download stalled")); } }, 5000);
      const fail = (e) => { clearInterval(dog); w.terminate(); no(e); };
      w.onerror = (e) => fail(new Error(e.message || "The worker could not start"));
      w.onmessage = (e) => {
        const d = e.data; last = Date.now();
        if (d.t === "progress") { M.pct = d.b > 5e6 ? Math.min(99, Math.round((d.a / d.b) * 100)) : 0; M.text = d.b > 5e6 ? Math.round(d.a / 1e6) + " of " + Math.round(d.b / 1e6) + " MB" : "Starting"; if (M.pct === 99) M.text = "Preparing the model"; paintModel(); }
        else if (d.t === "ready") { clearInterval(dog); ok(w); }
        else if (d.t === "error" && d.id == null) fail(new Error(d.m));
        else if (d.id != null && M.cb[d.id]) M.cb[d.id](d);
      };
      M.pending = { w, cancel: () => fail(new Error("cancelled")) };
      w.postMessage({ t: "load", cdn: CDN, model: m.id, device: m.device, dtype: m.dtype });
    });
  }
  async function loadModel(id) {
    if (M.state === "loading" || (M.state === "ready" && (!id || id === M.id))) return M.state === "ready";
    if (M.w) { M.w.terminate(); M.w = null; }
    if (id) store.set("polyModel", id);
    const first = await pick(); if (!first) return false;
    // Fall back from the chosen model to the smallest CPU one, each in a clean worker.
    const queue = [first, ...(await options()).filter((m) => m.device === "wasm" && m.id !== first.id)];
    M.state = "loading"; M.pct = 0; M.text = "Starting"; M.err = "";
    for (const m of queue) {
      M.id = m.id; M.name = m.name; M.dev = m.device; paintModel();
      try { M.w = await tryLoad(m); M.state = "ready"; M.m = m; store.set("polyModelOn", true); paintModel(); return true; }
      catch (e) { console.warn("Poly: " + m.id + " did not load:", e.message); M.err = e.message; if (e.message === "cancelled") break; }
    }
    M.state = M.err === "cancelled" ? "off" : "failed"; paintModel(); return false;
  }
  async function runBrowser(messages, onText) {
    const ctl = new AbortController(); stopFn = () => ctl.abort(); let out = "", s = null;
    try {
      s = await window.LanguageModel.create(Object.assign({ initialPrompts: messages.slice(0, -1), signal: ctl.signal }, LANG));
      const r = s.promptStreaming(messages[messages.length - 1].content, { signal: ctl.signal }).getReader();
      for (;;) { const { done, value } = await r.read(); if (done) break; out += value; onText(out); }
    } catch (e) { if (!ctl.signal.aborted) throw e; } finally { s && s.destroy(); }
    return out.trim() || "Stopped.";
  }
  function runModel(messages, onText) {
    if (M.dev === "browser") return runBrowser(messages, onText);
    return new Promise((ok, no) => {
      const id = ++M.seq; let out = "", raw = "";
      stopFn = () => M.w && M.w.postMessage({ t: "stop" });
      M.cb[id] = (d) => {
        if (d.t === "token") { raw += d.x; out = raw.replace(/<think>[\s\S]*?(<\/think>|$)/g, "").replace(/^\s+/, ""); onText(out); }
        else { delete M.cb[id]; d.t === "done" ? ok(out.trim()) : no(new Error(d.m)); }
      };
      M.w.postMessage({ t: "gen", id, messages, opts: { max_new_tokens: M.dev === "webgpu" ? 600 : 260, do_sample: true, temperature: 0.4, top_p: 0.9, repetition_penalty: 1.08, tokenizer_encode_kwargs: { enable_thinking: false } } });
    });
  }

  /* ---------- the site's hosted model ---------- */
  // Free, with a daily allowance shared by all readers. When it's spent the server says so and Poly carries on without it until midnight UTC.
  const hostUp = () => !!HOST && !!HOST.url && navigator.onLine !== false && !store.get("polyHostOff", false) && Date.now() > store.get("polyHostBack", 0);
  async function runHost(messages, onText) {
    const ctl = new AbortController(); stopFn = () => ctl.abort(); let out = "", dog = setTimeout(() => ctl.abort("slow"), 25000);
    const clean = (t) => t.replace(/<think>[\s\S]*?(<\/think>|$)/g, "").replace(/^\s+/, "");
    try {
      const r = await fetch(HOST.url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages }), signal: ctl.signal });
      if (r.status === 429) { const j = await r.json().catch(() => ({})); store.set("polyHostBack", j.daily ? new Date().setUTCHours(24, 1, 0, 0) : Date.now() + 60000); throw Object.assign(new Error("limit"), { daily: !!j.daily, limit: true }); }
      if (!r.ok || !r.body) throw new Error("host " + r.status);
      const rd = r.body.pipeThrough(new TextDecoderStream()).getReader(); let buf = "";
      for (;;) {
        const { done, value } = await rd.read(); if (done) break; buf += value; const lines = buf.split("\n"); buf = lines.pop();
        for (const l of lines) { const d = l.replace(/^data:\s*/, "").trim(); if (!d || d === "[DONE]" || l.indexOf("data:") !== 0) continue; try { const j = JSON.parse(d), c = j.choices && j.choices[0], x = c ? (c.delta && c.delta.content) || "" : j.response || ""; if (x) { clearTimeout(dog); out += x; onText(clean(out)); } } catch (e) {} }
      }
    } catch (e) { if (e.limit || !ctl.signal.aborted || (ctl.signal.reason === "slow" && !out)) throw e; } finally { clearTimeout(dog); }
    out = clean(out).trim(); if (!out && !ctl.signal.aborted) throw new Error("empty"); return out || "Stopped.";
  }

  /* ---------- small tools ---------- */
  // Arithmetic with a real parser; never eval().
  function calc(src) {
    let s = src.toLowerCase().replace(/^(what('?s| is)|calculate|compute|evaluate|solve|how much is)\s+/, "").replace(/[=?]+\s*$/, "").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/(\d),(?=\d{2,3}(\D|$))/g, "$1").replace(/\bsquared\b/g, "^2").replace(/\bcubed\b/g, "^3").replace(/(\d+(?:\.\d+)?)\s*%\s*of\s*/g, "($1/100)*").replace(/\bsquare root of\b/g, "sqrt").replace(/\b(times|multiplied by)\b/g, "*").replace(/\bdivided by\b/g, "/").replace(/\bplus\b/g, "+").replace(/\bminus\b/g, "-").replace(/\bto the power( of)?\b/g, "^").replace(/(\d)\s*lakhs?\b/g, "$1*100000").replace(/(\d)\s*crores?\b/g, "$1*10000000").replace(/\s+(is|in|equals?)\s+(how (many|much)|numbers?|figures)\s*$/, "").replace(/√/g, "sqrt").replace(/π/g, "pi").replace(/\*\*/g, "^").trim();
    if (!/\d|pi/.test(s) || !/[-+*/^!%]|sqrt|sin|cos|tan|ln|log/.test(s)) return null;
    const T = s.match(/\d+(?:\.\d+)?(?:e[+-]?\d+)?|[a-z]+|[-+*/^()!%]|\S/g); let i = 0;
    const F = { sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, log: Math.log10, exp: Math.exp, abs: Math.abs };
    const bad = () => { throw 0; };
    function E() { let v = Tm(); while (T[i] === "+" || T[i] === "-") v = T[i++] === "+" ? v + Tm() : v - Tm(); return v; }
    function Tm() { let v = U(); for (;;) { if (T[i] === "*") { i++; v *= U(); } else if (T[i] === "/") { i++; v /= U(); } else if (T[i] === "(" ) v *= U(); else return v; } }
    function U() { if (T[i] === "-") { i++; return -U(); } if (T[i] === "+") { i++; return U(); } return P(); }
    function P() { let v = A(); while (T[i] === "!" || T[i] === "%") { if (T[i++] === "%") v /= 100; else { if (v < 0 || v > 170 || v % 1) bad(); let r = 1; for (let k = 2; k <= v; k++) r *= k; v = r; } } if (T[i] === "^") { i++; v = Math.pow(v, U()); } return v; }
    function A() { const t = T[i++]; if (t === undefined) bad(); if (/^\d/.test(t)) return +t; if (t === "(") { const v = E(); if (T[i++] !== ")") bad(); return v; } if (t === "pi") return Math.PI; if (t === "e") return Math.E; if (F[t]) return F[t](T[i] === "(" ? (i++, ((v) => (T[i++] === ")" ? v : bad()))(E())) : U()); bad(); }
    try { const v = E(); if (i !== T.length || !isFinite(v)) return null; return { expr: s, v: Math.abs(v) >= 1e15 || (v && Math.abs(v) < 1e-6) ? v.toExponential(6) : String(+v.toPrecision(12)).replace(/^(-?\d+)/, (m) => Number(m).toLocaleString("en-IN")) }; } catch (e) { return null; }
  }
  const day = (s) => new Date(s + "T00:00:00"), nice = (d) => d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  function examAnswer(q, exams) {
    if (!/\b(when|date|dates|days|deadline|last date|countdown|next exam|how long|schedule|apply)\b/i.test(q)) return null;
    const lq = q.toLowerCase(), now = new Date().setHours(0, 0, 0, 0);
    const key = [["gate", /\bgate\b/], ["jee advanced", /advanced/], ["jee main", /\bjee\b|\bmains?\b/], ["neet", /\bneet\b/], ["upsc", /\bupsc\b|civil serv|\bcse\b/], ["isi", /\bisi\b/], ["tifr", /\btifr\b/], ["cmi", /\bcmi\b/], ["nbhm", /\bnbhm\b|\bimsc\b/], ["iiser", /\biiser\b|\biat\b/], ["nest", /\bnest\b/], ["jam", /\bjam\b/], ["csir", /csir|\bnet\b/], ["cmat", /cmat/], ["bitsat", /bitsat/], ["jest", /\bjest\b/], ["cat", /\bcat\b/], ["gre", /\bgre\b/]].find(([, r]) => r.test(lq));
    let rows = exams.filter((e) => e.date && day(e.date) >= now - 0);
    if (key) { rows = exams.filter((e) => e.name.toLowerCase().replace(/[()]/g, "").split(/\s+/).join(" ").includes(key[0])); if (key[0] === "jee main" && /\bjee\b/.test(lq) && !/main/.test(lq)) rows = exams.filter((e) => /jee/i.test(e.name)); } else if (!/exam/.test(lq)) return null; else rows = rows.filter((e) => e.firm).slice(0, 4);
    if (!rows.length) return null;
    return { text: rows.map((e) => { if (!e.date) return "**" + e.name + "** runs all year, so you choose the date."; const d = Math.round((day(e.date) - now) / 864e5); if (!e.firm) return "**" + e.name + "**: the date isn't announced yet. Going by past years, expect it around " + day(e.date).toLocaleDateString("en-IN", { month: "long", year: "numeric" }) + "."; return "**" + e.name + "** (" + e.org + ") starts on **" + nice(day(e.date)) + "**" + (d > 0 ? ", " + d + (d === 1 ? " day" : " days") + " from now" : d === 0 ? ", which is today" : ". It has already started or finished") + "." + (e.start && e.end && day(e.end) >= now ? " Applications run from " + nice(day(e.start)) + " to " + nice(day(e.end)) + "." : ""); }).join("\n\n") + "\n\nOrganisers do change dates, so confirm on the official site.", src: [["Exam dates", "exam-alerts/"]] };
  }
  // Someone who may be in danger gets people to talk to, whatever engine is on.
  const CRISIS = /\b(kill(ing)? myself|end(ing)? my (own )?life|suicid(e|al)|want to die|wanna die|don'?t want to (live|be alive)|hurt(ing)? myself|harm(ing)? myself|self[- ]harm|better off dead|no reason to live)\b/i, ABOUT = /^(what|define|explain|who|when|why (do|is|are|does)|how (many|common)|tell me about)\b(?!.*\b(i|me|my|myself)\b)/i;
  const HELP = "I'm really sorry you're carrying this. You deserve to talk to someone who can be there with you now.\n\n- **In India**, call Tele MANAS on **14416**, free, at any hour.\n- **Elsewhere**, call your local emergency number or crisis line.\n- If you can, tell someone near you and stay with them.\n\nAre you safe right now? Are you thinking about ending your life?";
  // Without a chat model, a remark about the reader or Poly gets a straight answer, not a search.
  const CHAT = [
    [/^who am i\b|^(do you know|what('?s| is)|tell me) (who i am|my name|about me)\b/i, "I can't see who you are. Chats stay on your device, and I'm not told your name. Tell me what you're studying and I can point you to the right lessons or quiz you."],
    [/^(are you|will you|do you|can you|would you)\b.*\b(human|real|alive|feel|feelings|sleep|eat|love|like me|friend|marry|conscious|remember me)\b/i, "I'm software, so no, but I'm glad to help you learn. What shall we look at?"],
    [/^(you('?re| are)|this (is|bot is)|ur|poly is)\b.*\b(bad|useless|stupid|dumb|wrong|not (good|working|helpful)|terrible|worst|idiot)\b/i, "Sorry that wasn't useful. Tell me what you were looking for, in a few more words, and I'll try again."],
    [/^(i('?m| am| feel)|feeling)\b.*\b(sad|tired|stressed|anxious|worried|lonely|depressed|upset|scared|nervous|demotivated|failing|failed|low|overwhelmed)\b/i, "That sounds hard, and I'm sorry. A short break, a glass of water and one small task can make a day feel lighter. If it's been like this for a while, please talk to someone you trust. If studying is part of it, tell me the subject and we'll take one small piece."],
    [/^(i('?m| am)) bored\b|^(entertain me|something (fun|interesting)|tell me something( interesting| new| fun)?)\b/i, "Try the 3D lab, a round in the arcade, or say **quiz me on physics**. Or ask me why the sky is blue."],
    [/^(i('?m| am)|my name is|this is)\s+[a-z .]{2,30}$/i, "Nice to meet you! What would you like to learn today?"],
  ];
  const chatty = (q) => { const t = q.trim().replace(/[?!.\s]+$/, ""), r = CHAT.find(([x]) => x.test(t)); return r ? r[1] : /\b(i|me|my|mine|myself)\b/i.test(t) && !/\b(how|what|where|when|which|why) (do|can|should|to|does|is|are|would|did) i\b|\b(explain|tell|show|teach|give|help|write|quiz|ask|test|find|solve)( to)? me\b|\bto me$|\b(code|program|error|exception|query|exam|test|syllabus|rank|score|marks|maths?|physics|chemistry|study|preparing|learn)\b|\bhelp me (with|under|solve|learn)/i.test(t) && t.split(/\s+/).length <= 12 && !/\d/.test(t) ? "I'm better with questions about the world than about you, since I can't see anything about you. Ask me about a subject, a fact, some code or this site." : null; };
  const SMALL = [
    [/^(hi+|hey+|hello+|yo|hola|namaste|namaskar|good (morning|afternoon|evening))\b[\s!.,]*(poly|there)?[\s!.,]*$/i, () => "Hello! What would you like to understand today? You can ask about anything on the site, do a sum, check an exam date, or say **quiz me**."],
    [/^(how are you|how('?s| is) it going|what'?s up|sup)\b.*$/i, () => "Doing well, and ready to help. What are you working on?"],
    [/^(thanks?|thank you|thx|ty|great|awesome|nice|cool|perfect|ok(ay)?|got it)\b[\s\w!.,]{0,20}$/i, () => "Glad that helped. Anything else?"],
    [/^(tell me|say|do you know|give me|another|one more)?\s*(an?|some)?\s*(good |funny |maths? |science )*jokes?\b[\s!.?]*$/i, () => { const J = ["Why was the equals sign so humble? It knew it wasn't less than or greater than anyone else.", "There are 10 kinds of people: those who understand binary and those who don't.", "A photon checks into a hotel. “Any luggage?” “No, I'm travelling light.”", "Why do programmers mix up Halloween and Christmas? Because Oct 31 equals Dec 25.", "Parallel lines have so much in common. It's a shame they'll never meet."]; return J[Math.floor(Math.random() * J.length)]; }],
    [/^(bye|goodbye|see you|good night)\b.*$/i, () => "Goodbye, and good luck with your studies."],
    [/^(who|what) are you\b|^what('?s| is) your name|are you (an? )?(ai|bot|human|robot|chatgpt)/i, () => "I'm Poly, Polymath's assistant. I'm software, not a person. " + (M.state === "ready" ? "Right now I'm answering with " + M.name + ", an open-weight model running on your device." : hostUp() ? "I use " + HOST.name + ", an open-weight model, with this site's articles and live look-ups, and I link to my sources." : "I answer from this site's articles, notes, formulas and tests, and look other things up on Wikipedia, Wikidata and Stack Overflow. I link to where each answer came from.")],
    [/^(help( me)?$|what can you do|how do(es)? (this|you) work)/i, () => "Here's what I can do:\n\n- **Answer** general questions, like “who is the president of the USA” or “why is the sky blue”\n- **Explain** anything covered on the site, with links to read more\n- **Help with code**, like “reverse a list in Python”\n- **Look up** formulas, definitions and exam dates\n- **Quiz you**: say “quiz me on GATE” or “quiz me on physics”\n- **Calculate**, like “18% of 2400” or “sqrt(2)*10”\n- **Summarise** an article by its title"],
    [/who (made|built|created|runs|owns) (you|this|polymath|the site)|who is ankit/i, () => ({ text: "Polymath was built by **Ankit Gupta**, an alumnus of the Indian Statistical Institute, Kolkata. He also built the apps listed under Projects.", src: [["About", "about/"], ["Projects", "projects/"]] })],
  ];
  async function quizCard(q) {
    if (!/\b(quiz|test) me\b|\bask me (a|some)\b.*question|^(another|next)( one| question)?[.!]?$/i.test(q)) return null;
    const ix = await PolySearch.ready(), lq = q.toLowerCase(), again = /^(another|next)/i.test(q.trim()), last = again && [...chat.msgs].reverse().find((m) => m.quiz);
    if (again && !last) return null;
    const topic = again ? last.topic : lq.replace(/.*\b(quiz me|test me|question)\b( on| about| in| from)?/, "").replace(/[^a-z0-9 /&-]/g, "").trim();
    const pool = !topic ? ix.quiz : ix.quiz.filter((r) => topic.split(/\s+/).some((w) => w.length > 1 && (r[0].replace("-", " ") + " " + r[1] + " " + r[2]).toLowerCase().includes(w.replace(/s$/, ""))));
    const from = pool.length ? pool : ix.quiz, r = from[Math.floor(Math.random() * from.length)];
    return { text: (topic && !pool.length ? "I don't have questions on “" + topic + "”, so here's one from the full set.\n\n" : "") + r[3], quiz: { o: r[4], a: r[5], e: r[6] }, topic: pool.length ? topic : "" };
  }

  /* ---------- algebra, calculus and units, with math.js ---------- */
  let mathP = null;
  const mathLib = () => mathP || (mathP = import(new URL(polyUrl("vendor/run/jslibs.main.js"), location.href).href).then((m) => m.libs.mathjs).catch((e) => { mathP = null; throw e; }));
  const TEX = (e) => { try { return e.toTex({ parenthesis: "auto" }); } catch (x) { return String(e); } };
  const tidyMath = (s) => s.replace(/²/g, "^2").replace(/³/g, "^3").replace(/×|·/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/\*\*/g, "^").replace(/√/g, "sqrt").replace(/π/g, "pi").replace(/\bln\b/g, "log").replace(/\b(sin|cos|tan|log|exp|sqrt)\s+([a-z0-9]+)\b/gi, "$1($2)").replace(/([a-z0-9)])\s*(?=\()/gi, (m, a, i, all) => (/(sin|cos|tan|log|exp|sqrt|abs)$/.test(all.slice(0, i + 1)) ? a : /[a-z]/i.test(a) && !/[^a-z]?[a-z]$/i.test(all.slice(0, i + 1)) ? a : a + "*")).trim();
  const num = (v) => String(+(+v).toPrecision(10));
  async function mathAnswer(q) {
    const s = q.trim().replace(/[?.\s]+$/, "").replace(/^(please |can you |could you )+/i, "");
    const d = s.match(/^(?:what(?:'s| is) (?:the )?|find (?:the )?|calculate (?:the )?|compute (?:the )?)?(?:first )?(?:derivative of|differentiate|d\/dx(?: of)?)\s+(.+?)(?: (?:with respect to|w\.?r\.?t\.?) ([a-z]))?$/i);
    if (d && /^[\sa-z0-9+\-*\/^().²³√π×·]+$/i.test(d[1])) { try { const m = await mathLib(), e = m.parse(tidyMath(d[1])), v = d[2] || (/\bx\b|\dx|x\^/.test(d[1]) ? "x" : (d[1].match(/\b[a-z]\b/) || ["x"])[0]), r = m.derivative(e, v); return { text: "$$\\frac{d}{d" + v + "}\\left(" + TEX(e) + "\\right) = " + TEX(r) + "$$" }; } catch (x) { return null; } }
    const eq = s.match(/^(?:solve|find x (?:if|when|in)|roots? of|find (?:the )?roots? of|what are the roots of)\s*(?:the )?(?:quadratic |linear )?(?:equation )?:?\s*(?:for ([a-z])[: ]+)?(.+?)(?: for ([a-z]))?$/i);
    if (eq && /^[\sa-z0-9+\-*\/^().=²³]+$/i.test(eq[2]) && !/[a-z]{2}/i.test(eq[2])) { try { // up to a quadratic, from three samples
      const m = await mathLib(), v = eq[1] || eq[3] || (eq[2].match(/[a-z]/i) || [])[0]; if (!v) return null; const [l, r] = eq[2].split("="), f = m.compile("(" + tidyMath(l) + ")-(" + tidyMath(r || "0") + ")"), at = (x) => f.evaluate({ [v]: x });
      const c = at(0), a = (at(1) + at(-1)) / 2 - c, b = (at(1) - at(-1)) / 2, ok = [2, 3.5, -5].every((x) => Math.abs(at(x) - (a * x * x + b * x + c)) < 1e-6 * (1 + Math.abs(at(x)))); if (!ok) return null;
      if (Math.abs(a) < 1e-12) { if (Math.abs(b) < 1e-12) return { text: Math.abs(c) < 1e-12 ? "Every value of $" + v + "$ works." : "No value of $" + v + "$ works." }; return { text: "$$" + v + " = " + num(-c / b) + "$$" }; }
      const D = b * b - 4 * a * c, sq = Math.sqrt(Math.abs(D)), std = "Write it as $a" + v + "^2 + b" + v + " + c = 0$ with $a = " + num(a) + "$, $b = " + num(b) + "$, $c = " + num(c) + "$.\n\nThe discriminant is $b^2 - 4ac = " + num(D) + "$, so $" + v + " = \\dfrac{-b \\pm \\sqrt{" + num(D) + "}}{2a}$.";
      const ans = Math.abs(D) < 1e-12 ? v + " = " + num(-b / (2 * a)) + "\\ \\text{(twice)}" : D > 0 ? v + " = " + num((-b + sq) / (2 * a)) + "\\quad\\text{or}\\quad " + v + " = " + num((-b - sq) / (2 * a)) : v + " = " + (b ? num(-b / (2 * a)) : "") + " \\pm " + num(sq / (2 * Math.abs(a))) + "i"; return { text: "$$" + ans + "$$\n\n" + std };
    } catch (x) { return null; } }
    const u = s.match(/^(?:convert |how (?:many|much) (.+?) (?:is|are|in|are in|is in|are there in) (?:an? )?|what(?:'s| is) )?(-?[\d.,]*)\s*(?:°|degrees? )?([a-z\/^0-9 ]+?)(?:\s+(?:to|in|into|as)\s+(?:°|degrees? )?([a-z\/^0-9 ]+))?$/i);
    if (u && (u[1] || u[4])) { const A = { c: "degC", celsius: "degC", f: "degF", fahrenheit: "degF", k: "K", kelvin: "K", kg: "kg", kilo: "kg", kilos: "kg", pound: "lbm", pounds: "lbm", lb: "lbm", lbs: "lbm", feet: "ft", mph: "mi/hour", kmph: "km/hour", "km/h": "km/hour", "kmh": "km/hour", "kph": "km/hour", metre: "m", metres: "m", kilometre: "km", kilometres: "km", centimetre: "cm", centimetres: "cm", litre: "liter", litres: "liter", ounces: "oz", ounce: "oz", mb: "MB", gb: "GB", kb: "kB", tb: "TB", "sq ft": "ft^2", "square feet": "ft^2", "square metres": "m^2", "square meters": "m^2" }, n = (x) => A[x.trim().toLowerCase()] || x.trim().toLowerCase(); try { const m = await mathLib(), v = +(u[2] || "1").replace(/,/g, ""), from = n(u[3]), to = n(u[4] || u[1]), r = m.unit(v, from).toNumber(to); return { text: "**" + (Math.abs(r) >= 1e6 || Math.abs(r) < 1e-4 ? r.toPrecision(6) : (+r.toPrecision(7)).toLocaleString("en-IN", { maximumFractionDigits: 6 })) + " " + (u[4] || u[1]).trim() + "**\n\nThat's " + v.toLocaleString("en-IN") + " " + u[3].trim() + "." }; } catch (x) { return null; } }
    return null;
  }

  /* ---------- instant answers from the site ---------- */
  const sentences = (t) => (t.match(/(?:\$[^$]*\$|[^.!?$]|[.!?](?=[\w$]))+(?:[.!?]+|$)/g) || [t]).map((s) => s.trim()).filter((s) => s.length > 2);
  function followUp(q) { // "why?", "tell me more", "what about its cost" lean on the last topic
    const prev = [...chat.msgs].reverse().find((m) => m.r === "assistant" && m.about); if (!prev) return q;
    const n = PolySearch.toks(q).length; if (n === 0 || (n <= 2 && /\b(it|its|that|this|they|them|more|example|continue|again)\b/i.test(q))) return prev.about + " " + q; return q;
  }
  async function retrieve(q) { return (await PolySearch.query(q, { limit: 20 })).map((h) => (h.d.kind === "Practice" ? { d: h.d, s: h.s * 0.7, cover: h.cover } : h)).sort((a, b) => b.s - a.s).filter((h) => h.d.text && h.d.kind !== "Page" && (h.d.kind !== "Mock test" || /\b(test|mock|quiz|practice)\b/i.test(q))); }
  // "How old is he?" is about whoever the last answer was about.
  function resolve(q) { const prev = [...chat.msgs].reverse().find((m) => m.r === "assistant" && m.about); if (!prev || q.length > 90) return q; const who = prev.about.replace(/ \(.*\)$/, ""), r = q.replace(/\b(his|her|its|their)\b/i, who + "'s").replace(/\b(he|she|him|it|they|them)\b(?! (raining|time|today))/i, who); return r !== q && !/^(is|are|what time|what day|what date)\b.*\bit\b/i.test(q) ? r : followUp(q); }
  const WHAT = /^(what(?:'s| is| are)|whats|define|explain|describe|tell me about)\b(?!.*\b(difference|between|vs|versus|how|why)\b)/i, HERE = /\b(on |in |of )?(this|the|your) (web)?(site|page|app)\b|(?<!\ban? )\bpolymath\b/i;
  // Good enough to answer from the site: a page about this very thing, not one that only mentions it.
  const strong = (hits, q) => { const h = hits[0]; if (!h || h.cover < 0.85) return false; const t = PolySearch.toks(q), n = new Set(PolySearch.toks(h.d.title + " " + (h.d.head || "")));
    if (HERE.test(q)) return true; if (WHAT.test(q.trim()) && t.length <= 4) { const all = (s) => { const w = PolySearch.toks((s || "").replace(/ \(.*\)$/, "")); return w.length && w.length <= t.length + 1 && t.every((x) => w.includes(x)); }; const k = hits.findIndex((x, i) => i < 5 && !/^(Practice|Past paper|Mock test|Timeline|3D model|Topic|PDF notes)$/.test(x.d.kind) && (all(x.d.title) || all(x.d.head))); if (k < 0) return false; if (k) hits.unshift(hits.splice(k, 1)[0]); return true; } return h.d.kind === "Site help" || t.filter((x) => n.has(x)).length / t.length >= 0.6; };
  const CREDIT = "Text from Wikipedia, CC BY-SA 4.0. Anyone can edit it, so check what matters.";
  const credit = (r) => { const s = JSON.stringify(r.src || ""); return Object.assign(r, { note: r.note || (r.by ? "Answer by " + r.by + " on Stack Overflow, CC BY-SA 4.0." : r.live ? "Looked up just now on Wikidata and Wikipedia (CC BY-SA 4.0)." : /wikipedia\.org/.test(s) ? CREDIT : /wiktionary\.org/.test(s) ? "From Wiktionary, CC BY-SA 4.0." : "") }); };
  async function instant(q0) {
    const ch = chatty(q0); if (ch) return { text: ch };
    const L = await liveLib().catch(() => null), site = () => fromSite(q0); if (!L || /^summari[sz]e\b/i.test(q0.trim())) return site();
    const q = resolve(q0), about = HERE.test(q0), sq = followUp(q0).replace(about ? HERE : /$^/, "").trim(), hits = await retrieve(sq), good = strong(hits, sq) || (about && hits.length && hits[0].cover >= 0.5); if (about && good) return fromSite(sq);
    // Where the site also covers it, say so under an answer from elsewhere.
    const also = (r) => { const h = hits.find((h) => h.cover > 0.95 && !/^(Past paper|Practice|Mock test|PDF notes|Interview question)$/.test(h.d.kind) && PolySearch.toks(h.d.title).some((t) => PolySearch.toks(r.about || "").includes(t))); if (h && r.src && r.src.length < 3) r.src.push([h.d.title + " (on Polymath)", h.d.url]); return credit(r); };
    const m = good ? null : await L.meaning(q).catch(() => null); if (m) return credit(m);
    if (good && !L.world(q)) return site();
    const c = await L.code(q).catch(() => null); if (c) return also(c);
    if (hits.length && hits[0].cover >= 0.85 && hits[0].d.kind === "Site help" && !WHAT.test(q)) return site();
    if (L.isCode(q)) { if (hits.length && hits[0].cover >= 0.75) return site(); return { text: "I couldn't find a ready answer to that one. Try the search on Stack Overflow, or write it in the code editor and ask me about the error you get.", src: [["Search Stack Overflow", "https://stackoverflow.com/search?q=" + encodeURIComponent(q.slice(0, 150))], ["Code editor", "code/"]], weak: true }; }
    let down = false; const g = await L.general(q).catch(() => ((down = true), null)); if (g && g.sure >= 0.6) return also(g);
    if (hits.length && hits[0].cover >= 0.62 && !(g && (L.world(q) || g.sure >= 0.5 || /^(Past paper|Practice)$/.test(hits[0].d.kind)))) return site();
    if (g) return credit(Object.assign(g, { note: "I'm not sure this answers your question. It's the closest I found on Wikipedia (CC BY-SA 4.0)." }));
    return { text: (down ? (navigator.onLine === false ? "You're offline, and that isn't on this site." : "That isn't on this site, and Wikipedia isn't answering right now. Try again in a moment.") : "I couldn't find a good answer to that. Try naming the topic, like “entropy” or “binary search”.") + (canModel() && M.state !== "ready" ? " You can also turn on a chat model above." : ""), src: hits.slice(0, 2).map((h) => [h.d.title, h.d.url]), weak: true };
  }
  async function fromSite(q0) {
    const q = followUp(q0), sum = q.match(/summari[sz]e (?:the )?(?:article )?[“"']?(.+?)[”"']?$/i), more = q !== q0;
    const ix = await PolySearch.ready();
    if (sum) {
      const want = sum[1].toLowerCase().trim(), hit = ix.docs.find((d) => d.kind === "Article" && d.title.toLowerCase() === want) || (await PolySearch.query(sum[1], { limit: 5 })).map((h) => h.d).find((d) => d.kind === "Article");
      if (hit) { const parts = ix.docs.filter((d) => d.title === hit.title && d.kind === "Article"), intro = parts.find((d) => d.intro) || parts[0], secs = parts.filter((d) => d.head && !/^(test yourself|watch)/i.test(d.head)); return { text: "**" + hit.title + "**\n\n" + intro.text + "\n\n" + secs.slice(0, 7).map((s) => { const l = sentences(s.text); return "- **" + s.head + "**: " + l[0] + (l[0].length < 60 && l[1] ? " " + l[1] : ""); }).join("\n"), src: [[hit.title, hit.url.split("#")[0]]], about: hit.title }; }
    }
    const hits = await retrieve(q); strong(hits, q);
    if (!hits.length || (hits[0].cover < 0.62)) {
      return { text: "I couldn't find that on this site." + (canModel() && M.state !== "ready" ? " Turn on the chat model above and I can try from general knowledge." : " Try naming the topic, like “entropy” or “binary search”."), src: hits.slice(0, 2).map((h) => [h.d.title, h.d.url]), weak: true };
    }
    const want = /\bformula|equation\b/i.test(q) && hits.find((h) => h.d.kind === "Formula"), top = want || hits[0], qt = new Set(PolySearch.toks(q)), title = top.d.title, out = [];
    if (top.d.kind === "Practice") { const [ask, ...ans] = top.d.text.split("\n\n"); out.push("**" + title + "**", ans.join("\n\n") || ask); }
    else if (top.d.kind === "Formula") { const m = top.d.text.match(/^([\s\S]*?) \$([\s\S]+)\$$/); out.push("**" + title + "**", "$$" + m[2] + "$$", m[1]); }
    else {
      const cut = (s, max) => { const ss = sentences(s); let r = "", k = 0; while (k < ss.length && (k < 1 || (r.length < max * 0.7 && r.length + ss[k].length < max))) r += (r ? " " : "") + ss[k++]; return r; };
      const skip = /^(test yourself|quiz|watch|the practical takeaway|key takeaways?|in short|further reading|try it)/i, art = (t) => ix.docs.filter((d) => d.title === t && d.kind === "Article");
      const g = hits.find((h) => h.d.kind === "Glossary" && h.cover > 0.95 && (!WHAT.test(q) || PolySearch.toks(h.d.title).some((t) => qt.has(t))) && (h === top || h.s > top.s * 0.45));
      if (g) out.push("**" + g.d.title + "**: " + g.d.text);
      // The passage that explains it: the best-matching section, or an article's opening and its first real section.
      const long = top.d.kind !== "Glossary" ? top : hits.find((h) => (h.d.kind === "Article" || h.d.kind === "Notes") && h.cover > 0.95);
      if (long && long.d.kind === "Article" && !long.d.head) {
        const parts = art(long.d.title), open = parts.find((d) => !d.head && !d.intro) || parts[0], best = (hits.find((h) => h.d.title === long.d.title && h.d.head && !skip.test(h.d.head)) || {}).d || parts.find((d) => d.head && !skip.test(d.head));
        out.push(cut(open.text, g ? 260 : 420)); if (best) out.push("**" + best.head + "**", cut(best.text, 460));
      } else if (long) {
        const d = skip.test(long.d.head || "") ? (hits.find((h) => h.d.title === long.d.title && h.d.head && !skip.test(h.d.head)) || long).d : long.d;
        const ss = sentences(d.text), sc = ss.map((s, i) => new Set(PolySearch.toks(s).filter((x) => qt.has(x))).size - i * 0.02); let i = d.text.length < 700 ? 0 : sc.indexOf(Math.max(...sc)); if (i < 4) i = 0;
        if (d.head && !more) out.push("**" + d.head + "**"); out.push(cut(ss.slice(i).join(" "), 680));
      }
      const f = hits.find((h) => h.d.kind === "Formula" && [...qt].every((x) => PolySearch.toks(h.d.title).includes(x))); if (f && !/\$\$/.test(out.join())) out.push("$$" + f.d.text.match(/\$([\s\S]+)\$$/)[1] + "$$");
    }
    const seen = new Set(), src = []; [top, ...hits].forEach((h) => { if (!seen.has(h.d.title) && src.length < 3 && (h === top || h.s > top.s * 0.4)) { seen.add(h.d.title); src.push([h.d.title + (h.d.head && h === top ? ": " + h.d.head : ""), h.d.url]); } });
    return { text: out.join("\n\n"), src, about: title };
  }

  /* ---------- answering ---------- */
  const SYS = "You are Poly, the friendly assistant on Polymath, a free learning site built by Ankit Gupta. Answer any question, on the site's subjects or not: general knowledge, science, maths, coding, exams, writing. Reply in the language of the question. Lead with the answer, keep it short unless asked for more, use Markdown, put code in fenced blocks with its language, and write maths as $LaTeX$. If you are not sure, say so, and never invent a source. The site has articles, syllabus lessons, solved past papers, mock tests, practice, formula sheets, flashcards, a 3D lab, simulations, a code editor, an arcade and a planner, all in the menu. ";
  const STYLES = { plain: ["Explain", ""], hint: ["Hints only", "Act as a Socratic tutor: don't give the answer. Give one hint or ask one guiding question at a time. "], notes: ["Short notes", "Answer as compact revision notes: bullet points, key formulas and one common mistake. "], hindi: ["हिन्दी", "Answer in simple Hindi, keeping technical terms in English. "] };
  const sys = () => SYS + (STYLES[store.get("polyStyle", "plain")] || STYLES.plain)[1];
  const styleBox = () => '<label class="flex items-center gap-2"><span class="sr-only">Answer style</span><select data-style>' + Object.keys(STYLES).map((k) => '<option value="' + k + '"' + (k === store.get("polyStyle", "plain") ? " selected" : "") + ">" + STYLES[k][0] + "</option>").join("") + "</select></label>";
  async function answer(q, el) {
    if (CRISIS.test(q) && !ABOUT.test(q.trim())) return { text: HELP };
    for (const [r, f] of SMALL) if (r.test(q.trim())) { const v = f(); return typeof v === "string" ? { text: v } : v; }
    const c = calc(q); if (c) return { text: "**" + c.v + "**\n\nThat's `" + c.expr + "`." };
    if (/\d|deriv|differentiate|d\/dx|\bhow (many|much) .+ in (an?|one)\b/i.test(q)) { const m = await mathAnswer(q); if (m) return m; }
    await PolySearch.ready();
    const qz = await quizCard(q); if (qz) return qz;
    const ex = examAnswer(q, (await PolySearch.ready()).exams); if (ex) return ex;
    if (M.state === "loading") await new Promise((ok) => { M.wait = ok; el.wait(ok); });
    const mine = M.state === "ready", host = !mine && hostUp(), useClaude = !mine && !host && sample && store.get("polyClaude", false), plain = store.get("polyStyle", "plain") === "plain";
    const L = await liveLib().catch(() => null), rq = resolve(q);
    // One right answer, and it may have changed since any model was trained: look it up.
    const fact = L ? await L.fact(rq).catch(() => null) : null; if (fact && ((plain && !fact.soft) || !(mine || host || useClaude))) return credit(fact);
    if (!mine && !host && !useClaude) return instant(q);
    const small = mine && M.dev === "wasm", fq = followUp(q), own = !!chatty(q), hits = own ? [] : (await retrieve(fq)).filter((h) => h.cover >= 0.6).slice(0, small ? 2 : 3), lim = small ? 600 : mine ? 1100 : 1400;
    const good = strong(hits, fq), parts = L && !fact && !own && !small ? rq.split(/\?\s+(?=\S)|,? (?:and|also) (?=(?:who|what|when|where|which|how)\b)/i).filter((x) => x.split(" ").length > 2).slice(0, 3) : [], each = (x) => L.fact(x).catch(() => null).then((f) => (f ? { sure: 1, src: f.src, notes: f.notes || "- " + f.text } : L.general(x))).catch(() => null),
      away = parts.length > 1 ? await Promise.race([Promise.all(parts.map(each)).then((a) => { a = a.filter(Boolean); return a.length ? { sure: 0.6, about: "", src: a.filter((x) => x.sure >= 0.6).map((x) => x.src[0]).filter(Boolean), notes: a.map((x) => (x.notes || "").slice(0, 1500)).join("\n") } : null; }), new Promise((ok) => setTimeout(ok, 6000, null))]) : L && !fact && !own && (!good || L.world(rq)) && !/^(write|translate|compose|rewrite|correct|imagine|tell me a|give me a)\b/i.test(q) ? await Promise.race([(L.isCode(rq) ? (small ? L.code(rq) : Promise.resolve(null)) : L.general(rq)).catch(() => null), new Promise((ok) => setTimeout(ok, 5000, null))]) : null;
    const used = away && away.sure >= 0.6 ? away : null, live = fact || used;
    const notes = "\n\nToday is " + (L ? L.today() : new Date().toDateString()) + ". " + (fact ? "Looked up just now, and more recent than what you remember: " + (fact.notes || fact.text).replace(/\*/g, "") + "\n" : "") + (hits.length || away ? "Notes that may help. Use them only if they fit the question, and trust them over your memory for anything recent:\n" + (away && away.notes ? away.notes.slice(0, small ? 900 : 3200) + "\n" : "") + hits.map((h) => "- " + h.d.title + (h.d.head ? ", " + h.d.head : "") + ": " + h.d.text.slice(0, lim)).join("\n") : "");
    const hist = chat.msgs.slice(0, -1).filter((m) => m.c && !m.quiz).slice(small ? -2 : useClaude ? -12 : -6).map((m, i, a) => ({ role: m.r, content: m.c.slice(0, useClaude ? 4000 : host && i === a.length - 1 ? 3000 : 900) })); while (hist.length && hist[0].role !== "user") hist.shift();
    const msgs = [{ role: "system", content: sys() + notes }, ...hist, { role: "user", content: q }];
    try {
      let text;
      if (mine) text = await runModel(msgs, el.stream);
      else if (host) text = await runHost(msgs, el.stream);
      else { const ctl = new AbortController(); stopFn = () => ctl.abort(); try { const r = await sample([...hist, { role: "user", content: sys() + notes + "\n\nQuestion: " + q }], { onText: (x) => el.stream(x.text), signal: ctl.signal, cache: false }); text = r.text; } catch (e) { if (ctl.signal.aborted) text = el.cur() || "Stopped."; else throw e; } }
      if (text) return { text, src: (live && live.src ? live.src.slice(0, 2) : []).concat(hits.filter((h) => h.cover > 0.75 && (good || !/^(Past paper|Practice|Mock test|PDF notes)$/.test(h.d.kind))).map((h) => [h.d.title, h.d.url])).slice(0, 3), about: live ? live.about : hits[0] && good ? hits[0].d.title : "", eng: mine ? M.name : host ? HOST.name : "Claude" };
    } catch (e) {
      if (useClaude && e && (e.code === "not_granted" || e.code === "consent_denied")) store.set("polyClaude", false);
      paintModel(); const r = await instant(q);
      if (host) return e.daily ? Object.assign(r, { note: "Today's free AI answers are used up, so this is a look-up. They start again at " + new Date(new Date().setUTCHours(24, 0, 0, 0)).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" }) + "." }) : r;
      return Object.assign(r, { note: mine ? "The chat model hit a problem, so this is an instant answer." : "Claude isn't available right now, so this is an instant answer." });
    }
    return instant(q);
  }

  /* ---------- interface ---------- */
  const TRY = ["Who is the president of the USA?", "Why is the sky blue?", "Reverse a list in Python", "Explain the Monty Hall problem", "When is GATE 2027?", "Quiz me on physics"];
  function mount(root, full) {
    if (view) view.root.innerHTML = "";
    view = { root, full };
    root.innerHTML =
      '<div class="pc-top"><b class="font-serif text-lg">Ask Poly</b><span class="ml-auto"></span><button type="button" data-a="new" class="pc-b">New chat</button><button type="button" data-a="hist" class="pc-b" aria-expanded="false">History</button>' + (full ? "" : '<a class="pc-b" href="' + polyUrl("assistant") + '">Full page</a><button type="button" data-a="close" class="pc-b" aria-label="Close chat">✕</button>') + "</div>" +
      '<div class="pc-hist" hidden></div><div class="pc-model"></div><div class="pc-log" role="log" aria-live="polite" aria-label="Conversation" tabindex="0"></div>' +
      '<form class="pc-form"><label class="sr-only" for="pc-in">Message</label><textarea id="pc-in" rows="1" maxlength="2000" placeholder="Ask anything" enterkeyhint="send"></textarea><button class="btn btn-primary" data-send>Send</button></form><p class="pc-foot">Poly can be wrong. Check anything that matters.</p>';
    const $ = (s) => root.querySelector(s), inp = $("textarea");
    const size = () => { inp.style.height = "auto"; inp.style.height = Math.min(160, inp.scrollHeight + 2) + "px"; };
    inp.addEventListener("input", size);
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); submit(); } });
    $("form").addEventListener("submit", (e) => { e.preventDefault(); submit(); });
    const submit = () => { if (busy) { stopFn && stopFn(); return; } const v = inp.value.trim(); if (!v) return; inp.value = ""; size(); send(v); };
    root.addEventListener("click", async (e) => {
      const b = e.target.closest("[data-a]"); if (!b) return; const a = b.dataset.a, i = +b.dataset.i;
      if (a === "new") { if (busy) return toast("Wait for the answer to finish, or stop it."); chat = newChat(); draw(); inp.focus(); }
      else if (a === "hist") { const h = $(".pc-hist"); h.hidden = !h.hidden; b.setAttribute("aria-expanded", !h.hidden); if (!h.hidden) hist(); }
      else if (a === "open") { if (busy) return; chat = chats.find((c) => c.id === b.dataset.id) || chat; $(".pc-hist").hidden = true; draw(); }
      else if (a === "del") { chats = chats.filter((c) => c.id !== b.dataset.id); store.set("polyChats", chats); if (chat.id === b.dataset.id) { chat = newChat(); draw(); } hist(); }
      else if (a === "clear") { if (await Poly.ask("Delete all chats?", "They're only stored on this device, so this can't be undone.", "Delete all")) { chats = []; store.set("polyChats", []); chat = newChat(); draw(); hist(); } }
      else if (a === "close") close();
      else if (a === "try") send(b.textContent);
      else if (a === "copy") copy(chat.msgs[i].c, "Answer copied");
      else if (a === "flag") window.Poly.safety().then((s) => s.report({ kind: "ai", id: chat.msgs[i].eng || "Poly", text: "Question: " + ((chat.msgs[i - 1] || {}).c || "") + "\n\nAnswer: " + chat.msgs[i].c })).catch(() => window.Poly.toast("No connection. Try again in a moment."));
      else if (a === "redo") { if (busy) return; const q = chat.msgs[i - 1]; if (!q) return; chat.msgs = chat.msgs.slice(0, i - 1); send(q.c); }
      else if (a === "edit") { if (busy) return; inp.value = chat.msgs[i].c; chat.msgs = chat.msgs.slice(0, i); draw(); inp.focus(); size(); }
      else if (a === "opt") { const m = chat.msgs[i]; if (m.pick != null) return; m.pick = +b.dataset.k; save(); draw(); }
      else if (a === "load") loadModel((root.querySelector("[data-mpick]") || {}).value);
      else if (a === "cancel") M.pending && M.pending.cancel();
      else if (a === "unload") { M.w && M.w.terminate(); M.w = null; M.state = "off"; store.set("polyModelOn", false); paintModel(); }
      else if (a === "mine") { root.dataset.mine = "1"; paintModel(); }
      else if (a === "claude") { store.set("polyClaude", !store.get("polyClaude", false)); paintModel(); }
    });
    root.addEventListener("change", (e) => { if (e.target.matches("[data-style]")) store.set("polyStyle", e.target.value); });
    if (!chat) chat = (full && chats[0]) || newChat();
    draw(); paintModel();
  }
  function hist() { const h = view.root.querySelector(".pc-hist"); h.innerHTML = chats.length ? "<ul>" + chats.map((c) => '<li><button type="button" data-a="open" data-id="' + c.id + '">' + esc(c.title || "Chat") + '</button><button type="button" data-a="del" data-id="' + c.id + '" aria-label="Delete chat: ' + esc(c.title) + '">✕</button></li>').join("") + '</ul><button type="button" data-a="clear" class="pc-b">Delete all chats</button>' : "<p>No saved chats yet. They stay on this device.</p>"; }
  async function paintModel() {
    if (M.state !== "loading" && M.wait) { M.wait(); M.wait = null; }
    if (!view) return; const el = view.root.querySelector(".pc-model"); if (!el) return;
    if (M.state === "loading") el.innerHTML = '<div class="flex items-center justify-between gap-3"><span>Loading ' + esc(M.name) + ". " + esc(M.text) + '</span><button type="button" data-a="cancel" class="pc-b">Cancel</button></div><div class="pc-bar" role="progressbar" aria-label="Model download" aria-valuenow="' + M.pct + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + M.pct + '%"></i></div>';
    else if (M.state === "ready") el.innerHTML = '<div class="flex items-center justify-between gap-3"><span><span class="pc-dot"></span>' + esc(M.name) + ", running on your " + (M.dev === "browser" ? "device" : M.dev === "webgpu" ? "graphics card" : "processor") + '</span><span class="flex items-center gap-2">' + styleBox() + '<button type="button" data-a="unload" class="pc-b">Turn off</button></span></div>';
    else if (HOST && HOST.url && !view.root.dataset.mine) { const up = hostUp(), own = canModel(); el.innerHTML = '<div class="flex flex-wrap items-center justify-between gap-2"><span>' + (up ? '<span class="pc-dot"></span>' + esc(HOST.name) + ", free for every reader" : store.get("polyHostOff", false) ? "Online AI is off. Answering from this site and live look-ups" : "Answering from this site and live look-ups until today's free AI answers start again") + '</span><span class="flex items-center gap-2">' + (up ? styleBox() : "") + (own ? '<button type="button" data-a="mine" class="pc-b">Run on my device</button>' : "") + "</span></div>"; }
    else if (sample) { const on = store.get("polyClaude", false); el.innerHTML = '<div class="flex flex-wrap items-center justify-between gap-2"><span>' + (on ? '<span class="pc-dot"></span>Claude is answering, on your own account' : "Answering instantly from this site and live look-ups") + '</span><span class="flex items-center gap-2">' + (on ? styleBox() : "") + '<button type="button" data-a="claude" class="pc-b">' + (on ? "Use instant answers" : "Chat with Claude instead") + "</button></span></div>"; }
    else if (canModel()) {
      const o = await options(); if (!o.length || M.state === "loading") return; const cur = await pick();
      el.innerHTML = '<div class="flex flex-wrap items-center gap-2"><span class="pc-say min-w-40 flex-1">' + (M.state === "failed" ? "That model wouldn't start on this device. Instant answers still work." : "Answering from this site and live look-ups. For open conversation, load a free model onto your device:") + "</span>" + (o.length > 1 ? '<select data-mpick aria-label="Model">' + o.map((m) => '<option value="' + m.id + '"' + (m === cur ? " selected" : "") + ">" + esc(m.name) + (m.mb ? ", " + m.mb + " MB" : store.get("polyModelOn", false) ? "" : ", large download") + "</option>").join("") + "</select>" : "") + '<button type="button" data-a="load" class="pc-b pc-on">' + (M.state === "failed" ? "Try again" : store.get("polyModelOn", false) ? "Turn on" : "Load model" + (o.length > 1 || !o[0].mb ? "" : " (" + o[0].mb + " MB)")) + "</button></div>";
    } else el.innerHTML = "<span>Answering from this site and live look-ups</span>";
  }
  function row(m, i) {
    const last = i === chat.msgs.length - 1;
    if (m.r === "user") return '<div class="pc-u"><div>' + esc(m.c).replace(/\n/g, "<br>") + "</div>" + (i >= chat.msgs.length - 2 ? '<button type="button" data-a="edit" data-i="' + i + '" class="pc-s">Edit</button>' : "") + "</div>";
    let h = '<div class="pc-a"><div class="prose max-w-none dark:prose-invert" data-md="' + i + '">' + (m.h || esc(m.c)) + "</div>";
    if (m.quiz) h += '<div class="mt-3 grid gap-2">' + m.quiz.o.map((o, k) => '<button type="button" data-a="opt" data-i="' + i + '" data-k="' + k + '" class="pc-o' + (m.pick != null ? (k === m.quiz.a ? " ok" : k === m.pick ? " no" : "") : "") + '"' + (m.pick != null ? ' aria-disabled="true"' : "") + ">" + esc(o) + "</button>").join("") + "</div>" + (m.pick != null ? '<p class="mt-3"><b>' + (m.pick === m.quiz.a ? "Correct." : "Not quite. The answer is " + esc(m.quiz.o[m.quiz.a]) + ".") + "</b> " + esc(m.quiz.e) + '</p><button type="button" data-a="try" class="pc-c mt-3">Another one</button>' : "");
    if (m.note) h += '<p class="mt-2 text-sm text-gray-600 dark:text-gray-300">' + esc(m.note) + "</p>";
    if (m.src && m.src.length) h += '<p class="pc-src">Read more: ' + m.src.map((s) => /^https:\/\//.test(s[1]) ? '<a class="link" target="_blank" rel="noopener" href="' + esc(s[1]) + '">' + esc(s[0]) + "</a>" : '<a class="link" href="' + esc(polyUrl(s[1])) + '">' + esc(s[0]) + "</a>").join(" · ") + "</p>";
    if (!m.quiz) h += '<p class="pc-s"><button type="button" data-a="copy" data-i="' + i + '">Copy</button>' + (last && i ? '<button type="button" data-a="redo" data-i="' + i + '">Ask again</button>' : "") + '<button type="button" data-a="flag" data-i="' + i + '">Report</button>' + (m.eng ? "<span>" + esc(m.eng) + "</span>" : "") + "</p>";
    return h + "</div>";
  }
  function draw() {
    if (!view) return; const log = view.root.querySelector(".pc-log"); view.root.classList.toggle("pc-going", chat.msgs.length > 0);
    log.innerHTML = chat.msgs.length ? chat.msgs.map(row).join("") : '<div class="pc-empty"><p class="font-serif text-2xl font-bold text-gray-900 dark:text-white">What are you curious about?</p><p>Ask about any subject, a line of code, or this site. I know every article, note, formula and mock test here, and I look up the rest.</p><div class="mt-4 flex flex-wrap gap-2">' + TRY.map((t) => '<button type="button" data-a="try" class="pc-c">' + t + "</button>").join("") + "</div></div>";
    chat.msgs.forEach((m, i) => { if (m.r === "assistant" && m.c && !m.h) Poly.markdown(m.c).then((h) => { Object.defineProperty(m, "h", { value: h, enumerable: false, configurable: true }); const e = log.querySelector('[data-md="' + i + '"]'); if (e) { e.innerHTML = h; Poly.highlight(e); } }).catch(() => {}); });
    log.scrollTop = log.scrollHeight;
  }
  async function send(q) {
    if (busy) return; busy = true; stopFn = null; const mine = chat;
    chat.msgs.push({ r: "user", c: q }); if (!chat.title) chat.title = q.slice(0, 60); save(); draw();
    const btn = () => view && view.root.querySelector("[data-send]"); if (btn()) btn().textContent = "Stop";
    const live = document.createElement("div"); live.className = "pc-a"; live.innerHTML = '<div class="prose max-w-none dark:prose-invert"><span class="pc-dots" aria-label="Thinking"><i></i><i></i><i></i></span></div>'; const box = live.firstChild;
    if (view) { const l = view.root.querySelector(".pc-log"); l.appendChild(live); l.scrollTop = l.scrollHeight; }
    let cur = "", raf = 0;
    const el = {
      cur: () => cur,
      stream(t) { cur = t; if (raf) return; raf = setTimeout(async () => { raf = 0; const h = await Poly.markdown(cur).catch(() => esc(cur)); if (!live.isConnected) return; const l = live.parentNode, end = l.scrollHeight - l.scrollTop - l.clientHeight < 80; box.innerHTML = h; if (end) l.scrollTop = l.scrollHeight; }, 60); },
      wait(ok) { box.innerHTML = '<p>The chat model is still loading. <button type="button" class="link">Answer from the site now</button></p>'; box.querySelector("button").addEventListener("click", ok); stopFn = ok; },
    };
    let r; try { r = await answer(q, el); } catch (e) { console.warn("Poly:", e); r = { text: "Something went wrong while I looked that up. Check your connection and ask again.", weak: true }; }
    clearTimeout(raf); live.remove();
    mine.msgs.push({ r: "assistant", c: r.text, src: r.src, quiz: r.quiz, topic: r.topic, about: r.about, note: r.note, eng: r.eng }); busy = false; stopFn = null;
    if (chat === mine) { save(); draw(); } else { const keep = chat; chat = mine; save(); chat = keep; }
    if (btn()) btn().textContent = "Send";
  }
  let panel = null, fab = null;
  function open(q) {
    if (view && view.full) { if (q) { chat = newChat(); draw(); send(q); } return; }
    if (!panel) return void (location.href = polyUrl("assistant/" + (q ? "?q=" + encodeURIComponent(q) : "")));
    if (!view) mount(panel, false); panel.hidden = false; fab.setAttribute("aria-expanded", "true"); fab.hidden = true;
    if (q) { if (!busy) { chat = newChat(); draw(); send(q); } } else panel.querySelector("textarea").focus();
  }
  function close() { panel.hidden = true; fab.hidden = false; fab.setAttribute("aria-expanded", "false"); fab.focus(); }
  function boot() {
    panel = document.getElementById("ai-panel"); fab = document.getElementById("ai-fab");
    if (fab) { fab.addEventListener("click", () => open()); panel.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); }); }
    const page = document.getElementById("ai-page");
    if (page) { mount(page, true); const q = new URLSearchParams(location.search).get("q"); if (q) { try { history.replaceState(null, "", location.pathname); } catch (e) {} chat = newChat(); draw(); send(q.slice(0, 2000)); } if (canModel() && store.get("polyModelOn", false)) loadModel(); }
    chromeAI().then((c) => { if (c === "available" && M.state === "off" && (page || store.get("polyModelOn", false))) loadModel(CHROME.id); });
    if (window.claude && claude.use) claude.use("sample").then((s) => { if (s) { sample = s; paintModel(); } }).catch(() => {});
  }
  return { open, mount, boot, calc, _instant: (q) => { chat = chat || newChat(); return instant(q); }, _math: mathAnswer, _reset: () => { chat = newChat(); }, _chat: () => chat, _answer: (q) => { chat = chat || newChat(); return answer(q, { stream() {}, wait: (f) => f(), cur: () => "" }); }, _m: M };
})();
