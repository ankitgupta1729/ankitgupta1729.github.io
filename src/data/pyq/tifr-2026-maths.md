---
id: tifr-2026-maths
exam: tifr
year: 2026
subject: Mathematics
title: TIFR GS 2026, Mathematics
paper: https://www.tifr.res.in/academics/docs/past_QP/GS2026_QP_Mathematics.pdf
key: The official paper marks the correct choices; every answer here agrees with it.
marking: Part A, 20 multiple-choice questions, +2 or −1. Part B, 20 true-or-false questions, +2 or −2. 3 hours.
notes: ℕ includes 0. log is the natural logarithm. Rings have a 1, and ring maps send 1 to 1.
---

## A1 | mcq | Real analysis · series | b
For $\alpha>0$ put $a_n=\log\left(1+n^{-\alpha}\right)$ for $n\ge 1$. Which statement about $\sum a_n$ is right?
- The series converges for every $\alpha>0$.
- The series converges for every $\alpha>1$.
- The series converges for every $\alpha$ with $0<\alpha\le 1$.
- The series diverges for every $\alpha>1$.

### Method 1: Shortcut, compare with $\sum 1/n^\alpha$
1. For small $t>0$, $\log(1+t)\approx t$. Here $t=n^{-\alpha}\to 0$, so $a_n$ behaves like $n^{-\alpha}$.
2. Precisely, $\dfrac{a_n}{n^{-\alpha}}=\dfrac{\log(1+t)}{t}\to 1$, so by the **limit comparison test** $\sum a_n$ and $\sum n^{-\alpha}$ converge or diverge together.
3. The $p$-series $\sum n^{-\alpha}$ converges exactly when $\alpha>1$.
4. So $\sum a_n$ converges for every $\alpha>1$ and diverges for $\alpha\le 1$. **Answer (b).**

### Method 2: Two-sided bounds
1. For $t>0$: $\dfrac{t}{1+t}\le\log(1+t)\le t$.
2. Upper bound: $a_n\le n^{-\alpha}$, so the series converges when $\alpha>1$.
3. Lower bound: $a_n\ge \dfrac{n^{-\alpha}}{2}$ (as $n^{-\alpha}\le 1$), so it diverges when $\alpha\le 1$.

### Sources
- [Limit comparison test](https://en.wikipedia.org/wiki/Limit_comparison_test)
- [p-series (convergence of ∑1/nᵖ)](https://en.wikipedia.org/wiki/Harmonic_series_(mathematics)#p-series)
- [MIT OCW 18.01: Single Variable Calculus](https://ocw.mit.edu/courses/18-01-single-variable-calculus-fall-2006/)

## A2 | mcq | Real analysis · limits and Riemann sums | d
Find $\displaystyle\lim_{n\to\infty}\prod_{k=1}^{n}\left(\frac{k}{k+n}\right)^{1/n}$.
- $1/e$
- $1/2$
- $1/\log 4$
- $1/4$

### Method 1: Shortcut, take logs and see a Riemann sum
1. Call the product $P_n$. Then $\log P_n=\dfrac1n\sum_{k=1}^{n}\log\dfrac{k/n}{1+k/n}$.
2. This is a Riemann sum for $\displaystyle\int_0^1\log\frac{x}{1+x}\,dx=\int_0^1\log x\,dx-\int_0^1\log(1+x)\,dx$.
3. $\int_0^1\log x\,dx=-1$ and $\int_0^1\log(1+x)\,dx=2\log 2-1$.
4. So $\log P_n\to -1-(2\log 2-1)=-2\log 2$, and $P_n\to e^{-2\log 2}=\tfrac14$. **Answer (d).**

### Method 2: Factorials and Stirling
1. $\prod_{k=1}^n\frac{k}{k+n}=\dfrac{n!\cdot n!}{(2n)!}=\dbinom{2n}{n}^{-1}$.
2. Since $\binom{2n}{n}\approx\dfrac{4^n}{\sqrt{\pi n}}$, its $n$-th root tends to $4$.
3. Hence the limit is $1/4$.

### Check it by computer
```python
import math
n = 100000
print(math.exp(sum(math.log(k/(k+n)) for k in range(1, n+1)) / n))  # 0.25001…
```

### Sources
- [Riemann sum](https://en.wikipedia.org/wiki/Riemann_sum)
- [Central binomial coefficient](https://en.wikipedia.org/wiki/Central_binomial_coefficient)
- [Stirling's approximation](https://en.wikipedia.org/wiki/Stirling%27s_approximation)

## A3 | mcq | Real analysis · power series | c
On $[0,1]$ let $f(x)=\sum_{n\ge1}\dfrac{x^n}{n^2}$. Which is true?
- $f$ is continuous but differentiable nowhere.
- $f$ is differentiable on $(0,1)$, and $f'$ extends continuously to $[0,1]$.
- $f$ is differentiable on $(0,1)$, but $f'(x)\to\infty$ as $x\to1^-$.
- $f$ extends to a real-analytic function on $(0,1+\epsilon)$ for some $\epsilon>0$.

### Method 1: Shortcut, differentiate term by term
1. A power series can be differentiated term by term inside its radius of convergence, which here is $1$.
2. So on $(0,1)$: $f'(x)=\sum_{n\ge1}\dfrac{x^{n-1}}{n}=\dfrac{-\log(1-x)}{x}$.
3. As $x\to1^-$, $-\log(1-x)\to+\infty$. So $f'$ blows up. **Answer (c).**
4. This also rules out (b) and (a). It rules out (d) too: an analytic extension past $1$ would keep $f'$ bounded near $1$.

### Method 2: Without the closed form
1. For $x$ close to $1$, $f'(x)=\sum x^{n-1}/n\ge\sum_{n\le N}x^{n-1}/n$, which tends to $1+\tfrac12+\dots+\tfrac1N$ as $x\to1$.
2. The harmonic numbers are unbounded, so $f'(x)\to\infty$.

### Sources
- [Power series: differentiation and radius of convergence](https://en.wikipedia.org/wiki/Power_series)
- [Polylogarithm (this f is Li₂)](https://en.wikipedia.org/wiki/Polylogarithm)
- [Harmonic series](https://en.wikipedia.org/wiki/Harmonic_series_(mathematics))

## A4 | mcq | Real analysis · uniform convergence | b
For $n\ge1$ and $x\in[0,1]$ let $f_n(x)=\sin(n)\,\exp\!\big(-n^4(x-\tfrac1n)^2\big)$. What happens to $(f_n)$ on $[0,1]$?
- It tends to $0$ uniformly.
- It tends to $0$ at every point, but not uniformly.
- It does not converge at every point.
- It tends uniformly to a function that is not $0$.

### Method 1: Shortcut, a moving bump
1. $f_n$ is a narrow bump of height $|\sin n|$ centred at $x=1/n$, with width about $1/n^2$.
2. **Pointwise:** fix $x>0$. Once $1/n<x/2$, the exponent is at most $-n^4x^2/4\to-\infty$, so $f_n(x)\to0$. At $x=0$ the exponent is $-n^2$, so again $f_n(0)\to0$.
3. **Not uniform:** $\sup|f_n|\ge|f_n(1/n)|=|\sin n|$, and $|\sin n|$ does not tend to $0$ (it is above $\tfrac12$ for infinitely many $n$).
4. **Answer (b).**

### Method 2: Why $|\sin n|$ stays large
1. Among any two consecutive integers $n,n+1$, at least one has $|\sin|\ge\sin\tfrac12\approx0.48$, because two angles one radian apart can't both lie within $\tfrac12$ of a multiple of $\pi$.

### Sources
- [Uniform convergence](https://en.wikipedia.org/wiki/Uniform_convergence)
- [Pointwise convergence](https://en.wikipedia.org/wiki/Pointwise_convergence)

### Plot
{"x":[0,0.6],"y":[-1,1],"fns":[{"f":"Math.sin(3)*Math.exp(-81*(x-1/3)**2)","label":"n = 3"},{"f":"Math.sin(5)*Math.exp(-625*(x-1/5)**2)","label":"n = 5"},{"f":"Math.sin(8)*Math.exp(-4096*(x-1/8)**2)","label":"n = 8"}],"note":"The bumps get narrower and move to 0, but their heights |sin n| don't shrink."}

## A5 | mcq | Real analysis · uniform continuity | d
Let $f:[0,\infty)\to\mathbb R$ be continuous. (i) If $f(x)\to\infty$ as $x\to\infty$, then $f$ is not uniformly continuous. (ii) If $f$ is bounded, then $f$ is uniformly continuous. Which is right?
- Both are true.
- (i) is true and (ii) is false.
- (i) is false and (ii) is true.
- Both are false.

### Method 1: Shortcut, one counter-example each
1. (i) fails for $f(x)=x$: it tends to $\infty$ and is uniformly continuous (it is Lipschitz with constant 1).
2. (ii) fails for $f(x)=\sin(x^2)$: it is bounded, but it oscillates faster and faster. The points $\sqrt{k\pi}$ and $\sqrt{k\pi+\pi/2}$ get closer together, yet $f$ jumps by $1$ between them.
3. **Answer (d).**

### Sources
- [Uniform continuity](https://en.wikipedia.org/wiki/Uniform_continuity)
- [Lipschitz continuity](https://en.wikipedia.org/wiki/Lipschitz_continuity)

### Plot
{"x":[0,8],"y":[-1.3,1.3],"fns":[{"f":"Math.sin(x*x)","label":"sin(x²)"}],"note":"Bounded, but the waves keep getting narrower, so it is not uniformly continuous."}

## A6 | mcq | Linear algebra · nilpotent matrices | a
Let $\mathcal A$ be the set of real $10\times10$ matrices $A$ with $A^{10}=0$. For each $A$, let $T_A$ be the linear map $X\mapsto AX$ on the space $M_{10}(\mathbb R)$. Which is true?
- For every $A\in\mathcal A$, $\det T_A=0$ and $\operatorname{trace}T_A=0$.
- Some $A\in\mathcal A$ has $\det T_A\ne0$ and $\operatorname{trace}T_A=0$.
- Some $A\in\mathcal A$ has $\det T_A=0$ and $\operatorname{trace}T_A\ne0$.
- Some $A\in\mathcal A$ has $\det T_A\ne0$ and $\operatorname{trace}T_A\ne0$.

### Method 1: Shortcut, $T_A$ is nilpotent too
1. $T_A^{10}(X)=A^{10}X=0$, so $T_A$ is nilpotent.
2. Every eigenvalue of a nilpotent map is $0$. The determinant is the product of the eigenvalues and the trace their sum, so both are $0$. **Answer (a).**

### Method 2: Columns
1. $AX$ acts on each of the 10 columns of $X$ separately. So $T_A$ is ten copies of $A$: $\operatorname{trace}T_A=10\operatorname{trace}A$ and $\det T_A=(\det A)^{10}$.
2. A nilpotent $A$ has trace $0$ and determinant $0$.

### Sources
- [Nilpotent matrix](https://en.wikipedia.org/wiki/Nilpotent_matrix)
- [Kronecker product (T_A is I ⊗ A)](https://en.wikipedia.org/wiki/Kronecker_product)
- [MIT OCW 18.06: Linear Algebra](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/)

## A7 | mcq | Real analysis · extension of functions | d
$(X,d)$ is a complete metric space and $U\subsetneq X$ is dense. Let $f:U\to\mathbb R$. (i) If $f$ is continuous, it extends to a continuous $g:X\to\mathbb R$. (ii) If $f$ is uniformly continuous, it extends uniquely to a continuous $g:X\to\mathbb R$. Which is right?
- Both are true.
- Both are false.
- (i) is true and (ii) is false.
- (ii) is true and (i) is false.

### Method 1: Shortcut
1. (i) is false: take $X=\mathbb R$, $U=\mathbb R\setminus\{0\}$ and $f(x)=1/x$. It is continuous on $U$, but it blows up at $0$, so no continuous extension exists.
2. (ii) is true: a uniformly continuous map sends Cauchy sequences to Cauchy sequences. For $x\in X$, pick $u_k\to x$ in $U$; then $f(u_k)$ converges in $\mathbb R$, and we set $g(x)$ to be its limit. This does not depend on the sequence, $g$ is continuous, and it is unique because two continuous maps that agree on a dense set agree everywhere.
3. **Answer (d).**

### Sources
- [Uniform continuity: extension to the closure](https://en.wikipedia.org/wiki/Uniform_continuity#Generalization_to_topological_vector_spaces)
- [Complete metric space](https://en.wikipedia.org/wiki/Complete_metric_space)

## A8 | mcq | Metric spaces · ultrametrics | a
$(X,d)$ is a metric space in which $d(x,y)\le\max\{d(x,z),d(y,z)\}$ for all $x,y,z$. (i) For any $x,y,z$, at least two of $d(x,y),d(y,z),d(x,z)$ are equal. (ii) For every $r>0$ and $x,y$, the balls $B(x,r)$ and $B(y,r)$ are equal or disjoint. Which is right?
- Both are true.
- Both are false.
- (i) is true and (ii) is false.
- (ii) is true and (i) is false.

### Method 1: Shortcut, every triangle is isosceles
1. (i): suppose $d(x,y)$ is strictly the largest of the three. The rule gives $d(x,y)\le\max\{d(x,z),d(y,z)\}<d(x,y)$, which is impossible. So the largest value occurs at least twice.
2. (ii): if $z$ lies in both balls and $w\in B(x,r)$, then $d(w,z)\le\max\{d(w,x),d(x,z)\}<r$. And $d(w,y)\le\max\{d(w,z),d(z,y)\}<r$, so $w\in B(y,r)$. By symmetry the balls are equal.
3. **Answer (a).**

### Sources
- [Ultrametric space](https://en.wikipedia.org/wiki/Ultrametric_space)
- [p-adic numbers, the best-known example](https://en.wikipedia.org/wiki/P-adic_number)

## A9 | mcq | Linear algebra · range and null space | a
$T:\mathbb R^n\to\mathbb R^n$ is linear, $T\ne0$, and $\mathbb R^n=\operatorname{range}T\oplus\ker T$. (i) $T$ is diagonalisable. (ii) No power $T^k$ with $k>0$ is $0$. Which must hold?
- (i) is false and (ii) is true.
- (i) is true and (ii) is false.
- Both are true.
- Both are false.

### Method 1: Shortcut
1. (i) need not hold: a rotation of $\mathbb R^2$ by $90^\circ$ is invertible, so its range is $\mathbb R^2$ and its kernel is $0$. Its eigenvalues are $\pm i$, so it is not diagonalisable over $\mathbb R$.
2. (ii) always holds: if $T^k=0$, let $m$ be the smallest such power, so $m\ge2$ as $T\ne0$. Pick $v$ with $T^{m-1}v\ne0$. Then $w=T^{m-1}v$ is in the range and in the kernel, so $\operatorname{range}T\cap\ker T\ne0$. That contradicts the direct sum.
3. **Answer (a).**

### Sources
- [Rank–nullity theorem](https://en.wikipedia.org/wiki/Rank%E2%80%93nullity_theorem)
- [Fitting's lemma (range ⊕ kernel)](https://en.wikipedia.org/wiki/Fitting_lemma)
- [Diagonalizable matrix](https://en.wikipedia.org/wiki/Diagonalizable_matrix)

## A10 | mcq | Real analysis · zeros of functions | b
For differentiable $g:\mathbb R\to\mathbb R$ let $A_g$ be its zeros in $[0,1]$ and $B_g$ the zeros of $g'$ in $[0,1]$. Let $\mathcal S$ be the set of such $g$ with $A_g\cap B_g=\varnothing$. Which is true?
- $B_g$ is finite for every $g\in\mathcal S$.
- $A_g$ is finite for every $g\in\mathcal S$.
- Some $g\in\mathcal S$ has both $A_g$ and $B_g$ infinite.
- None of the other statements is true.

### Method 1: Shortcut, simple zeros are isolated
1. At a zero $a$ of $g$, $g'(a)\ne0$, so $g(x)=(x-a)\big(g'(a)+o(1)\big)$ is not $0$ near $a$, except at $a$ itself. Every zero is isolated.
2. $A_g$ is closed in $[0,1]$ (as $g$ is continuous), hence compact. A compact set whose points are all isolated is finite. So (b) holds.
3. (a) fails: $g\equiv1$ is in $\mathcal S$ with $B_g=[0,1]$. And (c) is impossible because $A_g$ is always finite.
4. **Answer (b).**

### Sources
- [Isolated point](https://en.wikipedia.org/wiki/Isolated_point)
- [Heine–Borel theorem](https://en.wikipedia.org/wiki/Heine%E2%80%93Borel_theorem)

## A11 | mcq | Differential equations · bounds | b
$g:[1,\infty)\to\mathbb R$ has $g(1)=1$ and $g'(x)=\dfrac{1}{x^2+g(x)^2}$ for $x\ge1$. Which is true?
- $\lim g(x)$ exists and lies in $(2,\infty)$.
- $\lim g(x)$ exists and lies in $(-\infty,2]$.
- None of the other statements is true.
- $\lim g(x)=\infty$.

### Method 1: Shortcut, compare with $\arctan$
1. $g'>0$, so $g$ increases, and $g(x)\ge g(1)=1$.
2. Then $g'(x)\le\dfrac1{x^2+1}$, so $g(x)\le 1+\int_1^\infty\dfrac{dx}{1+x^2}=1+\dfrac\pi4\approx1.785$.
3. An increasing function that is bounded above has a limit, and here it is at most $1.785<2$. **Answer (b).**

### Check it by computer
```python
from scipy.integrate import solve_ivp
s = solve_ivp(lambda x, g: [1/(x*x + g[0]**2)], [1, 1e6], [1], rtol=1e-10)
print(s.y[0][-1])   # about 1.7294, below 1 + pi/4
```

### Sources
- [Monotone convergence theorem (for sequences and functions)](https://en.wikipedia.org/wiki/Monotone_convergence_theorem)
- [Comparison theorem for ODEs](https://en.wikipedia.org/wiki/Comparison_theorem)

## A12 | mcq | Linear algebra · AB and BA | b
$A,B$ are linear maps of a finite-dimensional vector space. (i) Every eigenvalue of $AB$ is an eigenvalue of $BA$. (ii) Every eigenvector of $AB$ is an eigenvector of $BA$. Which is right?
- Both are true.
- (i) is true and (ii) is false.
- (i) is false and (ii) is true.
- Both are false.

### Method 1: Shortcut
1. (i): if $ABv=\lambda v$ with $\lambda\ne0$, then $BA(Bv)=\lambda(Bv)$ and $Bv\ne0$. For $\lambda=0$: $\det(AB)=\det(BA)$, so $0$ is an eigenvalue of one exactly when it is of the other. In fact $AB$ and $BA$ have the same characteristic polynomial.
2. (ii) fails. Take $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ and $B=\begin{pmatrix}1&0\\0&0\end{pmatrix}$. Then $AB=0$, so every non-zero vector, $e_2$ included, is an eigenvector of $AB$. But $BA=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ sends $e_2$ to $e_1$, so $e_2$ is not an eigenvector of $BA$.
3. **Answer (b).**

### Sources
- [Characteristic polynomial: AB and BA](https://en.wikipedia.org/wiki/Characteristic_polynomial#Characteristic_polynomial_of_a_product_of_two_matrices)
- [Eigenvalues and eigenvectors](https://en.wikipedia.org/wiki/Eigenvalues_and_eigenvectors)

## A13 | mcq | Number theory · the number e | a
$\lfloor a\rfloor$ is the floor of $a$ and $\{a\}=a-\lfloor a\rfloor$. For an integer $n\ge4$, what is $\left\lfloor \dfrac{1}{\{n!\,e\}}\right\rfloor$?
- $n$
- $n-1$
- $\lfloor (n-2)e\rfloor$
- None of the other options

### Method 1: Shortcut, the tail of the series for $e$
1. $n!\,e=\sum_{k\ge0}\dfrac{n!}{k!}$. The terms with $k\le n$ are integers, so $\{n!\,e\}=\dfrac1{n+1}+\dfrac1{(n+1)(n+2)}+\dots$
2. This tail is more than $\dfrac1{n+1}$, and less than the geometric sum $\dfrac1{n+1}\Big(1+\dfrac1{n+1}+\dots\Big)=\dfrac1n$.
3. So $n<\dfrac1{\{n!e\}}<n+1$, and the floor is $n$. **Answer (a).**

### Check it by computer
```python
import sympy as sp
for n in range(4, 12):
    tail = sum(sp.factorial(n)/sp.factorial(k) for k in range(n+1, n+40))
    print(n, sp.floor(1/tail))   # prints n each time
```

### Sources
- [Proof that e is irrational (uses the same tail)](https://en.wikipedia.org/wiki/Proof_that_e_is_irrational)
- [Floor and ceiling functions](https://en.wikipedia.org/wiki/Floor_and_ceiling_functions)

## A14 | mcq | Topology · matrix groups | c
How many connected components does $X=\left\{A\in M_2(\mathbb R): AA^\top=\begin{pmatrix}2&-2\\-2&3\end{pmatrix}\right\}$ have?
- $0$
- $1$
- $2$
- $4$

### Method 1: Shortcut, $X$ is a copy of $O(2)$
1. $M=\begin{pmatrix}2&-2\\-2&3\end{pmatrix}$ is symmetric with determinant $2$ and trace $5$, so it is positive definite. It has a positive definite square root $S$, with $S^2=M$.
2. $AA^\top=M$ exactly when $Q=S^{-1}A$ satisfies $QQ^\top=I$. So $X=S\cdot O(2)$, a homeomorphic copy of the orthogonal group.
3. $O(2)$ has two components: rotations ($\det=1$) and reflections ($\det=-1$). **Answer (c).**

### Sources
- [Orthogonal group O(n) and its two components](https://en.wikipedia.org/wiki/Orthogonal_group)
- [Square root of a positive definite matrix](https://en.wikipedia.org/wiki/Square_root_of_a_matrix#Positive_semidefinite_matrices)

## A15 | mcq | Linear algebra · trace | b
$V$ is the space of real polynomials of degree at most $10$, and $T:V\to V$ sends $p(x)$ to $p(2x+1)$. What is $\operatorname{trace}T$?
- $11$
- $2047$
- $121$
- None of the other options

### Method 1: Shortcut, the matrix is triangular
1. In the basis $1,x,\dots,x^{10}$: $T(x^k)=(2x+1)^k=2^kx^k+\text{(lower powers)}$.
2. So the matrix is upper triangular with diagonal $1,2,4,\dots,2^{10}$.
3. $\operatorname{trace}T=1+2+\dots+2^{10}=2^{11}-1=2047$. **Answer (b).**

### Sources
- [Trace (linear algebra)](https://en.wikipedia.org/wiki/Trace_(linear_algebra))
- [Triangular matrix](https://en.wikipedia.org/wiki/Triangular_matrix)

## A16 | mcq | Algebra · quotient rings | b
Let $1\le p<q$ be integers and $f(x,y)=y^p-x^q$. What is $\dim_{\mathbb C}$ of $V=\mathbb C[x,y]\big/\big(f,\partial f/\partial x,\partial f/\partial y\big)$?
- $pq$
- $pq-p-q+1$
- $p+q$
- infinite

### Method 1: Shortcut, $f$ is already in the ideal of its partials
1. $\partial_xf=-q\,x^{q-1}$ and $\partial_yf=p\,y^{p-1}$. Then $f=y\cdot y^{p-1}-x\cdot x^{q-1}$ lies in the ideal they generate.
2. So $V=\mathbb C[x,y]/(x^{q-1},y^{p-1})$. A basis is the monomials $x^iy^j$ with $0\le i\le q-2$ and $0\le j\le p-2$.
3. That is $(q-1)(p-1)=pq-p-q+1$ monomials. **Answer (b).** (For $p=1$ it gives $0$, which is right since $\partial_yf=1$.)

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols('x y')
f = y**3 - x**5
G = sp.groebner([f, f.diff(x), f.diff(y)], x, y)
print(G)   # x**4, y**2: so dim = 4*2 = 8 = 3*5 - 3 - 5 + 1
```

### Sources
- [Milnor number](https://en.wikipedia.org/wiki/Milnor_number)
- [Quotient ring](https://en.wikipedia.org/wiki/Quotient_ring)

## A17 | mcq | Real analysis · graphs and lines | d
$\Gamma$ is the graph of $y=\sin x$, and $\ell$ is a line meeting $\Gamma$ in exactly $n$ points, $n\in\mathbb N$. What must be true?
- $n$ is even.
- $n$ is odd.
- $n\le10$.
- None of the other three.

### Method 1: Shortcut, find lines that break each option
1. The line $y=x$ meets $\sin x$ only at $0$ (since $|\sin x|<|x|$ for $x\ne0$). So $n=1$ is possible, and (a) fails.
2. A line that crosses the curve without touching it goes from one side to the other, so it crosses an odd number of times. An even count needs a tangent. The tangent line at $x=2$, $y=\sin2+(\cos2)(x-2)$, meets the curve exactly twice: at $x=2$ and at $x\approx5.64$. So $n=2$ is possible, and (b) fails.
3. A line with a small slope, such as $y=x/50$, crosses many waves before leaving the strip $|y|\le1$, so $n>10$. That rules out (c).
4. **Answer (d).**

### Sources
- [Intersection (geometry)](https://en.wikipedia.org/wiki/Intersection_(geometry))
- [Sine function](https://en.wikipedia.org/wiki/Sine_and_cosine)

### Plot
{"x":[-60,60],"y":[-1.6,1.6],"fns":[{"f":"Math.sin(x)","label":"y = sin x"},{"f":"x/50","label":"y = x/50: many crossings"},{"f":"x","label":"y = x: one crossing"}],"note":"Different lines give odd counts, even counts and large counts."}

## A18 | mcq | Real analysis · Taylor expansion | c
$f:(-1,1)\to\mathbb R$ is infinitely differentiable and $|f(x)-1-x-x^2|\le|x|^3$ for $|x|<\tfrac12$. Then
- $f(0)=f'(0)=f''(0)=1$.
- $f(0)=f'(0)=1$ and $f'''(0)=6$.
- $f(0)=f'(0)=1$ and $f''(0)=2$.
- None of the other statements is true.

### Method 1: Shortcut, read off the Taylor coefficients
1. The bound says $f(x)=1+x+x^2+O(x^3)$.
2. Taylor's theorem says $f(x)=f(0)+f'(0)x+\tfrac{f''(0)}2x^2+O(x^3)$, and such an expansion is unique.
3. Compare: $f(0)=1$, $f'(0)=1$, $\tfrac{f''(0)}2=1$, so $f''(0)=2$. **Answer (c).**
4. Nothing fixes $f'''(0)$: $f(x)=1+x+x^2+cx^3$ works for any $|c|\le1$.

### Sources
- [Taylor's theorem](https://en.wikipedia.org/wiki/Taylor%27s_theorem)

## A19 | mcq | Group theory · squaring map | a
For a group $G$: (I) $G$ is abelian. (II) $g\mapsto g^2$ is a homomorphism. Which is true?
- (I) implies (II), and (II) implies (I).
- (I) implies (II), but not conversely.
- (II) implies (I), but not conversely.
- Neither implies the other.

### Method 1: Shortcut
1. (I)⇒(II): in an abelian group $(ab)^2=abab=aabb=a^2b^2$.
2. (II)⇒(I): $(ab)^2=a^2b^2$ means $abab=aabb$. Cancel $a$ on the left and $b$ on the right: $ba=ab$.
3. **Answer (a).**

### Sources
- [Abelian group](https://en.wikipedia.org/wiki/Abelian_group)
- [Group homomorphism](https://en.wikipedia.org/wiki/Group_homomorphism)

## A20 | mcq | Real analysis · monotone limits | b
Each $f_n:[0,1]\to[0,1]$ is continuous and increasing, and for every $x$ the numbers $f_n(x)$ decrease with $n$. Let $f=\lim f_n$. Then
- $f$ is continuous.
- $f$ is right-continuous, but need not be left-continuous.
- $f$ is left-continuous, but need not be right-continuous.
- None of the other assertions is true.

### Method 1: Shortcut
1. $f$ is increasing (a limit of increasing functions), so $f(x^+)=\lim_{y\downarrow x}f(y)$ exists and $f(x^+)\ge f(x)$.
2. For each $n$ and $y>x$: $f(y)\le f_n(y)$. Let $y\downarrow x$: $f(x^+)\le f_n(x)$. Now let $n\to\infty$: $f(x^+)\le f(x)$. So $f(x^+)=f(x)$, and $f$ is right-continuous.
3. It need not be left-continuous: $f_n(x)=\min\{1,\max\{0,\,n(x-\tfrac12)+1\}\}$ decreases to the step function that is $0$ before $\tfrac12$ and $1$ from $\tfrac12$ on.
4. **Answer (b).**

### Sources
- [Semi-continuity (a decreasing limit of continuous functions is upper semicontinuous)](https://en.wikipedia.org/wiki/Semi-continuity)
- [Monotonic function](https://en.wikipedia.org/wiki/Monotonic_function)

### Plot
{"x":[0,1],"y":[-0.1,1.15],"fns":[{"f":"Math.min(1,Math.max(0,2*(x-0.5)+1))","label":"n = 2"},{"f":"Math.min(1,Math.max(0,6*(x-0.5)+1))","label":"n = 6"},{"f":"Math.min(1,Math.max(0,40*(x-0.5)+1))","label":"n = 40"}],"note":"The ramps slide down to a step at x = 1/2 that is right-continuous only."}

## B1 | tf | Real analysis · Lipschitz bounds | T
If $f:\mathbb R\to\mathbb R$ is continuously differentiable and $S\subset\mathbb R$ is bounded, then $|f(x)-f(y)|\le C_S|x-y|$ for some constant $C_S$ and all $x,y\in S$.

### Method 1: Shortcut, mean value theorem
1. $S$ lies in some closed interval $[-R,R]$. $f'$ is continuous on that compact interval, so $|f'|\le C$ there.
2. By the mean value theorem $|f(x)-f(y)|=|f'(c)||x-y|\le C|x-y|$. **True.**

### Sources
- [Mean value theorem](https://en.wikipedia.org/wiki/Mean_value_theorem)
- [Extreme value theorem](https://en.wikipedia.org/wiki/Extreme_value_theorem)

## B2 | tf | Topology · the rationals | T
There is a continuous map of $\mathbb Q$ onto $\{0,1,\dots,2026\}$.

### Method 1: Shortcut, cut $\mathbb Q$ at irrational points
1. Pick irrationals $r_1<r_2<\dots<r_{2026}$, for example $r_k=k\sqrt2$.
2. Send rationals below $r_1$ to $0$, those between $r_k$ and $r_{k+1}$ to $k$, and those above $r_{2026}$ to $2026$.
3. Each piece is open in $\mathbb Q$, because the cuts are not rational, so the map is locally constant and hence continuous. It hits every value. **True.**

### Sources
- [Totally disconnected space (ℚ is one)](https://en.wikipedia.org/wiki/Totally_disconnected_space)
- [Clopen set](https://en.wikipedia.org/wiki/Clopen_set)

## B3 | tf | Functional analysis · compactness | F
The set of $f\in C([0,1],\mathbb R)$ with $|f(x)-f(y)|\le|x-y|^{1/2}$ for all $x,y$ is compact.

### Method 1: Shortcut, constants escape
1. Every constant function $c$ satisfies the condition, so the set contains all constants and is unbounded in the sup metric.
2. A compact set must be bounded. **False.**
3. (With an extra bound such as $|f(0)|\le1$ it would be compact, by the Arzelà–Ascoli theorem.)

### Sources
- [Arzelà–Ascoli theorem](https://en.wikipedia.org/wiki/Arzel%C3%A0%E2%80%93Ascoli_theorem)
- [Hölder condition](https://en.wikipedia.org/wiki/H%C3%B6lder_condition)

## B4 | tf | Real analysis · continuous bijections | T
No continuous bijection $\mathbb R\to[0,1]$ exists.

### Method 1: Shortcut, injective means monotone
1. A continuous injective function on an interval is strictly monotone.
2. A strictly monotone continuous function on $\mathbb R$ has an open interval as its image: it never reaches its sup or inf.
3. $[0,1]$ is not open, so it can't be the image. **True.**

### Method 2: Remove a point
1. Suppose $f$ were such a bijection, and let $a=f^{-1}(\tfrac12)$.
2. $\mathbb R\setminus\{a\}$ has two pieces, $(-\infty,a)$ and $(a,\infty)$. Their images are connected, so they are intervals, and they cover $[0,1]\setminus\{\tfrac12\}$ without overlap. So one image is $[0,\tfrac12)$ and the other $(\tfrac12,1]$.
3. Say $f$ reaches $0$ at a point $b<a$. $f$ is injective and continuous, so it is strictly monotone on $(-\infty,a)$. Then the points on one side of $b$ inside $(-\infty,a)$ (left of $b$ if $f$ increases, right of it if $f$ decreases) map below $0$, which is impossible. The case $b>a$ is the same. So no such $f$ exists.

### Sources
- [Intermediate value theorem](https://en.wikipedia.org/wiki/Intermediate_value_theorem)
- [Monotonic function](https://en.wikipedia.org/wiki/Monotonic_function)

## B5 | tf | Linear algebra · diagonalisable products | F
If $A$ and $B$ are diagonalisable, then $AB$ is diagonalisable.

### Method 1: Shortcut, a 2 × 2 counter-example
1. $A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ (a swap, eigenvalues $\pm1$) and $B=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ are both diagonalisable.
2. $AB=\begin{pmatrix}0&0\\1&0\end{pmatrix}$ is nilpotent and not zero, so it is not diagonalisable. **False.**
3. It does hold when $A$ and $B$ commute, since they can then be diagonalised together.

### Sources
- [Diagonalizable matrix](https://en.wikipedia.org/wiki/Diagonalizable_matrix)
- [Simultaneous diagonalisation](https://en.wikipedia.org/wiki/Diagonalizable_matrix#Simultaneous_diagonalization)

## B6 | tf | Linear algebra · square roots of diagonalisable maps | T
If $A\in GL_5(\mathbb C)$ and $A^2$ is diagonalisable, then $A$ is diagonalisable.

### Method 1: Shortcut, minimal polynomial with distinct roots
1. $A^2$ diagonalisable means $\prod_i(A^2-\lambda_iI)=0$ for its distinct eigenvalues $\lambda_i$, all non-zero since $A$ is invertible.
2. So $A$ is a root of $\prod_i(x^2-\lambda_i)=\prod_i(x-\mu_i)(x+\mu_i)$, where $\mu_i^2=\lambda_i$.
3. Its roots $\pm\mu_i$ are all distinct, because $\lambda_i\ne0$ and the $\lambda_i$ are distinct. A matrix killed by a polynomial with distinct roots is diagonalisable. **True.**
4. Invertibility matters: $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ has $A^2=0$.

### Sources
- [Minimal polynomial and diagonalisability](https://en.wikipedia.org/wiki/Minimal_polynomial_(linear_algebra))

## B7 | tf | Real analysis · periodic functions | F
The periodic functions $\mathbb R\to\mathbb R$ (those with $f(x+c)=f(x)$ for some $c>0$) form a linear subspace.

### Method 1: Shortcut, incommensurable periods
1. $\sin x$ has period $2\pi$ and $\sin(\sqrt2x)$ has period $\sqrt2\pi$.
2. If $h=\sin x+\sin\sqrt2x$ had a period $c$, then $h''=-\sin x-2\sin\sqrt2x$ would too, and so would both $\sin x$ and $\sin\sqrt2x$ separately (solve the two equations). Then $c$ would be a multiple of $2\pi$ and of $\sqrt2\pi$, which forces $\sqrt2$ to be rational.
3. So the sum is not periodic. **False.**

### Sources
- [Periodic function](https://en.wikipedia.org/wiki/Periodic_function)

## B8 | tf | Algebra · polynomials | T
If $p\in\mathbb C[x]$ and $p(x)\ne x$, then $p(x)-x$ divides $p(p(x))-x$.

### Method 1: Shortcut, split the difference
1. $p(p(x))-x=\big[p(p(x))-p(x)\big]+\big[p(x)-x\big]$.
2. For any polynomial, $u-v$ divides $p(u)-p(v)$. With $u=p(x)$ and $v=x$, $p(x)-x$ divides the first bracket.
3. It obviously divides the second. **True.**

### Sources
- [Polynomial: the factor theorem](https://en.wikipedia.org/wiki/Factor_theorem)

## B9 | tf | Linear algebra · stochastic matrices | T
If $A$ is square with non-negative entries and every row sums to $1$, every eigenvalue has $|\lambda|\le1$.

### Method 1: Shortcut, the largest coordinate
1. Let $Av=\lambda v$, $v\ne0$, and choose $i$ with $|v_i|$ largest.
2. $|\lambda||v_i|=\Big|\sum_ja_{ij}v_j\Big|\le\sum_ja_{ij}|v_j|\le|v_i|\sum_ja_{ij}=|v_i|$.
3. So $|\lambda|\le1$. **True.**

### Sources
- [Stochastic matrix](https://en.wikipedia.org/wiki/Stochastic_matrix)
- [Gershgorin circle theorem](https://en.wikipedia.org/wiki/Gershgorin_circle_theorem)

## B10 | tf | Metric spaces · embedding in ℝⁿ | F
Every metric space with exactly four points can be placed in some $\mathbb R^n$ with all distances kept.

### Method 1: Shortcut, a star that can't be drawn
1. Take a centre $o$ and three points $a,b,c$ with $d(o,\cdot)=1$ and all other distances $2$. This is a metric.
2. In $\mathbb R^n$, $|a-b|=2=|a-o|+|o-b|$ forces $o$ to be the midpoint of $a$ and $b$. Likewise $o$ is the midpoint of $a$ and $c$, so $b=c$. That is a contradiction. **False.**

### Sources
- [Isometric embedding and Euclidean distance](https://en.wikipedia.org/wiki/Isometry)
- [Cayley–Menger determinant (when a distance table fits in ℝⁿ)](https://en.wikipedia.org/wiki/Cayley%E2%80%93Menger_determinant)

## B11 | tf | Real analysis · uniform convergence | T
$f:\mathbb R\to\mathbb R$ is continuous and $f_n(x)=f(x^n)$. If $(f_n)$ converges uniformly on $\mathbb R$, then $f$ is constant.

### Method 1: Shortcut, substitute $y=x^n$
1. Uniform convergence makes $(f_n)$ uniformly Cauchy. Take $n$ odd and compare $f_n$ with $f_{n+1}$.
2. As $x$ runs over $\mathbb R$, $y=x^n$ runs over all of $\mathbb R$, and $x^{n+1}=|y|^{(n+1)/n}$. So $\sup_y\big|f(y)-f(|y|^{1+1/n})\big|\to0$.
3. Similarly, comparing $f_n$ and $f_{2n}$ gives $\sup_{y\ge0}|f(y)-f(y^2)|<\epsilon$ for every $\epsilon$. That sup does not depend on $n$, so $f(y)=f(y^2)$, and then $f(y)=f(y^{1/2^k})\to f(1)$ for every $y>0$.
4. Step 2 then gives $f(y)=f(1)$ for negative $y$ as well, and continuity covers $0$. **True.**

### Sources
- [Uniform convergence and the uniform Cauchy criterion](https://en.wikipedia.org/wiki/Uniform_convergence#Properties)

## B12 | tf | Topology · finite spaces | T
For finite metric spaces $X,Y$: $X$ and $Y$ are homeomorphic exactly when $C(X,\mathbb R)$ and $C(Y,\mathbb R)$ are isomorphic as vector spaces.

### Method 1: Shortcut, everything is about the number of points
1. A finite metric space is discrete, so two are homeomorphic exactly when they have the same number of points.
2. Every function on a discrete space is continuous, so $C(X,\mathbb R)=\mathbb R^{\#X}$, of dimension $\#X$.
3. Both conditions mean $\#X=\#Y$. **True.**

### Sources
- [Discrete space](https://en.wikipedia.org/wiki/Discrete_space)

## B13 | tf | Group theory · Sylow subgroups | F
If a finite group is the union of its Sylow subgroups, its order is a prime power.

### Method 1: Shortcut, $S_3$
1. $S_3$ has order $6$. Its Sylow 2-subgroups are the three subgroups $\{e,(ab)\}$, and its Sylow 3-subgroup is $\{e,(123),(132)\}$.
2. Together they contain the identity, all 3 transpositions and both 3-cycles: all 6 elements. Yet $6$ is not a prime power. **False.**

### Sources
- [Sylow theorems](https://en.wikipedia.org/wiki/Sylow_theorems)
- [Symmetric group S₃](https://en.wikipedia.org/wiki/Dihedral_group_of_order_6)

## B14 | tf | Linear algebra · matrix functions | F
For a real $2\times2$ matrix $A$, if the series $\sin A=\sum_{n\ge1}(-1)^{n-1}\dfrac{A^{2n-1}}{(2n-1)!}$ converges, every eigenvalue of $\sin A$ has absolute value at most $1$.

### Method 1: Shortcut, complex eigenvalues
1. The series always converges, and the eigenvalues of $\sin A$ are $\sin\lambda$ for the eigenvalues $\lambda$ of $A$.
2. Take $A=\begin{pmatrix}0&-2\\2&0\end{pmatrix}$, with eigenvalues $\pm2i$. Then $\sin(2i)=i\sinh2$, and $|\sinh 2|\approx3.63>1$. **False.**

### Check it by computer
```python
import numpy as np, math
A = np.array([[0, -2], [2, 0]], float)
S = sum((-1)**(n-1) * np.linalg.matrix_power(A, 2*n-1) / math.factorial(2*n-1) for n in range(1, 40))
print(np.abs(np.linalg.eigvals(S)))   # [3.627 3.627]
```

### Sources
- [Matrix function](https://en.wikipedia.org/wiki/Matrix_function)
- [Hyperbolic functions: sin(ix) = i sinh x](https://en.wikipedia.org/wiki/Hyperbolic_functions)

## B15 | tf | Group theory · abelian groups | F
If $A$ is a finite abelian group of order $2025$, then $A\cong H\times A/H$ for every subgroup $H$.

### Method 1: Shortcut, a cyclic group of order 9
1. $2025=3^4\cdot5^2$. Take $A=\mathbb Z_{2025}$, cyclic, and $H$ its subgroup of order $3$.
2. Its 3-part is $\mathbb Z_{81}$, but $H\times A/H\cong\mathbb Z_3\times\mathbb Z_{675}$ has 3-part $\mathbb Z_3\times\mathbb Z_{27}$, which is not cyclic. **False.**
3. In short, $\mathbb Z_9\not\cong\mathbb Z_3\times\mathbb Z_3$, though $\mathbb Z_9/\mathbb Z_3\cong\mathbb Z_3$.

### Sources
- [Fundamental theorem of finite abelian groups](https://en.wikipedia.org/wiki/Finitely_generated_abelian_group)

## B16 | tf | Linear algebra · operators on polynomials | F
$L:\mathbb R[t]\to\mathbb R[t]$, $L(f)=3f+2f'$, is injective but not surjective.

### Method 1: Shortcut, $L$ is invertible on each degree
1. On polynomials of degree at most $n$, $D=d/dt$ is nilpotent, so $L=3I+2D$ is invertible there. Its inverse is $\tfrac13\sum_k\big(-\tfrac{2}{3}D\big)^k$, a finite sum.
2. So $L$ is a bijection of $\mathbb R[t]$. It *is* surjective, and the statement is **False.**

### Sources
- [Nilpotent operator and the Neumann series](https://en.wikipedia.org/wiki/Neumann_series)

## B17 | tf | Group theory · conjugacy in Sₙ | T
Given $\sigma_1,\dots,\sigma_{80}\in S_{236}$ with every $\sigma_i^3=\mathrm{id}$, some two of them are conjugate.

### Method 1: Shortcut, pigeonhole on cycle types
1. $\sigma^3=\mathrm{id}$ means every cycle has length $1$ or $3$. Two permutations are conjugate exactly when they have the same cycle type.
2. The type is fixed by the number $k$ of 3-cycles, with $0\le3k\le236$. So $k=0,1,\dots,78$: just $79$ classes.
3. Eighty permutations in 79 classes: two share a class. **True.**

### Sources
- [Conjugacy classes of the symmetric group](https://en.wikipedia.org/wiki/Symmetric_group#Conjugacy_classes)
- [Pigeonhole principle](https://en.wikipedia.org/wiki/Pigeonhole_principle)

## B18 | tf | Combinatorics · fixed points | T
The average number of fixed points over all $\sigma\in S_{10}$ is $1$.

### Method 1: Shortcut, linearity of expectation
1. Each of the 10 points is fixed by exactly $9!$ of the $10!$ permutations: probability $\tfrac1{10}$.
2. Adding over the 10 points gives $10\cdot\tfrac1{10}=1$. **True.**

### Method 2: Burnside's lemma
1. The average number of fixed points equals the number of orbits. $S_{10}$ acts transitively on $\{1,\dots,10\}$, so there is one orbit.

### Sources
- [Burnside's lemma](https://en.wikipedia.org/wiki/Burnside%27s_lemma)
- [Linearity of expectation](https://en.wikipedia.org/wiki/Expected_value#Properties)

## B19 | tf | Topology · connectedness | F
The set of $(b,c)\in\mathbb R^2$ for which $x^2+bx+c$ has distinct complex roots is connected.

### Method 1: Shortcut, a parabola cuts the plane in two
1. The roots are distinct exactly when $b^2-4c\ne0$. So the set is the plane minus the parabola $c=b^2/4$.
2. The continuous function $b^2-4c$ is positive on one part and negative on the other, and never $0$. So the set splits into two non-empty open pieces. **False.**

### Sources
- [Discriminant](https://en.wikipedia.org/wiki/Discriminant)
- [Connected space](https://en.wikipedia.org/wiki/Connected_space)

## B20 | tf | Number theory · Fermat's little theorem | T
For every integer $n\ge10$, $1^{6n}+2^{6n}+\dots+2025^{6n}$ is divisible by $7$.

### Method 1: Shortcut, Fermat
1. If $7\nmid a$, then $a^6\equiv1\pmod7$, so $a^{6n}\equiv1$. If $7\mid a$, the term is $\equiv0$.
2. So the sum is congruent to the number of $a\le2025$ not divisible by $7$: $2025-\lfloor2025/7\rfloor=2025-289=1736$.
3. $1736=7\times248$. **True** (in fact for every $n\ge1$).

### Check it by computer
```python
print(sum(pow(a, 60, 7) for a in range(1, 2026)) % 7)   # 0
```

### Sources
- [Fermat's little theorem](https://en.wikipedia.org/wiki/Fermat%27s_little_theorem)
