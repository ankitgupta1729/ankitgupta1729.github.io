// Practice questions with worked solutions. Topics follow each exam's syllabus;
// these are practice items, not transcripts of official papers.
export interface PQ { id: string; exam: string; subject: string; topic: string; title: string; q: string; a: string }
import { RESEARCH_PRACTICE } from "./practice-research";
const CORE: PQ[] = [
 {
  "id": "p1",
  "exam": "gate",
  "subject": "Computer Science",
  "topic": "Algorithms",
  "title": "Solve the recurrence T(n) = 2T(n/2) + n",
  "q": "Consider the recurrence $T(n) = 2\\,T(n/2) + n$ with $T(1)=1$. What is the asymptotic time complexity of $T(n)$?",
  "a": "By the **Master Theorem**: $a=2,\\ b=2,\\ f(n)=n$. Compare with $n^{\\log_b a}=n^{\\log_2 2}=n^1$. Since $f(n)=\\Theta(n^{\\log_b a})$ (Case 2), $T(n)=\\Theta(n\\log n)$.\n\nThis is exactly the **merge-sort** recurrence — so the answer is $\\boxed{\\Theta(n\\log n)}$.\n\nIntuition without the theorem: the recursion tree has $\\log_2 n$ levels, and **each level does $O(n)$ total work** (top level $n$, next $2\\cdot n/2=n$, …). So total $=n\\cdot\\log n=O(n\\log n)$."
 },
 {
  "id": "p5",
  "exam": "gate",
  "subject": "Computer Science",
  "topic": "",
  "title": "Max elements in a binary heap of height h",
  "q": "A binary heap is stored as an array. What is the **maximum** number of elements in a binary heap of height $h$ (root at height 0)?",
  "a": "A heap is a **complete** binary tree, so it holds the most elements when every level $0..h$ is full: $\\sum_{i=0}^{h} 2^i = 2^{h+1}-1$.\n\n(The minimum, by contrast, is $2^h$.)"
 },
 {
  "id": "p7",
  "exam": "gate",
  "subject": "Computer Science",
  "topic": "Operating Systems",
  "title": "The four necessary conditions for deadlock",
  "q": "State the four **necessary** (Coffman) conditions that must hold simultaneously for a deadlock to occur in an operating system.",
  "a": "All four **Coffman conditions** must hold at the same time:\n\n1. **Mutual exclusion**: a resource is held by one process at a time.\n2. **Hold and wait**: a process keeps what it has while waiting for more.\n3. **No preemption**: resources can't be taken away by force.\n4. **Circular wait**: a closed chain of processes, each waiting for the next.\n\nBreaking any one of them prevents deadlock."
 },
 {
  "id": "p8",
  "exam": "gate",
  "subject": "Computer Science",
  "topic": "DBMS",
  "title": "Candidate key from functional dependencies",
  "q": "Consider relation $R(A,B,C,D)$ with functional dependencies $A\\to B,\\ B\\to C,\\ C\\to D$. What is the candidate key of $R$?",
  "a": "Take the closure of $A$: $A^+ = \\{A\\}\\to\\{A,B\\}\\to\\{A,B,C\\}\\to\\{A,B,C,D\\}$ = all attributes. No proper subset of $\\{A\\}$ exists, so the **only candidate key is $A$** (the relation is in a transitive-dependency chain)."
 },
 {
  "id": "p9",
  "exam": "gate",
  "subject": "Computer Science",
  "topic": "Theory of Computation",
  "title": "Is L = { aⁿbⁿ : n ≥ 0 } regular?",
  "q": "Is the language $L = \\{a^n b^n : n \\ge 0\\}$ regular? Justify your answer.",
  "a": "**No.** Suppose it is regular with pumping length $p$, and take $w=a^pb^p$. In any split $w=xyz$ with $|xy|\\le p$ and $|y|\\ge1$, $y$ is made only of $a$'s. Then $xy^2z$ has more $a$'s than $b$'s, so it isn't in $L$, a contradiction. $L$ is context-free: a stack can match the counts."
 },
 {
  "id": "p10",
  "exam": "gate",
  "subject": "Mathematics",
  "topic": "Linear Algebra",
  "title": "Eigenvalues of [[2,1],[1,2]]",
  "q": "Find the eigenvalues of the matrix $\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$.",
  "a": "Characteristic equation: $\\det\\!\\begin{pmatrix}2-\\lambda & 1\\\\ 1 & 2-\\lambda\\end{pmatrix} = (2-\\lambda)^2 - 1 = 0$.\n\nSo $(2-\\lambda)=\\pm 1 \\Rightarrow \\lambda = 1,\\ 3$. (For a symmetric matrix the eigenvalues are real, as expected.)"
 },
 {
  "id": "p11",
  "exam": "gate",
  "subject": "ECE",
  "topic": "Digital Logic",
  "title": "Simplify the Boolean expression AB + A(B + C) + B(B + C)",
  "q": "Simplify the Boolean expression $AB + A(B+C) + B(B+C)$ to its minimal sum-of-products form.",
  "a": "$AB + AB + AC + B + BC = AB + AC + B + BC$. By absorption, $B$ swallows $AB$ and $BC$, leaving $\\boxed{B + AC}$."
 },
 {
  "id": "p2",
  "exam": "iit-jee",
  "subject": "Physics",
  "topic": "Mechanics",
  "title": "Minimum speed at the top of a vertical circle",
  "q": "A small ball of mass $m$ is attached to a light string and whirled in a **vertical circle** of radius $R$. What is the minimum speed at the **top** of the circle so the string stays taut?",
  "a": "At the top, gravity supplies the centripetal force when the string is on the verge of going slack ($T=0$): $mg = \\dfrac{mv^2}{R}$. Solving, $v_{\\min}=\\sqrt{gR}$."
 },
 {
  "id": "p6",
  "exam": "iit-jee",
  "subject": "Chemistry",
  "topic": "mole concept",
  "title": "Moles of O atoms in 0.25 mol of CO₂",
  "q": "How many moles of oxygen **atoms** are present in $0.25\\ \\text{mol}$ of $\\mathrm{CO_2}$?",
  "a": "One molecule of $\\mathrm{CO_2}$ has **2 oxygen atoms**, so $0.25\\ \\text{mol}\\ \\mathrm{CO_2}$ contains $0.25\\times 2 = 0.5\\ \\text{mol}$ of O atoms."
 },
 {
  "id": "p12",
  "exam": "iit-jee",
  "subject": "Physics",
  "topic": "Kinematics",
  "title": "Angle for maximum projectile range",
  "q": "A projectile is launched from level ground with a fixed speed $v$. At what launch angle is the **horizontal range** maximum, and what is that maximum range?",
  "a": "Range $R=\\dfrac{v^2\\sin 2\\theta}{g}$ is maximum when $\\sin 2\\theta = 1$, i.e. $2\\theta = 90° \\Rightarrow \\theta = 45°$. The maximum range is $R_{\\max}=\\dfrac{v^2}{g}$."
 },
 {
  "id": "p13",
  "exam": "iit-jee",
  "subject": "Mathematics",
  "topic": "Quadratic Equations",
  "title": "Sum and product of roots",
  "q": "If $\\alpha$ and $\\beta$ are the roots of $2x^2 - 5x + 3 = 0$, find $\\alpha + \\beta$ and $\\alpha\\beta$, and hence $\\alpha^2 + \\beta^2$.",
  "a": "$\\alpha+\\beta = \\tfrac{5}{2}$ and $\\alpha\\beta = \\tfrac{3}{2}$. So $\\alpha^2+\\beta^2 = (\\alpha+\\beta)^2 - 2\\alpha\\beta = \\tfrac{25}{4} - 3 = \\tfrac{13}{4}$. Check: the roots are $1$ and $\\tfrac32$, and $1 + \\tfrac94 = \\tfrac{13}{4}$."
 },
 {
  "id": "p14",
  "exam": "iit-jee",
  "subject": "Physics",
  "topic": "Electrostatics",
  "title": "Energy stored in a charged capacitor",
  "q": "A capacitor of capacitance $C$ is charged to a potential difference $V$. Write the expression for the energy stored, and find the energy if $C = 2\\ \\mu F$ and $V = 100\\ \\text{V}$.",
  "a": "$U = \\tfrac12 CV^2 = \\tfrac12 (2\\times10^{-6})(100)^2 = 10^{-2}\\ \\text{J} = 0.01\\ \\text{J}$."
 },
 {
  "id": "p15",
  "exam": "iit-jee",
  "subject": "Chemistry",
  "topic": "Ionic Equilibrium",
  "title": "PH of 0.001 M HCl",
  "q": "What is the pH of a $0.001\\ \\text{M}$ aqueous solution of HCl at 25 °C?",
  "a": "HCl is a strong acid and dissociates completely, so $[\\mathrm{H^+}] = 10^{-3}\\ \\text{M}$. Thus $\\text{pH} = -\\log_{10}(10^{-3}) = 3$."
 },
 {
  "id": "p16",
  "exam": "iit-jee",
  "subject": "Mathematics",
  "topic": "Integral Calculus",
  "title": "Evaluate ∫₀^(π/2) sin²x dx",
  "q": "Evaluate the definite integral $\\displaystyle\\int_0^{\\pi/2} \\sin^2 x \\, dx$.",
  "a": "Use $\\sin^2x = \\tfrac{1-\\cos2x}{2}$: $\\left[\\tfrac{x}{2} - \\tfrac{\\sin 2x}{4}\\right]_0^{\\pi/2} = \\tfrac{\\pi}{4}$. Shortcut: $\\sin^2$ and $\\cos^2$ have equal integrals here and add up to $\\tfrac{\\pi}{2}$, so each is half of that."
 },
 {
  "id": "p17",
  "exam": "neet",
  "subject": "Biology",
  "topic": "Genetics",
  "title": "Phenotypic ratio of a monohybrid cross",
  "q": "In a monohybrid cross between two heterozygous tall pea plants $(Tt \\times Tt)$, what is the expected **phenotypic** ratio in the F₂ generation?",
  "a": "$Tt \\times Tt$ gives genotypes $1\\,TT : 2\\,Tt : 1\\,tt$. Since $T$ (tall) is dominant, the **phenotypic ratio is $3$ tall $: 1$ short** ($3:1$)."
 },
 {
  "id": "p18",
  "exam": "neet",
  "subject": "Biology",
  "topic": "Molecular Biology",
  "title": "Chargaff's rule for DNA base composition",
  "q": "If a double-stranded DNA molecule has 20% adenine, what are the percentages of thymine, guanine and cytosine according to **Chargaff's rule**?",
  "a": "$A=T$ and $G=C$. So T is 20%, which leaves 60% for G and C together: **G = 30%, C = 30%**."
 },
 {
  "id": "p19",
  "exam": "neet",
  "subject": "Physics",
  "topic": "Ray Optics",
  "title": "Image distance from the lens formula",
  "q": "An object is placed $30\\ \\text{cm}$ in front of a convex lens of focal length $20\\ \\text{cm}$. Find the position and nature of the image.",
  "a": "$\\tfrac1v = \\tfrac1f + \\tfrac1u = \\tfrac1{20} - \\tfrac1{30} = \\tfrac1{60}$, so $v = +60\\ \\text{cm}$. The image is **real, inverted and twice the size** ($m = v/u = -2$), on the far side of the lens."
 },
 {
  "id": "p20",
  "exam": "neet",
  "subject": "Chemistry",
  "topic": "Chemical Bonding",
  "title": "Hybridization of carbon in ethyne (C₂H₂)",
  "q": "What is the hybridization of each carbon atom in ethyne (acetylene), $\\mathrm{H{-}C{\\equiv}C{-}H}$?",
  "a": "Each carbon in $\\mathrm{H{-}C{\\equiv}C{-}H}$ forms **2 sigma bonds** (one C–H, one C–C) and no lone pairs, so it is **sp hybridized** (the triple bond adds two π bonds from unhybridized p-orbitals). The molecule is linear."
 },
 {
  "id": "p21",
  "exam": "neet",
  "subject": "Biology",
  "topic": "Plant Physiology",
  "title": "Site of the light reaction of photosynthesis",
  "q": "In which part of the chloroplast does the **light reaction** of photosynthesis take place?",
  "a": "In the **thylakoid membranes**, stacked as grana, where the pigments and the electron transport chain sit. The Calvin cycle runs in the stroma."
 },
 {
  "id": "p4",
  "exam": "isi-cmi",
  "subject": "Mathematics",
  "topic": "Combinatorics",
  "title": "Number of diagonals of a convex polygon",
  "q": "How many diagonals does a convex polygon with $n$ sides have? Derive the formula.",
  "a": "Each vertex joins to $n-3$ non-adjacent vertices by a diagonal, giving $n(n-3)$ endpoints — but every diagonal is counted at both ends, so divide by 2: $\\dfrac{n(n-3)}{2}$."
 },
 {
  "id": "p22",
  "exam": "isi-cmi",
  "subject": "Mathematics",
  "topic": "Number Theory",
  "title": "Trailing zeros of 100!",
  "q": "How many trailing zeros does $100!$ (100 factorial) have when written in decimal?",
  "a": "Trailing zeros come from factors of 10 = 2×5, and 5s are scarcer. Count multiples of 5: $\\lfloor 100/5\\rfloor + \\lfloor 100/25\\rfloor = 20 + 4 = 24$. So $100!$ ends in **24 zeros**."
 },
 {
  "id": "p23",
  "exam": "isi-cmi",
  "subject": "Statistics",
  "topic": "Probability",
  "title": "Probability of at least one six in four throws",
  "q": "A fair die is thrown 4 times. What is the probability of getting **at least one** six?",
  "a": "Go through the complement. The chance of no six is $(5/6)^4 = \\tfrac{625}{1296}$, so at least one six has probability $1-\\tfrac{625}{1296} = \\tfrac{671}{1296} \\approx 0.518$."
 },
 {
  "id": "p24",
  "exam": "isi-cmi",
  "subject": "Mathematics",
  "topic": "Sequences & Limits",
  "title": "Evaluate the limit of (1 + 1/n)ⁿ",
  "q": "Evaluate $\\displaystyle\\lim_{n\\to\\infty}\\left(1 + \\frac{1}{n}\\right)^{n}$ and name the constant it converges to.",
  "a": "The limit is $e \\approx 2.71828$, **Euler's number**. Taking logs, $n\\ln(1+\\tfrac1n) \\to 1$, so the expression tends to $e^1$."
 },
 {
  "id": "p3",
  "exam": "cat",
  "subject": "Quant",
  "topic": "Arithmetic",
  "title": "Successive percentage change in price",
  "q": "The price of an article is first increased by 20% and then decreased by 20%. What is the net percentage change in the price?",
  "a": "Take price $=100$. After $+20\\%$: $120$. After $-20\\%$ of $120$: $120\\times0.8=96$. Net change $=96-100=-4$, i.e. a **4% decrease**.\n\nShortcut: successive $+a\\%,-a\\%$ always gives a net $-\\dfrac{a^2}{100}\\% = -\\dfrac{400}{100}=-4\\%$."
 },
 {
  "id": "p25",
  "exam": "cat",
  "subject": "Quant",
  "topic": "Time–Speed–Distance",
  "title": "When do two approaching trains meet?",
  "q": "Two trains are $120\\ \\text{km}$ apart and move toward each other at $40\\ \\text{km/h}$ and $20\\ \\text{km/h}$. After how long do they meet?",
  "a": "They approach each other, so add speeds: relative speed $= 40+20 = 60\\ \\text{km/h}$. Time $= \\dfrac{\\text{distance}}{\\text{relative speed}} = \\dfrac{120}{60} = 2\\ \\text{hours}$."
 },
 {
  "id": "p26",
  "exam": "cat",
  "subject": "Quant",
  "topic": "Profit & Loss",
  "title": "Profit percentage from a CP:SP ratio",
  "q": "If the ratio of the cost price to the selling price of an article is $4:5$, what is the profit percentage?",
  "a": "With cost 4 and price 5, profit is 1 on a cost of 4: $\\tfrac14\\times100 = \\mathbf{25\\%}$."
 },
 {
  "id": "p27",
  "exam": "cat",
  "subject": "DILR",
  "topic": "Logical Reasoning",
  "title": "Seating arrangement deduction",
  "q": "Five friends A, B, C, D, E sit in a row. A is not at either end, B is immediately to the right of A, and C is at the left end. List one valid arrangement and explain your reasoning.",
  "a": "C takes seat 1. A isn't at an end and B sits right after A, so the pair AB can take seats 2 and 3, or 3 and 4, or 4 and 5. One valid order is **C A B D E**. D and E fill the other two seats either way."
 },
 {
  "id": "p28",
  "exam": "upsc",
  "subject": "Polity",
  "topic": "Indian Polity",
  "title": "Which writ secures release from unlawful detention?",
  "q": "Which constitutional writ is issued by a court to secure the release of a person who has been **unlawfully detained**?",
  "a": "**Habeas corpus** (Latin: 'you shall have the body'). The court orders the detaining authority to produce the person and justify the detention; if it's unlawful, the person is released. It safeguards Article 21 (right to life & personal liberty)."
 },
 {
  "id": "p29",
  "exam": "upsc",
  "subject": "Economy",
  "topic": "Indian Economy",
  "title": "What does fiscal deficit measure?",
  "q": "Define **fiscal deficit**. How does it differ from the revenue deficit?",
  "a": "**Fiscal deficit** is total expenditure minus total receipts *excluding borrowings*, so it equals what the government must borrow that year. **Revenue deficit** covers only the revenue account: revenue expenditure minus revenue receipts."
 },
 {
  "id": "p30",
  "exam": "upsc",
  "subject": "Science & Tech",
  "topic": "Science & Technology",
  "title": "Chandrayaan-3 landing region",
  "q": "Near which region of the Moon did India's **Chandrayaan-3** mission soft-land its Vikram lander in 2023, making India the first country to do so?",
  "a": "Near the Moon's **south pole**, on 23 August 2023. India was the first country to soft-land in that region."
 },
 {
  "id": "p31",
  "exam": "gate",
  "subject": "Computer Science",
  "topic": "Algorithms",
  "title": "Does Dijkstra work with negative edge weights?",
  "q": "Can Dijkstra's shortest-path algorithm be used correctly on a graph with **negative edge weights**? Justify, and name an algorithm that handles them.",
  "a": "**Not reliably.** Dijkstra fixes a vertex's distance the moment it leaves the queue, and a negative edge found later could still lower it. Use **Bellman–Ford**, $O(VE)$, which also detects negative cycles."
 },
 {
  "id": "p32",
  "exam": "gate",
  "subject": "Computer Science",
  "topic": "Operating systems",
  "title": "Page faults with FIFO replacement",
  "q": "A process is given 3 frames. For the reference string $1,2,3,4,1,2,5,1,2,3,4,5$, how many page faults occur under **FIFO** page replacement?",
  "a": "**9 faults.** In order: 1, 2, 3, 4, 1, 2 and 5 all miss (7), then 1 and 2 hit, 3 and 4 miss (9), and 5 hits. This is Bélády's anomaly string: with 4 frames FIFO does worse, at 10 faults."
 },
 {
  "id": "p33",
  "exam": "gate",
  "subject": "Mathematics",
  "topic": "Probability",
  "title": "Probability that two dice sum to 7",
  "q": "Two fair dice are rolled. What is the probability that the sum of the numbers shown is exactly $7$?",
  "a": "Six of the 36 equally likely pairs add to 7: (1,6), (2,5), (3,4) and their reverses. So the probability is $\\tfrac{6}{36} = \\tfrac16$."
 },
 {
  "id": "p34",
  "exam": "iit-jee",
  "subject": "Physics",
  "topic": "Oscillations",
  "title": "Time period of a simple pendulum",
  "q": "A simple pendulum has length $L = 1\\ \\text{m}$. Taking $g = \\pi^2\\ \\text{m/s}^2$, find its time period of oscillation.",
  "a": "$T = 2\\pi\\sqrt{\\dfrac{L}{g}} = 2\\pi\\sqrt{\\dfrac{1}{\\pi^2}} = 2\\pi\\cdot\\dfrac{1}{\\pi} = 2\\ \\text{s}$. The clever choice $g=\\pi^2$ makes the $\\pi$'s cancel."
 },
 {
  "id": "p35",
  "exam": "iit-jee",
  "subject": "Chemistry",
  "topic": "Redox",
  "title": "Oxidation number of Mn in KMnO₄",
  "q": "What is the oxidation number of manganese in potassium permanganate, $\\mathrm{KMnO_4}$?",
  "a": "K is $+1$ and each O is $-2$: $1 + x + 4(-2) = 0$, so $x = \\mathbf{+7}$."
 },
 {
  "id": "p36",
  "exam": "iit-jee",
  "subject": "Mathematics",
  "topic": "Application of Derivatives",
  "title": "Maximum value of f(x) = x(10 − x)",
  "q": "Find the maximum value of $f(x) = x(10 - x)$ for real $x$, and the value of $x$ at which it occurs.",
  "a": "Complete the square: $f(x) = 25 - (x-5)^2$. The maximum is **25, at $x = 5$**. Calculus agrees: $f'(x) = 10 - 2x = 0$."
 },
 {
  "id": "p37",
  "exam": "iit-jee",
  "subject": "Physics",
  "topic": "Current Electricity",
  "title": "Two resistors in parallel",
  "q": "Two resistors of $6\\ \\Omega$ and $3\\ \\Omega$ are connected in **parallel**. What is their equivalent resistance?",
  "a": "$R = \\dfrac{6\\times3}{6+3} = 2\\ \\Omega$. A parallel combination is always smaller than its smallest resistor."
 },
 {
  "id": "p38",
  "exam": "neet",
  "subject": "Biology",
  "topic": "Human Physiology",
  "title": "Number of chambers in the human heart",
  "q": "How many chambers does the human heart have, and name them.",
  "a": "**Four chambers**: two upper **atria** (right & left atrium) and two lower **ventricles** (right & left ventricle). The right side handles deoxygenated blood, the left side oxygenated."
 },
 {
  "id": "p39",
  "exam": "neet",
  "subject": "Chemistry",
  "topic": "Atomic Structure",
  "title": "Electronic configuration of chlorine (Z = 17)",
  "q": "Write the electronic configuration of a chlorine atom (atomic number $Z = 17$).",
  "a": "$1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^5$, or $[\\mathrm{Ne}]\\,3s^2\\,3p^5$. With seven valence electrons, chlorine readily gains one."
 },
 {
  "id": "p40",
  "exam": "neet",
  "subject": "Physics",
  "topic": "Work–Energy",
  "title": "Work done by a constant force",
  "q": "A constant force of $10\\ \\text{N}$ moves a body $5\\ \\text{m}$ in the direction of the force. How much work is done?",
  "a": "$W = Fd\\cos\\theta = 10 \\times 5 \\times \\cos0° = 50\\ \\text{J}$."
 },
 {
  "id": "p41",
  "exam": "isi-cmi",
  "subject": "Mathematics",
  "topic": "Inequalities",
  "title": "Prove AM ≥ GM for two positive reals",
  "q": "For positive reals $a$ and $b$, prove that $\\dfrac{a+b}{2} \\ge \\sqrt{ab}$, with equality iff $a = b$.",
  "a": "Since squares are non-negative, $(\\sqrt{a}-\\sqrt{b})^2 \\ge 0$. Expanding: $a - 2\\sqrt{ab} + b \\ge 0 \\Rightarrow a+b \\ge 2\\sqrt{ab} \\Rightarrow \\dfrac{a+b}{2}\\ge\\sqrt{ab}$. Equality holds iff $\\sqrt{a}=\\sqrt{b}$, i.e. $a=b$. $\\blacksquare$"
 },
 {
  "id": "p42",
  "exam": "isi-cmi",
  "subject": "Mathematics",
  "topic": "Number Theory",
  "title": "Last digit of 7^100",
  "q": "What is the **units digit** (last digit) of $7^{100}$?",
  "a": "Units digits of powers of 7 repeat every four: 7, 9, 3, 1. Since $100$ is a multiple of 4, the last digit is **1**."
 },
 {
  "id": "p43",
  "exam": "isi-cmi",
  "subject": "Statistics",
  "topic": "Statistics",
  "title": "Mean of first n natural numbers",
  "q": "What is the arithmetic mean of the first $n$ natural numbers $1, 2, \\dots, n$?",
  "a": "$\\dfrac{1}{n}\\cdot\\dfrac{n(n+1)}{2} = \\dfrac{n+1}{2}$."
 },
 {
  "id": "p44",
  "exam": "cat",
  "subject": "Quant",
  "topic": "Averages",
  "title": "New average after a number joins",
  "q": "The average of 10 numbers is $20$. If a new number is added and the average becomes $22$, what is the new number?",
  "a": "Sum of the 10 numbers $=10\\times20=200$. After adding the new number $x$, there are 11 numbers averaging 22, so total $=11\\times22=242$. Thus $x=242-200=42$."
 },
 {
  "id": "p45",
  "exam": "cat",
  "subject": "Quant",
  "topic": "Simple & Compound Interest",
  "title": "Simple interest on a principal",
  "q": "Find the simple interest on $₹8000$ at $5\\%$ per annum for $3$ years.",
  "a": "Simple interest $=\\dfrac{P\\cdot R\\cdot T}{100}=\\dfrac{8000\\times5\\times3}{100}=₹1200$."
 },
 {
  "id": "p46",
  "exam": "cat",
  "subject": "Quant",
  "topic": "Number System",
  "title": "Remainder when 2^10 is divided by 7",
  "q": "What is the remainder when $2^{10}$ is divided by $7$?",
  "a": "$2^3 = 8 \\equiv 1 \\pmod 7$, so $2^{10} = (2^3)^3\\cdot2 \\equiv 2$. The remainder is **2**. Check: $1024 = 7\\times146 + 2$."
 },
 {
  "id": "p47",
  "exam": "cat",
  "subject": "VARC",
  "topic": "Verbal Ability",
  "title": "Identify the odd sentence (para-coherence)",
  "q": "Read these statements and decide which one does **not** fit a coherent paragraph: (1) Bees communicate the direction of food via a 'waggle dance'. (2) The angle of the dance encodes the food's bearing relative to the sun. (3) Honey is widely used as a natural sweetener. (4) The duration of the waggle signals distance. Which sentence is the odd one out, and why?",
  "a": "**Sentence 3.** The others describe how the waggle dance encodes direction and distance. Honey as a sweetener has nothing to do with that."
 },
 {
  "id": "p48",
  "exam": "upsc",
  "subject": "History",
  "topic": "Modern History",
  "title": "Who started the Champaran Satyagraha?",
  "q": "Who led the **Champaran Satyagraha** of 1917, the first civil-disobedience movement in colonial India?",
  "a": "**Mahatma Gandhi**, in Champaran, Bihar, against the *tinkathia* system that forced farmers to grow indigo. Raj Kumar Shukla had persuaded him to come."
 },
 {
  "id": "p49",
  "exam": "upsc",
  "subject": "Polity",
  "topic": "Indian Polity",
  "title": "How many Schedules in the Constitution?",
  "q": "How many **Schedules** does the Constitution of India currently have?",
  "a": "**Twelve.** The Constitution began with eight. The Ninth came with the 1st Amendment (1951), the Tenth with the 52nd (1985), the Eleventh with the 73rd and the Twelfth with the 74th (both 1992)."
 },
 {
  "id": "p50",
  "exam": "upsc",
  "subject": "Economy",
  "topic": "Indian Economy",
  "title": "What does GDP stand for?",
  "q": "What does **GDP** stand for, and does it count goods produced by a country's citizens abroad?",
  "a": "**Gross Domestic Product**: the value of final goods and services produced *within* the country in a period. It doesn't count what citizens produce abroad. GNP does, by adding net factor income from abroad."
 },
 {
  "id": "p51",
  "exam": "gate",
  "subject": "Computer Science",
  "topic": "Networks",
  "title": "How many segments in a TCP three-way handshake?",
  "q": "How many segments are exchanged in the TCP **three-way handshake** to establish a connection, and what are their flags?",
  "a": "**Three:** SYN from the client, SYN+ACK from the server, then ACK from the client."
 },
 {
  "id": "p52",
  "exam": "gate",
  "subject": "Computer Science",
  "topic": "Hashing",
  "title": "Load factor of a hash table",
  "q": "A hash table has $m = 1000$ slots and stores $n = 750$ keys. What is its **load factor** $\\alpha$?",
  "a": "$\\alpha = n/m = 750/1000 = 0.75$."
 },
 {
  "id": "p53",
  "exam": "gate",
  "subject": "Computer Science",
  "topic": "DBMS",
  "title": "When is a relation in BCNF?",
  "q": "State the condition for a relation to be in **Boyce–Codd Normal Form (BCNF)**.",
  "a": "For every non-trivial functional dependency $X\\to Y$ that holds, **$X$ must be a superkey**. 3NF is looser: it also allows $Y$ to be made of prime attributes."
 },
 {
  "id": "p54",
  "exam": "gate",
  "subject": "Mathematics",
  "topic": "Linear Algebra",
  "title": "Rank of a 3×3 matrix of all ones",
  "q": "What is the rank of the $3\\times 3$ matrix in which every entry equals $1$?",
  "a": "All three rows are the same, so only one is independent: the rank is **1**."
 },
 {
  "id": "p55",
  "exam": "gate",
  "subject": "Computer Science",
  "topic": "OS scheduling",
  "title": "Average waiting time under SJF",
  "q": "Three processes arrive at time 0 with burst times $6, 8, 7$. Under **non-preemptive Shortest-Job-First**, what is the average waiting time?",
  "a": "SJF orders by burst: $6, 7, 8$. Waiting times $= 0,\\ 6,\\ 13$. Average $= \\dfrac{0+6+13}{3} = \\dfrac{19}{3} \\approx 6.33$ units."
 },
 {
  "id": "p56",
  "exam": "gate",
  "subject": "Computer Science",
  "topic": "Graph Theory",
  "title": "Edges in a minimum spanning tree",
  "q": "A connected undirected graph has $n = 8$ vertices. How many edges does any **spanning tree** of it have?",
  "a": "Every spanning tree on $n$ vertices has $n-1$ edges, so **7**."
 },
 {
  "id": "p57",
  "exam": "gate",
  "subject": "ECE",
  "topic": "Signals & Systems",
  "title": "Nyquist rate for a 4 kHz signal",
  "q": "A signal is band-limited to $4\\ \\text{kHz}$. What is the minimum (Nyquist) sampling rate needed to reconstruct it?",
  "a": "Nyquist rate $= 2\\times$ the highest frequency $= 2\\times 4\\ \\text{kHz} = 8\\ \\text{kHz}$ (i.e. 8000 samples/second)."
 },
 {
  "id": "p58",
  "exam": "iit-jee",
  "subject": "Physics",
  "topic": "Gravitation",
  "title": "Escape velocity from Earth's surface",
  "q": "Write the formula for **escape velocity** from a planet of mass $M$ and radius $R$, and estimate its value for Earth ($g = 9.8\\ \\text{m/s}^2$, $R = 6.4\\times10^6\\ \\text{m}$).",
  "a": "$v_e = \\sqrt{\\dfrac{2GM}{R}} = \\sqrt{2gR}$. Plugging in: $\\sqrt{2\\times 9.8\\times 6.4\\times10^6} \\approx 1.12\\times10^4\\ \\text{m/s} \\approx 11.2\\ \\text{km/s}$."
 },
 {
  "id": "p59",
  "exam": "iit-jee",
  "subject": "Mathematics",
  "topic": "Sequences & Series",
  "title": "Sum of the first 20 natural numbers",
  "q": "Find the sum of the first $20$ terms of the arithmetic progression $1, 2, 3, \\dots$",
  "a": "$\\dfrac{20\\times21}{2} = 210$."
 },
 {
  "id": "p60",
  "exam": "iit-jee",
  "subject": "Physics",
  "topic": "Waves",
  "title": "Apparent frequency (Doppler effect)",
  "q": "A source emitting sound of frequency $f$ moves toward a stationary observer at speed $v_s$. Write the expression for the **apparent frequency** heard (speed of sound $= v$).",
  "a": "$f' = f\\,\\dfrac{v}{v - v_s}$. The source chases its own waves, so the wavelength shortens and the pitch rises."
 },
 {
  "id": "p61",
  "exam": "iit-jee",
  "subject": "Mathematics",
  "topic": "Differential Calculus",
  "title": "Derivative of sin(x²)",
  "q": "Differentiate $y = \\sin(x^2)$ with respect to $x$.",
  "a": "Chain rule: $\\dfrac{dy}{dx} = \\cos(x^2)\\cdot2x = 2x\\cos(x^2)$."
 },
 {
  "id": "p62",
  "exam": "iit-jee",
  "subject": "Chemistry",
  "topic": "Mole Concept",
  "title": "Atoms in 12 g of carbon-12",
  "q": "How many carbon atoms are present in exactly $12\\ \\text{g}$ of carbon-12?",
  "a": "That's one mole: $6.022\\times10^{23}$ atoms."
 },
 {
  "id": "p63",
  "exam": "iit-jee",
  "subject": "Chemistry",
  "topic": "Periodic Table",
  "title": "Group of an element with config [Ne]3s²3p⁵",
  "q": "An element has the electronic configuration $[\\mathrm{Ne}]\\,3s^2 3p^5$. To which group and period of the periodic table does it belong, and what is it?",
  "a": "The outer shell is $n=3$, so **period 3**. It has $2+5 = 7$ valence electrons, so **group 17**. The element is **chlorine**."
 },
 {
  "id": "p64",
  "exam": "iit-jee",
  "subject": "Physics",
  "topic": "Current Electricity",
  "title": "Power dissipated in a resistor",
  "q": "A current of $2\\ \\text{A}$ flows through a $5\\ \\Omega$ resistor. What is the power dissipated?",
  "a": "$P = I^2 R = (2)^2 \\times 5 = 4\\times 5 = 20\\ \\text{W}$."
 },
 {
  "id": "p65",
  "exam": "neet",
  "subject": "Biology",
  "topic": "Respiration",
  "title": "Net ATP yield from glycolysis",
  "q": "What is the **net** gain of ATP molecules per glucose molecule during glycolysis?",
  "a": "Glycolysis produces 4 ATP but consumes 2, so the **net gain is 2 ATP** per glucose (plus 2 NADH)."
 },
 {
  "id": "p66",
  "exam": "neet",
  "subject": "Physics",
  "topic": "Current Electricity",
  "title": "Resistance and length of a wire",
  "q": "If a wire of resistance $R$ is stretched to twice its length (volume constant), what is its new resistance?",
  "a": "Volume stays constant, so doubling the length halves the area. Then $R' = \\rho\\,\\dfrac{2L}{A/2} = \\mathbf{4R}$."
 },
 {
  "id": "p67",
  "exam": "neet",
  "subject": "Chemistry",
  "topic": "Ionic Equilibrium",
  "title": "PH of pure water at 25 °C",
  "q": "What is the pH of pure (neutral) water at $25\\,°\\text{C}$, and why?",
  "a": "**7.** Water ionises slightly, with $[\\mathrm{H^+}] = [\\mathrm{OH^-}] = \\sqrt{10^{-14}} = 10^{-7}\\ \\text{M}$. The value shifts with temperature, though pure water stays neutral."
 },
 {
  "id": "p68",
  "exam": "neet",
  "subject": "Biology",
  "topic": "Human Physiology",
  "title": "Universal donor blood group",
  "q": "Which ABO blood group is the **universal donor**, and why?",
  "a": "**Group O**, and strictly O negative. Its red cells carry no A, B or RhD antigens for the recipient's antibodies to attack."
 },
 {
  "id": "p69",
  "exam": "neet",
  "subject": "Chemistry",
  "topic": "Mole Concept",
  "title": "Molecules in 18 g of water",
  "q": "How many molecules are present in $18\\ \\text{g}$ of water ($\\mathrm{H_2O}$)?",
  "a": "18 g is one mole, so $6.022\\times10^{23}$ molecules."
 },
 {
  "id": "p70",
  "exam": "neet",
  "subject": "Biology",
  "topic": "Genetics",
  "title": "Number of chromosomes in a human somatic cell",
  "q": "How many chromosomes are present in a normal human **somatic** (body) cell?",
  "a": "A normal human somatic cell is diploid with **46 chromosomes** (23 pairs). Gametes are haploid with 23."
 },
 {
  "id": "p71",
  "exam": "isi-cmi",
  "subject": "Mathematics",
  "topic": "Series",
  "title": "Sum 1 + 2 + … + 100",
  "q": "Evaluate $1 + 2 + 3 + \\dots + 100$ and state the general formula for $1 + 2 + \\dots + n$.",
  "a": "Pair the terms (Gauss): $1+2+\\dots+100 = \\dfrac{100\\times101}{2} = 5050$. In general $1+2+\\dots+n = \\dfrac{n(n+1)}{2}$."
 },
 {
  "id": "p72",
  "exam": "isi-cmi",
  "subject": "Mathematics",
  "topic": "Series",
  "title": "Sum of an infinite geometric series",
  "q": "Evaluate $\\displaystyle\\sum_{n=0}^{\\infty} \\frac{1}{2^n} = 1 + \\tfrac12 + \\tfrac14 + \\dots$",
  "a": "A geometric series with $a=1$, $r=\\tfrac12$: $S = \\dfrac{1}{1-\\frac12} = 2$."
 },
 {
  "id": "p73",
  "exam": "isi-cmi",
  "subject": "Statistics",
  "topic": "Probability",
  "title": "Mean of a binomial distribution",
  "q": "For a binomial distribution with $n$ trials and success probability $p$, what is the **mean** (expected number of successes)?",
  "a": "$np$. Write the count as a sum of $n$ indicators, each with mean $p$, and use linearity of expectation."
 },
 {
  "id": "p74",
  "exam": "isi-cmi",
  "subject": "Mathematics",
  "topic": "Combinatorics",
  "title": "Number of subsets of an n-element set",
  "q": "How many subsets (including the empty set and the set itself) does a set with $n$ elements have? Justify.",
  "a": "$2^n$. Each element is either in or out, which is $n$ independent choices of two."
 },
 {
  "id": "p75",
  "exam": "isi-cmi",
  "subject": "Mathematics",
  "topic": "Number Theory",
  "title": "Highest power of 2 dividing 50!",
  "q": "What is the highest power of $2$ that divides $50!$?",
  "a": "Legendre's formula: $\\lfloor50/2\\rfloor + \\lfloor50/4\\rfloor + \\lfloor50/8\\rfloor + \\lfloor50/16\\rfloor + \\lfloor50/32\\rfloor = 25+12+6+3+1 = 47$. So the highest power is $2^{47}$."
 },
 {
  "id": "p76",
  "exam": "cat",
  "subject": "Quant",
  "topic": "Ratio & Proportion",
  "title": "Dividing an amount in a ratio",
  "q": "An amount of $₹1200$ is divided between A and B in the ratio $3:5$. How much does each get?",
  "a": "Total parts $= 3+5 = 8$. One part $= 1200/8 = 150$. So A gets $3\\times150 = ₹450$ and B gets $5\\times150 = ₹750$."
 },
 {
  "id": "p77",
  "exam": "cat",
  "subject": "Quant",
  "topic": "Interest",
  "title": "Compound interest for 2 years",
  "q": "Find the compound interest on $₹10000$ at $10\\%$ per annum compounded annually for $2$ years.",
  "a": "Amount $= 10000\\times1.1^2 = 12100$, so the compound interest is **₹2,100**. Simple interest would give ₹2,000. The extra ₹100 is interest on interest."
 },
 {
  "id": "p78",
  "exam": "cat",
  "subject": "Quant",
  "topic": "Number System",
  "title": "HCF and LCM relationship",
  "q": "The HCF of two numbers is $6$ and their LCM is $60$. If one number is $12$, what is the other?",
  "a": "HCF × LCM equals the product of the two numbers: $\\dfrac{6\\times60}{12} = \\mathbf{30}$."
 },
 {
  "id": "p79",
  "exam": "cat",
  "subject": "Quant",
  "topic": "Time & Work",
  "title": "Combined work rate",
  "q": "A can finish a job in $10$ days and B in $15$ days. Working together, how many days will they take?",
  "a": "Combined rate $= \\tfrac{1}{10} + \\tfrac{1}{15} = \\tfrac{3+2}{30} = \\tfrac{5}{30} = \\tfrac16$ per day, so together they finish in **6 days**."
 },
 {
  "id": "p80",
  "exam": "cat",
  "subject": "Quant",
  "topic": "Mixtures & Alligation",
  "title": "Alligation of two priced rice varieties",
  "q": "Rice at $₹30$/kg is mixed with rice at $₹40$/kg to make a mixture worth $₹34$/kg. In what ratio are they mixed?",
  "a": "By alligation, cheaper to dearer is $(40-34):(34-30) = 6:4 = \\mathbf{3:2}$."
 },
 {
  "id": "p81",
  "exam": "upsc",
  "subject": "Polity",
  "topic": "Indian Polity",
  "title": "Who elects the President of India?",
  "q": "By whom is the **President of India** elected — describe the electoral college.",
  "a": "By an **electoral college** (Article 54): the elected members of both Houses of Parliament, and the elected members of the legislative assemblies of the states and of Delhi and Puducherry. Nominated members don't vote. The election uses proportional representation by single transferable vote."
 },
 {
  "id": "p82",
  "exam": "upsc",
  "subject": "Science & Tech",
  "topic": "Environment",
  "title": "What is the greenhouse effect?",
  "q": "Briefly explain the **greenhouse effect** and name two greenhouse gases.",
  "a": "The atmosphere lets most sunlight in but absorbs much of the infrared the Earth sends back, which keeps the surface warmer. Without it the average would be about −18 °C. Examples: **carbon dioxide** and **methane**."
 },
 {
  "id": "p83",
  "exam": "upsc",
  "subject": "History",
  "topic": "Modern History",
  "title": "Who led the Dandi Salt March?",
  "q": "Who led the **Dandi March (Salt Satyagraha)** of 1930, and what did it protest?",
  "a": "**Mahatma Gandhi** led the Dandi March (March–April 1930), walking ~240 km to Dandi to make salt from seawater — defying the British **salt tax** and launching the Civil Disobedience Movement."
 },
 {
  "id": "p84",
  "exam": "upsc",
  "subject": "Economy",
  "topic": "Indian Economy",
  "title": "What is the repo rate?",
  "q": "What is the **repo rate**, and which institution sets it in India?",
  "a": "The rate at which the **Reserve Bank of India** lends short-term money to banks against government securities. The RBI's Monetary Policy Committee sets it."
 },
 {
  "id": "p85",
  "exam": "upsc",
  "subject": "Polity",
  "topic": "Indian Polity",
  "title": "Minimum age to become President",
  "q": "What is the minimum age required for a person to be eligible for election as **President of India**?",
  "a": "**35 years** (Article 58)."
 },
 {
  "id": "p86",
  "exam": "gate",
  "subject": "Computer Science",
  "topic": "Algorithms",
  "title": "Worst-case comparisons in binary search",
  "q": "What is the worst-case number of comparisons to search a sorted array of $1024$ elements using **binary search**?",
  "a": "Binary search halves the search space each step, so the worst case is $\\lfloor \\log_2 n \\rfloor + 1 = \\lfloor \\log_2 1024 \\rfloor + 1 = 10 + 1 = 11$ comparisons."
 },
 {
  "id": "p87",
  "exam": "gate",
  "subject": "Computer Science",
  "topic": "Networks",
  "title": "One key difference between TCP and UDP",
  "q": "State one fundamental difference between **TCP** and **UDP** at the transport layer.",
  "a": "TCP is **connection-oriented and reliable**: handshake, acknowledgements, ordering and retransmission. UDP is **connectionless**, sending datagrams with no such guarantees and less overhead."
 },
 {
  "id": "p88",
  "exam": "gate",
  "subject": "Mathematics",
  "topic": "Linear Algebra",
  "title": "Determinant of a 2×2 matrix",
  "q": "Find the determinant of $\\begin{pmatrix} 3 & 2 \\\\ 1 & 4 \\end{pmatrix}$.",
  "a": "$\\det = (3)(4) - (2)(1) = 12 - 2 = 10$."
 },
 {
  "id": "p89",
  "exam": "gate",
  "subject": "Computer Science",
  "topic": "Data Structures",
  "title": "Output of an in-order traversal of a BST",
  "q": "What sequence does an **in-order traversal** of a binary search tree always produce?",
  "a": "The keys in **ascending sorted order**, because everything left of a node is smaller and everything right is larger."
 },
 {
  "id": "p90",
  "exam": "iit-jee",
  "subject": "Physics",
  "topic": "Work–Energy",
  "title": "Work done lifting a mass",
  "q": "How much work is done in lifting a $10\\ \\text{kg}$ mass vertically through $5\\ \\text{m}$? (Take $g = 10\\ \\text{m/s}^2$.)",
  "a": "$W = mgh = 10 \\times 10 \\times 5 = 500\\ \\text{J}$."
 },
 {
  "id": "p91",
  "exam": "iit-jee",
  "subject": "Mathematics",
  "topic": "Probability",
  "title": "Probability of an even number on a die",
  "q": "A fair six-sided die is rolled once. What is the probability of getting an **even** number?",
  "a": "Three of the six outcomes (2, 4, 6) are even: $\\tfrac36 = \\tfrac12$."
 },
 {
  "id": "p92",
  "exam": "iit-jee",
  "subject": "Mathematics",
  "topic": "Integral Calculus",
  "title": "Integral of 1/x",
  "q": "Evaluate the indefinite integral $\\displaystyle\\int \\frac{1}{x}\\,dx$.",
  "a": "$\\displaystyle\\int \\frac{1}{x}\\,dx = \\ln|x| + C$."
 },
 {
  "id": "p93",
  "exam": "iit-jee",
  "subject": "Chemistry",
  "topic": "Mole Concept",
  "title": "Molar mass of water",
  "q": "Calculate the molar mass of water, $\\mathrm{H_2O}$ (H = 1, O = 16).",
  "a": "$2(1) + 16 = 18\\ \\text{g/mol}$."
 },
 {
  "id": "p94",
  "exam": "neet",
  "subject": "Biology",
  "topic": "Cell Biology",
  "title": "The 'powerhouse of the cell'",
  "q": "Which organelle is known as the **powerhouse of the cell**, and why?",
  "a": "The **mitochondrion** — it carries out aerobic respiration and produces most of the cell's ATP (chemical energy), hence 'powerhouse of the cell'."
 },
 {
  "id": "p95",
  "exam": "neet",
  "subject": "Biology",
  "topic": "Human Physiology",
  "title": "Largest gland in the human body",
  "q": "Which is the **largest gland** in the human body?",
  "a": "The **liver**. It's also the largest internal organ."
 },
 {
  "id": "p96",
  "exam": "neet",
  "subject": "Physics",
  "topic": "Gravitation",
  "title": "Acceleration due to gravity on the Moon",
  "q": "The Moon's gravity is about one-sixth of Earth's. If $g = 9.8\\ \\text{m/s}^2$ on Earth, what is it on the Moon?",
  "a": "$9.8/6 \\approx 1.63\\ \\text{m/s}^2$."
 },
 {
  "id": "p97",
  "exam": "isi-cmi",
  "subject": "Mathematics",
  "topic": "Series",
  "title": "Sum of the first n odd numbers",
  "q": "Find a closed form for $1 + 3 + 5 + \\dots + (2n-1)$ (the sum of the first $n$ odd numbers).",
  "a": "$1 + 3 + 5 + \\dots + (2n-1) = n^2$. (Each new odd number adds the next 'L-shaped' layer to an $n\\times n$ square — a classic visual proof.)"
 },
 {
  "id": "p98",
  "exam": "isi-cmi",
  "subject": "Mathematics",
  "topic": "Permutations",
  "title": "Arrangements of the letters of 'MATH'",
  "q": "In how many distinct ways can the letters of the word **MATH** be arranged?",
  "a": "Four different letters: $4! = 24$ ways."
 },
 {
  "id": "p99",
  "exam": "isi-cmi",
  "subject": "Mathematics",
  "topic": "Algebra",
  "title": "Discriminant and nature of roots",
  "q": "For the quadratic $x^2 + x + 1 = 0$, use the discriminant to determine whether the roots are real or complex.",
  "a": "$D = b^2 - 4ac = 1 - 4 = -3 < 0$, so the roots are a pair of **complex conjugates**: $\\dfrac{-1 \\pm i\\sqrt3}{2}$."
 },
 {
  "id": "p100",
  "exam": "cat",
  "subject": "Quant",
  "topic": "Time–Speed–Distance",
  "title": "Average speed for equal distances",
  "q": "A car covers half a journey at $40\\ \\text{km/h}$ and the other half at $60\\ \\text{km/h}$. What is its average speed for the whole journey?",
  "a": "For equal distances, use the **harmonic mean**: $\\bar v = \\dfrac{2uv}{u+v} = \\dfrac{2\\times40\\times60}{40+60} = \\dfrac{4800}{100} = 48\\ \\text{km/h}$ (not the simple average of 50)."
 },
 {
  "id": "p101",
  "exam": "cat",
  "subject": "Quant",
  "topic": "Arithmetic",
  "title": "Percentage of a percentage",
  "q": "What is $20\\%$ of $25\\%$ of $400$?",
  "a": "$0.20\\times0.25\\times400 = 0.05\\times400 = \\mathbf{20}$."
 },
 {
  "id": "p102",
  "exam": "cat",
  "subject": "Quant",
  "topic": "Number System / LCM",
  "title": "Smallest number divisible by 2,3,4,5,6",
  "q": "What is the smallest positive integer divisible by each of $2, 3, 4, 5$ and $6$?",
  "a": "The LCM. Take the highest power of each prime: $2^2\\times3\\times5 = \\mathbf{60}$."
 },
 {
  "id": "p103",
  "exam": "upsc",
  "subject": "Polity",
  "topic": "Indian Polity",
  "title": "How many Fundamental Rights today?",
  "q": "How many **Fundamental Rights** are currently guaranteed by the Constitution of India (after the 44th Amendment removed the right to property)?",
  "a": "There are **six** Fundamental Rights today: Equality, Freedom, Against Exploitation, Freedom of Religion, Cultural & Educational rights, and Constitutional Remedies. (The Right to Property was removed as a fundamental right by the 44th Amendment, 1978.)"
 },
 {
  "id": "p104",
  "exam": "upsc",
  "subject": "History",
  "topic": "Modern History",
  "title": "Composer of India's national anthem",
  "q": "Who composed *Jana Gana Mana*, the national anthem of India?",
  "a": "**Rabindranath Tagore.** “Jana Gana Mana” was first sung in 1911 and adopted as the national anthem on 24 January 1950."
 },
 {
  "id": "p105",
  "exam": "upsc",
  "subject": "Science & Tech",
  "topic": "Geography",
  "title": "Longest river flowing within India",
  "q": "Which is the **longest river** that flows entirely within India?",
  "a": "The **Godavari**, at about 1,465 km. The Ganga is longer, but its lower course runs through Bangladesh, so it doesn't lie entirely within India."
 }
];
export const PRACTICE: PQ[] = [...CORE, ...RESEARCH_PRACTICE];
