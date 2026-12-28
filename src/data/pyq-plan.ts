// The past papers Polymath sets out to solve: every paper since 2021 that each exam body publishes, in the subjects the
// site's syllabus maps cover, newest first. A paper counts as solved when src/data/pyq/<id>.md exists. Older years come
// next; the official archives in pyq-archive.ts link to every paper, solved or not.
export interface Planned { id: string; exam: string; year: number; name: string }
const Y = [2026, 2025, 2024, 2023, 2022, 2021];
const each = (exam: string, years: number[], parts: [string, string][]) => years.flatMap((y) => parts.map(([slug, name]) => ({ id: `${slug.replace("{y}", String(y))}`, exam, year: y, name: `${name} ${y}` })));
export const PLAN: Planned[] = [
  ...each("gate", [2026, 2025, 2024], [["gate-{y}-cs1", "GATE CS, set 1,"], ["gate-{y}-cs2", "GATE CS, set 2,"], ["gate-{y}-da", "GATE Data Science and AI"]]),
  ...each("gate", [2023, 2022], [["gate-{y}-cs", "GATE CS"]]),
  ...each("gate", [2021], [["gate-{y}-cs1", "GATE CS, set 1,"], ["gate-{y}-cs2", "GATE CS, set 2,"]]),
  ...each("iit-jee", Y, [["jee-advanced-{y}-p1", "JEE Advanced Paper 1"], ["jee-advanced-{y}-p2", "JEE Advanced Paper 2"]]),
  ...each("neet", Y, [["neet-{y}", "NEET (UG)"]]),
  ...each("upsc", Y, [["upsc-{y}-gs1", "UPSC Prelims GS Paper I"], ["upsc-{y}-csat", "UPSC Prelims CSAT (GS Paper II)"]]),
  ...each("tifr", Y, [["tifr-{y}-maths", "TIFR GS Mathematics"], ["tifr-{y}-cs", "TIFR GS Computer Science"], ["tifr-{y}-physics", "TIFR GS Physics"]]),
  ...each("iit-jam", [2026, 2025, 2024], [["jam-{y}-ma", "IIT JAM Mathematics"], ["jam-{y}-ms", "IIT JAM Mathematical Statistics"], ["jam-{y}-ph", "IIT JAM Physics"]]),
  ...each("jest", Y, [["jest-{y}-physics", "JEST Physics"]]),
  ...each("imsc", Y, [["nbhm-{y}", "NBHM written test"]]),
  ...each("isi-cmi", Y, [["isi-{y}-uga", "ISI B.Stat/B.Math UGA"], ["isi-{y}-ugb", "ISI B.Stat/B.Math UGB"]]),
  ...each("cmi", Y, [["cmi-{y}-mcs", "CMI M.Sc./Ph.D. Computer Science"], ["cmi-{y}-bsc", "CMI B.Sc. entrance"]]),
  ...each("cat", [2025, 2024], [["cat-{y}-slot1", "CAT slot 1 (public copy, unofficial key)"], ["cat-{y}-slot2", "CAT slot 2 (public copy, unofficial key)"], ["cat-{y}-slot3", "CAT slot 3 (public copy, unofficial key)"]]),
  ...each("iiser-nest", [2026, 2025, 2024], [["iiser-iat-{y}", "IISER Aptitude Test"], ["nest-{y}", "NEST"]]),
];
/** Exams whose bodies don't publish their papers. */
export const UNPUBLISHED: Record<string, [string, string]> = {
  cat: ["CAT", "The IIMs show each year's paper and key only to candidates who sign in, so there is no public official archive. Papers here come from reliable public copies and are marked Unofficial key."],
  iiith: ["IIIT Hyderabad PGEE", "IIIT Hyderabad doesn't publish its PGEE papers."],
};
