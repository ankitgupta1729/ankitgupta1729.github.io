// Exam calendar. `firm: true` means the organiser has announced the date
// (checked 23 Dec 2026). Everything else is an estimate from the usual cycle
// and is labelled "Expected" on the page. Update this list when notices come out.
export const CHECKED = "2026-12-23";
export interface ExamAlert {
  slug: string; name: string; org: string;
  category: "Engineering" | "Medical" | "Management" | "Research" | "Civil services" | "Science";
  level: string;
  examDate: string;      // ISO first day; "" if year-round
  examEnd?: string;      // ISO last day, for exams over several days
  when: string;          // what a reader sees
  applyStart: string; applyEnd: string; // ISO, "" when not known
  applyNote?: string;
  firm: boolean;
  eligibility: string; mode: string; link: string; hub?: string;
}
export const EXAM_ALERTS: ExamAlert[] = [
  { slug: "csir-net-dec-2026", name: "Joint CSIR UGC NET (December 2026)", org: "NTA", category: "Research", level: "JRF and lectureship", examDate: "2026-12-19", examEnd: "2026-12-27", when: "19, 22 and 27 December 2026", applyStart: "", applyEnd: "2026-12-01", firm: true, eligibility: "M.Sc. or equivalent in a science subject", mode: "Computer-based", link: "https://csirnet.nta.ac.in/" },
  { slug: "jee-main-2027-s1", name: "JEE Main 2027, Session 1", org: "NTA", category: "Engineering", level: "NITs, IIITs and other colleges", examDate: "2027-01-20", examEnd: "2027-01-28", when: "20–24 and 28 January 2027", applyStart: "2026-10-24", applyEnd: "2026-11-26", firm: true, eligibility: "Class 12 passed or appearing, with Physics, Chemistry and Maths", mode: "Computer-based", link: "https://jeemain.nta.nic.in/", hub: "iit-jee" },
  { slug: "gate-2027", name: "GATE 2027", org: "IIT Madras", category: "Engineering", level: "M.Tech, research and PSU jobs", examDate: "2027-02-06", examEnd: "2027-02-21", when: "6, 7, 13, 14, 20 and 21 February 2027", applyStart: "", applyEnd: "2026-10-31", firm: true, eligibility: "Third year or later of an engineering or science degree, or a graduate", mode: "Computer-based, 3 hours", link: "https://gate2027.iitm.ac.in/", hub: "gate" },
  { slug: "cmat-2027", name: "CMAT 2027", org: "NTA", category: "Management", level: "MBA and PGDM admission", examDate: "2027-02-07", when: "7 February 2027", applyStart: "", applyEnd: "", firm: true, eligibility: "Bachelor's degree, or final year", mode: "Computer-based", link: "https://nta.ac.in/" },
  { slug: "iit-jam-2027", name: "IIT JAM 2027", org: "IIT Kharagpur", category: "Science", level: "M.Sc. at IITs and other institutes", examDate: "2027-02-14", when: "14 February 2027", applyStart: "2026-09-12", applyEnd: "2026-10-12", firm: true, eligibility: "Bachelor's degree with the relevant science subjects", mode: "Computer-based, two sessions", link: "https://jam.iitkgp.ac.in/" },
  { slug: "jee-main-2027-s2", name: "JEE Main 2027, Session 2", org: "NTA", category: "Engineering", level: "NITs, IIITs and other colleges", examDate: "2027-04-02", examEnd: "2027-04-07", when: "2–7 April 2027", applyStart: "", applyEnd: "", firm: true, eligibility: "Class 12 passed or appearing, with Physics, Chemistry and Maths", mode: "Computer-based", link: "https://jeemain.nta.nic.in/", hub: "iit-jee" },
  { slug: "upsc-cse-2027", name: "UPSC Civil Services 2027 (Prelims)", org: "UPSC", category: "Civil services", level: "IAS, IPS, IFS and other services", examDate: "2027-05-23", when: "23 May 2027; Mains from 20 August", applyStart: "2027-01-13", applyEnd: "2027-02-02", firm: true, eligibility: "Bachelor's degree; age 21 to 32, with relaxations", mode: "Prelims, Mains, then interview", link: "https://upsc.gov.in/", hub: "upsc" },
  { slug: "jee-advanced-2027", name: "JEE Advanced 2027", org: "IIT Delhi", category: "Engineering", level: "IIT admission", examDate: "2027-05-23", when: "23 May 2027", applyStart: "", applyEnd: "", firm: true, eligibility: "Qualifying rank in JEE Main 2027", mode: "Computer-based, two papers", link: "https://jeeadv.ac.in/", hub: "iit-jee" },
  { slug: "neet-ug-2027", name: "NEET (UG) 2027", org: "NTA", category: "Medical", level: "MBBS, BDS and related courses", examDate: "2027-05-02", when: "Expected early May 2027", applyStart: "", applyEnd: "", firm: false, eligibility: "Class 12 with Physics, Chemistry and Biology", mode: "See the official notice", link: "https://neet.nta.nic.in/", hub: "neet" },
  { slug: "isi-2027", name: "ISI Admission Test 2027", org: "Indian Statistical Institute", category: "Science", level: "B.Stat, B.Math, M.Stat and others", examDate: "2027-05-09", when: "Expected May 2027", applyStart: "", applyEnd: "", firm: false, eligibility: "Depends on the course; Class 12 with Maths for B.Stat and B.Math", mode: "Objective and descriptive papers", link: "https://www.isical.ac.in/admissions", hub: "isi-cmi" },
  { slug: "bitsat-2027", name: "BITSAT 2027", org: "BITS Pilani", category: "Engineering", level: "BITS admission", examDate: "2027-05-20", when: "Expected from May 2027", applyStart: "", applyEnd: "", firm: false, eligibility: "Class 12 with Physics, Chemistry and Maths", mode: "Computer-based", link: "https://www.bitsadmission.com/", hub: "iit-jee" },
  { slug: "jest-2027", name: "JEST 2027", org: "Participating institutes", category: "Research", level: "Ph.D. in Physics and related fields", examDate: "2027-03-07", when: "Expected early 2027", applyStart: "", applyEnd: "", firm: false, eligibility: "Depends on the institute", mode: "Computer-based", link: "https://www.jest.org.in/" },
  { slug: "cat-2027", name: "CAT 2027", org: "IIMs", category: "Management", level: "MBA admission", examDate: "2027-11-28", when: "Expected late November 2027", applyStart: "", applyEnd: "", firm: false, eligibility: "Bachelor's degree, or final year", mode: "Computer-based, three sections", link: "https://iimcat.ac.in/", hub: "cat" },
  { slug: "gre", name: "GRE General Test", org: "ETS", category: "Management", level: "Graduate schools worldwide", examDate: "", when: "Year-round, you pick the date", applyStart: "", applyEnd: "", firm: true, eligibility: "No fixed requirement", mode: "Computer-based", link: "https://www.ets.org/gre" },
];
