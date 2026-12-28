// Shared browser helpers. Loaded once in <head>; everything hangs off window.Poly.
(function () {
  const W = window;
  const root = W.__root || "/";
  const index = W.__flat ? "index.html" : "";

  // Resolve a site path ("blog/x/?a=1#b") from any page, on any host or sub-folder.
  W.polyUrl = function (path) {
    path = String(path || "").replace(/^\/+/, "");
    const m = path.match(/^([^?#]*)(.*)$/);
    let p = m[1];
    if (p && !/\.[a-z0-9]+$/i.test(p) && !p.endsWith("/")) p += "/";
    if (!p || p.endsWith("/")) p += index;
    return root + p + m[2] || "./";
  };

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  };

  // Initials avatar, drawn locally: no third-party avatar service sees your readers.
  const HUES = ["#2a3bd1", "#08807c", "#cc3a2a", "#7440c4", "#a35f00", "#bd2f73", "#2b7d37", "#0b74b8"];
  function avatar(name) {
    name = String(name || "?").trim() || "?";
    let h = 0; for (const c of name) h = (h * 31 + c.codePointAt(0)) >>> 0;
    const ini = name.split(/[\s._-]+/).filter(Boolean).slice(0, 2).map((w) => [...w][0].toUpperCase()).join("") || "?";
    return "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="' + HUES[h % HUES.length] + '"/><text x="40" y="51" font-family="system-ui,sans-serif" font-size="31" font-weight="650" text-anchor="middle" fill="#fff">' + esc(ini) + "</text></svg>");
  }

  function when(iso) {
    const s = (Date.now() - new Date(iso).getTime()) / 1000;
    if (isNaN(s)) return "";
    const f = (n, u) => n + " " + u + (n === 1 ? "" : "s") + " ago";
    if (s < 60) return "just now";
    if (s < 3600) return f(Math.floor(s / 60), "minute");
    if (s < 86400) return f(Math.floor(s / 3600), "hour");
    if (s < 2592000) return f(Math.floor(s / 86400), "day");
    if (s < 31536000) return f(Math.floor(s / 2592000), "month");
    return f(Math.floor(s / 31536000), "year");
  }

  function toast(msg) {
    let box = document.getElementById("toasts");
    if (!box) { box = document.createElement("div"); box.id = "toasts"; box.setAttribute("role", "status"); box.setAttribute("aria-live", "polite"); document.body.appendChild(box); }
    const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; box.appendChild(t);
    setTimeout(() => t.remove(), 3200);
  }

  // Promise-based confirm that works everywhere, including embedded frames.
  function ask(title, body, yes, no) {
    return new Promise((done) => {
      const d = document.createElement("dialog"); d.className = "sheet"; d.setAttribute("aria-label", title);
      d.innerHTML = '<h2 class="font-serif text-xl font-bold"></h2><p class="mt-2"></p><form method="dialog" class="mt-5 flex flex-wrap justify-end gap-3"><button class="btn btn-line" value="no"></button><button class="btn btn-primary" value="yes"></button></form>';
      d.querySelector("h2").textContent = title; d.querySelector("p").textContent = body || "";
      const b = d.querySelectorAll("button"); b[0].textContent = no || "Cancel"; b[1].textContent = yes || "OK";
      d.addEventListener("close", () => { done(d.returnValue === "yes"); d.remove(); });
      document.body.appendChild(d); d.showModal();
    });
  }

  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); }
    catch (e) {
      const a = document.createElement("textarea"); a.value = text; a.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(a); a.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch (e2) {} a.remove();
      if (!ok) { toast("Copying is blocked here. Select the text and copy it instead."); return false; }
    }
    toast(msg || "Copied"); return true;
  }

  const loaded = {};
  function script(name) {
    return loaded[name] || (loaded[name] = new Promise((ok, no) => {
      const s = document.createElement("script"); s.src = W.polyUrl("vendor/" + name); s.onload = ok;
      s.onerror = () => { delete loaded[name]; no(new Error("Could not load " + name)); };
      document.head.appendChild(s);
    }));
  }
  function css(name) {
    if (document.querySelector('link[data-v="' + name + '"]')) return;
    const l = document.createElement("link"); l.rel = "stylesheet"; l.dataset.v = name; l.href = W.polyUrl("vendor/" + name); document.head.appendChild(l);
  }

  // Markdown + LaTeX to sanitised HTML. Math is lifted out first so Markdown can't mangle it.
  // Maths uses KaTeX; anything KaTeX can't draw (and everything, if the reader picks MathJax) is drawn by MathJax instead.
  // After sanitising, video links on a line of their own become players, timestamps seek the video, and > [!NOTE] becomes a callout.
  async function markdown(src) {
    css("katex.css");
    await Promise.all([script("marked.js"), script("purify.js"), script("katex.js")]);
    const kept = [], jax = store.get("mathEngine", "katex") === "mathjax";
    const keep = (h) => { kept.push(h); return "@@" + "K" + (kept.length - 1) + "@@"; };
    const tex = (x, d) => { x = x.trim(); if (!jax) try { return W.katex.renderToString(x, { displayMode: d, output: "html", throwOnError: true }); } catch (e) {} return '<span class="mj-pending" data-d="' + (d ? 1 : 0) + '">' + esc(x) + "</span>"; };
    src = String(src || "")
      .replace(/```[\s\S]*?(```|$)|`[^`\n]+`/g, (m) => keep({ raw: m }))
      .replace(/\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]/g, (m, a, b) => keep(tex(a || b, true)))
      .replace(/\$(?!\s)([^$\n]+?)(?<!\s)\$(?!\d)|\\\(([\s\S]+?)\\\)/g, (m, a, b) => keep(tex(a || b, false)));
    src = src.replace(/@@K(\d+)@@/g, (m, i) => (kept[i].raw ? kept[i].raw : m)).replace(/\]\(media:([\w-]{4,40})\)/g, "](#poly-media-$1)");
    let html = W.marked.parse(src, { breaks: true, gfm: true });
    html = html.replace(/@@K(\d+)@@/g, (m, i) => (typeof kept[i] === "string" ? kept[i] : m));
    html = W.DOMPurify.sanitize(html, { ADD_ATTR: ["target"], FORBID_TAGS: ["style", "form", "iframe"] });
    return enrich(html.replace(/<a href="http/g, '<a target="_blank" rel="noopener noreferrer" href="http'));
  }

  // Reads a YouTube address: video id, start time in seconds (t=1h2m3s, t=90, start=, #t=) and playlist.
  function youtube(h) {
    let u; try { u = new URL(h, location.href); } catch (e) { return null; }
    const host = u.hostname.replace(/^(www|m|music)\./, ""), p = u.pathname.split("/").filter(Boolean);
    let v = host === "youtu.be" ? p[0] : /^(youtube|youtube-nocookie)\.com$/.test(host) ? (p[0] === "watch" ? u.searchParams.get("v") : /^(shorts|embed|live|v)$/.test(p[0]) ? p[1] : "") : "";
    if (!/^[\w-]{11}$/.test(v || "")) return null;
    const t = secs(u.searchParams.get("t") || u.searchParams.get("start") || (u.hash.match(/t=([\w:]+)/) || [])[1] || ""), l = u.searchParams.get("list");
    return { v, t, l: /^[\w-]{10,64}$/.test(l || "") ? l : "" };
  }
  const secs = (s) => { s = String(s || "").trim(); if (/^\d+$/.test(s)) return +s; if (/^(\d+:)?\d{1,2}:\d{2}$/.test(s)) return s.split(":").reduce((a, b) => a * 60 + +b, 0); const m = s.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/); return m && s ? (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0) : 0; };
  const clock = (n) => { n = Math.max(0, Math.floor(n)); const h = Math.floor(n / 3600), m = Math.floor((n % 3600) / 60), s = n % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s).padStart(2, "0"); };
  const kind = (h) => { const p = String(h).split(/[?#]/)[0].toLowerCase(); return /\.(mp4|webm|mov|m4v|ogv)$/.test(p) ? "video" : /\.(mp3|m4a|wav|oga|ogg|flac|aac)$/.test(p) ? "audio" : ""; };
  const safe = (h) => /^https:\/\//.test(h) || /^#poly-media-/.test(h);
  function enrich(html) {
    const t = document.createElement("template"); t.innerHTML = html; const r = t.content, el = (n, a, c) => { const e = document.createElement(n); for (const k in a || {}) e.setAttribute(k, a[k]); if (c) e.append(...[].concat(c)); return e; };
    const alone = (a) => { const p = a.parentElement; return p && p.tagName === "P" && p.children.length === 1 && p.textContent.trim() === a.textContent.trim() ? p : null; };
    const player = (y, title) => { const f = el("figure", { class: "md-embed" }), u = "https://www.youtube.com/watch?v=" + y.v + (y.t ? "&t=" + y.t : "") + (y.l ? "&list=" + y.l : "");
      f.append(el("div", { class: "md-video", "data-yt": y.v }, el("a", { href: u, "data-inline": "", "data-title": title, class: "md-yt" }, [el("img", { src: "https://i.ytimg.com/vi/" + y.v + "/hqdefault.jpg", alt: "", loading: "lazy", "data-fallback": "" }), el("span", { class: "md-play", "aria-hidden": "true" }), el("span", { class: "sr-only" }, "Play video: " + title)])),
        el("figcaption", {}, [title + (y.t ? " · starts at " + clock(y.t) : "") + " · ", el("a", { href: u, class: "link" }, "Open in the player"), " · ", el("a", { href: u, "data-ext": "", target: "_blank", rel: "noopener noreferrer", class: "link" }, "YouTube")])); return f; };
    const media = (k, src, title) => { const f = el("figure", { class: "md-embed" }), m = el(k, { controls: "", preload: "metadata", playsinline: "" }); if (/^#poly-media-/.test(src)) m.dataset.media = src.slice(12); else m.src = src; f.append(m); if (title) f.append(el("figcaption", {}, title)); return f; };
    r.querySelectorAll("a[href]").forEach((a) => { const h = a.getAttribute("href"), y = youtube(h), p = alone(a); if (!safe(h) && !/^\//.test(h)) return;
      const label = a.textContent.trim(), titled = label && label !== h && !/^https?:\/\//.test(label) ? label : "";
      if (y && p && !/^\d{1,2}:\d{2}/.test(label)) return p.replaceWith(player(y, titled || "YouTube video"));
      if (y) { a.dataset.yt = y.v; a.dataset.seek = y.t; a.classList.add("md-ts"); if (!titled) a.textContent = "YouTube video" + (y.t ? " at " + clock(y.t) : ""); return; }
      const vm = h.match(/^https:\/\/(?:www\.)?vimeo\.com\/(\d{5,12})(?:[/?#]|$)/);
      if (vm && p) { const tt = secs((h.match(/#t=([\w:]+)/) || [])[1]); return p.replaceWith(el("figure", { class: "md-embed" }, [el("div", { class: "md-video" }, el("button", { type: "button", class: "md-lite", "data-src": "https://player.vimeo.com/video/" + vm[1] + "?autoplay=1&dnt=1" + (tt ? "#t=" + tt + "s" : ""), "aria-label": "Play video: " + (titled || "Vimeo video") }, el("span", { class: "md-play", "aria-hidden": "true" }))), el("figcaption", {}, (titled || "Vimeo video") + " · Vimeo")])); }
      const k = kind(h); if (k && p) return p.replaceWith(media(k, h, titled));
      if (p && /^https:/.test(h) && !titled) { a.classList.add("md-card"); a.replaceChildren(el("b", {}, new URL(h).hostname.replace(/^www\./, "")), el("span", {}, h.replace(/^https:\/\/(www\.)?/, ""))); } });
    r.querySelectorAll("img").forEach((i) => { const s = i.getAttribute("src") || ""; i.loading = "lazy"; i.classList.add("md-img"); const k = kind(s), p = i.parentElement;
      if (k && safe(s)) { const f = media(k, s, i.alt); p && p.tagName === "P" && p.textContent.trim() === "" && p.children.length === 1 ? p.replaceWith(f) : i.replaceWith(f); }
      else if (/^#poly-media-/.test(s)) { i.removeAttribute("src"); i.dataset.media = s.slice(12); } });
    r.querySelectorAll("blockquote").forEach((b) => { const p = b.firstElementChild, m = p && p.tagName === "P" && p.innerHTML.match(/^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(<br>)?/i); if (!m) return; const k = m[1].toLowerCase(); p.innerHTML = p.innerHTML.slice(m[0].length); if (!p.textContent.trim() && !p.children.length) p.remove(); b.classList.add("md-callout", "md-" + k); b.prepend(el("p", { class: "md-callout-t" }, k[0].toUpperCase() + k.slice(1))); });
    r.querySelectorAll('input[type="checkbox"]').forEach((c) => { const li = c.closest("li"); c.setAttribute("aria-label", ((li && li.textContent.trim()) || "Item") + (c.checked ? " (done)" : " (to do)")); });
    r.querySelectorAll("table").forEach((x) => { if (!x.parentElement || !x.parentElement.classList.contains("md-table")) x.replaceWith(el("div", { class: "md-table" }, x.cloneNode(true))); });
    // Times written in the text (1:23 or [1:02:03]) seek the post's video, when it has exactly one
    const vids = [...new Set([...r.querySelectorAll(".md-video[data-yt]")].map((d) => d.dataset.yt))];
    if (vids.length === 1) { const walk = document.createTreeWalker(r, NodeFilter.SHOW_TEXT), hits = []; let n; while ((n = walk.nextNode())) if (n.parentElement && !n.parentElement.closest("a,code,pre,.katex,.mj-pending,figcaption") && /(^|[\s(\[])(\d{1,2}:)?\d{1,2}:\d{2}(?=$|[\s)\],.;!?])/.test(n.data)) hits.push(n);
      hits.forEach((n) => { const f = document.createDocumentFragment(); let last = 0; n.data.replace(/(^|[\s(\[])((?:\d{1,2}:)?\d{1,2}:\d{2})(?=$|[\s)\],.;!?])/g, (m, pre, ts, at) => { f.append(n.data.slice(last, at) + pre); f.append(el("a", { href: "https://www.youtube.com/watch?v=" + vids[0] + "&t=" + secs(ts), class: "md-ts", "data-yt": vids[0], "data-seek": secs(ts) }, ts)); last = at + m.length; return m; }); f.append(n.data.slice(last)); n.replaceWith(f); }); }
    const d = document.createElement("div"); d.append(r); return d.innerHTML;
  }
  // A timestamp jumps the video already in the post, if there is one; otherwise the site's player opens at that time
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a.md-ts"), b = e.target.closest && e.target.closest("button.md-lite");
    if (b) { const f = document.createElement("iframe"); f.src = b.dataset.src; f.title = b.getAttribute("aria-label") || "Video"; f.className = "absolute inset-0 h-full w-full"; f.allow = "autoplay; fullscreen; picture-in-picture"; f.allowFullscreen = true; f.referrerPolicy = "strict-origin-when-cross-origin"; b.replaceWith(f); return; }
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    let box = null; for (let p = a.parentElement; p && !box; p = p.parentElement) box = p.querySelector('.md-video[data-yt="' + a.dataset.yt + '"]');
    if (!box || !W.PolyPlayer) return; e.preventDefault(); e.stopPropagation();
    const t = +a.dataset.seek || 0, title = (box.querySelector("a") || {}).dataset ? (box.querySelector("a[data-title]") || box).dataset.title : "Video", f = W.PolyPlayer.frame({ v: a.dataset.yt, t, l: "" }, title || "Video");
    box.replaceChildren(f); box.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, true);

  // Things that appear in rendered posts after the fact: formulas for MathJax, pictures and videos kept on this device, and editors for text boxes
  let mj = null;
  const mathjax = () => mj || (mj = (W.MathJax = { startup: { typeset: false }, svg: { fontCache: "local" }, options: { enableMenu: false } }, script("mathjax.js").then(() => W.MathJax.startup.promise)));
  async function settle() {
    const p = document.querySelectorAll(".mj-pending:not([data-busy])");
    if (p.length) { p.forEach((x) => (x.dataset.busy = "")); try { await mathjax(); for (const x of p) { const n = await W.MathJax.tex2svgPromise(x.textContent, { display: x.dataset.d === "1" }); x.classList.replace("mj-pending", "mj-done"); x.replaceChildren(n); } } catch (e) { p.forEach((x) => x.classList.add("mj-failed")); } }
    document.querySelectorAll("[data-media]:not([data-busy])").forEach(async (x) => { x.dataset.busy = ""; const b = await Media.get(x.dataset.media).catch(() => null); if (!b) { x.replaceWith(Object.assign(document.createElement("span"), { className: "md-missing", textContent: "This picture or video is kept on another device." })); return; }
      const u = URL.createObjectURL(b), k = b.type.split("/")[0]; if (x.tagName === "IMG" && k !== "image") { const m = document.createElement(k === "audio" ? "audio" : "video"); m.controls = true; m.src = u; x.replaceWith(m); } else x.src = u; });
    const t = document.querySelector("textarea[data-md]:not([data-md-on])"); if (t) W.Poly.editor().catch(() => {});
  }
  let pend = 0; const soon = () => { if (!pend) pend = requestAnimationFrame(() => { pend = 0; settle(); }); };
  if (W.MutationObserver) document.addEventListener("DOMContentLoaded", () => { new MutationObserver(soon).observe(document.body, { childList: true, subtree: true }); soon(); });

  // Pictures and videos kept in this browser (for notes that never leave the device). Text refers to them as media:<id>.
  const Media = (() => { let dbp; const db = () => (dbp ||= new Promise((ok, no) => { const r = indexedDB.open("poly-media", 1); r.onupgradeneeded = () => r.result.createObjectStore("m"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
    const run = async (mode, f) => { const d = await db(); return new Promise((ok, no) => { const tx = d.transaction("m", mode), q = f(tx.objectStore("m")); tx.oncomplete = () => ok(q && q.result); tx.onerror = () => no(tx.error); }); };
    return { put: async (blob) => { const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8); await run("readwrite", (s) => s.put(blob, id)); return id; }, get: (id) => run("readonly", (s) => s.get(id)) }; })();
  async function highlight(el) {
    if (!el || !el.querySelector("pre code")) return;
    try { css("highlight.css"); await script("highlight.js"); el.querySelectorAll("pre code").forEach((c) => W.hljs.highlightElement(c)); } catch (e) {}
  }
  W.polyHighlight = highlight;

  // Shared database (Supabase). If it can't be reached (offline, blocked, paused),
  // resolves to null and every feature falls back to this browser's storage.
  let dbp = null;
  // Safety tools (safety.js), loaded when someone first posts, reports or hides something.
  const safety = () => (loaded["safety"] ||= new Promise((ok, no) => { const s = document.createElement("script"); s.src = W.polyUrl("safety.js"); s.onload = ok; s.onerror = () => { delete loaded["safety"]; no(new Error("safety")); }; document.head.appendChild(s); })).then(() => W.PolySafety);
  // Every way of posting in public goes through here, so the rules are agreed to once, before the first one.
  const POSTS = /\/rest\/v1\/(comments|questions|answers|user_posts|feedback)(\?|$)|\/rpc\/(chat_send|chat_open)(\?|$)|\/storage\/v1\/object\//;
  async function guarded(u, o) {
    if (o && o.method === "POST" && POSTS.test(String(u && u.url ? u.url : u)) && !(await (await safety()).agree()))
      return new Response(JSON.stringify({ code: "P0001", message: "Nothing was posted. To post, agree to the community rules first." }), { status: 400, headers: { "Content-Type": "application/json" } });
    return fetch(u, o);
  }
  const isHidden = (author, name) => { const h = store.get("polyHidden", {}); return !!((author && h["id:" + author]) || (!author && h["n:" + String(name || "Anonymous").trim().toLowerCase()])); };
  /** Report and Hide buttons for something written by someone else. kind: comment, question, answer, post, profile, ai */
  const flagButtons = (kind, id, text, author, name, cls) => {
    const me = W.PolyAuth && W.PolyAuth.user, a = (o) => esc(JSON.stringify(o)); if (author && me && me.id === author) return ""; cls = cls || "min-h-9 font-semibold text-gray-600 dark:text-gray-300"; safety().catch(() => {});
    return '<button type="button" class="' + cls + '" data-report="' + a({ kind, id, text: String(text || "").slice(0, 4000), name }) + '">Report</button>' + (kind === "ai" ? "" : '<button type="button" class="' + cls + '" data-hide="' + a({ author, name: name || "Anonymous" }) + '">Hide this person</button>');
  };

  W.polyDB = function () {
    return dbp || (dbp = (async () => {
      const c = W.__db; if (!c || !c.url || !c.key) return null;
      try {
        const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 6000);
        const r = await fetch(c.url + "/rest/v1/article_likes?select=slug&limit=1", { headers: { apikey: c.key }, signal: ctl.signal });
        clearTimeout(t); if (!r.ok && r.status >= 500) throw 0;
        await script("supabase.js");
        return (W.PolySB = W.supabase.createClient(c.url, c.key, { global: { fetch: guarded } }));
      } catch (e) { return null; }
    })());
  };

  let sidx = null;
  const searchIndex = () => sidx || (sidx = fetch(W.polyUrl("search-index.json")).then((r) => { if (!r.ok) throw 0; return r.json(); }).catch((e) => { sidx = null; throw e; }));

  W.Poly = { esc, store, avatar, when, toast, ask, copy, script, css, markdown, highlight, searchIndex, url: W.polyUrl, youtube, secs, clock, media: Media, safety, isHidden, flagButtons,
    /** Loads the shared Markdown and maths editor; it then turns every textarea[data-md] into one. */
    editor: () => (loaded["editor"] ||= new Promise((ok, no) => { const s = document.createElement("script"); s.src = W.polyUrl("editor.js"); s.onload = ok; s.onerror = () => { delete loaded["editor"]; no(new Error("editor")); }; document.head.appendChild(s); })).then(() => W.PolyEditor && W.PolyEditor.scan()),
    /** The part after /code/ that opens a program in the code editor. */
    code: (lang, src, inp) => { const b = (s) => { let o = ""; for (const c of new TextEncoder().encode(s)) o += String.fromCharCode(c); return btoa(o).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }; return "#" + lang + "/" + b(src) + (inp ? "/" + b(inp) : ""); } };

  // Remote pictures that can't load fall back quietly.
  document.addEventListener("error", (e) => { const t = e.target; if (t && t.tagName === "IMG" && t.dataset.fallback !== undefined) t.remove(); }, true);
})();
