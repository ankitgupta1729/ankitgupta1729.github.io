---
id: jest-2021-tcs
exam: jest
year: 2021
subject: Theoretical Computer Science
title: JEST 2021, Theoretical Computer Science
paper: https://www.jest.org.in/sites/default/files/2026-04/sample-qp_tcs_jest2026.pdf
source: official
status: unverified
key: JEST publishes no answer key for its Theoretical Computer Science paper, so every answer here is our own worked solution, checked by computer wherever a check is possible.
marking: 3 hours. Part A, 25 multiple-choice questions in 75 minutes, +3 or −1, unattempted 0. Part B is marked only if Part A is satisfactory: answer three of B1 to B5 (8 marks each) and two of B6 to B9 (12 marks each); only the best three and the best two count.
notes: This is the paper of 11 April 2021 (conducted by IMSc Chennai), which JEST now posts as its sample Theoretical Computer Science paper. Questions are restated in our own words with their exact data; open the official paper for the exact wording. Part A is numbered A1 to A25 and Part B is B1 to B9. Part B asks for written answers, so those come with full worked solutions and no single answer to type.
---

## A1 | mcq | Discrete mathematics · Boolean functions | b | m=3 neg=1 part=A
A Boolean function $f:\{0,1\}^n\to\{0,1\}$ depends on its $i$th argument if, for some input, flipping only the $i$th bit changes the value of $f$. How many Boolean functions of two arguments depend on both arguments?
- 7
- 10
- 12
- 16

### Method 1: Shortcut, remove the functions that ignore an argument
1. There are $2^{2^2} = 16$ functions of two bits in all.
2. The ones that ignore both arguments are the two constants, 0 and 1.
3. The ones that depend on exactly one argument are $x$, $\lnot x$, $y$ and $\lnot y$: four functions.
4. Everything else depends on both: $16 - 2 - 4 = 10$ (AND, OR, XOR, XNOR, NAND, NOR and the four implications). **Answer (b).**
5. Traps: 16 counts every function, and 12 forgets the constants.

### Check it by computer
```python
from itertools import product
count = 0
for tt in product([0, 1], repeat=4):
    f = lambda a, b: tt[2 * a + b]
    d1 = any(f(a, b) != f(1 - a, b) for a in (0, 1) for b in (0, 1))
    d2 = any(f(a, b) != f(a, 1 - b) for a in (0, 1) for b in (0, 1))
    count += d1 and d2
print(count)  # 10
```

### Sources
- [Lesson: Boolean algebra and K-maps](/lessons/boolean-algebra-k-maps)
- [Wikipedia: Boolean function](https://en.wikipedia.org/wiki/Boolean_function)

## A2 | mcq | Probability · linearity of expectation | a | m=3 neg=1 part=A
There are $m$ clauses over the Boolean variables $x_1,\dots,x_n$. Each clause is an OR of exactly 3 distinct literals (a literal is $x_i$ or $\lnot x_i$), and no clause contains a variable together with its negation. An assignment is chosen uniformly at random from all $2^n$ assignments, and $K$ is the number of clauses it satisfies. What is the expected value of $K$?
- $7m/8$
- $mn/8$
- $n/3$
- it cannot be found without knowing the clauses

### Method 1: Shortcut, one clause at a time
1. A clause with three literals on three different variables is false only when all three literals are false. Each literal is false with probability $1/2$, independently, so the clause fails with probability $1/8$.
2. So each clause is satisfied with probability $7/8$.
3. Write $K$ as a sum of $m$ indicator variables, one per clause. Expectation is linear even when the clauses share variables, so $E[K] = 7m/8$. **Answer (a).**
4. Why (d) is tempting: the clauses are not independent. But linearity of expectation never needs independence.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Wikipedia: MAX-3SAT, random assignment](https://en.wikipedia.org/wiki/Maximum_satisfiability_problem)

## A3 | mcq | Discrete mathematics · floor function and counting | c | m=3 neg=1 part=A
For $N\ge1$ let $S_N = \{i\in\{1,\dots,N\} : \lfloor (i-1)/2\rfloor < \lfloor i/2\rfloor\}$ and $T_N = \{i\in\{1,\dots,N\} : \lfloor (i-1)/3\rfloor < \lfloor i/3\rfloor\}$. Which number is closest to $|S_N\cup T_N|$?
- $N/6$
- $N/3$
- $2N/3$
- $5N/6$

### Method 1: Shortcut, the floor jumps exactly at multiples
1. $\lfloor i/k\rfloor$ goes up by one exactly when $i$ is a multiple of $k$, and stays the same otherwise. So $S_N$ is the set of even numbers up to $N$ and $T_N$ is the set of multiples of 3.
2. Inclusion and exclusion: $|S_N\cup T_N| \approx N/2 + N/3 - N/6 = 2N/3$ (the overlap is the multiples of 6). **Answer (c).**
3. Traps: $N/6$ is only the overlap, and $5N/6$ adds the two sets without removing it.

### Check it by computer
```python
for N in (600, 6000):
    S = {i for i in range(1, N + 1) if (i - 1) // 2 < i // 2}
    T = {i for i in range(1, N + 1) if (i - 1) // 3 < i // 3}
    print(N, len(S | T), 2 * N / 3)
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Wikipedia: Inclusion–exclusion principle](https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle)

## A4 | mcq | Probability · expectation from tail sums | b | m=3 neg=1 part=A
A random variable $X$ takes values in $\{1,2,\dots,99\}$ with an unknown distribution, but it is known that $\Pr[X=i] = \Pr[i+X=100]$ for every $i\le 50$. What is $\sum_{i=1}^{99}\Pr[X\ge i]$?
- 2
- 50
- 75
- it cannot be found from this data

### Method 1: Shortcut, the tail sum is the mean, and the mean is the centre
1. For a variable with values in $\{1,2,\dots\}$, $\sum_{i\ge1}\Pr[X\ge i] = E[X]$: the value $k$ is counted once for each $i = 1,\dots,k$.
2. The condition says $\Pr[X=i] = \Pr[X = 100-i]$, so the distribution is symmetric about 50.
3. A distribution symmetric about 50 has mean 50 (pair $i$ with $100-i$; each pair averages 50). **Answer (b).**
4. Why (d) fails: the distribution itself is unknown, but the symmetry alone fixes the mean.

### Method 2: Pair the terms directly
1. $E[X] - 50 = \sum_i (i-50)\Pr[X=i]$.
2. The terms for $i$ and $100-i$ are $(i-50)p$ and $(50-i)p$ with the same $p$, so they cancel, and the term $i = 50$ is zero. So $E[X] = 50$.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Wikipedia: Expected value, tail sum formula](https://en.wikipedia.org/wiki/Expected_value)

## A5 | mcq | Theory of computation · closure of regular languages | d | m=3 neg=1 part=A
Which statement about regular languages is true?
- they are closed under countable union
- they are closed under union, finite or infinite
- they are closed under infinite union but not under infinite intersection
- they are closed under finite union but not under infinite union

### Method 1: Shortcut, every language is a countable union of singletons
1. The union of two regular languages is regular (build a product automaton, or join two regular expressions with $+$), so by induction any finite union is regular.
2. Every single string $\{w\}$ is a regular language. A non-regular language such as $\{0^k1^k : k\ge0\}$ is the countable union of its single strings.
3. So an infinite (even countable) union of regular languages need not be regular. **Answer (d).**
4. This kills (a), (b) and (c) at once, since each claims closure under some infinite union.

### Sources
- [Lesson: Pumping lemma and closure properties](/lessons/pumping-lemma-and-closure)
- [Wikipedia: Regular language, closure properties](https://en.wikipedia.org/wiki/Regular_language#Closure_properties)

## A6 | mcq | Theory of computation · deterministic finite automata | c | m=3 neg=1 part=A
Each option completes the sentence "A deterministic finite automaton cannot have ...". Which completed statement is FALSE?
- several transitions on the same letter out of the same state
- several transitions on the same letter between the same two states
- several transitions on the same letter coming into the same state
- a self-loop on a state together with transitions from that state to other states on the same letter

### Method 1: Shortcut, determinism restricts what leaves a state, not what enters
1. In a DFA, each state has exactly one outgoing transition for each letter. Nothing limits how many transitions arrive at a state.
2. Options (a), (b) and (d) all describe a state with two or more outgoing transitions on one letter, which a DFA cannot have. So those statements are true.
3. Many states may move to the same state $q$ on letter $a$; for example, in a DFA for "strings ending in $a$", every state goes to the accepting state on $a$. So "a DFA cannot have several transitions on the same letter into the same state" is false. **Answer (c).**

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Wikipedia: Deterministic finite automaton](https://en.wikipedia.org/wiki/Deterministic_finite_automaton)

## A7 | mcq | Theory of computation · countability | a | m=3 neg=1 part=A
A language over $\Sigma=\{0,1\}$ is a set of finite binary strings. What is the size of the class of all infinite languages over $\Sigma$?
- uncountably infinite
- finite
- countably infinite
- empty

### Method 1: Shortcut, all languages minus the finite ones
1. $\Sigma^*$ is countably infinite, so the set of all languages is its power set, which is uncountable (Cantor).
2. The finite languages form a countable set: list them by total length, finitely many at each length.
3. Removing a countable set from an uncountable set leaves an uncountable set. **Answer (a).**
4. Traps: (c) mixes up "each string is finite" with "the class is countable"; (b) and (d) fail because, for instance, $\Sigma^*$ itself is an infinite language.

### Sources
- [Lesson: Decidability](/lessons/decidability)
- [Wikipedia: Cantor's theorem](https://en.wikipedia.org/wiki/Cantor%27s_theorem)

## A8 | mcq | Graph theory · handshake lemma | a | m=3 neg=1 part=A
In a 4-regular graph on $n$ vertices, how many induced subgraphs on 9 vertices are 3-regular?
- 0
- $\binom{n}{9}$
- $n(n-1)\cdots(n-8)$
- $n^9$

### Method 1: Shortcut, a 3-regular graph on 9 vertices cannot exist
1. The sum of the degrees in any graph is twice the number of edges, so it is even.
2. A 3-regular graph on 9 vertices would have degree sum $9\times3 = 27$, which is odd.
3. So no graph at all on 9 vertices is 3-regular, induced subgraph or not, whatever $n$ is. **Answer (a).**
4. The 4-regularity of the big graph is a decoy.

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Wikipedia: Handshaking lemma](https://en.wikipedia.org/wiki/Handshaking_lemma)

## A9 | mcq | Graph theory · automorphisms | b | m=3 neg=1 part=A
An automorphism of a graph $G=(V,E)$ is a bijection $\varphi:V\to V$ with $(u,v)\in E$ exactly when $(\varphi(u),\varphi(v))\in E$. How many automorphisms does the cycle on $n\ge3$ vertices have?
- $n+1$
- $2n$
- $n!$
- none of the others

### Method 1: Shortcut, rotations and reflections
1. An automorphism of a cycle is fixed once we know where vertex 1 goes ($n$ choices) and which of its two neighbours vertex 2 goes to (2 choices): the rest of the cycle must then follow in order.
2. Every one of these $2n$ choices works: they are the $n$ rotations and $n$ reflections of a regular $n$-gon (the dihedral group). **Answer (b).**
3. Trap: $n!$ counts all bijections, but most of them break edges (for $n\ge4$).

### Check it by computer
```python
from itertools import permutations
for n in range(3, 8):
    E = {frozenset((i, (i + 1) % n)) for i in range(n)}
    c = sum(all(frozenset((p[a], p[b])) in E for a, b in map(tuple, E)) for p in permutations(range(n)))
    print(n, c, 2 * n)
```

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Wikipedia: Dihedral group](https://en.wikipedia.org/wiki/Dihedral_group)

## A10 | mcq | Combinatorics · distributing identical objects | b | m=3 neg=1 part=A
Two identical red balls and two identical blue balls are to be put into two bins, one white and one black (a bin may stay empty). In how many ways can this be done?
- 5
- 9
- 16
- 64

### Method 1: Shortcut, place each colour separately
1. The only thing that matters for the red balls is how many go into the white bin: 0, 1 or 2. That is 3 ways.
2. The same holds for the blue balls: 3 ways, chosen independently of the reds.
3. Multiply: $3\times3 = 9$. **Answer (b).**
4. Traps: 16 $=2^4$ treats all four balls as different; 64 treats the bins and balls as if order mattered in yet another way.

### Check it by computer
```python
print(sum(1 for red_white in range(3) for blue_white in range(3)))  # 9
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Wikipedia: Stars and bars](https://en.wikipedia.org/wiki/Stars_and_bars_(combinatorics))

## A11 | mcq | Graph theory · counting oriented graphs | c | m=3 neg=1 part=A
An oriented simple graph is a simple undirected graph in which each edge is given one of its two directions. How many oriented simple graphs are there on four (labelled) vertices with exactly two edges?
- 40
- 50
- 60
- 70

### Method 1: Shortcut, choose the edges, then their directions
1. Four vertices have $\binom42 = 6$ possible edges. Choosing two of them: $\binom62 = 15$ ways.
2. Each chosen edge can point either way: $2^2 = 4$ choices.
3. Total $15\times4 = 60$. **Answer (c).**
4. All four options are multiples of 10 far above the handful of shapes you get up to isomorphism, so the question means labelled vertices.

### Check it by computer
```python
from itertools import combinations
pairs = list(combinations(range(4), 2))
print(sum(4 for _ in combinations(pairs, 2)))  # 60
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Wikipedia: Orientation (graph theory)](https://en.wikipedia.org/wiki/Orientation_(graph_theory))

## A12 | mcq | Data structures · full binary trees | d | m=3 neg=1 part=A
A full binary tree is a rooted tree in which every node has 0 or 2 children. The height of a leaf is the number of edges from the root to it, and the height of a tree is the largest leaf height. Which statement is TRUE?
- there is a full binary tree with 31 leaves, all at height 5
- there is a rooted tree of height 3, in which every vertex has at most 3 children, with 41 vertices
- there is a full binary tree with 11 vertices and height 6
- there is a binary tree with 2 leaves and height 100

### Method 1: Shortcut, test each claim against a counting bound
1. (a) If every leaf of a full binary tree is at the same height $h$, every level is full and there are exactly $2^h$ leaves. For $h = 5$ that is 32, not 31. False.
2. (b) With at most 3 children per vertex and height 3, the most vertices possible is $1+3+9+27 = 40 < 41$. False.
3. (c) A full binary tree with $i$ internal nodes has $i+1$ leaves, so 11 vertices means 5 internal nodes. Each level below the root needs an internal node above it, so the height is at most 5. False.
4. (d) A binary tree (nodes may have one child) can be a path of 99 edges whose last node has two children: 2 leaves, height 100. True. **Answer (d).**

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)
- [Wikipedia: Binary tree, types](https://en.wikipedia.org/wiki/Binary_tree#Types_of_binary_trees)

## A13 | mcq | Set theory · membership and subsets | a | m=3 neg=1 part=A
Let $E = \{2, \{4,5\}, 4\}$. Consider the statements (i) $5\in E$, (ii) $\{5\}\in E$, (iii) $\{5\}\subset E$. Which of them are incorrect?
- all of them
- only (i)
- both (ii) and (iii)
- none of them

### Method 1: Shortcut, list the elements of $E$
1. $E$ has exactly three elements: the number 2, the set $\{4,5\}$ and the number 4.
2. (i) 5 is not one of them (it sits inside the element $\{4,5\}$, one level down). Incorrect.
3. (ii) The set $\{5\}$ is not one of them either. Incorrect.
4. (iii) $\{5\}\subset E$ would need $5\in E$, which fails by (i). Incorrect. **Answer (a).**
5. The trap is to "see" 5 inside $E$; membership looks only at the top level.

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Wikipedia: Element (mathematics)](https://en.wikipedia.org/wiki/Element_(mathematics))

## A14 | mcq | Probability · hypergeometric distribution | c | m=3 neg=1 part=A
A green bowl holds 5 apples, 3 of them contaminated; a red bowl holds 5 apples, 2 of them contaminated. The poison is weak: it takes about two contaminated apples to make someone seriously ill. You must either (i) eat two apples picked at random from the green bowl or (ii) eat three apples picked at random from the red bowl. Which is TRUE?
- (i) gives a strictly better chance of staying healthy than (ii)
- (ii) gives a strictly better chance of staying healthy than (i)
- both give the same chance of staying healthy
- none of the others

### Method 1: Shortcut, count the bad cases
1. You stay healthy unless you eat 2 or more contaminated apples.
2. (i) Two green apples: both are contaminated in $\binom32 = 3$ of the $\binom52 = 10$ equally likely pairs, so you stay healthy with probability $7/10$.
3. (ii) Three red apples: you get both contaminated ones when the third apple is one of the 3 good ones, which is 3 of the $\binom53 = 10$ triples, so again $7/10$. **Answer (c).**
4. The symmetry behind it: eating 3 red apples is the same as choosing the 2 you leave behind. You fall ill exactly when both left-behind apples are good, and the red bowl has 3 good apples, just as the green bowl has 3 bad ones.

### Method 2: The answer does not depend on the reading of "about two"
1. If even one contaminated apple made you ill, you would need all your apples clean.
2. (i): both clean in $\binom22 = 1$ of 10 pairs. (ii): all three clean in $\binom33 = 1$ of 10 triples. Equal again, $1/10$ each.

### Check it by computer
```python
from math import comb
from fractions import Fraction as F
def healthy(bad, total, draw, max_bad):
    return sum(F(comb(bad, b) * comb(total - bad, draw - b), comb(total, draw)) for b in range(max_bad + 1))
print(healthy(3, 5, 2, 1), healthy(2, 5, 3, 1))  # 7/10 7/10
print(healthy(3, 5, 2, 0), healthy(2, 5, 3, 0))  # 1/10 1/10
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Wikipedia: Hypergeometric distribution](https://en.wikipedia.org/wiki/Hypergeometric_distribution)

## A15 | mcq | Geometry · regular polygons in a circle | a | m=3 neg=1 part=A
An equilateral triangle, a square and a regular hexagon are all inscribed in the same circle. Which statement is TRUE?
- the hexagon has the largest area and the largest perimeter of the three
- the hexagon has a larger area but a smaller perimeter than the triangle
- the hexagon has a smaller area but a larger perimeter than the square
- the hexagon has the smallest area but the largest perimeter of the three

### Method 1: Shortcut, more sides hug the circle better
1. A regular $k$-gon inscribed in a circle of radius $r$ is made of $k$ triangles with apex angle $2\pi/k$: area $\tfrac{k}{2}r^2\sin(2\pi/k)$, perimeter $2kr\sin(\pi/k)$.
2. Both grow with $k$ towards the circle's $\pi r^2$ and $2\pi r$.
3. With $r = 1$: triangle area $1.299$, perimeter $5.196$; square $2$ and $5.657$; hexagon $2.598$ and $6$. The hexagon wins both. **Answer (a).**

### Check it by computer
```python
from math import sin, pi
for k in (3, 4, 6):
    print(k, round(k / 2 * sin(2 * pi / k), 4), round(2 * k * sin(pi / k), 4))
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Wikipedia: Regular polygon](https://en.wikipedia.org/wiki/Regular_polygon)

## A16 | mcq | Linear algebra · incidence matrix of a bipartite graph | c | m=3 neg=1 part=A
$G$ is a bipartite graph with parts $X$ and $Y$ and edge set $E$. Its vertex-edge incidence matrix $A$ has a row for each vertex and a column for each edge, with $a_{v,e} = 1$ if $v$ is an end of $e$ and 0 otherwise. Which statement is TRUE?
- the rank of $A$ is always $|X|+|Y|$
- the rank of $A$ exceeds $|X|+|Y|$ for some graphs
- the rank of $A$ is always less than $|X|+|Y|$
- the rank of $A$ equals $|X|+|Y|$ for some graphs and is less for others

### Method 1: Shortcut, one row combination always vanishes
1. Every edge has exactly one end in $X$ and one in $Y$, so each column has one 1 in the $X$ rows and one 1 in the $Y$ rows.
2. So (sum of the $X$ rows) minus (sum of the $Y$ rows) is the zero vector: the rows are linearly dependent.
3. Hence the rank is at most $|X|+|Y|-1$, for every bipartite graph (with no edges the rank is 0, which is smaller still). **Answer (c).**
4. (b) is impossible since the rank never exceeds the number of rows; (a) and (d) need a graph of full row rank, which step 2 rules out.

### Method 2: The exact rank
1. For an unsigned incidence matrix, the rank is the number of vertices minus the number of bipartite connected components.
2. A bipartite graph has at least one component, and all its components are bipartite, so the rank is always below $|X|+|Y|$.

### Check it by computer
```python
import numpy as np, random
random.seed(1)
full = 0
for _ in range(300):
    a, b = random.randint(1, 5), random.randint(1, 5)
    E = [(i, j) for i in range(a) for j in range(b) if random.random() < 0.5]
    if not E:
        continue
    M = np.zeros((a + b, len(E)))
    for c, (i, j) in enumerate(E):
        M[i, c] = M[a + j, c] = 1
    full += np.linalg.matrix_rank(M) >= a + b
print(full)  # 0: never full rank
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Wikipedia: Incidence matrix](https://en.wikipedia.org/wiki/Incidence_matrix)

## A17 | mcq | Group theory · order of a permutation | b | m=3 neg=1 part=A
The order of a permutation $\pi$ is the least $n\ge1$ with $\pi^n$ equal to the identity. If $\ell_1,\dots,\ell_k$ are the lengths of the cycles of $\pi$, its order is:
- $\gcd(\ell_1,\dots,\ell_k)$
- $\operatorname{lcm}(\ell_1,\dots,\ell_k)$
- $\max(\ell_1,\dots,\ell_k)$
- $\min(\ell_1,\dots,\ell_k)$

### Method 1: Shortcut, every cycle must come round together
1. Disjoint cycles commute, so $\pi^n$ is the product of the $n$th powers of the cycles.
2. A cycle of length $\ell$ returns to the identity exactly when $\ell$ divides $n$.
3. So $\pi^n$ is the identity exactly when every $\ell_i$ divides $n$; the least such $n$ is $\operatorname{lcm}(\ell_1,\dots,\ell_k)$. **Answer (b).**
4. Quick counterexample to the others: the permutation $(1\,2)(3\,4\,5)$ has order 6, not 1, 3 or 2.

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Wikipedia: Cyclic permutation, order](https://en.wikipedia.org/wiki/Permutation#Cycle_type)

## A18 | mcq | Algorithms · little-o in exponents | d | m=3 neg=1 part=A
The statement $f(n) = n^{2(1+o(1))}$ is equivalent to which of these?
- there exist $\epsilon>0$ and $n$ such that $f(n)/n^2\in[n^{-2\epsilon}, n^{2\epsilon}]$
- there exists $\epsilon>0$ such that for all sufficiently large $n$, $f(n)/n^2\in[n^{-2\epsilon}, n^{2\epsilon}]$
- for every $\epsilon>0$ there exists $n$ such that $f(n)/n^2\in[n^{-2\epsilon}, n^{2\epsilon}]$
- for every $\epsilon>0$ and all sufficiently large $n$, $f(n)/n^2\in[n^{-2\epsilon}, n^{2\epsilon}]$

### Method 1: Shortcut, unpack $o(1)$ as "eventually smaller than every $\epsilon$"
1. $f(n) = n^{2(1+g(n))}$ with $g(n)\to0$, so $f(n)/n^2 = n^{2g(n)}$.
2. $g(n)\to0$ means: for every $\epsilon>0$, for all large enough $n$, $-\epsilon\le g(n)\le\epsilon$.
3. That is exactly $n^{-2\epsilon}\le f(n)/n^2\le n^{2\epsilon}$ for every $\epsilon$ and all large $n$. **Answer (d).**
4. Why the others fail: (b) fixes one $\epsilon$, which allows $f(n) = n^{2.1}$; (a) and (c) ask only for one good $n$, which says almost nothing about $f$.

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Wikipedia: Big O notation, little-o](https://en.wikipedia.org/wiki/Big_O_notation#Little-o_notation)

## A19 | mcq | Algorithms · linear recurrences | c | m=3 neg=1 part=A
Let $T_n = 2T_{n-1} + T_{n-2}$ with $T_0 = 0$, $T_1 = 1$, and let $F_n$ be the $n$th Fibonacci number ($F_0 = 0$, $F_1 = 1$). Which statement is true?
- $T_n = O(2^n)$
- $T_n\le 2F_n$ for $n>2$
- $T_n > 2F_n$ for $n>2$
- $T_n = \Theta(F_n)$

### Method 1: Shortcut, compare the growth rates
1. The characteristic equation $r^2 = 2r+1$ gives $r = 1\pm\sqrt2$, so $T_n$ grows like $(1+\sqrt2)^n\approx 2.414^n$. (These are the Pell numbers $0,1,2,5,12,29,70,\dots$)
2. $F_n$ grows like $1.618^n$. So $T_n$ outgrows $2^n$ (kills (a)) and outgrows any constant times $F_n$ (kills (d)).
3. Small cases: $T_3 = 5 > 2F_3 = 4$, $T_4 = 12 > 6$, $T_5 = 29 > 10$. That kills (b) and supports (c).
4. Proof of (c): let $D_n = T_n - 2F_n$. Substituting the two recurrences gives $D_n = 2D_{n-1} + D_{n-2} + 2F_{n-1}$.
5. $D_3 = 1$ and $D_4 = 2\cdot1 + 0 + 2\cdot2 = 6$. From then on every term on the right is positive, so by induction $D_n>0$, that is $T_n > 2F_n$, for all $n>2$. **Answer (c).**

### Check it by computer
```python
T, F = [0, 1], [0, 1]
for n in range(2, 40):
    T.append(2 * T[-1] + T[-2]); F.append(F[-1] + F[-2])
print(all(T[n] > 2 * F[n] for n in range(3, 40)))   # True
print([round(T[n] / 2 ** n, 1) for n in (10, 20, 39)])  # grows without bound
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Wikipedia: Pell number](https://en.wikipedia.org/wiki/Pell_number)

## A20 | mcq | Number theory · prime-generating polynomials | b | m=3 neg=1 part=A
Suppose Euler wrote to Johann Bernoulli claiming that $x^2 - x + 41$ is prime for every natural number $x$. How should Bernoulli respond?
- agree
- disagree
- can't say
- probably true

### Method 1: Shortcut, plug in $x = 41$
1. At $x = 41$ the polynomial is $41^2 - 41 + 41 = 41^2 = 1681$, which is not prime.
2. One counterexample is enough to refute "for every $x$". **Answer (b).**
3. Why it is tempting: the values are prime for every $x$ from 0 to 40, a famous run. But no non-constant polynomial with integer coefficients is prime at every natural number.
4. Another counterexample: $x = 42$ gives $1763 = 41\times43$.

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Wikipedia: Formula for primes, Euler's polynomial](https://en.wikipedia.org/wiki/Formula_for_primes)

## A21 | mcq | Number theory · Fermat's little theorem | d | m=3 neg=1 part=A
For a prime $p>2$ and every natural number $n>1$, which polynomial is congruent modulo $p$ to $(n+x)^p$?
- $(1+x)$
- $(n+x^2)$
- $(np+x^p)$
- $(n+x^p)$

### Method 1: Shortcut, freshman's dream, then Fermat
1. In $(n+x)^p = \sum_k \binom pk n^{p-k}x^k$, every middle coefficient $\binom pk$ with $0<k<p$ is divisible by $p$. So modulo $p$, $(n+x)^p \equiv n^p + x^p$.
2. Fermat's little theorem gives $n^p\equiv n\pmod p$ for every integer $n$.
3. So $(n+x)^p\equiv n + x^p\pmod p$. **Answer (d).**
4. Why (c) fails: $np\equiv0\pmod p$, so (c) is just $x^p$, which is wrong unless $p$ divides $n$. (a) and (b) have the wrong degree.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
for p in (3, 5, 7):
    for n in (2, 3, 4):
        diff = sp.Poly(sp.expand((n + x) ** p - (n + x ** p)), x, modulus=p)
        print(p, n, diff.is_zero)  # True every time
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Wikipedia: Freshman's dream](https://en.wikipedia.org/wiki/Freshman%27s_dream)

## A22 | mcq | Graph theory · average degree | a | m=3 neg=1 part=A
A graph $G = (V,E)$ satisfies $|E| < 3|V| - 1729$. Which of these cannot be the average degree of its vertices?
- 6
- 5
- 4
- 3

### Method 1: Shortcut, average degree is $2|E|/|V|$
1. The average degree is $\dfrac{2|E|}{|V|} < \dfrac{6|V| - 3458}{|V|} = 6 - \dfrac{3458}{|V|} < 6$.
2. So it is always strictly less than 6. **Answer (a).**
3. The other values are possible: for example a 5-regular graph on 4000 vertices has $|E| = 10000 < 12000 - 1729$; 4- and 3-regular graphs on that many vertices work too.

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Wikipedia: Degree (graph theory)](https://en.wikipedia.org/wiki/Degree_(graph_theory))

## A23 | mcq | Number theory · counting with perfect squares | d | m=3 neg=1 part=A
How many pairs $(x,y)$ with $1\le x,y\le100$ make $x/y$ a natural number that is a perfect square?
- 117
- 125
- 143
- 153

### Method 1: Shortcut, sum over the square
1. $x/y = k^2$ means $x = k^2y$. For a fixed $k$, $y$ can be any of $1,\dots,\lfloor100/k^2\rfloor$, and then $x\le100$ automatically.
2. $k$ runs from 1 to 10. Sum: $100+25+11+6+4+2+2+1+1+1 = 153$. **Answer (d).**
3. Trap: forgetting $k = 1$ ($x = y$, 100 pairs) or stopping at $k = 7$ changes the count; none of the other options comes from a correct sum.

### Check it by computer
```python
from math import isqrt
print(sum(1 for x in range(1, 101) for y in range(1, 101)
          if x % y == 0 and isqrt(x // y) ** 2 == x // y))  # 153
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)
- [Wikipedia: Square number](https://en.wikipedia.org/wiki/Square_number)

## A24 | mcq | Linear algebra · Cayley-Hamilton theorem | b | m=3 neg=1 part=A
$A$ is a square matrix of size greater than 1, with characteristic polynomial $p_A(x) = \det(xI - A)$. A claimed proof that $p_A(A) = 0$ says: put $x = A$ in the definition to get $p_A(A) = \det(A - A) = 0$. Which is true?
- the argument is correct
- the argument is fallacious
- the argument is correct for a class of matrices
- none of the others

### Method 1: Shortcut, compare the types of the two sides
1. $p_A(A)$ is a matrix: the polynomial $p_A$ evaluated at $A$.
2. $\det(A-A)$ is a number, the determinant of the zero matrix. A matrix cannot equal a number, so the substitution makes no sense.
3. Inside $\det(xI-A)$ the variable $x$ is a scalar; replacing $x$ by a matrix gives $AI$ in a slot meant for $x\cdot I$, and the determinant is taken after the substitution rather than before. **Answer (b).**
4. Cayley-Hamilton is still true for every square matrix; it just needs a real proof (for example through the adjugate, $(xI-A)\operatorname{adj}(xI-A) = p_A(x)I$). So (c) is wrong too: the argument is not valid for any class, even when its conclusion holds.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Wikipedia: Cayley–Hamilton theorem, a bogus proof](https://en.wikipedia.org/wiki/Cayley%E2%80%93Hamilton_theorem#A_bogus_%22proof%22:_p(A)_=_det(AIn_%E2%88%92_A)_=_det(A_%E2%88%92_A)_=_0)

## A25 | mcq | Linear algebra · cost of Gaussian elimination | b | m=3 neg=1 part=A
For $m<n$, how many arithmetic operations does Gaussian elimination need, in the worst case, to bring an $m\times n$ real matrix to reduced row echelon form?
- $\Theta(mn)$
- $\Theta(m^2n)$
- $\Theta(mn^2)$
- $\Theta(m^2n^2)$

### Method 1: Shortcut, pivots times rows times columns
1. There are at most $m$ pivots, one per row (since $m<n$).
2. For each pivot, we clear its column in the other $m-1$ rows; each such row operation touches up to $n$ entries.
3. Total: $m\cdot(m-1)\cdot n = \Theta(m^2n)$ operations, and a dense matrix needs that many in the worst case. **Answer (b).**
4. Trap: $\Theta(mn^2)$ would count a pivot for every column, but there can be no more pivots than rows.

### Check it by computer
```python
def ops(m, n):
    count = 0
    for piv in range(m):           # one pivot per row
        count += n                 # scale the pivot row
        count += (m - 1) * 2 * n   # clear the column in every other row
    return count
for m, n in [(10, 100), (20, 100), (20, 200)]:
    print(m, n, ops(m, n), ops(m, n) / (m * m * n))  # ratio stays near 2
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Wikipedia: Gaussian elimination, computational efficiency](https://en.wikipedia.org/wiki/Gaussian_elimination#Computational_efficiency)

## B1 | long | Algorithms · median of two sorted arrays | - | m=8 part=B
You are given two sorted arrays $A$ and $B$, each holding $n$ distinct integers. For a sorted list of $N$ numbers the median is the element in position $\lceil N/2\rceil$ when $N$ is odd, and the average of the elements in positions $N/2$ and $N/2+1$ when $N$ is even. Give an $O(\log n)$ algorithm for the median of the union of $A$ and $B$, a list of $2n$ numbers that need not all be different.

### Method 1: Shortcut, binary search for the split
1. The union has $2n$ elements, so its median is the average of its $n$th and $(n+1)$th smallest elements.
2. The $n$ smallest elements of the union consist of the first $i$ elements of $A$ and the first $n-i$ of $B$, for some $0\le i\le n$. Call such an $i$ a correct split.
3. Use 0-based indices and treat $A[-1] = B[-1] = -\infty$ and $A[n] = B[n] = +\infty$. The split $i$ (with $j = n-i$) is correct exactly when $A[i-1]\le B[j]$ and $B[j-1]\le A[i]$: everything taken is at most everything left behind.
4. Binary search on $i$ in $[0,n]$: if $A[i-1] > B[j]$, we took too much of $A$, so move to smaller $i$; if $B[j-1] > A[i]$, we took too little of $A$, so move to larger $i$; otherwise stop.
5. At the correct split, the $n$th smallest is $\max(A[i-1], B[j-1])$ and the $(n+1)$th smallest is $\min(A[i], B[j])$. Return their average.
6. Each step halves the range of $i$, and each step costs $O(1)$, so the time is $O(\log n)$.

### Method 2: Why the search is monotone and always finds a split
1. As $i$ grows, $A[i-1]$ can only grow and $B[j] = B[n-i]$ can only shrink, so the test "$A[i-1] > B[j]$" is false for small $i$ and true for large $i$. The same holds in reverse for "$B[j-1] > A[i]$".
2. The two tests can never both be true: $A[i-1] > B[j]\ge B[j-1] > A[i]$ would contradict $A$ being sorted.
3. Let $i^*$ be the true number of elements of $A$ among the $n$ smallest (ties between $A$ and $B$ broken either way). At $i^*$ neither test fails, so a correct split exists and the binary search, which only discards values of $i$ that fail a test, reaches one.
4. Duplicates across the arrays cause no trouble: the tests use $\le$, so with $A[i-1] = B[j]$ either side may count as "taken".

### Check it by computer
```python
import random
def median2(A, B):
    n, INF = len(A), float('inf')
    lo, hi = 0, n
    while True:
        i = (lo + hi) // 2; j = n - i
        Al = A[i - 1] if i > 0 else -INF; Ar = A[i] if i < n else INF
        Bl = B[j - 1] if j > 0 else -INF; Br = B[j] if j < n else INF
        if Al <= Br and Bl <= Ar:
            return (max(Al, Bl) + min(Ar, Br)) / 2
        if Al > Br: hi = i - 1
        else: lo = i + 1
random.seed(7); ok = True
for _ in range(3000):
    n = random.randint(1, 8)
    A = sorted(random.sample(range(-20, 20), n)); B = sorted(random.sample(range(-20, 20), n))
    C = sorted(A + B); ok &= median2(A, B) == (C[n - 1] + C[n]) / 2
print(ok)  # True
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [MIT OCW 6.006: Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)

## B2 | long | Theory of computation · DFA for subsequences | - | m=8 part=B
Let $w = a_1a_2\cdots a_n$ be a word over an alphabet $\Sigma$. A subword of $w$ is any word $a_{i_1}a_{i_2}\cdots a_{i_m}$ with $m\le n$ and $i_1<i_2<\dots<i_m$ (the letters keep their order but need not be next to each other; $m = 0$ gives the empty word). Construct a deterministic finite automaton $M_w$ over $\Sigma$ that accepts exactly the subwords of $w$.

### Method 1: Shortcut, match each letter as early as possible
1. States: $q_0, q_1,\dots,q_n$ and one dead state $q_\bot$. State $q_i$ means "the input so far has been matched inside $a_1\cdots a_i$, with its last letter at position $i$, as early as possible". Start state $q_0$.
2. Transitions: from $q_i$ on letter $a$, go to $q_j$ where $j$ is the smallest index with $j>i$ and $a_j = a$. If there is no such $j$, go to $q_\bot$. The dead state loops to itself on every letter.
3. Accepting states: $q_0,\dots,q_n$; only $q_\bot$ rejects.
4. This is deterministic and complete: each state has exactly one move per letter. It has $n+2$ states.
5. Example: for $w = abba$, reading $ba$ goes $q_0\to q_2\to q_4$ (accept), while reading $aab$ goes $q_0\to q_1\to q_4\to q_\bot$ (reject).

### Method 2: Proof that it accepts exactly the subwords
1. If $M_w$ ends in some $q_j$ after reading $u$, the positions it visited are increasing and carry the letters of $u$, so $u$ is a subword.
2. Conversely, let $u = b_1\cdots b_m$ be a subword, embedded at positions $p_1<\dots<p_m$. Let $g_1<g_2<\dots$ be the positions the automaton chooses (greedy).
3. Claim: $g_t\le p_t$ for every $t$, so the automaton never falls into $q_\bot$. For $t = 1$, $g_1$ is the first occurrence of $b_1$, so $g_1\le p_1$.
4. If $g_{t-1}\le p_{t-1}$, then $p_t > p_{t-1}\ge g_{t-1}$ is a position after $g_{t-1}$ holding $b_t$, so the first such position $g_t$ exists and $g_t\le p_t$. By induction the claim holds, and $u$ is accepted.
5. Hence $L(M_w)$ is exactly the set of subwords of $w$.

### Check it by computer
```python
import random
def accepts(w, u):            # simulate M_w: q is the index of the state
    q = 0
    for a in u:
        j = w.find(a, q)      # first position >= q, i.e. after state q
        if j < 0:
            return False      # dead state
        q = j + 1
    return True
def is_subword(w, u):
    it = iter(w); return all(c in it for c in u)
random.seed(7); ok = True
for _ in range(3000):
    w = ''.join(random.choice('ab') for _ in range(random.randint(0, 7)))
    u = ''.join(random.choice('ab') for _ in range(random.randint(0, 7)))
    ok &= accepts(w, u) == is_subword(w, u)
print(ok)  # True
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Wikipedia: Subsequence](https://en.wikipedia.org/wiki/Subsequence)

## B3 | long | Logic · formulas built only from equivalence | - | m=8 part=B
Formulas are built from Boolean variables with connectives. A formula is valid if it is true under every assignment, and $\alpha\equiv\beta$ is true exactly when $\alpha$ and $\beta$ have the same truth value. Let $\alpha$ be a formula built from variables using only $\equiv$, for example $(x\equiv x)\equiv(y\equiv y)$. Prove that $\alpha$ is valid if and only if every variable occurs an even number of times in $\alpha$.

### Method 1: Shortcut, turn $\equiv$ into XOR
1. Write true as 1 and false as 0, and $\oplus$ for addition mod 2 (XOR). Then $a\equiv b$ has value $a\oplus b\oplus 1$.
2. Claim: if $\alpha$ has $t$ variable occurrences in total and $c_x$ occurrences of each variable $x$, then the value of $\alpha$ is $\Big(\bigoplus_x c_x\,x\Big)\oplus (t-1)$, all mod 2.
3. Proof by induction on $\alpha$. A single variable $x$: $t = 1$, value $x$. Correct.
4. If $\alpha = \beta\equiv\gamma$ with $t_\beta + t_\gamma = t$ occurrences, its value is $\big(X_\beta\oplus(t_\beta-1)\big)\oplus\big(X_\gamma\oplus(t_\gamma-1)\big)\oplus 1 = X_\alpha\oplus(t-1)$, where $X$ is the XOR part; the occurrence counts simply add. This proves the claim.
5. If every $c_x$ is even, the XOR part vanishes and $t$ (a sum of even numbers) is even, so $\alpha$ has value $t-1\equiv1$: true under every assignment. Valid.
6. If some $c_x$ is odd, flipping $x$ (and nothing else) flips the value of $\alpha$. So $\alpha$ is false under one of the two assignments: not valid.

### Method 2: The same idea in words
1. $\equiv$ is commutative and associative, so the brackets and the order of the variables do not change the truth value of $\alpha$.
2. Also $x\equiv x$ is always true, and "true $\equiv\beta$" has the same value as $\beta$. So pairs of equal variables cancel.
3. If every variable occurs an even number of times, everything cancels in pairs and $\alpha$ is true. If $x$ occurs an odd number of times, after cancelling we are left with $x\equiv\beta$ where $\beta$ does not contain $x$ (or just $x$ itself); fixing the other variables, this changes value with $x$, so it is not valid.

### Check it by computer
```python
import random, itertools
def rand_formula(v, size):
    if size == 1:
        return random.choice(v)
    k = random.randint(1, size - 1)
    return (rand_formula(v, k), rand_formula(v, size - k))
def ev(f, a):
    return a[f] if isinstance(f, str) else (ev(f[0], a) == ev(f[1], a))
def occ(f, c):
    if isinstance(f, str): c[f] = c.get(f, 0) + 1
    else: occ(f[0], c); occ(f[1], c)
    return c
random.seed(7); ok = True
for _ in range(2000):
    f = rand_formula('xyz', random.randint(1, 8)); c = occ(f, {})
    valid = all(ev(f, dict(zip('xyz', v))) for v in itertools.product([False, True], repeat=3))
    ok &= valid == all(x % 2 == 0 for x in c.values())
print(ok)  # True
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Wikipedia: Logical biconditional](https://en.wikipedia.org/wiki/Logical_biconditional)

## B4 | long | Theory of computation · regular languages between two others | - | m=8 part=B
$L_1$ and $L_2$ are regular languages with $L_1\subseteq L_2$ and $L_2\setminus L_1$ infinite. Show that there is a regular language $L$ with $L_1\subseteq L\subseteq L_2$ such that both $L\setminus L_1$ and $L_2\setminus L$ are infinite.

### Method 1: Shortcut, split the gap by length modulo $2\ell$
1. Let $R = L_2\setminus L_1 = L_2\cap\overline{L_1}$. Regular languages are closed under complement and intersection, so $R$ is regular, and it is infinite.
2. By the pumping lemma for the infinite regular language $R$, there are words $x,y,z$ with $\ell = |y|\ge1$ and $xy^iz\in R$ for every $i\ge0$.
3. Let $E = \{u : |u|\equiv|xz| \pmod{2\ell}\}$, the words whose length is in one residue class mod $2\ell$. $E$ is regular (a DFA counts the length mod $2\ell$).
4. Put $R_1 = R\cap E$ and $R_2 = R\setminus E$, both regular. $|xy^iz| = |xz| + i\ell$, so $xy^iz$ lies in $E$ when $i$ is even and outside $E$ when $i$ is odd. Hence $R_1$ and $R_2$ are both infinite.
5. Take $L = L_1\cup R_1$. It is regular, and $L_1\subseteq L\subseteq L_2$ because $R_1\subseteq R\subseteq L_2$.
6. Finally $L\setminus L_1 = R_1$ and $L_2\setminus L = R_2$, both infinite. ∎

### Method 2: Why not simply split by even and odd length?
1. The natural first try is $R\cap(\text{even lengths})$ and $R\cap(\text{odd lengths})$.
2. It can fail: if $R = (aa)^*$, the odd part is empty. Pumping hands us a family $xy^iz$ whose lengths step by exactly $\ell$, and splitting mod $2\ell$ is what guarantees that each piece gets infinitely many of them.

### Sources
- [Lesson: Pumping lemma and closure properties](/lessons/pumping-lemma-and-closure)
- [Wikipedia: Pumping lemma for regular languages](https://en.wikipedia.org/wiki/Pumping_lemma_for_regular_languages)

## B5 | long | Discrete mathematics · Helly's theorem on the line | - | m=8 part=B
$I_1, I_2,\dots,I_n$ ($n\ge2$) are open intervals on the real line, and every two of them intersect: $I_i\cap I_j\ne\emptyset$ for all $i,j$. Prove that $I_1\cap I_2\cap\dots\cap I_n\ne\emptyset$.

### Method 1: Shortcut, largest left end against smallest right end
1. Write $I_k = (a_k, b_k)$ with $a_k<b_k$ (ends may be $\pm\infty$). Let $a = \max_k a_k$, reached at $k = p$, and $b = \min_k b_k$, reached at $k = q$.
2. $I_p$ and $I_q$ intersect, so some $x$ has $a_p<x<b_q$. Hence $a<b$. (If $p = q$ this is just $a_p<b_p$.)
3. Pick any $c$ with $a<c<b$, say the midpoint. For every $k$, $a_k\le a<c<b\le b_k$, so $c\in I_k$.
4. So $c$ lies in all the intervals, and the intersection is non-empty. In fact it is exactly $(a,b)$. ∎

### Method 2: Induction, if you prefer
1. For $n = 2$ the statement is the hypothesis.
2. Given $n$ intervals, $J = I_{n-1}\cap I_n$ is again an open interval (two intersecting open intervals meet in an open interval).
3. $J$ meets every other $I_k$: by the case of three intervals, which Method 1 proves, $I_k\cap I_{n-1}\cap I_n\ne\emptyset$.
4. So $I_1,\dots,I_{n-2},J$ are $n-1$ pairwise intersecting open intervals, and the induction hypothesis finishes the proof.

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Wikipedia: Helly's theorem](https://en.wikipedia.org/wiki/Helly%27s_theorem)

## B6 | long | Algorithms · vertex cover on trees and near-trees | - | m=12 part=B
A vertex cover of a graph $G(V,E)$ is a set $S\subseteq V$ that contains at least one end of every edge. (a) Give a polynomial-time algorithm for a minimum vertex cover of a tree. (b) Suppose $G$ comes with a set $S\subset V$ of $k$ vertices such that deleting $S$ leaves a forest ($S$ is part of the input). Give an algorithm running in time $O(2^k\, n^{O(1)})$ that finds a minimum vertex cover of $G$.

### Method 1: Shortcut, dynamic programming on the tree, then guess the cover's part of $S$
1. (a) Root the tree anywhere. For each vertex $v$ compute two numbers for the subtree of $v$: $\mathrm{in}(v)$, the smallest cover that contains $v$, and $\mathrm{out}(v)$, the smallest cover that does not.
2. If $v$ is in the cover, each child $c$ is free to be in or out: $\mathrm{in}(v) = 1 + \sum_c \min(\mathrm{in}(c),\mathrm{out}(c))$.
3. If $v$ is not in the cover, every edge $vc$ forces its child into the cover: $\mathrm{out}(v) = \sum_c \mathrm{in}(c)$. A leaf has $\mathrm{in} = 1$, $\mathrm{out} = 0$.
4. Fill these in from the leaves up (post-order); the answer is $\min(\mathrm{in}(r),\mathrm{out}(r))$ at the root, and the cover itself is read off by remembering which option won. Time $O(n)$. For a forest, add up the trees.
5. (b) Let $C$ be an optimal cover. Guess $X = C\cap S$: try all $2^k$ subsets $X\subseteq S$.
6. For a guess $X$, the vertices of $S\setminus X$ are not in the cover, so every edge at them needs its other end in the cover. Reject $X$ if some edge joins two vertices of $S\setminus X$. Otherwise all neighbours of $S\setminus X$ in the forest $F = G - S$ are forced into the cover: call this set $Y$.
7. What is left uncovered are edges inside $F$ with neither end in $Y$, that is, the edges of the forest $F - Y$. Cover them optimally with part (a).
8. The cover for this guess is $X\cup Y\cup(\text{cover of }F-Y)$, of size $|X| + |Y| + \mathrm{vc}(F-Y)$. Output the smallest over all valid guesses.
9. Time: $2^k$ guesses, each costing $O(n+m)$ for the checks and the tree DP, so $O(2^k\cdot n^2)$, which is $O(2^k n^{O(1)})$.

### Method 2: Why part (b) is correct
1. Each guess produces a genuine cover: edges inside $S$ are covered because no edge lies inside $S\setminus X$; edges from $S\setminus X$ to $F$ are covered by $Y$; edges at $X$ are covered by $X$; edges inside $F$ are covered by $Y$ or by the forest cover.
2. For the guess $X = C\cap S$, the set $C$ must contain $Y$ (step 6), and $C\setminus(X\cup Y)$ covers the forest $F-Y$, so it has at least $\mathrm{vc}(F-Y)$ vertices. So this guess gives a cover no larger than $C$.
3. Hence the minimum over guesses is a minimum vertex cover. (Part (a) is the special case $k = 0$.)
4. A shortcut for (a) also exists: repeatedly put the parent of a leaf into the cover and delete both. But the DP is the version that plugs straight into part (b).

### Check it by computer
```python
import random, itertools
def forest_vc(adj, nodes):
    seen, total = set(), 0
    for r in nodes:
        if r in seen: continue
        order, parent, stack = [], {r: None}, [r]; seen.add(r)
        while stack:
            v = stack.pop(); order.append(v)
            for u in adj[v]:
                if u in nodes and u not in seen:
                    seen.add(u); parent[u] = v; stack.append(u)
        inc, exc = {}, {}
        for v in reversed(order):
            kids = [u for u in adj[v] if u in nodes and parent.get(u) == v]
            inc[v] = 1 + sum(min(inc[c], exc[c]) for c in kids)
            exc[v] = sum(inc[c] for c in kids)
        total += min(inc[r], exc[r])
    return total
def with_S(n, E, S):
    adj = {v: set() for v in range(n)}
    for u, v in E: adj[u].add(v); adj[v].add(u)
    F, best = set(range(n)) - S, None
    for r in range(len(S) + 1):
        for X in map(set, itertools.combinations(sorted(S), r)):
            out = S - X
            if any(v in out for u in out for v in adj[u]): continue
            Y = set().union(*[adj[u] & F for u in out]) if out else set()
            val = len(X) + len(Y) + forest_vc(adj, F - Y)
            best = val if best is None else min(best, val)
    return best
def brute(n, E):
    for r in range(n + 1):
        for C in map(set, itertools.combinations(range(n), r)):
            if all(u in C or v in C for u, v in E): return r
random.seed(3); ok = True
for _ in range(200):
    n = random.randint(2, 9); S = set(random.sample(range(n), min(random.randint(0, 3), n)))
    F = [v for v in range(n) if v not in S]; E = set()
    for i, v in enumerate(F[1:], 1):
        if random.random() < 0.8: E.add(tuple(sorted((v, random.choice(F[:i])))))
    for s in S:
        for v in range(n):
            if v != s and random.random() < 0.4: E.add(tuple(sorted((s, v))))
    ok &= with_S(n, list(E), S) == brute(n, list(E))
print(ok)  # True
```

### Sources
- [Lesson: Greedy, divide and conquer, dynamic programming](/lessons/greedy-divide-dp)
- [Lesson: NP-completeness](/lessons/np-completeness)
- [Wikipedia: Vertex cover, fixed-parameter tractability](https://en.wikipedia.org/wiki/Vertex_cover#Fixed-parameter_tractability)

## B7 | long | Algorithms · interval DP for non-crossing chords | - | m=12 part=B
$P$ is a set of $n$ points equally spaced on the unit circle. $S$ is a set of $m$ segments whose endpoints lie in $P$; different segments may share endpoints. Two segments are disjoint if they do not meet at all, not even at an endpoint. $D(m,n)$ is the size of a largest subset of $S$ in which every two segments are disjoint. (a) Derive a recurrence for $D(m,n)$. (b) Describe an algorithm that computes $D(m,n)$ in $O(mn)$ steps.

### Method 1: Shortcut, cut the circle open and use interval DP
1. Number the points $0,1,\dots,n-1$ around the circle and write each segment as $(i,j)$ with $i<j$. Points on a circle are in convex position, so two segments with four different endpoints meet exactly when their endpoints interleave: $i<k<j<l$ or $k<i<l<j$.
2. So a set of pairwise disjoint segments is a set of chords with no shared endpoints and no interleaving: on the line $0,\dots,n-1$ any two of them are nested or side by side, like matched brackets.
3. For $0\le i\le j\le n-1$ let $T(i,j)$ be the largest number of pairwise disjoint segments of $S$ with both ends in $\{i,\dots,j\}$; set $T(i,j) = 0$ when $i>j$.
4. Recurrence: either no chosen segment uses point $i$, or exactly one does, say $(i,k)$ with $k\le j$. In the second case every other chosen segment lies strictly inside $(i,k)$ or strictly to the right of $k$:
$$T(i,j) = \max\Big(T(i+1,j),\ \max_{(i,k)\in S,\ k\le j}\big(1 + T(i+1,k-1) + T(k+1,j)\big)\Big).$$
5. The answer is $D(m,n) = T(0,n-1)$.
6. (b) Fill the table for $i = n-1$ down to $0$ and, for each $i$, for $j = i$ up to $n-1$. Entry $(i,j)$ costs $O(1 + \deg(i))$, where $\deg(i)$ is the number of segments whose left end is $i$.
7. Total time $\sum_{i,j}(1+\deg(i)) = O(n^2 + n\sum_i\deg(i)) = O(n^2 + mn)$. Points that are not endpoints of any segment can be deleted first, leaving at most $2m$ points, so $n^2\le 2mn$ and the time is $O(mn)$.

### Method 2: Why the recurrence is right
1. Take an optimal set for $\{i,\dots,j\}$. If no segment in it touches $i$, it is a valid set for $\{i+1,\dots,j\}$, giving $T(i+1,j)$.
2. Otherwise exactly one segment $(i,k)$ touches $i$ (disjointness forbids two). Any other chosen segment $(x,y)$ avoids $i$ and $k$ and does not interleave with $(i,k)$, so it lies inside $\{i+1,\dots,k-1\}$ or inside $\{k+1,\dots,j\}$.
3. Segments from the two parts never meet each other (they are side by side), so the two parts are independent subproblems: $1 + T(i+1,k-1) + T(k+1,j)$.
4. Every combination the recurrence builds is a genuinely disjoint set, by the same reasoning in reverse, so the maximum is achieved and is correct.

### Check it by computer
```python
import random, itertools
def disjoint(s, t):
    (a, b), (c, d) = s, t
    if {a, b} & {c, d}: return False
    return (a < c < b) == (a < d < b)     # not interleaved
def brute(S):
    return max(r for r in range(len(S) + 1) for sub in itertools.combinations(S, r)
               if all(disjoint(x, y) for x, y in itertools.combinations(sub, 2)))
def dp(S, n):
    right = [[] for _ in range(n)]
    for a, b in S: right[a].append(b)
    T = [[0] * (n + 1) for _ in range(n + 2)]
    g = lambda i, j: T[i][j] if i <= j else 0
    for i in range(n - 1, -1, -1):
        for j in range(i, n):
            T[i][j] = max([g(i + 1, j)] + [1 + g(i + 1, k - 1) + g(k + 1, j) for k in right[i] if k <= j])
    return T[0][n - 1]
random.seed(7); ok = True
for _ in range(300):
    n = random.randint(2, 9)
    S = list({tuple(sorted(random.sample(range(n), 2))) for _ in range(random.randint(1, 8))})
    ok &= brute(S) == dp(S, n)
print(ok)  # True
```

### Sources
- [Lesson: Greedy, divide and conquer, dynamic programming](/lessons/greedy-divide-dp)
- [Wikipedia: Nussinov algorithm (the same interval recurrence)](https://en.wikipedia.org/wiki/Nussinov_algorithm)

## B8 | long | Graph theory · cycles, common neighbours and longest paths | - | m=12 part=B
Prove any two of the following, for a graph $G$. (a) $G$ contains a cycle $C$, and a path of length at least $k$ between two vertices of $C$; show that $G$ contains a cycle of length at least $\sqrt k$. (b) Every two distinct vertices $u,v$ have an odd number of common neighbours, $|N(u)\cap N(v)|$ odd; show that $G$ has an odd number of vertices. (c) If $G$ is connected, any two longest paths in $G$ share a vertex.

### Method 1: Shortcut, (a) cut the long path at the cycle
1. If $|C|\ge\sqrt k$ we are done, so suppose $|C|<\sqrt k$. Let $P$ be the path of length at least $k$ joining two vertices of $C$.
2. $P$ repeats no vertex, so it meets $C$ in at most $|C|$ vertices. These cut $P$ into at most $|C|-1<\sqrt k$ pieces, each joining two vertices of $C$ with no inner vertex on $C$.
3. The pieces have total length at least $k$, so one piece $Q$, from $x$ to $y$, has length more than $k/\sqrt k = \sqrt k$. In particular $Q$ has inner vertices, which lie off $C$.
4. $Q$ together with either arc of $C$ from $y$ back to $x$ is a cycle, of length more than $|Q| > \sqrt k$. ∎ (For $k\le1$ the cycle $C$ itself has length $3\ge\sqrt k$.)

### Method 2: (b) every degree is even, then count from one vertex
1. Fix a vertex $v$ and look at the graph $H$ induced on its neighbourhood $N(v)$. For $u\in N(v)$, the degree of $u$ inside $H$ is $|N(u)\cap N(v)|$, which is odd.
2. A graph has an even number of odd-degree vertices (handshake lemma), and every vertex of $H$ has odd degree, so $|N(v)| = \deg v$ is even. This holds for every $v$.
3. Now count pairs $(u,w)$ with $u\ne v$, $w\in N(u)\cap N(v)$ in two ways. By $u$: $\sum_{u\ne v}|N(u)\cap N(v)|$, a sum of $|V|-1$ odd numbers, which has the parity of $|V|-1$.
4. By $w$: each $w\in N(v)$ has $\deg w - 1$ neighbours other than $v$, so the count is $\sum_{w\in N(v)}(\deg w-1)$. Each term is odd (as $\deg w$ is even) and there are $\deg v$ terms, an even number, so the count is even.
5. Hence $|V|-1$ is even and $|V|$ is odd. ∎ (A single vertex is trivially odd; the friendship graphs, triangles sharing one vertex, are examples with 3, 5, 7, ... vertices.)

### Method 3: (c) two disjoint longest paths could be glued into a longer one
1. Suppose $P$ and $Q$ are longest paths, of length $L$, with no common vertex.
2. $G$ is connected, so take a shortest path $R$ from a vertex of $P$ to a vertex of $Q$; it has length at least 1 and meets $P$ only at its start $p$ and $Q$ only at its end $q$.
3. $p$ cuts $P$ into two parts, one of length at least $L/2$; likewise $q$ cuts $Q$ into two parts, one of length at least $L/2$.
4. Follow the longer part of $P$ into $p$, then $R$, then the longer part of $Q$ out of $q$. This is a path of length at least $L/2 + 1 + L/2 = L+1$, longer than a longest path. Contradiction, so $P$ and $Q$ share a vertex. ∎

### Check it by computer
```python
import itertools
# (b): search all graphs on up to 6 vertices where every pair has an odd number of common neighbours
for n in range(2, 7):
    E = list(itertools.combinations(range(n), 2)); found = 0
    for mask in range(1 << len(E)):
        N = [set() for _ in range(n)]
        for b, (u, v) in enumerate(E):
            if mask >> b & 1: N[u].add(v); N[v].add(u)
        found += all(len(N[u] & N[v]) % 2 == 1 for u, v in E)
    print(n, found)   # none for even n
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Wikipedia: Friendship theorem](https://en.wikipedia.org/wiki/Friendship_graph#Friendship_theorem)

## B9 | long | Algorithms · covering positives with positive intervals | - | m=12 part=B
$A[1..n]$ is an array of integers (positive, negative or zero). A positive interval is a block $A[i..j]$ of consecutive entries whose sum is greater than 0. Describe and analyse an algorithm for the minimum number of positive intervals needed to cover every positive entry of $A$. For example, for $A = (3,-5,7,-4,1,-8,3,-7,5,-9,5,-2,4)$ the answer is 3, using the blocks $(3,-5,7,-4,1)$ with sum 2, $(3,-7,5)$ with sum 1 and $(5,-2,4)$ with sum 7; if every entry is negative the answer is 0.

### Method 1: Shortcut, dynamic programming over the right end of the last interval
1. Prefix sums: $P[0] = 0$, $P[t] = A[1]+\dots+A[t]$, so $A[b..d]$ is positive exactly when $P[d] > P[b-1]$. Also precompute $\mathrm{Min}[t] = \min(P[0],\dots,P[t])$ and $\mathrm{next}(j)$, the first index after $j$ with a positive entry (or "none").
2. Tidy any optimal cover: drop an interval that lies inside another (fewer intervals). Then, sorted by start, the intervals also have increasing ends $d_1<d_2<\dots$. A positive entry at position $q$ with $d_{t-1}<q\le d_t$ is covered by interval $t$ itself: whichever interval covers it ends at or after $q$, so it is interval $t$ or a later one, and a later one starts after interval $t$ starts but at or before $q$, so interval $t$ (which runs on to $d_t\ge q$) contains $q$ too.
3. Let $\mathrm{cost}(d)$ be the fewest positive intervals that cover all positive entries in $A[1..d]$ with the last interval ending exactly at $d$; $\mathrm{cost}(0) = 0$.
4. To end the next interval at $d$ after a cover ending at $j<d$, the new interval $A[b..d]$ must start at or before $p = \mathrm{next}(j)$ (and we need $p\le d$), and be positive: some $b\le p$ has $P[b-1]<P[d]$, which is simply $\mathrm{Min}[p-1] < P[d]$. So
$$\mathrm{cost}(d) = 1 + \min\{\mathrm{cost}(j) : j<d,\ \mathrm{next}(j)\le d,\ \mathrm{Min}[\mathrm{next}(j)-1] < P[d]\}.$$
5. The answer is $\min\{\mathrm{cost}(j) : \text{no positive entry after } j\}$, which is 0 when $A$ has no positive entry.
6. Time: $O(n)$ for the preprocessing and $O(n)$ per value of $d$, so $O(n^2)$ in all, with $O(n)$ space.

### Method 2: Run the example by hand
1. The positive entries sit at positions 1, 3, 5, 7, 9, 11, 13.
2. Position 1 to 5: $3-5+7-4+1 = 2>0$ covers positions 1, 3, 5. Position 7 to 9: $3-7+5 = 1>0$ covers 7 and 9. Position 11 to 13: $5-2+4 = 7>0$ covers 11 and 13. Three intervals suffice.
3. Two cannot. A block containing positions 5 to 7 has sum at most (best block ending at 5, which is $7-4+1 = 4$) $+(-8)+$ (best block starting at 7, which is $3$) $= -1$. So no positive interval covers both position 5 and position 7.
4. The positives at 7, 9, 11, 13 cannot share one interval either: positions 7 to 13 add up to $-1$, and every extension to the left adds a negative amount (the best block ending at 6 is $7-4+1-8 = -4$). So the right-hand group needs at least 2 intervals, the left-hand group at least 1, and the minimum is 3.

### Check it by computer
```python
import random, itertools
def dp(A):
    n = len(A); P = [0]
    for x in A: P.append(P[-1] + x)
    Min = [P[0]]
    for t in range(1, n + 1): Min.append(min(Min[-1], P[t]))
    nxt = [None] * (n + 1)            # first positive position (1-based) after j
    for j in range(n - 1, -1, -1): nxt[j] = j + 1 if A[j] > 0 else nxt[j + 1]
    INF = float('inf'); cost = [INF] * (n + 1); cost[0] = 0
    for d in range(1, n + 1):
        for j in range(d):
            p = nxt[j]
            if cost[j] < INF and p is not None and p <= d and Min[p - 1] < P[d]:
                cost[d] = min(cost[d], cost[j] + 1)
    return min(cost[j] for j in range(n + 1) if nxt[j] is None)
def brute(A):
    n = len(A); pos = [i for i in range(n) if A[i] > 0]
    if not pos: return 0
    ints = [(i, j) for i in range(n) for j in range(i, n) if sum(A[i:j + 1]) > 0]
    for r in range(1, len(pos) + 1):
        for sub in itertools.combinations(ints, r):
            if all(any(i <= p <= j for i, j in sub) for p in pos): return r
print(dp([3, -5, 7, -4, 1, -8, 3, -7, 5, -9, 5, -2, 4]), dp([-1, -2, -3]))  # 3 0
random.seed(7)
print(all(dp(A) == brute(A) for A in ([random.randint(-6, 6) for _ in range(random.randint(1, 8))] for _ in range(300))))  # True
```

### Sources
- [Lesson: Greedy, divide and conquer, dynamic programming](/lessons/greedy-divide-dp)
- [Jeff Erickson, Algorithms, chapter on dynamic programming](https://jeffe.cs.illinois.edu/teaching/algorithms/)
