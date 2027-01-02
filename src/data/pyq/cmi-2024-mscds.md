---
id: cmi-2024-mscds
exam: cmi
year: 2024
subject: Data Science (M.Sc.)
title: CMI 2024, M.Sc. Data Science entrance
paper: https://www.cmi.ac.in/admissions/sample-qp/mscds2024.pdf
source: official
status: verified
key: Checked against CMI's own solutions (https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf); every Part A answer and every final result in Part B agrees with them.
marking: Part A has 20 multiple-choice questions; each may have one or more right options, and a question scores only if you mark all the right ones and no wrong one (no partial credit). Part A is a screening test. Part B has 20 short-answer questions, each answered with a short explanation; it is graded only if you clear the Part A cut-off. The paper does not print marks per question or the time allowed.
notes: Questions are restated in our own words; open the official paper for the exact wording. In the question paper, the equation numbers inside the options of Part A question 6 print as "(??)"; we use the numbering from CMI's solutions. Part B question 18 is restated the way CMI's solutions read it (percentage fall in monthly revenue). The Part B answers here are model solutions written by us; CMI's own solutions are linked above.
---

## A1 | msq | Number theory · divisibility tests | a;c | part=A
Let $A = 1234679580$ and $B = 1234789560$. Which statements are true?
- Both $A$ and $B$ are divisible by 36.
- Both $A$ and $B$ are divisible by 72.
- Of the two, only $B$ is divisible by 120.
- $A$ is divisible by 80.

### Method 1: Shortcut, test the prime-power parts 8, 9, 5 and 16
1. Digit sums: $A$ has $1+2+3+4+6+7+9+5+8+0 = 45$ and $B$ has $1+2+3+4+7+8+9+5+6+0 = 45$. Both are divisible by 9.
2. Last two digits: 80 and 60 are both divisible by 4. So both numbers are divisible by $4 \times 9 = 36$: (a) is true.
3. Last three digits: $580 = 8 \times 72 + 4$ is not divisible by 8, while $560 = 8 \times 70$ is. So $A$ is not divisible by 8, hence not by 72, and (b) is false.
4. $120 = 8 \times 3 \times 5$. $B$ is divisible by 8, by 3 and by 5 (it ends in 0), so by 120; $A$ fails the test for 8. So only $B$ is divisible by 120: (c) is true.
5. $80 = 16 \times 5$ needs divisibility by 16, and $A$ is not even divisible by 8. (d) is false. **Answer (a) and (c).**

### Check it by computer
```python
A, B = 1234679580, 1234789560
for d in (36, 72, 120, 80):
    print(d, A % d == 0, B % d == 0)
# 36 True True / 72 False True / 120 False True / 80 False False
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Divisibility rule](https://en.wikipedia.org/wiki/Divisibility_rule)

## A2 | msq | Calculus · intermediate value theorem | b;d | part=A
Which statements are true?
- $x^3 + x - 1 = 0$ has at least one real root in $[-1, 0)$.
- $x^3 + x - 1 = 0$ has at least one real root in $[0, 1)$.
- $x^3 + x + 1 = 0$ has at least one real root in $[0, 1)$.
- $x^3 + x + 1 = 0$ has at least one real root in $[-1, 0)$.

### Method 1: Shortcut, both cubics are increasing, so check signs at the ends
1. Both $x^3 + x - 1$ and $x^3 + x + 1$ have derivative $3x^2 + 1 > 0$, so each is strictly increasing and has exactly one real root.
2. For $f(x) = x^3 + x - 1$: $f(0) = -1 < 0$ and $f(1) = 1 > 0$, so the root lies in $(0, 1)$, which is inside $[0, 1)$. (b) is true. On $[-1, 0)$, $f < f(0) = -1 < 0$, so no root there: (a) is false.
3. For $g(x) = x^3 + x + 1$: $g(-1) = -1 < 0$ and $g(0) = 1 > 0$, so the root lies in $(-1, 0)$. (d) is true. On $[0, 1)$, $g \ge g(0) = 1 > 0$: (c) is false. **Answer (b) and (d).**

### Check it by computer
```python
import numpy as np
print(np.roots([1, 0, 1, -1]).real[np.isreal(np.roots([1, 0, 1, -1]))])  # about 0.682
print(np.roots([1, 0, 1, 1]).real[np.isreal(np.roots([1, 0, 1, 1]))])    # about -0.682
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Intermediate value theorem](https://en.wikipedia.org/wiki/Intermediate_value_theorem)

## A3 | msq | Logical reasoning · round-robin tournament | a;c | part=A
Twenty-six children, A to Z, play a round-robin chess tournament: every pair plays once, a win gives 2 points, a loss 0 and a draw 1. No game is drawn, no two children end with the same score, and the final ranking is A lowest, B next, and so on up to Z highest. Which statements are true?
- K lost to Q.
- K lost to B.
- M lost to N.
- If L lost to M, then N lost to M.

### Method 1: Shortcut, distinct scores force a strict pecking order
1. Each child plays 25 games, so a score is $2w$ with $w$ wins between 0 and 25. Twenty-six different scores from 26 possible values means the win counts are exactly $0, 1, 2, \dots, 25$.
2. Z has 25 wins, so Z beat everyone. Y has 24 wins and lost to Z, so Y beat everyone else. Going down the list the same way, each child beat exactly the children ranked below and lost to those above.
3. Q is above K, so K lost to Q: (a) is true. K is above B, so K beat B: (b) is false.
4. N is above M, so M lost to N: (c) is true.
5. In (d), "L lost to M" is true, but "N lost to M" is false (N beat M). A true premise with a false conclusion makes the statement false. **Answer (a) and (c).**

### Sources
- [Lesson: Games and tournaments](/lessons/games-and-tournaments)
- [Round-robin tournament](https://en.wikipedia.org/wiki/Round-robin_tournament)

## A4 | msq | Logical reasoning · wins and losses in a league | a;c;d | part=A
Fourteen volleyball teams $j = 1, \dots, 14$ play a round robin (each pair once, no draws). Team $j$ has $x_j$ wins and $y_j$ losses. Which statements are correct?
- $\sum_j x_j^2 = \sum_j y_j^2$
- $\sum_j x_j^2 > \sum_j y_j^2$
- $\sum_j x_j = \sum_j y_j$
- $\sum_j |x_j| = \sum_j |y_j|$

### Method 1: Shortcut, every game gives one win and one loss, and $x_j + y_j = 13$
1. Each of the $\binom{14}{2} = 91$ games produces exactly one win and one loss, so $\sum x_j = \sum y_j = 91$: (c) is true.
2. Wins and losses are never negative, so $|x_j| = x_j$ and $|y_j| = y_j$, and (d) is the same as (c): true.
3. Each team plays 13 games, so $x_j + y_j = 13$. Then $\sum (x_j^2 - y_j^2) = \sum (x_j - y_j)(x_j + y_j) = 13\left(\sum x_j - \sum y_j\right) = 0$. So (a) is true and (b) is false. **Answer (a), (c) and (d).**

### Check it by computer
```python
import random
from itertools import combinations
w = [0] * 14
for i, j in combinations(range(14), 2):
    w[random.choice((i, j))] += 1
l = [13 - x for x in w]
print(sum(x * x for x in w) == sum(y * y for y in l), sum(w) == sum(l))  # True True
```

### Sources
- [Lesson: Games and tournaments](/lessons/games-and-tournaments)
- [Round-robin tournament](https://en.wikipedia.org/wiki/Round-robin_tournament)

## A5 | msq | Algebra · inequalities and powers | b;d | part=A
For real numbers $x$ and $y$, which statements are true?
- If $x^2 = y^2$, then $x = y$.
- If $x^3 = y^3$, then $x = y$.
- If $x < y$, then $x^2 < y^2$.
- If $x < y$, then $x^3 < y^3$.

### Method 1: Shortcut, odd powers are strictly increasing, squares are not
1. $t \mapsto t^3$ is strictly increasing on all of $\mathbb{R}$ (its derivative $3t^2$ is zero only at one point). So it is one-to-one and keeps order: (b) and (d) are true.
2. $t \mapsto t^2$ forgets the sign. $x = 1$, $y = -1$ gives $x^2 = y^2$ with $x \ne y$: (a) is false.
3. $x = -2$, $y = 1$ gives $x < y$ but $x^2 = 4 > 1 = y^2$: (c) is false. **Answer (b) and (d).**

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Monotonic function](https://en.wikipedia.org/wiki/Monotonic_function)

## A6 | msq | Linear algebra · solvability of Ax = b | a;b | part=A
Let $A$ be an $n \times n$ real matrix with $n \ge 6$, and $b$ an $n \times 1$ vector. Equation (1) is $Ax = b$ and equation (2) is $A^{T}x = b$, where $A^{T}$ is the transpose. Which statements are correct?
- If (1) has a solution for every $b$, then $A^{-1}$ exists.
- If (1) has a solution for every $b$, then (2) also has a solution for every $b$.
- If (1) has a solution for some $b$, then $A^{-1}$ exists.
- If (1) has a solution for some $b$, then (2) also has a solution for that same $b$.

### Method 1: Shortcut, "every b" means full rank; "some b" says nothing
1. If $Ax = b$ is solvable for every $b$, the columns of $A$ span $\mathbb{R}^n$, so $A$ has rank $n$ and is invertible: (a) is true.
2. Then $A^{T}$ is invertible too, with $(A^{T})^{-1} = (A^{-1})^{T}$, so $A^{T}x = b$ is solvable for every $b$: (b) is true.
3. $b = 0$ always has the solution $x = 0$, even for the zero matrix, so (c) is false.
4. For (d), let $A$ have a single 1 in row 1, column 2 and zeros elsewhere. Then $Ax = e_1$ is solvable ($x = e_2$), but $A^{T}x$ is always a multiple of $e_2$, so $A^{T}x = e_1$ has no solution. (d) is false. **Answer (a) and (b).**

### Check it by computer
```python
import numpy as np
n = 6
A = np.zeros((n, n)); A[0, 1] = 1
e1 = np.eye(n)[0]
def solvable(M, b):
    return np.linalg.matrix_rank(M) == np.linalg.matrix_rank(np.column_stack([M, b]))
print(solvable(A, e1), solvable(A.T, e1))  # True False
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Invertible matrix](https://en.wikipedia.org/wiki/Invertible_matrix)

## A7 | msq | Calculus · standard inequalities | a;b;c | part=A
Which inequalities are correct?
- $1 + x \le e^{x}$ for all real $x$
- $2^{n} \le 2 \cdot n!$ for all positive integers $n$
- $(1 + x^2)^{n} \le (1 + x)^{2n}$ for all $x > 0$ and positive integers $n$
- $\sin x \le \tan x$ for all $x \in (-\pi/2, \pi/2)$

### Method 1: Shortcut, a tangent line, an induction, and one bad point
1. (a): $e^{x}$ is convex and $y = 1 + x$ is its tangent line at $x = 0$, so the curve never dips below it. (Taylor with remainder: $e^{x} = 1 + x + \frac{e^{c}}{2}x^2 \ge 1 + x$.) True.
2. (b): $n = 1$ gives $2 \le 2$ and $n = 2$ gives $4 \le 4$. Going from $n$ to $n+1$ doubles the left side and multiplies the right side by $n + 1 \ge 3$, so the inequality stays true. True.
3. (c): for $x > 0$, $(1+x)^2 = 1 + 2x + x^2 > 1 + x^2 > 0$; raise both sides to the power $n$. True.
4. (d): at $x = -\pi/4$, $\sin x = -\tfrac{\sqrt2}{2} \approx -0.71$ and $\tan x = -1$, so $\sin x > \tan x$. It fails for every negative $x$ in the interval (it holds only on $[0, \pi/2)$). False. **Answer (a), (b) and (c).**

### Check it by computer
```python
import numpy as np
from math import factorial
x = np.linspace(-30, 30, 100001)
print(np.all(1 + x <= np.exp(x)))                                  # True
print(all(2**n <= 2 * factorial(n) for n in range(1, 60)))         # True
print(np.sin(-np.pi / 4) <= np.tan(-np.pi / 4))                    # False
```

### Sources
- [Lesson: Mean value theorem and Taylor series](/lessons/mean-value-theorem-and-taylor)
- [List of inequalities](https://en.wikipedia.org/wiki/List_of_inequalities)

## A8 | msq | Linear algebra · transposes and inverses | c | part=A
Which statements hold for all $n \times n$ matrices $A$ and $B$?
- $(A^{T}A)^{T} = AA^{T}$
- If $A$ and $B$ are invertible, then $(AB)^{-1} = A^{-1}B^{-1}$.
- $(A + B)^{T} = A^{T} + B^{T}$
- If $Ax = Bx$ for some $n \times 1$ vector $x$, then $Ay = By$ for every $n \times 1$ vector $y$.

### Method 1: Shortcut, reverse the order, then test small examples
1. (a): $(A^{T}A)^{T} = A^{T}(A^{T})^{T} = A^{T}A$, which is usually not $AA^{T}$. With $A = \begin{pmatrix}0&1\\0&0\end{pmatrix}$, $A^{T}A = \begin{pmatrix}0&0\\0&1\end{pmatrix}$ but $AA^{T} = \begin{pmatrix}1&0\\0&0\end{pmatrix}$. False.
2. (b): the inverse of a product reverses the order, $(AB)^{-1} = B^{-1}A^{-1}$. It equals $A^{-1}B^{-1}$ only when those commute, which fails for most pairs. False.
3. (c): transposing entry by entry, $(A+B)_{ji} = A_{ji} + B_{ji}$. True.
4. (d): $x = 0$ satisfies $Ax = Bx$ for any $A$, $B$. False. **Answer (c) only.**

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
A, B = rng.normal(size=(3, 3)), rng.normal(size=(3, 3))
print(np.allclose((A.T @ A).T, A @ A.T))                                  # False
print(np.allclose(np.linalg.inv(A @ B), np.linalg.inv(A) @ np.linalg.inv(B)))  # False
print(np.allclose((A + B).T, A.T + B.T))                                  # True
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Transpose](https://en.wikipedia.org/wiki/Transpose)

## A9 | msq | Algebra · intersections of polynomial graphs | b;c | part=A
Let $f$, $g$, $h$ be real polynomials of degrees 1, 2 and 3. Which statements are true for every such choice? (This question has only three options.)
- The graphs of $f$ and $g$ meet in at least one point.
- The graphs of $f$ and $h$ meet in at least one point.
- The graphs of $g$ and $h$ meet in at least one point.

### Method 1: Shortcut, a difference of odd degree always has a real root
1. The graphs of $p$ and $q$ meet exactly where $p(x) - q(x) = 0$.
2. $h - f$ and $h - g$ both have degree 3 (the $x^3$ term of $h$ cannot cancel). A real polynomial of odd degree goes to $+\infty$ at one end and $-\infty$ at the other, so by the intermediate value theorem it has a real root. (b) and (c) are true.
3. $g - f$ has degree 2 and need not have a real root: $f(x) = 0$ and $g(x) = x^2 + 1$ never meet. (a) is false. **Answer (b) and (c).**

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Intermediate value theorem](https://en.wikipedia.org/wiki/Intermediate_value_theorem)

## A10 | mcq | Calculus · related rates | c | part=A
A ball of ice of radius 20 m is dropped into hot water. It stays a sphere, and its radius shrinks at a constant 0.5 m/s. How fast is its volume shrinking at the moment the radius is 15 m?
- $100\pi$ m³/s
- $225\pi$ m³/s
- $450\pi$ m³/s
- $600\pi$ m³/s

### Method 1: Shortcut, $dV/dt$ is surface area times $dr/dt$
1. $V = \frac43\pi r^3$, so $\frac{dV}{dt} = 4\pi r^2 \frac{dr}{dt}$.
2. At $r = 15$: $4\pi \times 225 \times 0.5 = 450\pi$ m³/s. **Answer (c).**
3. $225\pi$ forgets the factor $4 \times 0.5 = 2$, and $600\pi$ would be the rate at a larger radius (about 17.3 m); the starting radius 20 m is not needed.

### Check it by computer
```python
import sympy as sp
r, t = sp.symbols("r t")
V = sp.Rational(4, 3) * sp.pi * r**3
print(sp.diff(V, r).subs(r, 15) * sp.Rational(1, 2))  # 450*pi
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Related rates](https://en.wikipedia.org/wiki/Related_rates)

## A11 | mcq | Algebra · range of a quadratic in sin x | d | part=A
What is the range of $f(x) = \sin^2 x - \sin x + 2$ over all real $x$?
- $[0, 2]$
- $[1, 2]$
- $[1, 4]$
- $[7/4, 4]$

### Method 1: Shortcut, put $s = \sin x \in [-1, 1]$ and complete the square
1. $f = s^2 - s + 2 = \left(s - \tfrac12\right)^2 + \tfrac74$, with $s$ taking every value in $[-1, 1]$.
2. The smallest value is at $s = \tfrac12$ (inside the interval): $\tfrac74$.
3. The largest is at the end farther from $\tfrac12$, which is $s = -1$: $1 + 1 + 2 = 4$. **Answer (d).**
4. Options with a minimum of 0 or 1 ignore the $+\tfrac74$, and $[1, 2]$ uses only the end $s = 1$.

### Check it by computer
```python
import numpy as np
x = np.linspace(0, 2 * np.pi, 1000001)
f = np.sin(x)**2 - np.sin(x) + 2
print(f.min(), f.max())  # 1.75 4.0
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Completing the square](https://en.wikipedia.org/wiki/Completing_the_square)

## A12 | mcq | Programming · tracing a two-largest loop | d | part=A
A function `foo(A, n)` works on a 0-indexed array $A$ of $n \ge 2$ positive integers. It sets `first` to the larger of $A[0], A[1]$ and `second` to the smaller. Then for $i = 2, \dots, n-1$: if $A[i] >$ `second`, it checks whether $A[i] >$ `first`; if so, `second` becomes the old `first` and `first` becomes $A[i]$, otherwise `second` becomes $A[i]$. It returns `first * second`. What does `foo(A, 10)` return for $A = [15, 7, 16, 12, 17, 14, 16, 4, 13, 12]$?
- 28
- 144
- 180
- 272

### Method 1: Shortcut, the loop keeps the two largest entries
1. The code is the standard "top two" scan: `first` is the largest value seen so far and `second` the next largest (counting a repeated value only when it is strictly bigger than `second`).
2. Trace: start 15, 7. Then 16 gives (16, 15); 12 does nothing; 17 gives (17, 16); 14, 16, 4, 13, 12 are none of them above 16, so nothing changes.
3. Return $17 \times 16 = 272$. **Answer (d).**
4. 180 is $15 \times 12$ and 144 is $12 \times 12$, products of values that never end up in the top two.

### Check it by computer
```python
def foo(A, n):
    first, second = (A[0], A[1]) if A[0] > A[1] else (A[1], A[0])
    for i in range(2, n):
        if A[i] > second:
            if A[i] > first:
                second, first = first, A[i]
            else:
                second = A[i]
    return first * second
print(foo([15, 7, 16, 12, 17, 14, 16, 4, 13, 12], 10))  # 272
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Selection algorithm](https://en.wikipedia.org/wiki/Selection_algorithm)

## A13 | mcq | Programming · longest increasing run | b | part=A
A function `foo(A, n)` sets `max = 0` and `curr = 0`. For $i = 1, \dots, n-1$: if $A[i] > A[i-1]$, it adds 1 to `curr` and, if `curr > max`, sets `max = curr`; otherwise (when $A[i] \le A[i-1]$) it resets `curr = 0`. It returns `max + 1`. What does `foo(A, 8)` return for $A = [1, 3, 5, 2, 4, 7, 6, 8]$?
- 2
- 3
- 4
- 5

### Method 1: Shortcut, it measures the longest strictly increasing run of neighbours
1. `curr` counts consecutive rises, so `max + 1` is the length of the longest block of neighbours that keeps going up.
2. The runs are $1, 3, 5$ (length 3), then $2, 4, 7$ (length 3), then $6, 8$ (length 2).
3. So `max` $= 2$ and the function returns 3. **Answer (b).**
4. 4 or 5 would come from counting an increasing subsequence that skips over a drop (such as 1, 3, 5, 7, 8), but the loop resets at every drop.

### Check it by computer
```python
def foo(A, n):
    mx = curr = 0
    for i in range(1, n):
        if A[i] > A[i - 1]:
            curr += 1
            mx = max(mx, curr)
        else:
            curr = 0
    return mx + 1
print(foo([1, 3, 5, 2, 4, 7, 6, 8], 8))  # 3
```

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)
- [Maximum subarray problem](https://en.wikipedia.org/wiki/Maximum_subarray_problem)

## A14 | mcq | Statistics · estimating from mixed answers | c | part=A
A newspaper surveys 100,000 voters under 25. A random 60% are asked "Have you ever voted in a general election?" and the other 40% are asked "Is it true that you have never voted in a general election?". A database error loses which question each answer went with, but the total number of Yes answers is known: 54,000. Assuming fair sampling and honest answers, what can be said about the percentage of under-25 voters who have voted in a general election?
- It is at most 30%.
- It is more than 30% but less than 60%.
- It is at least 60% but less than 75%.
- Nothing can be estimated from the total number of Yes answers alone.

### Method 1: Shortcut, write the Yes total as a linear function of the unknown share
1. Let $p$ be the share who have voted. In the first group, the voters say Yes: $60{,}000\,p$ answers.
2. In the second group, the non-voters say Yes: $40{,}000\,(1 - p)$ answers.
3. $60{,}000p + 40{,}000(1-p) = 40{,}000 + 20{,}000p = 54{,}000$, so $p = 0.7$, that is 70%. **Answer (c).**
4. (d) is the trap: the two groups have different sizes, so the total does pin down $p$. (With a 50 to 50 split it would not: the total would always be half the sample.)

### Check it by computer
```python
import sympy as sp
p = sp.symbols("p")
print(sp.solve(60000 * p + 40000 * (1 - p) - 54000, p))  # [7/10]
```

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)
- [Randomized response](https://en.wikipedia.org/wiki/Randomized_response)

## A15 | msq | Real analysis · continuity of sums and products | a | part=A
Let $f$ and $g$ be real functions on $\mathbb{R}$. Which statements are true?
- If $f$ is continuous and $g$ is discontinuous, then $f + g$ must be discontinuous.
- If $f$ is continuous and $g$ is discontinuous, then $f \cdot g$ must be discontinuous.
- If $f$ and $g$ are both discontinuous at a point $c$, then $f + g$ is discontinuous at $c$.
- If $f$ and $g$ are both discontinuous at a point $c$, then $f \cdot g$ is discontinuous at $c$.

### Method 1: Shortcut, one subtraction and three counterexamples
1. (a): if $f + g$ were continuous, then $g = (f + g) - f$ would be a difference of continuous functions, hence continuous. Contradiction, so (a) is true.
2. (b): take $f = 0$. Then $f \cdot g = 0$ is continuous whatever $g$ is. False.
3. (c): take $g = -f$ with $f$ the step function ($f = 1$ for $x \ge 0$, $0$ otherwise). Both jump at 0, but $f + g = 0$. False.
4. (d): take $f = g = $ the sign-like function ($1$ for $x \ge 0$, $-1$ for $x < 0$). Both jump at 0, but $f \cdot g = 1$ everywhere. False. **Answer (a) only.**

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Continuous function](https://en.wikipedia.org/wiki/Continuous_function)

## A16 | mcq | Programming · tracing a nested loop | d | part=A
A function `foo(A, n, x)` sets `max = 0`, then for every pair $i < j$ computes `diff = abs(A[i] - A[j])` and, if `diff >= x` and `diff >= max`, sets `max = diff`. It returns `max`. What does `foo(A, 10, 5)` return for $A = [10, 8, 10, 4, 10, 7, 1, 2, 2, 9]$?
- 2
- 4
- 6
- 9

### Method 1: Shortcut, it is the largest pairwise gap, if that gap is at least x
1. Over all pairs, the largest $|A[i] - A[j]|$ is largest value minus smallest: $10 - 1 = 9$.
2. $9 \ge 5$, so it passes the filter, and nothing larger exists. **Answer (d).**
3. 2 and 4 are below the threshold 5 and can never be returned (the only other possible return is 0), and 6 is just one of the qualifying gaps ($10 - 4$), not the largest.

### Check it by computer
```python
A = [10, 8, 10, 4, 10, 7, 1, 2, 2, 9]
mx = 0
for i in range(10):
    for j in range(i + 1, 10):
        d = abs(A[i] - A[j])
        if d >= 5 and d >= mx:
            mx = d
print(mx)  # 9
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Range (statistics)](https://en.wikipedia.org/wiki/Range_(statistics))

## A17 | mcq | Probability · Bayes' theorem | a | part=A
Captain Haddock receives a letter containing a confusing paragraph. It came either from Professor Calculus (prior probability 0.6) or from Thomson and Thompson (prior 0.4). A letter from the professor has a confusing paragraph with probability 0.8; one from Thomson and Thompson with probability 0.05. What is the probability that the professor sent it?
- 0.96
- 0.80
- 0.50
- 0.48

### Method 1: Shortcut, compare the two joint probabilities
1. Professor and confusing: $0.6 \times 0.8 = 0.48$. Thomson and Thompson and confusing: $0.4 \times 0.05 = 0.02$.
2. Given a confusing letter, $P(\text{professor}) = \frac{0.48}{0.48 + 0.02} = \frac{0.48}{0.50} = 0.96$. **Answer (a).**
3. 0.48 is the joint probability (forgot to divide), 0.80 is the likelihood $P(\text{confusing} \mid \text{professor})$, and 0.50 is the total chance of a confusing letter.

### Check it by computer
```python
a, b = 0.6 * 0.8, 0.4 * 0.05
print(round(a / (a + b), 4))  # 0.96
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Bayes' theorem](https://en.wikipedia.org/wiki/Bayes%27_theorem)

## A18 | mcq | Algebra · functional equation f(xy) = f(x) + f(y) | c | part=A
A function $f$ on the positive reals satisfies $f(xy) = f(x) + f(y)$ for all $x, y > 0$, and $f(2024) = 2$. What is $f(1/2024)$?
- 1
- $-1$
- $-2$
- 2

### Method 1: Shortcut, $f(1) = 0$, so $f(1/t) = -f(t)$
1. Put $x = y = 1$: $f(1) = 2f(1)$, so $f(1) = 0$.
2. Put $x = 2024$, $y = 1/2024$: $0 = f(1) = f(2024) + f(1/2024)$.
3. So $f(1/2024) = -2$. **Answer (c).**
4. Logarithms behave this way ($\log(1/t) = -\log t$), which is a quick sanity check; $-1$ would come from halving instead of negating.

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Cauchy's functional equation](https://en.wikipedia.org/wiki/Cauchy%27s_functional_equation)

## A19 | msq | Combinatorics · perfect shuffle | b;c | part=A
A perfect shuffle cuts a deck into two equal halves and interleaves them, starting with the top card of the first half: $[1, 2, \dots, 10]$ becomes $[1, 6, 2, 7, 3, 8, 4, 9, 5, 10]$. The 12-card deck $[3, 6, 11, 4, 7, 9, 2, 8, 5, 10, 12, 1]$ is given one perfect shuffle. Which cards are next to card 4 afterwards?
- 1
- 5
- 10
- 12

### Method 1: Shortcut, card 4 is fourth in the first half, so it meets the fourth card of the second half
1. Halves: $[3, 6, 11, 4, 7, 9]$ and $[2, 8, 5, 10, 12, 1]$.
2. Interleaved: $3, 2, 6, 8, 11, 5, 4, 10, 7, 12, 9, 1$.
3. Card 4 sits between 5 and 10. **Answer (b) and (c).**
4. After the shuffle 12 sits between 7 and 9, and 1 is last, next to 9; picking them comes from miscounting a position.

### Check it by computer
```python
d = [3, 6, 11, 4, 7, 9, 2, 8, 5, 10, 12, 1]
s = [c for pair in zip(d[:6], d[6:]) for c in pair]
i = s.index(4)
print(s, s[i - 1], s[i + 1])  # ... 5 10
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)
- [Faro shuffle](https://en.wikipedia.org/wiki/Faro_shuffle)

## A20 | msq | Combinatorics · undoing a perfect shuffle | a;b | part=A
After one perfect shuffle (as in A19), a 16-card deck reads $[15, 6, 4, 1, 13, 9, 8, 7, 12, 11, 5, 10, 3, 14, 2, 16]$. Which cards were next to card 2 before the shuffle?
- 3
- 6
- 7
- 14

### Method 1: Shortcut, odd places came from the first half, even places from the second
1. The cards in places 1, 3, 5, … are the first half in order: $15, 4, 13, 8, 12, 5, 3, 2$.
2. The cards in places 2, 4, 6, … are the second half: $6, 1, 9, 7, 11, 10, 14, 16$.
3. So the deck before was $15, 4, 13, 8, 12, 5, 3, 2, 6, 1, 9, 7, 11, 10, 14, 16$. Card 2 ended the first half and 6 began the second, so its neighbours were 3 and 6. **Answer (a) and (b).**
4. 14 is one of its neighbours after the shuffle (the other is 16), which is the trap.

### Check it by computer
```python
after = [15, 6, 4, 1, 13, 9, 8, 7, 12, 11, 5, 10, 3, 14, 2, 16]
before = after[0::2] + after[1::2]
i = before.index(2)
print(before[i - 1], before[i + 1])  # 3 6
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)
- [Faro shuffle](https://en.wikipedia.org/wiki/Faro_shuffle)

## B1 | num | Probability · expected winnings in a box game | 4500 | part=B hint="Type the amount in rupees as a whole number."
In the Easy Round of a quiz show, ten boxes are shuffled and labelled 1 to 10. Nine hold a prize of Rs 1,000 each and one is empty. Each question the guest answers correctly opens the box with the same number as the question (question 1 opens box 1, and so on). A prize box adds Rs 1,000 to the guest's earnings; opening the empty box ends the round, and the guest keeps what was earned so far. Chatur answers every question correctly. What are Chatur's expected earnings in this round? Explain.

### Method 1: Shortcut, the empty box is equally likely to be in any place
1. Because the boxes are shuffled, the empty box is box $K$ with $K$ equally likely to be any of $1, \dots, 10$.
2. Chatur opens boxes $1, 2, \dots$ in order and stops at box $K$, having collected $K - 1$ prizes: earnings $1000(K - 1)$.
3. $E[K - 1] = \frac{0 + 1 + \dots + 9}{10} = 4.5$, so the expected earnings are Rs 4,500. **Answer: Rs 4,500.**

### Method 2: Linearity, box by box
1. Prize box $j$ is collected only if it is opened before the empty box. Among those two boxes, each is equally likely to come first, so this has probability $\tfrac12$.
2. Nine prize boxes, each worth Rs 1,000 with probability $\tfrac12$: $9 \times 1000 \times \tfrac12 = $ Rs 4,500.

### Check it by computer
```python
from fractions import Fraction as F
print(F(sum(1000 * (k - 1) for k in range(1, 11)), 10))  # 4500
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Expected value](https://en.wikipedia.org/wiki/Expected_value)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf)

## B2 | num | Probability · uniform position | 0.3 | part=B hint="Type the probability as a decimal."
In the same game as B1, a guest goes on to the second round only by earning at least Rs 7,000 in the Easy Round. Chatur still knows every answer. What is the probability that Chatur goes on to the second round? Explain.

### Method 1: Shortcut, count the places for the empty box
1. Earnings are $1000(K - 1)$, where the empty box is box $K$, uniform on $1, \dots, 10$.
2. $1000(K-1) \ge 7000$ means $K \ge 8$: $K = 8, 9$ or $10$.
3. That is 3 of the 10 equally likely places, so the probability is $3/10 = 0.3$. **Answer: $3/10$.**

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Discrete uniform distribution](https://en.wikipedia.org/wiki/Discrete_uniform_distribution)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf)

## B3 | long | Algebra · a system with square roots | - | part=B
Find all positive real $x, y$ with
$$\sqrt{\frac{x}{y}} + \sqrt{\frac{y}{x}} = \frac52, \qquad \frac{x}{\sqrt{y}} + \frac{y}{\sqrt{x}} = \frac92.$$

### Method 1: Shortcut, the first equation is $z + 1/z = 5/2$
1. Put $z = \sqrt{x/y} > 0$. The first equation is $z + \frac1z = \frac52$, that is $2z^2 - 5z + 2 = 0$, so $z = 2$ or $z = \frac12$.
2. If $z = 2$, then $x = 4y$. The second equation becomes $\frac{4y}{\sqrt y} + \frac{y}{2\sqrt y} = 4\sqrt y + \tfrac12\sqrt y = \tfrac92\sqrt y = \tfrac92$, so $y = 1$ and $x = 4$.
3. If $z = \tfrac12$, then $y = 4x$, and by the symmetry of both equations in $x$ and $y$ we get $x = 1$, $y = 4$.
4. **Answer: $(x, y) = (4, 1)$ or $(1, 4)$.**

### Method 2: Substitute $a = \sqrt x$, $b = \sqrt y$
1. The equations become $\frac{a^2 + b^2}{ab} = \frac52$ and $\frac{a^3 + b^3}{ab} = \frac92$.
2. Dividing, $\frac{a^3 + b^3}{a^2 + b^2} = \frac95$. From the first, $a = 2b$ or $b = 2a$. With $a = 2b$: $\frac{9b^3}{5b^2} = \frac{9b}{5} = \frac95$, so $b = 1$, $a = 2$, giving $x = 4$, $y = 1$. The other case swaps them.

### Check it by computer
```python
import sympy as sp
a, b = sp.symbols("a b", positive=True)
sols = sp.solve([2 * (a**2 + b**2) - 5 * a * b, 2 * (a**3 + b**3) - 9 * a * b], [a, b], dict=True)
print(sorted((s[a]**2, s[b]**2) for s in sols))  # [(1, 4), (4, 1)]
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf)

## B4 | long | Programming · tracing a buggy second-largest function | - | part=B
A quiz asked for `SecondBest(A, n)`, returning the second largest value in a 0-indexed integer array $A$ of length $n$, or `None` if there is none. A student's code: if $n = 1$, return `None`. Otherwise set `first = A[0]`, `second = A[1]`. For $i = 2, \dots, n-1$: if $A[i] \ge$ `first` and $A[i] \ge$ `second`, set `second = first` and then `first = A[i]`; else, if $A[i] \ge$ `second`, set `second = A[i]`. At the end, return `second` if `first != second`, and `None` otherwise. What do `SecondBest([2,2,3], 3)` and `SecondBest([3,2,2], 3)` return? Explain briefly.

### Method 1: Shortcut, trace the one loop step each call makes
1. `[2,2,3]`: start `first = 2`, `second = 2`. At $i = 2$, $3 \ge 2$ and $3 \ge 2$, so `second = 2`, `first = 3`. Since $3 \ne 2$, it returns **2**.
2. `[3,2,2]`: start `first = 3`, `second = 2`. At $i = 2$, $2 \ge 3$ fails; then $2 \ge 2$ holds, so `second = 2`. Since $3 \ne 2$, it returns **2**.
3. **Both calls return 2**, which happens to be the right answer for both arrays (the distinct values are 2 and 3).

### Check it by computer
```python
def second_best(A, n):
    if n == 1:
        return None
    first, second = A[0], A[1]
    for i in range(2, n):
        if A[i] >= first and A[i] >= second:
            second, first = first, A[i]
        elif A[i] >= second:
            second = A[i]
    return second if first != second else None
print(second_best([2, 2, 3], 3), second_best([3, 2, 2], 3))  # 2 2
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf)

## B5 | long | Programming · finding a counterexample | - | part=B
For the student's `SecondBest` code in B4, give an array $A$ with exactly 3 elements for which `SecondBest(A, 3)` is wrong. Say what the code returns and what the right answer is.

### Method 1: Shortcut, the code never orders A[0] and A[1]
1. The code assumes `first` $\ge$ `second` from the start, but it just copies $A[0]$ and $A[1]$. If $A[0] < A[1]$, the roles are swapped.
2. Take $A = [1, 3, 2]$: `first = 1`, `second = 3`. At $i = 2$, $2 \ge 3$ fails in both tests, so nothing changes.
3. Since $1 \ne 3$, the code returns **3**, but the second largest value is **2**. **Example: $[1, 3, 2]$ returns 3 instead of 2.**
4. Other examples work too, such as $[1, 2, 1]$ (returns 2, right answer 1). A fix is to set `first` and `second` to the larger and smaller of $A[0], A[1]$ before the loop, and also to skip values equal to `first`.

### Check it by computer
```python
def second_best(A, n):
    if n == 1:
        return None
    first, second = A[0], A[1]
    for i in range(2, n):
        if A[i] >= first and A[i] >= second:
            second, first = first, A[i]
        elif A[i] >= second:
            second = A[i]
    return second if first != second else None
def right(A):
    v = sorted(set(A))
    return v[-2] if len(v) > 1 else None
print(second_best([1, 3, 2], 3), right([1, 3, 2]))  # 3 2
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf)

## B6 | num | Coordinate geometry · lattice points on a square | 16 | part=B
Let $F$ be the set of points $(x, y)$ in the plane with $\big||x| - |y|\big| + |x| + |y| = 4$. How many points of $F$ have integer coordinates? Explain.

### Method 1: Shortcut, the left side is $2\max(|x|, |y|)$
1. For any $u, v \ge 0$, $|u - v| + u + v = 2\max(u, v)$. With $u = |x|$, $v = |y|$ the equation is $\max(|x|, |y|) = 2$.
2. That set is the boundary of the square with corners $(\pm2, \pm2)$.
3. Integer points on it: the square $\{-2, \dots, 2\}^2$ has 25 points, and the inside ones, with $\max(|x|,|y|) \le 1$, number 9. So $25 - 9 = 16$. **Answer: 16.**

### Check it by computer
```python
print(sum(abs(abs(x) - abs(y)) + abs(x) + abs(y) == 4 for x in range(-5, 6) for y in range(-5, 6)))  # 16
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf)

## B7 | num | Probability · random triangle in a circle | 0.25 | part=B hint="Type the probability as a decimal."
Three points $A$, $B$, $C$ are chosen independently and uniformly at random on a circle with centre $O$. What is the probability that triangle $ABC$ contains $O$ in its interior? Explain.

### Method 1: Shortcut, $O$ is inside exactly when no semicircle holds all three points
1. The triangle misses the centre exactly when all three points lie in some semicircle (then the triangle sits on one side of a diameter). Ties, such as a side being a diameter, have probability 0.
2. For each point, the chance that the other two lie in the semicircle starting at it and going clockwise is $\left(\tfrac12\right)^2 = \tfrac14$. These three events cannot happen together and their union is "all in some semicircle", so that has probability $3 \times \tfrac14 = \tfrac34$.
3. So the centre is inside with probability $1 - \tfrac34 = \tfrac14$. **Answer: $1/4$.**

### Method 2: Fix A, then look at the arcs
1. Let the three points cut the circle into arcs. $O$ is inside exactly when every arc is less than half the circle, that is, when every angle of the triangle is acute.
2. The three arc lengths, as fractions of the circle, are uniform on the triangle $a + b + c = 1$; the region with all three below $\tfrac12$ is the middle quarter of it. Again $\tfrac14$.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
t = np.sort(rng.uniform(0, 1, size=(1_000_000, 3)), axis=1)
arcs = np.column_stack([t[:, 1] - t[:, 0], t[:, 2] - t[:, 1], 1 - t[:, 2] + t[:, 0]])
print(round(np.mean(arcs.max(axis=1) < 0.5), 3))  # about 0.25
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Wendel's theorem](https://en.wikipedia.org/wiki/Wendel%27s_theorem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf)

## B8 | long | Linear algebra · composing rotations | - | part=B
Fix a real number $\alpha$ and define $f: \mathbb{R}^2 \to \mathbb{R}^2$ by $f(x, y) = (x\cos\alpha - y\sin\alpha,\; x\sin\alpha + y\cos\alpha)$. Find a formula for $f^{10}(x, y)$, the result of applying $f$ ten times.

### Method 1: Shortcut, $f$ is a rotation by $\alpha$
1. $f$ turns every point about the origin by the angle $\alpha$ (it is multiplication by $e^{i\alpha}$ if we write $(x, y)$ as $x + iy$).
2. Ten rotations by $\alpha$ make one rotation by $10\alpha$: multiplication by $e^{10i\alpha}$.
3. **$f^{10}(x, y) = (x\cos 10\alpha - y\sin 10\alpha,\; x\sin 10\alpha + y\cos 10\alpha)$.**

### Method 2: Matrix powers
1. $f$ is multiplication by $R(\alpha) = \begin{pmatrix}\cos\alpha & -\sin\alpha\\ \sin\alpha & \cos\alpha\end{pmatrix}$.
2. The angle addition formulas give $R(\alpha)R(\beta) = R(\alpha + \beta)$, so by induction $R(\alpha)^{10} = R(10\alpha)$.

### Check it by computer
```python
import numpy as np
a = 0.37
R = lambda t: np.array([[np.cos(t), -np.sin(t)], [np.sin(t), np.cos(t)]])
print(np.allclose(np.linalg.matrix_power(R(a), 10), R(10 * a)))  # True
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Rotation matrix](https://en.wikipedia.org/wiki/Rotation_matrix)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf)

## B9 | long | Logical reasoning · exactly one statement true | - | part=B
A chess player says "I have beaten more than 10 FIDE masters." A referee says "The number is fewer than 10." A grandmaster says "It is at least one." Exactly one of the three statements is true. How many FIDE masters has the player beaten? Explain.

### Method 1: Shortcut, test which statement can be the only true one
1. Let $m$ be the number beaten. The statements are $m > 10$, $m < 10$ and $m \ge 1$.
2. If $m > 10$, then $m \ge 1$ is true as well: two true. Ruled out.
3. If $1 \le m \le 9$, then both $m < 10$ and $m \ge 1$ are true: ruled out.
4. If $m = 0$, only "fewer than 10" is true. If $m = 10$, only "at least one" is true. Both fit.
5. **Answer: either 0 or 10.** The conditions do not decide between them, and CMI's solution reaches the same pair.

### Check it by computer
```python
print([m for m in range(0, 30) if (m > 10) + (m < 10) + (m >= 1) == 1])  # [0, 10]
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf)

## B10 | num | Combinatorics · pigeonhole principle | 4 | part=B
A shop has 4 reams of handmade paper, 3 boxes of acrylic colours and 2 printing blocks. Two artists each want one item, and both must get the same kind of material (either kind will do). In the worst case, how many items must the supplier take out, without looking, to be sure of meeting both requests? Explain.

### Method 1: Shortcut, three kinds are three pigeonholes
1. Three items can be one of each kind, with no two alike, so 3 are not always enough.
2. With 4 items and only 3 kinds, two must be of the same kind (pigeonhole principle).
3. So 4 items always suffice and 3 may not. **Answer: 4.**
4. The stock sizes (4, 3 and 2) do not change the answer: any 4 items already include two of one kind.

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Pigeonhole principle](https://en.wikipedia.org/wiki/Pigeonhole_principle)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf)

## B11 | long | Logical reasoning · conditions on three choices | - | part=B
A donkey, a cow and a horse each eat from one of two kinds of bag, hay or grain. Three rules hold: (1) if the donkey eats grain, the horse eats the same as the cow; (2) if the horse eats grain, the donkey eats what the cow does not; (3) if the cow eats hay, the donkey eats the same as the horse. Over all choices that satisfy the rules, which animal always eats from the same kind of bag, and which kind? Explain.

### Method 1: Shortcut, show the donkey can never eat grain
1. Suppose the donkey eats grain. By (1), horse and cow eat the same.
2. If both eat grain, rule (2) needs the donkey to eat the opposite of the cow, hay: contradiction. If both eat hay, rule (3) needs the donkey to match the horse, hay: contradiction. So the donkey eats hay.
3. With the donkey on hay, the allowed choices (donkey, cow, horse) are (hay, hay, hay), (hay, grain, hay) and (hay, grain, grain); the cow and the horse both vary.
4. **The donkey always eats hay.**

### Check it by computer
```python
from itertools import product
ok = []
for d, c, h in product("HG", repeat=3):
    r1 = d != "G" or h == c
    r2 = h != "G" or d != c
    r3 = c != "H" or d == h
    if r1 and r2 and r3:
        ok.append((d, c, h))
print(ok)  # [('H','H','H'), ('H','G','H'), ('H','G','G')]
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf)

## B12 | num | Combinatorics · double counting (elevators) | 14 | part=B note="CMI's answer of 14 counts the floors other than the ground floor, which every lift serves anyway."
A mall has 7 lifts. Each lift stops at the ground floor and at no more than six other floors. Every floor is served by at least 3 lifts, and for any two floors some lift stops at both (so you never need to change lifts). What is the largest possible number of floors, not counting the ground floor? Explain.

### Method 1: Shortcut, count lift stops two ways
1. Count pairs (lift, floor it stops at), leaving out the ground floor. Each lift gives at most 6, so there are at most $7 \times 6 = 42$ such pairs.
2. Each floor needs at least 3 lifts, so with $F$ floors there are at least $3F$ pairs. So $3F \le 42$ and $F \le 14$.
3. 14 can be reached. Number the floors 1 to 14 and let the lifts stop at $\{1,2,3,4,5,6\}$, $\{1,2,7,8,11,12\}$, $\{1,2,9,10,13,14\}$, $\{3,4,7,8,13,14\}$, $\{5,6,7,8,9,10\}$, $\{3,4,9,10,11,12\}$ and $\{5,6,11,12,13,14\}$ (plus the ground floor).
4. Each floor is in exactly 3 of these, and every pair of floors shares a lift (the check below tests all 91 pairs; the ground floor shares every lift). **Answer: 14 floors.**

### Check it by computer
```python
from itertools import combinations
L = [{1,2,3,4,5,6}, {1,2,7,8,11,12}, {1,2,9,10,13,14}, {3,4,7,8,13,14},
     {5,6,7,8,9,10}, {3,4,9,10,11,12}, {5,6,11,12,13,14}]
print([sum(f in e for e in L) for f in range(1, 15)])
print(all(any({a, b} <= e for e in L) for a, b in combinations(range(1, 15), 2)))  # True
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Double counting](https://en.wikipedia.org/wiki/Double_counting_(proof_technique))
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf)

## B13 | long | Algebra · nested square roots | - | part=B
Consider $g(x) = \sqrt{x + 2\sqrt{x - 1}} + \sqrt{x - 2\sqrt{x - 1}}$. Find real numbers $a < b$ such that $g$ is constant on $a \le x \le b$, and give the constant.

### Method 1: Shortcut, both inner expressions are perfect squares
1. Put $t = \sqrt{x - 1} \ge 0$ (this needs $x \ge 1$). Then $x = t^2 + 1$, so $x \pm 2t = (t \pm 1)^2$.
2. So $g(x) = |t + 1| + |t - 1| = (t + 1) + |t - 1|$.
3. For $0 \le t \le 1$, that is $1 \le x \le 2$, this is $(t + 1) + (1 - t) = 2$. For $t > 1$ it is $2t$, which grows.
4. **Take $a = 1$, $b = 2$: $g(x) = 2$ for every $x$ in $[1, 2]$.** (Any smaller interval inside $[1, 2]$ also works.)

### Check it by computer
```python
import numpy as np
x = np.linspace(1, 2, 11)
g = np.sqrt(x + 2 * np.sqrt(x - 1)) + np.sqrt(np.maximum(x - 2 * np.sqrt(x - 1), 0))
print(np.round(g, 9))  # all 2.0
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Nested radical](https://en.wikipedia.org/wiki/Nested_radical)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf)

## B14 | num | Arithmetic · clock hands | 132 | part=B
A wall clock has an hour hand and a minute hand that look exactly alike and move smoothly; there is no second hand. From noon to midnight, at how many instants can you not tell the time from the clock's face (because swapping the two hands would also show a real time)? For example, at 6 pm you can tell, since the "other reading", 12:30, would put the hour hand between 12 and 1, not at 12. Explain.

### Method 1: Shortcut, both hands must satisfy "minute angle = 12 × hour angle"
1. Measure angles in degrees clockwise from 12. At a real time with hour hand at $x$, the minute hand is at $y \equiv 12x \pmod{360}$.
2. The face is ambiguous when the swapped reading is also a real time: $x \equiv 12y \pmod{360}$. Together, $x \equiv 144x$, so $143x \equiv 0$, giving $x = \frac{360k}{143}$ for $k = 0, 1, \dots, 142$: 143 instants in 12 hours.
3. Among these, the ones where the hands coincide ($y = x$, so $11x \equiv 0$) are not ambiguous: swapping identical hands changes nothing. That happens at $x = \frac{360j}{11}$, $j = 0, \dots, 10$, which are 11 of the 143 (since $143 = 11 \times 13$).
4. So $143 - 11 = 132$ ambiguous instants. **Answer: 132.**
5. CMI's solution counts 144 configurations and removes 12 where the hands coincide; the difference, and so the answer, is the same.

### Check it by computer
```python
from fractions import Fraction as F
cnt = 0
for k in range(143):
    x = F(360 * k, 143)
    y = (12 * x) % 360
    assert (12 * y) % 360 == x
    cnt += x != y
print(cnt)  # 132
```

### Sources
- [Lesson: Time, speed and distance](/lessons/time-speed-distance)
- [Clock angle problem](https://en.wikipedia.org/wiki/Clock_angle_problem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf)

## B15 | long | Number theory · integer polynomials | - | part=B
Is there a polynomial $q(x)$ with integer coefficients such that $q(1) = 2$ and $q(3) = 5$? Give an example, or prove there is none.

### Method 1: Shortcut, $a - b$ divides $q(a) - q(b)$
1. For integer coefficients, $a^k - b^k = (a - b)(a^{k-1} + \dots + b^{k-1})$, so $a - b$ divides $q(a) - q(b)$ whenever $a$, $b$ are integers.
2. With $a = 3$, $b = 1$: $2$ must divide $q(3) - q(1) = 5 - 2 = 3$. It does not.
3. **No such polynomial exists.**

### Method 2: Parity
1. Modulo 2, $3 \equiv 1$, so $q(3) \equiv q(1) \pmod 2$ for any integer polynomial.
2. But $q(1) = 2$ is even and $q(3) = 5$ is odd. Contradiction.

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Polynomial](https://en.wikipedia.org/wiki/Polynomial)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf)

## B16 | num | Combinatorics · numbers with exactly two digits | 567 | part=B
How many four-digit numbers (1000 to 9999) are written with exactly two different digits? Explain.

### Method 1: Shortcut, split on whether 0 is one of the two digits
1. Both digits non-zero: choose them in $\binom92 = 36$ ways. Each of the 4 places takes either digit, minus the 2 strings using only one: $2^4 - 2 = 14$. That gives $36 \times 14 = 504$.
2. One digit is 0: choose the other in 9 ways. The first place must be the non-zero digit; the other 3 places are free, except that they cannot all be that same digit: $2^3 - 1 = 7$. That gives $9 \times 7 = 63$.
3. Total $504 + 63 = 567$. **Answer: 567.**

### Method 2: Count by the leading digit
1. The leading digit $d$ has 9 choices, and the second digit $e \ne d$ has 9 choices (0 allowed).
2. The last three places use only $d$ and $e$, and not all $d$: $2^3 - 1 = 7$. So $9 \times 9 \times 7 = 567$.

### Check it by computer
```python
print(sum(len(set(str(n))) == 2 for n in range(1000, 10000)))  # 567
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Rule of product](https://en.wikipedia.org/wiki/Rule_of_product)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf)

## B17 | long | Group theory · powers of a permutation | - | part=B
A shuffling machine always rearranges a deck in the same way (the same move of positions each time). Feeding a deck in and taking it out is one iteration. Start with the 13 hearts in order, ace on top down to king at the bottom. After 2 iterations the deck, top to bottom, is 10, 9, Q, 8, K, 3, 4, A, 5, J, 6, 2, 7. What is the order after 13 iterations? Explain.

### Method 1: Shortcut, a square root of a 13-cycle has order 13
1. Let $\sigma$ be the machine's rearrangement. Two iterations give $\sigma^2$, which we can read off: write where each card went. Following positions, $\sigma^2$ turns out to be one single cycle through all 13 positions (the check below confirms it).
2. The order of $\sigma$ is the lcm of its cycle lengths, which add up to 13. If $\sigma$ had no 13-cycle, all its cycles would be shorter, and then $\sigma^2$ could not be a 13-cycle. So $\sigma$ itself is a 13-cycle and $\sigma^{13}$ is the identity.
3. After 13 iterations every card is back where it started: **ace, 2, 3, …, 10, J, Q, K, top to bottom**, the original order.

### Method 2: Find the one-step shuffle directly
1. Since $\sigma^2$ has order 13 and $2 \times 7 = 14 \equiv 1 \pmod{13}$, we get $\sigma = \sigma^{14} = (\sigma^2)^7$.
2. Computing this, one iteration sends the sorted deck to 9, A, 4, Q, J, 7, 3, 2, 10, 5, K, 8, 6; applying it twice gives the deck in the question, and applying it 13 times gives the sorted deck back.

### Check it by computer
```python
names = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"]
two = [names.index(c) for c in "10 9 Q 8 K 3 4 A 5 J 6 2 7".split()]
def apply(p, deck):           # new deck: position i gets old position p[i]
    return [deck[p[i]] for i in range(13)]
def power(p, k):
    d = list(range(13))
    for _ in range(k):
        d = apply(p, d)
    return d
one = power(two, 7)
print([names[i] for i in one])
print(power(one, 2) == two, power(one, 13) == list(range(13)))  # True True
```

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Cyclic permutation](https://en.wikipedia.org/wiki/Cyclic_permutation)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf)

## B18 | long | Data interpretation · percentage change | - | part=B
A table gives average monthly revenue (USD millions) before and after the NotPetya cyberattack of June 2017: Marex 1,000 before and 700 after; Merck 800 and 480; TNT Express 500 and 250. Which company had the smallest percentage fall in monthly revenue? Explain.

### Method 1: Shortcut, fall divided by the starting value
1. Marex: $\frac{1000 - 700}{1000} = 30\%$.
2. Merck: $\frac{800 - 480}{800} = \frac{320}{800} = 40\%$.
3. TNT Express: $\frac{500 - 250}{500} = 50\%$.
4. **Marex, with a 30% fall.** Note that Merck lost the most in absolute terms (USD 320 million a month), which is the trap: the question is about percentages.

### Check it by computer
```python
t = {"Marex": (1000, 700), "Merck": (800, 480), "TNT Express": (500, 250)}
print({k: 100 * (b - a) / b for k, (b, a) in t.items()})  # 30, 40, 50
```

### Sources
- [Lesson: Data interpretation](/lessons/data-interpretation)
- [NotPetya](https://en.wikipedia.org/wiki/Petya_(malware_family))
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf)

## B19 | num | Data interpretation · combined percentage change | 37.8..37.9 | part=B hint="Type the percentage, for example to two decimal places."
Using the table in B18, by what percentage did the three companies' combined monthly revenue fall? Explain.

### Method 1: Shortcut, add first, then divide
1. Before: $1000 + 800 + 500 = 2300$. After: $700 + 480 + 250 = 1430$.
2. Fall: $2300 - 1430 = 870$, and $\frac{870}{2300} \approx 0.3783$.
3. **About 37.83%.** Averaging the three percentages (30, 40, 50) gives 40%, which is wrong because the companies have different sizes.

### Check it by computer
```python
print(round(100 * (2300 - 1430) / 2300, 2))  # 37.83
```

### Sources
- [Lesson: Data interpretation](/lessons/data-interpretation)
- [Weighted arithmetic mean](https://en.wikipedia.org/wiki/Weighted_arithmetic_mean)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf)

## B20 | long | Statistics · normal distribution probabilities | - | part=B note="CMI's solution gives 0.0227 for both parts; 1 - 0.9772 from its own table is 0.0228, a rounding difference only."
Suppose Marex's monthly revenue is normally distributed with standard deviation 75 (USD millions), with mean 1,000 before the attack and 700 after it (the values in B18). Find (i) the probability that a month's revenue before the attack is below 850, and (ii) the probability that a month's revenue after the attack is above 850. The paper gives $P(Z \le z)$ for a standard normal $Z$ at $z = -2, -1, 0, 1, 2$: 0.0227, 0.1586, 0.5000, 0.8413, 0.9772.

### Method 1: Shortcut, both thresholds are two standard deviations out
1. (i): $z = \frac{850 - 1000}{75} = -2$, so $P = P(Z < -2) \approx 0.0227$.
2. (ii): $z = \frac{850 - 700}{75} = 2$, so $P = P(Z > 2) = 1 - 0.9772 = 0.0228$.
3. By symmetry of the normal curve these are the same number, about 0.0228 (the true value is 0.02275; the table's last digits are rounded differently). **Both probabilities are about 0.023, that is about 2.3%.**

### Check it by computer
```python
from scipy.stats import norm
print(norm.cdf(850, 1000, 75), norm.sf(850, 700, 75))  # 0.02275 0.02275
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [68–95–99.7 rule](https://en.wikipedia.org/wiki/68%E2%80%9395%E2%80%9399.7_rule)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/mscds2024-solutions.pdf)
