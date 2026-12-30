/* Live look-ups for Ask Poly: general knowledge, current facts, coding, meanings, weather and time.
   Everything here is a free public service that needs no key, called from the reader's own browser and only for a
   question the site can't answer: Wikipedia, Wikidata and Wiktionary (Wikimedia), Stack Overflow (Stack Exchange)
   and Open-Meteo. Each function resolves to { text, src, about, notes } or null when it has nothing good. */
window.PolyLive = (function () {
  const toks = (s) => PolySearch.toks(s), low = (s) => s.toLowerCase();
  const cache = new Map();
  async function get(url, ms) {
    if (cache.has(url)) return cache.get(url);
    const c = new AbortController(), t = setTimeout(() => c.abort(), ms || 9000);
    try { const r = await fetch(url, { signal: c.signal }); if (!r.ok) throw new Error("http " + r.status); const j = await r.json(); cache.set(url, j); return j; } finally { clearTimeout(t); }
  }
  const qs = (o) => Object.keys(o).map((k) => k + "=" + encodeURIComponent(o[k])).join("&");
  const SCRIPT = [["hi", /[\u0900-\u097f]/], ["bn", /[\u0980-\u09ff]/], ["pa", /[\u0a00-\u0a7f]/], ["gu", /[\u0a80-\u0aff]/], ["ta", /[\u0b80-\u0bff]/], ["te", /[\u0c00-\u0c7f]/], ["kn", /[\u0c80-\u0cff]/], ["ml", /[\u0d00-\u0d7f]/], ["ur", /[\u0600-\u06ff]/], ["ja", /[\u3040-\u30ff]/], ["zh", /[\u4e00-\u9fff]/], ["ko", /[\uac00-\ud7af]/], ["ru", /[\u0400-\u04ff]/]];
  const langOf = (q) => (SCRIPT.find(([, r]) => r.test(q)) || ["en"])[0];
  const wiki = (lang, o) => get("https://" + lang + ".wikipedia.org/w/api.php?" + qs(Object.assign({ action: "query", format: "json", formatversion: 2, origin: "*", redirects: 1 }, o)));
  const wd = (o) => get("https://www.wikidata.org/w/api.php?" + qs(Object.assign({ format: "json", formatversion: 2, origin: "*" }, o)));
  const pageUrl = (lang, t) => "https://" + lang + ".wikipedia.org/wiki/" + encodeURIComponent(t.replace(/ /g, "_"));
  const srcOf = (p, lang) => [p.title + " (Wikipedia)", pageUrl(lang || "en", p.title)];
  const PROPS = { prop: "extracts|pageprops", ppprop: "wikibase_item|disambiguation", explaintext: 1, exintro: 1, exlimit: 20 };
  const clean = (x) => (x || "").replace(/\s*\((?:[^()]*(?:listen|pronounced|\/|ⓘ|;)[^()]*)\)/g, "").replace(/\(\s*[,;]?\s*\)/g, "").replace(/ⓘ/g, "").replace(/ {2,}/g, " ").replace(/ ([,.;])/g, "$1").trim();
  const pages = (j) => ((j.query && j.query.pages) || []).filter((p) => !p.missing && p.extract && !(p.pageprops && "disambiguation" in p.pageprops)).map((p) => ({ title: p.title, x: clean(p.extract), q: p.pageprops && p.pageprops.wikibase_item, i: p.index || 0 })).sort((a, b) => a.i - b.i);
  // A page by its exact name (Wikipedia's redirects know "President of the USA", "PM of India" and so on), else by search.
  const title = (s) => s.split(" ").map((w, i) => (i && /^(of|the|and|in|on|for|to|a|an|at|by|von|de|la)$/.test(w) ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(" ");
  async function byName(n, lang) {
    if (/[|#<>[\]{}]/.test(n) || n.length > 120) return null; const as = n.charAt(0).toUpperCase() + n.slice(1), t = [...new Set([as, title(n)])];
    const j = await wiki(lang || "en", Object.assign({ titles: t.join("|") }, PROPS)), p = pages(j); if (p.length < 2) return p[0] || null;
    const to = {}; for (const k of ["normalized", "redirects"]) ((j.query || {})[k] || []).forEach((r) => (to[r.from] = r.to)); let x = t[1]; for (let i = 0; i < 3 && to[x]; i++) x = to[x]; return p.find((q) => q.title === x) || p[0];
  }
  const search = async (q, lang, n) => pages(await wiki(lang || "en", Object.assign({ generator: "search", gsrsearch: q, gsrlimit: n || 5 }, PROPS)));
  const entity = async (n) => (await byName(n)) || (await search(n, "en", 3))[0] || null;
  const sents = (t) => { const out = []; let b = ""; for (const s of t.replace(/\s*\n+\s*/g, " \u2029 ").split(/(?<=[.!?।]["”’)]?)\s+(?=["“(]?[\p{Lu}\d\p{Lo}\u2029])/u)) { b += (b ? " " : "") + s; if (/\b(?:[A-Z]|Mr|Mrs|Ms|Dr|St|Sr|Jr|vs|c|ca|No|approx|e\.g|i\.e|U\.S|U\.K)\.$/.test(b)) continue; out.push(b.replace(/\u2029/g, " ").replace(/\s+/g, " ").trim()); b = ""; } if (b) out.push(b.replace(/\u2029/g, " ").trim()); return out.filter((s) => s.length > 1); };
  const firstOf = (t, max) => { let r = ""; for (const s of sents(t)) { if (r && r.length + s.length > max) break; r += (r ? " " : "") + s; } return r; };

  /* ---------- facts from Wikidata ---------- */
  const PLACE = [[/\b(the )?(u\.?s\.?a?\.?|united states of america|america)$/i, "the United States"], [/\b(the )?u\.?k\.?$|\bbritain$|\bgreat britain$/i, "the United Kingdom"], [/\b(the )?u\.?a\.?e\.?$/i, "the United Arab Emirates"], [/\bup$/i, "Uttar Pradesh"], [/\bmp$/i, "Madhya Pradesh"], [/\bwb$/i, "West Bengal"]];
  const place = (s) => { s = s.trim(); for (const [r, v] of PLACE) if (r.test(s)) return s.replace(r, v); return s; };
  const ADJ = { american: "the United States", us: "the United States", usa: "the United States", "u.s.": "the United States", uk: "the United Kingdom", british: "the United Kingdom", indian: "India", french: "France", german: "Germany", russian: "Russia", chinese: "China", japanese: "Japan", pakistani: "Pakistan", canadian: "Canada", australian: "Australia", italian: "Italy", spanish: "Spain", israeli: "Israel", ukrainian: "Ukraine", brazilian: "Brazil", iranian: "Iran", turkish: "Turkey", korean: "South Korea", nepali: "Nepal", bangladeshi: "Bangladesh" };
  const OFFICE = "vice[- ]president|president|deputy prime minister|prime minister|chief minister|deputy chief minister|home minister|finance minister|foreign minister|external affairs minister|defen[cs]e minister|education minister|health minister|minister of [a-z ]+?|minister for [a-z ]+?|secretary of [a-z ]+?|secretary[- ]general|lieutenant governor|governor|chancellor|chief justice|chief election commissioner|attorney general|solicitor general|speaker|mayor|king|queen|monarch|emperor|pope|head of state|head of government|chief of [a-z ]+? staff|national security advis[eo]r|chairman|chairperson|chair|director[- ]general|director|ceo|chief executive(?: officer)?|cto|cfo|head|leader|pm|cm|vp";
  const LONG = { pm: "prime minister", cm: "chief minister", vp: "vice president", "chief executive": "ceo", "chief executive officer": "ceo" };
  const val = (c) => c && c.mainsnak && c.mainsnak.datavalue && c.mainsnak.datavalue.value;
  const when = (c, p) => { const s = c.qualifiers && c.qualifiers[p] && c.qualifiers[p][0].datavalue; return s ? s.value : null; };
  const stamp = (v) => (v ? v.time.replace(/^\+/, "") : "");
  // The values that hold now: "preferred" ones first, then those with no end date, newest start first.
  function current(cs) { cs = (cs || []).filter((c) => c.rank !== "deprecated" && val(c)); const pref = cs.filter((c) => c.rank === "preferred"), pool = pref.length ? pref : cs, today = new Date().toISOString(); const open = pool.filter((c) => { const e = when(c, "P582"); return !e || stamp(e) > today; }); return (open.length ? open : pref).sort((a, b) => stamp(when(b, "P580") || when(b, "P585")).localeCompare(stamp(when(a, "P580") || when(a, "P585")))); }
  const claims = async (id, p) => ((await wd({ action: "wbgetclaims", entity: id, property: p })).claims || {})[p] || [];
  async function names(ids) { const j = await wd({ action: "wbgetentities", ids: ids.slice(0, 20).join("|"), props: "labels|sitelinks", languages: "en|mul", sitefilter: "enwiki" }); const o = {}; for (const id of ids) { const e = j.entities && j.entities[id]; o[id] = e ? { n: ((e.labels || {}).en || (e.labels || {}).mul || {}).value || ((e.sitelinks || {}).enwiki || {}).title || "", t: ((e.sitelinks || {}).enwiki || {}).title } : { n: "" }; } return o; }
  const MON = "January February March April May June July August September October November December".split(" ");
  function date(v) { if (!v) return ""; const m = v.time.match(/^([+-])(\d+)-(\d\d)-(\d\d)/); if (!m) return ""; const y = +m[2] + (m[1] === "-" ? " BCE" : ""); return v.precision >= 11 ? +m[4] + " " + MON[m[3] - 1] + " " + y : v.precision === 10 ? MON[m[3] - 1] + " " + y : v.precision === 9 ? String(y) : v.precision === 7 ? "the " + Math.ceil(+m[2] / 100) + "th century" + (m[1] === "-" ? " BCE" : "") : "about " + y; }
  const and = (a) => (a.length < 2 ? a[0] || "" : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]);
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const today = () => new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  const unThe = (s) => s.replace(/^(the|a|an) /i, "");
  function office(q) {
    const s = low(q).replace(/[?!.]+\s*$/, "").replace(/\bu\.s\.a?\.?/g, "usa").replace(/\s+/g, " ").trim();
    if (/\b(first|second|third|last|previous|former|past|next|list|all|youngest|oldest|longest|powers?|role|salary|duties|elected|qualifications?|difference|was|were|in \d{4})\b/.test(s)) return null;
    const m = s.match(new RegExp("^(?:tell me |do you know )?(?:who(?:'s| is| are)?|whos|name|what is the name of|what's the name of)\\s+(?:is )?(?:the )?(?:name of (?:the )?)?(?:current |present |new |now )*(" + OFFICE + ")(?: of| in| for| at)? (?:the )?(.+?)(?: now| today| currently| right now| at present)*$")) || null;
    if (m) return { role: LONG[m[1]] || m[1], of: place(m[2]) };
    const n = s.match(new RegExp("^(?:who(?:'s| is)?|whos|name)\\s+(?:is )?(?:the )?(?:current |present |new )*(.+?)(?:'s)? (" + OFFICE + ")(?: now| today| currently| right now)*$"));
    if (n && !/\b(a|an)$/.test(n[1])) { const o = n[1].replace(/^the /, ""); return { role: LONG[n[2]] || n[2], of: ADJ[o] || place(o) }; }
    const a = s.match(new RegExp("^(?:the )?(?:current |present )*([a-z.]+) (" + OFFICE + ")$")); if (a && ADJ[a[1]]) return { role: LONG[a[2]] || a[2], of: ADJ[a[1]] };
    const b = s.match(new RegExp("^(?:the )?(?:current |present )*(" + OFFICE + ") of (?:the )?(.+)$")); if (b && !/\band\b/.test(b[2])) return { role: LONG[b[1]] || b[1], of: place(b[2]) };
    return null;
  }
  const ORG = { ceo: "P169", chairman: "P488", chairperson: "P488", chair: "P488", director: "P1037", "director general": "P1037", "director-general": "P1037", head: "P1037", leader: "P488", "secretary-general": "P3975", "secretary general": "P3975" };
  async function officeAnswer(o) {
    let cs = [], pg = null, title = "";
    const the = cap(o.role) + " of " + o.of;
    if (!/^(ceo|cto|cfo)$/.test(o.role)) {
      const near = await search(o.role + " of " + o.of, "en", 4).catch(() => []), want = toks(o.role + " " + o.of);
      pg = (await byName(the)) || near.find((p) => want.every((t) => toks(p.title).includes(t))) || null;
      if (pg && pg.q && !/^(list|cabinet)/i.test(pg.title)) { cs = current(await claims(pg.q, "P1308").catch(() => [])); title = pg.title; }
      if (!cs.length && pg) { // read it from the article itself
        const s = sents(pg.x).filter((s) => /\b(incumbent|current(ly)?|since|assumed office|took office|serving)\b/i.test(s) && /\b(is|has been|was sworn|assumed|took)\b/.test(s) && /[A-Z][a-z]+ [A-Z]/.test(s)).sort((a, b) => /incumbent|current/i.test(b) - /incumbent|current/i.test(a))[0];
        if (s) return { text: s, src: [srcOf(pg)], about: pg.title, live: true };
      }
    }
    if (!cs.length) {
      const e = await entity(unThe(o.of)); if (!e || !e.q) return null;
      const p = ORG[o.role] || (/^(president|king|queen|monarch|emperor|head of state)$/.test(o.role) ? "P35" : /^(prime minister|chief minister|chancellor|mayor|head of government)$/.test(o.role) ? "P6" : null); if (!p) return null;
      cs = current(await claims(e.q, p)); pg = e; title = e.title;
    }
    if (!cs.length) return null;
    const ids = cs.slice(0, /^(ceo|leader|chair)/.test(o.role) ? 2 : 1).map((c) => val(c).id).filter(Boolean), n = await names(ids), who = ids.map((i) => n[i].n).filter(Boolean); if (!who.length) return null;
    const st = when(cs[0], "P580"), label = o.role === "ceo" ? "CEO of " + title : /\b(of|to)\b/.test(title) || title !== (pg || {}).title ? low(title.charAt(0)) + title.slice(1) : o.role + " of " + title;
    const p1 = n[ids[0]].t ? await byName(n[ids[0]].t).catch(() => null) : null;
    return { text: "**" + and(who) + "** " + (who.length > 1 ? "are" : "is") + " the " + label.replace(/^the /i, "").replace(/\bof united (states|kingdom|arab)/i, "of the United $1").replace(/^(prime|vice|chief|president|governor|king|chancellor|monarch)/i, (x) => low(x)) + (st ? ", in office since " + date(st) : "") + "." + (p1 ? "\n\n" + firstOf(p1.x, 330) : ""), src: [p1 ? srcOf(p1) : null, pg ? srcOf(pg) : null].filter(Boolean), about: who[0], live: true };
  }

  // [pattern with the subject as group 1, property, how to say it, kind]
  const T = "(?:the |a |an )?(.+?)";
  const A = [
    ["capital(?: city)? of " + T, "P36", "The capital of {s} is **{v}**."], ["(?:official |national )?(?:language|languages)(?: spoken)? (?:of|in) " + T, "P37", "The official language of {s}: **{v}**."],
    ["currency (?:of|in|used in) " + T, "P38", "{s} uses the **{v}**."], ["population of " + T, "P1082", "{s} has about **{v}** people{y}."], ["(?:total )?area of " + T, "P2046", "{s} covers **{v}**."],
    ["(?:founders?|co-?founders?) of " + T, "P112", "{s} was founded by **{v}**."], ["(?:author|writer) of " + T, "P50", "{s} was written by **{v}**."], ["director of (?:the )?(?:movie|film) " + T, "P57", "{s} was directed by **{v}**."],
    ["(?:wife|husband|spouse) of " + T, "P26", "{s}'s spouse: **{v}**."], ["(?:birthday|date of birth|birth ?date) of " + T, "P569", "{s} was born on **{v}**."], ["height of " + T, "H", "{s} is **{v}** high."], ["length of " + T, "P2043", "{s} is **{v}** long."],
    ["national anthem of " + T, "P85", "The national anthem of {s} is **{v}**."], ["highest (?:mountain|peak|point) (?:of|in|on) " + T, "P610", "The highest point of {s} is **{v}**."], ["headquarters of " + T, "P159", "The headquarters of {s}: **{v}**."],
  ].map(([p, ...r]) => [new RegExp("^(?:tell me |do you know )?(?:what(?:'s| is| are| was)?|whats|who(?:'s| is| was| are| were)?|which is|name|give me|find)? ?(?:the )?" + p + "$", "i"), ...r]).concat([
    [/^(?:when|on what date|in (?:what|which) year) (?:was|were) (.+?) born(?: on| in)?$/i, "P569", "{s} was born on **{v}**."], [/^(?:when|in (?:what|which) year) did (.+?) (?:die|pass away)$/i, "P570", "{s} died on **{v}**."],
    [/^where (?:was|were) (.+?) born$/i, "P19", "{s} was born in **{v}**."], [/^how old (?:is|was) (.+)$/i, "AGE", ""], [/^how (?:tall|high) is (?:the )?(.+)$/i, "H", "{s} is **{v}** tall."], [/^how long is (?:the )?(river .+|.+ river|.+ wall|nile|ganges|ganga|amazon)$/i, "P2043", "{s} is **{v}** long."],
    [/^who (?:wrote|authored) (?:the (?:book|novel|play|poem) )?(.+)$/i, "P50", "{s} was written by **{v}**."], [/^who directed (?:the (?:movie|film) )?(.+)$/i, "P57", "{s} was directed by **{v}**."], [/^who (?:composed) (.+)$/i, "P86", "{s} was composed by **{v}**."], [/^who painted (?:the )?(.+)$/i, "P170", "{s} was painted by **{v}**."],
    [/^who (?:invented|discovered) (?:the )?(.+)$/i, "P61", "{s}: discovered or invented by **{v}**."], [/^who (?:founded|started|co-?founded|established) (?:the )?(.+)$/i, "P112", "{s} was founded by **{v}**."], [/^(?:when|in (?:what|which) year) was (?:the )?(.+?) (?:founded|established|formed|created|started)$/i, "P571", "{s} was founded in **{v}**."],
    [/^who (?:is|was) (.+?)(?:'s)? (?:wife|husband|spouse|married to)$/i, "P26", "{s}'s spouse: **{v}**."], [/^(?:what is )?(?:the )?(.+?)(?:'s)? capital(?: city)?$/i, "P36", "The capital of {s} is **{v}**."], [/^how many people (?:live|are(?: there)?) in (?:the )?(.+)$/i, "P1082", "{s} has about **{v}** people{y}."],
  ]);
  const UNIT = { Q11573: "m", Q828224: "km", Q712226: "km²", Q25343: "m²", Q3710: "ft", Q174728: "cm", Q232291: "sq mi", Q218593: "in", Q253276: "miles" };
  const big = (n) => (n >= 1e7 ? (n >= 1e9 ? +(n / 1e9).toFixed(2) + " billion" : +(n / 1e6).toFixed(1) + " million") : Number(n).toLocaleString("en-IN"));
  const qty = (v) => { const n = +v.amount, u = UNIT[(v.unit || "").split("/").pop()]; return n.toLocaleString("en-IN", { maximumFractionDigits: 2 }) + (u ? " " + u : ""); };
  async function attribute(q) {
    const s = q.trim().replace(/[?!.\s]+$/, "").replace(/\s+/g, " ").replace(/ (now|today|currently)$/i, "");
    for (const [r, p, say] of A) {
      const m = s.match(r); if (!m || m[1].split(" ").length > 9) continue;
      const e = await entity(unThe(place(m[1].replace(/^["“']|["”']$/g, "")))); if (!e || !e.q) return null;
      if (!toks(m[1]).some((t) => toks(e.title + " " + e.x.slice(0, 300)).includes(t))) return null;
      const src = [srcOf(e)], S = e.title.replace(/ \(.*\)$/, "").replace(/^United (States|Kingdom|Arab)/, "the United $1"), out = (v, y) => ({ text: cap(say.replace("{s}", S).replace("{v}", v).replace("{y}", y || "").replace(/\bon \*\*(\d{4}|[A-Z][a-z]+ \d{4}|about|the)/, "in **$1")) + "\n\n" + firstOf(e.x, 300), src, about: e.title, live: true });
      if (p === "AGE") {
        const b = val(current(await claims(e.q, "P569"))[0]), d = val(current(await claims(e.q, "P570"))[0]); if (!b || b.precision < 9) return null;
        const y = (v) => +v.time.slice(1, 5), end = d ? new Date(d.time.slice(1, 11)) : new Date(); let a = end.getFullYear() - y(b); if (b.precision >= 11 && !isNaN(end)) { const [, mo, da] = b.time.slice(1, 11).split("-").map(Number); if (end.getMonth() + 1 < mo || (end.getMonth() + 1 === mo && end.getDate() < da)) a--; }
        return { text: d ? S + " died on " + date(d) + ", aged **" + a + "**." : S + " is **" + a + "** years old, born on " + date(b) + ".", src, about: e.title, live: true };
      }
      if (p === "H") { let c = current(await claims(e.q, "P2048")); if (!c.length) c = current(await claims(e.q, "P2044")); return c.length ? out(qty(val(c[0]))) : null; }
      const c = current(await claims(e.q, p)); if (!c.length) return null; const v = val(c[0]);
      if (v.time) return out(date(v)); if (v.amount) { const at = when(c[0], "P585"); return p === "P1082" ? out(big(+v.amount), at ? " (" + at.time.slice(1, 5) + ")" : "") : out(qty(v)); }
      if (v.id) { const ids = c.slice(0, 5).map((x) => val(x).id), n = await names(ids), l = ids.map((i) => n[i].n).filter(Boolean); return l.length ? out(and(l)) : null; }
      return typeof v === "string" ? out(v) : null;
    }
    return null;
  }

  /* ---------- general knowledge from Wikipedia ---------- */
  const ASK = /^(please |can you |could you |tell me |do you know |i want to know |explain to me )*(what(?:'s| is| are| was| were| does| do| did)?|whats|who(?:'s| is| are| was| were)?|whos|define|explain|describe|tell me about|give me (?:an? )?(?:overview|introduction|summary) of|meaning of|introduction to|about)\s+(?:is |are )?(?:meant by |the (?:concept|meaning|definition|idea|theory) of )?(?:the |a |an )?/i;
  const subject = (q) => q.trim().replace(/[?!.\s]+$/, "").replace(ASK, "").replace(/\s+(mean|means|in (?:simple|easy|plain) (?:words|terms|language|english)|briefly|in short|in detail|with examples?|simply)$/i, "").trim();
  function best(text, qt, kind, max) { // the run of sentences that best answers the question
    const S = sents(text.replace(/^=+.*=+\s*$/gm, "")), df = {}; const W = S.map((s) => new Set(toks(s))); qt.forEach((t) => (df[t] = 1 + W.filter((w) => w.has(t)).length));
    const own = S.map((s, i) => { let v = 0; qt.forEach((t) => { if (W[i].has(t)) v += Math.log(1 + S.length / df[t]); }); if (!v) return 0; if (kind === "why" && /\b(because|due to|caused?|result(s|ed)? (in|from|of)|owing to|reason|since)\b/i.test(s)) v *= 1.5; if (kind === "when" && /\b(1\d{3}|20\d\d)\b/.test(s)) v *= 1.5; if (kind === "num" && /\d/.test(s)) v *= 1.6; if (kind === "who" && /[a-z] [A-Z][a-z]+ [A-Z][a-z]+/.test(s)) v *= 1.3; if (s.length > 520 || s.length < 25) v *= 0.4; return v / (1 + i / (S.length * 2 + 30)); });
    let at = 0, top = 0; own.forEach((v, i) => { const w = v + 0.5 * (own[i + 1] || 0) + 0.25 * (own[i + 2] || 0); if (w > top) { top = w; at = i; } });
    if (!top) return null; let r = ""; for (let i = at; i < S.length && i < at + 5; i++) { if (r && r.length + S[i].length > max) break; r += (r ? " " : "") + S[i]; } const hit = [...qt].filter((t) => sents(r).some((s) => toks(s).includes(t))).length;
    return { r, cover: hit / qt.size, top };
  }
  const kindOf = (q) => (/^why\b|\breason\b|\bcauses?\b/i.test(q) ? "why" : /^(when|(in )?(what|which) (year|date))\b/i.test(q) ? "when" : /\bhow (many|much|far|long|big|tall|high|deep|fast|old|hot|heavy)\b/i.test(q) ? "num" : /^(who|whom|whose)\b/i.test(q) ? "who" : "");
  async function general(q) {
    const lang = langOf(q), sub = subject(q), kind = kindOf(q), qt = new Set(toks(sub.length > 2 ? sub : q)); let list = [];
    if (lang === "en" && ASK.test(q.trim()) && sub.split(" ").length <= 7) { const p = await byName(sub).catch(() => null); if (p) { return { text: "**" + p.title + "**\n\n" + firstOf(p.x, 620), src: [srcOf(p)], about: p.title, notes: note(p.title, p.x), sure: 1 }; } }
    list = await search(lang === "en" ? sub || q : q.replace(/[?？।]/g, ""), lang, 5); if (!list.length && qt.size > 2 && lang === "en") list = await search([...qt].join(" "), lang, 5);
    if (!list.length) return null;
    if (lang !== "en" || !qt.size) { const p = list[0]; return { text: "**" + p.title + "**\n\n" + firstOf(p.x, 620), src: list.slice(0, 2).map((p) => srcOf(p, lang)), about: p.title, notes: list.slice(0, 3).map((p) => note(p.title, p.x)).join("\n"), sure: 0.6 }; }
    // The page whose name is what was asked about: its opening is the answer.
    const same = (p) => { const t = toks(p.title.replace(/ \(.*\)$/, "")); return t.length && t.every((x) => qt.has(x)) && t.length / qt.size; };
    const exact = list.find((p) => same(p) === 1);
    if (exact && !kind) return { text: "**" + exact.title + "**\n\n" + firstOf(exact.x, 620), src: [srcOf(exact)], about: exact.title, notes: note(exact.title, exact.x), sure: 1 };
    // Otherwise look for the passage, in the openings first and then in the whole of the two likeliest articles.
    const full = await Promise.all(list.slice(0, 2).map((p) => wiki(lang, { titles: p.title, prop: "extracts", explaintext: 1 }).then((j) => clean(((j.query.pages || [])[0] || {}).extract)).catch(() => "")));
    const c = []; list.forEach((p, i) => { const b = best(p.x, qt, kind, 520); if (b) c.push({ p, b, v: b.top * (0.4 + b.cover) * (1.25 - i * 0.12) * (same(p) ? 1.15 : 1) }); if (full[i]) { const f = best(full[i].split(/\n=+ (?:See also|References|Notes|Further reading|External links) =+/)[0], qt, kind, 520); if (f) c.push({ p, b: f, v: f.top * (0.4 + f.cover) * (1.15 - i * 0.12) * (same(p) ? 1.15 : 1) }); } });
    if (!c.length) return null; c.sort((a, b) => b.v - a.v); const w = c[0];
    return { text: w.b.r, src: [srcOf(w.p), ...list.filter((p) => p !== w.p).slice(0, 1).map((p) => srcOf(p))], about: w.p.title, notes: [note(w.p.title, w.b.r), ...list.slice(0, 3).map((p) => note(p.title, p.x))].join("\n"), sure: w.b.cover };
  }
  const note = (t, x) => "- " + t + " (Wikipedia): " + x.replace(/\s+/g, " ").slice(0, 900);

  /* ---------- meanings, weather, time ---------- */
  async function meaning(q) {
    const m = q.trim().replace(/[?!.\s]+$/, "").match(/^(?:what(?:'s| is) the )?(?:meaning|definition|synonyms?) of (?:the word )?["“']?([a-z-]+)["”']?$|^(?:what does )(?:the word )?["“']?([a-z-]+)["”']? mean$|^(?:define|meaning) ["“']?([a-z-]+)["”']?$|^["“']?([a-z-]+)["”']? meaning$/i); if (!m) return null;
    const w = low(m[1] || m[2] || m[3] || m[4]), j = await get("https://en.wiktionary.org/api/rest_v1/page/definition/" + encodeURIComponent(w)).catch(() => null), en = j && j.en; if (!en) return null;
    const strip = (h) => { const d = new DOMParser().parseFromString(h || "", "text/html"); d.querySelectorAll("style,script,ol,ul,dl").forEach((x) => x.remove()); return d.body.textContent.replace(/\s+/g, " ").trim(); };
    const out = en.slice(0, 3).map((g) => { const ds = g.definitions.map((d) => ({ t: strip(d.definition), e: strip((d.examples || [])[0]) })).filter((d) => d.t && !/^\((obsolete|archaic|rare|dated)/i.test(d.t)).slice(0, 3); return ds.length ? "*" + g.partOfSpeech.toLowerCase() + "*\n\n" + ds.map((d, i) => i + 1 + ". " + d.t + (d.e ? " _“" + d.e + "”_" : "")).join("\n") : ""; }).filter(Boolean);
    return out.length ? { text: "**" + w + "**\n\n" + out.join("\n\n"), src: [[w + " (Wiktionary)", "https://en.wiktionary.org/wiki/" + encodeURIComponent(w)]], about: w, sure: 1 } : null;
  }
  const SKY = { 0: "clear sky", 1: "mostly clear", 2: "partly cloudy", 3: "overcast", 45: "fog", 48: "freezing fog", 51: "light drizzle", 53: "drizzle", 55: "heavy drizzle", 61: "light rain", 63: "rain", 65: "heavy rain", 66: "freezing rain", 67: "freezing rain", 71: "light snow", 73: "snow", 75: "heavy snow", 77: "snow grains", 80: "light showers", 81: "showers", 82: "violent showers", 85: "snow showers", 86: "heavy snow showers", 95: "thunderstorm", 96: "thunderstorm with hail", 99: "thunderstorm with hail" };
  async function local(q) {
    const s = low(q).trim().replace(/[?!.\s]+$/, "");
    if (/^(what(?:'s| is)? )?(the )?(today'?s? )?(date|day)( (is )?(it )?(today|now))?$|^what (day|date) is (it|today)( today)?$/.test(s)) return { text: "Today is **" + new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) + "**.", src: [], sure: 1 };
    if (/^what(?:'s| is) the time( now)?$|^what time is it( now)?$|^(current )?time( now)?$/.test(s)) return { text: "It's **" + new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" }) + "** on your device's clock.", src: [], sure: 1 };
    const w = /\b(weather|temperature|raining|forecast|how (hot|cold))\b/.test(s), m = s.match(w ? /\b(?:in|at|of|for)\s+(?:the )?([a-z .'-]+?)(?: (?:now|today|tomorrow|right now|currently|like))*$|^([a-z .'-]+?) (?:weather|temperature)(?: (?:now|today))*$/ : /^(?:what(?:'s| is)? (?:the )?(?:current |local )?time(?: is it)?|what time is it|(?:current |local )?time)(?: now| right now)? (?:in|at) (?:the )?([a-z .'-]+?)(?: now| right now)*$/);
    if (!m) return null; const g = (((await get("https://geocoding-api.open-meteo.com/v1/search?" + qs({ name: m[1] || m[2], count: 1, language: "en", format: "json" }))).results) || [])[0]; if (!g) return null;
    const at = [g.name, g.admin1 !== g.name && g.admin1, g.country].filter(Boolean).join(", ");
    if (!w) return { text: "In " + at + " it's **" + new Date().toLocaleString("en-IN", { timeZone: g.timezone, weekday: "long", hour: "numeric", minute: "2-digit" }) + "**.", src: [], sure: 1 };
    if (/\b(boil|melt|freez|sun|surface|absolute|body|star|planet)/.test(s)) return null;
    const f = await get("https://api.open-meteo.com/v1/forecast?" + qs({ latitude: g.latitude, longitude: g.longitude, current: "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m", daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max", timezone: "auto", forecast_days: 2 })), c = f.current, d = f.daily, day = (i) => (SKY[d.weather_code[i]] || "mixed") + ", " + Math.round(d.temperature_2m_min[i]) + " to " + Math.round(d.temperature_2m_max[i]) + " °C, " + (d.precipitation_probability_max[i] ?? 0) + "% chance of rain";
    return { text: "**" + at + "**: " + Math.round(c.temperature_2m) + " °C, " + (SKY[c.weather_code] || "mixed") + ". It feels like " + Math.round(c.apparent_temperature) + " °C, with " + c.relative_humidity_2m + "% humidity and wind at " + Math.round(c.wind_speed_10m) + " km/h.\n\n- **Today**: " + day(0) + "\n- **Tomorrow**: " + day(1), src: [["Open-Meteo", "https://open-meteo.com/"]], sure: 1 };
  }

  /* ---------- coding answers from Stack Overflow ---------- */
  const LANGS = "python|java|javascript|typescript|c\\+\\+|cpp|c#|golang|rust|kotlin|swift|php|ruby|sql|mysql|postgres(?:ql)?|sqlite|mongodb|html|css|react|angular|vue|node(?:\\.?js)?|django|flask|spring|pandas|numpy|matplotlib|pytorch|tensorflow|scikit-learn|sklearn|bash|linux|shell|git|github|docker|kubernetes|regex|json|excel|matlab|latex|android|flutter|dart|perl|scala|haskell|powershell|jquery|bootstrap|npm|pip|vim|selenium|spark|hadoop|aws|firebase|express|fastapi|opencv";
  const CODE = new RegExp("(?:^|[^a-z])(?:" + LANGS + ")(?![a-z])", "i"), VERB = /\b(how|code|program|function|script|write|error|exception|fix|convert|reverse|sort|read|parse|loop|print|install|undo|remove|delete|merge|join|connect|import|create|find|check|implement|query|command|syntax|debug|why|difference|difference between|array|list|string|dictionary|file)\b/i;
  const isCode = (q) => (CODE.test(q) && VERB.test(q)) || /\b(\w+Error|\w+Exception|segmentation fault|undefined is not|null pointer|stack ?trace)\b/.test(q) || /\b(write|give|show) (me )?(a |an |the |some )?(\w+ ){0,3}(program|code|function|script|algorithm|query)\b/i.test(q);
  function md(html, max) { // the answer's HTML as Markdown, cut at a paragraph
    const d = new DOMParser().parseFromString(html, "text/html"), out = [];
    const inl = (n) => [...n.childNodes].map((c) => (c.nodeType === 3 ? c.textContent.replace(/\s+/g, " ").replace(/([*_`<])/g, "\\$1") : c.nodeType !== 1 ? "" : c.tagName === "CODE" ? "`" + c.textContent + "`" : /^(B|STRONG)$/.test(c.tagName) ? "**" + inl(c).trim() + "**" : /^(I|EM)$/.test(c.tagName) ? "*" + inl(c).trim() + "*" : c.tagName === "A" && /^https?:/.test(c.getAttribute("href") || "") ? "[" + inl(c) + "](" + c.getAttribute("href") + ")" : c.tagName === "BR" ? "\n" : inl(c))).join("");
    const walk = (n) => { for (const c of n.children) { const t = c.tagName; if (t === "PRE") out.push("```\n" + c.textContent.replace(/\s+$/, "") + "\n```"); else if (t === "UL" || t === "OL") out.push([...c.children].map((li, i) => (t === "OL" ? i + 1 + ". " : "- ") + inl(li).trim().replace(/\n+/g, " ")).join("\n")); else if (/^H\d$/.test(t)) out.push("**" + inl(c).trim() + "**"); else if (t === "BLOCKQUOTE") out.push("> " + c.textContent.trim().replace(/\s*\n+\s*/g, " ")); else if (t === "P") out.push(inl(c).trim()); else if (t === "DIV") walk(c); } };
    walk(d.body); const keep = []; let n = 0; for (const b of out.filter(Boolean)) { if (n && n + b.length > max) break; keep.push(b); n += b.length; } return { t: keep.join("\n\n"), cut: keep.length < out.filter(Boolean).length };
  }
  async function code(q) {
    if (!isCode(q)) return null; const so = (p, o) => get("https://api.stackexchange.com/2.3/" + p + "?" + qs(Object.assign({ site: "stackoverflow" }, o)));
    const s = q.replace(/[?!.]+$/, "").replace(/^(please |can you |could you )*(write|give|show|tell)( me)?( an?| the| some)?( \w+)? (program|code|function|script|query|command)( (to|for|that|which))? /i, (m) => ((m.match(CODE) || [""])[0] + " ").trimStart()).replace(/\b(using|with the help of|please|how (do|can|to|would)( i| you| we)?|what is the (way|command) to)\b/gi, " ").replace(/\s+/g, " ").trim();
    let l = ((await so("search/advanced", { q: s, order: "desc", sort: "relevance", accepted: "True", pagesize: 8 })).items) || []; if (!l.length) l = ((await so("search/advanced", { q: toks(s).slice(0, 5).join(" "), order: "desc", sort: "votes", answers: 1, pagesize: 8 })).items) || [];
    if (!l.length) return null; const qt = toks(s); const v = (x) => { const t = toks(x.title + " " + x.tags.join(" ")); return qt.filter((w) => t.includes(w)).length / qt.length + Math.log10(Math.max(1, x.score)) * 0.14; }; l.sort((a, b) => v(b) - v(a)); const t = l[0]; if (v(t) < 0.5) return null;
    const a = ((await so("questions/" + t.question_id + "/answers", { order: "desc", sort: "votes", pagesize: 1, filter: "withbody" })).items || [])[0]; if (!a) return null;
    const de = (h) => new DOMParser().parseFromString(h, "text/html").body.textContent, b = md(a.body, 1500), title = de(t.title);
    return { text: "**" + title.replace(/([*_`<])/g, "\\$1") + "**\n\n" + b.t + (b.cut ? "\n\n…" : ""), src: [[title + " (Stack Overflow)", "https://stackoverflow.com/a/" + a.answer_id]], by: de((a.owner && a.owner.display_name) || "a community member"), about: "", notes: "- Stack Overflow, " + title + ": " + b.t.slice(0, 1200), sure: Math.min(1, v(t)) };
  }

  // Facts with one right answer, which must be current. Tried before anything else.
  async function fact(q) { if (langOf(q) !== "en") return null; const l = await local(q).catch(() => null); if (l) return l; const o = office(q); if (o) return officeAnswer(o).catch(() => null); return attribute(q).catch(() => null); }
  // Does this look like a question about the world, and not about something the site teaches?
  const world = (q) => /^(who|when|where|whose|whom|how many|which (country|city|state|year|team|person|planet))\b/i.test(q.trim()) || !!office(q);
  return { fact, general, meaning, code, isCode, world, today, _office: office, _best: best, _sents: sents, _md: md, _subject: subject };
})();
