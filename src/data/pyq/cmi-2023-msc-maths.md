---
id: cmi-2023-msc-maths
exam: cmi
year: 2023
subject: Mathematics (M.Sc./Ph.D.)
title: CMI 2023, M.Sc./Ph.D. Mathematics entrance
paper: https://www.cmi.ac.in/admissions/sample-qp/pgmath2023.pdf
source: official
status: verified
key: Checked against CMI's own solutions (https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf); every Part A answer and every final result in Part B agrees with them.
marking: Part A has 10 questions, each with one or more right options; Part B has 10 long questions, and the starred questions 17 to 20 are the ones CMI uses for Ph.D. selection. The 2023 paper prints no other instructions and gives sub-part marks only for some Part B questions; in CMI's usual pattern (as in 2025 and 2026) the test is 3 hours, Part A carries 4 marks a question with no partial credit and no negative marks and screens candidates, and each Part B question is worth 10 marks, of which you answer any 6.
notes: Exam held on 7 May 2023. Questions are restated in our own words; open the official paper for the exact wording. In Q6 we read options (B) and (C) as the series of 1/(n^2 a_n) and 1/(n a_n), the only reading that fits the layout of the printed formulas. The long answers here are model solutions written by us; CMI's own solutions are linked above.
---

## Q1 | msq | Ring theory · integral domains of finite dimension over $\mathbb{C}$ | a;b;c | m=4 part=A
Let $R$ be an integral domain that contains $\mathbb{C}$ and is a finite-dimensional vector space over $\mathbb{C}$. Which statements are true?
- For every $a \in R$, the powers $1, a, a^2, \dots$ are linearly dependent over $\mathbb{C}$.
- $R$ is a field.
- $R = \mathbb{C}$.
- $R$ has transcendence degree 1 over $\mathbb{C}$.

### Method 1: Shortcut, every element satisfies a polynomial, and $\mathbb{C}$ is algebraically closed
1. **(A) true:** if $\dim_{\mathbb{C}} R = d$, any $d + 1$ vectors are dependent, in particular $1, a, \dots, a^d$.
2. So each $a$ is a root of a non-zero polynomial $p(t) \in \mathbb{C}[t]$. Over $\mathbb{C}$ it factors into linear pieces: $p(a) = c\prod_i (a - \lambda_i) = 0$.
3. **(C) true:** $R$ has no zero divisors, so one factor vanishes: $a = \lambda_i \in \mathbb{C}$. Every element of $R$ is a complex number, so $R = \mathbb{C}$.
4. **(B) true** because $\mathbb{C}$ is a field. **(D) false:** every element is algebraic (indeed in $\mathbb{C}$), so the transcendence degree is 0. **Answer: (A), (B), (C).**

### Method 2: Why (B) holds even without using that $\mathbb{C}$ is algebraically closed
1. For $a \ne 0$, multiplication $m_a: R \to R$, $x \mapsto ax$, is $\mathbb{C}$-linear and injective (no zero divisors).
2. An injective linear map of a finite-dimensional space is onto, so $ax = 1$ for some $x$. Every non-zero element is a unit, so $R$ is a field. This is the same argument that shows every finite integral domain is a field.

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Algebraically closed field](https://en.wikipedia.org/wiki/Algebraically_closed_field)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf)

## Q2 | msq | Ring theory · Euclidean domains and an element of least size | b;c;d | m=4 part=A
Let $R$ be a Euclidean domain that is not a field, with Euclidean size function $d: R \setminus \{0\} \to \mathbb{N}$, and let $R^\times$ be its group of units. Which statements are true?
- $R = R^\times \cup \{0\}$.
- Some non-zero non-unit $a$ has the least size: $d(a) = \min\{d(r) : r \ne 0,\ r \notin R^\times\}$.
- For $a$ as in the previous option, every $r \in R$ satisfies $a \mid (r - u)$ for some $u \in R^\times \cup \{0\}$.
- For $a$ as in the second option, the ideal $(a)$ is maximal.

### Method 1: Shortcut, divide by $a$ and look at the remainder
1. **(A) false:** that equation says every non-zero element is a unit, i.e. $R$ is a field, which we are told it is not.
2. **(B) true:** since $R$ is not a field, non-zero non-units exist, and the sizes $d(r)$ are natural numbers. Every non-empty set of natural numbers has a least element, and some $a$ attains it.
3. **(C) true:** divide: $r = qa + s$ with $s = 0$ or $d(s) < d(a)$. If $s \ne 0$, then $s$ is non-zero with size below the minimum over non-units, so $s$ is a unit. Either way $s \in R^\times \cup \{0\}$ and $a \mid r - s$.
4. **(D) true:** $a$ is not a unit, so $(a) \ne R$. If $r \notin (a)$, (C) gives $r \equiv u \pmod a$ with $u$ a unit, so $r$ is invertible in $R/(a)$. Every non-zero class is invertible, so $R/(a)$ is a field and $(a)$ is maximal. **Answer: (B), (C), (D).**

### Method 2: The familiar examples
1. In $\mathbb{Z}$ with $d(n) = |n|$, the least non-unit is $a = \pm 2$; every integer is $0$ or $\pm 1$ more than an even number, and $(2)$ is maximal.
2. In $\mathbb{Q}[x]$ with $d = $ degree, $a$ is any linear polynomial; every polynomial equals a constant (a unit or 0) plus a multiple of $x - c$, and $(x - c)$ is maximal. This is how the idea is used to show rings like $\mathbb{Z}[(1 + \sqrt{-19})/2]$ are not Euclidean.

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Euclidean domain](https://en.wikipedia.org/wiki/Euclidean_domain)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf)

## Q3 | msq | Topology · compactness and upper level sets | d | m=4 part=A
Let $X$ be a compact topological space and $f: X \to \mathbb{R}$ a function (not assumed continuous) such that $f^{-1}([n, \infty))$ is closed for every $n \in \mathbb{N}$. Which statements are true?
- $f$ is continuous.
- $f(U)$ is open for every open $U \subseteq X$.
- $f(C)$ is closed for every closed $C \subseteq X$.
- $f$ is bounded above.

### Method 1: Shortcut, closed sets with the finite intersection property
1. **(D) true:** let $F_n = f^{-1}([n, \infty))$. These are closed and decreasing, and their intersection is empty, since no real number is $\ge n$ for every $n$.
2. In a compact space, a decreasing sequence of non-empty closed sets has non-empty intersection. So some $F_N$ is empty, which means $f < N$ everywhere.
3. **(A) false:** on $X = [0,1]$ take $f = 0$ on $[0, \tfrac12]$ and $f = \tfrac12$ on $(\tfrac12, 1]$. Each $F_n$ ($n \ge 1$) is empty, so closed, but $f$ jumps at $\tfrac12$. The condition only controls the integer levels, not the small values.
4. **(B) false:** a constant function on $[0,1]$ satisfies the hypothesis and sends the open set $[0,1]$ to a single point, not open. **(C) false:** $f(x) = x$ for $0 < x \le 1$ and $f(0) = 1$ satisfies the hypothesis (each $F_n$ is empty or the closed set $\{0, 1\}$), but sends the closed set $[0,1]$ to $(0, 1]$, which is not closed. **Answer: (D) only.**

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Compact space: finite intersection property](https://en.wikipedia.org/wiki/Compact_space)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf)

## Q4 | msq | Real analysis · images of closed, $F_\sigma$ and $G_\delta$ sets | a;c;d | m=4 part=A
Let $f: [0,1] \to \mathbb{R}$ be continuous and $E \subseteq [0,1]$. Which statements are true?
- If $E$ is closed, then $f(E)$ is closed.
- If $E$ is open (in $[0,1]$), then $f(E)$ is open.
- If $E$ is a countable union of closed sets, then so is $f(E)$.
- If $f$ is one-to-one and $E$ is a countable intersection of open sets, then $f(E)$ is a countable intersection of open sets.

### Method 1: Shortcut, closed subsets of $[0,1]$ are compact
1. **(A) true:** a closed subset of $[0,1]$ is compact, its continuous image is compact, and compact subsets of $\mathbb{R}$ are closed.
2. **(B) false:** a constant $f$ sends every non-empty open set to a single point.
3. **(C) true:** if $E = \bigcup_n F_n$ with $F_n$ closed, then $f(E) = \bigcup_n f(F_n)$, and each $f(F_n)$ is closed by (A).
4. **(D) true:** a one-to-one continuous map of the compact $[0,1]$ is a homeomorphism onto its image $J = f([0,1])$, a closed interval $[a, b]$. So $f(U_n)$ is open in $J$: $f(U_n) = V_n \cap J$ with $V_n$ open in $\mathbb{R}$. Then $f(E) = \bigcap_n f(U_n) = \bigcap_n V_n \cap J$ (injectivity lets the image pass through the intersection), and $J = \bigcap_k (a - \tfrac1k, b + \tfrac1k)$ is itself a countable intersection of open sets. **Answer: (A), (C), (D).**

### Method 2: Where the tempting mistake in (D) lies
1. Without injectivity, $f\big(\bigcap U_n\big)$ can be smaller than $\bigcap f(U_n)$, so the argument breaks; that is why the option adds "one-to-one".
2. Without compactness of the domain, a one-to-one continuous map need not be a homeomorphism onto its image; here $[0,1]$ is compact, so the inverse is continuous.

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [G-delta set](https://en.wikipedia.org/wiki/G%CE%B4_set)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf)

## Q5 | msq | Linear algebra · a $2\times 2$ matrix with eigenvalue $-1$ | b;d | m=4 part=A
Let $A = \begin{pmatrix} \lambda & 2 \\ 3 & 5 \end{pmatrix}$ be a real matrix that has $-1$ as an eigenvalue. Which statements are true?
- The other eigenvalue of $A$ is not real.
- $A + I_2$ is singular.
- $\lambda = 1$.
- The trace of $A$ is 5.

### Method 1: Shortcut, $\det(A + I) = 0$ fixes $\lambda$
1. **(B) true:** $-1$ is an eigenvalue exactly when $\det(A - (-1)I) = \det(A + I) = 0$.
2. $\det\begin{pmatrix} \lambda + 1 & 2 \\ 3 & 6 \end{pmatrix} = 6(\lambda + 1) - 6 = 6\lambda$, so $\lambda = 0$. **(C) false.**
3. **(D) true:** the trace is $0 + 5 = 5$.
4. **(A) false:** the eigenvalues add up to the trace, so the other one is $5 - (-1) = 6$, real. (A real $2\times 2$ matrix with one real eigenvalue always has the other real too.) **Answer: (B), (D).**

### Check it by computer
```python
import sympy as sp
l = sp.symbols('l')
print(sp.solve((sp.Matrix([[l, 2], [3, 5]]) + sp.eye(2)).det(), l), sp.Matrix([[0, 2], [3, 5]]).eigenvals())   # [0] and eigenvalues 6, -1
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Characteristic polynomial](https://en.wikipedia.org/wiki/Characteristic_polynomial)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf)

## Q6 | msq | Real analysis · series built from a sequence tending to infinity | b;d | m=4 part=A
Let $(a_n)_{n \ge 1}$ be positive reals with $a_n \to \infty$. Which statements are true for every such sequence?
- For some positive integer $M$, $\sum_{n \ge 1} 1/a_n^{\,M}$ converges.
- $\sum_{n \ge 1} \dfrac{1}{n^2 a_n}$ converges.
- $\sum_{n \ge 1} \dfrac{1}{n\, a_n}$ converges.
- For every real $R > 0$, $\sum_{n \ge 1} R^n / a_n^{\,n}$ converges.

### Method 1: Shortcut, compare with known series and try a slowly growing $a_n$
1. **(B) true:** $a_n \to \infty$, so $a_n \ge 1$ for large $n$, and then $\dfrac{1}{n^2 a_n} \le \dfrac{1}{n^2}$, a convergent series.
2. **(D) true:** root test: $\big(R^n/a_n^n\big)^{1/n} = R/a_n \to 0 < 1$.
3. **(C) false:** take $a_n = \log(n + 1)$. Then $\sum \dfrac{1}{n \log(n+1)}$ diverges (integral test: $\int \frac{dx}{x \log x} = \log\log x$).
4. **(A) false:** with the same $a_n = \log(n+1)$, for any fixed $M$ we have $(\log(n+1))^M \le n$ for large $n$, so $1/a_n^M \ge 1/n$ and the series diverges. **Answer: (B), (D).**

### Check it by computer
```python
import math
for N in (10**3, 10**5, 10**7):
    print(N, sum(1/(n*math.log(n + 1)) for n in range(1, N)), math.log(math.log(N)))   # partial sums keep growing like log log N
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Root test](https://en.wikipedia.org/wiki/Root_test)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf)

## Q7 | msq | Complex analysis · the ring of entire functions | a;c;d | m=4 part=A
Let $\mathcal{A}$ be the ring of entire functions $\mathbb{C} \to \mathbb{C}$ with pointwise addition and multiplication. Which statements are true?
- If $f \in \mathcal{A}$ and $f^n = 0$ for some $n \ge 1$, then $f = 0$.
- No unit $u \ne 1$ of $\mathcal{A}$ satisfies $u^m = 1$ for some $m \ge 1$.
- Every $f \in \mathcal{A}$ is the limit of a sequence of polynomials, uniformly on every compact subset of $\mathbb{C}$.
- There is $g \in \mathcal{A}$ with $z\mathcal{A} + (\sin z)\mathcal{A} = g\mathcal{A}$.

### Method 1: Shortcut, $\mathcal{A}$ is an integral domain and Taylor series converge everywhere
1. **(A) true:** if $f^n(z) = f(z)^n = 0$ for every $z$, then $f(z) = 0$ for every $z$. (In fact $\mathcal{A}$ has no zero divisors at all, by the identity theorem.)
2. **(B) false:** the constant function $u = -1$ is a unit, is not $1$, and $u^2 = 1$.
3. **(C) true:** the Taylor series of an entire function has infinite radius of convergence, and a power series converges uniformly on every compact subset of its disc of convergence. Its partial sums are the polynomials.
4. **(D) true:** $\sin z / z$ (with value 1 at 0) is entire, so $\sin z = z \cdot \dfrac{\sin z}{z} \in z\mathcal{A}$. Hence $z\mathcal{A} + (\sin z)\mathcal{A} = z\mathcal{A}$, and $g = z$ works. **Answer: (A), (C), (D).**

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Entire function](https://en.wikipedia.org/wiki/Entire_function)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf)

## Q8 | msq | Group theory · which groups are cyclic | a | m=4 part=A
Which statements are true?
- $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/9\mathbb{Z}$ is cyclic.
- $\mathbb{Z}/3\mathbb{Z} \oplus \mathbb{Z}/9\mathbb{Z}$ is cyclic.
- Every group of order 18 is cyclic.
- The multiplicative group $\mathbb{Q}^\times = \mathbb{Q} \setminus \{0\}$ is cyclic.

### Method 1: Shortcut, Chinese remainder theorem and counterexamples
1. **(A) true:** $\gcd(2, 9) = 1$, so $\mathbb{Z}/2 \oplus \mathbb{Z}/9 \cong \mathbb{Z}/18$; the element $(1, 1)$ has order $\operatorname{lcm}(2, 9) = 18$.
2. **(B) false:** every element has order dividing $\operatorname{lcm}(3, 9) = 9 < 27$.
3. **(C) false:** the dihedral group of order 18 (symmetries of a 9-gon) is not even abelian, and neither is $S_3 \times \mathbb{Z}/3$.
4. **(D) false:** $\mathbb{Q}^\times$ is infinite, so if it were cyclic it would be isomorphic to $(\mathbb{Z}, +)$, which has no element of order 2. But $-1$ has order 2 in $\mathbb{Q}^\times$. **Answer: (A) only.**

### Check it by computer
```python
from math import gcd
def order(x, m, n):
    a, b = x
    return (m // gcd(m, a)) * (n // gcd(n, b)) // gcd(m // gcd(m, a), n // gcd(n, b))
def orders(m, n): return max(order((a, b), m, n) for a in range(m) for b in range(n))
print(orders(2, 9), orders(3, 9))   # 18 (cyclic, order 18) and 9 (not cyclic, order 27)
```

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Cyclic group](https://en.wikipedia.org/wiki/Cyclic_group)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf)

## Q9 | msq | Field theory · roots of unity in cyclotomic fields | a;c;d | m=4 part=A
Let $p \ne q$ be primes and $\zeta_p$, $\zeta_q$ primitive $p$-th and $q$-th roots of unity. Which statements are true?
- $\zeta_{13} \notin \mathbb{Q}(\zeta_{31})$.
- If $p \mid q - 1$, then $\zeta_p \in \mathbb{Q}(\zeta_q)$.
- If $\zeta_p \in \mathbb{Q}(\zeta_q)$, then $p - 1 \mid q - 1$.
- If there is a field homomorphism $\mathbb{Q}(\zeta_p) \to \mathbb{Q}(\zeta_q)$, then $p - 1 \mid q - 1$.

### Method 1: Shortcut, degrees of subfields divide degrees
1. $[\mathbb{Q}(\zeta_q) : \mathbb{Q}] = q - 1$ and $[\mathbb{Q}(\zeta_p) : \mathbb{Q}] = p - 1$, since the cyclotomic polynomial $1 + t + \dots + t^{p-1}$ is irreducible.
2. **(C) true:** if $\zeta_p \in \mathbb{Q}(\zeta_q)$, then $\mathbb{Q}(\zeta_p)$ is a subfield, and by the tower law $p - 1$ divides $q - 1$.
3. **(D) true:** a field homomorphism is injective, so its image is a copy of $\mathbb{Q}(\zeta_p)$ inside $\mathbb{Q}(\zeta_q)$, of degree $p - 1$ over $\mathbb{Q}$ (every field homomorphism fixes $\mathbb{Q}$). The tower law again gives $p - 1 \mid q - 1$.
4. **(A) true:** $13 - 1 = 12$ does not divide $31 - 1 = 30$, so by (C) $\zeta_{13} \notin \mathbb{Q}(\zeta_{31})$.
5. **(B) false:** $p = 3$, $q = 7$: $3 \mid 6$, but $\mathbb{Q}(\zeta_7)$ contains $\zeta_3$ only if it contains $\zeta_{21}$ (product of $\zeta_3$ and $\zeta_7$), of degree $\varphi(21) = 12 > 6$. **Answer: (A), (C), (D).**

### Method 2: The roots of unity in $\mathbb{Q}(\zeta_q)$
1. For odd $q$, the only roots of unity in $\mathbb{Q}(\zeta_q)$ are $\pm\zeta_q^k$, of orders dividing $2q$. So $\zeta_p \in \mathbb{Q}(\zeta_q)$ happens only for $p = 2$, when $\zeta_2 = -1$, and then $p - 1 = 1$ divides everything. (C) and (D) hold, often with a false hypothesis, and (B) fails whenever $p$ is odd.

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Cyclotomic field](https://en.wikipedia.org/wiki/Cyclotomic_field)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf)

## Q10 | msq | Multivariable calculus · a smooth map whose components never have opposite signs | c;d | m=4 part=A
Let $F = (f, g): \mathbb{R}^2 \to \mathbb{R}^2$ be infinitely differentiable, with $F(0,0) = (0,0)$ and $f(x,y)\,g(x,y) \ge 0$ for all $(x,y)$. Let $J$ be the Jacobian matrix of $F$. Which statements are true?
- $\partial f/\partial x$ and $\partial f/\partial y$ both vanish at $(0,0)$.
- $\partial g/\partial x$ and $\partial g/\partial y$ both vanish at $(0,0)$.
- $F(\mathbb{R}^2)$ is not dense in $\mathbb{R}^2$.
- $\det J(0,0) = 0$.

### Method 1: Shortcut, the image lies in two closed quadrants
1. **(C) true:** $fg \ge 0$ means $F(x,y)$ always lies in $Q = \{(u, v) : uv \ge 0\}$, the closed first and third quadrants. $Q$ is closed and misses the open second quadrant, so $F(\mathbb{R}^2)$ is not dense.
2. **(D) true:** if $\det J(0,0) \ne 0$, the inverse function theorem says $F$ maps a neighbourhood of $(0,0)$ onto a neighbourhood of $F(0,0) = (0,0)$. Every neighbourhood of the origin contains points with $uv < 0$, which $F$ never reaches. Contradiction.
3. **(A), (B) false:** $f = g = x$ gives $fg = x^2 \ge 0$ and $F(0,0) = (0,0)$, yet $\partial f/\partial x = \partial g/\partial x = 1$. **Answer: (C), (D).**

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Inverse function theorem](https://en.wikipedia.org/wiki/Inverse_function_theorem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf)

## Q11 | long | Real analysis · the integral of $x^{-x}$ as a series | - | m=10 part=B note="The statement is true: both sides equal 1.29128599706266…. The paper prints the sum's index as starting at 0, but the terms n^(−n) only make sense from n = 1, which is how CMI's solution reads it."
Let $f: [0, \infty) \to \mathbb{R}$ be $f(0) = 1$ and $f(x) = x^{-x}$ for $x > 0$. Decide whether $\displaystyle\int_0^1 f(x)\,dx = \sum_{n=1}^{\infty} n^{-n}$.

### Method 1: Shortcut, expand the exponential and integrate term by term
1. Write $x^{-x} = e^{-x\log x} = \displaystyle\sum_{k=0}^{\infty} \frac{(-x\log x)^k}{k!}$ for $0 < x \le 1$.
2. On $(0, 1]$, $0 \le -x\log x \le 1/e$ (its maximum is at $x = 1/e$). So the $k$-th term is at most $e^{-k}/k!$, and the series converges uniformly by the Weierstrass M-test. Each term extends continuously to $x = 0$ (with value 1 for $k = 0$ and 0 for $k \ge 1$), matching $f(0) = 1$, so the convergence is uniform on $[0,1]$ and we may integrate term by term.
3. Substitute $x = e^{-t}$: $\displaystyle\int_0^1 (-x\log x)^k\,dx = \int_0^\infty t^k e^{-kt} e^{-t}\,dt = \int_0^\infty t^k e^{-(k+1)t}\,dt = \frac{k!}{(k+1)^{k+1}}$.
4. So $\displaystyle\int_0^1 f = \sum_{k \ge 0} \frac{1}{k!}\cdot\frac{k!}{(k+1)^{k+1}} = \sum_{k \ge 0} \frac{1}{(k+1)^{k+1}} = \sum_{n \ge 1} n^{-n}$. **The statement is true** (this is Johann Bernoulli's "sophomore's dream").

### Method 2: Justify the swap by positivity instead
1. Every term $(-x\log x)^k/k!$ is non-negative on $(0,1]$.
2. For series of non-negative continuous functions, the integral of the sum equals the sum of the integrals (monotone convergence theorem). This gives step 4 again without any uniform estimate.
3. Step 3's integral is the Gamma integral $\int_0^\infty t^k e^{-st}\,dt = k!/s^{k+1}$ with $s = k + 1$.

### Check it by computer
```python
from scipy.integrate import quad
print(quad(lambda x: x**(-x), 0, 1)[0], sum(n**-n for n in range(1, 30)))   # both 1.2912859970626...
```

### Sources
- [Lesson: Uniform convergence](/lessons/uniform-convergence)
- [Sophomore's dream](https://en.wikipedia.org/wiki/Sophomore%27s_dream)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf)

## Q12 | long | Group theory · Sylow subgroups and products | - | m=10 part=B
(A) [3 marks] Let $G$ be a finite group of order $p^a d$ with $p$ prime, $a \ge 1$ and $p \nmid d$. Let $P$ be a Sylow $p$-subgroup of $G$ and $Q$ a $p$-subgroup of $G$ that is not contained in $P$. Show that the set $PQ$ is not a subgroup of $G$.
(B) [7 marks] Let $\Gamma$ be a finite group that is the direct product of its Sylow subgroups. Show that every subgroup of $\Gamma$ is also the direct product of its Sylow subgroups.

### Method 1: Shortcut, count $|PQ|$, and split elements into prime-power parts
1. **(A)** For any two subgroups, $|PQ| = \dfrac{|P|\,|Q|}{|P \cap Q|}$. Here every factor is a power of $p$, so $|PQ|$ is a power of $p$.
2. $Q \not\subseteq P$, so $P \cap Q$ is a proper subgroup of $Q$ and $|Q|/|P \cap Q| \ge p$. Hence $|PQ| \ge p \cdot p^a = p^{a+1}$.
3. If $PQ$ were a subgroup, it would be a $p$-subgroup of order at least $p^{a+1}$, but by Lagrange its order divides $p^a d$, whose largest $p$-power is $p^a$. Contradiction. **Done.**
4. **(B), set-up.** Let $|\Gamma| = p_1^{e_1}\cdots p_r^{e_r}$ and $\Gamma = P_1 \times \dots \times P_r$ with $P_i$ the Sylow $p_i$-subgroup. Elements of different $P_i$ commute. Let $H \le \Gamma$ and $H_i = H \cap P_i$, a $p_i$-group.
5. **(B), each part of $h$ is a power of $h$.** Write $h \in H$ as $h = g_1 g_2 \cdots g_r$ with $g_i \in P_i$. The $g_i$ commute and have orders $p_i^{k_i}$, pairwise coprime. By the Chinese remainder theorem choose $m_i$ with $m_i \equiv 1 \pmod{p_i^{k_i}}$ and $m_i \equiv 0 \pmod{p_j^{k_j}}$ for $j \ne i$. Then $h^{m_i} = g_1^{m_i}\cdots g_r^{m_i} = g_i$. So $g_i \in H \cap P_i = H_i$.
6. **(B), conclude.** So $H = H_1 H_2 \cdots H_r$. The $H_i$ commute with each other, and the map $H_1 \times \dots \times H_r \to H$, $(g_i) \mapsto g_1\cdots g_r$, is a homomorphism that is onto (step 5) and one-to-one (the decomposition in $\Gamma$ is unique). So $H \cong H_1 \times \dots \times H_r$ and $|H| = \prod |H_i|$, which makes each $H_i$ a Sylow $p_i$-subgroup of $H$. **Done.**

### Method 2: (B) through normal Sylow subgroups
1. $H_i = H \cap P_i$ is normal in $H$, because $P_i$ is normal in $\Gamma$. A Sylow $p_i$-subgroup $S$ of $H$ is a $p_i$-subgroup of $\Gamma$, so it lies in the unique (normal) Sylow subgroup $P_i$; hence $S \subseteq H_i$, and $S = H_i$ by maximality. So $H$ has exactly one Sylow subgroup for each prime, all normal.
2. Normal subgroups of coprime orders intersect trivially and commute elementwise, so their product is direct and has order $\prod |H_i| = |H|$. This is CMI's route.

### Check it by computer
```python
from sympy.combinatorics.named_groups import DihedralGroup, CyclicGroup
from sympy.combinatorics.group_constructs import DirectProduct
G = DirectProduct(DihedralGroup(4), CyclicGroup(3))   # order 24 = 8 * 3, a product of its Sylow subgroups
S2, S3 = G.sylow_subgroup(2), G.sylow_subgroup(3)
print(G.order(), S2.is_normal(G), S3.is_normal(G), G.is_nilpotent)   # 24 True True True
```

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Sylow theorems](https://en.wikipedia.org/wiki/Sylow_theorems)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf)

## Q13 | long | Linear algebra · a quotient of polynomials and a nullity | - | m=10 part=B note="dim(V/W) = 1 and the nullity of T is 1, as in CMI's solutions."
(A) [5 marks] Let $n \ge 2$ and let $V$ be the real vector space of homogeneous polynomials of degree $n$ in $X, Y, Z$. With $p = (1, 0, 0)$, let $W = \{f \in V : f(p) = \frac{\partial f}{\partial X}(p)\}$. Find $\dim_{\mathbb{R}} V/W$.
(B) [5 marks] Let $T: \mathbb{R}^9 \to \mathbb{R}^9$ be linear with $Te_1 = e_1 + e_3 + e_8$, $Te_2 = e_3$, and $Te_i = e_{i-1}$ for $i = 3, \dots, 9$, where $e_1, \dots, e_9$ is the standard basis. Find the nullity of $T$.

### Method 1: Shortcut, $W$ is the kernel of one non-zero functional; list the image vectors
1. **(A)** Write $f = aX^n + (\text{terms with } Y \text{ or } Z)$. At $p = (1,0,0)$ every term with a $Y$ or $Z$ vanishes, and so does its $X$-derivative (it still contains $Y$ or $Z$). So $f(p) = a$ and $\frac{\partial f}{\partial X}(p) = na$.
2. So $W = \ker \ell$ for the linear map $\ell(f) = f(p) - \frac{\partial f}{\partial X}(p) = (1 - n)a$. Since $n \ge 2$, $\ell(X^n) = 1 - n \ne 0$, so $\ell$ is onto $\mathbb{R}$, and $V/W \cong \mathbb{R}$. **$\dim V/W = 1$.**
3. **(B)** The images are $Te_3, \dots, Te_9 = e_2, \dots, e_8$, which span a 7-dimensional space $U$; $Te_2 = e_3 \in U$; and $Te_1 = e_1 + e_3 + e_8 \notin U$ because of its $e_1$ term.
4. So the rank is $7 + 1 = 8$, and by rank–nullity the **nullity is $9 - 8 = 1$**. A kernel vector: $T(e_2 - e_4) = e_3 - e_3 = 0$.

### Method 2: Check (A) by counting dimensions
1. $\dim V = \binom{n+2}{2}$, and $W$ is exactly the span of the monomials other than $X^n$, so $\dim W = \binom{n+2}{2} - 1$ and the quotient has dimension 1. The hypothesis $n \ge 2$ matters: for $n = 1$ the condition holds for every $f$ and the quotient would be 0.

### Check it by computer
```python
import numpy as np
T = np.zeros((9, 9))
for i in range(3, 10): T[i - 2, i - 1] = 1          # T e_i = e_(i-1)
T[2, 1] = 1                                         # T e_2 = e_3
T[[0, 2, 7], 0] = 1                                 # T e_1 = e_1 + e_3 + e_8
print(9 - np.linalg.matrix_rank(T), T @ np.eye(9)[1] - T @ np.eye(9)[3])   # nullity 1; e_2 - e_4 is in the kernel
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Rank–nullity theorem](https://en.wikipedia.org/wiki/Rank%E2%80%93nullity_theorem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf)

## Q14 | long | Ring theory · polynomials with constant term in a subring | - | m=10 part=B note="I is prime and S is not a PID, as in CMI's solutions."
Let $F$ be a field and $R \subseteq F$ a subring that is not a field. Let $S = \{a_0 + a_1 x + \dots + a_n x^n : n \ge 0,\ a_0 \in R,\ a_1, \dots, a_n \in F\}$, the polynomials over $F$ whose constant term lies in $R$.
(A) [2 marks] Show that $S$, with the usual polynomial operations, is an integral domain.
(B) [4 marks] Let $I = \{f \in S : f(0) = 0\}$. Is $I$ a prime ideal of $S$?
(C) [4 marks] Is $S$ a principal ideal domain?

### Method 1: Shortcut, the constant-term map $S \to R$
1. **(A)** $S$ contains $1$, and it is closed under subtraction and multiplication because the constant term of $f - g$ is $f(0) - g(0)$ and that of $fg$ is $f(0)g(0)$, both in $R$. So $S$ is a subring of $F[x]$, which is an integral domain; a subring of an integral domain has no zero divisors either.
2. **(B)** The map $\phi: S \to R$, $f \mapsto f(0)$, is a ring homomorphism, onto (constants), with kernel $I$. So $S/I \cong R$.
3. $R$ is a subring of a field, hence an integral domain. A quotient that is an integral domain means the ideal is prime. **$I$ is a prime ideal.**
4. **(C)** $R$ is not a field, so $S/I \cong R$ is not a field and $I$ is not maximal. Also $I \ne 0$ since $x \in I$.
5. In a PID every non-zero prime ideal is maximal. $I$ is a non-zero prime that is not maximal, so **$S$ is not a PID.**

### Method 2: See it in the example $R = \mathbb{Z}$, $F = \mathbb{Q}$
1. $S = \mathbb{Z} + x\mathbb{Q}[x]$. The chain $I \subsetneq I + 2S \subsetneq S$ shows directly that $I = x\mathbb{Q}[x]$ is not maximal: $I + 2S$ is the set of $f$ with even constant term.
2. In this example $I$ is not even finitely generated. If $f_1, \dots, f_k$ generated it, any $\sum s_j f_j$ ($s_j \in S$) has linear coefficient $\sum s_j(0) f_j'(0)$ with $s_j(0) \in \mathbb{Z}$, so all linear coefficients of elements of $I$ would lie in the subgroup of $\mathbb{Q}$ generated by $f_1'(0), \dots, f_k'(0)$, which is cyclic, say $c\mathbb{Z}$ with $c \ne 0$ (as $x \in I$). But $\tfrac{c}{2}x \in I$. So $S$ is not Noetherian, let alone a PID.

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Prime ideal](https://en.wikipedia.org/wiki/Prime_ideal)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf)

## Q15 | long | Real analysis · Chebyshev's integral inequality and repeated Rolle | - | m=10 part=B
(A) [6 marks] Let $f, g: [0,1] \to \mathbb{R}$ be continuous and increasing. Show that $\displaystyle\Big(\int_0^1 f\Big)\Big(\int_0^1 g\Big) \le \int_0^1 fg$. (Hint printed: use a double integral.)
(B) [4 marks] Let $f: \mathbb{R} \to \mathbb{R}$ be infinitely differentiable with $f(0) = f(1) = 0$ and $f^{(k)}(0) = 0$ for $k = 1, \dots, n$, where $n \ge 1$. Show that $f^{(n+1)}(x) = 0$ for some $x \in (0, 1)$.

### Method 1: Shortcut, a square of two copies is non-negative; Rolle again and again
1. **(A)** Since $f$ and $g$ are both increasing, $f(x) - f(y)$ and $g(x) - g(y)$ have the same sign, so $(f(x) - f(y))(g(x) - g(y)) \ge 0$ for all $x, y \in [0,1]$.
2. Integrate over the square $[0,1]^2$: $\displaystyle\iint \big(f(x)g(x) - f(x)g(y) - f(y)g(x) + f(y)g(y)\big)\,dx\,dy \ge 0$.
3. The first and last terms each give $\int_0^1 fg$; the middle two each give $\int_0^1 f \cdot \int_0^1 g$. So $2\int fg - 2\int f \int g \ge 0$. **Done.**
4. **(B)** Rolle on $[0,1]$: $f(0) = f(1) = 0$ gives $y_1 \in (0,1)$ with $f'(y_1) = 0$.
5. Now $f'(0) = 0 = f'(y_1)$, so Rolle on $[0, y_1]$ gives $y_2 \in (0, y_1)$ with $f''(y_2) = 0$. Continue: if $f^{(k)}(y_k) = 0$ with $k \le n$, then $f^{(k)}(0) = 0$ too, and Rolle gives $y_{k+1} \in (0, y_k)$ with $f^{(k+1)}(y_{k+1}) = 0$.
6. After $n + 1$ steps, $x = y_{n+1} \in (0, 1)$ has $f^{(n+1)}(x) = 0$. **Done.**

### Method 2: A probability view of (A)
1. Let $U$ be uniform on $[0,1]$. The inequality says $\operatorname{Cov}(f(U), g(U)) \ge 0$: two increasing functions of the same random variable are positively correlated.
2. Step 2 of Method 1 is the identity $\operatorname{Cov}(X, Y) = \tfrac12 E[(X - X')(Y - Y')]$ for an independent copy $(X', Y')$.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
f, g = x**2, sp.exp(x)
print(float(sp.integrate(f, (x, 0, 1))*sp.integrate(g, (x, 0, 1))), float(sp.integrate(f*g, (x, 0, 1))))   # 0.573 <= 0.718
for n in range(1, 5):
    h = x**(n + 1)*(x - 1)                               # vanishes at 0 and 1, first n derivatives vanish at 0
    print(n, sp.solve(sp.diff(h, x, n + 1), x))          # root 1/(n+2), inside (0, 1)
```

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Chebyshev's sum inequality](https://en.wikipedia.org/wiki/Chebyshev%27s_sum_inequality)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf)

## Q16 | long | Vector calculus · a minimum-norm condition and a circulation | - | m=10 part=B note="The circulation is 2π, so v is not a gradient, as in CMI's solutions."
(A) [5 marks] In $\mathbb{R}^n$ with the usual norm and dot product, suppose $\|\mathbf{x} + t\mathbf{y}\| \ge \|\mathbf{x}\|$ for every real $t$. Show that $\mathbf{x}\cdot\mathbf{y} = 0$.
(B) [5 marks] Let $\vec v = (x - y,\ x + y)$ on $\mathbb{R}^2$. Compute the line integral of $\vec v$ once round the unit circle, anticlockwise. Is $\vec v = \operatorname{grad} f$ for some function $f$?

### Method 1: Shortcut, a quadratic in $t$ with minimum at $t = 0$; parametrise the circle
1. **(A)** Square both sides (both are non-negative): $\|\mathbf{x}\|^2 + 2t\,\mathbf{x}\cdot\mathbf{y} + t^2\|\mathbf{y}\|^2 \ge \|\mathbf{x}\|^2$, that is $q(t) = 2t\,\mathbf{x}\cdot\mathbf{y} + t^2\|\mathbf{y}\|^2 \ge 0$ for all $t$.
2. $q(0) = 0$, so $t = 0$ is a minimum of the differentiable function $q$, hence $q'(0) = 2\,\mathbf{x}\cdot\mathbf{y} = 0$. (Equivalently: divide by $t > 0$ and let $t \to 0^+$ to get $\mathbf{x}\cdot\mathbf{y} \ge 0$; divide by $t < 0$ and let $t \to 0^-$ to get $\le 0$.) **Done.**
3. **(B)** On $x = \cos\theta$, $y = \sin\theta$: $dx = -\sin\theta\,d\theta$, $dy = \cos\theta\,d\theta$, and $(x - y)\,dx + (x + y)\,dy = (-\cos\theta\sin\theta + \sin^2\theta + \cos^2\theta + \sin\theta\cos\theta)\,d\theta = d\theta$.
4. So the integral is $\int_0^{2\pi} d\theta = 2\pi$.
5. The line integral of a gradient round a closed curve is $f(\text{end}) - f(\text{start}) = 0$. Since $2\pi \ne 0$, **$\vec v$ is not a gradient.**

### Method 2: Green's theorem and the curl test
1. With $P = x - y$, $Q = x + y$: $\partial Q/\partial x - \partial P/\partial y = 1 - (-1) = 2$. Green's theorem gives $\iint_{\text{disc}} 2\,dA = 2\pi$, the same answer.
2. A $C^1$ gradient has $\partial Q/\partial x = \partial P/\partial y$ (equal mixed partials). Here they are $1$ and $-1$, so again no $f$ exists. Geometrically, $\vec v$ is the radial field $(x, y)$ (a gradient) plus the rotation $(-y, x)$ (which is not).

### Check it by computer
```python
import sympy as sp
t = sp.symbols('t')
x, y = sp.cos(t), sp.sin(t)
print(sp.simplify(sp.integrate((x - y)*sp.diff(x, t) + (x + y)*sp.diff(y, t), (t, 0, 2*sp.pi))))   # 2*pi
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Conservative vector field](https://en.wikipedia.org/wiki/Conservative_vector_field)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf)

## Q17 | long | Linear algebra · the dual of a space of countable dimension | - | m=10 part=B
Let $V = \mathbb{Q}[X]$ as a vector space over $\mathbb{Q}$, and let $V^*$ be its dual space (all $\mathbb{Q}$-linear maps $V \to \mathbb{Q}$). Show that $V^*$ is not isomorphic to $V$. (Starred: used for Ph.D. selection.)

### Method 1: Shortcut, compare cardinalities
1. $V$ has the basis $1, X, X^2, \dots$. As a set, $V = \bigcup_{d \ge 0} \{\text{polynomials of degree} \le d\}$, and each piece is in bijection with $\mathbb{Q}^{d+1}$, a countable set. A countable union of countable sets is countable, so $V$ is countable.
2. A linear map $\lambda: V \to \mathbb{Q}$ is fixed by its values on the basis, and any values are allowed. So $\lambda \mapsto (\lambda(1), \lambda(X), \lambda(X^2), \dots)$ is a bijection $V^* \to \mathbb{Q}^{\mathbb{N}}$, the set of all rational sequences.
3. $\mathbb{Q}^{\mathbb{N}}$ is uncountable: it already contains all 0-1 sequences, which are in bijection with subsets of $\mathbb{N}$, uncountable by Cantor's diagonal argument.
4. An isomorphism of vector spaces is in particular a bijection of sets, and there is no bijection between a countable and an uncountable set. So **$V^* \not\cong V$.**

### Method 2: The same fact in terms of bases
1. If $V^* \cong V$, then $V^*$ would have a countable basis $b_1, b_2, \dots$, and every element would be a finite combination of them with rational coefficients, so $V^*$ would be countable, contradicting step 3.
2. Note the contrast with finite dimension, where $V^* \cong V$ always: the dual of a space with a countably infinite basis has strictly larger dimension.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Dual space: infinite-dimensional case](https://en.wikipedia.org/wiki/Dual_space)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf)

## Q18 | long | Complex analysis · the Borel–Carathéodory bound | - | m=10 part=B
Let $f$ be a non-constant entire function with $f(0) = 0$, $u = \operatorname{Re} f$, $v = \operatorname{Im} f$. Fix $R > 0$ and let $B = \sup\{u(z) : |z| = R\}$. (Starred.)
(A) [2 marks] Show that $B > 0$.
(B) [2 marks] Let $F(z) = \dfrac{f(z)}{z\,(2B - f(z))}$. Show that $F$ is analytic on $|z| < R$ and continuous up to $|z| = R$.
(C) [3 marks] Show that $|F(z)| \le 1/R$ on $|z| = R$.
(D) [3 marks] Show that $|f(z)| \le 2B$ on $|z| = R/2$.

### Method 1: Shortcut, the mean value property, then compare $|f|$ with $|2B - f|$
1. **(A)** $u$ is harmonic, so its average over the circle $|z| = R$ equals $u(0) = 0$. If $B \le 0$, then $u \le 0$ on the circle with average $0$, so $u = 0$ on the whole circle (it is continuous). By the maximum and minimum principles for harmonic functions, $u = 0$ on the disc $|z| \le R$. Then $f$ maps the open disc into the imaginary axis, which contains no open set; but a non-constant analytic function is an open map. So $B > 0$.
2. **(B)** By the maximum principle, $u \le B$ on all of $|z| \le R$. So $\operatorname{Re}(2B - f) = 2B - u \ge B > 0$ there, and $2B - f$ has no zero on the closed disc. Since $f(0) = 0$, $f(z)/z$ has a removable singularity at 0. So $F$ is analytic on a neighbourhood of the closed disc (a slightly larger disc, by continuity), in particular analytic inside and continuous up to the boundary.
3. **(C)** On $|z| = R$: $|2B - f|^2 - |f|^2 = (2B - u)^2 + v^2 - u^2 - v^2 = 4B(B - u) \ge 0$, because $u \le B$ there. So $|f| \le |2B - f|$ and $|F(z)| = \dfrac{|f|}{R\,|2B - f|} \le \dfrac1R$.
4. **(D)** By the maximum modulus principle, $|F| \le 1/R$ on the whole disc $|z| \le R$. So for $|w| \le R$: $|f(w)| \le \dfrac{|w|}{R}\,|2B - f(w)| \le \dfrac{|w|}{R}\,(2B + |f(w)|)$.
5. At $|w| = R/2$ this reads $|f(w)| \le \tfrac12(2B + |f(w)|)$, so $\tfrac12|f(w)| \le B$, that is **$|f(w)| \le 2B$.** **Done.**

### Method 2: The general inequality and a test case
1. Step 4 rearranges to $|f(w)| \le \dfrac{2B|w|}{R - |w|}$ for $|w| < R$, the Borel–Carathéodory inequality (for $f(0) = 0$). It bounds the size of $f$ using only an upper bound on its real part.
2. Test: $f(z) = z$ and $R = 1$ give $B = 1$, and on $|z| = \tfrac12$, $|f| = \tfrac12 \le 2$. The bound is far from tight here but holds for every entire $f$.

### Check it by computer
```python
import numpy as np
th = np.linspace(0, 2*np.pi, 20001)
for f in (lambda z: z*np.exp(z), lambda z: np.sin(3*z) + z**2, lambda z: np.exp(z) - 1):
    for R in (0.5, 1, 2):
        B = np.max(f(R*np.exp(1j*th)).real)
        M = np.max(np.abs(f(R/2*np.exp(1j*th))))
        print(round(B, 3), round(M, 3), B > 0 and M <= 2*B)   # always True
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Borel–Carathéodory theorem](https://en.wikipedia.org/wiki/Borel%E2%80%93Carath%C3%A9odory_theorem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf)

## Q19 | long | Topology · finite-order elements are dense in $U(n)$ | - | m=10 part=B
Let $U(n)$ be the group of $n \times n$ unitary matrices, and $P = \{X \in U(n) : X^m = I \text{ for some } m \ge 1\}$. Show that $P$ is dense in $U(n)$. (Starred.)

### Method 1: Shortcut, diagonalise and round each angle to a rational multiple of $2\pi$
1. By the spectral theorem, any $X \in U(n)$ is $X = A D A^{*}$ with $A$ unitary and $D = \operatorname{diag}(e^{i\theta_1}, \dots, e^{i\theta_n})$, $\theta_j \in \mathbb{R}$.
2. Rationals are dense in $\mathbb{R}$, so pick rationals $r_j^{(k)} \to \theta_j/(2\pi)$ as $k \to \infty$, and let $D_k = \operatorname{diag}(e^{2\pi i r_1^{(k)}}, \dots, e^{2\pi i r_n^{(k)}})$.
3. If $q$ is a common denominator of $r_1^{(k)}, \dots, r_n^{(k)}$, then $D_k^q = I$. So $X_k = A D_k A^*$ is unitary with $X_k^q = A D_k^q A^* = I$: $X_k \in P$.
4. $D_k \to D$ entry by entry (the exponential is continuous), and $M \mapsto AMA^*$ is continuous, so $X_k \to X$. Every element of $U(n)$ is a limit of elements of $P$. **Done.**

### Method 2: The same idea in the language of tori
1. The diagonal unitary matrices form a torus $T \cong (S^1)^n$, and its finite-order elements $\mu_\infty^n$ (tuples of roots of unity) are dense in it, since roots of unity are dense in $S^1$.
2. Every element of $U(n)$ is conjugate into $T$, and conjugation by a fixed unitary is a homeomorphism that preserves orders. So the dense set of finite-order elements of $T$ spreads, by conjugation, to a dense subset of $U(n)$. This is CMI's route.

### Check it by computer
```python
import numpy as np
from fractions import Fraction
from math import lcm
rng = np.random.default_rng(0)
Q, _ = np.linalg.qr(rng.normal(size=(3, 3)) + 1j*rng.normal(size=(3, 3)))   # a random unitary
w, A = np.linalg.eig(Q)
A, _ = np.linalg.qr(A)                                  # orthonormal eigenvectors (eigenvalues are distinct)
for den in (10, 100, 1000):
    r = [Fraction(round(np.angle(z)/(2*np.pi)*den), den) for z in w]
    Xk = A @ np.diag([np.exp(2j*np.pi*float(x)) for x in r]) @ A.conj().T
    q = lcm(*[x.denominator for x in r])
    print(den, round(float(np.abs(Xk - Q).max()), 5), np.allclose(np.linalg.matrix_power(Xk, q), np.eye(3)))   # error shrinks, Xk^q = I
```

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Unitary group](https://en.wikipedia.org/wiki/Unitary_group)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf)

## Q20 | long | Ring theory · units from automorphisms of a lattice in $\mathbb{R}$ | - | m=10 part=B
Let $A \subseteq \mathbb{R}$ be a non-zero, finitely generated subgroup under addition, and let $r \in \mathbb{R}$ be such that $\varphi(x) = rx$ is an automorphism of $A$. Show that $r$ and $r^{-1}$ are both roots of monic polynomials with integer coefficients. (Starred.)

### Method 1: Shortcut, Cayley–Hamilton for an integer matrix
1. $A$ is a finitely generated abelian group with no elements of finite order (a non-zero real number has infinite additive order), so $A \cong \mathbb{Z}^n$ for some $n \ge 1$. Fix a basis $a_1, \dots, a_n$.
2. $\varphi$ maps $A$ to $A$, so $r a_i = \sum_j m_{ji} a_j$ with $m_{ji} \in \mathbb{Z}$: $\varphi$ has an integer matrix $M$.
3. Let $p(t) = \det(tI - M)$, a monic polynomial with integer coefficients. By Cayley–Hamilton, $p(M) = 0$, so $p(\varphi) = 0$ as a map on $A$.
4. But $p(\varphi)$ is multiplication by the real number $p(r)$. Taking any $a \ne 0$ in $A$: $p(r)\,a = 0$ forces $p(r) = 0$. So $r$ is a root of a monic integer polynomial.
5. $r \ne 0$ (as $\varphi$ is one-to-one and $A \ne 0$), and $\varphi^{-1}$ is multiplication by $r^{-1}$, also an automorphism of $A$. The same argument applied to $\varphi^{-1}$ shows that $r^{-1}$ is a root of a monic integer polynomial too. **Done.**

### Method 2: Get $r^{-1}$ from the same polynomial
1. $M$ is invertible over $\mathbb{Z}$ (its inverse is the matrix of $\varphi^{-1}$), so $\det M = \pm 1$ and the constant term of $p$ is $c_n = (-1)^n \det M = \pm 1$.
2. Divide $p(r) = r^n + c_1 r^{n-1} + \dots + c_n = 0$ by $c_n r^n$: $r^{-1}$ is a root of $t^n + \tfrac{c_{n-1}}{c_n} t^{n-1} + \dots + \tfrac{1}{c_n}$, the reversed polynomial, which is monic with integer coefficients because $c_n = \pm 1$.
3. Example: $A = \mathbb{Z} + \mathbb{Z}\sqrt2$ and $r = 1 + \sqrt2$. The matrix is $\begin{pmatrix} 1 & 2 \\ 1 & 1 \end{pmatrix}$, $p(t) = t^2 - 2t - 1$, and $r^{-1} = \sqrt2 - 1$ is a root of $t^2 + 2t - 1$.

### Check it by computer
```python
import sympy as sp
t = sp.symbols('t')
M = sp.Matrix([[1, 2], [1, 1]])            # multiplication by 1 + sqrt(2) on the basis 1, sqrt(2)
p = M.charpoly(t).as_expr()
r = 1 + sp.sqrt(2)
print(p, M.det(), sp.simplify(p.subs(t, r)), sp.simplify((t**2 + 2*t - 1).subs(t, 1/r)))   # t**2 - 2*t - 1, -1, 0, 0
```

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Algebraic integer](https://en.wikipedia.org/wiki/Algebraic_integer)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2023-solutions.pdf)
