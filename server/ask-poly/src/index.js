// Ask Poly's hosted model: a Cloudflare Worker that passes a reader's question to an open-weight model on Workers AI.
// It holds no key and keeps nothing. On Cloudflare's Workers Free plan it can't cost anything: when the day's free
// allowance (10,000 neurons, reset at 00:00 UTC) is spent, Workers AI refuses, this answers 429 and the site carries on without it.
const SITES = ["https://ankitgupta1729.github.io"];
// Best first. The next one is tried only if a model is missing or down, never when the allowance is spent.
const MODELS = ["@cf/google/gemma-4-26b-a4b-it", "@cf/zai-org/glm-4.7-flash", "@cf/openai/gpt-oss-20b"];
const MAX_MESSAGES = 14, MAX_CHARS = 14000, MAX_TOKENS = 900, PER_MINUTE = 8, PER_DAY = 60;
const RULES = "You are Poly, the assistant on Polymath, a free learning site used by students of all ages. Be accurate, kind and brief. Decline anything harmful, sexual or illegal in one sentence. If someone may be in danger or thinking of hurting themselves, be kind and urge them to contact local emergency services or someone they trust now.\n\n";

const seen = new Map(); // per visitor, in this copy of the Worker only: a brake on one person using up everyone's share
function tooMany(ip) {
  const now = Date.now(), day = Math.floor(now / 864e5); let v = seen.get(ip);
  if (!v || v.day !== day) v = { day, n: 0, t: [] };
  v.t = v.t.filter((x) => now - x < 60000); if (v.t.length >= PER_MINUTE || v.n >= PER_DAY) { seen.set(ip, v); return true; }
  v.t.push(now); v.n++; if (seen.size > 5000) seen.clear(); seen.set(ip, v); return false;
}
// Keeps only what a chat needs: known roles, plain text, a bounded length. The newest messages win.
export function tidy(list) {
  if (!Array.isArray(list)) return null;
  const all = list.filter((m) => m && ["system", "user", "assistant"].includes(m.role) && typeof m.content === "string" && m.content.trim());
  const sys = all.filter((m) => m.role === "system").map((m) => m.content).join("\n\n").slice(0, 9000), rest = all.filter((m) => m.role !== "system").slice(-MAX_MESSAGES);
  if (!rest.length || rest[rest.length - 1].role !== "user") return null;
  let left = MAX_CHARS - sys.length; const keep = [];
  for (const m of rest.reverse()) { const c = m.content.slice(0, 4000); if (keep.length && c.length > left) break; left -= c.length; keep.unshift({ role: m.role, content: c }); }
  while (keep.length > 1 && keep[0].role !== "user") keep.shift();
  return [{ role: "system", content: RULES + sys }, ...keep];
}
const spent = (e) => /\b3036\b|daily free allocation|neurons/i.test(String((e && e.message) || e));

export default {
  async fetch(req, env) {
    const from = req.headers.get("Origin") || "", ok = SITES.includes(from);
    const head = { "Access-Control-Allow-Origin": ok ? from : SITES[0], Vary: "Origin", "Cache-Control": "no-store" };
    const say = (status, o) => new Response(JSON.stringify(o), { status, headers: { ...head, "Content-Type": "application/json" } });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: { ...head, "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400" } });
    if (req.method === "GET") return say(200, { ok: true, name: "Ask Poly", model: MODELS[0] });
    if (req.method !== "POST" || !ok) return say(403, { error: "This address only answers Ask Poly on Polymath." });
    if (+(req.headers.get("Content-Length") || 0) > 60000) return say(413, { error: "Too long." });
    if (tooMany(req.headers.get("CF-Connecting-IP") || "?")) return say(429, { error: "Slow down a little.", daily: false });
    const messages = tidy((await req.json().catch(() => ({}))).messages); if (!messages) return say(400, { error: "No question." });
    let last;
    for (const model of MODELS) {
      try {
        const stream = await env.AI.run(model, { messages, stream: true, max_completion_tokens: MAX_TOKENS, temperature: 0.4, chat_template_kwargs: { enable_thinking: false } });
        return new Response(stream, { headers: { ...head, "Content-Type": "text/event-stream", "X-Model": model } });
      } catch (e) { last = e; if (spent(e)) return say(429, { error: "Today's free answers are used up.", daily: true }); }
    }
    console.log("Ask Poly:", String((last && last.message) || last));
    return say(502, { error: "The model isn't answering." });
  },
};
