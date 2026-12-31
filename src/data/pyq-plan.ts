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
  // More subjects and branches, added on 30 Dec 2026: computer science and mathematics first, then the rest.
  ...each("gate", Y, [["gate-{y}-ma", "GATE Mathematics"], ["gate-{y}-st", "GATE Statistics"]]),
  ...each("jest", [2026, 2025, 2024], [["jest-{y}-tcs", "JEST Theoretical Computer Science"]]),
  // JEST does not publish its papers; the 2021 TCS paper is the one it shares as a sample.
  ...each("jest", [2021], [["jest-{y}-tcs", "JEST Theoretical Computer Science"]]),
  ...each("cmi", Y, [["cmi-{y}-msc-maths", "CMI M.Sc. Mathematics"]]),
  ...each("isi-cmi", Y, [["isi-{y}-mmath", "ISI M.Math (PMA and PMB)"], ["isi-{y}-mstat", "ISI M.Stat (PSA and PSB)"]]),
  ...each("iit-jam", [2023, 2022, 2021], [["jam-{y}-ma", "IIT JAM Mathematics"], ["jam-{y}-ms", "IIT JAM Mathematical Statistics"], ["jam-{y}-ph", "IIT JAM Physics"]]),
  ...each("iit-jam", [2026, 2025, 2024], [["jam-{y}-cy", "IIT JAM Chemistry"], ["jam-{y}-bt", "IIT JAM Biotechnology"], ["jam-{y}-en", "IIT JAM Economics"], ["jam-{y}-gg", "IIT JAM Geology"]]),
  ...each("tifr", Y, [["tifr-{y}-chemistry", "TIFR GS Chemistry"], ["tifr-{y}-biology", "TIFR GS Biology"]]),
  ...each("gate", [2026, 2025, 2024], [["gate-{y}-ph", "GATE Physics"], ["gate-{y}-cy", "GATE Chemistry"], ["gate-{y}-ec", "GATE Electronics and Communication"], ["gate-{y}-ee", "GATE Electrical"], ["gate-{y}-me", "GATE Mechanical"], ["gate-{y}-ce", "GATE Civil"]]),
];
/** Exams whose bodies don't publish their papers. */
export const UNPUBLISHED: Record<string, [string, string]> = {
  cat: ["CAT", "The IIMs show each year's paper and key only to candidates who sign in, so there is no public official archive. Papers here come from reliable public copies and are marked Unofficial key."],
  iiith: ["IIIT Hyderabad PGEE", "IIIT Hyderabad doesn't publish its PGEE papers."],
};
