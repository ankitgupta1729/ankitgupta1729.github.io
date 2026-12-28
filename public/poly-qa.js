// Q&A data layer — works against Supabase when configured (window.polyDB),
// otherwise falls back to localStorage + a small demo seed so the whole
// doubts flow works offline/before setup.
window.PolyQA = (function () {
  const LSQ = "doubtsQ";
  const uid = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const seen = (x) => !(window.Poly && window.Poly.isHidden(x.author_id, x.author_name)); // people this reader has hidden
  async function db() { return window.polyDB ? await window.polyDB() : null; }

  // A worked example, so a first-time visitor sees how a good question reads.
  function seed() {
    const t = (d) => new Date(Date.now() - d * 86400000).toISOString();
    const qs = [{ id: "seed-q1", title: "Example: why does a solid sphere beat a ring rolling down an incline?", body: "Both start from rest at the same height. Energy is conserved, so why does the sphere always win, whatever its mass or radius?", author_name: "Polymath", exam: "iit-jee", tags: ["mechanics", "rotation"], votes: 0, status: "solved", accepted_answer_id: "seed-a1", created_at: t(1) }];
    write(LSQ, qs);
    write("doubtsA:seed-q1", [{ id: "seed-a1", question_id: "seed-q1", body: "Energy splits between moving and spinning:\n\n$$mgh = \\tfrac12 mv^2 + \\tfrac12 I\\omega^2$$\n\nWith $v = r\\omega$ and $I = k\\,mr^2$ this gives $v = \\sqrt{\\dfrac{2gh}{1+k}}$, so mass and radius cancel. A solid sphere has $k = 2/5$ and a ring has $k = 1$. The sphere puts less energy into spin, so it's faster.", author_name: "Polymath", votes: 0, created_at: t(1) }]);
    return qs;
  }
  function ensureSeed() { let q = read(LSQ, null); if (!q) q = seed(); return q; }

  // Probe once: 'live' if the Supabase questions table exists, else 'demo'
  // (localStorage + seed). This makes the Q&A useful immediately and upgrade
  // automatically once the exam-prep SQL is run.
  let _mode = null, _sb = null;
  async function mode() {
    if (_mode) return _mode;
    _sb = await db();
    if (!_sb) { _mode = "demo"; return _mode; }
    try { const { error } = await _sb.from("questions").select("id").limit(1); _mode = error ? "demo" : "live"; }
    catch (e) { _mode = "demo"; }
    return _mode;
  }

  return {
    async isLive() { return (await mode()) === "live"; },
    async listQuestions() {
      if (await mode() === "live") { const { data } = await _sb.from("questions").select("*").order("created_at", { ascending: false }); return (data || []).filter(seen); }
      return ensureSeed();
    },
    async getQuestion(id) {
      if (await mode() === "live") { const { data } = await _sb.from("questions").select("*").eq("id", id).maybeSingle(); return data; }
      return ensureSeed().find((x) => x.id === id);
    },
    async createQuestion(q) {
      if (await mode() === "live") { const { data, error } = await _sb.from("questions").insert(q).select().maybeSingle(); return { data, error }; }
      const arr = ensureSeed(); const row = Object.assign({ id: uid("q-"), votes: 0, status: "open", accepted_answer_id: null, created_at: new Date().toISOString() }, q); arr.unshift(row); write(LSQ, arr); return { data: row };
    },
    async listAnswers(qid) {
      if (await mode() === "live") { const { data } = await _sb.from("answers").select("*").eq("question_id", qid).order("votes", { ascending: false }); return (data || []).filter(seen); }
      return read("doubtsA:" + qid, []);
    },
    // How many answers each question has, in one request.
    async countAnswers(ids) {
      const n = {}; if (!ids.length) return n;
      if (await mode() === "live") { for (let i = 0; i < ids.length; i += 100) { const { data } = await _sb.from("answers").select("question_id").in("question_id", ids.slice(i, i + 100)); (data || []).forEach((a) => (n[a.question_id] = (n[a.question_id] || 0) + 1)); } return n; }
      ids.forEach((i) => (n[i] = read("doubtsA:" + i, []).length)); return n;
    },
    async createAnswer(a) {
      if (await mode() === "live") { const { data, error } = await _sb.from("answers").insert(a).select().maybeSingle(); return { data, error }; }
      const arr = read("doubtsA:" + a.question_id, []); const row = Object.assign({ id: uid("a-"), votes: 0, created_at: new Date().toISOString() }, a); arr.push(row); write("doubtsA:" + a.question_id, arr); return { data: row };
    },
    async vote(kind, id, delta, qid) {
      if (await mode() === "live") { try { await _sb.rpc(kind === "q" ? "vote_question" : "vote_answer", { row_id: id, delta }); } catch (e) {} return; }
      if (kind === "q") { const arr = ensureSeed(); const r = arr.find((x) => x.id === id); if (r) { r.votes = Math.max(0, (r.votes || 0) + delta); write(LSQ, arr); } }
      else { const k = "doubtsA:" + qid; const arr = read(k, []); const r = arr.find((x) => x.id === id); if (r) { r.votes = Math.max(0, (r.votes || 0) + delta); write(k, arr); } }
    },
    async accept(qid, aid) {
      if (await mode() === "live") { try { await _sb.from("questions").update({ accepted_answer_id: aid, status: "solved" }).eq("id", qid); } catch (e) {} return; }
      const arr = ensureSeed(); const q = arr.find((x) => x.id === qid); if (q) { q.accepted_answer_id = aid; q.status = "solved"; write(LSQ, arr); }
    },
  };
})();
