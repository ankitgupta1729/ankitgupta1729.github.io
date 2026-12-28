---
id: jam-2025-ms
exam: iit-jam
year: 2025
subject: Mathematical Statistics
title: IIT JAM 2025, Mathematical Statistics (MS)
paper: https://jam2025.iitd.ac.in/jam2025/MS_QP.pdf
source: official
status: verified
key: Every answer was checked against the Final Answer Key for MS published by IIT Delhi, the organising institute of JAM 2025 (https://jam2025.iitd.ac.in/jam2025/MS_FinalKey.pdf). The key has no marks-to-all decisions, and all 60 answers agree with our own working.
marking: 60 questions, 100 marks, 3 hours. Section A has 30 single-answer MCQs (Q1 to Q10 carry 1 mark, minus 1/3 for a wrong answer; Q11 to Q30 carry 2 marks, minus 2/3). Section B has 10 multiple-select questions (Q31 to Q40, 2 marks, all correct options needed, no negative or partial marks). Section C has 20 numerical answers (Q41 to Q50 carry 1 mark, Q51 to Q60 carry 2 marks, no negative marks).
notes: Questions are restated in our own words with the exact data; open the official master paper for the exact wording. The paper's notation: [x] is the greatest integer not exceeding x, Bin(n, p) is binomial, Exp(λ) is exponential, U(a, b) is uniform, N₂(μ₁, μ₂, σ₁², σ₂², ρ) is the bivariate normal, Φ is the N(0,1) distribution function, X_(r) is the r-th order statistic, and χ²_{n,α} is the upper α point of the chi-square distribution with n degrees of freedom.
---

## Q1 | mcq | Real analysis · sequences | b | m=1 neg=0.33 part=A
For $n \ge 1$ let $a_n = \left[\dfrac{n^2}{n+1}\right]$ (the greatest integer part) and $b_n = \dfrac{n^2}{n+1} - a_n$. Which is true?
- $\{a_n\}$ converges and $\{b_n\}$ diverges
- $\{a_n\}$ diverges and $\{b_n\}$ converges
- both $\{a_n\}$ and $\{b_n\}$ diverge
- both $\{a_n\}$ and $\{b_n\}$ converge

### Method 1: Shortcut, split off the integer part
1. Divide: $\dfrac{n^2}{n+1} = n - 1 + \dfrac{1}{n+1}$, and $0 < \dfrac{1}{n+1} < 1$.
2. So the integer part is $a_n = n - 1$, which grows without bound: $\{a_n\}$ diverges.
3. The fractional part is $b_n = \dfrac{1}{n+1} \to 0$: $\{b_n\}$ converges. **Answer (b).**
4. Options (a) and (d) treat $\frac{n^2}{n+1}$ as if it settled down; it behaves like $n$. Option (c) forgets that $b_n$ is a fractional part, squeezed between 0 and 1 and here shrinking.

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Floor and ceiling functions](https://en.wikipedia.org/wiki/Floor_and_ceiling_functions)

## Q2 | mcq | Linear algebra · eigenvalues of a circulant matrix | c | m=1 neg=0.33 part=A
$a, b, c$ are real with $b \ne c$, and $M = \begin{pmatrix} a & b & c \\ c & a & b \\ b & c & a \end{pmatrix}$. How many characteristic roots of $M$ are real?
- 3
- 2
- 1
- 0

### Method 1: Shortcut, a circulant matrix has eigenvalues $a + b\omega + c\omega^2$
1. Each row is the one above shifted right by one place, so $M$ is a circulant. Its eigenvectors are $(1, \omega, \omega^2)$ with $\omega^3 = 1$, and the eigenvalues are $a + b\omega + c\omega^2$ for $\omega = 1, e^{2\pi i/3}, e^{-2\pi i/3}$.
2. $\omega = 1$ gives the real root $a + b + c$.
3. For $\omega = e^{2\pi i/3}$ the imaginary part is $b\sin\frac{2\pi}{3} - c\sin\frac{2\pi}{3} = \frac{\sqrt3}{2}(b - c) \ne 0$, since $b \ne c$. The third root is its conjugate.
4. So exactly one root is real. **Answer (c).**
5. Three real roots would need $b = c$ (then $M$ is symmetric). Two real roots is impossible for a real cubic: complex roots come in pairs.

### Check it by computer
```python
import numpy as np
a, b, c = 2.0, 1.0, -3.0
M = np.array([[a, b, c], [c, a, b], [b, c, a]])
ev = np.linalg.eigvals(M)
print(ev, sum(abs(e.imag) < 1e-12 for e in ev))  # one real root
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Circulant matrix](https://en.wikipedia.org/wiki/Circulant_matrix)

## Q3 | mcq | Calculus · integrals of odd periodic functions | d | m=1 neg=0.33 part=A
$f:\mathbb{R}\to\mathbb{R}$ is continuous, odd, not identically zero and periodic. Let $g(x) = \displaystyle\int_0^x f(t)\,dt$. Then
- $g$ is odd and not periodic
- $g$ is odd and periodic
- $g$ is even and not periodic
- $g$ is even and periodic

### Method 1: Shortcut, the integral of an odd function is even, and one period integrates to zero
1. Substitute $t = -s$: $g(-x) = \int_0^{-x} f(t)\,dt = -\int_0^{x} f(-s)\,ds = \int_0^x f(s)\,ds = g(x)$. So $g$ is even.
2. Let $T$ be a period. $g(x + T) - g(x) = \int_x^{x+T} f = \int_{-T/2}^{T/2} f$, because a periodic function has the same integral over every interval of length $T$.
3. $f$ is odd, so $\int_{-T/2}^{T/2} f = 0$. Hence $g(x+T) = g(x)$: $g$ is periodic. **Answer (d).**
4. Example: $f = \sin$ gives $g = 1 - \cos x$, even and periodic. The trap is to think "integral of odd is odd", or that integrating always destroys periodicity (it does when the mean over a period is not zero).

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Even and odd functions: calculus](https://en.wikipedia.org/wiki/Even_and_odd_functions#Calculus_properties)

## Q4 | mcq | Probability · variance of a sum of products | c | m=1 neg=0.33 part=A
$Z_1, \dots, Z_{128}$ are i.i.d. $\text{Bin}(1, 0.5)$. Put $\mathbf{X} = (Z_1, \dots, Z_{64})^T$ and $\mathbf{Y} = (Z_{65}, \dots, Z_{128})^T$. Find $\mathrm{Var}(\mathbf{X}^T\mathbf{Y})$.
- 4
- 8
- 12
- 16

### Method 1: Shortcut, a sum of 64 independent products
1. $\mathbf{X}^T\mathbf{Y} = \sum_{i=1}^{64} Z_i Z_{64+i}$, and the 64 products use disjoint $Z$'s, so they are independent.
2. Each product $Z_i Z_{64+i}$ is 1 only when both are 1: it is Bernoulli with $p = \frac14$, so its variance is $\frac14 \cdot \frac34 = \frac{3}{16}$.
3. $\mathrm{Var}(\mathbf{X}^T\mathbf{Y}) = 64 \cdot \frac{3}{16} = 12$. **Answer (c).**
4. Using $\mathrm{Var}(Z_i)\,\mathrm{Var}(Z_{64+i}) = \frac1{16}$ per term gives 4, option (a); that ignores the means in $\mathrm{Var}(UV) = E(U^2)E(V^2) - (EU\,EV)^2$.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(1)
Z = rng.integers(0, 2, size=(200000, 128))
S = (Z[:, :64] * Z[:, 64:]).sum(axis=1)
print(S.var())  # close to 12
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Bernoulli distribution](https://en.wikipedia.org/wiki/Bernoulli_distribution)

## Q5 | mcq | Testing of hypotheses · Neyman–Pearson lemma | c | m=1 neg=0.33 part=A
$X_1, X_2, X_3$ are i.i.d. $\text{Bin}(1, \theta)$. To test $H_0: \theta = \frac12$ against $H_1: \theta = \frac14$, find the power of the most powerful test of size $0.125$.
- 0
- $\frac{1}{64}$
- $\frac{27}{64}$
- $\frac78$

### Method 1: Shortcut, reject when there are no successes
1. The likelihood ratio $\dfrac{L(\frac14)}{L(\frac12)} = \dfrac{(1/4)^{s}(3/4)^{3-s}}{(1/2)^3}$ falls as $s = \sum X_i$ grows, so the MP test rejects for small $s$.
2. Under $H_0$, $P(s = 0) = (\frac12)^3 = \frac18 = 0.125$, exactly the size. So reject $H_0$ when $s = 0$.
3. Power $= P_{\theta = 1/4}(s = 0) = (\frac34)^3 = \frac{27}{64}$. **Answer (c).**
4. $\frac{1}{64} = (\frac14)^3$ is the chance of three successes, the wrong tail; $\frac78$ is $1 - $ size.

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [Neyman–Pearson lemma](https://en.wikipedia.org/wiki/Neyman%E2%80%93Pearson_lemma)

## Q6 | mcq | Probability · Poisson expectations | a | m=1 neg=0.33 part=A
$X$ is Poisson($\lambda$) and $Y = (-1)^X X$. Find $E(Y)$.
- $-\lambda e^{-2\lambda}$
- $-\lambda e^{-\lambda}$
- $\lambda e^{-2\lambda}$
- $-\lambda$

### Method 1: Shortcut, pull out one factor of $\lambda$ and spot $e^{-\lambda}$
1. $E(Y) = \sum_{k \ge 1} (-1)^k k \, \dfrac{e^{-\lambda}\lambda^k}{k!} = e^{-\lambda} \sum_{k\ge 1} (-1)^k \dfrac{\lambda^k}{(k-1)!}$.
2. Put $j = k - 1$: the sum is $-\lambda \sum_{j \ge 0} \dfrac{(-\lambda)^j}{j!} = -\lambda e^{-\lambda}$.
3. So $E(Y) = e^{-\lambda}\cdot(-\lambda e^{-\lambda}) = -\lambda e^{-2\lambda}$. **Answer (a).**
4. Option (b) forgets the $e^{-\lambda}$ from the Poisson pmf; (c) loses the sign; (d) drops the alternating sign altogether.

### Method 2: Differentiate the pgf
1. The pgf is $G(s) = E(s^X) = e^{\lambda(s-1)}$, and $E(X s^{X}) = s\,G'(s) = s\lambda e^{\lambda(s-1)}$.
2. At $s = -1$: $E((-1)^X X) = -\lambda e^{-2\lambda}$.

### Check it by computer
```python
from math import exp, factorial
lam = 1.7
s = sum((-1)**k * k * exp(-lam) * lam**k / factorial(k) for k in range(80))
print(s, -lam * exp(-2 * lam))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Poisson distribution](https://en.wikipedia.org/wiki/Poisson_distribution)

## Q7 | mcq | Large-sample theory · Slutsky's theorem | c | m=1 neg=0.33 part=A
$Y_1, Y_2, \dots$ are i.i.d. Bernoulli($p$), $0 < p < 1$, and $\hat p_n$ is the MLE of $p$ from $Y_1, \dots, Y_n$. Consider (I) $\dfrac{\hat p_n - p}{\sqrt{p(1-p)/n}} \xrightarrow{d} N(0,1)$ and (II) $\dfrac{\hat p_n - p}{\sqrt{\hat p_n(1-\hat p_n)/n}} \xrightarrow{d} N(0,1)$. Then
- I is correct and II is incorrect
- I is incorrect and II is correct
- both I and II are correct
- both I and II are incorrect

### Method 1: Shortcut, CLT then Slutsky
1. $\hat p_n = \bar Y_n$, the sample mean, with mean $p$ and variance $p(1-p)/n$. The central limit theorem gives (I).
2. By the law of large numbers $\hat p_n \to p$ in probability, so $\sqrt{\dfrac{p(1-p)}{\hat p_n(1-\hat p_n)}} \to 1$ in probability.
3. The statistic in (II) is the one in (I) times this ratio; by Slutsky's theorem it has the same $N(0,1)$ limit. **Answer (c).**
4. Replacing the true variance by a consistent estimate never changes the normal limit; that is why the usual Wald interval for $p$ works in large samples.

### Sources
- [Lesson: Central limit theorem](/lessons/central-limit-theorem)
- [Slutsky's theorem](https://en.wikipedia.org/wiki/Slutsky%27s_theorem)

## Q8 | mcq | Testing of hypotheses · power of an MP test | b | m=1 neg=0.33 part=A
One observation $X$ is used to test $H_0: f(x) = 1$ on $(0,1)$ against $H_1: f(x) = 2x$ on $(0,1)$ (both zero elsewhere). For $0 < \alpha < 1$, the power of the most powerful size-$\alpha$ test is
- $\alpha(1-\alpha)$
- $\alpha(2-\alpha)$
- $1-\alpha$
- $\alpha$

### Method 1: Shortcut, reject for large $x$
1. The ratio $f_1/f_0 = 2x$ increases in $x$, so the MP test rejects when $X > c$.
2. Size: $P_0(X > c) = 1 - c = \alpha$, so $c = 1 - \alpha$.
3. Power: $P_1(X > 1-\alpha) = \int_{1-\alpha}^1 2x\,dx = 1 - (1-\alpha)^2 = \alpha(2 - \alpha)$. **Answer (b).**
4. Power $\alpha$ (option d) would mean the test is no better than tossing a coin; an MP test always has power at least its size, and here strictly more.

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [Neyman–Pearson lemma](https://en.wikipedia.org/wiki/Neyman%E2%80%93Pearson_lemma)

## Q9 | mcq | Sampling distributions · chi-square with 2 degrees of freedom | b | m=1 neg=0.33 part=A
$X \sim N(0, 4)$ and $Y \sim N(0, 9)$ are independent (second parameter is the variance). Find $P(9X^2 + 4Y^2 < 6)$.
- $1 - e^{-1/4}$
- $1 - e^{-1/12}$
- $1 - e^{-1/6}$
- $1 - e^{-1/9}$

### Method 1: Shortcut, standardise and use $\chi^2_2 = \text{Exp}$ with mean 2
1. $X/2$ and $Y/3$ are independent $N(0,1)$, so $W = \frac{X^2}{4} + \frac{Y^2}{9} \sim \chi^2_2$.
2. $9X^2 + 4Y^2 = 36W$, so the event is $W < \frac{6}{36} = \frac16$.
3. $\chi^2_2$ has distribution function $1 - e^{-w/2}$, so the probability is $1 - e^{-1/12}$. **Answer (b).**
4. Option (c) forgets the half in $e^{-w/2}$.

### Check it by computer
```python
from scipy.stats import chi2
from math import exp
print(chi2.cdf(1/6, 2), 1 - exp(-1/12))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Chi-squared distribution](https://en.wikipedia.org/wiki/Chi-squared_distribution)

## Q10 | mcq | Interval estimation · pivotal quantity | a | m=1 neg=0.33 part=A
One observation $X$ comes from $f(x;\theta) = \dfrac{2(\theta - x)}{\theta^2}$ on $0 < x < \theta$, $\theta > 0$ unknown. For $0 < \alpha < 0.05$, which is a $100(1-\alpha)\%$ confidence interval for $\theta$?
- $\left(\dfrac{X}{1 - \sqrt{\alpha/2}},\ \dfrac{X}{1 - \sqrt{1 - \alpha/2}}\right)$
- $\left(\dfrac{X}{1 - \sqrt{\alpha}},\ \dfrac{X}{1 - \sqrt{1-\alpha}}\right)$
- $\left(\left(1 - \sqrt{1 - \alpha/2}\right)X,\ \left(1 - \sqrt{\alpha/2}\right)X\right)$
- $\left(\frac{\alpha}{2}X,\ \left(1 - \frac{\alpha}{2}\right)X\right)$

### Method 1: Shortcut, the pivot $U = X/\theta$
1. $U = X/\theta$ has density $2(1-u)$ on $(0,1)$, free of $\theta$, with distribution function $F(u) = 1 - (1-u)^2$.
2. Choose equal tails: $F(u_1) = \frac{\alpha}{2}$ gives $u_1 = 1 - \sqrt{1 - \alpha/2}$, and $F(u_2) = 1 - \frac{\alpha}{2}$ gives $u_2 = 1 - \sqrt{\alpha/2}$.
3. $u_1 < X/\theta < u_2$ is the same as $\dfrac{X}{u_2} < \theta < \dfrac{X}{u_1}$, which is option (a). **Answer (a).**
4. Option (b) has coverage $(1-\alpha) - \alpha = 1 - 2\alpha$, not $1 - \alpha$. Options (c) and (d) put $\theta$ below $X$, impossible since $X < \theta$ always.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
theta, a = 3.0, 0.04
U = 1 - np.sqrt(1 - rng.random(400000))   # inverse of F(u) = 1-(1-u)^2
X = theta * U
lo, hi = X / (1 - np.sqrt(a/2)), X / (1 - np.sqrt(1 - a/2))
print(np.mean((lo < theta) & (theta < hi)))  # close to 0.96
```

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [Pivotal quantity](https://en.wikipedia.org/wiki/Pivotal_quantity)

## Q11 | mcq | Calculus · counting roots | c | m=2 neg=0.67 part=A
How many real solutions does $x + \pi\cos x = 0$ have?
- 1
- 2
- 3
- 4

### Method 1: Shortcut, all roots lie in $[-\pi, \pi]$; check the sign at a few points
1. $|\pi\cos x| \le \pi$, so a root needs $|x| \le \pi$. Write $f(x) = x + \pi\cos x$.
2. $f(-\pi) = -2\pi < 0$ and $f(0) = \pi > 0$: a root in $(-\pi, 0)$.
3. $f(\pi) = \pi - \pi = 0$: $x = \pi$ is a root.
4. $f(2) = 2 + \pi\cos 2 \approx 0.69 > 0$ and $f(3) = 3 + \pi\cos 3 \approx -0.11 < 0$: one more root in $(2, 3)$.
5. $f'(x) = 1 - \pi\sin x$ vanishes only twice in $(0, \pi)$ and is positive on $(-\pi, 0)$, so there is no room for a fourth root. **Answer (c).**
6. The easy slip is to miss the root exactly at $x = \pi$, or the one just before it, and answer 2.

### Check it by computer
```python
import numpy as np
x = np.linspace(-4, 4, 800001)
f = x + np.pi * np.cos(x)
idx = np.where(np.sign(f[:-1]) != np.sign(f[1:]))[0]
print(len(idx), x[idx])  # 3 roots: about -1.18, 2.48 and pi
```

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Intermediate value theorem](https://en.wikipedia.org/wiki/Intermediate_value_theorem)

## Q12 | mcq | Probability · distribution of the maximum | c | m=2 neg=0.67 part=A
A fair die is thrown three times independently. What is the probability that the largest of the three outcomes is 4?
- $\frac{8}{27}$
- $\frac{1}{216}$
- $\frac{37}{216}$
- $\frac12$

### Method 1: Shortcut, $P(\max \le 4) - P(\max \le 3)$
1. $P(\max \le 4) = (\frac46)^3 = \frac{64}{216}$ and $P(\max \le 3) = (\frac36)^3 = \frac{27}{216}$.
2. $P(\max = 4) = \frac{64 - 27}{216} = \frac{37}{216}$. **Answer (c).**
3. $\frac{8}{27} = \frac{64}{216}$ is $P(\max \le 4)$, the trap of forgetting to subtract.

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Order statistic](https://en.wikipedia.org/wiki/Order_statistic)

## Q13 | mcq | Linear algebra · rank | c | m=2 neg=0.67 part=A
$A$ is a real $n \times n$ matrix. Which statement is NOT necessarily true?
- If $\operatorname{rank}(A^5) = \operatorname{rank}(A^6)$ then $\operatorname{rank}(A^6) = \operatorname{rank}(A^7)$
- If $\operatorname{rank}(A) = n$, changing one entry of $A$ can make it singular
- If $\operatorname{rank}(A) = n$ then $\operatorname{rank}(A + A^T) \ge \frac{n}{2}$
- If $\operatorname{rank}(A) < n$, changing $n - \operatorname{rank}(A)$ entries can make it nonsingular

### Method 1: Shortcut, a skew-symmetric counterexample
1. Take $A = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$: it has rank 2, but $A + A^T = 0$ has rank 0, less than $\frac{2}{2} = 1$. So (c) can fail. **Answer (c).**
2. (a) is true: once $A^5$ and $A^6$ have the same rank, their column spaces are equal ($\operatorname{col}A^6 \subseteq \operatorname{col}A^5$), so $A$ maps that space onto itself and the rank stays fixed for all higher powers.
3. (b) is true: $\det A$ is a linear function of any one entry, with coefficient the cofactor; some cofactor is non-zero for an invertible matrix, so changing that entry can make the determinant 0.
4. (d) is true: if $\operatorname{rank}(A) = r < n$, pick an invertible $r \times r$ submatrix $B$, a row $i$ and a column $j$ outside it. The bordered $(r+1)\times(r+1)$ determinant is linear in $a_{ij}$ with coefficient $\det B \ne 0$, so one changed entry raises the rank to $r + 1$. Repeating this $n - r$ times reaches rank $n$.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Skew-symmetric matrix](https://en.wikipedia.org/wiki/Skew-symmetric_matrix)

## Q14 | mcq | Linear algebra · images of subspaces | d | m=2 neg=0.67 part=A
$V$ is a subspace of $\mathbb{R}^{10}$, $A$ is a real $10\times10$ matrix and $A^k(V) = \{A^k x : x \in V\}$. Which statement is NOT true?
- If $A$ is nonsingular then $\dim V = \dim A(V)$
- $A$ can be singular with $\dim V = \dim A(V)$
- If $\operatorname{rank}(A) = 8$ then $\dim A(V) \ge \dim V - 2$
- If $\dim V = \dim A(V) = \dim A^2(V) = \cdots = \dim A^5(V)$ then $\dim A^6(V) = \dim V$

### Method 1: Shortcut, a shift that runs off the end after five steps
1. Let $A e_1 = e_2, A e_2 = e_3, \dots, A e_5 = e_6$ and $A e_6 = 0$ (and $A e_j = 0$ for $j \ge 7$). Take $V = \text{span}(e_1)$.
2. Then $A^k(V) = \text{span}(e_{k+1})$ has dimension 1 for $k = 1, \dots, 5$, but $A^6(V) = \{0\}$. So (d) fails. **Answer (d).**
3. (a) is true: an invertible map preserves dimension. (b) is true: for singular $A$, any $V$ that meets $\ker A$ only in $0$ (for example $V = \text{span}(e_1)$ when $Ae_1 \ne 0$) keeps its dimension.
4. (c) is true: $\dim A(V) = \dim V - \dim(V \cap \ker A) \ge \dim V - 2$, because $\dim\ker A = 10 - 8 = 2$.
5. The trap in (d) is to think the pattern must continue; unlike ranks of powers of $A$ (Q13), the dimensions of images of a fixed subspace can drop late.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Rank–nullity theorem](https://en.wikipedia.org/wiki/Rank%E2%80%93nullity_theorem)

## Q15 | mcq | Real analysis · intermediate value property | b | m=2 neg=0.67 part=A
Say $f:(0,1)\to\mathbb{R}$ has property I if for all $0 < x_1 < x_2 < 1$ and every $c$ between $f(x_1)$ and $f(x_2)$ there is $y \in [x_1, x_2]$ with $f(y) = c$. Consider (I) every $g:(0,1)\to\mathbb{R}$ with property I is continuous; (II) if $h:(0,1)\to\mathbb{R}$ is differentiable then $h'$ has property I. Then
- I is correct and II is incorrect
- I is incorrect and II is correct
- both are correct
- both are incorrect

### Method 1: Shortcut, Darboux's theorem
1. (II) is Darboux's theorem: a derivative always has the intermediate value property, even when it is not continuous. So II is correct.
2. (I) is false. Take $h(x) = (x - \frac12)^2\sin\frac{1}{x - 1/2}$ (and $h(\frac12) = 0$). It is differentiable, so $g = h'$ has property I by (II), but $h'$ jumps about near $\frac12$ and is not continuous there.
3. Another counterexample: $\sin\frac{1}{x - 1/2}$ with value 0 at $\frac12$. **Answer (b).**

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Darboux's theorem](https://en.wikipedia.org/wiki/Darboux%27s_theorem_(analysis))

## Q16 | mcq | Linear algebra · annihilating polynomials | a | m=2 neg=0.67 part=A
$f$ is a real polynomial of degree $n$ and $A$ is a real $n\times n$ matrix with $f(A) = 0$. Consider (I) if $f(0) \ne 0$ then $A$ is nonsingular; (II) if $f(0) = 0$ then $A$ is singular. Then
- I is correct and II is incorrect
- I is incorrect and II is correct
- both are correct
- both are incorrect

### Method 1: Shortcut, test on a null vector, then find a counterexample
1. (I): if $Av = 0$ with $v \ne 0$, then $f(A)v = f(0)v \ne 0$, contradicting $f(A) = 0$. So $A$ is nonsingular. (Equivalently, write $f(x) = f(0) + x\,q(x)$; then $A\,q(A) = -f(0) I$, so $A^{-1} = -q(A)/f(0)$.)
2. (II): take $n = 2$, $A = I_2$ and $f(x) = x(x-1)$. Then $f(0) = 0$ and $f(A) = I(I - I) = 0$, yet $A$ is invertible. So II fails. **Answer (a).**
3. II would hold for the minimal polynomial, not for an arbitrary annihilating polynomial.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Minimal polynomial](https://en.wikipedia.org/wiki/Minimal_polynomial_(linear_algebra))

## Q17 | mcq | Sampling distributions · Cauchy ratio | c | m=2 neg=0.67 part=A
$X_1, X_2$ are i.i.d. $N(0, \sigma^2)$, $Z_1 = X_1 + X_2$ and $Z_2 = X_1 - X_2$. Which statement is NOT correct?
- $Z_1$ and $Z_2$ are independent
- $Z_1$ and $Z_2$ are identically distributed
- $P\left(\dfrac{Z_1}{Z_2} < 1\right) = 0.5$
- $\dfrac{Z_1}{Z_2}$ and $Z_1^2 + Z_2^2$ are independent

### Method 1: Shortcut, $Z_1/Z_2$ is standard Cauchy
1. $(Z_1, Z_2)$ is bivariate normal with $\mathrm{Cov}(Z_1, Z_2) = \sigma^2 - \sigma^2 = 0$, and both are $N(0, 2\sigma^2)$. So (a) and (b) are correct.
2. The ratio of two independent centred normals with equal variance is standard Cauchy: $P(C < 1) = \frac12 + \frac1\pi\arctan 1 = \frac34$, not $0.5$. So (c) is NOT correct. **Answer (c).**
3. (d) is correct: in polar form $Z_1 = R\cos\Phi$, $Z_2 = R\sin\Phi$, the angle is uniform and independent of $R$; the ratio $\cot\Phi$ depends only on the angle, $Z_1^2 + Z_2^2 = R^2$ only on the radius.
4. The statement $P(|Z_1/Z_2| < 1) = 0.5$ would be true; the trap is missing that there are no absolute values here.

### Check it by computer
```python
from scipy.stats import cauchy
print(cauchy.cdf(1))  # 0.75
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Cauchy distribution](https://en.wikipedia.org/wiki/Cauchy_distribution)

## Q18 | mcq | Probability · geometric expectation | a | m=2 neg=0.67 part=A
A circle of radius 1 has centre $A = (0,0)$; $B = (1, 0)$. $\Theta \sim U(0, \pi)$ and $D = (\cos\Theta, \sin\Theta)$, so $\angle DAB = \Theta$. The expected area of triangle $ABD$ is
- $\frac1\pi$
- $\frac2\pi$
- $\frac{1}{2\pi}$
- $1$

### Method 1: Shortcut, area $= \frac12\sin\Theta$
1. Two sides of length 1 with included angle $\Theta$: area $= \frac12\sin\Theta$.
2. $E(\text{area}) = \dfrac1\pi\int_0^\pi \dfrac{\sin\theta}{2}\,d\theta = \dfrac{1}{\pi}\cdot\dfrac{2}{2} = \dfrac1\pi$. **Answer (a).**
3. $\frac2\pi$ forgets the $\frac12$ in the area; $\frac{1}{2\pi}$ halves twice.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Triangle area from two sides and the included angle](https://en.wikipedia.org/wiki/Area_of_a_triangle#Using_trigonometry)

## Q19 | mcq | Probability · beta-binomial mixture | a | m=2 neg=0.67 part=A
$Y \sim U(0,1)$ and, given $Y = y$, $X \sim \text{Bin}(6, y)$. Find the probability that $X + 1$ is even.
- $\frac37$
- $\frac12$
- $\frac47$
- $\frac{5}{14}$

### Method 1: Shortcut, a uniform mixture of binomials is uniform on $\{0, \dots, n\}$
1. $P(X = k) = \binom6k\int_0^1 y^k(1-y)^{6-k}\,dy = \binom6k \dfrac{k!\,(6-k)!}{7!} = \dfrac17$ for $k = 0, \dots, 6$.
2. $X + 1$ is even when $X$ is odd: $k = 1, 3, 5$, three values. Probability $\frac37$. **Answer (a).**
3. $\frac47$ counts the even values of $X$, which is the event "$X + 1$ is odd".

### Check it by computer
```python
from scipy.integrate import quad
from scipy.stats import binom
print(sum(quad(lambda y: binom.pmf(k, 6, y), 0, 1)[0] for k in (1, 3, 5)), 3/7)
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Beta-binomial distribution](https://en.wikipedia.org/wiki/Beta-binomial_distribution)

## Q20 | mcq | Probability · censored random variables | b | m=2 neg=0.67 part=A
$X \sim \text{Exp}(\lambda)$ and $Y = \min\{X, 2\}$, with distribution functions $F_X$ and $F_Y$. Which is true?
- $F_Y$ is continuous
- $F_Y(y)$ is discontinuous at $y = 2$
- $F_Y(t) \le F_X(t)$ for all real $t$
- $E(Y) > E(X)$

### Method 1: Shortcut, all the mass beyond 2 piles up at 2
1. For $y < 2$, $F_Y(y) = F_X(y)$, which tends to $1 - e^{-2\lambda} < 1$ as $y \uparrow 2$; for $y \ge 2$, $F_Y(y) = 1$.
2. So $F_Y$ jumps by $P(X > 2) = e^{-2\lambda} > 0$ at 2: (b) is true and (a) is false. **Answer (b).**
3. (c) is false: $Y \le X$, so $F_Y(t) \ge F_X(t)$, strictly for $t \ge 2$. (d) is false for the same reason: $Y \le X$ gives $E(Y) < E(X)$.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Cumulative distribution function](https://en.wikipedia.org/wiki/Cumulative_distribution_function)
