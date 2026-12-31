---
id: tifr-2023-cs
exam: tifr
year: 2023
subject: Computer and Systems Sciences
title: TIFR GS 2023, Computer and Systems Sciences
paper: https://www.tifr.res.in/academics/docs/past_QP/GS2023_QP_CSS.pdf
source: official
status: verified
key: TIFR's own "Solutions" version of the paper, which ticks the correct option of every question; every answer here was checked against it.
marking: Multiple-choice questions with five options and one right answer, in two parts. Part A is the common section and Part B is the Computer Science section. The score here counts one mark per correct answer; see TIFR's exam instructions for that year's exact marks and negative marking.
notes: Questions are restated in our own words; open the official paper for the exact wording and figures. TIFR numbers each section from 1; here the common section is A1 to A15 and the Computer Science section B1 onwards.
---

## A1 | mcq | Linear algebra · eigenvectors of symmetric matrices | a
$A$ is a real symmetric $3\times3$ matrix, and $u, v$ are non-zero real vectors with $Au = 2u$ and $Av = 3v$. Which of the values $0, 1, -1$ can the inner product $u^T v$ take?
- $0$ only
- $1$ only
- $-1$ only
- All of $0$, $1$ and $-1$
- None of $0$, $1$ and $-1$

### Method 1: Shortcut, eigenvectors of different eigenvalues of a symmetric matrix are orthogonal
1. Compute $u^T A v$ two ways. Using $Av = 3v$: $u^T A v = 3\,u^T v$.
2. Using symmetry, $u^T A v = (A^T u)^T v = (Au)^T v = 2\,u^T v$.
3. So $3u^Tv = 2u^Tv$, which forces $u^T v = 0$. **Answer (a).**
4. $1$ or $-1$ would need $u$ and $v$ to be non-orthogonal, which the step above rules out; "none" is wrong because $0$ does occur, e.g. $A = \mathrm{diag}(2,3,0)$, $u = e_1$, $v = e_2$.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Spectral theorem](https://en.wikipedia.org/wiki/Spectral_theorem)

## A2 | mcq | Combinatorics · counting rectangles | e
A square grid is divided into $4 \times 4$ unit cells, so it has $5 \times 5$ vertices. How many distinct rectangles (squares included) have their corners at grid vertices and sides along the grid lines? Two rectangles are different if their top-left corners differ or their bottom-right corners differ.
- 16
- 25
- 36
- 64
- 100

### Method 1: Shortcut, pick two vertical and two horizontal lines
1. A rectangle is fixed by choosing its left and right sides from the 5 vertical lines and its top and bottom from the 5 horizontal lines.
2. That gives $\binom52 \times \binom52 = 10 \times 10 = 100$ rectangles. **Answer (e).**
3. 16 counts only the unit squares; 25 counts vertices; 36 and 64 match no natural count here.

### Check it by computer
```python
print(sum(1 for x1 in range(5) for x2 in range(x1+1,5) for y1 in range(5) for y2 in range(y1+1,5)))  # 100
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Binomial coefficient](https://en.wikipedia.org/wiki/Binomial_coefficient)

## A3 | mcq | Linear algebra · solutions of linear systems | e
$A$ is a real $n \times n$ matrix and some vector $x \ne 0$ has $Ax = 0$. For a given $b \in \mathbb{R}^n$, how many vectors $z$ satisfy $Az = b$?
- 0
- 1
- $n-1$
- $n$
- Either 0 or infinitely many

### Method 1: Shortcut, a non-trivial null space means no unique solution
1. Since $Ax = 0$ with $x \ne 0$, $A$ is singular, so its column space is a proper subspace and $b$ may or may not lie in it.
2. If $b$ is not in the column space, there is no solution.
3. If $Az_0 = b$ for some $z_0$, then $A(z_0 + tx) = b$ for every real $t$, giving infinitely many solutions. **Answer (e).**
4. Exactly 1 solution needs $A$ invertible; finite counts like $n$ or $n-1$ are impossible for a real linear system.

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [System of linear equations](https://en.wikipedia.org/wiki/System_of_linear_equations)

## A4 | mcq | Discrete mathematics · relations | c
On the real numbers, define the relation $T = \{(x, y) : 4 + xy > 0\}$. Which describes $T$?
- Reflexive and transitive but not symmetric
- An equivalence relation
- Reflexive and symmetric but not transitive
- Symmetric but neither reflexive nor transitive
- Symmetric and transitive but not reflexive

### Method 1: Shortcut, test each property, look for a counterexample to transitivity
1. Reflexive: $4 + x\cdot x = 4 + x^2 > 0$ for every $x$. Yes.
2. Symmetric: $xy = yx$, so $(x,y) \in T \Rightarrow (y,x) \in T$. Yes.
3. Transitive fails: $(3, 0)$ and $(0, -3)$ are in $T$ (both give $4 > 0$), but $(3, -3)$ gives $4 - 9 < 0$. **Answer (c).**
4. Every option saying "not reflexive" or "not symmetric" contradicts steps 1 and 2, and "equivalence relation" contradicts step 3.

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Equivalence relation](https://en.wikipedia.org/wiki/Equivalence_relation)

## A5 | mcq | Linear algebra · trace and determinant | b
$A$ is a $2 \times 2$ matrix with trace 10, and $A^2$ has trace 20. What is $\det A$?
- 0
- 40
- 80
- Non-zero, but not fixed by the data
- Not fixed by the data, and could be zero

### Method 1: Shortcut, use eigenvalues
1. With eigenvalues $\lambda_1, \lambda_2$: $\lambda_1 + \lambda_2 = 10$ and $\lambda_1^2 + \lambda_2^2 = 20$.
2. $(\lambda_1+\lambda_2)^2 = \lambda_1^2+\lambda_2^2 + 2\lambda_1\lambda_2$, so $100 = 20 + 2\det A$.
3. $\det A = 40$. **Answer (b).**
4. 80 forgets to halve; the "not determined" options fail because the identity fixes $\lambda_1\lambda_2$ exactly.

### Method 2: Cayley–Hamilton
1. $A^2 = (\operatorname{tr} A) A - (\det A) I$.
2. Taking traces: $20 = 10 \cdot 10 - 2\det A$, so $\det A = 40$.

### Check it by computer
```python
import numpy as np
A = np.array([[5, 15], [-1, 5]])   # trace 10, det 25+15 = 40
print(np.trace(A), np.trace(A @ A), round(np.linalg.det(A)))  # 10 20 40
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Cayley–Hamilton theorem](https://en.wikipedia.org/wiki/Cayley%E2%80%93Hamilton_theorem)

## A6 | mcq | Calculus · differentiability | e
For $f : \mathbb{R} \to \mathbb{R}$ consider (C1) $|f(x)| \le |x|$, (C2) $|f(x)| \le |x|^2$, (C3) $|f(x)| \le |x|^3$, each for all real $x$. Which conditions force $f$ to be differentiable at 0?
- (C1) only
- (C2) only
- (C3) only
- (C1) and (C2) only
- (C2) and (C3) only

### Method 1: Shortcut, squeeze the difference quotient
1. Each condition gives $f(0) = 0$, so the difference quotient at 0 is $f(h)/h$.
2. Under (C2), $|f(h)/h| \le |h| \to 0$, so $f'(0) = 0$. Under (C3), $|f(h)/h| \le h^2 \to 0$ too.
3. (C1) is not enough: $f(x) = |x|$ satisfies it but has no derivative at 0. **Answer (e).**
4. Options that include (C1) fail by step 3; "(C2) only" and "(C3) only" each miss one condition that works.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Squeeze theorem](https://en.wikipedia.org/wiki/Squeeze_theorem)

## A7 | mcq | Algebra · polynomials | b
$f(x) = ax^2 + bx + c$ with unknown real $a, b, c$, and $f(1) = 2$, $f(-1) = 3$. Statements: (S1) $f(0)$ cannot be determined; (S2) $f(2)$ cannot be determined; (S3) both $f(0)$ and $f(2)$ can be determined; (S4) $3f(0) + f(2) = 9$. Which are true?
- (S1) and (S2) only
- (S1), (S2) and (S4) only
- (S3) only
- (S3) and (S4) only
- All four

### Method 1: Shortcut, two equations, three unknowns, one fixed combination
1. $a + b + c = 2$ and $a - b + c = 3$ give $b = -\tfrac12$ and $a + c = \tfrac52$; $a$ and $c$ separately are free.
2. $f(0) = c$ is free, so (S1) holds; $f(2) = 4a - 1 + c$ is free (vary $a$ with $a+c$ fixed), so (S2) holds and (S3) fails.
3. $3f(0) + f(2) = 3c + 4a - 1 + c = 4(a+c) - 1 = 10 - 1 = 9$, so (S4) holds. **Answer (b).**
4. Any option containing (S3) is wrong by step 2; "(S1) and (S2) only" misses (S4).

### Check it by computer
```python
for a in [0, 1, 5]:
    c = 2.5 - a; b = -0.5
    f = lambda x: a*x*x + b*x + c
    print(f(0), f(2), 3*f(0) + f(2))   # last column always 9
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Polynomial interpolation](https://en.wikipedia.org/wiki/Polynomial_interpolation)

## A8 | mcq | Probability · densities | a
A random variable on $[0,1]$ has density $p(x) = c x^2$ ($c$ a constant to be found). Among intervals $[a,b] \subseteq [0,1]$ with probability exactly $\tfrac12$, what is the smallest possible length $b - a$?
- $1 - \tfrac{1}{2^{1/3}}$
- $\tfrac{1}{2^{1/3}}$
- $1 - \tfrac{1}{2^{1/2}}$
- $\tfrac{1}{2^{1/2}}$
- It cannot be determined from the data

### Method 1: Shortcut, put the interval where the density is largest
1. $\int_0^1 c x^2\,dx = c/3 = 1$, so $c = 3$ and $P[a \le X \le b] = b^3 - a^3$.
2. The density increases with $x$, so the shortest interval carrying mass $\tfrac12$ sits at the right end: $b = 1$.
3. Then $1 - a^3 = \tfrac12$, so $a = 2^{-1/3}$ and $b - a = 1 - 2^{-1/3} \approx 0.206$. **Answer (a).**
4. $2^{-1/3}$ is $a$ itself, not the length; the $2^{1/2}$ options come from a linear density; (e) is wrong because the minimum is attained.

### Method 2: Calculus
1. With $b^3 - a^3 = \tfrac12$, $b - a$ as a function of $b$ has derivative $1 - b^2/a^2 < 0$ (since $b > a$), so it decreases in $b$; take $b$ as large as possible, $b = 1$.

### Check it by computer
```python
import numpy as np
b = np.linspace(2**(-1/3), 1, 100001); a = np.cbrt(b**3 - 0.5)
print((b - a).min(), 1 - 2**(-1/3))   # both 0.2063
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Probability density function](https://en.wikipedia.org/wiki/Probability_density_function)

## A9 | mcq | Series · zeta(4) | c
$S = \sum_{n=1}^{\infty} \dfrac{1}{n^4}$. In which interval must $S$ lie?
- $\left[\tfrac{\pi^4}{900}, \tfrac{\pi^4}{450}\right]$
- $[0.95, 1.05]$
- $\left[\tfrac{\pi^4}{100}, \tfrac{\pi^4}{80}\right]$
- $\left[\tfrac{\pi^4}{2}, \pi^4\right]$
- The series diverges

### Method 1: Shortcut, bound the series without knowing its exact value
1. $S > 1 + \tfrac1{16} = 1.0625$, so $[0.95, 1.05]$ and the tiny interval in the first option (about $0.11$ to $0.22$) are out; the series converges ($p = 4 > 1$), so "diverges" is out.
2. $S < 1 + \tfrac1{16} + \int_2^\infty x^{-4}dx = 1.0625 + \tfrac1{24} \approx 1.104$, far below $\pi^4/2 \approx 48.7$.
3. $\pi^4/100 \approx 0.974$ and $\pi^4/80 \approx 1.218$, so $S$ lies in that interval. **Answer (c).**
4. (Its exact value is Euler's $\pi^4/90 \approx 1.0823$.)

### Check it by computer
```python
import math
print(sum(1/n**4 for n in range(1, 10**6)), math.pi**4/100, math.pi**4/80)
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Particular values of the Riemann zeta function](https://en.wikipedia.org/wiki/Particular_values_of_the_Riemann_zeta_function)

## A10 | mcq | Combinatorics · nested subsets | a
$Q$ is a set with $n$ elements. A state is a pair $(S, R)$ with $R \subseteq S \subseteq Q$ (the pair $(\emptyset, \emptyset)$ counts). How many states are there?
- $3^n$
- $2^n$
- $4^n$
- $n^3$
- $\binom{n}{3}$

### Method 1: Shortcut, each element makes a three-way choice
1. For each element of $Q$, exactly one of these holds: it is outside $S$; it is in $S$ but not $R$; it is in $R$ (and so in $S$).
2. The choices are independent across the $n$ elements, giving $3^n$ states. **Answer (a).**
3. $4^n$ counts all pairs of subsets without $R \subseteq S$; $2^n$ counts subsets of one set only.

### Method 2: Sum over $S$
1. A set $S$ of size $k$ has $2^k$ subsets $R$, so the count is $\sum_k \binom nk 2^k = (1+2)^n = 3^n$.

### Check it by computer
```python
from itertools import product
n = 4
print(sum(1 for S in product([0,1], repeat=n) for R in product([0,1], repeat=n) if all(r <= s for r, s in zip(R, S))), 3**n)
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Binomial theorem](https://en.wikipedia.org/wiki/Binomial_theorem)

## A11 | mcq | Number theory · coprime entries | d
$S = \{x_1, \dots, x_n\}$ is a set of distinct positive integers that are pairwise coprime. How many invertible $2 \times 2$ matrices have four distinct entries taken from $S$?
- $n^4$
- $(n-1)^4$
- $n^2(n-1)^2/4$
- $n(n-1)(n-2)(n-3)$
- $n(n-1)(n-2)(n-3)/4!$

### Method 1: Shortcut, no such matrix can be singular
1. A matrix $\begin{pmatrix} a & b \\ c & d\end{pmatrix}$ with distinct entries from $S$ is singular only if $ad = bc$.
2. Then $a \mid bc$, but $a$ is coprime to both $b$ and $c$, so $a \mid 1$, i.e. $a = 1$. By the same argument $b = 1$, contradicting distinctness. So every such matrix is invertible.
3. The number of ways to fill four positions with distinct elements is $n(n-1)(n-2)(n-3)$. **Answer (d).**
4. $n^4$ and $(n-1)^4$ allow repeated entries; dividing by $4!$ wrongly treats positions as unordered.

### Check it by computer
```python
from itertools import permutations
S = [1, 2, 3, 5, 7, 11]
print(sum(1 for a, b, c, d in permutations(S, 4) if a*d != b*c), 6*5*4*3)  # 360 360
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Coprime integers](https://en.wikipedia.org/wiki/Coprime_integers)

## A12 | mcq | Combinatorics · non-attacking pieces | e
A new chess piece attacks the squares exactly two steps above and below it in the same column, and the squares immediately left and right of it in the same row (four squares at most). What is the largest number of these pieces that can be placed on an $8 \times 8$ board, one per square, with no two attacking each other?
- 4
- 8
- 16
- 24
- 32

### Method 1: Shortcut, pair up squares and colour the board
1. Upper bound: split every row into 4 horizontal pairs of neighbouring squares. The two squares of a pair attack each other, so each pair holds at most one piece: at most $8 \times 4 = 32$.
2. Construction: colour square (row $r$, column $c$), counting from 0, by the parity of $c + \lfloor r/2 \rfloor$. A horizontal step changes $c$ by 1 and a vertical step of 2 changes $\lfloor r/2 \rfloor$ by 1, so every attack joins squares of opposite colours.
3. All 32 squares of one colour can therefore be filled with no attacks. **Answer (e).**
4. 4, 8, 16 and 24 are all achievable but not maximal.

### Check it by computer
```python
cells = [(r, c) for r in range(8) for c in range(8) if (c + r//2) % 2 == 0]
att = lambda p, q: (p[1] == q[1] and abs(p[0]-q[0]) == 2) or (p[0] == q[0] and abs(p[1]-q[1]) == 1)
print(len(cells), any(att(p, q) for p in cells for q in cells))  # 32 False
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Independent set](https://en.wikipedia.org/wiki/Independent_set_(graph_theory))

## A13 | mcq | Probability · pattern races | b
A fair coin is tossed until the last three tosses read HTH or HHT, and then the game stops. What is the probability that it stops on HHT?
- 1/4
- 2/3
- 3/4
- 1/3
- 1/2

### Method 1: Shortcut, look at what follows the first time two heads... or the first HH vs HT
1. Nothing can finish before the first H. From the first H, the next toss is H or T, each with probability $\tfrac12$.
2. If it is H (we have HH): HHT wins as soon as a T comes, and further H's keep us at "HH". HTH can never appear first. So HHT wins with probability 1 from here.
3. If it is T (we have HT): the next toss H gives HTH (HHT loses); T gives HTT, and we wait for a fresh H, back to the start. So from "HT", HHT wins with probability $\tfrac12 \cdot p$, where $p$ is the probability from the start.
4. $p = \tfrac12 \cdot 1 + \tfrac12 \cdot \tfrac12 p$, so $\tfrac34 p = \tfrac12$ and $p = \tfrac23$. **Answer (b).**
5. $\tfrac12$ is the tempting "both patterns have the same chance" answer, which ignores overlaps.

### Check it by computer
```python
import random
def game():
    s = ''
    while True:
        s += random.choice('HT')
        if s.endswith('HHT'): return 1
        if s.endswith('HTH'): return 0
print(sum(game() for _ in range(200000)) / 200000)   # about 0.667
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Penney's game](https://en.wikipedia.org/wiki/Penney%27s_game)

## A14 | mcq | Algebra · cubic interpolation | c
$f(x) = ax^3 + bx^2 + cx + d$ with $f(1) = 1$, $f(2) = 2$, $f(3) = 9$ and $f'(1) = 0$. What is $f'(2)$?
- 1
- 2
- 3
- 4
- It cannot be determined

### Method 1: Shortcut, write $f(x) - x$ with its known roots
1. $g(x) = f(x) - x$ vanishes at $x = 1$ and $x = 2$, so $g(x) = (x-1)(x-2)(\alpha x + \beta)$.
2. $g(3) = 9 - 3 = 6 = 2(3\alpha + \beta)$, so $3\alpha + \beta = 3$.
3. $g'(1) = f'(1) - 1 = -1$, and $g'(1) = (1-2)(\alpha + \beta) = -(\alpha+\beta)$, so $\alpha + \beta = 1$. Hence $\alpha = 1$, $\beta = 0$ and $f(x) = x(x-1)(x-2) + x = x^3 - 3x^2 + 3x$.
4. $f'(x) = 3x^2 - 6x + 3 = 3(x-1)^2$, so $f'(2) = 3$. **Answer (c).**
5. Four conditions fix the four coefficients, so (e) is wrong.

### Check it by computer
```python
import sympy as sp
a, b, c, d, x = sp.symbols('a b c d x')
f = a*x**3 + b*x**2 + c*x + d
s = sp.solve([f.subs(x,1)-1, f.subs(x,2)-2, f.subs(x,3)-9, sp.diff(f,x).subs(x,1)], [a,b,c,d])
print(s, sp.diff(f, x).subs(s).subs(x, 2))   # 3
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Hermite interpolation](https://en.wikipedia.org/wiki/Hermite_interpolation)

## A15 | mcq | Combinatorics · permutation sums | a
$M$ is the $n \times n$ matrix with entries $M_{i,j} = (i-1)n + j$ (it lists $1, 2, \dots, n^2$ row by row). Let $S$ be the set of all sums $M_{i_1 j_1} + \dots + M_{i_n j_n}$ where $(i_1, \dots, i_n)$ and $(j_1, \dots, j_n)$ are permutations of $1, \dots, n$. How many elements does $S$ have?
- 1
- $\binom n2$
- $n!$
- $(n!)^2$
- $n$

### Method 1: Shortcut, the row part and column part add up separately
1. Each sum is $\sum_k \big((i_k - 1)n + j_k\big) = n\sum_k (i_k - 1) + \sum_k j_k$.
2. Because the $i_k$ and the $j_k$ each run over $1, \dots, n$ once, this is $n \cdot \tfrac{n(n-1)}{2} + \tfrac{n(n+1)}{2} = \tfrac{n(n^2+1)}{2}$, the same for every choice.
3. So $S$ has exactly one element. **Answer (a).**
4. $n!$ and $(n!)^2$ count the choices of permutations, not the distinct sums.

### Check it by computer
```python
from itertools import permutations
n = 4
M = lambda i, j: (i-1)*n + j
print({sum(M(i, j) for i, j in zip(p, q)) for p in permutations(range(1, n+1)) for q in permutations(range(1, n+1))})  # {34}
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Magic square](https://en.wikipedia.org/wiki/Magic_square)
