---
id: tifr-2024-maths
exam: tifr
year: 2024
subject: Mathematics
title: TIFR GS 2024, Mathematics
paper: https://www.tifr.res.in/academics/docs/past_QP/GS2024_QP_Maths.pdf
source: official
status: verified
key: TIFR's published version of the paper, which ticks the correct option of every Part A question; every answer here was checked against it.
marking: Part A is multiple choice with four options and one right answer. The marks for each part are set in TIFR's exam instructions for that year, so check the official instructions for the exact scheme.
notes: Questions are restated in our own words; open the official paper for the exact wording. ℕ includes 0. Rings have a 1 and ring maps send 1 to 1. #A is the number of elements of A.
---

## A1 | mcq | Group theory · small orders | b
How many even positive integers $n$ have the property that every group of order $n$ is abelian?
- $1$
- $2$
- Greater than $2$, but finite
- Infinite

### Method 1: Shortcut, a dihedral group exists for every even order from $6$ on
1. If $n$ is even and $n\ge 6$, write $n=2m$ with $m\ge3$. The dihedral group $D_m$ (symmetries of a regular $m$-gon) has order $2m=n$ and is not abelian, since a rotation and a reflection do not commute.
2. So only $n=2$ and $n=4$ can work.
3. Order $2$: only $\mathbb Z/2$. Order $4$: only $\mathbb Z/4$ and $\mathbb Z/2\times\mathbb Z/2$, both abelian (every group of order $p^2$ is abelian).
4. That gives exactly two values, $n=2$ and $n=4$. **Answer (b).**
5. Option (a) forgets $n=4$; options (c) and (d) forget the dihedral groups.

### Check it by computer
```python
from sympy.combinatorics.named_groups import DihedralGroup
for m in range(3, 8):
    G = DihedralGroup(m)
    print(2*m, G.order(), G.is_abelian)  # order 2m, False each time
```

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [Dihedral group](https://en.wikipedia.org/wiki/Dihedral_group)

## A2 | mcq | Real analysis · Rolle's theorem | b
Fix a positive integer $n$ and let $S$ be the set of real polynomials of degree at most $n$. For $g\in S$ let $A_g=\{x\in\mathbb R : e^x=g(x)\}$. Put $m=\min\{\#A_g : g\in S\}$ and $M=\max\{\#A_g : g\in S\}$. Then
- $m=0$, $M=n$
- $m=0$, $M=n+1$
- $m=1$, $M=n$
- $m=1$, $M=n+1$

### Method 1: Shortcut, differentiate $n+1$ times
1. Let $h(x)=e^x-g(x)$. Differentiating $n+1$ times kills $g$, so $h^{(n+1)}(x)=e^x>0$ has no zero.
2. By Rolle's theorem, if $h$ had $n+2$ zeros then $h'$ would have $n+1$, and so on down to $h^{(n+1)}$ having one. Impossible, so $\#A_g\le n+1$.
3. The bound is reached: pick any $n+1$ distinct points and let $g$ be the polynomial of degree at most $n$ that agrees with $e^x$ there (Lagrange interpolation). Then $A_g$ has exactly $n+1$ points. So $M=n+1$.
4. The constant $g=-1$ is in $S$ and $e^x=-1$ has no solution, so $m=0$. **Answer (b).**
5. Options (c) and (d) miss that $g$ may sit below $e^x$ everywhere; (a) misses the interpolation example.

### Check it by computer
```python
import numpy as np
n = 4
pts = np.array([-2.0, -1.0, 0.0, 1.0, 2.0])      # n+1 points
c = np.polyfit(pts, np.exp(pts), n)              # degree-n interpolant
x = np.linspace(-6, 6, 2000001)
h = np.exp(x) - np.polyval(c, x)
print(int(np.sum(np.sign(h[:-1]) != np.sign(h[1:]))))  # 5 = n+1 crossings
```

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Rolle's theorem](https://en.wikipedia.org/wiki/Rolle%27s_theorem)

## A3 | mcq | Linear algebra · real and complex dimension | c
Let $V,W$ be nonzero finite-dimensional complex vector spaces. Let $m$ be the real dimension of the space of $\mathbb C$-linear maps $V\to W$, and $n$ the real dimension of the space of $\mathbb R$-linear maps $V\to W$. Then
- $n=m$
- $2n=m$
- $n=2m$
- $4n=m$

### Method 1: Shortcut, count real parameters in each matrix
1. Say $\dim_{\mathbb C}V=a$ and $\dim_{\mathbb C}W=b$. A $\mathbb C$-linear map is a $b\times a$ complex matrix: $ab$ complex entries, so $m=2ab$ real parameters.
2. As real spaces, $\dim_{\mathbb R}V=2a$ and $\dim_{\mathbb R}W=2b$. An $\mathbb R$-linear map is a $2b\times 2a$ real matrix, so $n=4ab$.
3. Hence $n=2m$. **Answer (c).**
4. Option (b) has the inequality the wrong way round: every $\mathbb C$-linear map is $\mathbb R$-linear, so $m\le n$. Option (d) forgets that $m$ is already counted over $\mathbb R$.

### Method 2: Check with $V=W=\mathbb C$
1. $\mathbb C$-linear maps $\mathbb C\to\mathbb C$ are $z\mapsto cz$: one complex number, real dimension $m=2$.
2. $\mathbb R$-linear maps $\mathbb R^2\to\mathbb R^2$ are all real $2\times2$ matrices: $n=4=2m$.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Complexification and realification](https://en.wikipedia.org/wiki/Complexification)

## A4 | mcq | Linear algebra · linear recurrences | b
In the real vector space of all real sequences $(a_0,a_1,a_2,\dots)$, let $W$ be the subspace of sequences with $a_{k+2}=2a_{k+1}+a_k$ for every $k\ge0$. What is $\dim W$?
- $1$
- $2$
- $3$
- $\infty$

### Method 1: Shortcut, the first two terms decide everything
1. Once $a_0$ and $a_1$ are chosen, the rule gives $a_2,a_3,\dots$ one by one, with no further choice.
2. So the map $W\to\mathbb R^2$, $(a_k)\mapsto(a_0,a_1)$, is linear, one-to-one and onto. Hence $\dim W=2$. **Answer (b).**
3. A basis: the sequences starting $(1,0,\dots)$ and $(0,1,\dots)$. Equivalently, $(1+\sqrt2)^k$ and $(1-\sqrt2)^k$, from the roots of $t^2=2t+1$.
4. Option (d) treats $W$ like the whole sequence space; (a) and (c) miscount the free starting values.

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Linear recurrence with constant coefficients](https://en.wikipedia.org/wiki/Linear_recurrence_with_constant_coefficients)

## A5 | mcq | Real analysis · Cesàro means of integrals | c
Let $f:[0,\infty)\to\mathbb R$ be continuous with $\displaystyle\lim_{n\to\infty}\int_0^1 f(x+n)\,dx=2$. What can be said about $\displaystyle\lim_{n\to\infty}\int_0^1 f(nx)\,dx$?
- It exists and equals $0$
- It exists and equals $1/2$
- It exists and equals $2$
- None of the other three options is correct

### Method 1: Shortcut, the second integral is an average of the first ones
1. Put $c_k=\int_k^{k+1}f(t)\,dt=\int_0^1 f(x+k)\,dx$. We are told $c_k\to2$.
2. Substitute $t=nx$: $\int_0^1 f(nx)\,dx=\frac1n\int_0^n f(t)\,dt=\frac{c_0+c_1+\dots+c_{n-1}}{n}$.
3. The averages of a convergent sequence converge to the same limit (Cesàro). So the limit is $2$. **Answer (c).**
4. Options (a) and (b) come from mishandling the factor $1/n$; it is exactly what turns the sum into an average.

### Check it by computer
```python
from scipy.integrate import quad
import math
f = lambda t: 2 + math.sin(t) / (1 + t)          # integrals over [k,k+1] tend to 2
for n in [10, 100, 1000]:
    val = quad(lambda t: f(t), 0, n, limit=2000)[0] / n
    print(n, round(val, 4))  # tends to 2
```

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Cesàro summation](https://en.wikipedia.org/wiki/Ces%C3%A0ro_summation)

## A6 | mcq | Real analysis · countable sets | d
Let $f:\mathbb R\to[0,\infty)$ be such that $\sum_{x\in E}f(x)\le1$ for every finite set $E\subset\mathbb R$. Let $C_f=\{x : f(x)>0\}$. Then
- $C_f$ is finite
- $C_f$ is a bounded subset of $\mathbb R$
- $C_f$ has at most one limit point
- $C_f$ is a countable set

### Method 1: Shortcut, sort the points by how big $f$ is
1. For $k\ge1$ let $C_k=\{x : f(x)>1/k\}$. If $C_k$ had $k$ or more points, those $k$ points alone would give a sum above $1$. So $C_k$ has fewer than $k$ points.
2. $C_f=\bigcup_{k\ge1}C_k$ is a countable union of finite sets, hence countable. **Answer (d).**
3. Option (a) fails: $f(m)=2^{-m-1}$ for $m=0,1,2,\dots$ and $f=0$ elsewhere has sums at most $1$ and $C_f=\mathbb N$. The same example is unbounded, so (b) fails.
4. Option (c) fails: put $f(1/k)=2^{-k-1}$ and $f(2+1/k)=2^{-k-1}$ for $k\ge1$; all sums are at most $1$, and $C_f$ has two limit points, $0$ and $2$.

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Countable set](https://en.wikipedia.org/wiki/Countable_set)

## A7 | mcq | Ring theory · small noncommutative rings | c
Let $p$ be a prime. Which statement is true?
- There is a noncommutative ring with exactly $p$ elements
- There is a noncommutative ring with exactly $p^2$ elements
- There is a noncommutative ring with exactly $p^3$ elements
- None of the other three statements is correct

### Method 1: Shortcut, upper triangular matrices over $\mathbb F_p$
1. The $2\times2$ upper triangular matrices $\begin{pmatrix}a&b\\0&c\end{pmatrix}$ with $a,b,c\in\mathbb F_p$ form a ring with $p^3$ elements and identity $\mathrm{Id}$.
2. It is noncommutative: $\begin{pmatrix}1&0\\0&0\end{pmatrix}\begin{pmatrix}0&1\\0&0\end{pmatrix}=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, while the product in the other order is $0$. **Answer (c).**
3. Why (a) fails: a ring with $p$ elements is the additive group $\mathbb Z/p$ generated by $1$, so it is $\mathbb Z/p$, commutative.
4. Why (b) fails: if $1$ has additive order $p^2$, the ring is $\mathbb Z/p^2$. Otherwise it is a $2$-dimensional algebra over $\mathbb F_p$ spanned by $1$ and any $x\notin\mathbb F_p$, and polynomials in $x$ commute. (Here rings have a $1$, as the paper's conventions say.)

### Check it by computer
```python
import itertools
import numpy as np
p = 2
U = [np.array([[a, b], [0, c]]) for a, b, c in itertools.product(range(p), repeat=3)]
noncomm = any(((A @ B - B @ A) % p).any() for A in U for B in U)
print(len(U), noncomm)  # 8 True
```

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Triangular matrix ring](https://en.wikipedia.org/wiki/Triangular_matrix)

## A8 | mcq | Real analysis · tails of series | c
Let $a_n=\displaystyle\sum_{k=n}^{\infty}\frac1{k^2}$ for $n\ge1$. Which is true?
- $\lim n a_n$ does not exist
- $\lim n a_n$ exists and equals $2$
- $\lim n a_n$ exists and equals $1$
- $\lim n^2 a_n$ exists and equals $1$

### Method 1: Shortcut, squeeze the tail between telescoping sums
1. For $k\ge2$: $\frac1k-\frac1{k+1}=\frac1{k(k+1)}<\frac1{k^2}<\frac1{k(k-1)}=\frac1{k-1}-\frac1k$.
2. Summing from $k=n$ (with $n\ge2$) telescopes: $\frac1n<a_n<\frac1{n-1}$.
3. Multiply by $n$: $1<na_n<\frac n{n-1}\to1$. So $na_n\to1$. **Answer (c).**
4. Then $n^2a_n>n\to\infty$, so (d) fails; (a) and (b) fail by step 3.

### Check it by computer
```python
from mpmath import mp, zeta
mp.dps = 30
for n in [10, 1000, 100000]:
    a = zeta(2, n)              # sum_{k>=n} 1/k^2
    print(n, mp.nstr(n * a, 8))  # tends to 1
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Hurwitz zeta function](https://en.wikipedia.org/wiki/Hurwitz_zeta_function)

## A9 | mcq | Differential equations · autonomous equations | c
Let $f:\mathbb R\to\mathbb R$ be differentiable with $f'(t)=\sin^2(f(t))$ for all $t$ and $f(0)=1$. Which is true?
- $f$ is neither bounded nor periodic
- $f$ is bounded and periodic
- $f$ is bounded but not periodic
- None of the other three statements is correct

### Method 1: Shortcut, the solution is trapped between two equilibria
1. The constants $f\equiv0$ and $f\equiv\pi$ solve the equation, since $\sin 0=\sin\pi=0$. By uniqueness (the right side $\sin^2 y$ is smooth), no other solution can touch them.
2. Our solution starts at $1\in(0,\pi)$, so $0<f(t)<\pi$ for all $t$: $f$ is bounded.
3. Inside $(0,\pi)$, $\sin^2 f>0$, so $f'>0$ and $f$ is strictly increasing. A strictly increasing function cannot be periodic. **Answer (c).**
4. Option (b) fails because $f$ never comes back to a value; (a) fails because $f$ cannot cross $0$ or $\pi$.

### Method 2: Solve it exactly
1. Separate: $\frac{df}{\sin^2 f}=dt$, so $-\cot f=t+C$. At $t=0$: $C=-\cot1$.
2. So $\cot f(t)=\cot1-t$, that is $f(t)=\operatorname{arccot}(\cot 1-t)$ with values in $(0,\pi)$.
3. As $t\to\infty$, $f\to\pi$; as $t\to-\infty$, $f\to0$. Bounded, increasing, not periodic.

### Check it by computer
```python
import numpy as np
from scipy.integrate import solve_ivp
for T in [20, -20]:
    s = solve_ivp(lambda t, y: np.sin(y)**2, [0, T], [1.0], rtol=1e-10, atol=1e-12)
    print(T, round(s.y[0, -1], 4))  # 3.09 (near pi) and 0.0484 (near 0)
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Autonomous system](https://en.wikipedia.org/wiki/Autonomous_system_(mathematics))

## A10 | mcq | Group theory · normalizers | a
Let $B$ be the group of invertible upper triangular $2\times2$ complex matrices. Which subgroup $H$ of $B$ equals its own normalizer in $B$?
- $\left\{\begin{pmatrix}a&0\\0&b\end{pmatrix} : a,b\in\mathbb C\setminus\{0\}\right\}$
- $\left\{\begin{pmatrix}a&0\\0&a\end{pmatrix} : a\in\mathbb C\setminus\{0\}\right\}$
- $\left\{\begin{pmatrix}1&c\\0&1\end{pmatrix} : c\in\mathbb C\right\}$
- $\left\{\begin{pmatrix}a&c\\0&a\end{pmatrix} : a\in\mathbb C\setminus\{0\},\ c\in\mathbb C\right\}$

### Method 1: Shortcut, the last three are normal in $B$
1. The scalars in (b) commute with everything, so they are normal and their normalizer is all of $B$, which is bigger.
2. The group in (c) is the kernel of the map $B\to(\mathbb C^\times)^2$ that reads off the diagonal, so it is normal in $B$; same problem. The group in (d) is the product of (b) and (c), again normal.
3. For the diagonal group $T$: conjugate $D=\mathrm{diag}(x,y)$ by $g=\begin{pmatrix}a&c\\0&b\end{pmatrix}$. The top right entry of $gDg^{-1}$ is $\frac{c(y-x)}{b}$.
4. If $g$ normalizes $T$, this must vanish for every $x,y$, so $c=0$ and $g\in T$. Hence $N_B(T)=T$. **Answer (a).**

### Check it by computer
```python
from sympy import symbols, Matrix, simplify
a, b, c, x, y = symbols('a b c x y')
g = Matrix([[a, c], [0, b]])
D = Matrix([[x, 0], [0, y]])
print(simplify((g * D * g.inv())[0, 1]))  # c*(-x + y)/b
```

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Borel subgroup](https://en.wikipedia.org/wiki/Borel_subgroup)

## A11 | mcq | Group theory · conjugacy in symmetric groups | d
What is the least integer $n>1$ such that $x^n$ is conjugate to $x$ for every $x$ in the symmetric group $S_{11}$?
- $10$
- $11$
- $12$
- $13$

### Method 1: Shortcut, $n$ must avoid every prime up to $11$
1. In $S_{11}$, two permutations are conjugate exactly when they have the same cycle type.
2. If a prime $p\le 11$ divides $n$, take $x$ a $p$-cycle. Then $x^n=e$, which is not conjugate to $x$. So $n$ must be coprime to $2,3,5,7,11$.
3. If $\gcd(n,\operatorname{ord}x)=1$, raising to the $n$th power maps each $\ell$-cycle to an $\ell$-cycle, so the cycle type is kept and $x^n$ is conjugate to $x$.
4. The least $n>1$ with no prime factor up to $11$ is $13$. **Answer (d).**
5. $10$ and $12$ are even, and $11$ kills an $11$-cycle.

### Check it by computer
```python
from math import gcd
from sympy.utilities.iterables import partitions
def cycle_type_power(parts, n):
    out = []
    for l, mult in parts.items():
        g = gcd(n, l)
        out += [l // g] * (g * mult)
    return sorted(out)
types = [dict(p) for p in partitions(11)]
for n in range(2, 14):
    if all(cycle_type_power(t, n) == sorted(sum([[l]*m for l, m in t.items()], [])) for t in types):
        print(n); break   # 13
```

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Conjugacy class](https://en.wikipedia.org/wiki/Conjugacy_class)

## A12 | mcq | Group theory · commutator subgroup | a
Consider two statements. (A) If $H$ is a subgroup of index $2$ in a group $G$, then $[G,G]\subseteq H$. (B) If $H$ is a subgroup of $G$ containing the commutator subgroup $[G,G]$, then $H$ is normal in $G$. Which is correct?
- (A) and (B) are both true
- (A) and (B) are both false
- (A) is true and (B) is false
- (A) is false and (B) is true

### Method 1: Shortcut, one line for each
1. (B): for $g\in G$ and $h\in H$, write $ghg^{-1}=(ghg^{-1}h^{-1})\,h$. The first factor is a commutator, so it lies in $[G,G]\subseteq H$, and $h\in H$. So $ghg^{-1}\in H$ and $H$ is normal. True.
2. (A): a subgroup of index $2$ is normal (its left and right cosets are both $H$ and $G\setminus H$). The quotient $G/H$ has order $2$, so it is abelian.
3. A quotient $G/H$ is abelian exactly when $[G,G]\subseteq H$, since $ghg^{-1}h^{-1}\mapsto$ the identity in an abelian quotient. True. **Answer (a).**

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Commutator subgroup](https://en.wikipedia.org/wiki/Commutator_subgroup)

## A13 | mcq | Linear algebra · largest eigenvalue | b
For a real symmetric matrix $A$ let $\lambda(A)$ be its largest eigenvalue. Let $S$ be the set of $3\times3$ real symmetric positive definite matrices. Which is correct?
- There exist $A,B\in S$ with $\lambda(A+B)<\max(\lambda(A),\lambda(B))$
- For all $A,B\in S$, $\lambda(A+B)>\max(\lambda(A),\lambda(B))$
- There exist $A,B\in S$ with $\lambda(A+B)=\max(\lambda(A),\lambda(B))$
- None of the other three assertions is correct

### Method 1: Shortcut, Rayleigh quotient
1. For symmetric $M$, $\lambda(M)=\max_{\|v\|=1}v^{T}Mv$.
2. Let $v$ be a unit eigenvector of $A$ for $\lambda(A)$. Then $\lambda(A+B)\ge v^TAv+v^TBv=\lambda(A)+v^TBv>\lambda(A)$, because $B$ is positive definite.
3. In the same way $\lambda(A+B)>\lambda(B)$. So the strict inequality always holds. **Answer (b).**
4. This rules out (a) and (c), which need $\lambda(A+B)\le\max$.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(1)
ok = True
for _ in range(2000):
    X, Y = rng.normal(size=(3, 3)), rng.normal(size=(3, 3))
    A, B = X @ X.T + 1e-3*np.eye(3), Y @ Y.T + 1e-3*np.eye(3)
    lam = lambda M: np.linalg.eigvalsh(M)[-1]
    ok &= lam(A + B) > max(lam(A), lam(B))
print(ok)  # True
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Rayleigh quotient](https://en.wikipedia.org/wiki/Rayleigh_quotient)

## A14 | mcq | Linear algebra · reflections | a
Let $\theta\in(0,\pi/2)$ and let $T:\mathbb R^2\to\mathbb R^2$ reflect each vector in the line through $(0,0)$ and $(\cos\theta,\sin\theta)$. The matrix of $T$ in the standard basis is
- $\begin{pmatrix}\cos2\theta&\sin2\theta\\ \sin2\theta&-\cos2\theta\end{pmatrix}$
- $\begin{pmatrix}\cos2\theta&\sin2\theta\\ -\sin2\theta&\cos2\theta\end{pmatrix}$
- $\begin{pmatrix}\cos\theta&\sin\theta\\ \sin\theta&-\cos\theta\end{pmatrix}$
- $\begin{pmatrix}\cos\theta&\sin\theta\\ -\sin\theta&\cos\theta\end{pmatrix}$

### Method 1: Shortcut, $T=2uu^T-I$
1. With $u=(\cos\theta,\sin\theta)^T$, a reflection keeps the part along $u$ and flips the rest: $T(v)=2(u\cdot v)u-v$, so $T=2uu^T-I$.
2. Entries: $2\cos^2\theta-1=\cos2\theta$, $2\cos\theta\sin\theta=\sin2\theta$, $2\sin^2\theta-1=-\cos2\theta$. **Answer (a).**
3. Quick test: $T$ must fix $u$ and have determinant $-1$. Options (b) and (d) have determinant $+1$ (they are rotations). Option (c) is the reflection in the line at angle $\theta/2$, so it moves $u$.

### Check it by computer
```python
import numpy as np
t = 0.6
u = np.array([np.cos(t), np.sin(t)])
T = 2*np.outer(u, u) - np.eye(2)
A = np.array([[np.cos(2*t), np.sin(2*t)], [np.sin(2*t), -np.cos(2*t)]])
print(np.allclose(T, A), np.allclose(T @ u, u))  # True True
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Reflection (mathematics)](https://en.wikipedia.org/wiki/Reflection_(mathematics))
