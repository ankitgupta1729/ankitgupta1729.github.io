// The topics inside each subject, from src/data/topics.json, and the test that sorts a title into them.
import { readFileSync } from "node:fs";
export const TOPICS = Object.entries(JSON.parse(readFileSync("src/data/topics.json", "utf8"))).flatMap(([subject, list]) => list.map((t) => ({ ...t, subject, key: `${subject}/${t.id}`, re: { test: (s) => new RegExp(t.words, "i").test(t.not ? s.replace(new RegExp(t.not, "gi"), " ") : s) } })));
/** Which topics a title belongs to, among the subjects it already belongs to. The best three, so that one broad title doesn't land everywhere. */
export function sort(title, subjects) {
  return TOPICS.filter((t) => subjects.includes(t.subject)).map((t) => ({ k: t.key, n: ((t.not ? title.replace(new RegExp(t.not, "gi"), " ") : title).match(new RegExp(t.words, "gi")) ?? []).reduce((s, m) => s + m.length, 0) })).filter((x) => x.n).sort((a, b) => b.n - a.n).slice(0, 3).map((x) => x.k);
}
