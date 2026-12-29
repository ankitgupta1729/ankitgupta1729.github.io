---
id: jam-2024-ms
exam: iit-jam
year: 2024
subject: Mathematical Statistics
title: IIT JAM 2024, Mathematical Statistics (MS)
paper: https://jam.iitkgp.ac.in/docs/2024_MS_QP_AK.pdf
source: official
status: verified
key: Every answer was checked against the official answer key that JAM's question-paper archive prints with the MS paper (https://jam.iitkgp.ac.in/docs/2024_MS_QP_AK.pdf); JAM 2024 was organised by IIT Madras. The key has no marks-to-all decisions, and all 60 answers agree with our own working.
marking: 60 questions, 100 marks, 3 hours. Section A has 30 single-answer MCQs (Q1 to Q10 carry 1 mark, minus 1/3 for a wrong answer; Q11 to Q30 carry 2 marks, minus 2/3). Section B has 10 multiple-select questions (Q31 to Q40, 2 marks, all correct options needed, no negative or partial marks). Section C has 20 numerical answers (Q41 to Q50 carry 1 mark, Q51 to Q60 carry 2 marks, no negative marks).
notes: Questions are restated in our own words with the exact data; open the official paper for the exact wording. The paper's notation: N(μ, σ²) is normal with variance σ², Exp(λ) has density λe^{−λx} for x > 0 (mean 1/λ), Bin(n, p) is binomial, U(a, b) is uniform, N₂(μ₁, μ₂, σ₁², σ₂², ρ) is the bivariate normal, Φ is the N(0,1) distribution function, X_(r) is the r-th order statistic, and χ²_{n,α}, t_{n,α} are upper α points (the area to their right is α).
---

## Q1 | mcq | Real analysis · Cauchy sequences | b | m=1 neg=0.33 part=A
Let $a_n = 1 + \frac12 + \cdots + \frac1n$ and $b_n = \dfrac{n^2}{2^n}$ for $n \in \mathbb{N}$. Which is true?
- $\{a_n\}$ is Cauchy but $\{b_n\}$ is not Cauchy
- $\{a_n\}$ is not Cauchy but $\{b_n\}$ is Cauchy
- both $\{a_n\}$ and $\{b_n\}$ are Cauchy
- neither $\{a_n\}$ nor $\{b_n\}$ is Cauchy

### Method 1: Shortcut, in $\mathbb{R}$ Cauchy means convergent
1. A real sequence is Cauchy exactly when it converges.
2. $a_n$ is the partial sum of the harmonic series, which grows like $\ln n$ without bound. Directly: $a_{2n} - a_n = \frac1{n+1} + \cdots + \frac1{2n} \ge n \cdot \frac{1}{2n} = \frac12$, so the terms never bunch up. Not Cauchy.
3. $b_n = n^2/2^n \to 0$ (an exponential beats any power), so it converges and is Cauchy. **Answer (b).**
4. The harmonic terms $\frac1n$ shrink to 0, which tempts (a) or (c); but small steps do not make a sequence Cauchy, the sum of many of them must also be small.

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Cauchy sequence](https://en.wikipedia.org/wiki/Cauchy_sequence)

## Q2 | mcq | Calculus · extrema of two variables | c | m=1 neg=0.33 part=A
Let $f(x, y) = 2x^4 - 3y^2$ on $\mathbb{R}^2$. Then
- $f$ has a point of local minimum
- $f$ has a point of local maximum
- $f$ has a saddle point
- $f$ has no point of local minimum, no point of local maximum and no saddle point

### Method 1: Shortcut, look along the two axes at the only critical point
1. $f_x = 8x^3$ and $f_y = -6y$ vanish together only at $(0, 0)$, where $f = 0$.
2. Along the $x$-axis $f(x, 0) = 2x^4 > 0$ for $x \ne 0$; along the $y$-axis $f(0, y) = -3y^2 < 0$ for $y \ne 0$.
3. Every neighbourhood of the origin has points above and below $f(0,0)$, so the origin is a saddle point. **Answer (c).**
4. The Hessian test is inconclusive here ($f_{xx} = 0$ at the origin, so the determinant is 0); that is why (d) tempts. Looking along lines settles it. There is no other critical point, so (a) and (b) fail.

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Saddle point](https://en.wikipedia.org/wiki/Saddle_point)

## Q3 | mcq | Linear algebra · inverse and adjoint | a | m=1 neg=0.33 part=A
$A = \begin{pmatrix} a & 0 \\ c & d \end{pmatrix}$ is real with $ad = 1$ and $c \ne 0$. If $A^{-1} + (\operatorname{adj} A)^{-1} = \begin{pmatrix} \alpha & \beta \\ \gamma & \delta \end{pmatrix}$, then $(\alpha, \beta, \gamma, \delta)$ is
- $(a + d, 0, 0, a + d)$
- $(a + d, 0, c, a + d)$
- $(a, 0, 0, d)$
- $(a, 0, c, d)$

### Method 1: Shortcut, with determinant 1 the inverse is the adjoint
1. $\det A = ad = 1$, so $A^{-1} = \operatorname{adj} A / \det A = \operatorname{adj} A$, and $(\operatorname{adj} A)^{-1} = A$.
2. So the sum is $\operatorname{adj} A + A$. For a $2\times 2$ matrix, $\operatorname{adj}\begin{pmatrix} a & 0 \\ c & d\end{pmatrix} = \begin{pmatrix} d & 0 \\ -c & a\end{pmatrix}$.
3. Adding: $\begin{pmatrix} a + d & 0 \\ 0 & a + d\end{pmatrix}$; the $c$ and $-c$ cancel. **Answer (a).**
4. Option (b) forgets the minus sign on $c$ in the adjoint. (c) and (d) add only one of the two matrices.

### Check it by computer
```python
import sympy as sp
a, c = sp.symbols('a c', nonzero=True)
A = sp.Matrix([[a, 0], [c, 1/a]])
print(sp.simplify(A.inv() + A.adjugate().inv()))
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Adjugate matrix](https://en.wikipedia.org/wiki/Adjugate_matrix)

## Q4 | mcq | Probability · drawing without replacement | b | m=1 neg=0.33 part=A
A bag holds 5 blue and 15 red balls. Three balls are drawn together at random. Find the probability that none of them is blue.
- $\frac{75}{152}$
- $\frac{91}{228}$
- $\frac{27}{64}$
- $\frac{273}{800}$

### Method 1: Shortcut, choose all three from the red balls
1. All $\binom{20}{3} = 1140$ sets of three are equally likely; $\binom{15}{3} = 455$ of them are all red.
2. $P = \frac{455}{1140} = \frac{91}{228}$. **Answer (b).**
3. Step by step it is $\frac{15}{20}\cdot\frac{14}{19}\cdot\frac{13}{18}$, the same number. Option (c), $(\frac34)^3$, treats the draws as with replacement.

### Check it by computer
```python
from fractions import Fraction
from math import comb
print(Fraction(comb(15, 3), comb(20, 3)))
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Hypergeometric distribution](https://en.wikipedia.org/wiki/Hypergeometric_distribution)

## Q5 | mcq | Probability · Markov's inequality and quantiles | b | m=1 neg=0.33 part=A
$Y$ is a continuous random variable with $P(Y > 0) = 1$ and $E(Y) = 1$. For $p \in (0, 1)$ let $\xi_p$ be the $p$-th quantile of $Y$. Which statement is always correct?
- $\xi_{0.75} \ge 5$
- $\xi_{0.75} \le 4$
- $\xi_{0.25} \ge 4$
- $\xi_{0.25} = 2$

### Method 1: Shortcut, Markov's inequality caps the upper tail
1. For a positive variable, $P(Y \ge 4) \le \frac{E(Y)}{4} = \frac14$.
2. So $P(Y \le 4) \ge \frac34$: at least three quarters of the mass sits at or below 4.
3. Hence the 0.75 quantile cannot be above 4: $\xi_{0.75} \le 4$. **Answer (b).**
4. The others fail for $Y \sim \text{Exp}(1)$: $\xi_{0.75} = \ln 4 \approx 1.39$ and $\xi_{0.25} = \ln\frac43 \approx 0.29$.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Markov's inequality](https://en.wikipedia.org/wiki/Markov%27s_inequality)

## Q6 | mcq | Probability · transforming a uniform variable | b | m=1 neg=0.33 part=A
$X \sim U(-2, 3)$. Which statement is correct?
- $2X + 5 \sim U(1, 10)$
- $7 - 6X \sim U(-11, 19)$
- $3X^2 + 5 \sim U(5, 32)$
- $|X| \sim U(0, 3)$

### Method 1: Shortcut, only linear maps keep a uniform uniform
1. A linear map $a + bX$ with $b \ne 0$ sends $U$ on an interval to $U$ on the image interval.
2. $7 - 6X$: at $X = -2$ it is 19, at $X = 3$ it is $-11$. So $7 - 6X \sim U(-11, 19)$. **Answer (b).**
3. $2X + 5$ runs from 1 to 11, not 10, so (a) fails.
4. $X^2$ and $|X|$ fold the interval: values of $|X|$ in $(0, 2)$ come from two places, those in $(2, 3)$ from one, so $|X|$ has density $\frac25$ then $\frac15$, not uniform. (c) fails the same way.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Continuous uniform distribution](https://en.wikipedia.org/wiki/Continuous_uniform_distribution)

## Q7 | mcq | Probability · Poisson expectations | d | m=1 neg=0.33 part=A
$X \sim \text{Poisson}(1)$ and $g(x) = 1$ if $x \in \{0, 2\}$, $g(x) = 0$ otherwise, for $x = 0, 1, 2, \dots$. Find $E(g(X))$.
- $e^{-1}$
- $2e^{-1}$
- $\frac52 e^{-1}$
- $\frac32 e^{-1}$

### Method 1: Shortcut, the expectation of an indicator is a probability
1. $E(g(X)) = P(X = 0) + P(X = 2) = e^{-1} + \frac{e^{-1}}{2!}$.
2. $= \frac32 e^{-1}$. **Answer (d).**
3. Option (c) uses $\frac{1^2}{1}$ instead of $\frac{1^2}{2!}$; (b) counts $P(X=1)$ too.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Poisson distribution](https://en.wikipedia.org/wiki/Poisson_distribution)

## Q8 | mcq | Large-sample theory · limit of the scaled minimum | b | m=1 neg=0.33 part=A
$Z_n$ is the smallest order statistic of a sample of size $n$ from $U(0, 1)$, and $nZ_n \xrightarrow{d} Z$. Find $P(Z \le \ln 3)$.
- $\frac14$
- $\frac23$
- $\frac34$
- $\frac13$

### Method 1: Shortcut, the scaled minimum of uniforms is $\text{Exp}(1)$
1. $P(nZ_n > z) = P(\text{all } X_i > z/n) = (1 - \frac zn)^n \to e^{-z}$ for $z > 0$.
2. So $Z \sim \text{Exp}(1)$ and $P(Z \le \ln 3) = 1 - e^{-\ln 3} = 1 - \frac13 = \frac23$. **Answer (b).**
3. Option (d), $\frac13$, is the upper tail $P(Z > \ln 3)$.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
n = 1000
Z = n * rng.uniform(size=(20000, n)).min(axis=1)
print((Z <= np.log(3)).mean())  # close to 2/3
```

### Sources
- [Lesson: Central limit theorem](/lessons/central-limit-theorem)
- [Order statistic](https://en.wikipedia.org/wiki/Order_statistic)

## Q9 | mcq | Sampling distributions · chi-square from differences | c | m=1 neg=0.33 part=A
$X_1, \dots, X_{20}$ is a random sample from $N(5, 2)$. Let $Y_i = X_{2i} - X_{2i-1}$ for $i = 1, \dots, 10$ and $W = \frac14\sum_{i=1}^{10} Y_i^2$. Then $W$ has the
- $t_{20}$ distribution
- $\chi^2_{20}$ distribution
- $\chi^2_{10}$ distribution
- $N(250, 20)$ distribution

### Method 1: Shortcut, standardise each difference
1. Each $Y_i$ is a difference of two independent $N(5, 2)$ variables, so $Y_i \sim N(0, 4)$, and the ten $Y_i$ use disjoint pairs, so they are independent.
2. $Y_i / 2 \sim N(0, 1)$, and $W = \sum_{i=1}^{10} (Y_i/2)^2$ is a sum of 10 squared independent standard normals.
3. So $W \sim \chi^2_{10}$. **Answer (c).**
4. Twenty $X$'s tempt $\chi^2_{20}$, but they were paired into 10 differences. A sum of squares is never $t$ or normal.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Chi-squared distribution](https://en.wikipedia.org/wiki/Chi-squared_distribution)

## Q10 | mcq | Testing of hypotheses · the one-sample t test | a | m=1 neg=0.33 part=A
$x_1, \dots, x_4$ is a sample from $N(\mu, \sigma^2)$, both unknown, with mean $\bar x$ and $s = \sqrt{\frac13\sum_{i=1}^4 (x_i - \bar x)^2}$. The likelihood ratio test of size 0.05 for $H_0: \mu = 0$ against $H_1: \mu \ne 0$ rejects $H_0$ exactly when $\frac{|\bar x|}{s} > k$. Find $k$.
- $\frac12 t_{3, 0.025}$
- $t_{3, 0.025}$
- $2 t_{3, 0.05}$
- $\frac12 t_{3, 0.05}$

### Method 1: Shortcut, the LRT here is the two-sided t test
1. The likelihood ratio test for a normal mean with unknown variance rejects when $|T| = \frac{\sqrt n\,|\bar x|}{s} > t_{n-1, \alpha/2}$.
2. With $n = 4$: $\frac{2|\bar x|}{s} > t_{3, 0.025}$, that is $\frac{|\bar x|}{s} > \frac12 t_{3, 0.025}$. **Answer (a).**
3. (b) forgets the factor $\sqrt n = 2$; (c) and (d) use the one-sided point $t_{3, 0.05}$ for a two-sided test.

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [Student's t-test](https://en.wikipedia.org/wiki/Student%27s_t-test)

## Q11 | mcq | Real analysis · comparison test for series | c | m=2 neg=0.67 part=A
$a_n = \sqrt n\,\sin^2\!\left(\frac1n\right)\cos n$ and $b_n = \sqrt n\,\sin\!\left(\frac{1}{n^2}\right)\cos n$ for $n \in \mathbb{N}$. Which is true?
- $\sum a_n$ converges but $\sum b_n$ does not
- $\sum a_n$ does not converge but $\sum b_n$ converges
- both $\sum a_n$ and $\sum b_n$ converge
- neither $\sum a_n$ nor $\sum b_n$ converges

### Method 1: Shortcut, bound by $n^{-3/2}$ and use absolute convergence
1. $|\sin u| \le |u|$ and $|\cos n| \le 1$.
2. $|a_n| \le \sqrt n \cdot \frac1{n^2} = n^{-3/2}$ and $|b_n| \le \sqrt n \cdot \frac{1}{n^2} = n^{-3/2}$.
3. $\sum n^{-3/2}$ converges ($p = \frac32 > 1$), so both series converge absolutely, hence converge. **Answer (c).**
4. The $\cos n$ factor changes sign irregularly and tempts a "no limit" answer, but absolute convergence makes the signs irrelevant.

### Check it by computer
```python
import numpy as np
n = np.arange(1, 2_000_001, dtype=float)
a = np.sqrt(n) * np.sin(1/n)**2 * np.cos(n)
b = np.sqrt(n) * np.sin(1/n**2) * np.cos(n)
print(a[:10**6].sum(), a.sum(), b[:10**6].sum(), b.sum())  # partial sums settle
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Direct comparison test](https://en.wikipedia.org/wiki/Direct_comparison_test)

## Q12 | mcq | Real analysis · continuity at a point | b | m=2 neg=0.67 part=A
$f_1(x) = \sin\frac1x + \cos\frac1x$ for $x \ne 0$, $f_1(0) = 0$; and $f_2(x) = x\left(\sin\frac1x + \cos\frac1x\right)$ for $x \ne 0$, $f_2(0) = 0$. Then
- $f_1$ is continuous at 0 but $f_2$ is not
- $f_1$ is not continuous at 0 but $f_2$ is
- both are continuous at 0
- neither is continuous at 0

### Method 1: Shortcut, bounded oscillation times $x$ goes to 0
1. $|\sin\frac1x + \cos\frac1x| \le 2$, so $|f_2(x)| \le 2|x| \to 0 = f_2(0)$: $f_2$ is continuous at 0.
2. For $f_1$, take $x_k = \frac{1}{2k\pi} \to 0$: $f_1(x_k) = 0 + 1 = 1 \ne 0$. So $f_1(x) \not\to f_1(0)$: not continuous. **Answer (b).**
3. In fact $f_1$ takes every value in $[-\sqrt2, \sqrt2]$ near 0, so no choice of $f_1(0)$ would make it continuous.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Squeeze theorem](https://en.wikipedia.org/wiki/Squeeze_theorem)

## Q13 | mcq | Calculus · partial derivatives | a | m=2 neg=0.67 part=A
$f(x, y) = |xy| + x$ on $\mathbb{R}^2$. Where does $\frac{\partial f}{\partial x}$ exist?
- at $(0, 0)$ but not at $(0, 1)$
- at $(0, 1)$ but not at $(0, 0)$
- at both $(0, 0)$ and $(0, 1)$
- at neither $(0, 0)$ nor $(0, 1)$

### Method 1: Shortcut, freeze $y$ and look at a function of $x$ alone
1. At $(0, 0)$ freeze $y = 0$: $f(x, 0) = x$, whose derivative at $x = 0$ is 1. So $f_x(0,0)$ exists.
2. At $(0, 1)$ freeze $y = 1$: $f(x, 1) = |x| + x$. The right derivative at 0 is 2, the left is 0. So $f_x(0,1)$ does not exist. **Answer (a).**
3. The $|\cdot|$ tempts "neither", but at $y = 0$ the absolute value is multiplied by 0 and disappears.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Partial derivative](https://en.wikipedia.org/wiki/Partial_derivative)

## Q14 | mcq | Calculus · convexity and local minima | c | m=2 neg=0.67 part=A
$f(x) = 4x^2 - \sin x + \cos 2x$ on $\mathbb{R}$. Then
- $f$ has a point of local maximum
- $f$ has no point of local minimum
- $f$ has exactly one point of local minimum
- $f$ has at least two points of local minima

### Method 1: Shortcut, $f'' > 0$ everywhere
1. $f'(x) = 8x - \cos x - 2\sin 2x$ and $f''(x) = 8 + \sin x - 4\cos 2x \ge 8 - 1 - 4 = 3 > 0$.
2. So $f'$ is strictly increasing: it has at most one zero. Since $f'(x) \to \mp\infty$ as $x \to \mp\infty$, it has exactly one.
3. A strictly convex function with one critical point has exactly one local minimum (the global one) and no local maximum. **Answer (c).**
4. The trigonometric terms tempt (d), but their wiggles are far too small to beat the $8$ in $f''$.

### Check it by computer
```python
import numpy as np
x = np.linspace(-10, 10, 200001)
fpp = 8 + np.sin(x) - 4*np.cos(2*x)
fp = 8*x - np.cos(x) - 2*np.sin(2*x)
print(fpp.min(), np.sum(np.diff(np.sign(fp)) != 0))  # f'' > 0, one sign change of f'
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Convex function](https://en.wikipedia.org/wiki/Convex_function)

## Q15 | mcq | Calculus · improper integrals | c | m=2 neg=0.67 part=A
$I_1 = \displaystyle\int_1^\infty \frac{t\sin t}{e^t}\,dt$ and $I_2 = \displaystyle\int_1^\infty \frac{1}{\sqrt t}\ln\!\left(1 + \frac1t\right)dt$. Which is true?
- $I_1$ converges but $I_2$ does not
- $I_1$ does not converge but $I_2$ converges
- both converge
- neither converges

### Method 1: Shortcut, compare with simpler integrands
1. $\left|\frac{t\sin t}{e^t}\right| \le t e^{-t}$, and $\int_1^\infty t e^{-t}\,dt = 2e^{-1}$ is finite. So $I_1$ converges absolutely.
2. $\ln(1 + u) \le u$ for $u > 0$, so the integrand of $I_2$ is at most $t^{-1/2}\cdot t^{-1} = t^{-3/2}$, and $\int_1^\infty t^{-3/2}\,dt = 2$. So $I_2$ converges. **Answer (c).**
3. The trap in $I_2$ is to see $\frac{1}{\sqrt t}$ alone (which diverges) and forget that $\ln(1 + \frac1t)$ behaves like $\frac1t$.

### Check it by computer
```python
import numpy as np
from scipy import integrate
I1 = integrate.quad(lambda t: t*np.sin(t)*np.exp(-t), 1, np.inf)[0]
I2 = integrate.quad(lambda t: np.log1p(1/t)/np.sqrt(t), 1, np.inf)[0]
print(I1, I2)  # both finite
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Improper integral](https://en.wikipedia.org/wiki/Improper_integral)

## Q16 | mcq | Linear algebra · rank and consistency | b | m=2 neg=0.67 part=A
$A$ is the $3\times 5$ matrix with rows $(0, 1, 3, 1, 2)$, $(1, 6, 2, 3, 4)$, $(1, 8, 8, 5, 8)$, and $b = (3, 1, 10)^T$. For the system $A\mathbf x = b$:
- $\text{rank}(A) = 2$ and the system has a solution
- $\text{rank}(A) = 2$ and the system has no solution
- $\text{rank}(A) = 3$ and the system has a solution
- $\text{rank}(A) = 3$ and the system has no solution

### Method 1: Shortcut, spot the row relation
1. Try row 3 $= p\cdot$row 1 $+ q\cdot$row 2. The first entry gives $q = 1$, the second $p + 6 = 8$, so $p = 2$.
2. Check the rest: $2\cdot 3 + 2 = 8$, $2\cdot 1 + 3 = 5$, $2\cdot 2 + 4 = 8$. All match, and rows 1 and 2 are clearly independent, so $\text{rank}(A) = 2$.
3. The same combination of the right-hand sides gives $2\cdot 3 + 1 = 7 \ne 10$. The augmented matrix has rank 3, so there is no solution. **Answer (b).**
4. Five unknowns and three equations tempt "always solvable", but consistency depends on $b$, not on the count of unknowns.

### Check it by computer
```python
import sympy as sp
A = sp.Matrix([[0, 1, 3, 1, 2], [1, 6, 2, 3, 4], [1, 8, 8, 5, 8]])
b = sp.Matrix([3, 1, 10])
print(A.rank(), A.row_join(b).rank())
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Rouché–Capelli theorem](https://en.wikipedia.org/wiki/Rouch%C3%A9%E2%80%93Capelli_theorem)

## Q17 | mcq | Probability · algebras of sets | b | m=2 neg=0.67 part=A
$\Omega = \{1, 2, 3, 4, 5, 6\}$. Which class of subsets of $\Omega$ is an algebra (contains $\Omega$, closed under complement and finite union)?
- $\mathcal F_1 = \{\emptyset, \Omega, \{1,2\}, \{3,4\}, \{3,6\}\}$
- $\mathcal F_2 = \{\emptyset, \Omega, \{1,2,3\}, \{4,5,6\}\}$
- $\mathcal F_3 = \{\emptyset, \Omega, \{1,2\}, \{4,5\}, \{1,2,4,5\}, \{3,4,5,6\}, \{1,2,3,6\}\}$
- $\mathcal F_4 = \{\emptyset, \{4,5\}, \{1,2,3,6\}\}$

### Method 1: Shortcut, check complements first
1. $\mathcal F_2$: the complement of $\{1,2,3\}$ is $\{4,5,6\}$ and vice versa; their union is $\Omega$. Every complement and union stays inside, so it is an algebra. **Answer (b).**
2. $\mathcal F_1$ lacks the complement $\{3,4,5,6\}$ of $\{1,2\}$.
3. $\mathcal F_3$ lacks $\{3,6\}$, the complement of $\{1,2,4,5\}$. It is easy to miss because it has six non-trivial-looking sets.
4. $\mathcal F_4$ lacks $\Omega$ itself.

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Field of sets](https://en.wikipedia.org/wiki/Field_of_sets)

## Q18 | mcq | Probability · pairwise versus mutual independence | d | m=2 neg=0.67 part=A
Two fair coins $S_1$, $S_2$ are tossed independently. $E$: head on $S_1$; $F$: head on $S_2$; $G$: both coins show the same face. Which statement is NOT correct?
- $E$ and $F$ are independent
- $F$ and $G$ are independent
- $E$ and $G^c$ are independent
- $E$, $F$ and $G$ are mutually independent

### Method 1: Shortcut, the classic pairwise-but-not-mutual example
1. Each event has probability $\frac12$. $P(E \cap F) = P(HH) = \frac14$, $P(F \cap G) = P(HH) = \frac14$, $P(E \cap G^c) = P(HT) = \frac14$: (a), (b), (c) all hold.
2. But $P(E \cap F \cap G) = P(HH) = \frac14 \ne \frac18 = P(E)P(F)P(G)$. Knowing $E$ and $F$ fixes $G$.
3. So mutual independence fails. **Answer (d).**

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Pairwise independence](https://en.wikipedia.org/wiki/Pairwise_independence)

## Q19 | mcq | Probability · variance of a mixture | b | m=2 neg=0.67 part=A
$f_1$ is the $N(0, 1)$ density and $f_2$ the $N(0, 6)$ density. $Y$ has density $f(x) = 0.6 f_1(x) + 0.4 f_2(x)$. Find $\text{Var}(Y)$.
- 7
- 3
- 3.5
- 1

### Method 1: Shortcut, mix the second moments
1. Both parts have mean 0, so $E(Y) = 0$ and $\text{Var}(Y) = E(Y^2) = 0.6\cdot 1 + 0.4\cdot 6$.
2. $= 0.6 + 2.4 = 3$. **Answer (b).**
3. Option (a) adds the variances (as for a sum of independent variables); a mixture averages them. (When the means differ, add the spread of the means too.)

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
N = 10**6
pick = rng.uniform(size=N) < 0.6
Y = np.where(pick, rng.normal(0, 1, N), rng.normal(0, np.sqrt(6), N))
print(Y.var())  # close to 3
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Mixture distribution: moments](https://en.wikipedia.org/wiki/Mixture_distribution#Moments)

## Q20 | mcq | Probability · properties of a distribution function | d | m=2 neg=0.67 part=A
Which of these is a cumulative distribution function?
- $F_1(x) = 0$ for $x < \frac\pi4$; $\sin x$ for $\frac\pi4 \le x < \frac{3\pi}4$; $1$ for $x \ge \frac{3\pi}{4}$
- $F_2(x) = 0$ for $x < 0$; $2\sin x$ for $0 \le x < \frac\pi4$; $1$ for $x \ge \frac\pi4$
- $F_3(x) = 0$ for $x < 0$; $x$ for $0 \le x < \frac13$; $x + \frac13$ for $\frac13 \le x \le \frac12$; $1$ for $x > \frac12$
- $F_4(x) = 0$ for $x < 0$; $\sqrt2\sin x$ for $0 \le x < \frac\pi4$; $1$ for $x \ge \frac\pi4$

### Method 1: Shortcut, test non-decreasing, values in $[0,1]$, right-continuity
1. $F_4$ rises from 0 to $\sqrt2\sin\frac\pi4 = 1$ on $[0, \frac\pi4]$ and stays at 1: non-decreasing, limits 0 and 1, continuous. It is a CDF. **Answer (d).**
2. $F_1$ falls on $(\frac\pi2, \frac{3\pi}4)$, where $\sin$ decreases: not non-decreasing.
3. $F_2$ reaches $2\sin x > 1$ (for example $2\sin\frac\pi6 = 1$ already at $\frac\pi6$, and more after): values above 1.
4. $F_3$ has $F_3(\frac12) = \frac56$ but $F_3(x) = 1$ for every $x > \frac12$, so it is not right-continuous at $\frac12$. The jump itself is fine; it is on the wrong side.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Cumulative distribution function: properties](https://en.wikipedia.org/wiki/Cumulative_distribution_function#Properties)

## Q21 | mcq | Probability · moments of a standard normal | b | m=2 neg=0.67 part=A
$X$ and $-X$ have the same distribution, and $Y = X^2$ has density $g(y) = \dfrac{e^{-y/2}}{\sqrt{2\pi y}}$ for $y > 0$ (0 otherwise). Find $E\big((X - 1)^4\big)$.
- 9
- 10
- 11
- 12

### Method 1: Shortcut, $X$ is standard normal
1. $g$ is the $\chi^2_1$ density, the law of $Z^2$ for $Z \sim N(0,1)$. A symmetric $X$ with $X^2 \sim \chi^2_1$ is $N(0, 1)$ (take $\pm\sqrt Y$ with equal chance).
2. Odd moments vanish; $E(X^2) = 1$, $E(X^4) = 3$.
3. $E(X - 1)^4 = E X^4 - 4E X^3 + 6E X^2 - 4E X + 1 = 3 - 0 + 6 - 0 + 1 = 10$. **Answer (b).**
4. Forgetting the constant term gives 9; using $E X^4 = 1$ by mistake gives 8, not listed.

### Method 2: Use only $Y$
1. Symmetry kills $E X$ and $E X^3$; even powers are moments of $Y$: $E X^2 = E Y = 1$, $E X^4 = E Y^2 = \text{Var}(Y) + 1 = 2 + 1 = 3$.
2. The same expansion gives 10.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
phi = sp.exp(-x**2/2)/sp.sqrt(2*sp.pi)
print(sp.integrate((x - 1)**4 * phi, (x, -sp.oo, sp.oo)))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Normal distribution: moments](https://en.wikipedia.org/wiki/Normal_distribution#Moments)

## Q22 | mcq | Probability · law of total variance | d | m=2 neg=0.67 part=A
$X \sim \text{Exp}(\frac15)$ (density $\frac15 e^{-x/5}$, $x > 0$), and given $X = x$, $Y \sim N(x, 2)$. Find $\text{Var}(X + Y)$.
- 52
- 50
- 2
- 102

### Method 1: Shortcut, condition on $X$
1. Given $X$, $X + Y \sim N(2X, 2)$. So $E(X + Y \mid X) = 2X$ and $\text{Var}(X + Y \mid X) = 2$.
2. Total variance: $\text{Var}(X + Y) = E(2) + \text{Var}(2X) = 2 + 4\cdot 25 = 102$, since $\text{Var}(X) = 5^2 = 25$. **Answer (d).**
3. Option (a), 52, comes from $2 + 2\cdot 25$ (forgetting the 4 in $\text{Var}(2X)$); (b) from $2\cdot 25$; (c) ignores the randomness of $X$.

### Method 2: Write $Y = X + \varepsilon$
1. $Y = X + \varepsilon$ with $\varepsilon \sim N(0, 2)$ independent of $X$, so $X + Y = 2X + \varepsilon$.
2. $\text{Var} = 4\cdot 25 + 2 = 102$.

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Law of total variance](https://en.wikipedia.org/wiki/Law_of_total_variance)

## Q23 | mcq | Probability · covariance from a joint density | d | m=2 neg=0.67 part=A
$(X, Y)$ has joint density $f(x, y) = \frac1x$ for $0 < y < x < 1$, and 0 otherwise. Find $\text{Cov}(X, Y)$.
- $\frac16$
- $\frac1{12}$
- $\frac1{18}$
- $\frac1{24}$

### Method 1: Shortcut, $X \sim U(0,1)$ and $Y \mid X \sim U(0, X)$
1. The marginal of $X$ is $\int_0^x \frac1x\,dy = 1$ on $(0,1)$, and given $X = x$ the density of $Y$ is flat on $(0, x)$.
2. $E X = \frac12$, $E Y = E\frac X2 = \frac14$, $E(XY) = E\left(X\cdot\frac X2\right) = \frac12\cdot\frac13 = \frac16$.
3. $\text{Cov} = \frac16 - \frac12\cdot\frac14 = \frac{1}{24}$. **Answer (d).**
4. Option (a) is $E(XY)$ alone.

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols('x y', positive=True)
E = lambda g: sp.integrate(sp.integrate(g/x, (y, 0, x)), (x, 0, 1))
print(E(x*y) - E(x)*E(y))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Covariance](https://en.wikipedia.org/wiki/Covariance)

## Q24 | mcq | Probability · bivariate normal sample means | b | m=2 neg=0.67 part=A
$(X_1, Y_1), \dots, (X_{20}, Y_{20})$ is a random sample from $N_2(0, 0, 1, 1, \frac34)$, and $\bar X$, $\bar Y$ are the two sample means. Find $\text{Var}(\bar X - \bar Y)$.
- $\frac1{16}$
- $\frac1{40}$
- $\frac1{10}$
- $\frac3{40}$

### Method 1: Shortcut, one pair first, then divide by $n$
1. For one pair, $\text{Var}(X_i - Y_i) = 1 + 1 - 2\cdot\frac34 = \frac12$.
2. $\bar X - \bar Y$ is the mean of the 20 independent differences, so its variance is $\frac{1/2}{20} = \frac1{40}$. **Answer (b).**
3. Option (c), $\frac1{10}$, ignores the correlation ($\frac{2}{20}$).

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Variance of a difference](https://en.wikipedia.org/wiki/Variance#Sum_of_correlated_variables)

## Q25 | mcq | Large-sample theory · normal approximation to the binomial | b | m=2 neg=0.67 part=A
$X_n \sim \text{Bin}(n, \frac14)$. Find $\displaystyle\lim_{n\to\infty}\left[P\left(X_n \le \frac{2n - \sqrt{3n}}{8}\right) + P\left(\frac n6 \le X_n \le \frac n3\right)\right]$. You may use $\Phi(0.5) = 0.6915$, $\Phi(1) = 0.8413$, $\Phi(1.5) = 0.9332$, $\Phi(2) = 0.9772$.
- 1.6915
- 1.3085
- 1.1587
- 0.6915

### Method 1: Shortcut, standardise each bound
1. $E X_n = \frac n4$ and $\text{sd} = \sqrt{n\cdot\frac14\cdot\frac34} = \frac{\sqrt{3n}}{4}$.
2. The first bound is $\frac n4 - \frac{\sqrt{3n}}{8} = \text{mean} - \frac12\,\text{sd}$. By the CLT the first probability tends to $\Phi(-0.5) = 1 - 0.6915 = 0.3085$.
3. The second interval runs from $\frac n6$ to $\frac n3$, that is $\frac{n}{12}$ either side of the mean; in sd units that is $\frac{\sqrt n}{3\sqrt3} \to \infty$. So the second probability tends to 1 (the law of large numbers says the same).
4. Sum: $1.3085$. **Answer (b).**
5. Option (a) uses $\Phi(+0.5)$ for the first term; (d) forgets that the second term tends to 1.

### Check it by computer
```python
from scipy.stats import binom
import math
for n in (10**4, 10**6):
    p = binom.cdf(math.floor((2*n - math.sqrt(3*n))/8), n, 0.25)
    q = binom.cdf(math.floor(n/3), n, 0.25) - binom.cdf(math.ceil(n/6) - 1, n, 0.25)
    print(n, p + q)  # tends to 1.3085
```

### Sources
- [Lesson: Central limit theorem](/lessons/central-limit-theorem)
- [De Moivre–Laplace theorem](https://en.wikipedia.org/wiki/De_Moivre%E2%80%93Laplace_theorem)

## Q26 | mcq | Sampling distributions · building a t statistic | c | m=2 neg=0.67 part=A
$X_1, \dots, X_{10}$ is a sample from $N(3, 4)$ and, independently, $Y_1, \dots, Y_{15}$ from $N(-3, 6)$. $\bar X$, $\bar Y$ are the sample means, $S = \sqrt{\frac19\sum_{i=1}^{10}(X_i - \bar X)^2}$, and $U = \dfrac{\sqrt5\,(\bar X + \bar Y)}{S}$. Then $U$ has the
- $N(0, \frac45)$ distribution
- $\chi^2_9$ distribution
- $t_9$ distribution
- $t_{23}$ distribution

### Method 1: Shortcut, a standard normal over an independent $\sqrt{\chi^2_9/9}$
1. $\bar X + \bar Y \sim N\left(3 - 3,\ \frac4{10} + \frac6{15}\right) = N(0, \frac45)$, so $Z = \frac{\bar X + \bar Y}{\sqrt{4/5}}$ is $N(0,1)$.
2. $\frac{9S^2}{4} \sim \chi^2_9$, independent of $\bar X$ and of the $Y$'s, so $\frac{S}{2} = \sqrt{\chi^2_9/9}$.
3. $U = \frac{\sqrt5(\bar X + \bar Y)}{S} = \frac{\sqrt5\cdot\sqrt{4/5}\,Z}{S} = \frac{2Z}{S} = \frac{Z}{S/2} \sim t_9$. **Answer (c).**
4. The $t$ has the degrees of freedom of the variance estimate, 9, not $10 + 15 - 2 = 23$: only the $X$ sample estimates the spread. Option (a) is the law of $\bar X + \bar Y$, before dividing by $S$.

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [Student's t-distribution: characterisation](https://en.wikipedia.org/wiki/Student%27s_t-distribution#Characterization)

## Q27 | mcq | Estimation · comparing unbiased estimators | d | m=2 neg=0.67 part=A
For $n \ge 2$, $\epsilon_1, \dots, \epsilon_n$ are i.i.d. $N(0, 1)$ and $Y_i = \beta i + \epsilon_i$, $\beta \in \mathbb{R}$. Let $\bar Y = \frac1n\sum Y_i$, $T_1 = \frac{2\bar Y}{n+1}$, $T_2 = \frac1n\sum_{i=1}^n \frac{Y_i}{i}$. Which statement is NOT correct?
- $T_1$ is an unbiased estimator of $\beta$
- $T_2$ is an unbiased estimator of $\beta$
- $\text{Var}(T_1) < \text{Var}(T_2)$
- $\text{Var}(T_1) = \text{Var}(T_2)$

### Method 1: Shortcut, compute both variances
1. $E\bar Y = \beta\cdot\frac{n+1}{2}$, so $E T_1 = \beta$. $E\frac{Y_i}{i} = \beta$, so $E T_2 = \beta$. Both unbiased: (a), (b) correct.
2. $\text{Var}(T_1) = \frac{4}{(n+1)^2}\cdot\frac1n$ and $\text{Var}(T_2) = \frac{1}{n^2}\sum_{i=1}^n \frac1{i^2}$.
3. Compare $n^2\text{Var}$: $\frac{4n}{(n+1)^2} < 1 \le \sum \frac1{i^2}$ (the left side is at most $\frac89$ for $n \ge 2$). So $\text{Var}(T_1) < \text{Var}(T_2)$ always: (c) correct and (d) is the wrong statement. **Answer (d).**

### Check it by computer
```python
for n in (2, 5, 50):
    v1 = 4/((n + 1)**2 * n)
    v2 = sum(1/i**2 for i in range(1, n + 1))/n**2
    print(n, v1, v2, v1 < v2)
```

### Sources
- [Lesson: Estimation and maximum likelihood](/lessons/estimation-mle)
- [Bias of an estimator](https://en.wikipedia.org/wiki/Bias_of_an_estimator)

## Q28 | mcq | Estimation · MLE over a finite parameter set | a | m=2 neg=0.67 part=A
A coin with $P(\text{head}) = p$ is tossed $m$ times independently, where $p \in \{\frac14, \frac34\}$ and $m \in \{3, 5\}$. Three heads are seen. Which is correct?
- $(3, \frac34)$ is a maximum likelihood estimate of $(m, p)$
- $(5, \frac14)$ is a maximum likelihood estimate of $(m, p)$
- $(5, \frac34)$ is a maximum likelihood estimate of $(m, p)$
- the maximum likelihood estimate of $(m, p)$ is not unique

### Method 1: Shortcut, list the four likelihoods
1. $L(m, p) = \binom m3 p^3(1-p)^{m-3}$.
2. $L(3, \frac34) = \frac{27}{64} \approx 0.422$; $L(3, \frac14) = \frac1{64} \approx 0.016$; $L(5, \frac34) = 10\cdot\frac{27}{64}\cdot\frac1{16} \approx 0.264$; $L(5, \frac14) = 10\cdot\frac1{64}\cdot\frac9{16} \approx 0.088$.
3. The largest is at $(3, \frac34)$, and it is the only maximiser. **Answer (a).**
4. The $\binom53 = 10$ factor tempts (c), but the two extra tails cost a factor $\frac1{16}$.

### Check it by computer
```python
from math import comb
for m in (3, 5):
    for p in (0.25, 0.75):
        print(m, p, comb(m, 3) * p**3 * (1 - p)**(m - 3))
```

### Sources
- [Lesson: Estimation and maximum likelihood](/lessons/estimation-mle)
- [Maximum likelihood estimation](https://en.wikipedia.org/wiki/Maximum_likelihood_estimation)

## Q29 | mcq | Testing of hypotheses · MP test for an exponential rate | a | m=2 neg=0.67 part=A
$X_1, \dots, X_n$ is a sample from $\text{Exp}(\lambda)$ with $\lambda \in \{1, 2\}$. The most powerful test of size $\alpha \in (0,1)$ for $H_0: \lambda = 1$ against $H_1: \lambda = 2$ rejects $H_0$ exactly when
- $\sum X_i \le \frac12\chi^2_{2n, 1-\alpha}$
- $\sum X_i \ge 2\chi^2_{2n, 1-\alpha}$
- $\sum X_i \le \frac12\chi^2_{n, 1-\alpha}$
- $\sum X_i \ge 2\chi^2_{n, 1-\alpha}$

### Method 1: Shortcut, a larger rate means smaller values
1. $\frac{L(2)}{L(1)} = 2^n e^{-\sum x_i}$ decreases in $\sum x_i$, so the Neyman–Pearson test rejects for small $\sum X_i \le c$.
2. Under $H_0$, $2\sum X_i \sim \chi^2_{2n}$ (each $2X_i \sim \text{Exp}(\frac12) = \chi^2_2$).
3. Size $\alpha$: $P(\chi^2_{2n} \le 2c) = \alpha$, so $2c$ is the lower $\alpha$ point, $\chi^2_{2n, 1-\alpha}$ in the paper's upper-tail notation, and $c = \frac12\chi^2_{2n, 1-\alpha}$. **Answer (a).**
4. (b) and (d) reject in the wrong tail; (c) uses $n$ degrees of freedom instead of $2n$.

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [Neyman–Pearson lemma](https://en.wikipedia.org/wiki/Neyman%E2%80%93Pearson_lemma)

## Q30 | mcq | Testing of hypotheses · power from a chi-square table | a | m=2 neg=0.67 part=A
$X_1, \dots, X_{10}$ is a sample from $N(0, \sigma^2)$. A size-0.05 test of $H_0: \sigma^2 \le 1$ against $H_1: \sigma^2 > 1$ rejects when $\sum X_i^2 > 18.307$. Let $\beta$ be its power at $\sigma^2 = 2$. Given $\chi^2_{10, 0.05} = 18.307$, $\chi^2_{10, 0.1} = 15.9872$, $\chi^2_{10, 0.25} = 12.5489$, $\chi^2_{10, 0.5} = 9.3418$, $\chi^2_{10, 0.75} = 6.7372$, $\chi^2_{10, 0.9} = 4.8652$, $\chi^2_{10, 0.95} = 3.9403$, $\chi^2_{10, 0.975} = 3.247$, $\beta$ lies in
- $(0.50, 0.75)$
- $(0.75, 0.90)$
- $(0.90, 0.95)$
- $(0.95, 0.975)$

### Method 1: Shortcut, rescale to a $\chi^2_{10}$ and bracket in the table
1. At $\sigma^2 = 2$, $\frac{\sum X_i^2}{2} \sim \chi^2_{10}$, so $\beta = P(\chi^2_{10} > 9.1535)$.
2. $9.1535$ lies between $\chi^2_{10, 0.75} = 6.7372$ and $\chi^2_{10, 0.5} = 9.3418$. Upper-tail areas run the other way, so $\beta$ is between 0.5 and 0.75. **Answer (a).**
3. The exact value is about 0.518. Picking (b) comes from reading the table's subscripts as lower-tail areas.

### Check it by computer
```python
from scipy.stats import chi2
print(chi2(10).sf(18.307/2))
```

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [Statistical power](https://en.wikipedia.org/wiki/Power_(statistics))

## Q31 | msq | Real analysis · ratio test | a;b | m=2 part=B
$a_1 = 1$, $a_{n+1} = a_n\left(\dfrac{\sqrt n + \sin n}{n}\right)$ and $b_n = a_n^2$ for $n \in \mathbb{N}$. Which statements are correct?
- $\sum a_n$ converges
- $\sum b_n$ converges
- $\sum a_n$ converges but $\sum b_n$ does not
- neither $\sum a_n$ nor $\sum b_n$ converges

### Method 1: Shortcut, the ratio tends to 0
1. $\left|\frac{a_{n+1}}{a_n}\right| = \frac{|\sqrt n + \sin n|}{n} \le \frac{\sqrt n + 1}{n} \to 0$.
2. By the ratio test $\sum a_n$ converges absolutely. Then $\left|\frac{b_{n+1}}{b_n}\right|$ is the square of that ratio, also $\to 0$, so $\sum b_n$ converges. **Answer (a), (b).**
3. (c) and (d) contradict this. (Also, once $a_n \to 0$, $a_n^2 \le |a_n|$ eventually, so $\sum b_n$ would follow from absolute convergence of $\sum a_n$ anyway.)

### Check it by computer
```python
import math
a, A, B = 1.0, 0.0, 0.0
for n in range(1, 200):
    A += a; B += a*a
    a *= (math.sqrt(n) + math.sin(n))/n
print(A, B)  # both partial sums settle
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Ratio test](https://en.wikipedia.org/wiki/Ratio_test)

## Q32 | msq | Calculus · mean value theorem | b;c;d | m=2 part=B
$f: \mathbb{R} \to \mathbb{R}$ is twice differentiable with $f(0) = 0$, $f(2) = 4$, $f(4) = 4$, $f(8) = 12$. Which statements are correct?
- $f'(x) \le 1$ for all $x \in [0, 2]$
- $f'(x_1) > 1$ for some $x_1 \in [0, 2]$
- $f'(x_2) > 1$ for some $x_2 \in [4, 8]$
- $f''(x_3) = 0$ for some $x_3 \in [0, 8]$

### Method 1: Shortcut, read off three average slopes
1. Mean value theorem: slopes over $[0,2]$, $[2,4]$, $[4,8]$ are $2$, $0$, $2$. So $f'(c_1) = 2$, $f'(c_2) = 0$, $f'(c_3) = 2$ with $0 < c_1 < 2 < c_2 < 4 < c_3 < 8$.
2. $f'(c_1) = 2 > 1$ gives (b) and kills (a); $f'(c_3) = 2 > 1$ gives (c).
3. Apply the mean value theorem to $f'$ on $[c_1, c_2]$ and $[c_2, c_3]$: $f''$ takes a negative value ($\frac{0-2}{c_2 - c_1}$) and a positive one. Derivatives have the intermediate value property (Darboux), so $f''(x_3) = 0$ for some $x_3$ between. **Answer (b), (c), (d).**
4. Simpler view for (d): $f'$ goes $2 \to 0 \to 2$, so it has an interior minimum on $[c_1, c_3]$, where $f'' = 0$.

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Darboux's theorem](https://en.wikipedia.org/wiki/Darboux%27s_theorem_(analysis))

## Q33 | msq | Linear algebra · eigenvalues of a polynomial in A | a;b;d | m=2 part=B
$A$ is a real $3\times 3$ matrix with characteristic roots 1 and 2, and 12 is a characteristic root of $A + A^2$. Which statements are correct?
- $\det(A) \ne 0$
- $\det(A + A^2) \ne 0$
- $\det(A) = 0$
- $\text{trace}(A + A^2) = 20$

### Method 1: Shortcut, eigenvalues of $A + A^2$ are $\lambda + \lambda^2$
1. If $A$ has roots $1, 2, \mu$, then $A + A^2$ has roots $2, 6, \mu + \mu^2$. Neither 2 nor 6 is 12, so $\mu^2 + \mu = 12$: $\mu = 3$ or $\mu = -4$.
2. $\det A = 1\cdot 2\cdot\mu = 6$ or $-8$, never 0: (a) yes, (c) no.
3. $\det(A + A^2) = 2\cdot 6\cdot 12 = 144 \ne 0$: (b) yes.
4. $\text{trace}(A + A^2) = 2 + 6 + 12 = 20$ either way: (d) yes. **Answer (a), (b), (d).**

### Check it by computer
```python
import numpy as np
for mu in (3, -4):
    A = np.diag([1.0, 2.0, mu])
    B = A + A @ A
    print(mu, np.linalg.det(A), np.linalg.det(B), np.trace(B))
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Spectral mapping for polynomials](https://en.wikipedia.org/wiki/Eigenvalues_and_eigenvectors#Additional_properties)

## Q34 | msq | Probability · non-transitive dice | a;b;d | m=2 part=B
Four dice are rolled once each, independently, every face equally likely. Faces: $D_1$: 4, 4, 4, 4, 0, 0; $D_2$: 3, 3, 3, 3, 3, 3; $D_3$: 6, 6, 2, 2, 2, 2; $D_4$: 5, 5, 5, 1, 1, 1. $X_i$ is the top face of $D_i$. Which statements are correct?
- $P(X_1 > X_2) = \frac23$
- $P(X_3 > X_4) = \frac23$
- $P(X_2 > X_3) = \frac13$
- the events $\{X_1 > X_2\}$ and $\{X_2 > X_3\}$ are independent

### Method 1: Shortcut, $D_2$ is always 3
1. $X_1 > 3$ exactly when $X_1 = 4$: probability $\frac46 = \frac23$. (a) yes.
2. $X_3 > X_4$: if $X_3 = 6$ (prob $\frac13$) always; if $X_3 = 2$ (prob $\frac23$) only when $X_4 = 1$ (prob $\frac12$). Total $\frac13 + \frac13 = \frac23$. (b) yes.
3. $X_2 > X_3$ exactly when $X_3 = 2$: probability $\frac23$, not $\frac13$. (c) no.
4. $\{X_1 > X_2\} = \{X_1 = 4\}$ depends only on $D_1$ and $\{X_2 > X_3\} = \{X_3 = 2\}$ only on $D_3$; separate dice are independent. (d) yes. **Answer (a), (b), (d).**
5. These are Efron's dice: each beats the next with probability $\frac23$, going round in a circle.

### Check it by computer
```python
from itertools import product
from fractions import Fraction
D = [[4,4,4,4,0,0], [3]*6, [6,6,2,2,2,2], [5,5,5,1,1,1]]
P = lambda ev: Fraction(sum(ev(r) for r in product(*D)), 6**4)
a = P(lambda r: r[0] > r[1]); c = P(lambda r: r[1] > r[2])
print(a, P(lambda r: r[2] > r[3]), c, P(lambda r: r[0] > r[1] and r[1] > r[2]) == a*c)
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Intransitive dice](https://en.wikipedia.org/wiki/Intransitive_dice)

## Q35 | msq | Probability · symmetric distributions | b;c | m=2 part=B
$X$ is continuous with density $f$ satisfying $f(x) = f(-x)$ for all $x$, and its MGF $M(t)$ exists for $t \in (-1, 1)$. Which statements are correct?
- $P(X = -X) = 1$
- 0 is the median of $X$
- $M(t) = M(-t)$ for all $t \in (-1, 1)$
- $E(X) = 1$

### Method 1: Shortcut, $X$ and $-X$ have the same law, they are not the same variable
1. $X = -X$ only when $X = 0$, and a continuous variable has $P(X = 0) = 0$. (a) no.
2. Symmetry gives $P(X \le 0) = P(X \ge 0) = \frac12$, so 0 is a median. (b) yes.
3. $M(-t) = E(e^{-tX}) = E(e^{t(-X)}) = M(t)$, as $-X$ has the same law. (c) yes.
4. The MGF exists near 0, so $E(X)$ exists, and by symmetry it is 0, not 1. (d) no. **Answer (b), (c).**
5. Option (a) is the trap: "same distribution" is not "equal almost surely".

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Symmetric probability distribution](https://en.wikipedia.org/wiki/Symmetric_probability_distribution)

## Q36 | msq | Probability · minimum and maximum of two binomials | a;b;d | m=2 part=B
$X \sim \text{Bin}(18, 0.5)$ and $Y \sim \text{Bin}(20, 0.5)$ are independent; $U = \min\{X, Y\}$, $V = \max\{X, Y\}$. Which statements are correct?
- $E(U + V) = 19$
- $E(|X - Y|) = E(V - U)$
- $\text{Var}(U + V) = 16$
- $38 - (X + Y)$ has the $\text{Bin}(38, 0.5)$ distribution

### Method 1: Shortcut, $U + V = X + Y$ and $V - U = |X - Y|$
1. Min plus max is the sum: $E(U + V) = 9 + 10 = 19$. (a) yes.
2. Max minus min is the absolute difference, pointwise, so the expectations agree. (b) yes.
3. $\text{Var}(U + V) = \text{Var}(X + Y) = 4.5 + 5 = 9.5$, not 16. (c) no.
4. $X + Y \sim \text{Bin}(38, 0.5)$ (same $p$, independent), and $38 - (X + Y)$ counts the failures, which is $\text{Bin}(38, 0.5)$ too when $p = \frac12$. (d) yes. **Answer (a), (b), (d).**

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
X = rng.binomial(18, .5, 10**6); Y = rng.binomial(20, .5, 10**6)
U, V = np.minimum(X, Y), np.maximum(X, Y)
print((U + V).mean(), (U + V).var(), np.abs(X - Y).mean(), (V - U).mean())
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Binomial distribution: sums](https://en.wikipedia.org/wiki/Binomial_distribution#Sums_of_binomials)

## Q37 | msq | Probability · a joint density with two exponentials inside | a;b;c | m=2 part=B
$(X, Y)$ has joint density $f(x, y) = e^{-x}$ for $0 \le y < x < \infty$, and 0 otherwise. Which statements are correct?
- $P(Y^2 = 3X) = 0$
- $P(X > 2Y) = \frac12$
- $P(X - Y \ge 1) = e^{-1}$
- $P(X > \ln 2 \mid Y > \ln 3) = 0$

### Method 1: Shortcut, $Y$ and $W = X - Y$ are independent $\text{Exp}(1)$
1. Change variables $Y = y$, $W = X - Y = w$ (Jacobian 1): the density becomes $e^{-(y + w)}$ on $y, w > 0$, a product of two $\text{Exp}(1)$ densities.
2. (a) A curve has zero area, so a continuous pair lands on it with probability 0. Yes.
3. (b) $X > 2Y \iff W > Y$; by symmetry of two i.i.d. variables this is $\frac12$. Yes.
4. (c) $P(W \ge 1) = e^{-1}$. Yes.
5. (d) $Y > \ln 3$ forces $X > Y > \ln 3 > \ln 2$, so the conditional probability is 1, not 0. **Answer (a), (b), (c).**

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
Y = rng.exponential(size=10**6); X = Y + rng.exponential(size=10**6)
print((X > 2*Y).mean(), (X - Y >= 1).mean(), np.exp(-1), (X[Y > np.log(3)] > np.log(2)).mean())
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Exponential distribution](https://en.wikipedia.org/wiki/Exponential_distribution)

## Q38 | msq | Large-sample theory · what holds without normality | a;b | m=2 part=B
For $n \ge 2$, $X_1, \dots, X_n$ is a sample from a distribution with $E(X_1) = 0$, $\text{Var}(X_1) = 1$ and $E(X_1^4) < \infty$. $\bar X_n$ is the sample mean and $S_n^2 = \frac1{n-1}\sum (X_i - \bar X_n)^2$. Which statements are always correct?
- $E(S_n^2) = 1$ for all $n \ge 2$
- $\sqrt n\,\bar X_n \xrightarrow{d} Z$ where $Z \sim N(0, 1)$
- $\bar X_n$ and $S_n^2$ are independent for all $n \ge 2$
- $\frac1n\sum X_i^2 \xrightarrow{P} 2$

### Method 1: Shortcut, separate general facts from normal-only facts
1. $S_n^2$ with divisor $n - 1$ is unbiased for the variance for any distribution with finite variance: (a) yes.
2. The CLT needs only finite variance: (b) yes.
3. Independence of $\bar X_n$ and $S_n^2$ characterises the normal distribution; for, say, a centred Bernoulli it fails. (c) no.
4. By the weak law, $\frac1n\sum X_i^2 \to E(X_1^2) = 1$, not 2. (d) no. **Answer (a), (b).**

### Sources
- [Lesson: Central limit theorem](/lessons/central-limit-theorem)
- [Bessel's correction](https://en.wikipedia.org/wiki/Bessel%27s_correction)

## Q39 | msq | Sampling distributions · t and F from split samples | a;d | m=2 part=B
$X_1, \dots, X_{50}$ is a sample from $N(0, \sigma^2)$. $\bar X_e$, $S_e$ are the mean and the divisor-24 standard deviation of the 25 even-indexed $X$'s, and $\bar X_o$, $S_o$ the same for the 25 odd-indexed ones. Which statements are correct?
- $\dfrac{5\bar X_e}{S_e}$ has the $t_{24}$ distribution
- $\dfrac{5(\bar X_e + \bar X_o)}{\sqrt{S_e^2 + S_o^2}}$ has the $t_{49}$ distribution
- $\dfrac{49 S_o^2}{\sigma^2}$ has the $\chi^2_{49}$ distribution
- $\dfrac{S_o^2}{S_e^2}$ has the $F_{24, 24}$ distribution

### Method 1: Shortcut, two independent samples of 25
1. (a) $\frac{\sqrt{25}\,\bar X_e}{S_e}$ is the one-sample $t$ statistic for a true mean 0: $t_{24}$. Yes.
2. (b) $\bar X_e + \bar X_o \sim N(0, \frac{2\sigma^2}{25})$ and $\frac{24(S_e^2 + S_o^2)}{\sigma^2} \sim \chi^2_{48}$, independent. Dividing, $\frac{5(\bar X_e + \bar X_o)}{\sqrt{S_e^2 + S_o^2}} = \frac{N(0,1)}{\sqrt{\chi^2_{48}/48}} \sim t_{48}$, not $t_{49}$. No.
3. (c) $\frac{24 S_o^2}{\sigma^2} \sim \chi^2_{24}$; the factor 49 is wrong. No.
4. (d) A ratio of two independent variance estimates with the same $\sigma^2$, each on 24 degrees of freedom: $F_{24,24}$. Yes. **Answer (a), (d).**
5. In (b) the 48 degrees of freedom come from two variance estimates of 24 each; 49 would come from the pooled 50 with one mean.

### Check it by computer
```python
import numpy as np
from scipy import stats
rng = np.random.default_rng(0)
X = rng.normal(0, 3, (200000, 50)); O = X[:, 0::2]
C = 49*O.var(1, ddof=1)/9   # sigma^2 = 9
print(C.mean(), C.var(), 'chi2_49 would have mean 49 and variance 98')  # variance near 200: not chi2_49
```

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [F-distribution](https://en.wikipedia.org/wiki/F-distribution)

## Q40 | msq | Testing of hypotheses · MP and UMP tests for a normal mean | b;c | m=2 part=B
$\theta_0 < \theta_1$ are constants and a random sample is drawn from $N(\theta, 1)$. For $H_0: \theta = \theta_0$ against $H_1: \theta = \theta_1$ at level 0.05, let $\alpha$ and $\beta$ be the size and power of the most powerful test $\psi_0$. Which statements are correct?
- $\beta < \alpha$
- $\psi_0$ is the UMP test of level $\alpha$ for $H_0: \theta = \theta_0$ against $H_1: \theta > \theta_0$
- $\alpha < \beta$
- $\psi_0$ is the UMP test of level $\alpha$ for $H_0: \theta = \theta_0$ against $H_1: \theta < \theta_0$

### Method 1: Shortcut, the MP test rejects for large $\bar X$
1. The likelihood ratio $\frac{L(\theta_1)}{L(\theta_0)}$ increases in $\bar x$ when $\theta_1 > \theta_0$, so $\psi_0$ rejects when $\bar X > c$. The rejection region does not depend on which $\theta_1 > \theta_0$ we picked, so $\psi_0$ is UMP against $\theta > \theta_0$. (b) yes, (d) no.
2. An MP test is unbiased: its power beats its size, $\beta > \alpha$, unless the two laws are equal. Here $\bar X$ shifts right under $\theta_1$, so $P_{\theta_1}(\bar X > c) > P_{\theta_0}(\bar X > c)$. (c) yes, (a) no. **Answer (b), (c).**

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [Uniformly most powerful test](https://en.wikipedia.org/wiki/Uniformly_most_powerful_test)

## Q41 | num | Real analysis · radius of convergence | 5 | m=1 part=C
Find the radius of convergence of the power series $\displaystyle\sum_{n=0}^\infty \frac{2n\,(x + 3)^n}{5^n}$ (an integer).

### Method 1: Shortcut, the $n$ in front does not change the radius
1. With $c_n = \frac{2n}{5^n}$, $\left|\frac{c_{n+1}}{c_n}\right| = \frac{n+1}{n}\cdot\frac15 \to \frac15$.
2. So the radius is $R = 5$: the series converges for $|x + 3| < 5$. **Answer 5.**
3. A polynomial factor like $2n$ has $\sqrt[n]{2n} \to 1$, so it never moves the radius; only the $5^n$ matters. Reading the coefficient as $\frac{2^n}{5^n}$ would give $\frac52$, which is not an integer.

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Radius of convergence](https://en.wikipedia.org/wiki/Radius_of_convergence)

## Q42 | num | Calculus · differentiating an integral with variable limit | 1 | m=1 part=C
$f(x) = \displaystyle\int_{-1}^{x^2 - 2x} e^{t^2 - t}\,dt$ for $x \in \mathbb{R}$. If $f$ is decreasing on $(0, m)$ and increasing on $(m, \infty)$, find $m$ (an integer).

### Method 1: Shortcut, the sign of $f'$ is the sign of the inner derivative
1. By the fundamental theorem and the chain rule, $f'(x) = e^{u^2 - u}\cdot(2x - 2)$ with $u = x^2 - 2x$.
2. The exponential is always positive, so $f'$ has the sign of $2x - 2$: negative for $x < 1$, positive for $x > 1$. **Answer 1.**
3. The integrand never vanishes, so the lower limit $-1$ and the shape of $e^{t^2 - t}$ do not matter.

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Leibniz integral rule](https://en.wikipedia.org/wiki/Leibniz_integral_rule)

## Q43 | num | Linear algebra · dimension of a subspace | 3 | m=1 part=C
$V = \{(x_1, x_2, x_3, x_4) \in \mathbb{R}^4 : x_1 = x_2\}$ is a subspace of $\mathbb{R}^4$. Find $\dim V$.

### Method 1: Shortcut, one independent equation removes one dimension
1. $V$ is the kernel of the non-zero linear map $x \mapsto x_1 - x_2$, so $\dim V = 4 - 1 = 3$. **Answer 3.**
2. A basis: $(1, 1, 0, 0)$, $(0, 0, 1, 0)$, $(0, 0, 0, 1)$.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Rank–nullity theorem](https://en.wikipedia.org/wiki/Rank%E2%80%93nullity_theorem)

## Q44 | num | Probability · binomial complement | 0.60..0.65 | m=1 part=C note="The official key accepts 0.60 to 0.65."
Twelve fair dice are rolled independently. Find the probability of getting at least two sixes (2 decimal places).

### Method 1: Shortcut, subtract zero and one six
1. The number of sixes is $\text{Bin}(12, \frac16)$.
2. $P(\ge 2) = 1 - \left(\frac56\right)^{12} - 12\cdot\frac16\left(\frac56\right)^{11}$.
3. $\left(\frac56\right)^{12} \approx 0.1122$ and $12\cdot\frac16\left(\frac56\right)^{11} = 2\left(\frac56\right)^{11} \approx 0.2692$.
4. $P \approx 1 - 0.1122 - 0.2692 = 0.6187 \approx 0.62$. **Answer 0.62.**

### Check it by computer
```python
from scipy.stats import binom
print(binom.sf(1, 12, 1/6))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Binomial distribution](https://en.wikipedia.org/wiki/Binomial_distribution)

## Q45 | num | Probability · reading a binomial MGF | 9 | m=1 part=C
$X$ has MGF $M(t) = \left(\dfrac{1 + 3e^t}{4}\right)^2$ for all real $t$. With $\alpha = E(X) - \text{Var}(X)$, find $8\alpha$.

### Method 1: Shortcut, recognise $\text{Bin}(2, \frac34)$
1. $(q + pe^t)^n$ is the binomial MGF; here $n = 2$, $p = \frac34$.
2. $E X = 2\cdot\frac34 = \frac32$ and $\text{Var} X = 2\cdot\frac34\cdot\frac14 = \frac38$.
3. $\alpha = \frac32 - \frac38 = \frac98$, so $8\alpha = 9$. **Answer 9.**

### Check it by computer
```python
import sympy as sp
t = sp.symbols('t')
M = ((1 + 3*sp.exp(t))/4)**2
m1 = sp.diff(M, t).subs(t, 0); m2 = sp.diff(M, t, 2).subs(t, 0)
print(8*(m1 - (m2 - m1**2)))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Moment-generating function](https://en.wikipedia.org/wiki/Moment-generating_function)

## Q46 | num | Large-sample theory · truncated Cauchy sums | 0 | m=1 part=C
$X_1, \dots, X_n$ is a sample from the Cauchy density $\frac{1}{\pi(1 + x^2)}$. Let $g(x) = x$ for $-1000 \le x \le 1000$ and $g(x) = 0$ otherwise, and $\alpha = \displaystyle\lim_{n\to\infty} P\left(\frac{1}{n^{3/4}}\sum_{i=1}^n g(X_i) > \frac12\right)$. Find $100\alpha$.

### Method 1: Shortcut, truncation gives finite variance
1. $g(X_i)$ is bounded, so it has finite variance $v$; by symmetry its mean is 0.
2. $\text{Var}\left(n^{-3/4}\sum g(X_i)\right) = n\cdot v / n^{3/2} = v/\sqrt n \to 0$, so the scaled sum tends to 0 in probability (Chebyshev).
3. Hence $P(\cdot > \frac12) \to 0$: $\alpha = 0$ and $100\alpha = 0$. **Answer 0.**
4. The Cauchy name tempts "no law of large numbers", but $g$ cuts off the heavy tails, and $n^{3/4}$ grows faster than the $\sqrt n$ spread of the sum.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
for n in (10**3, 10**5):
    X = rng.standard_cauchy((200, n)); G = np.where(np.abs(X) <= 1000, X, 0)
    print(n, (G.sum(1)/n**0.75 > 0.5).mean())  # falls toward 0
```

### Sources
- [Lesson: Central limit theorem](/lessons/central-limit-theorem)
- [Chebyshev's inequality](https://en.wikipedia.org/wiki/Chebyshev%27s_inequality)

## Q47 | num | Large-sample theory · law of large numbers for an F variable | 1.00..1.20 | m=1 part=C note="The official key accepts 1.00 to 1.20."
$X_1, \dots, X_n$ is a sample from $F_{20, 40}$. Find the limit in probability of $\frac1n\sum_{i=1}^n \frac{1}{X_i}$ (2 decimal places).

### Method 1: Shortcut, $1/X$ is $F_{40, 20}$
1. If $X \sim F_{20,40}$, then $\frac1X \sim F_{40, 20}$.
2. The mean of $F_{m, k}$ is $\frac{k}{k - 2}$ (for $k > 2$), so $E\frac1X = \frac{20}{18} = \frac{10}{9}$.
3. By the weak law, the average tends to $\frac{10}9 \approx 1.11$. **Answer 1.11.**
4. Using $\frac{1}{E X} = \frac{38}{40} = 0.95$ is the trap: the mean of a reciprocal is not the reciprocal of the mean.

### Check it by computer
```python
from scipy import stats, integrate
import numpy as np
print(integrate.quad(lambda x: stats.f(20, 40).pdf(x)/x, 0, np.inf)[0])
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [F-distribution](https://en.wikipedia.org/wiki/F-distribution)

## Q48 | num | Order statistics · maximum of uniforms | 20 | m=1 part=C
$X_1, \dots, X_{10}$ is a sample from $\text{Exp}(1)$ and $W = \max\{e^{-X_1}, \dots, e^{-X_{10}}\}$. Find $22E(W)$.

### Method 1: Shortcut, $e^{-X}$ is uniform
1. $P(e^{-X} \le u) = P(X \ge -\ln u) = u$ for $0 < u < 1$: $e^{-X_i} \sim U(0,1)$.
2. The maximum of 10 independent uniforms has mean $\frac{10}{11}$.
3. $22\cdot\frac{10}{11} = 20$. **Answer 20.**

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
W = np.exp(-rng.exponential(size=(10**6, 10))).max(axis=1)
print(22*W.mean())
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Order statistic of uniforms](https://en.wikipedia.org/wiki/Order_statistic#Order_statistics_sampled_from_a_uniform_distribution)

## Q49 | num | Order statistics · minimum of Pareto variables | 6 | m=1 part=C
$X_1, X_2, X_3$ are i.i.d. with density $f(x) = \frac{1}{2x^3}$ for $x > \frac12$ (0 otherwise). With $X_{(1)} = \min\{X_1, X_2, X_3\}$, find $10E(X_{(1)})$.

### Method 1: Shortcut, survival function of the minimum
1. $P(X > x) = \int_x^\infty \frac{dt}{2t^3} = \frac{1}{4x^2}$ for $x \ge \frac12$.
2. $P(X_{(1)} > x) = \left(\frac1{4x^2}\right)^3 = \frac{1}{64x^6}$, a Pareto tail with index 6 starting at $\frac12$.
3. $E X_{(1)} = \frac12 + \int_{1/2}^\infty \frac{dx}{64x^6} = \frac12 + \frac{1}{64}\cdot\frac{2^5}{5} = \frac12 + \frac1{10} = \frac35$.
4. $10E(X_{(1)}) = 6$. **Answer 6.**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x', positive=True)
print(10*(sp.Rational(1, 2) + sp.integrate((1/(4*x**2))**3, (x, sp.Rational(1, 2), sp.oo))))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Pareto distribution](https://en.wikipedia.org/wiki/Pareto_distribution)

## Q50 | num | Estimation · UMVUE of an exponential mean | 3.50..3.55 | m=1 part=C note="The official key accepts 3.50 to 3.55."
Bulb lifetimes (months) follow $\text{Exp}(\lambda)$ with density $\lambda e^{-\lambda x}$, $x > 0$. A sample of 10 bulbs has mean $\bar x = 3.52$. Find the UMVUE of $\frac1\lambda$ from this sample (months, 2 decimal places).

### Method 1: Shortcut, the sample mean is unbiased and a function of the complete sufficient statistic
1. $\sum X_i$ is complete and sufficient for $\lambda$, and $E\bar X = \frac1\lambda$.
2. By Lehmann–Scheffé, $\bar X$ is the UMVUE of $\frac1\lambda$. Its value here is 3.52. **Answer 3.52.**
3. The trap is to estimate $\lambda$ (whose UMVUE is $\frac{n-1}{\sum X_i}$) and then invert; the question asks for the mean itself.

### Sources
- [Lesson: Estimation and maximum likelihood](/lessons/estimation-mle)
- [Lehmann–Scheffé theorem](https://en.wikipedia.org/wiki/Lehmann%E2%80%93Scheff%C3%A9_theorem)

## Q51 | num | Calculus · limits by Taylor expansion | 1 | m=2 part=C
Find $\displaystyle\lim_{n\to\infty} n\left(\sin\frac{1}{2n} - \frac12 e^{-1/n} + \frac12\right)$ (an integer).

### Method 1: Shortcut, first-order Taylor terms
1. Put $h = \frac1n \to 0$. Then $\sin\frac h2 = \frac h2 + O(h^3)$ and $e^{-h} = 1 - h + O(h^2)$.
2. The bracket is $\frac h2 - \frac12(1 - h) + \frac12 + O(h^2) = h + O(h^2)$.
3. Multiplying by $n = \frac1h$ gives $1 + O(h) \to 1$. **Answer 1.**
4. Each piece contributes $\frac12$; dropping the $e^{-1/n}$ correction gives the wrong value $\frac12$.

### Check it by computer
```python
import sympy as sp
n = sp.symbols('n', positive=True)
print(sp.limit(n*(sp.sin(1/(2*n)) - sp.exp(-1/n)/2 + sp.Rational(1, 2)), n, sp.oo))
```

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Taylor series](https://en.wikipedia.org/wiki/Taylor_series)

## Q52 | num | Calculus · double integrals in polar coordinates | 2 | m=2 part=C
Evaluate $\displaystyle\int_0^2\int_x^{\sqrt{8 - x^2}} \frac{3\sqrt{x^2 + y^2}}{\sqrt8\,\pi}\,dy\,dx$ (an integer).

### Method 1: Shortcut, the region is a sector of a circle
1. For $0 \le x \le 2$, $y$ runs from the line $y = x$ up to the circle $x^2 + y^2 = 8$; the two meet at $(2, 2)$. So the region is the sector of the disc of radius $\sqrt8$ between the angles $\frac\pi4$ and $\frac\pi2$.
2. In polar form $\sqrt{x^2 + y^2} = r$ and $dy\,dx = r\,dr\,d\theta$, so the integral is $\frac{3}{\sqrt8\,\pi}\int_{\pi/4}^{\pi/2}\int_0^{\sqrt8} r^2\,dr\,d\theta$.
3. $\int_0^{\sqrt8} r^2\,dr = \frac{8\sqrt8}{3}$ and the angle range is $\frac\pi4$.
4. Total: $\frac{3}{\sqrt8\,\pi}\cdot\frac\pi4\cdot\frac{8\sqrt8}{3} = 2$. **Answer 2.**

```figure The region of Q52: between the line y = x and the circle of radius √8, from x = 0 to x = 2. It is the eighth of the disc between the angles π/4 and π/2.
<svg viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quarter plane with the line y equals x and an arc of the circle of radius root 8; the region between them, from the y-axis to the line, is shaded">
<rect width="360" height="300" fill="#f7f8fe"/>
<line x1="40" y1="260" x2="330" y2="260" stroke="#1b2160" stroke-width="1.5"/>
<line x1="40" y1="260" x2="40" y2="20" stroke="#1b2160" stroke-width="1.5"/>
<path d="M40,260 L40,52.1 A207.9,207.9 0 0 1 187,113 Z" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="2"/>
<path d="M187,113 A207.9,207.9 0 0 1 247.9,260" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/>
<line x1="40" y1="260" x2="240" y2="60" stroke="#e8553a" stroke-width="1.5"/>
<text x="246" y="58" font-size="14" fill="#e8553a">y = x</text>
<text x="196" y="108" font-size="14" fill="#1b2160">(2, 2)</text>
<text x="200" y="200" font-size="14" fill="#64748b">r = √8</text>
<text x="80" y="160" font-size="14" fill="#2a3bd1">region</text>
<text x="337" y="264" font-size="14" fill="#1b2160">x</text>
<text x="30" y="16" font-size="14" fill="#1b2160">y</text>
<text x="18" y="56" font-size="13" fill="#1b2160">√8</text>
</svg>
```

### Check it by computer
```python
import numpy as np
from scipy import integrate
f = lambda y, x: 3*np.sqrt(x*x + y*y)/(np.sqrt(8)*np.pi)
print(integrate.dblquad(f, 0, 2, lambda x: x, lambda x: np.sqrt(8 - x*x))[0])
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Polar coordinates: integration](https://en.wikipedia.org/wiki/Polar_coordinate_system#Integral_calculus_(area))

## Q53 | num | Linear algebra · orthogonal matrices | 2 | m=2 part=C
For some $a \le 0$ and $b \in \mathbb{R}$, $A = \begin{pmatrix} 0 & a & b \\ -\frac1{\sqrt2} & \frac1{\sqrt6} & \frac1{\sqrt3} \\ \frac1{\sqrt2} & \frac1{\sqrt6} & \frac1{\sqrt3}\end{pmatrix}$ is orthogonal. Find $a\sqrt6 + 4b\sqrt3$.

### Method 1: Shortcut, the first row is a unit vector orthogonal to the other two
1. Row 1 $\cdot$ row 2 $= \frac{a}{\sqrt6} + \frac{b}{\sqrt3} = 0$, so $a = -\sqrt2\,b$ (row 3 gives the same equation).
2. Unit length: $a^2 + b^2 = 3b^2 = 1$, so $b = \pm\frac1{\sqrt3}$. The condition $a \le 0$ forces $b > 0$: $b = \frac1{\sqrt3}$, $a = -\frac{\sqrt2}{\sqrt3}$.
3. $a\sqrt6 = -2$ and $4b\sqrt3 = 4$, so the value is 2. **Answer 2.**
4. The sign condition is the trap: $b = -\frac1{\sqrt3}$ would give $-2$.

### Check it by computer
```python
import numpy as np
a, b = -np.sqrt(2/3), 1/np.sqrt(3)
A = np.array([[0, a, b], [-1/np.sqrt(2), 1/np.sqrt(6), 1/np.sqrt(3)], [1/np.sqrt(2), 1/np.sqrt(6), 1/np.sqrt(3)]])
print(np.allclose(A @ A.T, np.eye(3)), a*np.sqrt(6) + 4*b*np.sqrt(3))
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Orthogonal matrix](https://en.wikipedia.org/wiki/Orthogonal_matrix)

## Q54 | num | Probability · Bayes with a hidden factory | 0.42..0.44 | m=2 part=C note="The official key accepts 0.42 to 0.44."
Factories $F_1$ and $F_2$ make labelled cricket bats; a bat from $F_1$ is defective with probability 0.5, one from $F_2$ with probability 0.1 (independently from bat to bat). A factory is picked at random (each with probability $\frac12$) and two bats $B_1$, $B_2$ are bought from it. Given that $B_1$ is defective, find the probability that $B_2$ is defective too (2 decimal places).

### Method 1: Shortcut, ratio of "both" to "first"
1. $P(B_1 \text{ def}) = \frac12(0.5) + \frac12(0.1) = 0.3$.
2. $P(\text{both def}) = \frac12(0.5^2) + \frac12(0.1^2) = \frac12(0.26) = 0.13$.
3. $P(B_2 \text{ def} \mid B_1 \text{ def}) = \frac{0.13}{0.3} \approx 0.433 \approx 0.43$. **Answer 0.43.**

### Method 2: Update the factory first
1. Given $B_1$ is defective, $P(F_1) = \frac{0.25}{0.3} = \frac56$ and $P(F_2) = \frac16$.
2. Then $P(B_2 \text{ def}) = \frac56(0.5) + \frac16(0.1) = \frac{2.6}{6} \approx 0.433$.
3. The naive answer 0.3 ignores that a defective first bat makes the worse factory more likely.

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Bayes' theorem](https://en.wikipedia.org/wiki/Bayes%27_theorem)

## Q55 | num | Probability · a distribution fixed by symmetry conditions | 2 | m=2 part=C
$X$ takes values in $\{-5, -3, 0, 3, 5\}$ with $P(X = -3) = P(X = -5)$, $P(X = 3) = P(X = 5)$, and $P(X > 0) = P(X = 0) = P(X < 0)$. Find $12P(X = 3)$.

### Method 1: Shortcut, three equal thirds
1. The three events $X > 0$, $X = 0$, $X < 0$ cover everything and are equally likely: each has probability $\frac13$.
2. $P(X > 0) = P(X = 3) + P(X = 5) = 2P(X = 3) = \frac13$, so $P(X = 3) = \frac16$.
3. $12\cdot\frac16 = 2$. **Answer 2.**

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Probability mass function](https://en.wikipedia.org/wiki/Probability_mass_function)

## Q56 | num | Probability · expected gain | 1 | m=2 part=C
A coin shows heads with probability $\frac13$ and is tossed once. On heads Sunita receives $X$ rupees, $X \sim \text{Exp}(\frac19)$; on tails she loses $Y$ rupees, $Y \sim \text{Exp}(\frac13)$. Find her expected gain in rupees.

### Method 1: Shortcut, weight each mean by its chance
1. With the rate convention, $E X = 9$ and $E Y = 3$.
2. Expected gain $= \frac13\cdot 9 - \frac23\cdot 3 = 3 - 2 = 1$. **Answer 1.**
3. Reading $\text{Exp}(\frac19)$ as mean $\frac19$ (scale convention) gives a negative answer; the paper's notation page fixes the rate form.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Expected value](https://en.wikipedia.org/wiki/Expected_value)

## Q57 | num | Probability · uncorrelated but dependent | 0 | m=2 part=C
$\Theta \sim U(0, 2\pi)$, $X = \cos\Theta$, $Y = \sin\Theta$, and $\rho$ is the correlation of $X$ and $Y$. Find $100\rho$.

### Method 1: Shortcut, average over a full turn
1. $E X = E Y = 0$ over a full period.
2. $E(XY) = E(\sin\Theta\cos\Theta) = \frac12 E(\sin 2\Theta) = 0$.
3. So $\text{Cov}(X, Y) = 0$ and $\rho = 0$: $100\rho = 0$. **Answer 0.**
4. $X$ and $Y$ are far from independent ($X^2 + Y^2 = 1$), which shows that zero correlation does not mean independence.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Correlation does not imply independence](https://en.wikipedia.org/wiki/Correlation#Correlation_and_independence)

## Q58 | num | Estimation · MLE for a symmetric uniform | 10 | m=2 part=C
$X_1, \dots, X_{10}$ is a sample from $U(-\theta, \theta)$, $\theta > 0$. The observed maximum is $X_{(10)} = 8$ and the minimum $X_{(1)} = -10$. Find the maximum likelihood estimate of $\theta$.

### Method 1: Shortcut, the smallest $\theta$ that covers every point
1. $L(\theta) = (2\theta)^{-10}$ when every $|x_i| \le \theta$, and 0 otherwise. It decreases in $\theta$.
2. So the MLE is the smallest admissible $\theta$: $\max(|X_{(1)}|, |X_{(10)}|) = \max(10, 8) = 10$. **Answer 10.**
3. Using only the maximum, 8, leaves the point $-10$ outside $(-8, 8)$, where the likelihood is 0. Half the range, 9, is not the MLE either.

### Sources
- [Lesson: Estimation and maximum likelihood](/lessons/estimation-mle)
- [Continuous uniform distribution: estimation](https://en.wikipedia.org/wiki/Continuous_uniform_distribution#Estimation)

## Q59 | num | Interval estimation · t confidence interval | 4.70..4.80 | m=2 part=C note="The official key accepts 4.70 to 4.80."
Weights (kg) of six-month-old babies are $N(\mu, \sigma^2)$, both unknown. A sample of 9 gives $\bar X = 9$ and $S^2 = 9.5$, where $S^2 = \frac18\sum (X_i - \bar X)^2$. The 95% confidence interval for $\mu$ based on the $t$ distribution has the form $(\bar X - h(S), \bar X + h(S))$. Find its width (2 decimal places). Given: $t_{9, 0.025} = 2.262$, $t_{8, 0.025} = 2.306$, $t_{9, 0.05} = 1.833$, $t_{8, 0.05} = 1.86$.

### Method 1: Shortcut, width is twice the margin
1. The interval is $\bar X \pm t_{8, 0.025}\frac{S}{\sqrt9}$: 8 degrees of freedom and the two-sided point.
2. Width $= 2\cdot 2.306\cdot\frac{\sqrt{9.5}}{3} = 2\cdot 2.306\cdot 1.0274 \approx 4.74$. **Answer 4.74.**
3. Using $t_9$ (wrong degrees of freedom) gives 4.65; using the one-sided point $t_{8, 0.05}$ gives 3.82.

### Check it by computer
```python
import math
print(2*2.306*math.sqrt(9.5)/3, 2*2.262*math.sqrt(9.5)/3, 2*1.86*math.sqrt(9.5)/3)
```

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [Confidence interval for a normal mean](https://en.wikipedia.org/wiki/Confidence_interval#Example)

## Q60 | num | Testing of hypotheses · power of a Poisson test | 0.79..0.81 | m=2 part=C note="The official key accepts 0.79 to 0.81."
$X_1, X_2, X_3$ is a sample from Poisson($\lambda$). To test $H_0: \lambda = \frac18$ against $H_1: \lambda = 1$, a test rejects $H_0$ exactly when $X_1 + X_2 + X_3 > 1$. Find its power (2 decimal places).

### Method 1: Shortcut, the sum is Poisson(3) under $H_1$
1. Under $\lambda = 1$, $T = X_1 + X_2 + X_3 \sim \text{Poisson}(3)$.
2. Power $= P(T \ge 2) = 1 - e^{-3}(1 + 3) = 1 - 4e^{-3} \approx 1 - 0.1991 = 0.8009 \approx 0.80$. **Answer 0.80.**
3. The value $\lambda = \frac18$ under $H_0$ only gives the size ($1 - e^{-3/8}(1 + \frac38) \approx 0.055$); power is computed under $H_1$.

### Check it by computer
```python
from scipy.stats import poisson
print(poisson.sf(1, 3), poisson.sf(1, 3/8))
```

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [Poisson distribution: sums](https://en.wikipedia.org/wiki/Poisson_distribution#Sums_of_Poisson-distributed_random_variables)
