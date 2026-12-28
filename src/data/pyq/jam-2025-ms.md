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

## Q21 | mcq | Sampling distributions · the chi distribution | a | m=2 neg=0.67 part=A
$X_1, \dots, X_5$ are i.i.d. $N(0, \sigma^2)$ and $c$ satisfies $E\left(c\sqrt{\sum_{i=1}^5 X_i^2}\right) = \sigma$. Find $c$.
- $\sqrt{\frac{9\pi}{128}}$
- $\sqrt{\frac{9\pi}{64}}$
- $\sqrt{\frac{9}{128\pi}}$
- $\sqrt{\frac{3}{64\pi}}$

### Method 1: Shortcut, the mean of a $\chi_5$ variable
1. $\sqrt{\sum X_i^2} = \sigma R$ where $R^2 \sim \chi^2_5$, and $E(R) = \sqrt2\,\dfrac{\Gamma(3)}{\Gamma(5/2)}$.
2. $\Gamma(\frac52) = \frac34\sqrt\pi$, so $E(R) = \sqrt2\cdot\dfrac{2}{\frac34\sqrt\pi} = \dfrac{8\sqrt2}{3\sqrt\pi}$.
3. $c = \dfrac{1}{E(R)} = \dfrac{3\sqrt\pi}{8\sqrt2} = \sqrt{\dfrac{9\pi}{128}} \approx 0.470$. **Answer (a).**
4. Option (b) is $\sqrt2$ times too big (it drops the $\sqrt2$ in $E(R)$); (c) and (d) put $\pi$ on the wrong side.

### Method 2: Integrate the $\chi^2_5$ density directly
1. $E(\sqrt W)$ for $W \sim \chi^2_5$ is $\int_0^\infty w^{1/2}\dfrac{w^{3/2}e^{-w/2}}{2^{5/2}\Gamma(5/2)}\,dw = \dfrac{2^3\,\Gamma(3)}{2^{5/2}\Gamma(5/2)} = \dfrac{8\sqrt2}{3\sqrt\pi}$, the same value.

### Check it by computer
```python
from math import gamma, sqrt, pi
ER = sqrt(2) * gamma(3) / gamma(2.5)
print(1 / ER, sqrt(9 * pi / 128))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Chi distribution](https://en.wikipedia.org/wiki/Chi_distribution)

## Q22 | mcq | Testing of hypotheses · UMP test for the Laplace scale | d | m=2 neg=0.67 part=A
$X_1, \dots, X_n$ is a sample from $f(x;\theta) = \dfrac{1}{2\theta}e^{-|x|/\theta}$, $x \in \mathbb{R}$, $\theta > 0$. The UMP level-$\alpha$ test of $H_0: \theta = 2$ against $H_1: \theta > 2$ ($0 < \alpha < 1$) has critical region
- $\left\{2\sum|x_i| < \chi^2_{2n, 1-\alpha}\right\}$
- $\left\{2\sum|x_i| > \chi^2_{2n, \alpha}\right\}$
- $\left\{\sum|x_i| < \chi^2_{2n, 1-\alpha}\right\}$
- $\left\{\sum|x_i| > \chi^2_{2n, \alpha}\right\}$

### Method 1: Shortcut, monotone likelihood ratio in $T = \sum|X_i|$, and $2T/\theta \sim \chi^2_{2n}$
1. The likelihood is $(2\theta)^{-n}e^{-T/\theta}$, increasing in $T$ for larger $\theta$, so the UMP test for $\theta > 2$ rejects for large $T$.
2. Each $|X_i|$ is exponential with mean $\theta$, so $2T/\theta \sim \chi^2_{2n}$. At $\theta = 2$ this is just $T \sim \chi^2_{2n}$.
3. Size $\alpha$: reject when $T > \chi^2_{2n,\alpha}$, the upper $\alpha$ point. **Answer (d).**
4. (a) and (c) reject for small $T$, which suits $\theta < 2$. (b) uses $2T$, which under $H_0$ is $2\chi^2_{2n}$, so its size is not $\alpha$.

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [Laplace distribution](https://en.wikipedia.org/wiki/Laplace_distribution)

## Q23 | mcq | Probability · lognormal moments | a | m=2 neg=0.67 part=A
$(X, Y) \sim N_2(0, 0, 1, 1, 0.25)$. The correlation coefficient between $e^X$ and $e^{2Y}$ is
- $\dfrac{e^3 - e^{5/2}}{\left(e^5(e-1)(e^4-1)\right)^{1/2}}$
- $\dfrac{e^3 - e^{5/2}}{\left(e^4(e-1)(e^8-1)\right)^{1/2}}$
- $\dfrac{e^2 - e^{5/2}}{\left(e^5(e-1)(e^4-1)\right)^{1/2}}$
- $\dfrac{e^{3/2} - e^{5/2}}{\left(e^5(e^2-1)(e^4-1)\right)^{1/2}}$

### Method 1: Shortcut, $E(e^{U}) = e^{\mathrm{Var}(U)/2}$ for centred normal $U$
1. $X + 2Y$ is normal with variance $1 + 4 + 2\cdot2\cdot0.25 = 6$, so $E(e^{X+2Y}) = e^3$.
2. $E(e^X) = e^{1/2}$ and $E(e^{2Y}) = e^2$, so $\mathrm{Cov} = e^3 - e^{5/2}$.
3. $\mathrm{Var}(e^X) = E(e^{2X}) - (Ee^X)^2 = e^2 - e = e(e-1)$ and $\mathrm{Var}(e^{2Y}) = E(e^{4Y}) - (E e^{2Y})^2 = e^8 - e^4 = e^4(e^4 - 1)$.
4. The product of variances is $e^5(e-1)(e^4-1)$, giving option (a). **Answer (a).**
5. (b) mixes up the variance of $e^{2Y}$; (c) and (d) get $E(e^{X+2Y})$ wrong.

### Check it by computer
```python
import numpy as np
# exact moments by Gauss-Hermite quadrature: X = Z1, Y = 0.25 Z1 + sqrt(1 - 0.0625) Z2
z, w = np.polynomial.hermite_e.hermegauss(80)
w = w / w.sum()
Z1, Z2 = np.meshgrid(z, z); W = np.outer(w, w)
X, Y = Z1, 0.25*Z1 + np.sqrt(1 - 0.0625)*Z2
E = lambda f: (W * f).sum()
U, V = np.exp(X), np.exp(2*Y)
corr = (E(U*V) - E(U)*E(V)) / np.sqrt((E(U*U) - E(U)**2) * (E(V*V) - E(V)**2))
e = np.e
print(corr, (e**3 - e**2.5) / np.sqrt(e**5 * (e - 1) * (e**4 - 1)))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Log-normal distribution](https://en.wikipedia.org/wiki/Log-normal_distribution)

## Q24 | mcq | Large-sample theory · CLT with Slutsky | c | m=2 neg=0.67 part=A
$X_1, X_2, \dots$ are i.i.d. $U(-1, 1)$ and $Y_n = \sqrt{3n}\,\dfrac{\sum_{i=1}^n X_i}{\sum_{i=1}^n X_i^4}$. As $n \to \infty$, $Y_n$ converges in distribution to
- an $N(0, 1)$ random variable
- a random variable degenerate at 0
- an $N(0, 25)$ random variable
- an $N(0, 0.04)$ random variable

### Method 1: Shortcut, split into a CLT part and an LLN part
1. Write $Y_n = \sqrt3\cdot\dfrac{\frac{1}{\sqrt n}\sum X_i}{\frac1n\sum X_i^4}$.
2. $E(X) = 0$ and $\mathrm{Var}(X) = \frac13$, so the numerator tends to $N(0, \frac13)$ and $\sqrt3$ times it to $N(0,1)$.
3. $E(X^4) = \frac15$, so the denominator tends to $\frac15$ in probability.
4. By Slutsky, $Y_n \to 5\,N(0,1) = N(0, 25)$. **Answer (c).**
5. $N(0, 0.04)$ divides by 5 instead of multiplying; $N(0,1)$ forgets the denominator altogether.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(4)
n = 2000
X = rng.uniform(-1, 1, size=(5000, n))
Y = np.sqrt(3*n) * X.sum(1) / (X**4).sum(1)
print(Y.var())  # close to 25
```

### Sources
- [Lesson: Central limit theorem](/lessons/central-limit-theorem)
- [Slutsky's theorem](https://en.wikipedia.org/wiki/Slutsky%27s_theorem)

## Q25 | mcq | Probability · bivariate normal expectations | a | m=2 neg=0.67 part=A
$(X, Y) \sim N_2(0, 0, 1, 1, 0.5)$. Find $E\left(e^{-XY}\right)$.
- $\frac{2}{\sqrt5}$
- $\frac{2}{\sqrt3}$
- $\frac{1}{\sqrt2}$
- $\frac12$

### Method 1: Shortcut, condition on $X$
1. Given $X = x$, $Y \sim N(0.5x, 0.75)$, so $E(e^{-xY} \mid X = x) = e^{-0.5x^2 + 0.375x^2} = e^{-x^2/8}$.
2. For $X \sim N(0,1)$, $E(e^{-X^2/8}) = (1 + \frac{2}{8})^{-1/2} = (1.25)^{-1/2}$, using $E(e^{-tX^2}) = (1 + 2t)^{-1/2}$.
3. $(1.25)^{-1/2} = \sqrt{\frac45} = \frac{2}{\sqrt5} \approx 0.894$. **Answer (a).**
4. The general formula is $E(e^{tXY}) = \left((1 - \rho t)^2 - t^2\right)^{-1/2}$; with $t = -1$, $\rho = 0.5$ it gives the same $1.25^{-1/2}$.

### Check it by computer
```python
from scipy.integrate import dblquad
import numpy as np
r = 0.5
pdf = lambda y, x: np.exp(-(x*x - 2*r*x*y + y*y) / (2*(1 - r*r))) / (2*np.pi*np.sqrt(1 - r*r))
val = dblquad(lambda y, x: np.exp(-x*y) * pdf(y, x), -12, 12, -12, 12)[0]
print(val, 2/np.sqrt(5))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Multivariate normal: conditional distributions](https://en.wikipedia.org/wiki/Multivariate_normal_distribution#Conditional_distributions)

## Q26 | mcq | Estimation · sufficiency and ancillarity | d | m=2 neg=0.67 part=A
$(X_i, Y_i)$, $i = 1, \dots, n$, is a random sample from $N_2(0, 0, 1, 1, \rho)$ with $\rho$ unknown. Which statement is NOT correct?
- $\left(\sum X_i^2, \sum Y_i^2, \sum X_iY_i\right)$ is sufficient for $\rho$
- $\left(\sum X_i^2, \sum Y_i^2, \sum X_iY_i\right)$ is not minimal sufficient for $\rho$
- $\sum X_i^2$ is ancillary for $\rho$
- $\left(\sum X_i^2, \sum Y_i^2\right)$ is ancillary for $\rho$

### Method 1: Shortcut, read the exponent, then test the joint law of $X^2$ and $Y^2$
1. The joint density is proportional to $(1-\rho^2)^{-n/2}\exp\left(-\dfrac{\sum X_i^2 + \sum Y_i^2 - 2\rho\sum X_iY_i}{2(1-\rho^2)}\right)$.
2. So $\left(\sum X_i^2 + \sum Y_i^2,\ \sum X_iY_i\right)$ is sufficient and in fact minimal sufficient. The triple is sufficient (a) but carries more than needed, so it is not minimal (b). Both are correct.
3. $\sum X_i^2 \sim \chi^2_n$ whatever $\rho$ is: (c) is correct.
4. But $\mathrm{Cov}(X_i^2, Y_i^2) = 2\rho^2$ depends on $\rho$, so the joint law of $\left(\sum X_i^2, \sum Y_i^2\right)$ depends on $\rho$: it is not ancillary. **Answer (d).**
5. The trap: each coordinate alone is ancillary, but a pair of ancillary statistics need not be ancillary together.

### Sources
- [Lesson: Estimation and MLE](/lessons/estimation-mle)
- [Ancillary statistic](https://en.wikipedia.org/wiki/Ancillary_statistic)

## Q27 | mcq | Estimation · UMVUE in a multinomial | c | m=2 neg=0.67 part=A
$(Y_1, Y_2, Y_3)$ has pmf $\dfrac{n!}{y_1!\,y_2!\,y_3!}\,p^{y_1}(2p)^{y_2}(1 - 3p)^{y_3}$ for non-negative integers with $y_1 + y_2 + y_3 = n$, where $0 \le p \le \frac13$ (and $0^0 = 1$). If $\hat p$ is the MLE of $p$, which is true?
- $E(\hat p) > p$
- $\hat p$ is unbiased but not the UMVUE of $p$
- $\hat p$ is the UMVUE of $p$
- $E(\hat p) < p$

### Method 1: Shortcut, everything depends on $T = Y_1 + Y_2$
1. The likelihood is $2^{y_2}\,p^{T}(1 - 3p)^{n - T}$ with $T = y_1 + y_2$; it is maximised at $3p = T/n$, so $\hat p = \dfrac{T}{3n}$ (inside $[0, \frac13]$ automatically).
2. $T \sim \text{Bin}(n, 3p)$, so $E(\hat p) = \dfrac{3np}{3n} = p$: unbiased, ruling out (a) and (d).
3. $T$ is a complete sufficient statistic (binomial family), and $\hat p$ is an unbiased function of it, so by Lehmann–Scheffé it is the UMVUE. **Answer (c).**

### Sources
- [Lesson: Estimation and MLE](/lessons/estimation-mle)
- [Lehmann–Scheffé theorem](https://en.wikipedia.org/wiki/Lehmann%E2%80%93Scheff%C3%A9_theorem)

## Q28 | mcq | Sampling distributions · Student's t | b | m=2 neg=0.67 part=A
$X_1, \dots, X_n$ ($n > 3$) are i.i.d. $N(0,1)$, $\bar X$ is the sample mean and $S^2 = \frac{1}{n-1}\sum(X_i - \bar X)^2$. Find $\mathrm{Var}(\bar X / S)$.
- $\dfrac{n-3}{n(n-1)}$
- $\dfrac{n-1}{n(n-3)}$
- $\dfrac{n-1}{n(n-2)}$
- $\dfrac{n-2}{n(n-1)}$

### Method 1: Shortcut, $\sqrt n\,\bar X/S \sim t_{n-1}$
1. With $\mu = 0$ and $\sigma = 1$, $T = \sqrt n\,\bar X / S$ has the $t_{n-1}$ distribution.
2. $\mathrm{Var}(t_\nu) = \dfrac{\nu}{\nu - 2}$, so $\mathrm{Var}(T) = \dfrac{n-1}{n-3}$ (finite since $n > 3$).
3. $\mathrm{Var}(\bar X/S) = \dfrac1n\cdot\dfrac{n-1}{n-3}$. **Answer (b).**
4. (a) turns the fraction upside down; (c) uses $\nu - 1$ in place of $\nu - 2$.

### Check it by computer
```python
from scipy.stats import t
n = 8
print(t(n - 1).var() / n, (n - 1) / (n * (n - 3)))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Student's t-distribution](https://en.wikipedia.org/wiki/Student%27s_t-distribution)

## Q29 | mcq | Probability · Poisson approximation | d | m=2 neg=0.67 part=A
$(X_i, Y_i)$, $i = 1, \dots, 200$, are i.i.d. and uniform on the disc $x^2 + y^2 \le 25$ (density $\frac{1}{25\pi}$ there). $M$ counts the $i$ with $X_i^2 + Y_i^2 \le 0.25$. $P(M \ge 1)$ is closest to
- $\Phi(0.5)$
- $1 - e^{-1}$
- $\Phi(3)$
- $1 - e^{-2}$

### Method 1: Shortcut, ratio of areas, then Poisson
1. Each point falls in the small disc (radius 0.5) with probability $\dfrac{\pi(0.25)}{25\pi} = 0.01$.
2. $M \sim \text{Bin}(200, 0.01)$, close to Poisson with mean 2.
3. $P(M \ge 1) = 1 - (0.99)^{200} \approx 0.866 \approx 1 - e^{-2} = 0.865$. **Answer (d).**
4. $\Phi(0.5) \approx 0.69$, $1 - e^{-1} \approx 0.63$ (mean 1), $\Phi(3) \approx 0.999$: all far off.

### Check it by computer
```python
from math import exp
print(1 - 0.99**200, 1 - exp(-2))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Poisson limit theorem](https://en.wikipedia.org/wiki/Poisson_limit_theorem)

## Q30 | mcq | Large-sample theory · convergence to a constant | c | m=2 neg=0.67 part=A
$X_n \sim \text{Bin}(n, p_n)$ with $p_n \in (0, 1)$. Which condition implies that $X_n$ converges in distribution to 0?
- $\lim p_n = 0$
- $\lim P(X_n = k) = 0$ for each $k \in \mathbb{N}$
- $\lim E(X_n) = 0$
- $\sup_n \mathrm{Var}(X_n) < \infty$

### Method 1: Shortcut, Markov's inequality
1. $X_n \ge 0$, so $P(X_n \ge 1) \le E(X_n) = np_n$. If $np_n \to 0$ then $P(X_n = 0) \to 1$: $X_n \to 0$. **Answer (c).**
2. (a) fails: $p_n = 2/n$ gives $X_n \to$ Poisson(2), not 0.
3. (b) fails: $p_n = \frac12$ makes every $P(X_n = k) \to 0$ while $X_n \to \infty$; the condition is silent about $k = 0$.
4. (d) fails: $p_n = 2/n$ again has variance below 2 for every $n$.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Markov's inequality](https://en.wikipedia.org/wiki/Markov%27s_inequality)

## Q31 | msq | Real analysis · recursive sequences | a;c | m=2 part=B
$x_1 = -10$ and $x_n = \frac23\left(x_{n-1} + \dfrac{2}{x_{n-1}}\right)$ for $n \ge 2$. Which statements are correct?
- $\{x_n\}$ converges
- $\{x_n\}$ diverges
- $x_{2025} - x_{2024}$ is positive
- $x_{2025} - x_{2024}$ is negative

### Method 1: Shortcut, find the fixed point and show the sequence climbs to it
1. A limit $L$ must satisfy $L = \frac23(L + \frac2L)$, that is $L^2 = 4$. Starting negative, the terms stay negative, so the candidate is $L = -2$.
2. Let $g(x) = \frac23 x + \frac{4}{3x}$. Then $g(x) - x = \dfrac{4 - x^2}{3x} > 0$ for $x < -2$: each step moves right.
3. Also $g(x) + 2 = \dfrac{2(x+1)(x+2)}{3x} < 0$ for $x < -2$: the step never overshoots $-2$.
4. So $x_n$ is increasing and bounded above by $-2$: it converges (to $-2$), and every difference $x_{n+1} - x_n$ is positive. **Answer (a), (c).**
5. The first steps: $-10, -6.8, -4.73, -3.43, -2.68, \dots$, closing in on $-2$.

### Check it by computer
```python
x = -10.0
xs = [x]
for n in range(2, 2026):
    x = 2/3 * (x + 2/x)
    xs.append(x)
print(xs[:5], xs[-1], xs[2024] - xs[2023] >= 0)
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Monotone convergence theorem](https://en.wikipedia.org/wiki/Monotone_convergence_theorem)

## Q32 | msq | Linear algebra · consistency of linear systems | c | m=2 part=B
For real $a, b$ consider $x + y + 3z = 5$, $ax - y + 4z = 11$, $2x + by + z = 3$. Which statements are correct?
- The system has a unique solution for only finitely many pairs $(a, b)$
- The system has no solution for only finitely many pairs $(a, b)$
- The system has infinitely many solutions for only finitely many pairs $(a, b)$
- For $a = b = 1$ the system has no solution

### Method 1: Shortcut, the determinant and Cramer's numerators
1. $\det A = 3ab - a - 4b + 13$. It is non-zero for all pairs off a curve, so a unique solution holds for infinitely many pairs: (a) is wrong. At $a = b = 1$, $\det A = 11 \ne 0$: unique solution, so (d) is wrong.
2. Rows 1 and 3 of $A$ are never parallel, so the rank of $A$ is at least 2. Infinitely many solutions need $\det A = 0$ and all three Cramer numerators zero.
3. Replacing columns by $(5, 11, 3)^T$ gives numerators $13b + 5$, $4a - 27$ and $5ab - 3a - 11b + 29$. These vanish together only at $a = \frac{27}{4}$, $b = -\frac{5}{13}$, where $\det A = 0$ as well. So exactly one pair gives infinitely many solutions: (c) is correct. **Answer (c).**
4. Every other point on the curve $\det A = 0$ (infinitely many pairs) gives no solution, so (b) is wrong.

### Check it by computer
```python
import sympy as sp
a, b = sp.symbols('a b')
A = sp.Matrix([[1, 1, 3], [a, -1, 4], [2, b, 1]]); c = sp.Matrix([5, 11, 3])
def swap(j):
    B = A.copy(); B[:, j] = c
    return B.det()
dets = [A.det()] + [swap(j) for j in range(3)]
dets = [sp.expand(d) for d in dets]
print(dets, sp.solve(dets, [a, b], dict=True))
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Rouché–Capelli theorem](https://en.wikipedia.org/wiki/Rouch%C3%A9%E2%80%93Capelli_theorem)

## Q33 | msq | Real analysis · derivatives at infinity | d | m=2 part=B
$f:(0,\infty)\to(0,\infty)$ is continuously differentiable and $\lim_{x\to\infty} f(x) = 0$. Which statements must be correct?
- $\lim_{x\to\infty} f'(x)$ exists and equals 0
- $\limsup_{x\to\infty} f'(x) = 0$
- $\liminf_{x\to\infty} f'(x) = 0$
- $\liminf_{x\to\infty} |f'(x)| = 0$

### Method 1: Shortcut, a mean value argument for (d), a wiggly example against the rest
1. (d): if $|f'(x)| \ge c > 0$ for all large $x$, then $f'$ keeps one sign (it is continuous), and the mean value theorem makes $f$ change by at least $c$ on every unit interval. That contradicts $f \to 0$. So (d) holds.
2. Against (a), (b), (c): take $f(x) = \dfrac{2 + \sin(x^3)}{x}$. It is positive and tends to 0, but $f'(x) = 3x\cos(x^3) - \dfrac{2 + \sin(x^3)}{x^2}$ swings between about $+3x$ and $-3x$.
3. So $\limsup f' = +\infty$ and $\liminf f' = -\infty$, and $\lim f'$ does not exist. **Answer (d).**

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Mean value theorem](https://en.wikipedia.org/wiki/Mean_value_theorem)

## Q34 | msq | Probability · multinomial MGF | a;c;d | m=2 part=B
$(X, Y)$ has joint MGF $M(s, t) = \left(\frac14 + \frac12 e^s + \frac14 e^t\right)^2$ for all real $s, t$. Which are correct?
- $E(X) = 1$
- $E(Y^2) = \frac38$
- $\mathrm{Cov}(X, Y) = -\frac14$
- $\mathrm{Var}(X) = \frac12$

### Method 1: Shortcut, recognise a multinomial with $n = 2$
1. The MGF is that of a multinomial with 2 trials and cell probabilities $\frac14$ (neither), $\frac12$ (counted by $X$), $\frac14$ (counted by $Y$).
2. $E(X) = 2\cdot\frac12 = 1$ (a correct) and $\mathrm{Var}(X) = 2\cdot\frac12\cdot\frac12 = \frac12$ (d correct).
3. $\mathrm{Cov}(X, Y) = -n p_X p_Y = -2\cdot\frac12\cdot\frac14 = -\frac14$ (c correct).
4. $E(Y^2) = \mathrm{Var}(Y) + (EY)^2 = 2\cdot\frac14\cdot\frac34 + \frac14 = \frac58$, not $\frac38$; $\frac38$ is just the variance. **Answer (a), (c), (d).**

### Check it by computer
```python
import sympy as sp
s, t = sp.symbols('s t')
M = (sp.Rational(1, 4) + sp.exp(s)/2 + sp.exp(t)/4)**2
d = lambda e: sp.simplify(e.subs({s: 0, t: 0}))
EX, EY = d(sp.diff(M, s)), d(sp.diff(M, t))
print(EX, d(sp.diff(M, t, 2)), d(sp.diff(M, s, t)) - EX*EY, d(sp.diff(M, s, 2)) - EX**2)
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Multinomial distribution](https://en.wikipedia.org/wiki/Multinomial_distribution)

## Q35 | msq | Probability · joint densities | a;d | m=2 part=B
$(X, Y)$ has density $f(x, y) = c(x + y)$ for $0 \le x, y \le 1$ and 0 otherwise. Which are correct?
- $c = 1$
- $X$ and $Y$ are independent
- the density of $X$ is $2x$ on $[0, 1]$
- $X + Y$ has a probability density function

### Method 1: Shortcut, integrate once
1. $\int_0^1\int_0^1 (x + y)\,dx\,dy = \frac12 + \frac12 = 1$, so $c = 1$: (a) correct.
2. The marginal of $X$ is $\int_0^1 (x + y)\,dy = x + \frac12$, not $2x$: (c) wrong.
3. $f(x, y) = x + y$ is not $(x + \frac12)(y + \frac12)$, so they are not independent: (b) wrong.
4. $(X, Y)$ has a joint density, so any smooth non-degenerate function such as $X + Y$ has a density too: (d) correct. **Answer (a), (d).**

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Joint probability distribution](https://en.wikipedia.org/wiki/Joint_probability_distribution)

## Q36 | msq | Sampling distributions · t and F from normal samples | a;b;c | m=2 part=B
$X_1, \dots, X_{20}$ is a random sample from $N(\mu, \sigma^2)$. Let $P = \frac{1}{10}\sum_{i=1}^{10} X_i$ and $Q = \frac19\sum_{i=1}^{10}(X_i - P)^2$ (both use only the first ten). Which are correct?
- $\dfrac{X_{11} + P - X_{12} - X_{20}}{\sqrt Q} \sim \sqrt{\dfrac{31}{10}}\;t_9$
- $\dfrac{P - X_{15}}{\sqrt{9Q + (X_{18} - \mu)^2}} \sim \dfrac{\sqrt{11}}{10}\;t_{10}$
- $\dfrac{(X_{12} - X_{20})^2}{Q} \sim 2\,F_{1,9}$
- $\dfrac{P - X_{14}}{\sqrt Q} \sim \dfrac{\sqrt{11}}{10}\;t_9$

### Method 1: Shortcut, normal numerator over an independent chi-square, then match constants
1. $P$, $Q$ come from $X_1, \dots, X_{10}$; $9Q/\sigma^2 \sim \chi^2_9$ is independent of $P$ and of every $X_j$ with $j \ge 11$.
2. (a): the numerator has mean $\mu + \mu - \mu - \mu = 0$ and variance $\sigma^2(1 + \frac1{10} + 1 + 1) = \frac{31}{10}\sigma^2$. Dividing by $\sqrt Q$ gives $\sqrt{\frac{31}{10}}\,t_9$. Correct.
3. (b): $P - X_{15} \sim N(0, \frac{11}{10}\sigma^2)$, and $\frac{9Q + (X_{18} - \mu)^2}{\sigma^2} \sim \chi^2_{10}$. So the ratio is $\sqrt{\frac{11}{10}}\,\dfrac{Z}{\sqrt{\chi^2_{10}}} = \sqrt{\frac{11}{10}}\cdot\dfrac{t_{10}}{\sqrt{10}} = \dfrac{\sqrt{11}}{10}t_{10}$. Correct.
4. (c): $\frac{(X_{12} - X_{20})^2}{2\sigma^2} \sim \chi^2_1$ and $Q/\sigma^2 \sim \chi^2_9/9$, so the ratio is $2F_{1,9}$. Correct.
5. (d): $P - X_{14} \sim N(0, \frac{11}{10}\sigma^2)$, so the ratio is $\sqrt{\frac{11}{10}}\,t_9$, not $\frac{\sqrt{11}}{10}t_9$; the extra $\sqrt{10}$ belongs only when the denominator is an unscaled chi-square, as in (b). **Answer (a), (b), (c).**

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(5)
X = rng.normal(3, 2, size=(400000, 20)); mu = 3
P = X[:, :10].mean(1); Q = X[:, :10].var(1, ddof=1)
B = (P - X[:, 14]) / np.sqrt(9*Q + (X[:, 17] - mu)**2)
D = (P - X[:, 13]) / np.sqrt(Q)
print(B.var(), 11/100 * 10/8)   # Var of (sqrt(11)/10) t10
print(D.var(), 11/10 * 9/7)     # Var of sqrt(11/10) t9, not 11/100 * 9/7
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Student's t-distribution](https://en.wikipedia.org/wiki/Student%27s_t-distribution)

## Q37 | msq | Estimation · consistency and completeness | a;b;d | m=2 part=B
$X_1, \dots, X_n$ ($n > 1$) is a sample from $N(\theta, \theta)$ (mean and variance both $\theta > 0$). Let $T_n = \frac1n\sum X_i$ and $S_n^2 = \frac1n\sum(X_i - T_n)^2$. Which are correct?
- $T_n S_n^2$ is consistent for $\theta^2$
- $T_n^4 S_n^{-4}$ is consistent for $\theta^2$
- $\left(\sum X_i, \sum X_i^2\right)$ is a complete statistic
- $\sum X_i^2$ is a complete sufficient statistic for $\theta$

### Method 1: Shortcut, both $T_n$ and $S_n^2$ tend to $\theta$
1. By the law of large numbers $T_n \to \theta$ and $S_n^2 \to \theta$ in probability. Continuous functions carry this over.
2. (a): $T_nS_n^2 \to \theta\cdot\theta = \theta^2$. (b): $T_n^4/S_n^4 \to \theta^4/\theta^2 = \theta^2$. Both correct.
3. The density is proportional to $\theta^{-1/2}\exp\left(-\dfrac{x^2}{2\theta} + x - \dfrac\theta2\right)$; the $x$ term does not involve $\theta$, so the family is a one-parameter exponential family in $\sum X_i^2$. That statistic is complete and sufficient: (d) correct.
4. (c) fails: $E\left(T_n - \frac{n}{n-1}S_n^2\right) = \theta - \theta = 0$ for every $\theta$, yet this function of $\left(\sum X_i, \sum X_i^2\right)$ is not 0. **Answer (a), (b), (d).**

### Sources
- [Lesson: Estimation and MLE](/lessons/estimation-mle)
- [Completeness (statistics)](https://en.wikipedia.org/wiki/Completeness_(statistics))

## Q38 | msq | Estimation · sufficient statistics | a;b;d | m=2 part=B
$X_1, \dots, X_n$ ($n > 1$) is a sample from $f(x;\theta) = \theta x^{\theta - 1}$ on $(0, 1)$, $\theta > 0$. Which are sufficient for $\theta$?
- $(X_1, \dots, X_n)$
- $(X_{(1)}, \dots, X_{(n)})$, the order statistics
- $\sum X_i$
- $\prod X_i$

### Method 1: Shortcut, factorisation
1. The likelihood is $\theta^n\left(\prod x_i\right)^{\theta - 1}$, so $\prod X_i$ is sufficient (indeed minimal sufficient): (d).
2. The whole sample is always sufficient: (a). The order statistics determine $\prod X_i$, so they are sufficient too: (b).
3. $\sum X_i$ does not determine $\prod X_i$ (for $n = 2$, the samples $(0.5, 0.5)$ and $(0.2, 0.8)$ have equal sums but different products, and the likelihood ratio between them depends on $\theta$). **Answer (a), (b), (d).**

### Sources
- [Lesson: Estimation and MLE](/lessons/estimation-mle)
- [Sufficient statistic](https://en.wikipedia.org/wiki/Sufficient_statistic)

## Q39 | msq | Regression · least squares with a balanced design | a;b;c | m=2 part=B
$Y_i = \beta_0 + \beta_1 x_i + \varepsilon_i$ with $x_i = (-1)^i$, $i = 1, \dots, 20$; the errors are uncorrelated with mean 0 and variance $\sigma^2 > 0$. $\hat\beta_0, \hat\beta_1$ are the least squares estimators and $\hat Y_i = \hat\beta_0 + \hat\beta_1 x_i$. Which are correct?
- $\mathrm{Cov}(\hat\beta_0, \hat\beta_1) = 0$
- $\mathrm{Var}(\hat\beta_0) = \mathrm{Var}(\hat\beta_1)$
- $\mathrm{Var}(\hat\beta_0) = \mathrm{Cov}(\hat Y_i, \hat\beta_0)$ for every $i$
- $\mathrm{Var}(\hat\beta_1) = \mathrm{Cov}(\hat Y_i, \hat\beta_1)$ for every $i$

### Method 1: Shortcut, $\bar x = 0$ and $\sum x_i^2 = 20$
1. $\bar x = 0$ (ten $+1$'s and ten $-1$'s) and $S_{xx} = 20$. So $\hat\beta_0 = \bar Y$ and $\hat\beta_1 = \frac{1}{20}\sum x_iY_i$.
2. $\mathrm{Cov}(\hat\beta_0, \hat\beta_1) = -\bar x\sigma^2/S_{xx} = 0$: (a) correct. $\mathrm{Var}(\hat\beta_0) = \sigma^2/20 = \sigma^2/S_{xx} = \mathrm{Var}(\hat\beta_1)$: (b) correct.
3. $\mathrm{Cov}(\hat Y_i, \hat\beta_0) = \mathrm{Var}(\hat\beta_0) + x_i\,\mathrm{Cov}(\hat\beta_1, \hat\beta_0) = \mathrm{Var}(\hat\beta_0)$: (c) correct.
4. $\mathrm{Cov}(\hat Y_i, \hat\beta_1) = x_i\,\mathrm{Var}(\hat\beta_1) = \pm\mathrm{Var}(\hat\beta_1)$, negative for odd $i$: (d) wrong. **Answer (a), (b), (c).**

### Sources
- [Lesson: Linear regression](/lessons/linear-regression)
- [Simple linear regression](https://en.wikipedia.org/wiki/Simple_linear_regression)

## Q40 | msq | Estimation · geometric distribution | a;c;d | m=2 part=B
$Y_1, \dots, Y_n$ are i.i.d. with $P(Y = y) = \theta(1-\theta)^y$ for $y = 0, 1, 2, \dots$, $0 < \theta < 1$. Let $\hat\theta$ be the method of moments estimator of $\theta$. Which are correct?
- $\hat\theta$ is also the MLE of $\theta$
- $\hat\theta$ is unbiased for $\theta$
- $\hat\theta$ is consistent for $\theta$
- $1/\hat\theta$ is unbiased for $1/\theta$

### Method 1: Shortcut, $E(Y) = \frac{1-\theta}{\theta}$ gives $\hat\theta = \frac{1}{1 + \bar Y}$
1. Solving $\bar Y = \frac{1-\theta}{\theta}$ gives $\hat\theta = \dfrac{1}{1 + \bar Y}$.
2. The log-likelihood $n\log\theta + n\bar Y\log(1 - \theta)$ is maximised at the same value: (a) correct.
3. $\bar Y \to \frac{1-\theta}{\theta}$, so $\hat\theta \to \theta$: (c) correct.
4. $1/\hat\theta = 1 + \bar Y$ has mean $1 + \frac{1-\theta}{\theta} = \frac1\theta$: (d) correct.
5. $\hat\theta$ is a strictly convex function of $\bar Y$, so by Jensen $E(\hat\theta) > \frac{1}{1 + E\bar Y} = \theta$: biased, (b) wrong. **Answer (a), (c), (d).**

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(6)
theta, n = 0.3, 5
Y = rng.geometric(theta, size=(400000, n)) - 1   # numpy counts trials; shift to failures
th = 1 / (1 + Y.mean(1))
print(th.mean(), (1 / th).mean(), 1 / theta)  # first is above 0.3; second matches 1/theta
```

### Sources
- [Lesson: Estimation and MLE](/lessons/estimation-mle)
- [Geometric distribution](https://en.wikipedia.org/wiki/Geometric_distribution)

## Q41 | num | Linear algebra · rank-one matrices | 46 | m=1 part=C
$A$ is a real $7\times7$ matrix of rank 1 with $\operatorname{tr}(A^2) = 2025$. Its characteristic polynomial is $\sum_{n=0}^{7} a_n x^n$. Find $\sum_{n=0}^7 |a_n|$.

### Method 1: Shortcut, a rank-one matrix has one non-zero eigenvalue, equal to its trace
1. Write $A = uv^T$. Then $A^2 = (v^Tu)\,A = \operatorname{tr}(A)\,A$, so $\operatorname{tr}(A^2) = \operatorname{tr}(A)^2 = 2025$ and $\operatorname{tr}(A) = \pm45$.
2. The eigenvalues are $\operatorname{tr}(A)$ once and 0 six times, so the characteristic polynomial is $x^7 \mp 45x^6$ (up to an overall sign, which does not change absolute values).
3. $\sum|a_n| = 1 + 45 = 46$. **Answer 46.**
4. The trap is to take $\operatorname{tr}(A^2) = 2025$ as the eigenvalue itself and answer 2026.

### Check it by computer
```python
import numpy as np
u = np.array([1., 2, 0, 1, 3, 1, 1]); v = np.array([2., 1, 1, 0, 1, 2, 3])
A = np.outer(u, v); A *= 45 / np.trace(A)
print(np.trace(A @ A), np.abs(np.poly(A)).round(6).sum())
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Characteristic polynomial](https://en.wikipedia.org/wiki/Characteristic_polynomial)

## Q42 | num | Real analysis · radius of convergence | 2.70..2.72 | m=1 part=C
Find the radius of convergence of $\displaystyle\sum_{n=1}^\infty \frac{n!}{n^n}x^n$ (to 2 decimal places).

### Method 1: Shortcut, ratio of coefficients gives $(1 + \frac1n)^n$
1. $\dfrac{a_n}{a_{n+1}} = \dfrac{n!}{n^n}\cdot\dfrac{(n+1)^{n+1}}{(n+1)!} = \left(1 + \dfrac1n\right)^n \to e$.
2. So $R = e \approx 2.72$ (the key accepts 2.70 to 2.72). **Answer 2.72.**
3. Stirling's formula says the same: $n!/n^n \approx \sqrt{2\pi n}\,e^{-n}$, whose $n$-th root tends to $1/e$.

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Radius of convergence](https://en.wikipedia.org/wiki/Radius_of_convergence)

## Q43 | num | Calculus · Taylor expansion of a limit | 0.75 | m=1 part=C
$f(x) = x\sin\left(\dfrac{\pi}{2x}\right)$ for $x > 0$. Find $\displaystyle\lim_{h\to0}\frac{1}{\pi^2h^2}\left[3f(1) - 2f(1+h) - f(1-2h)\right]$ (to 2 decimal places).

### Method 1: Shortcut, expand to second order and keep only $f''(1)$
1. With $f(1 + k) = f(1) + kf'(1) + \frac{k^2}{2}f''(1) + o(k^2)$: the constant terms cancel ($3 - 2 - 1 = 0$) and so do the linear ones ($-2h + 2h = 0$).
2. The quadratic terms give $-2\cdot\frac{h^2}{2}f''(1) - \frac{4h^2}{2}f''(1) = -3h^2 f''(1)$.
3. With $u = \frac{\pi}{2x}$: $f'(x) = \sin u - u\cos u$ and $f''(x) = u\sin u\cdot u'$, where $u' = -\frac{\pi}{2x^2}$. At $x = 1$, $u = \frac\pi2$, so $f''(1) = \frac\pi2\cdot1\cdot\left(-\frac\pi2\right) = -\frac{\pi^2}{4}$.
4. The limit is $\dfrac{-3\cdot(-\pi^2/4)}{\pi^2} = \dfrac34 = 0.75$. **Answer 0.75.**

### Check it by computer
```python
import sympy as sp
x, h = sp.symbols('x h')
f = lambda t: t * sp.sin(sp.pi / (2*t))
print(sp.limit((3*f(1) - 2*f(1 + h) - f(1 - 2*h)) / (sp.pi**2 * h**2), h, 0))
```

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Taylor's theorem](https://en.wikipedia.org/wiki/Taylor%27s_theorem)

## Q44 | num | Estimation · consistency | 0.5 | m=1 part=C
$X_1, X_2, \dots$ are i.i.d. with mean $\mu$ and finite variance $\sigma^2$. For which constant $c$ (free of $n$) is $\dfrac{c}{n}\sum_{i=1}^n (X_{2i} - X_{2i-1})^2$ consistent for $\sigma^2$? (2 decimal places)

### Method 1: Shortcut, the law of large numbers on independent pairs
1. The terms $(X_{2i} - X_{2i-1})^2$ use disjoint pairs, so they are i.i.d.
2. Each has mean $\mathrm{Var}(X_{2i} - X_{2i-1}) = 2\sigma^2$ (the means cancel).
3. By the law of large numbers the average tends to $2\sigma^2$, so $c = \frac12 = 0.50$. **Answer 0.50.**

### Sources
- [Lesson: Estimation and MLE](/lessons/estimation-mle)
- [Law of large numbers](https://en.wikipedia.org/wiki/Law_of_large_numbers)

## Q45 | num | Testing of hypotheses · type I error | 0.10..0.11 | m=1 part=C
$X_1, \dots, X_{10}$ are i.i.d. $U(0, \theta)$. To test $H_0: \theta = 1$ against $H_1: \theta = 0.9$, reject $H_0$ when $X_{(10)} = \max X_i < 0.8$. Find the probability of type I error (2 decimal places).

### Method 1: Shortcut, all ten below 0.8
1. Under $H_0$, $P(\max X_i < 0.8) = 0.8^{10}$.
2. $0.8^{10} \approx 0.107$, so about 0.11 (the key accepts 0.10 to 0.11). **Answer 0.11.**

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [Type I and type II errors](https://en.wikipedia.org/wiki/Type_I_and_type_II_errors)

## Q46 | num | Estimation · MLE in a mixed model | 3.38..3.39 | m=1 part=C
$(X_i, Y_i)$, $i = 1, \dots, 100$, are i.i.d. with $P(X = x, Y = y) = \dfrac{e^{-(1+x)\lambda}\left((1+x)\lambda\right)^y}{y!}\,p^x(1-p)^{1-x}$ for $x \in \{0, 1\}$, $y = 0, 1, 2, \dots$, with $\lambda > 0$, $0 < p < 1$. The data give $\sum X_i = 54$ and $\sum Y_i = 521$. Find the MLE of $\lambda$ (2 decimal places).

### Method 1: Shortcut, Poisson with known exposure
1. Given $X_i$, $Y_i$ is Poisson with mean $(1 + X_i)\lambda$; the $p$ part does not involve $\lambda$.
2. The $\lambda$ part of the log-likelihood is $-\lambda\sum(1 + X_i) + \left(\sum Y_i\right)\log\lambda$, maximised at $\hat\lambda = \dfrac{\sum Y_i}{\sum(1 + X_i)}$.
3. $\hat\lambda = \dfrac{521}{100 + 54} = \dfrac{521}{154} \approx 3.38$. **Answer 3.38.**

### Sources
- [Lesson: Estimation and MLE](/lessons/estimation-mle)
- [Poisson regression: exposure](https://en.wikipedia.org/wiki/Poisson_regression#%22Exposure%22_and_offset)

## Q47 | num | Probability · minimum of Pareto variables | 2 | m=1 part=C
$X$ and $Y$ are i.i.d. with density $\frac{1}{x^2}$ for $x \ge 1$ (0 otherwise), and $Z = \min\{X, Y\}$. Find $E(Z)$.

### Method 1: Shortcut, tail of the minimum
1. $P(X > z) = \frac1z$ for $z \ge 1$, so $P(Z > z) = \frac{1}{z^2}$.
2. $E(Z) = 1 + \int_1^\infty P(Z > z)\,dz = 1 + 1 = 2$. **Answer 2.**
3. Note that $E(X)$ itself is infinite; the minimum tames the tail.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Pareto distribution](https://en.wikipedia.org/wiki/Pareto_distribution)

## Q48 | num | Probability · triple integrals | 0.2 | m=1 part=C
$(X, Y, Z)$ has density $f(x, y, z) = \dfrac{1}{xy}$ for $0 < z < y < x < 1$ and 0 otherwise. Find $P(X > 5Y)$ (2 decimal places).

### Method 1: Shortcut, peel off one variable at a time
1. Integrating out $z$ over $(0, y)$ gives the density of $(X, Y)$: $\frac{1}{x}$ on $0 < y < x < 1$. So $X \sim U(0,1)$ and, given $X = x$, $Y \sim U(0, x)$.
2. $P(Y < X/5 \mid X = x) = \frac15$ for every $x$.
3. So $P(X > 5Y) = 0.20$. **Answer 0.20.**

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(7)
X = rng.random(10**6); Y = X * rng.random(10**6)
print(np.mean(X > 5*Y))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Conditional probability distribution](https://en.wikipedia.org/wiki/Conditional_probability_distribution)

## Q49 | num | Probability · sum of uniforms | 18 | m=1 part=C
$U_1, U_2$ are i.i.d. $U(0,1)$, and $X \sim \text{Bin}(2, 0.5)$ is independent of them. Find $36\,P(U_1 + U_2 > X)$.

### Method 1: Shortcut, condition on $X$
1. $X = 0$ (prob. $\frac14$): $U_1 + U_2 > 0$ always.
2. $X = 1$ (prob. $\frac12$): $P(U_1 + U_2 > 1) = \frac12$ by symmetry.
3. $X = 2$ (prob. $\frac14$): $U_1 + U_2 > 2$ never.
4. Total $\frac14 + \frac14 = \frac12$, and $36\cdot\frac12 = 18$. **Answer 18.**

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Law of total probability](https://en.wikipedia.org/wiki/Law_of_total_probability)

## Q50 | num | Probability · counting pairs | 0.23..0.25 | m=1 part=C
A drawer holds 5 pairs of shoes, all of different sizes. Five shoes are drawn at random. Find the probability that exactly two complete pairs are among them (2 decimal places).

### Method 1: Shortcut, choose the pairs, then one odd shoe
1. All $\binom{10}{5} = 252$ choices are equally likely.
2. Pick the 2 complete pairs: $\binom52 = 10$ ways. The fifth shoe must come from the other 6 shoes (any of them leaves no third pair): 6 ways.
3. Probability $= \dfrac{60}{252} \approx 0.24$. **Answer 0.24.**

### Check it by computer
```python
from itertools import combinations
shoes = [(p, s) for p in range(5) for s in range(2)]
good = sum(1 for c in combinations(shoes, 5) if sum(1 for p in range(5) if (p, 0) in c and (p, 1) in c) == 2)
print(good, good / 252)
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Combination](https://en.wikipedia.org/wiki/Combination)

## Q51 | num | Calculus · nearest point on a circle | 1.54..1.56 | m=2 part=C
$C$ is the circle $x^2 + y^2 = 12$, and $(a, b) \in C$ is the point of $C$ closest to $(1, 2)$. Find $b - a$ (2 decimal places).

### Method 1: Shortcut, the nearest point lies on the ray from the centre
1. The closest point of a circle centred at the origin to an outside or inside point $P$ lies on the ray from the origin through $P$.
2. So $(a, b) = \sqrt{12}\cdot\dfrac{(1, 2)}{\sqrt5}$, giving $b - a = \sqrt{12}\cdot\dfrac{2 - 1}{\sqrt5} = \sqrt{\dfrac{12}{5}} \approx 1.549$. **Answer 1.55.**

### Method 2: Lagrange multipliers
1. Minimise $(x-1)^2 + (y-2)^2$ subject to $x^2 + y^2 = 12$: $x - 1 = \lambda x$, $y - 2 = \lambda y$, so $y = 2x$.
2. Then $5x^2 = 12$; the nearer point has $x > 0$: $x = \sqrt{12/5}$, $y = 2\sqrt{12/5}$, and $y - x = \sqrt{12/5}$.

### Check it by computer
```python
import numpy as np
t = np.linspace(0, 2*np.pi, 2_000_001)
x, y = np.sqrt(12)*np.cos(t), np.sqrt(12)*np.sin(t)
i = np.argmin((x - 1)**2 + (y - 2)**2)
print(y[i] - x[i], np.sqrt(12/5))
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Lagrange multiplier](https://en.wikipedia.org/wiki/Lagrange_multiplier)

## Q52 | num | Calculus · area between curves | 33.70..33.80 | m=2 part=C
$f(x) = x^3 + 2x^2 - 15x$ and $g(x) = x$. Let $x_0$ be the smallest positive zero of $f$. Find the area enclosed between the graphs of $f$ and $g$ for $x \in [0, x_0]$.

### Method 1: Shortcut, factor, check the sign, integrate
1. $f(x) = x(x + 5)(x - 3)$, so $x_0 = 3$.
2. $f(x) - g(x) = x(x^2 + 2x - 16)$; the quadratic is negative on $[0, 3]$ (its positive root is $-1 + \sqrt{17} \approx 3.12$), so $g$ lies above $f$ throughout.
3. Area $= \int_0^3 (16x - 2x^2 - x^3)\,dx = 72 - 18 - \frac{81}{4} = 33.75$. **Answer 33.75.**
4. A common slip is to integrate $|f|$ alone, forgetting $g$, which gives $\int_0^3 (15x - 2x^2 - x^3)\,dx = 29.25$.

### Check it by computer
```python
from scipy.integrate import quad
print(quad(lambda x: abs(x**3 + 2*x**2 - 15*x - x), 0, 3)[0])
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Area between two curves](https://en.wikipedia.org/wiki/Integral#Areas)

## Q53 | num | Calculus · volume by slices | 1.82..1.84 | m=2 part=C
$V$ is the volume of $\left\{(x, y, z) : x^2 + y^2 + \frac{z^2}{4} \le 1,\ |z| \le 1\right\}$. Find $V/\pi$.

### Method 1: Shortcut, discs stacked along $z$
1. At height $z$ the cross-section is a disc whose radius squared is $1 - \frac{z^2}{4}$, so its area is $\pi\left(1 - \frac{z^2}{4}\right)$.
2. $V = \pi\int_{-1}^{1}\left(1 - \frac{z^2}{4}\right)dz = \pi\left(2 - \frac{1}{6}\right) = \frac{11\pi}{6}$.
3. $V/\pi = \frac{11}{6} \approx 1.83$. **Answer 1.83.**
4. The whole ellipsoid would give $\frac43\cdot 2 = \frac83$; the cut $|z| \le 1$ removes the two caps.

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Solid of revolution: disc method](https://en.wikipedia.org/wiki/Disc_integration)

## Q54 | num | Estimation · method of moments | 20 | m=2 part=C
For $i = 1, \dots, 10$, $X_i \sim N(0, \sigma^2)$ and $Y_i \sim N(0, 3\sigma^2)$, all independent. $D_i$ is the distance between $(X_i, Y_i, 0)$ and $(0, 0, 5)$. If $\sum_{i=1}^{10} D_i^2 = 1050$, find the method of moments estimate of $\sigma^2$.

### Method 1: Shortcut, match the mean of $D^2$
1. $D_i^2 = X_i^2 + Y_i^2 + 25$, so $E(D_i^2) = \sigma^2 + 3\sigma^2 + 25 = 4\sigma^2 + 25$.
2. Set it equal to the sample mean $1050/10 = 105$: $4\sigma^2 = 80$, so $\hat\sigma^2 = 20$. **Answer 20.**

### Sources
- [Lesson: Estimation and MLE](/lessons/estimation-mle)
- [Method of moments](https://en.wikipedia.org/wiki/Method_of_moments_(statistics))

## Q55 | num | Probability · waiting for a pattern | 56 | m=2 part=C
Independent Bernoulli trials have success probability $p = \frac17$. Find the expected number of trials until two successes in a row appear for the first time.

### Method 1: Shortcut, the formula $\frac{1 + p}{p^2}$
1. Let $E$ be the expected wait from scratch and $E_1$ the expected further wait just after a success.
2. $E = 1 + pE_1 + (1-p)E$ and $E_1 = 1 + (1-p)E$ (a failure sends us back to the start).
3. Solving gives $E = \dfrac{1 + p}{p^2} = \dfrac{8/7}{1/49} = 56$. **Answer 56.**
4. Guessing $\frac{1}{p^2} = 49$ ignores that failed attempts overlap.

### Check it by computer
```python
from fractions import Fraction as F
p = F(1, 7)
print((1 + p) / p**2)
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Geometric distribution](https://en.wikipedia.org/wiki/Geometric_distribution)

## Q56 | num | Probability · moments that pin down a distribution | 4 | m=2 part=C
$X$ is a real random variable with $E(X) = 1$, $E(X^2) = 4$ and $E(X^4) = 16$. Find $E(X^3)$.

### Method 1: Shortcut, $\mathrm{Var}(X^2) = 0$
1. $\mathrm{Var}(X^2) = E(X^4) - \left(E(X^2)\right)^2 = 16 - 16 = 0$, so $X^2 = 4$ always: $X$ takes only the values $2$ and $-2$.
2. $E(X) = 2q - 2(1 - q) = 1$ gives $q = P(X = 2) = \frac34$.
3. $E(X^3) = 8\cdot\frac34 - 8\cdot\frac14 = 4$. **Answer 4.**
4. Quicker: $X^3 = X\cdot X^2 = 4X$, so $E(X^3) = 4E(X) = 4$.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Moment (mathematics)](https://en.wikipedia.org/wiki/Moment_(mathematics))

## Q57 | num | Estimation · UMVUE from the minimum | 75 | m=2 part=C
A sample comes from $f(x;\theta) = \dfrac{2\theta^2}{x^3}$ for $x > \theta$ (0 otherwise), $\theta > 0$. The observed values are $15, 11, 10, 17$. Find the UMVUE of $\theta^2$ at these data.

### Method 1: Shortcut, unbias $X_{(1)}^2$
1. $X_{(1)}$ is complete and sufficient. $P(X_{(1)} > t) = (\theta/t)^{2n}$ for $t > \theta$, a Pareto law with index $2n$.
2. $E\left(X_{(1)}^2\right) = \dfrac{2n}{2n - 2}\,\theta^2 = \dfrac{n}{n-1}\theta^2$.
3. So the UMVUE is $\dfrac{n-1}{n}X_{(1)}^2$. With $n = 4$ and $X_{(1)} = 10$: $\frac34\cdot100 = 75$. **Answer 75.**
4. Answering $100$ (the MLE squared) ignores the bias.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(8)
theta, n = 3.0, 4
X = theta / np.sqrt(rng.random((400000, n)))   # inverse cdf: 1 - (theta/x)^2
print(((n - 1) / n * X.min(1)**2).mean(), theta**2)
```

### Sources
- [Lesson: Estimation and MLE](/lessons/estimation-mle)
- [Lehmann–Scheffé theorem](https://en.wikipedia.org/wiki/Lehmann%E2%80%93Scheff%C3%A9_theorem)

## Q58 | num | Probability · conditional expectation | 30 | m=2 part=C
$X$ has density $3x^2$ on $(0, 1)$. Let $\delta = E\left(X \mid X \le \frac12\right)$. Find $80\delta$.

### Method 1: Shortcut, the same shape on $(0, \frac12)$
1. Given $X \le \frac12$, the density is proportional to $x^2$ on $(0, \frac12)$.
2. $\delta = \dfrac{\int_0^{1/2} x^3\,dx}{\int_0^{1/2} x^2\,dx} = \dfrac{1/64}{1/24} = \dfrac38$.
3. $80\delta = 30$. **Answer 30.**
4. In general a density $\propto x^2$ on $(0, a)$ has mean $\frac34a$; here $a = \frac12$.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Conditional expectation](https://en.wikipedia.org/wiki/Conditional_expectation)

## Q59 | num | Order statistics · position of the median | 0.062..0.063 | m=2 part=C
$X_1, \dots, X_7$ are i.i.d. from a continuous distribution with median $\theta$. Find $P\left(X_{(2)} > \theta\right)$ (3 decimal places).

### Method 1: Shortcut, count how many fall below the median
1. Each $X_i$ is below $\theta$ with probability $\frac12$, independently, so the count $K$ below $\theta$ is $\text{Bin}(7, \frac12)$.
2. $X_{(2)} > \theta$ means at most one observation is below $\theta$: $P(K \le 1) = \dfrac{1 + 7}{128} = 0.0625$. **Answer 0.0625.**

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Order statistic](https://en.wikipedia.org/wiki/Order_statistic)

## Q60 | num | Probability · bivariate normal moments | 24 | m=2 part=C
$(X, Y) \sim N_2(3, 0, 4, 1, 0.5)$ (means 3 and 0, variances 4 and 1, correlation 0.5). Find $4\,\mathrm{Cov}(X + Y, Y^3)$.

### Method 1: Shortcut, regress $X$ on $Y$
1. Write $X = 3 + \beta Y + \varepsilon$ with $\beta = \rho\frac{\sigma_X}{\sigma_Y} = 0.5\cdot2 = 1$ and $\varepsilon$ independent of $Y$.
2. Then $\mathrm{Cov}(X, Y^3) = \beta\,\mathrm{Cov}(Y, Y^3) = E(Y^4) = 3$ (since $E(Y) = E(Y^3) = 0$).
3. $\mathrm{Cov}(Y, Y^3) = E(Y^4) = 3$ as well, so $\mathrm{Cov}(X + Y, Y^3) = 6$ and four times it is 24. **Answer 24.**

### Check it by computer
```python
import numpy as np
z, w = np.polynomial.hermite_e.hermegauss(60); w = w / w.sum()
Y, E = np.meshgrid(z, z); W = np.outer(w, w)
X = 3 + Y + np.sqrt(4 - 1) * E          # Var(X) = 1 + 3 = 4, Cov(X, Y) = 1
m = lambda f: (W * f).sum()
print(4 * (m((X + Y) * Y**3) - m(X + Y) * m(Y**3)))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Multivariate normal distribution](https://en.wikipedia.org/wiki/Multivariate_normal_distribution)
