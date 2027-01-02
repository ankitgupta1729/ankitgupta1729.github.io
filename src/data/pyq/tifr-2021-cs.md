---
id: tifr-2021-cs
exam: tifr
year: 2021
subject: Computer and Systems Sciences
title: TIFR GS 2021, Computer and Systems Sciences
paper: https://www.tifr.res.in/academics/docs/past_QP/GS2021_QP_CSS.pdf
source: official
status: verified
key: TIFR's own published paper, which ticks the correct option of every question; every answer here was checked against it.
marking: 45 multiple-choice questions with five options and one right answer, in three parts of 15. Part A is the common section, Part B is the Computer Science section and Part C is the Systems Science section. The score here counts one mark per correct answer; see TIFR's exam instructions for that year's exact marks and negative marking.
notes: Questions are restated in our own words; open the official paper for the exact wording and figures. TIFR numbers each section from 1; here the common section is A1 to A15, the Computer Science section B1 to B15 and the Systems Science section C1 to C15.
---

## A1 | mcq | Aptitude · pigeonhole principle | d
A box holds 5 red, 8 green, 11 blue and 15 yellow marbles. Marbles are drawn one at a time at random, without replacement. What is the smallest number of draws that guarantees that at least 7 of the drawn marbles share a colour?
- 7
- 8
- 23
- 24
- 39

### Method 1: Shortcut, build the worst case and add one
1. The unluckiest draw avoids 7 of any colour for as long as possible: all 5 red (red can never reach 7), and 6 each of green, blue and yellow.
2. That is $5 + 6 + 6 + 6 = 23$ marbles with no colour appearing 7 times.
3. The next marble must be green, blue or yellow, making 7 of that colour. So 24 draws always suffice and 23 may not. **Answer (d).**
4. 7 and 8 would need luck, not a guarantee; 39 is the whole box; 23 forgets that the worst case of 23 can really happen.

### Check it by computer
```python
counts = [5, 8, 11, 15]
worst = sum(min(c, 6) for c in counts)   # most marbles with no colour reaching 7
print(worst + 1)  # 24
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Pigeonhole principle](https://en.wikipedia.org/wiki/Pigeonhole_principle)

## A2 | mcq | Geometry · rectangle in a circle | b
A rectangle has all four vertices on the unit circle (radius 1). What is the largest area it can have?
- 1
- 2
- 3
- 4
- 5

### Method 1: Shortcut, the diagonals are diameters
1. A rectangle inscribed in a circle has both diagonals equal to the diameter, here 2.
2. With sides $x, y$ we have $x^2 + y^2 = 4$, and by AM-GM $xy \le \dfrac{x^2 + y^2}{2} = 2$, with equality when $x = y = \sqrt2$ (a square).
3. So the maximum area is 2. **Answer (b).**
4. Area 4 is the circumscribed square around the circle, not inside it; 3 and 5 exceed the bound; 1 is a thin rectangle, not the best.

### Method 2: One variable
1. Put a vertex at angle $\theta$: the rectangle has sides $2\cos\theta$ and $2\sin\theta$.
2. Area $= 4\sin\theta\cos\theta = 2\sin 2\theta$, largest (2) at $\theta = 45^\circ$.

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Cyclic quadrilateral](https://en.wikipedia.org/wiki/Cyclic_quadrilateral)

## A3 | mcq | Linear algebra · three descriptions of rank | d
$M$ is a real $n \times m$ matrix. Let $k_1$ be the smallest number such that $M = A B$ with $A$ of size $n \times k_1$ and $B$ of size $k_1 \times m$. Let $k_2$ be the smallest number such that $M = \sum_{i=1}^{k_2} u_i v_i$, where each $u_i$ is $n \times 1$ and each $v_i$ is $1 \times m$. Let $k_3$ be the column rank of $M$. Which is true?
- $k_1 < k_2 < k_3$
- $k_1 < k_3 < k_2$
- $k_2 = k_3 < k_1$
- $k_1 = k_2 = k_3$
- There is no general relation among $k_1$, $k_2$ and $k_3$

### Method 1: Shortcut, a product is a sum of column-times-row pieces
1. If $M = AB$ with inner size $k$, write $u_i$ for the $i$-th column of $A$ and $v_i$ for the $i$-th row of $B$; then $AB = \sum_{i=1}^k u_i v_i$. The reverse also works, so $k_1 = k_2$.
2. Every column of $AB$ is a combination of the $k_1$ columns of $A$, so $k_3 \le k_1$.
3. Conversely, take $A$ to be $k_3$ independent columns of $M$ (a basis of its column space) and $B$ the coefficients expressing each column of $M$ in that basis: $M = AB$ with inner size $k_3$, so $k_1 \le k_3$.
4. All three equal the rank. **Answer (d).**
5. Any option with a strict inequality breaks one of steps 1 to 3; (e) is wrong because the equality always holds.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
M = rng.integers(-3, 4, (5, 2)) @ rng.integers(-3, 4, (2, 6))   # a 5x6 matrix built with inner size 2
U, s, Vt = np.linalg.svd(M)
r = int((s > 1e-9).sum())
print(r, np.allclose(M, (U[:, :r] * s[:r]) @ Vt[:r]))   # rank 2 and a size-2 factorisation: 2 True
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Rank (linear algebra)](https://en.wikipedia.org/wiki/Rank_(linear_algebra))

## A4 | mcq | Probability · birthday months | d
Four people's birth months are independent and uniform over the 12 months. What is the probability that at least two of them were born in the same month?
- $\dfrac{25}{48}$
- $\dfrac{5}{8}$
- $\dfrac{5}{12}$
- $\dfrac{41}{96}$
- $\dfrac{55}{96}$

### Method 1: Shortcut, complement of all different
1. All four months different: $\dfrac{12 \cdot 11 \cdot 10 \cdot 9}{12^4} = \dfrac{11880}{20736} = \dfrac{55}{96}$.
2. At least two share: $1 - \dfrac{55}{96} = \dfrac{41}{96}$. **Answer (d).**
3. $\tfrac{55}{96}$ is the probability of no match, the trap for those who forget to subtract; the others come from wrong counts such as $1 - \tfrac{11}{12}\cdot\tfrac{10}{12}$.

### Check it by computer
```python
from fractions import Fraction
print(1 - Fraction(12 * 11 * 10 * 9, 12**4))  # 41/96
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Birthday problem](https://en.wikipedia.org/wiki/Birthday_problem)

## A5 | mcq | Probability · a random function on a subset | c
Integers satisfy $n \ge m \ge k \ge 1$, and $S$ is a fixed $k$-element subset of $\{1, \dots, n\}$. A function $f: \{1, \dots, n\} \to \{1, \dots, m\}$ is chosen uniformly at random. What is the probability that $f$ is not one-to-one on $S$ (some $i \ne j$ in $S$ have $f(i) = f(j)$)? Here $\binom{n}{k}$ is the number of $k$-element subsets of an $n$-element set.
- $1 - \dfrac{k!}{k^k}$
- $1 - \dfrac{m!}{m^k}$
- $1 - \dfrac{k!\binom{m}{k}}{m^k}$
- $1 - \dfrac{k!\binom{n}{k}}{n^k}$
- $1 - \dfrac{k!\binom{n}{k}}{m^k}$

### Method 1: Shortcut, only the values on $S$ matter
1. The values of $f$ on the $k$ points of $S$ are independent and uniform on $\{1, \dots, m\}$: $m^k$ equally likely patterns.
2. One-to-one patterns: choose $k$ distinct values in order, $m(m-1)\cdots(m-k+1) = k!\binom{m}{k}$.
3. So $P(\text{not one-to-one}) = 1 - \dfrac{k!\binom mk}{m^k}$. **Answer (c).**
4. The other options put $n$ where $m$ belongs (the domain outside $S$ is irrelevant) or count ordered choices wrongly; (b) has $m!$, which is too large when $k < m$.

### Check it by computer
```python
import itertools, math
n, m, k = 5, 4, 3
S = range(k)
bad = sum(1 for f in itertools.product(range(m), repeat=k) if len(set(f)) < k)
print(bad / m**k, 1 - math.factorial(k) * math.comb(m, k) / m**k)  # equal
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Falling factorial](https://en.wikipedia.org/wiki/Falling_and_rising_factorials)

## A6 | mcq | Probability · a random vertex set and a matching | b
$G$ is a graph on $n$ vertices containing a matching $M$ of $m$ edges (no two edges of $M$ share a vertex). Each vertex is put in a set $B$ independently with probability $p$, where $0 < p < 1$. What is the probability that at least one edge of $M$ has both its ends in $B$?
- $p^2$
- $1 - (1 - p^2)^m$
- $p^{2m}$
- $(1 - p^2)^m$
- $1 - (1 - p(1-p))^m$

### Method 1: Shortcut, disjoint edges are independent events
1. One edge has both ends in $B$ with probability $p \cdot p = p^2$.
2. Edges of a matching share no vertices, so these $m$ events are independent.
3. No edge fully in $B$: $(1 - p^2)^m$. At least one: $1 - (1-p^2)^m$. **Answer (b).**
4. $(1-p^2)^m$ is the complement; $p^{2m}$ is "all edges"; $p^2$ is one fixed edge; $p(1-p)$ is "exactly one end in $B$".

### Check it by computer
```python
import random
m, p, T = 4, 0.3, 200000
hit = sum(any(random.random() < p and random.random() < p for _ in range(m)) for _ in range(T))
print(round(hit / T, 3), round(1 - (1 - p * p)**m, 3))  # close
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Matching (graph theory)](https://en.wikipedia.org/wiki/Matching_(graph_theory))

## A7 | mcq | Number theory · square divisors | c
Let $d$ be the number of positive perfect squares that divide $20^5 \times 21^5$. Which range contains $d$?
- $50 \le d < 100$
- $100 \le d < 150$
- $150 \le d < 200$
- $200 \le d < 300$
- $300 \le d$

### Method 1: Shortcut, factor and count even exponents
1. $20^5 \times 21^5 = 2^{10} \cdot 5^5 \cdot 3^5 \cdot 7^5$.
2. A square divisor uses an even exponent of each prime: 0 to 10 for 2 (6 choices), and 0, 2 or 4 for each of 3, 5, 7 (3 choices each).
3. $d = 6 \times 3 \times 3 \times 3 = 162$. **Answer (c).**
4. Forgetting that $20 = 2^2 \cdot 5$ (using $2^5$) gives $3^4 = 81$, in range (a); counting all divisors gives far more than 300.

### Check it by computer
```python
N = 20**5 * 21**5
import math
print(sum(1 for a in range(1, math.isqrt(N) + 1) if N % (a * a) == 0))  # 162
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Divisor function](https://en.wikipedia.org/wiki/Divisor_function)

## A8 | mcq | Calculus · limit of a sequence of integrals | d
For $n = 2, 3, 4, \dots$ let $y_n = \dfrac{1}{\int_1^n \frac{dx}{(1 + x/n)^3}}$. Which statement is true?
- $y_n$ has no limit as $n \to \infty$
- $y_n \le 1$ for every $n \ge 2$
- $\lim y_n$ exists and equals $6/\pi^2$
- $\lim y_n$ exists and equals 0
- $y_n$ first increases and then decreases

### Method 1: Shortcut, substitute $u = x/n$
1. With $x = nu$, $\int_1^n \frac{dx}{(1+x/n)^3} = n\int_{1/n}^{1} \frac{du}{(1+u)^3}$.
2. The last integral tends to $\int_0^1 (1+u)^{-3}du = \tfrac12\left(1 - \tfrac14\right) = \tfrac38$, so the denominator grows like $\tfrac{3n}{8}$.
3. Hence $y_n \approx \dfrac{8}{3n} \to 0$. **Answer (d).**
4. At $n = 2$ the integral is $\tfrac49 - \tfrac14 = \tfrac{7}{36}$, so $y_2 = \tfrac{36}{7} > 1$, which kills (b); the sequence falls steadily, which kills (e); $6/\pi^2$ has nothing to do with this integral.

### Check it by computer
```python
from scipy.integrate import quad
for n in [2, 3, 10, 100, 1000]:
    print(n, 1 / quad(lambda x: (1 + x / n)**-3, 1, n)[0])   # 5.14, 2.13, 0.35, 0.027, 0.0027
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Integration by substitution](https://en.wikipedia.org/wiki/Integration_by_substitution)

## A9 | mcq | Linear algebra · a cyclic system over GF(2) | e
Fix $n \ge 6$. Let $\mathcal C$ be the set of binary strings $x_1 x_2 \dots x_n$ such that, working modulo 2, $x_i + x_{i+1} + x_{i+2} = 0$ for $1 \le i \le n-2$, and also $x_{n-1} + x_n + x_1 = 0$ and $x_n + x_1 + x_2 = 0$. How many strings are in $\mathcal C$?
- 1 for every $n \ge 6$
- 4 for every $n \ge 6$
- 0 for every $n \ge 6$
- 1 if 3 divides $n$, and 4 otherwise
- 4 if 3 divides $n$, and 1 otherwise

### Method 1: Shortcut, the first two bits force a period-3 pattern
1. The rules say $x_{i+2} = x_i + x_{i+1}$ (mod 2) all the way round the cycle, so $x_1 = a$ and $x_2 = b$ fix everything: $a, b, a+b, a, b, a+b, \dots$, a pattern repeating every 3 places.
2. The two wrap-around rules ask that this pattern closes up on itself around the cycle of length $n$.
3. If 3 divides $n$, it closes for every choice of $a, b$: 4 strings. If not, the shift forces $a = b = a + b$, which only the all-zero string satisfies: 1 string. **Answer (e).**
4. The all-zero string always works, so (c) is impossible; (d) swaps the two cases; (a) and (b) ignore the dependence on $n$.

### Check it by computer
```python
import itertools
for n in range(6, 13):
    c = sum(all((x[i] + x[(i + 1) % n] + x[(i + 2) % n]) % 2 == 0 for i in range(n))
            for x in itertools.product([0, 1], repeat=n))
    print(n, c)   # 4 when 3 | n, else 1
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [GF(2)](https://en.wikipedia.org/wiki/GF(2))

## A10 | mcq | Probability · who gets more heads | b
Lavanya and Ketak each toss a fair coin $n$ times. What is the probability that Lavanya gets more heads than Ketak? ($\binom{n}{i}$ counts $i$-element subsets of an $n$-element set.)
- $\dfrac12$
- $\dfrac12\left(1 - \displaystyle\sum_{i=0}^n \frac{\binom ni^2}{2^{2n}}\right)$
- $\dfrac12\left(1 - \displaystyle\sum_{i=0}^n \frac{\binom ni}{2^{2n}}\right)$
- $\dfrac12\left(1 - \dfrac{1}{2^{2n}}\right)$
- $\displaystyle\sum_{i=0}^n \frac{\binom ni}{2^n}$

### Method 1: Shortcut, symmetry plus the tie
1. By symmetry, $P(L > K) = P(K > L)$, and the three events $L > K$, $L = K$, $L < K$ cover everything.
2. So $P(L > K) = \tfrac12\bigl(1 - P(L = K)\bigr)$.
3. A tie at $i$ heads each has probability $\dfrac{\binom ni}{2^n}\cdot\dfrac{\binom ni}{2^n}$, so $P(L = K) = \sum_i \dfrac{\binom ni^2}{2^{2n}}$. **Answer (b).**
4. $\tfrac12$ forgets ties; (c) squares the wrong thing (its sum is $2^{-n}$, the tie chance is bigger); (d) treats the tie as a single outcome; (e) equals 1.

### Check it by computer
```python
from fractions import Fraction as F
from math import comb
for n in range(1, 6):
    direct = sum(F(comb(n, a) * comb(n, b), 4**n) for a in range(n + 1) for b in range(a))
    print(n, direct, F(1, 2) * (1 - F(sum(comb(n, i)**2 for i in range(n + 1)), 4**n)))  # equal
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Vandermonde's identity](https://en.wikipedia.org/wiki/Vandermonde%27s_identity)

## A11 | mcq | Series · telescoping sum | a
Find $\dfrac{1}{2^2 - 1} + \dfrac{1}{4^2 - 1} + \dfrac{1}{6^2 - 1} + \dots + \dfrac{1}{40^2 - 1}$.
- $\dfrac{20}{41}$
- $\dfrac{10}{41}$
- $\dfrac{10}{21}$
- $\dfrac{20}{21}$
- 1

### Method 1: Shortcut, partial fractions telescope
1. $(2k)^2 - 1 = (2k - 1)(2k + 1)$, so $\dfrac{1}{(2k)^2 - 1} = \dfrac12\left(\dfrac{1}{2k-1} - \dfrac{1}{2k+1}\right)$.
2. Summing $k = 1$ to 20, everything cancels except $\dfrac12\left(1 - \dfrac{1}{41}\right) = \dfrac{20}{41}$. **Answer (a).**
3. Forgetting the factor $\tfrac12$ gives $\tfrac{40}{41}$, not listed; $\tfrac{10}{41}$ halves twice; $\tfrac{20}{21}$ and $\tfrac{10}{21}$ stop at the wrong last term.

### Check it by computer
```python
from fractions import Fraction
print(sum(Fraction(1, (2 * k)**2 - 1) for k in range(1, 21)))  # 20/41
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Telescoping series](https://en.wikipedia.org/wiki/Telescoping_series)

## A12 | mcq | Counting · numbers with four 1 bits | c
How many integers in $\{0, 1, \dots, 1365\}$ have exactly four 1s in binary? (Hint from the paper: $1365 = 10101010101_2 = 2^{10} + 2^8 + 2^6 + 2^4 + 2^2 + 2^0$.)
- $\binom64$
- $\binom{10}4$
- $\binom{10}4 + \binom83 + \binom62 + \binom51$
- $\binom{11}4 + \binom93 + \binom72 + \binom51$
- 1024

### Method 1: Shortcut, walk down the 1 bits of 1365
1. Numbers below $2^{10}$ (bit 10 off): choose 4 of bits 0 to 9, $\binom{10}{4} = 210$.
2. Bit 10 on, bit 8 off (so the number is below $2^{10} + 2^8$): choose 3 of bits 0 to 7, $\binom83 = 56$.
3. Bits 10 and 8 on, bit 6 off: choose 2 of bits 0 to 5, $\binom62 = 15$. Bits 10, 8, 6 on, bit 4 off: choose 1 of bits 0 to 3, $\binom41 = 4$. Bits 10, 8, 6, 4 on and the rest off: the single number 1360, which is at most 1365.
4. Total $210 + 56 + 15 + 4 + 1 = 286$, and since $\binom41 + 1 = 5 = \binom51$ this is $\binom{10}4 + \binom83 + \binom62 + \binom51$. **Answer (c).**
5. (d) uses one bit too many at each stage (it would count numbers up to $2^{11}$); (b) stops at $2^{10} - 1$.

### Check it by computer
```python
from math import comb
print(sum(1 for x in range(1366) if bin(x).count("1") == 4),
      comb(10, 4) + comb(8, 3) + comb(6, 2) + comb(5, 1))  # 286 286
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)
- [Binomial coefficient](https://en.wikipedia.org/wiki/Binomial_coefficient)

## A13 | mcq | Number theory · last two digits of a power | b
What are the last two digits of $7^{2021}$?
- 67
- 07
- 27
- 01
- 77

### Method 1: Shortcut, $7^4$ ends in 01
1. $7^2 = 49$ and $7^4 = 2401 \equiv 1 \pmod{100}$.
2. $2021 = 4 \times 505 + 1$, so $7^{2021} = (7^4)^{505} \cdot 7 \equiv 7 \pmod{100}$. **Answer (b).**
3. 43 and 01 are the other residues in the cycle $7, 49, 43, 01$; 67, 27 and 77 never appear.

### Check it by computer
```python
print(pow(7, 2021, 100))  # 7
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Modular exponentiation](https://en.wikipedia.org/wiki/Modular_exponentiation)

## A14 | mcq | Graph theory · the handshake puzzle | b
Five married couples attend a party. Each person shakes hands with exactly the people they did not already know, and everyone knows their own spouse. Afterwards Shyamal, one of the guests, asks the other nine (including Shyamal's spouse) how many hands each shook, and the nine answers are $0, 1, 2, \dots, 8$, each once. How many people shook hands with Shyamal?
- 2
- 4
- 6
- 8
- The information is not enough

### Method 1: Shortcut, pair off the extremes
1. Nobody shakes their own spouse's hand or their own, so 8 is the most anyone can shake.
2. The person who shook 8 shook everyone except their spouse, so everyone but that spouse shook at least one hand. The person who shook 0 must therefore be the spouse of the 8.
3. Remove that couple and lower every remaining count by 1 (each shook the 8). The same argument pairs 7 with 1, then 6 with 2, then 5 with 3.
4. That leaves the person who shook 4, who must be Shyamal's spouse. Shyamal shook hands with those who shook 8, 7, 6 and 5 (not 0 to 3), which is 4 people. **Answer (b).**
5. The problem is fully determined, so (e) fails; 8 would mean Shyamal shook everyone, impossible once the 0 person exists.

### Check it by computer
```python
# Build the party from the pairing: guests are labelled by their count 0..8,
# Shyamal is "S" (treated as 4.5). Couples: (8,0), (7,1), (6,2), (5,3), (4,S).
guests = list(range(9)) + ["S"]
val = lambda g: 4.5 if g == "S" else g
spouse = {8: 0, 0: 8, 7: 1, 1: 7, 6: 2, 2: 6, 5: 3, 3: 5, 4: "S", "S": 4}
shake = lambda a, b: a != b and spouse[a] != b and val(a) + val(b) >= 9
print([sum(shake(g, h) for h in guests) for g in range(9)])   # 0, 1, ..., 8: the list matches
print(sum(shake("S", h) for h in guests))                      # 4
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Handshaking lemma](https://en.wikipedia.org/wiki/Handshaking_lemma)

## A15 | mcq | Geometry · perimeter of a thickened polygon | d
$P$ is a convex quadrilateral with sides 5, 4, 4 and 3 (the paper draws one such shape; its angles are not given). Consider the shape made of all points within distance 1 of some point of $P$. If $\ell$ is its perimeter, which statement is always correct?
- $\ell$ cannot be determined from the given information
- $20 \le \ell < 21$
- $21 \le \ell < 22$
- $22 \le \ell < 23$
- $23 \le \ell < 24$

### Method 1: Shortcut, straight edges plus one full circle
1. The boundary of the thickened shape is made of copies of the 4 sides pushed outward by 1, joined at the corners by circular arcs of radius 1.
2. The arc at each corner turns through the exterior angle there, and the exterior angles of a convex polygon add up to $2\pi$. So the arcs together make one full circle of length $2\pi$.
3. $\ell = (5 + 4 + 4 + 3) + 2\pi = 16 + 2\pi \approx 22.28$, whatever the angles. **Answer (d).**
4. (a) is the trap: the angles are unknown, but they do not matter. Adding only the sides and forgetting the arcs gives 16; adding $\pi$ instead of $2\pi$ gives 19.1.

```figure The thickened shape: each side is pushed out by 1 and the corners are rounded by arcs of radius 1, which together make one full circle.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A convex quadrilateral with a band of width 1 around it; straight parts parallel to the sides and rounded corners">
<rect width="560" height="300" fill="#f7f8fe"/>
<path d="M 190.0 34.0 L 370.0 34.0 A 36 36 0 0 1 406.0 70.0 L 406.0 178.0 A 36 36 0 0 1 377.6 213.2 L 236.9 243.7 A 36 36 0 0 1 194.6 218.4 L 155.4 79.8 A 36 36 0 0 1 190.0 34.0 Z" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<polygon points="190.0,70.0 370.0,70.0 370.0,178.0 229.3,208.5" fill="#e8553a" fill-opacity="0.12" stroke="#e8553a" stroke-width="2"/>
<text x="280" y="90" font-size="14" fill="#1b2160" text-anchor="middle">5</text>
<text x="354" y="129" font-size="14" fill="#1b2160" text-anchor="middle">3</text>
<text x="296" y="184" font-size="14" fill="#1b2160" text-anchor="middle">4</text>
<text x="226" y="140" font-size="14" fill="#1b2160" text-anchor="middle">4</text>
<text x="418" y="122" font-size="14" fill="#2a3bd1">outer edge,</text>
<text x="418" y="140" font-size="14" fill="#2a3bd1">1 away from P</text>
</svg>
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Parallel curve](https://en.wikipedia.org/wiki/Parallel_curve)

## B1 | mcq | Logic · equivalence of propositional formulas | b
Consider two claims. (i) $(p \wedge q) \to r$ and $(p \to r) \wedge (q \to r)$ are not logically equivalent. (ii) $(\neg a \to b) \wedge (\neg b \vee (\neg a \vee \neg b))$ and $\neg(a \leftrightarrow b)$ are not logically equivalent. Which is right?
- Both (i) and (ii) are true
- (i) is true and (ii) is false
- (i) is false and (ii) is true
- Both (i) and (ii) are false
- (i) can be true or false depending on $p$ and $q$, while (ii) is always false

### Method 1: Shortcut, rewrite each side with OR and NOT
1. $(p \wedge q) \to r \equiv \neg p \vee \neg q \vee r$, while $(p \to r) \wedge (q \to r) \equiv (\neg p \wedge \neg q) \vee r \equiv \neg(p \vee q) \vee r$.
2. They differ at $p = 1, q = 0, r = 0$: the first is true, the second false. So the formulas are not equivalent and claim (i) is true.
3. For (ii): $\neg a \to b \equiv a \vee b$, and $\neg b \vee \neg a \vee \neg b \equiv \neg(a \wedge b)$. Their conjunction, "at least one but not both", is exactly $a \oplus b = \neg(a \leftrightarrow b)$.
4. So the formulas in (ii) are equivalent and claim (ii) is false. **Answer (b).**
5. Option (e) confuses a claim about equivalence (which is simply true or false) with the truth value of a formula.

### Check it by computer
```python
from itertools import product
imp = lambda x, y: (not x) or y
print(all(imp(p and q, r) == (imp(p, r) and imp(q, r)) for p, q, r in product([0, 1], repeat=3)))   # False: (i) true
print(all(((a or b) and (not b or not a or not b)) == (a != b) for a, b in product([0, 1], repeat=2)))  # True: (ii) false
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Logical equivalence](https://en.wikipedia.org/wiki/Logical_equivalence)

## B2 | mcq | Data structures · singly linked list with head and tail pointers | b
$L$ is a singly linked list, with pointer $X$ to its first element and $Y$ to its last. Which operation cannot be done in constant time?
- Delete the first element
- Delete the last element
- Add an element after the last element
- Add an element before the first element
- Swap the first two elements

### Method 1: Shortcut, which node's pointer must change?
1. Deleting the last element means the second-to-last node must get a null next pointer and $Y$ must move to it.
2. In a singly linked list the only way to reach the second-to-last node is to walk from $X$, which takes time proportional to the length. **Answer (b).**
3. Deleting the first, inserting at either end, and swapping the first two only touch nodes near $X$ or $Y$, a fixed number of pointer changes each.

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)
- [Linked list](https://en.wikipedia.org/wiki/Linked_list)

## B3 | mcq | Data structures · prefix notation | d
Write $((9 + 8) * 7 + (6 * (5 + 4)) * 3) + 2$ in prefix (Polish) notation, where $*$ binds tighter than $+$.
- $* + + 9\,8\,7 * * 6 + + 5\,4\,3\,2$
- $* + + + 9\,8\,7 * * 6 + 5\,4\,3\,2$
- $+ * + + 9\,8\,7 * * 6 + 5\,4\,3\,2$
- $+ + * + 9\,8\,7 * * 6 + 5\,4\,3\,2$
- $+ * + * 9\,8\,7 + + 6 * 5\,4\,3\,2$

### Method 1: Shortcut, the last operation applied goes first
1. The last operation is the outer $+ \,2$, so the prefix form starts with $+$, then the prefix of $(9+8)*7 + (6*(5+4))*3$, then 2.
2. That inner part is a sum, so next comes $+$, then the prefixes of $(9+8)*7$ and $(6*(5+4))*3$.
3. $(9+8)*7 \to * + 9\,8\,7$ and $(6*(5+4))*3 \to * * 6 + 5\,4\,3$.
4. Altogether: $+ + * + 9\,8\,7 * * 6 + 5\,4\,3\,2$. **Answer (d).**
5. Options starting with $*$ treat a product as the last operation; (c) and (e) put the operators of the two inner terms in the wrong order.

### Check it by computer
```python
def prefix(t): return t if isinstance(t, int) else f"{t[0]} {prefix(t[1])} {prefix(t[2])}"
tree = ("+", ("+", ("*", ("+", 9, 8), 7), ("*", ("*", 6, ("+", 5, 4)), 3)), 2)
s = prefix(tree); print(s)
def ev(tok):
    x = tok.pop(0)
    if x in "+*": a, b = ev(tok), ev(tok); return a + b if x == "+" else a * b
    return int(x)
print(ev(s.split()), ((9 + 8) * 7 + (6 * (5 + 4)) * 3) + 2)  # 283 283
```

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)
- [Polish notation](https://en.wikipedia.org/wiki/Polish_notation)

## B4 | mcq | Complexity · unary inputs make trial division polynomial | c
Let $\mathrm{PRIME} = \{1^n : n \text{ is prime}\}$ and $\mathrm{FACTOR} = \{1^n 0 1^a 0 1^b : n \text{ has a factor in the range } [a, b]\}$. What can be said about these languages?
- PRIME is in P, but FACTOR is not in P
- Neither PRIME nor FACTOR is in P
- Both PRIME and FACTOR are in P
- PRIME is not in P, but FACTOR is in P
- None of these, since the answer depends on whether P equals NP

### Method 1: Shortcut, measure time against the input length
1. Both languages write numbers in unary, so the input length is about $n$ (for PRIME) or $n + a + b$ (for FACTOR).
2. For PRIME, try every divisor $2, \dots, n-1$: about $n$ divisions of numbers at most $n$, which is polynomial in the input length $n$.
3. For FACTOR, try every $d$ from $a$ to $b$ and test whether $d$ divides $n$: at most $b$ tests, again polynomial in the input length.
4. So both are in P, no open problem needed. **Answer (c).**
5. The trap is to think of binary factoring, which is not known to be in P; in unary the numbers are exponentially longer, so brute force is fast relative to the input.

### Sources
- [Lesson: NP-completeness](/lessons/np-completeness)
- [Pseudo-polynomial time](https://en.wikipedia.org/wiki/Pseudo-polynomial_time)

## B5 | mcq | Automata · complement and star of a^n b^n | b
For a language $L$ over $\{a, b\}$, write $\overline L$ for its complement and $L^*$ for its Kleene closure. Take $L = \{a^n b^n : n \ge 0\}$ and consider: (i) $\overline L$ and $L^*$ are both context-free; (ii) $\overline L$ is not context-free but $L^*$ is; (iii) $\overline L$ is context-free and $L^*$ is regular. Which are true?
- (i) and (iii)
- Only (i)
- Only (iii)
- Only (ii)
- None of them

### Method 1: Shortcut, build a grammar for the complement; pump the star
1. $\overline L$ is the union of strings not of the form $a^*b^*$ (the regular set containing $ba$) and strings $a^i b^j$ with $i \ne j$, which a grammar or a PDA handles easily. So $\overline L$ is context-free.
2. $L^*$ is context-free, since context-free languages are closed under star (add $S' \to S S' \mid \varepsilon$).
3. $L^*$ is not regular: $L^* \cap a^* b^* = L$ (a string of the form $a^i b^j$ in $L^*$ must be one block $a^nb^n$), and $L$ is not regular, while regular languages are closed under intersection.
4. So (i) is true, (ii) is false (the complement is context-free) and (iii) is false. **Answer (b).**

### Sources
- [Lesson: Pumping lemma and closure](/lessons/pumping-lemma-and-closure)
- [Context-free language: closure properties](https://en.wikipedia.org/wiki/Context-free_language#Closure_properties)

## B6 | mcq | Recursion · counting calls | d
A procedure $\mathrm{HowManyDash}(n)$ prints one dash if $n = 0$ or $n = 1$; otherwise it calls $\mathrm{HowManyDash}(n-1)$ and then $\mathrm{HowManyDash}(n-2)$. How many dashes does $\mathrm{HowManyDash}(10)$ print?
- 9
- 10
- 55
- 89
- 1024

### Method 1: Shortcut, a Fibonacci recurrence
1. Let $D(n)$ be the number of dashes. Then $D(0) = D(1) = 1$ and $D(n) = D(n-1) + D(n-2)$.
2. The values run $1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89$ for $n = 0, \dots, 10$. **Answer (d).**
3. 55 is the usual Fibonacci $F_{10}$ with $F_0 = 0$; here the start is shifted by one, giving $F_{11} = 89$. 1024 assumes $2^{10}$ calls.

### Check it by computer
```python
def D(n): return 1 if n < 2 else D(n - 1) + D(n - 2)
print(D(10))  # 89
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [Fibonacci sequence](https://en.wikipedia.org/wiki/Fibonacci_sequence)

## B7 | mcq | Automata · regular expressions for "at least two a's" | e
Which regular expression describes a different language from the other four?
- $b^*(a+b)^*a(a+b)^*ab^*(a+b)^*$
- $a^*(a+b)^*ab^*(a+b)^*a(a+b)^*$
- $(a+b)^*ab^*(a+b)^*a(a+b)^*b^*$
- $(a+b)^*a(a+b)^*b^*a(a+b)^*a^*$
- $(a+b)^*b^*a(a+b)^*b^*(a+b)^*$

### Method 1: Shortcut, count the compulsory a's
1. Any $b^*$ or $a^*$ next to a $(a+b)^*$ is swallowed by it, so each expression reduces to the letters it forces, in order, with $(a+b)^*$ between them.
2. The first four each force two $a$'s: each reduces to $(a+b)^*a(a+b)^*a(a+b)^*$, "at least two $a$'s".
3. The last forces only one: it reduces to $(a+b)^*a(a+b)^*$, "at least one $a$". It accepts the string $a$, which the others reject. **Answer (e).**

### Check it by computer
```python
import re, itertools
R = ["b*(a|b)*a(a|b)*ab*(a|b)*", "a*(a|b)*ab*(a|b)*a(a|b)*", "(a|b)*ab*(a|b)*a(a|b)*b*",
     "(a|b)*a(a|b)*b*a(a|b)*a*", "(a|b)*b*a(a|b)*b*(a|b)*"]
words = ["".join(t) for n in range(8) for t in itertools.product("ab", repeat=n)]
langs = [frozenset(w for w in words if re.fullmatch(r, w)) for r in R]
print([L == langs[0] for L in langs])  # only the last differs
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Regular expression](https://en.wikipedia.org/wiki/Regular_expression)

## B8 | mcq | Linear algebra · when must a matrix be the identity? | e
$A$ and $B$ are real $n \times n$ matrices. Consider: (1) if $AB = B$, then $A = I$; (2) if $A^2 = A$ and $A$ is invertible, then $A = I$; (3) if $A^{-1} = A$, then $A = I$. Which statements must hold?
- 1, 2 and 3
- Only 2 and 3
- Only 1 and 2
- Only 1 and 3
- Only 2

### Method 1: Shortcut, test each with a small counterexample
1. (1) fails: take $B = 0$; then $AB = B$ for every $A$.
2. (2) holds: multiply $A^2 = A$ by $A^{-1}$ to get $A = I$.
3. (3) fails: $A^{-1} = A$ means $A^2 = I$, and $A = -I$ or $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ satisfy it without being $I$.
4. Only statement 2 must hold. **Answer (e).**
5. (1) would be right only if $B$ were invertible; that is the trap.

### Check it by computer
```python
import numpy as np
A = np.array([[0, 1], [1, 0]]); print(np.allclose(A @ A, np.eye(2)))   # True, yet A is not I
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Idempotent matrix](https://en.wikipedia.org/wiki/Idempotent_matrix)

## B9 | mcq | Automata · adding the rule S → SS | e
$L$ is generated by a context-free grammar $G = (V, \Sigma, R, S)$ with start variable $S$. A new grammar $G'$ is made by adding the rule $S \to SS$. What must be true of the language $L'$ of $G'$?
- $L' = LL$
- $L' = L$
- $L' = L^*$
- $L' = \{xx : x \in L\}$
- None of these

### Method 1: Shortcut, one tiny grammar breaks every option
1. Take $G$ with the single rule $S \to a$, so $L = \{a\}$.
2. With $S \to SS$ added, $S$ can become any number $k \ge 1$ of copies of $S$, so $L' = \{a, aa, aaa, \dots\} = a^+$.
3. $LL = \{aa\}$, $L = \{a\}$ and $\{xx\} = \{aa\}$ are all smaller than $a^+$, and $L^*$ contains the empty string, which $L'$ does not. So none of (a) to (d) must hold. **Answer (e).**
4. In general $L'$ contains $L^+$, and it can be bigger still when $S$ also appears on the right of other rules: from $S \to aSb \mid \varepsilon$ the new grammar derives $S \Rightarrow aSb \Rightarrow aSSb \Rightarrow a\,ab\,ab\,b = aababb$, which is not a concatenation of strings $a^nb^n$.

### Sources
- [Lesson: Context-free grammars and PDAs](/lessons/context-free-grammars-pda)
- [Kleene star](https://en.wikipedia.org/wiki/Kleene_star)

## B10 | mcq | Graph algorithms · MST facts in a bipartite graph | e
$G$ is a connected simple bipartite graph whose edge weights are all different. Which statement about minimum spanning trees need NOT be true?
- $G$ has exactly one MST
- Every MST contains the lightest edge
- Every MST contains the second lightest edge
- Every MST contains the third lightest edge
- No MST contains the heaviest edge

### Method 1: Shortcut, run Kruskal in your head
1. Distinct weights give a unique MST, so (a) holds.
2. Kruskal's algorithm adds edges from lightest up, skipping an edge only if it closes a cycle. The lightest two edges can never form a cycle in a simple graph, so (b) and (c) hold.
3. Three edges can only form a cycle as a triangle, and a bipartite graph has no odd cycle, so the third lightest edge is also always taken: (d) holds.
4. The heaviest edge may be a bridge (for example, $G$ itself a tree, or a path), and then every spanning tree must use it. So (e) need not be true. **Answer (e).**

### Sources
- [Lesson: MST and shortest paths](/lessons/mst-and-shortest-paths)
- [Kruskal's algorithm](https://en.wikipedia.org/wiki/Kruskal%27s_algorithm)

## B11 | mcq | Probability · waiting for two heads and two tails | c
A fair coin is tossed until, for the first time, at least two heads and at least two tails have appeared. What is the expected number of tosses?
- 8
- 4
- 5.5
- 7.5
- 4.5

### Method 1: Shortcut, split on the first toss
1. Whatever comes first, we then need one more of that face and two of the other. By symmetry say the first toss is H.
2. From there we wait for the pattern "one more H and two T". Let the state be (heads still needed, tails still needed). With $E(h, t)$ the expected remaining tosses, $E(0, t) = 2t$ and $E(h, 0) = 2h$ (waiting for a fair face takes 2 tosses on average).
3. $E(1, 1) = 1 + \tfrac12 E(0, 1) + \tfrac12 E(1, 0) = 1 + 1 + 1 = 3$, and $E(1, 2) = 1 + \tfrac12 E(0, 2) + \tfrac12 E(1, 1) = 1 + 2 + 1.5 = 4.5$.
4. Adding the first toss: $1 + 4.5 = 5.5$. **Answer (c).**
5. 4 is the bare minimum number of tosses, not the average; 8 adds four separate waits of 2.

### Method 2: Sum of tail probabilities
1. $E[T] = \sum_{t \ge 0} P(T > t)$, and $T > t$ means that after $t$ tosses there are at most one head or at most one tail.
2. This is certain for $t \le 3$. For $t \ge 3$ the two cases cannot both happen, so $P(T > t) = 2 \cdot \dfrac{t + 1}{2^t}$, which is also 1 at $t = 3$.
3. $E[T] = 3 + \sum_{t \ge 3} \dfrac{2(t+1)}{2^t} = 3 + 2.5 = 5.5$.

### Check it by computer
```python
from fractions import Fraction as F
from functools import lru_cache
@lru_cache(None)
def E(h, t):                       # heads still needed, tails still needed
    if h == 0: return F(2 * t)
    if t == 0: return F(2 * h)
    return 1 + F(1, 2) * E(h - 1, t) + F(1, 2) * E(h, t - 1)
print(E(2, 2))  # 11/2
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Geometric distribution](https://en.wikipedia.org/wiki/Geometric_distribution)

## B12 | mcq | Graph theory · min-cut values between vertices | e
In an undirected graph $G$, $\mathrm{cut}(u, v)$ is the least number of edges whose removal leaves no path between $u$ and $v$. For four vertices $a, b, c, d$, which set of values is impossible?
- $\mathrm{cut}(a,b) = 3$, $\mathrm{cut}(a,c) = 2$, $\mathrm{cut}(a,d) = 1$
- $\mathrm{cut}(a,b) = 3$, $\mathrm{cut}(b,c) = 1$, $\mathrm{cut}(b,d) = 1$
- $\mathrm{cut}(a,b) = 3$, $\mathrm{cut}(a,c) = 2$, $\mathrm{cut}(b,c) = 2$
- $\mathrm{cut}(a,c) = 2$, $\mathrm{cut}(b,c) = 2$, $\mathrm{cut}(c,d) = 2$
- $\mathrm{cut}(b,d) = 2$, $\mathrm{cut}(b,c) = 2$, $\mathrm{cut}(c,d) = 1$

### Method 1: Shortcut, the triangle rule for cuts
1. Rule: $\mathrm{cut}(x, z) \ge \min(\mathrm{cut}(x, y), \mathrm{cut}(y, z))$. Reason: removing a set of edges that separates $x$ from $z$ must put $y$ on a different side from $x$ or from $z$, so it also separates $y$ from one of them.
2. In (e), $\mathrm{cut}(c, d) \ge \min(\mathrm{cut}(c, b), \mathrm{cut}(b, d)) = 2$, but it is given as 1. Impossible. **Answer (e).**
3. The other four sets obey the rule, and each can be realised by a small simple graph (a computer search finds graphs on 7 vertices for all of them).

### Check it by computer
```python
def cut(n, edges, s, t):            # max number of edge-disjoint paths = min cut
    cap = [[0] * n for _ in range(n)]
    for u, v in edges: cap[u][v] += 1; cap[v][u] += 1
    f = 0
    while True:
        par = [-1] * n; par[s] = s; q = [s]
        for u in q:
            for v in range(n):
                if cap[u][v] > 0 and par[v] < 0: par[v] = u; q.append(v)
        if par[t] < 0: return f
        v = t
        while v != s: u = par[v]; cap[u][v] -= 1; cap[v][u] += 1; v = u
        f += 1
# Option (d): c (vertex 2) joined to a, b, d by two routes each, through helper vertices 4..6
E = [(2, 0), (2, 4), (4, 0), (2, 1), (2, 5), (5, 1), (2, 3), (2, 6), (6, 3)]
print(cut(7, E, 0, 2), cut(7, E, 1, 2), cut(7, E, 2, 3))  # 2 2 2: option (d) is possible
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Gomory-Hu tree](https://en.wikipedia.org/wiki/Gomory%E2%80%93Hu_tree)

## B13 | mcq | Linear algebra · independence graph of columns | c
$A$ is a real $3 \times 6$ matrix of rank 3. Make a graph with one vertex per column of $A$, joining two vertices when their two columns are linearly independent. What MUST be true of this graph?
- Every vertex has degree at most 2
- The graph is connected
- It contains a clique of size 3
- It contains a cycle of length 4
- It is 3-colourable

### Method 1: Shortcut, rank 3 gives three independent columns
1. Rank 3 means some three columns are linearly independent.
2. Any two of those three are also independent, so the three vertices are pairwise joined: a triangle, a clique of size 3. **Answer (c).**
3. Counterexamples for the rest: columns $e_1, e_2, e_3, 0, 0, 0$ give a triangle plus three isolated vertices (not connected, no 4-cycle); six columns in general position give $K_6$, where degrees are 5 and 3 colours are not enough.

### Check it by computer
```python
import numpy as np, itertools
A = np.array([[1, 0, 0, 0, 0, 0], [0, 1, 0, 0, 0, 0], [0, 0, 1, 0, 0, 0]])
edges = [(i, j) for i, j in itertools.combinations(range(6), 2)
         if np.linalg.matrix_rank(A[:, [i, j]]) == 2]
print(edges)   # only the triangle (0,1), (0,2), (1,2)
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Linear independence](https://en.wikipedia.org/wiki/Linear_independence)

## B14 | mcq | Graph algorithms · greedy colouring lower bound | c
The greedy colouring algorithm visits the vertices of a graph in some order and gives each vertex the first colour among $c_1, c_2, \dots$ not already used by one of its neighbours. Let $m(n, r)$ be the least number of edges in an $n$-vertex graph that can make this algorithm use $r$ colours. Which is correct?
- $m(n, r) = \Theta(r)$
- $m(n, r) = \Theta(r \lceil \log_2 r \rceil)$
- $m(n, r) = \binom r2$
- $m(n, r) = nr$
- $m(n, r) = n\binom r2$

### Method 1: Shortcut, each colour needs all smaller colours next to it
1. If a vertex gets colour $c_j$, then colours $c_1, \dots, c_{j-1}$ were each already on one of its neighbours, so it has at least $j - 1$ neighbours of smaller colour.
2. Count every edge at its endpoint with the larger colour. If colours $c_1$ to $c_r$ all appear, pick one vertex of each colour: together they account for at least $0 + 1 + \dots + (r-1) = \binom r2$ different edges.
3. A complete graph on $r$ vertices (plus isolated vertices) has exactly $\binom r2$ edges and forces $r$ colours in any order. So $m(n, r) = \binom r2$. **Answer (c).**
4. $\Theta(r)$ and $\Theta(r\log r)$ are too few to force that many colours; $nr$ and $n\binom r2$ wrongly grow with $n$.

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Greedy colouring](https://en.wikipedia.org/wiki/Greedy_coloring)

## B15 | mcq | Sorting · insertion sort on a nearly sorted array | e
An array $A[0..n-1]$ of distinct integers is such that every element is at most $k$ places away from its position in the sorted order. It is sorted by insertion sort: in round $i$, $A[i]$ is compared with $A[i-1], A[i-2], \dots$ until a smaller element is found, and it is placed just after it. Let $t(n)$ be the worst-case number of comparisons. Then
- $t(n) = \Theta(n^2)$
- $t(n) = \Theta(n \log_2 n)$
- $t(n) = \Theta(nk \log k)$
- $t(n) = \Theta(n \log_2 k)$
- $t(n) = \Theta(nk)$

### Method 1: Shortcut, count inversions
1. Insertion sort makes about one comparison per inversion (pair out of order), plus at most one extra comparison per round: $t = \#\text{inversions} + O(n)$.
2. If $x$ and $y$ are out of order, their sorted positions and current positions cross, so each is within about $2k$ sorted places of the other. Each element is therefore in $O(k)$ inversions, giving $O(nk)$ in total.
3. The bound is reached: reverse each block of $k+1$ consecutive sorted numbers. Every element moves at most $k$ places and each block has $\binom{k+1}{2}$ inversions, about $\tfrac{nk}{2}$ in all.
4. So $t(n) = \Theta(nk)$. **Answer (e).**
5. $\Theta(n^2)$ is the general worst case, which the "$k$ places" promise rules out; the log forms belong to merge-based methods, not insertion sort.

### Check it by computer
```python
def comparisons(a):
    a, c = a[:], 0
    for i in range(1, len(a)):
        x, j = a[i], i - 1
        while j >= 0:
            c += 1
            if a[j] < x: break
            a[j + 1] = a[j]; j -= 1
        a[j + 1] = x
    return c
n = 600
for k in [1, 5, 20]:
    arr = [x for s in range(0, n, k + 1) for x in reversed(range(s, min(s + k + 1, n)))]
    print(k, comparisons(arr), round(comparisons(arr) / (n * k), 2))   # grows like n*k
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Insertion sort](https://en.wikipedia.org/wiki/Insertion_sort)

## C1 | mcq | Signals and systems · properties of y(t) = t x(t) | d
A system maps input $x(t)$ to output $y(t) = t\,x(t)$. Consider: (1) it is linear; (2) it is time-invariant; (3) it is causal. Which is true?
- Only 1
- Only 2
- Only 3
- Only 1 and 3
- All three

### Method 1: Shortcut, test each property directly
1. Linear: $t(\alpha x_1 + \beta x_2) = \alpha t x_1 + \beta t x_2$. Yes.
2. Time-invariant: delaying the input by $t_0$ gives output $t\,x(t - t_0)$, but delaying the output gives $(t - t_0)\,x(t - t_0)$. These differ, so no.
3. Causal: $y(t)$ depends only on $x$ at the same instant $t$, never on the future. Yes.
4. So statements 1 and 3 hold. **Answer (d).**
5. The multiplying factor $t$ changes with time, which is exactly what breaks time-invariance; linearity and causality survive it.

### Sources
- [Lesson: Fourier series and transforms](/lessons/fourier-series-and-transforms)
- [Linear time-invariant system](https://en.wikipedia.org/wiki/Linear_time-invariant_system)

## C2 | mcq | Geometry · isoperimetric comparison of polygons | e
Among shapes with perimeter 1, which of these has the largest area?
- Square
- Regular pentagon
- Regular hexagon
- Regular heptagon (seven sides)
- Regular octagon

### Method 1: Shortcut, more sides means closer to a circle
1. A regular $n$-gon with perimeter 1 has side $\tfrac1n$ and area $\dfrac{1}{4n\tan(\pi/n)}$.
2. This increases with $n$ towards the circle's $\dfrac{1}{4\pi} \approx 0.0796$ (the isoperimetric inequality says the circle is best of all).
3. Values: square 0.0625, pentagon 0.0688, hexagon 0.0722, heptagon 0.0742, octagon 0.0754. **Answer (e).**

### Check it by computer
```python
import math
for n in [4, 5, 6, 7, 8]:
    print(n, round(1 / (4 * n * math.tan(math.pi / n)), 4))
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Isoperimetric inequality](https://en.wikipedia.org/wiki/Isoperimetric_inequality)

## C3 | mcq | Calculus · standard trigonometric limits | a
Consider: (1) $\lim_{x \to 0} \dfrac{\sin x}{x} = 1$; (2) $\lim_{x \to 0} \dfrac{1 - \cos x}{x^2} = 1$; (3) $\lim_{x \to 0} \dfrac{1 - \cos x}{x} = 1$. Which is true?
- Only statement 1 is correct
- Only statements 1 and 2 are correct
- Only statements 1 and 3 are correct
- All three are correct
- None of the three is correct

### Method 1: Shortcut, Taylor series
1. $\sin x = x - \tfrac{x^3}{6} + \dots$, so $\tfrac{\sin x}{x} \to 1$: statement 1 is true.
2. $1 - \cos x = \tfrac{x^2}{2} - \tfrac{x^4}{24} + \dots$, so $\tfrac{1 - \cos x}{x^2} \to \tfrac12$, not 1: statement 2 is false.
3. $\tfrac{1 - \cos x}{x} \approx \tfrac{x}{2} \to 0$: statement 3 is false. **Answer (a).**
4. Statement 2 is the common slip of forgetting the $\tfrac12$ in $1 - \cos x \approx \tfrac{x^2}{2}$.

### Check it by computer
```python
import sympy as sp
x = sp.symbols("x")
print([sp.limit(e, x, 0) for e in (sp.sin(x) / x, (1 - sp.cos(x)) / x**2, (1 - sp.cos(x)) / x)])  # [1, 1/2, 0]
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Small-angle approximation](https://en.wikipedia.org/wiki/Small-angle_approximation)

## C4 | mcq | Signals and systems · a first-order system | d
A continuous-time system is described by $\dfrac{dy}{dt} + 2y(t) = x(t)$ and starts at rest (the paper writes the initial condition as $x(0) = 0$). Consider: (1) the system is memoryless; (2) it is causal; (3) it is stable. Which is true? (The paper suggests finding the impulse response.)
- Only (1)
- Only (1) and (2)
- All of (1), (2) and (3)
- Only (2) and (3)
- None of these

### Method 1: Shortcut, read everything off the impulse response
1. For a system at rest, the impulse response solves $h' + 2h = \delta(t)$: $h(t) = e^{-2t}$ for $t \ge 0$ and $0$ for $t < 0$.
2. $h$ is not a single spike at $t = 0$, so the output depends on past inputs: not memoryless.
3. $h(t) = 0$ for $t < 0$: causal. $\int_0^\infty |h|\,dt = \tfrac12 < \infty$: BIBO stable. **Answer (d).**
4. Options with (1) fail because a differential equation stores the past in $y$; the pole at $s = -2$ in the left half-plane is what makes it stable.

### Check it by computer
```python
import sympy as sp
t = sp.symbols("t", positive=True)
h = sp.exp(-2 * t)
print(sp.simplify(sp.diff(h, t) + 2 * h), sp.integrate(h, (t, 0, sp.oo)))  # 0 (for t > 0) and 1/2
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [BIBO stability](https://en.wikipedia.org/wiki/BIBO_stability)

## C5 | mcq | Signals and systems · filtering a cosine by sinc squared | a
Let $\mathrm{sinc}(t) = \dfrac{\sin(\pi t)}{\pi t}$ and $(x \star y)(t) = \int_{-\infty}^{\infty} x(t - \tau)y(\tau)\,d\tau$. For positive reals $f$ and $a$, what is the necessary and sufficient condition for $\mathrm{sinc}^2(at) \star \cos(2\pi f t) = K\cos(2\pi f t)$ for all $t$, with some non-zero constant $K$ (which may depend on $f$ and $a$)?
- $f < a$
- $f > a$
- $f < a^{-1}$
- $f > a^{-1}$
- None of these

### Method 1: Shortcut, a cosine passes through a filter scaled by $H(f)$
1. Convolving with $h$ is an LTI filter. For a real, even $h$, the output for $\cos(2\pi f t)$ is $H(f)\cos(2\pi f t)$, where $H$ is the Fourier transform of $h$.
2. $\mathrm{sinc}(at)$ has transform $\tfrac1a$ on $|f| < \tfrac a2$ and 0 outside (a rectangle). Squaring in time convolves the rectangle with itself, giving a triangle $\tfrac1a\left(1 - \tfrac{|f|}{a}\right)$ on $|f| < a$ and 0 outside.
3. So $K = H(f) = \tfrac1a\left(1 - \tfrac fa\right)$, which is non-zero exactly when $f < a$. **Answer (a).**
4. $f > a$ gives $K = 0$, which the question rules out. The $a^{-1}$ options mix up time-scaling with frequency-scaling: compressing $\mathrm{sinc}$ in time by $a$ widens its spectrum by $a$.

### Check it by computer
```python
import numpy as np
from scipy.integrate import quad
a = 1
for f in [0.5, 0.9, 1.5]:
    g = lambda t: np.sinc(a * t)**2 * np.cos(2 * np.pi * f * t)
    K = sum(quad(g, k, k + 1, limit=200)[0] for k in range(-400, 400))
    print(f, round(K, 3))   # 0.5, 0.1, 0.0
```

### Sources
- [Lesson: Fourier series and transforms](/lessons/fourier-series-and-transforms)
- [Sinc function](https://en.wikipedia.org/wiki/Sinc_function)

## C6 | mcq | Probability · heads seen before both faces appear | c
A fair coin is tossed until both faces have appeared. What is the expected number of heads seen?
- 1
- 5/4
- 3/2
- 2
- None of these

### Method 1: Shortcut, condition on the first toss
1. If the first toss is T (probability $\tfrac12$), we stop at the first H: exactly 1 head.
2. If the first toss is H, we keep tossing until a T. The number of extra heads before that T has mean 1 (each toss is H with probability $\tfrac12$), so $1 + 1 = 2$ heads on average.
3. $E = \tfrac12 \cdot 1 + \tfrac12 \cdot 2 = \tfrac32$. **Answer (c).**
4. 1 counts only the case starting with T; 2 only the case starting with H.

### Check it by computer
```python
import random
T, tot = 200000, 0
for _ in range(T):
    seen, h = set(), 0
    while len(seen) < 2:
        c = random.random() < 0.5; seen.add(c); h += c
    tot += h
print(round(tot / T, 3))  # about 1.5
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Law of total expectation](https://en.wikipedia.org/wiki/Law_of_total_expectation)

## C7 | mcq | Calculus · sign of an integral minus a log | a
Let $f(y) = \displaystyle\int_1^y \frac{dx}{1 + x^2} - \ln(1 + y)$, with the natural logarithm. Which is true?
- $f(y) \le 0$ for all $y \ge 1$
- $f$ first increases and then decreases on $y \ge 1$
- $f$ first decreases and then increases on $y \ge 1$
- $f$ changes sign infinitely often on $y \ge 1$
- $f'(1)$ does not exist

### Method 1: Shortcut, value at 1 and the sign of $f'$
1. $f(1) = 0 - \ln 2 < 0$.
2. $f'(y) = \dfrac{1}{1 + y^2} - \dfrac{1}{1 + y}$, and for $y \ge 1$ we have $1 + y^2 \ge 1 + y$, so $f'(y) \le 0$.
3. $f$ starts negative and never increases, so $f(y) \le 0$ for all $y \ge 1$. **Answer (a).**
4. $f$ is steadily decreasing, which rules out (b), (c) and (d); $f'(1) = \tfrac12 - \tfrac12 = 0$ exists, ruling out (e).

### Check it by computer
```python
import math
print([round(math.atan(y) - math.pi / 4 - math.log(1 + y), 3) for y in [1, 2, 5, 20, 100]])  # all negative, falling
```

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Inverse trigonometric functions](https://en.wikipedia.org/wiki/Inverse_trigonometric_functions)

## C8 | mcq | Geometry · parallelogram in an ellipse | c
What is the largest area of a parallelogram whose four vertices lie on the ellipse $x^2 + 4y^2 = 1$?
- 2
- 4
- 1
- 5
- 3

### Method 1: Shortcut, stretch the ellipse into a circle
1. The map $(x, y) \mapsto (x, 2y)$ sends the ellipse to the unit circle, sends parallelograms to parallelograms and doubles every area.
2. A parallelogram inscribed in a circle is a rectangle, and the largest rectangle in the unit circle is the square of area 2 (see A2).
3. Shrinking back halves the area: the maximum is $2/2 = 1$, which is $2ab$ for semi-axes $a = 1$, $b = \tfrac12$. **Answer (c).**
4. Area 2 forgets to shrink back; 4 is the bounding rectangle $2a \times 2b \times 2$, far too big.

### Check it by computer
```python
import numpy as np
t = np.linspace(0, np.pi / 2, 100001)
print(round((4 * np.cos(t) * 0.5 * np.sin(t)).max(), 4))  # rectangle with corners (cos t, sin t / 2): 1.0
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Ellipse](https://en.wikipedia.org/wiki/Ellipse)

## C9 | mcq | Probability · breaking a stick | e
A stick of length 1 is broken at a point chosen uniformly at random. Which statement is false?
- With positive probability, twice the shorter piece is longer than the longer piece
- With positive probability, half the longer piece is longer than the shorter piece
- The expected product of the two lengths is less than $\tfrac14$
- With positive probability, the longer piece is more than 100 times the shorter
- With positive probability, the product of the two lengths is more than $\tfrac14$

### Method 1: Shortcut, AM-GM caps the product
1. With pieces $x$ and $1 - x$, AM-GM gives $x(1 - x) \le \tfrac14$, with equality only at $x = \tfrac12$, a single point of probability 0. So (e) is false. **Answer (e).**
2. Check the others: (c) $E[x(1-x)] = \tfrac12 - \tfrac13 = \tfrac16 < \tfrac14$, true.
3. With shorter piece $s \le \tfrac12$: (a) needs $2s > 1 - s$, i.e. $s > \tfrac13$; (b) needs $s < \tfrac13$; (d) needs $s < \tfrac{1}{101}$. Each is an interval of positive length, so each has positive probability.

### Check it by computer
```python
import numpy as np
x = np.random.default_rng(0).uniform(0, 1, 10**6)
s, l = np.minimum(x, 1 - x), np.maximum(x, 1 - x)
print((2 * s > l).mean() > 0, (l / 2 > s).mean() > 0, round((s * l).mean(), 4), (l > 100 * s).mean() > 0, (s * l > 0.25).mean())
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Inequality of arithmetic and geometric means](https://en.wikipedia.org/wiki/Inequality_of_arithmetic_and_geometric_means)

## C10 | mcq | Linear algebra · nested least-squares projections | e
Vectors $\vec u, \vec v_1, \vec v_2$ lie in $\mathbb R^n$, with $\|\vec w\| = \sqrt{\vec w^{T}\vec w}$. Let $a_1^*$ minimise $\|\vec u - a_1\vec v_1\|$ over real $a_1$, and let $(b_1^*, b_2^*)$ minimise $\|\vec u - (b_1\vec v_1 + b_2\vec v_2)\|$. Put $\vec p_1 = a_1^*\vec v_1$ and $\vec p_2 = b_1^*\vec v_1 + b_2^*\vec v_2$. What is $(\vec p_2 - \vec p_1)^{T}\vec p_1$?
- $\|\vec u - \vec p_1\|$
- $\|\vec u - \vec p_2\|$
- $\|\vec u - \vec p_2 - \vec p_1\|$
- $\|\vec u - (\vec p_2 - \vec p_1)\|$
- 0

### Method 1: Shortcut, both errors are perpendicular to $\vec v_1$
1. $\vec p_1$ is the orthogonal projection of $\vec u$ on the line of $\vec v_1$, so $\vec u - \vec p_1 \perp \vec v_1$.
2. $\vec p_2$ is the projection on the plane of $\vec v_1, \vec v_2$, so $\vec u - \vec p_2 \perp \vec v_1$ as well.
3. Then $\vec p_2 - \vec p_1 = (\vec u - \vec p_1) - (\vec u - \vec p_2)$ is perpendicular to $\vec v_1$, hence to $\vec p_1 = a_1^*\vec v_1$. The dot product is 0. **Answer (e).**
4. The other options are lengths of error vectors, which are usually not zero.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(3)
u, v1, v2 = rng.normal(size=(3, 5))
p1 = (u @ v1) / (v1 @ v1) * v1
V = np.column_stack([v1, v2]); p2 = V @ np.linalg.lstsq(V, u, rcond=None)[0]
print(round((p2 - p1) @ p1, 12))  # 0.0
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Projection (linear algebra)](https://en.wikipedia.org/wiki/Projection_(linear_algebra))

## C11 | mcq | Probability · conditioning on a mixed sum | d
$X_1$ and $X_2$ are independent fair dice (values 1 to 6), and $U$ is independent of them and uniform on $[0, 1]$. Given that $X_1 + X_2 + U = 6.63$, what is the probability that $X_1 = 2$?
- 2.21
- 3
- 1/6
- 1/5
- 1/3

### Method 1: Shortcut, the fractional part is $U$
1. $X_1 + X_2$ is a whole number and $U \in [0, 1]$, so the sum 6.63 forces $X_1 + X_2 = 6$ and $U = 0.63$.
2. $U$ is independent of the dice, so conditioning on the sum is the same as conditioning on $X_1 + X_2 = 6$.
3. The pairs with sum 6 are $(1,5), (2,4), (3,3), (4,2), (5,1)$, equally likely, and one has $X_1 = 2$. Probability $\tfrac15$. **Answer (d).**
4. $\tfrac16$ ignores the conditioning; 2.21 and 3 are not probabilities.

### Check it by computer
```python
pairs = [(a, b) for a in range(1, 7) for b in range(1, 7) if a + b == 6]
print(sum(a == 2 for a, b in pairs), len(pairs))  # 1 5
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Conditional probability distribution](https://en.wikipedia.org/wiki/Conditional_probability_distribution)

## C12 | mcq | Probability · random walk in the plane | a
An ant starts at the origin and at each time $1, 2, 3, \dots$ moves 1 cm in a uniformly random direction, independent of the past. After 4 steps, what is the expected square of its distance from the start (in cm²)?
- 4
- 1
- 2
- $\pi$
- 0

### Method 1: Shortcut, cross terms vanish
1. Write the position as $\vec u_1 + \vec u_2 + \vec u_3 + \vec u_4$ with unit vectors $\vec u_i$.
2. $|\sum \vec u_i|^2 = \sum |\vec u_i|^2 + 2\sum_{i < j} \vec u_i \cdot \vec u_j = 4 + 2\sum_{i<j}\vec u_i \cdot \vec u_j$.
3. Independent uniform directions give $E[\vec u_i \cdot \vec u_j] = E[\cos(\theta_i - \theta_j)] = 0$. So the expectation is 4. **Answer (a).**
4. The expected distance itself grows like $\sqrt{N}$, which is where 2 comes from; the question asks for its square.

### Check it by computer
```python
import numpy as np
th = np.random.default_rng(1).uniform(0, 2 * np.pi, (400000, 4))
print(round(np.mean(np.cos(th).sum(1)**2 + np.sin(th).sum(1)**2), 2))  # about 4
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Random walk](https://en.wikipedia.org/wiki/Random_walk)

## C13 | mcq | Geometry · surface-to-volume ratio of a 4-ball | b
For the unit ball in 4 dimensions, with volume $V_4$ and surface area $S_4$, what is $S_4/V_4$?
- 1
- 4
- 5
- 2
- 3

### Method 1: Shortcut, surface area is the derivative of volume
1. In $n$ dimensions, the volume of the radius-$r$ ball is $c_n r^n$, and its surface area is the derivative, $n c_n r^{n-1}$.
2. So $S/V = n/r$, which is 4 for $n = 4$, $r = 1$. **Answer (b).**
3. Check: $V_4 = \tfrac{\pi^2}{2}$ and $S_4 = 2\pi^2$, ratio 4. The familiar 3 is the ratio for an ordinary 3-dimensional ball ($4\pi / \tfrac43\pi$).

### Check it by computer
```python
import math
n = 4
V = math.pi**(n / 2) / math.gamma(n / 2 + 1); S = n * V
print(V, S, S / V)  # 4.93..., 19.74..., 4.0
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Volume of an n-ball](https://en.wikipedia.org/wiki/Volume_of_an_n-ball)

## C14 | mcq | Probability · a tourist choosing paths | d
A tourist picks one of $n$ paths, numbered 1 to $n$, uniformly at random. After an hour, path $i$ splits into $1 + i$ subpaths, of which only one reaches the destination, and the tourist again picks one at random. What is the probability of reaching the destination when $n = 3$?
- 10/36
- 11/36
- 12/36
- 13/36
- 14/36

### Method 1: Shortcut, total probability
1. Each path has probability $\tfrac13$, and on path $i$ the right subpath is chosen with probability $\tfrac{1}{1 + i}$.
2. $P = \tfrac13\left(\tfrac12 + \tfrac13 + \tfrac14\right) = \tfrac13 \cdot \tfrac{13}{12} = \tfrac{13}{36}$. **Answer (d).**
3. Using $\tfrac1i$ instead of $\tfrac1{1+i}$ gives $\tfrac{22}{36}$; averaging only two paths or miscounting the subpaths gives the neighbouring options.

### Check it by computer
```python
from fractions import Fraction as F
print(sum(F(1, 3) * F(1, 1 + i) for i in range(1, 4)))  # 13/36
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Law of total probability](https://en.wikipedia.org/wiki/Law_of_total_probability)

## C15 | mcq | Information theory · a distribution with infinite entropy | e
Let $a_n = \dfrac{1}{n \log^2 n}$ for $n \ge 2$ (logs to base 2), let $A = \sum_{n \ge 2} a_n$, and let $X$ take the value $n$ with probability $p_n = a_n / A$. With entropy $H(X) = \sum_{n \ge 2} -p_n \log p_n$ (base 2), which is true?
- $H(X) \le 3$
- $H(X) \in (3, 5]$
- $H(X) \in (5, 10]$
- $H(X) > 10$ but finite
- $H(X)$ is unbounded (infinite)

### Method 1: Shortcut, the terms behave like $1/(n \log n)$
1. $A$ is finite, because $\sum \tfrac{1}{n \log^2 n}$ converges (integral test: $\int \tfrac{dx}{x \ln^2 x} = -\tfrac{1}{\ln x}$ stays bounded).
2. $-\log p_n = \log A + \log n + 2\log\log n \ge \log n - C$ for large $n$, so each term $-p_n\log p_n$ is at least about $\dfrac{1}{A}\cdot\dfrac{\log n}{n\log^2 n} = \dfrac{1}{A\,n \log n}$.
3. $\sum \tfrac{1}{n \log n}$ diverges (integral test: $\ln\ln x \to \infty$), so $H(X) = \infty$. **Answer (e).**
4. A distribution on infinitely many values can have infinite entropy even though its probabilities add to 1; any finite bound in (a) to (d) is a trap.

### Check it by computer
```python
import math
M = 10**6
A = sum(1 / (n * math.log2(n)**2) for n in range(2, M)) + math.log(2)**2 / math.log(M)   # sum plus integral tail, about 1.014
def partial(N):                       # partial sums of the entropy series keep growing (like log log N)
    return sum(-(p := 1 / (n * math.log2(n)**2) / A) * math.log2(p) for n in range(2, N))
print(round(A, 3), [round(partial(10**k), 2) for k in (2, 4, 6)])
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Entropy (information theory)](https://en.wikipedia.org/wiki/Entropy_(information_theory))
