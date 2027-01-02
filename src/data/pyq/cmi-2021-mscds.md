---
id: cmi-2021-mscds
exam: cmi
year: 2021
subject: Data Science (M.Sc.)
title: CMI 2021, M.Sc. Data Science entrance
paper: https://www.cmi.ac.in/admissions/sample-qp/mscds2021.pdf
source: official
status: verified
key: Checked against CMI's own solutions (https://www.cmi.ac.in/admissions/sample-qp/mscds2021-solutions.pdf); every Part A answer and every final result in Part B that the solutions give agrees with them.
marking: Part A has 20 multiple-choice questions; each may have one or more right options, and a question scores only if you mark all the right ones and no wrong one (no partial credit). Part A is a screening test. Part B has 20 short-answer questions, each answered with a short explanation; it is graded only if you clear the Part A cut-off, and both parts count in the final decision. The paper does not print marks per question or the time allowed.
notes: The exam was held on 1 August 2021. Questions are restated in our own words; open the official paper for the exact wording and figures. The two bar charts (Part A, questions 14 and 15) and the interest-rate chart (Part B, questions 12 and 13) are given here as tables read from the paper. Part B answers are model solutions written by us; CMI's own solutions are linked above.
---

## A1 | mcq | Algorithms · longest common subsequence | c | part=A note="One line of CMI's solution names option (b), but its working gives 14 and its answer list gives (c)."
Take the strings $S_1 = $ CORONAVIRUS and $S_2 = $ SARSCOVID. Let $x$ be the length of a longest common subsequence of $S_1$ and $S_2$ (the letters keep their order but need not be next to each other), and let $y$ be the number of different common subsequences of that length $x$. What is $x + 5y$?
- 13
- 15
- 14
- 16

### Method 1: Shortcut, follow the letters of the shorter string
1. $S_2 = $ S A R S C O V I D. The letters of $S_2$ that also occur in $S_1$ are S, A, R, C, O, V, I.
2. In $S_1 = $ C O R O N A V I R U S, the block "O V I" appears in that order (O at place 2 or 4, V at 7, I at 8), and in $S_2$ it sits at places 6, 7, 8. So any common subsequence ending in O, V, I can be extended only by a letter that comes before O in both strings.
3. Before the O in $S_2$ come S, A, R, S, C. Before an O in $S_1$ come C (place 1) and R (place 3, before the O at place 4). So COVI and ROVI are both common subsequences of length 4.
4. Could a fifth letter fit in front? It must come before O in both strings. Before the second O of $S_1$ stand C, O, R; before the O of $S_2$ stand S, A, R, S, C. The only shared letters are C and R, and their order is reversed (C before R in $S_1$, R before C in $S_2$), so only one of them fits. A common subsequence that skips O V I is even shorter (the check below tries every case). So $x = 4$ and $y = 2$: COVI and ROVI.
5. $x + 5y = 4 + 10 = 14$. **Answer (c).** The usual slip is to count COVI twice because CORONAVIRUS has two O's before the V; $y$ counts different strings, so COVI counts once. Counting it twice gives $4 + 15 = 19$, and missing ROVI gives $9$; the other options come from no valid pair $(x, y)$.

### Check it by computer
```python
from itertools import combinations
s1, s2 = "CORONAVIRUS", "SARSCOVID"
def subs(s, k): return {"".join(c) for c in combinations(s, k)}
for k in range(len(s2), 0, -1):
    common = subs(s1, k) & subs(s2, k)
    if common:
        print(k, sorted(common), k + 5 * len(common))  # 4 ['COVI', 'ROVI'] 14
        break
```

### Sources
- [Lesson: Greedy, divide and conquer, dynamic programming](/lessons/greedy-divide-dp)
- [Longest common subsequence](https://en.wikipedia.org/wiki/Longest_common_subsequence)

## A2 | mcq | Algebra · roots of a quartic | b | part=A
Which list gives the four roots of $p(x) = x^4 - 2x^3 - 2x^2 + 8x - 8$?
- $1, -1, 2, 2 + 3i$
- $1 + i, 1 - i, 2, -2$
- $1, -1 + i, 2, 2 + 3i$
- $1 + i, -1 + i, 2, -2$

### Method 1: Shortcut, real coefficients force conjugate pairs
1. $p$ has real coefficients, so non-real roots come in conjugate pairs. Options (a) and (c) contain $2 + 3i$ without $2 - 3i$, and (d) contains $1 + i$ without $1 - i$. Only (b) survives.
2. Confirm: $p(2) = 16 - 16 - 8 + 16 - 8 = 0$ and $p(-2) = 16 + 16 - 8 - 16 - 8 = 0$, so $x^2 - 4$ divides $p$.
3. Dividing, $p(x) = (x^2 - 4)(x^2 - 2x + 2)$, and $x^2 - 2x + 2 = 0$ gives $x = 1 \pm i$. **Answer (b).**

### Check it by computer
```python
import numpy as np
print(np.round(np.roots([1, -2, -2, 8, -8]), 6))  # -2, 2, 1+1j, 1-1j
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Complex conjugate root theorem](https://en.wikipedia.org/wiki/Complex_conjugate_root_theorem)

## A3 | mcq | Programming · maximum subarray sum (Kadane) | a | part=A
The function `foo(A, n)` (array indexed from 0) sets `m = A[0]` and `x = 0`, then for `i` from 0 to `n-1` does: `x = x + A[i]`; if `m < x` then `m = x`; if `x < 0` then `x = 0`. It returns `m`. What does `foo(A, 10)` return for `A = [-12, -3, 5, 10, 8, -16, -23, 12, -5, 7]`?
- 23
- 17
- $-17$
- 35

### Method 1: Shortcut, this is Kadane's algorithm: the largest sum of a contiguous block
1. `x` is the best sum of a block ending at position `i` (reset to 0 when it turns negative), and `m` keeps the largest value seen. So `foo` returns the maximum sum of a contiguous block.
2. The positive stretch $5 + 10 + 8 = 23$ is followed by $-16, -23$, which wipe it out. The later stretch $12 - 5 + 7 = 14$ is smaller.
3. Joining the two stretches would add $-16 - 23 = -39$, a loss. So the best block is $[5, 10, 8]$ with sum 23. **Answer (a).** Option (d) 35 adds the two stretches while ignoring the negatives between them; (b) and (c) come from slips with the early negatives.

### Method 2: Trace the loop
1. $x$: $-12 \to 0$, $-3 \to 0$, then $5, 15, 23$ ($m$ becomes 23), then $7$, then $-16 \to 0$, then $12, 7, 14$.
2. $m$ never goes above 23. **Answer (a).**

### Check it by computer
```python
A = [-12, -3, 5, 10, 8, -16, -23, 12, -5, 7]
m, x = A[0], 0
for a in A:
    x += a
    if m < x: m = x
    if x < 0: x = 0
print(m)  # 23
```

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)
- [Maximum subarray problem](https://en.wikipedia.org/wiki/Maximum_subarray_problem)

## A4 | mcq | Arithmetic · averages | d | part=A
A student averages 80 over her first four Mathematics tests and 88 over her first five Physics tests. What must she score in her next test in each subject to raise the Mathematics average to 82 and the Physics average to 89?
- 92 in Mathematics and 100 in Physics
- 86 in Mathematics and 90 in Physics
- 88 in Mathematics and 92 in Physics
- 90 in Mathematics and 94 in Physics

### Method 1: Shortcut, the new score must cover the rise for every test
1. Mathematics: to lift four tests by 2 each and score 82 on the fifth, she needs $82 + 4 \times 2 = 90$.
2. Physics: to lift five tests by 1 each and score 89 on the sixth, she needs $89 + 5 \times 1 = 94$. **Answer (d).**

### Method 2: Totals
1. Mathematics: the total must go from $4 \times 80 = 320$ to $5 \times 82 = 410$, a score of 90.
2. Physics: from $5 \times 88 = 440$ to $6 \times 89 = 534$, a score of 94. The other options fail at least one of these totals.

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)
- [Arithmetic mean](https://en.wikipedia.org/wiki/Arithmetic_mean)

## A5 | mcq | Data structures · counting binary trees | c | part=A
A binary tree has one root; each node may have a left child, a right child, both or neither, and a left child is different from a right child. There are five different binary trees with three nodes. How many different binary trees have four nodes?
- 13
- 15
- 14
- 30

### Method 1: Shortcut, the counts are the Catalan numbers
1. Let $T(n)$ be the number of binary trees with $n$ nodes. Choose how many of the other $n - 1$ nodes go into the left subtree: $T(n) = \sum_{k=0}^{n-1} T(k)\,T(n-1-k)$, with $T(0) = 1$.
2. $T(1) = 1$, $T(2) = 2$, $T(3) = 2 + 1 + 2 = 5$ (matches the paper), and $T(4) = T(0)T(3) + T(1)T(2) + T(2)T(1) + T(3)T(0) = 5 + 2 + 2 + 5 = 14$.
3. These are the Catalan numbers $\frac{1}{n+1}\binom{2n}{n}$: for $n = 4$, $\frac{1}{5}\binom{8}{4} = 14$. **Answer (c).** The other options come from slips in the sum, such as forgetting that an empty subtree counts as one choice.

### Check it by computer
```python
from math import comb
T = [1]
for n in range(1, 5):
    T.append(sum(T[k] * T[n - 1 - k] for k in range(n)))
print(T, comb(8, 4) // 5)  # [1, 1, 2, 5, 14] 14
```

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)
- [Catalan number](https://en.wikipedia.org/wiki/Catalan_number)

## A6 | mcq | Programming · bitwise XOR | d | part=A
The function `foo(A, n)` sets `x = 0` and then, for `i` from 0 to `n-1`, sets `x = A[i] ^ x`, where `^` is bitwise exclusive OR; it returns `x`. What does `foo(A, 5)` return for `A = [2, 3, 7, 2, 3]`?
- 0
- 2
- 3
- 7

### Method 1: Shortcut, equal values cancel under XOR
1. XOR is commutative and associative, $a \wedge a = 0$ and $a \wedge 0 = a$ (writing $\wedge$ for XOR here).
2. The 2s cancel and the 3s cancel, leaving $0 \wedge 7 = 7$. **Answer (d).** Option (a) assumes everything cancels; the single 7 has no partner.

### Check it by computer
```python
x = 0
for a in [2, 3, 7, 2, 3]:
    x ^= a
print(x)  # 7
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)
- [Exclusive or](https://en.wikipedia.org/wiki/Exclusive_or)

## A7 | msq | Probability · order of servicing | a;b | part=A
Fifteen telephones arrive at a service centre: 5 mobile, 6 cordless and 4 wired. They are numbered 1 to 15 at random, and this fixes the order of servicing. Which statements are correct?
- The probability that, of the first three serviced, the first and third are mobile and the second is not, is $\dfrac{5 \times 10 \times 4}{15 \times 14 \times 13}$.
- The probability that the first four serviced are all the wired phones is $1 \big/ \binom{15}{4}$.
- The probability that, after ten phones are serviced, only one of the three types remains, is $\binom{6}{5} \big/ \binom{15}{5}$.
- The probability that two phones of each type are among the first six serviced is $\left[\binom{5}{2} + \binom{6}{2} + \binom{4}{2}\right] \big/ \binom{15}{6}$.

### Method 1: Shortcut, count ordered or unordered choices consistently
1. (a): first phone mobile in 5 of 15 ways, second non-mobile in 10 of 14, third mobile in the 4 remaining mobiles of 13. The product $\frac{5 \cdot 10 \cdot 4}{15 \cdot 14 \cdot 13}$ is right.
2. (b): the set of the first four is a uniformly random 4-subset of the 15, and exactly one subset is "all four wired". So $1/\binom{15}{4}$ is right.
3. (c): the last five phones form a random 5-subset. They are all one type if they are the 5 mobiles (1 way) or 5 of the 6 cordless ($\binom65 = 6$ ways); wired has only 4. The probability is $\frac{1 + 6}{\binom{15}{5}}$, so (c) misses the mobile case and is wrong.
4. (d): choosing 2 of each type is a product, $\binom52\binom62\binom42$, not a sum. Wrong. **Answer (a) and (b).**

### Check it by computer
```python
from math import comb
from fractions import Fraction as F
print(F(7, comb(15, 5)), F(comb(5,2)*comb(6,2)*comb(4,2), comb(15, 6)))  # true values for (c) and (d)
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Hypergeometric distribution](https://en.wikipedia.org/wiki/Hypergeometric_distribution)

## A8 | msq | Algebra · standard inequalities and facts | b;c;d | part=A
Which statements are true?
- For $k = 69597$ and positive reals $x_1, x_2, \dots$, the average of the $x_i$ is at most their geometric mean (the paper writes the arithmetic mean of $2^k$ numbers on the left and their geometric mean on the right).
- For any real $x, y, z$: $|x - z| \le |x - y| + |y - z|$.
- For $|r| < 1$: $\displaystyle\sum_{n=0}^{\infty} 37\, r^n = \frac{37}{1 - r}$.
- $n^3 - n$ is divisible by 3 for every positive integer $n$.

### Method 1: Shortcut, recall AM-GM, the triangle inequality and the geometric series
1. (a) reverses the AM-GM inequality, which says the arithmetic mean is at least the geometric mean, with equality only when all the numbers are equal. Taking unequal numbers (say one of them 2 and the rest 1) breaks (a). False.
2. (b) is the triangle inequality: $|x - z| = |(x - y) + (y - z)| \le |x - y| + |y - z|$. True.
3. (c) is the geometric series $\sum r^n = \frac{1}{1-r}$ for $|r| < 1$, multiplied by 37. True.
4. (d): $n^3 - n = (n-1)n(n+1)$ is a product of three consecutive integers, so one of them is a multiple of 3. True. **Answer (b), (c) and (d).**

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Inequality of arithmetic and geometric means](https://en.wikipedia.org/wiki/Inequality_of_arithmetic_and_geometric_means)

## A9 | msq | Linear algebra · row and column operations | d | part=A
For an arbitrary $n \times n$ matrix $A$, which statements are true?
- Swapping two rows of $A$ does not change its determinant.
- Swapping two rows of $A$ does not change its trace.
- Replacing every diagonal entry of $A$ by 1 does not change its determinant.
- Swapping two columns of $A$ changes the sign of its determinant.

### Method 1: Shortcut, test each claim on a $2 \times 2$ example
1. A swap of two rows, or of two columns, multiplies the determinant by $-1$. So (d) is true and (a) is false (it fails whenever $\det A \ne 0$).
2. Trace: swapping the rows of $I_2$ gives $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, trace 0 instead of 2. (b) is false.
3. (c): $A = 2I_2$ has determinant 4; with ones on the diagonal it becomes $I_2$, determinant 1. False. **Answer (d).**

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Determinant](https://en.wikipedia.org/wiki/Determinant)

## A10 | msq | Linear algebra · closure under multiplication | a;c | part=A
Let $A$ and $B$ be $n \times n$ matrices. If both have the property, does $AB$ have it too? Which properties are kept?
- Being upper triangular.
- Having every diagonal entry zero.
- Being diagonal.
- Being symmetric.

### Method 1: Shortcut, products of triangular or diagonal matrices stay so; find counterexamples for the rest
1. Upper triangular: $(AB)_{ij} = \sum_k a_{ik} b_{kj}$, and for $i > j$ every term has $k < i$ (so $a_{ik} = 0$) or $k \ge i > j$ (so $b_{kj} = 0$). Kept.
2. Diagonal: the product of diagonal matrices is diagonal with entries $a_{ii} b_{ii}$. Kept.
3. Zero diagonal: $A = B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ gives $AB = I$. Not kept.
4. Symmetric: $(AB)^T = B^T A^T = BA$, which need not equal $AB$. With $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ and $B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, $AB = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, not symmetric. Not kept. **Answer (a) and (c).**

### Check it by computer
```python
import numpy as np
A = np.array([[1, 0], [0, 0]]); B = np.array([[0, 1], [1, 0]])
print(A @ B, B @ B, sep="\n")  # not symmetric; zero-diagonal squared gives I
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Triangular matrix](https://en.wikipedia.org/wiki/Triangular_matrix)

## A11 | msq | Statistics · beta distribution | a;b | part=A
A proportion $X$ follows a beta distribution with density $f(x) = \dfrac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}\, x^{\alpha-1}(1-x)^{\beta-1}$ for $0 < x < 1$, where $\alpha, \beta > 0$ and $\alpha + \beta > 2$. Its mean is $\frac{\alpha}{\alpha+\beta}$ and its mode is $\frac{\alpha-1}{\alpha+\beta-2}$. Past data give mean $\frac14$ and mode $\frac15$. Write $c = \frac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}$. Which statements are correct?
- $\alpha = 3$ and $\beta = 9$.
- The probability that the proportion lies between 10% and 20% is $\int_0^{0.2} c\,x^{\alpha-1}(1-x)^{\beta-1}\,dx - \int_0^{0.1} c\,x^{\alpha-1}(1-x)^{\beta-1}\,dx$.
- The mean equals $\int_0^1 c\,x^{\alpha-1}(1-x)^{\beta-1}\,dx$.
- The probability that the proportion is below 20% is $1 - \int_{0.2}^{1} c\,x^{\alpha}(1-x)^{\beta}\,dx$.

### Method 1: Shortcut, solve the two equations, then check each integral against the definitions
1. Mean $\frac14$ gives $4\alpha = \alpha + \beta$, so $\beta = 3\alpha$. Mode $\frac15$ gives $5(\alpha - 1) = \alpha + 3\alpha - 2$, so $\alpha = 3$ and $\beta = 9$. (a) is true.
2. (b) is $F(0.2) - F(0.1)$, the probability of $0.1 < X < 0.2$. True.
3. (c) integrates the density alone, which gives 1, not the mean; the mean needs an extra factor $x$ in the integrand. False.
4. (d) uses the wrong powers $x^{\alpha}(1-x)^{\beta}$ instead of $x^{\alpha-1}(1-x)^{\beta-1}$, so the integral is not $P(X > 0.2)$. False. **Answer (a) and (b).**

### Check it by computer
```python
from scipy.stats import beta
print(beta.mean(3, 9), (3 - 1) / (3 + 9 - 2))    # 0.25 0.2
print(beta.cdf(0.2, 3, 9) - beta.cdf(0.1, 3, 9))  # about 0.293
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Beta distribution](https://en.wikipedia.org/wiki/Beta_distribution)

## A12 | msq | Probability · random functions | a;d | part=A
A function $f$ is chosen uniformly at random from all $10^{10}$ functions from $\{1, \dots, 10\}$ to itself. Let $p_1$ be the probability that exactly four elements map to 3 (that is, $f^{-1}(3)$ has four elements), and $p_2$ the probability that exactly six elements map to 2. Which are true?
- $p_1 > p_2$
- $p_1 < p_2$
- $p_1 = p_2$
- $p_1 = 3^4 p_2$

### Method 1: Shortcut, the two counts share a binomial coefficient
1. For $p_1$: choose which 4 of the 10 inputs go to 3, then send each of the other 6 inputs to one of the other 9 values: $p_1 = \binom{10}{4} 9^6 / 10^{10}$.
2. For $p_2$: $p_2 = \binom{10}{6} 9^4 / 10^{10}$.
3. $\binom{10}{4} = \binom{10}{6} = 210$, so $p_1/p_2 = 9^6/9^4 = 81 = 3^4$. Hence $p_1 > p_2$ and $p_1 = 3^4 p_2$. **Answer (a) and (d).** (b) and (c) contradict the ratio 81.

### Check it by computer
```python
from math import comb
p1 = comb(10, 4) * 9**6; p2 = comb(10, 6) * 9**4
print(p1 / p2)  # 81.0
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Binomial distribution](https://en.wikipedia.org/wiki/Binomial_distribution)

## A13 | mcq | Linear algebra · inverse of a Jordan block | b | part=A
For a nonzero real $a$, let $J = \begin{pmatrix} a & 1 & 0 \\ 0 & a & 1 \\ 0 & 0 & a \end{pmatrix}$. Which matrix is $J^{-1}$?
- $\begin{pmatrix} a^{-1} & a^{-2} & a^{-3} \\ 0 & a^{-1} & a^{-2} \\ 0 & 0 & a^{-1} \end{pmatrix}$
- $\begin{pmatrix} a^{-1} & -a^{-2} & a^{-3} \\ 0 & a^{-1} & -a^{-2} \\ 0 & 0 & a^{-1} \end{pmatrix}$
- $\begin{pmatrix} a^{-1} & 1 & 0 \\ 0 & a^{-1} & 1 \\ 0 & 0 & a^{-1} \end{pmatrix}$
- $\begin{pmatrix} a^{-1} & a^{-2} & 0 \\ 0 & a^{-1} & a^{-2} \\ 0 & 0 & a^{-1} \end{pmatrix}$

### Method 1: Shortcut, write $J = a(I + N/a)$ with $N^3 = 0$
1. $J = aI + N$, where $N$ has ones just above the diagonal, and $N^3 = 0$.
2. $(I + M)^{-1} = I - M + M^2$ when $M^3 = 0$. With $M = N/a$: $J^{-1} = \frac1a\left(I - \frac{N}{a} + \frac{N^2}{a^2}\right)$.
3. $N^2$ has a single 1 in the top-right corner. So the diagonal is $a^{-1}$, the next diagonal is $-a^{-2}$ and the corner is $a^{-3}$. **Answer (b).**
4. (a) has the wrong sign on $a^{-2}$: its product with $J$ has $2a^{-1}$ in place of 0 just above the diagonal. (c) and (d) also fail that check.

### Check it by computer
```python
import sympy as sp
a = sp.symbols('a', nonzero=True)
print(sp.Matrix([[a, 1, 0], [0, a, 1], [0, 0, a]]).inv())
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Jordan normal form](https://en.wikipedia.org/wiki/Jordan_normal_form)

## A14 | msq | Data interpretation · goals per match | b;d | part=A hint="The two bar charts are given as a table in the question."
In the 2019-20 English Premier League, 380 matches were played. The paper's bar charts show how many matches saw each number of goals by the home team and by the away team:

| Goals | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| Home team: matches | 84 | 125 | 99 | 47 | 16 | 8 | 0 | 1 | 0 |
| Away team: matches | 123 | 128 | 82 | 33 | 8 | 4 | 1 | 0 | 1 |

(No team scored 7 goals.) Which statements are correct?
- The home team's average goals per match is below 1.5, and the away team's is below 1.
- In all, 1034 goals were scored in the season.
- The probability that the away team scored no goal is 22.11%.
- The probability that the home team scored more than 3 goals is 6.6%.

### Method 1: Shortcut, weight each goal count by its number of matches
1. Home goals: $125 + 2 \cdot 99 + 3 \cdot 47 + 4 \cdot 16 + 5 \cdot 8 + 8 \cdot 1 = 576$, average $576/380 \approx 1.516 > 1.5$. So (a) already fails.
2. Away goals: $128 + 2 \cdot 82 + 3 \cdot 33 + 4 \cdot 8 + 5 \cdot 4 + 6 + 9 = 458$ (average about 1.21, also not below 1). Total $576 + 458 = 1034$: (b) is true.
3. Away team scoreless in 123 matches: $123/380 \approx 32.37\%$, not 22.11%. (c) is false.
4. Home team with 4 or more goals: $16 + 8 + 1 = 25$ matches, $25/380 \approx 6.58\% \approx 6.6\%$. (d) is true. **Answer (b) and (d).**

### Check it by computer
```python
home = {0: 84, 1: 125, 2: 99, 3: 47, 4: 16, 5: 8, 8: 1}
away = {0: 123, 1: 128, 2: 82, 3: 33, 4: 8, 5: 4, 6: 1, 9: 1}
H = sum(k * v for k, v in home.items()); A = sum(k * v for k, v in away.items())
print(H / 380, A / 380, H + A, away[0] / 380, (16 + 8 + 1) / 380)
```

### Sources
- [Lesson: Data interpretation](/lessons/data-interpretation)
- [Weighted arithmetic mean](https://en.wikipedia.org/wiki/Weighted_arithmetic_mean)

## A15 | msq | Data interpretation · shares of matches | a;b;c | part=A hint="Use the table of goals per match from the previous question."
Using the same 2019-20 Premier League table as the previous question (380 matches), which statements are correct?
- In more than 50% of matches, the home team scored at most one goal.
- In more than 10% of matches, the away team scored more than two goals.
- In more than 15% of matches, the home team scored three or more goals.
- In more than 90% of matches, the away team scored fewer than three goals.

### Method 1: Shortcut, add the right bars and compare with the threshold count
1. Thresholds out of 380: 50% is 190, 10% is 38, 15% is 57, 90% is 342.
2. Home at most one goal: $84 + 125 = 209 > 190$. True.
3. Away more than two goals: $33 + 8 + 4 + 1 + 1 = 47 > 38$. True.
4. Home three or more: $47 + 16 + 8 + 1 = 72 > 57$. True.
5. Away fewer than three: $123 + 128 + 82 = 333 < 342$ (about 87.6%). False. **Answer (a), (b) and (c).**

### Sources
- [Lesson: Data interpretation](/lessons/data-interpretation)
- [Frequency distribution](https://en.wikipedia.org/wiki/Frequency_distribution)

## A16 | msq | Logical reasoning · building a number from both ends | b;c | part=A
From a list of $N$ digits you build an $N$-digit number: take the digits in order and put each one either at the left end or at the right end of what you have so far. For example, $[4, 3, 2, 5, 2]$ can give 53422 ($4 \to 34 \to 342 \to 5342 \to 53422$) or 22345. Which lists could have produced 51324?
- $[2, 1, 3, 4, 5]$
- $[2, 3, 1, 5, 4]$
- $[2, 3, 4, 1, 5]$
- $[2, 4, 1, 3, 5]$

### Method 1: Shortcut, peel digits off the ends in reverse
1. The last digit of the list was placed last, so it must be at one end of 51324; remove it and repeat. The first digit of the list ends up being the last one left.
2. (b) $[2,3,1,5,4]$: peel 4 (right) $\to$ 5132, peel 5 (left) $\to$ 132, peel 1 (left) $\to$ 32, peel 3 (left) $\to$ 2, peel 2. Works.
3. (c) $[2,3,4,1,5]$: peel 5 (left) $\to$ 1324, peel 1 (left) $\to$ 324, peel 4 (right) $\to$ 32, peel 3 $\to$ 2. Works.
4. (a) $[2,1,3,4,5]$: peel 5 $\to$ 1324, peel 4 $\to$ 132, but the next digit 3 is not at either end of 132. Fails.
5. (d) $[2,4,1,3,5]$: peel 5 $\to$ 1324, but 3 is not at an end of 1324. Fails. **Answer (b) and (c).**

### Check it by computer
```python
def build(seq):
    res = {str(seq[0])}
    for d in seq[1:]:
        res = {str(d) + s for s in res} | {s + str(d) for s in res}
    return res
for s in ([2,1,3,4,5], [2,3,1,5,4], [2,3,4,1,5], [2,4,1,3,5]):
    print(s, "51324" in build(s))
```

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)
- [Double-ended queue](https://en.wikipedia.org/wiki/Double-ended_queue)

## A17 | msq | Algebra · comparing powers and inequalities | a;c;d | part=A
Which statements are true?
- $2^{1/2} < 3^{1/3}$ and $3^{1/3} > 4^{1/4}$.
- $2^{r-1}\, r! \ge (2r-2)!$ for every natural number $r$.
- $\sin(2x) \ge \cos(x)$ for every $x$ in $\left[\frac{\pi}{6}, \frac{\pi}{2}\right]$.
- $|x-1| - 1 \le \big||x-1| - 1\big|$ for every real $x$.

### Method 1: Shortcut, raise to a common power, test small cases, factor
1. (a): raise to the 6th power: $2^3 = 8 < 9 = 3^2$, so $2^{1/2} < 3^{1/3}$. Raise to the 12th: $3^4 = 81 > 64 = 4^3$, so $3^{1/3} > 4^{1/4}$. True.
2. (b): $r = 4$ gives $2^3 \cdot 24 = 192$ against $6! = 720$. False (it holds only for $r \le 3$).
3. (c): $\sin 2x - \cos x = \cos x\,(2\sin x - 1)$. On $[\frac{\pi}{6}, \frac{\pi}{2}]$, $\cos x \ge 0$ and $\sin x \ge \frac12$, so the product is $\ge 0$. True.
4. (d) is $t \le |t|$ with $t = |x-1| - 1$, true for every real $t$. **Answer (a), (c) and (d).**

### Check it by computer
```python
from math import factorial
print([(r, 2**(r-1) * factorial(r) >= factorial(2*r - 2)) for r in range(1, 7)])
print(2**0.5, 3**(1/3), 4**0.25)
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Inequality (mathematics)](https://en.wikipedia.org/wiki/Inequality_(mathematics))

## A18 | mcq | Linear algebra · block matrix multiplication | d | part=A
$A_{11}, A_{12}, A_{21}, A_{22}, B_{11}, B_{12}, B_{21}, B_{22}$ are $n \times n$ matrices, and $A = \begin{pmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{pmatrix}$, $B = \begin{pmatrix} B_{11} & B_{12} \\ B_{21} & B_{22} \end{pmatrix}$ are $2n \times 2n$. What is $AB$?
- $\begin{pmatrix} A_{11}B_{11} & A_{12}B_{12} \\ A_{21}B_{21} & A_{22}B_{22} \end{pmatrix}$
- $\begin{pmatrix} A_{11}B_{21} + A_{12}B_{11} & A_{11}B_{22} + A_{12}B_{21} \\ A_{21}B_{21} + A_{22}B_{11} & A_{21}B_{22} + A_{22}B_{21} \end{pmatrix}$
- $\begin{pmatrix} A_{11}(B_{11} + B_{21}) & A_{12}(B_{12} + B_{22}) \\ A_{21}(B_{11} + B_{21}) & A_{22}(B_{12} + B_{22}) \end{pmatrix}$
- $\begin{pmatrix} A_{11}B_{11} + A_{12}B_{21} & A_{11}B_{12} + A_{12}B_{22} \\ A_{21}B_{11} + A_{22}B_{21} & A_{21}B_{12} + A_{22}B_{22} \end{pmatrix}$

### Method 1: Shortcut, multiply blocks like entries, keeping the order
1. Blocks multiply exactly like the entries of $2 \times 2$ matrices, as long as each product keeps $A$ on the left: block $(i, j)$ of $AB$ is $A_{i1}B_{1j} + A_{i2}B_{2j}$.
2. That is option (d). **Answer (d).**
3. (a) multiplies blocks entrywise; (b) pairs the wrong blocks; (c) factors wrongly. Check (a) with $A = B$ having $A_{12} = A_{21} = I$, others 0: the true top-left block of $AB$ is $I$, but (a) gives 0.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(1); n = 2
A = rng.integers(-3, 4, (2*n, 2*n)); B = rng.integers(-3, 4, (2*n, 2*n))
a = lambda M, i, j: M[i*n:(i+1)*n, j*n:(j+1)*n]
top_left = a(A,0,0) @ a(B,0,0) + a(A,0,1) @ a(B,1,0)
print(np.array_equal(top_left, a(A @ B, 0, 0)))  # True
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Block matrix](https://en.wikipedia.org/wiki/Block_matrix)

## A19 | mcq | Number theory · squares modulo 4 | c | part=A
Call a right-angled triangle with integer sides $a, b$ and hypotenuse $c$ special if $a$ and $b$ are both odd. How many special right-angled triangles are there?
- 23
- infinitely many
- 0
- 12

### Method 1: Shortcut, look at everything modulo 4
1. An odd square is $1 \pmod 4$ (since $(2m+1)^2 = 4m(m+1) + 1$), and an even square is $0 \pmod 4$.
2. If $a$ and $b$ are odd, $c^2 = a^2 + b^2 \equiv 2 \pmod 4$.
3. No square is $2 \pmod 4$, so no such triangle exists. **Answer (c).** "Infinitely many" is true of Pythagorean triples in general, but in every triple at least one leg is even.

### Check it by computer
```python
from math import isqrt
print([(a, b) for a in range(1, 500, 2) for b in range(a, 500, 2) if isqrt(a*a + b*b)**2 == a*a + b*b])  # []
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Pythagorean triple](https://en.wikipedia.org/wiki/Pythagorean_triple)

## A20 | mcq | Logical reasoning · left- and right-visible numbers | b | part=A
In a list $[x_1, \dots, x_n]$, call $x_i$ left-visible if every number before it is strictly smaller, and right-visible if every number after it is strictly smaller. For example, in $[13, 37, 24, 55, 46]$ the left-visible numbers are 13, 37, 55 and the right-visible ones are 55, 46. A list is made from $\{17, 22, 38, 49, 53\}$ with exactly 4 left-visible and exactly 2 right-visible numbers, and 22 is second from the left. Which numbers can be in the third and fifth positions?
- $\{38, 53\}$
- $\{38, 49\}$
- $\{17, 49\}$
- $\{17, 38\}$

### Method 1: Shortcut, the largest number is visible from both sides
1. 53 is left- and right-visible wherever it stands, and everything after it is hidden from the left. With 4 left-visible numbers, 53 must be in position 4 or 5, and everything before it that is left-visible must rise.
2. If 53 were last, it would be the only right-visible number. So 53 is in position 4, and the last number is right-visible too: exactly 2, as required.
3. The first four must then all be left-visible, so they increase: position 1 is smaller than 22, which forces 17 first. Positions 3 and 4 are then from $\{38, 49\}$ and 53, with position 3 more than 22.
4. Two lists work: $[17, 22, 38, 53, 49]$ and $[17, 22, 49, 53, 38]$. Either way, positions 3 and 5 hold $\{38, 49\}$. **Answer (b).** Options with 53 or 17 in position 3 or 5 break the counts above.

### Check it by computer
```python
from itertools import permutations
lv = lambda p: sum(all(p[j] < p[i] for j in range(i)) for i in range(5))
rv = lambda p: sum(all(p[j] < p[i] for j in range(i + 1, 5)) for i in range(5))
print([p for p in permutations([17, 22, 38, 49, 53]) if p[1] == 22 and lv(p) == 4 and rv(p) == 2])
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)
- [Permutation: records](https://en.wikipedia.org/wiki/Permutation)

## B1 | num | Programming · reversing digits | 120212021 | part=B hint="Type the whole number the function returns."
In the function `foo(n)` below, `%` is the remainder and `//` is integer division. What does `foo(2021)` return? Explain.

```python
def foo(n):
    answer, x = 0, n
    while x > 0:                     # loop 1
        answer = answer * 10 + x % 10
        x = x // 10
    x = answer
    answer = answer * 10 + 1
    while x > 0:                     # loop 2
        answer = answer * 10 + x % 10
        x = x // 10
    return answer
```

### Method 1: Shortcut, each loop appends the digits of x in reverse order
1. A loop of the form `answer = answer*10 + x%10; x = x//10` takes the last digit of `x` each time and writes it on the right of `answer`. So it appends the digits of `x` reversed.
2. Loop 1 starts with `answer = 0` and `x = 2021`, so it produces the reverse of 2021: the digits 1, 2, 0, 2 give 1202.
3. Then `x = 1202` and `answer` becomes $1202 \times 10 + 1 = 12021$.
4. Loop 2 appends the reverse of 1202, which is 2021: `answer` $= 120212021$. **Answer: 120212021.**

### Check it by computer
```python
def foo(n):
    answer, x = 0, n
    while x > 0:
        answer, x = answer * 10 + x % 10, x // 10
    x, answer = answer, answer * 10 + 1
    while x > 0:
        answer, x = answer * 10 + x % 10, x // 10
    return answer
print(foo(2021))  # 120212021
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2021-solutions.pdf)

## B2 | long | Logical reasoning · ratings with constraints | - | part=B note="CMI's answers (4 and 2) fit reading each condition per agent, as we do: no rating value used four or more times, a 1 in P2 or P5, and some rating used at least twice."
Five delivery agents (Aman, Boni, Chan, Dong, Eman) are rated on five parameters P1 to P5, each rating a whole number from 1 to 5. Their P1 ratings are Aman 3, Boni 4, Chan 5, Dong 2, Eman 1. Also: no agent got the same rating in four or more parameters; every agent got a 1 in P2 or in P5; and every agent got the same rating in at least two parameters. (a) What is the highest possible average rating for Boni? (b) What is the lowest possible average rating for Chan?

### Method 1: Shortcut, push ratings to the extreme and stop at the "four equal" limit
1. Boni: P1 is 4, and one of P2, P5 must be 1. To make the rest large, use 5 as often as allowed: three times (four 5s would break the rule). Ratings $\langle 4, 1, 5, 5, 5 \rangle$: sum 20, and 5 repeats, so the "at least two equal" rule holds.
2. No better is possible: the 1 and the 4 are forced, and the other three are at most 5. So Boni's best average is $20/5 = 4$. **Answer (a): 4.**
3. Chan: P1 is 5. To make the rest small, use 1 as often as allowed: three times, in P2 or P5 and two others. The last rating cannot be 1 (that would be four 1s), so it is at least 2: $\langle 5, 1, 1, 1, 2 \rangle$, sum 10.
4. So Chan's lowest average is $10/5 = 2$. **Answer (b): 2.**

### Check it by computer
```python
from itertools import product
def ok(v):
    c = max(v.count(k) for k in range(1, 6))
    return (v[1] == 1 or v[4] == 1) and 2 <= c < 4
boni = [sum(v) for r in product(range(1, 6), repeat=4) if ok(v := (4,) + r)]
chan = [sum(v) for r in product(range(1, 6), repeat=4) if ok(v := (5,) + r)]
print(max(boni) / 5, min(chan) / 5)  # 4.0 2.0
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2021-solutions.pdf)

## B3 | num | Programming · binary search with a counter | 10 | part=B hint="Type the number printed."
`foo(A, year, n)` runs a binary search: `l = 0`, `r = n - 1`, `c = 0`; while `l <= r` it adds 1 to `c`, sets `m = l + (r - l) // 2`, returns `c * m` if `A[m] == year`, and otherwise moves `l = m + 1` (if `A[m] < year`) or `r = m - 1`. If the loop ends it returns $-1$. `bar()` prints `foo(A, 2021, 7)` for `A = [2016, 2017, 2018, 2019, 2020, 2021, 2022]`. What is printed? Explain.

### Method 1: Shortcut, trace the two probes
1. Round 1: $c = 1$, $m = 0 + 6//2 = 3$, $A[3] = 2019 < 2021$, so $l = 4$.
2. Round 2: $c = 2$, $m = 4 + (6 - 4)//2 = 5$, $A[5] = 2021$: found.
3. It returns $c \times m = 2 \times 5 = 10$. **Answer: 10.**

### Check it by computer
```python
def foo(A, year, n):
    l, r, c = 0, n - 1, 0
    while l <= r:
        c += 1
        m = l + (r - l) // 2
        if A[m] == year: return c * m
        if A[m] < year: l = m + 1
        else: r = m - 1
    return -1
print(foo([2016, 2017, 2018, 2019, 2020, 2021, 2022], 2021, 7))  # 10
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Binary search](https://en.wikipedia.org/wiki/Binary_search_algorithm)

## B4 | long | Sets · inclusion and exclusion | - | part=B
A batch of 60 students is asked about a music event. Each picks one answer: sing and play an instrument; sing only; play only; or neither. 35 students agreed to sing or to play (at least one), and 20 of these agreed to do both. How many agreed to exactly one activity, and how many declined both?

### Method 1: Shortcut, split the 35 and the rest
1. The 35 who agreed to at least one activity include the 20 who agreed to both. So exactly one activity: $35 - 20 = 15$.
2. Everyone else declined both: $60 - 35 = 25$. **Answer: 15 agreed to exactly one activity, and 25 declined both.**

### Sources
- [Lesson: Venn diagrams](/lessons/venn-diagrams)
- [Inclusion-exclusion principle](https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle)

## B5 | long | Number theory · pigeonhole and coprime pairs | - | part=B
Prove that any 503 numbers chosen from $\{1, 2, \dots, 987\}$ include two numbers whose greatest common divisor is 1.

### Method 1: Shortcut, consecutive numbers are coprime
1. Any two consecutive integers $k, k+1$ have gcd 1, because a common divisor would divide their difference, 1.
2. Split $\{1, \dots, 987\}$ into the 493 pairs $\{1,2\}, \{3,4\}, \dots, \{985, 986\}$ and the single set $\{987\}$: 494 boxes in all.
3. 503 chosen numbers in 494 boxes: by the pigeonhole principle some box holds two of them. The box $\{987\}$ holds only one number, so it is a pair $\{2j-1, 2j\}$.
4. Those two chosen numbers are consecutive, so their gcd is 1. **Proved.** (In fact 495 numbers would already be enough.)

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Pigeonhole principle](https://en.wikipedia.org/wiki/Pigeonhole_principle)

## B6 | long | Coordinate geometry · sphere and plane | - | part=B
The sphere $S$ is $x^2 + y^2 + z^2 - 6x + 4y - 4z - 272 = 0$. Find its centre and radius, and the shortest distance between $S$ and the plane $2x + 2y + z = 214$.

### Method 1: Shortcut, complete the squares, then subtract the radius from the centre's distance
1. $(x - 3)^2 + (y + 2)^2 + (z - 2)^2 = 272 + 9 + 4 + 4 = 289$. Centre $(3, -2, 2)$, radius $\sqrt{289} = 17$.
2. Distance from the centre to the plane: $\dfrac{|2 \cdot 3 + 2 \cdot (-2) + 2 - 214|}{\sqrt{4 + 4 + 1}} = \dfrac{210}{3} = 70$.
3. $70 > 17$, so the plane misses the sphere, and the nearest points are along the normal through the centre: $70 - 17 = 53$. **Answer: centre $(3, -2, 2)$, radius 17, shortest distance 53.**

### Check it by computer
```python
import numpy as np
c = np.array([3, -2, 2]); r = np.sqrt(272 + 9 + 4 + 4)
d = abs(np.dot([2, 2, 1], c) - 214) / 3
print(r, d, d - r)  # 17.0 70.0 53.0
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Sphere: equations](https://en.wikipedia.org/wiki/Sphere)

## B7 | num | Probability · fixed points of a random matching | 1 | part=B hint="Type the expected value as a number."
Two rows of $n$ points are labelled $1, \dots, n$. Each top point is joined to a bottom point at random, with no two top points joined to the same bottom point (a random one-to-one matching). Top point $j$ is special if it is joined to bottom point $j$. If $X$ is the number of special points, what is $E(X)$?

### Method 1: Shortcut, linearity of expectation with indicators
1. Let $I_j = 1$ if point $j$ is special and 0 otherwise, so $X = I_1 + \dots + I_n$.
2. In a random matching, top point $j$ is equally likely to go to any of the $n$ bottom points, so $P(I_j = 1) = \frac1n$.
3. $E(X) = \sum_j E(I_j) = n \cdot \frac1n = 1$, whatever $n$ is. **Answer: 1.**

### Check it by computer
```python
from itertools import permutations
from fractions import Fraction as F
for n in range(1, 7):
    P = list(permutations(range(n)))
    print(n, F(sum(sum(p[i] == i for i in range(n)) for p in P), len(P)))  # always 1
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Fixed points of random permutations](https://en.wikipedia.org/wiki/Random_permutation_statistics)

## B8 | long | Probability · expected count in a random string | - | part=B
$T_n$ is the set of all strings of length $n$ over $\{0, 1, 2\}$. A string $x$ is picked uniformly from $T_n$. What is the expected number of 1s in $x$?

### Method 1: Shortcut, each position is a 1 with probability one third
1. Picking uniformly from all $3^n$ strings is the same as choosing each position independently and uniformly from 0, 1, 2.
2. Let $I_k = 1$ if position $k$ is a 1; $E(I_k) = \frac13$.
3. By linearity, the expected number of 1s is $n \cdot \frac13 = \frac{n}{3}$. **Answer: $n/3$.**

### Method 2: Count directly
1. The number of strings with exactly $j$ ones is $\binom{n}{j} 2^{n-j}$, so the count of 1s is binomial with $p = \frac13$.
2. Its mean is $np = \frac{n}{3}$.

### Check it by computer
```python
from itertools import product
from fractions import Fraction as F
for n in range(1, 6):
    print(n, F(sum(s.count(1) for s in product(range(3), repeat=n)), 3**n))  # n/3
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Binomial distribution](https://en.wikipedia.org/wiki/Binomial_distribution)

## B9 | long | Optimisation · minimising a convex sum | - | part=B
The non-negative reals $d_1, \dots, d_n$ satisfy $d_1 + \dots + d_n = N$. What is the smallest possible value of $\displaystyle\sum_{i=1}^{n} \frac{1}{d_i + 1}$?

### Method 1: Shortcut, a convex function is smallest on average at equal arguments
1. $g(t) = \frac{1}{t + 1}$ is convex for $t \ge 0$ ($g''(t) = \frac{2}{(t+1)^3} > 0$).
2. By Jensen's inequality, $\frac1n\sum g(d_i) \ge g\!\left(\frac1n \sum d_i\right) = g\!\left(\frac{N}{n}\right) = \frac{n}{N + n}$.
3. So the sum is at least $\frac{n^2}{N + n}$, with equality when every $d_i = \frac{N}{n}$. **Answer: $\dfrac{n^2}{N + n}$.**

### Method 2: Cauchy-Schwarz (the harmonic-mean bound)
1. $\left(\sum (d_i + 1)\right)\left(\sum \frac{1}{d_i + 1}\right) \ge n^2$ by Cauchy-Schwarz (or AM-HM).
2. $\sum (d_i + 1) = N + n$, so $\sum \frac{1}{d_i+1} \ge \frac{n^2}{N+n}$, again with equality when all $d_i$ are equal.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0); n, N = 5, 7.0
best = min((1 / (rng.dirichlet(np.ones(n)) * N + 1)).sum() for _ in range(20000))
print(best, n * n / (N + n))  # random tries never go below 25/12
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Jensen's inequality](https://en.wikipedia.org/wiki/Jensen%27s_inequality)

## B10 | long | Linear algebra · positive semidefinite diagonal | - | part=B
$A = \begin{pmatrix} a & b & c \\ d & e & f \\ g & h & i \end{pmatrix}$ is a real matrix with $x^T A x \ge 0$ for every $x \in \mathbb{R}^3$. Show that $a$, $e$ and $i$ are all non-negative.

### Method 1: Shortcut, feed in the standard basis vectors
1. For $x = e_1 = (1, 0, 0)^T$, $Ax$ is the first column $(a, d, g)^T$, and $x^T A x$ picks its first entry: $e_1^T A e_1 = a$.
2. In the same way $e_2^T A e_2 = e$ and $e_3^T A e_3 = i$.
3. The hypothesis holds for every $x$, in particular for these three, so $a \ge 0$, $e \ge 0$, $i \ge 0$. **Proved.**

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Definite matrix](https://en.wikipedia.org/wiki/Definite_matrix)

## B11 | long | Probability · drawing lots without replacement | - | part=B
Four contestants, Arunima, Priyamani, Razi and Shriya, all want the same song out of a list of 7. Seven identical folded sheets are made, one song on each. Arunima picks one of the 7, then Priyamani one of the remaining 6, then Razi one of the remaining 5, then Shriya one of the remaining 4. (a) What is the probability that Razi's sheet has the wanted song? (b) Shriya asks that the other three sheets be opened first, and that she may take the song if nobody else drew it; this is agreed. What is the probability that Shriya gets to sing the song?

### Method 1: Shortcut, every position in a random draw is alike
1. (a) Drawing sheets one after another without replacement puts the 7 sheets in a random order. The wanted sheet is equally likely to be in any of the 7 places, so the chance that it is Razi's (third) draw is $\frac17$.
2. Directly: Arunima misses it ($\frac67$), Priyamani misses it ($\frac56$), Razi draws it ($\frac15$): $\frac67 \cdot \frac56 \cdot \frac15 = \frac17$. **Answer (a): $1/7$.**
3. (b) Shriya gets the song exactly when none of the other three drew it: $\frac67 \cdot \frac56 \cdot \frac45 = \frac47$. **Answer (b): $4/7$.** Her new rule raises her chance from $\frac17$ to $\frac47$, because she now wins whenever the sheet is in any of the last 4 places.

### Check it by computer
```python
from itertools import permutations
from fractions import Fraction as F
orders = list(permutations(range(7), 4))   # sheet 0 holds the song
print(F(sum(o[2] == 0 for o in orders), len(orders)), F(sum(0 not in o[:3] for o in orders), len(orders)))  # 1/7 4/7
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Sampling without replacement](https://en.wikipedia.org/wiki/Simple_random_sample)

## B12 | num | Data interpretation · simple interest from a chart | 52 | part=B hint="The chart of rates is given as a table. Type the amount in lakh rupees."
A non-banking finance company fixes a simple-interest rate each year for auto loans and for housing loans. The paper's bar chart gives these rates (per cent per year):

| Year | 2010 | 2011 | 2012 | 2013 | 2014 | 2015 | 2016 |
|---|---|---|---|---|---|---|---|
| Auto | 11 | 13 | 12 | 14 | 11 | 10 | 10 |
| Housing | 10 | 12 | 13 | 12 | 13 | 12 | 9 |

In 2013 a customer took a housing loan and a car loan totalling Rs 60 lakh, and paid Rs 7.36 lakh interest after one year. How large was the housing loan?

### Method 1: Shortcut, start from the cheaper rate and explain the extra
1. 2013 rates: housing 12%, auto 14%. If all Rs 60 lakh were at 12%, the interest would be Rs 7.2 lakh.
2. The actual interest is Rs 0.16 lakh more, and each lakh moved to the car loan adds 2% of a lakh, Rs 0.02 lakh. So the car loan is $0.16/0.02 = 8$ lakh.
3. The housing loan is $60 - 8 = 52$ lakh. **Answer: Rs 52 lakh.**

### Method 2: One equation
1. Let the housing loan be $x$ lakh: $0.12x + 0.14(60 - x) = 7.36$.
2. $8.4 - 0.02x = 7.36$, so $x = 52$.

### Sources
- [Lesson: Simple and compound interest](/lessons/simple-and-compound-interest)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2021-solutions.pdf)

## B13 | long | Data interpretation · fixed against floating rates | - | part=B hint="Use the table of yearly rates from the previous question."
Using the rates table of the previous question: in 2012, customer A took a Rs 5 lakh auto loan for 4 years at a fixed rate (the 2012 rate every year). Also in 2012, customer B took a Rs 5 lakh auto loan for 4 years at a floating rate (each year's interest at that year's auto rate). Who paid more interest over the 4 years, and by how much?

### Method 1: Shortcut, compare the sums of the rates
1. Simple interest on the same principal is proportional to the sum of the yearly rates.
2. A: 2012 auto rate 12% for four years, total $4 \times 12 = 48\%$.
3. B: auto rates for 2012, 2013, 2014, 2015 are $12 + 14 + 11 + 10 = 47\%$.
4. A pays 1% of Rs 5 lakh more: $0.01 \times 5{,}00{,}000 = $ Rs 5,000. **Answer: customer A paid more, by Rs 5,000** (Rs 2.40 lakh against Rs 2.35 lakh).

### Sources
- [Lesson: Simple and compound interest](/lessons/simple-and-compound-interest)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2021-solutions.pdf)

## B14 | long | Probability · normalising a density | - | part=B
$Y$ is a continuous random variable on $[0, 1]$ with density $g(y) = c\,y^2(1 - y)$ for $0 \le y \le 1$. (a) Find $c$. (b) Find $P(Y > 0.8)$.

### Method 1: Shortcut, the total area must be 1
1. $\int_0^1 (y^2 - y^3)\,dy = \frac13 - \frac14 = \frac1{12}$, so $c = 12$. **Answer (a): $c = 12$.** (This is the beta distribution with $\alpha = 3$, $\beta = 2$.)
2. $P(Y > 0.8) = 12\int_{0.8}^{1} (y^2 - y^3)\,dy = 12\left[\frac{y^3}{3} - \frac{y^4}{4}\right]_{0.8}^{1}$.
3. At 1 the bracket is $\frac1{12}$; at 0.8 it is $\frac{0.512}{3} - \frac{0.4096}{4} = 0.170\overline{6} - 0.1024 = 0.068\overline{26}$.
4. $P = 12\left(\frac1{12} - 0.068\overline{26}\right) = 1 - 0.8192 = 0.1808$. **Answer (b): $0.1808 = 113/625$.**

### Check it by computer
```python
import sympy as sp
y = sp.symbols('y')
c = 1 / sp.integrate(y**2 * (1 - y), (y, 0, 1))
print(c, sp.integrate(c * y**2 * (1 - y), (y, sp.Rational(4, 5), 1)))  # 12 113/625
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Probability density function](https://en.wikipedia.org/wiki/Probability_density_function)

## B15 | num | Economics · market-clearing price | 200 | part=B hint="Type the price p per MW."
A state sets one market price $p$ per MW for solar power. A supplier sells (some or all of its output) only if its asking price is at most $p$; a consumer buys (up to its need) only if it is willing to pay at least $p$.

| Supplier | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Quantity (MW) | 400 | 180 | 250 | 120 | 240 |
| Asking price | 150 | 225 | 170 | 300 | 200 |

| Consumer | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Quantity (MW) | 400 | 300 | 560 | 240 |
| Price willing to pay | 180 | 210 | 200 | 160 |

At what $p$ is the largest amount of solar power bought and sold?

### Method 1: Shortcut, the amount traded is the smaller of supply and demand; check each price band
1. Supply rises with $p$, demand falls, and the amount traded is $\min(\text{supply}, \text{demand})$. It can only change at the listed prices, so check them.
2. $p = 170$ to $180$: supply $400 + 250 = 650$; demand at 180 is $400 + 300 + 560 = 1260$. Traded 650.
3. $p = 200$: supply $400 + 250 + 240 = 890$; demand $300 + 560 = 860$ (consumers 2 and 3). Traded 860.
4. $p$ just above 200, up to 210: demand falls to 300. Prices between 180 and 200 keep supply at 650. So the best is $p = 200$, with 860 MW traded. **Answer: $p = 200$.**

### Check it by computer
```python
sup = [(400, 150), (180, 225), (250, 170), (120, 300), (240, 200)]
dem = [(400, 180), (300, 210), (560, 200), (240, 160)]
trade = lambda p: min(sum(q for q, a in sup if a <= p), sum(q for q, w in dem if w >= p))
best = max(range(100, 320), key=trade)
print(best, trade(best))  # 200 860
```

### Sources
- [Lesson: Data interpretation](/lessons/data-interpretation)
- [Supply and demand](https://en.wikipedia.org/wiki/Supply_and_demand)

## B16 | long | Algebra · transforming roots of polynomials | - | part=B
(a) If $f(x)$ has roots $r_1, \dots, r_n$, what are the roots of $f(x + 1)$? (b) Let $f$ have degree 3, and set $g(x) = f(x - 1)$. Suppose $-1$ is not a root of $f$. What are the roots of $x^3 g(1/x)$?

### Method 1: Shortcut, follow what each substitution does to a root
1. (a) $f(x + 1) = 0$ exactly when $x + 1$ is a root of $f$, that is $x = r_i - 1$. **Answer (a): $r_1 - 1, \dots, r_n - 1$.**
2. (b) In the same way, $g(x) = f(x - 1)$ has roots $s_i = r_i + 1$, where $r_1, r_2, r_3$ are the roots of $f$.
3. Write $g(x) = k(x - s_1)(x - s_2)(x - s_3)$. Then $x^3 g(1/x) = k(1 - s_1 x)(1 - s_2 x)(1 - s_3 x)$.
4. No $s_i$ is 0, because $s_i = 0$ would mean $r_i = -1$, which is excluded. So $x^3 g(1/x)$ is a genuine cubic with roots $1/s_i$. **Answer (b): $\dfrac{1}{r_1 + 1}, \dfrac{1}{r_2 + 1}, \dfrac{1}{r_3 + 1}$.**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
f = (x - 2) * (x - 3) * (x + 5)
g = f.subs(x, x - 1)
print(sp.solve(f.subs(x, x + 1), x), sp.solve(sp.expand(x**3 * g.subs(x, 1 / x)), x))  # [-6, 1, 2] and 1/3, 1/4, -1/4
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Reciprocal polynomial](https://en.wikipedia.org/wiki/Reciprocal_polynomial)

## B17 | tf | Calculus · a Chebyshev-type integral bound | T | part=B
Is this statement true? If $f(x) \ge 0$ for all $x$ and $\int_{-\infty}^{\infty} f(x)\,dx < \infty$, then $\displaystyle\int_{-\infty}^{\infty} x^2 f(x)\,dx \ge \epsilon^2 \int_{\epsilon}^{\infty} f(x)\,dx$ for every $\epsilon > 0$.

### Method 1: Shortcut, drop part of a non-negative integral, then bound $x^2$ below
1. The integrand $x^2 f(x)$ is never negative, so dropping the part over $(-\infty, \epsilon)$ can only make the integral smaller: $\int_{-\infty}^{\infty} x^2 f \ge \int_{\epsilon}^{\infty} x^2 f$.
2. On $[\epsilon, \infty)$, $x^2 \ge \epsilon^2$, so $\int_{\epsilon}^{\infty} x^2 f \ge \epsilon^2 \int_{\epsilon}^{\infty} f$.
3. Chaining the two gives the claim (if the left side is infinite, it holds trivially). **Answer: True.** This is the idea behind Chebyshev's inequality, $P(|X| \ge \epsilon) \le E(X^2)/\epsilon^2$.

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Chebyshev's inequality](https://en.wikipedia.org/wiki/Chebyshev%27s_inequality)

## B18 | long | Calculus · ln x over x and comparing powers | - | part=B
(a) For $f(x) = \dfrac{\ln x}{x}$ ($x > 0$), find the critical point(s) and say whether $f$ has a maximum or minimum there. (b) Prove that $a^b < b^a$ for integers $a > b \ge 3$.

### Method 1: Shortcut, the sign of $1 - \ln x$
1. (a) $f'(x) = \dfrac{1 - \ln x}{x^2}$, which is zero only at $x = e$.
2. $f' > 0$ for $x < e$ and $f' < 0$ for $x > e$ (also $f''(e) = -1/e^3 < 0$). So $x = e$ is the only critical point and $f$ has its maximum there, $f(e) = 1/e$. **Answer (a): $x = e$, a maximum.**
3. (b) $f$ is strictly decreasing on $[e, \infty)$. Since $e < 3 \le b < a$, $f(a) < f(b)$, that is $\dfrac{\ln a}{a} < \dfrac{\ln b}{b}$.
4. Multiply by $ab > 0$: $b \ln a < a \ln b$, i.e. $\ln(a^b) < \ln(b^a)$, so $a^b < b^a$. **Proved.** (For example $4^3 = 64 < 81 = 3^4$.) The condition $b \ge 3$ matters: $2^4 = 4^2$.

### Check it by computer
```python
print(all(a**b < b**a for b in range(3, 40) for a in range(b + 1, 60)))  # True
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)

## B19 | long | Combinatorics · idempotent functions | - | part=B unverified note="CMI's solution works out part (a), which agrees with ours; the total for part (b) is our own count, checked by computer."
Let $S$ be the set of functions $f$ from $\{1, 2, 3, 4, 5, 6\}$ to itself with $f \circ f = f$. (a) How many $f \in S$ have a range of exactly three elements? (b) How many elements does $S$ have?

### Method 1: Shortcut, $f \circ f = f$ means $f$ fixes every value it takes
1. If $y = f(x)$ is in the range, then $f(y) = f(f(x)) = f(x) = y$. So $f$ is the identity on its range, and conversely any function that fixes every point of its range satisfies $f \circ f = f$.
2. So to build $f$ with a range $R$ of size $k$: choose $R$ in $\binom{6}{k}$ ways, fix its points, and send each of the other $6 - k$ points anywhere in $R$: $k^{6-k}$ ways.
3. (a) $k = 3$: $\binom63 \cdot 3^3 = 20 \cdot 27 = 540$. **Answer (a): 540.**
4. (b) Add over $k = 1, \dots, 6$: $6 \cdot 1^5 + 15 \cdot 2^4 + 20 \cdot 3^3 + 15 \cdot 4^2 + 6 \cdot 5 + 1 = 6 + 240 + 540 + 240 + 30 + 1 = 1057$. **Answer (b): 1057.**

### Check it by computer
```python
from itertools import product
S = [f for f in product(range(6), repeat=6) if all(f[f[i]] == f[i] for i in range(6))]
print(sum(len(set(f)) == 3 for f in S), len(S))  # 540 1057
```

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Idempotence](https://en.wikipedia.org/wiki/Idempotence)

## B20 | long | Geometry · pinhole camera projection | - | part=B hint="The paper's sketch is described in the question."
A pinhole camera stands between an object and a sensor; the image is upside down. The object lies in a plane, and the object plane, the plane of the pinhole and the sensor plane are all parallel. (The paper's sketch shows a tree on the object plane, the pinhole in the middle, and a smaller upside-down tree on the sensor plane, with rays crossing at the pinhole.) (a) Show that straight lines project to straight lines: if $A, B, C$ are collinear points on the object, their images $a, b, c$ are collinear. (b) Two identical objects $M$ and $N$, each 60 cm tall, stand 90 cm and 120 cm from the pinhole, and the sensor is 30 cm from the pinhole. How tall are their images?

### Method 1: Shortcut, a line and the pinhole span a plane; similar triangles give the size
1. (a) Each image point lies on the ray from the object point through the pinhole $O$: $a$ is where line $AO$ meets the sensor plane, and so on.
2. If $A, B, C$ lie on a line $\ell$ (not through $O$), then $\ell$ and $O$ lie in one plane $\Pi$. The rays $AO$, $BO$, $CO$ all lie in $\Pi$, so $a, b, c$ lie in $\Pi$ and in the sensor plane.
3. Two different planes meet in a line, so $a, b, c$ are collinear. ($\Pi$ is not the sensor plane, since it contains $O$, which is off the sensor.) **Proved.**
4. (b) The ray through the top of an object and the ray along the axis form two similar triangles with their tips at $O$: image height / object height = sensor distance / object distance.
5. $M$: $60 \times \frac{30}{90} = 20$ cm. $N$: $60 \times \frac{30}{120} = 15$ cm. **Answer (b): 20 cm for $M$ and 15 cm for $N$** (both upside down).

### Sources
- [Lesson: Optics: ray and wave](/lessons/optics-ray-and-wave)
- [Pinhole camera model](https://en.wikipedia.org/wiki/Pinhole_camera_model)
