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
marking: 45 multiple-choice questions with five options and one right answer, in three parts of 15. Part A is the common section, Part B is the Computer Science section and Part C is the Systems Science section. The score here counts one mark per correct answer; see TIFR's exam instructions for that year's exact marks and negative marking.
notes: Questions are restated in our own words; open the official paper for the exact wording and figures. TIFR numbers each section from 1; here the common section is A1 to A15, the Computer Science section B1 to B15 and the Systems Science section C1 to C15.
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

### Method 1: Shortcut, look at the toss after the first head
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

## B1 | mcq | Logic · implication | a
Let (P) be "Bhutan's population is larger than India's" (false) and (Q) be "the Moon is smaller than the Earth" (true). Which formula is true?
- $\neg P \Rightarrow Q$
- $Q \Rightarrow P$
- $\neg(P \Rightarrow Q)$
- $P \Leftrightarrow Q$
- None of these

### Method 1: Shortcut, plug in P = F and Q = T
1. $\neg P \Rightarrow Q$ is $T \Rightarrow T$, which is true. **Answer (a).**
2. $Q \Rightarrow P$ is $T \Rightarrow F$: false.
3. $P \Rightarrow Q$ is $F \Rightarrow T$: true, so its negation is false.
4. $P \Leftrightarrow Q$ compares $F$ with $T$: false. So "none" is wrong too.

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Material conditional](https://en.wikipedia.org/wiki/Material_conditional)

## B2 | mcq | Theory of computation · countability | c
Over a finite alphabet $\Sigma$, which is true of the set of all regular languages and the set of all recursively enumerable (RE) languages?
- Regular languages: countably many; RE languages: uncountably many
- Regular languages: uncountably many; RE languages: countably many
- Both sets are countable
- Both sets are uncountable
- Regular languages are countable; whether RE languages are countable is a long-standing open problem

### Method 1: Shortcut, every such language has a finite description
1. Each RE language is accepted by some Turing machine, and a Turing machine is a finite string over a finite alphabet. There are only countably many finite strings, so there are countably many RE languages.
2. Every regular language is RE, so the regular languages are countable too. **Answer (c).**
3. The uncountable object is the set of all languages ($2^{\Sigma^*}$), not either of these; nothing here is an open problem.

### Sources
- [Lesson: Decidability](/lessons/decidability)
- [Recursively enumerable language](https://en.wikipedia.org/wiki/Recursively_enumerable_language)

## B3 | mcq | Algorithms · interval scheduling | b
$\mathcal F$ is a set of intervals $(s_i, t_i)$ on the integer line, all endpoints distinct. A subset is independent if no two of its intervals overlap. A greedy algorithm sorts the intervals by some order $\sigma$, then scans them, adding an interval whenever it overlaps nothing already chosen. Orders: (C1) increasing start $s_i$; (C2) increasing finish $t_i$; (C3) increasing length $|s_i - t_i|$. For which orders does the algorithm always return a largest independent set?
- (C1) only
- (C2) only
- (C3) only
- (C2) and (C3), not (C1)
- (C1) and (C2), not (C3)

### Method 1: Shortcut, earliest finish time is the classic correct greedy
1. (C2) is optimal: the interval that finishes first can always replace the first interval of any optimal solution without creating a clash, and induction finishes the proof.
2. (C1) fails: $\{(1, 100), (2, 3), (4, 5)\}$. It takes $(1,100)$ first and then nothing fits: 1 interval instead of 2.
3. (C3) fails: $\{(1, 10), (11, 20), (9, 12)\}$. The shortest, $(9, 12)$, is taken first and blocks both others: 1 instead of 2. **Answer (b).**
4. Every other option includes (C1) or (C3), which the counterexamples rule out.

### Check it by computer
```python
from itertools import combinations
def greedy(F, key):
    S = []
    for I in sorted(F, key=key):
        if all(I[1] < J[0] or J[1] < I[0] for J in S): S.append(I)
    return len(S)
def best(F):
    return max(len(c) for r in range(len(F)+1) for c in combinations(F, r) if all(a[1] < b[0] or b[1] < a[0] for a, b in combinations(c, 2)))
for F in [[(1,100),(2,3),(4,5)], [(1,10),(11,20),(9,12)]]:
    print(best(F), greedy(F, lambda I: I[0]), greedy(F, lambda I: I[1]), greedy(F, lambda I: I[1]-I[0]))
```

### Sources
- [Lesson: Greedy, divide and conquer, dynamic programming](/lessons/greedy-divide-dp)
- [Interval scheduling](https://en.wikipedia.org/wiki/Interval_scheduling)

## B4 | mcq | Communication complexity · parity | a
Chhaya picks $k \in \{1, \dots, 127\}$ and either gives $k$ to both Amar and Balu, or gives $k$ to Amar and $k+1$ to Balu. Amar sends Balu $f(k) \in \{0,1\}^n$ for a function $f$ fixed in advance. From this message and his own number, Balu must tell whether the two numbers are equal or differ by 1. What is the smallest $n$ that works?
- 1
- 2
- 7
- 127
- 128

### Method 1: Shortcut, send the parity
1. Amar sends one bit: $k \bmod 2$.
2. Balu's number is $k$ or $k+1$, and these have different parities. So if Balu's parity matches the bit, the numbers are equal; otherwise they differ by 1.
3. $n = 0$ is impossible (Balu would get no information), so the minimum is 1. **Answer (a).**
4. 7 bits would send $k$ itself, which is far more than needed.

### Sources
- [Lesson: Number systems](/lessons/number-systems)
- [Communication complexity](https://en.wikipedia.org/wiki/Communication_complexity)

## B5 | mcq | Linear algebra · inner products | c
$\mathbf a, \mathbf b$ are unit vectors in $\mathbb R^n$, $\mathbf w$ is any vector and $\eta$ a positive number with $\mathbf a^T\mathbf b \ge \eta > 0 \ge \mathbf w^T\mathbf b$. Put $\mathbf z = \mathbf w + \mathbf b$. Statements: (S1) $\mathbf z^T\mathbf a \ge \mathbf a^T\mathbf w + \eta$; (S2) $\|\mathbf z\|^2 \le \|\mathbf w\|^2 + 1$; (S3) $\mathbf z^T\mathbf b \ge 0$. Which is correct?
- (S1), (S2) and (S3) are all true
- (S1) and (S2) must be true, but (S3) must be false
- (S1) and (S2) must be true, but (S3) may be true or false
- (S1) and (S3) must be true, but (S2) may be false
- (S1) may be false

### Method 1: Shortcut, expand each expression
1. (S1): $\mathbf z^T\mathbf a = \mathbf w^T\mathbf a + \mathbf b^T\mathbf a \ge \mathbf a^T\mathbf w + \eta$. Always true.
2. (S2): $\|\mathbf z\|^2 = \|\mathbf w\|^2 + 2\mathbf w^T\mathbf b + \|\mathbf b\|^2 \le \|\mathbf w\|^2 + 0 + 1$. Always true.
3. (S3): $\mathbf z^T\mathbf b = \mathbf w^T\mathbf b + 1$. With $\mathbf w = 0$ it is $1 \ge 0$; with $\mathbf w = -2\mathbf b$ it is $-1 < 0$. So it can go either way. **Answer (c).**
4. Option (a) and (d) claim (S3) always holds and (b) claims it always fails; step 3 refutes both, and (e) contradicts step 1.

### Check it by computer
```python
import numpy as np
a = np.array([1.0, 0]); b = np.array([0.6, 0.8]); eta = 0.6
for w in [np.zeros(2), -2*b]:
    z = w + b
    print(z@a >= a@w + eta, z@z <= w@w + 1, z@b >= 0)
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Dot product](https://en.wikipedia.org/wiki/Dot_product)

## B6 | mcq | Algorithms · recurrences | d
Solve $T(n) = 1$ for $n \le 10$ and $T(n) = \sqrt n\, T(\sqrt n) + n$ for $n > 10$.
- $\Theta(n^2)$
- $\Theta(n \log n)$
- $\Theta(n\sqrt{\log n})$
- $\Theta(n \log\log n)$
- None of these

### Method 1: Shortcut, divide by $n$
1. Let $S(n) = T(n)/n$. Dividing the recurrence by $n$: $S(n) = S(\sqrt n) + 1$.
2. Each step takes a square root, and $n$ falls to 10 or below after about $\log_2\log_2 n$ square roots.
3. So $S(n) = \Theta(\log\log n)$ and $T(n) = \Theta(n\log\log n)$. **Answer (d).**
4. $n \log n$ would come from $S(n) = S(n/2) + 1$, which halves rather than square-roots.

### Method 2: Substitute $n = 2^{2^k}$
1. Put $R(k) = S(2^{2^k})$; then $R(k) = R(k-1) + 1$, so $R(k) = \Theta(k) = \Theta(\log\log n)$.

### Check it by computer
```python
import math
def T(n): return 1 if n <= 10 else math.sqrt(n)*T(math.sqrt(n)) + n
for k in [8, 16, 32, 64]:
    n = 2.0**k
    print(k, T(n) / (n*math.log2(math.log2(n))))   # ratio levels off
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Master theorem](https://en.wikipedia.org/wiki/Master_theorem_(analysis_of_algorithms))

## B7 | mcq | Probability · Poisson splitting | b
$N$ is Poisson with mean 10. Then $N$ fair coins are tossed; $H$ is the number of heads and $T$ the number of tails. Which is true?
- $H$ and $T$ are independent and $\operatorname{Var} H = \operatorname{Var} N$
- $H$ and $T$ are independent and $\operatorname{Var} H$ is half of $\operatorname{Var} N$
- $H$ and $T$ are not independent, but they are independent given $N$
- $H$ and $T$ are not independent, and $E[HT] < E[H]E[T]$
- $H$ and $T$ are not independent, and $E[HT] > E[H]E[T]$

### Method 1: Shortcut, splitting a Poisson count gives independent Poissons
1. $P(H = h, T = t) = P(N = h+t)\binom{h+t}{h}2^{-(h+t)} = \dfrac{e^{-10}10^{h+t}}{h!\,t!\,2^{h+t}} = \dfrac{e^{-5}5^h}{h!}\cdot\dfrac{e^{-5}5^t}{t!}$.
2. The joint probability factorises, so $H$ and $T$ are independent, each Poisson with mean 5.
3. $\operatorname{Var} H = 5$, half of $\operatorname{Var} N = 10$. **Answer (b).**
4. Given $N$, $H + T = N$ is fixed, so they are dependent given $N$; (c) has it backwards. (d) and (e) fail since independence gives $E[HT] = E[H]E[T]$.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(1)
N = rng.poisson(10, 10**6); H = rng.binomial(N, 0.5); T = N - H
print(H.var(), np.corrcoef(H, T)[0, 1])   # about 5 and about 0
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Poisson distribution](https://en.wikipedia.org/wiki/Poisson_distribution)

## B8 | mcq | Data structures · binary trees | a
$h : U \times U \to U$ for a finite set $U$. A complete binary tree has 128 leaves holding values from $U$; each internal node holds $h$ of its two children's values, and the root's value is the tree's value. After the whole tree is computed, the value at leaf 53 turns out to be wrong and is replaced. At most how many evaluations of $h$ does an optimal algorithm need to get the correct root value?
- 7
- 8
- 53
- 127
- 255

### Method 1: Shortcut, only the leaf-to-root path changes
1. A complete binary tree with $128 = 2^7$ leaves has height 7, so the path from a leaf to the root passes through 7 internal nodes.
2. Only those 7 nodes depend on leaf 53; every other node keeps its stored value.
3. Recompute $h$ once at each of these 7 nodes, from the bottom up. **Answer (a).**
4. 127 is recomputing every internal node; 255 counts all nodes; 53 is just the leaf's index.

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)
- [Merkle tree](https://en.wikipedia.org/wiki/Merkle_tree)

## B9 | mcq | Combinatorics · multinomial coefficients | d
$n = p_1^{e_1}\cdots p_k^{e_k}$ with distinct primes $p_i$ and $e_i \ge 1$. A sequence $(n_0, n_1, \dots, n_t)$ with $n_0 = n$ and $n_t = 1$ is relevant if every ratio $n_i / n_{i+1}$ is a prime. How many relevant sequences are there?
- $(p_1+1)(p_2+1)\cdots(p_k+1)$
- $(p_1+1)^{e_1}\cdots(p_k+1)^{e_k}$
- $(e_1 + \dots + e_k)!$
- $\dfrac{(e_1+\dots+e_k)!}{e_1!\cdots e_k!}$
- None of these

### Method 1: Shortcut, a sequence is an order of removing prime factors
1. Each step divides by one prime, so a relevant sequence is the same as a word listing which prime is removed at each step.
2. The word has length $e_1 + \dots + e_k$ and uses $p_i$ exactly $e_i$ times.
3. The number of such words is the multinomial $\dfrac{(e_1+\dots+e_k)!}{e_1!\cdots e_k!}$. **Answer (d).**
4. $(e_1+\dots+e_k)!$ overcounts by treating equal primes as different; the options with $p_i + 1$ mix up the count with divisor-type formulas.

### Check it by computer
```python
from functools import lru_cache
from sympy import primefactors
@lru_cache(None)
def count(n): return 1 if n == 1 else sum(count(n // p) for p in primefactors(n))
print(count(2**3 * 3**2 * 5), 720 // (6*2*1))   # 60 60
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Multinomial theorem](https://en.wikipedia.org/wiki/Multinomial_theorem)

## B10 | mcq | Graph theory · edge connectivity | c
A minimum cut of a graph is a smallest set of edges whose removal disconnects it. $G_1$ is a connected 3-regular graph and $G_2$ a connected 4-regular graph (on disjoint vertex sets), and their minimum cuts have the same size. What must that size be?
- 0
- 1
- 2
- 3
- 4

### Method 1: Shortcut, every cut of a 4-regular graph is even
1. In $G_2$, the edges leaving a vertex set $S$ number $4|S| - 2e(S)$, where $e(S)$ is the number of edges inside $S$. That is even, so the minimum cut of $G_2$ is 2 or 4 (not 0, since $G_2$ is connected).
2. In $G_1$, cutting the 3 edges at one vertex disconnects it, so its minimum cut is 1, 2 or 3 (not 0, since connected).
3. The only common value is 2. **Answer (c).**
4. 0 is impossible for connected graphs; 1 and 3 are odd and cannot be cuts of $G_2$; 4 exceeds what $G_1$ allows.

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Edge connectivity](https://en.wikipedia.org/wiki/Connectivity_(graph_theory))

## B11 | mcq | Number theory · Fermat's little theorem | a
$m = 2877426671$ and $p = 2m + 1 = 5754853343$ is prime. What is $16^m \bmod p$?
- 1
- 4
- 16
- 2877426671
- 5754853342 (that is, $-1 \bmod p$)

### Method 1: Shortcut, rewrite 16 as $4^2$
1. $16^m = (4^2)^m = 4^{2m} = 4^{p-1}$.
2. By Fermat's little theorem, $4^{p-1} \equiv 1 \pmod p$ since $p$ is a prime not dividing 4. **Answer (a).**
3. $-1$ would be the answer for $4^m$ if 4 were a non-residue, but 4 is a perfect square, so even $4^m \equiv 1$; the remaining options have no basis.

### Check it by computer
```python
m = 2877426671; p = 2*m + 1
print(pow(16, m, p))   # 1
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Fermat's little theorem](https://en.wikipedia.org/wiki/Fermat%27s_little_theorem)

## B12 | mcq | Complexity · graph colouring | b
3COL (is a graph 3-colourable?) is NP-complete. Graphs are given as adjacency matrices. Problems: (P1) decide whether $G$ is 2-colourable; (P2) find the least $k$ with $G$ $k$-colourable; (P3) decide whether $G$ is 3-colourable; (P4) given that the least such $k$ is either 2 or 3, decide which. Assuming P $\ne$ NP, which can be solved in polynomial time?
- (P1) only
- (P1) and (P4) only
- (P2) and (P3) only
- (P1), (P3) and (P4) only
- (P1), (P2) and (P4) only

### Method 1: Shortcut, 2-colouring is easy, and (P4) reduces to it
1. (P1): a graph is 2-colourable exactly when it is bipartite, which breadth-first search checks in polynomial time.
2. (P4): with the promise, the answer is 2 exactly when the graph is bipartite, so run the (P1) test.
3. (P3) is 3COL, NP-complete, so not polynomial if P $\ne$ NP; (P2) would solve (P3), so it is not polynomial either. **Answer (b).**
4. Every other option either leaves out (P4) or includes (P2) or (P3).

### Sources
- [Lesson: NP-completeness](/lessons/np-completeness)
- [Graph coloring](https://en.wikipedia.org/wiki/Graph_coloring)

## B13 | mcq | Combinatorics · symmetry counting | e
The four faces of a regular tetrahedron are painted with four different colours, one colour per face. Colourings that match after a rotation count as the same. How many different colourings are there?
- 24
- 12
- 8
- 6
- 2

### Method 1: Shortcut, divide by the number of rotations
1. Without symmetry there are $4! = 24$ ways to assign the colours.
2. The tetrahedron has 12 rotations (any face can be on the bottom, 4 ways, then 3 turns).
3. With all colours different, no rotation except the identity fixes a colouring, so each class has exactly 12 members: $24 / 12 = 2$. **Answer (e).**
4. The two classes are mirror images of each other; 24 ignores rotations and 12 divides by only half of them.

### Check it by computer
```python
from itertools import permutations
# rotations of a tetrahedron = even permutations of its 4 faces
even = [p for p in permutations(range(4)) if sum(p[i] > p[j] for i in range(4) for j in range(i+1, 4)) % 2 == 0]
classes = {min(tuple(c[p[i]] for i in range(4)) for p in even) for c in permutations('RGBY')}
print(len(even), len(classes))   # 12 2
```

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Burnside's lemma](https://en.wikipedia.org/wiki/Burnside%27s_lemma)

## B14 | mcq | Complexity · DNF formulas | a
A $k$-term is an AND of at most $k$ literals, and a $k$-DNF is an OR of $k$-terms. Statements: (S1) for a 2-DNF one can find a falsifying ("violating") assignment in polynomial time; (S2) finding a violating assignment of a 3-DNF is NP-hard; (S3) for a 3-DNF one can find a satisfying assignment in polynomial time. Which is correct?
- (S1), (S2) and (S3) are all true
- (S1) and (S2) are true; (S3) is not known to be true
- (S2) is true; (S1) and (S3) are not known to be true
- (S1), (S2) and (S3) are all false
- (S1) and (S3) are true; (S2) is not known to be true

### Method 1: Shortcut, a violating assignment of a DNF satisfies its negation, a CNF
1. By De Morgan, $\neg\Phi$ for a $k$-DNF $\Phi$ is a $k$-CNF, and a violating assignment of $\Phi$ is a satisfying assignment of $\neg\Phi$.
2. (S1): that is 2-SAT, solvable in polynomial time (implication graph). True.
3. (S2): that is 3-SAT, NP-complete, so the search is NP-hard. True.
4. (S3): a DNF is satisfied by making any one term true; pick a term with no variable and its negation together and set its literals. Linear time. True. **Answer (a).**
5. The other options deny or doubt one of these three standard facts.

### Sources
- [Lesson: NP-completeness](/lessons/np-completeness)
- [2-satisfiability](https://en.wikipedia.org/wiki/2-satisfiability)

## B15 | mcq | Theory of computation · context-free languages | d
Over $\Sigma = \{a, b, \$\}$ let $L = \{a^i \$ a^j \$ b^k \$ : k \le \max(i, j),\ i, j, k \ge 0\}$ and $\overline L = \Sigma^* \setminus L$. Which is true?
- $L$ and $\overline L$ are both regular
- $L$ is context-free and $\overline L$ is regular
- $L$ and $\overline L$ are both context-free
- $L$ is context-free and $\overline L$ is not context-free
- Neither is context-free

### Method 1: Shortcut, split the max, then intersect the complement with a regular set
1. $L = \{a^i\$a^j\$b^k\$ : k \le i\} \cup \{a^i\$a^j\$b^k\$ : k \le j\}$. Each part is context-free (a stack matches $b$'s against one block of $a$'s), and a union of context-free languages is context-free.
2. If $\overline L$ were context-free, so would be $\overline L \cap a^*\$a^*\$b^*\$ = \{a^i\$a^j\$b^k\$ : k > i \text{ and } k > j\}$.
3. That language is not context-free: pumping $a^p\$a^p\$b^{p+1}\$$ either raises an $a$-block to at least $k$ or lowers $k$, breaking $k > i, j$. So $\overline L$ is not context-free. **Answer (d).**
4. $L$ itself is not regular (it needs counting), which rules out (a) and (b); (c) and (e) contradict steps 1 to 3.

### Sources
- [Lesson: Pumping lemma and closure](/lessons/pumping-lemma-and-closure)
- [Context-free language](https://en.wikipedia.org/wiki/Context-free_language)

## C1 | mcq | Probability · conditional expectation | a
A fair coin is flipped. On heads, a die $D_1$ with faces 1, 3, 5 is rolled; on tails, a die $D_2$ with faces 2, 4, 6 is rolled (each face equally likely). $X$ is the number rolled. What is $E[X]$?
- $\tfrac72$
- 4
- 3
- $\tfrac92$
- None of these

### Method 1: Shortcut, average the two conditional means
1. $E[X \mid \text{heads}] = (1+3+5)/3 = 3$ and $E[X \mid \text{tails}] = (2+4+6)/3 = 4$.
2. $E[X] = \tfrac12 \cdot 3 + \tfrac12 \cdot 4 = \tfrac72$. **Answer (a).**
3. 3 and 4 are the two conditional means alone; $\tfrac92$ has no source here.

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Law of total expectation](https://en.wikipedia.org/wiki/Law_of_total_expectation)

## C2 | mcq | Optimisation · quadratic on a half-disc | a
Find $a^* = \max\, x^2 + y^2 - 8x + 7$ subject to $x^2 + y^2 \le 1$ and $y \ge 0$.
- 16
- 14
- 12
- 10
- None of these

### Method 1: Shortcut, complete the square
1. $x^2 + y^2 - 8x + 7 = (x-4)^2 + y^2 - 9$: the squared distance from $(4, 0)$, minus 9.
2. On the upper half of the unit disc the farthest point from $(4,0)$ is $(-1, 0)$, at distance 5.
3. $a^* = 25 - 9 = 16$. **Answer (a).**
4. 14, 12, 10 are values at other boundary points, not the maximum.

### Check it by computer
```python
import numpy as np
r = np.sqrt(np.random.rand(10**6)); th = np.pi*np.random.rand(10**6)
x, y = r*np.cos(th), r*np.sin(th)
print((x**2 + y**2 - 8*x + 7).max(), (-1)**2 + 8 + 7)   # close to 16, 16
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Lagrange multiplier](https://en.wikipedia.org/wiki/Lagrange_multiplier)

## C3 | mcq | Optimisation · linear objective on a convex set | e
$\mathcal P = \{(x,y) : x + y \ge 1,\ 2x + y \ge 2,\ x + 2y \ge 2,\ (x-1)^2 + (y-1)^2 \le 1\}$. Find $\min_{(x,y) \in \mathcal P} 2x + 3y$.
- 2
- 3
- 4
- 6
- None of these

### Method 1: Shortcut, try the corner of the two binding lines
1. Without the disc, the lines $2x + y = 2$ and $x + 2y = 2$ meet at $(\tfrac23, \tfrac23)$, which also satisfies $x + y \ge 1$; the objective's slope lies between those two lines', so this corner is the minimiser of the linear part.
2. $(\tfrac23 - 1)^2 + (\tfrac23 - 1)^2 = \tfrac29 \le 1$, so the corner is inside the disc and stays feasible.
3. The minimum is $2\cdot\tfrac23 + 3\cdot\tfrac23 = \tfrac{10}{3} \approx 3.33$, which is not among 2, 3, 4, 6. **Answer (e).**
4. 3 is tempting from rounding; the disc's own lowest value of $2x+3y$, $5 - \sqrt{13} \approx 1.39$, is at a point that breaks the linear constraints.

### Check it by computer
```python
import numpy as np
xs = np.linspace(0, 2, 2001); X, Y = np.meshgrid(xs, xs)
ok = (X+Y >= 1) & (2*X+Y >= 2) & (X+2*Y >= 2) & ((X-1)**2 + (Y-1)**2 <= 1)
print((2*X + 3*Y)[ok].min())   # 3.333...
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Linear programming](https://en.wikipedia.org/wiki/Linear_programming)

## C4 | mcq | Information theory · entropy | b
Entropy in bits is $H(X) = \sum_n p_n \log_2 (1/p_n)$. A fair coin is tossed until both faces have appeared; $X$ is the number of tosses. What is $H(X)$?
- 1
- 2
- 4
- Infinite
- None of these

### Method 1: Shortcut, $X - 1$ is geometric
1. After the first toss we wait for the other face, which comes on each toss with probability $\tfrac12$. So $P(X = n) = 2^{-(n-1)}$ for $n \ge 2$.
2. $H = \sum_{n\ge2} 2^{-(n-1)} \cdot (n-1) = \sum_{m\ge1} m\,2^{-m} = 2$. **Answer (b).**
3. 1 bit is the entropy of one toss; the sum converges, so "infinite" is wrong.

### Check it by computer
```python
import math
print(sum(2**-(n-1) * math.log2(2**(n-1)) for n in range(2, 200)))   # 2.0
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Entropy (information theory)](https://en.wikipedia.org/wiki/Entropy_(information_theory))

## C5 | mcq | Geometry · Minkowski sums | e
$B$ is the unit disc in $\mathbb R^2$ and $Q$ a square of side 2. $K = \{x + y : x \in B, y \in Q\}$. What is the area of $K$?
- $4 + \pi$
- $6 + \pi$
- $8 + \pi$
- $10 + \pi$
- $12 + \pi$

### Method 1: Shortcut, a rounded square
1. $K$ is the square grown outward by distance 1: the square itself, four $2 \times 1$ strips on its sides, and four quarter-discs of radius 1 at its corners.
2. Area $= 4 + 4 \cdot 2 + \pi \cdot 1^2 = 12 + \pi$. **Answer (e).**
3. In general, area $=$ area $+$ perimeter $\times r + \pi r^2$ (Steiner's formula). Smaller options forget some of the side strips.

### Check it by computer
```python
import numpy as np
P = np.random.uniform(-2, 2, (2*10**6, 2))
d = np.hypot(np.maximum(abs(P[:,0]) - 1, 0), np.maximum(abs(P[:,1]) - 1, 0))
print(16 * (d <= 1).mean(), 12 + np.pi)
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Minkowski addition](https://en.wikipedia.org/wiki/Minkowski_addition)

## C6 | mcq | Complex numbers · logarithm | b
An ant moves so that at time $t \ge 0$ it is at $(e^t\cos t, e^t\sin t)$. At $t = 1$, what is the real part of $\ln(x(t) + i\,y(t))$?
- $-2$
- 1
- 0
- $-1$
- 2

### Method 1: Shortcut, write the point as $e^{t + it}$
1. $x + iy = e^t(\cos t + i\sin t) = e^{t}e^{it}$.
2. $\operatorname{Re}\ln z = \ln|z| = \ln e^t = t$, which is 1 at $t = 1$. **Answer (b).**
3. The angle only affects the imaginary part, so no branch choice changes the real part.

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Complex logarithm](https://en.wikipedia.org/wiki/Complex_logarithm)

## C7 | mcq | Information theory · differential entropy | e
The differential entropy of a density $f$ is $-\int f\ln f$. Given: a Gaussian with standard deviation $\sigma$ has entropy $\ln(\sigma\sqrt{2\pi e})$, and an exponential with mean $1/\lambda$ has $1 + \ln(1/\lambda)$. Which density has the smallest differential entropy?
- $\tfrac12 e^{-|x|}$
- $\tfrac{1}{\sqrt{100\pi}}e^{-x^2/100}$
- $\tfrac{1}{\sqrt{20\pi}}e^{-x^2/20}$
- $\tfrac14 e^{-|x|/2}$
- $e^{-2|x|}$

### Method 1: Shortcut, compute each entropy
1. A two-sided exponential $\tfrac{1}{2b}e^{-|x|/b}$ is a fair mix of an exponential with mean $b$ and its mirror image, so its entropy is $1 + \ln b + \ln 2 = 1 + \ln(2b)$.
2. First option $b = 1$: $1 + \ln 2 \approx 1.69$. Fourth $b = 2$: $1 + \ln 4 \approx 2.39$. Fifth $b = \tfrac12$: $1 + \ln 1 = 1$.
3. The Gaussians have $\sigma^2 = 50$ and $\sigma^2 = 10$: entropies $\tfrac12\ln(2\pi e\cdot 50) \approx 3.37$ and $\tfrac12\ln(2\pi e\cdot 10) \approx 2.57$.
4. The smallest is 1, for $e^{-2|x|}$, the most concentrated density. **Answer (e).**

### Check it by computer
```python
import numpy as np
from scipy.integrate import quad
fs = [lambda x: .5*np.exp(-abs(x)), lambda x: np.exp(-x*x/100)/np.sqrt(100*np.pi), lambda x: np.exp(-x*x/20)/np.sqrt(20*np.pi), lambda x: .25*np.exp(-abs(x)/2), lambda x: np.exp(-2*abs(x))]
print([round(2*quad(lambda x: -f(x)*np.log(f(x)), 0, 60)[0], 3) for f in fs])
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Differential entropy](https://en.wikipedia.org/wiki/Differential_entropy)

## C8 | mcq | Probability · exchangeability | d
A bag holds 5 red, 3 blue and 2 black balls, drawn one by one without replacement until it is empty. $X_i$ is 1, 2 or 3 as the $i$-th ball is red, blue or black. Writing $P_{\dots}$ for joint probability mass functions, which hold? (i) $P_{X_1} = P_{X_{10}}$; (ii) $P_{X_1, X_{10}} = P_{X_{10}, X_1}$; (iii) $P_{X_1, X_2, X_3} = P_{X_3, X_7, X_5}$.
- Only (i)
- Only (i) and (ii)
- Only (i) and (iii)
- All of (i), (ii) and (iii)
- None of them

### Method 1: Shortcut, a random order is symmetric under relabelling positions
1. The draw order is a uniformly random arrangement of the 10 balls, so the sequence $(X_1, \dots, X_{10})$ has the same distribution after any fixed reordering of positions (it is exchangeable).
2. Hence any $k$ distinct positions, taken in any order, have the same joint distribution as positions $1, \dots, k$.
3. (i) is the case $k = 1$, (ii) swaps positions 1 and 10, and (iii) compares positions $(1,2,3)$ with $(3,7,5)$. All hold. **Answer (d).**
4. The draws are dependent, which tempts one to reject (ii) or (iii), but dependence does not break this symmetry.

### Check it by computer
```python
from itertools import permutations
from collections import Counter
balls = [1]*5 + [2]*3 + [3]*2
seqs = set(permutations(balls))     # all equally likely
A = Counter(s[0:3] for s in seqs); B = Counter((s[2], s[6], s[4]) for s in seqs)
print(A == B, Counter((s[0], s[9]) for s in seqs) == Counter((s[9], s[0]) for s in seqs))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Exchangeable random variables](https://en.wikipedia.org/wiki/Exchangeable_random_variables)

## C9 | mcq | Linear algebra · stochastic matrices | e
$A$ is an $n \times n$ matrix with non-negative entries whose rows each sum to 1. Statements: (1) 1 is an eigenvalue of $A$; (2) every eigenvalue has absolute value at most 1; (3) an eigenvalue of $A$ can be negative. Which is right?
- Only (1)
- Only (1) and (2)
- Only (1) and (3)
- Only (2) and (3)
- All of (1), (2) and (3)

### Method 1: Shortcut, the all-ones vector and the max-row bound
1. (1): $A\mathbf 1 = \mathbf 1$ because each row sums to 1.
2. (2): if $Av = \lambda v$ and $|v_i|$ is the largest entry, then $|\lambda||v_i| = |\sum_j a_{ij}v_j| \le \sum_j a_{ij}|v_i| = |v_i|$, so $|\lambda| \le 1$.
3. (3): $A = \begin{pmatrix}0 & 1\\ 1 & 0\end{pmatrix}$ is allowed and has eigenvalue $-1$. **Answer (e).**
4. Each smaller option drops one of three statements shown true above.

### Check it by computer
```python
import numpy as np
A = np.random.rand(5, 5); A /= A.sum(1, keepdims=True)
print(np.round(np.linalg.eigvals(A), 3), np.linalg.eigvals(np.array([[0, 1], [1, 0]])))
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Stochastic matrix](https://en.wikipedia.org/wiki/Stochastic_matrix)

## C10 | mcq | Signals · convolution | b
With $(f * g)(t) = \int_{-\infty}^{\infty} f(\tau)g(t - \tau)\,d\tau$ and $u(t)$ the unit step (1 for $t \ge 0$, 0 for $t < 0$), find $f * g$ for $f(t) = e^{-t}u(t)$ and $g(t) = \sin(t)\,u(t)$.
- $\tfrac12(e^{-t} - \sin t + \cos t)\,u(t)$
- $\tfrac12(e^{-t} + \sin t - \cos t)\,u(t)$
- $\tfrac12(e^{-t} + 2\sin t - \cos t)\,u(t)$
- $\tfrac12(e^{-t} + \sin t - 2\cos t)\,u(t)$
- $\tfrac12(e^{-t} - \sin t + 2\cos t)\,u(t)$

### Method 1: Shortcut, check the value and slope at $t = 0$
1. Both signals start at 0, so $(f*g)(t) = \int_0^t e^{-\tau}\sin(t-\tau)\,d\tau$ for $t \ge 0$; this is 0 at $t = 0$.
2. At $t = 0$ the options give $\tfrac12(1 + 1) = 1$ for the first, $\tfrac12(1 - 1) = 0$ for the second, $0$ for the third, $-\tfrac12$ for the fourth and $\tfrac32$ for the fifth. Only the second and third remain.
3. The derivative of the integral at 0 is $e^{0}\sin 0 = 0$; the second option's derivative at 0 is $\tfrac12(-1 + 1) = 0$ while the third's is $\tfrac12(-1 + 2) = \tfrac12$. **Answer (b).**

### Method 2: Laplace transforms
1. $\mathcal L\{e^{-t}u\} = \tfrac1{s+1}$ and $\mathcal L\{\sin t\,u\} = \tfrac1{s^2+1}$, so the product is $\tfrac{1}{(s+1)(s^2+1)} = \tfrac12\left(\tfrac{1}{s+1} - \tfrac{s}{s^2+1} + \tfrac{1}{s^2+1}\right)$.
2. Inverting gives $\tfrac12(e^{-t} - \cos t + \sin t)u(t)$.

### Check it by computer
```python
import sympy as sp
t, tau = sp.symbols('t tau', positive=True)
r = sp.integrate(sp.exp(-tau)*sp.sin(t - tau), (tau, 0, t))
print(sp.simplify(r - (sp.exp(-t) + sp.sin(t) - sp.cos(t))/2))   # 0
```

### Sources
- [Lesson: Fourier series and transforms](/lessons/fourier-series-and-transforms)
- [Convolution](https://en.wikipedia.org/wiki/Convolution)

## C11 | mcq | Calculus · minimum on an interval | b
$f(x) = x e^{|x|} + 4x^2$ on $[-1, 1]$ has its minimum at $x^*$. Which is true?
- $-1 \le x^* < -0.5$
- $-0.5 \le x^* < 0$
- $x^* = 0$
- $0 < x^* \le 0.5$
- $0.5 < x^* \le 1$

### Method 1: Shortcut, sign of the derivative
1. For $x > 0$ both terms are positive, so $f > 0 = f(0)$: the minimum is not at positive $x$.
2. For $x < 0$, $f(x) = xe^{-x} + 4x^2$ and $f'(x) = (1 - x)e^{-x} + 8x$.
3. $f'(0^-) = 1 > 0$, so $f$ dips below 0 just left of 0, and $x^* \ne 0$. $f'(-0.5) = 1.5e^{0.5} - 4 \approx -1.53 < 0$.
4. $f''(x) = (x-2)e^{-x} + 8$ is increasing (its derivative is $(3-x)e^{-x} > 0$) and is positive on $[-0.5, 0]$, so $f'$ rises there from negative to positive and has exactly one zero in $(-0.5, 0)$, about $-0.175$.
5. Since $f''$ is increasing, $f'$ is convex, so on $[-1, -0.5]$ it is largest at an endpoint; $f'(-1) = 2e - 8 < 0$ and $f'(-0.5) < 0$, so $f$ only falls there. The minimiser is the zero found in step 4. **Answer (b).**

### Check it by computer
```python
import numpy as np
x = np.linspace(-1, 1, 2000001); f = x*np.exp(abs(x)) + 4*x**2
print(x[f.argmin()])   # about -0.175
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Extreme value theorem](https://en.wikipedia.org/wiki/Extreme_value_theorem)

## C12 | mcq | Probability · uniform point in a disc | d
$X$ is uniform on the unit disc centred at the origin, $R$ is its distance from the origin, and $A = \pi R^2$ is the area of the disc of radius $R$. What is $E[A]$?
- $\tfrac\pi3$
- $\tfrac\pi6$
- $\tfrac\pi4$
- $\tfrac\pi2$
- None of these

### Method 1: Shortcut, $R^2$ is uniform
1. $P(R \le r) = \pi r^2 / \pi = r^2$, so $P(R^2 \le s) = s$: $R^2$ is uniform on $[0, 1]$.
2. $E[A] = \pi E[R^2] = \pi/2$. **Answer (d).**
3. $\pi/3$ would follow if $R$ itself were uniform ($E[R^2] = \tfrac13$), the usual trap.

### Check it by computer
```python
import numpy as np
P = np.random.uniform(-1, 1, (4*10**6, 2)); P = P[(P**2).sum(1) <= 1]
print(np.pi*(P**2).sum(1).mean(), np.pi/2)
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Disk point picking](https://mathworld.wolfram.com/DiskPointPicking.html)

## C13 | mcq | Detection · threshold rule | b
$X = \pm1$ with probability $\tfrac12$ each, and $Y = X + N$ where $N$ is independent of $X$ with density $c(1 - \tfrac n2)$ on $[0, 2]$, $c(1 + \tfrac n2)$ on $[-2, 0)$ and 0 elsewhere. A detector guesses $\hat X = 1$ if $Y \ge \lambda$ and $-1$ otherwise, with $\lambda$ chosen to minimise $P(\hat X \ne X)$. What is that minimum error probability?
- 0
- $\tfrac18$
- $\tfrac14$
- $\tfrac12$
- None of these

### Method 1: Shortcut, symmetric threshold at 0
1. The triangle has area $2c = 1$, so $c = \tfrac12$.
2. Given $X = 1$, $Y$ lies in $[-1, 3]$; given $X = -1$, in $[-3, 1]$. The two densities are mirror images around 0, and on $[-1, 1]$ the density of $Y$ given $X = 1$ is larger exactly when $Y > 0$, so the best threshold is $\lambda = 0$.
3. Error given $X = 1$: $P(N < -1) = \int_{-2}^{-1}\tfrac12(1 + \tfrac n2)\,dn = \tfrac18$; by symmetry the same given $X = -1$.
4. Minimum error $= \tfrac18$. **Answer (b).**
5. 0 would need the two ranges of $Y$ not to overlap, but they share $[-1, 1]$.

### Check it by computer
```python
import numpy as np
N = np.random.triangular(-2, 0, 2, 10**6); X = np.random.choice([-1, 1], 10**6)
print(((np.where(X + N >= 0, 1, -1)) != X).mean())   # about 0.125
```

### Sources
- [Lesson: Hypothesis testing and confidence](/lessons/hypothesis-testing-and-confidence)
- [Detection theory](https://en.wikipedia.org/wiki/Detection_theory)

## C14 | mcq | Probability · probability integral transform | c
$Z \sim \mathcal N(0,1)$ with CDF $F$, and $Y = F(Z)$. What is $E[Y]$?
- $F(1)$
- 1
- $\tfrac12$
- $\tfrac1{\sqrt{2\pi}}$
- $\tfrac\pi4$

### Method 1: Shortcut, $F(Z)$ is uniform
1. For any continuous CDF $F$, $P(F(Z) \le u) = P(Z \le F^{-1}(u)) = u$, so $Y$ is uniform on $[0,1]$.
2. $E[Y] = \tfrac12$. **Answer (c).**
3. $\tfrac1{\sqrt{2\pi}}$ is the density at 0 and $F(1)$ is one value of the CDF, neither an average.

### Check it by computer
```python
import numpy as np
from scipy.stats import norm
print(norm.cdf(np.random.randn(10**6)).mean())   # about 0.5
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Probability integral transform](https://en.wikipedia.org/wiki/Probability_integral_transform)

## C15 | mcq | Sequences · monotone transform | b
A real sequence $(x_n)_{n\ge0}$ satisfies $x_{n+1}(1 + x_{n+1}) \le x_n(1 + x_n)$ for all $n \ge 0$. Which is true?
- The sequence can be unbounded
- The sequence is always bounded but need not converge
- The sequence always converges to a non-zero limit
- The sequence always converges to 0
- None of these

### Method 1: Shortcut, look at $g(x) = x(1+x)$
1. The condition says $g(x_n)$ is non-increasing, so $g(x_n) \le g(x_0)$ for all $n$.
2. $g(x) = x^2 + x \le C$ confines $x$ to a bounded interval, so $(x_n)$ is bounded.
3. It need not converge: $g(0) = g(-1) = 0$, so $0, -1, 0, -1, \dots$ satisfies the condition with equality and oscillates. **Answer (b).**
4. Unbounded sequences break step 2; the constant sequence $x_n = 5$ satisfies the rule and converges to 5, ruling out "always to 0", and the oscillating example rules out "always converges".

### Check it by computer
```python
g = lambda x: x*(1 + x)
s = [0, -1]*5
print(all(g(s[i+1]) <= g(s[i]) for i in range(len(s) - 1)))   # True, yet s oscillates
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Monotone convergence theorem](https://en.wikipedia.org/wiki/Monotone_convergence_theorem)
