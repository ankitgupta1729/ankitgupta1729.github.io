---
id: isi-2024-ugb
exam: isi-cmi
year: 2024
subject: Mathematics (B.Stat and B.Math)
title: ISI Admission Test 2024, B.Stat and B.Math, UGB (written paper)
paper: https://admission.isical.ac.in/PreviousQuestion/BStat-BMath-UGB-2024.pdf
source: official
status: unverified
key: ISI publishes the question paper but no solutions for UGB, so every proof and answer here is our own, checked line by line and, where a computer helps, in Python.
marking: 8 questions, 10 points each (80 in all), answered with full working in an answer booklet; 2 hours. UGB is the afternoon paper of the May 2024 admission test; B.Stat and B.Math candidates also sat UGA, the multiple-choice paper, in the morning.
notes: Questions are restated in our own words; open the official paper for the exact wording. The figures of Q3 and Q7 are redrawn here with the same labels. Each answer is a full argument: Method 1 is the shortest complete proof we would write in the hall; later methods give a second route or a computer check.
---

## Q1 | long | Real analysis · limits of sums and Riemann sums | - | m=10
Find, with proof, every real $t$ for which
$$\lim_{n\to\infty}\frac{1+2^{1/3}+3^{1/3}+\cdots+n^{1/3}}{n^t}=c$$
for some real number $c>0$, and find the matching value of $c$.

### Method 1: Shortcut, read the sum as a Riemann sum
1. Write $S_n=\sum_{k=1}^n k^{1/3}$. Pull out $n^{1/3}$ from each term: $S_n=n^{1/3}\sum_{k=1}^n\left(\tfrac kn\right)^{1/3}=n^{4/3}\cdot\dfrac1n\sum_{k=1}^n\left(\tfrac kn\right)^{1/3}$.
2. The last factor is a right-endpoint Riemann sum of $x^{1/3}$ on $[0,1]$ with $n$ equal pieces. The function is continuous there, so the sum tends to $\int_0^1x^{1/3}\,dx=\tfrac34$.
3. Hence $\dfrac{S_n}{n^{4/3}}\to\tfrac34$, and for any real $t$, $\dfrac{S_n}{n^t}=\dfrac{S_n}{n^{4/3}}\cdot n^{4/3-t}$.
4. If $t<\tfrac43$, the factor $n^{4/3-t}\to\infty$ and the ratio tends to $\infty$: no finite $c$. If $t>\tfrac43$, the factor tends to $0$ and the limit is $0$, which is not positive.
5. If $t=\tfrac43$, the limit is $\tfrac34>0$. **Answer: only $t=\tfrac43$ works, with $c=\tfrac34$.**

### Method 2: Squeeze the sum between two integrals
1. $x\mapsto x^{1/3}$ is increasing, so on $[k-1,k]$ it is at most $k^{1/3}$ and on $[k,k+1]$ it is at least $k^{1/3}$.
2. Integrating and adding over $k=1,\dots,n$: $\int_0^n x^{1/3}dx\le S_n\le\int_1^{n+1}x^{1/3}dx$, that is $\tfrac34n^{4/3}\le S_n\le\tfrac34\left((n+1)^{4/3}-1\right)$.
3. Divide by $n^{4/3}$: $\tfrac34\le\dfrac{S_n}{n^{4/3}}\le\tfrac34\left(1+\tfrac1n\right)^{4/3}$. The right side tends to $\tfrac34$, so the squeeze gives $S_n/n^{4/3}\to\tfrac34$.
4. Steps 3 to 5 of Method 1 then finish the problem: **$t=\tfrac43$, $c=\tfrac34$**, and no other $t$ gives a positive finite limit.

### Check it by computer
```python
for n in [10**2, 10**4, 10**6]:
    s = sum(k**(1/3) for k in range(1, n + 1))
    print(n, round(s / n**(4/3), 6))     # approaches 0.75
```

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Riemann sum](https://en.wikipedia.org/wiki/Riemann_sum)

## Q2 | long | Algebra · real roots and Rolle's theorem | - | m=10
For an integer $n\ge2$ let $Q_n(x)=1-x^n-(1-x)^n$. Prove that the only real roots of $Q_n(x)=0$ are $x=0$ and $x=1$.

### Method 1: Shortcut, Rolle's theorem and the single critical point
1. $Q_n(0)=1-0-1=0$ and $Q_n(1)=1-1-0=0$, so both are roots. We must show there are no others.
2. $Q_n'(x)=-nx^{n-1}+n(1-x)^{n-1}$, which is $0$ exactly when $x^{n-1}=(1-x)^{n-1}$.
3. If $n-1$ is odd, the map $u\mapsto u^{n-1}$ is one-to-one on $\mathbb R$, so $x=1-x$, $x=\tfrac12$. If $n-1$ is even, equal powers mean $|x|=|1-x|$, so $x=1-x$ or $x=-(1-x)$; the second says $0=-1$, impossible. Either way $Q_n'$ has exactly one real zero, $x=\tfrac12$.
4. Suppose $Q_n$ had a third real root $r\notin\{0,1\}$. Then $Q_n$ has three distinct real roots $a<b<c$. By Rolle's theorem $Q_n'$ vanishes somewhere in $(a,b)$ and again somewhere in $(b,c)$: two different zeros.
5. That contradicts step 3. So $0$ and $1$ are the only real roots. **Proved.**

### Method 2: Sign of $Q_n$ on each piece of the line
1. $Q_n(1-x)=Q_n(x)$ (swap the two powers), so the graph is symmetric about $x=\tfrac12$. It is enough to treat $0<x<1$ and $x>1$; the case $x<0$ is the mirror image of $x>1$.
2. For $0<x<1$: both $x$ and $1-x$ lie in $(0,1)$, so $x^n<x$ and $(1-x)^n<1-x$. Adding, $x^n+(1-x)^n<1$, so $Q_n(x)>0$.
3. For $x>1$ write $x=1+s$ with $s>0$. If $n$ is even, $x^n+(1-x)^n\ge(1+s)^n>1$. If $n$ is odd, $x^n+(1-x)^n=(1+s)^n-s^n=\sum_{j=0}^{n-1}\binom nj s^j\ge1+ns>1$.
4. So $Q_n(x)<0$ for $x>1$, and by symmetry for $x<0$. $Q_n$ is never $0$ off $\{0,1\}$. **Proved.**

### Check it by computer
```python
import numpy as np
for n in range(2, 13):
    coeffs = np.polynomial.polynomial.Polynomial([1]) - np.polynomial.polynomial.Polynomial([0, 1])**n \
             - np.polynomial.polynomial.Polynomial([1, -1])**n
    r = coeffs.roots()
    real = sorted(abs(float(round(z.real, 9))) for z in r if abs(z.imag) < 1e-9)
    print(n, real)                      # always [0.0, 1.0]
```

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Rolle's theorem](https://en.wikipedia.org/wiki/Rolle%27s_theorem)

## Q3 | long | Geometry · areas of triangles between squares | - | m=10 hint="The figure is redrawn in Method 1 with the paper's labels."
$ABCD$ is a quadrilateral whose four interior angles are all less than $\pi$ (it is convex). On each side a square is drawn outward: $ABEF$ on $AB$, $BCGH$ on $BC$, $CDIJ$ on $CD$ and $DAKL$ on $DA$, with $F$ and $K$ next to $A$, $E$ and $H$ next to $B$, $G$ and $J$ next to $C$, $I$ and $L$ next to $D$. The gaps between neighbouring squares are the shaded triangles $\Delta_1=\triangle AFK$, $\Delta_2=\triangle BEH$, $\Delta_3=\triangle CGJ$, $\Delta_4=\triangle DIL$ (we use $\Delta_i$ for their areas too). Prove that $\Delta_1-\Delta_2+\Delta_3-\Delta_4=0$.

### Method 1: Shortcut, each gap triangle has the area of a triangle inside $ABCD$
```figure The quadrilateral ABCD (shaded blue) with outward squares on its sides. Each gold triangle sits at one corner, between two squares; its two sides from that corner are copies of the two sides of ABCD that meet there.
<svg viewBox="0 0 560 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Convex quadrilateral ABCD with a square drawn outward on each side; at each corner of ABCD the gap between two neighbouring squares is a shaded triangle, labelled Delta 1 at A, Delta 2 at B, Delta 3 at C and Delta 4 at D">
<rect width="560" height="400" fill="#f7f8fe"/>
<polygon points="174.0,186.0 133.2,84.0 119.6,281.2" fill="#f3d9a4" stroke="#b7791f" stroke-width="1.5"/>
<polygon points="276.0,145.2 235.2,43.2 316.8,36.4" fill="#f3d9a4" stroke="#b7791f" stroke-width="1.5"/>
<polygon points="384.8,186.0 425.6,77.2 439.2,301.6" fill="#f3d9a4" stroke="#b7791f" stroke-width="1.5"/>
<polygon points="269.2,240.4 323.6,356.0 214.8,335.6" fill="#f3d9a4" stroke="#b7791f" stroke-width="1.5"/>
<polygon points="174.0,186.0 276.0,145.2 235.2,43.2 133.2,84.0" fill="none" stroke="#2a3bd1" stroke-width="2"/>
<polygon points="276.0,145.2 384.8,186.0 425.6,77.2 316.8,36.4" fill="none" stroke="#2a3bd1" stroke-width="2"/>
<polygon points="384.8,186.0 269.2,240.4 323.6,356.0 439.2,301.6" fill="none" stroke="#2a3bd1" stroke-width="2"/>
<polygon points="269.2,240.4 174.0,186.0 119.6,281.2 214.8,335.6" fill="none" stroke="#2a3bd1" stroke-width="2"/>
<polygon points="174.0,186.0 276.0,145.2 384.8,186.0 269.2,240.4" fill="#dfe3fb" stroke="#1b2160" stroke-width="2.5"/>
<text x="190.0" y="191.5" font-size="15" font-family="sans-serif" fill="#1b2160" text-anchor="middle">A</text>
<text x="276.0" y="166.2" font-size="15" font-family="sans-serif" fill="#1b2160" text-anchor="middle">B</text>
<text x="368.8" y="191.5" font-size="15" font-family="sans-serif" fill="#1b2160" text-anchor="middle">C</text>
<text x="271.3" y="229.5" font-size="15" font-family="sans-serif" fill="#1b2160" text-anchor="middle">D</text>
<text x="230.9" y="32.8" font-size="15" font-family="sans-serif" fill="#1b2160" text-anchor="middle">E</text>
<text x="120.3" y="79.5" font-size="15" font-family="sans-serif" fill="#1b2160" text-anchor="middle">F</text>
<text x="438.4" y="72.6" font-size="15" font-family="sans-serif" fill="#1b2160" text-anchor="middle">G</text>
<text x="320.9" y="25.9" font-size="15" font-family="sans-serif" fill="#1b2160" text-anchor="middle">H</text>
<text x="328.0" y="376.4" font-size="15" font-family="sans-serif" fill="#1b2160" text-anchor="middle">I</text>
<text x="452.4" y="315.7" font-size="15" font-family="sans-serif" fill="#1b2160" text-anchor="middle">J</text>
<text x="105.8" y="294.3" font-size="15" font-family="sans-serif" fill="#1b2160" text-anchor="middle">K</text>
<text x="208.6" y="355.4" font-size="15" font-family="sans-serif" fill="#1b2160" text-anchor="middle">L</text>
<text x="142.3" y="188.7" font-size="14" font-family="sans-serif" fill="#e8553a" text-anchor="middle">Δ1</text>
<text x="276.0" y="79.9" font-size="14" font-family="sans-serif" fill="#e8553a" text-anchor="middle">Δ2</text>
<text x="416.5" y="193.3" font-size="14" font-family="sans-serif" fill="#e8553a" text-anchor="middle">Δ3</text>
<text x="269.2" y="315.7" font-size="14" font-family="sans-serif" fill="#e8553a" text-anchor="middle">Δ4</text>
</svg>
```
1. Look at corner $A$. The full turn around $A$ is $2\pi$; it is made of the square's right angle $\angle FAB=\tfrac\pi2$, the quadrilateral's angle $\angle BAD=A$, the other square's right angle $\angle DAK=\tfrac\pi2$, and the gap angle $\angle KAF$. So $\angle KAF=\pi-A$. (Convexity, $A<\pi$, makes this angle positive, so the gap really is a triangle.)
2. The gap triangle has $AF=AB$ and $AK=AD$ (sides of the squares). Its area is $\Delta_1=\tfrac12\,AB\cdot AD\,\sin(\pi-A)=\tfrac12\,AB\cdot AD\,\sin A$, which is exactly the area of $\triangle ABD$.
3. The same argument at the other corners: $\Delta_2=[\triangle ABC]$ (sides $BA$, $BC$, angle $B$), $\Delta_3=[\triangle BCD]$ (sides $CB$, $CD$, angle $C$), $\Delta_4=[\triangle CDA]$ (sides $DC$, $DA$, angle $D$).
4. In a convex quadrilateral each diagonal splits it into two triangles. Diagonal $BD$: $\Delta_1+\Delta_3=[ABD]+[BCD]=[ABCD]$. Diagonal $AC$: $\Delta_2+\Delta_4=[ABC]+[CDA]=[ABCD]$.
5. Subtract: $\Delta_1+\Delta_3-\Delta_2-\Delta_4=0$, which is the claim. **Proved.**

### Method 2: Vectors and the cross product
1. Label $ABCD$ counter-clockwise and put $A$ at the origin, with $\mathbf b=\vec{AB}=(b_1,b_2)$ and $\mathbf d=\vec{AD}=(d_1,d_2)$. The area of a triangle with sides $\mathbf u,\mathbf v$ from one corner is $\tfrac12|u_1v_2-u_2v_1|$.
2. The outward square on $AB$ lies to the right of the direction $A\to B$, so $\vec{AF}$ is $\mathbf b$ turned a quarter turn clockwise: $(b_2,-b_1)$. The square on $DA$ lies to the right of $D\to A$, so $\vec{AK}$ is $\vec{DA}=-\mathbf d$ turned clockwise, which is $\mathbf d$ turned anticlockwise: $(-d_2,d_1)$.
3. Then $\vec{AF}\times\vec{AK}=b_2d_1-(-b_1)(-d_2)=-(b_1d_2-b_2d_1)$, so $\Delta_1=\tfrac12|b_1d_2-b_2d_1|=[\triangle ABD]$, as in Method 1, with no angles at all.
4. The same computation at $B$, $C$, $D$ gives the other three equalities; steps 4 and 5 of Method 1 finish the proof.

### Check it by computer
```python
import random
def cross(u, v): return u[0]*v[1] - u[1]*v[0]
def sub(p, q): return (p[0]-q[0], p[1]-q[1])
def tri(p, q, r): return abs(cross(sub(q, p), sub(r, p))) / 2
random.seed(1)
worst, tested = 0, 0
for _ in range(1000):
    # a random convex quadrilateral: four points on a circle, taken in order
    import math
    angs = sorted(random.uniform(0, 2*math.pi) for _ in range(4))
    P = [(random.uniform(1, 3)*math.cos(a), random.uniform(1, 3)*math.sin(a)) for a in angs]
    # keep only convex ones (all turns the same sign)
    turns = [cross(sub(P[(i+1)%4], P[i]), sub(P[(i+2)%4], P[(i+1)%4])) for i in range(4)]
    if not (all(t > 0 for t in turns)): continue
    A, B, C, D = P
    out = lambda v: (v[1], -v[0])          # outward quarter turn for a counter-clockwise polygon
    def square(p, q):
        n = out(sub(q, p)); return (p[0]+n[0], p[1]+n[1]), (q[0]+n[0], q[1]+n[1])
    F, E = square(A, B); H, G = square(B, C); J, I = square(C, D); L, K = square(D, A)
    s = tri(A, F, K) - tri(B, E, H) + tri(C, G, J) - tri(D, I, L)
    worst, tested = max(worst, abs(s)), tested + 1
print(tested, worst < 1e-9)                # several hundred convex cases, True
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Area of a triangle (two sides and the included angle)](https://en.wikipedia.org/wiki/Triangle#Using_trigonometry)

## Q4 | long | Real analysis · differentiability and sin(1/x) | - | m=10
$f:\mathbb R\to\mathbb R$ is differentiable at $0$. Define $g(x)=f(x)\sin(1/x)$ for $x\ne0$ and $g(0)=0$. Suppose $g$ is also differentiable at $0$. Prove that $g'(0)=f'(0)=f(0)=g(0)=0$.

### Method 1: Shortcut, test along the points where $\sin(1/x)$ is $0$ and where it is $1$
1. $g(0)=0$ by definition. Let $a_n=\dfrac1{2\pi n}$ (there $\sin(1/a_n)=0$) and $b_n=\dfrac1{2\pi n+\pi/2}$ (there $\sin(1/b_n)=1$). Both sequences tend to $0$ through nonzero values.
2. **$f(0)=0$.** $g$ is differentiable, hence continuous, at $0$, so $g(b_n)\to g(0)=0$. But $g(b_n)=f(b_n)$, and $f$ is continuous at $0$ (it is differentiable there), so $g(b_n)\to f(0)$. Hence $f(0)=0$.
3. **$g'(0)=0$.** $g'(0)=\lim_{x\to0}\dfrac{g(x)-g(0)}{x}$ exists, so it equals the limit along $a_n$: $\dfrac{g(a_n)}{a_n}=\dfrac{f(a_n)\cdot0}{a_n}=0$. So $g'(0)=0$.
4. **$f'(0)=0$.** Along $b_n$: $\dfrac{g(b_n)}{b_n}=\dfrac{f(b_n)}{b_n}=\dfrac{f(b_n)-f(0)}{b_n-0}$ (using $f(0)=0$). The left side tends to $g'(0)=0$ and the right side tends to $f'(0)$. So $f'(0)=0$.
5. Together: $g'(0)=f'(0)=f(0)=g(0)=0$. **Proved.**

### Method 2: Why the hypotheses are needed, and a function that fits
1. Without $g$ being differentiable the claim fails: $f(x)=1$ is differentiable, but $g(x)=\sin(1/x)$ is not even continuous at $0$.
2. The conclusion is consistent: $f(x)=x^2$ gives $g(x)=x^2\sin(1/x)$, which is differentiable at $0$ with $g'(0)=\lim x\sin(1/x)=0$, and indeed $f(0)=f'(0)=0$.
3. And $f(x)=x$ shows the conclusion bites: $f(0)=0$ but $f'(0)=1\ne0$, so by the result $g(x)=x\sin(1/x)$ cannot be differentiable at $0$; indeed $g(x)/x=\sin(1/x)$ has no limit.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Sequential criterion for limits](https://en.wikipedia.org/wiki/Limit_of_a_function#In_terms_of_sequences)

## Q5 | long | Algebra · multiplicity of roots and the logarithmic derivative | - | m=10
$P(x)$ is a (nonzero) polynomial with real coefficients, and $\alpha_1,\dots,\alpha_k$ are its distinct real roots. Prove that for each $i=1,\dots,k$,
$$\lim_{x\to\alpha_i}\frac{(x-\alpha_i)\,P'(x)}{P(x)}=r_i$$
for some positive integer $r_i$.

### Method 1: Shortcut, factor out the root as often as it divides
1. Fix $i$ and write $\alpha=\alpha_i$. Since $P(\alpha)=0$ and $P\ne0$, there is a largest integer $r\ge1$ with $(x-\alpha)^r$ dividing $P$ (the multiplicity of $\alpha$). So $P(x)=(x-\alpha)^rR(x)$ with $R$ a polynomial and $R(\alpha)\ne0$.
2. $R$ is continuous and $R(\alpha)\ne0$, so $R(x)\ne0$ for all $x$ near $\alpha$. Hence $P(x)\ne0$ for $x$ near $\alpha$, $x\ne\alpha$, and the fraction is defined there.
3. Product rule: $P'(x)=r(x-\alpha)^{r-1}R(x)+(x-\alpha)^rR'(x)$.
4. So for $x$ near $\alpha$, $x\ne\alpha$: $\dfrac{(x-\alpha)P'(x)}{P(x)}=\dfrac{r(x-\alpha)^rR(x)+(x-\alpha)^{r+1}R'(x)}{(x-\alpha)^rR(x)}=r+(x-\alpha)\dfrac{R'(x)}{R(x)}$.
5. As $x\to\alpha$, $R'(x)/R(x)\to R'(\alpha)/R(\alpha)$, a finite number, and $(x-\alpha)\to0$. The limit is $r$. **Proved, with $r_i$ the multiplicity of $\alpha_i$ as a root of $P$.**

### Method 2: Sum over all complex roots
1. Over $\mathbb C$, $P(x)=a\prod_j(x-z_j)^{m_j}$ with distinct roots $z_j$ and multiplicities $m_j\ge1$. Taking the logarithmic derivative (valid wherever $P(x)\ne0$): $\dfrac{P'(x)}{P(x)}=\sum_j\dfrac{m_j}{x-z_j}$.
2. Multiply by $x-\alpha_i$; say $z_1=\alpha_i$. Then $\dfrac{(x-\alpha_i)P'(x)}{P(x)}=m_1+\sum_{j\ne1}m_j\dfrac{x-\alpha_i}{x-z_j}$.
3. For $j\ne1$, $z_j\ne\alpha_i$, so each fraction tends to $0/(\alpha_i-z_j)=0$. The limit is $m_1$, the multiplicity, again a positive integer.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
P = (x - 2)**3 * (x + 1) * (x**2 + 1) * (x - 5)**2
for a in [2, -1, 5]:
    print(a, sp.limit((x - a) * sp.diff(P, x) / P, x, a))   # 3, 1, 2: the multiplicities
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Multiplicity of a root](https://en.wikipedia.org/wiki/Multiplicity_(mathematics)#Multiplicity_of_a_root_of_a_polynomial)
- [Logarithmic derivative](https://en.wikipedia.org/wiki/Logarithmic_derivative)

## Q6 | long | Algebra · optimising under a sum constraint | - | m=10
$x_1,\dots,x_{2024}$ are non-negative reals with $x_1+x_2+\cdots+x_{2024}=1$. Find, with proof, the smallest and largest possible values of
$$E=\sum_{i=1}^{1012}x_i+\sum_{i=1013}^{2024}x_i^2.$$

### Method 1: Shortcut, $x^2\le x$ for the maximum, Cauchy–Schwarz for the minimum
1. **Maximum.** Every $x_i$ lies in $[0,1]$ (they are non-negative and add to $1$), so $x_i^2\le x_i$. Hence $E\le\sum_{i=1}^{2024}x_i=1$. Equality holds, for example, at $x_1=1$ and all others $0$. **Maximum $=1$.**
2. **Minimum.** Let $a=x_1+\cdots+x_{1012}$, so the last $1012$ numbers add to $1-a$, with $0\le a\le1$.
3. By Cauchy–Schwarz (or QM–AM), $\sum_{i=1013}^{2024}x_i^2\ge\dfrac{(1-a)^2}{1012}$, with equality when those $1012$ numbers are equal.
4. So $E\ge a+\dfrac{(1-a)^2}{1012}$. And $a+\dfrac{(1-a)^2}{1012}-\dfrac1{1012}=\dfrac{1012a+a^2-2a}{1012}=\dfrac{a(1010+a)}{1012}\ge0$.
5. Hence $E\ge\dfrac1{1012}$, with equality when $a=0$ and $x_{1013}=\cdots=x_{2024}=\dfrac1{1012}$. **Minimum $=\dfrac1{1012}$.**

### Method 2: The intuition behind both extremes
1. A linear term costs exactly what you put in it; a squared term $x_j^2$ costs much less while $x_j$ is small (its slope $2x_j$ is below $1$ when $x_j<\tfrac12$). So to make $E$ small, move everything into the squared half and keep each share small.
2. With all the total in the squared half, $E=\sum x_j^2$ over $1012$ numbers adding to $1$, least when they are equal: $1012\cdot\tfrac1{1012^2}=\tfrac1{1012}$. Method 1 turns this picture into a proof.
3. For the maximum, $x_j^2\le x_j$ with equality only at $x_j=0$ or $1$. So $E=1$ needs each squared variable to be $0$ or $1$: either the whole total sits in one squared variable, or all of it is in the linear half. Both give $E=1$.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
lo, hi = 10.0, 0.0
for _ in range(20000):
    x = rng.dirichlet(rng.choice([0.05, 1, 20]) * np.ones(2024))
    E = x[:1012].sum() + (x[1012:]**2).sum()
    lo, hi = min(lo, E), max(hi, E)
x = np.r_[np.zeros(1012), np.full(1012, 1/1012)]
print(round(lo, 6), round(hi, 6), x[:1012].sum() + (x[1012:]**2).sum(), 1/1012)
# random points stay inside [1/1012, 1]; the extreme point gives exactly 1/1012
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Cauchy–Schwarz inequality](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Schwarz_inequality)

## Q7 | long | Calculus · related rates and volumes of revolution | - | m=10 hint="The figure is redrawn in Method 1; give the time in seconds."
A container is made by revolving the part of the parabola $x=1+y^2$ between $y=-1$ and $y=1$ about the $y$-axis (the paper's figure shows radius $2$ cm at the top and at the bottom; lengths are in cm). It starts empty, and water is poured in at a constant $1\ \text{cm}^3/\text{s}$. Let $h(t)$ be the height of the water at time $t$. Find the time $t$ at which $h'(t)$ is largest.

### Method 1: Shortcut, the level rises fastest at the narrowest cross-section
```figure Side view of the container: an hourglass of radius 2 cm at the top and bottom and 1 cm at the waist. The water (blue) rises fastest where the surface is smallest, which is at the waist.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side view of an hourglass-shaped container from revolving x equals 1 plus y squared about the y-axis between y equals minus 1 and 1: radius 2 cm at the top and bottom, 1 cm at the waist, with water filled to height h from the bottom">
<rect width="560" height="300" fill="#f7f8fe"/>
<polygon points="190.2,178.0 190.2,178.0 187.2,182.0 183.8,186.0 180.0,190.0 175.8,194.0 171.2,198.0 166.2,202.0 160.8,206.0 155.0,210.0 148.8,214.0 142.2,218.0 135.2,222.0 127.8,226.0 120.0,230.0 440.0,230.0 432.2,226.0 424.8,222.0 417.8,218.0 411.2,214.0 405.0,210.0 399.2,206.0 393.8,202.0 388.8,198.0 384.2,194.0 380.0,190.0 376.2,186.0 372.8,182.0 369.8,178.0 369.8,178.0" fill="#bcd3f5" stroke="none"/>
<polyline points="440.0,230.0 432.2,226.0 424.8,222.0 417.8,218.0 411.2,214.0 405.0,210.0 399.2,206.0 393.8,202.0 388.8,198.0 384.2,194.0 380.0,190.0 376.2,186.0 372.8,182.0 369.8,178.0 367.2,174.0 365.0,170.0 363.2,166.0 361.8,162.0 360.8,158.0 360.2,154.0 360.0,150.0 360.2,146.0 360.8,142.0 361.8,138.0 363.2,134.0 365.0,130.0 367.2,126.0 369.8,122.0 372.8,118.0 376.2,114.0 380.0,110.0 384.2,106.0 388.8,102.0 393.8,98.0 399.2,94.0 405.0,90.0 411.2,86.0 417.8,82.0 424.8,78.0 432.2,74.0 440.0,70.0" fill="none" stroke="#1b2160" stroke-width="2.5"/>
<polyline points="120.0,230.0 127.8,226.0 135.2,222.0 142.2,218.0 148.8,214.0 155.0,210.0 160.8,206.0 166.2,202.0 171.2,198.0 175.8,194.0 180.0,190.0 183.8,186.0 187.2,182.0 190.2,178.0 192.8,174.0 195.0,170.0 196.8,166.0 198.2,162.0 199.2,158.0 199.8,154.0 200.0,150.0 199.8,146.0 199.2,142.0 198.2,138.0 196.8,134.0 195.0,130.0 192.8,126.0 190.2,122.0 187.2,118.0 183.8,114.0 180.0,110.0 175.8,106.0 171.2,102.0 166.2,98.0 160.8,94.0 155.0,90.0 148.8,86.0 142.2,82.0 135.2,78.0 127.8,74.0 120.0,70.0" fill="none" stroke="#1b2160" stroke-width="2.5"/>
<line x1="120" y1="230" x2="440" y2="230" stroke="#1b2160" stroke-width="2.5"/>
<line x1="120" y1="70" x2="440" y2="70" stroke="#1b2160" stroke-width="1.5" stroke-dasharray="5 4"/>
<line x1="190.2" y1="178.0" x2="369.8" y2="178.0" stroke="#2a3bd1" stroke-width="2"/>
<line x1="280" y1="20" x2="280" y2="250" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 4"/>
<line x1="70" y1="150" x2="490" y2="150" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 4"/>
<text x="286" y="32" font-size="14" font-family="sans-serif" fill="#64748b">y</text>
<text x="494" y="155" font-size="14" font-family="sans-serif" fill="#64748b">x</text>
<line x1="280" y1="58" x2="440" y2="58" stroke="#e8553a" stroke-width="1.5"/>
<text x="360" y="52" font-size="14" font-family="sans-serif" fill="#e8553a" text-anchor="middle">radius 2 (y = 1)</text>
<line x1="280" y1="142" x2="360" y2="142" stroke="#e8553a" stroke-width="1.5"/>
<text x="320.0" y="136" font-size="14" font-family="sans-serif" fill="#e8553a" text-anchor="middle">waist 1</text>
<text x="448" y="235" font-size="14" font-family="sans-serif" fill="#1b2160">bottom, y = −1</text>
<line x1="90" y1="230" x2="90" y2="178.0" stroke="#15803d" stroke-width="2"/>
<text x="82" y="209.0" font-size="15" font-family="sans-serif" fill="#15803d" text-anchor="end">h</text>
<text x="418.0" y="100.4" font-size="14" font-family="sans-serif" fill="#1b2160">x = 1 + y²</text>
</svg>
```
1. Put the bottom at $y=-1$. When the water has height $h$ ($0\le h\le2$), its surface is at $y=h-1$, a disc of radius $1+y^2$.
2. The volume of water is $V(h)=\displaystyle\int_{-1}^{h-1}\pi\left(1+y^2\right)^2dy$, so $\dfrac{dV}{dh}=\pi\left(1+(h-1)^2\right)^2$, the area of the surface.
3. $V$ grows at $1\ \text{cm}^3/\text{s}$, so $1=\dfrac{dV}{dt}=\dfrac{dV}{dh}\,h'(t)$ and $h'(t)=\dfrac1{\pi\left(1+(h-1)^2\right)^2}$.
4. This is largest when $(h-1)^2$ is smallest, at $h=1$: the waist, where $h'=1/\pi$ cm/s. As $h$ increases with $t$, this happens at exactly one moment.
5. That moment is when the volume poured equals the volume below the waist: $t=V(1)=\pi\displaystyle\int_{-1}^{0}\left(1+2y^2+y^4\right)dy=\pi\left(1+\tfrac23+\tfrac15\right)=\dfrac{28\pi}{15}$.
6. **Answer: $t=\dfrac{28\pi}{15}$ seconds, about $5.86$ s** (half the full volume, $\tfrac{56\pi}{15}$ cm$^3$, by symmetry).

### Method 2: Differentiate $h'(t)$ directly
1. From step 3, $h'=\dfrac1{\pi(1+u^2)^2}$ with $u=h-1$. Differentiate in $t$: $h''=-\dfrac{4u}{\pi(1+u^2)^3}\,h'$.
2. As $h'>0$, the sign of $h''$ is the sign of $-u$: positive while $u<0$ (below the waist) and negative once $u>0$. So $h'$ increases, then decreases, with its maximum when $u=0$, $h=1$.
3. The time to reach $h=1$ is the volume below the waist divided by the rate $1$: $\dfrac{28\pi}{15}$ s, as before.

### Check it by computer
```python
import sympy as sp
y, h = sp.symbols('y h', real=True)
V = sp.integrate(sp.pi*(1 + y**2)**2, (y, -1, h - 1))
hdot = 1 / sp.diff(V, h)                       # dh/dt when dV/dt = 1
crit = sp.solve(sp.diff(hdot, h), h)
print(crit, sp.simplify(V.subs(h, 1)), float(V.subs(h, 1)))   # [1] 28*pi/15 5.86...
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Related rates](https://en.wikipedia.org/wiki/Related_rates)
- [Disc integration](https://en.wikipedia.org/wiki/Disc_integration)

## Q8 | long | Combinatorics · round-robin tournaments | - | m=10
In a tournament of $N$ teams, every pair of teams plays exactly once; a win gives $1$ point and a loss $0$ (there are no draws). The final points, in decreasing order, are $x_1\ge x_2\ge\cdots\ge x_N$. Prove that for every $1\le k\le N$,
$$\frac{N-k}{2}\le x_k\le N-\frac{k+1}{2}.$$

### Method 1: Shortcut, count the points a group of teams must win or can at most win
1. **Lower bound.** Look at the $N-k+1$ teams ranked $k,k+1,\dots,N$. Among themselves they play $\binom{N-k+1}2$ games, and each such game gives its point to one of them. So $x_k+x_{k+1}+\cdots+x_N\ge\binom{N-k+1}2=\dfrac{(N-k+1)(N-k)}2$.
2. $x_k$ is the largest of these $N-k+1$ numbers, so $(N-k+1)\,x_k\ge x_k+\cdots+x_N\ge\dfrac{(N-k+1)(N-k)}2$. Divide by $N-k+1>0$: $x_k\ge\dfrac{N-k}2$.
3. **Upper bound.** Look at the top $k$ teams. Their points come from games among themselves, $\binom k2$ points in total, and from games against the other $N-k$ teams, at most $k(N-k)$ points. So $x_1+\cdots+x_k\le\dfrac{k(k-1)}2+k(N-k)$.
4. $x_k$ is the smallest of these $k$ numbers, so $k\,x_k\le x_1+\cdots+x_k\le\dfrac{k(k-1)}2+k(N-k)$. Divide by $k$: $x_k\le\dfrac{k-1}2+N-k=N-\dfrac{k+1}2$. **Proved.**

### Method 2: The bounds are the best possible
1. In a "regular" tournament with $N$ odd, every team wins exactly $\tfrac{N-1}2$ games (arrange the teams on a circle and let each beat the next $\tfrac{N-1}2$ teams clockwise). Then $x_1=\tfrac{N-1}2$ meets the lower bound for $k=1$, and $x_N=\tfrac{N-1}2=N-\tfrac{N+1}2$ meets the upper bound for $k=N$.
2. In the "transitive" tournament where the better-ranked team always wins, $x_k=N-k$, which lies inside the bounds for every $k$. So neither bound can be improved in general, and the counting argument above is the whole story.

### Check it by computer
```python
import random, itertools
random.seed(2)
ok = True
for _ in range(3000):
    N = random.randint(2, 12)
    pts = [0]*N
    for i, j in itertools.combinations(range(N), 2):
        pts[i if random.random() < random.choice([0.5, 0.9]) else j] += 1
    x = sorted(pts, reverse=True)
    ok &= all((N - k)/2 <= x[k-1] <= N - (k + 1)/2 for k in range(1, N + 1))
print(ok)                                   # True
```

### Sources
- [Lesson: Games and tournaments](/lessons/games-and-tournaments)
- [Tournament (graph theory)](https://en.wikipedia.org/wiki/Tournament_(graph_theory))
- [Landau's theorem on score sequences](https://en.wikipedia.org/wiki/Tournament_(graph_theory)#Score_sequences_and_score_sets)
