---
id: isi-2026-ugb
exam: isi-cmi
year: 2026
subject: Mathematics (B.Stat and B.Math)
title: ISI Admission Test 2026, B.Stat and B.Math, UGB (written paper)
paper: https://admission.isical.ac.in/PreviousQuestion/BStat-BMath-UGB-2026.pdf
source: official
status: unverified
key: ISI publishes the paper but no solutions for UGB, so every proof here is our own, checked step by step and, where a computer helps, in Python.
marking: 8 questions, 10 points each (80 in all), answered with full working in an answer booklet. 2 hours, in the afternoon session of 10 May 2026; B.Stat and B.Math candidates also sit UGA, the multiple-choice paper, in the morning.
notes: Questions are restated in our own words; open the official paper for the exact wording. The figure of Q7 is redrawn. Each answer is a full proof; Method 1 is the shortest complete argument we would write in the hall, and later methods give a second route or a computer check.
---

## Q1 | long | Real analysis · fixed points and the mean value theorem | - | m=10
$f:\mathbb R\to\mathbb R$ is differentiable and $|f'(x)|<\tfrac12$ for every real $x$. Prove that $f$ has a fixed point: some $x_0$ with $f(x_0)=x_0$.

### Method 1: Shortcut, look at $g(x)=f(x)-x$ and use the intermediate value theorem
1. Put $g(x)=f(x)-x$. A fixed point of $f$ is exactly a zero of $g$. $g$ is differentiable, hence continuous, and $g'(x)=f'(x)-1<\tfrac12-1=-\tfrac12$ for every $x$.
2. Mean value theorem on $[0,x]$ for $x>0$: $g(x)-g(0)=g'(c)\,x$ for some $c$, and $g'(c)<-\tfrac12$, so $g(x)<g(0)-\tfrac x2$.
3. Mean value theorem on $[x,0]$ for $x<0$: $g(x)-g(0)=g'(c)\,x$ with $x<0$, so multiplying $g'(c)<-\tfrac12$ by the negative number $x$ flips the sign: $g(x)>g(0)-\tfrac x2=g(0)+\tfrac{|x|}2$.
4. Let $M=2|g(0)|+1$. Then $g(M)<g(0)-|g(0)|-\tfrac12<0$ and $g(-M)>g(0)+|g(0)|+\tfrac12>0$.
5. $g$ is continuous on $[-M,M]$ and changes sign there, so by the intermediate value theorem $g(x_0)=0$ for some $x_0\in(-M,M)$. That is, $f(x_0)=x_0$. **Proved.**
6. Bonus: the fixed point is unique, because $g'<0$ makes $g$ strictly decreasing.

### Method 2: Iterate, the contraction mapping idea
1. Start anywhere, say $x_1=0$, and set $x_{n+1}=f(x_n)$.
2. By the mean value theorem, $|f(u)-f(v)|=|f'(c)|\,|u-v|\le\tfrac12|u-v|$. So $|x_{n+2}-x_{n+1}|\le\tfrac12|x_{n+1}-x_n|$, and by induction $|x_{n+1}-x_n|\le 2^{-(n-1)}|x_2-x_1|$.
3. For $m>n$, $|x_m-x_n|\le\sum_{k\ge n}2^{-(k-1)}|x_2-x_1|=2^{-(n-2)}|x_2-x_1|\to0$, so $(x_n)$ is a Cauchy sequence and converges to some $x_0$.
4. $f$ is continuous, so letting $n\to\infty$ in $x_{n+1}=f(x_n)$ gives $x_0=f(x_0)$. **Proved.**

### Method 3: Why the bound on $f'$ matters
1. Some bound below $1$ is needed. $f(x)=\sqrt{x^2+1}$ has $|f'(x)|=\dfrac{|x|}{\sqrt{x^2+1}}<1$ everywhere, yet $f(x)>|x|\ge x$, so it has no fixed point.
2. The difference is that there $g'(x)=f'(x)-1$ creeps up to $0$ as $x\to\infty$, so $g$ can stay positive for ever. A bound like $\tfrac12$ (any constant $k<1$ works) keeps $g'\le k-1<0$, which forces $g$ down to $-\infty$ on the right and up to $+\infty$ on the left.

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Banach fixed-point theorem](https://en.wikipedia.org/wiki/Banach_fixed-point_theorem)
- [Intermediate value theorem](https://en.wikipedia.org/wiki/Intermediate_value_theorem)

## Q2 | long | Trigonometry · identities in a triangle | - | m=10
The angles $A,B,C$ of a triangle satisfy
$$\sin^2A+\sin^2B+\sin^2C=2\left(\cos^2A+\cos^2B+\cos^2C\right).$$
Prove that one of the angles is a right angle.

### Method 1: Shortcut, the condition says $\cos^2A+\cos^2B+\cos^2C=1$
1. Write $S=\cos^2A+\cos^2B+\cos^2C$. Since $\sin^2=1-\cos^2$, the left side is $3-S$, so the condition reads $3-S=2S$, that is $S=1$.
2. In every triangle, $\cos^2A+\cos^2B+\cos^2C=1-2\cos A\cos B\cos C$ (proved in the next steps).
3. Proof of the identity: $\cos^2A+\cos^2B=1+\tfrac12(\cos2A+\cos2B)=1+\cos(A+B)\cos(A-B)$, using $\cos^2\theta=\tfrac12(1+\cos2\theta)$ and the sum-to-product formula.
4. As $A+B=\pi-C$, $\cos(A+B)=-\cos C$. So $S=1-\cos C\cos(A-B)+\cos^2C=1-\cos C\left[\cos(A-B)-\cos C\right]$.
5. Replace $-\cos C$ by $\cos(A+B)$ inside the bracket: $\cos(A-B)+\cos(A+B)=2\cos A\cos B$. Hence $S=1-2\cos A\cos B\cos C$.
6. Now $S=1$ gives $\cos A\cos B\cos C=0$, so one cosine is $0$. An angle of a triangle lies in $(0,\pi)$, where the cosine vanishes only at $\pi/2$. So one angle is a right angle. **Proved.**

### Method 2: Read it with sines and sides
1. From Method 1, $\sin^2A+\sin^2B+\sin^2C=3-S=2+2\cos A\cos B\cos C$. The condition ($S=1$) is the same as $\sin^2A+\sin^2B+\sin^2C=2$.
2. At most one angle of a triangle is right or obtuse. So $\cos A\cos B\cos C$ is positive for an acute triangle, zero for a right one, negative for an obtuse one, and the sum of the squared sines is more than $2$, exactly $2$, or less than $2$ accordingly. Only right triangles satisfy the condition.
3. In sides, with the sine rule $\sin A=\dfrac a{2R}$ ($R$ the circumradius), the condition is $a^2+b^2+c^2=8R^2$. For a right angle at $C$ this holds: the hypotenuse is a diameter, so $a^2+b^2=c^2=4R^2$. So the converse is true too.

### Check it by computer
```python
import math, random
for _ in range(5):
    A, B = random.uniform(0.1, 1.5), random.uniform(0.1, 1.5)
    C = math.pi - A - B
    S = sum(math.cos(t)**2 for t in (A, B, C))
    print(round(S - (1 - 2*math.cos(A)*math.cos(B)*math.cos(C)), 12))  # 0.0 each time
A, B = math.pi/2, 0.7; C = math.pi - A - B
print(round(sum(math.sin(t)**2 for t in (A, B, C)) - 2*sum(math.cos(t)**2 for t in (A, B, C)), 12))  # 0.0
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [List of trigonometric identities](https://en.wikipedia.org/wiki/List_of_trigonometric_identities)

## Q3 | long | Real analysis · differential inequalities | - | m=10
$f:[0,1]\to\mathbb R$ is differentiable, $f(0)=0$, and $|f'(x)|\le f(x)$ for every $x\in[0,1]$. Prove that $f(x)=0$ for all $x\in[0,1]$.

### Method 1: Shortcut, multiply by $e^{-x}$
1. First, $f\ge0$ everywhere: $f(x)\ge|f'(x)|\ge0$.
2. Put $g(x)=e^{-x}f(x)$. Then $g'(x)=e^{-x}\left(f'(x)-f(x)\right)$.
3. $f'(x)\le|f'(x)|\le f(x)$, so $f'(x)-f(x)\le0$ and $g'(x)\le0$: $g$ never increases on $[0,1]$.
4. Hence $g(x)\le g(0)=f(0)=0$, so $e^{-x}f(x)\le0$ and $f(x)\le0$.
5. With step 1, $f(x)=0$ for every $x\in[0,1]$. **Proved.**

### Method 2: Mean value theorem on half intervals
1. $f$ is continuous on $[0,\tfrac12]$, so it has a maximum $M$ there, and $M\ge0$ as $f\ge0$.
2. Take $x\in[0,\tfrac12]$. By the mean value theorem, $f(x)=f(x)-f(0)=f'(c)\,x$ for some $c\in(0,x)$.
3. $f'(c)\le|f'(c)|\le f(c)\le M$ and $x\le\tfrac12$, so $f(x)\le\tfrac M2$.
4. Taking the maximum over $x$: $M\le\tfrac M2$, so $M=0$ and $f=0$ on $[0,\tfrac12]$.
5. Now $f(\tfrac12)=0$, and the same argument on $[\tfrac12,1]$ (length $\tfrac12$ again) gives $f=0$ there too. **Proved.**
6. The idea behind both methods is Grönwall's inequality: a function that grows no faster than itself and starts at $0$ can never leave $0$.

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Grönwall's inequality](https://en.wikipedia.org/wiki/Gr%C3%B6nwall%27s_inequality)

## Q4 | long | Number theory · roots of unity and periodic points | - | m=10
On the unit circle $S^1=\{z\in\mathbb C:|z|=1\}$ let $f(z)=z^2$, and write $f^{(n)}$ for $f$ applied $n$ times. The period of $z$ is the least $n\ge1$ with $f^{(n)}(z)=z$. How many points of $S^1$ have period exactly $2025$? (The paper hints that $2025=3^4\cdot5^2$.)

### Method 1: Shortcut, count fixed points and use inclusion and exclusion
1. $f^{(n)}(z)=z^{2^n}$. For $|z|=1$, $z^{2^n}=z$ means $z^{2^n-1}=1$. So the set $\mathrm{Fix}(n)$ of points with $f^{(n)}(z)=z$ is the set of $(2^n-1)$-th roots of unity, and $|\mathrm{Fix}(n)|=2^n-1$.
2. If $z$ has period $p$ and $f^{(n)}(z)=z$, then $p\mid n$: write $n=qp+r$ with $0\le r<p$; then $f^{(r)}(z)=z$, which forces $r=0$ by minimality of $p$.
3. So $z\in\mathrm{Fix}(2025)$ has period exactly $2025$ unless it lies in $\mathrm{Fix}(d)$ for a proper divisor $d$ of $2025$. Every proper divisor divides $2025/3=675$ or $2025/5=405$, and $\mathrm{Fix}(d)\subseteq\mathrm{Fix}(m)$ when $d\mid m$ (as $2^d-1$ divides $2^m-1$). So the bad points are $\mathrm{Fix}(675)\cup\mathrm{Fix}(405)$.
4. The overlap: $z$ is in both exactly when its order divides both $2^{675}-1$ and $2^{405}-1$, that is divides $\gcd(2^{675}-1,2^{405}-1)=2^{\gcd(675,405)}-1=2^{135}-1$. So $\mathrm{Fix}(675)\cap\mathrm{Fix}(405)=\mathrm{Fix}(135)$.
5. Inclusion and exclusion:
$$(2^{2025}-1)-(2^{675}-1)-(2^{405}-1)+(2^{135}-1)=2^{2025}-2^{675}-2^{405}+2^{135}.$$
**Answer: $2^{2025}-2^{675}-2^{405}+2^{135}$ points.**
6. The fact used in step 4, $\gcd(2^a-1,2^b-1)=2^{\gcd(a,b)}-1$: the Euclidean algorithm on exponents works because $2^a-1=2^{a-b}(2^b-1)+(2^{a-b}-1)$, so $\gcd(2^a-1,2^b-1)=\gcd(2^{a-b}-1,2^b-1)$, exactly as $\gcd(a,b)=\gcd(a-b,b)$.

### Method 2: Möbius inversion
1. Step 2 above splits $\mathrm{Fix}(n)$ by exact period: $2^n-1=\sum_{d\mid n}P(d)$, where $P(d)$ counts points of period exactly $d$.
2. Möbius inversion gives $P(n)=\sum_{d\mid n}\mu(n/d)\,(2^d-1)=\sum_{d\mid n}\mu(n/d)\,2^d$ for $n>1$, since $\sum_{d\mid n}\mu(d)=0$.
3. $\mu(n/d)\ne0$ only when $n/d$ is squarefree, that is $n/d\in\{1,3,5,15\}$, with $\mu=1,-1,-1,1$. So $P(2025)=2^{2025}-2^{675}-2^{405}+2^{135}$, the same answer.
4. Sanity check: points of period $2025$ fall into cycles of length $2025$, so the count must be a multiple of $2025$, and it is.

### Check it by computer
```python
from sympy import divisors, mobius
def brute(n):                 # z = e^(2 pi i k/M), squaring doubles k mod M
    M, count = 2**n - 1, 0
    for k in range(M):
        x, p = (2*k) % M, 1
        while x != k:
            x, p = (2*x) % M, p + 1
        count += (p == n)
    return count
for n in [6, 9, 12, 15]:
    print(n, brute(n), sum(mobius(n//d) * 2**d for d in divisors(n)))  # the two counts agree
N = 2**2025 - 2**675 - 2**405 + 2**135
print(len(str(N)), N % 2025)   # 610 digits, divisible by 2025
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Möbius inversion formula](https://en.wikipedia.org/wiki/M%C3%B6bius_inversion_formula)
- [Root of unity](https://en.wikipedia.org/wiki/Root_of_unity)

## Q5 | long | Algebra · symmetric expressions | - | m=10
$a,b,c$ are nonzero real numbers with $a+b+c\ne0$ and
$$\frac1a+\frac1b+\frac1c=\frac1{a+b+c}.$$
Prove that for every odd integer $k$,
$$\frac1{a^k}+\frac1{b^k}+\frac1{c^k}=\frac1{a^k+b^k+c^k}.$$

### Method 1: Shortcut, the condition means two of the numbers are negatives of each other
1. Clear denominators (all nonzero): the condition is $(ab+bc+ca)(a+b+c)=abc$.
2. Expand: $(a+b+c)(ab+bc+ca)-abc=(a+b)(b+c)(c+a)$. Both sides equal $a^2b+a^2c+b^2a+b^2c+c^2a+c^2b+2abc$.
3. So the condition says $(a+b)(b+c)(c+a)=0$: two of the numbers add to $0$. The roles of $a,b,c$ are symmetric, so say $b=-a$.
4. Then $c=a+b+c\ne0$. For odd $k$ (positive or negative), $b^k=(-a)^k=-a^k$.
5. Left side: $\dfrac1{a^k}-\dfrac1{a^k}+\dfrac1{c^k}=\dfrac1{c^k}$. Right side: $a^k+b^k+c^k=c^k\ne0$, so it is $\dfrac1{c^k}$. They agree. **Proved.**
6. Oddness is essential: with $k=2$, $a=1,b=-1,c=2$ the left side is $2.25$ but the right side is $\tfrac16$.

### Method 2: Read it as a statement about $x\mapsto x^k$
1. Steps 1 to 3 above show the hypothesis holds exactly when one pair sums to $0$.
2. Apply the same equivalence to $a^k,b^k,c^k$: the conclusion holds exactly when $(a^k+b^k)(b^k+c^k)(c^k+a^k)=0$ (and $a^k+b^k+c^k\ne0$).
3. For odd $k$, $x\mapsto x^k$ is an odd function, so $a+b=0$ gives $a^k+b^k=0$. And $a^k+b^k+c^k=c^k\ne0$. So the conclusion follows.

### Check it by computer
```python
from sympy import symbols, factor, Rational
a, b, c = symbols('a b c')
print(factor((a+b+c)*(a*b+b*c+c*a) - a*b*c))   # (a + b)*(a + c)*(b + c)
x, y, z = Rational(3), Rational(-3), Rational(7)   # x + y = 0
for k in [1, 3, 5, -1, -3]:
    print(k, 1/x**k + 1/y**k + 1/z**k == 1/(x**k + y**k + z**k))  # True each time
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Elementary symmetric polynomial](https://en.wikipedia.org/wiki/Elementary_symmetric_polynomial)

## Q6 | long | Combinatorics · pigeonhole and zero sums mod 3 | - | m=10
$(a_i,b_i)$, $1\le i\le9$, are nine different pairs of natural numbers. Prove that among the nine numbers $2^{a_i}3^{b_i}$ there are three different ones whose product is a perfect cube.

### Method 1: Shortcut, work mod 3 in the plane $\mathbb Z_3\times\mathbb Z_3$
1. By unique factorisation, different pairs give different numbers $2^{a_i}3^{b_i}$, so any three different indices give three different numbers.
2. The product of the numbers with indices $i,j,k$ is $2^{a_i+a_j+a_k}3^{b_i+b_j+b_k}$, a cube exactly when both exponent sums are multiples of $3$.
3. Give each index its residue point $v_i=(a_i\bmod3,\ b_i\bmod3)$ in the $3\times3$ grid $\mathbb Z_3^2$. We need three indices whose points add to $(0,0)$.
4. In $\mathbb Z_3$, three numbers add to $0$ exactly when they are all equal or all different (check: $0+0+0$, $0+1+2$; two equal and one different, like $1+1+0$, never works). Doing this coordinate by coordinate, three points add to $(0,0)$ when they are the same point, or three different points on a line of the grid (a line is a set $\{p,p+d,p+2d\}$ with $d\ne0$). The grid has $12$ lines, in $4$ parallel families of $3$.
5. Case 1: some point is used by three or more indices. Take three of them: equal points, sum $3v=(0,0)$. Done.
6. Case 2: every point is used at most twice. Nine indices then occupy at least $5$ different points. We show that any $5$ points of the grid contain a line, which gives three different points adding to $(0,0)$, and one index from each finishes the proof.
7. Suppose $5$ points contain no line. Each parallel family splits the grid into $3$ lines; the $5$ points sit on them with no line holding $3$, so the split is $2,2,1$, giving $\binom22+\binom22+0=2$ pairs inside lines of that family.
8. Every pair of different points lies on exactly one line. So counting pairs family by family: $\binom52=10$ pairs $=4\times2=8$, a contradiction. Hence $5$ points always contain a line. **Proved.**

### Method 2: Why nine is the right number
1. Eight pairs are not enough. Take residues $(0,0),(0,1),(1,0),(1,1)$, each used twice, for example the pairs $(0,0),(3,3),(0,1),(3,4),(1,0),(4,3),(1,1),(4,4)$.
2. No point is used three times, and no three of the four points lie on a line (each line of the grid has a coordinate taking all of $0,1,2$, but here both coordinates are only $0$ or $1$). So no product of three is a cube.
3. This is the case $n=3$ of a known result (Kemnitz's conjecture, proved by Reiher in 2007): among any $4n-3$ points of the integer grid, some $n$ of them have a centroid on the grid. The finite check below confirms it for $n=3$.

### Check it by computer
```python
from itertools import combinations, combinations_with_replacement
grid = [(i, j) for i in range(3) for j in range(3)]
def has_zero_triple(pts):
    return any(sum(p[0] for p in t) % 3 == 0 and sum(p[1] for p in t) % 3 == 0
               for t in combinations(pts, 3))
print(all(has_zero_triple(m) for m in combinations_with_replacement(grid, 9)))  # True: every 9 work
print(has_zero_triple([(0, 0), (0, 1), (1, 0), (1, 1)] * 2))                      # False: 8 can fail
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Erdős–Ginzburg–Ziv theorem](https://en.wikipedia.org/wiki/Erd%C5%91s%E2%80%93Ginzburg%E2%80%93Ziv_theorem)
- [Pigeonhole principle](https://en.wikipedia.org/wiki/Pigeonhole_principle)

## Q7 | long | Geometry · the orthic triangle as a billiard path | - | m=10
A ball moves in straight lines inside an acute-angled triangle $ABC$ and bounces off the sides by the mirror law (angle of incidence equals angle of reflection). Prove that there is a periodic path with three bounces, one on each side, so that the ball traces a triangle $DEF$ inscribed in $ABC$ over and over. (The paper shows such a triangle with $D$ on $BC$, $E$ on $CA$, $F$ on $AB$.)

### Method 1: Shortcut, the feet of the altitudes work
1. Let $D,E,F$ be the feet of the altitudes from $A,B,C$. In an acute triangle every foot lies strictly inside its side, so $DEF$ is a genuine triangle inside $ABC$ (its orthic triangle).
2. The mirror law at $D$ means: the two segments $DF$ and $DE$ make equal angles with the side $BC$, on either side of $D$. So we must show $\angle BDF=\angle CDE$ (and the same at $E$ and $F$).
3. Triangle $BDF$: in the right triangle $ABD$, $BD=c\cos B$; in the right triangle $CBF$, $BF=a\cos B$. So $\dfrac{BD}{BF}=\dfrac{c}{a}=\dfrac{BA}{BC}$, and the angle at $B$ is shared.
4. By SAS similarity, triangle $BDF$ is similar to triangle $BAC$, with $D\leftrightarrow A$ and $F\leftrightarrow C$. Hence $\angle BDF=\angle BAC=A$.
5. In the same way $CD=b\cos C$ and $CE=a\cos C$, so triangle $CDE$ is similar to triangle $CAB$ and $\angle CDE=\angle CAB=A$.
6. So $\angle BDF=\angle CDE=A$: a ball arriving at $D$ along $FD$ leaves along $DE$. The same computation at $E$ gives $\angle CED=\angle AEF=B$, and at $F$ gives $\angle AFE=\angle BFD=C$.
7. So the ball launched from $D$ towards $E$ bounces to $F$, then back to $D$, then to $E$ again: the path $D\to E\to F\to D$ repeats for ever. **Proved.**

```figure An acute triangle ABC (solid) with its orthic triangle DEF (dashed), whose corners are the feet of the altitudes. The dotted altitude AD is the normal at D; it splits angle FDE into two equal halves, which is the mirror law.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Acute triangle ABC with the orthic triangle DEF drawn dashed inside it and the altitude from A to D drawn dotted">
<rect width="560" height="280" fill="#f7f8fe"/>
<polygon points="130,37.5 40,240 310,240" fill="none" stroke="#1b2160" stroke-width="2.5"/>
<line x1="130" y1="37.5" x2="130" y2="240" stroke="#64748b" stroke-width="1.5" stroke-dasharray="2 4"/>
<polygon points="130,240 190.8,105.9 84.5,139.8" fill="none" stroke="#e8553a" stroke-width="2.5" stroke-dasharray="8 5"/>
<rect x="130" y="230" width="10" height="10" fill="none" stroke="#64748b" stroke-width="1.2"/>
<circle cx="130" cy="37.5" r="4" fill="#1b2160"/>
<circle cx="40" cy="240" r="4" fill="#1b2160"/>
<circle cx="310" cy="240" r="4" fill="#1b2160"/>
<circle cx="130" cy="240" r="4" fill="#e8553a"/>
<circle cx="190.8" cy="105.9" r="4" fill="#e8553a"/>
<circle cx="84.5" cy="139.8" r="4" fill="#e8553a"/>
<text x="123" y="27" font-size="15" fill="#1b2160">A</text>
<text x="22" y="252" font-size="15" fill="#1b2160">B</text>
<text x="318" y="252" font-size="15" fill="#1b2160">C</text>
<text x="124" y="262" font-size="15" fill="#e8553a">D</text>
<text x="199" y="102" font-size="15" fill="#e8553a">E</text>
<text x="64" y="137" font-size="15" fill="#e8553a">F</text>
<text x="340" y="90" font-size="14" fill="#1b2160">At D: ∠BDF = ∠CDE = A</text>
<text x="340" y="115" font-size="14" fill="#1b2160">At E: ∠CED = ∠AEF = B</text>
<text x="340" y="140" font-size="14" fill="#1b2160">At F: ∠AFE = ∠BFD = C</text>
<text x="340" y="175" font-size="14" fill="#2a3bd1">Equal angles with the side</text>
<text x="340" y="195" font-size="14" fill="#2a3bd1">at each bounce: mirror law</text>
</svg>
```

### Method 2: Cyclic quadrilaterals
1. $\angle AFC=\angle ADC=90^\circ$, so $F$ and $D$ lie on the circle with diameter $AC$, and $AFDC$ is a cyclic quadrilateral (convex, as the triangle is acute). Opposite angles add to $180^\circ$: $\angle FDC=180^\circ-A$, so $\angle BDF=A$.
2. Likewise $\angle AEB=\angle ADB=90^\circ$ puts $A,E,D,B$ on the circle with diameter $AB$, so $\angle BDE=180^\circ-A$ and $\angle CDE=A$.
3. So $\angle BDF=\angle CDE$, and the same at $E$ and $F$. Equivalently, the altitude $AD$, which is perpendicular to $BC$, bisects $\angle FDE$: $\angle FDA=\angle ADE=90^\circ-A$.
4. Why acute matters: if, say, $B$ were obtuse, the feet from $A$ and $C$ would fall outside the triangle, and the construction breaks. (Fagnano also showed that this triangle has the smallest perimeter of all triangles inscribed in $ABC$.)

### Check it by computer
```python
import numpy as np
def foot(P, Q, R):                      # foot of the perpendicular from P to line QR
    d = R - Q; return Q + np.dot(P - Q, d) / np.dot(d, d) * d
def ang(u, v):
    return round(float(np.degrees(np.arccos(np.dot(u, v) / np.linalg.norm(u) / np.linalg.norm(v)))), 6)
A, B, C = np.array([2.0, 4.5]), np.array([0.0, 0.0]), np.array([6.0, 0.0])
D, E, F = foot(A, B, C), foot(B, C, A), foot(C, A, B)
print(ang(F - D, B - D), ang(E - D, C - D), ang(B - A, C - A))   # all three equal angle A
print(ang(D - E, C - E), ang(F - E, A - E))                      # equal: angle B
print(ang(E - F, A - F), ang(D - F, B - F))                      # equal: angle C
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Fagnano's problem](https://en.wikipedia.org/wiki/Fagnano%27s_problem)
- [Altitude of a triangle](https://en.wikipedia.org/wiki/Altitude_%28triangle%29)

## Q8 | long | Algebra · sum equals product | - | m=10
Let $n\ge2$ and let $a_1\le a_2\le\dots\le a_n$ be positive integers with $a_1+a_2+\dots+a_n=a_1a_2\cdots a_n$. Prove that $a_1+\dots+a_n\le2n$, and find when equality holds.

### Method 1: Shortcut, strip off the 1s
1. Let $c_1,\dots,c_k$ be the terms that are at least $2$ and let $m=n-k$ be the number of $1$s. Write $P=c_1\cdots c_k$ and $\Sigma=c_1+\dots+c_k$. The condition is $m+\Sigma=P$.
2. $k\ge2$: if $k=0$ the condition is $n=1$; if $k=1$ it is $m+c_1=c_1$, so $m=0$ and $n=1$. Both contradict $n\ge2$.
3. From step 1, $n=m+k=P-\Sigma+k$. So the claim $P\le2n$ is the same as $P\le2P-2\Sigma+2k$, that is
$$P\ge2\sum_{j=1}^{k}(c_j-1).$$
4. Put $d_j=c_j-1\ge1$. We prove $\prod(1+d_j)\ge2\sum d_j$ for $k\ge2$, with equality only when $k=2$ and some $d_j=1$.
5. $k=2$: $(1+d_1)(1+d_2)-2(d_1+d_2)=d_1d_2-d_1-d_2+1=(d_1-1)(d_2-1)\ge0$, with equality iff $d_1=1$ or $d_2=1$.
6. $k\ge3$, by induction: let $X=\prod_{j<k}(1+d_j)\ge2\sum_{j<k}d_j$. Also $X\ge2^{k-1}\ge4$. Then $(1+d_k)X=X+d_kX\ge2\sum_{j<k}d_j+4d_k>2\sum_{j\le k}d_j$. Strict, so no equality for $k\ge3$.
7. So the sum is at most $2n$. **Proved.**
8. Equality: $k=2$ and one of the two big terms is $2$. Then the terms are $n-2$ ones, $2$ and $y$, and $(n-2)+2+y=2y$ gives $y=n$. **Equality holds exactly for $(1,1,\dots,1,2,n)$** with $n-2$ ones; for $n=2$ this is $(2,2)$. Check: sum $=n-2+2+n=2n$ and product $=2n$.

### Method 2: Bound the two largest terms
1. Let $x=a_{n-1}$, $y=a_n$; step 2 of Method 1 shows $x\ge2$. Put $Q=a_1\cdots a_{n-1}\ge x\ge2$ and $T=a_1+\dots+a_{n-1}$.
2. The condition $yQ=T+y$ gives $y(Q-1)=T\le(n-1)x\le(n-1)Q$, so $y\le(n-1)\dfrac{Q}{Q-1}\le2(n-1)$.
3. This bounds every term by $2n-2$, so only finitely many tuples need checking for each $n$; the search below lists them and confirms both the bound $2n$ and the single equality case for small $n$.

### Check it by computer
```python
from itertools import combinations_with_replacement
from math import prod
for n in range(2, 8):
    sols = [t for t in combinations_with_replacement(range(1, 2*n - 1), n) if sum(t) == prod(t)]
    best = max(sum(t) for t in sols)
    print(n, best, [t for t in sols if sum(t) == 2*n])   # best is 2n, only (1,...,1,2,n)
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Mathematical induction](https://en.wikipedia.org/wiki/Mathematical_induction)
