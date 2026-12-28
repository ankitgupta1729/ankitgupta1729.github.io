---
id: tifr-2025-cs
exam: tifr
year: 2025
subject: Computer Science and LIDS
title: TIFR GS 2025, Computer Science and LIDS
paper: https://www.tifr.res.in/academics/docs/past_QP/GS2025_QP_CS_LIDS.pdf
source: official
status: verified
key: TIFR's "Final Answer Key" version of the paper, which ticks the correct option of every question; every answer here agrees with it.
marking: Multiple-choice questions with five options and one right answer, in three parts. Part A is the common section, Part B is Computer Science and Part C is Learning, Information and Data Sciences. The score here counts one mark per correct answer; see TIFR's exam instructions for that year's exact marks and negative marking.
notes: Questions are restated in our own words; open the official paper for the exact wording and figures. TIFR numbers each section from 1; here the common section is A1 to A15, the Computer Science section B1 onwards and the LIDS section C1 onwards.
---

## A1 | mcq | Number theory · perfect squares | c
What is the smallest positive integer $k$ such that $k \cdot 2^3\, 3^2\, 4^3\, 5^7\, 6^5$ is a perfect square?
- 6
- 10
- 15
- 60
- 210

### Method 1: Shortcut, collect the prime exponents
1. Write everything in primes: $4^3 = 2^6$ and $6^5 = 2^5 3^5$. So the product is $2^{3+6+5}\,3^{2+5}\,5^7 = 2^{14}\,3^{7}\,5^{7}$.
2. A square needs every exponent even. $2^{14}$ is fine; $3^7$ and $5^7$ each need one more factor.
3. The smallest fix is $k = 3 \times 5 = 15$. **Answer (c).**
4. 6 and 60 bring in an extra 2, which makes the exponent of 2 odd; 10 leaves the 3 odd; 210 adds a stray 2 and 7.

### Check it by computer
```python
from math import isqrt
N = 2**3 * 3**2 * 4**3 * 5**7 * 6**5
k = next(k for k in range(1, 1000) if isqrt(k * N) ** 2 == k * N)
print(k)  # 15
```

### Sources
- [Lesson: Divisibility and congruences](/lessons/number-theory-congruences)
- [Square number](https://en.wikipedia.org/wiki/Square_number)

## A2 | mcq | Probability · birthday problem | c
A room holds $k$ people, where $k = 3$ with probability $\tfrac14$, $k = 5$ with probability $\tfrac14$ and $k = 10$ with probability $\tfrac12$. Each person's birthday falls on one of the 7 days of the week, all days equally likely and independently. What is the probability that at least two people share a weekday?
- $\tfrac12\left(1 + \tfrac{15 \times 61}{49^2}\right)$
- $1 - \tfrac12\left(\tfrac{30}{49} + \tfrac{360}{49^2}\right)$
- $1 - \tfrac{15}{98}\left(1 + \tfrac{12}{49}\right)$
- $1 - \tfrac{15 \times 61}{49^2}$
- $\tfrac47$

### Method 1: Shortcut, condition on k and count "all different"
1. With 10 people and 7 days a repeat is certain (pigeonhole), so "no repeat" has probability 0 when $k = 10$.
2. $k = 3$: all different with probability $\frac{7 \cdot 6 \cdot 5}{7^3} = \frac{30}{49}$.
3. $k = 5$: all different with probability $\frac{7 \cdot 6 \cdot 5 \cdot 4 \cdot 3}{7^5} = \frac{360}{49^2}$.
4. $P(\text{no repeat}) = \frac14 \cdot \frac{30}{49} + \frac14 \cdot \frac{360}{49^2} = \frac{15}{98} + \frac{15}{98}\cdot\frac{12}{49}$.
5. So $P(\text{repeat}) = 1 - \frac{15}{98}\left(1 + \frac{12}{49}\right) = \frac{3887}{4802} \approx 0.809$. **Answer (c).**
6. Option (b) uses weight $\tfrac12$ instead of $\tfrac14$ for the two small cases: it forgets that those cases only have probability $\tfrac14$ each.

### Check it by computer
```python
from fractions import Fraction as F
p3 = F(7 * 6 * 5, 7**3)
p5 = F(7 * 6 * 5 * 4 * 3, 7**5)
print(1 - (F(1, 4) * p3 + F(1, 4) * p5), 1 - F(15, 98) * (1 + F(12, 49)))  # 3887/4802 twice
```

### Sources
- [Lesson: Conditional probability and Bayes' theorem](/lessons/conditional-probability-bayes)
- [Birthday problem](https://en.wikipedia.org/wiki/Birthday_problem)

## A3 | mcq | Number theory · number of divisors | b
How many positive divisors does $2^2\, 3^3\, 4^4\, 5^5$ have? (For example, 12 has 6 divisors: 1, 2, 3, 4, 6, 12.)
- 240
- 264
- 324
- 360
- None of these

### Method 1: Shortcut, rewrite in primes, then multiply (exponent + 1)
1. $4^4 = 2^8$, so the number is $2^{10}\, 3^3\, 5^5$.
2. A divisor picks an exponent of 2 from 0 to 10 (11 ways), of 3 from 0 to 3 (4 ways) and of 5 from 0 to 5 (6 ways).
3. $11 \times 4 \times 6 = 264$. **Answer (b).**
4. The trap is to treat 4 as a prime: $3 \cdot 4 \cdot 5 \cdot 6 = 360$, option (d).

### Check it by computer
```python
N = 2**2 * 3**3 * 4**4 * 5**5
print(sum(1 for d in range(1, int(N**0.5) + 1) if N % d == 0) * 2)  # 264 (N is not a square)
```

### Sources
- [Lesson: Divisibility and congruences](/lessons/number-theory-congruences)
- [Divisor function](https://en.wikipedia.org/wiki/Divisor_function)

## A4 | mcq | Probability · Bayes' theorem | e
Bag 1 has 10 red and 90 blue balls; bag 2 has 90 red and 10 blue. You pick a bag at random (each with probability $\tfrac12$), draw a ball, and it is red. You throw it away and draw another ball from the same bag. Let $p$ be the probability that this second ball is also red. Which is true?
- $0 \le p \le 0.33$
- $0.33 \le p < 0.50$
- $p = 0.5$
- $0.50 < p < 0.66$
- $0.66 \le p \le 1$

### Method 1: Shortcut, the red ball tells you which bag
1. A red first ball makes bag 2 far more likely: $P(\text{bag 2} \mid \text{red}) = \frac{0.9}{0.1 + 0.9} = 0.9$.
2. From bag 2 the next ball is red with probability $\frac{89}{99}$; from bag 1, $\frac{9}{99}$.
3. $p = 0.9 \cdot \frac{89}{99} + 0.1 \cdot \frac{9}{99} = \frac{81}{99} = \frac{9}{11} \approx 0.818$. **Answer (e).**
4. Answering 0.5 ignores the evidence: the first red ball changes which bag you are holding.

### Method 2: Joint probability
1. $P(\text{red, red}) = \frac12\cdot\frac{10}{100}\cdot\frac{9}{99} + \frac12\cdot\frac{90}{100}\cdot\frac{89}{99} = \frac{9}{22}$ and $P(\text{first red}) = \frac12$.
2. $p = \frac{9/22}{1/2} = \frac{9}{11}$.

### Check it by computer
```python
from fractions import Fraction as F
both = F(1, 2) * F(10, 100) * F(9, 99) + F(1, 2) * F(90, 100) * F(89, 99)
print(both / F(1, 2), float(both / F(1, 2)))  # 9/11 0.818...
```

### Sources
- [Lesson: Conditional probability and Bayes' theorem](/lessons/conditional-probability-bayes)
- [Bayes' theorem](https://en.wikipedia.org/wiki/Bayes%27_theorem)

## A5 | mcq | Puzzles · logical deduction | a
Three drawers hold 10 red socks, 10 blue socks, and 5 red with 5 blue. They carry labels R, B and M (mixed), but every label is wrong. You may only pull socks out one at a time and look at their colour. How many socks must you look at to identify every drawer?
- One
- Two
- Three
- Four
- Six

### Method 1: Shortcut, draw from the drawer labelled M
1. The drawer labelled M is not the mixed one, so it is all red or all blue. One sock from it tells you which.
2. Say it is red. Then the drawer labelled B cannot be blue (wrong label) and cannot be red (already found), so it is mixed.
3. The drawer labelled R is then blue. Everything is known after **one sock. Answer (a).**
4. Drawing from the R or B drawer does not work in one go: a red sock from the drawer labelled B could come from the red drawer or the mixed one.

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)
- [MIT OCW 6.042J: Mathematics for Computer Science](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/)

## A6 | mcq | Linear algebra · eigenvalues | d
$A = \begin{pmatrix} 3 & 0 & 1 \\ 0 & 2 & 0 \\ x & 0 & 1 \end{pmatrix}$. If all three eigenvalues of $A$ are equal, what is $x$?
- 2
- −2
- 1
- −1
- 0

### Method 1: Shortcut, the middle row gives one eigenvalue
1. Row 2 and column 2 are zero apart from the 2, so $\lambda = 2$ is an eigenvalue. All three must then equal 2.
2. The other two are the eigenvalues of $\begin{pmatrix}3 & 1\\ x & 1\end{pmatrix}$: roots of $\lambda^2 - 4\lambda + (3 - x) = 0$.
3. Their sum is 4, so both are 2 exactly when the product is 4: $3 - x = 4$, giving $x = -1$. **Answer (d).**
4. With $x = 0$ the eigenvalues are 3, 2, 1; with $x = 1$ or 2 they are real and distinct; with $x = -2$ they are complex.

### Check it by computer
```python
import sympy as sp
A = sp.Matrix([[3, 0, 1], [0, 2, 0], [-1, 0, 1]])
print(A.eigenvals())  # {2: 3}
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [MIT OCW 18.06: Linear Algebra](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/)

## A7 | mcq | Geometry · volume of a cone | e
A cone stands on its circular base and holds liquid up to half its height $h$. It is turned upside down (point at the bottom) and the liquid now reaches height $\alpha h$, measured from the point. Which is true?
- $\alpha \le 0.5$
- $0.5 < \alpha < 0.6$
- $0.6 < \alpha \le 0.7$
- $0.7 < \alpha \le 0.8$
- $0.8 < \alpha \le 1$

### Method 1: Shortcut, the empty part is a small cone
1. Upright, the empty top part is a cone similar to the whole with half the height, so it has $\left(\tfrac12\right)^3 = \tfrac18$ of the volume. The liquid is $\tfrac78$ of the cone.
2. Upside down, the liquid is a cone of height $\alpha h$ with volume $\alpha^3$ of the whole.
3. $\alpha^3 = \tfrac78$, so $\alpha = (7/8)^{1/3} \approx 0.956$. **Answer (e).**
4. The tempting $\alpha = 0.5$ forgets that volume grows as the cube of the height.

### Check it by computer
```python
print((7 / 8) ** (1 / 3))  # 0.9564...
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Cone](https://en.wikipedia.org/wiki/Cone)

## A8 | mcq | Combinatorics · Latin squares | c
$\mathcal C$ is the set of all $n \times n$ matrices with entries in $\{1, \dots, n\}$ in which every row and every column is a permutation of $1, \dots, n$ (Latin squares). A matrix $X$ is chosen uniformly from $\mathcal C$. What is the expected trace of $X$?
- $n$
- $n^2/2$
- $n(n+1)/2$
- $(n+1)^2/2$
- $n^2$

### Method 1: Shortcut, relabel the symbols
1. Apply any permutation $\sigma$ of the symbols $1, \dots, n$ to every entry. A Latin square stays a Latin square, and this is a bijection of $\mathcal C$.
2. So each diagonal entry $X_{ii}$ is equally likely to be any of $1, \dots, n$, and $E[X_{ii}] = \frac{n+1}{2}$.
3. By linearity, $E[\operatorname{trace}] = n \cdot \frac{n+1}{2} = \frac{n(n+1)}{2}$. **Answer (c).**
4. The example given (a 3 by 3 square with trace 3+3+3 = 9) is not typical; the trace varies from square to square, and only its average is asked.

### Check it by computer
```python
import itertools
n = 3
perms = list(itertools.permutations(range(1, n + 1)))
squares = [r for r in itertools.product(perms, repeat=n)
           if all(len({row[c] for row in r}) == n for c in range(n))]
print(sum(sum(r[i][i] for i in range(n)) for r in squares) / len(squares))  # 6.0 = 3*4/2
```

### Sources
- [Latin square](https://en.wikipedia.org/wiki/Latin_square)
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)

## A9 | mcq | Combinatorics · independent sets on a chessboard | c
What is the largest number of knights that can be placed on a $60 \times 60$ chessboard so that no two attack each other? (A knight attacks squares two steps away in one direction and one step in the other.)
- 1200
- 1500
- 1800
- 2100
- 2400

### Method 1: Shortcut, a knight always changes colour
1. A knight's move always goes from a white square to a black one. So knights placed on all squares of one colour never attack each other: that gives $\frac{60^2}{2} = 1800$.
2. You cannot do better. Split the board into $2 \times 4$ blocks (there are $\frac{3600}{8} = 450$ of them). In a $2 \times 4$ block the 8 squares pair up into 4 knight-move pairs (each square in the top row with the square two columns over in the bottom row), and each pair can hold at most one knight.
3. So at most $450 \times 4 = 1800$. **Answer (c).**
4. 2100 and 2400 are more than half the board, which the pairing rules out; 1200 and 1500 are achievable but not the maximum.

### Check it by computer
```python
# The same bound holds on smaller even boards; check 4x4 and 6x6 by brute force on one colour class
def ok(cells):
    s = set(cells)
    return all((r + dr, c + dc) not in s for r, c in cells
               for dr, dc in [(1, 2), (2, 1), (-1, 2), (-2, 1)])
for n in (4, 6):
    white = [(r, c) for r in range(n) for c in range(n) if (r + c) % 2 == 0]
    print(n, len(white), ok(white))  # n*n/2 knights, none attacking
print(60 * 60 // 2)  # 1800
```

### Sources
- [Knight's graph](https://en.wikipedia.org/wiki/Knight%27s_graph)
- [Lesson: Graph theory](/lessons/graph-theory)

## A10 | mcq | Number theory · modular arithmetic | c
A clock shows 3:00. After $10^{1024}$ minutes, which minute mark does the minute hand point to?
- 0
- 20
- 40
- 50
- 10

### Method 1: Shortcut, work modulo 60
1. The minute hand returns to the same place every 60 minutes, so only $10^{1024} \bmod 60$ matters. At 3:00 it points to 0.
2. $100 = 60 + 40$, so $10^2 \equiv 40 \pmod{60}$. Then $10^3 \equiv 400 \equiv 40$, and $40 \times 10 = 400 \equiv 40$ again: every power $10^k$ with $k \ge 2$ leaves remainder 40.
3. So the hand points to minute mark **40. Answer (c).**
4. The tempting 0 assumes $10^{1024}$ is a multiple of 60; it is not, because it has no factor 3.

### Check it by computer
```python
print(pow(10, 1024, 60))  # 40
```

### Sources
- [Lesson: Divisibility and congruences](/lessons/number-theory-congruences)
- [Modular arithmetic](https://en.wikipedia.org/wiki/Modular_arithmetic)

## A11 | mcq | Combinatorics · counting up to rotation | a
The 6 faces of a cube are painted with 6 different colours, one colour per face. Two colourings are the same if a rotation of the cube turns one into the other. How many different colourings are there?
- 30
- 60
- 120
- 360
- 720

### Method 1: Shortcut, divide by the rotations
1. There are $6! = 720$ ways to paint fixed faces.
2. A cube has 24 rotations, and with all colours different no rotation (other than doing nothing) fixes a colouring. So each colouring is counted exactly 24 times.
3. $720 / 24 = 30$. **Answer (a).**

### Method 2: Fix colours one at a time
1. Put colour 1 on the bottom (any colouring can be rotated so). The top face then has 5 choices.
2. The remaining 4 colours go round the side; turning the cube about its vertical axis makes the 4 rotations of the ring look the same, so $4!/4 = 6$ ways.
3. $5 \times 6 = 30$.

### Sources
- [Burnside's lemma](https://en.wikipedia.org/wiki/Burnside%27s_lemma)
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)

## A12 | mcq | Probability · geometric distribution | a
A coin shows heads with probability $p$, $0 < p < 1$. A *trial* tosses it until the first head; its value is the number of tosses. Akhil does $n$ independent trials and records $A$, the largest value; Bela does $n$ independent trials and records $B$, the average value. Which is correct?
- $E[A]$ strictly increases with $n$, while $E[B]$ does not depend on $n$
- $E[A]$ is not constant but not strictly increasing, while $E[B]$ does not depend on $n$
- $E[A]$ and $E[B]$ both strictly increase with $n$
- $E[A]$ never decreases while $E[B]$ strictly decreases with $n$
- Neither depends on $n$

### Method 1: Shortcut, average stays put, maximum keeps growing
1. Each trial has mean $1/p$. By linearity, $E[B] = \frac1n \cdot n \cdot \frac1p = \frac1p$ for every $n$.
2. Adding one more trial can only raise the maximum, and it raises it with positive probability (the new trial beats all the old ones with positive probability). So $E[A_{n+1}] > E[A_n]$.
3. **Answer (a).**
4. (d) fails because the average does not drift; (b) fails because the increase is strict.

### Check it by computer
```python
p = 0.5
def EA(n, K=200):  # E[max] = sum_{k>=0} P(max > k) = sum (1 - (1-q^k)^n), q = 1-p
    q = 1 - p
    return sum(1 - (1 - q**k) ** n for k in range(K))
print([round(EA(n), 4) for n in range(1, 6)])  # strictly increasing: 2.0, 2.6667, ...
```

### Sources
- [Geometric distribution](https://en.wikipedia.org/wiki/Geometric_distribution)
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)

## A13 | mcq | Probability · uniform point on a sphere | b
A point $(X, Y, Z)$ is chosen uniformly on the unit sphere $x^2 + y^2 + z^2 = 1$ in three dimensions. What is the variance of $Z$?
- $1/2$
- $1/3$
- $1/4$
- $1/5$
- $1$

### Method 1: Shortcut, symmetry
1. By symmetry $E[Z] = 0$ and $E[X^2] = E[Y^2] = E[Z^2]$.
2. These add to $E[X^2 + Y^2 + Z^2] = 1$, so $E[Z^2] = \frac13$.
3. $\operatorname{Var}(Z) = E[Z^2] - 0 = \frac13$. **Answer (b).**

### Method 2: Archimedes
1. On the unit sphere, $Z$ is uniform on $[-1, 1]$ (equal heights cut equal areas, Archimedes' hat-box theorem).
2. A uniform variable on $[-1,1]$ has variance $\frac{2^2}{12} = \frac13$.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(1)
v = rng.standard_normal((10**6, 3))
v /= np.linalg.norm(v, axis=1)[:, None]
print(round(v[:, 2].var(), 3))  # 0.333
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Archimedes' hat-box theorem](https://en.wikipedia.org/wiki/Archimedes%27_hat-box_theorem)

## A14 | mcq | Complex analysis · Gauss–Lucas | b
Complex numbers $c_1, \dots, c_n$ are the vertices of a convex polygon $C$, and $z$ satisfies $\displaystyle\sum_{k=1}^{n} \frac{1}{z - c_k} = 0$. Then:
- $z$ always lies strictly outside $C$
- $z$ always lies inside or on $C$
- $z$ may be inside or outside, depending on the $c_k$
- if $z$ is inside $C$, it must be the centroid $\frac1n\sum c_k$
- None of these

### Method 1: Shortcut, a weighted average
1. Write $\frac{1}{z - c_k} = \frac{\overline{z - c_k}}{|z - c_k|^2}$. Taking conjugates, the equation says $\sum_k \frac{z - c_k}{|z - c_k|^2} = 0$.
2. With weights $w_k = 1/|z - c_k|^2 > 0$, this gives $z = \frac{\sum w_k c_k}{\sum w_k}$: a weighted average of the vertices.
3. A weighted average with positive weights lies in the convex hull, which is $C$. **Answer (b).**
4. (d) is false: with weights that differ, $z$ need not be the centroid. This is the idea behind the Gauss–Lucas theorem: the roots of $P'$ lie in the convex hull of the roots of $P$, since $P'/P = \sum 1/(z - c_k)$.

### Sources
- [Gauss–Lucas theorem](https://en.wikipedia.org/wiki/Gauss%E2%80%93Lucas_theorem)
- [Lesson: Complex analysis](/lessons/complex-analysis)

## A15 | mcq | Combinatorics · forbidden pairs | b
How many subsets of $\{1, 2, \dots, 2n\}$ contain no two numbers that add up to $2n + 1$?
- $3^n + \binom{2n}{2}$
- $3^n$
- $4^n - \binom{2n}{2}$
- $2^n$
- None of these

### Method 1: Shortcut, pair up the numbers
1. The pairs that add to $2n+1$ are $\{1, 2n\}, \{2, 2n-1\}, \dots, \{n, n+1\}$: $n$ disjoint pairs covering every number once.
2. From each pair we may take neither, the smaller, or the larger, but not both: 3 choices, independently.
3. Total $3^n$. **Answer (b).**
4. $2^n$ forgets the "take neither" option is separate from the two singles; $4^n$ is all subsets.

### Check it by computer
```python
for n in range(1, 6):
    N = 2 * n
    c = sum(1 for m in range(1 << N)
            if not any((m >> (a - 1)) & 1 and (m >> (N - a)) & 1 for a in range(1, n + 1)))
    print(n, c, 3**n)
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Rule of product](https://en.wikipedia.org/wiki/Rule_of_product)

## B1 | mcq | Algorithms · recurrences | a
Solve $T(n) = T(n/2) + T(n/3) + T(n/6) + O(n)$, with $T(n) = 5$ for all $n < 100$.
- $T(n) = \Theta(n \log n)$
- $T(n) = \Theta(n \log^2 n)$
- $T(n) = \Theta(n^2)$
- $T(n) = \Theta(n^2 \log n)$
- $T(n) = 2^{\Theta(n)}$

### Method 1: Shortcut, the pieces add up to exactly $n$
1. The three subproblems have sizes $n/2 + n/3 + n/6 = n$: every level of the recursion tree does $\Theta(n)$ work in total (the sizes at each level still add to $n$, until pieces drop below 100).
2. The tree is $\Theta(\log n)$ deep: the shortest branch (always $/6$) has $\log_6 n$ levels and the longest (always $/2$) has $\log_2 n$, both $\Theta(\log n)$.
3. $\Theta(n)$ per level times $\Theta(\log n)$ levels: $\Theta(n \log n)$. **Answer (a).**
4. This is the Akra–Bazzi case $\sum a_i b_i^p = 1$ with $p = 1$: $(1/2) + (1/3) + (1/6) = 1$, and $f(n) = n = n^p$ gives $\Theta(n^p \log n)$.

### Check it by computer
```python
from functools import lru_cache
@lru_cache(None)
def T(n):
    return 5 if n < 100 else T(n // 2) + T(n // 3) + T(n // 6) + n
import math
for n in (10**4, 10**5, 10**6):
    print(n, round(T(n) / (n * math.log(n)), 3))   # the ratio settles near a constant
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Akra–Bazzi method](https://en.wikipedia.org/wiki/Akra%E2%80%93Bazzi_method)

## B2 | mcq | Logic · satisfiability and validity | a
$\varphi$ is a propositional formula on $n \ge 1$ variables. Consider (i) $\varphi$ is satisfiable, (ii) $\neg\varphi$ is unsatisfiable, (iii) $\varphi$ is a tautology, (iv) $\neg\varphi$ is a contradiction. Which is always true for every such $\varphi$?
- (i) $\not\Leftrightarrow$ (ii), and (ii) $\Leftrightarrow$ (iii) $\Leftrightarrow$ (iv)
- (i) $\not\Leftrightarrow$ (ii), (ii) $\not\Leftrightarrow$ (iii), and (iii) $\Leftrightarrow$ (iv)
- (i) $\not\Leftrightarrow$ (ii), (iii) $\not\Leftrightarrow$ (iv), and (ii) $\Leftrightarrow$ (iii)
- (i) $\not\Leftrightarrow$ (ii), (ii) $\not\Leftrightarrow$ (iii), and (iii) $\not\Leftrightarrow$ (iv)
- (i) $\Leftrightarrow$ (ii) $\Leftrightarrow$ (iii) $\Leftrightarrow$ (iv)

### Method 1: Shortcut, three of them say "true under every assignment"
1. $\neg\varphi$ unsatisfiable means $\neg\varphi$ is false everywhere, i.e. $\varphi$ is true everywhere: (ii) is the same as (iii). A contradiction is a formula false everywhere, so (iv) says the same again.
2. (i) is weaker: $\varphi = x_1$ is satisfiable but not a tautology. So (i) is not equivalent to (ii). **Answer (a).**
3. (b), (c) and (d) each deny an equivalence among (ii), (iii), (iv) that always holds; (e) claims (i) $\Leftrightarrow$ (ii), which $x_1$ breaks.

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)

## B3 | mcq | Set theory · countability | e
Which of these sets are countable? (i) $\mathbb{N}$; (ii) $\mathbb{Q}$; (iii) all functions from $\mathbb{N}$ to $\{1, 2, 3, 4, 5\}$; (iv) all functions from $\{1, 2, 3, 4, 5\}$ to $\mathbb{N}$.
- only (i)
- only (i) and (ii)
- only (i) and (iv)
- only (i), (ii) and (iii)
- only (i), (ii) and (iv)

### Method 1: Shortcut, finite tuples are countable, infinite sequences are not
1. $\mathbb{N}$ is countable by definition, and $\mathbb{Q}$ is countable (list fractions $p/q$ by $|p| + q$).
2. A function from $\{1, \dots, 5\}$ to $\mathbb{N}$ is just a 5-tuple of naturals, and $\mathbb{N}^5$ is countable (a finite product of countable sets). So (iv) is countable.
3. A function from $\mathbb{N}$ to $\{1, \dots, 5\}$ is an infinite sequence of digits 1 to 5. Cantor's diagonal argument (change the $k$-th digit of the $k$-th sequence) shows no list can contain them all: uncountable. **Answer (e).**

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Cantor's diagonal argument](https://en.wikipedia.org/wiki/Cantor%27s_diagonal_argument)

## B4 | mcq | Theory of computation · machine models | b
$L_1$, $L_2$, $L_3$, $L_4$ are the classes of languages recognised by deterministic pushdown automata, nondeterministic pushdown automata, nondeterministic Turing machines and two-tape nondeterministic Turing machines. Which is correct?
- $L_1 \subsetneq L_2 \subsetneq L_3 \subsetneq L_4$
- $L_1 \subsetneq L_2 \subsetneq L_3 = L_4$
- $L_1 \subsetneq L_2 = L_3 = L_4$
- $L_1 = L_2 \subsetneq L_3 = L_4$
- $L_1 \subseteq L_2 = L_3 \subsetneq L_4$

### Method 1: Shortcut, extra tapes add speed, not power
1. DPDAs are strictly weaker than NPDAs: even palindromes $\{ww^R\}$ need guessing the middle, so $L_1 \subsetneq L_2$.
2. Every context-free language is recognised by a Turing machine, but $\{a^n b^n c^n\}$ is not context-free, so $L_2 \subsetneq L_3$.
3. A multi-tape machine can be simulated on one tape (slower, but the same languages), so $L_3 = L_4$. **Answer (b).**

### Sources
- [Lesson: Turing machines](/lessons/turing-machines)
- [Lesson: Context-free grammars and PDAs](/lessons/context-free-grammars-pda)

## B5 | mcq | Algorithms · strongly connected components | a
In a directed graph $G$ with a start vertex $s$, we want to explore $G$ from $s$: find a walk starting at $s$ (vertices and edges may repeat) that visits every vertex. For example, with edges $s \to t$ and $s \to u$ only, no such walk exists; adding the edge $u \to s$ makes it possible ($s \to u \to s \to t$). Which statement is true?
- There is a polynomial-time algorithm to decide whether $G$ can be explored from $s$.
- There is an exponential-time algorithm but no polynomial-time one.
- An algorithm exists but it is not known whether it runs in exponential time.
- The decidability of the problem is open.
- The halting problem reduces to this problem.

### Method 1: Shortcut, shrink each strongly connected component
1. Inside a strongly connected component (SCC) a walk can visit every vertex and come back, so only the order of components matters.
2. Contract each SCC to one node; the result is a DAG. A walk from $s$ visits everything exactly when this DAG can be traversed in one path from $s$'s component through all components, which for a DAG means: in a topological order, each consecutive pair of components is joined by an edge (and $s$'s component comes first).
3. SCCs (Tarjan or Kosaraju) and a topological sort take $O(|V| + |E|)$, and the check is one pass. So the problem is in polynomial time. **Answer (a).**
4. It is tempting to think of the Hamiltonian path problem, which is NP-complete, but here repeats are allowed, and that changes everything.

### Sources
- [Lesson: Graph traversals](/lessons/graph-traversals)
- [Strongly connected component](https://en.wikipedia.org/wiki/Strongly_connected_component)

## B6 | mcq | Complexity theory · closure of NP and coNP | e
A complexity class is closed under union (intersection) if the union (intersection) of any two languages in it is again in it. Which are true? (i) NP is closed under union. (ii) coNP is closed under union. (iii) NP is closed under intersection. (iv) coNP is closed under intersection.
- only (i) and (iv)
- only (ii) and (iii)
- only (i) and (iii)
- only (ii) and (iv)
- all of (i), (ii), (iii) and (iv)

### Method 1: Shortcut, combine the certificates
1. NP, union: to show $x \in L_1 \cup L_2$, give a certificate for whichever language contains $x$; the verifier checks both ways. Intersection: give both certificates. So (i) and (iii) hold.
2. coNP: by De Morgan, $\overline{L_1 \cup L_2} = \overline{L_1} \cap \overline{L_2}$ and $\overline{L_1 \cap L_2} = \overline{L_1} \cup \overline{L_2}$. The complements are in NP, which is closed under both, so (ii) and (iv) hold. **Answer (e).**
3. The trap is to think coNP "pairs" with only one operation; closure under complement is the open question (NP = coNP?), not closure under union or intersection.

### Sources
- [Lesson: Decidability](/lessons/decidability)
- [Stanford Encyclopedia: Computational Complexity Theory](https://plato.stanford.edu/entries/computational-complexity/)

## B7 | mcq | Automata · unary NFA and the Frobenius number | c
A nondeterministic automaton over the one-letter alphabet $\{a\}$ has 11 states; the start state is the only accepting state. From the start, one chain of 4 further states leads back to the start (a cycle of length 5), and another chain of 6 further states leads back to the start (a cycle of length 7). Every transition reads $a$. Let $\ell$ be the length of the longest string NOT accepted. Which is true?
- $\ell = 18$
- $\ell = 22$
- $\ell = 23$
- $\ell = 26$
- $\ell$ is not defined, because arbitrarily long strings are rejected.

### Method 1: Shortcut, Frobenius number of 5 and 7
1. A string $a^m$ is accepted exactly when $m$ can be split into trips round the two cycles: $m = 5x + 7y$ with $x, y \ge 0$.
2. For coprime $p, q$, the largest number that is not of the form $px + qy$ is $pq - p - q$ (the Frobenius number). Here $35 - 5 - 7 = 23$.
3. So $a^{23}$ is rejected and every longer string is accepted. **Answer (c).**
4. (e) would be right only if 5 and 7 shared a factor.

### Check it by computer
```python
ok = {5 * x + 7 * y for x in range(10) for y in range(10)}
print(max(m for m in range(60) if m not in ok))  # 23
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Coin problem (Frobenius number)](https://en.wikipedia.org/wiki/Coin_problem)

## B8 | mcq | Graphs · weight transformations | b
$G$ is a connected, undirected, weighted graph with all weights from 1 to 99, and $|V|$ is even. $G'$ has the same edges with weights $100 - w$. Which are always true? (i) Every minimum spanning tree of $G$ is a maximum spanning tree of $G'$. (ii) For all $s, t$, every shortest $s$–$t$ path in $G$ is a longest $s$–$t$ path in $G'$. (iii) Every minimum-weight perfect matching of $G$ is a maximum-weight perfect matching of $G'$.
- only (i) and (ii)
- only (i) and (iii)
- only (ii) and (iii)
- all three
- none is always true

### Method 1: Shortcut, does every candidate have the same number of edges?
1. Every spanning tree has $|V| - 1$ edges, so its $G'$-weight is $100(|V| - 1) - (\text{its } G\text{-weight})$. Minimising one maximises the other: (i) true.
2. Every perfect matching has $|V|/2$ edges, so the same argument works: (iii) true.
3. Paths can have different numbers of edges, so (ii) can fail. Take a triangle $s, u, t$ with $w(s,t) = 99$ and $w(s,u) = w(u,t) = 60$.
4. In $G$ the shortest $s$–$t$ path is the direct edge (99 against $60 + 60 = 120$).
5. In $G'$ the direct edge weighs $100 - 99 = 1$ and the other path $40 + 40 = 80$, so the direct edge is now the shortest path, not the longest. (ii) fails. **Answer (b).**

### Sources
- [Lesson: MST and shortest paths](/lessons/mst-and-shortest-paths)

## B9 | mcq | Algorithms · Pascal's triangle in place | a
The program below should leave $A[i] = \binom{n}{i}$ for $i = 0, \dots, n$ (indices from 0). What should fill the blank?

```text
input n
for i = 0 to n: A[i] = 0
A[0] = 1
for i = 1 to n:
    B = A                      (copy the whole vector)
    for j = 1 to n:
        A[j] = ______
```
- $B[j-1] + B[j]$
- $A[j-1] + B[j-1]$
- $(B[j] + B[n-j])/2$
- $B[j-1] \times B[j] / 2$
- $(A[j-1] + B[j-1])/2$

### Method 1: Shortcut, Pascal's rule on the previous row
1. After round $i - 1$, $B$ holds row $i - 1$ of Pascal's triangle: $B[j] = \binom{i-1}{j}$.
2. Pascal's rule: $\binom{i}{j} = \binom{i-1}{j-1} + \binom{i-1}{j}$, i.e. $A[j] = B[j-1] + B[j]$. Because $B$ is a frozen copy, updating $A$ left to right does not disturb the inputs. **Answer (a).**
3. (b) uses the already-updated $A[j-1]$, which mixes two rows; (c), (d), (e) are not Pascal's rule at all (try $n = 2$: they don't give 1, 2, 1).

### Check it by computer
```python
from math import comb
n = 6
A = [1] + [0] * n
for i in range(1, n + 1):
    B = A[:]
    for j in range(1, n + 1):
        A[j] = B[j - 1] + B[j]
print(A == [comb(n, k) for k in range(n + 1)])  # True
```

### Sources
- [Lesson: Greedy, divide and conquer, dynamic programming](/lessons/greedy-divide-dp)
- [Pascal's rule](https://en.wikipedia.org/wiki/Pascal%27s_rule)

## B10 | mcq | Data structures · linear probing | e
Three elements are hashed one after another, independently and uniformly, into a table of 6 slots; on a collision the element goes to the next free slot. What is the expected number of elements that do NOT collide with an element already in the table?
- 25/18
- 3/2
- 59/36
- 2
- 5/2

### Method 1: Shortcut, linearity of expectation
1. The first element always finds an empty table: probability 1 of no collision.
2. The second element's slot is occupied with probability $1/6$: no collision with probability $5/6$.
3. When the third arrives, exactly 2 slots are full (probing places every element somewhere), so it avoids them with probability $4/6$.
4. Expected count $= 1 + 5/6 + 4/6 = 5/2$. **Answer (e).**
5. Where the earlier elements ended up does not matter, only how many slots are full; that is why the probe rule does not change the answer.

### Check it by computer
```python
from itertools import product
from fractions import Fraction
tot = 0
for h in product(range(6), repeat=3):
    T, good = set(), 0
    for x in h:
        if x not in T: good += 1
        while x in T: x = (x + 1) % 6
        T.add(x)
    tot += good
print(Fraction(tot, 6**3))  # 5/2
```

### Sources
- [Lesson: Hashing](/lessons/hashing)

## B11 | mcq | Algorithms · insertion sort and inversions | a
Insertion sort (the usual version: take each element in turn and shift larger elements one place right until its spot is found) runs on an array of length $n$ that has exactly $k$ inversions, pairs $i < j$ with $A[i] > A[j]$. What is its running time?
- $\Theta(n + k)$
- $\Theta(n \log n + k)$
- $\Theta(n^2 + k)$
- $\Theta(k \log n)$
- $\Theta(n \log k)$

### Method 1: Shortcut, each shift fixes exactly one inversion
1. Every iteration of the inner while loop swaps an adjacent out-of-order pair, which removes exactly one inversion and creates none. So the inner loop runs exactly $k$ times in total.
2. The outer loop does constant extra work for each of the $n - 1$ elements.
3. Total $\Theta(n + k)$. **Answer (a).**
4. This is why insertion sort is fast on nearly sorted data ($k$ small) and $\Theta(n^2)$ on reversed data ($k = n(n-1)/2$).

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Insertion sort](https://en.wikipedia.org/wiki/Insertion_sort)

## B12 | mcq | Linear algebra · singular values | c
$10 \le m \le n$, $A$ is a real $m \times n$ matrix, $v$ is a unit vector in $\mathbb{R}^n$ with the largest possible $\|Av\|_2$, $\ell = \|Av\|_2^2$, and $\lambda$ is an eigenvalue of $A^T A$ of largest absolute value. Which is true?
- $v$ may not exist.
- $v$ always exists, but $\lambda$ may not be real.
- $v$ always exists, $\lambda$ is real, and $\lambda = \ell$.
- $v$ always exists, $\lambda$ is real, $\lambda \le \ell$, and $\lambda \ne \ell$ is possible.
- $v$ always exists, $\lambda$ is real, $\lambda \ge \ell$, and $\lambda \ne \ell$ is possible.

### Method 1: Shortcut, the Rayleigh quotient of $A^TA$
1. The unit sphere is closed and bounded and $v \mapsto \|Av\|$ is continuous, so a maximiser exists.
2. $A^TA$ is symmetric, so its eigenvalues are real; it is positive semidefinite ($x^TA^TAx = \|Ax\|^2 \ge 0$), so they are all $\ge 0$ and the one of largest absolute value is the largest one.
3. $\|Av\|^2 = v^T A^T A v$, and the maximum of this over unit vectors is the largest eigenvalue of $A^TA$ (spectral theorem). So $\ell = \lambda$, the square of the largest singular value. **Answer (c).**

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [MIT OCW 18.06: Linear Algebra](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/)

## B13 | mcq | Algorithms · nuts and bolts | d
$n$ people and $n$ pairs of shoes; shoe pair $i$ fits only person $i$, and larger feet need larger shoes. The shoes are mixed up. Two oracles are available: Fit (a person and a shoe: too small, fits, or too large) and Compare (two people, or two shoes: smaller, same, larger). With randomness allowed, which are true? 1. With only Fit, the matching can be found with $O(n \log n)$ calls in expectation. 2. With only Compare, it can be found with $O(n \log n)$ calls in expectation. 3. With both, it can be found with $O(\sqrt n)$ calls in expectation.
- only 1
- only 2
- only 3
- only 1 and 2
- all three

### Method 1: Shortcut, quicksort for 1, sort-and-zip for 2, counting for 3
1. Only Fit: pick a random shoe, compare it with every person (finding its owner and splitting people into smaller and larger feet), then use that person to split the shoes. Recurse on both sides, exactly like randomised quicksort: $O(n \log n)$ expected calls. Statement 1 is true.
2. Only Compare: sort the people by foot size and the shoes by size, each with $O(n \log n)$ comparisons, and match the $i$-th smallest person with the $i$-th smallest shoe. Statement 2 is true.
3. There are $n!$ possible matchings and each call has only 3 answers, so any method needs at least $\log_3 n! = \Theta(n \log n)$ calls; even reading every shoe once takes $n$ calls. $O(\sqrt n)$ is impossible: statement 3 is false. **Answer (d).**

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Comparison sort lower bound](https://en.wikipedia.org/wiki/Comparison_sort)

## B14 | mcq | Graphs · minimum cuts | c
In an undirected graph $G$, $\text{MinCut}(s, t)$ is the least number of edges whose removal leaves no $s$–$t$ path. For vertices $a, b, c$ with $\text{MinCut}(a,b) \ge \text{MinCut}(b,c) \ge \text{MinCut}(a,c)$, which of these are possible? (i) $ab > bc > ac$; (ii) $ab = bc > ac$; (iii) $ab > bc = ac$; (iv) $ab = bc = ac$ (writing $xy$ for $\text{MinCut}(x,y)$).
- only (i) and (ii)
- only (ii) and (iii)
- only (iii) and (iv)
- only (ii), (iii) and (iv)
- all four

### Method 1: Shortcut, the smallest value appears at least twice
1. Key fact: $\text{MinCut}(a,c) \ge \min(\text{MinCut}(a,b), \text{MinCut}(b,c))$. Reason: any set of edges cutting $a$ from $c$ must also cut $b$ from one of them (b lands on one side), so it is at least as big as that cut.
2. With $ab \ge bc$, this says $ac \ge bc$. Together with $bc \ge ac$ we get $bc = ac$. So (i) and (ii), which have $bc > ac$, are impossible.
3. (iv) happens in a triangle (every min cut is 2). (iii) happens when $a$ and $b$ are joined by two separate paths and $c$ hangs from $b$ by a single edge: $ab = 2$, $bc = ac = 1$. **Answer (c).**

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Gomory–Hu tree](https://en.wikipedia.org/wiki/Gomory%E2%80%93Hu_tree)

## B15 | mcq | Number theory · square roots modulo m | e
For a positive integer $m$ and $a \in \{0, 1, \dots, m-1\}$, let $S_a = \{b \in \{0, \dots, m-1\} : b^2 \equiv a \pmod m\}$. Which are true? (i) For all $m$ and all $a$, $|S_a| \le 2$. (ii) For every $m$ there is an $a$ with $|S_a| > 2$. (iii) If $m$ is prime, then $|S_a| \le 2$ for all $a$. (iv) For composite $m$, $|S_a|$ need not be at most 2.
- only (i)
- only (ii) and (iv)
- only (iii)
- only (iv)
- only (iii) and (iv)

### Method 1: Shortcut, a prime gives a field, 8 breaks the rest
1. For prime $m$, arithmetic mod $m$ is a field, and $x^2 - a$ has at most 2 roots in a field. (iii) true.
2. For $m = 8$: $1^2, 3^2, 5^2, 7^2$ are all $\equiv 1$, so $|S_1| = 4$. (iv) true and (i) false.
3. For $m = 5$ (or any prime), no $a$ has more than 2 roots, so (ii) is false. **Answer (e).**

### Check it by computer
```python
from collections import Counter
for m in (5, 7, 8, 15):
    print(m, max(Counter(b * b % m for b in range(m)).values()))  # 2, 2, 4, 4
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Quadratic residue](https://en.wikipedia.org/wiki/Quadratic_residue)

## C1 | mcq | Linear algebra · least squares projection | c
Let $\vec v = \alpha(1, 2, 1) + \beta(1, 1, 1)$ be the vector of this form closest (in Euclidean distance) to $(a, b, c)$, for real $a, b, c$. Which statements about $\alpha, \beta$ are always true? (i) $\alpha = (a + 2b + c)/6$. (ii) $\beta = (a + b + c)/3$. (iii) $2\alpha + \beta = b$.
- (i) only
- (ii) only
- (iii) only
- (i) and (ii) only
- none of these

### Method 1: Shortcut, the middle coordinate of the projection
1. The closest point is the orthogonal projection onto the plane spanned by $u = (1, 2, 1)$ and $w = (1, 1, 1)$. That plane contains $(0, 1, 0) = u - w$ and $(1, 0, 1) = 2w - u$, so it is the plane of all vectors with first and third coordinates equal.
2. Projecting onto it keeps $b$ and replaces $a, c$ by their average: $\vec v = \big(\tfrac{a+c}{2},\ b,\ \tfrac{a+c}{2}\big)$.
3. The middle coordinate of $\alpha u + \beta w$ is $2\alpha + \beta$, so $2\alpha + \beta = b$: (iii) true.
4. Solving, $\alpha + \beta = \tfrac{a+c}{2}$ gives $\alpha = b - \tfrac{a+c}{2}$ and $\beta = a - b + c$. With $(a, b, c) = (0, 1, 0)$: $\alpha = 1$, $\beta = -1$, while (i) gives $1/3$ and (ii) gives $1/3$. Both fail. **Answer (c).**

### Method 2: Normal equations
1. $u \cdot u = 6$, $u \cdot w = 4$, $w \cdot w = 3$, so $6\alpha + 4\beta = a + 2b + c$ and $4\alpha + 3\beta = a + b + c$.
2. Solving: $\alpha = (-a + 2b - c)/2$, $\beta = a - b + c$, and $2\alpha + \beta = b$.

### Check it by computer
```python
import numpy as np
M = np.array([[1, 1], [2, 1], [1, 1.0]])
y = np.array([0.3, -1.7, 2.2])
al, be = np.linalg.lstsq(M, y, rcond=None)[0]
print(round(2 * al + be, 10), y[1])  # equal
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Lesson: Linear regression](/lessons/linear-regression)

## C2 | mcq | Probability · broken stick | d
A 10 cm string is cut at two points chosen independently and uniformly along it. What is the probability that the three pieces can form a triangle?
- 2/3
- 1/2
- 1/3
- 1/4
- none of these

### Method 1: Shortcut, no piece may reach half the length
1. Three lengths adding to $L$ form a triangle exactly when each is less than $L/2$.
2. Scale to $L = 1$ and let the cuts be $x, y$ uniform on the unit square. By symmetry take $x < y$ (half the square): pieces $x$, $y - x$, $1 - y$, all below $1/2$, means $x < 1/2$, $y > 1/2$, $y - x < 1/2$.
3. That region is a triangle of area $1/8$ inside the half-square of area $1/2$: probability $(1/8)/(1/2) = 1/4$. **Answer (d).**

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(1)
x, y = rng.random((2, 10**6))
a, b = np.minimum(x, y), np.maximum(x, y)
p = np.stack([a, b - a, 1 - b])
print((p.max(axis=0) < 0.5).mean())  # about 0.25
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)

## C3 | mcq | Probability · Bonferroni bound | b
A random listener likes Hindustani classical music with probability 0.85, Carnatic 0.8, film music 0.75 and Western classical 0.7. What is the least possible probability that a random listener likes all four?
- 0
- 0.1
- 0.225
- 0.5
- none of these

### Method 1: Shortcut, add up the "dislikes"
1. Missing at least one kind has probability at most the sum of the miss probabilities: $0.15 + 0.2 + 0.25 + 0.3 = 0.9$ (union bound).
2. So $P(\text{all four}) \ge 1 - 0.9 = 0.1$.
3. The bound is reached when the four "dislike" groups do not overlap at all (possible since they total 0.9 ≤ 1). **Answer (b).**
4. If the four tastes were independent the answer would be $0.85 \times 0.8 \times 0.75 \times 0.7 \approx 0.357$, but the question asks for the worst case, and 0 is impossible because the misses can cover at most 0.9 of the listeners.

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Boole's inequality](https://en.wikipedia.org/wiki/Boole%27s_inequality)

## C4 | mcq | Probability · Pólya urn and heavy tails | d
Coin tosses: the first is heads with probability $1/2$. After $k$ tosses with $m$ heads so far, toss $k + 1$ is heads with probability $(1 + m)/(2 + k)$ (so toss 2 is heads with probability $2/3$ after a head and $1/3$ after a tail). What is the expected number of tosses before the first head?
- 2
- 2.5
- 5
- $\infty$
- none of these

### Method 1: Shortcut, the chance of $k$ straight tails is $1/(k+1)$
1. While no head has appeared, $m = 0$, so toss $k + 1$ is tails with probability $1 - \frac{1}{k+2} = \frac{k+1}{k+2}$.
2. $P(\text{first } k \text{ tosses all tails}) = \frac12 \cdot \frac23 \cdot \frac34 \cdots \frac{k}{k+1} = \frac{1}{k+1}$ (the product telescopes).
3. The number $N$ of tosses before the first head satisfies $E[N] = \sum_{k \ge 1} P(N \ge k) = \sum_{k \ge 1} \frac{1}{k+1}$, the harmonic series, which diverges. **Answer (d).**
4. A head does come eventually (with probability 1), but long runs of tails are too likely for the average to be finite.

### Check it by computer
```python
from fractions import Fraction
p, partial = Fraction(1), Fraction(0)
for k in range(1, 2001):
    p *= Fraction(k, k + 1)       # P(first k tosses are tails) = 1/(k+1)
    partial += p
print(p, float(partial))          # 1/2001 and a partial sum still growing like log k
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Pólya urn model](https://en.wikipedia.org/wiki/P%C3%B3lya_urn_model)

## C5 | mcq | Linear algebra · matrix norms | c
With $\|x\|_\infty = \max_i |x_i|$ and $\|A\|_\infty = \sup_{\|x\|_\infty = 1} \|Ax\|_\infty$, find $\|A\|_\infty$ for $A = \begin{pmatrix} 2 & 3 \\ -2 & 4 \end{pmatrix}$.
- 4
- 7
- 6
- 5
- 8

### Method 1: Shortcut, largest absolute row sum
1. The induced $\infty$-norm equals the largest row sum of absolute values (take $x$ to be the signs of that row).
2. Row 1: $2 + 3 = 5$. Row 2: $2 + 4 = 6$. So $\|A\|_\infty = 6$, reached at $x = (-1, 1)$: $Ax = (1, 6)$. **Answer (c).**
3. 7 would be the largest absolute column sum ($3 + 4$), which is the 1-norm, not the $\infty$-norm.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Matrix norm](https://en.wikipedia.org/wiki/Matrix_norm)

## C6 | mcq | Linear algebra · matrix equations | e
$X$ is a $10 \times 10$ complex matrix with $X^3 = X^4$. Which must be true?
- $X = X^2$
- $X$ is the identity
- $X = 0$
- $X$ is real
- none of these

### Method 1: Shortcut, one nilpotent and one complex example
1. Let $N$ be the $10 \times 10$ matrix with 1s at positions $(1,2)$ and $(2,3)$ and 0 elsewhere. Then $N^2 \ne 0$ but $N^3 = 0$, so $N^3 = N^4 = 0$. Yet $N \ne N^2$, $N \ne I$ and $N \ne 0$. This kills (a), (b), (c).
2. Let $P$ have top-left block $\begin{pmatrix} 1 & i \\ 0 & 0 \end{pmatrix}$ and zeros elsewhere. Then $P^2 = P$, so $P^3 = P^4$, but $P$ is not real. This kills (d). **Answer (e).**

### Check it by computer
```python
import numpy as np
N = np.zeros((10, 10)); N[0, 1] = N[1, 2] = 1
P = np.zeros((10, 10), complex); P[0, 0] = 1; P[0, 1] = 1j
mp = np.linalg.matrix_power
print(np.allclose(mp(N, 3), mp(N, 4)), np.allclose(N, N @ N))   # True False
print(np.allclose(mp(P, 3), mp(P, 4)), np.isrealobj(P))         # True False
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)

## C7 | mcq | Probability · moments | e
$(X, Y)$ is a random vector in $\mathbb{R}^2$ with $E[X] = E[Y] = 0$ and $E[XY] = 1/2$. Which must be true?
- $E[X^4] = 1$
- $E[X^2] = E[Y^2]$
- $E[X^2] < e^7$
- $E[X^2] > e^{-7}$
- none of these

### Method 1: Shortcut, rescale X up and Y down
1. Let $Z$ be standard normal, $X = tZ$ and $Y = Z/(2t)$ for any $t > 0$. Then both means are 0 and $E[XY] = \tfrac12 E[Z^2] = \tfrac12$.
2. $E[X^2] = t^2$ can be made larger than $e^7$ (big $t$) or smaller than $e^{-7}$ (small $t$), so (c) and (d) both fail. $E[X^4] = 3t^4$ need not be 1, and $E[Y^2] = 1/(4t^2) \ne t^2$ unless $t^2 = 1/2$. **Answer (e).**
3. The only true constraint is Cauchy–Schwarz: $E[X^2]E[Y^2] \ge 1/4$, which limits the product, not either factor.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)

## C8 | mcq | Probability · uniform point in a hexagon | b
$X = (X_1, X_2)$ is uniform in the interior of a regular hexagon of side 1 centred at the origin. Which is true?
- $E[X_1^2 + X_2^2] \ge 1$
- The two eigenvalues of $E[XX^T]$ are equal.
- $P[X_1^2 + X_2^2 > 0.999999] > 1/10$
- $P[(X_1^2 + X_2^2)^2 > 0.999999] > 1/10$
- none of these

### Method 1: Shortcut, symmetry under a 60° turn
1. Rotating by 60° maps the hexagon to itself, so $RX$ has the same distribution as $X$ for that rotation $R$, and $C = E[XX^T]$ satisfies $RCR^T = C$.
2. A symmetric $2 \times 2$ matrix unchanged by a 60° rotation must be a multiple of the identity (its eigenvectors would otherwise be two fixed directions, but a 60° turn moves every direction). So both eigenvalues are equal: (b) true.
3. The farthest points are the 6 corners at distance 1, so $X_1^2 + X_2^2 \le 1$ and its mean is well below 1: $E[r^2] = 5/12 \approx 0.417$. (a) false.
4. $r^2 > 0.999999$ means $r > 0.9999995$, which happens only in six tiny slivers at the corners, far less than a tenth of the area; the same holds for $r^4 > 0.999999$. So (c) and (d) are false. **Answer (b).**

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
P = rng.uniform(-1, 1, (2, 4 * 10**6))
ang = np.arctan2(P[1], P[0]) % (np.pi / 3) - np.pi / 6        # fold into one wedge
inside = np.hypot(P[0], P[1]) * np.cos(ang) <= np.sqrt(3) / 2  # apothem test
X = P[:, inside]
print(np.round(np.cov(X), 3), round((X**2).sum(0).mean(), 3), (X**2).sum(0).max() > 0.999999)
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)

## C9 | mcq | Linear algebra · commutators | e
For complex $n \times n$ matrices define $[X, Y] = XY - YX$. Which statement is FALSE?
- $[X, X] = 0$
- $[[X, Y], Z] + [[Y, Z], X] + [[Z, X], Y] = 0$
- $[X, Y] = -[Y, X]$
- $[[X, X], Y] = 0$
- none of these (all are true)

### Method 1: Shortcut, expand and cancel
1. $[X, X] = XX - XX = 0$, so (a) holds, and then $[[X,X],Y] = [0, Y] = 0$, so (d) holds.
2. $[Y, X] = YX - XY = -(XY - YX)$, so (c) holds.
3. (b) is the Jacobi identity: expanding gives 12 products like $XYZ$, and each appears once with $+$ and once with $-$. All four are true. **Answer (e).**

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
X, Y, Z = (rng.normal(size=(4, 4)) + 1j * rng.normal(size=(4, 4)) for _ in range(3))
b = lambda A, B: A @ B - B @ A
print(np.allclose(b(b(X, Y), Z) + b(b(Y, Z), X) + b(b(Z, X), Y), 0))  # True
```

### Sources
- [Lie bracket and the Jacobi identity](https://en.wikipedia.org/wiki/Jacobi_identity)

## C10 | mcq | Geometry · intersection of a square and a diamond | c
$A = \{(x_1, x_2) : \max(|x_1|, |x_2|) \le 1\}$ (a square) and $B = \{(x_1, x_2) : |x_1| + |x_2| \le a\}$ (a diamond) with $0 < a < 2$. What is the largest number of corners $A \cap B$ can have?
- 32
- 16
- 8
- 4
- none of these

### Method 1: Shortcut, the diamond's tips get cut off
1. For $a \le 1$ the diamond lies inside the square, so $A \cap B = B$ has 4 corners.
2. For $1 < a < 2$ the diamond's four tips stick out past the square's sides and the square's corners stick out past the diamond. Each tip is cut off by a side of the square, replacing 1 corner by 2.
3. So the intersection is an octagon with 8 corners, for example at $(1, a-1)$ and $(a-1, 1)$ in the first quadrant. **Answer (c).**
4. 16 or 32 is impossible: the intersection of two convex polygons with 4 sides each has at most $4 + 4 = 8$ sides.

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)

## C11 | mcq | Probability · maximum of two dependent variables | c
A fair die is rolled; $X$ is the number shown and $Y = 6 - X$. Let $Z = \max(X, Y)$. Which is true? (i) $E[Z] = 4$. (ii) $Z$ is uniform on $\{3, 4, 5, 6\}$. (iii) $E[Z] = 9/2$.
- (i) only
- (ii) only
- (iii) only
- (i) and (ii)
- (ii) and (iii)

### Method 1: Shortcut, list the six cases
1. $X = 1, \dots, 6$ gives $Y = 5, 4, 3, 2, 1, 0$ and $Z = 5, 4, 3, 4, 5, 6$.
2. $E[Z] = (5 + 4 + 3 + 4 + 5 + 6)/6 = 27/6 = 9/2$: (iii) true, (i) false.
3. $Z = 4$ and $Z = 5$ each have probability $2/6$, while 3 and 6 have $1/6$: not uniform, (ii) false. **Answer (c).**

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)

## C12 | mcq | Calculus · related rates | c
In a right triangle $ABC$ with the right angle at $B$, the height $AB$ is fixed, the base $BC = x$ and the hypotenuse $AC = y$. $x$ grows at $dx/dt = 1$, and $\theta(t)$ is the angle $BCA$. What is $dy/dt$?
- $\sin\theta$
- $1/\cos\theta$
- $\cos\theta$
- $1/\sin\theta$
- none of these

### Method 1: Shortcut, differentiate Pythagoras
1. $y^2 = AB^2 + x^2$ with $AB$ constant, so $2y\,\dot y = 2x\,\dot x$, i.e. $\dot y = \frac{x}{y}\dot x$.
2. At vertex $C$ the adjacent side is $BC = x$ and the hypotenuse is $y$, so $x/y = \cos\theta$.
3. With $\dot x = 1$: $dy/dt = \cos\theta$. **Answer (c).**
4. $\sin\theta = AB/y$ would come from mixing up which angle is $\theta$.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)

## C13 | mcq | Linear algebra · what Ax + By = 0 tells us | e
For $n \times n$ matrices $A$ and $B$ there are non-zero vectors $x, y$ with $Ax + By = 0$. Which is always true?
- $A$ and $B$ are similar.
- $A$ and $B$ have a common non-zero eigenvalue.
- $A$ and $B$ have a common eigenvector.
- $A$ and $B$ have the same rank.
- none of these

### Method 1: Shortcut, two singular matrices satisfy it trivially
1. If $A$ and $B$ are both singular, pick $x \in \ker A$ and $y \in \ker B$, both non-zero: $Ax + By = 0$. So any two singular matrices qualify.
2. $A = 0$ and $B = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$: ranks 0 and 1, not similar, and $A$ has no non-zero eigenvalue. Kills (a), (b), (d).
3. $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ (eigenvectors only along $e_1$) and $B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$ (only along $e_2$): both singular, no common eigenvector. Kills (c). **Answer (e).**

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)

## C14 | mcq | Geometry · diameter of the simplex | a
$S_n = \{x \in \mathbb{R}^n : x_i \ge 0, \sum_i x_i = 1\}$. What is its diameter, $\max_{x, y \in S_n} \|x - y\|$ (Euclidean)?
- $\sqrt 2$
- 2
- $\sqrt n$
- $\sqrt 3$
- none of these

### Method 1: Shortcut, bound $\|x - y\|^2$
1. $\|x - y\|^2 = \sum x_i^2 + \sum y_i^2 - 2\sum x_i y_i \le \sum x_i^2 + \sum y_i^2$, since all terms are non-negative.
2. With non-negative entries summing to 1, $\sum x_i^2 \le (\sum x_i)^2 = 1$, and the same for $y$. So $\|x - y\|^2 \le 2$.
3. Two corners $e_1, e_2$ reach it: $\|e_1 - e_2\| = \sqrt 2$. **Answer (a).**
4. $\sqrt n$ is the length of the all-ones vector, not a distance within $S_n$; the diameter does not grow with $n$.

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Simplex](https://en.wikipedia.org/wiki/Simplex)

## C15 | mcq | Calculus · Rolle's theorem with an integrating factor | c
$f : \mathbb{R} \to \mathbb{R}$ is differentiable and has at least three distinct real zeros. Let $g(x) = f'(x) + x f(x)$. Then $g$ has
- no real zeros
- exactly one real zero
- at least two real zeros
- fewer than two real zeros
- none of these

### Method 1: Shortcut, multiply by $e^{x^2/2}$
1. Let $h(x) = e^{x^2/2} f(x)$. Then $h'(x) = e^{x^2/2}\big(f'(x) + x f(x)\big) = e^{x^2/2} g(x)$.
2. $h$ has the same zeros as $f$, at least three: $a < b < c$. By Rolle's theorem $h'$ vanishes somewhere in $(a, b)$ and somewhere in $(b, c)$.
3. $e^{x^2/2}$ is never zero, so $g$ vanishes at those two points: at least two real zeros. **Answer (c).**
4. Example: $f(x) = x(x^2 - 1)$ has zeros $-1, 0, 1$ and $g(x) = 3x^2 - 1 + x^4 - x^2 = x^4 + 2x^2 - 1$, which has exactly two real zeros, so "at least two" cannot be sharpened.

### Check it by computer
```python
import numpy as np
print(np.roots([1, 0, 2, 0, -1]))   # two real roots, two imaginary
```

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Rolle's theorem](https://en.wikipedia.org/wiki/Rolle%27s_theorem)
