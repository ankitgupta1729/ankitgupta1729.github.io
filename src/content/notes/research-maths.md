---
title: "Research maths — Algebra, analysis and topology"
---

## Groups
- **Lagrange:** the order of a subgroup divides the order of the group. The converse fails: $A_4$ has no subgroup of order 6.
- **Orbit–stabiliser:** $|G|=|\mathrm{Orb}(x)|\cdot|\mathrm{Stab}(x)|$. A $p$-group has a non-trivial centre, and groups of order $p^2$ are abelian.
- **Sylow:** if $|G|=p^km$ with $p\nmid m$, then $n_p\equiv1\pmod p$ and $n_p\mid m$. If $n_p=1$ the subgroup is normal.
- **Order $pq$** with $p<q$ primes: cyclic if $p\nmid q-1$. So 15, 33 and 35 allow only the cyclic group, and 21 also allows a non-abelian one.
- **Abelian groups** of order $n$: multiply the number of partitions of each prime's exponent.
- **Homomorphisms** $\mathbb Z_m\to\mathbb Z_n$: there are $\gcd(m,n)$.
- **Symmetric groups:** conjugacy classes match cycle types. $A_n$ is simple for $n\ge5$.
- **Keep ready:** $S_3$, $D_4$, $Q_8$ (every subgroup normal, not abelian), $\mathbb Q/\mathbb Z$ (infinite, every element of finite order).

## Rings and fields
- Field ⇒ Euclidean domain ⇒ PID ⇒ UFD ⇒ integral domain. $\mathbb Z[x]$ is a UFD but not a PID. $\mathbb Z[\sqrt{-5}]$ is not a UFD: $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$.
- $R/I$ is a field exactly when $I$ is maximal, and an integral domain exactly when $I$ is prime (commutative rings with 1).
- **Irreducible over $\mathbb Q$:** Eisenstein, reduction modulo a prime, or the rational root test for degree 2 or 3.
- **Finite fields:** one for each prime power. $\mathbb F_{p^m}\subset\mathbb F_{p^n}$ exactly when $m\mid n$. The non-zero elements form a cyclic group.
- **Tower law:** $[L:F]=[L:K][K:F]$.

## Linear algebra
- Rank + nullity = number of columns. Row rank = column rank.
- $AB$ and $BA$ have the same characteristic polynomial for square matrices. They need not have the same minimal polynomial.
- **Diagonalisable** exactly when the minimal polynomial splits into different linear factors. So $A^2=A$, $A^2=I$ (not in characteristic 2) and $A^n=I$ over $\mathbb C$ are all diagonalisable.
- **Nilpotent:** all eigenvalues 0, and $A^n=0$ for an $n\times n$ matrix.
- Real symmetric ⇒ real eigenvalues and an orthonormal basis of eigenvectors.
- The all-ones $n\times n$ matrix has eigenvalues $n$ (once) and $0$ ($n-1$ times).

## Sequences, series and functions
- A bounded monotone sequence converges. Every bounded sequence has a convergent subsequence.
- **Series tests:** comparison, ratio, root, integral, alternating. $\sum 1/n^p$ converges exactly for $p>1$.
- Absolute convergence allows rearranging. A conditionally convergent real series can be rearranged to any sum.
- **Uniform limits** keep continuity and allow swapping limit and integral on $[a,b]$. They don't keep differentiability.
- **Uniformly continuous:** continuous on a compact set, or Lipschitz. $x^2$ on $\mathbb R$ and $1/x$ on $(0,1)$ are not.
- A monotone function has at most countably many jumps. A derivative need not be continuous, but it takes all values in between (Darboux).

## Metric spaces and topology
- In $\mathbb R^n$, compact = closed and bounded. In a general metric space, compact = complete and totally bounded.
- Continuous images of compact sets are compact, and of connected sets are connected.
- A continuous bijection from a compact space to a Hausdorff space is a homeomorphism.
- **Baire:** a complete metric space is not a countable union of nowhere dense sets. So $\mathbb Q$ is not complete under any equivalent metric.
- **Contraction mapping:** on a complete non-empty metric space, a map with $d(f(x),f(y))\le c\,d(x,y)$ and $c<1$ has exactly one fixed point. $d(f(x),f(y))<d(x,y)$ alone is not enough.
- **Telling spaces apart:** remove a point and count the pieces. That is why $\mathbb R\not\cong\mathbb R^2$ and $[0,1]\not\cong S^1$.

## Complex analysis
- Analytic ⇒ infinitely differentiable, with a power series. Zeros of a non-zero analytic function on a connected open set are isolated.
- **Liouville:** a bounded entire function is constant. If $|f(z)|\le C(1+|z|^k)$, $f$ is a polynomial of degree at most $k$.
- **Maximum modulus:** a non-constant analytic function on a connected open set has no largest $|f|$ inside.
- **Residues:** simple pole $g(a)/h'(a)$. For $\int_{-\infty}^\infty P/Q$, close in the upper half plane when $\deg Q\ge\deg P+2$.
- **Rouché** counts zeros: compare with the largest term on the circle.

## Differential equations
- **Linear, first order:** multiply by $e^{\int p\,dx}$.
- **Constant coefficients:** a repeated root $m$ gives $(A+Bx)e^{mx}$, and $a\pm ib$ gives $e^{ax}(A\cos bx+B\sin bx)$.
- **Existence and uniqueness:** a Lipschitz condition in $y$ gives one solution. $y'=y^{2/3}$, $y(0)=0$ has infinitely many.

## Counter-examples to memorise
| Claim that sounds true | What breaks it |
|---|---|
| $\sum a_n$ converges ⇒ $\sum a_n^2$ converges | $a_n=(-1)^n/\sqrt n$ |
| $f'(0)>0$ ⇒ $f$ increases near 0 | $x/2+x^2\sin(1/x)$ |
| Every infinite group has an infinite proper subgroup | the Prüfer group |
| Empty interior ⇒ countable | the irrationals, the Cantor set |
| All partial derivatives exist ⇒ continuous | $xy/(x^2+y^2)$ at the origin |
| Zero covariance ⇒ independent | $X$ and $X^2$, with $X$ symmetric |
