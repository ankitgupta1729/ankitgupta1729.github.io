---
id: tifr-2023-maths
exam: tifr
year: 2023
subject: Mathematics
title: TIFR GS 2023, Mathematics
paper: https://www.tifr.res.in/academics/docs/past_QP/GS2023_QP_MTH.pdf
source: official
status: verified
key: TIFR's published version of the paper on its past question papers page, which highlights the correct option of every Part A question and the correct choice of every Part B statement; every answer here agrees with it.
marking: Part A has multiple-choice questions with four options and one right answer. Part B has true-or-false statements. The marks for each part are set in TIFR's exam instructions for that year, so check the official instructions for the exact scheme.
notes: Questions are restated in our own words; open the official paper for the exact wording. ℕ includes 0. Rings are associative with a 1. Id is the identity matrix and all logarithms are natural. A subset S of a finite group G generates G if no proper subgroup contains S.
---

## A1 | mcq | Real analysis · iterating a function | a
Let $f:\mathbb R\to\mathbb R$, $f(x)=\dfrac{3x^2+1}{x^2+3}$, and let $f^{\circ n}$ be $f$ composed with itself $n$ times. Which statement is correct?
- $\lim_n f^{\circ n}(1/2)=1$ and $\lim_n f^{\circ n}(2)=1$
- $\lim_n f^{\circ n}(1/2)=1$, but $\lim_n f^{\circ n}(2)$ does not exist
- $\lim_n f^{\circ n}(1/2)$ does not exist, but $\lim_n f^{\circ n}(2)=1$
- Neither limit exists

### Method 1: Shortcut, one fixed point and monotone orbits
1. Fixed points: $f(x)=x$ means $x^3+3x=3x^2+1$, that is $(x-1)^3=0$. So $1$ is the only fixed point, and in fact $f(x)-x=-\dfrac{(x-1)^3}{x^2+3}$.
2. Also $f(x)-1=\dfrac{2(x^2-1)}{x^2+3}$, and $f(x)=3-\dfrac8{x^2+3}$ is increasing for $x>0$.
3. Start at $1/2$: for $0<x<1$ we get $x<f(x)<1$. So the orbit increases and stays below $1$; it converges, and the limit must be a fixed point, so it is $1$.
4. Start at $2$: for $x>1$ we get $1<f(x)<x$. The orbit decreases and stays above $1$, so again it tends to $1$. **Answer (a).**
5. Options (b), (c) and (d) all claim some orbit fails to settle, but a bounded monotone sequence always converges.

### Check it by computer
```python
f = lambda x: (3*x*x + 1) / (x*x + 3)
for x in [0.5, 2.0]:
    for _ in range(2000):
        x = f(x)
    print(round(x, 3))  # 0.969 and 1.032: closing in on 1 slowly, as 1 is a triple fixed point
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Fixed-point iteration](https://en.wikipedia.org/wiki/Fixed-point_iteration)

## A2 | mcq | Real analysis · subsequences and series | b
For a real sequence $(a_n)$ consider: (I) $a_n\to0$; (II) there is a sequence of positive integers $(i_n)$ with $\sum_{n\ge1}a_{i_n}$ convergent. Which is correct?
- (I) implies (II), and (II) implies (I)
- (I) implies (II), but (II) does not imply (I)
- (I) does not imply (II), but (II) implies (I)
- Neither implies the other

### Method 1: Shortcut, pick tiny terms; then break (I) on half the indices
1. (I) gives (II): since $a_n\to0$, choose $i_1<i_2<\dots$ with $|a_{i_n}|\le2^{-n}$. Then $\sum a_{i_n}$ converges absolutely.
2. (II) does not give (I): let $a_n=0$ for even $n$ and $a_n=1$ for odd $n$. With $i_n=2n$ the series is $0+0+\dots$, which converges, but $a_n\not\to0$. **Answer (b).**
3. Options (a) and (c) need (II) to force (I), which the example breaks; option (d) ignores step 1.

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Subsequence](https://en.wikipedia.org/wiki/Subsequence)

## A3 | mcq | Real analysis · limits of sequences | b
Real sequences $(x_n)$ satisfy $\lim_n(x_{2n-1}+x_{2n})=2$ and $\lim_n(x_{2n}+x_{2n+1})=3$. Which is correct?
- For every such sequence, $\lim_n x_{2n+1}/x_{2n}=1$
- For every such sequence, $\lim_n x_{2n+1}/x_{2n}=-1$
- For every such sequence, $\lim_n x_{2n+1}/x_{2n}=3/2$
- For some such sequence, $\lim_n x_{2n+1}/x_{2n}$ does not exist

### Method 1: Shortcut, subtract the two conditions
1. Subtracting, $x_{2n+1}-x_{2n-1}\to3-2=1$. So the odd terms grow by about $1$ each step: $x_{2n+1}/n\to1$ (Cesàro), and in particular $x_{2n+1}\to+\infty$.
2. Then $x_{2n}=(x_{2n-1}+x_{2n})-x_{2n-1}$ is a bounded amount minus something going to $+\infty$, so $x_{2n}\to-\infty$ and $x_{2n}/n\to-1$.
3. Divide: $\dfrac{x_{2n+1}}{x_{2n}}=\dfrac{x_{2n+1}/n}{x_{2n}/n}\to\dfrac1{-1}=-1$. **Answer (b).**
4. Example: $x_{2n-1}=n$, $x_{2n}=2-n$ satisfies both conditions and gives ratio $\frac{n+1}{2-n}\to-1$, which rules out (a), (c) and (d) together with the proof.

### Check it by computer
```python
x = {}
for n in range(1, 2001):
    x[2*n - 1], x[2*n] = n, 2 - n
n = 1999
print(x[2*n - 1] + x[2*n], x[2*n] + x[2*n + 1], round(x[2*n + 1] / x[2*n], 4))  # 2 3 -1.0015
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Cesàro mean](https://en.wikipedia.org/wiki/Ces%C3%A0ro_mean)

## A4 | mcq | Real analysis · growth of an inverse function | a
Let $f:(0,\infty)\to(0,\infty)$, $f(x)=xe^x$, and let $L$ be its inverse. Which is correct?
- $\lim_{x\to\infty}L(x)/\log x=1$
- $\lim_{x\to\infty}L(x)/(\log x)^2=1$
- $\lim_{x\to\infty}L(x)/\sqrt{\log x}=1$
- None of the other three

### Method 1: Shortcut, take logs of $ye^y=x$
1. Put $y=L(x)$, so $ye^y=x$ and $y\to\infty$ as $x\to\infty$.
2. Taking logs: $\log x=y+\log y$. So $\dfrac{\log x}{y}=1+\dfrac{\log y}{y}\to1$.
3. Hence $L(x)/\log x\to1$. **Answer (a).**
4. Then $L(x)/(\log x)^2\to0$ and $L(x)/\sqrt{\log x}\to\infty$, so (b) and (c) fail. ($L$ is the Lambert $W$ function.)

### Check it by computer
```python
from scipy.special import lambertw
import math
for x in [1e3, 1e10, 1e100]:
    print(x, round(lambertw(x).real / math.log(x), 4))  # creeps up towards 1
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Lambert W function](https://en.wikipedia.org/wiki/Lambert_W_function)

## A5 | mcq | Real analysis · averages with weights | b
Let $(b_n)$ be an increasing sequence of positive reals with $b_n\to\infty$. What is true about $\displaystyle\lim_{n\to\infty}\frac1{b_n}\sum_{k=1}^n\frac{b_k}{k^2}$?
- It exists for all such sequences and is always $+\infty$
- It exists for all such sequences and is always $0$
- It exists for all such sequences and is always $1$
- None of the other three

### Method 1: Shortcut, split the sum at a fixed $K$
1. Fix $\varepsilon>0$ and choose $K$ with $\sum_{k>K}1/k^2<\varepsilon$.
2. Terms with $k>K$: since $b_k\le b_n$ for $k\le n$, they contribute at most $\sum_{k>K}\frac1{k^2}<\varepsilon$.
3. Terms with $k\le K$: their sum is a fixed number divided by $b_n\to\infty$, so it tends to $0$.
4. So the limit superior is at most $\varepsilon$ for every $\varepsilon$, and the expression is positive: the limit is $0$. **Answer (b).**
5. Check with $b_n=n$: $\frac1n\sum\frac1k\approx\frac{\log n}n\to0$, which already rules out (a) and (c).

### Check it by computer
```python
import math
for n in [10**3, 10**5, 10**6]:
    s = sum(math.sqrt(k) / k**2 for k in range(1, n + 1))   # b_k = sqrt(k)
    print(n, round(s / math.sqrt(n), 5))  # tends to 0
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Kronecker's lemma](https://en.wikipedia.org/wiki/Kronecker%27s_lemma)

## A6 | mcq | Real analysis · limits of integrals | b
For $n\ge1$ let $f_n(x)=\dfrac{\sin(n^2x)+\cos(e^nx)}{1+n^2x^2}$ on $[0,1]$. What is $\displaystyle\lim_{n\to\infty}\int_0^{1-\sin(1/n)}f_n(x)\,dx$?
- $1$
- $0$
- $\infty$
- $1/2$

### Method 1: Shortcut, bound the numerator by $2$
1. The numerator is between $-2$ and $2$, and the upper limit $1-\sin(1/n)$ lies in $[0,1]$.
2. So $\left|\int_0^{1-\sin(1/n)}f_n\right|\le\int_0^1\frac{2\,dx}{1+n^2x^2}=\frac{2\arctan n}{n}\le\frac{\pi}{n}$.
3. This tends to $0$. **Answer (b).**
4. The wild oscillations of $\sin(n^2x)$ and $\cos(e^nx)$ are a distraction; the denominator crushes everything outside a window of width about $1/n$ near $0$.

### Check it by computer
```python
import numpy as np
from scipy.integrate import quad
for n in [5, 10]:
    f = lambda x: (np.sin(n*n*x) + np.cos(np.exp(n)*x)) / (1 + n*n*x*x)
    print(n, round(quad(f, 0, 1 - np.sin(1/n), limit=5000)[0], 4), round(np.pi/n, 4))  # small, under the bound
```

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Dominated convergence theorem](https://en.wikipedia.org/wiki/Dominated_convergence_theorem)

## A7 | mcq | Real analysis · uniform continuity | b
On $(0,\infty)$ let $f_1(x)=\sqrt x$ and $f_2(x)=\sqrt x\sin x$. Which is correct?
- Both are uniformly continuous
- $f_1$ is uniformly continuous, but $f_2$ is not
- $f_2$ is uniformly continuous, but $f_1$ is not
- Neither is uniformly continuous

### Method 1: Shortcut, $\sqrt{\,\cdot\,}$ is Hölder; $\sqrt x\sin x$ swings faster and faster
1. For $x,y>0$: $|\sqrt x-\sqrt y|\le\sqrt{|x-y|}$. So $|x-y|<\varepsilon^2$ gives $|f_1(x)-f_1(y)|<\varepsilon$: $f_1$ is uniformly continuous.
2. For $f_2$ take $x_n=2\pi n$ and $y_n=2\pi n+\frac1{\sqrt n}$. Then $|x_n-y_n|\to0$.
3. But $f_2(x_n)=0$ and $f_2(y_n)=\sqrt{y_n}\sin\frac1{\sqrt n}\approx\sqrt{2\pi n}\cdot\frac1{\sqrt n}=\sqrt{2\pi}$. The gap stays near $2.5$, so $f_2$ is not uniformly continuous. **Answer (b).**
4. Option (c) has it backwards; (a) and (d) each get one function wrong.

### Check it by computer
```python
import math
for n in [10, 1000, 100000]:
    x, y = 2*math.pi*n, 2*math.pi*n + 1/math.sqrt(n)
    print(n, round(y - x, 4), round(math.sqrt(y)*math.sin(y) - math.sqrt(x)*math.sin(x), 4))
```

### Sources
- [Lesson: Uniform continuity](/lessons/uniform-continuity)
- [Uniform continuity](https://en.wikipedia.org/wiki/Uniform_continuity)

## A8 | mcq | Linear algebra · rotation matrices | b
Fix $x_1\in\mathbb R^2\setminus\{0\}$ and set $x_{n+1}=Ax_n$, where $A=\begin{pmatrix}\sqrt3/2&1/2\\-1/2&\sqrt3/2\end{pmatrix}$. Which is correct?
- $(x_n)$ converges
- $(x_n)$ does not converge, but has a convergent subsequence
- $\lim\|x_n\|=0$
- None of the other three

### Method 1: Shortcut, $A$ is a rotation by $30^\circ$
1. $A$ has the form $\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}$ with $\theta=30^\circ$: a clockwise rotation by $30^\circ$.
2. So $\|x_n\|=\|x_1\|\ne0$ for all $n$, and $A^{12}=\mathrm{Id}$: the sequence repeats with period $12$.
3. Consecutive terms differ (a rotation by $30^\circ$ moves every nonzero vector), so $(x_n)$ does not converge. But $x_1,x_{13},x_{25},\dots$ is constant, a convergent subsequence. **Answer (b).**
4. Option (c) fails because the norm never changes; (a) fails by step 3.

### Check it by computer
```python
import numpy as np
A = np.array([[np.sqrt(3)/2, 0.5], [-0.5, np.sqrt(3)/2]])
print(np.allclose(np.linalg.matrix_power(A, 12), np.eye(2)), np.allclose(A @ [1, 0], [1, 0]))  # True False
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Rotation matrix](https://en.wikipedia.org/wiki/Rotation_matrix)

## A9 | mcq | Linear algebra · rank and nullity | d
Let $T:\mathrm M_3(\mathbb R)\to\mathbb R^3$ be $T(A)=A\,(1,0,-1)^{\mathsf T}$. The dimension of the kernel of $T$ is
- $2$
- $8$
- $1$
- None of the other three

### Method 1: Shortcut, rank plus nullity
1. $T$ is onto: for any $w\in\mathbb R^3$, the matrix $A=w\,(1,0,0)$ (column $w$, then two zero columns) gives $Av=w$ for $v=(1,0,-1)^{\mathsf T}$.
2. So the rank is $3$ and the nullity is $\dim\mathrm M_3(\mathbb R)-3=9-3=6$.
3. $6$ is not among $2$, $8$, $1$. **Answer (d).**
4. Option (b) is $9-1$, counting one condition instead of three (one per row of $A$); (a) and (c) undercount the matrices.

### Method 2: Count row by row
1. $Av=0$ says each row $(r_1,r_2,r_3)$ of $A$ satisfies $r_1-r_3=0$.
2. Each row then has $2$ free entries, and there are $3$ rows: $3\times2=6$.

### Check it by computer
```python
import numpy as np
v = np.array([1, 0, -1])
M = np.array([(E.reshape(3, 3) @ v) for E in np.eye(9)]).T   # 3 x 9 matrix of T
print(9 - np.linalg.matrix_rank(M))  # 6
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Rank-nullity theorem](https://en.wikipedia.org/wiki/Rank%E2%80%93nullity_theorem)
