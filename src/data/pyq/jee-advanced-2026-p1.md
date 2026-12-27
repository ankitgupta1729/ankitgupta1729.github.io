---
id: jee-advanced-2026-p1
exam: iit-jee
year: 2026
subject: Physics, Chemistry and Mathematics
title: JEE Advanced 2026, Paper 1
paper: https://jeeadv.ac.in/documents/p1_english.pdf
source: official
status: verified
key: Every answer was checked against the final answer key for Paper 1 published by the organising institute at https://jeeadv.ac.in/documents/p1_solutions_final.pdf (see the notes on the questions where the key accepts two options).
marking: Three parts (Mathematics, Physics, Chemistry) of 16 questions and 60 marks each, 180 in all. In each part, Section 1 (Q1 to Q4) is single correct, +3 right, 0 blank, −1 wrong. Section 2 (Q5 to Q8) is one or more correct, +4 only if all the correct options and nothing else are chosen; +3 if all four options are correct and exactly three are chosen; +2 if three or more are correct and exactly two correct ones are chosen; +1 if two or more are correct and exactly one correct one is chosen; 0 blank; −1 in every other case (any wrong option chosen). Section 3 (Q9 to Q12) asks for a number, +4 if it is in the key's range, 0 otherwise, no negative marks. Section 4 (Q13 to Q16) is list matching with one correct option, +4 right, 0 blank, −1 wrong.
notes: Questions are restated in our own words with their exact data; open the official paper for the exact wording, figures and chemical structures. The paper prints Mathematics first, then Physics, then Chemistry; we number them M1 to M16, P1 to P16 and C1 to C16 in that order. Figures are described in words or redrawn.
---

## M1 | mcq | Calculus · monotonicity and extrema | d | m=3 neg=1 part=Maths
For $x > 0$ let $f(x) = \sqrt{x}\,\ln x - x + 1$. Which statement is true?
- $f'$ is decreasing on $(0, 1)$
- $f$ has a local maximum at some $a \in (0, \infty)$
- $f$ has a local minimum at some $b \in (0, \infty)$
- $f$ has neither a local maximum nor a local minimum on $(0, \infty)$

### Method 1: Shortcut, find the sign of $f'$
1. $f'(x) = \dfrac{\ln x}{2\sqrt{x}} + \dfrac{1}{\sqrt x} - 1 = \dfrac{\tfrac12\ln x + 1 - \sqrt x}{\sqrt x}$.
2. Put $x = t^2$ ($t > 0$): the numerator is $g(t) = \ln t + 1 - t$. Since $\ln t \le t - 1$ with equality only at $t = 1$, $g(t) \le 0$ and is zero only at $t = 1$.
3. So $f'(x) \le 0$ everywhere and vanishes only at $x = 1$. $f$ is strictly decreasing, with a stationary point at $x = 1$ that is not an extremum. **Answer (d).**

### Method 2: Rule out (a)
1. $f'' $ at $x = 0.5$ is about $0.49 > 0$, and $f'(x) \to -\infty$ as $x \to 0^+$ while $f'(1) = 0$: $f'$ rises on $(0, 1)$, so (a) is false.
2. With $f' \le 0$ throughout, there is no turning point, so (b) and (c) fail too.

### Check it by computer
```python
import numpy as np
x = np.linspace(0.01, 20, 200000)
fp = (0.5*np.log(x) + 1 - np.sqrt(x))/np.sqrt(x)
print(fp.max() <= 1e-9, x[fp.argmax()].round(3))  # True 1.0
```

### Plot
{"x":[0.05,6],"y":[-2,0.5],"fns":[{"f":"(0.5*Math.log(x)+1-Math.sqrt(x))/Math.sqrt(x)","label":"f'(x)"}],"note":"f' touches 0 at x = 1 but never becomes positive."}

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [MIT OCW 18.01SC Single Variable Calculus](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/)

## M2 | mcq | Coordinate geometry · circles and tangents | c | m=3 neg=1 part=Maths
$P$ is the point on $y = x^2$ where the tangent has slope 4. $Q$ is the first-quadrant point of $x^2 + y^2 = 2$ where the tangent has slope $-1$. $R$ is the first-quadrant point of $x^2 + 4y^2 = 8$ where the tangent has slope $-\tfrac12$. Find the radius of the circle through $P$, $Q$, $R$.
- $\sqrt{10}$
- $\sqrt{5}$
- $\sqrt{5/2}$
- $2\sqrt{5}$

### Method 1: Shortcut, find the points, then notice a right angle
1. $y' = 2x = 4$ gives $P = (2, 4)$. On the circle, slope $-x/y = -1$ gives $x = y$, so $Q = (1, 1)$. On the ellipse, slope $-x/(4y) = -\tfrac12$ gives $x = 2y$, so $8y^2 = 8$ and $R = (2, 1)$.
2. $QR$ is horizontal and $RP$ is vertical, so the angle at $R$ is $90^\circ$ and $PQ$ is a diameter.
3. $PQ = \sqrt{1^2 + 3^2} = \sqrt{10}$, so the radius is $\sqrt{10}/2 = \sqrt{5/2}$. **Answer (c).**

### Method 2: Centre directly
1. The centre is the midpoint of $PQ$, $(1.5, 2.5)$. Its distance to $R$ is $\sqrt{0.25 + 2.25} = \sqrt{2.5}$, the same radius.
2. (a) is the diameter, a common slip; (b) and (d) come from wrong points.

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Thales's theorem](https://en.wikipedia.org/wiki/Thales%27s_theorem)

## M3 | mcq | Matrices · elementary row operations | b | m=3 neg=1 part=Maths
Which $3\times 3$ matrix can be obtained from the identity matrix $I_3$ by elementary row operations? (a) all nine entries 1; (b) rows $(1,1,1), (2,3,4), (1,2,1)$; (c) rows $(1,1,1), (2,3,4), (2,5,8)$; (d) rows $(1,1,1), (-1,1,2), (0,2,3)$.
- all entries 1
- rows (1,1,1), (2,3,4), (1,2,1)
- rows (1,1,1), (2,3,4), (2,5,8)
- rows (1,1,1), (-1,1,2), (0,2,3)

### Method 1: Shortcut, row operations keep a matrix invertible
1. Each elementary row operation multiplies the determinant by a non-zero number, so anything reached from $I_3$ has non-zero determinant; and every invertible matrix can be reached.
2. Determinants: (a) $0$; (b) $-2$; (c) $0$; (d) $0$ (row 3 = row 1 + row 2).
3. Only (b) is invertible. **Answer (b).**

### Check it by computer
```python
import numpy as np
for M in ([[1,1,1]]*3, [[1,1,1],[2,3,4],[1,2,1]], [[1,1,1],[2,3,4],[2,5,8]], [[1,1,1],[-1,1,2],[0,2,3]]):
    print(round(np.linalg.det(M), 6))  # 0, -2, 0, 0
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Elementary matrix](https://en.wikipedia.org/wiki/Elementary_matrix)

## M4 | mcq | Trigonometry · inverse functions | c | m=3 neg=1 part=Maths
With principal values, evaluate $\cot^{-1}(\cot(-11)) + 10\sin\!\big(2\cos^{-1}\tfrac{1}{\sqrt2}\big) + 10\sin(2\tan^{-1}2)$.
- $3\pi + 7$
- $7$
- $4\pi + 7$
- $3\pi - 5$

### Method 1: Shortcut, shift into the principal range
1. $\cot^{-1}$ takes values in $(0, \pi)$ and $\cot$ has period $\pi$. $-11 + 4\pi \approx 1.566$ lies in $(0, \pi)$, so the first term is $4\pi - 11$.
2. $\cos^{-1}\tfrac1{\sqrt2} = \tfrac\pi4$, so $10\sin\tfrac\pi2 = 10$.
3. $\sin(2\theta) = \dfrac{2\tan\theta}{1 + \tan^2\theta} = \dfrac{4}{5}$ for $\tan\theta = 2$, so the last term is $8$.
4. Total $4\pi - 11 + 10 + 8 = 4\pi + 7$. **Answer (c).** Using $3\pi$ (option a) leaves $-11 + 3\pi < 0$, outside the range.

### Check it by computer
```python
import math
t = math.pi/2 - math.atan(1/math.tan(-11))   # principal arccot in (0, pi)
print(t + 10*math.sin(2*math.acos(2**-0.5)) + 10*math.sin(2*math.atan(2)), 4*math.pi + 7)
```

### Sources
- [Inverse trigonometric functions](https://en.wikipedia.org/wiki/Inverse_trigonometric_functions)
- [NCERT Mathematics Class 12, Chapter 2](https://ncert.nic.in/textbook.php?lemh1=2-6)

## M5 | msq | Probability · independence | a;c | m=4 neg=1 part=Maths
Box I has 6 red and 9 green balls; Box II has 8 red and 12 green. All 35 balls are mixed and one is drawn. $E_1$, $E_2$: the ball came from Box I, Box II; $F_1$, $F_2$: it is red, green. Which are true?
- $E_1$ and $F_1$ are independent
- $E_2$ and $F_2$ are dependent
- $P(F_1 \mid E_1) = P(F_1 \mid E_2)$
- $P(F_1 \mid E_1) > P(F_2 \mid E_2)$

### Method 1: Shortcut, both boxes are 40% red
1. Box I is $6/15 = 2/5$ red and Box II is $8/20 = 2/5$ red. Knowing the box does not change the chance of red, so colour and box are independent: (a) true, (b) false, (c) true.
2. $P(F_1 \mid E_1) = 2/5$ while $P(F_2 \mid E_2) = 12/20 = 3/5$, so (d) is false. **Answer (a), (c).**

### Method 2: Check the product rule
1. $P(E_1) = 15/35$, $P(F_1) = 14/35$, $P(E_1 F_1) = 6/35$, and $\tfrac{15}{35}\cdot\tfrac{14}{35} = \tfrac{6}{35}$. Independent.
2. $P(E_2)P(F_2) = \tfrac{20}{35}\cdot\tfrac{21}{35} = \tfrac{12}{35} = P(E_2F_2)$. Also independent, so (b) fails.

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Independence (probability theory)](https://en.wikipedia.org/wiki/Independence_(probability_theory))

## M6 | msq | 3D geometry · planes | a;d | m=4 neg=1 part=Maths
Plane $\mathcal P$ contains the line $\dfrac{x-1}{2} = \dfrac{y-3}{3} = \dfrac{z+2}{1}$ and is perpendicular to $x + 2y + 3z = 4$. Plane $\mathcal P_1$ through $(4, 2, 2)$ is parallel to $\mathcal P$. Which are true?
- $\mathcal P$ is $7x - 5y + z = -10$
- the distance between $\mathcal P$ and $\mathcal P_1$ is 30
- the distance of the origin from $\mathcal P$ is $2\sqrt3$
- the acute angle between $\mathcal P$ and $2x + 2y + z = 3$ is $\cos^{-1}\dfrac{1}{3\sqrt3}$

### Method 1: Shortcut, normal = cross product
1. The normal is perpendicular to the line's direction $(2, 3, 1)$ and to $(1, 2, 3)$: $(2,3,1)\times(1,2,3) = (7, -5, 1)$.
2. Through $(1, 3, -2)$: $7 - 15 - 2 = -10$, so $\mathcal P: 7x - 5y + z = -10$. (a) true.
3. $|\vec n| = \sqrt{75} = 5\sqrt3$. $\mathcal P_1$: $7x - 5y + z = 20$. Gap $= 30/(5\sqrt3) = 2\sqrt3$, not 30: (b) false. Origin: $10/(5\sqrt3) = 2/\sqrt3$: (c) false.
4. $\cos\theta = \dfrac{|14 - 10 + 1|}{5\sqrt3\cdot 3} = \dfrac{1}{3\sqrt3}$: (d) true. **Answer (a), (d).**

### Check it by computer
```python
import numpy as np
n = np.cross([2,3,1], [1,2,3]); N = np.linalg.norm(n)
print(n, n@[1,3,-2], 30/N, 10/N, abs(n@[2,2,1])/(N*3), 1/(3*3**0.5))
```

### Sources
- [NCERT Mathematics Class 12, Three Dimensional Geometry](https://ncert.nic.in/textbook.php?lemh2=5-5)
- [Plane (mathematics)](https://en.wikipedia.org/wiki/Plane_(mathematics))

## M7 | msq | Calculus · continuity and differentiability | b;d | m=4 neg=1 part=Maths
$f : \mathbb R \to \mathbb R$ is any function and $g(x) = x f(x)$. Which are true?
- $g$ is always continuous at $0$
- if $f$ is continuous at $0$, then $g$ is differentiable at $0$
- if $g$ is differentiable at $0$, then $f$ is continuous at $0$
- if $g$ is differentiable at $0$, then $\lim_{x\to0} f(x)$ exists

### Method 1: Shortcut, the difference quotient of $g$ at 0 is $f$
1. $g(0) = 0$, so $\dfrac{g(h) - g(0)}{h} = f(h)$. Hence $g'(0)$ exists exactly when $\lim_{h\to0} f(h)$ exists. That gives (d) at once.
2. If $f$ is continuous at 0, this limit is $f(0)$, so $g'(0) = f(0)$: (b) true.
3. (c) fails: take $f(x) = 0$ for $x \ne 0$ and $f(0) = 1$. Then $g \equiv 0$ is differentiable, but $f$ jumps at 0.
4. (a) fails: take $f(x) = 1/x$ for $x \ne 0$, $f(0) = 0$. Then $g = 1$ away from 0 but $g(0) = 0$. **Answer (b), (d).**

### Sources
- [Lesson: Limits, continuity, differentiability](/lessons/limits-continuity-differentiability)
- [Derivative (definition)](https://en.wikipedia.org/wiki/Derivative)

## M8 | msq | Matrices · powers and systems | a;c;d | m=4 neg=1 part=Maths
$M = \begin{pmatrix}2 & -1\\ 1 & 0\end{pmatrix}$, $M^{26} = \begin{pmatrix}p & q\\ r & s\end{pmatrix}$ and $\sum_{k=1}^{26} M^k = \begin{pmatrix}a & b\\ c & d\end{pmatrix}$. Which are true?
- there is an invertible real $2\times2$ matrix $N$ with $MN = N\begin{pmatrix}1&1\\0&1\end{pmatrix}$
- $a = 378$
- for all integers $m, n$ there are unique integers $x, y$ with $px + qy = m$, $rx + sy = n$
- for every real $t > 0$ the system $(a+t)x + by = 1$, $cx + (d+t)y = -1$ has a unique solution

### Method 1: Shortcut, write $M = I + A$ with $A^2 = 0$
1. $A = M - I = \begin{pmatrix}1&-1\\1&-1\end{pmatrix}$ and $A^2 = 0$. So $M^k = I + kA = \begin{pmatrix}1+k & -k\\ k & 1-k\end{pmatrix}$.
2. (a): $M \ne I$ has the single eigenvalue 1 (trace 2, determinant 1), so it is similar to the Jordan block $\begin{pmatrix}1&1\\0&1\end{pmatrix}$. True.
3. (b): $a = \sum_{k=1}^{26}(1+k) = 26 + 351 = 377$, not 378. False.
4. (c): $M^{26} = \begin{pmatrix}27&-26\\26&-25\end{pmatrix}$ has determinant 1, so its inverse has integer entries and $(x, y) = M^{-26}(m, n)$ is the unique integer solution. True.
5. (d): $S = 26I + 351A$ and $\det(S + tI) = (26+t)^2 - 0 = (26 + t)^2$ (since $A$ has trace 0 and determinant 0, the cross terms cancel). It is positive for $t > 0$. True. **Answer (a), (c), (d).**

### Check it by computer
```python
import sympy as sp
M = sp.Matrix([[2,-1],[1,0]]); t = sp.symbols('t')
S = sum((M**k for k in range(1,27)), sp.zeros(2))
print(M**26, S, (M**26).det(), sp.factor((S + t*sp.eye(2)).det()))
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Jordan normal form](https://en.wikipedia.org/wiki/Jordan_normal_form)

## M9 | num | Sets and relations · equivalence relations | 2520 | m=4 part=Maths
$S = \{1, 2, \dots, 10\}$. How many equivalence relations on $S$ contain exactly 42 ordered pairs?

### Method 1: Shortcut, an equivalence relation is a partition; count squares
1. An equivalence relation with classes of sizes $n_1, \dots, n_k$ has $n_1^2 + \dots + n_k^2$ pairs. We need $\sum n_i = 10$ and $\sum n_i^2 = 42$.
2. Search the partitions of 10: only $6+2+1+1$ ($36+4+1+1$) and $5+4+1$ ($25+16+1$) work.
3. Sizes 6, 2, 1, 1: $\dfrac{10!}{6!\,2!\,1!\,1!\cdot 2!} = 1260$ (the $2!$ at the end because the two singletons are interchangeable).
4. Sizes 5, 4, 1: $\dfrac{10!}{5!\,4!\,1!} = 1260$. Total **2520**.

### Check it by computer
```python
from sympy.utilities.iterables import multiset_partitions
print(sum(1 for p in multiset_partitions(list(range(10))) if sum(len(b)**2 for b in p) == 42))  # 2520
```

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Equivalence relation](https://en.wikipedia.org/wiki/Equivalence_relation)

## M10 | num | Calculus · continuity and differentiability | 5 | m=4 part=Maths
On $(-\tfrac\pi2, \tfrac\pi2)$ let $f(x) = (|x| + |x - 1|)\sin x + [x\sin x]$, where $[t]$ is the greatest integer $\le t$. $\alpha$ is the number of points where $f$ is discontinuous and $\beta$ the number where it is not differentiable. Find $\alpha + \beta$.

### Method 1: Shortcut, look where each piece breaks
1. $x\sin x$ is even, $\ge 0$, and rises from 0 to almost $\pi/2 \approx 1.57$ at the ends. So $[x\sin x]$ is 0 or 1, and jumps where $x\sin x = 1$, at $x \approx \pm1.114$. Two jumps: $\alpha = 2$, and $f$ is not differentiable there either.
2. $|x|\sin x$ is differentiable at 0 (both one-sided derivatives are 0, because $\sin x$ also vanishes there).
3. $|x - 1|\sin x$ has a corner at $x = 1$ since $\sin 1 \ne 0$: one-sided slopes differ by $2\sin 1$. And $1 < \pi/2$, so this point is inside.
4. $\beta = 2 + 1 = 3$, so $\alpha + \beta = $ **5**.

### Check it by computer
```python
from scipy.optimize import brentq
import math
r = brentq(lambda x: x*math.sin(x) - 1, 0.5, 1.5)
print(r, r < math.pi/2, 1 < math.pi/2)   # 1.114..., True, True -> alpha=2, beta=3
```

### Sources
- [Lesson: Limits, continuity, differentiability](/lessons/limits-continuity-differentiability)
- [Floor and ceiling functions](https://en.wikipedia.org/wiki/Floor_and_ceiling_functions)

## M11 | num | Combinatorics · distributions with limits | 206 | m=4 part=Maths
10 identical red pens and 14 identical blue pens are shared among 4 people so that each gets exactly 6 pens. In how many ways?

### Method 1: Shortcut, only the red counts matter
1. Once each person's number of red pens $r_i$ is fixed, their blue count is $6 - r_i$. So count solutions of $r_1 + r_2 + r_3 + r_4 = 10$ with $0 \le r_i \le 6$.
2. Without the cap: $\binom{13}{3} = 286$. Remove those with some $r_i \ge 7$: set $r_i' = r_i - 7$, sum 3, $\binom63 = 20$ each, 4 choices of $i$ (two can't both exceed 6).
3. $286 - 80 = $ **206**. (The blue total is automatically $24 - 10 = 14$.)

### Check it by computer
```python
import itertools
print(sum(1 for r in itertools.product(range(7), repeat=4) if sum(r) == 10))  # 206
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Stars and bars](https://en.wikipedia.org/wiki/Stars_and_bars_(combinatorics))

## M12 | num | Trigonometry · products of cosines | 3.9..4.1 | m=4 part=Maths
$\alpha = \prod_{k\in\{1,3,9,27,81\}} \left(1 - 2\cos\dfrac{k\pi}{11}\right)$. Find $5 - \alpha^2$.

### Method 1: Shortcut, reduce the angles, then use $1 - 2\cos\theta = -\dfrac{\cos(3\theta/2)}{\cos(\theta/2)}$
1. Reduce modulo $2\pi$: $27\pi/11 \to 5\pi/11$ and $81\pi/11 \to 15\pi/11$, whose cosine equals $\cos(7\pi/11)$. So $\alpha = \prod_{k = 1,3,5,7,9}\left(1 - 2\cos\tfrac{k\pi}{11}\right)$.
2. From $\cos 3\phi = \cos\phi\,(4\cos^2\phi - 3)$ with $\phi = \theta/2$: $\cos\tfrac{3\theta}{2} = \cos\tfrac\theta2\,(2\cos\theta - 1)$, which is the identity in the title.
3. So $\alpha = (-1)^5\dfrac{\prod\cos(3k\pi/22)}{\prod\cos(k\pi/22)}$. The angles $3k\pi/22$ are $3, 9, 15, 21, 27$ (times $\pi/22$), and $\cos\tfrac{15\pi}{22} = -\cos\tfrac{7\pi}{22}$, $\cos\tfrac{21\pi}{22} = -\cos\tfrac{\pi}{22}$, $\cos\tfrac{27\pi}{22} = -\cos\tfrac{5\pi}{22}$.
4. The numerator is $(-1)^3$ times the denominator, so $\alpha = (-1)^5(-1)^3 = 1$ and $5 - \alpha^2 = $ **4**, inside the key's range 3.9 to 4.1.

### Check it by computer
```python
import math
a = 1
for k in (1, 3, 9, 27, 81):
    a *= 1 - 2*math.cos(k*math.pi/11)
print(a, 5 - a*a)   # 1.0 4.0
```

### Sources
- [Roots of unity](https://en.wikipedia.org/wiki/Root_of_unity)
- [NCERT Mathematics Class 11, Trigonometric Functions](https://ncert.nic.in/textbook.php?kemh1=3-14)

## M13 | mcq | Algebra · cube roots of unity | c | m=4 neg=1 part=Maths
Match. (P) $\alpha, \beta$ are the roots of $x^2 + x + 1 = 0$; the quadratic with roots $(\alpha+1)^{-2026}$, $(\beta+1)^{-2026}$. (Q) Same $\alpha, \beta$; the quadratic with roots $(\alpha+1)^{-2027}$, $(\beta+1)^{-2027}$. (R) $\gamma, \delta$ are the roots of $x^2 - x + 1 = 0$; the value of $(\gamma-1)^{-2026} + (\delta-1)^{-2026}$. (S) $p, r$ are the roots of $x^2 + x - 1 = 0$; the value of $(p+1)^{-3} + (r+1)^{-3}$. List-II: (1) $x^2 + x + 1 = 0$, (2) $x^2 - x + 1 = 0$, (3) $x^2 + x - 1 = 0$, (4) $-1$, (5) $-4$.
- P→1, Q→2, R→5, S→4
- P→3, Q→1, R→4, S→5
- P→1, Q→2, R→4, S→5
- P→2, Q→3, R→5, S→4

### Method 1: Shortcut, $\alpha = \omega$, so $\alpha + 1 = -\omega^2$
1. (P) $(\alpha+1)^{2026} = (-\omega^2)^{2026} = \omega^{4052} = \omega^2$ (as $4052 \equiv 2 \bmod 3$). Its reciprocal is $\omega$; for $\beta = \omega^2$ we get $\omega^2$. Roots $\omega, \omega^2$: equation (1).
2. (Q) One more factor $-\omega^2$: $(\alpha+1)^{2027} = -\omega^{4054} = -\omega$, reciprocal $-\omega^2$. The roots are $-\omega^2, -\omega$: sum 1, product 1, equation (2).
3. (R) The roots of $x^2 - x + 1$ are $-\omega, -\omega^2$; $\gamma - 1 = -\omega - 1 = \omega^2$. $(\omega^2)^{2026} = \omega^2$, reciprocal $\omega$; the other gives $\omega^2$. Sum $\omega + \omega^2 = -1$: (4).
4. (S) $y = p + 1$ satisfies $y^2 - y - 1 = 0$, so $z = 1/y$ satisfies $z^2 + z - 1 = 0$: $z_1 + z_2 = -1$, $z_1z_2 = -1$. $z_1^3 + z_2^3 = (-1)^3 - 3(-1)(-1) = -4$: (5). **Answer (c).**

### Check it by computer
```python
import numpy as np
a, b = np.roots([1,1,1]); g, d = np.roots([1,-1,1]); p, r = np.roots([1,1,-1])
P = [1/(a+1)**2026, 1/(b+1)**2026]; Q = [1/(a+1)**2027, 1/(b+1)**2027]
print(np.round(np.poly(P).real, 6), np.round(np.poly(Q).real, 6))
print(np.round(1/(g-1)**2026 + 1/(d-1)**2026, 6), round(1/(p+1)**3 + 1/(r+1)**3, 6))
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Cube root of unity](https://en.wikipedia.org/wiki/Root_of_unity#Elementary_properties)

## M14 | mcq | Trigonometry · counting solutions | b | m=4 neg=1 part=Maths
Count the solutions. (P) $\sin^6 x + \cos^4 x = 1$ on $[-\pi, \pi]$. (Q) $\sin^2 x + \cos^6 x = 1$ on $[-\tfrac\pi2, \tfrac\pi2]$. (R) $\cos^2\tfrac x2 - \sin^2 x = \tfrac12$ on $[-\pi, \pi]$. (S) $6\sin^2\tfrac x2 - \cos 3x = 3$ on $[-2\pi, 2\pi]$. List-II: (1) 1, (2) 2, (3) 3, (4) 4, (5) 5.
- P→2, Q→5, R→3, S→4
- P→5, Q→3, R→2, S→4
- P→5, Q→4, R→1, S→3
- P→4, Q→3, R→2, S→5

### Method 1: Shortcut, turn each into a polynomial in one function
1. (P) With $s = \sin^2 x$: $s^3 + (1-s)^2 = 1 \Rightarrow s(s-1)(s+2) = 0$, so $\sin x = 0$ or $\pm1$: $x = -\pi, -\tfrac\pi2, 0, \tfrac\pi2, \pi$. **5**.
2. (Q) $\cos^6 x = \cos^2 x$, so $\cos^2 x = 0$ or 1: $x = -\tfrac\pi2, 0, \tfrac\pi2$. **3**.
3. (R) $\tfrac{1+\cos x}{2} - 1 + \cos^2 x = \tfrac12 \Rightarrow \cos^2 x + \tfrac12\cos x - 1 = 0$, so $\cos x = \tfrac{-1+\sqrt{17}}{4} \approx 0.78$ (the other root is below $-1$). Two values $\pm0.675$. **2**.
4. (S) $3 - 3\cos x - \cos 3x = 3 \Rightarrow 3\cos x + \cos 3x = 4\cos^3 x = 0$: $x = \pm\tfrac\pi2, \pm\tfrac{3\pi}2$. **4**. **Answer (b).**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x', real=True)
for e, a, b in [(sp.sin(x)**6 + sp.cos(x)**4 - 1, -sp.pi, sp.pi), (sp.sin(x)**2 + sp.cos(x)**6 - 1, -sp.pi/2, sp.pi/2),
                (sp.cos(x/2)**2 - sp.sin(x)**2 - sp.Rational(1,2), -sp.pi, sp.pi), (6*sp.sin(x/2)**2 - sp.cos(3*x) - 3, -2*sp.pi, 2*sp.pi)]:
    print(len(sp.solveset(e, x, sp.Interval(a, b))))   # 5 3 2 4
```

### Sources
- [NCERT Mathematics Class 11, Trigonometric Functions](https://ncert.nic.in/textbook.php?kemh1=3-14)
- [List of trigonometric identities](https://en.wikipedia.org/wiki/List_of_trigonometric_identities)

## M15 | mcq | Matrices · orthogonal matrices and vectors | a | m=4 neg=1 part=Maths
$M = \begin{pmatrix}\alpha & \frac1{\sqrt2} & -\frac1{\sqrt2}\\ \frac1{\sqrt3} & \beta & \frac1{\sqrt3}\\ \gamma & \delta & \mu\end{pmatrix}$ is real with $MM^T = I$. Let $\vec u, \vec v, \vec w$ be its three columns: $\vec u = (\alpha, \tfrac1{\sqrt3}, \gamma)$, $\vec v = (\tfrac1{\sqrt2}, \beta, \delta)$, $\vec w = (-\tfrac1{\sqrt2}, \tfrac1{\sqrt3}, \mu)$. Match: (P) $\gamma^2 + \delta^2$; (Q) $x$, if $x\vec u + y\vec v + z\vec w = \hat j$; (R) $|\vec u\cdot(\vec v\times\vec w)|$; (S) $|\vec u\times(\vec v\times\vec w)|$. List-II: (1) 0, (2) 1, (3) $\tfrac1{\sqrt2}$, (4) $\tfrac1{\sqrt3}$, (5) $\tfrac56$.
- P→5, Q→4, R→2, S→1
- P→4, Q→5, R→1, S→2
- P→5, Q→3, R→2, S→1
- P→5, Q→4, R→1, S→2

### Method 1: Shortcut, rows and columns are both orthonormal
1. Row 1 has length 1: $\alpha^2 + \tfrac12 + \tfrac12 = 1$, so $\alpha = 0$. A square $M$ with $MM^T = I$ also has $M^TM = I$, so the columns are orthonormal.
2. (P) Column 1: $0 + \tfrac13 + \gamma^2 = 1$, $\gamma^2 = \tfrac23$. Column 2: $\tfrac12 + \beta^2 + \delta^2 = 1$ and row 2 gives $\beta^2 = \tfrac13$, so $\delta^2 = \tfrac16$. Sum $\tfrac56$: (5).
3. (Q) Dot both sides with $\vec u$: $x = \vec u\cdot\hat j = \tfrac1{\sqrt3}$: (4).
4. (R) The box product is $\det M = \pm1$: (2). (S) $\vec v\times\vec w = \pm\vec u$, so $\vec u\times(\pm\vec u) = 0$: (1). **Answer (a).**

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Orthogonal matrix](https://en.wikipedia.org/wiki/Orthogonal_matrix)

## M16 | mcq | Coordinate geometry · conics | b | m=4 neg=1 part=Maths
Match each curve to a point it passes through. (P) The circle with centre $(1, 2)$ touching $3x + 4y = 1$. (Q) The positive-slope common tangent of $x^2 + y^2 = 2$ and $y^2 = 8x$. (R) The normal to $3x^2 + 4y^2 = 48$ at the first-quadrant end $M$ of a latus rectum. (S) The hyperbola centred at the origin with a focus $(5, 0)$ and a directrix $5x + 16 = 0$. List-II: (1) $(1,1)$, (2) $(7,9)$, (3) $(3,2)$, (4) $(2,5)$, (5) $(8, 3\sqrt3)$.
- P→3, Q→4, R→1, S→2
- P→3, Q→2, R→1, S→5
- P→3, Q→2, R→4, S→5
- P→4, Q→1, R→2, S→3

### Method 1: Shortcut, build each curve
1. (P) Radius $= \dfrac{|3 + 8 - 1|}{5} = 2$. $(3, 2)$ is 2 units right of the centre: (3).
2. (Q) Tangents to $y^2 = 8x$ are $y = mx + 2/m$. Distance from the origin $\sqrt2$: $\dfrac{4}{m^2} = 2(1 + m^2) \Rightarrow m^2 = 1$, $m = 1$: $y = x + 2$, through $(7, 9)$: (2).
3. (R) $\tfrac{x^2}{16} + \tfrac{y^2}{12} = 1$, $e = \tfrac12$, focus $(2, 0)$, $M = (2, 3)$. Normal: $\tfrac{16x}{2} - \tfrac{12y}{3} = 16 - 12$, i.e. $2x - y = 1$, through $(1, 1)$: (1).
4. (S) $ae = 5$ and $a/e = \tfrac{16}5$ give $a^2 = 16$, $e = \tfrac54$, $b^2 = 9$. $\tfrac{64}{16} - \tfrac{27}{9} = 1$, so $(8, 3\sqrt3)$ is on it: (5). **Answer (b).**

### Check it by computer
```python
import math
print(abs(3*1+4*2-1)/5, math.dist((1,2),(3,2)))        # 2.0 2.0
m = 1; print(abs(2/m)/math.sqrt(1+m*m), 7 + 2 == 9)    # 1.414 True
print(2*1 - 1 == 1, 64/16 - 27/9)                      # True 1.0
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [NCERT Mathematics Class 11, Conic Sections](https://ncert.nic.in/textbook.php?kemh1=10-14)

## P1 | mcq | Mechanics · rolling without slipping | c | m=3 neg=1 part=Physics
A large disk of radius $R$ is held fixed. Two small disks, each of radius $r = R/50$, sit on its rim, touching each other, with their centres an angle $\Delta\theta$ apart (as seen from the big disk's centre). They roll without slipping round the rim in opposite directions with constant spins $\omega$ and $2\omega$. Using $\sin\Delta\theta \approx \Delta\theta$ and ignoring gravity, when do they touch again?
- $\tau = 51\left(2\pi - \frac{4}{51}\right)/\omega$
- $\tau = 51\left(2\pi - \frac{2}{51}\right)/3\omega$
- $\tau = 51\left(2\pi - \frac{4}{51}\right)/3\omega$
- $\tau = 51\left(2\pi - \frac{2}{51}\right)/\omega$

### Method 1: Shortcut, convert spin to orbital angular speed
1. A small disk's centre moves at speed $v = \omega r$ (no slipping on a fixed surface) on a circle of radius $R + r = 51r$. So it goes round the big centre at $\Omega_1 = \omega r/51r = \omega/51$; the other at $\Omega_2 = 2\omega/51$.
2. Touching means the centres are $2r$ apart: $(R + r)\Delta\theta = 2r$, so $\Delta\theta = 2/51$.
3. They move apart, round the circle, and meet again from the other side. The angle they must close between them is $2\pi - 2\Delta\theta = 2\pi - \tfrac{4}{51}$.
4. Their relative angular speed is $\Omega_1 + \Omega_2 = 3\omega/51$, so $\tau = 51\left(2\pi - \tfrac{4}{51}\right)/3\omega$. **Answer (c).**

### Method 2: Why the others fail
1. (a) and (d) use $\omega$ instead of the combined rate $3\omega$: they forget that both disks move.
2. (b) subtracts $\Delta\theta$ only once; the gap closes from $\Delta\theta$ at the start to $\Delta\theta$ at the end, so it must be taken off twice.

### Sources
- [Lesson: Work, energy, rotation](/lessons/work-energy-rotation)
- [Rolling](https://en.wikipedia.org/wiki/Rolling)

## P2 | mcq | Electromagnetism · mutual inductance and LC circuits | c | m=3 neg=1 part=Physics
A capacitor $C$ is connected to a long coil (turns per length $N$, cross-section $S$, length $d$, with $d^2 \gg S$) whose self-inductance is $L$. A second coil of length $d/2$, cross-section $S/2$ and $2N$ turns per length lies wholly inside the first, coaxially, and its two ends are joined by an insulated wire (a closed, resistance-free loop). Ignoring edge effects and all resistance, find the resonant (angular) frequency.
- $\dfrac{4}{\sqrt{15LC}}$
- $\dfrac{6}{\sqrt{5LC}}$
- $\dfrac{2}{\sqrt{3LC}}$
- $\sqrt{\dfrac{2}{3LC}}$

### Method 1: Shortcut, a shorted coil cuts the inductance by $M^2/L_2$
1. Long-solenoid formulas: $L = \mu_0 N^2 S d$. The inner coil: $L_2 = \mu_0 (2N)^2 \tfrac S2 \tfrac d2 = \mu_0 N^2 S d = L$.
2. Mutual inductance: the outer coil's field $\mu_0 N I_1$ threads the inner coil's $2N\cdot\tfrac d2$ turns of area $\tfrac S2$: $M = \mu_0 N\cdot 2N\cdot\tfrac d2\cdot\tfrac S2 = L/2$.
3. The shorted, resistance-free inner coil keeps zero emf: $L_2\dot I_2 + M\dot I_1 = 0$, so $I_2 = -\tfrac{M}{L_2}I_1$. The outer coil then sees $L_{\text{eff}} = L - \tfrac{M^2}{L_2} = L - \tfrac L4 = \tfrac{3L}4$.
4. $\omega = 1/\sqrt{L_{\text{eff}}C} = 2/\sqrt{3LC}$. **Answer (c).**

### Method 2: Energy check
1. With $I_2 = -I_1/2$, the magnetic energy is $\tfrac12 L I_1^2 + \tfrac12 L I_2^2 + M I_1 I_2 = \tfrac12 L I_1^2\left(1 + \tfrac14 - \tfrac12\right) = \tfrac12\cdot\tfrac34 L\,I_1^2$.
2. Same $L_{\text{eff}} = 3L/4$. Ignoring the inner coil gives $1/\sqrt{LC}$, which is not offered; (a), (b), (d) come from wrong $M$ or $L_2$.

### Sources
- [Lesson: Electrostatics, current, magnetism](/lessons/electrostatics-current-magnetism)
- [Inductance](https://en.wikipedia.org/wiki/Inductance)

## P3 | mcq | Mechanics · rotation about a corner | b | m=3 neg=1 part=Physics
A solid cylinder of radius $R$ rolls without slipping with centre speed $v_0 = \sqrt{gR/3}$ along a flat top surface towards its edge (a vertical drop). It turns about the corner and at some moment leaves the corner. What is the speed of its centre then?
- $0$
- $\sqrt{5gR/7}$
- $\sqrt{gR/15}$
- $\sqrt{3gR/7}$

### Method 1: Shortcut, energy about the corner plus "normal force = 0"
1. While pivoting on the corner, the centre moves on a circle of radius $R$. Its KE is $\tfrac12 I_{\text{corner}}\omega^2$ with $I_{\text{corner}} = \tfrac12 mR^2 + mR^2 = \tfrac32 mR^2$, i.e. $\tfrac34 mv^2$.
2. After turning through $\theta$, the centre has dropped $R(1 - \cos\theta)$: $\tfrac34 v^2 = \tfrac34 v_0^2 + gR(1 - \cos\theta)$.
3. It leaves when the corner's push becomes zero: gravity's radial part supplies the centripetal force, $g\cos\theta = v^2/R$.
4. Substitute $v^2 = gR\cos\theta$ and $v_0^2 = gR/3$: $\tfrac74\cos\theta = \tfrac14 + 1$, so $\cos\theta = \tfrac57$ and $v = \sqrt{5gR/7}$. **Answer (b).**

### Method 2: The common slip
1. Using $\tfrac32 mv^2$ for the KE (counting rotation twice) gives $\cos\theta = 3/5$ and $v^2 = 3gR/5$, which is not an option.
2. (a) would need the cylinder to stop; (d) uses the wrong moment of inertia. At the start $v_0^2 = gR/3 < gR$, so it does not fly off at once.

### Check it by computer
```python
from sympy import symbols, solve, Rational
c = symbols('c')
sol = solve(Rational(3,4)*c - (Rational(3,4)*Rational(1,3) + 1 - c), c)
print(sol)   # [5/7] -> v^2 = 5gR/7
```

### Sources
- [Lesson: Work, energy, rotation](/lessons/work-energy-rotation)
- [Parallel axis theorem](https://en.wikipedia.org/wiki/Parallel_axis_theorem)

## P4 | mcq | Optics · thin lens in a liquid | a | m=3 neg=1 part=Physics note="The final key accepts (A) or (B)."
A double-convex glass lens ($n = 1.5$), both radii 20 cm, is placed in a liquid of index $n_L$. Which graph shows its power (dioptres) against $n_L$? (A) a falling curve from $+5$ at $n_L = 1$, through 0 at 1.5, bending to about $-2.5$ at 2.0; (B) a straight line from $+5$ at 1.0 through 0 at 1.5 to $-5$ at 2.0; (C) and (D) curves that blow up to $\pm 40$ near $n_L = 1.5$.
- curve from 5 down through 0 at 1.5, flattening
- straight line from 5 to −5
- rising branch to +∞ before 1.5, negative branch after
- negative branch before 1.5, positive after

### Method 1: Shortcut, lens maker's formula with relative index
1. $\dfrac1f = \left(\dfrac{1.5}{n_L} - 1\right)\left(\dfrac{1}{0.2} + \dfrac1{0.2}\right) = 10\left(\dfrac{1.5}{n_L} - 1\right)$ m$^{-1}$.
2. So $P = 1/f = \dfrac{15}{n_L} - 10$: $+5$ at $n_L = 1$, $0$ at $1.5$, $-2.5$ at $2$, a hyperbola bending upward. That is graph (A). **Answer (a).**
3. If power in a medium is defined as $n_L/f$ (some books do), $P = 10(1.5 - n_L)$: a straight line from $+5$ to $-5$, graph (B). The organisers accepted both, so the final key reads "A or B".
4. (C) and (D) are wrong: $P$ is finite everywhere; it is the focal length, not the power, that blows up at $n_L = 1.5$.

### Plot
{"x":[1,2],"y":[-5,5],"fns":[{"f":"15/x-10","label":"P = 1/f"},{"f":"10*(1.5-x)","label":"P = n_L/f"}],"note":"Both definitions pass through zero at n_L = 1.5."}

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Lens (lensmaker's equation)](https://en.wikipedia.org/wiki/Lens#Lensmaker's_equation)

## P5 | msq | Modern physics · Bohr model | a;c | m=4 neg=1 part=Physics
In a hydrogen atom, $v_k$, $r_k$, $K_k$ are the electron's speed, orbit radius and kinetic energy in orbit $k$. It jumps from orbit $n$ and emits a Lyman-series photon (so it lands in orbit 1). Which are correct?
- $|\Delta K| = \dfrac{h}{4\pi}\left|\dfrac{nv_n}{r_n} - \dfrac{v_1}{r_1}\right|$
- $|\Delta\lambda_{\text{dB}}| = \dfrac{e^2}{4\epsilon_0}\left|\dfrac1{K_n} - \dfrac1{K_1}\right|$
- frequency $= \dfrac{e^2}{8\pi\epsilon_0 h}\left(\dfrac1{r_1} - \dfrac1{r_n}\right)$
- $|\Delta E| = \dfrac{h}{2\pi}\left|\dfrac{v_1}{r_1} - \dfrac{nv_n}{r_n}\right|$

### Method 1: Shortcut, write $K$ and $\lambda$ with the Bohr condition $m v_k r_k = kh/2\pi$
1. $K_k = \tfrac12 m v_k^2 = \tfrac12 v_k\cdot\dfrac{kh}{2\pi r_k} = \dfrac{h}{4\pi}\dfrac{k v_k}{r_k}$. So (a) is right.
2. $E = -K$ in a Coulomb orbit, so $|\Delta E| = |\Delta K|$, with $h/4\pi$, not $h/2\pi$: (d) is wrong by a factor 2.
3. $E_k = -\dfrac{e^2}{8\pi\epsilon_0 r_k}$, so $h\nu = E_n - E_1 = \dfrac{e^2}{8\pi\epsilon_0}\left(\dfrac1{r_1} - \dfrac1{r_n}\right)$: (c) is right.
4. $\lambda_k = \dfrac{h}{mv_k} = \dfrac{2\pi r_k}{k}$ and $r_k = \dfrac{e^2}{8\pi\epsilon_0 K_k}$, so $\lambda_k = \dfrac{e^2}{4\epsilon_0\,kK_k}$. The $n$ in $\lambda_n$ is missing from (b), so (b) is wrong. **Answer (a), (c).**

### Sources
- [Lesson: Hydrogen atom](/lessons/hydrogen-atom)
- [Bohr model](https://en.wikipedia.org/wiki/Bohr_model)

## P6 | msq | Kinematics · projectile through a point | a;b | m=4 neg=1 part=Physics
A particle is thrown from $O$ with speed $v$ at angle $\theta$ above the horizontal and passes through $P$, 5 m away horizontally and 1 m up. Gravity is $g$ m s$^{-2}$. Which are correct?
- for $\theta = 45^\circ$, $v = \tfrac{5\sqrt g}{2}$ m/s
- for $\theta = 45^\circ$, it reaches its highest point before $P$
- for $\theta = 30^\circ$, it reaches its highest point after $P$
- for $\theta = \tan^{-1}\tfrac15$, $v = 125\sqrt g$ m/s

### Method 1: Shortcut, use the trajectory equation $y = x\tan\theta - \dfrac{gx^2}{2v^2\cos^2\theta}$
1. $\theta = 45^\circ$: $1 = 5 - \dfrac{25g}{v^2}$, so $v^2 = \tfrac{25g}{4}$, $v = \tfrac{5\sqrt g}2$: (a) true.
2. Top of the path at $x = \dfrac{v^2\sin2\theta}{2g} = \tfrac{25}{8} = 3.125$ m $< 5$ m: (b) true.
3. $\theta = 30^\circ$: $1 = \tfrac5{\sqrt3} - \dfrac{50g}{3v^2}$ gives $v^2 \approx 8.83g$; top at $x = \dfrac{v^2\sin 60^\circ}{2g} \approx 3.82$ m, still before $P$: (c) false.
4. $\tan\theta = \tfrac15$ makes $x\tan\theta = 1$ exactly, so the gravity term would have to vanish: no finite speed works. (d) false. **Answer (a), (b).**

### Check it by computer
```python
import math
for th in (45, 30):
    t = math.radians(th)
    v2 = 25/(2*math.cos(t)**2*(5*math.tan(t) - 1))   # in units of g
    print(th, round(v2, 3), round(v2*math.sin(2*t)/2, 3))  # v^2/g, x at top
```

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Projectile motion](https://en.wikipedia.org/wiki/Projectile_motion)

## P7 | msq | Thermodynamics · cycles and efficiency | a;b;c | m=4 neg=1 part=Physics
One mole of a monoatomic ideal gas goes round a quasi-static cycle: isothermal expansion $ab$ (from $V_1$ to $V_2$), then constant-volume cooling $bc$, then adiabatic compression $ca$ back to $a$. Efficiency $\eta = (Q_{\text{in}} - Q_{\text{out}})/Q_{\text{in}}$, $\ln 2 \approx 0.7$. Which are correct?
- if $V_2/V_1 = 8$, heat released in $bc$ is less than heat absorbed in $ab$
- for a given $V_2/V_1$, $\eta$ does not depend on the isothermal temperature
- if $V_2/V_1 = 8$, $T_a = 4T_c$
- if $V_2/V_1 = 8$, $p_a = 4p_b$

### Method 1: Shortcut, adiabatic link $TV^{2/3} = $ const
1. Along $ca$: $T_aV_1^{2/3} = T_cV_2^{2/3}$, so $T_a/T_c = 8^{2/3} = 4$: (c) true.
2. $ab$ is isothermal, so $p_aV_1 = p_bV_2$ and $p_a = 8p_b$: (d) false.
3. With $T = T_a$: $Q_{ab} = RT\ln 8 \approx 2.1RT$; $Q_{bc} = \tfrac32R\left(T - \tfrac T4\right) = 1.125RT$. Less: (a) true.
4. In general $\eta = 1 - \dfrac{\tfrac32\left(1 - r^{-2/3}\right)}{\ln r}$ with $r = V_2/V_1$: $T$ cancels, so (b) true. **Answer (a), (b), (c).**

### Check it by computer
```python
import math
r = 8
print(r**(2/3), math.log(r), 1.5*(1 - r**(-2/3)), 1 - 1.5*(1 - r**(-2/3))/math.log(r))
```

### Sources
- [Lesson: Thermodynamics laws](/lessons/thermodynamics-laws)
- [Adiabatic process](https://en.wikipedia.org/wiki/Adiabatic_process)

## P8 | msq | Electromagnetic waves · plane waves | a;c | m=4 neg=1 part=Physics
In vacuum, $\vec E = E_0\sin(3y + 4z + \omega t)\,\hat i$ (SI units), $c = 3\times10^8$ m/s. Which are correct?
- it travels along $-\tfrac15(3\hat j + 4\hat k)$
- the wave-vector has magnitude 0.5 m$^{-1}$
- $\omega = 1.5\times10^9$ rad/s
- $\vec B = \tfrac{E_0}{c}\sin(3y + 4z + \omega t)(4\hat j - 3\hat k)$

### Method 1: Shortcut, read $\vec k$ from the phase $\vec k\cdot\vec r + \omega t$
1. A phase $\vec k\cdot\vec r + \omega t$ (plus sign) means travel along $-\vec k$. $\vec k = (0, 3, 4)$, $|\vec k| = 5$ m$^{-1}$, so the direction is $-\tfrac15(3\hat j + 4\hat k)$: (a) true, (b) false.
2. $\omega = c|\vec k| = 1.5\times10^9$ rad/s: (c) true.
3. $\vec B = \tfrac1c\hat n\times\vec E$ with $\hat n = -\tfrac15(3\hat j + 4\hat k)$: $\hat n\times\hat i = \tfrac15(3\hat k - 4\hat j)$. So $\vec B = \tfrac{E_0}{5c}\sin(\dots)(3\hat k - 4\hat j)$. (d) has the opposite sign and five times the size: false. **Answer (a), (c).**

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Electromagnetic radiation](https://en.wikipedia.org/wiki/Electromagnetic_radiation)

## P9 | num | Fluids · buoyancy torque and oscillations | 1.70..1.75 | m=4 part=Physics
A tank holds two immiscible liquids: density $6\rho$ at the bottom, up to height $L/2$, and $2\rho$ above it. A thin uniform rod of density $\rho$ and length $L$, fully submerged, stands upright, hinged at the bottom. Its small-oscillation period is $\dfrac{2\pi}{n}\sqrt{L/g}$. Find $n$.

### Method 1: Shortcut, torques about the hinge for a small tilt $\theta$
1. Let the rod's cross-section be $A$. For small $\theta$ the lower half stays in the heavy liquid and the upper half in the light one.
2. Torques about the hinge (each force times its lever arm $\times\sin\theta$): weight $\rho AL g\cdot\tfrac L2$ (tips it over); buoyancy on the lower half $6\rho A\tfrac L2 g\cdot\tfrac L4$; on the upper half $2\rho A\tfrac L2 g\cdot\tfrac{3L}4$ (both restoring).
3. Net restoring torque $= \rho A g L^2\theta\left(\tfrac34 + \tfrac34 - \tfrac12\right) = \rho A g L^2\theta$.
4. $I = \tfrac13\rho AL\cdot L^2$, so $\omega^2 = \dfrac{\rho AgL^2}{\rho AL^3/3} = \dfrac{3g}{L}$ and $T = \dfrac{2\pi}{\sqrt3}\sqrt{L/g}$. $n = \sqrt3 \approx$ **1.73**, inside the key's range 1.70 to 1.75.

### Check it by computer
```python
import sympy as sp
r = sp.Rational
tau = r(6,1)*r(1,2)*r(1,4) + 2*r(1,2)*r(3,4) - r(1,2)   # per rho*A*g*L^2
print(tau, sp.sqrt(tau/r(1,3)), float(sp.sqrt(tau/r(1,3))))
```

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Buoyancy](https://en.wikipedia.org/wiki/Buoyancy)

## P10 | num | Thermodynamics · Carnot engines in series | 0.32..0.34 | m=4 part=Physics
Five Carnot engines, each of efficiency $\eta$, run between six reservoirs; each engine's rejected heat is all taken in by the next. If the overall efficiency $W/Q_0$ is $\tfrac{211}{243}$, find $\eta$.

### Method 1: Shortcut, the heat left after each stage shrinks by $(1 - \eta)$
1. After five stages the heat finally rejected is $Q_0(1 - \eta)^5$, so $\eta_{\text{net}} = 1 - (1 - \eta)^5$.
2. $(1 - \eta)^5 = 1 - \tfrac{211}{243} = \tfrac{32}{243} = \left(\tfrac23\right)^5$.
3. $1 - \eta = \tfrac23$, $\eta = \tfrac13 \approx$ **0.33**, inside the key's range 0.32 to 0.34.

### Sources
- [Lesson: Thermodynamics laws](/lessons/thermodynamics-laws)
- [Carnot heat engine](https://en.wikipedia.org/wiki/Carnot_heat_engine)

## P11 | num | Heat transfer · conduction between two gases | 0.63..0.70 | m=4 part=Physics
An insulated container has a fixed conducting wall $P_1$ (conductivity $K$, area $A$, thickness $x$) and a free, insulating piston $P_2$. $P_1$ separates sections $S_1$ and $S_2$, each with one mole of monoatomic ideal gas; $P_2$ keeps $S_2$ at atmospheric pressure. The temperature difference starts at $\Delta T_0$. The time for it to fall to $\Delta T_0/2$ is $n\,xR/(KA)$. Find $n$ ($\ln2 \approx 0.7$).

### Method 1: Shortcut, constant volume on one side, constant pressure on the other
1. Heat flows at $H = \dfrac{KA}{x}\Delta T$. $S_1$ (fixed volume) changes temperature with $C_V = \tfrac32R$; $S_2$ (fixed pressure) with $C_p = \tfrac52R$.
2. $\dfrac{d(\Delta T)}{dt} = -H\left(\dfrac{1}{C_V} + \dfrac{1}{C_p}\right) = -\dfrac{KA}{xR}\cdot\dfrac{16}{15}\,\Delta T$.
3. Exponential decay; half-time $t = \dfrac{15}{16}\ln 2\cdot\dfrac{xR}{KA} \approx \dfrac{15}{16}(0.7) = 0.656$.
4. $n \approx$ **0.66**, inside the key's range 0.63 to 0.70.

### Check it by computer
```python
import math
print(15/16*0.7, 15/16*math.log(2))   # 0.656 0.650
```

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Thermal conduction](https://en.wikipedia.org/wiki/Thermal_conduction)

## P12 | num | Magnetism · magnetic moment of a rotating charge | 0.50 | m=4 part=Physics
A hollow right circular cone (base radius $R$, height $h$, tip at the origin, axis along $z$) carries charge $Q$ spread uniformly on its curved surface and spins about the $z$-axis at $\omega$. Far away on the axis ($z \gg R, h$) the field is $n\dfrac{\mu_0}{4\pi}\dfrac{QR^2\omega}{z^3}$. Find $n$.

### Method 1: Shortcut, far field of a magnetic dipole $B = \dfrac{\mu_0}{4\pi}\dfrac{2m}{z^3}$
1. Slice the surface into rings at slant distance $s$ from the tip (slant length $\ell$): radius $\rho = Rs/\ell$, charge $dq = \sigma\,2\pi\rho\,ds$ with $\sigma = \dfrac{Q}{\pi R\ell}$.
2. Each ring is a current $dI = dq\,\omega/2\pi$ with moment $dm = dI\,\pi\rho^2 = \sigma\omega\pi\rho^3 ds$.
3. $m = \sigma\omega\pi\dfrac{R^3}{\ell^3}\dfrac{\ell^4}{4} = \dfrac{Q\omega R^2}{4}$ (the same as a spinning disc of the same charge, a handy check).
4. $B = \dfrac{\mu_0}{4\pi}\dfrac{2m}{z^3} = \dfrac{\mu_0}{4\pi}\dfrac{QR^2\omega}{2z^3}$, so $n = $ **0.5**.

### Check it by computer
```python
import sympy as sp
s, R, l, Q, w = sp.symbols('s R l Q w', positive=True)
sigma = Q/(sp.pi*R*l); rho = R*s/l
m = sp.integrate(sigma*w*sp.pi*rho**3, (s, 0, l))
print(sp.simplify(m), sp.simplify(2*m/(Q*R**2*w)))   # Q*R**2*w/4, 1/2
```

### Sources
- [Lesson: Electrostatics, current, magnetism](/lessons/electrostatics-current-magnetism)
- [Magnetic moment](https://en.wikipedia.org/wiki/Magnetic_moment)

## P13 | mcq | Waves · path difference in tubes | d | m=4 neg=1 part=Physics
Sound of wavelength $\lambda = 0.29$ m enters at $S$ and is detected at $D$; it can only travel through narrow tubes. Find, for each layout, the smallest $l$ giving maximum amplitude at $D$ ($\cos15^\circ = 0.97$). (P) A straight tube of length $l$ from $S$ to $D$ and, above it, a semicircular tube with that straight tube as diameter. (Q) A straight tube $l$ and a rectangular detour: up $0.5l$, across $l$, down $0.5l$. (R) A straight tube $l$ along the bottom; the other path goes up a vertical tube of length $l$ and then along a semicircle whose diameter is the diagonal of the $l\times l$ square, ending at $D$. (S) A straight tube $l$ and a detour along the other two sides of a triangle with angles $45^\circ$ at $S$ and $105^\circ$ at the top. List-II: (1) 1.32 m, (2) 1.19 m, (3) 0.51 m, (4) 0.29 m, (5) 0.13 m.
- P→4, Q→3, R→5, S→1
- P→4, Q→3, R→1, S→5
- P→3, Q→4, R→1, S→2
- P→3, Q→4, R→5, S→2

### Method 1: Shortcut, smallest non-zero path difference $= \lambda$
1. (P) $\Delta = \tfrac{\pi l}2 - l = 0.571\,l = 0.29$, so $l = 0.51$ m: (3).
2. (Q) $\Delta = (l + 2\cdot0.5l) - l = l$, so $l = 0.29$ m: (4).
3. (R) Detour $= l + \tfrac{\pi}{2}\sqrt2\,l = 3.221\,l$, straight $l$: $\Delta = 2.221\,l$, $l = 0.13$ m: (5).
4. (S) The third angle is $30^\circ$. Sine rule with $\sin105^\circ = \cos15^\circ = 0.97$: the other sides are $\tfrac{0.5}{0.97}l$ and $\tfrac{0.707}{0.97}l$, total $1.2445\,l$; $\Delta = 0.2445\,l$, $l = 1.19$ m: (2). **Answer (d).**

### Check it by computer
```python
import math
lam = 0.29
print(lam/(math.pi/2 - 1), lam, lam/(math.pi*math.sqrt(2)/2), lam/((0.5 + math.sqrt(2)/2)/0.97 - 1))
```

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Interference (wave propagation)](https://en.wikipedia.org/wiki/Wave_interference)

## P14 | mcq | Optics · natural phenomena | a | m=4 neg=1 part=Physics
Match each effect with the physics it needs. (P) Coloured polar sky (aurora borealis); (Q) partly polarised sunlight; (R) rainbow; (S) dark and bright fringes. List-II: (1) dispersion and reflection, (2) total internal reflection, (3) diffraction, (4) scattering by air molecules, (5) emission from oxygen and nitrogen atoms excited by charged particles.
- P→5, Q→4, R→1, S→3
- P→4, Q→2, R→1, S→3
- P→4, Q→1, R→2, S→3
- P→5, Q→4, R→1, S→2

### Method 1: Shortcut, one cause each
1. (P) Aurorae are light given out by oxygen and nitrogen hit by charged particles from the Sun: (5).
2. (Q) Light scattered by air molecules sideways is partly polarised: (4).
3. (R) A rainbow needs dispersion in the drop and an internal reflection, which is not total: (1).
4. (S) Fringes come from waves bending and overlapping, listed here as diffraction: (3). **Answer (a).**
5. (b) and (c) put scattering on the aurora; (d) uses total internal reflection for fringes.

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Aurora](https://en.wikipedia.org/wiki/Aurora)

## P15 | mcq | Electromagnetic induction · rotating loops | c | m=4 neg=1 part=Physics
Loops in the $xy$-plane rotate clockwise about the $z$-axis through $O$ with period $T$; the half-plane $x > 0$ has a uniform field $B$. (P) A semicircle of radius $a$ on the left, its straight side along the $y$-axis through $O$. (Q) Two $60^\circ$ sectors with vertex at $O$, one above and one below the $x$-axis, on the left. (R) One $60^\circ$ sector with vertex at $O$ on the left. (S) Two $60^\circ$ sectors with vertex at $O$, diametrically opposite, one inside the field and one outside. List-II current graphs: (1) one short positive pulse, zero, one short negative pulse after $T/2$; (2) two short positive pulses, then two short negative pulses; (3) constant positive for $T/2$, constant negative after; (4) zero throughout; (5) a current growing linearly, then reversed.
- P→5, Q→4, R→1, S→3
- P→3, Q→2, R→5, S→4
- P→3, Q→2, R→1, S→4
- P→5, Q→1, R→2, S→3

### Method 1: Shortcut, emf = rate at which area crosses the $y$-axis
1. A sector edge of length $a$ sweeping into or out of the field changes the flux at a steady rate $\tfrac12Ba^2\omega$, so each crossing gives a constant current; no crossing, no current.
2. (P) The semicircle always has one straight edge on the boundary being swept: area enters steadily for $T/2$, then leaves for $T/2$. Constant, then reversed: (3).
3. (R) One $60^\circ$ sector enters for $T/6$, sits inside, then leaves for $T/6$ half a turn later: one pulse each way, (1). (Q) has two such sectors, so two pulses each way: (2).
4. (S) The two sectors are opposite: as one leaves the field the other enters, so the flux stays constant and $i = 0$: (4). **Answer (c).**
5. Graph (5), a linear rise, would need a changing rate of area, which uniform rotation of straight radii never gives.

### Sources
- [Lesson: Electrostatics, current, magnetism](/lessons/electrostatics-current-magnetism)
- [Faraday's law of induction](https://en.wikipedia.org/wiki/Faraday%27s_law_of_induction)

## P16 | mcq | Rotation · moment of inertia of rod frames | a | m=4 neg=1 part=Physics
Each structure is built from uniform rods of mass $m$ and length $l$; find the moment of inertia about an axis $OCO'$ in its plane. (P) Two rods $CA$ and $CB$ meeting at right angles at $C$; the axis passes through $C$ at $45^\circ$ to both. (Q) An equilateral triangle $CAB$; the axis passes through vertex $C$ parallel to $AB$. (R) A square $CBAD$ standing on a corner; the axis is the diagonal $CA$. (S) Two rods from $C$, each at $30^\circ$ to the axis through $C$. List-II: (1) $\tfrac54ml^2$, (2) $\tfrac16ml^2$, (3) $\tfrac1{12}ml^2$, (4) $\tfrac23ml^2$, (5) $\tfrac13ml^2$.
- P→5, Q→1, R→4, S→2
- P→1, Q→3, R→4, S→2
- P→5, Q→3, R→2, S→1
- P→5, Q→4, R→2, S→1

### Method 1: Shortcut, a rod from the axis at angle $\alpha$ has $I = \tfrac13ml^2\sin^2\alpha$
1. (P) Two rods at $45^\circ$: $2\cdot\tfrac13ml^2\cdot\tfrac12 = \tfrac13ml^2$: (5).
2. (Q) $CA$ and $CB$ at $60^\circ$: $2\cdot\tfrac13ml^2\cdot\tfrac34 = \tfrac12ml^2$. $AB$ is parallel to the axis at distance $\tfrac{\sqrt3}2l$: $\tfrac34ml^2$. Total $\tfrac54ml^2$: (1).
3. (R) All four sides make $45^\circ$ with the diagonal and each has one end on it: $4\cdot\tfrac16ml^2 = \tfrac23ml^2$: (4).
4. (S) $2\cdot\tfrac13ml^2\cdot\tfrac14 = \tfrac16ml^2$: (2). **Answer (a).**

### Check it by computer
```python
from fractions import Fraction as F
print(2*F(1,3)*F(1,2), 2*F(1,3)*F(3,4) + F(3,4), 4*F(1,3)*F(1,2), 2*F(1,3)*F(1,4))
```

### Sources
- [Lesson: Work, energy, rotation](/lessons/work-energy-rotation)
- [List of moments of inertia](https://en.wikipedia.org/wiki/List_of_moments_of_inertia)

## C1 | mcq | Physical chemistry · irreversible work | b | m=3 neg=1 part=Chemistry
0.5 mol of an ideal gas at 600 K and 2 bar is compressed isothermally in two irreversible steps: first against a constant external pressure $P$ bar ($2 < P < 8$) until the gas reaches $P$, then against 8 bar until it reaches 8 bar. Over all such $P$, what is the least possible magnitude of the total work $W$ (in J), with $R$ in J K$^{-1}$ mol$^{-1}$?
- $207R$
- $600R$
- $630R$
- $900R$

### Method 1: Shortcut, work = external pressure × volume change, then minimise
1. Against a constant $p_{\text{ext}}$, $|w| = p_{\text{ext}}(V_{\text{start}} - V_{\text{end}})$ with $V = nRT/p$.
2. Step 1: $P\cdot nRT\left(\tfrac12 - \tfrac1P\right) = nRT\left(\tfrac P2 - 1\right)$. Step 2: $8\cdot nRT\left(\tfrac1P - \tfrac18\right) = nRT\left(\tfrac8P - 1\right)$.
3. Total $|W| = nRT\left(\tfrac P2 + \tfrac8P - 2\right)$. By AM–GM, $\tfrac P2 + \tfrac8P \ge 4$, with equality at $P = 4$ (the geometric mean of 2 and 8).
4. $|W|_{\min} = 0.5\times600\times R\times2 = 600R$. **Answer (b).**

### Method 2: Sense check
1. The reversible work would be $nRT\ln4 = 300R\times1.386 \approx 416R$, the true minimum over all paths; two steps must cost more, and $600R$ does.
2. (a) $207R$ is below the reversible limit, impossible. (d) $900R$ is the one-step value $nRT(8/2 - 1)$.

### Check it by computer
```python
import sympy as sp
P = sp.symbols('P', positive=True)
W = 0.5*600*(P/2 + 8/P - 2)
print(sp.solve(sp.diff(W, P), P), W.subs(P, 4))   # [4] 600 (times R)
```

### Sources
- [Lesson: Chemical thermodynamics and equilibrium](/lessons/chemical-thermodynamics-and-equilibrium)
- [NCERT Chemistry Class 11, Thermodynamics](https://ncert.nic.in/textbook.php?kech1=5-6)

## C2 | mcq | Chemical kinetics · reversible first-order reactions | c | m=3 neg=1 part=Chemistry
For $\mathrm{R} \rightleftharpoons \mathrm{P}$, both directions first order and elementary, with $k_b = 4k_f$. At $t = 0$, $[\mathrm R] = [\mathrm R]_0$ and $[\mathrm P] = 0$. Which plot of $[\mathrm R]/[\mathrm R]_0$ and $[\mathrm P]/[\mathrm R]_0$ against time is right? (A) both level off at 0.5; (B) $[\mathrm P]$ rises to 0.8 while $[\mathrm R]$ falls to 0.2; (C) $[\mathrm R]$ falls from 1 and levels at 0.8 while $[\mathrm P]$ rises to 0.2; (D) $[\mathrm R]$ falls towards 0 while $[\mathrm P]$ keeps rising.
- both level at 0.5
- P levels at 0.8, R at 0.2
- R levels at 0.8, P at 0.2
- R goes to 0, P keeps rising

### Method 1: Shortcut, the equilibrium constant fixes the end values
1. At equilibrium $k_f[\mathrm R] = k_b[\mathrm P]$, so $K = [\mathrm P]/[\mathrm R] = k_f/k_b = \tfrac14$.
2. With $[\mathrm R] + [\mathrm P] = [\mathrm R]_0$: $[\mathrm R]_{\text{eq}} = 0.8[\mathrm R]_0$ and $[\mathrm P]_{\text{eq}} = 0.2[\mathrm R]_0$. That is plot (C). **Answer (c).**
3. (B) swaps the two (it would need $k_f = 4k_b$); (A) needs $k_f = k_b$; (D) ignores the back reaction.

### Sources
- [Lesson: Chemical kinetics and electrochemistry](/lessons/chemical-kinetics-and-electrochemistry)
- [Reaction rate constant](https://en.wikipedia.org/wiki/Reaction_rate_constant)

## C3 | mcq | Chemical bonding · dipole moments | a | m=3 neg=1 part=Chemistry
Arrange by dipole moment: BF$_3$, NH$_4^+$, NF$_3$, NH$_3$.
- BF$_3$ = NH$_4^+$ < NF$_3$ < NH$_3$
- BF$_3$ < NH$_4^+$ < NF$_3$ < NH$_3$
- NH$_4^+$ < BF$_3$ < NH$_3$ < NF$_3$
- BF$_3$ < NH$_4^+$ < NH$_3$ < NF$_3$

### Method 1: Shortcut, symmetry first, then lone-pair direction
1. BF$_3$ (trigonal planar) and NH$_4^+$ (tetrahedral) are symmetric: both have zero dipole moment, so they are equal.
2. In NH$_3$ the N–H bond dipoles point towards N, the same way as the lone pair: they add (about 1.47 D).
3. In NF$_3$ the N–F bond dipoles point away from N, against the lone pair: they partly cancel (about 0.23 D). So NF$_3$ < NH$_3$. **Answer (a).**
4. (b), (c), (d) wrongly give one of the symmetric species a dipole, and (c), (d) also reverse NF$_3$ and NH$_3$.

### Sources
- [Lesson: Chemical bonding](/lessons/chemical-bonding)
- [Bond dipole moment](https://en.wikipedia.org/wiki/Bond_dipole_moment)

## C4 | mcq | Organic chemistry · selective reduction and stereoisomers | c | m=3 neg=1 part=Chemistry
LiBH$_4$ reduces an ester to an alcohol but leaves a carboxylic acid alone; BH$_3$ does the reverse. Two cyclobutanes are given. In each, one ring carbon carries a $\mathrm{CH_2CO_2Et}$ group (wedge) and a $\mathrm{CH_2CO_2H}$ group (hash). In the first, a methyl sits on the ring carbon next to it; in the second, on the ring carbon opposite it. Each compound is treated with LiBH$_4$ then H$^+$ (giving P from the first, R from the second) or with BH$_3$ then H$^+$ (giving Q, S). How are P and Q, and R and S, related?
- P, Q identical; R, S diastereomers
- P, Q diastereomers; R, S identical
- P, Q diastereomers; R, S diastereomers
- P, Q identical; R, S identical

### Method 1: Shortcut, both routes end in the same lactone ring, but on opposite faces
1. LiBH$_4$ turns $\mathrm{CH_2CO_2Et}$ into $\mathrm{CH_2CH_2OH}$; the nearby $\mathrm{CH_2CO_2H}$ then closes with it under acid to a six-membered lactone (a spiro δ-lactone). BH$_3$ instead turns $\mathrm{CH_2CO_2H}$ into $\mathrm{CH_2CH_2OH}$, which closes onto the ester, giving a lactone of the same constitution.
2. The difference: in one product the ring O–CH$_2$CH$_2$ arm came from the wedge group, in the other from the hash group. Swapping which arm becomes which flips the configuration at the spiro carbon.
3. First compound: the methyl-bearing carbon next door is a fixed stereocentre, so flipping the spiro carbon gives diastereomers (P, Q).
4. Second compound: the spiro carbon and the methyl carbon (1,3 on the ring) give cis and trans forms, again diastereomers (R, S). **Answer (c).**

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Lithium borohydride](https://en.wikipedia.org/wiki/Lithium_borohydride)

## C5 | msq | Atomic structure · orbital energies | a;b;d | m=4 neg=1 part=Chemistry
Compare the 2s and 2p orbital energies of hydrogen, $E_{2s}(\mathrm H)$, $E_{2p}(\mathrm H)$, and of lithium, $E_{2s}(\mathrm{Li})$, $E_{2p}(\mathrm{Li})$. Which are correct?
- $E_{2s}(\mathrm{Li}) < E_{2p}(\mathrm{Li})$
- $E_{2s}(\mathrm H) = E_{2p}(\mathrm H)$
- $E_{2p}(\mathrm H) < E_{2s}(\mathrm{Li})$
- $E_{2s}(\mathrm H) > E_{2s}(\mathrm{Li})$

### Method 1: Shortcut, one electron versus many
1. Hydrogen has one electron: energy depends on $n$ only, so 2s and 2p are equal: (b) true.
2. In lithium, the 2s electron penetrates the 1s core more than 2p does, so it feels a larger effective charge and lies lower: (a) true.
3. $E_{2s}(\mathrm H) = -3.4$ eV; lithium's 2s is $-5.39$ eV (its ionisation energy). So $E_{2s}(\mathrm H) > E_{2s}(\mathrm{Li})$: (d) true, and $E_{2p}(\mathrm H) = -3.4$ eV is not below $-5.39$ eV: (c) false. **Answer (a), (b), (d).**

### Sources
- [Lesson: Hydrogen atom](/lessons/hydrogen-atom)
- [Effective nuclear charge](https://en.wikipedia.org/wiki/Effective_nuclear_charge)

## C6 | msq | p-block chemistry · chlorine and its compounds | a;c | m=4 neg=1 part=Chemistry
MnO$_2$ + conc. HCl gives MnCl$_2$, water and a greenish-yellow gas X. NH$_3$ + excess X gives Y + HCl. X + excess F$_2$ at 573 K gives Z. Which are correct?
- X is used to sterilise drinking water
- Y is planar
- Z is used in enriching $^{235}$U
- Y is a stronger Lewis base than ammonia

### Method 1: Shortcut, name X, Y, Z
1. X is Cl$_2$, used for water chlorination: (a) true.
2. With excess Cl$_2$, NH$_3 + 3\mathrm{Cl_2} \to \mathrm{NCl_3} + 3\mathrm{HCl}$, so Y = NCl$_3$: pyramidal like NH$_3$ (b false), and its lone pair is held more tightly by the electronegative chlorines, so it is a weaker base (d false).
3. $\mathrm{Cl_2} + 3\mathrm{F_2} \to 2\mathrm{ClF_3}$ at 573 K. ClF$_3$ fluorinates uranium to UF$_6$, the gas used for isotope enrichment: (c) true. **Answer (a), (c).**

### Sources
- [Lesson: Periodic table and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [Chlorine trifluoride](https://en.wikipedia.org/wiki/Chlorine_trifluoride)

## C7 | msq | p-block chemistry · dioxygenyl salt | b;c | m=4 neg=1 part=Chemistry
PtF$_6$ reacts with O$_2$ to give an ionic solid X$^+$Y$^-$. Which are correct?
- the bond order of X$^+$ is 1.5
- the metal ion's valence d-orbitals hold 5 electrons
- PtF$_6$ is the oxidant
- PtF$_6$ is a fluorinating agent here

### Method 1: Shortcut, Bartlett's salt O$_2^+$[PtF$_6$]$^-$
1. $\mathrm{O_2 + PtF_6 \to O_2^+[PtF_6]^-}$. PtF$_6$ takes an electron from O$_2$: it is the oxidant (c true), and no F atom is transferred, so it is not fluorinating anything (d false).
2. X$^+$ = O$_2^+$ has 15 electrons and bond order 2.5, not 1.5 (that is O$_2^-$): (a) false.
3. In [PtF$_6$]$^-$ platinum is +5: Pt is $5d^9 6s^1$, so Pt$^{5+}$ is $5d^5$: (b) true. **Answer (b), (c).**

### Sources
- [Lesson: Chemical bonding](/lessons/chemical-bonding)
- [Dioxygenyl hexafluoroplatinate](https://en.wikipedia.org/wiki/Dioxygenyl_hexafluoroplatinate)

## C8 | msq | Organic chemistry · reaction sequence from butanoate | a;b;c | m=4 neg=1 part=Chemistry
Sodium butanoate is put through Kolbe electrolysis, then V$_2$O$_5$ at 500 °C and 10 to 20 atm, giving Q. Q with phthalic anhydride and anhydrous AlCl$_3$ gives R. R with PCl$_5$, then H$_2$ over Pd/BaSO$_4$, gives S. S heated with hydrazine gives T. Which are correct?
- S gives a silver mirror with ammoniacal AgNO$_3$
- Q with excess Cl$_2$ in UV light gives gammaxane
- T is heterocyclic
- R, cyclised with acid and then reduced with Zn–Hg/HCl, gives 9,10-dihydroxyanthracene

### Method 1: Shortcut, follow the carbon skeleton
1. Kolbe joins two propyl radicals: hexane. V$_2$O$_5$ at high temperature cyclises and dehydrogenates it to benzene, Q. Benzene + 3Cl$_2$ under UV gives hexachlorocyclohexane, whose γ-isomer is gammaxane: (b) true.
2. Friedel–Crafts acylation with phthalic anhydride gives 2-benzoylbenzoic acid, R.
3. PCl$_5$ makes the acid chloride; Rosenmund reduction gives the aldehyde 2-benzoylbenzaldehyde, S. An aldehyde gives Tollens' silver mirror: (a) true.
4. Hydrazine condenses with both the aldehyde and the ketone, which sit side by side, closing a ring with N–N inside: 1-phenylphthalazine, a heterocycle: (c) true.
5. R cyclises to anthraquinone; Clemmensen reduction removes the oxygens (towards anthracene), not giving a dihydroxy compound: (d) false. **Answer (a), (b), (c).**

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Rosenmund reduction](https://en.wikipedia.org/wiki/Rosenmund_reduction)

## C9 | num | Gaseous state · ideal gas mixtures | 9.80 | m=4 part=Chemistry
Cylinder 1 holds He of mass $m_1$ and Ar of mass $m_2$; cylinder 2 holds He of mass $m_2$ and Ar of mass $m_1$. Ar's molar mass is 10 times He's. To make the two volumes equal at the same temperature, the pressure on cylinder 1 must be 5 times that on cylinder 2. Find $m_1/m_2$.

### Method 1: Shortcut, same $V$ and $T$ means pressure ratio = mole ratio
1. With He molar mass $M$: $n_1 = \dfrac{m_1}{M} + \dfrac{m_2}{10M}$, $n_2 = \dfrac{m_2}{M} + \dfrac{m_1}{10M}$.
2. $n_1 = 5n_2$: $10m_1 + m_2 = 5(10m_2 + m_1)$, so $5m_1 = 49m_2$.
3. $m_1/m_2 = 49/5 = $ **9.80**.

### Check it by computer
```python
from sympy import symbols, solve, Eq
r = symbols('r')
print(solve(Eq(10*r + 1, 5*(10 + r)), r))   # [49/5]
```

### Sources
- [Lesson: Mole concept and stoichiometry](/lessons/mole-concept-and-stoichiometry)
- [Ideal gas law](https://en.wikipedia.org/wiki/Ideal_gas_law)

## C10 | num | Coordination chemistry · isomer count | 8 | m=4 part=Chemistry
How many isomers in all does the square planar complex K[M(NCS)(NO$_2$)(gly)] have? (gly = NH$_2$CH$_2$COO$^-$, M a metal ion.)

### Method 1: Shortcut, geometric × linkage
1. The complex is of the type [M(AB)CD] with an unsymmetrical bidentate AB (N and O donors). Square planar [M(AB)CD] has 2 geometric isomers: C trans to A or trans to B. A flat complex has no optical isomers.
2. NCS$^-$ can bind through N or S, and NO$_2^-$ through N (nitro) or O (nitrito): $2\times2 = 4$ linkage choices.
3. Total $2\times4 = $ **8**.

### Sources
- [Lesson: Periodic table and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [Linkage isomerism](https://en.wikipedia.org/wiki/Linkage_isomerism)

## C11 | num | Organic chemistry · decarboxylation and anhydrides | 4 | m=4 part=Chemistry
Count the C=O groups in the major products. X: heat 2,4-dimethyl-3-oxopentanedioic acid, $\mathrm{HO_2C{-}CH(CH_3){-}CO{-}CH(CH_3){-}CO_2H}$. Y: heat 4-oxocyclopentane-1,2-dicarboxylic acid (a cyclopentanone with $\mathrm{CO_2H}$ groups on the two adjacent carbons across the ring from the C=O). Give the total.

### Method 1: Shortcut, β-keto acids lose CO$_2$; 1,2-diacids form anhydrides
1. In X each CO$_2$H sits on a carbon next to the ketone: both are β-keto acids and lose CO$_2$ on heating, giving pentan-3-one, $\mathrm{CH_3CH_2COCH_2CH_3}$: 1 C=O.
2. In Y the CO$_2$H groups are not next to the ketone, so no easy decarboxylation. Being on adjacent ring carbons, they lose water to form a five-membered cyclic anhydride: 2 C=O in the anhydride plus the ketone, 3 in all.
3. Total $1 + 3 = $ **4**.

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Decarboxylation](https://en.wikipedia.org/wiki/Decarboxylation)

## C12 | num | Organic chemistry · alkynide alkylation and geometry | 6 | m=4 part=Chemistry
Buta-1,3-diyne is treated with 2 equivalents of NaNH$_2$ and then excess trans-CH$_3$CH=CHCH$_2$Br, giving X. What is the largest number of carbon atoms of X lying on one straight line?

### Method 1: Shortcut, sp carbons and their neighbours are collinear
1. Both terminal C–H are removed; each acetylide displaces bromide: X = CH$_3$CH=CH–CH$_2$–C≡C–C≡C–CH$_2$–CH=CHCH$_3$ (both alkenes trans).
2. The four sp carbons of the diyne lie on a line, and so do the two CH$_2$ carbons bonded to its ends (each bond continues the 180° axis).
3. The next carbons bend off at the sp$^3$ CH$_2$ (about 109°). So the maximum is **6**.

### Sources
- [Lesson: Organic chemistry basics](/lessons/organic-chemistry-basics)
- [Orbital hybridisation](https://en.wikipedia.org/wiki/Orbital_hybridisation)

## C13 | mcq | Thermodynamics · signs of ΔH and ΔS | c | m=4 neg=1 part=Chemistry
Match. (P) physisorption; (Q) diamond → graphite; (R) protein denaturation; (S) propene → cyclopropane. List-II: (1) ΔH > 0, ΔS > 0; (2) ΔH < 0, ΔS < 0; (3) ΔH < 0, ΔS = 0; (4) ΔH > 0, ΔS < 0; (5) ΔH < 0, ΔS > 0.
- P→2, Q→3, R→5, S→4
- P→4, Q→3, R→5, S→1
- P→2, Q→5, R→1, S→4
- P→2, Q→5, R→1, S→3

### Method 1: Shortcut, ask "heat in or out?" and "more or less order?"
1. (P) Gas molecules stick to a surface: heat is released and freedom is lost: ΔH < 0, ΔS < 0, (2).
2. (Q) Graphite is the more stable form (ΔH about $-1.9$ kJ/mol) and the softer, layered solid has the higher entropy: (5).
3. (R) Unfolding breaks many weak bonds (heat in) and frees the chain (entropy up): (1).
4. (S) Making a strained three-membered ring costs energy, and closing a ring lowers entropy: (4). **Answer (c).**

### Sources
- [Lesson: Chemical thermodynamics and equilibrium](/lessons/chemical-thermodynamics-and-equilibrium)
- [Gibbs free energy](https://en.wikipedia.org/wiki/Gibbs_free_energy)

## C14 | mcq | Chemical bonding · VSEPR shapes | a | m=4 neg=1 part=Chemistry
Species: SOCl$_2$, XeOF$_4$, ClF$_3$, ClF$_5$, XeF$_5^+$, SO$_3^{2-}$, XeF$_3^+$, SF$_4$. How many have each shape? (P) see-saw; (Q) T-shaped; (R) trigonal planar; (S) square pyramidal. List-II: (1) one, (2) two, (3) three, (4) four, (5) none.
- P→1, Q→2, R→5, S→3
- P→5, Q→4, R→2, S→3
- P→3, Q→2, R→1, S→4
- P→1, Q→3, R→5, S→4

### Method 1: Shortcut, count bond pairs and lone pairs
1. SOCl$_2$: 3 σ-bonds + 1 lone pair, pyramidal. SO$_3^{2-}$: the same, pyramidal. Neither is trigonal planar.
2. SF$_4$: 4 bonds + 1 lone pair, see-saw. Only one: (P) → 1.
3. ClF$_3$ and XeF$_3^+$: 3 bonds + 2 lone pairs, T-shaped: (Q) → 2.
4. XeOF$_4$, ClF$_5$, XeF$_5^+$: 5 bonds + 1 lone pair, square pyramidal: (S) → 3. Trigonal planar: none, (R) → 5. **Answer (a).**

### Sources
- [Lesson: Chemical bonding](/lessons/chemical-bonding)
- [VSEPR theory](https://en.wikipedia.org/wiki/VSEPR_theory)

## C15 | mcq | Organic chemistry · ozonolysis then intramolecular aldol | c | m=4 neg=1 part=Chemistry
Each bicyclic alkene (double bond shared by both rings) is ozonised (O$_3$, then Zn/H$_2$O) and the dione cyclised in aqueous NaOH through the more stable (more substituted) enolate. (P) Octalin (6-6) with methyls on the carbons next to the two ends of the double bond, one in each ring, diagonally across. (Q) A 7-5 fused alkene with a methyl on the 7-ring next to one alkene carbon and a methyl on the 5-ring next to the other. (R) A 7-5 fused alkene with both methyls on the 7-ring, next to each alkene carbon. (S) Octalin with both methyls on the same ring, next to each alkene carbon. List-II gives aldols: (1) a decalin with an angular methyl beside the C=O, an angular OH, and a methyl on the ketone ring beside the C–OH; (2) a 5-7 fused ketol with an angular methyl beside the C=O in the 7-ring, an angular OH, and a methyl on the 7-ring beside the C–OH; (3) the same 5-7 skeleton with that second methyl on the 5-ring; (4) and (5) decalin ketols with other methyl positions ((5): angular methyl, angular OH with a methyl beside it in the ring that has no C=O).
- P→2, Q→4, R→1, S→3
- P→3, Q→4, R→5, S→2
- P→2, Q→1, R→5, S→3
- P→3, Q→5, R→4, S→2

### Method 1: Shortcut, cutting the shared double bond doubles the ring
1. Ozonolysis of the shared C=C opens the two rings into one: 6-6 gives a cyclodecane-1,6-dione; 7-5 gives a cyclononane-1,5-dione. Each ketone carbon was an alkene carbon.
2. The more substituted enolate forms at a CH(CH$_3$) next to a ketone and attacks the other ketone across the ring. From the 10-ring this closes a 5-ring and leaves a 7-ring (5-7 product); from the 9-ring it makes two 6-rings (a decalin). So P, S give (2) or (3); Q, R give decalins.
3. (P) Number the 10-ring J1–a1(Me)–a2–a3–a4–J2–b4(Me)–b3–b2–b1. The enolate at a1 attacks J2: the new 5-ring is a1-a2-a3-a4-J2, and b4 (methyl) stays in the 7-ring next to the C–OH: (2). (S) Here both methyls are a1 and a4; a4 ends up in the new 5-ring beside the C–OH: (3).
4. (Q) The 7-ring methyl carbon attacks; the 5-ring methyl ends up in the ketone ring beside the C–OH: (1). (R) The second methyl stays in the ring without the C=O, beside the C–OH: (5). **Answer (c).**

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Aldol reaction](https://en.wikipedia.org/wiki/Aldol_reaction)

## C16 | mcq | Organic chemistry · oximes, SNAr and the Kemp elimination | b | m=4 neg=1 part=Chemistry
All four start from a benzene with a Br and, para to the Br, an NO$_2$; next to the Br is the side chain. (P) The aldoxime $\mathrm{CH{=}N{-}OH}$ with OH on the Br side, in aqueous NaOH. (Q) The same aldoxime with Ac$_2$O, then Na$_2$CO$_3$. (R) The methyl ketoxime $\mathrm{C(CH_3){=}N{-}OH}$ with OH on the Br side, in aqueous NaOH. (S) The O-acetyl methyl ketoxime with the O pointing away from the Br, in aqueous Na$_2$CO$_3$. List-II: (1) 2-hydroxy-5-nitrobenzonitrile; (2) 2-bromo-5-nitrobenzonitrile; (3) the N-aryl acetamide (Beckmann product); (4) 3-methyl-5-nitro-1,2-benzisoxazole; (5) the free methyl ketoxime (OH away from Br).
- P→2, Q→1, R→5, S→4
- P→1, Q→2, R→4, S→5
- P→1, Q→2, R→3, S→4
- P→2, Q→1, R→3, S→5

### Method 1: Shortcut, can the oxime oxygen reach the C–Br?
1. The para nitro group activates the C–Br to nucleophilic aromatic substitution. An oxime O$^-$ on the Br side can attack it and close a 1,2-benzisoxazole.
2. (P) The ring forms, but with H at C-3 the base removes that proton and opens the N–O bond (Kemp elimination), giving the 2-cyanophenol: (1).
3. (Q) Acetylating the aldoxime and then base removes acetic acid: dehydration to the nitrile, Br untouched: (2).
4. (R) Same ring closure, but C-3 carries CH$_3$, no H to remove, so the benzisoxazole survives: (4).
5. (S) Mild base just hydrolyses the acetate; the freed O points away from Br and cannot cyclise: (5). **Answer (b).**

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Kemp elimination](https://en.wikipedia.org/wiki/Kemp_elimination)
