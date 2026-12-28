---
id: cmi-2025-bsc
exam: cmi
year: 2025
subject: Mathematics (B.Sc. Hons entrance)
title: CMI 2025, B.Sc. (Hons) Mathematics and Computer Science / Mathematics and Physics entrance
paper: https://www.cmi.ac.in/admissions/sample-qp/ugmath2025.pdf
source: official
status: unverified
key: Every answer was checked against CMI's own draft solutions and Part A answer key for the exam of 24 May 2025 (https://www.cmi.ac.in/admissions/sample-qp/ugmath2025-solutions.pdf, comments were invited until 8 June 2025); CMI has not posted a separate final version, so the answers here are marked unofficial.
marking: Part A, 40 points in 17 type-in questions numbered 2 to 18, no negative marks; it is used for screening (Part B is sure to be graded at 24 or more in Part A, or for the top 400 in Part A). Part B, 80 points in 6 problems with full written proofs (12, 12, 12, 12, 16 and 16 points). At least 2 hours are advised for Part B.
notes: Questions are restated in our own words; open CMI's paper for the exact wording. The paper numbers Part A from 2; here they are A2 to A18 and B1 to B6. Answers that are lists or letter codes (for example 2,7,9 or CADHBBIIK) are shown in full in the solution. CMI's draft says two things about Part B4(c): the words "codomain the set of integers" were missing on the exam paper, and the request to find infinitely many r was taken off the exam, so one r earned full credit.
---

## A2 | num | Probability · counting outcomes | 2 | m=1 neg=0 part=A note="Answers to A2 to A5 are percentages rounded to the nearest integer (1/3 is typed 33)."
Let $S=\{1,2,\dots,100\}$ and pick $x\in S$ uniformly at random. Split $S$ into $S_1=\{s\in S: s\le x\}$ and $S_2=\{s\in S: s>x\}$. What is the probability (as a percentage, rounded to the nearest integer) that the number 50 lies in a part that has exactly 60 elements?

### Method 1: Shortcut, list the two ways it can happen
1. $|S_1|=x$ and $|S_2|=100-x$.
2. If 50 is in $S_1$ and $|S_1|=60$: $x=60$, and indeed $50\le 60$. One value.
3. If 50 is in $S_2$ and $|S_2|=60$: $x=40$, and indeed $50>40$. One value.
4. Two good values out of 100: probability $2\%$. **Answer: 2.**
5. The trap: forgetting to check that 50 really is in the part of size 60. Both checks pass here, but for, say, size 30 neither would ($x=30$ puts 50 in $S_2$, and $x=70$ puts 50 in $S_1$).

### Check it by computer
```python
good = sum(1 for x in range(1, 101)
           if (50 <= x and x == 60) or (50 > x and 100 - x == 60))
print(good)  # 2, out of 100, so 2%
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Wikipedia: Discrete uniform distribution](https://en.wikipedia.org/wiki/Discrete_uniform_distribution)

## A3 | num | Probability · counting outcomes | 40 | m=1 neg=0 part=A
Same set-up as A2. What is the probability (percentage, nearest integer) that $20\in S_1$ and $60\in S_2$?

### Method 1: Shortcut, turn each condition into a bound on x
1. $20\in S_1$ means $20\le x$.
2. $60\in S_2$ means $60>x$, so $x\le 59$.
3. $x\in\{20,\dots,59\}$: 40 values, so $40\%$. **Answer: 40.**
4. The trap: counting $60-20=40$ for the wrong reason, or writing $x\le 60$ (which gives 41). The strict inequality in $S_2$ matters.

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Wikipedia: Discrete uniform distribution](https://en.wikipedia.org/wiki/Discrete_uniform_distribution)

## A4 | num | Probability · counting outcomes | 60 | m=1 neg=0 part=A
Same set-up as A2. What is the probability (percentage, nearest integer) that 20 and 60 land in the same part, that is, both in $S_1$ or both in $S_2$?

### Method 1: Shortcut, count each case
1. Both in $S_1$: need $60\le x$, so $x\in\{60,\dots,100\}$, 41 values.
2. Both in $S_2$: need $20>x$, so $x\in\{1,\dots,19\}$, 19 values.
3. The cases cannot overlap, so $41+19=60$ values, $60\%$. **Answer: 60.**

### Method 2: Complement
1. They are split exactly when $20\le x\le 59$, which is A3's event ($20\in S_1$, $60\in S_2$); the other split ($60\in S_1$, $20\in S_2$) is impossible because $S_1$ holds the small numbers.
2. So the probability is $100\%-40\%=60\%$.

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Wikipedia: Complementary event](https://en.wikipedia.org/wiki/Complementary_event)

## A5 | num | Probability · counting outcomes | 79 | m=2 neg=0 part=A
Same set-up as A2. What is the probability (percentage, nearest integer) that $|S_1|\cdot|S_2|>900$?

### Method 1: Shortcut, solve the quadratic inequality
1. $|S_1|\cdot|S_2|=x(100-x)$, so we need $x^2-100x+900<0$.
2. The roots are $x=10$ and $x=90$ (since $10\cdot 90=900$ and $10+90=100$).
3. The inequality holds strictly between them: $x\in\{11,\dots,89\}$, 79 values, so $79\%$. **Answer: 79.**
4. The trap: including $x=10$ or $x=90$, where the product is exactly 900, not more.

### Check it by computer
```python
print(sum(1 for x in range(1, 101) if x * (100 - x) > 900))  # 79
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Wikipedia: Quadratic function](https://en.wikipedia.org/wiki/Quadratic_function)

## A6 | num | Coordinate geometry · distance to a plane | 9 | m=3 neg=0 part=A
Let $P=(a,b,c)$ be the point of the plane $3x+5y-7z=9$ nearest to $(8,12,-13)$. Give the integer nearest to $a^2+b^2+c^2$.

### Method 1: Shortcut, drop the perpendicular along the normal
1. The nearest point is reached by moving from $Q=(8,12,-13)$ along the normal $n=(3,5,-7)$, so $P=Q-\lambda n$ for some $\lambda$.
2. At $Q$ the left side is $3\cdot 8+5\cdot 12-7\cdot(-13)=24+60+91=175$, and $n\cdot n=9+25+49=83$.
3. Moving by $-\lambda n$ changes the left side by $-83\lambda$, so $175-83\lambda=9$ gives $\lambda=2$.
4. $P=(8,12,-13)-2(3,5,-7)=(2,2,1)$, and $a^2+b^2+c^2=4+4+1=9$. **Answer: 9.**

### Method 2: Check the answer directly
1. $(2,2,1)$ is on the plane: $6+10-7=9$.
2. $Q-P=(6,10,-14)=2(3,5,-7)$ is parallel to the normal, so $PQ$ is perpendicular to the plane. Both conditions fix the nearest point uniquely.

### Check it by computer
```python
import numpy as np
Q, n = np.array([8, 12, -13]), np.array([3, 5, -7])
lam = (Q @ n - 9) / (n @ n)
P = Q - lam * n
print(P, P @ P)  # [2. 2. 1.] 9.0
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Wikipedia: Distance from a point to a plane](https://en.wikipedia.org/wiki/Distance_from_a_point_to_a_plane)

## A7 | num | Calculus · limits and L'Hôpital's rule | 1.41 | m=4 neg=0 part=A note="Typed to two decimal places; the paper allowed DNE if the limit does not exist."
Find, correct to two decimal places (or say it does not exist),
$$\lim_{t\to 0^+}\left(\lim_{x\to 0^+}\frac{\ln(1+tx)}{\displaystyle\int_0^x\sqrt{e^u-\cos t\,\cos u}\;du}\right).$$

### Method 1: Shortcut, differentiate top and bottom at x = 0
1. Fix a small $t>0$. As $x\to0^+$ the top $\ln(1+tx)$ and the bottom (an integral over a shrinking interval) both tend to 0.
2. Derivatives in $x$: the top gives $\dfrac{t}{1+tx}\to t$; the bottom gives, by the fundamental theorem of calculus, $\sqrt{e^x-\cos t\cos x}\to\sqrt{1-\cos t}$.
3. So the inner limit is $\dfrac{t}{\sqrt{1-\cos t}}$.
4. Use $1-\cos t=2\sin^2\tfrac t2$: the inner limit is $\dfrac{t}{\sqrt2\,\sin(t/2)}=\sqrt2\cdot\dfrac{t/2}{\sin(t/2)}\to\sqrt2$ as $t\to0^+$.
5. $\sqrt2=1.414\ldots$ **Answer: 1.41.**

### Method 2: Why L'Hôpital's rule is allowed here
1. The rule needs: top and bottom tend to 0; both are differentiable near 0 with the bottom's derivative non-zero; the ratio of derivatives has a limit.
2. For $0<t<2\pi$, $1-\cos t>0$, so the integrand is continuous and positive near $u=0$. Then the bottom is differentiable with a positive derivative there.
3. The ratio of derivatives tends to $t/\sqrt{1-\cos t}$, so all hypotheses hold and step 3 of Method 1 is justified.
4. The order of limits matters: for $t\to0^-$ the same formula tends to $-\sqrt2$ (because $t<0$ while the square root is positive). That is why the paper asks for $t\to0^+$ only.

### Check it by computer
```python
from mpmath import mp, quad, sqrt, exp, cos, log
mp.dps = 30
def inner(t, x):
    return log(1 + t*x) / quad(lambda u: sqrt(exp(u) - cos(t)*cos(u)), [0, x])
for t in [0.1, 0.01, 0.001]:
    print(t, inner(t, mp.mpf(t)**3))  # tends to 1.41421...
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Wikipedia: L'Hôpital's rule](https://en.wikipedia.org/wiki/L%27H%C3%B4pital%27s_rule)

## A8 | num | Geometry · locus of a fixed angle | 2 | m=1 neg=0 part=A note="Type the number of the choice."
Points $A$ and $B$ on a sheet of paper are 10 apart. A fly walks from $A$ to $B$ so that for every other point $P$ on its path, $\angle APB=\alpha$, where $\alpha$ is the angle opposite the side 4 in a 3-4-5 triangle. The path is part of which curve? Choices: 1 a straight line, 2 a circle, 3 an ellipse, 4 a parabola, 5 a hyperbola, 6 none of these.

### Method 1: Shortcut, angles in the same segment
1. By the inscribed angle theorem, all points on one arc of a circle through $A$ and $B$ see the chord $AB$ under the same angle.
2. Conversely, the points on one side of $AB$ that see $AB$ under a fixed angle $\alpha$ fill exactly one such arc.
3. The fly walks continuously from $A$ to $B$, so its path is part of a circle. **Answer: 2 (a circle).**
4. Why not the others: a straight line through $A$ and $B$ would give angle $180^\circ$ or $0^\circ$, not $\alpha$; an ellipse with foci $A,B$ keeps $PA+PB$ fixed, not the angle.

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Wikipedia: Inscribed angle](https://en.wikipedia.org/wiki/Inscribed_angle)

## A9 | num | Geometry · maximum area on an arc | 50 | m=3 neg=0 part=A
In A8, look at the triangle $APB$ for each point $P$ on the fly's path. What is the largest possible area?

### Method 1: Shortcut, the top of the arc is farthest from AB
1. The base $AB=10$ is fixed, so the area is largest when $P$ is farthest from $AB$: the midpoint of the arc, where $PA=PB$.
2. There the altitude from $P$ bisects $\alpha$ and $AB$, so the height is $h=\dfrac{5}{\tan(\alpha/2)}$.
3. In the 3-4-5 triangle, $\sin\alpha=\tfrac45$, $\cos\alpha=\tfrac35$, so $\tan\dfrac\alpha2=\dfrac{\sin\alpha}{1+\cos\alpha}=\dfrac{4/5}{8/5}=\dfrac12$.
4. $h=10$, so the area is $\tfrac12\cdot10\cdot10=50$. **Answer: 50.**

### Method 2: Use the circle itself
1. Chord $AB=10$ subtends angle $\alpha$ at the circle, so the radius is $R=\dfrac{AB}{2\sin\alpha}=\dfrac{10}{8/5}=\dfrac{25}{4}$.
2. The centre is at distance $\sqrt{R^2-25}=\sqrt{\tfrac{625}{16}-\tfrac{400}{16}}=\tfrac{15}{4}$ from $AB$, on the same side as the arc (because $\alpha<90^\circ$).
3. The farthest point of the arc from $AB$ is at height $\tfrac{15}{4}+\tfrac{25}{4}=10$, giving area 50 again.

```figure The fly's path is an arc of a circle through A and B. The highest point P of the arc, straight above the midpoint of AB, gives the largest triangle: height 10 over a base of 10.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arc of a circle through A and B with the apex P at height 10 above the base AB of length 10, and the triangle APB drawn">
<rect width="560" height="300" fill="#f7f8fe"/>
<path d="M160 270 A150 150 0 1 1 400 270" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="120" y1="270" x2="440" y2="270" stroke="#64748b" stroke-width="1.5"/>
<polygon points="160,270 280,30 400,270" fill="#e8553a" fill-opacity="0.12" stroke="#e8553a" stroke-width="2"/>
<line x1="280" y1="30" x2="280" y2="270" stroke="#1b2160" stroke-width="1.5" stroke-dasharray="5 4"/>
<circle cx="280" cy="180" r="3" fill="#64748b"/>
<text x="292" y="184" font-size="13" font-family="sans-serif" fill="#64748b">centre</text>
<circle cx="160" cy="270" r="4" fill="#1b2160"/><text x="144" y="290" font-size="16" font-family="sans-serif" fill="#1b2160">A</text>
<circle cx="400" cy="270" r="4" fill="#1b2160"/><text x="406" y="290" font-size="16" font-family="sans-serif" fill="#1b2160">B</text>
<circle cx="280" cy="30" r="4" fill="#1b2160"/><text x="290" y="24" font-size="16" font-family="sans-serif" fill="#1b2160">P</text>
<text x="252" y="292" font-size="14" font-family="sans-serif" fill="#1b2160">AB = 10</text>
<text x="288" y="222" font-size="14" font-family="sans-serif" fill="#1b2160">h = 10</text>
<text x="440" y="120" font-size="14" font-family="sans-serif" fill="#2a3bd1">fly's path</text>
<text x="440" y="138" font-size="14" font-family="sans-serif" fill="#2a3bd1">radius 25/4</text>
</svg>
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Wikipedia: Inscribed angle](https://en.wikipedia.org/wiki/Inscribed_angle)

## A10 | long | Calculus · nearest point on a curve | - | m=2 neg=0 part=A note="Typed answer on the paper: 2,7,9"
$C$ is the curve $y=x^2$ for $0\le x\le 2$, and $P=(9,-3)$. The $x$-coordinate of the point of $C$ nearest to $P$ satisfies $ax^3+bx=c$ with integers $a,b,c$ and $\gcd(a,b,c)=1$. Give $a,b,c$.

### Method 1: Shortcut, differentiate the squared distance
1. The squared distance from $(x,x^2)$ to $P$ is $f(x)=(x-9)^2+(x^2+3)^2$.
2. $f'(x)=2(x-9)+4x(x^2+3)=4x^3+14x-18$.
3. Setting $f'(x)=0$ and dividing by 2: $2x^3+7x=9$, with $\gcd(2,7,9)=1$. **Answer: 2,7,9.**

### Method 2: The normal line passes through P
1. At $(x,x^2)$ the tangent has slope $2x$, so the line to the nearest point $P$ must have slope $-\dfrac1{2x}$.
2. $\dfrac{x^2+3}{x-9}=-\dfrac1{2x}$ gives $2x^3+6x=-x+9$, that is $2x^3+7x=9$ again.
3. A side remark from CMI's draft: $x=1$ is the nearest point, so any equation $ax^3+bx=c$ with $a+b=c$ and $\gcd 1$ (such as $x^3+x=2$) is also satisfied by it; the expected answer is $2,7,9$.

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Wikipedia: Normal (geometry)](https://en.wikipedia.org/wiki/Normal_(geometry))

## A11 | long | Calculus · extreme values on an interval | - | m=3 neg=0 part=A note="Typed answer on the paper: 80,98"
With $C$ and $P$ as in A10, let $d$ be the least and $D$ the greatest distance from $P$ to a point of $C$. Give the integers nearest to $d^2$ and to $D^2$.

### Method 1: Shortcut, critical point and end points
1. From A10, the critical points solve $2x^3+7x-9=0$, which factors as $(x-1)(2x^2+2x+9)=0$; the quadratic has discriminant $4-72<0$, so $x=1$ is the only one.
2. Compare $f(x)=(x-9)^2+(x^2+3)^2$ at $x=0,1,2$: $f(0)=81+9=90$, $f(1)=64+16=80$, $f(2)=49+49=98$.
3. A continuous function on $[0,2]$ takes its extremes at critical points or end points, so $d^2=80$ and $D^2=98$. **Answer: 80,98.**
4. The trap: taking $D^2=90$ from the left end; the right end is farther.

### Check it by computer
```python
import numpy as np
x = np.linspace(0, 2, 200001)
f = (x - 9)**2 + (x**2 + 3)**2
print(round(f.min(), 4), round(f.max(), 4), x[f.argmin()])  # 80.0 98.0 1.0
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Wikipedia: Extreme value theorem](https://en.wikipedia.org/wiki/Extreme_value_theorem)

## A12 | num | Combinatorics · stars and bars | 222 | m=4 neg=0 part=A
Count the ordered integer tuples $(a,n_1,n_2,n_3,n_4)$ with $a>0$, every $n_i\ge-1$, and $a^2+n_1+n_2+n_3+n_4=5$.

### Method 1: Shortcut, shift to non-negative variables
1. Put $m_i=n_i+1\ge0$. The equation becomes $m_1+m_2+m_3+m_4=9-a^2$.
2. We need $9-a^2\ge0$, so $a\in\{1,2,3\}$.
3. Stars and bars: the number of non-negative solutions of $m_1+\dots+m_4=k$ is $\binom{k+3}{3}$.
4. $a=1$: $k=8$, $\binom{11}{3}=165$. $a=2$: $k=5$, $\binom{8}{3}=56$. $a=3$: $k=0$, $\binom33=1$.
5. Total $165+56+1=222$. **Answer: 222.**
6. The trap: stopping at $a\le2$ because $a^2\le5$. With the $n_i$ allowed to be $-1$, $a=3$ still works ($9-4=5$).

### Check it by computer
```python
from itertools import product
print(sum(1 for a in range(1, 10) for n in product(range(-1, 12), repeat=4)
          if a*a + sum(n) == 5))  # 222
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Wikipedia: Stars and bars](https://en.wikipedia.org/wiki/Stars_and_bars_(combinatorics))

## A13 | long | Algebra · factor theorem | - | m=3 neg=0 part=A note="Typed answer on the paper: CADHBBIIK (9 letters, one per blank)"
Fill in the 9 blanks of this proof by choosing letters from the list. Claim: if $a\ne b$ are both roots of a polynomial $p(x)$, then $p(x)$ is a multiple of $(x-a)(x-b)$. Proof: long division gives $p(x)=(x-a)q(x)+$ __1__, where __1__ is a constant. Putting $x=$ __2__ gives $r=$ __3__, so __4__ is a multiple of $(x-a)$. Putting $x=$ __5__ next shows that __6__ is a root of __7__. Repeating the first two steps for $q(x)$ shows that __8__ is a multiple of __9__, which finishes the proof.
Options: A $a$, B $b$, C $r$, D $0$, E $q(a)$, F $q(b)$, G $q(r)$, H $p(x)$, I $q(x)$, J $(x-a)$, K $(x-b)$, L $(x-r)$.

### Method 1: Shortcut, the factor theorem used twice
1. Dividing by a degree-1 polynomial leaves a constant remainder; the proof calls it $r$, so blank 1 is **C**.
2. Put $x=a$ (**A**): $p(a)=0$ and $(a-a)q(a)=0$, so $r=0$ (**D**). Hence $p(x)=(x-a)q(x)$ (**H**) is a multiple of $(x-a)$.
3. Put $x=b$ (**B**): $0=p(b)=(b-a)q(b)$, and $b-a\neq0$, so $q(b)=0$. That is, $b$ (**B**) is a root of $q(x)$ (**I**).
4. The same two steps for $q$ show $q(x)$ (**I**) is a multiple of $(x-b)$ (**K**), so $p(x)=(x-a)(x-b)\,s(x)$.
5. **Answer: CADHBBIIK.**
6. Traps: blank 6 is the number $b$, not $q(b)$ (F); and the step "$b-a\ne0$" is exactly where the roots must be distinct.

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Wikipedia: Factor theorem](https://en.wikipedia.org/wiki/Factor_theorem)

## A14 | long | Algebra · symmetric polynomials and roots of unity | - | m=2 neg=0 part=A note="Typed answer on the paper: ABI (3 letters)"
Assume the two-variable factor theorem: if $P(f(y),y)=0$ for all $y$, then $P(x,y)=(x-f(y))\,Q(x,y)$ for some polynomial $Q$. Let $A(x,y)$ be symmetric ($A(x,y)=A(y,x)$), let $\omega=e^{2\pi i/3}$, and suppose $A(\omega y,y)=0$. Fill the blanks: $A$ is a multiple of __1__; so it is also a multiple of __2__; so $A$ must be a multiple of the integer-coefficient polynomial __3__.
Options: A $(x-\omega y)$, B $(y-\omega x)$, C $(x+\omega y)$, D $(y+\omega x)$, E $(x+y)$, F $x^2-2xy+y^2$, G $x^2-xy+y^2$, H $x^2+y^2$, I $x^2+xy+y^2$, J $x^2+2xy+y^2$.

### Method 1: Shortcut, use the symmetry, then multiply the two factors
1. $A(\omega y,y)=0$ with $f(y)=\omega y$ gives the factor $(x-\omega y)$: blank 1 is **A**.
2. Swap the roles of $x$ and $y$: $A(x,\omega x)=A(\omega x,x)=0$, so $(y-\omega x)$ is also a factor: blank 2 is **B**. These two factors are different, so (as in A13) $A$ is a multiple of their product.
3. $(x-\omega y)(y-\omega x)=xy-\omega x^2-\omega y^2+\omega^2xy=-\omega(x^2+y^2)+(1+\omega^2)xy$.
4. Since $1+\omega+\omega^2=0$, $1+\omega^2=-\omega$, so the product is $-\omega(x^2+xy+y^2)$. Dividing by the constant $-\omega$: blank 3 is **I**.
5. **Answer: ABI.**
6. Trap: $x^2-xy+y^2$ (G) is the matching factor for $-\omega$ (sixth roots of unity), not for $\omega$.

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols('x y')
w = sp.Rational(-1, 2) + sp.sqrt(3)*sp.I/2
print(sp.simplify(sp.expand((x - w*y)*(y - w*x) / (-w))))  # x**2 + x*y + y**2
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Wikipedia: Root of unity](https://en.wikipedia.org/wiki/Root_of_unity)

## A15 | long | Number theory · infinite descent | - | m=4 neg=0 part=A note="Typed answer on the paper: BG39E339J3 (10 characters, letters or digits)"
Claim: the only integer solution of $x^2+y^2=105z^2$ is $x=y=z=0$. Fill the 10 blanks (blanks 3, 4, 6, 7, 8 and 10 take a digit 0 to 9, the rest a letter). Take an integer solution with the __1__ possible value of $|x|+|y|+|z|$. Squares leave remainder 0 or 1 on division by 3, so the remainders of the two terms of $x^2+y^2$ are $0+0$, $0+1$, $1+0$ or $1+1$. Hence __2__ must be divisible by __3__. So $x^2+y^2$ is divisible by __4__. So __5__ is divisible by __6__, because 105 is divisible by __7__ but not by __8__. Now __9__ $x,y,z$ by __10__ gives another solution, which contradicts the first sentence unless $x=y=z=0$.
Options: A largest, B smallest, C $x$, D $y$, E $z$, F $x$ or $y$, G both $x$ and $y$, H $x$ or $y$ or $z$, I all of $x,y,z$, J dividing, K multiplying.

### Method 1: Shortcut, infinite descent with the prime 3
1. Start from a solution with the **smallest** $|x|+|y|+|z|$ (blank 1 **B**).
2. $105z^2$ is divisible by 3, so $x^2+y^2\equiv0\pmod 3$. Of the four remainder sums only $0+0$ works ($1$ and $2$ are not multiples of 3). So **both $x$ and $y$** (**G**) are divisible by **3**.
3. Then $x^2$ and $y^2$ are multiples of 9, so $x^2+y^2$ is divisible by **9**.
4. So $9\mid105z^2$. Since $105=3\cdot5\cdot7$ is divisible by **3** but not by **9**, $3\mid z^2$, so $z$ (**E**) is divisible by **3**.
5. **Dividing** (**J**) $x,y,z$ by **3** gives a solution with a smaller sum, unless all are 0.
6. **Answer: BG39E339J3.**

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Wikipedia: Proof by infinite descent](https://en.wikipedia.org/wiki/Proof_by_infinite_descent)

## A16 | long | Number theory · quadratic residues | - | m=2 neg=0 part=A note="Typed answer on the paper: CJ"
Does A15's argument, with 3 replaced by 5 or by 7, prove the same claim for the same equation $x^2+y^2=105z^2$? Choose one of A (works for 5 and for 7), B (works for 5 but not 7), C (works for 7 but not 5), D (works for neither). Then list, in increasing order, the letters of every equality below that you do not meet while deciding: E $0+1=1$, F $1+1=2$, G $1+2=3$, H $1+4=5$, I $2+2=4$, J $3+3=6$, K $4+4=8$.

### Method 1: Shortcut, list the square remainders
1. Remainders of squares mod 5: $\{0,1,4\}$. Mod 7: $\{0,1,2,4\}$.
2. Mod 5 the pairs of non-zero square remainders give $1+1=2$, $1+4=5$, $4+4=8$; and $1+4=5\equiv0$. So $x^2+y^2$ can be a multiple of 5 without $x,y$ being multiples of 5 (for example $1^2+2^2=5$). The argument fails for 5.
3. Mod 7 the sums of two of $\{0,1,2,4\}$ are $0+1$, $0+2$, $0+4$, $1+1=2$, $1+2=3$, $1+4=5$, $2+2=4$, $2+4=6$, $4+4=8\equiv1$. None of the non-zero pairs is a multiple of 7, so $x,y$ must both be multiples of 7; and $105=3\cdot5\cdot7$ is divisible by 7 but not 49. The argument works for 7. So the option is **C**.
4. Equalities met: E, F, H, K (mod 5 and mod 7), G and I (mod 7). The one never met is $3+3=6$ (**J**), because 3 is a square remainder neither mod 5 nor mod 7.
5. **Answer: CJ.**

### Check it by computer
```python
for m in (5, 7):
    sq = sorted({k*k % m for k in range(m)})
    bad = [(a, b) for a in sq for b in sq if a and b and (a + b) % m == 0]
    print(m, sq, "fails" if bad else "works", bad)
# 5 [0, 1, 4] fails [(1, 4), (4, 1)]
# 7 [0, 1, 2, 4] works []
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Wikipedia: Quadratic residue](https://en.wikipedia.org/wiki/Quadratic_residue)

## A17 | long | Calculus · limits of derivatives | - | m=2 neg=0 part=A note="Typed answer on the paper: BEGEJ (5 letters)"
A function $f$ on $\mathbb R$ satisfies (A) $f$ is differentiable, (B) $f$ is increasing, (C) $0<f(x)\le1$ for every $x$. Suppose $\lim_{x\to\infty}f'(x)=L$, a real number. Fill the blanks of the proof that $L=0$: by condition __1__, $L$ must be __2__ __3__. If $L\ne0$, pick $N$ so large that for $x$ __4__ $N$, $f'(x)\ge$ __5__.
Options (shared with A18): A (A), B (B), C (C), D $=$, E $\ge$, F $\le$, G $0$, H $1/2$, I $1$, J $L/2$, K $2L$, L $L$, M $N+\tfrac L2$, N $N+L$, O $N+2L$, P $N+\tfrac2L$, Q $N+\tfrac1L$, R $N+\tfrac1{2L}$, S mean value theorem, T extreme value theorem, U intermediate value theorem, V fundamental theorem of calculus.

### Method 1: Shortcut, an increasing function has a non-negative slope
1. $f$ increasing (**B**) gives $f'(x)\ge0$ everywhere, so the limit $L$ is $\ge$ (**E**) $0$ (**G**).
2. If $L\ne0$ then $L>0$. Since $f'(x)\to L$, for all $x\ge N$ (**E**) the derivative is within $L/2$ of $L$, so $f'(x)\ge L/2$ (**J**).
3. **Answer: BEGEJ.**
4. Trap: choosing $L$ (L) for blank 5. The derivative only gets close to $L$; it may stay below $L$ for ever, so we need a margin, and $L/2$ is the standard choice.

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Wikipedia: Monotonic function](https://en.wikipedia.org/wiki/Monotonic_function)

## A18 | long | Calculus · mean value theorem | - | m=2 neg=0 part=A note="Typed answer on the paper: SPC (VPC was also accepted)"
Continue A17's proof with the same options: by the theorem __6__, for every $x\ge$ __7__, condition __8__ fails, a contradiction.

### Method 1: Shortcut, a slope of at least L/2 for a run of 2/L raises f by 1
1. By the **mean value theorem** (**S**), for $x>N$ there is a $c\in(N,x)$ with $f(x)-f(N)=f'(c)(x-N)\ge\tfrac L2(x-N)$.
2. For $x\ge N+\tfrac2L$ (**P**) this gives $f(x)\ge f(N)+1>1$, since $f(N)>0$.
3. That breaks condition (C) (**C**), $f(x)\le1$. **Answer: SPC.**
4. CMI's draft also accepts V (fundamental theorem of calculus): $f(x)-f(N)=\int_N^x f'(t)\,dt\ge\tfrac L2(x-N)$ gives the same bound when $f'$ is integrable.
5. Traps: $N+\tfrac1L$ (Q) only gives $f(x)\ge f(N)+\tfrac12$, which need not exceed 1; and the intermediate value theorem (U) says nothing about how much $f$ grows.

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Wikipedia: Mean value theorem](https://en.wikipedia.org/wiki/Mean_value_theorem)
