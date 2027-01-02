---
id: isi-2023-pca
exam: isi-cmi
year: 2023
subject: M.Tech Computer Science and Cryptology & Security, objective test (test code PCA)
title: ISI Admission Test 2023, M.Tech CS and CrS, PCA "Sample Questions" (official posted file)
paper: https://admission.isical.ac.in/PreviousQuestion/MTech-CS-and-CrS-PCA-2023.pdf
source: official
status: unverified
key: We found no ISI answer key for this file, so every answer here is our own worked solution (Unofficial key), each checked by hand and most by computer.
marking: 40 multiple-choice questions, each with four options (A) to (D) and one correct. The file does not state marks or negative marks.
notes: ISI posts this file for 2023 on its previous question papers page, but the file itself is headed "Sample Questions (PCA)", so it is a set of sample questions for the 2023 PCA test, not necessarily the exam booklet. We read it from the PDF's extracted text, which loses raised exponents, summation and product signs, integral signs, fraction bars and overbars. Six questions are left out because a lost symbol changes what the question or its options say: Q4 (the exponents in the options), Q7 (fractions and square roots in the options), Q8 (the integral, its limits and the integrand), Q18 (the exponent and brackets in two options), Q38 (the upper bounds in the options) and Q40 (the complement bars in the Boolean expression). Where a raised digit or letter printed inline is read as an exponent (Q3, Q5, Q13, Q19, Q20), or the text's product or sum sign is read as such (Q10, Q14), the method says so and explains why no other reading fits. Questions are restated in our own words; open the official file for the exact wording.
---

## Q1 | mcq | Probability · conditional probability with dice | b
Two fair six-sided dice are thrown. You are told that the total shown is a perfect square. What is the probability that at least one die shows a $3$?
- $1/9$
- $4/7$
- $1/18$
- $7/36$

### Method 1: Shortcut, shrink the sample space to the given event
1. With two dice the total lies between $2$ and $12$, so the only perfect squares are $4$ and $9$.
2. Total $4$: $(1,3),(2,2),(3,1)$, three outcomes. Total $9$: $(3,6),(4,5),(5,4),(6,3)$, four outcomes. So the given event has $7$ equally likely outcomes.
3. Of these, $(1,3),(3,1),(3,6),(6,3)$ contain a $3$: four outcomes.
4. The conditional probability is $4/7$. **Answer (b).**
5. $7/36$ is the probability of the condition itself, and $1/9$ and $1/18$ forget to divide by it; a conditional probability must be computed inside the $7$ outcomes.

### Check it by computer
```python
from fractions import Fraction
cond = [(a, b) for a in range(1, 7) for b in range(1, 7) if a + b in (4, 9)]
print(Fraction(sum(3 in p for p in cond), len(cond)))  # 4/7
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Conditional probability (Wikipedia)](https://en.wikipedia.org/wiki/Conditional_probability)

## Q2 | mcq | Linear algebra · solving a linear system | c
Consider the system $x+y+z=5$ and $2x+2y+3z=4$ in the real unknowns $x,y,z$. Which is true?
- It has no solution.
- It has exactly one solution.
- It has infinitely many solutions.
- None of the above.

### Method 1: Shortcut, eliminate $x+y$
1. Put $s=x+y$. The equations become $s+z=5$ and $2s+3z=4$.
2. Subtract twice the first from the second: $z=4-10=-6$, so $s=11$.
3. So every $(x,\,11-x,\,-6)$ is a solution, one for each real $x$: infinitely many. **Answer (c).**
4. The system is consistent (so not (a)), and two equations in three unknowns can never pin down a single point (so not (b)).

### Method 2: Ranks
1. The coefficient matrix has rows $(1,1,1)$ and $(2,2,3)$, which are not multiples of each other, so its rank is $2$.
2. The augmented matrix also has rank $2$ (it has only two rows), so the system is consistent.
3. With $3$ unknowns and rank $2$ there is $3-2=1$ free parameter, so infinitely many solutions.

### Check it by computer
```python
import sympy as sp
x, y, z = sp.symbols('x y z')
print(sp.linsolve([x + y + z - 5, 2*x + 2*y + 3*z - 4], x, y, z))  # one free parameter
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [MIT OCW 18.06 Linear Algebra](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/)

## Q3 | mcq | Calculus · substitution and integration by parts | b
Suppose $g'(x)=f(x)$. Which expression equals $\displaystyle\int x^3 f(x^2)\,dx$?
- $x^2g(x^2)-\int x\,g(x^2)\,dx+C$
- $\tfrac12x^2g(x^2)-\int x\,g(x^2)\,dx+C$
- $2x^2g(x^2)-\int x\,g(x^2)\,dx+C$
- $x^2g(x^2)-\tfrac12\int x\,g(x^2)\,dx+C$

### Method 1: Shortcut, differentiate the options
1. The derivative of $g(x^2)$ is $2x\,f(x^2)$ by the chain rule.
2. Differentiate option (b): $\tfrac{d}{dx}\big[\tfrac12x^2g(x^2)\big]=x\,g(x^2)+\tfrac12x^2\cdot2x\,f(x^2)=x\,g(x^2)+x^3f(x^2)$.
3. Subtracting the derivative of $\int x\,g(x^2)\,dx$, which is $x\,g(x^2)$, leaves exactly $x^3f(x^2)$. **Answer (b).**
4. The same test gives $x\,g(x^2)+2x^3f(x^2)$ for (a), $3x\,g(x^2)+4x^3f(x^2)$ for (c) and $\tfrac32x\,g(x^2)+2x^3f(x^2)$ for (d), so they fail.

### Method 2: Substitute, then integrate by parts
1. Write $x^3f(x^2)\,dx=x^2\cdot f(x^2)\cdot x\,dx$ and put $u=x^2$, $du=2x\,dx$: the integral is $\tfrac12\int u\,f(u)\,du$.
2. By parts with $g'(u)=f(u)$: $\int u f(u)\,du=u\,g(u)-\int g(u)\,du$.
3. Back in $x$: $\int g(u)\,du=\int g(x^2)\,2x\,dx$, so the answer is $\tfrac12x^2g(x^2)-\int x\,g(x^2)\,dx+C$.
4. About the reading: the PDF's text prints the exponents inline (it shows "x2" and "3f(x2"); reading them as $x^3$ and $x^2$ is the only reading in which any option is correct.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
g = sp.exp(x)                      # any test function g, with f = g'
f = sp.diff(g, x)
optB = sp.Rational(1, 2)*x**2*g.subs(x, x**2) - sp.integrate(x*g.subs(x, x**2), x)
print(sp.simplify(sp.diff(optB, x) - x**3*f.subs(x, x**2)))  # 0
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Integration by parts (Wikipedia)](https://en.wikipedia.org/wiki/Integration_by_parts)

## Q5 | mcq | Combinatorics · chains of subsets | c
Let $S$ be a set with $n$ elements. In how many ways can we choose $n$ different non-empty subsets $X_1,X_2,\dots,X_n$ of $S$ with $X_1\subseteq X_2\subseteq\cdots\subseteq X_n$?
- $\binom n1\binom n2\cdots\binom nn$
- $1$
- $n!$
- $2^n$

### Method 1: Shortcut, the sizes are forced
1. The sets are different and nested, so each inclusion is strict and the sizes strictly increase: $1\le|X_1|<|X_2|<\dots<|X_n|\le n$.
2. So $|X_k|=k$ for every $k$, and $X_n=S$.
3. Such a chain is the same as ordering the elements of $S$: $X_1$ holds the first, $X_2$ adds the second, and so on. There are $n!$ orderings. **Answer (c).**
4. (a) counts choosing each $X_k$ of size $k$ independently, ignoring nesting; $1$ and $2^n$ do not count orderings. The file prints the last option as "2n" with the exponent inline; it is wrong under either reading.

### Check it by computer
```python
from itertools import combinations
def chains(n):
    S = range(n)
    subs = [frozenset(c) for k in range(1, n + 1) for c in combinations(S, k)]
    def go(prev, k):
        if k == n:
            return 1
        return sum(go(s, k + 1) for s in subs if prev < s)
    return go(frozenset(), 0)
print([chains(n) for n in range(1, 6)])  # [1, 2, 6, 24, 120]
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Permutation (Wikipedia)](https://en.wikipedia.org/wiki/Permutation)

## Q6 | mcq | Linear algebra · rank and the adjugate | c
$A$ is a $4\times4$ matrix such that neither $A$ nor its adjugate $\operatorname{adj}(A)$ is the zero matrix, and $\det A=0$. What is the rank of $A$?
- $1$
- $2$
- $3$
- $4$

### Method 1: Shortcut, the adjugate needs a non-zero $3\times3$ minor
1. The entries of $\operatorname{adj}(A)$ are (signed) $3\times3$ minors of $A$. Since $\operatorname{adj}(A)\neq0$, some $3\times3$ minor is non-zero, so $\operatorname{rank}A\ge3$.
2. Since $\det A=0$, $\operatorname{rank}A\le3$.
3. So the rank is exactly $3$. **Answer (c).**
4. Rank $1$ or $2$ would make every $3\times3$ minor zero and the adjugate zero; rank $4$ would need $\det A\neq0$.

### Check it by computer
```python
import sympy as sp
A = sp.diag(1, 2, 3, 0)          # a rank-3 example
print(A.det(), A.adjugate() != sp.zeros(4), A.rank())  # 0 True 3
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Adjugate matrix (Wikipedia)](https://en.wikipedia.org/wiki/Adjugate_matrix)

## Q9 | mcq | Calculus · the derivative as a map | c
Let $C_0$ be the set of continuous functions $[0,1]\to\mathbb R$ and $C_1$ the set of differentiable functions $[0,1]\to\mathbb R$ with continuous derivative (one-sided at the end points). Define $T:C_1\to C_0$ by $T(g)=g'$. Which is true?
- $T$ is one-to-one and onto.
- $T$ is one-to-one but not onto.
- $T$ is onto but not one-to-one.
- $T$ is neither one-to-one nor onto.

### Method 1: Shortcut, constants and antiderivatives
1. Not one-to-one: $g(x)=0$ and $g(x)=1$ are different members of $C_1$ with the same derivative $0$.
2. Onto: for any continuous $f$, the function $g(x)=\int_0^x f(t)\,dt$ is in $C_1$ and $g'=f$ by the fundamental theorem of calculus.
3. So $T$ is onto but not one-to-one. **Answer (c).**
4. (a) and (b) need one-to-one, which constants break; (d) denies onto, which the integral gives.

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Fundamental theorem of calculus (Wikipedia)](https://en.wikipedia.org/wiki/Fundamental_theorem_of_calculus)

## Q10 | mcq | Number theory · counting divisors | c
How many distinct even divisors does the product $1!\cdot2!\cdot3!\cdot4!\cdot5!$ have?
- $24$
- $32$
- $64$
- $72$

### Method 1: Shortcut, factorise and fix one factor of 2
1. The product is $1\cdot2\cdot6\cdot24\cdot120=34560=2^8\cdot3^3\cdot5$.
2. An even divisor is $2^a3^b5^c$ with $1\le a\le8$, $0\le b\le3$, $0\le c\le1$: $8\cdot4\cdot2=64$ choices. **Answer (c).**
3. $72=9\cdot4\cdot2$ counts all divisors (odd ones too); $24$ and $32$ come from wrong exponents of $2$ or $3$.
4. About the reading: the PDF's text shows the product sign as a stray letter with limits $k=1$ and $5$; the product of $k!$ is the only reading that gives any of the options.

### Check it by computer
```python
import math, sympy as sp
n = math.prod(math.factorial(k) for k in range(1, 6))
print(n, sp.factorint(n), sum(1 for d in sp.divisors(n) if d % 2 == 0))  # 34560 {2: 8, 3: 3, 5: 1} 64
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Divisor function (Wikipedia)](https://en.wikipedia.org/wiki/Divisor_function)

## Q11 | mcq | Coordinate geometry · lines with equal intercepts | d
A line passes through the point where $3x-4y+1=0$ meets $5x+y=1$, and it cuts off equal intercepts of the same sign on the two axes. Find its equation.
- $23x-23y+11=0$
- $23x-23y-11=0$
- $23x+23y+11=0$
- $23x+23y-11=0$

### Method 1: Shortcut, equal intercepts means $x+y=c$
1. A line with equal non-zero intercepts $c$ on both axes is $\frac xc+\frac yc=1$, that is $x+y=c$.
2. Solve the two given lines: from $5x+y=1$, $y=1-5x$; then $3x-4+20x=-1$, so $x=\tfrac3{23}$ and $y=\tfrac8{23}$.
3. Then $c=\tfrac3{23}+\tfrac8{23}=\tfrac{11}{23}$, and the line is $23x+23y-11=0$. **Answer (d).**
4. (a) and (b) have slope $+1$, so their intercepts have opposite signs; (c) has the right slope but intercepts $-\tfrac{11}{23}$, and the point $(\tfrac3{23},\tfrac8{23})$ does not lie on it.

### Method 2: Family of lines through the intersection
1. Every line through the intersection is $(3x-4y+1)+\lambda(5x+y-1)=0$.
2. Equal intercepts need equal coefficients of $x$ and $y$: $3+5\lambda=-4+\lambda$, so $\lambda=-\tfrac74$.
3. Multiply by $4$: $12x-16y+4-35x-7y+7=0$, that is $-23x-23y+11=0$, the same line.

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols('x y')
P = sp.solve([3*x - 4*y + 1, 5*x + y - 1], [x, y])
print(P, 23*P[x] + 23*P[y] - 11)  # {x: 3/23, y: 8/23} 0
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Intercept (Wikipedia)](https://en.wikipedia.org/wiki/Y-intercept)

## Q12 | mcq | Linear algebra · trace of a commutator | b | note="This rests on reading largest and smallest as comparing real eigenvalues, as the question does; see step 4."
$A$ and $B$ are square matrices, and the largest eigenvalue of $AB-BA$ is positive. What can be said about the smallest eigenvalue of $AB-BA$?
- It must be positive.
- It must be negative.
- It must be $0$.
- None of the above.

### Method 1: Shortcut, a commutator has trace zero
1. $\operatorname{tr}(AB)=\operatorname{tr}(BA)$, so $\operatorname{tr}(AB-BA)=0$.
2. The trace is the sum of the eigenvalues, so the eigenvalues of $AB-BA$ add up to $0$.
3. If the largest is positive, the others must make up a negative total, so the smallest is negative. **Answer (b).**
4. A caveat: speaking of the largest and smallest eigenvalue assumes they are real (as for a symmetric $AB-BA$); a real matrix can also have complex eigenvalues, which cannot be ordered, and then the argument needs all eigenvalues to be real. (a) and (c) are impossible under the question's reading, since a positive largest eigenvalue with a non-negative smallest would give a positive trace.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(1)
A = rng.normal(size=(4, 4)); A = A + A.T
B = rng.normal(size=(4, 4)); B = B - B.T     # then AB - BA is symmetric, so its eigenvalues are real
ev = np.linalg.eigvalsh(A @ B - B @ A)
print(np.round(ev, 3), round(ev.sum(), 10))   # smallest negative, largest positive, sum 0
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Trace (linear algebra) (Wikipedia)](https://en.wikipedia.org/wiki/Trace_(linear_algebra))

## Q13 | mcq | Probability · distribution of the maximum | d
A fair die is rolled $5$ times. What is the probability that the largest number shown is $5$?
- $5/6$
- $1/6$
- $1-(1/6)^6$
- $(5/6)^5-(2/3)^5$

### Method 1: Shortcut, "at most 5" minus "at most 4"
1. The maximum is at most $5$ when every roll is in $\{1,\dots,5\}$: probability $(5/6)^5$.
2. The maximum is at most $4$ with probability $(4/6)^5=(2/3)^5$.
3. The maximum is exactly $5$ in the first event but not the second: $(5/6)^5-(2/3)^5\approx0.270$. **Answer (d).**
4. $5/6$ and $1/6$ are chances for a single roll, and $1-(1/6)^6$ is close to $1$, far too large. The file prints the exponents inline (as "(1/6)6" and "(5/6)5"); read as plain products, option (d) would equal option (a), so exponents are meant.

### Check it by computer
```python
from itertools import product
from fractions import Fraction
good = sum(1 for t in product(range(1, 7), repeat=5) if max(t) == 5)
print(Fraction(good, 6**5) == Fraction(5, 6)**5 - Fraction(2, 3)**5, good / 6**5)  # True 0.2701...
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Order statistic (Wikipedia)](https://en.wikipedia.org/wiki/Order_statistic)

## Q14 | mcq | Sequences and series · ratio test and Raabe's test | a
For $x>0$, consider the power series $\displaystyle\sum_n a_n x^n$ with $a_n=\frac{3\cdot6\cdot9\cdots(3n)}{7\cdot10\cdot13\cdots(3n+4)}$. Which is true?
- It converges for $0<x\le1$ and diverges for $x>1$.
- It converges for all $x>0$.
- It converges for $0<x<\tfrac12$ and diverges for $x\ge\tfrac12$.
- It converges for $\tfrac12<x<1$ and diverges for $0<x\le\tfrac12$ and for $x\ge1$.

### Method 1: Shortcut, ratio test, then Raabe at $x=1$
1. $\dfrac{a_{n+1}x^{n+1}}{a_nx^n}=\dfrac{3n+3}{3n+7}\,x\to x$. So the series converges for $0<x<1$ and diverges for $x>1$.
2. At $x=1$ the ratio test is silent. Raabe's test: $n\Big(1-\dfrac{3n+3}{3n+7}\Big)=\dfrac{4n}{3n+7}\to\dfrac43>1$, so the series converges at $x=1$.
3. Hence convergence exactly for $0<x\le1$. **Answer (a).**
4. (b) ignores the radius of convergence $1$; (c) and (d) put the boundary at $\tfrac12$, but the ratio tends to $x$, not $2x$. (A power series with positive coefficients cannot converge at some $x$ and diverge at a smaller one, which also rules out (d).)
5. About the reading: the PDF's text lost the summation sign's limits; whether the sum starts at $n=0$ or $n=1$ does not affect convergence.

### Method 2: Size of the terms at $x=1$
1. $\ln a_n=\sum_{k=1}^n\ln\Big(1-\dfrac4{3k+4}\Big)\approx-\dfrac43\ln n+\text{const}$.
2. So $a_n$ behaves like a constant times $n^{-4/3}$, and $\sum n^{-4/3}$ converges because $\tfrac43>1$.

### Check it by computer
```python
import math
a, s = 1.0, 0.0
for n in range(1, 200001):
    a *= 3*n / (3*n + 4)
    s += a
    if n in (1000, 200000):
        print(n, round(a * n**(4/3), 4), round(s, 4))  # a_n * n^(4/3) settles near 1.19; the sums grow ever more slowly towards a finite limit
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Raabe's test, in Convergence tests (Wikipedia)](https://en.wikipedia.org/wiki/Convergence_tests)

## Q15 | mcq | Sequences and series · a linear recurrence and its limit | b
Let $0<\alpha<1$ and let the sequence $x_0,x_1,x_2,\dots$ satisfy $x_{n+1}=\alpha x_n+(1-\alpha)x_{n-1}$ for $n\ge1$. If $x_n\to\ell$, find $\ell$.
- $\dfrac{\alpha x_0+x_1}{1-\alpha}$
- $\dfrac{(1-\alpha)x_0+x_1}{2-\alpha}$
- $\dfrac{\alpha x_0+x_1}{2-\alpha}$
- $\dfrac{(1-\alpha)x_1+x_0}{2-\alpha}$

### Method 1: Shortcut, find the quantity that never changes
1. Add $(1-\alpha)x_n$ to both sides: $x_{n+1}+(1-\alpha)x_n=x_n+(1-\alpha)x_{n-1}$.
2. So $x_{n+1}+(1-\alpha)x_n$ is the same for every $n$; at $n=0$ it is $x_1+(1-\alpha)x_0$.
3. Let $n\to\infty$: $\ell+(1-\alpha)\ell=x_1+(1-\alpha)x_0$, so $\ell=\dfrac{(1-\alpha)x_0+x_1}{2-\alpha}$. **Answer (b).**
4. Test with $x_0=x_1=1$ (constant sequence, $\ell=1$): (a) gives $\frac{1+\alpha}{1-\alpha}\ne1$ and (c) gives $\frac{1+\alpha}{2-\alpha}\ne1$. Test with $x_0=0$, $x_1=1$: (d) gives $\frac{1-\alpha}{2-\alpha}$, but the invariant gives $\frac1{2-\alpha}$.

### Method 2: Characteristic roots
1. The characteristic equation $r^2-\alpha r-(1-\alpha)=0$ has roots $1$ and $-(1-\alpha)$, and $|1-\alpha|<1$.
2. So $x_n=P+Q(\alpha-1)^n\to P$. From $x_0=P+Q$ and $x_1=P+Q(\alpha-1)$: $P=\dfrac{(1-\alpha)x_0+x_1}{2-\alpha}$.

### Check it by computer
```python
alpha, x0, x1 = 0.3, 2.0, 7.0
a, b = x0, x1
for _ in range(200):
    a, b = b, alpha*b + (1 - alpha)*a
print(round(b, 10), round(((1 - alpha)*x0 + x1) / (2 - alpha), 10))  # equal
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Linear recurrence with constant coefficients (Wikipedia)](https://en.wikipedia.org/wiki/Linear_recurrence_with_constant_coefficients)

## Q16 | mcq | Linear algebra · eigenspace from a null space | b
A $3\times3$ matrix $A$ has $-1$ as an eigenvalue, and $A+I$ has rows $(1,0,-2)$, $(0,0,0)$, $(0,0,0)$. Which describes the eigenvectors of $A$ for $-1$ (together with the zero vector)?
- $(2t,0,t)^T$, $t\in\mathbb R$
- $(2t,s,t)^T$, $s,t\in\mathbb R$
- $(t,0,-2t)^T$, $t\in\mathbb R$
- $(t,s,2t)^T$, $s,t\in\mathbb R$

### Method 1: Shortcut, solve $(A+I)v=0$
1. The eigenvectors for $-1$ are the non-zero solutions of $(A+I)v=0$.
2. With $v=(x,y,z)^T$ the only equation is $x-2z=0$; $y$ and $z$ are free.
3. So $v=(2t,s,t)^T$ with $s,t$ real. **Answer (b).**
4. $A+I$ has rank $1$, so the eigenspace has dimension $3-1=2$: that rules out the one-parameter options (a) and (c). (d) has $z=2x$ instead of $x=2z$.

### Check it by computer
```python
import sympy as sp
print((sp.Matrix([[1, 0, -2], [0, 0, 0], [0, 0, 0]])).nullspace())  # spanned by (0,1,0) and (2,0,1)
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Eigenvalues and eigenvectors (Wikipedia)](https://en.wikipedia.org/wiki/Eigenvalues_and_eigenvectors)

## Q17 | mcq | Calculus · counting real roots | b
How many real roots does $x^3-2x+7$ have?
- $0$
- $1$
- $2$
- $3$

### Method 1: Shortcut, both turning values have the same sign
1. A real cubic always has at least one real root, which rules out $0$.
2. $f'(x)=3x^2-2=0$ at $x=\pm\sqrt{2/3}\approx\pm0.816$.
3. $f(-0.816)\approx8.09$ and $f(0.816)\approx5.91$: both turning values are positive, so the graph crosses the axis only once, to the left of $x=-0.816$. **Answer (b).**
4. Three roots would need the local maximum and local minimum on opposite sides of the axis, and two distinct roots would need one of them to be exactly $0$.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
print(sp.Poly(x**3 - 2*x + 7).count_roots(), sp.discriminant(x**3 - 2*x + 7))  # 1, negative discriminant
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Cubic equation (Wikipedia)](https://en.wikipedia.org/wiki/Cubic_equation)

## Q19 | mcq | Functions · existence of inverses | d
Let $f(x)=x^{x-1}$ for $x>1$, and $g(x)=7-x^3$ for every real $x$. Which is true?
- Neither $f^{-1}$ nor $g^{-1}$ exists.
- $f^{-1}$ exists but $g^{-1}$ does not.
- $f^{-1}$ does not exist but $g^{-1}$ does.
- Both $f^{-1}$ and $g^{-1}$ exist.

### Method 1: Shortcut, both functions are strictly monotonic
1. $\ln f(x)=(x-1)\ln x$, whose derivative $\ln x+\frac{x-1}x$ is positive for $x>1$. So $f$ is strictly increasing, hence one-to-one, and has an inverse on its range $(1,\infty)$.
2. $g'(x)=-3x^2\le0$ with equality only at $x=0$, so $g$ is strictly decreasing on $\mathbb R$; it also takes every real value, so $g^{-1}:\mathbb R\to\mathbb R$ exists.
3. Both inverses exist. **Answer (d).**
4. The question gives no codomain, so "the inverse exists" is read as "the function is one-to-one"; that is how (a), (b) and (c) fail. The file prints the exponents inline; even the reading $x(x-1)$ and $7-3x$ gives strictly monotonic functions on these domains, so the answer does not depend on it.

### Check it by computer
```python
import numpy as np
xs = np.linspace(1.0001, 20, 200001)
print(np.all(np.diff(xs**(xs - 1)) > 0))           # True: f strictly increasing
ys = np.linspace(-20, 20, 200001)
print(np.all(np.diff(7 - ys**3) < 0))              # True: g strictly decreasing
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Inverse function (Wikipedia)](https://en.wikipedia.org/wiki/Inverse_function)

## Q20 | mcq | Linear algebra · rank of a parametrised matrix | a
Let $A$ be the $3\times3$ matrix with rows $(a,1,1)$, $(b,a,1)$, $(1,1,1)$. How many integer pairs $(a,b)$ with $0\le a,b\le2021$ make $\operatorname{rank}A=2$?
- $2021$
- $2020$
- $2021^2-1$
- $2020\times2021$

### Method 1: Shortcut, the determinant is a perfect square
1. Expand along the first row: $\det A=a(a-1)-(b-1)+(b-a)=a^2-2a+1=(a-1)^2$.
2. Rank $2$ needs $\det A=0$, so $a=1$. Then the rows are $(1,1,1)$, $(b,1,1)$, $(1,1,1)$.
3. These have rank $2$ exactly when $(b,1,1)$ is not a multiple of $(1,1,1)$, that is $b\ne1$. So $b$ takes $2022-1=2021$ values. **Answer (a).**
4. $2020$ drops one value of $b$ too many; $2021^2-1$ and $2020\times2021$ count pairs with $a\ne1$, where $\det A\ne0$ and the rank is $3$. (The file prints option (c) with its exponent inline.)

### Check it by computer
```python
import sympy as sp
a, b = sp.symbols('a b')
A = sp.Matrix([[a, 1, 1], [b, a, 1], [1, 1, 1]])
print(sp.factor(A.det()))                                           # (a - 1)**2
print(sum(1 for bb in range(2022) if A.subs({a: 1, b: bb}).rank() == 2))  # 2021
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Rank (linear algebra) (Wikipedia)](https://en.wikipedia.org/wiki/Rank_(linear_algebra))

## Q21 | mcq | Logic · deductions from conditionals | c
Four friends, Amir, Bhola, Chaitali and Deepak, are invited to a party. If Bhola and Chaitali both come, Deepak comes too. If Bhola does not come, Amir does not come. Given that Deepak does not come, which must be true?
- Chaitali does not come.
- Amir does not come.
- Either (a) or (b), or both.
- None of the above.

### Method 1: Shortcut, contrapositive, then split into cases
1. The contrapositive of the first rule: if Deepak does not come, then Bhola and Chaitali do not both come. So Bhola is absent or Chaitali is absent.
2. Case Bhola absent: by the second rule Amir is absent, so (b) holds. Case Chaitali absent: (a) holds.
3. So in every case at least one of (a), (b) holds. **Answer (c).**
4. (a) alone can fail (Bhola absent, Chaitali present, Amir absent), and (b) alone can fail (Bhola present, Chaitali absent, Amir present). Both situations agree with all the rules, so neither (a) nor (b) is forced by itself.

### Check it by computer
```python
from itertools import product
ok = lambda A, B, C, D: ((not (B and C)) or D) and (B or not A) and not D
worlds = [w for w in product([0, 1], repeat=4) if ok(*w)]
print(all(w[2] == 0 for w in worlds), all(w[0] == 0 for w in worlds), all(w[2] == 0 or w[0] == 0 for w in worlds))
# False False True
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Contraposition (Wikipedia)](https://en.wikipedia.org/wiki/Contraposition)

## Q22 | mcq | Graph theory · shortest-path distances along an edge | a
$G=(V,E)$ is a simple undirected graph and $s$ a fixed vertex. For each $v$, $d(v)$ is the length of a shortest path from $s$ to $v$. For an edge $(u,v)$, which value can $d(u)-d(v)$ never take?
- $2$
- $-1$
- $0$
- $1$

### Method 1: Shortcut, an edge changes distance by at most one
1. A shortest path to $v$ followed by the edge $vu$ reaches $u$, so $d(u)\le d(v)+1$. In the same way $d(v)\le d(u)+1$.
2. Hence $|d(u)-d(v)|\le1$, and the difference $2$ is impossible. **Answer (a).**
3. The other values all occur: on the path $s-u-v$ we get $d(u)-d(v)=-1$ and, for the edge written the other way round, $1$; in a triangle $s,u,v$ the edge $uv$ gives $0$.

### Sources
- [Lesson: Graph traversals](/lessons/graph-traversals)
- [Breadth-first search (Wikipedia)](https://en.wikipedia.org/wiki/Breadth-first_search)

## Q23 | mcq | Graph theory · degree sequences | d
Which of these lists cannot be the degrees of the vertices of a simple graph on $5$ vertices?
- $0,1,2,2,3$
- $2,2,2,2,2$
- $2,2,2,3,3$
- $2,2,3,3,3$

### Method 1: Shortcut, the handshake lemma
1. The degrees of any graph add up to twice the number of edges, so the sum must be even.
2. $2+2+3+3+3=13$ is odd, so (d) is impossible. **Answer (d).**
3. The others are realised: (a) an isolated vertex plus a vertex joined to three others, two of which are joined to each other; (b) the $5$-cycle; (c) two vertices $a,b$ each joined to all of $c,d,e$, with no other edges.

### Check it by computer
```python
from itertools import combinations
pairs = list(combinations(range(5), 2))
seen = set()
for mask in range(1 << len(pairs)):          # every simple graph on 5 labelled vertices
    deg = [0] * 5
    for i, (u, v) in enumerate(pairs):
        if mask >> i & 1:
            deg[u] += 1; deg[v] += 1
    seen.add(tuple(sorted(deg)))
for seq in ((0, 1, 2, 2, 3), (2, 2, 2, 2, 2), (2, 2, 2, 3, 3), (2, 2, 3, 3, 3)):
    print(seq, seq in seen)  # True, True, True, False
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Handshaking lemma (Wikipedia)](https://en.wikipedia.org/wiki/Handshaking_lemma)

## Q24 | mcq | Graph theory · adjacency matrix of an undirected graph | d
An undirected graph has $n$ connected components. Its adjacency matrix is transposed. The transposed matrix is the adjacency matrix of a graph with how many components?
- $n/2$
- $n-1$
- $n+1$
- $n$

### Method 1: Shortcut, the matrix is symmetric
1. In an undirected graph $u$ is adjacent to $v$ exactly when $v$ is adjacent to $u$, so the adjacency matrix equals its transpose.
2. Transposing gives back the same graph, with the same $n$ components. **Answer (d).**
3. The other options would need transposing to change the graph, which happens only for directed graphs.

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Adjacency matrix (Wikipedia)](https://en.wikipedia.org/wiki/Adjacency_matrix)

## Q25 | mcq | Graph theory · modelling with independent sets | b
A college sends students to a festival with several team events run through the day. Each student can take part in some of the events, but nobody can be on the teams of two different events because timings may clash. You want to enter as many events as possible. You draw a graph whose vertices are the events, with an edge between two events when the teams you plan for them share a member. Which graph problem must you solve?
- Find a spanning tree with the most edges.
- Find a largest independent set.
- Find a smallest vertex cover.
- Find a vertex colouring with the fewest colours.

### Method 1: Shortcut, a clash is an edge, so choose events with no edges between them
1. Two events can both be entered only if their teams share nobody, that is, there is no edge between them.
2. A set of events you can enter together is therefore a set of vertices with no edges among them: an independent set.
3. Entering as many events as possible means finding an independent set of the largest size. **Answer (b).**
4. Every spanning tree of a connected graph has the same number of edges, so (a) says nothing; a smallest vertex cover (c) is the complement of the answer, the events to drop; colouring (d) would split the events into clash-free rounds, a different goal.

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Independent set (Wikipedia)](https://en.wikipedia.org/wiki/Independent_set_(graph_theory))

## Q26 | mcq | Theory of computation · reading a regular expression | d
Which word matches the regular expression $a(a+b)^*b+b(a+b)^*a$?
- $aba$
- $bab$
- $abba$
- $aabb$

### Method 1: Shortcut, first and last letters must differ
1. The first part matches words that start with $a$ and end with $b$; the second, words that start with $b$ and end with $a$.
2. So a word matches exactly when its first and last letters are different (and it has at least two letters).
3. $aba$, $bab$ and $abba$ start and end with the same letter; $aabb$ starts with $a$ and ends with $b$. **Answer (d).**

### Check it by computer
```python
import re
r = re.compile(r'a[ab]*b|b[ab]*a')
print([w for w in ('aba', 'bab', 'abba', 'aabb') if r.fullmatch(w)])  # ['aabb']
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Regular expression (Wikipedia)](https://en.wikipedia.org/wiki/Regular_expression)

## Q27 | mcq | Theory of computation · regular expressions and length | b
The strings over the lowercase English letters that start with a vowel and have an odd number of letters are described as $[a+e+i+o+u]\,[a+b+\cdots+z]^n$. What is true of $n$?
- $n\ge0$ and $n$ is odd
- $n\ge0$ and $n$ is even
- $n>0$ and $n$ is odd
- $n>0$ and $n$ is even

### Method 1: Shortcut, count the letters
1. The string is one vowel followed by $n$ letters, so its length is $n+1$.
2. $n+1$ is odd exactly when $n$ is even.
3. A single vowel such as "a" has odd length $1$, so $n=0$ must be allowed. **Answer (b).**
4. (a) and (c) give even lengths; (d) leaves out the one-letter strings.

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Regular expression (Wikipedia)](https://en.wikipedia.org/wiki/Regular_expression)

## Q28 | mcq | Theory of computation · numbers from a regular expression | b
Read the strings of the regular expression $1\,[3+6+9]^*\,8$ as decimal numbers (such as $18$, $138$, $1698$). Which property do all of them have?
- They are odd.
- They are divisible by $3$.
- They are divisible by $8$.
- They are divisible by $9$.

### Method 1: Shortcut, the digit sum
1. Each number has digits $1$, then some $3$s, $6$s and $9$s, then $8$.
2. Its digit sum is $1+8+(\text{a multiple of }3)=9+(\text{a multiple of }3)$, a multiple of $3$. So every such number is divisible by $3$. **Answer (b).**
3. They all end in $8$, so none is odd. $18$ is not divisible by $8$, and $138$ (digit sum $12$) is not divisible by $9$.

### Check it by computer
```python
from itertools import product
nums = [int('1' + ''.join(m) + '8') for k in range(5) for m in product('369', repeat=k)]
print(all(n % 3 == 0 for n in nums), any(n % 2 for n in nums), all(n % 8 == 0 for n in nums), all(n % 9 == 0 for n in nums))
# True False False False
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Divisibility rule (Wikipedia)](https://en.wikipedia.org/wiki/Divisibility_rule)

## Q29 | mcq | Programming · bit tricks | c
Let $\&$ be bitwise AND on 8-bit unsigned integers. If an integer $n>0$ satisfies $n\,\&\,(n-1)=0$, which must be true?
- $n$ is even.
- $n$ is odd.
- $n$ is a power of $2$.
- $n$ is a power of $3$.

### Method 1: Shortcut, subtracting 1 flips the lowest set bit
1. Going from $n$ to $n-1$ turns the lowest $1$ bit of $n$ into $0$ and the $0$s below it into $1$s; higher bits stay the same.
2. So $n\,\&\,(n-1)$ is $n$ with its lowest $1$ bit removed. It is $0$ exactly when $n$ has a single $1$ bit, that is, $n$ is a power of $2$. **Answer (c).**
3. $n=1=2^0$ is odd, which rules out (a); $n=2$ is even, which rules out (b); $2$ is not a power of $3$, which rules out (d).

### Check it by computer
```python
print([n for n in range(1, 256) if n & (n - 1) == 0])  # [1, 2, 4, 8, 16, 32, 64, 128]
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)
- [Power of two, fast test (Wikipedia)](https://en.wikipedia.org/wiki/Power_of_two)

## Q30 | mcq | Programming · what a loop computes | c
For integers $n>1$ and $d>1$, the function foo sets $x$ to $0$, then, while $n\ge1$, adds $1$ to $x$ and replaces $n$ by the integer quotient $n$ div $d$; finally it returns $x$. What does foo$(n,d)$ compute?
- The number of ways to choose $d$ items out of $n$.
- The number of ordered arrangements of $d$ items out of $n$.
- The number of digits of $n$ written in base $d$.
- The number of ways to split $n$ items into groups of $d$.

### Method 1: Shortcut, integer division by $d$ drops one base-$d$ digit
1. Writing $n$ in base $d$, the quotient $n$ div $d$ is $n$ with its last digit removed.
2. The loop runs once per digit, until nothing is left ($n=0$), so $x$ ends as the number of base-$d$ digits of $n$. **Answer (c).**
3. Example: foo$(8,2)$ runs with $n=8,4,2,1$ and returns $4$; $8=1000_2$ has four digits. But $\binom82=28$ and $8\cdot7=56$, so (a) and (b) fail, and $8$ items split into $4$ pairs in $105$ ways, so (d) fails.

### Check it by computer
```python
import numpy as np
def foo(n, d):
    x = 0
    while n >= 1:
        x += 1
        n //= d
    return x
print(all(foo(n, d) == len(np.base_repr(n, d)) for n in range(2, 2000) for d in range(2, 11)))  # True
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [Positional notation (Wikipedia)](https://en.wikipedia.org/wiki/Positional_notation)

## Q31 | mcq | Probability · uniform choice | c
A machine picks an integer uniformly at random from $\{0,1,\dots,n\}$ and prints "OK" whenever the number picked is less than $k$. The probability that it prints "OK" is $0.5$. What relation between $n$ and $k$ must hold?
- $k=n/2$
- $k=(n-1)/2$
- $k=(n+1)/2$
- Nothing can be inferred.

### Method 1: Shortcut, count the favourable numbers
1. There are $n+1$ equally likely numbers. A probability strictly between $0$ and $1$ needs $0<k\le n$, and then the numbers below $k$ are $0,1,\dots,k-1$: exactly $k$ of them.
2. So the probability is $\dfrac k{n+1}=\dfrac12$, which gives $k=\dfrac{n+1}2$. **Answer (c).**
3. (a) and (b) forget that $0$ is one of the choices (they count $n$ or $n-1$ numbers in all); (d) is wrong because the equation fixes $k$.

### Check it by computer
```python
from fractions import Fraction
print(all(Fraction(sum(1 for v in range(n + 1) if v < k), n + 1) != Fraction(1, 2) or 2*k == n + 1
          for n in range(1, 200) for k in range(-5, 210)))  # True
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Discrete uniform distribution (Wikipedia)](https://en.wikipedia.org/wiki/Discrete_uniform_distribution)

## Q32 | mcq | Logic · order of quantifiers | b
With $x,y$ ranging over the natural numbers $\mathbb N$, consider (i) $\forall x\,\exists y\,(x<y)$ and (ii) $\exists y\,\forall x\,(x\le y)$. Which is correct?
- Both (i) and (ii) are true.
- (i) is true but (ii) is false.
- (ii) is true but (i) is false.
- Neither (i) nor (ii) is true.

### Method 1: Shortcut, "for every $x$ some $y$" versus "one $y$ for every $x$"
1. (i) is true: for any $x$ take $y=x+1$.
2. (ii) says some natural number $y$ is at least every natural number. But $x=y+1$ is larger, so (ii) is false.
3. So (i) is true and (ii) is false. **Answer (b).**
4. Swapping $\forall x\,\exists y$ to $\exists y\,\forall x$ turns "no largest number is needed" into "there is a largest number"; that is why (a) and (c) fail, and (d) fails because (i) holds.

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Quantifier (logic) (Wikipedia)](https://en.wikipedia.org/wiki/Quantifier_(logic))

## Q33 | mcq | Theory of computation · closure properties | a
$L$ is a regular language and $F$ a finite language over $\{0,1\}$, and $F^c$ is the complement of $F$. Consider (i) $L\cup F$ is regular, (ii) $L\cup F^c$ is regular. Which is correct?
- Both (i) and (ii) are true.
- (i) is true but (ii) is false.
- (ii) is true but (i) is false.
- Both (i) and (ii) are false.

### Method 1: Shortcut, finite languages are regular, and so are their complements
1. Every finite language is regular: list its words joined by $+$.
2. Regular languages are closed under complement, so $F^c$ is regular too.
3. They are also closed under union, so $L\cup F$ and $L\cup F^c$ are both regular. **Answer (a).**
4. (b), (c) and (d) each declare a union of two regular languages non-regular, which never happens.

### Sources
- [Lesson: Pumping lemma and closure properties](/lessons/pumping-lemma-and-closure)
- [Regular language, closure properties (Wikipedia)](https://en.wikipedia.org/wiki/Regular_language)

## Q34 | mcq | Logic · Boolean algebra identities | a
In a Boolean algebra, define $a\to b$ to be $\neg a\vee b$. Which identity holds for all $a,b,c$?
- $a\to(b\to c)=b\to(a\to c)$
- $a\to(b\to c)=a\to(c\to b)$
- $a\to(b\to c)=b\to(c\to a)$
- $a\to(b\to c)=c\to(a\to b)$

### Method 1: Shortcut, expand into a single OR
1. $a\to(b\to c)=\neg a\vee\neg b\vee c$: "$c$, unless $a$ or $b$ fails".
2. $b\to(a\to c)=\neg b\vee\neg a\vee c$, the same thing. **Answer (a).**
3. (b) expands to $\neg a\vee\neg c\vee b$, (c) to $\neg b\vee\neg c\vee a$, (d) to $\neg c\vee\neg a\vee b$. Taking $a=b=1$, $c=0$ makes the left side $0$ but each of these $1$.

### Check it by computer
```python
from itertools import product
imp = lambda p, q: (not p) or q
L = lambda a, b, c: imp(a, imp(b, c))
opts = {'a': lambda a, b, c: imp(b, imp(a, c)), 'b': lambda a, b, c: imp(a, imp(c, b)),
        'c': lambda a, b, c: imp(b, imp(c, a)), 'd': lambda a, b, c: imp(c, imp(a, b))}
print([k for k, f in opts.items() if all(L(*t) == f(*t) for t in product([0, 1], repeat=3))])  # ['a']
```

### Sources
- [Lesson: Boolean algebra and K-maps](/lessons/boolean-algebra-k-maps)
- [Material conditional (Wikipedia)](https://en.wikipedia.org/wiki/Material_conditional)

## Q35 | mcq | Logic · chaining implications | c
Let $\Gamma=\{p\to q,\ \neg r\to\neg q,\ \neg s\to\neg r,\ s\to t\}$, where $p,q,r,s,t$ are propositional variables. Which formula follows from $\Gamma$ in classical propositional logic?
- $s\to q$
- $r\to p$
- $p\to t$
- $s\to p$

### Method 1: Shortcut, turn the negative rules round
1. $\neg r\to\neg q$ is equivalent to its contrapositive $q\to r$, and $\neg s\to\neg r$ to $r\to s$.
2. So $\Gamma$ gives the chain $p\to q\to r\to s\to t$, and hence $p\to t$. **Answer (c).**
3. The other options run the chain backwards. Make $p,q$ false and $r,s,t$ true: all of $\Gamma$ holds, yet $s\to q$, $r\to p$ and $s\to p$ are false.

### Check it by computer
```python
from itertools import product
imp = lambda x, y: (not x) or y
G = lambda p, q, r, s, t: imp(p, q) and imp(not r, not q) and imp(not s, not r) and imp(s, t)
cands = {'a': lambda p, q, r, s, t: imp(s, q), 'b': lambda p, q, r, s, t: imp(r, p),
         'c': lambda p, q, r, s, t: imp(p, t), 'd': lambda p, q, r, s, t: imp(s, p)}
print([k for k, f in cands.items() if all(f(*v) for v in product([0, 1], repeat=5) if G(*v))])  # ['c']
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Hypothetical syllogism (Wikipedia)](https://en.wikipedia.org/wiki/Hypothetical_syllogism)

## Q36 | mcq | Theory of computation · minimal DFA for a finite language | d | note="We count states of a complete DFA, with a transition from every state on every letter, as in the usual textbook definition."
Here $a^n$ means $n$ copies of the letter $a$ written one after another. What is the least number of states of a DFA over the alphabet $\{a\}$ that accepts exactly $\{\epsilon,a,a^2,\dots,a^{10}\}$?
- $5$
- $10$
- $11$
- $12$

### Method 1: Shortcut, count how many $a$'s have been read
1. The DFA must tell apart "read $0$, $1$, …, $10$ letters" and "read more than $10$": states $q_0,\dots,q_{10}$ (all accepting) and one rejecting dead state. That is $12$ states.
2. No two of them can be merged: after $i<j\le10$ letters, adding $10-i$ more letters keeps the first word in the language but takes the second out; and each $q_i$ accepts while the dead state does not. **Answer (d).**
3. $11$ forgets the dead state, which a complete DFA needs for words longer than $10$; $10$ and $5$ merge states that the argument in step 2 keeps apart.

### Check it by computer
```python
# Myhill-Nerode: words a^i, i = 0..11 (a^11 stands for every longer word), told apart by suffixes a^j
inL = lambda n: n <= 10
classes = {tuple(inL(i + j) for j in range(12)) for i in range(12)}
print(len(classes))  # 12
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [DFA minimisation (Wikipedia)](https://en.wikipedia.org/wiki/DFA_minimization)

## Q37 | mcq | Graph theory · powers of the adjacency matrix | a
$A$ is the adjacency matrix of a directed acyclic graph $G$. What does the entry $(A^k)_{ij}$ count?
- Paths from $i$ to $j$ of length exactly $k$.
- Paths from $i$ to $j$ of length at most $k$.
- Vertices whose removal cuts every path from $i$ to $j$ of length at most $k$.
- Vertices reachable from $i$ from which $j$ is reachable, by paths of length at most $k$.

### Method 1: Shortcut, matrix multiplication sums over the middle vertex
1. $(A^2)_{ij}=\sum_m A_{im}A_{mj}$ counts the vertices $m$ with edges $i\to m\to j$: the walks of length $2$. By induction $(A^k)_{ij}$ counts the walks of length exactly $k$ from $i$ to $j$.
2. In an acyclic graph no walk can repeat a vertex (that would close a cycle), so every walk is a path. **Answer (a).**
3. "At most $k$" (b) would need $A+A^2+\cdots+A^k$; (c) and (d) count vertices, not paths, which a single power of $A$ does not do.

### Check it by computer
```python
import numpy as np
from itertools import product
A = np.zeros((5, 5), dtype=int)
for u, v in [(0, 1), (0, 2), (1, 3), (2, 3), (3, 4), (1, 4)]:
    A[u, v] = 1
k = 3
count = sum(1 for mid in product(range(5), repeat=k - 1)
            if all(A[a, b] for a, b in zip((0,) + mid, mid + (4,))))
print(np.linalg.matrix_power(A, k)[0, 4], count)  # 2 2
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Adjacency matrix, matrix powers (Wikipedia)](https://en.wikipedia.org/wiki/Adjacency_matrix)

## Q39 | mcq | Theory of computation · execution traces as a regular expression | b
A program sets $i=1$ (step A), then runs a while loop: it tests $i\le n$ (step T); if the test passes it adds $a[i]$ to sum (step B) and increases $i$ by $1$ (step I), and goes back to the test. Which regular expression describes every possible sequence of steps?
- $AT(BIT)^+$
- $AT(BIT)^*$
- $A(TBI)^+$
- $A(TBI)^*$

### Method 1: Shortcut, a while loop always ends with a failed test
1. Every run starts with A and then a test T. Each pass through the loop adds B, I and another test T.
2. The last step of any run is the test that fails, so every run is $AT(BIT)^m$ for some $m\ge0$.
3. $m=0$ happens when $n<1$ (the loop body never runs), so the star, not the plus, is needed: $AT(BIT)^*$. **Answer (b).**
4. (a) misses the run with no pass; (c) and (d) end with I, leaving out the final failed test.

### Check it by computer
```python
import re
def trace(n):
    s, i = 'A', 1
    while True:
        s += 'T'
        if not i <= n:
            return s
        s += 'BI'; i += 1
runs = [trace(n) for n in range(-2, 8)]
for pat in ('AT(BIT)+', 'AT(BIT)*', 'A(TBI)+', 'A(TBI)*'):
    print(pat, all(re.fullmatch(pat, r) for r in runs))  # only AT(BIT)* is True
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Control-flow graph (Wikipedia)](https://en.wikipedia.org/wiki/Control-flow_graph)
