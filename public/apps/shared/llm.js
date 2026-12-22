/* Optional open-weight chat model for the bundled apps. It downloads once, then runs on the visitor's own device. */
window.LLM = (function () {
  const root = document.currentScript.src.replace(/apps\/shared\/.*$/, ""), CDN = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2";
  const MODELS = [
    { id: "onnx-community/Qwen3-0.6B-ONNX", name: "Qwen3 0.6B", mb: 570, device: "webgpu", dtype: "q4f16", f16: true },
    { id: "onnx-community/Llama-3.2-1B-Instruct-ONNX", name: "Llama 3.2 1B", mb: 1090, device: "webgpu", dtype: "q4f16", f16: true },
    { id: "onnx-community/Qwen2.5-0.5B-Instruct", name: "Qwen2.5 0.5B", mb: 512, device: "wasm", dtype: "q8" },
    { id: "HuggingFaceTB/SmolLM2-360M-Instruct", name: "SmolLM2 360M", mb: 364, device: "wasm", dtype: "q8" },
  ];
  const S = { state: "off", model: null, text: "", pct: 0, error: "" }, cb = {}; let w = null, seq = 0, cancel = null, gp = null; const subs = [];
  const tell = (o) => { Object.assign(S, o); subs.forEach((f) => f(S)); };
  // Inside a Claude artifact the page may not reach the model files, so the choice isn't offered there.
  const allowed = typeof Worker !== "undefined" && /^https?:$/.test(location.protocol) && !/claudeusercontent|\.claude\.ai$/.test(location.hostname);
  const gpu = () => gp || (gp = (async () => { try { const a = navigator.gpu && (await navigator.gpu.requestAdapter()); return a ? { f16: a.features.has("shader-f16") } : null; } catch (e) { return null; } })());
  const options = async () => { if (!allowed) return []; const g = await gpu(); return MODELS.filter((m) => m.device === "wasm" || (g && (!m.f16 || g.f16))); };
  const start = (m) => new Promise((ok, no) => {
    let k; try { k = new Worker(root + "poly-worker.js", { type: "module" }); } catch (e) { return no(e); }
    let last = Date.now(); const dog = setInterval(() => Date.now() - last > 90000 && fail(new Error("The download stalled")), 5000), fail = (e) => { clearInterval(dog); k.terminate(); no(e); }; cancel = () => fail(new Error("cancelled"));
    k.onerror = (e) => fail(new Error(e.message || "The worker could not start"));
    k.onmessage = (e) => { const d = e.data; last = Date.now(); if (d.t === "progress") { const p = d.b > 5e6 ? Math.min(99, Math.round((d.a / d.b) * 100)) : 0; tell({ pct: p, text: p === 99 ? "Preparing the model" : p ? Math.round(d.a / 1e6) + " of " + Math.round(d.b / 1e6) + " MB" : "Starting" }); } else if (d.t === "ready") { clearInterval(dog); ok(k); } else if (d.t === "error" && d.id == null) fail(new Error(d.m)); else if (cb[d.id]) cb[d.id](d); };
    k.postMessage({ t: "load", cdn: CDN, model: m.id, device: m.device, dtype: m.dtype });
  });
  async function load(id) {
    if (S.state === "loading") return false; const o = await options(), first = o.find((m) => m.id === id) || o[0]; if (!first) return false; if (S.state === "ready" && S.model.id === first.id) return true; if (w) { w.terminate(); w = null; }
    tell({ state: "loading", model: first, pct: 0, text: "Starting", error: "" });
    for (const m of [first, ...o.filter((m) => m.device === "wasm" && m !== first)]) { tell({ model: m }); try { w = await start(m); tell({ state: "ready" }); return true; } catch (e) { S.error = e.message; if (e.message === "cancelled") break; } }
    tell({ state: S.error === "cancelled" ? "off" : "failed" }); return false;
  }
  const chat = (messages, onText, max) => new Promise((ok, no) => { const id = ++seq; let raw = "", out = ""; cb[id] = (d) => { if (d.t === "token") { raw += d.x; out = raw.replace(/<think>[\s\S]*?(<\/think>|$)/g, "").replace(/^\s+/, ""); onText && onText(out); } else { delete cb[id]; d.t === "done" ? ok(out.trim()) : no(new Error(d.m)); } }; w.postMessage({ t: "gen", id, messages, opts: { max_new_tokens: max || (S.model.device === "webgpu" ? 500 : 260), do_sample: true, temperature: 0.3, top_p: 0.9, repetition_penalty: 1.08, tokenizer_encode_kwargs: { enable_thinking: false } } }); });
  /* A small panel that offers the model, shows the download, and says who is answering. */
  async function panel(el, idle) {
    const { esc } = UI, o = await options(); if (!o.length) { el.innerHTML = '<span class="muted">' + idle + "</span>"; return; }
    const paint = () => { const s = S; el.innerHTML = s.state === "loading" ? '<span>Downloading ' + esc(s.model.name) + ": " + esc(s.text) + '</span><progress max="100" value="' + s.pct + '" aria-label="Download progress"></progress><button type="button" class="ui-btn" data-m="cancel">Cancel</button>' : s.state === "ready" ? '<span class="ui-tag ok">' + UI.ic("bot") + esc(s.model.name) + " is answering on your device</span><button type=\"button\" class=\"ui-btn quiet\" data-m=\"off\">Turn off</button>" : '<span class="muted">' + (s.state === "failed" ? "The model couldn't load here. " : "") + idle + '</span><select class="ui-in" aria-label="AI model" style="width:auto">' + o.map((m) => '<option value="' + m.id + '">' + m.name + " · " + m.mb + " MB</option>").join("") + '</select><button type="button" class="ui-btn" data-m="load">' + UI.ic("download") + "Turn on AI model</button>"; };
    el.onclick = (e) => { const b = e.target.closest("[data-m]"); if (!b) return; if (b.dataset.m === "load") load(el.querySelector("select").value); else if (b.dataset.m === "cancel") cancel && cancel(); else { if (w) w.terminate(); w = null; tell({ state: "off", model: null }); } }; subs.push(paint); paint();
  }
  return { state: S, load, chat, panel, options, ready: () => S.state === "ready", stop: () => w && w.postMessage({ t: "stop" }) };
})();
