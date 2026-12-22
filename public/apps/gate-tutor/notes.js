/* From the original GateOverflow chatbot's own study notes */
window.GateNotes = [
[
"GATE overview",
"What is GATE?",
"The **Graduate Aptitude Test in Engineering (GATE)** is a national-level exam in India jointly conducted by IISc Bengaluru and seven IITs on behalf of the National Coordination Board. Scores are used for postgraduate admissions (M.Tech/MS/PhD) and for recruitment by many public-sector undertakings (PSUs).\n Every paper includes a common **General Aptitude (GA)** section worth 15 marks. The remaining 85 marks cover the subject syllabus. Question types are Multiple Choice (MCQ), Multiple Select (MSQ), and Numerical Answer Type (NAT). MCQs carry negative marking; MSQs and NATs do not."
],
[
"GATE overview",
"GATE CS (Computer Science & Information Technology) — syllabus pillars",
"1. **Engineering Mathematics** — discrete maths, linear algebra, calculus, probability & statistics.\n2. **Digital Logic** — number systems, combinational & sequential circuits.\n3. **Computer Organisation & Architecture** — pipelining, memory hierarchy, I/O.\n4. **Programming & Data Structures** — C programming, arrays, stacks, queues, linked lists, trees, graphs, hashing.\n5. **Algorithms** — searching, sorting, asymptotic analysis, greedy, divide & conquer, dynamic programming, graph algorithms.\n6. **Theory of Computation** — regular & context-free languages, automata, Turing machines, undecidability.\n7. **Compiler Design** — lexical analysis, parsing, syntax-directed translation, intermediate code, optimisation.\n8. **Operating Systems** — processes, threads, CPU scheduling, synchronisation, deadlock, memory management, file systems.\n9. **Databases** — ER model, relational algebra, SQL, normalisation, transactions & concurrency control, indexing.\n10. **Computer Networks** — OSI/TCP-IP model, switching, routing, transport, application protocols, network security basics."
],
[
"GATE overview",
"GATE DA (Data Science & Artificial Intelligence) — syllabus pillars",
"(GATE DA is a dedicated paper introduced in 2024.)\n\n1. **Probability & Statistics** — distributions, conditional probability, Bayes' theorem, hypothesis testing, confidence intervals.\n2. **Linear Algebra** — vector spaces, eigenvalues/eigenvectors, projections, SVD, matrix decompositions.\n3. **Calculus & Optimisation** — derivatives, gradients, maxima/minima, gradient-based optimisation.\n4. **Programming, Data Structures & Algorithms** — Python, basic complexity.\n5. **Database Management & Warehousing** — SQL, data modelling.\n6. **Machine Learning** — supervised (regression, classification, SVM, trees, ensembles), unsupervised (clustering, PCA), bias–variance, cross-validation, evaluation metrics.\n7. **Artificial Intelligence** — search, logic, reasoning under uncertainty.\n8. **Deep Learning** — perceptrons, feed-forward networks, back-propagation, CNNs, RNNs, regularisation."
],
[
"GATE overview",
"Quick exam-strategy notes",
"- Master **General Aptitude** and **Engineering Mathematics** first — high return on effort across both papers.\n- Practise **previous-year questions (PYQs)** under timed conditions; pattern recognition matters as much as concepts.\n- For NAT questions, watch units and rounding; for MCQs, remember the negative marking and avoid blind guessing.\n- Maintain a one-page formula/complexity cheat-sheet per subject and revise it weekly.\n- Track accuracy, not just attempts, in mock tests to find weak topics."
],
[
"Exam strategy",
"Exam pattern (both CS and DA papers)",
"- **Duration:** 3 hours, computer-based test (CBT).\n- **Total marks:** 100. **65 questions.**\n- **Sections:** General Aptitude (15 marks) + core subject (85 marks).\n- **Question types:** MCQ (one correct, negative marking), MSQ (multiple select, no negative marking), and NAT (numerical answer type, no negative marking).\n- **Negative marking (MCQ only):** 1-mark question → −1/3; 2-mark question → −2/3. No negative marking for MSQ or NAT.\n- **Virtual calculator** is provided on screen."
],
[
"Exam strategy",
"High-weight areas",
"- **GATE CS:** Algorithms, Data Structures, Operating Systems, DBMS, Computer Networks, Theory of Computation, Compiler Design, Computer Organisation, Digital Logic, Discrete Maths, Engineering Maths, Aptitude.\n- **GATE DA:** Probability & Statistics, Linear Algebra, Calculus & Optimisation, Programming/DS&A basics, Machine Learning, AI, Database & data warehousing, Aptitude."
],
[
"Exam strategy",
"Preparation strategy",
"1. **Know the syllabus & pattern cold** — download the official syllabus first.\n2. **Build concepts** from standard sources (NPTEL, standard textbooks), then make short formula/concept notes (like the seed notes here).\n3. **Practise PYQs relentlessly** — GateOverflow's previous-year question bank (CS, DA, plus ISRO/NIELIT/UGC-NET/TIFR) is the single most effective resource. Solve topic-wise, then full papers.\n4. **Time-bound mock tests** — simulate the 3-hour CBT; analyse mistakes.\n5. **Revision cycles** — spaced repetition of formulas, standard results and common pitfalls (e.g. Belady's anomaly, pumping lemma, BCNF determinants).\n6. **Aptitude & maths are free marks** — don't neglect the 15-mark aptitude section; it has high ROI."
],
[
"GateOverflow guide",
"What GateOverflow is",
"GateOverflow (GO) is the largest free community-driven Q&A platform for **GATE Computer Science (CS/IT) and Data Science & AI (DA)** preparation, founded by Arjun Suresh. It hosts a massive, curated database of **previous-year questions (PYQs)** with crowd-sourced answers, explanations and discussion. Scale (approx): ~84k questions, ~109k answers, ~291k comments, ~254k users."
],
[
"GateOverflow guide",
"Main navigation & pages",
"- **Questions / All Activity / Recent** — the live feed of questions and posts.\n- **Hot!** — currently popular/active questions.\n- **Unanswered** — questions still needing an answer (good for contributors).\n- **Tags** — browse questions by topic tag (e.g., `algorithms`, `dbms`).\n- **Users** — member list, ranked by points/reputation.\n- **Ask a Question** — post your own doubt to the community.\n- **Categories** — questions are organised into subject categories (see below).\n- **Exam Category** — browse questions grouped by exam (GATE CSE/DA, ISRO, NIELIT, UGC-NET, TIFR, etc.).\n- **Blog** — articles, interview experiences, announcements, strategy posts.\n- **Badges** — gamified achievements earned for activity and quality.\n- **GO Timeline** — a chronological view of activity.\n- **Chat** — community chat (log in to post); **Chat Logs** archives it.\n- **FAQ** — official \"how to use GateOverflow\" help.\n- **Search tips** — documentation for the advanced search syntax (below)."
],
[
"GateOverflow guide",
"Question categories (subjects)",
"General Aptitude, Engineering Mathematics, Digital Logic, Programming & Data Structures, Algorithms, Theory of Computation, Compiler Design, Operating System, Databases, CO & Architecture, Computer Networks, Artificial Intelligence, Machine Learning, Data Mining & Warehousing, Non-GATE CSE, Admissions, Exam Queries, Placement/Job Queries, Projects, Others."
],
[
"GateOverflow guide",
"Previous-year questions (PYQs)",
"The core of GO. Every question links to a thread with the official answer, multiple solution approaches, and discussion. PYQs are tagged by exam and year (e.g., `gatecse-2021`, `gateit-2008`) and by subject. URLs look like `https://gateoverflow.in/<id>/<slug>` — e.g. `https://gateoverflow.in/1723/gate-cse-1998-question-9`."
],
[
"GateOverflow guide",
"Advanced search syntax (very useful)",
"On the search box you can use:\n- `tag:apple` — questions with a tag · `-tag:apple` — exclude a tag\n- `user:martin` — by author · `title:apple` — in the title · `content:apple` — in body\n- `+apple` — force-match a term\n- `views:100` · `score:10` · `answers:2` — numeric filters\n- `isaccepted:true` — has an accepted answer · `isclosed:true` — closed questions"
],
[
"GateOverflow guide",
"Community mechanics",
"- **Ask / Answer / Comment** on questions (log in first).\n- **Up/down-vote** questions and answers; **accept** the best answer to your own question.\n- **Points & reputation** accrue from votes and accepted answers; the **Users** page ranks members.\n- **Badges** reward milestones (asking, answering, editing, popularity, etc.).\n- **Corrections** / **Flagged Posts** — report errors or problematic content."
],
[
"GateOverflow guide",
"GO PDFs, the Book Viewer & hardcopy",
"- **GO PDFs** — GateOverflow compiles all PYQs (subject-wise and exam-wise) into free downloadable PDF books (e.g., \"GO PDFs for GATE CSE 2027\"). These are the same compiled PYQ collections this chatbot ingests.\n- **Book / PDF Viewer** (`/book`) — read those previous-year GATE PDFs online in the browser.\n- **GO Hardcopy** — printed editions of the GateOverflow book can be ordered."
],
[
"GateOverflow guide",
"GO Classes & Test Series",
"- **GO Classes** — GateOverflow's structured video courses for GATE CSE/DA.\n- **Test Series** — full-length and topic mock tests (e.g., GATE CSE Test Series), often bundled with GO Classes."
],
[
"GateOverflow guide",
"Tools & utilities",
"- **Rank Predictor** — estimate your GATE rank from your expected marks.\n- **GATE CSE Marks Distribution** — analysis of marks/score distributions.\n- **GO Feature Awareness Videos** — short videos explaining site features.\n- **Testimonials**, **Refund Policy**, **Terms & Conditions**, **Privacy**, **Contact Us**, **Send feedback** — standard info/help pages."
],
[
"GateOverflow guide",
"Sister site",
"- **Aptitude Overflow** (aptitudeoverflow.in) — the same model for general aptitude / other exams."
],
[
"GateOverflow guide",
"Common \"how do I…?\" answers",
"- **Find PYQs on a topic:** use Tags (e.g., `tag:dbms`) or the subject category; or search `tag:dbms isaccepted:true`.\n- **Find a specific year's paper:** browse the Exam Category, or search the exam tag like `gatecse-2022`.\n- **Read the PYQ PDFs online:** open the Book Viewer at `/book`.\n- **Predict my rank:** use the Rank Predictor with your expected marks.\n- **Ask a doubt:** log in → \"Ask a Question\" → add a clear title, body and tags.\n- **Get recognised:** answer unanswered questions and earn points/badges."
]
];
