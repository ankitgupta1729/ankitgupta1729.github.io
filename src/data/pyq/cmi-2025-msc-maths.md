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
