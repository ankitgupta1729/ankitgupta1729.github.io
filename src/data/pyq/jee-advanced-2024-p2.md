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
