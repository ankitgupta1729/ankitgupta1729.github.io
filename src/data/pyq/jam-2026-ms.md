---
id: jam-2026-ms
exam: iit-jam
year: 2026
subject: Mathematical Statistics
title: IIT JAM 2026, Mathematical Statistics (MS)
paper: https://jam.iitkgp.ac.in/docs/2026_MS_QP_AK.pdf
source: official
status: verified
key: Every answer was checked against the master answer key printed with the official JAM 2026 MS paper (organised by IIT Bombay); the key carries no marks-to-all decisions, and all 60 answers agree with our own working.
marking: 60 questions, 100 marks, 3 hours. Section A has 30 single-answer MCQs (Q1 to Q10 carry 1 mark, minus 1/3 for a wrong answer; Q11 to Q30 carry 2 marks, minus 2/3). Section B has 10 multiple-select questions (Q31 to Q40, 2 marks, all correct options needed, no negative or partial marks). Section C has 20 numerical answers (Q41 to Q50 carry 1 mark, Q51 to Q60 carry 2 marks, no negative marks).
notes: Questions are restated in our own words with the exact data; open the official paper for the exact wording and figures. The paper's notation: X_(r) is the r-th order statistic, Φ is the N(0,1) distribution function, Exp(θ) has mean θ, χ²_{n,α} is the upper α point of χ²_n.
---

## Q1 | mcq | Real analysis · radius of convergence | b | m=1 neg=0.33 part=A
Let $R$ be the radius of convergence of $\displaystyle\sum_{n=1}^{\infty}\left(\frac{2\cdot4\cdot6\cdots 2n}{2\cdot5\cdot8\cdots(3n-1)}\right)^{2}x^n$. Which statement is true?
- $9R = 4$
- $4R = 9$
- $R = 1$
- $2R = 1$

### Method 1: Shortcut, ratio of consecutive coefficients
1. Call the coefficient $a_n$. Going from $n$ to $n+1$ adds the factor $2n+2$ on top and $3n+2$ below, inside the square.
2. So $\dfrac{a_{n+1}}{a_n} = \left(\dfrac{2n+2}{3n+2}\right)^2 \to \left(\dfrac23\right)^2 = \dfrac49$.
3. $R = \lim \dfrac{a_n}{a_{n+1}} = \dfrac94$, that is $4R = 9$. **Answer (b).**
4. (a) inverts the limit; (c) and (d) ignore the factor $\frac23$ that each new term brings.

### Check it by computer
```python
from fractions import Fraction
a = Fraction(1)
for n in range(1, 400):
    a_next = a * Fraction(2*n + 2, 3*n + 2)**2
    if n == 399: print(float(a / a_next))  # close to 2.25
    a = a_next
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Radius of convergence](https://en.wikipedia.org/wiki/Radius_of_convergence)

## Q2 | mcq | Calculus · critical points and inflection | a | m=1 neg=0.33 part=A
$g:\mathbb{R}\to\mathbb{R}$ is $g(x) = \displaystyle\int_0^{x^3}(t^2 - 9t + 8)\,dt$. Which statement is NOT true?
- $g$ has a local minimum at $x = 1$
- $g$ has a point of inflection at $x = 0$
- $x = 0, 1, 2$ are critical points of $g$
- $g''(x) = 0$ has at least two distinct solutions

### Method 1: Shortcut, differentiate with the chain rule and read signs
1. $g'(x) = 3x^2\,(x^6 - 9x^3 + 8) = 3x^2(x^3 - 1)(x^3 - 8)$, so the critical points are $0, 1, 2$: (c) is true.
2. Near $x = 1$: for $x$ a little below 1 both brackets are negative, so $g' > 0$; just above 1 only $x^3 - 8$ is negative, so $g' < 0$. That is a local maximum, not a minimum. So (a) is the false statement. **Answer (a).**
3. Near 0, $g'(x) \approx 24x^2 \ge 0$ and $g''(x) \approx 48x$ changes sign, so 0 is an inflection point: (b) is true.
4. $g'$ vanishes at 0, 1 and 2, so by Rolle $g''$ has a zero in $(0,1)$ and another in $(1,2)$: (d) is true.

### Check it by computer
```python
import sympy as sp
x, t = sp.symbols('x t')
g = sp.integrate(t**2 - 9*t + 8, (t, 0, x**3))
g1, g2 = sp.diff(g, x), sp.diff(g, x, 2)
print(sp.factor(g1), g2.subs(x, 1))  # g''(1) < 0: maximum at 1
print([r for r in sp.Poly(g2, x).nroots() if abs(sp.im(r)) < 1e-12])
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Fundamental theorem of calculus](https://en.wikipedia.org/wiki/Fundamental_theorem_of_calculus)

## Q3 | mcq | Linear algebra · definite matrices | d | m=1 neg=0.33 part=A
$A$ is a real symmetric $2\times 2$ matrix with trace 6 and determinant 5. Which statement is true?
- $A - I_2$ is positive definite
- $A - 3I_2$ is negative definite
- $A^2 + A - 3I_2$ is positive definite
- $A^2 - 6A$ is negative definite

### Method 1: Shortcut, work with the eigenvalues
1. The eigenvalues solve $\lambda^2 - 6\lambda + 5 = 0$, so they are 1 and 5. A polynomial $p(A)$ has eigenvalues $p(1)$ and $p(5)$.
2. (a): $0$ and $4$, only semidefinite. (b): $-2$ and $2$, indefinite. (c): $-1$ and $27$, indefinite.
3. (d): $1 - 6 = -5$ and $25 - 30 = -5$, both negative, so negative definite. **Answer (d).**
4. In fact $A^2 - 6A = -5I_2$ by the Cayley–Hamilton theorem.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Definite matrix](https://en.wikipedia.org/wiki/Definite_matrix)

## Q4 | mcq | Probability · transformations | c | m=1 neg=0.33 part=A
$X$ is a positive continuous random variable and $Y = X^4$. The Jacobian of the inverse transformation is
- $\frac34\,y^{-3/4}$
- $y^{3/4}$
- $\frac14\,y^{-3/4}$
- $y^{1/4}$

### Method 1: Shortcut, invert and differentiate
1. Since $X > 0$, the inverse is $x = y^{1/4}$.
2. $\dfrac{dx}{dy} = \dfrac14\,y^{1/4 - 1} = \dfrac14\,y^{-3/4}$. **Answer (c).**
3. (b) and (d) are not derivatives of $y^{1/4}$; (a) has the wrong constant.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Probability density function: change of variables](https://en.wikipedia.org/wiki/Probability_density_function#Function_of_random_variables_and_change_of_variables_in_the_probability_density_function)

## Q5 | mcq | Probability · Bayes' theorem | a | m=1 neg=0.33 part=A
A shop sells brands A, B and C of tea, each as regular or premium. 40%, 35% and 25% of customers buy A, B and C. Of the A buyers 30% take premium, of the B buyers 40%, of the C buyers 60%. A random customer bought premium. The probability that it was brand B is
- $\frac{14}{41}$
- $\frac{13}{31}$
- $\frac{15}{51}$
- $\frac{16}{61}$

### Method 1: Shortcut, Bayes in one line
1. $P(\text{premium}) = 0.4(0.3) + 0.35(0.4) + 0.25(0.6) = 0.12 + 0.14 + 0.15 = 0.41$.
2. $P(B \mid \text{premium}) = \dfrac{0.14}{0.41} = \dfrac{14}{41}$. **Answer (a).**
3. The other options are look-alikes; only (a) has the total 0.41 below.

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Bayes' theorem](https://en.wikipedia.org/wiki/Bayes%27_theorem)

## Q6 | mcq | Probability · covariance | a | m=1 neg=0.33 part=A
$\mathrm{Var}(X) = \mathrm{Var}(Y) = 1$ and $\mathrm{Cov}(X, Y) = -0.5$. For which $b$ are $U = bX + Y$ and $V = X + bY$ uncorrelated?
- $2 - \sqrt3$
- $\sqrt3 - 2$
- $\sqrt3$
- $2$

### Method 1: Shortcut, expand the covariance
1. $\mathrm{Cov}(U, V) = b\,\mathrm{Var}X + b^2\,\mathrm{Cov}(X,Y) + \mathrm{Cov}(X,Y) + b\,\mathrm{Var}Y = 2b - 0.5b^2 - 0.5$.
2. Setting it to 0: $b^2 - 4b + 1 = 0$, so $b = 2 \pm \sqrt3$.
3. Only $2 - \sqrt3$ is offered. **Answer (a).**
4. $\sqrt3 - 2$ is the negative of a root; $\sqrt3$ and $2$ give $2\sqrt3 - 2 \ne 0$ and $1.5$.

### Check it by computer
```python
import math
cov = lambda b: 2*b - 0.5*b*b - 0.5
print([round(cov(b), 6) for b in (2 - math.sqrt(3), math.sqrt(3) - 2, math.sqrt(3), 2)])
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Covariance: properties](https://en.wikipedia.org/wiki/Covariance#Properties)

## Q7 | mcq | Estimation · sufficiency and completeness | b | m=1 neg=0.33 part=A
$X_1, \dots, X_n$ ($n \ge 2$) is a random sample from $N(0, \sigma^2)$ with $\sigma > 0$ unknown. Which statement is true?
- $\sum X_i$ is sufficient for $\sigma^2$
- $\sum X_i^2$ is sufficient for $\sigma^2$
- $\sum X_i$ is a complete statistic
- $\frac1n\sum X_i^2$ is a biased estimator of $\sigma^2$

### Method 1: Shortcut, factorise the likelihood
1. The joint density is $(2\pi\sigma^2)^{-n/2}\exp\!\left(-\frac{1}{2\sigma^2}\sum x_i^2\right)$: it depends on the data only through $\sum x_i^2$. So $\sum X_i^2$ is sufficient. **Answer (b).**
2. (a) fails: $\sum X_i$ does not carry $\sum X_i^2$.
3. (c) fails: $E(\sum X_i) = 0$ for every $\sigma$, yet $\sum X_i$ is not 0, so $\sum X_i$ is not complete.
4. (d) fails: $E(X_i^2) = \sigma^2$, so $\frac1n\sum X_i^2$ is unbiased.

### Sources
- [Lesson: Estimation and MLE](/lessons/estimation-mle)
- [Sufficient statistic: Fisher–Neyman factorisation](https://en.wikipedia.org/wiki/Sufficient_statistic)

## Q8 | mcq | Testing of hypotheses · power function | c | m=1 neg=0.33 part=A
$X_1, \dots, X_n$ ($n \ge 2$) is a sample from $N(\mu, 1)$. We test $H_0: \mu = 5$ against $H_1: \mu \ne 5$ with the likelihood ratio test at level 0.05. Its power function is
- has a local maximum at $\mu = 5$
- decreasing on $(5, \infty)$
- decreasing on $(-\infty, 5)$
- increasing on $(0, 5)$

### Method 1: Shortcut, the LRT is the two-sided z-test
1. The LRT rejects when $\sqrt n\,|\bar X - 5| > 1.96$. With $\delta = \sqrt n(\mu - 5)$, the power is $\beta(\mu) = \Phi(-1.96 - \delta) + 1 - \Phi(1.96 - \delta)$.
2. $\beta$ depends on $|\delta|$ only and grows as $|\delta|$ grows. Its minimum, 0.05, is at $\mu = 5$.
3. So $\beta$ falls on $(-\infty, 5)$ and rises on $(5, \infty)$. **Answer (c).**
4. (a) has the extremum backwards; (b) and (d) have the monotonicity backwards.

### Check it by computer
```python
from scipy.stats import norm
n = 4
beta = lambda mu: norm.cdf(-1.96 - n**0.5*(mu - 5)) + norm.sf(1.96 - n**0.5*(mu - 5))
print([round(beta(m), 4) for m in (3, 4, 4.5, 5, 5.5, 6, 7)])
```

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [Likelihood-ratio test](https://en.wikipedia.org/wiki/Likelihood-ratio_test)

## Q9 | mcq | Probability · Markov chains | b | m=1 neg=0.33 part=A
A two-state Markov chain on $\{1, 2\}$ has (from its diagram) $p_{11} = 0.25$, $p_{12} = 0.75$, $p_{21} = 0.5$, $p_{22} = 0.5$. Its stationary distribution $(\pi_1, \pi_2)$ is
- $\left(\frac12, \frac12\right)$
- $\left(\frac25, \frac35\right)$
- $\left(\frac14, \frac34\right)$
- $\left(\frac13, \frac23\right)$

### Method 1: Shortcut, balance the flow between the states
1. In the long run the flow from 1 to 2 equals the flow from 2 to 1: $0.75\,\pi_1 = 0.5\,\pi_2$, so $\pi_1 : \pi_2 = 2 : 3$.
2. With $\pi_1 + \pi_2 = 1$: $(\pi_1, \pi_2) = \left(\frac25, \frac35\right)$. **Answer (b).**
3. Check: $\frac25(0.25) + \frac35(0.5) = 0.1 + 0.3 = 0.4 = \pi_1$. The other options fail this check.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Markov chain: stationary distribution](https://en.wikipedia.org/wiki/Markov_chain#Stationary_distribution_relation_to_eigenvectors_and_simplices)

## Q10 | mcq | Sampling distributions · Student's t | c | m=1 neg=0.33 part=A
$X_1, \dots, X_9, Y$ are i.i.d. $N(\mu, \sigma^2)$. $\bar X = \frac19\sum_{i=1}^9 X_i$ and $S^2 = \frac18\sum_{i=1}^9 (X_i - \bar X)^2$. The distribution of $\dfrac{3}{\sqrt{10}}\left(\dfrac{\bar X - Y}{S}\right)$ is
- $\chi^2_8$
- $\chi^2_9$
- $t_8$
- $t_9$

### Method 1: Shortcut, a standard normal over an independent root chi-square
1. $\bar X - Y \sim N\!\left(0, \sigma^2\left(\frac19 + 1\right)\right) = N\!\left(0, \frac{10}{9}\sigma^2\right)$, so $Z = \dfrac{3(\bar X - Y)}{\sqrt{10}\,\sigma} \sim N(0, 1)$.
2. $8S^2/\sigma^2 \sim \chi^2_8$, independent of $\bar X$ and of $Y$.
3. The statistic is $Z \big/ \sqrt{\chi^2_8/8}$, which is $t_8$. **Answer (c).**
4. It can be negative, so it is not chi-square; the degrees of freedom are those of $S^2$, which is 8, not 9.

### Sources
- [Lesson: Central limit theorem and sampling distributions](/lessons/central-limit-theorem)
- [Student's t-distribution](https://en.wikipedia.org/wiki/Student%27s_t-distribution)

## Q11 | mcq | Real analysis · limsup and liminf | b | m=2 neg=0.67 part=A
$f:\mathbb{N}\to\{1, 2, \dots, 100\}$ is onto. P: if $g(n) = \sup\{f(2n), f(2n+2), f(2n+4), \dots\}$, then $\lim g(n) = \limsup f(n)$. Q: if $h(n) = \inf\{f(n), f(n+1), \dots\}$, then $\lim h(4n+1) = \liminf f(n)$. Then
- P is correct and Q is NOT correct
- P is NOT correct and Q is correct
- Both P and Q are correct
- Neither P nor Q is correct

### Method 1: Shortcut, P only sees even terms; Q uses a subsequence of a convergent sequence
1. $g(n)$ is the tail supremum of the even-indexed terms, so $\lim g(n)$ is the limsup of $f(2), f(4), \dots$ only. Take $f(n) = n$ for $n \le 100$, then $f = 100$ at odd $n$ and $f = 1$ at even $n$: $\lim g = 1$ but $\limsup f = 100$. P is false.
2. $h(n)$ is non-decreasing and bounded, and $\lim h(n) = \liminf f(n)$ by definition. Every subsequence, such as $h(4n+1)$, has the same limit. Q is true. **Answer (b).**

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Limit inferior and limit superior](https://en.wikipedia.org/wiki/Limit_inferior_and_limit_superior)

## Q12 | mcq | Real analysis · differentiability and extrema | b | m=2 neg=0.67 part=A
$g, h:\mathbb{R}\to\mathbb{R}$ are bounded. $f(x) = x\,g(x) + x^2 h(x)$ for $x > 0$ and $f(x) = cx + dx^2$ for $x \le 0$, with constants $c, d$. P: if $c = g(0) = h(0)$, then $f$ is differentiable at 0. Q: if $f, g, h$ are thrice differentiable with $g(0) = 0$ and $g'(0) + h(0) > 0$, then $f$ has a local minimum at 0. Then
- P is correct and Q is NOT correct
- P is NOT correct and Q is correct
- Both P and Q are correct
- Neither P nor Q is correct

### Method 1: Shortcut, P needs continuity of $g$, which nobody promised
1. For $x > 0$, $\dfrac{f(x) - f(0)}{x} = g(x) + x\,h(x)$. As $x \to 0^+$ the second term dies ($h$ is bounded), so the right derivative exists only if $\lim_{x\to0^+} g(x)$ exists.
2. Counterexample to P: $g(0) = h(0) = c = 0$, $g(x) = \sin(1/x)$ for $x \ne 0$, $h \equiv 0$. Then the right-hand quotient oscillates. P is false.
3. For Q: differentiability at 0 forces $c = g(0) = 0$, so $f(x) = dx^2$ on the left. Matching second derivatives at 0 gives $2d = 2(g'(0) + h(0))$, so $d > 0$.
4. On the right, $f(x) = x(g'(0)x + o(x)) + x^2 h(x) = x^2\,(g'(0) + h(0)) + o(x^2) > 0$ for small $x$. On the left $f(x) = dx^2 > 0$. So $f(0) = 0$ is a local minimum. Q is true. **Answer (b).**

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Taylor's theorem](https://en.wikipedia.org/wiki/Taylor%27s_theorem)

## Q13 | mcq | Multivariable calculus · critical points | c | m=2 neg=0.67 part=A
$f(x, y) = xy(5x + 3y - 6)$ on $\mathbb{R}^2$. Which statement is NOT true?
- $f$ has exactly 4 critical points
- $f$ has more than one saddle point
- $f$ has two local minima
- $f$ has a critical point $(a, b)$ with $a + b = \frac{16}{15}$

### Method 1: Shortcut, the zero set is three lines forming a triangle
1. $f = 0$ on $x = 0$, $y = 0$ and $5x + 3y = 6$. These meet at $(0,0)$, $(\frac65, 0)$, $(0, 2)$; where two zero lines cross, $f$ changes sign in a checkerboard, so each is a saddle.
2. Inside the triangle $f < 0$ and $f = 0$ on its edges, so there is exactly one more critical point, a local minimum. Solving $f_x = y(10x + 3y - 6) = 0$, $f_y = x(5x + 6y - 6) = 0$ with $x, y \ne 0$ gives $(\frac25, \frac23)$, and $\frac25 + \frac23 = \frac{16}{15}$.
3. So there are 4 critical points, 3 saddles and only one local minimum. (c) is the false statement. **Answer (c).**

### Method 2: Second-derivative test
1. $f_{xx} = 10y$, $f_{yy} = 6x$, $f_{xy} = 10x + 6y - 6$.
2. At $(\frac25, \frac23)$: $f_{xx} = \frac{20}{3}$, $f_{yy} = \frac{12}{5}$, $f_{xy} = 2$, so $D = 16 - 4 = 12 > 0$ with $f_{xx} > 0$: minimum.
3. At the three axis points $f_{xx}f_{yy} = 0$ and $f_{xy} \ne 0$, so $D < 0$: saddles.

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols('x y', real=True)
f = x*y*(5*x + 3*y - 6)
H = sp.hessian(f, (x, y))
for p in sp.solve([sp.diff(f, x), sp.diff(f, y)], [x, y], dict=True):
    print(p, H.subs(p).det(), H.subs(p)[0, 0])
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Second partial derivative test](https://en.wikipedia.org/wiki/Second_partial_derivative_test)

## Q14 | mcq | Multivariable calculus · continuity and partial derivatives | a | m=2 neg=0.67 part=A
$f, g:\mathbb{R}\setminus\{0\}\to\mathbb{R}$ are bounded and differentiable. $F(x, y) = x f(y) + y^2 g(x)$ when $xy \ne 0$, and $F = 0$ when $xy = 0$. P: $F$ is continuous at $(0, 0)$. Q: both partial derivatives of $F$ exist at $(1, 0)$. Then
- P is correct and Q is NOT correct
- P is NOT correct and Q is correct
- Both P and Q are correct
- Neither P nor Q is correct

### Method 1: Shortcut, bound for P, a counterexample for Q
1. With $|f|, |g| \le M$: $|F(x, y)| \le M|x| + M y^2 \to 0$. P is true.
2. At $(1, 0)$: $F(x, 0) = 0$, so $F_x(1, 0) = 0$ exists. But $\dfrac{F(1, k) - F(1, 0)}{k} = \dfrac{f(k)}{k} + k\,g(1)$.
3. Take $f \equiv 1$: the quotient behaves like $1/k$ and blows up. So $F_y(1, 0)$ need not exist; Q is not correct. **Answer (a).**

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Partial derivative](https://en.wikipedia.org/wiki/Partial_derivative)

## Q15 | mcq | Calculus · volume of revolution | a | m=2 neg=0.67 part=A
The bounded region between $y = x^2 + 2$ and $y = 4x - 1$ is revolved about the $x$-axis. The volume is
- $\frac{88}{5}\pi$
- $\frac{84}{5}\pi$
- $\frac{82}{5}\pi$
- $\frac{92}{5}\pi$

### Method 1: Shortcut, washers between the meeting points
1. $x^2 + 2 = 4x - 1$ gives $x = 1, 3$. On $(1, 3)$ the line is above the parabola, and both are positive.
2. $V = \pi\displaystyle\int_1^3 \left[(4x - 1)^2 - (x^2 + 2)^2\right]dx$.
3. $\int_1^3 (4x-1)^2 dx = \frac{(11^3 - 3^3)}{12} = \frac{326}{3}$ and $\int_1^3 (x^2+2)^2 dx = \frac{242}{5} + \frac{104}{3} + 8 = \frac{1366}{15}$.
4. $V = \pi\left(\frac{1630}{15} - \frac{1366}{15}\right) = \frac{264}{15}\pi = \frac{88}{5}\pi$. **Answer (a).**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
print(sp.pi*sp.integrate((4*x - 1)**2 - (x**2 + 2)**2, (x, 1, 3)))  # 88*pi/5
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Solid of revolution: disc method](https://en.wikipedia.org/wiki/Disc_integration)

## Q16 | mcq | Linear algebra · skew-symmetric matrices | c | m=2 neg=0.67 part=A
$A$ is a real $n\times n$ matrix. P: if $A$ is skew-symmetric, then $X^TAX = 0$ for every real $n\times1$ vector $X$. Q: if $A$ is skew-symmetric and orthogonal, then $n$ is even. Then
- P is correct and Q is NOT correct
- P is NOT correct and Q is correct
- Both P and Q are correct
- Neither P nor Q is correct

### Method 1: Shortcut, transpose a number; take determinants
1. $X^TAX$ is a $1\times1$ number, so it equals its transpose $X^TA^TX = -X^TAX$. Hence it is 0. P is true.
2. $\det A = \det A^T = \det(-A) = (-1)^n\det A$. For odd $n$ this forces $\det A = 0$.
3. An orthogonal matrix has $\det A = \pm1 \ne 0$, so $n$ must be even. Q is true. **Answer (c).**
4. Example for $n = 2$: $\begin{pmatrix}0 & 1\\ -1 & 0\end{pmatrix}$ is both.

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Skew-symmetric matrix](https://en.wikipedia.org/wiki/Skew-symmetric_matrix)

## Q17 | mcq | Descriptive statistics · coefficient of variation | b | m=2 neg=0.67 part=A
Battery lifetimes (months): brand A: 27, 28, 30, 32, 33; brand B: 17, 19, 20, 21, 23. With $CV$ the sample coefficient of variation and $s$ the sample standard deviation, which is true?
- $CV_A < CV_B$ and $s_A < s_B$
- $CV_A < CV_B$ and $s_A > s_B$
- $CV_A > CV_B$ and $s_A < s_B$
- $CV_A > CV_B$ and $s_A > s_B$

### Method 1: Shortcut, compare squared deviations, then divide by the means
1. Means: $\bar a = 30$, $\bar b = 20$.
2. Squared deviations: A: $9 + 4 + 0 + 4 + 9 = 26$; B: $9 + 1 + 0 + 1 + 9 = 20$. So $s_A > s_B$ whatever divisor ($n$ or $n-1$) is used.
3. $CV_A = s_A/30$ and $CV_B = s_B/20$. With divisor 4: $s_A = 2.55$, $s_B = 2.24$, so $CV_A = 0.085 < CV_B = 0.112$. **Answer (b).**
4. Brand A spreads more in months but less relative to its larger mean.

### Check it by computer
```python
import statistics as st
A, B = [27, 28, 30, 32, 33], [17, 19, 20, 21, 23]
for d in (A, B): print(round(st.stdev(d), 4), round(st.stdev(d)/st.mean(d), 4))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Coefficient of variation](https://en.wikipedia.org/wiki/Coefficient_of_variation)

## Q18 | mcq | Probability · counting orthogonal matrices | a | m=2 neg=0.67 part=A
$A = (X_{ij})$ is $3\times3$ with i.i.d. entries taking $-1, 0, 1$ with probability $\frac13$ each. The probability that $A$ is orthogonal is
- $\frac{2^4}{3^8}$
- $\frac{1}{3^5}$
- $\frac{2^5}{3^9}$
- $\frac{2^3}{3^7}$

### Method 1: Shortcut, orthogonal with entries in $\{-1, 0, 1\}$ means a signed permutation
1. Each row must have length 1, so it has exactly one entry $\pm1$ and the rest 0. Different rows must be orthogonal, so the non-zero entries sit in different columns.
2. Count: $3! = 6$ ways to place them, $2^3 = 8$ sign choices, so 48 matrices.
3. All $3^9$ matrices are equally likely: $P = \dfrac{48}{3^9} = \dfrac{16 \cdot 3}{3^9} = \dfrac{2^4}{3^8}$. **Answer (a).**

### Check it by computer
```python
import itertools, numpy as np
cnt = sum(1 for e in itertools.product((-1, 0, 1), repeat=9)
          if np.array_equal(np.array(e).reshape(3, 3) @ np.array(e).reshape(3, 3).T, np.eye(3)))
print(cnt, cnt/3**9, 2**4/3**8)
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Generalised permutation matrix](https://en.wikipedia.org/wiki/Generalized_permutation_matrix)

## Q19 | mcq | Probability · total probability and independence | c | m=2 neg=0.67 part=A
$A, B, C$ are events with $P(C)P(C^c) > 0$. S1: $P(A|C) > P(B|C)$ and $P(A|C^c) > P(B|C^c)$ together imply $P(A) > P(B)$. S2: $P(A|C) = P(A|C^c)$ implies $A$ and $C$ are independent. Then
- S1 is correct and S2 is NOT correct
- S1 is NOT correct and S2 is correct
- Both S1 and S2 are correct
- Neither S1 nor S2 is correct

### Method 1: Shortcut, both are the law of total probability
1. $P(A) = P(A|C)P(C) + P(A|C^c)P(C^c)$, and the same for $B$ with the same weights. Each term for $A$ beats the one for $B$, so $P(A) > P(B)$. S1 is true.
2. If $P(A|C) = P(A|C^c) = p$, then $P(A) = p\,P(C) + p\,P(C^c) = p = P(A|C)$, so $P(A \cap C) = P(A)P(C)$. S2 is true. **Answer (c).**
3. Simpson's paradox does not bite here because both comparisons use the same split $C, C^c$ with the same weights.

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Law of total probability](https://en.wikipedia.org/wiki/Law_of_total_probability)

## Q20 | mcq | Probability · moment generating functions | d | m=2 neg=0.67 part=A
$X$ has MGF $M_X(t) = e^{2(e^t - 1)}$, $t \in \mathbb{R}$. Then $\mathrm{Var}(2X + 3)$ is
- 16
- 4
- 6
- 8

### Method 1: Shortcut, recognise Poisson(2)
1. $e^{\lambda(e^t - 1)}$ is the MGF of a Poisson($\lambda$) variable, so $X \sim$ Poisson(2) and $\mathrm{Var}(X) = 2$.
2. $\mathrm{Var}(2X + 3) = 4\,\mathrm{Var}(X) = 8$. **Answer (d).**
3. 16 squares the variance by mistake; 4 forgets the factor 4; 6 adds the 3 wrongly.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Poisson distribution](https://en.wikipedia.org/wiki/Poisson_distribution)

## Q21 | mcq | Probability · expectation from a CDF | a | m=2 neg=0.67 part=A
$X$ has CDF $F(x) = 0$ for $x \le 0$ and $F(x) = 1 - e^{-x^2/2}$ for $x > 0$. Then $E(X)$ is
- $\sqrt{\pi/2}$
- $\sqrt{2\pi}$
- $\sqrt{2/\pi}$
- $1$

### Method 1: Shortcut, integrate the tail
1. For a non-negative variable, $E(X) = \displaystyle\int_0^\infty P(X > x)\,dx = \int_0^\infty e^{-x^2/2}\,dx$.
2. That is half of the Gaussian integral $\sqrt{2\pi}$, so $E(X) = \frac{\sqrt{2\pi}}{2} = \sqrt{\pi/2} \approx 1.2533$. **Answer (a).**
3. (b) forgets the half; (c) is the mean of $|Z|$ for a standard normal $Z$, a different variable.

### Method 2: Recognise the Rayleigh law
1. $F$ is the Rayleigh CDF with scale 1, whose mean is $\sqrt{\pi/2}$.

### Check it by computer
```python
from scipy.integrate import quad
import math
print(quad(lambda x: x*x*math.exp(-x*x/2), 0, math.inf)[0], math.sqrt(math.pi/2))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Rayleigh distribution](https://en.wikipedia.org/wiki/Rayleigh_distribution)

## Q22 | mcq | Probability · joint densities | a | m=2 neg=0.67 part=A
$X$ and $Y$ are failure times of components A and B with joint density $f(x, y) = \frac{1}{10}e^{-\frac12(y + 3 - x)}$ for $5 < x < 10$, $y > x - 3$, and 0 otherwise. The probability that B fails before A is
- $\dfrac{e\sqrt e - 1}{e\sqrt e}$
- $\dfrac{e\sqrt e}{e\sqrt e + 1}$
- $\dfrac{e\sqrt e - 1}{e\sqrt e + 1}$
- $\dfrac{1}{e\sqrt e}$

### Method 1: Shortcut, shift to an exponential
1. Write $f = \frac15 \cdot \frac12 e^{-\frac12 w}$ with $w = y - (x - 3) > 0$. So $X \sim U(5, 10)$ and, independently, $W = Y - X + 3$ is exponential with mean 2.
2. B fails first when $Y < X$, that is $W < 3$.
3. $P(W < 3) = 1 - e^{-3/2} = \dfrac{e\sqrt e - 1}{e\sqrt e} \approx 0.777$. **Answer (a).**
4. (d) is $P(W > 3)$, the probability that A fails first.

### Check it by computer
```python
from scipy.integrate import dblquad
import math
p = dblquad(lambda y, x: 0.1*math.exp(-0.5*(y + 3 - x)), 5, 10, lambda x: x - 3, lambda x: x)[0]
print(p, 1 - math.exp(-1.5))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Exponential distribution](https://en.wikipedia.org/wiki/Exponential_distribution)

## Q23 | mcq | Probability · modes of convergence | b | m=2 neg=0.67 part=A
$X_1, X_2, \dots$ are independent with $P(X_n = n) = \frac1{n^2}$ and $P(X_n = 0) = 1 - \frac1{n^2}$. P: $X_n \to 0$ in mean square. Q: $X_n \to 0$ in probability. Then
- P is correct and Q is NOT correct
- P is NOT correct and Q is correct
- Both P and Q are correct
- Neither P nor Q is correct

### Method 1: Shortcut, compute $E(X_n^2)$ and $P(X_n \ne 0)$
1. $E(X_n^2) = n^2 \cdot \frac{1}{n^2} = 1$ for every $n$, which does not tend to 0. P is false.
2. For any $\epsilon > 0$, $P(|X_n| > \epsilon) \le P(X_n \ne 0) = \frac1{n^2} \to 0$. Q is true. **Answer (b).**
3. The rare value $n$ is too large to vanish in the mean square, though it becomes rare.

### Sources
- [Lesson: Central limit theorem](/lessons/central-limit-theorem)
- [Convergence of random variables](https://en.wikipedia.org/wiki/Convergence_of_random_variables)

## Q24 | mcq | Estimation · maximum likelihood | c | m=2 neg=0.67 part=A
A random sample $X_1, \dots, X_n$ comes from the density $f(x) = \dfrac{1}{2\beta^3}e^{3x - e^x/\beta}$, $x \in \mathbb{R}$, with $\beta > 0$ unknown. A maximum likelihood estimator of $\beta$ is
- $\frac3n\sum e^{X_i}$
- $\frac1n\sum X_i$
- $\frac1{3n}\sum e^{X_i}$
- $\frac1n\sum X_i^3$

### Method 1: Shortcut, differentiate the log-likelihood
1. $\ell(\beta) = -3n\ln\beta - \frac1\beta\sum e^{x_i} + \text{(terms without } \beta)$.
2. $\ell'(\beta) = -\frac{3n}{\beta} + \frac{1}{\beta^2}\sum e^{x_i} = 0$ gives $\hat\beta = \frac{1}{3n}\sum e^{X_i}$. **Answer (c).**
3. $\ell'$ is positive below $\hat\beta$ and negative above it, so this is the maximum.
4. (a) has the 3 on the wrong side; (b) and (d) use the wrong statistic: the data enter only through $\sum e^{x_i}$.

### Method 2: Transform to a gamma sample
1. With $Y = e^X$, the density of $Y$ is $\frac{1}{2\beta^3}y^2 e^{-y/\beta}$ on $y > 0$, a Gamma(3, $\beta$) law with mean $3\beta$.
2. The MLE of the scale is $\bar Y/3$, the same answer.

### Sources
- [Lesson: Estimation and MLE](/lessons/estimation-mle)
- [Maximum likelihood estimation](https://en.wikipedia.org/wiki/Maximum_likelihood_estimation)

## Q25 | mcq | Estimation · invariance of the MLE | d | m=2 neg=0.67 part=A
$X_1, \dots, X_{10}$ is a sample from $Exp(\beta)$ (mean $\beta$) and $T = \frac1{10}\sum X_i$. P: $(\ln 2)T$ is an MLE of the median of $X_{(1)}$. Q: $e^{-2/T}$ is an MLE of $P(X_1 < 2)$. Then
- P is correct and Q is NOT correct
- P is NOT correct and Q is correct
- Both P and Q are correct
- Neither P nor Q is correct

### Method 1: Shortcut, write each target as a function of $\beta$, then plug in $\hat\beta = T$
1. The MLE of $\beta$ is $T$, and by invariance the MLE of $g(\beta)$ is $g(T)$.
2. $X_{(1)}$ is the minimum of 10 exponentials, so it is exponential with mean $\beta/10$ and median $\frac{\beta\ln2}{10}$. Its MLE is $\frac{T\ln2}{10}$, not $T\ln 2$. P is false.
3. $P(X_1 < 2) = 1 - e^{-2/\beta}$, with MLE $1 - e^{-2/T}$. The statement gives $e^{-2/T}$, which estimates $P(X_1 > 2)$. Q is false. **Answer (d).**

### Sources
- [Lesson: Estimation and MLE](/lessons/estimation-mle)
- [Maximum likelihood: functional invariance](https://en.wikipedia.org/wiki/Maximum_likelihood_estimation#Functional_invariance)

## Q26 | mcq | Testing of hypotheses · errors and power | a | m=2 neg=0.67 part=A
$X_1, \dots, X_4$ is a sample from $\chi^2_m$, $m \in \mathbb{N}$. To test $H_0: m = 1$ against $H_1: m = 2$ the critical region $\sum X_i > 6$ is used. $\alpha$ and $\beta$ are the type I and type II error probabilities. Given $\chi^2_{1,0.0143} = \chi^2_{2,0.0498} = \chi^2_{4,0.1991} = \chi^2_{8,0.6472} = 6$, which is true?
- $0.20 < \frac34\alpha + \frac14\beta < 0.25$
- $\alpha > 0.20$
- $\beta < 0.30$
- the power lies in $(0, \frac12)$

### Method 1: Shortcut, sums of chi-squares add their degrees of freedom
1. Under $H_0$, $\sum X_i \sim \chi^2_4$, so $\alpha = P(\chi^2_4 > 6) = 0.1991$.
2. Under $H_1$, $\sum X_i \sim \chi^2_8$, so the power is $P(\chi^2_8 > 6) = 0.6472$ and $\beta = 0.3528$.
3. $\frac34(0.1991) + \frac14(0.3528) = 0.1493 + 0.0882 = 0.2375$, inside $(0.20, 0.25)$. **Answer (a).**
4. (b) fails since $0.1991 < 0.20$; (c) fails since $\beta = 0.35$; (d) fails since the power is 0.65.

### Check it by computer
```python
from scipy.stats import chi2
a, power = chi2.sf(6, 4), chi2.sf(6, 8)
print(round(a, 4), round(power, 4), round(0.75*a + 0.25*(1 - power), 4))
```

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [Type I and type II errors](https://en.wikipedia.org/wiki/Type_I_and_type_II_errors)

## Q27 | mcq | Testing of hypotheses · power function | c | m=2 neg=0.67 part=A
One observation $X$ comes from $U(0, \theta)$, $\theta > 0$. To test $H_0: \theta \ge 1$ against $H_1: \theta < 1$ the critical region $X < \frac34$ is used, with power function $\beta(\theta)$. Which statement is NOT true?
- the size of the test is $\frac34$
- $\inf_{\theta < 1}\beta(\theta) = \frac34$
- $\beta(\theta) < 1$ for all $\theta > 0$
- $\lim_{\theta\to0}\beta(\theta) = 1$

### Method 1: Shortcut, write the power function in two pieces
1. $\beta(\theta) = P_\theta(X < \frac34) = 1$ if $\theta \le \frac34$, and $\frac{3}{4\theta}$ if $\theta > \frac34$.
2. Size $= \sup_{\theta \ge 1}\frac{3}{4\theta} = \frac34$: (a) true. On $\theta < 1$ the smallest values approach $\frac34$ as $\theta \to 1$: (b) true. Near 0, $\beta = 1$: (d) true.
3. For $\theta \le \frac34$, $\beta(\theta) = 1$, so (c) is false. **Answer (c).**

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [Statistical power](https://en.wikipedia.org/wiki/Power_(statistics))

## Q28 | mcq | Non-parametric tests · runs test | a | m=2 neg=0.67 part=A
Sixteen days of AQI signs (above or below the historical average) read: $+ + - + - - + + + + - - - + + -$. The total number of runs $R$ is used to test randomness (two-sided). P: the observed number of runs is 8. Q: $H_0$ is rejected at level 0.05. Given, under $H_0$ with 7 minus and 9 plus signs, $P(R \le 6) = 0.108$, $P(R \le 7) = 0.231$, $P(R \le 8) = 0.427$, which is true?
- P is correct and Q is NOT correct
- P is NOT correct and Q is correct
- Both P and Q are correct
- Neither P nor Q is correct

### Method 1: Shortcut, count runs, then compare with the lower tail
1. Runs: $(++)(-)(+)(--)(++++)(---)(++)(-)$, which is 8 runs, with 9 plus and 7 minus signs. P is true.
2. Too few runs would point to clustering. Even $P(R \le 6) = 0.108$ exceeds 0.025, so the lower critical region is below 6 at most. With $R = 8$ and $P(R \le 8) = 0.427$, nothing is unusual. $H_0$ is not rejected: Q is false. **Answer (a).**

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [Wald–Wolfowitz runs test](https://en.wikipedia.org/wiki/Wald%E2%80%93Wolfowitz_runs_test)

## Q29 | mcq | Probability · classifying Markov chain states | d | m=2 neg=0.67 part=A
A Markov chain on $\{1, 2, 3\}$ has transition matrix with rows $(\frac12, \frac14, \frac14)$, $(0, \frac15, \frac45)$, $(0, 1, 0)$. Which is true?
- the chain is irreducible
- 1 is a recurrent state
- 2 is a transient state
- 3 is a recurrent state

### Method 1: Shortcut, find the closed class
1. From 2 and 3 the chain never reaches 1 (column 1 is 0 below the first row). So $\{2, 3\}$ is a closed class, and it is communicating ($2 \to 3 \to 2$).
2. A finite closed communicating class is recurrent: 2 and 3 are recurrent. **Answer (d).**
3. State 1 leaks to $\{2, 3\}$ with probability $\frac12$ each step and never returns, so 1 is transient: (b) is false. The chain is not irreducible: (a) is false. (c) contradicts step 2.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Markov chain: transience and recurrence](https://en.wikipedia.org/wiki/Markov_chain#Transience_and_recurrence)

## Q30 | mcq | Sampling distributions · F and Cauchy | c | m=2 neg=0.67 part=A
$X_1, X_2, X_3$ are independent with $X_1 \sim N(0, \frac12)$, $X_2 \sim N(0, 2)$, $X_3 \sim N(0, 4)$. P: $\dfrac{16X_1^2}{2X_2^2 + X_3^2}$ has the $F$ distribution with 1 and 2 degrees of freedom. Q: $\dfrac{2X_1 - X_2}{2X_1 + X_2}$ has the standard Cauchy distribution. Then
- P is correct and Q is NOT correct
- P is NOT correct and Q is correct
- Both P and Q are correct
- Neither P nor Q is correct

### Method 1: Shortcut, standardise every variable
1. Write $X_1 = Z_1/\sqrt2$, $X_2 = \sqrt2 Z_2$, $X_3 = 2Z_3$ with $Z_i$ independent $N(0, 1)$.
2. Then $16X_1^2 = 8Z_1^2$ and $2X_2^2 + X_3^2 = 4(Z_2^2 + Z_3^2)$. The ratio is $\dfrac{Z_1^2/1}{(Z_2^2 + Z_3^2)/2} \sim F_{1,2}$. P is true.
3. $2X_1$ and $X_2$ are both $N(0, 2)$, so $U = 2X_1 - X_2$ and $V = 2X_1 + X_2$ are jointly normal with $\mathrm{Cov}(U, V) = 2 - 2 = 0$: independent $N(0, 4)$.
4. $U/V$ is a ratio of independent centred normals with equal variance, which is standard Cauchy. Q is true. **Answer (c).**

### Sources
- [Lesson: Central limit theorem and sampling distributions](/lessons/central-limit-theorem)
- [F-distribution](https://en.wikipedia.org/wiki/F-distribution)

## Q31 | msq | Real analysis · recursive sequences | a;c;d | m=2 part=B
$a_1 = 1$ and $a_{n+1} = \dfrac{a_n + 6}{a_n + 2}$ for $n \ge 1$. Which statements are true?
- $a_{2024} - a_{2026} \ge 0$
- $(a_n)_{n \ge 9}$ is monotone
- $(a_n)$ converges
- $a_n \le 3$ for all $n$

### Method 1: Shortcut, the map is decreasing, so the terms zigzag around the fixed point
1. The fixed point solves $L = \frac{L + 6}{L + 2}$, so $L^2 + L - 6 = 0$ and $L = 2$ (the terms stay positive).
2. $g(x) = \frac{x + 6}{x + 2} = 1 + \frac{4}{x + 2}$ is decreasing, so the terms alternate sides of 2: $1, \frac73, \frac{25}{13}, \dots$ Odd terms sit below 2 and even terms above.
3. $a_{n+1} - 2 = -\dfrac{a_n - 2}{a_n + 2}$, so $|a_{n+1} - 2| \le \frac13|a_n - 2|$ for $a_n \ge 1$. The distance to 2 shrinks: (c) is true, with limit 2.
4. Even terms are above 2 and shrink towards it, so $a_{2024} > a_{2026}$: (a) is true. The largest term is $a_2 = \frac73 \le 3$: (d) is true. **Answer (a), (c), (d).**
5. (b) fails: the terms keep jumping from one side of 2 to the other, so no tail is monotone.

### Check it by computer
```python
from fractions import Fraction
a = [Fraction(1)]
for _ in range(12): a.append((a[-1] + 6)/(a[-1] + 2))
print([round(float(t), 6) for t in a])
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Fixed-point iteration](https://en.wikipedia.org/wiki/Fixed-point_iteration)

## Q32 | msq | Linear algebra · rank | a;c;d | m=2 part=B
$A$ is a real $m\times n$ matrix with all entries non-zero. Which statements are true?
- if $m < n$, some non-zero $X \in \mathbb{R}^n$ has $AX = 0$
- if $m > n$, then $A^TA$ is singular
- if $n = 1$ and $m > 1$, then $AA^T$ has nullity $m - 1$
- if there are $n\times m$ matrices $B$, $C$ with $AB = I_m$ and $CA = I_n$, then $n = m$

### Method 1: Shortcut, everything is rank–nullity
1. (a): $\mathrm{rank}\,A \le m < n$, so the null space of $A$ has dimension at least $n - m \ge 1$. True.
2. (b): $A^TA$ is $n\times n$ with the same rank as $A$, which can be $n$. Example: $A = \begin{pmatrix}1 & 1\\ 1 & 2\\ 1 & 3\end{pmatrix}$ gives $\det(A^TA) = 6 \ne 0$. False.
3. (c): $A$ is a non-zero column, so $AA^T$ is $m\times m$ of rank 1 and nullity $m - 1$. True.
4. (d): $AB = I_m$ forces $\mathrm{rank}\,A = m \le n$; $CA = I_n$ forces $\mathrm{rank}\,A = n \le m$. So $n = m$. True. **Answer (a), (c), (d).**

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Rank–nullity theorem](https://en.wikipedia.org/wiki/Rank%E2%80%93nullity_theorem)

## Q33 | msq | Descriptive statistics · location and spread | a;b;d | m=2 part=B
Lifetimes (months) of eleven bulbs: 15, 10, 12, 10, 17, 12, 14, 20, 13, 22, 15. Which statements are true?
- the sample mean exceeds the sample median
- the mean deviation about 15 is 3
- the range is twice the interquartile range
- scaling every value by 2 scales both the sample standard deviation and the sample median by 2

### Method 1: Shortcut, sort once and read everything off
1. Sorted: 10, 10, 12, 12, 13, 14, 15, 15, 17, 20, 22. Sum 160, so the mean is $\frac{160}{11} \approx 14.55$; the median (6th value) is 14. (a) true.
2. Distances from 15: $5, 5, 3, 3, 2, 1, 0, 0, 2, 5, 7$, total 33, mean $\frac{33}{11} = 3$. (b) true.
3. Range $= 22 - 10 = 12$. The quartiles, as the 3rd and 9th sorted values, are 12 and 17, so the IQR is 5 and twice it is 10, not 12. Other usual quartile rules give an IQR of 4 or 4.5; none gives 6. (c) false.
4. Both the median and the standard deviation are scale-equivariant for a positive factor: multiplying data by 2 doubles each. (d) true. **Answer (a), (b), (d).**

### Check it by computer
```python
import numpy as np
d = np.array([15, 10, 12, 10, 17, 12, 14, 20, 13, 22, 15])
print(d.mean(), np.median(d), np.abs(d - 15).mean(), np.ptp(d))
for m in ("weibull", "linear", "hazen"):
    q1, q3 = np.percentile(d, [25, 75], method=m); print(m, q3 - q1)
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Interquartile range](https://en.wikipedia.org/wiki/Interquartile_range)

## Q34 | msq | Probability · axioms of probability | d | m=2 part=B
$S = \{1, 2, 3, \dots\}$ and every subset is an event. Which of these probability functions $P$ on the power set of $S$ exist?
- one with $P(\{n\}) = \frac{1}{n+1}$ for $n \ge 1$
- one with $P(A) = 0$ for finite $A$ and $P(A) = 1$ for infinite $A$
- one with $P(\{1, \dots, n\}) = \int_1^n \frac1x\,dx$ for $n \ge 1$
- one with $P(\{1, \dots, n\}) = \int_0^n e^{-x}\,dx$ for $n \ge 1$

### Method 1: Shortcut, test countable additivity and total mass 1
1. (a): $\sum \frac{1}{n+1}$ diverges, but the singletons' probabilities must add to $P(S) = 1$. Impossible.
2. (b): $S$ is a countable union of singletons, each of probability 0, so countable additivity forces $P(S) = 0$, not 1. Impossible.
3. (c): $\int_1^n \frac{dx}{x} = \ln n$, which exceeds 1 once $n \ge 3$. Impossible.
4. (d): $1 - e^{-n}$ increases to 1, so $P(\{n\}) = e^{-(n-1)} - e^{-n} > 0$ defines a valid distribution. **Answer (d).**

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Probability axioms](https://en.wikipedia.org/wiki/Probability_axioms)

## Q35 | msq | Probability · transformations of random variables | a;b;d | m=2 part=B
$X$ has density $\frac12$ on $(0, 1)$, $\frac14$ on $(1, 3)$, 0 elsewhere. $Y = X^2$ and $Z = 1/X$. Which statements are true?
- $f_Y(y) = \frac{1}{4\sqrt y}$ on $(0, 1)$, $\frac{1}{8\sqrt y}$ on $(1, 9)$, 0 elsewhere
- $f_Z(z) = \frac{1}{4z^2}$ on $(\frac13, 1)$, $\frac{1}{2z^2}$ on $(1, \infty)$, 0 elsewhere
- $E(Y) < \infty$ and $E(Z) < \infty$
- $Y$ is positively skewed

### Method 1: Shortcut, change of variables, then check the moments
1. $Y = X^2$ is increasing on $x > 0$: $f_Y(y) = f_X(\sqrt y)\cdot\frac{1}{2\sqrt y}$, which gives $\frac{1}{4\sqrt y}$ on $(0,1)$ and $\frac{1}{8\sqrt y}$ on $(1,9)$. (a) true.
2. $Z = 1/X$: $f_Z(z) = f_X(1/z)\cdot\frac{1}{z^2}$. $z > 1$ means $x < 1$, giving $\frac{1}{2z^2}$; $\frac13 < z < 1$ means $1 < x < 3$, giving $\frac{1}{4z^2}$. (b) true.
3. $E(Z) = \int_1^\infty z\cdot\frac{1}{2z^2}dz$ diverges like $\frac12\ln z$. (c) false.
4. $E(Y) = E(X^2) = \frac16 + \frac{26}{12} = \frac73$, while the median of $Y$ is 1 (half the mass of $X$ lies below 1). Mean far above median, long right tail: the skewness is about $+1.03$. (d) true. **Answer (a), (b), (d).**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x', positive=True)
m = lambda k: sp.integrate(x**(2*k)/2, (x, 0, 1)) + sp.integrate(x**(2*k)/4, (x, 1, 3))
m1, m2, m3 = m(1), m(2), m(3)
print(m1, float((m3 - 3*m1*m2 + 2*m1**3)/(m2 - m1**2)**sp.Rational(3, 2)))
print(sp.integrate(1/(2*x), (x, 1, sp.oo)))  # E(Z) tail diverges
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Skewness](https://en.wikipedia.org/wiki/Skewness)

## Q36 | msq | Probability · conditional expectation | a;b;d | m=2 part=B
$(X, Y)$ has joint density $f(x, y) = x e^{-x(y+1)}$ for $x, y > 0$. Which statements are true?
- $X \sim Exp(1)$
- $E(Y \mid X = 4) = 0.25$
- $E(XY) = 1.5$
- $E(Y)$ is not finite

### Method 1: Shortcut, factor as marginal times conditional
1. $f(x, y) = e^{-x}\cdot x e^{-xy}$: the first factor is the $Exp(1)$ density of $X$, the second is an exponential density in $y$ with rate $x$. (a) true.
2. So $Y \mid X = x$ has mean $\frac1x$, and $E(Y \mid X = 4) = 0.25$. (b) true.
3. $E(XY) = E(X\cdot E(Y \mid X)) = E(X \cdot \frac1X) = 1$, not 1.5. (c) false.
4. $E(Y) = E\!\left(\frac1X\right) = \int_0^\infty \frac{e^{-x}}{x}dx = \infty$. (d) true. **Answer (a), (b), (d).**
5. Directly: the marginal of $Y$ is $\frac{1}{(1+y)^2}$, whose mean diverges.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Law of total expectation](https://en.wikipedia.org/wiki/Law_of_total_expectation)

## Q37 | msq | Estimation · UMVUE and completeness | a;b | m=2 part=B
$X_1, X_2$ is a sample from $Exp(\theta)$ (mean $\theta$). $T_1 = 1$ if $X_1 > 2$ and 0 otherwise; $T_2 = \max\left\{0, \frac{X_1 + X_2 - 2}{X_1 + X_2}\right\}$. Which statements are true?
- $T_1$ is unbiased for $e^{-2/\theta}$
- $T_2$ is the UMVUE of $e^{-2/\theta}$
- $\mathrm{Var}(T_1) \le \frac2\theta e^{-4/\theta}$ for all $\theta > 0$
- $(X_1, X_2)$ is a complete sufficient statistic

### Method 1: Shortcut, Rao–Blackwellise $T_1$ on $S = X_1 + X_2$
1. $E(T_1) = P(X_1 > 2) = e^{-2/\theta}$. (a) true.
2. $S$ is complete and sufficient. Given $S = s$, $X_1$ is uniform on $(0, s)$, so $E(T_1 \mid S = s) = \frac{s - 2}{s}$ for $s > 2$ and 0 otherwise. That is exactly $T_2$, so by Lehmann–Scheffé $T_2$ is the UMVUE. (b) true.
3. $\mathrm{Var}(T_1) = p(1 - p)$ with $p = e^{-2/\theta}$. With $u = \frac2\theta$, (c) would need $1 - e^{-u} \le u e^{-u}$, that is $e^u \le 1 + u$, which fails for every $u > 0$. (c) false.
4. $E(X_1 - X_2) = 0$ for all $\theta$ although $X_1 - X_2 \ne 0$, so $(X_1, X_2)$ is not complete. (d) false. **Answer (a), (b).**

### Sources
- [Lesson: Estimation and MLE](/lessons/estimation-mle)
- [Lehmann–Scheffé theorem](https://en.wikipedia.org/wiki/Lehmann%E2%80%93Scheff%C3%A9_theorem)

## Q38 | msq | Regression · least squares | a;c;d | m=2 part=B
$Y_i = \beta_0 + \beta_1 x_i + \epsilon_i$, $i = 1, \dots, 5$, with uncorrelated errors of mean 0 and variance 36. The data are $x = -2, -1, 0, 1, 2$ and $y = 2.7, a, -0.1, b, -2.3$. Which statements are true?
- if $(\hat\beta_0, \hat\beta_1) = (0, -0.11)$, then $(a, b) = (-4.6, 4.3)$
- if $(a, b) = (0, 1)$, then $(\hat\beta_0, \hat\beta_1) = (0.26, 0.20)$
- $\mathrm{Cov}(\bar Y, \hat\beta_0) = 7.2$
- $\mathrm{Var}(\hat\beta_0) = 2\,\mathrm{Var}(\hat\beta_1)$

### Method 1: Shortcut, the $x$'s are centred, so $\hat\beta_0 = \bar Y$ and $\hat\beta_1 = \sum x_iY_i/10$
1. $\bar x = 0$ and $\sum x_i^2 = 10$.
2. (a): $\hat\beta_0 = 0$ gives $a + b = -0.3$. $\hat\beta_1 = \frac{-5.4 - a + b - 4.6}{10} = -0.11$ gives $b - a = 8.9$. So $b = 4.3$, $a = -4.6$. True.
3. (b): with $(a, b) = (0, 1)$, $\hat\beta_0 = \frac{1.3}{5} = 0.26$ but $\hat\beta_1 = \frac{-5.4 + 1 - 4.6}{10} = -0.9$, not 0.20. False.
4. (c): $\hat\beta_0 = \bar Y$, so $\mathrm{Cov}(\bar Y, \hat\beta_0) = \mathrm{Var}(\bar Y) = \frac{36}{5} = 7.2$. True.
5. (d): $\mathrm{Var}(\hat\beta_0) = 7.2$ and $\mathrm{Var}(\hat\beta_1) = \frac{36}{10} = 3.6$. True. **Answer (a), (c), (d).**

### Check it by computer
```python
import numpy as np
x = np.array([-2, -1, 0, 1, 2.])
for a, b in ((-4.6, 4.3), (0, 1)):
    y = np.array([2.7, a, -0.1, b, -2.3]); print(np.round(np.polyfit(x, y, 1)[::-1], 4))
```

### Sources
- [Lesson: Linear regression](/lessons/linear-regression)
- [Simple linear regression](https://en.wikipedia.org/wiki/Simple_linear_regression)

## Q39 | msq | Testing of hypotheses · Neyman–Pearson randomised test | a;d | m=2 part=B
$Y_1, Y_2$ is a sample from $f(y) = \theta(1 - \theta)^y$, $y = 0, 1, 2, \dots$, $\theta \in (0, 1)$. $\psi$ is the most powerful randomised test of $H_0: \theta = 0.20$ against $H_1: \theta = 0.75$ at level 0.05. Which statements are true?
- $\psi$ rejects with probability 1 if $Y_1 + Y_2 = 0$
- $\psi$ rejects with probability 1 if $Y_1 + Y_2 = 1$
- $\psi$ rejects with probability $\frac{5}{16}$ if $Y_1Y_2 = 1$
- the power of $\psi$ is $\frac{621}{1024}$

### Method 1: Shortcut, the likelihood ratio falls as $S = Y_1 + Y_2$ grows
1. $\dfrac{L_1}{L_0} = \dfrac{0.75^2\,(0.25)^S}{0.2^2\,(0.8)^S}$ decreases in $S$, so the test rejects for small $S$.
2. $S$ is negative binomial: $P(S = s) = (s + 1)\theta^2(1-\theta)^s$. Under $H_0$: $P(S = 0) = 0.04$, $P(S = 1) = 0.064$.
3. Reject always at $S = 0$ (size 0.04) and with probability $\gamma = \frac{0.01}{0.064} = \frac{5}{32}$ at $S = 1$. (a) true, (b) false.
4. $Y_1Y_2 = 1$ means $Y_1 = Y_2 = 1$, so $S = 2$: never rejected. (c) false.
5. Power $= P_1(S = 0) + \frac{5}{32}P_1(S = 1) = \frac{9}{16} + \frac{5}{32}\cdot\frac{9}{32} = \frac{576 + 45}{1024} = \frac{621}{1024}$. (d) true. **Answer (a), (d).**

### Check it by computer
```python
from fractions import Fraction as F
p = lambda s, t: (s + 1)*t**2*(1 - t)**s
g = (F(5, 100) - p(0, F(1, 5)))/p(1, F(1, 5))
print(g, p(0, F(3, 4)) + g*p(1, F(3, 4)))  # 5/32, 621/1024
```

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [Neyman–Pearson lemma](https://en.wikipedia.org/wiki/Neyman%E2%80%93Pearson_lemma)

## Q40 | msq | Sampling distributions · gamma and chi-square | b;c;d | m=2 part=B
$X_1, \dots, X_n$ ($n > 1$) is a sample from $Exp(\beta)$ (mean $\beta$) and $T = \sum X_i$. Which statements are true?
- $T$ is gamma with mean $(n-1)\beta$ and variance $(n-1)\beta^2$
- $2T/\beta \sim \chi^2_{2n}$
- $\beta T/2$ is gamma with mean $\frac{n\beta^2}{2}$ and variance $\frac{n\beta^4}{4}$
- the mode of $T$ is $(n-1)\beta$

### Method 1: Shortcut, $T \sim$ Gamma(shape $n$, scale $\beta$)
1. A sum of $n$ independent exponentials with mean $\beta$ is Gamma($n$, $\beta$): mean $n\beta$, variance $n\beta^2$. (a) false.
2. $2T/\beta$ is Gamma($n$, 2), which is $\chi^2_{2n}$. (b) true.
3. $\beta T/2$ is Gamma($n$, $\beta^2/2$): mean $\frac{n\beta^2}{2}$, variance $n\cdot\frac{\beta^4}{4}$. (c) true.
4. The Gamma($n$, $\beta$) density $\propto t^{n-1}e^{-t/\beta}$ peaks where $\frac{n-1}{t} = \frac1\beta$, at $t = (n-1)\beta$. (d) true. **Answer (b), (c), (d).**

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Gamma distribution](https://en.wikipedia.org/wiki/Gamma_distribution)

## Q41 | num | Calculus · Taylor polynomials | 16 | m=1 part=C
$f(x) = 3e^x\cos 2x$. If $p(x) = ax^3 + bx^2 + cx + d$ is the degree-3 Taylor polynomial of $f$ at 0, find $|a| + |b| + |c| + |d|$ (an integer).

### Method 1: Shortcut, multiply the two series
1. $e^x = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \dots$ and $\cos 2x = 1 - 2x^2 + \dots$
2. Product up to $x^3$: $1 + x + \left(\frac12 - 2\right)x^2 + \left(\frac16 - 2\right)x^3 = 1 + x - \frac32x^2 - \frac{11}{6}x^3$.
3. Times 3: $d = 3$, $c = 3$, $b = -\frac92$, $a = -\frac{11}{2}$. Sum of absolute values: $3 + 3 + 4.5 + 5.5 = 16$. **Answer 16.**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
p = sp.series(3*sp.exp(x)*sp.cos(2*x), x, 0, 4).removeO()
print(p, sum(abs(c) for c in sp.Poly(p, x).all_coeffs()))  # 16
```

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Taylor series](https://en.wikipedia.org/wiki/Taylor_series)

## Q42 | num | Linear algebra · consistency of linear systems | 3 | m=1 part=C
The system $x + y + z = 1$, $x + 2y - z = b$, $ax + 7y + z = b + 1$ has infinitely many solutions. Find $a + b$ (an integer).

### Method 1: Shortcut, the third row must be a combination of the first two
1. Infinitely many solutions needs $\det = 0$ and consistency. Try row 3 $= p\cdot$row 1 $+ q\cdot$row 2 on the $y$ and $z$ columns: $p + 2q = 7$, $p - q = 1$, so $q = 2$, $p = 3$.
2. Then the $x$ column needs $a = p + q = 5$, and the right side needs $b + 1 = 3 + 2b$, so $b = -2$.
3. $a + b = 3$. **Answer 3.**

### Method 2: Determinant, then row reduce
1. $\det\begin{pmatrix}1&1&1\\1&2&-1\\a&7&1\end{pmatrix} = 15 - 3a$, which vanishes at $a = 5$.
2. With $a = 5$, eliminating gives the last row $0 = -b - 2$, so consistency forces $b = -2$.

### Check it by computer
```python
import sympy as sp
b = sp.symbols('b')
M = sp.Matrix([[1, 1, 1, 1], [1, 2, -1, b], [5, 7, 1, b + 1]])
print(sp.Matrix([[1, 1, 1], [1, 2, -1], [sp.Symbol('a'), 7, 1]]).det(), M.subs(b, -2).rank())  # rank 2
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Rouché–Capelli theorem](https://en.wikipedia.org/wiki/Rouch%C3%A9%E2%80%93Capelli_theorem)

## Q43 | num | Correlation · Spearman's rank correlation | 0.46..0.49 | m=1 part=C
Two judges rank 10 contestants; Spearman's $\rho$ came out as 0.6. One rank difference was wrongly taken as 2 instead of 5. Find the corrected $\rho$ (two decimal places).

### Method 1: Shortcut, recover $\sum d^2$ and fix it
1. $\rho = 1 - \dfrac{6\sum d^2}{n(n^2 - 1)}$ with $n(n^2 - 1) = 990$. From $\rho = 0.6$: $\sum d^2 = \frac{0.4 \times 990}{6} = 66$.
2. Correct the sum: $66 - 2^2 + 5^2 = 87$.
3. $\rho = 1 - \frac{6 \times 87}{990} = 1 - 0.5273 = 0.4727$. **Answer 0.47** (key range 0.46 to 0.49).

### Sources
- [Lesson: Linear regression](/lessons/linear-regression)
- [Spearman's rank correlation coefficient](https://en.wikipedia.org/wiki/Spearman%27s_rank_correlation_coefficient)

## Q44 | num | Probability · geometric probability | 0.49..0.51 | m=1 part=C
A point is chosen at random in a square of side 2 m. Find the probability that it is closer to the centre (where the diagonals cross) than to every corner (two decimal places).

### Method 1: Shortcut, use one quarter and the perpendicular bisector
1. Put the centre at $(0, 0)$ and the square at $[-1, 1]^2$. By symmetry look at the quarter $[0, 1]^2$, whose nearest corner is $(1, 1)$.
2. Closer to $(0, 0)$ than to $(1, 1)$ means $x^2 + y^2 < (x-1)^2 + (y-1)^2$, that is $x + y < 1$.
3. That line cuts the unit quarter into two equal triangles, so the probability is $\frac12$. **Answer 0.50.**

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0); p = rng.uniform(-1, 1, (10**6, 2))
c = np.array([[1, 1], [1, -1], [-1, 1], [-1, -1]])
dc = (p**2).sum(1); dk = ((p[:, None, :] - c)**2).sum(2).min(1)
print((dc < dk).mean())  # about 0.5
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Voronoi diagram](https://en.wikipedia.org/wiki/Voronoi_diagram)

## Q45 | num | Probability · Chebyshev's inequality | 0.88..0.90 | m=1 part=C
$X$ is continuous with mean 2 and variance 4. Using Chebyshev's inequality, find the lower bound for $P(-4 \le X \le 8)$ (two decimal places).

### Method 1: Shortcut, the interval is the mean plus or minus 6
1. $-4 \le X \le 8$ is $|X - 2| \le 6$.
2. Chebyshev: $P(|X - 2| \ge 6) \le \frac{4}{36} = \frac19$, so $P(|X - 2| \le 6) \ge 1 - \frac19 = \frac89 \approx 0.889$. **Answer 0.89.**
3. The event $|X - 2| < 6$ is inside the closed interval, so the bound holds for it too.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Chebyshev's inequality](https://en.wikipedia.org/wiki/Chebyshev%27s_inequality)

## Q46 | num | Probability · bivariate normal | 0.59..0.61 | m=1 part=C
$(X, Y)$ is bivariate normal with $E(X) = 2$, $E(Y) = 10$, $\mathrm{Var}(X) = 9$, $\mathrm{Var}(Y) = 25$ and correlation $\rho > 0$. If $P(4 < Y < 16 \mid X = 2) = 0.8664$, find $\rho$ (two decimal places). Use $\Phi(1.5) = 0.9332$, $\Phi(2) = 0.9772$.

### Method 1: Shortcut, the conditional law at the mean of $X$
1. $Y \mid X = x$ is normal with mean $10 + \rho\frac53(x - 2)$ and variance $25(1 - \rho^2)$. At $x = 2$ the mean is 10.
2. $(4, 16)$ is $10 \pm 6$, so $2\Phi(6/s) - 1 = 0.8664$ with $s$ the conditional SD. Then $\Phi(6/s) = 0.9332$, so $6/s = 1.5$ and $s = 4$.
3. $25(1 - \rho^2) = 16$ gives $\rho^2 = 0.36$, $\rho = 0.6$. **Answer 0.60.**

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Multivariate normal: bivariate conditional](https://en.wikipedia.org/wiki/Multivariate_normal_distribution#Bivariate_conditional_expectation)

## Q47 | num | Probability · weak law of large numbers | 3 | m=1 part=C
$X_1, X_2, \dots$ are i.i.d. $U(0, 3)$ and $Y_n = \frac1n\sum_{i=1}^n X_i^2$. $Y_n$ converges in probability to what integer?

### Method 1: Shortcut, the weak law gives $E(X^2)$
1. The $X_i^2$ are i.i.d. with finite mean, so $Y_n \to E(X_1^2)$ in probability.
2. $E(X_1^2) = \frac13\int_0^3 x^2\,dx = \frac13\cdot 9 = 3$. **Answer 3.**
3. Not $E(X)^2 = 2.25$: averaging squares gives the second moment, not the square of the mean.

### Sources
- [Lesson: Central limit theorem](/lessons/central-limit-theorem)
- [Law of large numbers](https://en.wikipedia.org/wiki/Law_of_large_numbers)

## Q48 | num | Estimation · method of moments | 0.66..0.68 | m=1 part=C
A sample of size 4 from $f(x) = \alpha(\alpha + 1)x^{\alpha - 1}(1 - x)$, $0 < x < 1$, $\alpha > 0$, gives 0.2, 0.1, 0.3, 0.4. Find the method of moments estimate of $\alpha$ (two decimal places).

### Method 1: Shortcut, it is a Beta($\alpha$, 2) law
1. $\alpha(\alpha + 1) = \frac{1}{B(\alpha, 2)}$, so $X \sim$ Beta($\alpha$, 2) with mean $\frac{\alpha}{\alpha + 2}$.
2. The sample mean is $\frac{1.0}{4} = 0.25$.
3. $\frac{\alpha}{\alpha + 2} = 0.25$ gives $0.75\alpha = 0.5$, $\alpha = \frac23 \approx 0.667$. **Answer 0.67.**

### Method 2: Direct integral
1. $E(X) = \alpha(\alpha+1)\int_0^1 (x^\alpha - x^{\alpha+1})dx = \alpha(\alpha+1)\left(\frac{1}{\alpha+1} - \frac{1}{\alpha+2}\right) = \frac{\alpha}{\alpha+2}$, the same equation.

### Sources
- [Lesson: Estimation and MLE](/lessons/estimation-mle)
- [Method of moments](https://en.wikipedia.org/wiki/Method_of_moments_(statistics))

## Q49 | num | Probability · Poisson process | 45 | m=1 part=C
$\{N(t)\}$ is a Poisson process with rate 1. Find $E[N(8)N(5)]$ (an integer).

### Method 1: Shortcut, split at time 5 into independent increments
1. $N(8) = N(5) + (N(8) - N(5))$, and the increment is independent of $N(5)$ with mean 3.
2. $E[N(8)N(5)] = E[N(5)^2] + E[N(8) - N(5)]\,E[N(5)] = (5 + 25) + 3 \times 5 = 45$. **Answer 45.**
3. In general $E[N(t)N(s)] = s + ts$ for $s \le t$ and rate 1.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Poisson point process](https://en.wikipedia.org/wiki/Poisson_point_process)

## Q50 | num | Order statistics · maximum of uniforms | 0.87..0.89 | m=1 part=C
$X_1, X_2, X_3$ is a sample from $U(1, 2)$. Find $P(X_{(3)} > 1.5)$ (two decimal places).

### Method 1: Shortcut, complement: all three below 1.5
1. The maximum is at most 1.5 only if every observation is, which has probability $0.5^3 = 0.125$.
2. $P(X_{(3)} > 1.5) = 1 - 0.125 = 0.875$. **Answer 0.88** (key range 0.87 to 0.89).

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Order statistic](https://en.wikipedia.org/wiki/Order_statistic)

## Q51 | num | Calculus · area between curves | 54 | m=2 part=C
Find the area of the first-quadrant region bounded by the parabola $y^2 = 36x$, the line $y = 3x - 9$ and the $x$-axis (an integer).

### Method 1: Shortcut, integrate along $y$
1. The curves meet where $y^2 = 12(y + 9)$, that is $y^2 - 12y - 108 = 0$, so $y = 18$ (at $x = 9$) in the first quadrant.
2. For $0 \le y \le 18$ the region runs from the parabola $x = \frac{y^2}{36}$ on the left to the line $x = \frac{y + 9}{3}$ on the right. The $x$-axis closes it from $x = 0$ to $x = 3$.
3. Area $= \displaystyle\int_0^{18}\left(\frac{y + 9}{3} - \frac{y^2}{36}\right)dy = \frac{1}{3}\left(\frac{18^2}{2} + 9\cdot18\right) - \frac{18^3}{108} = 108 - 54 = 54$. **Answer 54.**

### Method 2: Integrate along $x$
1. Area under the parabola from 0 to 9 is $\int_0^9 6\sqrt x\,dx = 4 \cdot 27 = 108$.
2. Subtract the triangle under the line from $x = 3$ to 9: $\frac12 \cdot 6 \cdot 18 = 54$. Area $= 108 - 54 = 54$.

### Check it by computer
```python
import sympy as sp
y = sp.symbols('y')
print(sp.integrate((y + 9)/3 - y**2/36, (y, 0, 18)))  # 54
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Area between two curves](https://en.wikipedia.org/wiki/Integral#Areas)

## Q52 | num | Linear algebra · determinants | 14 | m=2 part=C
$A$ has rows $(a, 3d, 3)$, $(b, 3e, -2)$, $(c, 3f, 1)$; $B$ has rows $(a, b, c)$, $(1, -3, 5)$, $(2d, 2e, 2f)$; $C$ has rows $(a, b, c)$, $(d, e, f)$, $(-1, -4, 9)$. If $\det A = -48$ and $\det B = 2$, find $\det C$ (an integer).

### Method 1: Shortcut, all three are linear in the same three $2\times2$ minors
1. Let $P = ae - bd$, $Q = af - cd$, $R = bf - ce$ (the minors of rows $(a,b,c)$ and $(d,e,f)$).
2. Expanding along the column or row of numbers: $\det A = 3(1\cdot P + 2Q + 3R)$, $\det B = -2(5P + 3Q + R)$, $\det C = 9P + 4Q - R$.
3. So $P + 2Q + 3R = -16$ and $5P + 3Q + R = -1$. Since $(9, 4, -1) = -1\cdot(1, 2, 3) + 2\cdot(5, 3, 1)$, $\det C = -(-16) + 2(-1) = 14$. **Answer 14.**

### Check it by computer
```python
import sympy as sp
a, b, c, d, e, f = sp.symbols('a b c d e f')
A = sp.Matrix([[a, 3*d, 3], [b, 3*e, -2], [c, 3*f, 1]])
B = sp.Matrix([[a, b, c], [1, -3, 5], [2*d, 2*e, 2*f]])
C = sp.Matrix([[a, b, c], [d, e, f], [-1, -4, 9]])
print(sp.expand(C.det() - (-A.det()/3 - B.det())))  # 0, so det C = 16 - 2 = 14
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Laplace expansion](https://en.wikipedia.org/wiki/Laplace_expansion)

## Q53 | num | Probability · sums of dice | 1.125..1.129 | m=2 part=C
A fair die is rolled 4 times. If $p$ is the probability that the total is 14, find $10p$ (three decimal places).

### Method 1: Shortcut, stars and bars with inclusion–exclusion
1. Write each roll as $1 + y_i$ with $0 \le y_i \le 5$; we need $y_1 + \dots + y_4 = 10$.
2. Without the cap: $\binom{13}{3} = 286$. Remove cases with some $y_i \ge 6$: $4\binom{7}{3} = 140$. Two at once would need 12, impossible.
3. So 146 outcomes out of $6^4 = 1296$: $p = 0.11265$ and $10p = 1.127$. **Answer 1.127** (key range 1.125 to 1.129).

### Check it by computer
```python
import itertools
n = sum(1 for t in itertools.product(range(1, 7), repeat=4) if sum(t) == 14)
print(n, round(10*n/6**4, 4))  # 146, 1.1265
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Stars and bars](https://en.wikipedia.org/wiki/Stars_and_bars_(combinatorics))

## Q54 | num | Probability · median of a transformed variable | 4 | m=2 part=C
$X$ has density $\frac34 x(2 - x)$ on $(0, 2)$. With $Z = |X - 1|$ and $m$ the median of $Z$, find $12m - 4m^3$ (an integer).

### Method 1: Shortcut, centre the density at 1
1. With $W = X - 1$, the density is $\frac34(1 - w^2)$ on $(-1, 1)$, symmetric about 0. So $Z = |W|$ has density $\frac32(1 - z^2)$ on $(0, 1)$.
2. $P(Z \le m) = \frac32\left(m - \frac{m^3}{3}\right) = \frac12$ gives $3m - m^3 = 1$.
3. Multiply by 4: $12m - 4m^3 = 4$. **Answer 4.** (Numerically $m \approx 0.347$.)

### Check it by computer
```python
from scipy.optimize import brentq
m = brentq(lambda z: 1.5*(z - z**3/3) - 0.5, 0, 1)
print(m, 12*m - 4*m**3)  # 4.0
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Median](https://en.wikipedia.org/wiki/Median)

## Q55 | num | Probability · conditional distributions | 0.74..0.76 | m=2 part=C
$(X, Y)$ has joint pmf $f(x, y) = 2e^{-3}\dfrac{3^{2x - y - 1}}{x!}$ for $x = 0, 1, 2, \dots$ and $y = x, x+1, x+2, \dots$. Find $\mathrm{Var}(Y \mid X = 2)$ (two decimal places).

### Method 1: Shortcut, the extra amount $Y - x$ is geometric
1. Fix $x$ and put $k = y - x \ge 0$. Then $f \propto 3^{-k}$, so given $X = x$, $K = Y - x$ has $P(K = k) = \frac23\left(\frac13\right)^k$.
2. This geometric law (failures before the first success, success probability $\frac23$) has variance $\frac{q}{p^2} = \frac{1/3}{4/9} = \frac34$.
3. Shifting by $x = 2$ does not change the variance. **Answer 0.75.**
4. Side check: summing over $k$ gives $P(X = x) = e^{-3}3^x/x!$, a Poisson(3) marginal, so the pmf is valid.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Geometric distribution](https://en.wikipedia.org/wiki/Geometric_distribution)

## Q56 | num | Probability · central limit theorem | 0.81..0.83 | m=2 part=C
$X_1, X_2, \dots$ are i.i.d. with mean 4 and variance 9, and $T_n = \frac1n\sum X_i$. Find $\lim_{n\to\infty} P(4\sqrt n - 3 < \sqrt n\,T_n < 6 + 4\sqrt n)$ (two decimal places). Use $\Phi(2) = 0.9772$, $\Phi(1.5) = 0.9332$, $\Phi(1) = 0.8413$.

### Method 1: Shortcut, subtract $4\sqrt n$ and divide by 3
1. The event is $-3 < \sqrt n(T_n - 4) < 6$, and by the CLT $\sqrt n(T_n - 4)/3 \to N(0, 1)$.
2. Limit $= \Phi(2) - \Phi(-1) = 0.9772 - (1 - 0.8413) = 0.8185$. **Answer 0.82.**
3. The interval is not symmetric, so the trap is $2\Phi(\cdot) - 1$.

### Sources
- [Lesson: Central limit theorem](/lessons/central-limit-theorem)
- [Central limit theorem](https://en.wikipedia.org/wiki/Central_limit_theorem)

## Q57 | num | Estimation · sample size for a confidence statement | 27 | m=2 part=C
$X_1, \dots, X_n$ ($n > 1$) is a sample from $N(\mu, 1)$ and $\bar X$ is the mean. Find the least $n$ with $P(2\bar X - 1 < 2\mu < 2\bar X + 1) \ge 0.99$ (an integer). Use $\Phi(2.58) = 0.9951$, $\Phi(2.48) = 0.9934$.

### Method 1: Shortcut, it is $|\bar X - \mu| < \frac12$
1. Halving: the event is $|\bar X - \mu| < \frac12$, and $\sqrt n(\bar X - \mu) \sim N(0, 1)$.
2. $P = 2\Phi\!\left(\frac{\sqrt n}{2}\right) - 1 \ge 0.99$ needs $\Phi\!\left(\frac{\sqrt n}{2}\right) \ge 0.995$.
3. From the table this needs $\frac{\sqrt n}{2}$ near 2.58, so $n \ge 4(2.58)^2 = 26.6$. At $n = 26$, $\frac{\sqrt{26}}{2} = 2.55$ gives about 0.9892, too small; $n = 27$ gives 0.9906. **Answer 27.**

### Check it by computer
```python
from scipy.stats import norm
print([(n, round(2*norm.cdf(n**0.5/2) - 1, 4)) for n in (26, 27)])
```

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [Normal distribution: confidence intervals](https://en.wikipedia.org/wiki/Normal_distribution#Confidence_intervals)

## Q58 | num | Testing of hypotheses · p-value of an MP test | 0.613..0.617 | m=2 part=C
$X_1, X_2$ is a sample from $f(x) = \alpha x^{\alpha - 1}$ on $(0, 1)$. The most powerful test of $H_0: \alpha = 1$ against $H_1: \alpha = 2$ is used, and the data are $\frac14, \frac12$. Find the p-value (three decimal places).

### Method 1: Shortcut, the MP test rejects for large $X_1X_2$
1. $\dfrac{L_1}{L_0} = 4x_1x_2$, so the test rejects when $X_1X_2$ is large. The observed product is $\frac18$.
2. Under $H_0$ the $X_i$ are $U(0, 1)$, and $P(UV \ge t) = 1 - t + t\ln t$ for $0 < t < 1$.
3. p-value $= 1 - \frac18 + \frac18\ln\frac18 = 0.875 - 0.2599 = 0.6151$. **Answer 0.615.**

### Method 2: Log transform
1. $-\ln U \sim Exp(1)$, so $-\ln(UV) \sim$ Gamma(2, 1). The p-value is $P(\text{Gamma}(2,1) \le \ln 8) = 1 - e^{-\ln 8}(1 + \ln 8) = 1 - \frac{1 + 2.0794}{8} = 0.6151$.

### Check it by computer
```python
import math
from scipy.stats import gamma
print(1 - 1/8 + math.log(1/8)/8, gamma.cdf(math.log(8), 2))
```

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [p-value](https://en.wikipedia.org/wiki/P-value)

## Q59 | num | Non-parametric tests · sign test | 1.49..1.51 | m=2 part=C
A sample of 9 from a continuous, strictly increasing distribution is $1.00, -0.01, 0.70, 0.25, -1.00, 1.20, -0.33, 0.68, -2.00$. The sign test is used for $H_0: M = 0$ against $H_1: M > 0$ ($M$ the median). With $\eta = 1$ if $H_0$ is accepted at level 0.05 and $\eta = 0$ if rejected, and $p$ the p-value, find $p + \eta$ (two decimal places).

### Method 1: Shortcut, count plus signs
1. Positive values: 1.00, 0.70, 0.25, 1.20, 0.68, so $S = 5$ of 9.
2. Under $H_0$, $S \sim$ Bin(9, $\frac12$). The p-value is $P(S \ge 5) = \frac{126 + 84 + 36 + 9 + 1}{512} = \frac{256}{512} = 0.5$.
3. $0.5 > 0.05$, so $H_0$ is accepted and $\eta = 1$. $p + \eta = 1.5$. **Answer 1.50.**

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [Sign test](https://en.wikipedia.org/wiki/Sign_test)

## Q60 | num | Order statistics · expectations | 18 | m=2 part=C
$X_1, X_2, X_3$ is a sample from $Exp(1)$. Find $E\!\left(4X_{(2)}e^{X_{(2)}}\right)$ (an integer).

### Method 1: Shortcut, the middle order statistic's density
1. $X_{(2)}$ has density $\frac{3!}{1!\,1!\,1!}F(x)f(x)(1 - F(x)) = 6(1 - e^{-x})e^{-x}\cdot e^{-x}$ on $x > 0$.
2. Multiplying by $e^x$ cancels one factor: $E(4X_{(2)}e^{X_{(2)}}) = 24\displaystyle\int_0^\infty x(1 - e^{-x})e^{-x}dx$.
3. $\int_0^\infty xe^{-x}dx = 1$ and $\int_0^\infty xe^{-2x}dx = \frac14$, so the value is $24\left(1 - \frac14\right) = 18$. **Answer 18.**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x', positive=True)
print(sp.integrate(4*x*sp.exp(x)*6*(1 - sp.exp(-x))*sp.exp(-2*x), (x, 0, sp.oo)))  # 18
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Order statistic: probability distributions](https://en.wikipedia.org/wiki/Order_statistic)
