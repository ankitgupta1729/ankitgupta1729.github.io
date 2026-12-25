---
id: tifr-2026-cs
exam: tifr
year: 2026
subject: Computer Science and LIDS
title: TIFR GS 2026, Computer Science and LIDS
paper: https://www.tifr.res.in/academics/docs/past_QP/GS2026_QP_CS_LIDS.pdf
key: The official paper marks the correct choices; every answer here agrees with it (see the note on A10).
marking: 45 multiple-choice questions with five options each, in three parts of 15. Part A is common, Part B is Computer Science and Part C is Learning, Information and Data Sciences. The score here counts one mark per correct answer; see the official instructions for the exam's own marks.
notes: Questions are restated in our own words; open the official paper for the exact wording and figures.
---

## A1 | mcq | Discrete mathematics · sets | a
$(A_1, B_1)$ and $(A_2, B_2)$ are two partitions of a set $S$: for each $i$, $A_i$ and $B_i$ are disjoint and $A_i \cup B_i = S$. Which statement must be true?
- $(A_1 \cup A_2) \cap (B_1 \cap B_2) = \emptyset$
- $(A_1 \cup A_2) \cap (B_1 \cup B_2) = \emptyset$
- $(A_1 \cap A_2) \cup (B_1 \cap B_2) = S$
- $(A_1 \cap A_2) \cup (B_1 \cap B_2) = \emptyset$
- None of these

### Method 1: Shortcut, follow one element
1. Take any $x \in B_1 \cap B_2$. Being in $B_1$, it is not in $A_1$; being in $B_2$, it is not in $A_2$.
2. So $x \notin A_1 \cup A_2$. No element is in both sets, so their intersection is empty. **Answer (a).**

### Method 2: Kill the others with one example
1. Let $S = \{1, 2\}$, $A_1 = \{1\}, B_1 = \{2\}$, $A_2 = \{2\}, B_2 = \{1\}$.
2. Then $A_1 \cup A_2 = S$ and $B_1 \cup B_2 = S$, so (b) fails; $A_1 \cap A_2 = B_1 \cap B_2 = \emptyset$, so (c) fails.
3. With $A_1 = A_2 = S$ (and $B$'s empty), the union in (d) is $S$, so (d) fails.

### Sources
- [MIT OCW 6.042J: Mathematics for Computer Science](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/)
- [Partition of a set](https://en.wikipedia.org/wiki/Partition_of_a_set)

## A2 | mcq | Discrete mathematics · functions | e
For $f : S \to S$ write $f(X) = \{f(x) : x \in X\}$ and $f^{-1}(Y) = \{y : f(y) \in Y\}$. Which holds for **every** $f$ and all subsets?
- $f(A \cap B) = f(A) \cap f(B)$
- $f^{-1}(f(A)) = A$
- $f(A \setminus B) = f(A) \setminus f(B)$
- If $f$ is onto, then $f(S \setminus A) = S \setminus f(A)$
- $f(f^{-1}(B)) = B \cap f(S)$

### Method 1: Shortcut, a constant function breaks (a) to (d)
1. Let $S = \{1, 2\}$ and $f(1) = f(2) = 1$. With $A = \{1\}, B = \{2\}$: $f(A \cap B) = \emptyset$ but $f(A) \cap f(B) = \{1\}$. (a) fails; also $f(A \setminus B) = \{1\} \ne \emptyset$, so (c) fails.
2. $f^{-1}(f(\{1\})) = \{1, 2\} \ne \{1\}$, so (b) fails.
3. For (d), take $S = \mathbb{N}$ and $f(n) = \lfloor n/2 \rfloor$, which is onto but not one-to-one. With $A = \{0\}$: $f(S \setminus A)$ still contains $0$ (from $n = 1$), but $S \setminus f(A)$ does not. (d) fails.
4. (e) is always true: $y \in f(f^{-1}(B))$ means $y = f(x)$ with $f(x) \in B$, i.e. $y \in B$ and $y$ is a value of $f$. **Answer (e).**

### Sources
- [Image and preimage of sets](https://en.wikipedia.org/wiki/Image_(mathematics))

## A3 | mcq | Combinatorics · inclusion–exclusion | d
How many functions from $\{1,2,3,4,5\}$ onto $\{1,2,3,4\}$ are there?
- $4^5$
- $4!$
- $4^5 - 3^5 + 2^5 - 1^5$
- $4^5 - 4\cdot 3^5 + 6 \cdot 2^5 - 4 \cdot 1^5$
- $5!/4!$

### Method 1: Shortcut, inclusion–exclusion
1. All functions: $4^5$. Remove those missing some value: missing a chosen value, $3^5$, and there are $\binom41 = 4$ choices.
2. Add back those missing two values ($\binom42 = 6$ ways, $2^5$ each), subtract those missing three ($\binom43 = 4$, $1^5$ each).
3. $4^5 - 4\cdot3^5 + 6\cdot2^5 - 4 = 240$. **Answer (d).**

### Method 2: Direct count
1. Onto from 5 elements to 4 means exactly one value is hit twice: choose the pair of inputs sharing a value, $\binom52 = 10$, then assign the 4 groups to 4 values, $4! = 24$.
2. $10 \times 24 = 240$, the same number.

### Check it by computer
```python
import itertools
print(sum(len(set(f)) == 4 for f in itertools.product(range(4), repeat=5)))  # 240
```

### Sources
- [Inclusion–exclusion principle](https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle)
- [Stirling numbers of the second kind (surjections)](https://en.wikipedia.org/wiki/Stirling_numbers_of_the_second_kind)

## A4 | mcq | Number theory · counting | e
In FizzBuzz, multiples of 3 become "Fizz", of 5 "Buzz", of 15 "FizzBuzz"; the numbers that remain are 1, 2, 4, 7, 8, 11, … (so the 8th number that appears is 14). What is the 100th number that appears?
- 151
- 173
- 178
- 179
- 187

### Method 1: Shortcut, count per block of 15
1. In each block of 15 consecutive integers, exactly $15 - 5 - 3 + 1 = 8$ are divisible by neither 3 nor 5.
2. $100 = 12 \times 8 + 4$, so after $12 \times 15 = 180$ we have 96 numbers.
3. The next ones are 181, 182, 184, 187. The 100th is **187. Answer (e).**

### Check it by computer
```python
print([n for n in range(1, 400) if n % 3 and n % 5][99])  # 187
```

### Sources
- [Inclusion–exclusion principle](https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle)

## A5 | mcq | Combinatorics · ranking permutations | d
All distinct arrangements of the letters of "banana" are listed alphabetically (first aaabnn, last nnbaaa). What is the 42nd?
- bannaa
- bnaaan
- bnaana
- naaanb
- nabaan

### Method 1: Shortcut, count by first letter
1. There are $\frac{6!}{3!\,2!} = 60$ arrangements.
2. Starting with **a**: the rest is aabnn, $\frac{5!}{2!\,2!} = 30$. Starting with **b**: the rest aaann, $\frac{5!}{3!\,2!} = 10$. That covers positions 1 to 40.
3. Starting with **n**, the rest is aaabn. Alphabetically the first is n·aaabn (41st), the second is n·aaanb (42nd). **Answer (d): naaanb.**

### Check it by computer
```python
import itertools
print("".join(sorted(set(itertools.permutations("banana")))[41]))  # naaanb
```

### Sources
- [Permutations of multisets](https://en.wikipedia.org/wiki/Permutation#Permutations_of_multisets)

## A6 | mcq | Geometry · surface area of a sphere | c
On the unit sphere, $A(a,b)$ is the area of the band $a \le z \le b$. For $t \in (0,1)$ let $f_t(a) = A(a, a+t)$ on $[0, 1-t]$. Which is true? (i) some $f_t$ is strictly increasing; (ii) some $f_t$ is strictly decreasing; (iii) some $f_t$ is constant.
- (i) only
- (ii) only
- (iii) only
- (i), (ii) and (iii)
- None of them

### Method 1: Shortcut, Archimedes' hat-box theorem
1. The area of a slice of a unit sphere between two parallel planes depends only on the distance between them: $A(a, b) = 2\pi(b - a)$.
2. So $f_t(a) = 2\pi t$ for every $a$: every $f_t$ is constant, and none is strictly increasing or decreasing. **Answer (c).**

### Method 2: Calculus
1. The surface area element of the sphere at height $z$ is $2\pi r(z)\,ds$ with $r = \sqrt{1-z^2}$ and $ds = dz/\sqrt{1-z^2}$.
2. These cancel: $dA = 2\pi\,dz$, so $A(a, a+t) = 2\pi t$.

### Sources
- [Archimedes' hat-box theorem](https://en.wikipedia.org/wiki/Archimedes%27_hat-box_theorem)
- [MIT OCW 18.02: Multivariable Calculus](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/)

## A7 | mcq | Probability · expectation | b
A point $P$ in $[0,1]$ has density proportional to its distance from the nearer endpoint. What is the expected distance of $P$ from the nearer endpoint?
- 1/2
- 1/3
- 1/4
- 1/5
- 1/6

### Method 1: Shortcut, fold the interval
1. By symmetry, look at $D = $ distance to the nearer end, which lies in $[0, \tfrac12]$.
2. The density of $D$ is proportional to $d$ on $[0,\tfrac12]$: $g(d) = 8d$ (since $\int_0^{1/2} 8d\,dd = 1$).
3. $E[D] = \int_0^{1/2} d \cdot 8d \, dd = 8 \cdot \frac{(1/2)^3}{3} = \frac13$. **Answer (b).**

### Check it by computer
```python
N = 10**6
xs = [(i + .5) / N for i in range(N)]
w = [min(x, 1 - x) for x in xs]
print(sum(d * d for d in w) / sum(w))  # 0.3333…
```

### Sources
- [Expected value of a continuous random variable](https://en.wikipedia.org/wiki/Expected_value)

## A8 | mcq | Probability · geometric probability | c
Two points are chosen independently and uniformly on a circle of radius 1. What is the expected length of the chord joining them?
- $6/\pi$
- $5/\pi$
- $4/\pi$
- $3/\pi$
- $2/\pi$

### Method 1: Shortcut, fix one point
1. Fix the first point. The angle $\theta$ between them (measured the short way) is uniform on $[0, \pi]$.
2. The chord length is $2\sin(\theta/2)$.
3. $E = \frac1\pi\int_0^\pi 2\sin\frac\theta2\,d\theta = \frac1\pi\Big[-4\cos\frac\theta2\Big]_0^\pi = \frac4\pi$. **Answer (c).**

### Sources
- [Chord (geometry)](https://en.wikipedia.org/wiki/Chord_(geometry))

## A9 | mcq | Probability · areas | d
$x$ and $y$ are independent and uniform on $[0,2]$. What is $P(xy < 1 \text{ and } y/x < 2)$?
- $\frac{3\ln 2}{4}$
- $\frac{3\ln 2 + 1}{4}$
- $\frac{3 \ln 2}{8}$
- $\frac{3\ln 2+1}{8}$
- None of these

### Method 1: Shortcut, area divided by 4
1. The square has area 4. We need the area of the region under both $y < 1/x$ and $y < 2x$.
2. The curves meet where $2x = 1/x$, at $x = 1/\sqrt2$. To the left the line $y = 2x$ is lower; to the right, $y = 1/x$ (which is below 2 once $x > 1/2$).
3. Area $= \int_0^{1/\sqrt2} 2x\,dx + \int_{1/\sqrt2}^{2} \frac{dx}{x} = \frac12 + \ln\frac{2}{1/\sqrt2} = \frac12 + \frac32\ln 2$.
4. Probability $= \frac{1/2 + \tfrac32\ln2}{4} = \frac{1 + 3\ln 2}{8}$. **Answer (d).**

### Check it by computer
```python
import math, random
N = 10**6
print(sum((x := 2*random.random()) * (y := 2*random.random()) < 1 and y < 2*x for _ in range(N)) / N, (3*math.log(2) + 1) / 8)
```

### Plot
{"x":[0,2],"y":[0,2.2],"fns":[{"f":"2*x","label":"y = 2x"},{"f":"1/x","label":"y = 1/x"}],"note":"The region under both curves, inside the square [0,2]×[0,2]."}

### Sources
- [Geometric probability](https://en.wikipedia.org/wiki/Geometric_probability)

## A10 | mcq | Number theory · Frobenius coin problem | d
$a, b$ are positive integers with $\gcd(a,b) = 1$. $S(a,b) = \{ax + by : x, y \text{ positive integers}\}$ and $T(a,b)$ is the set of positive integers not in $S$. Which are true? (i) $T$ is always finite; (ii) $T$ need not be finite; (iii) the largest number in $T$ is at least $ab$; (iv) the largest number in $T$ is at most $ab$.
- Only (i)
- Only (ii)
- Only (ii) and (iii)
- Only (i) and (iv)
- Only (ii) and (iv)

### Method 1: Shortcut, shift to the classic coin problem
1. With **positive** $x, y$: $n \in S$ exactly when $n - a - b = ax' + by'$ with $x', y' \ge 0$.
2. The Chicken McNugget (Frobenius) theorem: the largest number **not** of the form $ax' + by'$ ($x', y' \ge 0$) is $ab - a - b$, and every larger number is.
3. Shifting by $a + b$: every integer above $ab$ is in $S$, and $ab$ itself is not. So $T$ is finite (i) and its largest element is $ab$, which makes (iv) true. **Official answer (d).**

> **A note on (iii).** As printed, the largest element is *exactly* $ab$, which also makes (iii) ("at least $ab$") true, so strictly no option lists all the true statements. The official key gives (d), which is clearly the intended answer: (i) and (iv) are the facts the question is about. The computer check below confirms the largest element is $ab$.

### Check it by computer
```python
def largest_missing(a, b, M=400):
    S = {a*x + b*y for x in range(1, M) for y in range(1, M)}
    return max(n for n in range(1, a*b + 50) if n not in S)
print([(a, b, largest_missing(a, b), a*b) for a, b in [(2, 3), (3, 5), (4, 7), (1, 6)]])
```

### Sources
- [Coin problem (Frobenius number)](https://en.wikipedia.org/wiki/Coin_problem)

## A11 | mcq | Linear algebra · linear maps | d
$A$ is an $n\times n$ diagonal matrix with $n$ distinct diagonal entries, and $\Phi(X) = AX - XA$ on $n \times n$ real matrices. What is the dimension of the image of $\Phi$?
- 0
- $n$
- $n(n-1)/2$
- $n^2 - n$
- $n^2$

### Method 1: Shortcut, look entry by entry
1. With $A = \operatorname{diag}(a_1, \dots, a_n)$, the $(i,j)$ entry of $AX - XA$ is $(a_i - a_j)x_{ij}$.
2. For $i \ne j$ the factor $a_i - a_j$ is non-zero, so off-diagonal entries can be anything; diagonal entries are always 0.
3. The image is all matrices with zero diagonal: dimension $n^2 - n$. **Answer (d).**

### Method 2: Rank–nullity
1. The kernel is the matrices commuting with $A$, which (distinct eigenvalues) are exactly the diagonal ones: dimension $n$.
2. Image dimension $= n^2 - n$.

### Sources
- [Rank–nullity theorem](https://en.wikipedia.org/wiki/Rank%E2%80%93nullity_theorem)
- [MIT OCW 18.06: Linear Algebra](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/)

## A12 | mcq | Number theory · divisors | c
Let $n = 20^{20}\cdot 25^{25}$. How many divisors of $n^2$ are smaller than $n$?
- 500
- 1490
- 5710
- 4255
- 2800

### Method 1: Shortcut, pair divisors around $n$
1. $n = 2^{40}\cdot 5^{20}\cdot 5^{50} = 2^{40}\cdot5^{70}$, so $n^2 = 2^{80}\cdot5^{140}$ has $81 \times 141 = 11421$ divisors.
2. Divisors $d$ and $n^2/d$ pair up, one below $n$ and one above, except $d = n$ itself.
3. So $(11421 - 1)/2 = 5710$ are smaller than $n$. **Answer (c).**

### Sources
- [Divisor function](https://en.wikipedia.org/wiki/Divisor_function)

## A13 | mcq | Algorithms · base 3 | b
Starting from $n$, repeat until 0: if $n$ is not a multiple of 3, Uma pays ₹1 to round it down to a multiple of 3; if it is, Gauri pays ₹1 to divide it by 3. Let $u(n), g(n)$ be their totals, for $0 \le n < 3^{2025}$. Which are possible? (i) $u + g > 2025$; (ii) $u > 2025$; (iii) $u > g + 1$; (iv) $g > 2025$.
- None of them
- Only (i)
- Only (i) and (ii)
- Only (i), (ii) and (iii)
- All four

### Method 1: Shortcut, read $n$ in base 3
1. Rounding down to a multiple of 3 sets the last ternary digit to 0; dividing by 3 deletes it. So the process walks through the digits of $n$ in base 3.
2. If $n$ has $k \le 2025$ ternary digits: Gauri pays once for each digit except the leading one, $g = k - 1 \le 2024$; Uma pays once per non-zero digit, $u \le k \le 2025$.
3. (i) is possible: all digits 2 gives $u + g = 2025 + 2024$. (ii) and (iv) are impossible by the bounds, and (iii) needs $u > k$, impossible. **Answer (b).**

### Check it by computer
```python
def ug(n):
    u = g = 0
    while n:
        if n % 3: n -= n % 3; u += 1
        else: n //= 3; g += 1
    return u, g
K = 7  # the same pattern with 3**K in place of 3**2025
res = [ug(n) for n in range(3**K)]
print(max(u+g for u, g in res), max(u for u, g in res), max(u-g for u, g in res), max(g for u, g in res))  # 13 7 1 6
```

### Sources
- [Ternary numeral system](https://en.wikipedia.org/wiki/Ternary_numeral_system)

## A14 | mcq | Combinatorics · counting | a
A 4×4 sudoku has each row, column and 2×2 box a permutation of 1, 2, 3, 4. How many 4×4 sudoku grids are there?
- 288
- 384
- 576
- 1152
- None of these

### Method 1: Shortcut, fill box by box
1. The top-left box: $4! = 24$ ways. By relabelling, count the grids with top-left box $\begin{smallmatrix}1&2\\3&4\end{smallmatrix}$ and multiply by 24.
2. Top-right box: row 1 needs $\{3,4\}$ in some order and row 2 needs $\{1,2\}$: $2 \times 2 = 4$ ways. Similarly the bottom-left box: 4 ways.
3. Of these $16$ combinations, the bottom-right box can be completed in exactly 12 cases (in each it is then forced), giving $12 \times 24 = 288$. **Answer (a).**

### Check it by computer
```python
import itertools
P = list(itertools.permutations(range(4)))
ok = lambda g: all(len({g[r][c] for r in R for c in C}) == 4 for R in ((0,1),(2,3)) for C in ((0,1),(2,3)))
print(sum(ok(g) for g in itertools.product(P, repeat=4) if all(len({g[r][c] for r in range(4)}) == 4 for c in range(4))))  # 288
```

### Sources
- [Mathematics of Sudoku](https://en.wikipedia.org/wiki/Mathematics_of_Sudoku)

## A15 | mcq | Geometry · high dimensions | c
$B^n$ is the unit Euclidean ball and $C_n = [-1,1]^n$ the cube in $\mathbb{R}^n$. Which is true?
- $\operatorname{Vol}(B^n)$ grows with $n$
- $\operatorname{Vol}(C_n)/\operatorname{Vol}(B^n) \to 0$
- $\operatorname{Vol}(B^n) \to 0$ as $n$ grows
- $B^n$ and $C_n$ have the same volume
- $\operatorname{Vol}(B^n) \to \infty$

### Method 1: Shortcut, the formula
1. $\operatorname{Vol}(B^n) = \dfrac{\pi^{n/2}}{\Gamma(n/2 + 1)}$. The factorial-like denominator beats the power: it peaks at $n = 5$ (about 5.26) and then tends to 0. **Answer (c).**
2. The cube has volume $2^n \to \infty$, so the ratio in (b) tends to infinity, not 0.

### Check it by computer
```python
import math
print([round(math.pi**(n/2) / math.gamma(n/2 + 1), 4) for n in (1, 2, 5, 10, 20)])
```

### Sources
- [Volume of an n-ball](https://en.wikipedia.org/wiki/Volume_of_an_n-ball)

## B1 | mcq | Number systems · hexadecimal fractions | e
What is the hexadecimal number $(\text{A1.4C})_{16}$ in decimal?
- $11\frac{13}{256}$
- $17\frac{13}{256}$
- $161\frac{71}{256}$
- $161\frac{13}{256}$
- None of these

### Method 1: Shortcut, place values
1. Integer part: $\text{A1}_{16} = 10 \times 16 + 1 = 161$.
2. Fraction: $\frac{4}{16} + \frac{12}{256} = \frac{64 + 12}{256} = \frac{76}{256}$.
3. So it is $161\frac{76}{256}$, which is not listed. **Answer (e).**

### Sources
- [Hexadecimal](https://en.wikipedia.org/wiki/Hexadecimal)

## B2 | mcq | Graph theory · edge colouring | b
The edge chromatic number $\chi'(G)$ is the fewest colours for the edges so that edges at a common vertex differ; always $\chi'(G) \ge \Delta(G)$. For which graph is $\chi'(G) > \Delta(G)$?
- $C_6$
- $C_5$
- $K_4$
- $K_{2,2}$
- A balanced binary tree of depth 3

### Method 1: Shortcut, odd cycles
1. A cycle has $\Delta = 2$. Two colours must alternate around it, which works only if the length is even.
2. $C_5$ is odd, so it needs 3 colours: $\chi' = 3 > 2$. **Answer (b).**
3. Check the rest: $C_6$ and $K_{2,2} = C_4$ are even cycles; bipartite graphs (trees too) always have $\chi' = \Delta$ (Kőnig); $K_4$ splits into 3 perfect matchings, so $\chi' = 3 = \Delta$.

### Sources
- [Edge colouring](https://en.wikipedia.org/wiki/Edge_coloring)
- [Vizing's theorem](https://en.wikipedia.org/wiki/Vizing%27s_theorem)

## B3 | mcq | Algorithms · depth-first search | d
A depth-first search on an undirected graph $G$ returns the complete binary tree on vertices 1 to 31 (children of $i$ are $2i$ and $2i+1$) as its DFS tree. Which edge in $G$ would prove the implementation wrong?
- (1, 5)
- (2, 10)
- (3, 15)
- (4, 20)
- None of these

### Method 1: Shortcut, only back edges are allowed
1. In a DFS of an **undirected** graph, every non-tree edge joins a vertex to one of its ancestors (a back edge). Cross edges between different branches are impossible.
2. 1 is an ancestor of 5; 2 of 10 (2 → 5 → 10); 3 of 15 (3 → 7 → 15). Those are fine.
3. 20's ancestors are 10, 5, 2, 1, so 4 and 20 are in different branches: a cross edge. **Answer (d).**

### Sources
- [Depth-first search: edge classification](https://en.wikipedia.org/wiki/Depth-first_search#Output_of_a_depth-first_search)
- [MIT OCW 6.006: Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)

## B4 | mcq | Algorithms · minimum spanning trees | e
$S$ is the edge set of some minimum spanning tree of a weighted graph. Which of these don't depend on which MST is chosen: (i) the total weight of edges with prime weight; (ii) of edges with irrational weight; (iii) of edges with weight below 2025?
- (i) only
- (ii) only
- (iii) only
- More than one, but not all
- All of (i), (ii) and (iii)

### Method 1: Shortcut, all MSTs have the same weights
1. Every minimum spanning tree of a graph has the **same multiset of edge weights**. (Kruskal's algorithm shows it: for every threshold $c$, every MST has the same number of edges of weight $\le c$, namely $n$ minus the number of components of the subgraph of edges of weight $\le c$.)
2. Each sum is a function of that multiset alone. **Answer (e).**

### Sources
- [Minimum spanning tree: properties](https://en.wikipedia.org/wiki/Minimum_spanning_tree#Properties)

## B5 | mcq | Theory of computation · closure | c
$\operatorname{perm}(L)$ is the set of words that are permutations of words in $L$. Which hold? (i) $L$ regular ⇒ $\operatorname{perm}(L)$ regular; (ii) $L$ context-free ⇒ $\operatorname{perm}(L)$ context-free; (iii) $L$ decidable ⇒ $\operatorname{perm}(L)$ decidable.
- Only (i) and (iii)
- Only (ii) and (iii)
- Only (iii)
- All three
- None of them

### Method 1: Shortcut, two counterexamples and one algorithm
1. (i) fails: $L = (01)^*$ is regular, but $\operatorname{perm}(L)$ is all words with equally many 0s and 1s, which is not regular.
2. (ii) fails: $L = (abc)^*$ is regular (so context-free), but $\operatorname{perm}(L)$ has equal numbers of a, b and c, which is not context-free.
3. (iii) holds: given $w$, try each of its finitely many rearrangements with $L$'s decider. **Answer (c).**

### Sources
- [Lesson: finite automata and regular languages](/lessons/finite-automata)
- [Pumping lemma for context-free languages](https://en.wikipedia.org/wiki/Pumping_lemma_for_context-free_languages)

## B6 | mcq | Theory of computation · infinite words | b
For sets of non-empty words $U, V$: $U^\omega$ is the set of infinite concatenations of words from $U$, and $\lim(U)$ the infinite words with infinitely many prefixes in $U$. Which hold? (i) $(U \cup V)^\omega = U^\omega \cup V^\omega$; (ii) $\lim(U \cup V) = \lim(U) \cup \lim(V)$.
- (i) true, (ii) false
- (i) false, (ii) true
- Both true
- Both false
- Both true exactly when the alphabet has at least five letters

### Method 1: Shortcut, one example and the pigeonhole principle
1. (i) fails: with $U = \{a\}, V = \{b\}$, the word $abab\ldots$ is in $(U\cup V)^\omega$ but in neither $U^\omega = \{a^\omega\}$ nor $V^\omega$.
2. (ii) holds: infinitely many prefixes lie in $U \cup V$, so infinitely many lie in $U$ or infinitely many lie in $V$; the converse is clear. **Answer (b).**

### Sources
- [ω-language](https://en.wikipedia.org/wiki/%CE%A9-language)

## B7 | mcq | Algorithms · group testing | c
Exactly one of $n$ bottles is poisoned. A test kit takes a drop from any set of bottles and shows, after one day, whether the poisoned bottle is in the set. All tests must run at once. How many kits are needed to find the bottle within a day?
- $\Theta(n)$
- $\Theta(\sqrt n)$
- $\Theta(\log n)$
- $\Theta(\log\log n)$
- None of these

### Method 1: Shortcut, binary labels
1. Number the bottles $0, \dots, n-1$ in binary with $\lceil\log_2 n\rceil$ bits. Kit $j$ tests all bottles whose $j$-th bit is 1.
2. The pattern of positive kits spells out the poisoned bottle's number. So $\lceil\log_2 n\rceil$ kits suffice.
3. Fewer can't work: $k$ kits give at most $2^k$ outcomes, and we need $n$. **Answer (c).**

### Sources
- [Group testing](https://en.wikipedia.org/wiki/Group_testing)

## B8 | mcq | Graph theory · matchings | a
$G$ has two different perfect matchings $M_1, M_2$. $H$ has edges $E_1 \cup E_2$, where $E_1 = M_1 \setminus M_2$ and $E_2 = M_2 \setminus M_1$. What is the largest possible number of vertices of odd degree in $H$?
- 0
- 2
- 50
- $n/2$
- $n$

### Method 1: Shortcut, degrees are 0 or 2
1. Each vertex has exactly one $M_1$-edge and one $M_2$-edge.
2. If they are the same edge, it is in neither $E_1$ nor $E_2$: degree 0 in $H$. If different, both are in $H$: degree 2.
3. So every degree is even (H is a union of even cycles). **Answer (a).**

### Sources
- [Matching (graph theory)](https://en.wikipedia.org/wiki/Matching_(graph_theory))

## B9 | mcq | Linear algebra · rank | b
A 0/1 matrix $A$ ($m, n \ge 1000$) has exactly 100 pairwise disjoint all-ones "rectangles" (row set × column set) covering all of its 1s. Which is true for all such $A$?
- $r(A) = 100$
- $r(A) \le 100$, and $r(A) = 1$ is possible
- $50 \le r(A) \le 100$, and 50 is possible
- $100 \le r(A) \le 200$, and more than 100 is possible
- All of these are false

### Method 1: Shortcut, sum of rank-one matrices
1. Each all-ones rectangle is $\mathbf{1}_S \mathbf{1}_T^{\top}$, a rank-1 matrix, and $A$ is their sum. So $r(A) \le 100$.
2. Rank 1 is possible: put all 100 rectangles in the **same single row** with disjoint column sets. Then $A$ has one non-zero row. **Answer (b).**

### Sources
- [Rank (linear algebra)](https://en.wikipedia.org/wiki/Rank_(linear_algebra))

## B10 | mcq | Combinatorics · Fibonacci | a
How many matchings (including the empty one) does the path graph on 10 vertices have?
- 89
- 100
- 512
- 1024
- None of these

### Method 1: Shortcut, a Fibonacci recurrence
1. Let $m_n$ be the number for $n$ vertices. Either the last vertex is unmatched ($m_{n-1}$ ways) or matched to the one before it ($m_{n-2}$ ways).
2. $m_n = m_{n-1} + m_{n-2}$ with $m_1 = 1, m_2 = 2$: 1, 2, 3, 5, 8, 13, 21, 34, 55, **89**. **Answer (a).**

### Sources
- [Hosoya index (number of matchings)](https://en.wikipedia.org/wiki/Hosoya_index)

## B11 | mcq | Number theory · balanced ternary | b
$p, q$ are integer polynomials of degree at most $n$ with every coefficient in $\{-1, 0, 1\}$. What is the smallest positive integer $M$ such that $p(M) = q(M)$ forces $p = q$?
- 2
- 3
- $n$
- $n!$
- No such $M$

### Method 1: Shortcut, balanced ternary
1. $M = 3$ works: if $p \ne q$, the lowest coefficient where they differ differs by 1 or 2, which is not divisible by 3, while all higher terms of $p(3) - q(3)$ are; so $p(3) \ne q(3)$. (This is the uniqueness of balanced ternary.)
2. $M = 2$ fails: $p(x) = x$ and $q(x) = x^2 - x$ give $p(2) = 2 = q(2)$. **Answer (b).**

### Sources
- [Balanced ternary](https://en.wikipedia.org/wiki/Balanced_ternary)

## B12 | mcq | Algorithms · recurrences | a
$T(n) = T(\lfloor n/2\rfloor) + T(\lceil n/2 \rceil) - T(1)$ with $T(1) = 1$. What is the growth of $T(n)$?
- $\Theta(1)$
- $\Theta(\log n)$
- $\Theta(\sqrt n)$
- $\Theta(n)$
- $\Theta(n\log n)$

### Method 1: Shortcut, guess and check
1. Try $T(n) = 1$ for all $n$: the right side is $1 + 1 - 1 = 1$. ✓
2. The recurrence determines $T$ uniquely by strong induction, so $T(n) = 1$ always: $\Theta(1)$. **Answer (a).**

### Sources
- [Lesson: complexity and Big O](/blog/gate-big-o-complexity)

## B13 | mcq | Theory of computation · NFAs | e
An NFA loops on 0 and 1 at the start, then guesses (by ε-moves) to read either 000 or 111 and stop in an accepting state. For a uniformly random string in $\{0,1\}^{10}$, what is the acceptance probability $p$?
- $0 < p \le 0.05$
- $0.05 < p \le 0.10$
- $0.10 < p \le 0.15$
- $0.15 < p \le 0.20$
- $p > 0.20$

### Method 1: Shortcut, read the language
1. The accepting states have no outgoing moves, so the input must **end** right after 000 or 111: the language is strings ending in 000 or in 111.
2. The last three bits decide it: 2 of the 8 equally likely endings. $p = 1/4 > 0.20$. **Answer (e).**

### Sources
- [Lesson: finite automata](/lessons/finite-automata)

## B14 | mcq | Algorithms · recursion cost | c
A recursive Fibonacci function calls itself on $n-1$ and $n-2$ and returns their sum mod 100. $T(n)$ and $S(n)$ are its time and space with the usual call stack. Which is true?
- $T$ and $S$ are polynomially bounded
- $T$ polynomial, $S$ exponential
- $T$ exponential, $S$ polynomially bounded
- Both exponential
- $T$ exponential, $S$ neither exponential nor polynomial

### Method 1: Shortcut, tree size against tree depth
1. Time: the number of calls satisfies $C(n) = C(n-1) + C(n-2) + 1$, which grows like $\varphi^n \approx 1.618^n$: exponential.
2. Space: only one branch of the call tree is on the stack at a time, depth $n$, each frame $O(1)$: $S(n) = O(n)$. **Answer (c).**

### Sources
- [Recursion: Fibonacci example](https://en.wikipedia.org/wiki/Recursion_(computer_science))

## B15 | mcq | Algebra · irreducible polynomials | a
For an integer polynomial $f$ of degree $d > 1$, call $f$ irreducible over $R$ if it can't be written as $gh$ with $g, h$ of degree at least 1 over $R$. Which is true?
- Irreducible over $\mathbb{Z}$ ⟺ irreducible over $\mathbb{Q}$
- Irreducible over $\mathbb{Z}$ ⟺ irreducible over $\mathbb{R}$
- Irreducible over $\mathbb{Q}$ ⟺ irreducible over $\mathbb{R}$
- Irreducible over $\mathbb{Q}$ ⟺ irreducible over $\mathbb{C}$
- Irreducible over $\mathbb{R}$ ⟺ irreducible over $\mathbb{C}$

### Method 1: Shortcut, Gauss's lemma
1. Gauss's lemma: a factorisation over $\mathbb{Q}$ into factors of degree ≥ 1 can be rescaled into one over $\mathbb{Z}$. (Constant factors don't count here, by the definition given.) So (a) holds.
2. The others fail: $x^2 - 2$ is irreducible over $\mathbb{Q}$ but not $\mathbb{R}$; $x^2 + 1$ is irreducible over $\mathbb{R}$ but not $\mathbb{C}$. **Answer (a).**

### Sources
- [Gauss's lemma (polynomials)](https://en.wikipedia.org/wiki/Gauss%27s_lemma_(polynomials))

## C1 | mcq | Geometry · Minkowski sums | d
$B$ is the unit ball in $\mathbb{R}^3$ and $Q = [-1,1]^3$. Which statement about $B + Q = \{x + y\}$ is **false**?
- $B + Q$ is convex
- $\operatorname{Vol}(B+Q) > \operatorname{Vol}(B) + \operatorname{Vol}(Q)$
- $B + Q$ is not a cube
- $\operatorname{Vol}(B+Q) = 4\pi/3 + 24$
- $B+Q$ is not a ball

### Method 1: Shortcut, the rounded cube
1. $B + Q$ is the cube with every point within distance 1 added: the cube (volume 8), six slabs on the faces ($6 \times 4 = 24$), twelve quarter-cylinders on the edges ($3$ full cylinders of radius 1 and length 2: $6\pi$), and eight ball-octants at the corners ($4\pi/3$).
2. Total $= 8 + 24 + 6\pi + \frac{4\pi}{3} \approx 55.0$, not $\frac{4\pi}{3} + 24$. **Answer (d).** (The rest are true: sums of convex sets are convex, and the volume clearly exceeds $8 + 4\pi/3$.)

### Sources
- [Minkowski addition](https://en.wikipedia.org/wiki/Minkowski_addition)
- [Steiner formula](https://en.wikipedia.org/wiki/Steiner_formula)

## C2 | mcq | Probability · high dimensions | a
A point is uniform in the cube $[-1,1]^n$. As $n$ grows, which is true?
- The average squared distance from the origin grows linearly with $n$
- The average squared distance stays bounded
- The expected distance tends to 0
- $E\|x\|^2$ decreases with $n$
- $E\|x\|^3$ decreases with $n$

### Method 1: Shortcut, add the coordinates
1. Each coordinate is uniform on $[-1,1]$, with $E[x_i^2] = 1/3$.
2. $E\|x\|^2 = n/3$: linear in $n$. **Answer (a).**

### Sources
- [Concentration of measure](https://en.wikipedia.org/wiki/Concentration_of_measure)

## C3 | mcq | Probability · Gaussian matrices | e
$X, Y$ are independent standard normals and $M = \begin{pmatrix} X & Y \\ Y & X\end{pmatrix}$ with eigenvalues $\lambda_1, \lambda_2$. Which is **false**?
- $E[\lambda_1 + \lambda_2] = 0$
- $\operatorname{Cov}(\lambda_1, \lambda_2) = 0$
- The eigenvalues are $X + Y$ and $X - Y$
- $\lambda_1$ and $\lambda_2$ are independent
- None of these is false

### Method 1: Shortcut, compute them
1. $(1,1)$ and $(1,-1)$ are eigenvectors, with eigenvalues $X + Y$ and $X - Y$. So (c) is true, and (a): the mean of $2X$ is 0.
2. $\operatorname{Cov}(X+Y, X-Y) = \operatorname{Var}X - \operatorname{Var}Y = 0$, so (b) holds; and jointly Gaussian uncorrelated variables are independent, so (d) holds.
3. Everything is true. **Answer (e).**

### Sources
- [Multivariate normal distribution: independence](https://en.wikipedia.org/wiki/Multivariate_normal_distribution)

## C4 | mcq | Linear algebra · quadratic forms | b
$A = 5v_1v_1^\top + 2v_2v_2^\top$ with $v_1 = (2,1)/\sqrt5$, $v_2 = (-1, 2)/\sqrt5$. What is the maximum of $f(x) = x^\top A x$ over $x_1^2 + x_2^2 \le 1$ with $2x_1 + x_2 = 0$?
- 5
- 2
- 0
- 3
- None of these

### Method 1: Shortcut, the line is the second eigen-direction
1. $2x_1 + x_2 = 0$ says $x \perp (2, 1)$, i.e. $x \perp v_1$. So $x = t v_2$ with $|t| \le 1$.
2. Then $f(x) = 2t^2 \le 2$, with equality at $t = \pm1$. **Answer (b).**

### Sources
- [Lesson: eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Rayleigh quotient](https://en.wikipedia.org/wiki/Rayleigh_quotient)

## C5 | mcq | Probability · runs | c
Independent tosses show heads with probability $p$. $R_n$ is the number of runs (maximal blocks of equal outcomes) in $n$ tosses. What is $\lim E[R_n]/n$?
- $p(1-p)$
- $(p(1-p))^2$
- $2p(1-p)$
- None of these, but the limit exists
- The limit doesn't exist

### Method 1: Shortcut, count the changes
1. $R_n = 1 + $ (number of positions $i$ where toss $i+1$ differs from toss $i$).
2. Each change has probability $p(1-p) + (1-p)p = 2p(1-p)$, so $E[R_n] = 1 + (n-1)\,2p(1-p)$ by linearity.
3. Dividing by $n$: the limit is $2p(1-p)$. **Answer (c).**

### Sources
- [Linearity of expectation](https://en.wikipedia.org/wiki/Expected_value#Properties)

## C6 | mcq | Probability · random walks | b
A walk starts at 0 and moves ±1 with probability 1/2 each, stopping at +3 or −2. What is the probability it reaches +3 first?
- 1/3
- 2/5
- 1/2
- 3/5
- 2/3

### Method 1: Shortcut, gambler's ruin
1. A fair walk is a martingale, so the expected final position is the starting point: $3p + (-2)(1-p) = 0$.
2. $5p = 2$, so $p = 2/5$. **Answer (b).**

### Sources
- [Gambler's ruin](https://en.wikipedia.org/wiki/Gambler%27s_ruin)

## C7 | mcq | Probability · mixtures | b
$X \sim U[0,1]$. With probability 0.9, $Y = X$; with probability 0.1 an adversary replaces it with anything it likes (possibly depending on $X$). Which distribution of $Y$ can the adversary **not** produce: (i) $U[0,1]$; (ii) $U[0.1, 1.1]$; (iii) $U[0, 1.1]$?
- Only (i)
- Only (ii)
- Only (iii)
- Only (ii) and (iii)
- None of these

### Method 1: Shortcut, the untouched part has density 0.9
1. The untouched 90% alone gives $Y$ density at least 0.9 on all of $[0,1]$.
2. (ii) gives density 0 on $[0, 0.1)$: impossible.
3. (i) is easy (never change anything). (iii) needs density $1/1.1 \approx 0.909 \ge 0.9$ on $[0, 1.1]$: the adversary's 10% supplies the extra $0.009$ on $[0,1]$ and $0.909$ on $(1, 1.1]$, which adds up to exactly 0.1. **Answer (b).**

### Sources
- [Mixture distribution](https://en.wikipedia.org/wiki/Mixture_distribution)

## C8 | mcq | Probability · runs | e
A fair coin is tossed $m + n$ times with $m > n$. What is the probability of getting $m$ consecutive heads?
- $1/2^m$
- $1/2^n$
- $(m+n)/2^m$
- $(n+1)/2^{m+1}$
- None of these

### Method 1: Shortcut, where the run starts
1. Since $m > n$, at most one run of $m$ heads fits, so we can add up disjoint cases by where the first such run starts.
2. Starting at toss 1: probability $1/2^m$. Starting at toss $i = 2, \dots, n+1$: toss $i-1$ is a tail and the next $m$ are heads, $1/2^{m+1}$ each.
3. Total $= \frac{1}{2^m} + \frac{n}{2^{m+1}} = \frac{n + 2}{2^{m+1}}$, which isn't listed. **Answer (e).**

### Check it by computer
```python
import itertools
from fractions import Fraction
for m, n in [(3, 1), (4, 2), (5, 3)]:
    c = sum("H"*m in "".join(s) for s in itertools.product("HT", repeat=m+n))
    print(m, n, Fraction(c, 2**(m+n)), Fraction(n + 2, 2**(m+1)))
```

### Sources
- [Probability of runs (Feller, via Wikipedia)](https://en.wikipedia.org/wiki/Bernoulli_trial)

## C9 | mcq | Complex analysis · Gauss–Lucas | b
$c_1, \dots, c_n$ are the vertices of a convex polygon $C$ and $\sum_k \frac{1}{z - c_k} = 0$. Then:
- $z$ is always strictly outside $C$
- $z$ is always inside or on $C$
- Both are possible
- If $z$ is inside, it must be the centroid
- None of these

### Method 1: Shortcut, a critical point
1. For $p(z) = \prod (z - c_k)$, $\frac{p'(z)}{p(z)} = \sum \frac{1}{z - c_k}$. So $z$ is a zero of $p'$.
2. The **Gauss–Lucas theorem**: zeros of $p'$ lie in the convex hull of the zeros of $p$, which is $C$. **Answer (b).**

### Method 2: Direct
1. $\frac{1}{z - c_k} = \frac{\overline{z - c_k}}{|z - c_k|^2}$. Setting the sum to 0 and conjugating gives $z = \sum w_k c_k$ with weights $w_k = |z - c_k|^{-2}/\sum_j |z - c_j|^{-2}$, positive and adding to 1: a convex combination.

### Sources
- [Gauss–Lucas theorem](https://en.wikipedia.org/wiki/Gauss%E2%80%93Lucas_theorem)

## C10 | mcq | Statistics · covariance | c
$X$ is a random vector in $\mathbb{R}^3$ with covariance $\Sigma$, and $a^\top X, b^\top X$ are uncorrelated whenever $a \perp b$. Then:
- $\operatorname{rank}\Sigma = 1$
- $\operatorname{rank}\Sigma = 2$
- $\Sigma$ is a multiple of the identity
- $\operatorname{rank}\Sigma = 3$ but $\Sigma$ need not be diagonal
- None of these

### Method 1: Shortcut, every orthogonal pair
1. $\operatorname{Cov}(a^\top X, b^\top X) = a^\top \Sigma b = 0$ for all $a \perp b$: $\Sigma b$ is perpendicular to everything perpendicular to $b$, so $\Sigma b$ is parallel to $b$. Every vector is an eigenvector.
2. A symmetric matrix for which every vector is an eigenvector is $cI$. **Answer (c).** (The zero matrix, $c = 0$, is included.)

### Sources
- [Covariance matrix](https://en.wikipedia.org/wiki/Covariance_matrix)

## C11 | mcq | Probability · the sphere | c
$X = (X_1, X_2, X_3)$ is uniform on the unit sphere in $\mathbb{R}^3$. What is $E[X_1^4]$?
- 1/2
- 1/3
- 1/5
- 1/9
- None of these

### Method 1: Shortcut, Archimedes again
1. By the hat-box theorem (see A6), $X_1$ is **uniform on $[-1, 1]$**.
2. $E[X_1^4] = \frac12\int_{-1}^1 t^4\,dt = \frac15$. **Answer (c).**

### Check it by computer
```python
import numpy as np
g = np.random.default_rng(1).standard_normal((10**6, 3))
g /= np.linalg.norm(g, axis=1)[:, None]
print((g[:, 0]**4).mean())  # about 0.2
```

### Sources
- [Archimedes' hat-box theorem](https://en.wikipedia.org/wiki/Archimedes%27_hat-box_theorem)

## C12 | mcq | Probability · independence | e
$X, Y, Z$ take values in a finite set $S$ ($|S| > 10$) and every triple of values has positive probability. Which are always true? (i) $X \perp Y$ and $Y \perp Z$ ⇒ $X \perp Z$; (ii) $X \perp Y$ ⇒ $X \perp Y$ given $Z$; (iii) $X \perp Y$ given $Z$ ⇒ $X \perp Y$.
- Only (i)
- Only (ii)
- Only (iii)
- All three
- None of them

### Method 1: Shortcut, three counterexamples
1. (i): let $Z$ be a noisy copy of $X$ and $Y$ independent of both: $X$ and $Z$ are dependent.
2. (ii): "explaining away". $X, Y$ independent fair coins and $Z = X \oplus Y$ (flipped with small probability, so all triples have positive probability): given $Z$, knowing $X$ tells you a lot about $Y$.
3. (iii): $X$ and $Y$ both noisy copies of $Z$: independent given $Z$, but dependent overall. **Answer (e).**

### Sources
- [Conditional independence](https://en.wikipedia.org/wiki/Conditional_independence)
- [MIT OCW RES.6-012: Introduction to Probability](https://ocw.mit.edu/courses/res-6-012-introduction-to-probability-spring-2018/)

## C13 | mcq | Probability · moments | d
$0 \le X \le 1$ and $p = E[X]$. P1: $E[X^2] = p^2$ iff $X$ is constant almost surely. P2: $E[X^2] = p$ iff $X \in \{0,1\}$ almost surely. P3: always $E[X^2] \in [p^2, p]$. Which are true?
- Only P1 and P2
- Only P2 and P3
- Only P1 and P3
- All three
- None

### Method 1: Shortcut, variance and $X(1-X)$
1. $E[X^2] - p^2 = \operatorname{Var}X \ge 0$, with equality iff $X$ is constant: P1, and the lower bound of P3.
2. $p - E[X^2] = E[X(1 - X)] \ge 0$ since $0 \le X \le 1$, with equality iff $X(1-X) = 0$ almost surely, i.e. $X \in \{0, 1\}$: P2 and the upper bound. **Answer (d).**

### Sources
- [Variance](https://en.wikipedia.org/wiki/Variance)

## C14 | mcq | Geometry · high dimensions | b
Which is true in 4 dimensions?
- The origin-centred ball of volume 1 lies inside the origin-centred cube of volume 1
- The ball of radius 1 lies inside an origin-centred cube of volume $16\frac12$
- The ball of radius 1 contains an origin-centred cube of side $\frac54$
- The ball of radius 1 has volume $\frac43\pi$
- The ball of radius 2 has volume $\frac{64}{3}\pi$

### Method 1: Shortcut, the cube of side 2
1. The unit ball fits inside $[-1,1]^4$, of volume 16. A cube of volume $16.5$ is bigger (side $16.5^{1/4} \approx 2.015$), so it contains the ball too. **Answer (b).**
2. Others: the 4-ball has volume $\frac{\pi^2}{2}r^4$; volume 1 needs $r \approx 0.671 > 0.5$, so it sticks out of the unit cube (a). A cube of side $\frac54$ has half-diagonal $\frac58\sqrt4 = 1.25 > 1$ (c). The volumes in (d), (e) are 3D formulas.

### Sources
- [Volume of an n-ball](https://en.wikipedia.org/wiki/Volume_of_an_n-ball)

## C15 | mcq | Statistics · second moments | a
$X$ is uniform on a regular hexagon of side 1 (centred at the origin). $\Delta$ is the gap between the largest and smallest eigenvalues of $E[XX^\top]$. Which is true?
- $\Delta = 0$
- $\Delta = 1$
- $\Delta = 2$
- $\Delta = 3$
- $\Delta = 4$

### Method 1: Shortcut, symmetry
1. The hexagon looks the same after a 60° rotation $R$, so $E[XX^\top] = R\,E[XX^\top]R^\top$.
2. A symmetric 2×2 matrix that commutes with a 60° rotation must be a multiple of the identity (its eigen-directions would otherwise be rotated). So both eigenvalues are equal: $\Delta = 0$. **Answer (a).**

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0); P = rng.uniform(-1, 1, (10**6, 2))
P = P[(abs(P[:, 1]) <= 3**.5/2) & (3**.5*abs(P[:, 0]) + abs(P[:, 1]) <= 3**.5)]
print(np.linalg.eigvalsh(P.T @ P / len(P)))  # two equal values, about 0.208
```

### Sources
- [Moment of inertia of a regular hexagon (symmetry argument)](https://en.wikipedia.org/wiki/List_of_second_moments_of_area)
