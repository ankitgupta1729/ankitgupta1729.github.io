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
