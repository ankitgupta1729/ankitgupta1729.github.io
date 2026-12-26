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
