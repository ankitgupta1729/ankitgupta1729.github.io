---
id: cmi-2025-msc-maths
exam: cmi
year: 2025
subject: Mathematics (M.Sc./Ph.D.)
title: CMI 2025, M.Sc./Ph.D. Mathematics entrance
paper: https://www.cmi.ac.in/admissions/sample-qp/pgmath2025.pdf
source: official
status: verified
key: Checked against CMI's own solutions (https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf); every Part A answer and every final result in Part B agrees with them (two small slips in CMI's write-up are explained in notes).
marking: 3 hours. Part A has 10 questions at 4 marks each; each has one or more right options, and a question scores only if you mark all the right ones and no wrong one (no partial credit, no negative marks). Part A is a screening test with a cut-off of at most 20 out of 40. Part B has 10 long questions at 10 marks each, of which you answer any 6; to be called for the Ph.D. interview you need at least 15 marks from the starred questions 17 to 20.
notes: Exam held on 24 May 2025. Questions are restated in our own words; open the official paper for the exact wording. CMI advises spending at least 90 minutes on Part B. The long answers here are model solutions written by us; CMI's own solutions are linked above.
---

## Q1 | msq | Linear algebra · nilpotent maps | a;b;c | m=4 part=A
Let $T: \mathbb{R}^3 \to \mathbb{R}^3$ be linear with $T \ne 0$ and $T^4 = 0$. Which statements are true?
- $T^3 = 0$.
- $\operatorname{Image}(T) \ne \operatorname{Image}(T^2)$.
- $\operatorname{rank}(T^2) \le 1$.
- $\operatorname{rank}(T) = 2$.

### Method 1: Shortcut, a nilpotent map on $\mathbb{R}^3$ has a strictly falling chain of images
1. $T$ is nilpotent, so its only eigenvalue is $0$ and its characteristic polynomial is $x^3$. By Cayley–Hamilton $T^3 = 0$. **(a) true.**
2. If $\operatorname{Im} T = \operatorname{Im} T^2$, then $T$ maps $\operatorname{Im} T$ onto itself, so $\operatorname{Im} T^k = \operatorname{Im} T$ for all $k$; with $T^3 = 0$ this forces $\operatorname{Im} T = 0$, i.e. $T = 0$. Contradiction. **(b) true.**
3. So the ranks fall strictly while positive: $3 > \operatorname{rank} T > \operatorname{rank} T^2 > \dots$ until they reach $0$. Since $\operatorname{rank} T \le 2$, we get $\operatorname{rank} T^2 \le 1$. **(c) true.**
4. **(d) false:** $T = E_{13}$ (the matrix with a single $1$ in row 1, column 3) satisfies $T^2 = 0$, $T \ne 0$, and has rank 1. **Answer: (a), (b), (c).**

### Method 2: Jordan forms
1. A nonzero nilpotent $3 \times 3$ matrix is similar to one of $J_2 \oplus J_1$ (rank 1, $T^2 = 0$) or $J_3$ (rank 2, $\operatorname{rank} T^2 = 1$, $T^3 = 0$).
2. In both, $T^3 = 0$, $\operatorname{rank} T^2 \le 1$ and the images of $T$ and $T^2$ differ; only $J_3$ has rank 2, so (d) is not forced.

### Check it by computer
```python
import numpy as np
J3 = np.diag([1, 1], 1); T = np.zeros((3, 3)); T[0, 2] = 1
for M in (J3, T):
    print([np.linalg.matrix_rank(np.linalg.matrix_power(M, k)) for k in (1, 2, 3)])   # [2,1,0] and [1,0,0]
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Nilpotent matrix](https://en.wikipedia.org/wiki/Nilpotent_matrix)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf)

## Q2 | msq | Linear algebra · projections onto a subspace | a;b;d | m=4 part=A
Let $W = \{(a,b,c,d) \in \mathbb{R}^4 : 3a - b + 6c = 0\}$ and let $T: \mathbb{R}^4 \to W$ be a linear map onto $W$ with $T^2 = T$ (viewing $W \subseteq \mathbb{R}^4$). Which statements are true?
- $T(u + v) = T(u) + v$ for all $u \in \mathbb{R}^4$ and $v \in W$.
- $\ker(T - I)$ contains three linearly independent vectors.
- $(1,3,0,2) \in \ker T$.
- If $v_1, v_2 \in \ker T$ are nonzero, then $v_1 = c\, v_2$ for some $c \in \mathbb{R}$.

### Method 1: Shortcut, an onto idempotent is the identity on its image
1. Every $v \in W$ is $v = T(u)$ for some $u$, so $T(v) = T^2(u) = T(u) = v$. Thus $T$ fixes $W$ pointwise.
2. **(a) true:** $T(u + v) = T(u) + T(v) = T(u) + v$.
3. **(b) true:** $\ker(T - I) \supseteq W$, and $W$ is a hyperplane in $\mathbb{R}^4$, so $\dim W = 3$.
4. **(c) false:** $3\cdot 1 - 3 + 6 \cdot 0 = 0$, so $(1,3,0,2) \in W$ and $T$ sends it to itself, not to $0$.
5. **(d) true:** rank–nullity gives $\dim \ker T = 4 - 3 = 1$, so any two nonzero kernel vectors are proportional. **Answer: (a), (b), (d).**

### Method 2: An explicit $T$
1. Take $T(u) = u - \dfrac{3a - b + 6c}{3}\,(1,0,0,0)$ for $u = (a,b,c,d)$. One checks $T(u) \in W$, $T$ fixes $W$, and $\ker T = \mathbb{R}(1,0,0,0)$.
2. In this example (c) fails and (a), (b), (d) hold, as the general argument says.

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf)

## Q3 | msq | Algebra · splitting fields over finite fields | c;d | m=4 part=A
Let $n \ge 1$, $p$ a prime, and $K$ the splitting field of $X^n - 1$ over $\mathbb{F}_p$. Which statements are true?
- $K$ has $p^n$ elements.
- If $p \nmid n$, then $\operatorname{Aut}(K) \cong (\mathbb{Z}/n\mathbb{Z})^\times$.
- $K$ is a separable extension of $\mathbb{F}_p$.
- There is an integer $m > n$ such that $K$ is also the splitting field of $X^m - 1$ over $\mathbb{F}_p$.

### Method 1: Shortcut, finite fields are perfect and their automorphism groups are cyclic
1. **(a) false:** for $n = 2$ and $p$ odd, $X^2 - 1 = (X-1)(X+1)$ already splits, so $K = \mathbb{F}_p$ has $p$ elements, not $p^2$.
2. **(b) false:** $\operatorname{Aut}(K) = \operatorname{Gal}(K/\mathbb{F}_p)$ is always cyclic (generated by Frobenius). For $p = 3$, $n = 8$: $(\mathbb{Z}/8\mathbb{Z})^\times \cong (\mathbb{Z}/2)^2$ is not cyclic. (Here $K = \mathbb{F}_9$, since $3$ has order 2 mod 8, and $\operatorname{Aut}(K) \cong \mathbb{Z}/2$.)
3. **(c) true:** every finite field is perfect, so every algebraic extension of it is separable.
4. **(d) true:** take $m = pn$. Then $X^{pn} - 1 = (X^n - 1)^p$ in characteristic $p$, which has the same roots, hence the same splitting field. **Answer: (c), (d).**

### Method 2: The size of $K$
1. Write $n = p^e n'$ with $p \nmid n'$. The roots of $X^n - 1$ are the $n'$-th roots of unity, and $K = \mathbb{F}_{p^k}$ where $k$ is the order of $p$ modulo $n'$.
2. So $|K| = p^k$ with $k \le \varphi(n') < n$ (for $n > 1$), never $p^n$, and $\operatorname{Aut}(K) \cong \mathbb{Z}/k$, which matches $(\mathbb{Z}/n)^\times$ only when $p$ generates that group.

### Check it by computer
```python
from sympy import n_order, totient
print(n_order(3, 8), totient(8))   # 2 4: K = F_9, Aut cyclic of order 2, but (Z/8)^x has 4 elements
```

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Finite field](https://en.wikipedia.org/wiki/Finite_field)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf)

## Q4 | msq | Group theory · subgroups of $GL_2$ over a finite field | c | m=4 part=A
Let $k$ be a finite field of characteristic $p > 2$ and $G = \{g \in GL_2(k) : g e_1 = e_1\}$, the invertible matrices whose first column is $(1,0)^T$. Which statements are true?
- $G$ is a normal subgroup of $GL_2(k)$.
- $G$ is a $p$-group.
- $N = \left\{\begin{pmatrix}1 & a\\ 0 & 1\end{pmatrix} : a \in k\right\}$ is a normal subgroup of $G$.
- $G$ is abelian.

### Method 1: Shortcut, $G$ is the group of matrices $\begin{pmatrix}1 & a\\ 0 & d\end{pmatrix}$, $d \ne 0$
1. With $|k| = q \ge 3$, $G$ has $q(q-1)$ elements.
2. **(b) false:** $q - 1 \ge 2$ is prime to $p$, so $|G|$ is not a power of $p$.
3. **(c) true:** $\begin{pmatrix}1 & a\\ 0 & d\end{pmatrix} \mapsto d$ is a homomorphism $G \to k^\times$ (the $(2,2)$ entry multiplies), and its kernel is $N$. Kernels are normal.
4. **(d) false:** $\begin{pmatrix}1 & a\\ 0 & d\end{pmatrix}\begin{pmatrix}1 & b\\ 0 & e\end{pmatrix} = \begin{pmatrix}1 & b + ae\\ 0 & de\end{pmatrix}$, while the other order gives $b d + a$ in the corner. With $a = 1, b = 0, d = 1, e = -1$ these are $-1$ and $1$, different since $p > 2$.
5. **(a) false:** $G$ is the stabiliser of the vector $e_1$; conjugating by $h$ gives the stabiliser of $h e_1$. With $h$ swapping $e_1, e_2$, $hGh^{-1}$ contains $\begin{pmatrix}1 & 0\\ 1 & 1\end{pmatrix}$, which is not in $G$. **Answer: (c) only.**

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Affine group](https://en.wikipedia.org/wiki/Affine_group)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf)

## Q5 | msq | Multivariable calculus · inverse function theorem | a;b;c;d | m=4 part=A
Let $f: \mathbb{R}^2 \to \mathbb{R}^2$, $f(x,y) = (-x - y^2,\; y + x^2)$. Which statements are true?
- There are infinitely many points $(a,b)$ having an open neighbourhood $U$ on which $f$ restricts to a homeomorphism $U \to f(U)$.
- The derivative $Df$ at $(\tfrac12, \tfrac12)$ sends some nonzero tangent vector to the zero tangent vector at $(-\tfrac34, \tfrac34)$.
- There are infinitely many points $(a,b)$ such that for no open neighbourhood $U$ of $(a,b)$ is $f|_U : U \to f(U)$ a homeomorphism.
- For every differentiable curve $\gamma$ through $(0,0)$, $f \circ \gamma$ is a differentiable curve.

### Method 1: Shortcut, the Jacobian determinant is $4xy - 1$
1. $Df = \begin{pmatrix} -1 & -2y \\ 2x & 1 \end{pmatrix}$, so $\det Df = -1 + 4xy$. It vanishes exactly on the hyperbola $xy = \tfrac14$.
2. **(a) true:** at every point off the hyperbola, the inverse function theorem gives a neighbourhood on which $f$ is a diffeomorphism onto an open set.
3. **(b) true:** $f(\tfrac12, \tfrac12) = (-\tfrac34, \tfrac34)$ and $Df(\tfrac12,\tfrac12) = \begin{pmatrix} -1 & -1 \\ 1 & 1 \end{pmatrix}$ kills the nonzero vector $(1,-1)$.
4. **(c) true:** take any point $P$ on the hyperbola (infinitely many). In every small disc round $P$, $\det Df$ takes both signs, since $4xy - 1$ changes sign across the hyperbola. A homeomorphism of a disc onto an open set has local degree $+1$ everywhere or $-1$ everywhere, while at a regular point the local degree is the sign of $\det Df$. So $f$ is not a homeomorphism on any neighbourhood of $P$.
5. **(d) true:** $f$ is a polynomial map, hence differentiable, and the chain rule makes $f \circ \gamma$ differentiable. **Answer: all four.**

### Method 2: Seeing the fold in (c)
1. At a point $P = (x_0, y_0)$ with $4x_0y_0 = 1$, the kernel of $Df(P)$ is spanned by $v = (-2y_0, 1)$.
2. The derivative of $\det Df$ along $v$ is $(4y_0, 4x_0)\cdot v = 4x_0 - 8y_0^2$, nonzero except at one point of each branch. So at almost every point of the hyperbola $f$ is a Whitney fold, locally like $(u, w) \mapsto (u, w^2)$, which is two-to-one near $P$, hence not injective.

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols('x y')
F = sp.Matrix([-x - y**2, y + x**2]); J = F.jacobian([x, y]); h = sp.Rational(1, 2)
print(J.det(), F.subs({x: h, y: h}).T, J.subs({x: h, y: h}).nullspace())   # 4xy-1, (-3/4, 3/4), kernel (-1, 1)
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Inverse function theorem](https://en.wikipedia.org/wiki/Inverse_function_theorem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf)

## Q6 | msq | Real analysis · series of functions | a;c | m=4 part=A
For $x \ge 0$ let $\operatorname{FRAC}(x) = x - \lfloor x \rfloor$, the fractional part. Consider $S(x) = \displaystyle\sum_{n=1}^{\infty} \frac{\operatorname{FRAC}(x/n)}{n}$. Which statements are true?
- The series converges for every non-integer $x \ge 0$.
- The series diverges for some non-negative integer $x$.
- The series defines a continuous function on a neighbourhood of $x = \tfrac12$.
- The series defines a continuous function on a neighbourhood of $x = 1$.

### Method 1: Shortcut, for $n > x$ the fractional part is just $x/n$
1. If $n > x$ then $0 \le x/n < 1$, so $\operatorname{FRAC}(x/n) = x/n$ and the term is $x/n^2$. The tail is $x\sum 1/n^2 < \infty$, so the series converges for **every** $x \ge 0$. **(a) true, (b) false.**
2. For $0 \le x < 1$ every term is $x/n^2$, so $S(x) = x \cdot \pi^2/6$ on $[0,1)$: continuous near $\tfrac12$. **(c) true.**
3. Near $x = 1$, the terms with $n \ge 2$ are continuous there, and on $[0, 2]$ the tail $\sum_{n > 2} x/n^2$ converges uniformly, so their sum is continuous at 1. But the $n = 1$ term $\operatorname{FRAC}(x)$ jumps from values near 1 (for $x \to 1^-$) to $0$ at $x = 1$. So $S$ jumps down by 1 at $x = 1$. **(d) false. Answer: (a), (c).**

### Method 2: Numbers
1. $S(0.999) \approx 1.643$, $S(1) \approx 0.645$, $S(1.001) \approx 0.647$: a drop of about 1 at $x = 1$.
2. $S(0.5) \approx 0.8225 = 0.5 \cdot \pi^2/6$, as step 2 predicts.

### Check it by computer
```python
import math
S = lambda x, N=200000: sum((x/n - math.floor(x/n))/n for n in range(1, N))
print(S(0.999), S(1.0), S(1.001), S(0.5), 0.5*math.pi**2/6)
```

### Sources
- [Lesson: Uniform convergence](/lessons/uniform-convergence)
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf)

## Q7 | msq | Real analysis · uniform convergence | a;d | m=4 part=A
Let $f_n(x) = \dfrac{1}{1 + x^n}$. Which statements are true?
- $(f_n)$ converges uniformly on $[0, \tfrac12]$.
- $(f_n)$ converges uniformly on $[0, 1)$.
- $(f_n)$ converges uniformly on $[0, 2]$.
- $(f_n)$ converges pointwise on $[0, \infty)$.

### Method 1: Shortcut, find the pointwise limit, then the worst gap
1. Pointwise limit: $1$ for $0 \le x < 1$, $\tfrac12$ at $x = 1$, $0$ for $x > 1$. It exists everywhere on $[0,\infty)$. **(d) true.**
2. On $[0,\tfrac12]$: $|f_n - 1| = \dfrac{x^n}{1+x^n} \le 2^{-n} \to 0$. **(a) true.**
3. On $[0,1)$: $\sup_{x<1} \dfrac{x^n}{1+x^n} = \tfrac12$ for every $n$ (let $x \to 1^-$), which does not go to 0. **(b) false.**
4. On $[0,2]$: each $f_n$ is continuous but the limit jumps at $x = 1$; a uniform limit of continuous functions is continuous. **(c) false. Answer: (a), (d).**

### Check it by computer
```python
import numpy as np
xs = np.linspace(0, 1, 100001)[:-1]
for n in (10, 100, 1000):
    print(n, (xs**n/(1 + xs**n)).max())   # stays near 1/2 on [0,1)
```

### Sources
- [Lesson: Uniform convergence](/lessons/uniform-convergence)
- [Uniform convergence](https://en.wikipedia.org/wiki/Uniform_convergence)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf)

## Q8 | msq | Complex analysis · differentiability and primitives | b | m=4 part=A
Which statements are true?
- If $f$ is defined on $\mathbb{C}$ and satisfies the Cauchy–Riemann equations at $z = 0$, then $f$ is complex-differentiable at $0$.
- $\dfrac{(\sin z - z)\,\bar z^{3}}{|z|^{6}}$ is holomorphic on $0 < |z| < 1$ and has a removable singularity at $0$.
- Some holomorphic function on $\{|z| > 3\}$ has derivative $\dfrac{z}{(z-2)^2}$.
- Some holomorphic function on the upper half-plane $\{\operatorname{Im} z > 0\}$ has derivative $\dfrac{z}{(z-2)^2(z^2+4)}$.

### Method 1: Shortcut, simplify (b) and look at residues for (c), (d)
1. **(a) false:** $f(x+iy) = \sqrt{|xy|}$ is zero on both axes, so all four partial derivatives at $0$ are $0$ and the Cauchy–Riemann equations hold; but along $y = x$, $f(z)/z = |x|/(x(1+i))$ has no limit, so $f$ is not complex-differentiable at $0$.
2. **(b) true:** $\bar z^3/|z|^6 = \bar z^3/(z\bar z)^3 = 1/z^3$, so the function is $(\sin z - z)/z^3$, holomorphic for $z \ne 0$, and $\sin z - z = -z^3/6 + \dots$ gives the limit $-\tfrac16$ at $0$.
3. **(c) false:** $\dfrac{z}{(z-2)^2} = \dfrac{1}{z-2} + \dfrac{2}{(z-2)^2}$. Its integral round $|z| = 4$ is $2\pi i \ne 0$, but the integral of a derivative round a closed curve is $0$.
4. **(d) false:** $z^2 + 4 = (z - 2i)(z + 2i)$, so the given function has a pole at $2i$, which lies in the upper half-plane. A derivative of a holomorphic function is holomorphic, so it cannot have a pole there. **Answer: (b) only.**

### Check it by computer
```python
import sympy as sp
z = sp.symbols('z')
print(sp.limit((sp.sin(z) - z)/z**3, z, 0), sp.residue(z/(z-2)**2, z, 2))   # -1/6, residue 1
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Cauchy–Riemann equations](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Riemann_equations)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf)

## Q9 | msq | Commutative algebra · ideals of $\mathbb{Z}[x]$ | b | m=4 part=A
In the ring $\mathbb{Z}[x]$, which statements are true?
- Some maximal ideal $M$ satisfies $M \cap \mathbb{Z} = (0)$.
- For every maximal ideal $M$, the quotient $\mathbb{Z}[x]/M$ is finite.
- If $\mathbb{Z}[x]/I$ is finite, then $I$ is maximal.
- The ideal $(7,\; x^2 - 14x - 2)$ is maximal.

### Method 1: Shortcut, every maximal ideal contains a prime $p$ and is $(p, g)$ with $g$ irreducible mod $p$
1. Let $M$ be maximal and $F = \mathbb{Z}[x]/M = \mathbb{Z}[\alpha]$ with $\alpha = \bar x$. Suppose $M \cap \mathbb{Z} = 0$; then $\mathbb{Q} \subseteq F$. Since $\mathbb{Q}[\alpha] = F$ is a field, $\alpha$ is algebraic over $\mathbb{Q}$; clearing denominators in its minimal polynomial, $\alpha$ is integral over $\mathbb{Z}[1/N]$ for some $N$. Then all of $F$, and in particular $\mathbb{Q}$, is integral over $\mathbb{Z}[1/N]$. But $\mathbb{Z}[1/N]$ is integrally closed in $\mathbb{Q}$, and $1/p \notin \mathbb{Z}[1/N]$ for a prime $p \nmid N$: contradiction. So $M$ contains a prime $p$. **(a) false.**
2. Then $F$ is a quotient of $\mathbb{F}_p[x]$ by a maximal ideal $(\bar g)$, a finite field with $p^{\deg g}$ elements. **(b) true.**
3. **(c) false:** $I = (4, x)$ gives $\mathbb{Z}[x]/I \cong \mathbb{Z}/4$, finite but not a field.
4. **(d) false:** modulo 7, $x^2 - 14x - 2 \equiv x^2 - 2 = (x-3)(x+3)$ since $3^2 = 9 \equiv 2$. So the quotient is $\mathbb{F}_7[x]/((x-3)(x+3))$, which has zero divisors. **Answer: (b) only.**

### Method 2: Why (a) fails, in one line of examples
1. The natural guesses $(x - a)$ or $(2x - 1)$ have $\mathbb{Z}[x]/(2x-1) \cong \mathbb{Z}[\tfrac12]$, which is not a field (2 is invertible but 3 is not), so these ideals are prime but not maximal.
2. Adding a prime $p$ that does not become invertible, e.g. $(3, 2x - 1)$, gives the field $\mathbb{F}_3$, in line with step 1.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
print(sp.factor(x**2 - 14*x - 2, modulus=7))   # (x - 3)*(x + 3)
```

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Jacobson ring](https://en.wikipedia.org/wiki/Jacobson_ring)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf)

## Q10 | msq | Topology · sets of matrices | a | m=4 part=A note="For n = 1 the set U is just {1}, which is also compact; CMI's key takes n ≥ 2, where U is unbounded."
Give $M_n(\mathbb{R})$ the metric $d(A, B) = \max_{i,j} |a_{ij} - b_{ij}|$, and let $U = \{M \in M_n(\mathbb{R}) : (M - I_n)^n = 0\}$. Which statements are true?
- $U$ is closed.
- $U$ is open.
- $U$ is compact.
- $U$ is neither closed nor open.

### Method 1: Shortcut, $U$ is the zero set of polynomial equations
1. Each entry of $(M - I_n)^n$ is a polynomial in the entries of $M$, hence continuous. $U$ is the common zero set of these $n^2$ continuous functions, so it is closed. **(a) true, (d) false.**
2. **(b) false:** $I_n \in U$, but $(1+\varepsilon) I_n \notin U$ for every $\varepsilon \ne 0$, since $(\varepsilon I_n)^n = \varepsilon^n I_n \ne 0$. So no ball round $I_n$ lies in $U$.
3. **(c) false (for $n \ge 2$):** $I_n + t E_{12} \in U$ for every real $t$, because $(tE_{12})^2 = 0$. These matrices are at distance $|t|$ from $I_n$, so $U$ is unbounded, hence not compact. **Answer: (a) only.**

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Unipotent matrix](https://en.wikipedia.org/wiki/Unipotent)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf)

## Q11 | long | Group theory · essential subgroups of abelian groups | - | m=10 part=B
Let $G$ be an abelian group (written additively) and $H \le G$ a nontrivial subgroup. Call a subgroup *minimal* if it is nontrivial and has no nontrivial proper subgroup. Show that these are equivalent:
(A) every nontrivial subgroup $K \le G$ has $K \cap H \ne 0$;
(B) $H$ contains every minimal subgroup of $G$, and every element of $G/H$ has finite order.

### Method 1: Shortcut, test (A) on cyclic subgroups
1. **(A) ⇒ (B), minimal subgroups.** If $K$ is minimal, $K \cap H$ is a nontrivial subgroup of $K$, so by minimality $K \cap H = K$, i.e. $K \subseteq H$.
2. **(A) ⇒ (B), torsion quotient.** Let $x \in G$. If $x = 0$ there is nothing to do. Otherwise $\langle x \rangle \cap H \ne 0$, so $nx \in H \setminus \{0\}$ for some integer $n \ne 0$, and we may take $n > 0$. Then $n(x + H) = 0$ in $G/H$.
3. **(B) ⇒ (A).** Every nontrivial $K$ contains some $a \ne 0$, and $\langle a \rangle \cap H \subseteq K \cap H$, so it is enough to treat $K = \langle a \rangle$.
4. If $a$ has finite order $m > 1$, pick a prime $p \mid m$; then $\langle (m/p)a \rangle$ has order $p$, so it is minimal (a group of prime order has no nontrivial proper subgroup). By (B) it lies in $H$, so $K \cap H \ne 0$.
5. If $a$ has infinite order, then by (B) $n a \in H$ for some $n \ge 1$, and $na \ne 0$. So $K \cap H \ne 0$. **Done.**

### Method 2: What "minimal" means here
1. A minimal subgroup is cyclic (it is generated by any nonzero element of it) and has no nontrivial proper subgroup, so it is cyclic of prime order. ($\mathbb{Z}$ is not minimal, since $2\mathbb{Z} \subsetneq \mathbb{Z}$.)
2. So (B) says: $H$ contains every element of prime order, and $G/H$ is a torsion group. Step 4 uses the first half for torsion elements, step 5 the second half for elements of infinite order.

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [Essential subgroup (essential extension)](https://en.wikipedia.org/wiki/Essential_extension)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf)

## Q12 | long | Commutative algebra · the ring of continuous functions | - | m=10 part=B note="(D) is False: some prime (indeed maximal) ideal has empty zero set."
Let $C(\mathbb{R})$ be the ring of continuous real functions on $\mathbb{R}$. For $A \subseteq \mathbb{R}$ let $I(A) = \{f : f(a) = 0 \ \forall a \in A\}$, and for $I \subseteq C(\mathbb{R})$ let $Z(I) = \{a : f(a) = 0 \ \forall f \in I\}$.
(A) [3 marks] Show $Z(I \cap J) = Z(IJ)$ for ideals $I, J$.
(B) [2 marks] Show $I(\{a\})$ is a maximal ideal for each $a \in \mathbb{R}$.
(C) [3 marks] Show that the functions with compact support form a proper ideal whose zero set is empty.
(D) [2 marks] True or false, with justification: $Z(\mathfrak{p})$ is a single point for every prime ideal $\mathfrak{p}$.

### Method 1: Shortcut, squares and bump functions
1. **(A)** $IJ \subseteq I \cap J$, and a bigger set of functions has a smaller zero set, so $Z(I \cap J) \subseteq Z(IJ)$. Conversely, let $a \in Z(IJ)$ and $f \in I \cap J$. Then $f^2 = f \cdot f \in IJ$, so $f(a)^2 = 0$ and $f(a) = 0$. Hence $a \in Z(I \cap J)$.
2. **(B)** Evaluation $f \mapsto f(a)$ is a ring homomorphism $C(\mathbb{R}) \to \mathbb{R}$, onto (constants), with kernel $I(\{a\})$. So $C(\mathbb{R})/I(\{a\}) \cong \mathbb{R}$, a field, and the ideal is maximal.
3. **(C)** Let $C_c$ be the set of $f$ with compact support. If $f, g \in C_c$ then $\operatorname{supp}(f+g) \subseteq \operatorname{supp} f \cup \operatorname{supp} g$ (compact), and for any $h$, $\operatorname{supp}(hf) \subseteq \operatorname{supp} f$; so $C_c$ is an ideal. It is proper because $1 \notin C_c$. For any $a$, the tent function $\max(0, 1 - |x - a|)$ is in $C_c$ and is $1$ at $a$, so $a \notin Z(C_c)$; thus $Z(C_c) = \varnothing$.
4. **(D) False.** By Zorn's lemma the proper ideal $C_c$ lies in a maximal ideal $\mathfrak{m}$, which is prime. Then $Z(\mathfrak{m}) \subseteq Z(C_c) = \varnothing$, so $Z(\mathfrak{m})$ is empty, not a single point.

### Method 2: A second view of (D)
1. Every maximal ideal of $C([0,1])$ is some $I(\{a\})$, by compactness of $[0,1]$. On $\mathbb{R}$, compactness fails, and the maximal ideals containing $C_c$ are the "points at infinity" (they correspond to points of the Stone–Čech remainder $\beta\mathbb{R} \setminus \mathbb{R}$).
2. So the statement in (D) is exactly the kind of fact that is true on compact spaces and false on $\mathbb{R}$.

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Stone–Čech compactification](https://en.wikipedia.org/wiki/Stone%E2%80%93%C4%8Cech_compactification)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf)

## Q13 | long | Real analysis · a functional equation | - | m=10 part=B
Let $f, g, h: \mathbb{R} \to \mathbb{R}$ satisfy $h(f(x) + g(y)) = xy$ for all real $x, y$. $(*)$
(A) [2 marks] Show $h$ is onto.
(B) [3 marks] Show that if $f$ is continuous, $f$ is strictly monotone.
(C) [5 marks] Show that no continuous $f, g, h$ satisfy $(*)$.

### Method 1: Shortcut, injectivity, then limits at infinity
1. **(A)** Put $y = 1$: $h(f(x) + g(1)) = x$ for every $x$, so every real number is a value of $h$.
2. **(B)** If $f(x_1) = f(x_2)$, then $(*)$ with $y = 1$ gives $x_1 = x_2$. So $f$ is injective. A continuous injective function on an interval is strictly monotone (otherwise some $a < b < c$ has $f(b)$ above or below both $f(a), f(c)$, and the intermediate value theorem gives two points with the same value).
3. **(C)** Suppose all three are continuous. By (B) $f$ is strictly monotone; say increasing (the decreasing case is the same with signs swapped). If $f$ were bounded above, $f(x) \to L$ as $x \to \infty$, and by continuity of $h$, $h(f(x) + g(1)) \to h(L + g(1))$, a finite number; but the left side equals $x \to \infty$. Similarly $f$ is unbounded below (let $x \to -\infty$). So $f(\mathbb{R}) = \mathbb{R}$.
4. Now put $y = 0$: $h(f(x) + g(0)) = 0$ for all $x$. As $x$ varies, $f(x) + g(0)$ runs over all of $\mathbb{R}$, so $h \equiv 0$. This contradicts (A). **Done.**

### Method 2: Where each hypothesis is used
1. (A) needs nothing about continuity; (B) needs only $f$ continuous.
2. (C) needs $h$ continuous in step 3. Without continuity, solutions do exist: using a Hamel basis, $\mathbb{R} \cong \mathbb{R} \oplus \mathbb{R}$ as $\mathbb{Q}$-vector spaces, so there are additive $f, g$ for which $(x, y) \mapsto f(x) + g(y)$ is injective; define $h$ to be $xy$ at the point $f(x) + g(y)$ and $0$ elsewhere. So the continuity of $h$ is essential.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Intermediate value theorem](https://en.wikipedia.org/wiki/Intermediate_value_theorem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf)

## Q14 | long | Real analysis · averaging of oscillating integrals | - | m=10 part=B
Let $f: [0,1] \to \mathbb{R}$ be continuous and $g: \mathbb{R} \to \mathbb{R}$ continuous with period 1. Show that
$$\lim_{n \to \infty} \int_0^1 f(x)\, g(nx)\, dx = \left(\int_0^1 f\right)\left(\int_0^1 g\right).$$

### Method 1: Shortcut, cut $[0,1]$ into $n$ periods and freeze $f$ on each
1. Let $m = \int_0^1 g$ and $\|g\|_1 = \int_0^1 |g|$. On $[k/n, (k+1)/n]$ substitute $x = (k + t)/n$: by periodicity, $\displaystyle\int_{k/n}^{(k+1)/n} f(x) g(nx)\,dx = \frac1n \int_0^1 f\!\left(\tfrac{k+t}{n}\right) g(t)\,dt.$
2. Let $\omega(\delta) = \sup\{|f(u) - f(v)| : |u - v| \le \delta\}$; by uniform continuity, $\omega(\delta) \to 0$ as $\delta \to 0$. Replacing $f\!\left(\tfrac{k+t}{n}\right)$ by $f(k/n)$ changes each piece by at most $\tfrac1n\,\omega(1/n)\,\|g\|_1$.
3. Summing over $k = 0, \dots, n-1$: $\left|\displaystyle\int_0^1 f(x)g(nx)\,dx - m \cdot \frac1n \sum_{k=0}^{n-1} f(k/n)\right| \le \omega(1/n)\,\|g\|_1 \to 0$.
4. $\tfrac1n \sum f(k/n)$ is a Riemann sum, so it tends to $\int_0^1 f$. Hence the limit is $m \int_0^1 f$. **Done.**

### Method 2: Approximate $f$ by step functions
1. For $f = \mathbf{1}_{[a,b]}$: $\int_a^b g(nx)\,dx = \frac1n \int_{na}^{nb} g$, which is $(b - a)m$ up to an error at most $2\|g\|_1/n$ (at most two incomplete periods).
2. By linearity it holds for step functions, and a continuous $f$ is a uniform limit of step functions; the error $\int |f - s|\,|g(nx)|\,dx \le \|f - s\|_\infty \max|g|$ is small uniformly in $n$.

### Check it by computer
```python
import numpy as np
x = np.linspace(0, 1, 2_000_001)
f = np.exp(x); g = lambda t: 2 + np.sin(2*np.pi*t)**2      # ∫f = e-1, ∫g = 2.5
for n in (10, 100, 1000):
    print(n, np.trapezoid(f*g(n*x), x), (np.e - 1)*2.5)
```

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Riemann–Lebesgue lemma](https://en.wikipedia.org/wiki/Riemann%E2%80%93Lebesgue_lemma)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf)

## Q15 | long | Topology · connectedness in the plane | - | m=10 part=B note="Both statements are true."
Prove or disprove.
(A) [4 marks] If $f: \mathbb{R}^2 \to \mathbb{R}$ is continuous and takes both positive and negative values, then $f$ has infinitely many zeros.
(B) [6 marks] No continuous map $f: \mathbb{R} \to \mathbb{R}^2$ is open.

### Method 1: Shortcut, removing finitely many points does not disconnect the plane
1. **(A) True.** Suppose the zero set $Z$ is finite. $\mathbb{R}^2 \setminus Z$ is path connected (go round each missing point), so its image under $f$ is an interval in $\mathbb{R}$. It contains a positive and a negative value, hence $0$, but $f \ne 0$ off $Z$. Contradiction.
2. **(B) True.** Suppose $f$ is open. Let $U = (0,1)$ and $V = f(U)$: open, nonempty, and bounded because $V \subseteq f([0,1])$, which is compact.
3. The closure $\bar V \subseteq f([0,1])$ (a compact set is closed), so the boundary $\partial V = \bar V \setminus V \subseteq f([0,1]) \setminus f((0,1)) \subseteq \{f(0), f(1)\}$.
4. But a bounded nonempty open $V \subseteq \mathbb{R}^2$ has infinitely many boundary points: from $v \in V$, every ray leaves the bounded set $V$, and the first point where it does lies in $\partial V$; different rays give different points. Contradiction. **Done.**

### Method 2: A hands-on proof of (A)
1. Take $a, b$ with $f(a) > 0 > f(b)$, and let $\ell$ be the perpendicular bisector of $ab$.
2. For each $p \in \ell$, the broken line $a \to p \to b$ joins a positive value to a negative one, so it contains a zero of $f$ (intermediate value theorem on each segment).
3. Two such broken lines for different $p$ meet only at $a$ and $b$, where $f \ne 0$. So there are uncountably many zeros.

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Connected space](https://en.wikipedia.org/wiki/Connected_space)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf)

## Q16 | long | Complex analysis · essential singularities and the identity theorem | - | m=10 part=B note="Both statements are false."
Prove or disprove.
(A) [5 marks] If $f$ is analytic on $0 < |z| < 1$ with $f(1/n) \to 0$ and $f\!\left(\tfrac{2}{2n-1}\right) \to 1$ as $n \to \infty$, then there is a positive integer $N$ with $|z^{-N} f(z)| \to \infty$ as $z \to 0$.
(B) [5 marks] There is a nonzero entire function $f$ with $f\!\left(e^{2\pi i\, e\, n!}\right) = 0$ for all $n \ge 2025$ (here $e\,n!$ means $e$ times $n$ factorial).

### Method 1: Shortcut, (A) forces an essential singularity, (B) has zeros piling up at 1
1. **(A) False.** The two sequences tend to $0$ with different limits of $f$, so $f$ has no limit (finite or infinite) at $0$: the singularity at $0$ is neither removable nor a pole, so it is essential.
2. If $|z^{-N} f(z)| \to \infty$, then $g = z^{-N} f$ would have a pole at $0$ (a function tending to $\infty$ cannot have an essential singularity, by Casorati–Weierstrass), so $f = z^N g$ would be meromorphic at $0$ and have a limit there. Contradiction. Such $f$ exist, e.g. $f(z) = \sin^2(\pi/z)$: it is $0$ at $1/n$ and $1$ at $2/(2n-1)$. So the statement fails.
3. **(B) False.** Since $e = \sum_{k \ge 0} 1/k!$, we get $e\, n! = (\text{an integer}) + b_n$ with $b_n = \sum_{k > n} \frac{n!}{k!} = \frac{1}{n+1} + \frac{1}{(n+1)(n+2)} + \dots$, so $0 < b_n < \frac1n$ and $b_n$ is strictly decreasing.
4. Hence $z_n = e^{2\pi i e n!} = e^{2\pi i b_n}$ are distinct points tending to $1$. A nonzero entire function cannot vanish on a set with a limit point in $\mathbb{C}$ (identity theorem). So every such $f$ is $0$.

### Check it by computer
```python
import mpmath, math
mpmath.mp.dps = 60
print([float(mpmath.frac(mpmath.e*math.factorial(n))) for n in range(2, 9)])   # decreasing to 0
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Casorati–Weierstrass theorem](https://en.wikipedia.org/wiki/Casorati%E2%80%93Weierstrass_theorem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf)

## Q17 | long | Lie groups · tangent space of $SU(2)$ | - | m=10 part=B note="Directly, [A1,A2] = 2A3 and cyclically, so the induced product is twice the cross product; CMI's write-up drops the 2 and says cross product. Rescaling the basis by 1/2 gives exactly the cross product."
For $X \subseteq \mathbb{R}^n$ and $p \in X$, a tangent vector of $X$ at $p$ is $\gamma'(0)$ for a differentiable $\gamma: (-\varepsilon, \varepsilon) \to X$ with $\gamma(0) = p$; these form the tangent space. View $GL_n(\mathbb{C}) \subseteq \mathbb{R}^{2n^2}$, and let $G = \{A \in GL_2(\mathbb{C}) : A^*A = AA^* = I_2,\ \det A = 1\}$.
(A) [2 marks] Show every tangent vector of $GL_n(\mathbb{C})$ at $I_n$ is $\gamma_A'(0)$ for $\gamma_A(t) = e^{tA}$, $A$ a complex $n \times n$ matrix.
(B) [3 marks] Show the tangent space of $G$ at $I_2$ is $V = \left\{\begin{pmatrix} ia & z \\ -\bar z & -ia\end{pmatrix} : a \in \mathbb{R}, z \in \mathbb{C}\right\}$.
(C) [5 marks] Let $\Phi: G \to S^3 \subseteq \mathbb{R}^4$ be the homeomorphism $\begin{pmatrix} \alpha & \beta \\ -\bar\beta & \bar\alpha \end{pmatrix} \mapsto (\operatorname{Re}\alpha, \operatorname{Im}\alpha, \operatorname{Re}\beta, \operatorname{Im}\beta)$. Give $V$ the product $[A, B] = AB - BA$. Find the product induced by $D\Phi$ on the tangent space of $S^3$ at $\Phi(I_2)$.

### Method 1: Shortcut, differentiate the defining equations at $t = 0$
1. **(A)** If $\gamma$ is a curve in $GL_n(\mathbb{C})$ with $\gamma(0) = I_n$, put $A = \gamma'(0) \in M_n(\mathbb{C})$. Since $e^{tA} = I + tA + O(t^2)$, $\gamma_A'(0) = A = \gamma'(0)$. (And every $A$ occurs, as $GL_n(\mathbb{C})$ is open in $M_n(\mathbb{C})$.)
2. **(B), tangent vectors lie in $V$.** Let $\gamma$ be a curve in $G$ with $\gamma(0) = I$, $A = \gamma'(0)$. Differentiating $\gamma(t)^*\gamma(t) = I$ at $0$ gives $A^* + A = 0$; differentiating $\det\gamma(t) = 1$ gives $\operatorname{tr} A = 0$. A $2\times 2$ skew-Hermitian matrix has imaginary diagonal and off-diagonal entries $z, -\bar z$; trace zero makes the diagonal $ia, -ia$. So $A \in V$.
3. **(B), every element of $V$ occurs.** For $A \in V$, $(e^{tA})^* = e^{tA^*} = e^{-tA} = (e^{tA})^{-1}$ and $\det e^{tA} = e^{t\operatorname{tr}A} = 1$, so $e^{tA}$ is a curve in $G$ with velocity $A$ at $0$.
4. **(C), the derivative.** For $A \in V$ as above, $e^{tA} = I + tA + O(t^2)$ has $\alpha = 1 + iat + O(t^2)$ and $\beta = zt + O(t^2)$. So $\Phi(e^{tA}) = (1, at, t\operatorname{Re}z, t\operatorname{Im}z) + O(t^2)$, and $D\Phi(A) = (0, a, \operatorname{Re}z, \operatorname{Im}z)$. The tangent space of $S^3$ at $(1,0,0,0)$ is $\{0\} \times \mathbb{R}^3 \cong \mathbb{R}^3$, and $D\Phi$ is an isomorphism $V \to \mathbb{R}^3$.
5. **(C), the product.** Take $A_1 = \begin{pmatrix} i & 0\\ 0 & -i\end{pmatrix}$, $A_2 = \begin{pmatrix} 0 & 1\\ -1 & 0\end{pmatrix}$, $A_3 = \begin{pmatrix} 0 & i\\ i & 0\end{pmatrix}$, which $D\Phi$ sends to $e_1, e_2, e_3$. Multiplying out, $[A_1, A_2] = 2A_3$, $[A_2, A_3] = 2A_1$, $[A_3, A_1] = 2A_2$, and $[A_k, A_k] = 0$.
6. By bilinearity, the induced product on $\mathbb{R}^3$ is $u * v = 2\,(u \times v)$: twice the vector cross product. **Result: the cross product (up to the factor 2, which disappears if $\Phi$ is rescaled or the basis $A_k/2$ is used).**

### Check it by computer
```python
import sympy as sp
a, b, c, d, e, f = sp.symbols('a b c d e f', real=True)
A = lambda u: sp.Matrix([[sp.I*u[0], u[1] + sp.I*u[2]], [-(u[1] - sp.I*u[2]), -sp.I*u[0]]])
u, v = (a, b, c), (d, e, f)
w = sp.Matrix(u).cross(sp.Matrix(v))
print(sp.simplify(A(u)*A(v) - A(v)*A(u) - 2*A(tuple(w))))   # zero matrix: [A(u), A(v)] = 2 A(u x v)
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Special unitary group SU(2)](https://en.wikipedia.org/wiki/Special_unitary_group)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf)

## Q18 | long | Algebra · factoring over finite fields | - | m=10 part=B
Let $P \in \mathbb{F}_q[x]$ be monic irreducible of even degree $2d$. Show that over $\mathbb{F}_{q^2}$, $P = Q_1 Q_2$ with $Q_1, Q_2 \in \mathbb{F}_{q^2}[x]$ irreducible of degree $d$.

### Method 1: Shortcut, split the Frobenius orbit of a root into even and odd steps
1. Let $\alpha$ be a root of $P$. Then $\mathbb{F}_q(\alpha) = \mathbb{F}_{q^{2d}}$, and the roots of $P$ are $\alpha_i = \alpha^{q^i}$, $i = 0, 1, \dots, 2d - 1$, all distinct ($P$ is separable over a finite field). Let $\sigma(x) = x^q$, which generates $\operatorname{Gal}(\mathbb{F}_{q^{2d}}/\mathbb{F}_q)$ and sends $\alpha_i$ to $\alpha_{i+1}$ (indices mod $2d$).
2. Put $Q_1 = \prod_{i \text{ even}} (x - \alpha_i)$ and $Q_2 = \prod_{i \text{ odd}} (x - \alpha_i)$. Then $P = Q_1 Q_2$ and $\deg Q_1 = \deg Q_2 = d$.
3. $\sigma^2(x) = x^{q^2}$ shifts indices by 2, so it permutes the roots of $Q_1$ among themselves, and those of $Q_2$. Hence the coefficients of $Q_1, Q_2$ (symmetric functions of their roots) are fixed by $\sigma^2$, so they lie in $\mathbb{F}_{q^2}$, the fixed field of $\sigma^2$.
4. $\operatorname{Gal}(\mathbb{F}_{q^{2d}}/\mathbb{F}_{q^2}) = \langle \sigma^2 \rangle$ acts transitively on the roots of $Q_1$ (they are $\alpha, \sigma^2\alpha, \sigma^4\alpha, \dots$). The minimal polynomial of $\alpha$ over $\mathbb{F}_{q^2}$ must have all these conjugates as roots, so it is $Q_1$: $Q_1$ is irreducible. Likewise $Q_2$ is the minimal polynomial of $\alpha_1$. **Done.**

### Method 2: Degree count
1. $\alpha$ generates $\mathbb{F}_{q^{2d}}$, and $\mathbb{F}_{q^2} \subseteq \mathbb{F}_{q^{2d}}$ because $2 \mid 2d$.
2. So $[\mathbb{F}_{q^2}(\alpha) : \mathbb{F}_{q^2}] = 2d/2 = d$: every irreducible factor of $P$ over $\mathbb{F}_{q^2}$ (each is the minimal polynomial of some root, which also generates $\mathbb{F}_{q^{2d}}$) has degree $d$. With total degree $2d$, there are exactly two of them.

### Check it by computer
```python
import sympy as sp
x, w = sp.symbols('x w')
P = x**4 + x + 1                                  # irreducible over F_2, degree 4 = 2*2
print(sp.Poly(P, x, modulus=2).is_irreducible)     # True
# F_4 = F_2[w]/(w^2 + w + 1); check P = (x^2 + x + w)(x^2 + x + w + 1) there
prod = sp.expand((x**2 + x + w)*(x**2 + x + w + 1))
r = sp.Poly(sp.rem(prod, w**2 + w + 1, w), x, w, modulus=2)
print(r == sp.Poly(P, x, w, modulus=2))           # True
```

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Finite field: Frobenius and Galois group](https://en.wikipedia.org/wiki/Finite_field)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf)

## Q19 | long | Complex analysis · natural boundary of a lacunary series | - | m=10 part=B
Let $\Delta$ be the open unit disc. Show that $\sum_{n \ge 1} z^{n!}$ defines an analytic function $f$ on $\Delta$, and that $f$ has no continuous extension to any connected open set $U$ strictly containing $\Delta$.

### Method 1: Shortcut, $f$ blows up radially at every root of unity
1. **Analytic on $\Delta$.** The coefficients are $0$ or $1$, with infinitely many $1$s, so the radius of convergence is $1$ (Cauchy–Hadamard: $\limsup |c_k|^{1/k} = 1$). A power series is analytic inside its disc of convergence.
2. **Blow-up at roots of unity.** Let $\omega = e^{2\pi i p/q}$. For $n \ge q$, $q \mid n!$, so $\omega^{n!} = 1$. For $0 < r < 1$, $f(r\omega) = \sum_{n < q} (r\omega)^{n!} + \sum_{n \ge q} r^{n!}$. The first sum is bounded by $q$; the second is a sum of positive terms that tends to $+\infty$ as $r \to 1^-$ (for any $N$, it is at least $\sum_{q \le n \le N} r^{n!} \to N - q + 1$). So $|f(r\omega)| \to \infty$.
3. **$U$ meets the circle.** If $U \supsetneq \Delta$ is open and connected but contains no point of $|z| = 1$, then $U = \Delta \cup (U \cap \{|z| > 1\})$ splits $U$ into two disjoint nonempty open sets. So $U$ contains some $\zeta$ with $|\zeta| = 1$, and an open disc $D$ round $\zeta$.
4. **Conclusion.** Roots of unity are dense on the circle, so $D$ contains one, $\omega$. A continuous extension $F$ on $U$ would be continuous at $\omega$, hence bounded near $\omega$; but $F(r\omega) = f(r\omega) \to \infty$. Contradiction. **Done.**

### Check it by computer
```python
import cmath, math
f = lambda z, N=12: sum(z**math.factorial(n) for n in range(1, N))
w = cmath.exp(2j*cmath.pi/3)
for r in (0.9, 0.99, 0.999):
    print(r, abs(f(r*w)))     # grows as r -> 1
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Lacunary function](https://en.wikipedia.org/wiki/Lacunary_function)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf)

## Q20 | long | Topology · space-filling curves | - | m=10 part=B
Take as known that there is a continuous map of $I = [0,1]$ onto $I^2$.
(A) [4 marks] Show that there is a continuous map of $\mathbb{R}$ onto $\mathbb{R}^2$.
(B) [6 marks] Let $f: \mathbb{R} \to \mathbb{R}^2$ be continuous and onto, and $\Gamma = \{(x, f(x)) : x \in \mathbb{R}\} \subseteq \mathbb{R}^3$. Show that $\mathbb{R}^3 \setminus \Gamma$ is path connected.

### Method 1: Shortcut, fill bigger and bigger squares, linked by segments
1. **(A)** Let $s: I \to I^2$ be continuous and onto, and for $k \ge 1$ let $s_k: I \to S_k = [-k, k]^2$ be $s_k(t) = 2k\, s(t) - (k, k)$, also continuous and onto.
2. Define $\varphi: \mathbb{R} \to \mathbb{R}^2$ by: $\varphi(t) = s_1(0)$ for $t \le 2$; on $[2k, 2k+1]$, $\varphi(t) = s_k(t - 2k)$; on $[2k+1, 2k+2]$, $\varphi$ runs along the straight segment from $s_k(1)$ to $s_{k+1}(0)$.
3. The pieces agree at the joining points and are continuous on closed intervals, only finitely many of which meet any bounded set, so $\varphi$ is continuous (pasting lemma). Its image contains every $S_k$, and $\bigcup_k S_k = \mathbb{R}^2$, so $\varphi$ is onto.
4. **(B)** Let $P = (x_0, p)$ and $Q = (x_1, q)$ be points of $\mathbb{R}^3 \setminus \Gamma$ with $p, q \in \mathbb{R}^2$, and say $x_0 \le x_1$. The plane $\{x = c\}$ meets $\Gamma$ in exactly one point, $(c, f(c))$, so each such plane minus that point is path connected (a punctured plane).
5. If $x_0 = x_1$, join $P$ to $Q$ inside the punctured plane $\{x = x_0\}$.
6. If $x_0 < x_1$: $f$ is bounded on the compact interval $[x_0, x_1]$, so pick $w \in \mathbb{R}^2$ with $|w| > \max_{[x_0, x_1]} |f|$. The segment $\{(x, w) : x_0 \le x \le x_1\}$ misses $\Gamma$. Go from $P$ to $(x_0, w)$ in the punctured plane $\{x = x_0\}$, along the segment to $(x_1, w)$, then to $Q$ in the punctured plane $\{x = x_1\}$. **Done.**

### Method 2: Remarks
1. Part (B) does not use that $f$ is onto: the graph of any continuous map $\mathbb{R} \to \mathbb{R}^2$ has path connected complement. The point of the question is that even a graph that passes over every point of the plane (a "space-filling" graph) cannot separate $\mathbb{R}^3$.
2. In (A) the linking segments are needed because $s_k(1)$ and $s_{k+1}(0)$ need not coincide; they keep $\varphi$ continuous at the integer points.

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Space-filling curve](https://en.wikipedia.org/wiki/Space-filling_curve)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2025-solutions.pdf)
