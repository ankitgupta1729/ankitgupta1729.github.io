---
id: jee-advanced-2025-p2
exam: iit-jee
year: 2025
subject: Physics, Chemistry and Mathematics
title: JEE Advanced 2025, Paper 2
paper: https://jeeadv.ac.in/past_qps/2025_2_English.pdf
source: official
status: verified
key: Every answer was checked against the final answer key that IIT Kanpur, the organising institute, printed into the archived English paper (the file at https://jeeadv.ac.in/past_qps/2025_2_English.pdf is headed "Final Answer Key Paper 2"); Physics Q4 was given marks to all.
marking: Three parts (Mathematics, Physics, Chemistry) of 16 questions and 60 marks each, 180 in all. In each part, Section 1 (Q1 to Q4) is single correct, +3 right, 0 blank, −1 wrong. Section 2 (Q5 to Q8) is one or more correct, +4 only if all the correct options and nothing else are chosen; +3 if all four options are correct and exactly three are chosen; +2 if three or more are correct and exactly two correct ones are chosen; +1 if two or more are correct and exactly one correct one is chosen; 0 blank; −2 otherwise. Section 3 (Q9 to Q16) asks for a number (rounded or truncated to two decimal places), +4 if it matches the key, 0 otherwise, with no negative marks.
notes: Questions are restated in our own words with their exact data; open the official paper for the exact wording, figures and chemical structures. The paper prints Mathematics first, then Physics, then Chemistry; we number them M1 to M16, P1 to P16 and C1 to C16 in that order. Figures are described in words. Where the key gives a range for a numerical answer, the range is the answer here.
---

## M1 | mcq | Limits · derivative in disguise | c | m=3 neg=1 part=Maths
$x_0$ is the real number with $e^{x_0} + x_0 = 0$. For a real constant $\alpha$, $g(x) = \dfrac{3xe^x + 3x - \alpha e^x - \alpha x}{3(e^x + 1)}$. Which statement is true about $L = \displaystyle\lim_{x\to x_0}\left|\frac{g(x) + e^{x_0}}{x - x_0}\right|$?
- for $\alpha = 2$, $L = 0$
- for $\alpha = 2$, $L = 1$
- for $\alpha = 3$, $L = 0$
- for $\alpha = 3$, $L = \tfrac23$

### Method 1: Shortcut, spot $g(x_0) = -e^{x_0}$
1. Group the numerator: $3x(e^x + 1) - \alpha(e^x + x)$, so $g(x) = x - \dfrac{\alpha}{3}\cdot\dfrac{e^x + x}{e^x + 1}$.
2. At $x_0$ the fraction vanishes because $e^{x_0} + x_0 = 0$, so $g(x_0) = x_0 = -e^{x_0}$. The limit is therefore $|g'(x_0)|$.
3. Differentiate the fraction: its derivative is $\dfrac{(e^x + 1)^2 - (e^x + x)e^x}{(e^x + 1)^2}$, which equals $1$ at $x_0$. So $g'(x_0) = 1 - \dfrac{\alpha}{3}$.
4. $\alpha = 2$ gives $L = \tfrac13$, so (a), (b) fail; $\alpha = 3$ gives $L = 0$, so (d) fails. **Answer (c).**

### Check it by computer
```python
from scipy.optimize import brentq
import math
x0 = brentq(lambda x: math.exp(x) + x, -2, 0)
for a in (2, 3):
    g = lambda x: (3*x*math.exp(x) + 3*x - a*math.exp(x) - a*x)/(3*(math.exp(x) + 1))
    h = 1e-6
    print(a, abs((g(x0 + h) + math.exp(x0))/h))
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Derivative (Wikipedia)](https://en.wikipedia.org/wiki/Derivative)

## M2 | mcq | Integration · area of a region | b | m=3 neg=1 part=Maths
Find the area of the set of points with $x > 0$, $y > \dfrac1x$, $5x - 4y - 1 > 0$ and $4x + 4y - 17 < 0$.
- $\dfrac{17}{16} - \log_e 4$
- $\dfrac{33}{8} - \log_e 4$
- $\dfrac{57}{8} - \log_e 4$
- $\dfrac{17}{2} - \log_e 4$

### Method 1: Shortcut, find the three corners
1. The region lies above the hyperbola $y = 1/x$ and below both lines $y = \dfrac{5x - 1}{4}$ and $y = \dfrac{17}{4} - x$.
2. Corners: $1/x = (5x - 1)/4$ gives $5x^2 - x - 4 = 0$, $x = 1$; $1/x = 17/4 - x$ gives $x = 4$ (the root $x = \tfrac14$ lies outside); the two lines meet at $x = 2$.
3. Area $= \displaystyle\int_1^2\left(\frac{5x - 1}{4} - \frac1x\right)dx + \int_2^4\left(\frac{17}4 - x - \frac1x\right)dx = \left(\tfrac{13}{8} - \ln2\right) + \left(\tfrac52 - \ln2\right)$.
4. Total $\dfrac{33}{8} - 2\ln2 = \dfrac{33}{8} - \log_e4$. **Answer (b).** The other options come from using only one line, or the wrong corner.

### Check it by computer
```python
from scipy.integrate import quad
import math
A = quad(lambda x: max(0, min((5*x - 1)/4, 17/4 - x) - 1/x), 0.2, 5, points=[1, 2, 4], limit=200)[0]
print(A, 33/8 - math.log(4))
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [NCERT Mathematics Class 12, Application of Integrals](https://ncert.nic.in/textbook.php?lemh2=2-6)

## M3 | mcq | Inverse trigonometry · counting solutions | c | m=3 neg=1 part=Maths
How many real $\theta$ satisfy $\theta = \tan^{-1}(2\tan\theta) - \tfrac12\sin^{-1}\!\left(\dfrac{6\tan\theta}{9 + \tan^2\theta}\right)$? ($\sin^{-1}$ takes values in $[-\pi/2, \pi/2]$ and $\tan^{-1}$ in $(-\pi/2, \pi/2)$.)
- 1
- 2
- 3
- 5

### Method 1: Shortcut, write the $\sin^{-1}$ as a double angle
1. Put $t = \tan\theta$. Then $\dfrac{6t}{9 + t^2} = \dfrac{2(t/3)}{1 + (t/3)^2}$, so for $|t| \le 3$ the $\sin^{-1}$ term is $2\tan^{-1}(t/3)$.
2. The equation becomes $\theta = \tan^{-1}(2t) - \tan^{-1}(t/3)$. Taking tangents: $t = \dfrac{2t - t/3}{1 + 2t^2/3} = \dfrac{5t}{3 + 2t^2}$.
3. So $t = 0$ or $2t^2 = 2$, $t = \pm1$: $\theta = 0, \pm\pi/4$, and each one checks in the original equation.
4. For $|t| > 3$ the $\sin^{-1}$ term is $\pm\pi - 2\tan^{-1}(t/3)$ inside the halving; taking tangents then gives $7t^2 = 2t^2 - 3$, impossible. So there are 3 solutions. **Answer (c).**

### Check it by computer
```python
import numpy as np
th = np.linspace(-4, 4, 2000000)   # even count: the grid skips 0 itself
t = np.tan(th)
f = th - np.arctan(2*t) + 0.5*np.arcsin(np.clip(6*t/(9 + t*t), -1, 1))
ok = np.abs(np.cos(th)) > 1e-3
s = np.sign(f); idx = np.where((s[:-1]*s[1:] < 0) & ok[:-1] & ok[1:] & (np.abs(f[:-1]) < 0.1))[0]
print(np.round(th[idx], 3))   # about -0.785, 0, 0.785
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Inverse trigonometric functions](https://en.wikipedia.org/wiki/Inverse_trigonometric_functions)

## M4 | mcq | Coordinate geometry · hyperbola tangent | a | m=3 neg=1 part=Maths
$S$ is the locus of the meeting point of the lines $4x - 3y = 12\alpha$ and $4\alpha x + 3\alpha y = 12$ as $\alpha$ runs over the non-zero reals. $T$ is the tangent to $S$ through $(p, 0)$ and $(0, q)$ with $q > 0$, parallel to $4x - \dfrac{3}{\sqrt2}y = 0$. Find $pq$.
- $-6\sqrt2$
- $-3\sqrt2$
- $-9\sqrt2$
- $-12\sqrt2$

### Method 1: Shortcut, multiply the two lines to kill $\alpha$
1. The second line is $4x + 3y = 12/\alpha$. Multiplying by the first: $16x^2 - 9y^2 = 144$, the hyperbola $\dfrac{x^2}{9} - \dfrac{y^2}{16} = 1$.
2. The slope is $m = \dfrac{4\sqrt2}{3}$. A tangent $y = mx + c$ to this hyperbola needs $c^2 = 9m^2 - 16 = 32 - 16 = 16$.
3. $q > 0$ picks $c = 4$, so $q = 4$ and $p = -c/m = -\dfrac{3}{\sqrt2}$.
4. $pq = -\dfrac{12}{\sqrt2} = -6\sqrt2$. **Answer (a).** Reading the slope as $4/(3\sqrt2)$ gives $c^2 < 0$, a sign that the slope has been misread.

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Hyperbola](https://en.wikipedia.org/wiki/Hyperbola)

## M5 | msq | Matrices · similar matrices | a;b | m=4 neg=2 part=Maths
$I$ is the $2\times2$ identity, $P = \begin{pmatrix}2&0\\0&3\end{pmatrix}$ and $Q = \begin{pmatrix}x&y\\z&4\end{pmatrix}$ with $x, y, z$ non-zero reals, such that some $2\times2$ matrix $R$ with all entries non-zero satisfies $QR = RP$. Which are true?
- $\det(Q - 2I) = 0$
- $\det(Q - 6I) = 12$
- $\det(Q - 3I) = 15$
- $yz = 2$

### Method 1: Shortcut, the columns of $R$ are eigenvectors of $Q$
1. $QR = RP$ says $Q$ times the first column of $R$ is 2 times it, and $Q$ times the second column is 3 times it.
2. Both columns are non-zero, so 2 and 3 are eigenvalues of $Q$: trace $x + 4 = 5$ gives $x = 1$, determinant $4x - yz = 6$ gives $yz = -2$. So (d) is false.
3. $\det(Q - \lambda I) = (2 - \lambda)(3 - \lambda)$: at $\lambda = 2$ it is 0, (a) true; at $\lambda = 6$ it is $12$, (b) true; at $\lambda = 3$ it is 0, not 15, (c) false. **Answer (a), (b).**

### Method 2: Compare entries
1. Write $R = \begin{pmatrix}a&b\\c&d\end{pmatrix}$. The bottom row of $QR = RP$ gives $za + 4c = 2c$ and $zb + 4d = 3d$, so $c = -za/2$, $d = -zb$.
2. The top row gives $x + yc/a = 2$ and $x + yd/b = 3$, i.e. $x - yz/2 = 2$ and $x - yz = 3$. So $yz = -2$, $x = 1$, as before.

### Check it by computer
```python
import numpy as np
Q = np.array([[1, -1], [2, 4]], float)       # x = 1, y = -1, z = 2, so yz = -2
w, V = np.linalg.eig(Q); print(sorted(w), V)  # eigenvectors have no zero entries
I = np.eye(2); print([round(np.linalg.det(Q - k*I), 6) for k in (2, 6, 3)])
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Matrix similarity](https://en.wikipedia.org/wiki/Matrix_similarity)

## M6 | msq | Coordinate geometry · parabola chords and area | a;c | m=4 neg=2 part=Maths
$S$ is the locus of mid-points of chords of $y^2 = x$ that cut off an area $\tfrac43$ with the parabola. $\mathcal R$ is the first-quadrant region bounded by $y^2 = x$, the curve $S$ and the lines $x = 1$, $x = 4$. Which are true?
- $(4, \sqrt3) \in S$
- $(5, \sqrt2) \in S$
- area of $\mathcal R = \tfrac{14}{3} - 2\sqrt3$
- area of $\mathcal R = \tfrac{14}{3} - \sqrt3$

### Method 1: Shortcut, chord area is $|t_1 - t_2|^3/6$
1. Take ends $(t_1^2, t_1)$ and $(t_2^2, t_2)$. The area between the chord and $y^2 = x$ is $\dfrac{|t_1 - t_2|^3}{6}$; setting it to $\tfrac43$ gives $|t_1 - t_2| = 2$.
2. Mid-point: $k = \dfrac{t_1 + t_2}{2}$, $h = \dfrac{t_1^2 + t_2^2}{2} = \dfrac{(t_1 + t_2)^2 + (t_1 - t_2)^2}{4} = k^2 + 1$. So $S$ is $x = y^2 + 1$.
3. $(4, \sqrt3)$: $3 + 1 = 4$, on $S$, (a) true. $(5, \sqrt2)$: $2 + 1 \ne 5$, (b) false.
4. $\mathcal R$ lies between $y = \sqrt x$ and $y = \sqrt{x - 1}$: area $= \tfrac23(8 - 1) - \tfrac23\cdot3^{3/2} = \tfrac{14}3 - 2\sqrt3$. (c) true, (d) false. **Answer (a), (c).**

### Check it by computer
```python
from scipy.integrate import quad
import math
print(quad(lambda x: math.sqrt(x) - math.sqrt(x - 1), 1, 4)[0], 14/3 - 2*math.sqrt(3))
t1, t2 = 1, -1   # a chord with |t1 - t2| = 2
print(quad(lambda y: (t1 + t2)*y - t1*t2 - y*y, t2, t1)[0])   # area 4/3
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Parabola](https://en.wikipedia.org/wiki/Parabola)

## M7 | msq | Coordinate geometry · ellipse and auxiliary circle | a;c | m=4 neg=2 part=Maths
$P(x_1, y_1)$ and $Q(x_2, y_2)$ are distinct points of $\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$ with $y_1, y_2 > 0$. $C$ is the circle $x^2 + y^2 = 9$ and $M = (3, 0)$. The line $x = x_1$ meets $C$ at $R$ and $x = x_2$ meets $C$ at $S$, both with positive $y$, and $\angle ROM = \pi/6$, $\angle SOM = \pi/3$ ($O$ the origin). Which are true?
- the line $PQ$ is $2x + 3y = 3(1 + \sqrt3)$
- the line $PQ$ is $2x + y = 3(1 + \sqrt3)$
- if $N_2 = (x_2, 0)$ then $3|N_2Q| = 2|N_2S|$
- if $N_1 = (x_1, 0)$ then $9|N_1P| = 4|N_1R|$

### Method 1: Shortcut, eccentric angles
1. $R$ and $S$ are on the auxiliary circle, so $P = (3\cos\tfrac\pi6, 2\sin\tfrac\pi6) = \left(\tfrac{3\sqrt3}{2}, 1\right)$ and $Q = \left(\tfrac32, \sqrt3\right)$.
2. Slope of $PQ$: $\dfrac{\sqrt3 - 1}{\tfrac32 - \tfrac{3\sqrt3}2} = -\dfrac23$, so $2x + 3y = 2\cdot\tfrac32 + 3\sqrt3 = 3 + 3\sqrt3$: (a) true, (b) false.
3. Vertical lines shrink the circle by $\tfrac23$: $|N_2Q| = \sqrt3$, $|N_2S| = \tfrac{3\sqrt3}{2}$, so $3|N_2Q| = 2|N_2S|$: (c) true.
4. $|N_1P| = 1$, $|N_1R| = \tfrac32$: $9 \ne 6$, (d) false. **Answer (a), (c).**

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Ellipse (eccentric anomaly)](https://en.wikipedia.org/wiki/Ellipse)

## M8 | msq | Maxima and minima · $\tan x = x$ | b;c;d | m=4 neg=2 part=Maths
$f(x) = \dfrac{6x + \sin x}{2x + \sin x}$ for $x \ne 0$, and $f(0) = \tfrac73$. Which are true?
- $x = 0$ is a local maximum of $f$
- $x = 0$ is a local minimum of $f$
- $f$ has exactly 3 points of local maximum in $[\pi, 6\pi]$
- $f$ has exactly 1 point of local minimum in $[2\pi, 4\pi]$

### Method 1: Shortcut, the sign of $\sin x - x\cos x$
1. Quotient rule: the numerator of $f'$ simplifies to $4(\sin x - x\cos x)$, and the denominator $(2x + \sin x)^2$ is positive for $x \ne 0$.
2. Near 0, $\sin x - x\cos x \approx x^3/3$: $f'$ goes from negative to positive, so 0 is a local minimum (and $f$ is continuous there, since $f \to 7/3$). (b) true, (a) false.
3. Elsewhere $f' = 0$ where $\tan x = x$: one root in each $(k\pi, k\pi + \pi/2)$. The function $h = \sin x - x\cos x$ has $h' = x\sin x$, so at the root $h$ rises (a minimum of $f$) when $k$ is even and falls (a maximum) when $k$ is odd.
4. In $[\pi, 6\pi]$ the maxima are at $k = 1, 3, 5$: three, (c) true. In $[2\pi, 4\pi]$ the only minimum is at $k = 2$: (d) true. **Answer (b), (c), (d).**

### Check it by computer
```python
import numpy as np
x = np.linspace(0.5, 6*np.pi, 2000001)
f = (6*x + np.sin(x))/(2*x + np.sin(x))
d = np.diff(f); s = np.sign(d)
mx = x[1:-1][(s[:-1] > 0) & (s[1:] < 0)]; mn = x[1:-1][(s[:-1] < 0) & (s[1:] > 0)]
print("max in [pi,6pi]:", np.sum((mx >= np.pi) & (mx <= 6*np.pi)), " min in [2pi,4pi]:", np.sum((mn >= 2*np.pi) & (mn <= 4*np.pi)))
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [NCERT Mathematics Class 12, Application of Derivatives](https://ncert.nic.in/textbook.php?lemh1=6-6)

## M9 | num | Differential equations · homogeneous | 0.7..0.8 | m=4 part=Maths
$y(x)$ solves $x^2\dfrac{dy}{dx} + xy = x^2 + y^2$ for $x > \tfrac1e$, with $y(1) = 0$. Find $\dfrac{2\,(y(e))^2}{y(e^2)}$.

### Method 1: Shortcut, put $y = vx$
1. With $y = vx$: $x^2(v + xv') + x^2v = x^2 + x^2v^2$, so $xv' = (v - 1)^2$.
2. Separate: $\displaystyle\int\frac{dv}{(v - 1)^2} = \int\frac{dx}{x}$ gives $\dfrac{1}{1 - v} = \ln x + C$; $v(1) = 0$ makes $C = 1$.
3. So $v = \dfrac{\ln x}{1 + \ln x}$ and $y = \dfrac{x\ln x}{1 + \ln x}$ (defined for $x > 1/e$, which is why the domain is given).
4. $y(e) = \tfrac e2$, $y(e^2) = \tfrac{2e^2}{3}$: $\dfrac{2\cdot e^2/4}{2e^2/3} = \tfrac34 = 0.75$. **Answer 0.75** (key: 0.7 to 0.8).

### Check it by computer
```python
from scipy.integrate import solve_ivp
import math
s = solve_ivp(lambda x, y: (x*x + y*y - x*y)/(x*x), [1, math.e**2], [0], rtol=1e-11, atol=1e-12, dense_output=True)
ye, ye2 = s.sol(math.e)[0], s.sol(math.e**2)[0]
print(2*ye**2/ye2)
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Homogeneous differential equation](https://en.wikipedia.org/wiki/Homogeneous_differential_equation)

## M10 | num | Binomial theorem · greatest coefficient | 6 | m=4 part=Maths
Real numbers $a_0, \dots, a_{23}$ satisfy $\left(1 + \tfrac25x\right)^{23} = \sum_{i=0}^{23}a_ix^i$ for all real $x$. If $a_r$ is the largest of them, find $r$.

### Method 1: Shortcut, ratio of consecutive coefficients
1. $a_i = \binom{23}{i}\left(\tfrac25\right)^i$, so $\dfrac{a_{i+1}}{a_i} = \dfrac{23 - i}{i + 1}\cdot\dfrac25$.
2. The coefficients keep growing while $2(23 - i) > 5(i + 1)$, i.e. $7i < 41$, $i \le 5$.
3. So $a_6 > a_5 > \dots$ and $a_7 < a_6$: the largest is $a_6$. **Answer 6.**

### Check it by computer
```python
from math import comb
from fractions import Fraction
a = [comb(23, i)*Fraction(2, 5)**i for i in range(24)]
print(a.index(max(a)))
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Binomial theorem](https://en.wikipedia.org/wiki/Binomial_theorem)

## M11 | num | Probability · Bayes' theorem | 0.27..0.33 | m=4 part=Maths
Three units $M_1, M_2, M_3$ make bulbs in the ratio $2 : 2 : 1$. Overall 20% of bulbs are defective, 15% of $M_1$'s bulbs are defective, and a defective bulb comes from $M_2$ with probability $\tfrac25$. Find the probability that a bulb chosen at random from $M_3$ is defective.

### Method 1: Shortcut, total probability then Bayes
1. $P(M_1) = P(M_2) = 0.4$, $P(M_3) = 0.2$. Let $p_2, p_3$ be the defect rates of $M_2, M_3$.
2. Bayes: $P(M_2 \mid D) = \dfrac{0.4p_2}{0.2} = \tfrac25$, so $p_2 = 0.2$.
3. Total probability: $0.4(0.15) + 0.4(0.2) + 0.2p_3 = 0.2$, so $0.2p_3 = 0.06$ and $p_3 = 0.3$. **Answer 0.3** (key: 0.27 to 0.33).

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Bayes' theorem](https://en.wikipedia.org/wiki/Bayes%27_theorem)

## M12 | num | Vectors · coplanarity | -2 | m=4 part=Maths
$\vec x = \hat i + 2\hat j + 3\hat k$, $\vec y = 2\hat i + 3\hat j + \hat k$, $\vec z = 3\hat i + \hat j + 2\hat k$. For distinct positive reals $\alpha, \beta$, the vectors $\vec X = \alpha\vec x + \beta\vec y - \vec z$, $\vec Y = \alpha\vec y + \beta\vec z - \vec x$, $\vec Z = \alpha\vec z + \beta\vec x - \vec y$ are coplanar. Find $\alpha + \beta - 3$.

### Method 1: Shortcut, a circulant determinant
1. In terms of $\vec x, \vec y, \vec z$ the coefficient matrix is circulant with rows $(\alpha, \beta, -1)$, $(-1, \alpha, \beta)$, $(\beta, -1, \alpha)$, and $[\vec x\,\vec y\,\vec z] = -18 \ne 0$.
2. A circulant with entries $a, b, c$ has determinant $(a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)$. Here that is $(\alpha + \beta - 1)\cdot\tfrac12\left[(\alpha - \beta)^2 + (\alpha + 1)^2 + (\beta + 1)^2\right]$.
3. The bracket is positive, so coplanarity forces $\alpha + \beta = 1$, and $\alpha + \beta - 3 = -2$. **Answer −2.**

### Check it by computer
```python
import sympy as sp
a, b = sp.symbols('a b', positive=True)
x, y, z = sp.Matrix([1, 2, 3]), sp.Matrix([2, 3, 1]), sp.Matrix([3, 1, 2])
X, Y, Z = a*x + b*y - z, a*y + b*z - x, a*z + b*x - y
print(sp.factor(sp.Matrix.hstack(X, Y, Z).det()))
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Triple product](https://en.wikipedia.org/wiki/Triple_product)

## M13 | num | Complex numbers · roots of unity | -2 | m=4 part=Maths
$\arg z$ is the principal argument in $(-\pi, \pi]$. $\omega$ is the cube root of unity with $0 < \arg\omega < \pi$, and $\theta = \arg\left(\sum_{k=1}^{2025}(-\omega)^k\right)$. Find $\dfrac{3\theta}{\pi}$.

### Method 1: Shortcut, $-\omega$ is a sixth root of unity
1. $\omega = e^{2\pi i/3}$, so $u = -\omega = e^{-i\pi/3}$ has $u^6 = 1$ and every block of six consecutive powers sums to 0.
2. $2025 = 6\cdot337 + 3$, so the sum is $u + u^2 + u^3 = \left(\tfrac12 - \tfrac{\sqrt3}2i\right) + \left(-\tfrac12 - \tfrac{\sqrt3}2i\right) - 1 = -1 - \sqrt3\,i$.
3. This lies in the third quadrant with $\theta = -\tfrac{2\pi}{3}$, so $\dfrac{3\theta}{\pi} = -2$. **Answer −2.** (Writing $\tfrac{4\pi}3$ instead is outside the principal range.)

### Check it by computer
```python
import cmath, math
w = cmath.exp(2j*math.pi/3)
s = sum((-w)**k for k in range(1, 2026))
print(s, 3*cmath.phase(s)/math.pi)
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Root of unity](https://en.wikipedia.org/wiki/Root_of_unity)

## M14 | num | Differentiation · inverse and composite functions | 0.2..0.3 | m=4 part=Maths
$f(x) = \ln(x^2 + 2x + 4)$ on $\mathbb R$ and $g : \mathbb R \to (0, 4)$, $g(x) = \dfrac{4}{1 + e^{-2x}}$. Find the derivative of $f\circ g^{-1}$ at $x = 2$.

### Method 1: Shortcut, chain rule with the inverse-function rule
1. $g(0) = 2$, so $g^{-1}(2) = 0$.
2. $(f\circ g^{-1})'(2) = \dfrac{f'(0)}{g'(0)}$.
3. $f'(x) = \dfrac{2x + 2}{x^2 + 2x + 4}$ gives $f'(0) = \tfrac12$; $g'(x) = \dfrac{8e^{-2x}}{(1 + e^{-2x})^2}$ gives $g'(0) = 2$.
4. The derivative is $\tfrac14 = 0.25$. **Answer 0.25** (key: 0.2 to 0.3).

### Method 2: Find $g^{-1}$ explicitly
1. $y = \dfrac{4}{1 + e^{-2x}}$ gives $g^{-1}(y) = \tfrac12\ln\dfrac{y}{4 - y}$, whose derivative at $y = 2$ is $\tfrac12\left(\tfrac12 + \tfrac12\right) = \tfrac12$.
2. Multiply by $f'(0) = \tfrac12$: again $\tfrac14$.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Inverse functions and differentiation](https://en.wikipedia.org/wiki/Inverse_functions_and_differentiation)

## M15 | num | Trigonometry · telescoping sum | 3 | m=4 part=Maths
$\alpha = \dfrac{1}{\sin60^\circ\sin61^\circ} + \dfrac{1}{\sin62^\circ\sin63^\circ} + \dots + \dfrac{1}{\sin118^\circ\sin119^\circ}$ (the first angles go 60, 62, …, 118). Find $\left(\dfrac{\operatorname{cosec}1^\circ}{\alpha}\right)^2$.

### Method 1: Shortcut, $\dfrac{\sin1^\circ}{\sin A\sin(A + 1^\circ)} = \cot A - \cot(A + 1^\circ)$
1. So $\alpha\sin1^\circ = (\cot60^\circ - \cot61^\circ) + (\cot62^\circ - \cot63^\circ) + \dots + (\cot118^\circ - \cot119^\circ)$.
2. The sum does not telescope directly, but $\cot(180^\circ - A) = -\cot A$ pairs the terms: the even angles $62$ and $118$, …, $88$ and $92$ cancel, leaving $\cot60^\circ + \cot90^\circ = \tfrac1{\sqrt3}$.
3. The odd angles $61$ and $119$, …, $89$ and $91$ all cancel in pairs.
4. So $\alpha = \dfrac{\operatorname{cosec}1^\circ}{\sqrt3}$ and $\left(\dfrac{\operatorname{cosec}1^\circ}{\alpha}\right)^2 = 3$. **Answer 3.**

### Check it by computer
```python
import math
r = math.radians
al = sum(1/(math.sin(r(k))*math.sin(r(k + 1))) for k in range(60, 119, 2))
print((1/math.sin(r(1))/al)**2)
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [List of trigonometric identities](https://en.wikipedia.org/wiki/List_of_trigonometric_identities)

## M16 | num | Definite integrals · the substitution $x \to 1/x$ | 21 | m=4 part=Maths
$\alpha = \displaystyle\int_{1/2}^{2}\frac{\tan^{-1}x}{2x^2 - 3x + 2}\,dx$ ($\tan^{-1}$ in $(-\pi/2, \pi/2)$). Find $\sqrt7\tan\left(\dfrac{2\alpha\sqrt7}{\pi}\right)$.

### Method 1: Shortcut, $x \to 1/x$ keeps the measure
1. With $x = 1/u$: $dx = -du/u^2$ and $2x^2 - 3x + 2 = \dfrac{2 - 3u + 2u^2}{u^2}$, so $\dfrac{dx}{2x^2 - 3x + 2}$ turns into the same expression in $u$, and the limits swap back to $\tfrac12$ to 2.
2. Hence $\alpha = \displaystyle\int\frac{\tan^{-1}(1/x)}{2x^2 - 3x + 2}dx$. Adding, and using $\tan^{-1}x + \tan^{-1}(1/x) = \tfrac\pi2$ for $x > 0$: $2\alpha = \dfrac\pi2\displaystyle\int_{1/2}^2\frac{dx}{2x^2 - 3x + 2}$.
3. Complete the square: $\displaystyle\int\frac{dx}{2x^2 - 3x + 2} = \frac{2}{\sqrt7}\tan^{-1}\frac{4x - 3}{\sqrt7}$, so the integral is $\dfrac{2}{\sqrt7}\left(\tan^{-1}\tfrac5{\sqrt7} + \tan^{-1}\tfrac1{\sqrt7}\right) = \dfrac2{\sqrt7}\varphi$ with $\tan\varphi = \dfrac{6/\sqrt7}{1 - 5/7} = 3\sqrt7$.
4. Then $\alpha = \dfrac{\pi\varphi}{2\sqrt7}$, so $\dfrac{2\alpha\sqrt7}{\pi} = \varphi$ and $\sqrt7\tan\varphi = 21$. **Answer 21.**

### Check it by computer
```python
from scipy.integrate import quad
import math
al = quad(lambda x: math.atan(x)/(2*x*x - 3*x + 2), 0.5, 2)[0]
print(math.sqrt(7)*math.tan(2*al*math.sqrt(7)/math.pi))
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Inverse trigonometric functions](https://en.wikipedia.org/wiki/Inverse_trigonometric_functions)

## P1 | mcq | Units and dimensions · thermoelectric figure of merit | b | m=3 neg=1 part=Physics
A temperature difference across a wire can drive an e.m.f. Let $S$ be the e.m.f. per unit temperature difference, $\sigma$ the electrical conductivity and $\kappa$ the thermal conductivity. With $M, L, T, I, K$ for mass, length, time, current and temperature, find the dimensions of $Z = \dfrac{S^2\sigma}{\kappa}$.
- $[M^0L^0T^0I^0K^0]$
- $[M^0L^0T^0I^0K^{-1}]$
- $[M^1L^2T^{-2}I^{-1}K^{-1}]$
- $[M^1L^2T^{-4}I^{-1}K^{-1}]$

### Method 1: Shortcut, think in SI units
1. $S$ is volts per kelvin, $\sigma$ is siemens per metre, $\kappa$ is watts per metre per kelvin.
2. $S^2\sigma = \dfrac{V^2}{K^2}\cdot\dfrac{1}{\Omega\,m} = \dfrac{W}{m\,K^2}$, because $V^2/\Omega$ is a power.
3. Dividing by $\kappa = \dfrac{W}{m\,K}$ leaves $\dfrac1K$: $Z$ has dimensions $[K^{-1}]$ only. **Answer (b).**
4. This is why engineers quote $ZT$, which is a pure number. (a) forgets the leftover kelvin; (c) and (d) keep mass, length, time and current, which in fact cancel.

### Sources
- [Lesson: Kinematics and Newton's laws (units and dimensions)](/lessons/kinematics-and-newtons-laws)
- [Thermoelectric materials: figure of merit](https://en.wikipedia.org/wiki/Thermoelectric_materials)

## P2 | mcq | Electrostatics · flux of a line-charge field | c | m=3 neg=1 part=Physics
Two coaxial conducting cylinders of length $\ell$ have radii $\sqrt2R$ and $2R$. The inner one carries charge $Q$, the outer one is earthed, and the gap is filled with a dielectric of constant $\kappa = 5$. An imaginary plane of length $\ell$, parallel to the axis, sits at distance $R$ from the axis (so it cuts through the inner cylinder and the dielectric). Ignoring edge effects, find the electric flux through the plane.
- $\dfrac{Q}{30\epsilon_0}$
- $\dfrac{Q}{15\epsilon_0}$
- $\dfrac{Q}{60\epsilon_0}$
- $\dfrac{Q}{120\epsilon_0}$

### Method 1: Shortcut, flux is proportional to the angle seen from the axis
1. Field exists only in the dielectric, $\sqrt2R < r < 2R$, and is radial: $E = \dfrac{Q}{2\pi\kappa\epsilon_0\ell r}$. For such a field, the flux through any strip equals $\dfrac{Q}{\kappa\epsilon_0}$ times (angle the strip subtends at the axis) / $2\pi$.
2. The plane enters the dielectric where $\cos\phi = \dfrac{R}{\sqrt2R}$, $\phi = 45^\circ$, and leaves it where $\cos\phi = \dfrac{R}{2R}$, $\phi = 60^\circ$. There are two such strips (above and below the axis), each $15^\circ$, so $30^\circ = \dfrac{\pi}{6}$ in all.
3. Flux $= \dfrac{Q}{5\epsilon_0}\cdot\dfrac{1}{12} = \dfrac{Q}{60\epsilon_0}$. **Answer (c).**
4. (d) counts only one of the two strips; (a) and (b) use too large an angle (for example $60^\circ$ instead of $30^\circ$).

### Check it by computer
```python
from scipy.integrate import quad
import math
# flux per unit (Q/eps0) through the plane x = R: integrate E_x over y in the dielectric
R, k = 1.0, 5
f = lambda y: (1/(2*math.pi*k))*R/(R*R + y*y)      # E . n per unit length, in units of Q/(eps0 l)
ylo, yhi = math.sqrt(2*R*R - R*R), math.sqrt(4*R*R - R*R)
print(2*quad(f, ylo, yhi)[0], 1/60)
```

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Gauss's law](https://en.wikipedia.org/wiki/Gauss%27s_law)

## P3 | mcq | Oscillations · rod held by springs | c | m=3 neg=1 part=Physics
A uniform rod $OO'$ of length $l$ is hinged at its bottom end $O$ and stands upright between two walls, held by two identical light springs. In Fig. 1 one spring is fixed at the midpoint and the other at the top end $O'$ (on opposite sides); the frequency of small angular oscillations is $f_1$. In Fig. 2 both springs are fixed at the midpoint; the frequency is $f_2$. Ignoring gravity, find $f_1/f_2$.
- $2$
- $\sqrt2$
- $\sqrt{\tfrac52}$
- $\sqrt{\tfrac25}$

### Method 1: Shortcut, add the torsional stiffnesses
1. A spring of constant $k$ attached at height $h$ gives a restoring torque $kh^2\theta$ for a small tilt $\theta$. The moment of inertia about $O$ is the same in both figures.
2. Fig. 1: $k\left(\tfrac l2\right)^2 + kl^2 = \tfrac54kl^2$. Fig. 2: $2k\left(\tfrac l2\right)^2 = \tfrac12kl^2$.
3. $f \propto \sqrt{\text{stiffness}}$, so $\dfrac{f_1}{f_2} = \sqrt{\dfrac{5/4}{1/2}} = \sqrt{\dfrac52}$. **Answer (c).**
4. (d) is the inverse ratio; (a) and (b) treat the spring forces as if they acted at one height.

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Torsion spring](https://en.wikipedia.org/wiki/Torsion_spring)

## P4 | mcq | Gravitation · binary star with mass transfer | b | m=3 neg=1 part=Physics note="Marks to all (MTA): the final key gives every candidate the marks; no option is right under the usual models."
A star of mass $m_2$ circles a much heavier star of mass $m_1$ ($m_1 \gg m_2$). The heavy star slowly takes mass from the light one at a constant rate $\gamma$ kg/s, with no other loss of mass. If the separation is $r$, find $\dfrac1r\dfrac{dr}{dt}$.
- $-\dfrac{3\gamma}{2m_2}$
- $-\dfrac{2\gamma}{m_2}$
- $-\dfrac{2\gamma}{m_1}$
- $-\dfrac{3\gamma}{2m_1}$

### Method 1: Shortcut, decide what is conserved (the question does not say)
1. The light star moves in a circle with $v^2 = Gm_1/r$, so its angular momentum is $L = m_2\sqrt{Gm_1r}$.
2. If the light star's own angular momentum stays fixed: $m_2^2m_1r$ is constant, so $\dfrac{\dot r}{r} = -\dfrac{2\dot m_2}{m_2} - \dfrac{\dot m_1}{m_1} = \dfrac{2\gamma}{m_2} - \dfrac{\gamma}{m_1} \approx +\dfrac{2\gamma}{m_2}$: the orbit widens.
3. If instead the transferred gas carries away its own share of angular momentum, the specific angular momentum $\sqrt{Gm_1r}$ is fixed and $\dfrac{\dot r}{r} = -\dfrac{\gamma}{m_1}$.
4. Neither result is among the options (the closest, (b), has the wrong sign), and the question leaves the model open. The organising institute gave marks to all; (b) is listed here only so that the page has a letter. **Marks to all.**

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Mass transfer in binary stars (Roche lobe)](https://en.wikipedia.org/wiki/Roche_lobe)

## P5 | msq | Electrostatics · earthing a sphere near a charge | a;b;c | m=4 neg=2 part=Physics
A charge $q = 10^{-8}$ C sits 20 cm from the centre of a neutral conducting sphere of radius 10 cm. The sphere is earthed and its charge measured; then the earth is removed and the point charge is moved 10 cm further away along the radius. Take $\dfrac{1}{4\pi\epsilon_0} = 9\times10^9$ N m²/C². Which are correct?
- before earthing, the sphere's potential is 450 V
- the charge that flows from the sphere to earth is $5\times10^{-9}$ C
- after the earth is removed, the sphere's charge is $-5\times10^{-9}$ C
- the final potential of the sphere is 300 V

### Method 1: Shortcut, use the potential at the centre
1. The sphere is one equipotential, so read its potential at the centre. Neutral sphere: its induced charges add nothing there, so $V = \dfrac{kq}{0.2} = 9\times10^9\times\dfrac{10^{-8}}{0.2} = 450$ V. (a) true.
2. Earthed: $\dfrac{kQ'}{0.1} + \dfrac{kq}{0.2} = 0$ gives $Q' = -5\times10^{-9}$ C. The sphere went from 0 to $-5\times10^{-9}$ C, so $+5\times10^{-9}$ C left it for the earth (electrons came up). (b) true.
3. Removing the earth traps $Q' = -5\times10^{-9}$ C. (c) true.
4. With $q$ now 30 cm away: $V = 9\times10^9\left(\dfrac{-5\times10^{-9}}{0.1} + \dfrac{10^{-8}}{0.3}\right) = -450 + 300 = -150$ V, not 300 V. (d) false. **Answer (a), (b), (c).**

### Check it by computer
```python
k, q = 9e9, 1e-8
print(k*q/0.2, -q*0.1/0.2, k*(-q*0.1/0.2)/0.1 + k*q/0.3)
```

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Method of image charges](https://en.wikipedia.org/wiki/Method_of_image_charges)

## P6 | msq | Optics · two mirrors and a slab | a;b | m=4 neg=2 part=Physics
Two identical concave mirrors of focal length $f$ face each other on a common axis ($f$ much larger than the mirrors). A glass slab of thickness $t$ and refractive index $n_0$ stands midway, perpendicular to the axis, with a point source $S$ at its centre on the axis. For the image to form on $S$ itself, which mirror separations work?
- $4f + \left(1 - \tfrac1{n_0}\right)t$
- $2f + \left(1 - \tfrac1{n_0}\right)t$
- $4f + (n_0 - 1)t$
- $2f + (n_0 - 1)t$

### Method 1: Shortcut, the slab only shifts where $S$ appears
1. Seen from either mirror, the half-slab of thickness $t/2$ in front of $S$ looks thinner: $S$ appears $\dfrac t2\left(1 - \dfrac1{n_0}\right)$ closer than it is. So each mirror sees $S$ at distance $\dfrac{D - t}{2} + \dfrac{t}{2n_0}$, where $D$ is the separation.
2. Case 1, $S$ at each centre of curvature: every ray retraces its path. Set the apparent distance to $2f$: $D = 4f + \left(1 - \dfrac1{n_0}\right)t$. (a) works.
3. Case 2, $S$ at each focus: light leaves the first mirror parallel, crosses the slab unchanged (normal incidence), and the second mirror focuses it back at its focus, which is $S$. Apparent distance $f$: $D = 2f + \left(1 - \dfrac1{n_0}\right)t$. (b) works.
4. (c) and (d) use $(n_0 - 1)t$, the extra optical path, which is the wrong correction for an apparent position. **Answer (a), (b).**

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [NCERT Physics Class 12, Ray Optics](https://ncert.nic.in/textbook.php?leph2=3-8)

## P7 | msq | Electrostatics · stacks of charged sheets | a | m=4 neg=2 part=Physics
Six large thin parallel sheets are 1 µm apart, with the five gaps numbered 1 to 5 from left to right. Configuration I has charge densities $+\sigma_0, -\sigma_0, +\sigma_0, -\sigma_0, +\sigma_0, -\sigma_0$. Configuration II has $+\tfrac{\sigma_0}2, -\sigma_0, +\sigma_0, -\sigma_0, +\sigma_0, -\tfrac{\sigma_0}2$. Take $\sigma_0 = 9$ µC/m² and $\epsilon_0 = 9\times10^{-12}$ F/m. Which are correct?
- in gap 4 of configuration I the field is zero
- in gap 3 of configuration II the field has magnitude $\sigma_0/\epsilon_0$
- the potential difference between the first and last sheets of configuration I is 5 V
- the potential difference between the first and last sheets of configuration II is zero

### Method 1: Shortcut, field in a gap = (charge on the left − charge on the right) / $2\epsilon_0$
1. Configuration I, running totals from the left: $+\sigma_0, 0, +\sigma_0, 0, +\sigma_0$, with the total 0. So the fields in gaps 1 to 5 are $\sigma_0/\epsilon_0, 0, \sigma_0/\epsilon_0, 0, \sigma_0/\epsilon_0$. Gap 4 has zero field: (a) true.
2. The potential difference is $3\cdot\dfrac{\sigma_0}{\epsilon_0}\cdot d = 3\times10^6\times10^{-6} = 3$ V, not 5 V: (c) false.
3. Configuration II, running totals: $+\tfrac{\sigma_0}2, -\tfrac{\sigma_0}2, +\tfrac{\sigma_0}2, -\tfrac{\sigma_0}2, +\tfrac{\sigma_0}2$, so the fields alternate $\pm\dfrac{\sigma_0}{2\epsilon_0}$. Gap 3 has $\sigma_0/2\epsilon_0$: (b) false.
4. The five gaps add to $(+1 - 1 + 1 - 1 + 1)\dfrac{\sigma_0 d}{2\epsilon_0} = 0.5$ V, not zero: (d) false. **Answer (a).**

### Check it by computer
```python
s, e0, d = 9e-6, 9e-12, 1e-6
for conf in ([1, -1, 1, -1, 1, -1], [0.5, -1, 1, -1, 1, -0.5]):
    E = [(sum(conf[:i]) - sum(conf[i:]))*s/(2*e0) for i in range(1, 6)]
    print([round(x/1e6, 2) for x in E], "MV/m; dV =", round(sum(E)*d, 3), "V")
```

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Electric field of a charged plane](https://en.wikipedia.org/wiki/Electric_field#Infinite_plane)

## P8 | msq | Thermodynamics · Carnot engine driving a heat pump | a;b;c | m=4 neg=2 part=Physics
A Carnot engine with its hot reservoir at 1000 K has efficiency 0.4 and takes 150 J per cycle from the hot reservoir. All its work runs a heat pump with coefficient of performance 10, whose hot reservoir is at 300 K. Which are correct?
- the engine's work per cycle is 60 J
- the engine's cold reservoir is at 600 K
- the heat pump's cold reservoir is at 270 K
- the heat delivered to the heat pump's hot reservoir per cycle is 540 J

### Method 1: Shortcut, efficiency and COP formulas
1. $W = 0.4\times150 = 60$ J: (a) true. $1 - T_c/1000 = 0.4$ gives $T_c = 600$ K: (b) true.
2. For an ideal (Carnot) heat pump, $\text{COP} = \dfrac{T_H}{T_H - T_C} = 10$ with $T_H = 300$ K gives $T_C = 270$ K: (c) true.
3. Heat delivered to the hot side $= \text{COP}\times W = 600$ J. 540 J is the heat drawn from the cold side, so (d) is false. **Answer (a), (b), (c).**

### Sources
- [Lesson: Laws of thermodynamics](/lessons/thermodynamics-laws)
- [Heat pump: coefficient of performance](https://en.wikipedia.org/wiki/Coefficient_of_performance)

## P9 | num | Magnetism · gyromagnetic ratio of a charged sphere | 1.65..1.67 | m=4 part=Physics
A conducting solid sphere of radius $R$ and mass $M$ carries charge $Q$ and spins with angular speed $\omega$ about a diameter. The ratio of its magnetic dipole moment to its angular momentum is $\alpha\dfrac{Q}{2M}$. Find $\alpha$.

### Method 1: Shortcut, charge on the surface, mass all through
1. On a conductor the charge sits on the surface, so the magnetic moment is that of a spinning shell: $\mu = \dfrac{QR^2\omega}{3}$.
2. The mass fills the ball, so $L = \dfrac25MR^2\omega$.
3. $\dfrac{\mu}{L} = \dfrac{Q/3}{2M/5} = \dfrac{5Q}{6M} = \dfrac53\cdot\dfrac{Q}{2M}$, so $\alpha = \tfrac53 \approx 1.67$. **Answer 1.67** (key: 1.65 to 1.67).
4. The trap is $\alpha = 1$, which holds only when charge and mass are spread the same way.

### Method 2: Shell moment from rings
1. A ring of the shell at polar angle $\theta$ carries charge $\dfrac Q2\sin\theta\,d\theta$, goes round $\omega/2\pi$ times a second and encloses area $\pi R^2\sin^2\theta$.
2. $\mu = \displaystyle\int_0^\pi\frac{Q\omega}{4\pi}\sin\theta\cdot\pi R^2\sin^2\theta\,d\theta = \frac{Q\omega R^2}{4}\cdot\frac43 = \frac{QR^2\omega}{3}$, as used above.

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Gyromagnetic ratio](https://en.wikipedia.org/wiki/Gyromagnetic_ratio)

## P10 | num | Atomic physics · hydrogen and positronium | 11.7..11.9 | m=4 part=Physics
A hydrogen atom at rest in its ground state absorbs a photon of frequency $\nu_1$, and the electron flies out with 10 eV of kinetic energy. This electron then joins a positron at rest to form ground-state positronium, emitting a photon of frequency $\nu_2$; the positronium's centre of mass moves with kinetic energy 5 eV. Treat positronium as a Bohr atom with both particles (equal masses) orbiting their centre of mass. With no other energy losses, find $h\nu_1 - h\nu_2$ in eV.

### Method 1: Shortcut, energy bookkeeping with the reduced mass
1. Ionising hydrogen from the ground state costs 13.6 eV, so $h\nu_1 = 13.6 + 10 = 23.6$ eV.
2. Positronium has reduced mass $m_e/2$, so its ground-state binding energy is $13.6/2 = 6.8$ eV.
3. Energy before the second step: 10 eV of electron kinetic energy. After: 5 eV of centre-of-mass motion, $-6.8$ eV of binding, and the photon. So $h\nu_2 = 10 - 5 + 6.8 = 11.8$ eV. (The 5 eV is exactly what momentum conservation demands: the same momentum shared by twice the mass halves the kinetic energy.)
4. $h\nu_1 - h\nu_2 = 23.6 - 11.8 = 11.8$ eV. **Answer 11.8** (key: 11.7 to 11.9).

### Sources
- [Lesson: The hydrogen atom](/lessons/hydrogen-atom)
- [Positronium](https://en.wikipedia.org/wiki/Positronium)

## P11 | num | Thermodynamics · adiabatic and isobaric cycle | 1.6 | m=4 part=Physics
$n$ moles of a monatomic ideal gas go round a cycle $WXYZW$ of alternating adiabatic and isobaric steps, drawn on a $V$–$T$ diagram: $W \to X$ adiabatic, $X \to Y$ isobaric (a straight line through the origin), $Y \to Z$ adiabatic, $Z \to W$ isobaric. The volumes at $W$, $X$, $Y$ are 64 cm³, 125 cm³ and 250 cm³, and $nRT_W = 1$ J. Find the heat absorbed along $XY$, in joules.

### Method 1: Shortcut, $TV^{2/3}$ is constant on the adiabat
1. For $\gamma = \tfrac53$, $TV^{\gamma - 1} = TV^{2/3}$ is constant: $T_X = T_W\left(\dfrac{64}{125}\right)^{2/3} = \dfrac{16}{25}T_W$.
2. On the isobar $V \propto T$, and the volume doubles from 125 to 250 cm³, so $T_Y = 2T_X$.
3. $Q_{XY} = nC_p(T_Y - T_X) = \dfrac52nR\cdot\dfrac{16}{25}T_W = \dfrac52\cdot\dfrac{16}{25}\cdot1 = 1.6$ J. **Answer 1.6.**
4. A common slip is to use $C_v = \tfrac32R$, giving 0.96 J: the step is at constant pressure, so it must be $C_p$.

### Check it by computer
```python
nRTw = 1.0
TX = (64/125)**(2/3)*nRTw          # this is nR*T_X
print(2.5*(2*TX - TX))
```

### Sources
- [Lesson: Laws of thermodynamics](/lessons/thermodynamics-laws)
- [Adiabatic process](https://en.wikipedia.org/wiki/Adiabatic_process)

## P12 | num | Gravitation · relative period of two satellites | 2.3..2.4 | m=4 part=Physics
A geostationary satellite orbits at radius $r_1$. A second satellite orbits in the equatorial plane in the opposite sense to the Earth's spin, at radius $r_2$, with $r_1 = 1.21r_2$. Seen from the geostationary satellite, the second one's period is $\dfrac{24}{p}$ hours. Find $p$.

### Method 1: Shortcut, Kepler's third law, then add angular speeds
1. $T \propto r^{3/2}$: $T_2 = 24\left(\dfrac{r_2}{r_1}\right)^{3/2} = \dfrac{24}{1.21^{3/2}} = \dfrac{24}{1.331}$ h.
2. The two go round in opposite senses, so their angular speeds add: $\dfrac{2\pi}{24} + \dfrac{2\pi\cdot1.331}{24} = \dfrac{2\pi\cdot2.331}{24}$.
3. The relative period is $\dfrac{24}{2.331}$ h, so $p = 2.331$. **Answer 2.33** (key: 2.3 to 2.4).
4. Subtracting the speeds (as if both went the same way) gives $p = 0.331$, the usual trap.

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Kepler's laws of planetary motion](https://en.wikipedia.org/wiki/Kepler%27s_laws_of_planetary_motion)

## P13 | num | Thermodynamics · gas, piston and spring | 0.2 | m=4 part=Physics
A thermally isolated container of length $L$ is split by a movable, heat-conducting piston of area $A$. The left part holds $\tfrac32$ mol and the right part 1 mol of an ideal gas. In the left part a spring (constant $k$, natural length $\tfrac{2L}{5}$) joins the left wall to the piston. In equilibrium the piston is at distance $\tfrac L2$ from both ends. If the right-hand pressure is $P = \dfrac{kL}{A}\alpha$, find $\alpha$.

### Method 1: Shortcut, same $T$ and same $V$, so pressures go as moles
1. The piston conducts heat, so both gases share one temperature; both volumes are $AL/2$. So $P_{\text{left}} = \tfrac32P$.
2. The spring is stretched by $\tfrac L2 - \tfrac{2L}5 = \tfrac{L}{10}$, so it pulls the piston towards the left wall with force $\tfrac{kL}{10}$.
3. Balance: $\tfrac32PA = PA + \tfrac{kL}{10}$, so $P = \dfrac{kL}{5A}$ and $\alpha = 0.2$. **Answer 0.2.**
4. Taking the spring as compressed (pushing right) would give a negative pressure, a quick sign check.

### Sources
- [Lesson: Laws of thermodynamics](/lessons/thermodynamics-laws)
- [Ideal gas law](https://en.wikipedia.org/wiki/Ideal_gas_law)

## P14 | num | Wave optics · Young's slits with glass wedges | 1.2 | m=4 part=Physics
In a Young's double-slit set-up ($d = 2$ mm, $D = 2$ m), two glass wedges $A$ ($n = 1.7$) and $B$ ($n = 1.5$) are put together into a slab of uniform thickness $t = 12$ µm in front of the slits. The slab extends $l = 1$ mm beyond each slit (so it is $d + 2l = 4$ mm tall). As drawn, wedge $A$ is thickest at the top edge and thins to nothing at the bottom edge; $B$ fills the rest. Ignoring refraction at the slanted interface, find the shift of the central maximum from the centre $O$ of the screen, in mm.

### Method 1: Shortcut, optical path through each slit
1. Wedge $A$'s thickness falls linearly over the 4 mm height. The upper slit is 1 mm below the top, so it looks through $\tfrac34t$ of $A$ and $\tfrac14t$ of $B$; the lower slit through $\tfrac14t$ of $A$ and $\tfrac34t$ of $B$.
2. Optical paths: upper $1.7\cdot0.75t + 1.5\cdot0.25t = 1.65t$; lower $1.7\cdot0.25t + 1.5\cdot0.75t = 1.55t$. Difference $0.1t = 1.2$ µm.
3. The central maximum moves towards the slit with the longer path by $\dfrac{D}{d}\Delta = \dfrac{2}{2\times10^{-3}}\times1.2\times10^{-6} = 1.2\times10^{-3}$ m $= 1.2$ mm (towards wedge $A$). **Answer 1.2.**

### Check it by computer
```python
t, d, D, l = 12e-6, 2e-3, 2.0, 1e-3
h = d + 2*l
def opl(y):               # y measured down from the top edge of the slab
    a = t*(1 - y/h)
    return 1.7*a + 1.5*(t - a)
print((opl(l) - opl(l + d))*D/d*1e3, "mm")
```

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Double-slit experiment](https://en.wikipedia.org/wiki/Double-slit_experiment)

## P15 | num | Mechanics · projectile with linear drag | 167..171 | m=4 part=Physics
A 200 g projectile is fired at $60^\circ$ above the horizontal at 270 m/s in a medium that exerts a drag $\vec F = -c\vec v$ with $c = 0.1$ kg/s. It hits a vertical wall 2 s later. Taking $e = 2.7$, find the horizontal distance of the wall from the launch point, in metres.

### Method 1: Shortcut, the horizontal motion is on its own
1. Horizontally only drag acts: $m\dot v_x = -cv_x$, so $v_x = v_{x0}e^{-ct/m}$ with $v_{x0} = 270\cos60^\circ = 135$ m/s and $c/m = 0.5$ s⁻¹.
2. Integrate: $x(t) = \dfrac{mv_{x0}}{c}\left(1 - e^{-ct/m}\right) = 270\left(1 - e^{-0.5t}\right)$.
3. At $t = 2$ s: $x = 270\left(1 - \dfrac1{2.7}\right) = 270\cdot\dfrac{1.7}{2.7} = 170$ m. **Answer 170** (key: 167 to 171).
4. Without drag the answer would be 270 m, far outside the key.

### Check it by computer
```python
from scipy.integrate import solve_ivp
import math
m, c, g = 0.2, 0.1, 9.8
s = solve_ivp(lambda t, u: [u[2], u[3], -c/m*u[2], -g - c/m*u[3]], [0, 2], [0, 0, 135, 270*math.sin(math.pi/3)], rtol=1e-10)
print(s.y[0, -1], 270*(1 - math.exp(-1)), 270*(1 - 1/2.7))
```

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Drag (physics): linear drag](https://en.wikipedia.org/wiki/Drag_(physics))

## P16 | num | Waves · Doppler effect with swinging source and observer | 26..33 | m=4 part=Physics
A sound transmitter $T$ and a receiver $R$ hang from two identical 8 m strings whose pivots are far apart along the $x$ axis. They are pulled out in opposite directions along $x$ (each away from the other) to a small angle $\theta_0 = \cos^{-1}(0.9)$ and released together. The transmitter's natural frequency is 660 Hz and sound travels at 330 m/s; take $g = 10$ m/s². Find the maximum variation in the frequency heard by $R$, in Hz.

### Method 1: Shortcut, top speed then the two extreme Doppler cases
1. Top speed at the bottom of the swing: $v = \sqrt{2gL(1 - \cos\theta_0)} = \sqrt{2\cdot10\cdot8\cdot0.1} = 4$ m/s.
2. The swings are mirror images, so the two always move towards each other or away from each other together, each at the same speed.
3. Approaching at 4 m/s each: $f = 660\cdot\dfrac{330 + 4}{330 - 4} \approx 676.2$ Hz. Receding: $f = 660\cdot\dfrac{330 - 4}{330 + 4} \approx 644.2$ Hz.
4. The variation is $676.2 - 644.2 \approx 32$ Hz. **Answer 32** (key: 26 to 33; the wide range allows for approximations such as $f \approx f_0(1 \pm 2v/c)$, which gives 32 too).

### Check it by computer
```python
import math
v = math.sqrt(2*10*8*(1 - 0.9)); f0, c = 660, 330
print(v, f0*(c + v)/(c - v) - f0*(c - v)/(c + v))
```

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Doppler effect](https://en.wikipedia.org/wiki/Doppler_effect)

## C1 | mcq | Qualitative analysis · sodium nitroprusside test | a | m=3 neg=1 part=Chemistry
In the sodium nitroprusside test for sulphide ion in water, one ligand on the metal is converted into which species?
- NOS⁻
- SCN⁻
- SNO⁻
- NCS⁻

### Method 1: Shortcut, sulphide adds to the nitrosyl
1. Sodium nitroprusside is $\text{Na}_2[\text{Fe(CN)}_5\text{NO}]$, with the nitrosyl bound as $\text{NO}^+$.
2. Sulphide attacks that nitrosyl: $[\text{Fe(CN)}_5\text{NO}]^{2-} + \text{S}^{2-} \to [\text{Fe(CN)}_5\text{NOS}]^{4-}$, the purple–violet complex.
3. So $\text{NO}^+$ becomes the thionitrite-type ligand $\text{NOS}^-$. **Answer (a).**
4. (b) and (d) are thiocyanate, which belongs to the Lassaigne test for N and S together with Fe³⁺ (blood-red colour), not to this test; (c) reverses the atom order.

### Sources
- [Lesson: Periodic table and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [Sodium nitroprusside](https://en.wikipedia.org/wiki/Sodium_nitroprusside)

## C2 | mcq | p-block chemistry · hydrolysis of interhalogens | a | m=3 neg=1 part=Chemistry
Complete hydrolysis of ICl, ClF₃ and BrF₅ gives, in that order:
- IO⁻, ClO₂⁻ and BrO₃⁻
- IO₃⁻, ClO₂⁻ and BrO₃⁻
- IO⁻, ClO⁻ and BrO₂⁻
- IO₃⁻, ClO₄⁻ and BrO₂⁻

### Method 1: Shortcut, the central halogen keeps its oxidation state
1. Hydrolysis is not a redox step: the larger halogen keeps its oxidation state and the smaller one leaves as halide.
2. ICl has I in +1, giving HOI, that is $\text{IO}^-$. ClF₃ has Cl in +3, giving $\text{HClO}_2$, that is $\text{ClO}_2^-$. BrF₅ has Br in +5, giving $\text{HBrO}_3$, that is $\text{BrO}_3^-$.
3. **Answer (a).** Every other option changes at least one oxidation state (I to +5, Cl to +1 or +7, Br to +3).

### Sources
- [Lesson: Periodic table and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [Interhalogen](https://en.wikipedia.org/wiki/Interhalogen)

## C3 | mcq | Organic chemistry · counting sp² and sp carbons in products | d | m=3 neg=1 part=Chemistry
Four monocyclic major products: $P$ from 3-phenylpropanoic acid with Br₂/red phosphorus then water; $Q$ from benzaldehyde and acetaldehyde in aqueous NaOH at 293 K; $R$ from phenylacetylene with NaNH₂ then allyl bromide, then Hg²⁺/H₃O⁺; $S$ from indene with O₃ then Zn–H₂O, then CH₃MgBr (2 equivalents), then H⁺ with heat. Which product has the most unsaturated carbon atoms?
- P
- Q
- R
- S

### Method 1: Shortcut, write each product and count
1. $P$ (Hell–Volhard–Zelinsky): 2-bromo-3-phenylpropanoic acid. Unsaturated carbons: 6 in the ring + the C=O carbon = 7.
2. $Q$ (Claisen–Schmidt): cinnamaldehyde, PhCH=CH–CHO: 6 + 2 + 1 = 9. (If the reaction stopped at the β-hydroxy aldehyde, $Q$ would have only 7, which does not change the answer.)
3. $R$: the acetylide is allylated to PhC≡C–CH₂CH=CH₂, and hydration of the triple bond gives a ketone such as PhCO–CH₂CH₂CH=CH₂: 6 + 1 + 2 = 9.
4. $S$: ozonolysis opens the five-membered ring to a benzene carrying –CHO and –CH₂CHO; two Grignard additions give two secondary alcohols; acid and heat dehydrate both, giving a benzene with a vinyl group and a prop-1-enyl group: 6 + 2 + 2 = 10. **Answer (d).**

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Ozonolysis](https://en.wikipedia.org/wiki/Ozonolysis)

## C4 | mcq | Organic chemistry · making a dicarboxylic acid | c | m=3 neg=1 part=Chemistry
Which reaction or sequence gives a dicarboxylic acid as the major product?
- 2-chloroethanol with NaCN, then aqueous OH⁻, then H₃O⁺
- glucose (open chain, CHO–(CHOH)₄–CH₂OH) with bromine water
- bromocyclohexane with ethanolic KOH, then hot KMnO₄/H₂SO₄
- 1-hydroxy-2,4-dimethylpentan-3-one with chromic acid

### Method 1: Shortcut, count the carbons that end up as COOH
1. (a) The nitrile hydrolyses to one acid group: 3-hydroxypropanoic acid. One COOH.
2. (b) Bromine water oxidises only the aldehyde: gluconic acid. One COOH (nitric acid would be needed for the diacid).
3. (c) Elimination gives cyclohexene; hot acidic permanganate cleaves the ring C=C at both ends, giving adipic acid, HOOC(CH₂)₄COOH. **Answer (c).**
4. (d) Chromic acid turns the primary alcohol into COOH but leaves the ketone: a keto acid with one COOH.

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Adipic acid](https://en.wikipedia.org/wiki/Adipic_acid)

## C5 | msq | Chemical bonding · intermolecular forces | c;d | m=4 neg=2 part=Chemistry
Which statements about intermolecular forces are correct?
- the charge–charge potential energy goes to zero faster with distance than the charge–dipole energy
- the average energy of two freely rotating polar molecules a distance $r$ apart varies as $1/r^3$
- the average dipole–induced dipole energy does not depend on temperature
- non-polar molecules attract each other although neither has a permanent dipole

### Method 1: Shortcut, recall the distance laws
1. Charge–charge energy $\propto 1/r$, charge–dipole $\propto 1/r^2$: the charge–charge energy falls more slowly, so (a) is false.
2. Rotating dipoles (Keesom) average to an energy $\propto 1/r^6$ (and $\propto 1/T$), not $1/r^3$: (b) false. $1/r^3$ is for fixed dipoles.
3. In the induction (Debye) interaction the induced dipole follows the permanent one at once, so thermal tumbling does not average it away: no temperature dependence, (c) true.
4. Dispersion (London) forces from fluctuating dipoles attract even non-polar molecules: (d) true. **Answer (c), (d).**

### Sources
- [Lesson: Chemical bonding](/lessons/chemical-bonding)
- [Van der Waals force](https://en.wikipedia.org/wiki/Van_der_Waals_force)

## C6 | msq | p-block chemistry · oxoacids of phosphorus | b;d | m=4 neg=2 part=Chemistry
Which compounds have P–H bonds?
- H₃PO₄
- H₃PO₃
- H₄P₂O₇
- H₃PO₂

### Method 1: Shortcut, basicity tells you the P–H count
1. Each P has one P=O; the remaining bonds are P–OH or P–H. Only the O–H hydrogens are acidic.
2. H₃PO₃ (phosphorous acid) is dibasic: two P–OH and one P–H. H₃PO₂ (hypophosphorous acid) is monobasic: one P–OH and two P–H. Both have P–H.
3. H₃PO₄ (tribasic) and H₄P₂O₇ (tetrabasic) have all their hydrogens on oxygen. **Answer (b), (d).**

### Sources
- [Lesson: Periodic table and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [Phosphorous acid](https://en.wikipedia.org/wiki/Phosphorous_acid)

## C7 | msq | Organic chemistry · Gabriel phthalimide synthesis | a;c | m=4 neg=2 part=Chemistry
Tetralin (1,2,3,4-tetrahydronaphthalene) is treated with KMnO₄/H⁺ and heat, then NH₃ with heat (losing 2 H₂O), giving $X$. $X$ is heated strongly, then treated with ethanolic KOH and an alkyl bromide R–Br, giving $Y$. $Y$ with NaOH gives an aromatic compound and $Z$. Which are correct?
- both $X$ and $Y$ contain oxygen
- $Y$ gives an isocyanide when heated with CHCl₃/KOH
- $Z$ reacts with Hinsberg's reagent
- $Z$ is an aromatic primary amine

### Method 1: Shortcut, recognise the Gabriel route
1. Permanganate oxidises the saturated ring away, leaving phthalic acid; ammonia with loss of two waters gives phthalimide, $X$.
2. Ethanolic KOH makes potassium phthalimide, and R–Br alkylates the nitrogen: $Y$ is N-alkylphthalimide. Both contain C=O groups: (a) true.
3. Base hydrolysis releases phthalate (the aromatic product) and the primary aliphatic amine RNH₂, $Z$. It reacts with Hinsberg's reagent (benzenesulphonyl chloride): (c) true; it is not aromatic, so (d) is false.
4. $Y$ has no N–H at all, so it cannot give the carbylamine (isocyanide) test: (b) false. **Answer (a), (c).**

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Gabriel synthesis](https://en.wikipedia.org/wiki/Gabriel_synthesis)

## C8 | msq | Organic chemistry · lactone to diol, diacid and alkene | b;c | m=4 neg=2 part=Chemistry
The starting material is a six-membered lactone (tetrahydropyran-2-one) carrying a benzyl group (with a wedge, so one enantiomer) on the ring carbon two places from the C=O, that is, the carbon β to the carbonyl. It is reduced with LiAlH₄ to $P$. $P$ with CrO₃–H₂SO₄ gives $Q$, and $Q$ heated with NaOH and CaO gives $R$. $P$ heated with H₂SO₄ at 443 K gives $S$. Which are correct?
- $P$ is optically active
- $S$ gives Baeyer's test
- $Q$ gives effervescence with aqueous NaHCO₃
- $R$ is an alkyne

### Method 1: Shortcut, notice the symmetry after ring opening
1. LiAlH₄ opens the lactone to a diol: $P$ = HOCH₂CH₂–CH(CH₂Ph)–CH₂CH₂OH, 3-benzylpentane-1,5-diol. The old stereocentre now carries two identical CH₂CH₂OH arms, so $P$ is achiral: (a) false.
2. Jones reagent oxidises both primary alcohols: $Q$ = HOOC–CH₂–CH(CH₂Ph)–CH₂–COOH, a diacid that releases CO₂ with NaHCO₃: (c) true.
3. Soda lime removes both carboxyl groups as CO₂: $R$ = (CH₃)₂CH–CH₂Ph, isobutylbenzene, an alkane side chain, not an alkyne: (d) false.
4. Hot concentrated sulphuric acid at 443 K dehydrates the alcohols to C=C bonds, so $S$ decolourises cold dilute alkaline permanganate (Baeyer's test): (b) true. **Answer (b), (c).**

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [Lithium aluminium hydride](https://en.wikipedia.org/wiki/Lithium_aluminium_hydride)

## C9 | num | Solid state · density of a ccp metal | 10.85..11.1 | m=4 part=Chemistry
A metal forms a cubic close-packed (fcc) lattice with edge length 400 pm. Its atomic mass is 105.6 u; take $N_A = 6\times10^{23}$ mol⁻¹. Find the density in g cm⁻³.

### Method 1: Shortcut, $\rho = \dfrac{ZM}{N_Aa^3}$
1. A ccp (fcc) unit cell holds $Z = 4$ atoms.
2. $a^3 = (4\times10^{-8}\text{ cm})^3 = 6.4\times10^{-23}$ cm³.
3. $\rho = \dfrac{4\times105.6}{6\times10^{23}\times6.4\times10^{-23}} = \dfrac{422.4}{38.4} = 11.0$ g cm⁻³. **Answer 11.0** (key: 10.85 to 11.1).
4. Using $Z = 2$ (bcc) would halve it to 5.5, the usual slip.

### Check it by computer
```python
print(4*105.6/(6e23*(400e-10)**3))
```

### Sources
- [Lesson: Mole concept and stoichiometry](/lessons/mole-concept-and-stoichiometry)
- [Cubic crystal system](https://en.wikipedia.org/wiki/Cubic_crystal_system)

## C10 | num | Ionic equilibrium · solubility with a common ion | 3.85..4.15 | m=4 part=Chemistry
200 mL of 0.010 M barium nitrate is mixed with 100 mL of 0.10 M sodium iodate. The solubility of barium iodate in the mixture is $X\times10^{-6}$ mol dm⁻³. Find $X$, given $K_{sp}[\text{Ba(IO}_3)_2] = 1.58\times10^{-9}$.

### Method 1: Shortcut, precipitate first, then use the leftover iodate
1. Amounts: Ba²⁺ = 2 mmol, IO₃⁻ = 10 mmol, in 300 mL.
2. Almost all Ba²⁺ precipitates as Ba(IO₃)₂, using 4 mmol of iodate and leaving 6 mmol: $[\text{IO}_3^-] = 6/300 = 0.020$ M.
3. Solubility $s = [\text{Ba}^{2+}] = \dfrac{K_{sp}}{[\text{IO}_3^-]^2} = \dfrac{1.58\times10^{-9}}{4\times10^{-4}} = 3.95\times10^{-6}$ M. **Answer 3.95** (key: 3.85 to 4.15).
4. The extra $2s$ of iodate from dissolving is negligible next to 0.020 M.

### Check it by computer
```python
from scipy.optimize import brentq
Ksp, I0 = 1.58e-9, 0.020
s = brentq(lambda s: s*(I0 + 2*s)**2 - Ksp, 0, 1e-3)
print(s*1e6)
```

### Sources
- [Lesson: Chemical thermodynamics and equilibrium](/lessons/chemical-thermodynamics-and-equilibrium)
- [Solubility equilibrium: common-ion effect](https://en.wikipedia.org/wiki/Solubility_equilibrium)

## C11 | num | Surface chemistry · Freundlich isotherm | 15.5..16.5 | m=4 part=Chemistry
Phenol adsorbs on fly ash following the Freundlich isotherm. From phenol solutions of 10 mg g⁻¹ and 16 mg g⁻¹ the adsorbed amounts are 4 mg g⁻¹ and 10 mg g⁻¹. Find the amount adsorbed from a 20 mg g⁻¹ solution, taking $\log_{10}2 = 0.3$.

### Method 1: Shortcut, take the ratio to find $1/n$
1. $\dfrac xm = kC^{1/n}$. Dividing the two data points: $\dfrac{10}{4} = \left(\dfrac{16}{10}\right)^{1/n}$.
2. Logs: $\log2.5 = 1 - 2(0.3) = 0.4$ and $\log1.6 = 4(0.3) - 1 = 0.2$, so $1/n = 2$.
3. Then $k = 4/10^2 = 0.04$, and at $C = 20$: $0.04\times400 = 16$ mg g⁻¹. **Answer 16** (key: 15.5 to 16.5).

### Check it by computer
```python
import math
inv_n = math.log(10/4)/math.log(16/10); k = 4/10**inv_n
print(inv_n, k*20**inv_n)    # with exact logs: 1/n = 1.95, giving about 15.5
```

### Sources
- [Lesson: Chemical kinetics and electrochemistry](/lessons/chemical-kinetics-and-electrochemistry)
- [Freundlich equation](https://en.wikipedia.org/wiki/Freundlich_equation)

## C12 | num | Chemical kinetics · error of the pseudo-first-order approximation | 4..4.25 | m=4 part=Chemistry
For $A + R \to$ products the rate is $k[A][R]$, and initially $[R]_0 = 10[A]_0$. Treating it as pseudo first order with $k' = k[R]$ held constant at its initial value, find the relative error (in %) in the rate when the reaction is 40% complete.

### Method 1: Shortcut, compare $[R]$ with $[R]_0$
1. At 40% completion of $A$: $[A] = 0.6[A]_0$ and $[R] = 10[A]_0 - 0.4[A]_0 = 9.6[A]_0$.
2. True rate $= k(0.6)(9.6)[A]_0^2$; approximate rate $= k(10[A]_0)(0.6[A]_0)$.
3. Relative error $= \dfrac{10 - 9.6}{9.6} = 4.17\%$ (or $4\%$ if measured against the approximate rate). **Answer 4.17** (key: 4 to 4.25).

### Sources
- [Lesson: Chemical kinetics and electrochemistry](/lessons/chemical-kinetics-and-electrochemistry)
- [Rate equation: pseudo-first-order](https://en.wikipedia.org/wiki/Rate_equation)

## C13 | num | Solutions · molar mass from osmotic pressure | 2.4..2.55 | m=4 part=Chemistry
At 300 K a dilute solution (density 1.00 g cm⁻³) of a macromolecule at 2.00 g dm⁻³ has an osmotic pressure equal to a 2.00 cm column of the solution. The molar mass is $X\times10^4$ g mol⁻¹. Find $X$, with $R = 8.3$ J K⁻¹ mol⁻¹ and $g = 10$ m s⁻².

### Method 1: Shortcut, $\pi = h\rho g$ and $\pi = \dfrac{cRT}{M}$
1. $\pi = 0.02\text{ m}\times1000\text{ kg m}^{-3}\times10\text{ m s}^{-2} = 200$ Pa.
2. $c = 2.00$ g dm⁻³ $= 2.00$ kg m⁻³, so $M = \dfrac{cRT}{\pi} = \dfrac{2\times8.3\times300}{200} = 24.9$ kg mol⁻¹.
3. That is $2.49\times10^4$ g mol⁻¹. **Answer 2.49** (key: 2.4 to 2.55).

### Check it by computer
```python
pi = 0.02*1000*10; M = 2.0*8.3*300/pi
print(M*1000/1e4)
```

### Sources
- [Lesson: Chemical thermodynamics and equilibrium](/lessons/chemical-thermodynamics-and-equilibrium)
- [Osmotic pressure](https://en.wikipedia.org/wiki/Osmotic_pressure)

## C14 | num | Electrochemistry · butane fuel cell | 105.4..105.6 | m=4 part=Chemistry
A fuel cell runs on the combustion of butane at 1 bar and 298 K. Its cell potential is $\dfrac XF\times10^3$ volts, $F$ being the Faraday constant. Given $\Delta_fG^\circ$: CO₂ −394, water −237, butane −18 kJ mol⁻¹, find $X$.

### Method 1: Shortcut, $\Delta G = -nFE$ with $n = 26$
1. $\text{C}_4\text{H}_{10} + \tfrac{13}{2}\text{O}_2 \to 4\text{CO}_2 + 5\text{H}_2\text{O}$: $\Delta G^\circ = 4(-394) + 5(-237) - (-18) = -2743$ kJ mol⁻¹.
2. Electrons: $\tfrac{13}{2}$ O₂ take $13\times2 = 26$ electrons, so $n = 26$.
3. $E = \dfrac{2743\times10^3}{26F} = \dfrac{105.5}{F}\times10^3$ V. **Answer 105.5** (key: 105.4 to 105.6).
4. Using $n = 13$ (counting O atoms, not electrons) would double the answer.

### Check it by computer
```python
dG = 4*(-394) + 5*(-237) - (-18)
print(dG, -dG/26)
```

### Sources
- [Lesson: Chemical kinetics and electrochemistry](/lessons/chemical-kinetics-and-electrochemistry)
- [Fuel cell](https://en.wikipedia.org/wiki/Fuel_cell)

## C15 | num | Coordination chemistry · spin-only magnetic moments | 7.5..7.8 | m=4 part=Chemistry
Find the sum of the spin-only magnetic moments (in B.M.) of $[\text{MnBr}_6]^{3-}$ and $[\text{Mn(CN)}_6]^{3-}$.

### Method 1: Shortcut, high spin versus low spin $d^4$
1. Both contain Mn³⁺, a $d^4$ ion.
2. Br⁻ is a weak-field ligand: high spin, $t_{2g}^3e_g^1$, 4 unpaired electrons, $\mu = \sqrt{4\cdot6} = 4.90$ B.M.
3. CN⁻ is strong field: low spin, $t_{2g}^4$, 2 unpaired, $\mu = \sqrt{2\cdot4} = 2.83$ B.M.
4. Sum $= 7.73$ B.M. **Answer 7.73** (key: 7.5 to 7.8).

### Check it by computer
```python
import math
print(math.sqrt(4*6) + math.sqrt(2*4))
```

### Sources
- [Lesson: Periodic table and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [Spin states (d electrons)](https://en.wikipedia.org/wiki/Spin_states_(d_electrons))

## C16 | num | Biomolecules · composition of an oligosaccharide | 2 | m=4 part=Chemistry
A linear octasaccharide (molar mass 1024 g mol⁻¹) hydrolyses completely to ribose, 2-deoxyribose and glucose. 2-Deoxyribose makes up 58.26% by mass of the monosaccharides formed. Given molar masses ribose 150, 2-deoxyribose 134, glucose 180 (H = 1, O = 16), how many ribose units are in one molecule?

### Method 1: Shortcut, add back the water
1. Eight units are joined by seven glycosidic links, each losing one H₂O: the monosaccharides weigh $1024 + 7\times18 = 1150$ g per mole of octasaccharide.
2. Deoxyribose: $0.5826\times1150 = 670 = 5\times134$, so 5 units.
3. The other three: ribose $r$ and glucose $3 - r$ with $150r + 180(3 - r) = 1150 - 670 = 480$, so $30r = 60$ and $r = 2$. **Answer 2.**

### Check it by computer
```python
for r in range(9):
    for d in range(9 - r):
        g = 8 - r - d
        tot = 150*r + 134*d + 180*g
        if tot - 7*18 == 1024 and abs(134*d/tot - 0.5826) < 1e-3:
            print(r, d, g)
```

### Sources
- [Lesson: Cell structure and biomolecules](/lessons/cell-structure-and-biomolecules)
- [Glycosidic bond](https://en.wikipedia.org/wiki/Glycosidic_bond)
