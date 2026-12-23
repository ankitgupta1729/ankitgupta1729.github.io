// Facts, papers, plan and official links for each research and science entrance exam.
// Checked on the organisers' own pages on 23 December 2026, except where a line says "recent papers".
export interface ExamGuide {
  slug: string;
  lead: string;
  facts: [label: string, value: string][];
  papers: { name: string; format: string; topics: string }[];
  plan: string[];
  links: [name: string, url: string][];
  notes: string[];
  also: string[]; // exams whose material overlaps
}
export const GUIDES: ExamGuide[] = [
  {
    slug: "tifr",
    lead: "TIFR, the Tata Institute of Fundamental Research, holds one Graduate School test each December. It leads to the Ph.D. and Integrated Ph.D. in Mumbai, Hyderabad, Bengaluru and Pune.",
    facts: [["Test", "GS-2027 was held on 13 December 2026"], ["Now", "Provisional answer keys are out"], ["Next test", "GS-2028, expected December 2027"], ["Applications", "Late September to late October in 2026"], ["Then", "Shortlist and interview"], ["Other scores", "Some subjects also use GATE, JEST or CSIR NET scores"]],
    papers: [
      { name: "Mathematics", format: "3 hours. Multiple choice: +2, −1. True or false: +2, −2", topics: "Groups, rings and fields, linear algebra, real analysis, metric spaces and topology, counting, basic probability" },
      { name: "Mathematics, Ph.D. at CAM (Bengaluru)", format: "2 hours. 10 questions at +2, −2 and 10 at +4, −4", topics: "Real and complex analysis, differential equations, functional analysis, measure theory, probability" },
      { name: "Physics", format: "3 hours. 25 questions at +3, −1 and 15 at +5 with no negative marks", topics: "Classical mechanics, electromagnetism, quantum mechanics, thermal and statistical physics, modern physics, electronics and experiments, mathematical methods" },
      { name: "Computer Science, and Learning, Information and Data Sciences", format: "3 hours. 15 questions a part, +4, −1. A common part, then either subject or both", topics: "Discrete maths, automata, algorithms, programming, operating systems, digital circuits, databases. LIDS: probability, linear algebra, optimisation, signals" },
      { name: "Chemistry", format: "3 hours. 40 questions at +3, −1", topics: "Physical, organic and inorganic chemistry, spectroscopy, quantum chemistry, mathematical methods" },
      { name: "Biology", format: "3 hours. 60 questions, with negative marks", topics: "No fixed syllabus. Basic biology, chemistry, physics and maths, with a lot of reasoning from data" },
    ],
    plan: ["Work through the past papers from 2010 onwards. They are the best guide to the level.", "In maths, collect counter-examples. Most true-or-false questions are settled by one good example.", "In true or false, a wrong answer costs as much as a right one earns. Skip the ones you would only guess.", "In physics, check units and limiting cases first. They often leave one option standing.", "Keep one written solution a day. The interview is about how you think at the board."],
    links: [["Admissions", "https://www.tifr.res.in/academics/gs_admissions.php"], ["Syllabus", "https://www.tifr.res.in/academics/syllabus.php"], ["Past papers", "https://www.tifr.res.in/academics/past_question_papers.php"], ["Provisional answer keys", "https://www.tifr.res.in/academics/gs_provisional_keys.php"]],
    notes: ["research-maths", "research-physics", "research-tcs"], also: ["imsc", "jest", "cmi"],
  },
  {
    slug: "cmi",
    lead: "Chennai Mathematical Institute admits students to its B.S., M.Sc. and Ph.D. through its own written exam. It rewards clear proofs more than speed.",
    facts: [["Test", "Saturday, 15 May 2027, 2 pm"], ["Applications", "Open around 1 March 2027. Details by February"], ["B.S. (Hons.)", "4 years: Mathematics, Maths and Computer Science, or Maths and Physics"], ["M.Sc.", "2 years: Mathematics, Computer Science or Data Science"], ["Ph.D.", "Mathematics, Computer Science or Physics"], ["Other routes", "Olympiad results for the B.S. NBHM, GATE, JEST or CSIR NET for some Ph.D. interviews"]],
    papers: [
      { name: "B.S. (Hons.)", format: "Short objective questions, then longer problems with full solutions", topics: "Mathematics, mostly up to Class 12: algebra, number theory, combinatorics, geometry, calculus" },
      { name: "M.Sc./Ph.D. Mathematics", format: "Multiple choice, then problems with full solutions", topics: "Algebra, real analysis, complex analysis, calculus" },
      { name: "M.Sc./Ph.D. Computer Science", format: "Part A: 10 questions of 3 marks. Part B: 3 of 10 marks. Part C: any 4 of 8, 10 marks each", topics: "Discrete maths, logic, graphs, automata, data structures and algorithms, probability, calculus, linear algebra" },
      { name: "M.Sc. Data Science", format: "An aptitude test in maths, statistics and computing", topics: "School mathematics, discrete maths, probability, programming" },
    ],
    plan: ["Solve the official past papers, then compare with CMI's own printed solutions. That shows how much detail they want.", "Write full proofs from the first week. Half-finished ideas earn little in the long questions.", "For the B.S., go beyond textbook exercises. Try olympiad problems in number theory and counting.", "For Computer Science, give equal time to discrete maths and to algorithms, and write pseudocode by hand.", "The B.S. and ISI's B.Stat. and B.Math. need the same preparation, so apply for both."],
    links: [["Admissions", "https://www.cmi.ac.in/admissions/"], ["Syllabus, past papers and solutions", "https://www.cmi.ac.in/admissions/syllabus.php"]],
    notes: ["research-maths", "research-tcs"], also: ["isi-cmi", "tifr", "jest"],
  },
  {
    slug: "imsc",
    lead: "The Institute of Mathematical Sciences in Chennai runs Ph.D. and Integrated Ph.D. programmes in mathematics, physics, theoretical computer science and computational biology. It has no test of its own: national tests lead to its interview.",
    facts: [["Mathematics", "NBHM test on 30 January 2027, or a top 30 rank in CSIR NET Mathematics"], ["NBHM applications", "12 December 2026 to 1 January 2027"], ["Also apply", "On IMSc's own mathematics admission portal"], ["Physics and Theoretical Computer Science", "JEST on 28 February 2027"], ["Interviews (mathematics)", "March 2027"], ["NBHM score also used by", "HRI, NISER, KSoM and several IISERs"]],
    papers: [
      { name: "NBHM written test", format: "3 hours, 10:30 am to 1:30 pm. The pattern may change each year. Advanced sections count more for the doctoral score", topics: "No fixed syllabus. Past papers centre on algebra, analysis, topology, complex analysis, linear algebra and differential equations" },
      { name: "JEST", format: "3 hours. See the JEST page", topics: "Physics or Theoretical Computer Science" },
    ],
    plan: ["There are two forms for mathematics: the NBHM portal for the test, and IMSc's own portal for admission. Missing either one means no interview.", "Solve NBHM papers from 2005 onwards. They are free, with answer keys.", "Look at sections D1 and D2 of the recent papers to see what counts as an advanced topic.", "In algebra and analysis, know the standard examples by heart: S₃, D₄, Q₈, xⁿ on [0, 1], the Cantor set.", "For the interview, pick two topics you love and be ready to go deep."],
    links: [["Mathematics admission", "https://www.imsc.res.in/phd_programme_mathematics"], ["All subjects", "https://www.imsc.res.in/admissions"], ["NBHM test and dates", "https://www.imsc.res.in/~nbhm/"], ["NBHM past papers", "https://www.imsc.res.in/~nbhm/qp/"]],
    notes: ["research-maths", "research-physics", "research-tcs"], also: ["tifr", "jest", "cmi"],
  },
  {
    slug: "jest",
    lead: "The Joint Entrance Screening Test is one exam for Ph.D., Integrated Ph.D. and M.Sc. places in physics and theoretical computer science at many research institutes.",
    facts: [["Test", "Sunday, 28 February 2027, 2 to 5 pm"], ["Applications", "Not open yet on 23 December 2026"], ["Organiser", "IISER Berhampur"], ["Subjects", "Physics or Theoretical Computer Science, one a year"], ["Score valid", "Until the JEST 2029 results"], ["Fee", "₹1,200, or ₹600 for SC, ST and PwD candidates"]],
    papers: [
      { name: "Physics", format: "3 hours, 100 marks. Part A: 10 questions at +1, −⅓. Part B: 20 at +3, −1. Part C: 10 numerical answers at +3, no negative marks", topics: "Mathematical methods, classical mechanics, electromagnetism and optics, quantum mechanics, thermodynamics and statistical physics, electronics" },
      { name: "Theoretical Computer Science", format: "3 hours. Part A: 25 questions at +3, −1. Part B: written answers, three of 8 marks and two of 13", topics: "Discrete maths, graph theory, probability, algorithms, automata and computability, logic" },
    ],
    plan: ["Finish mechanics, quantum mechanics, electromagnetism and statistical physics first. They carry most of the physics paper.", "Always attempt the numerical part: wrong answers cost nothing there.", "Practise estimates and dimensional checks. They save minutes on every page.", "For computer science, practise writing short complete proofs, because Part B closes after 105 minutes.", "Check each institute's own form and deadline. A JEST score alone doesn't apply for you."],
    links: [["Official site", "https://www.jest.org.in/"], ["Pattern and FAQ", "https://www.jest.org.in/faq"], ["Eligibility", "https://www.jest.org.in/eligibility"]],
    notes: ["research-physics", "research-tcs"], also: ["tifr", "imsc", "iit-jam"],
  },
  {
    slug: "iit-jam",
    lead: "The Joint Admission Test for Masters opens the door to M.Sc. and related programmes at the IITs and other institutes.",
    facts: [["Test", "Sunday, 14 February 2027, two sessions"], ["Applications", "Closed in October 2026"], ["Organiser", "IIT Kharagpur"], ["Papers", "Seven, including Mathematics, Physics and Mathematical Statistics"], ["Length", "3 hours, 60 questions, 100 marks"], ["Good preparation for", "CMI's M.Sc., ISI's master's programmes, TIFR and NBHM"]],
    papers: [
      { name: "All papers", format: "Multiple choice with negative marks, questions with several right options, and numerical answers. The last two have had no negative marks in recent papers", topics: "Each paper follows a published syllabus at B.Sc. level" },
      { name: "Mathematics", format: "As above", topics: "Sequences and series, calculus of one and several variables, linear algebra, groups, differential equations, real analysis" },
      { name: "Mathematical Statistics", format: "As above", topics: "Calculus and matrices, probability, distributions, limit theorems, estimation, testing" },
      { name: "Physics", format: "As above", topics: "Mathematical methods, mechanics, waves and optics, electricity and magnetism, kinetic theory, modern physics, solids and electronics" },
    ],
    plan: ["Follow the published syllabus line by line. It is precise, unlike most research entrance exams.", "Make a formula sheet for differential equations and vector calculus. Those marks are quick.", "Do numerical-answer questions without looking at options, because the exam gives none.", "In the last month, take one full paper every three days and spend as long on the mistakes."],
    links: [["Official site", "https://jam.iitkgp.ac.in/"]],
    notes: ["research-maths", "research-physics"], also: ["cmi", "isi-cmi", "jest"],
  },
  {
    slug: "iiser-nest",
    lead: "Two exams after Class 12 for students who want a life in science. The IAT leads to the seven IISERs. NEST leads to NISER Bhubaneswar and UM-DAE CEBS Mumbai.",
    facts: [["IAT", "Sunday, 6 June 2027"], ["IAT applications", "Not open yet on 23 December 2026"], ["NEST", "Date not announced. Registration opens in January 2027"], ["NEST eligibility", "Class 12 in 2025, 2026 or 2027, with at least 60% (55% for SC, ST and Divyangjan)"], ["Degrees", "BS-MS and other courses at the IISERs, Integrated M.Sc. at NISER and CEBS"], ["Scholarship (NEST)", "₹60,000 a year, plus ₹20,000 for summer internships"]],
    papers: [
      { name: "IISER Aptitude Test (IAT)", format: "Computer-based. Recent papers: 60 multiple-choice questions in 3 hours", topics: "Biology, chemistry, mathematics and physics at Class 11 and 12 level" },
      { name: "NEST", format: "Computer-based, one section for each science", topics: "Biology, chemistry, mathematics and physics, mostly from the CBSE syllabus and NCERT books" },
    ],
    plan: ["Know your NCERT books well before opening anything harder.", "Don't drop your fourth subject. A few easy marks there can change your rank.", "If you are preparing for JEE or NEET, you already cover most of this. Add the subject you left out.", "Expect questions that give new information and ask you to reason with it."],
    links: [["IISER admissions", "https://www.iiseradmission.in/"], ["NEST", "https://www.nestexam.in/"]],
    notes: [], also: ["iit-jee", "neet", "cmi"],
  },
  {
    slug: "isi-cmi",
    lead: "The Indian Statistical Institute holds one admission test for its bachelor's, master's and research programmes in statistics, mathematics, computer science and related fields.",
    facts: [["Test", "Sunday, 9 May 2027, announced on 22 December 2026"], ["Applications", "Not open yet on 23 December 2026"], ["Bachelor's", "Statistics (B.Stat.), Mathematics (B.Math.), Statistical Data Science"], ["Master's", "M.Stat., M.Math., Quantitative Economics, M.Tech. and others"], ["Research", "Junior Research Fellowships in statistics, maths, economics and computer science"], ["Helpline", "033-2575-2504"]],
    papers: [
      { name: "B.Stat. and B.Math.", format: "Recent papers: a multiple-choice paper and a written paper on the same day", topics: "Class 12 mathematics with olympiad flavour: number theory, algebra, combinatorics, calculus, geometry" },
      { name: "M.Stat. and M.Math.", format: "Recent papers: one objective and one written paper", topics: "M.Stat.: calculus, linear algebra, probability and statistics. M.Math.: algebra, analysis and topology" },
    ],
    plan: ["Write full solutions. The written paper decides most places.", "For probability, master the first-step method and linearity of expectation.", "Use past papers from ISI's own admission site.", "Apply to CMI as well. In 2027 its test is on 15 May, six days later."],
    links: [["ISI admission", "https://admission.isical.ac.in/"], ["Programmes", "https://www.isical.ac.in/"]],
    notes: ["research-maths"], also: ["cmi", "iit-jam", "tifr"],
  },
];
export const guideFor = (slug: string) => GUIDES.find((g) => g.slug === slug);
