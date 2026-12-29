---
id: tifr-2024-maths
exam: tifr
year: 2024
subject: Mathematics
title: TIFR GS 2024, Mathematics
paper: https://www.tifr.res.in/academics/docs/past_QP/GS2024_QP_Maths.pdf
source: official
status: verified
key: TIFR's published version of the paper, which ticks the correct option of every Part A question and marks every Part B statement T or F; every answer here agrees with it.
marking: Part A has 20 multiple-choice questions with four options and one right answer. Part B has 20 true-or-false statements. The marks for each part are set in TIFR's exam instructions for that year, so check the official instructions for the exact scheme.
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

## A15 | mcq | Linear algebra · quadratic forms and compactness | b
For a real polynomial $f(x,y)$ let $X_f=\{(a,b)\in\mathbb R^2 : f(a,b)=1\}$. Which statement is correct?
- If $f=x^2+4xy+3y^2$, then $X_f$ is compact
- If $f=x^2-3xy+3y^2$, then $X_f$ is compact
- If $f=x^2-4xy-y^2$, then $X_f$ is compact
- None of the other three statements is correct

### Method 1: Shortcut, compact exactly when the form is positive definite
1. $X_f$ is always closed. For a quadratic form $f=Ax^2+Bxy+Cy^2$, the level set $f=1$ is an ellipse (bounded) when $A>0$ and $B^2-4AC<0$, and an unbounded hyperbola when $B^2-4AC>0$.
2. (a): $B^2-4AC=16-12=4>0$. In fact $f=(x+y)(x+3y)$, a hyperbola: not compact.
3. (b): $B^2-4AC=9-12=-3<0$ and $A=1>0$, so $f$ is positive definite and $X_f$ is an ellipse: closed and bounded, so compact. **Answer (b).**
4. (c): $B^2-4AC=16+4=20>0$, a hyperbola: not compact.

### Method 2: Complete the square for (b)
1. $x^2-3xy+3y^2=\left(x-\tfrac32y\right)^2+\tfrac34y^2$.
2. On $X_f$ both squares are at most $1$, so $|y|\le 2/\sqrt3$ and then $|x|$ is bounded too. Closed and bounded in $\mathbb R^2$ means compact (Heine–Borel).

### Check it by computer
```python
import numpy as np
for name, M in [("a", [[1, 2], [2, 3]]), ("b", [[1, -1.5], [-1.5, 3]]), ("c", [[1, -2], [-2, -1]])]:
    print(name, np.round(np.linalg.eigvalsh(np.array(M)), 3))  # only (b) has both eigenvalues positive
```

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Definite quadratic form](https://en.wikipedia.org/wiki/Definite_quadratic_form)

## A16 | mcq | Field theory · embeddings | c
How many distinct subfields of $\mathbb C$ are isomorphic to $\mathbb Q(\sqrt[3]2)$?
- $1$
- $2$
- $3$
- Infinite

### Method 1: Shortcut, one subfield per cube root of $2$
1. A field isomorphic to $\mathbb Q(\sqrt[3]2)$ inside $\mathbb C$ is the image of a field embedding $\mathbb Q(\sqrt[3]2)\to\mathbb C$, which must send $\sqrt[3]2$ to a root of $x^3-2$.
2. The roots are $\sqrt[3]2$, $\omega\sqrt[3]2$, $\omega^2\sqrt[3]2$ with $\omega=e^{2\pi i/3}$. So the candidates are $\mathbb Q(\sqrt[3]2)$, $\mathbb Q(\omega\sqrt[3]2)$, $\mathbb Q(\omega^2\sqrt[3]2)$.
3. They are different. The first lies in $\mathbb R$ and the other two do not. If the last two were one field $K$, then $K$ would contain $\omega=\frac{\omega^2\sqrt[3]2}{\omega\sqrt[3]2}$ and hence $\sqrt[3]2=\frac{\omega\sqrt[3]2}{\omega}$, so $K$ would contain the splitting field of $x^3-2$, of degree $6$. But $[K:\mathbb Q]=3$. Impossible.
4. So there are exactly $3$. **Answer (c).**
5. Option (a) counts only the real field; (d) forgets that the generator must go to a root of $x^3-2$.

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Splitting field](https://en.wikipedia.org/wiki/Splitting_field)

## A17 | mcq | Linear algebra · finite fields | b
Let $\mathbb F_3$ be the field with $3$ elements. How many one-dimensional subspaces does $\mathbb F_3^5$ have?
- $5$
- $121$
- $81$
- None of the other three options

### Method 1: Shortcut, nonzero vectors divided by nonzero scalars
1. Each one-dimensional subspace is spanned by any of its nonzero vectors, and it has exactly $3-1=2$ of them.
2. There are $3^5-1=242$ nonzero vectors in $\mathbb F_3^5$.
3. So there are $242/2=121$ lines. **Answer (b).**
4. Option (a) counts only the coordinate axes; (c) is $3^4$, which counts the lines whose first nonzero coordinate is in the first place only.

### Check it by computer
```python
from itertools import product
lines = set()
for v in product(range(3), repeat=5):
    if any(v):
        lines.add(min(v, tuple((2*x) % 3 for x in v)))
print(len(lines))  # 121
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Projective space](https://en.wikipedia.org/wiki/Projective_space)

## A18 | mcq | Linear algebra · Fibonacci matrix | d
For $n\ge1$ write $\begin{pmatrix}1&1\\1&0\end{pmatrix}^n=\begin{pmatrix}a_n&b_n\\c_n&d_n\end{pmatrix}$. Which number equals $\lim_{n\to\infty}a_n/b_n$?
- $1$
- $e$
- $3/2$
- None of the other three options

### Method 1: Shortcut, these are Fibonacci numbers
1. By induction the power is $\begin{pmatrix}F_{n+1}&F_n\\F_n&F_{n-1}\end{pmatrix}$, with $F_1=F_2=1$.
2. So $a_n/b_n=F_{n+1}/F_n\to\varphi=\frac{1+\sqrt5}2\approx1.618$, the golden ratio.
3. $\varphi$ is not $1$, not $e\approx2.718$ and not $1.5$. **Answer (d).**

### Method 2: Eigenvalues
1. The eigenvalues are $\varphi$ and $-1/\varphi$. Since $|{-1/\varphi}|<1$, the power is dominated by $\varphi^n$ times a fixed rank one matrix, whose columns are proportional to the eigenvector $(\varphi,1)$.
2. So the ratio of the first row's entries tends to $\varphi$.

### Check it by computer
```python
import numpy as np
M = np.array([[1, 1], [1, 0]], dtype=object)
P = np.identity(2, dtype=object)
for _ in range(60):
    P = P.dot(M)
print(float(P[0, 0]) / float(P[0, 1]), (1 + 5**0.5) / 2)  # both 1.618...
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Fibonacci sequence: matrix form](https://en.wikipedia.org/wiki/Fibonacci_sequence)

## A19 | mcq | Linear algebra · polynomial subspaces | c
Let $V=\{f\in\mathbb C[x] : \deg f\le 50,\ f(ix)=-f(x)\text{ for all }x\in\mathbb C\}$, a complex vector space. What is $\dim V$?
- $50$
- $25$
- $13$
- $47$

### Method 1: Shortcut, test each monomial
1. Write $f=\sum_{k=0}^{50}c_kx^k$. Then $f(ix)=\sum c_k i^kx^k$, so the condition says $c_k i^k=-c_k$ for every $k$.
2. So $c_k$ can be nonzero only when $i^k=-1$, that is $k\equiv2\pmod 4$.
3. Those $k$ are $2,6,10,\dots,50$: there are $\frac{50-2}{4}+1=13$ of them, and the monomials $x^k$ form a basis. **Answer (c).**
4. Option (b) counts the even powers ($i^k=\pm1$), forgetting that $x^0,x^4,\dots$ give $+1$.

### Check it by computer
```python
print(len([k for k in range(51) if k % 4 == 2]))  # 13
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Polynomial ring](https://en.wikipedia.org/wiki/Polynomial_ring)

## A20 | mcq | Real analysis · decimal expansions | a
Let $S$ be the set of real sequences $(a_1,a_2,\dots)$ with every $a_k\in\{0,1\}$, and define $f:S\to\mathbb R$ by $f(a)=\sum_{k\ge1}a_k/10^k$. Then $f$ is
- injective but not surjective
- surjective but not injective
- bijective
- neither injective nor surjective

### Method 1: Shortcut, digits $0$ and $1$ leave no room for carries
1. Suppose $a\ne a'$ and the first difference is at place $k$, with $a_k=1$, $a'_k=0$. Then $f(a)-f(a')\ge 10^{-k}-\sum_{j>k}10^{-j}=10^{-k}-\frac{10^{-k}}9>0$. So $f$ is injective.
2. Every value lies in $[0,\sum_{k\ge1}10^{-k}]=[0,1/9]$, so for example $1$ (or any negative number) is never reached. Not surjective. **Answer (a).**
3. The trap is to think of $0.0999\ldots=0.1$; that needs the digit $9$, which is not allowed here.

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Decimal representation](https://en.wikipedia.org/wiki/Decimal_representation)

## B1 | tf | Group theory · groups of order p squared | T
Every group $G$ of order $361$ has a normal subgroup $H$ with $H\cong G/H$.

### Method 1: Shortcut, $361=19^2$ and both possible groups work
1. $361=19^2$. A group of order $p^2$ is abelian, so $G\cong\mathbb Z/361$ or $G\cong\mathbb Z/19\times\mathbb Z/19$.
2. In $\mathbb Z/361$, take $H=19\mathbb Z/361\mathbb Z$, of order $19$. Then $H\cong\mathbb Z/19$ and $G/H\cong\mathbb Z/19$.
3. In $\mathbb Z/19\times\mathbb Z/19$, take $H=\mathbb Z/19\times\{0\}$. Then $G/H\cong\mathbb Z/19\cong H$.
4. Every subgroup of an abelian group is normal. **True.**

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [p-group](https://en.wikipedia.org/wiki/P-group)

## B2 | tf | Topology · metric spaces with finitely many open sets | F
There is a metric space $X$ with exactly $2024$ open subsets.

### Method 1: Shortcut, finitely many open sets forces the discrete topology
1. Points are closed in a metric space, so if $X$ is infinite with distinct points $x_1,x_2,\dots$, the sets $X\setminus\{x_1,\dots,x_k\}$ for $k=1,2,\dots$ are infinitely many different open sets. So $X$ must be finite.
2. In a finite metric space, let $r$ be the smallest distance between distinct points. The ball $B(x,r)$ is $\{x\}$, so every point is open and every subset is open.
3. So the number of open sets is $2^{\#X}$, a power of $2$. But $2024=2^3\cdot 253$ is not a power of $2$. **False.**

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Discrete space](https://en.wikipedia.org/wiki/Discrete_space)

## B3 | tf | Metric spaces · completeness | F
The function $d(x,y)=|e^x-e^y|$ is a metric on $\mathbb R$, and $(\mathbb R,d)$ is complete.

### Method 1: Shortcut, run off to $-\infty$
1. $d$ is a metric: it is the usual distance pulled back by the one-to-one map $x\mapsto e^x$.
2. Take $x_n=-n$. Then $d(x_n,x_m)=|e^{-n}-e^{-m}|\to0$, so the sequence is Cauchy.
3. It has no limit: $d(x_n,y)\to e^{y}>0$ for every $y\in\mathbb R$. So the space is not complete. **False.**
4. The reason: $(\mathbb R,d)$ is isometric to $(0,\infty)$ with the usual metric, and the missing point $0$ is where the sequence wants to go.

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Complete metric space](https://en.wikipedia.org/wiki/Complete_metric_space)

## B4 | tf | Linear algebra · diagonalisability over the reals | F
If $A$ is a real $n\times n$ matrix with $A^3=\mathrm{Id}$, then $A$ is diagonalizable over $\mathbb R$ (there is an invertible real $P$ with $PAP^{-1}$ diagonal).

### Method 1: Shortcut, rotation by $120^\circ$
1. Let $A=\begin{pmatrix}\cos\frac{2\pi}3&-\sin\frac{2\pi}3\\ \sin\frac{2\pi}3&\cos\frac{2\pi}3\end{pmatrix}$. Rotating three times by $120^\circ$ gives the identity, so $A^3=\mathrm{Id}$.
2. Its eigenvalues are $e^{\pm2\pi i/3}$, which are not real. A real diagonal matrix has real eigenvalues, so $A$ is not diagonalizable over $\mathbb R$. **False.**
3. It is diagonalizable over $\mathbb C$ (the polynomial $x^3-1$ has distinct roots), which is the trap.

### Check it by computer
```python
import numpy as np
t = 2*np.pi/3
A = np.array([[np.cos(t), -np.sin(t)], [np.sin(t), np.cos(t)]])
print(np.allclose(np.linalg.matrix_power(A, 3), np.eye(2)), np.round(np.linalg.eigvals(A), 3))
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Diagonalizable matrix](https://en.wikipedia.org/wiki/Diagonalizable_matrix)

## B5 | tf | Linear algebra · irreducible characteristic polynomial | T
If $A\in M_n(\mathbb Q)$ has characteristic polynomial irreducible over $\mathbb Q$, then $A$ is diagonalizable over $\mathbb C$.

### Method 1: Shortcut, irreducible over $\mathbb Q$ means no repeated roots
1. Let $p$ be the characteristic polynomial, irreducible over $\mathbb Q$. Its derivative $p'$ is nonzero of smaller degree, so $\gcd(p,p')=1$ (the only divisors of $p$ are constants and $p$ itself).
2. Hence $p$ has $n$ distinct complex roots: $A$ has $n$ distinct eigenvalues.
3. A matrix with $n$ distinct eigenvalues is diagonalizable over $\mathbb C$. **True.**
4. This uses characteristic $0$: over $\mathbb Q$ every irreducible polynomial is separable.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Separable polynomial](https://en.wikipedia.org/wiki/Separable_polynomial)

## B6 | tf | Topology · path connectedness | T
The complement in $\mathbb R^3$ of any countable union of lines is path connected.

### Method 1: Shortcut, too many paths to block
1. Let $L$ be the union of countably many lines and take $p,q\notin L$. Let $\Pi$ be the plane through the midpoint of $pq$ perpendicular to it; neither $p$ nor $q$ lies on $\Pi$.
2. For $m\in\Pi$, try the path $p\to m\to q$ made of two segments.
3. Fix one line $\ell\subseteq L$. Since $p\notin\ell$, the segment $[p,m]$ can meet $\ell$ only if $m$ lies in the plane spanned by $p$ and $\ell$. That plane is not $\Pi$ (it contains $p$), so it meets $\Pi$ in at most a line. The same holds for $[m,q]$.
4. So the bad choices of $m$ lie on countably many lines in $\Pi$. Countably many lines cannot cover a plane (each has area zero), so some $m$ is good, and $p\to m\to q$ avoids $L$. **True.**

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Connected space: path connectedness](https://en.wikipedia.org/wiki/Connected_space#Path_connectedness)

## B7 | tf | Topology · homeomorphic curves | T
The sets $\{(x,y)\in\mathbb R^2 : (y^2-x)(y^2-x-1)=0\}$ and $\{(x,y)\in\mathbb R^2 : y^2-x^2=1\}$ are homeomorphic.

### Method 1: Shortcut, both are two disjoint copies of the line
1. The first set is the union of the parabolas $x=y^2$ and $x=y^2+1$. They do not meet, and each is the graph of a continuous function of $y$, so each is a closed copy of $\mathbb R$.
2. The second set is a hyperbola with two branches $y=\pm\sqrt{1+x^2}$, each the graph of a continuous function of $x$, so again two disjoint closed copies of $\mathbb R$.
3. Map each parabola onto one branch by matching the parameter ($y$ on one side, $x$ on the other). Each piece is closed in its set, so this map and its inverse are continuous. **True.**

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Homeomorphism](https://en.wikipedia.org/wiki/Homeomorphism)

## B8 | tf | Topology · compactness in the rationals | F
$\mathbb Q\cap[0,1]$ is a compact subset of $\mathbb Q$.

### Method 1: Shortcut, a sequence that wants an irrational limit
1. Take rationals $q_n\in[0,1]$ with $q_n\to1/\sqrt2$, for example the decimal truncations of $1/\sqrt2$.
2. Every subsequence also tends to $1/\sqrt2\notin\mathbb Q$, so no subsequence converges in $\mathbb Q$.
3. A compact metric space is sequentially compact, so the set is not compact. **False.**
4. The trap: $[0,1]$ is compact in $\mathbb R$, but $\mathbb Q\cap[0,1]$ is not closed in $\mathbb R$.

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Heine–Borel theorem](https://en.wikipedia.org/wiki/Heine%E2%80%93Borel_theorem)

## B9 | tf | Metric spaces · sequential continuity | T
Let $f:X\to Y$ be a map between metric spaces such that whenever $x_n\to x$ in $X$, the sequence $f(x_n)$ converges in $Y$ (its limit is not assumed to be $f(x)$). Then $f$ is continuous.

### Method 1: Shortcut, interleave with the constant sequence
1. Let $x_n\to x$. Form $x_1,x,x_2,x,x_3,x,\dots$, which also tends to $x$.
2. By hypothesis its image $f(x_1),f(x),f(x_2),f(x),\dots$ converges, say to $y$.
3. Its subsequence at the even places is constantly $f(x)$, so $y=f(x)$. The odd places give $f(x_n)\to y=f(x)$.
4. So $f$ is sequentially continuous, which in metric spaces means continuous. **True.**

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Continuous function: sequences](https://en.wikipedia.org/wiki/Continuous_function#Definition_in_terms_of_limits_of_sequences)

## B10 | tf | Real analysis · proper maps | T
Let $f:\mathbb R\to\mathbb R$ be differentiable with $|f'(x)|\ge1$ for all $x$. Then $f^{-1}(C)$ is compact for every compact $C\subset\mathbb R$.

### Method 1: Shortcut, $f$ stretches distances
1. A derivative has the intermediate value property (Darboux), so $f'$ cannot jump from $\le-1$ to $\ge1$. Hence $f'\ge1$ everywhere or $f'\le-1$ everywhere.
2. By the mean value theorem, $|f(x)-f(y)|\ge|x-y|$ for all $x,y$.
3. $f^{-1}(C)$ is closed, since $f$ is continuous and $C$ is closed.
4. It is bounded: fix $x_0$; if $f(x)\in C\subseteq[-R,R]$ then $|x-x_0|\le|f(x)-f(x_0)|\le R+|f(x_0)|$. Closed and bounded, so compact. **True.**

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Darboux's theorem](https://en.wikipedia.org/wiki/Darboux%27s_theorem_(analysis))

## B11 | tf | Real analysis · bounded variation of order two | F
There is a function $f:[0,1]\to\mathbb R$ that is not Riemann integrable and satisfies $\sum_{i=1}^n|f(t_i)-f(t_{i-1})|^2<1$ for every $n\ge1$ and every $0\le t_0<t_1<\dots<t_n\le1$.

### Method 1: Shortcut, the condition forces one-sided limits everywhere
1. Bounded: with $n=1$, $|f(t)-f(0)|<1$ for every $t$.
2. One-sided limits exist: suppose the left limit at some point $x$ failed. Then for some $\varepsilon>0$ there are points $t_1<s_1<t_2<s_2<\dots$ increasing to $x$ with $|f(t_k)-f(s_k)|\ge\varepsilon$.
3. Using the first $N$ pairs as part of one partition gives a sum of at least $N\varepsilon^2$, which is $\ge1$ once $N\ge1/\varepsilon^2$. Contradiction. Right limits are the same.
4. A function with one-sided limits everywhere has at most countably many discontinuities (for each $k$, the jumps bigger than $1/k$ cannot pile up).
5. Bounded with countably many discontinuities (a set of measure zero) means Riemann integrable, by Lebesgue's criterion. So no such $f$ exists. **False.**

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Regulated function](https://en.wikipedia.org/wiki/Regulated_function)

## B12 | tf | Real analysis · decimal digits | F
Let $E\subset[0,1]$ be the set of numbers with some decimal expansion that avoids the digit $8$. Then $E$ is dense in $[0,1]$.

### Method 1: Shortcut, a whole interval starts with the digit $8$
1. Every number strictly between $0.8$ and $0.9$ has first decimal digit $8$. This holds for both expansions of a terminating decimal too: $0.85=0.84999\ldots$ still starts with $8$.
2. Only the endpoints have a second expansion that starts differently ($0.8=0.7999\ldots$), and they are not in the open interval.
3. So the open interval $(0.8,0.9)$ contains no point of $E$, and $E$ is not dense. **False.**

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Cantor set](https://en.wikipedia.org/wiki/Cantor_set)

## B13 | tf | Topology · closed subgroups of the line | T
If $G$ is a proper subgroup of $(\mathbb R,+)$ that is closed in $\mathbb R$, then $G$ is generated by one element.

### Method 1: Shortcut, look at the smallest positive element
1. If $G=\{0\}$, it is generated by $0$. Otherwise let $a=\inf\,(G\cap(0,\infty))$.
2. If $a=0$, $G$ has arbitrarily small positive elements, and their multiples come within any distance of every real number, so $G$ is dense. Being closed, $G=\mathbb R$, which is not proper. So $a>0$.
3. Since $G$ is closed, $a\in G$. For $g\in G$, write $g=ka+r$ with $k\in\mathbb Z$ and $0\le r<a$; then $r=g-ka\in G$, so $r=0$ by the choice of $a$.
4. Hence $G=a\mathbb Z$, generated by $a$. **True.**

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [Discrete subgroups of the real line](https://en.wikipedia.org/wiki/Discrete_group)

## B14 | tf | Real analysis · functional equations | T
There is exactly one $f:\mathbb R\to\mathbb R$ that is continuous at $0$ and satisfies $f(x)+f(x/2)=x$ for all $x$.

### Method 1: Shortcut, guess a line, then kill the difference
1. Try $f(x)=cx$: $cx+cx/2=x$ gives $c=2/3$. So $f(x)=\frac{2x}3$ works.
2. If $f_1,f_2$ both work, $g=f_1-f_2$ is continuous at $0$ and $g(x)=-g(x/2)$. At $x=0$ this gives $g(0)=0$.
3. Repeating, $|g(x)|=|g(x/2^n)|$ for every $n$, and $g(x/2^n)\to g(0)=0$ by continuity at $0$. So $g\equiv0$.
4. Existence and uniqueness both hold. **True.**

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Functional equation](https://en.wikipedia.org/wiki/Functional_equation)

## B15 | tf | Linear algebra · affine maps | F
A map $f:V\to W$ between finite-dimensional vector spaces over $\mathbb Q$ is linear if and only if $f(x)=f(x-a)+f(x-b)-f(x-a-b)$ for all $x,a,b\in V$.

### Method 1: Shortcut, constants satisfy the identity
1. Take $V=W=\mathbb Q$ and $f\equiv1$. The right side is $1+1-1=1$, so the identity holds.
2. But $f(0)=1\ne0$, so $f$ is not linear. The "if" direction fails. **False.**
3. What the identity really says: putting $x=a+b$ gives $f(a+b)=f(b)+f(a)-f(0)$, so $f-f(0)$ is additive, hence $\mathbb Q$-linear. The identity describes affine maps, and it describes linear maps only when $f(0)=0$ is added.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Affine transformation](https://en.wikipedia.org/wiki/Affine_transformation)

## B16 | tf | Ring theory · units of a quotient ring | F
Let $R=\mathbb C[x]/(x^2)$ and $R^\times$ its group of units. There is an injective group homomorphism $\mathbb Z/2\times\mathbb Z/2\to R^\times$.

### Method 1: Shortcut, count elements of order $2$
1. Elements of $R$ are $a+bx$ with $x^2=0$. They are units exactly when $a\ne0$.
2. $(a+bx)^2=a^2+2abx$. This equals $1$ only if $a^2=1$ and $2ab=0$, so $a=\pm1$ and $b=0$.
3. So $R^\times$ has only one element of order $2$, namely $-1$. But $\mathbb Z/2\times\mathbb Z/2$ has three, and an injective map would need three in $R^\times$. **False.**
4. In fact $R^\times\cong\mathbb C^\times\times(\mathbb C,+)$, and $(\mathbb C,+)$ has no elements of finite order except $0$.

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Dual number](https://en.wikipedia.org/wiki/Dual_number)

## B17 | tf | Linear algebra · powers of integer matrices | T
Let $A\in M_2(\mathbb Z)$ and write $A_{ij}(n)$ for the entries of $A^n$. If $|A_{ij}(n)|\le50$ for all $i,j$ and all $1\le n\le10^{50}$, then $|A_{ij}(n)|\le50$ for every $n\ge1$.

### Method 1: Shortcut, pigeonhole on finitely many matrices
1. Integer $2\times2$ matrices with entries in $[-50,50]$ number $101^4\approx1.04\times10^8$, far fewer than $10^{50}$.
2. So among $A^1,\dots,A^{101^4+1}$ two are equal: $A^i=A^j$ with $i<j\le 101^4+1$.
3. Multiplying by powers of $A$ gives $A^{i+k}=A^{j+k}$ for all $k\ge0$, so from $A^i$ on the powers repeat with period $j-i$.
4. Every power is therefore one of $A^1,\dots,A^{j-1}$, all within the checked range. **True.**

### Check it by computer
```python
print(101**4, 101**4 < 10**50)  # 104060401 True
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Pigeonhole principle](https://en.wikipedia.org/wiki/Pigeonhole_principle)

## B18 | tf | Probability · sums of uniform choices | F
Let $A,B\subseteq\{0,1,\dots,9\}$. Choose $a\in A$ and $b\in B$ uniformly at random and independently, and suppose $a+b$ takes each value $0,1,\dots,9$ with equal probability. Then $A$ or $B$ must be a single element.

### Method 1: Shortcut, split each digit into an even part and a last bit
1. Take $A=\{0,1\}$ and $B=\{0,2,4,6,8\}$. Every number $0$ to $9$ is uniquely an even number plus $0$ or $1$.
2. So the $2\times5=10$ equally likely pairs give the $10$ sums $0,\dots,9$ once each: each sum has probability $1/10$.
3. Neither set is a single element. **False.**

### Check it by computer
```python
from collections import Counter
A, B = [0, 1], [0, 2, 4, 6, 8]
print(sorted(Counter(a + b for a in A for b in B).items()))  # each of 0..9 once
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Discrete uniform distribution](https://en.wikipedia.org/wiki/Discrete_uniform_distribution)

## B19 | tf | Real analysis · growth of uniformly continuous functions | T
If $f:\mathbb R\to\mathbb R$ is uniformly continuous, then there is $M>0$ with $f(x)<x^{100}$ for all $|x|>M$.

### Method 1: Shortcut, uniformly continuous functions grow at most linearly
1. Take $\delta>0$ with $|f(x)-f(y)|\le1$ whenever $|x-y|\le\delta$.
2. Walking from $0$ to $x$ in steps of length at most $\delta$ takes at most $|x|/\delta+1$ steps, so $|f(x)|\le|f(0)|+|x|/\delta+1$.
3. A linear bound is eventually smaller than $x^{100}$, which grows much faster. So such an $M$ exists. **True.**

### Sources
- [Lesson: Uniform continuity](/lessons/uniform-continuity)
- [Uniform continuity](https://en.wikipedia.org/wiki/Uniform_continuity)

## B20 | tf | Real analysis · uniform convergence at endpoints | T
If continuous $f_n:[0,1]\to\mathbb R$ converge uniformly on $(0,1)$ to a continuous $f:[0,1]\to\mathbb R$, then $f_n\to f$ uniformly on $[0,1]$.

### Method 1: Shortcut, the endpoints cannot add to a supremum
1. For each $n$, $g_n=|f_n-f|$ is continuous on $[0,1]$.
2. So $g_n(0)=\lim_{t\to0^+}g_n(t)\le\sup_{(0,1)}g_n$, and likewise at $1$. Hence $\sup_{[0,1]}g_n=\sup_{(0,1)}g_n$.
3. The right side tends to $0$ by hypothesis, so the left side does too. **True.**

### Sources
- [Lesson: Uniform convergence](/lessons/uniform-convergence)
- [Uniform convergence](https://en.wikipedia.org/wiki/Uniform_convergence)
