---
id: cmi-2022-msc-maths
exam: cmi
year: 2022
subject: Mathematics (M.Sc./Ph.D.)
title: CMI 2022, M.Sc./Ph.D. Mathematics entrance
paper: https://www.cmi.ac.in/admissions/sample-qp/pgmath2022.pdf
source: official
status: verified
key: Checked against CMI's own solutions (https://www.cmi.ac.in/admissions/sample-qp/pgmath2022-solutions.pdf). The eight Part A answers shown agree with CMI's sheet. Questions 4 and 7 are left out until their wording is checked against the printed paper. For two Part B results (Q12 and Q17) our working adds to CMI's sheet, and each difference is explained in that question's solution.
marking: 3 hours. Part A has 10 questions at 4 marks each; each has one or more right options, and a question scores only if you mark all the right ones and no wrong one (no negative marks are mentioned). Part A is a screening test with a cut-off of at most 20 out of 40. Part B has 10 long questions at 10 marks each, of which you answer any 6; to be called for the Ph.D. interview you need at least 15 marks from the starred questions 17 to 20.
notes: Exam held on 22 May 2022. Questions are restated in our own words; open the official paper for the exact wording. CMI advises spending about 90 minutes on Part B, and the paper prints no marks for the sub-parts of Part B questions. The long answers here are model solutions written by us; CMI's own solutions are linked above. Part A questions 4 and 7 are left out for now: the text we could read of them does not fit the answers on CMI's sheet, so they will be added once checked against the printed paper.
---

## Q1 | msq | Group theory · simple groups and Sylow counts | a;c | m=4 part=A
A group is simple if its only normal subgroups are the trivial subgroup and the whole group. Which statements are true?
- No group of order $625$ is simple.
- $GL(2,\mathbb{R})$ is simple.
- A simple group of order $60$ has exactly six subgroups of order $5$.
- Every group of order $60$ has exactly seven subgroups of order $3$.

### Method 1: Shortcut, centres of $p$-groups and Sylow's counting rule
1. **(A) true:** $625 = 5^4$, and a non-trivial $p$-group has a non-trivial centre $Z$. The centre is always normal, so either $Z$ is a proper normal subgroup, or $Z = G$ and $G$ is abelian, in which case any subgroup of order $5$ is normal and proper. Either way $G$ is not simple.
2. **(B) false:** the scalar matrices $\{cI : c \ne 0\}$ commute with everything, so they form a normal subgroup, neither trivial nor all of $GL(2,\mathbb{R})$. (So does $SL(2,\mathbb{R})$, the kernel of the determinant.)
3. **(C) true:** $60 = 2^2 \cdot 3 \cdot 5$. The number $n_5$ of Sylow 5-subgroups divides $12$ and is $1 \bmod 5$, so $n_5 \in \{1, 6\}$. If $n_5 = 1$ that subgroup would be normal, impossible in a simple group. So $n_5 = 6$.
4. **(D) false:** the cyclic group $\mathbb{Z}/60$ has exactly one subgroup of order $3$. (And $A_5$ has ten.) **Answer: (A), (C).**

### Check it by computer
```python
from sympy.combinatorics.named_groups import AlternatingGroup
G = AlternatingGroup(5)
print(sum(1 for g in G.elements if g.order() == 5)//4, sum(1 for g in G.elements if g.order() == 3)//2)   # 6 and 10
```

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Sylow theorems](https://en.wikipedia.org/wiki/Sylow_theorems)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2022-solutions.pdf)

## Q2 | msq | Real analysis · a positive smooth density on the line | d | m=4 part=A
Let $f: \mathbb{R} \to (0, \infty)$ be infinitely differentiable with $\displaystyle\int_{-\infty}^{\infty} f(t)\,dt = 1$. Which statements are true?
- $f$ is bounded.
- $f'(t) \to 0$ as $|t| \to \infty$.
- $f$ attains a maximum: some $t_0$ has $f(t_0) \ge f(t)$ for all $t$.
- $f''(a) = 0$ for some $a \in \mathbb{R}$.

### Method 1: Shortcut, tall thin spikes break (A) to (C); convexity forces (D)
1. **One example for (A), (B), (C).** Take $g(t) = e^{-t^2} + \sum_{n \ge 1} n\,e^{-n^6 (t - n)^2}$. The $n$-th spike has height $n$ and area $\sqrt{\pi}/n^2$, so the total area is finite; each term is smooth and, on any bounded interval, all but finitely many terms are tiny together with all their derivatives, so $g$ is smooth and positive. Put $f = g / \int g$.
2. $f(n) \ge n/\int g$, so $f$ is unbounded: **(A) false**, and an unbounded function has no maximum: **(C) false**. Each spike rises by about $n$ over a width of about $n^{-3}$, so $|f'|$ reaches values of order $n^4$ near $t = n$: **(B) false**.
3. **(D) true.** $f''$ is continuous, so if it never vanished it would keep one sign.
4. If $f'' > 0$ everywhere, $f'$ is strictly increasing, so $f'(c) \ne 0$ for some $c$. If $f'(c) > 0$, convexity gives $f(t) \ge f(c) + f'(c)(t - c) \to \infty$ as $t \to \infty$, so $\int f = \infty$; if $f'(c) < 0$, the same happens as $t \to -\infty$.
5. If $f'' < 0$ everywhere, concavity gives $f(t) \le f(c) + f'(c)(t - c)$, and with $f'(c) \ne 0$ the right side goes negative on one side, contradicting $f > 0$. Both cases are impossible. **Answer: (D) only.**

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Convex function](https://en.wikipedia.org/wiki/Convex_function)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2022-solutions.pdf)

## Q3 | msq | Linear algebra · the map $f \mapsto f + f'$ on polynomials | a | m=4 part=A note="For n = 0 the map is the identity, so (B) and (D) would also hold; CMI's key reads n as at least 1."
Let $P_n$ be the real vector space of polynomials of degree at most $n$ (dimension $n+1$), let $T: P_n \to P_n$ be $T(f) = f + \dfrac{df}{dx}$, and let $I$ be the identity. Which statements are true?
- $T$ is invertible.
- $T$ is diagonalisable.
- $T$ is nilpotent.
- $(T - I)^2 = T - I$.

### Method 1: Shortcut, $T = I + D$ with $D$ nilpotent
1. Write $D = d/dx$. It lowers degree, so $D^{n+1} = 0$: $D$ is nilpotent, and $T = I + D$.
2. **(A) true:** $(I + D)^{-1} = I - D + D^2 - \cdots + (-1)^n D^n$, a finite sum because $D^{n+1} = 0$.
3. **(B) false:** in the basis $1, x, \dots, x^n$ the matrix of $T$ is upper triangular with 1s on the diagonal, so $1$ is the only eigenvalue. A diagonalisable $T$ with only eigenvalue $1$ would be $I$, but $T(x) = x + 1 \ne x$.
4. **(C) false:** an invertible map is never nilpotent.
5. **(D) false:** $(T - I)^2 = D^2$ and $T - I = D$; they differ on $x$, since $D^2 x = 0$ but $Dx = 1$. **Answer: (A) only.**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x'); n = 3
M = sp.Matrix(n + 1, n + 1, lambda i, j: sp.Poly(x**j + sp.diff(x**j, x), x).coeff_monomial(x**i))
print(M.det(), M.is_diagonalizable(), (M - sp.eye(n + 1))**2 == M - sp.eye(n + 1))   # 1 False False
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Nilpotent matrix](https://en.wikipedia.org/wiki/Nilpotent_matrix)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2022-solutions.pdf)

## Q5 | msq | Real analysis · uniform continuity on $(0,1)$ and $[0,1]$ | b;c;d | m=4 part=A
Which statements are true?
- A continuous bounded function on $(0,1)$ is uniformly continuous there.
- A uniformly continuous function on $(0,1)$ is bounded there.
- If $f$ is continuous on $(0,1)$ and both one-sided limits $\lim_{x \to 0^+} f(x)$ and $\lim_{x \to 1^-} f(x)$ exist, then $f$ is uniformly continuous on $(0,1)$.
- The product of a continuous function and a uniformly continuous function on $[0,1]$ is uniformly continuous.

### Method 1: Shortcut, uniform continuity on $(0,1)$ means "extends continuously to $[0,1]$"
1. **(A) false:** $\sin(1/x)$ is continuous and bounded on $(0,1)$, but the points $1/(\pi/2 + 2k\pi)$ and $1/(3\pi/2 + 2k\pi)$ get arbitrarily close while the values stay $2$ apart.
2. **(B) true:** pick $\delta$ for $\varepsilon = 1$; then $(0,1)$ is covered by finitely many intervals of length $\delta$, on each of which $f$ moves by less than 1, so $f$ is bounded.
3. **(C) true:** define $f(0)$ and $f(1)$ as the two limits. The extended $f$ is continuous on the compact $[0,1]$, hence uniformly continuous (Heine–Cantor), and so is its restriction to $(0,1)$.
4. **(D) true:** on $[0,1]$ every continuous function is uniformly continuous, and the product of two continuous functions is continuous. **Answer: (B), (C), (D).**

### Sources
- [Lesson: Uniform continuity](/lessons/uniform-continuity)
- [Heine–Cantor theorem](https://en.wikipedia.org/wiki/Heine%E2%80%93Cantor_theorem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2022-solutions.pdf)

## Q6 | msq | Topology · subsets of $C[0,1]$ with the sup metric | b;c | m=4 part=A
Let $X$ be the space of continuous real functions on $[0,1]$ with $d(f,g) = \sup_{x \in [0,1]} |f(x) - g(x)|$. Let $Y = \{f \in X : f([0,1]) \subseteq [0,1]\}$ and $Z = \{f \in X : f([0,1]) \subseteq [0,\tfrac12) \cup (\tfrac12, 1]\}$. Which statements are true?
- $Y$ is compact.
- $X$ and $Y$ are connected.
- $Z$ is not compact.
- $Z$ is path-connected.

### Method 1: Shortcut, convex sets are connected; a connected image cannot jump over $\tfrac12$
1. **(A) false:** $f_n(x) = x^n$ lies in $Y$. A subsequence converging uniformly would converge pointwise to $0$ on $[0,1)$ and to $1$ at $x = 1$, which is not continuous. So $(f_n)$ has no convergent subsequence in $X$.
2. **(B) true:** $X$ and $Y$ are convex (if $f, g$ take values in $[0,1]$, so does $tf + (1-t)g$), and the straight path $t \mapsto tf + (1-t)g$ is continuous in the sup metric. Convex sets are path-connected, hence connected.
3. **(C) true:** the constants $\tfrac12 - \tfrac1n$ lie in $Z$ and converge to the constant $\tfrac12$, which is not in $Z$. So $Z$ is not closed in $X$, hence not compact.
4. **(D) false:** $f([0,1])$ is connected, so it lies wholly in $[0,\tfrac12)$ or wholly in $(\tfrac12, 1]$. These two kinds of functions form two disjoint non-empty open pieces of $Z$ (if $\max f < \tfrac12$, every $g \in Z$ within $\tfrac12 - \max f$ of $f$ also stays below $\tfrac12$). So $Z$ is not even connected. **Answer: (B), (C).**

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Arzelà–Ascoli theorem](https://en.wikipedia.org/wiki/Arzel%C3%A0%E2%80%93Ascoli_theorem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2022-solutions.pdf)

## Q8 | msq | Complex analysis · zeros of $x^6 + ix^4 + 1$ | b;c;d | m=4 part=A
Let $P(x) = x^6 + ix^4 + 1 \in \mathbb{C}[x]$. Which statements are true?
- $P$ has at least one real zero.
- $P$ has no real zero.
- $P$ has at least three zeros $\alpha + i\beta$ with $\beta < 0$.
- $P$ has exactly three zeros $\alpha + i\beta$ with $\beta > 0$.

### Method 1: Shortcut, real and imaginary parts, then the symmetry $x \mapsto -x$
1. For real $x$, $P(x) = (x^6 + 1) + i x^4$. Both parts vanish only if $x^4 = 0$ and $x^6 = -1$, impossible. So **(A) false, (B) true.**
2. $P$ is even, so $z$ is a zero exactly when $-z$ is. The six zeros come in three pairs $\{z, -z\}$, and since no zero is real, each pair has one zero in the upper half-plane and one in the lower.
3. So there are exactly three zeros with $\beta > 0$ and exactly three with $\beta < 0$. **(C) true, (D) true.** **Answer: (B), (C), (D).**

### Check it by computer
```python
import numpy as np
r = np.roots([1, 0, 1j, 0, 0, 0, 1])
print(int((r.imag > 0).sum()), int((r.imag < 0).sum()), round(float(min(abs(r.imag))), 3))   # 3 3 0.392
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Even and odd functions](https://en.wikipedia.org/wiki/Even_and_odd_functions)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2022-solutions.pdf)

## Q9 | msq | Linear algebra · the reflection $I - 2vv^t$ | b;c | m=4 part=A
Let $v \in \mathbb{R}^3$ be a unit column vector and $M = I_3 - 2vv^t$. Which statements are true?
- $0$ is an eigenvalue of $M$.
- $M^2 = I_3$.
- $1$ is an eigenvalue of $M$.
- The eigenspace of $M$ for $-1$ has dimension $2$.

### Method 1: Shortcut, $M$ is the reflection in the plane $v^\perp$
1. $Mv = v - 2v(v^tv) = -v$, and for $w \perp v$, $Mw = w$. So $M$ reflects in the plane $v^\perp$: eigenvalue $1$ on that plane (dimension 2), eigenvalue $-1$ on the line through $v$ (dimension 1).
2. **(A) false:** the eigenvalues are $1, 1, -1$, none zero.
3. **(B) true:** $M^2 = I - 4vv^t + 4v(v^tv)v^t = I$.
4. **(C) true** and **(D) false** by step 1: the $-1$ eigenspace is the line through $v$. **Answer: (B), (C).**

### Check it by computer
```python
import numpy as np
v = np.array([1, 2, 2])/3; M = np.eye(3) - 2*np.outer(v, v)
print(np.round(np.linalg.eigvalsh(M), 6), np.allclose(M @ M, np.eye(3)))   # [-1. 1. 1.] True
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Householder transformation](https://en.wikipedia.org/wiki/Householder_transformation)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2022-solutions.pdf)

## Q10 | msq | Complex analysis · a dominant linear term makes $f$ injective | b;c;d | m=4 part=A
Let $f(z) = \sum_{n \ge 0} a_n z^n$ be analytic on the open unit disc $D$, with $a_1 \ne 0$ and $\sum_{n \ge 2} n|a_n| < |a_1|$. Which statements are true?
- Only finitely many such $f$ exist.
- $|f'(z)| > 0$ for every $z \in D$.
- If $z, w \in D$, $z \ne w$ and $f(z) = f(w)$, then $a_1 = -\sum_{n \ge 2} a_n\,(z^{n-1} + z^{n-2}w + \cdots + w^{n-1})$.
- $f$ is one-to-one on $D$.

### Method 1: Shortcut, factor $z^n - w^n$ and bound each term by $n$
1. **(A) false:** $f(z) = cz$ works for every $c \ne 0$.
2. **(B) true:** for $|z| < 1$, $|f'(z)| \ge |a_1| - \sum_{n \ge 2} n|a_n||z|^{n-1} \ge |a_1| - \sum_{n\ge2} n|a_n| > 0$.
3. **(C) true:** $f(z) - f(w) = \sum_{n \ge 1} a_n (z^n - w^n) = (z - w)\big[a_1 + \sum_{n \ge 2} a_n (z^{n-1} + z^{n-2}w + \cdots + w^{n-1})\big]$. If this is $0$ with $z \ne w$, the bracket is $0$, which is the stated identity.
4. **(D) true:** each bracketed sum has $n$ terms of modulus less than 1, so the identity in (C) would give $|a_1| \le \sum_{n \ge 2} n|a_n| < |a_1|$, a contradiction. So $f(z) = f(w)$ forces $z = w$. **Answer: (B), (C), (D).**

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Univalent function](https://en.wikipedia.org/wiki/Univalent_function)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2022-solutions.pdf)

## Q11 | long | Linear algebra · a rational orthogonal matrix fixing the line through $(1,1,1)$ | - | m=10 part=B note="(A) λ = 1 or λ = −1, both possible (take A = I or A = −I). (B) x + y + z = 0."
Let $A \in GL(3, \mathbb{Q})$ with $A^tA = I_3$, and suppose $A(1,1,1)^t = \lambda (1,1,1)^t$ for some $\lambda \in \mathbb{C}$.
(A) Find the possible values of $\lambda$.
(B) Let $(x, y, z)^t = A(1, -1, 0)^t$. Find $x + y + z$.

### Method 1: Shortcut, an orthogonal matrix keeps lengths and right angles
1. **(A)** Let $u = (1,1,1)^t$. Since $A$ and $u$ are real, $\lambda = (Au)_1$ is real. Orthogonal matrices keep lengths: $|Au|^2 = u^tA^tAu = u^tu = 3$, while $|\lambda u|^2 = 3\lambda^2$. So $\lambda^2 = 1$, $\lambda = \pm 1$.
2. Both occur: $A = I_3$ gives $\lambda = 1$ and $A = -I_3$ gives $\lambda = -1$, and both are rational orthogonal matrices. **$\lambda \in \{1, -1\}$.**
3. **(B)** Let $w = (1,-1,0)^t$, so $u^tw = 0$. Then $x + y + z = u^t(Aw) = \lambda^{-1}(Au)^t(Aw) = \lambda^{-1}u^tA^tAw = \lambda^{-1}u^tw = 0$. **$x + y + z = 0$.**

### Method 2: Use $A^t = A^{-1}$ directly
1. From $Au = \lambda u$ and $A^{-1} = A^t$: $A^tu = \lambda^{-1}u = \lambda u$ (as $\lambda = \pm1$).
2. So $x + y + z = u^tAw = (A^tu)^tw = \lambda\,u^tw = \lambda(1 - 1 + 0) = 0$. Rationality of $A$ is not even needed.

### Check it by computer
```python
import numpy as np
A = np.array([[0, 1, 0], [0, 0, 1], [1, 0, 0]])    # a rational orthogonal matrix with A(1,1,1) = (1,1,1)
print(A @ np.ones(3), (A @ np.array([1, -1, 0])).sum(), (-A @ np.array([1, -1, 0])).sum())
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Orthogonal matrix](https://en.wikipedia.org/wiki/Orthogonal_matrix)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2022-solutions.pdf)

## Q12 | long | Real analysis · a limit of Riemann sums | - | m=10 part=B note="CMI's sheet gives −3/2, the sum of both roots 7 and −17/2 of 2a² + 3a − 119 = 0. The formula behind that quadratic holds only for a > −1; at a = −17/2 the ratio tends to −∞, so strictly only a = 7 works and the sum is 7."
For real $a$, let
$$S(a) = \lim_{n\to\infty} \frac{1^a + 2^a + \cdots + n^a}{(n+1)^{a-1}\big[(na + 1) + (na + 2) + \cdots + (na + n)\big]}.$$
Find the sum of all values of $a$ for which $S(a) = \dfrac{1}{60}$.

### Method 1: Shortcut, turn top and bottom into integrals
1. **Numerator.** For $a > -1$, $\dfrac{1}{n^{a+1}}\sum_{k=1}^n k^a = \dfrac1n\sum_{k=1}^n \left(\dfrac kn\right)^a \to \displaystyle\int_0^1 t^a\,dt = \frac{1}{a+1}$.
2. **Denominator.** The bracket is $n^2a + \tfrac{n(n+1)}{2}$, so $\dfrac{1}{n^2}[\cdots] \to a + \tfrac12 = \displaystyle\int_0^1 (a + t)\,dt$. Also $(n+1)^{a-1}/n^{a-1} \to 1$. So the denominator is about $n^{a+1}(a + \tfrac12)$.
3. So for $a > -1$, $a \ne -\tfrac12$: $S(a) = \dfrac{1}{(a+1)(a+\tfrac12)}$. Setting this equal to $\tfrac1{60}$ gives $(a+1)(2a+1) = 120$, that is $2a^2 + 3a - 119 = 0$, with roots $a = 7$ and $a = -\tfrac{17}{2}$.
4. **CMI's answer** adds the two roots: $7 - \tfrac{17}{2} = -\tfrac32$.
5. **The careful answer.** $-\tfrac{17}{2}$ is not above $-1$, so step 1 does not apply to it. There the numerator tends to the constant $\sum k^{-17/2}$, while the denominator behaves like $-8\,n^{-15/2} \to 0$ from below, so the ratio tends to $-\infty$, not $\tfrac1{60}$. (For every $a \le -1$ the ratio is unbounded, and at $a = -\tfrac12$ it tends to $+\infty$.) So the only value is $a = 7$, and strictly the sum is $7$.

### Method 2: Check $a = 7$ by Faulhaber's formula
1. $\sum_{k=1}^n k^7 = \tfrac{n^8}{8} + O(n^7)$, and the denominator is $(n+1)^6(7n^2 + \tfrac{n^2+n}{2}) = \tfrac{15}{2}n^8 + O(n^7)$.
2. The ratio tends to $\dfrac{1/8}{15/2} = \dfrac{1}{60}$, as required.

### Check it by computer
```python
def ratio(a, n):
    num = sum(k**a for k in range(1, n + 1))
    return num/((n + 1)**(a - 1)*sum(n*a + k for k in range(1, n + 1)))
print([round(ratio(7, n)*60, 4) for n in (10**3, 10**4, 10**5)])     # tends to 1
print([f"{ratio(-8.5, n):.1e}" for n in (10, 100, 1000)])            # runs off to minus infinity
```

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Riemann sum](https://en.wikipedia.org/wiki/Riemann_sum)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2022-solutions.pdf)

## Q13 | long | Complex analysis · a proper analytic map is onto | - | m=10 part=B
Let $U, V \subseteq \mathbb{C}$ be non-empty, open and connected, and let $f: U \to V$ be analytic with $f^{-1}(K)$ compact for every compact $K \subseteq V$. Show that $f(U) = V$.

### Method 1: Shortcut, $f(U)$ is open, closed in $V$ and non-empty
1. **$f$ is not constant.** If $f \equiv c$, then $f^{-1}(\{c\}) = U$ would be compact. But a non-empty open subset of $\mathbb{C}$ is never compact (it is not closed in $\mathbb{C}$, unless it is $\mathbb{C}$, which is unbounded).
2. **Open.** A non-constant analytic function on a connected open set is an open map, so $f(U)$ is open in $\mathbb{C}$, hence in $V$.
3. **Closed in $V$.** Let $w_k = f(z_k) \to w \in V$. The set $K = \{w\} \cup \{w_k : k \ge 1\}$ is compact and lies in $V$, so $f^{-1}(K)$ is compact and contains every $z_k$. A subsequence $z_{k_j} \to z_0 \in f^{-1}(K) \subseteq U$, and by continuity $f(z_0) = \lim w_{k_j} = w$. So $w \in f(U)$.
4. $f(U)$ is a non-empty subset of the connected $V$ that is both open and closed in $V$, so $f(U) = V$. **Done.**

### Method 2: The same idea with the boundary
1. Suppose some $w \in V \setminus f(U)$. As $V$ is connected and $f(U)$ is open and non-empty, $f(U)$ is not closed in $V$, so there is $w' \in V$ on the boundary of $f(U)$ with $w' \notin f(U)$.
2. Take $f(z_k) \to w'$ and a small closed disc $K \subseteq V$ around $w'$; the compact set $f^{-1}(K)$ holds the tail of $(z_k)$, so a limit point $z_0 \in U$ has $f(z_0) = w'$, a contradiction.

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Open mapping theorem (complex analysis)](https://en.wikipedia.org/wiki/Open_mapping_theorem_(complex_analysis))
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2022-solutions.pdf)

## Q14 | long | Group theory · a subgroup inside every non-trivial subgroup | - | m=10 part=B
Let $G$ be a finite group with a subgroup $N$, $\{1\} \ne N \ne G$, that is contained in every non-trivial subgroup of $G$.
(A) Show that $G$ is a $p$-group for some prime $p$.
(B) Show that $N$ is normal in $G$.

### Method 1: Shortcut, Cauchy's theorem gives tiny subgroups that must contain $N$
1. **(A)** $|G| > 1$, so pick a prime $p$ dividing $|G|$. By Cauchy's theorem $G$ has a subgroup $P$ of order $p$. $P$ is non-trivial, so $N \subseteq P$; as $N \ne \{1\}$ and $|P|$ is prime, $N = P$ and $|N| = p$.
2. If another prime $q \ne p$ divided $|G|$, a subgroup $Q$ of order $q$ would also contain $N$, so $p$ would divide $q$. Impossible. So $|G|$ is a power of $p$. **(A) done.**
3. **(B)** For $g \in G$, $gNg^{-1}$ is a subgroup of the same order as $N$, so it is non-trivial, and by hypothesis $N \subseteq gNg^{-1}$.
4. Both are finite with the same number of elements, so $N = gNg^{-1}$ for every $g$. **(B) done.**

### Method 2: For (A), first show $N$ has prime order
1. Take $n \in N$, $n \ne 1$. Then $\langle n \rangle$ is non-trivial, so $N \subseteq \langle n \rangle \subseteq N$: $N$ is cyclic. Any non-trivial subgroup $H$ of $N$ also contains $N$, so $N$ has no subgroups except $\{1\}$ and itself, and a cyclic group like that has prime order $p$.
2. Every $g \ne 1$ in $G$ has $N \subseteq \langle g \rangle$, so $p$ divides the order of every non-identity element. If a prime $q \ne p$ divided $|G|$, Cauchy's theorem would give an element of order $q$, which $p$ does not divide. So $|G|$ is a power of $p$.

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [Cauchy's theorem (group theory)](https://en.wikipedia.org/wiki/Cauchy%27s_theorem_(group_theory))
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2022-solutions.pdf)

## Q15 | long | Complex analysis · the derivative at a boundary fixed point | - | m=10 part=B
Let $f$ be an entire function mapping the open unit disc $D$ into itself, with $f(0) = 0$ and $f(1) = 1$. Show that $f'(1)$ is real and $|f'(1)| \ge 1$.

### Method 1: Shortcut, Schwarz's lemma along the radius, and a maximum on the circle
1. By Schwarz's lemma, $|f(z)| \le |z|$ on $D$. In particular, for $0 < t < 1$, $\operatorname{Re} f(t) \le |f(t)| \le t$.
2. So $\operatorname{Re}\dfrac{f(1) - f(t)}{1 - t} = \dfrac{1 - \operatorname{Re} f(t)}{1 - t} \ge \dfrac{1 - t}{1 - t} = 1$. Letting $t \to 1^-$: $\operatorname{Re} f'(1) \ge 1$.
3. **$f'(1)$ is real.** By continuity $f$ maps the closed disc into the closed disc, so $g(\theta) = |f(e^{i\theta})|^2 \le 1$, and $g(0) = |f(1)|^2 = 1$. So $g$ has a maximum at $\theta = 0$ and $g'(0) = 0$.
4. $g(\theta) = f(e^{i\theta})\overline{f(e^{i\theta})}$, so $g'(\theta) = 2\operatorname{Re}\big(i e^{i\theta} f'(e^{i\theta})\,\overline{f(e^{i\theta})}\big)$. At $\theta = 0$: $0 = 2\operatorname{Re}(i f'(1)) = -2\operatorname{Im} f'(1)$.
5. So $f'(1)$ is real, and by step 2 $f'(1) \ge 1$, giving $|f'(1)| \ge 1$. **Done.**

### Method 2: Modulus only, for the inequality
1. From $|f(t)| \le t$: $|f(1) - f(t)| \ge 1 - |f(t)| \ge 1 - t$.
2. Divide by $1 - t$ and let $t \to 1^-$: $|f'(1)| \ge 1$. (This gives the inequality but not that $f'(1)$ is real; step 3 of Method 1 is still needed for that.)

### Check it by computer
```python
import numpy as np
f  = lambda z: z*(1 + z)/2                      # entire, maps D into D, f(0) = 0, f(1) = 1
fp = lambda z: (f(z + 1e-7) - f(z - 1e-7))/2e-7
print(round(fp(1.0), 6), round(max(abs(f(np.exp(1j*t))) for t in np.linspace(0, 6.28, 1000)), 6))   # f'(1) = 1.5, and |f| is at most 1 on the circle
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Schwarz lemma](https://en.wikipedia.org/wiki/Schwarz_lemma)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2022-solutions.pdf)

## Q16 | long | Linear algebra · a vector space is not a finite union of proper subspaces | - | m=10 part=B note="True: V is never the union of finitely many proper subspaces here."
Let $F$ be a field that has some finite extension $F \subseteq K$ which is not Galois. Let $V$ be a finite-dimensional vector space over $F$ and $V_1, \dots, V_r$ proper subspaces of $V$. Prove or disprove: $V \ne V_1 \cup \cdots \cup V_r$.

### Method 1: Shortcut, the hypothesis says $F$ is infinite; then a line meets each subspace at most once
1. **$F$ is infinite.** Over a finite field every finite extension is Galois (it is the splitting field of $x^{q^n} - x$). So the given non-Galois extension forces $F$ to be infinite.
2. Suppose $V = V_1 \cup \cdots \cup V_r$, with $r$ as small as possible. Then $r \ge 2$ (one proper subspace is not all of $V$), and by minimality $V_1 \not\subseteq V_2 \cup \cdots \cup V_r$. Pick $u \in V_1$ outside $V_2 \cup \cdots \cup V_r$, and $w \notin V_1$.
3. For $t \in F$ look at $w + tu$. None lies in $V_1$: otherwise $w = (w + tu) - tu \in V_1$.
4. So each of the infinitely many vectors $w + tu$ lies in one of $V_2, \dots, V_r$. Two different values $t \ne s$ land in the same $V_i$, and then $(t - s)u \in V_i$, so $u \in V_i$, contradicting the choice of $u$.
5. So $V \ne V_1 \cup \cdots \cup V_r$: the statement is **true**.

### Method 2: Why the hypothesis matters
1. Over $\mathbb{F}_2$ the claim fails: $\mathbb{F}_2^2$ is the union of its three lines $\langle(1,0)\rangle$, $\langle(0,1)\rangle$, $\langle(1,1)\rangle$.
2. In general, over $\mathbb{F}_q$ the space $\mathbb{F}_q^2$ is the union of its $q + 1$ lines. An infinite field has more than $r$ elements for every $r$, which is exactly what step 4 of Method 1 used.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Finite field (every finite extension is Galois)](https://en.wikipedia.org/wiki/Finite_field)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2022-solutions.pdf)

## Q17 | long | Commutative algebra · fibres of $\mathbb{C}[x + \alpha y] \subseteq \mathbb{C}[X,Y]/(XY - 1)$ | - | m=10 part=B note="n = 0: only (0, 0). n = 1: β² = 4α with α ≠ 0, or α = 0 with β ≠ 0. n = 2: α ≠ 0 and β² ≠ 4α. n ≥ 3: none. CMI's write-up gives the same n = 0 set but does not list the case α = 0, β ≠ 0 under n = 1."
For a ring map $R \to S$ of commutative rings and an ideal $I$ of $R$, the fibre over $I$ is $S/IS$. Let $S = \mathbb{C}[X,Y]/(XY - 1)$, with $x, y$ the images of $X, Y$, let $\alpha, \beta \in \mathbb{C}$, let $R = \mathbb{C}[x + \alpha y] \subseteq S$, and let $I = (x + \alpha y - \beta)R$. For each integer $n \ge 0$, find all pairs $(\alpha, \beta)$ for which the fibre over $I$ has exactly $n$ maximal ideals.

### Method 1: Shortcut, $S$ is the Laurent ring and the fibre is cut out by a quadratic
1. $XY = 1$ makes $x$ a unit with $y = x^{-1}$, so $S = \mathbb{C}[x, x^{-1}]$. The fibre is $S/IS = \mathbb{C}[x, x^{-1}]/(x + \alpha x^{-1} - \beta)$.
2. Multiplying the generator by the unit $x$ does not change the ideal: the fibre is $\mathbb{C}[x, x^{-1}]/(q)$ with $q(x) = x^2 - \beta x + \alpha$.
3. Maximal ideals of $\mathbb{C}[x, x^{-1}]$ are $(x - c)$ with $c \ne 0$ (localisation of $\mathbb{C}[x]$ at the powers of $x$). Those containing $q$ correspond to the **non-zero** roots of $q$. So we count distinct non-zero roots of $x^2 - \beta x + \alpha$.
4. **$\alpha \ne 0$:** the roots multiply to $\alpha \ne 0$, so none is $0$. There are 2 distinct roots when $\beta^2 \ne 4\alpha$ and 1 (double) root when $\beta^2 = 4\alpha$.
5. **$\alpha = 0$:** $q = x(x - \beta)$. The root $0$ does not count. If $\beta \ne 0$ there is exactly one, $x = \beta$; if $\beta = 0$ there is none, and the fibre is the zero ring ($q = x^2$ is a unit).
6. **Answer.** $n = 0$: $\{(0,0)\}$. $n = 1$: $\{(\alpha, \beta) : \beta^2 = 4\alpha,\ \alpha \ne 0\} \cup \{(0, \beta) : \beta \ne 0\}$. $n = 2$: $\{(\alpha, \beta) : \alpha \ne 0,\ \beta^2 \ne 4\alpha\}$. $n \ge 3$: no pairs.

### Method 2: The same count with $Y$ (CMI's route)
1. Eliminating $X = \beta - \alpha Y$ gives the fibre $\mathbb{C}[Y]/\big(Y(\beta - \alpha Y) - 1\big) = \mathbb{C}[Y]/(\alpha Y^2 - \beta Y + 1)$.
2. Its maximal ideals are the distinct roots of $\alpha Y^2 - \beta Y + 1$. For $\alpha \ne 0$ this is a quadratic with discriminant $\beta^2 - 4\alpha$, giving 1 or 2 roots as before.
3. For $\alpha = 0$ it is the linear $1 - \beta Y$: one root if $\beta \ne 0$, none if $\beta = 0$. This is the case the official write-up leaves out of its $n = 1$ list; the count here agrees with Method 1.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
def count(al, be):
    return len([r for r in sp.roots(sp.Poly(x**2 - be*x + al, x)) if r != 0])
print([count(*p) for p in [(0, 0), (0, 5), (4, 4), (1, 0), (2, 3)]])    # [0, 1, 1, 2, 2]
```

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Localization (commutative algebra)](https://en.wikipedia.org/wiki/Localization_(commutative_algebra))
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2022-solutions.pdf)

## Q18 | long | Topology · continuity of $\sum x_n/n^2$ on the Hilbert cube | - | m=10 part=B
Let $Q = [0,1]^{\mathbb{N}}$ (sequences $\mathbf{x} = (x_1, x_2, \dots)$ with $x_n \in [0,1]$) with the product topology, and $S(\mathbf{x}) = \sum_n x_n/n^2$.
(A) Let $Q_2 = \{(y_n) : 0 \le y_n \le 1/n\}$ (product topology). Show $Q_2$ is compact.
(B) Let $D: Q_2 \to Q$, $(y_1, y_2, \dots) \mapsto (y_1, 2y_2, \dots, ny_n, \dots)$. Show $D$ is a homeomorphism (hint: $Q$ is Hausdorff).
(C) Show $S \circ D: Q_2 \to \mathbb{R}$ is continuous (hint: write it as an inner product $\langle \mathbf{y}, \mathbf{a} \rangle$ in a suitable inner-product space).
(D) Show $S$ is continuous.

### Method 1: Shortcut, Tychonoff, compact-to-Hausdorff, and small tails
1. **(A)** $Q_2 = \prod_n [0, 1/n]$ is a product of compact intervals, so it is compact by Tychonoff's theorem.
2. **(B)** Each coordinate $y \mapsto ny_n$ is continuous, so $D$ is continuous into the product. It is a bijection with inverse $x_n \mapsto x_n/n$. $Q$ is Hausdorff (two different sequences differ in some coordinate $k$; separate them by open sets that restrict only coordinate $k$). A continuous bijection from a compact space to a Hausdorff space is a homeomorphism (it sends closed, hence compact, sets to compact, hence closed, sets).
3. **(C)** $(S \circ D)(\mathbf y) = \sum_n ny_n/n^2 = \sum_n y_n \cdot \tfrac1n = \langle \mathbf y, \mathbf a \rangle$ in $L = \ell^2$, with $\mathbf a = (1, \tfrac12, \tfrac13, \dots) \in \ell^2$ and $Q_2 \subseteq \ell^2$ (as $\sum 1/n^2 < \infty$).
4. The inclusion $Q_2 \to \ell^2$ is continuous from the product topology: for $\mathbf y, \mathbf z \in Q_2$, $\|\mathbf y - \mathbf z\|^2 \le \sum_{n \le N} |y_n - z_n|^2 + \sum_{n > N} 1/n^2$. Choose $N$ to make the tail below $\varepsilon^2/2$, then ask the first $N$ coordinates to be close: that is a product-open condition. And $\mathbf y \mapsto \langle \mathbf y, \mathbf a\rangle$ is continuous on $\ell^2$ by Cauchy–Schwarz. So $S \circ D$ is continuous.
5. **(D)** $S = (S \circ D) \circ D^{-1}$, a composite of continuous maps by (B) and (C). **Done.**

### Method 2: (D) directly by uniform convergence
1. The partial sums $S_N(\mathbf x) = \sum_{n \le N} x_n/n^2$ depend on finitely many coordinates, so they are continuous on $Q$.
2. $|S(\mathbf x) - S_N(\mathbf x)| \le \sum_{n > N} 1/n^2 \to 0$ uniformly in $\mathbf x$ (Weierstrass M-test). A uniform limit of continuous functions is continuous.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0); n = np.arange(1, 200001)
x = rng.random(n.size); xp = x.copy(); xp[1000:] = rng.random(n.size - 1000)   # same first 1000 coordinates
print(abs(((x - xp)/n**2).sum()), (1/n[1000:]**2).sum())                      # change is below the tail bound
```

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Hilbert cube](https://en.wikipedia.org/wiki/Hilbert_cube)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2022-solutions.pdf)

## Q19 | long | Field theory · real embeddings of number fields | - | m=10 part=B note="(A) False: there are exactly two real embeddings. (B) True. (C) True."
Let $E$ be a finite extension of $\mathbb{Q}$; a field homomorphism $\varphi: E \to \mathbb{C}$ is real if $\varphi(E) \subseteq \mathbb{R}$. Prove or disprove:
(A) For every prime $p$, $\mathbb{Q}(p^{1/12})$ has exactly one real embedding into $\mathbb{C}$ (here $p^{1/12}$ is the positive real twelfth root).
(B) If $[E : \mathbb{Q}] = 11$, then $E$ has a real embedding.
(C) If $E$ is Galois over $\mathbb{Q}$ with $[E:\mathbb{Q}] = 11$, then every embedding $E \to \mathbb{C}$ is real.

### Method 1: Shortcut, embeddings are the roots of a minimal polynomial
1. If $E = \mathbb{Q}(\theta)$ with minimal polynomial $m$, the embeddings $E \to \mathbb{C}$ correspond one-to-one to the roots of $m$ in $\mathbb{C}$ ($\theta \mapsto$ root), and an embedding is real exactly when that root is real.
2. **(A) false.** $x^{12} - p$ is irreducible by Eisenstein at $p$, so it is the minimal polynomial of $p^{1/12}$. Its real roots are $\pm p^{1/12}$, two of them, so there are **two** real embeddings ($p^{1/12} \mapsto p^{1/12}$ and $p^{1/12} \mapsto -p^{1/12}$).
3. **(B) true.** By the primitive element theorem $E = \mathbb{Q}(\theta)$ with $\deg m = 11$, odd. A real polynomial of odd degree has a real root (intermediate value theorem), giving a real embedding.
4. **(C) true.** For a Galois (normal) extension, all embeddings have the same image: $\varphi(E)$ is the splitting field of $m$ inside $\mathbb{C}$ for every $\varphi$. By (B) one embedding has image in $\mathbb{R}$, so every image lies in $\mathbb{R}$.

### Method 2: (C) by counting complex roots
1. Non-real roots of the real polynomial $m$ come in conjugate pairs, so the number of non-real embeddings is even.
2. If $E$ is Galois, all 11 embeddings are real or none is (the image field is the same, and it is either inside $\mathbb{R}$ or not). "None" is ruled out by (B), so all 11 are real. (CMI's write-up phrases this with the odd order of $\operatorname{Aut}(E)$; it is the same idea: complex conjugation would be an automorphism of order 2.)

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
print(sp.Poly(x**12 - 2, x).is_irreducible, len(sp.real_roots(x**12 - 2)))   # True 2
```

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Real embeddings of a number field](https://en.wikipedia.org/wiki/Algebraic_number_field)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2022-solutions.pdf)

## Q20 | long | Metric geometry · the punctured plane is not bilipschitz to a cylinder | - | m=10 part=B note="Conclusion: no bilipschitz map from X to Y exists."
A continuous $f: (A, d_A) \to (B, d_B)$ is bilipschitz if some $\lambda > 0$ has $\tfrac1\lambda d_A(a_0, a_1) \le d_B(f(a_0), f(a_1)) \le \lambda\, d_A(a_0, a_1)$ for all $a_0, a_1$. Let $X = \mathbb{R}^2 \setminus \{0\}$ and $Y = S^1 \times \mathbb{R} = \{x^2 + y^2 = 1\} \subseteq \mathbb{R}^3$, with Euclidean distances, and suppose $f: X \to Y$ is bilipschitz. Let $\bar f: X \to \mathbb{R}$ be $f$ followed by the projection to the height $z$.
(A) Let $C_R$ be the circle of radius $R$ about $0$ and $L_R$ the length of the interval $\bar f(C_R)$. If $a, b$ satisfy $\bar f(b) = \bar f(a) + L_R$, show $d_X(a, b) \ge (2R - 2\lambda)/\lambda^2$.
(B) With $a, b \in C_R$, let $C_1, C_2$ be the two arcs of $C_R$ from $a$ to $b$. Show there are $x_1 \in C_1$, $x_2 \in C_2$ with $\bar f(x_1) = \bar f(x_2) = \tfrac12(\bar f(a) + \bar f(b))$, and that $d_Y(f(x_1), f(x_2)) \le 2$.
(C) Show that for all large enough $R$, $d_Y(f(x_1), f(x_2)) > 2$.
(D) What do you conclude?

### Method 1: Shortcut, big circles must stretch tall, but two points at the same height on $Y$ are close
1. **Setup.** $\lambda \ge 1$ (apply the two inequalities to any pair of distinct points). In $Y$, two points at heights $s, t$ are at distance at most $\sqrt{4 + (s - t)^2} \le 2 + |s - t|$, since the circles have diameter 2.
2. **(A)** Take antipodal $p, -p$ on $C_R$: $d_X(p, -p) = 2R$, so $2R/\lambda \le d_Y(f(p), f(-p)) \le 2 + |\bar f(p) - \bar f(-p)| \le 2 + L_R$. Hence $L_R \ge 2R/\lambda - 2$.
3. Then $d_Y(f(a), f(b)) \ge |\bar f(b) - \bar f(a)| = L_R$, so $d_X(a, b) \ge L_R/\lambda \ge (2R/\lambda - 2)/\lambda = (2R - 2\lambda)/\lambda^2$.
4. **(B)** On each arc $C_i$, $\bar f$ is continuous and runs from $\bar f(a)$ to $\bar f(b)$, so by the intermediate value theorem it takes the middle value $m = \tfrac12(\bar f(a) + \bar f(b))$ at some $x_i \in C_i$. Then $f(x_1), f(x_2)$ lie on the same horizontal unit circle of $Y$, so they are at most 2 apart.
5. **(C)** $|\bar f(x_i) - \bar f(a)| = L_R/2$, so as in step 3, $d_X(x_i, a) \ge L_R/(2\lambda) \ge \delta := R/\lambda^2 - 1/\lambda$, and likewise $d_X(x_i, b) \ge \delta$. A chord of length at least $\delta$ on $C_R$ means an angle at least $\theta$, where $2R\sin(\theta/2) = \delta$.
6. Going round the circle from $x_1$ to $x_2$ either way passes $a$ or $b$, so both arcs from $x_1$ to $x_2$ have angle at least $2\theta$. Since $\delta \le R/\lambda^2 \le R$, $\sin(\theta/2) \le \tfrac12$, so $2\theta \le 2\pi/3$, and $d_X(x_1, x_2) \ge 2R\sin\theta = 4R\sin\tfrac\theta2\cos\tfrac\theta2 \ge \sqrt3\,\delta$.
7. So $d_Y(f(x_1), f(x_2)) \ge \sqrt3\,\delta/\lambda \ge R/\lambda^3 - 1/\lambda^2$, which exceeds 2 as soon as $R > 2\lambda^3 + \lambda$.
8. **(D)** (B) and (C) contradict each other for large $R$. So **there is no bilipschitz map $X \to Y$**. (They are homeomorphic, via $re^{i\phi} \mapsto (e^{i\phi}, \log r)$, but that map is far from bilipschitz.)

### Method 2: The idea in one line
1. In $X$, big circles have length $2\pi R$ and points on them can be far apart even at "the same level"; in $Y$, every level set is a circle of diameter 2.
2. A bilipschitz $f$ would turn the far-apart points $x_1, x_2$ (distance about $R/\lambda^2$) into points at the same height (distance at most 2), squeezing distances by a factor that grows with $R$, which no fixed $\lambda$ allows. The hint in the paper uses points $a_i \in C_i$ at distance $R/\lambda^2$ from $a$ for the same purpose.

### Check it by computer
```python
import numpy as np
lam = 3.0
for R in (10, 100, 1000):
    delta = R/lam**2 - 1/lam
    theta = 2*np.arcsin(min(1, delta/(2*R)))
    print(R, round(2*R*np.sin(theta)/lam, 2), round(np.sqrt(3)*delta/lam, 2))   # lower bound for d_Y grows past 2
```

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Bi-Lipschitz map](https://en.wikipedia.org/wiki/Lipschitz_continuity)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2022-solutions.pdf)
