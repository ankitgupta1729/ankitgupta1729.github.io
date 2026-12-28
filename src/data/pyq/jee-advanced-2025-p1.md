---
id: jee-advanced-2025-p1
exam: iit-jee
year: 2025
subject: Physics, Chemistry and Mathematics
title: JEE Advanced 2025, Paper 1
paper: https://jeeadv.ac.in/past_qps/2025_1_English.pdf
source: official
status: verified
key: Every answer was checked against the organising institute's final answer key for Paper 1 (the question paper with "Final Answer Key Paper 1" printed on it and the key under each question), read from the public copy at https://images.shiksha.com/mediadata/pdf/1748823683phpo3bI7k.pdf, because the official site no longer hosts the 2025 keys. Where the key accepts two answers, the note under the question says so.
marking: Three parts (Mathematics, Physics, Chemistry) of 16 questions and 60 marks each, 180 in all. In each part, Section 1 (Q1 to Q4) is single correct, +3 right, 0 blank, −1 wrong. Section 2 (Q5 to Q7) is one or more correct, +4 only if all the correct options and nothing else are chosen; +3 if all four are correct and exactly three are chosen; +2 if three or more are correct and exactly two correct ones are chosen; +1 if two or more are correct and exactly one correct one is chosen; 0 blank; −2 in every other case. Section 3 (Q8 to Q13) asks for a number, +4 if it is right (the key gives a range for non-integers), 0 otherwise, no negative marks. Section 4 (Q14 to Q16) is list matching with one correct option, +4 right, 0 blank, −1 wrong.
notes: Questions are restated in our own words with their exact data; open the official paper for the exact wording, figures and chemical structures. The paper prints Mathematics first, then Physics, then Chemistry; we number them M1 to M16, P1 to P16 and C1 to C16 in that order. Figures and structures are described in words.
---

## M1 | mcq | Algebra · polynomials | c | m=3 neg=1 part=Maths
For real $a_i, b_i$ ($i = 1, 2, 3$) let $f(x) = a_1 + 10x + a_2x^2 + a_3x^3 + x^4$, $g(x) = b_1 + 3x + b_2x^2 + b_3x^3 + x^4$ and $h(x) = f(x+1) - g(x+2)$. If $f(x) \ne g(x)$ for every real $x$, find the coefficient of $x^3$ in $h(x)$.
- 8
- 2
- −4
- −6

### Method 1: Shortcut, a cubic always has a real root
1. $f(x) - g(x) = (a_1 - b_1) + 7x + (a_2 - b_2)x^2 + (a_3 - b_3)x^3$. If $a_3 \ne b_3$ this is a cubic, and every real cubic has a real root, so $f = g$ somewhere. Hence $a_3 = b_3$.
2. In $f(x+1)$ the $x^3$ terms are $4x^3$ (from $x^4$) and $a_3x^3$. In $g(x+2)$ they are $\binom{4}{1}2\,x^3 = 8x^3$ and $b_3x^3$.
3. Coefficient of $x^3$ in $h$: $4 + a_3 - 8 - b_3 = -4$. **Answer (c).**
4. The other options come from slips: expanding $(x+2)^4$ with the wrong $x^3$ coefficient, or not using $a_3 = b_3$.

### Check it by computer
```python
import sympy as sp
x, a1, a2, a3, b1, b2 = sp.symbols('x a1 a2 a3 b1 b2')
f = a1 + 10*x + a2*x**2 + a3*x**3 + x**4
g = b1 + 3*x + b2*x**2 + a3*x**3 + x**4   # b3 = a3 is forced
h = sp.expand(f.subs(x, x+1) - g.subs(x, x+2))
print(h.coeff(x, 3))  # -4
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Cubic equation (real roots)](https://en.wikipedia.org/wiki/Cubic_equation)

## M2 | mcq | Probability · conditional probability | a | m=3 neg=1 part=Maths
Three students $S_1, S_2, S_3$ try a problem. $U$: at least one of them solves it; $V$: $S_1$ solves it, given that neither $S_2$ nor $S_3$ does; $W$: $S_2$ solves it and $S_3$ does not; $T$: $S_3$ solves it. If $P(U) = \tfrac12$, $P(V) = \tfrac1{10}$ and $P(W) = \tfrac1{12}$, find $P(T)$.
- 13/36
- 1/3
- 19/60
- 1/4

### Method 1: Shortcut, work with "nobody solves it"
1. Let $A$ = "neither $S_2$ nor $S_3$ solves". $P(\text{nobody}) = 1 - P(U) = \tfrac12$.
2. Given $A$, $S_1$ fails with probability $1 - \tfrac1{10} = \tfrac9{10}$, so $P(\text{nobody}) = \tfrac9{10}P(A)$ and $P(A) = \tfrac59$.
3. $S_3$ fails exactly when ($S_2$ solves, $S_3$ fails) or ($A$): $P(\bar T) = \tfrac1{12} + \tfrac59 = \tfrac{23}{36}$.
4. $P(T) = 1 - \tfrac{23}{36} = \tfrac{13}{36}$. **Answer (a).** Nothing here assumes the students work independently; the given events are enough.

### Check it by computer
```python
from fractions import Fraction as F
A = F(1,2) / F(9,10)
print(1 - (F(1,12) + A))  # 13/36
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Conditional probability](https://en.wikipedia.org/wiki/Conditional_probability)

## M3 | mcq | Calculus · differentiability and monotonicity | c | m=3 neg=1 part=Maths
$f(x) = 2 - 2x^2 - x^2\sin\tfrac1x$ for $x \ne 0$ and $f(0) = 2$. Which statement is true?
- $f$ is not differentiable at 0
- for some $\delta > 0$, $f$ is decreasing on $(0, \delta)$
- for every $\delta > 0$, $f$ is not increasing on $(-\delta, 0)$
- $x = 0$ is a point of local minimum

### Method 1: Shortcut, look at $f'$ near 0
1. $\dfrac{f(h) - f(0)}{h} = -2h - h\sin\tfrac1h \to 0$, so $f'(0) = 0$: (a) is false.
2. $f(x) = 2 - x^2(2 + \sin\tfrac1x) \le 2 - x^2 < 2$ for $x \ne 0$, so 0 is a local maximum: (d) is false.
3. For $x \ne 0$, $f'(x) = -4x - 2x\sin\tfrac1x + \cos\tfrac1x$. Near 0 the first two terms are tiny, while $\cos\tfrac1x$ swings between $-1$ and $+1$ infinitely often. So $f'$ changes sign in every interval $(0, \delta)$ and $(-\delta, 0)$.
4. Hence $f$ is not monotonic on any such interval: (b) is false and (c) is true. **Answer (c).**

### Check it by computer
```python
import numpy as np
x = -np.linspace(1e-4, 1e-2, 200001)
fp = -4*x - 2*x*np.sin(1/x) + np.cos(1/x)
print(fp.min() < 0 < fp.max())  # True: f' takes both signs on (-0.01, 0)
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [MIT OCW 18.01SC Single Variable Calculus](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/)

## M4 | mcq | Matrices · orthogonal matrices | c | m=3 neg=1 part=Maths
$P = \mathrm{diag}(2, 2, 3)$. How many $3\times3$ invertible matrices $Q$ with integer entries satisfy $Q^{-1} = Q^T$ and $PQ = QP$?
- 32
- 8
- 16
- 24

### Method 1: Shortcut, commuting with $P$ forces a block shape
1. $(PQ - QP)_{ij} = (p_i - p_j)q_{ij}$. It vanishes only if $q_{13} = q_{23} = q_{31} = q_{32} = 0$, so $Q$ is a $2\times2$ block plus a $1\times1$ block.
2. An orthogonal integer matrix has rows of length 1 made of integers, so each row has one entry $\pm1$ and zeros elsewhere: a signed permutation matrix.
3. The $2\times2$ block: $2!$ placements times $2^2$ signs $= 8$. The $1\times1$ block: $\pm1$, 2 ways.
4. Total $8 \times 2 = 16$. **Answer (c).** (b) 8 forgets the sign choice in the third entry; (a) and (d) count matrices that mix the third coordinate with the first two, which do not commute with $P$.

### Check it by computer
```python
import itertools, numpy as np
P = np.diag([2,2,3]); n = 0
for e in itertools.product([-1,0,1], repeat=9):
    Q = np.array(e).reshape(3,3)
    if (Q@Q.T == np.eye(3)).all() and (P@Q == Q@P).all(): n += 1
print(n)  # 16
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Orthogonal matrix](https://en.wikipedia.org/wiki/Orthogonal_matrix)

## M5 | msq | 3D geometry · lines and planes | a;c | m=4 neg=2 part=Maths
$L_1$ is the line of intersection of $2x + 3y + z = 4$ and $x + 2y + z = 5$. $L_2$ passes through $P(2, -1, 3)$ parallel to $L_1$. $M$ is the plane $2x + y - 2z = 6$; $L_2$ meets $M$ at $Q$, and $R$ is the foot of the perpendicular from $P$ to $M$. Which are true?
- $PQ = 9\sqrt3$
- $QR = 15$
- the area of triangle $PQR$ is $\tfrac32\sqrt{234}$
- the acute angle between $PQ$ and $PR$ is $\cos^{-1}\tfrac{1}{2\sqrt3}$

### Method 1: Shortcut, find $Q$ and $R$, then use the right angle at $R$
1. Direction of $L_1$: $(2,3,1)\times(1,2,1) = (1, -1, 1)$. $L_2$: $(2 + t, -1 - t, 3 + t)$.
2. In $M$: $2(2+t) + (-1-t) - 2(3+t) = -3 - t = 6$, so $t = -9$ and $Q = (-7, 8, -6)$. $PQ = 9\sqrt3$: (a) true.
3. $P$ gives $2 - 1 - 6 = -3$ in the plane's left side, so $R = P + \tfrac{6 - (-3)}{9}(2, 1, -2) = (4, 0, 1)$ and $PR = 3$.
4. $QR = \sqrt{11^2 + 8^2 + 7^2} = \sqrt{234} \ne 15$: (b) false. $PR \perp QR$, so area $= \tfrac12\cdot3\cdot\sqrt{234}$: (c) true.
5. $\cos\angle QPR = PR/PQ = \tfrac{3}{9\sqrt3} = \tfrac{1}{3\sqrt3}$, not $\tfrac1{2\sqrt3}$: (d) false. **Answer (a), (c).**

### Check it by computer
```python
import numpy as np
P = np.array([2,-1,3]); d = np.cross([2,3,1],[1,2,1]); n = np.array([2,1,-2])
t = (6 - n@P)/(n@d); Q = P + t*d; R = P + (6 - n@P)/(n@n)*n
print(Q, R, np.linalg.norm(Q-P), np.linalg.norm(Q-R)**2, 0.5*np.linalg.norm(np.cross(Q-P, R-P)), 1.5*234**0.5)
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Line–plane intersection](https://en.wikipedia.org/wiki/Line%E2%80%93plane_intersection)

## M6 | msq | Functions · one-one and onto | a;d | m=4 neg=2 part=Maths
$f:\mathbb N \to \mathbb Z$ is $f(n) = \tfrac{n+1}2$ for odd $n$ and $\tfrac{4-n}2$ for even $n$. $g:\mathbb Z \to \mathbb N$ is $g(n) = 3 + 2n$ for $n \ge 0$ and $-2n$ for $n < 0$. Which are true?
- $g\circ f$ is not one-one and $g\circ f$ is not onto
- $f\circ g$ is not one-one but $f\circ g$ is onto
- $g$ is one-one and $g$ is onto
- $f$ is not one-one but $f$ is onto

### Method 1: Shortcut, list the values
1. $f$: odd $n = 1, 3, 5, \dots$ give $1, 2, 3, \dots$; even $n = 2, 4, 6, \dots$ give $1, 0, -1, \dots$. Every integer is hit, but $f(1) = f(2) = 1$. So $f$ is onto, not one-one: (d) true.
2. $g$: $n \ge 0$ give the odd numbers $3, 5, 7, \dots$; $n < 0$ give the even numbers $2, 4, 6, \dots$. All different, but 1 is never hit. One-one, not onto: (c) false.
3. $g\circ f$ inherits the repeat $f(1) = f(2)$, and its values lie in the range of $g$, which misses 1: not one-one, not onto. (a) true.
4. $f\circ g$: on odd inputs $m \ge 3$, $f$ gives $2, 3, 4, \dots$; on even inputs $m \ge 2$ it gives $1, 0, -1, \dots$. These are disjoint and cover $\mathbb Z$ once each, so $f\circ g$ is one-one and onto: (b) false. **Answer (a), (d).**

### Check it by computer
```python
f = lambda n: (n+1)//2 if n % 2 else (4-n)//2
g = lambda n: 3+2*n if n >= 0 else -2*n
fg = [f(g(n)) for n in range(-200, 200)]
print(len(set(fg)) == len(fg), set(range(-50, 50)) <= set(fg), 1 in {g(f(n)) for n in range(1, 400)})  # True True False
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Bijection, injection and surjection](https://en.wikipedia.org/wiki/Bijection,_injection_and_surjection)

## M7 | msq | Complex numbers · loci | a;d | m=4 neg=2 part=Maths
$z_1 = 1 + 2i$, $z_2 = 3i$ and $S = \{z : |z - z_1| = 2|z - z_2|\}$. Which are true?
- $S$ is a circle with centre $(-\tfrac13, \tfrac{10}3)$
- $S$ is a circle with centre $(\tfrac13, \tfrac83)$
- $S$ is a circle with radius $\tfrac{\sqrt2}3$
- $S$ is a circle with radius $\tfrac{2\sqrt2}3$

### Method 1: Shortcut, square and complete squares
1. $(x-1)^2 + (y-2)^2 = 4\big(x^2 + (y-3)^2\big)$ gives $3x^2 + 3y^2 + 2x - 20y + 31 = 0$.
2. Divide by 3: centre $(-\tfrac13, \tfrac{10}3)$, radius$^2 = \tfrac19 + \tfrac{100}9 - \tfrac{31}3 = \tfrac89$, radius $\tfrac{2\sqrt2}3$.
3. **Answer (a), (d).** (b) has the signs of the centre wrong, and (c) halves the radius.

### Method 2: Apollonius circle
1. The circle with ratio $k = 2$ has centre $\dfrac{z_1 - k^2z_2}{1 - k^2} = \dfrac{(1 + 2i) - 12i}{-3} = -\tfrac13 + \tfrac{10}3 i$.
2. Radius $\dfrac{k|z_1 - z_2|}{|1 - k^2|} = \dfrac{2\sqrt2}{3}$. Same answer.

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Circles of Apollonius](https://en.wikipedia.org/wiki/Circles_of_Apollonius)

## M8 | num | Sets and relations · reflexive and symmetric relations | 105 | m=4 part=Maths
How many relations on $\{a, b, c, d, e, f\}$ are reflexive and symmetric and contain exactly 10 ordered pairs?

### Method 1: Shortcut, the diagonal is fixed; off-diagonal pairs come in twos
1. Reflexive means all 6 pairs $(x, x)$ are in. That leaves $10 - 6 = 4$ ordered pairs.
2. Symmetric means off-diagonal pairs come as $\{(x,y),(y,x)\}$, so we pick 2 of the $\binom62 = 15$ unordered pairs.
3. $\binom{15}{2} = $ **105**.

### Check it by computer
```python
from itertools import combinations
print(sum(1 for c in combinations(range(15), 2)))  # 105
```

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Symmetric relation](https://en.wikipedia.org/wiki/Symmetric_relation)

## M9 | num | Vectors · section formula | 1.15..1.25 | m=4 part=Maths
$P, Q, R$ are distinct points of a plane and $S$ is inside triangle $PQR$ with $\vec{SP} + 5\vec{SQ} + 6\vec{SR} = \vec 0$. $E$ and $F$ are the midpoints of $PR$ and $QR$. Find $\dfrac{EF}{ES}$.

### Method 1: Shortcut, $S$ is a weighted average
1. $\vec{SP} + 5\vec{SQ} + 6\vec{SR} = \vec0$ means $S = \dfrac{P + 5Q + 6R}{12}$ (position vectors).
2. $E = \dfrac{P + R}2$, $F = \dfrac{Q + R}2$, so $\vec{EF} = \dfrac{Q - P}2$.
3. $\vec{ES} = \dfrac{P + 5Q + 6R - 6P - 6R}{12} = \dfrac{5(Q - P)}{12}$.
4. Ratio $\dfrac{1/2}{5/12} = \dfrac65 = $ **1.2**. ($ES$ is parallel to $PQ$, like $EF$.)

### Check it by computer
```python
import numpy as np
P, Q, R = np.random.rand(3, 2)
S = (P + 5*Q + 6*R)/12; E = (P+R)/2; F = (Q+R)/2
print(np.linalg.norm(F-E)/np.linalg.norm(S-E))  # 1.2
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Barycentric coordinates (weighted averages of points)](https://en.wikipedia.org/wiki/Barycentric_coordinate_system)

## M10 | num | Combinatorics · counting with restrictions | 762 | m=4 part=Maths
$S$ is the set of seven-digit numbers formed from the digits 0, 1, 2 (first digit not 0). How many members of $S$ have at least one of the digits 0 and 1 appearing exactly twice?

### Method 1: Shortcut, inclusion and exclusion
1. $A$: 0 appears exactly twice. The two 0s go in positions 2 to 7: $\binom62$; the other 5 places take 1 or 2: $2^5$. $|A| = 15\cdot32 = 480$.
2. $B$: 1 appears exactly twice. All placements: $\binom72 2^5 = 672$; minus those with first digit 0: the 1s among the last 6, $\binom62$, and the other 4 places free, $2^4$: $240$. $|B| = 432$.
3. $A\cap B$: two 0s, two 1s, three 2s. All arrangements $\dfrac{7!}{2!\,2!\,3!} = 210$, minus those starting with 0: $\dfrac{6!}{1!\,2!\,3!} = 60$. $|A\cap B| = 150$.
4. $|A\cup B| = 480 + 432 - 150 = $ **762**.

### Check it by computer
```python
from itertools import product
print(sum(1 for t in product('012', repeat=7) if t[0] != '0' and (t.count('0') == 2 or t.count('1') == 2)))  # 762
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Inclusion–exclusion principle](https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle)

## M11 | num | Calculus · limits by series | 2.35..2.45 | m=4 part=Maths
Real numbers $\alpha, \beta$ satisfy $\displaystyle\lim_{x\to0}\frac1{x^3}\left(\frac\alpha2\int_0^x\frac{dt}{1 - t^2} + \beta x\cos x\right) = 2$. Find $\alpha + \beta$.

### Method 1: Shortcut, expand everything to $x^3$
1. $\dfrac1{1 - t^2} = 1 + t^2 + \dots$, so $\displaystyle\int_0^x\frac{dt}{1-t^2} = x + \frac{x^3}3 + \dots$
2. $x\cos x = x - \dfrac{x^3}2 + \dots$
3. The bracket is $\left(\tfrac\alpha2 + \beta\right)x + \left(\tfrac\alpha6 - \tfrac\beta2\right)x^3 + \dots$. For a finite limit the $x$ term must vanish: $\beta = -\tfrac\alpha2$.
4. Then $\tfrac\alpha6 + \tfrac\alpha4 = \tfrac{5\alpha}{12} = 2$, so $\alpha = 4.8$, $\beta = -2.4$ and $\alpha + \beta = $ **2.4**.

### Check it by computer
```python
import sympy as sp
x, t = sp.symbols('x t')
a, b = sp.Rational(24,5), -sp.Rational(12,5)
expr = (a/2*sp.integrate(1/(1-t**2), (t, 0, x)) + b*x*sp.cos(x))/x**3
print(sp.limit(expr, x, 0), a + b)  # 2 12/5
```

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [MIT OCW 18.01SC: Taylor series](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/)

## M12 | num | Sequences · AP inside an exponential | 96 | m=4 part=Maths
$f:\mathbb R\to\mathbb R$ is positive with $f(x + y) = f(x)f(y)$. $a_1, \dots, a_{50}$ are in AP, $f(a_{31}) = 64f(a_{25})$ and $\sum_{i=1}^{50} f(a_i) = 3(2^{25} + 1)$. Find $\sum_{i=6}^{30} f(a_i)$.

### Method 1: Shortcut, $f(a_i)$ is a GP with ratio 2
1. A positive solution of $f(x+y) = f(x)f(y)$ satisfies $f(x + d) = f(x)f(d)$, so $f(a_i)$ is a GP with ratio $r = f(d)$, $d$ the common difference.
2. $f(a_{31}) = r^6 f(a_{25}) = 64f(a_{25})$ gives $r = 2$. Write $c = f(a_1)$.
3. $c(2^{50} - 1) = 3(2^{25} + 1)$, and $2^{50} - 1 = (2^{25} - 1)(2^{25} + 1)$, so $c = \dfrac{3}{2^{25} - 1}$.
4. $\sum_{6}^{30} = c(2^5 + \dots + 2^{29}) = c\cdot2^5(2^{25} - 1) = 3\cdot32 = $ **96**.

### Check it by computer
```python
from fractions import Fraction as F
c = F(3, 2**25 - 1)
print(sum(c*2**(i-1) for i in range(1, 51)) == 3*(2**25 + 1), sum(c*2**(i-1) for i in range(6, 31)))  # True 96
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Cauchy's functional equation](https://en.wikipedia.org/wiki/Cauchy%27s_functional_equation)

## M13 | num | Differential equations · separable equations | 2 | m=4 part=Maths
For $x > 0$: $y_1' = (\sin x)^2 y_1$, $y_1(1) = 5$; $y_2' = (\cos x)^2 y_2$, $y_2(1) = \tfrac13$; $y_3' = \dfrac{2 - x^3}{x^3}y_3$, $y_3(1) = \dfrac{3}{5e}$. Find $\displaystyle\lim_{x\to0^+}\frac{y_1y_2y_3 + 2x}{e^{3x}\sin x}$.

### Method 1: Shortcut, solve for the product directly
1. $(\ln y_1y_2)' = \sin^2x + \cos^2x = 1$, so $y_1y_2 = \tfrac53e^{x-1}$.
2. $(\ln y_3)' = \dfrac2{x^3} - 1$, so $y_3 = Ce^{-1/x^2 - x}$; $y_3(1) = Ce^{-2} = \dfrac3{5e}$ gives $C = \tfrac35 e$.
3. Product: $\tfrac53 e^{x-1}\cdot\tfrac35 e\cdot e^{-1/x^2 - x} = e^{-1/x^2}$.
4. As $x\to0^+$, $e^{-1/x^2}$ vanishes faster than any power of $x$, so the limit is $\lim \dfrac{2x}{e^{3x}\sin x} = $ **2**.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x', positive=True)
expr = (sp.exp(-1/x**2) + 2*x)/(sp.exp(3*x)*sp.sin(x))
print(sp.limit(expr, x, 0, '+'))  # 2
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [MIT OCW 18.03SC Differential Equations](https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/)

## M14 | mcq | Statistics · mean deviation and variance | c | m=4 neg=1 part=Maths
Values 4, 5, 8, 9, 6, 12, 11 have frequencies 5, $f_1$, $f_2$, 2, 1, 1, 3. The frequencies add to 19 and the median is 6. With $\alpha$ the mean deviation about the mean, $\beta$ the mean deviation about the median and $\sigma^2$ the variance, match (P) $7f_1 + 9f_2$, (Q) $19\alpha$, (R) $19\beta$, (S) $19\sigma^2$ with (1) 146, (2) 47, (3) 48, (4) 145, (5) 55.
- P→5, Q→3, R→2, S→4
- P→5, Q→2, R→3, S→1
- P→5, Q→3, R→2, S→1
- P→3, Q→2, R→5, S→4

### Method 1: Shortcut, fix $f_1, f_2$ from the median
1. $f_1 + f_2 = 19 - 12 = 7$. In order: 4 (×5), 5 (×$f_1$), 6 (×1), 8 (×$f_2$), … The median is the 10th value, so $5 + f_1 < 10 \le 6 + f_1$: $f_1 = 4$, $f_2 = 3$. (P) $28 + 27 = 55$ → (5).
2. Mean $= \dfrac{20 + 20 + 6 + 24 + 18 + 33 + 12}{19} = 7$.
3. $\sum f|x - 7| = 15 + 8 + 1 + 3 + 4 + 12 + 5 = 48$ → (Q) (3). $\sum f|x - 6| = 10 + 4 + 0 + 6 + 6 + 15 + 6 = 47$ → (R) (2).
4. $\sum f(x - 7)^2 = 45 + 16 + 1 + 3 + 8 + 48 + 25 = 146$ → (S) (1). **Answer (c).** Option (a) uses 145, a slip in the squares.

### Check it by computer
```python
import numpy as np
x = np.repeat([4,5,6,8,9,11,12], [5,4,1,3,2,3,1])
print(len(x), np.median(x), 7*4+9*3, abs(x-x.mean()).sum(), abs(x-6).sum(), ((x-x.mean())**2).sum())
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Average absolute deviation](https://en.wikipedia.org/wiki/Average_absolute_deviation)

## M15 | mcq | Calculus · continuity, monotonicity and extrema | b | m=4 neg=1 part=Maths
$[x]$ is the floor function and $n$ a natural number. (P) the least $n$ for which $f(x) = \left[\dfrac{10x^3 - 45x^2 + 60x + 35}{n}\right]$ is continuous on $[1, 2]$; (Q) the least $n$ for which $g(x) = (2n^2 - 13n - 15)(x^3 + 3x)$ is increasing on $\mathbb R$; (R) the least $n > 5$ for which $x = 3$ is a local minimum of $h(x) = (x^2 - 9)^n(x^2 + 2x + 3)$; (S) the number of points where $l(x) = \sum_{k=0}^{4}\left(\sin|x - k| + \cos\left|x - k + \tfrac12\right|\right)$ is not differentiable. List-II: (1) 8, (2) 9, (3) 5, (4) 6, (5) 10.
- P→1, Q→3, R→2, S→5
- P→2, Q→1, R→4, S→3
- P→5, Q→1, R→4, S→3
- P→2, Q→3, R→1, S→5

### Method 1: Shortcut, one idea per entry
1. (P) $p(x) = 10x^3 - 45x^2 + 60x + 35$ has $p' = 30(x-1)(x-2) \le 0$ on $[1,2]$, falling from 60 to 55. $[p/n]$ is continuous iff no integer lies in $(55/n, 60/n]$. $n = 5,6,7,8$ fail (12, 10, 8, 7 lie inside); $n = 9$ gives $(6.11, 6.67]$, empty. (P) → 9, (2).
2. (Q) $x^3 + 3x$ is increasing, so we need $2n^2 - 13n - 15 = (2n - 15)(n + 1) > 0$: $n \ge 8$. (Q) → (1).
3. (R) $x^2 + 2x + 3 > 0$. Near 3, $(x^2 - 9)^n$ is $\ge 0$ on both sides only for even $n$; the least even $n > 5$ is 6. (R) → (4).
4. (S) $\cos|u| = \cos u$ is smooth, but $\sin|x - k|$ has a corner at $x = k$ (slopes $\pm1$). Five corners at $0, 1, 2, 3, 4$. (S) → (3). **Answer (b).**

### Check it by computer
```python
import math
ok = lambda n: not any(55/n < k <= 60/n for k in range(1, 61))
print(min(n for n in range(1, 50) if ok(n)), min(n for n in range(1, 50) if 2*n*n - 13*n - 15 > 0))  # 9 8
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)

## M16 | mcq | Vectors · cross products and linear systems | a | m=4 neg=1 part=Maths
$\vec w = \hat i + \hat j - 2\hat k$, and $\vec u, \vec v$ satisfy $\vec u\times\vec v = \vec w$ and $\vec v\times\vec w = \vec u$. With $\vec u = \alpha\hat i + \beta\hat j + \gamma\hat k$ and real $t$ such that $-t\alpha + \beta + \gamma = 0$, $\alpha - t\beta + \gamma = 0$, $\alpha + \beta - t\gamma = 0$, match (P) $|\vec v|^2$; (Q) if $\alpha = \sqrt3$, $\gamma^2$; (R) if $\alpha = \sqrt3$, $(\beta + \gamma)^2$; (S) if $\alpha = \sqrt2$, $t + 3$; with (1) 0, (2) 1, (3) 2, (4) 3, (5) 5.
- P→2, Q→1, R→4, S→5
- P→2, Q→4, R→3, S→5
- P→2, Q→1, R→4, S→3
- P→5, Q→4, R→1, S→3

### Method 1: Shortcut, the three vectors are mutually perpendicular
1. $\vec u\times\vec v = \vec w$ makes $\vec w \perp \vec u, \vec v$; $\vec v\times\vec w = \vec u$ makes $\vec u \perp \vec v$. So $|\vec w| = |\vec u||\vec v|$ and $|\vec u| = |\vec v||\vec w|$, giving $|\vec v| = 1$ and $|\vec u| = |\vec w| = \sqrt6$. (P) → (2).
2. $\vec u \perp \vec w$: $\alpha + \beta - 2\gamma = 0$. The linear system has the matrix $J - (1 + t)I$ ($J$ all ones), with eigenvalues $2 - t$ and $-(1 + t)$ twice. A non-zero $\vec u$ needs $t = 2$ ($\alpha = \beta = \gamma$) or $t = -1$ ($\alpha + \beta + \gamma = 0$).
3. $t = -1$ with $\alpha + \beta = 2\gamma$ gives $\gamma = 0$, $\beta = -\alpha$, and $2\alpha^2 = 6$: $\alpha = \pm\sqrt3$. So $\alpha = \sqrt3$ gives $\gamma^2 = 0$ (Q → 1) and $(\beta + \gamma)^2 = 3$ (R → 4).
4. $t = 2$ gives $3\alpha^2 = 6$, $\alpha = \pm\sqrt2$; so $\alpha = \sqrt2$ means $t + 3 = 5$ (S → 5). **Answer (a).**

### Check it by computer
```python
import numpy as np
w = np.array([1,1,-2.]); u = np.array([3**0.5, -3**0.5, 0]); v = np.cross(w, u)/(w@w)
print(np.allclose(np.cross(u, v), w), np.allclose(np.cross(v, w), u), v@v)  # True True 1.0
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Cross product](https://en.wikipedia.org/wiki/Cross_product)

## P1 | mcq | Mechanics · rolling with a spring, small oscillations | a | m=3 neg=1 part=Physics
A disc (mass $m$, radius $r$) rolls without slipping on the inside of a fixed ring of radius $R > r$ in a vertical plane. Its centre is tied to a spring of constant $k$ that lies along the ring's periphery, the other end fixed to the ring; in equilibrium the disc sits at the bottom. For small displacements the centre oscillates with period $T = 2\pi/\omega$. Find $\omega$.
- $\sqrt{\tfrac23\left(\tfrac{g}{R-r} + \tfrac km\right)}$
- $\sqrt{\tfrac{2g}{3(R-r)} + \tfrac km}$
- $\sqrt{\tfrac16\left(\tfrac{g}{R-r} + \tfrac km\right)}$
- $\sqrt{\tfrac14\left(\tfrac{g}{R-r} + \tfrac km\right)}$

### Method 1: Shortcut, energy with an effective mass
1. Let $s$ be the arc displacement of the centre (on a circle of radius $R - r$). Rolling makes the kinetic energy $\tfrac12mv^2 + \tfrac12\cdot\tfrac12mr^2\cdot\tfrac{v^2}{r^2} = \tfrac12\cdot\tfrac32m\,\dot s^2$.
2. Potential energy: gravity gives $\tfrac12\dfrac{mg}{R-r}s^2$ (a pendulum of length $R - r$), and the spring gives $\tfrac12ks^2$.
3. $\omega^2 = \dfrac{mg/(R-r) + k}{\tfrac32m} = \tfrac23\left(\dfrac{g}{R-r} + \dfrac km\right)$. **Answer (a).**
4. (b) puts the factor $\tfrac23$ on gravity only; but rolling adds inertia to both restoring forces. (c) and (d) use the wrong moment of inertia.

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [OpenStax University Physics, Rolling motion](https://openstax.org/books/university-physics-volume-1/pages/11-1-rolling-motion)

## P2 | mcq | Mechanics · elastic collisions | d | m=3 neg=1 part=Physics
A particle of mass $2m$ hits a particle of mass $m$ at rest in a perfectly elastic collision. What is the largest possible angle by which the heavier particle can be deflected?
- $\pi$
- $\tan^{-1}\tfrac12$
- $\pi/3$
- $\pi/6$

### Method 1: Shortcut, $\sin\theta_{\max} = m_2/m_1$
1. For an elastic collision of $m_1$ on a stationary $m_2 < m_1$, the heavier body can turn by at most $\sin\theta_{\max} = m_2/m_1$.
2. Here $\sin\theta_{\max} = \tfrac12$, so $\theta_{\max} = \pi/6$. **Answer (d).**

### Method 2: Centre-of-mass picture
1. The centre of mass moves at $V = \tfrac23u$. In that frame the heavy particle has speed $u - V = \tfrac13u$ before and after (elastic), in any direction.
2. In the lab its velocity is $\vec V$ plus a vector of length $\tfrac13u$; the largest angle with $\vec V$ satisfies $\sin\theta = \dfrac{u/3}{2u/3} = \tfrac12$.
3. $\pi$ (bouncing back) needs $m_1 < m_2$; $\pi/3$ and $\tan^{-1}\tfrac12$ do not come from the geometry.

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Elastic collision (two dimensions)](https://en.wikipedia.org/wiki/Elastic_collision#Two-dimensional)

## P3 | mcq | Electromagnetic induction · rotating loop in a changing field | a | m=3 neg=1 part=Physics
A square conducting loop lies in the $XZ$ plane with its lower edge hinged on the $X$ axis. Only for $y \ge 0$ there is a field $\vec B = B_0\cos(\omega t)\,\hat k$; elsewhere $B = 0$. From $t = 0$ the loop turns about the $X$ axis at constant $\omega$, clockwise as seen from $+X$, so it first swings into the region $y \ge 0$. Ignoring self-inductance and gravity, which graph shows the induced emf? (A) a curve like $-\cos2\omega t$ for $0 < t < \pi/\omega$ (an extreme at both ends and the opposite extreme in the middle), then zero (with a jump at $\pi/\omega$) until $2\pi/\omega$, then repeating; (B) one full sine-like wave over $0$ to $2\pi/\omega$, no flat part; (C) a single smooth wave with its extreme at $\pi/\omega$; (D) a wave with a flat zero part from $\pi/\omega$ to $2\pi/\omega$ but a different shape (starting at zero) in the active half.
- graph (A)
- graph (B)
- graph (C)
- graph (D)

### Method 1: Shortcut, flux is $B\cdot A\sin\omega t$ only while the loop is in $y \ge 0$
1. After turning by $\theta = \omega t$ from the $Z$ axis (into $y > 0$), the loop's normal makes angle $90^\circ - \theta$ with $\hat k$, so the flux is $B_0\cos\omega t\cdot a^2\sin\omega t = \tfrac12B_0a^2\sin2\omega t$ for $0 < \omega t < \pi$.
2. emf $= -d\Phi/dt = -B_0a^2\omega\cos2\omega t$: an extreme at $t = 0$, the opposite extreme at $t = \pi/(2\omega)$, back at $t = \pi/\omega$.
3. For $\pi < \omega t < 2\pi$ the loop is in $y < 0$ where $B = 0$: no flux, no emf. The emf jumps to zero at $\pi/\omega$. **Answer (a).**
4. (B) and (C) have no flat part, so they ignore that the field fills only half the space. (D) has the flat part but the wrong frequency and phase in the active half.

### Plot
{"x":[0,9.42],"y":[-1.2,1.2],"fns":[{"f":"(x % 6.283) < 3.1416 ? -Math.cos(2*x) : 0","label":"emf / (B0 a² ω) against ωt"}],"note":"Active for half of each turn, zero while the loop is in y < 0."}

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [OpenStax University Physics, Faraday's law](https://openstax.org/books/university-physics-volume-2/pages/13-1-faradays-law)

## P4 | mcq | Measurement · vernier callipers | c | m=3 neg=1 part=Physics
A main scale has 10 divisions per cm (1 mm each). The vernier has 10 divisions that together span 7 main-scale divisions. Before measuring, the two zeros coincide (no zero error). With the tube in place, the vernier zero lies between the 1 mm and 2 mm marks and the first vernier division lines up with the 2 mm mark. What is the diameter $D$?
- 0.12 cm
- 0.11 cm
- 0.13 cm
- 0.14 cm

### Method 1: Shortcut, read it from the coinciding line
1. One vernier division is $\tfrac7{10}$ mm $= 0.7$ mm.
2. If the vernier zero is at $x$ and its 1st division is at $x + 0.7$ mm $= 2$ mm, then $x = 1.3$ mm.
3. $D = 1.3$ mm $= 0.13$ cm. **Answer (c).**

### Method 2: Least count form
1. The difference between one main and one vernier division is $1 - 0.7 = 0.3$ mm. Counting back from the coinciding line: $2$ mm $- 1\times0.7$ mm $= 1.3$ mm.
2. Careless use of the usual "MSR + n × LC" with LC = 0.1 mm gives 0.11 cm (option b); this vernier is not the usual 10-for-9 type, so read the geometry.

### Sources
- [Vernier scale](https://en.wikipedia.org/wiki/Vernier_scale)
- [OpenStax University Physics, Significant figures](https://openstax.org/books/university-physics-volume-1/pages/1-6-significant-figures)

## P5 | msq | Electromagnetic induction · magnetic braking of a loop | b;d | m=4 neg=2 part=Physics
A square loop (side $L$, mass $M$, resistance $R$) moves in the $XY$ plane with edges along the axes. The region $y \ge 0$ has uniform $\vec B = B_0\hat k$. At $t = 0$ the loop starts to enter it with velocity $v_0\hat j$. With $K = \dfrac{B_0^2L^2}{RM}$ and ignoring self-inductance and gravity, which are correct?
- if $v_0 = 1.5KL$ the loop stops before it is fully inside
- once the loop is fully inside, the net force on it is zero
- if $v_0 = KL/10$ the loop comes to rest at $t = \tfrac1K\ln\tfrac52$
- if $v_0 = 3KL$ the loop is fully inside at $t = \tfrac1K\ln\tfrac32$

### Method 1: Shortcut, $v$ falls linearly with distance and exponentially with time
1. While entering, emf $= B_0Lv$, current $B_0Lv/R$, force $-\dfrac{B_0^2L^2}{R}v$. So $\dot v = -Kv$: $v = v_0e^{-Kt}$, and $\dfrac{dv}{dx} = -K$: $v = v_0 - Kx$.
2. The loop gets fully in ($x = L$) only if $v_0 > KL$. For $v_0 = 1.5KL$ it enters with $0.5KL$ left: (a) false.
3. Fully inside, the flux no longer changes: no current, no force. (b) true.
4. For $v_0 = KL/10$ the speed decays exponentially and never reaches zero in finite time (it stops creeping after $x = v_0/K = L/10$): (c) false.
5. For $v_0 = 3KL$, $v = 2KL$ at $x = L$, so $e^{-Kt} = \tfrac23$, $t = \tfrac1K\ln\tfrac32$: (d) true. **Answer (b), (d).**

### Check it by computer
```python
import numpy as np
K, L = 1.0, 1.0; v0 = 3*K*L
t = np.log(1.5)/K; x = v0/K*(1 - np.exp(-K*t))   # distance covered
print(round(x, 6))  # 1.0, i.e. exactly L
```

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Eddy current braking](https://en.wikipedia.org/wiki/Eddy_current_brake)

## P6 | msq | Measurement · significant figures | d | m=4 neg=2 part=Physics
A strip measures 10.5 cm long, 0.05 mm broad and 6.0 μm thick. Which option(s) give its volume in cm³ with the correct number of significant figures?
- $3.2\times10^{-5}$
- $32.0\times10^{-6}$
- $3.0\times10^{-5}$
- $3\times10^{-5}$

### Method 1: Shortcut, the weakest factor has one significant figure
1. In cm: $10.5 \times 0.005 \times 0.00060 = 3.15\times10^{-5}$ cm³.
2. A product keeps as many significant figures as its least precise factor. $0.05$ mm has one significant figure, so the answer is $3\times10^{-5}$ cm³. **Answer (d).**
3. (a) and (c) keep two figures, (b) keeps three; (c) also changes the value.

### Sources
- [Significant figures](https://en.wikipedia.org/wiki/Significant_figures)
- [OpenStax University Physics, Significant figures](https://openstax.org/books/university-physics-volume-1/pages/1-6-significant-figures)

## P7 | msq | Waves · reflection and transmission at joints | a;d | m=4 neg=2 part=Physics
Three strings $S_1, S_2, S_3$ with linear densities $\mu$, $4\mu$, $16\mu$ are joined in a line ($S_1$–$S_2$ at $P$, $S_2$–$S_3$ at $Q$), the far end of $S_3$ tied to a wall, under one common tension. A generator at the free end of $S_1$ sends $y = y_0\cos(\omega t - kx)$ cm. Which are correct (each $\alpha_i$ positive)?
- the wave reflected at $P$ the first time is $\alpha_1y_0\cos(\omega t + kx + \pi)$
- the wave transmitted through $P$ the first time is $\alpha_2y_0\cos(\omega t - kx)$
- the wave reflected at $Q$ the first time is $\alpha_3y_0\cos(\omega t - kx + \pi)$
- the wave transmitted through $Q$ the first time is $\alpha_4y_0\cos(\omega t - 4kx)$

### Method 1: Shortcut, $k \propto \sqrt\mu$ and denser means a phase flip
1. Same tension, so $v = \sqrt{T/\mu}$ and $k = \omega/v \propto \sqrt\mu$: the wavenumbers are $k$, $2k$, $4k$ in $S_1, S_2, S_3$. The frequency never changes.
2. At $P$ the wave meets a denser string, so the reflection travels back ($+kx$) with a phase change of $\pi$: (a) true.
3. Transmitted into $S_2$ the wavenumber is $2k$, not $k$: (b) false.
4. At $Q$ the reflected wave stays in $S_2$, travelling back with wavenumber $2k$: it must be $\cos(\omega t + 2kx + \pi)$, not (c).
5. Transmitted into $S_3$ it is $\cos(\omega t - 4kx)$ with no phase flip: (d) true. **Answer (a), (d).** (The key takes $x$ measured so that the joints add no extra constant phase.)

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [OpenStax University Physics, Interference of waves (reflection at a boundary)](https://openstax.org/books/university-physics-volume-1/pages/16-5-interference-of-waves)

## P8 | num | Mechanics · apparent weight in an accelerating lift | 2 | m=4 part=Physics
A person in a lift weighs a 50 kg object. The lift's height is $y = 8\left[1 + \sin\tfrac{2\pi t}{T}\right]$ m with $T = 40\pi$ s. With $g = 10$ m/s², what is the largest variation of the observed weight, in N?

### Method 1: Shortcut, SHM acceleration $\omega^2A$
1. $\omega = \tfrac{2\pi}{T} = \tfrac1{20}$ rad/s and amplitude $A = 8$ m, so the largest acceleration is $\omega^2A = \tfrac{8}{400} = 0.02$ m/s².
2. Observed weight $m(g + a)$ ranges from $50(10 - 0.02)$ to $50(10 + 0.02)$ N.
3. Variation $= 2\times50\times0.02 = $ **2** N.

### Check it by computer
```python
import numpy as np
t = np.linspace(0, 40*np.pi, 100001); w = 2*np.pi/(40*np.pi)
a = -8*w**2*np.sin(w*t)
print(round(50*(a.max() - a.min()), 4))  # 2.0
```

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Apparent weight](https://en.wikipedia.org/wiki/Apparent_weight)

## P9 | num | Electromagnetic waves · energy density | 21..25 | m=4 part=Physics
A cube of volume 1 m³ holds $35\times10^7$ photons of frequency $10^{15}$ Hz. Treat their total energy as the average energy of electromagnetic waves filling the same volume. The amplitude of the magnetic field is $\alpha\times10^{-9}$ T. Using $\mu_0 = 4\pi\times10^{-7}$ T m/A, $h = 6\times10^{-34}$ J s and $\pi = \tfrac{22}7$, find $\alpha$.

### Method 1: Shortcut, average energy density $= B_0^2/2\mu_0$
1. Energy density $u = Nh\nu = 35\times10^7\times6\times10^{-34}\times10^{15} = 2.1\times10^{-10}$ J/m³.
2. For a plane wave the time-averaged total (electric plus magnetic) energy density is $\dfrac{B_0^2}{2\mu_0}$.
3. $B_0 = \sqrt{2\mu_0u} = \sqrt{2\times4\times\tfrac{22}7\times10^{-7}\times2.1\times10^{-10}} = \sqrt{5.28\times10^{-16}} \approx 2.30\times10^{-8}$ T.
4. $\alpha \approx $ **23** (key range 21 to 25).

### Check it by computer
```python
pi = 22/7; u = 35e7*6e-34*1e15
print((2*4*pi*1e-7*u)**0.5/1e-9)  # about 22.98
```

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [OpenStax University Physics, Energy carried by electromagnetic waves](https://openstax.org/books/university-physics-volume-2/pages/16-3-energy-carried-by-electromagnetic-waves)

## P10 | num | Heat transfer · radiation shields | 3 | m=4 part=Physics
Two identical black plates $P$ and $Q$ at fixed temperatures $T_P > T_Q$ face each other in vacuum; the radiated power per unit area from $P$ to $Q$ is $W_0$. Two more identical plates are placed between them, and heat flows only between neighbouring plates. In the steady state the power per unit area from $P$ towards $Q$ is $W_S$. Find $W_0/W_S$.

### Method 1: Shortcut, equal "resistances" in series
1. Between two black plates the net flux is $\sigma(T_1^4 - T_2^4)$. In steady state each gap carries the same $W_S$.
2. Adding the three gaps: $3W_S = \sigma(T_P^4 - T_Q^4) = W_0$.
3. $W_0/W_S = $ **3**. (With $n$ shields the flux drops by $n + 1$.)

### Check it by computer
```python
from scipy.optimize import fsolve
TP, TQ = 2.0, 1.0
f = lambda T: [TP**4 - T[0]**4 - (T[0]**4 - T[1]**4), T[0]**4 - T[1]**4 - (T[1]**4 - TQ**4)]
T1, T2 = fsolve(f, [1.7, 1.4])
print((TP**4 - TQ**4)/(TP**4 - T1**4))  # 3.0
```

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Radiation shield (Stefan–Boltzmann law)](https://en.wikipedia.org/wiki/Stefan%E2%80%93Boltzmann_law)

## P11 | num | Optics · Brewster angle in a sphere with a cavity | 0.5 | m=4 part=Physics note="The final key accepts 0.5 or 0.75."
A glass sphere ($n = \sqrt3$, radius $R$) contains a spherical air cavity of radius $R/2$ that touches the outer surface from inside at the bottom point $O$ (a very thin glass layer at $O$ keeps the cavity closed). An unpolarised source $S$ inside the glass sends a ray to the outer surface, where it reflects with angle of incidence $\theta$ and then reaches $O$. The light reflected at $O$ is fully polarised. Find $\sin\theta$.

### Method 1: Shortcut, Brewster at $O$ and equal angles on a chord
1. Full polarisation on reflection means Brewster incidence. Going from glass to air, $\tan\theta_B = \tfrac1{\sqrt3}$, so the ray meets $O$ at $30^\circ$ to the normal (the vertical diameter).
2. A chord of a circle makes equal angles with the radii at its two ends. The ray from the reflection point to $O$ is a chord of the outer sphere, so the angle of incidence at the outer surface is also $30^\circ$.
3. $\sin\theta = $ **0.5**.

### Method 2: Let the ray pass through the cavity (the key's second answer)
1. Every line through $O$ other than the tangent enters the cavity, so a careful reading has the ray cross the air cavity and hit $O$ from the air side. Then Brewster from air into glass: $\tan\theta_B = \sqrt3$, $60^\circ$ at $O$.
2. In the cavity the chord makes $60^\circ$ with the cavity radius at its entry point $B$ too. Refraction at $B$: $\sqrt3\sin\phi = \sin60^\circ$, so $\phi = 30^\circ$ in the glass.
3. Tracing the ray back to the outer surface (computer check below) gives $\sin\theta = 0.75$. The organisers accepted both readings.

### Check it by computer
```python
import numpy as np
n = 3**0.5; C2, C1 = np.array([0, .5]), np.array([0, 1.])
d = np.array([np.sin(np.pi/3), np.cos(np.pi/3)])        # in the cavity, 60 deg at O
B = 2*(d@C2)*d; nB = (B - C2)/0.5
i = np.arccos(d@nB); r = np.arcsin(np.sin(i)/n)
tg = d - (d@nB)*nB; tg /= np.linalg.norm(tg); dg = np.cos(r)*nB + np.sin(r)*tg
b = dg@(B - C1); u = -b + np.sqrt(b*b - ((B - C1)@(B - C1) - 1)); A = B + u*dg
print(round(np.sin(np.arccos(dg@(A - C1))), 4), np.sin(np.pi/6))  # 0.75 0.5
```

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Brewster's angle](https://en.wikipedia.org/wiki/Brewster%27s_angle)

## P12 | num | Measurement · propagation of errors | 75..79 | m=4 part=Physics note="The final key accepts 75 to 79 or 94 to 95."
In a single-slit experiment the slit width is found from $\dfrac{bd}{D} = m\lambda$, where $D$ is the slit–screen distance and $d$ the distance of the $m$th maximum from the central one. $D$ and $d$ are measured with scales of least count 1 cm and 1 mm; $\lambda = 600$ nm and $m = 3$ are exact. With $d = 5$ mm and $D = 1$ m, what is the absolute error in $b$ (in μm)?

### Method 1: Shortcut, add relative errors
1. $b = \dfrac{m\lambda D}{d} = \dfrac{3\times600\times10^{-9}\times1}{5\times10^{-3}} = 3.6\times10^{-4}$ m $= 360$ μm.
2. $\dfrac{\Delta b}{b} = \dfrac{\Delta D}{D} + \dfrac{\Delta d}{d} = \dfrac{0.01}{1} + \dfrac{1}{5} = 0.21$.
3. $\Delta b = 0.21\times360 = $ **75.6** μm (key range 75 to 79).

### Method 2: Extreme values (the key's second range)
1. Largest $b$: $D = 1.01$ m, $d = 4$ mm gives $b = 454.5$ μm, which is $94.5$ μm above 360.
2. This max–min estimate is not the standard error rule but the organisers accepted it too (94 to 95).

### Check it by computer
```python
b = 3*600e-9*1/5e-3
print(b*1e6, b*(0.01/1 + 1/5)*1e6, (3*600e-9*1.01/4e-3 - b)*1e6)  # 360, 75.6, 94.5
```

### Sources
- [Propagation of uncertainty](https://en.wikipedia.org/wiki/Propagation_of_uncertainty)
- [OpenStax University Physics, Significant figures](https://openstax.org/books/university-physics-volume-1/pages/1-6-significant-figures)

## P13 | num | Modern physics · de Broglie wavelength | 72 | m=4 part=Physics
An electron is in the $n = 3$ orbit of a hydrogen-like atom of atomic number $Z$. At temperature $T$ a neutron with thermal energy $k_BT$ has the same de Broglie wavelength. If $T = \dfrac{Z^2h^2}{\alpha\pi^2a_0^2m_Nk_B}$ ($a_0$ the Bohr radius, $m_N$ the neutron mass), find $\alpha$.

### Method 1: Shortcut, $n$ wavelengths fit the orbit
1. Bohr's condition: $2\pi r_n = n\lambda$ with $r_n = \dfrac{n^2a_0}{Z}$, so $\lambda = \dfrac{2\pi\cdot3a_0}{Z} = \dfrac{6\pi a_0}{Z}$ for $n = 3$.
2. Neutron: $\lambda = \dfrac{h}{\sqrt{2m_Nk_BT}}$.
3. Equate and square: $\dfrac{h^2}{2m_Nk_BT} = \dfrac{36\pi^2a_0^2}{Z^2}$, so $T = \dfrac{Z^2h^2}{72\pi^2a_0^2m_Nk_B}$ and $\alpha = $ **72**.

### Check it by computer
```python
import sympy as sp
Z, h, a0, m, k, T = sp.symbols('Z h a0 m k T', positive=True)
print(sp.solve(sp.Eq(h**2/(2*m*k*T), (6*sp.pi*a0/Z)**2), T))  # Z**2*h**2/(72*pi**2*a0**2*k*m)
```

### Sources
- [Lesson: Hydrogen atom](/lessons/hydrogen-atom)
- [Matter wave](https://en.wikipedia.org/wiki/Matter_wave)

## P14 | mcq | Electrostatics · fields of dipole pairs | c | m=4 neg=1 part=Physics
Two ideal dipoles, each of moment $p$, sit $2r$ apart on the $x$ axis; $X$ is the midpoint. Directions: (P) both along $+\hat j$; (Q) left $+\hat j$, right $-\hat j$; (R) left $+\hat j$, right $+\hat i$; (S) both $+\hat i$. Match with the field at $X$: (1) $0$; (2) $-\dfrac{p}{2\pi\varepsilon_0r^3}\hat j$; (3) $-\dfrac{p}{4\pi\varepsilon_0r^3}(\hat i - \hat j)$; (4) $\dfrac{p}{4\pi\varepsilon_0r^3}(2\hat i - \hat j)$; (5) $\dfrac{p}{\pi\varepsilon_0r^3}\hat i$.
- P→3, Q→1, R→2, S→4
- P→4, Q→5, R→3, S→1
- P→2, Q→1, R→4, S→5
- P→2, Q→1, R→3, S→5

### Method 1: Shortcut, axial $2kp/r^3$ along $\vec p$, equatorial $kp/r^3$ against $\vec p$
1. Write $E_0 = \dfrac{p}{4\pi\varepsilon_0r^3}$. A dipole along $\hat j$ at distance $r$ on the $x$ axis gives $-E_0\hat j$ at $X$ (equatorial). A dipole along $\hat i$ gives $+2E_0\hat i$ (axial, on either side).
2. (P) $-2E_0\hat j = -\dfrac{p}{2\pi\varepsilon_0r^3}\hat j$ → (2). (Q) $-E_0\hat j + E_0\hat j = 0$ → (1).
3. (R) $-E_0\hat j + 2E_0\hat i = E_0(2\hat i - \hat j)$ → (4). (S) $4E_0\hat i = \dfrac{p}{\pi\varepsilon_0r^3}\hat i$ → (5). **Answer (c).**

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Electric dipole moment (field of a dipole)](https://en.wikipedia.org/wiki/Electric_dipole_moment#Field_of_a_static_electric_dipole)

## P15 | mcq | AC circuits · series LCR | a | m=4 neg=1 part=Physics
A load is driven by $V = 300\sin(400t)$ V. Loads: (P) $30\,\Omega$; (Q) $30\,\Omega$ with 100 mH; (R) 50 μF, $30\,\Omega$, 25 mH in series; (S) 50 μF, $60\,\Omega$, 125 mH in series. Current graphs against $400t$: (1) $5\sin$ (zero at the start, rising); (2) amplitude 6, starting at about $+4.8$ (leading); (3) $10\sin$; (4) amplitude 20, lagging; (5) amplitude 6, starting at about $-4.8$ (lagging).
- P→3, Q→5, R→2, S→1
- P→1, Q→5, R→2, S→3
- P→3, Q→4, R→2, S→1
- P→1, Q→4, R→2, S→5

### Method 1: Shortcut, impedance and phase for each
1. $\omega = 400$: 100 mH → $40\,\Omega$, 25 mH → $10\,\Omega$, 125 mH → $50\,\Omega$, 50 μF → $50\,\Omega$.
2. (P) $Z = 30$: $10\sin400t$ → (3). (Q) $Z = \sqrt{30^2 + 40^2} = 50$, $I_0 = 6$, lagging by $53^\circ$: starts at $6\sin(-53^\circ) = -4.8$ → (5).
3. (R) $X = 10 - 50 = -40$, $Z = 50$, $I_0 = 6$, leading by $53^\circ$: starts at $+4.8$ → (2).
4. (S) $X_L = X_C$: resonance, $Z = 60$, $I_0 = 5$, in phase → (1). **Answer (a).** Graph (4) (amplitude 20) fits no load.

### Check it by computer
```python
import cmath
w = 400
for name, R, L, C in [('P',30,0,None), ('Q',30,0.1,None), ('R',30,0.025,50e-6), ('S',60,0.125,50e-6)]:
    Z = R + 1j*w*L + (1/(1j*w*C) if C else 0)
    print(name, round(300/abs(Z), 3), round(-cmath.phase(Z)*180/cmath.pi, 1))  # amplitude, phase lead in degrees
```

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [OpenStax University Physics, RLC series circuits](https://openstax.org/books/university-physics-volume-2/pages/15-3-rlc-series-circuits-with-ac)

## P16 | mcq | Modern physics · how energies scale with Z | c | m=4 neg=1 part=Physics
Match the dependence on atomic number, (P) $E \propto Z^2$, (Q) $E \propto (Z - 1)^2$, (R) $E \propto Z(Z - 1)$, (S) $E$ practically independent of $Z$, with (1) characteristic X-rays; (2) the electrostatic part of the nuclear binding energy for stable nuclei of mass number 30 to 170; (3) continuous X-rays; (4) average binding energy per nucleon for stable nuclei of mass number 30 to 170; (5) radiation from electronic transitions in hydrogen-like atoms.
- P→4, Q→3, R→1, S→2
- P→5, Q→2, R→1, S→4
- P→5, Q→1, R→2, S→4
- P→3, Q→2, R→1, S→5

### Method 1: Shortcut, one formula each
1. Hydrogen-like levels scale as $Z^2$: (P) → (5).
2. Moseley's law for K-lines uses $(Z - 1)^2$ (one electron screens the nucleus): (Q) → (1).
3. The Coulomb term of the semi-empirical mass formula is $a_cZ(Z - 1)/A^{1/3}$: (R) → (2).
4. Binding energy per nucleon is nearly flat at about 8 to 8.8 MeV for $A$ from 30 to 170: (S) → (4). **Answer (c).** (The continuous X-ray cut-off is set by the tube voltage, but only option (c) is consistent overall.)

### Sources
- [Lesson: Hydrogen atom](/lessons/hydrogen-atom)
- [Moseley's law](https://en.wikipedia.org/wiki/Moseley%27s_law)
- [Semi-empirical mass formula](https://en.wikipedia.org/wiki/Semi-empirical_mass_formula)

## C1 | mcq | p-block chemistry · thermal decomposition of ammonium salts | a | m=3 neg=1 part=Chemistry
Heating $\mathrm{NH_4NO_2}$ at 60–70 °C gives a nitrogen compound X, and heating $\mathrm{NH_4NO_3}$ at 200–250 °C gives Y. What are X and Y?
- $\mathrm{N_2}$ and $\mathrm{N_2O}$
- $\mathrm{NH_3}$ and $\mathrm{NO_2}$
- NO and $\mathrm{N_2O}$
- $\mathrm{N_2}$ and $\mathrm{NH_3}$

### Method 1: Shortcut, internal redox in the cation–anion pair
1. $\mathrm{NH_4NO_2 \to N_2 + 2H_2O}$: nitrogen goes from $-3$ and $+3$ to 0.
2. $\mathrm{NH_4NO_3 \to N_2O + 2H_2O}$: nitrogen goes from $-3$ and $+5$ to $+1$ (laughing gas, made this way industrially). **Answer (a).**
3. $\mathrm{NH_3}$ comes from ammonium salts of non-oxidising acids (like $\mathrm{NH_4Cl}$), not from these; NO and $\mathrm{NO_2}$ are not the products at these temperatures.

### Sources
- [Lesson: Periodic table and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [Nitrous oxide (production)](https://en.wikipedia.org/wiki/Nitrous_oxide#Production)

## C2 | mcq | Coordination chemistry · spectrochemical series | a | m=3 neg=1 part=Chemistry
Arrange by increasing wavelength of the UV–visible absorption maximum: $\mathrm{[Co(CN)_6]^{3-}}$, $\mathrm{[Co(NH_3)_6]^{3+}}$, $\mathrm{[Co(NH_3)_5(H_2O)]^{3+}}$, $\mathrm{[Co(NH_3)_5Cl]^{2+}}$.
- $\mathrm{[Co(CN)_6]^{3-} < [Co(NH_3)_6]^{3+} < [Co(NH_3)_5(H_2O)]^{3+} < [Co(NH_3)_5Cl]^{2+}}$
- $\mathrm{[Co(NH_3)_5Cl]^{2+} < [Co(NH_3)_5(H_2O)]^{3+} < [Co(NH_3)_6]^{3+} < [Co(CN)_6]^{3-}}$
- $\mathrm{[Co(CN)_6]^{3-} < [Co(NH_3)_5Cl]^{2+} < [Co(NH_3)_5(H_2O)]^{3+} < [Co(NH_3)_6]^{3+}}$
- $\mathrm{[Co(NH_3)_6]^{3+} < [Co(CN)_6]^{3-} < [Co(NH_3)_5Cl]^{2+} < [Co(NH_3)_5(H_2O)]^{3+}}$

### Method 1: Shortcut, bigger splitting means shorter wavelength
1. All are Co(III), $d^6$. The splitting $\Delta_o$ follows the ligands: $\mathrm{CN^- > NH_3 > H_2O > Cl^-}$.
2. Replacing one $\mathrm{NH_3}$ by $\mathrm{H_2O}$ lowers $\Delta_o$ a little; replacing it by $\mathrm{Cl^-}$ lowers it more.
3. $\lambda \propto 1/\Delta_o$, so the order of increasing $\lambda$ is cyanide, hexaammine, aqua-pentaammine, chloro-pentaammine. **Answer (a).** (b) is the reverse (decreasing $\lambda$); (c) and (d) misplace the chloro and hexaammine complexes.

### Sources
- [Lesson: Periodic table and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [Spectrochemical series](https://en.wikipedia.org/wiki/Spectrochemical_series)

## C3 | mcq | Redox chemistry · permanganate in neutral medium | b | m=3 neg=1 part=Chemistry
Permanganate reacts with iodide in neutral aqueous solution. One of the products is
- $\mathrm{I_2}$
- $\mathrm{IO_3^-}$
- $\mathrm{IO_4^-}$
- $\mathrm{IO_2^-}$

### Method 1: Shortcut, a known textbook equation
1. In neutral or faintly alkaline solution, $\mathrm{2MnO_4^- + I^- + H_2O \to 2MnO_2 + IO_3^- + 2OH^-}$: Mn goes $+7 \to +4$, I goes $-1 \to +5$.
2. **Answer (b).** In acid solution the product would be $\mathrm{I_2}$ (option a); periodate and $\mathrm{IO_2^-}$ are not formed.

### Sources
- [Permanganate](https://en.wikipedia.org/wiki/Permanganate)
- [Potassium permanganate](https://en.wikipedia.org/wiki/Potassium_permanganate)

## C4 | mcq | Organic chemistry · acidity and aromatic anions | b | m=3 neg=1 part=Chemistry
Which marked hydrogen is the most acidic? Each structure is a five-membered ring with exocyclic double bonds. (A) a fulvene (ring with an exocyclic $=\mathrm{CH_2}$ and two ring C=C) carrying an isopropyl group on a ring carbon two places from the exocyclic carbon; H is the isopropyl C–H. (B) a ring with two ring C=C whose exocyclic double bond goes to $=\mathrm{C(CH_3)CH_3}$ (an isopropylidene) and a methyl on the ring; H is on a methyl of the exocyclic carbon. (C) a fulvene with an isopropyl next to the exocyclic carbon; H is the isopropyl C–H. (D) a ring with one ring C=C, an exocyclic $=\mathrm{CH_2}$, a ring $\mathrm{CH_2}$ and an exocyclic $=\mathrm{C(CH_3)CH_3}$ on another ring carbon; H is on a methyl of that group.
- structure (A)
- structure (B)
- structure (C)
- structure (D)

### Method 1: Shortcut, look for a cyclopentadienyl anion
1. Removing H from a methyl attached to the exocyclic carbon of a fulvene gives a carbanion conjugated with the exocyclic C=C. Pushing those electrons into the ring puts a lone pair on the ring carbon: the ring now has two C=C and one carbanion, the aromatic 6π cyclopentadienide. That is structure (B).
2. In (A) and (C) the carbanion forms on the isopropyl carbon attached to a ring carbon; delocalising it moves charge around the ring and onto the exocyclic $\mathrm{CH_2}$, but the ring keeps an exocyclic double bond, so it never becomes aromatic. The tertiary carbanion is also less stable.
3. In (D) the ring has an $sp^3$ $\mathrm{CH_2}$, so no aromatic anion can form at all.
4. **Answer (b).**

### Sources
- [Lesson: Organic chemistry basics](/lessons/organic-chemistry-basics)
- [Cyclopentadienyl anion](https://en.wikipedia.org/wiki/Cyclopentadienyl_anion)

## C5 | msq | Chemical bonding · molecular orbital theory | b;c | m=4 neg=2 part=Chemistry
For homonuclear diatomic molecules, which statements about MO energy levels are incorrect?
- the bond order of $\mathrm{Ne_2}$ is zero
- the HOMO of $\mathrm{F_2}$ is of $\sigma$ type
- the bond energy of $\mathrm{O_2^+}$ is smaller than that of $\mathrm{O_2}$
- the bond length of $\mathrm{Li_2}$ is larger than that of $\mathrm{B_2}$

### Method 1: Shortcut, fill the MO diagram
1. $\mathrm{Ne_2}$: 8 bonding and 8 antibonding valence electrons, bond order 0. (a) is correct.
2. $\mathrm{F_2}$: the last electrons sit in $\pi^*_{2p}$, so its HOMO is $\pi$-type. (b) is incorrect.
3. $\mathrm{O_2^+}$ (bond order 2.5) has a stronger bond than $\mathrm{O_2}$ (2), so (c) is incorrect.
4. $\mathrm{Li_2}$ (about 267 pm, bond order 1 with diffuse 2s) is longer than $\mathrm{B_2}$ (about 159 pm). (d) is correct. **Answer (b), (c)** (the incorrect ones).

### Sources
- [Lesson: Chemical bonding](/lessons/chemical-bonding)
- [Molecular orbital diagram](https://en.wikipedia.org/wiki/Molecular_orbital_diagram)

## C6 | msq | f-block chemistry · magnetism of lanthanide ions | a;b | m=4 neg=2 part=Chemistry
Which pairs consist of two diamagnetic ions?
- $\mathrm{La^{3+}, Ce^{4+}}$
- $\mathrm{Yb^{2+}, Lu^{3+}}$
- $\mathrm{La^{2+}, Ce^{3+}}$
- $\mathrm{Yb^{3+}, Lu^{2+}}$

### Method 1: Shortcut, empty or full 4f
1. $\mathrm{La^{3+}}$ and $\mathrm{Ce^{4+}}$ are $[\mathrm{Xe}]4f^0$: no unpaired electrons. (a) true.
2. $\mathrm{Yb^{2+}}$ and $\mathrm{Lu^{3+}}$ are $[\mathrm{Xe}]4f^{14}$: diamagnetic. (b) true.
3. $\mathrm{La^{2+}}$ ($5d^1$), $\mathrm{Ce^{3+}}$ ($4f^1$), $\mathrm{Yb^{3+}}$ ($4f^{13}$) and $\mathrm{Lu^{2+}}$ ($4f^{14}$ plus one more electron) each have one unpaired electron. **Answer (a), (b).**

### Sources
- [Lesson: Periodic table and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [Lanthanide (electronic structure)](https://en.wikipedia.org/wiki/Lanthanide)

## C7 | msq | Organic chemistry · alkyl halides | b | m=4 neg=2 part=Chemistry
Cyclohexene with HBr gives P; P by the Finkelstein reaction gives Q, and P by the Swarts reaction gives R. X is the halogen in each (different in P, Q, R). Which are correct?
- C–X bond length: Q > R > P
- C–X bond enthalpy: R > P > Q
- $\mathrm{S_N2}$ reactivity: P > R > Q
- $\mathrm{p}K_a$ of the conjugate acids of the leaving groups: R > Q > P

### Method 1: Shortcut, name the halides first
1. P is bromocyclohexane, Q (NaI in acetone) is iodocyclohexane, R (a metal fluoride such as AgF) is fluorocyclohexane.
2. Bond length C–I > C–Br > C–F, i.e. Q > P > R: (a) false. Bond enthalpy C–F > C–Br > C–I, i.e. R > P > Q: (b) true.
3. $\mathrm{S_N2}$: iodide leaves best, fluoride worst: Q > P > R. (c) false.
4. Acids: HF ($\mathrm{p}K_a \approx 3.2$), HBr ($\approx -9$), HI ($\approx -10$): R > P > Q, not R > Q > P. (d) false. **Answer (b).**

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Finkelstein reaction](https://en.wikipedia.org/wiki/Finkelstein_reaction)

## C8 | num | Electrochemistry · Faraday's law | 100 | m=4 part=Chemistry
In a cell, dichromate in acid is reduced to $\mathrm{Cr^{3+}}$. What current (A) for 48.25 minutes produces 1 mol of $\mathrm{Cr^{3+}}$? (1 F = 96500 C/mol.)

### Method 1: Shortcut, three electrons per chromium
1. Cr goes from $+6$ to $+3$: 3 mol electrons per mol $\mathrm{Cr^{3+}}$, i.e. $3\times96500 = 289500$ C.
2. Time $= 48.25\times60 = 2895$ s.
3. $I = 289500/2895 = $ **100** A.

### Check it by computer
```python
print(3*96500/(48.25*60))  # 100.0
```

### Sources
- [Lesson: Chemical kinetics and electrochemistry](/lessons/chemical-kinetics-and-electrochemistry)
- [Faraday's laws of electrolysis](https://en.wikipedia.org/wiki/Faraday%27s_laws_of_electrolysis)

## C9 | num | Ionic equilibrium · very weak acids | 2.2..2.3 | m=4 part=Chemistry
At 25 °C a $1.00\times10^{-3}$ M solution of a weak monobasic acid ($K_a = 4.00\times10^{-11}$) has $[\mathrm{H^+}] = X\times10^{-7}$ M. With $K_w = 1.00\times10^{-14}$, find $X$.

### Method 1: Shortcut, the acid is so weak that water counts
1. $\sqrt{K_aC} = \sqrt{4\times10^{-14}} = 2\times10^{-7}$ M, comparable to the $10^{-7}$ M from water, so water cannot be ignored.
2. The acid stays almost undissociated, $[\mathrm{HA}] \approx C$. Charge balance $[\mathrm{H^+}] = [\mathrm{A^-}] + [\mathrm{OH^-}]$ gives $[\mathrm{H^+}]^2 = K_aC + K_w = 5\times10^{-14}$.
3. $[\mathrm{H^+}] = \sqrt5\times10^{-7} = 2.236\times10^{-7}$ M, so $X \approx $ **2.24**.
4. Ignoring water gives 2.0, outside the key's range.

### Check it by computer
```python
from scipy.optimize import brentq
Ka, C, Kw = 4e-11, 1e-3, 1e-14
h = brentq(lambda h: h - Ka*C/(Ka + h) - Kw/h, 1e-9, 1e-5)   # exact charge balance
print(h/1e-7)  # about 2.236
```

### Sources
- [Lesson: Chemical thermodynamics and equilibrium](/lessons/chemical-thermodynamics-and-equilibrium)
- [Acid dissociation constant](https://en.wikipedia.org/wiki/Acid_dissociation_constant)

## C10 | num | Gaseous state · van der Waals cubic | -7.2..-7 | m=4 part=Chemistry
Writing the van der Waals equation as a cubic in $V_m$, find the ratio (in mol dm⁻³) of the coefficient of $V_m^2$ to the coefficient of $V_m$, for $a = 6.0$ dm⁶ atm mol⁻², $b = 0.060$ dm³ mol⁻¹, $T = 300$ K, $p = 300$ atm and $R = 0.082$ dm³ atm K⁻¹ mol⁻¹.

### Method 1: Shortcut, expand once
1. $\left(p + \dfrac a{V_m^2}\right)(V_m - b) = RT$ multiplied by $V_m^2$: $pV_m^3 - (pb + RT)V_m^2 + aV_m - ab = 0$.
2. Ratio $= \dfrac{-(pb + RT)}{a} = -\dfrac{300\times0.060 + 0.082\times300}{6.0} = -\dfrac{18 + 24.6}{6} = $ **−7.1**.
3. Dividing the whole cubic by $p$ first does not change the ratio.

### Check it by computer
```python
import sympy as sp
V = sp.symbols('V'); p, a, b, R, T = 300, 6.0, 0.060, 0.082, 300
cubic = sp.Poly(sp.expand((p + a/V**2)*(V - b)*V**2 - R*T*V**2), V)
c = cubic.all_coeffs(); print(c[1]/c[2])  # -7.1
```

### Sources
- [Lesson: Mole concept and stoichiometry](/lessons/mole-concept-and-stoichiometry)
- [Van der Waals equation](https://en.wikipedia.org/wiki/Van_der_Waals_equation)

## C11 | num | Thermodynamics · work of expansion | -29.95..-29.8 | m=4 part=Chemistry note="The final key accepts −29.95 to −29.8 or 29.8 to 29.95."
144 g of water is electrolysed completely at constant pressure and 300 K. Treating the gases as ideal ($R = 8.3$ J K⁻¹ mol⁻¹, H = 1, O = 16), find the expansion work in kJ.

### Method 1: Shortcut, $w = -\Delta n_g RT$
1. 144 g is 8 mol of water. $\mathrm{2H_2O(l) \to 2H_2(g) + O_2(g)}$ gives 8 mol $\mathrm{H_2}$ and 4 mol $\mathrm{O_2}$: $\Delta n_g = 12$.
2. $w = -p\Delta V = -\Delta n_gRT = -12\times8.3\times300 = -29880$ J.
3. **−29.88** kJ (work done by the system on the surroundings). The key also accepts the magnitude, $+29.88$, for those who quote work done by the gas.

### Check it by computer
```python
print(-(144/18)*1.5*8.3*300/1000)  # -29.88
```

### Sources
- [Lesson: Thermodynamics laws](/lessons/thermodynamics-laws)
- [Work (thermodynamics)](https://en.wikipedia.org/wiki/Work_(thermodynamics))

## C12 | num | Polymers · nylon 6,6 and the Dumas method | 280 | m=4 part=Chemistry
The monomer X used for nylon 6,6 gives a positive carbylamine test. If 10 mol of X is analysed by the Dumas method, how many grams of nitrogen gas are evolved? (N = 14.)

### Method 1: Shortcut, X is the diamine
1. Nylon 6,6 is made from hexamethylenediamine and adipic acid; only the amine (a primary amine) gives the carbylamine test. X is $\mathrm{H_2N(CH_2)_6NH_2}$.
2. Each molecule has 2 N atoms, so 10 mol X gives 10 mol $\mathrm{N_2}$ in the Dumas method.
3. Mass $= 10\times28 = $ **280** g.

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Nylon 66](https://en.wikipedia.org/wiki/Nylon_66)

## C13 | num | Organic chemistry · multistep synthesis with yields | 175 | m=4 part=Chemistry
Start with 16 mol of X, 2-(2-bromophenyl)-1,3-dioxolane (the cyclic acetal of 2-bromobenzaldehyde). Steps (yield in brackets): (i) Na, dry ether, (ii) $\mathrm{H_3O^+}$ gives P, molar mass 210 (100%); P with (i) NaOH, heat, (ii) $\mathrm{H_3O^+}$ gives Q (50%); Q with (i) NaOH, CaO, (ii) heat gives R (50%); R with $\mathrm{PBr_3}$ in ether gives T (50%); T with R and NaH in ether gives S (50%). (H = 1, C = 12, O = 16, Br = 80.) Find the mass of S in grams.

### Method 1: Shortcut, name each product, then count moles
1. Wurtz coupling joins two aryl rings, and acid removes the acetals: P is biphenyl-2,2'-dicarbaldehyde, $\mathrm{C_{14}H_{10}O_2}$ = 210 (matches). 16 mol X give **8 mol** P.
2. Hot NaOH: intramolecular Cannizzaro, one CHO becomes $\mathrm{CH_2OH}$, the other COOH. Q is 2'-(hydroxymethyl)biphenyl-2-carboxylic acid: 4 mol.
3. Soda lime removes $\mathrm{CO_2}$: R is (biphenyl-2-yl)methanol, $\mathrm{C_{13}H_{12}O}$: 2 mol.
4. $\mathrm{PBr_3}$ turns R into the bromide T: 50% of 2 mol is 1 mol. Williamson ether synthesis (R's alkoxide on T) gives S, bis(biphenyl-2-ylmethyl) ether, $\mathrm{C_{26}H_{22}O}$ = 350: 50% of 1 mol (T is limiting) is 0.5 mol.
5. Mass of S $= 0.5\times350 = $ **175** g.

### Check it by computer
```python
M = lambda C, H, O: 12*C + H + 16*O
print(M(14,10,2), 16/2*1.0*0.5*0.5*0.5*0.5*M(26,22,1))  # 210 175.0
```

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Cannizzaro reaction](https://en.wikipedia.org/wiki/Cannizzaro_reaction)
- [Williamson ether synthesis](https://en.wikipedia.org/wiki/Williamson_ether_synthesis)

## C14 | mcq | Inorganic chemistry · qualitative analysis groups | a | m=4 neg=1 part=Chemistry
Match the group reagent with the ion it precipitates: (P) $\mathrm{H_2S}$ with $\mathrm{NH_4OH}$; (Q) $\mathrm{(NH_4)_2CO_3}$ with $\mathrm{NH_4OH}$; (R) $\mathrm{NH_4OH}$ with $\mathrm{NH_4Cl}$; (S) $\mathrm{H_2S}$ with dilute HCl. List-II: (1) $\mathrm{Cu^{2+}}$, (2) $\mathrm{Al^{3+}}$, (3) $\mathrm{Mn^{2+}}$, (4) $\mathrm{Ba^{2+}}$, (5) $\mathrm{Mg^{2+}}$.
- P→3, Q→4, R→2, S→1
- P→4, Q→2, R→3, S→1
- P→3, Q→4, R→1, S→5
- P→5, Q→3, R→2, S→4

### Method 1: Shortcut, recall the group table
1. Group II ($\mathrm{H_2S}$ in acid, low sulfide): CuS. (S) → (1).
2. Group III ($\mathrm{NH_4OH}$ with $\mathrm{NH_4Cl}$): $\mathrm{Al(OH)_3}$. (R) → (2).
3. Group IV ($\mathrm{H_2S}$ in ammonia, high sulfide): MnS. (P) → (3).
4. Group V (ammonium carbonate): $\mathrm{BaCO_3}$. (Q) → (4). $\mathrm{Mg^{2+}}$ is group VI and is left over. **Answer (a).**

### Sources
- [Qualitative inorganic analysis](https://en.wikipedia.org/wiki/Qualitative_inorganic_analysis)
- [Lesson: Periodic table and coordination compounds](/lessons/periodic-table-and-coordination-compounds)

## C15 | mcq | Organic chemistry · named reactions | b | m=4 neg=1 part=Chemistry
The products of the List-II sequences are the starting materials for the List-I named reactions: (P) Stephen, (Q) Sandmeyer, (R) Hofmann bromamide degradation, (S) Cannizzaro. List-II: (1) toluene, $\mathrm{CrO_2Cl_2/CS_2}$ then $\mathrm{H_3O^+}$; (2) benzoic acid, $\mathrm{PCl_5}$, then $\mathrm{NH_3}$, then $\mathrm{P_4O_{10}}$ with heat; (3) nitrobenzene, Fe/HCl, then $\mathrm{NaNO_2}$/HCl at 273–278 K; (4) toluene, $\mathrm{Cl_2}$/light then water, Tollens' reagent, $\mathrm{SO_2Cl_2}$, then $\mathrm{NH_3}$; (5) aniline, acetic anhydride/pyridine, then $\mathrm{HNO_3/H_2SO_4}$ at 288 K, then aqueous NaOH.
- P→2, Q→4, R→1, S→3
- P→2, Q→3, R→4, S→1
- P→5, Q→3, R→4, S→2
- P→5, Q→4, R→2, S→1

### Method 1: Shortcut, name each product
1. (1) Étard reaction: benzaldehyde, which has no α-H: Cannizzaro. (S) → (1).
2. (2) Benzoyl chloride, benzamide, then dehydration to benzonitrile: Stephen reduction starts from a nitrile. (P) → (2).
3. (3) Aniline, then benzenediazonium chloride: Sandmeyer. (Q) → (3).
4. (4) Benzal chloride hydrolysed to benzaldehyde, oxidised to benzoic acid, then benzoyl chloride and benzamide: Hofmann bromamide. (R) → (4). (5) gives 4-nitroaniline, unused. **Answer (b).**

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Stephen aldehyde synthesis](https://en.wikipedia.org/wiki/Stephen_aldehyde_synthesis)

## C16 | mcq | Organic chemistry · tests for functional groups | b | m=4 neg=1 part=Chemistry
Match the compounds with the observations. (P) the methyl ester of a dipeptide, (4-hydroxyphenyl)glycyl-glycine: a free $\mathrm{NH_2}$ on the α-carbon and a phenolic OH. (Q) the methyl ester of N-acetyl-phenylglycyl-valine: no free amino group and no phenol. (R) anilinium chloride, $\mathrm{C_6H_5NH_3^+Cl^-}$. (S) (2,4,6-trimethylphenyl)hydrazine, $\mathrm{ArNHNH_2}$. List-II: (1) with a phenyldiazonium salt gives a yellow dye; (2) gives purple with ninhydrin and violet with $\mathrm{FeCl_3}$; (3) with glucose gives the hydrazone; (4) its Lassaigne extract with dilute HCl and $\mathrm{FeCl_3}$ gives blood-red colour; (5) after complete hydrolysis gives the ninhydrin test but not the phthalein dye test.
- P→1, Q→5, R→4, S→2
- P→2, Q→5, R→1, S→3
- P→5, Q→2, R→1, S→4
- P→2, Q→1, R→5, S→3

### Method 1: Shortcut, match functional groups to tests
1. (P) has a free α-amino group (ninhydrin, purple) and a phenol ($\mathrm{FeCl_3}$, violet): (2).
2. (Q) is fully protected, so it needs hydrolysis to release amino acids for ninhydrin; with no phenol it fails the phthalein test: (5).
3. (R) releases aniline, which couples with benzenediazonium to give a yellow azo dye (aminoazobenzene): (1).
4. (S) is an aryl hydrazine, which condenses with the aldehyde group of glucose to a hydrazone: (3). Entry (4) needs both N and S (thiocyanate) and fits none. **Answer (b).**

### Sources
- [Lesson: Organic chemistry basics](/lessons/organic-chemistry-basics)
- [Ninhydrin](https://en.wikipedia.org/wiki/Ninhydrin)

