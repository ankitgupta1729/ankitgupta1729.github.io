---
id: isi-2025-ugb
exam: isi-cmi
year: 2025
subject: Mathematics (B.Stat and B.Math)
title: ISI Admission Test 2025, B.Stat and B.Math, UGB (written paper)
paper: https://admission.isical.ac.in/PreviousQuestion/BStat-BMath-UGB-2026.pdf
source: official
status: unverified
key: ISI publishes the question paper but no solutions for UGB, so every proof here is our own, checked line by line and, where a computer helps, in Python.
marking: 8 questions, 10 points each (80 in all), answered with full working in an answer booklet; 2 hours. UGB was the afternoon paper of 11 May 2025; B.Stat and B.Math candidates also sat UGA, the multiple-choice paper, in the morning.
notes: Questions are restated in our own words; open the official paper for the exact wording and the figure of Q7, which is redrawn here. As of December 2026 ISI's admission site lists this paper under the file name BStat-BMath-UGB-2026.pdf, but its questions are the 2025 paper (they were published as the 2025 UGB on 11 May 2025, and Q4's hint is about 2025). Each answer is a full proof: Method 1 is the shortest complete argument we would write in the hall; later methods give a second route or a computer check.
---

## Q1 | long | Real analysis · fixed points and the mean value theorem | - | m=10
$f:\mathbb R\to\mathbb R$ is differentiable and $|f'(x)|<\tfrac12$ at every real $x$. Prove that $f(x_0)=x_0$ for some real $x_0$.

### Method 1: Shortcut, $f(x)-x$ falls steadily, so it must cross zero
1. Let $h(x)=f(x)-x$. We want a zero of $h$. It is differentiable (so continuous), and $h'(x)=f'(x)-1<\tfrac12-1=-\tfrac12$ everywhere.
2. Mean value theorem between $0$ and any $t>0$: $h(t)=h(0)+h'(\xi)\,t$ for some $\xi\in(0,t)$, so $h(t)<h(0)-\tfrac t2$.
3. Between any $t<0$ and $0$: $h(0)-h(t)=h'(\xi)(0-t)=h'(\xi)\,|t|<-\tfrac{|t|}2$, so $h(t)>h(0)+\tfrac{|t|}2$.
4. Choose $R=2|h(0)|+2$. Step 2 gives $h(R)<h(0)-|h(0)|-1\le-1<0$; step 3 gives $h(-R)>h(0)+|h(0)|+1\ge1>0$.
5. $h$ is continuous on $[-R,R]$, positive at the left end and negative at the right end. By the intermediate value theorem $h(x_0)=0$ for some $x_0\in(-R,R)$, that is, $f(x_0)=x_0$. **Proved.**
6. As $h'<0$, $h$ is strictly decreasing, so this fixed point is in fact the only one.

### Method 2: Follow the orbit $x,\ f(x),\ f(f(x)),\dots$
1. By the mean value theorem, $|f(u)-f(v)|=|f'(\xi)|\,|u-v|\le\tfrac12|u-v|$ for all $u,v$: $f$ at least halves distances.
2. Start at $x_0'=0$ and put $x_{n+1}=f(x_n)$. Then $|x_{n+1}-x_n|\le\tfrac12|x_n-x_{n-1}|\le\dots\le2^{-n}|x_1-x_0'|$.
3. For $m>n$, the triangle inequality and the geometric series give $|x_m-x_n|\le\left(2^{-n}+2^{-n-1}+\cdots\right)|x_1-x_0'|=2^{1-n}|x_1-x_0'|$, which tends to $0$. So $(x_n)$ is Cauchy and has a limit $L$.
4. $f$ is continuous, so $L=\lim x_{n+1}=\lim f(x_n)=f(L)$. **Proved.** (This is the Banach contraction principle in one variable.)

### Method 3: Why "less than $\tfrac12$" and not just "less than $1$"
1. The bound must stay away from $1$. The function $f(x)=x+\dfrac{1}{1+e^{x}}$ has $f'(x)=1-\dfrac{e^x}{(1+e^x)^2}$, which lies in $[\tfrac34,1)$, so $|f'|<1$ everywhere.
2. But $f(x)-x=\dfrac1{1+e^x}>0$ for every $x$: no fixed point. Here $h'=f'-1$ tends to $0$ at both ends, so $h$ can level off above $0$. Any fixed bound $k<1$ on $|f'|$ (here $k=\tfrac12$) stops this.

### Check it by computer
```python
import math
f = lambda x: 0.25*math.sin(x) + 0.2*math.cos(x) + 5        # |f'| <= 0.25 + 0.2 < 1/2
x = 0.0
for _ in range(60):
    x = f(x)
print(round(x, 10), round(f(x) - x, 12))                     # the orbit settles on a fixed point
```

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Banach fixed-point theorem](https://en.wikipedia.org/wiki/Banach_fixed-point_theorem)
- [Intermediate value theorem](https://en.wikipedia.org/wiki/Intermediate_value_theorem)

## Q2 | long | Trigonometry · identities in a triangle | - | m=10
The angles $A,B,C$ of a triangle satisfy
$$\sin^2A+\sin^2B+\sin^2C=2\left(\cos^2A+\cos^2B+\cos^2C\right).$$
Prove that the triangle has a right angle.

### Method 1: Shortcut, turn the condition into $\cos A\cos B\cos C=0$
1. Put $T=\cos^2A+\cos^2B+\cos^2C$. Using $\sin^2=1-\cos^2$, the left side is $3-T$, so the condition is $3-T=2T$, that is $T=1$.
2. Claim: in any triangle $T=1-2\cos A\cos B\cos C$. Since $C=\pi-(A+B)$, $\cos C=-\cos(A+B)=\sin A\sin B-\cos A\cos B$.
3. Then $\cos^2C+2\cos A\cos B\cos C=\cos C\left(\cos C+2\cos A\cos B\right)=\left(\sin A\sin B-\cos A\cos B\right)\left(\sin A\sin B+\cos A\cos B\right)$.
4. That is a difference of squares: $\sin^2A\sin^2B-\cos^2A\cos^2B=(1-\cos^2A)(1-\cos^2B)-\cos^2A\cos^2B=1-\cos^2A-\cos^2B$.
5. Rearranged, $\cos^2A+\cos^2B+\cos^2C=1-2\cos A\cos B\cos C$, the claim.
6. With $T=1$ we get $\cos A\cos B\cos C=0$, so some cosine is $0$. Each angle lies strictly between $0$ and $\pi$, where the cosine vanishes only at $\tfrac\pi2$. So one angle is a right angle. **Proved.**

### Method 2: The sum of squared sines sorts triangles by type
1. From Method 1, $\sin^2A+\sin^2B+\sin^2C=3-T=2+2\cos A\cos B\cos C$, and the condition says this sum equals $2$.
2. A triangle has at most one angle that is $\ge\tfrac\pi2$. If all angles are acute, all three cosines are positive and the sum is more than $2$. If one angle is obtuse, exactly one cosine is negative and the sum is less than $2$.
3. So the sum is exactly $2$ only for right triangles. **Proved.** The converse holds as well: a right angle makes the product $0$ and the condition true.

### Check it by computer
```python
import sympy as sp
A, B = sp.symbols('A B')
C = sp.pi - A - B
T = sp.cos(A)**2 + sp.cos(B)**2 + sp.cos(C)**2
print(sp.simplify(sp.expand_trig(T - (1 - 2*sp.cos(A)*sp.cos(B)*sp.cos(C)))))   # 0: the identity holds
S = lambda a, b: sum(sp.sin(t)**2 - 2*sp.cos(t)**2 for t in (a, b, sp.pi - a - b))
print(sp.N(S(sp.pi/2, 0.4), 12), sp.N(S(1.0, 1.1), 6), sp.N(S(2.0, 0.5), 6))  # 0 for right, >0 acute, <0 obtuse
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [List of trigonometric identities](https://en.wikipedia.org/wiki/List_of_trigonometric_identities)

## Q3 | long | Real analysis · differential inequalities | - | m=10
$f:[0,1]\to\mathbb R$ is differentiable with $f(0)=0$, and $|f'(x)|\le f(x)$ for all $x\in[0,1]$. Prove that $f$ is identically $0$ on $[0,1]$.

### Method 1: Shortcut, the integrating factor $e^{-x}$
1. The hypothesis gives $f(x)\ge|f'(x)|\ge0$, so $f\ge0$ on $[0,1]$.
2. Let $g(x)=e^{-x}f(x)$. Then $g'(x)=e^{-x}\left(f'(x)-f(x)\right)\le e^{-x}\left(|f'(x)|-f(x)\right)\le0$.
3. A function with $g'\le0$ on an interval never increases (mean value theorem), so $g(x)\le g(0)=0$ for all $x$.
4. As $e^{-x}>0$, this says $f(x)\le0$. Together with step 1, $f(x)=0$ for every $x\in[0,1]$. **Proved.**

### Method 2: Squeeze with powers of $x$
1. $f$ is continuous on $[0,1]$, so it has a maximum $M\ge0$ there.
2. Claim: $f(x)\le M x^n$ for every $n\ge0$ and every $x\in[0,1]$. For $n=0$ this is the definition of $M$.
3. Induction step: assume the claim for $n$ and fix $x\in(0,1]$. By the mean value theorem $f(x)=f(x)-f(0)=f'(\xi)\,x$ for some $\xi\in(0,x)$.
4. Now $f'(\xi)\le|f'(\xi)|\le f(\xi)\le M\xi^n\le Mx^n$, so $f(x)\le Mx^n\cdot x=Mx^{n+1}$. (At $x=0$ the claim is just $f(0)=0$.) The claim holds for all $n$.
5. For $0\le x<1$, $Mx^n\to0$ as $n\to\infty$, so $0\le f(x)\le0$ and $f(x)=0$. At $x=1$, continuity gives $f(1)=\lim_{x\to1^-}f(x)=0$. **Proved.**
6. Both methods are the simplest case of Grönwall's inequality: a quantity that starts at $0$ and grows at most as fast as itself stays at $0$. Without $f(0)=0$ the result fails: $f(x)=e^x$ satisfies $|f'|\le f$.

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Lesson: Differential equations](/lessons/differential-equations)
- [Grönwall's inequality](https://en.wikipedia.org/wiki/Gr%C3%B6nwall%27s_inequality)

## Q4 | long | Number theory · roots of unity and periodic points | - | m=10
On the unit circle $S^1=\{z\in\mathbb C:|z|=1\}$ let $f(z)=z^2$, with $f^{(1)}=f$ and $f^{(k+1)}=f\circ f^{(k)}$. The period of $z$ is the least $n\ge1$ with $f^{(n)}(z)=z$. Find the number of points of $S^1$ whose period is $2025$. (Hint given: $2025=3^4\times5^2$.)

### Method 1: Shortcut, count solutions of $z^{2^n}=z$ and remove smaller periods
1. $f^{(n)}(z)=z^{2^n}$. On the circle $z\ne0$, so $f^{(n)}(z)=z$ means $z^{2^n-1}=1$. Write $F(n)$ for this set: the $(2^n-1)$-th roots of unity, $2^n-1$ points.
2. If $z$ has period $p$, then $f^{(n)}(z)=z$ exactly when $p\mid n$. (Divide: $n=qp+r$ with $0\le r<p$; applying $f^{(p)}$ $q$ times returns $z$, so $f^{(r)}(z)=z$, and minimality of $p$ forces $r=0$.)
3. So a point of $F(2025)$ has period less than $2025$ exactly when its period is a proper divisor of $2025$. Each proper divisor of $3^4 5^2$ divides $675=2025/3$ or $405=2025/5$. Hence the points to remove are $F(675)\cup F(405)$.
4. A point lies in $F(675)\cap F(405)$ exactly when its period divides both $675$ and $405$, that is divides $\gcd(675,405)=135$. So the overlap is $F(135)$.
5. Inclusion and exclusion:
$$\#=(2^{2025}-1)-(2^{675}-1)-(2^{405}-1)+(2^{135}-1)=2^{2025}-2^{675}-2^{405}+2^{135}.$$
**Answer: $2^{2025}-2^{675}-2^{405}+2^{135}$ points.**

### Method 2: Möbius inversion
1. Let $P(d)$ be the number of points of period exactly $d$. Every point of $F(n)$ has a period dividing $n$ (step 2 above), so $\sum_{d\mid n}P(d)=2^n-1$.
2. Möbius inversion gives $P(n)=\sum_{d\mid n}\mu\!\left(\tfrac nd\right)(2^d-1)$.
3. $\mu(n/d)$ is nonzero only for squarefree $n/d$; for $n=2025$ these are $n/d=1,3,5,15$ with $\mu=1,-1,-1,1$. The four $-1$ terms cancel ($1-1-1+1=0$), leaving $P(2025)=2^{2025}-2^{675}-2^{405}+2^{135}$, as before.
4. A sense check: $f$ moves a point of period $2025$ round a cycle of $2025$ different points, so the answer must be a multiple of $2025$. The computer confirms it is.

### Check it by computer
```python
from sympy import divisors, mobius
def brute(n):                      # z = exp(2*pi*i*k/M) with M = 2^n - 1; squaring doubles k mod M
    M, cnt = 2**n - 1, 0
    for k in range(M):
        x, p = (2*k) % M, 1
        while x != k:
            x, p = (2*x) % M, p + 1
        cnt += (p == n)
    return cnt
for n in [4, 6, 9, 10, 12, 15]:
    print(n, brute(n), sum(mobius(n//d) * 2**d for d in divisors(n)))   # equal pairs
N = 2**2025 - 2**675 - 2**405 + 2**135
print(N % 2025, len(str(N)))      # 0 (a multiple of 2025), 610 digits
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Möbius inversion formula](https://en.wikipedia.org/wiki/M%C3%B6bius_inversion_formula)

## Q5 | long | Algebra · symmetric expressions | - | m=10
$a,b,c$ are nonzero reals with $a+b+c\ne0$ and
$$\frac1a+\frac1b+\frac1c=\frac1{a+b+c}.$$
Prove that for every odd integer $k$,
$$\frac1{a^k}+\frac1{b^k}+\frac1{c^k}=\frac1{a^k+b^k+c^k}.$$

### Method 1: Shortcut, the condition factorises as $(a+b)(b+c)(c+a)=0$
1. Multiply both sides by $abc(a+b+c)\ne0$: the condition becomes $(ab+bc+ca)(a+b+c)=abc$.
2. A standard identity: $(a+b+c)(ab+bc+ca)-abc=(a+b)(b+c)(c+a)$. (Both sides expand to $a^2b+a^2c+b^2a+b^2c+c^2a+c^2b+2abc$.)
3. So the condition holds exactly when $(a+b)(b+c)(c+a)=0$: two of the numbers are negatives of each other. By symmetry take $b=-a$; then $a+b+c=c$, which is nonzero.
4. Let $k$ be odd (it may be negative). Then $b^k=(-a)^k=-a^k$, so $a^k+b^k=0$ and $\dfrac1{a^k}+\dfrac1{b^k}=0$.
5. Left side $=\dfrac1{c^k}$. Right side $=\dfrac1{0+c^k}=\dfrac1{c^k}$. Equal. **Proved.**

### Method 2: Look at the cubic whose roots are $a,b,c$
1. Let $p=a+b+c$, $q=ab+bc+ca$, $r=abc$. The condition from step 1 above is $pq=r$.
2. $a,b,c$ are the roots of $t^3-pt^2+qt-r=t^3-pt^2+qt-pq=t^2(t-p)+q(t-p)=(t-p)(t^2+q)$.
3. So one of $a,b,c$ equals $p=a+b+c$, and the other two are the roots of $t^2+q=0$, which are $\pm s$ for some $s$ (they are real, since $a,b,c$ are). This again says two of the numbers are negatives of each other, and the third is the sum of all three.
4. Raising to an odd power keeps "negatives of each other", so $a^k,b^k,c^k$ are $p^k,s^k,-s^k$, and both sides of the claim equal $\dfrac1{p^k}$. **Proved.**
5. Why odd matters: for $k=2$ and $(a,b,c)=(1,-1,2)$ the left side is $1+1+\tfrac14=\tfrac94$ but the right side is $\tfrac16$.

### Check it by computer
```python
import sympy as sp
a, b, c, t, p, q = sp.symbols('a b c t p q')
print(sp.factor((a + b + c)*(a*b + b*c + c*a) - a*b*c))     # (a + b)*(a + c)*(b + c)
print(sp.factor(t**3 - p*t**2 + q*t - p*q))                 # -(p - t)*(q + t**2), i.e. (t - p)(t^2 + q)
x, y, z = sp.Rational(5), sp.Rational(-5), sp.Rational(2, 3)
print([1/x**k + 1/y**k + 1/z**k == 1/(x**k + y**k + z**k) for k in (1, 3, 7, -1, -5)])   # all True
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Vieta's formulas](https://en.wikipedia.org/wiki/Vieta%27s_formulas)

## Q6 | long | Combinatorics · pigeonhole and sums mod 3 | - | m=10
$(a_i,b_i)$ for $i=1,\dots,9$ are nine different pairs of natural numbers. Prove that three different numbers among $2^{a_1}3^{b_1},\dots,2^{a_9}3^{b_9}$ have a product that is a perfect cube.

### Method 1: Shortcut, reduce the exponents mod 3 and use the pigeonhole principle
1. Different pairs give different numbers (unique factorisation), so any three different indices give three different numbers.
2. $2^{x}3^{y}$ is a cube exactly when $3\mid x$ and $3\mid y$. So indices $i,j,l$ work when $a_i+a_j+a_l\equiv0$ and $b_i+b_j+b_l\equiv0\pmod 3$.
3. Label index $i$ with the point $v_i=(a_i\bmod3,\ b_i\bmod3)$ in the $3\times3$ grid $\mathbb Z_3^2$. We need three indices whose points add to $(0,0)$.
4. Case 1: three indices share a point $v$. Their sum is $3v=(0,0)$. Done.
5. Case 2: each point carries at most two indices. Then the nine indices use at least $5$ different points. Sort these points into three columns by their first coordinate $0,1,2$.
6. If one column holds $3$ of the points, they are $(x,0),(x,1),(x,2)$, with sum $(3x,3)\equiv(0,0)$. Done.
7. Otherwise the columns hold $2,2,1$ points. Call the lone point $(x_3,w)$, and the second coordinates in the other two columns $\{u,u'\}$ and $\{v,v'\}$ (with $u\ne u'$, $v\ne v'$). The three first coordinates are $0,1,2$ in some order, summing to $3\equiv0$. So we only need one $u$-value plus one $v$-value to be $\equiv-w$.
8. The four sums $u+v,\ u'+v,\ u+v',\ u'+v'$ cover all of $\mathbb Z_3$. Indeed $u+v\ne u'+v$; if neither $u+v'$ nor $u'+v'$ were the third residue, we would need $u+v'=u'+v$ and $u'+v'=u+v$, so $u-u'=v-v'=u'-u$, giving $2(u-u')\equiv0$ and $u=u'$, a contradiction.
9. So some choice gives a second-coordinate sum of $0$, and one index from each of the three chosen points gives a cube. **Proved.**

### Method 2: Nine is the least number that works
1. With eight pairs it can fail. Use the residue points $(0,0),(0,1),(1,0),(1,1)$, two indices each, for example the pairs $(0,0),(3,3),(0,1),(3,4),(1,0),(4,3),(1,1),(4,4)$.
2. No point has three indices. Two indices at one point $v$ with a third at $w\ne v$ give $2v+w$, which is $(0,0)$ only if $w\equiv-2v\equiv v$, impossible. Three different points from these four have first coordinates using only $0$ and $1$, so two of them agree and the sum of first coordinates is $1$ or $2$ mod $3$ (it is $0$ only for $0+0+0$ or $1+1+1$, which would need three points in one column, and each column here has only two). No cube.
3. The general fact behind this (Kemnitz's conjecture, proved by Reiher in 2007): any $4n-3$ lattice points in the plane contain $n$ whose centroid is a lattice point. Here $n=3$ and $4n-3=9$.

### Check it by computer
```python
from itertools import combinations, combinations_with_replacement
grid = [(x, y) for x in range(3) for y in range(3)]
def good(pts):
    return any((p[0] + q[0] + r[0]) % 3 == 0 and (p[1] + q[1] + r[1]) % 3 == 0
               for p, q, r in combinations(pts, 3))
print(all(good(m) for m in combinations_with_replacement(grid, 9)))   # True: every multiset of 9 works
print(all(good(s) for s in combinations(grid, 5)))                     # True: any 5 distinct points work
print(good([(0, 0), (0, 1), (1, 0), (1, 1)] * 2))                      # False: 8 can fail
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Pigeonhole principle](https://en.wikipedia.org/wiki/Pigeonhole_principle)

## Q7 | long | Geometry · the orthic triangle as a billiard path | - | m=10
A ball travels in straight lines inside an acute-angled triangle $ABC$ and bounces off each side by the mirror law (angle of incidence equals angle of reflection). Prove that there is a periodic triangular path: points $D$ on $BC$, $E$ on $CA$, $F$ on $AB$ such that the ball goes $D\to E\to F\to D$ and repeats. (The paper shows such a path in a figure.)

### Method 1: Shortcut, take $D,E,F$ to be the feet of the altitudes
1. Let $D,E,F$ be the feet of the perpendiculars from $A,B,C$ to the opposite sides. In an acute triangle each foot lies strictly inside its side.
2. The mirror law at $D$ says: $DE$ and $DF$ make equal angles with $BC$, that is $\angle CDE=\angle BDF$. We show both equal $A$.
3. $\angle AEB=\angle ADB=90^\circ$, so $E$ and $D$ both lie on the circle with diameter $AB$. Hence $ABDE$ is a cyclic quadrilateral, and its exterior angle at $D$ equals the interior angle at the opposite vertex $A$: $\angle CDE=\angle BAE=A$.
4. In the same way $\angle AFC=\angle ADC=90^\circ$ puts $A,F,D,C$ on the circle with diameter $AC$, so $\angle BDF=\angle CAF=A$.
5. So $\angle BDF=\angle CDE$: the mirror law holds at $D$. The same argument at $E$ gives $\angle CED=\angle AEF=B$, and at $F$ gives $\angle AFE=\angle BFD=C$.
6. A ball sent from $D$ towards $E$ therefore reflects at $E$ towards $F$, at $F$ towards $D$, and at $D$ towards $E$ again: the triangle $DEF$ (the orthic triangle) is a periodic path. **Proved.**

```figure An acute triangle ABC (dark) and its orthic triangle DEF (coral, dashed), whose corners are the feet of the altitudes (grey, dotted). At each corner of DEF the two dashed sides make equal angles with the side of ABC, which is the mirror law.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Acute triangle ABC with its three altitudes dotted and the orthic triangle DEF dashed inside it, showing equal angles at each bounce">
<rect width="560" height="280" fill="#f7f8fe"/>
<polygon points="170,35 50,245 340,245" fill="none" stroke="#1b2160" stroke-width="2.5"/>
<line x1="170" y1="35" x2="170" y2="245" stroke="#64748b" stroke-width="1.5" stroke-dasharray="2 4"/>
<line x1="50" y1="245" x2="225.2" y2="103.2" stroke="#64748b" stroke-width="1.5" stroke-dasharray="2 4"/>
<line x1="340" y1="245" x2="121.4" y2="120.1" stroke="#64748b" stroke-width="1.5" stroke-dasharray="2 4"/>
<polygon points="170,245 225.2,103.2 121.4,120.1" fill="none" stroke="#e8553a" stroke-width="2.5" stroke-dasharray="8 5"/>
<circle cx="170" cy="35" r="4" fill="#1b2160"/>
<circle cx="50" cy="245" r="4" fill="#1b2160"/>
<circle cx="340" cy="245" r="4" fill="#1b2160"/>
<circle cx="170" cy="245" r="4" fill="#e8553a"/>
<circle cx="225.2" cy="103.2" r="4" fill="#e8553a"/>
<circle cx="121.4" cy="120.1" r="4" fill="#e8553a"/>
<text x="164" y="25" font-size="15" fill="#1b2160">A</text>
<text x="30" y="258" font-size="15" fill="#1b2160">B</text>
<text x="347" y="258" font-size="15" fill="#1b2160">C</text>
<text x="164" y="267" font-size="15" fill="#e8553a">D</text>
<text x="233" y="100" font-size="15" fill="#e8553a">E</text>
<text x="100" y="116" font-size="15" fill="#e8553a">F</text>
<text x="380" y="90" font-size="14" fill="#1b2160">∠BDF = ∠CDE = A</text>
<text x="380" y="115" font-size="14" fill="#1b2160">∠CED = ∠AEF = B</text>
<text x="380" y="140" font-size="14" fill="#1b2160">∠AFE = ∠BFD = C</text>
<text x="380" y="180" font-size="14" fill="#2a3bd1">Equal angles at</text>
<text x="380" y="200" font-size="14" fill="#2a3bd1">every bounce</text>
</svg>
```

### Method 2: Similar triangles instead of circles
1. In right triangle $ABD$, $BD=c\cos B$; in right triangle $CBF$, $BF=a\cos B$ (with $a=BC$, $b=CA$, $c=AB$).
2. So $\dfrac{BD}{BA}=\dfrac{BF}{BC}=\cos B$, and the angle at $B$ is common: triangle $BDF$ is similar to triangle $BAC$ with $D\leftrightarrow A$, $F\leftrightarrow C$. Hence $\angle BDF=\angle BAC=A$.
3. Likewise $CD=b\cos C$ and $CE=a\cos C$ give triangle $CDE$ similar to triangle $CAB$, so $\angle CDE=A$. The mirror law holds at $D$, and the same at $E$ and $F$.
4. Acute matters: if the angle at $B$ were obtuse, $\cos B<0$ and the feet from $A$ and $C$ would fall outside the triangle, on the extensions of the sides. (Fagnano also proved that $DEF$ has the least perimeter of all triangles inscribed in $ABC$.)

### Check it by computer
```python
import numpy as np
A, B, C = np.array([1.0, 4.0]), np.array([0.0, 0.0]), np.array([5.0, 0.0])   # an acute triangle
def foot(P, Q, R):
    d = R - Q; return Q + np.dot(P - Q, d) / np.dot(d, d) * d
D, E, F = foot(A, B, C), foot(B, C, A), foot(C, A, B)
sides = [(B, C), (C, A), (A, B)]
def bounce(P, v):                       # move from P along v to the next side, then reflect v in it
    best = None
    for Q, R in sides:
        M = np.column_stack([v, Q - R])
        if abs(np.linalg.det(M)) < 1e-12: continue
        t, s = np.linalg.solve(M, Q - P)
        if t > 1e-9 and -1e-9 <= s <= 1 + 1e-9 and (best is None or t < best[0]):
            best = (t, Q, R)
    t, Q, R = best
    H = P + t * v; u = (R - Q) / np.linalg.norm(R - Q)
    return H, 2 * np.dot(v, u) * u - v
P, v = D, E - D
for _ in range(3):
    P, v = bounce(P, v); print(np.round(P, 6))      # hits E, then F, then D
print(np.allclose(P, D), np.allclose(v / np.linalg.norm(v), (E - D) / np.linalg.norm(E - D)))  # True True
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Fagnano's problem](https://en.wikipedia.org/wiki/Fagnano%27s_problem)
- [Orthic triangle (Altitude of a triangle)](https://en.wikipedia.org/wiki/Altitude_%28triangle%29)

## Q8 | long | Algebra · sum equals product | - | m=10
Let $n\ge2$ and let $a_1\le a_2\le\dots\le a_n$ be positive integers with $a_1+a_2+\dots+a_n=a_1a_2\cdots a_n$. Prove that $a_1+\dots+a_n\le2n$, and find when equality holds.

### Method 1: Shortcut, set the 1s aside and expand the product
1. Let $m$ of the terms be $1$, and let the other $k=n-m$ terms be $1+d_1,\dots,1+d_k$ with every $d_j\ge1$. Write $D=d_1+\dots+d_k$.
2. $k\ge2$. If $k=0$, the sum is $n$ and the product is $1$, so $n=1$. If $k=1$, sum $=m+1+d_1$ and product $=1+d_1$, so $m=0$ and $n=1$. Both contradict $n\ge2$.
3. The sum is $m+k+D=n+D$. So the claim "sum $\le2n$" is the same as $D\le n$, and since $n=\text{sum}-D=\text{product}-D$, it is the same as
$$\prod_{j=1}^{k}(1+d_j)\ \ge\ 2D.$$
4. Expand the product and keep only some terms (all terms are positive): $\prod(1+d_j)\ge1+D+\sum_{i<j}d_id_j$.
5. For each pair, $(d_i-1)(d_j-1)\ge0$ gives $d_id_j\ge d_i+d_j-1$. Summing over all $\binom k2$ pairs, each $d_j$ is counted $k-1$ times: $\sum_{i<j}d_id_j\ge(k-1)D-\binom k2$.
6. So $\prod(1+d_j)-2D\ge1+(k-2)D-\binom k2$. As each $d_j\ge1$, $D\ge k$, and for $k\ge2$ the right side is at least $1+(k-2)k-\tfrac{k(k-1)}2=\tfrac{(k-1)(k-2)}2\ge0$. **The bound sum $\le2n$ is proved.**
7. Equality. For $k\ge3$, step 4 dropped the positive term $d_1d_2d_3$, so the inequality is strict. For $k=2$ the product minus $2D$ is exactly $1+d_1+d_2+d_1d_2-2d_1-2d_2=(d_1-1)(d_2-1)$, which is $0$ only if $d_1=1$ or $d_2=1$: one of the big terms is $2$.
8. Then the numbers are $n-2$ ones, a $2$ and some $y$, and sum $=$ product reads $n-2+2+y=2y$, so $y=n$. **Equality holds exactly for $(1,\dots,1,2,n)$ with $n-2$ ones** (for $n=2$ this is $(2,2)$): its sum and product are both $2n$.

### Method 2: Small cases, then a computer search
1. $n=2$: $a_1+a_2=a_1a_2$ means $(a_1-1)(a_2-1)=1$, so $a_1=a_2=2$, sum $4=2n$.
2. $n=3$: $(1,2,3)$ is the only solution, sum $6=2n$. $n=4$: only $(1,1,2,4)$, sum $8$. $n=5$: $(1,1,1,2,5)$ with sum $10$, and also $(1,1,1,3,3)$ and $(1,1,2,2,2)$ with sum $9$ and $8$, which are below $2n$.
3. An independent bound on the terms, so that a search is complete: let $y=a_n$, and let the other terms have sum $T$ and product $Q$. Step 2 of Method 1 shows $a_{n-1}\ge2$, so $Q\ge a_{n-1}\ge2$ and $T\le(n-1)a_{n-1}\le(n-1)Q$.
4. Sum $=$ product reads $T+y=Qy$, so $y=\dfrac{T}{Q-1}\le(n-1)\dfrac{Q}{Q-1}\le2(n-1)$. Every term is at most $2n-2$, so the search below over terms up to $2n-2$ finds every solution for $n\le8$, and confirms the bound and the equality case.

### Check it by computer
```python
from itertools import combinations_with_replacement
from math import prod
for n in range(2, 9):
    sols = [s for s in combinations_with_replacement(range(1, 2*n - 1), n) if sum(s) == prod(s)]
    top = max(sum(s) for s in sols)
    print(n, top == 2*n, [s for s in sols if sum(s) == 2*n])   # True, and only (1,...,1,2,n)
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Diophantine equation](https://en.wikipedia.org/wiki/Diophantine_equation)
