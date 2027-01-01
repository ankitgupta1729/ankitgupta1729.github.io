// Searching, filtering, saving and tracking jobs on /jobs. Everything a visitor chooses stays in this browser.
(function () {
  const P = window.Poly, url = window.polyUrl, $ = (i) => document.getElementById(i), { esc, store, toast } = P, { kinds: KIND, prep: PREP } = window.JOBS_PAGE;
  const MODE = { remote: "Remote", hybrid: "Hybrid", onsite: "On site" }, STAGE = { saved: "Saved", applied: "Applied", interview: "Interview", offer: "Offer", closed: "Not going ahead" };
  const form = $("jf"), filters = $("filters"), list = $("jl"), DAY = 864e5, today = new Date(Date.now() + 5.5 * 36e5).toISOString().slice(0, 10);
  let J = [], byId = new Map(), tab = "all", shown = 20, open = "", mine = store.get("jobsMine", {}), skills = store.get("jobsSkills", []), since = "", ready = false;

  const day = (d) => (d ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(d + "T00:00:00Z")) : "");
  const ago = (d) => { const n = Math.round((Date.parse(today) - Date.parse(d)) / DAY); return n <= 0 ? "today" : n === 1 ? "yesterday" : n < 31 ? n + " days ago" : day(d); };
  const years = (j) => (j.l === "intern" ? "Internship" : j.y ? (j.y[1] ? j.y[0] + " to " + j.y[1] + " years" : j.y[0] ? j.y[0] + "+ years" : "Freshers") : j.l === "fresher" ? "Freshers" : "");
  const place = (j) => [j.c.join(", ") || j.a || (j.w === "remote" ? "" : "India"), j.w ? MODE[j.w] : ""].filter(Boolean).join(" · ") || "India";
  const has = (j) => skills.filter((s) => j.s.some((x) => x.toLowerCase() === s.toLowerCase()));

  // Other words for the same thing, so a search finds the job whichever one the employer used.
  const SAME = { sdet: ["qa", "quality", "test", "automation"], quality: ["qa", "test", "sdet"], swe: ["software"], sre: ["reliability", "devops"], devops: ["reliability", "cloud", "sre"], analyst: ["analytics"], genai: ["llm", "generative", "ai"], infosec: ["security"], soc: ["security"], golang: ["go"], marketing: ["seo", "brand", "growth"], internship: ["intern"], trainee: ["graduate", "fresher", "intern"], qa: ["quality", "sdet", "test", "testing", "tester"], tester: ["qa", "quality", "test", "sdet"], testing: ["qa", "quality", "test", "sdet"], sde: ["software"], developer: ["engineer", "software"], programmer: ["software", "developer"], ml: ["machine learning"], ai: ["artificial intelligence", "llm", "machine learning"], frontend: ["front end", "front-end", "react"], backend: ["back end", "back-end"], fullstack: ["full stack", "full-stack"], fresher: ["graduate", "trainee", "entry", "intern", "freshers"], freshers: ["graduate", "trainee", "entry", "intern"], cyber: ["security"], cybersecurity: ["security"], js: ["javascript"], reactjs: ["react"], nodejs: ["node.js"], k8s: ["kubernetes"], bangalore: ["bengaluru"], gurgaon: ["gurugram"], hr: ["recruit", "talent", "human resources"], wfh: ["remote"] };
  const PHRASE = [[/\bfull stack\b/g, "fullstack"], [/\bfront end\b/g, "frontend"], [/\bback end\b/g, "backend"], [/\bcyber security\b/g, "cybersecurity"], [/\bmachine learning\b/g, "ml"]];
  const FILL = new Set("a an and for in of the or job jobs role roles vacancy vacancies opening openings work india".split(" "));
  const words = (q) => { q = " " + q.toLowerCase().replace(/[,;|]/g, " ") + " "; PHRASE.forEach(([a, b]) => (q = q.replace(a, b))); return q.trim().split(/\s+/).filter((w) => w && !FILL.has(w)); };
  const at = (text, w) => { let i = -1; while ((i = text.indexOf(w, i + 1)) >= 0) if (!i || !/[a-z0-9]/.test(text[i - 1])) { if (w.length > 3 || !/[a-z0-9+#]/.test(text[i + w.length] || " ")) return true; } return false; };
  /** How well a job fits the words typed; 0 when one of them is nowhere in it. */
  function score(j, ws) {
    let n = 0; for (const w of ws) { const alt = SAME[w] || []; n += at(j._t, w) ? 10 : alt.some((a) => at(j._t, a)) ? 7 : at(j._o, w) ? 9 : at(j._s, w) ? 5 : alt.some((a) => at(j._s, a)) ? 3 : 0; if (!(at(j._t, w) || at(j._o, w) || at(j._s, w) || alt.some((a) => at(j._t, a) || at(j._s, a)))) return 0; } return n || 1;
  }

  function state() {
    const all = (n) => [...filters.querySelectorAll(`input[name="${n}"]:checked`)].map((x) => x.value);
    return { q: $("jq").value.trim(), city: $("jc").value, exp: $("jy").value, k: all("k"), w: all("w"), d: $("fd").value, j: $("fj").value, o: $("fo").value, u: !!all("u").length, so: $("so").value };
  }
  function toUrl(s) {
    const p = new URLSearchParams(); for (const n of ["q", "city", "exp", "d", "j", "o"]) if (s[n]) p.set(n, s[n]); if (s.k.length) p.set("k", s.k.join(",")); if (s.w.length) p.set("w", s.w.join(",")); if (s.u) p.set("u", "1"); if (s.so !== "new") p.set("so", s.so);
    const q = p.toString(); history.replaceState(null, "", location.pathname + (q ? "?" + q : "") + (open ? "#job=" + encodeURIComponent(open) : ""));
  }
  function fromUrl() {
    const p = new URLSearchParams(location.search), pick = (el, v) => { el.value = v || ""; if (el.value !== (v || "")) el.value = ""; };
    $("jq").value = p.get("q") || ""; pick($("jc"), p.get("city")); pick($("jy"), p.get("exp")); pick($("fd"), p.get("d")); pick($("fj"), p.get("j")); pick($("fo"), p.get("o")); $("so").value = ["match", "end"].includes(p.get("so")) ? p.get("so") : "new";
    for (const n of ["k", "w"]) { const v = (p.get(n) || "").split(","); filters.querySelectorAll(`input[name="${n}"]`).forEach((x) => (x.checked = v.includes(x.value))); } filters.querySelector('input[name="u"]').checked = p.get("u") === "1";
  }

  /** Does the experience fit? true, false, or null when the posting doesn't say. */
  function fits(j, exp) {
    if (exp === "0") return j.l || (j.y && j.y[0] === 0) ? true : j.y ? false : null;
    if (j.l === "intern") return false; if (!j.y) return j.l ? false : null; const [lo, hi] = exp.split("-").map(Number), a = j.y[0], b = j.y[1] ?? Math.max(a + 4, a * 1.5); return a < hi && b > lo;
  }
  function find(s) {
    const ws = words(s.q), from = s.d ? new Date(Date.parse(today) - (s.d - 1) * DAY).toISOString().slice(0, 10) : ""; let unsaid = 0; const out = [];
    const pool = tab === "mine" ? Object.entries(mine).map(([id, m]) => byId.get(id) || index({ ...m.job, id, gone: true })) : tab === "new" ? J.filter((j) => j.f > since) : J;
    for (const j of pool) {
      if (s.k.length && !s.k.includes(j.k)) continue; if (s.city && (s.city === "remote" ? j.w !== "remote" : !j.c.includes(s.city))) continue; if (s.w.length && !s.w.includes(j.w)) continue;
      if (from && !(j.p >= from)) continue; if (s.j && (j.j || "") !== s.j) continue; if (s.o && j.o !== s.o) continue; const n = ws.length ? score(j, ws) : 1; if (!n) continue;
      if (s.exp) { const f = fits(j, s.exp); if (f === false) continue; if (f === null && !s.u) { unsaid++; continue; } }
      out.push([j, n, has(j).length]);
    }
    const late = (j) => j.e || "9", by = { new: (a, b) => (b[0].p || "").localeCompare(a[0].p || "") || a[0]._r - b[0]._r, end: (a, b) => late(a[0]).localeCompare(late(b[0])) || (b[0].p || "").localeCompare(a[0].p || ""), match: (a, b) => b[2] * 4 + b[1] - (a[2] * 4 + a[1]) || (b[0].p || "").localeCompare(a[0].p || "") };
    out.sort(tab === "mine" ? (a, b) => mine[b[0].id].at - mine[a[0].id].at : by[s.so]); return { jobs: out.map((x) => x[0]), unsaid };
  }
  const index = (j) => { j._t = (j.t + " " + (KIND[j.k] || "")).toLowerCase(); j._o = j.o.toLowerCase(); j._s = [...j.s, ...j.c, j.a || "", j.w || "", j.l || "", j.j || ""].join(" | ").toLowerCase(); return j; };

  const chip = (t, on) => `<span class="rounded-md px-2 py-0.5 text-sm ${on ? "bg-[#d8f3e5] text-[#0c4a2c] dark:bg-[#12553a] dark:text-white" : "bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-gray-200"}">${esc(t)}${on ? '<span class="sr-only"> (one of your skills)</span>' : ""}</span>`;
  function card(j) {
    const m = mine[j.id], on = open === j.id, own = has(j).map((s) => s.toLowerCase()), y = years(j), soon = j.e && Date.parse(j.e) - Date.parse(today) < 8 * DAY;
    const facts = [["Where", place(j)], ["Experience", y || "Not stated"], ["Type", j.j || "Not stated"], ["Salary", j.m || "Not stated"], ["Posted", j.p ? day(j.p) : "Not stated"], ["Apply by", j.e ? day(j.e) : "Not stated"]];
    return `<li class="card" data-id="${esc(j.id)}"><div class="flex items-start gap-3 p-5"><div class="min-w-0 flex-1"><h3 class="font-serif text-lg font-bold leading-snug"><button type="button" class="jt text-left text-gray-900 hover:underline dark:text-white" aria-expanded="${on}">${esc(j.t)}</button></h3>
      <p class="mt-0.5 font-semibold text-gray-700 dark:text-gray-200">${esc(j.o)}</p><p class="mt-1 text-gray-600 dark:text-gray-300">${esc([place(j), y].filter(Boolean).join(" · "))}${j.m ? " · " + esc(j.m) : ""}</p>
      ${j.s.length ? `<p class="mt-2.5 flex flex-wrap gap-1.5">${j.s.slice(0, on ? 10 : 5).map((s) => chip(s, own.includes(s.toLowerCase()))).join("")}</p>` : ""}
      <p class="mt-2.5 text-sm text-gray-600 dark:text-gray-300">${j.gone ? '<b class="text-[#b3261e] dark:text-[#ff8a71]">No longer on the employer\'s board</b>' : j.p ? "Posted " + ago(j.p) : "Posting date not stated"}${j.e ? ` · <span class="${soon ? "font-bold text-[#b3261e] dark:text-[#ff8a71]" : ""}">Apply by ${day(j.e)}</span>` : ""}${skills.length && j.s.length ? ` · ${own.length} of ${j.s.length} skills match yours` : ""}${m ? ` · <b>${STAGE[m.st]}</b>` : ""}</p></div>
      <button type="button" class="jsave btn btn-line !min-h-10 !px-3 !py-1" aria-pressed="${!!m}">${m ? "Saved" : "Save"}<span class="sr-only"> ${esc(j.t)}, ${esc(j.o)}</span></button></div>
      ${on ? `<div class="jd border-t border-gray-200 p-5 dark:border-white/10"><dl class="grid gap-x-6 gap-y-3 sm:grid-cols-3">${facts.map(([a, b]) => `<div><dt class="text-sm text-gray-600 dark:text-gray-300">${a}</dt><dd class="font-semibold text-gray-900 dark:text-white">${esc(b)}</dd></div>`).join("")}</dl>
        ${m ? `<div class="mt-5 grid gap-3 rounded-xl bg-gray-50 p-4 sm:grid-cols-[12rem_minmax(0,1fr)_auto] dark:bg-white/5"><div><label class="text-sm font-semibold" for="st">Where it stands</label><select id="st" class="field mt-1">${Object.entries(STAGE).map(([v, n]) => `<option value="${v}"${m.st === v ? " selected" : ""}>${n}</option>`).join("")}</select></div><div><label class="text-sm font-semibold" for="nt">My note</label><input id="nt" class="field mt-1" maxlength="300" placeholder="Referral, interview date, contact" value="${esc(m.note || "")}"></div><div class="flex items-end"><button type="button" class="jx btn btn-line">Remove</button></div></div>` : ""}
        <div class="mt-5 flex flex-wrap gap-3">${j.gone ? "" : `<a class="ja btn btn-primary" href="${esc(j.u)}" target="_blank" rel="noopener">Apply on ${esc(j.o)}'s page</a>`}${(PREP[j.k] || []).slice(0, 2).map(([s, n]) => `<a class="btn btn-line" href="${url("jobs/prepare/" + s + "/")}">Prepare: ${esc(n)}</a>`).join("")}</div>
        ${j.gone ? "" : `<h4 class="mt-6 font-bold text-gray-900 dark:text-white">Job description</h4><div class="jb mt-2" aria-live="polite">${j.x ? `<p>${esc(j.x)}</p>` : ""}<p class="mt-2 text-sm text-gray-600 dark:text-gray-300">Loading the full text from the employer's board…</p></div>`}
        <p class="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm"><button type="button" class="jcopy link min-h-9">Copy a link to this job</button>${j.gone ? "" : '<button type="button" class="jrep link min-h-9">Report this job</button>'}</p></div>` : ""}</li>`;
  }

  // The full description is read from the employer's own public board when a job is opened, so it is always the current one.
  const seen = new Map(), un = (h) => { const t = document.createElement("textarea"); t.innerHTML = h; return t.value; };
  async function describe(j) {
    if (seen.has(j.id)) return seen.get(j.id);
    const m = /^([gla])-(.+)-([^-]+|[0-9a-f]{8}-[0-9a-f-]{27})$/i.exec(j.id), u36 = /-([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i.exec(j.id); if (!m) throw 0;
    const sys = m[1], id = u36 ? u36[1] : m[3], board = encodeURIComponent(j.id.slice(2, -(id.length + 1)));
    const get = async (a) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 15e3); try { const r = await fetch(a, { signal: c.signal, credentials: "omit", referrerPolicy: "no-referrer" }); if (r.status === 404) return null; if (!r.ok) throw 0; return await r.json(); } finally { clearTimeout(t); } };
    let html; if (sys === "g") { const x = await get(`https://boards-api.greenhouse.io/v1/boards/${board}/jobs/${id}`); html = x && un(x.content); }
    else if (sys === "l") { const x = await get(`https://api.lever.co/v0/postings/${board}/${id}?mode=json`); html = x && [x.description, ...(x.lists || []).map((l) => `<h4>${esc(l.text)}</h4><ul>${l.content}</ul>`), x.additional].join(""); }
    else { const x = await get(`https://api.ashbyhq.com/posting-api/job-board/${board}`); const y = x && (x.jobs || []).find((z) => z.id === id); html = x && (y ? y.descriptionHtml : null); }
    if (html) { await P.script("purify.js"); html = window.DOMPurify.sanitize(html, { ALLOWED_TAGS: ["p", "br", "ul", "ol", "li", "b", "strong", "i", "em", "u", "h1", "h2", "h3", "h4", "h5", "h6", "a", "table", "tbody", "thead", "tr", "td", "th", "div", "span", "hr"], ALLOWED_ATTR: ["href"] }); const t = document.createElement("template"); t.innerHTML = html;
      t.content.querySelectorAll("a").forEach((a) => { if (!/^https:/.test(a.getAttribute("href") || "")) a.replaceWith(...a.childNodes); else { a.target = "_blank"; a.rel = "noopener nofollow"; a.className = "link"; } }); t.content.querySelectorAll("h1,h2,h3,h4,h5,h6").forEach((h) => { const n = document.createElement("h5"); n.append(...h.childNodes); h.replaceWith(n); }); const d = document.createElement("div"); d.append(t.content); html = d.innerHTML; }
    seen.set(j.id, html); return html;
  }
  async function fill(j) {
    let html, bad = false; try { html = await describe(j); } catch (e) { bad = true; } const b = open === j.id && list.querySelector(".jb"); if (!b) return;
    if (html) b.innerHTML = `<div class="jfull">${html}</div><p class="mt-3 text-sm text-gray-600 dark:text-gray-300">In ${esc(j.o)}'s own words, from its job board just now.</p>`;
    else b.innerHTML = (j.x ? `<p>${esc(j.x)}</p><p class="mt-1 text-sm text-gray-600 dark:text-gray-300">The opening lines, in ${esc(j.o)}'s own words.</p>` : "") + `<p class="mt-2">${bad ? "The full text couldn't be loaded here just now." : "<b>This job has just left the employer's board, so it may be closed.</b>"} <a class="link" href="${esc(j.u)}" target="_blank" rel="noopener">Read it on ${esc(j.o)}'s page</a></p>`;
  }

  let last = [];
  function draw(keep) {
    if (!ready) return; const s = state(); if (!keep) shown = 20; const r = find(s); last = r.jobs; toUrl(s);
    if (open && !last.slice(0, shown).some((j) => j.id === open)) { const i = last.findIndex((j) => j.id === open); if (i >= 0) { const [x] = last.splice(i, 1); last.unshift(x); } }
    list.innerHTML = last.slice(0, shown).map(card).join("") || `<li class="card p-6"><p class="text-lg font-semibold text-gray-900 dark:text-white">${tab === "mine" ? "Nothing saved yet" : tab === "new" ? "Nothing new since your last visit" : "No job fits all of that"}</p><p class="mt-1">${tab === "mine" ? "Press Save on a job to keep it here, then note when you applied and what happened." : tab === "new" ? "New openings arrive twice a day." : "Try fewer filters, another city, or a broader word such as engineer or analyst."}</p></li>`;
    $("jn").textContent = last.length.toLocaleString("en-IN") + (last.length === 1 ? " job" : " jobs"); $("jhint").textContent = r.unsaid ? `${r.unsaid} more would fit, but ${r.unsaid === 1 ? "doesn't" : "don't"} state the experience. Tick the last filter to see ${r.unsaid === 1 ? "it" : "them"}.` : "";
    $("more").hidden = last.length <= shown; const n = s.k.length + s.w.length + [s.d, s.j, s.o, s.u].filter(Boolean).length; $("fcount").textContent = n ? `(${n})` : "";
    naukri(s); const c = Object.keys(mine).length; $("nmine").textContent = c ? `(${c})` : ""; if (open) { const j = byId.get(open); if (j) fill(j); }
  }
  /** The same search on Naukri, as a plain link to its own results page. */
  function naukri(s) {
    const slug = (t) => t.toLowerCase().replace(/c\+\+/g, "c-plus-plus").replace(/c#/g, "c-sharp").replace(/\.net\b/g, "dot-net").replace(/\bjobs?\b/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""), what = s.q || (s.k.length === 1 && s.k[0] !== "other" ? KIND[s.k[0]] : ""), far = s.city === "remote", fresh = s.exp === "0";
    const parts = [far && "remote", fresh && "fresher", slug(what)].filter(Boolean), city = far ? "" : slug(s.city); if (!parts.length && !city) parts.push("fresher");
    $("nk").href = "https://www.naukri.com/" + [...parts, "jobs"].join("-") + (city ? "-in-" + city : "");
    $("nk").textContent = "Search Naukri: " + ([far && "remote", fresh || (!what && !s.city) ? "freshers" : "", slug(what) && what].filter(Boolean).join(", ") || "all jobs") + (city ? " in " + s.city : "");
  }
  const snap = (j) => { const o = {}; for (const k in j) if (k[0] !== "_" && k !== "x" && k !== "gone") o[k] = j[k]; return o; };
  const keepMine = () => { if (!store.set("jobsMine", mine)) toast("This browser isn't letting the page save. Check its privacy settings."); };
  const save = (j, st) => { mine[j.id] = { ...(mine[j.id] || {}), st, at: Date.now(), job: snap(j) }; keepMine(); };
  const jobOf = (el) => { const id = el.closest("[data-id]").dataset.id; return byId.get(id) || index({ ...mine[id].job, id, gone: true }); };
  const refocus = (id, sel) => { const li = [...list.children].find((x) => x.dataset.id === id), b = li && li.querySelector(sel); if (b) b.focus(); return li; };

  list.addEventListener("click", async (e) => {
    const b = e.target.closest("button,a"); if (!b || !b.closest("[data-id]")) return; const j = jobOf(b);
    if (b.matches(".jt")) { open = open === j.id ? "" : j.id; draw(true); refocus(j.id, ".jt"); }
    else if (b.matches(".jsave")) { if (!mine[j.id]) { save(j, "saved"); toast("Saved on this device"); } else if (mine[j.id].st === "saved" && !mine[j.id].note) { delete mine[j.id]; keepMine(); } else { open = j.id; } draw(true); refocus(j.id, ".jsave"); }
    else if (b.matches(".jx")) { if (await P.ask("Remove this job?", "Your note about it goes too.", "Remove", "Keep it")) { delete mine[j.id]; keepMine(); draw(true); } }
    else if (b.matches(".jcopy")) P.copy(location.origin + location.pathname + "#job=" + encodeURIComponent(j.id), "Link copied");
    else if (b.matches(".jrep")) { const s = await P.safety(); s && s.report({ kind: "job", id: j.id, text: `${j.t}, ${j.o}\n${j.u}` }); }
    else if (b.matches(".ja")) setTimeout(async () => { if ((!mine[j.id] || mine[j.id].st === "saved") && (await P.ask("Did you apply?", "If you did, Polymath can keep this job in your list as applied. Only this device knows.", "Yes, I applied", "Not yet"))) { save(j, "applied"); draw(true); } }, 1200);
  });
  list.addEventListener("change", (e) => { const li = e.target.closest("[data-id]"); if (!li || !mine[li.dataset.id]) return; const m = mine[li.dataset.id]; if (e.target.id === "st") m.st = e.target.value; else if (e.target.id === "nt") m.note = e.target.value.trim(); else return; m.at = Date.now(); keepMine(); toast("Saved"); if (e.target.id === "st") { draw(true); refocus(li.dataset.id, "#st"); } });
  $("more").addEventListener("click", () => { const n = shown; shown += 20; draw(true); const b = list.children[n]; b && b.querySelector(".jt").focus(); });

  function drawSkills() { $("sks").innerHTML = skills.map((s) => `<button type="button" class="filter-chip active !min-h-8 !px-2.5 !py-0.5" data-s="${esc(s)}">${esc(s)} <span aria-hidden="true">×</span><span class="sr-only">, remove</span></button>`).join(""); }
  const known = () => [...$("skl").options].map((o) => o.value);
  function addSkill() { const v = $("sk").value.trim().slice(0, 40); if (!v) return; const s = known().find((k) => k.toLowerCase() === v.toLowerCase()) || v; if (!skills.some((x) => x.toLowerCase() === s.toLowerCase())) skills.push(s); $("sk").value = ""; store.set("jobsSkills", skills); $("so").value = "match"; drawSkills(); draw(); }
  $("sk").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); addSkill(); } }); $("sk").addEventListener("change", () => { if (known().includes($("sk").value)) addSkill(); });
  $("sks").addEventListener("click", (e) => { const b = e.target.closest("[data-s]"); if (!b) return; skills = skills.filter((s) => s !== b.dataset.s); store.set("jobsSkills", skills); drawSkills(); draw(); $("sk").focus(); });

  form.addEventListener("submit", (e) => { e.preventDefault(); setTab("all"); open = ""; draw(); $("jn").scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); });
  let t; $("jq").addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => { open = ""; draw(); }, 200); }); [$("jc"), $("jy"), $("so")].forEach((x) => x.addEventListener("change", () => { open = ""; draw(); }));
  filters.addEventListener("submit", (e) => e.preventDefault()); filters.addEventListener("change", (e) => { if (e.target.id !== "sk") { open = ""; draw(); } });
  $("clear").addEventListener("click", () => { form.reset(); filters.reset(); skills = []; store.set("jobsSkills", skills); $("so").value = "new"; drawSkills(); open = ""; draw(); });
  $("fbtn").addEventListener("click", () => { const h = filters.classList.toggle("hidden"); $("fbtn").setAttribute("aria-expanded", !h); });
  const tabs = [...document.querySelectorAll("[data-tab]")]; function setTab(v) { tab = v; tabs.forEach((b) => { const on = b.dataset.tab === v; b.classList.toggle("active", on); b.setAttribute("aria-pressed", on); }); }
  tabs.forEach((b) => b.addEventListener("click", () => { setTab(b.dataset.tab); open = ""; draw(); }));
  document.querySelectorAll("a.quick").forEach((a) => a.addEventListener("click", (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); history.replaceState(null, "", location.pathname + new URL(a.href).search); setTab("all"); open = ""; fromUrl(); draw(); $("jn").scrollIntoView({ block: "center" }); }));
  const hash = () => { const m = /^#job=(.+)$/.exec(location.hash); return m ? decodeURIComponent(m[1]) : ""; };
  addEventListener("hashchange", () => { const h = hash(); if (h && h !== open && byId.has(h)) { open = h; draw(true); refocus(h, ".jt"); } });

  // "New since your last visit": a visit is a day, so opening the page twice in one day doesn't empty the list.
  const v = store.get("jobsVisit", null); since = v ? (v.now === today ? v.before : v.now) : today; if (!v || v.now !== today) store.set("jobsVisit", { now: today, before: since });
  fromUrl(); drawSkills();
  fetch(url("jobs/data.json")).then((r) => { if (!r.ok) throw 0; return r.json(); }).then((d) => {
    J = d.jobs.filter((j) => !j.e || j.e >= today).map(index); const turn = new Map(); J.forEach((j) => { const k = j.p + j.o, n = turn.get(k) || 0; turn.set(k, n + 1); j._r = n; }); /* on one day, employers take turns */ byId = new Map(J.map((j) => [j.id, j])); ready = true; const n = J.filter((j) => j.f > since).length; $("nnew").textContent = n ? `(${n})` : "";
    const h = hash(); if (h) { if (byId.has(h)) open = h; else toast("That job is no longer on the employer's board"); } draw(); if (open) { const li = refocus(open, ".jt"); li && li.scrollIntoView({ block: "start" }); }
  }).catch(() => { $("jhint").textContent = "The full list couldn't be loaded. These are the newest jobs. Check your connection and reload to search."; });
})();
