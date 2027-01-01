---
id: tifr-2021-maths
exam: tifr
year: 2021
subject: Mathematics
title: TIFR GS 2021, Mathematics
paper: https://www.tifr.res.in/academics/docs/past_QP/GS2021_QP_MTH.pdf
source: official
status: verified
key: TIFR's published version of the paper on its past question papers page, which ticks the correct option of every Part A question and marks every Part B statement T or F; every answer here agrees with it.
marking: Part A has 20 multiple-choice questions with four options and one right answer. Part B has 20 true-or-false statements. The marks for each part are set in TIFR's exam instructions for that year, so check the official instructions for the exact scheme.
notes: Questions are restated in our own words; open the official paper for the exact wording. ℕ includes 0. Rings are associative with a 1. Id is the identity matrix, all logarithms are natural, and an isometry between metric spaces is a distance-preserving map that need not be onto.
---

## A1 | mcq | Real analysis · limits as Riemann sums | b
For each positive integer $n$ let $s_n=\dfrac{1}{\sqrt{4n^2-1^2}}+\dfrac{1}{\sqrt{4n^2-2^2}}+\cdots+\dfrac{1}{\sqrt{4n^2-n^2}}$. What is $\lim_{n\to\infty}s_n$?
- $\pi/2$
- $\pi/6$
- $1/2$
- $\infty$

### Method 1: Shortcut, pull out $n$ and read off a Riemann sum
1. Each term is $\dfrac{1}{n\sqrt{4-(k/n)^2}}$, so $s_n=\dfrac1n\sum_{k=1}^n g(k/n)$ with $g(x)=\dfrac1{\sqrt{4-x^2}}$.
2. $g$ is continuous on $[0,1]$, so this right-endpoint Riemann sum tends to $\int_0^1\dfrac{dx}{\sqrt{4-x^2}}$.
3. The integral is $\arcsin(x/2)\big|_0^1=\arcsin\frac12=\frac\pi6$. **Answer (b).**
4. Option (d) is the trap of counting $n$ terms without noticing each is about $\frac1{2n}$; option (c) uses $g\approx\frac12$ throughout, ignoring that $g$ grows towards $x=1$; (a) is $\arcsin 1$, the integral up to $x=2$.

### Check it by computer
```python
import math
n = 200000
print(round(sum(1/math.sqrt(4*n*n - k*k) for k in range(1, n+1)), 6), round(math.pi/6, 6))  # both 0.523599
```

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Riemann sum](https://en.wikipedia.org/wiki/Riemann_sum)

## A2 | mcq | Real analysis · rearrangements and divergence | a
How many bijections $g:\mathbb N\to\mathbb N$ satisfy $\sum_{n=1}^{\infty}\dfrac{g(n)}{n^2}<\infty$?
- $0$
- $1$
- $2$
- $\infty$

### Method 1: Shortcut, a block of $N$ distinct values has a large sum
1. Fix $N\ge2$ and look at the block $n=N+1,\dots,2N$. The values $g(N+1),\dots,g(2N)$ are $N$ distinct natural numbers, so their sum is at least $0+1+\dots+(N-1)=\frac{N(N-1)}2$.
2. In this block $n\le2N$, so $\dfrac1{n^2}\ge\dfrac1{4N^2}$, and the block contributes at least $\dfrac{N(N-1)}{8N^2}=\dfrac{N-1}{8N}\ge\dfrac1{16}$.
3. Taking the disjoint blocks with $N=2,4,8,16,\dots$ gives infinitely many pieces each at least $\frac1{16}$, so the series diverges for every bijection. **Answer (a).**
4. The identity map looks like the best candidate, but $\sum n/n^2=\sum1/n$ is the harmonic series; (b), (c), (d) all assume some bijection works.

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Rearrangement inequality](https://en.wikipedia.org/wiki/Rearrangement_inequality)

## A3 | mcq | Real analysis · telescoping products | a
What is $\lim_{n\to\infty}\prod_{k=2}^{n}\left(1-\dfrac1{k^2}\right)$?
- $1/2$
- $1$
- $1/4$
- $0$

### Method 1: Shortcut, factor each term and let it telescope
1. $1-\frac1{k^2}=\frac{k-1}{k}\cdot\frac{k+1}{k}$.
2. The first factors multiply to $\frac12\cdot\frac23\cdots\frac{n-1}n=\frac1n$; the second factors to $\frac32\cdot\frac43\cdots\frac{n+1}n=\frac{n+1}2$.
3. So the product is $\frac{n+1}{2n}\to\frac12$. **Answer (a).**
4. (d) is tempting because every factor is below $1$, but the factors approach $1$ fast enough ($\sum1/k^2$ converges) for the product to stay positive; (b) and (c) come from slips in the telescoping.

### Check it by computer
```python
from fractions import Fraction as F
p = F(1)
for k in range(2, 101):
    p *= 1 - F(1, k*k)
print(p, F(101, 200))   # 101/200 both, which is (n+1)/(2n) at n = 100
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Telescoping series](https://en.wikipedia.org/wiki/Telescoping_series)

## A4 | mcq | Real analysis · roots on branches of tangent | c
How large is the set $S=\{x\in\mathbb R: x>0,\ (1+x^2)\tan(2x)=x\}$?
- empty
- nonempty but finite
- countably infinite
- uncountable

### Method 1: Shortcut, one crossing on every branch of $\tan 2x$
1. Rewrite the equation as $\tan(2x)=\dfrac{x}{1+x^2}$. The right side is continuous and lies in $(0,\frac12]$ for $x>0$.
2. On each interval $\left(\frac{k\pi}2-\frac\pi4,\ \frac{k\pi}2+\frac\pi4\right)$ with $k\ge1$, $\tan 2x$ runs continuously from $-\infty$ to $+\infty$, so by the intermediate value theorem the two sides meet at least once. That gives infinitely many solutions.
3. $S$ is at most countable: on each such interval $(1+x^2)\tan 2x-x$ is real-analytic and not identically zero, so its zeros there are isolated, and a set of isolated points in an interval is countable. **Answer (c).**
4. (On the first piece $(0,\frac\pi4)$ there is no solution, because $\tan2x>2x>x\ge\frac{x}{1+x^2}$.) Option (d) fails by step 3, (a) and (b) by step 2.

### Check it by computer
```python
import numpy as np
from scipy.optimize import brentq
f = lambda x: (1 + x*x)*np.tan(2*x) - x
roots = []
for k in range(1, 8):
    a, b = k*np.pi/2 - np.pi/4 + 1e-9, k*np.pi/2 + np.pi/4 - 1e-9
    roots.append(round(brentq(f, a, b), 3))
print(roots)   # one root on each branch: 1.773, 3.278, 4.811, ...
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Intermediate value theorem](https://en.wikipedia.org/wiki/Intermediate_value_theorem)

## A5 | mcq | Real analysis · flat smooth functions | d
What is the dimension of the real vector space $V$ of infinitely differentiable $f:(-1,1)\to\mathbb R$ with $f^{(n)}(0)=0$ for every $n\ge0$?
- $0$
- $1$
- greater than one, but finite
- infinite

### Method 1: Shortcut, the classic flat function and its shifts
1. $\varphi(x)=e^{-1/x^2}$ for $x>0$ and $\varphi(x)=0$ for $x\le0$ is smooth, and every derivative vanishes at $0$. So $V\ne\{0\}$, and option (a) fails.
2. For $0<a<1$ put $\varphi_a(x)=\varphi(x-a)$. It is zero on $(-1,a]$, so it is flat at $0$ and lies in $V$.
3. Take $0<a_1<a_2<\dots<a_m<1$. On $(a_i,a_{i+1})$ the function $\varphi_{a_i}$ is positive while $\varphi_{a_{i+1}},\dots$ vanish, so a combination $\sum c_i\varphi_{a_i}=0$ forces $c_1=0$, then $c_2=0$, and so on. These $m$ functions are independent for every $m$.
4. Hence $V$ is infinite-dimensional. **Answer (d).**
5. (b) and (c) are the trap of thinking a function with all derivatives $0$ must be $0$ or nearly so; that is true for analytic functions, not smooth ones.

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Non-analytic smooth function](https://en.wikipedia.org/wiki/Non-analytic_smooth_function)

## A6 | mcq | Real analysis · limits of roots | c
For each positive integer $n$ let $a_n$ be the unique positive real root of $x^n+x^{n-1}+\dots+x-1=0$. Which is true?
- $(a_n)$ is unbounded
- $\lim a_n=0$
- $\lim a_n=1/2$
- $\lim a_n$ does not exist

### Method 1: Shortcut, sum the geometric series
1. The equation says $x+x^2+\dots+x^n=1$. For $x\ne1$ the left side is $\dfrac{x-x^{n+1}}{1-x}$, so the equation becomes $2x-1=x^{n+1}$.
2. The sum $x+\dots+x^n$ is increasing for $x>0$, is $0$ at $x=0$ and $n\ge1$ at $x=1$, so $0<a_n\le1$; for $n\ge2$, $x=\frac12$ gives a sum below $1$ and $x=0.62$ a sum above $1$, so $\frac12<a_n<0.62$.
3. Then $0<2a_n-1=a_n^{n+1}<0.62^{n+1}\to0$, so $a_n\to\frac12$. **Answer (c).**
4. (b) forgets that the term $x$ alone must make up most of the $1$; (a) and (d) are ruled out by the bounds in step 2.

### Check it by computer
```python
import numpy as np
for n in [2, 5, 10, 50]:
    r = [z.real for z in np.roots([1]*n + [-1]) if abs(z.imag) < 1e-9 and z.real > 0]
    print(n, round(r[0], 6))   # 0.618034, 0.50866, 0.500245, 0.5
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Geometric series](https://en.wikipedia.org/wiki/Geometric_series)

## A7 | mcq | Real analysis · limits via derivatives | d
Let $A$ be the set of $\lambda\in[0,1]$ for which $\lim_{p\to0}\dfrac{\log\left(\lambda2^p+(1-\lambda)3^p\right)}{p}=\lambda\log2+(1-\lambda)\log3$. What is $A$?
- $A=\{0,1\}$
- $A=\{0,\frac12,1\}$
- $A=\{0,\frac13,\frac12,\frac23,1\}$
- $A=[0,1]$

### Method 1: Shortcut, the limit is a derivative at $p=0$
1. Let $h(p)=\log\left(\lambda2^p+(1-\lambda)3^p\right)$. At $p=0$ the inside is $\lambda+(1-\lambda)=1$, so $h(0)=0$ and the limit is $h'(0)$.
2. $h'(p)=\dfrac{\lambda2^p\log2+(1-\lambda)3^p\log3}{\lambda2^p+(1-\lambda)3^p}$, so $h'(0)=\lambda\log2+(1-\lambda)\log3$.
3. This holds for every $\lambda\in[0,1]$. **Answer (d).**
4. Options (a) to (c) suggest the identity only holds at special values; the derivative shows it always holds. (The geometric-mean limit you may remember is for $h(p)/p$, which is exactly this.)

### Check it by computer
```python
import math
for lam in [0, 0.2, 0.5, 0.77, 1]:
    p = 1e-7
    print(lam, round(math.log(lam*2**p + (1-lam)*3**p)/p, 5), round(lam*math.log(2) + (1-lam)*math.log(3), 5))
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Generalized mean](https://en.wikipedia.org/wiki/Generalized_mean)

## A8 | mcq | Real analysis · uniform limits and discontinuities | b
Let $X\subseteq\mathbb R$ and let $f_n:X\to\mathbb R$ converge uniformly to $f$. Let $D_n$ be the set of points where $f_n$ is discontinuous and $D$ the set where $f$ is discontinuous. Which statement is correct?
- If each $D_n$ is finite, then $D$ is finite.
- If each $D_n$ has at most $7$ elements, then $D$ has at most $7$ elements.
- If each $D_n$ is uncountable, then $D$ is uncountable.
- None of the other three statements is correct.

### Method 1: Shortcut, a point where infinitely many $f_n$ are continuous is a point where $f$ is continuous
1. The usual $\varepsilon/3$ argument works one point at a time: if $f_n$ is continuous at $x$ for infinitely many $n$, then the uniform limit $f$ is continuous at $x$.
2. So every $x\in D$ lies in $D_n$ for all large $n$. If $D$ had $8$ points, then for large $n$ all $8$ would lie in $D_n$, which is impossible if $|D_n|\le7$. So (b) is true. **Answer (b).**
3. (a) fails: on $X=\mathbb R$ let $f=\sum_{k\ge1}2^{-k}\mathbf 1_{[k,\infty)}$ and $f_n$ its $n$-th partial sum. The error is at most $2^{-n}$, $D_n=\{1,\dots,n\}$ is finite, but $f$ jumps at every positive integer.
4. (c) fails: take $f=0$ and $f_n=\frac1n\mathbf 1_{\mathbb Q}$. Each $f_n$ is discontinuous everywhere, yet $f_n\to0$ uniformly. Since (b) holds, (d) is wrong too.

### Sources
- [Lesson: Uniform convergence](/lessons/uniform-convergence)
- [Uniform limit theorem](https://en.wikipedia.org/wiki/Uniform_limit_theorem)

## A9 | mcq | Topology · graphs and connectedness | a
For $f:\mathbb R\to\mathbb R$ consider (I) $f$ is continuous; (II) the graph $\{(x,f(x)):x\in\mathbb R\}$ is a connected subset of $\mathbb R^2$. Which statement is correct?
- (I) implies (II) but (II) does not imply (I).
- (II) implies (I) but (I) does not imply (II).
- (I) implies (II) and (II) implies (I).
- (I) does not imply (II), and (II) does not imply (I).

### Method 1: Shortcut, the image of a line, and the topologist's sine curve
1. (I) gives (II): the map $x\mapsto(x,f(x))$ is continuous when $f$ is, and the graph is its image of the connected set $\mathbb R$, so it is connected.
2. (II) does not give (I): let $f(x)=\sin(1/x)$ for $x\ne0$ and $f(0)=0$. This $f$ is not continuous at $0$.
3. Its graph is the union of two connected curves (over $x<0$ and over $x>0$) and the point $(0,0)$, which lies in the closure of each curve, because $\sin(1/x)=0$ at $x=\pm\frac1{k\pi}\to0$. A connected set together with points of its closure stays connected, so the graph is connected. **Answer (a).**
4. (b) and (d) deny the easy direction in step 1; (c) is the trap of believing a connected graph forces continuity.

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Topologist's sine curve](https://en.wikipedia.org/wiki/Topologist%27s_sine_curve)

## A10 | mcq | Combinatorics · Burnside's lemma | b
Each square of an $8\times8$ chessboard is coloured black or white. Two colourings are called equivalent if one becomes the other after rotating the board. How many equivalence classes are there?
- $2^{62}$
- $2^{62}+2^{30}+2^{15}$
- $2^{64}-2^{32}+2^{16}$
- $2^{63}-2^{31}+2^{15}$

### Method 1: Shortcut, Burnside: average the fixed colourings over the four rotations
1. The rotations by $0^\circ,90^\circ,180^\circ,270^\circ$ form a group of order $4$. The number of classes is the average number of colourings each rotation fixes.
2. The identity fixes all $2^{64}$. The half-turn pairs the $64$ squares into $32$ orbits, so it fixes $2^{32}$. Each quarter-turn groups them into $16$ orbits of size $4$ (no square is fixed, since $8$ is even), so each fixes $2^{16}$.
3. Classes $=\dfrac{2^{64}+2^{32}+2\cdot2^{16}}{4}=2^{62}+2^{30}+2^{15}$. **Answer (b).**
4. (a) divides by $4$ as if every class had four members, ignoring symmetric colourings; (c) and (d) have the wrong signs and sizes.

### Method 2: Check the formula on a small board
1. The same reasoning for a $4\times4$ board gives $\frac{2^{16}+2^8+2\cdot2^4}{4}=16456$ classes, which a direct count confirms below.

### Check it by computer
```python
import itertools
def rot(c, n):
    return tuple(c[(n - 1 - j)*n + i] for i in range(n) for j in range(n))
n, seen = 4, set()
for c in itertools.product((0, 1), repeat=n*n):
    r1 = rot(c, n); r2 = rot(r1, n); r3 = rot(r2, n)
    seen.add(min(c, r1, r2, r3))
print(len(seen), (2**16 + 2**8 + 2*2**4)//4, 2**62 + 2**30 + 2**15 == (2**64 + 2**32 + 2*2**16)//4)
```

### Sources
- [Lesson: Permutations and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Burnside's lemma](https://en.wikipedia.org/wiki/Burnside%27s_lemma)

## A11 | mcq | Combinatorics · surjections | b
How many maps from $\{1,2,\dots,10\}$ onto $\{1,2\}$ are there?
- $90$
- $1022$
- $98$
- $1024$

### Method 1: Shortcut, all maps minus the two constant ones
1. There are $2^{10}=1024$ maps from a $10$-element set to a $2$-element set.
2. A map fails to be onto exactly when it misses a value, that is when it is constant: $2$ such maps.
3. So there are $1024-2=1022$ surjections. **Answer (b).**
4. (d) forgets to remove the constant maps; (a) is $10\cdot9$ and (c) is $100-2$, neither of which counts maps.

### Check it by computer
```python
import itertools
print(sum(1 for f in itertools.product((1, 2), repeat=10) if set(f) == {1, 2}))   # 1022
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Surjective function](https://en.wikipedia.org/wiki/Surjective_function)

## A12 | mcq | Linear algebra · annihilating polynomials | c
Let $V$ be a vector space over a field $F$. Consider (I) $V$ is finite-dimensional; (II) for every linear map $T:V\to V$ there is a nonzero $p\in F[x]$ with $p(T)=0$. Which statement is correct?
- (I) implies (II) but (II) does not imply (I).
- (II) implies (I) but (I) does not imply (II).
- (I) implies (II) and (II) implies (I).
- (I) does not imply (II), and (II) does not imply (I).

### Method 1: Shortcut, Cayley–Hamilton one way, a shift map the other way
1. (I) gives (II): if $\dim V=n$, the characteristic polynomial of $T$ is nonzero of degree $n$ and kills $T$ by Cayley–Hamilton. (Or: the $n^2+1$ maps $\mathrm{Id},T,\dots,T^{n^2}$ in the $n^2$-dimensional space of linear maps must be dependent.)
2. (II) gives (I): suppose $V$ is infinite-dimensional. Choose a basis containing a sequence $e_1,e_2,\dots$ of distinct vectors, and let $T(e_i)=e_{i+1}$ and $T=0$ on the other basis vectors.
3. For a nonzero $p(x)=\sum_k c_kx^k$, $p(T)e_1=\sum_kc_ke_{k+1}\ne0$, since the $e_{k+1}$ are independent. So no nonzero polynomial kills this $T$, and (II) fails.
4. Both directions hold. **Answer (c).**
5. The identity map is killed by $x-1$ in any dimension, which makes (a) tempting; but (II) asks about every $T$, and the shift shows some $T$ escapes.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Cayley–Hamilton theorem](https://en.wikipedia.org/wiki/Cayley%E2%80%93Hamilton_theorem)

## A13 | mcq | Linear algebra · eigenvalues of the shift on polynomials | a
Let $T:\mathbb C[x]\to\mathbb C[x]$ be the $\mathbb C$-linear map $(Tf)(x)=f(x+1)$. How many eigenvalues does $T$ have?
- $1$
- finite but more than $1$
- countably infinite
- uncountable

### Method 1: Shortcut, compare leading coefficients
1. Suppose $f(x+1)=\lambda f(x)$ with $f\ne0$ of degree $d$ and leading coefficient $a$. The leading coefficient of $f(x+1)$ is also $a$, so $a=\lambda a$ and $\lambda=1$.
2. $\lambda=1$ really is an eigenvalue: constant polynomials satisfy $f(x+1)=f(x)$.
3. So $T$ has exactly one eigenvalue. **Answer (a).**
4. (Moreover $f(x+1)=f(x)$ forces $f-f(0)$ to vanish at every integer, so the eigenvectors are only the nonzero constants.) Options (b) to (d) guess that shifts behave like multiplication by $e^{\lambda}$, which would need non-polynomial functions such as $e^{cx}$.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Shift operator](https://en.wikipedia.org/wiki/Shift_operator)

## A14 | mcq | Linear algebra · maps on sequence spaces | b
Let $\mathbb R^{\mathbb N}$ be the space of real sequences $(x_0,x_1,\dots)$ and $T(x_0,x_1,x_2,\dots)=(x_0+x_1,\ x_1+x_2,\ \dots)$. Which statement is correct?
- The kernel of $T$ is infinite-dimensional.
- The image of $T$ is infinite-dimensional.
- The quotient $\mathbb R^{\mathbb N}/T(\mathbb R^{\mathbb N})$ is infinite-dimensional.
- None of the other three statements is correct.

### Method 1: Shortcut, solve $T(x)=y$ term by term
1. Given any $y$, choose $x_0=0$ and then $x_{n+1}=y_n-x_n$ for $n\ge0$. This $x$ satisfies $x_n+x_{n+1}=y_n$, so $T$ is onto.
2. So the image is all of $\mathbb R^{\mathbb N}$, which is infinite-dimensional. **Answer (b).**
3. (c) fails: the quotient by the whole space is $\{0\}$.
4. (a) fails: $T(x)=0$ means $x_{n+1}=-x_n$, so $x=x_0(1,-1,1,-1,\dots)$; the kernel is $1$-dimensional. Since (b) holds, (d) is wrong.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Kernel (linear algebra)](https://en.wikipedia.org/wiki/Kernel_(linear_algebra))

## A15 | mcq | Linear algebra · isomorphisms over different fields | c
Which statement about linear isomorphisms $\mathbb C^2\to\mathbb C$ is correct?
- There is a $\mathbb C$-linear isomorphism $\mathbb C^2\to\mathbb C$.
- There is no $\mathbb C$-linear isomorphism $\mathbb C^2\to\mathbb C$, but there is an $\mathbb R$-linear one.
- There is no $\mathbb R$-linear isomorphism $\mathbb C^2\to\mathbb C$, but there is a $\mathbb Q$-linear one.
- None of the other three statements is correct.

### Method 1: Shortcut, compare dimensions over each field
1. Over $\mathbb C$ the dimensions are $2$ and $1$; over $\mathbb R$ they are $4$ and $2$. Different dimensions, so no isomorphism over $\mathbb C$ or $\mathbb R$. This rules out (a) and (b).
2. Over $\mathbb Q$: $\mathbb C$ is uncountable while any $\mathbb Q$-space of countable dimension is countable, so a Hamel basis $B$ of $\mathbb C$ over $\mathbb Q$ is infinite, and $|\mathbb C|=|B|$ (finite combinations from an infinite $B$ number $|B|$). So $\dim_{\mathbb Q}\mathbb C=\mathfrak c$, the cardinality of the continuum.
3. $\mathbb C^2$ has basis $B\times\{1,2\}$, also of cardinality $\mathfrak c$. Vector spaces over the same field with bases of equal size are isomorphic, so a $\mathbb Q$-linear isomorphism exists. **Answer (c).**
4. The $\mathbb Q$-isomorphism uses a Hamel basis (the axiom of choice); it cannot be written down explicitly, which is why (d) can look tempting.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Hamel dimension](https://en.wikipedia.org/wiki/Dimension_(vector_space))

## A16 | mcq | Linear algebra · diagonalisability | a
Which of these describes the matrix $A=\begin{pmatrix}4&-3&-3\\3&-2&-3\\-1&1&2\end{pmatrix}$?
- diagonalizable
- nilpotent
- idempotent
- none of the other three options

### Method 1: Shortcut, the repeated eigenvalue has a two-dimensional eigenspace
1. $\operatorname{tr}A=4$. The characteristic polynomial works out to $(t-1)^2(t-2)$, so the eigenvalues are $1,1,2$.
2. $A-\mathrm{Id}=\begin{pmatrix}3&-3&-3\\3&-3&-3\\-1&1&1\end{pmatrix}$: every row is a multiple of $(1,-1,-1)$, so its rank is $1$ and the eigenspace for $1$ has dimension $3-1=2$.
3. With the eigenvalue $2$ contributing one more independent eigenvector, there is a basis of eigenvectors. **Answer (a).**
4. (b) fails because a nilpotent matrix has only the eigenvalue $0$; (c) fails because an idempotent has eigenvalues only $0$ and $1$, not $2$. Since (a) holds, (d) is wrong.

### Check it by computer
```python
import sympy as sp
A = sp.Matrix([[4, -3, -3], [3, -2, -3], [-1, 1, 2]])
print(sp.factor(A.charpoly().as_expr()), A.is_diagonalizable(), A*A == A)   # (lambda - 2)*(lambda - 1)**2  True  False
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Diagonalizable matrix](https://en.wikipedia.org/wiki/Diagonalizable_matrix)

## A17 | mcq | Linear algebra · similarity of 3 by 3 matrices | c
Which condition is necessary and sufficient for two real $3\times3$ matrices $A,B$ to be similar (that is, $PAP^{-1}=B$ for some invertible real $P$)?
- They have the same characteristic polynomial.
- They have the same minimal polynomial.
- They have the same minimal and characteristic polynomials.
- None of the other three conditions.

### Method 1: Shortcut, in size 3 the two polynomials pin down the Jordan form
1. Similar matrices share both polynomials, so each condition is necessary; the question is which is enough.
2. (a) is not enough: $\begin{pmatrix}0&1&0\\0&0&0\\0&0&0\end{pmatrix}$ and the zero matrix both have characteristic polynomial $t^3$ but are not similar.
3. (b) is not enough: $\operatorname{diag}(1,1,2)$ and $\operatorname{diag}(1,2,2)$ both have minimal polynomial $(t-1)(t-2)$ but different characteristic polynomials.
4. (c) is enough: the characteristic polynomial gives each eigenvalue's total multiplicity (at most $3$), and the minimal polynomial gives the largest Jordan block for it. With multiplicity at most $3$, these two numbers fix the block sizes ($3$; $2+1$; $1+1+1$). So the complex Jordan forms agree, and real matrices similar over $\mathbb C$ are similar over $\mathbb R$. **Answer (c).**
5. In size $4$ this fails ($2+2$ versus $2+1+1$), which is why the question says $3\times3$.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Jordan normal form](https://en.wikipedia.org/wiki/Jordan_normal_form)

## A18 | mcq | Algebra · integer-valued polynomials | b
In the additive group $\mathbb Q[x]$ let $A$ be the integer polynomials of degree at most $2$, and $B$ the rational polynomials $p$ of degree at most $2$ with $p(\mathbb Z)\subseteq\mathbb Z$. What is the index $[B:A]$?
- $1$
- $2$
- $4$
- none of the other three options

### Method 1: Shortcut, binomial-coefficient basis
1. $B$ has the $\mathbb Z$-basis $1,\ x,\ \binom x2=\frac{x(x-1)}2$: any $p\in B$ equals $p(0)+\big(p(1)-p(0)\big)x+\big(p(2)-2p(1)+p(0)\big)\binom x2$, with integer coefficients (Newton's forward differences).
2. $A$ has the $\mathbb Z$-basis $1,x,x^2=x+2\binom x2$.
3. In the basis of $B$, the basis of $A$ is given by the matrix with rows $(1,0,0),(0,1,0),(0,1,2)$, of determinant $2$. The index of a full-rank sublattice equals the absolute value of this determinant. **Answer (b).**
4. Concretely, $B=A\cup\left(\binom x2+A\right)$: the two cosets are the polynomials with $x^2$-coefficient in $\mathbb Z$ or in $\frac12+\mathbb Z$. (a) forgets $\frac{x(x-1)}2$; (c) would need two independent halves.

### Check it by computer
```python
import sympy as sp
M = sp.Matrix([[1, 0, 0], [0, 1, 0], [0, 1, 2]])   # 1, x, x^2 in the basis 1, x, C(x,2)
print(abs(M.det()))   # 2
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Integer-valued polynomial](https://en.wikipedia.org/wiki/Integer-valued_polynomial)

## A19 | mcq | Group theory · power maps | b
Let $G$ be any group of order $2021$. For which $m$ is $g\mapsto g^m$ a bijection $G\to G$?
- $43$
- $45$
- $47$
- none of the other three options

### Method 1: Shortcut, the power map is bijective exactly when $\gcd(m,|G|)=1$
1. $2021=43\cdot47$.
2. If $\gcd(m,2021)=1$, write $um+v\cdot2021=1$. Then $(g^m)^u=g^{1-2021v}=g$ by Lagrange, so $g\mapsto g^u$ inverts the map.
3. If $43\mid m$: by Cauchy's theorem $G$ has an element $h\ne e$ of order $43$, and $h^m=e=e^m$, so the map is not one-to-one. The same holds for $47$.
4. $\gcd(45,2021)=1$, while $43$ and $47$ divide $2021$. **Answer (b).**
5. (d) is wrong because (b) works for every group of this order, abelian or not.

### Check it by computer
```python
from math import gcd
print([(m, gcd(m, 2021)) for m in (43, 45, 47)])   # only 45 is coprime to 2021
```

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [Cauchy's theorem (group theory)](https://en.wikipedia.org/wiki/Cauchy%27s_theorem_(group_theory))

## A20 | mcq | Group theory · subgroups of a plane over a finite field | b
How many subgroups does $(\mathbb Z/13\mathbb Z)\times(\mathbb Z/13\mathbb Z)$ have?
- $13$
- $16$
- $4$
- $25$

### Method 1: Shortcut, subgroups are subspaces of $\mathbb F_{13}^2$
1. Every subgroup is closed under adding an element to itself, so it is an $\mathbb F_{13}$-subspace. By Lagrange its order is $1$, $13$ or $169$.
2. Order $1$ and order $169$ give one subgroup each.
3. A subgroup of order $13$ is a line through the origin. The $168$ nonzero vectors fall into lines of $12$ nonzero vectors each, giving $168/12=14$ lines.
4. Total $1+14+1=16$. **Answer (b).**
5. (a) counts only $13$ lines, forgetting that there are $p+1$ of them; (c) counts only the obvious four (trivial, whole, and the two axes).

### Check it by computer
```python
p = 13
lines = {frozenset(((k*a) % p, (k*b) % p) for k in range(p)) for a in range(p) for b in range(p) if (a, b) != (0, 0)}
print(len(lines) + 2)   # 16
```

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [Elementary abelian group](https://en.wikipedia.org/wiki/Elementary_abelian_group)

## B1 | tf | Real analysis · mean-square convergence versus pointwise | F
If each $f_n:[0,1]\to\mathbb R$ is continuous and $\int_0^1f_n(x)^2\,dx\to0$, then $f_n\!\left(\frac12\right)\to0$.

### Method 1: Shortcut, a spike that gets thinner but not shorter
1. Let $f_n(x)=\max\left(0,\ 1-n\left|x-\tfrac12\right|\right)$, a tent of height $1$ and base width $\frac2n$ centred at $\frac12$.
2. $\int_0^1f_n^2=2\int_0^{1/n}(1-nt)^2\,dt=\dfrac2{3n}\to0$.
3. But $f_n\left(\frac12\right)=1$ for every $n$. The statement fails. **False.**
4. Small integrals control how much area a function has, not its value at a single point.

### Check it by computer
```python
import numpy as np
x = np.linspace(0, 1, 2000001)
for n in [10, 100, 1000]:
    f = np.maximum(0, 1 - n*abs(x - 0.5))
    print(n, round(np.trapezoid(f*f, x), 6), f[1000000])   # integral 2/(3n), value at 1/2 stays 1
```

### Sources
- [Lesson: Uniform convergence](/lessons/uniform-convergence)
- [Modes of convergence](https://en.wikipedia.org/wiki/Modes_of_convergence)

## B2 | tf | Metric spaces · no expanding maps on compact spaces | T
If $(X,d)$ is an infinite compact metric space, there is no map $f:X\to X$ (continuous or not) with $d(f(x),f(y))>d(x,y)$ for all $x\ne y$.

### Method 1: Shortcut, orbits come back close to where they started
1. Suppose such an $f$ exists and fix $x\ne y$. In the compact space $X\times X$ the sequence $\left(f^n(x),f^n(y)\right)$ has a convergent subsequence, so for any $\varepsilon>0$ there are $k<l$ with $d\left(f^kx,f^lx\right)<\varepsilon$ and $d\left(f^ky,f^ly\right)<\varepsilon$.
2. Put $m=l-k\ge1$. Since $f$ never shrinks distances, applying it $k$ times gives $d\left(x,f^mx\right)\le d\left(f^kx,f^{k+m}x\right)<\varepsilon$, and likewise $d(y,f^my)<\varepsilon$.
3. So $d\left(f^mx,f^my\right)\le d(x,y)+2\varepsilon$. Not shrinking also gives $d(fx,fy)\le d\left(f^mx,f^my\right)$, hence $d(fx,fy)\le d(x,y)+2\varepsilon$ for every $\varepsilon$.
4. Then $d(fx,fy)\le d(x,y)$, contradicting $d(fx,fy)>d(x,y)$. No such $f$ exists. **True.**
5. Continuity was never used, which is why the statement allows any $f$.

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Compact space](https://en.wikipedia.org/wiki/Compact_space)

## B3 | tf | Topology · separability of closed sets | T
Every infinite closed subset of $\mathbb R^n$ is the closure of a countable set.

### Method 1: Shortcut, pick one point in each rational ball
1. Let $F$ be closed. List the countably many open balls with rational centre and rational radius.
2. For each such ball that meets $F$, choose one point of $F$ in it. This gives a countable set $D\subseteq F$.
3. Every point of $F$ has points of $D$ arbitrarily close (shrink a rational ball around it), so $F\subseteq\overline D$. And $\overline D\subseteq F$ because $F$ is closed. So $F=\overline D$. **True.**
4. The word "infinite" plays no part; a finite closed set is its own countable dense subset.

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Separable space](https://en.wikipedia.org/wiki/Separable_space)

## B4 | tf | Metric spaces · cardinality of compact spaces | T
If $X$ is a compact metric space, there is a surjective (not necessarily continuous) map $\mathbb R\to X$.

### Method 1: Shortcut, compact metric spaces have at most continuum many points
1. A compact metric space is separable: for each $k$, finitely many balls of radius $\frac1k$ cover it, and their centres over all $k$ form a countable dense set $D$.
2. Every point of $X$ is the limit of a sequence in $D$, so $|X|\le|D^{\mathbb N}|\le\aleph_0^{\aleph_0}=|\mathbb R|$.
3. So there is an injection $X\to\mathbb R$. Taking $X$ nonempty, send each image point back to its preimage and everything else to a fixed point of $X$: this is a surjection $\mathbb R\to X$. **True.**
4. The key is that no continuity is asked for; only the number of points matters.

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Cardinality of the continuum](https://en.wikipedia.org/wiki/Cardinality_of_the_continuum)

## B5 | tf | Metric spaces · isometries of compact spaces | T
If $X$ is a compact metric space, every isometry $f:X\to X$ is onto.

### Method 1: Shortcut, a missed point would push the orbit apart forever
1. Suppose $x\notin f(X)$. The image $f(X)$ is compact (isometries are continuous), so $\varepsilon=d\left(x,f(X)\right)>0$.
2. Let $x_n=f^n(x)$. For $m<n$, $d(x_m,x_n)=d\left(x,f^{n-m}(x)\right)\ge\varepsilon$, because $f$ preserves distances and $f^{n-m}(x)\in f(X)$.
3. So no two terms of $(x_n)$ are within $\varepsilon$, and it has no convergent subsequence, contradicting compactness. Hence $f$ is onto. **True.**
4. Without compactness this fails: $x\mapsto x+1$ on $[0,\infty)$ is an isometry that misses $[0,1)$.

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Isometry](https://en.wikipedia.org/wiki/Isometry)

## B6 | tf | Metric spaces · symmetric-difference metric | F
On the finite subsets of $\mathbb Z$ put $d(A,B)=$ the number of elements of $(A\cup B)\setminus(A\cap B)$. This metric space has an isometry into $\mathbb R^n$ for some $n$.

### Method 1: Shortcut, infinitely many points all at the same distance
1. The singletons $\{k\}$, $k\in\mathbb Z$, satisfy $d(\{j\},\{k\})=2$ for $j\ne k$.
2. An isometry into $\mathbb R^n$ would give infinitely many points, all within distance $2$ of the first one and pairwise $2$ apart.
3. They lie in a bounded set, so by Bolzano–Weierstrass two of them are closer than $2$. Contradiction. **False.**
4. Even four points fail: $\{1\}$ is at distance $1$ from both $\emptyset$ and $\{1,2\}$, which are $2$ apart, so in $\mathbb R^n$ it must be the midpoint of their segment (equality in the triangle inequality). The same holds for $\{2\}$, so both would land on the same point, yet $d(\{1\},\{2\})=2$.

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Bolzano–Weierstrass theorem](https://en.wikipedia.org/wiki/Bolzano%E2%80%93Weierstrass_theorem)

## B7 | tf | Linear algebra · paths of idempotent matrices | F
There is a continuous $f:[0,1]\to\{A\in\mathrm M_2(\mathbb R):A^2=A\}$ with $f(0)=0$ and $f(1)=\mathrm{Id}$.

### Method 1: Shortcut, the trace of an idempotent is its rank
1. An idempotent $A$ has eigenvalues only $0$ and $1$ and is diagonalisable (its minimal polynomial divides $t^2-t$), so $\operatorname{tr}A=\operatorname{rank}A\in\{0,1,2\}$.
2. $t\mapsto\operatorname{tr}f(t)$ is continuous on the connected set $[0,1]$ and takes only integer values, so it is constant.
3. But $\operatorname{tr}f(0)=0$ and $\operatorname{tr}f(1)=2$. No such path exists. **False.**
4. So the idempotents split by rank into three separate pieces: $\{0\}$, $\{\mathrm{Id}\}$ and the rank-one idempotents (projections onto a line), and no path joins two of them.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Idempotent matrix](https://en.wikipedia.org/wiki/Idempotent_matrix)

## B8 | tf | Real analysis · fixed points of monotone maps | T
If $f:[0,1]\to\mathbb R$ is increasing (not necessarily continuous) with $f(0)>0$ and $f(1)<1$, then $f(x)=x$ for some $x\in[0,1]$.

### Method 1: Shortcut, take the last point where $f$ is not below the diagonal
1. Let $S=\{x\in[0,1]: f(x)\ge x\}$. It contains $0$; let $s=\sup S$.
2. For each $x\in S$, $x\le s$, so $f(s)\ge f(x)\ge x$. Taking the supremum over $x\in S$ gives $f(s)\ge s$.
3. Also $0\le s\le f(s)\le f(1)<1$, so $f(s)\in[0,1]$, and monotonicity gives $f(f(s))\ge f(s)$. Thus $f(s)\in S$, so $f(s)\le s$.
4. Hence $f(s)=s$. **True.**
5. This is the one-dimensional case of the Knaster–Tarski fixed point theorem; monotonicity replaces continuity.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Knaster–Tarski theorem](https://en.wikipedia.org/wiki/Knaster%E2%80%93Tarski_theorem)

## B9 | tf | Number theory · divisibility of powers | F
The set of $(x,y)\in\mathbb N\times\mathbb N$ with $x^y\mid y^x$, $x\ne y$, $xy\ne0$, $x\ne1$ is finite.

### Method 1: Shortcut, let $x$ be a power of $y$
1. Take $y=2$ and $x=2^k$ with $k\ge2$. Then $x^y=2^{2k}$ and $y^x=2^{2^k}$.
2. $2k\le2^k$ for every $k\ge2$, so $x^y\mid y^x$. Also $x\ne y$, $xy\ne0$ and $x\ne1$.
3. This gives infinitely many pairs $(4,2),(8,2),(16,2),\dots$. **False.**
4. The tempting pair $(2,4)$ suggests solutions are rare, but the condition only needs the exponent on the left to be small, which happens whenever $y<x$ and $x$ is a high power of $y$.

### Check it by computer
```python
pairs = [(x, y) for x in range(2, 200) for y in range(1, 200) if x != y and (y**x) % (x**y) == 0]
print(len(pairs), pairs[:8])   # hundreds of pairs below 200, e.g. (4,2), (8,2), (9,3)
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Divisor](https://en.wikipedia.org/wiki/Divisor)

## B10 | tf | Geometry · ruler-and-compass constructions | T
Given a segment of length $L$, a triangle of perimeter $L$ with angles $105^\circ$, $45^\circ$ and $30^\circ$ can be constructed with straightedge and compass.

### Method 1: Shortcut, build any triangle with these angles, then rescale
1. The angles $60^\circ$ (equilateral triangle) and $90^\circ$ (perpendicular) are constructible, and so are their halves $30^\circ$ and $45^\circ$. So on any base we can draw a triangle $T'$ with angles $45^\circ$ and $30^\circ$ at the ends; its third angle is $105^\circ$.
2. Lay the three sides of $T'$ end to end on a line to get a segment of length $P'$, its perimeter.
3. By the intercept theorem (drawing parallels), divide the given segment $L$ in the same ratios as the three sides inside $P'$. The three pieces have lengths proportional to the sides of $T'$ and add up to $L$.
4. A triangle with these three side lengths exists (they satisfy the triangle inequality, being a scaled copy of $T'$) and is constructed with the compass. It has perimeter $L$ and the required angles. **True.**

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Straightedge and compass construction](https://en.wikipedia.org/wiki/Straightedge_and_compass_construction)

## B11 | tf | Linear algebra · span of nilpotent matrices | T
For every positive integer $n$, the real vector space $\mathrm M_n(\mathbb R)$ is not spanned by nilpotent matrices.

### Method 1: Shortcut, every nilpotent matrix has trace zero
1. A nilpotent matrix has all eigenvalues $0$, so its trace (the sum of the eigenvalues) is $0$.
2. The trace is linear, so every combination of nilpotent matrices also has trace $0$.
3. $\mathrm{Id}$ has trace $n\ne0$, so it is not in the span. The span is at most the $(n^2-1)$-dimensional space of trace-zero matrices. **True.**
4. In fact nilpotents span exactly the trace-zero matrices for $n\ge2$ (for $n=1$ the only nilpotent is $0$), but that space is still proper.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Nilpotent matrix](https://en.wikipedia.org/wiki/Nilpotent_matrix)

## B12 | tf | Linear algebra · finite matrix semigroups | T
If $S\subseteq\mathrm M_n(\mathbb R)$ is a nonempty finite set closed under multiplication, then some $A\in S$ has integer trace.

### Method 1: Shortcut, some power of any element is idempotent
1. Take $B\in S$. Its powers $B,B^2,B^3,\dots$ all lie in the finite set $S$, so $B^i=B^j$ for some $i<j$. Then the powers repeat with period $p=j-i$ from $B^i$ onwards.
2. Choose $k\ge i$ that is a multiple of $p$. Then $B^{2k}=B^{k+k}=B^k$, so $E=B^k\in S$ satisfies $E^2=E$.
3. An idempotent is diagonalisable with eigenvalues $0$ and $1$, so $\operatorname{tr}E=\operatorname{rank}E$, an integer. **True.**
4. The idempotent found may be $0$; its trace $0$ still counts as an integer. Only one element of $S$ is promised integer trace, not all of them.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Idempotent matrix](https://en.wikipedia.org/wiki/Idempotent_matrix)

## B13 | tf | Linear algebra · invariant subspaces over the rationals | F
For every linear map $T:\mathbb Q^4\to\mathbb Q^4$ there is a nonzero proper subspace $V$ with $T(V)\subseteq V$.

### Method 1: Shortcut, a companion matrix of an irreducible polynomial
1. Take $T$ to be the companion matrix of $t^4-2$, which is irreducible over $\mathbb Q$ by Eisenstein's criterion at $2$. Its characteristic polynomial is $t^4-2$.
2. If $V$ were invariant with $\dim V=k\in\{1,2,3\}$, the characteristic polynomial of $T|_V$ would be a rational factor of $t^4-2$ of degree $k$.
3. No such factor exists, so $T$ has no nonzero proper invariant subspace. **False.**
4. Over $\mathbb C$ the statement would be true (there is always an eigenvector); over $\mathbb R$ it holds in even dimension $4$ too (a real or a complex-pair eigenvalue gives an invariant line or plane). The rationals are special.

### Check it by computer
```python
import sympy as sp
t = sp.symbols('t')
C = sp.Matrix([[0, 0, 0, 2], [1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0]])
print(C.charpoly(t).as_expr(), sp.Poly(t**4 - 2, t).is_irreducible)   # t**4 - 2  True
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Invariant subspace](https://en.wikipedia.org/wiki/Invariant_subspace)

## B14 | tf | Group theory · cyclic automorphism groups | T
If $G$ is a finite group whose automorphism group $\operatorname{Aut}(G)$ is cyclic, then $G$ is abelian.

### Method 1: Shortcut, inner automorphisms form $G/Z(G)$
1. The inner automorphisms $x\mapsto gxg^{-1}$ form a subgroup $\operatorname{Inn}(G)\cong G/Z(G)$ of $\operatorname{Aut}(G)$.
2. A subgroup of a cyclic group is cyclic, so $G/Z(G)$ is cyclic.
3. If $G/Z(G)$ is generated by $gZ(G)$, every element is $g^az$ with $z$ central, and any two such elements commute. So $G$ is abelian. **True.**
4. The converse fails: $(\mathbb Z/2)^2$ is abelian with $\operatorname{Aut}\cong S_3$, not cyclic.

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Inner automorphism](https://en.wikipedia.org/wiki/Inner_automorphism)

## B15 | tf | Group theory · counting subgroups | T
There is a countable group with uncountably many subgroups.

### Method 1: Shortcut, choose which coordinates to allow
1. Let $G=\bigoplus_{n\in\mathbb N}\mathbb Z/2$, the sequences of $0$s and $1$s with finitely many $1$s under coordinatewise addition. It is countable (finite subsets of $\mathbb N$ are countable).
2. For each set $A\subseteq\mathbb N$ let $H_A$ be the sequences that are $0$ outside $A$. It is a subgroup, and $H_A$ contains the unit vector $e_n$ exactly when $n\in A$, so different $A$ give different subgroups.
3. There are uncountably many sets $A$, hence uncountably many subgroups. **True.**
4. The additive group $\mathbb Q$ works too: for each set $P$ of primes, the fractions whose denominators use only primes in $P$ form a different subgroup.

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [Direct sum of groups](https://en.wikipedia.org/wiki/Direct_sum_of_groups)

## B16 | tf | Ring theory · quotients of the Gaussian integers | F
There is a nonzero ideal $I\subseteq\mathbb Z[i]$ with $\mathbb Z[i]/I$ infinite.

### Method 1: Shortcut, every nonzero ideal contains a nonzero integer
1. Pick $\alpha\ne0$ in $I$. Then $m=\alpha\bar\alpha=|\alpha|^2$ is a positive integer, and it lies in $I$ because $\bar\alpha\in\mathbb Z[i]$.
2. So $(m)\subseteq I$, and $\mathbb Z[i]/I$ is a quotient of $\mathbb Z[i]/(m)$.
3. $\mathbb Z[i]/(m)$ has exactly $m^2$ elements ($a+bi$ with $a,b$ taken mod $m$), so $\mathbb Z[i]/I$ is finite. **False.**
4. In fact $|\mathbb Z[i]/(\alpha)|=|\alpha|^2$; infinite quotients such as $\mathbb Z[x]/(2)$ only arise in rings of dimension two or more.

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Gaussian integer](https://en.wikipedia.org/wiki/Gaussian_integer)

## B17 | tf | Ring theory · zero divisors and embeddings | F
There is an injective ring homomorphism $\mathbb Q[x,y]/(x^2-y^2)\to\mathbb Q[x,y]/(x-y^2)$.

### Method 1: Shortcut, a ring with zero divisors cannot sit inside a domain
1. The target is $\mathbb Q[x,y]/(x-y^2)\cong\mathbb Q[y]$ (substitute $x=y^2$), an integral domain.
2. In the source, $(x-y)(x+y)=x^2-y^2=0$, while $x-y$ and $x+y$ are nonzero there (a nonzero multiple of $x^2-y^2$ has degree at least $2$).
3. An injective $\varphi$ would send them to nonzero elements with product $\varphi(0)=0$ in a domain, which is impossible. **False.**
4. An injective map the other way does exist: $\mathbb Q[y]\to\mathbb Q[x,y]/(x^2-y^2)$, $y\mapsto y$. The obstruction is only in the direction asked.

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Integral domain](https://en.wikipedia.org/wiki/Integral_domain)

## B18 | tf | Number theory · exponents of unit groups | F
The set of $n\in\mathbb N$ such that $n\mid a^3-1$ for every integer $a$ with $\gcd(a,n)=1$ is infinite.

### Method 1: Shortcut, try $a=-1$
1. $a=-1$ is coprime to every $n\ge1$, and $(-1)^3-1=-2$. So $n$ must divide $2$: $n\in\{1,2\}$.
2. Both work ($n=1$ trivially; for $n=2$, odd $a$ gives even $a^3-1$). And $n=0$ fails, since $a=-1$ is coprime to $0$ but $-2\ne0$.
3. The set is $\{1,2\}$, which is finite. **False.**
4. In group language: for $n\ge3$ the unit group mod $n$ contains $-1$ of order $2$, so its exponent is even and can never divide $3$.

### Check it by computer
```python
from math import gcd
print([n for n in range(1, 500) if all((a**3 - 1) % n == 0 for a in range(1, n + 1) if gcd(a, n) == 1)])   # [1, 2]
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Carmichael function](https://en.wikipedia.org/wiki/Carmichael_function)

## B19 | tf | Ring theory · kernels of evaluation maps | T
The integer polynomials whose coefficients add up to $0$ form an ideal of $\mathbb Z[x]$.

### Method 1: Shortcut, the sum of coefficients is the value at $1$
1. For $p\in\mathbb Z[x]$ the sum of its coefficients is $p(1)$.
2. Evaluation at $1$ is a ring homomorphism $\mathbb Z[x]\to\mathbb Z$.
3. The set in question is its kernel, and every kernel of a ring homomorphism is an ideal. It is the ideal $(x-1)$. **True.**

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Ideal (ring theory)](https://en.wikipedia.org/wiki/Ideal_(ring_theory))

## B20 | tf | Real analysis · periodic functions with the same limit | T
Let $c_1,c_2>0$ and let $f,g:\mathbb R\to\mathbb R$ (not necessarily continuous) satisfy $f(x+c_1)=f(x)$ and $g(x+c_2)=g(x)$ for all $x$. If $f(x)-g(x)\to0$ as $x\to\infty$, then $f=g$.

### Method 1: Shortcut, move along one period at a time
1. Let $h=f-g$ and fix $x$. For integers $n,m\ge0$, the periods give $h(x+nc_1+mc_2)=f(x+mc_2)-g(x+nc_1)$.
2. Fix $m$ and let $n\to\infty$: the left side tends to $0$, so $g(x+nc_1)\to f(x+mc_2)$. With $m=0$ this limit is $f(x)$, so $f(x+mc_2)=f(x)$ for every $m\ge0$.
3. Then $f(x)-g(x)=f(x+mc_2)-g(x+mc_2)=h(x+mc_2)\to0$ as $m\to\infty$, so $f(x)=g(x)$. **True.**
4. No continuity and no relation between $c_1$ and $c_2$ is needed; the limit at infinity alone forces the two periodic functions to agree.

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Periodic function](https://en.wikipedia.org/wiki/Periodic_function)
