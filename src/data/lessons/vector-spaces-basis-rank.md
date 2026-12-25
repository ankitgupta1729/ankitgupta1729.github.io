---
slug: vector-spaces-basis-rank
title: Vector spaces, subspaces, basis, dimension and rank
subject: Mathematics
unit: Linear algebra
exams: gate, tifr, isi-cmi, cmi
level: Beginner to exam level
summary: Test whether a set is a subspace, decide linear independence, find a basis and the dimension of the common spaces, compute rank and nullity and use the rank–nullity theorem and rank inequalities, including counting questions over finite fields.
refs:
  - MIT OpenCourseWare 18.06: Linear Algebra (Gilbert Strang) | https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
  - Sheldon Axler, Linear Algebra Done Right (free open-access edition) | https://linear.axler.net/
  - Jim Hefferon, Linear Algebra (free textbook) | https://hefferon.net/linearalgebra/
  - Wikipedia: Rank–nullity theorem | https://en.wikipedia.org/wiki/Rank%E2%80%93nullity_theorem
sims:
  - vectors | Vectors and spans in 3D
---

## Recipes and ingredients

A sweet shop makes three mixtures from cashews, almonds and raisins. Mixture A is 1 part cashew, 2 parts almond, 3 parts raisin; mixture B is 4, 5, 6; mixture C is 7, 8, 9. Does the shop really need all three on its shelf?

Look closely: $A + C = (8, 10, 12) = 2B$. So C is just two scoops of B minus one of A. Any blend you can make from A, B and C you can already make from A and B. The three recipes are **dependent**, and the "space" of blends they can produce is really two-dimensional, not three.

Those words, dependent, span, dimension, are the language of vector spaces. They answer questions like "how many of these are really different?", "how many free choices does this system have?" and "how big is this set of matrices or polynomials?", which is what GATE, TIFR, ISI and CMI ask under this heading.

## Vector spaces and subspaces

A **vector space** over a field $F$ (usually $\mathbb{R}$, sometimes $\mathbb{C}$ or a finite field) is a set $V$ with addition and scalar multiplication obeying the familiar rules: addition is commutative and associative, there is a zero vector and negatives, and scalars distribute and associate as expected. The point of the abstract definition is that many different objects behave the same way:

- $\mathbb{R}^n$, lists of $n$ numbers;
- $P_n$, polynomials of degree at most $n$;
- $M_{m \times n}$, all $m \times n$ matrices;
- functions $\mathbb{R} \to \mathbb{R}$, or continuous ones, or solutions of $y'' + y = 0$.

A **subspace** is a subset $W \subseteq V$ that is a vector space in its own right. You never need to check all the axioms:

> W is a subspace exactly when it contains 0 and is closed under addition and scalar multiplication: if u, w ∈ W and c is a scalar, then u + w ∈ W and cu ∈ W.

```figure A plane through the origin is closed under addition, so it is a subspace. A parallel plane that misses the origin is not: adding two of its vectors lands off the plane.
<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two panels in three dimensions. Left: a plane through the origin, closed under adding vectors, is a subspace. Right: a parallel plane shifted off the origin is not, because the sum of two of its vectors leaves it">
<rect width="560" height="270" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<polygon points="35,195 165,230 250,155 120,120" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1.5" fill-opacity="0.18"/>
<line x1="130" y1="170" x2="233.1" y2="188.7" stroke="#64748b" stroke-width="1.5"/>
<polygon points="240,190 232.5,192.2 233.7,185.3" fill="#64748b" stroke="none" stroke-width="1"/>
<line x1="130" y1="170" x2="130" y2="57" stroke="#64748b" stroke-width="1.5"/>
<polygon points="130,50 133.5,57 126.5,57" fill="#64748b" stroke="none" stroke-width="1"/>
<line x1="130" y1="170" x2="75.4" y2="215.5" stroke="#64748b" stroke-width="1.5"/>
<polygon points="70,220 73.1,212.8 77.6,218.2" fill="#64748b" stroke="none" stroke-width="1"/>
<circle cx="130" cy="170" r="3.5" fill="#1b2160" stroke="#1b2160" stroke-width="1"/>
<text x="138" y="164" font-size="13" fill="#1b2160" text-anchor="start">0</text>
<line x1="130" y1="170" x2="192" y2="174.4" stroke="#2a3bd1" stroke-width="2.5"/>
<polygon points="200,175 191.7,178.4 192.3,170.4" fill="#2a3bd1" stroke="none" stroke-width="1"/>
<line x1="130" y1="170" x2="114" y2="141.9" stroke="#2a3bd1" stroke-width="2.5"/>
<polygon points="110,135 117.4,140 110.5,143.9" fill="#2a3bd1" stroke="none" stroke-width="1"/>
<line x1="130" y1="170" x2="173.1" y2="144.1" stroke="#15803d" stroke-width="2.5"/>
<polygon points="180,140 175.2,147.5 171.1,140.7" fill="#15803d" stroke="none" stroke-width="1"/>
<text x="202" y="167" font-size="14" fill="#2a3bd1" text-anchor="start" font-weight="bold">u</text>
<text x="104" y="131" font-size="14" fill="#2a3bd1" text-anchor="end" font-weight="bold">w</text>
<text x="186" y="134" font-size="14" fill="#15803d" text-anchor="start" font-weight="bold">u + w</text>
<text x="130" y="255" font-size="14" fill="#15803d" text-anchor="middle" font-weight="bold">through 0: a subspace</text>
<line x1="400" y1="190" x2="503.1" y2="208.7" stroke="#64748b" stroke-width="1.5"/>
<polygon points="510,210 502.5,212.2 503.7,205.3" fill="#64748b" stroke="none" stroke-width="1"/>
<line x1="400" y1="190" x2="400" y2="77" stroke="#64748b" stroke-width="1.5"/>
<polygon points="400,70 403.5,77 396.5,77" fill="#64748b" stroke="none" stroke-width="1"/>
<line x1="400" y1="190" x2="345.4" y2="235.5" stroke="#64748b" stroke-width="1.5"/>
<polygon points="340,240 343.1,232.8 347.6,238.2" fill="#64748b" stroke="none" stroke-width="1"/>
<circle cx="400" cy="190" r="3.5" fill="#1b2160" stroke="#1b2160" stroke-width="1"/>
<text x="408" y="184" font-size="13" fill="#1b2160" text-anchor="start">0</text>
<polygon points="305,160 435,195 520,120 390,85" fill="#e8553a" stroke="#e8553a" stroke-width="1.5" fill-opacity="0.18"/>
<line x1="400" y1="190" x2="463.5" y2="144.6" stroke="#e8553a" stroke-width="2.5"/>
<polygon points="470,140 465.8,147.9 461.2,141.4" fill="#e8553a" stroke="none" stroke-width="1"/>
<line x1="400" y1="190" x2="381.7" y2="107.8" stroke="#e8553a" stroke-width="2.5"/>
<polygon points="380,100 385.6,106.9 377.8,108.7" fill="#e8553a" stroke="none" stroke-width="1"/>
<line x1="400" y1="190" x2="447.3" y2="57.5" stroke="#1b2160" stroke-width="2.5"/>
<polygon points="450,50 451.1,58.9 443.5,56.2" fill="#1b2160" stroke="none" stroke-width="1"/>
<text x="476" y="144" font-size="14" fill="#e8553a" text-anchor="start" font-weight="bold">u</text>
<text x="374" y="100" font-size="14" fill="#e8553a" text-anchor="end" font-weight="bold">w</text>
<text x="442" y="46" font-size="14" fill="#1b2160" text-anchor="end" font-weight="bold">u + w</text>
<text x="464" y="84" font-size="13" fill="#1b2160" text-anchor="start">(off the plane)</text>
<text x="400" y="255" font-size="14" fill="#e8553a" text-anchor="middle" font-weight="bold">misses 0: not a subspace</text>
</g>
</svg>
```

**Worked example 1.** Which are subspaces of $\mathbb{R}^3$?

1. $\{(x, y, z) : x + 2y - z = 0\}$. Contains 0; if two vectors satisfy the equation so does their sum and any multiple. **Yes.**
2. $\{(x, y, z) : x + 2y - z = 1\}$. Does not contain 0. **No.**
3. $\{(x, y, z) : xy = 0\}$ (the union of two planes). $(1, 0, 0)$ and $(0, 1, 0)$ are in it but their sum $(1, 1, 0)$ is not. **No.**
4. $\{(t, t^2, 0)\}$. $(1, 1, 0)$ is in it but $2(1, 1, 0)$ is not. **No.**

The solution set of a **homogeneous** linear system is always a subspace; of a non-homogeneous one, never. The intersection of subspaces is a subspace; a union usually is not (only when one contains the other).

## Span and linear independence

The **span** of $v_1, \dots, v_k$ is the set of all linear combinations $c_1v_1 + \dots + c_kv_k$, the smallest subspace containing them.

The vectors are **linearly independent** if the only combination giving zero is the trivial one:

$$c_1v_1 + \dots + c_kv_k = 0 \implies c_1 = \dots = c_k = 0.$$

Otherwise they are **dependent**, which means at least one of them is a combination of the others and can be dropped without shrinking the span.

**How to test in $\mathbb{R}^n$.** Put the vectors as columns of a matrix and row-reduce. They are independent exactly when every column has a pivot, that is, when the rank equals the number of vectors. For $n$ vectors in $\mathbb{R}^n$, that is the same as a non-zero determinant.

**Worked example 2.** Are $(1, 2, 3), (4, 5, 6), (7, 8, 9)$ independent?

The relation $v_1 - 2v_2 + v_3 = 0$ (the recipe puzzle) shows they are **dependent**. Equivalently, the matrix with these rows has determinant 0. Any two of them are independent, so they span a plane.

Quick facts: any set containing 0 is dependent; two vectors are dependent exactly when one is a multiple of the other; in $\mathbb{R}^n$, more than $n$ vectors are always dependent.

## Basis, dimension and coordinates

A **basis** of $V$ is a set that is linearly independent **and** spans $V$. Every vector then has exactly one expression as a combination of the basis vectors; those coefficients are its **coordinates**.

The key theorem: **every basis of $V$ has the same number of vectors**, the **dimension** $\dim V$. (It rests on the exchange lemma: in a space spanned by $m$ vectors, any independent set has at most $m$ vectors.) In an $n$-dimensional space:

- any $n$ independent vectors form a basis, and so do any $n$ spanning vectors;
- every independent set can be **extended** to a basis, and every spanning set can be **trimmed** to one.

| Space | Dimension | A basis |
|---|---|---|
| $\mathbb{R}^n$ | $n$ | standard vectors $e_1, \dots, e_n$ |
| $P_n$ (degree at most $n$) | $n + 1$ | $1, x, \dots, x^n$ |
| $M_{m \times n}$ | $mn$ | matrices with a single 1 |
| symmetric $n \times n$ | $n(n+1)/2$ | choose the diagonal and upper triangle |
| skew-symmetric $n \times n$ | $n(n-1)/2$ | choose the strict upper triangle |
| $n \times n$ with trace 0 | $n^2 - 1$ | one linear condition on $n^2$ entries |
| upper triangular $n \times n$ | $n(n+1)/2$ | entries on and above the diagonal |

A useful principle: **each independent linear condition lowers the dimension by one.** Polynomials of degree at most 3 with $p(1) = 0$ form a space of dimension $4 - 1 = 3$; with $p(1) = p(2) = 0$, dimension 2 (basis $(x-1)(x-2)$ and $x(x-1)(x-2)$).

**Worked example 3.** Find a basis and the dimension of $W = \{(x, y, z) : x + 2y - z = 0\}$.

Solve for $z = x + 2y$, with $x, y$ free: $(x, y, x + 2y) = x(1, 0, 1) + y(0, 1, 2)$. **Basis $\{(1, 0, 1), (0, 1, 2)\}$, dimension 2**: one equation in $\mathbb{R}^3$ cuts out a plane.

**Worked example 4.** Coordinates of $(3, 5)$ in the basis $(1, 1), (1, -1)$?

$a(1, 1) + b(1, -1) = (3, 5)$ gives $a + b = 3$, $a - b = 5$, so **$a = 4$, $b = -1$**.

## Sums and intersections of subspaces

For subspaces $U, W$ of $V$, the **sum** $U + W = \{u + w\}$ is a subspace, and

$$\dim(U + W) = \dim U + \dim W - \dim(U \cap W).$$

It is inclusion–exclusion for dimensions, and it can be proved by extending a basis of $U \cap W$ to bases of $U$ and of $W$ and checking that their union is a basis of $U + W$. If $U \cap W = \{0\}$ the sum is **direct**, written $U \oplus W$, and every vector of it splits uniquely as $u + w$.

**Worked example 5.** Two different planes through the origin in $\mathbb{R}^3$: $\dim(U + W) = 3$ (together they span everything), so $\dim(U \cap W) = 2 + 2 - 3 = 1$. **They meet in a line**, as you would picture. In $\mathbb{R}^4$, two 3-dimensional subspaces meet in a space of dimension at least $3 + 3 - 4 = 2$.

Every square matrix splits uniquely as symmetric plus skew-symmetric, $A = \tfrac12(A + A^\top) + \tfrac12(A - A^\top)$, so $M_{n \times n} = \text{Sym} \oplus \text{Skew}$; the dimensions check: $\tfrac{n(n+1)}{2} + \tfrac{n(n-1)}{2} = n^2$.

## Rank, nullity and the four subspaces

For an $m \times n$ matrix $A$ (a linear map from $\mathbb{R}^n$ to $\mathbb{R}^m$):

- the **column space** $C(A)$ = span of the columns = the image $\{A\mathbf{x}\}$, inside $\mathbb{R}^m$;
- the **null space** $N(A) = \{\mathbf{x} : A\mathbf{x} = 0\}$ = the kernel, inside $\mathbb{R}^n$;
- the **row space** $C(A^\top)$, inside $\mathbb{R}^n$;
- the **left null space** $N(A^\top)$, inside $\mathbb{R}^m$.

The **rank** is $\dim C(A)$; the **nullity** is $\dim N(A)$.

> **Row rank equals column rank.** Row operations do not change the row space, and they do not change which sets of columns are dependent. In echelon form, the non-zero rows and the pivot columns are both bases, and both number the pivots.

> **Rank–nullity.** For a linear map T from an n-dimensional space, dim ker T + dim im T = n. For a matrix: rank + nullity = number of columns.

**Proof.** Take a basis $u_1, \dots, u_k$ of $\ker T$ and extend it to a basis $u_1, \dots, u_k, w_1, \dots, w_{n-k}$ of the whole space. The images $T(w_1), \dots, T(w_{n-k})$ span the image, because every $T(v)$ is a combination of the $T(u_i) = 0$ and the $T(w_j)$. They are independent: if $\sum c_jT(w_j) = 0$ then $\sum c_jw_j \in \ker T$, so it is a combination of the $u_i$, and independence of the whole basis forces every $c_j = 0$. So $\dim \operatorname{im}T = n - k$. ∎

```figure The four fundamental subspaces of an m × n matrix of rank r. A sends the row space onto the column space and sends the whole null space to 0. Each pair inside the same space is orthogonal, and their dimensions add up to n and to m.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The four fundamental subspaces of an m by n matrix of rank r: row space of dimension r and null space of dimension n minus r inside R n; column space of dimension r and left null space of dimension m minus r inside R m">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<text x="130" y="28" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">inside ℝⁿ</text>
<text x="430" y="28" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">inside ℝᵐ</text>
<rect x="40" y="45" width="180" height="95" rx="8" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="2"/>
<text x="130" y="85" font-size="14" fill="#2a3bd1" text-anchor="middle" font-weight="bold">row space C(Aᵀ)</text>
<text x="130" y="108" font-size="14" fill="#2a3bd1" text-anchor="middle">dimension r</text>
<rect x="40" y="160" width="180" height="95" rx="8" fill="#fde3dd" stroke="#e8553a" stroke-width="2"/>
<text x="130" y="200" font-size="14" fill="#e8553a" text-anchor="middle" font-weight="bold">null space N(A)</text>
<text x="130" y="223" font-size="14" fill="#e8553a" text-anchor="middle">dimension n − r</text>
<rect x="340" y="45" width="180" height="95" rx="8" fill="#dcf2e3" stroke="#15803d" stroke-width="2"/>
<text x="430" y="85" font-size="14" fill="#15803d" text-anchor="middle" font-weight="bold">column space C(A)</text>
<text x="430" y="108" font-size="14" fill="#15803d" text-anchor="middle">dimension r</text>
<rect x="340" y="160" width="180" height="95" rx="8" fill="#fff4d6" stroke="#b7791f" stroke-width="2"/>
<text x="430" y="200" font-size="14" fill="#b7791f" text-anchor="middle" font-weight="bold">left null space N(Aᵀ)</text>
<text x="430" y="223" font-size="14" fill="#b7791f" text-anchor="middle">dimension m − r</text>
<line x1="222" y1="92" x2="328" y2="92" stroke="#1b2160" stroke-width="2.5"/>
<polygon points="338,92 328,97 328,87" fill="#1b2160" stroke="none" stroke-width="1"/>
<text x="280" y="84" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">A x</text>
<line x1="222" y1="207" x2="322.7" y2="135.2" stroke="#1b2160" stroke-width="2"/>
<polygon points="330,130 325.3,138.9 320.1,131.6" fill="#1b2160" stroke="none" stroke-width="1"/>
<text x="282" y="190" font-size="13" fill="#1b2160" text-anchor="start">A x = 0</text>
<text x="130" y="151" font-size="18" fill="#1b2160" text-anchor="middle">⟂</text>
<text x="430" y="151" font-size="18" fill="#1b2160" text-anchor="middle">⟂</text>
<text x="280" y="280" font-size="13" fill="#64748b" text-anchor="middle">row space ⟂ null space, column space ⟂ left null space</text>
</g>
</svg>
```

**Worked example 6.** For $A = \begin{pmatrix} 1 & 2 & 0 & 1 \\ 2 & 4 & 1 & 3 \\ 3 & 6 & 1 & 4\end{pmatrix}$, find the rank, the nullity and bases of the four subspaces.

$R_2 - 2R_1 = (0, 0, 1, 1)$, $R_3 - 3R_1 = (0, 0, 1, 1)$, then $R_3 - R_2 = 0$. Echelon form $\begin{pmatrix} 1 & 2 & 0 & 1 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0\end{pmatrix}$, pivots in columns 1 and 3. **Rank 2, nullity $4 - 2 = 2$.**

```figure The echelon form of worked example 6. Pivot columns count the rank; free columns count the nullity; together they make up all n = 4 columns.
<svg viewBox="0 0 560 258" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Echelon form of a 3 by 4 matrix with pivots in columns 1 and 3 and free columns 2 and 4, showing rank 2 and nullity 2">
<rect width="560" height="258" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="150" y="42" width="60" height="26" rx="0" fill="#e6e9fb" stroke="none" stroke-width="0"/>
<text x="180" y="60" font-size="13" fill="#2a3bd1" text-anchor="middle" font-weight="bold">pivot</text>
<text x="180" y="212" font-size="14" fill="#2a3bd1" text-anchor="middle">x₁</text>
<rect x="210" y="42" width="60" height="26" rx="0" fill="#fde3dd" stroke="none" stroke-width="0"/>
<text x="240" y="60" font-size="13" fill="#e8553a" text-anchor="middle" font-weight="bold">free</text>
<text x="240" y="212" font-size="14" fill="#e8553a" text-anchor="middle">x₂</text>
<rect x="270" y="42" width="60" height="26" rx="0" fill="#e6e9fb" stroke="none" stroke-width="0"/>
<text x="300" y="60" font-size="13" fill="#2a3bd1" text-anchor="middle" font-weight="bold">pivot</text>
<text x="300" y="212" font-size="14" fill="#2a3bd1" text-anchor="middle">x₃</text>
<rect x="330" y="42" width="60" height="26" rx="0" fill="#fde3dd" stroke="none" stroke-width="0"/>
<text x="360" y="60" font-size="13" fill="#e8553a" text-anchor="middle" font-weight="bold">free</text>
<text x="360" y="212" font-size="14" fill="#e8553a" text-anchor="middle">x₄</text>
<circle cx="180" cy="88" r="15" fill="#fff4d6" stroke="#b7791f" stroke-width="2"/>
<text x="180" y="94" font-size="16" fill="#1b2160" text-anchor="middle">1</text>
<text x="240" y="94" font-size="16" fill="#1b2160" text-anchor="middle">2</text>
<text x="300" y="94" font-size="16" fill="#1b2160" text-anchor="middle">0</text>
<text x="360" y="94" font-size="16" fill="#1b2160" text-anchor="middle">1</text>
<text x="180" y="134" font-size="16" fill="#1b2160" text-anchor="middle">0</text>
<text x="240" y="134" font-size="16" fill="#1b2160" text-anchor="middle">0</text>
<circle cx="300" cy="128" r="15" fill="#fff4d6" stroke="#b7791f" stroke-width="2"/>
<text x="300" y="134" font-size="16" fill="#1b2160" text-anchor="middle">1</text>
<text x="360" y="134" font-size="16" fill="#1b2160" text-anchor="middle">1</text>
<text x="180" y="174" font-size="16" fill="#1b2160" text-anchor="middle">0</text>
<text x="240" y="174" font-size="16" fill="#1b2160" text-anchor="middle">0</text>
<text x="300" y="174" font-size="16" fill="#1b2160" text-anchor="middle">0</text>
<text x="360" y="174" font-size="16" fill="#1b2160" text-anchor="middle">0</text>
<path d="M154,70 h-6 v120 h6" fill="none" stroke="#1b2160" stroke-width="2"/>
<path d="M386,70 h6 v120 h-6" fill="none" stroke="#1b2160" stroke-width="2"/>
<text x="40" y="110" font-size="15" fill="#2a3bd1" text-anchor="start" font-weight="bold">rank = 2</text>
<text x="40" y="130" font-size="13" fill="#2a3bd1" text-anchor="start">(pivots)</text>
<text x="520" y="110" font-size="15" fill="#e8553a" text-anchor="end" font-weight="bold">nullity = 2</text>
<text x="520" y="130" font-size="13" fill="#e8553a" text-anchor="end">(free columns)</text>
<text x="280" y="250" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">2 + 2 = 4 columns: rank + nullity = n</text>
</g>
</svg>
```

- **Column space**: columns 1 and 3 **of the original $A$**: $(1, 2, 3)$ and $(0, 1, 1)$.
- **Row space**: the non-zero echelon rows $(1, 2, 0, 1)$ and $(0, 0, 1, 1)$.
- **Null space**: free variables $x_2, x_4$. From the rows, $x_3 = -x_4$ and $x_1 = -2x_2 - x_4$. Setting $(x_2, x_4) = (1, 0)$ and $(0, 1)$: $(-2, 1, 0, 0)$ and $(-1, 0, -1, 1)$.
- **Left null space**: dimension $3 - 2 = 1$. The row operations showed $R_3 - R_1 - R_2 = 0$ (since $R_3 - 3R_1 - (R_2 - 2R_1) = 0$), so $(-1, -1, 1)$.

A common slip: taking the pivot columns **of the echelon form** as a basis of the column space. Row operations change the column space; only the positions of the pivots carry over.

## Rank inequalities and quick facts

For matrices of compatible sizes ($A$ is $m \times n$, $B$ is $n \times p$):

- $\operatorname{rank}A \le \min(m, n)$, and $\operatorname{rank}A = \operatorname{rank}A^\top$;
- $\operatorname{rank}(AB) \le \min(\operatorname{rank}A, \operatorname{rank}B)$ (the columns of $AB$ lie in $C(A)$; its rows lie in the row space of $B$);
- **Sylvester**: $\operatorname{rank}A + \operatorname{rank}B - n \le \operatorname{rank}(AB)$;
- $\operatorname{rank}(A + B) \le \operatorname{rank}A + \operatorname{rank}B$;
- multiplying by an invertible matrix does not change the rank;
- $\operatorname{rank}(A^\top A) = \operatorname{rank}A$ for real $A$ (if $A^\top A\mathbf{x} = 0$ then $\|A\mathbf{x}\|^2 = \mathbf{x}^\top A^\top A\mathbf{x} = 0$, so the null spaces agree);
- a non-zero $\mathbf{u}\mathbf{v}^\top$ has rank 1, and every rank-1 matrix has this form.

**Worked example 7 (TIFR and CMI style).** $A$ is a real $5 \times 5$ matrix with $A^2 = 0$. Show $\operatorname{rank}A \le 2$.

$A^2 = 0$ means $A(A\mathbf{x}) = 0$ for every $\mathbf{x}$, so the column space lies inside the null space: $\operatorname{rank}A \le \operatorname{nullity}A = 5 - \operatorname{rank}A$. Hence $2\operatorname{rank}A \le 5$ and **$\operatorname{rank}A \le 2$**. (Rank 2 is possible, so the bound is sharp.)

### Counting over finite fields

Over the field $\mathbb{F}_q$ with $q$ elements, an $n$-dimensional space has $q^n$ vectors. To build an invertible $n \times n$ matrix, choose the rows one by one, each outside the span of the previous ones: the $k$-th row avoids $q^{k-1}$ vectors. So

$$|GL_n(\mathbb{F}_q)| = (q^n - 1)(q^n - q)(q^n - q^2)\cdots(q^n - q^{n-1}).$$

**Worked example 8.** Over $\mathbb{F}_2$: invertible $2 \times 2$ matrices number $(4 - 1)(4 - 2) = $ **6**, and $3 \times 3$ number $7 \cdot 6 \cdot 4 =$ **168**. The number of 1-dimensional subspaces of $\mathbb{F}_2^3$ is $(2^3 - 1)/(2 - 1) =$ **7** (each non-zero vector spans its own line, and each line has $q - 1 = 1$ non-zero vector).

The program confirms the rank and null space of worked example 6 and the counts over $\mathbb{F}_2$ by brute force:

```python
import numpy as np
from itertools import product

A = np.array([[1, 2, 0, 1], [2, 4, 1, 3], [3, 6, 1, 4]])
r = np.linalg.matrix_rank(A)
print("rank", r, " nullity", A.shape[1] - r)
for v in ([-2, 1, 0, 0], [-1, 0, -1, 1]):
    print(v, "->", A @ np.array(v))

def rank_mod2(rows):
    rows, r = [list(x) for x in rows], 0
    for c in range(len(rows[0])):
        p = next((i for i in range(r, len(rows)) if rows[i][c]), None)
        if p is None:
            continue
        rows[r], rows[p] = rows[p], rows[r]
        for i in range(len(rows)):
            if i != r and rows[i][c]:
                rows[i] = [(a + b) % 2 for a, b in zip(rows[i], rows[r])]
        r += 1
    return r

for n in (2, 3):
    count = sum(rank_mod2([m[i * n:(i + 1) * n] for i in range(n)]) == n for m in product([0, 1], repeat=n * n))
    formula = np.prod([2**n - 2**i for i in range(n)])
    print(f"invertible {n}x{n} over F2:", count, formula)
```

Output: `rank 2  nullity 2`, both null vectors map to `[0 0 0]`, then `6 6` and `168 168`.

## Shortcuts and traps

- **Subspace test**: check $0$, then closure. A set defined by a non-homogeneous equation, a product like $xy = 0$, or an inequality is almost never a subspace.
- **Independence = rank equals number of vectors.** For $n$ vectors in $\mathbb{R}^n$, a non-zero determinant.
- **Dimension by counting free choices**, minus one for each independent linear condition.
- **Column space basis: pivot columns of the original matrix**, not of the echelon form. Row space basis: non-zero rows of the echelon form (either is fine).
- **rank + nullity = number of columns**, not rows.
- **$\dim(U + W) = \dim U + \dim W - \dim(U \cap W)$**: use it to force an intersection to be non-trivial.
- **$\operatorname{rank}(AB) \le \min$**, and **Sylvester** gives the lower bound.
- **$A^2 = 0$ forces image ⊆ kernel**, so $\operatorname{rank}A \le n/2$.
- **The union of two subspaces is a subspace only if one contains the other.**

## Test yourself

<details><summary>1. Is the set of 2 by 2 real matrices with determinant 0 a subspace?</summary>

No. $\begin{pmatrix} 1 & 0 \\ 0 & 0\end{pmatrix}$ and $\begin{pmatrix} 0 & 0 \\ 0 & 1\end{pmatrix}$ both have determinant 0, but their sum is $I$, with determinant 1.
</details>

<details><summary>2. For which k are (1, k, 1), (k, 1, 1), (1, 1, k) linearly dependent?</summary>

$\det\begin{pmatrix} 1 & k & 1 \\ k & 1 & 1 \\ 1 & 1 & k\end{pmatrix} = -k^3 + 3k - 2 = -(k - 1)^2(k + 2)$. Dependent for $k = 1$ and $k = -2$.
</details>

<details><summary>3. What is the dimension of the space of 4 by 4 real matrices that are symmetric and have trace 0?</summary>

Symmetric: $4 \cdot 5/2 = 10$. Trace 0 is one more independent condition: $10 - 1 = 9$.
</details>

<details><summary>4. A is a 7 by 9 matrix of rank 5. Find the dimensions of its four fundamental subspaces.</summary>

Column space 5 (in $\mathbb{R}^7$), left null space $7 - 5 = 2$, row space 5 (in $\mathbb{R}^9$), null space $9 - 5 = 4$.
</details>

<details><summary>5. U and W are subspaces of R to the 10 with dimensions 7 and 6. What is the smallest possible dimension of their intersection?</summary>

$\dim(U \cap W) = 7 + 6 - \dim(U + W) \ge 13 - 10 = 3$.
</details>

<details><summary>6. A and B are 4 by 4 matrices of rank 3 each. What are the possible ranks of AB?</summary>

At most $\min(3, 3) = 3$, and by Sylvester at least $3 + 3 - 4 = 2$. Both 2 and 3 occur, so the rank is 2 or 3.
</details>

<details><summary>7. How many 2-element bases (ordered pairs) does the space of pairs over the field with 3 elements have?</summary>

Pick the first vector: $9 - 1 = 8$ non-zero choices. The second must avoid the 3 multiples of the first: $9 - 3 = 6$. Total $8 \times 6 = 48$, which equals $|GL_2(\mathbb{F}_3)|$.
</details>
