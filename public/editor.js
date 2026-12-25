// The site's Markdown and maths editor. Any <textarea data-md> becomes one: a toolbar, Write / Split / Preview,
// formulas (KaTeX, or MathJax), pictures, videos and audio by upload or link, YouTube videos that start at a chosen time,
// tables, checklists, callouts, keyboard shortcuts, drag and drop, paste, drafts and full screen.
//   data-md            "full" (default) or "compact"
//   data-md-upload     "cloud" (shared posts: Supabase Storage, for signed-in readers), "local" (kept in this browser), "none"
//   data-md-draft      a key: what is typed is kept as a draft in this browser until the form is sent
//   data-md-view       "write", "split" or "preview": how it opens
// The textarea stays the real form field, so pages read .value as before. Pages written in React put the textarea alone
// inside an element with data-md-wrap, and the editor builds around it without moving it.
(function () {
  const W = window, P = W.Poly, esc = P.esc;
  const setVal = (t, v) => { Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value").set.call(t, v); t.dispatchEvent(new Event("input", { bubbles: true })); };
  const h = (tag, attrs, html) => { const e = document.createElement(tag); for (const k in attrs || {}) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; };
  const LIMIT = { image: 10, video: 50, audio: 20 };

  const SYMBOLS = [["\\frac{a}{b}", "a/b"], ["\\sqrt{x}", "√"], ["x^{2}", "x²"], ["x_{i}", "xᵢ"], ["\\sum_{i=1}^{n}", "∑"], ["\\int_{a}^{b}", "∫"], ["\\lim_{x\\to 0}", "lim"], ["\\partial", "∂"], ["\\infty", "∞"], ["\\pm", "±"], ["\\times", "×"], ["\\cdot", "·"], ["\\le", "≤"], ["\\ge", "≥"], ["\\ne", "≠"], ["\\approx", "≈"], ["\\to", "→"], ["\\Rightarrow", "⇒"], ["\\in", "∈"], ["\\subseteq", "⊆"], ["\\forall", "∀"], ["\\exists", "∃"], ["\\alpha", "α"], ["\\beta", "β"], ["\\gamma", "γ"], ["\\theta", "θ"], ["\\lambda", "λ"], ["\\mu", "μ"], ["\\sigma", "σ"], ["\\pi", "π"], ["\\Delta", "Δ"], ["\\nabla", "∇"], ["\\mathbb{R}", "ℝ"], ["\\vec{v}", "v⃗"], ["\\hat{y}", "ŷ"], ["\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}", "matrix"], ["\\begin{cases} x & x>0 \\\\ 0 & \\text{else} \\end{cases}", "cases"], ["\\begin{aligned} a &= b \\\\ &= c \\end{aligned}", "align"]];

  const FULL = [
    ["bold", "<b>B</b>", "Bold (Ctrl+B)"], ["italic", "<i>I</i>", "Italic (Ctrl+I)"], ["strike", "<s>S</s>", "Strikethrough"], ["code", "&lt;/&gt;", "Inline code (Ctrl+E)"], "|",
    ["h2", "H2", "Heading"], ["h3", "H3", "Smaller heading"], ["quote", "❝", "Quote"], ["ul", "•≡", "Bulleted list"], ["ol", "1.", "Numbered list"], ["task", "☑", "Checklist"], "|",
    ["link", "🔗", "Link (Ctrl+K)"], ["image", "🖼", "Picture: upload or link"], ["video", "🎬", "Video or audio: upload or link"], ["youtube", "▶ YT", "YouTube video from a chosen time"], ["stamp", "⏱", "Timestamp that jumps the video"], "|",
    ["imath", "<i>x</i>²", "Formula in the line ($…$)"], ["bmath", "∑", "Formula on its own line ($$…$$)"], ["mathdlg", "ƒ(x)", "Formula builder with symbols and live preview"], "|",
    ["table", "▦", "Table"], ["block", "{ }", "Code block"], ["callout", "ⓘ", "Note, tip or warning box"], ["details", "▸", "Fold-away section (spoiler or answer)"], ["hr", "―", "Divider"], "|",
    ["undo", "↶", "Undo (Ctrl+Z)"], ["redo", "↷", "Redo (Ctrl+Shift+Z)"], "|",
    ["v-write", "Write", "Write only"], ["v-split", "Split", "Write and preview side by side"], ["v-preview", "Preview", "Preview (Ctrl+Shift+P)"], ["full", "⛶", "Full screen (Esc to leave)"], ["help", "?", "Markdown and maths help"]];
  const COMPACT = ["bold", "italic", "code", "|", "link", "image", "youtube", "stamp", "|", "imath", "mathdlg", "|", "ul", "task", "quote", "|", "v-write", "v-preview", "help"].map((k) => (k === "|" ? k : FULL.find((b) => b[0] === k)));

  function make(t, opts) {
    opts = opts || {}; const head = !!opts.headless; // headless: no toolbar of its own, for pages that have one (the notebook)
    t.dataset.mdOn = ""; if (opts.upload) t.dataset.mdUpload = opts.upload;
    const chat = t.dataset.md === "chat", compact = chat || t.dataset.md === "compact", upload = t.dataset.mdUpload || "cloud", draftKey = t.dataset.mdDraft ? "mdDraft:" + t.dataset.mdDraft : "";
    let box = head ? t : t.parentElement && "mdWrap" in t.parentElement.dataset ? t.parentElement : null;
    if (!box) { box = h("div"); t.before(box); box.append(t); }
    if (!head) box.classList.add("mde"); if (compact) box.classList.add("compact"); if (chat) box.classList.add("chat");
    const bar = h("div", { class: "mde-bar", role: "toolbar", "aria-label": "Formatting" }), body = h("div", { class: "mde-body" }), pre = h("div", { class: "mde-pre prose prose-sm max-w-none dark:prose-invert", "aria-live": "polite", hidden: "" }), foot = h("div", { class: "mde-foot" });
    const file = h("input", { type: "file", class: "sr-only", tabindex: "-1", "aria-hidden": "true", multiple: "" });
    (compact ? COMPACT : FULL).forEach((b) => { if (b === "|") return bar.append(h("span", { class: "mde-sep", "aria-hidden": "true" })); const x = h("button", { type: "button", "data-a": b[0], title: b[2] }, "<span>" + b[1] + "</span>"), seen = x.textContent.trim(); x.setAttribute("aria-label", /[\p{L}\p{N}]/u.test(seen) ? seen + ": " + b[2].replace(/\s*\(.*\)$/, "") : b[2]); bar.append(x); });
    if (!head) { t.before(bar); t.after(body); body.append(t, pre); body.after(foot); box.append(file); t.classList.add("mde-ta"); } else document.body.append(file);
    const count = h("span"), note = h("span", { "aria-live": "polite" });
    foot.append(note, count);
    foot.insertAdjacentHTML("afterbegin", '<span>Markdown · <a class="link" href="' + P.url("guide/#writing") + '" target="_blank" rel="noopener">$maths$</a> · drop or paste pictures</span>');
    const say = (s, bad) => { if (head) return s && P.toast(s); note.textContent = s; note.style.color = bad ? "#c23a2a" : ""; if (s && !bad) setTimeout(() => note.textContent === s && (note.textContent = ""), 5000); };

    // History of its own, because changing .value from code clears the browser's undo
    const past = [], future = []; let lastSnap = 0;
    const snap = (force) => { const now = Date.now(); if (!force && now - lastSnap < 800 && past.length) return; lastSnap = now; past.push([t.value, t.selectionStart, t.selectionEnd]); if (past.length > 200) past.shift(); future.length = 0; };
    const put = (v, s, e) => { snap(true); setVal(t, v); t.focus(); t.setSelectionRange(s, e == null ? s : e); refresh(); };
    const restore = (from, to) => { if (!from.length) return; to.push([t.value, t.selectionStart, t.selectionEnd]); const [v, s, e] = from.pop(); setVal(t, v); t.focus(); t.setSelectionRange(s, e); refresh(); };
    t.addEventListener("beforeinput", () => snap());

    const sel = () => [t.selectionStart, t.selectionEnd, t.value.slice(t.selectionStart, t.selectionEnd)];
    const wrap = (a, b, ph) => { const [s, e, x] = sel(), m = x || ph; put(t.value.slice(0, s) + a + m + b + t.value.slice(e), s + a.length, s + a.length + m.length); };
    const insert = (text, pick) => { const [s, e] = sel(), v = t.value, lead = pick && pick.block && s > 0 && v[s - 1] !== "\n" ? "\n\n" : pick && pick.block && s > 1 && v.slice(s - 2, s) !== "\n\n" && v[s - 1] === "\n" ? "\n" : ""; const tail = pick && pick.block ? (v.slice(e, e + 2) === "\n\n" ? "" : v.slice(e, e + 1) === "\n" ? "\n" : "\n\n") : ""; const out = lead + text + tail; const at = s + lead.length; put(v.slice(0, s) + out + v.slice(e), pick && pick.from != null ? at + pick.from : at + text.length + (pick && pick.block ? tail.length + (tail ? 0 : 2) : 0), pick && pick.to != null ? at + pick.to : undefined); };
    const lines = (fn) => { const v = t.value, [s0, e0] = sel(); const s = v.lastIndexOf("\n", s0 - 1) + 1, ee = v.indexOf("\n", e0), e = ee < 0 ? v.length : ee; const old = v.slice(s, e), block = old.split("\n").map(fn).join("\n"); if (s0 === e0 && !old.includes("\n")) put(v.slice(0, s) + block + v.slice(e), Math.max(s, s0 + block.length - old.length)); else put(v.slice(0, s) + block + v.slice(e), s, s + block.length); };
    const MARK = /^(#{1,6} |> |- \[[ x]\] |[-*+] |\d+\. )/;
    const prefix = (p) => lines((l, i) => { const want = typeof p === "function" ? p(i) : p; if (l.startsWith(want) && typeof p !== "function") return l.slice(want.length); return want + l.replace(MARK, ""); });

    const act = {
      bold: () => wrap("**", "**", "bold"), italic: () => wrap("_", "_", "italic"), strike: () => wrap("~~", "~~", "struck"), code: () => wrap("`", "`", "code"),
      h2: () => prefix("## "), h3: () => prefix("### "), quote: () => prefix("> "), ul: () => prefix("- "), ol: () => prefix((i) => i + 1 + ". "), task: () => prefix("- [ ] "),
      link: () => { const [, , x] = sel(); if (/^https?:\/\//.test(x)) return wrap("[", "](" + x + ")", "link text") || null; ask("Add a link", [["Text", "text", x || ""], ["Address", "url", "https://"]], (v) => insert("[" + (v.text || v.url) + "](" + v.url + ")")); },
      imath: () => wrap("$", "$", "x^2"), bmath: () => insert("$$\n\\int_0^1 x^2\\,dx = \\tfrac13\n$$", { block: true, from: 3, to: 28 }),
      block: () => { const [, , x] = sel(); insert("```python\n" + (x || "print('hello')") + "\n```", { block: true, from: 3, to: 9 }); },
      table: () => insert("| Column | Column |\n| --- | --- |\n| Cell | Cell |\n| Cell | Cell |", { block: true, from: 2, to: 8 }),
      callout: () => ask("Add a box", [["Kind", "kind", "NOTE", ["NOTE", "TIP", "IMPORTANT", "WARNING", "CAUTION"]], ["Text", "text", sel()[2] || ""]], (v) => insert("> [!" + v.kind + "]\n> " + (v.text || "Write it here.").replace(/\n/g, "\n> "), { block: true })),
      details: () => insert("<details>\n<summary>Show the answer</summary>\n\n" + (sel()[2] || "The hidden part.") + "\n\n</details>", { block: true, from: 19, to: 34 }),
      hr: () => insert("---", { block: true }),
      undo: () => restore(past, future), redo: () => restore(future, past),
      image: () => media("image"), video: () => media("video"), youtube: () => youtube(), stamp: () => stamp(), mathdlg: () => mathDialog(),
      "v-write": () => view("write"), "v-split": () => view("split"), "v-preview": () => view("preview"), full: () => full(), help: () => help(),
    };
    bar.addEventListener("click", (e) => { const b = e.target.closest("button[data-a]"); if (b && act[b.dataset.a]) act[b.dataset.a](); });

    // Views and preview
    let mode = "write", timer = 0, seq = 0;
    const narrow = () => W.matchMedia("(max-width: 47.99rem)").matches;
    function view(m, quiet) {
      if (m === "split" && narrow()) m = "preview";
      mode = m; body.classList.toggle("split", m === "split"); t.hidden = m === "preview"; pre.hidden = m === "write";
      bar.querySelectorAll("[data-a^=v-]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.a === "v-" + m)));
      if (m !== "write") paint(); if (m !== "preview" && !quiet) t.focus({ preventScroll: true });
    }
    async function paint() { const n = ++seq; const v = t.value.trim(); try { const html = v ? await P.markdown(v) : '<p class="text-gray-500">Nothing to preview yet.</p>'; if (n === seq) { pre.innerHTML = html; P.highlight(pre); } } catch (e) { pre.textContent = "The preview couldn't load."; } }
    let seen = null;
    function refresh() {
      const v = (seen = t.value), words = (v.match(/\S+/g) || []).length, max = +t.getAttribute("maxlength") || 0;
      count.textContent = words + (words === 1 ? " word" : " words") + (max ? " · " + v.length + " / " + max : "");
      if (mode !== "write") { clearTimeout(timer); timer = setTimeout(paint, 220); }
      if (draftKey) P.store.set(draftKey, v ? { v, at: Date.now() } : null);
    }
    t.addEventListener("input", refresh);
    t.addEventListener("invalid", () => { if (t.hidden) view("write"); }); // a required box must be visible to be pointed out
    setInterval(() => { if (t.isConnected && t.value !== seen) refresh(); }, 1200); // pages that set .value themselves (after sending, say)
    // A form that is sent, or a page that empties the box, clears the draft
    const form = t.closest("form"); if (form && draftKey) form.addEventListener("submit", () => setTimeout(() => { if (!t.value) P.store.set(draftKey, null); }, 1500));

    function full() { const on = !box.classList.contains("full"); box.classList.toggle("full", on); document.documentElement.style.overflow = on ? "hidden" : ""; bar.querySelector('[data-a="full"]').setAttribute("aria-pressed", String(on)); if (on && !narrow()) view("split"); t.focus(); }

    // Keyboard
    t.addEventListener("keydown", (e) => {
      const k = e.key.toLowerCase(), mod = e.ctrlKey || e.metaKey;
      if (e.key === "Escape" && box.classList.contains("full")) { e.preventDefault(); return full(); }
      if (mod && !e.altKey) {
        const map = { b: "bold", i: "italic", k: "link", e: "code", m: "imath" }, a = e.shiftKey ? { p: "v-preview", z: "redo", x: "strike", "7": "ol", "8": "ul" }[k] : k === "z" ? "undo" : k === "y" ? "redo" : map[k];
        if (a) { e.preventDefault(); return act[a](); }
      }
      if (e.key === "Tab" && !e.shiftKey && /^\s*(- |\d+\. )/.test(t.value.slice(t.value.lastIndexOf("\n", t.selectionStart - 1) + 1))) { e.preventDefault(); return lines((l) => "  " + l); }
      if (e.key === "Enter" && !e.shiftKey && !mod && !compact) { // carry lists and quotes on to the next line
        const v = t.value, s = t.selectionStart, ls = v.lastIndexOf("\n", s - 1) + 1, line = v.slice(ls, s), m = line.match(/^(\s*)(- \[[ x]\] |[-*+] |(\d+)\. |> )/);
        if (m && s === t.selectionEnd) { e.preventDefault(); if (line.trim() === m[2].trim()) return put(v.slice(0, ls) + v.slice(s), ls); const next = m[3] ? m[1] + (+m[3] + 1) + ". " : m[1] + m[2].replace("[x]", "[ ]"); return put(v.slice(0, s) + "\n" + next + v.slice(s), s + 1 + next.length); }
      }
    });

    // Files: pick, drop or paste
    let want = "image";
    function media(kind) {
      want = kind;
      const choices = [["Address of the " + (kind === "image" ? "picture" : "video or audio") + " (https://…)", "url", ""], ["Caption", "alt", ""]];
      ask(kind === "image" ? "Add a picture" : "Add a video or audio", choices, (v) => { if (v.url) place(v.url, v.alt, kind); }, upload === "none" ? null : { label: "Upload from this device", run: () => { file.accept = kind === "image" ? "image/*" : "video/*,audio/*"; file.click(); } }, kind === "video" ? "YouTube and Vimeo addresses become players too. On a line of its own, a link to an .mp4, .webm, .mp3 or .m4a file plays here." : "");
    }
    const place = (url, alt, kind) => { const y = P.youtube(url); insert(y || /vimeo\.com\//.test(url) ? "[" + (alt || "Video") + "](" + url + ")" : "![" + (alt || "").replace(/[\[\]]/g, "") + "](" + url.replace(/\s/g, "%20").replace(/\)/g, "%29") + ")", { block: true }); };
    file.addEventListener("change", () => { [...file.files].forEach(send); file.value = ""; });
    t.addEventListener("paste", (e) => {
      const fs = [...(e.clipboardData && e.clipboardData.files || [])]; if (fs.length && upload !== "none") { e.preventDefault(); fs.forEach(send); return; }
      const text = e.clipboardData && e.clipboardData.getData("text/plain"), [s, en, x] = sel();
      if (x && /^https?:\/\/\S+$/.test(text || "") && !/\n/.test(x)) { e.preventDefault(); put(t.value.slice(0, s) + "[" + x + "](" + text + ")" + t.value.slice(en), s + x.length + text.length + 4); }
    });
    ["dragenter", "dragover"].forEach((ev) => box.addEventListener(ev, (e) => { if (upload !== "none" && e.dataTransfer && [...e.dataTransfer.types].includes("Files")) { e.preventDefault(); box.classList.add("mde-drop"); } }));
    ["dragleave", "drop"].forEach((ev) => box.addEventListener(ev, () => box.classList.remove("mde-drop")));
    box.addEventListener("drop", (e) => { if (upload === "none" || !e.dataTransfer || !e.dataTransfer.files.length) return; e.preventDefault(); [...e.dataTransfer.files].forEach(send); });

    async function shrink(f) { // big photos are made smaller before they leave the device
      if (!/^image\/(jpeg|png|webp)$/.test(f.type) || f.size < 1.2e6) return f;
      try { const bmp = await createImageBitmap(f), r = Math.min(1, 2000 / Math.max(bmp.width, bmp.height)), c = h("canvas"); c.width = Math.round(bmp.width * r); c.height = Math.round(bmp.height * r); c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height); const b = await new Promise((ok) => c.toBlob(ok, "image/webp", 0.86)); return b && b.size < f.size ? new File([b], f.name.replace(/\.\w+$/, "") + ".webp", { type: "image/webp" }) : f; } catch (e) { return f; }
    }
    async function send(f) {
      const k = (f.type || "").split("/")[0];
      if (!LIMIT[k]) return say("Only pictures, videos and audio can be added.", true);
      if (f.size > LIMIT[k] * 1e6) return say(f.name + " is over " + LIMIT[k] + " MB. Share a link to it instead.", true);
      const tag = "uploading " + f.name.replace(/[\[\]()]/g, "") + "…", mark = (k === "image" ? "![" : "[") + tag + "]()";
      insert(mark, { block: true }); say("Adding " + f.name + "…");
      const swap = (x) => { const v = t.value, i = v.indexOf(mark); if (i >= 0) put(v.slice(0, i) + x + v.slice(i + mark.length), i + x.length); };
      try {
        const g = await shrink(f), alt = f.name.replace(/\.\w+$/, "").replace(/[\[\]]/g, "");
        if (upload === "local") { const id = await P.media.put(g); swap((k === "image" ? "![" : "![" + k + ": ") + alt + "](media:" + id + ")"); return say("Kept in this browser ✓"); }
        const u = W.PolyAuth && W.PolyAuth.user, sb = await W.polyDB();
        if (!sb) throw new Error("The shared database can't be reached just now.");
        if (!u || !u.id || u.id === "local") { swap(""); say("Sign in to upload. Or paste a link to the picture or video.", true); if (W.PolyAuth && W.PolyAuth.openModal) W.PolyAuth.openModal(); return; }
        const path = u.id + "/" + Date.now().toString(36) + "-" + g.name.toLowerCase().replace(/[^a-z0-9.\-]/g, "_").slice(-60);
        const up = await sb.storage.from("post-images").upload(path, g, { cacheControl: "31536000", upsert: false, contentType: g.type });
        if (up.error) throw up.error;
        const url = sb.storage.from("post-images").getPublicUrl(path).data.publicUrl;
        swap("![" + alt + "](" + url + ")"); say((k === "image" ? "Picture" : k === "video" ? "Video" : "Audio") + " uploaded ✓");
      } catch (err) { swap(""); say("Couldn't add " + f.name + ": " + ((err && err.message) || "upload failed") + ". Paste a link instead.", true); }
    }

    // YouTube from a chosen time, and timestamps that jump it
    function youtube() {
      const [, , x] = sel();
      ask("Add a YouTube video", [["Video address (watch, youtu.be, shorts or live)", "url", P.youtube(x) ? x : ""], ["Start at (like 1:30, optional)", "from", ""], ["Title", "title", P.youtube(x) ? "" : x.trim().slice(0, 120)]], (v) => {
        const y = P.youtube(v.url); if (!y) return say("That isn't a YouTube video address.", true);
        const t0 = v.from ? P.secs(v.from) : y.t; insert("[" + (v.title || "Watch the video") + "](https://youtu.be/" + y.v + (t0 ? "?t=" + t0 : "") + ")", { block: true });
        say("On a line of its own it shows as a player. Times you write later, like 2:15, jump to that moment.");
      }, null, "Paste a link copied at a moment (Share → Start at), or type the start time.");
    }
    function stamp() {
      const ids = [...t.value.matchAll(/https?:\/\/\S+/g)].map((m) => P.youtube(m[0].replace(/\)+$/, ""))).filter(Boolean), y = ids[ids.length - 1];
      ask("Add a timestamp", [["Time (like 4:05 or 1:02:30)", "at", ""], ["Label (optional)", "label", ""], ...(y ? [] : [["YouTube address", "url", ""]])], (v) => {
        const z = y || P.youtube(v.url || ""), s = P.secs(v.at); if (!z) return say("Add a YouTube video first, or give its address.", true); if (!s && v.at.trim() !== "0:00") return say("Write the time like 4:05.", true);
        insert("[" + P.clock(s) + (v.label ? " " + v.label : "") + "](https://youtu.be/" + z.v + "?t=" + s + ")");
      }, null, y ? "It jumps the last video in your text to that moment." : "");
    }

    // A formula builder: symbols, a live preview, inline or on its own line
    function mathDialog() {
      const d = dialog("Formula builder"), f = d.querySelector("form"), [, , x] = sel();
      f.insertAdjacentHTML("beforeend", '<label class="grid gap-1 text-sm font-semibold">LaTeX<textarea name="tex" rows="3" class="field font-mono" spellcheck="false"></textarea></label><div class="mde-sym" role="group" aria-label="Symbols"></div><div class="mde-mprev" aria-live="polite"></div><fieldset class="flex flex-wrap gap-4 text-sm"><legend class="sr-only">Placement</legend><label class="flex items-center gap-2"><input type="radio" name="how" value="inline" checked> In the line</label><label class="flex items-center gap-2"><input type="radio" name="how" value="block"> On its own line</label><label class="ml-auto flex items-center gap-2">Draw with <select name="engine" class="field py-1"><option value="katex">KaTeX (fast)</option><option value="mathjax">MathJax (more commands)</option></select></label></fieldset>');
      const ta = f.tex, sy = f.querySelector(".mde-sym"), pv = f.querySelector(".mde-mprev"); ta.value = x.replace(/^\$+|\$+$/g, ""); f.engine.value = P.store.get("mathEngine", "katex");
      SYMBOLS.forEach(([s, l]) => { const b = h("button", { type: "button", title: s }, esc(l)); b.onclick = () => { const a = ta.selectionStart; ta.setRangeText(s, a, ta.selectionEnd, "end"); ta.focus(); draw(); }; sy.append(b); });
      let n = 0; const draw = async () => { const k = ++n, v = ta.value.trim(); const html = v ? await P.markdown("$$" + v + "$$") : '<span class="text-gray-500">The formula appears here.</span>'; if (k === n) pv.innerHTML = html; };
      ta.addEventListener("input", draw); f.engine.onchange = () => { P.store.set("mathEngine", f.engine.value); draw(); refresh(); };
      buttons(d, "Insert", () => { const v = ta.value.trim(); if (!v) return; f.how.value === "block" ? insert("$$\n" + v + "\n$$", { block: true }) : insert("$" + v + "$"); });
      d.showModal(); ta.focus(); draw();
    }

    function help() {
      const d = dialog("Writing help"), f = d.querySelector("form");
      f.insertAdjacentHTML("beforeend", '<div class="max-h-[60vh] overflow-auto text-sm"><table class="w-full text-left"><tbody>' + [
        ["**bold**, _italic_, ~~struck~~, `code`", "Ctrl+B, Ctrl+I, Ctrl+Shift+X, Ctrl+E"], ["## Heading", "H2 / H3 buttons"], ["- item, 1. item, - [ ] task", "Enter carries the list on; Tab indents"],
        ["[text](https://…)", "Ctrl+K; paste a link over selected text"], ["![caption](picture address)", "Or drop, paste or upload a picture"], ["A YouTube or Vimeo link on its own line", "Shows as a player. Add ?t=90 or pick a start time"],
        ["2:15 written in the text", "Jumps the post's video to that moment"], ["A .mp4 / .webm / .mp3 link on its own line", "Plays in the page"], ["$x^2$ and $$\\int_0^1 x\\,dx$$", "Formulas, drawn by KaTeX or MathJax"],
        ["> [!TIP] Text", "Note, tip, important, warning or caution box"], ["| a | b |\\n| --- | --- |", "Tables"], ["<details><summary>…</summary> … </details>", "A fold-away answer"], ["```python … ```", "Code with colours"]].map((r) => "<tr class=\"border-b border-gray-200 dark:border-white/10\"><td class=\"py-2 pr-3 font-mono text-xs\">" + esc(r[0]).replace(/\\n/g, "<br>") + '</td><td class="py-2">' + esc(r[1]) + "</td></tr>").join("") + "</tbody></table></div>");
      buttons(d, null); d.showModal();
    }

    // Small dialogs
    function dialog(title) { const d = h("dialog", { class: "mde-dlg", "aria-label": title }); d.innerHTML = '<form method="dialog"><h2>' + esc(title) + "</h2></form>"; document.body.append(d); d.addEventListener("close", () => { d.remove(); t.focus(); }); d.addEventListener("click", (e) => { if (e.target === d) d.close(); }); return d; }
    function buttons(d, ok, run, extra) {
      const f = d.querySelector("form"), row = h("div", { class: "flex flex-wrap items-center justify-end gap-2 pt-1" });
      if (extra) { const b = h("button", { type: "button", class: "btn btn-line mr-auto" }, esc(extra.label)); b.onclick = () => { d.close(); extra.run(); }; row.append(b); }
      const c = h("button", { type: "submit", value: "cancel", class: "btn btn-line" }, ok ? "Cancel" : "Close"); row.append(c);
      if (ok) { const b = h("button", { type: "submit", value: "ok", class: "btn btn-primary" }, esc(ok)); row.append(b); f.addEventListener("submit", (e) => { if (e.submitter === b) { e.preventDefault(); d.close(); run(); } }); }
      f.append(row);
    }
    function ask(title, fields, done, extra, hint) {
      const d = dialog(title), f = d.querySelector("form");
      if (hint) f.append(h("p", { class: "text-sm text-gray-600 dark:text-gray-300" }, esc(hint)));
      fields.forEach(([label, name, value, opts]) => { const l = h("label", { class: "grid gap-1 text-sm font-semibold" }, esc(label)); const i = opts ? h("select", { name, class: "field" }, opts.map((o) => '<option value="' + esc(o) + '">' + esc(o[0] + o.slice(1).toLowerCase()) + "</option>").join("")) : h(name === "text" && fields.length === 2 && title.includes("box") ? "textarea" : "input", { name, class: "field font-normal", autocomplete: "off", ...(name === "url" ? { type: "url", inputmode: "url" } : {}) }); i.value = value; l.append(i); f.append(l); });
      buttons(d, "Add", () => { const v = {}; fields.forEach(([, n]) => (v[n] = f[n].value.trim())); done(v); }, extra);
      d.showModal(); const first = [...f.querySelectorAll("input,textarea")].find((i) => !i.value) || f.querySelector("input,textarea,select"); first && first.focus();
    }

    // Drafts
    if (draftKey && !t.value) { const d = P.store.get(draftKey, null); if (d && d.v) { setVal(t, d.v); say("Your unsent draft from " + new Date(d.at).toLocaleString() + " is back."); } }
    if (!head) view(t.dataset.mdView || "write", true); refresh();
    if (W.matchMedia && !head) W.matchMedia("(max-width: 47.99rem)").addEventListener("change", () => mode === "split" && view("split", true));
    return { view, refresh, el: box, act };
  }

  W.PolyEditor = { make, scan: () => document.querySelectorAll("textarea[data-md]:not([data-md-on])").forEach(make) };
  W.PolyEditor.scan();
})();
