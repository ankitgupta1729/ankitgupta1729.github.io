---
id: tifr-2025-maths
exam: tifr
year: 2025
subject: Mathematics
title: TIFR GS 2025, Mathematics
paper: https://www.tifr.res.in/academics/docs/past_QP/GS2025_QP_Mathematics.pdf
source: official
status: verified
key: TIFR's "Final Answer Key" version of the paper, which ticks the correct option of every Part A question and marks every Part B statement T or F; every answer here agrees with it.
marking: Part A has 20 multiple-choice questions with four options and one right answer. Part B has 20 true-or-false statements. The marks for each part are set in TIFR's exam instructions for that year, so check the official instructions for the exact scheme.
notes: Questions are restated in our own words; open the official paper for the exact wording. ℕ includes 0. Rings have a 1 and ring maps send 1 to 1. #A is the number of elements of A.
---

## A1 | mcq | Number theory · divisor function | a
For a positive integer $m$ let $d(m)$ be the number of divisors of $m$ (counting $1$ and $m$). Put $a_n=\#\{1\le m\le n : d(m)\text{ is odd}\}$. Find $\displaystyle\lim_{n\to\infty}\frac{a_n}{n}$.
- $0$
- $1$
- $1/2$
- None of the other three options

### Method 1: Shortcut, odd divisor count means a perfect square
1. Divisors of $m$ come in pairs $(k, m/k)$. The pairing fails only when $k=m/k$, that is when $m=k^2$.
2. So $d(m)$ is odd exactly when $m$ is a perfect square.
3. The squares up to $n$ are $1,4,\dots,\lfloor\sqrt n\rfloor^2$, so $a_n=\lfloor\sqrt n\rfloor$.
4. Then $a_n/n\le \sqrt n/n=1/\sqrt n\to 0$. **Answer (a).**
5. Options (b) and (c) would need a positive share of all numbers to be squares; squares get rarer and rarer.

### Check it by computer
```python
from math import isqrt
def d(m):
    return sum(2 if k*k != m else 1 for k in range(1, isqrt(m)+1) if m % k == 0)
n = 10000
a = sum(1 for m in range(1, n+1) if d(m) % 2 == 1)
print(a, isqrt(n), a/n)  # 100 100 0.01
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Divisor function](https://en.wikipedia.org/wiki/Divisor_function)

## A2 | mcq | Group theory · symmetric group | d
Let $S_3$ be the symmetric group on three letters and $V=\{f:S_3\to\mathbb R : f(g)=f(g^3)\text{ for all }g\in S_3\}$, a real vector space. What is $\dim V$?
- $1$
- $2$
- $3$
- Greater than $3$

### Method 1: Shortcut, see what cubing does to each element
1. $S_3$ has the identity $e$, three transpositions (order $2$) and two $3$-cycles (order $3$).
2. For a transposition $t$: $t^3=t$, so the condition $f(t)=f(t)$ says nothing.
3. For a $3$-cycle $c$: $c^3=e$, so the condition forces $f(c)=f(e)$.
4. So $f$ is fixed by free values on $e$ and on the three transpositions, and the two $3$-cycles copy $f(e)$. That is $4$ free numbers, so $\dim V=4>3$. **Answer (d).**
5. Answers (a) to (c) come from thinking the condition ties transpositions together too; it does not, since cubing a transposition gives it back.

### Method 2: Count orbits
1. The conditions $f(g)=f(g^3)$ glue $g$ to $g^3$. A function satisfies all of them exactly when it is constant on each glued class.
2. The classes are $\{e,(123),(132)\}$, $\{(12)\}$, $\{(13)\}$, $\{(23)\}$: four classes, so dimension $4$.

### Check it by computer
```python
from itertools import permutations
G = list(permutations(range(3)))
mul = lambda a, b: tuple(a[b[i]] for i in range(3))
parent = {g: g for g in G}
def find(x):
    while parent[x] != x:
        x = parent[x]
    return x
for g in G:
    c = mul(g, mul(g, g))
    parent[find(g)] = find(c)
print(len({find(g) for g in G}))  # 4
```

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Symmetric group](https://en.wikipedia.org/wiki/Symmetric_group)

## A3 | mcq | Topology · connectedness | a
How many connected components does $S=\{(x,y)\in\mathbb R^2 : (x^3+1)^3=(y^5+1)^5\}$ have?
- $1$
- $3$
- Greater than $3$, but finite
- Infinite

### Method 1: Shortcut, solve for $x$ as a continuous function of $y$
1. Put $u=x^3+1$ and $v=y^5+1$. The equation is $u^3=v^5$, so $u=\sqrt[3]{v^5}$ (the real cube root is unique and continuous).
2. Then $x^3=\sqrt[3]{v^5}-1$, and again the real cube root gives a unique $x$.
3. So for every $y$ there is exactly one $x$, namely $x=h(y)$ with $h$ continuous: $S$ is the graph of $h$ over the whole $y$-axis.
4. A graph of a continuous function on $\mathbb R$ is a homeomorphic copy of $\mathbb R$, hence connected. **Answer (a).**
5. The odd powers $t^3$ and $t^5$ are strictly increasing, so no branches split off; that is why (b) to (d) fail.

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Connected space](https://en.wikipedia.org/wiki/Connected_space)

## A4 | mcq | Real analysis · polynomials | c
Let $S$ be the set of non-constant real polynomials $p$ with $|p(0)|<1$, and for $p\in S$ let $U_p=\{x\in\mathbb R : |p(x)|<1\}$. Which statement is correct?
- Some $p\in S$ has $U_p$ a union of infinitely many disjoint open intervals.
- For every $p\in S$, $U_p$ is a union of infinitely many disjoint open intervals.
- For every $p\in S$, $U_p$ is a union of finitely many open intervals.
- Some $p\in S$ has $U_p$ unbounded.

### Method 1: Shortcut, the boundary of $U_p$ is a finite set
1. $U_p$ is open (preimage of an open set under a continuous map) and contains $0$, so it is a non-empty union of disjoint open intervals.
2. Every endpoint of such an interval satisfies $p(x)=1$ or $p(x)=-1$. The non-constant polynomials $p-1$ and $p+1$ have at most $2\deg p$ roots together, so there are finitely many intervals.
3. Since $|p(x)|\to\infty$ as $|x|\to\infty$, $U_p$ is bounded. **Answer (c).**
4. This kills (a), (b) (finitely many intervals) and (d) (bounded).

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Fundamental theorem of algebra](https://en.wikipedia.org/wiki/Fundamental_theorem_of_algebra)

## A5 | mcq | Real analysis · isometries | b
How many maps $f:\mathbb R\setminus\{0,1\}\to\mathbb R\setminus\{0,1\}$ satisfy $|f(x)-f(y)|=|x-y|$ for all $x,y$?
- $1$
- $2$
- Greater than $2$, but finite
- Infinite

### Method 1: Shortcut, an isometry of a subset of the line is $x\mapsto \pm x+c$
1. Fix three points $a<b<c$ of the domain. Their images keep the same three distances, and on a line that forces the same order or the reversed order. Checking every triple shows $f(x)=x+c$ for all $x$ or $f(x)=-x+c$ for all $x$.
2. If $f(x)=x+c$: the image is $\mathbb R\setminus\{c,1+c\}$, and it must miss $0$ and $1$. So $\{0,1\}\subseteq\{c,c+1\}$, giving $c=0$.
3. If $f(x)=-x+c$: the image is $\mathbb R\setminus\{c,c-1\}$, so $\{0,1\}\subseteq\{c-1,c\}$, giving $c=1$.
4. The two maps are $f(x)=x$ and $f(x)=1-x$. **Answer (b).**
5. Option (a) forgets the reflection $x\mapsto 1-x$, which swaps the two holes; (d) forgets that the holes pin down $c$.

### Sources
- [Isometry](https://en.wikipedia.org/wiki/Isometry)
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)

## A6 | mcq | Real analysis · sequences and series | a
Let $x_n=\left(1-\frac{1}{\sqrt n}\right)^n e^{n^{1/4}}$. Which is correct?
- $x_n\to 0$ and $\sum x_n$ converges.
- $x_n\to 0$ but $\sum x_n$ diverges.
- $\lim x_n$ exists and is non-zero.
- $\lim x_n$ does not exist.

### Method 1: Shortcut, take logs
1. $\log x_n=n\log\!\left(1-n^{-1/2}\right)+n^{1/4}$.
2. Since $\log(1-t)\le -t$ for $0<t<1$, $n\log(1-n^{-1/2})\le -n\cdot n^{-1/2}=-\sqrt n$.
3. So $\log x_n\le -\sqrt n+n^{1/4}$, and for large $n$ this is below $-\tfrac12\sqrt n$.
4. Then $x_n\le e^{-\sqrt n/2}$, which tends to $0$ and is summable (it is smaller than $1/n^2$ for large $n$). **Answer (a).**
5. The trap: with $e^{\sqrt n}$ instead of $e^{n^{1/4}}$ the limit would be $e^{-1/2}$, option (c). Here the exponential factor grows far too slowly to cancel $e^{-\sqrt n}$.

### Check it by computer
```python
import math
x = lambda n: math.exp(n*math.log(1-1/math.sqrt(n)) + n**0.25)
print([x(10**k) for k in (2, 4, 6)])
print(sum(x(n) for n in range(2, 200000)))  # partial sums settle
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Comparison test](https://en.wikipedia.org/wiki/Direct_comparison_test)

## A7 | mcq | Real analysis · continuity | d
Define $f:[0,1]\to\mathbb R$ by $f(x)=2^{-n}$ if $x=p/2^n$ with $p$ odd, and $f(x)=0$ otherwise. Which statement is correct?
- $f$ is continuous at $x$ exactly when $x$ is rational.
- $f$ is continuous at $x$ exactly when $x$ is irrational.
- $f$ is continuous at no point of $[0,1]$.
- None of the other three statements is true.

### Method 1: Shortcut, the bad points are exactly the dyadic rationals
1. At a dyadic rational $x=p/2^n$, $f(x)=2^{-n}>0$ but non-dyadic points (where $f=0$) come arbitrarily close. So $f$ is not continuous there.
2. At any other $x$, $f(x)=0$. Given $\varepsilon>0$ pick $N$ with $2^{-N}<\varepsilon$. Only finitely many dyadic rationals in $[0,1]$ have denominator $\le 2^N$, so a small interval round $x$ avoids them all, and there $0\le f<\varepsilon$.
3. So $f$ is continuous exactly at the points that are not dyadic rationals, for example at $1/3$ (rational) and at $1/\sqrt2$ (irrational).
4. That matches none of (a), (b), (c). **Answer (d).**

### Sources
- [Thomae's function (the same idea with all rationals)](https://en.wikipedia.org/wiki/Thomae%27s_function)
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)

## A8 | mcq | Real analysis · open sets and measure | a
Let $q_1,q_2,\dots$ list every rational exactly once, and let $X=\bigcup_{n\ge1}\left(q_n-\frac1{n^2},\,q_n+\frac1{n^2}\right)$. Which is correct?
- $X$ is dense in $\mathbb R$ but not equal to $\mathbb R$.
- $X=\mathbb R$.
- $X$ contains an open interval of length $10$.
- None of the other three statements is correct.

### Method 1: Shortcut, dense because it holds every rational, small because the lengths add up
1. Each $q_n$ lies in $X$, so $X\supseteq\mathbb Q$ and $X$ is dense.
2. The total length of the intervals is $\sum 2/n^2=\pi^2/3\approx 3.29$.
3. A set covered by intervals of total length $3.29$ cannot contain an interval of length $10$, nor the whole line. **Answer (a).**
4. So (b) and (c) fail, and (d) fails because (a) holds.

### Check it by computer
```python
import math
print(sum(2/n**2 for n in range(1, 10**6)), math.pi**2/3)
```

### Sources
- [Lebesgue measure (countable subadditivity)](https://en.wikipedia.org/wiki/Lebesgue_measure)
- [Lesson: Sequences and series](/lessons/sequences-and-series)

## A9 | mcq | Linear algebra · linear maps | c
Let $T:\mathbb R[x]\to\mathbb R[x]$ be $T(p)=\dfrac{d}{dx}\big(x\,p(x)\big)$. Which is correct?
- $T$ is injective but not surjective.
- $T$ is surjective but not injective.
- $T$ is bijective.
- $T$ is neither injective nor surjective.

### Method 1: Shortcut, $T$ is diagonal on the monomials
1. $T(x^k)=\dfrac{d}{dx}x^{k+1}=(k+1)x^k$.
2. So $T$ multiplies the $x^k$ coefficient by $k+1\neq 0$, and keeps degrees.
3. Its inverse divides the $x^k$ coefficient by $k+1$. So $T$ is bijective. **Answer (c).**
4. The tempting (a) comes from thinking of plain differentiation, which is surjective but not injective; multiplying by $x$ first removes the kernel.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [MIT OCW 18.06: Linear Algebra](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/)

## A10 | mcq | Linear algebra · eigenvalues | a
Let $A=\begin{pmatrix}1&2&1\\2&1&2\\1&2&1\end{pmatrix}$. Consider (i) $A$ has a positive eigenvalue; (ii) $A$ has a negative eigenvalue. Which is correct?
- (i) and (ii) are true.
- (i) and (ii) are false.
- (i) is true and (ii) is false.
- (ii) is true and (i) is false.

### Method 1: Shortcut, trace and a $2\times2$ minor
1. $A$ is real symmetric, so its eigenvalues are real. Rows 1 and 3 are equal, so $0$ is an eigenvalue.
2. The other two eigenvalues $\lambda,\mu$ satisfy $\lambda+\mu=\operatorname{tr}A=3$ and $\lambda\mu=$ the sum of the principal $2\times2$ minors $=(1-4)+(1-1)+(1-4)=-6$.
3. A negative product means one positive and one negative eigenvalue. **Answer (a).**

### Method 2: Exact values
1. $\lambda,\mu$ are roots of $t^2-3t-6=0$, so $t=\dfrac{3\pm\sqrt{33}}{2}\approx 4.37,\ -1.37$.

### Check it by computer
```python
import numpy as np
print(np.round(np.linalg.eigvalsh(np.array([[1,2,1],[2,1,2],[1,2,1]])), 4))  # [-1.3723 0. 4.3723]
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Characteristic polynomial](https://en.wikipedia.org/wiki/Characteristic_polynomial)

## A11 | mcq | Linear algebra · rank and nilpotence | c
Let $A$ be a non-zero real $n\times n$ matrix, $n>1$. Consider (i) if $A^2=0$ then $\operatorname{rank}A\le\lfloor n/2\rfloor$; (ii) if $\operatorname{rank}A\le\lfloor n/2\rfloor$ then $A^2=0$. Which is correct?
- (i) and (ii) are true.
- (i) and (ii) are false.
- (i) is true and (ii) is false.
- (ii) is true and (i) is false.

### Method 1: Shortcut, image inside kernel, and a diagonal counterexample
1. (i): $A^2=0$ means $\operatorname{im}A\subseteq\ker A$. So $\operatorname{rank}A\le\dim\ker A=n-\operatorname{rank}A$, giving $\operatorname{rank}A\le n/2$, and rank is a whole number. True.
2. (ii): take $A=\operatorname{diag}(1,0,\dots,0)$. Its rank is $1\le\lfloor n/2\rfloor$, but $A^2=A\neq0$. False.
3. **Answer (c).**

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Rank–nullity theorem](https://en.wikipedia.org/wiki/Rank%E2%80%93nullity_theorem)

## A12 | mcq | Topology · connected but not path connected | b
Let $S=\{(x,\sin(1/x)) : x>0\}\cup\{(0,\pm 1/n) : n\ge1\}$ in $\mathbb R^2$. Which is correct?
- $S$ is path connected.
- $S$ is connected, but not path connected.
- $S$ is not connected, but has finitely many connected components.
- $S$ has infinitely many connected components.

### Method 1: Shortcut, sandwiched between a connected set and its closure
1. The graph $\Gamma=\{(x,\sin(1/x)):x>0\}$ is connected (a continuous image of $(0,\infty)$).
2. Its closure adds the whole segment $\{0\}\times[-1,1]$, which contains every point $(0,\pm1/n)$.
3. Any set $C$ with $\Gamma\subseteq C\subseteq\overline\Gamma$ is connected. So $S$ is connected.
4. A path from $(0,1)$ to a point of $\Gamma$ would have to run along the graph towards $x=0$, where $\sin(1/x)$ keeps swinging between $-1$ and $1$; it cannot settle, exactly as for the classical topologist's sine curve. So $S$ is not path connected. **Answer (b).**
5. (c) and (d) fail since $S$ is connected; (a) fails by step 4.

### Sources
- [Topologist's sine curve](https://en.wikipedia.org/wiki/Topologist%27s_sine_curve)
- [Lesson: Topological spaces](/lessons/topological-spaces)

## A13 | mcq | Linear algebra · invariant subspaces | a
Consider (i) every linear map $\mathbb R^3\to\mathbb R^3$ has a one-dimensional invariant subspace; (ii) every linear map $\mathbb R^3\to\mathbb R^3$ has a two-dimensional invariant subspace. Which is correct?
- (i) and (ii) are both true.
- (i) and (ii) are both false.
- (i) is true and (ii) is false.
- (i) is false and (ii) is true.

### Method 1: Shortcut, odd degree gives a real eigenvalue; use the transpose for (ii)
1. The characteristic polynomial of $T$ has degree $3$, so it has a real root $\lambda$. An eigenvector spans a one-dimensional invariant line. (i) is true.
2. Apply the same to $T^{t}$: there is $v\neq0$ with $T^{t}v=\mu v$.
3. Let $W=\{x : v\cdot x=0\}$, a plane. For $x\in W$, $v\cdot Tx=(T^{t}v)\cdot x=\mu\,v\cdot x=0$, so $Tx\in W$. (ii) is true.
4. **Answer (a).**

### Sources
- [Invariant subspace](https://en.wikipedia.org/wiki/Invariant_subspace)
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)

## A14 | mcq | Linear algebra · characteristic polynomial | a
Let $T:\mathbb R^3\to\mathbb R^3$ be linear with a two-dimensional kernel. Consider (i) the trace of $T$ is an eigenvalue of $T$; (ii) $X^2$ divides the characteristic polynomial of $T$. Which is correct?
- (i) and (ii) are both true.
- (i) and (ii) are both false.
- (i) is true and (ii) is false.
- (i) is false and (ii) is true.

### Method 1: Shortcut, write the matrix in a basis that starts with the kernel
1. Choose a basis $e_1,e_2$ of $\ker T$ and extend by $e_3$. The first two columns of the matrix are zero, so the matrix is $\begin{pmatrix}0&0&a\\0&0&b\\0&0&c\end{pmatrix}$.
2. Its characteristic polynomial is $X^2(X-c)$, so (ii) holds.
3. The trace is $c$, and $c$ is a root of $X^2(X-c)$, so it is an eigenvalue (if $c=0$, then $0$ is an eigenvalue anyway). (i) holds. **Answer (a).**

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Characteristic polynomial](https://en.wikipedia.org/wiki/Characteristic_polynomial)

## A15 | mcq | Real analysis · uniform convergence | d
Let $f_n(x)=\sin(x/n)$ on $\mathbb R$. Which is correct about the sequences $(f_n)$ and $(f_n')$?
- Both converge uniformly on $\mathbb R$.
- Neither converges uniformly on $\mathbb R$.
- $(f_n)$ converges uniformly on $\mathbb R$, but $(f_n')$ does not.
- $(f_n')$ converges uniformly on $\mathbb R$, but $(f_n)$ does not.

### Method 1: Shortcut, compare sup norms with the pointwise limit $0$
1. For each fixed $x$, $\sin(x/n)\to0$, so the only candidate limit is $0$. But $f_n(n\pi/2)=1$, so $\sup|f_n|=1$ for every $n$: not uniform.
2. $f_n'(x)=\frac1n\cos(x/n)$, and $\sup|f_n'|=\frac1n\to0$: uniform. **Answer (d).**
3. The trap is (c): uniform convergence of the derivatives does not give uniform convergence of the functions on an unbounded line.

### Sources
- [Lesson: Uniform convergence](/lessons/uniform-convergence)
- [Uniform convergence](https://en.wikipedia.org/wiki/Uniform_convergence)

## A16 | mcq | Linear algebra · weighted cyclic shift | a
For $n>1$ let $A$ be the $n\times n$ real matrix with $a_{i,i+1}=c_i$ for $i=1,\dots,n-1$, $a_{n,1}=c_n$, and all other entries $0$. Which statement holds for every $n$?
- $\det(\mathrm{Id}-A^n)=0$ if $\prod c_i=1$.
- $\det(\mathrm{Id}-A^n)>0$ if $\prod c_i>0$.
- $\det(\mathrm{Id}-A^n)<0$ if $\prod c_i>1$.
- $\det(\mathrm{Id}-A^n)>0$ if $\prod c_i>1$.

### Method 1: Shortcut, $A^n$ is a scalar matrix
1. $A$ sends $e_{i+1}\mapsto c_ie_i$ (indices mod $n$), so it moves each basis vector one step round a cycle and multiplies by a weight.
2. After $n$ steps every basis vector comes back multiplied by all the weights: $A^n=P\,\mathrm{Id}$ with $P=\prod c_i$.
3. So $\det(\mathrm{Id}-A^n)=(1-P)^n$, which is $0$ when $P=1$. **Answer (a).**
4. For $P=2$: $(1-2)^n=(-1)^n$ changes sign with $n$, so (b), (c) and (d) each fail for some $n$.

### Check it by computer
```python
import numpy as np
for n in (2, 3, 4):
    c = np.random.rand(n) + 0.5
    A = np.zeros((n, n))
    for i in range(n-1):
        A[i, i+1] = c[i]
    A[n-1, 0] = c[n-1]
    P = c.prod()
    print(n, np.allclose(np.linalg.matrix_power(A, n), P*np.eye(n)))
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Permutation matrix](https://en.wikipedia.org/wiki/Permutation_matrix)

## A17 | mcq | Linear algebra · trace form | c
Let $n\ge1$ and look at the non-zero real $n\times n$ matrices $A$ with $\operatorname{tr}(AX)=0$ for every $X$ of trace $0$. Consider (i) for every such $A$, $(\operatorname{tr}A)^n=n^n\det A$; (ii) for every such $A$, $\operatorname{rank}A=n$. Which is correct?
- (i) is correct and (ii) is incorrect.
- (ii) is correct and (i) is incorrect.
- (i) and (ii) are correct.
- (i) and (ii) are incorrect.

### Method 1: Shortcut, test with the matrix units
1. For $i\ne j$ the unit matrix $E_{ji}$ has trace $0$, and $\operatorname{tr}(AE_{ji})=a_{ij}$. So all off-diagonal entries vanish.
2. $E_{ii}-E_{jj}$ has trace $0$, and $\operatorname{tr}(A(E_{ii}-E_{jj}))=a_{ii}-a_{jj}$. So all diagonal entries are equal.
3. Hence $A=c\,\mathrm{Id}$ with $c\neq0$. Then $(\operatorname{tr}A)^n=(nc)^n=n^nc^n=n^n\det A$, and $\operatorname{rank}A=n$. **Answer (c).**

### Sources
- [Trace (linear algebra)](https://en.wikipedia.org/wiki/Trace_(linear_algebra))
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)

## A18 | mcq | Real analysis · uniform limits | a
Let $S$ be the set of $f:(0,1)\to\mathbb R$ that are uniform limits of twice continuously differentiable functions $f_n:(0,1)\to\mathbb R$. Which is correct?
- Every $f\in S$ is continuous, but some $f\in S$ is not differentiable.
- Every $f\in S$ is differentiable, but some $f\in S$ has $f'$ not continuous.
- Every $f\in S$ is continuously differentiable, but some $f\in S$ has no $f''$.
- Every $f\in S$ is twice continuously differentiable.

### Method 1: Shortcut, uniform limits keep continuity and nothing more
1. A uniform limit of continuous functions is continuous, so every $f\in S$ is continuous.
2. Take $f(x)=|x-\tfrac12|$ and $f_n(x)=\sqrt{(x-\tfrac12)^2+1/n^2}$. Each $f_n$ is smooth, and $0\le f_n-f\le 1/n$, so $f_n\to f$ uniformly.
3. $f$ has a corner at $\tfrac12$, so it is not differentiable there. **Answer (a).**
4. The same example breaks (b), (c) and (d).

### Sources
- [Lesson: Uniform convergence](/lessons/uniform-convergence)
- [Uniform limit theorem](https://en.wikipedia.org/wiki/Uniform_limit_theorem)

## A19 | mcq | Real analysis · uniform continuity | a
For $f:[0,1]\to\mathbb R$ define the oscillation $\omega_f(t)=\sup_{|x-y|\le t}|f(x)-f(y)|$. Which statement holds for every $f$?
- $f$ is continuous if and only if $\omega_f(t)\to0$ as $t\to0^+$.
- If $f$ is continuous then $\omega_f(t)\to0$, but not conversely.
- If $\omega_f(t)\to0$ then $f$ is continuous, but not conversely.
- None of the other three statements is correct.

### Method 1: Shortcut, $\omega_f\to0$ is uniform continuity
1. $\omega_f(t)\to0$ says: for every $\varepsilon$ there is $t$ with $|f(x)-f(y)|\le\varepsilon$ whenever $|x-y|\le t$. That is uniform continuity.
2. Uniform continuity always implies continuity.
3. On the compact interval $[0,1]$, continuity implies uniform continuity (Heine–Cantor). So the two are equivalent. **Answer (a).**
4. (b) and (c) would need a gap between the two notions, which exists only on non-compact domains such as $(0,1)$.

### Sources
- [Lesson: Uniform continuity](/lessons/uniform-continuity)
- [Heine–Cantor theorem](https://en.wikipedia.org/wiki/Heine%E2%80%93Cantor_theorem)

## A20 | mcq | Algebra · roots on the unit circle | b
How many real cubic polynomials $x^3+ax+b$ have all their complex roots on the unit circle $|z|=1$?
- $0$
- $2$
- $\infty$
- None of the other three options

### Method 1: Shortcut, the roots sum to zero, so they form an equilateral triangle
1. There is no $x^2$ term, so the three roots add up to $0$.
2. Three unit vectors with sum $0$ must be $120^\circ$ apart: $z,\ z\omega,\ z\omega^2$ with $\omega=e^{2\pi i/3}$. Their product is $z^3$, and the polynomial is $x^3-z^3$.
3. Real coefficients need $z^3$ real, and $|z^3|=1$, so $z^3=\pm1$. That gives $x^3-1$ and $x^3+1$ (here $a=0$, $b=\mp1$). **Answer (b).**
4. (c) is the trap: the roots seem free to move, but the condition "sum $0$" fixes their shape.

### Method 2: Real root plus a conjugate pair
1. A real cubic has a real root $r=\pm1$; the other two are $e^{\pm i\theta}$.
2. Sum zero: $r+2\cos\theta=0$, so $\cos\theta=-r/2$. With $r=1$: $\theta=2\pi/3$, polynomial $x^3-1$. With $r=-1$: $\theta=\pi/3$, polynomial $x^3+1$.

### Check it by computer
```python
import numpy as np
for p in ([1, 0, 0, -1], [1, 0, 0, 1]):
    print(p, np.round(np.abs(np.roots(p)), 6))  # all moduli 1
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Vieta's formulas](https://en.wikipedia.org/wiki/Vieta%27s_formulas)

## B1 | tf | Algebra · linear maps of the line | F
There is a degree-one real polynomial $p$ for which exactly two subsets $S\subset\mathbb R$ with $\#S=2$ satisfy $p(S)=S$.

### Method 1: Shortcut, the count is always $0$ or infinite
1. Write $p(x)=ax+b$ with $a\neq0$. If $p(\{u,v\})=\{u,v\}$, either both points are fixed or $p$ swaps them.
2. Both fixed: a degree-one map with two fixed points is the identity, and then every pair works: infinitely many.
3. Swapped: $au+b=v$ and $av+b=u$. Subtracting gives $a(u-v)=v-u$, so $a=-1$, and then $p(x)=b-x$ swaps every pair $\{u,b-u\}$ with $u\ne b/2$: infinitely many.
4. If $a\neq\pm1$ there is no such pair at all. So "exactly two" never happens. **False.**

### Sources
- [Affine transformation](https://en.wikipedia.org/wiki/Affine_transformation)
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)

## B2 | tf | Group theory · finite abelian groups | T
There are exactly $10$ abelian groups of order $2025$, up to isomorphism.

### Method 1: Shortcut, multiply partition numbers
1. $2025=3^4\cdot5^2$.
2. By the structure theorem, abelian groups of order $p^k$ correspond to partitions of $k$.
3. $4$ has $5$ partitions and $2$ has $2$, so there are $5\times2=10$ groups. **True.**

### Check it by computer
```python
from sympy import factorint
from sympy.functions.combinatorial.numbers import partition
f = factorint(2025)
total = 1
for p, k in f.items():
    total *= partition(k)
print(f, total)  # {3: 4, 5: 2} 10
```

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [Finitely generated abelian group](https://en.wikipedia.org/wiki/Finitely_generated_abelian_group)

## B3 | tf | Real analysis · limit points | T
If $A\subset\mathbb R$ is uncountable, then uncountably many $x\in A$ are limit points of $A\setminus\{x\}$.

### Method 1: Shortcut, isolated points are countable
1. Call $x\in A$ isolated if some interval round $x$ meets $A$ only in $x$. Pick for each isolated $x$ such an interval with rational endpoints.
2. Different isolated points get different intervals, and there are only countably many rational intervals. So $A$ has countably many isolated points.
3. Every other point of $A$ is a limit point of $A\setminus\{x\}$, and uncountable minus countable is uncountable. **True.**

### Sources
- [Isolated point](https://en.wikipedia.org/wiki/Isolated_point)
- [Condensation point](https://en.wikipedia.org/wiki/Condensation_point)

## B4 | tf | Topology · open sets of the line | F
Some open subset of $\mathbb R$ has uncountably many connected components.

### Method 1: Shortcut, each component holds a rational
1. The components of an open $U\subseteq\mathbb R$ are disjoint open intervals.
2. Each contains a rational number, and different components contain different rationals.
3. So there are at most countably many components. **False.**

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Open set (structure on the real line)](https://en.wikipedia.org/wiki/Open_set)

## B5 | tf | Metric spaces · fixed points | T
Let $(X,d)$ be a non-empty complete metric space and $T:X\to X$ continuous with $d(T^2x,T^2y)<a\,d(x,y)$ for some $a<1$ and all $x\neq y$. Then $T$ has exactly one fixed point.

### Method 1: Shortcut, apply Banach to $T^2$ and move the point with $T$
1. $T^2$ is a contraction on a complete space, so it has a unique fixed point $p$ (Banach).
2. $T^2(Tp)=T(T^2p)=Tp$, so $Tp$ is also fixed by $T^2$. By uniqueness $Tp=p$.
3. Any fixed point of $T$ is fixed by $T^2$, so it equals $p$. **True.**

### Sources
- [Banach fixed-point theorem](https://en.wikipedia.org/wiki/Banach_fixed-point_theorem)
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)

## B6 | tf | Geometry · isometries of the sphere | T
If $f:S^2\to S^2$ keeps Euclidean distances on the unit sphere $S^2\subset\mathbb R^3$, then $f$ is onto.

### Method 1: Shortcut, distance on the sphere fixes the dot product
1. For unit vectors, $|x-y|^2=2-2\,x\cdot y$. So $f$ keeps all dot products.
2. Let $e_1,e_2,e_3$ be the standard basis. Then $f(e_1),f(e_2),f(e_3)$ are orthonormal; let $Q$ be the orthogonal matrix with these columns.
3. For any $x\in S^2$, $f(x)\cdot f(e_i)=x\cdot e_i$, so the coordinates of $f(x)$ in the new basis equal those of $x$: $f(x)=Qx$.
4. An orthogonal matrix maps the sphere onto itself. **True.**

### Sources
- [Orthogonal group](https://en.wikipedia.org/wiki/Orthogonal_group)
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)

## B7 | tf | Topology · function spaces | F
In $C([0,1],\mathbb R)$ with the sup metric, the set $X=\{f : \int_0^1 f\neq0\}$ is connected.

### Method 1: Shortcut, a continuous map onto a disconnected set
1. $I(f)=\int_0^1f$ is continuous: $|I(f)-I(g)|\le\sup|f-g|$.
2. $I$ maps $X$ onto $\mathbb R\setminus\{0\}$ (constants already give every non-zero value).
3. A continuous image of a connected set is connected, and $\mathbb R\setminus\{0\}$ is not. Concretely, $\{I>0\}$ and $\{I<0\}$ split $X$ into two open pieces. **False.**

### Sources
- [Connected space](https://en.wikipedia.org/wiki/Connected_space)
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)

## B8 | tf | Linear algebra · rotations in four dimensions | F
Every matrix in $SO_4=\{A\in M_4(\mathbb R): AA^t=\mathrm{Id},\ \det A>0\}$ has $1$ or $-1$ as an eigenvalue.

### Method 1: Shortcut, two independent planar rotations
1. Take $A=\begin{pmatrix}R_\theta&0\\0&R_\theta\end{pmatrix}$ with $R_\theta$ the $2\times2$ rotation by $\theta=\pi/2$.
2. $A$ is orthogonal with $\det A=1$. Its eigenvalues are $e^{\pm i\theta}=\pm i$ (each twice), none real.
3. So it has neither $1$ nor $-1$. **False.**
4. The statement is true in odd dimension $3$; even dimension is where it breaks.

### Sources
- [Rotations in 4-dimensional Euclidean space](https://en.wikipedia.org/wiki/Rotations_in_4-dimensional_Euclidean_space)
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)

## B9 | tf | Linear algebra · trace | T
Let $T$ be a linear map of a finite-dimensional real space $V$, $W=\operatorname{im}T$, and $T'$ the restriction of $T$ to $W$. Then $\operatorname{tr}T=\operatorname{tr}T'$.

### Method 1: Shortcut, block triangular matrix
1. $T$ maps $W$ into $W$. Take a basis of $W$ and extend it to $V$.
2. The matrix of $T$ is $\begin{pmatrix}T'&B\\0&0\end{pmatrix}$: the lower block is zero because every $Tv$ lies in $W$.
3. The trace is the sum of the diagonal, which is $\operatorname{tr}T'+0$. **True.**

### Sources
- [Trace (linear algebra)](https://en.wikipedia.org/wiki/Trace_(linear_algebra))
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)

## B10 | tf | Group theory · the circle group | F
Every subgroup of the circle group $S^1=\{z\in\mathbb C:|z|=1\}$ is finite.

### Method 1: Shortcut, an element of infinite order
1. $z=e^{i}$ (angle one radian) has $z^n=1$ only if $n/(2\pi)$ is an integer, which needs $n=0$ since $\pi$ is irrational.
2. So $\{z^n : n\in\mathbb Z\}$ is an infinite subgroup. **False.**
3. Another example: the group of all roots of unity.

### Sources
- [Circle group](https://en.wikipedia.org/wiki/Circle_group)
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)

## B11 | tf | Field theory · field homomorphisms | F
Every field homomorphism $f:F\to F$ from a field to itself is surjective.

### Method 1: Shortcut, square the variable in a rational function field
1. Let $F=\mathbb Q(t)$, the field of rational functions, and $f(r(t))=r(t^2)$. This respects sums, products and $1$.
2. Its image is $\mathbb Q(t^2)$, which does not contain $t$: every element of $\mathbb Q(t^2)$ is unchanged when $t$ is replaced by $-t$, but $t$ is not. **False.**
3. A field map is always injective; it is surjectivity that can fail. For finite fields it cannot fail, which is why the statement is tempting.

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Field extension](https://en.wikipedia.org/wiki/Field_extension)

## B12 | tf | Linear algebra · splitting a linear map | T
For every linear $T:\mathbb R^2\to\mathbb R^2$ there are linear $T_1,T_2$ with $(1,0)\in\ker T_1$, $(0,1)\in\operatorname{im}T_2$ and $T=T_1+T_2$.

### Method 1: Shortcut, choose the columns
1. A linear map is fixed by where it sends $e_1=(1,0)$ and $e_2=(0,1)$.
2. Set $T_1(e_1)=0$ and $T_1(e_2)=T(e_2)-e_2$. Then $(1,0)\in\ker T_1$.
3. Set $T_2=T-T_1$. Then $T_2(e_2)=e_2$, so $(0,1)\in\operatorname{im}T_2$, and $T_1+T_2=T$. **True.**

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [MIT OCW 18.06: Linear Algebra](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/)

## B13 | tf | Number theory · pigeonhole | T
For every positive integer $d$, the set $\{10^a-10^b : a,b \text{ distinct positive integers}\}$ contains a multiple of $d$.

### Method 1: Shortcut, pigeonhole on remainders
1. Look at $10^1,10^2,\dots,10^{d+1}$ modulo $d$. There are $d+1$ numbers and only $d$ remainders.
2. Two of them, $10^a$ and $10^b$ with $a\ne b$, leave the same remainder, so $d\mid 10^a-10^b$. **True.**

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Pigeonhole principle](https://en.wikipedia.org/wiki/Pigeonhole_principle)

## B14 | tf | Calculus · trigonometric inequality | F
There is $\theta\in(0,\pi/2)$ with $\sin\theta+\sec\theta+\cot\theta=3$.

### Method 1: Shortcut, AM–GM on two of the terms
1. Write $s=\sin\theta$, $c=\cos\theta$, both in $(0,1)$. By AM–GM, $s+\dfrac{c}{s}\ge2\sqrt c$.
2. So the sum is at least $g(c)=2\sqrt c+\dfrac1c$.
3. $g'(c)=c^{-1/2}-c^{-2}<0$ on $(0,1)$, so $g$ decreases towards $g(1)=3$ and $g(c)>3$ for $c<1$.
4. The sum is always greater than $3$. **False.**

### Method 2: Numerical minimum
1. The minimum of the sum on $(0,\pi/2)$ is about $3.12$, at $\theta\approx0.769$.

### Check it by computer
```python
import numpy as np
t = np.linspace(1e-4, np.pi/2 - 1e-4, 2_000_001)
v = np.sin(t) + 1/np.cos(t) + 1/np.tan(t)
print(round(v.min(), 4), round(t[v.argmin()], 4))  # 3.1203 0.7693
```

### Sources
- [AM–GM inequality](https://en.wikipedia.org/wiki/Inequality_of_arithmetic_and_geometric_means)
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)

## B15 | tf | Group theory · Cayley embeddings | F
If every group of order $n$ embeds in the symmetric group $S_m$, then $m\ge n$.

### Method 1: Shortcut, order $6$ fits inside $S_5$
1. The groups of order $6$ are $\mathbb Z_6$ and $S_3$.
2. $S_3$ sits inside $S_5$ (permute the first three letters).
3. $\mathbb Z_6$ is generated by $(1\,2)(3\,4\,5)\in S_5$, which has order $\operatorname{lcm}(2,3)=6$.
4. So $n=6$ works with $m=5<n$. **False.**
5. Cayley's theorem gives $m=n$ always, but it is not the best possible.

### Sources
- [Cayley's theorem](https://en.wikipedia.org/wiki/Cayley%27s_theorem)
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)

## B16 | tf | Group theory · dihedral groups | T
Let $\ell_1$ be the line through $(0,0)$ and $(\tfrac12,\tfrac{\sqrt3}2)$, and $\ell_2$ the line through $(0,0)$ and $(\tfrac{\sqrt3}2,\tfrac12)$. The group of bijections of $\mathbb R^2$ generated by the reflections in $\ell_1$ and $\ell_2$ has exactly $12$ elements.

### Method 1: Shortcut, two mirrors at angle $\alpha$ make a rotation by $2\alpha$
1. $\ell_1$ makes $60^\circ$ with the $x$-axis and $\ell_2$ makes $30^\circ$, so the angle between them is $30^\circ$.
2. The product of the two reflections is a rotation by $60^\circ$, which has order $6$.
3. Two reflections whose product has order $6$ generate the dihedral group with $2\times6=12$ elements. **True.**

### Sources
- [Dihedral group](https://en.wikipedia.org/wiki/Dihedral_group)
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)

## B17 | tf | Ring theory · subrings of polynomials | F
Only finitely many subsets $I\subseteq\mathbb N$ make $R_I=\{\sum a_ix^i\in\mathbb R[x] : a_i\in\mathbb Q\text{ for all }i\in I\}$ a subring of $\mathbb R[x]$.

### Method 1: Shortcut, every initial segment works
1. Let $I_N=\{0,1,\dots,N-1\}$, so $R_{I_N}$ is the set of real polynomials whose coefficients below degree $N$ are rational.
2. It contains $1$ and is closed under addition. For a product $fg$, the coefficient of $x^k$ with $k<N$ is $\sum_{i+j=k}a_ib_j$ with $i,j<N$, a sum of products of rationals. So $R_{I_N}$ is closed under multiplication.
3. This gives a subring for every $N$: infinitely many subsets $I$. **False.**

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Subring](https://en.wikipedia.org/wiki/Subring)

## B18 | tf | Topology · the rationals | T
There are uncountably many continuous maps $\mathbb Q\to\{0,1\}$.

### Method 1: Shortcut, cut at an irrational number
1. For each irrational $r$, let $f_r(q)=0$ if $q<r$ and $1$ if $q>r$.
2. Both pieces are open in $\mathbb Q$, because no rational equals $r$, so $f_r$ is continuous.
3. Different $r$ give different maps (a rational between two of them tells them apart), and there are uncountably many irrationals. **True.**

### Sources
- [Totally disconnected space](https://en.wikipedia.org/wiki/Totally_disconnected_space)
- [Lesson: Topological spaces](/lessons/topological-spaces)

## B19 | tf | Real analysis · monotone functions | F
If $f:\mathbb R\to\mathbb R$ is continuously differentiable and injective on $(C,\infty)$ for some $C$, then $f'$ is injective on $(D,\infty)$ for some $D$.

### Method 1: Shortcut, a wobbly increasing function
1. Take $f(x)=x+\tfrac12\sin x$. Then $f'(x)=1+\tfrac12\cos x\ge\tfrac12>0$, so $f$ is strictly increasing, hence injective everywhere.
2. $f'$ is periodic, so it takes each value again and again on every $(D,\infty)$. **False.**

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Monotonic function](https://en.wikipedia.org/wiki/Monotonic_function)

## B20 | tf | Real analysis · zero sets | T
If $f,g:[0,1]\to\mathbb R$ are continuous and $fg=0$, then $f$ or $g$ is zero on some non-empty open subset of $[0,1]$.

### Method 1: Shortcut, use the open set where $f\neq0$
1. If $f$ is $0$ everywhere, we are done. Otherwise $U=\{f\neq0\}$ is open and non-empty, by continuity.
2. On $U$, $fg=0$ forces $g=0$. So $g$ vanishes on the non-empty open set $U$. **True.**

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Continuous function](https://en.wikipedia.org/wiki/Continuous_function)
