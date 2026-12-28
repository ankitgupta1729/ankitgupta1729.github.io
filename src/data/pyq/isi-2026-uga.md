---
id: isi-2026-uga
exam: isi-cmi
year: 2026
subject: Mathematics (B.Stat and B.Math, test code UGA)
title: ISI Admission Test 2026, B.Stat/B.Math UGA (official sample paper)
paper: https://admission.isical.ac.in/PreviousQuestion/BStat-BMath-UGA-2026.pdf
source: official
status: unverified
key: ISI publishes no answer key for this sample paper, so every answer here is our own worked solution (Unofficial key). ISI's final answer key of 21 May 2026 covers the actual exam booklets, which are a different set of questions.
marking: The sample paper follows the 2026 UGA pattern: Group A has 20 questions with exactly one correct option, Group B has 10 questions with one or more correct options, and the test lasts 2 hours. ISI's 2026 answer key gives 4 marks per question; the sample paper itself does not state the marking rules.
notes: This is the paper ISI posted as its 2026 UGA sample question paper, not the booklet set in the exam on 10 May 2026 (ISI has not published that booklet; its answers in ISI's final key do not fit these questions). Group A questions are numbered A1 to A20 and Group B questions B1 to B10. Questions are restated in our own words; open the official paper for the exact wording.
---

## A1 | mcq | Calculus · definite integrals and symmetry | b | part=A
Evaluate $\displaystyle\int_{\pi/2}^{5\pi/2}\frac{e^{\tan^{-1}(\sin x)}}{e^{\tan^{-1}(\sin x)}+e^{\tan^{-1}(\cos x)}}\,dx$.
- $1$
- $\pi$
- $e$
- none of these

### Method 1: Shortcut, pair $x$ with $\pi/2-x$
1. Call the integrand $g(x)$. Swapping $x$ for $\pi/2-x$ swaps $\sin x$ and $\cos x$, so $g(x)+g(\pi/2-x)=1$.
2. $g$ has period $2\pi$, and the range $[\pi/2,5\pi/2]$ is one full period, so the integral equals the integral over any period, for example $[-3\pi/4,\,5\pi/4]$.
3. That window is mapped onto itself by $x\mapsto\pi/2-x$. So $I=\int g(x)\,dx=\int g(\pi/2-x)\,dx$, and adding, $2I=\int 1\,dx=2\pi$.
4. $I=\pi$. **Answer (b).**
5. Why not the others: $1$ and $e$ come from guessing a value of the exponential; the integrand is a number between 0 and 1 averaged over a length $2\pi$, and the symmetry makes its average exactly $\tfrac12$.

### Check it by computer
```python
import math
from scipy.integrate import quad
g = lambda x: math.exp(math.atan(math.sin(x))) / (math.exp(math.atan(math.sin(x))) + math.exp(math.atan(math.cos(x))))
print(round(quad(g, math.pi/2, 5*math.pi/2, limit=200)[0], 6), round(math.pi, 6))  # 3.141593 3.141593
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Integral, properties (Wikipedia)](https://en.wikipedia.org/wiki/Integral#Properties)

## A2 | mcq | Trigonometry · trigonometric equations | c | part=A
Find all solutions of $\cos 2\theta=\sin\theta+\cos\theta$ ($n$ is any integer).
- $\theta=0$
- $\theta=n\pi+\frac{\pi}{2}$
- $\theta=2n\pi$ or $\theta=2n\pi-\frac{\pi}{2}$ or $\theta=n\pi-\frac{\pi}{4}$
- $\theta=2n\pi$ or $\theta=n\pi+\frac{\pi}{4}$

### Method 1: Shortcut, factor $\cos 2\theta$
1. $\cos2\theta=(\cos\theta-\sin\theta)(\cos\theta+\sin\theta)$, so the equation is $(\cos\theta+\sin\theta)(\cos\theta-\sin\theta-1)=0$.
2. First factor: $\tan\theta=-1$, so $\theta=n\pi-\frac{\pi}{4}$.
3. Second factor: $\cos\theta-\sin\theta=1$, that is $\sqrt2\cos\left(\theta+\frac{\pi}{4}\right)=1$, so $\theta+\frac{\pi}{4}=2n\pi\pm\frac{\pi}{4}$, giving $\theta=2n\pi$ or $\theta=2n\pi-\frac{\pi}{2}$.
4. Together these are option (c). **Answer (c).**
5. (a) misses most solutions; (b) fails at $\theta=\pi/2$ ($\cos\pi=-1$ but $\sin+\cos=1$); (d) has the wrong sign on $\pi/4$.

### Check it by computer
```python
import math
f = lambda t: math.cos(2*t) - math.sin(t) - math.cos(t)
print([round(f(t), 12) for t in (0, -math.pi/2, 2*math.pi, -math.pi/4, 3*math.pi/4)])  # all 0
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [List of trigonometric identities (Wikipedia)](https://en.wikipedia.org/wiki/List_of_trigonometric_identities)

## A3 | mcq | Combinatorics · binomial coefficients | c | part=A
For $k\ge1$, find $\binom{n}{0}+\binom{n+1}{1}+\binom{n+2}{2}+\dots+\binom{n+k}{k}$.
- $\binom{n+k+1}{n+k}$
- $(n+k+1)\binom{n+k}{n+1}$
- $\binom{n+k+1}{n+1}$
- $\binom{n+k+1}{n}$

### Method 1: Shortcut, telescope with Pascal's rule
1. Replace $\binom{n}{0}$ by $\binom{n+1}{0}$ (both are 1).
2. Pascal: $\binom{n+1}{0}+\binom{n+1}{1}=\binom{n+2}{1}$, then $\binom{n+2}{1}+\binom{n+2}{2}=\binom{n+3}{2}$, and so on.
3. After the last term the sum is $\binom{n+k+1}{k}=\binom{n+k+1}{n+1}$. **Answer (c).**
4. Test with $n=1$, $k=2$: the sum is $1+2+3=6$. Option (c) gives $\binom{4}{2}=6$, while (a) gives $\binom43=4$, (b) gives $4\binom32=12$ and (d) gives $\binom41=4$.

### Check it by computer
```python
from math import comb
ok = all(sum(comb(n+i, i) for i in range(k+1)) == comb(n+k+1, n+1) for n in range(8) for k in range(1, 8))
print(ok)  # True
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Hockey-stick identity (Wikipedia)](https://en.wikipedia.org/wiki/Hockey-stick_identity)

## A4 | mcq | Trigonometry · inverse trigonometric functions | a | part=A
Find $\sin^{-1}\cot\left[\sin^{-1}\left\{\frac12\left(1-\sqrt{\frac56}\right)\right\}+\cos^{-1}\sqrt{\frac23}+\sec^{-1}\sqrt{\frac83}\right]$.
- $0$
- $\pi/6$
- $\pi/4$
- $\pi/2$

### Method 1: Shortcut, show the bracket is $\pi/2$
1. Put $\alpha=\cos^{-1}\sqrt{2/3}$ and $\beta=\sec^{-1}\sqrt{8/3}=\cos^{-1}\sqrt{3/8}$. Then $\sin\alpha=\sqrt{1/3}$ and $\sin\beta=\sqrt{5/8}$.
2. $\cos(\alpha+\beta)=\sqrt{\tfrac23}\sqrt{\tfrac38}-\sqrt{\tfrac13}\sqrt{\tfrac58}=\tfrac12-\sqrt{\tfrac{5}{24}}$.
3. The first term's argument is $\tfrac12\left(1-\sqrt{5/6}\right)=\tfrac12-\sqrt{\tfrac{5}{24}}$ as well. So $\sin^{-1}\left(\cos(\alpha+\beta)\right)=\tfrac{\pi}{2}-(\alpha+\beta)$, valid because $\alpha+\beta\approx 87.5^\circ$ lies in $[0,\pi/2]$.
4. The bracket is $\tfrac{\pi}{2}$, $\cot\tfrac{\pi}{2}=0$ and $\sin^{-1}0=0$. **Answer (a).**
5. The other options come from stopping early: none of the three angles alone is a standard angle.

### Check it by computer
```python
import math
s = math.asin(0.5*(1 - math.sqrt(5/6))) + math.acos(math.sqrt(2/3)) + math.acos(math.sqrt(3/8))
print(round(s, 12), round(math.pi/2, 12), round(math.asin(1/math.tan(s)), 12))  # 1.570796326795 1.570796326795 0.0
```

### Sources
- [Inverse trigonometric functions (Wikipedia)](https://en.wikipedia.org/wiki/Inverse_trigonometric_functions)
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)

## A5 | mcq | Calculus · limits and Riemann sums | d | part=A
Let $a_n=\left(1+\frac{1}{n^2}\right)\left(1+\frac{2^2}{n^2}\right)^2\left(1+\frac{3^2}{n^2}\right)^3\cdots\left(1+\frac{n^2}{n^2}\right)^n$. Find $\displaystyle\lim_{n\to\infty}a_n^{-1/n^2}$.
- $0$
- $1$
- $e$
- $\sqrt e/2$

### Method 1: Shortcut, take logs and spot a Riemann sum
1. $\log a_n^{-1/n^2}=-\dfrac{1}{n^2}\sum_{k=1}^{n}k\log\left(1+\dfrac{k^2}{n^2}\right)=-\dfrac1n\sum_{k=1}^{n}\dfrac kn\log\left(1+\left(\dfrac kn\right)^2\right)$.
2. This tends to $-\displaystyle\int_0^1 x\log(1+x^2)\,dx$.
3. With $t=1+x^2$: $\displaystyle\int_0^1 x\log(1+x^2)\,dx=\frac12\int_1^2\log t\,dt=\frac12(2\log2-1)=\log2-\frac12$.
4. The limit is $e^{\frac12-\log 2}=\dfrac{\sqrt e}{2}$. **Answer (d).**
5. $0$ and $1$ come from treating each factor as close to 1 and forgetting that there are about $n^2/2$ of them in total.

### Check it by computer
```python
import math
n = 4000
s = -sum(k*math.log(1 + (k/n)**2) for k in range(1, n+1)) / n**2
print(round(math.exp(s), 4), round(math.sqrt(math.e)/2, 4))  # 0.8243 0.8244
```

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Riemann sum (Wikipedia)](https://en.wikipedia.org/wiki/Riemann_sum)

## A6 | mcq | Calculus · higher derivatives | d | part=A
If $f(x)=e^x\sin x$, find $f^{(10)}(0)$, the tenth derivative at $0$.
- $1$
- $-1$
- $10$
- $32$

### Method 1: Shortcut, write $f$ as the imaginary part of $e^{(1+i)x}$
1. $e^x\sin x=\operatorname{Im}e^{(1+i)x}$, so $f^{(10)}(x)=\operatorname{Im}\left[(1+i)^{10}e^{(1+i)x}\right]$.
2. $(1+i)^2=2i$, so $(1+i)^{10}=(2i)^5=32i$.
3. At $x=0$: $f^{(10)}(0)=\operatorname{Im}(32i)=32$. **Answer (d).**

### Method 2: The rotation rule
1. Each derivative of $e^x\sin x$ multiplies the amplitude by $\sqrt2$ and shifts the phase by $\pi/4$: $f^{(n)}(x)=2^{n/2}e^x\sin\left(x+\frac{n\pi}{4}\right)$.
2. For $n=10$: $2^5\sin\frac{10\pi}{4}=32\sin\frac{\pi}{2}=32$.
3. Options (a) to (c) come from forgetting the growing factor $\sqrt2$ at each step.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
print(sp.diff(sp.exp(x)*sp.sin(x), x, 10).subs(x, 0))  # 32
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Euler's formula (Wikipedia)](https://en.wikipedia.org/wiki/Euler%27s_formula)

## A7 | mcq | Geometry · angles in a circle | c | part=A
A circle has centre $O$. Chords $AB$ and $CD$, extended beyond $B$ and $D$, meet at a point $P$ outside the circle. If $\angle AOC=43^\circ$ and $\angle BPD=18^\circ$, find $\angle BOD$.
- $36^\circ$
- $29^\circ$
- $7^\circ$
- $25^\circ$

### Method 1: Shortcut, angle between two secants
1. The angle between two secants drawn from an outside point is half the difference of the arcs they cut off: $\angle BPD=\tfrac12(\text{arc }AC-\text{arc }BD)$, where $B$ and $D$ are the points nearer $P$.
2. An arc is measured by its central angle, so $18^\circ=\tfrac12(43^\circ-\angle BOD)$.
3. $\angle BOD=43^\circ-36^\circ=7^\circ$. **Answer (c).**
4. $36^\circ$ is $2\times18^\circ$ (forgetting to subtract), and $25^\circ=43^\circ-18^\circ$ forgets the factor $\tfrac12$.

### Method 2: Through inscribed angles
1. $C$, $D$, $P$ lie on one line, so $\angle ADC$ is the exterior angle at $D$ of triangle $ADP$: $\angle ADC=\angle DAP+\angle APD$.
2. Inscribed angles: $\angle ADC=\tfrac12\angle AOC=21.5^\circ$ and $\angle DAB=\tfrac12\angle BOD$.
3. So $21.5^\circ=\tfrac12\angle BOD+18^\circ$, giving $\angle BOD=7^\circ$.

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Inscribed angle (Wikipedia)](https://en.wikipedia.org/wiki/Inscribed_angle)

## A8 | mcq | Combinatorics · selections with restrictions | a | part=A
A box has 10 red cards numbered 1 to 10 and 10 black cards numbered 1 to 10. A match is a red card and a black card with the same number. In how many ways can we choose 10 of the 20 cards with exactly 3 matches?
- $\binom{10}{3}\binom{7}{4}2^4$
- $\binom{10}{3}\binom{7}{4}$
- $\binom{10}{3}2^7$
- $\binom{10}{3}\binom{14}{4}$

### Method 1: Shortcut, choose the matches, then the singles
1. Choose the 3 numbers that appear in both colours: $\binom{10}{3}$ ways. That uses 6 cards.
2. The other 4 cards must have 4 different numbers from the remaining 7, so there is no extra match: $\binom74$ ways.
3. Each of those 4 numbers comes in red or black: $2^4$ ways. Total $\binom{10}{3}\binom74 2^4=67200$. **Answer (a).**
4. (b) forgets the colour choice; (d) allows two cards of the same number among the last four, which would create a fourth match.

### Check it by computer
```python
from math import comb
from itertools import product
total = 0
for state in product(range(4), repeat=10):  # 0 none, 1 red, 2 black, 3 both
    if sum((s == 3)*2 + (s in (1, 2)) for s in state) == 10 and sum(s == 3 for s in state) == 3:
        total += 1
print(total, comb(10, 3)*comb(7, 4)*2**4)  # 67200 67200
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Combination (Wikipedia)](https://en.wikipedia.org/wiki/Combination)

## A9 | mcq | Coordinate geometry · normal to an ellipse | d | part=A
$P$ is a point on the ellipse $x^2+4y^2=4$, not on either axis. The normal at $P$ meets the major axis at $C$ and the minor axis at $D$. Find $PC:PD$.
- $2$
- $1/2$
- $4$
- $1/4$

### Method 1: Shortcut, the ratio is $b^2:a^2$
1. The ellipse is $\frac{x^2}{4}+\frac{y^2}{1}=1$, so $a=2$, $b=1$. Take $P=(2\cos t,\sin t)$.
2. The normal is $\dfrac{a x}{\cos t}-\dfrac{b y}{\sin t}=a^2-b^2$, here $\dfrac{2x}{\cos t}-\dfrac{y}{\sin t}=3$.
3. It meets $y=0$ at $C=\left(\tfrac32\cos t,0\right)$ and $x=0$ at $D=(0,-3\sin t)$.
4. $P-C=\left(\tfrac12\cos t,\sin t\right)$ and $P-D=(2\cos t,4\sin t)$, so $P-D=4(P-C)$ and $PC:PD=1:4$. **Answer (d).**
5. Option (c) is the reciprocal: it is $PD:PC$.

### Check it by computer
```python
import math
for t in (0.3, 1.1, 2.0):
    P = (2*math.cos(t), math.sin(t)); C = (1.5*math.cos(t), 0); D = (0, -3*math.sin(t))
    print(round(math.dist(P, C)/math.dist(P, D), 12))  # 0.25 each time
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Ellipse (Wikipedia)](https://en.wikipedia.org/wiki/Ellipse)

## A10 | mcq | Complex numbers · loci in the Argand plane | d | part=A
In the Argand plane, what is the set of complex numbers $z$ with $(3+7i)z+(10-2i)\bar z+100=0$?
- a straight line
- a pair of intersecting straight lines
- a pair of distinct parallel straight lines
- a single point

### Method 1: Shortcut, compare $|a|$ and $|b|$ in $az+b\bar z+c=0$
1. Take the conjugate: $(10+2i)z+(3-7i)\bar z+100=0$. Together with the original this is a linear system in $z$ and $\bar z$.
2. Its determinant is $|3+7i|^2-|10-2i|^2=58-104=-46\ne0$, so there is exactly one solution.
3. Solving gives $z=-\dfrac{100(7+5i)}{46}=-\dfrac{350+250i}{23}$, a single point. **Answer (d).**
4. A line appears only when $|a|=|b|$ (and the constant fits); two lines are impossible because the equation is linear.

### Check it by computer
```python
z = -(350 + 250j)/23
print(abs((3+7j)*z + (10-2j)*z.conjugate() + 100) < 1e-9)  # True
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Complex plane (Wikipedia)](https://en.wikipedia.org/wiki/Complex_plane)

## A11 | mcq | Number theory · integer triangles | a | part=A
How many triples of integers $(a,b,c)$ with $a<b<c$ are the sides of a triangle with perimeter 21?
- $7$
- $8$
- $11$
- $12$

### Method 1: Shortcut, fix the longest side
1. The triangle inequality with $a+b+c=21$ becomes $c<a+b=21-c$, so $c\le10$. Also $c>7$ since $c$ is the largest of three different numbers summing to 21.
2. $c=10$: $a+b=11$ with $a<b<10$: $(2,9),(3,8),(4,7),(5,6)$, that is 4 triples.
3. $c=9$: $a+b=12$ with $a<b<9$: $(4,8),(5,7)$, that is 2 triples.
4. $c=8$: $a+b=13$ with $a<b<8$: $(6,7)$, that is 1 triple.
5. Total $4+2+1=7$. **Answer (a).**
6. Counts like 12 come from allowing equal sides ($a\le b\le c$), and 8 or 11 from slips with the strict inequality.

### Check it by computer
```python
print(sum(1 for a in range(1, 21) for b in range(a+1, 21) for c in [21-a-b] if c > b and a+b > c))  # 7
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)
- [Integer triangle (Wikipedia)](https://en.wikipedia.org/wiki/Integer_triangle)

## A12 | mcq | Algebra · quadratics with a common root | a | part=A
$a,b,c$ are in geometric progression. If $ax^2+2bx+c=0$ and $dx^2+2ex+f=0$ have a common root, then $\frac da,\frac eb,\frac fc$ are in
- arithmetic progression
- geometric progression
- harmonic progression
- none of the above

### Method 1: Shortcut, the first quadratic has a double root
1. $b^2=ac$, so the discriminant $4b^2-4ac$ of the first equation is 0. Its only root is $x=-\frac ba$.
2. That root satisfies the second equation: $d\frac{b^2}{a^2}-2e\frac ba+f=0$.
3. Use $b^2=ac$ and divide by $c$: $\frac da-\frac{2e}{b}+\frac fc=0$, that is $\frac{2e}{b}=\frac da+\frac fc$.
4. So $\frac da,\frac eb,\frac fc$ are in AP. **Answer (a).**
5. Picking numbers shows they are generally not in GP or HP.

### Check it by computer
```python
a, r = 2.0, 1.5; b, c = a*r, a*r*r
x0 = -b/a; d, e = 3.0, -1.2; f = -(d*x0**2 + 2*e*x0)
print(abs(round(2*e/b - (d/a + f/c), 12)))  # 0.0
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Arithmetic progression (Wikipedia)](https://en.wikipedia.org/wiki/Arithmetic_progression)

## A13 | mcq | Trigonometry · inverse trigonometric equations | c | part=A
How many real solutions does $\sin^{-1}x=2\tan^{-1}x$ have?
- $1$
- $2$
- $3$
- $5$

### Method 1: Shortcut, use $2\tan^{-1}x=\sin^{-1}\frac{2x}{1+x^2}$
1. The left side needs $|x|\le1$. For $|x|\le1$, $2\tan^{-1}x$ lies in $[-\pi/2,\pi/2]$ and equals $\sin^{-1}\dfrac{2x}{1+x^2}$.
2. So the equation becomes $x=\dfrac{2x}{1+x^2}$, that is $x(1+x^2)=2x$, so $x=0$ or $x^2=1$.
3. The solutions are $x=-1,0,1$, three of them. **Answer (c).**
4. Check $x=1$: $\sin^{-1}1=\pi/2=2\cdot\pi/4$. Only counting $x=0$ gives (a).

### Check it by computer
```python
import math
print([x for x in (-1, 0, 1) if abs(math.asin(x) - 2*math.atan(x)) < 1e-12])  # [-1, 0, 1]
```

### Sources
- [Inverse trigonometric functions (Wikipedia)](https://en.wikipedia.org/wiki/Inverse_trigonometric_functions)
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)

## A14 | mcq | Geometry · angles and circumcentres | c | part=A
$ABCD$ is a quadrilateral with $\angle BAC=50^\circ$, $\angle CAD=60^\circ$, $\angle CBD=30^\circ$ and $\angle BDC=25^\circ$. The diagonals $AC$ and $BD$ meet at $E$. Find $\angle AEB$.
- $75^\circ$
- $85^\circ$
- $95^\circ$
- $110^\circ$

### Method 1: Shortcut, $A$ is the circumcentre of triangle $BCD$
1. In triangle $BCD$: $\angle BCD=180^\circ-30^\circ-25^\circ=125^\circ$, an obtuse angle.
2. Let $O$ be the circumcentre of $BCD$. Central angles are twice inscribed ones: $\angle BOC=2\angle BDC=50^\circ$ and $\angle COD=2\angle CBD=60^\circ$. Since the angle at $C$ is obtuse, $O$ lies on the other side of $BD$ from $C$, the same side as $A$.
3. So $O$ sees $BC$ at $50^\circ$ and $CD$ at $60^\circ$, exactly like $A$. Two such angle conditions fix the point, so $A=O$ and $AB=AD$.
4. Triangle $ABD$ is isosceles with apex angle $110^\circ$, so $\angle ABD=35^\circ$.
5. In triangle $ABE$: $\angle AEB=180^\circ-50^\circ-35^\circ=95^\circ$. **Answer (c).**
6. $110^\circ$ is $\angle BAD$, not the angle at $E$; $75^\circ$ and $85^\circ$ come from guessing $\angle ABD$ without the circumcentre fact.

### Check it by computer
```python
import math, numpy as np
from scipy.optimize import fsolve
r = math.radians
B, D = np.array([0., 0.]), np.array([1., 0.])
t = math.sin(r(25))/math.sin(r(125)); C = np.array([t*math.cos(r(30)), -t*math.sin(r(30))])
ang = lambda P, Q, R: math.degrees(math.acos((Q-P)@(R-P)/np.linalg.norm(Q-P)/np.linalg.norm(R-P)))
A = np.array(fsolve(lambda p: [ang(np.array(p), B, C)-50, ang(np.array(p), C, D)-60], (0.3, 0.5)))
E = A + A[1]/(A[1]-C[1])*(C-A)
print(round(ang(E, A, B), 6))  # 95.0
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Inscribed angle theorem (Wikipedia)](https://en.wikipedia.org/wiki/Inscribed_angle)

## A15 | mcq | Calculus · monotonic functions | b | part=A
Is $f:\mathbb R\to\mathbb R$, $f(x)=x^3-3x^2+6x-5$, one-to-one, onto, both or neither?
- one-to-one but not onto
- one-to-one and onto
- onto but not one-to-one
- neither one-to-one nor onto

### Method 1: Shortcut, the derivative never vanishes
1. $f'(x)=3x^2-6x+6=3\left[(x-1)^2+1\right]>0$, so $f$ is strictly increasing and hence one-to-one.
2. A cubic tends to $-\infty$ and $+\infty$ at the two ends and is continuous, so by the intermediate value theorem it takes every real value: onto.
3. **Answer (b).**
4. Every real cubic is onto, which rules out (a) and (d); a positive derivative rules out (c).

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Bijection (Wikipedia)](https://en.wikipedia.org/wiki/Bijection)

## A16 | mcq | Trigonometry · inequalities | b | part=A
For $x,y\in(0,\pi/2)$ with $x\ne y$, which statement is true?
- $2\sin(x+y)<\sin2x+\sin2y$ for all such $x,y$
- $2\sin(x+y)>\sin2x+\sin2y$ for all such $x,y$
- $2\sin(x+y)=\sin2x+\sin2y$ for some such $x,y$
- none of the above

### Method 1: Shortcut, sum to product
1. $\sin2x+\sin2y=2\sin(x+y)\cos(x-y)$.
2. $x+y\in(0,\pi)$, so $\sin(x+y)>0$; and $x\ne y$ with $|x-y|<\pi/2$, so $0<\cos(x-y)<1$.
3. Hence $\sin2x+\sin2y<2\sin(x+y)$ always. **Answer (b).**
4. Equality (c) would need $\cos(x-y)=1$, i.e. $x=y$, which is excluded.

### Check it by computer
```python
import random, math
print(all(2*math.sin(x+y) > math.sin(2*x) + math.sin(2*y) for x, y in ((random.uniform(0.01, 1.56), random.uniform(0.01, 1.56)) for _ in range(10000)) if abs(x-y) > 1e-6))  # True
```

### Sources
- [List of trigonometric identities (Wikipedia)](https://en.wikipedia.org/wiki/List_of_trigonometric_identities#Product-to-sum_and_sum-to-product_identities)
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)

## A17 | mcq | Coordinate geometry · locus | b | part=A
Triangle $ABC$ has a fixed base $BC$ and $AB:AC=1:2$. What is the locus of $A$?
- a circle centred at the midpoint of $BC$
- a circle whose centre is on line $BC$ but is not the midpoint of $BC$
- a straight line
- none of the above

### Method 1: Shortcut, circle of Apollonius
1. Put $B=(0,0)$, $C=(1,0)$. $AC=2AB$ gives $(x-1)^2+y^2=4(x^2+y^2)$, so $3x^2+3y^2+2x-1=0$.
2. That is $\left(x+\tfrac13\right)^2+y^2=\tfrac49$: a circle with centre $\left(-\tfrac13,0\right)$ on line $BC$, outside the segment, and radius $\tfrac23$.
3. Its centre is not the midpoint $\left(\tfrac12,0\right)$. **Answer (b).** (The two points where it crosses line $BC$ are left out, since $A$ must form a triangle.)
4. A straight line (the perpendicular bisector) would be the answer only for the ratio $1:1$.

### Sources
- [Circles of Apollonius (Wikipedia)](https://en.wikipedia.org/wiki/Circles_of_Apollonius)
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)

## A18 | mcq | Number theory · divisibility by 13 | d | part=A
$N$ is a 50-digit number. All its digits are 1 except the 26th digit from the right. If $13\mid N$, find that digit.
- $1$
- $3$
- $7$
- $9$

### Method 1: Shortcut, $111111$ is a multiple of 13
1. $111111=3\cdot7\cdot11\cdot13\cdot37$, so $10^6\equiv1\pmod{13}$ and any block of six 1s is divisible by 13.
2. Write $N=R_{50}+(d-1)10^{25}$, where $R_{50}$ is fifty 1s and $d$ is the unknown digit.
3. $R_{50}=R_{48}\cdot10^2+11$ and $13\mid R_{48}$, so $R_{50}\equiv11$. Also $10^{25}=(10^6)^4\cdot10\equiv10$.
4. Need $11+10(d-1)\equiv0\pmod{13}$, i.e. $10(d-1)\equiv2$. Since $10\cdot4=40\equiv1$, $d-1\equiv8$, so $d=9$. **Answer (d).**

### Check it by computer
```python
print([d for d in range(10) if int('1'*24 + str(d) + '1'*25) % 13 == 0])  # [9]
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Repunit (Wikipedia)](https://en.wikipedia.org/wiki/Repunit)

## A19 | mcq | Calculus · maximising an integral | b | part=A
For $a<b$, what is the largest possible value of $\displaystyle\int_a^b\left(\frac34-x-x^2\right)dx$?
- $3/4$
- $4/3$
- $3/2$
- $2/3$

### Method 1: Shortcut, integrate exactly where the integrand is positive
1. The integral is largest when $[a,b]$ is exactly the interval where $\frac34-x-x^2\ge0$: adding a negative part lowers it, leaving out a positive part loses area.
2. $x^2+x-\frac34=0$ gives $x=\frac12$ and $x=-\frac32$.
3. For $-(x-\alpha)(x-\beta)$ the area between the roots is $\frac{(\beta-\alpha)^3}{6}=\frac{2^3}{6}=\frac43$. **Answer (b).**
4. $3/4$ is just the value of the integrand at $x=0$, not an area.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
print(sp.integrate(sp.Rational(3, 4) - x - x**2, (x, -sp.Rational(3, 2), sp.Rational(1, 2))))  # 4/3
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Fundamental theorem of calculus (Wikipedia)](https://en.wikipedia.org/wiki/Fundamental_theorem_of_calculus)

## A20 | mcq | Sequences and series · harmonic sums | b | part=A
For $n\ge5$, where does $1+\frac12+\frac13+\dots+\frac{1}{2^n-1}$ lie?
- between $0$ and $n/2$
- between $n/2$ and $n$
- between $n$ and $2n$
- none of the above

### Method 1: Shortcut, group the terms in blocks of powers of 2
1. Split the sum into $n$ blocks: $1$; $\frac12+\frac13$; $\frac14+\dots+\frac17$; ...; $\frac{1}{2^{n-1}}+\dots+\frac{1}{2^n-1}$.
2. The block starting at $\frac{1}{2^k}$ has $2^k$ terms, each at most $\frac{1}{2^k}$ and more than $\frac{1}{2^{k+1}}$, so its sum lies in $\left(\frac12,1\right]$, and equals 1 only for the first block.
3. Adding the $n$ blocks: $\frac n2<\text{sum}<n$. **Answer (b).**
4. For $n=5$ the sum is about $4.03$, which is indeed between $2.5$ and $5$.

### Check it by computer
```python
for n in range(5, 10):
    H = sum(1/k for k in range(1, 2**n))
    print(n, round(H, 3), n/2 < H < n)  # True every time
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Harmonic series (Wikipedia)](https://en.wikipedia.org/wiki/Harmonic_series_(mathematics))

## B1 | msq | Algebra · rational and irrational numbers | a | part=B
$x$ is irrational and $a,b,c,d$ are rational with $\dfrac{ax+b}{cx+d}$ rational. Which must be true?
- $ad=bc$
- $ac=bd$
- $ab=cd$
- $a=d=0$

### Method 1: Shortcut, compare the rational and irrational parts
1. Say $\dfrac{ax+b}{cx+d}=r$ with $r$ rational. Then $ax+b=rcx+rd$, so $(a-rc)x=rd-b$.
2. If $a-rc\ne0$, then $x=\dfrac{rd-b}{a-rc}$ would be rational, which it is not. So $a=rc$, and then $b=rd$.
3. Hence $ad=rcd=bc$. **Answer (a) only.**
4. The others need not hold: $a=1,b=2,c=2,d=4$ gives the constant $\tfrac12$, but $ac=2\ne bd=8$, $ab=2\ne cd=8$ and $a\ne0$.

### Sources
- [Lesson: Number systems](/lessons/number-systems)
- [Irrational number (Wikipedia)](https://en.wikipedia.org/wiki/Irrational_number)

## B2 | msq | Complex numbers · equations in $z$ and $\bar z$ | a | part=B
$z=x+iy$ satisfies $(z+\bar z)z=2+4i$. Which are true?
- $y=\pm2$
- $x=\pm2$
- $x=\pm3$
- $y=\pm1$

### Method 1: Shortcut, $z+\bar z=2x$ is real
1. The left side is $2x(x+iy)=2x^2+2ixy$.
2. Compare with $2+4i$: $x^2=1$ and $xy=2$.
3. So $(x,y)=(1,2)$ or $(-1,-2)$: $x=\pm1$ and $y=\pm2$. **Answer (a) only.**
4. Options (b), (c) and (d) contradict $x^2=1$ or $xy=2$.

### Check it by computer
```python
for z in (1+2j, -1-2j):
    print((z + z.conjugate())*z)  # (2+4j) both times
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Complex conjugate (Wikipedia)](https://en.wikipedia.org/wiki/Complex_conjugate)

## B3 | msq | Inequalities · products of fractions | b;d | part=B
$S_n=\frac12\cdot\frac34\cdots\frac{2n-1}{2n}$ for positive integers $n$. Which are true?
- $S_n<\frac{1}{\sqrt{4n+2}}$ for some $n>2$
- $S_n<\frac{1}{\sqrt{2n+1}}$ for all $n\ge2$
- $S_n<\frac{1}{\sqrt{2n+5}}$ for all $n\ge2$
- $S_n>\frac{1}{\sqrt{4n+2}}$ for all $n\ge2$

### Method 1: Shortcut, pair each fraction with its neighbour
1. Upper bound. Let $T_n=\frac23\cdot\frac45\cdots\frac{2n}{2n+1}$. Each factor of $S_n$ is smaller than the matching factor of $T_n$ ($\frac{2k-1}{2k}<\frac{2k}{2k+1}$), so $S_n<T_n$ and $S_n^2<S_nT_n=\frac{1}{2n+1}$. Hence (b) is true.
2. Lower bound. Let $U_n=\frac12\cdot\frac23\cdot\frac45\cdots\frac{2n-2}{2n-1}$. Now $\frac{2k-1}{2k}\ge\frac{2k-2}{2k-1}$, so $S_n\ge U_n$ and $S_n^2\ge S_nU_n=\frac{1}{4n}>\frac{1}{4n+2}$. Hence (d) is true, and (a) is false for every $n$.
3. (c) fails at $n=2$: $S_2=\frac38=0.375$ but $\frac{1}{\sqrt9}=0.333$. **Answer (b) and (d).**

### Check it by computer
```python
import math
S = 1
for n in range(1, 30):
    S *= (2*n - 1)/(2*n)
    if n >= 2:
        assert S < 1/math.sqrt(2*n + 1) and S > 1/math.sqrt(4*n + 2)
print(3/8, round(1/math.sqrt(9), 4))  # (c) fails at n = 2: 0.375 0.3333
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Wallis product (Wikipedia)](https://en.wikipedia.org/wiki/Wallis_product)

## B4 | msq | Number theory · perfect squares | b;d | part=B
If $n^2+19n+92$ is a perfect square, which values can the integer $n$ take?
- $-19$
- $-8$
- $-4$
- $-11$

### Method 1: Shortcut, complete the square
1. $4(n^2+19n+92)=(2n+19)^2+7$. If $n^2+19n+92=m^2$ ($m\ge0$), then $(2m)^2-(2n+19)^2=7$.
2. So $(2m-2n-19)(2m+2n+19)=7$. The factors are integers with product 7, so $2m=4$ and $2n+19=\pm3$.
3. $n=-8$ or $n=-11$ (both give $4=2^2$). **Answer (b) and (d).**
4. $n=-19$ gives 92 and $n=-4$ gives 32, neither a square.

### Check it by computer
```python
import math
print([n for n in range(-1000, 1000) if (v := n*n + 19*n + 92) >= 0 and math.isqrt(v)**2 == v])  # [-11, -8]
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Square number (Wikipedia)](https://en.wikipedia.org/wiki/Square_number)

## B5 | msq | Algebra · nature of roots | a;d | part=B note="If a = b = c the equation has no root at all; the intended reading leaves out that case."
For real $a,b,c$, what can be said about the roots of $\dfrac{1}{x-a}+\dfrac{1}{x-b}+\dfrac{1}{x-c}=0$?
- it always has real roots
- it can have real or complex roots, depending on $a,b,c$
- it always has real and equal roots
- it always has real roots, not necessarily equal

### Method 1: Shortcut, discriminant as a sum of squares
1. Clearing denominators gives $3x^2-2(a+b+c)x+(ab+bc+ca)=0$.
2. Its discriminant is $4\left[(a+b+c)^2-3(ab+bc+ca)\right]=2\left[(a-b)^2+(b-c)^2+(c-a)^2\right]\ge0$, so the roots are real.
3. The roots are equal only when $a=b=c$; in general they differ (for $a=0,b=1,c=2$ they are $1\pm\frac{1}{\sqrt3}$). So (a) and (d) hold, and (b) and (c) do not. **Answer (a) and (d).**
4. Caution: if $a=b=c$ the equation reads $\frac{3}{x-a}=0$, which has no solution at all. ISI's options plainly mean the usual case.

### Method 2: Sign changes
1. Say $a<b<c$ and let $f(x)$ be the left side. Just to the right of $a$, $f\to+\infty$; just to the left of $b$, $f\to-\infty$.
2. So $f$ has a real zero between $a$ and $b$, and likewise between $b$ and $c$: two different real roots.

### Check it by computer
```python
import random
ok = True
for _ in range(10000):
    a, b, c = (random.uniform(-9, 9) for _ in range(3))
    ok &= 4*(a+b+c)**2 - 12*(a*b+b*c+c*a) >= 0
print(ok)  # True
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Discriminant (Wikipedia)](https://en.wikipedia.org/wiki/Discriminant)

## B6 | msq | Sets · counting subsets | c | part=B
$X=\{1,2,\dots,10\}$ and $P=\{1,2,3,4,5\}$. How many subsets $Q$ of $X$ satisfy $P\cap Q=\{3\}$?
- $1$
- $2^4$
- $2^5$
- $2^9$

### Method 1: Shortcut, decide element by element
1. $3$ must be in $Q$; $1,2,4,5$ must not be.
2. Each of $6,7,8,9,10$ is free: in or out.
3. That is $2^5=32$ subsets. **Answer (c) only.**
4. $2^4$ forgets one of the free elements and $2^9$ ignores the condition on $1,2,4,5$.

### Check it by computer
```python
print(sum(1 for m in range(1 << 10) if {i+1 for i in range(10) if m >> i & 1} & {1, 2, 3, 4, 5} == {3}))  # 32
```

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Power set (Wikipedia)](https://en.wikipedia.org/wiki/Power_set)

## B7 | msq | Algebra · quadratics with a common root | a;b;d | part=B note="(d) follows from (b): when both other roots are real, the statement in (d) holds."
The equations $x^2+bx+ca=0$ and $x^2+cx+ab=0$ (real $a,b,c$) have exactly one common root, and it is non-zero. Which are true?
- $a+b+c=0$
- the two roots that are not common must be real
- the two roots that are not common may fail to be real
- the two roots that are not common are either both real or both non-real

### Method 1: Shortcut, subtract the equations
1. Subtracting, a common root $\alpha$ satisfies $(b-c)\alpha=a(b-c)$. Exactly one common root means the equations differ, so $b\ne c$ and $\alpha=a$ (so $a\ne0$).
2. Put $x=a$ in the first equation: $a^2+ab+ca=0$, so $a(a+b+c)=0$ and $a+b+c=0$. Option (a) holds.
3. Product of roots: the first equation's other root is $\frac{ca}{a}=c$, the second's is $\frac{ab}{a}=b$. Both are real, so (b) holds and (c) fails.
4. With both other roots real, the either-or statement (d) is true as well. **Answer (a), (b) and (d).**

### Check it by computer
```python
import numpy as np
a, b = 2.0, 3.0; c = -a - b
r1, r2 = np.roots([1, b, c*a]), np.roots([1, c, a*b])
print(sorted(float(r) for r in r1.round(9)), sorted(float(r) for r in r2.round(9)))  # [-5, 2] and [2, 3]: common root a = 2, others c and b
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Vieta's formulas (Wikipedia)](https://en.wikipedia.org/wiki/Vieta%27s_formulas)

## B8 | msq | Trigonometry · componendo and dividendo | c;d | part=B note="The condition holds exactly when (c) or (d) holds; ISI-style keys mark both."
Given $\dfrac{\tan(\alpha-\beta+\gamma)}{\tan(\alpha+\beta-\gamma)}=\dfrac{\tan\beta}{\tan\gamma}$, which can be concluded?
- $\sin(\beta-\gamma)=\sin(\alpha-\beta)$
- $\sin(\alpha-\gamma)=\sin(\beta-\gamma)$
- $\sin(\beta-\gamma)=0$
- $\sin2\alpha+\sin2\beta+\sin2\gamma=0$

### Method 1: Shortcut, componendo and dividendo
1. Write $u=\alpha-\beta+\gamma$ and $v=\alpha+\beta-\gamma$. From $\frac{\tan u}{\tan v}=\frac{\tan\beta}{\tan\gamma}$: $\dfrac{\tan u-\tan v}{\tan u+\tan v}=\dfrac{\tan\beta-\tan\gamma}{\tan\beta+\tan\gamma}$.
2. Each side is a ratio of sines: $\dfrac{\sin(u-v)}{\sin(u+v)}=\dfrac{\sin(\beta-\gamma)}{\sin(\beta+\gamma)}$, with $u-v=2(\gamma-\beta)$ and $u+v=2\alpha$.
3. So $-2\sin(\beta-\gamma)\cos(\beta-\gamma)\sin(\beta+\gamma)=\sin(\beta-\gamma)\sin2\alpha$.
4. Either $\sin(\beta-\gamma)=0$, which is (c), or $\sin2\alpha=-2\sin(\beta+\gamma)\cos(\beta-\gamma)=-(\sin2\beta+\sin2\gamma)$, which is (d). **Answer (c) and (d).**
5. Strictly, the condition forces "(c) or (d)", not each one: $\beta=\gamma$ satisfies it without (d), and the check below satisfies it without (c). (a) and (b) do not follow.

### Check it by computer
```python
import math
from scipy.optimize import brentq
a, b = 0.2, 1.4
g = brentq(lambda g: math.sin(2*a) + math.sin(2*b) + math.sin(2*g), 1.6, 2.3)  # make (d) true
print(round(math.tan(a-b+g)/math.tan(a+b-g) - math.tan(b)/math.tan(g), 12), round(math.sin(b-g), 3))  # 0.0 -0.545
```

### Sources
- [List of trigonometric identities (Wikipedia)](https://en.wikipedia.org/wiki/List_of_trigonometric_identities)
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)

## B9 | msq | Coordinate geometry · nearest point of a convex set | b | part=B note="Option (c) lists only some of these points, so it does not describe the set."
$K$ is the square $|x|+|y|\le1$. For a point $A$, let $F_A$ be the point of $K$ nearest to $A$. For which points $A$ is $F_A=(1,0)$?
- all $A=(x,y)$ with $x\ge1$
- all $A=(x,y)$ with $x\ge y+1$ and $x\ge1-y$
- all $A=(x,y)$ with $x\ge1$ and $y=0$
- all $A=(x,y)$ with $x\ge0$ and $y=0$

### Method 1: Shortcut, the corner's normal cone
1. The nearest point of a convex set is the corner $(1,0)$ exactly when $A-(1,0)$ makes an angle of at least $90^\circ$ with both edges leaving that corner.
2. The edges go from $(1,0)$ towards $(0,1)$ and $(0,-1)$, directions $(-1,1)$ and $(-1,-1)$. With $A=(x,y)$: $-(x-1)+y\le0$ and $-(x-1)-y\le0$.
3. That is $x\ge y+1$ and $x\ge1-y$, a right-angled wedge opening to the right. **Answer (b).**
4. (a) is too big: $A=(1,5)$ is nearer to $(0,1)$. (d) is too big: $A=(\tfrac12,0)$ lies in $K$, so $F_A=A$. (c) names points that do have $F_A=(1,0)$, but only some of them, so it is not the set asked for.

### Check it by computer
```python
import numpy as np
pts = [np.array(p) for p in [(1, 0), (0, 1), (-1, 0), (0, -1)]]
def nearest(A):
    best = None
    for P, Q in zip(pts, pts[1:] + pts[:1]):
        t = np.clip((A-P)@(Q-P)/((Q-P)@(Q-P)), 0, 1); X = P + t*(Q-P)
        if best is None or np.linalg.norm(A-X) < np.linalg.norm(A-best): best = X
    return best
rng = np.random.default_rng(1); ok = True
for A in rng.uniform(1, 4, (2000, 2)) * [1, 1] - [0, 2]:
    ok &= (np.allclose(nearest(A), [1, 0])) == (A[0] >= A[1] + 1 and A[0] >= 1 - A[1])
print(ok)  # True
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Hilbert projection theorem (Wikipedia)](https://en.wikipedia.org/wiki/Hilbert_projection_theorem)

## B10 | msq | Trigonometry · multiple angles | b;c | part=B
Let $\dfrac{\tan3\theta}{\tan\theta}=k$. Which are true?
- $k\in(1/3,3)$
- $k\notin(1/3,3)$
- $\dfrac{\sin3\theta}{\sin\theta}=\dfrac{2k}{k-1}$
- $\dfrac{\sin3\theta}{\sin\theta}>\dfrac{2k}{k-1}$

### Method 1: Shortcut, write everything in $t=\tan^2\theta$
1. $\tan3\theta=\dfrac{\tan\theta\,(3-\tan^2\theta)}{1-3\tan^2\theta}$, so $k=\dfrac{3-t}{1-3t}$ with $t>0$ (the ratio needs $\tan\theta\ne0$).
2. Solving for $t$: $t=\dfrac{3-k}{1-3k}>0$, which forces $k<\tfrac13$ or $k>3$. So (b) holds and (a) fails.
3. $\dfrac{\sin3\theta}{\sin\theta}=3-4\sin^2\theta=1+2\cos2\theta$ and $\cos2\theta=\dfrac{1-t}{1+t}=\dfrac{k+1}{2(k-1)}$.
4. So $\dfrac{\sin3\theta}{\sin\theta}=1+\dfrac{k+1}{k-1}=\dfrac{2k}{k-1}$: (c) holds and (d) fails. **Answer (b) and (c).**

### Check it by computer
```python
import math
for th in (0.2, 0.5, 0.9, 1.3):
    k = math.tan(3*th)/math.tan(th)
    print(round(k, 4), not (1/3 < k < 3), round(math.sin(3*th)/math.sin(th) - 2*k/(k-1), 12))  # True, 0.0
```

### Sources
- [List of trigonometric identities (Wikipedia)](https://en.wikipedia.org/wiki/List_of_trigonometric_identities#Triple-angle_formulae)
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
