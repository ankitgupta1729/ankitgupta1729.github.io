---
id: cmi-2023-mscds
exam: cmi
year: 2023
subject: Data Science (M.Sc.)
title: CMI 2023, M.Sc. Data Science entrance
paper: https://www.cmi.ac.in/admissions/sample-qp/mscds2023.pdf
source: official
status: verified
key: Checked against CMI's own solutions (https://www.cmi.ac.in/admissions/sample-qp/mscds2023-solutions.pdf); every Part A answer and every final result in Part B that is given here follows them, and the one place where our own working differs is explained in that question's note.
marking: Part A has 20 multiple-choice questions; each may have one or more right options, and a question scores only if you mark all the right ones and no wrong one (no partial credit). Part A is a screening test. Part B has 20 short-answer questions, each answered with a short explanation; it is graded only if you clear the Part A cut-off, and both parts count for the final decision. The paper does not print marks per question or the time allowed.
notes: Questions are restated in our own words; open the official paper for the exact wording. Part B question 11 (comparing an integral of ln x from 1 to n+1 with ln n!) is left out, because the question paper and CMI's solutions print the inequality sign in opposite directions, so we cannot be sure which statement was set. In Part B question 13 the last loop of the printed code uses a lower-case array b; we follow the printed code, and the count does not depend on which array that is. The Part B answers here are model solutions written by us; CMI's own solutions are linked above.
---

## A1 | msq | Logical reasoning · parity of switches | a;c | part=A
Six children, Abhay (A), Bhavna (B), Charanjit (C), Divya (D), Enakshi (E) and Farid (F), sit round a circular table in that order, so F sits next to A. All start seated. Each announcement names two neighbours, and both of them switch: a seated child stands up and a standing child sits down. Which sequences of announcements leave Abhay and Enakshi standing and the other four seated?
- FA, DE, BC, CD, AB, FA
- AB, BC, DE, EF, EF, DE
- AB, CD, BC, EF, DE, EF
- AB, CD, FA, BC, AB, DE

### Method 1: Shortcut, count how often each child is named
1. A child named an even number of times ends where they started (seated); a child named an odd number of times ends standing.
2. So we need A and E named an odd number of times and B, C, D, F an even number of times.
3. (a): A 3, B 2, C 2, D 2, E 1, F 2. It works.
4. (b): A 1, B 2, C 1, D 2, E 3, F 2. C is named once, so C ends standing. It fails.
5. (c): A 1, B 2, C 2, D 2, E 3, F 2. It works.
6. (d): A 3, B 3, C 2, D 2, E 1, F 1. B and F end standing. It fails. **Answer (a) and (c).**

### Check it by computer
```python
from collections import Counter
opts = ["FA DE BC CD AB FA", "AB BC DE EF EF DE", "AB CD BC EF DE EF", "AB CD FA BC AB DE"]
for s in opts:
    c = Counter("".join(s.split()))
    print(s, sorted(k for k in "ABCDEF" if c[k] % 2 == 1))  # want ['A', 'E']
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)
- [Parity (mathematics)](https://en.wikipedia.org/wiki/Parity_(mathematics))

## A2 | msq | Calculus · continuity and limits of rational functions | c;d | part=A
Let $f(x) = \dfrac{x^4 + 1}{x^3 - 1}$ and $g(x) = \dfrac{x^3 - x}{x^3 + x}$ be real functions of one real variable. Which statements are true?
- $f$ has a removable discontinuity at $1$, and $g$ has one at $0$.
- Only $g$ is continuous everywhere.
- As $x \to \infty$, $f(x) \to \infty$.
- The range of $g$ is bounded.

### Method 1: Shortcut, cancel what can be cancelled and look at the rest
1. At $x = 1$ the numerator of $f$ is $2 \ne 0$ while the denominator is $0$, so $f$ blows up there ($\pm\infty$ from the two sides). That is not removable, so (a) is false.
2. For $x \ne 0$, $g(x) = \dfrac{x(x^2 - 1)}{x(x^2 + 1)} = \dfrac{x^2 - 1}{x^2 + 1}$, and $g$ is not defined at $0$. Read (b) either way and it fails: at every real number, neither function is continuous ($f$ fails at $1$, $g$ is undefined at $0$); on their own domains, both are continuous, since rational functions are. So (b) is false.
3. $f(x) = \dfrac{x^4 + 1}{x^3 - 1}$ behaves like $x$ for large $x$, so $f(x) \to \infty$: (c) is true.
4. $\dfrac{x^2 - 1}{x^2 + 1} = 1 - \dfrac{2}{x^2 + 1}$ lies in $(-1, 1)$ for $x \ne 0$. So the range of $g$ is bounded: (d) is true. **Answer (c) and (d).**

### Check it by computer
```python
import sympy as sp
x = sp.symbols("x")
f = (x**4 + 1) / (x**3 - 1); g = (x**3 - x) / (x**3 + x)
print(sp.limit(f, x, 1, "+"), sp.limit(f, x, 1, "-"), sp.limit(f, x, sp.oo))  # oo -oo oo
print(sp.simplify(g), sp.limit(g, x, 0))  # (x**2 - 1)/(x**2 + 1), -1
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Classification of discontinuities](https://en.wikipedia.org/wiki/Classification_of_discontinuities)

## A3 | msq | Number theory · unit fractions | a;c;d | part=A
Let $n$ be a positive integer such that $\dfrac12 + \dfrac13 + \dfrac17 + \dfrac1n$ is an integer. Which statements are true?
- $n$ must be even.
- 3 does not divide $n$.
- 7 divides $n$.
- 5 does not divide $n$.

### Method 1: Shortcut, the sum is squeezed between 0 and 2
1. $\dfrac12 + \dfrac13 + \dfrac17 = \dfrac{21 + 14 + 6}{42} = \dfrac{41}{42}$.
2. Since $0 < \dfrac1n \le 1$, the total lies strictly between $\dfrac{41}{42}$ and $2$. The only integer there is $1$.
3. So $\dfrac1n = 1 - \dfrac{41}{42} = \dfrac1{42}$, and $n = 42 = 2 \times 3 \times 7$.
4. 42 is even (a true), divisible by 3 (b false), divisible by 7 (c true) and not divisible by 5 (d true). **Answer (a), (c) and (d).**

### Check it by computer
```python
from fractions import Fraction as F
print([n for n in range(1, 10000) if (F(1, 2) + F(1, 3) + F(1, 7) + F(1, n)).denominator == 1])  # [42]
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Egyptian fraction](https://en.wikipedia.org/wiki/Egyptian_fraction)

## A4 | msq | Algebra · arithmetic and geometric progressions | a;d | part=A
$a_1 < a_2 < a_3 < \cdots$ is an infinite arithmetic progression of positive integers, and $a_2, a_4, a_8$ are in geometric progression. Which statements are true?
- For every positive integer $n$ there are terms $a_i < a_j < a_k$ in geometric progression with ratio $n$, that is $a_j = n a_i$ and $a_k = n a_j$.
- If $i < j$, then $a_i$ divides $a_j$.
- There are only finitely many $n$ for which infinitely many triples $i < j < k$ have $a_i, a_j, a_k$ in arithmetic progression with common difference $n$.
- $a_{10}, a_{30}, a_{90}$ are in geometric progression.

### Method 1: Shortcut, the condition forces $a_n = n a_1$
1. Write $a_n = a + (n-1)d$ with $a = a_1 \ge 1$ and $d \ge 1$ (the terms increase).
2. $a_4^2 = a_2 a_8$ gives $(a + 3d)^2 = (a + d)(a + 7d)$, that is $a^2 + 6ad + 9d^2 = a^2 + 8ad + 7d^2$, so $2d^2 = 2ad$ and $d = a$. Hence $a_n = na$.
3. (a): take $i = 1$, $j = n$, $k = n^2$ (for $n \ge 2$): $a$, $na$, $n^2 a$. True. (For $n = 1$ the strict inequalities cannot hold with ratio 1; CMI treats (a) as true, reading it for ratios $n \ge 2$.)
4. (b): $a_i \mid a_j$ means $i \mid j$, which fails for $i = 2$, $j = 3$. False.
5. (c): $a_j - a_i = (j - i)a$, so every multiple $n$ of $a$ is a common difference for infinitely many triples (for instance $i, i + n/a, i + 2n/a$). There are infinitely many such $n$, so (c) is false.
6. (d): $10a, 30a, 90a$ have ratio 3. True. **Answer (a) and (d).**

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Arithmetic progression](https://en.wikipedia.org/wiki/Arithmetic_progression)

## A5 | msq | Linear algebra · rank and row operations | c;d | part=A
$A$ is a $20 \times 11$ real matrix. Some row operations turn $A$ into a matrix $B$ that has 12 nonzero rows. Which statements are true?
- $\operatorname{rank}(A) = 12$.
- $\operatorname{rank}(A)$ and $\operatorname{rank}(B)$ are unrelated.
- If $Av = 0$ then $Bv = 0$.
- $\operatorname{rank}(B) \le 11$.

### Method 1: Shortcut, row operations keep the rank and the null space
1. $B = EA$ for an invertible matrix $E$ (the product of the row operations). So $\operatorname{rank}(B) = \operatorname{rank}(A)$, and (b) is false.
2. $B$ has only 11 columns, so its rank is at most 11: (d) is true, and (a) is false. (Nonzero rows count the rank only after reaching echelon form; twelve equal nonzero rows have rank 1.)
3. If $Av = 0$ then $Bv = EAv = 0$: (c) is true. **Answer (c) and (d).**

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Elementary matrix](https://en.wikipedia.org/wiki/Elementary_matrix)

## A6 | msq | Calculus · turning points and points of inflexion | a | part=A
Let $f$ be a real function of one variable with derivatives of every order. Say a function $h$ changes sign at $x_0$ if $h(x_0 + \epsilon)\,h(x_0 - \epsilon) < 0$ for all small enough $\epsilon > 0$. Call $x_0$ a turning point of $f$ if $f'$ changes sign at $x_0$, and a flex point of $f$ if $f''$ changes sign at $x_0$. Which statements are true?
- If $x_0$ is a flex point of $f$, then $f''(x_0) = 0$.
- If $f'(x_0) = 0$, then $x_0$ is a turning point of $f$.
- If $f''(x_0) = 0$, then $x_0$ is a flex point of $f$.
- If $x_0$ is a flex point of $f$, then $f'(x_0) \ne 0$.

### Method 1: Shortcut, use continuity for (a) and $x^3$, $x^4$ as counterexamples
1. $f''$ is differentiable, hence continuous. If it is positive on one side of $x_0$ and negative on the other, it must be $0$ at $x_0$: (a) is true.
2. $f(x) = x^3$: $f'(0) = 0$, but $f'(x) = 3x^2 \ge 0$ never changes sign, so 0 is not a turning point. (b) is false.
3. $f(x) = x^4$: $f''(0) = 0$, but $f''(x) = 12x^2 \ge 0$ never changes sign, so 0 is not a flex point. (c) is false.
4. $f(x) = x^3$ again: $f''(x) = 6x$ changes sign at 0, so 0 is a flex point, yet $f'(0) = 0$. (d) is false. **Answer (a).**

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Inflection point](https://en.wikipedia.org/wiki/Inflection_point)

## A7 | mcq | Linear algebra · flipping lines on a 3 by 3 grid | a | part=A note="CMI's key gives 8, an upper bound. Our computer search finds that every reachable grid needs at most 5 moves, so the exact minimum is 5, which is not among the options; 8 is the value CMI accepts."
In Solitaire Tic-Tac-Toe every cell of a $3 \times 3$ grid already holds an X or an O. A move picks a row, a column or one of the two diagonals and swaps every entry on it (X becomes O and O becomes X). Starting from a grid $S$, what is the smallest number $m$ such that every grid that can be reached from $S$ can be reached in at most $m$ moves?
- 8
- 16
- 64
- 256

### Method 1: Shortcut, moves commute and a repeated move cancels
1. A move swaps the same cells whatever the grid looks like, so the order of moves does not matter.
2. Doing the same line twice changes nothing. So any reachable grid comes from some set of lines, each used at most once.
3. There are 8 lines (3 rows, 3 columns, 2 diagonals), so at most 8 moves are ever needed. Among the options, 8 is the smallest that is certainly enough, and it is CMI's answer. **Answer (a).**

### Method 2: The exact value is smaller
1. Think of a grid as 9 bits and each line as a 0/1 vector; a set of moves adds the vectors mod 2.
2. The three rows together swap all nine cells, and so do the three columns. So using all six of these lines changes nothing, and a move list that uses $k$ of the six can be replaced by one that uses the other $6 - k$. Keep whichever is shorter: at most 3 of the rows and columns, plus at most 2 diagonals, so never more than 5 moves.
3. Checking all $2^8$ sets of lines by computer shows 128 different reachable grids, and some of them really need 5 moves. So the true minimum $m$ is 5; the options only offer 8, the simple upper bound.

### Check it by computer
```python
from itertools import product
lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
best = {}
for pick in product([0, 1], repeat=8):
    v = 0
    for p, l in zip(pick, lines):
        if p:
            for c in l: v ^= 1 << c
    best[v] = min(best.get(v, 9), sum(pick))
print(len(best), max(best.values()))  # 128 5
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Lights Out (game)](https://en.wikipedia.org/wiki/Lights_Out_(game))

## A8 | mcq | Sequences and series · geometric series in the plane | c | part=A
A bug starts at the origin. It walks 1 unit up, then $\tfrac12$ left, then $\tfrac14$ down, then $\tfrac18$ right, then $\tfrac1{16}$ up, and so on for ever. Where does it end up?
- $\left(-\tfrac23, \tfrac45\right)$
- $\left(-\tfrac25, \tfrac43\right)$
- $\left(-\tfrac25, \tfrac45\right)$
- $\left(-\tfrac23, \tfrac43\right)$

### Method 1: Shortcut, each coordinate is a geometric series with ratio $-\tfrac14$
1. Vertical steps: $1 - \tfrac14 + \tfrac1{16} - \cdots = \dfrac{1}{1 + 1/4} = \dfrac45$.
2. Horizontal steps: $-\tfrac12 + \tfrac18 - \tfrac1{32} + \cdots = \dfrac{-1/2}{1 + 1/4} = -\dfrac25$.
3. The end point is $\left(-\tfrac25, \tfrac45\right)$. **Answer (c).**
4. The options with $\tfrac23$ or $\tfrac43$ come from using ratio $\tfrac12$ or $-\tfrac12$ instead of $-\tfrac14$: only every second step is in the same direction.

### Method 2: Complex numbers
1. Each step turns left by $90^\circ$ and halves, so step $k$ is $i \cdot (i/2)^k$ for $k = 0, 1, 2, \dots$
2. The sum is $\dfrac{i}{1 - i/2} = \dfrac{2i}{2 - i} = \dfrac{2i(2 + i)}{5} = \dfrac{-2 + 4i}{5}$, the point $(-\tfrac25, \tfrac45)$.

### Check it by computer
```python
z = sum(1j * (0.5j) ** k for k in range(60))
print(round(z.real, 6), round(z.imag, 6))  # -0.4 0.8
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Geometric series](https://en.wikipedia.org/wiki/Geometric_series)

## A9 | msq | Probability · unions and intersections | b;c | part=A
Events $A, B, C$ have $P(A) = P(B) = P(C) = 0.5$, $P(A \cap B) = 0.3$ and $P(A \cap C) = 0$. Which statements are true?
- $P(A \cup B) = 0.75$
- $P(A \cup C) = 1$
- $P(B \cap C) = 0.2$
- $P(B \cup C) = 0.9$

### Method 1: Shortcut, $A$ and $C$ split the whole space
1. $P(A \cup B) = 0.5 + 0.5 - 0.3 = 0.7$, so (a) is false.
2. $P(A \cup C) = 0.5 + 0.5 - 0 = 1$: (b) is true. So (up to probability zero) $C$ is the complement of $A$.
3. Then $B$ splits into its part in $A$ and its part in $C$: $P(B \cap C) = P(B) - P(A \cap B) = 0.5 - 0.3 = 0.2$. (c) is true.
4. $P(B \cup C) = 0.5 + 0.5 - 0.2 = 0.8$, so (d) is false. **Answer (b) and (c).**

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Inclusion-exclusion principle](https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle)

## A10 | msq | Statistics · removing a data point | b;c | part=A
A data set of $n \ge 100$ values has mean 1.1 and variance 4.3. One value was wrongly recorded as $-0.9$ and is dropped. The remaining $n - 1$ values have mean $\mu$ and variance $\sigma^2$. Which statements hold?
- $\sigma^2 < 4.3$
- $\sigma^2 > 4.3$
- $\mu > 1.1$
- $\mu < 1.1$

### Method 1: Shortcut, the dropped point is below the mean but closer than one standard deviation
1. The dropped value is below the mean, so the mean of the rest goes up: $\mu = \dfrac{1.1n + 0.9}{n - 1} > 1.1$. (c) is true and (d) is false.
2. Its distance from the mean is $d = 1.1 - (-0.9) = 2$, so $d^2 = 4$, a little less than the variance 4.3. Dropping a point that is closer to the mean than "typical" leaves the rest more spread out.
3. Exactly: with variance taken over $n$, $\sigma^2 = \dfrac{n}{n-1}\left(4.3 - \dfrac{4}{n-1}\right)$, which is bigger than $4.3$ when $4 < 4.3 \cdot \dfrac{n-1}{n}$, true for every $n \ge 15$. So (b) is true and (a) is false. **Answer (b) and (c).**

### Check it by computer
```python
n = 100
S1, S2 = 1.1 * n, (4.3 + 1.1**2) * n      # sum and sum of squares
S1b, S2b = S1 + 0.9, S2 - 0.81
mu = S1b / (n - 1); var = S2b / (n - 1) - mu**2
print(round(mu, 4), round(var, 4))  # 1.1202 4.3028
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Variance](https://en.wikipedia.org/wiki/Variance)

## A11 | msq | Linear algebra · antisymmetric matrices | a;b;c | part=A
An $n \times n$ matrix $A = (a_{ij})$ is antisymmetric if $a_{ij} = -a_{ji}$ for all $i, j$. Which statements are true?
- If $A$ is antisymmetric, all its diagonal entries are zero.
- If $A$ and $B$ are antisymmetric, the product $AB$ need not be antisymmetric.
- If $A$ is antisymmetric, $A^2$ is symmetric.
- Every nonzero $3 \times 3$ antisymmetric matrix is invertible.

### Method 1: Shortcut, use $A^{T} = -A$
1. Put $i = j$: $a_{ii} = -a_{ii}$, so $a_{ii} = 0$. (a) is true.
2. $A = B = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$ gives $AB = -I$, whose diagonal is not zero, so $AB$ is not antisymmetric. (b) is true.
3. $(A^2)^{T} = (A^{T})^2 = (-A)^2 = A^2$. (c) is true.
4. For $3 \times 3$: $\det A = \det A^{T} = \det(-A) = (-1)^3 \det A = -\det A$, so $\det A = 0$. Every $3 \times 3$ antisymmetric matrix is singular: (d) is false. **Answer (a), (b) and (c).**

### Check it by computer
```python
import numpy as np
A = np.array([[0, 1, 2], [-1, 0, 3], [-2, -3, 0]])
print(round(np.linalg.det(A), 9), (A @ A == (A @ A).T).all())  # 0.0 True
J = np.array([[0, 1], [-1, 0]]); print(J @ J)                 # -I
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Skew-symmetric matrix](https://en.wikipedia.org/wiki/Skew-symmetric_matrix)

## A12 | msq | Probability · a uniform value taken mod n | c;d | part=A
Let $S = \{0, 1, \dots, n-1\}$ with $n \ge 2$. Choose $x$ uniformly at random from $S$ and let $y = (x + 2n) \bmod n$. Which statements are true?
- $\Pr\left[y = \lfloor \sqrt{n-1} \rfloor\right] = \dfrac{\lfloor \sqrt{n-1} \rfloor}{n}$
- $\Pr[x = a, y = b] = \Pr[x = a] \cdot \Pr[y = b]$ for all $a, b \in S$
- $y$ always lies in $S$.
- $\Pr\left[y = \lfloor \log_2(n-1) \rfloor\right] = \dfrac1n$

### Method 1: Shortcut, $y$ is just $x$
1. $2n$ is a multiple of $n$, so $y = (x + 2n) \bmod n = x \bmod n = x$. In particular $y$ is a remainder mod $n$, so it lies in $S$: (c) is true.
2. $y$ is uniform on $S$, so each value of $S$ has probability $\tfrac1n$. Both $\lfloor\sqrt{n-1}\rfloor$ and $\lfloor \log_2(n-1) \rfloor$ lie in $S$ (they are between 0 and $n - 1$), so (d) is true.
3. (a) claims the probability is $\lfloor\sqrt{n-1}\rfloor/n$; it is $1/n$, which differs as soon as $\lfloor\sqrt{n-1}\rfloor \ge 2$, for example $n = 5$. False.
4. (b) fails because $y$ is determined by $x$: for $a \ne b$, $\Pr[x = a, y = b] = 0$ but $\Pr[x = a]\Pr[y = b] = 1/n^2$. **Answer (c) and (d).**

### Check it by computer
```python
import math
for n in range(2, 50):
    ys = [(x + 2 * n) % n for x in range(n)]
    assert ys == list(range(n))
    assert 0 <= math.floor(math.log2(n - 1)) < n
print("y = x for every n tested")
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Modular arithmetic](https://en.wikipedia.org/wiki/Modular_arithmetic)

## A13 | msq | Combinatorics · perfect shuffles | d | part=A
A perfect shuffle cuts a deck into two equal halves and interleaves them, starting with the top card of the first half. Start with the deck $[8, 1, 4, 5, 3, 6, 2, 7]$ and keep shuffling. Which cards are never next to 5?
- 1
- 2
- 7
- 8

### Method 1: Shortcut, the deck cycles with period 3
1. Halves $[8, 1, 4, 5]$ and $[3, 6, 2, 7]$ interleave to $[8, 3, 1, 6, 4, 2, 5, 7]$.
2. Shuffle again: $[8, 3, 1, 6]$ and $[4, 2, 5, 7]$ give $[8, 4, 3, 2, 1, 5, 6, 7]$.
3. Once more: $[8, 4, 3, 2]$ and $[1, 5, 6, 7]$ give $[8, 1, 4, 5, 3, 6, 2, 7]$, the starting deck. So only three orders ever occur.
4. The neighbours of 5 are 4 and 3, then 2 and 7, then 1 and 6. Card 8 stays on top and never touches 5; cards 1, 2 and 7 each sit next to 5 at some point. **Answer (d).**

### Check it by computer
```python
deck = [8, 1, 4, 5, 3, 6, 2, 7]; seen = set()
for _ in range(10):
    i = deck.index(5)
    seen |= {deck[j] for j in (i - 1, i + 1) if 0 <= j < 8}
    h = len(deck) // 2
    deck = [c for pair in zip(deck[:h], deck[h:]) for c in pair]
print(sorted(set(range(1, 9)) - seen - {5}))  # [8]
```

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Faro shuffle](https://en.wikipedia.org/wiki/Faro_shuffle)

## A14 | msq | Programming · mutual recursion | b;c;d | part=A
Here `u % 2` is the remainder when $u$ is divided by 2 (a number in $\{0, 1\}$), and `abs` is the absolute value.

```text
function foo1(u):
    if u % 2 == 0 AND abs(u) > 0:
        u = u + foo2(u - 1)
    return u

function foo2(v):
    if v % 2 == 1 AND abs(v) > 1:
        v = v + foo1(v - 1)
    return v
```

Which statements are true?
- `foo1`, called on a positive integer $u$, returns $u(u+1)/2$.
- `foo2`, called on an odd positive integer $v$, returns $v(v+1)/2$.
- `foo2(-13)` never stops (infinite recursion).
- `foo1(14)` returns 105.

### Method 1: Shortcut, the two functions hand the number down, adding as they go
1. For even $u > 0$, `foo1(u)` $= u +$ `foo2(u-1)`; for odd $v > 1$, `foo2(v)` $= v +$ `foo1(v-1)`; and `foo2(1)` $= 1$. So from an even or odd start the calls run down $u, u-1, \dots, 1$ and add them all: $u(u+1)/2$.
2. That proves (b) for odd $v$ (for $v = 1$ it returns $1 = 1 \cdot 2/2$). (b) is true.
3. But for odd $u$, `foo1(u)` fails its test and returns $u$ itself; `foo1(3)` is 3, not 6. (a) is false.
4. `foo1(14)` $= 14 + 13 + \cdots + 1 = 105$. (d) is true.
5. `foo2(-13)`: $-13$ has remainder 1 on division by 2 and $|-13| > 1$, so it calls `foo1(-14)`; $-14$ is even and nonzero, so it calls `foo2(-15)`, and so on to $-16, -17, \dots$ The numbers move away from 0 and never meet a stopping case. (c) is true. **Answer (b), (c) and (d).**
6. In a language such as C, `-13 % 2` is $-1$ and the call would stop at once; the paper defines `%` as the remainder, which is 1, as in Python.

### Check it by computer
```python
import sys; sys.setrecursionlimit(5000)
def foo1(u):
    if u % 2 == 0 and abs(u) > 0: u = u + foo2(u - 1)
    return u
def foo2(v):
    if v % 2 == 1 and abs(v) > 1: v = v + foo1(v - 1)
    return v
print(foo1(14), foo1(3), all(foo2(v) == v * (v + 1) // 2 for v in range(1, 200, 2)))  # 105 3 True
try:
    foo2(-13)
except RecursionError:
    print("foo2(-13) does not stop")
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [Mutual recursion](https://en.wikipedia.org/wiki/Mutual_recursion)

## A15 | msq | Algebra · comparing numbers | b;d | part=A
Which statements are true?
- $(2023!)^2 < 2023^{2023}$
- $2^{\sqrt7} > 2^{21/8}$
- $e^{1/e} < \sqrt2$
- $\log_{10} 7 < \dfrac{1 + \log_{10} 5}{2}$

### Method 1: Shortcut, pair the factors, compare exponents, square
1. (a): $(n!)^2 = \prod_{k=1}^{n} k(n+1-k)$, and each $k(n+1-k) \ge n$ (it is $n + (k-1)(n-k) \ge n$). So $(n!)^2 \ge n^n$: (a) is false.
2. (b): $2^t$ increases, so compare $\sqrt7$ with $21/8 = 2.625$. $2.625^2 = 6.890625 < 7$, so $\sqrt7 > 21/8$: (b) is true.
3. (c): the function $x^{1/x}$ is largest at $x = e$, so $e^{1/e} > 4^{1/4} = \sqrt2$. (c) is false ($e^{1/e} \approx 1.4447$, $\sqrt2 \approx 1.4142$).
4. (d): multiply by 2: $\log_{10} 49 < 1 + \log_{10} 5 = \log_{10} 50$. True. **Answer (b) and (d).**

### Check it by computer
```python
import math
n = 2023
print(2 * math.lgamma(n + 1) < n * math.log(n))           # False
print(math.sqrt(7) > 21 / 8, math.e ** (1 / math.e) < math.sqrt(2))  # True False
print(math.log10(7) < (1 + math.log10(5)) / 2)            # True
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Factorial](https://en.wikipedia.org/wiki/Factorial)

## A16 | msq | Sets and functions · one-one, onto and inverses | b;d | part=A
$X, Y, Z$ are finite sets (take them nonempty). Which statements are true?
- If $f: X \to Y$ and $g: Y \to Z$ are functions and $g \circ f: X \to Z$ is onto, then both $f$ and $g$ must be onto.
- If $|X| < |Y|$ and $|X| \le |Z|$, there are a one-one $f: X \to Y$ and a $g: Y \to Z$ that is not one-one such that $g \circ f$ is one-one.
- For every function $f: X \to Y$ there is a $g: Y \to X$ with $g \circ f = \mathrm{id}_X$.
- For a function $f: X \to Y$, there is a $g: Y \to X$ with $f \circ g = \mathrm{id}_Y$ if and only if $f$ is onto.

### Method 1: Shortcut, small counterexamples and "choose a preimage"
1. (a): $g \circ f$ onto forces $g$ onto, but not $f$. Take $X = Z = \{1\}$, $Y = \{1, 2\}$, $f(1) = 1$ and $g$ sending both to 1: $g \circ f$ is onto, $f$ is not. False.
2. (b): $|X| < |Y|$ lets us choose a one-one $f$ that misses some $y_0 \in Y$. Since $|X| \le |Z|$, send $f(X)$ one-one into $Z$, and send $y_0$ to the same place as some $f(x_1)$. Then $g$ is not one-one but $g \circ f$ is. True.
3. (c): $g \circ f = \mathrm{id}_X$ forces $f$ to be one-one. With $X = \{1, 2\}$, $Y = \{1\}$ no such $g$ exists. False.
4. (d): if $f \circ g = \mathrm{id}_Y$, every $y = f(g(y))$ is hit, so $f$ is onto. Conversely, if $f$ is onto, let $g(y)$ be any one preimage of $y$; then $f(g(y)) = y$. True. **Answer (b) and (d).**

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Bijection, injection and surjection](https://en.wikipedia.org/wiki/Bijection,_injection_and_surjection)

## A17 | msq | Calculus · limits with sine and logarithm | a;c | part=A
Let $f(x) = \dfrac{x}{x + \sin x}$ and $g(x) = x \ln x$. Which statements are true?
- $\lim_{x \to 0} f(x) = \tfrac12$.
- $\lim_{x \to 0^+} g(x)$ does not exist.
- $\lim_{x \to \infty} f(x)$ is finite.
- $\lim_{x \to \infty} g(x)$ is finite.

### Method 1: Shortcut, divide by $x$, and remember $x$ beats $\ln x$
1. $f(x) = \dfrac{1}{1 + (\sin x)/x}$. As $x \to 0$, $(\sin x)/x \to 1$, so $f \to \tfrac12$: (a) is true.
2. As $x \to \infty$, $(\sin x)/x \to 0$, so $f \to 1$, finite: (c) is true.
3. $x \ln x = \dfrac{\ln x}{1/x}$ tends to $0$ as $x \to 0^+$ (by L'Hôpital, $\dfrac{1/x}{-1/x^2} = -x \to 0$). The limit exists, so (b) is false.
4. $x \ln x \to \infty$ as $x \to \infty$, so (d) is false. **Answer (a) and (c).**

### Check it by computer
```python
import sympy as sp
x = sp.symbols("x", positive=True)
f = x / (x + sp.sin(x)); g = x * sp.log(x)
print(sp.limit(f, x, 0), sp.limit(f, x, sp.oo), sp.limit(g, x, 0, "+"), sp.limit(g, x, sp.oo))  # 1/2 1 0 oo
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [L'Hôpital's rule](https://en.wikipedia.org/wiki/L%27H%C3%B4pital%27s_rule)

## A18 | mcq | Programming · counting loop steps | c | part=A
Here `n % 6` is the remainder on division by 6 and `//` is integer division.

```text
function sixer(n):
    count = 0
    while n > 0:
        if n % 6 == 0:
            n = n - 1
        else:
            n = n // 2
        count = count + 1
    return count
```

For large $n$, how does the value of `count` returned by `sixer(n)` grow?
- about $n/6$
- about $n/2$
- about $\log_2 n$
- about $(\log_2 n)^2$

### Method 1: Shortcut, a subtraction is always followed by a halving
1. If $n$ is a multiple of 6, the loop subtracts 1. Then $n - 1$ is not a multiple of 6, so the next step halves.
2. So at least every second step halves $n$. After at most $2\log_2 n + 2$ steps $n$ reaches 0, and at least $\log_2 n$ halvings are needed anyway.
3. `count` is between about $\log_2 n$ and $2\log_2 n$, so it grows like $\log_2 n$ (up to a constant factor). **Answer (c).**
4. $n/6$ and $n/2$ would need $n$ to fall by a fixed amount per step; $(\log_2 n)^2$ would need about $\log_2 n$ subtractions between halvings, which never happens.

### Check it by computer
```python
import math
def sixer(n):
    c = 0
    while n > 0:
        n = n - 1 if n % 6 == 0 else n // 2
        c += 1
    return c
for n in (10**3, 10**6, 10**9, 10**12):
    print(n, sixer(n), round(math.log2(n), 1))  # 10 10.0 / 22 19.9 / 32 29.9 / 42 39.9
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Big O notation](https://en.wikipedia.org/wiki/Big_O_notation)

## A19 | mcq | Logical reasoning · points table | b | part=A
In a football league a win gives 3 points, a draw 1 and a loss 0. Four teams have played 7 matches in total, and each pair of teams has met at least once. The table shows (matches played, points): Kolkata (4, 8), Delhi (4, 4), Chennai (3, 4), Mumbai (3, 1). How many matches have been drawn so far?
- 3
- 4
- 5
- 6

### Method 1: Shortcut, a win adds 3 points to the table, a draw adds 2
1. Total points: $8 + 4 + 4 + 1 = 17$. (Matches played add to $4 + 4 + 3 + 3 = 14 = 2 \times 7$, as they should.)
2. With $W$ decided matches and $D$ draws: $W + D = 7$ and $3W + 2D = 17$.
3. Subtract twice the first: $W = 3$, so $D = 4$. **Answer (b).**
4. Any other number of draws gives the wrong total: 3 draws would give $3 \times 4 + 2 \times 3 = 18$ points, and 5 draws only 16.

### Sources
- [Lesson: Games and tournaments](/lessons/games-and-tournaments)
- [Three points for a win](https://en.wikipedia.org/wiki/Three_points_for_a_win)

## A20 | msq | Logical reasoning · doubling counts | a;b;c | part=A
A game show has 100 boxes, each holding one prize. The prizes come in types $a, b, c, \dots$ in decreasing value, placed at random. There is exactly one prize of type $a$, and each type has at least twice as many prizes as the type before it. You are told that, among boxes 1 to 44, 31 hold the same type as box 45, and among boxes 46 to 100, 43 do. Which of these could be true?
- There are exactly 3 types of prize.
- There are exactly 4 types of prize.
- There are exactly 5 types of prize.
- There are exactly 6 types of prize.

### Method 1: Shortcut, box 45's type has 75 prizes, so it must be the last type
1. Box 45's type has $31 + 1 + 43 = 75$ prizes. A later type would need at least 150, more than 100, so this is the last type, and all the other types share $100 - 75 = 25$ prizes.
2. The counts before it start at 1 and at least double each time. With $k$ types before it, the smallest total is $1 + 2 + \cdots + 2^{k-1} = 2^k - 1$, so we need $2^k - 1 \le 25$ and the last of them at most $75/2$.
3. 3 types: $1, 24, 75$ works. 4 types: $1, 2, 22, 75$ works. 5 types: $1, 2, 4, 18, 75$ works.
4. 6 types would need at least $1 + 2 + 4 + 8 + 16 = 31 > 25$ prizes before the last type. Impossible. **Answer (a), (b) and (c).**

### Check it by computer
```python
def fits(k):  # k types in all: counts 1 = c1, c(i+1) >= 2 c(i), last count 75, total 100
    def go(prev, left, m):       # m more counts before the last, using exactly `left` prizes
        if m == 0:
            return left == 0 and 75 >= 2 * prev
        return any(go(c, left - c, m - 1) for c in range(2 * prev, left + 1))
    return go(1, 25 - 1, k - 2)
print([k for k in range(3, 8) if fits(k)])  # [3, 4, 5]
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)
- [Geometric progression](https://en.wikipedia.org/wiki/Geometric_progression)

## B1 | long | Graph theory · Hamiltonian paths | - | part=B note="CMI counts only the people who hear the gossip, so for (a) its answer is D or B, depending on which of the two routes is taken."
Five friends A, B, C, D, E pass on a piece of gossip. The pairs on speaking terms are: A with each of B, C, D, E; B with C and E; C with D; D with E. (So B–D and C–E are not on speaking terms.) A gossip route is an order of all five in which the first person starts, each later person hears it from the one just before, and the last person tells no one; consecutive people must be on speaking terms. (a) A starts and E is the last to hear. Who is the third person to hear the gossip? (b) List all routes that start with B and end with E. (c) Now A stops speaking to B and to D. List all routes that start with A.

### Method 1: Shortcut, draw the friendships as a wheel
1. B–C–D–E–B is a cycle of four, and A is joined to all four: a wheel with A at the hub. A route is a path through all five points.
2. (a) From A, the path must cover B, C, D and end at E, moving round the cycle. From A to B: B–C–D–E works (B cannot go to E first, or C and D would be stranded). From A to D: D–C–B–E works. From A to C: C–B–E misses D, and C–D–E misses B. So the routes are A B C D E and A D C B E.
3. The people who hear it, in order, are B, C, D, E or D, C, B, E. So the third to hear it is D in the first route and B in the second: the answer is "D or B", depending on the route. (If you count A, who starts it, as the first person, the third person in the chain is C either way.)
4. (b) Start at B, end at E. B goes to A or C. B A: then A must reach C, D and end at E: A C D E. B C: then C A D E or C D A E. Routes: B A C D E, B C A D E, B C D A E.
5. (c) Now A speaks only with C and E. From A C: C B E D or C D E B. From A E: E B C D or E D C B. Routes: A C B E D, A C D E B, A E B C D, A E D C B. **Answer: (a) D or B (two routes); (b) BACDE, BCADE, BCDAE; (c) ACBED, ACDEB, AEBCD, AEDCB.**

### Check it by computer
```python
from itertools import permutations
def routes(adj, start, end=None):
    return ["".join(p) for p in permutations("ABCDE")
            if p[0] == start and (end is None or p[-1] == end)
            and all(p[i + 1] in adj[p[i]] for i in range(4))]
adj = {"A": "BCDE", "B": "ACE", "C": "ABD", "D": "ACE", "E": "ABD"}
print(routes(adj, "A", "E"), routes(adj, "B", "E"))
adj2 = {"A": "CE", "B": "CE", "C": "ABD", "D": "CE", "E": "ABD"}
print(routes(adj2, "A"))
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Hamiltonian path](https://en.wikipedia.org/wiki/Hamiltonian_path)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2023-solutions.pdf)

## B2 | num | Probability · first head wins | 0.666..0.667 | part=B hint="Type the probability as a decimal to three places."
A and B take turns flipping a fair coin, A first. Whoever first gets a head wins and the game stops. What is the probability that A wins? Explain.

### Method 1: Shortcut, A's position repeats after two tails
1. Let $p$ be A's chance of winning. A wins at once with probability $\tfrac12$.
2. With probability $\tfrac12 \cdot \tfrac12 = \tfrac14$ both flip tails and the game starts over with A to flip, so A again wins with probability $p$.
3. $p = \tfrac12 + \tfrac14 p$, so $\tfrac34 p = \tfrac12$ and $p = \tfrac23$. **Answer: $2/3$.**

### Method 2: Sum a geometric series
1. A wins on the 1st, 3rd, 5th, ... flip: $\tfrac12 + \tfrac18 + \tfrac1{32} + \cdots = \dfrac{1/2}{1 - 1/4} = \tfrac23$.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Geometric distribution](https://en.wikipedia.org/wiki/Geometric_distribution)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2023-solutions.pdf)

## B3 | long | Calculus · derivative of the logistic function | - | part=B
Let $f(x) = \dfrac{1}{1 + e^{-x}}$ for all real $x$. Show that $f'(x) = f(x)\bigl(1 - f(x)\bigr)$.

### Method 1: Shortcut, differentiate and split the fraction
1. By the chain rule, $f'(x) = -\dfrac{1}{(1 + e^{-x})^2} \cdot (-e^{-x}) = \dfrac{e^{-x}}{(1 + e^{-x})^2}$.
2. Write this as $\dfrac{1}{1 + e^{-x}} \cdot \dfrac{e^{-x}}{1 + e^{-x}}$.
3. The second factor is $\dfrac{(1 + e^{-x}) - 1}{1 + e^{-x}} = 1 - \dfrac{1}{1 + e^{-x}} = 1 - f(x)$.
4. So $f'(x) = f(x)\bigl(1 - f(x)\bigr)$, as required. **Shown.**

### Check it by computer
```python
import sympy as sp
x = sp.symbols("x")
f = 1 / (1 + sp.exp(-x))
print(sp.simplify(sp.diff(f, x) - f * (1 - f)))  # 0
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Logistic function](https://en.wikipedia.org/wiki/Logistic_function)

## B4 | num | Algebra · pairing terms in a sum | 6 | part=B
Let $f(n) = \dfrac{1}{3^n + \sqrt3}$ for integers $n$. Compute $\sqrt3\,\bigl[f(-5) + f(-4) + \cdots + f(5) + f(6)\bigr]$.

### Method 1: Shortcut, $f(n) + f(1 - n)$ is constant
1. Let $a = 3^n$. Then $3^{1-n} = 3/a$, so $f(1-n) = \dfrac{1}{3/a + \sqrt3} = \dfrac{a}{3 + \sqrt3\,a} = \dfrac{a}{\sqrt3(\sqrt3 + a)}$.
2. Add: $f(n) + f(1-n) = \dfrac{\sqrt3 + a}{\sqrt3(a + \sqrt3)} = \dfrac{1}{\sqrt3}$.
3. The twelve terms $n = -5, \dots, 6$ pair up as $(-5, 6), (-4, 5), \dots, (0, 1)$: six pairs, each $\tfrac{1}{\sqrt3}$. The sum is $\tfrac{6}{\sqrt3}$.
4. Multiply by $\sqrt3$: **Answer: 6.**

### Check it by computer
```python
import math
print(round(math.sqrt(3) * sum(1 / (3**n + math.sqrt(3)) for n in range(-5, 7)), 10))  # 6.0
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2023-solutions.pdf)

## B5 | num | Linear algebra · tridiagonal determinant | 1 | part=B
Find the determinant of the $5 \times 5$ matrix with rows $(1, 2, 0, 0, 0)$, $(2, 5, 2, 0, 0)$, $(0, 2, 5, 2, 0)$, $(0, 0, 2, 5, 2)$, $(0, 0, 0, 2, 5)$.

### Method 1: Shortcut, clear below the diagonal one row at a time
1. Row 2 minus 2 × row 1 gives $(0, 1, 2, 0, 0)$.
2. Row 3 minus 2 × the new row 2 gives $(0, 0, 1, 2, 0)$; in the same way rows 4 and 5 become $(0, 0, 0, 1, 2)$ and $(0, 0, 0, 0, 1)$.
3. These row operations do not change the determinant, and the result is upper triangular with 1s on the diagonal. **Answer: 1.**

### Method 2: Recurrence for the leading minors
1. Expanding along the last row, the leading minors satisfy $D_k = 5D_{k-1} - 4D_{k-2}$, with $D_1 = 1$ and $D_2 = 5 - 4 = 1$.
2. Then $D_3 = 5 - 4 = 1$, and in the same way $D_4 = D_5 = 1$.

### Check it by computer
```python
import sympy as sp
M = sp.Matrix([[1,2,0,0,0],[2,5,2,0,0],[0,2,5,2,0],[0,0,2,5,2],[0,0,0,2,5]])
print(M.det())  # 1
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Tridiagonal matrix](https://en.wikipedia.org/wiki/Tridiagonal_matrix)

## B6 | num | Calculus · limit at infinity | 0.5 | part=B hint="Type the limit as a decimal."
Find $\displaystyle\lim_{x \to \infty} \left(x - x\cos\frac{1}{\sqrt x}\right)$.

### Method 1: Shortcut, $1 - \cos u \approx u^2/2$ for small $u$
1. Write the expression as $x\left(1 - \cos u\right)$ with $u = 1/\sqrt x \to 0$.
2. $1 - \cos u = \tfrac{u^2}{2} - \tfrac{u^4}{24} + \cdots$, and $u^2 = 1/x$.
3. So $x(1 - \cos u) = \tfrac12 - \tfrac{1}{24x} + \cdots \to \tfrac12$. **Answer: $1/2$.**

### Method 2: Substitute and use L'Hôpital
1. Put $s = 1/\sqrt x \to 0^+$, so $x = 1/s^2$ and the expression is $\dfrac{1 - \cos s}{s^2}$.
2. L'Hôpital once: $\dfrac{\sin s}{2s} \to \tfrac12$.

### Check it by computer
```python
import sympy as sp
x = sp.symbols("x", positive=True)
print(sp.limit(x - x * sp.cos(1 / sp.sqrt(x)), x, sp.oo))  # 1/2
```

### Sources
- [Lesson: Mean value theorem and Taylor series](/lessons/mean-value-theorem-and-taylor)
- [Taylor series](https://en.wikipedia.org/wiki/Taylor_series)

## B7 | long | Number representation · digits of a power of 2 | - | part=B
Let $N = 2^{150}$. How many bits does $N$ take in binary, and how many digits in decimal? You may use $\log_{10} 2 = 0.30103$.

### Method 1: Shortcut, a number has $\lfloor \log_b N \rfloor + 1$ digits in base $b$
1. In binary, $2^{150}$ is a 1 followed by 150 zeros: **151 bits**.
2. In decimal, $\log_{10} N = 150 \times 0.30103 = 45.1545$, so $10^{45} \le N < 10^{46}$.
3. A number between $10^{45}$ and $10^{46}$ has 46 digits. **Answer: 151 bits and 46 decimal digits.**

### Check it by computer
```python
N = 2**150
print(N.bit_length(), len(str(N)))  # 151 46
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)
- [Common logarithm](https://en.wikipedia.org/wiki/Common_logarithm)

## B8 | long | Combinatorics · dominoes | - | part=B
A domino carries one number from $\{0, 1, \dots, 9\}$ on each half, and order does not matter (0–4 is the same as 4–0; doubles like 4–4 are allowed). A complete set holds exactly one of each different domino. (a) How many dominoes are in a complete set? (b) In how many ways can you choose 2 dominoes from a complete set so that at least one of them has a 0 and at least one of them has a 9?

### Method 1: Shortcut, split on whether the 0–9 domino is chosen
1. (a) Doubles: 10. Dominoes with two different numbers: $\binom{10}{2} = 45$. Total **55**.
2. (b) Case 1: the 0–9 domino is one of the two. It supplies both a 0 and a 9, so the other can be any of the other 54: 54 ways.
3. Case 2: 0–9 is not chosen. Then one domino must carry a 0 (0–0 or 0–$k$ with $1 \le k \le 8$: 9 choices) and the other a 9 (9–9 or 9–$k$ with $1 \le k \le 8$: 9 choices). These two lists do not overlap, so $9 \times 9 = 81$ ways.
4. Total $54 + 81 = 135$. **Answer: (a) 55; (b) 135.**

### Check it by computer
```python
from itertools import combinations, combinations_with_replacement
dom = list(combinations_with_replacement(range(10), 2))
print(len(dom), sum(1 for p, q in combinations(dom, 2) if 0 in p + q and 9 in p + q))  # 55 135
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Dominoes](https://en.wikipedia.org/wiki/Dominoes)

## B9 | long | Probability · Bayes' theorem | - | part=B
Classroom $C_1$ has 5 boys and 5 girls, $C_2$ has 3 boys and 5 girls, and $C_3$ has 5 boys and 3 girls. A classroom is picked with probabilities $P(C_1) = \tfrac{3}{10}$, $P(C_2) = \tfrac{3}{10}$, $P(C_3) = \tfrac{4}{10}$, and then one student is picked at random from it. (a) What is the probability that the classroom is $C_3$ and the student is a girl? (b) Given that the student is a girl, what is the probability that the classroom is $C_3$?

### Method 1: Shortcut, multiply along each branch, then divide
1. (a) $P(C_3 \cap G) = \tfrac{4}{10} \times \tfrac38 = \tfrac{3}{20}$.
2. The other branches: $P(C_1 \cap G) = \tfrac{3}{10} \times \tfrac12 = \tfrac{3}{20}$ and $P(C_2 \cap G) = \tfrac{3}{10} \times \tfrac58 = \tfrac{3}{16}$.
3. $P(G) = \tfrac{3}{20} + \tfrac{3}{16} + \tfrac{3}{20} = \tfrac{12 + 15 + 12}{80} = \tfrac{39}{80}$.
4. (b) $P(C_3 \mid G) = \dfrac{3/20}{39/80} = \dfrac{12}{39} = \dfrac{4}{13}$. **Answer: (a) $3/20$; (b) $4/13$.**

### Check it by computer
```python
from fractions import Fraction as F
pc = [F(3, 10), F(3, 10), F(4, 10)]; pg = [F(5, 10), F(5, 8), F(3, 8)]
joint = [a * b for a, b in zip(pc, pg)]
print(joint[2], joint[2] / sum(joint))  # 3/20 4/13
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Bayes' theorem](https://en.wikipedia.org/wiki/Bayes%27_theorem)

## B10 | num | Number theory · Euler's totient | 400 | part=B
How many integers in $\{1, 2, \dots, 1000\}$ are relatively prime to 1000?

### Method 1: Shortcut, Euler's phi function
1. $1000 = 2^3 \cdot 5^3$, so a number is coprime to 1000 exactly when it is divisible by neither 2 nor 5.
2. $\varphi(1000) = 1000\left(1 - \tfrac12\right)\left(1 - \tfrac15\right) = 1000 \times \tfrac12 \times \tfrac45 = 400$. **Answer: 400.**

### Method 2: Inclusion and exclusion
1. Multiples of 2: 500; of 5: 200; of 10: 100.
2. Divisible by 2 or 5: $500 + 200 - 100 = 600$. The rest: $1000 - 600 = 400$.

### Check it by computer
```python
from math import gcd
print(sum(1 for k in range(1, 1001) if gcd(k, 1000) == 1))  # 400
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Euler's totient function](https://en.wikipedia.org/wiki/Euler%27s_totient_function)

## B12 | long | Probability · points over two games | - | part=B
Teams T1 and T2 play two games, with independent results. In each game T1 wins with probability $\tfrac12$, draws with probability $\tfrac16$ and loses with probability $\tfrac13$. A win is worth 3 points, a draw 1 and a loss 0. Let $X$ and $Y$ be the total points of T1 and T2 over the two games. (a) Find $P(X = Y)$. (b) Find $E(X)$.

### Method 1: Shortcut, equal points need two draws or one win each
1. (a) Over two games the points can only be equal if both games are drawn (2 each) or each team wins one game (3 each). A win and a draw, or two wins, always leave one side ahead.
2. Two draws: $\left(\tfrac16\right)^2 = \tfrac1{36}$. One win for each side, in either order: $2 \times \tfrac12 \times \tfrac13 = \tfrac13 = \tfrac{12}{36}$.
3. $P(X = Y) = \tfrac{1}{36} + \tfrac{12}{36} = \tfrac{13}{36}$.
4. (b) Points per game for T1 have mean $3 \times \tfrac12 + 1 \times \tfrac16 = \tfrac53$. Two games: $E(X) = \tfrac{10}{3} \approx 3.33$. **Answer: (a) $13/36$; (b) $10/3$.**

### Check it by computer
```python
from fractions import Fraction as F
from itertools import product
g = [(3, 0, F(1, 2)), (1, 1, F(1, 6)), (0, 3, F(1, 3))]
eq = sum(a[2] * b[2] for a, b in product(g, g) if a[0] + b[0] == a[1] + b[1])
ex = sum(a[2] * b[2] * (a[0] + b[0]) for a, b in product(g, g))
print(eq, ex)  # 13/36 10/3
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Expected value](https://en.wikipedia.org/wiki/Expected_value)

## B13 | long | Programming · counting arithmetic operations | - | part=B
Arrays $A$ and $C$ have $n$ real entries and $B$ has $n - 1$. The algorithm below runs on them. An arithmetic operation is an addition, subtraction, multiplication or division of real numbers; index arithmetic such as `k-1` in `B[k-1]` does not count. How many arithmetic operations does the algorithm perform in total? (The code is as printed; its last loop reads an array written `b`.)

```text
for k from 2 to n:
    t = B[k-1]
    B[k-1] = t / A[k-1]
    A[k] = A[k] - t * B[k-1]
end for
for k from 2 to n:
    C[k] = C[k] - B[k-1] * B[k-1]
end for
C[n] = C[n] / A[n]
for k from n-1 to 1 with steps of -1:
    C[k] = (b[k] / A[k]) - B[k] * b[k+1]
end for
```

### Method 1: Shortcut, count per pass and multiply by the number of passes
1. First loop: $n - 1$ passes. The copy `t = B[k-1]` costs nothing; then one division, one multiplication and one subtraction: 3 per pass, $3(n-1)$.
2. Second loop: $n - 1$ passes, each with one multiplication and one subtraction: $2(n-1)$.
3. The single line `C[n] = C[n] / A[n]`: 1 division.
4. Last loop: $k = n-1, \dots, 1$, so $n - 1$ passes, each with a division, a multiplication and a subtraction: $3(n-1)$.
5. Total $3(n-1) + 2(n-1) + 1 + 3(n-1) = 8(n-1) + 1 = 8n - 7$. **Answer: $8n - 7$.**

### Check it by computer
```python
def count(n):
    ops = 0
    for k in range(2, n + 1): ops += 3
    for k in range(2, n + 1): ops += 2
    ops += 1
    for k in range(n - 1, 0, -1): ops += 3
    return ops
print([count(n) == 8 * n - 7 for n in range(2, 20)].count(False))  # 0
```

### Sources
- [Lesson: LU decomposition](/lessons/lu-decomposition)
- [Tridiagonal matrix algorithm](https://en.wikipedia.org/wiki/Tridiagonal_matrix_algorithm)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2023-solutions.pdf)

## B14 | long | Programming · tracing an array | - | part=B
The array $A$ is indexed from 1 to `len(A)`, and `%` is the remainder. Write down $A$ after each pass of the loop when the input is $\langle 20, 3, 9, 12, 70, 6 \rangle$.

```text
function weirdify(A):
    for i from 1 to len(A):
        if i % 2 == 0:
            A[i] = A[i/2] * A[i]
        else if i * i > len(A):
            A[i] = A[i-2] + 4
        else:
            A[i] = A[i] - 1
```

### Method 1: Shortcut, note which branch each index takes
1. Here `len(A)` is 6. Even $i$ (2, 4, 6) take the first branch. Odd $i$ with $i^2 > 6$ (that is 3 and 5) take the second. Only $i = 1$ takes the last.
2. $i = 1$: $A[1] = 20 - 1 = 19$, giving $\langle 19, 3, 9, 12, 70, 6 \rangle$.
3. $i = 2$: $A[2] = A[1] \cdot A[2] = 19 \times 3 = 57$, giving $\langle 19, 57, 9, 12, 70, 6 \rangle$.
4. $i = 3$: $A[3] = A[1] + 4 = 23$, giving $\langle 19, 57, 23, 12, 70, 6 \rangle$.
5. $i = 4$: $A[4] = A[2] \cdot A[4] = 57 \times 12 = 684$, giving $\langle 19, 57, 23, 684, 70, 6 \rangle$.
6. $i = 5$: $A[5] = A[3] + 4 = 27$, giving $\langle 19, 57, 23, 684, 27, 6 \rangle$.
7. $i = 6$: $A[6] = A[3] \cdot A[6] = 23 \times 6 = 138$. **Final array: $\langle 19, 57, 23, 684, 27, 138 \rangle$.**
8. The trap: each step uses values already changed earlier in the loop (the new $A[1]$, $A[2]$, $A[3]$), not the input values.

### Check it by computer
```python
A = [None, 20, 3, 9, 12, 70, 6]   # index 0 unused
n = 6
for i in range(1, n + 1):
    if i % 2 == 0:   A[i] = A[i // 2] * A[i]
    elif i * i > n:  A[i] = A[i - 2] + 4
    else:            A[i] = A[i] - 1
    print(i, A[1:])
```

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2023-solutions.pdf)

## B15 | long | Combinatorics · covering a grid with cameras | - | part=B
A city has $n$ east–west streets $y = j$ and $n$ north–south avenues $x = i$, for $i, j = 1, \dots, n$. A junction is a pair $(i, j)$ where avenue $i$ meets street $j$. A camera placed at junction $(i, j)$ watches the whole of avenue $i$ and the whole of street $j$. (a) How many junctions are there? (b) What is the smallest number of cameras that watch every street and every avenue? Justify both answers.

### Method 1: Shortcut, one camera covers one street and one avenue
1. (a) Each of the $n$ avenues meets each of the $n$ streets once: $n \times n = n^2$ junctions.
2. (b) Lower bound: a camera watches only one avenue, so covering all $n$ avenues needs at least $n$ cameras.
3. Upper bound: cameras at the diagonal junctions $(1, 1), (2, 2), \dots, (n, n)$ watch avenue $i$ and street $i$ for every $i$, so $n$ cameras are enough.
4. **Answer: (a) $n^2$ junctions; (b) $n$ cameras.**

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Rook's graph](https://en.wikipedia.org/wiki/Rook%27s_graph)

## B16 | num | Calculus · maximum on a circle | 1 | part=B
Find the largest value of $xy$ for real $x, y$ with $x^2 + y^2 = 2$.

### Method 1: Shortcut, AM–GM on the squares
1. $0 \le (x - y)^2 = x^2 + y^2 - 2xy = 2 - 2xy$, so $xy \le 1$.
2. Equality needs $x = y$, and then $2x^2 = 2$: $x = y = 1$ (or $x = y = -1$) gives $xy = 1$. **Answer: 1.**

### Method 2: Parametrise the circle
1. Put $x = \sqrt2 \cos\theta$, $y = \sqrt2 \sin\theta$. Then $xy = 2\sin\theta\cos\theta = \sin 2\theta$, whose largest value is 1, at $\theta = 45^\circ$.

### Check it by computer
```python
import numpy as np
t = np.linspace(0, 2 * np.pi, 100001)
print(round((2 * np.cos(t) * np.sin(t)).max(), 6))  # 1.0
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Inequality of arithmetic and geometric means](https://en.wikipedia.org/wiki/AM%E2%80%93GM_inequality)

## B17 | long | Logical reasoning · truth-tellers and liars | - | part=B
On an island every lawyer is either honest (always tells the truth) or dishonest (always lies). (a) Can a lawyer there say "I am dishonest"? Explain. (b) A judge asks lawyer A, "Are you honest?" Before A answers, lawyer B says: "A will say yes. But then he'll be lying." Which of A and B is honest and which is dishonest? Explain, treating each of B's two sentences as a statement that must be true if B is honest and false if B is dishonest.

### Method 1: Shortcut, everyone answers "yes" to "Are you honest?"
1. (a) An honest lawyer saying "I am dishonest" would be telling a lie; a dishonest one saying it would be telling the truth. Neither can happen, so **no lawyer can say it**.
2. By the same reasoning, every lawyer, honest or not, answers "yes" to "Are you honest?". So B's first sentence, "A will say yes", is certainly true.
3. A true sentence from B means B is not a liar: **B is honest**.
4. Then B's second sentence is true too: A's "yes" is a lie, so **A is dishonest**.
5. Check the other case: if A were honest, A's "yes" would be true, so B's second sentence would be false while the first is true. B would have told one truth and one lie, which no lawyer on the island does. **Answer: (a) No; (b) A is dishonest and B is honest.**

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Knights and Knaves](https://en.wikipedia.org/wiki/Knights_and_Knaves)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2023-solutions.pdf)

## B18 | long | Probability · expected counts and joint probability | - | part=B
A restaurant finds that 20% of its customers order a vegetarian burger, and that customers who order a burger are twice as likely to take a side of fries as a side of salad. (a) With 200 customers a day, how many vegetarian burgers should it expect to sell in a week? (b) If 30% of customers order a burger and 30% of those order a side of salad, what is the probability that a customer orders a burger with a side of fries?

### Method 1: Shortcut, expected count is number times probability
1. (a) Per day: $200 \times 0.2 = 40$ vegetarian burgers. Over 7 days: $40 \times 7 = 280$.
2. (b) Among burger buyers, salad has probability 0.3, and fries is twice as likely: 0.6.
3. $P(\text{burger and fries}) = P(\text{burger}) \times P(\text{fries} \mid \text{burger}) = 0.3 \times 0.6 = 0.18$.
4. **Answer: (a) 280 in a week (40 a day); (b) 0.18.**
5. The trap in (b): $0.3 \times 0.3 = 0.09$ is the chance of a burger with salad, not fries.

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Expected value](https://en.wikipedia.org/wiki/Expected_value)

## B19 | long | Data interpretation · profit from fixed and variable costs | - | part=B
A chain considers three sites for a new branch. Fixed opening costs are Rs 50,00,000 at A, Rs 70,00,000 at B and Rs 65,00,000 at C. At every site each customer brings Rs 150 of revenue and costs Rs 85. Expected first-year customers: 1,00,000 at A, 1,50,000 at B and 1,30,000 at C. Which site is expected to be most profitable in the first year, and what is its expected profit?

### Method 1: Shortcut, margin per customer times customers, minus fixed cost
1. Each customer leaves a margin of $150 - 85 = $ Rs 65.
2. A: $1{,}00{,}000 \times 65 = $ Rs 65,00,000, minus Rs 50,00,000: profit Rs 15,00,000.
3. B: $1{,}50{,}000 \times 65 = $ Rs 97,50,000, minus Rs 70,00,000: profit Rs 27,50,000.
4. C: $1{,}30{,}000 \times 65 = $ Rs 84,50,000, minus Rs 65,00,000: profit Rs 19,50,000.
5. **Answer: site B, with expected profit Rs 27,50,000.** The cheapest site A is the least profitable, because its smaller crowd does not make up for the saving.

### Check it by computer
```python
sites = {"A": (50_00_000, 1_00_000), "B": (70_00_000, 1_50_000), "C": (65_00_000, 1_30_000)}
profit = {s: n * (150 - 85) - f for s, (f, n) in sites.items()}
print(profit, max(profit, key=profit.get))  # B 2750000
```

### Sources
- [Lesson: Data interpretation](/lessons/data-interpretation)
- [Break-even (economics)](https://en.wikipedia.org/wiki/Break-even_(economics))

## B20 | num | Algebra · integer equations from counting routes | 21 | part=B
Towns A, B and C are joined by roads, at least one road for each pair. A trip between two towns uses either a direct road or goes through the third town (a road to it, then a road on). In all there are 33 ways to go from A to B (counting those through C) and 23 ways from B to C (counting those through A). How many ways are there from A to C, counting those through B?

### Method 1: Shortcut, set up two equations and use factor pairs
1. Let $x, y, z$ be the numbers of direct roads A–B, B–C and A–C. Then $x + yz = 33$ and $y + xz = 23$; we want $z + xy$.
2. Subtract: $(x - y) - z(x - y) = 10$, so $(x - y)(1 - z) = 10$, that is $(y - x)(z - 1) = 10$.
3. Add: $(x + y)(1 + z) = 56$. So $z - 1$ divides 10 and $z + 1$ divides 56: $z - 1 \in \{1, 2, 5, 10\}$ gives $z \in \{2, 3, 6, 11\}$, and of these only $z = 3$ and $z = 6$ have $z + 1$ dividing 56.
4. $z = 3$: $y - x = 5$, $x + y = 14$, not integers. $z = 6$: $y - x = 2$, $x + y = 8$, so $x = 3$, $y = 5$. Check: $3 + 30 = 33$ and $5 + 18 = 23$.
5. Ways from A to C: $z + xy = 6 + 15 = 21$. **Answer: 21.**

### Check it by computer
```python
sols = [(x, y, z) for x in range(1, 34) for y in range(1, 34) for z in range(1, 34)
        if x + y * z == 33 and y + x * z == 23]
print(sols, [z + x * y for x, y, z in sols])  # [(3, 5, 6)] [21]
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Rule of product](https://en.wikipedia.org/wiki/Rule_of_product)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2023-solutions.pdf)
