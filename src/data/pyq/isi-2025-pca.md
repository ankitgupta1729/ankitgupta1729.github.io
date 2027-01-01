---
id: isi-2025-pca
exam: isi-cmi
year: 2025
subject: Computer Science (M.Tech CS and M.Tech CrS, test code PCA)
title: ISI Admission Test 2025, M.Tech Computer Science / Cryptology and Security, PCA (objective)
paper: https://admission.isical.ac.in/PreviousQuestion/MTech-CS-and-CrS-PCA-2025.pdf
source: official
status: unverified
key: We could not read ISI's final MCQ answer key for 2025 (it is a scanned PDF), so every answer here is our own worked solution (Unofficial key), checked by computer where possible.
marking: PCA is the 2-hour objective paper of 30 multiple-choice questions, each with exactly one correct option. The question paper itself does not state the marks or any penalty for a wrong answer, and we could not find an official statement of them.
notes: This is the PCA paper ISI posted among its previous question papers. Questions are restated in our own words; open the official paper for the exact wording. Q13, Q18, Q23 and Q26 are left out for now: Q26 needs an automaton figure we could not read in text form, and in Q13, Q18 and Q23 our text copy of the paper lost symbols (subscripts, superscripts or a line of code) that decide the answer.
---

## Q1 | mcq | Algebra · roots of unity | b
Where in the complex plane do the roots of $x^4+x^3+x^2+x+1=0$ lie?
- At the vertices of a square.
- At (some of) the vertices of a regular pentagon.
- At (some of) the vertices of a regular hexagon.
- At (some of) the vertices of a regular heptagon.

### Method 1: Shortcut, multiply by $x-1$
1. $(x-1)(x^4+x^3+x^2+x+1)=x^5-1$.
2. So the roots are the fifth roots of unity other than $1$: $e^{2\pi ik/5}$ for $k=1,2,3,4$.
3. The five fifth roots of unity are the vertices of a regular pentagon on the unit circle, and our four roots are four of them. **Answer (b).**
4. A square would need the fourth roots of unity ($x^4=1$), a hexagon sixth roots, a heptagon seventh roots; none of these satisfies the equation (for example $x=i$ gives $1-i-1+i+1=1\ne0$).

### Check it by computer
```python
import numpy as np
r = np.roots([1, 1, 1, 1, 1])
print(sorted(round(float(np.angle(z) / (2 * np.pi / 5)), 6) % 5 for z in r), np.round(abs(r), 6))  # multiples of 2pi/5, all of modulus 1
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Root of unity (Wikipedia)](https://en.wikipedia.org/wiki/Root_of_unity)

## Q2 | mcq | Linear algebra · matrix of a linear map | c
Take the basis $C=\{(1,2)^T,(2,1)^T\}$ of $\mathbb R^2$ and the linear map $T:\mathbb R^2\to\mathbb R^2$, $T(x,y)=(x+y,\;x-2y)$. Which is the matrix of $T$ with respect to $C$ (the same basis on both sides)?
- $\begin{pmatrix}-3&-2\\3&1\end{pmatrix}$
- $\begin{pmatrix}3&-2\\-3&1\end{pmatrix}$
- $\begin{pmatrix}-3&-1\\3&2\end{pmatrix}$
- $\begin{pmatrix}3&-1\\-3&2\end{pmatrix}$

### Method 1: Shortcut, image of each basis vector, written in the basis
1. The $j$-th column of the matrix holds the coordinates, in $C$, of $T$ applied to the $j$-th basis vector.
2. $T(1,2)=(3,-3)$. Solve $a(1,2)+b(2,1)=(3,-3)$: $a+2b=3$, $2a+b=-3$, so $a=-3$, $b=3$. First column $(-3,3)^T$.
3. $T(2,1)=(3,0)$. Solve $a+2b=3$, $2a+b=0$: $a=-1$, $b=2$. Second column $(-1,2)^T$.
4. The matrix is $\begin{pmatrix}-3&-1\\3&2\end{pmatrix}$. **Answer (c).**
5. The first column must be $(-3,3)^T$, which rules out (b) and (d); the second column must be $(-1,2)^T$, which rules out (a).

### Method 2: Change of basis
1. With $P=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ (basis vectors as columns) and $M=\begin{pmatrix}1&1\\1&-2\end{pmatrix}$ the standard matrix, the matrix in $C$ is $P^{-1}MP$.
2. $MP=\begin{pmatrix}3&3\\-3&0\end{pmatrix}$, $P^{-1}=-\frac13\begin{pmatrix}1&-2\\-2&1\end{pmatrix}$, and $P^{-1}MP=\begin{pmatrix}-3&-1\\3&2\end{pmatrix}$, the same. **Answer (c).**

### Check it by computer
```python
import sympy as sp
P = sp.Matrix([[1, 2], [2, 1]]); M = sp.Matrix([[1, 1], [1, -2]])
print(P.inv() * M * P)  # Matrix([[-3, -1], [3, 2]])
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Transformation matrix (Wikipedia)](https://en.wikipedia.org/wiki/Transformation_matrix)

## Q3 | mcq | Theory of computation · regular expressions | d
Which pair of regular expressions over $\{x,y\}$ does **not** describe the same language?
- $xx^*$ and $x^*x$
- $x(yx)^*$ and $(xy)^*x$
- $x(xx)^*$ and $(xx)^*x$
- $(xy)^*$ and $x^*y^*$

### Method 1: Shortcut, find one string in one language but not the other
1. $x^*y^*$ contains $xxy$ (two $x$, then one $y$), but every string of $(xy)^*$ alternates $x,y,x,y,\dots$, so $xxy\notin(xy)^*$. The pair in (d) differs. **Answer (d).**
2. (a): both are "one or more $x$" ($x^+$).
3. (b): both are the alternating strings $x,xyx,xyxyx,\dots$ that start and end with $x$ (the identity $x(yx)^*=(xy)^*x$ is the sliding rule).
4. (c): both are strings of an odd number of $x$.

### Sources
- [Lesson: Finite automata and regular expressions](/lessons/finite-automata)
- [Regular expression (Wikipedia)](https://en.wikipedia.org/wiki/Regular_expression)

## Q4 | mcq | Coordinate geometry · rolling a circle | b | note="Options (a) and (c) are read as using the angle 1/(2π); our text copy of the paper printed the fraction unclearly."
A disc in the $(x,y)$ plane has centre $(0,1)$ and radius $1$, so it touches the $x$-axis at the origin; its top point is $A=(0,2)$. The disc rolls without slipping along the $x$-axis to the right until its centre is at $(1,1)$. Where is the point $A$ now?
- $\left(1+\sin\frac{1}{2\pi},\;1+\cos\frac{1}{2\pi}\right)$
- $\left(1+\sin 1,\;1+\cos 1\right)$
- $\left(1+\sin\frac{1}{2\pi},\;1-\cos\frac{1}{2\pi}\right)$
- $(1,2)$

### Method 1: Shortcut, rolling distance equals arc length
1. Rolling without slipping: the centre moves $1$, so the disc turns through an angle $\theta=\frac{\text{distance}}{\text{radius}}=1$ radian.
2. Rolling to the right turns the disc clockwise. A point that started straight above the centre, at offset $(0,1)$, is turned clockwise by $1$ radian to offset $(\sin1,\cos1)$.
3. Add the new centre $(1,1)$: $A$ is at $(1+\sin1,\;1+\cos1)$. **Answer (b).**
4. (d) forgets that the disc turns (that is sliding, not rolling). (a) and (c) use an angle other than $1$ radian.

### Check it by computer
```python
import math
t = 1.0                       # angle turned = distance / radius
cx, cy = 0 + t, 1             # new centre
print(round(cx + math.sin(t), 6), round(cy + math.cos(t), 6))  # 1.841471 1.540302
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Cycloid (Wikipedia)](https://en.wikipedia.org/wiki/Cycloid)

## Q5 | mcq | Calculus · intermediate value theorem | d
Let $f:[0,1]\to(0,\infty)$ be continuous and $g(x)=\int_0^x f(t)\,dt$ for $0\le x\le1$. Suppose $g(1)=1$. What can you say about the equation $g(x)=\frac12$?
- It may have no solution.
- It may have more than one solution.
- It has at least two solutions.
- It has exactly one solution.

### Method 1: Shortcut, $g$ is continuous and strictly increasing
1. By the fundamental theorem of calculus, $g'(x)=f(x)>0$, so $g$ is strictly increasing; it is also continuous.
2. $g(0)=0$ and $g(1)=1$, so by the intermediate value theorem $g$ takes the value $\frac12$ somewhere in $(0,1)$.
3. A strictly increasing function takes each value at most once, so the solution is unique. **Answer (d).**
4. (a) ignores the intermediate value theorem; (b) and (c) would need $g$ to go back down, which $f>0$ forbids.

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Fundamental theorem of calculus (Wikipedia)](https://en.wikipedia.org/wiki/Fundamental_theorem_of_calculus)

## Q6 | mcq | Digital logic · adders | d
$A=a_1a_0$ and $B=b_1b_0$ are 2-bit unsigned numbers, and $C=c_3c_2c_1c_0$ is the 4-bit number with $c_0=a_0$, $c_1=a_1\oplus b_0$, $c_2=b_1\oplus(a_1b_0)$, $c_3=a_1b_0b_1$ (here $\oplus$ is XOR and writing bits side by side means AND). Which relation holds for all $A,B$?
- $C=A+B$
- $C=AB$
- $C=2A+B$
- $C=A+2B$

### Method 1: Shortcut, add $A$ to $B$ shifted left
1. $2B$ in binary is $b_1b_0\,0$. Add $a_1a_0$ to it column by column.
2. Bit 0: $a_0+0=a_0$, no carry. This is $c_0$.
3. Bit 1: $a_1+b_0$ gives sum $a_1\oplus b_0$ (that is $c_1$) and carry $a_1b_0$.
4. Bit 2: $b_1+$ carry gives sum $b_1\oplus a_1b_0$ (that is $c_2$) and carry $a_1b_0b_1$, which is $c_3$. So $C=A+2B$. **Answer (d).**
5. Quick check against the others: $A=3$, $B=1$ gives $c_0=1,c_1=0,c_2=1,c_3=0$, so $C=5=3+2$. But $A+B=4$, $AB=3$, $2A+B=7$.

### Check it by computer
```python
ok = True
for A in range(4):
    for B in range(4):
        a0, a1, b0, b1 = A & 1, A >> 1, B & 1, B >> 1
        C = a0 | (a1 ^ b0) << 1 | (b1 ^ (a1 & b0)) << 2 | (a1 & b0 & b1) << 3
        ok &= (C == A + 2 * B)
print(ok)  # True
```

### Sources
- [Lesson: Combinational circuits](/lessons/combinational-circuits)
- [Adder (electronics) (Wikipedia)](https://en.wikipedia.org/wiki/Adder_(electronics))

## Q7 | mcq | Algorithms · invariants | d
$A=\{a_1,\dots,a_n\}$ is a set of $n$ distinct natural numbers, $n$ odd. For a set $X$ of odd size, $\text{Median}(X)$ is its $\frac{|X|+1}{2}$-th smallest element. The procedure fun$(A)$ does: $Y:=\{a_1,a_2,a_3\}$; remove $\text{Median}(Y)$ from $Y$; then for $i=4$ to $n$: add $a_i$ to $Y$ and remove $\text{Median}(Y)$ from $Y$; finally return $S:=Y$. Which statement is **not** correct?
- $\text{Median}(A)=\text{Median}(A\setminus S)$
- $\text{Max}(A)=\text{Max}(S)$
- $\text{Min}(A)=\text{Min}(S)$
- There is an $x\in S$ with $\text{Min}(A)<x<\text{Max}(A)$.

### Method 1: Shortcut, $Y$ always keeps the smallest and largest seen so far
1. After the first step $Y$ holds 2 elements: the smallest and largest of $a_1,a_2,a_3$ (the median was removed).
2. Each loop adds one element, making 3, and removes the middle one. The middle of three is never the smallest or the largest, so $Y$ becomes {smallest so far, largest so far}.
3. At the end $S=\{\text{Min}(A),\text{Max}(A)\}$. So (b) and (c) are true, and no element of $S$ lies strictly between the min and max: (d) is false. **Answer (d).**
4. (a) is true: removing the smallest and the largest of an odd-sized set leaves its median in the middle.

### Check it by computer
```python
import random
def fun(A):
    Y = sorted(A[:3]); Y.pop(1)
    for a in A[3:]:
        Y = sorted(Y + [a]); Y.pop(1)
    return set(Y)
ok = True
for _ in range(2000):
    n = random.choice([3, 5, 7, 9, 11]); A = random.sample(range(1, 100), n)
    ok &= fun(A) == {min(A), max(A)}
print(ok)  # True
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Loop invariant (Wikipedia)](https://en.wikipedia.org/wiki/Loop_invariant)

## Q8 | mcq | Real analysis · limits of averages | c
Find $\displaystyle\lim_{n\to\infty}\frac{1+\sqrt2+\sqrt[3]3+\cdots+\sqrt[n]n}{n}$.
- It is $0$.
- It is $2$.
- It is $1$.
- It does not exist.

### Method 1: Shortcut, the average of a convergent sequence
1. The terms are $k^{1/k}$, and $k^{1/k}=e^{(\ln k)/k}\to e^0=1$ as $k\to\infty$.
2. If $x_k\to L$, then the averages $\frac{x_1+\dots+x_n}{n}\to L$ too (Cesàro mean). So the limit is $1$. **Answer (c).**
3. (a) would need the terms to shrink to 0 and (b) to grow towards 2; every term lies between $1$ and $3^{1/3}\approx1.44$, and they settle at 1.

### Check it by computer
```python
for n in (10**3, 10**5, 10**6):
    print(n, round(sum(k ** (1 / k) for k in range(1, n + 1)) / n, 5))  # 1.02482, 1.00067, 1.0001: approaching 1
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Cesàro summation (Wikipedia)](https://en.wikipedia.org/wiki/Ces%C3%A0ro_summation)

## Q9 | mcq | Algorithms · lower bounds for comparison sorting | d
$A$ and $B$ are arrays of size $n$, each holding $1,2,\dots,n$ in some order. The only operations allowed on entries are comparing two entries and swapping two entries. For the best possible algorithm that rearranges $A$ into $B$, the number of operations it needs in the worst case is:
- a constant
- $n$
- $n!$
- none of these

### Method 1: Shortcut, it is as hard as sorting
1. Lower bound: for a fixed $B$, each of the $n!$ orders of $A$ needs a different sequence of swaps, so the comparisons must tell all $n!$ cases apart. Each comparison has at most 3 outcomes, so at least $\log_3(n!)$ comparisons are needed, and $\log(n!)$ grows like $n\log n$.
2. Upper bound: sort $A$ and sort $B$ with an $O(n\log n)$ comparison sort, recording the swaps used on $B$; then apply those swaps to sorted $A$ in reverse order. That turns $A$ into $B$ in $O(n\log n)$ operations.
3. So the worst case of the best algorithm is $\Theta(n\log n)$: not a constant, not $n$ (it grows faster), and far below $n!$. **Answer (d).**

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Comparison sort, lower bound (Wikipedia)](https://en.wikipedia.org/wiki/Comparison_sort#Number_of_comparisons_required_to_sort_a_list)

## Q10 | mcq | Complex numbers · real and imaginary parts | a
$z$ is a complex number with $|z|=1$. Which statement is always true?
- If $\operatorname{Re}(z)$ is rational, then $\operatorname{Re}(z^2)$ is rational.
- If $\operatorname{Re}(z^2)$ is rational, then $\operatorname{Re}(z)$ is rational.
- If $\operatorname{Im}(z)$ is rational, then $\operatorname{Im}(z^2)$ is rational.
- If $\operatorname{Im}(z^2)$ is rational, then $\operatorname{Im}(z)$ is rational.

### Method 1: Shortcut, double-angle formulas
1. Write $z=\cos\theta+i\sin\theta$. Then $\operatorname{Re}(z^2)=\cos2\theta=2\cos^2\theta-1$ and $\operatorname{Im}(z^2)=2\sin\theta\cos\theta$.
2. If $\cos\theta$ is rational, so is $2\cos^2\theta-1$. **Answer (a).**
3. (b) fails for $z=e^{i\pi/4}$: $\operatorname{Re}(z^2)=0$ but $\operatorname{Re}(z)=\frac1{\sqrt2}$.
4. (c) fails for $z=e^{i\pi/6}$: $\operatorname{Im}(z)=\frac12$ but $\operatorname{Im}(z^2)=\frac{\sqrt3}{2}$, because $\cos\theta$ need not be rational.
5. (d) fails for $z=e^{i\pi/4}$: $\operatorname{Im}(z^2)=1$ but $\operatorname{Im}(z)=\frac1{\sqrt2}$.

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Double-angle formulae (Wikipedia)](https://en.wikipedia.org/wiki/List_of_trigonometric_identities#Double-angle_formulae)

## Q11 | mcq | Linear algebra · nilpotent matrices | b
$A$ is an $n\times n$ matrix, $n\ge2$. Then $A^n=0$ if and only if:
- $A=0$
- all eigenvalues of $A$ are $0$
- $A$ is singular
- $\operatorname{rank}(A)\le1$

### Method 1: Shortcut, Cayley–Hamilton
1. If $A^n=0$ and $Av=\lambda v$ with $v\ne0$, then $0=A^nv=\lambda^nv$, so $\lambda=0$: every eigenvalue is 0.
2. Conversely, if every eigenvalue is 0, the characteristic polynomial is $x^n$, and by Cayley–Hamilton $A^n=0$. So the two conditions are equivalent. **Answer (b).**
3. (a) is too strong: $\begin{pmatrix}0&1\\0&0\end{pmatrix}$ squares to 0 but is not 0. (c) is too weak: $\begin{pmatrix}1&0\\0&0\end{pmatrix}$ is singular but equals all its powers. (d) fails both ways: that same matrix has rank 1, and for $n=3$ the shift matrix with ones above the diagonal has rank 2 but its cube is 0.

### Check it by computer
```python
import numpy as np
N = np.diag([1, 1], 1)            # 3x3 shift matrix, rank 2
print(np.linalg.matrix_rank(N), np.linalg.matrix_power(N, 3).any())  # 2 False
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Nilpotent matrix (Wikipedia)](https://en.wikipedia.org/wiki/Nilpotent_matrix)

## Q12 | mcq | Combinatorics · counting pairs of subsets | c
$A_1$ and $A_2$ are chosen as any two subsets (possibly equal, in order) of $\{1,2,\dots,n\}$. In how many ways can this be done so that $A_1\cap A_2=\varnothing$?
- $2^n$
- $4^n-3^n$
- $3^n$
- $3^n-1$

### Method 1: Shortcut, decide each element on its own
1. Each element $k$ has three allowed fates: in $A_1$ only, in $A_2$ only, or in neither. Being in both is forbidden.
2. The $n$ choices are independent, so there are $3^n$ ways. **Answer (c).**
3. (b) counts the pairs that do meet ($4^n$ pairs in all, minus the $3^n$ disjoint ones). (d) wrongly drops the pair $A_1=A_2=\varnothing$, and (a) allows only two fates per element.

### Check it by computer
```python
from itertools import product
for n in range(1, 6):
    subsets = range(2 ** n)
    print(n, sum(1 for a, b in product(subsets, subsets) if a & b == 0), 3 ** n)
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Rule of product (Wikipedia)](https://en.wikipedia.org/wiki/Rule_of_product)

## Q14 | mcq | Calculus · maxima on a closed interval | b
Find the largest value of $f(x)=\dfrac{x}{2}-\dfrac{1}{1+x^2}$ on the set $\{x\in\mathbb R: x(x-1)\le12\}$.
- $0$
- $\frac{33}{17}$
- $-\frac85$
- $-1$

### Method 1: Shortcut, find the interval and check the right end
1. $x^2-x-12\le0$ means $(x-4)(x+3)\le0$, so the set is $[-3,4]$.
2. For $x\ge0$, both $\frac x2$ and $-\frac1{1+x^2}$ increase, so on $[0,4]$ the largest value is $f(4)=2-\frac1{17}=\frac{33}{17}$.
3. For $x<0$, $f(x)<0-\frac{1}{1+x^2}<0<\frac{33}{17}$. So the maximum is $\frac{33}{17}$. **Answer (b).**
4. (c) is the smallest value, $f(-3)=-\frac32-\frac1{10}=-\frac85$. (d) is $f(0)$, and (a) is not reached as a maximum.

### Check it by computer
```python
import numpy as np
x = np.linspace(-3, 4, 700001)
f = x / 2 - 1 / (1 + x ** 2)
print(round(f.max(), 6), round(33 / 17, 6), round(f.min(), 6))  # 1.941176 1.941176 -1.6
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Extreme value theorem (Wikipedia)](https://en.wikipedia.org/wiki/Extreme_value_theorem)

## Q15 | mcq | Logic · tautologies | a
$P$ and $Q$ are propositions. The formula $\big(P\wedge(P\to Q)\big)\to Q$ is:
- always true
- true under exactly one truth assignment
- always false
- false under exactly one truth assignment

### Method 1: Shortcut, this is modus ponens
1. An implication is false only when its left side is true and its right side is false.
2. The left side $P\wedge(P\to Q)$ is true only when $P$ is true and $Q$ is true. Then the right side $Q$ is true too.
3. So the formula is never false: it is a tautology. **Answer (a).**
4. (d) is what you get for a plain $P\to Q$ (false only at $P$ true, $Q$ false), not for this formula.

### Check it by computer
```python
from itertools import product
imp = lambda a, b: (not a) or b
print([imp(p and imp(p, q), q) for p, q in product([False, True], repeat=2)])  # all True
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Modus ponens (Wikipedia)](https://en.wikipedia.org/wiki/Modus_ponens)

## Q16 | mcq | Calculus · Rolle's theorem | b
Let $n\ge2$ and $\alpha_1<\alpha_2<\dots<\alpha_n$ be real. Put $P(x)=(x-\alpha_1)^2(x-\alpha_2)(x-\alpha_3)\cdots(x-\alpha_n)$. What can you say about the real roots of $P'(x)$?
- $P'$ has no real root.
- $P'$ has $n$ real roots, and the smallest is $\alpha_1$.
- $P'$ has $n-1$ real roots, and the smallest is $\alpha_1$.
- $P'$ has $n$ real roots, and the smallest is strictly larger than $\alpha_1$.

### Method 1: Shortcut, a double root plus Rolle in every gap
1. $\alpha_1$ is a double root of $P$, so it is a root of $P'$.
2. $P(\alpha_i)=P(\alpha_{i+1})=0$ for $i=1,\dots,n-1$, so by Rolle's theorem $P'$ has a root strictly inside each of the $n-1$ gaps $(\alpha_i,\alpha_{i+1})$.
3. That is $1+(n-1)=n$ real roots. $P$ has degree $n+1$, so $P'$ has degree $n$ and there are no others. The smallest is $\alpha_1$, since all the Rolle roots lie to its right. **Answer (b).**
4. (c) forgets either the double root or one gap; (d) misses that a double root of $P$ is a root of $P'$.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
P = (x - 1) ** 2 * (x - 2) * (x - 4) * (x - 7)      # n = 4
print(sorted(sp.Poly(sp.diff(P, x), x).nroots()))   # 4 real roots, the smallest is 1
```

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Rolle's theorem (Wikipedia)](https://en.wikipedia.org/wiki/Rolle%27s_theorem)

## Q17 | mcq | Algebra · finite differences of polynomials | b
$p(x)$ is a polynomial of degree $k\ge0$, and $a_n=p(n+1)-p(n)$ for $n=1,2,\dots$. If $(a_n)_{n\ge1}$ is an arithmetic progression, then:
- $k\le1$
- $k\le2$
- $k\ge3$
- $k\ge4$

### Method 1: Shortcut, a difference lowers the degree by one
1. For $k\ge1$, $p(n+1)-p(n)$ is a polynomial in $n$ of degree exactly $k-1$ (the top terms cancel, the next one is $k\,c_k n^{k-1}$). For $k=0$ it is $0$.
2. A sequence given by a polynomial in $n$ is an arithmetic progression exactly when that polynomial has degree at most 1.
3. So $k-1\le1$, that is $k\le2$, must hold. **Answer (b).**
4. (a) is not forced: $p(x)=x^2$ gives $a_n=2n+1$, an arithmetic progression, with $k=2$. (c) and (d) fail for $p(x)=x$.

### Check it by computer
```python
import sympy as sp
n = sp.symbols('n')
for p in (n ** 2, n ** 3):
    a = sp.expand(p.subs(n, n + 1) - p)
    print(p, a, sp.expand(a.subs(n, n + 1) - a))  # second difference constant only for n**2
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Finite difference (Wikipedia)](https://en.wikipedia.org/wiki/Finite_difference)

## Q19 | mcq | Number theory · last two digits | d
$2021^{2024}=100m+n$ with $m$ a non-negative integer and $0\le n\le99$. Find $n$.
- $21$
- $31$
- $61$
- $81$

### Method 1: Shortcut, binomial theorem on $21=1+20$
1. $2021\equiv21\pmod{100}$, so $n$ is $21^{2024}\bmod100$.
2. $21^{k}=(1+20)^k=1+20k+\binom k2 400+\dots\equiv1+20k\pmod{100}$.
3. $1+20\cdot2024=40481$, whose last two digits are $81$. **Answer (d).**
4. Powers of 21 end in $1+20k$, so only 01, 21, 41, 61 and 81 ever occur: (a) and (c) belong to other exponents ($k\equiv1$ and $k\equiv3\pmod5$), and (b) is impossible since its tens digit is odd.

### Check it by computer
```python
print(pow(2021, 2024, 100))  # 81
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Modular exponentiation (Wikipedia)](https://en.wikipedia.org/wiki/Modular_exponentiation)

## Q20 | mcq | Graph theory · bipartite graphs | b | note="For any connected bipartite graph with two or more vertices the count is exactly two; only the one-vertex graph gives one, which is why (b) rather than (c) is the statement that always holds. Answer by our own working; no key was available."
$G$ is a simple undirected graph, and $N_G(u)$ is the set of neighbours of $u$. Build $H$ on the same vertices: $uv$ is an edge of $H$ when $u\ne v$ and $N_G(u)\cap N_G(v)\ne\varnothing$ (they have a common neighbour). If $G$ is a connected bipartite graph, the number of connected components of $H$ is:
- exactly one
- either one or two
- exactly two
- any positive integer

### Method 1: Shortcut, common neighbours stay on the same side
1. Let the sides of $G$ be $X$ and $Y$. A common neighbour of $u$ and $v$ is adjacent to both, so $u,v$ are on the same side. No edge of $H$ crosses from $X$ to $Y$.
2. Two vertices on the same side are joined in $G$ by a path of even length (as $G$ is connected); stepping two vertices at a time along it gives a path in $H$. So each nonempty side is connected in $H$.
3. Hence $H$ has exactly two components when $G$ has at least two vertices (both sides are then nonempty), and one component when $G$ is a single vertex. So "one or two" is the statement that always holds. **Answer (b).**
4. (a) fails for any $G$ with an edge; (d) fails because the count never exceeds 2.

### Check it by computer
```python
def comps(n, edges):
    N = {u: set() for u in range(n)}
    for u, v in edges:
        N[u].add(v); N[v].add(u)
    parent = list(range(n))
    def find(a):
        while parent[a] != a:
            a = parent[a]
        return a
    for u in range(n):
        for v in range(u + 1, n):
            if N[u] & N[v]:
                parent[find(u)] = find(v)
    return len({find(u) for u in range(n)})
print(comps(1, []), comps(2, [(0, 1)]), comps(6, [(i, (i + 1) % 6) for i in range(6)]),
      comps(5, [(a, b) for a in (0, 1) for b in (2, 3, 4)]))  # 1 2 2 2
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Bipartite graph (Wikipedia)](https://en.wikipedia.org/wiki/Bipartite_graph)

## Q21 | mcq | Graph theory · adjacency matrices | d
What is the largest possible number of nonzero entries in the adjacency matrix of a directed graph on 36 vertices with no self-loops?
- $36$
- $180$
- $630$
- $1260$

### Method 1: Shortcut, every off-diagonal entry can be 1
1. The matrix is $36\times36$. No self-loops means the 36 diagonal entries are 0.
2. A directed graph may have an arc $u\to v$ for every ordered pair $u\ne v$, so all $36\cdot35$ off-diagonal entries can be nonzero.
3. $36\cdot35=1260$. **Answer (d).**
4. (c) is $\binom{36}{2}$, the count of unordered pairs (edges of a complete undirected graph), which counts each pair once instead of twice.

### Check it by computer
```python
import numpy as np
M = np.ones((36, 36)) - np.eye(36)   # every arc u -> v with u != v
print(int(np.count_nonzero(M)))      # 1260
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Adjacency matrix (Wikipedia)](https://en.wikipedia.org/wiki/Adjacency_matrix)

## Q22 | mcq | Linear algebra · commuting symmetric matrices | b
$A$ and $B$ are real symmetric $n\times n$ matrices with the same set of eigenvectors. Which must be true?
- $A=B$
- $AB=BA$
- $A=B^{-1}$
- $AA^T=BB^T$

### Method 1: Shortcut, diagonalise both in one basis
1. Symmetric matrices have an orthonormal basis of eigenvectors. With the same eigenvectors, one orthogonal $Q$ gives $A=QD_1Q^T$ and $B=QD_2Q^T$ with $D_1,D_2$ diagonal.
2. Then $AB=QD_1D_2Q^T=QD_2D_1Q^T=BA$, as diagonal matrices commute. **Answer (b).**
3. $A=I$, $B=2I$ share every eigenvector but break (a), (c) ($B^{-1}=\frac12I$) and (d) ($I\ne4I$).

### Check it by computer
```python
import numpy as np
Q, _ = np.linalg.qr(np.random.randn(4, 4))
A = Q @ np.diag([1., 2, 3, 4]) @ Q.T; B = Q @ np.diag([5., -1, 0, 2]) @ Q.T
print(np.allclose(A @ B, B @ A))  # True
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Commuting matrices (Wikipedia)](https://en.wikipedia.org/wiki/Commuting_matrices)

## Q24 | mcq | Calculus · changing the order of integration | a | note="Option (d) is printed unclearly in our text copy of the paper; we read it as 2e³ − 3/2. It is not the answer under either reading."
Evaluate $\displaystyle\int_0^1\int_{x^2}^1 e^{y^{3/2}}\,dy\,dx$.
- $\frac23(e-1)$
- $e-1$
- $\frac{2e}{3}$
- $2e^3-\frac32$

### Method 1: Shortcut, swap the order of integration
1. The region is $0\le x\le1$, $x^2\le y\le1$, which is the same as $0\le y\le1$, $0\le x\le\sqrt y$.
2. So the integral is $\int_0^1 e^{y^{3/2}}\sqrt y\,dy$. The inner integral over $x$ just gave the length $\sqrt y$.
3. Put $u=y^{3/2}$, $du=\frac32\sqrt y\,dy$: the integral is $\frac23\int_0^1e^u\,du=\frac23(e-1)$. **Answer (a).**
4. (b) forgets the factor $\frac23$ from the substitution; (c) and (d) do not come from any correct step. In the given order, $e^{y^{3/2}}$ has no elementary antiderivative in $y$, which is the hint to swap.

### Check it by computer
```python
import math
from scipy.integrate import dblquad
val, _ = dblquad(lambda y, x: math.exp(y ** 1.5), 0, 1, lambda x: x * x, lambda x: 1)
print(round(val, 6), round(2 / 3 * (math.e - 1), 6))  # 1.145521 1.145521
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Fubini's theorem (Wikipedia)](https://en.wikipedia.org/wiki/Fubini%27s_theorem)

## Q25 | mcq | Calculus · counting intersections of curves | d
Take $y_1(x)=\frac12x+\frac12x^5$, $y_2(x)=\frac12x^3+\frac12x^7$ and $y_3(x)=1+\frac12x^3+\frac12x^7$. Which is true?
- $y_1,y_2$ meet at 2 points, and $y_1,y_3$ meet at 1 point.
- $y_1,y_2$ meet at 3 points, and $y_1,y_3$ meet at 2 points.
- $y_1,y_2$ meet at more than 3 points, and $y_1,y_3$ meet at 1 point.
- $y_1,y_2$ meet at 3 points, and $y_1,y_3$ meet at 1 point.

### Method 1: Shortcut, factor the difference
1. $2(y_1-y_2)=x+x^5-x^3-x^7=x(1-x^2)+x^5(1-x^2)=x(1-x^2)(1+x^4)$. Its real zeros are $x=0,\pm1$: three meeting points.
2. $y_1=y_3$ means $g(x)=2$ where $g(x)=x(1-x^2)(1+x^4)$.
3. For $x\ge1$ and for $-1\le x\le0$, $g(x)\le0$. For $0<x<1$, $g(x)<2\,x(1-x^2)\le2\cdot\frac{2}{3\sqrt3}<1$. For $x<-1$, $g'(x)=1-3x^2+5x^4-7x^6<0$, so as $x$ runs from $-1$ down to $-\infty$, $g$ rises steadily from $0$ to $+\infty$ and passes $2$ exactly once.
4. So $y_1$ and $y_3$ meet at exactly one point (near $x\approx-1.225$). **Answer (d).**
5. (a) and (c) miscount the roots $0,\pm1$; (b) adds a second meeting point of $y_1,y_3$ that does not exist.

### Check it by computer
```python
import numpy as np
r12 = np.roots([-1, 0, 1, 0, -1, 0, 1, 0])      # x + x^5 - x^3 - x^7
r13 = np.roots([-1, 0, 1, 0, -1, 0, 1, -2])     # x + x^5 - x^3 - x^7 - 2
real = lambda r: sorted(round(float(z.real), 4) for z in r if abs(z.imag) < 1e-9)
print(real(r12), real(r13))  # [-1.0, 0.0, 1.0] [-1.2254]
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Intermediate value theorem (Wikipedia)](https://en.wikipedia.org/wiki/Intermediate_value_theorem)

## Q27 | mcq | Probability · arrangements with adjacency | a | note="Options (b) to (d) are printed as fractions whose layout was lost in our text copy; (b) and (c) are read as 3/26 and 3/13."
The 26 letters of the English alphabet are put in a uniformly random order. What is the probability that at least two of the three letters I, N, D end up next to each other?
- $\frac{72}{325}$
- $\frac{3}{26}$
- $\frac{3}{13}$
- a fraction with $325\times26$ in the denominator

### Method 1: Shortcut, count the complement
1. Only the set of three positions taken by I, N, D matters, and all $\binom{26}{3}$ sets are equally likely.
2. Sets of 3 positions out of 26 with no two adjacent: $\binom{26-3+1}{3}=\binom{24}{3}=2024$ (the gap method). All sets: $\binom{26}{3}=2600$.
3. The probability that at least two are adjacent is $1-\frac{2024}{2600}=\frac{576}{2600}=\frac{72}{325}$. **Answer (a).**
4. (c) is $3\cdot\frac1{13}$, the sum over the three pairs without removing the cases counted twice (see Method 2); (b) is half of that; a denominator of $325\times26$, as in (d), does not come out of the exact count.

### Method 2: Inclusion–exclusion on the three pairs
1. For one pair, say I and N, the chance they are adjacent is $\frac{2\cdot25!}{26!}=\frac1{13}$.
2. Two given pairs both adjacent (I, N, D in a block with the shared letter in the middle): $\frac{2\cdot24!}{26!}=\frac{1}{325}$; there are 3 such choices. All three pairs adjacent is impossible.
3. $3\cdot\frac1{13}-3\cdot\frac1{325}=\frac{75-3}{325}=\frac{72}{325}$, the same. **Answer (a).**

### Check it by computer
```python
from itertools import combinations
from fractions import Fraction
sets = list(combinations(range(26), 3))
good = sum(1 for s in sets if s[1] - s[0] == 1 or s[2] - s[1] == 1)
print(Fraction(good, len(sets)))  # 72/325
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Inclusion–exclusion principle (Wikipedia)](https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle)

## Q28 | mcq | Probability · Bayes' theorem | a
A box has two coins: one fair, and one that shows heads with probability $\frac23$. A coin is picked at random and tossed 5 times, and at least 4 heads appear. What is the probability that the fair coin was picked?
- $\frac{729}{2521}$
- $\frac12$
- $\frac23$
- $\frac{243}{275}$

### Method 1: Shortcut, Bayes with the two likelihoods
1. Fair coin: $P(\ge4\text{ heads})=\frac{\binom54+\binom55}{2^5}=\frac{6}{32}=\frac3{16}$.
2. Biased coin: $\binom54\left(\frac23\right)^4\frac13+\left(\frac23\right)^5=\frac{80}{243}+\frac{32}{243}=\frac{112}{243}$.
3. Each coin is picked with probability $\frac12$, so $P(\text{fair}\mid\ge4)=\dfrac{3/16}{3/16+112/243}=\dfrac{729}{729+1792}=\dfrac{729}{2521}$. **Answer (a).**
4. (b) ignores the evidence; (c) and (d) put more weight on the fair coin, but many heads make the biased coin more likely, so the answer must be below $\frac12$.

### Check it by computer
```python
from fractions import Fraction as F
from math import comb
like = lambda p: sum(comb(5, k) * p ** k * (1 - p) ** (5 - k) for k in (4, 5))
f, b = like(F(1, 2)), like(F(2, 3))
print(f / (f + b))  # 729/2521
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Bayes' theorem (Wikipedia)](https://en.wikipedia.org/wiki/Bayes%27_theorem)

## Q29 | mcq | Coordinate geometry · comparing regions | c
Working only with $x,y\ge0$, let $A=\{(x,y): x^2+y^2\le1\}$ and $B=\{(x,y): x^4+y^4>1\}$. Which is true?
- $A\subset B$
- $B\subset A$
- $A\cap B=\varnothing$
- $A\cup B=\mathbb R^2$

### Method 1: Shortcut, square the inequality
1. If $x^2+y^2\le1$, then $x^4+y^4\le x^4+2x^2y^2+y^4=(x^2+y^2)^2\le1$.
2. So no point of $A$ satisfies $x^4+y^4>1$: $A\cap B=\varnothing$. **Answer (c).**
3. (a) fails at the origin, which is in $A$ but not in $B$. (b) fails at $(2,0)$, in $B$ but not in $A$. (d) fails at $(0.8,0.8)$: $x^2+y^2=1.28>1$ and $x^4+y^4=0.8192\le1$, so it is in neither (and points with negative coordinates are in neither too).

### Check it by computer
```python
import numpy as np
x, y = np.random.rand(2, 10 ** 6) * 2
inA, inB = x ** 2 + y ** 2 <= 1, x ** 4 + y ** 4 > 1
print((inA & inB).any(), (~inA & ~inB).any())  # False True
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Lp space, unit balls (Wikipedia)](https://en.wikipedia.org/wiki/Lp_space)

## Q30 | mcq | Algebra · units in a matrix ring | a | note="We read the matrix as having -b√5 bottom left and a bottom right; our text copy split that row across lines. Under this reading the determinant is a² + 5b²."
Let $S=\left\{\begin{pmatrix}a&b\sqrt5\\-b\sqrt5&a\end{pmatrix}: a,b\in\mathbb Z\right\}$. How many $A\in S$ have an inverse that also lies in $S$?
- $2$
- $4$
- more than 4 but finitely many
- infinitely many

### Method 1: Shortcut, the determinant must be 1
1. $\det A=a^2+5b^2$. If $A$ and $A^{-1}$ are both in $S$, their determinants are non-negative integers whose product is $\det I=1$, so $a^2+5b^2=1$.
2. With integers, that forces $b=0$ and $a=\pm1$, giving $A=I$ and $A=-I$. Both are their own inverses and lie in $S$.
3. So there are exactly 2 such matrices. **Answer (a).**
4. (b) would count solutions of $a^2+b^2=1$ (the Gaussian units $\pm1,\pm i$), but the $5$ in $a^2+5b^2$ kills $b=\pm1$. (d) would need a minus sign, as in a Pell equation $a^2-5b^2=1$.

### Check it by computer
```python
from fractions import Fraction as F
count = 0
for a in range(-20, 21):
    for b in range(-20, 21):
        d = a * a + 5 * b * b
        if d and F(a, d).denominator == 1 and F(b, d).denominator == 1:   # inverse = (1/d)[[a, -b*r5], [b*r5, a]]
            count += 1
print(count)  # 2
```

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Unit (ring theory) (Wikipedia)](https://en.wikipedia.org/wiki/Unit_(ring_theory))
