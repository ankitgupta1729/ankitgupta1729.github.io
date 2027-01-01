---
id: cmi-2026-mscds
exam: cmi
year: 2026
subject: Data Science (M.Sc.)
title: CMI 2026, M.Sc. Data Science entrance
paper: https://www.cmi.ac.in/admissions/sample-qp/mscds2026.pdf
source: official
status: verified
key: Checked against CMI's own solutions (https://www.cmi.ac.in/admissions/sample-qp/mscds2026-solutions.pdf); every Part A answer and every final result in Part B agrees with them, and one slip in a printed decimal is explained in a note.
marking: Part A has 20 multiple-choice questions; each may have one or more right options, and a question scores only if you mark all the right ones and no wrong one (no partial credit). Part A is a screening test. Part B has 20 short-answer questions, each answered with a short explanation; it is graded only if you clear the Part A cut-off, and both parts count for the final decision. The paper does not print marks per question or the time allowed.
notes: Questions are restated in our own words; open the official paper for the exact wording. Part A question 15 (a short program that averages an array) is left out because our copy of the paper does not show clearly whether one line sits inside the loop, and the right options depend on that. The Part B answers here are model solutions written by us; CMI's own solutions are linked above.
---

## A1 | msq | Probability · independent events and expectation | a;c | part=A note="CMI's key marks (c) correct because its expression is right; the printed decimal 0.3257 is a slip (the expression equals about 0.3625)."
An insurance policy covers two independent events in a year: a medical emergency (probability $1/10$) and a vehicle accident (probability $1/20$). A claim is valid if at least one of them happens. The premium is Rs 4,800 per person per year, and a valid claim pays Rs 6,000 (nothing is paid otherwise). Which statements are correct?
- The probability of a valid claim in a year is $29/200$.
- One person renews the policy for four years in a row. The probability of a valid claim in exactly one of the four years is $\binom41\left(\frac{29}{200}\right)^3\left(\frac{171}{200}\right)^1 \approx 0.0095$.
- Four family members each hold the policy for a year, independently. The probability that exactly one of them makes a valid claim is $\binom41\left(\frac{29}{200}\right)^1\left(\frac{171}{200}\right)^3 \approx 0.3257$.
- With 800 policyholders, the company's expected profit for the year is Rs 19,44,000.

### Method 1: Shortcut, complement for "at least one", then a binomial count
1. No claim means neither event happens: $\frac{9}{10}\cdot\frac{19}{20} = \frac{171}{200}$. So a valid claim has probability $1 - \frac{171}{200} = \frac{29}{200}$. (a) is correct.
2. "Exactly one success in four independent trials" is binomial: $\binom41 p^1(1-p)^3$ with $p = 29/200$. Four years for one person and four people for one year are the same calculation, because the trials are independent either way.
3. (b) has the powers the wrong way round: $p^3(1-p)^1$ is the chance of exactly three claims, not one. So (b) is wrong.
4. (c) has exactly the right expression, so CMI marks it correct. **Answer (a) and (c).**

### Method 2: Expected profit, and a word on the printed decimals
1. Per policy, the company gets Rs 4,800 and pays Rs 6,000 with probability $29/200$, an expected Rs 870. Expected profit per policy is $4800 - 870 = $ Rs 3,930.
2. For 800 policies that is $800 \times 3930 = $ Rs 31,44,000, not Rs 19,44,000, so (d) is wrong.
3. The decimal printed in (c) is a slip: $4 \cdot \frac{29}{200}\cdot\left(\frac{171}{200}\right)^3 \approx 0.3625$. CMI's own solution gives the same expression and counts (c) as correct; in the hall, trust the expression over the rounded number. The decimal in (b) is not its expression's value either (that is about 0.0104), but (b) is wrong whichever way you read it.

### Check it by computer
```python
from fractions import Fraction as F
p = 1 - F(9, 10) * F(19, 20)
print(p)                                   # 29/200
print(float(4 * p * (1 - p)**3))           # about 0.3625, exactly one claim
print(float(4 * p**3 * (1 - p)))           # about 0.0104, exactly three claims
print(800 * (4800 - 6000 * p))             # 3144000
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Binomial distribution](https://en.wikipedia.org/wiki/Binomial_distribution)

## A2 | msq | Calculus · critical and inflection points | b;c | part=A
Let $f(x) = x^3 - 3x$ for real $x$. Which statements are true?
- $f$ is increasing on the whole real line.
- $f$ has exactly two critical points.
- $f$ has exactly one point of inflection.
- $f$ is bounded below.

### Method 1: Shortcut, look at $f'$ and $f''$
1. $f'(x) = 3x^2 - 3 = 3(x-1)(x+1)$, which is zero at $x = \pm 1$: exactly two critical points, so (b) is true.
2. $f'(x) < 0$ for $-1 < x < 1$, so $f$ decreases there: (a) is false.
3. $f''(x) = 6x$ changes sign only at $x = 0$: exactly one inflection point, so (c) is true.
4. As $x \to -\infty$, $x^3$ dominates and $f(x) \to -\infty$: no lower bound, so (d) is false. **Answer (b) and (c).**

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Inflection point](https://en.wikipedia.org/wiki/Inflection_point)

## A3 | mcq | Number theory · divisors (switch puzzle) | a | part=A
Ten switches labelled 1 to 10 all start OFF. In step $k$, for $k = 1, 2, \dots, 10$, every switch whose label is divisible by $k$ is flipped. Which switches are ON at the end?
- 1, 4, 9
- 2, 4, 6, 8
- 1, 4, 9, 10
- 1, 3, 6, 9

### Method 1: Shortcut, a switch ends ON if it has an odd number of divisors
1. Switch $m$ is flipped once for each divisor $k$ of $m$ with $k \le 10$, which is every divisor since $m \le 10$.
2. Divisors come in pairs $k, m/k$, except when $k = m/k$, that is, when $m$ is a perfect square. So only squares have an odd number of divisors.
3. The squares up to 10 are 1, 4, 9. **Answer (a).**
4. Option (c) adds 10, which has four divisors (1, 2, 5, 10) and so ends OFF; (b) and (d) contain non-squares such as 2 and 3.

### Check it by computer
```python
on = [False] * 11
for k in range(1, 11):
    for m in range(k, 11, k):
        on[m] = not on[m]
print([m for m in range(1, 11) if on[m]])  # [1, 4, 9]
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Divisor function](https://en.wikipedia.org/wiki/Divisor_function)

## A4 | msq | Calculus · standard inequalities | a;c | part=A
Which of these inequalities are true?
- $|\sin x| \le |x|$ for all real $x$
- $e^{\sqrt{x}} \le \sqrt{x}$ for all $x \ge 0$
- $\ln(1+x) \le x$ for all $x > -1$
- $\tan x \ge x$ for every $x$ where $\tan x$ is defined

### Method 1: Shortcut, test one point for the false ones, tangent lines for the true ones
1. (a): $|\sin x| = \left|\int_0^x \cos t\,dt\right| \le |x|$ because $|\cos t| \le 1$. True.
2. (b): at $x = 0$ it says $1 \le 0$. False (in fact $e^y > y$ for every real $y$).
3. (c): $g(x) = x - \ln(1+x)$ has $g(0) = 0$ and $g'(x) = \frac{x}{1+x}$, negative for $-1 < x < 0$ and positive for $x > 0$, so $0$ is its minimum and $g \ge 0$. True.
4. (d): just past $\pi/2$, say $x = 2$, $\tan 2 \approx -2.19 < 2$. False; it holds only on $[0, \pi/2)$. **Answer (a) and (c).**

### Check it by computer
```python
import numpy as np
x = np.linspace(-20, 20, 200001)
print(np.all(np.abs(np.sin(x)) <= np.abs(x) + 1e-12))        # True
y = np.linspace(-0.999, 50, 200001)
print(np.all(np.log1p(y) <= y + 1e-12))                      # True
print(np.tan(2.0) >= 2.0, np.exp(0) <= 0)                    # False False
```

### Sources
- [Lesson: Mean value theorem and Taylor series](/lessons/mean-value-theorem-and-taylor)
- [List of inequalities](https://en.wikipedia.org/wiki/List_of_inequalities)

## A5 | msq | Combinatorics · counting functions | a;b;d | part=A
Let $S$ be the set of all functions from $\{1,2,3,4\}$ to $\{1,2,3\}$. Which statements are true?
- The number of functions in $S$ whose image has exactly 2 elements is $3\,(2^4 - 2)$.
- The number of functions in $S$ whose image has exactly 3 elements is $3^4 - 3\cdot 2^4 + 3$.
- $S$ contains at least one injective function.
- The number of surjective functions in $S$ with $f(1) = 1$ and $f(2) = 2$ is 5.

### Method 1: Shortcut, choose the image, then subtract the constant maps
1. (a): choose the 2-element image in $\binom32 = 3$ ways; functions into those 2 values number $2^4$, minus the 2 constant ones. So $3(2^4-2) = 42$. True.
2. (b): inclusion and exclusion for onto maps: $3^4 - \binom31 2^4 + \binom32 1^4 = 81 - 48 + 3 = 36$. True.
3. (c): an injective map needs at least as many values as inputs, and $4 > 3$. False.
4. (d): with $f(1)=1$ and $f(2)=2$ fixed, the map is onto exactly when 3 appears among $f(3), f(4)$. That is $3^2 - 2^2 = 5$ choices. True. **Answer (a), (b) and (d).**

### Check it by computer
```python
from itertools import product
S = list(product([1, 2, 3], repeat=4))
print(sum(len(set(f)) == 2 for f in S), sum(len(set(f)) == 3 for f in S))  # 42 36
print(sum(f[0] == 1 and f[1] == 2 and len(set(f)) == 3 for f in S))        # 5
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Inclusion–exclusion principle](https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle)

## A6 | msq | Probability · conditional probability | a;b | part=A
A box holds 3 red and 2 blue balls. Two balls are drawn one after the other without replacement. Let $A$ be the event that both are red and $B$ the event that the first is red; $A^c$, $B^c$ are their complements. Which statements are true?
- $P(A) = 3/10$
- $P(B) = 3/5$
- $P(B^c \mid A^c) = 2/3$
- $P(A \mid B) = 3/5$

### Method 1: Shortcut, note that $B^c \subseteq A^c$
1. $P(A) = \frac35 \cdot \frac24 = \frac{3}{10}$ and $P(B) = \frac35$. (a) and (b) are true.
2. If the first ball is blue, the pair can't be both red, so $B^c \subseteq A^c$ and $P(B^c \mid A^c) = \frac{P(B^c)}{P(A^c)} = \frac{2/5}{7/10} = \frac47$, not $2/3$. (c) is false.
3. Given the first is red, 2 red and 2 blue remain, so $P(A \mid B) = \frac24 = \frac12$, not $3/5$. (d) is false. **Answer (a) and (b).**

### Check it by computer
```python
from itertools import permutations
from fractions import Fraction as F
balls = "RRRBB"
pairs = list(permutations(range(5), 2))
P = lambda ev: F(sum(ev(i, j) for i, j in pairs), len(pairs))
A = lambda i, j: balls[i] == balls[j] == "R"
B = lambda i, j: balls[i] == "R"
print(P(A), P(B))                                                     # 3/10 3/5
print(P(lambda i, j: not B(i, j)) / P(lambda i, j: not A(i, j)))      # 4/7
print(P(lambda i, j: A(i, j) and B(i, j)) / P(B))                     # 1/2
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Conditional probability](https://en.wikipedia.org/wiki/Conditional_probability)

## A7 | msq | Combinatorics · arrangements in a row | a;b;c | part=A
Five people A, B, C, D, E sit in a row, and A and B must not sit next to each other. Which statements are true?
- The number of allowed arrangements is $5! - 4!\cdot 2$.
- If all $5!$ orders are equally likely, the probability that A and B are not next to each other is $3/5$.
- Among the allowed arrangements, the number in which A and D sit next to each other is 36.
- Among the allowed arrangements, the number in which D and E sit next to each other is 48.

### Method 1: Shortcut, glue the pair into one block
1. Glue A and B into one block: $4!$ orders of the block and the other three, times 2 orders inside the block, so 48 arrangements have A next to B. Allowed: $120 - 48 = 72 = 5! - 4!\cdot 2$. (a) is true.
2. Probability: $72/120 = 3/5$. (b) is true.
3. A next to D: 48 arrangements by the same gluing. Subtract those where B is also next to A, that is, the three sit as B A D or D A B: glue that triple, $3! \times 2 = 12$. So $48 - 12 = 36$. (c) is true.
4. D next to E: 48 arrangements; those with A next to B as well: two blocks and C, $3! \times 2 \times 2 = 24$. So $48 - 24 = 24$, not 48. (d) is false. **Answer (a), (b) and (c).**

### Check it by computer
```python
from itertools import permutations
adj = lambda p, x, y: abs(p.index(x) - p.index(y)) == 1
ok = [p for p in permutations("ABCDE") if not adj(p, "A", "B")]
print(len(ok), sum(adj(p, "A", "D") for p in ok), sum(adj(p, "D", "E") for p in ok))  # 72 36 24
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)
- [Permutation](https://en.wikipedia.org/wiki/Permutation)

## A8 | msq | Linear algebra · invertible matrices | a;b;d | part=A
Let $A$ be a real $n \times n$ matrix. Which statements are always true?
- If $A$ is invertible, then $Ax = b$ has exactly one solution for every $b \in \mathbb{R}^n$.
- If $Ax = 0$ has only the zero solution, then $A$ is invertible.
- If $A^2 = 0$, then $A = 0$.
- If $AB = 0$ for some nonzero $n \times n$ matrix $B$, then $A$ is not invertible.

### Method 1: Shortcut, the invertible matrix theorem and one counterexample
1. (a): the solution is $x = A^{-1}b$, and any solution must equal it. True.
2. (b): a trivial null space means rank $n$, and a square matrix of full rank is invertible. True.
3. (c): $A = \begin{pmatrix}0&1\\0&0\end{pmatrix}$ is nonzero but $A^2 = 0$. False.
4. (d): if $A$ were invertible, $B = A^{-1}(AB) = A^{-1}0 = 0$, a contradiction. True. **Answer (a), (b) and (d).**

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Invertible matrix](https://en.wikipedia.org/wiki/Invertible_matrix)

## A9 | mcq | Combinatorics · subsets with consecutive numbers | c | part=A
How many 3-element subsets of $\{1, 2, \dots, 8\}$ contain exactly one pair of consecutive integers?
- 20
- 36
- 30
- 56

### Method 1: Shortcut, pick the pair, then a third number not touching it
1. The consecutive pair is $\{i, i+1\}$ for $i = 1, \dots, 7$. The third number must not be next to the pair, or we get a run of three (two pairs).
2. End pairs $\{1,2\}$ and $\{7,8\}$ block one neighbour: $8 - 3 = 5$ choices each.
3. The five middle pairs block two neighbours: $8 - 4 = 4$ choices each.
4. Total $2 \times 5 + 5 \times 4 = 30$. Each subset is counted once, since it has only one pair. **Answer (c).**
5. 56 is all $\binom83$ subsets, and 20 is the number with no consecutive pair at all ($\binom63$), so both are traps.

### Check it by computer
```python
from itertools import combinations
cnt = sum(((b - a == 1) + (c - b == 1)) == 1 for a, b, c in combinations(range(1, 9), 3))
print(cnt)  # 30
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Combination](https://en.wikipedia.org/wiki/Combination)

## A10 | msq | Probability · maximum of two dice | a;b;c | part=A
Two fair dice are rolled independently, giving $a$ and $b$, and $X = \max\{a, b\}$. Which statements are true?
- $P(X = 6) = 11/36$
- $P(X = 1) = 1/36$
- $E[X] > 4$
- $P(X \le 3) = 8/36$

### Method 1: Shortcut, $P(X \le k) = (k/6)^2$
1. $X \le k$ exactly when both dice are at most $k$, so $P(X \le k) = k^2/36$.
2. $P(X = 6) = 1 - \frac{25}{36} = \frac{11}{36}$ and $P(X = 1) = \frac{1}{36}$: (a) and (b) are true.
3. $P(X \le 3) = \frac{9}{36}$, not $\frac{8}{36}$: (d) is false.
4. $E[X] = \sum_{k=1}^6 P(X \ge k) = \sum_{k=1}^{6}\left(1 - \frac{(k-1)^2}{36}\right) = 6 - \frac{55}{36} = \frac{161}{36} \approx 4.47 > 4$. (c) is true. **Answer (a), (b) and (c).**

### Check it by computer
```python
from fractions import Fraction as F
X = [max(a, b) for a in range(1, 7) for b in range(1, 7)]
print(F(X.count(6), 36), F(X.count(1), 36), F(sum(X), 36), F(sum(x <= 3 for x in X), 36))
# 11/36 1/36 161/36 1/4
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Order statistic](https://en.wikipedia.org/wiki/Order_statistic)

## A11 | msq | Number systems · binary representation | a;b;c;d | part=A
Start with $n = 1$. At each step, replace $n$ by either $2n$ or $2n + 1$ (so from 1 you can reach 2 or 3). Which of these values can be reached?
- 7
- 10
- 15
- 2026

### Method 1: Shortcut, the two moves append a binary digit
1. $2n$ writes a 0 at the end of $n$ in binary, and $2n+1$ writes a 1. Starting from 1 (binary "1"), you can build any binary string that starts with 1, that is, every positive integer.
2. Equivalently, run it backwards: from any $m \ge 2$, go to $\lfloor m/2 \rfloor$; this always ends at 1.
3. For example $2026 = 11111101010_2$, reached by appending 1, 1, 1, 1, 1, 0, 1, 0, 1, 0 to the starting 1. **Answer: all four.**

### Check it by computer
```python
def path(m):
    out = [m]
    while m > 1:
        m //= 2
        out.append(m)
    return out[::-1]
print(bin(2026), path(2026))
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)
- [Binary number](https://en.wikipedia.org/wiki/Binary_number)

## A12 | mcq | Combinatorics · derangements | b | part=A
The numbers 1 to 5 are written in a row in some order. Call $i$ well placed if it stands in position $i$ from the left (in 4, 1, 3, 2, 5 the numbers 3 and 5 are well placed). How many orders have no well-placed number?
- 20
- 44
- 60
- 45

### Method 1: Shortcut, derangement recurrence $D_n = (n-1)(D_{n-1} + D_{n-2})$
1. $D_1 = 0$, $D_2 = 1$, $D_3 = 2 \cdot 1 = 2$, $D_4 = 3(2 + 1) = 9$, $D_5 = 4(9 + 2) = 44$. **Answer (b).**

### Method 2: Inclusion and exclusion
1. $D_5 = 5!\left(1 - \frac1{1!} + \frac1{2!} - \frac1{3!} + \frac1{4!} - \frac1{5!}\right) = 120 - 120 + 60 - 20 + 5 - 1 = 44$.
2. 45 is $5!/e \approx 44.1$ rounded up, a common slip; the right rounding gives 44.

### Check it by computer
```python
from itertools import permutations
print(sum(all(p[i] != i for i in range(5)) for p in permutations(range(5))))  # 44
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Derangement](https://en.wikipedia.org/wiki/Derangement)

## A13 | msq | Logical reasoning · self-referential statements | d | part=A
Three statements: S1 says "exactly one of S2 and S3 is true"; S2 says "S1 is false"; S3 says "S2 is true". Which of these situations are possible?
- Only S1 is true.
- Only S2 is true.
- Only S3 is true.
- Exactly two of the statements are true.

### Method 1: Shortcut, S3 always has the same truth value as S2
1. S3 says S2 is true, so S3 is true exactly when S2 is. S2 and S3 are both true or both false.
2. Then "exactly one of S2, S3 is true" can never hold, so S1 is false.
3. S1 false makes S2 true, and so S3 true. This is consistent: S1 false, S2 and S3 true.
4. Exactly two statements are true. Options (a), (b), (c) each need S2 and S3 to differ, or S1 true, which is impossible. **Answer (d).**

### Check it by computer
```python
from itertools import product
for s1, s2, s3 in product([True, False], repeat=3):
    if s1 == (s2 != s3) and s2 == (not s1) and s3 == s2:
        print(s1, s2, s3)   # False True True
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Knights and Knaves](https://en.wikipedia.org/wiki/Knights_and_Knaves)

## A14 | mcq | Probability · random subsets | d | part=A
A subset of $\{1, 2, 3, 4, 5, 6\}$ (possibly empty) is chosen uniformly at random. What is the probability that it contains at least one even number and at least one odd number?
- 1/2
- 3/4
- 7/8
- 49/64

### Method 1: Shortcut, the even part and the odd part are chosen independently
1. A random subset is a random subset of the evens $\{2,4,6\}$ together with an independent random subset of the odds $\{1,3,5\}$.
2. Each part is non-empty with probability $1 - \frac18 = \frac78$.
3. Both non-empty: $\left(\frac78\right)^2 = \frac{49}{64}$. **Answer (d).**
4. Option (c) is the chance for just one of the two parts.

### Check it by computer
```python
from fractions import Fraction as F
good = sum(any(m >> i & 1 for i in (1, 3, 5)) and any(m >> i & 1 for i in (0, 2, 4)) for m in range(64))
print(F(good, 64))  # 49/64
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Power set](https://en.wikipedia.org/wiki/Power_set)

## A16 | mcq | Programming · tracing a loop | b | part=A
A function `mystery(n)` starts with `result = 0`. For `i` from 1 to `n`, it adds `i` to `result` if `i` is even and subtracts `i` if `i` is odd, then returns `result`. What is `mystery(10)`?
- -5
- 5
- 10
- 0

### Method 1: Shortcut, pair the terms
1. The result is $-1 + 2 - 3 + 4 - \dots - 9 + 10$.
2. Group as $(-1+2) + (-3+4) + \dots + (-9+10)$: five pairs, each equal to 1. So the result is 5. **Answer (b).**
3. $-5$ comes from flipping the signs (adding odds, subtracting evens).

### Check it by computer
```python
def mystery(n):
    result = 0
    for i in range(1, n + 1):
        result += i if i % 2 == 0 else -i
    return result
print(mystery(10))  # 5
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [Alternating series](https://en.wikipedia.org/wiki/Alternating_series)

## A17 | mcq | Algorithms · bubble sort trace | a | part=A
Questions A17 to A19 use this function on an integer array `A` indexed from 0, with length `n`:

```
enigma(A, n):
    for i from 0 to n-2:
        for j from 0 to n-2-i:
            if A[j] > A[j+1]:
                swap A[j] and A[j+1]
    return A[0]
```

What does `enigma([3, 1, 4, 2, 5], 5)` return?
- 1
- 3
- 4
- 5

### Method 1: Shortcut, recognise bubble sort
1. Each pass of the inner loop swaps neighbouring elements that are out of order, pushing the largest remaining element to the end. After all $n-1$ passes the array is sorted in non-decreasing order.
2. So `A[0]` is the smallest element, 1. **Answer (a).**
3. 3 is the original `A[0]`, a trap if you forget that the array has been rearranged; 5 would be the last element after sorting.

### Check it by computer
```python
def enigma(A, n):
    for i in range(n - 1):
        for j in range(n - 1 - i):
            if A[j] > A[j + 1]:
                A[j], A[j + 1] = A[j + 1], A[j]
    return A[0]
A = [3, 1, 4, 2, 5]
print(enigma(A, 5), A)  # 1 [1, 2, 3, 4, 5]
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Bubble sort](https://en.wikipedia.org/wiki/Bubble_sort)

## A18 | msq | Algorithms · bubble sort properties | a;b;c | part=A
For the function `enigma(A, n)` of A17, which statements are true?
- When it finishes, `A` is sorted in non-decreasing order.
- It returns the smallest element of the array.
- It changes the input array `A`.
- It fails when the array has repeated elements.

### Method 1: Shortcut, it is an in-place bubble sort
1. The full bubble sort sorts the array, so (a) holds, and the first element of a sorted array is the minimum, so (b) holds.
2. The swaps are made on `A` itself, so the caller's array is changed: (c) holds.
3. Equal neighbours are simply not swapped (the test is a strict `>`), and the array still ends sorted. (d) is false. **Answer (a), (b) and (c).**

### Check it by computer
```python
def enigma(A, n):
    for i in range(n - 1):
        for j in range(n - 1 - i):
            if A[j] > A[j + 1]:
                A[j], A[j + 1] = A[j + 1], A[j]
    return A[0]
A = [4, 2, 4, 1, 2]
print(enigma(A, 5), A)  # 1 [1, 2, 2, 4, 4]
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Bubble sort](https://en.wikipedia.org/wiki/Bubble_sort)

## A19 | msq | Algorithms · counting operations | a;c | part=A
For `enigma(A, n)` of A17, assigning a value to a variable is not counted as an operation. Which statements about the number of operations are true?
- The number of comparisons is proportional to $n^2$.
- The total number of operations depends on the initial order of the array.
- For a given $n$, it always makes the same number of comparisons.
- It may stop early if the array is already sorted.

### Method 1: Shortcut, the loop bounds never depend on the data
1. Pass $i$ makes $n-1-i$ comparisons, so the total is $(n-1) + (n-2) + \dots + 1 = \frac{n(n-1)}{2}$, which grows like $n^2$. (a) is true.
2. That count depends only on $n$, so (c) is true.
3. The only data-dependent work is the swap, which is made of assignments, and assignments are not counted. So the operation count does not depend on the order: (b) is false.
4. There is no "no swaps, stop" test in the code, so it never stops early: (d) is false. (That early exit is a common improvement of bubble sort, but this code doesn't have it.) **Answer (a) and (c).**

### Check it by computer
```python
import random
def comparisons(A):
    n, c = len(A), 0
    for i in range(n - 1):
        for j in range(n - 1 - i):
            c += 1
            if A[j] > A[j + 1]:
                A[j], A[j + 1] = A[j + 1], A[j]
    return c
print({comparisons(random.sample(range(10), 10)) for _ in range(100)}, comparisons(list(range(10))))  # {45} 45
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [MIT OCW 6.006: Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)

## A20 | mcq | Programming · Collatz steps | b | part=A
A function `steps(n)` sets `count = 0`; while `n` is not 1, it halves `n` if `n` is even and replaces `n` by `3n + 1` if `n` is odd, adding 1 to `count` each time. It returns `count`. What is `steps(6)`?
- 6
- 8
- 3
- 4

### Method 1: Shortcut, just follow the numbers
1. $6 \to 3 \to 10 \to 5 \to 16 \to 8 \to 4 \to 2 \to 1$.
2. That is 8 arrows, so 8 steps. **Answer (b).**
3. 4 counts only the halvings from 16 to 1; 6 comes from stopping the count one or two steps early.

### Check it by computer
```python
def steps(n):
    count = 0
    while n != 1:
        n = n // 2 if n % 2 == 0 else 3 * n + 1
        count += 1
    return count
print(steps(6))  # 8
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [Collatz conjecture](https://en.wikipedia.org/wiki/Collatz_conjecture)

## B1 | long | Linear algebra · matrices with A² = I | - | part=B
Let $A$ be a real $2 \times 2$ matrix with $A^2 = I$. Find all possible values of the trace of $A$, with a short explanation.

### Method 1: Shortcut, the eigenvalues can only be 1 or -1
1. If $Av = \lambda v$ with $v \ne 0$, then $v = A^2 v = \lambda^2 v$, so $\lambda^2 = 1$ and $\lambda = \pm 1$.
2. $A$ satisfies $x^2 - 1 = (x-1)(x+1)$, a polynomial with distinct real roots, so $A$ is diagonalisable over $\mathbb{R}$ with both eigenvalues in $\{1, -1\}$. The trace is the sum of the two eigenvalues: $1+1$, $1-1$ or $-1-1$.
3. All three happen: $I$ has trace 2, $-I$ has trace $-2$, and $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ has trace 0. **So the trace is $2$, $0$ or $-2$.**

### Method 2: Cayley–Hamilton, without eigenvectors
1. Write $t = \operatorname{tr} A$ and $d = \det A$. Cayley–Hamilton gives $A^2 = tA - dI$, so $I = tA - dI$, that is, $tA = (1+d)I$.
2. If $t \ne 0$, $A$ is a multiple of $I$, say $A = cI$ with $c^2 = 1$, so $A = \pm I$ and $t = \pm 2$.
3. Otherwise $t = 0$, which does happen (for example $\begin{pmatrix}0&1\\1&0\end{pmatrix}$). Same three values.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(1)
tr = set()
for s in ([1, 1], [1, -1], [-1, -1]):
    P = rng.normal(size=(2, 2))
    A = P @ np.diag(s) @ np.linalg.inv(P)
    assert np.allclose(A @ A, np.eye(2))
    tr.add(float(round(np.trace(A), 9)) + 0.0)
print(sorted(tr))  # [-2.0, 0.0, 2.0]
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Involutory matrix](https://en.wikipedia.org/wiki/Involutory_matrix)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2026-solutions.pdf)

## B2 | num | Combinatorics · binary strings with no two adjacent 1s | 20 | part=B
How many binary strings of length 8 have exactly three 1s, no two of them next to each other? Give a short explanation.

### Method 1: Shortcut, place the 1s in the gaps between the 0s
1. There are five 0s. They make 6 gaps (before the first 0, between 0s, after the last 0).
2. Putting each 1 in a different gap keeps the 1s apart, and every valid string arises this way exactly once.
3. So the count is $\binom63 = 20$. **Answer: 20.**

### Method 2: Shift the positions
1. If the 1s sit at positions $p_1 < p_2 < p_3$ with gaps of at least 2, then $p_1 < p_2 - 1 < p_3 - 2$ are any three distinct numbers from 1 to 6.
2. That is again $\binom63 = 20$.

### Check it by computer
```python
from itertools import product
print(sum(s.count(1) == 3 and all(not (s[i] and s[i + 1]) for i in range(7))
          for s in product([0, 1], repeat=8)))  # 20
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Stars and bars](https://en.wikipedia.org/wiki/Stars_and_bars_(combinatorics))

## B3 | long | Real analysis · Cauchy's exponential equation | - | part=B
Let $f:\mathbb{R}\to\mathbb{R}$ be continuous with $f(x+y) = f(x)f(y)$ for all real $x, y$, and $f(0) = 1$. Show that $f(r) = (f(1))^r$ for every rational number $r$. (Write $r = p/q$ in lowest terms with $p, q$ integers, $q > 0$.)

### Method 1: Shortcut, build up from the integers
1. **$f$ is positive.** $f(x) = f(x/2)^2 \ge 0$. If $f(a) = 0$ for some $a$, then $f(x) = f(a)f(x-a) = 0$ for every $x$, contradicting $f(0) = 1$. So $f(x) > 0$ for all $x$, and in particular $c = f(1) > 0$, so $c^r$ makes sense for every rational $r$.
2. **Positive integers.** By induction, $f(n) = f(n-1)f(1) = c^{n-1}\cdot c = c^n$.
3. **Negative integers.** $f(n)f(-n) = f(0) = 1$, so $f(-n) = c^{-n}$. So $f(m) = c^m$ for every integer $m$.
4. **Reciprocals.** Adding $1/q$ to itself $q$ times, $f(1/q)^q = f(1) = c$. Since $f(1/q) > 0$, it is the positive $q$-th root: $f(1/q) = c^{1/q}$.
5. **Any rational.** $f(p/q) = f(1/q)^p$ by step 2 or 3 applied to the same additivity (for $p < 0$ use $f(-x) = 1/f(x)$). So $f(p/q) = c^{p/q}$. $\blacksquare$
6. Continuity is not needed here; it is what later extends the formula from rationals to all reals (B4).

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Cauchy's functional equation](https://en.wikipedia.org/wiki/Cauchy%27s_functional_equation)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2026-solutions.pdf)

## B4 | long | Real analysis · monotone exponential functions | - | part=B
For $f$ as in B3, assume $f(x) = (f(1))^x$ for all real $x$. For which values of $f(1)$ is $f$ strictly increasing?

### Method 1: Shortcut, the base decides
1. From B3, $c = f(1) > 0$, so $f(x) = c^x = e^{x \ln c}$.
2. $f'(x) = \ln c \cdot c^x$, and $c^x > 0$, so the sign of $f'$ is the sign of $\ln c$.
3. If $c > 1$, $f' > 0$ everywhere: strictly increasing. If $c = 1$, $f \equiv 1$ is constant. If $0 < c < 1$, $f$ is strictly decreasing.
4. **So $f$ is strictly increasing exactly when $f(1) > 1$.**

### Method 2: Without derivatives
1. For $x < y$, $f(y) = f(x) f(y-x) = f(x)\,c^{y-x}$ with $f(x) > 0$.
2. So $f(y) > f(x)$ exactly when $c^{y-x} > 1$ for every positive $y - x$, which holds exactly when $c > 1$.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Exponential function](https://en.wikipedia.org/wiki/Exponential_function)

## B5 | long | Number theory · divisibility of power sums | - | part=B
Find all natural numbers $n \ge 1$ such that $1 + 2 + \dots + n$ divides $1^2 + 2^2 + \dots + n^2$. (Listing the first few such $n$ is enough to show the pattern, but explain.)

### Method 1: Shortcut, divide the two closed forms
1. $\sum k = \frac{n(n+1)}{2}$ and $\sum k^2 = \frac{n(n+1)(2n+1)}{6}$.
2. Their ratio is $\frac{2n+1}{3}$. So the first divides the second exactly when $3 \mid 2n+1$.
3. $2n + 1 \equiv 0 \pmod 3$ means $2n \equiv 2$, that is, $n \equiv 1 \pmod 3$.
4. **So $n = 1, 4, 7, 10, 13, \dots$, all $n$ with $n \equiv 1 \pmod 3$.**

### Check it by computer
```python
print([n for n in range(1, 30) if sum(k*k for k in range(1, n+1)) % sum(range(1, n+1)) == 0])
# [1, 4, 7, 10, 13, 16, 19, 22, 25, 28]
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Square pyramidal number](https://en.wikipedia.org/wiki/Square_pyramidal_number)

## B6 | long | Probability · records in a random permutation | - | part=B
A list $(a_1, \dots, a_n)$ is a uniformly random ordering of $1, 2, \dots, n$. Position $i$ is a "new maximum" if $a_i$ is larger than every earlier entry (position 1 always is). For example, $(3, 1, 4, 2, 5)$ has new maxima at positions 1, 3 and 5. For $1 \le i \le n$, find the probability that position $i$ is a new maximum.

### Method 1: Shortcut, the largest of the first $i$ is equally likely to be anywhere among them
1. Position $i$ is a new maximum exactly when $a_i$ is the largest of $a_1, \dots, a_i$.
2. In a uniformly random ordering, the first $i$ entries are in uniformly random order among themselves, so their largest is equally likely to be in any of the $i$ places.
3. **So the probability is $1/i$.** (Position 1 gives $1/1 = 1$, as it should.)

### Method 2: Count directly
1. Choose which $i$ values go in the first $i$ places: $\binom{n}{i}$ ways. Put the largest of them last ($1$ way), order the other $i-1$ ($(i-1)!$ ways), and order the remaining $n-i$ values ($(n-i)!$ ways).
2. Probability $= \frac{\binom ni (i-1)!(n-i)!}{n!} = \frac{(i-1)!}{i!} = \frac1i$.

### Check it by computer
```python
from itertools import permutations
from fractions import Fraction as F
n = 6
P = list(permutations(range(1, n + 1)))
print([str(F(sum(p[i] == max(p[:i + 1]) for p in P), len(P))) for i in range(n)])
# ['1', '1/2', '1/3', '1/4', '1/5', '1/6']
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Records in random permutations](https://en.wikipedia.org/wiki/Random_permutation_statistics)

## B7 | long | Probability · expected number of records | - | part=B
In the setting of B6, what is the expected number of new maxima in the list?

### Method 1: Shortcut, indicator variables and linearity
1. Let $X_i = 1$ if position $i$ is a new maximum and $0$ otherwise. The number of new maxima is $X = X_1 + \dots + X_n$.
2. $E[X_i] = P(X_i = 1) = 1/i$ by B6. Linearity of expectation needs no independence.
3. **So $E[X] = 1 + \frac12 + \frac13 + \dots + \frac1n = H_n$**, the $n$-th harmonic number, which grows like $\ln n$.

### Check it by computer
```python
from itertools import permutations
from fractions import Fraction as F
n = 6
P = list(permutations(range(n)))
avg = F(sum(sum(p[i] == max(p[:i + 1]) for i in range(n)) for p in P), len(P))
print(avg, sum(F(1, i) for i in range(1, n + 1)))  # 49/20 49/20
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Harmonic number](https://en.wikipedia.org/wiki/Harmonic_number)

## B8 | num | Programming · tracing a loop | 5 | part=B
Questions B8 and B9 use this function on a positive integer `n`:

```
Steps(n):
    count = 0
    while n > 1:
        if n % 2 == 0: n = n / 2
        else:          n = n - 1
        count = count + 1
    return count
```

What is `Steps(13)`?

### Method 1: Shortcut, follow the numbers
1. $13 \to 12 \to 6 \to 3 \to 2 \to 1$.
2. Five arrows, so **`Steps(13)` = 5.**

### Check it by computer
```python
def Steps(n):
    count = 0
    while n > 1:
        n = n // 2 if n % 2 == 0 else n - 1
        count += 1
    return count
print(Steps(13))  # 5
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2026-solutions.pdf)

## B9 | long | Algorithms · analysing a loop in binary | - | part=B
For the function `Steps` of B8, let $n$ be a positive integer with exactly $k$ binary digits. What is the largest possible value of `Steps(n)`, and for which $n$ (in terms of $k$) is it reached?

### Method 1: Shortcut, read the loop in binary
1. Halving an even number deletes its last binary digit, a 0. Subtracting 1 from an odd number turns its last digit from 1 to 0.
2. So, if $n$ has $k$ digits of which $s$ are 1s, the loop deletes $k - 1$ digits (until only the leading 1 is left) and clears each of the other $s - 1$ ones once. Hence `Steps(n)` $= (k-1) + (s-1)$.
3. This is largest when every digit is 1, $s = k$: **the maximum is $2k - 2$, reached only at $n = 2^k - 1$** (binary $11\dots1$).
4. Check with $k = 4$: $15 \to 14 \to 7 \to 6 \to 3 \to 2 \to 1$ is 6 steps $= 2\cdot4 - 2$.

### Check it by computer
```python
def Steps(n):
    count = 0
    while n > 1:
        n = n // 2 if n % 2 == 0 else n - 1
        count += 1
    return count
for k in range(1, 9):
    r = range(2**(k - 1), 2**k)
    best = max(Steps(n) for n in r)
    print(k, best, [n for n in r if Steps(n) == best])   # best = 2k-2 at 2^k - 1
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)
- [Binary number](https://en.wikipedia.org/wiki/Binary_number)

## B10 | long | Algorithms · one-pass maximum and count | - | part=B
A sequence $a_1, \dots, a_n$ is read once, in order, keeping two values $M$ and $c$. At the start $M = a_1$ and $c = 1$. For each later $a_i$: if $a_i > M$, set $M = a_i$ and $c = 1$; if $a_i = M$, add 1 to $c$; otherwise change nothing. What are $M$ and $c$ at the end for the sequence 3, 1, 4, 1, 5, 9, 2, 6, 5, 9?

### Method 1: Shortcut, trace only the moments when something changes
1. Start $M = 3, c = 1$. Then 4 gives $M = 4, c = 1$; 5 gives $M = 5, c = 1$; 9 gives $M = 9, c = 1$.
2. After that, 2, 6 and 5 are smaller than 9, so nothing changes, and the final 9 equals $M$, so $c = 2$.
3. **At the end $M = 9$ and $c = 2$.**

### Check it by computer
```python
a = [3, 1, 4, 1, 5, 9, 2, 6, 5, 9]
M, c = a[0], 1
for x in a[1:]:
    if x > M: M, c = x, 1
    elif x == M: c += 1
print(M, c)  # 9 2
```

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2026-solutions.pdf)

## B11 | long | Algorithms · loop invariants | - | part=B
For the procedure of B10, applied to any sequence $a_1, \dots, a_n$, what do $M$ and $c$ mean at the end? Justify in one or two sentences.

### Method 1: Shortcut, state the loop invariant
1. Claim: after reading $a_1, \dots, a_i$, $M$ is the largest of them and $c$ is how many of them equal $M$.
2. It holds after $a_1$ ($M = a_1$, $c = 1$). If it holds after $i - 1$ elements, then a larger $a_i$ becomes the new maximum, seen once so far; an equal $a_i$ is one more copy of the maximum; a smaller one changes neither. So it holds after $i$.
3. **At the end, $M$ is the maximum of the sequence and $c$ is the number of times the maximum occurs.** (In B10, 9 occurs twice.)

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)
- [Loop invariant](https://en.wikipedia.org/wiki/Loop_invariant)

## B12 | num | Number theory · inclusion and exclusion | 2842 | part=B
Find the sum of all integers from 1 to 100 that are multiples of neither 3 nor 7.

### Method 1: Shortcut, subtract multiples of 3 and of 7, add back multiples of 21
1. All: $1 + \dots + 100 = 5050$.
2. Multiples of 3: $3(1 + \dots + 33) = 3 \cdot 561 = 1683$. Multiples of 7: $7(1 + \dots + 14) = 7 \cdot 105 = 735$.
3. Multiples of 21 were subtracted twice: $21(1 + 2 + 3 + 4) = 210$.
4. $5050 - 1683 - 735 + 210 = 2842$. **Answer: 2842.**

### Check it by computer
```python
print(sum(k for k in range(1, 101) if k % 3 and k % 7))  # 2842
```

### Sources
- [Lesson: Venn diagrams](/lessons/venn-diagrams)
- [Inclusion–exclusion principle](https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle)

## B13 | num | Number theory · congruences | 1 | part=B hint="Type the remainder as a whole number."
Let $p$ be a prime and $n$ a natural number such that $p$ divides $n^2 + n + 1$. What remainders can $n^3$ leave on division by $p$?

### Method 1: Shortcut, multiply by $n - 1$
1. $n^3 - 1 = (n - 1)(n^2 + n + 1)$.
2. $p$ divides the second factor, so $p \mid n^3 - 1$, that is, $n^3 \equiv 1 \pmod p$.
3. **The only possible remainder is 1.** (It does happen, e.g. $p = 7$, $n = 2$: $4 + 2 + 1 = 7$ and $8 = 7 + 1$.)

### Check it by computer
```python
from sympy import primerange
print({pow(n, 3, p) for p in primerange(2, 200) for n in range(1, 300) if (n*n + n + 1) % p == 0})  # {1}
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Modular arithmetic](https://en.wikipedia.org/wiki/Modular_arithmetic)

## B14 | long | Number theory · cube roots of unity mod p | - | part=B
With $p$ and $n$ as in B13, suppose also $p > 3$. Show that $1$, $n$ and $n^2$ leave three different remainders on division by $p$.

### Method 1: Shortcut, rule out each coincidence
1. **$n \not\equiv 0$.** If $p \mid n$, then $n^2 + n + 1 \equiv 1$, which $p$ does not divide. So $n$ is invertible mod $p$.
2. **$n \not\equiv 1$.** If $n \equiv 1$, then $n^2 + n + 1 \equiv 3$, so $p \mid 3$, impossible for $p > 3$.
3. **$n^2 \not\equiv n$.** That would mean $n(n-1) \equiv 0$, so $n \equiv 0$ or $1$ (a prime dividing a product divides a factor), both ruled out above.
4. **$n^2 \not\equiv 1$.** By B13, $n^3 \equiv 1$. If also $n^2 \equiv 1$, then $n = n^3 \cdot (n^2)^{-1} \equiv 1$, ruled out in step 2.
5. So the three remainders are pairwise different. $\blacksquare$

### Method 2: Why $p > 3$ is needed
1. With $p = 3$ and $n = 1$: $1 + 1 + 1 = 3$ is divisible by 3, but $1, n, n^2$ all leave remainder 1. So the condition can't be dropped.

### Check it by computer
```python
from sympy import primerange
bad = [(p, n) for p in primerange(5, 300) for n in range(1, p)
       if (n*n + n + 1) % p == 0 and len({1, n % p, n*n % p}) < 3]
print(bad)  # []
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Root of unity modulo n](https://en.wikipedia.org/wiki/Root_of_unity_modulo_n)

## B15 | num | Number theory · digit equations | 27 | part=B
Find all two-digit positive integers that equal three times the sum of their digits.

### Method 1: Shortcut, write the number as $10a + b$
1. $10a + b = 3(a + b)$ gives $7a = 2b$.
2. With $1 \le a \le 9$ and $0 \le b \le 9$: $7a$ must be even, so $a$ is even, and $b = 7a/2 \le 9$ forces $a = 2$, $b = 7$.
3. **The only such number is 27** (indeed $3(2 + 7) = 27$).

### Check it by computer
```python
print([m for m in range(10, 100) if m == 3 * (m // 10 + m % 10)])  # [27]
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Digit sum](https://en.wikipedia.org/wiki/Digit_sum)

## B16 | long | Graph theory · degree sequences (handshakes) | - | part=B
Five people A, B, C, D, E meet, and each writes down how many of the others they shook hands with (so each number is between 0 and 4). Give one possible list of the five numbers in which some value repeats at least twice but not all values are equal, and describe handshakes that produce it.

### Method 1: Shortcut, a triangle plus a separate pair
1. Let A, B, C all shake hands with each other (three handshakes) and D shake hands with E (one handshake), and no others.
2. Then A, B, C each record 2 and D, E each record 1: **the list $(2, 2, 2, 1, 1)$** works. Values repeat, and they are not all equal.
3. Any list must have an even sum (each handshake is counted twice, once by each person), and here $2+2+2+1+1 = 8 = 2 \times 4$ handshakes. This is a good check on any answer you invent.

### Method 2: Other valid answers
1. Many lists work, for instance $(1, 1, 0, 0, 0)$ from a single handshake A–B, or $(4, 1, 1, 1, 1)$ from A shaking hands with everyone else.
2. In fact a repeat is forced: five people can't have five different counts, because 0 and 4 can't both occur (someone who shook everyone's hand means nobody has 0). So only the "not all equal" part needs care.

### Check it by computer
```python
from itertools import combinations
edges = [("A", "B"), ("B", "C"), ("C", "A"), ("D", "E")]
print([sum(p in e for e in edges) for p in "ABCDE"])  # [2, 2, 2, 1, 1]
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Handshaking lemma](https://en.wikipedia.org/wiki/Handshaking_lemma)

## B17 | long | Logical reasoning · truth-tellers and liars | - | part=B
An AI system has produced three models $M_1, M_2, M_3$, and exactly one of them is faulty. $M_1$ says "$M_2$ is faulty", $M_2$ says "$M_3$ is faulty", and $M_3$ says "$M_1$ is not faulty". A faulty model only makes false statements and a working model only makes true ones. Which model is faulty? Explain.

### Method 1: Shortcut, test each suspect
1. **$M_1$ faulty?** Then $M_2$ tells the truth, so $M_3$ is faulty too: two faulty models, impossible.
2. **$M_3$ faulty?** Then $M_1$ tells the truth, so $M_2$ is faulty too: impossible again.
3. **$M_2$ faulty?** $M_1$ (working) says $M_2$ is faulty: true. $M_2$ (faulty) says $M_3$ is faulty: false, as it must be. $M_3$ (working) says $M_1$ is not faulty: true. Everything fits.
4. **So $M_2$ is the faulty model.**

### Check it by computer
```python
for f in (1, 2, 3):
    claims = {1: f == 2, 2: f == 3, 3: f != 1}
    if all(claims[m] == (m != f) for m in (1, 2, 3)):
        print("faulty:", f)   # faulty: 2
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Knights and Knaves](https://en.wikipedia.org/wiki/Knights_and_Knaves)

## B18 | long | Linear algebra · projections (A² = A) | - | part=B
Let $A$ be a real $n \times n$ matrix with $A^2 = A$. (a) Show that if $x$ is in the image of $A$, then $Ax = x$. (b) Show that every $v \in \mathbb{R}^n$ can be written in exactly one way as $v = u + w$ with $Au = u$ and $Aw = 0$.

### Method 1: Shortcut, split $v$ as $Av + (v - Av)$
1. **(a)** If $x = Ay$ for some $y$, then $Ax = A^2 y = Ay = x$.
2. **(b) Existence.** Put $u = Av$ and $w = v - Av$. Then $u + w = v$, $Au = A^2 v = Av = u$, and $Aw = Av - A^2 v = 0$.
3. **(b) Uniqueness.** Suppose also $v = u' + w'$ with $Au' = u'$ and $Aw' = 0$. Apply $A$: $Av = Au' + Aw' = u'$. So $u' = Av = u$, and then $w' = v - u' = w$. $\blacksquare$
4. In words: $\mathbb{R}^n$ is the direct sum of the image of $A$ and its null space, and $A$ is the projection onto the image along the null space.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
P = rng.normal(size=(4, 4))
A = P @ np.diag([1, 1, 0, 0]) @ np.linalg.inv(P)       # an idempotent matrix
v = rng.normal(size=4); u, w = A @ v, v - A @ v
print(np.allclose(A @ A, A), np.allclose(A @ u, u), np.allclose(A @ w, 0), np.allclose(u + w, v))
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Projection (linear algebra)](https://en.wikipedia.org/wiki/Projection_(linear_algebra))

## B19 | long | Statistics · maximum of uniform samples | - | part=B
Let $X_1, X_2, X_3$ be independent, each uniform on $(0, \theta)$ with density $1/\theta$ there, where $\theta > 0$ is unknown. Let $T = \max(X_1, X_2, X_3)$. (a) Find the distribution function and density of $T$. (b) Find $E(T)$ and $\operatorname{Var}(T)$.

### Method 1: Shortcut, the maximum is at most $t$ when all three are
1. **(a)** For $0 < t < \theta$: $P(T \le t) = P(X_1 \le t)P(X_2 \le t)P(X_3 \le t) = (t/\theta)^3$. So $F_T(t) = 0$ for $t \le 0$, $(t/\theta)^3$ for $0 < t < \theta$, and $1$ for $t \ge \theta$.
2. Differentiate: $f_T(t) = \frac{3t^2}{\theta^3}$ for $0 < t < \theta$, and 0 elsewhere.
3. **(b)** $E(T) = \int_0^\theta t\cdot\frac{3t^2}{\theta^3}\,dt = \frac{3\theta}{4}$.
4. $E(T^2) = \int_0^\theta \frac{3t^4}{\theta^3}\,dt = \frac{3\theta^2}{5}$, so $\operatorname{Var}(T) = \frac{3\theta^2}{5} - \frac{9\theta^2}{16} = \frac{3\theta^2}{80}$.
5. **So $E(T) = 3\theta/4$ and $\operatorname{Var}(T) = 3\theta^2/80$.** (So $T$ underestimates $\theta$ on average, and $\frac43 T$ is an unbiased estimator.)

### Check it by computer
```python
import sympy as sp
t, th = sp.symbols("t theta", positive=True)
f = sp.diff((t / th)**3, t)
E = sp.integrate(t * f, (t, 0, th)); E2 = sp.integrate(t**2 * f, (t, 0, th))
print(f, E, sp.simplify(E2 - E**2))  # 3*t**2/theta**3 3*theta/4 3*theta**2/80
```

### Sources
- [Lesson: Estimation and MLE](/lessons/estimation-mle)
- [Order statistic](https://en.wikipedia.org/wiki/Order_statistic)

## B20 | long | Probability · Chebyshev's inequality vs exact value | - | part=B
Chebyshev's inequality says that for any random variable $X$ with mean $\mu$ and variance $\sigma^2$, and any $k > 0$, $P(|X - \mu| < k\sigma) \ge 1 - 1/k^2$. Let $X$ be exponential with rate $\lambda$ (mean $1/\lambda$, variance $1/\lambda^2$). A student claims $P\left(|X - 1/\lambda| < 2/\lambda\right) \ge 3/4$. Is the claim true? Check by computing the exact probability, and say what this shows about Chebyshev's inequality.

### Method 1: Shortcut, the event is just $X < 3/\lambda$
1. Here $\sigma = 1/\lambda$, so the event is $|X - \mu| < 2\sigma$, and Chebyshev with $k = 2$ gives at least $1 - \frac14 = \frac34$. So the claim is true.
2. Exactly: $|X - 1/\lambda| < 2/\lambda$ means $-1/\lambda < X < 3/\lambda$, and $X \ge 0$ anyway, so it is $X < 3/\lambda$.
3. $P(X < 3/\lambda) = 1 - e^{-\lambda \cdot 3/\lambda} = 1 - e^{-3} \approx 0.9502$, for every $\lambda$.
4. **The claim is true; the exact probability is $1 - e^{-3} \approx 0.950$, well above $0.75$.** Chebyshev's bound is valid for every distribution, so it is often loose for a particular one: it trades sharpness for generality.

### Check it by computer
```python
import numpy as np
from scipy import stats
lam = 2.5
X = stats.expon(scale=1 / lam)
print(X.cdf(3 / lam) - X.cdf(-1 / lam), 1 - np.exp(-3))  # both about 0.9502
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Chebyshev's inequality](https://en.wikipedia.org/wiki/Chebyshev%27s_inequality)
