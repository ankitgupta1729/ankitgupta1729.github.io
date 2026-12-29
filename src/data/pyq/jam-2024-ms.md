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
