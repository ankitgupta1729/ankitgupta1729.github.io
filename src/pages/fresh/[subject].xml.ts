import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { ALL, KINDS } from "../../lib/fresh";
import { CATEGORIES, SITE } from "../../consts";
// One feed for each subject, and one for everything.
export const getStaticPaths = () => [{ params: { subject: "all" } }, ...CATEGORIES.map((c) => ({ params: { subject: c.slug } }))];
export const GET = (c: APIContext) => { const s = CATEGORIES.find((x) => x.slug === c.params.subject); return rss({ title: `${SITE.name}: new in ${s?.name ?? "every subject"}`, description: "New videos, articles and research papers, gathered from chosen sources.", site: c.site!, customData: "<language>en</language>", items: ALL.filter((x) => !s || x.c.includes(s.slug)).slice(0, 50).map((x) => ({ title: x.t, link: x.u, pubDate: new Date(x.d), description: `${KINDS.find((k) => k.id === x.k)!.verb}. ${x.s}` })) }); };
