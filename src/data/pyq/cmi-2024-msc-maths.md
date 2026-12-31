---
id: cmi-2024-msc-maths
exam: cmi
year: 2024
subject: Mathematics (M.Sc./Ph.D.)
title: CMI 2024, M.Sc./Ph.D. Mathematics entrance
paper: https://www.cmi.ac.in/admissions/sample-qp/pgmath2024.pdf
source: official
status: verified
key: Checked against CMI's own solutions (https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf); every Part A answer and every final result in Part B agrees with them.
marking: Part A has 10 questions, each with one or more right options; Part B has 10 long questions whose printed sub-part marks add up to 10 each, and the starred questions 17 to 20 are the ones CMI uses for Ph.D. selection. The 2024 paper prints no other instructions; in CMI's usual pattern (as in 2025 and 2026) the test is 3 hours, Part A carries 4 marks a question with no partial credit and no negative marks and screens candidates, and you answer any 6 questions of Part B.
notes: Exam held on 19 May 2024. Questions are restated in our own words; open the official paper for the exact wording. The long answers here are model solutions written by us; CMI's own solutions are linked above.
---

## Q1 | msq | Complex analysis · counting zeros with Rouché's theorem | b | m=4 part=A
Let $f(z) = z^7 - 4z^3 - 11$. Which statements are true?
- $f$ has at least one zero in the open set $\{|z| > 2\}$.
- $f$ has at least 5 zeros in the annulus $\{1 < |z| < 2\}$.
- $f$ has exactly 6 zeros in the annulus $\{1 < |z| < 2\}$.
- $f$ has exactly one zero in the closed disc $\{|z| \le 1\}$.

### Method 1: Shortcut, compare the biggest term on each circle
1. On $|z| = 2$: $|z^7| = 128$, while $|-4z^3 - 11| \le 32 + 11 = 43 < 128$. By Rouché's theorem $f$ has as many zeros in $|z| < 2$ as $z^7$, namely all 7. So none lies in $|z| \ge 2$. **(A) false.**
2. On $|z| \le 1$: $|z^7 - 4z^3| \le 1 + 4 = 5 < 11$, so $|f(z)| \ge 11 - 5 > 0$. There is no zero in the closed unit disc. **(D) false.**
3. So all 7 zeros lie in $1 < |z| < 2$. "At least 5" is true, "exactly 6" is false. **Answer: (B) only.**

### Method 2: Rouché on the inner circle too
1. On $|z| = 1$ the constant $-11$ dominates the other two terms (their sum is at most 5), so $f$ has as many zeros in $|z| < 1$ as the constant $-11$, which is none.
2. Inside $|z| < 2$ there are 7 zeros, inside $|z| < 1$ none, and none on either circle, so the annulus holds exactly 7. The tempting (C) forgets that the degree is 7, not 6.

### Check it by computer
```python
import numpy as np
r = np.abs(np.roots([1, 0, 0, -4, 0, 0, 0, -11]))
print(sorted(round(float(v), 3) for v in r), int(((r > 1) & (r < 2)).sum()))   # all 7 moduli between 1.19 and 1.74
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Rouché's theorem](https://en.wikipedia.org/wiki/Rouch%C3%A9%27s_theorem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf)

## Q2 | msq | Complex analysis · Morera, zeros and singularities | b;d | m=4 part=A
A region in $\mathbb{C}$ is a non-empty open connected set. Which statements are true?
- If $f$ is a function on a region $\Omega$ and the integral of $f$ round the boundary of every closed triangle in $\Omega$ is zero, then $f$ is analytic on $\Omega$.
- There is a region $\Omega$ containing the real interval $(0,1)$ and a non-zero analytic $f: \Omega \to \mathbb{C}$ with $f(1/n) = 0$ for every positive integer $n$.
- If $f$ is analytic on $\mathbb{C} \setminus \{0\}$ with an essential singularity at $0$, then $|f(z)| \to \infty$ as $z \to 0$.
- Every bounded analytic function on $\mathbb{C} \setminus \{0\}$ is constant.

### Method 1: Shortcut, check what each famous theorem really needs
1. **(A) false:** Morera's theorem needs $f$ to be continuous. Take $f = 0$ except $f(z_0) = 1$ at one point: every triangle integral is still $0$ (one point does not change an integral), but $f$ is not even continuous.
2. **(B) true:** take $\Omega = \{\operatorname{Re} z > 0\}$ and $f(z) = \sin(\pi/z)$. It vanishes at every $1/n$, and the zeros pile up only at $0$, which is outside $\Omega$, so the identity theorem is not violated.
3. **(C) false:** by Casorati–Weierstrass, near an essential singularity $f$ comes close to every value. For $f(z) = e^{1/z}$, along the negative real axis $f(z) \to 0$.
4. **(D) true:** a bounded function has a removable singularity at $0$ (Riemann's theorem), so it extends to a bounded entire function, which is constant by Liouville. **Answer: (B), (D).**

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Morera's theorem](https://en.wikipedia.org/wiki/Morera%27s_theorem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf)

## Q3 | msq | Multivariable calculus · partial derivatives versus differentiability | a;c | m=4 part=A
Define $u, v: \mathbb{R}^2 \to \mathbb{R}$ by $u(x,y) = \dfrac{x^3 - 3xy^2}{x^2 + y^2}$, $v(x,y) = \dfrac{y^3 - 3yx^2}{x^2 + y^2}$ for $(x,y) \ne (0,0)$, and $u(0,0) = v(0,0) = 0$. Let $f(x,y) = (u(x,y), v(x,y))$. Which statements are true?
- $\partial u/\partial x$, $\partial u/\partial y$, $\partial v/\partial x$ and $\partial v/\partial y$ all exist at $(0,0)$.
- $\partial u/\partial x$ is continuous at $(0,0)$.
- For every fixed $(a,b) \ne (0,0)$, the function $t \mapsto f(ta, tb)$ is differentiable.
- $f$ is differentiable at $(0,0)$.

### Method 1: Shortcut, $f$ is homogeneous of degree 1
1. **(A) true:** on the axes, $u(x,0) = x$, $u(0,y) = 0$, $v(x,0) = 0$, $v(0,y) = y$. So $u_x = 1$, $u_y = 0$, $v_x = 0$, $v_y = 1$ at the origin.
2. **(C) true:** both formulas give $f(ta, tb) = t\,f(a,b)$, also at $t = 0$. A linear function of $t$ is differentiable.
3. **(D) false:** if $f$ were differentiable at $0$, its derivative would be the matrix of partials, the identity, so $f(x,y) = (x,y) + o(|(x,y)|)$. But on the line $x = y = t$, $f(t,t) = (-t, -t)$, which differs from $(t,t)$ by $2\sqrt2|t|$, not $o(|t|)$.
4. **(B) false:** for $x \ne 0$ or $y \ne 0$, $u_x$ is homogeneous of degree 0, so it is constant on rays but differs between rays: at points $(0, y)$ it equals $-3$, on the $x$-axis it equals $1$. So $u_x$ has no limit at $0$. **Answer: (A), (C).**

### Method 2: Complex form
1. With $z = x + iy$: $x^3 - 3xy^2 = \operatorname{Re} z^3$ and $y^3 - 3x^2y = -\operatorname{Im} z^3$, so $u + iv = \bar z^3/|z|^2 = \bar z^2/z$.
2. On the ray $z = re^{i\theta}$ this is $r e^{-3i\theta}$: linear in $r$ along each ray (giving (C)) but the direction $e^{-3i\theta}$ is not a linear function of $e^{i\theta}$, so no single linear map fits all rays (giving (D) false).

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols('x y', real=True)
u = (x**3 - 3*x*y**2)/(x**2 + y**2)
ux = sp.diff(u, x)
print(sp.simplify(ux.subs(x, 0)), sp.simplify(ux.subs(y, 0)))   # -3 on the y-axis, 1 on the x-axis
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Differentiable function (several variables)](https://en.wikipedia.org/wiki/Differentiable_function)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf)

## Q4 | msq | Group theory · Sylow subgroups of $S_{17}$ | a;b;c | m=4 part=A
Let $G$ be a Sylow 2-subgroup and $H$ a Sylow 7-subgroup of the symmetric group $S_{17}$. Which statements are true?
- $|G| = 2^{15}$.
- $H$ is abelian.
- $G$ has a subgroup isomorphic to $\mathbb{Z}/8\mathbb{Z} \times \mathbb{Z}/8\mathbb{Z}$.
- Every $\sigma \in S_{17}$ of order 4 is a 4-cycle.

### Method 1: Shortcut, Legendre's formula and disjoint cycles
1. **(A) true:** the power of 2 in $17!$ is $\lfloor 17/2 \rfloor + \lfloor 17/4 \rfloor + \lfloor 17/8 \rfloor + \lfloor 17/16 \rfloor = 8 + 4 + 2 + 1 = 15$.
2. **(B) true:** the power of 7 in $17!$ is $\lfloor 17/7 \rfloor = 2$, so $|H| = 49 = 7^2$, and every group of order $p^2$ is abelian.
3. **(C) true:** the 8-cycles $(1\,2\cdots 8)$ and $(9\,10\cdots 16)$ move disjoint sets, so they commute and generate $\mathbb{Z}/8 \times \mathbb{Z}/8$, a 2-group of order 64. Every 2-subgroup lies in some Sylow 2-subgroup, and all Sylow 2-subgroups are conjugate, so $G$ contains a copy of it.
4. **(D) false:** $(1\,2\,3\,4)(5\,6)$ and $(1\,2\,3\,4)(5\,6\,7\,8)$ both have order $\operatorname{lcm} = 4$ but are not 4-cycles. **Answer: (A), (B), (C).**

### Check it by computer
```python
from sympy.combinatorics import Permutation
print(sum(17//2**k for k in range(1, 5)), 17//7)   # 15 and 2
print(Permutation([[0, 1, 2, 3], [4, 5]], size=17).order())   # 4
```

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Sylow theorems](https://en.wikipedia.org/wiki/Sylow_theorems)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf)

## Q5 | msq | Linear algebra · linear maps over $\mathbb{F}_p$ | b;d | m=4 part=A
Let $p \ge 3$ be prime, $V$ an $n$-dimensional vector space over $\mathbb{F}_p$ and $T: V \to V$ linear. Which statements are true?
- $T$ has an eigenvalue in $\mathbb{F}_p$.
- If $T^{p-1} = I$, then the minimal polynomial of $T$ has distinct roots in $\mathbb{F}_p$.
- If $T \ne I$ and $T^{p-1} = I$, then the characteristic polynomial of $T$ has distinct roots in $\mathbb{F}_p$.
- If $T^{p-1} = I$, then $T$ is diagonalisable over $\mathbb{F}_p$.

### Method 1: Shortcut, $x^{p-1} - 1$ splits into distinct linear factors over $\mathbb{F}_p$
1. By Fermat, every $a \in \mathbb{F}_p^\times$ is a root of $x^{p-1} - 1$, so $x^{p-1} - 1 = \prod_{a \ne 0}(x - a)$: $p - 1$ distinct roots, all in $\mathbb{F}_p$.
2. **(B) true:** if $T^{p-1} = I$, the minimal polynomial divides $x^{p-1} - 1$, so its roots are distinct and lie in $\mathbb{F}_p$.
3. **(D) true:** a minimal polynomial that is a product of distinct linear factors over the field means $T$ is diagonalisable over that field.
4. **(C) false:** $T = \operatorname{diag}(1, 1, 2)$ on $\mathbb{F}_p^3$ has $T \ne I$ and $T^{p-1} = I$, but its characteristic polynomial $(x-1)^2(x-2)$ has a repeated root. The minimal polynomial, not the characteristic one, is the one forced to be square-free.
5. **(A) false:** for $n = 2$, take the companion matrix of an irreducible quadratic, say $x^2 - c$ with $c$ a non-square mod $p$; it has no eigenvalue in $\mathbb{F}_p$. **Answer: (B), (D).**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
print(sp.factor(x**6 - 1, modulus=7))          # six distinct linear factors
print(sp.factor_list(x**2 - 3, modulus=7))     # 3 is not a square mod 7: irreducible
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Minimal polynomial (linear algebra)](https://en.wikipedia.org/wiki/Minimal_polynomial_(linear_algebra))
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf)

## Q6 | msq | Topology · completeness in $\mathbb{R}^3$ | b | m=4 part=A
Say $X \subseteq \mathbb{R}^3$ has property S if $X$ has at least two points and every Cauchy sequence in $X$ has a limit point in $X$. Which statements are true?
- Property S forces $X$ to be compact.
- Property S forces $X$ to be closed.
- If $X$ has property S and is closed under coordinate-wise addition, then $X$ is dense in $\mathbb{R}^3$.
- If $X$ has property S and $(a,b,c) \in X$ always gives $(a/2, b/2, c/2) \in X$, then $X$ is dense in $\mathbb{R}^3$.

### Method 1: Shortcut, property S means "complete", which in $\mathbb{R}^3$ means "closed"
1. A Cauchy sequence with a limit point converges to that point. So property S says $X$ is complete. A complete subset of a metric space is closed. **(B) true.**
2. **(A) false:** $X = \mathbb{R}^3$ is closed but not bounded, so not compact.
3. **(C) false:** $X = \mathbb{Z}^3$ is closed, has many points and is closed under addition, yet it is nowhere near dense.
4. **(D) false:** the $x$-axis $\{(t, 0, 0)\}$ is closed and closed under halving, but it is a line, not dense in $\mathbb{R}^3$. **Answer: (B) only.**

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Complete metric space](https://en.wikipedia.org/wiki/Complete_metric_space)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf)

## Q7 | msq | Real analysis · sign changes from vanishing moments | a;b | m=4 part=A
Let $f$ be continuous on $[0,1]$ with $\displaystyle\int_0^1 f(x)\,dx = \int_0^1 x f(x)\,dx = 0$. Which statements are true?
- $f$ must have a zero in $[0,1]$.
- $f$ has at least two zeros in $[0,1]$, counted with multiplicity.
- If $f \not\equiv 0$, then $f$ has exactly two zeros in $[0,1]$.
- $f \equiv 0$.

### Method 1: Shortcut, $\int_0^1 (x - c) f(x)\,dx = 0$ for every $c$
1. Subtracting $c$ times the first integral from the second gives $\int_0^1 (x - c) f = 0$ for every constant $c$.
2. If $f \equiv 0$ there is nothing to prove. Otherwise, $\int f = 0$ forces $f$ to take both signs, so it has a zero. **(A) true.**
3. Suppose $f$ changed sign only once, at $c$ (say $f \le 0$ on $[0,c]$ and $f \ge 0$ on $[c,1]$). Then $(x - c)f(x) \ge 0$ everywhere and is not identically zero, so $\int (x-c) f > 0$, a contradiction. So $f$ changes sign at least twice and has at least two distinct zeros. **(B) true.**
4. **(C) false:** the shifted Legendre polynomial $20x^3 - 30x^2 + 12x - 1$ satisfies both conditions and has three zeros in $(0,1)$.
5. **(D) false:** $6x^2 - 6x + 1$ satisfies both conditions and is not zero. **Answer: (A), (B).**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
for f in (6*x**2 - 6*x + 1, 20*x**3 - 30*x**2 + 12*x - 1):
    print(sp.integrate(f, (x, 0, 1)), sp.integrate(x*f, (x, 0, 1)), [sp.N(r, 4) for r in sp.real_roots(f)])
```

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Legendre polynomials (shifted)](https://en.wikipedia.org/wiki/Legendre_polynomials)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf)

## Q8 | msq | Ring theory · primes, ideals and subrings of $\mathbb{Q}$ | a | m=4 part=A
Which statements are true?
- In a finite commutative ring with unity, every prime ideal is maximal.
- A commutative ring with unity that has countably infinitely many ideals must itself be countable.
- If $R$ is a unique factorisation domain with field of fractions $K$, there is an irreducible $\alpha \in R$ and some $\beta \in K$ with $\beta^2 = \alpha$.
- Every subring $R$ (with unity) of $\mathbb{Q}$ with $\mathbb{Z} \subsetneq R \subsetneq \mathbb{Q}$ has infinitely many prime ideals.

### Method 1: Shortcut, one example or one theorem per option
1. **(A) true:** if $P$ is prime, $R/P$ is a finite integral domain, and a finite integral domain is a field (multiplication by a nonzero element is injective, hence onto). So $P$ is maximal.
2. **(B) false:** $\mathbb{R} \times \mathbb{Z}$ is uncountable, but its ideals are $I \times J$ with $I \in \{0, \mathbb{R}\}$ and $J = m\mathbb{Z}$, $m \ge 0$: countably infinitely many.
3. **(C) false:** a UFD is integrally closed. If $\beta \in K$ and $\beta^2 = \alpha \in R$, then $\beta$ is integral over $R$, so $\beta \in R$, and $\alpha = \beta \cdot \beta$ with $\beta$ not a unit (else $\alpha$ would be a unit). So $\alpha$ is not irreducible.
4. **(D) false:** $R = \mathbb{Z}_{(2)} = \{a/b : b \text{ odd}\}$ lies strictly between $\mathbb{Z}$ and $\mathbb{Q}$ ($1/3 \in R$, $1/2 \notin R$), and its only prime ideals are $0$ and $2R$. **Answer: (A) only.**

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Integrally closed domain](https://en.wikipedia.org/wiki/Integrally_closed_domain)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf)

## Q9 | msq | Field theory · extensions of equal degree | b;c | m=4 part=A
Which statements are true?
- Finite extensions $F_1, F_2$ of $\mathbb{Q}$ with $[F_1 : \mathbb{Q}] = [F_2 : \mathbb{Q}]$ are isomorphic.
- Finite extensions $F_1, F_2$ of $\mathbb{R}$ with $[F_1 : \mathbb{R}] = [F_2 : \mathbb{R}]$ are isomorphic.
- For a finite field $F$, finite extensions $F_1, F_2$ of $F$ with $[F_1 : F] = [F_2 : F]$ are isomorphic.
- Let $\omega$ be a primitive cube root of unity, $\sqrt[3]{2}$ the real cube root and $K = \mathbb{Q}(\omega, \sqrt[3]{2})$. If $F_1, F_2 \subseteq K$ are subfields with $[K : F_1] = [K : F_2] = 2$, then $F_1 = F_2$.

### Method 1: Shortcut, recall the classification over each base
1. **(A) false:** $\mathbb{Q}(\sqrt2)$ and $\mathbb{Q}(\sqrt3)$ both have degree 2, but $\mathbb{Q}(\sqrt3)$ contains no square root of 2 (if $(a + b\sqrt3)^2 = 2$ with $a, b$ rational, then $ab = 0$, and neither $a^2 = 2$ nor $3b^2 = 2$ has a rational solution), so they are not isomorphic.
2. **(B) true:** $\mathbb{C}$ is algebraically closed and $[\mathbb{C}:\mathbb{R}] = 2$, so every finite extension of $\mathbb{R}$ is $\mathbb{R}$ (degree 1) or $\mathbb{C}$ (degree 2), up to isomorphism.
3. **(C) true:** an extension of degree $n$ of a field with $q$ elements has $q^n$ elements, and a finite field is determined up to isomorphism by its size.
4. **(D) false:** $[K:\mathbb{Q}] = 6$ and the Galois group is $S_3$, with three subgroups of order 2. Their fixed fields $\mathbb{Q}(\sqrt[3]{2})$, $\mathbb{Q}(\omega\sqrt[3]{2})$, $\mathbb{Q}(\omega^2\sqrt[3]{2})$ are three different subfields of index 2 (only the first is inside $\mathbb{R}$). **Answer: (B), (C).**

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Splitting field of $x^3 - 2$](https://en.wikipedia.org/wiki/Splitting_field)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf)

## Q10 | msq | Topology · the algebraic numbers inside $\mathbb{C}$ | c | m=4 part=A
Let $X$ be the set of complex numbers that are roots of some monic polynomial with rational coefficients (the algebraic closure of $\mathbb{Q}$ in $\mathbb{C}$), with the subspace topology from $\mathbb{C}$. Which statements are true?
- $X$ is closed.
- $X$ is complete.
- $X$ is unbounded.
- $X$ is connected.

### Method 1: Shortcut, $X$ is countable and dense
1. $X$ is countable (countably many rational polynomials, each with finitely many roots) and dense (it contains $\mathbb{Q} + i\mathbb{Q}$).
2. **(A) false:** a closed dense set would be all of $\mathbb{C}$, which is uncountable.
3. **(B) false:** a complete subset of $\mathbb{C}$ is closed in $\mathbb{C}$; by step 2 it is not. (Concretely, the partial sums of $\sum 10^{-n!}$ are rational and converge to a transcendental number.)
4. **(C) true:** every integer is in $X$.
5. **(D) false:** the real part of an algebraic number $\alpha$ is $(\alpha + \bar\alpha)/2$, again algebraic. Pick a transcendental $c \in (0,1)$; then $\{\operatorname{Re} z < c\}$ and $\{\operatorname{Re} z > c\}$ split $X$ into two non-empty open pieces (one holds $0$, the other $1$). **Answer: (C) only.**

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Algebraic number](https://en.wikipedia.org/wiki/Algebraic_number)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf)

## Q11 | long | Group theory · automorphisms of the dihedral group | - | m=10 part=B note="In fact equality holds: every choice of images below gives an automorphism, so the group has exactly nφ(n) elements."
Let $n \ge 3$ and let $D_{2n}$ be the dihedral group with $2n$ elements. Show that $\operatorname{Aut}(D_{2n})$ has at most $n\varphi(n)$ elements, where $\varphi(n)$ counts the integers in $\{1, \dots, n\}$ coprime to $n$.

### Method 1: Shortcut, an automorphism is fixed by where it sends the two generators
1. Write $D_{2n} = \langle \sigma, \tau \mid \sigma^n = \tau^2 = 1,\ \tau\sigma\tau = \sigma^{-1}\rangle$. Its elements are the rotations $\sigma^i$ and the reflections $\tau\sigma^j$ ($0 \le i, j < n$).
2. Every reflection has order 2: $(\tau\sigma^j)^2 = \tau\sigma^j\tau\sigma^j = \sigma^{-j}\sigma^j = 1$. Since $n \ge 3$, the only elements of order $n$ are rotations, namely the generators $\sigma^i$ of $\langle\sigma\rangle$ with $\gcd(i, n) = 1$.
3. An automorphism $\Phi$ preserves orders, so $\Phi(\sigma) = \sigma^i$ with $\gcd(i,n) = 1$: at most $\varphi(n)$ choices. Then $\Phi(\langle\sigma\rangle) = \langle\sigma\rangle$.
4. $\Phi$ is onto, so $\Phi(\tau) \notin \langle\sigma\rangle$ (otherwise the image would sit inside $\langle\sigma\rangle$). So $\Phi(\tau)$ is one of the $n$ reflections $\tau\sigma^j$.
5. A homomorphism is determined by the images of generators. So there are at most $\varphi(n)\cdot n$ automorphisms. **Done.**

### Method 2: Why the bound is sharp
1. For $\gcd(i,n) = 1$ and any $j$, the pair $a = \sigma^i$, $b = \tau\sigma^j$ satisfies $a^n = b^2 = 1$ and $bab^{-1} = a^{-1}$, so $\sigma \mapsto a$, $\tau \mapsto b$ defines a homomorphism.
2. Its image contains $\langle a \rangle = \langle\sigma\rangle$ and a reflection, so it is all of $D_{2n}$; being onto a finite group of the same size, it is an automorphism. So $|\operatorname{Aut}(D_{2n})| = n\varphi(n)$ exactly (it is the group of maps $x \mapsto ix + j$ on $\mathbb{Z}/n$).

### Check it by computer
```python
from sympy import totient
def mul(a, b, n):                 # (i, s) stands for sigma^i tau^s, and tau sigma^j = sigma^(-j) tau
    (i, s), (j, t) = a, b
    return ((i + (-1)**s*j) % n, (s + t) % 2)
def count(n):
    G = [(i, s) for s in (0, 1) for i in range(n)]
    def pw(a, k):
        r = (0, 0)
        for _ in range(k): r = mul(r, a, n)
        return r
    good = 0
    for a in G:
        if pw(a, n) != (0, 0) or any(pw(a, k) == (0, 0) for k in range(1, n)): continue
        for b in G:
            if b == (0, 0) or pw(b, 2) != (0, 0) or mul(mul(b, a, n), b, n) != pw(a, n - 1): continue
            H, fr = {(0, 0)}, [(0, 0)]
            while fr:
                x = fr.pop()
                for g in (a, b):
                    y = mul(x, g, n)
                    if y not in H: H.add(y); fr.append(y)
            good += len(H) == 2*n
    return good
print([(n, count(n), n*totient(n)) for n in range(3, 9)])   # the two counts agree
```

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Dihedral group: automorphism group](https://en.wikipedia.org/wiki/Dihedral_group)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf)

## Q12 | long | Topology · $SL(2,\mathbb{R})$ acting on the upper half-plane | - | m=10 part=B
Give $SL(2,\mathbb{R})$ (real $2\times 2$ matrices of determinant 1) the subspace topology of $\mathbb{R}^4$, and let $f\begin{pmatrix} a & b\\ c & d\end{pmatrix} = \dfrac{ai + b}{ci + d}$.
(A) [4 marks] Show that $f$ maps $SL(2,\mathbb{R})$ onto the upper half-plane $H = \{z : \operatorname{Im} z > 0\}$.
(B) [6 marks] Assume (i) $f(M) = f(N)$ exactly when $M^{-1}N$ is orthogonal, and (ii) $f$ is an open map. Show that $f^{-1}(K)$ is compact for every compact $K \subseteq H$.

### Method 1: Shortcut, compute $\operatorname{Im} f$ and use finitely many compact pieces
1. **(A), into $H$.** $(c, d) \ne (0,0)$, so $ci + d \ne 0$. Multiplying by the conjugate, $f(M) = \dfrac{(ai + b)(d - ci)}{c^2 + d^2}$, whose imaginary part is $\dfrac{ad - bc}{c^2 + d^2} = \dfrac{1}{c^2 + d^2} > 0$.
2. **(A), onto.** Given $x + iy$ with $y > 0$, take $M = \begin{pmatrix} \sqrt y & x/\sqrt y \\ 0 & 1/\sqrt y\end{pmatrix}$, of determinant 1. Then $f(M) = (\sqrt y\, i + x/\sqrt y)\sqrt y = x + iy$.
3. **(B), closed.** $f$ is continuous and $K$ is closed in $H$, so $f^{-1}(K)$ is closed in $SL(2,\mathbb{R})$, which is closed in $\mathbb{R}^4$ (zero set of $ad - bc - 1$).
4. **(B), covering.** For each $z \in K$ pick $M_z$ with $f(M_z) = z$ and a compact neighbourhood $B_z$ of $M_z$ in $SL(2,\mathbb{R})$ (a closed ball intersected with $SL(2,\mathbb{R})$). By (ii), $f(\operatorname{int} B_z)$ is open and contains $z$. Finitely many of these cover $K$: say for $z_1, \dots, z_m$.
5. **(B), bounded.** Let $N \in f^{-1}(K)$. Then $f(N) = f(M)$ for some $M \in B_{z_j}$, and by (i) $N = M\,(M^{-1}N) \in B_{z_j}\cdot SO(2)$. ($M^{-1}N$ is orthogonal with determinant 1.) So $f^{-1}(K) \subseteq \bigcup_j B_{z_j}\,SO(2)$.
6. Each $B_{z_j}\,SO(2)$ is the image of the compact set $B_{z_j} \times SO(2)$ under continuous matrix multiplication, hence compact. A closed subset of a finite union of compact sets is compact. **Done.**

### Method 2: Direct bounds on the entries
1. On $K$, $\operatorname{Im} z \ge \delta > 0$ and $|z| \le R$. If $f(M) = z \in K$, step 1 gives $c^2 + d^2 = 1/\operatorname{Im} z \le 1/\delta$.
2. Also $|ai + b| = |z|\,|ci + d|$, so $a^2 + b^2 \le R^2/\delta$. So every entry of $M$ is bounded, and $f^{-1}(K)$ is closed and bounded in $\mathbb{R}^4$, hence compact by Heine–Borel. (This route does not even need (i) and (ii).)

### Check it by computer
```python
import sympy as sp
a, b, c, d = sp.symbols('a b c d', real=True)
z = (a*sp.I + b)/(c*sp.I + d)
print(sp.simplify(sp.im(sp.expand_complex(z))))   # (a*d - b*c)/(c**2 + d**2)
```

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Möbius transformations and the upper half-plane](https://en.wikipedia.org/wiki/Upper_half-plane)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf)

## Q13 | long | Group theory · conjugation action on three subgroups | - | m=10 part=B
Let $G$ be a finite group of odd order and $d$ a divisor of $|G|$ with $1 < d < |G|$. Suppose $G$ has exactly three subgroups $H_1, H_2, H_3$ of order $d$, and $H_1$ is not normal. Let $N_i$ be the normaliser of $H_i$, $S = \{H_1, H_2, H_3\}$, and for $g \in G$ let $s_g$ be the number of $H \in S$ with $gHg^{-1} = H$.
(A) [4 marks] Show $\sum_{g \in G} s_g = |N_1| + |N_2| + |N_3|$.
(B) [6 marks] Show $G \ne N_1 \cup N_2 \cup N_3$.

### Method 1: Shortcut, count fixed points two ways (Burnside)
1. **(A)** Count the pairs $(g, H)$ with $g \in G$, $H \in S$ and $gHg^{-1} = H$. Grouping by $g$ gives $\sum_g s_g$. Grouping by $H = H_i$, the $g$ that fix $H_i$ form $N_i$, giving $|N_1| + |N_2| + |N_3|$.
2. **(B), the action is transitive.** A conjugate of $H_1$ is again a subgroup of order $d$, so $G$ permutes $S$ by conjugation. The orbit of $H_1$ has size $[G : N_1]$, which divides the odd number $|G|$, and is more than 1 because $H_1$ is not normal. An orbit inside a 3-element set of odd size bigger than 1 has size 3. So $G$ acts transitively and $|N_i| = |G|/3$ for each $i$.
3. By (A), $\sum_g s_g = 3 \cdot |G|/3 = |G|$, so the average of $s_g$ is exactly 1.
4. If $G = N_1 \cup N_2 \cup N_3$, every $g$ lies in some $N_i$, i.e. $s_g \ge 1$ for all $g$. With average 1, that forces $s_g = 1$ for every $g$. But the identity fixes all three subgroups: $s_e = 3$. Contradiction. **Done.**

### Method 2: Counting the union directly
1. The three normalisers each have $|G|/3$ elements and all contain $e$, so $|N_1 \cup N_2 \cup N_3| \le 3 \cdot \tfrac{|G|}{3} - 2 = |G| - 2 < |G|$.
2. This is the same idea as Method 1 (three subgroups of index 3 always overlap at least in the identity), stated as a count instead of an average.

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Burnside's lemma](https://en.wikipedia.org/wiki/Burnside%27s_lemma)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf)

## Q14 | long | Ring theory · ideals in $\mathbb{Z}^X$ and factoring over a quadratic field | - | m=10 part=B
(A) [5 marks] Let $X$ be a non-empty finite set and $R$ the ring of $\mathbb{Z}$-valued functions on $X$ (pointwise operations). Let $S \subseteq R$ be an additive subgroup with $1_R \notin S$ and $ss' \in S$ for all $s, s' \in S$. Show there are $x \in X$ and a prime $p$ with $p \mid f(x)$ for every $f \in S$.
(B) [5 marks] Let $K \subseteq \mathbb{C}$ be a field with $[K : \mathbb{Q}] = 2$ and $P \in \mathbb{Q}[x]$ irreducible over $\mathbb{Q}$. Show that in $K[x]$, $P$ is either irreducible or a product of two irreducible polynomials.

### Method 1: Shortcut, (A) by a vanishing product, (B) by the tower law
1. **(A)** For each $x$, $Y_x = \{f(x) : f \in S\}$ is a subgroup of $\mathbb{Z}$, so $Y_x = m_x\mathbb{Z}$ for some $m_x \ge 0$. If some $m_x \ne 1$, any prime $p$ dividing $m_x$ (any prime at all if $m_x = 0$) works for that $x$.
2. Otherwise for every $x$ there is $f_x \in S$ with $f_x(x) = 1$. Then $\prod_{x \in X}(1 - f_x) = 0$ in $R$, since at the point $x$ the factor $1 - f_x$ vanishes. Expanding, $1 = \sum_x f_x - \sum_{x<y} f_xf_y + \cdots$, and every term on the right lies in $S$ (closed under products and sums). So $1 \in S$: contradiction. **(A) done.**
3. **(B)** Let $n = \deg P$, $\alpha$ a root of $P$, and $g$ the minimal polynomial of $\alpha$ over $K$. By the tower law, $[K(\alpha):\mathbb{Q}] = [K(\alpha):K]\cdot 2 = [K(\alpha):\mathbb{Q}(\alpha)]\cdot n$.
4. $K = \mathbb{Q}(\beta)$ with $\beta$ of degree 2, so $[K(\alpha) : \mathbb{Q}(\alpha)] \in \{1, 2\}$. Hence $\deg g = [K(\alpha):K]$ is $n/2$ or $n$.
5. Every irreducible factor of $P$ in $K[x]$ is the minimal polynomial of one of its roots, so has degree $n$ or $n/2$. The degrees add up to $n$, so either $P$ itself is irreducible, or it is a product of exactly two irreducible factors of degree $n/2$. **(B) done.**

### Method 2: (B) by Galois conjugation
1. Write $K = \mathbb{Q}(\sqrt D)$ and take $P$ monic. Let $g \in K[x]$ be a monic irreducible factor of $P$, and $\bar g$ its conjugate (apply $\sqrt D \mapsto -\sqrt D$ to the coefficients). Conjugation fixes $P$, so $\bar g$ is also a monic irreducible factor of $P$.
2. If $\bar g = g$, then $g \in \mathbb{Q}[x]$ divides $P$, so $g = P$ and $P$ is irreducible over $K$. If $\bar g \ne g$, they are distinct monic irreducibles, so $g\bar g$ divides $P$; but $g\bar g$ is fixed by conjugation, so lies in $\mathbb{Q}[x]$, and irreducibility of $P$ over $\mathbb{Q}$ gives $P = g\bar g$: two irreducible factors.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
print(sp.factor(x**4 - 2, extension=sp.sqrt(2)))    # two quadratics over Q(sqrt 2)
print(sp.factor(x**3 - 2, extension=sp.sqrt(2)))    # odd degree stays irreducible
```

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Degree of a field extension (tower law)](https://en.wikipedia.org/wiki/Degree_of_a_field_extension)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf)

## Q15 | long | Complex analysis · residues of a rational function sum to zero | - | m=10 part=B
Let $A, B \in \mathbb{C}[X]$ be non-zero with $0 \le \deg A \le \deg B - 2$ and no common root, and let $\alpha_1, \dots, \alpha_k$ be the roots of $B$, each simple. Show that $\displaystyle\sum_{j=1}^{k} \frac{A(\alpha_j)}{B'(\alpha_j)} = 0$.

### Method 1: Shortcut, partial fractions, then let $X \to \infty$
1. Since the roots are simple, $k = \deg B$ and $B = c\prod_j (X - \alpha_j)$. As $\deg A < \deg B$, partial fractions give $\dfrac{A}{B} = \sum_j \dfrac{c_j}{X - \alpha_j}$.
2. Multiply by $X - \alpha_j$ and let $X \to \alpha_j$: $c_j = \lim \dfrac{A(X)(X - \alpha_j)}{B(X) - B(\alpha_j)} = \dfrac{A(\alpha_j)}{B'(\alpha_j)}$.
3. Multiply the identity by $X$: $\dfrac{XA(X)}{B(X)} = \sum_j c_j\dfrac{X}{X - \alpha_j}$. As $X \to \infty$, the left side tends to $0$ (its numerator has degree at most $\deg B - 1$), and the right side tends to $\sum_j c_j$.
4. So $\sum_j A(\alpha_j)/B'(\alpha_j) = 0$. **Done.**

### Method 2: A contour integral
1. The poles of $A/B$ are the $\alpha_j$, with residues $A(\alpha_j)/B'(\alpha_j)$. For $R$ larger than every $|\alpha_j|$, $\dfrac{1}{2\pi i}\oint_{|z| = R}\dfrac{A}{B}\,dz = \sum_j \dfrac{A(\alpha_j)}{B'(\alpha_j)}$ by the residue theorem; this does not depend on $R$.
2. Since $\deg B - \deg A \ge 2$, $|A/B| \le C/R^2$ on $|z| = R$ for large $R$, so the integral is at most $2\pi R \cdot C/R^2 \to 0$. A constant that tends to 0 is 0.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(1)
B = np.poly(rng.normal(size=6) + 1j*rng.normal(size=6)); A = rng.normal(size=4)   # deg A = 3, deg B = 6
r = np.roots(B)
print(abs(sum(np.polyval(A, a)/np.polyval(np.polyder(B), a) for a in r)))         # tiny: rounding error only
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Residue theorem](https://en.wikipedia.org/wiki/Residue_theorem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf)

## Q16 | long | Real analysis · continuity on the rationals and Fekete's lemma | - | m=10 part=B note="(A) is true: f must be constant."
(A) [3 marks] Let $f: \mathbb{R} \to \mathbb{R}$ be continuous with $f(r) = f(r + \tfrac1n)$ for every $r \in \mathbb{Q}$ and every positive integer $n$. Prove or disprove: $f$ is constant.
(B) [7 marks] Let $a_n \ge 0$ ($n \ge 1$) satisfy $a_{m+n} \le a_m + a_n$ for all $m, n$. Show that $\displaystyle\lim_{n\to\infty}\frac{a_n}{n} = \inf\left\{\frac{a_n}{n} : n \ge 1\right\}$.

### Method 1: Shortcut, (A) by stepping in units of $1/n$, (B) by division with remainder
1. **(A)** Fix a rational $q = m/n$ with $m \ge 0$, $n \ge 1$. Applying the rule $m$ times, $f(0) = f(\tfrac1n) = f(\tfrac2n) = \dots = f(\tfrac mn)$. If $m < 0$, the same chain starting at $q$ reaches $0$: $f(q) = f(q + \tfrac{|m|}{n}) = f(0)$. So $f$ equals $f(0)$ on $\mathbb{Q}$.
2. $\mathbb{Q}$ is dense and $f$ is continuous, so $f(x) = \lim f(q_k) = f(0)$ for every real $x$ (take rationals $q_k \to x$). **(A) is true.**
3. **(B)** Let $L = \inf_n a_n/n \ge 0$; clearly $\liminf a_n/n \ge L$. Fix $m$ and write any $n > m$ as $n = qm + r$ with $0 \le r < m$. Subadditivity gives $a_n \le q\,a_m + a_r$ (with $a_0 := 0$).
4. Divide by $n$: $\dfrac{a_n}{n} \le \dfrac{qm}{n}\cdot\dfrac{a_m}{m} + \dfrac{\max_{r<m} a_r}{n}$. As $n \to \infty$, $qm/n \to 1$ and the last term $\to 0$, so $\limsup a_n/n \le a_m/m$.
5. This holds for every $m$, so $\limsup a_n/n \le L \le \liminf a_n/n$. Hence the limit exists and equals $L$. **Done.**

### Method 2: (B) with an $\varepsilon$
1. Given $\varepsilon > 0$ choose $m$ with $a_m/m < L + \varepsilon$. By step 4, $a_n/n < L + 2\varepsilon$ for all large $n$, while always $a_n/n \ge L$.
2. So $|a_n/n - L| < 2\varepsilon$ eventually. (Non-negativity is used only to make $L$ finite.)

### Check it by computer
```python
import math
a = lambda n: 0.7*n + math.sqrt(n)        # subadditive: sqrt(m+n) <= sqrt(m) + sqrt(n)
print([round(a(n)/n, 4) for n in (10, 1000, 10**5, 10**7)])   # falls towards the infimum 0.7
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Subadditivity (Fekete's lemma)](https://en.wikipedia.org/wiki/Subadditivity)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf)

## Q17 | long | Linear algebra · counting subspaces over $\mathbb{F}_p$ | - | m=10 part=B note="The count is (p^n − 1)(p^n − p) / ((p^2 − 1)(p^2 − p)), the Gaussian binomial coefficient [n choose 2] at q = p."
Let $p$ be prime, $n \ge 2$, and $V$ an $n$-dimensional vector space over $\mathbb{F}_p$. Find, with proof, the number of 2-dimensional subspaces of $V$.

### Method 1: Shortcut, count ordered bases two ways
1. Count ordered pairs $(u, w)$ of linearly independent vectors in $V$. There are $p^n - 1$ choices of $u \ne 0$, and then $w$ must avoid the line $\mathbb{F}_p u$, which has $p$ elements: $p^n - p$ choices. Total $(p^n - 1)(p^n - p)$.
2. Each such pair spans exactly one 2-dimensional subspace $W$, and each $W \cong \mathbb{F}_p^2$ has $(p^2 - 1)(p^2 - p)$ ordered bases, by the same count with $n = 2$.
3. So the number of 2-dimensional subspaces is $\dfrac{(p^n - 1)(p^n - p)}{(p^2 - 1)(p^2 - p)} = \dfrac{(p^n - 1)(p^{n-1} - 1)}{(p^2 - 1)(p - 1)}$. **Answer.**

### Method 2: Group action
1. $GL(V)$ acts transitively on the 2-dimensional subspaces (any basis extends to a basis of $V$). The number of subspaces is $|GL_n(\mathbb{F}_p)|/|\operatorname{Stab}(W_0)|$ for $W_0 = \langle e_1, e_2\rangle$.
2. The stabiliser is the block upper-triangular group $\begin{pmatrix} A & * \\ 0 & D\end{pmatrix}$ with $A \in GL_2$, $D \in GL_{n-2}$ and $*$ any $2 \times (n-2)$ matrix. Dividing the orders gives the same formula; for example $n = 3$ gives $p^2 + p + 1$, the number of lines in the projective plane over $\mathbb{F}_p$ (dual to its points).

### Check it by computer
```python
import itertools
def count(p, n):
    vecs = [v for v in itertools.product(range(p), repeat=n) if any(v)]
    subs = set()
    for u in vecs:
        for w in vecs:
            S = frozenset(tuple((a*x + b*y) % p for x, y in zip(u, w)) for a in range(p) for b in range(p))
            if len(S) == p*p: subs.add(S)
    return len(subs)
for p, n in [(2, 3), (2, 4), (3, 3), (5, 3)]:
    print(p, n, count(p, n), (p**n - 1)*(p**n - p)//((p**2 - 1)*(p**2 - p)))   # the two counts agree
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Gaussian binomial coefficient](https://en.wikipedia.org/wiki/Gaussian_binomial_coefficient)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf)

## Q18 | long | Ring theory · polynomials as functions on $\mathbb{N}\times\mathbb{N}$ | - | m=10 part=B
Let $R$ be the ring of all real-valued functions on $\mathbb{N} \times \mathbb{N}$ (pointwise operations). Show that $R$ contains a subring isomorphic to $\mathbb{R}[X, Y]$.

### Method 1: Shortcut, evaluate polynomials at lattice points
1. Define $\Phi: \mathbb{R}[X, Y] \to R$ by $\Phi(P)(m, n) = P(m, n)$. Evaluation respects sums and products, and sends $1$ to the constant function $1$, so $\Phi$ is a ring homomorphism. Its image is a subring of $R$.
2. It is enough to show $\Phi$ is injective, i.e. a polynomial vanishing at every $(m, n) \in \mathbb{N}^2$ is zero.
3. Write $P = \sum_k c_k(X)\,Y^k$ with $c_k \in \mathbb{R}[X]$. For fixed $m \in \mathbb{N}$, the one-variable polynomial $P(m, Y)$ has infinitely many roots $Y = 0, 1, 2, \dots$, so all its coefficients vanish: $c_k(m) = 0$ for every $k$.
4. So each $c_k$ has infinitely many roots $m \in \mathbb{N}$, hence $c_k = 0$, and $P = 0$. Thus $\Phi$ is an isomorphism onto its image. **Done.**

### Method 2: The same idea in other words
1. The image is the subring generated by the constants and the two coordinate functions $x(m,n) = m$ and $y(m,n) = n$.
2. These two functions are algebraically independent over $\mathbb{R}$ (no nonzero polynomial relation holds between them, by steps 3 and 4), which is exactly what it means for the subring they generate to be a polynomial ring in two variables.

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Polynomial ring](https://en.wikipedia.org/wiki/Polynomial_ring)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf)

## Q19 | long | Topology · eigenvalues of a compact set of matrices | - | m=10 part=B
Identify $M_n(\mathbb{R})$ with $\mathbb{R}^{n^2}$. Let $X \subseteq M_n(\mathbb{R})$ be compact and $S \subseteq \mathbb{C}$ the set of all eigenvalues of all matrices in $X$. Show that $S$ is compact.

### Method 1: Shortcut, bounded by the entries, closed by continuity of the determinant
1. **Bounded.** $X$ is bounded, so $|a_{ij}| \le C$ for all entries of all $A \in X$. If $Av = \lambda v$ with $v \ne 0$, scale $v$ so that its largest coordinate has $|v_i| = 1$. Then $|\lambda| = |\lambda v_i| = |\sum_j a_{ij}v_j| \le nC$. So $S$ lies in the disc $|z| \le nC$.
2. **Closed.** Let $\lambda_k \in S$ with $\lambda_k \to \lambda$, where $\lambda_k$ is an eigenvalue of $A_k \in X$. By compactness of $X$, a subsequence $A_{k_j} \to A \in X$.
3. $\det(A_{k_j} - \lambda_{k_j}I) = 0$, and $(B, z) \mapsto \det(B - zI)$ is a polynomial, hence continuous. Letting $j \to \infty$, $\det(A - \lambda I) = 0$, so $\lambda$ is an eigenvalue of $A \in X$, i.e. $\lambda \in S$.
4. Closed and bounded in $\mathbb{C}$, so $S$ is compact by Heine–Borel. **Done.**

### Method 2: $S$ as a continuous image
1. Let $Z = \{(A, z) \in X \times \mathbb{C} : |z| \le nC,\ \det(A - zI) = 0\}$. It is a closed subset of the compact set $X \times \{|z| \le nC\}$, so it is compact.
2. $S$ is the image of $Z$ under the continuous projection $(A, z) \mapsto z$ (by step 1, no eigenvalue is left out), and a continuous image of a compact set is compact.

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf)

## Q20 | long | Real analysis · a contraction that inverts $x + x^2$ | - | m=10 part=B note="The fixed point is ψ(y) = (−1 + √(1 + 4y))/2 − y. With the sup metric alone, C¹ functions are not complete; the iteration converges in C([−ε, ε]), and the limit is automatically C¹ because it solves a quadratic, so the conclusion stands."
Fix $0 < \lambda < 1$ and choose $\varepsilon > 0$ with $\varepsilon + \tfrac{\lambda^2}{4} \le \tfrac{\lambda}{2}$. Let $X = \{\psi \in C^1([-\varepsilon, \varepsilon]) : |y + \psi(y)| \le \tfrac{\lambda}{2} \text{ for all } y\}$ with the supremum metric $d(\psi_1, \psi_2) = \sup|\psi_1 - \psi_2|$, and define $(A\psi)(y) = -(y + \psi(y))^2$.
(A) [1 mark] Show $A$ maps $X$ into $X$.
(B) [2 marks] Show that if $A\psi = \psi$, then $x = y + \psi(y)$ is an inverse of $y = x + x^2$ near the origin.
(C) [2 marks] Show $d(A\psi_1, A\psi_2) \le \lambda\, d(\psi_1, \psi_2)$.
(D) [4 marks] For $\phi \in X$, show $(A^n\phi)_{n \ge 1}$ is Cauchy and has a limit (you may use that $X$ is complete).
(E) [1 mark] Show some $\psi \in X$ has $A\psi = \psi$.

### Method 1: Shortcut, the Banach fixed-point theorem step by step
1. **(A)** $A\psi$ is $C^1$ (a square of a $C^1$ function), and $|y + A\psi(y)| \le |y| + (y + \psi(y))^2 \le \varepsilon + \tfrac{\lambda^2}{4} \le \tfrac{\lambda}{2}$.
2. **(B)** Put $h(y) = y + \psi(y)$ and $g(x) = x + x^2$. From $\psi = -(y + \psi)^2$ we get $\psi(y) = -h(y)^2$, so $y = h(y) - \psi(y) = h(y) + h(y)^2 = g(h(y))$. Also $|h| \le \lambda/2 < \tfrac12$, and $g' = 1 + 2x > 0$ on $(-\tfrac12, \tfrac12)$, so $g$ is injective there. Hence $h$ is the inverse of $g$ (restricted to $(-\tfrac12,\tfrac12)$) on $[-\varepsilon, \varepsilon]$; and $\psi(0) = -\psi(0)^2$ with $|\psi(0)| < 1$ gives $h(0) = 0$.
3. **(C)** $|A\psi_1 - A\psi_2| = |(y + \psi_1)^2 - (y + \psi_2)^2| = |\psi_1 - \psi_2|\cdot|(y + \psi_1) + (y + \psi_2)| \le |\psi_1 - \psi_2|\cdot\lambda$. Take the supremum.
4. **(D)** By (C), $d(A^{k+1}\phi, A^k\phi) \le \lambda^k d(A\phi, \phi)$. For $m > n$, the triangle inequality gives $d(A^m\phi, A^n\phi) \le \sum_{k=n}^{m-1}\lambda^k d(A\phi, \phi) \le \dfrac{\lambda^n}{1 - \lambda}\,d(A\phi, \phi) \to 0$. So the sequence is Cauchy, and has a limit $\psi \in X$.
5. **(E)** $A$ is $\lambda$-Lipschitz, hence continuous, so $A\psi = \lim A(A^n\phi) = \lim A^{n+1}\phi = \psi$. (It is the only fixed point: two fixed points satisfy $d \le \lambda d$, so $d = 0$.) **Done.**

### Method 2: Solve it outright
1. $x + x^2 = y$ gives $x = \dfrac{-1 + \sqrt{1 + 4y}}{2}$ (the root near $0$), so the fixed point is $\psi(y) = \dfrac{-1 + \sqrt{1+4y}}{2} - y$, which is smooth on $|y| \le \varepsilon < \tfrac14$.
2. This also settles the gap in (D): uniform limits of $C^1$ functions need not be $C^1$, but the iteration converges in the complete space $C([-\varepsilon, \varepsilon])$, and the limit, solving $\psi = -(y + \psi)^2$, is this smooth function.

### Check it by computer
```python
import numpy as np
lam = 0.5; eps = lam/2 - lam**2/4
y = np.linspace(-eps, eps, 2001); psi = np.zeros_like(y)
for n in range(40):
    psi = -(y + psi)**2                                   # apply A
exact = (-1 + np.sqrt(1 + 4*y))/2 - y
print(np.abs(psi - exact).max(), np.abs(y + psi).max() <= lam/2)   # about 1e-14, True
```

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Banach fixed-point theorem](https://en.wikipedia.org/wiki/Banach_fixed-point_theorem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2024-solutions.pdf)
