// Curated study resources — standard textbooks (titles + authors are facts,
// not reproduced content) and reputable FREE video-lecture sources. Links point
// to stable official homepages/channels to avoid rot. Edit freely.

export interface Book { title: string; author: string; note?: string }
export interface Lecture { title: string; source: string; url: string }
export interface ExamResources { slug: string; books: Book[]; lectures: Lecture[] }

export const RESOURCES: ExamResources[] = [
  {
    slug: "iit-jee",
    books: [
      { title: "Concepts of Physics (Vol. 1 & 2)", author: "H. C. Verma", note: "The gold standard for JEE physics intuition." },
      { title: "Understanding Physics series", author: "D. C. Pandey", note: "Topic-wise practice with graded problems." },
      { title: "Problems in General Physics", author: "I. E. Irodov", note: "Advanced — for JEE Advanced depth." },
      { title: "NCERT Chemistry (Class XI–XII)", author: "NCERT", note: "Non-negotiable base, especially inorganic." },
      { title: "Concise Inorganic Chemistry", author: "J. D. Lee", note: "Reference for inorganic." },
      { title: "Mathematics series", author: "Cengage (G. Tewani)", note: "Theory + problems, well-paced." },
      { title: "Trigonometry & Coordinate Geometry", author: "S. L. Loney", note: "Classics for the fundamentals." },
    ],
    lectures: [
      { title: "Physics, Chemistry & Maths (free MOOCs)", source: "NPTEL / SWAYAM", url: "https://nptel.ac.in" },
      { title: "Math & science foundations", source: "Khan Academy", url: "https://www.khanacademy.org" },
      { title: "Visual math intuition", source: "3Blue1Brown", url: "https://www.youtube.com/@3blue1brown" },
    ],
  },
  {
    slug: "neet",
    books: [
      { title: "Biology, Physics & Chemistry (Class XI–XII)", author: "NCERT", note: "The single most important source for NEET." },
      { title: "Elementary Biology (Vol. 1 & 2)", author: "Trueman", note: "Popular NCERT companion for biology." },
      { title: "Concepts of Physics", author: "H. C. Verma", note: "Physics clarity for medical aspirants." },
      { title: "Objective Chemistry", author: "MTG / NCERT at Fingertips", note: "MCQ practice aligned to NCERT." },
    ],
    lectures: [
      { title: "Biology, Physics, Chemistry MOOCs", source: "NPTEL / SWAYAM", url: "https://nptel.ac.in" },
      { title: "Biology & chemistry foundations", source: "Khan Academy", url: "https://www.khanacademy.org" },
      { title: "Official NCERT e-content", source: "NCERT", url: "https://ncert.nic.in" },
    ],
  },
  {
    slug: "gate",
    books: [
      { title: "Introduction to Algorithms (CLRS)", author: "Cormen, Leiserson, Rivest, Stein", note: "The definitive algorithms reference." },
      { title: "Operating System Concepts", author: "Silberschatz, Galvin, Gagne", note: "The 'dinosaur book' — OS standard." },
      { title: "Computer Networking: A Top-Down Approach", author: "Kurose & Ross", note: "Clear, intuition-first networks." },
      { title: "Database System Concepts", author: "Silberschatz, Korth, Sudarshan", note: "Core DBMS theory." },
      { title: "Introduction to Automata Theory", author: "Hopcroft, Motwani, Ullman", note: "Theory of computation." },
      { title: "Discrete Mathematics and Its Applications", author: "Kenneth Rosen", note: "Engineering maths foundation." },
    ],
    lectures: [
      { title: "GATE CS/EE/ME courses (free)", source: "NPTEL / SWAYAM", url: "https://nptel.ac.in" },
      { title: "CS subject explainers", source: "Gate Smashers", url: "https://www.youtube.com/@GateSmashers" },
      { title: "Core electronics & CS", source: "Neso Academy", url: "https://www.youtube.com/@nesoacademy" },
    ],
  },
  {
    slug: "isi-cmi",
    books: [
      { title: "Challenge and Thrill of Pre-College Mathematics", author: "V. Krishnamurthy et al.", note: "Olympiad-style depth for ISI/CMI." },
      { title: "Higher Algebra", author: "Hall & Knight", note: "Classic algebra problem set." },
      { title: "Problem-Solving Strategies", author: "Arthur Engel", note: "Build genuine problem-solving skill." },
      { title: "Test of Mathematics at the 10+2 Level", author: "ISI", note: "Closest to the actual ISI exam style." },
    ],
    lectures: [
      { title: "University-level mathematics", source: "MIT OpenCourseWare", url: "https://ocw.mit.edu" },
      { title: "Mathematics MOOCs", source: "NPTEL / SWAYAM", url: "https://nptel.ac.in" },
      { title: "Deep math intuition", source: "3Blue1Brown", url: "https://www.youtube.com/@3blue1brown" },
    ],
  },
  {
    slug: "cmi",
    books: [
      { title: "Challenge and Thrill of Pre-College Mathematics", author: "V. Krishnamurthy et al.", note: "The best start for the B.S. paper." },
      { title: "Problem-Solving Strategies", author: "Arthur Engel", note: "Teaches how to find a proof, not only how to read one." },
      { title: "Contemporary Abstract Algebra", author: "Joseph Gallian", note: "For the M.Sc. Mathematics paper. Full of examples." },
      { title: "Principles of Mathematical Analysis", author: "Walter Rudin", note: "Short and demanding. Do the exercises in the first seven chapters." },
      { title: "Algorithms", author: "Dasgupta, Papadimitriou, Vazirani", note: "Close in style to the Computer Science paper." },
      { title: "Introduction to the Theory of Computation", author: "Michael Sipser", note: "Automata and computability, very clearly written." },
    ],
    lectures: [
      { title: "Mathematics and computer science courses", source: "NPTEL", url: "https://nptel.ac.in" },
      { title: "Linear algebra, analysis and algorithms", source: "MIT OpenCourseWare", url: "https://ocw.mit.edu" },
      { title: "Past papers with solutions", source: "CMI", url: "https://www.cmi.ac.in/admissions/syllabus.php" },
    ],
  },
  {
    slug: "tifr",
    books: [
      { title: "Topics in Algebra", author: "I. N. Herstein", note: "The problems have the TIFR flavour." },
      { title: "Counterexamples in Analysis", author: "Gelbaum and Olmsted", note: "Made for true-or-false questions." },
      { title: "Topology", author: "James Munkres", note: "The first four chapters are enough." },
      { title: "Introduction to Quantum Mechanics", author: "David J. Griffiths", note: "For the physics paper, with his Electrodynamics." },
      { title: "Classical Mechanics", author: "Goldstein, Poole, Safko", note: "Lagrangians, central forces, small oscillations." },
      { title: "Introduction to Algorithms", author: "Cormen, Leiserson, Rivest, Stein", note: "For the computer science paper." },
    ],
    lectures: [
      { title: "Advanced mathematics, physics and computer science", source: "NPTEL", url: "https://nptel.ac.in" },
      { title: "Lectures from a TIFR centre", source: "ICTS", url: "https://www.youtube.com/@ICTStalks" },
      { title: "Every past paper since 2010", source: "TIFR", url: "https://www.tifr.res.in/academics/past_question_papers.php" },
    ],
  },
  {
    slug: "imsc",
    books: [
      { title: "Algebra", author: "Michael Artin", note: "Groups, linear algebra and rings, joined up well." },
      { title: "Abstract Algebra", author: "Dummit and Foote", note: "The reference, with problems at every level." },
      { title: "Principles of Mathematical Analysis", author: "Walter Rudin", note: "The standard for real analysis." },
      { title: "Functions of One Complex Variable", author: "John B. Conway", note: "Complex analysis with full proofs." },
      { title: "Introduction to Topology and Modern Analysis", author: "G. F. Simmons", note: "Friendly route to topology and functional analysis." },
      { title: "Linear Algebra", author: "Hoffman and Kunze", note: "For canonical forms and inner product spaces." },
    ],
    lectures: [
      { title: "Algebra, analysis and topology courses", source: "NPTEL", url: "https://nptel.ac.in" },
      { title: "Research talks and courses", source: "IMSc (matsciencechannel)", url: "https://www.youtube.com/user/matsciencechannel/" },
      { title: "Papers and answer keys since 2005", source: "NBHM", url: "https://www.imsc.res.in/~nbhm/qp/" },
    ],
  },
  {
    slug: "jest",
    books: [
      { title: "Mathematical Methods in the Physical Sciences", author: "Mary L. Boas", note: "Covers the methods section by itself." },
      { title: "Introduction to Electrodynamics", author: "David J. Griffiths", note: "Read it slowly and do the examples." },
      { title: "Principles of Quantum Mechanics", author: "R. Shankar", note: "Go here after Griffiths." },
      { title: "Statistical Mechanics", author: "R. K. Pathria and Paul D. Beale", note: "The first eight chapters." },
      { title: "Introduction to the Theory of Computation", author: "Michael Sipser", note: "For the Theoretical Computer Science paper." },
    ],
    lectures: [
      { title: "Physics courses at master's level", source: "NPTEL", url: "https://nptel.ac.in" },
      { title: "The Theoretical Minimum, by Leonard Susskind", source: "Stanford", url: "https://theoreticalminimum.com/" },
      { title: "Sample papers and syllabus", source: "JEST", url: "https://www.jest.org.in/" },
    ],
  },
  {
    slug: "iit-jam",
    books: [
      { title: "Introduction to Real Analysis", author: "Bartle and Sherbert", note: "Gentle and complete for the Mathematics paper." },
      { title: "Ordinary Differential Equations", author: "M. D. Raisinghania", note: "Plenty of practice in standard types." },
      { title: "Introduction to Mathematical Statistics", author: "Hogg, McKean, Craig", note: "The core text for the Statistics paper." },
      { title: "A First Course in Probability", author: "Sheldon Ross", note: "Hundreds of good problems." },
      { title: "Concepts of Physics (Vol. 1 and 2)", author: "H. C. Verma", note: "Rebuild the basics before the B.Sc. topics." },
    ],
    lectures: [
      { title: "B.Sc. and M.Sc. level courses", source: "NPTEL", url: "https://nptel.ac.in" },
      { title: "Calculus and differential equations", source: "MIT OpenCourseWare", url: "https://ocw.mit.edu" },
      { title: "Syllabus and notices", source: "IIT JAM 2027", url: "https://jam.iitkgp.ac.in/" },
    ],
  },
  {
    slug: "iiser-nest",
    books: [
      { title: "Science and Mathematics textbooks (Class XI–XII)", author: "NCERT", note: "The syllabus follows these. Finish them first." },
      { title: "Concepts of Physics (Vol. 1 and 2)", author: "H. C. Verma", note: "For problems beyond NCERT." },
      { title: "Campbell Biology", author: "Urry, Cain, Wasserman, Minorsky, Orr", note: "For the reasoning behind the facts." },
      { title: "Organic Chemistry", author: "Clayden, Greeves, Warren", note: "Dip in to understand mechanisms." },
    ],
    lectures: [
      { title: "School science and maths from the start", source: "Khan Academy", url: "https://www.khanacademy.org" },
      { title: "Free NCERT textbooks", source: "NCERT", url: "https://ncert.nic.in" },
      { title: "Syllabus and question archive", source: "NEST", url: "https://www.nestexam.in/" },
    ],
  },
  {
    slug: "cat",
    books: [
      { title: "How to Prepare for Quantitative Aptitude", author: "Arun Sharma", note: "Standard for QA, level-graded (LOD 1–3)." },
      { title: "How to Prepare for Data Interpretation & Logical Reasoning", author: "Arun Sharma", note: "DILR practice." },
      { title: "Word Power Made Easy", author: "Norman Lewis", note: "Vocabulary base for VARC." },
      { title: "Quantum CAT", author: "Sarvesh K. Verma", note: "Concept + shortcut heavy QA." },
    ],
    lectures: [
      { title: "CAT quant & DILR (free)", source: "2IIM", url: "https://online.2iim.com/" },
      { title: "Math fundamentals refresh", source: "Khan Academy", url: "https://www.khanacademy.org" },
      { title: "Official CAT sample material", source: "IIM CAT", url: "https://iimcat.ac.in" },
    ],
  },
  {
    slug: "upsc",
    books: [
      { title: "NCERT textbooks (Class VI–XII)", author: "NCERT", note: "Foundation for every GS subject." },
      { title: "Indian Polity", author: "M. Laxmikanth", note: "The polity standard." },
      { title: "A Brief History of Modern India", author: "Spectrum", note: "Concise modern history." },
      { title: "Indian Economy", author: "Ramesh Singh", note: "Comprehensive economy reference." },
      { title: "Certificate Physical and Human Geography", author: "G. C. Leong", note: "Geography fundamentals." },
    ],
    lectures: [
      { title: "Foundation & optional courses", source: "NPTEL / SWAYAM", url: "https://swayam.gov.in" },
      { title: "Official current-affairs magazines", source: "Yojana / PIB", url: "https://www.pib.gov.in" },
      { title: "NCERT e-content", source: "NCERT", url: "https://ncert.nic.in" },
    ],
  },
];

export const PLATFORMS: Lecture[] = [
  { title: "1000+ free university courses (India)", source: "NPTEL", url: "https://nptel.ac.in" },
  { title: "Free MIT course materials", source: "MIT OpenCourseWare", url: "https://ocw.mit.edu" },
  { title: "Free lessons, math to science", source: "Khan Academy", url: "https://www.khanacademy.org" },
  { title: "Government MOOC platform", source: "SWAYAM", url: "https://swayam.gov.in" },
  { title: "Beautiful visual mathematics", source: "3Blue1Brown", url: "https://www.youtube.com/@3blue1brown" },
  { title: "Official school textbooks (free PDF)", source: "NCERT", url: "https://ncert.nic.in" },
];

export const resourcesFor = (slug: string) => RESOURCES.find((r) => r.slug === slug);
