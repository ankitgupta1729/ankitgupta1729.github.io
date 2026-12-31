---
id: tifr-2022-cs
exam: tifr
year: 2022
subject: Computer and Systems Sciences
title: TIFR GS 2022, Computer and Systems Sciences
paper: https://www.tifr.res.in/academics/docs/past_QP/GS2022_QP_CSS.pdf
source: official
status: verified
key: TIFR's own published paper, which ticks the correct option of every question; every answer here was checked against it.
marking: 45 multiple-choice questions with five options and one right answer, in three parts of 15. Part A is the common section, Part B is the Computer Science section and Part C is the Systems Science section. The score here counts one mark per correct answer; see TIFR's exam instructions for that year's exact marks and negative marking.
notes: Questions are restated in our own words; open the official paper for the exact wording and figures. TIFR numbers each section from 1; here the common section is A1 to A15, the Computer Science section B1 to B15 and the Systems Science section C1 to C15.
---

## A1 | mcq | Aptitude · snail on a pole | e
A snail starts at the foot of a vertical pole 75 feet tall. Every day it climbs 5 feet and every night it slips back 4 feet. On which day does it first reach the top?
- 75th day
- 74th day
- 73rd day
- 72nd day
- 71st day

### Method 1: Shortcut, the last climb needs no slip
1. Each full day and night gains $5 - 4 = 1$ foot, so at the start of day $d$ the snail is at height $d - 1$.
2. On day $d$ it reaches $(d - 1) + 5$ feet before any slipping. It reaches the top once $d + 4 \ge 75$, i.e. $d \ge 71$.
3. At the start of day 71 it is at 70 feet and climbs to 75. **Answer (e).**
4. 75 treats every day as a net gain of 1 foot and forgets that the final climb is never undone; 72 to 74 are near-misses from counting the slip on the last day.

### Check it by computer
```python
h, day = 0, 0
while True:
    day += 1
    h += 5
    if h >= 75: break
    h -= 4
print(day)  # 71
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Arithmetic progression](https://en.wikipedia.org/wiki/Arithmetic_progression)

## A2 | mcq | Probability · expected shared birthdays | b
Birthdays are independent and uniform over 365 days (ignore leap years). What is the smallest number $n$ of guests for which the expected number of pairs of guests sharing a birthday is at least 1?
- 23
- 28
- 92
- 183
- 366

### Method 1: Shortcut, linearity of expectation over pairs
1. Each of the $\binom n2$ pairs shares a birthday with probability $\tfrac{1}{365}$.
2. By linearity, the expected number of matching pairs is $\dfrac{n(n-1)}{2 \cdot 365}$.
3. We need $n(n-1) \ge 730$. $27 \times 26 = 702$ is too small and $28 \times 27 = 756$ works. **Answer (b).**
4. 23 is the famous answer to a different question (probability of at least one shared birthday above $\tfrac12$); 183 and 366 come from thinking about one person's birthday rather than pairs.

### Check it by computer
```python
print(min(n for n in range(2, 400) if n*(n-1)/(2*365) >= 1))  # 28
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Birthday problem](https://en.wikipedia.org/wiki/Birthday_problem)

## A3 | mcq | Set theory · countability of binary strings | a
A finite binary string is a finite sequence of 0s and 1s (such as 00010100); an infinite binary string is an infinite sequence of them. Which statement is true about the set of all finite binary strings and the set of all infinite binary strings?
- The finite strings form a countable set and the infinite strings an uncountable set
- The finite strings form an uncountable set and the infinite strings a countable set
- Both sets are countable
- Both sets are uncountable
- The finite strings are countable, and whether the infinite strings are countable is not known

### Method 1: Shortcut, list by length; diagonalise the infinite ones
1. Finite strings can be listed: first the empty string, then the 2 strings of length 1, then the 4 of length 2, and so on. Every finite string appears at some position, so the set is countable.
2. Infinite strings are uncountable by Cantor's diagonal argument: given any list $s_1, s_2, \dots$, the string whose $k$-th bit is the opposite of the $k$-th bit of $s_k$ differs from every listed string.
3. **Answer (a).**
4. Option (b) reverses the facts; (c) and (d) each get one set wrong; (e) is wrong because the uncountability is a proved theorem.

### Sources
- [Lesson: Decidability](/lessons/decidability)
- [Cantor's diagonal argument](https://en.wikipedia.org/wiki/Cantor%27s_diagonal_argument)

## A4 | mcq | Linear algebra · symmetric matrices have real eigenvalues | a
How many symmetric matrices with integer entries have characteristic polynomial $p(x) = x^3 - x^2 + x - 1$? (Here the characteristic polynomial of $A$ means $\det(A - xI)$.)
- 0
- 1
- 2
- 4
- Infinitely many

### Method 1: Shortcut, factor $p$ and look for non-real roots
1. $p(x) = x^2(x - 1) + (x - 1) = (x - 1)(x^2 + 1)$, so its roots are $1, i, -i$.
2. (The sign convention $\det(A - xI) = -\det(xI - A)$ for a $3\times3$ matrix flips the sign but keeps the same roots.)
3. A real symmetric matrix has only real eigenvalues, but any matrix with this characteristic polynomial would have eigenvalues $\pm i$.
4. So no such matrix exists. **Answer (a).**
5. Non-symmetric integer matrices with these eigenvalues do exist (e.g. a companion matrix), which is the trap behind "infinitely many".

### Check it by computer
```python
import numpy as np
print(np.roots([1, -1, 1, -1]))  # 1 and ±1j: not all real
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Spectral theorem](https://en.wikipedia.org/wiki/Spectral_theorem)

## A5 | mcq | Probability · random functions | d
$f$ is chosen uniformly at random from all functions $\{1,\dots,n\} \to \{1,\dots,m\}$. For two fixed distinct elements $x, y$ of $\{1,\dots,n\}$, let $p = P[f(x) = f(y)]$. Then
- $p = 0$
- $p = \dfrac{1}{n^m}$
- $0 < p \le \dfrac{1}{m^n}$
- $p = \dfrac{1}{m}$
- $p = \dfrac{1}{n}$

### Method 1: Shortcut, a uniform random function gives independent uniform values
1. Choosing $f$ uniformly is the same as choosing each value $f(1), \dots, f(n)$ independently and uniformly from $\{1, \dots, m\}$.
2. Whatever $f(x)$ is, $f(y)$ matches it with probability $\tfrac1m$. **Answer (d).**
3. $\tfrac{1}{m^n}$ and $\tfrac{1}{n^m}$ are probabilities of one whole function, not of one coincidence; $\tfrac1n$ mixes up domain and codomain; $p = 0$ ignores that collisions are allowed.

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Hash function: uniformity](https://en.wikipedia.org/wiki/Hash_function#Uniformity)

## A6 | mcq | Algebra · polynomials with non-positive roots | b
$f$ is a polynomial of degree $n \ge 3$ whose roots are all real and non-positive, and $f(1) = 1$. What is the largest possible value of $f'(1)$?
- 1
- $n$
- $n + 1$
- $\dfrac{n(n+1)}{2}$
- $f'(1)$ can be arbitrarily large under these conditions

### Method 1: Shortcut, logarithmic derivative
1. Write the roots as $-r_1, \dots, -r_n$ with every $r_i \ge 0$, so $f(x) = c\prod (x + r_i)$.
2. Then $\dfrac{f'(1)}{f(1)} = \sum_{i=1}^n \dfrac{1}{1 + r_i}$, and with $f(1) = 1$ this is $f'(1)$.
3. Each term is at most 1 (equality when $r_i = 0$), so $f'(1) \le n$, reached by $f(x) = x^n$. **Answer (b).**
4. Larger values would need some $\tfrac{1}{1+r_i} > 1$, i.e. a positive root, which is not allowed; so (c), (d) and (e) fail, and 1 is far from the maximum.

### Check it by computer
```python
import numpy as np
best = 0
for _ in range(20000):
    r = np.random.exponential(1, 4) * np.random.randint(0, 2, 4)  # some roots exactly 0
    best = max(best, np.sum(1 / (1 + r)))
print(round(best, 6))  # never more than n = 4
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Logarithmic derivative](https://en.wikipedia.org/wiki/Logarithmic_derivative)

## A7 | mcq | Probability · consecutive beads on a circle | c
$N$ white beads sit in a circle. A number $k$ is chosen uniformly from $\{1, \dots, N-1\}$, and then a set of $k$ beads is chosen uniformly and painted black (no bead moves). What is the probability that the black beads form one unbroken run around the circle?
- $\dfrac{2N}{2N+1}$
- $\dfrac{N^2}{(N-1)(N-1)!}$
- $\dfrac{N}{N-1}\displaystyle\sum_{k=1}^{N-1}\dfrac{1}{\binom Nk}$
- $\dfrac1N + \displaystyle\sum_{k=1}^{N-1}\dfrac{1}{\binom Nk}$
- None of the above

### Method 1: Shortcut, count runs for each $k$, then average over $k$
1. For a fixed $k$ with $1 \le k \le N-1$, a run of $k$ consecutive beads is fixed by its starting bead, so there are exactly $N$ such runs among the $\binom Nk$ equally likely sets.
2. So $P(\text{run} \mid k) = \dfrac{N}{\binom Nk}$.
3. Averaging over the $N - 1$ equally likely values of $k$: $P = \dfrac{1}{N-1}\sum_{k=1}^{N-1}\dfrac{N}{\binom Nk}$. **Answer (c).**
4. Option (d) forgets the factor $\tfrac{N}{N-1}$; (a) and (b) are not even probabilities for every $N$ of the right form (e.g. (b) exceeds 1 for $N = 2$).

### Check it by computer
```python
import itertools, math
from fractions import Fraction as F
N = 6; tot = F(0)
for k in range(1, N):
    sets = list(itertools.combinations(range(N), k))
    good = sum(1 for S in sets if sum(1 for i in S if (i+1) % N not in S) == 1)
    tot += F(good, len(sets)) / (N - 1)
print(tot, F(N, N-1) * sum(F(1, math.comb(N, k)) for k in range(1, N)))  # equal
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Law of total probability](https://en.wikipedia.org/wiki/Law_of_total_probability)

## A8 | mcq | Linear algebra · rank-one nilpotent matrix | d
For $n \ge 1$, $A$ is the $(n+1)\times(n+1)$ matrix whose $i$-th row ($i \le n$) has every entry equal to $2i - 1$, and whose last row has every entry equal to $-n^2$. Which statement holds for every $n \ge 1$?
- $A$ has rank $n$
- $A^2$ has rank 1
- All eigenvalues of $A$ are distinct
- All eigenvalues of $A$ are 0
- None of the above

### Method 1: Shortcut, rank one with trace zero
1. Every row is a multiple of the all-ones row, so $A = u\mathbf 1^T$ with $u = (1, 3, \dots, 2n-1, -n^2)^T$, a rank-1 matrix.
2. Its trace is $\mathbf 1^T u = (1 + 3 + \dots + (2n-1)) - n^2 = n^2 - n^2 = 0$.
3. Then $A^2 = u(\mathbf 1^T u)\mathbf 1^T = 0$, so $A$ is nilpotent and every eigenvalue is 0. **Answer (d).**
4. Rank $n$ holds only for $n = 1$; $A^2 = 0$ has rank 0, not 1; and the eigenvalues are all equal, not distinct.

### Check it by computer
```python
import numpy as np
for n in range(1, 6):
    A = np.array([[2*i-1]*(n+1) for i in range(1, n+1)] + [[-n*n]*(n+1)], float)
    print(n, np.linalg.matrix_rank(A), np.abs(A @ A).max())  # rank 1, A^2 = 0
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Nilpotent matrix](https://en.wikipedia.org/wiki/Nilpotent_matrix)

## A9 | mcq | Discrete mathematics · set sizes | b
Sets $A, B, X, Y$ satisfy: (1) $A \cup B = X \cup Y$; (2) $A \cap B = X \cap Y = \emptyset$; (3) $|Y \setminus A| = 2$; (4) $|A \setminus X| = 4$. Which statement must be FALSE?
- $|X| = 5$
- $|Y| = 5$
- $|A \cup X| = |B \cup Y|$
- $|A \cap X| = |B \cap Y|$
- $|A| = |B|$

### Method 1: Shortcut, split $Y$ into its parts in $A$ and in $B$
1. $A$ and $B$ split the common union, and so do $X$ and $Y$. So anything in $A$ but not in $X$ is in $Y$: $A \setminus X = A \cap Y$, which has 4 elements.
2. Likewise $Y \setminus A = Y \cap B$, which has 2 elements.
3. $Y = (Y \cap A) \cup (Y \cap B)$, a disjoint union, so $|Y| = 4 + 2 = 6$. Hence $|Y| = 5$ is impossible. **Answer (b).**
4. The other statements can all hold: for example take $|A\cap X| = |B\cap X| = 1$, giving $|X| = 2$; and with $|A\cap X| = 0$, $|B\cap X| = 5$ one gets $|X| = 5$. None of them is forced false.

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Partition of a set](https://en.wikipedia.org/wiki/Partition_of_a_set)

## A10 | mcq | Probability · drawing a matching pair | c
A bag holds $n$ marbles. For each colour $i \in \{1, \dots, m\}$ there is exactly one pair of marbles of that colour, and every other marble has its own colour different from all others. Two marbles are drawn at random without replacement. What is the probability that they have the same colour?
- $\dfrac mn$
- $\dfrac{2m}{n}$
- $\dfrac{2m}{n(n-1)}$
- $\dfrac{2m}{n^2}$
- $\dfrac{m}{n(n-1)}$

### Method 1: Shortcut, favourable pairs over all pairs
1. All $\binom n2 = \tfrac{n(n-1)}{2}$ unordered pairs are equally likely.
2. Exactly $m$ of them are same-colour pairs.
3. $P = \dfrac{m}{n(n-1)/2} = \dfrac{2m}{n(n-1)}$. **Answer (c).**
4. (e) forgets that $\binom n2$ has a factor $\tfrac12$; (d) treats the draws as with replacement; (a) and (b) are not even at most 1 in general.

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Combination](https://en.wikipedia.org/wiki/Combination)

## A11 | mcq | Discrete mathematics · upward-closed families | a
$X$ is a finite set. A family $\mathcal F$ of subsets of $X$ is upward closed if $A \in \mathcal F$ and $A \subseteq B \subseteq X$ imply $B \in \mathcal F$. For families $\mathcal F, \mathcal G$ define $\mathcal F \sqcup \mathcal G = \{A \cup B : A \in \mathcal F,\ B \in \mathcal G\}$. If $\mathcal F$ and $\mathcal G$ are both upward closed, which is true?
- $\mathcal F \sqcup \mathcal G = \mathcal F \cap \mathcal G$
- $\mathcal F \sqcup \mathcal G = \mathcal F \cup \mathcal G$
- $\mathcal F \sqcup \mathcal G = \mathcal F \setminus \mathcal G$
- $\mathcal F \sqcup \mathcal G = \mathcal G \setminus \mathcal F$
- None of the above

### Method 1: Shortcut, prove both inclusions
1. If $A \in \mathcal F$ and $B \in \mathcal G$, then $A \cup B \supseteq A$ lies in $\mathcal F$ and $A \cup B \supseteq B$ lies in $\mathcal G$ by upward closure. So $\mathcal F \sqcup \mathcal G \subseteq \mathcal F \cap \mathcal G$.
2. If $C \in \mathcal F \cap \mathcal G$, then $C = C \cup C$ with $C \in \mathcal F$, $C \in \mathcal G$. So $\mathcal F \cap \mathcal G \subseteq \mathcal F \sqcup \mathcal G$.
3. **Answer (a).**
4. A set in $\mathcal F$ but not in $\mathcal G$ is not in $\mathcal F \sqcup \mathcal G$ (by step 1), so (b) fails; (c) and (d) fail because step 1 puts every element of $\mathcal F \sqcup \mathcal G$ in both families.

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Upper set](https://en.wikipedia.org/wiki/Upper_set)

## A12 | mcq | Probability · a Monty Hall variant | d
There are 7 boxes, and identical prizes are hidden in 3 of them. Alice picks a box uniformly at random. The host then opens one of the unchosen boxes that has no prize and shows it is empty. Alice now picks uniformly at random among the 5 boxes other than her first choice and the opened one. What is her probability of winning a prize?
- $3/7$
- $1/2$
- $17/30$
- $18/35$
- $9/19$

### Method 1: Shortcut, condition on her first pick
1. With probability $\tfrac37$ her first box has a prize. Then the 5 remaining closed boxes hold the other 2 prizes: winning chance $\tfrac25$.
2. With probability $\tfrac47$ her first box is empty. Then the 5 remaining boxes hold all 3 prizes: winning chance $\tfrac35$.
3. $P = \tfrac37\cdot\tfrac25 + \tfrac47\cdot\tfrac35 = \tfrac{6 + 12}{35} = \tfrac{18}{35}$. **Answer (d).**
4. $\tfrac37$ is the chance if she keeps her first box; $\tfrac12$ is the usual "two doors left" intuition, which does not apply here.

### Check it by computer
```python
import random
win = 0; T = 200000
for _ in range(T):
    prize = set(random.sample(range(7), 3)); pick = random.randrange(7)
    host = random.choice([b for b in range(7) if b != pick and b not in prize])
    new = random.choice([b for b in range(7) if b not in (pick, host)])
    win += new in prize
print(win / T, 18/35)  # about 0.514
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Monty Hall problem](https://en.wikipedia.org/wiki/Monty_Hall_problem)

## A13 | mcq | Probability · stationary distribution of a Markov chain | c
A token moves on three states. From $s_1$ it goes to $s_2$ with probability $\tfrac23$ and to $s_3$ with probability $\tfrac13$; from $s_2$ it always goes to $s_1$; from $s_3$ it always goes to $s_2$. It starts at $s_1$ and moves forever. In the long run, what fraction of the time is the token at $s_2$? (The paper draws this as a triangle of three states with these labelled arrows.)
- $1/7$
- $2/7$
- $3/7$
- $5/7$
- None of the above

### Method 1: Shortcut, solve the balance equations
1. Let $\pi_1, \pi_2, \pi_3$ be the long-run fractions. Flow into $s_1$ comes only from $s_2$: $\pi_1 = \pi_2$.
2. Flow into $s_3$ comes only from $s_1$: $\pi_3 = \tfrac13\pi_1$.
3. With $\pi_1 + \pi_2 + \pi_3 = 1$: $\pi_1(1 + 1 + \tfrac13) = 1$, so $\pi_1 = \pi_2 = \tfrac37$ and $\pi_3 = \tfrac17$. **Answer (c).**
4. $\tfrac17$ is the share of $s_3$; $\tfrac27$ or $\tfrac57$ come from mixing up which arrows carry $\tfrac23$ and $\tfrac13$. The chain is irreducible and aperiodic (it has cycles of length 2 and 3), so the long-run fraction is the stationary probability.

### Check it by computer
```python
import numpy as np
P = np.array([[0, 2/3, 1/3], [1, 0, 0], [0, 1, 0]])
print(np.linalg.matrix_power(P, 200)[0])  # [3/7, 3/7, 1/7]
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Stationary distribution](https://en.wikipedia.org/wiki/Markov_chain#Stationary_distribution_relation_to_eigenvectors_and_simplices)

## A14 | mcq | Complex numbers · centroid of moving points | e
Four points move in the complex plane: $w(t) = 4e^{it}$, $x(t) = 3e^{i(t+\pi/3)}$, $y(t) = 3e^{i(t-\pi/3)}$, $z(t) = 3e^{i(t+\pi)}$. For each $t$, $c(t)$ is the point minimising $|w-c|^2 + |x-c|^2 + |y-c|^2 + |z-c|^2$. It turns out $c(t)$ moves at constant speed. What is $\left|\tfrac{d}{dt}c(t)\right|$?
- $\dfrac{1}{2\pi}$
- $2\pi$
- $\sqrt3\,\pi$
- $\dfrac{1}{\sqrt3\,\pi}$
- 1

### Method 1: Shortcut, the minimiser is the centroid
1. The sum of squared distances is minimised at the average of the points: $c = \tfrac14(w + x + y + z)$.
2. $x + y + z = 3e^{it}\left(e^{i\pi/3} + e^{-i\pi/3} + e^{i\pi}\right) = 3e^{it}(1 - 1) = 0$, since $e^{i\pi/3} + e^{-i\pi/3} = 2\cos\tfrac\pi3 = 1$.
3. So $c(t) = \tfrac14 \cdot 4e^{it} = e^{it}$, which moves round the unit circle with speed $|ie^{it}| = 1$. **Answer (e).**
4. The options with $\pi$ confuse angular speed (1 radian per unit time) with a period of $2\pi$.

### Check it by computer
```python
import numpy as np
c = lambda t: (4*np.exp(1j*t) + 3*np.exp(1j*(t+np.pi/3)) + 3*np.exp(1j*(t-np.pi/3)) + 3*np.exp(1j*(t+np.pi)))/4
h = 1e-6; print(abs((c(0.7+h) - c(0.7))/h))  # 1.0
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Centroid](https://en.wikipedia.org/wiki/Centroid)

## A15 | mcq | Probability · inverting a two-step random walk | d
Fix $n \ge 4$. A particle lives on $\{1, \dots, n\}$ with initial distribution $\pi$. Step 1: from position $i$ it jumps to a uniformly random position in $\{1, \dots, i\}$. Step 2: from position $j$ it jumps to a uniformly random position in $\{j, j+1, \dots, n\}$. After the two steps its distribution is uniform. What is $\pi$?
- $\pi$ is not unique
- $\pi$ is uniform
- $\pi(i)$ is non-zero for every even $i$ and zero otherwise
- $\pi(1) = 1$ and $\pi(i) = 0$ for $i \ne 1$
- $\pi(n) = 1$ and $\pi(i) = 0$ for $i \ne n$

### Method 1: Shortcut, try the extreme start, then argue uniqueness
1. If the particle starts at 1, step 1 keeps it at 1 and step 2 sends it to a uniform point of $\{1, \dots, n\}$. So $\pi = \delta_1$ works.
2. Uniqueness: both step matrices are triangular with non-zero diagonal ($\tfrac1i$ and $\tfrac{1}{n-j+1}$), so each is invertible, and so is their product $M$. The equation $\pi M = $ uniform then has exactly one solution.
3. **Answer (d).**
4. Starting at $n$ gives a uniform point after step 1, after which step 2 pushes mass towards $n$, so (e) fails; uniqueness rules out (a), and since the solution is $\delta_1$, (b) and (c) fail.

### Check it by computer
```python
import numpy as np
for n in range(4, 8):
    M1 = np.array([[1/i if j <= i else 0 for j in range(1, n+1)] for i in range(1, n+1)])
    M2 = np.array([[1/(n-j+1) if k >= j else 0 for k in range(1, n+1)] for j in range(1, n+1)])
    print(n, np.round(np.linalg.solve((M1 @ M2).T, np.ones(n)/n), 9))  # [1, 0, 0, ...]
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Stochastic matrix](https://en.wikipedia.org/wiki/Stochastic_matrix)

## B1 | mcq | Algorithms · breadth-first search | a
Which data structure is normally used to implement breadth-first search on a graph?
- A queue
- A stack
- A heap
- A hash table
- A splay tree

### Method 1: Shortcut, BFS visits vertices in order of discovery
1. BFS must finish all vertices at distance $d$ before any at distance $d+1$, which means processing vertices first-in, first-out.
2. A queue gives exactly that order. **Answer (a).**
3. A stack gives depth-first search; a heap gives Dijkstra or Prim style "closest first" order; a hash table or splay tree may record visited vertices but does not fix the visiting order.

### Sources
- [Lesson: Graph traversals](/lessons/graph-traversals)
- [Breadth-first search](https://en.wikipedia.org/wiki/Breadth-first_search)

## B2 | mcq | Graph theory · maximal matchings of a path | d
A matching in a simple graph is a set of edges no two of which share a vertex; it is maximal if no edge can be added to it. How many maximal matchings does the path on 6 vertices (5 edges in a row) have?
- 1
- 2
- 3
- 4
- 5

### Method 1: Shortcut, label the edges and list
1. Call the edges $e_1, \dots, e_5$ from left to right; two edges clash exactly when they are neighbours.
2. A matching is maximal when every edge not in it touches one in it. The maximal ones are $\{e_1, e_3, e_5\}$, $\{e_1, e_4\}$, $\{e_2, e_4\}$ and $\{e_2, e_5\}$.
3. Any other matching leaves some edge free to add (for example $\{e_1, e_3\}$ can take $e_5$, and $\{e_3\}$ alone can take $e_1$). **Answer (d).**
4. 1 counts only the maximum matching $\{e_1, e_3, e_5\}$; 2 or 3 miss some of the two-edge maximal matchings.

### Check it by computer
```python
import itertools
E = [(i, i+1) for i in range(5)]
ok = lambda S: len({v for e in S for v in e}) == 2*len(S)
M = [S for r in range(6) for S in itertools.combinations(E, r) if ok(S)]
print(sum(1 for S in M if not any(ok(S + (e,)) for e in E if e not in S)))  # 4
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Matching (graph theory)](https://en.wikipedia.org/wiki/Matching_(graph_theory))

## B3 | mcq | Algorithms · sorting small keys | c
How fast can one sort $n$ integers, each a single decimal digit?
- $O(n\log n)$ but not $O(n\log\log n)$
- $O(n\log\log n)$ but not $O(n)$
- $O(n)$ but not $O(n/\log\log n)$
- $O(n/\log\log n)$
- None of the above

### Method 1: Shortcut, counting sort, and you must read the input
1. With only 10 possible keys, counting sort tallies how many 0s, 1s, …, 9s there are in one pass and writes them out: $O(n)$ time.
2. Any algorithm must at least look at all $n$ inputs (an unread entry could be anything), so $\Omega(n)$ time is needed and $O(n/\log\log n)$ is impossible.
3. **Answer (c).**
4. The $n\log n$ lower bound applies only to comparison sorting of arbitrary keys, so (a) and (b) are too slow as exact descriptions; (d) is below the reading cost.

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Counting sort](https://en.wikipedia.org/wiki/Counting_sort)

## B4 | mcq | Algorithms · bit complexity of computing n! | d
To compute $n!$ (with $n$ given in binary) we set prod $= 1$ and, for $i = 1$ to $n$, replace prod by prod $\times\, i$, then output prod. Multiplying a $k$-bit number by an $\ell$-bit number costs at least $\Omega(k + \ell)$ and at most $O(k\ell)$ bit operations. Then the number of bit operations used is
- $O(n)$
- $O(n\log n)$ but $\omega(n)$
- $O(n^2)$ but $\omega(n\log n)$
- $O(n^3)$ but $\omega(n^2)$
- None of the above

### Method 1: Shortcut, sizes of the partial products
1. Before step $i$, prod $= (i-1)!$, which has about $\log_2 (i-1)! \approx i\log_2 i$ bits, and $i$ has about $\log_2 i$ bits.
2. Lower bound: step $i$ costs at least on the order of $i\log i$, so the total is at least of order $\sum i\log i = \Theta(n^2\log n)$, which is $\omega(n^2)$.
3. Upper bound: step $i$ costs at most of order $i\log i\cdot\log i$, so the total is $O(n^2\log^2 n) \subseteq O(n^3)$.
4. Only the range in (d) is guaranteed by these bounds. **Answer (d).**
5. (a) to (c) are all below the $n^2\log n$ lower bound, so each is false.

### Check it by computer
```python
for n in [500, 1000, 2000]:
    low = high = 0; p = 1
    for i in range(1, n+1):
        k, l = p.bit_length(), i.bit_length(); low += k + l; high += k*l; p *= i
    print(n, round(low / n**2, 2), round(high / n**3, 3))  # first ratio grows, second shrinks
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)
- [Computational complexity of arithmetic](https://en.wikipedia.org/wiki/Computational_complexity_of_mathematical_operations)

## B5 | mcq | Algorithms · membership of three keys | e
An unsorted list holds $n$ integers. Given 3 distinct integers, we must decide whether all three appear in the list, using comparisons only. Let $c$ be the number of comparisons made by an algorithm that uses the fewest comparisons. Then
- $c = 3n$
- $c = 2n + 5$
- $c \ge 3n - 1$
- $c \le n$
- $c \le 2n + 3$

### Method 1: Shortcut, give an algorithm with $2n + 3$ comparisons
1. Sort the three targets: 3 comparisons give $x < y < z$.
2. Compare each list element $a$ with the middle target $y$. If $a = y$, $y$ is found; if $a < y$, one more comparison with $x$ decides whether $a = x$; if $a > y$, one comparison with $z$ decides whether $a = z$.
3. That is at most 2 comparisons per element, so at most $2n + 3$ in all. The best algorithm can only do as well or better, so $c \le 2n + 3$. **Answer (e).**
4. This algorithm already beats $3n$ and $3n - 1$, ruling out (a) and (c). (b) claims an exact count higher than our bound. (d) would allow only about one comparison per element, which cannot separate "equals $x$", "equals $y$", "equals $z$" and "none of them" for every element.

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Comparison sort](https://en.wikipedia.org/wiki/Comparison_sort)

## B6 | mcq | Graph theory · matchings and vertex covers | d
A graph $G$ has a matching $M$ and a vertex cover $C$ with $|M| = |C|$. Consider: (1) $M$ is a maximum matching; (2) $C$ is a minimum vertex cover; (3) $G$ is bipartite. Which is true?
- Only (1) is correct
- Only (2) is correct
- Only (3) is correct
- Only (1) and (2) are correct
- All three are correct

### Method 1: Shortcut, weak duality between matchings and covers
1. Every vertex cover must contain a different endpoint of each edge of any matching, so $|M'| \le |C'|$ for every matching $M'$ and cover $C'$.
2. Since $|M| = |C|$, no matching can beat $|C|$ (so $M$ is maximum) and no cover can be smaller than $|M|$ (so $C$ is minimum). (1) and (2) hold.
3. (3) need not hold: take a triangle $abc$ with extra edges $ad$ and $be$. Then $\{ad, be\}$ is a matching and $\{a, b\}$ is a vertex cover, both of size 2, yet the triangle makes $G$ non-bipartite. **Answer (d).**
4. König's theorem says equality always happens in bipartite graphs; this question is the converse, which is false.

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [König's theorem](https://en.wikipedia.org/wiki/K%C5%91nig%27s_theorem_(graph_theory))

## B7 | mcq | Theory of computation · reading a grammar | c
A grammar has non-terminals $P, Q, R$ (start symbol $P$), terminals $c, d$, and rules $P \to QR$, $Q \to c$, $Q \to RcR$, $R \to ddQ$. Which statement is FALSE?
- Every string produced has even length
- No string produced has a run of an odd number of consecutive $d$'s
- No string produced has four consecutive $d$'s
- No string produced has three consecutive $c$'s
- Every string produced has at least as many $d$'s as $c$'s

### Method 1: Shortcut, build a string with $dddd$
1. $R \to ddQ$ and $Q \to RcR$ give $R \to dd\,RcR \to dd\,ddQ\,c\,R$, so two $dd$ blocks can sit side by side.
2. Concretely: $P \to QR \to c\,R \to c\,ddQ \to c\,dd\,RcR \to c\,dd\,ddc\,c\,ddc = cddddccddc$, which has four consecutive $d$'s. So (c) is false. **Answer (c).**
3. The others are true. Lengths: $|Q|$ is always odd and $|R| = 2 + |Q|$ is odd, so $|P| = |Q| + |R|$ is even. $d$'s are only ever created in pairs followed by a $Q$, which starts with $c$ or another $dd$, so every run of $d$'s has even length. A new $c$ always comes with $d$'s around it, so $ccc$ cannot appear and $d$'s outnumber $c$'s.

### Check it by computer
```python
import re
def Q(k): return {'c'} | ({a + 'c' + b for a in R(k-1) for b in R(k-1)} if k else set())
def R(k): return {'dd' + q for q in Q(k)}
P = {q + r for q in Q(2) for r in R(2)}
print(min((s for s in P if 'dddd' in s), key=len))   # cddddccddc
print(all(len(s) % 2 == 0 and 'ccc' not in s and s.count('d') >= s.count('c') for s in P))
print(all(len(r) % 2 == 0 for s in P for r in re.findall('d+', s)))
```

### Sources
- [Lesson: Context-free grammars and PDAs](/lessons/context-free-grammars-pda)
- [Context-free grammar](https://en.wikipedia.org/wiki/Context-free_grammar)

## B8 | mcq | Theory of computation · regular expression identities | e
$r_1, r_2$ are regular expressions, and $\equiv$ means "describe the same language". Which of these are FALSE? (i) $(r_1r_2)^*r_1 \equiv r_1(r_2r_1)^*$; (ii) $(r_1^*r_2)^*r_1^* \equiv (r_1 + r_2)^*$; (iii) $(r_1^*r_2^*)^* \equiv (r_1 + r_2)^*$.
- Only (i) is false
- Only (ii) is false
- Only (iii) is false
- Both (i) and (iii) are false
- None of the above

### Method 1: Shortcut, all three are standard identities
1. (i) Both sides describe strings $r_1 r_2 r_1 r_2 \cdots r_1$: alternating blocks starting and ending with $r_1$. Shifting the brackets does not change the language, so (i) is true.
2. (ii) Any string over the blocks of $r_1$ and $r_2$ can be cut after each $r_2$ block: each piece is $r_1^*r_2$, and the tail is $r_1^*$. So the left side is all of $(r_1 + r_2)^*$, and (ii) is true.
3. (iii) $r_1^*r_2^*$ contains both $r_1$ and $r_2$ and lies inside $(r_1+r_2)^*$, so its star equals $(r_1+r_2)^*$. True.
4. None is false. **Answer (e).**

### Check it by computer
```python
import re, itertools
pairs = [('a', 'b'), ('ab', 'b'), ('a', 'ba'), ('aa', 'ab')]
for r1, r2 in pairs:
    L = lambda pat: {''.join(w) for n in range(9) for w in itertools.product('ab', repeat=n) if re.fullmatch(pat, ''.join(w))}
    s1, s2 = f'(?:{r1})', f'(?:{r2})'
    print(L(f'(?:{s1}{s2})*{s1}') == L(f'{s1}(?:{s2}{s1})*'),
          L(f'(?:{s1}*{s2})*{s1}*') == L(f'(?:{s1}|{s2})*'),
          L(f'(?:{s1}*{s2}*)*') == L(f'(?:{s1}|{s2})*'))
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Regular expression](https://en.wikipedia.org/wiki/Regular_expression)

## B9 | mcq | Number theory · divisibility facts | e
Let $n \ge 2$ be an integer. Which statement is FALSE?
- $n!$ divides the product of any $n$ consecutive integers
- $\sum_{i=0}^{n}\binom ni = 2^n$
- $\binom ni = \binom{n-1}{i} + \binom{n-1}{i-1}$ for $1 \le i \le n-1$
- If $n$ is an odd prime, then $n$ divides $2^{n-1} - 1$
- $n$ divides $\binom{2n}{n}$

### Method 1: Shortcut, test small $n$ on the suspicious one
1. Try (e) with $n = 3$: $\binom63 = 20$, and 3 does not divide 20 (nor does 4 divide $\binom84 = 70$). So (e) is false. **Answer (e).**
2. (a) is true: the product of $n$ consecutive integers $m(m+1)\cdots(m+n-1)$ equals $n!\binom{m+n-1}{n}$ when $m \ge 1$, it is 0 if the run contains 0, and a run of negatives reduces to the positive case up to sign.
3. (b) is the binomial theorem at $x = 1$; (c) is Pascal's rule; (d) is Fermat's little theorem with base 2.

### Check it by computer
```python
from math import comb
print([n for n in range(2, 12) if comb(2*n, n) % n])  # [3, 4, 5, 7, 8, 9, 10, 11]
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Fermat's little theorem](https://en.wikipedia.org/wiki/Fermat%27s_little_theorem)

## B10 | mcq | Complexity · shortest paths and P versus NP | a
(A1): "Given a directed graph with positive edge weights, vertices $s, t$ and an integer $k$, deciding whether there is an $s$–$t$ path of length at most $k$ is NP-complete." (A2): "P = NP." Which is true?
- A1 implies A2, and A2 implies A1
- A1 implies A2, and A2 does not imply A1
- A1 does not imply A2, and A2 implies A1
- A1 does not imply A2, and A2 does not imply A1
- None of the above

### Method 1: Shortcut, the problem is in P and is non-trivial
1. Dijkstra's algorithm solves this shortest-path question in polynomial time, so it is in P.
2. A1 ⇒ A2: if a problem in P is NP-complete, every NP problem reduces to it in polynomial time and so is in P. Hence P = NP.
3. A2 ⇒ A1: if P = NP, then every problem in P that has both a yes-instance and a no-instance is NP-complete, because a polynomial-time reduction can solve the original NP problem itself and output a fixed yes- or no-instance. The shortest-path question has both kinds of instance.
4. Both implications hold. **Answer (a).**

### Sources
- [Lesson: NP-completeness](/lessons/np-completeness)
- [P versus NP problem](https://en.wikipedia.org/wiki/P_versus_NP_problem)

## B11 | mcq | Algorithms · counting inversions badly | a
The function below takes an integer array `a` of size `N` (note that it never moves any element):

```c
int count(int a[], int N) {
    int i, j, count_FN = 0;
    for (i = 1; i < N; i++) {
        j = i - 1;
        while (a[j] > a[i]) { count_FN++; j--; }
    }
    return count_FN;
}
```

Let `count_IS` be the number of comparisons insertion sort makes on `a`. Which is true for some constant $c$?
- For all $N \ge c$ there is an array of size $N$ with `count_IS` $\ge N^2/c$ while `count_FN` $\le cN$
- For all $N \ge c$ there is an array of size $N$ with `count_FN` $\ge N^2/c$ while `count_IS` $\le cN$
- For all $N \ge c$ and all arrays of size $N$, `count_FN` $\le$ `count_IS` $\le c\,\times$ `count_FN`
- For all $N \ge c$ and all arrays of size $N$, `count_FN` $\ge N^2/c$
- None of the above

### Method 1: Shortcut, count_FN sees only the run just before each element
1. For each $i$, `count_FN` counts the unbroken run of larger elements immediately before position $i$. Each counted pair $(j, i)$ is an inversion, so `count_FN` $\le$ inversions $\le$ `count_IS`.
2. Build an array with many inversions but short runs: a small sentinel first, then the top half in increasing order, then the bottom half in increasing order, e.g. $0, \tfrac N2 + 1, \dots, N, 1, 2, \dots, \tfrac N2$ (one fewer element in the top half if needed).
3. There are about $N^2/4$ inversions, so `count_IS` is about $N^2/4$. But only the element 1 has a long run of larger elements before it (about $N/2$); every other element has a smaller neighbour just before it. So `count_FN` is about $N/2$. **Answer (a).**
4. (b) is impossible because `count_FN` $\le$ `count_IS` always; (c) fails on the array of step 2; (d) fails on a sorted array, where `count_FN` $= 0$.

### Check it by computer
```python
def fn(a):
    c = 0
    for i in range(1, len(a)):
        j = i - 1
        while j >= 0 and a[j] > a[i]: c += 1; j -= 1
    return c
def ins(a):
    a = a[:]; c = 0
    for i in range(1, len(a)):
        key, j = a[i], i - 1
        while j >= 0:
            c += 1
            if a[j] > key: a[j+1] = a[j]; j -= 1
            else: break
        a[j+1] = key
    return c
for N in [10, 100, 1000]:
    h = N // 2; a = ([0] + list(range(h+1, N)) + list(range(1, h+1)))[:N]
    print(N, ins(a), fn(a))  # about N^2/4 versus about N/2
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Insertion sort](https://en.wikipedia.org/wiki/Insertion_sort)

## B12 | mcq | Complexity · chordal graphs with an elimination ordering | d
An ordering $\sigma$ of the vertices of an undirected graph $G$ is a perfect ordering if, for every vertex $v$, the neighbours of $v$ that come before $v$ in $\sigma$ form a clique. SPECIAL-CLIQUE: given $G$, an integer $k$ and a perfect ordering, does $G$ have a clique of size at least $k$? SPECIAL-COLOURING: given $G$, $k$ and a perfect ordering, can $G$ be properly coloured with at most $k$ colours? Assuming P $\ne$ NP, which is true?
- Both problems are undecidable
- Only SPECIAL-CLIQUE is in P
- Only SPECIAL-COLOURING is in P
- Both problems are in P
- Neither is in P, but both are decidable

### Method 1: Shortcut, these are chordal graphs, and the ordering does the work
1. Every clique $K$ has a last vertex $v$ in $\sigma$; the rest of $K$ are earlier neighbours of $v$. So the largest clique has size $\max_v (1 + \#\{\text{earlier neighbours of } v\})$, computable in polynomial time.
2. Colour greedily in the order $\sigma$: each $v$'s earlier neighbours form a clique, so they use distinct colours, and $v$ needs at most (largest clique) colours in total. No colouring can use fewer colours than the largest clique, so greedy is optimal and the colouring question is answered in polynomial time.
3. **Answer (d).**
4. Both problems are clearly decidable (brute force works), so (a) is wrong; (b), (c) and (e) each deny one of the polynomial algorithms above. P $\ne$ NP does not matter, since general clique and colouring are not what is being asked.

### Sources
- [Lesson: NP-completeness](/lessons/np-completeness)
- [Chordal graph](https://en.wikipedia.org/wiki/Chordal_graph)

## B13 | mcq | Optimisation · shortest paths as a linear program | a
A directed graph has positive edge weights $c_e$ and at least one path from $s$ to $t$. Fill the blanks so that the optimal value of the LP is the shortest $s$–$t$ distance: (blank 1)imise $X_t$ subject to $X_s = 0$ and $X_w - X_v$ (blank 2) $c_e$ for every edge $e = (v, w)$.
- blank 1: max, blank 2: $\le$
- blank 1: max, blank 2: $\ge$
- blank 1: min, blank 2: $\le$
- blank 1: min, blank 2: $\ge$
- blank 1: min, blank 2: $=$

### Method 1: Shortcut, potentials can only stretch as far as the shortest path allows
1. With $X_w - X_v \le c_e$, adding the constraints along any $s$–$t$ path gives $X_t - X_s \le$ (path length). So $X_t \le d(s,t)$ for every feasible point.
2. Setting $X_v = d(s, v)$ (the true distances, with large values for unreachable vertices) satisfies every constraint and gives $X_t = d(s,t)$, so the maximum is exactly $d(s,t)$. **Answer (a).**
3. With min and $\le$, $X_t$ can go to $-\infty$; with $\ge$ the max is unbounded and the min is not the distance in general; "$=$" usually has no feasible point.

### Sources
- [Lesson: MST and shortest paths](/lessons/mst-and-shortest-paths)
- [Shortest path problem: linear programming formulation](https://en.wikipedia.org/wiki/Shortest_path_problem#Linear_programming_formulation)

## B14 | mcq | Linear algebra · rank of an incidence matrix | d
$G$ is a directed graph without self-loops or parallel edges, with $n \ge 2$ vertices and $m$ edges. Its $n \times m$ incidence matrix $M$ has entry $-1$ in row $v$, column $e$ if $e$ leaves $v$, $+1$ if $e$ enters $v$, and 0 otherwise. Every vertex is reachable from one special source vertex. What is the rank of $M$?
- $m - 1$
- $m - n + 1$
- $\lceil m/2 \rceil$
- $n - 1$
- $\lceil n/2 \rceil$

### Method 1: Shortcut, rank $= n -$ number of connected pieces
1. Each column has one $+1$ and one $-1$, so the rows add up to the zero vector: rank $\le n - 1$.
2. Reachability from the source means the underlying undirected graph is connected, so it has a spanning tree with $n - 1$ edges. The columns of a tree's edges are independent (peel off a leaf: its row has a single non-zero entry in the tree columns).
3. So rank $= n - 1$. **Answer (d).**
4. The rank cannot depend on $m$ beyond $n - 1$ once the graph is connected, so (a), (b) and (c) fail; $\lceil n/2 \rceil$ is too small.

### Check it by computer
```python
import numpy as np, random
n = 7; edges = [(random.randrange(i), i) for i in range(1, n)] + [(3, 1), (6, 2), (5, 0)]
M = np.zeros((n, len(edges)))
for k, (v, w) in enumerate(edges): M[v, k] = -1; M[w, k] = 1
print(np.linalg.matrix_rank(M))  # 6 = n - 1
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Incidence matrix](https://en.wikipedia.org/wiki/Incidence_matrix)

## B15 | mcq | Linear algebra · polynomials with a double root | d
Let $d \ge 4$ and $\alpha \in \mathbb R$, and let $S$ be the set of $(a_0, \dots, a_d) \in \mathbb R^{d+1}$ with $\sum_{i=0}^d a_i\alpha^i = 0$ and $\sum_{i=0}^d i\,a_i\alpha^{i-1} = 0$. Then
- $S$ is finite or infinite depending on $\alpha$
- $S$ is a 2-dimensional subspace of $\mathbb R^{d+1}$
- $S$ is a $d$-dimensional subspace of $\mathbb R^{d+1}$
- $S$ is a $(d-1)$-dimensional subspace of $\mathbb R^{d+1}$
- For every $(a_0, \dots, a_d) \in S$, the function $x \mapsto \sum a_i x^i$ has a local optimum at $\alpha$

### Method 1: Shortcut, two independent linear conditions
1. With $p(x) = \sum a_i x^i$, the conditions are $p(\alpha) = 0$ and $p'(\alpha) = 0$: two linear equations in $(a_0, \dots, a_d)$, so $S$ is a subspace.
2. The coefficient rows are $(1, \alpha, \alpha^2, \dots)$ and $(0, 1, 2\alpha, \dots)$, which are never proportional (look at the first two entries). So the rank is 2 and $\dim S = (d+1) - 2 = d - 1$. **Answer (d).**
3. A subspace is never finite unless it is $\{0\}$, so (a) fails; (b) and (c) have the wrong dimension. (e) fails: $p(x) = (x - \alpha)^3$ lies in $S$ but has an inflection, not an optimum, at $\alpha$.

### Check it by computer
```python
import sympy as sp
d = 5; a = sp.symbols('a0:%d' % (d+1)); al = sp.Rational(3, 2); x = sp.symbols('x')
p = sum(a[i]*x**i for i in range(d+1))
A = sp.Matrix([[sp.diff(e, ai) for ai in a] for e in (p.subs(x, al), sp.diff(p, x).subs(x, al))])
print(d + 1 - A.rank())  # d - 1 = 4
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Multiplicity of a root](https://en.wikipedia.org/wiki/Multiplicity_(mathematics))

## C1 | mcq | Probability · a softmax distribution | d
A random variable $X$ takes values $1, 2, 3, 4, 5$ with $P(X = k) = \dfrac{e^{kn}}{e^{n} + e^{2n} + e^{3n} + e^{4n} + e^{5n}}$, where $n \ge 0$. What happens to $E[X]$ as $n \to \infty$?
- It increases to infinity
- It equals 3 for every $n \ge 0$
- It converges to 1
- It converges to 5
- It converges to 0

### Method 1: Shortcut, the largest exponent takes over
1. Divide top and bottom by $e^{5n}$: $P(X = k) = \dfrac{e^{-(5-k)n}}{e^{-4n} + e^{-3n} + e^{-2n} + e^{-n} + 1}$.
2. As $n \to \infty$, this tends to 1 for $k = 5$ and to 0 for $k < 5$, so $E[X] \to 5$. **Answer (d).**
3. $E[X] = 3$ only at $n = 0$ (uniform); $X \le 5$ always, so it cannot go to infinity; 1 and 0 are the wrong end.

### Check it by computer
```python
import numpy as np
for n in [0, 1, 5, 20]:
    w = np.exp(n * np.arange(1, 6)); print(n, (np.arange(1, 6) * w).sum() / w.sum())
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Softmax function](https://en.wikipedia.org/wiki/Softmax_function)

## C2 | mcq | Probability · runs in coin tosses | c
A fair coin is tossed 5 times. Amar wins if at least three heads in a row appear, Akbar wins if at least three tails in a row appear, and Anthony wins if neither of them wins. What is the probability that Anthony wins?
- $9/16$
- $1/3$
- $1/2$
- $5/8$
- $7/12$

### Method 1: Shortcut, count sequences with a run of 3 heads
1. Amar and Akbar cannot both win: three heads and three tails in a row need at least 6 tosses.
2. Sequences of length 5 with HHH somewhere: HHH starting at toss 1 gives $2^2 = 4$; starting at toss 2 (toss 1 is T) gives 2; starting at toss 3 (toss 2 is T) gives 2. Total 8, so $P(\text{Amar}) = \tfrac{8}{32} = \tfrac14$.
3. By symmetry $P(\text{Akbar}) = \tfrac14$, so $P(\text{Anthony}) = 1 - \tfrac12 = \tfrac12$. **Answer (c).**
4. Counting overlapping runs twice gives too big a share for Amar and Akbar, which is where answers like $\tfrac13$ come from.

### Check it by computer
```python
import itertools
print(sum(1 for t in itertools.product('HT', repeat=5) if 'HHH' not in ''.join(t) and 'TTT' not in ''.join(t)) / 32)  # 0.5
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Bernoulli trial](https://en.wikipedia.org/wiki/Bernoulli_trial)

## C3 | mcq | Signals and systems · cascades of LTI systems | c
$T_1$ and $T_2$ are linear time-invariant systems with impulse responses $h_1(n)$ and $h_2(n)$. Cascade $C_1$ feeds the input through $T_1$ and then $T_2$; cascade $C_2$ uses $T_2$ first and then $T_1$ (the paper shows the two block diagrams). Statements: (1) $C_1$ and $C_2$ are always LTI; (2) $C_1$ and $C_2$ have the same impulse response; (3) $C_1$ and $C_2$ are LTI only when $h_1$ and $h_2$ are causal. Which is true?
- Only statement 1 is correct
- Only statement 3 is correct
- Both statements 1 and 2 are correct
- Both statements 2 and 3 are correct
- None of the above

### Method 1: Shortcut, a cascade is a convolution, and convolution commutes
1. Composing two linear, time-invariant maps gives a linear, time-invariant map, so (1) holds, with no need for causality; (3) is false.
2. The impulse response of $C_1$ is $h_1 * h_2$ and that of $C_2$ is $h_2 * h_1$. Convolution is commutative, so they are equal: (2) holds. **Answer (c).**
3. Causality matters for real-time implementation, not for being LTI, which is why options with (3) fail.

### Check it by computer
```python
import numpy as np
h1, h2 = np.array([1, -2, 0.5]), np.array([0.3, 1, 4, -1])
print(np.allclose(np.convolve(h1, h2), np.convolve(h2, h1)))  # True
```

### Sources
- [Lesson: Fourier series and transforms](/lessons/fourier-series-and-transforms)
- [Linear time-invariant system](https://en.wikipedia.org/wiki/Linear_time-invariant_system)

## C4 | mcq | Optimisation · maximum of a convex function on a triangle | e
Find the maximum of $x^2 + (1 - y)^2$ over all $x, y$ with $0 \le x \le y \le 1$.
- 0
- 2
- $1/2$
- $1/4$
- 1

### Method 1: Shortcut, a convex function peaks at a corner
1. The region is the triangle with corners $(0,0)$, $(0,1)$ and $(1,1)$, and the function is convex, so its maximum is at a corner.
2. Values: $(0,0) \mapsto 1$, $(0,1) \mapsto 0$, $(1,1) \mapsto 1$. The maximum is 1. **Answer (e).**
3. 2 would need $x = 1$ and $y = 0$ together, which breaks $x \le y$; 0 is the minimum, not the maximum.

### Check it by computer
```python
import numpy as np
g = np.linspace(0, 1, 501); X, Y = np.meshgrid(g, g)
print((X**2 + (1-Y)**2)[X <= Y].max())  # 1.0
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Convex function](https://en.wikipedia.org/wiki/Convex_function)

## C5 | mcq | Geometry · Minkowski sum of a square and a disc | a
$Q$ is the unit square with corners $(0,0), (0,1), (1,0), (1,1)$, and $B$ is the disc of radius 1 centred at the origin. What is the area of $Q + B = \{v + w : v \in Q,\ w \in B\}$?
- $5 + \pi$
- $4 + \pi$
- $3 + \pi$
- $2 + \pi$
- $1 + \pi$

### Method 1: Shortcut, square plus four strips plus four quarter discs
1. $Q + B$ is the set of points within distance 1 of the square: a rounded square.
2. It is made of the square (area 1), a $1 \times 1$ strip on each of the 4 sides (area 4), and a quarter disc of radius 1 at each of the 4 corners (together area $\pi$).
3. Total area $1 + 4 + \pi = 5 + \pi$. **Answer (a).**
4. Forgetting the square itself gives $4 + \pi$; forgetting the strips gives $1 + \pi$.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(1); P = rng.uniform(-1, 2, (2_000_000, 2))
d = np.hypot(np.maximum(0, np.maximum(-P[:, 0], P[:, 0]-1)), np.maximum(0, np.maximum(-P[:, 1], P[:, 1]-1)))
print(9 * (d <= 1).mean(), 5 + np.pi)  # both about 8.14
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Minkowski addition](https://en.wikipedia.org/wiki/Minkowski_addition)

## C6 | mcq | Calculus · local maxima of a quintic | d | note="The premise is impossible, so every option (a) to (d) is vacuously implied; TIFR's paper ticks (d), and that is kept as the answer."
$f : \mathbb R \to \mathbb R$ is a polynomial of degree 5. If $f$ has at least four local maxima (a local maximum is a point where $f$ is largest in some small neighbourhood), which statement is necessarily true?
- $f(x) > 0$ for every real $x$
- $f(50) < 0$
- The seventh derivative of $f$ is negative for some $x \in [0, 100]$
- $f$ has exactly 4 local maxima
- None of the above

### Method 1: Shortcut, count turning points
1. $f'$ has degree 4, so it has at most 4 real roots, and every local maximum of $f$ is a root of $f'$.
2. Between two local maxima there must be a local minimum, which is another root of $f'$. Four maxima would need at least 3 minima, so at least 7 roots of $f'$, which is impossible. So no degree-5 polynomial has four local maxima.
3. A statement of the form "if (impossible condition) then $P$" is true for every $P$. TIFR's key marks the option that restates the condition: $f$ has exactly 4 local maxima. **Answer (d).**
4. Strictly, (a), (b) and (c) are also vacuously implied, so the question is flawed; (d) is the option the paper ticks, perhaps because it follows from the premise in the most direct way.

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Vacuous truth](https://en.wikipedia.org/wiki/Vacuous_truth)

## C7 | mcq | Probability · finishing a best-of-seven match | c
Players A and B are equally skilled; the first to win 4 rounds wins the match, and rounds are independent fair contests. After 3 rounds A has won 2 and B has won 1. What is the conditional probability that A wins the match?
- $5/8$
- $2/3$
- $11/16$
- $5/7$
- None of the above

### Method 1: Shortcut, imagine all four remaining rounds are played
1. A needs 2 more wins before B gets 3 more. Pretend all 4 remaining rounds are played; A wins the match exactly when A wins at least 2 of these 4.
2. $P = 1 - P(0 \text{ wins}) - P(1 \text{ win}) = 1 - \tfrac{1}{16} - \tfrac{4}{16} = \tfrac{11}{16}$. **Answer (c).**
3. $\tfrac23$ and $\tfrac57$ come from ratios of rounds won so far, which ignore how the remaining rounds play out.

### Check it by computer
```python
from fractions import Fraction as F
from functools import lru_cache
@lru_cache(None)
def win(a, b):
    if a == 4: return F(1)
    if b == 4: return F(0)
    return (win(a+1, b) + win(a, b+1)) / 2
print(win(2, 1))  # 11/16
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Problem of points](https://en.wikipedia.org/wiki/Problem_of_points)

## C8 | mcq | Linear algebra · consistency condition | a
Real numbers $a, b, c$ are such that the system $x + 2y + 3z = a$, $8x + 10y + 12z = b$, $7x + 8y + 9z = c - 1$ has a solution. With $A = \begin{pmatrix} a & 1 & c \\ b & 1 & 0 \\ -1 & 0 & 1 \end{pmatrix}$, what is $\det A$?
- 1
- 2
- 3
- 4
- 5

### Method 1: Shortcut, spot the dependent rows
1. The second left-hand side minus the first is $7x + 8y + 9z$, the third left-hand side. So a solution exists only if $b - a = c - 1$, i.e. $a - b + c = 1$.
2. Expanding $\det A$ along the first row: $a(1\cdot1 - 0) - 1(b\cdot1 - 0) + c(0 - (-1)) = a - b + c$.
3. So $\det A = 1$. **Answer (a).**
4. The other values would need $a - b + c \ne 1$, which makes the system inconsistent.

### Check it by computer
```python
import sympy as sp
a, b, c = sp.symbols('a b c')
print(sp.Matrix([[a, 1, c], [b, 1, 0], [-1, 0, 1]]).det())  # a - b + c, which consistency forces to be 1
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Rouché–Capelli theorem](https://en.wikipedia.org/wiki/Rouch%C3%A9%E2%80%93Capelli_theorem)

## C9 | mcq | Probability · distance of a random point in a disc | b
A dart lands uniformly at random on a disc of radius 1. What is the probability density $f(x)$ of its distance from the centre?
- $f(x) = 1$ for $0 \le x \le 1$, 0 otherwise
- $f(x) = 2x$ for $0 \le x \le 1$, 0 otherwise
- $f(x) = 3x^2$ for $0 \le x \le 1$, 0 otherwise
- $f(x) = 4x^3$ for $0 \le x \le 1$, 0 otherwise
- None of the above

### Method 1: Shortcut, area of a smaller disc
1. $P(\text{distance} \le x) = \dfrac{\pi x^2}{\pi} = x^2$ for $0 \le x \le 1$.
2. Differentiate: $f(x) = 2x$ on $[0,1]$. **Answer (b).**
3. The uniform density (a) ignores that outer rings have more area; $3x^2$ is the answer for a ball in 3D, and $4x^3$ for 4D.

### Check it by computer
```python
import numpy as np
p = np.random.default_rng(0).uniform(-1, 1, (1_000_000, 2)); r = np.hypot(*p.T); r = r[r <= 1]
print((r <= 0.5).mean(), 0.25)  # CDF x^2 at x = 0.5
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Probability density function](https://en.wikipedia.org/wiki/Probability_density_function)

## C10 | mcq | Linear algebra · orthogonal projection | a
Among all vectors of the form $a(1, 1, 1) + b(0, 1, -1)$ with real $a, b$, which is closest in Euclidean distance to $(-1, 1, 1)$?
- $\tfrac13(1, 1, 1)$
- $\tfrac12(0, 1, -1)$
- $\tfrac13(1, 1, 1) + \tfrac12(0, 1, -1)$
- $-\tfrac13(1, 1, 1) + \tfrac12(0, 1, -1)$
- None of the above

### Method 1: Shortcut, the spanning vectors are orthogonal
1. $(1,1,1)\cdot(0,1,-1) = 0$, so the closest point is the sum of the separate projections.
2. $a = \dfrac{(-1,1,1)\cdot(1,1,1)}{3} = \dfrac13$ and $b = \dfrac{(-1,1,1)\cdot(0,1,-1)}{2} = 0$.
3. The closest vector is $\tfrac13(1,1,1)$. **Answer (a).**
4. Every option with a non-zero multiple of $(0, 1, -1)$ moves away from the target, since the target has no component in that direction.

### Check it by computer
```python
import numpy as np
A = np.array([[1, 0], [1, 1], [1, -1]]); t = np.array([-1, 1, 1])
print(np.linalg.lstsq(A, t, rcond=None)[0])  # [1/3, 0]
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Projection (linear algebra)](https://en.wikipedia.org/wiki/Projection_(linear_algebra))

## C11 | mcq | Probability · simple random walk | a
A person on a straight lane moves 1 unit forwards or backwards, each with probability $\tfrac12$, at every second. What is the expected square of the distance from the start after 100 seconds? (The paper hints that the position is a sum of i.i.d. steps.)
- 100
- $\dfrac{\sqrt{300}}{4}$
- 40
- 200
- $20\pi$

### Method 1: Shortcut, variances add
1. The position is $S = X_1 + \dots + X_{100}$ with independent $X_i = \pm1$, so $E[X_i] = 0$ and $E[X_i^2] = 1$.
2. $E[S^2] = \sum E[X_i^2] + \sum_{i \ne j} E[X_i]E[X_j] = 100 + 0$. **Answer (a).**
3. The typical distance is about $\sqrt{100} = 10$, but the question asks for the mean square, not the mean distance; 200 double-counts.

### Check it by computer
```python
import numpy as np
S = np.random.default_rng(0).choice([-1, 1], (200000, 100)).sum(1)
print((S**2).mean())  # about 100
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Random walk](https://en.wikipedia.org/wiki/Random_walk)

## C12 | mcq | Linear algebra · permutation matrices | e
An $n \times n$ matrix $P$ is a permutation matrix if every row and every column contains exactly one 1 and $n - 1$ zeros. Statements: (1) $\det P$ is $+1$ or $-1$; (2) every eigenvalue $\lambda$ of $P$ has $|\lambda| = 1$; (3) $P^T = P^{-1}$. Which is true?
- Only statement 1 is correct
- Only statements 1 and 2 are correct
- Only statements 1 and 3 are correct
- Only statements 2 and 3 are correct
- All of statements 1, 2 and 3 are correct

### Method 1: Shortcut, a permutation matrix is orthogonal and has finite order
1. The columns of $P$ are the standard basis vectors in some order, so they are orthonormal: $P^TP = I$, giving (3).
2. Then $\det(P)^2 = 1$, so $\det P = \pm1$ (it is the sign of the permutation), giving (1).
3. Some power $P^k = I$ (with $k$ the order of the permutation), so every eigenvalue satisfies $\lambda^k = 1$ and $|\lambda| = 1$, giving (2). **Answer (e).**

### Check it by computer
```python
import numpy as np, itertools
ok = True
for perm in itertools.permutations(range(4)):
    P = np.eye(4)[list(perm)]
    ok &= np.isclose(abs(np.linalg.det(P)), 1) and np.allclose(abs(np.linalg.eigvals(P)), 1) and np.allclose(P.T, np.linalg.inv(P))
print(ok)  # True
```

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Permutation matrix](https://en.wikipedia.org/wiki/Permutation_matrix)

## C13 | mcq | Calculus · minimum on an interval | e
Find the minimum value of $\sin(\pi x) - \sqrt2\,\pi x^2$ for $x \in [0, 1]$.
- $\dfrac{1}{\sqrt2}\left(1 - \dfrac\pi8\right)$
- 0
- $1 - \dfrac{\pi}{2\sqrt2}$
- $-\dfrac{1}{\sqrt2}\left(1 + \dfrac{9\pi}{8}\right)$
- $-\sqrt2\,\pi$

### Method 1: Shortcut, the function is concave, so check the ends
1. $g(x) = \sin(\pi x) - \sqrt2\pi x^2$ has $g''(x) = -\pi^2\sin(\pi x) - 2\sqrt2\pi < 0$ on $[0,1]$, so $g$ is concave and its minimum is at an endpoint.
2. $g(0) = 0$ and $g(1) = 0 - \sqrt2\pi$. The minimum is $-\sqrt2\pi \approx -4.44$. **Answer (e).**
3. Option (a) is $g(\tfrac14)$ and (c) is $g(\tfrac12)$, interior values that are larger; (b) is $g(0)$; (d), about $-3.21$, looks like a sign slip in $g(\tfrac34) = \tfrac{1}{\sqrt2}\left(1 - \tfrac{9\pi}{8}\right)$ and is still above $-\sqrt2\pi$.

### Check it by computer
```python
import numpy as np
x = np.linspace(0, 1, 100001); g = np.sin(np.pi*x) - np.sqrt(2)*np.pi*x**2
print(g.min(), -np.sqrt(2)*np.pi)  # both -4.4429
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Concave function](https://en.wikipedia.org/wiki/Concave_function)

## C14 | mcq | Probability · increasing order of three draws | d
A bag holds 10 balls numbered 1 to 10. Three balls are drawn one after another without replacement, giving numbers $n_1, n_2, n_3$. What is the probability that $n_1 < n_2 < n_3$?
- $1/3$
- $1/12$
- $1/4$
- $1/6$
- None of the above

### Method 1: Shortcut, all orders of the same three numbers are equally likely
1. Whatever three numbers are drawn, each of their $3! = 6$ orders is equally likely.
2. Exactly one order is increasing, so $P = \tfrac16$. **Answer (d).**
3. $\tfrac13$ is the chance that a particular one of the three is the largest; $\tfrac14$ and $\tfrac1{12}$ match no natural count here.

### Check it by computer
```python
import itertools
print(sum(1 for p in itertools.permutations(range(10), 3) if p[0] < p[1] < p[2]) / 720)  # 0.1667
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Permutation](https://en.wikipedia.org/wiki/Permutation)

## C15 | mcq | Series · comparing a sum with an integral | b
For $m \ge 5$ let $D(m) = \displaystyle\sum_{n=1}^{m-1}\frac{1}{(1+n)^2} - \int_{1}^{m}\frac{dx}{(1+x)^2}$. Which statement is true?
- $D(m)$ is positive for infinitely many $m \ge 5$ and negative for infinitely many $m \ge 5$
- $D(m)$ is positive for all $m \ge 5$ and increases with $m$
- $D(m)$ is negative for finitely many $m \ge 5$ and positive for infinitely many $m$
- $D(m)$ is positive for all $m \ge 5$ and decreases as $m$ increases
- $D(m)$ is negative for all $m \ge 5$

### Method 1: Shortcut, pair each term with one unit of the integral
1. Split the integral into pieces $\int_n^{n+1}$ for $n = 1, \dots, m-1$. Then $D(m) = \sum_{n=1}^{m-1}\left(\dfrac{1}{(1+n)^2} - \int_n^{n+1}\dfrac{dx}{(1+x)^2}\right)$.
2. Since $\tfrac{1}{(1+x)^2}$ decreases, its value at the left end $x = n$ exceeds its average over $[n, n+1]$, so every bracket is positive.
3. So $D(m) > 0$, and going from $m$ to $m+1$ adds one more positive bracket, so $D$ increases. **Answer (b).**
4. Every bracket is positive, which rules out (a), (c) and (e); (d) contradicts step 3.

### Check it by computer
```python
for m in [5, 6, 10, 100, 1000]:
    print(m, sum(1/(1+n)**2 for n in range(1, m)) - (0.5 - 1/(m+1)))  # positive and increasing
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Integral test for convergence](https://en.wikipedia.org/wiki/Integral_test_for_convergence)
