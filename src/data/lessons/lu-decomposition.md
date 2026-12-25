---
slug: lu-decomposition
title: LU decomposition: elimination you can reuse
subject: Mathematics
unit: Linear algebra
exams: gate, tifr, isi-cmi, cmi
level: Beginner to exam level
summary: Factor a matrix as A = LU by recording the multipliers of Gaussian elimination, solve systems with one forward and one backward sweep, know when the factorisation exists and why it is unique, and use pivoting, LDLᵀ and Cholesky where they apply.
refs:
  - MIT OpenCourseWare 18.06: Linear Algebra (Gilbert Strang), Lecture 4 | https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
  - Wikipedia: Gaussian elimination | https://en.wikipedia.org/wiki/Gaussian_elimination
  - Wikipedia: LU decomposition | https://en.wikipedia.org/wiki/LU_decomposition
  - Wikipedia: Cholesky decomposition | https://en.wikipedia.org/wiki/Cholesky_decomposition
sims:
  - matrix | Matrices as transformations in 3D
---

## Same matrix, many right-hand sides

A bridge engineer models a structure with a $1000 \times 1000$ system $A\mathbf{x} = \mathbf{b}$, where $A$ describes the bridge and $\mathbf{b}$ the load. She wants to test 50 different loads. Gaussian elimination costs about $\tfrac23 n^3$ operations, roughly 670 million here, and she would repeat almost all of it 50 times, because elimination works mostly on $A$, which never changes.

The fix is to do the work on $A$ once and **write down what you did**. The record is a lower triangular matrix $L$, and what elimination leaves behind is an upper triangular matrix $U$, with $A = LU$. After that, each new load costs only about $2n^2$ operations, two million instead of 670 million. That is the LU decomposition, and it is how computers actually solve linear systems.

## Elimination as matrix multiplication

Take

$$A = \begin{pmatrix} 2 & 1 & 1 \\ 4 & 3 & 3 \\ 8 & 7 & 9 \end{pmatrix}.$$

Elimination subtracts 2 times row 1 from row 2, then 4 times row 1 from row 3, then 3 times the new row 2 from row 3, leaving

$$U = \begin{pmatrix} 2 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 2 \end{pmatrix}.$$

Each step is multiplication on the left by an **elementary matrix**. "Subtract $\ell$ times row $j$ from row $i$" is the identity with $-\ell$ in position $(i, j)$, call it $E_{ij}$. So $E_{32}E_{31}E_{21}A = U$, and

$$A = E_{21}^{-1}E_{31}^{-1}E_{32}^{-1}\,U = LU.$$

Two facts make $L$ easy to write down:

1. The inverse of $E_{ij}$ just flips the sign: to undo "subtract $\ell$ times row $j$", add it back. So $E_{ij}^{-1}$ has $+\ell$ in position $(i, j)$.
2. Multiplied in this order, the inverses do not interfere: the product simply places each multiplier $\ell_{ij}$ in position $(i, j)$ below a diagonal of ones.

> L is the identity with the elimination multipliers written below the diagonal. U is the matrix elimination leaves, with the pivots on its diagonal.

```figure The factorisation of the example. The green entries of L are exactly the multipliers used in elimination; the diagonal of U holds the pivots, whose product is det A.
<svg viewBox="0 0 560 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The matrix A with rows 2 1 1, 4 3 3, 8 7 9 written as a unit lower triangular L times an upper triangular U. The entries below the diagonal of L are the elimination multipliers 2, 4 and 3">
<rect width="560" height="230" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<text x="37" y="71" font-size="15" fill="#1b2160" text-anchor="middle">2</text>
<text x="71" y="71" font-size="15" fill="#1b2160" text-anchor="middle">1</text>
<text x="105" y="71" font-size="15" fill="#1b2160" text-anchor="middle">1</text>
<text x="37" y="103" font-size="15" fill="#1b2160" text-anchor="middle">4</text>
<text x="71" y="103" font-size="15" fill="#1b2160" text-anchor="middle">3</text>
<text x="105" y="103" font-size="15" fill="#1b2160" text-anchor="middle">3</text>
<text x="37" y="135" font-size="15" fill="#1b2160" text-anchor="middle">8</text>
<text x="71" y="135" font-size="15" fill="#1b2160" text-anchor="middle">7</text>
<text x="105" y="135" font-size="15" fill="#1b2160" text-anchor="middle">9</text>
<path d="M24,50 h-6 v96 h6" fill="none" stroke="#1b2160" stroke-width="2"/>
<path d="M118,50 h6 v96 h-6" fill="none" stroke="#1b2160" stroke-width="2"/>
<text x="140" y="105" font-size="22" fill="#1b2160" text-anchor="middle" font-weight="bold">=</text>
<polygon points="170,50 170,146 272,146" fill="#dcf2e3" stroke="none" stroke-width="1"/>
<text x="187" y="71" font-size="15" fill="#1b2160" text-anchor="middle">1</text>
<text x="221" y="71" font-size="15" fill="#1b2160" text-anchor="middle">0</text>
<text x="255" y="71" font-size="15" fill="#1b2160" text-anchor="middle">0</text>
<text x="187" y="103" font-size="15" fill="#1b2160" text-anchor="middle">2</text>
<text x="221" y="103" font-size="15" fill="#1b2160" text-anchor="middle">1</text>
<text x="255" y="103" font-size="15" fill="#1b2160" text-anchor="middle">0</text>
<text x="187" y="135" font-size="15" fill="#1b2160" text-anchor="middle">4</text>
<text x="221" y="135" font-size="15" fill="#1b2160" text-anchor="middle">3</text>
<text x="255" y="135" font-size="15" fill="#1b2160" text-anchor="middle">1</text>
<path d="M174,50 h-6 v96 h6" fill="none" stroke="#1b2160" stroke-width="2"/>
<path d="M268,50 h6 v96 h-6" fill="none" stroke="#1b2160" stroke-width="2"/>
<text x="290" y="105" font-size="20" fill="#1b2160" text-anchor="middle" font-weight="bold">×</text>
<polygon points="315,50 417,50 417,146" fill="#e6e9fb" stroke="none" stroke-width="1"/>
<text x="332" y="71" font-size="15" fill="#1b2160" text-anchor="middle">2</text>
<text x="366" y="71" font-size="15" fill="#1b2160" text-anchor="middle">1</text>
<text x="400" y="71" font-size="15" fill="#1b2160" text-anchor="middle">1</text>
<text x="332" y="103" font-size="15" fill="#1b2160" text-anchor="middle">0</text>
<text x="366" y="103" font-size="15" fill="#1b2160" text-anchor="middle">1</text>
<text x="400" y="103" font-size="15" fill="#1b2160" text-anchor="middle">1</text>
<text x="332" y="135" font-size="15" fill="#1b2160" text-anchor="middle">0</text>
<text x="366" y="135" font-size="15" fill="#1b2160" text-anchor="middle">0</text>
<text x="400" y="135" font-size="15" fill="#1b2160" text-anchor="middle">2</text>
<path d="M319,50 h-6 v96 h6" fill="none" stroke="#1b2160" stroke-width="2"/>
<path d="M413,50 h6 v96 h-6" fill="none" stroke="#1b2160" stroke-width="2"/>
<text x="71" y="30" font-size="16" fill="#1b2160" text-anchor="middle" font-weight="bold">A</text>
<text x="221" y="30" font-size="16" fill="#15803d" text-anchor="middle" font-weight="bold">L</text>
<text x="366" y="30" font-size="16" fill="#2a3bd1" text-anchor="middle" font-weight="bold">U</text>
<text x="480" y="70" font-size="13" fill="#15803d" text-anchor="middle">multipliers</text>
<text x="480" y="88" font-size="13" fill="#15803d" text-anchor="middle">ℓ₂₁ = 2, ℓ₃₁ = 4,</text>
<text x="480" y="106" font-size="13" fill="#15803d" text-anchor="middle">ℓ₃₂ = 3</text>
<text x="480" y="140" font-size="13" fill="#2a3bd1" text-anchor="middle">pivots 2, 1, 2</text>
<text x="480" y="158" font-size="13" fill="#2a3bd1" text-anchor="middle">det A = 2·1·2 = 4</text>
<text x="280" y="205" font-size="13" fill="#64748b" text-anchor="middle">U is what elimination leaves; L records how you got there</text>
</g>
</svg>
```

(The other order, $E_{32}E_{31}E_{21}$ itself, is messier: it has the entry $\ell_{32}\ell_{21} - \ell_{31}$ in the corner. That is why we keep the inverses.)

**Worked example 1.** Factor $A = \begin{pmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2\end{pmatrix}$.

Multiplier $\ell_{21} = -1/2$: row 2 becomes $(0, \tfrac32, -1)$. $\ell_{31} = 0$. Multiplier $\ell_{32} = (-1)/(\tfrac32) = -\tfrac23$: row 3 becomes $(0, 0, \tfrac43)$. So

$$L = \begin{pmatrix} 1 & 0 & 0 \\ -\tfrac12 & 1 & 0 \\ 0 & -\tfrac23 & 1\end{pmatrix}, \qquad U = \begin{pmatrix} 2 & -1 & 0 \\ 0 & \tfrac32 & -1 \\ 0 & 0 & \tfrac43\end{pmatrix}.$$

The pivots are $2, \tfrac32, \tfrac43$ and **$\det A = 2 \cdot \tfrac32 \cdot \tfrac43 = 4$**. Notice that $L$ and $U$ kept the band shape of $A$: a tridiagonal matrix has bidiagonal factors, and solving costs only $O(n)$ (the Thomas algorithm).

## Solving with L and U

To solve $A\mathbf{x} = \mathbf{b}$, write it as $L(U\mathbf{x}) = \mathbf{b}$ and set $\mathbf{y} = U\mathbf{x}$:

1. **Forward substitution**: solve $L\mathbf{y} = \mathbf{b}$ from the top row down. Row 1 gives $y_1$ directly, row 2 then gives $y_2$, and so on.
2. **Back substitution**: solve $U\mathbf{x} = \mathbf{y}$ from the bottom row up.

```figure Two triangular sweeps replace a full elimination: down through L for y, then up through U for x.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Solving A x = b with A = LU in two triangular steps: forward substitution down L to get y, then back substitution up U to get x">
<rect width="560" height="250" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="20" y="70" width="110" height="60" rx="8" fill="#fff" stroke="#1b2160" stroke-width="1.5"/>
<text x="75" y="96" font-size="16" fill="#1b2160" text-anchor="middle" font-weight="bold">A x = b</text>
<text x="75" y="117" font-size="13" fill="#64748b" text-anchor="middle">A = LU</text>
<line x1="132" y1="100" x2="145" y2="100" stroke="#1b2160" stroke-width="2"/>
<polygon points="153,100 145,104 145,96" fill="#1b2160" stroke="none" stroke-width="1"/>
<polygon points="175,50 175,150 275,150" fill="#dcf2e3" stroke="#15803d" stroke-width="2"/>
<text x="210" y="175" font-size="15" fill="#15803d" text-anchor="middle" font-weight="bold">L y = b</text>
<line x1="164" y1="58" x2="164" y2="133" stroke="#15803d" stroke-width="2.5"/>
<polygon points="164,142 159.5,133 168.5,133" fill="#15803d" stroke="none" stroke-width="1"/>
<text x="225" y="200" font-size="13" fill="#15803d" text-anchor="middle">forward: y₁ first</text>
<line x1="290" y1="100" x2="322" y2="100" stroke="#1b2160" stroke-width="2"/>
<polygon points="330,100 322,104 322,96" fill="#1b2160" stroke="none" stroke-width="1"/>
<text x="310" y="90" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">y</text>
<polygon points="340,50 440,50 440,150" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="2"/>
<text x="390" y="175" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">U x = y</text>
<line x1="455" y1="142" x2="455" y2="67" stroke="#2a3bd1" stroke-width="2.5"/>
<polygon points="455,58 459.5,67 450.5,67" fill="#2a3bd1" stroke="none" stroke-width="1"/>
<text x="390" y="200" font-size="13" fill="#2a3bd1" text-anchor="middle">backward: xₙ first</text>
<line x1="470" y1="100" x2="492" y2="100" stroke="#1b2160" stroke-width="2"/>
<polygon points="500,100 492,104 492,96" fill="#1b2160" stroke="none" stroke-width="1"/>
<text x="520" y="105" font-size="16" fill="#1b2160" text-anchor="middle" font-weight="bold">x</text>
<text x="280" y="235" font-size="13" fill="#64748b" text-anchor="middle">each triangular solve costs about n² operations; the factorisation costs about (2/3)n³</text>
</g>
</svg>
```

**Worked example 2.** With the first factorisation, solve $A\mathbf{x} = (4, 10, 24)^\top$.

Forward: $y_1 = 4$; $2y_1 + y_2 = 10$ gives $y_2 = 2$; $4y_1 + 3y_2 + y_3 = 24$ gives $y_3 = 24 - 16 - 6 = 2$.

Back: $2x_3 = 2$ gives $x_3 = 1$; $x_2 + x_3 = 2$ gives $x_2 = 1$; $2x_1 + x_2 + x_3 = 4$ gives $x_1 = 1$. **$\mathbf{x} = (1, 1, 1)$.**

Notice that $\mathbf{y}$ is just $\mathbf{b}$ after the same row operations that turned $A$ into $U$: forward substitution with $L$ replays elimination on the right-hand side.

### What it costs

| Task | Operations (leading term) |
|---|---|
| factor $A = LU$ | about $\tfrac23 n^3$ (counting additions and multiplications) |
| one forward plus one back substitution | about $2n^2$ |
| $k$ right-hand sides | $\tfrac23 n^3 + 2kn^2$ |
| $A^{-1}$ (solve for the $n$ columns of $I$) | about $2n^3$ |

```figure For a 1000 × 1000 matrix, redoing elimination for every right-hand side costs about 0.67 billion operations each time (coral). Factoring once and reusing L and U adds only 2 million per extra system (green).
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Line chart of arithmetic work for solving k systems with the same 1000 by 1000 matrix: redoing elimination each time grows steeply, while factorising once and reusing L and U stays almost flat">
<rect width="560" height="280" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="80" y1="220" x2="520" y2="220" stroke="#dfe3f3" stroke-width="1"/>
<text x="74" y="225" font-size="13" fill="#64748b" text-anchor="end">0</text>
<line x1="80" y1="152.1" x2="520" y2="152.1" stroke="#dfe3f3" stroke-width="1"/>
<text x="74" y="157.1" font-size="13" fill="#64748b" text-anchor="end">5</text>
<line x1="80" y1="84.3" x2="520" y2="84.3" stroke="#dfe3f3" stroke-width="1"/>
<text x="74" y="89.3" font-size="13" fill="#64748b" text-anchor="end">10</text>
<line x1="80" y1="220" x2="80" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="80" y="240" font-size="13" fill="#64748b" text-anchor="middle">0</text>
<line x1="190" y1="220" x2="190" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="190" y="240" font-size="13" fill="#64748b" text-anchor="middle">5</text>
<line x1="300" y1="220" x2="300" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="300" y="240" font-size="13" fill="#64748b" text-anchor="middle">10</text>
<line x1="410" y1="220" x2="410" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="410" y="240" font-size="13" fill="#64748b" text-anchor="middle">15</text>
<line x1="520" y1="220" x2="520" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="520" y="240" font-size="13" fill="#64748b" text-anchor="middle">20</text>
<line x1="80" y1="220" x2="520" y2="220" stroke="#1b2160" stroke-width="1.5"/>
<line x1="80" y1="30" x2="80" y2="220" stroke="#1b2160" stroke-width="1.5"/>
<text x="300" y="260" font-size="14" fill="#1b2160" text-anchor="middle">number of right-hand sides k</text>
<text x="36" y="125" font-size="14" fill="#1b2160" text-anchor="middle" transform="rotate(-90 36 125)">billions of operations</text>
<polyline points="102,211 104.1,210.1 106.2,209.2 108.3,208.4 110.4,207.5 112.5,206.7 114.5,205.8 116.6,204.9 118.7,204.1 120.8,203.2 122.9,202.4 125,201.5 127.1,200.6 129.2,199.8 131.3,198.9 133.3,198.1 135.4,197.2 137.5,196.3 139.6,195.5 141.7,194.6 143.8,193.8 145.9,192.9 148,192 150.1,191.2 152.2,190.3 154.2,189.5 156.3,188.6 158.4,187.7 160.5,186.9 162.6,186 164.7,185.2 166.8,184.3 168.9,183.4 171,182.6 173.1,181.7 175.2,180.9 177.2,180 179.3,179.2 181.4,178.3 183.5,177.4 185.6,176.6 187.7,175.7 189.8,174.9 191.9,174 194,173.1 196.1,172.3 198.1,171.4 200.2,170.6 202.3,169.7 204.4,168.8 206.5,168 208.6,167.1 210.7,166.3 212.8,165.4 214.9,164.5 216.9,163.7 219,162.8 221.1,162 223.2,161.1 225.3,160.2 227.4,159.4 229.5,158.5 231.6,157.7 233.7,156.8 235.8,155.9 237.8,155.1 239.9,154.2 242,153.4 244.1,152.5 246.2,151.6 248.3,150.8 250.4,149.9 252.5,149.1 254.6,148.2 256.7,147.3 258.8,146.5 260.8,145.6 262.9,144.8 265,143.9 267.1,143.1 269.2,142.2 271.3,141.3 273.4,140.5 275.5,139.6 277.6,138.8 279.6,137.9 281.7,137 283.8,136.2 285.9,135.3 288,134.5 290.1,133.6 292.2,132.7 294.3,131.9 296.4,131 298.5,130.2 300.5,129.3 302.6,128.4 304.7,127.6 306.8,126.7 308.9,125.9 311,125 313.1,124.1 315.2,123.3 317.3,122.4 319.4,121.6 321.4,120.7 323.5,119.8 325.6,119 327.7,118.1 329.8,117.3 331.9,116.4 334,115.5 336.1,114.7 338.2,113.8 340.3,113 342.4,112.1 344.4,111.2 346.5,110.4 348.6,109.5 350.7,108.7 352.8,107.8 354.9,107 357,106.1 359.1,105.2 361.2,104.4 363.2,103.5 365.3,102.7 367.4,101.8 369.5,100.9 371.6,100.1 373.7,99.2 375.8,98.4 377.9,97.5 380,96.6 382.1,95.8 384.1,94.9 386.2,94.1 388.3,93.2 390.4,92.3 392.5,91.5 394.6,90.6 396.7,89.8 398.8,88.9 400.9,88 403,87.2 405.1,86.3 407.1,85.5 409.2,84.6 411.3,83.7 413.4,82.9 415.5,82 417.6,81.2 419.7,80.3 421.8,79.4 423.9,78.6 425.9,77.7 428,76.9 430.1,76 432.2,75.1 434.3,74.3 436.4,73.4 438.5,72.6 440.6,71.7 442.7,70.9 444.8,70 446.9,69.1 448.9,68.3 451,67.4 453.1,66.6 455.2,65.7 457.3,64.8 459.4,64 461.5,63.1 463.6,62.3 465.7,61.4 467.8,60.5 469.8,59.7 471.9,58.8 474,58 476.1,57.1 478.2,56.2 480.3,55.4 482.4,54.5 484.5,53.7 486.6,52.8 488.6,51.9 490.7,51.1 492.8,50.2 494.9,49.4 497,48.5 499.1,47.6 501.2,46.8 503.3,45.9 505.4,45.1 507.5,44.2 509.5,43.3 511.6,42.5 513.7,41.6 515.8,40.8 517.9,39.9 520,39" fill="none" stroke="#e8553a" stroke-width="3"/>
<polyline points="102,210.9 104.1,210.9 106.2,210.9 108.3,210.9 110.4,210.9 112.5,210.9 114.5,210.9 116.6,210.9 118.7,210.9 120.8,210.9 122.9,210.9 125,210.9 127.1,210.9 129.2,210.9 131.3,210.9 133.3,210.9 135.4,210.9 137.5,210.9 139.6,210.9 141.7,210.9 143.8,210.9 145.9,210.9 148,210.9 150.1,210.9 152.2,210.9 154.2,210.9 156.3,210.9 158.4,210.9 160.5,210.9 162.6,210.9 164.7,210.8 166.8,210.8 168.9,210.8 171,210.8 173.1,210.8 175.2,210.8 177.2,210.8 179.3,210.8 181.4,210.8 183.5,210.8 185.6,210.8 187.7,210.8 189.8,210.8 191.9,210.8 194,210.8 196.1,210.8 198.1,210.8 200.2,210.8 202.3,210.8 204.4,210.8 206.5,210.8 208.6,210.8 210.7,210.8 212.8,210.8 214.9,210.8 216.9,210.8 219,210.8 221.1,210.8 223.2,210.8 225.3,210.8 227.4,210.8 229.5,210.8 231.6,210.8 233.7,210.8 235.8,210.8 237.8,210.8 239.9,210.8 242,210.8 244.1,210.7 246.2,210.7 248.3,210.7 250.4,210.7 252.5,210.7 254.6,210.7 256.7,210.7 258.8,210.7 260.8,210.7 262.9,210.7 265,210.7 267.1,210.7 269.2,210.7 271.3,210.7 273.4,210.7 275.5,210.7 277.6,210.7 279.6,210.7 281.7,210.7 283.8,210.7 285.9,210.7 288,210.7 290.1,210.7 292.2,210.7 294.3,210.7 296.4,210.7 298.5,210.7 300.5,210.7 302.6,210.7 304.7,210.7 306.8,210.7 308.9,210.7 311,210.7 313.1,210.7 315.2,210.7 317.3,210.7 319.4,210.7 321.4,210.7 323.5,210.7 325.6,210.6 327.7,210.6 329.8,210.6 331.9,210.6 334,210.6 336.1,210.6 338.2,210.6 340.3,210.6 342.4,210.6 344.4,210.6 346.5,210.6 348.6,210.6 350.7,210.6 352.8,210.6 354.9,210.6 357,210.6 359.1,210.6 361.2,210.6 363.2,210.6 365.3,210.6 367.4,210.6 369.5,210.6 371.6,210.6 373.7,210.6 375.8,210.6 377.9,210.6 380,210.6 382.1,210.6 384.1,210.6 386.2,210.6 388.3,210.6 390.4,210.6 392.5,210.6 394.6,210.6 396.7,210.6 398.8,210.6 400.9,210.6 403,210.6 405.1,210.6 407.1,210.5 409.2,210.5 411.3,210.5 413.4,210.5 415.5,210.5 417.6,210.5 419.7,210.5 421.8,210.5 423.9,210.5 425.9,210.5 428,210.5 430.1,210.5 432.2,210.5 434.3,210.5 436.4,210.5 438.5,210.5 440.6,210.5 442.7,210.5 444.8,210.5 446.9,210.5 448.9,210.5 451,210.5 453.1,210.5 455.2,210.5 457.3,210.5 459.4,210.5 461.5,210.5 463.6,210.5 465.7,210.5 467.8,210.5 469.8,210.5 471.9,210.5 474,210.5 476.1,210.5 478.2,210.5 480.3,210.5 482.4,210.5 484.5,210.5 486.6,210.5 488.6,210.4 490.7,210.4 492.8,210.4 494.9,210.4 497,210.4 499.1,210.4 501.2,210.4 503.3,210.4 505.4,210.4 507.5,210.4 509.5,210.4 511.6,210.4 513.7,210.4 515.8,210.4 517.9,210.4 520,210.4" fill="none" stroke="#15803d" stroke-width="3"/>
<text x="344" y="81.6" font-size="14" fill="#e8553a" text-anchor="end" font-weight="bold">eliminate afresh each time</text>
<text x="509" y="198.3" font-size="14" fill="#15803d" text-anchor="end" font-weight="bold">factor once, then 2n² per solve</text>
</g>
</svg>
```

This is also why you should almost never compute $A^{-1}$ to solve a system: $A^{-1}\mathbf{b}$ costs more than $LU$ and is less accurate.

## When does A = LU exist, and is it unique?

Elimination without row swaps breaks down exactly when a zero appears in a pivot position. The matrix $\begin{pmatrix} 0 & 1 \\ 1 & 1\end{pmatrix}$ is invertible but has no LU factorisation: its first pivot is 0, and no multiple of row 1 can clear the 1 below it.

> **Existence.** An invertible matrix has an LU factorisation (L with unit diagonal) exactly when all its leading principal minors det A₁, det A₂, …, det Aₙ are non-zero, where A_k is the top-left k × k block.

**Why.** Because $L$ is lower and $U$ upper triangular, the top-left $k \times k$ block of $A = LU$ is $A_k = L_kU_k$, so $\det A_k = u_{11}u_{22}\cdots u_{kk}$, the product of the first $k$ pivots. If every pivot is non-zero, every leading minor is non-zero. Conversely, if the leading minors are non-zero, elimination reaches step $k$ with pivot $u_{kk} = \det A_k / \det A_{k-1} \ne 0$, so it never stalls. ∎

> **Uniqueness.** If A is invertible and A = L₁U₁ = L₂U₂ with L₁, L₂ unit lower triangular, then L₁ = L₂ and U₁ = U₂.

**Proof.** $U_1, U_2$ are invertible (their diagonals multiply to $\det A \ne 0$). Rearranging, $L_2^{-1}L_1 = U_2U_1^{-1}$. The left side is lower triangular with unit diagonal; the right side is upper triangular. A matrix that is both is diagonal, and here its diagonal is all ones, so both sides equal $I$. ∎

### Doolittle, Crout and LDU

The version above, with 1s on the diagonal of $L$, is **Doolittle's**. **Crout's** puts the 1s on the diagonal of $U$ instead. Both come from the symmetric form

$$A = LDU,$$

with $L$ unit lower, $U$ unit upper, and $D$ the diagonal of pivots. Doolittle groups $D$ with $U$; Crout groups it with $L$. For $A = \begin{pmatrix} 2 & 1 \\ 4 & 3\end{pmatrix}$:

$$\underbrace{\begin{pmatrix} 1 & 0 \\ 2 & 1\end{pmatrix}\begin{pmatrix} 2 & 1 \\ 0 & 1\end{pmatrix}}_{\text{Doolittle}} = \underbrace{\begin{pmatrix} 2 & 0 \\ 4 & 1\end{pmatrix}\begin{pmatrix} 1 & \tfrac12 \\ 0 & 1\end{pmatrix}}_{\text{Crout}}.$$

Exam questions sometimes say which one they mean only by the shape of the answer, so check whether the 1s should be in $L$ or $U$.

## Row swaps: PA = LU and pivoting

When a zero (or a tiny number) lands in a pivot position, swap rows. Recording the swaps in a **permutation matrix** $P$ gives

$$PA = LU,$$

which exists for **every** invertible $A$. Then $\det A = \pm u_{11}\cdots u_{nn}$, with the sign $(-1)^{\text{number of swaps}}$.

Swapping is needed for accuracy, not just to avoid exact zeros. **Partial pivoting** picks, in each column, the entry of largest absolute value as the pivot. Look at

$$\begin{pmatrix} \varepsilon & 1 \\ 1 & 1\end{pmatrix}\begin{pmatrix} x \\ y\end{pmatrix} = \begin{pmatrix} 1 \\ 2\end{pmatrix}, \qquad \varepsilon = 10^{-20},$$

whose true solution is very nearly $x = y = 1$. Without a swap the multiplier is $10^{20}$, the second row becomes $(0,\ 1 - 10^{20})$, and in floating point the 1 is lost. Back substitution then gives $y = 1$ and $x = (1 - y)/\varepsilon = 0$, completely wrong. With the rows swapped the multiplier is $10^{-20}$ and the answer comes out right.

```python
import numpy as np

def lu_nopivot(A):
    """Doolittle LU without row swaps: returns unit lower L and upper U with A = LU."""
    A = np.array(A, dtype=float)
    n = len(A)
    L, U = np.eye(n), A.copy()
    for k in range(n - 1):
        for i in range(k + 1, n):
            L[i, k] = U[i, k] / U[k, k]
            U[i, k:] -= L[i, k] * U[k, k:]
    return L, U

def solve_lu(L, U, b):
    n = len(b)
    y = np.zeros(n)
    for i in range(n):
        y[i] = b[i] - L[i, :i] @ y[:i]
    x = np.zeros(n)
    for i in reversed(range(n)):
        x[i] = (y[i] - U[i, i + 1:] @ x[i + 1:]) / U[i, i]
    return y, x

L, U = lu_nopivot([[2, 1, 1], [4, 3, 3], [8, 7, 9]])
print(L, U, sep="\n")
print(solve_lu(L, U, np.array([4., 10., 24.])))
eps = 1e-20
L, U = lu_nopivot([[eps, 1], [1, 1]])
print("no pivoting:", solve_lu(L, U, np.array([1., 2.]))[1])
L, U = lu_nopivot([[1, 1], [eps, 1]])
print("with the rows swapped:", solve_lu(L, U, np.array([2., 1.]))[1])
```

It prints the $L$ and $U$ of the figure, then $\mathbf{y} = (4, 2, 2)$ and $\mathbf{x} = (1, 1, 1)$, then `no pivoting: [0. 1.]` and `with the rows swapped: [1. 1.]`.

## Symmetric matrices: LDLᵀ and Cholesky

If $A$ is symmetric and has an LU factorisation, then $A = LDU$ with $U = L^\top$ (transpose both sides of $A = LDU$ and use uniqueness), so

$$A = LDL^\top.$$

In worked example 1, $D = \operatorname{diag}(2, \tfrac32, \tfrac43)$ and $L$ is as found.

If moreover $A$ is **symmetric positive definite** (all pivots positive, equivalently $\mathbf{x}^\top A\mathbf{x} > 0$ for all $\mathbf{x} \ne 0$), split $D = D^{1/2}D^{1/2}$ and absorb one half into each factor:

$$A = (LD^{1/2})(LD^{1/2})^\top = GG^\top,$$

the **Cholesky factorisation**, with $G$ lower triangular with positive diagonal. It needs no pivoting, takes half the work of LU, and also serves as a test: it succeeds (no square root of a negative number) exactly when $A$ is positive definite.

**Worked example 3.** Cholesky of $A = \begin{pmatrix} 4 & 2 \\ 2 & 3\end{pmatrix}$.

$g_{11} = \sqrt4 = 2$; $g_{21} = 2/g_{11} = 1$; $g_{22} = \sqrt{3 - g_{21}^2} = \sqrt2$. **$G = \begin{pmatrix} 2 & 0 \\ 1 & \sqrt2\end{pmatrix}$**, and indeed $GG^\top = \begin{pmatrix} 4 & 2 \\ 2 & 1 + 2\end{pmatrix}$.

**Worked example 4 (GATE pattern).** For $A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 5 & 8 \\ 3 & 8 & 14\end{pmatrix}$, find $U$ in Doolittle's factorisation and $\det A$.

$\ell_{21} = 2$: row 2 becomes $(0, 1, 2)$. $\ell_{31} = 3$: row 3 becomes $(0, 2, 5)$. $\ell_{32} = 2$: row 3 becomes $(0, 0, 1)$. **$U = \begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & 2 \\ 0 & 0 & 1\end{pmatrix}$**, $L$ has $2, 3, 2$ below the diagonal, and **$\det A = 1$**. Since $A$ is symmetric with positive pivots it is positive definite, and $A = LL^\top$ here because all pivots equal 1.

## Shortcuts and traps

- **Read L straight from elimination**: the multiplier that cleared position $(i, j)$ goes into $L$ at $(i, j)$, with its sign as used in "row $i$ minus $\ell$ times row $j$".
- **det A = product of U's diagonal** (Doolittle), times $-1$ for each row swap.
- **Check the leading principal minors** to decide whether LU without pivoting exists. An invertible matrix with $a_{11} = 0$ has none.
- **Unique only with a convention**: unit diagonal in $L$ (Doolittle) or in $U$ (Crout). Without one, $L$ can be scaled by any diagonal matrix and $U$ by its inverse.
- **Factor once, solve many times**: $\tfrac23 n^3$ once, then $2n^2$ per right-hand side.
- **Do not invert to solve.** LU is cheaper and more accurate than forming $A^{-1}$.
- **Band and sparsity patterns are kept** (without pivoting): tridiagonal in, bidiagonal factors out.
- **Symmetric positive definite: use Cholesky**, half the cost, no pivoting.
- **Tiny pivots are as dangerous as zero ones** in floating point: use partial pivoting.

## Test yourself

<details><summary>1. Find the Doolittle LU factorisation of the 2 by 2 matrix with rows (3, 6) and (1, 5).</summary>

$\ell_{21} = 1/3$; row 2 becomes $(0, 5 - 2) = (0, 3)$. $L = \begin{pmatrix} 1 & 0 \\ \tfrac13 & 1\end{pmatrix}$, $U = \begin{pmatrix} 3 & 6 \\ 0 & 3\end{pmatrix}$, and $\det A = 9$.
</details>

<details><summary>2. Does the matrix with rows (1, 2), (2, 4) have an LU factorisation? Is it unique?</summary>

Yes: $\ell_{21} = 2$ and $U = \begin{pmatrix} 1 & 2 \\ 0 & 0\end{pmatrix}$. The matrix is singular, and the existence and uniqueness theorems above were for invertible matrices; here the factorisation happens to exist, with a zero last pivot.
</details>

<details><summary>3. Using L and U from worked example 1, solve A x = (1, 0, 1).</summary>

Forward: $y_1 = 1$; $y_2 = 0 + \tfrac12 y_1 = \tfrac12$; $y_3 = 1 + \tfrac23 y_2 = \tfrac43$. Back: $x_3 = \tfrac{4/3}{4/3} = 1$; $\tfrac32 x_2 - x_3 = \tfrac12$ gives $x_2 = 1$; $2x_1 - x_2 = 1$ gives $x_1 = 1$. So $\mathbf{x} = (1, 1, 1)$.
</details>

<details><summary>4. For which values of a does the matrix with rows (a, 1), (1, a) have a Cholesky factorisation?</summary>

It needs positive pivots: $a > 0$ and $a - 1/a > 0$, i.e. $a^2 > 1$. So $a > 1$.
</details>

<details><summary>5. Roughly how many times faster is solving 100 systems with the same 500 by 500 matrix using one LU factorisation than redoing elimination each time?</summary>

Separately: $100 \times \tfrac23 (500)^3 \approx 8.3 \times 10^9$. With LU: $\tfrac23(500)^3 + 100 \times 2(500)^2 \approx 8.3 \times 10^7 + 5 \times 10^7 = 1.33 \times 10^8$. About 63 times faster.
</details>

<details><summary>6. Why is the product of the elimination matrices, rather than their inverses, a poor way to describe L?</summary>

$E_{32}E_{31}E_{21}$ mixes multipliers: its $(3, 1)$ entry is $\ell_{32}\ell_{21} - \ell_{31}$, not a single multiplier. The inverses multiply in the opposite order, where no such mixing happens, so each multiplier sits alone in its place in $L$.
</details>
