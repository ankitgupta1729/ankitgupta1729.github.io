---
id: isi-2024-uga
exam: isi-cmi
year: 2024
subject: Mathematics (B.Stat and B.Math, test code UGA)
title: ISI Admission Test 2024, B.Stat/B.Math UGA (multiple choice)
paper: https://admission.isical.ac.in/PreviousQuestion/BStat-BMath-UGA-2024.pdf
source: official
status: unverified
key: We could not find an answer key from ISI for the 2024 UGA paper, so every answer here is our own worked solution (Unofficial key), checked by computer where a calculation allows.
marking: 30 multiple-choice questions, each with exactly one correct option, in 2 hours. The posted paper does not state the marks for right and wrong answers, and we found no official statement of the 2024 marking scheme.
notes: This is the paper ISI posts among its previous question papers as the 2024 B.Stat/B.Math UGA test (it carries no cover page; its questions mention the year 2024). Questions are restated in our own words; the figures of Q9 and Q27 are described in words. Open the official paper for the exact wording.
---

## Q1 | mcq | Algebra · geometric series of fifth roots | d
Let $x=1+\sqrt[5]{2}+\sqrt[5]{4}+\sqrt[5]{8}+\sqrt[5]{16}$. Find $\left(1+\frac1x\right)^{30}$.
- $2$
- $5$
- $32$
- $64$

### Method 1: Shortcut, sum the geometric progression
1. Put $t=\sqrt[5]{2}$, so $t^5=2$. Then $x=1+t+t^2+t^3+t^4=\dfrac{t^5-1}{t-1}=\dfrac{1}{t-1}$.
2. So $\frac1x=t-1$ and $1+\frac1x=t$.
3. $\left(1+\frac1x\right)^{30}=t^{30}=(t^5)^6=2^6=64$. **Answer (d).**
4. (a) and (c) are $t^5$ and $t^{25}$: they come from using the wrong power of $t$. (b) has no link to powers of $2$.

### Check it by computer
```python
t = 2 ** 0.2
x = 1 + t + t**2 + t**3 + t**4
print(round((1 + 1/x) ** 30, 6))  # 64.0
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Geometric series (Wikipedia)](https://en.wikipedia.org/wiki/Geometric_series)

## Q2 | mcq | Probability · divisibility by an lcm | b
A number $j$ is picked uniformly at random from $\{1,2,\dots,2024\}$. What is the probability that $j$ is divisible by both $9$ and $15$?
- $\frac{1}{23}$
- $\frac{1}{46}$
- $\frac{1}{44}$
- $\frac{1}{253}$

### Method 1: Shortcut, divisible by both means divisible by the lcm
1. $\operatorname{lcm}(9,15)=45$, so we count multiples of $45$ up to $2024$.
2. $45\times44=1980\le2024<2025=45\times45$, so there are $44$ such numbers.
3. Probability $=\frac{44}{2024}=\frac{1}{46}$, since $2024=44\times46$. **Answer (b).**
4. (a) is twice the answer. (c) is $\frac{46}{2024}$: it swaps the two factors of $2024=44\times46$. (d) is $\frac{8}{2024}$, far too few multiples: using $9\times15=135$ in place of the lcm still gives $14$ multiples, so (d) fits no correct count.

### Check it by computer
```python
from fractions import Fraction
print(Fraction(sum(1 for j in range(1, 2025) if j % 9 == 0 and j % 15 == 0), 2024))  # 1/46
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Least common multiple (Wikipedia)](https://en.wikipedia.org/wiki/Least_common_multiple)

## Q3 | mcq | Combinatorics · strings with no two adjacent 2s | c
$S_n$ is the set of $n$-digit numbers whose digits are all $1$ or $2$, with no two $2$s next to each other (so $112\in S_3$ but $221\notin S_3$). How many elements does $S_{10}$ have?
- $512$
- $256$
- $144$
- $89$

### Method 1: Shortcut, a Fibonacci recurrence
1. Let $a_n=|S_n|$. Split by the first digit: if it is $1$, the rest is any good string of length $n-1$; if it is $2$, the next digit must be $1$ and the rest is any good string of length $n-2$.
2. So $a_n=a_{n-1}+a_{n-2}$ with $a_1=2$ ($1,2$) and $a_2=3$ ($11,12,21$).
3. The sequence runs $2,3,5,8,13,21,34,55,89,144$, so $a_{10}=144$. **Answer (c).**
4. (d) $89$ is $a_9$, one step short. (a) and (b) are $2^9$ and $2^8$, counts that ignore the rule.

### Check it by computer
```python
from itertools import product
print(sum(1 for s in product('12', repeat=10) if '22' not in ''.join(s)))  # 144
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Fibonacci number, combinatorial uses (Wikipedia)](https://en.wikipedia.org/wiki/Fibonacci_sequence#Combinatorics)

## Q4 | mcq | Probability · binomial distribution | a
A test has $30$ true-or-false questions. A student knows the answers to $20$ of them and guesses the other $10$ at random. What is the probability that the student gets exactly $24$ answers right?
- $\frac{105}{2^9}$
- $\frac{105}{2^8}$
- $\frac{105}{2^{10}}$
- $\frac{4}{2^{10}}$

### Method 1: Shortcut, exactly 4 lucky guesses
1. The $20$ known answers are right, so the student needs exactly $4$ right out of the $10$ guesses.
2. Each guess is right with probability $\frac12$, independently: $P=\binom{10}{4}\frac{1}{2^{10}}=\frac{210}{2^{10}}$.
3. Cancel a $2$: $\frac{210}{2^{10}}=\frac{105}{2^9}$. **Answer (a).**
4. (c) forgets that $\binom{10}{4}=210$, not $105$. (b) cancels one $2$ too many. (d) counts only $4$ ways instead of $\binom{10}{4}$.

### Check it by computer
```python
from fractions import Fraction
from math import comb
print(Fraction(comb(10, 4), 2**10), Fraction(105, 2**9))  # 105/512 105/512
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Binomial distribution (Wikipedia)](https://en.wikipedia.org/wiki/Binomial_distribution)

## Q5 | mcq | Geometry · right triangle with sides in geometric progression | b
$T$ is a right-angled triangle whose three side lengths are in geometric progression. Let $n(T)$ be the number of sides of $T$ whose length is an integer. What is the largest possible value of $n(T)$?
- $0$
- $1$
- $2$
- $3$

### Method 1: Shortcut, the ratio is forced to be irrational
1. Write the sides as $a,ar,ar^2$ with $r>1$; the hypotenuse is $ar^2$. Pythagoras: $a^2+a^2r^2=a^2r^4$, so $r^4=r^2+1$ and $r^2=\frac{1+\sqrt5}{2}$.
2. Then $r^2$ is irrational, and so is $r$ (if $r$ were rational, $r^2$ would be too).
3. The ratio of any two sides is $r$, $r^2$ or $r^{-1},r^{-2}$, all irrational. Two integer sides would have a rational ratio, so at most one side is an integer.
4. One is possible: take $a=1$, sides $1,\sqrt{\varphi},\varphi$ with $\varphi=\frac{1+\sqrt5}2$. So the maximum is $1$. **Answer (b).**
5. (c) and (d) need a rational ratio between sides, which step 3 rules out. (a) is beaten by the example in step 4.

### Check it by computer
```python
import sympy as sp
r2 = sp.symbols('r2', positive=True)
print(sp.solve(sp.Eq(r2**2, r2 + 1), r2))  # [1/2 + sqrt(5)/2], irrational
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Kepler triangle (Wikipedia)](https://en.wikipedia.org/wiki/Kepler_triangle)

## Q6 | mcq | Inequalities · Cauchy–Schwarz | b
Let $x_1,x_2,\dots,x_n\ge0$ with $\sum_{i=1}^n x_i=1$. What is the largest possible value of $\sum_{i=1}^n\sqrt{x_i}$?
- $1$
- $\sqrt n$
- $n^{3/4}$
- $n$

### Method 1: Shortcut, Cauchy–Schwarz
1. $\left(\sum 1\cdot\sqrt{x_i}\right)^2\le\left(\sum1^2\right)\left(\sum x_i\right)=n\cdot1$.
2. So $\sum\sqrt{x_i}\le\sqrt n$, with equality when all $x_i=\frac1n$: then the sum is $n\cdot\frac{1}{\sqrt n}=\sqrt n$. **Answer (b).**
3. (a) is the minimum (one $x_i=1$, the rest $0$), not the maximum. (c) and (d) exceed $\sqrt n$ for $n>1$, which step 1 forbids.

### Method 2: Concavity (Jensen)
1. $\sqrt{\,\cdot\,}$ is concave, so the average of $\sqrt{x_i}$ is at most $\sqrt{\text{average of }x_i}=\sqrt{1/n}$.
2. Multiply by $n$: $\sum\sqrt{x_i}\le n/\sqrt n=\sqrt n$.

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Cauchy–Schwarz inequality (Wikipedia)](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Schwarz_inequality)

## Q7 | mcq | Functions · monotonicity of a logarithm | d
On which interval exactly is $f(x)=\log_{1/2}(x^2-2x-3)$ decreasing?
- $(-\infty,-1)$
- $(-\infty,1)$
- $(1,\infty)$
- $(3,\infty)$

### Method 1: Shortcut, a decreasing log of an increasing inside
1. Domain: $x^2-2x-3=(x-3)(x+1)>0$, so $x<-1$ or $x>3$.
2. $\log_{1/2}$ is a decreasing function, so $f$ decreases exactly where the inside $x^2-2x-3$ increases.
3. The inside is a parabola with vertex at $x=1$; within the domain it increases on $(3,\infty)$. **Answer (d).**
4. On $(-\infty,-1)$ the inside decreases, so $f$ increases there: (a) is wrong. (b) and (c) contain points where $f$ is not even defined.

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Logarithm (Wikipedia)](https://en.wikipedia.org/wiki/Logarithm)

## Q8 | mcq | Coordinate geometry · common chord of two circles | a
Find the angle at the origin subtended by the common chord of the circles $x^2+y^2-6x-6y=0$ and $x^2+y^2=36$.
- $\pi/2$
- $\pi/4$
- $\pi/3$
- $2\pi/3$

### Method 1: Shortcut, subtract the equations
1. Subtracting gives the chord's line: $-6x-6y=-36$, i.e. $x+y=6$.
2. With $x^2+y^2=36$: the points are $(6,0)$ and $(0,6)$ (check: $x^2+(6-x)^2=36$ gives $x(x-6)=0$).
3. The vectors to these points lie along the two axes, so the angle at the origin is $\frac\pi2$. **Answer (a).**
4. (b), (c) and (d) would need the chord's ends somewhere other than on the axes.

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols('x y', real=True)
print(sp.solve([x**2 + y**2 - 6*x - 6*y, x**2 + y**2 - 36], [x, y]))  # [(0, 6), (6, 0)]
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Radical axis (Wikipedia)](https://en.wikipedia.org/wiki/Radical_axis)

## Q9 | mcq | Geometry · median equal to an altitude | d
In triangle $ABC$, $CD$ is the median to side $AB$ (so $D$ is the midpoint of $AB$) and $BE$ is the altitude from $B$ to side $AC$. The figure shows $B$ bottom left, $C$ bottom right, $A$ on top, $D$ on $AB$ and $E$ on $AC$ with a right-angle mark. If $CD=BE$, find $\angle ACD$.
- $\pi/3$
- $\pi/4$
- $\pi/5$
- $\pi/6$

### Method 1: Shortcut, drop a perpendicular from the midpoint
1. Drop the perpendicular $DF$ from $D$ to $AC$. Since $D$ is the midpoint of $AB$ and $DF\parallel BE$, $DF=\frac12BE$ (midpoint theorem in triangle $ABE$).
2. In right triangle $DFC$: $\sin\angle ACD=\dfrac{DF}{CD}=\dfrac{BE/2}{BE}=\dfrac12$.
3. So $\angle ACD=\frac\pi6$ (it is acute, being an angle of a right triangle). **Answer (d).**
4. The other options would need $\sin\angle ACD$ to be $\frac{\sqrt3}2$, $\frac{1}{\sqrt2}$ or $\sin\frac\pi5$, which would mean $DF\ne\frac12BE$.

### Method 2: Areas
1. Area of triangle $ACD$ is half the area of $ABC$ (a median halves the area): $\frac12\cdot AC\cdot CD\sin\angle ACD=\frac12\cdot\frac12\,AC\cdot BE$.
2. With $CD=BE$ this gives $\sin\angle ACD=\frac12$ again.

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Median (geometry) (Wikipedia)](https://en.wikipedia.org/wiki/Median_(geometry))

## Q10 | mcq | Complex numbers · moduli of sum and difference | a
$z_1$ lies on $|z|=2$ and $z_2$ on $|z|=3$, and the angle between them as vectors is $60^\circ$. Find $\dfrac{|z_1+z_2|}{|z_1-z_2|}$.
- $\sqrt{19/7}$
- $\sqrt{19}$
- $\sqrt7$
- $\sqrt{7/19}$

### Method 1: Shortcut, the cosine rule
1. $|z_1\pm z_2|^2=|z_1|^2+|z_2|^2\pm2|z_1||z_2|\cos60^\circ=4+9\pm6$.
2. So $|z_1+z_2|^2=19$ and $|z_1-z_2|^2=7$.
3. The ratio is $\sqrt{19/7}$. **Answer (a).**
4. (d) is the ratio upside down. (b) and (c) are the two moduli on their own, not their ratio.

### Check it by computer
```python
import cmath
z1, z2 = 2, 3 * cmath.exp(1j * cmath.pi / 3)
print(abs(z1 + z2) / abs(z1 - z2), (19 / 7) ** 0.5)  # both 1.6475...
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Law of cosines (Wikipedia)](https://en.wikipedia.org/wiki/Law_of_cosines)

## Q11 | mcq | Number theory · primes among 30 consecutive integers | b
Let $n\ge1$. What is the largest possible number of primes in $\{n+6,n+7,\dots,n+34,n+35\}$?
- $7$
- $8$
- $12$
- $13$

### Method 1: Shortcut, primes from 7 on are coprime to 30
1. The set is $30$ consecutive integers, all at least $7$.
2. Any prime $\ge7$ is not divisible by $2$, $3$ or $5$, so it is coprime to $30$.
3. Among any $30$ consecutive integers exactly $\varphi(30)=30\cdot\frac12\cdot\frac23\cdot\frac45=8$ are coprime to $30$, one for each such remainder. So there are at most $8$ primes.
4. $n=1$ reaches $8$: the set $\{7,\dots,36\}$ holds $7,11,13,17,19,23,29,31$. **Answer (b).**
5. (c) and (d) count primes in a range that starts at $2$; here $2,3,5$ cannot appear. (a) is one short of what $n=1$ gives.

### Check it by computer
```python
from sympy import isprime
print(max(sum(isprime(n + k) for k in range(6, 36)) for n in range(1, 5000)))  # 8
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Euler's totient function (Wikipedia)](https://en.wikipedia.org/wiki/Euler%27s_totient_function)

## Q12 | mcq | Combinatorics · distributing distinguishable balls | b
$40$ distinguishable balls ($10$ defective, $30$ good) are put into $4$ different boxes, exactly $10$ balls per box. In how many ways can this be done so that all defective balls are in the first two boxes?
- $\dfrac{40!}{(10!)^4}$
- $\dfrac{30!\cdot20!}{(10!)^5}$
- $\dfrac{20!\cdot20!}{(10!)^5}$
- $\dfrac{30!\cdot10!}{(10!)^4}$

### Method 1: Shortcut, fill boxes 1 and 2 first
1. Boxes 1 and 2 hold $20$ balls: all $10$ defective and $10$ of the $30$ good ones. Choose those good ones: $\binom{30}{10}$.
2. Split these $20$ balls between box 1 and box 2: $\binom{20}{10}$.
3. The other $20$ good balls fill boxes 3 and 4: $\binom{20}{10}$.
4. Total $=\dfrac{30!}{10!\,20!}\cdot\dfrac{20!}{(10!)^2}\cdot\dfrac{20!}{(10!)^2}=\dfrac{30!\cdot20!}{(10!)^5}$. **Answer (b).**
5. (a) counts every distribution, with no condition. (c) and (d) mishandle the choice of the $10$ good balls that join the defective ones.

### Check it by computer
```python
from math import comb, factorial as F
print(comb(30, 10) * comb(20, 10) ** 2 == F(30) * F(20) // F(10) ** 5)  # True
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Multinomial theorem, number of ways to put objects into bins (Wikipedia)](https://en.wikipedia.org/wiki/Multinomial_theorem)

## Q13 | mcq | Algebra · equations with absolute values | b
How many numbers $x$ with $0\le x\le2$ satisfy $|x-x^5|=|x^5-x^6|$?
- $2$
- $3$
- $4$
- $5$

### Method 1: Shortcut, factor both sides
1. $|x-x^5|=x\,|1-x|\,(1+x)(1+x^2)$ and $|x^5-x^6|=x^5|1-x|$ for $x\ge0$.
2. $x=0$ and $x=1$ make both sides $0$: two solutions.
3. Otherwise divide by $x|1-x|$: $(1+x)(1+x^2)=x^4$, i.e. $g(x)=x^4-x^3-x^2-x-1=0$.
4. Divide by $x^4$: $g(x)=0$ means $\frac1x+\frac1{x^2}+\frac1{x^3}+\frac1{x^4}=1$. The left side strictly decreases for $x>0$, from $+\infty$ to $0$, so there is exactly one positive root. Since $g(1)=-3<0<1=g(2)$, it lies in $(1,2)$, near $1.93$.
5. Total $3$. **Answer (b).**
6. (a) misses the root of the quartic; (c) and (d) count roots outside $[0,2]$ or count $x=0,1$ twice.

### Check it by computer
```python
import numpy as np
r = [z.real for z in np.roots([1, -1, -1, -1, -1]) if abs(z.imag) < 1e-9 and 0 < z.real <= 2]
sols = [0.0, 1.0] + r
print(len(sols), [round(v, 4) for v in sols])  # 3 [0.0, 1.0, 1.9276]
print([abs(v - v**5) - abs(v**5 - v**6) for v in sols])  # all about 0
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Intermediate value theorem (Wikipedia)](https://en.wikipedia.org/wiki/Intermediate_value_theorem)

## Q14 | mcq | Probability · Poisson limit of a binomial | d
In a room with $n\ge2$ people, each pair shakes hands with probability $\frac{2}{n^2}$, independently of the other pairs. Let $p_n$ be the probability that there is at most one handshake in total. Find $\lim_{n\to\infty}p_n$.
- $0$
- $1$
- $e^{-1}$
- $2e^{-1}$

### Method 1: Shortcut, binomial to Poisson
1. The number of handshakes is binomial with $N=\binom n2$ trials and success probability $p=\frac2{n^2}$.
2. Its mean is $Np=\frac{n(n-1)}{2}\cdot\frac{2}{n^2}=\frac{n-1}{n}\to1$, and $p\to0$, so it tends to a Poisson distribution with mean $1$.
3. $P(0)+P(1)\to e^{-1}+e^{-1}=2e^{-1}$. **Answer (d).**
4. (c) is the chance of no handshake at all; (a) and (b) ignore that the mean stays near $1$.

### Check it by computer
```python
from math import comb, e
n = 10_000; N = comb(n, 2); p = 2 / n**2
print((1 - p)**N + N * p * (1 - p)**(N - 1), 2 / e)  # 0.73579... 0.73575...
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Poisson limit theorem (Wikipedia)](https://en.wikipedia.org/wiki/Poisson_limit_theorem)

## Q15 | mcq | Calculus · counting solutions by growth rates | d
How many positive real solutions does $e^x\sin x=\log x+e^{\sqrt x}+2$ have?
- $0$
- $1$
- $2$
- infinitely many

### Method 1: Shortcut, $e^x$ beats $e^{\sqrt x}$
1. Let $h(x)=e^x\sin x-\log x-e^{\sqrt x}-2$, continuous for $x>0$.
2. At $x=2k\pi+\frac\pi2$ (large $k$): $h=e^x-\log x-e^{\sqrt x}-2>0$, since $e^x$ grows far faster than $e^{\sqrt x}$ and $\log x$.
3. At $x=2k\pi+\frac{3\pi}2$: $h=-e^x-\log x-e^{\sqrt x}-2<0$.
4. So $h$ changes sign in every period for large $k$, and by the intermediate value theorem it has a root in each: infinitely many. **Answer (d).**
5. (a), (b) and (c) ignore that the left side swings between $\pm e^x$, much wider than the slowly growing right side.

### Check it by computer
```python
import numpy as np
x = np.linspace(0.001, 60, 2_000_000)
h = np.exp(x) * np.sin(x) - np.log(x) - np.exp(np.sqrt(x)) - 2
print(np.sum(np.sign(h[1:]) != np.sign(h[:-1])))  # 21 sign changes up to 60 alone, two more every 2*pi
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Intermediate value theorem (Wikipedia)](https://en.wikipedia.org/wiki/Intermediate_value_theorem)

## Q16 | mcq | Number theory · composites coprime to a product | d
Let $n>1$ be the smallest composite number that is coprime to $\dfrac{10000!}{9900!}$. Then
- $n\le100$
- $100<n\le9900$
- $9900<n\le10000$
- $n>10000$

### Method 1: Shortcut, every small prime divides the product
1. $\dfrac{10000!}{9900!}=9901\cdot9902\cdots10000$, a product of $100$ consecutive integers.
2. Every prime $p\le100$ divides one of any $p$ consecutive integers, so it divides this product. Hence $n$ has no prime factor $\le100$.
3. A composite number with all prime factors $\ge101$ is at least $101^2=10201>10000$. **Answer (d).**
4. (a), (b) and (c) would need a composite below $10001$ with no prime factor up to $100$, which step 3 rules out. (In fact $n=137^2=18769$, since every prime from $101$ to $131$ has a multiple between $9901$ and $10000$.)

### Check it by computer
```python
from math import gcd
from sympy import isprime
n = 4
while isprime(n) or any(gcd(n, k) > 1 for k in range(9901, 10001)):
    n += 1
print(n)  # 18769 = 137**2
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Composite number (Wikipedia)](https://en.wikipedia.org/wiki/Composite_number)

## Q17 | mcq | Linear programming · minimum over a triangle | b
$P=\{(x,y): x+1\ge y,\ x\ge-1,\ y\ge2x\}$. What is the minimum of $x+y$ over $P$?
- $-1$
- $-3$
- $3$
- $0$

### Method 1: Shortcut, check the corners
1. $2x\le y\le x+1$ needs $x\le1$, and $x\ge-1$, so $P$ is a closed triangle.
2. Its corners: $x=-1$ gives $(-1,-2)$ and $(-1,0)$; $y=2x=x+1$ gives $(1,2)$.
3. A linear function takes its minimum at a corner: $x+y$ is $-3$, $-1$ and $3$ there. Minimum $-3$. **Answer (b).**
4. (a) is the value at the corner $(-1,0)$; (c) is the maximum; (d) is the value at no corner.

### Check it by computer
```python
from scipy.optimize import linprog
# minimise x + y subject to  y - x <= 1,  -x <= 1,  2x - y <= 0
r = linprog([1, 1], A_ub=[[-1, 1], [-1, 0], [2, -1]], b_ub=[1, 1, 0], bounds=[(None, None)] * 2)
print(r.x, r.fun)  # [-1. -2.] -3.0
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Linear programming (Wikipedia)](https://en.wikipedia.org/wiki/Linear_programming)

## Q18 | mcq | Functions · left inverses | a
$A=\{1,\dots,5\}$ and $B=\{1,\dots,10\}$. How many ordered pairs $(f,g)$ with $f:A\to B$ and $g:B\to A$ satisfy $g(f(a))=a$ for every $a\in A$?
- $\dfrac{10!}{5!}\times5^5$
- $5^{10}\times5!$
- $10!\times5!$
- $\binom{10}{5}\times10^5$

### Method 1: Shortcut, $f$ one-to-one, $g$ fixed on its image
1. $g\circ f=\mathrm{id}$ forces $f$ to be one-to-one: $10\cdot9\cdot8\cdot7\cdot6=\frac{10!}{5!}$ choices.
2. For each such $f$, $g$ must send $f(a)$ back to $a$ on the $5$ image points; the other $5$ points of $B$ can go anywhere in $A$: $5^5$ ways.
3. Total $\frac{10!}{5!}\times5^5$. **Answer (a).**
4. (b) lets $g$ be arbitrary on all of $B$; (c) and (d) do not match either count.

### Check it by computer
```python
from itertools import permutations
from math import factorial as F
# small version: A of size 2, B of size 4 -> 4*3 * 2**2 = 48
A, B = range(2), range(4)
cnt = sum(len(A) ** (len(B) - len(A)) for f in permutations(B, len(A)))
print(cnt, F(4) // F(2) * 2**2, F(10) // F(5) * 5**5)  # 48 48 94500000
```

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Inverse function, left inverses (Wikipedia)](https://en.wikipedia.org/wiki/Inverse_function#Left_and_right_inverses)

## Q19 | mcq | Calculus · sums bounded by integrals | c
Let $S=\dfrac1{\sqrt{10000}}+\dfrac1{\sqrt{10001}}+\cdots+\dfrac1{\sqrt{160000}}$. What is the largest integer not exceeding $S$?
- $200$
- $400$
- $600$
- $800$

### Method 1: Shortcut, compare with $\int dx/\sqrt x$
1. $\frac1{\sqrt x}$ is decreasing, so $\int_{a}^{b+1}\frac{dx}{\sqrt x}<\sum_{k=a}^{b}\frac1{\sqrt k}<\frac1{\sqrt a}+\int_a^b\frac{dx}{\sqrt x}$.
2. With $a=10000$, $b=160000$: $\int_a^b\frac{dx}{\sqrt x}=2(\sqrt{160000}-\sqrt{10000})=2(400-100)=600$.
3. Upper bound: $S<0.01+600$. Lower bound: $S>2(\sqrt{160001}-100)>600$.
4. So $600<S<601$ and $\lfloor S\rfloor=600$. **Answer (c).**
5. (a) and (b) come from dropping the factor $2$ or a wrong root; (d) is $2\sqrt{160000}$ without subtracting the lower limit.

### Check it by computer
```python
print(sum(k ** -0.5 for k in range(10000, 160001)))  # 600.00625...
```

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Integral test for convergence (Wikipedia)](https://en.wikipedia.org/wiki/Integral_test_for_convergence)

## Q20 | mcq | Inequalities · rational inequality in the absolute value | c
For which real $x$ does $\dfrac{|x|^2-|x|-2}{2|x|-|x|^2-2}>2$ hold?
- $(-2,-1)\cup(1,2)$
- $(-2/3,0)\cup(0,2/3)$
- $(-1,-2/3)\cup(2/3,1)$
- $(-1,0)\cup(0,1)$

### Method 1: Shortcut, the denominator is always negative
1. Put $t=|x|\ge0$. The denominator is $-(t^2-2t+2)=-\big((t-1)^2+1\big)<0$ for every $t$.
2. Multiply by it and flip the sign: $t^2-t-2<-2(t^2-2t+2)$, i.e. $3t^2-5t+2<0$, i.e. $(3t-2)(t-1)<0$.
3. So $\frac23<|x|<1$, that is $x\in(-1,-\frac23)\cup(\frac23,1)$. **Answer (c).**
4. Test the others: $x=1.5$ (in (a)) gives $\frac{-1.25}{-1.25}=1$, not $>2$; $x=0.5$ (in (b) and (d)) gives $\frac{-2.25}{-1.25}=1.8$, not $>2$.

### Check it by computer
```python
import numpy as np
x = np.linspace(-3, 3, 600001); t = abs(x)
ok = x[(t**2 - t - 2) / (2*t - t**2 - 2) > 2]
print(ok.min(), ok.max(), ok[ok > 0].min())  # about -1, 1, 0.6667
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Inequality (mathematics) (Wikipedia)](https://en.wikipedia.org/wiki/Inequality_(mathematics))

## Q21 | mcq | Counting · lattice points inside a circle | a
Consider points $(n,n^k)$ where $n,k$ are integers with $n\ge0$ and $k\ge1$. How many such points lie strictly inside the circle of radius $10$ centred at the origin?
- $11$
- $12$
- $15$
- $17$

### Method 1: Shortcut, go through $n=0,1,2,\dots$
1. We need $n^2+n^{2k}<100$, and we count distinct points.
2. $n=0$: every $k$ gives the same point $(0,0)$: $1$ point. $n=1$: always $(1,1)$: $1$ point.
3. $n=2$: $4+4^k<100$ for $k=1,2,3$: $3$ points. $n=3$: $9+9^k<100$ for $k=1,2$: $2$ points.
4. $n=4,5,6,7$: only $k=1$ works ($2n^2<100$ but $n^2+n^4\ge272$): $4$ points. $n\ge8$: $2n^2\ge128$, none.
5. Total $1+1+3+2+4=11$. **Answer (a).**
6. (b), (c) and (d) come from counting $(0,0)$ or $(1,1)$ once per value of $k$, or from allowing points on the circle.

### Check it by computer
```python
print(len({(n, n**k) for n in range(0, 11) for k in range(1, 12) if n*n + n**(2*k) < 100}))  # 11
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Gauss circle problem (Wikipedia)](https://en.wikipedia.org/wiki/Gauss_circle_problem)

## Q22 | mcq | Algebra · binomial expansion with fractional powers | a
Let $n>1$. Expand $\left(x^{1/2}+\dfrac{1}{2x^{1/4}}\right)^n$ in decreasing powers of $x$. The first three coefficients are in arithmetic progression. How many terms have an integer power of $x$?
- $3$
- $2$
- $1$
- $0$

### Method 1: Shortcut, find $n$ first
1. The general term is $\binom nr\frac1{2^r}x^{\frac{n-r}2-\frac r4}$, so the first three coefficients are $1$, $\frac n2$, $\frac{n(n-1)}8$.
2. Arithmetic progression: $2\cdot\frac n2=1+\frac{n(n-1)}8$, so $n^2-9n+8=0$ and $n=8$ (as $n>1$).
3. With $n=8$ the power is $4-\frac{3r}{4}$, an integer exactly when $4\mid r$: $r=0,4,8$.
4. So $3$ terms ($x^4$, $x^1$, $x^{-2}$). **Answer (a).**
5. (b) forgets $r=0$ or $r=8$; (c) and (d) miss that $r=4$ and the end terms all qualify.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x', positive=True)
n = sp.symbols('n')
print(sp.solve(sp.Eq(2 * n / 2, 1 + n * (n - 1) / 8), n))  # [1, 8]
e = sp.expand((sp.sqrt(x) + 1 / (2 * x**sp.Rational(1, 4)))**8)
pw = [t.as_coeff_exponent(x)[1] for t in e.as_ordered_terms()]
print(pw, sum(1 for q in pw if q.is_integer))  # 9 powers, 3 integers
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Binomial theorem (Wikipedia)](https://en.wikipedia.org/wiki/Binomial_theorem)

## Q23 | mcq | Calculus · limit of a sum | c
Find $\displaystyle\lim_{n\to\infty}\frac{2\log2+3\log3+\cdots+n\log n}{n^2\log n}$.
- $0$
- $\frac14$
- $\frac12$
- $1$

### Method 1: Shortcut, compare with an integral
1. $x\log x$ is increasing, so the sum lies between $\int_1^n x\log x\,dx$ and $\int_1^{n+1}x\log x\,dx$.
2. $\int_1^n x\log x\,dx=\frac{n^2}2\log n-\frac{n^2}4+\frac14$.
3. Divide by $n^2\log n$: $\frac12-\frac{1}{4\log n}+\dots\to\frac12$; the upper bound gives the same limit. **Answer (c).**
4. (d) treats every term as $n\log n$, but most terms are smaller; (b) mistakes the $-\frac{n^2}4$ term for the main one; (a) underestimates the growth.

### Method 2: Stolz–Cesàro
1. Numerator differences: $(n+1)\log(n+1)$. Denominator differences: $(n+1)^2\log(n+1)-n^2\log n\approx2n\log n$.
2. Ratio $\to\frac{n\log n}{2n\log n}=\frac12$.

### Check it by computer
```python
import numpy as np
n = 10**6; k = np.arange(2, n + 1)
print((k * np.log(k)).sum() / (n * n * np.log(n)), 0.5 - 1 / (4 * np.log(n)))  # 0.4819 0.4819, slowly rising to 0.5
```

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Stolz–Cesàro theorem (Wikipedia)](https://en.wikipedia.org/wiki/Stolz%E2%80%93Ces%C3%A0ro_theorem)

## Q24 | mcq | Number theory · a quadratic form that is a square | b
Primes $p<q$ are such that $p^2+q^2+7pq$ is a perfect square. What is the largest possible $q$?
- $7$
- $11$
- $23$
- $29$

### Method 1: Shortcut, difference of squares
1. Write $p^2+q^2+7pq=m^2$ as $m^2-(p+q)^2=5pq$, so $(m-p-q)(m+p+q)=5pq$ with $m+p+q>p+q$.
2. The two factors are a split $d\cdot e=5pq$ with $e-d=2(p+q)$. Try each split: $1\cdot5pq$ gives $5pq-1=2p+2q$, impossible for primes; $p\cdot5q$ and $q\cdot5p$ force $p=q$; $5p\cdot q$ makes $e-d$ negative.
3. Only $5\cdot pq$ remains: $pq-5=2p+2q$, so $(p-2)(q-2)=9$. With $p<q$: $p-2=1$, $q-2=9$, so $p=3$, $q=11$.
4. Check: $9+121+231=361=19^2$. The only pair has $q=11$. **Answer (b).**
5. (a), (c) and (d) give no square for any smaller prime $p$, by step 3.

### Check it by computer
```python
from math import isqrt
from sympy import primerange
ps = list(primerange(2, 3000))
print([(p, q) for i, p in enumerate(ps) for q in ps[i+1:] if isqrt(p*p + q*q + 7*p*q)**2 == p*p + q*q + 7*p*q])  # [(3, 11)]
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Difference of two squares (Wikipedia)](https://en.wikipedia.org/wiki/Difference_of_two_squares)

## Q25 | mcq | Functions · when a tower of powers is an integer | b
How many real $x$ make $3^{\,2^{\,1-x^2}}$ an integer?
- $3$
- $15$
- $24$
- infinitely many

### Method 1: Shortcut, find the range of the exponent
1. Let $t=2^{1-x^2}$. Since $1-x^2\le1$, $t\in(0,2]$, with $t=2$ only at $x=0$.
2. Then $3^t\in(1,9]$, and $3^t$ is an integer exactly when $3^t\in\{2,3,\dots,9\}$.
3. $3^t=9$ needs $t=2$: only $x=0$.
4. Each of $3^t=2,\dots,8$ gives one $t\in(0,2)$, then $1-x^2=\log_2t<1$ and two values $x=\pm\sqrt{1-\log_2t}$.
5. Total $1+7\cdot2=15$. **Answer (b).**
6. (a) counts only the cases where $3^t$ is a power of $3$ ($t=1$ or $2$, giving $x=\pm1$ and $0$); (c) and (d) forget that $3^t$ is trapped in $(1,9]$.

### Check it by computer
```python
from math import log, log2, sqrt
xs = {0.0}
for m in range(2, 9):
    t = log(m, 3)
    xs |= {sqrt(1 - log2(t)), -sqrt(1 - log2(t))}
print(len(xs), [round(3 ** (2 ** (1 - x * x)), 9) for x in sorted(xs)])  # 15, all integers
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Exponential function (Wikipedia)](https://en.wikipedia.org/wiki/Exponential_function)

## Q26 | mcq | Complex numbers · equation of a line | d
Let $a,b,c$ be complex numbers. When does $az+b\bar z+c=0$ describe a straight line in the complex plane?
- $a=b$
- $\bar ac=b\bar c$
- $|a|=|b|\ne0$
- $|a|=|b|\ne0$ and $\bar ac=b\bar c$

### Method 1: Shortcut, pair the equation with its conjugate
1. Conjugate: $\bar a\bar z+\bar bz+\bar c=0$. Multiply the original by $\bar a$ and the conjugate by $b$ and subtract: $(|a|^2-|b|^2)z+\bar ac-b\bar c=0$.
2. If $|a|\ne|b|$, this pins $z$ to at most one point: not a line.
3. If $|a|=|b|$, step 1 reads $\bar ac=b\bar c$, which must hold or there are no solutions at all. With it, the original equation is one real linear condition on $(x,y)$, a line, as long as $a,b$ are not both $0$.
4. So both conditions are needed. **Answer (d).**
5. (c) alone allows $\bar ac\ne b\bar c$, an empty set (e.g. $z+\bar z+i=0$). (b) alone allows $|a|\ne|b|$, a single point. (a) fails for $a=b=0$ or for $c=i$, $a=b=1$.

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols('x y', real=True)
z = x + sp.I * y
for a, b, c in [(1, 1, -2), (1, 1, sp.I), (2, 1, 1), (1, sp.I, 1 - sp.I)]:
    e = sp.expand(a * z + b * sp.conjugate(z) + c)
    print((a, b, c), sp.solve([sp.re(e), sp.im(e)], [x, y], dict=True))
# a line x = 1; empty; one point; empty (|a| = |b| but conj(a) c != b conj(c))
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Complex plane (Wikipedia)](https://en.wikipedia.org/wiki/Complex_plane)

## Q27 | mcq | Geometry · rectangle inscribed in a quarter circle | b
In the figure, $C$ is the centre of a circle; $A$ is on the circle straight above $C$ and $E$ is on the circle straight to the right of $C$. $BCDF$ is a rectangle with $B$ on $CA$, $D$ on $CE$ and the corner $F$ on the circle (between $A$ and $E$). If $\dfrac{DE}{AB}=2$, find $\dfrac{FE}{FA}$.
- $\sqrt{3/2}$
- $\sqrt2$
- $\sqrt{5/2}$
- $\sqrt3$

### Method 1: Shortcut, coordinates with $C$ at the origin
1. Let the radius be $r$ and $F=(u,v)$ with $u^2+v^2=r^2$. Then $D=(u,0)$, $B=(0,v)$, $E=(r,0)$, $A=(0,r)$, so $DE=r-u$ and $AB=r-v$.
2. $FE^2=(r-u)^2+v^2=2r^2-2ru=2r(r-u)$; likewise $FA^2=2r(r-v)$.
3. So $\dfrac{FE^2}{FA^2}=\dfrac{r-u}{r-v}=\dfrac{DE}{AB}=2$ and $\dfrac{FE}{FA}=\sqrt2$. **Answer (b).**
4. (a), (c) and (d) would need $DE/AB$ to be $\frac32$, $\frac52$ or $3$.

### Method 2: The chord-length formula
1. A chord from a point on a circle to the end of a radius has square $2r\times$(the distance of the point from that radius's tangent line), which here is $DE$ for $FE$ and $AB$ for $FA$.
2. So $FE^2:FA^2=DE:AB=2$, giving $\sqrt2$.

### Check it by computer
```python
from math import sqrt
r = 1.0
# solve r - u = 2 (r - v) on the unit circle: pick v, then u = 2v - r, adjust v so u^2 + v^2 = 1
import scipy.optimize as so
v = so.brentq(lambda v: (2*v - r)**2 + v**2 - r*r, 0.6, 1 - 1e-9); u = 2*v - r
print(sqrt((r - u)**2 + v**2) / sqrt(u**2 + (r - v)**2), sqrt(2))  # both 1.41421...
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Circle, chord (Wikipedia)](https://en.wikipedia.org/wiki/Chord_(geometry))

## Q28 | mcq | Sequences and series · comparison with an integral | c
For every increasing function $b:[1,\infty)\to[1,\infty)$ with $\displaystyle\int_1^\infty\frac{dx}{b(x)}<\infty$, which of these must hold?
- $\displaystyle\sum_{k=1}^\infty\frac{\sqrt{\log k}}{b(k)}<\infty$
- $\displaystyle\sum_{k=3}^\infty\frac{\log k}{b(\log k)}<\infty$
- $\displaystyle\sum_{k=1}^\infty\frac{e^k}{b(e^k)}<\infty$
- $\displaystyle\sum_{k=3}^\infty\frac{1}{\sqrt{b(\log k)}}<\infty$

### Method 1: Shortcut, cut the integral at the points $e^k$
1. Since $b$ is increasing, on $[e^{k-1},e^k]$ we have $\frac1{b(x)}\ge\frac1{b(e^k)}$.
2. So $\displaystyle\int_{e^{k-1}}^{e^k}\frac{dx}{b(x)}\ge\frac{e^k-e^{k-1}}{b(e^k)}=\left(1-\tfrac1e\right)\frac{e^k}{b(e^k)}$.
3. Summing over $k\ge1$: $\left(1-\frac1e\right)\sum\frac{e^k}{b(e^k)}\le\int_1^\infty\frac{dx}{b(x)}<\infty$. **Answer (c).**
4. (a) fails for $b(x)=x(1+\log x)^{3/2}$: the integral converges, but the terms behave like $\frac{1}{k\log k}$, whose sum diverges.
5. (b) and (d) fail for $b(x)=x^2$: the terms become $\frac1{\log k}$, whose sum diverges.

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Cauchy condensation test (Wikipedia)](https://en.wikipedia.org/wiki/Cauchy_condensation_test)

## Q29 | mcq | Calculus · functions forced by a composition | d
Which is true? (I) Some differentiable $g:\mathbb R\to\mathbb R$ satisfies $g(x^3+x^5)=e^x-100$ for all $x$. (II) Some continuous $g:\mathbb R\to\mathbb R$ satisfies $g(e^x)=x^3+x^5$ for all $x$.
- only (I)
- only (II)
- both (I) and (II)
- neither (I) nor (II)

### Method 1: Shortcut, $g$ is forced, then test it
1. (I): $h(x)=x^3+x^5$ is a strictly increasing bijection of $\mathbb R$, so $g$ must be $g(y)=e^{h^{-1}(y)}-100$. Near $0$, $h^{-1}(y)\approx y^{1/3}$, and $e^{y^{1/3}}$ has an infinite slope at $y=0$. So $g$ is not differentiable at $0$: (I) is false.
2. Put differently: if $g$ were differentiable, the chain rule at $x=0$ would give $g'(0)\cdot h'(0)=e^0$, i.e. $g'(0)\cdot0=1$, impossible.
3. (II): for $t>0$, $g(t)=(\log t)^3+(\log t)^5$, which tends to $-\infty$ as $t\to0^+$. So $g$ cannot be continuous at $0$: (II) is false.
4. Neither holds. **Answer (d).**
5. Each of (a), (b), (c) claims at least one of the statements, and steps 2 and 3 rule out both.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Chain rule (Wikipedia)](https://en.wikipedia.org/wiki/Chain_rule)

## Q30 | mcq | Calculus · limits of integrals by substitution | a
$\psi:\mathbb R\to\mathbb R$ is continuous with $\int_{-1}^1\psi(x)\,dx=1$, and $f:\mathbb R\to\mathbb R$ is differentiable. Find $\displaystyle\lim_{\varepsilon\to0}\frac1\varepsilon\int_{1-\varepsilon}^{1+\varepsilon}f(y)\,\psi\!\left(\frac{1-y}{\varepsilon}\right)dy$.
- $f(1)$
- $f(1)\psi(0)$
- $f'(1)\psi(0)$
- $f(1)\psi(1)$

### Method 1: Shortcut, substitute $t=\frac{1-y}{\varepsilon}$
1. $y=1-\varepsilon t$, $dy=-\varepsilon\,dt$, and $y$ from $1-\varepsilon$ to $1+\varepsilon$ means $t$ from $1$ to $-1$.
2. The expression becomes $\displaystyle\int_{-1}^{1}f(1-\varepsilon t)\,\psi(t)\,dt$.
3. As $\varepsilon\to0$, $f(1-\varepsilon t)\to f(1)$ uniformly for $t\in[-1,1]$ ($f$ is continuous), so the limit is $f(1)\int_{-1}^1\psi=f(1)$. **Answer (a).**
4. (b) and (d) would hold only if $\psi$ were concentrated at one point; here $\psi$ is spread over $[-1,1]$ with total $1$. (c) wrongly brings in the derivative.

### Check it by computer
```python
import numpy as np
from scipy.integrate import quad
f = lambda y: np.exp(y) + y**3
psi = lambda t: 0.5 + 0.75 * t  # integral over [-1, 1] is 1, psi(0) = 0.5, psi(1) = 1.25
e = 1e-4
print(quad(lambda y: f(y) * psi((1 - y) / e), 1 - e, 1 + e)[0] / e, f(1))  # both about 3.718
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Integration by substitution (Wikipedia)](https://en.wikipedia.org/wiki/Integration_by_substitution)
