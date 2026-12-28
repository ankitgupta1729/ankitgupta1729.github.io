---
id: jam-2025-ma
exam: iit-jam
year: 2025
subject: Mathematics
title: IIT JAM 2025, Mathematics (MA)
paper: https://jam2025.iitd.ac.in/jam2025/MA_QP.pdf
source: official
status: verified
key: Every answer was checked against the Final Answer Key for MA published by IIT Delhi, the organising institute of JAM 2025 (https://jam2025.iitd.ac.in/jam2025/MA_FinalKey.pdf), and it matches the key printed with the paper in the JAM archive (https://jam.iitkgp.ac.in/docs/2025_MA_QP_AK.pdf). All 59 keyed answers agree with our own working; Q57 is marks to all.
marking: 60 questions, 100 marks, 3 hours. Section A has 30 single-answer MCQs (Q1 to Q10 carry 1 mark, minus 1/3 for a wrong answer; Q11 to Q30 carry 2 marks, minus 2/3). Section B has 10 multiple-select questions (Q31 to Q40, 2 marks, all correct options needed, no negative or partial marks). Section C has 20 numerical answers (Q41 to Q50 carry 1 mark, Q51 to Q60 carry 2 marks, no negative marks).
notes: Questions are restated in our own words with the exact data; open the official master paper for the exact wording. The paper's notation: Z_n is the group of integers modulo n, S_n the symmetric group, P_n(R) the real polynomials of degree at most n, U(n) the units modulo n. In Q57 JAM gave every candidate the marks; we explain why the question is ambiguous and work out both readings.
---

## Q1 | mcq | Real analysis · power series | c | m=1 neg=0.33 part=A
Find the sum $\displaystyle\sum_{n=1}^{\infty} (-1)^{n+1}\, \frac{\pi^{2n+1}}{2^{2n+1}\,(2n)!}$.
- $-\pi$
- $\frac{\pi}{4}$
- $\frac{\pi}{2}$
- $-\frac{\pi}{4}$

### Method 1: Shortcut, spot $x\cos x$ at $x = \pi/2$
1. Each term is $(-1)^{n+1}\,\dfrac{x^{2n+1}}{(2n)!}$ with $x = \frac{\pi}{2}$, because $\frac{\pi^{2n+1}}{2^{2n+1}} = \left(\frac{\pi}{2}\right)^{2n+1}$.
2. $x\cos x = \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+1}}{(2n)!} = x + \sum_{n \ge 1} (-1)^n \frac{x^{2n+1}}{(2n)!}$.
3. So the given sum (from $n = 1$, with the sign flipped) is $x - x\cos x$.
4. At $x = \frac{\pi}{2}$, $\cos x = 0$, so the sum is $\frac{\pi}{2}$. **Answer (c).**
5. The trap is to forget that the series starts at $n = 1$: the full series from $n = 0$ would give $x\cos x = 0$, which is not even an option.

### Check it by computer
```python
from math import pi, factorial
print(sum((-1)**(n+1) * pi**(2*n+1) / (2**(2*n+1) * factorial(2*n)) for n in range(1, 30)), pi/2)
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Taylor series of cosine](https://en.wikipedia.org/wiki/Taylor_series)

## Q2 | mcq | Differential equations · exact equations | b | m=1 neg=0.33 part=A
For which $N(x, y)$ is $(e^x \sin y - 2y \sin x)\,dx + N(x, y)\,dy = 0$ an exact equation?
- $N = e^x \sin y + 2\cos x$
- $N = e^x \cos y + 2\cos x$
- $N = e^x \cos y + 2\sin x$
- $N = e^x \sin y + 2\sin x$

### Method 1: Shortcut, exactness means $M_y = N_x$
1. $M = e^x \sin y - 2y\sin x$, so $M_y = e^x \cos y - 2\sin x$.
2. For (b), $N_x = e^x \cos y - 2\sin x$. They match. **Answer (b).**
3. (a) and (d) give $N_x = e^x \sin y + \dots$, wrong in $y$. (c) gives $N_x = e^x\cos y + 2\cos x$, wrong second term.

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Exact differential equation](https://en.wikipedia.org/wiki/Exact_differential_equation)

## Q3 | mcq | Real analysis · differentiability | a | m=1 neg=0.33 part=A
Let $f(x) = x\,|x|\,\left|\sin\frac1x\right|$ and $g(x) = x^2 \sin\frac1x + x\cos\frac1x$ for $x \ne 0$, with $f(0) = g(0) = 0$. Which is true?
- $f$ is differentiable at 0 and $g$ is not
- $f$ is not differentiable at 0 and $g$ is
- both are differentiable at 0
- neither is differentiable at 0

### Method 1: Shortcut, look at the difference quotient at 0
1. $\frac{f(x) - f(0)}{x} = |x|\left|\sin\frac1x\right|$, and $0 \le$ this $\le |x| \to 0$. So $f'(0) = 0$.
2. $\frac{g(x) - g(0)}{x} = x\sin\frac1x + \cos\frac1x$. The first part tends to 0, but $\cos\frac1x$ keeps swinging between $-1$ and $1$, so there is no limit. $g$ is not differentiable at 0. **Answer (a).**
3. A common slip is to think the $x\cos\frac1x$ term is "small enough"; it is small, but after dividing by $x$ it is not.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Differentiable function](https://en.wikipedia.org/wiki/Differentiable_function)

## Q4 | mcq | Real analysis · continuity | a | m=1 neg=0.33 part=A
Let $f(x) = |x|^{1/8}\left|\sin\frac1x\right|\cos x$ and $g(x) = e^x \cos\frac1x$ for $x \ne 0$, with $f(0) = 0$ and $g(0) = 1$. Which is true?
- $f$ is continuous at 0 and $g$ is not
- $f$ is not continuous at 0 and $g$ is
- both are continuous at 0
- neither is continuous at 0

### Method 1: Shortcut, squeeze $f$, then follow a sequence for $g$
1. $|f(x)| \le |x|^{1/8} \to 0 = f(0)$, so $f$ is continuous at 0.
2. Along $x_k = \frac{1}{(2k+1)\pi} \to 0$, $g(x_k) = e^{x_k}\cos((2k+1)\pi) \to -1 \ne g(0)$. So $g$ is not continuous at 0. **Answer (a).**
3. The tiny power $1/8$ in $f$ is a distraction: any positive power of $|x|$ still tends to 0.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Continuous function](https://en.wikipedia.org/wiki/Continuous_function)

## Q5 | mcq | Differential equations · repeated roots | a | m=1 neg=0.33 part=A
The general solution of $y'' - 8y' + 16y = 2e^{4x}$ is ($\alpha_1, \alpha_2$ arbitrary real constants):
- $\alpha_1 e^{4x} + \alpha_2 x e^{4x} + x^2 e^{4x}$
- $\alpha_1 e^{4x} + \alpha_2 x e^{4x} + 2x^2 e^{4x}$
- $\alpha_1 e^{-4x} + \alpha_2 e^{4x} + 2x^2 e^{4x}$
- $\alpha_1 x e^{-4x} + \alpha_2 x^2 e^{-4x} + x^2 e^{4x}$

### Method 1: Shortcut, double root 4, so try $Ax^2e^{4x}$
1. $r^2 - 8r + 16 = (r - 4)^2$: the complementary part is $\alpha_1 e^{4x} + \alpha_2 x e^{4x}$. This rules out (c) and (d).
2. Since $4$ is a double root, try $y_p = Ax^2 e^{4x}$. For $y = u e^{4x}$ the left side is $u'' e^{4x}$, so $2A = 2$ and $A = 1$. **Answer (a).**
3. (b) has $A = 2$, which forgets that $(x^2)'' = 2$ already supplies the factor 2.

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Method of undetermined coefficients](https://en.wikipedia.org/wiki/Method_of_undetermined_coefficients)

## Q6 | mcq | Linear algebra · rank of a linear map | d | m=1 neg=0.33 part=A
$T : \mathbb{R}^3 \to \mathbb{R}^3$ is $T(x, y, z) = (x + z,\ 2x + 3y + 5z,\ 2y + 2z)$. Which is true?
- $T$ is one-one but not onto
- $T$ is onto but not one-one
- $T$ is one-one and onto
- $T$ is neither one-one nor onto

### Method 1: Shortcut, one determinant decides both
1. The matrix has rows $(1, 0, 1)$, $(2, 3, 5)$, $(0, 2, 2)$.
2. Its determinant is $1(6 - 10) - 0 + 1(4 - 0) = 0$.
3. A square matrix with determinant 0 is neither injective nor surjective (for a map $\mathbb{R}^3 \to \mathbb{R}^3$ the two properties go together). **Answer (d).**
4. (a) and (b) are impossible for a linear map from a space to itself of the same finite dimension; (c) needs a non-zero determinant. Indeed $T(1, 1, -1) = 0$.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Rank–nullity theorem](https://en.wikipedia.org/wiki/Rank%E2%80%93nullity_theorem)

## Q7 | mcq | Linear algebra · eigenvectors | b | m=1 neg=0.33 part=A
$M = \begin{pmatrix} 2 & 0 & -1 \\ 4 & 1 & -4 \\ 2 & 0 & x \end{pmatrix}$ has 0 as an eigenvalue. Find $(M^4 + M)\begin{pmatrix}1\\0\\1\end{pmatrix}$.
- $(1, 0, 1)^T$
- $(2, 0, 2)^T$
- $(5, 0, 5)^T$
- $(17, 0, 17)^T$

### Method 1: Shortcut, find $x$, then notice an eigenvector
1. $\det M = 2(x - 0) - 0 + (-1)(0 - 2) = 2x + 2$. Eigenvalue 0 means $\det M = 0$, so $x = -1$.
2. Then $M(1, 0, 1)^T = (2 - 1,\ 4 - 4,\ 2 - 1)^T = (1, 0, 1)^T$: the vector is an eigenvector with eigenvalue 1.
3. So $(M^4 + M)v = (1 + 1)v = (2, 0, 2)^T$. **Answer (b).**
4. The other options would need $\lambda^4 + \lambda$ to be 1, 5 or 17; with $\lambda = 1$ it is 2. A typical slip is to use $M^4$ alone and forget the $+M$.

### Check it by computer
```python
import numpy as np
M = np.array([[2, 0, -1], [4, 1, -4], [2, 0, -1]])
print(np.linalg.det(M), (np.linalg.matrix_power(M, 4) + M) @ [1, 0, 1])
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Eigenvalues and eigenvectors](https://en.wikipedia.org/wiki/Eigenvalues_and_eigenvectors)

## Q8 | mcq | Linear algebra · matrix of a linear map | c | m=1 neg=0.33 part=A
$T : P_2(\mathbb{R}) \to P_2(\mathbb{R})$ is $T(p(x)) = p(x + 1)$, and $M$ is its matrix in the basis $\{1, x, x^2\}$. Which is true?
- $\det M = 2$
- the rank of $M$ is 2
- 1 is the only eigenvalue of $M$
- the nullity of $M$ is 2

### Method 1: Shortcut, the matrix is upper triangular with 1s on the diagonal
1. $T(1) = 1$, $T(x) = 1 + x$, $T(x^2) = 1 + 2x + x^2$. As columns: $M = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix}$.
2. Triangular, so the eigenvalues are the diagonal entries: only 1. **Answer (c).**
3. $\det M = 1$, not 2, so (a) fails; $M$ is invertible (its inverse is $p(x) \mapsto p(x - 1)$), so the rank is 3 and the nullity 0, killing (b) and (d).

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Transformation matrix](https://en.wikipedia.org/wiki/Transformation_matrix)

## Q9 | mcq | Group theory · cyclic groups | a | m=1 neg=0.33 part=A
$G$ is an abelian group of order 10 and $x_0 \in G$ has order 2. How many elements are in $X = \{x \in G : x^3 = x_0\}$?
- exactly one
- exactly two
- exactly three
- none

### Method 1: Shortcut, cubing is a bijection when $\gcd(3, 10) = 1$
1. In an abelian group, $x \mapsto x^3$ is a homomorphism. Its kernel holds elements with $x^3 = e$; their order divides both 3 and 10, so only $e$.
2. A one-one map of a finite set to itself is onto, so every element, $x_0$ included, has exactly one cube root. **Answer (a).**
3. Concretely $G \cong \mathbb{Z}_{10}$, $x_0 = 5$, and $3x \equiv 5 \pmod{10}$ has the single solution $x = 5$.

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Cyclic group](https://en.wikipedia.org/wiki/Cyclic_group)

## Q10 | mcq | Multivariable calculus · order of integration | a | m=1 neg=0.33 part=A
Evaluate $\displaystyle\int_0^1 \left( \int_{\sqrt{y}}^{1} 3e^{x^3}\, dx \right) dy$.
- $e - 1$
- $\frac{e - 1}{2}$
- $\sqrt{e} - 1$
- $\frac{\sqrt{e} - 1}{2}$

### Method 1: Shortcut, swap the order
1. The region is $0 \le y \le 1$, $\sqrt{y} \le x \le 1$, that is $0 \le x \le 1$, $0 \le y \le x^2$.
2. Integrating in $y$ first gives $\int_0^1 3x^2 e^{x^3}\, dx = \left[e^{x^3}\right]_0^1 = e - 1$. **Answer (a).**
3. $e^{x^3}$ has no elementary antiderivative, so the order given cannot be done directly; that is the hint to swap. The other options come from wrong limits such as $y \le x$.

### Check it by computer
```python
from scipy.integrate import dblquad
import numpy as np
print(dblquad(lambda x, y: 3*np.exp(x**3), 0, 1, lambda y: np.sqrt(y), 1)[0], np.e - 1)
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Fubini's theorem](https://en.wikipedia.org/wiki/Fubini%27s_theorem)

## Q11 | mcq | Differential equations · orthogonal trajectories | b | m=2 neg=0.67 part=A
$\mathcal{C}$ is the family of curves $yx^2 = \lambda$, $\lambda > 0$, in the first quadrant. Which orthogonal trajectory of $\mathcal{C}$ passes through $(2, 1)$? (All curves are taken with $x > 0$, $y > 0$.)
- $y = \frac{x^2}{4}$
- $x^2 - 2y^2 = 2$
- $x - y = 1$
- $2x - y^2 = 3$

### Method 1: Shortcut, flip the slope and integrate
1. Differentiate $yx^2 = \lambda$: $x^2 y' + 2xy = 0$, so the family has slope $y' = -\frac{2y}{x}$.
2. Orthogonal curves have slope $\frac{x}{2y}$: $2y\,dy = x\,dx$, so $y^2 = \frac{x^2}{2} + C$.
3. Through $(2, 1)$: $1 = 2 + C$, $C = -1$. Then $2y^2 = x^2 - 2$, that is $x^2 - 2y^2 = 2$. **Answer (b).**
4. (a), (c) and (d) also pass through $(2, 1)$, so the point alone does not decide. None of them has the form $y^2 - \frac{x^2}{2} =$ constant, so none meets every curve of $\mathcal{C}$ at right angles.

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Orthogonal trajectory](https://en.wikipedia.org/wiki/Orthogonal_trajectory)

## Q12 | mcq | Differential equations · homogeneous equations | b | m=2 neg=0.67 part=A
$\varphi$ on $(0, \infty)$ solves $x\,y' = (\ln y - \ln x)\,y$ with $\varphi(1) = e^2$. Find $\varphi(2)$.
- $e^2$
- $2e^3$
- $3e^2$
- $6e^3$

### Method 1: Shortcut, put $y = vx$
1. The right side depends on $y/x$: $y' = \frac{y}{x}\ln\frac{y}{x}$. With $y = vx$: $v + xv' = v\ln v$, so $xv' = v(\ln v - 1)$.
2. Let $u = \ln v - 1$; then $u' = v'/v$, so $xu' = u$ and $u = Cx$. That is $\ln\frac{y}{x} = 1 + Cx$.
3. At $x = 1$: $\ln e^2 = 2 = 1 + C$, so $C = 1$ and $y = x\,e^{1 + x}$.
4. $\varphi(2) = 2e^3$. **Answer (b).**
5. (d) doubles once too often; (a) and (c) keep the exponent at 2, as if $y/x$ were constant.

### Method 2: Check the solution
1. $y = xe^{1+x}$ gives $y' = e^{1+x}(1 + x)$, so $xy' = xe^{1+x}(1 + x)$.
2. $\ln y - \ln x = 1 + x$, so the right side is $(1 + x)\,xe^{1+x}$. They agree, and $y(1) = e^2$.

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Homogeneous differential equation](https://en.wikipedia.org/wiki/Homogeneous_differential_equation)

## Q13 | mcq | Group theory · counting in S4 | b | m=2 neg=0.67 part=A
$X = \{x \in S_4 : x^3 = \mathrm{id}\}$ has $m$ elements and $Y = \{x \in S_4 : x^2 \ne \mathrm{id}\}$ has $n$ elements. Which is true?
- $m$ even, $n$ even
- $m$ odd, $n$ even
- $m$ even, $n$ odd
- $m$ odd, $n$ odd

### Method 1: Shortcut, count by cycle type
1. Cycle types in $S_4$: identity (1), transpositions (6), double transpositions (3), 3-cycles (8), 4-cycles (6). Total 24.
2. $x^3 = \mathrm{id}$ means order 1 or 3: $m = 1 + 8 = 9$, odd.
3. $x^2 \ne \mathrm{id}$ means order 3 or 4: $n = 8 + 6 = 14$, even. **Answer (b).**
4. Forgetting the identity in $X$ gives $m = 8$ and option (a).

### Check it by computer
```python
from itertools import permutations
P = list(permutations(range(4)))
comp = lambda a, b: tuple(a[b[i]] for i in range(4))
e = tuple(range(4))
m = sum(comp(p, comp(p, p)) == e for p in P); n = sum(comp(p, p) != e for p in P)
print(m, n)
```

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Symmetric group](https://en.wikipedia.org/wiki/Symmetric_group)

## Q14 | mcq | Differential equations · autonomous equations | c | m=2 neg=0.67 part=A
$\varphi : \mathbb{R} \to \mathbb{R}$ solves $y' = (y - 1)(y - 3)$ with $\varphi(0) = 2$. Which is true?
- $\lim_{x\to\infty}\varphi(x) = 0$
- $\lim_{x\to\ln\sqrt2}\varphi(x) = 1$
- $\lim_{x\to-\infty}\varphi(x) = 3$
- $\lim_{x\to\ln(1/\sqrt2)}\varphi(x) = 6$

### Method 1: Shortcut, phase line
1. $y = 1$ and $y = 3$ are constant solutions, so a solution starting at 2 stays between them.
2. Between 1 and 3 the slope $(y - 1)(y - 3)$ is negative, so $\varphi$ decreases: it tends to 3 as $x \to -\infty$ and to 1 as $x \to \infty$. **Answer (c).**
3. (a) is below 1, impossible.

### Method 2: Solve exactly
1. Partial fractions: $\frac{dy}{(y-1)(y-3)} = \frac12\left(\frac{1}{y-3} - \frac{1}{y-1}\right)dy$, so $\frac{y - 3}{y - 1} = Ce^{2x}$; $\varphi(0) = 2$ gives $C = -1$.
2. $\varphi(x) = \frac{3 + e^{2x}}{1 + e^{2x}}$.
3. At $x = \ln\sqrt2$, $e^{2x} = 2$ and $\varphi = \frac53 \ne 1$, so (b) fails. At $x = \ln\frac{1}{\sqrt2}$, $e^{2x} = \frac12$ and $\varphi = \frac73 \ne 6$, so (d) fails.

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Logistic-type equations: separation of variables](https://en.wikipedia.org/wiki/Separation_of_variables)

## Q15 | mcq | Linear algebra · rank and consistency | a | m=2 neg=0.67 part=A
$M = \begin{pmatrix} 6 & 2 & -6 & 8 \\ 5 & 3 & -9 & 8 \\ 3 & 1 & -2 & 4 \end{pmatrix}$ is the coefficient matrix of the system $S$: $Mx = (8, 16, 32)^T$ with $x = (x_1, x_2, x_3, x_4)^T$. Which is true?
- rank $M = 3$ and $S$ has a solution
- rank $M = 3$ and $S$ has no solution
- rank $M = 2$ and $S$ has a solution
- rank $M = 2$ and $S$ has no solution

### Method 1: Shortcut, a $3 \times 3$ minor
1. Take columns 1, 2, 3: $\det\begin{pmatrix} 6 & 2 & -6 \\ 5 & 3 & -9 \\ 3 & 1 & -2 \end{pmatrix} = 6(-6 + 9) - 2(-10 + 27) + (-6)(5 - 9) = 18 - 34 + 24 = 8 \ne 0$.
2. So rank $M = 3$, the number of rows. The columns then span $\mathbb{R}^3$, so every right-hand side, $(8, 16, 32)^T$ included, is reached. **Answer (a).**
3. (b) is impossible: a $3 \times 4$ matrix of rank 3 is onto $\mathbb{R}^3$. (c), (d) have the wrong rank.

### Check it by computer
```python
import numpy as np
M = np.array([[6, 2, -6, 8], [5, 3, -9, 8], [3, 1, -2, 4]]); b = [8, 16, 32]
print(np.linalg.matrix_rank(M), np.linalg.matrix_rank(np.column_stack([M, b])))
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Rouché–Capelli theorem](https://en.wikipedia.org/wiki/Rouch%C3%A9%E2%80%93Capelli_theorem)

## Q16 | mcq | Linear algebra · eigenvalues | b | m=2 neg=0.67 part=A
$M = \begin{pmatrix} -2 & 0 & 0 \\ 3 & 2 & 3 \\ 4 & -1 & x \end{pmatrix}$ has eigenvalues $-2$ and $3$, and $M^3 (0, 1, 1)^T = (0, 125, 125)^T$. Which is true?
- $x = 5$ and $M^2 + M$ is invertible
- $x \ne 5$ and $M^2 + M$ is invertible
- $x = 5$ and $M^2 + M$ is not invertible
- $x \ne 5$ and $M^2 + M$ is not invertible

### Method 1: Shortcut, expand along the first row
1. $\det(M - \lambda I) = (-2 - \lambda)\left[(2 - \lambda)(x - \lambda) + 3\right]$.
2. $\lambda = 3$ must be a root of the bracket: $(-1)(x - 3) + 3 = 0$, so $x = 6 \ne 5$.
3. Then the bracket is $\lambda^2 - 8\lambda + 15 = (\lambda - 3)(\lambda - 5)$, so the eigenvalues are $-2, 3, 5$. (The given $M^3(0,1,1)^T = 5^3 (0,1,1)^T$ just confirms that $(0,1,1)^T$ is an eigenvector for 5.)
4. $M^2 + M$ has eigenvalues $\lambda^2 + \lambda = 2, 12, 30$, none zero, so it is invertible. **Answer (b).**
5. Taking $x = 5$ from the 125 (thinking "5 is the third eigenvalue, so $x = 5$") is the trap: $x$ is a matrix entry, not an eigenvalue. $M^2 + M$ would fail only if $-1$ or $0$ were an eigenvalue.

### Check it by computer
```python
import numpy as np
M = np.array([[-2, 0, 0], [3, 2, 3], [4, -1, 6]])
print(np.round(np.linalg.eigvals(M), 6), np.linalg.matrix_power(M, 3) @ [0, 1, 1], round(np.linalg.det(M @ M + M)))
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Characteristic polynomial](https://en.wikipedia.org/wiki/Characteristic_polynomial)

## Q17 | mcq | Real analysis · convexity and extrema | b | m=2 neg=0.67 part=A
How many local minima does $f(x) = 10x^2 + e^x - \sin(2x) - \cos x$ have on $\mathbb{R}$?
- 0
- 1
- 2
- 3 or more

### Method 1: Shortcut, $f'' > 0$ everywhere
1. $f''(x) = 20 + e^x + 4\sin(2x) + \cos x \ge 20 + 0 - 4 - 1 = 15 > 0$.
2. So $f'$ is strictly increasing, and $f'(x) = 20x + e^x - 2\cos 2x + \sin x$ goes from $-\infty$ to $+\infty$: it has exactly one zero.
3. A strictly convex function has at most one local minimum, and here exactly one. **Answer (b).**
4. The wiggly terms tempt you to expect several critical points, but they are bounded and cannot beat $20x$.

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Convex function](https://en.wikipedia.org/wiki/Convex_function)

## Q18 | mcq | Real analysis · series | d | m=2 neg=0.67 part=A
Let $x_n = (-1)^n \cos\frac1n$ and $y_n = \sum_{k=1}^{n} \frac{1}{n + k}$. Which is true?
- $\sum x_n$ converges, $\sum y_n$ does not
- $\sum x_n$ does not converge, $\sum y_n$ converges
- both converge
- neither converges

### Method 1: Shortcut, the terms must tend to 0
1. $|x_n| = \cos\frac1n \to 1$, so $x_n \not\to 0$ and $\sum x_n$ diverges.
2. $y_n$ is a Riemann sum: $y_n = \frac1n\sum_{k=1}^n \frac{1}{1 + k/n} \to \int_0^1 \frac{dx}{1 + x} = \ln 2 \ne 0$. So $\sum y_n$ diverges too. **Answer (d).**
3. The alternating sign in $x_n$ invites the Leibniz test, but that test needs the terms to go to 0, which fails here.

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Term test for divergence](https://en.wikipedia.org/wiki/Term_test)

## Q19 | mcq | Real analysis · recursive sequences | d | m=2 neg=0.67 part=A
$x_1 = \frac52$ and $x_{n+1} = \frac15(x_n^2 + 6)$. Which is true?
- increasing and unbounded
- not increasing and unbounded
- not decreasing and bounded
- decreasing and bounded

### Method 1: Shortcut, fixed points 2 and 3
1. Fixed points: $x = \frac{x^2 + 6}{5}$ gives $x^2 - 5x + 6 = 0$, so $x = 2$ or $3$.
2. $x_{n+1} - x_n = \frac{(x_n - 2)(x_n - 3)}{5}$, negative when $2 < x_n < 3$.
3. If $2 < x_n < 3$ then $x_{n+1} = \frac{x_n^2 + 6}{5}$ lies between $\frac{10}{5} = 2$ and $\frac{15}{5} = 3$. Starting at $2.5$, all terms stay in $(2, 3)$ and keep decreasing. **Answer (d).**
4. Indeed $x_2 = 2.45 < x_1$; the sequence falls to the limit 2.

### Check it by computer
```python
x = 2.5; xs = [x]
for _ in range(8): x = (x*x + 6)/5; xs.append(round(x, 4))
print(xs)
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Monotone convergence theorem](https://en.wikipedia.org/wiki/Monotone_convergence_theorem)

## Q20 | mcq | Real analysis · Cauchy sequences | a | m=2 neg=0.67 part=A
$x_1 = 2$ and $x_{n+1} = 2 + \frac{1}{2x_n}$. Which is true?
- $x_{n+1} \ge \frac{4}{x_n}$ for all $n$, and $(x_n)$ is Cauchy
- $x_{n+1} < \frac{4}{x_n}$ for some $n$, and $(x_n)$ is Cauchy
- $x_{n+1} \ge \frac{4}{x_n}$ for all $n$, and $(x_n)$ is not Cauchy
- $x_{n+1} < \frac{4}{x_n}$ for some $n$, and $(x_n)$ is not Cauchy

### Method 1: Shortcut, rewrite the inequality and use a contraction
1. $x_n x_{n+1} = 2x_n + \frac12$. All terms are at least 2 (each is 2 plus something positive), so $x_n x_{n+1} \ge 4.5 > 4$, which is $x_{n+1} \ge \frac{4}{x_n}$.
2. $|x_{n+2} - x_{n+1}| = \frac{|x_n - x_{n+1}|}{2x_n x_{n+1}} \le \frac{1}{9}|x_{n+1} - x_n|$. Differences shrink geometrically, so the sequence is Cauchy. **Answer (a).**
3. It converges to the positive root of $2L^2 - 4L - 1 = 0$, $L = 1 + \frac{\sqrt6}{2} \approx 2.2247$. Options (c), (d) contradict this; (b), (d) contradict step 1.

### Check it by computer
```python
x = 2.0
for n in range(10):
    y = 2 + 1/(2*x); print(round(y, 6), y >= 4/x); x = y
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Cauchy sequence](https://en.wikipedia.org/wiki/Cauchy_sequence)

## Q21 | mcq | Real analysis · subsequences | b | m=2 neg=0.67 part=A
Let $x_n = (-1)^n \dfrac{3^n}{n^3}$ and $y_n = \left(4^n + (-1)^n 3^n\right)^{1/n}$. Which is true?
- $(x_n)$ has a convergent subsequence, and no subsequence of $(y_n)$ converges
- no subsequence of $(x_n)$ converges, and $(y_n)$ has a convergent subsequence
- both have convergent subsequences
- neither has a convergent subsequence

### Method 1: Shortcut, $|x_n| \to \infty$ and $y_n \to 4$
1. $\frac{3^n}{n^3} \to \infty$ (exponentials beat powers), so every subsequence of $(x_n)$ is unbounded and none converges.
2. $y_n = 4\left(1 + (-1)^n (3/4)^n\right)^{1/n}$, and the bracket tends to 1, so $y_n \to 4$; the whole sequence, hence any subsequence, converges. **Answer (b).**
3. (a) and (c) would need a bounded subsequence of $(x_n)$; Bolzano–Weierstrass only helps for bounded sequences. (d) ignores that $(y_n)$ converges.

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Bolzano–Weierstrass theorem](https://en.wikipedia.org/wiki/Bolzano%E2%80%93Weierstrass_theorem)

## Q22 | mcq | Linear algebra · permuting columns | c | m=2 neg=0.67 part=A
$M = (m_{ij})$ is a real invertible $3 \times 3$ matrix and $\sigma \in S_3$ is $\sigma(1) = 2$, $\sigma(2) = 3$, $\sigma(3) = 1$. Define $M_\sigma = (n_{ij})$ by $n_{ij} = m_{i\,\sigma(j)}$. Which is true?
- $\det M = \det M_\sigma$ and the nullity of $M - M_\sigma$ is 0
- $\det M = -\det M_\sigma$ and the nullity of $M - M_\sigma$ is 1
- $\det M = \det M_\sigma$ and the nullity of $M - M_\sigma$ is 1
- $\det M = -\det M_\sigma$ and the nullity of $M - M_\sigma$ is 0

### Method 1: Shortcut, $M_\sigma = MP$ with $P$ a 3-cycle
1. Column $j$ of $M_\sigma$ is column $\sigma(j)$ of $M$, so $M_\sigma = MP$ where $P$ is the permutation matrix of a 3-cycle.
2. A 3-cycle is even, so $\det P = 1$ and $\det M_\sigma = \det M$.
3. $M - M_\sigma = M(I - P)$. $M$ is invertible, so the nullity equals that of $I - P$. $P$ fixes exactly the line through $(1, 1, 1)^T$ (its eigenvalues are $1, \omega, \omega^2$), so the nullity is 1. **Answer (c).**
4. (b), (d) treat the 3-cycle as odd (that would be a transposition). (a) forgets that every column-permuted copy agrees with $M$ on $(1,1,1)^T$: $M(1,1,1)^T = M_\sigma(1,1,1)^T$, both being the sum of the columns.

### Check it by computer
```python
import numpy as np
M = np.random.default_rng(0).normal(size=(3, 3)); Ms = M[:, [1, 2, 0]]
print(np.isclose(np.linalg.det(M), np.linalg.det(Ms)), 3 - np.linalg.matrix_rank(M - Ms))
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Permutation matrix](https://en.wikipedia.org/wiki/Permutation_matrix)

## Q23 | mcq | Group theory · homomorphisms and the circle group | a | m=2 neg=0.67 part=A
$\mathbb{R}/\mathbb{Z}$ is the quotient of the additive group $\mathbb{R}$ by $\mathbb{Z}$. Let $m$ be the number of one-one homomorphisms $\mathbb{Z}_3 \to \mathbb{R}/\mathbb{Z}$ and $n$ the number of homomorphisms $\mathbb{R}/\mathbb{Z} \to \mathbb{Z}_3$. Which is true?
- $m = 2$, $n = 1$
- $m = 3$, $n = 3$
- $m = 2$, $n = 3$
- $m = 1$, $n = 1$

### Method 1: Shortcut, elements of order 3, and divisibility
1. A homomorphism from $\mathbb{Z}_3$ is fixed by the image of $\bar1$, which must have order dividing 3; it is one-one exactly when that order is 3. In $\mathbb{R}/\mathbb{Z}$ the elements of order 3 are $\frac13 + \mathbb{Z}$ and $\frac23 + \mathbb{Z}$, so $m = 2$.
2. $\mathbb{R}/\mathbb{Z}$ is divisible: every element is $3$ times some element. Its image in $\mathbb{Z}_3$ would then consist of elements of the form $3a = 0$. So only the zero map exists: $n = 1$. **Answer (a).**
3. (b) and (c) count three maps into $\mathbb{Z}_3$, as if $\mathbb{R}/\mathbb{Z}$ had a quotient of order 3; it has none. (d) forgets $\frac23 + \mathbb{Z}$.

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Divisible group](https://en.wikipedia.org/wiki/Divisible_group)

## Q24 | mcq | Linear algebra · kernels of linear functionals | c | m=2 neg=0.67 part=A
$f_1, f_2, f_3 : \mathbb{R}^4 \to \mathbb{R}$ are non-zero linear maps with $\ker f_1 \subseteq \ker f_2 \cap \ker f_3$. $T : \mathbb{R}^4 \to \mathbb{R}^3$ is $T(v) = (f_1(v), f_2(v), f_3(v))$. The nullity of $T$ is
- 1
- 2
- 3
- 4

### Method 1: Shortcut, all three kernels are the same hyperplane
1. A non-zero functional on $\mathbb{R}^4$ has a 3-dimensional kernel. $\ker f_1 \subseteq \ker f_2$ and both are 3-dimensional, so they are equal; likewise $\ker f_3 = \ker f_1$.
2. $\ker T = \ker f_1 \cap \ker f_2 \cap \ker f_3 = \ker f_1$, of dimension 3. **Answer (c).**
3. (a) is what you get for three independent functionals; the condition makes them multiples of one another, so rank $T = 1$.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Linear form](https://en.wikipedia.org/wiki/Linear_form)

## Q25 | mcq | Real analysis · ratio test | a | m=2 neg=0.67 part=A
$x_1 = 1$ and $x_{n+1} = \left(\frac12 + \frac{\sin^2 n}{n}\right)x_n$. Which is true?
- $\sum x_n$ converges
- $\sum x_n$ does not converge
- $\sum x_n^2$ does not converge
- $\sum x_n x_{n+1}$ does not converge

### Method 1: Shortcut, ratio tends to $\frac12$
1. $\frac{x_{n+1}}{x_n} = \frac12 + \frac{\sin^2 n}{n} \to \frac12 < 1$, and all terms are positive.
2. Ratio test: $\sum x_n$ converges. **Answer (a).**
3. Then $x_n \to 0$, so eventually $x_n^2 \le x_n$ and $x_n x_{n+1} \le x_n$: both those series converge too, so (c) and (d) are false, and (b) contradicts step 2.

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Ratio test](https://en.wikipedia.org/wiki/Ratio_test)

## Q26 | mcq | Real analysis · telescoping series | b | m=2 neg=0.67 part=A
$x_1 > 0$ and $x_{n+1} = x_n + 4$. If $\displaystyle\lim_{n\to\infty}\left(\frac{1}{x_2x_3} + \frac{1}{x_3x_4} + \dots + \frac{1}{x_{n+1}x_{n+2}}\right) = \frac{1}{24}$, find $x_1$.
- 1
- 2
- 3
- 8

### Method 1: Shortcut, telescope with step 4
1. $\frac{1}{x_kx_{k+1}} = \frac14\left(\frac{1}{x_k} - \frac{1}{x_{k+1}}\right)$, since $x_{k+1} - x_k = 4$.
2. The sum is $\frac14\left(\frac{1}{x_2} - \frac{1}{x_{n+2}}\right) \to \frac{1}{4x_2}$, because $x_n \to \infty$.
3. $\frac{1}{4x_2} = \frac{1}{24}$ gives $x_2 = 6$, so $x_1 = 2$. **Answer (b).**
4. Starting the telescoping at $x_1$ instead of $x_2$ gives $x_1 = 6$, not an option. The other options give $x_2 = 5, 7, 12$ and sums $\frac{1}{20}, \frac{1}{28}, \frac{1}{48}$.

### Check it by computer
```python
x1 = 2; xs = [x1 + 4*k for k in range(200001)]
print(sum(1/(xs[k]*xs[k+1]) for k in range(1, 200000)), 1/24)
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Telescoping series](https://en.wikipedia.org/wiki/Telescoping_series)

## Q27 | mcq | Multivariable calculus · local extrema | c | m=2 neg=0.67 part=A
$f(x, y) = e^{y}\,(x^2 + y^2)$ on $\mathbb{R}^2$. Which is true?
- $f$ has exactly 2 points of local minimum
- $f$ has exactly 2 points of local maximum
- $f$ has exactly 1 point of local minimum
- $f$ has exactly 1 point of local maximum

### Method 1: Shortcut, critical points and the Hessian
1. $f_x = 2xe^y$ and $f_y = e^y(x^2 + y^2 + 2y)$. Both vanish when $x = 0$ and $y^2 + 2y = 0$: the points $(0, 0)$ and $(0, -2)$.
2. At $(0, 0)$, $f = 0$ and $f \ge 0$ everywhere, so it is a local (indeed global) minimum.
3. At $(0, -2)$: $f_{xx} = 2e^{-2} > 0$, $f_{xy} = 0$, $f_{yy} = e^y(x^2 + y^2 + 4y + 2) = -2e^{-2} < 0$. The Hessian has determinant $< 0$: a saddle point.
4. So exactly one local minimum and no local maximum. **Answer (c).**
5. (a) counts the saddle as a minimum; (b), (d) have no basis since there is no maximum at all.

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols('x y'); f = sp.exp(y)*(x**2 + y**2)
for p in sp.solve([f.diff(x), f.diff(y)], [x, y], dict=True):
    H = sp.hessian(f, (x, y)).subs(p); print(p, H.det(), H[0, 0])
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Second partial derivative test](https://en.wikipedia.org/wiki/Second_partial_derivative_test)

## Q28 | mcq | Multivariable calculus · volumes | b | m=2 neg=0.67 part=A
$\Omega$ lies in the first octant and is bounded by $z = x^2 + y^2$, $z = 4$, $x = 0$ and $y = 0$. Its volume is
- $\pi$
- $2\pi$
- $3\pi$
- $4\pi$

### Method 1: Shortcut, a quarter of the region inside the paraboloid
1. In cylindrical coordinates the solid is $0 \le \theta \le \frac{\pi}{2}$, $0 \le r \le 2$, $r^2 \le z \le 4$.
2. Volume $= \int_0^{\pi/2}\int_0^2 (4 - r^2)\,r\,dr\,d\theta = \frac{\pi}{2}\left[2r^2 - \frac{r^4}{4}\right]_0^2 = \frac{\pi}{2}(8 - 4) = 2\pi$. **Answer (b).**
3. Quick check: the quarter cylinder $r \le 2$, $0 \le z \le 4$ has volume $\frac14 \cdot \pi \cdot 2^2 \cdot 4 = 4\pi$, and the paraboloid splits it exactly in half, so $\Omega$ has $2\pi$. (d) is the whole quarter cylinder; (a) and (c) come from slips in the limits.

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Cylindrical coordinate system](https://en.wikipedia.org/wiki/Cylindrical_coordinate_system)

## Q29 | mcq | Differential equations · integral equations | a | m=2 neg=0.67 part=A
$\varphi$ is continuous on $[0, \infty)$ and $\varphi(x) = \int_0^x \varphi(t)\,dt + \sin x$. Find $\lim_{x\to\pi/2}\left(2\varphi(x) - e^x\right)$.
- 1
- 2
- 3
- 4

### Method 1: Shortcut, differentiate to get a linear ODE
1. Differentiating, $\varphi' = \varphi + \cos x$, and putting $x = 0$ gives $\varphi(0) = 0$.
2. Try $\varphi = Ae^x + B\cos x + C\sin x$: matching gives $C = -B$ and $C = B + 1$, so $B = -\frac12$, $C = \frac12$; then $\varphi(0) = 0$ gives $A = \frac12$.
3. $2\varphi(x) - e^x = \sin x - \cos x$, which tends to $1 - 0 = 1$ at $\frac{\pi}{2}$. **Answer (a).**
4. Forgetting the initial condition leaves $A$ free and makes the limit look undetermined; the integral equation pins $\varphi(0) = 0$.

### Check it by computer
```python
import sympy as sp
x, t = sp.symbols('x t'); phi = (sp.exp(x) - sp.cos(x) + sp.sin(x))/2
print(sp.simplify(sp.integrate(phi.subs(x, t), (t, 0, x)) + sp.sin(x) - phi), (2*phi - sp.exp(x)).subs(x, sp.pi/2))
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Volterra integral equation](https://en.wikipedia.org/wiki/Volterra_integral_equation)

## Q30 | mcq | Real analysis · counting roots | c | m=2 neg=0.67 part=A
How many real $x$ satisfy $8x^2 + x^4 + x^8 = \cos x$?
- 0
- 1
- 2
- 3 or more

### Method 1: Shortcut, an even function that rises from $-1$
1. Let $g(x) = 8x^2 + x^4 + x^8 - \cos x$. It is even and $g(0) = -1 < 0$.
2. For $x > 0$: $g'(x) = 16x + 4x^3 + 8x^7 + \sin x > 0$ (for $0 < x \le 1$ every term is positive; for $x > 1$, $16x > 1 \ge -\sin x$). So $g$ increases on $(0, \infty)$ and $g(1) = 10 - \cos 1 > 0$.
3. Exactly one positive root, and by symmetry one negative root: 2 in all. **Answer (c).**
4. Since $g$ is even and $g(0) \ne 0$, roots come in pairs $\pm x$, so (b) is impossible; step 2 allows only one positive root, which rules out (d). (a) ignores that $g$ changes sign.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Intermediate value theorem](https://en.wikipedia.org/wiki/Intermediate_value_theorem)

## Q31 | msq | Multivariable calculus · limits and differentiability | a;c;d | m=2 part=B
$f(x, y) = \dfrac{xy^2 + y^5}{x^2 + y^4}$ for $(x, y) \ne (0, 0)$ and $f(0, 0) = 0$. Which are true?
- $\lim_{x\to0}\lim_{y\to0} f(x, y)$ and $\lim_{y\to0}\lim_{x\to0} f(x, y)$ both exist
- exactly one of $f_x(0,0)$, $f_y(0,0)$ exists
- both $f_x(0,0)$ and $f_y(0,0)$ exist
- $f$ is not differentiable at $(0, 0)$

### Method 1: Shortcut, test the axes and the curve $x = y^2$
1. For fixed $x \ne 0$, $f(x, y) \to 0$ as $y \to 0$; then the outer limit is 0. For fixed $y \ne 0$, $f(x, y) \to \frac{y^5}{y^4} = y$ as $x \to 0$, which tends to 0. Both iterated limits exist, so (a) is true.
2. $f(x, 0) = 0$ gives $f_x(0,0) = 0$; $f(0, y) = y$ gives $f_y(0,0) = 1$. Both exist: (c) true, (b) false.
3. Along $x = y^2$: $f = \frac{y^4 + y^5}{2y^4} = \frac{1 + y}{2} \to \frac12 \ne f(0,0)$. So $f$ is not even continuous at the origin, hence not differentiable: (d) true. **Answer (a), (c), (d).**

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Iterated limit](https://en.wikipedia.org/wiki/Iterated_limit)

## Q32 | msq | Differential equations · integrating factors | a;b;c | m=2 part=B
$M, N, \mu, w : \mathbb{R}^2 \to \mathbb{R}$ have continuous partial derivatives and $\mu M\,dx + \mu N\,dy = dw$. Which are true?
- $\mu w$ is an integrating factor of $M\,dx + N\,dy = 0$
- $\mu w^2$ is an integrating factor of $M\,dx + N\,dy = 0$
- $w(x, y) = w(0,0) + \int_0^x (\mu M)(s, 0)\,ds + \int_0^y (\mu N)(x, t)\,dt$ for all $(x, y)$
- $w(x, y) = w(0,0) + \int_0^x (\mu M)(s, y)\,ds + \int_0^x (\mu N)(0, t)\,dt$ for all $(x, y)$ (both upper limits are $x$, as printed)

### Method 1: Shortcut, multiply $dw$ by a function of $w$
1. $(\mu w)M\,dx + (\mu w)N\,dy = w\,dw = d\!\left(\frac{w^2}{2}\right)$: exact, so (a) is true.
2. $(\mu w^2)(M\,dx + N\,dy) = w^2\,dw = d\!\left(\frac{w^3}{3}\right)$: (b) is true. In general $\mu\,g(w)$ works for any continuous $g$.
3. Since $w_x = \mu M$ and $w_y = \mu N$, integrate along $(0,0) \to (x, 0) \to (x, y)$: the first leg gives $\int_0^x w_x(s, 0)\,ds$, the second $\int_0^y w_y(x, t)\,dt$. That is (c), true.
4. (d) would be right along $(0,0) \to (0, y) \to (x, y)$ only if the second integral ran from 0 to $y$; with upper limit $x$ it fails. Example: $\mu = 1$, $M = 0$, $N = 1$, $w = y$: (d) gives $w(x, y) = x$. **Answer (a), (b), (c).**

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Integrating factor](https://en.wikipedia.org/wiki/Integrating_factor)

## Q33 | msq | Differential equations · Bernoulli equation | a;b;d | m=2 part=B
$\varphi : (-1, \infty) \to (0, \infty)$ solves $y' - 2ye^x = 2e^x\sqrt{y}$ with $\varphi(0) = 1$. Which are true?
- $\varphi$ is unbounded
- $\lim_{x\to\ln2}\varphi(x) = (2e - 1)^2$
- $\lim_{x\to\ln2}\varphi(x) = \sqrt{2e - 1}$
- $\varphi$ is strictly increasing on $(0, \infty)$

### Method 1: Shortcut, substitute $v = \sqrt{y}$
1. $y = v^2$, $y' = 2vv'$: dividing by $2v$ gives $v' - ve^x = e^x$, that is $(v + 1)' = e^x(v + 1)$.
2. So $v + 1 = Ce^{e^x}$; $v(0) = 1$ gives $2 = Ce$, so $v = 2e^{e^x - 1} - 1$ and $\varphi = \left(2e^{e^x - 1} - 1\right)^2$.
3. At $x = \ln 2$: $e^x = 2$, $v = 2e - 1$, so $\varphi = (2e - 1)^2$. (b) true, (c) false.
4. $v$ is increasing and positive for $x > -1$ (at $x = -1$, $2e^{e^{-1}-1} - 1 \approx 0.06 > 0$), so $\varphi = v^2$ is strictly increasing, and it grows without bound as $x \to \infty$. (a) and (d) true. **Answer (a), (b), (d).**

### Check it by computer
```python
import numpy as np
phi = lambda x: (2*np.exp(np.exp(x) - 1) - 1)**2
x = 0.3; h = 1e-6
lhs = (phi(x + h) - phi(x - h))/(2*h) - 2*phi(x)*np.exp(x); rhs = 2*np.exp(x)*np.sqrt(phi(x))
print(phi(0), np.isclose(lhs, rhs), phi(np.log(2)), (2*np.e - 1)**2)
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Bernoulli differential equation](https://en.wikipedia.org/wiki/Bernoulli_differential_equation)

## Q34 | msq | Multivariable calculus · limits and differentiability | b;d | m=2 part=B
$f(x, y) = \dfrac{(x^2 + \sin x)\,y^2}{x^2 + y^2}$ for $(x, y) \ne (0, 0)$ and $f(0, 0) = 0$. Which are true?
- $\lim_{(x,y)\to(0,0)} f$ exists and equals 1
- $\lim_{(x,y)\to(0,0)} f$ exists and equals 0
- $f$ is differentiable at $(0, 0)$
- $f$ is not differentiable at $(0, 0)$

### Method 1: Shortcut, squeeze, then test the diagonal
1. $0 \le \frac{y^2}{x^2 + y^2} \le 1$, so $|f| \le |x^2 + \sin x| \to 0$. The limit is 0: (b) true, (a) false.
2. $f(x, 0) = 0$ and $f(0, y) = 0$, so both partial derivatives at the origin are 0. Differentiability would need $\frac{f(x,y)}{\sqrt{x^2 + y^2}} \to 0$.
3. On $x = y = t$: $\frac{f}{\sqrt{2}|t|} = \frac{(t^2 + \sin t)/2}{\sqrt2|t|} \to \pm\frac{1}{2\sqrt2}$ as $t \to 0^\pm$, not 0. So $f$ is not differentiable: (d) true, (c) false. **Answer (b), (d).**

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Differentiable function: several variables](https://en.wikipedia.org/wiki/Differentiable_function)

## Q35 | msq | Linear algebra · linear independence | a;b | m=2 part=B
In $\mathbb{R}^4$ let $u_1 = (1, 0, 0, -1)$, $u_2 = (0, 2, 0, -1)$, $u_3 = (0, 0, 1, -1)$, $u_4 = (0, 0, 0, 1)$. Which are true?
- $\{u_1, u_2, u_3, u_4\}$ is linearly independent
- $\{u_1 - u_2, u_2 - u_3, u_3 - u_4, u_4 - u_1\}$ is not linearly independent
- $\{u_1, -u_2, u_3, -u_4\}$ is not linearly independent
- $\{u_1 + u_2, u_2 + u_3, u_3 + u_4, u_4 + u_1\}$ is linearly independent

### Method 1: Shortcut, triangular matrix, then look for zero sums
1. Written as rows, $u_1, \dots, u_4$ form an upper triangular matrix with diagonal $1, 2, 1, 1$, so its determinant is $2 \ne 0$. (a) true.
2. The four differences add up to 0, so they are dependent: (b) true.
3. Changing signs of vectors keeps independence, so (c) is false.
4. $(u_1 + u_2) - (u_2 + u_3) + (u_3 + u_4) - (u_4 + u_1) = 0$: dependent, so (d) false. **Answer (a), (b).**
5. The trap in (d) is that sums "look" safer than differences; with four vectors arranged in a cycle, the alternating sum always vanishes.

### Check it by computer
```python
import numpy as np
u = np.array([[1, 0, 0, -1], [0, 2, 0, -1], [0, 0, 1, -1], [0, 0, 0, 1]])
r = np.linalg.matrix_rank
print(r(u), r(u - np.roll(u, -1, 0)), r(u * [[1], [-1], [1], [-1]]), r(u + np.roll(u, -1, 0)))
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Linear independence](https://en.wikipedia.org/wiki/Linear_independence)

## Q36 | msq | Real analysis · sequences and series | a;c;d | m=2 part=B
Let $x_n = \displaystyle\sum_{k=1}^{n} \frac{k}{n^2 + k}$. Which are true?
- the sequence $(x_n)$ converges
- $\sum_{n=1}^\infty x_n$ converges
- $\sum_{n=1}^\infty x_n$ does not converge
- $\sum_{n=1}^\infty x_n^{\,n}$ converges

### Method 1: Shortcut, squeeze $x_n$ near $\frac12$
1. Each denominator is between $n^2$ and $n^2 + n$, so $\frac{n(n+1)/2}{n^2 + n} \le x_n \le \frac{n(n+1)/2}{n^2}$, that is $\frac12 \le x_n \le \frac{n+1}{2n}$.
2. So $x_n \to \frac12$: (a) true.
3. The terms do not go to 0, so $\sum x_n$ diverges: (c) true, (b) false.
4. Root test on $\sum x_n^n$: $(x_n^n)^{1/n} = x_n \to \frac12 < 1$, so it converges: (d) true. **Answer (a), (c), (d).**

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Root test](https://en.wikipedia.org/wiki/Root_test)

## Q37 | msq | Real analysis · mean value theorem | b;d | m=2 part=B
$f : \mathbb{R} \to \mathbb{R}$ is twice differentiable with $f(0) = 0$, $f'(0) = 2$, $f(1) = -3$. Which are true?
- $|f'(x)| \le 2$ for all $x \in [0, 1]$
- $|f'(x_1)| > 2$ for some $x_1 \in [0, 1]$
- $|f''(x)| < 10$ for all $x \in [0, 1]$
- $|f''(x_2)| \ge 10$ for some $x_2 \in [0, 1]$

### Method 1: Shortcut, MVT for $f'$ and Taylor for $f''$
1. MVT on $[0, 1]$: $f'(c) = \frac{-3 - 0}{1} = -3$ for some $c$, so $|f'(c)| = 3 > 2$. (b) true, (a) false.
2. Taylor with Lagrange remainder: $f(1) = f(0) + f'(0) + \frac{f''(\xi)}{2}$ for some $\xi \in (0, 1)$, so $-3 = 2 + \frac{f''(\xi)}{2}$ and $f''(\xi) = -10$. (d) true, (c) false. **Answer (b), (d).**
3. Check with $f(x) = 2x - 5x^2$: $f(1) = -3$, $f'' = -10$ everywhere, so 10 cannot be improved.

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Taylor's theorem](https://en.wikipedia.org/wiki/Taylor%27s_theorem)

## Q38 | msq | Real analysis · Rolle and Darboux | b;c;d | m=2 part=B
$f : \mathbb{R} \to \mathbb{R}$ is twice differentiable with $f(0) = 4$, $f(1) = -2$, $f(2) = 8$, $f(3) = 2$. Which are true?
- $|f'(x)| < 5$ for all $x \in [0, 1]$
- $|f'(x_1)| \ge 5$ for some $x_1 \in [0, 1]$
- $f'(x_2) = 0$ for some $x_2 \in [0, 3]$
- $f''(x_3) = 0$ for some $x_3 \in [0, 3]$

### Method 1: Shortcut, MVT on each unit interval
1. MVT gives points $a \in (0,1)$, $b \in (1,2)$, $c \in (2,3)$ with $f'(a) = -6$, $f'(b) = 10$, $f'(c) = -6$.
2. $|f'(a)| = 6 \ge 5$: (b) true, (a) false.
3. $f'$ is continuous (as $f$ is twice differentiable) and changes sign between $a$ and $b$, so $f'(x_2) = 0$ somewhere: (c) true. It changes sign again between $b$ and $c$, giving a second zero.
4. Rolle on $f'$ between those two zeros gives $f''(x_3) = 0$: (d) true. **Answer (b), (c), (d).**

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Rolle's theorem](https://en.wikipedia.org/wiki/Rolle%27s_theorem)

## Q39 | msq | Group theory · groups of units | b;d | m=2 part=B
$U(n) = \{\bar x \in \mathbb{Z}_n : \gcd(x, n) = 1\}$ under multiplication mod $n$. Which are cyclic?
- $U(8)$
- $U(5)$
- $U(12)$
- $U(9)$

### Method 1: Shortcut, $U(n)$ is cyclic only for $n = 1, 2, 4, p^k, 2p^k$ ($p$ an odd prime)
1. $5$ and $9 = 3^2$ are odd prime powers, so $U(5)$ and $U(9)$ are cyclic: 2 generates both ($2, 4, 3, 1$ mod 5; $2, 4, 8, 7, 5, 1$ mod 9).
2. $U(8) = \{1, 3, 5, 7\}$: every element squares to 1, so no element has order 4. Not cyclic.
3. $U(12) = \{1, 5, 7, 11\}$: again every element squares to 1. Not cyclic. **Answer (b), (d).**

### Check it by computer
```python
from math import gcd
def cyclic(n):
    U = [a for a in range(1, n) if gcd(a, n) == 1]
    return any(len({pow(g, k, n) for k in range(1, len(U) + 1)}) == len(U) for g in U)
print([(n, cyclic(n)) for n in (8, 5, 12, 9)])
```

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Multiplicative group of integers modulo n](https://en.wikipedia.org/wiki/Multiplicative_group_of_integers_modulo_n)

## Q40 | msq | Linear algebra · unions of subspaces | c;d | m=2 part=B
In $\mathbb{R}^3$: $V_1 = \operatorname{span}\{(1,2,3), (1,1,0)\}$, $V_2 = \operatorname{span}\{(1,-1,0)\}$, $V_3 = \operatorname{span}\{(1,1,1)\}$, $V_4 = \operatorname{span}\{(1,3,6)\}$, $V_5 = \operatorname{span}\{(1,0,-3)\}$. Which unions are subspaces?
- $V_1 \cup V_2$
- $V_1 \cup V_3$
- $V_1 \cup V_4$
- $V_1 \cup V_5$

### Method 1: Shortcut, a union of two subspaces is a subspace only if one contains the other
1. So $V_1 \cup V_i$ is a subspace exactly when the line $V_i$ lies in the plane $V_1$.
2. A normal to $V_1$: $(1,2,3) \times (1,1,0) = (-3, 3, -1)$. A vector lies in $V_1$ iff its dot product with this is 0.
3. $(1,-1,0)$: $-6$; $(1,1,1)$: $-1$; $(1,3,6)$: $-3 + 9 - 6 = 0$; $(1,0,-3)$: $-3 + 0 + 3 = 0$. So only $V_4$ and $V_5$ lie in $V_1$. **Answer (c), (d).**
4. Indeed $(1,3,6) = 2(1,2,3) - (1,1,0)$ and $(1,0,-3) = 2(1,1,0) - (1,2,3)$.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Linear subspace](https://en.wikipedia.org/wiki/Linear_subspace)

## Q41 | num | Real analysis · radius of convergence | 1.98..2.02 | m=1 part=C
Find the radius of convergence of $\displaystyle\sum_{n=1}^{\infty} \frac{\left(x + \frac14\right)^n}{(-2)^n\, n^2}$ about $x = -\frac14$ (to two decimal places).

### Method 1: Shortcut, root test on the coefficients
1. The coefficient is $a_n = \frac{1}{(-2)^n n^2}$, so $|a_n|^{1/n} = \frac{1}{2\,n^{2/n}} \to \frac12$.
2. Radius $R = 1 / \frac12 = 2$. **Answer 2 (2.00).**
3. The factor $n^2$ only affects what happens at the end points, not the radius; the sign $(-1)^n$ never matters for the radius.

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Radius of convergence](https://en.wikipedia.org/wiki/Radius_of_convergence)

## Q42 | num | Real analysis · limits of sequences | 3.98..4.02 | m=1 part=C
Find $\displaystyle\lim_{n\to\infty} 8n\left(e^{1/(2n)} - 1\right)\left(\sin\frac{1}{2n} + \left|\cos\frac{1}{2n}\right|\right)$ (to two decimal places).

### Method 1: Shortcut, $e^t - 1 \approx t$
1. With $t = \frac{1}{2n} \to 0$: $\frac{e^t - 1}{t} \to 1$, so $8n(e^t - 1) = 4 \cdot \frac{e^t - 1}{t} \to 4$.
2. The last bracket tends to $\sin 0 + |\cos 0| = 1$.
3. The limit is $4 \times 1 = 4$. **Answer 4 (4.00).**

### Check it by computer
```python
from math import exp, sin, cos
n = 10**6; t = 1/(2*n)
print(8*n*(exp(t) - 1)*(sin(t) + abs(cos(t))))
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Exponential function: limits](https://en.wikipedia.org/wiki/Exponential_function)

## Q43 | num | Real analysis · limits | 1.98..2.02 | m=1 part=C
$\alpha$ is the real number with $\displaystyle\lim_{x\to0}\frac{(1 - \cos x)(2^{2+x} - 4)}{x^3} = \alpha\ln2$. Find $\alpha$ (to two decimal places).

### Method 1: Shortcut, two standard limits
1. $\frac{1 - \cos x}{x^2} \to \frac12$.
2. $\frac{2^{2+x} - 4}{x} = 4\cdot\frac{2^x - 1}{x} \to 4\ln2$.
3. The product is $\frac12 \cdot 4\ln2 = 2\ln2$, so $\alpha = 2$. **Answer 2 (2.00).**

### Check it by computer
```python
from math import cos, log
x = 1e-4
print((1 - cos(x))*(2**(2 + x) - 4)/x**3/log(2))
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [L'Hôpital's rule](https://en.wikipedia.org/wiki/L%27H%C3%B4pital%27s_rule)

## Q44 | num | Differential equations · constant coefficients | 1.39..1.43 | m=1 part=C
$\varphi$ solves $4y'' + 16y' + 25y = 0$ with $\varphi(0) = 1$, $\varphi'(0) = -\frac12$. Find $\lim_{x\to\pi/6} e^{2x}\varphi(x)$ (to two decimal places).

### Method 1: Shortcut, complex roots $-2 \pm \frac32 i$
1. $4r^2 + 16r + 25 = 0$ gives $r = \frac{-16 \pm \sqrt{256 - 400}}{8} = -2 \pm \frac32 i$.
2. $\varphi = e^{-2x}\left(A\cos\frac{3x}{2} + B\sin\frac{3x}{2}\right)$; $\varphi(0) = 1$ gives $A = 1$, and $\varphi'(0) = -2A + \frac32 B = -\frac12$ gives $B = 1$.
3. $e^{2x}\varphi(x) = \cos\frac{3x}{2} + \sin\frac{3x}{2}$, and at $x = \frac{\pi}{6}$ this is $\cos\frac{\pi}{4} + \sin\frac{\pi}{4} = \sqrt2 \approx 1.41$. **Answer 1.41.**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x'); y = sp.Function('y')
sol = sp.dsolve(4*y(x).diff(x, 2) + 16*y(x).diff(x) + 25*y(x), ics={y(0): 1, y(x).diff(x).subs(x, 0): sp.Rational(-1, 2)}).rhs
print(sp.N(sp.exp(2*x)*sol).subs(x, sp.pi/6).evalf())
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Linear differential equation](https://en.wikipedia.org/wiki/Linear_differential_equation)

## Q45 | num | Multivariable calculus · surface area | 2.98..3.02 | m=1 part=C
$S$ is the area of the part of the plane $z = x + y + 3$ inside the cylinder $x^2 + y^2 = 1$. Find $\left(\frac{S}{\pi}\right)^2$ (to two decimal places).

### Method 1: Shortcut, a plane tilts every area by the same factor
1. For $z = g(x, y)$ the area element is $\sqrt{1 + g_x^2 + g_y^2}\,dA = \sqrt{1 + 1 + 1}\,dA = \sqrt3\,dA$.
2. The shadow on the $xy$-plane is the unit disc, of area $\pi$, so $S = \sqrt3\,\pi$.
3. $\left(\frac{S}{\pi}\right)^2 = 3$. **Answer 3 (3.00).**

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Surface area: graphs](https://en.wikipedia.org/wiki/Surface_area)

## Q46 | num | Linear algebra · intersection of hyperplanes | 2 | m=1 part=C
In $\mathbb{R}^4$ with coordinates $(x, y, z, w)$, let $V_1: x + y + 2w = 0$, $V_2: 2y + z + w = 0$, $V_3: x + 3y + z + 3w = 0$. Find $\dim(V_1 \cap V_2 \cap V_3)$.

### Method 1: Shortcut, the third equation is the sum of the first two
1. $(x + y + 2w) + (2y + z + w) = x + 3y + z + 3w$, so the system has rank 2 (the first two rows are clearly independent).
2. Dimension $= 4 - 2 = 2$. **Answer 2.**
3. Assuming three independent equations would give 1; spotting the dependence is the whole question.

### Check it by computer
```python
import numpy as np
A = np.array([[1, 1, 0, 2], [0, 2, 1, 1], [1, 3, 1, 3]])
print(4 - np.linalg.matrix_rank(A))
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Rank–nullity theorem](https://en.wikipedia.org/wiki/Rank%E2%80%93nullity_theorem)

## Q47 | num | Linear algebra · linear functionals | 3.98..4.02 | m=1 part=C
$T : \mathbb{R}^3 \to \mathbb{R}$ is linear with $T(1,1,1) = 0$, $T(1,-1,1) = 0$ and $T(0,0,1) = 16$. Find $T\left(\frac12, \frac23, \frac34\right)$ (to two decimal places).

### Method 1: Shortcut, solve for the three coefficients
1. Write $T(x, y, z) = ax + by + cz$. Then $c = 16$, $a + b + c = 0$ and $a - b + c = 0$.
2. Subtracting, $b = 0$; then $a = -16$. So $T(x, y, z) = 16(z - x)$.
3. $T\left(\frac12, \frac23, \frac34\right) = 16\left(\frac34 - \frac12\right) = 4$. **Answer 4 (4.00).**

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Linear map](https://en.wikipedia.org/wiki/Linear_map)

## Q48 | num | Multivariable calculus · double integrals | 2.31..2.35 | m=1 part=C
$T$ is the triangle bounded by the $x$-axis, the line $y = x$ and the line $x = 1$. Find $\iint_T (5 - y)\,dx\,dy$ (to two decimal places).

### Method 1: Shortcut, area times 5 minus the moment
1. The triangle has vertices $(0,0)$, $(1,0)$, $(1,1)$ and area $\frac12$, so $\iint 5 = \frac52$.
2. $\iint_T y = \int_0^1 \int_0^x y\,dy\,dx = \int_0^1 \frac{x^2}{2}dx = \frac16$ (or: area times the centroid height $\frac13$).
3. Total $= \frac52 - \frac16 = \frac73 \approx 2.33$. **Answer 2.33.**

### Check it by computer
```python
from scipy.integrate import dblquad
print(dblquad(lambda y, x: 5 - y, 0, 1, 0, lambda x: x)[0])
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Multiple integral](https://en.wikipedia.org/wiki/Multiple_integral)

## Q49 | num | Linear algebra · null space of a composition | 1 | m=1 part=C
On $P_4(\mathbb{R})$ let $T(p) = x\,p'(x)$ and $S(p) = (x + 1)\,p'(x)$. Find the nullity of $S \circ T$.

### Method 1: Shortcut, follow $x^k$
1. $T(x^k) = kx^k$, so $T$ kills only the constants and maps the rest onto $\operatorname{span}\{x, x^2, x^3, x^4\}$.
2. $S(q) = (x + 1)q'$ is zero only when $q$ is constant. On $\operatorname{span}\{x, \dots, x^4\}$ the only constant is 0.
3. So $S(T(p)) = 0$ exactly when $T(p) = 0$, that is when $p$ is constant. Nullity 1. **Answer 1.**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x'); c = sp.symbols('c0:5'); p = sum(ci*x**i for i, ci in enumerate(c))
q = sp.expand((x + 1)*sp.diff(x*sp.diff(p, x), x))
A = sp.Matrix([[sp.Poly(q, x).coeff_monomial(x**k).diff(ci) for ci in c] for k in range(6)])
print(5 - A.rank())
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Kernel (linear algebra)](https://en.wikipedia.org/wiki/Kernel_(linear_algebra))

## Q50 | num | Multivariable calculus · partial derivatives | 2.98..3.02 | m=1 part=C
$f(x, y) = \dfrac{(x^2 - y^2)\,xy}{x^2 + y^2}$ for $(x, y) \ne (0, 0)$, $f(0, 0) = 0$. Find $\frac{\partial f}{\partial y}(1, 0) - \frac{\partial f}{\partial x}(0, 2)$ (to two decimal places).

### Method 1: Shortcut, freeze one variable
1. $f(1, y) = \frac{(1 - y^2)y}{1 + y^2}$; its derivative at $y = 0$ is the coefficient of $y$, which is 1.
2. $f(x, 2) = \frac{(x^2 - 4)\cdot 2x}{x^2 + 4}$; its derivative at $x = 0$ is the coefficient of $x$, which is $\frac{-8}{4} = -2$.
3. $1 - (-2) = 3$. **Answer 3 (3.00).**
4. The points are away from the origin, so no limit argument is needed, only ordinary differentiation.

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols('x y'); f = (x**2 - y**2)*x*y/(x**2 + y**2)
print(f.diff(y).subs({x: 1, y: 0}) - f.diff(x).subs({x: 0, y: 2}))
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Partial derivative](https://en.wikipedia.org/wiki/Partial_derivative)

## Q51 | num | Integration · product rule in reverse | 1.98..2.02 | m=2 part=C
$f : \mathbb{R} \to \mathbb{R}$ is continuous and $\displaystyle\int_0^{\pi/4}\left(\sin x\, f(x) + \cos x \int_0^x f(t)\,dt\right)dx = \sqrt2$. Find $\int_0^{\pi/4} f(x)\,dx$ (to two decimal places).

### Method 1: Shortcut, the integrand is a derivative
1. Let $F(x) = \int_0^x f(t)\,dt$, so $F' = f$ and $F(0) = 0$.
2. $\frac{d}{dx}\left(\sin x\,F(x)\right) = \cos x\,F(x) + \sin x\,f(x)$, exactly the integrand.
3. So the integral is $\sin\frac{\pi}{4}\,F\!\left(\frac{\pi}{4}\right) - 0 = \frac{F(\pi/4)}{\sqrt2} = \sqrt2$, giving $F\!\left(\frac{\pi}{4}\right) = 2$. **Answer 2 (2.00).**

### Method 2: Test with a constant
1. Try $f \equiv k$: the integral is $\int_0^{\pi/4}(k\sin x + kx\cos x)\,dx = k\left[x\sin x\right]_0^{\pi/4} = \frac{k\pi}{4\sqrt2}$.
2. Setting this to $\sqrt2$ gives $k = \frac{8}{\pi}$, and then $\int_0^{\pi/4} f = \frac{8}{\pi}\cdot\frac{\pi}{4} = 2$, as before.

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Fundamental theorem of calculus](https://en.wikipedia.org/wiki/Fundamental_theorem_of_calculus)

## Q52 | num | Group theory · centralisers | 3 | m=2 part=C
$\sigma \in S_4$ is $\sigma(1) = 2$, $\sigma(2) = 3$, $\sigma(3) = 1$, $\sigma(4) = 4$. How many $\tau \in S_4$ satisfy $\tau\sigma\tau^{-1} = \sigma$?

### Method 1: Shortcut, orbit-stabiliser on conjugacy classes
1. The set is the centraliser of the 3-cycle $\sigma = (1\,2\,3)$.
2. The conjugacy class of 3-cycles in $S_4$ has 8 elements, so the centraliser has $\frac{24}{8} = 3$ elements. **Answer 3.**
3. They are $\mathrm{id}, \sigma, \sigma^2$. A transposition such as $(1\,2)$ sends $\sigma$ to $\sigma^{-1}$, not to $\sigma$, which is the usual trap.

### Check it by computer
```python
from itertools import permutations
P = list(permutations(range(4))); s = (1, 2, 0, 3)
comp = lambda a, b: tuple(a[b[i]] for i in range(4))
print(sum(comp(t, s) == comp(s, t) for t in P))
```

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Centralizer and normalizer](https://en.wikipedia.org/wiki/Centralizer_and_normalizer)

## Q53 | num | Real analysis · limits of sums | 9 | m=2 part=C
$f(x) = 2x - \sin x$ and $k \in \mathbb{N}$ satisfies $\displaystyle\lim_{x\to0}\frac1x\sum_{i=1}^{k} i^2 f\!\left(\frac{x}{i}\right) = 45$. Find $k$.

### Method 1: Shortcut, $f(t)/t \to 1$
1. $\frac{f(t)}{t} = 2 - \frac{\sin t}{t} \to 1$ as $t \to 0$.
2. $\frac{i^2 f(x/i)}{x} = i\cdot\frac{f(x/i)}{x/i} \to i$.
3. The limit is $\sum_{i=1}^k i = \frac{k(k+1)}{2} = 45$, so $k = 9$. **Answer 9.**
4. Reading $f'(0)$ as 2 (forgetting the $-\sin x$) would give $k(k+1) = 45$, which has no whole-number solution: a sign that something went wrong.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Triangular number](https://en.wikipedia.org/wiki/Triangular_number)

## Q54 | num | Real analysis · power series sums | 5.20..5.24 | m=2 part=C
Find $\displaystyle\sum_{n=1}^{\infty} n\left(\frac34\right)^{2(n-1)}$ (to two decimal places).

### Method 1: Shortcut, $\sum n r^{n-1} = \frac{1}{(1-r)^2}$
1. $\left(\frac34\right)^{2(n-1)} = r^{n-1}$ with $r = \frac{9}{16}$.
2. Differentiating the geometric series, $\sum_{n\ge1} n r^{n-1} = \frac{1}{(1 - r)^2} = \frac{1}{(7/16)^2} = \frac{256}{49}$.
3. $\frac{256}{49} \approx 5.22$. **Answer 5.22.**
4. Using $r = \frac34$ by mistake gives 16, far outside the key.

### Check it by computer
```python
print(sum(n*(3/4)**(2*(n - 1)) for n in range(1, 400)), 256/49)
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Geometric series: differentiation](https://en.wikipedia.org/wiki/Geometric_series)

## Q55 | num | Differential equations · Cauchy–Euler equation | 0.98..1.02 | m=2 part=C
$\varphi$ on $(0, \infty)$ solves $x^2 y'' - x y' + y = 6x\ln x$ with $\varphi(1) = -3$ and $\varphi(e) = 0$. Find $|\varphi'(1)|$ (to two decimal places).

### Method 1: Shortcut, put $x = e^t$
1. With $x = e^t$, $x y' = \dot y$ and $x^2 y'' = \ddot y - \dot y$, so the equation becomes $\ddot y - 2\dot y + y = 6te^t$.
2. The root 1 is double, so the homogeneous part is $(a + bt)e^t$, and a particular solution is $t^3 e^t$ (check: for $y = ue^t$ the left side is $\ddot u e^t$, and $\ddot u = 6t$ gives $u = t^3$).
3. $y = (a + bt + t^3)e^t$. At $t = 0$ ($x = 1$): $a = -3$. At $t = 1$ ($x = e$): $(-3 + b + 1)e = 0$, so $b = 2$.
4. $\varphi'(1) = \frac{dy}{dt}\Big/x$ at $t = 0$, and $\dot y(0) = a + b = -1$. So $|\varphi'(1)| = 1$. **Answer 1 (1.00).**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x', positive=True); L = sp.log(x)
phi = x*(-3 + 2*L + L**3)
print(sp.simplify(x**2*phi.diff(x, 2) - x*phi.diff(x) + phi - 6*x*L), phi.subs(x, 1), sp.simplify(phi.subs(x, sp.E)), phi.diff(x).subs(x, 1))
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Cauchy–Euler equation](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Euler_equation)

## Q56 | num | Differential equations · first order linear | 3.98..4.02 | m=2 part=C
$\varphi$ solves $y' + 2xy = 2 + 4x^2$ with $\varphi(0) = 0$. Find $\varphi(2)$ (to two decimal places).

### Method 1: Shortcut, guess $y = 2x$
1. $y = 2x$ gives $y' + 2xy = 2 + 4x^2$, and $y(0) = 0$. By uniqueness for linear equations this is the solution.
2. $\varphi(2) = 4$. **Answer 4 (4.00).**

### Method 2: Integrating factor
1. Multiply by $e^{x^2}$: $\left(e^{x^2}y\right)' = (2 + 4x^2)e^{x^2}$.
2. The right side is $\frac{d}{dx}\left(2x e^{x^2}\right)$, so $e^{x^2}y = 2xe^{x^2} + C$, and $y(0) = 0$ gives $C = 0$. Again $y = 2x$.

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Integrating factor](https://en.wikipedia.org/wiki/Integrating_factor)

## Q57 | num | Multivariable calculus · volumes | 13 | m=2 part=C note="Marks to all (MTA): JAM gave every candidate these marks; the planes enclose two different solids."
$\Omega$ is "the solid bounded by" the planes $z = 0$, $y = 0$, $x = \frac12$, $2y = x$ and $2x + y + z = 4$, with volume $V$. Find $64V$ (to two decimal places).

### Method 1: Shortcut, see why JAM gave marks to all
1. In the $xy$-plane the lines $y = 0$ and $y = \frac{x}{2}$ meet at the origin and open into a wedge. The line $x = \frac12$ cuts this wedge into two bounded pieces: a small triangle with $0 \le x \le \frac12$, and a larger piece with $x \ge \frac12$ that is closed off by $2x + y = 4$ (where the roof $z = 4 - 2x - y$ meets the floor).
2. Both pieces, with floor $z = 0$ and roof $z = 4 - 2x - y$, are solids bounded by the five given planes. The question does not say which one is meant, so the answer is not unique, and JAM's final key gives the marks to everyone.
3. The small piece: $V = \int_0^{1/2}\int_0^{x/2}(4 - 2x - y)\,dy\,dx = \frac{13}{64}$, so $64V = 13$. This is almost certainly the intended answer (a whole number after multiplying by 64), so we show **13**.
4. The large piece ($x$ from $\frac12$ to 2) gives $64V = \frac{829}{15} \approx 55.27$.

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols('x y'); roof = 4 - 2*x - y
small = sp.integrate(sp.integrate(roof, (y, 0, x/2)), (x, 0, sp.Rational(1, 2)))
big = sp.integrate(sp.integrate(roof, (y, 0, x/2)), (x, sp.Rational(1, 2), sp.Rational(8, 5))) + sp.integrate(sp.integrate(roof, (y, 0, 4 - 2*x)), (x, sp.Rational(8, 5), 2))
print(64*small, 64*big, float(64*big))
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Multiple integral: volume](https://en.wikipedia.org/wiki/Multiple_integral)

## Q58 | num | Linear algebra · subspaces of polynomials | 1 | m=2 part=C
$H = \{p \in P_3(\mathbb{R}) : x\,p'(x) = 3p(x)\}$, where $P_3(\mathbb{R})$ is the space of real polynomials of degree at most 3 (with the zero polynomial). Find $\dim H$.

### Method 1: Shortcut, $x\frac{d}{dx}$ multiplies $x^k$ by $k$
1. For $p = \sum_{k=0}^3 a_k x^k$, $x p' = \sum k a_k x^k$.
2. $xp' = 3p$ means $(k - 3)a_k = 0$ for each $k$, so $a_0 = a_1 = a_2 = 0$ and $a_3$ is free.
3. $H = \operatorname{span}\{x^3\}$, of dimension 1. **Answer 1.**

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Eigenvalues and eigenvectors](https://en.wikipedia.org/wiki/Eigenvalues_and_eigenvectors)

## Q59 | num | Group theory · elements of given order | 10 | m=2 part=C
$G$ is an abelian group of order 35. Let $m$ be the number of elements of order 5 and $n$ the number of elements of order 7. Find $m + n$.

### Method 1: Shortcut, $G \cong \mathbb{Z}_{35}$
1. $35 = 5 \times 7$ with distinct primes, so $G \cong \mathbb{Z}_5 \times \mathbb{Z}_7 \cong \mathbb{Z}_{35}$.
2. A cyclic group has $\varphi(d)$ elements of order $d$: $m = \varphi(5) = 4$ and $n = \varphi(7) = 6$.
3. $m + n = 10$. **Answer 10.**
4. Equivalently, the unique subgroups of orders 5 and 7 contribute their non-identity elements: $4 + 6$.

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [Euler's totient function](https://en.wikipedia.org/wiki/Euler%27s_totient_function)

## Q60 | num | Group theory · homomorphisms from S4 | 0 | m=2 part=C
How many onto group homomorphisms are there from $S_4$ to $\mathbb{Z}_6$ (integers modulo 6 under addition)?

### Method 1: Shortcut, the image of $S_4$ in an abelian group has order at most 2
1. Any homomorphism to an abelian group kills all commutators, so it factors through $S_4/A_4 \cong \mathbb{Z}_2$ (the commutator subgroup of $S_4$ is $A_4$).
2. So the image has at most 2 elements and can never be all of $\mathbb{Z}_6$. **Answer 0.**
3. Another way: an onto map would have a kernel of order 4 that is normal with an abelian quotient of order 6; the only normal subgroup of order 4 is the Klein group $V_4$, and $S_4/V_4 \cong S_3$ is not abelian.

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Commutator subgroup](https://en.wikipedia.org/wiki/Commutator_subgroup)
