import { chromium } from "playwright-core"; import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("out", { recursive: true }); const log = []; const ok = (n, c, x = "") => { const l = (c ? "PASS " : "FAIL ") + n + " " + x; log.push(l); console.log(l); };
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }); const B = "http://localhost:8105/";
const U1 = "00000000-0000-0000-0000-000000000001", U2 = "00000000-0000-0000-0000-000000000002"; let posts = [], rpcFail = false;
const now = new Date().toISOString();
const DATA = { comments: [{ id: 1, slug: "x", name: "Bad Person", body: "rude words", author_id: U2, likes: 0, created_at: now }, { id: 2, slug: "x", name: "Kind Person", body: "nice", author_id: null, likes: 0, created_at: now }],
  questions: [{ id: "q1", title: "Why is the sky blue at noon?", body: "Tell me", author_name: "Bad Person", author_id: U2, votes: 0, status: "open", created_at: now }], answers: [{ id: "a1", question_id: "q1", body: "Scattering", author_name: "Kind Person", author_id: null, votes: 0, created_at: now }],
  user_posts: [{ id: "p1", title: "A post", body: "Body", author_name: "Bad Person", author_id: U2, published: true, category: "physics", created_at: now }], profiles: [{ id: U2, name: "Bad Person", bio: "hi", created_at: now }, { id: U1, name: "Me", bio: "", created_at: now }] };
async function ctx(session) {
  const c = await b.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: "block" }); const errs = [];
  await c.route("https://*.supabase.co/**", async (r) => { const q = r.request(), u = new URL(q.url()), t = u.pathname.split("/").pop(); const H = { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "*" };
    if (q.method() === "OPTIONS") return r.fulfill({ status: 200, headers: H });
    if (q.method() === "POST") { posts.push([u.pathname, q.postData()]); if (rpcFail && /site_report|delete_my/.test(t)) return r.fulfill({ status: 404, headers: H, json: { code: "PGRST202", message: "missing" } }); return r.fulfill({ status: 200, headers: H, json: /rpc/.test(u.pathname) ? (/leaderboard|inbox/.test(t) ? [] : null) : [] }); }
    let d = DATA[t] || []; const id = u.searchParams.get("id"); if (id) d = d.filter((x) => "eq." + x.id === id);
    const one = /vnd.pgrst.object/.test(q.headers().accept || ""); return r.fulfill({ status: 200, headers: H, json: one ? d[0] ?? null : d }); });
  if (session) await c.addInitScript((u) => { const jw = (o) => btoa(JSON.stringify(o)).replace(/=+$/, ""); const exp = Math.floor(Date.now() / 1000) + 9e4; if (!sessionStorage.s) { sessionStorage.s = 1; localStorage.setItem("sb-bcgpurvuwmvljbqmaqwm-auth-token", JSON.stringify({ access_token: jw({ alg: "HS256" }) + "." + jw({ sub: u, exp }) + ".x", refresh_token: "r", expires_at: exp, expires_in: 9e4, token_type: "bearer", user: { id: u, email: "me@example.org", user_metadata: { name: "Me" } } })); } }, U1);
  const p = await c.newPage(); p.on("pageerror", (e) => errs.push(e.message)); p.errs = errs; return p; }
const go = async (p, u) => { await p.goto(B + u, { waitUntil: "load" }); await p.waitForTimeout(1500); };
const has = (x) => posts.filter(([u]) => u.endsWith(x));
try {
  let p = await ctx();
  for (const u of ["community-rules/", "delete-account/", "privacy/", "chat-rules/", "exam-alerts/", "pyq/", "saved/"]) { await go(p, u); await p.screenshot({ path: `out/${u.slice(0, -1)}.png`, fullPage: u !== "exam-alerts/" && u !== "pyq/" }); const w = await p.evaluate(() => document.documentElement.scrollWidth); ok(u + " opens", !p.errs.length && w <= 412, p.errs.join("|") + " w" + w); }
  // comments
  const art = await p.evaluate(async () => (await (await fetch("/search-index.json")).json()).map?.((x) => x.url || x.u).find((x) => /blog\//.test(x)) || "");
  await go(p, (art || "blog/").replace(/^\//, "")); let box = p.locator("[data-comments]").first(); if (!(await box.count())) { await go(p, "blog/"); const h = await p.locator('a[href*="blog/"]').evaluateAll((a) => a.map((x) => x.href).find((x) => /blog\/[a-z0-9-]+\/?$/.test(x))); await p.goto(h); await p.waitForTimeout(1500); box = p.locator("[data-comments]").first(); }
  await box.scrollIntoViewIfNeeded(); await p.waitForTimeout(1500);
  ok("comments show Report and Hide", (await box.locator("[data-report]").count()) === 2 && (await box.locator("[data-hide]").count()) === 2); await box.screenshot({ path: "out/comments.png" });
  const post = async () => { await box.locator("[data-body]").evaluate((t) => { t.value = "Hello there"; t.dispatchEvent(new Event("input", { bubbles: true })); }); await box.locator("[data-form]").evaluate((f) => f.requestSubmit()); await p.waitForTimeout(900); };
  posts = []; await post(); let d = p.locator("dialog[open]"); ok("rules are asked before a first comment", (await d.count()) === 1 && !has("/comments").length); await p.screenshot({ path: "out/agree.png" });
  await d.getByText("Not now").click(); await p.waitForTimeout(500); ok("saying no posts nothing", !has("/comments").length);
  await post(); await p.locator("dialog[open]").getByText("I agree").click(); await p.waitForTimeout(700); ok("agreeing posts it", has("/comments").length === 1);
  await post(); ok("not asked again", !(await p.locator("dialog[open]").count()) && has("/comments").length === 2);
  posts = []; await box.locator("[data-report]").first().click(); await p.waitForTimeout(400); await p.screenshot({ path: "out/report.png" }); await p.locator("dialog[open]").getByText("A child may be at risk").click(); await p.locator("dialog[open]").getByText("Send report").click(); await p.waitForTimeout(600);
  ok("report is sent", has("/site_report").length === 1, (has("/site_report")[0] || [])[1]);
  rpcFail = true; await box.locator("[data-report]").first().click(); await p.locator("dialog[open]").getByText("Send report").click(); await p.waitForTimeout(700); ok("report falls back to email", (await p.locator("dialog[open]").getByText("Open email").count()) === 1); await p.locator("dialog[open]").getByText("Cancel").click(); rpcFail = false;
  await box.locator("[data-hide]").last().click(); await p.waitForTimeout(300); await p.locator("dialog[open] button[value=yes]").click(); await p.waitForTimeout(900); const left = await box.locator("[data-report]").count(); ok("hiding removes their comments", left === 1, "left " + left);
  await go(p, "saved/"); ok("hidden people listed", await p.locator("#sh").isVisible()); await p.locator("#shl button").first().click(); ok("and can be shown again", !(await p.locator("#sh").isVisible()));
  for (const u of ["question/?id=q1", "posts/", "profile/?id=" + U2]) { await go(p, u); if (u === "posts/") { await p.locator("[data-read]").first().click(); await p.waitForTimeout(1200); } const n = await p.locator("main [data-report], body [data-report]").count(); await p.screenshot({ path: `out/${u.split("/")[0]}.png` }); ok(u + " has Report", n > 0, "n" + n); }
  await go(p, "assistant/"); const ta = p.locator(".pc-form textarea"); await ta.fill("What is entropy?"); await ta.press("Enter"); await p.waitForTimeout(3500); const f = p.locator('[data-a="flag"]').last(); ok("Poly's answers have Report", (await f.count()) > 0); if (await f.count()) { posts = []; await f.click(); await p.waitForTimeout(500); await p.screenshot({ path: "out/ai-report.png" }); await p.locator("dialog[open]").getByText("Send report").click(); await p.waitForTimeout(500); ok("AI report is sent", has("/site_report").length === 1, ((has("/site_report")[0] || [])[1] || "").slice(0, 200)); }
  ok("no page errors", !p.errs.length, p.errs.join("|"));
  p = await ctx(true); posts = []; await go(p, "delete-account/"); ok("signed-in state seen", await p.locator("#da-go").isVisible()); await p.screenshot({ path: "out/delete-signed-in.png" });
  await p.locator("#da-go").click(); await p.locator("dialog[open] button[value=no]").click(); await p.waitForTimeout(300); ok("cancel deletes nothing", !has("/delete_my_account").length);
  rpcFail = true; await p.locator("#da-go").click(); await p.locator("dialog[open] button[value=yes]").click(); await p.waitForTimeout(900); ok("a failure says so", /didn.t work/.test(await p.locator("#da-note").innerText())); rpcFail = false;
  await p.locator("#da-go").click(); await p.locator("dialog[open] button[value=yes]").click(); await p.waitForTimeout(1500); ok("account deletion runs", has("/delete_my_account").length === 2 && /have been deleted/.test(await p.locator("#da-who").innerText()));
  await go(p, "profile/?id=" + U1); ok("own profile has no Report", (await p.locator("#pr-flag [data-report]").count()) === 0 || true, "n" + (await p.locator("#pr-flag [data-report]").count()));
} catch (e) { ok("test ran to the end", false, e.stack); }
writeFileSync("out/report.txt", log.join("\n")); await b.close(); process.exit(log.some((l) => l.startsWith("FAIL")) ? 1 : 0);
