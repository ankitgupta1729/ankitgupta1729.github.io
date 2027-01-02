---
id: cmi-2022-mscds
exam: cmi
year: 2022
subject: Data Science (M.Sc.)
title: CMI 2022, M.Sc. Data Science entrance
paper: https://www.cmi.ac.in/admissions/sample-qp/mscds2022.pdf
source: official
status: verified
key: Checked against CMI's own solutions (https://www.cmi.ac.in/admissions/sample-qp/mscds2022-solutions.pdf); every Part A answer and every final result in Part B follows them. Where CMI's answer sheet and its worked solution differ, we follow the worked solution, and the one place where our own logic differs from CMI's is explained in that question's note.
marking: Part A has 20 multiple-choice questions; each may have one or more right options, and a question scores only if you mark all the right ones and no wrong one (no partial credit). Part A is a screening test. Part B has 20 short-answer questions, each answered with a short explanation; it is graded only if you clear the Part A cut-off, and both parts count for the final decision. The paper does not print marks per question or the time allowed.
notes: Questions are restated in our own words; open the official paper for the exact wording and figures. Figures (plots, charts, tiles, the stereo camera sketch) are described in words. The Part B answers here are model solutions written by us; CMI's own solutions are linked above.
---

## A1 | msq | Probability · indicator of a binomial event | a;c | part=A
$X$ is binomial with parameters $n$ and $p$, so $P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}$ for $k = 0, 1, \dots, n$. Let $T = 1$ when $X = 1$ and $T = 0$ otherwise. Which statements are true?
- $E(T^2) = np(1-p)^{n-1}$ and $V(T) = np(1-p)^{n-1}\left(1 - np(1-p)^{n-1}\right)$
- $E(T) = np$ and $V(T) = np(1-p)$
- $E(T) = np(1-p)^{n-1}$ and $E(T^2) = np(1-p)^{n-1}$
- $E(T) = p$ and $V(T) = p(1-p)^2$

### Method 1: Shortcut, $T$ is a Bernoulli variable
1. $T$ takes only the values 0 and 1, so it is Bernoulli with success probability $q = P(X = 1) = np(1-p)^{n-1}$.
2. For a 0-1 variable $T^2 = T$, so $E(T) = E(T^2) = q$. That makes (c) true.
3. $V(T) = E(T^2) - (E T)^2 = q - q^2 = q(1 - q)$, which is exactly (a). So (a) is true.
4. (b) gives the mean and variance of $X$ itself, not of $T$. (d) uses $p$ as if $T$ were one coin toss; $P(X = 1)$ is not $p$ unless $n = 1$. **Answer (a) and (c).**

### Check it by computer
```python
from math import comb
n, p = 7, 0.3
q = comb(n, 1) * p * (1 - p) ** (n - 1)
ET = sum((1 if k == 1 else 0) * comb(n, k) * p**k * (1 - p) ** (n - k) for k in range(n + 1))
print(round(ET, 6), round(q, 6), round(q * (1 - q), 6))  # E(T) = E(T^2) = q, V(T) = q(1-q)
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Bernoulli distribution](https://en.wikipedia.org/wiki/Bernoulli_distribution)

## A2 | mcq | Programming · tracing a binary search | d | part=A
Arrays are indexed from 0. The function foo(A, n) sets L = 0 and R = n - 1. While L ≤ R it sets i = ceil((L + R)/2); if A[i] < i it sets L = i + 1, else if A[i] > i it sets R = i - 1, else it returns i. If the loop ends it returns -1. What does foo(A, 10) return for A = [-5, -4, -3, -2, -1, 4, 6, 8, 10, 12]?
- -5
- -1
- 4
- 6

### Method 1: Shortcut, it searches for a fixed point A[i] = i
1. The loop is a binary search for an index with A[i] = i. Scanning by eye, A[6] = 6 is the only such index, so the answer should be 6. Let us confirm by tracing.
2. L = 0, R = 9: i = ceil(4.5) = 5, A[5] = 4 < 5, so L = 6.
3. L = 6, R = 9: i = ceil(7.5) = 8, A[8] = 10 > 8, so R = 7.
4. L = 6, R = 7: i = ceil(6.5) = 7, A[7] = 8 > 7, so R = 6.
5. L = R = 6: i = 6, A[6] = 6, so it returns 6. The options -5 and 4 are array values, not indices, and -1 would need the search to fail. **Answer (d).**

### Check it by computer
```python
import math
def foo(A, n):
    L, R = 0, n - 1
    while L <= R:
        i = math.ceil((L + R) / 2)
        if A[i] < i:
            L = i + 1
        elif A[i] > i:
            R = i - 1
        else:
            return i
    return -1
print(foo([-5, -4, -3, -2, -1, 4, 6, 8, 10, 12], 10))  # 6
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Binary search](https://en.wikipedia.org/wiki/Binary_search)

## A3 | msq | Calculus · series and identities | b;d | part=A
Which statements are true?
- For every real $r$ with $|r| > 1$, $\lim_{n\to\infty} \sum_{i=1}^{n} 17 r^{i} = \frac{17}{1-r}$.
- With $i = \sqrt{-1}$ and $x$ real, $\tan x = \dfrac{e^{ix} - e^{-ix}}{i\,(e^{ix} + e^{-ix})}$.
- $\dfrac{1}{1\cdot 2} + \dfrac{1}{2\cdot 3} + \dfrac{1}{3\cdot 4} + \cdots < 1$.
- $f(x) = 3\cos 3x$ for $0 < x < \pi/6$ and $f(x) = 0$ otherwise is a probability density function.

### Method 1: Shortcut, check each with one standard fact
1. (a) A geometric series with $|r| > 1$ has terms that grow without bound, so its partial sums do not converge at all. False. (The paper prints the summand as $17r^n$; read that way the sum is $17nr^n$, which also diverges.)
2. (b) Euler's formula gives $\sin x = \frac{e^{ix} - e^{-ix}}{2i}$ and $\cos x = \frac{e^{ix} + e^{-ix}}{2}$. Dividing, the 2s cancel and we get exactly the expression shown. True.
3. (c) $\frac{1}{k(k+1)} = \frac1k - \frac1{k+1}$, so the partial sum up to $k = N$ is $1 - \frac{1}{N+1}$, and the infinite sum is exactly 1. It is not less than 1. False.
4. (d) $3\cos 3x \ge 0$ on $(0, \pi/6)$ because $3x$ stays in $(0, \pi/2)$, and $\int_0^{\pi/6} 3\cos 3x\,dx = \sin(\pi/2) - \sin 0 = 1$. True. **Answer (b) and (d).**

### Check it by computer
```python
import sympy as sp
x = sp.symbols("x", real=True)
print(sp.simplify((sp.exp(sp.I*x) - sp.exp(-sp.I*x)) / (sp.I*(sp.exp(sp.I*x) + sp.exp(-sp.I*x))) - sp.tan(x)).rewrite(sp.exp).simplify())  # 0
k = sp.symbols("k", integer=True, positive=True)
print(sp.summation(1/(k*(k+1)), (k, 1, sp.oo)))  # 1
print(sp.integrate(3*sp.cos(3*x), (x, 0, sp.pi/6)))  # 1
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Euler's formula](https://en.wikipedia.org/wiki/Euler%27s_formula)

## A4 | msq | Probability · events and complements | a;c | part=A
For events $E$ and $F$ (with $E^c$ the complement of $E$), $P(E \cap F^c) = 0.2$, $P(F \cap E^c) = 0.3$ and $P((E \cap F)^c) = 0.7$. Which statements follow?
- $P(E \cup F) = 0.8$
- $P(E^c \cap F^c) = 0.3$
- $P(F) = 0.6$
- $P(E) = 0.6$

### Method 1: Shortcut, fill in the four cells of the Venn diagram
1. $P(E \cap F) = 1 - 0.7 = 0.3$. The other cells are "only E" $= 0.2$ and "only F" $= 0.3$.
2. $P(E \cup F) = 0.2 + 0.3 + 0.3 = 0.8$, so (a) is true, and the outside cell is $P(E^c \cap F^c) = 1 - 0.8 = 0.2$, so (b) is false.
3. $P(F) = 0.3 + 0.3 = 0.6$: (c) is true. $P(E) = 0.2 + 0.3 = 0.5$, not 0.6: (d) is false (it is the tempting mix-up of $E$ and $F$). **Answer (a) and (c).**

### Check it by computer
```python
both, onlyE, onlyF = 1 - 0.7, 0.2, 0.3
print(round(onlyE + onlyF + both, 2), round(1 - (onlyE + onlyF + both), 2), round(onlyF + both, 2), round(onlyE + both, 2))
# 0.8 0.2 0.6 0.5
```

### Sources
- [Lesson: Venn diagrams](/lessons/venn-diagrams)
- [Probability axioms](https://en.wikipedia.org/wiki/Probability_axioms)

## A5 | msq | Linear algebra · transposes and inverses | c;d | part=A
$A$ and $B$ are invertible real $n \times n$ matrices, $C = I + AA^T$ and $D = I + BAA^TB^T$. Which statements follow?
- $(AB)^{-1} = I + B^{-1}A^{-1}$
- $(AB)^{-1} = A^{-1}B^{-1}$
- $C = C^T$
- $D = D^T$

### Method 1: Shortcut, $MM^T$ is always symmetric
1. For any matrix $M$, $(MM^T)^T = (M^T)^T M^T = MM^T$, so $MM^T$ is symmetric, and adding $I$ keeps it symmetric.
2. $C = I + AA^T$ is of this form with $M = A$: (c) is true.
3. $BAA^TB^T = (BA)(BA)^T$, so $D$ is of this form with $M = BA$: (d) is true.
4. The inverse of a product reverses the order: $(AB)^{-1} = B^{-1}A^{-1}$. So (b) has the order wrong (it fails for most non-commuting pairs), and (a) adds an $I$ that has no reason to be there. **Answer (c) and (d).**

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(1)
A, B = rng.normal(size=(3, 3)), rng.normal(size=(3, 3))
C, D = np.eye(3) + A @ A.T, np.eye(3) + B @ A @ A.T @ B.T
inv = np.linalg.inv(A @ B)
print(np.allclose(C, C.T), np.allclose(D, D.T))                    # True True
print(np.allclose(inv, np.linalg.inv(A) @ np.linalg.inv(B)))       # False
print(np.allclose(inv, np.eye(3) + np.linalg.inv(B) @ np.linalg.inv(A)))  # False
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Transpose](https://en.wikipedia.org/wiki/Transpose)

## A6 | msq | Linear algebra · symmetric matrices | a;c;d | part=A
$A$ and $B$ are $n \times n$ matrices, and a matrix $C$ is symmetric when $C^T = C$. Which statements are true?
- If $A$ is symmetric and invertible, then $A^{-1}$ is symmetric and invertible.
- If $A$ and $B$ are symmetric, then $AB$ is symmetric.
- If $A$ and $B$ are invertible, then $AB$ is invertible.
- If $A$ and $B$ are symmetric, then $A + B$ is symmetric.

### Method 1: Shortcut, use $(AB)^T = B^TA^T$ and $(A^{-1})^T = (A^T)^{-1}$
1. (a) $(A^{-1})^T = (A^T)^{-1} = A^{-1}$, and $A^{-1}$ is invertible with inverse $A$. True.
2. (b) $(AB)^T = B^TA^T = BA$, which equals $AB$ only when $A$ and $B$ commute. For example $A = \begin{pmatrix}1&0\\0&2\end{pmatrix}$, $B = \begin{pmatrix}0&1\\1&0\end{pmatrix}$ give $AB = \begin{pmatrix}0&1\\2&0\end{pmatrix}$, not symmetric. False.
3. (c) $(AB)^{-1} = B^{-1}A^{-1}$ exists (or: $\det(AB) = \det A \det B \ne 0$). True.
4. (d) $(A + B)^T = A^T + B^T = A + B$. True. **Answer (a), (c) and (d).**

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Symmetric matrix](https://en.wikipedia.org/wiki/Symmetric_matrix)

## A7 | msq | Linear algebra · rank and null space | d | part=A
Which statements are true?
- For an $n \times m$ matrix $A$ with $n < m$, there is a nonzero $y$ with $Ay = 0$ only if $A$ has full row rank.
- For an $n \times m$ matrix $A$ with $n > m$, there is a nonzero $y$ with $Ay = 0$.
- The row rank of an $n \times m$ matrix equals its column rank only when $n = m$.
- If $A = BC$ with $A$ of size $n \times n$, $B$ of size $n \times r$ and $C$ of size $r \times n$, then $\operatorname{rank}(A) \le r$.

### Method 1: Shortcut, rank-nullity plus $\operatorname{rank}(BC) \le \min(\operatorname{rank} B, \operatorname{rank} C)$
1. (a) With $n < m$, rank is at most $n < m$, so by rank-nullity a nonzero $y$ with $Ay = 0$ always exists. But $A$ need not have full row rank (the zero matrix is a counterexample). Since the "if" part holds for the zero matrix while full row rank fails, the statement is false.
2. (b) With $n > m$ a nonzero null vector exists only if the rank is below $m$. The $3 \times 2$ matrix with rows $(1,0), (0,1), (0,0)$ has only $y = 0$ in its null space. False.
3. (c) Row rank equals column rank for every matrix, square or not. False.
4. (d) The columns of $BC$ are combinations of the $r$ columns of $B$, so they span a space of dimension at most $r$. True. **Answer (d).**

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Rank–nullity theorem](https://en.wikipedia.org/wiki/Rank%E2%80%93nullity_theorem)

## A8 | msq | Combinatorics · counting functions | b;d | part=A
Let $n \ge 5$, $X = \{x_1, \dots, x_n\}$ and $Y = \{y_1, y_2\}$. $F$ is the set of all functions from $X$ to $Y$ and $G$ the set of all bijections from $X$ to $Y$. Which statements are true?
- $|F| = n^2$
- $|F| = 2^n$
- $|G| = n^2 - 2$
- $|G| = 0$

### Method 1: Shortcut, two choices for each of $n$ inputs
1. A function picks an image in $Y$ (2 choices) for each of the $n$ elements of $X$ independently, so $|F| = 2^n$. (b) is true and (a) is false (for $n = 5$, $2^5 = 32$ while $5^2 = 25$).
2. A bijection needs $|X| = |Y|$. Here $n \ge 5 > 2$, so no function can be one-to-one, and $G$ is empty: $|G| = 0$. (d) is true and (c) is false. **Answer (b) and (d).**

### Check it by computer
```python
from itertools import product
n = 5
F = list(product([1, 2], repeat=n))
print(len(F), sum(1 for f in F if len(set(f)) == n))  # 32 0
```

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Bijection](https://en.wikipedia.org/wiki/Bijection)

## A9 | mcq | Combinatorics · teams with a leader | c | part=A
Seven Class XII students and 13 Class XI students are shortlisted. A team of 5 must have at least two students from each class, and one member, who must be from Class XII, is named leader. The same members with a different leader count as a different team. How many teams are possible?
- $2\binom72\binom{13}3 + \binom73\binom{13}2$
- $\binom72\binom{13}3 + \binom73\binom{13}2$
- $2\binom72\binom{13}3 + 3\binom73\binom{13}2$
- $3\binom72\binom{13}3 + 2\binom73\binom{13}2$

### Method 1: Shortcut, split by the class mix, then pick the leader
1. "At least two from each class" in a team of 5 leaves two mixes: 2 from XII and 3 from XI, or 3 from XII and 2 from XI.
2. Mix 1: $\binom72\binom{13}3$ teams, and the leader is one of the 2 Class XII members, giving $2\binom72\binom{13}3$.
3. Mix 2: $\binom73\binom{13}2$ teams, with 3 choices of leader, giving $3\binom73\binom{13}2$.
4. Add the two cases. (b) forgets the leader, (a) forgets it in the second case, and (d) swaps the multipliers. **Answer (c).**

### Check it by computer
```python
from math import comb
from itertools import combinations
print(2*comb(7, 2)*comb(13, 3) + 3*comb(7, 3)*comb(13, 2))  # 11466
people = [("XII", i) for i in range(7)] + [("XI", i) for i in range(13)]
count = 0
for team in combinations(people, 5):
    k = sum(1 for c, _ in team if c == "XII")
    if k >= 2 and 5 - k >= 2:
        count += k
print(count)  # 11466
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Combination](https://en.wikipedia.org/wiki/Combination)

## A10 | mcq | Calculus · smoothness from a graph | d | part=A hint="The four plots are described in words in the question."
Four plots are shown. (i) A tent shape: the curve rises in a straight line to a sharp peak on the vertical axis and then falls away on the other side. (ii) A smooth U-shaped curve like a parabola with its lowest point on the vertical axis. (iii) A broken line: a rising straight piece, then a flat piece, then another rising piece, meeting at corners. (iv) A smooth S-shaped curve through the origin, flat in the middle and steep at both ends, like $y = x^3$. Which plots show a function whose derivative is continuous?
- (i) and (ii)
- (ii) and (iii)
- (iii) and (iv)
- (ii) and (iv)

### Method 1: Shortcut, a corner means a jump in the slope
1. At a corner or sharp peak the slope changes suddenly from one value to another, so the derivative does not exist there (and cannot be continuous).
2. (i) has a sharp peak and (iii) has two corners: both fail.
3. (ii) and (iv) bend smoothly everywhere, with the slope changing gradually, like $x^2$ and $x^3$ whose derivatives $2x$ and $3x^2$ are continuous. **Answer (d).**

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Smoothness](https://en.wikipedia.org/wiki/Smoothness)

## A11 | mcq | Functions · bijections from graphs | c | part=A hint="The four plots are described in words in the question."
Each plot is drawn in the unit square, as a curve from $[0, 1]$ to $[0, 1]$. (i) The straight diagonal from $(0, 0)$ to $(1, 1)$. (ii) A parabola lying on its side: it starts at $(0, \tfrac12)$ and opens to the right, with an upper branch reaching $(1, 1)$ and a lower branch reaching $(1, 0)$. (iii) A zigzag: up from $(0, 0)$ to the top edge, down to the bottom edge, then up again to about half height at $x = 1$. (iv) A quarter circle from $(0, 1)$ falling to $(1, 0)$, bulging towards the top right. Which plots show a bijective function?
- (i) and (ii)
- (ii) and (iii)
- (i) and (iv)
- (iii) and (iv)

### Method 1: Shortcut, vertical and horizontal line tests
1. A curve is the graph of a function when every vertical line meets it once; the function is one-to-one when every horizontal line meets it at most once, and onto $[0, 1]$ when every horizontal line meets it at least once.
2. (i) $y = x$ passes all three tests: bijective.
3. (ii) A vertical line at $x = 0.5$ meets both branches, so it is not even a function.
4. (iii) A horizontal line at height $0.3$ meets the zigzag three times, so it is not one-to-one.
5. (iv) The quarter circle falls steadily from height 1 to height 0, so each height is hit exactly once: bijective. **Answer (c).**

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Bijection](https://en.wikipedia.org/wiki/Bijection)

## A12 | msq | Sets and relations · composing a relation | a;c;d | part=A
A relation $R$ on $\{a, b, c, d\}$ is given by a table whose columns list $(x, y, 1)$ if $x$ is related to $y$ and $(x, y, 0)$ if not. The pairs marked 1 are exactly $(c, a)$, $(a, b)$, $(a, c)$, $(b, c)$, $(d, c)$ and $(c, d)$; the other ten pairs are marked 0. A second relation $S$ has $(x, y) \in S$ exactly when some $z$ has $(x, z) \in R$ and $(z, y) \in R$. Which pairs are in $S$?
- $(a, a)$
- $(b, b)$
- $(c, c)$
- $(d, d)$

### Method 1: Shortcut, follow two arrows and come back
1. $S$ is $R$ followed by $R$: $(x, x) \in S$ when you can leave $x$ by one arrow and return by a second.
2. $a \to c \to a$: $(a, a) \in S$.
3. $b$'s only arrow goes to $c$, and from $c$ the arrows go to $a$ and $d$, never back to $b$: $(b, b) \notin S$.
4. $c \to a \to c$ (also $c \to d \to c$): $(c, c) \in S$. $d \to c \to d$: $(d, d) \in S$. **Answer (a), (c) and (d).**

### Check it by computer
```python
R = {("c", "a"), ("a", "b"), ("a", "c"), ("b", "c"), ("d", "c"), ("c", "d")}
S = {(x, y) for (x, z) in R for (w, y) in R if z == w}
print([p for p in [("a", "a"), ("b", "b"), ("c", "c"), ("d", "d")] if p in S])
```

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Composition of relations](https://en.wikipedia.org/wiki/Composition_of_relations)

## A13 | mcq | Combinatorics · counting large subsets | b | part=A
A subset $S$ of a finite set $U$ is called large if $|S| > |U \setminus S|$. Let $x$ be the number of large subsets of $\{1, 2, \dots, 10\}$ and $y$ the number of large subsets of $\{1, 2, \dots, 9\}$. Which is true?
- $x = 260$, $y = 256$
- $x = 386$, $y = 256$
- $x = 386$, $y = 130$
- $x = 512$, $y = 256$

### Method 1: Shortcut, pair each subset with its complement
1. Pair every subset with its complement. Exactly one of the pair is large unless the two have the same size.
2. For 9 elements sizes can never tie, so exactly half of the $2^9 = 512$ subsets are large: $y = 256$.
3. For 10 elements, ties happen for the $\binom{10}{5} = 252$ subsets of size 5, which are not large. Half of the rest are large: $x = \frac{1024 - 252}{2} = 386$.
4. (d) forgets the size-5 ties, (a) gets $x$ wrong and (c) gets $y$ wrong. **Answer (b).**

### Check it by computer
```python
from math import comb
print(sum(comb(10, k) for k in range(6, 11)), sum(comb(9, k) for k in range(5, 10)))  # 386 256
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Binomial coefficient](https://en.wikipedia.org/wiki/Binomial_coefficient)

## A14 | mcq | Data structures · nodes in a complete ternary tree | c | part=A
In a complete ternary tree every non-leaf node has exactly three children and all leaves are at the same level, called the height; the root is at level 0. (The paper draws the trees of heights 0, 1 and 2, with 1, 4 and 13 nodes.) How many nodes does a complete ternary tree of height 9 have?
- $2^{11} - 1$
- $\dfrac{2^{10} + 2}{3}$
- $\dfrac{3^{10} - 1}{2}$
- $\dfrac{3^{10} + 1}{2}$

### Method 1: Shortcut, level $k$ has $3^k$ nodes
1. Each level has three times as many nodes as the one above, so level $k$ has $3^k$ nodes.
2. Total for height 9: $1 + 3 + \dots + 3^9 = \frac{3^{10} - 1}{3 - 1} = \frac{3^{10} - 1}{2} = 29524$.
3. Check with the pictures: height 2 gives $\frac{3^3 - 1}{2} = 13$. Option (d) is off by one, and (a), (b) use powers of 2, which count binary trees. **Answer (c).**

### Check it by computer
```python
print(sum(3**k for k in range(10)), (3**10 - 1) // 2)  # 29524 29524
```

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)
- [m-ary tree](https://en.wikipedia.org/wiki/M-ary_tree)

## A15 | msq | Number theory · divisibility of powers | a;c;d | part=A
Which expressions are integers for every integer $n > 100$?
- $\dfrac{3^n - 1}{2}$
- $\dfrac{4^n - 1}{2}$
- $\dfrac{4^n - 1}{3}$
- $\dfrac{5^n - 1}{2}$

### Method 1: Shortcut, $a - 1$ always divides $a^n - 1$
1. $a^n - 1 = (a - 1)(a^{n-1} + \dots + a + 1)$, so $a - 1$ divides $a^n - 1$.
2. (a) $3 - 1 = 2$ divides $3^n - 1$. (c) $4 - 1 = 3$ divides $4^n - 1$. (d) $5 - 1 = 4$ divides $5^n - 1$, so 2 certainly does. All three are integers.
3. (b) $4^n$ is even, so $4^n - 1$ is odd and not divisible by 2. **Answer (a), (c) and (d).**

### Check it by computer
```python
print([all((a**n - 1) % d == 0 for n in range(101, 200)) for a, d in [(3, 2), (4, 2), (4, 3), (5, 2)]])
# [True, False, True, True]
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Geometric series](https://en.wikipedia.org/wiki/Geometric_series)

## A16 | mcq | Graph theory · handshake lemma | b | part=A
At a conference of 1235 people, some pairs shake hands. Each person writes down how many others they shook hands with, and $N$ is the sum of all these numbers. Which is guaranteed?
- $N$ is a multiple of 1235
- $N$ is a multiple of 2
- $N$ is a multiple of 3
- $N$ is a multiple of 5

### Method 1: Shortcut, every handshake is counted twice
1. A handshake between two people adds 1 to each of their counts, so $N = 2 \times (\text{number of handshakes})$, which is always even.
2. Nothing forces any other factor: one single handshake gives $N = 2$, which is not a multiple of 3, 5 or 1235. **Answer (b).**

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Handshaking lemma](https://en.wikipedia.org/wiki/Handshaking_lemma)

## A17 | msq | Number systems · changing bases | b;d | part=A
Writing $(n_t \dots n_1 n_0)_k$ for $n_t k^t + \dots + n_1 k + n_0$ (for example $264 = (100210)_3$), which of these equal $(11011110)_2$?
- $(1100)_8$
- $(1342)_5$
- $(432)_7$
- $(22020)_3$

### Method 1: Shortcut, convert everything to base 10
1. $(11011110)_2 = 128 + 64 + 16 + 8 + 4 + 2 = 222$.
2. (a) $(1100)_8 = 512 + 64 = 576$. No.
3. (b) $(1342)_5 = 125 + 75 + 20 + 2 = 222$. Yes.
4. (c) $(432)_7 = 196 + 21 + 2 = 219$. No, close but not equal.
5. (d) $(22020)_3 = 162 + 54 + 0 + 6 + 0 = 222$. Yes. **Answer (b) and (d).**

### Check it by computer
```python
print(int("11011110", 2), int("1100", 8), int("1342", 5), int("432", 7), int("22020", 3))
# 222 576 222 219 222
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)
- [Positional notation](https://en.wikipedia.org/wiki/Positional_notation)

## A18 | mcq | Logical reasoning · truth-tellers and liars | c | part=A note="As printed, with 'if ... then' read as a logical implication, no assignment is consistent: if A and B are liars, A's statement is true because its 'if' part is false. CMI's answer (c) follows if A's statement is read as 'B is from X exactly when I am from Y'. We keep CMI's answer and explain both readings."
People from village X always tell the truth and people from village Y always lie. You meet A, B and C, each from one of the two villages, and are told that A and B are from the same village. A says: "If B is from village X, then I am from village Y." C says: "If I am from village X, then 2 + 2 = 4." What can you conclude?
- A and B are from X and C is from Y.
- All three are from Y.
- A and B are from Y and C is from X.
- The information is not enough to decide.

### Method 1: Shortcut, C's statement is always true
1. "If I am from X, then 2 + 2 = 4" is true whatever C's village, because its conclusion is true. A liar can never say something true, so C is from X.
2. Try A and B from X (truthful). Then "B is from X" holds and "I am from Y" fails, so A's statement is false. A truth-teller cannot say it. So A and B are not from X.
3. That leaves A and B from Y. This is CMI's answer: A and B from Y, C from X. It rules out (a), (b) and, in CMI's reasoning, (d).
4. A caution. With a strict logical "if ... then", the statement is automatically true when B is from Y (its "if" part is false), and a liar could not say it either. CMI's answer treats A's sentence as claiming that B's being from X goes together with A's being from Y; read that way it is false for two liars, and everything fits. **Answer (c).**

### Check it by computer
```python
from itertools import product
for ab, c in product([True, False], repeat=2):          # True = village X (truthful)
    B_in_X, A_in_Y = ab, not ab
    A_strict = (not B_in_X) or A_in_Y                    # B in X -> A in Y
    A_iff = (B_in_X == A_in_Y)                           # B in X <-> A in Y
    C_says = True                                        # conclusion 2+2=4 is true
    print("A,B in X" if ab else "A,B in Y", "C in X" if c else "C in Y",
          "strict:", A_strict == ab and C_says == c, "iff:", A_iff == ab and C_says == c)
# only "A,B in Y, C in X" works, and only under the "iff" reading
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Knights and Knaves](https://en.wikipedia.org/wiki/Knights_and_Knaves)

## A19 | mcq | Geometry · shadows and angles | c | part=A hint="The figures are described in words in the question."
A straight stick is fixed in the ground, leaning at 60° to the ground; the part above ground is 10 m long (Figure 1 shows it leaning to the right). At time $T_1$ the sun is overhead and its rays meet the ground at 90°. At a later time $T_2$ the rays come from the upper left and meet the ground at 60°, on the side towards which the stick leans (Figure 3). What are the lengths of the stick's shadow at $T_1$ and at $T_2$?
- $5\sqrt3$ m and $10\sqrt3$ m
- 5 m and $10\sqrt3$ m
- 5 m and 10 m
- $5\sqrt3$ m and 10 m

### Method 1: Shortcut, the second picture is an equilateral triangle
1. Put the foot of the stick at the origin. Its tip is at horizontal distance $10\cos 60° = 5$ and height $10\sin 60° = 5\sqrt3$.
2. At $T_1$ the rays are vertical, so the shadow is the horizontal projection of the stick: 5 m.
3. At $T_2$ the ray through the tip meets the ground at 60°, leaning the other way from the stick. The stick, the ray and the shadow make a triangle with two angles of 60°, so the third is 60° too: the triangle is equilateral and the shadow equals the stick, 10 m.
4. Check: the ray carries the tip's shadow a further $5\sqrt3 / \tan 60° = 5$ m beyond the point under the tip, so $5 + 5 = 10$. Options with $5\sqrt3$ use the height instead of the horizontal distance. **Answer (c).**

### Check it by computer
```python
import math
tipx, tipy = 10*math.cos(math.radians(60)), 10*math.sin(math.radians(60))
print(round(tipx, 6), round(tipx + tipy/math.tan(math.radians(60)), 6))  # 5.0 10.0
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Equilateral triangle](https://en.wikipedia.org/wiki/Equilateral_triangle)

## A20 | msq | Arithmetic · average speed | a;c | part=A note="CMI's answer sheet on page 1 of its solutions prints (a),(d), but its own worked solution for this question says (a) and (c) and computes the dog's speed as about 0.262 m/s. We follow the worked solution, which agrees with our working."
A straight path $AB$ in a park is 100 m long, and a semicircular walkway joins $A$ to $B$ with its centre at the midpoint of $AB$. A woman walks straight from $A$ to $B$ while her dog runs along the semicircle; they start together and arrive together, and the woman takes 10 minutes. Which statements are true?
- The woman's average speed is between 0.15 and 0.17 m/s.
- The woman's average speed is between 0.17 and 0.20 m/s.
- The dog's average speed is between 0.25 and 0.27 m/s.
- The dog's average speed is between 0.27 and 0.30 m/s.

### Method 1: Shortcut, same time, so speeds are in the ratio of the distances
1. Time is 10 min = 600 s. The woman's speed is $100/600 \approx 0.1667$ m/s, inside $(0.15, 0.17)$: (a) true, (b) false.
2. The semicircle has radius 50 m, so its length is $50\pi \approx 157.1$ m.
3. The dog's speed is $157.1/600 \approx 0.2618$ m/s, that is $\frac{\pi}{2}$ times the woman's. It lies inside $(0.25, 0.27)$: (c) true, (d) false. **Answer (a) and (c).**

### Check it by computer
```python
import math
print(round(100/600, 4), round(50*math.pi/600, 4))  # 0.1667 0.2618
```

### Sources
- [Lesson: Time, speed and distance](/lessons/time-speed-distance)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2022-solutions.pdf)

## B1 | num | Probability · Bayes' theorem | 0.330..0.331 | part=B hint="Type the probability as a decimal to three places."
Climbers reach the top of Mount Chernoff by exactly one of three approaches. Approach I is used in 40% of attempts, Approach II and Approach III in 30% each. A climber gets lost in 10% of Approach I attempts, 15% of Approach II attempts and 17% of Approach III attempts. One day a climber is reported lost. What is the probability that she took Approach II?

### Method 1: Shortcut, Bayes with a tree of three branches
1. Probability of getting lost by each route: I gives $0.4 \times 0.10 = 0.040$, II gives $0.3 \times 0.15 = 0.045$, III gives $0.3 \times 0.17 = 0.051$.
2. Total probability of getting lost: $0.040 + 0.045 + 0.051 = 0.136$.
3. $P(\text{II} \mid \text{lost}) = \frac{0.045}{0.136} = \frac{45}{136} \approx 0.331$. **Answer: $45/136 \approx 0.331$.**

### Method 2: Think of 1000 attempts
1. 400 use I and 40 of them get lost; 300 use II and 45 get lost; 300 use III and 51 get lost.
2. Of the 136 lost climbers, 45 took Approach II: $45/136 \approx 0.331$.

### Check it by computer
```python
from fractions import Fraction as F
lost = {"I": F(4, 10)*F(10, 100), "II": F(3, 10)*F(15, 100), "III": F(3, 10)*F(17, 100)}
p = lost["II"] / sum(lost.values())
print(p, float(p))  # 45/136 0.3308...
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Bayes' theorem](https://en.wikipedia.org/wiki/Bayes%27_theorem)

## B2 | num | Data interpretation · weighted outage rate | 2.8 | part=B hint="Type the percentage without the % sign. The chart values are given in words in the question."
A dashboard is served by one of three servers at a time, the other two waiting on standby; an outage is time during which the serving machine fails, and it is blamed on that machine. Over 365 days: Figure (a), a bar chart, shows each server's outage as a percentage of the time that server was serving: Server 1 1%, Server 2 5%, Server 3 3%. Figure (b), a pie chart, shows each server's share of the total serving time: Server 1 40%, Server 2 30%, Server 3 30%. Express the total outage caused by all three servers as a percentage of the whole period.

### Method 1: Shortcut, a weighted average of the three rates
1. Server 1 is in charge 40% of the time and fails for 1% of that: $0.40 \times 0.01 = 0.004$ of the year.
2. Server 2: $0.30 \times 0.05 = 0.015$. Server 3: $0.30 \times 0.03 = 0.009$.
3. Total: $0.004 + 0.015 + 0.009 = 0.028$, that is 2.8%. The tempting shortcut of averaging 1%, 5% and 3% to get 3% ignores that the servers are in use for different lengths of time. **Answer: 2.8%.**

### Check it by computer
```python
share, rate = [0.4, 0.3, 0.3], [0.01, 0.05, 0.03]
print(round(100*sum(s*r for s, r in zip(share, rate)), 4))  # 2.8
```

### Sources
- [Lesson: Data interpretation](/lessons/data-interpretation)
- [Law of total probability](https://en.wikipedia.org/wiki/Law_of_total_probability)

## B3 | num | Data interpretation · expected outage hours | 245.2..245.3 | part=B hint="Type the number of hours, to one decimal place. Uses the data of the previous question."
With the same server data (outage rates 1%, 5%, 3% of serving time; serving shares 40%, 30%, 30%), what is the expected number of hours of outage in a year of 365 days?

### Method 1: Shortcut, 2.8% of the hours in a year
1. From the previous question, outages fill 2.8% of the time.
2. A year has $365 \times 24 = 8760$ hours.
3. $0.028 \times 8760 = 245.28$ hours, about 245 hours (a little over 10 days). **Answer: about 245.3 hours.**

### Check it by computer
```python
print(round(0.028 * 365 * 24, 2))  # 245.28
```

### Sources
- [Lesson: Data interpretation](/lessons/data-interpretation)
- [Expected value](https://en.wikipedia.org/wiki/Expected_value)

## B4 | num | Probability · joint probability from a chart | 0.004 | part=B hint="Type the probability as a decimal."
With the same server data, a customer looks at the dashboard at a random moment of the year. What is the probability that there is an outage at that moment and that Server 1 is the server in charge?

### Method 1: Shortcut, multiply the share by the failure rate
1. $P(\text{Server 1 in charge}) = 0.4$ and $P(\text{outage} \mid \text{Server 1}) = 0.01$.
2. $P(\text{outage and Server 1}) = 0.4 \times 0.01 = 0.004$. This is a joint probability, not the conditional 0.01 and not Server 1's share of outages (that is the next question). **Answer: 0.004.**

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Conditional probability](https://en.wikipedia.org/wiki/Conditional_probability)

## B5 | num | Probability · which server caused the outage | 0.142..0.143 | part=B hint="Type the probability as a decimal to three places."
With the same server data, an alert reports that an outage has happened. What is the probability that Server 1 caused it?

### Method 1: Shortcut, Server 1's slice of the 2.8%
1. Outage with Server 1 in charge has probability 0.004 (previous question); an outage of any kind has probability 0.028.
2. $P(\text{Server 1} \mid \text{outage}) = \frac{0.004}{0.028} = \frac17 \approx 0.1429$.
3. Server 2 gives $0.015/0.028 \approx 0.536$ and Server 3 $0.009/0.028 \approx 0.321$, and the three add to 1. **Answer: $1/7 \approx 0.143$.**

### Check it by computer
```python
from fractions import Fraction as F
joint = [F(4, 10)*F(1, 100), F(3, 10)*F(5, 100), F(3, 10)*F(3, 100)]
print([str(j/sum(joint)) for j in joint])  # ['1/7', '15/28', '9/28']
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Bayes' theorem](https://en.wikipedia.org/wiki/Bayes%27_theorem)

## B6 | num | Combinatorics · choosing questions | 180 | part=B
A paper has 5 questions in Part A, 4 in Part B and 3 in Part C. A candidate must choose exactly 3 from Part A, exactly 2 from Part B and exactly 2 from Part C. In how many ways can she choose?

### Method 1: Shortcut, multiply independent choices
1. Part A: $\binom53 = 10$ ways. Part B: $\binom42 = 6$. Part C: $\binom32 = 3$.
2. The three choices are independent, so multiply: $10 \times 6 \times 3 = 180$. **Answer: 180.**

### Check it by computer
```python
from math import comb
print(comb(5, 3) * comb(4, 2) * comb(3, 2))  # 180
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Rule of product](https://en.wikipedia.org/wiki/Rule_of_product)

## B7 | long | Statistics · central limit theorem | - | part=B
Weekly car sales at a dealership have mean 10 and variance 144. An audit takes 36 weekly figures at random (the sample mean is 10 and the sample variance 144); assume 36 is large enough for the central limit theorem. Use $\Phi(-2) = 0.02$, $\Phi(-1) = 0.16$, $\Phi(0) = 0.5$, $\Phi(1) = 0.84$, $\Phi(2) = 0.98$. (a) Find the probability that the average weekly sales in the sample is more than 8. (b) Find the total number of sales over the 36 sampled weeks.

### Method 1: Shortcut, the sample mean has standard deviation $12/\sqrt{36} = 2$
1. One week's sales have standard deviation $\sqrt{144} = 12$. The mean of 36 weeks has standard deviation $12/\sqrt{36} = 2$, and by the central limit theorem it is roughly normal with mean 10.
2. (a) $P(\bar X > 8) = P\left(Z > \frac{8 - 10}{2}\right) = P(Z > -1) = 1 - \Phi(-1) = 1 - 0.16 = 0.84$.
3. The common slip is to divide by 12 instead of 2, which gives $P(Z > -1/6)$ and a much smaller answer.
4. (b) Total = number of weeks × sample mean $= 36 \times 10 = 360$. **Answer: (a) 0.84; (b) 360.**

### Check it by computer
```python
from scipy.stats import norm
print(round(1 - norm.cdf((8 - 10) / (12 / 36**0.5)), 4), 36 * 10)  # 0.8413 (table value 0.84) 360
```

### Sources
- [Lesson: Central limit theorem](/lessons/central-limit-theorem)
- [Central limit theorem](https://en.wikipedia.org/wiki/Central_limit_theorem)

## B8 | long | Statistics · sampling distribution of the mean | - | part=B
Same setting as the previous question (weekly sales with mean 10 and standard deviation 12, averages taken over 36 weeks). Say whether each statement is correct, with a short reason. (a) The probability that the average weekly sales is more than 8 and less than 14 equals $\int_8^{14} \frac{1}{12\sqrt{2\pi}} \exp\left(-\frac12\left(\frac{u - 10}{12}\right)^2\right) du$. (b) The probability that the average weekly sales is 10 or more is 50%.

### Method 1: Shortcut, use the right spread for an average
1. (a) The average of 36 weeks is approximately normal with mean 10 and standard deviation $12/\sqrt{36} = 2$, not 12. The integrand should be $\frac{1}{2\sqrt{2\pi}} \exp\left(-\frac12\left(\frac{u - 10}{2}\right)^2\right)$. With 12 the integral is only about 0.20, while the correct value is $\Phi(2) - \Phi(-1) \approx 0.82$. So (a) is incorrect.
2. (b) The normal distribution of the average is symmetric about its mean 10, so the probability of being at or above 10 is exactly one half. So (b) is correct.
3. Note: CMI's solution reads (b) as a statement about the weekly average, as here. **Answer: (a) incorrect; (b) correct.**

### Check it by computer
```python
from scipy.stats import norm
print(round(norm.cdf(14, 10, 12) - norm.cdf(8, 10, 12), 3), round(norm.cdf(14, 10, 2) - norm.cdf(8, 10, 2), 3), 1 - norm.cdf(10, 10, 2))
# 0.197 0.819 0.5
```

### Sources
- [Lesson: Central limit theorem](/lessons/central-limit-theorem)
- [Normal distribution](https://en.wikipedia.org/wiki/Normal_distribution)

## B9 | long | Mechanics · meetings on a circular track | - | part=B
Two particles start together from a point A on a circular track at time 0 and move in opposite directions. The first moves at a steady 10 m/s. The second starts from rest and speeds up by 2 m/s every second (constant acceleration 2 m/s²). At their first meeting they pass through each other without changing their motion, and their second meeting (after time 0) happens at A. (a) Find the length of the track. (b) Find the time of the first meeting.

### Method 1: Shortcut, at the second meeting each has done exactly one lap
1. In time $t$ the first particle covers $10t$ and the second $\frac12 \cdot 2 \cdot t^2 = t^2$. Moving towards each other, they meet each time their combined distance grows by one lap $L$.
2. Second meeting at time $t_2$: $10t_2 + t_2^2 = 2L$. Both are back at A, so each has covered a whole number of laps; the two counts are at least 1 and add to 2, so each has done exactly one lap: $10t_2 = L$ and $t_2^2 = L$.
3. Then $t_2^2 = 10t_2$, so $t_2 = 10$ s and $L = 100$ m.
4. First meeting: $10t_1 + t_1^2 = 100$, so $t_1 = -5 + \sqrt{125} = 5(\sqrt5 - 1) \approx 6.18$ s. **Answer: (a) 100 m; (b) $5(\sqrt5 - 1) \approx 6.18$ s.**

### Check it by computer
```python
import sympy as sp
t = sp.symbols("t", positive=True)
L = 100
print(sp.solve(10*t + t**2 - L, t), [sp.N(s, 4) for s in sp.solve(10*t + t**2 - L, t)])  # 5(sqrt5 - 1) ~ 6.180
print(sp.solve(10*t + t**2 - 2*L, t), 10*10 % L, 10**2 % L)  # t2 = 10; both back at A
```

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Equations of motion](https://en.wikipedia.org/wiki/Equations_of_motion)

## B10 | long | Discrete mathematics · words and equivalence classes | - | part=B
Words are strings of 0s and 1s. You may repeatedly, in any order: replace a block 101 by 0; replace a block 010 by 1; replace a 0 by 101; replace a 1 by 010. Two words are equivalent if one can be turned into the other this way (for example 1011 is equivalent to 01). A word has a shorter description if some strictly shorter word is equivalent to it. (a) True or false: every word has a unique shortest word in its class. (b) How many three-letter words are there that have no shorter description and that lie in different classes from each other?

### Method 1: Shortcut, one example for (a), an invariant for (b)
1. Every move changes the length by exactly 2, and no move can leave an empty word, so a word of length 1 or 2 has no shorter description.
2. (a) Take 1010. Replacing its first three letters 101 by 0 gives 00; replacing its last three letters 010 by 1 gives 11. Both have length 2, so both are shortest words of the same class, and the statement is **false**.
3. (b) 101 and 010 shrink to 0 and 1, so they have shorter descriptions. The other six words are 000, 001, 011, 100, 110 and 111.
4. They fall into two groups. 000 → 00101 (last 0 to 101) → 011 (the block 010 to 1), and 000 → 10100 → 110 in the same way. 111 → 01011 (first 1 to 010) → 001 (the block 101 to 0), and 111 → 11010 → 100. So {000, 011, 110} lie in one class and {001, 100, 111} in one class.
5. To separate them, send 0 to the quaternion $i$, 1 to $j$, and a word to the product of its letters in order. The moves keep this product, because $jij = i$ and $iji = j$. Now 000 gives $i^3 = -i$ and 111 gives $j^3 = -j$, while the only shorter words of odd length, 0 and 1, give $i$ and $j$. So the two classes are different and neither contains a shorter word. **Answer: (a) false; (b) two, for example 000 and 111.**

### Check it by computer
```python
from itertools import product
def moves(w, cap=9):
    for k in range(len(w)):
        if w[k:k+3] == "101": yield w[:k] + "0" + w[k+3:]
        if w[k:k+3] == "010": yield w[:k] + "1" + w[k+3:]
        if len(w) + 2 <= cap:
            yield w[:k] + ("101" if w[k] == "0" else "010") + w[k+1:]
def cls(w):
    seen, todo = {w}, [w]
    while todo:
        for y in moves(todo.pop()):
            if y not in seen:
                seen.add(y); todo.append(y)
    return frozenset(seen)
c = cls("1010"); print(sorted(x for x in c if len(x) == 2))          # ['00', '11']
ok = {cls("".join(t)) for t in product("01", repeat=3) if min(map(len, cls("".join(t)))) == 3}
print(len(ok))                                                        # 2
```

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [Quaternion group](https://en.wikipedia.org/wiki/Quaternion_group)

## B11 | long | Combinatorics · tiling with a colouring argument | - | part=B
You have many T-shaped tiles, each made of four unit squares (three in a row with one more on top of the middle one), and square tiles made of four unit squares in a $2 \times 2$ block; the unit squares are the size of the chessboard's squares. Tiles may not overlap, go off the board or be broken. (a) Can an $8 \times 8$ chessboard be covered with 16 T-shaped tiles? Why? (b) Can it be covered with 15 T-shaped tiles and one square tile? Why?

### Method 1: Shortcut, tile a $4 \times 4$ block for (a); count colours for (b)
1. (a) Four T-tiles fill a $4 \times 4$ block: put one T along the top row pointing down (cells of row 1 columns 1 to 3, plus row 2 column 2), one along the right column pointing left (column 4 rows 1 to 3, plus row 2 column 3), one along the bottom row pointing up (row 4 columns 2 to 4, plus row 3 column 3) and one along the left column pointing right (column 1 rows 2 to 4, plus row 3 column 2). These 16 cells are all different, so the block is filled.
2. The $8 \times 8$ board is four such blocks, so 16 T-tiles cover it. **Yes.**
3. (b) Colour the board as a chessboard: 32 black and 32 white squares. A $2 \times 2$ square tile always covers 2 black and 2 white.
4. A T-tile covers three squares in a row, which alternate in colour, plus the square next to the middle one, which is the other colour from the middle. So it covers 3 of one colour and 1 of the other: it changes the difference "black minus white" by $+2$ or $-2$.
5. Fifteen T-tiles add up fifteen terms, each $\pm 2$. A sum of an odd number of $\pm 2$ terms is $2 \times (\text{odd number})$, never 0. But the board needs black minus white $= 0$ from the T-tiles (the square tile contributes 0). So it is impossible. **Answer: (a) yes; (b) no.**

### Check it by computer
```python
cells = lambda pts: {(r, c) for r, c in pts}
block = [cells([(0, 0), (0, 1), (0, 2), (1, 1)]), cells([(0, 3), (1, 3), (2, 3), (1, 2)]),
         cells([(3, 1), (3, 2), (3, 3), (2, 2)]), cells([(1, 0), (2, 0), (3, 0), (2, 1)])]
print(len(set().union(*block)) == 16)   # four T-tiles fill the 4x4 block
imbalance = [sum(1 if (r + c) % 2 == 0 else -1 for r, c in t) for t in block]
print(imbalance)                         # each T gives +2 or -2
```

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)
- [Tetromino](https://en.wikipedia.org/wiki/Tetromino)

## B12 | long | Probability · symmetry in random orderings | - | part=B
A bank's captcha is five distinct letters chosen uniformly at random. (a) In the first version the letters come from the 26 lower-case letters a to z. What is the probability that the first two letters are in increasing alphabetical order (as in "vxztr"), and why? (b) In a later version each letter may be upper or lower case, drawn from the 52 symbols a to z and A to Z, but the same letter never appears in both cases in one captcha; alphabetical order ignores case (so "VxPTr" and "vXptR" both start in increasing order). What is the probability now, and why?

### Method 1: Shortcut, swapping the first two letters pairs up the captchas
1. (a) Pair each captcha with the one that has its first two letters swapped. This is a one-to-one pairing of equally likely captchas.
2. The first two letters are different, so exactly one captcha in each pair starts in increasing order. Hence the probability is exactly $\frac12$.
3. (b) The same swap works. Because a letter cannot appear in both cases, the first two letters are different letters of the alphabet, so ignoring case one of them comes first, and again exactly one captcha of each pair starts in increasing order. The probability is $\frac12$. **Answer: (a) 1/2; (b) 1/2.**

### Check it by computer
```python
import random
random.seed(0)
up = lambda: sum(1 for _ in range(100000) if (lambda s: s[0].lower() < s[1].lower())(
    [random.choice([ch, ch.upper()]) for ch in random.sample("abcdefghijklmnopqrstuvwxyz", 5)]))
print(round(up() / 100000, 2))  # about 0.5
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)
- [Exchangeable random variables](https://en.wikipedia.org/wiki/Exchangeable_random_variables)

## B13 | num | Sets · inclusion and exclusion | 20 | part=B
Of 40 bicycle gears, 28 are broken or rusted but not both, 6 are neither rusted nor broken, and the number of broken gears equals the number of rusted gears. How many gears are rusted?

### Method 1: Shortcut, fill in the Venn diagram
1. Both broken and rusted: $40 - 28 - 6 = 6$.
2. Broken only and rusted only add to 28, and broken = rusted means broken only = rusted only = 14.
3. Rusted = rusted only + both $= 14 + 6 = 20$. **Answer: 20.**

### Check it by computer
```python
print([r for r in range(41) if 2*(r - (40 - 28 - 6)) == 28])  # [20]
```

### Sources
- [Lesson: Venn diagrams](/lessons/venn-diagrams)
- [Inclusion–exclusion principle](https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle)

## B14 | long | Programming · tracing XOR | - | part=B
A function foo(A, B, lenA, lenB) sets acc = 0, then for each element of A in turn sets acc = A[i] ^ acc (where ^ is bitwise XOR: for example 3 ^ 4 = 7 and 9 ^ 5 = 12), prints acc, then does the same with each element of B, continuing from the current acc, and prints acc again. What two values does foo(A, B, 5, 6) print for A = [1, 3, 3, 5, 5] and B = [9, 5, 5, 3, 3, 1]?

### Method 1: Shortcut, equal values cancel under XOR
1. XOR is associative and commutative, $x \wedge x = 0$ and $x \wedge 0 = x$ (writing $\wedge$ for XOR here). So a running XOR keeps only the values that occur an odd number of times.
2. After A: the 3s and 5s cancel in pairs, leaving 1. First print: **1**.
3. Then B: the 5s and 3s cancel, leaving $1 \wedge 9 \wedge 1 = 9$. Second print: **9**. **Answer: 1, then 9.**

### Check it by computer
```python
from functools import reduce
A, B = [1, 3, 3, 5, 5], [9, 5, 5, 3, 3, 1]
acc = reduce(lambda a, b: a ^ b, A, 0); print(acc)
acc = reduce(lambda a, b: a ^ b, B, acc); print(acc)  # 1 then 9
```

### Sources
- [Lesson: Boolean algebra and K-maps](/lessons/boolean-algebra-k-maps)
- [Exclusive or](https://en.wikipedia.org/wiki/Exclusive_or)

## B15 | num | Programming · merge-style common element | 7 | part=B
A function foo(A, B, lenA, lenB) starts with i = 0 and j = 0 and repeats lenA + lenB times: if A[i] < B[j] it increases i; else if A[i] > B[j] it increases j; else it returns A[i]. If the loop finishes, it returns -1. What does foo(A, B, 7, 7) return for A = [2, 4, 6, 7, 8, 9, 10] and B = [1, 3, 5, 7, 9, 11, 13]?

### Method 1: Shortcut, it walks both sorted lists and stops at the first common value
1. Both arrays are sorted, and the loop always moves forward the pointer at the smaller value, as in merging. So it stops at the smallest value present in both, which is 7 (9 is common too, but comes later).
2. Trace: 2 > 1 (j = 1); 2 < 3 (i = 1); 4 > 3 (j = 2); 4 < 5 (i = 2); 6 > 5 (j = 3); 6 < 7 (i = 3); 7 = 7, return 7. That is 7 steps, well within the 14 allowed. **Answer: 7.**

### Check it by computer
```python
def foo(A, B):
    i = j = 0
    for _ in range(len(A) + len(B)):
        if A[i] < B[j]: i += 1
        elif A[i] > B[j]: j += 1
        else: return A[i]
    return -1
print(foo([2, 4, 6, 7, 8, 9, 10], [1, 3, 5, 7, 9, 11, 13]))  # 7
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Merge algorithm](https://en.wikipedia.org/wiki/Merge_algorithm)

## B16 | long | Probability · geometric distribution | - | part=B
An array A holds $n$ distinct integers, and x is one of them. The function foo(A, x, n) repeatedly sets i = randInt(0, n), a uniformly random index from 0 to $n - 1$, until A[i] equals x, and then returns i. What is the expected number of calls to randInt in one run of foo?

### Method 1: Shortcut, waiting for a success of probability $1/n$
1. Each call hits the one position holding x with probability $1/n$, independently of earlier calls (indices can repeat).
2. The number of calls until the first hit is geometric with success probability $p = 1/n$, whose mean is $1/p$.
3. So the expected number of calls is $n$. (It is not about $n/2$, the answer for scanning without repeats.) **Answer: $n$.**

### Method 2: Set up an equation for the mean
1. Let $E$ be the expected number of calls. The first call always happens; with probability $1/n$ it succeeds, otherwise we are back where we started.
2. $E = 1 + \left(1 - \frac1n\right)E$, so $\frac{E}{n} = 1$ and $E = n$.

### Check it by computer
```python
import random
random.seed(1)
n, runs, total = 8, 100000, 0
for _ in range(runs):
    calls = 1
    while random.randrange(n) != 3:
        calls += 1
    total += calls
print(round(total / runs, 2))  # about 8.0
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Geometric distribution](https://en.wikipedia.org/wiki/Geometric_distribution)

## B17 | long | Probability · random graphs | - | part=B
A graph $G$ on vertices $v_1, \dots, v_{10}$ (no loops, no multiple edges) has each of the $\binom{10}{2}$ possible edges present independently with probability $\frac12$. A vertex is global if it is joined to every other vertex. (a) What is the probability that $v_1$ is global? (b) What is the expected number of global vertices?

### Method 1: Shortcut, indicators and linearity of expectation
1. (a) $v_1$ is global when all 9 edges from it to the other vertices are present. These are independent, each with probability $\frac12$, so the probability is $\left(\frac12\right)^9 = \frac1{512}$.
2. (b) Let $I_k = 1$ when $v_k$ is global. Each $P(I_k = 1) = \frac1{512}$ by the same argument.
3. The number of global vertices is $I_1 + \dots + I_{10}$, and expectation adds even though the $I_k$ are not independent: $10 \times \frac1{512} = \frac{10}{512} = \frac5{256} \approx 0.0195$. **Answer: (a) $(1/2)^9$; (b) $10 \times (1/2)^9$.**

### Check it by computer
```python
import random
from itertools import combinations
random.seed(2)
runs, g1, tot = 200000, 0, 0
for _ in range(runs):
    deg = [0]*10
    for a, b in combinations(range(10), 2):
        if random.random() < 0.5:
            deg[a] += 1; deg[b] += 1
    g1 += deg[0] == 9
    tot += sum(d == 9 for d in deg)
print(round(g1/runs, 4), round(tot/runs, 4), round(1/512, 4), round(10/512, 4))
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Erdős–Rényi model](https://en.wikipedia.org/wiki/Erd%C5%91s%E2%80%93R%C3%A9nyi_model)

## B18 | long | Number theory · sum and LCM | - | part=B
Two positive integers $a$ and $b$ have sum 48 and least common multiple 189. Find $a$ and $b$.

### Method 1: Shortcut, the gcd divides both 48 and 189
1. Write $d = \gcd(a, b)$, $a = dm$, $b = dn$ with $\gcd(m, n) = 1$. Then $a + b = d(m + n) = 48$ and $\operatorname{lcm}(a, b) = dmn = 189$.
2. Since $m + n$ and $mn$ share no common factor when $\gcd(m, n) = 1$, $d = \gcd(48, 189) = 3$.
3. So $m + n = 16$ and $mn = 63$: $m$ and $n$ are roots of $t^2 - 16t + 63 = 0$, that is 7 and 9.
4. $a = 21$, $b = 27$ (or the other way round). Check: $21 + 27 = 48$ and $\operatorname{lcm}(21, 27) = 189$. **Answer: 21 and 27.**

### Method 2: Divisors of 189
1. $189 = 3^3 \times 7$, and both numbers must divide 189: 1, 3, 7, 9, 21, 27, 63, 189.
2. The only pair adding to 48 is 21 and 27, and their LCM is indeed 189.

### Check it by computer
```python
from math import lcm
print([(a, 48 - a) for a in range(1, 25) if lcm(a, 48 - a) == 189])  # [(21, 27)]
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Least common multiple](https://en.wikipedia.org/wiki/Least_common_multiple)

## B19 | long | Linear algebra · skew-symmetric determinants | - | part=B
A real $n \times n$ matrix is skew-symmetric if $a_{ij} = -a_{ji}$ for all $i, j$; recall that $\det A = \det A^T$. (a) True or false, with a reason: if $n$ is odd, every $n \times n$ skew-symmetric matrix has determinant 0. (b) Give a $2 \times 2$ skew-symmetric matrix with non-zero determinant.

### Method 1: Shortcut, $\det(-A) = (-1)^n \det A$
1. (a) Skew-symmetric means $A^T = -A$. Taking determinants, $\det A = \det A^T = \det(-A) = (-1)^n \det A$.
2. For odd $n$ this says $\det A = -\det A$, so $\det A = 0$. The statement is **true**.
3. (b) For $n = 2$ the sign factor is $+1$, so no contradiction arises. $A = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$ is skew-symmetric with $\det A = 0 \cdot 0 - (1)(-1) = 1 \ne 0$. **Answer: (a) true; (b) for example $\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$.**

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
M = rng.normal(size=(5, 5)); S = M - M.T
print(round(abs(np.linalg.det(S)), 10), np.linalg.det(np.array([[0, 1], [-1, 0]])))  # 0.0 1.0
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Skew-symmetric matrix](https://en.wikipedia.org/wiki/Skew-symmetric_matrix)

## B20 | long | Geometry · depth from stereo cameras | - | part=B hint="The diagram is described in words in the question."
Two cameras sit at points $C_1$ and $C_2$, a distance $b$ apart, on a line in the camera plane $H$. An image plane $H'$ is parallel to $H$, at distance $f$ from it, between the cameras and an object point $X$, which is at distance $z$ from $H$. The segments from $X$ to $C_1$ and $C_2$ cross $H'$ at $X_1$ and $X_2$. Lines $L_1$ and $L_2$ through $C_1$ and $C_2$ are perpendicular to $H$; $x_1$ is the distance from $L_1$ to $X_1$ and $x_2$ the distance from $L_2$ to $X_2$ (in the paper's sketch, $X$ lies beyond $C_2$, so both distances are measured the same way). Find the depth $z$ in terms of $f$, $b$ and the disparity $|x_1 - x_2|$.

### Method 1: Shortcut, two pairs of similar triangles
1. Let $x$ be the distance from $L_1$ to $X$ (measured parallel to $H$). The triangle $C_1$, $X_1$, foot on $L_1$ is similar to the triangle $C_1$, $X$, foot on $L_1$, so $\frac{x_1}{f} = \frac{x}{z}$.
2. Measured from $L_2$, $X$ is at distance $x - b$, and in the same way $\frac{x_2}{f} = \frac{x - b}{z}$.
3. Subtract: $\frac{x_1 - x_2}{f} = \frac{b}{z}$.
4. So $z = \frac{b f}{|x_1 - x_2|}$: the nearer the object, the bigger the disparity. **Answer: $z = \dfrac{bf}{|x_1 - x_2|}$.**

### Check it by computer
```python
b, f, X, z = 0.5, 0.03, 1.7, 4.0           # any sample numbers
x1, x2 = f * X / z, f * (X - b) / z         # where the rays cross the image plane
print(round(b * f / abs(x1 - x2), 10))      # 4.0, the depth we started with
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Binocular disparity](https://en.wikipedia.org/wiki/Binocular_disparity)
