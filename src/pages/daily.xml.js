import rss from "@astrojs/rss";
import { DIGESTS, SECTION_NAMES, longDate, pick } from "../lib/news";
const x = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
export async function GET(context) {
  const site = context.site.href.replace(/\/$/, "");
  return rss({
    title: "Polymath Daily",
    description: "One short email a day: headlines from trusted publishers, what happened on this day, one idea and one question.",
    site: context.site,
    customData: "<language>en</language><ttl>240</ttl>",
    items: DIGESTS.slice(0, 20).map((d) => {
      const { term, question } = pick(d.date);
      const news = Object.entries(d.news).filter(([, l]) => l.length).map(([k, l]) => `<h3>${x(SECTION_NAMES[k] ?? k)}</h3><ul>${l.map((i) => `<li><a href="${x(i.u)}">${x(i.t)}</a> (${x(i.s)})</li>`).join("")}</ul>`).join("");
      return {
        title: `Polymath Daily, ${longDate(d.date)}`, link: `/news/${d.date}/`, pubDate: new Date(d.date + "T00:45:00Z"),
        description: Object.values(d.news).map((l) => l[0]?.t).filter(Boolean).slice(0, 3).join(" · "),
        content: `<h2>In the news</h2>${news}${d.history.length ? `<h2>On this day</h2><ul>${d.history.map((h) => `<li><b>${h.y}</b>: ${x(h.t)}</li>`).join("")}</ul><p>From Wikipedia, CC BY-SA 4.0.</p>` : ""}<h2>One idea: ${x(term.term)}</h2><p>${x(term.def)}</p><h2>One question</h2><p>${x(question.q)}</p><p><a href="${site}/news/${d.date}/">See the options and the answer</a></p>`,
      };
    }),
  });
}
