---
id: jee-advanced-2026-p2
exam: iit-jee
year: 2026
subject: Physics, Chemistry and Mathematics
title: JEE Advanced 2026, Paper 2
paper: https://jeeadv.ac.in/documents/p2_english.pdf
source: official
status: verified
key: Every answer was checked against the final answer key for Paper 2 published by the organising institute at https://jeeadv.ac.in/documents/p2_solutions_final.pdf (see the notes on the questions where the key accepts more than one answer).
marking: Three parts (Mathematics, Physics, Chemistry) of 18 questions and 60 marks each, 180 in all. In each part, Section 1 (Q1 to Q4) is single correct, +3 right, 0 blank, −1 wrong. Section 2 (Q5 to Q9) is one or more correct, +4 only if all the correct options and nothing else are chosen; +3 if all four options are correct and exactly three are chosen; +2 if three or more are correct and exactly two correct ones are chosen; +1 if two or more are correct and exactly one correct one is chosen; 0 blank; −1 otherwise. Section 3 (Q10 to Q14) asks for a number, +4 if it matches the key, 0 otherwise. Section 4 (Q15 to Q18) has two paragraphs with two numerical questions each, +2 if right, 0 otherwise; no negative marks in Sections 3 and 4.
notes: Questions are restated in our own words with their exact data; open the official paper for the exact wording, figures and chemical structures. The paper prints Mathematics first, then Physics, then Chemistry; we number them M1 to M18, P1 to P18 and C1 to C18 in that order. Figures are described in words or redrawn.
---

## M1 | mcq | Vectors · dot and cross products | c | m=3 neg=1 part=Maths
Points $P$, $Q$, $R$ have position vectors $\vec a$, $\vec b$, $\vec a + \vec b$ from the origin $O$. Given $|\vec a + \vec b| = \sqrt{21}$, $|\vec a - \vec b| = 3$ and $\vec a \perp (\vec a - \vec b)$, find the area of triangle $OPR$.
- $\sqrt3$
- $\dfrac{\sqrt3}{2}$
- $\dfrac{3\sqrt3}{2}$
- $\dfrac32$

### Method 1: Shortcut, get $|\vec a|^2$, $|\vec b|^2$, $\vec a\cdot\vec b$ first
1. Square the two lengths: $|\vec a|^2 + |\vec b|^2 + 2\vec a\cdot\vec b = 21$ and $|\vec a|^2 + |\vec b|^2 - 2\vec a\cdot\vec b = 9$. So $\vec a\cdot\vec b = 3$ and $|\vec a|^2 + |\vec b|^2 = 15$.
2. $\vec a\cdot(\vec a - \vec b) = 0$ gives $|\vec a|^2 = \vec a\cdot\vec b = 3$, so $|\vec b|^2 = 12$.
3. Area $OPR = \tfrac12|\vec a\times(\vec a + \vec b)| = \tfrac12|\vec a\times\vec b| = \tfrac12\sqrt{|\vec a|^2|\vec b|^2 - (\vec a\cdot\vec b)^2} = \tfrac12\sqrt{36 - 9} = \tfrac{3\sqrt3}{2}$. **Answer (c).**
4. (a) is $\tfrac12\sqrt{12}$, from forgetting to subtract $(\vec a\cdot\vec b)^2$ properly; (b) and (d) are slips in the factor $\tfrac12$.

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Cross product](https://en.wikipedia.org/wiki/Cross_product)

## M2 | mcq | Coordinate geometry · parabola tangents | c | m=3 neg=1 part=Maths
$T$ is the tangent to $y^2 = 16x$ at $(64, 32)$. $L$ is the tangent at another point $(x_1, y_1)$ of the parabola, and $L \perp T$. Find the distance from $(x_1, y_1)$ to the focus.
- $\dfrac{15}4$
- $4$
- $\dfrac{17}4$
- $5$

### Method 1: Shortcut, parameters multiply to $-1$
1. Write points as $(4t^2, 8t)$ (here $a = 4$). $(64, 32)$ has $t = 4$.
2. The tangent at $t$ has slope $1/t$, so perpendicular tangents need $t_1t_2 = -1$: $t_2 = -\tfrac14$, the point $(\tfrac14, -2)$.
3. Focal distance $= x + a = \tfrac14 + 4 = \tfrac{17}{4}$. **Answer (c).**
4. (b) is the bare value of $a$; (a) uses $a - x$; (d) is a wrong point.

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Parabola](https://en.wikipedia.org/wiki/Parabola)

## M3 | mcq | Differential equations · separable | b | m=3 neg=1 part=Maths
$y : \mathbb R \to (0, \infty)$ solves $\dfrac{dy}{dx} = \dfrac{e^{5x}y^3 + y^3}{e^x + e^xy^4}$ with $y(0) = \tfrac1{\sqrt2}$. Find $y(\ln 2)$.
- $\sqrt{\dfrac{5 + \sqrt{35}}{2}}$
- $\sqrt{\dfrac{7 + \sqrt{53}}{2}}$
- $\dfrac{7 + \sqrt{53}}{2}$
- $\dfrac{5 + \sqrt{35}}{2}$

### Method 1: Shortcut, factor and separate
1. $\dfrac{dy}{dx} = \dfrac{y^3(e^{5x} + 1)}{e^x(1 + y^4)}$, so $\left(y^{-3} + y\right)dy = \left(e^{4x} + e^{-x}\right)dx$.
2. Integrate: $-\dfrac{1}{2y^2} + \dfrac{y^2}{2} = \dfrac{e^{4x}}{4} - e^{-x} + C$. At $x = 0$, $y^2 = \tfrac12$: $-1 + \tfrac14 = \tfrac14 - 1 + C$, so $C = 0$.
3. At $x = \ln2$: right side $= 4 - \tfrac12 = \tfrac72$. With $u = y^2$: $u - \tfrac1u = 7$, $u = \dfrac{7 + \sqrt{53}}{2}$.
4. $y = \sqrt{\dfrac{7 + \sqrt{53}}{2}}$. **Answer (b).** (c) is $y^2$, a common last-step slip.

### Check it by computer
```python
from scipy.integrate import solve_ivp
import math
s = solve_ivp(lambda x, y: (math.exp(5*x)*y**3 + y**3)/(math.exp(x)*(1 + y**4)), [0, math.log(2)], [2**-0.5], rtol=1e-10)
print(s.y[0, -1], math.sqrt((7 + 53**0.5)/2))
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Separation of variables](https://en.wikipedia.org/wiki/Separation_of_variables)

## M4 | mcq | Definite integrals · reflection property | b | m=3 neg=1 part=Maths
Evaluate $\displaystyle\int_0^2 \frac{dx}{3^x + 3}$.
- $\tfrac12$
- $\tfrac13$
- $\dfrac{\ln3}{3}$
- $\dfrac{\ln3}{2}$

### Method 1: Shortcut, pair $x$ with $2 - x$
1. $\dfrac{1}{3^{2-x} + 3} = \dfrac{3^x}{9 + 3\cdot3^x} = \dfrac{3^x}{3(3 + 3^x)}$.
2. Adding to the original integrand: $\dfrac{1}{3^x + 3} + \dfrac{3^x}{3(3^x + 3)} = \dfrac{3 + 3^x}{3(3^x + 3)} = \dfrac13$.
3. So $2I = \int_0^2\tfrac13\,dx = \tfrac23$ and $I = \tfrac13$. **Answer (b).**

### Method 2: Direct antiderivative
1. $\dfrac1{3^x + 3} = \dfrac13\left(1 - \dfrac{3^x}{3^x + 3}\right)$, whose antiderivative is $\dfrac13\left(x - \dfrac{\ln(3^x + 3)}{\ln3}\right)$.
2. From 0 to 2: $\dfrac13\left(2 - \dfrac{\ln12 - \ln4}{\ln3}\right) = \dfrac13(2 - 1) = \dfrac13$.

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [NCERT Mathematics Class 12, Integrals](https://ncert.nic.in/textbook.php?lemh2=1-6)

## M5 | msq | Polynomials · Rodrigues formula | a;b;c | m=4 neg=1 part=Maths
$f(x) = \dfrac{d^{10}}{dx^{10}}\left[(x^2 - 1)^{10}\right]$. Which are true?
- the coefficient of $x^8$ is $(-10)\dfrac{18!}{8!}$
- $f(1) + f(-1) = 10!\cdot2^{11}$
- $f$ has degree 10
- the constant term is $-\dfrac{10!}{5!}$

### Method 1: Shortcut, expand and differentiate term by term
1. $(x^2 - 1)^{10} = \sum_k \binom{10}{k}(-1)^k x^{20 - 2k}$; ten derivatives turn $x^m$ into $\dfrac{m!}{(m - 10)!}x^{m - 10}$ (and kill $m < 10$).
2. $x^8$ comes from $m = 18$ ($k = 1$): $-10\cdot\dfrac{18!}{8!}$: (a) true. The top term $x^{20}$ gives $x^{10}$: degree 10, (c) true.
3. The constant comes from $m = 10$ ($k = 5$): $-\binom{10}{5}10! = -252\cdot10!$, not $-10!/5!$: (d) false.
4. $f = 2^{10}10!\,P_{10}(x)$ (Rodrigues) and the Legendre polynomial has $P_{10}(\pm1) = 1$, so $f(1) + f(-1) = 2\cdot2^{10}10! = 2^{11}10!$: (b) true. **Answer (a), (b), (c).**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x'); f = sp.expand(sp.diff((x**2 - 1)**10, x, 10))
print(sp.degree(f), f.coeff(x, 8) == -10*sp.factorial(18)/sp.factorial(8), f.subs(x, 1) + f.subs(x, -1) == sp.factorial(10)*2**11, f.coeff(x, 0))
```

### Sources
- [Legendre polynomials (Rodrigues' formula)](https://en.wikipedia.org/wiki/Legendre_polynomials)
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)

## M6 | msq | Quadratic equations · integer roots | a;b;c | m=4 neg=1 part=Maths
$a, b, c$ are positive integers in arithmetic progression and $ax^2 + bx + c = 0$ has only integer roots. Which are true?
- $c - b$ is an integer multiple of $a$
- both roots are odd integers
- if $c = 15$ then $ab = 8$
- if $b = 8$ then $x = 3$ is a root

### Method 1: Shortcut, use $2b = a + c$ with Vieta
1. Let the roots be $r, s$: $r + s = -b/a$, $rs = c/a$. From $2b = a + c$: $-2(r + s) = 1 + rs$, i.e. $(r + 2)(s + 2) = 3$.
2. Both roots are negative (all coefficients positive), so $r + 2 = -1$, $s + 2 = -3$: roots $-3$ and $-5$. Both odd: (b) true.
3. Then $b = 8a$, $c = 15a$: $c - b = 7a$, (a) true. $c = 15$ forces $a = 1$, $b = 8$: $ab = 8$, (c) true.
4. With $b = 8$ the roots are $-3, -5$, not $3$: (d) false. **Answer (a), (b), (c).**

### Check it by computer
```python
import math
sols = set()
for a in range(1, 40):
    for b in range(1, 400):
        c = 2*b - a; D = b*b - 4*a*c
        if c > 0 and D >= 0 and math.isqrt(D)**2 == D and (-b + math.isqrt(D)) % (2*a) == 0 and (-b - math.isqrt(D)) % (2*a) == 0:
            sols.add((b//a, c//a, b % a, c % a))
print(sols)   # {(8, 15, 0, 0)}: always (a, 8a, 15a)
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Vieta's formulas](https://en.wikipedia.org/wiki/Vieta%27s_formulas)

## M7 | msq | 3D geometry · feet of perpendiculars, orthocentre | a;d | m=4 neg=1 part=Maths
$L$ is the line through $P(1, 2, -1)$ and $Q(2, 3, 1)$. $S$ is the foot of the perpendicular from $R(4, -1, 5)$ to $L$. $T$ is the point of $L$ with $S$ between $P$ and $T$ and $PS : ST = 1 : 2$. Which are true?
- the orthocentre of $PRT$ is $\left(\tfrac{23}5, -4, \tfrac{31}5\right)$
- the orthocentre of $PRT$ is $(4, 3, 5)$
- the area of $PRT$ is $6\sqrt5$
- the area of $PRT$ is $18\sqrt5$

### Method 1: Shortcut, find $S$ and $T$, then use the altitude $RS$
1. Direction $\vec d = (1, 1, 2)$. $\vec{PR} = (3, -3, 6)$, $\vec{PR}\cdot\vec d = 12$, $|\vec d|^2 = 6$, so $S = P + 2\vec d = (3, 4, 3)$ and $T = P + 6\vec d = (7, 8, 11)$.
2. Area $= \tfrac12\,PT\cdot RS = \tfrac12\cdot6\sqrt6\cdot|(1, -5, 2)| = \tfrac12\cdot6\sqrt6\cdot\sqrt{30} = 18\sqrt5$: (d) true, (c) false.
3. The orthocentre $H$ lies on altitude $RS$: $H = R + \lambda(S - R) = (4 - \lambda, -1 + 5\lambda, 5 - 2\lambda)$. It must also satisfy $\vec{PH}\cdot\vec{RT} = 0$ with $\vec{RT} = (3, 9, 6)$: $3(3 - \lambda) + 9(-3 + 5\lambda) + 6(6 - 2\lambda) = 18 + 30\lambda = 0$, $\lambda = -\tfrac35$.
4. $H = \left(\tfrac{23}5, -4, \tfrac{31}5\right)$: (a) true, (b) false. **Answer (a), (d).**

### Check it by computer
```python
import numpy as np
P, R = np.array([1, 2, -1.]), np.array([4, -1, 5.]); d = np.array([1, 1, 2.])
S = P + (R - P)@d/(d@d)*d; T = P + 3*(S - P)
lam = -((R - P)@(T - R))/((S - R)@(T - R)); H = R + lam*(S - R)
print(S, T, H, 0.5*np.linalg.norm(np.cross(R - P, T - P)), 18*5**0.5)
```

### Sources
- [NCERT Mathematics Class 12, Three Dimensional Geometry](https://ncert.nic.in/textbook.php?lemh2=5-5)
- [Altitude (triangle)](https://en.wikipedia.org/wiki/Altitude_(triangle))

## M8 | msq | Differential equations · linear first order | b;d | m=4 neg=1 part=Maths
$y = f(x)$ on $(0, \infty)$ satisfies $x\dfrac{dy}{dx} = y - x^3$ and $f(1) = 0$. Which are true?
- $f$ has a local minimum at $x = \tfrac1{\sqrt3}$
- $f$ has a local maximum at $x = \tfrac1{\sqrt3}$
- $f$ is increasing on $(1, 2)$
- with $g(x) = 4x^3 - 5x^2 + \tfrac32x$, the equation $f(x) = g(x)$ has exactly 2 solutions in $(0, \infty)$

### Method 1: Shortcut, $\left(\dfrac yx\right)' = \dfrac{xy' - y}{x^2} = -x$
1. So $\dfrac yx = -\dfrac{x^2}2 + C$; $f(1) = 0$ gives $C = \tfrac12$. $f(x) = \dfrac{x - x^3}{2}$.
2. $f'(x) = \tfrac12 - \tfrac32x^2$ is zero at $x = 1/\sqrt3$ and $f'' = -3x < 0$: a maximum, (b) true, (a) false.
3. $f' < 0$ for $x > 1/\sqrt3$, so $f$ decreases on $(1, 2)$: (c) false.
4. $f = g$: $\tfrac92x^3 - 5x^2 + x = 0$, i.e. $x\left(\tfrac92x^2 - 5x + 1\right) = 0$. The quadratic has discriminant $25 - 18 = 7 > 0$ and both roots positive: exactly 2 solutions in $(0, \infty)$, (d) true. **Answer (b), (d).**

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Linear differential equation](https://en.wikipedia.org/wiki/Linear_differential_equation)

## M9 | msq | Matrices and complex numbers · Möbius maps | b;d | m=4 neg=1 part=Maths
$S = \begin{pmatrix}0 & -1\\1 & 0\end{pmatrix}$, $T = \begin{pmatrix}1 & 1\\0 & 1\end{pmatrix}$, $ST = \begin{pmatrix}a & b\\c & d\end{pmatrix}$, $H = \{x + iy : y > 0\}$ and $\omega = \tfrac{-1 + i\sqrt3}{2}$. Which are true?
- $\dfrac{b + ia}{d + ic} = i$
- $\dfrac{a\omega + b}{c\omega + d} = \omega$
- if an integer $m > 2$ has $(ST)^2 = (ST)^m$, then $m$ is a multiple of 8
- if $z \in H$ then $\dfrac{az + b}{cz + d} \in H$

### Method 1: Shortcut, compute $ST$ and use $\det = 1$
1. $ST = \begin{pmatrix}0 & -1\\1 & 1\end{pmatrix}$: $a = 0$, $b = -1$, $c = 1$, $d = 1$.
2. (a): $\dfrac{-1}{1 + i} = \dfrac{-1 + i}{2} \ne i$. False.
3. (b): $\dfrac{-1}{\omega + 1} = \dfrac{-1}{-\omega^2} = \omega$ (since $\omega^3 = 1$). True.
4. (c): trace 1, determinant 1, so $(ST)^2 - ST + I = 0$, hence $(ST)^3 = -I$ and $(ST)^6 = I$. $(ST)^m = (ST)^2$ exactly when $m \equiv 2 \pmod 6$: $m = 8, 14, 20, \dots$, and 14 is not a multiple of 8. False.
5. (d): for real $a, b, c, d$, $\operatorname{Im}\dfrac{az + b}{cz + d} = \dfrac{(ad - bc)\operatorname{Im}z}{|cz + d|^2}$ and $ad - bc = 1 > 0$. True. **Answer (b), (d).**

### Check it by computer
```python
import numpy as np
M = np.array([[0, -1], [1, 1]]); w = complex(-0.5, 3**0.5/2)
print((-1)/(1 + 1j), (0*w - 1)/(w + 1), w, [m for m in range(3, 30) if (np.linalg.matrix_power(M, m) == M@M).all()])
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Möbius transformation](https://en.wikipedia.org/wiki/M%C3%B6bius_transformation)

## M10 | num | Functions · counting injections | 1860 | m=4 part=Maths
$A = \{1, \dots, 5\}$, $B = \{1, \dots, 7\}$. $S$ is the set of functions $f : A \to B$ with $f(2) \ne 2$ and $f(4) \ne 4$. $T$ is the set of $f \in S$ for which some $g : B \to \mathbb N$ has $g(f(x)) = 2^x$ for every $x \in A$. Find $|T|$.

### Method 1: Shortcut, the condition on $g$ means $f$ is one-to-one
1. $2^x$ takes different values for different $x$, so $g\circ f$ is one-to-one, which forces $f$ to be one-to-one. Conversely, any one-to-one $f$ allows such a $g$.
2. One-to-one maps $A \to B$: $7\cdot6\cdot5\cdot4\cdot3 = 2520$.
3. Remove $f(2) = 2$: $6\cdot5\cdot4\cdot3 = 360$; the same for $f(4) = 4$; add back both: $5\cdot4\cdot3 = 60$.
4. $2520 - 720 + 60 = $ **1860**.

### Check it by computer
```python
from itertools import permutations
print(sum(1 for p in permutations(range(1, 8), 5) if p[1] != 2 and p[3] != 4))   # 1860
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Inclusion–exclusion principle](https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle)

## M11 | num | Probability · expectation | 99..101 | m=4 part=Maths
6 books are picked at random from 6 different Mathematics and 5 different Physics books. $X = |M - P|$, where $M$, $P$ are the numbers of each kind picked. With $\alpha = E[X]$, find $77\alpha$.

### Method 1: Shortcut, list the cases $M = 1, \dots, 6$
1. $P = 6 - M$, so $X = |2M - 6|$. Total ways $\binom{11}{6} = 462$.
2. $M = 1$: $6\cdot1 = 6$ ways, $X = 4$. $M = 2$: $15\cdot5 = 75$, $X = 2$. $M = 3$: $20\cdot10 = 200$, $X = 0$. $M = 4$: $15\cdot10 = 150$, $X = 2$. $M = 5$: $6\cdot5 = 30$, $X = 4$. $M = 6$: $1$, $X = 6$.
3. $\sum X\cdot\text{ways} = 24 + 150 + 0 + 300 + 120 + 6 = 600$, so $\alpha = \tfrac{600}{462} = \tfrac{100}{77}$.
4. $77\alpha = $ **100**, inside the key's range 99 to 101.

### Check it by computer
```python
from math import comb
print(77*sum(comb(6, m)*comb(5, 6 - m)*abs(2*m - 6) for m in range(1, 7))/comb(11, 6))   # 100.0
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Hypergeometric distribution](https://en.wikipedia.org/wiki/Hypergeometric_distribution)

## M12 | num | Statistics · mean and variance | 44 | m=4 part=Maths
Ten observations have mean 5 and variance 7; the first eight have mean 4 and variance 3.5. If $x_9 < x_{10}$, find $3x_9 + 2x_{10}$.

### Method 1: Shortcut, work with sums and sums of squares
1. All ten: $\sum x = 50$, $\sum x^2 = 10(7 + 25) = 320$. First eight: $\sum x = 32$, $\sum x^2 = 8(3.5 + 16) = 156$.
2. So $x_9 + x_{10} = 18$ and $x_9^2 + x_{10}^2 = 164$, giving $x_9x_{10} = \tfrac{324 - 164}{2} = 80$.
3. The roots of $t^2 - 18t + 80 = 0$ are 8 and 10: $x_9 = 8$, $x_{10} = 10$.
4. $3\cdot8 + 2\cdot10 = $ **44**.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Variance](https://en.wikipedia.org/wiki/Variance)

## M13 | num | Coordinate geometry · ellipse, hyperbola, parabola | 18 | m=4 part=Maths
Ellipse $E: \tfrac{x^2}{18} + \tfrac{y^2}{12} = 1$. Hyperbola $H$ has the same foci as $E$ and eccentricity equal to the reciprocal of $E$'s. $P$, $Q$ are the first-quadrant intersections of $H$ with $\sqrt5\,y = x^2$, and $d = PQ$. If $d^2 = a + b\sqrt5$ with integers $a, b$, find $a - b$.

### Method 1: Shortcut, build $H$, then substitute $x^2 = \sqrt5 y$
1. $E$: $e^2 = 1 - \tfrac{12}{18} = \tfrac13$, foci $(\pm\sqrt6, 0)$. $H$: eccentricity $\sqrt3$, $a_H e_H = \sqrt6$, so $a_H^2 = 2$ and $b_H^2 = 6 - 2 = 4$: $\tfrac{x^2}{2} - \tfrac{y^2}{4} = 1$.
2. Put $x^2 = \sqrt5y$: $\tfrac{\sqrt5y}{2} - \tfrac{y^2}{4} = 1$, i.e. $y^2 - 2\sqrt5y + 4 = 0$, $y = \sqrt5 \pm 1$ (both positive).
3. Then $x^2 = 5 \pm \sqrt5$. $d^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2 = (10 - 2\sqrt{20}) + 4 = 14 - 4\sqrt5$.
4. $a = 14$, $b = -4$, so $a - b = $ **18**.

### Check it by computer
```python
import math
y1, y2 = 5**0.5 - 1, 5**0.5 + 1; x1, x2 = math.sqrt(5**0.5*y1), math.sqrt(5**0.5*y2)
print((x2 - x1)**2 + (y2 - y1)**2, 14 - 4*5**0.5)
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Hyperbola](https://en.wikipedia.org/wiki/Hyperbola)

## M14 | num | Continuity · greatest integer function | 56 | m=4 part=Maths
On $(-3, 3)$, $f(x) = [x^3]\,\ln\!\big(1 + \sin^2(\pi(x - [x]))\big)$ and $g(x) = x^3\sin^2\!\big(\pi\ln(1 + x - [x])\big)$, where $[\cdot]$ is the greatest integer function. $A$, $B$ are the sets of points where $f$, $g$ are discontinuous. Find $|A| + 2|B| - |A\cap B|$.

### Method 1: Shortcut, see which factor is continuous
1. $\sin^2(\pi(x - [x])) = \sin^2(\pi x)$, so the log factor in $f$ is continuous and is zero exactly at integers.
2. $[x^3]$ jumps wherever $x^3$ is an integer from $-26$ to $26$: 53 points. At the 5 integers $-2, \dots, 2$ the log factor is 0, so $f$ stays continuous there. $|A| = 48$.
3. In $g$, as $x$ crosses an integer $n$ from the left, $x - [x]$ goes from near 1 to 0, so $\sin^2(\pi\ln(\cdot))$ jumps from $\sin^2(\pi\ln2) \ne 0$ to 0. $g$ is discontinuous at $n = \pm1, \pm2$ but not at 0 (where $x^3 = 0$). $|B| = 4$.
4. $A$ contains no integers, so $A\cap B = \varnothing$. Answer $48 + 8 - 0 = $ **56**.

### Sources
- [Lesson: Limits, continuity, differentiability](/lessons/limits-continuity-differentiability)
- [Floor and ceiling functions](https://en.wikipedia.org/wiki/Floor_and_ceiling_functions)

## M15 | num | Curves · counting intersections | 11 | m=2 part=Maths
Paragraph for M15 and M16: $C_1: y = e^{-x}$ and $C_2: y = e^{-x}(\sin x + \cos x)$ on $[0, 10\pi]$; $n$ is the number of intersection points and $\alpha_1 < \dots < \alpha_n$ their $x$-coordinates. Find $n$.

### Method 1: Shortcut, cancel $e^{-x}$
1. The curves meet where $\sin x + \cos x = 1$, i.e. $\sqrt2\sin(x + \tfrac\pi4) = 1$, so $x = 2k\pi$ or $x = 2k\pi + \tfrac\pi2$.
2. In $[0, 10\pi]$: $x = 0, 2\pi, \dots, 10\pi$ (6 values) and $x = \tfrac\pi2, \tfrac{5\pi}2, \dots, \tfrac{17\pi}2$ (5 values).
3. $n = $ **11**.

### Sources
- [Lesson: Limits, continuity, differentiability](/lessons/limits-continuity-differentiability)
- [List of trigonometric identities](https://en.wikipedia.org/wiki/List_of_trigonometric_identities)

## M16 | num | Integration · area between curves | 2.4..2.6 | m=2 part=Maths
With the curves of M15, $\beta$ is the area enclosed between $C_1$, $C_2$ and the lines $x = \alpha_1$, $x = \alpha_4$. Find $-\dfrac1\pi\ln\!\big(\beta - 2e^{-\pi/2}\big)$.

### Method 1: Shortcut, $\dfrac{d}{dx}\left(-e^{-x}\cos x\right) = e^{-x}(\sin x + \cos x)$
1. $\alpha_1 = 0$, $\alpha_2 = \tfrac\pi2$, $\alpha_3 = 2\pi$, $\alpha_4 = \tfrac{5\pi}2$. Antiderivative of $C_2 - C_1$: $F(x) = -e^{-x}\cos x + e^{-x}$.
2. $F(0) = 0$, $F(\tfrac\pi2) = e^{-\pi/2}$, $F(2\pi) = 0$, $F(\tfrac{5\pi}2) = e^{-5\pi/2}$.
3. $C_2$ is above on $[0, \tfrac\pi2]$ (area $e^{-\pi/2}$), below on $[\tfrac\pi2, 2\pi]$ (area $e^{-\pi/2}$), above on $[2\pi, \tfrac{5\pi}2]$ (area $e^{-5\pi/2}$). So $\beta = 2e^{-\pi/2} + e^{-5\pi/2}$.
4. $-\tfrac1\pi\ln(e^{-5\pi/2}) = $ **2.5**, inside the key's range 2.4 to 2.6.

### Check it by computer
```python
import math
from scipy.integrate import quad
b = quad(lambda t: abs(math.exp(-t)*(math.sin(t) + math.cos(t) - 1)), 0, 2.5*math.pi, limit=200)[0]
print(-math.log(b - 2*math.exp(-math.pi/2))/math.pi)   # 2.5
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [NCERT Mathematics Class 12, Application of Integrals](https://ncert.nic.in/textbook.php?lemh2=2-6)

## M17 | num | Coordinate geometry · angle between curves | 7.4..7.6 | m=2 part=Maths
Paragraph for M17 and M18: the ellipses $x^2 + 4y^2 = 1$ and $4x^2 + y^2 = 1$. $P$ is their first-quadrant intersection and $\theta$ the acute angle between their tangents at $P$. Find $4\tan\theta$.

### Method 1: Shortcut, slopes from implicit differentiation
1. Subtracting the equations gives $x^2 = y^2$, so $x^2 = y^2 = \tfrac15$ at $P$.
2. Slopes: $-\dfrac{x}{4y} = -\tfrac14$ and $-\dfrac{4x}{y} = -4$.
3. $\tan\theta = \left|\dfrac{-\tfrac14 + 4}{1 + 1}\right| = \dfrac{15}{8}$, so $4\tan\theta = $ **7.5**.

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Ellipse](https://en.wikipedia.org/wiki/Ellipse)

## M18 | num | Integration · common area of two ellipses | 0.74..0.76 | m=2 part=Maths
With the ellipses of M17, $\alpha$ is the area common to both. Find $\cot\alpha$.

### Method 1: Shortcut, use the eccentric angle
1. By symmetry, take one eighth: in the first quadrant the region splits along $y = x$. Below $y = x$ the boundary is the narrower ellipse $4x^2 + y^2 = 1$, written $x = \tfrac12\cos t$, $y = \sin t$; it runs from the $x$-axis ($t = 0$) to $P$, where $\tfrac12\cos t = \sin t$, i.e. $\tan t = \tfrac12$.
2. The area swept from the centre along an ellipse is $\tfrac12 ab\,\Delta t$, here $\tfrac12\cdot\tfrac12\cdot1\cdot\tan^{-1}\tfrac12 = \tfrac14\tan^{-1}\tfrac12$.
3. Eight such pieces: $\alpha = 2\tan^{-1}\tfrac12$. Then $\tan\alpha = \dfrac{2\cdot\tfrac12}{1 - \tfrac14} = \dfrac43$.
4. $\cot\alpha = $ **0.75**, inside the key's range 0.74 to 0.76.

### Check it by computer
```python
import math
from scipy.integrate import quad
g = lambda X: min(math.sqrt(max(0, (1 - X*X)/4)), math.sqrt(max(0, 1 - 4*X*X)))
A = 4*quad(g, 0, 0.5, points=[5**-0.5])[0]
print(A, 2*math.atan(0.5), 1/math.tan(A))   # 0.927 0.927 0.75
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Ellipse (area)](https://en.wikipedia.org/wiki/Ellipse#Area)

## P1 | mcq | Current electricity · drift velocity | c | m=3 neg=1 part=Physics
A metal wire (cross-section 0.5 mm², length 100 m) is connected to a cell of emf 2 V and internal resistance 1 Ω. The metal has density $6.35\times10^3$ kg m$^{-3}$, atomic mass 63.5 g/mol, conductivity $2\times10^8$ S m$^{-1}$, and one free electron per atom. With $N_A = 6\times10^{23}$ and $e = 1.6\times10^{-19}$ C, find the drift speed in mm/s.
- 0.052
- 0.104
- 0.208
- 0.156

### Method 1: Shortcut, $I = neAv_d$
1. Wire resistance $R = \dfrac{L}{\sigma A} = \dfrac{100}{2\times10^8\times0.5\times10^{-6}} = 1\ \Omega$, so $I = \dfrac{2}{1 + 1} = 1$ A.
2. Electron density $n = \dfrac{\rho N_A}{M} = \dfrac{6.35\times10^3\times6\times10^{23}}{0.0635} = 6\times10^{28}$ m$^{-3}$.
3. $v_d = \dfrac{I}{neA} = \dfrac{1}{6\times10^{28}\times1.6\times10^{-19}\times0.5\times10^{-6}} = 2.08\times10^{-4}$ m/s $= 0.208$ mm/s. **Answer (c).**
4. Forgetting the internal resistance doubles the current and gives 0.416 (not offered); (b) halves it.

### Check it by computer
```python
R = 100/(2e8*0.5e-6); I = 2/(R + 1); n = 6.35e3*6e23/0.0635
print(R, I, n, I/(n*1.6e-19*0.5e-6)*1e3)   # 1.0 1.0 6e28 0.208
```

### Sources
- [Lesson: Electrostatics, current, magnetism](/lessons/electrostatics-current-magnetism)
- [Drift velocity](https://en.wikipedia.org/wiki/Drift_velocity)

## P2 | mcq | Nuclear physics · production and decay | a | m=3 neg=1 part=Physics
From $t = 0$ a reactor makes a radioactive nuclide X at a steady $\alpha$ nuclei per second. X has decay constant $\lambda$ and each decay gives energy $E_0$ to a liquid of mass $m$ and specific heat $s$, with no losses. How fast does the liquid's temperature rise?
- $\dfrac{\alpha E_0}{ms}\left(1 - e^{-\lambda t}\right)$
- $\dfrac{\alpha E_0}{ms}\left(e^{\lambda t} - 1\right)$
- $\dfrac{\lambda E_0}{ms}\left(1 - e^{-\lambda t}\right)$
- $\dfrac{E_0}{ms}\left(\alpha - \lambda e^{-\lambda t}\right)$

### Method 1: Shortcut, activity builds up to the production rate
1. $\dfrac{dN}{dt} = \alpha - \lambda N$ with $N(0) = 0$ gives $N = \dfrac\alpha\lambda\left(1 - e^{-\lambda t}\right)$.
2. Decays per second $= \lambda N = \alpha\left(1 - e^{-\lambda t}\right)$; heating power $= \alpha E_0\left(1 - e^{-\lambda t}\right)$.
3. $ms\dfrac{dT}{dt}$ equals that power. **Answer (a).**
4. Checks: the rate starts at 0 and saturates at $\alpha E_0/ms$ (production = decay). (b) grows without limit; (c) has the wrong units; (d) is not zero at $t = 0$ in general.

### Sources
- [Lesson: Modern physics](/lessons/particle-in-a-box)
- [Radioactive decay (chains)](https://en.wikipedia.org/wiki/Radioactive_decay)

## P3 | mcq | Optics · thin prism and dispersion | b | m=3 neg=1 part=Physics
A thin prism of angle 6° has index $n(\lambda) = \alpha\lambda + \beta/\lambda^2$ with $\alpha = 3\ \mu$m$^{-1}$ and $\beta = 0.096\ \mu$m$^2$. At the wavelength $\lambda_{\min}$ where the minimum deviation $D_m$ is least, what is $D_m$?
- 6.4°
- 4.8°
- 3.2°
- 2.4°

### Method 1: Shortcut, thin prism $D_m = (n - 1)A$, so minimise $n$
1. $\dfrac{dn}{d\lambda} = \alpha - \dfrac{2\beta}{\lambda^3} = 0$ gives $\lambda^3 = \dfrac{2\times0.096}{3} = 0.064$, $\lambda = 0.4\ \mu$m.
2. $n = 3(0.4) + \dfrac{0.096}{0.16} = 1.2 + 0.6 = 1.8$.
3. $D_m = 0.8\times6^\circ = 4.8^\circ$. **Answer (b).**

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Prism (optics)](https://en.wikipedia.org/wiki/Prism_(optics))

## P4 | mcq | Gravitation · radial oscillations of an orbit | a | m=3 neg=1 part=Physics
A particle of mass $m$ moves in a circle of radius $r_0$ under $F = -\dfrac{k}{r^2}\hat r$ with angular momentum $\ell$. Keeping $\ell$ fixed, it is nudged radially by $\delta r \ll r_0$, so $r$ oscillates. Find the period.
- $\dfrac{2\pi\ell^3}{mk^2}$
- $2\pi\sqrt{m/k}$
- $\dfrac{2\pi\ell^3}{3mk^2}$
- $\dfrac{2\pi\ell^3}{5mk^2}$

### Method 1: Shortcut, an inverse-square orbit closes after one turn
1. Nudged, the orbit becomes a slightly eccentric ellipse; for an inverse-square force the radius goes from nearest to farthest and back exactly once per revolution. So the radial period equals the orbital period.
2. Circular orbit: $\dfrac{k}{r_0^2} = \dfrac{\ell^2}{mr_0^3}$, so $r_0 = \dfrac{\ell^2}{mk}$. Angular speed $\omega = \dfrac{\ell}{mr_0^2} = \dfrac{mk^2}{\ell^3}$.
3. $T = \dfrac{2\pi}{\omega} = \dfrac{2\pi\ell^3}{mk^2}$. **Answer (a).**

### Method 2: Effective potential
1. $U_{\text{eff}} = -\dfrac kr + \dfrac{\ell^2}{2mr^2}$; $U_{\text{eff}}''(r_0) = -\dfrac{2k}{r_0^3} + \dfrac{3\ell^2}{mr_0^4} = \dfrac{k}{r_0^3}$.
2. $\omega_r^2 = \dfrac{k}{mr_0^3} = \dfrac{m^2k^4}{\ell^6}$, the same $\omega$ as above. (b) has the wrong dimensions.

### Sources
- [Lesson: Lagrangian and Hamiltonian mechanics](/lessons/lagrangian-hamiltonian-mechanics)
- [Kepler problem](https://en.wikipedia.org/wiki/Kepler_problem)

## P5 | msq | Optics · two prisms and a mirror | a;c;d | m=4 neg=1 part=Physics
Two isosceles prisms (angles $A_1$, $A_2$ at the top vertices $a_1$, $a_2$; indices $n_1$, $n_2$) stand on either side of a horizontal mirror $M$, with their faces $a_1b_1$ and $a_2b_2$ vertical (parallel to each other, perpendicular to $M$) and facing each other. A horizontal ray enters face $a_1c_1$ of prism 1 at angle $i_1$, leaves face $a_1b_1$ at $e_1$, reflects from $M$, enters face $a_2b_2$ at $i_2$ and leaves face $a_2c_2$ at $e_2$. $\theta$ is the angle at which the upward extensions of the bisectors of the two prism angles meet. Which are correct?
- if both prisms are at minimum deviation, $\dfrac{n_2}{n_1} = \dfrac{\sin(A_1/2)}{\sin(A_2/2)}$
- if prism 2 is at minimum deviation, $\sin i_1 = n_2\sin(A_2/2)$ always
- if both are thin and at minimum deviation (deviations $\delta_{m1}$, $\delta_{m2}$), $\theta = \dfrac{\delta_{m1}}{2(n_1 - 1)} + \dfrac{\delta_{m2}}{2(n_2 - 1)}$
- if prism 1 is at minimum deviation, $\sin i_2 = n_1\sin(A_1/2)$ always

### Method 1: Shortcut, the mirror makes $i_2 = e_1$
1. Both faces are vertical with horizontal normals, and reflection at the horizontal mirror only flips the vertical part of the ray. So the ray meets face $a_2b_2$ at the same angle it left $a_1b_1$: $i_2 = e_1$.
2. Minimum deviation in prism 1 means $e_1 = i_1$ and $\sin i_1 = n_1\sin(A_1/2)$, so $\sin i_2 = n_1\sin(A_1/2)$: (d) true.
3. If both are at minimum deviation, also $\sin i_2 = n_2\sin(A_2/2)$; equating gives (a), true. (b) would need prism 1 to be at minimum deviation too, so it is not always true.
4. Each bisector is tilted $A/2$ from the vertical face, so $\theta = \tfrac{A_1}{2} + \tfrac{A_2}{2}$; for thin prisms $A = \delta_m/(n - 1)$, giving (c), true. **Answer (a), (c), (d).**

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Minimum deviation](https://en.wikipedia.org/wiki/Minimum_deviation)

## P6 | msq | Motion of charges · electric then magnetic field | a;c | m=4 neg=1 part=Physics
A particle (charge 1 μC, mass 1 mg) leaves the $xz$-plane at $t = 0$ with velocity $(\hat i + 2\hat j)$ m/s in a field $\vec E = 1\,\hat i$ V/m. At $t = 0.2$ s, $\vec E$ is switched off and $\vec B = 6\hat j$ T switched on. Gravity is $-10\hat j$ m/s². Which are correct?
- at $t = 0.3$ s it is 15 cm from the $xz$-plane
- at $t = 0.4$ s it is 10 cm from the $xz$-plane
- for $t > 0.2$ s its circle has radius 20 cm
- it is in the $xz$-plane at $t = 0.35$ s

### Method 1: Shortcut, $q/m = 1$ C/kg, and $\vec B \parallel \hat j$ never touches the $y$-motion
1. Up to 0.2 s: $a_x = qE/m = 1$, $a_y = -10$. At 0.2 s: $v_x = 1.2$, $v_y = 2 - 2 = 0$, $y = 0.4 - 0.2 = 0.2$ m.
2. After that, $\vec B$ along $y$ turns only the $xz$ velocity: a circle of radius $\dfrac{mv}{qB} = \dfrac{1.2}{6} = 0.2$ m: (c) true.
3. Vertically it falls freely from rest at $y = 0.2$ m: $y = 0.2 - 5(t - 0.2)^2$. At 0.3 s: $0.15$ m, (a) true. At 0.4 s: 0, so (b) false. At 0.35 s: $0.0875$ m, not 0, so (d) false. **Answer (a), (c).**

### Check it by computer
```python
y = lambda t: 2*t - 5*t*t if t <= 0.2 else 0.2 - 5*(t - 0.2)**2
print([round(y(t), 4) for t in (0.3, 0.35, 0.4)], 1.2/6)
```

### Sources
- [Lesson: Electrostatics, current, magnetism](/lessons/electrostatics-current-magnetism)
- [Lorentz force](https://en.wikipedia.org/wiki/Lorentz_force)

## P7 | msq | Electrostatics · equal-potential loci | a;b;c | m=4 neg=1 part=Physics
Charge $q$ sits at $P_1(a, b)$ and charge $mq$ at $P_2(ma, mb)$ in the $xy$-plane ($a, b \ne 0$; $m \ne 0, 1$). Where is $|V_1| = |V_2|$ (each charge's own potential)? Which are correct?
- for $m = -1$ the locus is $ax + by = 0$
- for $m = 2$ it is a circle of radius $\tfrac23\sqrt{a^2 + b^2}$ centred at $(\tfrac{2a}3, \tfrac{2b}3)$
- for $m = -2$ it is a circle of radius $2\sqrt{a^2 + b^2}$ centred at $(2a, 2b)$
- for $m = -3$ it is $3bx + 3ay = 0$

### Method 1: Shortcut, $|V_1| = |V_2|$ means $r_2 = |m|\,r_1$ (a circle of Apollonius)
1. Write $\vec p = (a, b)$ and $\vec X = (x, y)$. The condition is $|\vec X - m\vec p|^2 = m^2|\vec X - \vec p|^2$.
2. $m = -1$: $|\vec X + \vec p| = |\vec X - \vec p|$, the perpendicular bisector $\vec X\cdot\vec p = 0$: $ax + by = 0$, (a) true.
3. $m = 2$: $3|\vec X|^2 - 4\vec X\cdot\vec p = 0$, i.e. $|\vec X - \tfrac23\vec p|^2 = \tfrac49|\vec p|^2$: (b) true.
4. $m = -2$: $3|\vec X|^2 - 12\vec X\cdot\vec p = 0$, i.e. $|\vec X - 2\vec p|^2 = 4|\vec p|^2$: (c) true. $m = -3$ gives $8|\vec X|^2 - 24\vec X\cdot\vec p = 0$, a circle, not a line: (d) false. **Answer (a), (b), (c).**

### Sources
- [Lesson: Electrostatics, current, magnetism](/lessons/electrostatics-current-magnetism)
- [Circles of Apollonius](https://en.wikipedia.org/wiki/Circles_of_Apollonius)

## P8 | msq | Electrostatics · dipole in a uniform field | b;d | m=4 neg=1 part=Physics note="The final key accepts BD or D alone."
A rigid dipole ($+q$ and $-q$, each of mass $m$, distance $d$ apart) starts at rest pointing along $\hat i$. A uniform field $E\hat j$ is on from $t = 0$ to $t = t_f$, when the dipole makes angle $\theta_f$ with $\hat i$. No energy is lost. Which are correct?
- the centre of mass is pushed towards $\hat j$ while the field is on
- if the final angular speed is $\sqrt{2qE/(md)}$, then $\theta_f = \pi/6$
- if $\theta_f = \pi/3$, the kinetic energy has increased by $2\sqrt3\,qEd$
- for $\theta_f = \pi/4$, after $t_f$ it spins about its centre of mass at constant angular speed

### Method 1: Shortcut, zero net force, energy for the rotation
1. The forces $\pm qE\hat j$ cancel: the centre of mass stays at rest, (a) false.
2. Turning from $\hat i$ towards $\hat j$ by $\theta$ releases $pE\sin\theta = qEd\sin\theta$. With $I = 2m(d/2)^2 = \tfrac12md^2$: $\tfrac14md^2\omega^2 = qEd\sin\theta$, so $\omega^2 = \dfrac{4qE\sin\theta}{md}$.
3. $\omega^2 = \dfrac{2qE}{md}$ gives $\sin\theta_f = \tfrac12$, so $\theta_f = \pi/6$: (b) true as intended. (Strictly, the dipole swings past $\hat j$ and $\sin\theta = \tfrac12$ again at $5\pi/6$, which is why the organisers also accepted D alone.)
4. At $\pi/3$ the KE gain is $\tfrac{\sqrt3}{2}qEd$, not $2\sqrt3\,qEd$: (c) false. After the field goes, no torque acts, so it rotates uniformly about its centre of mass: (d) true. **Answer (b), (d).**

### Sources
- [Lesson: Electrostatics, current, magnetism](/lessons/electrostatics-current-magnetism)
- [Electric dipole moment](https://en.wikipedia.org/wiki/Electric_dipole_moment)

## P9 | msq | Thermodynamics · adiabatic, isochoric, isothermal | a;b;c | m=4 neg=1 part=Physics
10 mol of a monoatomic ideal gas (state $a$: 1 atm, 27 °C, volume $V_0$) is suddenly compressed to $V_0/3$ (state $b$). With the piston fixed, the cylinder is put in an 11 °C bath until the gas reaches 11 °C (state $c$). Still in the bath, the piston is slowly pulled back to $V_0$ (state $f$). Take $9^{1/3} = 2.08$. Which are correct?
- the P–V sketch shows: a curve rising from $a$ (at $V_0$) to $b$ (at $V_0/3$), a vertical drop from $b$ to $c$, then a flatter curve from $c$ back out to $f$ just below $a$
- $\Delta U_{ab} = 4860R$
- the net change in internal energy is $-240R$
- at $b$, $p = 2.08$ atm and $T = 624$ K

### Method 1: Shortcut, sudden = adiabatic, $\gamma = 5/3$
1. $T_b = T_a\,3^{2/3} = 300\times9^{1/3} = 624$ K. $\Delta U_{ab} = nC_V\Delta T = 10\cdot\tfrac32R\cdot324 = 4860R$: (b) true.
2. $p_b = p_a\,3^{5/3} = 3\times2.08 = 6.24$ atm, not 2.08: (d) false (the temperature part is right, the pressure is not).
3. $U$ depends only on $T$: from 300 K to 284 K, $\Delta U = 10\cdot\tfrac32R\cdot(-16) = -240R$: (c) true.
4. The sketch matches: steep adiabat up to $b$, constant-volume cooling down to $c$, then an isotherm at 284 K back to $V_0$, ending below $a$: (a) true. **Answer (a), (b), (c).**

### Sources
- [Lesson: Thermodynamics laws](/lessons/thermodynamics-laws)
- [Adiabatic process](https://en.wikipedia.org/wiki/Adiabatic_process)

## P10 | num | Measurement · screw gauge zero error | 1915 | m=4 part=Physics
A screw gauge has pitch 0.5 mm, 100 circular-scale divisions and 0.5 mm main-scale divisions. Wire 1 (true diameter 0.650 mm) reads 0.5 mm on the main scale and 42 on the circular scale; wire 2 reads 1.5 mm and 95. Find wire 2's diameter $d$ in μm.

### Method 1: Shortcut, use wire 1 to find the zero error
1. Least count $= 0.5/100 = 0.005$ mm.
2. Wire 1 reads $0.5 + 42\times0.005 = 0.710$ mm, but is 0.650 mm: zero error $+0.060$ mm.
3. Wire 2 reads $1.5 + 95\times0.005 = 1.975$ mm; corrected $1.975 - 0.060 = 1.915$ mm $= $ **1915** μm.

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Micrometer](https://en.wikipedia.org/wiki/Micrometer)

## P11 | num | Measurement · error in single-slit diffraction | 0.43..0.50 | m=4 part=Physics
A slit of width $(0.016 \pm 0.002)$ mm gives an angle $(2^\circ \pm 40')$ between the central maximum and the first minimum. With $\sin2^\circ = 0.035$, find the fractional error in the wavelength found.

### Method 1: Shortcut, $\lambda = a\sin\theta$, add fractional errors
1. $\dfrac{\Delta\lambda}{\lambda} = \dfrac{\Delta a}{a} + \dfrac{\cos\theta\,\Delta\theta}{\sin\theta}$.
2. $\dfrac{\Delta a}{a} = \dfrac{0.002}{0.016} = 0.125$. For small angles $\dfrac{\cot\theta\,\Delta\theta}{1} \approx \dfrac{\Delta\theta}{\theta} = \dfrac{40'}{120'} = \tfrac13$.
3. Total $\approx 0.125 + 0.333 = $ **0.46**, inside the key's range 0.43 to 0.50.

### Check it by computer
```python
import math
print(0.002/0.016 + math.radians(40/60)/math.tan(math.radians(2)))   # 0.458
```

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Propagation of uncertainty](https://en.wikipedia.org/wiki/Propagation_of_uncertainty)

## P12 | num | Optics · Brewster angle through layers | 60 | m=4 part=Physics
Unpolarised light starts in water ($n_w = 4/3$), passes through a glass plate ($n_g = 1.5$) and another water layer, and meets a medium of index $n_p = 4/\sqrt3$. The ray reflected there is completely polarised (vibrations perpendicular to the plane of incidence). The layers are parallel. Find the starting angle of incidence $i$ in degrees.

### Method 1: Shortcut, Brewster at the last face, Snell through the stack
1. Full polarisation of the reflected ray means Brewster's angle at the water/medium face: $\tan\theta_B = \dfrac{n_p}{n_w} = \dfrac{4/\sqrt3}{4/3} = \sqrt3$, so $\theta_B = 60^\circ$.
2. For parallel layers $n\sin\theta$ is the same in every layer. The ray starts in water and is in water just before the last face, so $i = \theta_B$.
3. $i = $ **60**°. The glass plate's index does not matter.

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Brewster's angle](https://en.wikipedia.org/wiki/Brewster%27s_angle)

## P13 | num | Current electricity · half-deflection method | 690..710 | m=4 part=Physics
A 10 V cell, a resistor $R_1$ and a galvanometer $G$ are in series; a variable resistor $R_2$ with a key $K$ is connected across $G$. With $K$ closed, $R_2 = 4\ \Omega$ halves the deflection, and $G$ is found to be 6 Ω. Find the current through $R_1$ (in mA) in this half-deflection state. (Treat the cell as ideal.)

### Method 1: Shortcut, the half-deflection formula $G = \dfrac{R_1S}{R_1 - S}$
1. $K$ open: $I_G = \dfrac{10}{R_1 + G}$. $K$ closed: the total current $\dfrac{10}{R_1 + \frac{GS}{G + S}}$ splits so that $I_G = $ total $\times\dfrac{S}{G + S}$.
2. Setting this to half the first and simplifying gives $G = \dfrac{R_1S}{R_1 - S}$. With $G = 6$, $S = 4$: $6R_1 - 24 = 4R_1$, $R_1 = 12\ \Omega$.
3. Current through $R_1$: $\dfrac{10}{12 + 2.4} = 0.694$ A $\approx$ **694** mA, inside the key's range 690 to 710.

### Check it by computer
```python
R1, G, S = 12, 6, 4
I_open = 10/(R1 + G); I_tot = 10/(R1 + G*S/(G + S)); print(I_open, I_tot*S/(G + S), I_tot*1000)
```

### Sources
- [Lesson: Electrostatics, current, magnetism](/lessons/electrostatics-current-magnetism)
- [Galvanometer](https://en.wikipedia.org/wiki/Galvanometer)

## P14 | num | Units and dimensions · change of units | 25 | m=4 part=Physics
In a new system the units of mass, length, time and current are 5 kg, 5 m, 5 s and 5 A. What is one SI unit of $\sqrt{\mu_0/\epsilon_0}$ in the new system?

### Method 1: Shortcut, $\sqrt{\mu_0/\epsilon_0}$ is a resistance (about 377 Ω)
1. $[\Omega] = $ kg m$^2$ s$^{-3}$ A$^{-2}$.
2. The new unit of resistance is $\dfrac{5\cdot5^2}{5^3\cdot5^2} = \dfrac{1}{25}$ Ω.
3. So 1 Ω $= $ **25** new units.

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Impedance of free space](https://en.wikipedia.org/wiki/Impedance_of_free_space)

## P15 | num | Fluids · draining between two tanks | 1.25 | m=2 part=Physics
Paragraph for P15 and P16: a box 2 m high, 2 m long and 1 m wide has insulating vertical walls; its top and bottom are large metal plates $M_1$, $M_2$ extending well beyond the walls. A thin insulating wall splits it into two equal 1 m × 1 m chambers and has a small hole of area $\sqrt{10}$ cm² at the bottom. At first the left chamber is full of a liquid of dielectric constant 15 and the right one is empty. At $t = 0$ the hole opens. Air above the liquid (dielectric constant 1) stays at atmospheric pressure; $g = 10$ m/s². Find the liquid height in the left chamber at $t = 500$ s.

### Method 1: Shortcut, Torricelli with the level difference
1. Let $x = h_L - h_R$, with $h_L + h_R = 2$. Outflow speed $\sqrt{2gx}$; each chamber has area $A = 1$ m², so $\dfrac{dh_L}{dt} = -\dfrac{a\sqrt{2gx}}{A}$ and $\dfrac{dx}{dt} = 2\dfrac{dh_L}{dt}$.
2. Then $\dfrac{d\sqrt x}{dt} = -\dfrac{a\sqrt{2g}}{A} = -\sqrt{10}\times10^{-4}\times\sqrt{20} = -\sqrt2\times10^{-3}$ per second.
3. $\sqrt{x}$ falls from $\sqrt2$ by $500\sqrt2\times10^{-3} = \tfrac{\sqrt2}2$, to $\tfrac{\sqrt2}2$: $x = 0.5$ m.
4. $h_L = \dfrac{2 + 0.5}{2} = $ **1.25** m.

### Check it by computer
```python
a = 10**0.5*1e-4; s = 2**0.5 - a*20**0.5*500; print((2 + s*s)/2)   # 1.25
```

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Torricelli's law](https://en.wikipedia.org/wiki/Torricelli%27s_law)

## P16 | num | Capacitors · layered dielectrics | 1.90..2.10 | m=2 part=Physics
With the box of P15, the change in capacitance between the plates from $t = 0$ to $t = 500$ s is $(8 - n)\epsilon_0$ (in F). Find $n$.

### Method 1: Shortcut, each chamber is two capacitors in series; the chambers are in parallel
1. A column of area 1 m² with layers $d_i$ of constant $\kappa_i$ has $C = \dfrac{\epsilon_0}{\sum d_i/\kappa_i}$. The plate area outside the box is the same at both times and cancels in the difference.
2. $t = 0$: left $\dfrac{\epsilon_0}{2/15} = 7.5\epsilon_0$, right $\dfrac{\epsilon_0}{2} = 0.5\epsilon_0$; total $8\epsilon_0$.
3. $t = 500$ s: left (1.25 m liquid, 0.75 m air) $\dfrac{\epsilon_0}{1.25/15 + 0.75} = 1.2\epsilon_0$; right (0.75 m liquid, 1.25 m air) $\dfrac{\epsilon_0}{0.05 + 1.25} = 0.769\epsilon_0$; total $1.969\epsilon_0$.
4. Change $= 8 - 1.969$, so $n \approx$ **1.97**, inside the key's range 1.90 to 2.10.

### Check it by computer
```python
h = 1.25
C1 = 1/(h/15 + (2 - h)) + 1/((2 - h)/15 + h); print(C1, 8 - C1)   # 1.969 6.031
```

### Sources
- [Lesson: Electrostatics, current, magnetism](/lessons/electrostatics-current-magnetism)
- [Capacitor (dielectrics)](https://en.wikipedia.org/wiki/Capacitor)

## P17 | num | Rotation · angular impulse about a pivot | 0.14..0.16 | m=2 part=Physics
Paragraph for P17 and P18: a uniform disc (radius 0.2 m, mass 1 kg) hangs at rest from a pivot at its top point $C$, free to turn in the vertical $xy$-plane. A 20 g particle moving in the $-x$ direction at 100 m/s hits the rim at $P$, the point $45^\circ$ from the lowest point (measured at the centre $O$, on the side the particle comes from), and afterwards moves in the $-y$ direction at 90 m/s. $g = -10\hat j$ m/s². By how much, at most, does the centre $O$ rise?

### Method 1: Shortcut, angular momentum about $C$ is conserved in the impact
1. Take $C$ as origin; $O = (0, -0.2)$ and $P = (0.2\sin45^\circ, -0.2 - 0.2\cos45^\circ) = (0.141, -0.341)$.
2. Particle's $L_z$ before: $m(xv_y - yv_x) = 0.02\,(0 - (-0.341)(-100)) = -0.683$; after: $0.02\,(0.141\times(-90)) = -0.255$. The disc gains $0.428$ kg m²/s.
3. $I_C = \tfrac12MR^2 + MR^2 = 0.06$ kg m², so $\omega = 7.14$ rad/s and $KE = \tfrac12I_C\omega^2 = 1.53$ J.
4. $Mgh = KE$: $h = $ **0.153** m, inside the key's range 0.14 to 0.16 (and less than $2R$, so it swings rather than goes over).

### Check it by computer
```python
R, m = 0.2, 0.02
L0 = m*R*(1 + 2**-0.5)*100; L1 = m*R*2**-0.5*90
w = (L0 - L1)/0.06; KE = 0.03*w*w; print(w, KE, KE/10)   # 7.14 1.53 0.153
```

### Sources
- [Lesson: Work, energy, rotation](/lessons/work-energy-rotation)
- [Angular momentum](https://en.wikipedia.org/wiki/Angular_momentum)

## P18 | num | Collisions · energy loss | 17..18 | m=2 part=Physics
With the set-up of P17, how much energy (in J) is lost in the collision?

### Method 1: Shortcut, KE before minus KE after
1. Particle before: $\tfrac12(0.02)(100)^2 = 100$ J. After: $\tfrac12(0.02)(90)^2 = 81$ J.
2. Disc after (from P17): 1.53 J.
3. Loss $= 100 - 81 - 1.53 = $ **17.47** J, inside the key's range 17 to 18.

### Sources
- [Lesson: Work, energy, rotation](/lessons/work-energy-rotation)
- [Inelastic collision](https://en.wikipedia.org/wiki/Inelastic_collision)

## C1 | mcq | Electrochemistry · Kohlrausch's law and solubility | c | m=3 neg=1 part=Chemistry
At 300 K the molar conductivities (S cm² mol⁻¹) are: NaNO$_3$ 111 at 0.01 M and 101 at 0.04 M; NaCl 117 and 107; AgNO$_3$ 125 and 116. A saturated AgCl solution has conductivity $1.40\times10^{-6}$ S cm⁻¹. If AgCl's solubility is $X$ mol/L, find $\log_{10}(X^{-1})$. (AgCl is fully ionised and its saturated-solution molar conductivity equals its limiting value.)
- 3
- 4
- 5
- 6

### Method 1: Shortcut, extrapolate in $\sqrt c$, then combine
1. Strong electrolytes follow $\Lambda = \Lambda^\circ - A\sqrt c$. With $\sqrt c = 0.1$ and $0.2$, each $\Lambda^\circ$ is the first value plus the drop: NaNO$_3$ 121, NaCl 127, AgNO$_3$ 134.
2. $\Lambda^\circ(\mathrm{AgCl}) = \Lambda^\circ(\mathrm{AgNO_3}) + \Lambda^\circ(\mathrm{NaCl}) - \Lambda^\circ(\mathrm{NaNO_3}) = 134 + 127 - 121 = 140$.
3. $s = \dfrac{1000\,\kappa}{\Lambda^\circ} = \dfrac{1000\times1.40\times10^{-6}}{140} = 10^{-5}$ mol/L, so $\log_{10}(1/X) = 5$. **Answer (c).**
4. Using the 0.01 M values directly (122 instead of 140) gives about $1.15\times10^{-5}$ and still rounds near 5, but the method above is the intended one.

### Sources
- [Lesson: Chemical kinetics and electrochemistry](/lessons/chemical-kinetics-and-electrochemistry)
- [Kohlrausch's law](https://en.wikipedia.org/wiki/Molar_conductivity)

## C2 | mcq | Chemical bonding · bond angles of nitrogen oxyspecies | b | m=3 neg=1 part=Chemistry
Order the O–N–O bond angle in NO$_2^+$, NO$_2$, NO$_3^-$, NO$_2^-$.
- NO$_2^+$ < NO$_2$ < NO$_3^-$ < NO$_2^-$
- NO$_2^-$ < NO$_3^-$ < NO$_2$ < NO$_2^+$
- NO$_3^-$ < NO$_2^-$ < NO$_2$ < NO$_2^+$
- NO$_2^-$ < NO$_3^-$ < NO$_2^+$ < NO$_2$

### Method 1: Shortcut, count what sits on nitrogen besides the bonds
1. NO$_2^+$: no lone electrons on N, linear, 180°.
2. NO$_2$: one unpaired electron on N, which repels weakly: about 134°.
3. NO$_3^-$: trigonal planar, 120°. NO$_2^-$: a full lone pair on N squeezes the angle to about 115°.
4. So NO$_2^-$ < NO$_3^-$ < NO$_2$ < NO$_2^+$. **Answer (b).**

### Sources
- [Lesson: Chemical bonding](/lessons/chemical-bonding)
- [VSEPR theory](https://en.wikipedia.org/wiki/VSEPR_theory)

## C3 | mcq | Organic chemistry · ozonolysis and intramolecular aldol | a | m=3 neg=1 part=Chemistry
Natural rubber is fully ozonised (O$_3$, then Zn/H$_2$O) to X, which gives positive iodoform and Tollens' tests. Heating X with aqueous NaOH gives Y. Y is: (A) cyclopent-2-en-1-one; (B) a cyclopropane carrying OH and an acetyl group; (C) a cyclohexadiene carrying two acetyl groups; (D) a fused bicyclic hemiacetal ketone.
- cyclopent-2-en-1-one
- a hydroxy acetylcyclopropane
- a diacetyl cyclohexadiene
- a bicyclic hemiacetal

### Method 1: Shortcut, isoprene units give 4-oxopentanal
1. Natural rubber is cis-polyisoprene, $-[\mathrm{CH_2C(CH_3){=}CHCH_2}]_n-$. Cutting every C=C gives $\mathrm{CH_3COCH_2CH_2CHO}$ (4-oxopentanal), X: a methyl ketone (iodoform) and an aldehyde (Tollens).
2. In base the methyl ketone's CH$_3$ forms an enolate and attacks the aldehyde at the other end, closing a five-membered ring.
3. Losing water gives the conjugated enone, cyclopent-2-en-1-one. **Answer (a).**
4. Attack from the internal CH$_2$ would make a three-membered ring (B), far too strained; (C) and (D) need two X molecules.

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Natural rubber](https://en.wikipedia.org/wiki/Natural_rubber)

## C4 | mcq | Biomolecules · structure of sucralose | a | m=3 neg=1 part=Chemistry
A sweetener X is made of 4-chloro-4-deoxy-α-D-galactose and 1,6-dichloro-1,6-dideoxy-β-D-fructose joined by a glycosidic link (D-galactose: in the Fischer projection, OH on the right at C-2 and C-5, on the left at C-3 and C-4). Which drawing is X? (A) a chair pyranose with Cl axial (up) at C-4, linked α from C-1 to C-2 of a fructofuranose carrying CH$_2$Cl at C-1 and C-6; (B) the same but with Cl equatorial at C-4 (the glucose pattern); (C) and (D) join the pyranose to the fructose through an extra CH$_2$ instead of fructose's anomeric carbon, with C-4 Cl equatorial in (C) and axial in (D).
- Cl axial at C-4, link at fructose C-2
- Cl equatorial at C-4, link at fructose C-2
- Cl equatorial, link through a CH₂
- Cl axial, link through a CH₂

### Method 1: Shortcut, X is sucralose; check C-4 and the link
1. Galactose differs from glucose only at C-4, where its OH is axial in the chair. Replacing that OH by Cl with the same orientation (as in sucralose) puts Cl axial: this rules out (B) and (C).
2. Sucralose, like sucrose, is joined anomeric carbon to anomeric carbon: C-1 of the pyranose (α) to C-2 of the fructofuranose (β). The two remaining CH$_2$Cl groups are fructose's C-1 and C-6.
3. (D) joins through a CH$_2$, not the anomeric carbon. Only (A) fits. **Answer (a).**

### Sources
- [Lesson: Organic chemistry basics](/lessons/organic-chemistry-basics)
- [Sucralose](https://en.wikipedia.org/wiki/Sucralose)

## C5 | msq | Chemical kinetics · first-order graphs | c;d | m=4 neg=1 part=Chemistry
For a first-order reaction R → P with rate constant $k$, which plots are right? (A) [P] against $t$ curving upward ever more steeply; (B) d[R]/d$t$ against [R], a straight line rising through the origin; (C) d[P]/d$t$ against $t$, falling from a maximum and levelling towards 0; (D) $k$ against $t$, a horizontal line.
- [P] grows ever faster
- d[R]/dt rises linearly with [R]
- d[P]/dt decays with time
- k is constant in time

### Method 1: Shortcut, write the three formulas
1. $[\mathrm R] = [\mathrm R]_0e^{-kt}$, $[\mathrm P] = [\mathrm R]_0(1 - e^{-kt})$: [P] rises and levels off, concave down. (A) false.
2. $\dfrac{d[\mathrm R]}{dt} = -k[\mathrm R]$ is negative, a line falling below the axis as [R] grows. (B) false.
3. $\dfrac{d[\mathrm P]}{dt} = k[\mathrm R]_0e^{-kt}$, an exponential decay: (C) true. $k$ depends on temperature, not time: (D) true. **Answer (c), (d).**

### Sources
- [Lesson: Chemical kinetics and electrochemistry](/lessons/chemical-kinetics-and-electrochemistry)
- [Rate equation (first order)](https://en.wikipedia.org/wiki/Rate_equation)

## C6 | msq | p-block chemistry · xenon fluorides | a;c;d | m=4 neg=1 part=Chemistry
Xe + F$_2$ (1 : 5) at 873 K and 7 bar gives P. P + O$_2$F$_2$ at 143 K gives Q + O$_2$. Q fully hydrolysed gives R + HF. Which are correct?
- P has two lone pairs on the central atom
- Q is perfectly octahedral
- Q can act as a fluorinating agent
- R is trigonal pyramidal

### Method 1: Shortcut, name P, Q, R
1. A 1 : 5 Xe : F$_2$ mixture at 873 K gives XeF$_4$ (P): square planar with two lone pairs on Xe: (a) true.
2. O$_2$F$_2$ fluorinates it further: $\mathrm{XeF_4 + O_2F_2 \to XeF_6 + O_2}$, so Q = XeF$_6$. Its seventh electron pair (a lone pair) distorts the octahedron: (b) false. XeF$_6$ readily gives up F: (c) true.
3. $\mathrm{XeF_6 + 3H_2O \to XeO_3 + 6HF}$: R = XeO$_3$, three bonds and a lone pair, trigonal pyramidal: (d) true. **Answer (a), (c), (d).**

### Sources
- [Lesson: Chemical bonding](/lessons/chemical-bonding)
- [Xenon hexafluoride](https://en.wikipedia.org/wiki/Xenon_hexafluoride)

## C7 | msq | Periodic table · periodic trends | a;b | m=4 neg=1 part=Chemistry
Which are correct?
- the second ionisation enthalpy of C is less than that of B
- ionic radii increase Al$^{3+}$ < Mg$^{2+}$ < Na$^+$
- solid potassium is denser than solid sodium
- the H–H bond is weaker than the F–F bond

### Method 1: Shortcut, look at the electron removed
1. C$^+$ is $2s^22p^1$ and loses a 2p electron; B$^+$ is $2s^2$ and must lose a paired 2s electron, which is harder. IE$_2$: C about 2353, B about 2427 kJ/mol: (a) true.
2. Same 10 electrons, more protons pull them in: Al$^{3+}$ < Mg$^{2+}$ < Na$^+$: (b) true.
3. K (0.86 g/cm³) is less dense than Na (0.97 g/cm³), a known exception: (c) false.
4. H–H is about 436 kJ/mol, F–F only about 158 (lone-pair repulsion): (d) false. **Answer (a), (b).**

### Sources
- [Lesson: Periodic table and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [Ionization energies of the elements](https://en.wikipedia.org/wiki/Molar_ionization_energies_of_the_elements)

## C8 | msq | Organic chemistry · diazonium salts and azo dyes | b;d | m=4 neg=1 part=Chemistry
Aniline: (1) Ac$_2$O/pyridine, (2) conc. HNO$_3$/H$_2$SO$_4$ at 288 K gives P; P: (1) H$_3$O$^+$, (2) NaNO$_2$/HCl at 273 to 278 K gives Q. Cumene: (1) O$_2$/H$_3$O$^+$, (2) NaOH/CO$_2$, (3) H$_3$O$^+$ gives S. S + Q in aqueous NaOH gives T. Which are correct?
- Q with ethanol gives an aromatic aldehyde
- S gives a positive phthalein dye test
- P is a dinitro compound
- T is coloured

### Method 1: Shortcut, protect, nitrate, deprotect, diazotise; phenol to salicylic acid
1. Acetanilide nitrates once, mainly para: P = 4-nitroacetanilide, a mononitro compound: (c) false.
2. Hydrolysis and diazotisation give Q = 4-nitrobenzenediazonium chloride. Ethanol reduces it to nitrobenzene (the ethanol becomes acetaldehyde, which is not aromatic): (a) false.
3. Cumene → phenol (cumene process) → Kolbe–Schmitt → S = salicylic acid. Its phenolic OH condenses with phthalic anhydride in the phthalein test: (b) true.
4. Q couples with the phenoxide of S to give an azo compound, Ar–N=N–Ar′, strongly coloured: (d) true. **Answer (b), (d).**

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Azo coupling](https://en.wikipedia.org/wiki/Azo_coupling)

## C9 | msq | Biomolecules · carbohydrates | b;c | m=4 neg=1 part=Chemistry
Given $[\alpha]$ of L-(−)-glucose $= -52.5^\circ$ and L-(+)-fructose $= +92.5^\circ$, which are correct?
- HNO$_3$ oxidises gluconic acid to saccharic acid but does not oxidise glucose to saccharic acid
- fructose gives a positive Fehling's test because it isomerises to glucose and another aldohexose in Fehling's reagent
- invert sugar is an equimolar mixture of D-glucose and D-fructose formed by hydrolysis of the corresponding disaccharide
- the specific rotation of invert sugar is $-40^\circ$

### Method 1: Shortcut, enantiomers flip the sign
1. HNO$_3$ oxidises both ends of glucose, so glucose itself gives saccharic acid: (a) false.
2. In alkali fructose isomerises (through an enediol) to glucose and mannose, which reduce Fehling's solution: (b) true.
3. Hydrolysis of sucrose gives equal moles of D-glucose and D-fructose, called invert sugar: (c) true.
4. The D-forms have $+52.5^\circ$ and $-92.5^\circ$. Equal amounts: $\tfrac{52.5 - 92.5}{2} = -20^\circ$, not $-40^\circ$: (d) false. **Answer (b), (c).**

### Sources
- [Lesson: Organic chemistry basics](/lessons/organic-chemistry-basics)
- [Inverted sugar syrup](https://en.wikipedia.org/wiki/Inverted_sugar_syrup)

## C10 | num | Atomic structure · hydrogen-like spectra | 3 | m=4 part=Chemistry
X$^{a+}$ and Y$^{b+}$ are hydrogen-like. X$^{a+}$ absorbs wavelength $\lambda$ for $n = 1 \to 2$; Y$^{b+}$ absorbs $9\lambda$ for $n = 2 \to 4$. Find the least possible $a + b$.

### Method 1: Shortcut, $\dfrac1\lambda \propto Z^2\left(\dfrac1{n_1^2} - \dfrac1{n_2^2}\right)$
1. X: $Z_X^2\cdot\tfrac34$. Y: $Z_Y^2\cdot\tfrac3{16}$. Since $\lambda_Y = 9\lambda_X$: $\tfrac34Z_X^2 = 9\cdot\tfrac3{16}Z_Y^2$, so $Z_X = \tfrac32Z_Y$.
2. Smallest whole numbers: $Z_Y = 2$ (He$^+$), $Z_X = 3$ (Li$^{2+}$).
3. A hydrogen-like ion of atomic number $Z$ has charge $Z - 1$: $a = 2$, $b = 1$, so $a + b = $ **3**.

### Sources
- [Lesson: Hydrogen atom](/lessons/hydrogen-atom)
- [Hydrogen-like atom](https://en.wikipedia.org/wiki/Hydrogen-like_atom)

## C11 | num | Surface chemistry · Freundlich isotherm | 1.45..1.52 | m=4 part=Chemistry
0.45 g acetic acid in 50 mL water is shaken with 1.0 g charcoal; afterwards the pH is 3.0. Adsorption follows $x/m = kC^{1/n}$ and the plot of $\log(x/m)$ against $\log C$ has slope 1. With $M = 60$ g/mol and $K_a = 1.0\times10^{-5}$, find $k$ (L/mol), where $x$ is the mass (g) adsorbed, $m$ the mass (g) of charcoal and $C$ the final concentration.

### Method 1: Shortcut, pH gives $C$, the loss gives $x$
1. Start: $0.45/60 = 0.0075$ mol in 0.050 L, 0.15 M.
2. pH 3: $[\mathrm H^+] = 10^{-3}$, so $C \approx [\mathrm H^+]^2/K_a = 0.10$ M.
3. Adsorbed: $(0.15 - 0.10)\times0.050 = 0.0025$ mol $= 0.15$ g, so $x/m = 0.15$.
4. Slope 1 means $n = 1$: $k = 0.15/0.10 = $ **1.5**, inside the key's range 1.45 to 1.52 (counting the ionised part in $C$ gives 1.46).

### Check it by computer
```python
C = 1e-6/1e-5
print((0.15 - C)*0.05*60/C, (0.15 - C - 1e-3)*0.05*60/(C + 1e-3))   # 1.5 1.455
```

### Sources
- [Lesson: Chemical thermodynamics and equilibrium](/lessons/chemical-thermodynamics-and-equilibrium)
- [Freundlich equation](https://en.wikipedia.org/wiki/Freundlich_equation)

## C12 | num | Solutions · boiling point elevation with dissociation | 31.60..33.33 | m=4 part=Chemistry
In solvent S, B dissociates as B ⇌ 2C + 2D (all non-volatile). $M_B = 10M_S$. S boils at 400 K with $\Delta H_{\text{vap}} = 10R$ J/mol. A solution with 0.25% B by mass (before dissociation) boils at 408 K at 1 bar. What mole percent of B has dissociated?

### Method 1: Shortcut, mole fraction of solute particles from $\Delta T_b$
1. For a dilute solution, the mole ratio of solute particles to solvent is $\dfrac{\Delta H_{\text{vap}}\Delta T_b}{RT_b^2} = \dfrac{10\times8}{400^2} = 5.0\times10^{-4}$.
2. Per 100 g: B is $0.25/(10M_S)$ mol and S is $99.75/M_S$ mol, ratio $2.506\times10^{-4}$.
3. Each dissociated B gives 4 particles in place of 1: $i = 1 + 3\alpha$. So $1 + 3\alpha = \dfrac{5.0\times10^{-4}}{2.506\times10^{-4}} = 1.995$, $\alpha = 0.332$.
4. About **33.2** %, inside the key's range 31.60 to 33.33 (the exact logarithmic form of the same law gives 31.9 %, also inside).

### Check it by computer
```python
import math
r0 = 0.025/99.75
x = 1 - math.exp(10*(1/408 - 1/400))
print((80/160000/r0 - 1)/3, (x/(1 - x)/r0 - 1)/3)   # 0.332 0.319
```

### Sources
- [Lesson: Chemical thermodynamics and equilibrium](/lessons/chemical-thermodynamics-and-equilibrium)
- [Boiling-point elevation](https://en.wikipedia.org/wiki/Boiling-point_elevation)

## C13 | num | Coordination chemistry · geometry of isomers | 6 | m=4 part=Chemistry
The donor atoms of cis-[Co(NH$_3$)$_4$Cl$_2$]Cl and mer-[Co(NH$_3$)$_3$Cl$_3$] sit at the corners of an octahedron. Counting over both complexes, how many triangular faces have one N and two Cl at their corners?

### Method 1: Shortcut, a face takes one corner from each axis
1. Label the corners $\pm x, \pm y, \pm z$. Each of the 8 faces uses one corner from each axis, so two Cl on a face must be cis (not trans).
2. cis-[Co(NH$_3$)$_4$Cl$_2$]$^+$: Cl at $+x$, $+y$. Faces with both: $(+x, +y, \pm z)$, 2 faces, each with an N at $\pm z$.
3. mer: Cl at $+x$, $-x$, $+y$; N at $-y$, $\pm z$. The cis Cl pairs are $(+x, +y)$ and $(-x, +y)$, each on 2 faces whose third corner is an N at $\pm z$: 4 faces.
4. Total $2 + 4 = $ **6**.

### Sources
- [Lesson: Periodic table and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [Octahedral molecular geometry](https://en.wikipedia.org/wiki/Octahedral_molecular_geometry)

## C14 | num | Polymers · nylon-2-nylon-6 | 85018 | m=4 part=Chemistry note="The key accepts 85018 to 85138.02."
CH$_3$I is treated with (1) KCN, (2) H$_3$O$^+$/heat, (3) red P/Br$_2$, (4) excess NH$_3$ to give X; caprolactam with H$_3$O$^+$/heat gives Y. 500 mol X and 500 mol Y react completely to give 1 mol of one biodegradable acyclic copolymer Z. Find the mass of Z in grams (H 1, C 12, N 14, O 16).

### Method 1: Shortcut, count the water lost in a linear chain
1. CH$_3$I → CH$_3$CN → CH$_3$COOH → BrCH$_2$COOH (Hell–Volhard–Zelinsky) → H$_2$NCH$_2$COOH: X = glycine, 75 g/mol.
2. Hydrolysis opens caprolactam: Y = 6-aminohexanoic acid, H$_2$N(CH$_2$)$_5$COOH, 131 g/mol.
3. One linear chain of 1000 units has 999 amide bonds, each releasing one H$_2$O.
4. Mass $= 500\times75 + 500\times131 - 999\times18 = 37500 + 65500 - 17982 = $ **85018** g.

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Nylon-2-nylon-6](https://en.wikipedia.org/wiki/Biodegradable_polymer)

## C15 | num | Solutions · Raoult's law and molar volume | 1991..2053 | m=2 part=Chemistry
Paragraph for C15 and C16: volatile liquids A and B form an ideal solution. A 5 molal solution of B in A has total vapour pressure 100 mm Hg at 300 K; pure A has 105 mm Hg. Vapours are ideal; $R = 0.08$ L atm K⁻¹ mol⁻¹; $M_A = 50$, $M_B = 57$ g/mol; liquid B has density 0.5 g/mL; 1 atm = 760 mm Hg. Find the ratio of the molar volume of pure B vapour to that of liquid B at 300 K.

### Method 1: Shortcut, find $p_B^\circ$ first
1. 5 molal: 5 mol B with 1000 g A (20 mol), so $x_B = 0.2$, $x_A = 0.8$.
2. $100 = 0.8(105) + 0.2\,p_B^\circ$, so $p_B^\circ = 80$ mm Hg.
3. Pure B vapour at its vapour pressure: $V = \dfrac{RT}{p} = \dfrac{0.08\times300}{80/760} = 228$ L/mol. Liquid: $57/0.5 = 114$ mL $= 0.114$ L/mol.
4. Ratio $= 228/0.114 = $ **2000**, inside the key's range 1991 to 2053.

### Sources
- [Lesson: Chemical thermodynamics and equilibrium](/lessons/chemical-thermodynamics-and-equilibrium)
- [Raoult's law](https://en.wikipedia.org/wiki/Raoult%27s_law)

## C16 | num | Solutions · vapour composition | 0.16 | m=2 part=Chemistry
With the solution of C15, find the mole fraction of B in the vapour.

### Method 1: Shortcut, Dalton's law
1. $p_B = x_Bp_B^\circ = 0.2\times80 = 16$ mm Hg.
2. $y_B = 16/100 = $ **0.16**.

### Sources
- [Lesson: Chemical thermodynamics and equilibrium](/lessons/chemical-thermodynamics-and-equilibrium)
- [Dalton's law](https://en.wikipedia.org/wiki/Dalton%27s_law)

## C17 | num | Organic analysis · Kjeldahl method | 10 | m=2 part=Chemistry
Paragraph for C17 and C18: m-xylene is treated with (1) ClCH$_2$COCl/anhydrous AlCl$_3$, (2) NaI/heat, (3) sodium 3-nitrophenoxide to give J. J with (1) NaBH$_4$, (2) PBr$_3$ gives K (350 g/mol). K with excess NH$_3$ gives L (contains N); K with PhSNa gives M (contains S). (H 1, C 12, N 14, O 16, S 32, Br 80, Ba 137.) What volume (mL) of 1 M H$_2$SO$_4$ neutralises the ammonia from 5.72 g of L in Kjeldahl's method?

### Method 1: Shortcut, build K, then remember Kjeldahl misses nitro nitrogen
1. Friedel–Crafts acylation at C-4 of m-xylene gives ArCOCH$_2$Cl (Ar = 2,4-dimethylphenyl); NaI swaps Cl for I; the phenoxide displaces I: J = ArCOCH$_2$OC$_6$H$_4$NO$_2$.
2. NaBH$_4$ then PBr$_3$: K = ArCHBrCH$_2$OC$_6$H$_4$NO$_2$, $105 + 93 + 14 + 16 + 122 = 350$ g/mol, as given.
3. L = ArCH(NH$_2$)CH$_2$OC$_6$H$_4$NO$_2$, 286 g/mol. 5.72 g is 0.020 mol.
4. Kjeldahl's method does not convert nitro nitrogen to ammonia, so only the NH$_2$ counts: 0.020 mol NH$_3$, needing 0.010 mol H$_2$SO$_4$, i.e. **10** mL of 1 M acid. (Counting both N would give 20 mL, the trap.)

### Sources
- [Lesson: Organic chemistry basics](/lessons/organic-chemistry-basics)
- [Kjeldahl method](https://en.wikipedia.org/wiki/Kjeldahl_method)

## C18 | num | Organic analysis · Carius method | 2.33 | m=2 part=Chemistry
With the sequence of C17, how many grams of BaSO$_4$ does 3.79 g of M give in the Carius sulphur estimation?

### Method 1: Shortcut, one S per molecule
1. M = ArCH(SPh)CH$_2$OC$_6$H$_4$NO$_2$: $350 - 80 + 109 = 379$ g/mol.
2. 3.79 g is 0.010 mol, with 0.010 mol S.
3. Each S becomes one BaSO$_4$ (233 g/mol): **2.33** g.

### Sources
- [Lesson: Organic chemistry basics](/lessons/organic-chemistry-basics)
- [Carius halogen method](https://en.wikipedia.org/wiki/Carius_halogen_method)
