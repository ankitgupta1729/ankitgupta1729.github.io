---
id: cmi-2026-bsc
exam: cmi
year: 2026
subject: Mathematics (B.Sc. Hons entrance)
title: CMI 2026, B.Sc. (Hons) Mathematics and Computer Science / Mathematics and Physics entrance
paper: https://www.cmi.ac.in/admissions/2026/CMI-2026-BS-draft-solutions.pdf
source: official
status: unverified
key: Every answer was checked against CMI's own draft solutions and Part A answer key for the exam of 2 May 2026 (comments were invited until 24 May 2026); CMI has not posted a final version, so the answers here are marked unofficial.
marking: Part A, 40 points in 15 type-in questions numbered 2 to 16, no negative marks; it is used for screening (Part B is sure to be graded at 21 or more in Part A). Part B, 80 points in 5 problems with full written proofs (14, 14, 14, 14 and 24 points). 3.5 hours in all, at least 2 hours advised for Part B.
notes: Questions are restated in our own words; open CMI's document for the exact wording. The paper numbers Part A from 2; here they are A2 to A16 and B1 to B5. On the paper some answers are typed as fractions (5,33 for 5/33), lists (17,13,20) or letter codes; here fractions are typed as decimals, and list and letter-code answers are shown in full in the solution. CMI's draft says B1 should have said the numbers are positive and that it was graded with this in mind.
---

## A2 | num | Probability · counting subsets | 0.151..0.152 | m=1 neg=0 part=A note="On the paper the answer is typed as 5,33 (the fraction 5/33). Here type it as a decimal."
A box holds 12 chocolates: 5 dark, 4 milk and 3 white. A picks 2 of them at random (every pair is equally likely). What is the probability that both are dark?

### Method 1: Shortcut, favourable pairs over all pairs
1. All pairs: $\binom{12}{2}=66$.
2. Pairs with both dark: $\binom{5}{2}=10$.
3. Probability $=\dfrac{10}{66}=\dfrac{5}{33}\approx 0.1515$. **Answer: 5/33 (typed 5,33).**

### Method 2: One pick at a time
1. First pick dark: $\tfrac{5}{12}$. Second pick dark, given the first was: $\tfrac{4}{11}$.
2. Multiply: $\tfrac{5}{12}\cdot\tfrac{4}{11}=\tfrac{20}{132}=\tfrac{5}{33}$.

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Wikipedia: Hypergeometric distribution](https://en.wikipedia.org/wiki/Hypergeometric_distribution)

## A3 | num | Probability · counting subsets | 0.272..0.273 | m=1 neg=0 part=A note="On the paper the answer is typed as 3,11 (the fraction 3/11). Here type it as a decimal."
From a second, identical box (5 dark, 4 milk, 3 white), B picks 3 chocolates at random. What is the probability of getting exactly one of each kind?

### Method 1: Shortcut, choose one from each colour
1. All triples: $\binom{12}{3}=220$.
2. One dark, one milk, one white: $5\cdot4\cdot3=60$ ways.
3. Probability $=\dfrac{60}{220}=\dfrac{3}{11}\approx 0.2727$. **Answer: 3/11 (typed 3,11).**

### Method 2: Ordered picks
1. In a fixed colour order (dark, milk, white) the chance is $\tfrac{5}{12}\cdot\tfrac{4}{11}\cdot\tfrac{3}{10}=\tfrac{1}{22}$.
2. There are $3!=6$ colour orders, so the probability is $\tfrac{6}{22}=\tfrac{3}{11}$.

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Wikipedia: Combination](https://en.wikipedia.org/wiki/Combination)

## A4 | num | Probability · conditional probability | 0.22..0.221 | m=3 neg=0 part=A note="On the paper the answer is typed as 15,68 (the fraction 15/68). Here type it as a decimal."
From a third identical box, B picks 3 chocolates at random for a friend C. C asks whether at least one of the three is white, and B truthfully says yes. Given this, what is the probability that the other two chocolates are dark (that is, the pick is one white and two dark)?

### Method 1: Shortcut, shrink the sample space
1. Triples with at least one white = all triples minus triples with no white: $\binom{12}{3}-\binom{9}{3}=220-84=136$.
2. Triples with exactly one white and two dark: $3\cdot\binom{5}{2}=30$.
3. All triples are equally likely, so the conditional probability is $\dfrac{30}{136}=\dfrac{15}{68}\approx 0.2206$. **Answer: 15/68 (typed 15,68).**
4. The trap: answering $\binom{5}{2}/\binom{11}{2}=\tfrac{10}{55}$ treats "one white is known" as if a particular white had been removed first. The information is only "at least one white", which keeps all 136 triples in play.

### Method 2: Bayes' formula
1. $P(\text{one white, two dark})=\tfrac{30}{220}$ and $P(\text{at least one white})=\tfrac{136}{220}$.
2. The first event lies inside the second, so $P=\dfrac{30/220}{136/220}=\dfrac{15}{68}$.

### Check it by computer
```python
from itertools import combinations
from fractions import Fraction
box = "D"*5 + "M"*4 + "W"*3
seen = good = 0
for t in combinations(range(12), 3):
    s = [box[i] for i in t]
    if "W" in s:
        seen += 1
        good += s.count("W") == 1 and s.count("D") == 2
print(Fraction(good, seen))  # 15/68
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Wikipedia: Conditional probability](https://en.wikipedia.org/wiki/Conditional_probability)

## A5 | num | Complex numbers · polar form | 47 | m=3 neg=0 part=A
How many distinct complex numbers $z$ satisfy $z^{20}=\overline{z}^{\,26}$? (The paper allows the answer "infinite".)

### Method 1: Shortcut, compare moduli, then arguments
1. $z=0$ is a solution.
2. For $z\ne0$, take moduli: $|z|^{20}=|z|^{26}$, so $|z|^6=1$ and $|z|=1$.
3. On the unit circle $\overline z=1/z$, so the equation becomes $z^{20}=z^{-26}$, that is $z^{46}=1$.
4. That gives the 46 distinct 46th roots of unity. Total $1+46=47$. **Answer: 47.**

### Method 2: Write $z=re^{i\theta}$
1. The equation reads $r^{20}e^{20i\theta}=r^{26}e^{-26i\theta}$.
2. Either $r=0$, or $r^{6}=1$ (so $r=1$) and $e^{46i\theta}=1$, so $\theta=\tfrac{2\pi k}{46}$ for $k=0,1,\dots,45$.
3. Again $1+46=47$ solutions.

### Check it by computer
```python
import cmath
roots = [cmath.exp(2j*cmath.pi*k/46) for k in range(46)]
ok = [z for z in roots if abs(z**20 - z.conjugate()**26) < 1e-9]
print(len(ok) + 1)  # 47, counting z = 0
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Wikipedia: Root of unity](https://en.wikipedia.org/wiki/Root_of_unity)

## A6 | num | Geometry · centroid and areas | 300 | m=3 neg=0 part=A
In triangle $ABC$, $\angle B=20^\circ$ and $\angle C=26^\circ$. $M$ and $N$ are the midpoints of $AB$ and $AC$; $BN$ and $CM$ meet at $G$. $P$ and $Q$ are the midpoints of $BG$ and $CG$. The quadrilateral $MNQP$ has area 100. Give the integer nearest to the area of triangle $ABC$.

### Method 1: Shortcut, $MNQP$ has the same area as triangle $GBC$
1. $BN$ and $CM$ are medians, so $G$ is the centroid and divides each median $2:1$. Hence $BP=PG=GN$ and $CQ=QG=GM$.
2. In $MNQP$ the diagonals are $MQ$ and $NP$, and they meet at $G$, which is the midpoint of both. So $MNQP$ is a parallelogram.
3. Triangle $GPQ$ is a quarter of the parallelogram (its diagonals cut it into four equal triangles). It is also a quarter of triangle $GBC$ ($P,Q$ are midpoints of $GB,GC$). So area $GBC$ = area $MNQP$ = 100.
4. The centroid splits $ABC$ into three triangles of equal area, so area $ABC=3\cdot100=300$. **Answer: 300.** The angles $20^\circ$ and $26^\circ$ are not needed.

### Method 2: Coordinates
1. Put $A=a$, $B=b$, $C=c$ as vectors. Then $G=\tfrac{a+b+c}{3}$, $M=\tfrac{a+b}{2}$, $N=\tfrac{a+c}{2}$, $P=\tfrac{b+G}{2}$, $Q=\tfrac{c+G}{2}$.
2. $N-M=\tfrac{c-b}{2}$ and $Q-P=\tfrac{c-b}{2}$, so $MN$ and $PQ$ are equal and parallel: a parallelogram.
3. Its area is $|MN\times MP|$, which works out to $\tfrac13$ of the area of $ABC$ for every triangle. The computer check below confirms the ratio 3.

### Check it by computer
```python
import math
B, C = math.radians(20), math.radians(26)
A = math.pi - B - C
Bp, Cp = (0.0, 0.0), (math.sin(A), 0.0)
Ap = (math.sin(C)*math.cos(B), math.sin(C)*math.sin(B))
mid = lambda p, q: ((p[0]+q[0])/2, (p[1]+q[1])/2)
G = ((Ap[0]+Bp[0]+Cp[0])/3, (Ap[1]+Bp[1]+Cp[1])/3)
M, N, P, Q = mid(Ap, Bp), mid(Ap, Cp), mid(Bp, G), mid(Cp, G)
def area(*v):
    return abs(sum(v[i][0]*v[(i+1)%len(v)][1] - v[(i+1)%len(v)][0]*v[i][1] for i in range(len(v))))/2
print(round(100 * area(Ap, Bp, Cp) / area(M, N, Q, P), 6))  # 300.0
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Wikipedia: Centroid](https://en.wikipedia.org/wiki/Centroid)

## A7 | num | Coordinate geometry · parallelograms in space | 3 | m=1 neg=0 part=A
$P=(2,3,4)$, $Q=(10,10,10)$ and $R=(25,20,26)$ are not on one line. How many parallelograms have $P$, $Q$, $R$ as three of their four vertices? (The paper allows the answer "infinite".)

### Method 1: Shortcut, each side of the triangle can be a diagonal
1. In a parallelogram on three given vertices, two of the three points are ends of one diagonal and the third is an end of the other.
2. The diagonals bisect each other, so the fourth vertex is fixed once we choose which pair forms a diagonal: $P+R-Q$, $P+Q-R$ or $Q+R-P$.
3. Three choices give three different points, so **3** parallelograms. **Answer: 3.**

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Wikipedia: Parallelogram](https://en.wikipedia.org/wiki/Parallelogram)

## A8 | long | Coordinate geometry · parallelograms in space | - | m=2 neg=0 part=A note="Typed answer on the paper: 17,13,20"
With $P=(2,3,4)$, $Q=(10,10,10)$, $R=(25,20,26)$, suppose $PQRS$ (vertices in this order) is a parallelogram with $S=(p,q,r)$. Find $S$ and type the integers nearest to $p,q,r$, separated by commas.

### Method 1: Shortcut, opposite vertices add to the same vector
1. In $PQRS$ the diagonals are $PR$ and $QS$, and they share a midpoint.
2. So $P+R=Q+S$, giving $S=P+R-Q=(27,23,30)-(10,10,10)=(17,13,20)$.
3. **Answer: $S=(17,13,20)$, typed 17,13,20.**
4. The other two points from A7, $(-13,-7,-12)$ and $(33,27,32)$, give the parallelograms $PSQR$ and $PQSR$ (the fourth point sits in a different place in the cycle), not $PQRS$.

### Method 2: Equal opposite sides
1. In $PQRS$, $\vec{PS}=\vec{QR}=(15,10,16)$.
2. So $S=P+(15,10,16)=(17,13,20)$.

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Wikipedia: Parallelogram](https://en.wikipedia.org/wiki/Parallelogram)

## A9 | long | Coordinate geometry · regions and quadrilaterals | - | m=2 neg=0 part=A note="Typed answer on the paper: 1,2,4"
The three lines $PQ$, $QR$, $RP$ (same $P,Q,R$ as above) cut the rest of their plane into seven regions. Put a point $S$ in one region and join $P\to Q\to R\to S\to P$. Let $A$ be the number of regions where $PQRS$ is a convex quadrilateral, $B$ the number where it crosses itself, and $C$ the number where it is not convex and does not cross itself. Give $A,B,C$.

### Method 1: Shortcut, ask which side of each line $S$ is on
1. The order $P,Q,R,S$ is fixed, so $PQ$ and $QR$ are always sides, and $RS$, $SP$ are the new sides.
2. Convex needs $S$ to face $Q$ across the side $PR$: the one region bounded by the segment $PR$. So $A=1$.
3. If $S$ is in the region bounded by segment $PQ$ (opposite $R$), the new side $RS$ crosses $PQ$; in the region bounded by segment $QR$, the side $SP$ crosses $QR$. So $B=2$.
4. The remaining four regions (inside the triangle, and the three corner regions opposite each vertex) give a dented, non-crossing quadrilateral. So $C=4$.
5. **Answer: $A,B,C=1,2,4$, typed 1,2,4.** Check: $1+2+4=7$.

```figure The three lines through P, Q and R make seven regions. Each label says what PQRS looks like when S is placed there: one convex region (across PR from Q), two crossed regions, four concave ones.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three lines through P, Q and R cut the plane into seven regions, each labelled by the kind of quadrilateral PQRS you get when S lies there">
<rect width="560" height="300" fill="#f7f8fe"/>
<line x1="75" y1="290" x2="375" y2="10" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/>
<line x1="244" y1="10" x2="468" y2="290" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/>
<line x1="550" y1="235" x2="10" y2="215" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/>
<polygon points="150,220 300,80 420,230" fill="none" stroke="#1b2160" stroke-width="2.5"/>
<text x="132" y="108" font-size="14" font-family="sans-serif" fill="#e8553a" text-anchor="middle">crossed</text>
<text x="72" y="244" font-size="14" font-family="sans-serif" fill="#2a3bd1" text-anchor="middle">concave</text>
<text x="272" y="252" font-size="14" font-family="sans-serif" fill="#15803d" text-anchor="middle">convex</text>
<text x="288" y="176" font-size="14" font-family="sans-serif" fill="#2a3bd1" text-anchor="middle">concave</text>
<text x="304" y="40" font-size="14" font-family="sans-serif" fill="#2a3bd1" text-anchor="middle">concave</text>
<text x="444" y="116" font-size="14" font-family="sans-serif" fill="#e8553a" text-anchor="middle">crossed</text>
<text x="488" y="252" font-size="14" font-family="sans-serif" fill="#2a3bd1" text-anchor="middle">concave</text>
<circle cx="150" cy="220" r="4" fill="#1b2160"/><text x="136" y="212" font-size="16" font-family="sans-serif" fill="#1b2160" text-anchor="middle">P</text>
<circle cx="300" cy="80" r="4" fill="#1b2160"/><text x="282" y="84" font-size="16" font-family="sans-serif" fill="#1b2160" text-anchor="middle">Q</text>
<circle cx="420" cy="230" r="4" fill="#1b2160"/><text x="432" y="222" font-size="16" font-family="sans-serif" fill="#1b2160" text-anchor="middle">R</text>
</svg>
```

### Check it by computer
```python
import random
P, Q, R = (0.0, 0.0), (4.0, 0.0), (1.0, 3.0)   # any triangle: only the line arrangement matters
cr = lambda a, b, c: (b[0]-a[0])*(c[1]-a[1]) - (b[1]-a[1])*(c[0]-a[0])
def crosses(a, b, c, d):
    return cr(a, b, c)*cr(a, b, d) < 0 and cr(c, d, a)*cr(c, d, b) < 0
def kind(S):
    if crosses(P, Q, R, S) or crosses(Q, R, S, P): return "B"
    V = [P, Q, R, S]
    signs = {cr(V[i], V[(i+1) % 4], V[(i+2) % 4]) > 0 for i in range(4)}
    return "A" if len(signs) == 1 else "C"
regions = {}
random.seed(0)
for _ in range(20000):
    S = (random.uniform(-20, 20), random.uniform(-20, 20))
    regions[(cr(P, Q, S) > 0, cr(Q, R, S) > 0, cr(R, P, S) > 0)] = kind(S)
k = list(regions.values())
print(len(regions), k.count("A"), k.count("B"), k.count("C"))  # 7 1 2 4
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Wikipedia: Quadrilateral (convex, concave and crossed)](https://en.wikipedia.org/wiki/Quadrilateral)

## A10 | num | Calculus · Riemann sums | 0.3465..0.347 | m=3 neg=0 part=A note="CMI gives full credit for 0.347 and partial credit for 0.346."
Find $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}\frac{k}{k^2+n^2}$, correct to three decimal places. (The paper gives $\ln\sqrt2\approx0.347$ among its data, and allows the answer DNE.)

### Method 1: Shortcut, pull out $1/n$ and see a Riemann sum
1. $\dfrac{k}{k^2+n^2}=\dfrac1n\cdot\dfrac{k/n}{(k/n)^2+1}$.
2. So the sum is a right-endpoint Riemann sum of $\dfrac{x}{1+x^2}$ on $[0,1]$ with $n$ equal parts.
3. The limit is $\displaystyle\int_0^1\frac{x}{1+x^2}\,dx=\tfrac12\ln(1+x^2)\Big|_0^1=\tfrac12\ln2=\ln\sqrt2\approx0.3466$.
4. **Answer: 0.347.**

### Method 2: Squeeze it between integrals
1. $\phi(x)=\dfrac{x}{1+x^2}$ rises on $[0,1]$ (its derivative $\tfrac{1-x^2}{(1+x^2)^2}\ge0$).
2. For a rising function, $\int_0^1\phi\le\frac1n\sum_{k=1}^n\phi(k/n)\le\int_0^1\phi+\frac{\phi(1)-\phi(0)}{n}$.
3. The gap is $\tfrac{1}{2n}\to0$, so the limit is $\tfrac12\ln2$.

### Check it by computer
```python
import math
n = 10**6
print(sum(k/(k*k + n*n) for k in range(1, n+1)), math.log(2)/2)  # both 0.34657...
```

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Wikipedia: Riemann sum](https://en.wikipedia.org/wiki/Riemann_sum)

## A11 | long | Algebra · rational root theorem | - | m=4 neg=0 part=A note="Typed answer on the paper: CIGNGQJD (8 letters, one per blank)"
Fill in the 8 blanks of this proof by choosing letters from the list. Equation $E_1$ is $a_4x^4+a_3x^3+a_2x^2+a_1x+a_0=0$, where all $a_i$ are integers and $a_4\neq0$. Suppose $x=\tfrac bc$ solves $E_1$, with $\gcd(b,c)=1$. Put __1__ into $E_1$ and multiply both sides by __2__ to get an equality $E_2$ between integers. Subtract the first term on the left of $E_2$ from both sides, giving $E_3$. The left side of $E_3$ is divisible by __3__, so the right side is too, which forces the coefficient __4__ to be divisible by __5__. In the same way, subtracting the __6__ term on the left of $E_2$ shows that __7__ is divisible by __8__.
Options: A $0$, B $c/b$, C $b/c$, D $b$, E $b^2$, F $b^4$, G $c$, H $c^2$, I $c^4$, J $a_0$, K $a_1$, L $a_2$, M $a_3$, N $a_4$, O second, P middle, Q last.

### Method 1: Shortcut, clear denominators and look at the two end terms
1. Blank 1 is the root itself, $b/c$ (**C**). The highest power is $x^4$, so multiplying by $c^4$ (**I**) clears every denominator: $E_2$ is $a_4b^4+a_3b^3c+a_2b^2c^2+a_1bc^3+a_0c^4=0$.
2. Move the first term $a_4b^4$ across: every term left over has a factor $c$, so the left side is divisible by $c$ (**G**), and so is $-a_4b^4$.
3. Since $\gcd(b,c)=1$, $c$ shares no factor with $b^4$, so $c$ divides the leading coefficient $a_4$ (**N**, then **G**).
4. Doing the same with the last term $a_0c^4$ (**Q**): every other term has a factor $b$, so $b$ divides $a_0c^4$, hence the constant term $a_0$ (**J**) is divisible by $b$ (**D**).
5. **Answer: CIGNGQJD.**
6. Traps: blank 3 is not $c^4$ (I), because terms like $a_3b^3c$ carry only one factor of $c$; and multiplying by $c^2$ or $c$ would leave fractions, so blank 2 must be $c^4$.

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Wikipedia: Rational root theorem](https://en.wikipedia.org/wiki/Rational_root_theorem)

## A12 | long | Inequalities · AM-GM via the exponential | - | m=4 neg=0 part=A note="Typed answer on the paper: GBEBDKGG (8 letters, one per blank)"
For positive $x_1,\dots,x_n$ let $A=\tfrac{x_1+\dots+x_n}{n}$ and $G=\sqrt[n]{x_1\cdots x_n}$. Fill in the 8 blanks of this proof that $A\ge G$. For every real $r$, $(*)$: $e^{r-1}\ge r$. Reason: equality holds at $r=$ __1__. Let $f(r)=e^{r-1}-r$. For $r$ below that value, __2__ is __3__; for $r$ above it, __4__ is __5__. Now put $r=x_i/A$ in $(*)$ for $i=1,\dots,n$ and __6__ the $n$ inequalities. The left side of the result equals __7__, which gives $A\ge G$. The argument also shows $A=G$ exactly when every $x_i/A$ equals __8__.
Options: A $f(r)$, B $f'(r)$, C $f''(r)$, D positive, E negative, F $e^{A-1}$, G $1$, H $A$, I $G$, J add, K multiply, L divide.

### Method 1: Shortcut, the tangent line $y=r$ touches $e^{r-1}$ at $r=1$
1. $e^{0}=1$, so equality in $(*)$ is at $r=1$ (**G**).
2. $f'(r)=e^{r-1}-1$ is negative for $r<1$ and positive for $r>1$ (**B, E, B, D**). So $f$ falls to its minimum $f(1)=0$ and then rises: $f\ge0$, which is $(*)$.
3. All the quantities are positive, so we may multiply the $n$ inequalities (**K**): $\prod e^{x_i/A-1}\ge\prod \dfrac{x_i}{A}$.
4. The left side is $e^{\sum x_i/A-n}=e^{n-n}=1$ (**G**), because $\sum x_i=nA$. The right side is $\dfrac{G^n}{A^n}$. So $A^n\ge G^n$, i.e. $A\ge G$.
5. Equality needs equality in every factor, so each $x_i/A=1$ (**G**): all $x_i$ equal.
6. **Answer: GBEBDKGG.**
7. Traps: adding (J) the inequalities gives $\sum e^{x_i/A-1}\ge n$, which says nothing about the product $G$. And blank 2 is about the sign of the derivative $f'$, not $f''$ ($f''>0$ everywhere, so it cannot change sign at 1).

### Check it by computer
```python
import math, random
random.seed(1)
for _ in range(5):
    x = [random.uniform(0.1, 10) for _ in range(6)]
    A = sum(x)/len(x)
    lhs = math.prod(math.exp(t/A - 1) for t in x)    # always 1
    rhs = math.prod(t/A for t in x)                  # (G/A)^n
    print(round(lhs, 12), rhs <= 1)
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Wikipedia: Inequality of arithmetic and geometric means](https://en.wikipedia.org/wiki/Inequality_of_arithmetic_and_geometric_means)

## A13 | long | Inequalities · weighted AM-GM | - | m=3 neg=0 part=A note="Typed answer on the paper: FYKAI (5 characters, one per blank)"
Now let $w_1,\dots,w_n$ be positive weights with $w_1+\dots+w_n=1$, and put $A'=w_1x_1+\dots+w_nx_n$ and $G'=x_1^{w_1}\cdots x_n^{w_n}$. Claim: $A'\ge G'$. Proof: put $r=x_i/A'$ in $e^{r-1}\ge r$; then do this to both sides of the $i$-th inequality: __1__; the same algebra as in A12 finishes the proof. Blank 2: does the equality rule from A12 (each $x_i/A'=1$) still hold? Type Y or N. Further: if we put $r=x_i$ instead, the same algebra gives __3__ $\ge G'$. We would like the left side to be $A'$, which is allowed when $A'$ is __4__. We can always reduce to that case, because scaling every $x_i$ by $c>0$ makes each side of the claim __5__.
Options: A $1$, B add $w_i$, C multiply by $w_i$, D $0$, E divide by $w_i$, F raise to the power $w_i$, G $G'$, H stays the same, I also gets multiplied by $c$, J $A'$, K $e^{A'-1}$, L $e^{A'}$.

### Method 1: Shortcut, weights become exponents
1. Raise the $i$-th inequality to the power $w_i$ (**F**): $e^{w_i(x_i/A'-1)}\ge (x_i/A')^{w_i}$. Multiplying over $i$: the left side is $e^{\sum w_ix_i/A'-\sum w_i}=e^{1-1}=1$, the right side is $G'/A'$. So $A'\ge G'$.
2. Equality needs equality in each factor, so each $x_i/A'=1$, all $x_i$ equal: the rule still holds, **Y**.
3. With $r=x_i$: $\prod e^{w_i(x_i-1)}=e^{A'-1}$, so $e^{A'-1}\ge G'$ (**K**).
4. $e^{A'-1}=A'$ when $A'=1$ (**A**), so the claim holds whenever $A'=1$.
5. Both $A'$ and $G'$ are multiplied by $c$ when every $x_i$ is (because $\sum w_i=1$) (**I**). So scale the $x_i$ to make $A'=1$, use step 4, and scale back.
6. **Answer: FYKAI.**
7. Traps: multiplying by $w_i$ (C) gives $w_ie^{x_i/A'-1}\ge w_ix_i/A'$, which is the right move for adding, not for building the product $G'$; and $e^{A'}$ (L) forgets the $-\sum w_i=-1$.

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Wikipedia: Weighted AM-GM inequality](https://en.wikipedia.org/wiki/Inequality_of_arithmetic_and_geometric_means#Weighted_AM%E2%80%93GM_inequality)

## A14 | long | Combinatorics · subset sums modulo k | - | m=4 neg=0 part=A note="Typed answer on the paper: 128,8,124,64"
Let $A=\{1,2,\dots,9\}$ and let $\Sigma(S)$ be the sum of a subset $S$ (with $\Sigma(\varnothing)=0$). Find: $N$, the number of subsets whose sum is divisible by 4, using the hint below; $k$, the next integer above 4 for which the same idea works; the elements to remove from $A$ to make it work for $k$ (in increasing order, the list with least sum if several work); and $M$, the number of subsets whose sum is divisible by $k$. Hint for $N$: remove 1 and 2, leaving $B=\{3,\dots,9\}$, and for each $T\subseteq B$ look at $\Sigma(T)$, $\Sigma(T\cup\{1\})$, $\Sigma(T\cup\{2\})$, $\Sigma(T\cup\{1,2\})$ modulo 4. Answer as four numbers separated by commas.

### Method 1: Shortcut, a removed set whose subset sums hit every residue once
1. For a fixed $T$, the four sums are $s, s+1, s+2, s+3$ with $s=\Sigma(T)$: exactly one is $\equiv0\pmod 4$.
2. Every subset of $A$ is $T$ plus one of $\varnothing,\{1\},\{2\},\{1,2\}$, so exactly a quarter of the $2^9=512$ subsets work: $N=128$.
3. The idea needs a removed set $R$ whose $2^{|R|}$ subset sums are all different modulo $k$ and cover every residue. That forces $k=2^{|R|}$, a power of 2, so the next $k$ after 4 is $k=8$.
4. For $k=8$ we need three numbers whose 8 subset sums cover $0,\dots,7$ modulo 8. $\{1,2,4\}$ works (sums $0$ to $7$). Its sum 7 is the least possible: the only other triple with sum at most 7 is $\{1,2,3\}$, where $1+2=3$ repeats. So remove 1, 2, 4.
5. Then exactly one in eight subsets works: $M=512/8=64$.
6. **Answer: 128,8,124,64.**

### Check it by computer
```python
from itertools import combinations
A = range(1, 10)
subsets = [s for r in range(10) for s in combinations(A, r)]
N = sum(sum(s) % 4 == 0 for s in subsets)
M = sum(sum(s) % 8 == 0 for s in subsets)
good = [t for t in combinations(A, 3)
        if len({sum(u) % 8 for r in range(4) for u in combinations(t, r)}) == 8]
print(N, M, min(good, key=sum))  # 128 64 (1, 2, 4)
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## A15 | long | Sets and functions · injective functions | - | m=3 neg=0 part=A note="Typed answer on the paper: DRQMOJ (6 letters for blanks 1 to 6)"
Let $g:Y\to Z$ with $Y$ nonempty. Three properties: (A) there is $f:Z\to Y$ with $f\circ g=\mathrm{id}_Y$; (B) for every set $X$ and all $h_1,h_2:X\to Y$, if $g\circ h_1=g\circ h_2$ then $h_1=h_2$; (C) $g$ is one-to-one. Proof that they are equivalent, with blanks. Paragraph 1: assume A; if $g\circ h_1=g\circ h_2$, apply the function __1__ on the __2__ of both sides; this gives $h_1=h_2$ by __3__ of composition, proving B. Paragraph 2: assume B; to prove C suppose (i) __4__, with $y_1,y_2\in Y$. Take $X=\{a\}$ and define (ii) $h_1(a)=y_1$, $h_2(a)=$ __5__. From (i) and (ii), $g\circ h_1=g\circ h_2$, so B gives __6__, proving C. Paragraph 3: assume C; for $z\in Z$, if $z=g(y)$ for some $y$, that $y$ is __7__ element of $Y$ and we set $f(z)=$ __8__; if $z$ is not of this form, let $f(z)$ be __9__ element of $Y$. Then $f\circ g=\mathrm{id}_Y$, proving A. This question asks for blanks 1 to 6.
Options: A $h_1$, B $h_2$, C $g$, D $f$, E $a$, F $y$, G a unique, H an arbitrary, I $z$, J $y_1=y_2$, K $y_1\ne y_2$, L $y_1$, M $g(y_1)=g(y_2)$, N $g(y_1)\ne g(y_2)$, O $y_2$, P commutativity, Q associativity, R left, S right.

### Method 1: Shortcut, a left inverse cancels on the left
1. From A we have $f$ (**D**). Compose on the left (**R**): $f\circ(g\circ h_1)=f\circ(g\circ h_2)$.
2. Regroup by associativity (**Q**): $(f\circ g)\circ h_1=(f\circ g)\circ h_2$, i.e. $h_1=h_2$. Composition is not commutative, so P is wrong.
3. For C we start from $g(y_1)=g(y_2)$ (**M**) and must reach $y_1=y_2$.
4. Set $h_2(a)=y_2$ (**O**). Then $g(h_1(a))=g(y_1)=g(y_2)=g(h_2(a))$, so B gives $h_1=h_2$, i.e. $y_1=y_2$ (**J**).
5. **Answer: DRQMOJ.**
6. Trap for blank 2: composing on the right, $(g\circ h_1)\circ f$, does not even make sense here, since $f$ lands in $Y$ and $h_1$ starts from $X$.

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Wikipedia: Injective function (left inverse, left cancellable)](https://en.wikipedia.org/wiki/Injective_function)

## A16 | long | Sets and functions · empty set and vacuous truth | - | m=3 neg=0 part=A note="Typed answer on the paper: GFH3 (partial credit for GFH)"
Same proof as A15. Give blanks 7, 8, 9 as letters, then one digit: if $Y$ were allowed to be empty, which paragraph (1, 2 or 3) is the first to become invalid? Type 4 if all three stay valid.

### Method 1: Shortcut, an "arbitrary element" needs an element to exist
1. $g$ is one-to-one, so if $z=g(y)$ then that $y$ is a unique element (**G**), and we set $f(z)=y$ (**F**).
2. For $z$ outside the image we pick an arbitrary element of $Y$ (**H**). Any choice works, because $f\circ g$ only uses the values on the image.
3. If $Y=\varnothing$, paragraphs 1 and 2 still hold: their statements about elements of $Y$ are vacuously true. Paragraph 3 breaks at blank 9: there is no element of $Y$ to choose (when $Z\ne\varnothing$). So the digit is 3.
4. **Answer: GFH3.**
5. A concrete case: $Y=\varnothing$, $Z=\{1\}$, $g$ the empty function. C and B hold vacuously, but there is no function $f:\{1\}\to\varnothing$, so A fails. That is exactly why the proof of C ⇒ A must use $Y\neq\varnothing$.

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Wikipedia: Vacuous truth](https://en.wikipedia.org/wiki/Vacuous_truth)
