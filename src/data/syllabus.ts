// What each exam asks for, as subjects → units → topics, following the official syllabus (linked as `official`).
// A topic is a plain string, or [name, link]. A link starting "lesson:" opens a lesson from src/data/lessons;
// other links go to articles, topic pages or interview lessons already on the site. `free` is a free course
// (NPTEL, MIT OpenCourseWare, NCERT and so on) that covers the whole unit.
export type Topic = string | [string, string];
export interface Unit { name: string; topics: Topic[]; free?: [string, string] }
export interface Subject { name: string; units: Unit[] }
export interface Syllabus { exam: string; name: string; icon: string; for: string; official: string; pattern: string; subjects: Subject[] }

const NPTEL = (t: string, id: string): [string, string] => [`NPTEL: ${t}`, `https://nptel.ac.in/courses/${id}`];
const OCW = (t: string, path: string): [string, string] => [`MIT OpenCourseWare: ${t}`, `https://ocw.mit.edu/courses/${path}/`];

// Shared blocks, used by several exams.
const DISCRETE: Unit = { name: "Discrete mathematics", free: OCW("Mathematics for Computer Science", "6-042j-mathematics-for-computer-science-spring-2015"), topics: ["Propositional and first-order logic", "Sets, relations, functions, partial orders and lattices", "Monoids and groups", ["Counting, recurrence relations, generating functions", "/blog/isi-pigeonhole-principle"], "Graphs: connectivity, matching, colouring"] };
const LINALG: Unit = { name: "Linear algebra", free: OCW("Linear Algebra (Gilbert Strang)", "18-06-linear-algebra-spring-2010"), topics: ["Matrices, determinants, systems of linear equations", ["Eigenvalues and eigenvectors", "lesson:eigenvalues-eigenvectors"], "LU decomposition", "Vector spaces, subspaces, basis, dimension, rank", "Inner products, orthogonality, projections"] };
const CALCULUS: Unit = { name: "Calculus", free: OCW("Single Variable Calculus", "18-01sc-single-variable-calculus-fall-2010"), topics: ["Limits, continuity, differentiability", "Maxima and minima", "Mean value theorem", "Integration, definite integrals", "Taylor series"] };
const PROB: Unit = { name: "Probability and statistics", free: OCW("Introduction to Probability", "res-6-012-introduction-to-probability-spring-2018"), topics: ["Random variables, distributions: uniform, normal, exponential, Poisson, binomial", ["Mean, median, mode, standard deviation, expectation", "/blog/isi-expected-value"], "Conditional probability and Bayes' theorem", ["The central limit theorem", "lesson:central-limit-theorem"], "Hypothesis testing and confidence intervals"] };
const REALAN: Unit = { name: "Real analysis", free: OCW("Real Analysis", "18-100a-real-analysis-fall-2020"), topics: ["Sequences and series, convergence tests", "Limits, continuity, uniform continuity", "Differentiability, mean value theorems", "Riemann integration", "Sequences and series of functions, uniform convergence", "Metric spaces, compactness, connectedness"] };
const ALGEBRA: Unit = { name: "Algebra", free: OCW("Algebra I (Michael Artin)", "18-701-algebra-i-fall-2010"), topics: [["Groups, subgroups, Lagrange's theorem", "lesson:groups-lagrange"], "Normal subgroups, quotients, homomorphisms", "Permutation groups, cyclic groups", "Rings, ideals, fields", "Polynomials"] };

export const SYLLABI: Syllabus[] = [
  {
    exam: "gate", name: "GATE CS and DA", icon: "⚙️", for: "M.Tech admissions and PSU jobs", official: "https://gate2027.iitm.ac.in/",
    pattern: "3 hours, 65 questions, 100 marks: 15 marks of general aptitude and 85 of the subject. Multiple choice (negative marks), multiple select and numerical answers.",
    subjects: [
      { name: "Engineering mathematics", units: [DISCRETE, LINALG, CALCULUS, PROB] },
      { name: "Digital logic and computer organisation", units: [
        { name: "Digital logic", free: OCW("Computation Structures", "6-004-computation-structures-spring-2017"), topics: ["Boolean algebra, minimisation (K-maps)", "Combinational circuits: adders, multiplexers, decoders", "Sequential circuits: flip-flops, counters", "Number representation, two's complement, floating point"] },
        { name: "Computer organisation and architecture", free: NPTEL("Computer Architecture and Organization", "106105163"), topics: ["Machine instructions and addressing modes", "ALU, data path and control unit", ["Instruction pipelining and hazards", "lesson:pipelining-hazards"], ["Memory hierarchy: cache, main memory, secondary storage", "lesson:cache-memory"], "I/O interface: interrupts and DMA"] },
      ] },
      { name: "Programming, data structures and algorithms", units: [
        { name: "Programming and data structures", free: OCW("Introduction to Computer Science and Programming in Python", "6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016"), topics: ["Programming in C, recursion", "Arrays, stacks, queues, linked lists", "Trees, binary search trees, binary heaps", "Graphs", "Hashing"] },
        { name: "Algorithms", free: OCW("Introduction to Algorithms", "6-006-introduction-to-algorithms-spring-2020"), topics: ["Searching, sorting", ["Asymptotic worst-case time and space complexity", "/blog/gate-big-o-complexity"], "Greedy, divide and conquer, dynamic programming", "Graph traversals, minimum spanning trees, shortest paths"] },
      ] },
      { name: "Theory of computation and compilers", units: [
        { name: "Theory of computation", free: OCW("Theory of Computation (Michael Sipser)", "18-404j-theory-of-computation-fall-2020"), topics: [["Regular expressions and finite automata", "lesson:finite-automata"], "Context-free grammars and pushdown automata", "Regular and context-free languages, pumping lemma", ["Turing machines", "lesson:turing-machines"], ["Decidability and undecidability", "lesson:decidability"]] },
        { name: "Compiler design", free: ["Crafting Interpreters (free book)", "https://craftinginterpreters.com/"], topics: ["Lexical analysis, parsing, syntax-directed translation", "Runtime environments", "Intermediate code generation", "Local optimisation, data flow analyses"] },
      ] },
      { name: "Systems", units: [
        { name: "Operating systems", free: ["OSTEP: Operating Systems, Three Easy Pieces (free book)", "https://pages.cs.wisc.edu/~remzi/OSTEP/"], topics: ["System calls, processes, threads", "Inter-process communication, concurrency and synchronisation", "Deadlock", "CPU and I/O scheduling", ["Memory management and virtual memory", "/blog/gate-virtual-memory"], "File systems"] },
        { name: "Databases", free: ["CMU 15-445: Database Systems (free lectures)", "https://15445.courses.cs.cmu.edu/"], topics: ["ER model", "Relational model: relational algebra, tuple calculus, SQL", "Integrity constraints, normal forms", "File organisation, indexing (B and B+ trees)", "Transactions and concurrency control"] },
        { name: "Computer networks", free: ["Kurose and Ross: Computer Networking (free lectures)", "https://gaia.cs.umass.edu/kurose_ross/index.php"], topics: [["Layering: OSI and TCP/IP", "lesson:computer-networks"], "Basics of packet, circuit and virtual circuit switching", "Data link layer: framing, error detection, MAC, Ethernet bridging", ["IP addressing, subnetting, CIDR, routing (shortest path, flooding, distance vector, link state)", "lesson:ip-subnetting"], "Fragmentation, IPv4, ARP, DHCP, ICMP, NAT", ["Transport layer: flow control and congestion control, UDP, TCP, sockets", "lesson:computer-networks"], "Application layer: DNS, SMTP, HTTP, FTP, email"] },
      ] },
      { name: "General aptitude", units: [{ name: "Aptitude", topics: ["Verbal: grammar, vocabulary, reading", ["Quantitative: data interpretation, ratios, percentages", "/blog/cat-percentages-tricks"], "Analytical and spatial reasoning"] }] },
    ],
  },
  {
    exam: "tifr", name: "TIFR GS", icon: "🔬", for: "Ph.D. and Integrated Ph.D.", official: "https://www.tifr.res.in/academics/syllabus.php",
    pattern: "Maths: 3 hours, multiple choice and true/false, with negative marks. CS: 3 hours, multiple choice with negative marks. Physics: 3 hours, multiple choice and numerical.",
    subjects: [
      { name: "Mathematics", units: [REALAN, LINALG, ALGEBRA, { name: "Topology and complex analysis", free: OCW("Introduction to Topology", "18-901-introduction-to-topology-fall-2004"), topics: ["Topological spaces, continuity, compactness, connectedness", "Analytic functions, Cauchy's theorem, residues"] }, { name: "Combinatorics and number theory", topics: [["Counting, pigeonhole principle", "/blog/isi-pigeonhole-principle"], "Divisibility, congruences, primes"] }] },
      { name: "Computer science", units: [
        { name: "Theory", topics: [["Automata and formal languages", "lesson:finite-automata"], ["Turing machines and computability", "lesson:turing-machines"], ["Decidability", "lesson:decidability"], "Complexity: P, NP, NP-completeness"] },
        { name: "Algorithms and discrete maths", topics: ["Data structures and algorithms", ["Algorithm analysis", "/blog/gate-big-o-complexity"], "Graph theory", "Probability", "Combinatorics"] },
      ] },
      { name: "Physics", units: [
        { name: "Quantum mechanics", free: OCW("Quantum Physics I", "8-04-quantum-physics-i-spring-2016"), topics: [["The Schrödinger equation and the particle in a box", "lesson:particle-in-a-box"], "Harmonic oscillator, angular momentum, hydrogen atom", "Perturbation theory"] },
        { name: "Classical mechanics, EM, thermodynamics", topics: ["Lagrangian and Hamiltonian mechanics", "Maxwell's equations, waves", "Thermodynamics and statistical mechanics"] },
      ] },
    ],
  },
  {
    exam: "isi-cmi", name: "ISI", icon: "📐", for: "B.Stat, B.Math, M.Stat, M.Math", official: "https://admission.isical.ac.in/",
    pattern: "UGA/PMA: 2 hours, 30 multiple-choice questions. UGB/PMB: 2 hours, 8 to 10 descriptive questions.",
    subjects: [
      { name: "Mathematics (B.Stat, B.Math)", units: [{ name: "School mathematics, deeper", topics: ["Algebra: polynomials, inequalities, complex numbers", "Number theory", ["Combinatorics", "/blog/isi-pigeonhole-principle"], "Coordinate geometry", "Calculus"] }] },
      { name: "M.Stat and M.Math", units: [REALAN, LINALG, ALGEBRA, PROB, { name: "Statistics (M.Stat PSB)", free: OCW("Statistics for Applications", "18-650-statistics-for-applications-fall-2016"), topics: ["Estimation: unbiasedness, MLE, sufficiency", "Hypothesis testing, Neyman–Pearson lemma", "Linear regression", ["Sampling distributions and the central limit theorem", "lesson:central-limit-theorem"]] }] },
    ],
  },
  {
    exam: "cmi", name: "CMI", icon: "infinity", for: "B.Sc., M.Sc. and Ph.D.", official: "https://www.cmi.ac.in/admissions/syllabus.php",
    pattern: "Part A: short answers and multiple choice. Part B: problems with full solutions. 3 hours.",
    subjects: [
      { name: "Mathematics", units: [REALAN, LINALG, ALGEBRA, { name: "Topology", topics: ["Metric and topological spaces", "Compactness and connectedness"] }] },
      { name: "Computer science (M.Sc./Ph.D.)", units: [{ name: "Theory and algorithms", topics: [["Finite automata", "lesson:finite-automata"], ["Turing machines", "lesson:turing-machines"], ["Decidability", "lesson:decidability"], ["Algorithms and complexity", "/blog/gate-big-o-complexity"], "Discrete maths and probability"] }] },
    ],
  },
  {
    exam: "iiith", name: "IIIT Hyderabad (PGEE)", icon: "🏛️", for: "M.Tech, MS by Research and Ph.D.", official: "https://pgadmissions.iiit.ac.in/",
    pattern: "A written test (PGEE) with a general aptitude part and a subject part, then an interview for research programmes. Check the admissions page for the year's pattern.",
    subjects: [
      { name: "Aptitude and mathematics", units: [DISCRETE, PROB, { name: "Logical reasoning", topics: ["Puzzles and patterns", "Data interpretation"] }] },
      { name: "Computer science", units: [{ name: "Core CS", topics: [["Algorithms", "/blog/gate-big-o-complexity"], ["Theory of computation", "lesson:turing-machines"], ["Computer networks", "lesson:computer-networks"], ["Computer architecture", "lesson:pipelining-hazards"], ["Operating systems", "/blog/gate-virtual-memory"], "Databases"] }] },
    ],
  },
  {
    exam: "jest", name: "JEST", icon: "⚛️", for: "Ph.D. in physics and theoretical computer science", official: "https://www.jest.org.in/",
    pattern: "3 hours, multiple-choice questions with negative marks and numerical questions without.",
    subjects: [
      { name: "Physics", units: [
        { name: "Quantum mechanics", free: OCW("Quantum Physics I", "8-04-quantum-physics-i-spring-2016"), topics: [["Schrödinger equation, particle in a box", "lesson:particle-in-a-box"], "Harmonic oscillator, hydrogen atom", "Spin and angular momentum"] },
        { name: "Mathematical methods", topics: [["Linear algebra, eigenvalues", "lesson:eigenvalues-eigenvectors"], "Complex analysis", "Fourier series and transforms", "Differential equations"] },
        { name: "Classical mechanics, electromagnetism, statistical physics, electronics", topics: ["Lagrangian mechanics", "Electrostatics and Maxwell's equations", "Statistical mechanics", "Basic electronics"] },
      ] },
      { name: "Theoretical computer science", units: [{ name: "TCS", topics: [["Automata", "lesson:finite-automata"], ["Computability", "lesson:decidability"], "Algorithms and complexity", "Discrete mathematics"] }] },
    ],
  },
  {
    exam: "cat", name: "CAT", icon: "📊", for: "MBA at the IIMs and other business schools", official: "https://iimcat.ac.in/",
    pattern: "2 hours, three timed sections: Verbal Ability and Reading Comprehension, Data Interpretation and Logical Reasoning, Quantitative Ability. Multiple choice (negative marks) and type-in answers.",
    subjects: [
      { name: "Quantitative ability", units: [{ name: "Arithmetic", topics: [["Percentages, profit and loss", "/blog/cat-percentages-tricks"], ["Time, speed and distance", "lesson:time-speed-distance"], "Ratios, mixtures, averages", "Simple and compound interest", "Time and work"] }, { name: "Algebra, geometry, numbers", topics: ["Equations, inequalities, functions", "Geometry and mensuration", "Number systems", "Permutations, combinations, probability"] }] },
      { name: "Data interpretation and logical reasoning", units: [{ name: "DILR", topics: ["Tables, bar and line charts", "Arrangements and puzzles", "Games and tournaments", "Venn diagrams"] }] },
      { name: "Verbal ability and reading comprehension", units: [{ name: "VARC", topics: ["Reading comprehension", "Para summary, para jumbles, odd sentence out"] }] },
    ],
  },
  {
    exam: "upsc", name: "UPSC Civil Services", icon: "🏛️", for: "IAS, IPS, IFS and other services", official: "https://upsc.gov.in/examinations/active-exams",
    pattern: "Prelims: General Studies (100 questions) and CSAT (80 questions, qualifying at 33%). Then the Mains (written) and the interview.",
    subjects: [
      { name: "General Studies (Prelims)", units: [
        { name: "Polity and governance", free: ["NCERT: Indian Constitution at Work (Class 11)", "https://ncert.nic.in/textbook.php?keps2=0-10"], topics: [["How Parliament makes a law", "lesson:how-a-bill-becomes-law"], ["The basic structure doctrine", "/blog/upsc-basic-structure"], "Fundamental Rights and Directive Principles", "Federalism, Panchayati Raj"] },
        { name: "History, geography, economy, environment, science", topics: ["Modern Indian history and the freedom struggle", "Indian and world geography", "Indian economy: growth, inflation, budgets", "Environment and ecology", "Science and technology in the news"] },
      ] },
      { name: "CSAT", units: [{ name: "Aptitude", topics: ["Comprehension", "Logical reasoning", ["Basic numeracy", "/blog/cat-percentages-tricks"], "Data interpretation"] }] },
    ],
  },
  {
    exam: "iit-jee", name: "JEE Main and Advanced", icon: "🧮", for: "B.Tech at the IITs, NITs and others", official: "https://jeeadv.ac.in/",
    pattern: "JEE Main: 3 hours, physics, chemistry and maths. JEE Advanced: two 3-hour papers with several question types.",
    subjects: [
      { name: "Mathematics", units: [CALCULUS, { name: "Algebra and coordinate geometry", topics: ["Complex numbers, quadratics", "Matrices and determinants", "Permutations, combinations, binomial theorem", "Straight lines, circles, conics"] }] },
      { name: "Physics", units: [{ name: "Mechanics to modern physics", free: ["NCERT Physics, Classes 11 and 12", "https://ncert.nic.in/textbook.php"], topics: ["Kinematics and Newton's laws", "Work, energy, rotation", "Electrostatics, current, magnetism", "Optics", ["Modern physics: photons, atoms, nuclei", "lesson:particle-in-a-box"]] }] },
      { name: "Chemistry", units: [{ name: "Physical, organic and inorganic", free: ["NCERT Chemistry, Classes 11 and 12", "https://ncert.nic.in/textbook.php"], topics: ["Mole concept, thermodynamics, equilibrium", "Chemical bonding", "Organic reactions", "Periodic table and coordination compounds"] }] },
    ],
  },
];
export const syllabusFor = (exam: string) => SYLLABI.find((s) => s.exam === exam);
export const topicName = (t: Topic) => (typeof t === "string" ? t : t[0]);
export const topicLink = (t: Topic) => (typeof t === "string" ? "" : t[1].startsWith("lesson:") ? `/lessons/${t[1].slice(7)}` : t[1]);
