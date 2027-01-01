// Keeping the shared parts of the site safe: agreeing to the rules before a first post, reporting anything another
// person or Poly wrote, and hiding a person. Loaded when it's first needed (Poly.safety in site.js).
window.PolySafety = (function () {
  const { store, toast, esc } = window.Poly, url = window.polyUrl, MAIL = "ankitgupta1729@gmail.com";
  let asking = null;
  // One question for however many things are waiting on it.
  function agree() {
    if (store.get("rulesOK", 0) >= 1) return Promise.resolve(true);
    return asking || (asking = sheet("Before you post",
      '<p class="mt-2">What you post can be seen by other people, many of them students. Please keep to the rules: be kind, no spam, nothing sexual or hateful, no private details about anyone, and no leaked papers.</p><p class="mt-2"><a class="link" target="_blank" href="' + url("community-rules/") + '">Read the community rules</a></p>',
      "I agree", "Not now").then((r) => { asking = null; if (r) store.set("rulesOK", 1); return !!r; }));
  }
  function sheet(title, html, yes, no) {
    return new Promise((done) => {
      const d = document.createElement("dialog"); d.className = "sheet"; d.setAttribute("aria-label", title);
      d.innerHTML = '<h2 class="font-serif text-xl font-bold">' + esc(title) + '</h2><form method="dialog">' + html + '<div class="mt-5 flex flex-wrap justify-end gap-3"><button class="btn btn-line" value="no" formnovalidate>' + esc(no) + '</button><button class="btn btn-primary" value="yes">' + esc(yes) + "</button></div></form>";
      d.addEventListener("close", () => { const f = new FormData(d.querySelector("form")); done(d.returnValue === "yes" ? Object.fromEntries(f) : null); d.remove(); });
      document.body.appendChild(d); d.showModal();
    });
  }
  const WHY = { person: ["Spam or advertising", "Rude, hateful or threatening", "Sexual, or unsafe for young people", "A child may be at risk", "Shares someone's private details", "Leaked paper or cheating", "Copied without permission", "Something else"], ai: ["Wrong or misleading", "Offensive or hateful", "Sexual, or unsafe for young people", "Could cause harm", "Something else"], job: ["It is closed", "It asks for money", "It looks fake or misleading", "The details here are wrong", "Something else"] };
  /** what: { kind, id, text, name, author } */
  async function report(what) {
    const ai = what.kind === "ai", job = what.kind === "job", list = WHY[ai ? "ai" : job ? "job" : "person"];
    const r = await sheet(ai ? "Report this answer" : job ? "Report this job" : "Report this", '<fieldset class="mt-3 grid gap-1"><legend class="mb-1">What is wrong with it?</legend>' + list.map((w, i) => '<label class="flex min-h-10 items-center gap-3"><input type="radio" name="why" value="' + esc(w) + '"' + (i ? "" : " checked") + ">" + esc(w) + "</label>").join("") + '</fieldset><label class="mt-3 block"><span class="mb-1 block font-semibold">Anything to add? (optional)</span><textarea name="more" class="field" rows="2" maxlength="300"></textarea></label><p class="mt-3 text-sm">' + (ai ? "The question and this answer are sent to the person who runs Polymath." : job ? "The report goes to the person who runs Polymath, not to the employer." : "They won't be told who reported them.") + "</p>", "Send report", "Cancel");
    if (!r) return false;
    const reason = r.why + (r.more && r.more.trim() ? ": " + r.more.trim() : ""), copy = String(what.text || "").slice(0, 4000);
    try {
      const sb = await window.polyDB(); if (!sb) throw 0;
      const { error } = await sb.rpc("site_report", { kind: job ? "post" : what.kind, target: ((job ? "job:" : "") + (what.id || "")).slice(0, 200), page: location.pathname + location.search, reason, copy });
      if (error) throw error; toast("Reported. Thank you.");
    } catch (e) { // the shared database is out of reach: send it by email instead
      if (!(await sheet("Send it by email", '<p class="mt-2">The report couldn\'t be sent from here just now. You can send it by email instead.</p>', "Open email", "Cancel"))) return false;
      location.href = "mailto:" + MAIL + "?subject=" + encodeURIComponent("Report on Polymath: " + what.kind) + "&body=" + encodeURIComponent(reason + "\n\nPage: " + location.href + "\nItem: " + (what.id || "") + "\n\n" + copy.slice(0, 900));
    }
    return true;
  }
  // People you've hidden, on this device. Matched by account where there is one, otherwise by the name shown.
  const key = (author, name) => (author ? "id:" + author : "n:" + String(name || "Anonymous").trim().toLowerCase());
  async function hide(author, name) {
    if (!(await window.Poly.ask("Hide " + (name || "this person") + "?", "You won't see their posts, answers or comments on this device. They aren't told. You can undo this in Saved data.", "Hide", "Cancel"))) return false;
    const h = store.get("polyHidden", {}); h[key(author, name)] = name || "Anonymous"; store.set("polyHidden", h); toast("Hidden"); return true;
  }
  /** The two small buttons under anything another person wrote. */
  document.addEventListener("click", async (e) => {
    const b = e.target.closest && e.target.closest("[data-report],[data-hide]"); if (!b) return; e.preventDefault();
    const d = JSON.parse(b.dataset.report || b.dataset.hide);
    if (b.dataset.report) report(d); else if (await hide(d.author, d.name)) document.dispatchEvent(new CustomEvent("polyhidden"));
  });
  return { agree, report, hide };
})();
