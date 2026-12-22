// Runs the open-weight chat model off the main thread, so the page never freezes.
// One worker is used per load attempt: the library keeps a failed state, so a
// retry in the same worker would fail too.
let T, gen, stop; const files = {};
onmessage = async (e) => {
  const m = e.data;
  try {
    if (m.t === "load") {
      T = await import(m.cdn); T.env.allowLocalModels = false;
      gen = await T.pipeline("text-generation", m.model, { device: m.device, dtype: m.dtype, progress_callback: (p) => { if (p.status === "progress" && p.total) { files[p.file] = [p.loaded, p.total]; let a = 0, b = 0; for (const k in files) { a += files[k][0]; b += files[k][1]; } postMessage({ t: "progress", a, b }); } } });
      postMessage({ t: "ready" });
    } else if (m.t === "stop") { stop && stop.interrupt(); }
    else {
      stop = new T.InterruptableStoppingCriteria();
      const streamer = new T.TextStreamer(gen.tokenizer, { skip_prompt: true, skip_special_tokens: true, callback_function: (x) => postMessage({ t: "token", id: m.id, x }) });
      await gen(m.messages, Object.assign({ streamer, stopping_criteria: stop }, m.opts)); postMessage({ t: "done", id: m.id });
    }
  } catch (x) { postMessage({ t: "error", id: m.id, m: String((x && x.message) || x) }); }
};
