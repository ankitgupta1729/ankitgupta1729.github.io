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
const DISCRETE: Unit = { name: "Discrete mathematics", free: OCW("Mathematics for Computer Science", "6-042j-mathematics-for-computer-science-spring-2015"), topics: [["Propositional and first-order logic", "lesson:propositional-and-first-order-logic"], ["Sets, relations, functions, partial orders and lattices", "lesson:sets-relations-lattices"], ["Monoids and groups", "lesson:groups-lagrange"], ["Counting, recurrence relations, generating functions", "/blog/isi-pigeonhole-principle"], ["Graphs: connectivity, matching, colouring", "lesson:graph-theory"]] };
const LINALG: Unit = { name: "Linear algebra", free: OCW("Linear Algebra (Gilbert Strang)", "18-06-linear-algebra-spring-2010"), topics: [["Matrices, determinants, systems of linear equations", "lesson:systems-of-equations-and-determinants"], ["Eigenvalues and eigenvectors", "lesson:eigenvalues-eigenvectors"], ["LU decomposition", "lesson:lu-decomposition"], ["Vector spaces, subspaces, basis, dimension, rank", "lesson:vector-spaces-basis-rank"], ["Inner products, orthogonality, projections", "lesson:inner-products-and-projections"]] };
const CALCULUS: Unit = { name: "Calculus", free: OCW("Single Variable Calculus", "18-01sc-single-variable-calculus-fall-2010"), topics: [["Limits, continuity, differentiability", "lesson:limits-continuity-differentiability"], ["Maxima and minima", "lesson:maxima-and-minima"], ["Mean value theorem", "lesson:mean-value-theorem-and-taylor"], ["Integration, definite integrals", "lesson:integration-techniques"], ["Taylor series", "lesson:mean-value-theorem-and-taylor"]] };
const PROB: Unit = { name: "Probability and statistics", free: OCW("Introduction to Probability", "res-6-012-introduction-to-probability-spring-2018"), topics: [["Random variables, distributions: uniform, normal, exponential, Poisson, binomial", "lesson:random-variables-and-distributions"], ["Mean, median, mode, standard deviation, expectation", "/blog/isi-expected-value"], ["Conditional probability and Bayes' theorem", "lesson:conditional-probability-bayes"], ["The central limit theorem", "lesson:central-limit-theorem"], ["Hypothesis testing and confidence intervals", "lesson:hypothesis-testing-and-confidence"]] };
const REALAN: Unit = { name: "Real analysis", free: OCW("Real Analysis", "18-100a-real-analysis-fall-2020"), topics: [["Sequences and series, convergence tests", "lesson:sequences-and-series"], ["Limits, continuity, uniform continuity", "lesson:uniform-continuity"], ["Differentiability, mean value theorems", "lesson:mean-value-theorem-and-taylor"], ["Riemann integration", "lesson:riemann-integration"], ["Sequences and series of functions, uniform convergence", "lesson:uniform-convergence"], ["Metric spaces, compactness, connectedness", "lesson:metric-spaces-compactness"]] };
const ALGEBRA: Unit = { name: "Algebra", free: OCW("Algebra I (Michael Artin)", "18-701-algebra-i-fall-2010"), topics: [["Groups, subgroups, Lagrange's theorem", "lesson:groups-lagrange"], ["Normal subgroups, quotients, homomorphisms", "lesson:normal-subgroups-and-homomorphisms"], ["Permutation groups, cyclic groups", "lesson:permutation-and-cyclic-groups"], ["Rings, ideals, fields", "lesson:rings-ideals-fields"], ["Polynomials", "lesson:polynomials-inequalities"]] };

const NCERT_PHYS: Unit = { name: "Mechanics to modern physics", free: ["NCERT Physics, Classes 11 and 12", "https://ncert.nic.in/textbook.php"], topics: [["Kinematics and Newton's laws", "lesson:kinematics-and-newtons-laws"], ["Work, energy, rotation", "lesson:work-energy-rotation"], ["Electrostatics, current, magnetism", "lesson:electrostatics-current-magnetism"], ["Waves, heat and fluids", "lesson:waves-heat-and-fluids"], ["Optics", "lesson:optics-ray-and-wave"], ["Modern physics: photons, atoms, nuclei", "lesson:particle-in-a-box"]] };
const NCERT_CHEM: Unit = { name: "Physical, organic and inorganic", free: ["NCERT Chemistry, Classes 11 and 12", "https://ncert.nic.in/textbook.php"], topics: [["Mole concept", "lesson:mole-concept-and-stoichiometry"], ["Thermodynamics and equilibrium", "lesson:chemical-thermodynamics-and-equilibrium"], ["Kinetics and electrochemistry", "lesson:chemical-kinetics-and-electrochemistry"], ["Chemical bonding", "lesson:chemical-bonding"], ["Organic chemistry basics", "lesson:organic-chemistry-basics"], ["Organic reactions", "lesson:organic-reactions"], ["Periodic table and coordination compounds", "lesson:periodic-table-and-coordination-compounds"]] };
const SCHOOL_ALG: Unit = { name: "Algebra and coordinate geometry", topics: [["Complex numbers, quadratics", "lesson:complex-numbers-quadratics"], ["Matrices and determinants", "lesson:systems-of-equations-and-determinants"], ["Permutations, combinations, binomial theorem", "lesson:counting-and-recurrences"], ["Straight lines, circles, conics", "lesson:coordinate-geometry-conics"]] };

export const SYLLABI: Syllabus[] = [
  {
    exam: "gate", name: "GATE CS and DA", icon: "⚙️", for: "M.Tech admissions and PSU jobs", official: "https://gate2027.iitm.ac.in/",
    pattern: "3 hours, 65 questions, 100 marks: 15 marks of general aptitude and 85 of the subject. Multiple choice (negative marks), multiple select and numerical answers.",
    subjects: [
      { name: "Engineering mathematics", units: [DISCRETE, LINALG, CALCULUS, PROB] },
      { name: "Digital logic and computer organisation", units: [
        { name: "Digital logic", free: OCW("Computation Structures", "6-004-computation-structures-spring-2017"), topics: [["Boolean algebra, minimisation (K-maps)", "lesson:boolean-algebra-k-maps"], ["Combinational circuits: adders, multiplexers, decoders", "lesson:combinational-circuits"], ["Sequential circuits: flip-flops, counters", "lesson:sequential-circuits"], ["Number representation, two's complement, floating point", "lesson:number-representation"]] },
        { name: "Computer organisation and architecture", free: NPTEL("Computer Architecture and Organization", "106105163"), topics: [["Machine instructions and addressing modes", "lesson:instructions-and-addressing-modes"], ["ALU, data path and control unit", "lesson:alu-datapath-control"], ["Instruction pipelining and hazards", "lesson:pipelining-hazards"], ["Memory hierarchy: cache, main memory, secondary storage", "lesson:cache-memory"], ["I/O interface: interrupts and DMA", "lesson:io-interrupts-dma"]] },
      ] },
      { name: "Programming, data structures and algorithms", units: [
        { name: "Programming and data structures", free: OCW("Introduction to Computer Science and Programming in Python", "6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016"), topics: [["Programming in C, recursion", "lesson:c-programming-and-recursion"], ["Arrays, stacks, queues, linked lists", "lesson:arrays-stacks-queues-lists"], ["Trees, binary search trees, binary heaps", "lesson:trees-bst-heaps"], ["Graphs", "lesson:graph-traversals"], ["Hashing", "lesson:hashing"]] },
        { name: "Algorithms", free: OCW("Introduction to Algorithms", "6-006-introduction-to-algorithms-spring-2020"), topics: [["Searching, sorting", "lesson:searching-and-sorting"], ["Asymptotic worst-case time and space complexity", "/blog/gate-big-o-complexity"], ["Greedy, divide and conquer, dynamic programming", "lesson:greedy-divide-dp"], ["Graph traversals, minimum spanning trees, shortest paths", "lesson:mst-and-shortest-paths"]] },
      ] },
      { name: "Theory of computation and compilers", units: [
        { name: "Theory of computation", free: OCW("Theory of Computation (Michael Sipser)", "18-404j-theory-of-computation-fall-2020"), topics: [["Regular expressions and finite automata", "lesson:finite-automata"], ["Context-free grammars and pushdown automata", "lesson:context-free-grammars-pda"], ["Regular and context-free languages, pumping lemma", "lesson:pumping-lemma-and-closure"], ["Turing machines", "lesson:turing-machines"], ["Decidability and undecidability", "lesson:decidability"]] },
        { name: "Compiler design", free: ["Crafting Interpreters (free book)", "https://craftinginterpreters.com/"], topics: [["Lexical analysis, parsing, syntax-directed translation", "lesson:lexing-and-parsing"], ["Runtime environments", "lesson:runtime-environments"], ["Intermediate code generation", "lesson:intermediate-code-generation"], ["Local optimisation, data flow analyses", "lesson:code-optimisation-data-flow"]] },
      ] },
      { name: "Systems", units: [
        { name: "Operating systems", free: ["OSTEP: Operating Systems, Three Easy Pieces (free book)", "https://pages.cs.wisc.edu/~remzi/OSTEP/"], topics: [["System calls, processes, threads", "lesson:processes-and-threads"], ["Inter-process communication, concurrency and synchronisation", "lesson:synchronisation"], ["Deadlock", "lesson:deadlock"], ["CPU and I/O scheduling", "lesson:cpu-and-disk-scheduling"], ["Memory management and virtual memory", "/blog/gate-virtual-memory"], ["File systems", "lesson:file-systems"]] },
        { name: "Databases", free: ["CMU 15-445: Database Systems (free lectures)", "https://15445.courses.cs.cmu.edu/"], topics: [["ER model", "lesson:er-model"], ["Relational model: relational algebra, tuple calculus, SQL", "lesson:relational-algebra-and-sql"], ["Integrity constraints, normal forms", "lesson:normal-forms"], ["File organisation, indexing (B and B+ trees)", "lesson:indexing-b-plus-trees"], ["Transactions and concurrency control", "lesson:transactions-and-concurrency"]] },
        { name: "Computer networks", free: ["Kurose and Ross: Computer Networking (free lectures)", "https://gaia.cs.umass.edu/kurose_ross/index.php"], topics: [["Layering: OSI and TCP/IP", "lesson:computer-networks"], ["Basics of packet, circuit and virtual circuit switching", "lesson:switching-and-delays"], ["Data link layer: framing, error detection, MAC, Ethernet bridging", "lesson:data-link-layer"], ["IP addressing, subnetting, CIDR, routing (shortest path, flooding, distance vector, link state)", "lesson:ip-subnetting"], ["Fragmentation, IPv4, ARP, DHCP, ICMP, NAT", "lesson:ipv4-arp-dhcp-icmp-nat"], ["Transport layer: flow control and congestion control, UDP, TCP, sockets", "lesson:computer-networks"], ["Application layer: DNS, SMTP, HTTP, FTP, email", "lesson:application-layer"]] },
      ] },
      { name: "General aptitude", units: [{ name: "Aptitude", topics: [["Verbal: grammar and vocabulary", "lesson:verbal-ability-grammar"], ["Reading comprehension", "lesson:reading-comprehension"], ["Quantitative: data interpretation, ratios, percentages", "/blog/cat-percentages-tricks"], ["Analytical reasoning", "lesson:arrangements-and-puzzles"], ["Spatial reasoning", "lesson:spatial-reasoning"]] }] },
    ],
  },
  {
    exam: "tifr", name: "TIFR GS", icon: "🔬", for: "Ph.D. and Integrated Ph.D.", official: "https://www.tifr.res.in/academics/syllabus.php",
    pattern: "Maths: 3 hours, multiple choice and true/false, with negative marks. CS: 3 hours, multiple choice with negative marks. Physics: 3 hours, multiple choice and numerical.",
    subjects: [
      { name: "Mathematics", units: [REALAN, LINALG, ALGEBRA, { name: "Topology and complex analysis", free: OCW("Introduction to Topology", "18-901-introduction-to-topology-fall-2004"), topics: [["Topological spaces, continuity, compactness, connectedness", "lesson:topological-spaces"], ["Analytic functions, Cauchy's theorem, residues", "lesson:complex-analysis"]] }, { name: "Combinatorics and number theory", topics: [["Counting, pigeonhole principle", "/blog/isi-pigeonhole-principle"], ["Divisibility, congruences, primes", "lesson:number-theory-congruences"]] }] },
      { name: "Computer science", units: [
        { name: "Theory", topics: [["Automata and formal languages", "lesson:finite-automata"], ["Turing machines and computability", "lesson:turing-machines"], ["Decidability", "lesson:decidability"], ["Complexity: P, NP, NP-completeness", "lesson:np-completeness"]] },
        { name: "Algorithms and discrete maths", topics: [["Arrays, stacks, queues, lists", "lesson:arrays-stacks-queues-lists"], ["Trees, heaps", "lesson:trees-bst-heaps"], ["Sorting and searching", "lesson:searching-and-sorting"], ["Greedy, divide and conquer, dynamic programming", "lesson:greedy-divide-dp"], ["Graph traversals", "lesson:graph-traversals"], ["Spanning trees and shortest paths", "lesson:mst-and-shortest-paths"], ["Algorithm analysis", "/blog/gate-big-o-complexity"], ["Graph theory", "lesson:graph-theory"], ["Probability", "lesson:random-variables-and-distributions"], ["Combinatorics", "lesson:counting-and-recurrences"]] },
      ] },
      { name: "Physics", units: [
        { name: "Quantum mechanics", free: OCW("Quantum Physics I", "8-04-quantum-physics-i-spring-2016"), topics: [["The Schrödinger equation and the particle in a box", "lesson:particle-in-a-box"], ["Harmonic oscillator", "lesson:harmonic-oscillator-quantum"], ["Angular momentum and spin", "lesson:angular-momentum-and-spin"], ["Hydrogen atom", "lesson:hydrogen-atom"], ["Perturbation theory", "lesson:perturbation-theory"]] },
        { name: "Classical mechanics, EM, thermodynamics", topics: [["Lagrangian and Hamiltonian mechanics", "lesson:lagrangian-hamiltonian-mechanics"], ["Maxwell's equations, waves", "lesson:electrostatics-to-maxwell"], ["Thermodynamics", "lesson:thermodynamics-laws"], ["Statistical mechanics", "lesson:statistical-mechanics"], ["Differential equations", "lesson:differential-equations"], ["Fourier series and transforms", "lesson:fourier-series-and-transforms"], ["Electronics", "lesson:basic-electronics"]] },
      ] },
    ],
  },
  {
    exam: "isi-cmi", name: "ISI", icon: "📐", for: "B.Stat, B.Math, M.Stat, M.Math", official: "https://admission.isical.ac.in/",
    pattern: "UGA/PMA: 2 hours, 30 multiple-choice questions. UGB/PMB: 2 hours, 8 to 10 descriptive questions.",
    subjects: [
      { name: "Mathematics (B.Stat, B.Math)", units: [{ name: "School mathematics, deeper", topics: [["Algebra: polynomials, inequalities, complex numbers", "lesson:polynomials-inequalities"], ["Number theory", "lesson:number-theory-congruences"], ["Combinatorics", "/blog/isi-pigeonhole-principle"], ["Coordinate geometry", "lesson:coordinate-geometry-conics"], ["Limits and derivatives", "lesson:limits-continuity-differentiability"], ["Maxima and minima", "lesson:maxima-and-minima"], ["Integration", "lesson:integration-techniques"], ["Geometry", "lesson:geometry-and-mensuration"]] }] },
      { name: "M.Stat and M.Math", units: [REALAN, LINALG, ALGEBRA, PROB, { name: "Statistics (M.Stat PSB)", free: OCW("Statistics for Applications", "18-650-statistics-for-applications-fall-2016"), topics: [["Estimation: unbiasedness, MLE, sufficiency", "lesson:estimation-mle"], ["Hypothesis testing, Neyman–Pearson lemma", "lesson:hypothesis-testing-and-confidence"], ["Linear regression", "lesson:linear-regression"], ["Sampling distributions and the central limit theorem", "lesson:central-limit-theorem"]] }] },
    ],
  },
  {
    exam: "cmi", name: "CMI", icon: "infinity", for: "B.Sc., M.Sc. and Ph.D.", official: "https://www.cmi.ac.in/admissions/syllabus.php",
    pattern: "Part A: short answers and multiple choice. Part B: problems with full solutions. 3 hours.",
    subjects: [
      { name: "Mathematics", units: [REALAN, LINALG, ALGEBRA, { name: "Topology", topics: [["Metric and topological spaces", "lesson:topological-spaces"], ["Compactness and connectedness", "lesson:metric-spaces-compactness"]] }] },
      { name: "Computer science (M.Sc./Ph.D.)", units: [{ name: "Theory and algorithms", topics: [["Finite automata", "lesson:finite-automata"], ["Turing machines", "lesson:turing-machines"], ["Decidability", "lesson:decidability"], ["Algorithms and complexity", "/blog/gate-big-o-complexity"], ["Context-free grammars", "lesson:context-free-grammars-pda"], ["Greedy, divide and conquer, dynamic programming", "lesson:greedy-divide-dp"], ["Graph theory", "lesson:graph-theory"], ["Counting", "lesson:counting-and-recurrences"], ["Probability", "lesson:conditional-probability-bayes"], ["NP-completeness", "lesson:np-completeness"]] }] },
    ],
  },
  {
    exam: "iiith", name: "IIIT Hyderabad (PGEE)", icon: "🏛️", for: "M.Tech, MS by Research and Ph.D.", official: "https://pgadmissions.iiit.ac.in/",
    pattern: "A written test (PGEE) with a general aptitude part and a subject part, then an interview for research programmes. Check the admissions page for the year's pattern.",
    subjects: [
      { name: "Aptitude and mathematics", units: [DISCRETE, PROB, { name: "Logical reasoning", topics: [["Puzzles and patterns", "lesson:arrangements-and-puzzles"], ["Data interpretation", "lesson:data-interpretation"]] }] },
      { name: "Computer science", units: [{ name: "Core CS", topics: [["Algorithms", "/blog/gate-big-o-complexity"], ["Theory of computation", "lesson:turing-machines"], ["Computer networks", "lesson:computer-networks"], ["Computer architecture", "lesson:pipelining-hazards"], ["Operating systems", "/blog/gate-virtual-memory"], ["Databases: SQL", "lesson:relational-algebra-and-sql"], ["Databases: normal forms", "lesson:normal-forms"], ["C programming", "lesson:c-programming-and-recursion"], ["Data structures", "lesson:trees-bst-heaps"]] }] },
    ],
  },
  {
    exam: "jest", name: "JEST", icon: "⚛️", for: "Ph.D. in physics and theoretical computer science", official: "https://www.jest.org.in/",
    pattern: "3 hours, multiple-choice questions with negative marks and numerical questions without.",
    subjects: [
      { name: "Physics", units: [
        { name: "Quantum mechanics", free: OCW("Quantum Physics I", "8-04-quantum-physics-i-spring-2016"), topics: [["Schrödinger equation, particle in a box", "lesson:particle-in-a-box"], ["Harmonic oscillator", "lesson:harmonic-oscillator-quantum"], ["Hydrogen atom", "lesson:hydrogen-atom"], ["Perturbation theory", "lesson:perturbation-theory"], ["Spin and angular momentum", "lesson:angular-momentum-and-spin"]] },
        { name: "Mathematical methods", topics: [["Linear algebra, eigenvalues", "lesson:eigenvalues-eigenvectors"], ["Complex analysis", "lesson:complex-analysis"], ["Fourier series and transforms", "lesson:fourier-series-and-transforms"], ["Differential equations", "lesson:differential-equations"]] },
        { name: "Classical mechanics, electromagnetism, statistical physics, electronics", topics: [["Lagrangian mechanics", "lesson:lagrangian-hamiltonian-mechanics"], ["Electrostatics and Maxwell's equations", "lesson:electrostatics-to-maxwell"], ["Thermodynamics", "lesson:thermodynamics-laws"], ["Statistical mechanics", "lesson:statistical-mechanics"], ["Basic electronics", "lesson:basic-electronics"]] },
      ] },
      { name: "Theoretical computer science", units: [{ name: "TCS", topics: [["Automata", "lesson:finite-automata"], ["Computability", "lesson:decidability"], ["Algorithms and complexity", "lesson:np-completeness"], ["Discrete mathematics: graphs", "lesson:graph-theory"], ["Discrete mathematics: counting", "lesson:counting-and-recurrences"]] }] },
    ],
  },
  {
    exam: "cat", name: "CAT", icon: "📊", for: "MBA at the IIMs and other business schools", official: "https://iimcat.ac.in/",
    pattern: "2 hours, three timed sections: Verbal Ability and Reading Comprehension, Data Interpretation and Logical Reasoning, Quantitative Ability. Multiple choice (negative marks) and type-in answers.",
    subjects: [
      { name: "Quantitative ability", units: [{ name: "Arithmetic", topics: [["Percentages, profit and loss", "/blog/cat-percentages-tricks"], ["Time, speed and distance", "lesson:time-speed-distance"], ["Ratios, mixtures, averages", "lesson:ratios-mixtures-averages"], ["Simple and compound interest", "lesson:simple-and-compound-interest"], ["Time and work", "lesson:time-and-work"]] }, { name: "Algebra, geometry, numbers", topics: [["Equations, inequalities, functions", "lesson:equations-inequalities-functions"], ["Geometry and mensuration", "lesson:geometry-and-mensuration"], ["Number systems", "lesson:number-systems"], ["Permutations, combinations, probability", "lesson:counting-and-recurrences"]] }] },
      { name: "Data interpretation and logical reasoning", units: [{ name: "DILR", topics: [["Tables, bar and line charts", "lesson:data-interpretation"], ["Arrangements and puzzles", "lesson:arrangements-and-puzzles"], ["Games and tournaments", "lesson:games-and-tournaments"], ["Venn diagrams", "lesson:venn-diagrams"]] }] },
      { name: "Verbal ability and reading comprehension", units: [{ name: "VARC", topics: [["Reading comprehension", "lesson:reading-comprehension"], ["Para summary, para jumbles, odd sentence out", "lesson:para-summary-jumbles"]] }] },
    ],
  },
  {
    exam: "upsc", name: "UPSC Civil Services", icon: "🏛️", for: "IAS, IPS, IFS and other services", official: "https://upsc.gov.in/examinations/active-exams",
    pattern: "Prelims: General Studies (100 questions) and CSAT (80 questions, qualifying at 33%). Then the Mains (written) and the interview.",
    subjects: [
      { name: "General Studies (Prelims)", units: [
        { name: "Polity and governance", free: ["NCERT: Indian Constitution at Work (Class 11)", "https://ncert.nic.in/textbook.php?keps2=0-10"], topics: [["How Parliament makes a law", "lesson:how-a-bill-becomes-law"], ["The basic structure doctrine", "/blog/upsc-basic-structure"], ["Fundamental Rights and Directive Principles", "lesson:fundamental-rights-and-dpsp"], ["Federalism, Panchayati Raj", "lesson:federalism-and-panchayati-raj"]] },
        { name: "History, geography, economy, environment, science", topics: [["Modern Indian history and the freedom struggle", "lesson:modern-indian-history"], ["Indian and world geography", "lesson:indian-geography"], ["Indian economy: growth, inflation, budgets", "lesson:indian-economy"], ["Environment and ecology", "lesson:environment-and-ecology"], ["Science and technology in the news", "lesson:science-and-technology-upsc"]] },
      ] },
      { name: "CSAT", units: [{ name: "Aptitude", topics: [["Comprehension", "lesson:reading-comprehension"], ["Logical reasoning", "lesson:arrangements-and-puzzles"], ["Basic numeracy", "/blog/cat-percentages-tricks"], ["Data interpretation", "lesson:data-interpretation"]] }] },
    ],
  },
  {
    exam: "iit-jee", name: "JEE Main and Advanced", icon: "🧮", for: "B.Tech at the IITs, NITs and others", official: "https://jeeadv.ac.in/",
    pattern: "JEE Main: 3 hours, physics, chemistry and maths. JEE Advanced: two 3-hour papers with several question types.",
    subjects: [
      { name: "Mathematics", units: [CALCULUS, SCHOOL_ALG] },
      { name: "Physics", units: [NCERT_PHYS] },
      { name: "Chemistry", units: [NCERT_CHEM] },
    ],
  },
  {
    exam: "neet", name: "NEET (UG)", icon: "🧬", for: "MBBS, BDS and other medical degrees", official: "https://neet.nta.nic.in/",
    pattern: "3 hours, 180 questions, 720 marks: 45 physics, 45 chemistry and 90 biology. +4 for a right answer, −1 for a wrong one. Check the year's information bulletin.",
    subjects: [
      { name: "Biology", units: [
        { name: "Cells, genes and evolution", free: ["NCERT Biology, Classes 11 and 12", "https://ncert.nic.in/textbook.php"], topics: [["Cell structure and biomolecules", "lesson:cell-structure-and-biomolecules"], ["Cell cycle and division", "lesson:cell-cycle-and-division"], ["Principles of inheritance", "lesson:genetics-and-inheritance"], ["Molecular basis of inheritance", "lesson:molecular-basis-of-inheritance"], ["Evolution", "lesson:evolution"]] },
        { name: "Living things and how they work", free: ["OpenStax Biology 2e", "https://openstax.org/details/books/biology-2e"], topics: [["Diversity of life", "lesson:diversity-of-life"], ["Plant physiology", "lesson:plant-physiology"], ["Human physiology: digestion, breathing, circulation, excretion", "lesson:human-physiology-1"], ["Human physiology: movement, nerves, hormones", "lesson:human-physiology-2"], ["Human reproduction and reproductive health", "lesson:human-reproduction-and-health"]] },
        { name: "Health, technology and environment", topics: [["Immunity, health and disease", "lesson:immunity-and-disease"], ["Biotechnology", "lesson:biotechnology"], ["Ecology", "lesson:ecology"]] },
      ] },
      { name: "Physics", units: [NCERT_PHYS] },
      { name: "Chemistry", units: [NCERT_CHEM] },
    ],
  },
  {
    exam: "iiser-nest", name: "IISER (IAT) and NEST", icon: "sprout", for: "BS-MS at the IISERs, integrated M.Sc. at NISER and CEBS", official: "https://www.nestexam.in/",
    pattern: "IAT: 3 hours, 60 multiple-choice questions, 15 each in biology, chemistry, mathematics and physics. NEST: one section for each science. Class 11 and 12 level. Check each year's notice.",
    subjects: [
      { name: "Biology", units: [{ name: "Class 11 and 12 biology", free: ["NCERT Biology, Classes 11 and 12", "https://ncert.nic.in/textbook.php"], topics: [["Cells and biomolecules", "lesson:cell-structure-and-biomolecules"], ["Cell division", "lesson:cell-cycle-and-division"], ["Genetics", "lesson:genetics-and-inheritance"], ["Molecular biology", "lesson:molecular-basis-of-inheritance"], ["Evolution", "lesson:evolution"], ["Diversity of life", "lesson:diversity-of-life"], ["Plant physiology", "lesson:plant-physiology"], ["Human physiology", "lesson:human-physiology-1"], ["Nerves and hormones", "lesson:human-physiology-2"], ["Immunity", "lesson:immunity-and-disease"], ["Biotechnology", "lesson:biotechnology"], ["Ecology", "lesson:ecology"]] }] },
      { name: "Mathematics", units: [CALCULUS, SCHOOL_ALG] },
      { name: "Physics", units: [NCERT_PHYS] },
      { name: "Chemistry", units: [NCERT_CHEM] },
    ],
  },
  {
    exam: "iit-jam", name: "IIT JAM", icon: "🧪", for: "M.Sc. at the IITs and other institutes", official: "https://jam.iitkgp.ac.in/",
    pattern: "3 hours, 60 questions, 100 marks: multiple choice (negative marks), multiple select and numerical answers. One paper per subject; these are the maths, statistics and physics papers.",
    subjects: [
      { name: "Mathematics", units: [REALAN, LINALG, ALGEBRA, { name: "Calculus and differential equations", topics: [["Functions of one variable", "lesson:limits-continuity-differentiability"], ["Maxima and minima, two variables", "lesson:maxima-and-minima"], ["Integration", "lesson:integration-techniques"], ["Differential equations", "lesson:differential-equations"]] }] },
      { name: "Mathematical statistics", units: [PROB, { name: "Inference", topics: [["Estimation", "lesson:estimation-mle"], ["Testing of hypotheses", "lesson:hypothesis-testing-and-confidence"]] }] },
      { name: "Physics", units: [{ name: "The physics paper", topics: [["Fourier series", "lesson:fourier-series-and-transforms"], ["Mechanics", "lesson:kinematics-and-newtons-laws"], ["Rotation", "lesson:work-energy-rotation"], ["Oscillations, waves and optics", "lesson:optics-ray-and-wave"], ["Electricity and magnetism", "lesson:electrostatics-to-maxwell"], ["Thermodynamics", "lesson:thermodynamics-laws"], ["Modern physics", "lesson:particle-in-a-box"], ["Hydrogen atom", "lesson:hydrogen-atom"], ["Solid state and electronics", "lesson:basic-electronics"]] }] },
    ],
  },
  {
    exam: "imsc", name: "NBHM and IMSc", icon: "∑", for: "NBHM scholarships and doctoral places at IMSc and HRI", official: "https://www.nbhm.dae.gov.in/",
    pattern: "The NBHM written test: short-answer questions in algebra, analysis, geometry and general mathematics. The pattern can change each year. IMSc physics and computer science admit through JEST.",
    subjects: [
      { name: "Mathematics", units: [REALAN, LINALG, ALGEBRA, { name: "Topology, complex analysis, number theory", topics: [["Topological spaces", "lesson:topological-spaces"], ["Complex analysis", "lesson:complex-analysis"], ["Number theory", "lesson:number-theory-congruences"], ["Differential equations", "lesson:differential-equations"], ["Combinatorics", "lesson:counting-and-recurrences"], ["Probability", "lesson:random-variables-and-distributions"]] }] },
    ],
  },
];
export const syllabusFor = (exam: string) => SYLLABI.find((s) => s.exam === exam);
export const topicName = (t: Topic) => (typeof t === "string" ? t : t[0]);
export const topicLink = (t: Topic) => (typeof t === "string" ? "" : t[1].startsWith("lesson:") ? `/lessons/${t[1].slice(7)}` : t[1]);
/** The lessons an exam's syllabus links to, and the exams whose syllabus links to a lesson. */
export const lessonsOf = (s: Syllabus) => new Set(s.subjects.flatMap((x) => x.units).flatMap((u) => u.topics).map(topicLink).filter((l) => l.startsWith("/lessons/")).map((l) => l.slice(9)));
export const examsFor = (slug: string) => SYLLABI.filter((s) => lessonsOf(s).has(slug)).map((s) => s.exam);
