// Threaded discussion. Uses the shared database when it's reachable and keeps
// comments in this browser when it isn't, telling the reader which one applies.
window.PolyComments = function (root, startSlug, opts) {
  const { esc, store, avatar, when, toast } = window.Poly;
  opts = opts || {};
  let slug = startSlug, sort = "new", sb = null, user = null, all = [];
  const uid = "c" + Math.random().toString(36).slice(2, 7);
  root.innerHTML =
    '<div class="mb-4 flex flex-wrap items-center justify-between gap-3"><h2 class="font-serif text-2xl font-bold text-gray-900 dark:text-white"><span data-h></span> <span data-n class="font-sans text-base font-normal text-gray-500"></span></h2>' +
    '<div class="flex gap-1" role="group" aria-label="Sort comments"><button type="button" data-sort="new" class="filter-chip active" aria-pressed="true">Newest</button><button type="button" data-sort="top" class="filter-chip" aria-pressed="false">Most liked</button></div></div>' +
    '<form data-form class="card mb-6 p-4"><div class="flex items-center gap-3"><img data-av alt="" width="40" height="40" class="h-10 w-10 rounded-full"><label class="sr-only" for="' + uid + 'n">Your name</label><input id="' + uid + 'n" data-name class="field max-w-56" maxlength="40" placeholder="Your name" autocomplete="name"></div>' +
    '<label class="sr-only" for="' + uid + 'b">Comment</label><textarea id="' + uid + 'b" data-body data-md="compact" class="field mt-3" rows="3" maxlength="1000" placeholder="Add a thought or a question. Markdown, $maths$, pictures and YouTube links (with a start time) work."></textarea>' +
    '<div class="mt-3 flex flex-wrap items-center justify-between gap-3"><span data-note class="text-sm text-gray-500"></span><button class="btn btn-primary">Post comment</button></div></form>' +
    '<div data-list class="space-y-4" aria-live="polite"></div>';
  const $ = (q) => root.querySelector(q);
  const nameIn = $("[data-name]"), bodyIn = $("[data-body]"), list = $("[data-list]"), note = $("[data-note]");
  const KEY = () => "cbx:" + slug, LK = () => "cbxL:" + slug;
  const md = (s) => esc(s)
    .replace(/`([^`]+)`/g, '<code class="rounded bg-gray-100 px-1 dark:bg-white/10">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/(^|\s)_([^_]+)_(?=\s|$|[.,;!?])/g, "$1<i>$2</i>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener nofollow" class="link">$1</a>').replace(/\n/g, "<br>");

  function paintUser() {
    const n = (user && user.name) || store.get("cbxName", "") || "";
    if (document.activeElement !== nameIn) nameIn.value = n;
    nameIn.readOnly = !!user; $("[data-av]").src = (user && user.avatar) || avatar(nameIn.value || "You");
  }
  nameIn.addEventListener("input", () => { store.set("cbxName", nameIn.value); $("[data-av]").src = avatar(nameIn.value || "You"); });
  if (window.PolyAuth) window.PolyAuth.onChange((u) => { user = u; paintUser(); });

  document.addEventListener("polyhidden", () => load());
  async function load() {
    sb = await window.polyDB();
    note.textContent = sb ? "Comments are public." : "Saved in this browser only while the shared database is out of reach.";
    const mine = store.get(KEY(), []);
    all = mine.map((c) => ({ ...c, byMe: true }));
    if (sb) {
      const r = await sb.from("comments").select("*").eq("slug", slug).order("created_at", { ascending: true });
      if (!r.error) all = (r.data || []).map((x) => ({ id: x.id, parentId: x.parent_id, name: x.name, avatar: x.avatar_url, body: x.body, likes: x.likes || 0, createdAt: x.created_at, author: x.author_id })).filter((x) => !window.Poly.isHidden(x.author, x.name)).concat(all);
    }
    render();
  }
  function item(c, reply) {
    const lk = store.get(LK(), {}), kids = all.filter((x) => x.parentId === c.id), on = !!lk[c.id];
    const pic = /^https:\/\//.test(c.avatar || "") ? c.avatar : avatar(c.name);
    return '<div class="' + (reply ? "mt-4" : "card p-4") + '"><div class="flex items-start gap-3"><img src="' + esc(pic) + '" alt="" width="36" height="36" class="h-9 w-9 shrink-0 rounded-full">' +
      '<div class="min-w-0 flex-1"><p class="text-sm"><b class="text-gray-900 dark:text-white">' + esc(c.name) + '</b> <span class="text-gray-500">' + esc(when(c.createdAt)) + "</span></p>" +
      '<div class="md-c prose prose-sm mt-1 max-w-none break-words dark:prose-invert" data-md-src="' + esc(c.id) + '"><p>' + md(c.body) + '</p></div><div class="mt-1 flex flex-wrap items-center gap-4 text-sm font-semibold">' +
      '<button type="button" data-like="' + esc(c.id) + '" aria-pressed="' + on + '" class="min-h-9 ' + (on ? "text-brand-600 dark:text-brand-300" : "text-gray-600 dark:text-gray-300") + '">' + (on ? "Liked" : "Like") + " · " + (c.likes + (on && c.byMe ? 1 : 0)) + "</button>" +
      (reply ? "" : '<button type="button" data-reply="' + esc(c.id) + '" class="min-h-9 text-gray-600 dark:text-gray-300">Reply</button>') +
      (c.byMe ? '<button type="button" data-del="' + esc(c.id) + '" class="min-h-9 text-gray-600 dark:text-gray-300">Delete</button>' : window.Poly.flagButtons("comment", c.id, c.body, c.author, c.name)) + "</div>" +
      '<div data-box="' + esc(c.id) + '"></div>' + (kids.length ? '<div class="border-l-2 border-gray-200 pl-4 dark:border-white/15">' + kids.map((k) => item(k, true)).join("") + "</div>" : "") + "</div></div></div>";
  }
  function render() {
    $("[data-h]").textContent = opts.heading || "Discussion"; $("[data-n]").textContent = all.length ? "(" + all.length + ")" : "";
    const tops = all.filter((c) => !c.parentId || !all.some((x) => x.id === c.parentId));
    tops.sort((a, b) => (sort === "top" ? b.likes - a.likes : 0) || new Date(b.createdAt) - new Date(a.createdAt));
    list.innerHTML = tops.length ? tops.map((c) => item(c)).join("") : '<p class="rounded-2xl border border-dashed border-gray-300 p-8 text-center text-gray-600 dark:border-white/20 dark:text-gray-300">No comments yet. Start the conversation.</p>';
    // Full Markdown: formulas, pictures, YouTube players from a chosen time. The quick version above shows first.
    list.querySelectorAll("[data-md-src]").forEach(async (el) => { const c = all.find((x) => String(x.id) === el.dataset.mdSrc); if (!c) return; try { el.innerHTML = await window.Poly.markdown(c.body); } catch (e) {} });
  }
  async function post(name, body, parentId) {
    name = (user && user.name) || name.trim() || "Anonymous"; body = body.trim(); if (!body) return false;
    if (sb) {
      const base = { slug, parent_id: parentId || null, name, body };
      const extra = user && user.id ? { author_id: user.id, avatar_url: user.avatar || null } : {};
      let r = await sb.from("comments").insert({ ...base, ...extra });
      if (r.error && r.error.code === "P0001") { toast(r.error.message); return false; }
      if (r.error && user) r = await sb.from("comments").insert(base);
      if (r.error) { toast("That didn't post. Please try again."); return false; }
    } else {
      const a = store.get(KEY(), []);
      a.push({ id: "loc-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), parentId: parentId || null, name, body: body.slice(0, 1000), likes: 0, createdAt: new Date().toISOString() });
      if (!store.set(KEY(), a)) { toast("This browser isn't allowing storage, so the comment can't be kept."); return false; }
    }
    toast("Comment posted"); await load(); return true;
  }
  $("[data-form]").addEventListener("submit", async (e) => {
    e.preventDefault(); if (!bodyIn.value.trim()) { bodyIn.focus(); toast("Write something first."); return; }
    const b = e.target.querySelector("button"); b.disabled = true;
    if (await post(nameIn.value, bodyIn.value, null)) bodyIn.value = ""; b.disabled = false;
  });
  root.addEventListener("click", async (e) => {
    const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
    if (d.sort) { sort = d.sort; root.querySelectorAll("[data-sort]").forEach((x) => { x.classList.toggle("active", x === b); x.setAttribute("aria-pressed", x === b); }); render(); }
    else if (d.like) {
      const lk = store.get(LK(), {}), c = all.find((x) => String(x.id) === d.like); if (!c) return;
      if (lk[c.id] && !c.byMe) return toast("You've already liked this.");
      lk[c.id] = !lk[c.id]; store.set(LK(), lk);
      if (sb && !c.byMe) { c.likes++; await sb.rpc("like_comment", { comment_id: c.id }); }
      render();
    } else if (d.del) {
      if (!(await Poly.ask("Delete this comment?", "This can't be undone.", "Delete"))) return;
      store.set(KEY(), store.get(KEY(), []).filter((c) => c.id !== d.del && c.parentId !== d.del)); load();
    } else if (d.reply) {
      const box = root.querySelector('[data-box="' + CSS.escape(d.reply) + '"]');
      if (box.firstChild) { box.innerHTML = ""; return; }
      box.innerHTML = '<form class="mt-2 flex flex-wrap gap-2"><input class="field min-w-0 flex-1" aria-label="Your reply" maxlength="1000" placeholder="Write a reply"><button class="btn btn-primary">Reply</button></form>';
      const f = box.firstChild; f.firstChild.focus();
      f.addEventListener("submit", (ev) => { ev.preventDefault(); post(nameIn.value, f.firstChild.value, d.reply); });
    }
  });
  paintUser(); load();
  return { room(s, heading) { slug = s; opts.heading = heading; all = []; render(); load(); } };
};
