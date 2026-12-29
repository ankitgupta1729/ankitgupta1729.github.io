---
id: jee-advanced-2024-p2
exam: iit-jee
year: 2024
subject: Physics, Chemistry and Mathematics
title: JEE Advanced 2024, Paper 2
paper: https://jeeadv.ac.in/past_qps/2024_2_English.pdf
source: official
status: verified
key: Every answer was checked against the final answer key of IIT Madras, the organising institute, released on 9 June 2024. The JEE Advanced site no longer hosts that key, so we read it from the copy of the official "Final Answer Key" paper (the question paper with the keyed answers boxed) kept by Aakash at https://dcx0p3on5z8dw.cloudfront.net/Aakash/s3fs-public/pdf_management_files/target_solutions/JEE_Advanced_Paper1_and_Paper2_English_2024_With_Final_Keys.pdf. One Chemistry question was dropped with marks to all, and several questions accept two answers; each such question says so in its note.
marking: Three parts (Mathematics, Physics, Chemistry) of 17 questions and 60 marks each, 180 in all. In each part, Section 1 (Q1 to Q4) is single correct, +3 right, 0 blank, −1 wrong. Section 2 (Q5 to Q7) is one or more correct, +4 only if all the correct options and nothing else are chosen; +3 if all four options are correct and exactly three are chosen; +2 if three or more are correct and exactly two correct ones are chosen; +1 if two or more are correct and exactly one correct one is chosen; 0 blank; −2 otherwise. Section 3 (Q8 to Q13) asks for a non-negative integer, +4 if right, 0 otherwise. Section 4 (Q14 to Q17) has two paragraphs with two questions each; each answer is a number (truncated or rounded to two decimal places), +3 if right, 0 otherwise. There are no negative marks in Sections 3 and 4.
notes: Questions are restated in our own words with their exact data; open the official paper for the exact wording, figures and chemical structures. The paper prints Mathematics first, then Physics, then Chemistry; we number them M1 to M17, P1 to P17 and C1 to C17 in that order. Figures are described in words. Where the key gives a range for a numerical answer, the range is the answer here.
---

## M1 | mcq | Inverse trigonometry · principal values | b | m=3 neg=1 part=Maths
Using principal values only, find $\tan\left(\sin^{-1}\tfrac35 - 2\cos^{-1}\tfrac{2}{\sqrt5}\right)$.
- $\tfrac{7}{24}$
- $-\tfrac{7}{24}$
- $-\tfrac{5}{24}$
- $\tfrac{5}{24}$

### Method 1: Shortcut, turn both angles into tangents
1. Let $\alpha = \sin^{-1}\tfrac35$. It is in the first quadrant, so $\cos\alpha = \tfrac45$ and $\tan\alpha = \tfrac34$.
2. Let $\beta = \cos^{-1}\tfrac{2}{\sqrt5}$. Then $\sin\beta = \tfrac{1}{\sqrt5}$, so $\tan\beta = \tfrac12$ and $\tan 2\beta = \dfrac{2\cdot\frac12}{1 - \frac14} = \tfrac43$.
3. $\tan(\alpha - 2\beta) = \dfrac{\frac34 - \frac43}{1 + \frac34\cdot\frac43} = \dfrac{-\frac{7}{12}}{2} = -\dfrac{7}{24}$. **Answer (b).**
4. Option (a) is what you get by subtracting in the wrong order; (c) and (d) come from using $\tan\beta$ instead of $\tan 2\beta$ somewhere.

### Check it by computer
```python
import math
print(math.tan(math.asin(3/5) - 2*math.acos(2/math.sqrt(5))), -7/24)
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Inverse trigonometric functions (Wikipedia)](https://en.wikipedia.org/wiki/Inverse_trigonometric_functions)

## M2 | mcq | Integration · area of a region | b | m=3 neg=1 part=Maths
$S$ is the set of points with $x \ge 0$, $y \ge 0$, $y^2 \le 4x$, $y^2 \le 12 - 2x$ and $3y + \sqrt8\,x \le 5\sqrt8$. Its area is $\alpha\sqrt2$. Find $\alpha$.
- $\tfrac{17}{2}$
- $\tfrac{17}{3}$
- $\tfrac{17}{4}$
- $\tfrac{17}{5}$

### Method 1: Shortcut, all three curves meet at one point
1. The line is $y = \tfrac{2\sqrt2}{3}(5 - x)$. Check the point $(2, 2\sqrt2)$: $y^2 = 8 = 4\cdot 2 = 12 - 2\cdot2$, and the line gives $\tfrac{2\sqrt2}{3}\cdot 3 = 2\sqrt2$. All three boundaries pass through it.
2. For $0 \le x \le 2$ the lowest roof is the parabola $y = 2\sqrt x$; for $2 \le x \le 5$ the line is lower than $y = \sqrt{12 - 2x}$ (at $x = 4$: $0.94$ against $2$), and the line reaches $y = 0$ at $x = 5$.
3. Area $= \displaystyle\int_0^2 2\sqrt x\,dx + \tfrac12\cdot 3\cdot 2\sqrt2 = \tfrac{8\sqrt2}{3} + 3\sqrt2 = \tfrac{17\sqrt2}{3}$.
4. So $\alpha = \tfrac{17}{3}$. **Answer (b).** The curve $y^2 = 12 - 2x$ never becomes the active roof, which is the trap: integrating under it gives a larger, wrong area.

### Check it by computer
```python
import math
from scipy.integrate import quad
r8 = math.sqrt(8)
top = lambda x: max(0, min(math.sqrt(4*x), math.sqrt(max(12 - 2*x, 0)), (5*r8 - r8*x)/3))
A = quad(top, 0, 6, points=[2, 5], limit=200)[0]
print(A/math.sqrt(2), 17/3)
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Area between curves (OpenStax Calculus Volume 1)](https://openstax.org/books/calculus-volume-1/pages/6-1-areas-between-curves)

## M3 | mcq | Limits · the $1^\infty$ form | b | m=3 neg=1 part=Maths
For real $k$, $\displaystyle\lim_{x\to0^+}\left(\sin(\sin kx) + \cos x + x\right)^{2/x} = e^6$. Find $k$.
- 1
- 2
- 3
- 4

### Method 1: Shortcut, $1^\infty$ limits are $e^{\lim (\text{base} - 1)\cdot\text{power}}$
1. The base tends to $1$ and the power to $\infty$, so the limit is $e^L$ with $L = \displaystyle\lim_{x\to0^+}\frac{2}{x}\left(\sin(\sin kx) + \cos x - 1 + x\right)$.
2. Near $0$: $\sin(\sin kx) \approx kx$, $\cos x - 1 \approx -\tfrac{x^2}{2}$. So the bracket is about $(k + 1)x$ and $L = 2(k + 1)$.
3. $2(k + 1) = 6$ gives $k = 2$. **Answer (b).** Forgetting the $+x$ term gives $k = 3$, option (c).

### Check it by computer
```python
import math
x = 1e-6
for k in (1, 2, 3, 4):
    print(k, round(math.log((math.sin(math.sin(k*x)) + math.cos(x) + x)**(2/x)), 3))
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Indeterminate form (Wikipedia)](https://en.wikipedia.org/wiki/Indeterminate_form)

## M4 | mcq | Functions · zeros of $x^2\sin(\pi/x^2)$ | d | m=3 neg=1 part=Maths
$f(x) = x^2\sin(\pi/x^2)$ for $x \ne 0$ and $f(0) = 0$. Which statement is true?
- $f(x) = 0$ has infinitely many solutions in $[10^{-10}, \infty)$
- $f(x) = 0$ has no solutions in $[\tfrac1\pi, \infty)$
- the solutions of $f(x) = 0$ in $(0, 10^{-10})$ form a finite set
- $f(x) = 0$ has more than 25 solutions in $(\tfrac{1}{\pi^2}, \tfrac1\pi)$

### Method 1: Shortcut, list the positive zeros
1. For $x > 0$, $f(x) = 0$ exactly when $\pi/x^2 = n\pi$ for a whole number $n \ge 1$, that is $x = 1/\sqrt n$.
2. (a): $1/\sqrt n \ge 10^{-10}$ means $n \le 10^{20}$, a finite list. False. (c): below $10^{-10}$ there are infinitely many, so false.
3. (b): $1/\sqrt n \ge 1/\pi$ means $n \le \pi^2 \approx 9.87$, so $n = 1, \dots, 9$ work. False.
4. (d): $\tfrac{1}{\pi^2} < \tfrac{1}{\sqrt n} < \tfrac1\pi$ means $\pi^2 < n < \pi^4 \approx 97.4$, so $n = 10, \dots, 97$: 88 solutions. **Answer (d).**

### Check it by computer
```python
import math
print(sum(1 for n in range(1, 200) if 1/math.pi**2 < 1/math.sqrt(n) < 1/math.pi))
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)

## M5 | msq | Limits · growth rates at infinity | b;c | m=4 neg=2 part=Maths
$S$ is the set of real pairs $(\alpha, \beta)$ for which $\displaystyle\lim_{x\to\infty}\frac{\sin(x^2)(\ln x)^\alpha\sin(1/x^2)}{x^{\alpha\beta}(\ln(1 + x))^\beta} = 0$. Which pairs are in $S$?
- $(-1, 3)$
- $(-1, 1)$
- $(1, -1)$
- $(1, -2)$

### Method 1: Shortcut, replace each factor by its size
1. For large $x$: $\sin(1/x^2) \approx 1/x^2$, $\ln(1 + x) \approx \ln x$, and $\sin(x^2)$ keeps swinging between $-1$ and $1$.
2. So the expression behaves like $\sin(x^2)\cdot\dfrac{(\ln x)^{\alpha - \beta}}{x^{\alpha\beta + 2}}$. It tends to $0$ when $\alpha\beta + 2 > 0$ (a power of $x$ beats any power of $\ln x$), or when $\alpha\beta + 2 = 0$ and $\alpha - \beta < 0$.
3. (a) $\alpha\beta + 2 = -1 < 0$: the size grows, no limit. (b) and (c): $\alpha\beta + 2 = 1 > 0$: limit $0$. (d) $\alpha\beta + 2 = 0$ but $\alpha - \beta = 3 > 0$: the size grows like $(\ln x)^3$. **Answer (b), (c).**

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Big O notation: orders of common functions (Wikipedia)](https://en.wikipedia.org/wiki/Big_O_notation)

## M6 | msq | 3D geometry · lines and planes | a;c | m=4 neg=2 part=Maths
From $P(1, 3, 2)$ a line parallel to $\frac{x - 2}{1} = \frac{y - 4}{2} = \frac{z - 6}{1}$ meets the plane $L_1: x - y + 3z = 6$ at $Q$. The line through $Q$ perpendicular to $L_1$ meets $L_2: 2x - y + z = -4$ at $R$. Which are true?
- $PQ = \sqrt6$
- $R = (1, 6, 3)$
- the centroid of triangle $PQR$ is $\left(\tfrac43, \tfrac{14}{3}, \tfrac53\right)$
- the perimeter of triangle $PQR$ is $\sqrt2 + \sqrt6 + \sqrt{11}$

### Method 1: Shortcut, walk along each line with a parameter
1. Points on the first line: $(1 + t, 3 + 2t, 2 + t)$. In $L_1$: $(1 + t) - (3 + 2t) + 3(2 + t) = 4 + 2t = 6$, so $t = 1$ and $Q = (2, 5, 3)$. $PQ = \sqrt{1 + 4 + 1} = \sqrt6$: (a) true.
2. The normal of $L_1$ is $(1, -1, 3)$: points $(2 + s, 5 - s, 3 + 3s)$. In $L_2$: $2(2 + s) - (5 - s) + (3 + 3s) = 2 + 6s = -4$, so $s = -1$ and $R = (1, 6, 0)$: (b) false.
3. Centroid $= \left(\tfrac{1 + 2 + 1}{3}, \tfrac{3 + 5 + 6}{3}, \tfrac{2 + 3 + 0}{3}\right) = \left(\tfrac43, \tfrac{14}{3}, \tfrac53\right)$: (c) true.
4. $QR = \sqrt{1 + 1 + 9} = \sqrt{11}$, $PR = \sqrt{0 + 9 + 4} = \sqrt{13}$, so the perimeter is $\sqrt6 + \sqrt{11} + \sqrt{13}$: (d) false. **Answer (a), (c).**

### Check it by computer
```python
import numpy as np
P = np.array([1, 3, 2]); d = np.array([1, 2, 1]); n1 = np.array([1, -1, 3]); n2 = np.array([2, -1, 1])
t = (6 - n1 @ P)/(n1 @ d); Q = P + t*d
s = (-4 - n2 @ Q)/(n2 @ n1); R = Q + s*n1
print(Q, R, (P + Q + R)/3, np.linalg.norm(Q - P), np.linalg.norm(R - Q), np.linalg.norm(R - P))
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Line–plane intersection (Wikipedia)](https://en.wikipedia.org/wiki/Line%E2%80%93plane_intersection)

## M7 | msq | Coordinate geometry · tangents to a parabola | a;c | m=4 neg=2 part=Maths
$A_1$, $B_1$, $C_1$ are points in the plane. The lines $A_1C_1$ and $B_1C_1$ touch the parabola $y^2 = 8x$ at $A_1$ and $B_1$. With $O = (0, 0)$ and $C_1 = (-4, 0)$, which are true?
- $OA_1 = 4\sqrt3$
- $A_1B_1 = 16$
- the orthocentre of triangle $A_1B_1C_1$ is $(0, 0)$
- the orthocentre of triangle $A_1B_1C_1$ is $(1, 0)$

### Method 1: Shortcut, use the slope form of the tangent
1. For $y^2 = 4ax$ with $a = 2$, the tangent of slope $m$ is $y = mx + \tfrac{2}{m}$, touching at $\left(\tfrac{2}{m^2}, \tfrac{4}{m}\right)$.
2. Through $(-4, 0)$: $-4m + \tfrac2m = 0$, so $m^2 = \tfrac12$. The touching points are $(4, \pm4\sqrt2)$.
3. $OA_1 = \sqrt{16 + 32} = 4\sqrt3$: (a) true. $A_1B_1 = 8\sqrt2 \approx 11.3$: (b) false.
4. By symmetry the orthocentre is on the $x$-axis. The altitude from $A_1(4, 4\sqrt2)$ is perpendicular to $C_1B_1$, whose direction is $(8, -4\sqrt2)$: $8(x - 4) - 4\sqrt2(y - 4\sqrt2) = 0$. At $y = 0$ this gives $x = 0$. **Answer (a), (c).**

### Check it by computer
```python
import numpy as np
A = np.array([4, 4*np.sqrt(2)]); B = np.array([4, -4*np.sqrt(2)]); C = np.array([-4, 0])
M = np.array([C - B, C - A]); rhs = np.array([(C - B) @ A, (C - A) @ B])
print(np.linalg.norm(A), np.linalg.norm(A - B), np.linalg.solve(M, rhs))
```

### Sources
- [Lesson: Coordinate geometry: conics](/lessons/coordinate-geometry-conics)
- [Parabola (Wikipedia)](https://en.wikipedia.org/wiki/Parabola)

## M8 | num | Functional equations · Cauchy's equations | 51 | m=4 part=Maths
$f:\mathbb R\to\mathbb R$ satisfies $f(x + y) = f(x) + f(y)$, and $g:\mathbb R\to(0, \infty)$ satisfies $g(x + y) = g(x)g(y)$, for all real $x, y$. If $f\left(-\tfrac35\right) = 12$ and $g\left(-\tfrac13\right) = 2$, find $\left(f\left(\tfrac14\right) + g(-2) - 8\right)g(0)$.

### Method 1: Shortcut, rational multiples are forced
1. Additivity gives $f(qx) = qf(x)$ for every rational $q$. Since $\tfrac14 = -\tfrac{5}{12}\cdot\left(-\tfrac35\right)$, $f\left(\tfrac14\right) = -\tfrac{5}{12}\cdot 12 = -5$.
2. Similarly $g(qx) = g(x)^q$ for rational $q$, and $-2 = 6\cdot\left(-\tfrac13\right)$, so $g(-2) = 2^6 = 64$. Also $g(0) = 1$ because $g(0) = g(0)^2$ and $g > 0$.
3. Value $= (-5 + 64 - 8)\cdot 1 = 51$. **Answer 51.**

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Cauchy's functional equation (Wikipedia)](https://en.wikipedia.org/wiki/Cauchy%27s_functional_equation)

## M9 | num | Probability · drawing without replacement | 11 | m=4 part=Maths
A bag has $N$ balls: 3 white, 6 green and the rest blue. Three balls are drawn one after another without replacement. $W_i$, $G_i$, $B_i$ mean the $i$-th ball is white, green, blue. If $P(W_1\cap G_2\cap B_3) = \tfrac{2}{5N}$ and $P(B_3\mid W_1\cap G_2) = \tfrac29$, find $N$.

### Method 1: Shortcut, the conditional probability alone fixes $N$
1. After a white and a green are gone, $N - 2$ balls remain and $N - 9$ of them are blue. So $\tfrac{N - 9}{N - 2} = \tfrac29$, giving $9N - 81 = 2N - 4$ and $N = 11$.
2. Check with the first condition: $\tfrac{3}{11}\cdot\tfrac{6}{10}\cdot\tfrac{2}{9} = \tfrac{2}{55} = \tfrac{2}{5\cdot11}$. It agrees. **Answer 11.**
3. The first condition alone gives $N^2 - 48N + 407 = 0$, with roots 11 and 37; the second picks 11.

### Check it by computer
```python
from fractions import Fraction as F
for N in (11, 37):
    print(N, F(3, N)*F(6, N - 1)*F(N - 9, N - 2) == F(2, 5*N), F(N - 9, N - 2))
```

### Sources
- [Lesson: Conditional probability and Bayes' theorem](/lessons/conditional-probability-bayes)

## M10 | num | Functions · counting real roots | 1 | m=4 part=Maths
$f(x) = \dfrac{\sin x\,(x^{2023} + 2024x + 2025)}{e^{\pi x}(x^2 - x + 3)} + \dfrac{2\,(x^{2023} + 2024x + 2025)}{e^{\pi x}(x^2 - x + 3)}$. How many real solutions does $f(x) = 0$ have?

### Method 1: Shortcut, factor out the positive parts
1. $f(x) = \dfrac{(\sin x + 2)(x^{2023} + 2024x + 2025)}{e^{\pi x}(x^2 - x + 3)}$. Here $\sin x + 2 \ge 1$, $e^{\pi x} > 0$ and $x^2 - x + 3 > 0$ (its discriminant is $-11$).
2. So $f(x) = 0$ only where $h(x) = x^{2023} + 2024x + 2025 = 0$. Since $h'(x) = 2023x^{2022} + 2024 > 0$, $h$ is strictly increasing and has exactly one real root (it is $x = -1$).
3. **Answer 1.**

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)

## M11 | num | Vectors · components along a cross product | 2 | m=4 part=Maths
$\vec p = 2\hat i + \hat j + 3\hat k$ and $\vec q = \hat i - \hat j + \hat k$. For real $\alpha$, $\beta$, $\gamma$: $15\hat i + 10\hat j + 6\hat k = \alpha(2\vec p + \vec q) + \beta(\vec p - 2\vec q) + \gamma(\vec p\times\vec q)$. Find $\gamma$.

### Method 1: Shortcut, dot both sides with $\vec p\times\vec q$
1. $2\vec p + \vec q$ and $\vec p - 2\vec q$ lie in the plane of $\vec p$ and $\vec q$, so both are perpendicular to $\vec p\times\vec q$.
2. $\vec p\times\vec q = (1\cdot1 - 3\cdot(-1),\ 3\cdot1 - 2\cdot1,\ 2\cdot(-1) - 1\cdot1) = (4, 1, -3)$, with $|\vec p\times\vec q|^2 = 26$.
3. Dotting: $(15, 10, 6)\cdot(4, 1, -3) = 60 + 10 - 18 = 52 = 26\gamma$, so $\gamma = 2$. **Answer 2.**

### Check it by computer
```python
import numpy as np
p = np.array([2, 1, 3]); q = np.array([1, -1, 1])
M = np.column_stack([2*p + q, p - 2*q, np.cross(p, q)])
print(np.linalg.solve(M, [15, 10, 6]))
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)

## M12 | num | Coordinate geometry · normal to a parabola | 12 | m=4 part=Maths
A normal of slope $\tfrac{1}{\sqrt6}$ is drawn from $(0, -\alpha)$ to the parabola $x^2 = -4ay$, $a > 0$. The line $L$ through $(0, -\alpha)$ parallel to the directrix meets the parabola at $A$ and $B$. If $r$ is the length of the latus rectum, $s = AB^2$ and $r:s = 1:16$, find $24a$.

### Method 1: Shortcut, use the parametric point $(2at, -at^2)$
1. On $x^2 = -4ay$ the slope at $(2at, -at^2)$ is $-t$, so the normal there has slope $\tfrac1t$. Slope $\tfrac{1}{\sqrt6}$ means $t = \sqrt6$.
2. The normal $y + at^2 = \tfrac1t(x - 2at)$ meets the $y$-axis at $y = -at^2 - 2a = -8a$. So $\alpha = 8a$.
3. The directrix $y = a$ is horizontal, so $L$ is $y = -8a$. Then $x^2 = 32a^2$, $AB = 8\sqrt2\,a$ and $s = 128a^2$.
4. $r = 4a$, and $\tfrac{4a}{128a^2} = \tfrac{1}{32a} = \tfrac{1}{16}$ gives $a = \tfrac12$. So $24a = 12$. **Answer 12.**

### Sources
- [Lesson: Coordinate geometry: conics](/lessons/coordinate-geometry-conics)

## M13 | num | Definite integrals · a zigzag function | 5 | m=4 part=Maths
$f:[1, \infty)\to\mathbb R$ has $f(2n - 1) = 2(-1)^{n+1}$ at the odd integers ($n = 1, 2, \dots$) and is the straight-line interpolation between consecutive odd integers. Let $g(x) = \int_1^x f(t)\,dt$, let $\alpha$ be the number of solutions of $g(x) = 0$ in $(1, 8]$, and $\beta = \displaystyle\lim_{x\to1^+}\frac{g(x)}{x - 1}$. Find $\alpha + \beta$.

### Method 1: Shortcut, a zigzag between $+2$ and $-2$ has zero area per block
1. $f$ takes the values $2, -2, 2, -2, 2$ at $t = 1, 3, 5, 7, 9$ and is linear in between, so on each interval $[2n - 1, 2n + 1]$ the area is $0$ (a triangle above and an equal one below).
2. So $g(3) = g(5) = g(7) = 0$. Between them $g$ is not zero: on $(1, 3)$ it rises while $f > 0$ and falls back to $0$ only at $3$, and similarly on the other blocks. On $(7, 8]$, $f < 0$, so $g < 0$. Hence $\alpha = 3$.
3. $\beta = g'(1) = f(1) = 2$ by the fundamental theorem of calculus.
4. $\alpha + \beta = 5$. **Answer 5.**

### Check it by computer
```python
import numpy as np
t = np.linspace(1, 8, 70001)
f = np.interp(t, [1, 3, 5, 7, 9], [2, -2, 2, -2, 2])
g = np.concatenate([[0], np.cumsum((f[1:] + f[:-1])/2*np.diff(t))])
print([round(t[i], 3) for i in range(1, len(t)) if abs(g[i]) < 1e-6], g[1]/(t[1] - 1))
```

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)

## M14 | num | Sets and relations · counting relations | 19.99..20.01 | m=3 part=Maths
Paragraph I. $S = \{1, 2, 3, 4, 5, 6\}$. $X$ is the set of relations $R$ from $S$ to $S$ with exactly 6 elements, where every $(a, b) \in R$ has $|a - b| \ge 2$. $Y$ is the set of $R \in X$ whose range has exactly one element, $Z$ the set of $R \in X$ that are functions from $S$ to $S$, and $n(A)$ is the number of elements of $A$. If $n(X) = \binom{m}{6}$, find $m$.

### Method 1: Shortcut, count the allowed pairs
1. Of the 36 ordered pairs, those with $|a - b| \le 1$ are the 6 with $a = b$ and the 10 with $|a - b| = 1$. That leaves $36 - 16 = 20$ allowed pairs.
2. A relation in $X$ is any choice of 6 of these 20 pairs, so $n(X) = \binom{20}{6}$ and $m = 20$. **Answer 20.**

### Check it by computer
```python
pairs = [(a, b) for a in range(1, 7) for b in range(1, 7) if abs(a - b) >= 2]
print(len(pairs))
```

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)

## M15 | num | Sets and relations · relations that are functions | 35.99..36.01 | m=3 part=Maths
Paragraph I (as in M14). If $n(Y) + n(Z) = k^2$, find $|k|$.

### Method 1: Shortcut, count partners of each element
1. For each $b$, the number of $a$ with $|a - b| \ge 2$ is $4, 3, 3, 3, 3, 4$ for $b = 1, \dots, 6$. A relation with one value in its range has at most 4 pairs, never 6, so $n(Y) = 0$.
2. A function from $S$ to $S$ in $X$ picks one allowed partner for each $a$: by the same counts, $4\cdot3\cdot3\cdot3\cdot3\cdot4 = 1296$ ways, so $n(Z) = 1296$.
3. $k^2 = 1296$ gives $|k| = 36$. **Answer 36.**

### Check it by computer
```python
from math import prod
c = [sum(1 for b in range(1, 7) if abs(a - b) >= 2) for a in range(1, 7)]
print(c, prod(c), prod(c)**0.5)
```

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)

## M16 | num | Definite integrals · the $x \to \frac{\pi}{2} - x$ trick | 0 | m=3 part=Maths
Paragraph II. On $[0, \tfrac\pi2]$, $f(x) = \sin^2x$ and $g(x) = \sqrt{\tfrac{\pi x}{2} - x^2}$. Find $2\displaystyle\int_0^{\pi/2}f(x)g(x)\,dx - \int_0^{\pi/2}g(x)\,dx$.

### Method 1: Shortcut, $g$ is symmetric about $\pi/4$
1. $g\left(\tfrac\pi2 - x\right) = \sqrt{\tfrac\pi2\left(\tfrac\pi2 - x\right) - \left(\tfrac\pi2 - x\right)^2} = \sqrt{\tfrac{\pi x}{2} - x^2} = g(x)$.
2. Replacing $x$ by $\tfrac\pi2 - x$ turns $I = \int f g$ into $\int \cos^2x\,g$. Adding the two forms: $2I = \int(\sin^2x + \cos^2x)g = \int g$.
3. So the expression is $0$. **Answer 0.**

### Check it by computer
```python
import math
from scipy.integrate import quad
g = lambda x: math.sqrt(max(math.pi*x/2 - x*x, 0))
I = quad(lambda x: math.sin(x)**2*g(x), 0, math.pi/2)[0]; J = quad(g, 0, math.pi/2)[0]
print(2*I - J)
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)

## M17 | num | Definite integrals · area of a semicircle | 0.24..0.26 | m=3 part=Maths
Paragraph II (as in M16). Find $\dfrac{16}{\pi^3}\displaystyle\int_0^{\pi/2}f(x)g(x)\,dx$.

### Method 1: Shortcut, $g$ draws a semicircle
1. From M16, $\int f g = \tfrac12\int g$.
2. $y = g(x)$ means $y^2 = \tfrac{\pi x}{2} - x^2$, that is $\left(x - \tfrac\pi4\right)^2 + y^2 = \left(\tfrac\pi4\right)^2$ with $y \ge 0$: the upper half of a circle of radius $\tfrac\pi4$. Its area is $\tfrac12\pi\left(\tfrac\pi4\right)^2 = \tfrac{\pi^3}{32}$.
3. So $\int f g = \tfrac{\pi^3}{64}$, and $\tfrac{16}{\pi^3}\cdot\tfrac{\pi^3}{64} = \tfrac14 = 0.25$. **Answer 0.25.**

### Check it by computer
```python
import math
from scipy.integrate import quad
g = lambda x: math.sqrt(max(math.pi*x/2 - x*x, 0))
print(16/math.pi**3*quad(lambda x: math.sin(x)**2*g(x), 0, math.pi/2)[0])
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Circle (Wikipedia)](https://en.wikipedia.org/wiki/Circle)

## P1 | mcq | Electromagnetic induction · triangular loop entering a triangular field | a | m=3 neg=1 part=Physics hint="The four graphs are described in words."
A uniform field $\vec B$ along $+z$ fills an equilateral-triangle region of height $L$ whose apex is at $x = 0$ and whose base is at $x = L$. A conducting loop $PQR$, also an equilateral triangle of height $L$, points the other way: its vertex $P$ is at $x = 0$ and its side $QR$ at $x = -L$, on the same axis. From $t = 0$ the loop moves along $+x$ at constant speed without turning. Which graph shows the induced emf $E$ against the distance $x$ moved (from $0$ to $2L$)?
- $E$ falls linearly from $0$ to a minimum at $x = L$, then rises linearly, crosses zero a little before $\tfrac{3L}{2}$ and reaches a positive peak at $x = 2L$ about twice the size of the dip
- $E$ falls linearly to a minimum at $x = L$, then rises, crosses zero near $\tfrac{3L}{2}$ and reaches a positive peak at $x = 2L$ smaller than the dip
- $E$ falls linearly to a minimum at $x = L$, then rises linearly back to zero at $x = 2L$, never positive
- $E$ falls linearly to a minimum at $x = L$, jumps to zero there, then rises linearly to a positive peak at $x = 2L$

### Method 1: Shortcut, find the overlap area $A(x)$; the emf is $-Bv\,dA/dx$
1. Let $k = \tfrac{2}{\sqrt3}$. At a distance $X$ along the axis, the field triangle has width $kX$ and the moved loop has width $k(x - X)$; both are centred on the axis, so the overlap width is the smaller of the two.
2. For $0 \le x \le L$: $A = k\int_0^x \min(X, x - X)\,dX = \tfrac{k x^2}{4}$, so $\tfrac{dA}{dx} = \tfrac{kx}{2}$ grows linearly to $\tfrac{kL}{2}$.
3. For $L \le x \le 2L$: the overlap runs from $X = x - L$ to $L$ and $A = \tfrac{k x^2}{4} - k(x - L)^2$, so $\tfrac{dA}{dx} = k\left(2L - \tfrac{3x}{2}\right)$: it falls through zero at $x = \tfrac{4L}{3}$ and reaches $-kL$ at $x = 2L$.
4. With $E = -Bv\,\tfrac{dA}{dx}$: a linear dip to $-\tfrac{kBvL}{2}$ at $x = L$, a zero at $\tfrac{4L}{3}$ (before $\tfrac{3L}{2}$), and a peak $+kBvL$ at $2L$, twice the dip. **Answer (a).** (b) has the wrong peak size, (c) never changes sign, (d) has a jump the smooth area does not allow.

### Check it by computer
```python
import numpy as np
k = 2/np.sqrt(3); L = 1.0
def area(d):
    X = np.linspace(max(0, d - L), min(d, L), 4001)
    return np.trapezoid(np.maximum(np.minimum(k*(d - X), k*X), 0), X)
ds = np.linspace(0, 2, 401); E = -np.gradient([area(d) for d in ds], ds)
print(round(E[200], 3), round(E[-2], 3), round(ds[220 + np.argmin(np.abs(E[220:380]))], 3))
```

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Faraday's law of induction (Wikipedia)](https://en.wikipedia.org/wiki/Faraday%27s_law_of_induction)

## P2 | mcq | Gravitation · orbit with an extra central force | a | m=3 neg=1 part=Physics
A particle of mass $m$ circles a mass $M \gg m$ at radius $r_0$ with period $T_0$. An extra central potential energy $V_c(r) = \tfrac{m\alpha}{r^3}$ ($\alpha > 0$) is added, and the particle keeps the same circular orbit of radius $r_0$ with a new period $T_1$. Find $\dfrac{T_1^2 - T_0^2}{T_1^2}$.
- $\dfrac{3\alpha}{GMr_0^2}$
- $\dfrac{\alpha}{2GMr_0^2}$
- $\dfrac{\alpha}{GMr_0^2}$
- $\dfrac{2\alpha}{GMr_0^2}$

### Method 1: Shortcut, the extra force is outward and weakens the pull
1. $F_c = -\tfrac{dV_c}{dr} = \tfrac{3m\alpha}{r^4}$, pointing outward.
2. Before: $\omega_0^2 = \tfrac{GM}{r_0^3}$. After: $m\omega_1^2r_0 = \tfrac{GMm}{r_0^2} - \tfrac{3m\alpha}{r_0^4}$, so $\omega_1^2 = \tfrac{GM}{r_0^3} - \tfrac{3\alpha}{r_0^5}$.
3. $\tfrac{T_1^2 - T_0^2}{T_1^2} = 1 - \tfrac{\omega_1^2}{\omega_0^2} = \tfrac{3\alpha/r_0^5}{GM/r_0^3} = \tfrac{3\alpha}{GMr_0^2}$. **Answer (a).** Forgetting the factor 3 from differentiating $r^{-3}$ gives (c).

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Circular orbit (Wikipedia)](https://en.wikipedia.org/wiki/Circular_orbit)

## P3 | mcq | X-rays · Moseley's law and the cut-off wavelength | a | m=3 neg=1 part=Physics
An electron beam hits a target with $Z = 46$; the ratio $r$ of the $K_\alpha$ wavelength to the cut-off wavelength is 2. The same beam hits a target with $Z = 41$. Find the new $r$.
- 2.53
- 1.27
- 2.24
- 1.58

### Method 1: Shortcut, only $\lambda_{K\alpha}$ changes
1. The cut-off wavelength $\lambda_c = \tfrac{hc}{eV}$ depends only on the accelerating voltage, which is the same.
2. Moseley: $\tfrac{1}{\lambda_{K\alpha}} \propto (Z - 1)^2$, so $r \propto \tfrac{1}{(Z - 1)^2}$.
3. $r' = 2\cdot\left(\tfrac{45}{40}\right)^2 = 2.53$. **Answer (a).** Using $Z$ instead of $Z - 1$ gives about 2.52, close but not an option; (b), (c), (d) come from inverting the ratio or dropping the square.

### Check it by computer
```python
print(2*(45/40)**2)
```

### Sources
- [Lesson: The hydrogen atom](/lessons/hydrogen-atom)
- [Moseley's law (Wikipedia)](https://en.wikipedia.org/wiki/Moseley%27s_law)

## P4 | mcq | Magnetism · torque on a hanging current loop | a | m=3 neg=1 part=Physics
A stiff insulated wire is bent into a circular loop of radius $r$ and mass $m$, with both ends running off tangentially from the same point at the top. The ends rest on conducting supports $P$ and $Q$, so the loop hangs vertically below the line $PQ$, in a uniform vertical field $B_0$. When a current $I$ flows, the loop swings about $PQ$ by an angle $\theta$. Find $\theta$.
- $\tan\theta = \dfrac{\pi rIB_0}{mg}$
- $\tan\theta = \dfrac{2\pi rIB_0}{mg}$
- $\tan\theta = \dfrac{\pi rIB_0}{2mg}$
- $\tan\theta = \dfrac{mg}{\pi rIB_0}$

### Method 1: Shortcut, balance two torques about $PQ$
1. Magnetic moment $\mu = I\pi r^2$, normal to the loop. When the loop has turned by $\theta$ from vertical, the angle between the normal and $B_0$ is $90^\circ - \theta$, so the magnetic torque is $I\pi r^2B_0\cos\theta$.
2. The centre of mass is the centre of the loop, a distance $r$ below $PQ$, so gravity's torque is $mgr\sin\theta$.
3. $I\pi r^2B_0\cos\theta = mgr\sin\theta$ gives $\tan\theta = \tfrac{\pi rIB_0}{mg}$. **Answer (a).** (d) is the reciprocal; (b) and (c) have the wrong factor of 2.

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Magnetic moment (Wikipedia)](https://en.wikipedia.org/wiki/Magnetic_moment)

## P5 | msq | Electrostatics · dipole near a charged shell | b;d | m=4 neg=2 part=Physics
A small dipole $\vec p_0$ with moment of inertia $I$ about its centre is held (free to rotate) at distance $r$ from the centre of a spherical shell of radius $R$ carrying uniform surface charge density $\sigma$. It starts at a small angle $\theta$ from the radial line and is released from rest. Which are correct?
- it oscillates for any finite $r$
- it oscillates for any finite $r > R$
- at $r = 2R$ the angular frequency is $\sqrt{\dfrac{2\sigma p_0}{\epsilon_0 I}}$
- at $r = 10R$ the angular frequency is $\sqrt{\dfrac{\sigma p_0}{100\epsilon_0 I}}$

### Method 1: Shortcut, the shell acts like a point charge outside and gives no field inside
1. Outside: $E = \tfrac{\sigma R^2}{\epsilon_0 r^2}$ along the radius. Inside, $E = 0$ and there is no restoring torque, so (a) is false and (b) is true.
2. Restoring torque $p_0E\sin\theta \approx p_0E\theta$, so $\omega^2 = \tfrac{p_0E}{I} = \tfrac{\sigma p_0R^2}{\epsilon_0 I r^2}$.
3. $r = 2R$: $\omega^2 = \tfrac{\sigma p_0}{4\epsilon_0 I}$, not $\tfrac{2\sigma p_0}{\epsilon_0 I}$: (c) false. $r = 10R$: $\omega^2 = \tfrac{\sigma p_0}{100\epsilon_0 I}$: (d) true. **Answer (b), (d).**

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Shell theorem (Wikipedia)](https://en.wikipedia.org/wiki/Shell_theorem)

## P6 | msq | Fluids · buoyancy and Stokes drag | a;b;d | m=4 neg=2 part=Physics
A table tennis ball of radius $\tfrac32\times10^{-2}$ m and mass $\tfrac{22}{7}\times10^{-3}$ kg is pushed slowly to a depth $d = 0.7$ m in water and released from rest. It leaves the surface at speed $v$ (dry) and rises to height $H$. Use $\pi = \tfrac{22}{7}$, $g = 10$ m s$^{-2}$, water density $10^3$ kg m$^{-3}$, viscosity $10^{-3}$ Pa s. Which are correct?
- the work done in pushing it down to depth $d$ is 0.077 J
- ignoring viscosity, $v = 7$ m/s
- ignoring viscosity, $H = 1.4$ m
- the ratio of the net force (leaving out viscosity) to the largest viscous force in water is $\tfrac{500}{9}$

### Method 1: Shortcut, net upward force times depth
1. Volume $= \tfrac43\pi r^3 = 1.4143\times10^{-5}$ m$^3$, buoyancy $= 0.1414$ N, weight $= 0.0314$ N, so the net upward force is $0.11$ N.
2. Pushing slowly against $0.11$ N through $0.7$ m takes $0.077$ J: (a) true.
3. Without viscosity that work comes back as kinetic energy: $\tfrac12mv^2 = 0.077$ gives $v^2 = 49$, $v = 7$ m/s: (b) true. Then $H = \tfrac{v^2}{2g} = 2.45$ m, not 1.4: (c) false.
4. Largest Stokes force (at $v = 7$): $6\pi\eta rv = 1.98\times10^{-3}$ N. Ratio $\tfrac{0.11}{1.98\times10^{-3}} = 55.6 = \tfrac{500}{9}$: (d) true. **Answer (a), (b), (d).**

### Check it by computer
```python
pi = 22/7; r = 1.5e-2; m = 22/7*1e-3
net = 1000*4/3*pi*r**3*10 - m*10
v = (2*net*0.7/m)**0.5
print(net*0.7, v, v*v/20, net/(6*pi*1e-3*r*v), 500/9)
```

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Stokes' law (Wikipedia)](https://en.wikipedia.org/wiki/Stokes%27_law)

## P7 | msq | Magnetism · a mass spectrometer | a;b | m=4 neg=2 part=Physics hint="The figure shows the ion entering the field region at right angles and turning back onto a detector beside its entry line."
A singly charged positive ion of mass number $A_M$ is accelerated from rest through 192 V and enters, at right angles to its edge, a region of width $w$ with field $B_0 = 0.1$ T (out of the page). It turns round and hits a detector at a distance $x$ from its entry line; the detector covers distances from $x_0$ to $x_1$. Take the nucleon mass $\tfrac53\times10^{-27}$ kg and $e = 1.6\times10^{-19}$ C. Which are correct?
- for $H^+$, $x = 4$ cm
- for $A_M = 144$, $x = 48$ cm
- to detect all ions with $1 \le A_M \le 196$, the detector must be at least $x_1 - x_0 = 55$ cm long
- to detect ions with $A_M = 196$, the field region must be at least 56 cm wide

### Method 1: Shortcut, a half-circle of radius $\sqrt{2mV/q}/B$
1. $r = \tfrac{\sqrt{2mV/e}}{B}$. For $A_M = 1$: $\tfrac{2\cdot\frac53\times10^{-27}\cdot192}{1.6\times10^{-19}} = 4\times10^{-6}$, so $r = \tfrac{2\times10^{-3}}{0.1} = 2$ cm and $x = 2r = 4$ cm: (a) true.
2. $r \propto \sqrt{A_M}$: $A_M = 144$ gives $r = 24$ cm, $x = 48$ cm: (b) true.
3. $A_M = 196$ gives $r = 28$ cm, $x = 56$ cm. The detector must span 4 cm to 56 cm, a length of 52 cm, not 55: (c) false.
4. The deepest the ion goes into the field is one radius, 28 cm, so $w = 28$ cm suffices, not 56: (d) false. **Answer (a), (b).**

### Check it by computer
```python
for A in (1, 144, 196):
    r = (2*A*5/3*1e-27*192/1.6e-19)**0.5/0.1
    print(A, round(100*r, 2), round(200*r, 2))
```

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Mass spectrometry (Wikipedia)](https://en.wikipedia.org/wiki/Mass_spectrometry)

## P8 | num | Measurement · error in the volume of a cone | 3 | m=4 part=Physics
A cone's base diameter and height are both measured as 20.0 cm with a scale of least count 2 mm. Find the maximum percentage error in its volume.

### Method 1: Shortcut, add relative errors with their powers
1. $V = \tfrac{\pi}{12}d^2h$, so $\tfrac{\Delta V}{V} = 2\tfrac{\Delta d}{d} + \tfrac{\Delta h}{h}$.
2. Each reading has error $0.2$ cm in $20.0$ cm, that is 1%. So $\tfrac{\Delta V}{V} = 2(1\%) + 1\% = 3\%$. **Answer 3.**

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Propagation of uncertainty (Wikipedia)](https://en.wikipedia.org/wiki/Propagation_of_uncertainty)

## P9 | num | Kinematics · two projectiles that collide | 2 | m=4 part=Physics
A ball is thrown from $(0, 0)$ on level ground with speed $v_0$ at angle $\theta_0$ to $+x$. At the same instant a stone is thrown from $(L, 0)$ at angle $180^\circ - \theta_1$ to $+x$ with a suitable speed, and it hits the ball. For fixed $v_0$: with $(\theta_0, \theta_1) = (45^\circ, 45^\circ)$ it hits after $T_1$; with $(60^\circ, 30^\circ)$ after $T_2$. Find $(T_1/T_2)^2$.

### Method 1: Shortcut, gravity cancels in the relative motion
1. Both fall with the same $g$, so they meet only if their vertical launch speeds are equal: $u\sin\theta_1 = v_0\sin\theta_0$.
2. They then close the horizontal gap at a steady rate: $T = \dfrac{L}{v_0\cos\theta_0 + u\cos\theta_1}$.
3. Case 1: $u = v_0$, $T_1 = \tfrac{L}{\sqrt2\,v_0}$. Case 2: $u = \sqrt3\,v_0$, $T_2 = \dfrac{L}{\frac{v_0}{2} + \frac{3v_0}{2}} = \tfrac{L}{2v_0}$.
4. $\left(\tfrac{T_1}{T_2}\right)^2 = \left(\tfrac{2}{\sqrt2}\right)^2 = 2$. **Answer 2.**

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)

## P10 | num | Gauss's law · flux through part of a cylinder | 3 | m=4 part=Physics hint="The figure is a closed cylinder with the charge at its centre; lines from the charge to the rim of each end make the half-angle with the axis."
A charge $q$ sits at the centre $P$ of a closed cylinder. Each circular rim subtends a half-angle $\theta$ at $P$, measured from the axis. For $\theta = 30^\circ$ the flux through the curved surface is $\Phi$; for $\theta = 60^\circ$ it is $\Phi/\sqrt n$. Find $n$.

### Method 1: Shortcut, use the solid angle of each end
1. A cone of half-angle $\theta$ covers the fraction $\tfrac{1 - \cos\theta}{2}$ of all directions, so each flat end gets $\tfrac{q}{\epsilon_0}\cdot\tfrac{1 - \cos\theta}{2}$.
2. The curved surface gets the rest: $\tfrac{q}{\epsilon_0}\left(1 - (1 - \cos\theta)\right) = \tfrac{q\cos\theta}{\epsilon_0}$.
3. $\tfrac{\cos60^\circ}{\cos30^\circ} = \tfrac{1/2}{\sqrt3/2} = \tfrac{1}{\sqrt3}$, so $n = 3$. **Answer 3.**

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Solid angle (Wikipedia)](https://en.wikipedia.org/wiki/Solid_angle)

## P11 | num | Ray optics · two prisms and minimum deviation | 12 | m=4 part=Physics hint="The figure shows two equilateral prisms side by side with facing sides parallel; the ray enters the left prism."
Two equilateral prisms $P_1$ ($\mu = \sqrt{3/2}$) and $P_2$ ($\mu = \sqrt3$) stand in vacuum with their facing sides parallel. A ray enters $P_1$ at incidence $\theta$, crosses into $P_2$, and goes through $P_2$ at minimum deviation. Then $\theta = \sin^{-1}\left[\sqrt{\tfrac32}\sin\tfrac{\pi}{\beta}\right]$. Find $\beta$.

### Method 1: Shortcut, work backwards from $P_2$
1. Minimum deviation in an equilateral prism means the inside ray makes $30^\circ$ with each face normal. In $P_2$: $\sin i_2 = \sqrt3\sin30^\circ = \tfrac{\sqrt3}{2}$, so the ray enters $P_2$ at $60^\circ$.
2. The gap faces are parallel, so the ray leaves $P_1$ at $60^\circ$ too. Inside $P_1$: $\sin r' = \tfrac{\sin60^\circ}{\sqrt{3/2}} = \tfrac{1}{\sqrt2}$, $r' = 45^\circ$.
3. The prism angle is $60^\circ$, so the first refraction angle is $r = 60^\circ - 45^\circ = 15^\circ = \tfrac{\pi}{12}$, and $\sin\theta = \sqrt{\tfrac32}\sin\tfrac{\pi}{12}$.
4. $\beta = 12$. **Answer 12.**

### Sources
- [Lesson: Optics: ray and wave](/lessons/optics-ray-and-wave)
- [Minimum deviation (Wikipedia)](https://en.wikipedia.org/wiki/Minimum_deviation)

## P12 | num | Electrostatics · potentials of a line charge and a shell | 171 | m=4 part=Physics hint="The figure shows the wire along a diameter of the shell; P and R lie on a line through the centre at right angles to the wire."
An infinite straight wire with charge $5$ nC/m runs through the centre of a spherical shell of radius 1 m that carries 10 nC spread uniformly. Point $P$ is 0.5 m from the centre and point $R$ is 2 m from it, both on a line through the centre perpendicular to the wire. With $\tfrac{1}{4\pi\epsilon_0} = 9\times10^9$ and $\ln2 = 0.7$, find $|V_P - V_R|$ in volts (ignore the holes the wire makes in the shell).

### Method 1: Shortcut, add the two contributions
1. Shell: inside it the potential is $\tfrac{kQ}{R_s} = 90$ V; at 2 m it is $\tfrac{kQ}{2} = 45$ V. Difference $45$ V.
2. Wire: $V(r_1) - V(r_2) = 2k\lambda\ln\tfrac{r_2}{r_1} = 2\cdot9\times10^9\cdot5\times10^{-9}\cdot\ln4 = 90\times1.4 = 126$ V.
3. Both make $P$ higher than $R$, so $V_P - V_R = 45 + 126 = 171$ V. **Answer 171.**

### Check it by computer
```python
k = 9e9
print(k*10e-9*(1 - 0.5) + 2*k*5e-9*2*0.7)
```

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Electric potential (Wikipedia)](https://en.wikipedia.org/wiki/Electric_potential)

## P13 | num | Surface tension · soap bubble in a lowered pressure | 96 | m=4 part=Physics
A soap bubble sits in a chamber at $P_0 = 10^5$ Pa with excess pressure $\Delta P = 144$ Pa. The chamber pressure is lowered to $\tfrac{8P_0}{27}$ at constant temperature. Treating $\Delta P$ as much smaller than the chamber pressure throughout, find the new excess pressure in Pa.

### Method 1: Shortcut, Boyle's law fixes the new radius
1. The gas inside is at about the chamber pressure, and $pV$ is constant, so $P_0r^3 = \tfrac{8P_0}{27}r'^3$ and $r' = \tfrac32r$.
2. Excess pressure $\tfrac{4T}{r}$ falls as $\tfrac1r$: $\Delta P' = \tfrac{144}{1.5} = 96$ Pa. **Answer 96.**

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Soap bubble (Wikipedia)](https://en.wikipedia.org/wiki/Soap_bubble)

## P14 | num | Wave optics · Young's slits with a varying gap | 598..602 | m=3 part=Physics hint="Answer in micrometres."
Paragraph I. In Young's experiment the slit separation is $d = (0.8 + 0.04\sin\omega t)$ mm with $\omega = 0.08$ rad s$^{-1}$; the screen is 1 m away and $\lambda = 6000$ Å. The central fringe stays at $O$. The 8th bright fringe above $O$ moves between two extreme positions. Find their separation in micrometres.

### Method 1: Shortcut, fringe position is $\frac{n\lambda D}{d}$
1. $y_8 = \tfrac{8\lambda D}{d} = \tfrac{4.8\times10^{-6}}{d}$ m. It is farthest out at $d = 0.76$ mm and closest in at $d = 0.84$ mm.
2. $\Delta y = 4.8\times10^{-6}\left(\tfrac{1}{0.76\times10^{-3}} - \tfrac{1}{0.84\times10^{-3}}\right) = 6.015\times10^{-4}$ m $\approx 601.5$ µm. **Answer about 601.5** (the key accepts 598 to 602).

### Check it by computer
```python
print(8*6e-7*1*(1/0.76e-3 - 1/0.84e-3)*1e6)
```

### Sources
- [Lesson: Optics: ray and wave](/lessons/optics-ray-and-wave)
- [Young's interference experiment (Wikipedia)](https://en.wikipedia.org/wiki/Young%27s_interference_experiment)

## P15 | num | Wave optics · speed of a moving fringe | 23.5..24.5 | m=3 part=Physics hint="Answer in micrometres per second."
Paragraph I (as in P14). Find the maximum speed, in µm/s, of the 8th bright fringe.

### Method 1: Shortcut, differentiate $y = \frac{8\lambda D}{d}$
1. $\left|\tfrac{dy}{dt}\right| = \tfrac{8\lambda D}{d^2}\left|\tfrac{dd}{dt}\right|$ with $\tfrac{dd}{dt} = 0.04\times10^{-3}\cdot0.08\cos\omega t = 3.2\times10^{-6}\cos\omega t$ m/s.
2. The rate of change of $d$ is largest when $\sin\omega t = 0$, where $d = 0.8$ mm: speed $= \tfrac{4.8\times10^{-6}\cdot3.2\times10^{-6}}{(0.8\times10^{-3})^2} = 2.4\times10^{-5}$ m/s $= 24$ µm/s.
3. A full search over $t$ gives about 24.1 µm/s, because $d$ is a little smaller just after that instant. **Answer about 24** (the key accepts 23.5 to 24.5).

### Check it by computer
```python
import numpy as np
t = np.linspace(0, 2*np.pi/0.08, 400001)
d = (0.8 + 0.04*np.sin(0.08*t))*1e-3; dd = 0.04e-3*0.08*np.cos(0.08*t)
print(np.max(np.abs(8*6e-7*dd/d**2))*1e6)
```

### Sources
- [Lesson: Optics: ray and wave](/lessons/optics-ray-and-wave)

## P16 | num | Collisions · hitting an oscillating pair | 0.74..0.76 | m=3 part=Physics
Paragraph II. Particles 1 and 2 (mass $m$ each) joined by a light spring lie on a smooth floor, centre of mass at $x_0$, with $x_1 = x_0 + d + a\sin\omega t$ and $x_2 = x_0 - d - a\sin\omega t$ ($d > 2a$). Particle 3 (mass $m$) moves towards particle 2 with speed $u_0 = \tfrac{a\omega}{2}$ and collides elastically with it at time $t_0$. Afterwards 1 and 2 have centre-of-mass speed $v_{cm}$ and oscillate with amplitude $b$ and the same $\omega$. If $t_0 = 0$, find $\tfrac{v_{cm}}{a\omega}$.

### Method 1: Shortcut, equal masses swap velocities
1. At $t = 0$: $\dot x_1 = a\omega$ and $\dot x_2 = -a\omega$ (particle 2 is moving towards particle 3).
2. An elastic head-on collision of equal masses swaps their velocities: particle 2 now moves at $+\tfrac{a\omega}{2}$.
3. $v_{cm} = \tfrac{a\omega + a\omega/2}{2} = \tfrac{3a\omega}{4}$, so the ratio is $0.75$. **Answer 0.75.**

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Elastic collision (Wikipedia)](https://en.wikipedia.org/wiki/Elastic_collision)

## P17 | num | Oscillations · new amplitude after a collision | 4.2..4.3 | m=3 part=Physics
Paragraph II (as in P16). If the collision happens at $t_0 = \tfrac{\pi}{2\omega}$, find $\tfrac{4b^2}{a^2}$.

### Method 1: Shortcut, amplitude from displacement and velocity in the CM frame
1. At $t_0 = \tfrac{\pi}{2\omega}$ both particles are at rest at their extremes, each displaced $a$ outward. After the swap, particle 2 moves at $+\tfrac{a\omega}{2}$ and particle 3 stops.
2. $v_{cm} = \tfrac{a\omega}{4}$. In the CM frame particle 2 moves at $+\tfrac{a\omega}{4}$ and particle 1 at $-\tfrac{a\omega}{4}$, each still displaced $a$ from its centre.
3. $b^2 = a^2 + \left(\tfrac{a\omega/4}{\omega}\right)^2 = \tfrac{17a^2}{16}$, so $\tfrac{4b^2}{a^2} = \tfrac{17}{4} = 4.25$. **Answer 4.25.**

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Simple harmonic motion (Wikipedia)](https://en.wikipedia.org/wiki/Simple_harmonic_motion)

## C1 | mcq | Atomic structure · kinetic energy in Bohr orbits | b | m=3 neg=1 part=Chemistry
In Bohr's model, which electron has the largest kinetic energy?
- first orbit of H
- first orbit of He$^+$
- second orbit of He$^+$
- second orbit of Li$^{2+}$

### Method 1: Shortcut, kinetic energy is $13.6\,Z^2/n^2$ eV
1. In a Bohr orbit the kinetic energy equals minus the total energy: $13.6\,\tfrac{Z^2}{n^2}$ eV.
2. H, $n = 1$: 13.6. He$^+$, $n = 1$: $13.6\times4 = 54.4$. He$^+$, $n = 2$: 13.6. Li$^{2+}$, $n = 2$: $13.6\times\tfrac94 = 30.6$.
3. The largest is He$^+$ in its first orbit. **Answer (b).** Li$^{2+}$ has the biggest $Z$, but $n = 2$ divides by 4, which is the trap.

### Sources
- [Lesson: The hydrogen atom](/lessons/hydrogen-atom)
- [Bohr model (Wikipedia)](https://en.wikipedia.org/wiki/Bohr_model)

## C2 | mcq | Solid state · a metal-deficient oxide | d | m=3 neg=1 part=Chemistry
In the oxide $\mathrm{M_XY_2O_4}$ ($M$ and $Y$ metals), $Y$ is $+3$ and $M$ is partly $+2$ and partly $+3$. If one third of the $M$ ions are $M^{2+}$, find $X$.
- 0.25
- 0.33
- 0.67
- 0.75

### Method 1: Shortcut, balance the charges
1. Oxygen gives $-8$ and two $Y^{3+}$ give $+6$, so the $M$ ions must supply $+2$ in total.
2. The average charge of $M$ is $\tfrac13(2) + \tfrac23(3) = \tfrac83$.
3. $X\cdot\tfrac83 = 2$ gives $X = 0.75$. **Answer (d).** Option (b) is just the $M^{2+}$ fraction, and (c) the $M^{3+}$ fraction.

### Sources
- [Lesson: Mole concept and stoichiometry](/lessons/mole-concept-and-stoichiometry)
- [Non-stoichiometric compound (Wikipedia)](https://en.wikipedia.org/wiki/Non-stoichiometric_compound)

## C3 | mcq | Organic chemistry · from glucose to benzene hexachloride | d | m=3 neg=1 part=Chemistry hint="The options are drawn as structures; we name them."
L-glucose is heated with HI, and the product is passed over Cr$_2$O$_3$ at 775 K and 10 to 20 atm to give $P$. $P$ with excess Cl$_2$ under UV light gives $Q$. What is $Q$?
- hexachlorobenzene, $\mathrm{C_6Cl_6}$
- 1,3,5-trichlorobenzene
- 1,4-dichlorobenzene
- 1,2,3,4,5,6-hexachlorocyclohexane, $\mathrm{C_6H_6Cl_6}$

### Method 1: Shortcut, HI makes hexane, Cr$_2$O$_3$ makes benzene, UV chlorine adds
1. Heating glucose (either enantiomer) with HI removes all oxygen and gives n-hexane: the six carbons are in a straight chain.
2. Cr$_2$O$_3$ at about 775 K and 10 to 20 atm aromatises n-hexane to benzene, $P$.
3. Excess Cl$_2$ in UV light adds across benzene by a free-radical route, giving benzene hexachloride, $\mathrm{C_6H_6Cl_6}$. **Answer (d).**
4. The chlorobenzenes in (a) to (c) need substitution with a Lewis acid such as FeCl$_3$ in the dark, not UV light.

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Hexachlorocyclohexane (Wikipedia)](https://en.wikipedia.org/wiki/Hexachlorocyclohexane)

## C4 | mcq | p-block chemistry · fluorinating PCl$_5$ | a | m=3 neg=1 part=Chemistry note="The final key accepts (A) or (B): both ion pairs have been reported, depending on the fluorinating agent and the conditions."
Which species form when phosphorus pentachloride is fluorinated in a polar organic solvent?
- $[\mathrm{PF_4}]^+[\mathrm{PF_6}]^-$ and $[\mathrm{PCl_4}]^+[\mathrm{PF_6}]^-$
- $[\mathrm{PCl_4}]^+[\mathrm{PCl_4F_2}]^-$ and $[\mathrm{PCl_4}]^+[\mathrm{PF_6}]^-$
- $\mathrm{PF_3}$ and $\mathrm{PCl_3}$
- $\mathrm{PF_5}$ and $\mathrm{PCl_3}$

### Method 1: Shortcut, a polar solvent favours ionic forms
1. In polar solvents PCl$_5$ itself ionises to $[\mathrm{PCl_4}]^+[\mathrm{PCl_6}]^-$, just as it does in the solid. Fluorination keeps that ionic pattern.
2. Fluoride goes preferentially to the anion, giving $[\mathrm{PF_6}]^-$ (or a mixed $[\mathrm{PCl_4F_2}]^-$ when fluorination is partial), with $[\mathrm{PCl_4}]^+$ as the cation. Both (a) and (b) contain such ion pairs.
3. (c) and (d) contain PCl$_3$, which would need reduction of phosphorus(V); fluorination does not change the oxidation state. **Answer (a)** (the key also accepts (b)).

### Sources
- [Lesson: Chemical bonding](/lessons/chemical-bonding)
- [Phosphorus pentachloride (Wikipedia)](https://en.wikipedia.org/wiki/Phosphorus_pentachloride)

## C5 | msq | Electrochemistry · the hydrazine fuel cell | a;c | m=4 neg=2 part=Chemistry
Aqueous hydrazine is oxidised electrochemically by O$_2$ to give electrical energy; one product is N$_2$(g). Which are correct?
- at the anode, OH$^-$ reacts with N$_2$H$_4$ to give N$_2$ and water, releasing 4 electrons to the anode
- at the cathode, N$_2$H$_4$ breaks into N$_2$ and nascent hydrogen, which reacts with oxygen to form water
- at the cathode, O$_2$ is converted to OH$^-$
- oxides of nitrogen are major by-products

### Method 1: Shortcut, write the two half-reactions of the alkaline cell
1. Anode (oxidation): $\mathrm{N_2H_4 + 4OH^- \to N_2 + 4H_2O + 4e^-}$. That is (a).
2. Cathode (reduction): $\mathrm{O_2 + 2H_2O + 4e^- \to 4OH^-}$. That is (c).
3. (b) puts the fuel at the cathode, where reduction happens, which is wrong; (d) is wrong because the nitrogen ends up as N$_2$, which is the point of the cell. **Answer (a), (c).**

### Sources
- [Lesson: Chemical kinetics and electrochemistry](/lessons/chemical-kinetics-and-electrochemistry)
- [Hydrazine fuel cell (Wikipedia)](https://en.wikipedia.org/wiki/Hydrazine#Fuel_cells)

## C6 | msq | Organic chemistry · ordering reagents in a synthesis | c;d | m=4 neg=2 part=Chemistry hint="The structures are described in words."
$P$ is a cyclopentanone carrying an acetate ester (OAc) on the ring carbon two positions from the C=O, and two side chains on the carbons in between; each side chain contains a C≡C triple bond, one ending in CO$_2$Et and the other in CN. $Q$ is the same skeleton with both ring oxygens as OH groups (a 1,3-diol), both triple bonds turned into cis double bonds, CO$_2$H in place of CO$_2$Et and CHO in place of CN. Which reagent sequences convert $P$ into $Q$?
- (i) Lindlar's catalyst, H$_2$; (ii) SnCl$_2$/HCl; (iii) NaBH$_4$; (iv) H$_3$O$^+$
- (i) Lindlar's catalyst, H$_2$; (ii) H$_3$O$^+$; (iii) SnCl$_2$/HCl; (iv) NaBH$_4$
- (i) NaBH$_4$; (ii) SnCl$_2$/HCl; (iii) H$_3$O$^+$; (iv) Lindlar's catalyst, H$_2$
- (i) Lindlar's catalyst, H$_2$; (ii) NaBH$_4$; (iii) SnCl$_2$/HCl; (iv) H$_3$O$^+$

### Method 1: Shortcut, NaBH$_4$ must act before an aldehyde or imine exists
1. The jobs: ketone to alcohol (NaBH$_4$), triple bonds to cis double bonds (Lindlar), CN to CHO (Stephen reduction: SnCl$_2$/HCl gives an iminium salt, then H$_3$O$^+$ hydrolyses it), and both esters to acid and alcohol (H$_3$O$^+$).
2. NaBH$_4$ would also reduce the CHO, or the iminium salt, so it must come before SnCl$_2$/HCl. Lindlar hydrogenation is harmless at any point.
3. (c): NaBH$_4$, then Stephen reduction and hydrolysis, then Lindlar: works. (d): Lindlar, NaBH$_4$, then Stephen reduction and hydrolysis: works.
4. (a) runs NaBH$_4$ on the iminium salt (giving an amine); (b) runs NaBH$_4$ after the aldehyde forms. **Answer (c), (d).**

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Stephen aldehyde synthesis (Wikipedia)](https://en.wikipedia.org/wiki/Stephen_aldehyde_synthesis)

## C7 | msq | p-block chemistry · oxoacids of sulphur | b;d | m=4 neg=2 part=Chemistry
Which of these have a peroxide (O–O) linkage?
- H$_2$S$_2$O$_7$
- H$_2$S$_2$O$_8$
- H$_2$S$_2$O$_5$
- H$_2$SO$_5$

### Method 1: Shortcut, recall the four structures
1. H$_2$S$_2$O$_8$ (peroxodisulphuric acid, Marshall's acid) is HO$_3$S–O–O–SO$_3$H: peroxide.
2. H$_2$SO$_5$ (peroxomonosulphuric acid, Caro's acid) is HO–O–SO$_2$–OH: peroxide.
3. H$_2$S$_2$O$_7$ (oleum, pyrosulphuric acid) has an S–O–S bridge, and H$_2$S$_2$O$_5$ (disulphurous acid) has an S–S bond: no peroxide. **Answer (b), (d).**

### Sources
- [Lesson: Periodic table and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [Peroxymonosulfuric acid (Wikipedia)](https://en.wikipedia.org/wiki/Peroxymonosulfuric_acid)

## C8 | num | Surface chemistry · area per adsorbed molecule | 2500 | m=4 part=Chemistry
To form a full monolayer of acetic acid on 1 g of charcoal, 100 mL of 0.5 M acetic acid was used; the acid left unadsorbed needed 40 mL of 1 M NaOH. Charcoal's surface area is $1.5\times10^2$ m$^2$ g$^{-1}$ and $N_A = 6.0\times10^{23}$. If each molecule occupies $P\times10^{-23}$ m$^2$, find $P$.

### Method 1: Shortcut, adsorbed = taken minus left
1. Taken: $0.1\times0.5 = 0.05$ mol. Left: $0.04\times1 = 0.04$ mol. Adsorbed: $0.01$ mol $= 6.0\times10^{21}$ molecules.
2. Area per molecule $= \tfrac{150}{6.0\times10^{21}} = 2.5\times10^{-20}$ m$^2$ $= 2500\times10^{-23}$ m$^2$. **Answer 2500.**

### Sources
- [Lesson: Chemical thermodynamics and equilibrium](/lessons/chemical-thermodynamics-and-equilibrium)
- [Adsorption (Wikipedia)](https://en.wikipedia.org/wiki/Adsorption)

## C9 | num | Solutions · elevation of boiling point with van't Hoff factors | 150 | m=4 part=Chemistry
Vessel 1 has $w_2$ g of non-volatile solute $X$ in $w_1$ g of water; vessel 2 has $w_2$ g of non-volatile solute $Y$ in $w_1$ g of water, at the same temperature and pressure. $M_X$ is 80% of $M_Y$, and $X$'s van't Hoff factor is 1.2 times $Y$'s. The boiling-point elevation in vessel 1 is what percentage of that in vessel 2?

### Method 1: Shortcut, $\Delta T_b \propto i/M$ here
1. $\Delta T_b = iK_b\cdot\tfrac{w_2/M}{w_1/1000}$, and $K_b$, $w_1$, $w_2$ are the same in both vessels.
2. $\tfrac{\Delta T_1}{\Delta T_2} = \tfrac{i_X}{i_Y}\cdot\tfrac{M_Y}{M_X} = 1.2\times\tfrac{1}{0.8} = 1.5$, that is 150%. **Answer 150.**

### Sources
- [Lesson: Chemical thermodynamics and equilibrium](/lessons/chemical-thermodynamics-and-equilibrium)
- [Boiling-point elevation (Wikipedia)](https://en.wikipedia.org/wiki/Boiling-point_elevation)

## C10 | num | Biomolecules · hydrogen bonds in DNA | 41 | m=4 part=Chemistry
One strand of a double-stranded DNA reads 5′-AGTCACGTAAGTC-3′. Average energy per hydrogen bond: A–T pair 1.0 kcal mol$^{-1}$, G–C pair 1.5 kcal mol$^{-1}$ (and A–U 1.25). Ignoring phosphate repulsion, how much energy (kcal mol$^{-1}$) separates the two strands?

### Method 1: Shortcut, count pairs and bonds per pair
1. In the strand: A = 4, T = 3, G = 3, C = 3. Each A or T makes an A–T pair (7 pairs); each G or C makes a G–C pair (6 pairs). There is no U in DNA, so the A–U value is a distractor.
2. A–T has 2 hydrogen bonds, G–C has 3.
3. Energy $= 7\times2\times1.0 + 6\times3\times1.5 = 14 + 27 = 41$. **Answer 41.**

### Check it by computer
```python
s = "AGTCACGTAAGTC"
at = sum(s.count(c) for c in "AT"); gc = sum(s.count(c) for c in "GC")
print(at, gc, at*2*1.0 + gc*3*1.5)
```

### Sources
- [Lesson: Molecular basis of inheritance](/lessons/molecular-basis-of-inheritance)
- [Base pair (Wikipedia)](https://en.wikipedia.org/wiki/Base_pair)

## C11 | num | Nuclear chemistry · uranium–lead dating | 143 | m=4 part=Chemistry note="Dropped by the organisers: marks to all (MTA). Read as a mass ratio, the data give about 143; the round answer 135 comes only if 7 is read as a ratio of numbers of atoms, which is probably why the question was dropped."
A sample started as pure U-238; some has decayed to Pb-206 and the rest is unchanged. When the sample is $P\times10^8$ years old, the mass ratio of Pb-206 to U-238 is 7. With half-life $4.5\times10^9$ years and $\ln2 = 0.693$, find $P$.

### Method 1: Shortcut, convert the mass ratio to an atom ratio
1. Atoms of Pb per atom of U left: $7\times\tfrac{238}{206} = 8.087$. So $\tfrac{N_0}{N} = 1 + 8.087 = 9.087$.
2. $t = \tfrac{t_{1/2}}{\ln2}\ln\tfrac{N_0}{N} = \tfrac{4.5\times10^9}{0.693}\times2.207 = 1.433\times10^{10}$ years, so $P \approx 143$.
3. If 7 were a ratio of atoms, $\tfrac{N_0}{N} = 8 = 2^3$, three half-lives, giving $P = 135$. The question asked for mass, and the paper gave no value of $\ln 9.087$, so it was dropped.

### Check it by computer
```python
import math
r = 7*238/206
print(4.5e9/0.693*math.log(1 + r)/1e8, 3*4.5e9/1e8)
```

### Sources
- [Lesson: Chemical kinetics and electrochemistry](/lessons/chemical-kinetics-and-electrochemistry)
- [Uranium–lead dating (Wikipedia)](https://en.wikipedia.org/wiki/Uranium%E2%80%93lead_dating)

## C12 | num | Coordination chemistry · tetrahedral species | 4 | m=4 part=Chemistry note="The final key accepts 4 or 5; the difference is whether [Co(CN)4]4− is counted as tetrahedral."
How many of these are tetrahedral: $[\mathrm{Co(CN)_4}]^{4-}$, $[\mathrm{Co(CO)_3(NO)}]$, XeF$_4$, $[\mathrm{PCl_4}]^+$, $[\mathrm{PdCl_4}]^{2-}$, $[\mathrm{ICl_4}]^-$, $[\mathrm{Cu(CN)_4}]^{3-}$, P$_4$?

### Method 1: Shortcut, sort by electron count
1. Clearly tetrahedral: $[\mathrm{Co(CO)_3(NO)}]$ (18 electrons, like Ni(CO)$_4$), $[\mathrm{PCl_4}]^+$ (sp$^3$, no lone pair), $[\mathrm{Cu(CN)_4}]^{3-}$ (Cu(I), d$^{10}$) and P$_4$ (a tetrahedron of atoms). That is 4.
2. Square planar: XeF$_4$ and $[\mathrm{ICl_4}]^-$ (two lone pairs on the central atom) and $[\mathrm{PdCl_4}]^{2-}$ (d$^8$ with a heavy metal).
3. $[\mathrm{Co(CN)_4}]^{4-}$ has Co(0), d$^9$; textbooks differ on its shape, which is why the key accepts both counts. **Answer 4** (or 5).

### Sources
- [Lesson: Periodic table and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [Tetrahedral molecular geometry (Wikipedia)](https://en.wikipedia.org/wiki/Tetrahedral_molecular_geometry)

## C13 | num | Organic chemistry · phloroglucinol, methylation and Grignard | 12 | m=4 part=Chemistry note="The final key accepts 6 or 12: 12 if the Grignard adds to all three ketones, 6 if the hindered ketones are only reduced."
$P$ ($\mathrm{C_6H_6O_3}$) gives the ferric chloride test, has no intramolecular hydrogen bond, and reacts with 3 equivalents of NH$_2$OH to give an oxime $Q$. $P$ with excess CH$_3$I and KOH gives $R$. $R$ with excess isobutylmagnesium bromide and then H$_3$O$^+$ gives $S$. How many CH$_3$ groups does $S$ have?

### Method 1: Shortcut, phloroglucinol reacts as a triketone
1. A phenol (FeCl$_3$ test) with three oxygens, no intramolecular hydrogen bond, and a trioxime: $P$ is 1,3,5-trihydroxybenzene, which reacts in its keto form, cyclohexane-1,3,5-trione.
2. Excess CH$_3$I with KOH methylates every CH$_2$ between two C=O groups twice: $R$ is 2,2,4,4,6,6-hexamethylcyclohexane-1,3,5-trione, with 6 CH$_3$.
3. Isobutyl Grignard adds to each C=O, giving three tertiary alcohols, each carrying (CH$_3$)$_2$CHCH$_2$–, so 3 more groups of 2 methyls: $6 + 6 = 12$. **Answer 12.**
4. The ketones are very crowded, and isobutyl Grignard has a β-hydrogen, so it can instead reduce them to secondary alcohols; then $S$ keeps only 6 CH$_3$. That is why the key also accepts 6.

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Phloroglucinol (Wikipedia)](https://en.wikipedia.org/wiki/Phloroglucinol)

## C14 | num | Organic chemistry · ozonolysis and iodoform | 2 | m=3 part=Chemistry note="The final key accepts 2 or 4."
Paragraph I. $P$ ($\mathrm{C_9H_{18}O_2}$) decolourises bromine water and gives the iodoform test. Ozonolysis then H$_2$O$_2$ gives $Q$ and $R$; $Q$ gives the iodoform test and $R$ does not. $Q$ and $R$, oxidised with PCC and then heated, give $S$ and $T$, and both give the iodoform test. Complete copolymerisation of 500 mol of $Q$ with 500 mol of $R$ gives one mole of a single acyclic copolymer $U$ (H = 1, C = 12, O = 16). Find the total number of oxygen atoms in $S$ and $T$.

### Method 1: Shortcut, a diol with one C=C gives two hydroxy acids
1. One degree of unsaturation (the C=C) and two oxygens that end up in hydroxy acids: $P$ is $\mathrm{CH_3CH(OH)CH_2CH{=}CHCH_2CH(OH)CH_2CH_3}$.
2. Oxidative ozonolysis cuts the C=C into two acids: $Q$ = 3-hydroxybutanoic acid (has CH$_3$CH(OH)–, iodoform positive) and $R$ = 3-hydroxypentanoic acid (iodoform negative).
3. PCC makes the β-keto acids, which lose CO$_2$ on heating: $S$ = acetone and $T$ = butanone, both methyl ketones (iodoform positive).
4. Oxygens: $1 + 1 = 2$. **Answer 2.**

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Haloform reaction (Wikipedia)](https://en.wikipedia.org/wiki/Haloform_reaction)

## C15 | num | Polymers · mass of a condensation copolymer | 93018 | m=3 part=Chemistry
Paragraph I (as in C14). Find the molar mass of $U$.

### Method 1: Shortcut, monomer masses minus one water per link
1. $Q$ is $\mathrm{C_4H_8O_3}$ (104) and $R$ is $\mathrm{C_5H_{10}O_3}$ (118). They join by ester links, each releasing one water.
2. A single open chain of 1000 monomers has 999 links, so $999$ waters are lost.
3. $M = 500(104 + 118) - 999\times18 = 111000 - 17982 = 93018$. **Answer 93018.**

### Check it by computer
```python
print(500*(104 + 118) - 999*18)
```

### Sources
- [Lesson: Organic chemistry basics](/lessons/organic-chemistry-basics)
- [Polyhydroxybutyrate (Wikipedia)](https://en.wikipedia.org/wiki/Polyhydroxybutyrate)

## C16 | num | Coordination chemistry · ferricyanide and iodide | 2 | m=3 part=Chemistry
Paragraph II. Potassium iodide added to aqueous potassium ferricyanide sets up a reversible reaction forming a complex $P$; strong acid pushes it fully towards $P$. Adding ZnCl$_2$ to $P$ in slightly acidic solution gives a sparingly soluble complex $Q$. How many moles of KI are needed to make 2 moles of $P$?

### Method 1: Shortcut, iodide reduces Fe(III) to Fe(II) one electron at a time
1. $\mathrm{2[Fe(CN)_6]^{3-} + 2I^- \rightleftharpoons 2[Fe(CN)_6]^{4-} + I_2}$: $P$ is the ferrocyanide complex. Acid removes ferrocyanide as its acid and so drives the reaction forward.
2. Each ferricyanide takes one electron, from one iodide. So 2 mol of $P$ need 2 mol of KI. **Answer 2.**

### Sources
- [Lesson: Periodic table and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [Potassium ferrocyanide (Wikipedia)](https://en.wikipedia.org/wiki/Potassium_ferrocyanide)

## C17 | num | Coordination chemistry · zinc ferrocyanide | 3 | m=3 part=Chemistry note="The final key accepts 2 or 3: 3 for K2Zn3[Fe(CN)6]2, 2 for Zn2[Fe(CN)6]."
Paragraph II (as in C16). How many zinc ions are in the formula of $Q$?

### Method 1: Shortcut, the zinc test with potassium ferrocyanide
1. Zn$^{2+}$ with ferrocyanide gives a white (often bluish-white) precipitate, the standard qualitative test for zinc.
2. The precipitate is usually written $\mathrm{K_2Zn_3[Fe(CN)_6]_2}$, with 3 zinc ions. **Answer 3.**
3. With excess zinc the simple salt $\mathrm{Zn_2[Fe(CN)_6]}$ (2 zinc ions) can form, which is why the key accepts 2 as well.

### Sources
- [Lesson: Periodic table and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [Qualitative inorganic analysis (Wikipedia)](https://en.wikipedia.org/wiki/Qualitative_inorganic_analysis)
