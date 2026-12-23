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
  async function markdown(src) {
    css("katex.css");
    await Promise.all([script("marked.js"), script("purify.js"), script("katex.js")]);
    const kept = [];
    const keep = (h) => { kept.push(h); return "@@" + "K" + (kept.length - 1) + "@@"; };
    const tex = (x, d) => W.katex.renderToString(x.trim(), { displayMode: d, output: "html", throwOnError: false });
    src = String(src || "")
      .replace(/```[\s\S]*?(```|$)|`[^`\n]+`/g, (m) => keep({ raw: m }))
      .replace(/\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]/g, (m, a, b) => keep(tex(a || b, true)))
      .replace(/\$(?!\s)([^$\n]+?)(?<!\s)\$(?!\d)|\\\(([\s\S]+?)\\\)/g, (m, a, b) => keep(tex(a || b, false)));
    src = src.replace(/@@K(\d+)@@/g, (m, i) => (kept[i].raw ? kept[i].raw : m));
    let html = W.marked.parse(src, { breaks: true, gfm: true });
    html = html.replace(/@@K(\d+)@@/g, (m, i) => (typeof kept[i] === "string" ? kept[i] : m));
    html = W.DOMPurify.sanitize(html, { ADD_ATTR: ["target"], FORBID_TAGS: ["style", "form", "iframe"] });
    return html.replace(/<a href="http/g, '<a target="_blank" rel="noopener noreferrer" href="http');
  }
  async function highlight(el) {
    if (!el || !el.querySelector("pre code")) return;
    try { css("highlight.css"); await script("highlight.js"); el.querySelectorAll("pre code").forEach((c) => W.hljs.highlightElement(c)); } catch (e) {}
  }
  W.polyHighlight = highlight;

  // Shared database (Supabase). If it can't be reached (offline, blocked, paused),
  // resolves to null and every feature falls back to this browser's storage.
  let dbp = null;
  W.polyDB = function () {
    return dbp || (dbp = (async () => {
      const c = W.__db; if (!c || !c.url || !c.key) return null;
      try {
        const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 6000);
        const r = await fetch(c.url + "/rest/v1/article_likes?select=slug&limit=1", { headers: { apikey: c.key }, signal: ctl.signal });
        clearTimeout(t); if (!r.ok && r.status >= 500) throw 0;
        await script("supabase.js");
        return (W.PolySB = W.supabase.createClient(c.url, c.key));
      } catch (e) { return null; }
    })());
  };

  let sidx = null;
  const searchIndex = () => sidx || (sidx = fetch(W.polyUrl("search-index.json")).then((r) => { if (!r.ok) throw 0; return r.json(); }).catch((e) => { sidx = null; throw e; }));

  W.Poly = { esc, store, avatar, when, toast, ask, copy, script, css, markdown, highlight, searchIndex, url: W.polyUrl,
    /** The part after /code/ that opens a program in the code editor. */
    code: (lang, src, inp) => { const b = (s) => { let o = ""; for (const c of new TextEncoder().encode(s)) o += String.fromCharCode(c); return btoa(o).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }; return "#" + lang + "/" + b(src) + (inp ? "/" + b(inp) : ""); } };

  // Remote pictures that can't load fall back quietly.
  document.addEventListener("error", (e) => { const t = e.target; if (t && t.tagName === "IMG" && t.dataset.fallback !== undefined) t.remove(); }, true);
})();
