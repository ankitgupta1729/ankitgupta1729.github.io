// A feed for every kind of work, and one for all of them: the newest 40 openings.
import rss from "@astrojs/rss";
import { JOBS, KINDS, yearsText, placeText } from "../../../lib/jobs";
export const getStaticPaths = () => [{ params: { kind: "all" }, props: { name: "All work" } }, { params: { kind: "freshers" }, props: { name: "Freshers and internships" } }, ...KINDS.map((k) => ({ params: { kind: k.id }, props: { name: k.name } }))];
export const GET = (c: any) => rss({
  title: `Polymath jobs in India: ${c.props.name}`, description: "New openings from employers' own job boards, checked twice a day.", site: c.site, customData: "<language>en-in</language>",
  items: JOBS.filter((j) => c.params.kind === "all" || (c.params.kind === "freshers" ? j.l || j.y?.[0] === 0 : j.k === c.params.kind)).sort((a, b) => b.f.localeCompare(a.f)).slice(0, 40)
    .map((j) => ({ title: `${j.t}, ${j.o}`, link: j.u, pubDate: new Date((j.f || j.p) + "T03:00:00Z"), description: [placeText(j), yearsText(j), j.s.length ? "Skills: " + j.s.join(", ") : "", j.e ? "Apply by " + j.e : ""].filter(Boolean).join(". ") })),
});
