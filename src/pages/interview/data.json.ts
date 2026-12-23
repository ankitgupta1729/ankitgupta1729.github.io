import type { APIRoute } from "astro";
import { rawTracks } from "../../lib/learn";
// Questions, answers and quiz items as Markdown, for the tools that run in the browser.
export const GET: APIRoute = () => {
  const tracks = rawTracks();
  return new Response(JSON.stringify({
    tracks: tracks.map((t) => [t.slug, t.title, t.lessons.map((l) => [l.slug, l.title, l.level, l.mins])]),
    one: Object.fromEntries(tracks.flatMap((t) => t.lessons.map((l) => [`${t.slug}/${l.slug}/one`, [l.title, `${l.one}\n\n**Remember:** ${l.hook}`]]))),
    qa: tracks.flatMap((t) => t.lessons.flatMap((l) => l.qa.map((x) => [x.id, l.level, x.q, x.a]))),
    mcq: tracks.flatMap((t) => t.lessons.flatMap((l) => l.mcq.map((x) => [x.id, l.level, x.q, x.options, x.answer, x.explain]))),
  }), { headers: { "Content-Type": "application/json" } });
};
