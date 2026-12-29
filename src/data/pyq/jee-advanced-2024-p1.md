---
id: jee-advanced-2024-p1
exam: iit-jee
year: 2024
subject: Physics, Chemistry and Mathematics
title: JEE Advanced 2024, Paper 1
paper: https://jeeadv.ac.in/past_qps/2024_1_English.pdf
source: official
status: verified
key: Every answer was checked against the organising institute's (IIT Madras) final answer key for Paper 1, the question paper headed "FINAL ANSWER KEY" with the key in a box under each question. The official site no longer hosts the 2024 keys, so it was read from the public copy at https://dcx0p3on5z8dw.cloudfront.net/Aakash/s3fs-public/pdf_management_files/target_solutions/JEE_Advanced_Paper1_and_Paper2_English_2024_With_Final_Keys.pdf, which matches the archived paper page for page.
marking: Three parts (Mathematics, Physics, Chemistry) of 17 questions and 60 marks each, 180 in all. In each part, Section 1 (Q1 to Q4) is single correct, +3 right, 0 blank, −1 wrong. Section 2 (Q5 to Q7) is one or more correct, +4 only if all the correct options and nothing else are chosen; +3 if all four are correct and exactly three are chosen; +2 if three or more are correct and exactly two correct ones are chosen; +1 if two or more are correct and exactly one correct one is chosen; 0 blank; −2 in every other case. Section 3 (Q8 to Q13) asks for a non-negative integer, +4 if it is right, 0 otherwise, no negative marks. Section 4 (Q14 to Q17) is list matching with one correct option, +3 right, 0 blank, −1 wrong.
notes: Questions are restated in our own words with their exact data; open the official paper for the exact wording, figures and chemical structures. The paper prints Mathematics first, then Physics, then Chemistry; we number them M1 to M17, P1 to P17 and C1 to C17 in that order. Figures and structures are described in words.
---

## M1 | mcq | Differential equations · linear first-order equations | b | m=3 neg=1 part=Maths
$f$ is continuously differentiable on $(0, \infty)$ with $f(1) = 2$, and for every $x > 0$
$$\lim_{t \to x} \frac{t^{10}f(x) - x^{10}f(t)}{t^9 - x^9} = 1.$$
Find $f(x)$ for all $x > 0$.
- $\dfrac{31}{11x} - \dfrac{9}{11}x^{10}$
- $\dfrac{9}{11x} + \dfrac{13}{11}x^{10}$
- $\dfrac{-9}{11x} + \dfrac{31}{11}x^{10}$
- $\dfrac{13}{11x} + \dfrac{9}{11}x^{10}$

### Method 1: Shortcut, L'Hôpital turns the limit into an ODE
1. Top and bottom vanish at $t = x$, so differentiate both in $t$: $\dfrac{10x^9f(x) - x^{10}f'(x)}{9x^8} = 1$.
2. Simplify: $10xf - x^2f' = 9$, that is $f' - \dfrac{10}{x}f = -\dfrac{9}{x^2}$.
3. Integrating factor $x^{-10}$: $(x^{-10}f)' = -9x^{-12}$, so $x^{-10}f = \dfrac{9}{11}x^{-11} + C$ and $f = \dfrac{9}{11x} + Cx^{10}$.
4. $f(1) = 2$ gives $C = \tfrac{13}{11}$. **Answer (b).**
5. Quick check of the options: only (b) and (d) give $f(1) = 2$ with these coefficient pairs, and (d) fails the equation $10xf - x^2f' = 9$ (it gives $\tfrac{117}{11} \ne 9$ at $x = 1$).

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x', positive=True)
f = 9/(11*x) + sp.Rational(13, 11)*x**10
print(sp.simplify(10*x*f - x**2*sp.diff(f, x)), f.subs(x, 1))  # 9 2
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Integrating factor (Wikipedia)](https://en.wikipedia.org/wiki/Integrating_factor)

## M2 | mcq | Probability · Bayes' theorem | c | m=3 neg=1 part=Maths
In a true/false quiz a student answers every question: some answers are known (always right), the rest are guessed. $P(\text{correct} \mid \text{guessed}) = \tfrac12$ and $P(\text{guessed} \mid \text{correct}) = \tfrac16$. Find the probability that the student knows the answer to a randomly chosen question.
- $\tfrac1{12}$
- $\tfrac17$
- $\tfrac57$
- $\tfrac5{12}$

### Method 1: Shortcut, Bayes with one unknown
1. Let $p = P(\text{knows})$. Then $P(\text{correct}) = p + \tfrac12(1 - p)$ and $P(\text{guessed and correct}) = \tfrac12(1-p)$.
2. $\dfrac{\tfrac12(1-p)}{p + \tfrac12(1-p)} = \dfrac16$ gives $3(1-p) = p + \tfrac12(1-p)$, so $6 - 6p = p + 1$ and $p = \tfrac57$. **Answer (c).**
3. The other options fail the second condition: for example $p = \tfrac17$ gives $P(\text{guessed} \mid \text{correct}) = \tfrac{3/7}{4/7} = \tfrac34$, not $\tfrac16$. The trap is to read $\tfrac16$ as $P(\text{guessed})$ itself.

### Check it by computer
```python
from fractions import Fraction as F
p = F(5, 7)
print((1-p)/2 / (p + (1-p)/2))  # 1/6
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Bayes' theorem (Wikipedia)](https://en.wikipedia.org/wiki/Bayes%27_theorem)

## M3 | mcq | Trigonometry · compound angles | b | m=3 neg=1 part=Maths
$\tfrac{\pi}{2} < x < \pi$ and $\cot x = -\tfrac{5}{\sqrt{11}}$. Find
$$\left(\sin\frac{11x}{2}\right)(\sin 6x - \cos 6x) + \left(\cos\frac{11x}{2}\right)(\sin 6x + \cos 6x).$$
- $\dfrac{\sqrt{11} - 1}{2\sqrt3}$
- $\dfrac{\sqrt{11} + 1}{2\sqrt3}$
- $\dfrac{\sqrt{11} + 1}{3\sqrt2}$
- $\dfrac{\sqrt{11} - 1}{3\sqrt2}$

### Method 1: Shortcut, regroup into two compound-angle formulas
1. Collect terms: $(\sin 6x\cos\tfrac{11x}{2} - \cos 6x\sin\tfrac{11x}{2}) + (\cos 6x\cos\tfrac{11x}{2} + \sin 6x\sin\tfrac{11x}{2})$.
2. These are $\sin(6x - \tfrac{11x}{2}) + \cos(6x - \tfrac{11x}{2}) = \sin\tfrac x2 + \cos\tfrac x2$.
3. In the second quadrant $\cot x = -5/\sqrt{11}$ gives $\sin x = \tfrac{\sqrt{11}}{6}$, $\cos x = -\tfrac56$.
4. $(\sin\tfrac x2 + \cos\tfrac x2)^2 = 1 + \sin x = \tfrac{6 + \sqrt{11}}{6}$, and both half-angle values are positive since $\tfrac x2 \in (\tfrac\pi4, \tfrac\pi2)$.
5. $\left(\dfrac{\sqrt{11}+1}{2\sqrt3}\right)^2 = \dfrac{12 + 2\sqrt{11}}{12} = \dfrac{6+\sqrt{11}}{6}$, a match. **Answer (b).** The minus versions would need $1 - \sin x$.

### Check it by computer
```python
import math
x = math.pi - math.atan(math.sqrt(11)/5)   # second quadrant, cot x = -5/sqrt(11)
v = math.sin(11*x/2)*(math.sin(6*x)-math.cos(6*x)) + math.cos(11*x/2)*(math.sin(6*x)+math.cos(6*x))
print(round(v, 6), round((math.sqrt(11)+1)/(2*math.sqrt(3)), 6))
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [List of trigonometric identities (Wikipedia)](https://en.wikipedia.org/wiki/List_of_trigonometric_identities)

## M4 | mcq | Coordinate geometry · tangents to an ellipse | a | m=3 neg=1 part=Maths
Ellipse $\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$. $S(p, q)$ is a point in the first quadrant outside it. Of the two tangents from $S$, one touches the ellipse at an end of the minor axis and the other at a point $T$ in the fourth quadrant. $R$ is the vertex with positive $x$-coordinate and $O$ the centre. If the area of triangle $ORT$ is $\tfrac32$, which is correct?
- $q = 2,\ p = 3\sqrt3$
- $q = 2,\ p = 4\sqrt3$
- $q = 1,\ p = 5\sqrt3$
- $q = 1,\ p = 6\sqrt3$

### Method 1: Shortcut, the minor-axis tangent fixes $q$
1. The tangent at $(0, 2)$ is $y = 2$ and at $(0, -2)$ is $y = -2$. Only $y = 2$ passes through the first quadrant, so $q = 2$: (c) and (d) are out.
2. Write $T = (3\cos\theta, 2\sin\theta)$. Area $ORT = \tfrac12 \cdot 3 \cdot |2\sin\theta| = \tfrac32$ gives $|\sin\theta| = \tfrac12$; fourth quadrant means $T = (\tfrac{3\sqrt3}{2}, -1)$.
3. Tangent at $T$: $\dfrac{x \cdot \tfrac{3\sqrt3}{2}}{9} - \dfrac{y}{4} = 1$. Put $y = 2$: $\dfrac{\sqrt3 x}{6} = \dfrac32$, so $x = 3\sqrt3$. **Answer (a).**

### Check it by computer
```python
import math
Tx, Ty = 3*math.sqrt(3)/2, -1
p = (1 + 2*Ty/4) * 9 / Tx   # tangent x*Tx/9 + y*Ty/4 = 1 at y = 2
print(p, 3*math.sqrt(3))
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Ellipse (Wikipedia)](https://en.wikipedia.org/wiki/Ellipse)

## M5 | msq | Number theory · powers of 1 + √2 | a;c;d | m=4 neg=2 part=Maths
$S = \{a + b\sqrt2 : a, b \in \mathbb Z\}$, $T_1 = \{(-1 + \sqrt2)^n : n \in \mathbb N\}$, $T_2 = \{(1 + \sqrt2)^n : n \in \mathbb N\}$. Which are true?
- $\mathbb Z \cup T_1 \cup T_2 \subset S$
- $T_1 \cap \left(0, \tfrac1{2024}\right) = \phi$
- $T_2 \cap (2024, \infty) \ne \phi$
- for any $a, b \in \mathbb Z$, $\cos(\pi(a + b\sqrt2)) + i\sin(\pi(a + b\sqrt2)) \in \mathbb Z$ if and only if $b = 0$

### Method 1: Shortcut, closure and size of the powers
1. (a) Every integer is $a + 0\sqrt2$, and multiplying numbers of the form $a + b\sqrt2$ keeps that form, so all powers lie in $S$. True.
2. (b) $0 < \sqrt2 - 1 < 1$, so $(\sqrt2 - 1)^n \to 0$ and eventually falls below $\tfrac1{2024}$. The intersection is not empty: false.
3. (c) $1 + \sqrt2 > 1$, so its powers grow without bound and pass 2024. True.
4. (d) $e^{i\pi(a + b\sqrt2)}$ has modulus 1, so it is an integer only if it is $\pm1$, that is $a + b\sqrt2$ is an integer, which needs $b = 0$ because $\sqrt2$ is irrational. Conversely $b = 0$ gives $(-1)^a$. True. **Answer (a), (c), (d).**

### Check it by computer
```python
import math
print(min(n for n in range(1, 50) if (math.sqrt(2)-1)**n < 1/2024))  # n = 9 already lands in (0, 1/2024)
print((1+math.sqrt(2))**9)
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Pell's equation (Wikipedia)](https://en.wikipedia.org/wiki/Pell%27s_equation)

## M6 | msq | Matrices · positive definite quadratic forms | b;c;d | m=4 neg=2 part=Maths
$S$ is the set of real triples $(a, b, c)$ with $ax^2 + 2bxy + cy^2 > 0$ for every $(x, y) \ne (0, 0)$. Which are true?
- $\left(2, \tfrac72, 6\right) \in S$
- if $\left(3, b, \tfrac1{12}\right) \in S$ then $|2b| < 1$
- for every $(a, b, c) \in S$ the system $ax + by = 1$, $bx + cy = -1$ has a unique solution
- for every $(a, b, c) \in S$ the system $(a+1)x + by = 0$, $bx + (c+1)y = 0$ has a unique solution

### Method 1: Shortcut, positive definite means $a > 0$ and $ac > b^2$
1. The form is positive for all non-zero $(x, y)$ exactly when $a > 0$ and $ac - b^2 > 0$.
2. (a) $ac = 12 < b^2 = 12.25$: not in $S$, false.
3. (b) $3 \cdot \tfrac1{12} = \tfrac14 > b^2$ gives $|b| < \tfrac12$, so $|2b| < 1$. True.
4. (c) The determinant is $ac - b^2 > 0$, so the solution is unique. True.
5. (d) The determinant is $(a+1)(c+1) - b^2 = (ac - b^2) + a + c + 1 > 0$ because $a, c > 0$. True. **Answer (b), (c), (d).**

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Definite quadratic form (Wikipedia)](https://en.wikipedia.org/wiki/Definite_quadratic_form)

## M7 | msq | 3D geometry · loci that are planes | a;b;c;d | m=4 neg=2 part=Maths
$P = (1, 2, 3)$, $Q = (4, 2, 7)$. $S$ is the set of points $X$ with $XP^2 - XQ^2 = 50$, and $T$ the set of points $Y$ with $YQ^2 - YP^2 = 50$. Which are true?
- some triangle of area 1 has all its vertices in $S$
- there are distinct $L, M \in T$ with every point of segment $LM$ in $T$
- there are infinitely many rectangles of perimeter 48 with two vertices in $S$ and the other two in $T$
- there is a square of perimeter 48 with two vertices in $S$ and the other two in $T$

### Method 1: Shortcut, both sets are parallel planes 10 apart
1. $XP^2 - XQ^2 = 2X \cdot (Q - P) + |P|^2 - |Q|^2 = 2(3x + 4z) - 55$. So $S$: $3x + 4z = 52.5$ and $T$: $3x + 4z = 2.5$, two parallel planes.
2. Their distance is $\dfrac{50}{\sqrt{3^2 + 4^2}} = 10$.
3. (a) and (b): a plane holds triangles of any area and whole segments. True.
4. A rectangle with two vertices in each plane must have one side lying in $S$ and the opposite side in $T$ (if a diagonal joined the planes, the two diagonals would share a midpoint lying in both planes). The connecting sides have length $\ell \ge 10$, the other sides $24 - \ell$; any $\ell \in [10, 24)$ works by tilting, so infinitely many. (c) true.
5. A square of side 12 needs $\ell = 12 \ge 10$: tilt the side so it rises 10 while moving $\sqrt{44}$ along the plane. (d) true. **Answer (a), (b), (c), (d).**

### Check it by computer
```python
import numpy as np
P, Q = np.array([1,2,3]), np.array([4,2,7])
n = Q - P; c = P@P - Q@Q
print("S: 2*(3x+4z) =", 50 - c, " T: 2*(3x+4z) =", -50 - c)
print("gap =", ((50-c) - (-50-c))/2/np.linalg.norm(n))  # 10.0
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Plane (mathematics) (Wikipedia)](https://en.wikipedia.org/wiki/Plane_(mathematics))

## M8 | num | Logarithms · solving a linear system | 8 | m=4 part=Maths hint="Type a non-negative integer."
$a = 3\sqrt2$ and $b = \dfrac{1}{5^{1/6}\sqrt6}$. Real $x, y$ satisfy $3x + 2y = \log_a (18)^{5/4}$ and $2x - y = \log_b \sqrt{1080}$. Find $4x + 5y$.

### Method 1: Shortcut, write each base as a power
1. $a^2 = 18$, so $18^{5/4} = a^{5/2}$ and $3x + 2y = \tfrac52$.
2. $b^{-6} = 5 \cdot 6^3 = 1080$, so $\sqrt{1080} = b^{-3}$ and $2x - y = -3$.
3. Solve: $y = 2x + 3$, $7x + 6 = \tfrac52$, $x = -\tfrac12$, $y = 2$.
4. $4x + 5y = -2 + 10 = $ **8**.

### Check it by computer
```python
import math
a = 3*math.sqrt(2); b = 1/(5**(1/6)*math.sqrt(6))
r1 = 1.25*math.log(18)/math.log(a); r2 = 0.5*math.log(1080)/math.log(b)
import numpy as np
x, y = np.linalg.solve([[3,2],[2,-1]], [r1, r2])
print(round(4*x + 5*y, 6))  # 8.0
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Logarithm (Wikipedia)](https://en.wikipedia.org/wiki/Logarithm)

## M9 | num | Polynomials · roots and coefficients | 20 | m=4 part=Maths hint="Type a non-negative integer."
$f(x) = x^4 + ax^3 + bx^2 + c$ has real coefficients and $f(1) = -9$. $i\sqrt3$ is a root of $4x^3 + 3ax^2 + 2bx = 0$. If $\alpha_1, \ldots, \alpha_4$ are the roots of $f(x) = 0$, find $|\alpha_1|^2 + |\alpha_2|^2 + |\alpha_3|^2 + |\alpha_4|^2$.

### Method 1: Shortcut, the derivative's quadratic factor is known
1. $4x^3 + 3ax^2 + 2bx = x(4x^2 + 3ax + 2b)$. Real coefficients mean $\pm i\sqrt3$ are both roots of the quadratic, so $4x^2 + 3ax + 2b = 4(x^2 + 3)$: $a = 0$, $b = 6$.
2. $f(1) = 1 + 6 + c = -9$ gives $c = -16$, so $f = x^4 + 6x^2 - 16 = (x^2 + 8)(x^2 - 2)$.
3. Roots $\pm 2\sqrt2 i$ and $\pm\sqrt2$: sum of squared moduli $8 + 8 + 2 + 2 = $ **20**.
4. Trap: $\sum \alpha_k^2 = 0 - 2 \cdot 6 = -12$ is the sum of squares, not of squared moduli.

### Check it by computer
```python
import numpy as np
r = np.roots([1, 0, 6, 0, -16])
print(round(sum(abs(z)**2 for z in r), 6))  # 20.0
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Vieta's formulas (Wikipedia)](https://en.wikipedia.org/wiki/Vieta%27s_formulas)

## M10 | num | Matrices · counting by determinant | 16 | m=4 part=Maths hint="Type a non-negative integer."
Count the matrices $A = \begin{pmatrix} 0 & 1 & c \\ 1 & a & d \\ 1 & b & e \end{pmatrix}$ with $a, b, c, d, e \in \{0, 1\}$ and $\det A \in \{-1, 1\}$.

### Method 1: Shortcut, expand and count cases
1. Expand along the first row: $\det A = -(e - d) + c(b - a) = (d - e) + c(b - a)$.
2. If $c = 0$: $\det = d - e = \pm1$ needs $d \ne e$ (2 ways), with $a, b$ free (4 ways): 8 matrices.
3. If $c = 1$: $\det = (d - e) + (b - a)$. It is $\pm1$ when exactly one of the brackets is $\pm1$ and the other 0: (2 ways for $d \ne e$)(2 ways for $a = b$) + (2)(2) = 8 matrices. (Both $\pm1$ gives 0 or $\pm2$.)
4. Total **16**.

### Check it by computer
```python
import itertools, numpy as np
n = sum(1 for a,b,c,d,e in itertools.product([0,1], repeat=5)
        if round(abs(np.linalg.det(np.array([[0,1,c],[1,a,d],[1,b,e]])))) == 1)
print(n)  # 16
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Determinant (Wikipedia)](https://en.wikipedia.org/wiki/Determinant)

## M11 | num | Combinatorics · counting with restrictions | 665 | m=4 part=Maths hint="Type a non-negative integer."
Nine students $s_1, \ldots, s_9$ are split into teams $X, Y, Z$ of sizes 2, 3 and 4. $s_1$ may not be in $X$ and $s_2$ may not be in $Y$. How many ways can the teams be formed?

### Method 1: Shortcut, inclusion and exclusion
1. With no restriction: $\dbinom92\dbinom73 = 36 \cdot 35 = 1260$.
2. $s_1 \in X$: $\dbinom81\dbinom73 = 8 \cdot 35 = 280$. $s_2 \in Y$: $\dbinom82\dbinom62 = 28 \cdot 15 = 420$.
3. Both: $s_1 \in X$, $s_2 \in Y$: $\dbinom71\dbinom62 = 7 \cdot 15 = 105$.
4. Allowed: $1260 - 280 - 420 + 105 = $ **665**.

### Check it by computer
```python
from itertools import combinations
S = set(range(1, 10)); n = 0
for X in combinations(S, 2):
    for Y in combinations(S - set(X), 3):
        if 1 not in X and 2 not in Y: n += 1
print(n)  # 665
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Inclusion–exclusion principle (Wikipedia)](https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle)

## M12 | num | Vectors · scalar triple product | 5 | m=4 part=Maths hint="Type a non-negative integer."
$\vec{OP} = \tfrac{\alpha - 1}{\alpha}\hat i + \hat j + \hat k$, $\vec{OQ} = \hat i + \tfrac{\beta - 1}{\beta}\hat j + \hat k$, $\vec{OR} = \hat i + \hat j + \tfrac12\hat k$, with $\alpha, \beta$ non-zero reals. If $(\vec{OP} \times \vec{OQ}) \cdot \vec{OR} = 0$ and the point $(\alpha, \beta, 2)$ lies on the plane $3x + 3y - z + l = 0$, find $l$.

### Method 1: Shortcut, the triple product gives $\alpha + \beta$
1. Put $p = 1 - \tfrac1\alpha$, $q = 1 - \tfrac1\beta$. The determinant with rows $(p, 1, 1)$, $(1, q, 1)$, $(1, 1, \tfrac12)$ is $\tfrac{pq}{2} - p - q + \tfrac32$.
2. Setting it to 0: $pq - 2p - 2q + 3 = 0$, that is $(p - 2)(q - 2) = 1$.
3. $p - 2 = -\tfrac{\alpha + 1}{\alpha}$, $q - 2 = -\tfrac{\beta+1}{\beta}$, so $(\alpha+1)(\beta+1) = \alpha\beta$ and $\alpha + \beta = -1$.
4. On the plane: $3(\alpha + \beta) - 2 + l = 0$, so $l = $ **5**.

### Check it by computer
```python
import sympy as sp
a, b, l = sp.symbols('a b l')
M = sp.Matrix([[(a-1)/a, 1, 1], [1, (b-1)/b, 1], [1, 1, sp.Rational(1,2)]])
bs = sp.solve(sp.simplify(M.det()), b)[0]
print(sp.simplify(a + bs), sp.solve(3*a + 3*bs - 2 + l, l))  # -1 [5]
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Triple product (Wikipedia)](https://en.wikipedia.org/wiki/Triple_product)

## M13 | num | Probability · mean and variance | 42 | m=4 part=Maths hint="Type a non-negative integer."
$X$ takes only the values 0, 1, 2, 3, 4, and the points $(x, P(X = x))$ for these five values lie on one straight line. The mean of $X$ is $\tfrac52$ and its variance is $\alpha$. Find $24\alpha$.

### Method 1: Shortcut, two equations for the line
1. Let $P(X = x) = mx + c$. Total probability: $10m + 5c = 1$. Mean: $30m + 10c = \tfrac52$.
2. Solve: $m = \tfrac1{20}$, $c = \tfrac1{10}$; the probabilities are $0.10, 0.15, 0.20, 0.25, 0.30$.
3. $E[X^2] = 0.15 + 0.8 + 2.25 + 4.8 = 8$, so $\alpha = 8 - \tfrac{25}{4} = \tfrac74$.
4. $24\alpha = $ **42**.

### Check it by computer
```python
from fractions import Fraction as F
p = [F(1,10) + F(1,20)*x for x in range(5)]
m = sum(x*q for x, q in enumerate(p)); v = sum(x*x*q for x, q in enumerate(p)) - m*m
print(sum(p), m, 24*v)  # 1 5/2 42
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Variance (Wikipedia)](https://en.wikipedia.org/wiki/Variance)

## M14 | mcq | Matrices · counting matrices with zero row and column sums | c | m=3 neg=1 part=Maths
$\alpha, \beta$ are the distinct roots of $x^2 + x - 1 = 0$ and $T = \{1, \alpha, \beta\}$. For a $3 \times 3$ matrix $M$, $R_i$ is the sum of row $i$ and $C_j$ the sum of column $j$. Match: (P) the number of matrices with all entries in $T$ and every $R_i = C_j = 0$; (Q) the number of symmetric matrices with all entries in $T$ and every $C_j = 0$; (R) for a skew-symmetric $M$ with $a_{ij} \in T$ for $i > j$, the number of real solutions $(x, y, z)$ of $M(x, y, z)^T = (a_{12}, 0, -a_{23})^T$; (S) for $M$ with all entries in $T$ and every $R_i = 0$, the absolute value of $\det M$. List-II: (1) 1, (2) 12, (3) infinite, (4) 6, (5) 0.
- (P)→(4), (Q)→(2), (R)→(5), (S)→(1)
- (P)→(2), (Q)→(4), (R)→(1), (S)→(5)
- (P)→(2), (Q)→(4), (R)→(3), (S)→(5)
- (P)→(1), (Q)→(5), (R)→(3), (S)→(4)

### Method 1: Shortcut, a zero sum forces one of each
1. $1 + \alpha + \beta = 1 - 1 = 0$, and no other three entries from $T$ add to 0 (for example $1 + 1 + x = 0$ needs $x = -2 \notin T$). So a zero row or column is a rearrangement of $1, \alpha, \beta$.
2. (P) Rows and columns all rearrangements: a $3 \times 3$ Latin square, of which there are 12. (P)→(2).
3. (Q) A symmetric Latin square of order 3: the diagonal must hold all three symbols, and then the rest is forced: $3! = 6$. (Q)→(4).
4. (R) A $3 \times 3$ skew-symmetric matrix with non-zero entries has rank 2 and kernel $(a_{23}, -a_{13}, a_{12})$. The right side dotted with it is $a_{12}a_{23} - a_{23}a_{12} = 0$, so the system is consistent with a line of solutions: infinite. (R)→(3).
5. (S) Every row sums to 0, so $M(1,1,1)^T = 0$ and $\det M = 0$. (S)→(5). **Answer (c).**

### Check it by computer
```python
import itertools
a = (-1 + 5**.5)/2; b = (-1 - 5**.5)/2; T = [1, a, b]
P = Q = 0
for e in itertools.product(range(3), repeat=9):
    M = [[T[e[3*i+j]] for j in range(3)] for i in range(3)]
    cols = all(abs(sum(M[i][j] for i in range(3))) < 1e-9 for j in range(3))
    rows = all(abs(sum(r)) < 1e-9 for r in M)
    P += rows and cols
    Q += cols and all(e[3*i+j] == e[3*j+i] for i in range(3) for j in range(3))
print(P, Q)  # 12 6
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Latin square (Wikipedia)](https://en.wikipedia.org/wiki/Latin_square)

## M15 | mcq | Coordinate geometry · circle touching a line | c | m=3 neg=1 part=Maths
The line $y = 2x$ touches a circle with centre $(0, \alpha)$, $\alpha > 0$, and radius $r$ at the point $A_1$. $B_1$ is the other end of the diameter through $A_1$, and $\alpha + r = 5 + \sqrt5$. Match: (P) $\alpha$, (Q) $r$, (R) $A_1$, (S) $B_1$ with List-II: (1) $(-2, 4)$, (2) $\sqrt5$, (3) $(-2, 6)$, (4) 5, (5) $(2, 4)$.
- (P)→(4), (Q)→(2), (R)→(1), (S)→(3)
- (P)→(2), (Q)→(4), (R)→(1), (S)→(3)
- (P)→(4), (Q)→(2), (R)→(5), (S)→(3)
- (P)→(2), (Q)→(4), (R)→(3), (S)→(5)

### Method 1: Shortcut, radius equals distance to the line
1. Distance from $(0, \alpha)$ to $2x - y = 0$ is $\alpha/\sqrt5 = r$. Then $\alpha(1 + \tfrac1{\sqrt5}) = 5 + \sqrt5 = \sqrt5(\sqrt5 + 1)$ gives $\alpha = 5$, $r = \sqrt5$.
2. $A_1$ is the foot of the perpendicular from $(0, 5)$ to $y = 2x$: $\tfrac{(0,5)\cdot(1,2)}{5}(1, 2) = (2, 4)$.
3. $B_1 = 2(0, 5) - (2, 4) = (-2, 6)$. **Answer (c).** (a) puts $A_1$ on the wrong side: $(-2, 4)$ is not on $y = 2x$.

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Tangent lines to circles (Wikipedia)](https://en.wikipedia.org/wiki/Tangent_lines_to_circles)

## M16 | mcq | 3D geometry · intersecting lines and their plane | c | m=3 neg=1 part=Maths
For real $\gamma$ the lines $L_1: \dfrac{x+11}{1} = \dfrac{y+21}{2} = \dfrac{z+29}{3}$ and $L_2: \dfrac{x+16}{3} = \dfrac{y+11}{2} = \dfrac{z+4}{\gamma}$ intersect at $R_1$. $O$ is the origin and $\hat n$ a unit normal to the plane of $L_1$ and $L_2$. Match: (P) $\gamma$, (Q) a possible $\hat n$, (R) $\vec{OR_1}$, (S) a possible value of $\vec{OR_1}\cdot\hat n$ with List-II: (1) $-\hat i - \hat j + \hat k$, (2) $\sqrt{3/2}$, (3) 1, (4) $\tfrac1{\sqrt6}\hat i - \tfrac2{\sqrt6}\hat j + \tfrac1{\sqrt6}\hat k$, (5) $\sqrt{2/3}$.
- (P)→(3), (Q)→(4), (R)→(1), (S)→(2)
- (P)→(5), (Q)→(4), (R)→(1), (S)→(2)
- (P)→(3), (Q)→(4), (R)→(1), (S)→(5)
- (P)→(3), (Q)→(1), (R)→(4), (S)→(5)

### Method 1: Shortcut, meet in $x$ and $y$, then fix $\gamma$
1. Points: $L_1 = (-11 + t, -21 + 2t, -29 + 3t)$, $L_2 = (-16 + 3s, -11 + 2s, -4 + \gamma s)$.
2. $x$: $t - 3s = -5$; $y$: $2t - 2s = 10$. So $t = 10$, $s = 5$, and $R_1 = (-1, -1, 1)$.
3. $z$: $1 = -4 + 5\gamma$ gives $\gamma = 1$.
4. Normal: $(1, 2, 3) \times (3, 2, 1) = (-4, 8, -4) \propto (1, -2, 1)$, so $\hat n = \pm\tfrac1{\sqrt6}(1, -2, 1)$.
5. $\vec{OR_1} \cdot \hat n = \pm\tfrac{-1 + 2 + 1}{\sqrt6} = \pm\tfrac{2}{\sqrt6} = \pm\sqrt{2/3}$. **Answer (c).**

### Check it by computer
```python
import numpy as np
R = np.array([-1, -1, 1]); n = np.cross([1,2,3], [3,2,1]); n = n/np.linalg.norm(n)
print(n*np.sqrt(6), abs(R@n), np.sqrt(2/3))
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Line–line intersection (Wikipedia)](https://en.wikipedia.org/wiki/Line%E2%80%93line_intersection)

## M17 | mcq | Functions · one-one, onto, differentiable | c | m=3 neg=1 part=Maths
$f(x) = x|x|\sin\tfrac1x$ for $x \ne 0$, $f(0) = 0$; $g(x) = 1 - 2x$ on $[0, \tfrac12]$ and 0 elsewhere. For real $a, b, c, d$ let $h(x) = af(x) + b\left(g(x) + g(\tfrac12 - x)\right) + c\left(x - g(x)\right) + dg(x)$. Match: (P) $a = 0, b = 1, c = 0, d = 0$; (Q) $a = 1, b = c = d = 0$; (R) $c = 1$, others 0; (S) $d = 1$, others 0, with List-II: (1) $h$ is one-one, (2) $h$ is onto, (3) $h$ is differentiable on $\mathbb R$, (4) the range of $h$ is $[0, 1]$, (5) the range of $h$ is $\{0, 1\}$.
- (P)→(4), (Q)→(3), (R)→(1), (S)→(2)
- (P)→(5), (Q)→(2), (R)→(4), (S)→(3)
- (P)→(5), (Q)→(3), (R)→(2), (S)→(4)
- (P)→(4), (Q)→(2), (R)→(1), (S)→(3)

### Method 1: Shortcut, test each case on the pieces of $g$
1. (P) On $[0, \tfrac12]$: $g(x) + g(\tfrac12 - x) = (1 - 2x) + 2x = 1$; elsewhere both terms are 0. Range $\{0, 1\}$: (P)→(5).
2. (Q) $h = f$. At 0: $\tfrac{f(t)}{t} = |t|\sin\tfrac1t \to 0$, and elsewhere $f$ is a product of smooth pieces, so $f$ is differentiable on $\mathbb R$: (Q)→(3). It is not onto: for large $|x|$, $f(x) \approx |x|$ is positive, and negative values occur only near 0, so $f$ is bounded below.
3. (R) $h(x) = x$ outside $[0, \tfrac12]$ and $3x - 1$ inside. The pieces cover $(-\infty, 0)$, $[-1, \tfrac12]$ and $(\tfrac12, \infty)$: all of $\mathbb R$, so onto; values in $[-1, 0)$ are taken twice, so not one-one. (R)→(2).
4. (S) $h = g$ has range $[0, 1]$: (S)→(4). **Answer (c).**

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Bijection, injection and surjection (Wikipedia)](https://en.wikipedia.org/wiki/Bijection,_injection_and_surjection)

## P1 | mcq | Units and dimensions · dimensionless groups | a | m=3 neg=1 part=Physics
A dimensionless quantity is built from the electron charge $e$, the permittivity of free space $\varepsilon_0$, Planck's constant $h$ and the speed of light $c$ as $e^\alpha\varepsilon_0^\beta h^\gamma c^\delta$. If $n$ is a non-zero integer, $(\alpha, \beta, \gamma, \delta)$ is
- $(2n, -n, -n, -n)$
- $(n, -n, -2n, -n)$
- $(n, -n, -n, -2n)$
- $(2n, -n, -2n, -2n)$

### Method 1: Shortcut, the fine-structure constant
1. The famous dimensionless combination is $\dfrac{e^2}{4\pi\varepsilon_0\hbar c} \propto \dfrac{e^2}{\varepsilon_0 h c}$, exponents $(2, -1, -1, -1)$.
2. Any power of it is also dimensionless, so $(2n, -n, -n, -n)$. **Answer (a).**
3. Check (b): $\dfrac{e}{\varepsilon_0 h^2 c}$ is not dimensionless because $e^2/\varepsilon_0$ has units of energy times length, and a single $e$ leaves a stray square root of that.

### Method 2: Solve the exponent equations
1. In SI base units: $[e] = \mathrm{A\,s}$, $[\varepsilon_0] = \mathrm{A^2 s^4 kg^{-1} m^{-3}}$, $[h] = \mathrm{kg\,m^2 s^{-1}}$, $[c] = \mathrm{m\,s^{-1}}$.
2. Setting the powers of A, kg, m and s to zero gives $\alpha = -2\beta$, $\gamma = \beta$, $\delta = \beta$; with $\beta = -n$ this is option (a).

### Check it by computer
```python
import sympy as sp
a, b, g, d = sp.symbols('a b g d')
# columns: A, kg, m, s
eqs = [a + 2*b, -b + g, -3*b + 2*g + d, a + 4*b - g - d]
print(sp.solve(eqs, [a, g, d], dict=True))  # a = -2b, g = b, d = b
```

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Fine-structure constant (Wikipedia)](https://en.wikipedia.org/wiki/Fine-structure_constant)

## P2 | mcq | Magnetism · line integral of the field of a wire | a | m=3 neg=1 part=Physics
An infinitely long wire on the $z$-axis carries current $I$ in the $+z$ direction. Find the magnitude of $\int \vec B \cdot d\vec l$ along the straight segment from $(-\sqrt3 a, a, 0)$ to $(a, a, 0)$.
- $7\mu_0 I/24$
- $7\mu_0 I/12$
- $\mu_0 I/8$
- $\mu_0 I/6$

### Method 1: Shortcut, the integral only counts the angle swept
1. $\vec B = \dfrac{\mu_0 I}{2\pi r}\hat\phi$ and $d\vec l \cdot \hat\phi = r\,d\phi$, so $\int \vec B \cdot d\vec l = \dfrac{\mu_0 I}{2\pi}\Delta\phi$.
2. The start point is at angle $150°$ from the $x$-axis, the end point at $45°$; the segment ($y = a$) does not pass the axis, so $|\Delta\phi| = 105° = \tfrac{7\pi}{12}$.
3. $\dfrac{\mu_0 I}{2\pi}\cdot\dfrac{7\pi}{12} = \dfrac{7\mu_0 I}{24}$. **Answer (a).** (b) forgets the $2\pi$ in the field; (c) and (d) use the wrong start angle.

### Check it by computer
```python
import numpy as np
a = 1.0; x = np.linspace(-np.sqrt(3)*a, a, 200001); y = a
Bx, By = -y/(x**2 + y**2), x/(x**2 + y**2)      # B in units of mu0 I / (2 pi)
val = np.trapezoid(Bx, x) / (2*np.pi)               # dl = (dx, 0)
print(abs(val), 7/24)
```

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Ampère's circuital law (Wikipedia)](https://en.wikipedia.org/wiki/Amp%C3%A8re%27s_circuital_law)

## P3 | mcq | Electrostatics · small oscillations on a hoop | b | m=3 neg=1 part=Physics
Two beads, each of charge $q$ and mass $m$, sit on a horizontal, frictionless, non-conducting circular hoop of radius $R$. One bead is glued in place; the other makes small oscillations about its equilibrium position along the hoop. Find the square of the angular frequency.
- $q^2/(4\pi\varepsilon_0 R^3 m)$
- $q^2/(32\pi\varepsilon_0 R^3 m)$
- $q^2/(8\pi\varepsilon_0 R^3 m)$
- $q^2/(16\pi\varepsilon_0 R^3 m)$

### Method 1: Shortcut, expand the energy about the far point
1. Equilibrium is diametrically opposite the fixed bead. Let $\theta$ be the angular displacement from there (about the hoop centre); the beads are then $2R\cos\tfrac\theta2$ apart.
2. $U = \dfrac{kq^2}{2R\cos(\theta/2)} \approx \dfrac{kq^2}{2R}\left(1 + \dfrac{\theta^2}{8}\right)$, so the "spring constant" in $\theta$ is $\dfrac{kq^2}{8R}$.
3. Kinetic energy $\tfrac12 mR^2\dot\theta^2$. So $\omega^2 = \dfrac{kq^2}{8R \cdot mR^2} = \dfrac{q^2}{32\pi\varepsilon_0 R^3 m}$. **Answer (b).**
4. The usual slip is to use the force at the chord's full length without the factor $\cos\tfrac\theta2$, which gives (d) or (c).

### Check it by computer
```python
import sympy as sp
th, k, q, R = sp.symbols('theta k q R', positive=True)
U = k*q**2/(2*R*sp.cos(th/2))
print(sp.simplify(sp.diff(U, th, 2).subs(th, 0)))  # k q^2/(8R), divide by m R^2
```

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Small oscillations, MIT OCW 8.03SC](https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/)

## P4 | mcq | Oscillations · SHM about a shifted centre | c | m=3 neg=1 part=Physics
A 5 kg block moves along $x$ under $F = (-20x + 10)$ N. At $t = 0$ it is at rest at $x = 1$ m. Find its position and momentum at $t = \tfrac\pi4$ s.
- $-0.5$ m, $5$ kg m/s
- $0.5$ m, $0$ kg m/s
- $0.5$ m, $-5$ kg m/s
- $-1$ m, $5$ kg m/s

### Method 1: Shortcut, SHM about $x = 0.5$
1. $F = -20(x - 0.5)$: SHM about $x_0 = 0.5$ m with $\omega = \sqrt{20/5} = 2$ rad/s.
2. Released from rest at amplitude 0.5 m: $x = 0.5 + 0.5\cos 2t$.
3. At $t = \tfrac\pi4$: $\cos\tfrac\pi2 = 0$, so $x = 0.5$ m (the centre), and $v = -\sin\tfrac\pi2 = -1$ m/s.
4. $p = 5 \times (-1) = -5$ kg m/s. **Answer (c).** (b) forgets that the block is fastest at the centre.

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Simple harmonic motion (Wikipedia)](https://en.wikipedia.org/wiki/Simple_harmonic_motion)

## P5 | msq | Modern physics · Bohr quantisation for a spring force | a;b;c | m=4 neg=2 part=Physics
A particle of mass $m$ moves in a circular orbit under the central force $F = -kr$ (potential $kr^2/2$). Bohr's rule gives $L = n\hbar$. If $v$ is the speed and $E$ the total energy, which are correct?
- $r^2 = n\hbar\sqrt{\dfrac{1}{mk}}$
- $v^2 = n\hbar\sqrt{\dfrac{k}{m^3}}$
- $\dfrac{L}{mr^2} = \sqrt{\dfrac km}$
- $E = \dfrac{n\hbar}{2}\sqrt{\dfrac km}$

### Method 1: Shortcut, every orbit has $\omega = \sqrt{k/m}$
1. $\dfrac{mv^2}{r} = kr$ gives $v = r\sqrt{k/m}$, so the angular speed is $\sqrt{k/m}$ whatever the radius. (c) is exactly this, since $L/(mr^2) = \omega$. True.
2. $L = mvr = r^2\sqrt{mk} = n\hbar$ gives $r^2 = n\hbar/\sqrt{mk}$: (a) true.
3. $v^2 = r^2 k/m = n\hbar\sqrt{k/m^3}$: (b) true.
4. $E = \tfrac12 mv^2 + \tfrac12 kr^2 = kr^2 = n\hbar\sqrt{k/m}$, twice the value in (d): false. **Answer (a), (b), (c).**

### Sources
- [Lesson: Hydrogen atom](/lessons/hydrogen-atom)
- [Bohr model (Wikipedia)](https://en.wikipedia.org/wiki/Bohr_model)

## P6 | msq | Waves · standing waves on a joined string | a;c;d | m=4 neg=2 part=Physics
Two strings, of mass per length $\mu$ and $4\mu$ and lengths $L$ and $2L$, are joined at O and tied to fixed ends P and Q (P to O is the light string, O to Q the heavy one), all under the same tension $T$. Let $\nu_0 = \dfrac1{2L}\sqrt{\dfrac T\mu}$. Which are correct?
- with a node at O, the lowest frequency of the composite string is $\nu_0$
- with an antinode at O, the lowest frequency is $2\nu_0$
- vibrating at the lowest frequency with a node at O, the string has 6 nodes including the ends
- no mode with an antinode at O is possible

### Method 1: Shortcut, match frequencies of the two halves
1. Wave speeds: $v_1 = \sqrt{T/\mu}$ on PO and $v_2 = v_1/2$ on OQ.
2. Node at O: each part is fixed at both ends. $f = \dfrac{n_1 v_1}{2L} = \dfrac{n_2 v_2}{4L} = \dfrac{n_2 v_1}{8L}$, so $n_2 = 4n_1$. Lowest: $n_1 = 1$, $f = \nu_0$. (a) true.
3. Nodes then: P and O on the light part, plus 4 loops on the heavy part, giving 3 more inside it and Q: $2 + 4 = 6$. (c) true.
4. Antinode at O: each part is fixed at one end and free-like at O, so $f = \dfrac{(2j+1)v_1}{4L} = \dfrac{(2k+1)v_1}{16L}$, which needs $4(2j+1) = 2k+1$: even equals odd, impossible. (d) true and (b) false. **Answer (a), (c), (d).**

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Standing wave (Wikipedia)](https://en.wikipedia.org/wiki/Standing_wave)

## P7 | msq | Optics · refraction at a curved surface with a mirror | a;b | m=4 neg=2 part=Physics
A glass beaker has a solid plano-convex base of refractive index 1.60: its convex surface (SPU, radius of curvature 9 cm) bulges upward, and its flat underside (STU) is a mirror. A liquid of index $n$ fills the beaker exactly up to the top of the bulge (level QPR through P). A point object O on the axis at height $h$ above the mirror (OT) forms its image on itself. Which are correct? (Treat the base as thin.)
- for $n = 1.42$, $h = 50$ cm
- for $n = 1.35$, $h = 36$ cm
- for $n = 1.45$, $h = 65$ cm
- for $n = 1.48$, $h = 85$ cm

### Method 1: Shortcut, light must hit the mirror normally
1. The image falls on the object only if the rays strike the flat mirror at right angles, so after the curved surface they travel parallel to the axis.
2. Near the axis the liquid is a flat layer of zero thickness at P, so in effect the light goes from the air (where the object is) into liquid through a flat face, then into glass at the curved face with liquid on the object side.
3. The flat face makes the object appear at depth $nh$ in the liquid. For parallel rays in the glass: $\dfrac{n}{nh} = \dfrac{1.6 - n}{9}$, so $h = \dfrac{9}{1.6 - n}$ cm.
4. $n = 1.42$: $h = 50$ ✓; $n = 1.35$: $h = 36$ ✓; $n = 1.45$: $h = 60 \ne 65$; $n = 1.48$: $h = 75 \ne 85$. **Answer (a), (b).**

### Check it by computer
```python
for n, h in [(1.42, 50), (1.35, 36), (1.45, 65), (1.48, 85)]:
    print(n, h, round(9/(1.6 - n), 2))
```

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [OpenStax University Physics 3, Images formed by refraction](https://openstax.org/books/university-physics-volume-3/pages/2-3-images-formed-by-refraction)

## P8 | num | Thermal physics · temperature-dependent specific heat | 25000 | m=4 part=Physics hint="Type a non-negative integer."
The specific heat capacity of a substance is $C = kT$ ($T$ absolute temperature, $k$ a constant in SI units). The heat needed to warm 1 kg from $-73$ °C to $27$ °C is $nk$. Find $n$ (take 0 K $= -273$ °C).

### Method 1: Shortcut, integrate $kT\,dT$
1. The range is 200 K to 300 K.
2. $Q = \int_{200}^{300} kT\,dT = \dfrac{k}{2}(300^2 - 200^2) = 25000\,k$.
3. $n = $ **25000**. Using Celsius temperatures by mistake gives a meaningless answer here.

### Sources
- [Lesson: Thermodynamics laws](/lessons/thermodynamics-laws)
- [Specific heat capacity (Wikipedia)](https://en.wikipedia.org/wiki/Specific_heat_capacity)

## P9 | num | Rotation · angular momentum conservation | 12 | m=4 part=Physics hint="Type a non-negative integer."
A disc of mass $M$ and radius $R$ can turn freely about its vertical axis. A light motor is fixed at a point on its rim, and a second disc of mass $M$ and radius $R/2$ is fixed to the motor's vertical shaft (the figure shows the small disc centred on the rim of the large one). Both start at rest. The motor makes the small disc turn at a steady angular speed $\omega$. The large disc then turns at $\omega/n$. Find $n$.

### Method 1: Shortcut, total angular momentum about the big axis stays zero
1. No external torque about the fixed vertical axis, so the total angular momentum about it stays 0.
2. Small disc: spin $\tfrac12 M(\tfrac R2)^2\omega = \tfrac{MR^2}{8}\omega$, plus the orbital part of its centre, $MR^2\Omega$, where $\Omega$ is the big disc's angular velocity.
3. Big disc: $\tfrac12MR^2\Omega$.
4. $\tfrac18\omega + \Omega + \tfrac12\Omega = 0$ gives $|\Omega| = \dfrac{\omega}{12}$, so $n = $ **12** (the big disc turns the other way).
5. This takes $\omega$ as the small disc's angular speed in the ground frame, which is how the official key reads it.

### Sources
- [Lesson: Angular momentum and spin](/lessons/angular-momentum-and-spin)
- [Angular momentum (Wikipedia)](https://en.wikipedia.org/wiki/Angular_momentum)

## P10 | num | Optics · polaroids and intensity | 8 | m=4 part=Physics hint="Type a non-negative integer."
A point source S emits unpolarised light uniformly in all directions. At points A and B the ratio of intensities $r = I_A/I_B$ is 2. Two polaroids with pass axes at 45° to each other are placed just before B. Find the new $r$.

### Method 1: Shortcut, half and then cos²
1. The first polaroid passes half of unpolarised light: $I_B/2$.
2. The second, at 45°, passes $\cos^2 45° = \tfrac12$ of that: $I_B/4$.
3. New ratio $= \dfrac{I_A}{I_B/4} = 4 \times 2 = $ **8**.

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Malus's law, Polarizer (Wikipedia)](https://en.wikipedia.org/wiki/Polarizer#Malus's_law_and_other_properties)

## P11 | num | Waves · Doppler effect | 200 | m=4 part=Physics hint="Type a non-negative integer."
A sound source of frequency 240 Hz and an observer each move at speed $v$ relative to the ground. When they move towards each other, the observer hears 288 Hz. When they move away from each other at the same speed, the observer hears $n$ Hz. Find $n$.

### Method 1: Shortcut, the two ratios are reciprocals
1. Approaching: $f' = f\dfrac{c + v}{c - v}$, so $\dfrac{c+v}{c-v} = \dfrac{288}{240} = 1.2$.
2. Receding: $f'' = f\dfrac{c - v}{c + v} = \dfrac{240}{1.2} = $ **200**.
3. No need to find $v$ (it is $c/11$).

### Check it by computer
```python
c = 343.0; v = c/11
print(240*(c+v)/(c-v), 240*(c-v)/(c+v))  # 288 and 200
```

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Doppler effect (Wikipedia)](https://en.wikipedia.org/wiki/Doppler_effect)

## P12 | num | Fluids · draining a tank through a pipe | 3 | m=4 part=Physics hint="Type a non-negative integer."
Two large identical tanks on top of a building of height $H$ hold water to height $h$. Each has the same small hole in its side near the bottom. Tank 2's hole is fitted with a pipe of the same bore that runs down to ground level. The times to empty the tanks are $t_1$ and $t_2$. If $H = \tfrac{16}{9}h$, find $t_1/t_2$.

### Method 1: Shortcut, the pipe adds $H$ to the head
1. Torricelli: water leaves tank 1 at $\sqrt{2gy}$ ($y$ = water depth), and leaves the pipe at $\sqrt{2g(y + H)}$ because the outlet is $H$ lower.
2. $A\,\dfrac{dy}{dt} = -a\sqrt{2g(y + \text{head})}$ integrates to $t \propto \sqrt{y_0 + \text{head}} - \sqrt{\text{head}}$.
3. $t_1 \propto \sqrt h$, $t_2 \propto \sqrt{h + H} - \sqrt H = \tfrac53\sqrt h - \tfrac43\sqrt h = \tfrac13\sqrt h$.
4. $t_1/t_2 = $ **3**.

### Check it by computer
```python
import math
h = 1; H = 16/9
print(math.sqrt(h)/(math.sqrt(h + H) - math.sqrt(H)))  # 3.0
```

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Torricelli's law (Wikipedia)](https://en.wikipedia.org/wiki/Torricelli%27s_law)

## P13 | num | Rotation · impulse giving pure rotation about a point | 18 | m=4 part=Physics hint="Type a non-negative integer."
A thin uniform rod of length $L$ lies on a frictionless horizontal table. A light string of length $L$ joins one end of the rod to a pivot O, and the rod lies in line with the string. A horizontal impulse $P$, perpendicular to the rod, is applied at distance $x = L/n$ from the rod's midpoint (on the side away from O). The rod and string then go round O together, the rod staying in line with the string. Find $n$.

### Method 1: Shortcut, the rod must turn about O as one rigid body
1. Just after the impulse the string must not need to pull sideways, so the rod moves as if pinned at O: its centre (at $\tfrac32L$ from O) has speed $v = \omega\cdot\tfrac32L$.
2. Impulse laws: $v = P/m$ and $\omega = \dfrac{Px}{mL^2/12}$.
3. $\dfrac Pm = \dfrac{12Px}{mL^2}\cdot\dfrac{3L}{2}$ gives $x = \dfrac{L}{18}$, so $n = $ **18**.

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Centre of percussion (Wikipedia)](https://en.wikipedia.org/wiki/Center_of_percussion)

## P14 | mcq | Thermodynamics · cycle on a P-T diagram | b | m=3 neg=1 part=Physics
One mole of a monatomic ideal gas goes round J→K→L→M→J. On the P-T diagram: J $(T_0, P_0)$ to K $(3T_0, P_0)$ at constant pressure; K to L $(3T_0, 2P_0)$ at constant temperature; L to M $(T_0, 2P_0)$ at constant pressure; M back to J at constant temperature. Match: (P) work done in the whole cycle; (Q) change in internal energy in JK; (R) heat given to the gas in KL; (S) change in internal energy in MJ, with List-II: (1) $RT_0 - 4RT_0\ln2$, (2) 0, (3) $3RT_0$, (4) $-2RT_0\ln2$, (5) $-3RT_0\ln2$.
- P→1, Q→3, R→5, S→4
- P→4, Q→3, R→5, S→2
- P→4, Q→1, R→2, S→2
- P→2, Q→5, R→3, S→4

### Method 1: Shortcut, isobars cancel, isotherms leave logs
1. Work on the isobars: JK gives $R(2T_0)$, LM gives $-R(2T_0)$; they cancel.
2. Isotherms: KL at $3T_0$ with pressure doubling: $W = 3RT_0\ln\tfrac12$. MJ at $T_0$ with pressure halving: $W = RT_0\ln2$. Total $-2RT_0\ln2$: P→4.
3. JK: $\Delta U = \tfrac32R(2T_0) = 3RT_0$: Q→3.
4. KL is isothermal, so $Q = W = -3RT_0\ln2$: R→5. MJ is isothermal: $\Delta U = 0$: S→2. **Answer (b).**

### Check it by computer
```python
import math
W = 2 - 3*math.log(2) - 2 + math.log(2)   # in units of R T0
print(W, -2*math.log(2))
```

### Sources
- [Lesson: Thermodynamics laws](/lessons/thermodynamics-laws)
- [Isothermal process (Wikipedia)](https://en.wikipedia.org/wiki/Isothermal_process)

## P15 | mcq | Capacitors · stacked plates with shorted pairs | c | m=3 neg=1 part=Physics
Four identical thin square plates $S_1, S_2, S_3, S_4$ (side $a$) stand parallel in that order, a distance $d \ll a$ apart; $C_0 = \varepsilon_0 a^2/d$. Match: (P) capacitance between $S_1$ and $S_4$ with $S_2, S_3$ unconnected; (Q) between $S_1$ and $S_4$ with $S_2$ joined to $S_3$; (R) between $S_1$ and $S_3$ with $S_2$ joined to $S_4$; (S) between $S_1$ and $S_2$ with $S_3$ joined to $S_1$ and $S_2$ joined to $S_4$, with List-II: (1) $3C_0$, (2) $C_0/2$, (3) $C_0/3$, (4) $2C_0/3$, (5) $2C_0$.
- P→3, Q→2, R→4, S→5
- P→2, Q→3, R→2, S→1
- P→3, Q→2, R→4, S→1
- P→3, Q→2, R→2, S→5

### Method 1: Shortcut, three gap capacitors and a node picture
1. Each gap is a capacitor $C_0$: $C_{12}, C_{23}, C_{34}$.
2. (P) Three in series: $C_0/3$. (Q) Joining $S_2$ to $S_3$ kills the middle gap; two in series: $C_0/2$.
3. (R) Nodes A $= S_1$, B $= S_3$, X $= S_2 = S_4$. $C_{12}$ is A to X; $C_{23}$ and $C_{34}$ are both X to B, in parallel ($2C_0$). Series with $C_0$: $\tfrac23C_0$.
4. (S) Nodes A $= S_1 = S_3$, B $= S_2 = S_4$: all three gaps join A and B, in parallel: $3C_0$. **Answer (c).**

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [OpenStax University Physics 2, Capacitors in series and parallel](https://openstax.org/books/university-physics-volume-2/pages/8-2-capacitors-in-series-and-in-parallel)

## P16 | mcq | Optics · deviation after one internal reflection in a sphere | a | m=3 neg=1 part=Physics
A ray hits a sphere of index $n$ at incidence $\theta_0$, refracts in at angle $\phi_0$, reflects once off the back surface and refracts out. Its total deviation from the incident direction is $\alpha$. Match: (P) $n = 2$, $\alpha = 180°$: all possible $\theta_0$; (Q) $n = \sqrt3$, $\alpha = 180°$: all possible $\theta_0$; (R) $n = \sqrt3$, $\alpha = 180°$: all possible $\phi_0$; (S) $n = \sqrt2$, $\theta_0 = 45°$: all possible $\alpha$, with List-II: (1) 30° and 0°, (2) 60° and 0°, (3) 45° and 0°, (4) 150°, (5) 0°.
- P→5, Q→2, R→1, S→4
- P→5, Q→1, R→2, S→4
- P→3, Q→2, R→1, S→4
- P→3, Q→1, R→2, S→5

### Method 1: Shortcut, the rainbow formula
1. With one internal reflection, $\alpha = 180° + 2\theta_0 - 4\phi_0$.
2. $\alpha = 180°$ needs $\theta_0 = 2\phi_0$; with Snell, $\sin2\phi_0 = n\sin\phi_0$, so $\phi_0 = 0$ or $\cos\phi_0 = n/2$.
3. (P) $n = 2$: $\cos\phi_0 = 1$, only $\phi_0 = \theta_0 = 0°$: (5).
4. (Q), (R) $n = \sqrt3$: $\phi_0 = 30°$ or $0°$, so $\theta_0 = 60°$ or $0°$: Q→2, R→1.
5. (S) $\sin\phi_0 = \sin45°/\sqrt2 = \tfrac12$, $\phi_0 = 30°$: $\alpha = 180 + 90 - 120 = 150°$: (4). **Answer (a).**

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Rainbow, mathematical derivation (Wikipedia)](https://en.wikipedia.org/wiki/Rainbow#Mathematical_derivation)

## P17 | mcq | Electromagnetic induction · RL growth then LC oscillation | a | m=3 neg=1 part=Physics
A 20 V ideal battery, $R_0 = 5\ \Omega$ and $L = 25$ mH form a loop through key $K_1$; a capacitor $C_0 = 10\ \mu$F with key $K_2$ is connected across the inductor. Both keys start open, capacitor uncharged. $K_1$ is closed: just after, the current in $R_0$ is $I_1$; after a long time it is $I_2$. Then $K_2$ is closed and $K_1$ opened at the same moment, and the capacitor voltage oscillates with amplitude $V_0$ and angular frequency $\omega_0$. Match: (P) $I_1$ in A, (Q) $I_2$ in A, (R) $\omega_0$ in krad/s, (S) $V_0$ in V, with List-II: (1) 0, (2) 2, (3) 4, (4) 20, (5) 200.
- P→1, Q→3, R→2, S→5
- P→1, Q→2, R→3, S→5
- P→1, Q→3, R→2, S→4
- P→2, Q→5, R→3, S→4

### Method 1: Shortcut, inductor current carries over into the LC loop
1. An inductor blocks a sudden change in current: $I_1 = 0$. In steady state it is a plain wire: $I_2 = 20/5 = 4$ A.
2. The LC loop: $\omega_0 = 1/\sqrt{LC} = 1/\sqrt{25\times10^{-3}\cdot10\times10^{-6}} = 2000$ rad/s $= 2$ krad/s.
3. Energy: $\tfrac12LI_2^2 = \tfrac12C V_0^2$, so $V_0 = I_2\sqrt{L/C} = 4 \times 50 = 200$ V. **Answer (a).**

### Check it by computer
```python
import math
L, C = 25e-3, 10e-6
print(20/5, 1/math.sqrt(L*C)/1000, 4*math.sqrt(L/C))  # 4.0 2.0 200.0
```

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [LC circuit (Wikipedia)](https://en.wikipedia.org/wiki/LC_circuit)

## C1 | mcq | Gaseous state · partial pressures and rms speed | d | m=3 neg=1 part=Chemistry
A closed vessel holds 10 g of ideal gas X at 300 K and 2 atm. At the same temperature 80 g of ideal gas Y is added and the pressure becomes 6 atm. Find the ratio of the rms speeds of X and Y at 300 K.
- $2\sqrt2 : \sqrt3$
- $2\sqrt2 : 1$
- $1 : 2$
- $2 : 1$

### Method 1: Shortcut, pressures give the mole ratio
1. Y adds 4 atm to X's 2 atm, so $n_Y = 2n_X$ (same $V$ and $T$).
2. $\dfrac{80}{M_Y} = 2 \cdot \dfrac{10}{M_X}$ gives $M_Y = 4M_X$.
3. $v_{rms} \propto 1/\sqrt M$, so $v_X : v_Y = \sqrt{M_Y/M_X} = 2 : 1$. **Answer (d).** (c) inverts the ratio; (a) and (b) use the mass ratio 8 directly.

### Sources
- [Lesson: Mole concept and stoichiometry](/lessons/mole-concept-and-stoichiometry)
- [Root-mean-square speed (Wikipedia)](https://en.wikipedia.org/wiki/Root-mean-square_speed)

## C2 | mcq | p-block chemistry · disproportionation of nitrous acid | a | m=3 neg=1 part=Chemistry
At room temperature, an aqueous solution of nitrous acid made in situ disproportionates. Which species form?
- $\mathrm{H_3O^+}$, $\mathrm{NO_3^-}$ and NO
- $\mathrm{H_3O^+}$, $\mathrm{NO_3^-}$ and $\mathrm{NO_2}$
- $\mathrm{H_3O^+}$, $\mathrm{NO^-}$ and $\mathrm{NO_2}$
- $\mathrm{H_3O^+}$, $\mathrm{NO_3^-}$ and $\mathrm{N_2O}$

### Method 1: Shortcut, N(+3) goes up to +5 and down to +2
1. $3\mathrm{HNO_2} \to \mathrm{HNO_3} + 2\mathrm{NO} + \mathrm{H_2O}$, and in water $\mathrm{HNO_3}$ gives $\mathrm{H_3O^+} + \mathrm{NO_3^-}$.
2. Electron check: one N rises by 2 (to +5), two N fall by 1 each (to +2). Balanced. **Answer (a).**
3. (b) and (c) need $\mathrm{NO_2}$ (+4), which is not the reduced partner here; (d) $\mathrm{N_2O}$ (+1) is not formed at room temperature.

### Sources
- [Lesson: Periodic table and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [Nitrous acid (Wikipedia)](https://en.wikipedia.org/wiki/Nitrous_acid)

## C3 | mcq | Biomolecules · structure of aspartame | b | m=3 neg=1 part=Chemistry
Aspartame is the dipeptide aspartyl-phenylalanine methyl ester. Which structure is it? (The paper draws four structures; we describe them.)
- an amide made from the side-chain carboxyl of aspartic acid and the amine of phenylalanine methyl ester, with aspartic acid's α-carboxyl left free
- an amide made from the α-carboxyl of aspartic acid and the amine of phenylalanine, with phenylalanine's carboxyl as the methyl ester and aspartic acid's side-chain COOH free
- phenylalanine as the N-terminal residue joined to aspartic acid, the methyl ester on aspartic acid's α-carboxyl
- an amide made from the α-carboxyl of aspartic acid and the amine of phenylalanine, but with the methyl ester on aspartic acid's side chain and phenylalanine's COOH free

### Method 1: Shortcut, read the name left to right
1. "Aspartyl-phenylalanine" means aspartic acid is the N-terminal residue: its α-COOH forms the peptide bond with the NH₂ of phenylalanine.
2. "Methyl ester" belongs to the last-named residue, so phenylalanine's COOH is $\mathrm{COOCH_3}$, and aspartic acid keeps its free amine and its side-chain COOH. That is (b). **Answer (b).**
3. (a) links through the side-chain (β) carboxyl, (c) reverses the order of the residues, and (d) puts the ester on the wrong acid.

### Sources
- [Lesson: Cell structure and biomolecules](/lessons/cell-structure-and-biomolecules)
- [Aspartame (Wikipedia)](https://en.wikipedia.org/wiki/Aspartame)

## C4 | mcq | Coordination chemistry · geometrical and ionisation isomers | c | m=3 neg=1 part=Chemistry
Choose the option in which each complex in Set-I shows geometrical isomerism and the two complexes in Set-II are ionisation isomers of each other (en = ethylenediamine).
- Set-I: $[\mathrm{Ni(CO)_4}]$, $[\mathrm{PdCl_2(PPh_3)_2}]$; Set-II: $[\mathrm{Co(NH_3)_5Cl}]\mathrm{SO_4}$, $[\mathrm{Co(NH_3)_5(SO_4)}]\mathrm{Cl}$
- Set-I: $[\mathrm{Co(en)(NH_3)_2Cl_2}]$, $[\mathrm{PdCl_2(PPh_3)_2}]$; Set-II: $[\mathrm{Co(NH_3)_6}][\mathrm{Cr(CN)_6}]$, $[\mathrm{Cr(NH_3)_6}][\mathrm{Co(CN)_6}]$
- Set-I: $[\mathrm{Co(NH_3)_3(NO_2)_3}]$, $[\mathrm{Co(en)_2Cl_2}]$; Set-II: $[\mathrm{Co(NH_3)_5Cl}]\mathrm{SO_4}$, $[\mathrm{Co(NH_3)_5(SO_4)}]\mathrm{Cl}$
- Set-I: $[\mathrm{Cr(NH_3)_5Cl}]\mathrm{Cl_2}$, $[\mathrm{Co(en)(NH_3)_2Cl_2}]$; Set-II: $[\mathrm{Cr(H_2O)_6}]\mathrm{Cl_3}$, $[\mathrm{Cr(H_2O)_5Cl}]\mathrm{Cl_2\cdot H_2O}$

### Method 1: Shortcut, strike out the misfits
1. (a) Tetrahedral $[\mathrm{Ni(CO)_4}]$ has no geometrical isomers: out.
2. (b) Swapping metals between cation and anion is coordination isomerism, not ionisation: out.
3. (d) $[\mathrm{Cr(NH_3)_5Cl}]^{2+}$ (MA₅B) has no geometrical isomers, and Set-II there shows hydrate isomerism: out.
4. (c) $\mathrm{MA_3B_3}$ has fac and mer forms, $[\mathrm{Co(en)_2Cl_2}]^+$ has cis and trans, and the sulfate/chloride pair swap an ion inside and outside the sphere: ionisation isomers. **Answer (c).**

### Sources
- [Lesson: Periodic table and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [Isomer, coordination compounds (Wikipedia)](https://en.wikipedia.org/wiki/Coordination_complex#Isomerism)

## C5 | msq | Atomic structure · Bohr model and uncertainty | a;b;c | m=4 neg=2 part=Chemistry
Which statements about electrons in an atom are correct?
- the uncertainty principle rules out definite paths for electrons
- an electron in a 2s orbital has lower energy than an electron infinitely far from the nucleus
- in Bohr's model the most negative energy is for $n = 1$, the most stable orbit
- in Bohr's model the speed of the electron increases with $n$

### Method 1: Shortcut, recall the Bohr formulas
1. (a) A definite path needs exact position and momentum together, which the uncertainty principle forbids. True.
2. (b) A bound electron has negative energy; at infinity the energy is zero. True.
3. (c) $E_n \propto -1/n^2$ is most negative at $n = 1$. True.
4. (d) $v_n \propto Z/n$ falls as $n$ grows. False. **Answer (a), (b), (c).**

### Sources
- [Lesson: Hydrogen atom](/lessons/hydrogen-atom)
- [Bohr model (Wikipedia)](https://en.wikipedia.org/wiki/Bohr_model)

## C6 | msq | Organic chemistry · cumene process and haloform reaction | a;b;d | m=4 neg=2 part=Chemistry
Isopropylbenzene with $\mathrm{O_2}$ and then $\mathrm{H_3O^+}$ gives phenol and a by-product P. P with 3 equivalents of $\mathrm{Cl_2}$ gives Q. Q with $\mathrm{Ca(OH)_2}$ gives R and a calcium salt S. Which are correct?
- P with R in the presence of KOH, then acid, gives $\mathrm{(CH_3)_2C(OH)CCl_3}$
- R with $\mathrm{O_2}$ in light gives phosgene
- Q with aqueous NaOH gives $\mathrm{Cl_3CCH_2OH}$ and $\mathrm{Cl_3CCOONa}$
- heating S gives P

### Method 1: Shortcut, name each letter first
1. Cumene process: P is acetone. Q is $\mathrm{CH_3COCCl_3}$. The haloform cleavage gives R $= \mathrm{CHCl_3}$ and S $=$ calcium acetate.
2. (a) Chloroform's $\mathrm{CCl_3^-}$ adds to acetone's C=O: chloretone, $\mathrm{(CH_3)_2C(OH)CCl_3}$. True.
3. (b) $\mathrm{2CHCl_3 + O_2} \xrightarrow{h\nu} \mathrm{2COCl_2 + 2HCl}$. True.
4. (c) Q with NaOH also does the haloform cleavage, giving $\mathrm{CHCl_3}$ and sodium acetate. The listed pair is what chloral gives in a Cannizzaro reaction. False.
5. (d) Dry distillation of calcium acetate gives acetone and $\mathrm{CaCO_3}$. True. **Answer (a), (b), (d).**

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Haloform reaction (Wikipedia)](https://en.wikipedia.org/wiki/Haloform_reaction)

## C7 | msq | Chemical bonding · octet rule | a;d | m=4 neg=2 part=Chemistry
In which options do at least three of the molecules obey the octet rule?
- $\mathrm{CO_2}$, $\mathrm{C_2H_4}$, NO and HCl
- $\mathrm{NO_2}$, $\mathrm{O_3}$, HCl and $\mathrm{H_2SO_4}$
- $\mathrm{BCl_3}$, NO, $\mathrm{NO_2}$ and $\mathrm{H_2SO_4}$
- $\mathrm{CO_2}$, $\mathrm{BCl_3}$, $\mathrm{O_3}$ and $\mathrm{C_2H_4}$

### Method 1: Shortcut, mark the three kinds of exception
1. Odd-electron molecules (NO, $\mathrm{NO_2}$) break the rule; so does electron-poor $\mathrm{BCl_3}$ (6 around B) and $\mathrm{H_2SO_4}$ in its usual drawing with 12 electrons round S.
2. (a): $\mathrm{CO_2}$, $\mathrm{C_2H_4}$, HCl obey: three. (d): $\mathrm{CO_2}$, $\mathrm{O_3}$, $\mathrm{C_2H_4}$ obey: three.
3. (b) has only $\mathrm{O_3}$ and HCl; (c) has none. **Answer (a), (d).**

### Sources
- [Lesson: Chemical bonding](/lessons/chemical-bonding)
- [Octet rule (Wikipedia)](https://en.wikipedia.org/wiki/Octet_rule)

## C8 | num | Thermodynamics · enthalpy change of an ideal gas | 8120 | m=4 part=Chemistry hint="Type a non-negative integer, in joules." note="The final key accepts 8000, 8120 or 8300."
Five moles of an ideal monatomic gas go from X (10 L, 335 K) to Y (20 L, 335 K) at constant temperature, then from Y to Z (20 L, 415 K) at constant volume. Only P-V work occurs. With $C_{V,m} = 12$ J K⁻¹ mol⁻¹ and $R = 8.3$ J K⁻¹ mol⁻¹, find the total change in enthalpy (in J) for X→Y→Z.

### Method 1: Shortcut, enthalpy of an ideal gas depends only on $T$
1. X→Y is isothermal, so $\Delta H = 0$ there.
2. Y→Z: $\Delta H = nC_{P,m}\Delta T = 5 \times (12 + 8.3) \times 80$.
3. $= 5 \times 20.3 \times 80 = $ **8120** J.
4. The key also accepts 8000 and 8300, the values from taking $C_P$ as 20 or as $\tfrac52R = 20.75$, because the given $C_V = 12$ is not exactly $\tfrac32 R$.

### Check it by computer
```python
print(5*(12 + 8.3)*80, 5*20*80, 5*2.5*8.3*80)  # 8120, 8000, 8300
```

### Sources
- [Lesson: Chemical thermodynamics and equilibrium](/lessons/chemical-thermodynamics-and-equilibrium)
- [Enthalpy (Wikipedia)](https://en.wikipedia.org/wiki/Enthalpy)

## C9 | num | Chemical kinetics · order from a mechanism | 3 | m=4 part=Chemistry hint="Type a non-negative integer."
$\mathrm{2H_2 + 2NO \to N_2 + 2H_2O}$ goes by: $\mathrm{2NO \rightleftharpoons N_2O_2}$ (fast equilibrium), $\mathrm{N_2O_2 + H_2 \to N_2O + H_2O}$ (slow), $\mathrm{N_2O + H_2 \to N_2 + H_2O}$ (fast). Find the order of the reaction.

### Method 1: Shortcut, slow step plus the pre-equilibrium
1. Rate $= k_2[\mathrm{N_2O_2}][\mathrm{H_2}]$.
2. The fast equilibrium gives $[\mathrm{N_2O_2}] = K[\mathrm{NO}]^2$.
3. Rate $= k_2K[\mathrm{NO}]^2[\mathrm{H_2}]$: order $2 + 1 = $ **3**.

### Sources
- [Lesson: Chemical kinetics and electrochemistry](/lessons/chemical-kinetics-and-electrochemistry)
- [Rate-determining step (Wikipedia)](https://en.wikipedia.org/wiki/Rate-determining_step)

## C10 | num | Organic chemistry · crossed aldol, Cannizzaro and ketals | 18 | m=4 part=Chemistry hint="Type a non-negative integer."
Acetaldehyde heated with excess formaldehyde and concentrated NaOH gives P and Q. P does not give Tollens' test; Q, after acidification, does. P with excess cyclohexanone and a little p-toluenesulfonic acid gives R. Find the number of $\mathrm{CH_2}$ groups plus the number of oxygen atoms in R.

### Method 1: Shortcut, pentaerythritol and its bis-ketal
1. Three crossed aldols put three $\mathrm{CH_2OH}$ groups on acetaldehyde's α-carbon; a crossed Cannizzaro with HCHO then reduces the CHO. P is pentaerythritol, $\mathrm{C(CH_2OH)_4}$; Q is sodium formate (formic acid reduces Tollens').
2. Each pair of $\mathrm{CH_2OH}$ groups forms a cyclic ketal with one cyclohexanone, so R is a dispiro bis-ketal with two cyclohexane rings.
3. $\mathrm{CH_2}$ groups: 4 from pentaerythritol plus 5 in each cyclohexane ring (the sixth carbon is the ketal carbon) $= 14$. Oxygens: 4.
4. Sum $= $ **18**.

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Pentaerythritol (Wikipedia)](https://en.wikipedia.org/wiki/Pentaerythritol)

## C11 | num | Coordination chemistry · 18-electron counting | 3 | m=4 part=Chemistry hint="Type a non-negative integer." note="The key counts metal valence electrons (the 18-electron sense of isoelectronic); counting every electron, only [Cr(CO)4]4− matches."
Among $\mathrm{V(CO)_6}$, $\mathrm{Cr(CO)_5}$, $\mathrm{Cu(CO)_3}$, $\mathrm{Mn(CO)_5}$, $\mathrm{Fe(CO)_5}$, $[\mathrm{Co(CO)_3}]^{3-}$, $[\mathrm{Cr(CO)_4}]^{4-}$ and $\mathrm{Ir(CO)_3}$, how many are isoelectronic with $\mathrm{Ni(CO)_4}$? (Atomic numbers: V 23, Cr 24, Mn 25, Fe 26, Co 27, Ni 28, Cu 29, Ir 77.)

### Method 1: Shortcut, count valence electrons, 2 per CO
1. $\mathrm{Ni(CO)_4}$: $10 + 8 = 18$.
2. $\mathrm{V(CO)_6}$ 17; $\mathrm{Cr(CO)_5}$ 16; $\mathrm{Cu(CO)_3}$ 17; $\mathrm{Mn(CO)_5}$ 17; $\mathrm{Fe(CO)_5}$ 18; $[\mathrm{Co(CO)_3}]^{3-}$ $9 + 6 + 3 = 18$; $[\mathrm{Cr(CO)_4}]^{4-}$ $6 + 8 + 4 = 18$; $\mathrm{Ir(CO)_3}$ 15.
3. Three reach 18. **3**.
4. Strictly, "isoelectronic" means the same total number of electrons; then only $[\mathrm{Cr(CO)_4}]^{4-}$ (84) matches $\mathrm{Ni(CO)_4}$ (84). The question intends the valence count.

### Check it by computer
```python
val = {'V':5,'Cr':6,'Cu':11,'Mn':7,'Fe':8,'Co':9,'Ir':9,'Ni':10}
sp = [('V',6,0),('Cr',5,0),('Cu',3,0),('Mn',5,0),('Fe',5,0),('Co',3,3),('Cr',4,4),('Ir',3,0)]
print(sum(1 for m, n, q in sp if val[m] + 2*n + q == 18))  # 3
```

### Sources
- [Lesson: Periodic table and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [18-electron rule (Wikipedia)](https://en.wikipedia.org/wiki/18-electron_rule)

## C12 | num | Biomolecules · fats and calcium soap | 909 | m=4 part=Chemistry hint="Type a non-negative integer, in grams."
$\mathrm{HC{\equiv}C(CH_2)_{15}CO_2Et}$ is treated with (i) $\mathrm{Hg^{2+}}$, $\mathrm{H_3O^+}$; (ii) Zn-Hg/HCl; (iii) $\mathrm{H_3O^+}$, heat, giving P. Glycerol reacts completely with excess P (acid catalyst) to give Q. Q with excess NaOH and then $\mathrm{CaCl_2}$ gives a calcium soap R quantitatively. Starting from 1 mol of Q, how many grams of R form? (H 1, C 12, O 16, Ca 40.)

### Method 1: Shortcut, P is stearic acid
1. Hydration gives the methyl ketone $\mathrm{CH_3CO(CH_2)_{15}CO_2Et}$; Clemmensen turns C=O into $\mathrm{CH_2}$; hydrolysis frees the acid: $\mathrm{CH_3(CH_2)_{16}COOH}$, stearic acid (18 carbons).
2. Q is glyceryl tristearate; 1 mol gives 3 mol stearate, which makes 1.5 mol of $\mathrm{(C_{17}H_{35}COO)_2Ca}$.
3. Molar mass of R: $\mathrm{C_{36}H_{70}O_4Ca} = 432 + 70 + 64 + 40 = 606$ g/mol.
4. $1.5 \times 606 = $ **909** g.

### Check it by computer
```python
M = 36*12 + 70*1 + 4*16 + 40
print(M, 1.5*M)  # 606 909.0
```

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Calcium stearate (Wikipedia)](https://en.wikipedia.org/wiki/Calcium_stearate)

## C13 | num | Coordination chemistry · magnetism from crystal field | 1 | m=4 part=Chemistry hint="Type a non-negative integer."
How many of these are diamagnetic: $[\mathrm{Mn(NH_3)_6}]^{3+}$, $[\mathrm{MnCl_6}]^{3-}$, $[\mathrm{FeF_6}]^{3-}$, $[\mathrm{CoF_6}]^{3-}$, $[\mathrm{Fe(NH_3)_6}]^{3+}$, $[\mathrm{Co(en)_3}]^{3+}$?

### Method 1: Shortcut, only a low-spin $d^6$ can pair everything
1. $\mathrm{Mn^{3+}}$ is $d^4$ and $\mathrm{Fe^{3+}}$ is $d^5$. In an octahedral field $d^4$ keeps at least 2 unpaired electrons (low spin $t_{2g}^4$) and $d^5$ keeps 1 or 5, so the four Mn and Fe complexes are all paramagnetic whatever the ligand.
2. $[\mathrm{CoF_6}]^{3-}$: $d^6$ with weak-field F⁻, high spin, 4 unpaired.
3. $[\mathrm{Co(en)_3}]^{3+}$: $d^6$ with strong-field en, $t_{2g}^6$, diamagnetic.
4. Total **1**.

### Sources
- [Lesson: Periodic table and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [Crystal field theory (Wikipedia)](https://en.wikipedia.org/wiki/Crystal_field_theory)

## C14 | mcq | Electrochemistry · conductometric titration curves | c | m=3 neg=1 part=Chemistry
A small volume of concentrated titrant is added in steps to a large volume of dilute titrate, and conductance is measured. Limiting ionic conductivities (mS m² mol⁻¹): Ag⁺ 6.2, K⁺ 7.4, Na⁺ 5.0, H⁺ 35.0, NO₃⁻ 7.2, Cl⁻ 7.6, SO₄²⁻ 16.0, OH⁻ 19.9, CH₃COO⁻ 4.1. Match the titrate/titrant pairs (P) KCl/AgNO₃, (Q) AgNO₃/KCl, (R) NaOH/HCl, (S) NaOH/CH₃COOH with the curve shapes of conductance against titrant volume: (1) dips slightly, rises slowly, then rises steeply; (2) falls steeply to a sharp minimum, then rises steeply; (3) falls gently, then rises; (4) rises gently, then rises steeply; (5) falls, then stays flat.
- P-4, Q-3, R-2, S-5
- P-2, Q-4, R-3, S-1
- P-3, Q-4, R-2, S-5
- P-4, Q-3, R-2, S-1

### Method 1: Shortcut, which ion replaces which before the end point
1. (P) AgCl precipitates: Cl⁻ (7.6) is replaced by NO₃⁻ (7.2), a gentle fall; after the end point excess AgNO₃ adds ions, a rise: (3).
2. (Q) Ag⁺ (6.2) is replaced by K⁺ (7.4), a gentle rise; then excess KCl, a steeper rise: (4).
3. (R) OH⁻ (19.9) is replaced by Cl⁻ (7.6), a steep fall; then excess H⁺ (35.0), a steep rise: (2).
4. (S) OH⁻ is replaced by acetate (4.1), a fall; excess acetic acid barely ionises, so the line stays flat: (5). **Answer (c).**

### Sources
- [Lesson: Chemical kinetics and electrochemistry](/lessons/chemical-kinetics-and-electrochemistry)
- [Conductometry (Wikipedia)](https://en.wikipedia.org/wiki/Conductometry)

## C15 | mcq | Chemical bonding · VSEPR shapes of xenon compounds | b | m=3 neg=1 part=Chemistry note="Strict VSEPR gives XeO2F2 one lone pair (see-saw), which matches no List-II entry exactly; the final key keeps (b), the only option that gets the other three right."
Using VSEPR, match (P) $\mathrm{XeF_2}$, (Q) $\mathrm{XeF_4}$, (R) $\mathrm{XeO_3}$, (S) $\mathrm{XeO_2F_2}$ with the electron-pair geometry and the number of lone pairs on Xe: (1) trigonal bipyramidal, two lone pairs; (2) tetrahedral, one lone pair; (3) octahedral, two lone pairs; (4) trigonal bipyramidal, no lone pair; (5) trigonal bipyramidal, three lone pairs.
- P-5, Q-2, R-3, S-1
- P-5, Q-3, R-2, S-4
- P-4, Q-3, R-2, S-1
- P-4, Q-2, R-5, S-3

### Method 1: Shortcut, count electron domains on Xe
1. $\mathrm{XeF_2}$: 2 bonds + 3 lone pairs = 5 domains, trigonal bipyramidal: (5).
2. $\mathrm{XeF_4}$: 4 bonds + 2 lone pairs = 6, octahedral: (3).
3. $\mathrm{XeO_3}$: 3 bonds + 1 lone pair = 4, tetrahedral: (2).
4. Only option (b) has P-5, Q-3 and R-2. **Answer (b).**
5. Honest check on (S): $\mathrm{XeO_2F_2}$ has 4 bonds and one lone pair (5 domains, see-saw shape), so entry (4)'s "no lone pair" is not exactly right; but no option pairs S with a correct entry, and the final key kept (b).

### Sources
- [Lesson: Chemical bonding](/lessons/chemical-bonding)
- [VSEPR theory (Wikipedia)](https://en.wikipedia.org/wiki/VSEPR_theory)

## C16 | mcq | Organic chemistry · multistep synthesis with protecting groups | a | m=3 neg=1 part=Chemistry
Match each sequence with its product. (P) cyclohexene: O₃/Zn; aq. NaOH, heat; ethylene glycol, PTSA; BH₃ then H₂O₂/NaOH; H₃O⁺; NaBH₄. (Q) 1-methylcyclohexene: the same six steps. (R) 2-methylcyclopent-2-en-1-one: ethylene glycol, PTSA; Hg(OAc)₂/H₂O then NaBH₄; H₃O⁺; NaBH₄. (S) 2-methylcyclopent-2-en-1-one: ethylene glycol, PTSA; BH₃ then H₂O₂/NaOH; H₃O⁺; NaBH₄. Products: (1) 2-methylcyclopentane-1,3-diol; (2) 3-(hydroxymethyl)-2-methylcyclopentan-1-ol; (3) 2-(hydroxymethyl)cyclopentan-1-ol; (4) 1-methylcyclopentane-1,2-diol; (5) 2-(1-hydroxyethyl)cyclopentan-1-ol.
- P-3, Q-5, R-4, S-1
- P-3, Q-2, R-4, S-1
- P-3, Q-5, R-1, S-4
- P-5, Q-2, R-4, S-1

### Method 1: Shortcut, protect the carbonyl, then hydrate the ring alkene
1. (P) Ozonolysis gives hexanedial; intramolecular aldol and dehydration give cyclopent-1-enecarbaldehyde. With the CHO protected, hydroboration puts OH on the ring carbon next door (anti-Markovnikov); deprotection and NaBH₄ give 2-(hydroxymethyl)cyclopentanol: (3).
2. (Q) Ozonolysis gives 6-oxoheptanal; aldol gives 1-acetylcyclopentene. The same steps give 2-acetylcyclopentanol and then 2-(1-hydroxyethyl)cyclopentanol: (5).
3. (R) Ketone protected; oxymercuration is Markovnikov, so OH goes on the methyl-bearing C2; deprotection and NaBH₄ give 1-methylcyclopentane-1,2-diol: (4).
4. (S) Hydroboration is anti-Markovnikov, so OH goes on C3; reduction gives 2-methylcyclopentane-1,3-diol: (1). **Answer (a).**

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Hydroboration–oxidation reaction (Wikipedia)](https://en.wikipedia.org/wiki/Hydroboration%E2%80%93oxidation_reaction)

## C17 | mcq | Organic chemistry · making nitrophenols | c | m=3 neg=1 part=Chemistry
Match each sequence with its phenolic product. (P) benzenesulfonic acid: molten NaOH then H₃O⁺; conc. HNO₃. (Q) nitrobenzene: conc. HNO₃/H₂SO₄; Sn/HCl; NaNO₂/HCl at 0 to 5 °C; H₂O; conc. HNO₃/H₂SO₄. (R) resorcinol (benzene-1,3-diol): conc. H₂SO₄; conc. HNO₃; H₃O⁺, heat. (S) toluene: KMnO₄/KOH, heat, then H₃O⁺; conc. HNO₃/H₂SO₄, heat; SOCl₂ then NH₃; Br₂/NaOH; NaNO₂/HCl at 0 to 5 °C; H₂O. Products: (1) 3,5-dinitrophenol; (2) 2,4-dinitrophenol; (3) 2,4,6-trinitrophenol; (4) 2-nitrobenzene-1,3-diol; (5) 2,4,6-trinitrobenzene-1,3-diol.
- P-2, Q-3, R-4, S-5
- P-2, Q-3, R-5, S-1
- P-3, Q-5, R-4, S-1
- P-3, Q-2, R-5, S-4

### Method 1: Shortcut, follow the directing groups
1. (P) Alkali fusion makes phenol; concentrated nitric acid nitrates all three activated positions: picric acid (3).
2. (Q) m-dinitrobenzene, then m-phenylenediamine, then both groups diazotised and hydrolysed: resorcinol, which nitrates to styphnic acid (5).
3. (R) Sulfonation blocks positions 4 and 6, nitration goes to C2 between the OH groups, and heating with acid removes the SO₃H groups: 2-nitroresorcinol (4).
4. (S) Benzoic acid nitrates twice at the meta positions; amide, then Hofmann degradation gives 3,5-dinitroaniline, which becomes 3,5-dinitrophenol (1). **Answer (c).**

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Picric acid (Wikipedia)](https://en.wikipedia.org/wiki/Picric_acid)
