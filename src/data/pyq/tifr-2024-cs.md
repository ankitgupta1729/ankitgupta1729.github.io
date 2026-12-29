---
id: tifr-2024-cs
exam: tifr
year: 2024
subject: Computer Science
title: TIFR GS 2024, Computer Science
paper: https://www.tifr.res.in/academics/docs/past_QP/GS2024_QP_CS.pdf
source: official
status: verified
key: TIFR's own "Solutions" version of the paper, which ticks the correct option of every question; every answer here agrees with it (see the note on B12).
marking: 30 multiple-choice questions with five options and one right answer, in two parts of 15. Part A is the common section and Part B is Computer Science. The score here counts one mark per correct answer; see TIFR's exam instructions for that year's exact marks and negative marking.
notes: Questions are restated in our own words; open the official paper for the exact wording and figures. TIFR numbers each section from 1; here the common section is A1 to A15 and the Computer Science section B1 to B15.
---

## A1 | mcq | Geometry · segment of a circle | d
A circle has centre $O$ and radius 4 cm. A chord of the circle also has length 4 cm, and the small region between this chord and the arc above it is shaded. What is the area of the shaded region, in cm²? (The figure shows the chord near the top of the circle and a radius of 4 cm drawn from $O$ to one end of the chord.)
- $4\pi - 4\sqrt2$
- $\tfrac72\pi - 4\sqrt2$
- $\tfrac72\pi - 4\sqrt3$
- $\tfrac83\pi - 4\sqrt3$
- $\tfrac83\pi - 4\sqrt2$

### Method 1: Shortcut, the chord makes an equilateral triangle
1. The two radii to the ends of the chord and the chord itself are all 4 cm, so the triangle they form is equilateral and the angle at $O$ is $60^\circ$.
2. The sector with angle $60^\circ$ has area $\tfrac16 \cdot \pi \cdot 4^2 = \tfrac{8\pi}{3}$.
3. The equilateral triangle with side 4 has area $\tfrac{\sqrt3}{4}\cdot 16 = 4\sqrt3$.
4. Shaded segment = sector − triangle $= \tfrac83\pi - 4\sqrt3 \approx 1.45$ cm². **Answer (d).**
5. Options with $\sqrt2$ come from wrongly taking a right angle at $O$; $\tfrac72\pi$ matches no natural sector of this circle.

### Check it by computer
```python
import math
print(16 * math.pi / 6 - math.sqrt(3) / 4 * 16, 8 * math.pi / 3 - 4 * math.sqrt(3))  # 1.449... twice
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Circular segment](https://en.wikipedia.org/wiki/Circular_segment)

## A2 | mcq | Probability · random permutations | d
$\sigma$ is a uniformly random permutation of $\{1, \dots, 100\}$. What is the probability that $\sigma(1) < \sigma(2) < \sigma(3)$, that is, the first three entries are in increasing order? ($n! = 1 \times 2 \times \dots \times n$.)
- $\tfrac{3}{100!}$
- $\tfrac{3!}{100!}$
- $\tfrac{6}{100}$
- $\tfrac16$
- $\tfrac13$

### Method 1: Shortcut, symmetry among 3! orders
1. Whatever three values land in positions 1, 2, 3, each of their $3! = 6$ relative orders is equally likely.
2. Exactly one of those orders is increasing, so the probability is $\tfrac16$. **Answer (d).**
3. $\tfrac{3}{100!}$ and $\tfrac{3!}{100!}$ count single permutations instead of orders; $\tfrac13$ only asks that one entry be the smallest of three.

### Check it by computer
```python
import random
n, hits = 200000, 0
for _ in range(n):
    s = random.sample(range(1, 101), 3)
    hits += s[0] < s[1] < s[2]
print(hits / n)   # close to 1/6 = 0.1667
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Permutation](https://en.wikipedia.org/wiki/Permutation)

## A3 | mcq | Puzzles · colliding ants | d
A ruler is 100 cm long with 11 ants at the marks 0, 10, 20, …, 100 cm. The ant at 0 faces the 100 cm end and the ant at 100 faces the 0 cm end; every other ant faces one end or the other. All walk at 1 cm/s in the way they face; when two ants meet, both turn around at once. An ant falls off when it passes an end. How long until every ant has fallen off?
- At most 50 seconds, but it cannot be found without knowing all the directions
- 50 seconds
- At least 50 and at most 100 seconds, but it cannot be found without knowing all the directions
- 100 seconds
- More than 100 seconds, but it cannot be found without knowing all the directions

### Method 1: Shortcut, ants that bounce look like ants that pass through
1. If two identical ants meet and both turn round, the picture is the same as if they walked through each other and swapped names. So ignore names: the set of positions moves as if every ant walked straight on.
2. A "ghost" ant walking straight from mark $x$ towards 100 leaves after $100 - x$ seconds; towards 0, after $x$ seconds. No ghost takes more than 100 s.
3. The ghost starting at 0 and facing 100 takes exactly 100 s, whatever the others do. So the ruler is empty after exactly 100 seconds. **Answer (d).**
4. The middle ants' directions change who falls when, but not the last moment, so the "cannot be determined" options are wrong.

### Check it by computer
```python
import random
def last_fall(dirs):                     # dirs: +1 towards 100, -1 towards 0
    pos = [20 * i for i in range(11)]    # half-cm units, so meetings happen on the grid
    d, alive, t = dirs[:], [True] * 11, 0
    while any(alive):
        pos = [p + s if a else p for p, s, a in zip(pos, d, alive)]; t += 0.5
        for i in range(11):
            for j in range(i + 1, 11):
                if alive[i] and alive[j] and pos[i] == pos[j]:
                    d[i], d[j] = -d[i], -d[j]
        alive = [a and 0 <= p <= 200 for a, p in zip(alive, pos)]
    return t - 0.5                       # the last ant leaves at the end mark
print({last_fall([1] + [random.choice([1, -1]) for _ in range(9)] + [-1]) for _ in range(200)})  # {100.0}
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)
- [Elastic collision](https://en.wikipedia.org/wiki/Elastic_collision)

## A4 | mcq | Combinatorics · parity and pigeonhole | a
$z_1, z_2, \dots, z_{2023}$ is a permutation of $1, 2, \dots, 2023$. What can be said about the product $\prod_{i=1}^{2023} (z_i - i)$?
- It is always even.
- It is always odd.
- Its parity always changes if we swap the values of any two of the $z_i$.
- There are always two variables whose swap changes the parity of the product, and there may also be two whose swap does not change it.
- None of these is true.

### Method 1: Shortcut, count odd positions and odd values
1. The product is odd only if every factor $z_i - i$ is odd, that is, $z_i$ and $i$ always have opposite parity.
2. Among $1, \dots, 2023$ there are 1012 odd numbers and 1011 even ones. The 1012 odd positions $i$ would then all need even values, but only 1011 even values exist.
3. So some factor is even and the product is always even. **Answer (a).**
4. Since the product is always even, no swap can change its parity, which rules out (c) and (d); (b) is the opposite of the truth.

### Check it by computer
```python
from itertools import permutations
from math import prod
n = 7   # any odd n behaves the same way
print(all(prod(z - i for i, z in enumerate(p, 1)) % 2 == 0 for p in permutations(range(1, n + 1))))  # True
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Pigeonhole principle](https://en.wikipedia.org/wiki/Pigeonhole_principle)

## A5 | mcq | Algebra · even polynomials | a
$p(x)$ is a polynomial with real coefficients and $p(r) = p(-r)$ for every real $r$. For an integer $n \ge 5$, $p(i) = i$ for all $1 \le i \le n$. What is the largest possible absolute value of the coefficient of $x^5$ in $p(x)$?
- 0
- 5
- 10
- $n$
- $n + 1$

### Method 1: Shortcut, an even polynomial has no odd powers
1. $p(r) = p(-r)$ for all $r$ means $p(x) - p(-x)$ is the zero polynomial. In $p(x) - p(-x)$ every odd power $a_k x^k$ appears as $2a_k x^k$, so every odd coefficient is 0.
2. In particular the coefficient of $x^5$ is 0, whatever the values $p(i) = i$ force. **Answer (a).**
3. Such polynomials do exist: interpolate the values $i$ at the points $i^2$ by a polynomial $q$ and take $p(x) = q(x^2)$. The data only constrain even coefficients.
4. The other options try to read something from the data $p(i) = i$, which looks like an odd function but cannot make an even polynomial odd.

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Even and odd functions](https://en.wikipedia.org/wiki/Even_and_odd_functions)

## A6 | mcq | Probability · birthday problem with months | c
Each person's birthday month is one of the 12 months, each with probability $\tfrac{1}{12}$, independently for different people. What is the smallest $n$ such that among $n$ people the probability that two share a birth month is at least $\tfrac12$?
- 3
- 4
- 5
- 6
- 7

### Method 1: Shortcut, multiply the "all different" chances
1. With $n$ people, all months differ with probability $\frac{12 \cdot 11 \cdots (12 - n + 1)}{12^n}$.
2. $n = 4$: $\frac{12 \cdot 11 \cdot 10 \cdot 9}{12^4} = \frac{11880}{20736} \approx 0.573$, so a shared month has probability $\approx 0.427 < \tfrac12$.
3. $n = 5$: multiply by $\tfrac{8}{12}$: $\approx 0.382$, so a shared month has probability $\approx 0.618 \ge \tfrac12$. **Answer (c).**
4. $n = 6$ or $7$ also pass the bar, but the question asks for the smallest.

### Check it by computer
```python
from math import perm
for n in range(2, 8):
    print(n, round(1 - perm(12, n) / 12**n, 4))   # first value >= 0.5 at n = 5
```

### Sources
- [Lesson: Conditional probability and Bayes' theorem](/lessons/conditional-probability-bayes)
- [Birthday problem](https://en.wikipedia.org/wiki/Birthday_problem)

## A7 | mcq | Geometry · Minkowski sum | b
$S$ is the unit square $\{(a, b) : 0 \le a \le 1,\ 0 \le b \le 1\}$ and $B$ is the unit disk $\{(x, y) : x^2 + y^2 \le 1\}$. Let $S + B = \{(a + x, b + y) : (a, b) \in S,\ (x, y) \in B\}$. What is the area of $S + B$?
- $\pi + 4$
- $\pi + 5$
- $\pi + 3$
- $\pi + 2$
- None of the above

### Method 1: Shortcut, square + four strips + four quarter disks
1. $S + B$ is every point within distance 1 of the square: the square "inflated" by 1.
2. It splits into the square itself (area 1), four $1 \times 1$ strips along the sides (area 4) and four quarter disks of radius 1 at the corners (together area $\pi$).
3. Total area $1 + 4 + \pi = \pi + 5$. **Answer (b).**
4. $\pi + 4$ forgets the square in the middle; $\pi + 2$ and $\pi + 3$ miss some strips.

### Method 2: Steiner's formula
1. For a convex set $K$ and a disk of radius $r$, area$(K + rB)$ = area$(K)$ + perimeter$(K)\,r + \pi r^2$.
2. Here $1 + 4 \cdot 1 + \pi = \pi + 5$.

### Check it by computer
```python
import random, math
n, hit = 400000, 0
for _ in range(n):
    u, v = random.uniform(-1, 2), random.uniform(-1, 2)
    dx, dy = max(0, -u, u - 1), max(0, -v, v - 1)   # distance to the square
    hit += dx * dx + dy * dy <= 1
print(9 * hit / n, math.pi + 5)   # both about 8.14
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Minkowski addition](https://en.wikipedia.org/wiki/Minkowski_addition)

## A8 | mcq | Combinatorics · strings without palindromes | c
How many strings of length 5 over the letters $\{A, B, C, D, E\}$ contain no palindromic substring of length at least 2? (A palindrome reads the same backwards, like ABBA or KAYAK.)
- 243
- 405
- 540
- 675
- 1280

### Method 1: Shortcut, only lengths 2 and 3 matter
1. Every palindrome of length at least 2 has a palindrome of length 2 or 3 at its centre (two equal neighbours, or $xyx$). So the condition is: $s_i \ne s_{i+1}$ and $s_i \ne s_{i+2}$ for all $i$.
2. Choose letters left to right: the first in 5 ways, the second in 4 (not the first), and each later letter in 3 (not equal to either of the two before it, which differ from each other).
3. $5 \cdot 4 \cdot 3 \cdot 3 \cdot 3 = 540$. **Answer (c).**
4. 1280 $= 5 \cdot 4^4$ only forbids equal neighbours and still allows patterns like ABA.

### Check it by computer
```python
from itertools import product
print(sum(1 for s in product('ABCDE', repeat=5)
          if all(s[i] != s[i + 1] for i in range(4)) and all(s[i] != s[i + 2] for i in range(3))))  # 540
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Palindrome](https://en.wikipedia.org/wiki/Palindrome)

## A9 | mcq | Calculus · improper integral by substitution | d
Compute $\displaystyle\int_{16}^{\infty} \frac{1}{x}\cdot\frac{1}{\sqrt{\sqrt{x} - 1}}\,dx$.
- 0
- $\tfrac{\pi}{3}$
- $\tfrac{\pi}{2}$
- $\tfrac{2\pi}{3}$
- $2\pi$

### Method 1: Shortcut, put $t = \sqrt{\sqrt x - 1}$
1. Then $\sqrt x = t^2 + 1$, $x = (t^2 + 1)^2$ and $dx = 4t(t^2 + 1)\,dt$.
2. The integrand becomes $\frac{1}{(t^2 + 1)^2}\cdot\frac1t\cdot 4t(t^2 + 1)\,dt = \frac{4}{1 + t^2}\,dt$.
3. Limits: $x = 16$ gives $t = \sqrt3$; $x \to \infty$ gives $t \to \infty$.
4. $4\left(\tfrac{\pi}{2} - \arctan\sqrt3\right) = 4\left(\tfrac{\pi}{2} - \tfrac{\pi}{3}\right) = \tfrac{2\pi}{3}$. **Answer (d).**
5. The integrand is positive, so 0 is impossible; $\tfrac{\pi}{3}$ and $\tfrac{\pi}{2}$ come from dropping the factor 4 or using the wrong lower limit.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x', positive=True)
print(sp.integrate(1 / (x * sp.sqrt(sp.sqrt(x) - 1)), (x, 16, sp.oo)))  # 2*pi/3
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Integration by substitution](https://en.wikipedia.org/wiki/Integration_by_substitution)

## A10 | mcq | Linear algebra · orthogonal matrices | e
$M$ is a real $3 \times 3$ matrix with $M^T M = I$. Which of these are true? (i) Some non-zero $x \in \mathbb{R}^3$ has $Mx = 0$. (ii) There are non-zero $x, y$ such that the angle between $x$ and $y$ differs from the angle between $Mx$ and $My$. (iii) Some non-zero $x$ has a length different from that of $Mx$.
- Only (i)
- Only (ii)
- Only (iii)
- All three
- None of the three

### Method 1: Shortcut, $M$ keeps every dot product
1. $(Mx)\cdot(My) = x^T M^T M y = x^T y = x \cdot y$. So $M$ keeps dot products.
2. With $y = x$: $\|Mx\| = \|x\|$, so lengths are kept and (iii) is false. A non-zero $x$ cannot go to 0, so (i) is false.
3. Dot products and lengths are kept, so $\cos\theta = \frac{x \cdot y}{\|x\|\|y\|}$ is kept: angles are kept and (ii) is false. **Answer (e).**
4. Each of (i), (ii), (iii) describes something a rotation or reflection never does.

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Orthogonal matrix](https://en.wikipedia.org/wiki/Orthogonal_matrix)

## A11 | mcq | Linear algebra · dimension of a span | e
$P_0(x) = 1$, $P_1(x) = 2x$ and $P_{n+1}(x) = 2xP_n(x) - P_{n-1}(x)$ for $n \ge 1$. What is the dimension of the span of $\{P_0, P_1, P_2, P_3, P_4\}$ in the vector space of real polynomials?
- 1
- 2
- 3
- 4
- 5

### Method 1: Shortcut, the degrees are 0, 1, 2, 3, 4
1. By induction $P_n$ has degree exactly $n$ with leading coefficient $2^n$: multiplying by $2x$ raises the degree by one and $P_{n-1}$ cannot cancel the top term.
2. Polynomials of five different degrees are linearly independent (look at the highest degree in any combination).
3. So the span has dimension 5. **Answer (e).**
4. Smaller answers would need some $P_n$ to be a combination of the others, which different degrees rule out.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
P = [sp.Integer(1), 2 * x]
for n in range(1, 4):
    P.append(sp.expand(2 * x * P[-1] - P[-2]))
print(P, sp.Matrix([[sp.Poly(p, x).coeff_monomial(x**k) for k in range(5)] for p in P]).rank())  # rank 5
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Chebyshev polynomials](https://en.wikipedia.org/wiki/Chebyshev_polynomials)

## A12 | mcq | Order theory · well-quasi-orders | a
Call a set $S$ of rational numbers "nice" if every infinite sequence $x_1, x_2, \dots$ of elements of $S$ has two indices $i < j$ with $x_i \le x_j$. Which are true? (i) $\mathbb{N}$ is nice. (ii) $\mathbb{Z}$ is nice. (iii) The positive rationals are nice.
- Only (i)
- Only (i) and (ii)
- Only (i) and (iii)
- All three
- None of the three

### Method 1: Shortcut, nice means "no infinite strictly decreasing sequence"
1. A sequence with no $i < j$ and $x_i \le x_j$ is strictly decreasing. So $S$ is nice exactly when it has no infinite strictly decreasing sequence.
2. $\mathbb{N}$: a strictly decreasing sequence of natural numbers must stop, so $\mathbb{N}$ is nice.
3. $\mathbb{Z}$: $-1, -2, -3, \dots$ decreases forever, not nice. Positive rationals: $1, \tfrac12, \tfrac13, \dots$ decreases forever, not nice. **Answer (a).**
4. Options with (ii) or (iii) miss these two counterexamples; (e) forgets that $\mathbb{N}$ is well ordered.

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Well-quasi-ordering](https://en.wikipedia.org/wiki/Well-quasi-ordering)

## A13 | mcq | Probability · generating functions | c
For $n \ge 100$, $X_1, \dots, X_n$ are independent, each 0 or 1 with $\Pr[X_i = 1] = \tfrac23$. $S = \sum X_i$, and $p(x)$ is the polynomial whose coefficient of $x^j$ is $\Pr[S = j]$. What is $p'(1)$?
- 0
- $n$
- $\tfrac{2n}{3}$
- $\tfrac{4n^2 + 2n}{9}$
- $\tfrac{4n^2 - 4n}{9}$

### Method 1: Shortcut, $p'(1)$ is the mean
1. $p'(x) = \sum_j j \Pr[S = j]\,x^{j-1}$, so $p'(1) = \sum_j j\Pr[S = j] = E[S]$.
2. By linearity $E[S] = n \cdot \tfrac23 = \tfrac{2n}{3}$. **Answer (c).**
3. $\tfrac{4n^2 - 4n}{9}$ is $p''(1) = E[S(S-1)]$, a second derivative; $n$ would need every $X_i = 1$.

### Method 2: Write $p$ out
1. Independence gives $p(x) = \left(\tfrac13 + \tfrac23 x\right)^n$.
2. $p'(x) = n \cdot \tfrac23 \left(\tfrac13 + \tfrac23 x\right)^{n-1}$, and at $x = 1$ the bracket is 1: $p'(1) = \tfrac{2n}{3}$.

### Check it by computer
```python
import sympy as sp
x, n = sp.symbols('x n', positive=True)
p = ((1 + 2 * x) / 3) ** n
print(sp.simplify(sp.diff(p, x).subs(x, 1)))  # 2*n/3
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Probability-generating function](https://en.wikipedia.org/wiki/Probability-generating_function)

## A14 | mcq | Linear algebra · row sums | b
$A$ and $B$ are invertible real $n \times n$ matrices; every row of $A$ sums to 1 and every row of $B$ sums to 2. Which are true? (i) Every row of $AB$ sums to 2. (ii) Every row of $A^{-1}B$ sums to 2. (iii) Every row of $A^{-1}B^{-1}$ sums to $\tfrac12$.
- None of them
- All three
- (i) only, not necessarily (ii) or (iii)
- (i) and (ii), not necessarily (iii)
- (i) and (iii), not necessarily (ii)

### Method 1: Shortcut, row sums are an eigenvalue of the all-ones vector
1. Let $\mathbf 1$ be the all-ones column. "Rows of $A$ sum to 1" means $A\mathbf 1 = \mathbf 1$; for $B$, $B\mathbf 1 = 2\cdot\mathbf 1$.
2. Inverting: $A^{-1}\mathbf 1 = \mathbf 1$ and $B^{-1}\mathbf 1 = \tfrac12\mathbf 1$.
3. (i) $AB\mathbf 1 = A(2\cdot\mathbf 1) = 2\cdot\mathbf 1$. (ii) $A^{-1}B\mathbf 1 = 2A^{-1}\mathbf 1 = 2\cdot\mathbf 1$. (iii) $A^{-1}B^{-1}\mathbf 1 = \tfrac12 A^{-1}\mathbf 1 = \tfrac12\mathbf 1$. All three hold. **Answer (b).**
4. The "not necessarily" options forget that inverting keeps $\mathbf 1$ as an eigenvector, with the reciprocal eigenvalue.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(1)
def rows_sum_to(s, n=4):
    M = rng.normal(size=(n, n)); return M - M.sum(1, keepdims=True) / n + s / n
A, B = rows_sum_to(1), rows_sum_to(2)
inv = np.linalg.inv
print((A @ B).sum(1), (inv(A) @ B).sum(1), (inv(A) @ inv(B)).sum(1))  # 2s, 2s, 0.5s
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Stochastic matrix](https://en.wikipedia.org/wiki/Stochastic_matrix)

## A15 | mcq | Puzzles · common knowledge | a
Michelle privately gives Asna and Badri two different numbers from $\{1, 2, 3, \dots\}$; each knows only their own number and that the two differ. Asked who has the larger number: Asna says she doesn't know; Badri says he doesn't know either; Asna then says she now knows who has the larger number; Badri then says he now knows both numbers. What were Asna's and Badri's numbers?
- Asna 2, Badri 3
- Asna 3, Badri 2
- Asna 3, Badri 4
- Asna 4, Badri 3
- None of the above

### Method 1: Shortcut, strike out numbers round by round
1. Asna doesn't know: with 1 she would know Badri is larger. So Asna $\ne 1$.
2. Badri doesn't know: with 1 he would know; with 2 he would know too, since Asna is not 1 and so must be at least 3. So Badri $\notin \{1, 2\}$.
3. Asna now knows: Badri is at least 3. If Asna has 2, Badri is larger; if Asna has 3, Badri is at least 4 and still larger. With 4 or more she could not tell. So Asna $\in \{2, 3\}$.
4. Badri now knows both numbers: with 3 he knows Asna is 2 (not 3, the numbers differ); with 4 or more Asna could be 2 or 3. So Badri has 3 and Asna 2. **Answer (a).**
5. (b) and (d) give Badri a number already ruled out in step 2; in (c) Badri, holding 4, could not tell 2 from 3.

### Check it by computer
```python
N = 60   # large enough; only small numbers matter
S = [(a, b) for a in range(1, N + 1) for b in range(1, N + 1) if a != b]
knowsA = lambda S, a: len({x > y for x, y in S if x == a}) == 1
knowsB = lambda S, b: len({x > y for x, y in S if y == b}) == 1
S = [p for p in S if not knowsA(S, p[0])]
S = [p for p in S if not knowsB(S, p[1])]
S = [p for p in S if knowsA(S, p[0]) and p[0] < N - 5]   # Asna near N "knows" only because we cut off at N
S = [p for p in S if sum(q[1] == p[1] for q in S) == 1]
print([p for p in S if max(p) < N // 2])   # [(2, 3)]
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)
- [Common knowledge (logic)](https://en.wikipedia.org/wiki/Common_knowledge_(logic))
