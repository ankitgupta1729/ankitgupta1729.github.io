// Small figure kit for the interview lessons. Everything is drawn at build time
// as one-line HTML or SVG that follows the light and dark themes (see .fig in global.css).
const esc = (s: string) => s.replace(/&(?!\w+;)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const r = (n: number) => Math.round(n * 10) / 10;
export const figure = (inner: string, caption = "", cls = "") => `<figure class="fig ${cls}">${inner}${caption ? `<figcaption>${esc(caption)}</figcaption>` : ""}</figure>`;

/** ::flow A > B > C | caption        a box can carry a second line after a colon */
export function flow(spec: string, caption: string) {
  const items = spec.split(" > ").map((s) => s.trim()).filter(Boolean);
  return figure(`<ol class="flow">${items.map((s) => { const i = s.indexOf(": "); return `<li><b>${esc(i < 0 ? s : s.slice(0, i))}</b>${i < 0 ? "" : `<span>${esc(s.slice(i + 2))}</span>`}</li>`; }).join("")}</ol>`, caption);
}

/** ::plot x=-6..6 y=0..1 | expression "label" | ... || caption */
export function plot(spec: string, caption: string) {
  const [head, ...curves] = spec.split(" | ").map((s) => s.trim());
  const range = (k: string) => head.match(new RegExp(`${k}=(-?[\\d.]+)\\.\\.(-?[\\d.]+)`))?.slice(1).map(Number) as [number, number];
  const lab = (k: string) => head.match(new RegExp(`${k}="([^"]*)"`))?.[1] ?? "";
  const [x0, x1] = range("x"), [y0, y1] = range("y"), W = 640, H = 320, L = 46, R = 14, T = 14, B = 40;
  const X = (x: number) => L + ((x - x0) / (x1 - x0)) * (W - L - R), Y = (y: number) => H - B - ((y - y0) / (y1 - y0)) * (H - T - B);
  const ticks = (a: number, b: number) => { const raw = (b - a) / 4, p = 10 ** Math.floor(Math.log10(raw)), s = [1, 2, 2.5, 5, 10].map((m) => m * p).find((v) => v >= raw)!; const out = []; for (let v = Math.ceil(a / s) * s; v <= b + 1e-9; v += s) out.push(+v.toFixed(6)); return out; };
  let svg = "";
  for (const t of ticks(y0, y1)) svg += `<line class="g" x1="${L}" x2="${W - R}" y1="${r(Y(t))}" y2="${r(Y(t))}"/><text class="t" x="${L - 8}" y="${r(Y(t) + 4)}" text-anchor="end">${t}</text>`;
  for (const t of ticks(x0, x1)) svg += `<text class="t" x="${r(X(t))}" y="${H - B + 18}" text-anchor="middle">${t}</text>`;
  if (x0 < 0 && x1 > 0) svg += `<line class="a" x1="${r(X(0))}" x2="${r(X(0))}" y1="${T}" y2="${H - B}"/>`;
  if (y0 < 0 && y1 > 0) svg += `<line class="a" x1="${L}" x2="${W - R}" y1="${r(Y(0))}" y2="${r(Y(0))}"/>`;
  svg += `<text class="t" x="${(L + W - R) / 2}" y="${H - 5}" text-anchor="middle">${esc(lab("xl"))}</text>`;
  const names: string[] = [];
  curves.forEach((c, i) => {
    const m = c.match(/^(.*?)\s*"([^"]*)"$/); if (!m) throw new Error("Bad curve: " + c);
    const f = new Function("x", `with(Math){return ${m[1]}}`) as (x: number) => number;
    let d = "", pen = false;
    for (let k = 0; k <= 240; k++) { const x = x0 + ((x1 - x0) * k) / 240, y = f(x); if (!Number.isFinite(y) || y > y1 + (y1 - y0) * 0.02 || y < y0 - (y1 - y0) * 0.02) { pen = false; continue; } d += `${pen ? "L" : "M"}${r(X(x))} ${r(Y(y))}`; pen = true; }
    svg += `<path class="c c${i + 1}" d="${d}"/>`; names.push(`<span class="k k${i + 1}">${esc(m[2])}</span>`);
  });
  return figure(`${lab("yl") ? `<p class="yl">${esc(lab("yl"))}</p>` : ""}<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(caption || curves.join(", ")).replace(/"/g, "&quot;")}">${svg}</svg><p class="legend">${names.join("")}</p>`, caption, "fig-plot");
}

/** ::bars Label=3 | Label=5 || caption */
export function bars(spec: string, caption: string) {
  const rows = spec.split(" | ").map((s) => { const i = s.lastIndexOf("="); return [s.slice(0, i).trim(), s.slice(i + 1).trim()] as const; });
  const max = Math.max(...rows.map((x) => Math.abs(parseFloat(x[1]))));
  return figure(`<dl class="bars">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd><i style="width:${r((Math.abs(parseFloat(v)) / max) * 100)}%"></i><span>${esc(v)}</span></dd></div>`).join("")}</dl>`, caption);
}
export { esc, r };
