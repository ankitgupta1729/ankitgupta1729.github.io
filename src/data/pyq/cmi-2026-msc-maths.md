---
id: cmi-2026-msc-maths
exam: cmi
year: 2026
subject: Mathematics (M.Sc./Ph.D.)
title: CMI 2026, M.Sc./Ph.D. Mathematics entrance
paper: https://www.cmi.ac.in/admissions/sample-qp/pgmath2026.pdf
source: official
status: verified
key: Checked against CMI's own solutions (https://www.cmi.ac.in/admissions/sample-qp/pgmath2026-solutions.pdf); every Part A answer and every final result in Part B agrees with them (a few small gaps in the wording are explained in notes).
marking: 3 hours. Part A has 10 questions at 4 marks each; each has one or more right options, and a question scores only if you mark all the right ones and no wrong one (no partial credit, no negative marks). Part A is a screening test with a cut-off of at most 20 out of 40. Part B has 10 long questions at 10 marks each, of which you answer any 6; to be called for the Ph.D. interview you need at least 15 marks from the starred questions 17 to 20.
notes: Exam held on 2 May 2026. Questions are restated in our own words; open the official paper for the exact wording. CMI advises spending at least 90 minutes on Part B. The long answers here are model solutions written by us; CMI's own solutions are linked above.
---

## Q1 | msq | Real analysis · totally bounded sets | a;b;d | m=4 part=A
Let $X$ be a metric space. Call $A \subseteq X$ totally bounded if for every $\varepsilon > 0$ there are finitely many points $a_1, \dots, a_n \in A$ such that the open balls $B(a_i, \varepsilon)$ cover $A$. Which statements are true?
- Every bounded subset of $\mathbb{R}^n$ is totally bounded.
- If every sequence in $X$ has a Cauchy subsequence, then $X$ is totally bounded.
- If $f: X \to Y$ is continuous and $A \subseteq X$ is bounded, then $f(A)$ is bounded in $Y$.
- If $f: X \to Y$ is uniformly continuous and $A \subseteq X$ is totally bounded, then $f(A)$ is totally bounded in $Y$.

### Method 1: Shortcut, total boundedness means "finite $\varepsilon$-nets", and uniform continuity carries nets
1. **(a) True.** A bounded set $A \subseteq \mathbb{R}^n$ sits inside a cube. Cut the cube into small cubes of side less than $\varepsilon/\sqrt{n}$; finitely many of them meet $A$. Pick one point of $A$ in each such small cube: the $\varepsilon$-balls round these points cover $A$.
2. **(b) True.** Suppose $X$ is not totally bounded: some $\varepsilon$ has no finite net. Pick $x_1$; since $B(x_1,\varepsilon) \ne X$ pick $x_2$ outside it; then $x_3$ outside both balls, and so on. Any two terms are at distance at least $\varepsilon$, so no subsequence is Cauchy. This contradicts the hypothesis.
3. **(c) False.** Take $X = (0,1)$, $Y = \mathbb{R}$, $f(x) = 1/x$, $A = X$. $A$ is bounded, $f$ is continuous, but $f(A) = (1,\infty)$ is unbounded.
4. **(d) True.** Given $\varepsilon$, uniform continuity gives $\delta$ with $d(x,y) < \delta \Rightarrow d(f(x),f(y)) < \varepsilon$. Take a finite $\delta$-net $a_1,\dots,a_n$ of $A$. Every $f(a)$ is within $\varepsilon$ of some $f(a_i)$, so $f(a_1),\dots,f(a_n)$ is an $\varepsilon$-net of $f(A)$. **Answer: (a), (b), (d).**

### Method 2: Why (c) is the trap
1. "Bounded" is not a topological property: the bounded interval $(0,1)$ is homeomorphic to all of $\mathbb{R}$ (for example by $x \mapsto \tan(\pi(x - \tfrac12))$).
2. Continuity sees only the topology, so it cannot keep boundedness. Uniform continuity sees distances, which is why (d) works and (c) does not.

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Totally bounded space](https://en.wikipedia.org/wiki/Totally_bounded_space)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2026-solutions.pdf)

## Q2 | msq | Linear algebra · projections | a;c;d | m=4 part=A note="CMI's key counts (a) as true; a trace makes sense only in finite dimension, so read V as finite-dimensional there."
Let $V$ be a complex vector space. A linear map $P: V \to V$ is a projection if $P^2 = P$. Which statements are true?
- For every projection $P$, $\operatorname{rank}(P) = \operatorname{trace}(P)$.
- For every projection $P$, $0$ is an eigenvalue of $P$.
- If a linear map $T$ on $V$ commutes with every projection, then every nonzero $v \in V$ is an eigenvector of $T$.
- If a linear map $T$ on $V$ commutes with every projection, then $T$ is a scalar multiple of the identity.

### Method 1: Shortcut, a projection is "identity on its image, zero on its kernel"
1. **(a) True.** $V = \operatorname{im} P \oplus \ker P$, with $P = 1$ on the image and $0$ on the kernel. In a basis adapted to this splitting $P$ is diagonal with $r$ ones and the rest zeros, where $r = \operatorname{rank} P$. So $\operatorname{trace} P = r$.
2. **(b) False.** The identity $I$ is a projection ($I^2 = I$), and $0$ is not an eigenvalue of $I$ (when $V \ne 0$).
3. **(c) True.** Fix $v \ne 0$ and let $P$ be a projection with image the line $\mathbb{C}v$ (choose any complement $W$ of $\mathbb{C}v$ and project along $W$). Then $Tv = TPv = PTv \in \operatorname{im} P = \mathbb{C}v$, so $Tv = \lambda v$.
4. **(d) True.** By (c) every nonzero vector is an eigenvector. If $v, w$ are independent with $Tv = \lambda v$, $Tw = \mu w$, $T(v+w) = \nu(v+w)$, then $\lambda v + \mu w = \nu v + \nu w$, so $\lambda = \nu = \mu$. Hence all eigenvalues are equal and $T = \lambda I$. **Answer: (a), (c), (d).**

### Method 2: Check (a) on an example
1. $P = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$ satisfies $P^2 = P$. It is not symmetric, so it is an oblique projection.
2. Its rank is 1 and its trace is $1 + 0 = 1$. The formula does not need the projection to be orthogonal.

### Check it by computer
```python
import numpy as np
P = np.array([[1, 1], [0, 0]])
print((P @ P == P).all(), np.linalg.matrix_rank(P), np.trace(P))   # True 1 1
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Projection (linear algebra)](https://en.wikipedia.org/wiki/Projection_(linear_algebra))
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2026-solutions.pdf)

## Q3 | msq | Multivariable calculus · continuity and partial derivatives | c;d | m=4 part=A
Let $f: \mathbb{R}^2 \setminus \{(0,0)\} \to \mathbb{R}$ be $f(x,y) = \dfrac{xy}{x^2 + xy + y^2}$. Which statements are true?
- $f$ is differentiable everywhere on its domain and extends to a differentiable function on all of $\mathbb{R}^2$.
- $f$ is differentiable everywhere on its domain, and extends continuously but not differentiably to $\mathbb{R}^2$.
- $f$ is differentiable everywhere on its domain but does not extend continuously to $\mathbb{R}^2$.
- $f$ is differentiable everywhere on its domain and extends to a function $g$ on $\mathbb{R}^2$ whose two partial derivatives at $(0,0)$ both exist.

### Method 1: Shortcut, compare two lines through the origin
1. The denominator $x^2 + xy + y^2 = (x + y/2)^2 + \tfrac34 y^2$ is positive away from the origin, so $f$ is a quotient of polynomials with a nonzero denominator there: differentiable on its whole domain.
2. On the line $y = x$: $f(x,x) = x^2/(3x^2) = 1/3$. On the line $y = 0$: $f(x,0) = 0$. Two different limits, so $f$ has no limit at the origin and no continuous extension. So (a) and (b) are false and (c) is true.
3. For (d), set $g(0,0) = 0$ and $g = f$ elsewhere. On both axes $g$ is identically $0$, so $\partial g/\partial x(0,0) = \partial g/\partial y(0,0) = 0$. Both exist. **Answer: (c), (d).**

### Method 2: Polar view
1. With $x = r\cos\theta$, $y = r\sin\theta$: $f = \dfrac{\cos\theta\sin\theta}{1 + \cos\theta\sin\theta} = \dfrac{\sin 2\theta}{2 + \sin 2\theta}$.
2. This depends only on $\theta$ and takes every value between $-1$ (at $\theta = -\pi/4$) and $1/3$ (at $\theta = \pi/4$) in every small disc, so no limit exists at $0$.
3. Partial derivatives only look along the axes ($\sin 2\theta = 0$), where $f = 0$. This is the classic example of partial derivatives existing at a point where the function is not even continuous.

### Check it by computer
```python
import numpy as np
f = lambda x, y: x*y/(x*x + x*y + y*y)
for t in [1e-2, 1e-4, 1e-6]:
    print(round(f(t, t), 6), f(t, 0.0), round(f(t, -t), 6))   # 1/3, 0, -1 on three lines
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Partial derivative](https://en.wikipedia.org/wiki/Partial_derivative)

## Q4 | msq | Algebra · finite fields | a;b;c | m=4 part=A
Let $F$ be a field with $2^{12}$ elements. Which statements are true?
- $F$ has exactly 6 subfields, counting $F$ itself.
- Every element of $F$ is a square: for each $x \in F$ there is $y \in F$ with $y^2 = x$.
- If $K, L$ are subfields of $F$ with $|K| = 8$ and $|L| = 64$, then $K \cup L$ is a subfield of $F$.
- $F$ has a subfield with 128 elements.

### Method 1: Shortcut, subfields of $\mathbb{F}_{p^n}$ are $\mathbb{F}_{p^d}$ for $d \mid n$, one for each $d$
1. The subfields of $\mathbb{F}_{2^{12}}$ are exactly one field $\mathbb{F}_{2^d}$ for each divisor $d$ of 12. The divisors are $1,2,3,4,6,12$: six of them, so **(a) is true**.
2. **(b) True.** In characteristic 2 the Frobenius map $y \mapsto y^2$ is a ring homomorphism ($(a+b)^2 = a^2 + b^2$). It is injective (a field map), hence onto because $F$ is finite.
3. **(c) True.** $|K| = 2^3$, $|L| = 2^6$, and $3 \mid 6$, so the unique subfield of order 8 lies inside $L$. Then $K \cup L = L$, a field.
4. **(d) False.** $128 = 2^7$ and $7 \nmid 12$. **Answer: (a), (b), (c).**

### Method 2: Why (d) fails by degrees
1. If $E \subseteq F$ with $|E| = 2^7$, then $F$ is a vector space over $E$, so $2^{12} = (2^7)^m$ for some $m$, i.e. $12 = 7m$. Impossible.
2. The same degree argument proves the "only if" half of the rule in step 1 of Method 1.

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Finite field: subfields](https://en.wikipedia.org/wiki/Finite_field)

## Q5 | msq | Group theory · Sylow theorems | a;b | m=4 part=A
Let $G$ be a finite group of order $p^2 q$, where $p < q$ are primes. Which statements are true?
- If $p$ is odd, $G$ has a normal Sylow $q$-subgroup.
- If $p$ is odd, $G$ has a normal abelian subgroup $N$ with $G/N$ abelian.
- If $p$ divides $q - 1$, $G$ has at least two Sylow $p$-subgroups.
- $G$ is abelian.

### Method 1: Shortcut, count Sylow $q$-subgroups and use $A_4$ as the counterexample
1. **(a) True.** $n_q \equiv 1 \pmod q$ and $n_q \mid p^2$, so $n_q \in \{1, p, p^2\}$. $n_q = p$ is impossible since $1 < p < q$. If $n_q = p^2$, then $q \mid p^2 - 1 = (p-1)(p+1)$; as $q > p$, $q \mid p+1$, forcing $q = p + 1$, which for primes means $p = 2$. For odd $p$, $n_q = 1$, so the Sylow $q$-subgroup is normal.
2. **(b) True.** Take $N$ = the normal Sylow $q$-subgroup from (a). It is cyclic of order $q$, so abelian, and $G/N$ has order $p^2$, and every group of order $p^2$ is abelian.
3. **(c) False.** $A_4$ has order $12 = 2^2 \cdot 3$, and $p = 2$ divides $q - 1 = 2$. But $A_4$ has only one Sylow 2-subgroup, the Klein group $\{e, (12)(34), (13)(24), (14)(23)\}$, which is normal. (The cyclic group of order $p^2 q$ is an even simpler counterexample.)
4. **(d) False.** $A_4$ is not abelian. **Answer: (a), (b).**

### Method 2: Why $p = 2$ really is special
1. With $p = 2$, $q = 3$, the count $n_3 = 4 = p^2$ is allowed, and $A_4$ realises it: its eight 3-cycles form four subgroups of order 3.
2. So the oddness of $p$ in (a) and (b) is not a decoration; it is exactly what rules out $q = p + 1$.

### Check it by computer
```python
from itertools import permutations
def parity(p):
    return sum(1 for i in range(4) for j in range(i+1, 4) if p[i] > p[j]) % 2
A4 = [p for p in permutations(range(4)) if parity(p) == 0]
mul = lambda a, b: tuple(a[b[i]] for i in range(4))
e = (0, 1, 2, 3)
order2 = [p for p in A4 if p != e and mul(p, p) == e]
order3 = [p for p in A4 if p != e and mul(p, mul(p, p)) == e]
print(len(A4), len(order2), len(order3) // 2)   # 12, 3 involutions (one Sylow 2-subgroup), 4 Sylow 3-subgroups
```

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Sylow theorems](https://en.wikipedia.org/wiki/Sylow_theorems)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2026-solutions.pdf)

## Q6 | msq | Real analysis · trigonometric series | a;c;d | m=4 part=A
Let $(a_n)_{n \ge 1}$ be positive reals and $S_k(x) = \sum_{n=1}^{k} a_n \sin(nx)$. Let $D$ be the set of real $x$ for which $\lim_{k\to\infty} S_k(x)$ exists (as a real number), and let $f(x)$ be that limit for $x \in D$. Which statements are true?
- If $a_n = 1/\sqrt{n}$, then $D = \mathbb{R}$.
- If $a_n = 1/n^2$, and $g: (0,1] \to \mathbb{R}$ is $g(x) = S_{N(x)}(x)$ with $N(x) = \lfloor 1/x \rfloor$, then $\limsup_{x \to 0^+} g(x)/x < \infty$.
- If $a_n = 1/n^3$, then $f$ is Lipschitz on $D$: $\sup\{|f(x) - f(y)|/|x - y| : x \ne y \in D\} < \infty$.
- If $a_n = 1/n$, then $f$ is continuous on $(0, 2\pi) \cap D$.

### Method 1: Shortcut, Dirichlet's test for (a) and (d), the bound $|\sin t - \sin s| \le |t - s|$ for (c)
1. **(a) True.** For $x \notin 2\pi\mathbb{Z}$ the sums $\sum_{n=1}^{k} \sin(nx)$ are bounded by $1/|\sin(x/2)|$, and $1/\sqrt{n}$ decreases to 0, so Dirichlet's test gives convergence. For $x \in 2\pi\mathbb{Z}$ every term is 0. So $D = \mathbb{R}$.
2. **(b) False.** For $1 \le n \le N(x)$ we have $0 < nx \le 1$, and on $[0,1]$, $\sin t \ge t \sin 1$ (sine is concave there). So $g(x) \ge \sum_{n \le N} \frac{nx \sin 1}{n^2} = x \sin 1 \sum_{n \le N} \frac1n$. Hence $g(x)/x \ge \sin 1 \cdot H_{N(x)} \to \infty$ as $x \to 0^+$.
3. **(c) True.** Here $D = \mathbb{R}$ and $|f(x) - f(y)| \le \sum \frac{|\sin nx - \sin ny|}{n^3} \le \sum \frac{n|x - y|}{n^3} = \frac{\pi^2}{6}|x - y|$.
4. **(d) True.** On each $[\delta, 2\pi - \delta]$ the partial sums of $\sin(nx)$ are bounded by $1/\sin(\delta/2)$, uniformly in $x$, so Dirichlet's test gives uniform convergence there; a uniform limit of continuous functions is continuous. (In fact $f(x) = (\pi - x)/2$ on $(0, 2\pi)$.) **Answer: (a), (c), (d).**

### Method 2: The trap in (b)
1. A tempting argument: "$\sin(nx) \le nx$, so $g(x) \le x \sum 1/n$", which looks bounded by a constant times $x$. But $\sum_{n \le 1/x} 1/n \approx \ln(1/x)$ grows, so even the upper bound is not $O(x)$.
2. The lower bound in step 2 above shows the growth really happens: $g(x)/x$ behaves like $\ln(1/x)$.

### Check it by computer
```python
import numpy as np
for x in [1e-2, 1e-3, 1e-4, 1e-5]:
    n = np.arange(1, int(1/x) + 1)
    print(x, round(np.sum(np.sin(n*x)/n**2)/x, 2), round(np.log(1/x), 2))   # grows like log(1/x)
n = np.arange(1, 200001)
print(round(np.sum(np.sin(n*1.0)/n), 5), round((np.pi - 1)/2, 5))           # (d): (pi - x)/2 at x = 1
```

### Sources
- [Lesson: Uniform convergence](/lessons/uniform-convergence)
- [Lesson: Fourier series and transforms](/lessons/fourier-series-and-transforms)
- [Dirichlet's test](https://en.wikipedia.org/wiki/Dirichlet%27s_test)

## Q7 | msq | Algebra · modules over $k[X]/(X^n)$ | a;c | m=4 part=A note="Strictly, the zero module is cyclic and is R/(X^0), outside the range 1 ≤ m ≤ n; CMI's key ignores this and counts (c) as true, as we do."
Let $k$ be a field, $n \ge 2$, and $R = k[X]/(X^n)$. Which statements are true?
- Every finitely generated $R$-module is a direct sum of cyclic modules.
- Every $R$-module is free.
- Every cyclic $R$-module is isomorphic to $R$ or to $R/(X^m)$ for some $1 \le m \le n$.
- Every $R$-module is cyclic.

### Method 1: Shortcut, an $R$-module is a $k$-space with a nilpotent operator
1. **(a) True.** A finitely generated $R$-module $M$ is a finitely generated $k[X]$-module killed by $X^n$. By the structure theorem over the PID $k[X]$, $M \cong \bigoplus_i k[X]/(X^{m_i})$ with $m_i \le n$ (Jordan blocks of the nilpotent map "multiply by $X$"). Each summand is a cyclic $R$-module.
2. **(c) True.** A cyclic module is $R/I$ for an ideal $I$. Ideals of $R$ correspond to ideals of $k[X]$ containing $X^n$, namely $(X^m)$ with $0 \le m \le n$. So a nonzero cyclic module is $R/(X^m)$ with $1 \le m \le n$, and $m = n$ gives $R$ itself.
3. **(b) False.** $M = R/(X) \cong k$ has $k$-dimension 1, while a nonzero free module has dimension a multiple of $n \ge 2$.
4. **(d) False.** $M = R/(X) \oplus R/(X)$: every element is killed by $X$, so a cyclic submodule $Rv$ is just $kv$, of dimension at most 1, but $M$ has dimension 2. **Answer: (a), (c).**

### Method 2: The same with matrices
1. An $R$-module of finite $k$-dimension is a matrix $N$ with $N^n = 0$. Jordan form splits it into nilpotent Jordan blocks of sizes $\le n$: that is (a).
2. Cyclic means one Jordan block. Free means all blocks have the full size $n$. The zero matrix on $k^2$ has two blocks of size 1: neither cyclic nor free.

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Structure theorem for finitely generated modules over a PID](https://en.wikipedia.org/wiki/Structure_theorem_for_finitely_generated_modules_over_a_principal_ideal_domain)

## Q8 | msq | Complex analysis · poles and power series | c;d | m=4 part=A
Let $f(z) = \sum_{n \ge 0} a_n z^n$ have radius of convergence exactly 1. Suppose $f$ extends meromorphically to the disc $|z| < 2$, its only singularity there being a pole of order 2 at $z = 1$ with principal part $\dfrac{c_{-2}}{(z-1)^2} + \dfrac{c_{-1}}{z-1}$, where $c_{-2} \ne 0$ and $c_{-1} \ne 0$. Which statements are true?
- $\lim_{n \to \infty} (a_{n+1} - a_n) = 0$.
- $\sum_{n \ge 0} |a_n| (3/2)^n$ converges.
- If $\Gamma$ is the circle $|w| = 3/2$ taken anticlockwise, then $\dfrac{1}{2\pi i}\oint_\Gamma f(w)\,dw \ne 0$.
- If $R_n$ is the radius of convergence of the Taylor series of $f$ about $z_n = e^{i\pi/n}$, then $\lim_{n\to\infty} n R_n = \pi$.

### Method 1: Shortcut, subtract the principal part and read off the coefficients
1. Write $f = \dfrac{c_{-2}}{(z-1)^2} + \dfrac{c_{-1}}{z-1} + h(z)$ with $h$ holomorphic on $|z| < 2$. Since $\frac{1}{(1-z)^2} = \sum (n+1) z^n$ and $\frac{1}{z-1} = -\sum z^n$, we get $a_n = c_{-2}(n+1) - c_{-1} + h_n$, where $h_n \to 0$ (the series of $h$ converges at $z = 1$).
2. **(a) False.** $a_{n+1} - a_n = c_{-2} + h_{n+1} - h_n \to c_{-2} \ne 0$.
3. **(b) False.** The radius of convergence is exactly 1 and $3/2 > 1$, so the terms $a_n (3/2)^n$ are unbounded and the series diverges.
4. **(c) True.** Inside $|w| = 3/2$ the only singularity is the pole at 1, so by the residue theorem the integral divided by $2\pi i$ is the residue $c_{-1} \ne 0$.
5. **(d) True.** The Taylor series about $z_n$ converges in the largest disc about $z_n$ avoiding the pole; that disc stays inside $|z| < 2$, so $R_n = |e^{i\pi/n} - 1| = 2\sin\frac{\pi}{2n}$, and $n R_n = 2n\sin\frac{\pi}{2n} \to \pi$. **Answer: (c), (d).**

### Method 2: Why the tempting (a) fails
1. If the pole were simple ($c_{-2} = 0$), the coefficients would tend to the constant $-c_{-1}$ and (a) would be true.
2. A double pole makes $a_n$ grow linearly, like $c_{-2} n$, so consecutive differences tend to $c_{-2}$, not 0.

### Check it by computer
```python
import numpy as np
for n in [10, 100, 1000, 10000]:
    print(n, n * abs(np.exp(1j*np.pi/n) - 1))      # tends to pi = 3.14159...
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Residue theorem](https://en.wikipedia.org/wiki/Residue_theorem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2026-solutions.pdf)

## Q9 | msq | Real analysis · power series and Abel limits | a;c | m=4 part=A
Let $(a_n)_{n \ge 0}$ be real numbers with $a_n \to 0$. Which statements are true?
- $\lim_{x \to 1^-} (1 - x) \sum_{n \ge 0} a_n x^n$ exists and equals 0.
- $\lim_{x \to 1^+} (1 - x) \sum_{n \ge 0} a_n x^n$ exists and equals 0.
- The function $f(x) = (1 - x)\sum_{n \ge 0} a_n x^n$ is defined and continuous on $(0,1)$.
- If $f(x) = (1 - x)\sum_{n \ge 0} a_n x^n$ is defined and continuous on $(0,1)$, then $|a_n| \le 1/n$ for all $n \ge 1$.

### Method 1: Shortcut, split off finitely many terms
1. **(c) True.** The $a_n$ are bounded, so $\sum a_n x^n$ has radius of convergence at least 1, and a power series is continuous inside its disc of convergence.
2. **(a) True.** Given $\varepsilon > 0$ choose $N$ with $|a_n| < \varepsilon$ for $n > N$. Then for $0 < x < 1$: $|(1-x)\sum a_n x^n| \le (1-x)\sum_{n \le N}|a_n| + \varepsilon (1-x)\sum_{n} x^n \le (1-x)C + \varepsilon$. Letting $x \to 1^-$ gives $\limsup \le \varepsilon$, for every $\varepsilon$.
3. **(b) False.** Take $a_n = 1/\sqrt{n+1}$. For $x > 1$ the terms $x^n/\sqrt{n+1}$ blow up, so the series diverges and the expression is not even defined to the right of 1.
4. **(d) False.** The same $a_n = 1/\sqrt{n+1}$ makes $f$ defined and continuous on $(0,1)$ by (c), but $1/\sqrt{n+1} > 1/n$ for $n \ge 2$. **Answer: (a), (c).**

### Method 2: Why (a) is natural
1. $(1-x)\sum x^n = 1$, so $(1-x)\sum a_n x^n$ is a weighted average of the $a_n$ with weights $(1-x)x^n$.
2. As $x \to 1^-$ the weight on any fixed finite set of terms goes to 0, so the average is decided by the tail, where $a_n$ is small. This is Abel summation of a null sequence.

### Check it by computer
```python
import numpy as np
n = np.arange(0, 2_000_000)
a = 1/np.sqrt(n + 1)
for x in [0.9, 0.99, 0.999, 0.9999]:
    print(x, round((1 - x) * np.sum(a * x**n), 4))      # shrinks towards 0, like sqrt(1 - x)
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Abel's theorem](https://en.wikipedia.org/wiki/Abel%27s_theorem)

## Q10 | msq | Linear algebra · powers of a matrix | b;d | m=4 part=A
Let $A$ be a real $2 \times 2$ matrix with $A^k \to 0$ (entrywise) as $k \to \infty$, and let $\lambda_1, \lambda_2$ be its eigenvalues. Which statements are true?
- The eigenvalues of $A$ are always real.
- $|\lambda_j| < 1$ for $j = 1, 2$.
- The eigenvalues of $A$ are distinct.
- $\sum_{k \ge 0} A^k$ converges to $(I - A)^{-1}$.

### Method 1: Shortcut, test eigenvectors and use the telescoping sum
1. **(b) True.** If $Av = \lambda v$ with $v \ne 0$ in $\mathbb{C}^2$, then $A^k v = \lambda^k v \to 0$, which forces $|\lambda| < 1$.
2. **(d) True.** By (b), 1 is not an eigenvalue, so $I - A$ is invertible. With $S_k = I + A + \dots + A^k$ we have $(I - A)S_k = I - A^{k+1} \to I$, so $S_k \to (I - A)^{-1}$.
3. **(a) False.** $A = \begin{pmatrix} 0 & -1/2 \\ 1/2 & 0 \end{pmatrix}$ (half a quarter-turn) has $A^k \to 0$ but eigenvalues $\pm i/2$.
4. **(c) False.** $A = \tfrac12 I$ has $A^k = 2^{-k}I \to 0$ and the repeated eigenvalue $\tfrac12$. **Answer: (b), (d).**

### Method 2: The general rule
1. For any square matrix, $A^k \to 0$ if and only if the spectral radius $\max|\lambda_j|$ is less than 1 (seen from the Jordan form: a block $J$ with $|\lambda| < 1$ has entries like $\binom{k}{j}\lambda^{k-j} \to 0$).
2. This condition says nothing about the eigenvalues being real or distinct, which is why (a) and (c) fail.

### Check it by computer
```python
import numpy as np
A = np.array([[0, -0.5], [0.5, 0]])
print(np.linalg.eigvals(A), np.abs(np.linalg.matrix_power(A, 60)).max())
S = sum(np.linalg.matrix_power(A, k) for k in range(200))
print(np.allclose(S, np.linalg.inv(np.eye(2) - A)))      # True
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Neumann series](https://en.wikipedia.org/wiki/Neumann_series)

## Q11 | long | Algebra · automorphisms of a polynomial ring | - | m=10 part=B
Let $p$ be a prime and $k = \mathbb{Z}/p\mathbb{Z}$. Find all ring automorphisms of the polynomial ring $k[X]$.

### Method 1: Shortcut, an automorphism fixes $k$ and must send $X$ to a polynomial of degree 1
1. A ring automorphism $\varphi$ sends $1$ to $1$, so it sends $1 + 1 + \dots + 1$ to itself. Every element of $k = \mathbb{Z}/p\mathbb{Z}$ is such a sum, so $\varphi$ fixes $k$ pointwise.
2. Hence $\varphi$ is determined by $g = \varphi(X)$: $\varphi(h(X)) = h(g)$ for every polynomial $h$.
3. Surjectivity: $X = h(g)$ for some $h$. If $g$ is constant, $h(g)$ is constant, impossible. If $\deg g = d \ge 1$, then $\deg h(g) = (\deg h)\, d$, and this equals 1 only when $d = 1$. So $g = aX + b$ with $a \ne 0$.
4. Conversely, for $a \in k^\times$, $b \in k$, the map $X \mapsto aX + b$ has inverse $X \mapsto a^{-1}(X - b)$, so it is an automorphism.
5. **Result: the automorphisms are exactly $h(X) \mapsto h(aX + b)$ with $a \ne 0$; there are $p(p-1)$ of them, and they form the affine group of $k$.**

### Method 2: Where the special choice of $k$ is used
1. For a general field $k$, a ring automorphism of $k[X]$ may also move the constants (for example complex conjugation on $\mathbb{C}[X]$), so the answer would be "an automorphism of $k$ combined with $X \mapsto aX + b$".
2. The prime field $\mathbb{Z}/p\mathbb{Z}$ has no automorphism except the identity (step 1), which is why only the affine maps remain.

### Check it by computer
```python
import sympy as sp
X = sp.symbols('X')
p, a, b = 5, 3, 2
phi = lambda h: sp.Poly(sp.expand(h.subs(X, a*X + b)), X, modulus=p)
inv = lambda h: sp.Poly(sp.expand(h.subs(X, pow(a, -1, p)*(X - b))), X, modulus=p)
h = X**3 + 2*X + 1
print(inv(phi(h).as_expr()) == sp.Poly(h, X, modulus=p))    # True: the inverse undoes phi
```

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2026-solutions.pdf)

## Q12 | long | Complex analysis · rational functions | - | m=10 part=B note="CMI's answer is m − t. This needs m to count poles with multiplicity (deg Q); with distinct poles only, the count is (sum of pole orders) − t."
Let $f$ be a non-constant meromorphic function on $\mathbb{C}$ with only finitely many poles, and suppose $\lim_{z \to 0} f(1/z) = 2026$. Let $m$ be the number of poles of $f$ and $t$ the order of the zero of $f(z) - 2026$ at $\infty$. Find, in terms of $m$ and $t$, the number of solutions of $f(z) = 2026$ in $\mathbb{C}$, counted with multiplicity. (The paper suggests first proving that $f$ is rational.)

### Method 1: Shortcut, write $f = P/Q$ and compare degrees
1. **$f$ is rational.** Let the poles be $p_1, \dots, p_r$ with orders $k_1, \dots, k_r$ and put $Q(z) = \prod (z - p_i)^{k_i}$, of degree $m = \sum k_i$. Then $P = fQ$ is entire. Since $f(z) \to 2026$ as $z \to \infty$, $|P(z)| \le C|z|^m$ for large $|z|$, so by Cauchy's estimates $P$ is a polynomial of degree at most $m$. Thus $f = P/Q$ in lowest terms.
2. Because $f \to 2026 \ne 0$ at infinity, $\deg P = \deg Q = m$ with leading coefficients in ratio 2026.
3. $f(z) - 2026 = \dfrac{P - 2026Q}{Q}$. Here $R = P - 2026Q$ is a nonzero polynomial ($f$ is not constant) and shares no root with $Q$ (since $\gcd(P,Q) = 1$). So the solutions of $f(z) = 2026$, with multiplicity, are the roots of $R$: there are $\deg R$ of them.
4. Near $\infty$, $f - 2026 = R/Q$ behaves like $z^{\deg R - m}$, so the order of its zero at $\infty$ is $t = m - \deg R$.
5. **Result: the number of solutions is $\deg R = m - t$** (with $m$ counting poles with multiplicity).

### Method 2: The degree of a map of the Riemann sphere
1. A non-constant rational function of degree $m$ is an $m$-to-1 map of the Riemann sphere, counting multiplicity: every value is taken exactly $m$ times.
2. The value $\infty$ is taken at the poles, $m$ times in all, so the degree is $m$.
3. The value 2026 is taken $m$ times in all, $t$ of them at the point $\infty$. The rest, $m - t$, are in $\mathbb{C}$.

### Check it by computer
```python
import sympy as sp
z = sp.symbols('z')
f = 2026 + (z - 5)/((z - 1)**2 * (z + 2))           # poles: order 2 at 1, order 1 at -2, so m = 3
num = sp.numer(sp.together(f - 2026))
t = sp.degree(sp.denom(sp.together(f - 2026)), z) - sp.degree(num, z)
print(t, sp.degree(num, z), 3 - t)                   # t = 2, one solution (z = 5), m - t = 1
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Meromorphic function on the Riemann sphere](https://en.wikipedia.org/wiki/Meromorphic_function)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2026-solutions.pdf)

## Q13 | long | Topology · compactness and Tychonoff's theorem | - | m=10 part=B
Let $A$ be any set (possibly uncountable). For every finite $F \subseteq A$ let $S_F$ be a non-empty set of functions $F \to \{0,1\}$, and assume the family is consistent: whenever $F \subseteq G$ are finite, $\{s|_F : s \in S_G\} = S_F$. Show that there is a function $f: A \to \{0,1\}$ with $f|_F \in S_F$ for every finite $F \subseteq A$.

### Method 1: Shortcut, closed sets with the finite intersection property in the compact space $\{0,1\}^A$
1. Give $\{0,1\}$ the discrete topology and $\Omega = \{0,1\}^A$ the product topology. By Tychonoff's theorem $\Omega$ is compact.
2. For finite $F$ let $C_F = \{f \in \Omega : f|_F \in S_F\}$. Membership depends only on the finitely many coordinates in $F$, so $C_F$ is a finite union of basic open-and-closed cylinder sets; in particular $C_F$ is closed.
3. **Finite intersection property.** Given $F_1, \dots, F_r$, put $G = F_1 \cup \dots \cup F_r$ (finite). Pick $s \in S_G$ (non-empty) and extend it to $f \in \Omega$ in any way. Then $f|_{F_i} = s|_{F_i} \in S_{F_i}$ by consistency, so $f \in C_{F_1} \cap \dots \cap C_{F_r}$.
4. In a compact space, a family of closed sets with the finite intersection property has non-empty intersection. Any $f$ in $\bigcap_F C_F$ satisfies $f|_F \in S_F$ for every finite $F$. **Done.**

### Method 2: The countable case by hand (König's lemma)
1. If $A = \{x_1, x_2, \dots\}$ is countable, let $F_n = \{x_1, \dots, x_n\}$. Call $s \in S_{F_n}$ "good" if it has extensions in $S_{F_N}$ for all $N \ge n$.
2. Each $S_{F_n}$ is finite and every element of $S_{F_N}$ restricts into $S_{F_n}$, so by the pigeonhole principle some $s_1 \in S_{F_1}$ is good; then some good $s_2 \in S_{F_2}$ extends $s_1$, and so on.
3. The $s_n$ agree with each other, so they define $f$ on $A$ with $f|_{F_n} = s_n \in S_{F_n}$. For any finite $F$, take $n$ with $F \subseteq F_n$: then $f|_F = s_n|_F \in S_F$ by consistency.
4. For uncountable $A$ this step-by-step choice no longer works, which is why Tychonoff (equivalently, a form of the axiom of choice) is the natural tool.

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Tychonoff's theorem](https://en.wikipedia.org/wiki/Tychonoff%27s_theorem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2026-solutions.pdf)

## Q14 | long | Linear algebra · eigenvalues and subspaces over finite fields | - | m=10 part=B
(a) [5 marks] Identify the real $2\times 2$ matrices $M_2(\mathbb{R})$ with $\mathbb{R}^4$ (Euclidean topology). Show that the set of matrices having two distinct (complex) eigenvalues is open.
(b) [5 marks] Let $V$ be an $n$-dimensional vector space over a finite field with $q$ elements. For $1 \le k \le n$, find the number of $k$-dimensional subspaces of $V$.

### Method 1: Shortcut, the discriminant for (a), counting bases for (b)
1. **(a)** For $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ the characteristic polynomial is $\lambda^2 - (a+d)\lambda + (ad - bc)$, with discriminant $\Delta(M) = (a+d)^2 - 4(ad - bc) = (a - d)^2 + 4bc$.
2. The two complex eigenvalues are distinct exactly when $\Delta(M) \ne 0$. $\Delta$ is a polynomial in the four entries, hence continuous, so $\{\Delta \ne 0\} = \Delta^{-1}(\mathbb{R} \setminus \{0\})$ is open.
3. **(b)** Count ordered $k$-tuples of linearly independent vectors in $V$: the first can be any of $q^n - 1$ nonzero vectors, the second any of $q^n - q$ vectors outside the span of the first, and so on: $(q^n - 1)(q^n - q)\cdots(q^n - q^{k-1})$.
4. Each $k$-dimensional subspace $W$ is spanned by exactly $(q^k - 1)(q^k - q)\cdots(q^k - q^{k-1})$ such tuples (the same count inside $W$).
5. **Result:** the number of $k$-dimensional subspaces is
$$\binom{n}{k}_q = \frac{(q^n - 1)(q^n - q)\cdots(q^n - q^{k-1})}{(q^k - 1)(q^k - q)\cdots(q^k - q^{k-1})} = \prod_{i=0}^{k-1}\frac{q^{n-i} - 1}{q^{k-i} - 1}.$$
For example $n = 4$, $k = 2$, $q = 2$ gives $\frac{15 \cdot 14}{3 \cdot 2} = 35$.

### Method 2: A second view of (a), roots move continuously
1. If $M_0$ has eigenvalues $\lambda_1 \ne \lambda_2$, roots of a polynomial depend continuously on its coefficients, so for $M$ close to $M_0$ the eigenvalues stay close to $\lambda_1$ and $\lambda_2$ and hence stay apart.
2. The discriminant argument is the same fact made explicit: $\Delta = (\lambda_1 - \lambda_2)^2$.

### Check it by computer
```python
import itertools
def count(n, k, q=2):          # brute force over F_2 (q prime)
    vecs = list(itertools.product(range(q), repeat=n)); seen = set()
    for B in itertools.combinations(vecs, k):
        span = frozenset(tuple(sum(c*b[i] for c, b in zip(cs, B)) % q for i in range(n))
                         for cs in itertools.product(range(q), repeat=k))
        if len(span) == q**k: seen.add(span)
    return len(seen)
def gauss(n, k, q):
    num = den = 1
    for i in range(k): num *= q**n - q**i; den *= q**k - q**i
    return num // den
print([(count(n, k), gauss(n, k, 2)) for n, k in [(3, 1), (3, 2), (4, 2)]])   # [(7, 7), (7, 7), (35, 35)]
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Gaussian binomial coefficient](https://en.wikipedia.org/wiki/Gaussian_binomial_coefficient)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2026-solutions.pdf)

## Q15 | long | Linear algebra · invariant subspaces and centralisers | - | m=10 part=B note="As printed, the claim needs the V_i to be nonzero and the field to have at least 3 elements; over Z/2Z it can fail (example in Method 2). CMI's solution treats the projections as if they were invertible."
Let $V$ be a finite-dimensional vector space over a field and $V = V_1 \oplus \dots \oplus V_n$ a direct sum of subspaces. Let $G \subseteq GL(V)$ be a subgroup with $g(V_i) \subseteq V_i$ for every $g \in G$ and every $i$. Suppose the centraliser of $G$ in $GL(V)$ lies in the centre of $GL(V)$ (the nonzero scalar maps). Show that $n = 1$ and $V_1 = V$. (The paper suggests looking at the projections $\pi_i: V \to V_i$.)

### Method 1: Shortcut, the projections commute with $G$; turn one into an invertible non-scalar map
1. Let $\pi_i$ be the projection onto $V_i$ along the other summands. For $v = \sum_j v_j$ ($v_j \in V_j$) and $g \in G$: $gv = \sum_j g v_j$ with $g v_j \in V_j$, so $\pi_i(gv) = g v_i = g\pi_i(v)$. Thus $g\pi_i = \pi_i g$.
2. $\pi_i$ itself is not invertible (unless $V_i = V$), so it is not in $GL(V)$. Fix this: pick a scalar $\lambda \ne 0, 1$ (possible when the field has at least 3 elements) and put $T = I + (\lambda - 1)\pi_1$. It acts as $\lambda$ on $V_1$ and as $1$ on the other summands, so it is invertible, and it commutes with $G$ by step 1.
3. By hypothesis $T$ is a scalar. If $n \ge 2$ with $V_1$ and $V_2$ nonzero, $T$ has the two different eigenvalues $\lambda$ and $1$: not a scalar. Contradiction.
4. **So only one summand is nonzero: $n = 1$ and $V_1 = V$** (taking the summands to be nonzero, as intended).

### Method 2: Why the two extra conditions are needed
1. **Zero summands.** $V = V \oplus 0$ satisfies every hypothesis with $n = 2$ (take $G = GL(V)$), so the $V_i$ must be assumed nonzero.
2. **The field $\mathbb{Z}/2\mathbb{Z}$.** Take $V = \mathbb{F}_2^3 = V_1 \oplus V_2$ with $V_1$ the first coordinate line and $V_2$ the plane of the other two coordinates, and $G = \{1\} \times GL(V_2)$ (block-diagonal, 6 elements). A computer search (below) shows that the only invertible matrix commuting with $G$ is $I$, which is central. Yet $n = 2$.
3. Over $\mathbb{F}_2$ the trick in step 2 of Method 1 fails because there is no scalar $\lambda \ne 0, 1$. If the hypothesis is read with the centraliser in $\operatorname{End}(V)$ instead of $GL(V)$, the projections themselves are central, hence scalar and idempotent, so each is $0$ or $I$; this is the argument in CMI's solution.

### Check it by computer
```python
import itertools, numpy as np
det2 = lambda M: round(np.linalg.det(M)) % 2
GL2 = [np.array(b).reshape(2, 2) for b in itertools.product([0, 1], repeat=4) if det2(np.array(b).reshape(2, 2))]
G = []
for B in GL2:
    M = np.zeros((3, 3), int); M[0, 0] = 1; M[1:, 1:] = B; G.append(M)
cent = [T for T in (np.array(b).reshape(3, 3) for b in itertools.product([0, 1], repeat=9))
        if det2(T) and all(((T @ g - g @ T) % 2 == 0).all() for g in G)]
print(len(G), len(cent), cent[0].tolist())     # 6 1 identity: only I commutes with G over F_2
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Schur's lemma](https://en.wikipedia.org/wiki/Schur%27s_lemma)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2026-solutions.pdf)

## Q16 | long | Algebra · sums of squares in finite fields | - | m=10 part=B
Let $F$ be a finite field with $q$ elements.
(a) [7 marks] Show that every $a \in F$ can be written as $b^2 + c^2$ with $b, c \in F$.
(b) [3 marks] Let $N(a)$ be the number of pairs $(b,c) \in F^2$ with $b^2 + c^2 = a$. Show that $\sum_{a \in F} N(a) = q^2$.

### Method 1: Shortcut, two sets of size more than $q/2$ must meet
1. **(a), characteristic 2.** Squaring $x \mapsto x^2$ is an injective ring homomorphism of the finite field $F$, hence onto. So $a = b^2$ for some $b$, and $a = b^2 + 0^2$.
2. **(a), odd characteristic.** On $F^\times$ the map $x \mapsto x^2$ is two-to-one ($x$ and $-x$ are different and have the same square, and $y^2 = x^2$ forces $y = \pm x$). So there are $(q-1)/2$ nonzero squares, and with 0, the set $Sq = \{b^2\}$ has $(q+1)/2$ elements.
3. The set $T = \{a - c^2 : c \in F\}$ is $Sq$ reflected and shifted, so it also has $(q+1)/2$ elements.
4. $|Sq| + |T| = q + 1 > q$, so the two sets meet: $b^2 = a - c^2$ for some $b, c$, i.e. $a = b^2 + c^2$.
5. **(b)** Each of the $q^2$ pairs $(b,c)$ gives exactly one value $a = b^2 + c^2$, so counting the pairs by their value gives $\sum_a N(a) = q^2$. **Done.**

### Method 2: The pigeonhole picture
1. Think of $Sq$ and $T$ as two subsets of a $q$-element set. If they were disjoint, together they would need $q + 1$ distinct places: one too many.
2. The same argument shows more generally that every element is $\alpha b^2 + \beta c^2$ for any fixed nonzero $\alpha, \beta$.

### Check it by computer
```python
for q in [3, 5, 7, 11, 13, 17]:
    sums = {(b*b + c*c) % q for b in range(q) for c in range(q)}
    N = [sum(1 for b in range(q) for c in range(q) if (b*b + c*c) % q == a) for a in range(q)]
    print(q, len(sums) == q, sum(N) == q*q)     # True True for each prime q
```

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Finite field](https://en.wikipedia.org/wiki/Finite_field)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2026-solutions.pdf)

## Q17 | long | Real analysis · integral operators and Arzelà–Ascoli | - | m=10 part=B
(Starred question.) Let $K: [0,1]^2 \to \mathbb{R}$ be continuous and let $C[0,1]$ be the real continuous functions on $[0,1]$ with $\|f\|_\infty = \sup_{x}|f(x)|$. For $f \in C[0,1]$ define $(Tf)(x) = \int_0^1 K(x,y) f(y)\,dy$.
(a) Show $Tf \in C[0,1]$.
(b) Show there is $M > 0$, depending only on $K$, with $\|Tf\|_\infty \le M\|f\|_\infty$ for all $f$.
(c) Let $\mathcal{F} = \{f \in C[0,1] : \|f\|_\infty \le 1\}$. Show $\{Tf : f \in \mathcal{F}\}$ is uniformly bounded and equicontinuous.
(d) Deduce that every sequence $(f_n)$ in $\mathcal{F}$ has a subsequence $(f_{n_k})$ for which $Tf_{n_k}$ converges uniformly on $[0,1]$.

### Method 1: Shortcut, uniform continuity of $K$ on the compact square does all the work
1. **(a)** $K$ is uniformly continuous on the compact square: for $\varepsilon > 0$ there is $\delta > 0$ with $|K(x,y) - K(x',y)| < \varepsilon$ whenever $|x - x'| < \delta$, for every $y$.
2. Then $|Tf(x) - Tf(x')| \le \int_0^1 |K(x,y) - K(x',y)|\,|f(y)|\,dy \le \varepsilon\|f\|_\infty$ for $|x - x'| < \delta$. So $Tf$ is (uniformly) continuous.
3. **(b)** $K$ is bounded on the compact square. Take $M = \max(1, \max|K|)$. Then $|Tf(x)| \le \int_0^1 |K(x,y)||f(y)|\,dy \le M\|f\|_\infty$.
4. **(c)** For $f \in \mathcal{F}$, (b) gives $\|Tf\|_\infty \le M$: uniformly bounded. The $\delta$ of step 1 does not depend on $f$, and step 2 gives $|Tf(x) - Tf(x')| \le \varepsilon$ for all $f \in \mathcal{F}$ when $|x - x'| < \delta$: equicontinuous.
5. **(d)** By the Arzelà–Ascoli theorem, a uniformly bounded, equicontinuous family in $C[0,1]$ has compact closure, so every sequence $Tf_n$ has a uniformly convergent subsequence. In words: $T$ is a compact operator. **Done.**

### Method 2: Arzelà–Ascoli by the diagonal argument (for (d))
1. List the rationals in $[0,1]$ as $r_1, r_2, \dots$. The numbers $Tf_n(r_1)$ lie in $[-M, M]$, so some subsequence converges at $r_1$; from it pick a further subsequence converging at $r_2$, and so on. The diagonal subsequence $g_k$ converges at every $r_j$.
2. Given $\varepsilon$, take the $\delta$ of equicontinuity and finitely many $r_j$ forming a $\delta$-net of $[0,1]$. For large $k, l$, $|g_k(r_j) - g_l(r_j)| < \varepsilon$ at those points, and then $|g_k(x) - g_l(x)| < 3\varepsilon$ for every $x$. So $(g_k)$ is uniformly Cauchy, hence uniformly convergent.

### Sources
- [Lesson: Uniform continuity](/lessons/uniform-continuity)
- [Arzelà–Ascoli theorem](https://en.wikipedia.org/wiki/Arzel%C3%A0%E2%80%93Ascoli_theorem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2026-solutions.pdf)

## Q18 | long | Algebra · formal power series rings | - | m=10 part=B
(Starred question.) Let $K$ be a field and $K[[X]]$ the ring of formal power series $\sum_{n \ge 0} a_n X^n$, $a_n \in K$.
(a) Show $f = \sum a_n X^n$ is invertible if and only if $a_0 \ne 0$.
(b) Show every nonzero $f$ can be written uniquely as $f = X^m u$ with $m \ge 0$ and $u$ a unit.
(c) Deduce that every ideal of $K[[X]]$ is $(X^n)$ for some $n \ge 0$ (or zero), so $K[[X]]$ is a principal ideal domain.
(d) Find all prime ideals of $K[[X]]$.

### Method 1: Shortcut, solve for the inverse coefficient by coefficient, then factor out the lowest power of $X$
1. **(a)** If $fg = 1$ with $g = \sum b_n X^n$, the constant terms give $a_0 b_0 = 1$, so $a_0 \ne 0$. Conversely, if $a_0 \ne 0$, set $b_0 = a_0^{-1}$ and, for $n \ge 1$, $b_n = -a_0^{-1}\sum_{i=1}^{n} a_i b_{n-i}$. This makes every coefficient of $fg$ beyond the constant term vanish, so $fg = 1$.
2. **(b)** Let $m$ be the least index with $a_m \ne 0$ (the order of $f$). Then $f = X^m u$ with $u = \sum_{n \ge 0} a_{n+m}X^n$, whose constant term $a_m \ne 0$: a unit by (a). Uniqueness: the order of $X^m u$ is $m$ (since $u$ has nonzero constant term), so $m$ is fixed by $f$; then $X^m u = X^m u'$ gives $u = u'$, because $K[[X]]$ is an integral domain (the lowest nonzero coefficients of two nonzero series multiply to a nonzero coefficient of the product).
3. **(c)** Let $I \ne 0$ be an ideal and $n$ the least order of its nonzero elements. Some $X^n u \in I$, so $X^n = (X^n u)u^{-1} \in I$. Every nonzero element of $I$ is $X^m v$ with $m \ge n$, which lies in $(X^n)$. So $I = (X^n)$. Every ideal is principal and the ring is a domain: a PID.
4. **(d)** $(0)$ is prime because $K[[X]]$ is a domain. $(X)$ is prime because $K[[X]]/(X) \cong K$ is a field (it is even maximal). $(X^0)$ is the whole ring, not prime, and for $n \ge 2$, $X \cdot X^{n-1} \in (X^n)$ with neither factor in $(X^n)$. **Result: the prime ideals are $(0)$ and $(X)$.**

### Method 2: The local-ring view
1. By (a), the non-units are exactly the series with $a_0 = 0$, i.e. the ideal $(X)$. A ring whose non-units form an ideal has exactly one maximal ideal (a local ring).
2. A PID that is not a field has Krull dimension 1, so its primes are $(0)$ and the maximal ideals; here that is $(0)$ and $(X)$. $K[[X]]$ is the standard example of a discrete valuation ring.

### Check it by computer
```python
import sympy as sp
X = sp.symbols('X')
f = 1 - X - X**2
print(sp.series(1/f, X, 0, 10))     # Fibonacci numbers: the inverse exists since the constant term is 1
```

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Formal power series](https://en.wikipedia.org/wiki/Formal_power_series)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2026-solutions.pdf)

## Q19 | long | Group theory · maximal subgroups and simplicity | - | m=10 part=B
(Starred question.) A maximal subgroup of $G$ is a proper subgroup not contained in any other proper subgroup.
(a) [7 marks] Let $G$ be a finite non-abelian group in which any two distinct maximal subgroups intersect trivially. Show that $G$ is not simple (it has a normal subgroup other than $\{e\}$ and $G$).
(b) [3 marks] Let $G$ be a finite non-abelian group all of whose proper subgroups are abelian. Show that $G$ is not simple.

### Method 1: Shortcut, conjugates of a self-normalising maximal subgroup cover too many elements
1. **(a)** Suppose $G$ is simple. A maximal subgroup $H$ cannot be trivial: otherwise $G$ would have no proper nontrivial subgroup, making it cyclic of prime order, hence abelian. So $H$ is proper and nontrivial, hence not normal, and $H \subseteq N_G(H) \ne G$ forces $N_G(H) = H$ by maximality.
2. So $H$ has $n = [G:H] \ge 2$ conjugates, all maximal, distinct, and pairwise meeting only in $e$. Their union has $1 + n(|H| - 1) = |G| - n + 1 < |G|$ elements.
3. Pick $g$ outside this union. $\langle g \rangle \ne G$ (else $G$ is cyclic, so abelian), so $g$ lies in some maximal subgroup $L$, which is not a conjugate of $H$. Likewise its conjugates cover $|G| - \ell + 1$ elements, $\ell = [G:L] \ge 2$.
4. All conjugates of $H$ and of $L$ are distinct maximal subgroups, pairwise meeting in $e$. Together they cover $(|G| - n + 1) + (|G| - \ell + 1) - 1 = 2|G| - n - \ell + 1$ elements. Since $|H|, |L| \ge 2$, we have $n, \ell \le |G|/2$, so this is at least $|G| + 1$. Too many: contradiction. **So $G$ is not simple.**
5. **(b)** Suppose $G$ is simple. Let $H_1 \ne H_2$ be maximal subgroups and $I = H_1 \cap H_2$. Both are abelian, so every element of $H_1$ and of $H_2$ commutes with $I$; hence the centraliser of $I$ contains $\langle H_1, H_2 \rangle = G$ (it strictly contains the maximal $H_1$). So $I \subseteq Z(G)$.
6. $Z(G)$ is normal and $\ne G$ ($G$ is non-abelian); simplicity gives $Z(G) = \{e\}$. So distinct maximal subgroups meet trivially, and (a) says $G$ is not simple: contradiction. **Done.**

### Method 2: A sanity check on examples
1. $S_3$ is non-abelian with all proper subgroups abelian (orders 1, 2, 3); it has the normal subgroup $A_3$, as (b) predicts.
2. $A_5$ is simple, so by (b) it must have a non-abelian proper subgroup: indeed $A_4 \subset A_5$. And its maximal subgroups do overlap (two copies of $A_4$ share a subgroup of order 3), as (a) requires.

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Maximal subgroup](https://en.wikipedia.org/wiki/Maximal_subgroup)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2026-solutions.pdf)

## Q20 | long | Multivariable calculus · inverse function theorem | - | m=10 part=B
(Starred question.) Let $f: \mathbb{R}^n \to \mathbb{R}^n$ be continuously differentiable, and suppose there is $c > 0$ with $\|f(x) - f(y)\| \ge c\|x - y\|$ for all $x, y$. Prove that $f$ is a diffeomorphism of $\mathbb{R}^n$ onto $\mathbb{R}^n$.

### Method 1: Shortcut, injective plus invertible derivative plus "image open and closed"
1. **Injective.** If $f(x) = f(y)$ then $c\|x - y\| \le 0$, so $x = y$.
2. **$Df(x)$ is invertible.** For a fixed vector $h$ and small $t \ne 0$: $\|f(x + th) - f(x)\| \ge c|t|\|h\|$. Divide by $|t|$ and let $t \to 0$: $\|Df(x)h\| \ge c\|h\|$. So $Df(x)$ has trivial kernel, and a square matrix with trivial kernel is invertible.
3. **Image open.** By the inverse function theorem, each $x$ has a neighbourhood mapped onto an open neighbourhood of $f(x)$. So $f(\mathbb{R}^n)$ is open.
4. **Image closed.** If $f(x_k) \to y$, then $\|x_k - x_l\| \le \|f(x_k) - f(x_l)\|/c$, so $(x_k)$ is Cauchy and converges to some $x$; by continuity $f(x) = y$. So $f(\mathbb{R}^n)$ is closed.
5. **Onto.** $f(\mathbb{R}^n)$ is non-empty, open and closed in the connected space $\mathbb{R}^n$, so it is all of $\mathbb{R}^n$.
6. **Smooth inverse.** $f$ is a bijection, and near each point its inverse agrees with the $C^1$ local inverse given by the inverse function theorem. So $f^{-1}$ is $C^1$ and $f$ is a global diffeomorphism. **Done.**

### Method 2: Why each hypothesis matters
1. Without the lower bound, a $C^1$ map with invertible derivative everywhere can fail to be onto: $x \mapsto e^x$ on $\mathbb{R}$ has image $(0,\infty)$. The estimate in step 4 is what stops points of the image from "escaping to infinity".
2. In dimension 1 the condition says $|f'(x)| \ge c$, so $f$ is strictly monotone with slope at least $c$, and plainly onto: a good picture for the general case.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Inverse function theorem](https://en.wikipedia.org/wiki/Inverse_function_theorem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2026-solutions.pdf)
