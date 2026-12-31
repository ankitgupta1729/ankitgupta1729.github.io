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

## A10 | mcq | Linear algebra · subspaces of polynomials | c
Let $V=\{f\in\mathbb R[x] : f(0)=0\}$. Consider: (I) $V$ contains three linearly independent polynomials of degree $2$; (II) $V$ contains two linearly independent polynomials of degree $3$. Which is correct?
- Both (I) and (II) are true
- (I) is true, but (II) is false
- (I) is false, but (II) is true
- Neither is true

### Method 1: Shortcut, degree-$2$ members of $V$ live in a plane
1. A polynomial of degree $2$ with $f(0)=0$ has the form $ax^2+bx$. All of them lie in the span of $x$ and $x^2$, which has dimension $2$. So three of them are always dependent: (I) is false.
2. For (II), $x^3$ and $x^3+x$ both have degree $3$, vanish at $0$, and are independent (their difference is $x$). So (II) is true. **Answer (c).**
3. The trap in (I) is to count $x^2$, $x^2+x$, $x^2+1$; but $x^2+1$ is not in $V$.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Linear independence](https://en.wikipedia.org/wiki/Linear_independence)

## A11 | mcq | Linear algebra · orthogonal complements | a
On $C([-1,1],\mathbb R)$ use the inner product $\langle f,g\rangle=\int_{-1}^1 f(t)g(t)\,dt$, and let $V$ be the subspace of even functions ($f(-x)=f(x)$). What is the orthogonal complement of $V$?
- The odd functions: $\{f : f(-x)=-f(x)\ \text{for all}\ x\}$
- $\{f : f(0)=0\}$
- $V$ has no orthogonal complement in $C([-1,1],\mathbb R)$
- None of the other three

### Method 1: Shortcut, split $f$ into even and odd parts
1. Every $f$ is $f_e+f_o$ with $f_e(x)=\frac{f(x)+f(-x)}2$ even and $f_o(x)=\frac{f(x)-f(-x)}2$ odd, both continuous.
2. Even times odd is odd, and an odd function integrates to $0$ over $[-1,1]$. So every odd function is orthogonal to $V$.
3. Conversely, if $f\perp V$, then $0=\langle f,f_e\rangle=\langle f_e,f_e\rangle+\langle f_o,f_e\rangle=\int_{-1}^1 f_e^2$, so the continuous function $f_e$ is $0$ and $f$ is odd. **Answer (a).**
4. Option (b) is too big: $x^2$ vanishes at $0$ but $\langle x^2,1\rangle=2/3\ne0$. Option (c) is wrong because step 3 finds the complement.

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Even and odd functions](https://en.wikipedia.org/wiki/Even_and_odd_functions)

## A12 | mcq | Metric spaces · triangle inequality | a
Let $X$ have $100$ elements and let $d:X\times X\to\mathbb R$ be symmetric, with $d(x,y)>0$ for $x\ne y$ and $d(x,x)=0$ (no triangle inequality assumed). For $n<100$ let $A_n$ say: for every such $(X,d)$ there is an $n$-element subset $X_1\subseteq X$ on which $d$ is a metric. Which is correct?
- $A_2$ is true, but $A_3$ is not
- $A_3$ is true, but $A_4$ is not
- $A_n$ is true for all $n\le10$, but not for all $n\le25$
- $A_n$ is true for all $n\le25$

### Method 1: Shortcut, label the pairs with distinct powers of $2$
1. $A_2$ is true: on two points the triangle inequality says nothing new, so any two points form a metric space.
2. To break $A_3$, number the $\binom{100}2$ pairs and give the $k$-th pair the distance $2^k$. All distances are distinct powers of $2$.
3. In any three points the largest of the three distances is $2^a$ and the other two are smaller distinct powers, so their sum is at most $2^{a-1}+2^{a-2}<2^a$. The triangle inequality fails in every triple, so no $3$-element subset is a metric space. **Answer (a).**
4. Once $A_3$ fails, so does every $A_n$ with $n\ge3$ (a metric subset of size $n$ contains metric triples), which rules out (b), (c) and (d).

### Check it by computer
```python
import itertools
pts = range(12)
d = {pair: 2**k for k, pair in enumerate(itertools.combinations(pts, 2))}
D = lambda x, y: d[(min(x, y), max(x, y))]
ok = any(all(D(a, b) <= D(a, c) + D(c, b) for a, b, c in itertools.permutations(t))
         for t in itertools.combinations(pts, 3))
print(ok)  # False: no metric triple
```

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Metric space](https://en.wikipedia.org/wiki/Metric_space)

## A13 | mcq | Metric spaces · distance to a set | a
Let $(x_n)$ be a sequence in a metric space $(X,d)$ and define $f(x)=\inf\{d(x,x_n) : n\in\mathbb N\}$. Which is correct?
- $f$ is uniformly continuous on $X$
- $f$ is continuous, but not necessarily uniformly continuous
- $f$ is continuous if and only if $X$ is compact
- None of the other three

### Method 1: Shortcut, distance to a set is $1$-Lipschitz
1. For every $n$, $d(x,x_n)\le d(x,y)+d(y,x_n)$. Taking the infimum over $n$: $f(x)\le d(x,y)+f(y)$.
2. Swapping $x$ and $y$ gives $|f(x)-f(y)|\le d(x,y)$.
3. A $1$-Lipschitz function is uniformly continuous (take $\delta=\varepsilon$). **Answer (a).**
4. Options (b) and (c) are weaker or false statements: compactness plays no role.

### Sources
- [Lesson: Uniform continuity](/lessons/uniform-continuity)
- [Lipschitz continuity](https://en.wikipedia.org/wiki/Lipschitz_continuity)

## A14 | mcq | Group theory · class equation | a
How many finite groups, up to isomorphism, have exactly two conjugacy classes?
- $1$
- $2$
- Greater than $2$, but finite
- Infinite

### Method 1: Shortcut, the class equation forces order $2$
1. One class is $\{e\}$. If there are only two classes, the other has $n-1$ elements, where $n=|G|$.
2. The size of a conjugacy class divides $|G|$, so $(n-1)\mid n$. Since $n-1$ also divides $n-1$, it divides $n-(n-1)=1$, so $n=2$.
3. The only group of order $2$ is $\mathbb Z/2$, and it does have two classes. **Answer (a).**
4. Options (b) to (d) overcount; groups with more elements always have more classes.

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [Class equation](https://en.wikipedia.org/wiki/Conjugacy_class#Conjugacy_class_equation)

## A15 | mcq | Ring theory · comaximal elements | a
In a commutative ring $R$ with $1$, for $a,b\in R$ consider: (I) $ap+bq=1$ for some $p,q\in R$; (II) $a^2p+b^2q=1$ for some $p,q\in R$. Then
- (I) implies (II), and (II) implies (I)
- (I) implies (II), but (II) does not imply (I)
- (I) does not imply (II), but (II) implies (I)
- Neither implies the other

### Method 1: Shortcut, cube the equation
1. (II) gives (I) at once: $a(ap)+b(bq)=1$.
2. (I) gives (II): cube $ap+bq=1$. Every term of $(ap+bq)^3=a^3p^3+3a^2p^2bq+3apb^2q^2+b^3q^3$ contains $a^2$ or $b^2$.
3. Grouping, $1=a^2(ap^3+3p^2bq)+b^2(3apq^2+bq^3)$, which is (II). **Answer (a).**
4. Squaring is not enough (the middle term $2abpq$ has neither square), which is why some students wrongly pick (c).

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Coprime ideals](https://en.wikipedia.org/wiki/Coprime_ideals)

## A16 | mcq | Group theory · unipotent matrices | a
In the group of real matrices $\begin{pmatrix}1&a&b\\0&1&c\\0&0&1\end{pmatrix}$ ($a,b,c\in\mathbb R$), how many elements have finite order?
- $1$
- Finite, but not $1$
- Countably infinite
- Uncountably infinite

### Method 1: Shortcut, powers of $I+N$ with $N^3=0$
1. Write the element as $I+N$ with $N$ strictly upper triangular, so $N^3=0$. By the binomial theorem, $(I+N)^k=I+kN+\binom k2N^2$.
2. The $(1,2)$ and $(2,3)$ entries of this are $ka$ and $kc$. If $(I+N)^k=I$ with $k\ge1$, then $a=c=0$, so $N^2=0$.
3. Then $(I+N)^k=I+kN=I$ forces $N=0$. Only the identity has finite order. **Answer (a).**
4. Options (b) to (d) would need torsion; over a field of characteristic $0$ unipotent matrices have none.

### Check it by computer
```python
import sympy as sp
a, b, c, k = sp.symbols('a b c k')
N = sp.Matrix([[0, a, b], [0, 0, c], [0, 0, 0]])
P = sp.eye(3) + k*N + k*(k - 1)/2 * N**2
print(sp.simplify(P - (sp.eye(3) + N)**5).subs(k, 5))  # zero matrix: formula checks at k=5
```

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Heisenberg group](https://en.wikipedia.org/wiki/Heisenberg_group)

## A17 | mcq | Number theory · maximal products | a
Find the largest value of $x_1x_2\cdots x_k$ over all $k\ge1$ and $x_1,\dots,x_k\in\mathbb N$ with $x_1+\dots+x_k=100$.
- $4\times3^{32}$
- $2^{50}$
- $2^{26}\times3^{16}$
- None of the other three

### Method 1: Shortcut, use threes, and fix the remainder with a four
1. Any part $x\ge5$ can be split into $2$ and $x-2$, and $2(x-2)>x$. A $4$ can be written as $2+2$ with the same product. A $1$ only wastes sum. So use only $2$s and $3$s.
2. Three $2$s can be replaced by two $3$s ($8<9$). So at most two $2$s.
3. $100=3\times32+4$, so the best is $3^{32}\times2\times2=4\times3^{32}$. **Answer (a).**
4. $2^{50}\approx1.1\times10^{15}$ and $2^{26}3^{16}\approx2.9\times10^{15}$ are both below $4\cdot3^{32}\approx7.4\times10^{15}$.

### Check it by computer
```python
from functools import lru_cache
@lru_cache(None)
def best(n):
    return max([n] + [k * best(n - k) for k in range(1, n)])
print(best(100) == 4 * 3**32, best(100) > 2**50, best(100) > 2**26 * 3**16)  # True True True
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Integer complexity](https://en.wikipedia.org/wiki/Integer_complexity)

## A18 | mcq | Linear algebra · nonnegative matrices and graphs | b
Complete the sentence: there is a $10\times10$ real symmetric matrix $A$ with all entries nonnegative and all diagonal entries positive such that $A^{10}$ has
- exactly $67$ positive entries
- exactly $68$ positive entries
- exactly $69$ positive entries
- exactly $70$ positive entries

### Method 1: Shortcut, positive entries of $A^{10}$ fill the blocks of a graph's components
1. Draw a graph on $\{1,\dots,10\}$ with an edge between $i$ and $j$ when $a_{ij}>0$. The entry $(A^{10})_{ij}$ is a sum over walks of length $10$, so it is positive exactly when such a walk exists.
2. The diagonal is positive, so a walk can wait at a vertex. Hence a walk of length exactly $10$ exists iff $i$ and $j$ are in the same component (a component has at most $10$ vertices, so any two of its vertices are at most $9$ steps apart).
3. So the number of positive entries is $\sum n_i^2$, where $n_1+n_2+\dots=10$ are the component sizes. This sum has the same parity as $\sum n_i=10$, so it is even: $67$ and $69$ are impossible.
4. $68=8^2+2^2$ with $8+2=10$: take $A$ block diagonal with an $8\times8$ and a $2\times2$ block of ones. **Answer (b).**
5. $70$ is not a sum of squares of a partition of $10$ (the computer check lists all possible counts).

### Check it by computer
```python
from sympy.utilities.iterables import partitions
counts = sorted({sum(k * k * v for k, v in p.items()) for p in partitions(10)})
print([n in counts for n in (67, 68, 69, 70)])  # [False, True, False, False]
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Adjacency matrix](https://en.wikipedia.org/wiki/Adjacency_matrix)

## A19 | mcq | Geometry · integer triangles | a
How many nondegenerate triangles with integer side lengths and perimeter $8$ are there, up to congruence?
- $1$
- $2$
- $3$
- $4$

### Method 1: Shortcut, the longest side is less than half the perimeter
1. In a nondegenerate triangle each side is less than the sum of the other two, so the longest side $c$ satisfies $c<8-c$, that is $c\le3$.
2. With $a\le b\le c\le3$ and $a+b+c=8$: only $(2,3,3)$ works ($c=3$ forces $a+b=5$ with $b\le3$).
3. So there is exactly one triangle. **Answer (a).**
4. Triples like $(2,2,4)$ and $(1,3,4)$ have perimeter $8$ but are flat (degenerate), the usual trap.

### Check it by computer
```python
print([(a, b, c) for a in range(1, 9) for b in range(a, 9) for c in range(b, 9) if a + b + c == 8 and a + b > c])
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Integer triangle](https://en.wikipedia.org/wiki/Integer_triangle)

## A20 | mcq | Algebra · symmetric functions of roots | b
Let $A$ be the set of $(\alpha,\beta)\in\mathbb Z^2$ for which the roots $r_1,r_2,r_3$ of $x^3-2x^2+\alpha x-\beta$ satisfy $r_1^3+r_2^3+r_3^3=0$. Which is correct?
- $A$ is infinite
- $A$ is empty
- $A$ is a singleton
- $A$ is finite, but neither empty nor a singleton

### Method 1: Shortcut, Newton's identity for the sum of cubes
1. By Vieta, $e_1=r_1+r_2+r_3=2$, $e_2=\alpha$, $e_3=r_1r_2r_3=\beta$.
2. Newton: $r_1^3+r_2^3+r_3^3=e_1^3-3e_1e_2+3e_3=8-6\alpha+3\beta$.
3. Setting this to $0$ gives $3\beta=6\alpha-8$, but the left side is a multiple of $3$ and the right side is not ($8$ is not). No integers work. **Answer (b).**
4. Options (a), (c), (d) would need integer solutions to $3\beta=6\alpha-8$, which the divisibility by $3$ forbids.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
r = sp.Poly(x**3 - 2*x**2 + 3*x - 5, x).nroots()   # alpha = 3, beta = 5
print(round(complex(sum(t**3 for t in r)).real, 6), 8 - 6*3 + 3*5)  # both 5: Newton's formula checks
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Newton's identities](https://en.wikipedia.org/wiki/Newton%27s_identities)

## B1 | tf | Real analysis · Hölder functions | T
Let $\alpha>0$ and let $f:(0,1)\to\mathbb R$ satisfy $|f(x)-f(y)|\le|x-y|^\alpha$ for all $x,y\in(0,1)$. Then $f$ extends to a continuous function on $[0,1]$.

### Method 1: Shortcut, Hölder means uniformly continuous
1. Given $\varepsilon>0$, take $\delta=\varepsilon^{1/\alpha}$: then $|x-y|<\delta$ gives $|f(x)-f(y)|<\varepsilon$. So $f$ is uniformly continuous on $(0,1)$.
2. If $x_n\to0$, then $(x_n)$ is Cauchy, so $(f(x_n))$ is Cauchy by step 1 and has a limit; two such sequences can be interleaved, so the limit does not depend on the sequence. Define $f(0)$ as this limit, and $f(1)$ the same way.
3. The extended function is continuous on $[0,1]$. **True.**
4. The size of $\alpha$ does not matter: even a tiny $\alpha$ gives uniform continuity.

### Sources
- [Lesson: Uniform continuity](/lessons/uniform-continuity)
- [Hölder condition](https://en.wikipedia.org/wiki/H%C3%B6lder_condition)

## B2 | tf | Real analysis · uniform continuity of sums of squares | F
If $f,g:\mathbb R\to\mathbb R$ are continuous and $f^2+g^2$ is uniformly continuous, then $f$ or $g$ is uniformly continuous.

### Method 1: Shortcut, a point running round the circle faster and faster
1. Take $f(x)=\cos(x^2)$ and $g(x)=\sin(x^2)$. Then $f^2+g^2=1$, a constant, which is uniformly continuous.
2. $f$ is not uniformly continuous: at $x_n=\sqrt{2\pi n}$ and $y_n=\sqrt{2\pi n+\pi}$ we have $y_n-x_n=\frac{\pi}{x_n+y_n}\to0$ but $f(x_n)=1$, $f(y_n)=-1$.
3. The same points shifted by a quarter turn ($\sqrt{2\pi n+\pi/2}$ and $\sqrt{2\pi n+3\pi/2}$) show $g$ is not uniformly continuous either. **False.**

### Check it by computer
```python
import math
for n in [10, 1000, 100000]:
    x, y = math.sqrt(2*math.pi*n), math.sqrt(2*math.pi*n + math.pi)
    print(round(y - x, 5), round(math.cos(x*x), 3), round(math.cos(y*y), 3))  # gap shrinks, values 1 and -1
```

### Sources
- [Lesson: Uniform continuity](/lessons/uniform-continuity)
- [Uniform continuity](https://en.wikipedia.org/wiki/Uniform_continuity)

## B3 | tf | Real analysis · continuous convergence | T
Let $f_n:[0,1]\to\mathbb R$ be any functions (not necessarily continuous) and $f:[0,1]\to\mathbb R$. Suppose that whenever $x_n\to x$ in $[0,1]$, we have $f_n(x_n)\to f(x)$. Then $f$ is continuous.

### Method 1: Shortcut, build one sequence that visits bad points at the right times
1. With the constant sequence $x_n=x$ we get $f_n(x)\to f(x)$ for every $x$.
2. Suppose $f$ is not continuous at $x$: there are $y_k\to x$ and $\varepsilon>0$ with $|f(y_k)-f(x)|\ge\varepsilon$.
3. By step 1 at the point $y_k$, pick indices $n_1<n_2<\dots$ with $|f_{n_k}(y_k)-f(y_k)|<\varepsilon/2$. Then $|f_{n_k}(y_k)-f(x)|>\varepsilon/2$.
4. Now set $x_n=y_k$ when $n=n_k$ and $x_n=x$ otherwise. This sequence tends to $x$, so $f_n(x_n)\to f(x)$; but along $n=n_k$ the values stay $\varepsilon/2$ away. Contradiction. **True.**

### Sources
- [Lesson: Uniform convergence](/lessons/uniform-convergence)
- [Sequential continuity](https://en.wikipedia.org/wiki/Continuous_function#Definition_in_terms_of_limits_of_sequences)

## B4 | tf | Linear algebra · matrices over a field with two elements | F
If $A,B\in\mathrm M_2(\mathbb Z/2\mathbb Z)$ have $\mathrm{tr}(A)=\mathrm{tr}(B)$ and $\mathrm{tr}(A^2)=\mathrm{tr}(B^2)$, then $A$ and $B$ have the same eigenvalues.

### Method 1: Shortcut, $0$ and $\mathrm{Id}$
1. Take $A=0$ and $B=\mathrm{Id}$. Then $\mathrm{tr}A=0$ and $\mathrm{tr}B=1+1=0$ in $\mathbb Z/2$.
2. Also $\mathrm{tr}(A^2)=0$ and $\mathrm{tr}(B^2)=\mathrm{tr}(\mathrm{Id})=0$.
3. But $A$ has eigenvalue $0$ and $B$ has eigenvalue $1$. **False.**
4. Over $\mathbb R$ or $\mathbb C$ the traces of $A$ and $A^2$ do fix the eigenvalues of a $2\times2$ matrix, because $\det A=\frac{(\mathrm{tr}A)^2-\mathrm{tr}(A^2)}2$; the division by $2$ is exactly what breaks in characteristic $2$.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Characteristic polynomial](https://en.wikipedia.org/wiki/Characteristic_polynomial)

## B5 | tf | Linear algebra · prescribing a linear map | F
For any nonzero $v_1,v_2,w_1,w_2\in\mathbb R^2$ there is a real $2\times2$ matrix $A$ with $Av_1=v_2$ and $Aw_1=w_2$.

### Method 1: Shortcut, the same input cannot have two outputs
1. Take $v_1=w_1=(1,0)$, $v_2=(1,0)$ and $w_2=(0,1)$; all are nonzero.
2. Then $A(1,0)$ would have to equal both $(1,0)$ and $(0,1)$. Impossible. **False.**
3. The statement holds when $v_1,w_1$ are linearly independent, which the question did not assume.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Linear map](https://en.wikipedia.org/wiki/Linear_map)

## B6 | tf | Linear algebra · limits of matrix powers | F
If $A\in\mathrm M_n(\mathbb R)$ has nonnegative entries and $B=\lim_{m\to\infty}A^m$ exists, then every entry of $B$ is $0$ or $1$.

### Method 1: Shortcut, a projection with entries $1/2$
1. Let $A=\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$. Then $A^2=A$, so $A^m=A$ for all $m$ and the limit is $A$ itself.
2. Its entries are $1/2$. **False.**
3. A limit of powers is always an idempotent ($B^2=B$), but idempotents need not have $0/1$ entries.

### Check it by computer
```python
import numpy as np
A = np.full((2, 2), 0.5)
print(np.linalg.matrix_power(A, 50))  # still all 0.5
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Stochastic matrix](https://en.wikipedia.org/wiki/Stochastic_matrix)

## B7 | tf | Linear algebra · companion matrices | T
For every monic $f\in\mathbb R[x]$ of degree $n$ there is $A\in\mathrm M_n(\mathbb R)$ whose characteristic polynomial is $f$.

### Method 1: Shortcut, the companion matrix
1. Write $f=x^n+c_{n-1}x^{n-1}+\dots+c_0$. Let $A$ have $1$s just below the diagonal, last column $(-c_0,-c_1,\dots,-c_{n-1})^{\mathsf T}$, and $0$ elsewhere.
2. Expanding $\det(x\,\mathrm{Id}-A)$ along the last column gives exactly $f$. **True.**
3. With the paper's sign convention, $\det(A-x\,\mathrm{Id})=(-1)^nf$; the statement is about the monic version.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
c = [5, -3, 0, 2]                       # f = x^4 + 2x^3 - 3x + 5
A = sp.zeros(4)
for i in range(1, 4):
    A[i, i - 1] = 1
for i in range(4):
    A[i, 3] = -c[i]
print(sp.expand(A.charpoly(x).as_expr()))  # x**4 + 2*x**3 - 3*x + 5
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Companion matrix](https://en.wikipedia.org/wiki/Companion_matrix)

## B8 | tf | Linear algebra · diagonalisability | T
If $A\in\mathrm M_4(\mathbb Q)$ has characteristic polynomial $x^4+1$, then $A$ is diagonalizable in $\mathrm M_4(\mathbb C)$.

### Method 1: Shortcut, four distinct eigenvalues
1. The roots of $x^4+1$ are $e^{i\pi/4},e^{3i\pi/4},e^{5i\pi/4},e^{7i\pi/4}$, four different complex numbers.
2. A $4\times4$ matrix with $4$ distinct eigenvalues has $4$ independent eigenvectors, so it is diagonalizable over $\mathbb C$. **True.**
3. Being rational is irrelevant; it only matters that $x^4+1$ has no repeated root ($\gcd(f,f')=\gcd(x^4+1,4x^3)=1$).

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Diagonalizable matrix](https://en.wikipedia.org/wiki/Diagonalizable_matrix)

## B9 | tf | Linear algebra · centre of the matrix group | T
If $A\in\mathrm M_n(\mathbb R)$ commutes with every invertible $B\in\mathrm M_n(\mathbb R)$, then $A=\lambda\,\mathrm{Id}$ for some $\lambda\in\mathbb R$.

### Method 1: Shortcut, invertible matrices span everything
1. For $i\ne j$, $B=\mathrm{Id}+E_{ij}$ is invertible ($E_{ij}$ has a single $1$ at place $(i,j)$). Commuting with $B$ and with $\mathrm{Id}$ means $A$ commutes with $E_{ij}$.
2. $AE_{ij}$ has column $i$ of $A$ sitting in column $j$ and zeros elsewhere; $E_{ij}A$ has row $j$ of $A$ sitting in row $i$ and zeros elsewhere. Equating them forces $a_{ki}=0$ for $k\ne i$, $a_{jl}=0$ for $l\ne j$, and $a_{ii}=a_{jj}$.
3. So $A$ is diagonal with all diagonal entries equal: $A=\lambda\,\mathrm{Id}$. **True.**

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Centre of the general linear group](https://en.wikipedia.org/wiki/General_linear_group#Center)

## B10 | tf | Topology · homeomorphisms of the line | T
There is a homeomorphism $f:\mathbb R\to\mathbb R$ with $f(2x)=3f(x)$ for all $x$.

### Method 1: Shortcut, a signed power
1. Let $c=\log_2 3\approx1.585$ and $f(x)=\mathrm{sign}(x)\,|x|^c$ (with $f(0)=0$).
2. $f(2x)=\mathrm{sign}(x)\,2^c|x|^c=3f(x)$, since $2^c=3$.
3. $f$ is continuous, strictly increasing and onto $\mathbb R$, with continuous inverse $y\mapsto\mathrm{sign}(y)|y|^{1/c}$. So it is a homeomorphism. **True.**

### Check it by computer
```python
import math
c = math.log(3, 2)
f = lambda x: math.copysign(abs(x)**c, x)
print([round(f(2*x) - 3*f(x), 10) for x in (-2.5, -0.3, 0.0, 0.7, 4.0)])  # all 0
```

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Homeomorphism](https://en.wikipedia.org/wiki/Homeomorphism)

## B11 | tf | Topology · compact to Hausdorff | F
There is a continuous bijection from $[0,1]\times[0,1]$ onto the closed unit disc $\{(x,y) : x^2+y^2\le1\}$ that is not a homeomorphism.

### Method 1: Shortcut, compact to Hausdorff bijections are homeomorphisms
1. Let $f$ be a continuous bijection from the square $K$ (compact) to the disc $D$ (a metric space, so Hausdorff).
2. A closed set $C\subseteq K$ is compact, so $f(C)$ is compact, hence closed in $D$. Thus $f$ sends closed sets to closed sets, which means $f^{-1}$ is continuous.
3. So every such bijection is a homeomorphism, and none of the required kind exists. **False.**
4. The trap is the familiar example $[0,2\pi)\to$ circle, $t\mapsto(\cos t,\sin t)$, which is a continuous bijection but not a homeomorphism; it works only because $[0,2\pi)$ is not compact.

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Closed map lemma](https://en.wikipedia.org/wiki/Closed_map_lemma)

## B12 | tf | Topology · complements of hypersurfaces | T
Let $f\in\mathbb C[z_1,\dots,z_n]$ be a nonzero polynomial ($n\ge1$) and $X=\{z\in\mathbb C^n : f(z)=0\}$. Then $\mathbb C^n\setminus X$ is path connected.

### Method 1: Shortcut, restrict to the complex line through two points
1. Take $a,b\notin X$ and the complex line $L=\{a+t(b-a) : t\in\mathbb C\}$.
2. $g(t)=f(a+t(b-a))$ is a polynomial in one complex variable with $g(0)=f(a)\ne0$, so it is not the zero polynomial and has finitely many roots.
3. $\mathbb C$ minus finitely many points is path connected (go round the holes), so there is a path from $t=0$ to $t=1$ avoiding the roots. Its image is a path from $a$ to $b$ inside $\mathbb C^n\setminus X$. **True.**
4. Over $\mathbb R$ this fails ($\mathbb R\setminus\{0\}$ has two pieces): removing a complex hypersurface takes away real codimension $2$, not $1$.

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Connected space](https://en.wikipedia.org/wiki/Connected_space)

## B13 | tf | Metric spaces · connectedness and countability | T
A connected metric space with at least two points is uncountable.

### Method 1: Shortcut, push the space onto an interval with the distance function
1. Pick $x\ne y$ and let $r=d(x,y)>0$. The map $h(z)=d(x,z)$ is continuous on $X$.
2. The continuous image of a connected space is connected, so $h(X)$ is an interval of $\mathbb R$ containing $h(x)=0$ and $h(y)=r$. Hence $[0,r]\subseteq h(X)$.
3. $[0,r]$ is uncountable, and $X$ maps onto it, so $X$ is uncountable. **True.**

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Connected space](https://en.wikipedia.org/wiki/Connected_space)

## B14 | tf | Metric spaces · distance between sets | F
If $A$ and $B$ are disjoint subsets of a metric space $(X,d)$, then $\inf\{d(x,y) : x\in A,\ y\in B\}\ne0$.

### Method 1: Shortcut, two touching intervals
1. In $\mathbb R$ take $A=(0,1)$ and $B=(1,2)$. They are disjoint.
2. The points $1-\frac1n\in A$ and $1+\frac1n\in B$ are $\frac2n$ apart, so the infimum is $0$. **False.**
3. Even closed disjoint sets can be at distance $0$: $\{n : n\ge1\}$ and $\{n+\frac1n : n\ge2\}$. A positive distance is guaranteed only when one set is compact and the other closed.

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Distance between sets](https://en.wikipedia.org/wiki/Distance#Distances_between_sets_and_between_a_point_and_a_set)

## B15 | tf | Metric spaces · Baire category theorem | T
A countably infinite complete metric space has infinitely many isolated points (points $x$ with $\{x\}$ open).

### Method 1: Shortcut, Baire inside every open ball
1. Let $U$ be any nonempty open set. An open subset of a complete metric space is a Baire space, and $U$ is the countable union of the closed singletons $\{x\}$, $x\in U$.
2. By the Baire category theorem one singleton $\{x\}$ has nonempty interior in $U$, so $\{x\}$ is open in $U$ and hence in $X$. So every nonempty open set contains an isolated point: the isolated points are dense.
3. If there were only finitely many, their closure would be that finite set itself, which cannot be all of the infinite space $X$. So there are infinitely many. **True.**
4. Completeness is essential: $\mathbb Q$ is countable with no isolated points at all.

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Baire category theorem](https://en.wikipedia.org/wiki/Baire_category_theorem)

## B16 | tf | Group theory · elementary abelian groups | T
If $G$ and $H$ are countably infinite abelian groups and every nontrivial element of $G\times H$ has order $7$, then $G\cong H$.

### Method 1: Shortcut, they are vector spaces over $\mathbb F_7$
1. Elements $(g,e)$ and $(e,h)$ are in $G\times H$, so every nontrivial element of $G$ and of $H$ has order $7$.
2. An abelian group in which $7x=0$ for all $x$ is a vector space over the field $\mathbb F_7$ (scalar multiplication is repeated addition).
3. A countably infinite such space has a countable basis, and it cannot be finite-dimensional (that would give $7^k$ elements). So both $G$ and $H$ have a basis indexed by $\mathbb N$.
4. Vector spaces of the same dimension are isomorphic, so $G\cong H\cong\bigoplus_{\mathbb N}\mathbb F_7$. **True.**

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [Elementary abelian group](https://en.wikipedia.org/wiki/Elementary_abelian_group)

## B17 | tf | Group theory · dihedral groups | T
There is a nonabelian group of order $26$ all of whose proper subgroups are abelian.

### Method 1: Shortcut, the dihedral group $D_{13}$
1. The symmetries of a regular $13$-gon form the dihedral group of order $26$, which is nonabelian (a rotation and a reflection do not commute).
2. By Lagrange, a proper subgroup has order $1$, $2$ or $13$. Groups of prime order are cyclic, hence abelian.
3. So every proper subgroup is abelian. **True.**

### Check it by computer
```python
from sympy.combinatorics.named_groups import DihedralGroup
G = DihedralGroup(13)
print(G.order(), G.is_abelian)  # 26 False
```

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [Dihedral group](https://en.wikipedia.org/wiki/Dihedral_group)

## B18 | tf | Group theory · infinite dihedral group | F
A group generated by two elements $x$ and $y$, each of order $2$, is finite.

### Method 1: Shortcut, two reflections of the integer line
1. On $\mathbb Z$ let $x(n)=-n$ and $y(n)=1-n$. Each is a bijection with $x^2=y^2=$ identity, so each has order $2$.
2. Their composite $yx$ sends $n$ to $1-(-n)=n+1$, a translation, which has infinite order.
3. So the group generated by $x$ and $y$ (the infinite dihedral group) is infinite. **False.**
4. Finite dihedral groups also come from two reflections, which is why the statement looks plausible; finiteness needs $xy$ to have finite order too.

### Check it by computer
```python
x = lambda n: -n
y = lambda n: 1 - n
n = 0
for k in range(5):
    n = y(x(n))
    print(n, end=' ')  # 1 2 3 4 5: yx keeps translating
```

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Infinite dihedral group](https://en.wikipedia.org/wiki/Infinite_dihedral_group)

## B19 | tf | Ring theory · quotient rings | F
$\mathbb R[x]/(x^4+x^2+2023)$ is an integral domain.

### Method 1: Shortcut, every real quartic splits into two real quadratics
1. A quotient $\mathbb R[x]/(f)$ is an integral domain only if $f$ is irreducible. Over $\mathbb R$ the irreducible polynomials have degree $1$ or $2$, so a quartic is never irreducible.
2. Explicitly, with $s=\sqrt{2023}$: $(x^2+s)^2-(2s-1)x^2=x^4+x^2+2023$, so $f=(x^2-\sqrt{2s-1}\,x+s)(x^2+\sqrt{2s-1}\,x+s)$, and $2s-1>0$.
3. The images of the two factors are nonzero but multiply to $0$ in the quotient. **False.**
4. The trap: $f$ has no real roots (it is always positive), but having no roots is not the same as being irreducible for degree $4$.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
s = sp.sqrt(2023); t = sp.sqrt(2*s - 1)
print(sp.expand((x**2 - t*x + s) * (x**2 + t*x + s)))  # x**4 + x**2 + 2023
```

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Irreducible polynomial](https://en.wikipedia.org/wiki/Irreducible_polynomial)

## B20 | tf | Group theory · Cayley's theorem | T
Every finite group is isomorphic to a subgroup of a finite group generated by two elements.

### Method 1: Shortcut, Cayley plus two generators of $S_n$
1. By Cayley's theorem a group $G$ of order $n$ is isomorphic to a subgroup of the symmetric group $S_n$ (let $G$ act on itself by left multiplication).
2. $S_n$ is finite and generated by two elements: the transposition $(1\,2)$ and the $n$-cycle $(1\,2\,\cdots\,n)$.
3. So $G$ sits inside a finite two-generated group. **True.**

### Check it by computer
```python
from sympy.combinatorics import Permutation, PermutationGroup
n = 6
G = PermutationGroup([Permutation(0, 1, size=n), Permutation(list(range(1, n)) + [0])])
print(G.order())  # 720 = 6!, so these two generate S_6
```

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Cayley's theorem](https://en.wikipedia.org/wiki/Cayley%27s_theorem)
