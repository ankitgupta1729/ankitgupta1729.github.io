import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import sharp from "sharp";
import { SITE } from "../../consts";
import { categoryBySlug } from "../../lib/utils";
import { rawTracks } from "../../lib/learn";

// Social preview cards, drawn at build time.
export async function getStaticPaths() {
  const posts = (await getCollection("blog")).filter((p) => !p.data.draft);
  return [
    { params: { slug: "code" }, props: { title: "Write and run code in your browser", sub: "Python, SQL, MATLAB, Go, C++, Java, R and more", color: "#0a0e2a" } },
    { params: { slug: "jobs" }, props: { title: "Jobs in India, and how to get them", sub: "Openings from employers' own boards, with free preparation", color: "#0b5d57" } },
    { params: { slug: "interview" }, props: { title: "Interview prep for data, ML and AI", sub: "Lessons, questions, tests and a coding lab", color: "#2333bd" } },
    ...rawTracks().map((t) => ({ params: { slug: `interview-${t.slug}` }, props: { title: t.title, sub: "Interview prep", color: t.color } })),
    { params: { slug: "site" }, props: { title: "Understand how things work", sub: "Free explainers, 3D models and exam practice", color: "#161f66", logo: true } },
    ...posts.map((p) => ({ params: { slug: p.id }, props: { title: p.data.title, sub: categoryBySlug(p.data.category)?.name ?? "", color: categoryBySlug(p.data.category)?.color ?? "#2333bd" } })),
  ];
}
const x = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
function wrap(t: string, max: number, lines: number) {
  const out: string[] = []; let cur = "";
  for (const w of t.split(/\s+/)) { if (cur && (cur + " " + w).length > max) { out.push(cur); cur = w; } else cur = (cur + " " + w).trim(); }
  out.push(cur); return out.length > lines ? [...out.slice(0, lines - 1), out[lines - 1].replace(/\s+\S*$/, "") + "…"] : out;
}
export const GET: APIRoute = async ({ props }) => {
  const { title, sub, color, logo } = props as { title: string; sub: string; color: string; logo?: boolean };
  const l = wrap(title, 25, 4), size = l.length > 3 ? 62 : 72, y0 = 330 - ((l.length - 1) * size * 1.12) / 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="${color}"/>
  ${logo ? "" : `<g fill="none" stroke="#fff" transform="translate(1040 330)"><circle r="130" stroke-opacity=".45" stroke-width="2"/><circle r="230" stroke-opacity=".35" stroke-width="2"/><circle r="330" stroke-opacity=".25" stroke-width="2"/></g>
  <circle cx="1040" cy="330" r="48" fill="#ff6f52"/><circle cx="930" cy="262" r="24" fill="#fff"/><circle cx="1010" cy="558" r="32" fill="#fff" fill-opacity=".85"/><circle cx="1010" cy="2" r="38" fill="#ffd9cf"/>`}
  <g font-family="Georgia, 'DejaVu Serif', serif" fill="#fff"><text font-size="${size}" font-weight="700">${l.map((t, i) => `<tspan x="72" y="${Math.round(y0 + i * size * 1.12)}">${x(t)}</tspan>`).join("")}</text></g>
  <g font-family="Helvetica, Arial, 'DejaVu Sans', sans-serif" fill="#fff"><text x="72" y="96" font-size="34" font-weight="700">${SITE.name}</text><text x="72" y="566" font-size="30" fill-opacity=".9">${x(sub)}</text></g></svg>`;
  return new Response(new Uint8Array(await sharp(Buffer.from(svg)).composite(logo ? [{ input: await sharp("public/logo-3d.webp").resize(400).toBuffer(), left: 760, top: 115 }] : []).png({ palette: true }).toBuffer()), { headers: { "Content-Type": "image/png" } });
};
