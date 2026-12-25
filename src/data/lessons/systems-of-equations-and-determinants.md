---
slug: systems-of-equations-and-determinants
title: Linear systems and determinants
subject: Mathematics
unit: Linear algebra
exams: gate, tifr, isi-cmi, cmi, iit-jee
level: Beginner to exam level
summary: Solve linear systems by elimination, decide from ranks whether a system has no solution, one, or infinitely many, compute determinants quickly with row operations and their properties, and use Cramer's rule, the adjugate and the geometric meaning of the determinant.
refs:
  - MIT OpenCourseWare 18.06: Linear Algebra (Gilbert Strang) | https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
  - NCERT Mathematics Class 12, Chapters 3 and 4 (Matrices, Determinants) | https://ncert.nic.in/textbook.php
  - Jim Hefferon, Linear Algebra (free textbook) | https://hefferon.net/linearalgebra/
  - Wikipedia: Determinant | https://en.wikipedia.org/wiki/Determinant
sims:
  - matrix | Matrices as transformations in 3D
---

## Two equations, three stories

Two friends buy pens and notebooks. One pays Rs 40 for 1 pen and 3 notebooks; the other pays Rs 55 for 2 pens and 3 notebooks. Subtract the first bill from the second: one extra pen cost Rs 15. So a pen is Rs 15 and 3 notebooks are Rs 25.

That subtraction is elimination, the method behind everything in this lesson. But not every pair of bills can be solved. If the second friend had bought 2 pens and 6 notebooks for Rs 80, you could not untangle the prices: the second bill is just the first one doubled. And for Rs 90 the bills would contradict each other. Each linear system tells one of three stories: one solution, none, or infinitely many. Ranks tell you which story, and the determinant tells you, for square systems, whether you are in the "one solution" case.

```figure Two equations in two unknowns are two lines. They cross once, are parallel, or are the same line, giving one solution, none, or infinitely many.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three panels of two lines: crossing at one point gives one solution, parallel lines give no solution, and the same line drawn twice gives infinitely many solutions">
<rect width="560" height="250" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="15" y="25" width="175" height="200" rx="8" fill="#fff" stroke="#64748b" stroke-width="1"/>
<line x1="45" y1="190" x2="45" y2="40" stroke="#c9cfe8" stroke-width="1"/>
<line x1="30" y1="175" x2="180" y2="175" stroke="#c9cfe8" stroke-width="1"/>
<polyline points="30,40 31.5,41.5 33,43 34.5,44.5 36,46 37.5,47.5 39,49 40.5,50.5 42,52 43.5,53.5 45,55 46.5,56.5 48,58 49.5,59.5 51,61 52.5,62.5 54,64 55.5,65.5 57,67 58.5,68.5 60,70 61.5,71.5 63,73 64.5,74.5 66,76 67.5,77.5 69,79 70.5,80.5 72,82 73.5,83.5 75,85 76.5,86.5 78,88 79.5,89.5 81,91 82.5,92.5 84,94 85.5,95.5 87,97 88.5,98.5 90,100 91.5,101.5 93,103 94.5,104.5 96,106 97.5,107.5 99,109 100.5,110.5 102,112 103.5,113.5 105,115 106.5,116.5 108,118 109.5,119.5 111,121 112.5,122.5 114,124 115.5,125.5 117,127 118.5,128.5 120,130 121.5,131.5 123,133 124.5,134.5 126,136 127.5,137.5 129,139 130.5,140.5 132,142 133.5,143.5 135,145 136.5,146.5 138,148 139.5,149.5 141,151 142.5,152.5 144,154 145.5,155.5 147,157 148.5,158.5 150,160 151.5,161.5 153,163 154.5,164.5 156,166 157.5,167.5 159,169 160.5,170.5 162,172 163.5,173.5 165,175 166.5,176.5 168,178 169.5,179.5 171,181 172.5,182.5 174,184 175.5,185.5 177,187 178.5,188.5 180,190" fill="none" stroke="#1b2160" stroke-width="3"/>
<polyline points="30,190 31.5,188.5 33,187 34.5,185.5 36,184 37.5,182.5 39,181 40.5,179.5 42,178 43.5,176.5 45,175 46.5,173.5 48,172 49.5,170.5 51,169 52.5,167.5 54,166 55.5,164.5 57,163 58.5,161.5 60,160 61.5,158.5 63,157 64.5,155.5 66,154 67.5,152.5 69,151 70.5,149.5 72,148 73.5,146.5 75,145 76.5,143.5 78,142 79.5,140.5 81,139 82.5,137.5 84,136 85.5,134.5 87,133 88.5,131.5 90,130 91.5,128.5 93,127 94.5,125.5 96,124 97.5,122.5 99,121 100.5,119.5 102,118 103.5,116.5 105,115 106.5,113.5 108,112 109.5,110.5 111,109 112.5,107.5 114,106 115.5,104.5 117,103 118.5,101.5 120,100 121.5,98.5 123,97 124.5,95.5 126,94 127.5,92.5 129,91 130.5,89.5 132,88 133.5,86.5 135,85 136.5,83.5 138,82 139.5,80.5 141,79 142.5,77.5 144,76 145.5,74.5 147,73 148.5,71.5 150,70 151.5,68.5 153,67 154.5,65.5 156,64 157.5,62.5 159,61 160.5,59.5 162,58 163.5,56.5 165,55 166.5,53.5 168,52 169.5,50.5 171,49 172.5,47.5 174,46 175.5,44.5 177,43 178.5,41.5 180,40" fill="none" stroke="#15803d" stroke-width="3"/>
<circle cx="105" cy="115" r="5" fill="#15803d" stroke="#15803d" stroke-width="1"/>
<text x="117" y="120" font-size="13" fill="#15803d" text-anchor="start">(2, 2)</text>
<text x="102" y="215" font-size="14" fill="#15803d" text-anchor="middle" font-weight="bold">one solution</text>
<rect x="198" y="25" width="175" height="200" rx="8" fill="#fff" stroke="#64748b" stroke-width="1"/>
<line x1="228" y1="190" x2="228" y2="40" stroke="#c9cfe8" stroke-width="1"/>
<line x1="213" y1="175" x2="363" y2="175" stroke="#c9cfe8" stroke-width="1"/>
<polyline points="213,40 214.5,41.5 216,43 217.5,44.5 219,46 220.5,47.5 222,49 223.5,50.5 225,52 226.5,53.5 228,55 229.5,56.5 231,58 232.5,59.5 234,61 235.5,62.5 237,64 238.5,65.5 240,67 241.5,68.5 243,70 244.5,71.5 246,73 247.5,74.5 249,76 250.5,77.5 252,79 253.5,80.5 255,82 256.5,83.5 258,85 259.5,86.5 261,88 262.5,89.5 264,91 265.5,92.5 267,94 268.5,95.5 270,97 271.5,98.5 273,100 274.5,101.5 276,103 277.5,104.5 279,106 280.5,107.5 282,109 283.5,110.5 285,112 286.5,113.5 288,115 289.5,116.5 291,118 292.5,119.5 294,121 295.5,122.5 297,124 298.5,125.5 300,127 301.5,128.5 303,130 304.5,131.5 306,133 307.5,134.5 309,136 310.5,137.5 312,139 313.5,140.5 315,142 316.5,143.5 318,145 319.5,146.5 321,148 322.5,149.5 324,151 325.5,152.5 327,154 328.5,155.5 330,157 331.5,158.5 333,160 334.5,161.5 336,163 337.5,164.5 339,166 340.5,167.5 342,169 343.5,170.5 345,172 346.5,173.5 348,175 349.5,176.5 351,178 352.5,179.5 354,181 355.5,182.5 357,184 358.5,185.5 360,187 361.5,188.5 363,190" fill="none" stroke="#1b2160" stroke-width="3"/>
<polyline points="213,115 214.5,116.5 216,118 217.5,119.5 219,121 220.5,122.5 222,124 223.5,125.5 225,127 226.5,128.5 228,130 229.5,131.5 231,133 232.5,134.5 234,136 235.5,137.5 237,139 238.5,140.5 240,142 241.5,143.5 243,145 244.5,146.5 246,148 247.5,149.5 249,151 250.5,152.5 252,154 253.5,155.5 255,157 256.5,158.5 258,160 259.5,161.5 261,163 262.5,164.5 264,166 265.5,167.5 267,169 268.5,170.5 270,172 271.5,173.5 273,175 274.5,176.5 276,178 277.5,179.5 279,181 280.5,182.5 282,184 283.5,185.5 285,187 286.5,188.5 288,190" fill="none" stroke="#e8553a" stroke-width="3"/>
<text x="285" y="215" font-size="14" fill="#e8553a" text-anchor="middle" font-weight="bold">no solution</text>
<rect x="381" y="25" width="175" height="200" rx="8" fill="#fff" stroke="#64748b" stroke-width="1"/>
<line x1="411" y1="190" x2="411" y2="40" stroke="#c9cfe8" stroke-width="1"/>
<line x1="396" y1="175" x2="546" y2="175" stroke="#c9cfe8" stroke-width="1"/>
<polyline points="396,70 397.5,71.5 399,73 400.5,74.5 402,76 403.5,77.5 405,79 406.5,80.5 408,82 409.5,83.5 411,85 412.5,86.5 414,88 415.5,89.5 417,91 418.5,92.5 420,94 421.5,95.5 423,97 424.5,98.5 426,100 427.5,101.5 429,103 430.5,104.5 432,106 433.5,107.5 435,109 436.5,110.5 438,112 439.5,113.5 441,115 442.5,116.5 444,118 445.5,119.5 447,121 448.5,122.5 450,124 451.5,125.5 453,127 454.5,128.5 456,130 457.5,131.5 459,133 460.5,134.5 462,136 463.5,137.5 465,139 466.5,140.5 468,142 469.5,143.5 471,145 472.5,146.5 474,148 475.5,149.5 477,151 478.5,152.5 480,154 481.5,155.5 483,157 484.5,158.5 486,160 487.5,161.5 489,163 490.5,164.5 492,166 493.5,167.5 495,169 496.5,170.5 498,172 499.5,173.5 501,175 502.5,176.5 504,178 505.5,179.5 507,181 508.5,182.5 510,184 511.5,185.5 513,187 514.5,188.5 516,190" fill="none" stroke="#1b2160" stroke-width="3"/>
<polyline points="396,70 397.5,71.5 399,73 400.5,74.5 402,76 403.5,77.5 405,79 406.5,80.5 408,82 409.5,83.5 411,85 412.5,86.5 414,88 415.5,89.5 417,91 418.5,92.5 420,94 421.5,95.5 423,97 424.5,98.5 426,100 427.5,101.5 429,103 430.5,104.5 432,106 433.5,107.5 435,109 436.5,110.5 438,112 439.5,113.5 441,115 442.5,116.5 444,118 445.5,119.5 447,121 448.5,122.5 450,124 451.5,125.5 453,127 454.5,128.5 456,130 457.5,131.5 459,133 460.5,134.5 462,136 463.5,137.5 465,139 466.5,140.5 468,142 469.5,143.5 471,145 472.5,146.5 474,148 475.5,149.5 477,151 478.5,152.5 480,154 481.5,155.5 483,157 484.5,158.5 486,160 487.5,161.5 489,163 490.5,164.5 492,166 493.5,167.5 495,169 496.5,170.5 498,172 499.5,173.5 501,175 502.5,176.5 504,178 505.5,179.5 507,181 508.5,182.5 510,184 511.5,185.5 513,187 514.5,188.5 516,190" fill="none" stroke="#2a3bd1" stroke-width="2" stroke-dasharray="8 6"/>
<text x="468" y="215" font-size="14" fill="#2a3bd1" text-anchor="middle" font-weight="bold">infinitely many</text>
<text x="105" y="243" font-size="13" fill="#64748b" text-anchor="middle">x + y = 4, x − y = 0</text>
<text x="288" y="243" font-size="13" fill="#64748b" text-anchor="middle">x + y = 4, x + y = 1.5</text>
<text x="470" y="243" font-size="13" fill="#64748b" text-anchor="middle">x + y = 3, 2x + 2y = 6</text>
</g>
</svg>
```

## Gaussian elimination

Write the system $A\mathbf{x} = \mathbf{b}$ as an **augmented matrix** $[A \mid \mathbf{b}]$ and use three **elementary row operations**, none of which changes the solution set:

1. swap two rows;
2. multiply a row by a non-zero number;
3. add a multiple of one row to another.

Clear the first column below the first **pivot**, then the second column below the second pivot, and so on, until the matrix is in **row echelon form** (a staircase of pivots with zeros below). Then solve from the bottom up (**back-substitution**). Clearing above the pivots too and scaling them to 1 gives the **reduced row echelon form** (Gauss–Jordan).

**Worked example 1.** Solve $x + y + z = 6$, $2x - y + z = 3$, $x + 2y - z = 2$.

```figure Elimination on the augmented matrix. After two rounds the system is triangular, and back-substitution gives the answer from the bottom row up.
<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three augmented matrices showing Gaussian elimination: subtract multiples of row 1 to clear the first column, then combine rows to clear the second column, leaving a triangular system">
<rect width="560" height="270" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<text x="33" y="80" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<text x="63" y="80" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<text x="93" y="80" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<text x="133" y="80" font-size="14" fill="#1b2160" text-anchor="middle">6</text>
<text x="33" y="114" font-size="14" fill="#1b2160" text-anchor="middle">2</text>
<text x="63" y="114" font-size="14" fill="#1b2160" text-anchor="middle">−1</text>
<text x="93" y="114" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<text x="133" y="114" font-size="14" fill="#1b2160" text-anchor="middle">3</text>
<text x="33" y="148" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<text x="63" y="148" font-size="14" fill="#1b2160" text-anchor="middle">2</text>
<text x="93" y="148" font-size="14" fill="#1b2160" text-anchor="middle">−1</text>
<text x="133" y="148" font-size="14" fill="#1b2160" text-anchor="middle">2</text>
<line x1="113" y1="64" x2="113" y2="158" stroke="#64748b" stroke-width="1.5"/>
<path d="M16,60 h-5 v102 h5" fill="none" stroke="#1b2160" stroke-width="2"/>
<path d="M150,60 h5 v102 h-5" fill="none" stroke="#1b2160" stroke-width="2"/>
<circle cx="223" cy="75" r="14" fill="#fff4d6" stroke="#b7791f" stroke-width="1.5"/>
<text x="223" y="80" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<text x="253" y="80" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<text x="283" y="80" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<text x="323" y="80" font-size="14" fill="#1b2160" text-anchor="middle">6</text>
<text x="223" y="114" font-size="14" fill="#1b2160" text-anchor="middle">0</text>
<text x="253" y="114" font-size="14" fill="#1b2160" text-anchor="middle">−3</text>
<text x="283" y="114" font-size="14" fill="#1b2160" text-anchor="middle">−1</text>
<text x="323" y="114" font-size="14" fill="#1b2160" text-anchor="middle">−9</text>
<text x="223" y="148" font-size="14" fill="#1b2160" text-anchor="middle">0</text>
<text x="253" y="148" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<text x="283" y="148" font-size="14" fill="#1b2160" text-anchor="middle">−2</text>
<text x="323" y="148" font-size="14" fill="#1b2160" text-anchor="middle">−4</text>
<line x1="303" y1="64" x2="303" y2="158" stroke="#64748b" stroke-width="1.5"/>
<path d="M206,60 h-5 v102 h5" fill="none" stroke="#1b2160" stroke-width="2"/>
<path d="M340,60 h5 v102 h-5" fill="none" stroke="#1b2160" stroke-width="2"/>
<circle cx="413" cy="75" r="14" fill="#fff4d6" stroke="#b7791f" stroke-width="1.5"/>
<text x="413" y="80" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<text x="443" y="80" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<text x="473" y="80" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<text x="513" y="80" font-size="14" fill="#1b2160" text-anchor="middle">6</text>
<text x="413" y="114" font-size="14" fill="#1b2160" text-anchor="middle">0</text>
<circle cx="443" cy="109" r="14" fill="#fff4d6" stroke="#b7791f" stroke-width="1.5"/>
<text x="443" y="114" font-size="14" fill="#1b2160" text-anchor="middle">−3</text>
<text x="473" y="114" font-size="14" fill="#1b2160" text-anchor="middle">−1</text>
<text x="513" y="114" font-size="14" fill="#1b2160" text-anchor="middle">−9</text>
<text x="413" y="148" font-size="14" fill="#1b2160" text-anchor="middle">0</text>
<text x="443" y="148" font-size="14" fill="#1b2160" text-anchor="middle">0</text>
<circle cx="473" cy="143" r="14" fill="#fff4d6" stroke="#b7791f" stroke-width="1.5"/>
<text x="473" y="148" font-size="14" fill="#1b2160" text-anchor="middle">−7</text>
<text x="513" y="148" font-size="14" fill="#1b2160" text-anchor="middle">−21</text>
<line x1="493" y1="64" x2="493" y2="158" stroke="#64748b" stroke-width="1.5"/>
<path d="M396,60 h-5 v102 h5" fill="none" stroke="#1b2160" stroke-width="2"/>
<path d="M530,60 h5 v102 h-5" fill="none" stroke="#1b2160" stroke-width="2"/>
<line x1="170" y1="110" x2="184" y2="110" stroke="#1b2160" stroke-width="2"/>
<polygon points="192,110 184,114 184,106" fill="#1b2160" stroke="none" stroke-width="1"/>
<line x1="360" y1="110" x2="374" y2="110" stroke="#1b2160" stroke-width="2"/>
<polygon points="382,110 374,114 374,106" fill="#1b2160" stroke="none" stroke-width="1"/>
<text x="181" y="190" font-size="13" fill="#7c3aed" text-anchor="middle">R₂ − 2R₁</text>
<text x="181" y="208" font-size="13" fill="#7c3aed" text-anchor="middle">R₃ − R₁</text>
<text x="371" y="190" font-size="13" fill="#7c3aed" text-anchor="middle">3R₃ + R₂</text>
<text x="480" y="190" font-size="13" fill="#15803d" text-anchor="middle">back-substitute:</text>
<text x="480" y="208" font-size="13" fill="#15803d" text-anchor="middle" font-weight="bold">z = 3, y = 2, x = 1</text>
<text x="280" y="35" font-size="13" fill="#b7791f" text-anchor="middle">gold circles: pivots</text>
<text x="280" y="255" font-size="13" fill="#64748b" text-anchor="middle">each step keeps the solution set the same</text>
</g>
</svg>
```

$R_2 - 2R_1$ and $R_3 - R_1$ give $-3y - z = -9$ and $y - 2z = -4$. Then $3R_3 + R_2$ gives $-7z = -21$. So $z = 3$; then $-3y - 3 = -9$ gives $y = 2$; then $x = 6 - 2 - 3 = 1$. **$(x, y, z) = (1, 2, 3)$.**

Elimination costs about $\tfrac23 n^3$ arithmetic operations for an $n \times n$ system, and recording the multipliers turns it into the [LU decomposition](/lessons/lu-decomposition).

## When does a solution exist? Rank

The **rank** of a matrix is the number of pivots in its echelon form: the number of genuinely independent rows (equivalently, columns). For $A\mathbf{x} = \mathbf{b}$ with $n$ unknowns:

> **Rouché–Capelli.** The system is consistent exactly when rank A = rank [A | b]. If it is consistent, it has a unique solution when the rank equals n, and infinitely many (with n − rank free variables) when the rank is less than n.

An inconsistent system shows itself during elimination as a row $[0 \ 0 \ \cdots \ 0 \mid c]$ with $c \ne 0$, the equation $0 = c$.

A **homogeneous** system $A\mathbf{x} = \mathbf{0}$ is always consistent ($\mathbf{x} = \mathbf{0}$ works). It has non-trivial solutions exactly when rank $A \lt n$; for a square matrix, exactly when $\det A = 0$. With more unknowns than equations it always has non-trivial solutions. The set of solutions is a subspace of dimension $n - \operatorname{rank}A$, as explained in [Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank).

**Worked example 2 (GATE pattern).** For which $\lambda, \mu$ does

$$x + y + z = 1, \quad x + 2y + 3z = 2, \quad x + 3y + \lambda z = \mu$$

have a unique solution, no solution, or infinitely many?

$R_2 - R_1$: $y + 2z = 1$. $R_3 - R_1$: $2y + (\lambda - 1)z = \mu - 1$. Then $R_3 - 2R_2$: $(\lambda - 5)z = \mu - 3$.

- $\lambda \ne 5$: three pivots, **unique solution**.
- $\lambda = 5$, $\mu \ne 3$: the last row reads $0 = \mu - 3 \ne 0$, **no solution**.
- $\lambda = 5$, $\mu = 3$: rank 2, one free variable, **infinitely many**.

## Determinants: what they are

For a $2 \times 2$ matrix, $\det\begin{pmatrix} a & b \\ c & d\end{pmatrix} = ad - bc$. For $3 \times 3$, expand along the first row:

$$\det A = a_{11}(a_{22}a_{33} - a_{23}a_{32}) - a_{12}(a_{21}a_{33} - a_{23}a_{31}) + a_{13}(a_{21}a_{32} - a_{22}a_{31}).$$

In general, the **cofactor** $C_{ij} = (-1)^{i+j}M_{ij}$, where the **minor** $M_{ij}$ is the determinant with row $i$ and column $j$ deleted, and you can expand along any row or column: $\det A = \sum_j a_{ij}C_{ij}$. The full formula (Leibniz) is a sum over all $n!$ permutations $\sigma$:

$$\det A = \sum_{\sigma} \operatorname{sgn}(\sigma)\, a_{1\sigma(1)}a_{2\sigma(2)}\cdots a_{n\sigma(n)}.$$

Each term picks one entry from every row and every column.

**The geometry.** $|\det A|$ is the factor by which $A$ scales areas (in 2D) or volumes (in 3D). The sign says whether $A$ preserves or reverses orientation. A zero determinant means $A$ squashes space into a lower dimension, so it cannot be undone.

```figure The matrix with columns (3, 1) and (1, 2) sends the unit square to a parallelogram of area 5 = det A. Every region's area is multiplied by 5.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left: the unit square. Right: its image under the matrix with columns (3, 1) and (1, 2), a parallelogram of area 5, which equals the determinant">
<rect width="560" height="280" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="40" y1="219.3" x2="200" y2="219.3" stroke="#64748b" stroke-width="1"/>
<line x1="60.9" y1="240" x2="60.9" y2="40" stroke="#64748b" stroke-width="1"/>
<polygon points="60.9,219.3 130.4,219.3 130.4,150.3 60.9,150.3" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="2"/>
<text x="95.7" y="189.8" font-size="13" fill="#2a3bd1" text-anchor="middle">area 1</text>
<text x="130.4" y="239.3" font-size="14" fill="#1b2160" text-anchor="middle">e₁</text>
<text x="46.9" y="155.3" font-size="14" fill="#1b2160" text-anchor="middle">e₂</text>
<line x1="215" y1="140" x2="255" y2="140" stroke="#1b2160" stroke-width="2.5"/>
<polygon points="265,140 255,145 255,135" fill="#1b2160" stroke="none" stroke-width="1"/>
<text x="240" y="128" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">A</text>
<line x1="290" y1="223.8" x2="540" y2="223.8" stroke="#64748b" stroke-width="1"/>
<line x1="306" y1="240" x2="306" y2="40" stroke="#64748b" stroke-width="1"/>
<polygon points="306,223.8 465.5,169.7 518.7,61.6 359.1,115.7" fill="#fde3dd" stroke="#e8553a" stroke-width="2"/>
<line x1="306" y1="223.8" x2="457" y2="172.6" stroke="#1b2160" stroke-width="2.5"/>
<polygon points="465.5,169.7 458.5,176.9 455.6,168.4" fill="#1b2160" stroke="none" stroke-width="1"/>
<line x1="306" y1="223.8" x2="355.2" y2="123.8" stroke="#1b2160" stroke-width="2.5"/>
<polygon points="359.1,115.7 359.2,125.7 351.1,121.8" fill="#1b2160" stroke="none" stroke-width="1"/>
<text x="471.5" y="187.7" font-size="14" fill="#1b2160" text-anchor="start">(3, 1)</text>
<text x="351.1" y="109.7" font-size="14" fill="#1b2160" text-anchor="end">(1, 2)</text>
<text x="412.3" y="147.7" font-size="14" fill="#e8553a" text-anchor="middle" font-weight="bold">area 5</text>
<text x="415" y="270" font-size="14" fill="#1b2160" text-anchor="middle">det [[3, 1], [1, 2]] = 3·2 − 1·1 = 5</text>
</g>
</svg>
```

## The properties that do the work

Exam determinants are almost never expanded blindly. Use these:

| Operation | Effect on det |
|---|---|
| swap two rows (or columns) | changes sign |
| multiply one row by $k$ | multiplies det by $k$ |
| add a multiple of one row to another | no change |
| transpose | no change: $\det A^\top = \det A$ |
| two equal or proportional rows | det = 0 |
| triangular matrix | product of the diagonal |

And the algebraic rules:

- $\det(AB) = \det A \cdot \det B$ (so $\det(A^{-1}) = 1/\det A$ and $\det(A^k) = (\det A)^k$);
- $\det(kA) = k^n \det A$ for an $n \times n$ matrix (every row is scaled);
- $\det(A + B) \ne \det A + \det B$ in general;
- $A$ is invertible $\iff \det A \ne 0 \iff \operatorname{rank}A = n \iff A\mathbf{x} = \mathbf{0}$ has only the trivial solution.

**Worked example 3.** Find $\det\begin{pmatrix} 2 & -1 & 3 \\ 4 & 1 & 2 \\ -2 & 3 & 1 \end{pmatrix}$.

$R_2 - 2R_1$ gives $(0, 3, -4)$; $R_3 + R_1$ gives $(0, 2, 4)$. Neither changes the determinant. Expand down the first column: $2\,(3 \cdot 4 - (-4) \cdot 2) = 2 \times 20 =$ **40**.

**Worked example 4 (Vandermonde).** Show $\det\begin{pmatrix} 1 & a & a^2 \\ 1 & b & b^2 \\ 1 & c & c^2\end{pmatrix} = (b - a)(c - a)(c - b)$.

The determinant is a polynomial in $a$, $b$, $c$. Setting $a = b$ makes two rows equal, so it vanishes; hence $(b - a)$ is a factor, and likewise $(c - a)$ and $(c - b)$. The determinant has degree 3 and so does the product, so they differ by a constant. Comparing the coefficient of $bc^2$ (from the diagonal term $1 \cdot b \cdot c^2$) shows the constant is 1. ∎ With $a, b, c = 2, 3, 5$ the value is $1 \cdot 3 \cdot 2 = 6$.

**Worked example 5 (ISI and CMI style).** $A$ is a real $n \times n$ skew-symmetric matrix ($A^\top = -A$) with $n$ odd. Show $\det A = 0$.

$\det A = \det A^\top = \det(-A) = (-1)^n \det A = -\det A$, so $\det A = 0$. ∎

**Worked example 6 (TIFR style).** Find the determinant of the $n \times n$ matrix with 2 on the diagonal and 1 everywhere else.

It is $I + \mathbf{u}\mathbf{u}^\top$ with $\mathbf{u} = (1, \dots, 1)^\top$. The **matrix determinant lemma** says $\det(I + \mathbf{u}\mathbf{v}^\top) = 1 + \mathbf{v}^\top\mathbf{u}$. (Proof: $\mathbf{u}\mathbf{v}^\top$ has rank at most 1, so its eigenvalues are $\mathbf{v}^\top\mathbf{u}$ and $n - 1$ zeros, and those of $I + \mathbf{u}\mathbf{v}^\top$ are $1 + \mathbf{v}^\top\mathbf{u}$ and $n - 1$ ones; the determinant is their product. See [Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors).) Here $\mathbf{u}^\top\mathbf{u} = n$, so **$\det = n + 1$**.

A **block triangular** matrix has $\det\begin{pmatrix} A & B \\ 0 & D\end{pmatrix} = \det A \det D$ for square blocks $A$ and $D$.

## Inverse, adjugate and Cramer's rule

The **adjugate** $\operatorname{adj}A$ is the transpose of the matrix of cofactors. Expanding by cofactors shows $A\,\operatorname{adj}A = (\det A)\,I$, so when $\det A \ne 0$,

$$A^{-1} = \frac{1}{\det A}\operatorname{adj}A, \qquad \begin{pmatrix} a & b \\ c & d\end{pmatrix}^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a\end{pmatrix}.$$

Useful facts for $n \times n$ invertible $A$: $\det(\operatorname{adj}A) = (\det A)^{n-1}$, and $\operatorname{adj}(\operatorname{adj}A) = (\det A)^{n-2}A$.

**Cramer's rule.** If $\det A \ne 0$, the solution of $A\mathbf{x} = \mathbf{b}$ is $x_i = \det A_i / \det A$, where $A_i$ is $A$ with column $i$ replaced by $\mathbf{b}$.

**Worked example 7.** Solve $2x + 3y = 13$, $5x - y = 7$ by Cramer's rule.

$D = 2(-1) - 3(5) = -17$. $D_x = 13(-1) - 3(7) = -34$, $D_y = 2(7) - 13(5) = -51$. **$x = 2$, $y = 3$.**

Cramer's rule is elegant and useful in proofs and for $2 \times 2$ or $3 \times 3$ systems with parameters, but for large systems elimination is far faster.

For a square system with parameters, the determinant gives a quick first split (JEE likes this): if $D \ne 0$ there is a unique solution. If $D = 0$, look at the $D_i$: if some $D_i \ne 0$ there is no solution; if all $D_i = 0$ you still have to check by elimination, because for $3 \times 3$ systems that case can be either.

**Worked example 8 (JEE style).** Area of the triangle with vertices $(1, 2)$, $(4, 6)$, $(7, 2)$.

$$\text{Area} = \tfrac12\left|\det\begin{pmatrix} 1 & 2 & 1 \\ 4 & 6 & 1 \\ 7 & 2 & 1\end{pmatrix}\right| = \tfrac12\left|1(6-2) - 2(4-7) + 1(8-42)\right| = \tfrac12|4 + 6 - 34| = \textbf{12}.$$

Three points are collinear exactly when this determinant is 0.

The examples, checked with exact fractions:

```python
from fractions import Fraction as F

def solve(A, b):
    """Gauss–Jordan elimination with exact fractions; returns the solution of Ax = b."""
    n = len(A)
    M = [[F(x) for x in row] + [F(bi)] for row, bi in zip(A, b)]
    for c in range(n):
        p = next(r for r in range(c, n) if M[r][c] != 0)
        M[c], M[p] = M[p], M[c]
        M[c] = [x / M[c][c] for x in M[c]]
        for r in range(n):
            if r != c:
                M[r] = [x - M[r][c] * y for x, y in zip(M[r], M[c])]
    return [int(row[-1]) if row[-1].denominator == 1 else row[-1] for row in M]

def det(A):
    """Determinant by elimination: track row swaps, multiply the pivots."""
    M = [[F(x) for x in row] for row in A]
    n, sign, d = len(M), 1, F(1)
    for c in range(n):
        p = next((r for r in range(c, n) if M[r][c] != 0), None)
        if p is None:
            return 0
        if p != c:
            M[c], M[p] = M[p], M[c]
            sign = -sign
        d *= M[c][c]
        for r in range(c + 1, n):
            f = M[r][c] / M[c][c]
            M[r] = [x - f * y for x, y in zip(M[r], M[c])]
    return sign * d

print(solve([[1, 1, 1], [2, -1, 1], [1, 2, -1]], [6, 3, 2]))
print(det([[2, -1, 3], [4, 1, 2], [-2, 3, 1]]))
print(det([[2, 1, 1, 1], [1, 2, 1, 1], [1, 1, 2, 1], [1, 1, 1, 2]]))
print(abs(det([[1, 2, 1], [4, 6, 1], [7, 2, 1]])) / 2)
```

Output: `[1, 2, 3]`, `40`, `5`, `12`.

## Shortcuts and traps

- **Row-reduce before expanding.** Make zeros with "add a multiple of a row", which costs nothing, then expand along the emptiest row or column.
- **$\det(kA) = k^n\det A$**, not $k\det A$. For a $3 \times 3$ matrix, $\det(2A) = 8\det A$.
- **$\det(A + B)$ has no simple rule**; $\det(AB)$ does.
- **Consistency is a rank question**: compare rank $A$ with rank $[A \mid \mathbf{b}]$.
- **Homogeneous square system**: non-trivial solutions exactly when $\det A = 0$.
- **More unknowns than equations**: never a unique solution (if consistent, infinitely many).
- **$D = 0$ with all $D_i = 0$ does not guarantee infinitely many solutions** in a $3 \times 3$ system; check by elimination.
- **Skew-symmetric of odd order has determinant 0**; **orthogonal matrices have determinant $\pm 1$**; **idempotent matrices have determinant 0 or 1**.
- **Scaling a row while eliminating changes the determinant** (but not the solutions). Track it if you are computing $\det$.

## Test yourself

<details><summary>1. If A is a 3 by 3 matrix with determinant 4, find the determinants of 3A, A inverse, A transpose times A, and adj A.</summary>

$\det(3A) = 27 \cdot 4 = 108$; $\det(A^{-1}) = 1/4$; $\det(A^\top A) = 16$; $\det(\operatorname{adj}A) = 4^{3-1} = 16$.
</details>

<details><summary>2. For what k does the system kx + y = 1, x + ky = 1 have no solution?</summary>

$D = k^2 - 1$. For $k = 1$ both equations are $x + y = 1$: infinitely many. For $k = -1$: $-x + y = 1$ and $x - y = 1$, which add to $0 = 2$: **no solution** at $k = -1$.
</details>

<details><summary>3. Without expanding, explain why the determinant with rows (1, 2, 3), (4, 5, 6), (7, 8, 9) is 0.</summary>

Row 3 minus row 2 equals row 2 minus row 1 (both are $(3, 3, 3)$), so $R_1 - 2R_2 + R_3 = 0$: the rows are dependent and the determinant is 0.
</details>

<details><summary>4. A homogeneous system has 5 equations in 7 unknowns and its coefficient matrix has rank 4. How many free parameters does the solution have?</summary>

$7 - 4 = 3$ free parameters: the solutions form a 3-dimensional subspace.
</details>

<details><summary>5. Compute the determinant of the 3 by 3 matrix with a, b, c in the first row, b, c, a in the second and c, a, b in the third.</summary>

Add all columns to the first: every entry of column 1 becomes $a + b + c$. Factor it out and simplify: $\det = -(a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca) = -(a^3 + b^3 + c^3 - 3abc)$.
</details>

<details><summary>6. Show that if A squared equals A and A is invertible, then A is the identity.</summary>

Multiply $A^2 = A$ by $A^{-1}$: $A = I$. (So a non-identity idempotent matrix has determinant 0.)
</details>

<details><summary>7. How many terms does the Leibniz formula have for a 5 by 5 determinant, and how many of them can be non-zero for a 5 by 5 upper triangular matrix?</summary>

$5! = 120$ terms. For an upper triangular matrix only the identity permutation avoids every zero below the diagonal, so only one term (the product of the diagonal) can be non-zero.
</details>
