---
id: cmi-2025-mscds
exam: cmi
year: 2025
subject: Data Science (M.Sc.)
title: CMI 2025, M.Sc. Data Science entrance
paper: https://www.cmi.ac.in/admissions/sample-qp/mscds2025.pdf
source: official
status: verified
key: Checked against CMI's own solutions (https://www.cmi.ac.in/admissions/sample-qp/mscds2025-solutions.pdf); every Part A answer and every final result in Part B agrees with them.
marking: Part A has 20 multiple-choice questions; each may have one or more right options, and a question scores only if you mark all the right ones and no wrong one (no partial credit). Part A is a screening test. Part B has 20 short-answer questions, each answered with a short explanation, and is graded only if you clear the Part A cut-off. The paper does not print marks per question or the time allowed.
notes: Questions are restated in our own words; open the official paper for the exact wording and the two charts of the Part B data case. Part A questions 18 to 20 (three runs of one short program) are left out, because CMI's solutions say the program has a typo that reads a non-existent array cell, and those three questions were not counted. Our text copy of the paper does not show the two charts of the data case (B18 to B20), so the chart values quoted there are the ones CMI's solutions read off them. The Part B answers here are model solutions written by us; CMI's own solutions are linked above.
---

## A1 | msq | Combinatorics · one-to-one and onto functions | c;d | part=A
Let $X = \{1, 2, 3\}$ and $Y = \{a, b, c, d\}$. Which statements about functions from $X$ to $Y$ are true?
- There are 34 one-to-one functions.
- There are as many one-to-one functions as onto functions.
- There are strictly fewer onto functions than one-to-one functions.
- There are 24 one-to-one functions.

### Method 1: Shortcut, count choices in order, and notice onto is impossible
1. A one-to-one function sends 1, 2, 3 to different letters: $4 \times 3 \times 2 = 24$ ways. So (d) is true and (a) is false.
2. An onto function must hit all 4 letters, but only 3 elements are being sent, so at most 3 letters are hit. There are 0 onto functions.
3. So onto functions (0) are strictly fewer than one-to-one functions (24): (c) is true, (b) is false. **Answer (c) and (d).**

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Bijection, injection and surjection](https://en.wikipedia.org/wiki/Bijection,_injection_and_surjection)

## A2 | msq | Programming · tracing nested loops | a;c;d | part=A
A function `foo(A, n)` takes an integer array `A` (indexed from 0) and its length `n`. It sets `count = 0`; then for `i` from 0 to `n-1`, and for `j` from `i+1` to `n-1`, it adds 1 to `count` whenever `A[i] > 2*A[j]`; finally it returns `count`. Which statements are correct?
- `foo(A, n)` counts the index pairs $(i, j)$ with $i < j$ and $A[i] > 2A[j]$.
- For `A = [1, -4, 3, -5, -2]`, `n = 5`, it returns 7.
- For `A = [1, 2, 3, 4, 5]`, `n = 5`, it returns 0.
- For `A = [10, 5, 1]`, `n = 3`, it returns 2.

### Method 1: Shortcut, read the loops, then count pairs by hand
1. The inner loop starts at `i+1`, so every pair with $i < j$ is visited once, and the test is exactly $A[i] > 2A[j]$. (a) is correct.
2. For `[1, -4, 3, -5, -2]`: from 1, the later values with $2A[j] < 1$ are $-4, -5, -2$ (3 pairs); from $-4$: only $-5$ ($-4 > -10$), while $-4 > -4$ fails (1 pair); from 3: $-5, -2$ (2 pairs); from $-5$: $-5 > -4$ fails (0). Total 6, not 7, so (b) is wrong.
3. For `[1, 2, 3, 4, 5]` every later value is larger, so $2A[j] > A[i]$ always: 0. (c) is correct.
4. For `[10, 5, 1]`: $10 > 10$ fails, $10 > 2$ and $5 > 2$ hold: 2. (d) is correct. **Answer (a), (c) and (d).**
5. The trap in (b) is the pair $(-4, -2)$: $2 \times (-2) = -4$, and $-4 > -4$ is false.

### Check it by computer
```python
def foo(A):
    return sum(A[i] > 2 * A[j] for i in range(len(A)) for j in range(i + 1, len(A)))
print(foo([1, -4, 3, -5, -2]), foo([1, 2, 3, 4, 5]), foo([10, 5, 1]))  # 6 0 2
```

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2025-solutions.pdf)

## A3 | mcq | Functions · domain of a logarithm | c | part=A
What is the domain of the real function $f(x) = \log_2(x^2 - 5x + 6)$?
- $(-\infty, 2)$
- $(3, \infty)$
- $(-\infty, 2) \cup (3, \infty)$
- $(-\infty, \infty)$

### Method 1: Shortcut, the inside of a log must be positive
1. We need $x^2 - 5x + 6 = (x-2)(x-3) > 0$.
2. A product of two factors is positive when both have the same sign: $x < 2$ or $x > 3$. **Answer (c).**
3. (a) and (b) each miss half of the domain; (d) includes $[2, 3]$, where the inside is zero or negative (for example $x = 2.5$ gives $-0.25$).

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Logarithm](https://en.wikipedia.org/wiki/Logarithm)

## A4 | msq | Linear algebra · matrices equal to their own inverse | c;d | part=A
Let $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ be a real matrix with $A^{-1} = A$. Which statements are always true?
- $a + d = 0$
- $ad - bc = 1$
- $ad - bc \ne 0$
- $a^2 + 2bc + d^2 = 2$

### Method 1: Shortcut, $A^{-1} = A$ means $A^2 = I$; test with $I$ and a swap matrix
1. $A$ has an inverse, so $\det A = ad - bc \ne 0$. (c) is always true.
2. $A = I$ satisfies $A^{-1} = A$ but has $a + d = 2$, so (a) is not always true.
3. $A = \begin{pmatrix}0&1\\1&0\end{pmatrix}$ satisfies $A^2 = I$ but has determinant $-1$, so (b) is not always true.
4. The diagonal of $A^2 = I$ gives $a^2 + bc = 1$ and $bc + d^2 = 1$. Adding them: $a^2 + 2bc + d^2 = 2$. (d) is always true. **Answer (c) and (d).**

### Check it by computer
```python
import sympy as sp
a, b, c, d = sp.symbols('a b c d')
A = sp.Matrix([[a, b], [c, d]])
print((A * A)[0, 0] + (A * A)[1, 1])     # a**2 + 2*b*c + d**2
print(sp.Matrix([[0, 1], [1, 0]]).det())  # -1
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Involutory matrix](https://en.wikipedia.org/wiki/Involutory_matrix)

## A5 | mcq | Number theory · quadratic congruence mod 7 | b | part=A
Let $A = \{ n \in \mathbb{Z} : 7 \text{ divides } n^2 + 10n + 21 \}$. Which description of $A$ is correct?
- $A = \{n : n \equiv 0 \pmod 7\}$
- $A = \{n : n \equiv 0 \text{ or } n \equiv 4 \pmod 7\}$
- $A = \{n : n \equiv 1 \text{ or } n \equiv 5 \pmod 7\}$
- $A = \{n : n \equiv 2 \text{ or } n \equiv 6 \pmod 7\}$

### Method 1: Shortcut, factor and use that 7 is prime
1. $n^2 + 10n + 21 = (n+3)(n+7)$, and $n + 7 \equiv n \pmod 7$.
2. Since 7 is prime, it divides $(n+3)\,n$ only if it divides $n$ or $n+3$: $n \equiv 0$ or $n \equiv -3 \equiv 4 \pmod 7$. **Answer (b).**
3. (a) misses $n = 4$ (where $16 + 40 + 21 = 77 = 7 \times 11$); (c) and (d) contain values like $n = 1$, giving $32$, not a multiple of 7.

### Check it by computer
```python
print(sorted({n % 7 for n in range(-50, 50) if (n*n + 10*n + 21) % 7 == 0}))  # [0, 4]
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Modular arithmetic](https://en.wikipedia.org/wiki/Modular_arithmetic)

## A6 | msq | Inequalities · cyclic sums on [0, 1] | a;c | part=A
Let $n \ge 3$ and let $x_1, \dots, x_n$ be real numbers in $[0, 1]$. Put $A = x_1 + x_2 + \dots + x_n$ and $B = x_1x_2 + x_2x_3 + \dots + x_{n-1}x_n + x_nx_1$. Which statements are true?
- $A \ge B$ always.
- For some values $B > A$, and for some values $A > B$.
- $A = B$ has only finitely many solutions.
- $A = B$ has infinitely many solutions.

### Method 1: Shortcut, compare term by term
1. Since $x_{i+1} \le 1$ and $x_i \ge 0$, each product satisfies $x_i x_{i+1} \le x_i$ (indices wrap round, so $x_{n+1} = x_1$). Adding the $n$ inequalities gives $B \le A$. (a) is true, and $B > A$ never happens, so (b) is false.
2. $A - B = \sum_i x_i(1 - x_{i+1})$ is a sum of non-negative terms, so $A = B$ forces $x_i(1 - x_{i+1}) = 0$ for every $i$: each $x_i$ is 0, or the next one is 1.
3. If some $x_i > 0$, then $x_{i+1} = 1 > 0$, so $x_{i+2} = 1$, and so on all the way round the cycle: every variable, including $x_i$, equals 1.
4. So the only solutions are all zeros and all ones: two solutions, finitely many. (c) is true, (d) false. **Answer (a) and (c).**
5. The tempting (d) comes from thinking one free variable can slide; step 3 shows the cycle pins it down.

### Check it by computer
```python
import itertools, numpy as np
rng = np.random.default_rng(0)
for n in (3, 4, 5):
    X = rng.random((100000, n))
    A, B = X.sum(1), (X * np.roll(X, -1, 1)).sum(1)
    grid = [v for v in itertools.product([0, 0.5, 1], repeat=n)
            if abs(sum(v) - sum(v[i] * v[(i + 1) % n] for i in range(n))) < 1e-12]
    print(n, bool((A >= B).all()), grid)   # only all-0 and all-1 on the grid
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2025-solutions.pdf)

## A7 | msq | Linear algebra · relabelling rows and columns together | a;c | part=A
Let $B = (b_{ij})$ be an $n \times n$ matrix, let $p$ be a bijection of $\{1, \dots, n\}$, and define $A = (a_{ij})$ by $a_{ij} = b_{p(i)\,p(j)}$. Which statements hold for every $B$ and $p$?
- $A$ is invertible if and only if $B$ is invertible.
- For any $x, y \in \mathbb{R}^n$, $Ax = y$ has a solution if and only if $Bx = y$ has a solution.
- $A$ and $B$ have the same trace.
- $A$ and $B$ have the same eigenvectors.

### Method 1: Shortcut, $A = P^{\mathsf T} B P$ for a permutation matrix $P$
1. Relabelling rows and columns by the same $p$ is $A = P^{\mathsf T} B P$, where $P$ is the permutation matrix of $p$ and $P^{\mathsf T} = P^{-1}$. So $A$ and $B$ are similar.
2. Similar matrices have the same determinant (so (a) holds) and the same trace. The trace is also clear directly: the diagonal entries $b_{p(i)p(i)}$ are just the old diagonal in a new order. (c) holds.
3. (b) fails because $y$ is not relabelled. Take $B = \begin{pmatrix}1&0\\0&0\end{pmatrix}$ and $p$ the swap, so $A = \begin{pmatrix}0&0\\0&1\end{pmatrix}$. With $y = (1, 0)$, $Bx = y$ has a solution but $Ax = y$ does not.
4. (d) fails for the same pair: $(1, 0)$ is an eigenvector of $B$ with eigenvalue 1, but $A(1,0) = 0$, eigenvalue 0. Eigenvectors are permuted, not kept. **Answer (a) and (c).**

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(3)
B = rng.normal(size=(5, 5)); p = rng.permutation(5)
A = B[np.ix_(p, p)]
print(np.isclose(np.trace(A), np.trace(B)), np.isclose(np.linalg.det(A), np.linalg.det(B)))  # True True
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Permutation matrix](https://en.wikipedia.org/wiki/Permutation_matrix)

## A8 | mcq | Calculus · local and global extrema of a cubic | b | part=A
Let $f(x) = x^3 - 3x$ for real $x$. Which statement is true?
- $f$ has a local maximum at $x = -\sqrt3$.
- $f$ has a local maximum at $x = -1$.
- $f$ has a local minimum at $x = \sqrt3$.
- $f$ has a global minimum at $x = 1$.

### Method 1: Shortcut, critical points from $f'$, type from $f''$
1. $f'(x) = 3x^2 - 3 = 0$ only at $x = \pm 1$. So $\pm\sqrt3$ (the zeros of $f$ itself, not of $f'$) are not extrema: (a) and (c) are false.
2. $f''(x) = 6x$: $f''(-1) = -6 < 0$, a local maximum; $f''(1) = 6 > 0$, a local minimum. (b) is true.
3. $f(x) \to -\infty$ as $x \to -\infty$, so the local minimum at 1 (value $-2$) is not global: for example $f(-3) = -18$. (d) is false. **Answer (b).**

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Maximum and minimum](https://en.wikipedia.org/wiki/Maximum_and_minimum)

## A9 | msq | Discrete mathematics · properties of relations | b;d | part=A
A relation $R$ on a set $S$ is antisymmetric if $xRy$ and $yRx$ together force $x = y$. The union of two relations relates $x, y$ when either relates them; the intersection, when both do. Which statements are true?
- No relation can be both symmetric and antisymmetric.
- A relation can be both transitive and antisymmetric.
- The union of two equivalence relations is always an equivalence relation.
- The intersection of two equivalence relations is always an equivalence relation.

### Method 1: Shortcut, one example or counterexample each
1. (a) is false: equality ($xRy$ only when $x = y$) is symmetric and antisymmetric. So is the empty relation.
2. (b) is true: $\le$ on the integers is transitive and antisymmetric.
3. (c) is false: on $\{1, 2, 3\}$, let $R_1$ join 1 and 2, and $R_2$ join 2 and 3 (plus all $xRx$). The union has $1 \sim 2$ and $2 \sim 3$ but not $1 \sim 3$, so it is not transitive.
4. (d) is true: reflexive, symmetric and transitive each survive when both relations hold at once. **Answer (b) and (d).**

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Equivalence relation](https://en.wikipedia.org/wiki/Equivalence_relation)

## A10 | mcq | Combinatorics · stars and bars | b | part=A
In how many ways can 10 identical chocolate bars be shared among 5 children so that every child gets at least one bar?
- 50
- 126
- 252
- 3125

### Method 1: Shortcut, give one bar each, then stars and bars
1. Hand one bar to each child first. That leaves 5 bars to share with no restriction.
2. Sharing 5 identical bars among 5 children is choosing where to put 4 dividers among $5 + 4 = 9$ slots: $\binom94 = 126$. **Answer (b).**
3. 252 is $\binom{10}{5}$, a wrong stars-and-bars count; 3125 is $5^5$, which treats bars as different; 50 has no counting meaning here.

### Method 2: Dividers in the gaps
1. Line up the 10 bars; there are 9 gaps between them.
2. Choosing 4 of the gaps for dividers splits the line into 5 non-empty groups: $\binom94 = 126$.

### Check it by computer
```python
from itertools import product
print(sum(1 for t in product(range(1, 11), repeat=5) if sum(t) == 10))  # 126
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Stars and bars](https://en.wikipedia.org/wiki/Stars_and_bars_(combinatorics))

## A11 | mcq | Logic · negation of an implication | d | part=A
Which of these is logically equivalent to the negation of "$P$ implies $Q$"?
- (not $P$) or $Q$
- (not $P$) and $Q$
- $Q$ implies $P$
- $P$ and (not $Q$)

### Method 1: Shortcut, an implication fails only when the premise holds and the conclusion fails
1. "$P \Rightarrow Q$" is false in exactly one row of the truth table: $P$ true, $Q$ false.
2. That row is described by "$P$ and not $Q$". **Answer (d).**
3. (a) is the implication itself, not its negation; (b) is true when $P$ is false, where the negation is false; (c) is the converse, which is a different statement.

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Material conditional](https://en.wikipedia.org/wiki/Material_conditional)

## A12 | mcq | Calculus · tangent line | c | part=A
A tangent is drawn to $y = \sqrt x$ at the point with $x = 4$. Where does it cross the $x$-axis?
- $x = 4$
- $x = -2$
- $x = -4$
- $x = 2$

### Method 1: Shortcut, point and slope
1. The point is $(4, 2)$, and the slope is $\frac{1}{2\sqrt x} = \frac14$ there.
2. The tangent is $y - 2 = \frac14(x - 4)$. Setting $y = 0$ gives $x - 4 = -8$, so $x = -4$. **Answer (c).**
3. A quick check: from the point, the line must drop 2 units, which at slope $\frac14$ takes 8 units to the left of $x = 4$. Option (b) comes from using the slope $\frac12$.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Tangent](https://en.wikipedia.org/wiki/Tangent)

## A13 | msq | Linear algebra · determinants under column operations | a;d | part=A
Let $n \ge 4$ and let $A$ be an $n \times n$ real matrix with $\det A = 5$. Make $B$ from $A$ in three steps: multiply every entry by 2; then add 3 times column 2 to column 3; then swap columns 1 and 4. Which statements are true?
- 10 divides $\det B$.
- $\det B = -5$.
- 100 divides $\det B$.
- $\det B = -2^n \cdot 5$.

### Method 1: Shortcut, track each step's effect on the determinant
1. Multiplying every entry by 2 multiplies each of the $n$ columns by 2: the determinant becomes $2^n \cdot 5$.
2. Adding a multiple of one column to another leaves it unchanged.
3. Swapping two columns flips the sign: $\det B = -2^n \cdot 5$. (d) is true and (b) is false.
4. $2^n \cdot 5$ is a multiple of 10 since $n \ge 1$, so (a) is true. It has only one factor of 5, while $100 = 4 \cdot 25$ needs two, so (c) is false. **Answer (a) and (d).**
5. The trap is (b): forgetting that scaling the whole matrix scales the determinant by $2^n$, not by 2.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(7)
for n in (4, 5, 6):
    A = rng.normal(size=(n, n)); A[:, 0] *= 5 / np.linalg.det(A)   # now det A = 5
    B = 2 * A; B[:, 2] += 3 * B[:, 1]; B[:, [0, 3]] = B[:, [3, 0]]
    print(n, round(np.linalg.det(B), 6), -2**n * 5)
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Determinant](https://en.wikipedia.org/wiki/Determinant)

## A14 | mcq | Algebra · logarithms and Pythagorean triples | d | part=A note="CMI also accepted (a) Undefined, because for triples such as 3, 4, 5 the base z - y equals 1; choosing (a), (d) or both got full marks."
Let $x, y, z$ be positive numbers with $x^2 + y^2 = z^2$. Find the value of
$$\frac{\log_{y+z} x + \log_{z-y} x}{\log_{y+z} x \cdot \log_{z-y} x}.$$
- Undefined
- $1/2$
- $1/4$
- $2$

### Method 1: Shortcut, split the fraction and flip each log
1. Dividing through, the expression is $\frac{1}{\log_{z-y} x} + \frac{1}{\log_{y+z} x}$.
2. $\frac{1}{\log_b x} = \log_x b$, so this is $\log_x(z - y) + \log_x(z + y) = \log_x(z^2 - y^2)$.
3. $z^2 - y^2 = x^2$, so the value is $\log_x x^2 = 2$. **Answer (d).**
4. Caveat: the expression has no meaning when a base is 1, for example $x = 3, y = 4, z = 5$ makes $z - y = 1$, or when $x = 1$. That is why CMI also accepted "Undefined".

### Check it by computer
```python
import math
for x, y in [(2.0, 3.0), (5.0, 1.5), (0.7, 2.2)]:
    z = math.hypot(x, y)
    u, v = math.log(x, y + z), math.log(x, z - y)
    print(round((u + v) / (u * v), 10))   # 2.0 each time
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Logarithm: change of base](https://en.wikipedia.org/wiki/Logarithm#Change_of_base)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2025-solutions.pdf)

## A15 | msq | Probability · binomial model of a game | b;c;d | part=A
In a casino game a player guesses the outcomes of two tosses of a fair coin and wins if at least one of the two guesses is right. Each play costs Rs 80, and a winner receives Rs 100 (nothing otherwise). Which statements are correct?
- Exactly three players play in the first 10 minutes of a day. The probability that the owner makes a profit in those 10 minutes is $1/4$.
- One player plays three times. The probability of winning exactly two of the three is $27/64$.
- Three friends play once each. The probability that all three win is $27/64$.
- If 1200 people play in a day, the owner's expected profit for the day is Rs 6,000.

### Method 1: Shortcut, a win has probability 3/4, then count
1. Losing means both guesses are wrong: $\frac12 \cdot \frac12 = \frac14$. So $P(\text{win}) = \frac34$.
2. (b): exactly two wins out of three is $\binom32\left(\frac34\right)^2\frac14 = \frac{27}{64}$. Correct.
3. (c): all three win with probability $\left(\frac34\right)^3 = \frac{27}{64}$. Correct.
4. (d): per play the owner expects $80 - 100 \cdot \frac34 = $ Rs 5, so 1200 plays give Rs 6,000. Correct.
5. (a): with $W$ winners among 3, the owner's profit is $240 - 100W$, positive when $W \le 2$. That has probability $1 - \frac{27}{64} = \frac{37}{64}$, not $\frac14$. Wrong. **Answer (b), (c) and (d).**

### Check it by computer
```python
from fractions import Fraction as F
from math import comb
p = F(3, 4)
print(comb(3, 2) * p**2 * (1 - p), p**3, 1200 * (80 - 100 * p), 1 - p**3)  # 27/64 27/64 6000 37/64
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Binomial distribution](https://en.wikipedia.org/wiki/Binomial_distribution)

## A16 | mcq | Programming · counting in a loop | a | part=A
A function `fizzbuzz(n)` sets `count = 0`; for `i` from 0 to `n-1`, it adds 1 to `count` when `i % 3 == 0` and `i % 5 != 0`; then it returns `count`. What does `fizzbuzz(100)` return?
- 27
- 33
- 45
- 60

### Method 1: Shortcut, multiples of 3 minus multiples of 15, counting 0
1. `i` runs over $0, 1, \dots, 99$. The multiples of 3 there are $0, 3, \dots, 99$: 34 numbers (0 counts).
2. Those that are also multiples of 5 are the multiples of 15: $0, 15, \dots, 90$, 7 numbers.
3. $34 - 7 = 27$. **Answer (a).**
4. 33 is the count of multiples of 3 from 1 to 99, forgetting both that 0 is included and that multiples of 15 are excluded.

### Check it by computer
```python
print(sum(1 for i in range(100) if i % 3 == 0 and i % 5 != 0))  # 27
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [Fizz buzz](https://en.wikipedia.org/wiki/Fizz_buzz)

## A17 | mcq | Logical reasoning · knights and knaves | c | part=A
On an island, knights always tell the truth and knaves always lie. Alpha says, "At least one of us two is a knave." Beta says, "We are both knaves." What are they?
- Both are knights.
- Both are knaves.
- Alpha is a knight and Beta is a knave.
- Alpha is a knave and Beta is a knight.

### Method 1: Shortcut, test whether Alpha can be a knave
1. If Alpha were a knave, Alpha's statement would be false, so neither would be a knave: Alpha would be a knight. Contradiction. So Alpha is a knight.
2. Alpha's statement is then true: at least one is a knave, and it must be Beta.
3. Check Beta: "we are both knaves" is false (Alpha is a knight), as a knave's statement should be. **Answer (c).**
4. (a) makes Alpha's statement false, (b) and (d) make Alpha a knave, which step 1 rules out.

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)
- [Knights and Knaves](https://en.wikipedia.org/wiki/Knights_and_Knaves)

## B1 | num | Arithmetic · consecutive integers | 505 | part=B
Five consecutive positive integers are written on a board and one of them is rubbed out. The remaining four add up to 2025. Which number was rubbed out? Explain briefly.

### Method 1: Shortcut, the four survivors sit close to a quarter of 2025
1. Write the numbers as $m, m+1, m+2, m+3, m+4$; their total is $5m + 10$. If $m + k$ is erased ($0 \le k \le 4$), the rest add to $4m + 10 - k = 2025$.
2. So $4m = 2015 + k$. Among $2015, \dots, 2019$ only $2016$ is a multiple of 4, so $k = 1$ and $m = 504$.
3. The numbers are 504 to 508 (total 2530), and $2530 - 2025 = 505$. **Answer: 505.**

### Method 2: Measure from the middle number
1. Let $c$ be the middle number, so the five add to $5c$. The erased number is $c + t$ with $t \in \{-2, -1, 0, 1, 2\}$, and $2025 = 5c - (c + t) = 4c - t$.
2. $2025$ leaves remainder 1 on division by 4, so $-t \equiv 1 \pmod 4$, which among $-2, \dots, 2$ means $t = -1$.
3. Then $4c = 2024$, $c = 506$, and the erased number is $506 - 1 = 505$.

### Check it by computer
```python
for m in range(1, 1000):
    for e in range(m, m + 5):
        if 5 * m + 10 - e == 2025:
            print(m, e)   # 504 505
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2025-solutions.pdf)

## B2 | long | Calculus · maximising revenue | - | part=B
A toy company sells 1,000 toys a month at Rs 500 each. Every Rs 10 cut in price raises monthly sales by 100 toys, and the cut applies to every toy sold. The cut is a whole number of rupees. (a) What price cut maximises monthly revenue? (b) What is the maximum monthly revenue?

### Method 1: Shortcut, a downward parabola peaks midway between its roots
1. A cut of Rs $d$ sells $1000 + 10d$ toys at Rs $500 - d$, so revenue is $R(d) = (500 - d)(1000 + 10d) = 10(500 - d)(100 + d)$.
2. This parabola opens downward and is zero at $d = 500$ and $d = -100$, so it peaks halfway, at $d = 200$ (a whole number, as required).
3. **(a) Cut the price by Rs 200, to Rs 300.** **(b) Revenue is $300 \times 3000 = $ Rs 9,00,000 a month.**

### Method 2: Derivative
1. $R(d) = 10(50000 + 400d - d^2)$, so $R'(d) = 10(400 - 2d)$, which is zero at $d = 200$.
2. $R''(d) = -20 < 0$, a maximum. $R(200) = 10 \cdot 300 \cdot 300 = 900000$.

### Check it by computer
```python
best = max(range(0, 501), key=lambda d: (500 - d) * (1000 + 10 * d))
print(best, (500 - best) * (1000 + 10 * best))   # 200 900000
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2025-solutions.pdf)

## B3 | long | Probability · balls in bins | - | part=B
Fifteen balls are dropped one by one, independently, into 15 numbered bins, each ball equally likely to land in any bin. (a) Given that the first 4 balls landed in different bins, what is the probability that the first 5 did? (b) Given that the first 13 balls landed in different bins, what are the possible values of the expected number of balls in bin 1?

### Method 1: Shortcut, only the new balls are random
1. (a) Once the first 4 are in 4 different bins, the 5th keeps them all different if it avoids those 4 bins: probability $\frac{11}{15}$. **Answer (a): 11/15.**
2. (b) After the first 13 balls (all in different bins), bin 1 holds either 0 or 1 of them. The last two balls each land in bin 1 with probability $\frac1{15}$, adding $\frac{2}{15}$ on average.
3. If bin 1 is empty after 13 balls, its expected count is $0 + \frac{2}{15} = \frac{2}{15}$. If it already has one ball, it is $1 + \frac{2}{15} = \frac{17}{15}$. **Answer (b): $\frac{2}{15}$ or $\frac{17}{15}$.**

### Method 2: The full distribution, as CMI writes it
1. With bin 1 empty: it ends with 1 ball with probability $2 \cdot \frac1{15}\cdot\frac{14}{15} = \frac{28}{225}$ and 2 balls with probability $\frac1{225}$, so the mean is $\frac{28 + 2}{225} = \frac{30}{225} = \frac2{15}$.
2. With one ball already: counts 1, 2, 3 with probabilities $\frac{196}{225}, \frac{28}{225}, \frac1{225}$, mean $\frac{196 + 56 + 3}{225} = \frac{255}{225} = \frac{17}{15}$.
3. Averaging over the two cases (bin 1 is hit by the first 13 with probability $\frac{13}{15}$) gives $\frac{13}{15}\cdot\frac{17}{15} + \frac{2}{15}\cdot\frac{2}{15} = 1$, as symmetry between the 15 bins demands.

### Check it by computer
```python
from fractions import Fraction as F
q = F(1, 15)
empty = 2 * q * (1 - q) * 1 + q * q * 2
one = 1 + 2 * q
print(F(11, 15), empty, one, F(13, 15) * one + F(2, 15) * empty)  # 11/15 2/15 17/15 1
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2025-solutions.pdf)

## B4 | long | Probability · drawing without replacement | - | part=B
A bag holds 18 chocolates: 7 green, 6 blue and 5 red. They are taken out one at a time without replacement. (a) What is the probability that the first and third chocolates are both green? (b) What is the probability that after twelve have been taken out, the six left in the bag are all of one colour?

### Method 1: Shortcut, positions are exchangeable
1. (a) Any two positions behave like the first two: $P = \frac{7}{18}\cdot\frac{6}{17} = \frac{42}{306} = \frac{7}{51}$. **Answer (a): 7/51.**
2. (b) The last six form a random 6-element subset of the 18. It is one colour only if it is 6 of the 7 greens ($\binom76 = 7$ ways) or all 6 blues (1 way); there are only 5 reds.
3. So $P = \frac{7 + 1}{\binom{18}{6}} = \frac{8}{18564} = \frac{2}{4641} \approx 0.00043$. **Answer (b): 2/4641.**

### Method 2: Count colour sequences, as CMI does
1. (a) Condition on the second chocolate: $\frac7{18}\cdot\frac6{17}\cdot\frac5{16} + \frac7{18}\cdot\frac{11}{17}\cdot\frac6{16} = \frac{210 + 462}{4896} = \frac{7}{51}$.
2. (b) There are $N = \frac{18!}{7!\,6!\,5!}$ colour sequences. Six blues last: the first twelve are 7 green and 5 red, $x = \frac{12!}{7!\,5!} = 792$ ways. Six greens last: the first twelve are 1 green, 6 blue, 5 red, $y = \frac{12!}{1!\,6!\,5!} = 5544$ ways.
3. $\frac{x + y}{N} = \frac{6336}{14702688} = \frac{2}{4641}$, the same.

### Check it by computer
```python
from fractions import Fraction as F
from math import comb, factorial as f
print(F(7, 18) * F(6, 17), F(comb(7, 6) + 1, comb(18, 6)),
      F(f(12)//(f(7)*f(5)) + f(12)//(f(6)*f(5)), f(18)//(f(7)*f(6)*f(5))))  # 7/51 2/4641 2/4641
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Hypergeometric distribution](https://en.wikipedia.org/wiki/Hypergeometric_distribution)

## B5 | long | Linear algebra · elementary matrices | - | part=B
An elementary row operation swaps two rows, multiplies a row by a non-zero number, or adds a multiple of one row to another; an elementary matrix is what one such operation does to the identity $I_n$. For each statement, prove it or give a counterexample. (a) Every elementary row operation on an $n \times n$ matrix $A$ can be done by multiplying $A$ on the right by an elementary matrix. (b) An elementary row operation never changes the determinant.

### Method 1: Shortcut, right multiplication acts on columns
1. (a) **False.** Multiplying on the right, $AE$, combines columns of $A$; row operations come from the left, $EA$. Counterexample: $A = \begin{pmatrix}1&2\\3&4\end{pmatrix}$. Swapping its rows gives $\begin{pmatrix}3&4\\1&2\end{pmatrix}$. If $AE$ equalled this, then $E = A^{-1}\begin{pmatrix}3&4\\1&2\end{pmatrix} = \begin{pmatrix}-5&-6\\4&5\end{pmatrix}$, which is not an elementary matrix (it is not one row operation away from $I$).
2. (b) **False.** Swapping two rows changes the sign of the determinant, and multiplying a row by $c$ multiplies it by $c$. Counterexample: $I_2$ has determinant 1; doubling its first row gives $\operatorname{diag}(2, 1)$ with determinant 2.
3. Only the third kind (adding a multiple of one row to another) always keeps the determinant.

### Check it by computer
```python
import sympy as sp
A = sp.Matrix([[1, 2], [3, 4]])
print(A.inv() * sp.Matrix([[3, 4], [1, 2]]), sp.diag(2, 1).det())  # Matrix([[-5, -6], [4, 5]]) 2
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Elementary matrix](https://en.wikipedia.org/wiki/Elementary_matrix)

## B6 | long | Algebra · real roots of a polynomial | - | part=B
Let $P_n(x) = 1 + 2x + 3x^2 + \dots + (n+1)x^n$ for a positive integer $n$. Show that when $n$ is even, $P_n(r) \ne 0$ for every real $r$.

### Method 1: Shortcut, a closed form whose numerator is a sum of positive terms
1. For $x \ge 0$ every term is non-negative and the first is 1, so $P_n(x) \ge 1$. Only $x < 0$ needs work.
2. $P_n$ is the derivative of $1 + x + \dots + x^{n+1} = \frac{x^{n+2} - 1}{x - 1}$. Differentiating, for $x \ne 1$,
$$P_n(x) = \frac{1 - (n+2)x^{n+1} + (n+1)x^{n+2}}{(1-x)^2}.$$
3. Let $x < 0$ and $n$ even. Then $n+1$ is odd, so $x^{n+1} < 0$ and $-(n+2)x^{n+1} > 0$; and $n+2$ is even, so $(n+1)x^{n+2} > 0$. The numerator is $1$ plus two positive numbers.
4. So $P_n(x) > 0$ for every real $x$, and $P_n$ has no real root. $\blacksquare$

### Method 2: Pair the terms
1. Multiply by $1 - x$ and collect terms: $(1 - x)P_n(x) = 1 + x + x^2 + \dots + x^n - (n+1)x^{n+1}$.
2. For $x < 0$ and $n$ even, $-(n+1)x^{n+1} > 0$, and $1 + x + \dots + x^n = \frac{1 - x^{n+1}}{1 - x} > 0$ because $1 - x^{n+1} > 1$. So $(1-x)P_n(x) > 0$, and $1 - x > 0$, giving $P_n(x) > 0$.

### Check it by computer
```python
import numpy as np
for n in (2, 4, 6, 10, 20):
    roots = np.roots([k + 1 for k in range(n, -1, -1)])
    print(n, sum(abs(r.imag) < 1e-9 for r in roots))   # 0 real roots each time
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Geometric series](https://en.wikipedia.org/wiki/Geometric_series)

## B7 | num | Number theory · inclusion and exclusion | 533 | part=B
How many positive integers less than 1000 are divisible by neither 3 nor 5? Explain.

### Method 1: Shortcut, inclusion and exclusion
1. From 1 to 999 there are $\lfloor 999/3 \rfloor = 333$ multiples of 3, $\lfloor 999/5 \rfloor = 199$ of 5, and $\lfloor 999/15 \rfloor = 66$ of both.
2. Divisible by 3 or 5: $333 + 199 - 66 = 466$.
3. Neither: $999 - 466 = 533$. **Answer: 533.**

### Method 2: Count in blocks of 15
1. In every block of 15 consecutive numbers, $15 \cdot \frac23 \cdot \frac45 = 8$ avoid both 3 and 5.
2. $1$ to $990$ is 66 blocks, giving $528$; among $991, \dots, 999$ the ones that qualify are 991, 992, 994, 997, 998, five more. Total 533.

### Check it by computer
```python
print(sum(1 for k in range(1, 1000) if k % 3 and k % 5))  # 533
```

### Sources
- [Lesson: Venn diagrams](/lessons/venn-diagrams)
- [Inclusion–exclusion principle](https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle)

## B8 | long | Logical reasoning · exactly one liar | - | part=B
Amar, Prem and Raj are suspected of breaking a hostel window. Amar: "I did not break it, and Prem is lying." Prem: "Amar is telling the truth, and Raj broke it." Raj: "I did not break it, and Amar or Prem is telling the truth." Exactly one of them lied. Who broke the window?

### Method 1: Shortcut, try each person as the liar
1. If Amar lied, Prem told the truth, but Prem says Amar is truthful: contradiction.
2. If Raj lied, Amar told the truth, so Prem is lying: two liars, contradiction.
3. So Prem is the liar. Amar is truthful (did not break it) and Raj is truthful (did not break it). Prem's claim "Amar is truthful and Raj broke it" is false because Raj did not, which fits.
4. **Prem broke the window, and Prem is the one who lied.**

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2025-solutions.pdf)

## B9 | long | Probability · Bayes with bags of fruit | - | part=B
Bag X has two apples, bag Y two oranges and bag Z one apple and one orange. You pick a bag at random and take out one fruit at random; it is an apple. What is the probability that the fruit left in the bag is also an apple?

### Method 1: Shortcut, count the apples you could have drawn
1. All six fruits were equally likely to be the one drawn. Three of them are apples: two in X, one in Z.
2. The remaining fruit is an apple only if the drawn apple came from X: 2 of the 3 equally likely apples. **Answer: 2/3.**
3. The tempting answer $\frac12$ ("it is X or Z") forgets that X gives an apple twice as often as Z.

### Method 2: Bayes' rule
1. $P(\text{apple}) = \frac13\cdot 1 + \frac13 \cdot 0 + \frac13\cdot\frac12 = \frac12$.
2. $P(X \mid \text{apple}) = \frac{1/3}{1/2} = \frac23$, and the other fruit is an apple exactly when the bag is X.

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Bertrand's box paradox](https://en.wikipedia.org/wiki/Bertrand%27s_box_paradox)

## B10 | long | Programming · tracing a buggy function | - | part=B
`Closest(A, n, x)` should return a value $y \ne x$ in the integer array $A$ that is as close to $x$ as any value $z \ne x$ in $A$, or None if there is no such value. A student's version sets `minVal` to the largest integer; for each `A[i]` it computes `absDiff = abs(x - A[i])`, and if `absDiff < minVal` it sets `minVal = absDiff` and `y = A[i]`; at the end it returns `y` unless `minVal` is still the largest integer, in which case it returns None. What does the student's function return for (a) `Closest([-10, 2, 10], 3, 8)` and (b) `Closest([0, -5, 4], 3, 7)`?

### Method 1: Shortcut, list the distances
1. (a) Distances from 8: $|8 - (-10)| = 18$, $|8 - 2| = 6$, $|8 - 10| = 2$. The smallest is 2, at 10. **Answer (a): 10.**
2. (b) Distances from 7: 7, 12, 3. The smallest is 3, at 4. **Answer (b): 4.**
3. Neither array contains $x$ itself, so the student's bug (B11) does not show here and these answers are also correct.

### Check it by computer
```python
def closest(A, x):
    m, y = 2**64 - 1, None
    for a in A:
        if abs(x - a) < m:
            m, y = abs(x - a), a
    return y
print(closest([-10, 2, 10], 8), closest([0, -5, 4], 7))  # 10 4
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2025-solutions.pdf)

## B11 | long | Programming · finding the bug | - | part=B
For the student's `Closest` function of B10, give an array $A$ of exactly 3 elements and an integer $x$ for which it returns a wrong answer. State the wrong answer and the correct one.

### Method 1: Shortcut, the code never skips values equal to $x$
1. The specification demands $y \ne x$, but the loop accepts `A[i] == x`, whose distance 0 beats everything else.
2. Example: $A = [1, 2, 3]$, $x = 1$. The student's code returns **1** (distance 0). The correct answer is **2**, the closest value other than 1.
3. Another: $A = [5, 10, 3]$, $x = 5$ returns **5**, but the right answer is **3** (distance 2, against 5 for the value 10).
4. The bug also breaks the None case: for $A = [4, 4, 4]$, $x = 4$, no valid $y$ exists, yet the code returns 4. The fix is to skip `A[i] == x` inside the loop.

### Check it by computer
```python
def student(A, x):
    m, y = 2**64 - 1, None
    for a in A:
        if abs(x - a) < m:
            m, y = abs(x - a), a
    return y
def correct(A, x):
    c = [a for a in A if a != x]
    return min(c, key=lambda a: abs(a - x)) if c else None
for A, x in ([1, 2, 3], 1), ([5, 10, 3], 5), ([4, 4, 4], 4):
    print(A, x, student(A, x), correct(A, x))
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2025-solutions.pdf)

## B12 | long | Algebra · a system with order conditions | - | part=B
Natural numbers $s_1 \le s_2 \le s_3 \le s_4 \le s_5$ satisfy: $s_1 + \dots + s_5 = 35$, $s_1 + s_2 + s_3 = 15$, $s_3 + s_4 + s_5 = 27$, $s_2$ is even, and $s_4 - s_2 = 2$. Find all such sequences.

### Method 1: Shortcut, the overlap gives $s_3$ at once
1. Adding the two partial sums counts $s_3$ twice: $15 + 27 = 35 + s_3$, so $s_3 = 7$.
2. Then $s_1 + s_2 = 8$ with $s_1 \le s_2 \le 7$, so $s_2 \in \{4, 5, 6, 7\}$; being even, $s_2 = 4$ or $6$.
3. $s_2 = 4$ gives $s_4 = 6 < s_3 = 7$, breaking the order. $s_2 = 6$ gives $s_1 = 2$, $s_4 = 8$, and $s_5 = 20 - 8 = 12 \ge 8$.
4. **The only sequence is $(2, 6, 7, 8, 12)$.**

### Check it by computer
```python
from itertools import combinations_with_replacement as cwr
print([s for s in cwr(range(0, 36), 5) if sum(s) == 35 and sum(s[:3]) == 15
       and sum(s[2:]) == 27 and s[1] % 2 == 0 and s[3] - s[1] == 2])  # [(2, 6, 7, 8, 12)]
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2025-solutions.pdf)

## B13 | num | Combinatorics · circular seating with conditions | 2 | part=B
Five executives (CEO, CFO, COO, CTO, CMO) sit round a circular table; rotations count as the same seating. The CEO must sit next to the CFO, the COO must not sit next to the CTO, and the CTO must not sit next to the CEO. How many seatings are there?

### Method 1: Shortcut, fix the CEO and place the others around
1. Fix the CEO's seat; the other four seats, going clockwise, are S1, S2, S3, S4, where S1 and S4 are the CEO's neighbours.
2. The CFO takes S1 or S4; by the mirror symmetry, count CFO in S1 and double.
3. The CTO may not sit in S4 (next to the CEO), so the CTO is in S2 or S3. If the CTO is in S2, the COO must avoid S3 and so sits in S4, with the CMO in S3: that works. If the CTO is in S3, both free seats S2 and S4 touch S3, so the COO cannot be placed.
4. One seating with the CFO on the CEO's right, one with the CFO on the left. **Answer: 2.**

### Check it by computer
```python
from itertools import permutations
c = 0
for p in permutations(['CFO', 'COO', 'CTO', 'CMO']):
    s = ['CEO', *p]
    adj = lambda a, b: abs(s.index(a) - s.index(b)) in (1, 4)
    c += adj('CEO', 'CFO') and not adj('COO', 'CTO') and not adj('CTO', 'CEO')
print(c)  # 2
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Circular permutations](https://en.wikipedia.org/wiki/Permutation#Circular_permutations)

## B14 | num | Calculus · limits by Taylor series | 2.5 | part=B hint="Type the value as a decimal."
Find $\displaystyle\lim_{x \to 0} \frac{e^{2x} - 2x - \cos x}{x \sin x}$.

### Method 1: Shortcut, expand to order $x^2$
1. $e^{2x} = 1 + 2x + 2x^2 + O(x^3)$ and $\cos x = 1 - \frac{x^2}{2} + O(x^4)$, so the top is $2x^2 + \frac{x^2}{2} + O(x^3) = \frac52 x^2 + O(x^3)$.
2. The bottom is $x \sin x = x^2 + O(x^4)$.
3. The ratio tends to $\frac52$. **Answer: 5/2 = 2.5.**

### Method 2: L'Hôpital twice
1. Both top and bottom vanish at 0. Differentiate: $\frac{2e^{2x} - 2 + \sin x}{\sin x + x\cos x}$, still $\frac00$.
2. Again: $\frac{4e^{2x} + \cos x}{2\cos x - x\sin x} \to \frac{4 + 1}{2} = \frac52$.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
print(sp.limit((sp.exp(2*x) - 2*x - sp.cos(x)) / (x * sp.sin(x)), x, 0))  # 5/2
```

### Sources
- [Lesson: Mean value theorem and Taylor series](/lessons/mean-value-theorem-and-taylor)
- [L'Hôpital's rule](https://en.wikipedia.org/wiki/L%27H%C3%B4pital%27s_rule)

## B15 | num | Linear algebra · spotting dependent columns | 0 | part=B
Find the determinant of
$$A = \begin{pmatrix} 1 & 1 & 4 & 3 \\ 5 & 8 & 26 & 21 \\ 2 & 3 & 10 & 8 \\ 3 & 5 & 16 & 13 \end{pmatrix}.$$

### Method 1: Shortcut, look for a column made of the others
1. Column 1 plus column 2 is $(2, 13, 5, 8)$.
2. Twice that is $(4, 26, 10, 16)$, which is exactly column 3.
3. The columns are linearly dependent, so $\det A = 0$. **Answer: 0.**

### Method 2: Row reduction
1. Subtract multiples of row 1: rows 2 to 4 become $(0, 3, 6, 6)$, $(0, 1, 2, 2)$, $(0, 2, 4, 4)$.
2. These three rows are all multiples of $(0, 1, 2, 2)$, so a zero row appears and the determinant is 0.

### Check it by computer
```python
import sympy as sp
print(sp.Matrix([[1, 1, 4, 3], [5, 8, 26, 21], [2, 3, 10, 8], [3, 5, 16, 13]]).det())  # 0
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Determinant](https://en.wikipedia.org/wiki/Determinant)

## B16 | num | Real analysis · a derivative vanishing on the rationals | 0 | part=B
Let $f:\mathbb{R} \to \mathbb{R}$ be twice differentiable everywhere, with $f'(q) = 0$ for every rational $q$. Find $f(\pi/2) - f(\pi)$.

### Method 1: Shortcut, a continuous function that is zero on a dense set is zero
1. $f$ is twice differentiable, so $f'$ is differentiable and hence continuous.
2. Every real $t$ is a limit of rationals $q_k$, so $f'(t) = \lim f'(q_k) = 0$. Thus $f' \equiv 0$.
3. By the mean value theorem $f$ is constant, so $f(\pi/2) - f(\pi) = 0$. **Answer: 0.**
4. Note that $\pi/2$ and $\pi$ are irrational, so the given condition says nothing about them directly; continuity of $f'$ is what carries it over.

### Sources
- [Lesson: Mean value theorem and Taylor series](/lessons/mean-value-theorem-and-taylor)
- [Dense set](https://en.wikipedia.org/wiki/Dense_set)

## B17 | long | Linear algebra · powers of a matrix | - | part=B
Let $B = \begin{pmatrix} 0 & r \\ -1 & 0 \end{pmatrix}$ with $r$ a non-zero real number. Find $B^{2025}$.

### Method 1: Shortcut, the square is a multiple of $I$
1. $B^2 = \begin{pmatrix} -r & 0 \\ 0 & -r \end{pmatrix} = -rI$.
2. $2025 = 2 \cdot 1012 + 1$, so $B^{2025} = (B^2)^{1012} B = (-r)^{1012} B = r^{1012} B$, since 1012 is even.
3. **$B^{2025} = r^{1012}B = \begin{pmatrix} 0 & r^{1013} \\ -r^{1012} & 0 \end{pmatrix}$.**

### Check it by computer
```python
import sympy as sp
r = sp.symbols('r', nonzero=True)
B = sp.Matrix([[0, r], [-1, 0]])
print(sp.simplify(B**2025 - r**1012 * B))  # zero matrix
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Matrix multiplication](https://en.wikipedia.org/wiki/Matrix_multiplication)

## B18 | num | Data interpretation · revenue shares | 64.2..64.3 | part=B hint="Type the amount in lakhs of rupees, to one or two decimal places." note="CMI's solution writes 64.28; the exact value is 64.2857..., so both roundings are accepted here."
A beverage company selling in six northern states ran a summer campaign. Two charts summarise it. The first shows each flavour's share of total revenue: lemon has 28% and mango 15%. The second is a bar chart of lemon-flavour sales by state in Rs lakhs (Uttarakhand, Delhi, Himachal Pradesh, Punjab, Haryana, Uttar Pradesh); the bars add up to Rs 120 lakhs, and the two largest are Uttar Pradesh (Rs 30 lakhs) and Haryana (Rs 25 lakhs). What was the revenue from the mango-flavoured drink, in lakhs?

### Method 1: Shortcut, scale from the lemon share
1. Lemon's Rs 120 lakhs is 28% of the total, so the total is $120 / 0.28 \approx 428.57$ lakhs.
2. Mango is 15% of that: $428.57 \times 0.15 \approx 64.29$ lakhs.
3. **Answer: about Rs 64.3 lakhs.**

### Method 2: Use ratios of shares
1. Revenues are proportional to shares, so mango $=$ lemon $\times \frac{15}{28} = 120 \times \frac{15}{28} = \frac{450}{7} \approx 64.29$ lakhs.

### Check it by computer
```python
total = 120 / 0.28
print(round(total, 2), round(0.15 * total, 4))  # 428.57 64.2857
```

### Sources
- [Lesson: Data interpretation](/lessons/data-interpretation)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2025-solutions.pdf)

## B19 | num | Data interpretation · new revenue share | 29.7..30 | part=B hint="Type the percentage without the % sign, to one decimal place." note="CMI's solution gives about 29.8%, rounded to about 30%."
Same company as B18. It will launch "Lemon Max" in the two states with the highest lemon sales and expects it to add revenue equal to 20% of the current lemon sales in those two states. Other revenue stays the same. What will lemon-flavoured drinks' share of total revenue be then, in per cent?

### Method 1: Shortcut, add the extra to both the part and the whole
1. The two top states are Uttar Pradesh and Haryana: $30 + 25 = 55$ lakhs, so Lemon Max adds $0.2 \times 55 = 11$ lakhs.
2. Lemon becomes $120 + 11 = 131$ lakhs; the total becomes $428.57 + 11 = 439.57$ lakhs.
3. Share $= 131 / 439.57 \approx 29.8\%$. **Answer: about 29.8%.**
4. The trap is to add 11 lakhs to lemon but not to the total, which gives $131/428.57 \approx 30.6\%$.

### Check it by computer
```python
total = 120 / 0.28
print(round(100 * (120 + 0.2 * 55) / (total + 0.2 * 55), 2))  # 29.8
```

### Sources
- [Lesson: Data interpretation](/lessons/data-interpretation)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2025-solutions.pdf)

## B20 | num | Data interpretation · volume from revenue | 1200000 | part=B hint="Type the number of litres as a whole number."
Same company as B18. On average, every Rs 1 lakh of lemon-flavour revenue corresponds to 10,000 litres sold across the six states. Estimate the total volume of lemon-flavoured drink sold.

### Method 1: Shortcut, multiply revenue by the rate
1. Lemon revenue across the six states is Rs 120 lakhs.
2. $120 \times 10{,}000 = 12{,}00{,}000$ litres. **Answer: 12,00,000 litres (1.2 million).**

### Sources
- [Lesson: Data interpretation](/lessons/data-interpretation)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2025-solutions.pdf)
