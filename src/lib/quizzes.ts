// Seed mock tests. Each quiz has MCQs with the correct index, an explanation,
// and a topic (used for per-topic performance feedback). Add freely.
export interface QQ {
  q: string;
  options: string[];
  answer: number;
  explain: string;
  why?: string; // a fuller step-by-step explanation, shown in the solution after the short one
  topic: string;
}
export interface Quiz {
  slug: string;
  title: string;
  exam: string;
  subject: string;
  difficulty: "Easy" | "Medium" | "Hard";
  minutes: number;
  penalty?: number; // share of a mark lost for a wrong answer when negative marking is on; a third if not set
  questions: QQ[];
}

import { RESEARCH_QUIZZES } from "./quizzes-research";
const CORE: Quiz[] = [
  {
    slug: "jee-mechanics-1",
    title: "JEE Mechanics — Set 1",
    exam: "iit-jee",
    subject: "Physics",
    difficulty: "Medium",
    minutes: 10,
    questions: [
      { q: "A body rolls without slipping. The relation between v and ω is:", options: ["v = ω", "v = rω", "v = r/ω", "v = r²ω"], answer: 1, explain: "Rolling constraint: the contact point is instantaneously at rest, giving v = rω.", topic: "Rotation" },
      { q: "Which rolls down an incline fastest (from rest)?", options: ["Ring", "Hollow sphere", "Solid sphere", "Solid cylinder"], answer: 2, explain: "Smaller I/mr² ⇒ larger acceleration. Solid sphere has 2/5, the least here.", topic: "Rotation" },
      { q: "A 2 kg body under 10 N net force accelerates at:", options: ["2 m/s²", "5 m/s²", "10 m/s²", "20 m/s²"], answer: 1, explain: "a = F/m = 10/2 = 5 m/s².", topic: "Newton's laws" },
      { q: "Angular momentum is conserved when:", options: ["No net force acts", "No net torque acts", "KE is constant", "Velocity is constant"], answer: 1, explain: "L is conserved if the net external torque is zero.", topic: "Rotation" },
      { q: "A projectile's horizontal velocity (no air resistance):", options: ["Increases", "Decreases", "Stays constant", "Becomes zero at top"], answer: 2, explain: "No horizontal force ⇒ horizontal velocity is constant throughout.", topic: "Kinematics" },
    ],
  },
  {
    slug: "gate-algorithms-1",
    title: "GATE CS — Algorithms Set 1",
    exam: "gate",
    subject: "Computer Science",
    difficulty: "Medium",
    minutes: 10,
    questions: [
      { q: "Time complexity of binary search on a sorted array of n elements:", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], answer: 1, explain: "Each step halves the search space ⇒ O(log n).", topic: "Complexity" },
      { q: "T(n) = 2T(n/2) + O(n) solves to:", options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], answer: 1, explain: "Master theorem case 2 (merge sort) ⇒ Θ(n log n).", topic: "Recurrences" },
      { q: "Worst-case time to search in a balanced BST:", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], answer: 1, explain: "Balanced height is O(log n).", topic: "Data structures" },
      { q: "Which sort is NOT comparison-based?", options: ["Merge sort", "Quick sort", "Counting sort", "Heap sort"], answer: 2, explain: "Counting sort uses key values as indices, beating the O(n log n) comparison bound.", topic: "Sorting" },
      { q: "A hash table's average-case lookup is:", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], answer: 0, explain: "With good hashing and load factor, average lookup is O(1).", topic: "Data structures" },
    ],
  },
  {
    slug: "isi-combinatorics-1",
    title: "ISI/CMI — Combinatorics Set 1",
    exam: "isi-cmi",
    subject: "Mathematics",
    difficulty: "Hard",
    minutes: 12,
    questions: [
      { q: "Among any 13 integers, two share the same remainder mod 12 because:", options: ["They're consecutive", "Pigeonhole: 13 objects, 12 boxes", "12 is even", "They're prime"], answer: 1, explain: "13 numbers into 12 remainder-classes ⇒ two collide.", topic: "Pigeonhole" },
      { q: "Number of ways to choose 2 from 5 (order irrelevant):", options: ["10", "20", "25", "5"], answer: 0, explain: "C(5,2) = 5!/(2!3!) = 10.", topic: "Counting" },
      { q: "How many 3-digit numbers have all distinct digits (no leading zero)?", options: ["648", "720", "900", "504"], answer: 0, explain: "9 × 9 × 8 = 648.", topic: "Counting" },
      { q: "The minimum people to guarantee two share a birthday (ignoring Feb 29):", options: ["365", "366", "183", "23"], answer: 1, explain: "366 guarantees it by pigeonhole (365 boxes).", topic: "Pigeonhole" },
      { q: "Sum 1+2+…+n equals:", options: ["n²", "n(n+1)/2", "n(n-1)/2", "2ⁿ"], answer: 1, explain: "Gauss's formula: n(n+1)/2.", topic: "Series" },
    ],
  },
  {
    slug: "neet-biology-1",
    title: "NEET — Biology Set 1",
    exam: "neet",
    subject: "Biology",
    difficulty: "Easy",
    minutes: 8,
    questions: [
      { q: "The powerhouse of the cell is the:", options: ["Nucleus", "Mitochondrion", "Ribosome", "Golgi body"], answer: 1, explain: "Mitochondria produce ATP via cellular respiration.", topic: "Cell biology" },
      { q: "DNA replication is:", options: ["Conservative", "Semi-conservative", "Dispersive", "Random"], answer: 1, explain: "Meselson–Stahl showed replication is semi-conservative.", topic: "Genetics" },
      { q: "Which blood cells fight infection?", options: ["RBCs", "Platelets", "WBCs", "Plasma"], answer: 2, explain: "White blood cells (leukocytes) are the immune cells.", topic: "Human physiology" },
      { q: "Photosynthesis primarily occurs in the:", options: ["Mitochondria", "Chloroplast", "Nucleus", "Vacuole"], answer: 1, explain: "Chloroplasts contain chlorophyll and carry out photosynthesis.", topic: "Plant biology" },
      { q: "The basic unit of the nervous system is the:", options: ["Neuron", "Nephron", "Alveolus", "Villus"], answer: 0, explain: "Neurons transmit nerve impulses.", topic: "Human physiology" },
    ],
  },
  {
    slug: "jee-chemistry-1",
    title: "JEE Chemistry — Mole Concept & Bonding",
    exam: "iit-jee",
    subject: "Chemistry",
    difficulty: "Medium",
    minutes: 8,
    questions: [
      { q: "Number of atoms in 1 mole of any substance (Avogadro's number):", options: ["6.022 × 10²³", "3.14 × 10⁸", "9.81 × 10¹⁰", "1.6 × 10⁻¹⁹"], answer: 0, explain: "One mole contains 6.022 × 10²³ entities.", topic: "Mole concept" },
      { q: "Moles in 36 g of water (H₂O, M = 18 g/mol):", options: ["1", "2", "18", "36"], answer: 1, explain: "n = mass/M = 36/18 = 2 mol.", topic: "Mole concept" },
      { q: "Which bond is the strongest?", options: ["Single", "Double", "Triple", "All equal"], answer: 2, explain: "Triple bonds (e.g., N≡N) have the highest bond energy.", topic: "Bonding" },
      { q: "The shape of a CH₄ molecule is:", options: ["Linear", "Trigonal planar", "Tetrahedral", "Bent"], answer: 2, explain: "sp³ hybridisation gives a tetrahedral geometry (109.5°).", topic: "Bonding" },
      { q: "Oxidation number of S in H₂SO₄:", options: ["+2", "+4", "+6", "−2"], answer: 2, explain: "2(+1) + S + 4(−2) = 0 ⇒ S = +6.", topic: "Redox" },
    ],
  },
  {
    slug: "jee-calculus-1",
    title: "JEE Mathematics — Limits & Derivatives",
    exam: "iit-jee",
    subject: "Mathematics",
    difficulty: "Medium",
    minutes: 10,
    questions: [
      { q: "lim(x→0) sin(x)/x equals:", options: ["0", "1", "∞", "Undefined"], answer: 1, explain: "A standard limit: sin(x)/x → 1 as x → 0.", topic: "Limits" },
      { q: "d/dx (x³) =", options: ["3x²", "x²", "3x", "x⁴/4"], answer: 0, explain: "Power rule: d/dx xⁿ = n·xⁿ⁻¹.", topic: "Derivatives" },
      { q: "The derivative of eˣ is:", options: ["x·eˣ⁻¹", "eˣ", "ln x", "1/x"], answer: 1, explain: "eˣ is its own derivative.", topic: "Derivatives" },
      { q: "lim(x→∞) (1 + 1/x)ˣ equals:", options: ["1", "0", "e", "∞"], answer: 2, explain: "This limit defines Euler's number e ≈ 2.718.", topic: "Limits" },
      { q: "d/dx (sin x) =", options: ["cos x", "−cos x", "−sin x", "sec²x"], answer: 0, explain: "The derivative of sin x is cos x.", topic: "Derivatives" },
    ],
  },
  {
    slug: "cat-quant-1",
    title: "CAT — Quantitative Aptitude Set 1",
    exam: "cat",
    subject: "Quant",
    difficulty: "Medium",
    minutes: 9,
    questions: [
      { q: "If a shirt costs 800 after a 20% discount, its original price was:", options: ["960", "1000", "1024", "640"], answer: 1, explain: "0.8 × P = 800 ⇒ P = 1000.", topic: "Percentages" },
      { q: "Average of 10, 20, 30, 40, 50 is:", options: ["25", "30", "35", "150"], answer: 1, explain: "Sum 150 / 5 = 30.", topic: "Averages" },
      { q: "A train 120 m long at 36 km/h crosses a pole in:", options: ["6 s", "12 s", "10 s", "20 s"], answer: 1, explain: "36 km/h = 10 m/s; 120/10 = 12 s.", topic: "Speed & distance" },
      { q: "Ratio 3:4 means the second is what % more than the first?", options: ["25%", "33.3%", "75%", "133%"], answer: 1, explain: "(4−3)/3 = 33.3%.", topic: "Ratios" },
      { q: "Simple interest on 2000 at 5% for 2 years:", options: ["100", "200", "210", "500"], answer: 1, explain: "SI = PRT/100 = 2000·5·2/100 = 200.", topic: "Interest" },
    ],
  },
  {
    slug: "upsc-gs-1",
    title: "UPSC — General Studies Starter",
    exam: "upsc",
    subject: "Polity & History",
    difficulty: "Easy",
    minutes: 7,
    questions: [
      { q: "How many fundamental rights are guaranteed by the Indian Constitution (currently)?", options: ["5", "6", "7", "9"], answer: 1, explain: "Six fundamental rights (the right to property was removed in 1978).", topic: "Polity" },
      { q: "Who is called the 'Father of the Indian Constitution'?", options: ["Nehru", "Gandhi", "B. R. Ambedkar", "Patel"], answer: 2, explain: "Dr. B. R. Ambedkar chaired the drafting committee.", topic: "Polity" },
      { q: "The Quit India Movement was launched in:", options: ["1920", "1930", "1942", "1947"], answer: 2, explain: "Launched in August 1942 by the INC.", topic: "Modern history" },
      { q: "Which body conducts elections in India?", options: ["Parliament", "Supreme Court", "Election Commission", "RBI"], answer: 2, explain: "The Election Commission of India is the constitutional authority.", topic: "Polity" },
      { q: "The 'Tropic of Cancer' passes through how many Indian states?", options: ["5", "8", "10", "12"], answer: 1, explain: "It passes through 8 states.", topic: "Geography" },
    ],
  },
  {
    slug: "gate-ds-os-1",
    title: "GATE CS — Data Structures & OS",
    exam: "gate",
    subject: "Computer Science",
    difficulty: "Hard",
    minutes: 10,
    questions: [
      { q: "A stack follows which order?", options: ["FIFO", "LIFO", "Priority", "Random"], answer: 1, explain: "Stack = Last In, First Out.", topic: "Data structures" },
      { q: "Worst-case insertion in a singly linked list at the head:", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], answer: 0, explain: "Inserting at head is constant time.", topic: "Data structures" },
      { q: "Which causes a deadlock to be possible?", options: ["Mutual exclusion + hold-and-wait + no preemption + circular wait", "Only mutual exclusion", "Round-robin scheduling", "Paging"], answer: 0, explain: "All four Coffman conditions must hold simultaneously.", topic: "Operating systems" },
      { q: "A page fault occurs when:", options: ["CPU overheats", "A requested page is not in physical memory", "The disk is full", "A process exits"], answer: 1, explain: "The page must be fetched from secondary storage.", topic: "Operating systems" },
      { q: "Number of edges in a tree with n nodes:", options: ["n", "n−1", "n+1", "2n"], answer: 1, explain: "A tree with n nodes has exactly n−1 edges.", topic: "Graphs & trees" },
    ],
  },
  {
    slug: "neet-physics-1",
    title: "NEET — Physics Set 1",
    exam: "neet",
    subject: "Physics",
    difficulty: "Easy",
    minutes: 8,
    questions: [
      { q: "SI unit of force is the:", options: ["Joule", "Newton", "Watt", "Pascal"], answer: 1, explain: "Force is measured in newtons (kg·m/s²).", topic: "Mechanics" },
      { q: "Acceleration due to gravity on Earth (approx):", options: ["9.8 m/s²", "98 m/s²", "1.6 m/s²", "0"], answer: 0, explain: "g ≈ 9.8 m/s² near Earth's surface.", topic: "Mechanics" },
      { q: "Ohm's law states V =", options: ["I/R", "IR", "I²R", "R/I"], answer: 1, explain: "Voltage = current × resistance.", topic: "Electricity" },
      { q: "Which has the longest wavelength?", options: ["Gamma rays", "Visible light", "Radio waves", "X-rays"], answer: 2, explain: "Radio waves have the longest wavelength in the EM spectrum.", topic: "Waves & optics" },
      { q: "The work done when force is perpendicular to displacement is:", options: ["Maximum", "Zero", "Negative", "Infinite"], answer: 1, explain: "W = Fd cosθ; cos90° = 0.", topic: "Mechanics" },
    ],
  },
  {
    slug: "gate-da-1", title: "GATE DA — Probability & Machine Learning", exam: "gate", subject: "Data Science & AI", difficulty: "Medium", minutes: 12,
    questions: [
      { q: "A disease affects 1% of people. A test catches 99% of cases and gives 5% false positives. You test positive. The chance you have it is about:", options: ["99%", "50%", "17%", "1%"], answer: 2, explain: "0.0099 / (0.0099 + 0.0495) ≈ 0.167. The low base rate dominates.", topic: "Probability" },
      { q: "Variance of a Binomial(n = 100, p = 0.2) variable:", options: ["4", "16", "20", "80"], answer: 1, explain: "np(1 − p) = 100 × 0.2 × 0.8 = 16.", topic: "Probability" },
      { q: "Training error is very low but test error is high. The model is:", options: ["Underfitting", "Overfitting", "Well calibrated", "Biased but stable"], answer: 1, explain: "It has learned noise in the training set: high variance.", topic: "Model selection" },
      { q: "Which penalty can drive some coefficients exactly to zero?", options: ["L2 (ridge)", "L1 (lasso)", "Dropout", "Early stopping"], answer: 1, explain: "The corners of the L1 constraint sit on the axes, so solutions land there.", topic: "Regularisation" },
      { q: "PCA's first component is the eigenvector of the covariance matrix with the:", options: ["Smallest eigenvalue", "Largest eigenvalue", "Zero eigenvalue", "Median eigenvalue"], answer: 1, explain: "The largest eigenvalue marks the direction of greatest variance.", topic: "Linear algebra" },
      { q: "With TP = 40, FP = 10 and FN = 20, recall is:", options: ["0.80", "0.67", "0.57", "0.73"], answer: 1, explain: "Recall = TP / (TP + FN) = 40/60 ≈ 0.67. Precision is 0.80.", topic: "Metrics" },
    ],
  },
  {
    slug: "gate-networks-dbms-1", title: "GATE CS — Networks & DBMS", exam: "gate", subject: "Computer Science", difficulty: "Medium", minutes: 12,
    questions: [
      { q: "How many usable host addresses does a /26 IPv4 subnet have?", options: ["30", "62", "64", "126"], answer: 1, explain: "6 host bits give 2⁶ = 64 addresses, less the network and broadcast addresses.", topic: "IP addressing" },
      { q: "Which TCP phase doubles the congestion window every round trip?", options: ["Slow start", "Congestion avoidance", "Fast recovery", "Connection close"], answer: 0, explain: "Slow start grows exponentially until the threshold, then growth turns linear.", topic: "TCP" },
      { q: "Every non-trivial functional dependency X → Y has X as a superkey. The relation is in at least:", options: ["1NF", "2NF", "3NF only", "BCNF"], answer: 3, explain: "That is the definition of BCNF.", topic: "Normalisation" },
      { q: "A schedule is conflict-serialisable if and only if its precedence graph is:", options: ["Connected", "Acyclic", "Complete", "Bipartite"], answer: 1, explain: "A topological order of an acyclic graph gives an equivalent serial schedule.", topic: "Transactions" },
      { q: "R(A, B, C) with A → B and B → C. The candidate key is:", options: ["A", "B", "AB", "C"], answer: 0, explain: "A⁺ = {A, B, C}, so A alone determines everything.", topic: "Normalisation" },
      { q: "Which protocol turns an IP address into a MAC address on a local network?", options: ["DNS", "ARP", "DHCP", "ICMP"], answer: 1, explain: "ARP broadcasts a request, and the owner of the IP replies with its MAC address.", topic: "Protocols" },
    ],
  },
  {
    slug: "isi-numbers-1", title: "ISI/CMI — Number Theory & Algebra", exam: "isi-cmi", subject: "Mathematics", difficulty: "Hard", minutes: 15,
    questions: [
      { q: "The last digit of 7²⁰²⁷ is:", options: ["1", "3", "7", "9"], answer: 1, explain: "Powers of 7 end in 7, 9, 3, 1 repeating. 2027 leaves remainder 3 on division by 4, so 3.", topic: "Modular arithmetic" },
      { q: "How many positive divisors does 360 have?", options: ["18", "20", "24", "36"], answer: 2, explain: "360 = 2³·3²·5, giving (3+1)(2+1)(1+1) = 24.", topic: "Divisors" },
      { q: "The largest n for which 3ⁿ divides 100!:", options: ["33", "44", "48", "50"], answer: 2, explain: "⌊100/3⌋ + ⌊100/9⌋ + ⌊100/27⌋ + ⌊100/81⌋ = 33 + 11 + 3 + 1 = 48.", topic: "Factorials" },
      { q: "For real x > 0, the least value of x + 9/x is:", options: ["3", "6", "9", "10"], answer: 1, explain: "By AM–GM, x + 9/x ≥ 2√9 = 6, with equality at x = 3.", topic: "Inequalities" },
      { q: "For every integer n, n³ − n is divisible by:", options: ["4", "5", "6", "9"], answer: 2, explain: "(n−1)n(n+1) is three consecutive integers: one is a multiple of 3 and at least one is even.", topic: "Divisibility" },
      { q: "How many ways can 10 identical sweets go to 3 children, with some possibly getting none?", options: ["45", "55", "66", "120"], answer: 2, explain: "Stars and bars: C(10 + 2, 2) = C(12, 2) = 66.", topic: "Counting" },
    ],
  },
  {
    slug: "neet-physiology-1", title: "NEET — Human Physiology", exam: "neet", subject: "Biology", difficulty: "Medium", minutes: 8,
    questions: [
      { q: "During the rising phase of an action potential, which ion rushes into the neuron?", options: ["Potassium", "Sodium", "Chloride", "Calcium"], answer: 1, explain: "Voltage-gated sodium channels open and Na⁺ enters, depolarising the membrane.", topic: "Neural control" },
      { q: "The structural and functional unit of the kidney is the:", options: ["Neuron", "Nephron", "Alveolus", "Sarcomere"], answer: 1, explain: "Each kidney has about a million nephrons that filter blood and form urine.", topic: "Excretion" },
      { q: "Which chamber of the heart pumps blood into the aorta?", options: ["Right atrium", "Right ventricle", "Left atrium", "Left ventricle"], answer: 3, explain: "The thick-walled left ventricle drives the systemic circulation.", topic: "Circulation" },
      { q: "Insulin is secreted by which cells of the pancreas?", options: ["Alpha cells", "Beta cells", "Delta cells", "Acinar cells"], answer: 1, explain: "Beta cells in the islets of Langerhans release insulin; alpha cells release glucagon.", topic: "Endocrine" },
      { q: "Most oxygen in the blood is carried:", options: ["Dissolved in plasma", "Bound to haemoglobin", "As bicarbonate", "Inside white cells"], answer: 1, explain: "About 97% travels as oxyhaemoglobin; the rest is dissolved.", topic: "Respiration" },
    ],
  },
  {
    slug: "cat-quant-2", title: "CAT — Quantitative Aptitude Set 2", exam: "cat", subject: "Quant", difficulty: "Hard", minutes: 12,
    questions: [
      { q: "A price rises 25%. By what percentage must it now fall to return to the original?", options: ["15%", "20%", "25%", "30%"], answer: 1, explain: "1 / 1.25 = 0.8, a fall of 20%.", topic: "Percentages" },
      { q: "You drive somewhere at 40 km/h and back at 60 km/h. Your average speed is:", options: ["48 km/h", "50 km/h", "52 km/h", "45 km/h"], answer: 0, explain: "2 × 40 × 60 / 100 = 48. You spend longer at the slower speed.", topic: "Speed & distance" },
      { q: "A finishes a job in 12 days and B in 18. Together they take:", options: ["6 days", "7.2 days", "7.5 days", "15 days"], answer: 1, explain: "12 × 18 / 30 = 7.2 days.", topic: "Time & work" },
      { q: "₹10,000 at 10% a year, compounded yearly, after 3 years grows to:", options: ["₹13,000", "₹13,100", "₹13,310", "₹13,400"], answer: 2, explain: "10,000 × 1.1³ = 13,310.", topic: "Interest" },
      { q: "In what ratio should ₹60/kg and ₹90/kg tea be mixed to get ₹70/kg tea?", options: ["1 : 2", "2 : 1", "3 : 2", "2 : 3"], answer: 1, explain: "(90 − 70) : (70 − 60) = 20 : 10 = 2 : 1.", topic: "Mixtures" },
      { q: "log₂ 8 + log₃ 27 + log₅ 1 equals:", options: ["5", "6", "7", "9"], answer: 1, explain: "3 + 3 + 0 = 6.", topic: "Logarithms" },
    ],
  },
  {
    slug: "upsc-polity-1", title: "UPSC — Indian Polity", exam: "upsc", subject: "Polity", difficulty: "Medium", minutes: 9,
    questions: [
      { q: "The basic structure doctrine was laid down in:", options: ["Golaknath (1967)", "Kesavananda Bharati (1973)", "Minerva Mills (1980)", "Maneka Gandhi (1978)"], answer: 1, explain: "A 13-judge bench held, 7 to 6, that amendments can't destroy the Constitution's basic structure.", topic: "Judiciary" },
      { q: "Which article gives the right to constitutional remedies?", options: ["Article 14", "Article 19", "Article 21", "Article 32"], answer: 3, explain: "Article 32 lets citizens approach the Supreme Court directly. Ambedkar called it the heart and soul of the Constitution.", topic: "Fundamental rights" },
      { q: "A Money Bill can be introduced only in the:", options: ["Rajya Sabha", "Lok Sabha", "Either House", "Joint sitting"], answer: 1, explain: "Under Article 109 it starts in the Lok Sabha. The Rajya Sabha can only recommend changes.", topic: "Parliament" },
      { q: "The 73rd Constitutional Amendment deals with:", options: ["Municipalities", "Panchayati Raj", "Anti-defection", "Goods and Services Tax"], answer: 1, explain: "It gave constitutional status to Panchayats. The 74th did the same for municipalities.", topic: "Local government" },
      { q: "The Directive Principles of State Policy are:", options: ["Enforceable by courts", "Not enforceable, but fundamental in governance", "Part of the Fundamental Rights", "Applicable only to states"], answer: 1, explain: "Article 37 says so in terms.", topic: "Directive principles" },
    ],
  },
  {
    slug: "gk-body-mind-1", title: "General knowledge: Body and Mind", exam: "general", subject: "Medicine, biology and psychology", difficulty: "Easy", minutes: 10,
    questions: [
      {"q": "Which organ filters waste from the blood to make urine?", "options": ["Pancreas", "Kidney", "Liver", "Spleen"], "answer": 1, "explain": "The kidneys filter the blood many times a day.", "topic": "Body"},
      {"q": "Which blood cells carry oxygen?", "options": ["Platelets", "Red cells", "Plasma cells", "White cells"], "answer": 1, "explain": "Haemoglobin inside red cells holds the oxygen.", "topic": "Body"},
      {"q": "Antibiotics work against which of these?", "options": ["Viruses", "Bacteria", "Neither", "Both equally"], "answer": 1, "explain": "They target parts that bacteria have and viruses lack.", "topic": "Medicine"},
      {"q": "What does a randomised trial leave to chance?", "options": ["Who pays", "The result", "The dose", "Who gets which treatment"], "answer": 3, "explain": "Chance makes the groups alike.", "topic": "Medicine"},
      {"q": "How many chromosomes does a typical human body cell have?", "options": ["46", "23", "44", "48"], "answer": 0, "explain": "They come in 23 pairs.", "topic": "Genetics"},
      {"q": "Which gas do plants take in for photosynthesis?", "options": ["Carbon dioxide", "Hydrogen", "Oxygen", "Nitrogen"], "answer": 0, "explain": "It supplies the carbon for sugar.", "topic": "Biology"},
      {"q": "In DNA, adenine (A) pairs with:", "options": ["Thymine", "Uracil", "Cytosine", "Guanine"], "answer": 0, "explain": "A pairs with T, and G with C.", "topic": "Genetics"},
      {"q": "Which study habit has the best evidence?", "options": ["Studying all night", "Highlighting", "Testing yourself over several days", "Rereading"], "answer": 2, "explain": "Retrieval and spacing both strengthen memory.", "topic": "Psychology"},
      {"q": "You stay in a bad film because you paid for the ticket. This is the:", "options": ["Sunk cost fallacy", "Halo effect", "Placebo effect", "Bystander effect"], "answer": 0, "explain": "The money is spent either way.", "topic": "Psychology"},
      {"q": "Smallpox is special because it is:", "options": ["the only human disease eradicated so far", "spread by mosquitoes", "caused by bacteria", "the oldest disease"], "answer": 0, "explain": "The WHO declared it gone in 1980. Rinderpest, a cattle disease, followed in 2011.", "topic": "Medicine"},
    ],
  },
  {
    slug: "gk-society-1", title: "General knowledge: How Society Works", exam: "general", subject: "Politics, economics and law", difficulty: "Medium", minutes: 10,
    questions: [
      {"q": "In a parliamentary system, the government must keep the confidence of:", "options": ["the press", "the courts", "the army", "the lower house"], "answer": 3, "explain": "Losing a confidence vote can end the government.", "topic": "Politics"},
      {"q": "Which voting system is used for India's Lok Sabha?", "options": ["Two rounds", "Party lists", "Ranked choice", "First past the post"], "answer": 3, "explain": "The candidate with most votes in each constituency wins.", "topic": "Politics"},
      {"q": "Who wrote The Spirit of the Laws, on separating powers?", "options": ["Karl Marx", "Voltaire", "John Locke", "Montesquieu"], "answer": 3, "explain": "It was published in 1748.", "topic": "Politics"},
      {"q": "Prices are rising by 3% this year after 8% last year. Prices are:", "options": ["flat", "back to normal", "falling", "still rising, but more slowly"], "answer": 3, "explain": "Lower inflation is a slower rise.", "topic": "Economics"},
      {"q": "A good harvest usually makes the price of wheat:", "options": ["fall", "double", "stay fixed", "rise"], "answer": 0, "explain": "Supply shifts right.", "topic": "Economics"},
      {"q": "The best alternative you give up is called the:", "options": ["marginal cost", "sunk cost", "opportunity cost", "fixed cost"], "answer": 2, "explain": "Every choice has one.", "topic": "Economics"},
      {"q": "Who must usually prove the case in a criminal trial?", "options": ["The accused", "The witness", "The prosecution", "The jury"], "answer": 2, "explain": "The accused is presumed innocent.", "topic": "Law"},
      {"q": "Copyright protects:", "options": ["inventions", "ideas", "the way ideas are expressed", "facts"], "answer": 2, "explain": "Inventions are for patents.", "topic": "Law"},
      {"q": "How many member states does the United Nations have?", "options": ["205", "151", "193", "172"], "answer": 2, "explain": "South Sudan became the 193rd in 2011.", "topic": "Politics"},
      {"q": "GDP measures a country's:", "options": ["population", "debt", "yearly output", "happiness"], "answer": 2, "explain": "It counts finished goods and services.", "topic": "Economics"},
    ],
  },
  {
    slug: "gk-earth-space-1", title: "General knowledge: Earth and Space", exam: "general", subject: "Climate, geology, chemistry and astronomy", difficulty: "Medium", minutes: 10,
    questions: [
      {"q": "Which gas makes up most of the air?", "options": ["Oxygen", "Carbon dioxide", "Nitrogen", "Argon"], "answer": 2, "explain": "About 78% is nitrogen.", "topic": "Earth"},
      {"q": "The Himalayas formed because:", "options": ["the sea dried up", "volcanoes erupted", "a meteorite struck", "two continents collided"], "answer": 3, "explain": "The Indian plate is still pushing into Asia.", "topic": "Geology"},
      {"q": "Why do we have seasons?", "options": ["The Moon", "The tilt of the Earth's axis", "Ocean currents", "Distance from the Sun"], "answer": 1, "explain": "The Earth is actually nearest the Sun in January.", "topic": "Earth"},
      {"q": "Roughly how old is the Earth?", "options": ["4.5 billion years", "6,000 years", "13.8 billion years", "66 million years"], "answer": 0, "explain": "Dating of meteorites gives 4.54 billion.", "topic": "Geology"},
      {"q": "Which planet is the hottest?", "options": ["Mars", "Mercury", "Venus", "Jupiter"], "answer": 2, "explain": "Its thick carbon dioxide air traps heat.", "topic": "Space"},
      {"q": "What is a light-year?", "options": ["A brightness", "A distance", "A speed", "A length of time"], "answer": 1, "explain": "About 9.46 trillion kilometres.", "topic": "Space"},
      {"q": "The Sun gets its energy from:", "options": ["burning gas", "nuclear fusion", "gravity alone", "nuclear fission"], "answer": 1, "explain": "Hydrogen fuses into helium in the core.", "topic": "Space"},
      {"q": "A liquid with pH 3 compared with pH 5 has:", "options": ["twice the acidity", "20 times", "100 times the hydrogen ions", "half the acidity"], "answer": 2, "explain": "Each step is a factor of ten.", "topic": "Chemistry"},
      {"q": "Which element has the symbol Na?", "options": ["Neon", "Nitrogen", "Sodium", "Nickel"], "answer": 2, "explain": "From the Latin natrium.", "topic": "Chemistry"},
      {"q": "Most of the Earth's fresh water is in:", "options": ["lakes", "rivers", "ice sheets and glaciers", "clouds"], "answer": 2, "explain": "Roughly two-thirds is locked in ice.", "topic": "Earth"},
    ],
  },
  {
    slug: "gk-words-ideas-1", title: "General knowledge: Words, Art and Ideas", exam: "general", subject: "Language, literature, art and philosophy", difficulty: "Medium", minutes: 10,
    questions: [
      {"q": "Which of these languages is not Indo-European?", "options": ["Spanish", "Persian", "Tamil", "Hindi"], "answer": 2, "explain": "Tamil is Dravidian.", "topic": "Language"},
      {"q": "Writing in Mesopotamia began mostly as:", "options": ["poems", "accounts", "prayers", "maps"], "answer": 1, "explain": "Clerks recorded grain and beer.", "topic": "Language"},
      {"q": "Who wrote Gitanjali?", "options": ["Kalidasa", "Rabindranath Tagore", "Premchand", "R. K. Narayan"], "answer": 1, "explain": "Tagore won the Nobel Prize in 1913.", "topic": "Literature"},
      {"q": "Who created Sherlock Holmes?", "options": ["Arthur Conan Doyle", "G. K. Chesterton", "Agatha Christie", "Edgar Allan Poe"], "answer": 0, "explain": "Holmes first appeared in 1887.", "topic": "Literature"},
      {"q": "Lines running away from the viewer meet at the:", "options": ["vanishing point", "golden ratio", "focal length", "horizon tilt"], "answer": 0, "explain": "The basis of linear perspective.", "topic": "Art"},
      {"q": "Mixing red and green light gives:", "options": ["blue", "purple", "brown", "yellow"], "answer": 3, "explain": "Light adds. Paint behaves differently.", "topic": "Art"},
      {"q": "Two notes an octave apart have frequencies in the ratio:", "options": ["3 to 2", "2 to 1", "4 to 3", "5 to 4"], "answer": 1, "explain": "They sound so alike that they share a name.", "topic": "Music"},
      {"q": "Which thinker left \"I think, therefore I am\"?", "options": ["Descartes", "Hume", "Kant", "Plato"], "answer": 0, "explain": "He was looking for something he couldn't doubt.", "topic": "Philosophy"},
      {"q": "Judging acts only by their results is called:", "options": ["deontology", "consequentialism", "stoicism", "scepticism"], "answer": 1, "explain": "Utilitarianism is the best-known form.", "topic": "Philosophy"},
      {"q": "The Ship of Theseus is a puzzle about:", "options": ["courage", "identity", "justice", "navigation"], "answer": 1, "explain": "If every plank is replaced, is it the same ship?", "topic": "Philosophy"},
    ],
  },
];

export const QUIZZES: Quiz[] = [...CORE, ...RESEARCH_QUIZZES];

export function quizBySlug(slug: string) {
  return QUIZZES.find((q) => q.slug === slug);
}
