---
id: tifr-2022-maths
exam: tifr
year: 2022
subject: Mathematics
title: TIFR GS 2022, Mathematics
paper: https://www.tifr.res.in/academics/docs/past_QP/GS2022_QP_MTH.pdf
source: official
status: verified
key: TIFR's published version of the paper on its past question papers page, which highlights the correct option of every Part A question and the correct choice of every Part B statement; every answer here agrees with it.
marking: Part A has 20 multiple-choice questions with four options and one right answer. Part B has 20 true-or-false statements. The marks for each part are set in TIFR's exam instructions for that year, so check the official instructions for the exact scheme.
notes: Questions are restated in our own words; open the official paper for the exact wording. ℕ includes 0. Rings are associative with a 1, and a subring contains the 1. Id is the identity matrix, all logarithms are natural, and the group of isometries of a metric space is the group of distance-preserving bijections under composition.
---

## A1 | mcq | Metric spaces · completeness and nested sets | a
For a metric space $(X,d)$ consider: (I) $X$ is complete; (II) whenever $Z_1\supseteq Z_2\supseteq\dots$ are nonempty closed subsets with $\operatorname{diam}Z_n=\sup_{x,y\in Z_n}d(x,y)\to0$, the intersection $\bigcap_n Z_n$ is a single point. Which is correct?
- (I) implies (II), and (II) implies (I)
- (I) implies (II), but (II) does not imply (I)
- (I) does not imply (II), but (II) implies (I)
- (I) does not imply (II), and (II) does not imply (I)

### Method 1: Shortcut, this is Cantor's intersection theorem and its converse
1. (I) gives (II): pick $x_n\in Z_n$. For $m\ge n$ both $x_m,x_n$ lie in $Z_n$, so $d(x_m,x_n)\le\operatorname{diam}Z_n\to0$: the sequence is Cauchy and converges to some $x$.
2. Each $Z_n$ is closed and contains $x_m$ for all $m\ge n$, so $x\in Z_n$ for every $n$. Two points of the intersection are at distance at most $\operatorname{diam}Z_n\to0$, so the intersection is exactly $\{x\}$.
3. (II) gives (I): given a Cauchy sequence $(x_n)$, let $Z_n$ be the closure of $\{x_m:m\ge n\}$. These are nested, nonempty, closed, and their diameters tend to $0$ because the sequence is Cauchy.
4. By (II) they meet in one point $x$, and $d(x_n,x)\le\operatorname{diam}Z_n\to0$, so $x_n\to x$. Hence $X$ is complete. **Answer (a).**
5. Options (b), (c) and (d) each deny one of the two directions just proved.

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Cantor's intersection theorem](https://en.wikipedia.org/wiki/Cantor%27s_intersection_theorem)

## A2 | mcq | Topology · connectedness of hyperbolas | c
Consider (I) the real hyperbola $\{(x,y)\in\mathbb R^2: xy=1\}$ is connected; (II) the complex curve $\{(x,y)\in\mathbb C^2: xy=1\}$ is connected. Which is correct?
- Both (I) and (II) are true
- (I) is true but (II) is false
- (I) is false but (II) is true
- Both (I) and (II) are false

### Method 1: Shortcut, solve for $y$: the curve is a copy of $\{x\ne0\}$
1. In both cases $xy=1$ forces $x\ne0$ and $y=1/x$, so the curve is the graph of $x\mapsto1/x$ over $\{x\ne0\}$, which is homeomorphic to $\{x\ne0\}$ itself.
2. Over $\mathbb R$: $\mathbb R\setminus\{0\}$ splits into $x<0$ and $x>0$, two open pieces. So (I) is false: the hyperbola has two branches.
3. Over $\mathbb C$: $\mathbb C\setminus\{0\}$ is path-connected (go round the origin on a circle). So (II) is true. **Answer (c).**
4. The trap is to picture the real drawing for both; removing a point disconnects a line but not a plane.

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Connected space](https://en.wikipedia.org/wiki/Connected_space)

## A3 | mcq | Real analysis · counting roots | b
How many solutions does $x=\dfrac{x^2}{50}-\cos\dfrac x2+2$ have in $[0,10]$?
- $0$
- $1$
- $2$
- infinitely many

### Method 1: Shortcut, the difference is strictly decreasing and changes sign
1. Let $g(x)=\dfrac{x^2}{50}-\cos\dfrac x2+2-x$. Then $g(0)=-1+2=1>0$.
2. $g(10)=2-\cos5+2-10=-6-\cos5$, and $\cos5\approx0.28$, so $g(10)\approx-6.28<0$. By the intermediate value theorem there is at least one root.
3. $g'(x)=\dfrac{x}{25}+\dfrac12\sin\dfrac x2-1\le\dfrac{10}{25}+\dfrac12-1=-0.1<0$ on $[0,10]$, so $g$ is strictly decreasing and has at most one root. **Answer (b).**
4. Options (a), (c) and (d) are ruled out by steps 2 and 3 together.

### Check it by computer
```python
import numpy as np
from scipy.optimize import brentq
g = lambda x: x*x/50 - np.cos(x/2) + 2 - x
xs = np.linspace(0, 10, 100001)
print(np.sum(np.sign(g(xs[:-1])) != np.sign(g(xs[1:]))), round(brentq(g, 0, 10), 4))  # 1 root, near 1.2052
```

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Intermediate value theorem](https://en.wikipedia.org/wiki/Intermediate_value_theorem)

## A4 | mcq | Linear algebra · eigenvalues of a square | a
A real $4\times4$ matrix $A$ has characteristic polynomial $t^4-t$. What is the characteristic polynomial of $A^2$?
- $t^4-t$
- $t^4-2t^3+t^2$
- $t^4-t^2$
- None of the other three options

### Method 1: Shortcut, square the eigenvalues
1. $t^4-t=t(t-1)(t^2+t+1)$, so the eigenvalues of $A$ (over $\mathbb C$) are $0,1,\omega,\omega^2$ with $\omega=e^{2\pi i/3}$, each once.
2. The eigenvalues of $A^2$ are the squares, counted with multiplicity: $0,1,\omega^2,\omega^4=\omega$.
3. That is the same list, so the characteristic polynomial of $A^2$ is again $t(t-1)(t^2+t+1)=t^4-t$. **Answer (a).**
4. Option (b) is $t^2(t-1)^2$, which would need eigenvalues $0,0,1,1$; option (c) is $t^2(t^2-1)$, which would need $\pm1$. Neither matches.

### Check it by computer
```python
import sympy as sp
t = sp.symbols('t')
A = sp.Matrix([[0,0,0,0],[1,0,0,1],[0,1,0,0],[0,0,1,0]])   # companion matrix of t^4 - t
print(sp.expand(A.charpoly(t).as_expr()), '|', sp.expand((A**2).charpoly(t).as_expr()))  # both t**4 - t
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Characteristic polynomial](https://en.wikipedia.org/wiki/Characteristic_polynomial)

## A5 | mcq | Linear algebra · span of shift operators | c
Let $V$ be the space of real polynomials of degree at most $n$ ($n\ge1$), and for each integer $m$ let $T_m:V\to V$ be the shift $(T_mf)(x)=f(x+m)$. What is the dimension of the span of $\{T_m:m\in\mathbb Z\}$ inside the space of linear maps $V\to V$?
- $1$
- $n$
- $n+1$
- $n^2$

### Method 1: Shortcut, Taylor's formula writes every shift in powers of $D$
1. Let $D$ be differentiation on $V$. Taylor's formula gives $f(x+m)=\sum_{k=0}^n\frac{m^k}{k!}f^{(k)}(x)$, that is $T_m=\sum_{k=0}^n\frac{m^k}{k!}D^k$.
2. So every $T_m$ lies in the span of $\mathrm{Id},D,\dots,D^n$, and these $n+1$ maps are linearly independent (apply them to $x^n$: $D^kx^n$ has degree exactly $n-k$). The dimension is at most $n+1$.
3. Conversely, take $n+1$ distinct integers $m_0,\dots,m_n$. The coefficient matrix $\big(m_j^k/k!\big)$ is an invertible Vandermonde matrix up to scaling, so $\mathrm{Id},D,\dots,D^n$ are combinations of $T_{m_0},\dots,T_{m_n}$.
4. Hence the span is exactly the span of $\mathrm{Id},\dots,D^n$, of dimension $n+1$. **Answer (c).**
5. Option (a) would hold only if all shifts were multiples of each other; (b) and (d) do not match the count of powers of $D$.

### Check it by computer
```python
import sympy as sp
n = 4
D = sp.zeros(n + 1)
for k in range(1, n + 1):
    D[k - 1, k] = k                        # d/dx on the basis 1, x, ..., x^n
rows = [list((m * D).exp()) for m in range(-3, 6)]   # T_m = exp(mD)
print(sp.Matrix(rows).rank())              # 5 = n + 1
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Shift operator](https://en.wikipedia.org/wiki/Shift_operator)

## A6 | mcq | Linear algebra · differentiation operator | c
Let $T:\mathbb R[x]\to\mathbb R[x]$ be $T(f)=f'$. Consider (I) $T$ is nilpotent; (II) the only eigenvalue of $T$ is $0$. Which is correct?
- Both (I) and (II) are true
- (I) is true but (II) is false
- (I) is false but (II) is true
- Both (I) and (II) are false

### Method 1: Shortcut, no single power kills every polynomial
1. Nilpotent means $T^m=0$ for one fixed $m$. But $T^m(x^m)=m!\ne0$, so no $m$ works: (I) is false. (On the space of polynomials of bounded degree it would be nilpotent, but $\mathbb R[x]$ has all degrees.)
2. Eigenvalues: if $f'=\lambda f$ with $f\ne0$ and $\lambda\ne0$, compare degrees: $\deg f'<\deg f=\deg(\lambda f)$, impossible.
3. $\lambda=0$ is an eigenvalue, since $T(1)=0$. So the only eigenvalue is $0$: (II) is true. **Answer (c).**
4. Option (a) is the trap of thinking "only eigenvalue $0$" forces nilpotence; that holds in finite dimension, not here.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Nilpotent operator](https://en.wikipedia.org/wiki/Nilpotent_operator)

## A7 | mcq | Linear algebra · real eigenvectors of rotations | b
For how many $\theta\in[0,2\pi)$ does the rotation matrix $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$ have an eigenvector in $\mathbb R^2$?
- $1$
- $2$
- $4$
- infinitely many

### Method 1: Shortcut, a rotation fixes a line only for $0$ and $\pi$
1. The characteristic polynomial is $t^2-2t\cos\theta+1$, with discriminant $4\cos^2\theta-4=-4\sin^2\theta$.
2. A real eigenvalue (hence a real eigenvector) exists exactly when $\sin\theta=0$, that is $\theta=0$ or $\theta=\pi$ in $[0,2\pi)$.
3. Geometrically: the identity fixes every line, and the half-turn sends each vector to its negative; any other rotation moves every line. **Answer (b).**
4. Option (c) counts $\pi/2$ and $3\pi/2$ too, but quarter turns have eigenvalues $\pm i$, not real ones.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Rotation matrix](https://en.wikipedia.org/wiki/Rotation_matrix)

## A8 | mcq | Linear algebra · matrix powers modulo a prime | c
Let $p$ be prime and $A=\begin{pmatrix}2&-1\\1&0\end{pmatrix}$ with integer entries. What is the smallest positive $n$ with $A^n\equiv\mathrm{Id}\pmod p$?
- $p^2-1$
- $p-1$
- $p$
- $p+1$

### Method 1: Shortcut, $A$ is the identity plus a square-zero matrix
1. Write $A=\mathrm{Id}+N$ with $N=\begin{pmatrix}1&-1\\1&-1\end{pmatrix}$. Then $N^2=\begin{pmatrix}0&0\\0&0\end{pmatrix}$.
2. By the binomial theorem (Id and $N$ commute), $A^n=\mathrm{Id}+nN$, since all higher powers of $N$ vanish.
3. $A^n\equiv\mathrm{Id}\pmod p$ exactly when $nN\equiv0$, that is when $p\mid n$ (the entries of $N$ are $\pm1$). The smallest such $n$ is $p$. **Answer (c).**
4. Options (a), (b) and (d) are typical orders of diagonalisable matrices over $\mathbb F_p$ or $\mathbb F_{p^2}$; this $A$ has the repeated eigenvalue $1$ and is not diagonalisable.

### Check it by computer
```python
import numpy as np
A = np.array([[2, -1], [1, 0]])
for p in [2, 3, 5, 7, 11, 13]:
    B, n = A % p, 1
    while not (B == np.eye(2, dtype=int)).all():
        B, n = (B @ A) % p, n + 1
    print(p, n)   # n equals p each time
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Nilpotent matrix](https://en.wikipedia.org/wiki/Nilpotent_matrix)

## A9 | mcq | Linear algebra · orthogonal matrices under the trace inner product | b
What is the largest $n$ for which there are distinct nonzero matrices $A_1,\dots,A_n\in\mathrm M_2(\mathbb C)$ with $\operatorname{tr}(A_i^*A_j)=0$ for all $1\le i<j\le n$? ($A^*$ is the conjugate transpose.)
- $1$
- more than $1$ but at most $4$
- more than $4$ but finite
- infinite

### Method 1: Shortcut, $\operatorname{tr}(A^*B)$ is an inner product on a 4-dimensional space
1. $\langle B,A\rangle=\operatorname{tr}(A^*B)=\sum_{k,l}\overline{a_{kl}}\,b_{kl}$ is the standard inner product on $\mathrm M_2(\mathbb C)\cong\mathbb C^4$.
2. The condition for $i<j$ also gives it for $i>j$ (take complex conjugates), so the $A_i$ are pairwise orthogonal nonzero vectors, hence linearly independent. So $n\le4$.
3. The four matrix units $E_{11},E_{12},E_{21},E_{22}$ are pairwise orthogonal, so $n=4$ is reached. **Answer (b).**
4. Option (c) or (d) would need more than four independent vectors in a 4-dimensional space.

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Frobenius inner product](https://en.wikipedia.org/wiki/Frobenius_inner_product)

## A10 | mcq | Group theory · torsion in Q/Z | b
For a prime $p$, how many elements of the group $\mathbb Q/\mathbb Z$ have order exactly $p$?
- $0$
- $p-1$
- $p$
- infinitely many

### Method 1: Shortcut, they are the fractions $k/p$
1. An element $x+\mathbb Z$ has order dividing $p$ when $px\in\mathbb Z$, that is $x=k/p$ for an integer $k$; modulo $\mathbb Z$ these are $0,\frac1p,\dots,\frac{p-1}p$.
2. These $p$ elements form a cyclic subgroup of order $p$; every element except $0$ has order exactly $p$ (a prime).
3. So there are $p-1$ of them. **Answer (b).**
4. Option (c) wrongly counts the identity; (d) confuses "infinitely many elements of finite order" with those of one fixed order.

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Quotient group](https://en.wikipedia.org/wiki/Quotient_group)

## A11 | mcq | Algebra · positive roots of a polynomial | a
How many positive real roots does $f(x)=x^{11}-x^7+x^2-1$ have?
- exactly one
- exactly two
- at least three
- none of the other three options

### Method 1: Shortcut, factor out $x^2-1$
1. Group the terms: $f(x)=x^7(x^4-1)+(x^2-1)=(x^2-1)\big(x^7(x^2+1)+1\big)=(x^2-1)(x^9+x^7+1)$.
2. For $x>0$ the second factor $x^9+x^7+1$ is at least $1$, so it never vanishes.
3. The first factor has the single positive root $x=1$. So $f$ has exactly one positive root. **Answer (a).**
4. Descartes' rule of signs (signs $+,-,+,-$: three changes) only says "three or one", which is why (c) tempts; the factorisation settles it.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
f = x**11 - x**7 + x**2 - 1
print(sp.factor(f), [r for r in sp.real_roots(f) if r > 0])   # (x - 1)(x + 1)(x**9 + x**7 + 1), [1]
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Descartes' rule of signs](https://en.wikipedia.org/wiki/Descartes%27_rule_of_signs)

## A12 | mcq | Algebra · polynomials vanishing on two lines | b
Real polynomials $f_1=\sum a_{ij}x^iy^j$ and $f_2=\sum b_{ij}x^iy^j$ (finitely many nonzero coefficients) agree at every point $(p,q)\in\mathbb R^2$ with $p^2=q^2$. Which statement holds for all such pairs?
- $a_{00}=b_{00}$, but the coefficients with $i+j=1$ need not agree
- $a_{ij}=b_{ij}$ whenever $i+j\le1$, but those with $i+j=2$ need not all agree
- $a_{ij}=b_{ij}$ whenever $i+j\le2$, but those with $i+j=3$ need not all agree
- $a_{ij}=b_{ij}$ whenever $i+j\le3$, but $f_1$ need not equal $f_2$

### Method 1: Shortcut, the difference is a multiple of $x^2-y^2$
1. $g=f_1-f_2$ vanishes on the lines $y=x$ and $y=-x$. Vanishing on $y=x$ means $g(x,x)=0$ as a polynomial, so $x-y$ divides $g$ (divide by $x-y$ as a polynomial in $x$; the remainder is $g(y,y)=0$).
2. Write $g=(x-y)h$. On $y=-x$ we get $2x\,h(x,-x)=0$, so $h(x,-x)=0$ and $x+y$ divides $h$. Hence $g=(x^2-y^2)k$ for a polynomial $k$.
3. Every term of $g$ has degree at least $2$, so $a_{ij}=b_{ij}$ for $i+j\le1$.
4. The degree-2 coefficients can differ: $f_1=x^2$, $f_2=y^2$ agree on $p^2=q^2$ but $a_{20}=1\ne0=b_{20}$. **Answer (b).**
5. This example breaks (c) and (d); (a) is too weak, since step 3 also forces the linear coefficients to agree.

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Factor theorem](https://en.wikipedia.org/wiki/Factor_theorem)

## A13 | mcq | Graph theory · symmetries of a grid | a
The squares of a $3\times3$ grid are labelled $1,\dots,9$ row by row (top row $1,2,3$, middle $4,5,6$, bottom $7,8,9$). How many bijections $f$ of $\{1,\dots,9\}$ have the property that whenever squares $i$ and $j$ share an edge, squares $f(i)$ and $f(j)$ share an edge too?
- $8$
- $9$
- $4$
- $24$

### Method 1: Shortcut, automorphisms of the grid graph are the symmetries of the square
1. Make a graph with an edge between squares that share a side. It has $12$ edges, and $f$ sends edges to edges; being a bijection on a finite edge set, it is a graph automorphism.
2. Degrees are preserved: the centre $5$ has degree $4$, the edge-midpoints $2,4,6,8$ have degree $3$, the corners $1,3,7,9$ have degree $2$. So $f(5)=5$.
3. $f$ permutes the four midpoints, which form a 4-cycle around the centre via the corners ($2-1-4$, $4-7-8$, $8-9-6$, $6-3-2$). Their cyclic order must be kept, giving the $8$ symmetries of a square, and then each corner is forced (it is the common neighbour of two midpoints).
4. So there are exactly $8$ such bijections: $4$ rotations and $4$ reflections. **Answer (a).**
5. Option (d) counts all permutations of the four midpoints; most of them break the corner adjacencies.

### Check it by computer
```python
import itertools
pos = {i + 1: divmod(i, 3) for i in range(9)}
E = [(i, j) for i in pos for j in pos if i < j and abs(pos[i][0]-pos[j][0]) + abs(pos[i][1]-pos[j][1]) == 1]
S = {frozenset(e) for e in E}
print(sum(all(frozenset((f[i-1], f[j-1])) in S for i, j in E) for f in itertools.permutations(range(1, 10))))  # 8
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Graph automorphism](https://en.wikipedia.org/wiki/Graph_automorphism)

## A14 | mcq | Number theory · numbers with an odd number of divisors | c
How many integers $n$ with $1\le n\le2022$ have an odd number of positive divisors?
- $22$
- $33$
- $44$
- $55$

### Method 1: Shortcut, these are exactly the perfect squares
1. Divisors pair up as $d\leftrightarrow n/d$; the only unpaired one is $d=\sqrt n$, which exists exactly when $n$ is a perfect square.
2. So we count squares up to $2022$. $44^2=1936\le2022<2025=45^2$.
3. The squares are $1^2,\dots,44^2$: there are $44$. **Answer (c).**
4. Option (d) $55$ or (b) $33$ come from miscounting the square root; $\sqrt{2022}\approx44.97$.

### Check it by computer
```python
print(sum(1 for n in range(1, 2023) if sum(n % d == 0 for d in range(1, n + 1)) % 2))  # 44
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Divisor function](https://en.wikipedia.org/wiki/Divisor_function)

## A15 | mcq | Real analysis · integral constraints | d
Let $S$ be the set of nonnegative continuous $f$ on $[0,1]$ with $\int_0^1\sin^2x\,f(x)\,dx=\int_0^1\sin x\cos x\,f(x)\,dx=\int_0^1\cos^2x\,f(x)\,dx=1$. Then $S$ is
- uncountable
- countably infinite
- finite and nonempty
- empty

### Method 1: Shortcut, combine the three integrals into a square
1. $\int_0^1(\sin x-\cos x)^2f(x)\,dx=\int\sin^2x\,f-2\int\sin x\cos x\,f+\int\cos^2x\,f=1-2+1=0$.
2. The integrand $(\sin x-\cos x)^2f(x)$ is continuous and nonnegative with integral $0$, so it is identically $0$.
3. $(\sin x-\cos x)^2>0$ except at $x=\pi/4$, so $f=0$ on $[0,1]$ minus one point, and by continuity $f\equiv0$.
4. But then $\int\sin^2x\,f=0\ne1$. So no such $f$ exists. **Answer (d).**
5. Options (a) to (c) assume three linear conditions on an infinite-dimensional cone leave room; the positivity makes them incompatible.

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Cauchy–Schwarz inequality](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Schwarz_inequality)

## A16 | mcq | Real analysis · geometric means as integrals | c
Let $f(x)=1-\sin x$ and $a_n=\sqrt[n]{f(1/n)f(2/n)\cdots f(n/n)}$. Then
- $a_n\to0$
- $a_n\to\infty$
- $(a_n)$ converges to a positive limit
- none of the other three options

### Method 1: Shortcut, the log of a geometric mean is a Riemann sum
1. $\log a_n=\frac1n\sum_{k=1}^n\log\big(1-\sin\frac kn\big)$, a Riemann sum for $\int_0^1\log(1-\sin x)\,dx$.
2. On $[0,1]$ we have $0\le\sin x\le\sin1<1$, so $\log(1-\sin x)$ is continuous there and the integral is a finite number $I$ (about $-0.738$).
3. Hence $a_n\to e^{I}\approx0.478$, a positive limit. **Answer (c).**
4. Option (a) would need a factor near $0$, which happens only if $\sin x$ reaches $1$ inside the interval; it does not, since $1<\pi/2$.

### Check it by computer
```python
import math
from scipy.integrate import quad
print(round(math.exp(quad(lambda x: math.log(1 - math.sin(x)), 0, 1)[0]), 4))   # 0.478
n = 10**5
print(round(math.exp(sum(math.log(1 - math.sin(k/n)) for k in range(1, n + 1)) / n), 4))
```

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Riemann sum](https://en.wikipedia.org/wiki/Riemann_sum)

## A17 | mcq | Real analysis · convex functions | c
Which is true for every continuously differentiable $u:\mathbb R\to\mathbb R$ with $u(y)\ge u(x)+u'(x)(y-x)$ for all $x,y$?
- $u'$ is nonnegative
- $u$ attains a minimum somewhere
- $u'$ is nondecreasing
- $u'$ is nonincreasing

### Method 1: Shortcut, the graph lies above its tangents: $u$ is convex
1. Write the inequality twice, swapping $x$ and $y$: $u(y)-u(x)\ge u'(x)(y-x)$ and $u(x)-u(y)\ge u'(y)(x-y)$.
2. Adding gives $0\ge(u'(x)-u'(y))(y-x)$, that is $(u'(y)-u'(x))(y-x)\ge0$. So $y>x$ implies $u'(y)\ge u'(x)$: $u'$ is nondecreasing. **Answer (c).**
3. Counterexamples for the rest: $u(x)=-x$ (a line satisfies the inequality with equality) has $u'<0$ and no minimum, killing (a) and (b); $u(x)=x^2$ has increasing $u'$, killing (d).

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Convex function](https://en.wikipedia.org/wiki/Convex_function)

## A18 | mcq | Real analysis · Cesàro-type averages | d
Positive numbers $x_n\to x$. Let $z_n=\dfrac1n\Big[x_1\big(1+\tfrac xn\big)^n+x_2\big(1+\tfrac x{n-1}\big)^{n-1}+\dots+x_n(1+x)\Big]$. Then
- $z_n\to xe$
- $z_n\to e^x$
- $(z_n)$ has no limit
- $z_n\to xe^x$

### Method 1: Shortcut, most terms are close to $x\cdot e^x$
1. The $k$-th term is $x_k\,c_{n-k+1}$ with $c_m=(1+x/m)^m$. We know $c_m\to e^x$ and $c_m\le e^x$, and $x_k\to x$, so $(x_k)$ is bounded, say by $M$.
2. Fix $\varepsilon>0$ and $K$ with $|x_k-x|<\varepsilon$ and $|c_k-e^x|<\varepsilon$ for $k\ge K$. A term with $K\le k\le n-K+1$ has both factors close: $|x_kc_{n-k+1}-xe^x|\le\varepsilon(M+e^x)$.
3. The remaining $2(K-1)$ terms are each at most $Me^x$ in size, so after dividing by $n$ they contribute at most $2KMe^x/n\to0$.
4. Hence $\limsup|z_n-xe^x|\le\varepsilon(M+e^x)$ for every $\varepsilon$, so $z_n\to xe^x$. **Answer (d).**
5. Option (b) forgets the factors $x_k\to x$; option (a) replaces $e^x$ by $e$.

### Check it by computer
```python
import math
x = 0.7
for n in [10**3, 10**5]:
    xs = [x + 1/k for k in range(1, n + 1)]              # x_k -> x
    z = sum(xs[k-1] * (1 + x/(n-k+1))**(n-k+1) for k in range(1, n + 1)) / n
    print(n, round(z, 4), round(x * math.exp(x), 4))    # approaches 1.4096
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Cesàro mean](https://en.wikipedia.org/wiki/Ces%C3%A0ro_mean)

## A19 | mcq | Real analysis · limits of integrals | b
Find $\displaystyle\lim_{n\to\infty}\int_0^1\frac{ne^x}{1+n^2x^2}\,dx$.
- $\pi e$
- $\pi/2$
- $\pi e/2$
- $\pi$

### Method 1: Shortcut, substitute $t=nx$; the mass piles up at $x=0$
1. Put $t=nx$: the integral becomes $\displaystyle\int_0^n\frac{e^{t/n}}{1+t^2}\,dt$.
2. For each $t$, $e^{t/n}\to1$, and on $[0,n]$ we have $e^{t/n}\le e$, so the integrand is dominated by $e/(1+t^2)$, which is integrable on $[0,\infty)$.
3. By dominated convergence the limit is $\int_0^\infty\frac{dt}{1+t^2}=\frac\pi2$. **Answer (b).**
4. The factor $e^x$ is evaluated where the mass sits, at $x=0$, where it equals $1$; options (a) and (c) wrongly use $e^1$.

### Check it by computer
```python
import math
from scipy.integrate import quad
for n in [100, 10000]:
    print(n, round(quad(lambda t: math.exp(t/n) / (1 + t*t), 0, n, limit=500)[0], 4), round(math.pi/2, 4))
```

### Sources
- [Lesson: Uniform convergence](/lessons/uniform-convergence)
- [Dominated convergence theorem](https://en.wikipedia.org/wiki/Dominated_convergence_theorem)

## A20 | mcq | Real analysis · solving a transcendental equation | a
How many real solutions does $e^{\sin x}=\pi$ have?
- $0$
- $1$
- countably infinitely many
- uncountably many

### Method 1: Shortcut, take logs
1. The equation is equivalent to $\sin x=\log\pi$.
2. $\pi>e$, so $\log\pi>1$ (in fact $\log\pi\approx1.1447$).
3. But $\sin x\le1$ for every real $x$, so there is no solution. **Answer (a).**
4. Option (c) is the answer one expects from periodicity, and would be right if the right-hand side were below $e$.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Natural logarithm](https://en.wikipedia.org/wiki/Natural_logarithm)

## B1 | tf | Topology · plane minus rational points | F
$\mathbb R^2\setminus\mathbb Q^2$ (the plane with every point having both coordinates rational removed) is connected but not path-connected.

### Method 1: Shortcut, countably many points cannot block uncountably many paths
1. Take two points $p,q$ of the set. For each point $r$ on the perpendicular bisector of $pq$, the broken line $p\to r\to q$ joins them.
2. Different choices of $r$ give paths that meet only at $p$ and $q$. There are uncountably many such paths.
3. $\mathbb Q^2$ is countable, so it meets only countably many of them. Some path avoids $\mathbb Q^2$ entirely, so the set is path-connected.
4. Path-connected implies connected, so the set is connected and path-connected; the claim "not path-connected" fails. **False.**

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Connected space](https://en.wikipedia.org/wiki/Connected_space)

## B2 | tf | Ring theory · fields of continuous functions | T
If $X$ is a connected metric space and $F$ is a subring of $C(X,\mathbb R)$ that is a field, then every function in $F$ is constant.

### Method 1: Shortcut, a nonconstant function minus a middle value has a zero, so cannot be inverted
1. $F$ contains $1$, hence every integer constant $n$; being a field it contains an inverse of $n\ne0$, which in $C(X,\mathbb R)$ can only be the constant $1/n$. So $F$ contains all rational constants.
2. Suppose $f\in F$ is not constant. As $X$ is connected, $f(X)$ is an interval with more than one point, so it contains a rational $c$ strictly inside it.
3. Then $f-c\in F$ is not the zero function but vanishes somewhere, so it has no inverse in $C(X,\mathbb R)$, let alone in $F$. That contradicts $F$ being a field.
4. Hence every element of $F$ is constant. **True.**

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Intermediate value theorem](https://en.wikipedia.org/wiki/Intermediate_value_theorem)

## B3 | tf | Topology · the Cantor set maps onto an interval | F
If $K\subseteq[0,1]$ is the Cantor set, there is no injective ring homomorphism $C([0,1],\mathbb R)\to C(K,\mathbb R)$.

### Method 1: Shortcut, compose with a continuous surjection $K\to[0,1]$
1. The Cantor function restricted to $K$ is a continuous map $c:K\to[0,1]$ that is onto (in ternary digits $0,2$, replace each $2$ by $1$ and read in binary).
2. Define $\Phi(f)=f\circ c$. Sums and products are computed pointwise, so $\Phi$ is a ring homomorphism sending $1$ to $1$.
3. If $f\circ c=0$ then $f$ vanishes on $c(K)=[0,1]$, so $f=0$: $\Phi$ is injective. Such a homomorphism exists. **False.**

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Cantor function](https://en.wikipedia.org/wiki/Cantor_function)

## B4 | tf | Metric spaces · groups of isometries | T
There is a metric space whose group of isometries is isomorphic to $\mathbb Z$.

### Method 1: Shortcut, a one-way repeating pattern on the line
1. Let $X=\mathbb Z+\{0,\,0.1,\,0.3\}\subset\mathbb R$. Going right, the gaps between neighbours repeat the pattern $0.1,0.2,0.7$.
2. Any isometry of a subset of $\mathbb R$ (with two or more points) is the restriction of $x\mapsto x+c$ or $x\mapsto c-x$, because a point is fixed by its distances to two others.
3. Translations preserving $X$ are exactly the shifts by integers. A reflection would reverse the gap pattern to $0.7,0.2,0.1$, which is not a cyclic shift of $0.1,0.2,0.7$, so no reflection preserves $X$.
4. The isometry group is the group of integer shifts, isomorphic to $\mathbb Z$. **True.**

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Isometry](https://en.wikipedia.org/wiki/Isometry)

## B5 | tf | Metric spaces · distance functions separate points | T
If $A\subset\mathbb R^2$ is nonempty and every continuous $f:A\to\mathbb R$ is constant, then $A$ is a single point.

### Method 1: Shortcut, distance to a point is continuous
1. Suppose $A$ has two different points $p$ and $q$.
2. $f(x)=\|x-p\|$ is continuous on $A$, with $f(p)=0$ and $f(q)=\|q-p\|>0$, so it is not constant.
3. That contradicts the hypothesis, so $A$ has only one point. **True.**

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Metric space](https://en.wikipedia.org/wiki/Metric_space)

## B6 | tf | Linear algebra · exponential of a nilpotent matrix | T
For a nilpotent real matrix $A$, $\exp(A)=\mathrm{Id}+A+\frac{A^2}{2!}+\cdots$ (a finite sum). If $\exp(A)=\mathrm{Id}$, then $A=0$.

### Method 1: Shortcut, factor out $A$
1. $\exp(A)-\mathrm{Id}=A\,U$ with $U=\mathrm{Id}+\frac A{2!}+\frac{A^2}{3!}+\cdots$.
2. $U=\mathrm{Id}+N$ where $N$ is a polynomial in $A$ with no constant term, so $N$ is nilpotent and $U$ is invertible (its inverse is $\mathrm{Id}-N+N^2-\cdots$).
3. If $\exp(A)=\mathrm{Id}$ then $AU=0$, and multiplying by $U^{-1}$ gives $A=0$. **True.**
4. Nilpotency matters: $A=\begin{pmatrix}0&-2\pi\\2\pi&0\end{pmatrix}$ is not nilpotent, and $\exp(A)$ is the rotation by $2\pi$, which is $\mathrm{Id}$, though $A\ne0$.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Matrix exponential](https://en.wikipedia.org/wiki/Matrix_exponential)

## B7 | tf | Linear algebra · norms of idempotents | F
There is a nonzero real $2\times2$ matrix $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ with $A^2=A$, $|a|+|b|<1$ and $|c|+|d|<1$.

### Method 1: Shortcut, a nonzero idempotent fixes some vector, but a small row-sum norm shrinks every vector
1. Since $A\ne0$, pick $w$ with $v=Aw\ne0$. Then $Av=A^2w=Aw=v$.
2. With the max norm $\|v\|_\infty=\max(|v_1|,|v_2|)$, each entry of $Av$ is at most (row sum of absolute values)$\cdot\|v\|_\infty$, so $\|Av\|_\infty<\|v\|_\infty$ when both row sums are below $1$.
3. That contradicts $Av=v$. No such matrix exists. **False.**

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Idempotent matrix](https://en.wikipedia.org/wiki/Idempotent_matrix)

## B8 | tf | Linear algebra · traces of powers | T
If $A\in\mathrm M_3(\mathbb C)$ and $\operatorname{tr}(A^i)=0$ for every positive integer $i$, then $A$ is nilpotent.

### Method 1: Shortcut, Newton's identities
1. Let $\lambda_1,\lambda_2,\lambda_3$ be the eigenvalues. Then $p_k=\lambda_1^k+\lambda_2^k+\lambda_3^k=\operatorname{tr}(A^k)=0$ for $k=1,2,3$.
2. Newton's identities give the elementary symmetric functions: $e_1=p_1=0$, $2e_2=e_1p_1-p_2=0$, $3e_3=e_2p_1-e_1p_2+p_3=0$.
3. So the characteristic polynomial is $t^3-e_1t^2+e_2t-e_3=t^3$, and by Cayley–Hamilton $A^3=0$. **True.**

### Check it by computer
```python
import numpy as np
N = np.array([[0, 1, 5], [0, 0, 2], [0, 0, 0]])
print([int(np.trace(np.linalg.matrix_power(N, k))) for k in (1, 2, 3)], np.linalg.matrix_power(N, 3).any())  # [0,0,0] False
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Newton's identities](https://en.wikipedia.org/wiki/Newton%27s_identities)

## B9 | tf | Ring theory · cyclic groups inside finite fields | T
For every finite cyclic group $G$ there is a prime power $q$ such that $G$ is (isomorphic to) a subgroup of $\mathbb F_q^\times$.

### Method 1: Shortcut, make $n$ divide $q-1$ with Euler's theorem
1. Let $|G|=n$. Pick a prime $p$ not dividing $n$ and put $q=p^{\varphi(n)}$. By Euler's theorem $q\equiv1\pmod n$, so $n\mid q-1$.
2. $\mathbb F_q^\times$ is cyclic of order $q-1$, and a cyclic group has a (cyclic) subgroup of every order dividing its order.
3. So $\mathbb F_q^\times$ contains a cyclic subgroup of order $n$, which is isomorphic to $G$. **True.**

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Finite field](https://en.wikipedia.org/wiki/Finite_field)

## B10 | tf | Group theory · minimal nonabelian groups | F
There are only finitely many isomorphism classes of finite nonabelian groups all of whose proper subgroups are abelian.

### Method 1: Shortcut, dihedral groups of prime order polygons
1. For an odd prime $p$, the dihedral group $D_p$ of order $2p$ is nonabelian.
2. By Lagrange its proper subgroups have order $1$, $2$ or $p$, all prime or trivial, so they are cyclic and hence abelian.
3. Different primes give groups of different orders, so there are infinitely many such groups. **False.**

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [Dihedral group](https://en.wikipedia.org/wiki/Dihedral_group)

## B11 | tf | Ring theory · subrings of UFDs | F
Every subring of a unique factorization domain is a unique factorization domain.

### Method 1: Shortcut, drop the $x$ term from $\mathbb R[x]$
1. $\mathbb R[x]$ is a UFD. Its subring $R=\mathbb R[x^2,x^3]$ consists of the polynomials with no $x^1$ term.
2. $R$ has no elements of degree $1$, so $x^2$ (degree $2$) and $x^3$ (degree $3$) cannot be split into two nonunit factors in $R$: both are irreducible, and they are not associates.
3. Then $x^6=x^2\cdot x^2\cdot x^2=x^3\cdot x^3$ gives two genuinely different factorizations, so $R$ is not a UFD. **False.**

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Unique factorization domain](https://en.wikipedia.org/wiki/Unique_factorization_domain)

## B12 | tf | Algebra · composing quadratics | T
Given four monic real quadratics $f_1,f_2,f_3,f_4$, there are a real polynomial $p$, indices $i\ne j$ and a real $c$ with $f_i\circ p=c\,f_j$.

### Method 1: Shortcut, complete the square and use pigeonhole on the sign of the constant
1. Write each $f_k(x)=(x-a_k)^2+b_k$. The sign of $b_k$ (positive, zero or negative) takes only $3$ values, so two of the four, say $f_i$ and $f_j$, have $b_i$ and $b_j$ of the same sign.
2. If $b_i=b_j=0$, take $p(x)=x-a_j+a_i$: then $f_i(p(x))=(x-a_j)^2=f_j(x)$.
3. Otherwise $s=\sqrt{b_i/b_j}>0$ and $p(x)=a_i+s(x-a_j)$ gives $f_i(p(x))=s^2(x-a_j)^2+b_i=s^2\big((x-a_j)^2+b_j\big)=s^2f_j(x)$.
4. So the required $p$, $i\ne j$ and $c=s^2$ always exist. **True.**

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Pigeonhole principle](https://en.wikipedia.org/wiki/Pigeonhole_principle)

## B13 | tf | Group theory · automorphism groups of abelian groups | F
There is a finite abelian group $G$ with $\operatorname{Aut}(G)\cong\mathbb Z/7\mathbb Z$.

### Method 1: Shortcut, inversion is an automorphism of order 2
1. In an abelian group, $x\mapsto-x$ is an automorphism. If some element has order greater than $2$, this automorphism is not the identity and has order $2$, so $|\operatorname{Aut}(G)|$ is even, not $7$.
2. Otherwise every element has order at most $2$, so $G\cong(\mathbb Z/2)^k$ and $\operatorname{Aut}(G)\cong\mathrm{GL}_k(\mathbb F_2)$.
3. Its order is $1$ for $k\le1$, $6$ for $k=2$, $168$ for $k=3$, and even for every $k\ge2$; it is never $7$. **False.**

### Check it by computer
```python
from math import prod
print([prod(2**k - 2**i for i in range(k)) for k in range(0, 6)])   # 1, 1, 6, 168, 20160, ... never 7
```

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Automorphism group](https://en.wikipedia.org/wiki/Automorphism_group)

## B14 | tf | Ring theory · surjective but not injective endomorphisms | T
There is an integral domain $R$ with a ring homomorphism $R\to R$ that is onto but not one-to-one.

### Method 1: Shortcut, shift the variables of an infinite polynomial ring
1. Let $R=\mathbb Q[x_1,x_2,x_3,\dots]$, polynomials in infinitely many variables; it is an integral domain.
2. Define $\varphi$ by $\varphi(x_1)=0$ and $\varphi(x_{k+1})=x_k$ for $k\ge1$ (and $\varphi$ fixes constants).
3. Every variable $x_k$ is the image of $x_{k+1}$, so $\varphi$ is onto; but $\varphi(x_1)=0$, so it is not one-to-one. **True.**
4. This cannot happen for a Noetherian ring, which is why an infinitely generated example is needed.

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Hopfian object](https://en.wikipedia.org/wiki/Hopfian_object)

## B15 | tf | Real analysis · integrals of powers | F
There is a continuous $f:[0,1]\to\mathbb R$ with $\int_0^1f=1$ and $\int_0^1f^n\to0$ as $n\to\infty$.

### Method 1: Shortcut, either $f\equiv1$ or $f$ exceeds $1$ somewhere
1. If $f\le1$ everywhere, then $1-f\ge0$ is continuous with integral $0$, so $f\equiv1$ and $\int f^n=1$ for all $n$, which does not tend to $0$.
2. Otherwise $f(x_0)>1$ at some point, so $f>1+\delta$ on an interval of length $\ell>0$ for some $\delta>0$.
3. For even $n$, $f^n\ge0$ everywhere, so $\int f^n\ge\ell(1+\delta)^n\to\infty$. Again the limit is not $0$.
4. No such $f$ exists. **False.**

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Lp space](https://en.wikipedia.org/wiki/Lp_space)

## B16 | tf | Real analysis · comparison test | T
If $a_n\ge0$ and $\sum\sqrt{a_n}$ converges, then $\sum a_n/n^{1/4}$ converges.

### Method 1: Shortcut, small numbers are smaller than their square roots
1. Since $\sum\sqrt{a_n}$ converges, $\sqrt{a_n}\to0$, so $a_n\le1$ for all large $n$.
2. For such $n$, $a_n=\sqrt{a_n}\cdot\sqrt{a_n}\le\sqrt{a_n}$, and $n^{1/4}\ge1$, so $\dfrac{a_n}{n^{1/4}}\le\sqrt{a_n}$.
3. By comparison, $\sum a_n/n^{1/4}$ converges. **True.**

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Direct comparison test](https://en.wikipedia.org/wiki/Direct_comparison_test)

## B17 | tf | Real analysis · mean value theorem | F
There is a differentiable $f:\mathbb R\to\mathbb R$ with $f(x)\to2$ and $f'(x)\to1$ as $x\to\infty$.

### Method 1: Shortcut, mean value theorem on unit intervals
1. By the mean value theorem, $f(x+1)-f(x)=f'(\xi_x)$ for some $\xi_x\in(x,x+1)$.
2. As $x\to\infty$, the left side tends to $2-2=0$, while $\xi_x\to\infty$ makes the right side tend to $1$.
3. $0\ne1$, so no such function exists. **False.**
4. If $f'\to L$ and $f$ has a finite limit, then $L$ must be $0$.

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Mean value theorem](https://en.wikipedia.org/wiki/Mean_value_theorem)

## B18 | tf | Differential equations · maximum principle | T
Let $f:[0,1]\to[0,\infty)$ be continuous, twice differentiable on $(0,1)$, with $f''=7f$ there. Then $f(x)\le\max\{f(0),f(1)\}$ on $[0,1]$.

### Method 1: Shortcut, nonnegative and $f''=7f$ make $f$ convex
1. $f\ge0$ gives $f''=7f\ge0$ on $(0,1)$, so $f$ is convex on $(0,1)$, and by continuity on $[0,1]$.
2. A convex function lies below its chords: $f(x)\le(1-x)f(0)+xf(1)\le\max\{f(0),f(1)\}$. **True.**
3. Directly: $f=A\cosh(\sqrt7x)+B\sinh(\sqrt7x)$, and any interior maximum $x_0$ would have $f''(x_0)\le0$, forcing $f(x_0)=0$ and hence $f\equiv0$ there.

### Check it by computer
```python
import numpy as np
r = np.sqrt(7); x = np.linspace(0, 1, 1001)
for A, B in [(1, -0.9), (0.2, 0.5), (3, -2.9)]:
    f = A*np.cosh(r*x) + B*np.sinh(r*x)
    if f.min() >= 0:
        print(A, B, bool(f.max() <= max(f[0], f[-1]) + 1e-12))   # True whenever f stays nonnegative
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Maximum principle](https://en.wikipedia.org/wiki/Maximum_principle)

## B19 | tf | Probability · drawing without replacement | T
A box has $N$ balls, $n$ blue ($1<n<N$) and the rest red. Balls are drawn at random one by one without replacement. The probability that the first $n$ draws are all the blue balls equals the probability that the first $N-n$ draws are all the red balls.

### Method 1: Shortcut, both events say the same thing
1. The first $n$ draws are all blue exactly when the last $N-n$ draws are all red.
2. All orderings of the colours are equally likely, and reversing the order is a bijection, so "last $N-n$ all red" has the same probability as "first $N-n$ all red".
3. Both probabilities equal $1/\binom Nn=1/\binom N{N-n}$. **True.**

### Check it by computer
```python
from math import comb, prod
from fractions import Fraction as F
N, n = 9, 4
blue_first = prod(F(n - k, N - k) for k in range(n))
red_first = prod(F(N - n - k, N - k) for k in range(N - n))
print(blue_first, red_first, F(1, comb(N, n)))   # all 1/126
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Hypergeometric distribution](https://en.wikipedia.org/wiki/Hypergeometric_distribution)

## B20 | tf | Algebra · integer-valued polynomials | F
The set of real polynomials $f$ with $f(n)\in\mathbb Z$ for every integer $n$ is uncountable.

### Method 1: Shortcut, a polynomial is fixed by finitely many integer values
1. A polynomial of degree at most $d$ is determined by its values at $0,1,\dots,d$ (Lagrange interpolation).
2. For an integer-valued $f$ those values form a tuple in $\mathbb Z^{d+1}$, a countable set. So for each $d$ there are countably many such $f$.
3. A countable union over $d=0,1,2,\dots$ of countable sets is countable. **False.**
4. In fact they are exactly the integer combinations of $\binom xk=\frac{x(x-1)\cdots(x-k+1)}{k!}$, such as $\frac{x(x-1)}2$, which is why non-integer coefficients can still appear.

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Integer-valued polynomial](https://en.wikipedia.org/wiki/Integer-valued_polynomial)
