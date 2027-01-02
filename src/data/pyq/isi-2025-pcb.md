---
id: isi-2025-pcb
exam: isi-cmi
year: 2025
subject: Computer Science (M.Tech CS and M.Tech Cryptology and Security)
title: ISI Admission Test 2025, M.Tech CS and CrS, PCB (descriptive paper)
paper: https://admission.isical.ac.in/PreviousQuestion/MTech-CS-and-CrS-PCB-2025.pdf
source: official
status: unverified
key: ISI publishes this PCB paper but no answer key or model solutions, so every answer here is our own full solution. Programs, circuits and algorithms were run on test data, and the numerical answers were recomputed by computer.
marking: Two groups, each worth 100 marks. Group A (CS) has C1, a compulsory 20-mark question, and any five of C2 to C11 at 16 marks each. Group B (non-CS) has N1, a compulsory 20-mark question, and any five of N2 to N13 at 16 marks each. The extra engineering-science questions E1 to E9 come with no marks. Answers are written out in full with working; there is no negative marking.
notes: The file ISI posts for 2025 is headed "PCB Model Question Paper", with a note that it shows the format and that the real paper's difficulty and topic mix may differ; it ends with nine sample questions for the engineering-sciences part of the non-CS group, solved here as E1 to E9. Six questions appear in both groups with the same wording: N1 is C1, N2 is C2, N3 is C3, N7 is C5, N8 is C7 and N10 is C9. Each is solved once, under its C number. Questions are restated in our own words; the circuits of N12 and E8 and the plank of E1 are described in words. Two slips in the paper are handled openly: the sample output in C8 does not quite match its code, and N5 writes n in the ratio where the degree is m; each solution explains how it reads them. Open the official paper for the exact wording. Method 1 is the answer we would write in the hall; later methods give a second route or a computer check.
---

## C1 | long | Programming · rates of filling and draining (fill in the blanks) | - | m=20 part=CS
(This is also N1 in the non-CS group.)

A reservoir of capacity $L$ litres has $T$ taps and $D$ drains. Tap $i$ alone fills the empty reservoir in $t_i$ minutes (all drains closed), and drain $j$ alone empties the full reservoir in $d_j$ minutes (all taps closed). The pseudocode below starts with $X=Y=0$ and then:

```text
for i in 1..T:   X <- X + ___(I)___
for j in 1..D:   Y <- Y + ___(II)___
if X ___(III)___ Y
   then print "A partially empty reservoir never fills up if all taps and drains are kept open."
   else print "An initially empty reservoir fills up in ___(IV)___ minutes if all taps and drains are kept open."
if X ___(V)___ Y
   then print "A partially full reservoir never becomes empty if all taps and drains are kept open."
   else print "An initially full reservoir becomes empty in ___(VI)___ minutes if all taps and drains are kept open."
```

Fill in the six blanks so that every message printed is true. Write only the blank's number and your answer.

### Method 1: Shortcut, add rates, not times
1. **Work in "reservoirs per minute".** Tap $i$ fills one whole reservoir in $t_i$ minutes, so its rate is $1/t_i$ reservoir per minute. Drain $j$ removes $1/d_j$ reservoir per minute. Rates of things running at the same time add; times do not.
2. So the two loops should build the total inflow and outflow rates:
**(I) $1/t_i$** and **(II) $1/d_j$**. After the loops, $X=\sum_i 1/t_i$ and $Y=\sum_j 1/d_j$.
3. With everything open, the level changes at the net rate $X-Y$ reservoirs per minute. If $X-Y\le 0$ the level never rises, so a partly empty reservoir never fills. If $X=Y$ it stays where it is, which still means "never fills". So **(III) is $\le$**.
4. Otherwise $X>Y$ and an empty reservoir gains $X-Y$ of a reservoir each minute, so it is full after **(IV) $\dfrac{1}{X-Y}$** minutes.
5. In the same way a partly full reservoir never empties when the level never falls: **(V) is $\ge$**. Otherwise $Y>X$ and a full reservoir empties in **(VI) $\dfrac{1}{Y-X}$** minutes.
6. **Answer: (I) $1/t_i$, (II) $1/d_j$, (III) $\le$, (IV) $1/(X-Y)$, (V) $\ge$, (VI) $1/(Y-X)$.**

### Method 2: Check the units, and why $L$ is never used
1. If you prefer litres, tap $i$ delivers $L/t_i$ litres per minute and drain $j$ removes $L/d_j$. Then $X=L\sum 1/t_i$ and $Y=L\sum 1/d_j$, and the fill time becomes $L/(X-Y)$.
2. Both versions give the same number of minutes, because $L$ cancels. That is why $L$ can be ignored: the times $t_i$ and $d_j$ already refer to one full reservoir.
3. **Traps.** Adding the times ($X\leftarrow X+t_i$) is wrong: two taps together fill faster, not slower. Writing $<$ in (III) is also wrong: with $X=Y$ the else-branch would print the time $1/0$.
4. Example: taps of 10 and 15 minutes give $X=\tfrac1{10}+\tfrac1{15}=\tfrac16$; one drain of 30 minutes gives $Y=\tfrac1{30}$. Fill time $1/(\tfrac16-\tfrac1{30})=7.5$ minutes.

### Check it by computer
```python
from fractions import Fraction as F
def msgs(t, d):
    X = sum(F(1, x) for x in t); Y = sum(F(1, x) for x in d)
    fill = None if X <= Y else 1 / (X - Y)
    empty = None if X >= Y else 1 / (Y - X)
    return fill, empty
def simulate(t, d, level):
    # step the level (in reservoirs) in quarter minutes until it is full or empty
    rate = sum(F(1, x) for x in t) - sum(F(1, x) for x in d); time = 0
    while 0 < level < 1 and rate != 0 and time < 1000:
        level += rate / 4; time += F(1, 4)
    return float(time)
print(msgs([10, 15], [30]))            # fill in 15/2 minutes, never empties
print(msgs([20], [12, 30]))            # never fills, empties in 15 minutes
print(simulate([10, 15], [30], F(1, 10**9)))   # about 7.5 minutes, as the formula says
```

### Sources
- [Lesson: Time and work](/lessons/time-and-work)
- [Rate (mathematics)](https://en.wikipedia.org/wiki/Rate_(mathematics))

## C2 | long | Algorithms · maximum and minimum with few comparisons | - | m=16 part=CS
(This is also N2 in the non-CS group.)

There are $68$ balls that look the same, all of different weights, and a balance that compares any two balls in one weighing. Explain how to find both the heaviest and the lightest ball using at most $100$ weighings in total.

### Method 1: Shortcut, pair up first, then run two separate tournaments
1. **Pair them.** Split the 68 balls into 34 pairs and weigh each pair: $34$ weighings. In each pair call the heavier ball the winner and the lighter one the loser.
2. **The heaviest ball is a winner.** It beats its partner, so it is among the 34 winners. Find the heaviest of the 34 winners by a knock-out or by keeping a running champion: $33$ weighings (each weighing rules out one ball, and 33 balls must be ruled out).
3. **The lightest ball is a loser.** It loses to its partner, so it is among the 34 losers. Find the lightest of them: another $33$ weighings.
4. **Total:** $34+33+33=100$. **Answer: 34 pair weighings, 33 among the winners, 33 among the losers, exactly 100 weighings.**
5. **Why the naive way fails.** Finding the heaviest of 68 takes 67 weighings and the lightest of the remaining 67 another 66: 133 weighings, too many. Pairing first lets each weighing do two jobs: a ball that loses a pair is out of the race for heaviest, and a ball that wins is out of the race for lightest.

### Method 2: Why 100 is the best possible (the general count)
1. For $n$ balls with $n$ even the pairing method uses $\tfrac n2+2(\tfrac n2-1)=\tfrac{3n}{2}-2$ weighings; for $n=68$ that is $102-2=100$.
2. An adversary argument shows no method can do better. Give each ball two possible "labels": could still be the heaviest, could still be the lightest. At the start there are $2n$ labels and at the end only $2$ remain, so $2n-2$ labels must be removed.
3. A weighing of two untouched balls removes two labels (one from each); any other weighing can be answered so that it removes at most one new label. At most $n/2$ weighings can involve two untouched balls, so at least $n/2+(2n-2-n)=\tfrac{3n}{2}-2$ weighings are needed. So 100 is exactly the minimum for 68 balls.

### Check it by computer
```python
import random
def max_min(w):
    count = 0; winners = []; losers = []
    for i in range(0, len(w), 2):
        count += 1
        a, b = w[i], w[i + 1]
        (winners if a > b else losers).append(a); (losers if a > b else winners).append(b)
    hi = winners[0]
    for x in winners[1:]:
        count += 1; hi = x if x > hi else hi
    lo = losers[0]
    for x in losers[1:]:
        count += 1; lo = x if x < lo else lo
    return hi, lo, count
for _ in range(2000):
    w = random.sample(range(10**6), 68)
    hi, lo, c = max_min(w)
    assert hi == max(w) and lo == min(w) and c == 100
print("always correct, always exactly", c, "weighings")
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Selection algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Selection_algorithm)

## C3 | long | Algorithms · counting pairs across two sorted arrays | - | m=16 part=CS
(This is also N3 in the non-CS group.)

$A=(a_1,\dots,a_n)$ and $B=(b_1,\dots,b_m)$ are two arrays of numbers, each sorted in ascending order. Give an algorithm that counts the pairs $(i,j)$ with $1\le i\le n$, $1\le j\le m$ and $a_i>b_j$. Efficiency is measured by the number of comparisons between elements of $A$ and $B$; full credit needs $O(n+m)$ comparisons.

### Method 1: Shortcut, one pointer into $B$ that only moves forward
1. **Idea.** For each $a_i$, let $c_i$ be the number of entries of $B$ smaller than $a_i$. The answer is $c_1+c_2+\cdots+c_n$.
2. Because $A$ is sorted, $a_1\le a_2\le\cdots$, so $c_1\le c_2\le\cdots$: the boundary in $B$ only moves to the right. Keep one pointer $j$ into $B$ and never move it back.
```c
long count_pairs(const double A[], int n, const double B[], int m) {
    long total = 0;
    int j = 0;                          /* B[0..j-1] are all < A[i] */
    for (int i = 0; i < n; i++) {
        while (j < m && B[j] < A[i]) j++;
        total += j;                     /* c_i = j */
    }
    return total;
}
```
3. **Correctness.** Invariant: when `total += j` runs, $B[0..j-1]<A[i]$ and either $j=m$ or $B[j]\ge A[i]$. Since $B$ is sorted, every later entry is also $\ge A[i]$, so exactly $j$ entries are smaller: $j=c_i$. For the next $i$, $A[i+1]\ge A[i]$, so the entries already passed are still smaller and the pointer may start where it stopped.
4. **Counting comparisons.** Each comparison `B[j] < A[i]` either succeeds, and then $j$ grows (at most $m$ times in all), or fails, and then the while loop ends for this $i$ (at most once per $i$, so at most $n$ times). Total at most $n+m$ comparisons. **Answer: the two-pointer count, correct by the invariant, with at most $n+m$ comparisons.**
5. Equal values are handled correctly: the test is strict, so $b_j=a_i$ is not counted, as $a_i>b_j$ requires.

### Method 2: Merge view, and what the slower ways cost
1. The same count comes from merging $A$ and $B$ as in merge sort, putting $B$'s element first on ties. Each time an element of $A$ is output, add the number of $B$ elements already output. The merge makes at most $n+m-1$ comparisons.
2. Checking every pair costs $nm$ comparisons. Binary-searching each $a_i$ in $B$ costs about $n\log_2 m$, which is good when $n$ is tiny but not $O(n+m)$ in general.

### Check it by computer
```python
import random, bisect
def two_pointer(A, B):
    total = j = comps = 0
    for a in A:
        while j < len(B):
            comps += 1
            if B[j] < a: j += 1
            else: break
        total += j
    return total, comps
for _ in range(3000):
    A = sorted(random.randint(0, 30) for _ in range(random.randint(1, 15)))
    B = sorted(random.randint(0, 30) for _ in range(random.randint(1, 15)))
    t, c = two_pointer(A, B)
    assert t == sum(a > b for a in A for b in B) and c <= len(A) + len(B)
print(two_pointer([1, 4, 4, 9], [2, 4, 5]))   # (5, ...): pairs 4>2, 4>2, 9>2, 9>4, 9>5
print("all random tests agree")
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Merge algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Merge_algorithm)

## C4 | long | Data structures · values a min-heap can hold at each level | - | m=16 part=CS
Let $k\ge1$ and $n=2^k-1$. The numbers $X=\{1,2,\dots,n\}$ are arranged as a min-heap in a complete binary tree $T$ (so $T$ has $k$ full levels, and every node is smaller than its children).

(a) What is the smallest value that can be stored at a leaf of $T$? Prove it.

(b) The root is at level 1. What is the largest value that can be stored at level 2 of $T$? Prove it.

### Method 1: Shortcut, count how many values must lie above or below a node
1. **Heap fact.** In a min-heap, every node is smaller than all nodes in its subtree, and larger than all its ancestors.
2. **(a) Lower bound.** Every leaf is at level $k$, so it has $k-1$ ancestors, all smaller and all distinct. So the leaf holds at least the $k$-th smallest value: **leaf $\ge k$**.
3. **(a) It is reached.** Put $1,2,\dots,k$ on one root-to-leaf path, in order from the root. Fill the other $n-k$ nodes with $k+1,\dots,n$ in level order (left to right, top to bottom). Each off-path node has a parent that is either on the path (value $\le k$, smaller) or off the path and earlier in level order (smaller). So this is a valid heap with $k$ at a leaf. **Answer (a): $k$.**
4. **(b) Upper bound** ($k\ge2$). A node at level 2 is the root of a subtree with $2^{k-1}-1$ nodes, and the other $2^{k-1}-2$ nodes of that subtree hold larger values. At most $n-(2^{k-1}-2)$ can have that many larger values above it, so the value is at most $2^k-1-2^{k-1}+2=2^{k-1}+1$.
5. **(b) It is reached.** Root $1$. Give the left subtree the values $2,\dots,2^{k-1}$ and the right subtree the values $2^{k-1}+1,\dots,2^k-1$, each arranged in level order. Both subtrees are valid heaps and both exceed the root, so the right child holds $2^{k-1}+1$. **Answer (b): $2^{k-1}+1$** (for $k=1$ there is no level 2).
6. Small check: $k=2$ gives the heap $1;2,3$, with smallest leaf $2$ and largest level-2 value $3$. Both match.

### Method 2: The same bounds as "rank" arguments
1. Think of the value at a node as its rank among $1,\dots,n$. A node with $a$ ancestors and $s$ descendants must have rank at least $a+1$ and at most $n-s$.
2. For a leaf, $a=k-1$ and $s=0$: rank between $k$ and $n$. For a level-2 node, $a=1$ and $s=2^{k-1}-2$: rank between $2$ and $2^{k-1}+1$.
3. The constructions in Method 1 show that the end points are actually reached, so the bounds are exact. A brute-force search over all 80 heaps on $\{1,\dots,7\}$ ($k=3$) confirms $3$ and $5$.

### Check it by computer
```python
import itertools
def heaps(vals, size):                      # all min-heaps on vals in a perfect tree
    if size == 1: yield (vals[0],); return
    r, rest, h = vals[0], vals[1:], (size - 1) // 2
    for L in itertools.combinations(rest, h):
        R = [x for x in rest if x not in L]
        for lh in heaps(list(L), h):
            for rh in heaps(R, h):
                yield (r, lh, rh)
def leaves(t): return [t[0]] if len(t) == 1 else leaves(t[1]) + leaves(t[2])
for k in (2, 3):
    n = 2**k - 1; hs = list(heaps(list(range(1, n + 1)), n))
    print(k, len(hs), min(min(leaves(t)) for t in hs), max(max(t[1][0], t[2][0]) for t in hs))
# k=2: 2 heaps, 2, 3;  k=3: 80 heaps, 3, 5, matching k and 2^(k-1)+1
```

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)
- [Binary heap (Wikipedia)](https://en.wikipedia.org/wiki/Binary_heap)

## C5 | long | Graph theory · a path with as many vertices as colours | - | m=16 part=CS
(This is also N7 in the non-CS group.)

For a connected undirected graph $G$, let $\chi(G)$ be its chromatic number: the fewest colours needed to colour the vertices so that adjacent vertices differ. Prove that for every vertex $v$ of $G$ there is a path of length $\chi(G)-1$ starting at $v$. (A path of length $k$ is a sequence of $k+1$ distinct vertices $v_1,\dots,v_{k+1}$ with each $v_iv_{i+1}$ an edge.)

### Method 1: Shortcut, colour every vertex by its depth in a depth-first search tree from $v$
1. **Run depth-first search (DFS) from $v$.** Since $G$ is connected, DFS reaches every vertex and builds a spanning tree $T$ rooted at $v$. Let $\text{depth}(u)$ be the number of tree edges from $v$ to $u$, and let $d$ be the largest depth.
2. **Key DFS fact.** In an undirected graph, every edge of $G$ joins a vertex to one of its ancestors or descendants in a DFS tree; there are no "cross edges". (When DFS first looks along an edge $uw$ from $u$, either $w$ is new and becomes $u$'s child, or $w$ is already on the current stack, i.e. an ancestor of $u$; a finished vertex $w$ would have explored the edge $wu$ itself and made $u$ its descendant.)
3. **Depth is a proper colouring.** If $uw$ is an edge, one is a proper ancestor of the other, so their depths differ. So giving each vertex the colour $\text{depth}(u)\in\{0,1,\dots,d\}$ is a proper colouring with $d+1$ colours. Hence $\chi(G)\le d+1$, that is, $d\ge\chi(G)-1$.
4. **The path.** Take a vertex $u$ of depth $d$. The tree path $v=u_0,u_1,\dots,u_d=u$ consists of $d+1$ distinct vertices joined by edges of $G$: a path of length $d$ starting at $v$. Its first $\chi(G)-1$ edges form the required path. **Proved.**
5. Example: in the 5-cycle, $\chi=3$, and from any vertex you can walk 2 steps along the cycle; DFS from a vertex in fact finds a path through all 5 vertices.

### Method 2: Why a DFS tree and not any spanning tree, and tightness
1. A breadth-first search (BFS) tree would not do: in BFS, an edge can join two vertices at the *same* depth (in a triangle $v,a,b$, both $a$ and $b$ have depth 1), so depth is not a proper colouring there. DFS is chosen because it has no cross edges.
2. The proof gives more than asked: the longest path starting at $v$ is at least as long as the deepest branch of any DFS tree from $v$, and that depth plus one is at least $\chi(G)$. Equivalently, if every path from $v$ has length at most $\ell$, then $G$ can be coloured with $\ell+1$ colours.
3. The bound is tight: in the complete graph $K_n$, $\chi=n$ and the longest path has length exactly $n-1$. In a star with centre $c$, $\chi=2$, and from a leaf or from $c$ there is a path of length at least $1$, as promised.
4. Connectedness matters: in a graph made of a triangle and a separate single vertex $w$, $\chi=3$ but no path of length 2 starts at $w$.

### Check it by computer
```python
import itertools, random
def chromatic(n, E):
    for k in range(1, n + 1):
        for c in itertools.product(range(k), repeat=n):
            if all(c[a] != c[b] for a, b in E): return k
def longest_from(n, adj, v):
    best = 0
    def go(u, seen, L):
        nonlocal best; best = max(best, L)
        for w in adj[u]:
            if w not in seen: go(w, seen | {w}, L + 1)
    go(v, {v}, 0); return best
random.seed(7); tested = 0
while tested < 150:
    n = random.randint(2, 7)
    E = [e for e in itertools.combinations(range(n), 2) if random.random() < 0.45]
    adj = {u: [w for a, b in E for (x, w) in ((a, b), (b, a)) if x == u] for u in range(n)}
    seen = {0}; st = [0]
    while st:
        u = st.pop()
        for w in adj[u]:
            if w not in seen: seen.add(w); st.append(w)
    if len(seen) < n: continue                      # keep connected graphs only
    k = chromatic(n, E)
    assert all(longest_from(n, adj, v) >= k - 1 for v in range(n)); tested += 1
print(tested, "random connected graphs: every vertex starts a path of length chi-1")
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Lesson: Graph traversals](/lessons/graph-traversals)
- [Depth-first search (Wikipedia)](https://en.wikipedia.org/wiki/Depth-first_search)

## C6 | long | Computer organisation · a 32-bit floating-point format and its adder | - | m=16 part=CS
A 32-bit pattern $(p_{31},\dots,p_0)$ is read as a floating-point number. The sign is $s=p_{31}$ ($0$ positive, $1$ negative). The 8 bits $(p_{30},\dots,p_{23})$ are an exponent with bias 127: if they represent the integer $e$, the factor is $2^{e-127}$; the all-zero and all-one exponent patterns are not valid. The 23 bits $m=(p_{22},\dots,p_0)$ are a mantissa read as $1.m$, with the leading 1 not stored. So the value is $(-1)^s\times2^{e-127}\times1.m$. For example, the pattern 1 10110110 01100000000000000000000 is $-1.011_2\times2^{182-127}=-1.375\times2^{55}$.

(a) Suggest how to represent zero. (b) Describe the largest positive value. (c) Describe the smallest non-zero positive value. (d) For two such patterns $x$ and $y$, design a digital circuit that adds them.

### Method 1: Shortcut, use the forbidden exponent patterns, then unpack, align, add, normalise, round
1. **(a) Zero.** With a hidden leading 1, no valid pattern has value 0 (the smallest magnitude is $1.0\times2^{1-127}$). So reserve one of the invalid patterns: **exponent 00000000 with mantissa all 0s means zero** (sign 0 for $+0$, and sign 1 can be read as $-0$ or forbidden). This is what IEEE 754 single precision does.
2. **(b) Largest positive.** Sign 0, the largest valid exponent $11111110=254$, mantissa all 1s:
$$\left(2-2^{-23}\right)\times2^{254-127}=\left(2-2^{-23}\right)\times2^{127}\approx3.4028\times10^{38}.$$
3. **(c) Smallest positive.** Sign 0, the smallest valid exponent $00000001=1$, mantissa all 0s: $1.0\times2^{1-127}=2^{-126}\approx1.1755\times10^{-38}$. (IEEE 754 also has "subnormal" numbers down to $2^{-149}$, but they use the all-zero exponent, which this question forbids.)
4. **(d) Adder, stage 1: unpack and compare.** Split each input into sign, exponent, mantissa and put back the hidden 1 to get 24-bit significands $M_x,M_y$. An 8-bit subtractor computes $e_x-e_y$; its sign (and a significand comparator when the exponents are equal) drives multiplexers that swap the inputs so that $x$ has the larger magnitude.
5. **Stage 2: align.** A barrel shifter moves $M_y$ right by $d=e_x-e_y$ places. Three extra bits are kept to the right: guard, round, and a "sticky" bit that is the OR of everything shifted out. If $d>26$, $M_y$ shrinks to the sticky bit alone.
6. **Stage 3: add or subtract.** If the signs agree, a 27-bit adder forms $M_x+M_y$; if they differ, the same adder forms $M_x-M_y$ (add the two's complement). The result's sign is the sign of $x$, the larger input. An all-zero result (exact cancellation) is sent straight to the zero pattern.
7. **Stage 4: normalise.** A carry out of the top means the sum is in $[2,4)$: shift right one place and add 1 to the exponent. After a subtraction the result may start with zeros: a leading-zero counter drives a left shift, and the count is subtracted from the exponent.
8. **Stage 5: round and pack.** Use the guard, round and sticky bits to round to the nearest value, ties to even; if rounding carries out (1.111…1 + 1 ulp), shift right again and increment the exponent. If the exponent reaches 255, raise **overflow**; if it drops to 0 or below, raise **underflow** (or flush to zero). Drop the hidden 1 and output $s$, $e$, $m$. **Answer: zero as exponent 0 with mantissa 0; largest $(2-2^{-23})2^{127}$; smallest $2^{-126}$; adder = unpack, compare and swap, align, add or subtract, normalise, round, pack.**

### Method 2: Check the example and the extremes by arithmetic
1. Example in the question: exponent $10110110_2=182$, so the factor is $2^{55}$; mantissa $011$ gives $1.011_2=1+\tfrac14+\tfrac18=1.375$; sign 1. Value $-1.375\times2^{55}$, as stated.
2. Largest: $1.11\ldots1_2$ with 23 ones after the point is $2-2^{-23}$; times $2^{127}$ is $3.4028235\times10^{38}$, the same as the largest IEEE single value.
3. Smallest: $2^{-126}=1.1754944\times10^{-38}$, the smallest normal IEEE single value. The gap between this and 0 is why IEEE added subnormals; in this question's format, results below it must underflow.

### Check it by computer
```python
import numpy as np, random, struct
def fadd(x, y):                 # bit-level model of the adder described above
    if x & 0x7FFFFFFF == 0: return y
    if y & 0x7FFFFFFF == 0: return x
    sx, ex, Mx = x >> 31, (x >> 23) & 255, (1 << 23) | (x & 0x7FFFFF)
    sy, ey, My = y >> 31, (y >> 23) & 255, (1 << 23) | (y & 0x7FFFFF)
    if (ex, Mx) < (ey, My): sx, ex, Mx, sy, ey, My = sy, ey, My, sx, ex, Mx   # swap
    d = ex - ey; Mx, My = Mx << 3, My << 3                                  # guard, round, sticky
    My = (1 if My else 0) if d > 26 else (My >> d) | (1 if My & ((1 << d) - 1) else 0)
    M = Mx + My if sx == sy else Mx - My
    if M == 0: return 0
    e = ex
    if M >> 27: M = (M >> 1) | (M & 1); e += 1                               # carry out
    while not M >> 26: M <<= 1; e -= 1                                       # leading zeros
    low, M = M & 7, M >> 3
    if low > 4 or (low == 4 and M & 1): M += 1                               # nearest, ties to even
    if M >> 24: M >>= 1; e += 1
    assert 0 < e < 255
    return (sx << 31) | (e << 23) | (M & 0x7FFFFF)
f32 = lambda p: np.frombuffer(struct.pack('>I', p), '>f4')[0]
bits = lambda f: struct.unpack('>I', struct.pack('>f', f))[0]
random.seed(1)
for _ in range(30000):
    a = random.getrandbits(1) << 31 | random.randint(60, 190) << 23 | random.getrandbits(23)
    b = random.getrandbits(1) << 31 | (((a >> 23) & 255) + random.randint(-3, 3)) << 23 | random.getrandbits(23)
    ref = bits(float(np.float32(f32(a)) + np.float32(f32(b)))) & (0xFFFFFFFF if f32(a) + f32(b) != 0 else 0)
    assert fadd(a, b) == ref
print("30000 additions agree with IEEE single precision")
print(-1.375 * 2**55 == float(f32(0b1_10110110_01100000000000000000000)))   # True
print((2 - 2**-23) * 2**127, 2.0**-126)     # 3.4028234663852886e+38 1.1754943508222875e-38
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)
- [Single-precision floating-point format (Wikipedia)](https://en.wikipedia.org/wiki/Single-precision_floating-point_format)

## C7 | long | Theory of computation · an automaton, and a non-regular language | - | m=16 part=CS
(This is also N8 in the non-CS group.)

Over the alphabet $\Sigma=\{0,1\}$:

(a) Design a finite automaton accepting $A=\{0^kw0^k\mid k\ge1,\ w\in\Sigma^*\}$.

(b) Show that no finite automaton accepts $B=\{0^k1w0^k\mid k\ge1,\ w\in\Sigma^*\}$.

### Method 1: Shortcut, $A$ is just "starts and ends with 0, length at least 2"; pump $B$ up
1. **(a) Simplify $A$.** If $x=0^kw0^k$ with $k\ge1$, then $x$ starts with 0, ends with 0 and has length at least 2. Conversely, such an $x$ is $0\cdot w\cdot0$, which is the case $k=1$. So $A=\{x : |x|\ge2,\ x\text{ starts with }0\text{ and ends with }0\}$.
2. **(a) The automaton.** Four states: $S$ (start), $P$ (first symbol was 0, and the string so far is "0" or ends in 1), $F$ (first symbol was 0, length at least 2, ends in 0; accepting), $D$ (dead).
$$S\xrightarrow{0}P,\quad S\xrightarrow{1}D,\quad P\xrightarrow{0}F,\quad P\xrightarrow{1}P,\quad F\xrightarrow{0}F,\quad F\xrightarrow{1}P,\quad D\xrightarrow{0,1}D.$$
Note that "0" alone ends at $P$ and is rejected, as it should be ($k\ge1$ forces two zeros).
3. **(b) Pumping lemma.** Suppose a DFA with $p$ states accepts $B$. Take $s=0^p\,1\,0^p\in B$ ($k=p$, $w$ empty). The lemma gives $s=xyz$ with $|xy|\le p$ and $|y|=j\ge1$, so $y=0^j$ lies in the first block, and $xy^iz\in B$ for all $i\ge0$.
4. **Pump up.** $xy^2z=0^{p+j}\,1\,0^p$. In any string $0^k1w0^k$, the $k$ is forced to be the number of zeros before the first 1, so here $k=p+j$. The string would have to end in $0^{p+j}$, but after its only 1 there are just $p<p+j$ zeros. So $xy^2z\notin B$, a contradiction. **No finite automaton accepts $B$.**
5. **Trap.** Pumping *down* does not work: $0^{p-j}10^p$ is in $B$ (take $k=p-j$ and $w=0^j$). Choose the direction that breaks the count.

### Method 2: (b) by Myhill–Nerode, and (a) is minimal
1. The strings $0^i$ for $i=1,2,3,\dots$ are pairwise distinguishable for $B$: for $i<j$, the suffix $10^i$ gives $0^i10^i\in B$ but $0^j10^i\notin B$ (it needs $k=j$ and only $i$ zeros follow the 1). Infinitely many classes, so $B$ is not regular.
2. For (a), the four states are pairwise distinguishable: $F$ accepts the empty suffix and the others do not; $S$ and $P$ are separated by the suffix "0" (from $P$ it leads to $F$, from $S$ only to $P$); $D$ accepts nothing. So no smaller DFA exists.

### Check it by computer
```python
import itertools, re
delta = {('S','0'):'P', ('S','1'):'D', ('P','0'):'F', ('P','1'):'P',
         ('F','0'):'F', ('F','1'):'P', ('D','0'):'D', ('D','1'):'D'}
def dfa(x):
    q = 'S'
    for c in x: q = delta[q, c]
    return q == 'F'
inA = lambda x: any(re.fullmatch('0' * k + '[01]*' + '0' * k, x) for k in range(1, len(x) + 1))
inB = lambda x: any(re.fullmatch('0' * k + '1[01]*' + '0' * k, x) for k in range(1, len(x) + 1))
strings = [''.join(t) for n in range(13) for t in itertools.product('01', repeat=n)]
print(all(dfa(x) == inA(x) for x in strings))                     # True: the DFA accepts exactly A
print([inB('0' * i + '1' + '0' * 3) for i in range(1, 6)])         # only i <= 3 accepted
print(inB('0' * 5 + '1' + '0' * 5), inB('0' * 7 + '1' + '0' * 5))  # True False: pumping up leaves B
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Lesson: Pumping lemma and closure](/lessons/pumping-lemma-and-closure)
- [Myhill–Nerode theorem (Wikipedia)](https://en.wikipedia.org/wiki/Myhill%E2%80%93Nerode_theorem)

## C8 | long | Operating systems · race conditions and ordering processes with semaphores | - | m=16 part=CS
Twenty cooperating processes $P_1,\dots,P_{20}$ share an integer `X`, initially 0. Process $P_i$ calls `do_something(i)`:
```c
shared int X = 0;
void do_something(int i) {
    printf("%d %d", i, X);
    X = X + i;
}
```
(a) What is the smallest possible final value of `X`? Justify.

(b) Using semaphores, synchronise the processes so that the combined output is `1 1  2 3  3 6 ... 20 210`. (i) Declare and initialise the semaphores you need, in the style `shared semaphore S = 1;` or `shared semaphore mutex[m] = {0, 0, ..., 0};`. (ii) Rewrite the function body with `wait()` and `signal()` calls inserted so that the messages come out in this order.

### Method 1: Shortcut, a lost update leaves only the last writer's work; a chain of semaphores fixes the order
1. **(a) What `X = X + i` really is.** It compiles to three steps: load `X` into a register, add `i`, store the register back into `X`. A process can be pre-empted between the load and the store.
2. **A schedule giving 1.** $P_1$ loads `X` $=0$ and is pre-empted. $P_2,\dots,P_{20}$ then run completely, leaving `X` $=2+3+\cdots+20=209$. Finally $P_1$ resumes and stores its register value $0+1=1$, wiping out everything the others did. Final value $1$.
3. **Nothing smaller is possible.** The final value of `X` is written by the last store, made by some $P_i$, and equals (the value $P_i$ loaded) $+\,i$. Every value ever held by `X` is at least 0, so the final value is at least $0+i\ge1$. **Answer (a): 1.**
4. **(b)(i) Semaphores.** One semaphore per process, used as a baton passed along the chain; only $P_1$'s starts open:
```c
shared semaphore turn[20] = {1, 0, 0, ..., 0};   /* turn[i-1] lets P_i go */
```
5. **(b)(ii) Body.**
```c
void do_something(int i) {
    wait(turn[i-1]);              /* wait until P_(i-1) has finished */
    printf("%d %d", i, X);
    X = X + i;
    if (i < 20) signal(turn[i]);  /* hand the baton to P_(i+1) */
}
```
$P_i$ can pass its `wait` only after $P_{i-1}$ has signalled, which it does after finishing its print and update. So the processes run one at a time in the order $P_1,P_2,\dots,P_{20}$, whatever order the scheduler starts them in, and the update can no longer be lost (only one process is between its `wait` and `signal` at any time).
6. **A mismatch in the paper.** With the statements in the given order, $P_i$ prints `X` *before* adding $i$, so the chain prints `1 0  2 1  3 3 ... 20 190`. The sample output `1 1  2 3  3 6 ... 20 210` shows $1+2+\cdots+i$, the value *after* the update. To get exactly that output, keep the same semaphores and swap the two lines between `wait` and `signal` (update first, then print). **Answer (b): a chain `turn[20] = {1,0,...,0}`, `wait(turn[i-1])` before and `signal(turn[i])` after the critical part.**

### Method 2: Why one mutex is not enough, and other correct variants
1. A single `shared semaphore S = 1;` around the body prevents lost updates (the final value is then always 210) but not the *order*: the scheduler could still run $P_7$ before $P_3$.
2. A common variant uses 21 semaphores `s[0..20]` with `s[0] = 1`, $P_i$ doing `wait(s[i-1]) ... signal(s[i])`; the last `signal(s[20])` is harmless. Another uses one counter and a mutex with busy-waiting, which wastes CPU time. The baton chain is the simplest correct answer.

### Check it by computer
```python
import itertools, threading, random, time
# (a) every interleaving of load/store for 4 processes adding 1..4: smallest final value
def finals(n):
    best = None
    steps = [(i, s) for i in range(1, n + 1) for s in ('load', 'store')]
    for order in itertools.permutations(steps):
        if any(order.index((i, 'load')) > order.index((i, 'store')) for i in range(1, n + 1)): continue
        X, reg = 0, {}
        for i, s in order:
            if s == 'load': reg[i] = X
            else: X = reg[i] + i
        best = X if best is None else min(best, X)
    return best
print("smallest final X with 4 processes:", finals(4))          # 1
# (b) the baton chain, with processes started in random order
turn = [threading.Semaphore(1)] + [threading.Semaphore(0) for _ in range(19)]
X, out = 0, []
def do_something(i, update_first):
    global X
    turn[i - 1].acquire()
    if update_first: X += i; out.append((i, X))
    else: out.append((i, X)); X += i
    if i < 20: turn[i].release()
for update_first in (False, True):
    turn = [threading.Semaphore(1)] + [threading.Semaphore(0) for _ in range(19)]
    X, out = 0, []
    ts = [threading.Thread(target=do_something, args=(i, update_first)) for i in range(1, 21)]
    random.shuffle(ts); [t.start() for t in ts]; [t.join() for t in ts]
    print(out[:3], out[-1])   # as given: (1,0),(2,1),(3,3) ... (20,190); swapped: (1,1),(2,3),(3,6) ... (20,210)
```

### Sources
- [Lesson: Synchronisation](/lessons/synchronisation)
- [Semaphore (programming) (Wikipedia)](https://en.wikipedia.org/wiki/Semaphore_(programming))

## C9 | long | Digital logic · a 0, 3, 1, 2 counter with enable from J-K flip-flops | - | m=16 part=CS
(This is also N10 in the non-CS group.)

Design a synchronous counter with an input $E$ (Enable). When $E=1$ it steps through the sequence $0,3,1,2,0,3,1,2,\dots$ in binary on each clock; when $E=0$ it stays in its current state. Use only J-K flip-flops and as few AND, OR and NOT gates as possible, and argue that your gate count is minimal. Then change the circuit, keeping the same behaviour, so that it uses only universal gates.

### Method 1: Shortcut, read off which bit toggles: $Q_1$ always, $Q_0$ only when $Q_1=0$
1. **States.** Two flip-flops $Q_1Q_0$. With $E=1$: $00\to11\to01\to10\to00$.
2. **Which bits change?** $00\to11$: both toggle. $11\to01$: only $Q_1$. $01\to10$: both. $10\to00$: only $Q_1$. So $Q_1$ toggles on every enabled clock, and $Q_0$ toggles exactly when $Q_1=0$.
3. **J-K inputs.** A J-K flip-flop with $J=K=1$ toggles and with $J=K=0$ holds. So
$$J_1=K_1=E,\qquad J_0=K_0=E\cdot\overline{Q_1}.$$
When $E=0$ all four inputs are 0 and both flip-flops hold, as required.
4. **Circuit.** $E$ goes straight to $J_1$ and $K_1$. One 2-input AND gate takes $E$ and the $\overline{Q}$ output of flip-flop 1 (every J-K flip-flop provides $\overline Q$), and drives both $J_0$ and $K_0$. The outputs $Q_1Q_0$ read $0,3,1,2$. **Answer: one AND gate; $J_1=K_1=E$, $J_0=K_0=E\overline{Q_1}$.**
5. **Why one gate is the minimum.** Flip-flop 0 must hold when $E=0$, must set in state $00$ when $E=1$, and must stay 0 in state $10$ when $E=1$. So with $Q_0=0$, $J_0$ must equal 1 for $(E,Q_1)=(1,0)$ and 0 for $(1,1)$ and for $E=0$: that is the function $E\overline{Q_1}$, which is not a constant or a single available signal ($E$, $Q_1$, $\overline{Q_1}$, $Q_0$, $\overline{Q_0}$), as a short check of each one shows. So at least one gate is needed, and one suffices.
6. **Universal gates.** $E\overline{Q_1}=\overline{\overline{E\,\overline{Q_1}}}$: a 2-input NAND of $E$ and $\overline{Q_1}$ followed by a NAND used as an inverter (both inputs tied). With NOR gates instead: $E\overline{Q_1}=\overline{\overline E+Q_1}$, a NOR used as an inverter to make $\overline E$, then a NOR of $\overline E$ and $Q_1$. Either way two universal gates replace the single AND.

### Method 2: Excitation tables, done the long way
1. Next states with $E=1$: $Q_1^+=\overline{Q_1}$ (column $00,01,10,11\to1,1,0,0$) and $Q_0^+=\overline{Q_1\oplus Q_0}$ ($1,0,0,1$).
2. J-K excitation: for a $0\to1$ change $J=1,K=\times$; $1\to0$: $J=\times,K=1$; $0\to0$: $J=0,K=\times$; $1\to1$: $J=\times,K=0$.
3. For flip-flop 0 with $E=1$: state $00$ ($0\to1$) gives $J_0=1$; $01$ ($1\to0$) gives $K_0=1$; $10$ ($0\to0$) gives $J_0=0$; $11$ ($1\to1$) gives $K_0=0$. On a K-map in $(E,Q_1,Q_0)$, with $E=0$ forcing 0s, the 1s of $J_0$ sit at $E\overline{Q_1}\,\overline{Q_0}$ with a don't-care at $E\overline{Q_1}Q_0$, so $J_0=E\overline{Q_1}$; $K_0=E\overline{Q_1}$ likewise.
4. For flip-flop 1 the same tables give $J_1=K_1=E$. The design matches Method 1.

### Check it by computer
```python
def jk(q, j, k): return (j and not q) or (not k and q)    # J-K next state
def step(q1, q0, E):
    J1 = K1 = E
    J0 = K0 = E and not q1
    return int(jk(q1, J1, K1)), int(jk(q0, J0, K0))
q1 = q0 = 0; seq = []
for E in [1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1]:
    q1, q0 = step(q1, q0, E); seq.append(2 * q1 + q0)
print(seq)          # [3, 1, 2, 0, 0, 0, 3, 1, 2, 0, 3]: 0,3,1,2 repeating, held while E = 0
nand = lambda a, b: int(not (a and b))
print(all(nand(nand(E, 1 - q), nand(E, 1 - q)) == (E and 1 - q) for E in (0, 1) for q in (0, 1)))   # True
```

### Sources
- [Lesson: Sequential circuits](/lessons/sequential-circuits)
- [Flip-flop (electronics) (Wikipedia)](https://en.wikipedia.org/wiki/Flip-flop_(electronics))

## C10 | long | Computer networks · Hamming code for a 6-bit message | - | m=16 part=CS
The 6-bit message 101000 is sent with a Hamming code that corrects single-bit errors, using even parity.

(a) Find the codeword. (b) Flip the last bit of the codeword and show how the receiver corrects it. (c) Flip the first bit of the codeword and show how the receiver corrects it.

### Method 1: Shortcut, parity bits at positions 1, 2, 4, 8, and the syndrome names the bad position
1. **How many parity bits?** With $r$ parity bits and 6 data bits we need $2^r\ge6+r+1$. $r=3$ gives $8<10$; $r=4$ gives $16\ge11$. So the codeword has 10 bits.
2. **Layout** (positions numbered 1 to 10 from the left): parity bits at the powers of two, 1, 2, 4, 8; the data bits 1,0,1,0,0,0 in order at positions 3, 5, 6, 7, 9, 10.
3. **Parity bits** (even parity; $p_r$ checks every position whose binary number has the bit $r$ set):
- $p_1$ checks 1,3,5,7,9: data $1,0,0,0$, so $p_1=1$.
- $p_2$ checks 2,3,6,7,10: data $1,1,0,0$, so $p_2=0$.
- $p_4$ checks 4,5,6,7: data $0,1,0$, so $p_4=1$.
- $p_8$ checks 8,9,10: data $0,0$, so $p_8=0$.
4. **(a) Codeword:** positions 1 to 10 are $p_1p_2d_1p_4d_2d_3d_4p_8d_5d_6$ $=$ **1011010000**.
5. **(b) Last bit flipped:** received 1011010001. Recompute each check: $c_1$ (1,3,5,7,9) $=1+1+0+0+0$, even, so $0$; $c_2$ (2,3,6,7,10) $=0+1+1+0+1$, odd, so $1$; $c_4$ (4,5,6,7) $=1+0+1+0$, even, so $0$; $c_8$ (8,9,10) $=0+0+1$, odd, so $1$. Syndrome $c_8c_4c_2c_1=1010_2=10$: position 10 is wrong. Flip it back to get 1011010000, and read the data from positions 3,5,6,7,9,10: **101000**.
6. **(c) First bit flipped:** received 0011010000. Now only $c_1=0+1+0+0+0=1$ fails; the syndrome is $0001_2=1$, so position 1 (the parity bit $p_1$) is wrong. Flip it back; the data bits were never touched. **Answer: codeword 1011010000; syndromes 10 and 1 locate the two errors.**
7. **Convention.** Some books number the positions from the right. The method is the same, but the codeword is then written in the other order; state your convention in the answer.

### Method 2: The same code as a parity-check matrix
1. Column $j$ of the $4\times10$ matrix $H$ is the binary number $j$ (rows for the bits 8, 4, 2, 1). A word $c$ is a codeword exactly when $Hc^{T}=0$ over GF(2).
2. A single error at position $j$ adds the unit vector $e_j$, so the syndrome is $He_j^T=$ column $j$ $=$ the binary form of $j$. That is why the syndrome *is* the position number, and why all single errors are correctable: the ten columns are distinct and non-zero.
3. The computer check below builds $H$, confirms $H c^T=0$ for 1011010000, and recovers the message from every one of the ten possible single-bit errors.

### Check it by computer
```python
import numpy as np
data = [1, 0, 1, 0, 0, 0]
code = [0] * 11                                   # index 1..10
for pos, bit in zip([3, 5, 6, 7, 9, 10], data): code[pos] = bit
for p in (1, 2, 4, 8):
    code[p] = sum(code[j] for j in range(1, 11) if j & p and j != p) % 2
word = code[1:]
print(''.join(map(str, word)))                    # 1011010000
H = np.array([[(j >> r) & 1 for j in range(1, 11)] for r in (3, 2, 1, 0)])
print((H @ word % 2).tolist())                    # [0, 0, 0, 0]
def syndrome(w): return int(''.join(map(str, H @ w % 2)), 2)
for j in range(10):
    w = np.array(word); w[j] ^= 1
    s = syndrome(w); w[s - 1] ^= 1
    assert s == j + 1 and list(w) == word
bad_last = np.array(word); bad_last[9] ^= 1
bad_first = np.array(word); bad_first[0] ^= 1
print(syndrome(bad_last), syndrome(bad_first))    # 10 1
```

### Sources
- [Lesson: Data link layer](/lessons/data-link-layer)
- [Hamming code (Wikipedia)](https://en.wikipedia.org/wiki/Hamming_code)

## C11 | long | Databases · SQL self-join counting common products (fill in the blanks) | - | m=16 part=CS
A table `BOUGHT(CUST, PROD, QT)` has a row $(c,p,n)$ exactly when customer $c$ bought product $p$, in total quantity $n$. Fill in blanks (I) to (VII) so that the query below outputs `COMMON_PRODS`: for every pair of customers who bought at least one common product, the number of products both bought.
```text
select CUST1, CUST2, ___(I)___ as NUM
from (select ___(II)___ as CUST1, ___(III)___ as CUST2
      from ___(IV)___ as B1, ___(V)___ as B2
      where ___(VI)___) as T
group by ___(VII)___;
```
Example: for `BOUGHT` = (1,A,6), (2,A,8), (1,B,2), (1,C,2), (2,C,1), (3,B,9), (3,C,5), (4,B,2), the output is (1,2,2), (1,3,2), (1,4,1), (2,3,1), (3,4,1) as (CUST1, CUST2, NUM).

### Method 1: Shortcut, join the table with itself on the product, keep each pair once, count
1. **Pairs sharing a product.** Take two copies `B1` and `B2` of `BOUGHT` and keep the row pairs with the same product. Each such row pair is one product shared by customers `B1.CUST` and `B2.CUST`.
2. **Each unordered pair once, and no customer with itself.** Demand `B1.CUST < B2.CUST`. This removes $(c,c)$ and keeps only one of $(c,d)$ and $(d,c)$; the example output indeed lists only pairs with CUST1 < CUST2.
3. **Count per pair.** Group the surviving rows by the customer pair and count them. Since `(CUST, PROD)` appears at most once in `BOUGHT`, each shared product contributes exactly one row.
4. **Answer:**
**(I)** `count(*)`; **(II)** `B1.CUST`; **(III)** `B2.CUST`; **(IV)** `BOUGHT`; **(V)** `BOUGHT`; **(VI)** `B1.PROD = B2.PROD and B1.CUST < B2.CUST`; **(VII)** `CUST1, CUST2`.
5. **Check on the example.** Customer 1 has {A, B, C}, 2 has {A, C}, 3 has {B, C}, 4 has {B}. Common counts: (1,2): A, C, so 2; (1,3): B, C, so 2; (1,4): B, so 1; (2,3): C, so 1; (3,4): B, so 1; (2,4): none, so the pair is absent. This matches Table 2.

### Method 2: Variants and traps
1. Using `B1.CUST <> B2.CUST` instead of `<` lists every pair twice, as (1,2) and (2,1).
2. `count(distinct ...)` is not needed here, but would be if the table could hold several rows for the same customer and product.
3. The column `QT` plays no part: common products are counted, not quantities.

### Check it by computer
```python
import sqlite3
db = sqlite3.connect(':memory:')
db.execute('create table BOUGHT(CUST int, PROD text, QT int)')
db.executemany('insert into BOUGHT values (?,?,?)',
    [(1,'A',6),(2,'A',8),(1,'B',2),(1,'C',2),(2,'C',1),(3,'B',9),(3,'C',5),(4,'B',2)])
q = '''select CUST1, CUST2, count(*) as NUM
       from (select B1.CUST as CUST1, B2.CUST as CUST2
             from BOUGHT as B1, BOUGHT as B2
             where B1.PROD = B2.PROD and B1.CUST < B2.CUST) as T
       group by CUST1, CUST2'''
print(db.execute(q + ' order by 1, 2').fetchall())
# [(1, 2, 2), (1, 3, 2), (1, 4, 1), (2, 3, 1), (3, 4, 1)]
```

### Sources
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)
- [Join (SQL) (Wikipedia)](https://en.wikipedia.org/wiki/Join_(SQL))

## N4 | long | Probability · expected squared length of a random matrix times a vector | - | m=16 part=Non-CS
$A=(a_{ij})$ is an $m\times n$ matrix whose entries are real, independent random variables with $\mathbb E[a_{ij}]=0$ and $\operatorname{Var}(a_{ij})=1$. For a fixed $x\in\mathbb R^n$, show that $\mathbb E\left[\|Ax\|^2\right]=m\|x\|^2$, where $\|x\|^2=x^{T}x$.

### Method 1: Shortcut, expand one row, and the cross terms vanish
1. Row $i$ of $Ax$ is $y_i=\sum_{j=1}^n a_{ij}x_j$, and $\|Ax\|^2=\sum_{i=1}^m y_i^2$. By linearity, $\mathbb E\|Ax\|^2=\sum_i\mathbb E[y_i^2]$.
2. Expand the square:
$$\mathbb E[y_i^2]=\sum_{j=1}^n\sum_{l=1}^n x_jx_l\,\mathbb E[a_{ij}a_{il}].$$
3. **Cross terms.** For $j\ne l$, $a_{ij}$ and $a_{il}$ are independent, so $\mathbb E[a_{ij}a_{il}]=\mathbb E[a_{ij}]\,\mathbb E[a_{il}]=0\cdot0=0$.
4. **Square terms.** $\mathbb E[a_{ij}^2]=\operatorname{Var}(a_{ij})+(\mathbb E a_{ij})^2=1+0=1$.
5. So $\mathbb E[y_i^2]=\sum_j x_j^2=\|x\|^2$ for every row, and summing the $m$ rows gives $\mathbb E\|Ax\|^2=m\|x\|^2$. **Proved.**

### Method 2: Matrix form, $\mathbb E[A^TA]=mI$
1. $\|Ax\|^2=x^TA^TAx$, and $x$ is fixed, so $\mathbb E\|Ax\|^2=x^T\,\mathbb E[A^TA]\,x$.
2. The $(j,l)$ entry of $A^TA$ is $\sum_i a_{ij}a_{il}$. Its expectation is $\sum_i\mathbb E[a_{ij}a_{il}]$, which is $m$ when $j=l$ and $0$ otherwise (steps 3 and 4 above).
3. So $\mathbb E[A^TA]=mI_n$ and $\mathbb E\|Ax\|^2=x^T(mI)x=m\|x\|^2$.
4. Only pairwise independence within each row, zero means and unit variances were used; the entries need not be normal. This fact is the starting point of random projections (the Johnson–Lindenstrauss lemma), where $A/\sqrt m$ keeps lengths right on average.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
m, n, trials = 5, 3, 200000
x = np.array([1.0, -2.0, 0.5])
# entries uniform on [-sqrt3, sqrt3]: mean 0, variance 1, not normal
A = rng.uniform(-np.sqrt(3), np.sqrt(3), size=(trials, m, n))
est = np.mean(np.sum((A @ x) ** 2, axis=1))
print(round(est, 2), m * x @ x)          # about 26.25 and exactly 26.25
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Johnson–Lindenstrauss lemma (Wikipedia)](https://en.wikipedia.org/wiki/Johnson%E2%80%93Lindenstrauss_lemma)

## N5 | long | Polynomials · coefficients in a fixed ratio force a repeated root | - | m=16 part=Non-CS
A polynomial $a_0+a_1x+\cdots+a_mx^m$ of degree $m>1$ has coefficients satisfying
$$\frac{a_{i-1}}{a_{i-1}+a_i}=\frac{i}{n+1}\qquad(i=1,2,\dots,m).$$
Show that it has a real root of multiplicity greater than 1. (The paper writes $n$ in the ratio and $m$ for the degree; the statement is true when $n=m$, which is how we read it. See Method 2.)

### Method 1: Shortcut, the relation is Pascal's ratio, so the polynomial is $a_0(1+x)^m$
1. Cross-multiply: $(n+1)a_{i-1}=i\,a_{i-1}+i\,a_i$, so
$$a_i=\frac{n+1-i}{i}\,a_{i-1}.$$
2. Apply it repeatedly from $a_0$:
$$a_i=a_0\cdot\frac{n}{1}\cdot\frac{n-1}{2}\cdots\frac{n-i+1}{i}=a_0\binom{n}{i}.$$
3. With $n=m$ the polynomial is
$$a_0\sum_{i=0}^m\binom{m}{i}x^i=a_0(1+x)^m,$$
and $a_0\ne0$ because the degree is $m$ (if $a_0=0$ then every $a_i=0$).
4. So $x=-1$ is a real root of multiplicity $m\ge2$. **Proved: $-1$ is a root of multiplicity $m>1$.**

### Method 2: Why $n$ must be $m$, and a check with derivatives
1. If $n$ were an integer larger than $m$, the polynomial would be a *truncated* binomial sum, which need not have a repeated root: with $n=3$, $m=2$ and $a_0=1$ we get $1+3x+3x^2$, whose discriminant $9-12<0$ means no real root at all. If $n<m$, the coefficient $a_m=a_0\binom nm$ would be $0$ and the degree would not be $m$. So the statement only makes sense with $n=m$.
2. Check the multiplicity directly: for $p(x)=a_0(1+x)^m$, $p(-1)=0$ and $p'(x)=ma_0(1+x)^{m-1}$ also vanishes at $-1$ because $m-1\ge1$. A common root of $p$ and $p'$ is exactly a repeated root.
3. The denominators $a_{i-1}+a_i=a_0\left[\binom{m}{i-1}+\binom{m}{i}\right]=a_0\binom{m+1}{i}$ are non-zero, so the given relation is well defined.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
for m in range(2, 7):
    a = [sp.Integer(1)]
    for i in range(1, m + 1):
        a.append(a[-1] * sp.Rational(m + 1 - i, i))          # the relation with n = m
        assert a[i - 1] / (a[i - 1] + a[i]) == sp.Rational(i, m + 1)
    print(m, sp.factor(sum(c * x**k for k, c in enumerate(a))))   # (x + 1)**m
print(sp.discriminant(1 + 3*x + 3*x**2, x))                      # -3: n = 3, m = 2 has no real root
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Binomial theorem (Wikipedia)](https://en.wikipedia.org/wiki/Binomial_theorem)

## N6 | long | Probability · which coin pattern appears first | - | m=16 part=Non-CS
$A$ and $B$ toss a fair coin repeatedly. $A$ wins if the sequence HHT appears before HTH; otherwise $B$ wins. Find the probability that $A$ wins.

### Method 1: Shortcut, a Markov chain on "how much of a pattern we have"
1. **States** record the longest ending of the tosses so far that is still the start of a pattern: $\varnothing$ (nothing useful), H, HH, HT. Let $p_s$ be $A$'s winning probability from state $s$.
2. **From HH:** a T completes HHT ($A$ wins); an H leaves HH. So $p_{HH}=\tfrac12\cdot1+\tfrac12p_{HH}$, giving $p_{HH}=1$. Once HH appears, $A$ is certain to win, because HTH needs an H followed by T, and the first T after HH completes HHT.
3. **From HT:** an H completes HTH ($B$ wins); a T gives HTT, which shares nothing with either start, so back to $\varnothing$. $p_{HT}=\tfrac12\cdot0+\tfrac12p_\varnothing$.
4. **From H:** H leads to HH, T leads to HT: $p_H=\tfrac12\cdot1+\tfrac12p_{HT}$. **From $\varnothing$:** H leads to H, T stays: $p_\varnothing=\tfrac12p_H+\tfrac12p_\varnothing$, so $p_\varnothing=p_H$.
5. Let $p=p_\varnothing=p_H$. Then $p=\tfrac12+\tfrac12\cdot\tfrac12p=\tfrac12+\tfrac p4$, so $\tfrac34p=\tfrac12$ and $p=\tfrac23$. **Answer: $A$ wins with probability $2/3$.**

### Method 2: Conway's leading numbers
1. For patterns $X,Y$ of equal length, write the "correlation" $XY$ as a binary number whose $k$-th digit is 1 when the last $k$ letters of $X$ equal the first $k$ letters of $Y$. Conway's rule: the odds that $A$'s pattern comes first are $(BB-BA):(AA-AB)$.
2. With $A=$ HHT, $B=$ HTH: $AA=100_2=4$, $AB=010_2=2$ (the ending HT of HHT starts HTH), $BB=101_2=5$, $BA=001_2=1$.
3. Odds for $A$: $(5-1):(4-2)=4:2=2:1$, so $P(A\text{ wins})=\tfrac23$, as before.
4. **Trap.** Waiting times alone do not decide a race. Here HHT takes 8 tosses on average to appear and HTH takes 10, and the faster pattern happens to win; but THH and HHT both take 8 on average, yet THH comes first with probability $3/4$. The race has to be solved as a race.

### Check it by computer
```python
import random
from fractions import Fraction as F
p = F(1, 2) / (1 - F(1, 4))
print(p)                                  # 2/3 from the chain equations
random.seed(3); wins = 0; N = 200000
for _ in range(N):
    s = ''
    while True:
        s += random.choice('HT')
        if s.endswith('HHT'): wins += 1; break
        if s.endswith('HTH'): break
print(round(wins / N, 3))                 # about 0.667
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Penney's game (Wikipedia)](https://en.wikipedia.org/wiki/Penney%27s_game)

## N9 | long | Calculus · a function vanishing at 1/n has zero first and second derivatives at 0 | - | m=16 part=Non-CS
$f:(-1,1)\to\mathbb R$ is twice differentiable and $f(1/n)=0$ for every positive integer $n$. Show that (i) $f'(0)=0$ and (ii) $f''(0)=0$.

### Method 1: Shortcut, continuity gives $f(0)=0$; Rolle gives zeros of $f'$ that also crowd to 0
1. **$f(0)=0$.** $f$ is differentiable, hence continuous, and $1/n\to0$, so $f(0)=\lim f(1/n)=0$.
2. **(i)** Since $f'(0)$ exists, it equals the limit of the difference quotient along any sequence tending to 0. Along $h=1/n$:
$$f'(0)=\lim_{n\to\infty}\frac{f(1/n)-f(0)}{1/n}=\lim\frac{0-0}{1/n}=0.$$
3. **Zeros of $f'$.** On each interval $\left[\tfrac1{n+1},\tfrac1n\right]$, $f$ is 0 at both ends, so by Rolle's theorem there is $c_n$ strictly between them with $f'(c_n)=0$. Also $0<c_n<1/n$, so $c_n\to0$ and $c_n\ne0$.
4. **(ii)** $f''(0)$ exists, so along $h=c_n$:
$$f''(0)=\lim_{n\to\infty}\frac{f'(c_n)-f'(0)}{c_n}=\lim\frac{0-0}{c_n}=0.$$
**Both parts proved.**
5. Only existence of $f''(0)$ was used, not continuity of $f''$.

### Method 2: Taylor's theorem with Peano remainder
1. Because $f''(0)$ exists, $f(h)=f(0)+f'(0)h+\tfrac12f''(0)h^2+o(h^2)$ as $h\to0$.
2. Put $h=1/n$ and use $f(0)=0$ and $f(1/n)=0$: $0=f'(0)/n+f''(0)/(2n^2)+o(1/n^2)$.
3. Multiply by $n$ and let $n\to\infty$: $f'(0)=0$. Then multiply by $2n^2$: $f''(0)=0$.
4. Such functions exist and need not be zero: $f(x)=x^4\sin(\pi/x)$ with $f(0)=0$ is twice differentiable on $(-1,1)$, vanishes at every $1/n$, and has $f'(0)=f''(0)=0$.

### Check it by computer
```python
import sympy as sp
x, h = sp.symbols('x h', real=True)
f = x**4 * sp.sin(sp.pi / x)
print([f.subs(x, sp.Rational(1, n)) for n in range(1, 6)])          # all 0
d1 = sp.diff(f, x)
print(sp.limit(f.subs(x, h) / h, h, 0), sp.limit(d1.subs(x, h) / h, h, 0))   # f'(0) = 0, f''(0) = 0
```

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Rolle's theorem (Wikipedia)](https://en.wikipedia.org/wiki/Rolle%27s_theorem)

## N11 | long | Thermodynamics · an engine at 75% of Carnot efficiency | - | m=16 part=Non-CS
An engine works between reservoirs at $T_1$ and $T_2$ ($T_1>T_2$) with 75% of the efficiency of a Carnot engine between the same temperatures. It delivers 100 W of power and rejects heat at 300 J/s into the cold reservoir at $T_2=27^\circ$C. Find $T_1$.

### Method 1: Shortcut, actual efficiency from the energy flows, then undo the 75%
1. **Energy balance per second.** Heat taken in $=$ work out $+$ heat rejected: $Q_1=100+300=400$ J/s.
2. **Actual efficiency:** $\eta=\dfrac{W}{Q_1}=\dfrac{100}{400}=0.25$.
3. **Carnot efficiency:** $\eta=0.75\,\eta_C$, so $\eta_C=\dfrac{0.25}{0.75}=\dfrac13$.
4. **Temperatures.** $\eta_C=1-\dfrac{T_2}{T_1}$ with $T_2=27+273=300$ K, so $\dfrac{300}{T_1}=\dfrac23$ and $T_1=450$ K. **Answer: $T_1=450$ K $=177^\circ$C.**
5. **Traps.** Using 27 instead of 300 K in the Carnot formula, or taking $\eta=100/300$ (work over heat *rejected*), both give wrong answers.

### Method 2: Check with the entropy of the reservoirs
1. A Carnot engine taking the same 400 J/s from 450 K would reject $400\times\tfrac{300}{450}\approx266.7$ J/s and deliver $133.3$ W. Our engine delivers $100$ W, which is $75\%$ of $133.3$ W. Consistent.
2. Entropy produced per second: $-\tfrac{400}{450}+\tfrac{300}{300}=-0.889+1=0.111$ W/K $>0$, as it must be for a real (irreversible) engine.

### Check it by computer
```python
W, Q2, T2 = 100, 300, 27 + 273.15
Q1 = W + Q2
eta_c = (W / Q1) / 0.75
T1 = T2 / (1 - eta_c)
print(Q1, round(eta_c, 4), round(T1, 2), round(T1 - 273.15, 2))   # 400 0.3333 450.22 177.07
```
(With $T_2=300$ K exactly, $T_1=450$ K; using 273.15 gives 450.2 K.)

### Sources
- [Lesson: Thermodynamics laws](/lessons/thermodynamics-laws)
- [Carnot heat engine (Wikipedia)](https://en.wikipedia.org/wiki/Carnot_heat_engine)

## N12 | long | Circuits · resonance of two parallel RL and RC branches | - | m=16 part=Non-CS
Between terminals A and B there are two branches in parallel: an inductor $L$ in series with a resistor $R$, and a capacitor $C$ in series with a second resistor of the same value $R$. With $R=100$ kΩ, $C=10$ μF and $L=100$ mH, find the resonant frequency and the impedance between A and B at resonance. Also find the condition on $R$, $C$ and $L$ under which the impedance at resonance equals $R$.

### Method 1: Shortcut, with equal resistors the imaginary part vanishes at $\omega^2LC=1$
1. **Branch impedances.** $Z_1=R+j\omega L$ and $Z_2=R-\dfrac{j}{\omega C}$. In parallel:
$$Z=\frac{Z_1Z_2}{Z_1+Z_2}=\frac{(R+j\omega L)\left(R-\frac{j}{\omega C}\right)}{2R+j\left(\omega L-\frac1{\omega C}\right)}.$$
2. **Resonance** means $Z$ is purely real. Working out the imaginary part, its numerator is
$$\omega\,(CR^2-L)\,(\omega^2LC-1).$$
So, unless $R^2=L/C$, it vanishes only at $\omega_0=\dfrac1{\sqrt{LC}}$.
3. **Numbers.** $LC=0.1\times10^{-5}=10^{-6}$ s², so $\omega_0=1000$ rad/s and $f_0=\dfrac{1000}{2\pi}\approx159.2$ Hz.
4. **Impedance at resonance.** At $\omega_0$, $\omega_0L=\dfrac1{\omega_0C}=\sqrt{L/C}=X$, say. The denominator becomes $2R$ and the numerator $(R+jX)(R-jX)=R^2+X^2$, so
$$Z_0=\frac{R^2+L/C}{2R}=\frac R2+\frac{L}{2CR}.$$
With $R=10^5$ Ω and $L/C=10^4$ Ω²: $Z_0=50000+0.05=50000.05$ Ω, about $50$ kΩ.
5. **When is $Z_0=R$?** $\dfrac{R^2+L/C}{2R}=R\iff R^2=\dfrac LC\iff R=\sqrt{L/C}$. **Answer: $f_0=1/(2\pi\sqrt{LC})\approx159.2$ Hz, $Z_0\approx50.00005$ kΩ (resistive), and $Z_0=R$ exactly when $R=\sqrt{L/C}$.**
6. **Remark.** When $R=\sqrt{L/C}$ the factor $CR^2-L$ is zero, the imaginary part vanishes at *every* frequency, and the network looks like a plain resistor $R$ at all frequencies (a "constant-resistance network", used in loudspeaker crossovers).

### Method 2: Check the general formula for unequal resistors
1. For resistances $R_L$ (with $L$) and $R_C$ (with $C$), the standard result is $\omega_0=\dfrac1{\sqrt{LC}}\sqrt{\dfrac{R_L^2-L/C}{R_C^2-L/C}}$.
2. With $R_L=R_C=R$ the square root is 1 (provided $R^2\ne L/C$), giving $\omega_0=1/\sqrt{LC}$, as found.
3. The computer check below evaluates $Z$ directly at 1000 rad/s and finds $50000.05+0j$ Ω.

### Check it by computer
```python
import numpy as np
R, L, C = 1e5, 0.1, 10e-6
Z = lambda w: (R + 1j*w*L) * (R + 1/(1j*w*C)) / (2*R + 1j*(w*L - 1/(w*C)))
w0 = 1 / np.sqrt(L * C)
print(w0, round(w0 / (2*np.pi), 2), np.round(Z(w0), 4))      # 1000 rad/s, 159.15 Hz, (50000.05+0j)
Rc = np.sqrt(L / C)
Zc = lambda w: (Rc + 1j*w*L) * (Rc + 1/(1j*w*C)) / (2*Rc + 1j*(w*L - 1/(w*C)))
print([np.round(Zc(w), 6) for w in (10, 1000, 1e5)])          # 100 ohms at every frequency when R = sqrt(L/C)
```

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [RLC circuit (Wikipedia)](https://en.wikipedia.org/wiki/RLC_circuit)

## N13 | long | Mechanics · a block on an incline whose friction grows with distance | - | m=16 part=Non-CS
A small block starts from rest and slides down a plane inclined at angle $\theta$ to the horizontal. The coefficient of friction grows with the distance $x$ travelled: $\mu=ax$, with $a$ a positive constant. Find (a) the distance travelled before the block stops and (b) its maximum speed along the way.

### Method 1: Shortcut, work–energy with $v\,dv/dx$
1. **Forces along the incline** (down the slope positive): gravity $mg\sin\theta$, friction $-\mu mg\cos\theta=-ax\,mg\cos\theta$. Newton's law with $a_{\text{acc}}=v\,\dfrac{dv}{dx}$:
$$v\frac{dv}{dx}=g\sin\theta-a g x\cos\theta.$$
2. **Integrate** from $x=0$, $v=0$:
$$\frac{v^2}{2}=g x\sin\theta-\frac{a g x^2}{2}\cos\theta,\qquad v^2=g x\left(2\sin\theta-a x\cos\theta\right).$$
3. **(a) Stopping point.** $v=0$ again when $2\sin\theta=ax\cos\theta$: $x_{\text{stop}}=\dfrac{2\tan\theta}{a}$.
4. **(b) Maximum speed.** $v^2$ is largest where its derivative vanishes, which is where the acceleration is zero: $\sin\theta=ax\cos\theta$, i.e. $x=\dfrac{\tan\theta}{a}$, exactly halfway. There
$$v_{\max}^2=g\frac{\tan\theta}{a}\left(2\sin\theta-\sin\theta\right)=\frac{g\sin\theta\tan\theta}{a},\qquad v_{\max}=\sqrt{\frac{g\sin\theta\tan\theta}{a}}.$$
**Answer: (a) $2\tan\theta/a$; (b) $\sqrt{g\sin\theta\tan\theta/a}$, reached at $x=\tan\theta/a$.**
5. **Does it stay stopped?** At $x_{\text{stop}}$ the friction coefficient is $2\tan\theta>\tan\theta$, so friction can hold the block against gravity (taking static friction to follow the same $\mu$). It stays at rest.

### Method 2: It is half a cycle of simple harmonic motion
1. Write $x_0=\tan\theta/a$. The equation of motion is $\ddot x=-ag\cos\theta\,(x-x_0)$: simple harmonic motion about $x_0$ with $\omega^2=ag\cos\theta$, as long as the block moves down the slope.
2. It starts at rest at $x=0$, an amplitude $x_0$ below the centre, so it swings to $x=2x_0$, where it is momentarily at rest: $x_{\text{stop}}=2x_0=2\tan\theta/a$.
3. The top speed in SHM is $\omega\times$ amplitude: $v_{\max}=\sqrt{ag\cos\theta}\cdot\dfrac{\tan\theta}{a}=\sqrt{\dfrac{g\sin\theta\tan\theta}{a}}$, the same. The motion lasts half a period, $\pi/\sqrt{ag\cos\theta}$.

### Check it by computer
```python
import numpy as np
from scipy.integrate import solve_ivp
g, a, th = 9.8, 0.5, np.radians(30)
def rhs(t, y): return [y[1], g*np.sin(th) - a*y[0]*g*np.cos(th)]
stop = lambda t, y: y[1]; stop.terminal = True; stop.direction = -1
sol = solve_ivp(rhs, [0, 20], [0, 0], events=stop, max_step=1e-3, rtol=1e-10, atol=1e-12)
print(round(sol.y_events[0][0][0], 5), round(2*np.tan(th)/a, 5))                  # stopping distance
print(round(sol.y[1].max(), 4), round(np.sqrt(g*np.sin(th)*np.tan(th)/a), 4))     # maximum speed
```

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Friction (Wikipedia)](https://en.wikipedia.org/wiki/Friction)

## E1 | long | Mechanics · a bullet slowed by quadratic drag, then a projectile | - | part=Eng
A wooden plank of thickness $h$ stands upright on the ground. A bullet of mass $m$ enters it horizontally, perpendicular to its face, at height $z$ with speed $v_0$. Inside the plank the resistive force is $F=-kv^2$ ($v$ the bullet's speed, $k$ a known constant). The bullet leaves the far face perpendicular to it at the same height $z$ and then falls to the ground. Ignoring air drag, find the distance $x$ from the base of the plank (on the exit side) to where the bullet lands, in terms of $m,v_0,k,z,h,g$. (The paper's figure shows the plank, the entry height $z$, the thickness $h$ and the landing distance $x$ measured from the exit face.)

### Method 1: Shortcut, drag proportional to $v^2$ gives exponential decay with distance
1. **Inside the plank**, write the acceleration as $v\,\dfrac{dv}{ds}$ with $s$ the distance travelled: $m v\dfrac{dv}{ds}=-kv^2$, so $\dfrac{dv}{v}=-\dfrac km\,ds$.
2. Integrate over the thickness: $\ln\dfrac{v_1}{v_0}=-\dfrac{kh}{m}$, so the exit speed is $v_1=v_0e^{-kh/m}$. (As the question says, the bullet's drop inside the plank is ignored.)
3. **After the plank** it is a horizontal projectile from height $z$: the fall takes $t=\sqrt{2z/g}$, and the horizontal distance is $v_1t$.
4. **Answer:** $x=v_0\,e^{-kh/m}\sqrt{\dfrac{2z}{g}}$.
5. **Trap.** Writing $m\,dv/dt=-kv^2$ and integrating in time gives $v(t)$, not $v$ after a *distance* $h$; you would then need the time spent in the plank as well. The $v\,dv/ds$ form avoids that.

### Method 2: Check by integrating in time
1. From $m\,\dot v=-kv^2$: $v(t)=\dfrac{v_0}{1+kv_0t/m}$ and $s(t)=\dfrac mk\ln\left(1+\dfrac{kv_0t}{m}\right)$.
2. Setting $s=h$ gives $1+kv_0t/m=e^{kh/m}$, and then $v=v_0e^{-kh/m}$, the same exit speed.

### Check it by computer
```python
import numpy as np
from scipy.integrate import solve_ivp
m, k, v0, h, z, g = 0.01, 0.5, 400.0, 0.03, 1.2, 9.8
ev = lambda t, y: y[0] - h; ev.terminal = True
sol = solve_ivp(lambda t, y: [y[1], -k * y[1]**2 / m], [0, 1], [0, v0], events=ev, rtol=1e-11, atol=1e-12)
v1 = sol.y_events[0][0][1]
print(round(v1, 4), round(v0 * np.exp(-k * h / m), 4))                        # exit speed
print(round(v1 * np.sqrt(2 * z / g), 4), round(v0 * np.exp(-k * h / m) * np.sqrt(2 * z / g), 4))   # x
```

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Drag (physics) (Wikipedia)](https://en.wikipedia.org/wiki/Drag_(physics))

## E2 | long | Digital logic · detecting three 1s, then three 0s, with J-K flip-flops | - | part=Eng
Design a synchronous sequential circuit with one input $x$ and one output $z$. The output goes high after the circuit has received three 1s (not necessarily in consecutive clock periods), and stays high until it has received three 0s (again not necessarily consecutive). When the third 0 arrives, the circuit returns to its reset state and starts looking for three 1s again. Use J-K flip-flops and basic gates.

### Method 1: Shortcut, a six-state Johnson counter that advances only on the symbol it is waiting for
1. **States.** Six states in a cycle: $S_0,S_1,S_2$ count 1s (output 0), $S_3,S_4,S_5$ count 0s (output 1). In $S_0$ to $S_2$ the circuit advances on $x=1$ and ignores $x=0$; in $S_3$ to $S_5$ it advances on $x=0$ and ignores $x=1$. From $S_5$ a 0 returns it to $S_0$.
2. **Encoding.** Use the 3-bit Johnson (twisted-ring) sequence $Q_2Q_1Q_0$: $S_0=000$, $S_1=001$, $S_2=011$, $S_3=111$, $S_4=110$, $S_5=100$. Then the output is simply $z=Q_2$, and one step of the cycle is "shift left, feeding $\overline{Q_2}$ into $Q_0$": $Q_0^+=\overline{Q_2}$, $Q_1^+=Q_0$, $Q_2^+=Q_1$.
3. **When to advance.** The circuit waits for a 1 when $Q_2=0$ and for a 0 when $Q_2=1$, so it advances exactly when $x\oplus Q_2=1$.
4. **J-K inputs.** Advancing sets each flip-flop to its shifted value; otherwise it holds. Simplifying with the two unused codes $010$ and $101$ as don't-cares:
$$J_0=x\overline{Q_2},\ K_0=\overline{x}Q_2,\qquad J_1=xQ_0,\ K_1=\overline{x}\,\overline{Q_0},\qquad J_2=xQ_1,\ K_2=\overline{x}\,\overline{Q_1},\qquad z=Q_2.$$
For example $J_1$ only matters when $Q_1=0$, i.e. in $000$, $001$, $100$; it must be 1 only in $001$ with $x=1$, which is $xQ_0$.
5. **Circuit.** Three J-K flip-flops, one inverter for $\overline x$, and six 2-input AND gates (the flip-flops supply $\overline{Q}$). **Answer: a 6-state Johnson counter enabled by $x\oplus Q_2$, with the J-K equations above and $z=Q_2$.**

### Method 2: State table, to check the design
1. | State | $Q_2Q_1Q_0$ | next, $x=0$ | next, $x=1$ | $z$ |
   |---|---|---|---|---|
   | $S_0$ | 000 | $S_0$ | $S_1$ | 0 |
   | $S_1$ | 001 | $S_1$ | $S_2$ | 0 |
   | $S_2$ | 011 | $S_2$ | $S_3$ | 0 |
   | $S_3$ | 111 | $S_4$ | $S_3$ | 1 |
   | $S_4$ | 110 | $S_5$ | $S_4$ | 1 |
   | $S_5$ | 100 | $S_0$ | $S_5$ | 1 |
2. This is a Moore machine: the output depends on the state alone, so it goes high in the clock period after the third 1. Six states need three flip-flops, and no two states are equivalent (they are a different number of steps from the next output change), so six is the minimum.
3. The computer check compares the J-K circuit with a direct "count the 1s, then count the 0s" program on every input string up to length 12.

### Check it by computer
```python
import itertools
jk = lambda q, j, k: int((j and not q) or (not k and q))
def circuit(xs):
    Q2 = Q1 = Q0 = 0; out = []
    for x in xs:
        J0, K0 = x and not Q2, (not x) and Q2
        J1, K1 = x and Q0, (not x) and not Q0
        J2, K2 = x and Q1, (not x) and not Q1
        Q0, Q1, Q2 = jk(Q0, J0, K0), jk(Q1, J1, K1), jk(Q2, J2, K2)
        out.append(Q2)
    return out
def spec(xs):
    high = cnt = 0; out = []
    for x in xs:
        cnt += (1 - x) if high else x
        if cnt == 3: high, cnt = 1 - high, 0
        out.append(high)
    return out
print(all(circuit(s) == spec(s) for n in range(1, 13) for s in itertools.product([0, 1], repeat=n)))   # True
print(circuit([1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1]))
```

### Sources
- [Lesson: Sequential circuits](/lessons/sequential-circuits)
- [Ring counter (Wikipedia)](https://en.wikipedia.org/wiki/Ring_counter)

## E3 | long | Elasticity · volume strain of a rod hanging under its own weight | - | part=Eng
A metal rod of length 1 m and uniform cross-section hangs from the ceiling by one end. The density is 9000 kg/m³, Young's modulus $1.5\times10^{11}$ N/m², Poisson's ratio 0.3 and $g=10$ m/s². Find the fractional change in the volume of the rod (the volume strain) caused by its own weight.

### Method 1: Shortcut, average tension is half the top tension, and $\Delta V/V=(1-2\nu)\,\varepsilon$
1. **Stress at a section.** At height $y$ above the free lower end, the section carries the weight of the rod below it: stress $\sigma(y)=\rho g y$ (the area cancels).
2. **Strains.** The local lengthwise strain is $\varepsilon(y)=\sigma/Y$, and the sideways strain is $-\nu\varepsilon$ in each of the two other directions. So a small piece changes volume by the fraction $\varepsilon(1-2\nu)$.
3. **Average over the rod.** $\sigma$ grows linearly from 0 to $\rho gL$, so its average is $\rho gL/2$:
$$\frac{\Delta V}{V}=(1-2\nu)\frac{\rho gL}{2Y}=0.4\times\frac{9000\times10\times1}{2\times1.5\times10^{11}}=0.4\times3\times10^{-7}=1.2\times10^{-7}.$$
4. **Answer:** the volume *increases* by the fraction $1.2\times10^{-7}$.
5. **Trap.** Using the full top stress $\rho gL$ everywhere doubles the answer, and forgetting the sideways contraction ($\nu$) gives $3\times10^{-7}$.

### Method 2: Through the total extension
1. The rod's total extension under its own weight is $\Delta L=\dfrac{\rho gL^2}{2Y}$, so the average lengthwise strain is $\Delta L/L=\rho gL/(2Y)=3\times10^{-7}$.
2. For small strains the volume strain is the sum of the three normal strains, $\varepsilon+(-\nu\varepsilon)+(-\nu\varepsilon)=(1-2\nu)\varepsilon$, averaged in the same way: $0.4\times3\times10^{-7}=1.2\times10^{-7}$.

### Check it by computer
```python
from scipy.integrate import quad
rho, Y, nu, g, L = 9000, 1.5e11, 0.3, 10, 1.0
dV, _ = quad(lambda y: (1 - 2*nu) * rho * g * y / Y, 0, L)   # per unit area; V = area * L
print(dV / L)      # 1.2e-07
```

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Poisson's ratio (Wikipedia)](https://en.wikipedia.org/wiki/Poisson%27s_ratio)

## E4 | long | Thermodynamics · Carnot engine, refrigerator, and lost work in a leaky pipe | - | part=Eng
(a) A Carnot engine takes in 480 J of heat per cycle from a source at 320 K and rejects heat to a sink at 280 K. Find the work output per cycle.

(b) The same machine runs as a refrigerator and must remove 700 J of heat per cycle from the cold side. Find the work input per cycle.

(c) A liquid flows through a pipe at 5 kg/s, entering at 250 K and leaving at 260 K. The surroundings are at 300 K, and the rise in temperature is due only to heat leaking in through poor insulation. With specific heat 3 kJ/(kg K) and $\ln1.04=0.04$, find the irreversible energy (lost work) caused by the heat leak.

### Method 1: Shortcut, Carnot ratios for (a), (b); entropy generated times $T_0$ for (c)
1. **(a)** $\eta=1-\dfrac{280}{320}=\dfrac18$, so $W=\dfrac{480}{8}=60$ J per cycle.
2. **(b)** A Carnot refrigerator has $\text{COP}=\dfrac{T_C}{T_H-T_C}=\dfrac{280}{40}=7$, so $W=\dfrac{700}{7}=100$ J per cycle.
3. **(c) Heat leak.** $\dot Q=\dot mc\Delta T=5\times3000\times10=150$ kW flows from the surroundings into the liquid.
4. **Entropy bookkeeping.** The liquid gains $\dot mc\ln\dfrac{260}{250}=15000\times\ln1.04=15000\times0.04=600$ W/K. The surroundings lose $\dfrac{\dot Q}{T_0}=\dfrac{150000}{300}=500$ W/K. Entropy generated: $\dot S_{\text{gen}}=600-500=100$ W/K.
5. **Lost work** (Gouy–Stodola): $\dot I=T_0\dot S_{\text{gen}}=300\times100=30$ kW. **Answer: (a) 60 J, (b) 100 J, (c) 30 kW, i.e. 30 kJ of work potential destroyed every second.**

### Method 2: Check (c) with exergy (available work)
1. Heat drawn from surroundings at $T_0$ carries no available work: an engine cannot run between $T_0$ and itself.
2. A cold liquid stream is worth something, because an engine could run between the surroundings and it. Its available work per second changes by $\dot mc\left[(T_2-T_1)-T_0\ln\dfrac{T_2}{T_1}\right]=150000-300\times600=-30000$ W as it warms up.
3. So 30 kW of available work disappears with nothing to show for it: the same 30 kW. The answer uses $\ln1.04=0.04$ as given; with the exact $\ln1.04=0.03922$ it would be about $26.5$ kW.

### Check it by computer
```python
import math
print(480 * (1 - 280 / 320), 700 / (280 / (320 - 280)))          # 60.0 100.0
mdot, c, T1, T2, T0 = 5, 3000, 250, 260, 300
Q = mdot * c * (T2 - T1)
S_gen = mdot * c * 0.04 - Q / T0                                 # with ln(1.04) = 0.04 as given
print(Q, S_gen, T0 * S_gen)                                      # 150000 100.0 30000.0
print(round(T0 * (mdot * c * math.log(1.04) - Q / T0)))          # 26493 with the exact logarithm
```

### Sources
- [Lesson: Thermodynamics laws](/lessons/thermodynamics-laws)
- [Exergy (Wikipedia)](https://en.wikipedia.org/wiki/Exergy)

## E5 | long | Mechanics · a disc swinging on a rod through a hole (physical pendulum) | - | part=Eng
A thin rigid horizontal rod, fixed at both ends, passes through a small hole in a uniform disc of radius $r$. The disc hangs in a vertical plane and makes small oscillations about the rod. Find (a) the distance of the hole from the centre for which the period is smallest, and (b) that smallest period.

### Method 1: Shortcut, minimise $\dfrac{r^2/2+d^2}{d}$
1. **Physical pendulum.** With the hole at distance $d$ from the centre, the moment of inertia about the rod is, by the parallel-axis theorem, $I=\tfrac12Mr^2+Md^2$, and gravity acts at the centre, a distance $d$ from the axis. For small swings
$$T=2\pi\sqrt{\frac{I}{Mgd}}=2\pi\sqrt{\frac{r^2/2+d^2}{g\,d}}.$$
2. **Minimise** $u(d)=\dfrac{r^2}{2d}+d$. By AM–GM, $u\ge2\sqrt{r^2/2}=\sqrt2\,r$, with equality when $\dfrac{r^2}{2d}=d$, i.e. $d=\dfrac{r}{\sqrt2}$. (Or: $u'(d)=1-\dfrac{r^2}{2d^2}=0$.)
3. **(a)** $d=\dfrac{r}{\sqrt2}\approx0.707\,r$, which is inside the disc, so it is allowed.
4. **(b)** $T_{\min}=2\pi\sqrt{\dfrac{\sqrt2\,r}{g}}$. **Answer: hole at $r/\sqrt2$ from the centre; $T_{\min}=2\pi\sqrt{\sqrt2\,r/g}$.**
5. **Why not at the rim or the centre?** At $d\to0$ the restoring torque vanishes and $T\to\infty$; at $d=r$, $T=2\pi\sqrt{3r/(2g)}$, which is larger than $2\pi\sqrt{1.414\,r/g}$.

### Method 2: Radius of gyration
1. The disc's radius of gyration about its centre is $k=r/\sqrt2$. A physical pendulum's period $2\pi\sqrt{(k^2+d^2)/(gd)}$ is always smallest at $d=k$, where the equivalent simple pendulum has length $2k$.
2. So $d=r/\sqrt2$ and $T_{\min}=2\pi\sqrt{2k/g}=2\pi\sqrt{\sqrt2\,r/g}$, the same.

### Check it by computer
```python
import numpy as np
from scipy.optimize import minimize_scalar
r, g = 0.2, 9.8
T = lambda d: 2*np.pi*np.sqrt((r**2/2 + d**2) / (g*d))
res = minimize_scalar(T, bounds=(1e-4, r), method='bounded', options={'xatol': 1e-10})
print(round(res.x, 6), round(r/np.sqrt(2), 6))                          # best distance
print(round(res.fun, 6), round(2*np.pi*np.sqrt(np.sqrt(2)*r/g), 6))     # smallest period
```

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Pendulum (mechanics): compound pendulum (Wikipedia)](https://en.wikipedia.org/wiki/Pendulum_(mechanics))

## E6 | long | Thermodynamics · isothermal work to move a piston between two gases | - | part=Eng
A horizontal cylinder closed at both ends is split by a piston into two parts, each of volume 10 litres and holding an ideal gas at 10 kPa. The piston is moved slowly, keeping the temperature fixed, until one part has 9 times the volume of the other. How much work must an external agent do? Use $\ln(5/3)=0.511$.

### Method 1: Shortcut, work done on the compressed gas minus work done by the expanding gas
1. **Final volumes.** The total stays 20 L, so the parts become 18 L and 2 L.
2. **Isothermal work.** For an ideal gas at constant temperature, the work done *on* it going from $V_1$ to $V_2$ is $p_0V_0\ln(V_1/V_2)$, with $p_0V_0=nRT=10^4\ \text{Pa}\times10^{-2}\ \text{m}^3=100$ J for each part.
3. The gas squeezed from 10 L to 2 L needs $100\ln5$ J done on it. The gas expanding from 10 L to 18 L pushes the piston and supplies $100\ln1.8$ J.
4. **Agent's work:** $W=100(\ln5-\ln1.8)=100\ln\dfrac{25}{9}=200\ln\dfrac53=200\times0.511=102.2$ J. **Answer: about 102 J.**
5. **Trap.** Counting only the compressed side ($100\ln5\approx161$ J) ignores the help from the expanding gas, which pushes on the other face of the piston.

### Method 2: Integrate the net force on the piston
1. Let the piston move so that the volumes are $V_0+s$ and $V_0-s$ (in litres times area). The net pressure the agent must overcome is $p_0V_0\left(\dfrac1{V_0-s}-\dfrac1{V_0+s}\right)$.
2. $W=\int_0^{8}p_0V_0\left(\dfrac1{10-s}-\dfrac1{10+s}\right)ds$ (volumes in litres, $p_0V_0=100$ J) $=100\left[\ln\dfrac{10}{2}-\ln\dfrac{18}{10}\right]=100\ln\dfrac{25}{9}$, the same $102.2$ J (102.17 J with the exact logarithm).

### Check it by computer
```python
import numpy as np
from scipy.integrate import quad
p0V0 = 10e3 * 10e-3                                       # 100 J
W, _ = quad(lambda s: p0V0 * (1/(10 - s) - 1/(10 + s)), 0, 8)
print(round(W, 3), 200 * 0.511, round(200 * np.log(5/3), 3))   # 102.165 102.2 102.165
```

### Sources
- [Lesson: Thermodynamics laws](/lessons/thermodynamics-laws)
- [Isothermal process (Wikipedia)](https://en.wikipedia.org/wiki/Isothermal_process)

## E7 | long | Digital logic · a 4-bit Möbius (Johnson) counter with J-K flip-flops | - | part=Eng
Using J-K flip-flops, design a 4-bit Möbius counter. It starts with all outputs 0; then, starting from the left, the bits change to 1 one after another until all are 1; then they change to 0 one after another, again from the left, until all are 0, and the cycle repeats. (a) Give the state transition table. (b) Derive minimised excitation functions for the flip-flops. (c) Draw the circuit.

### Method 1: Shortcut, a shift register with the inverted last bit fed back to the first
1. **(a) Sequence** (bits $ABCD$, $A$ leftmost): $0000\to1000\to1100\to1110\to1111\to0111\to0011\to0001\to0000$. Eight states; the other eight codes are unused.
2. **Pattern.** Each state is the previous one shifted right by one place, with $\overline D$ entering at the left: $A^+=\overline D$, $B^+=A$, $C^+=B$, $D^+=C$.
3. **(b) Excitation.** To make a J-K flip-flop load a value $v$, use $J=v$, $K=\overline v$. So
$$J_A=\overline D,\ K_A=D;\quad J_B=A,\ K_B=\overline A;\quad J_C=B,\ K_C=\overline B;\quad J_D=C,\ K_D=\overline C.$$
Each is a single literal, so no gates at all are needed: this is already minimal. (K-maps with the eight unused states as don't-cares give the same; e.g. $J_A$ matters only when $A=0$, in states $0000,0111,0011,0001$, and must be 1 only in $0000$, which is exactly $\overline D$.)
4. **(c) Circuit.** Four J-K flip-flops on a common clock, in a row $A,B,C,D$. Wire $Q_A\to J_B$, $\overline{Q_A}\to K_B$; $Q_B\to J_C$, $\overline{Q_B}\to K_C$; $Q_C\to J_D$, $\overline{Q_C}\to K_D$; and the twist: $\overline{Q_D}\to J_A$, $Q_D\to K_A$. A common clear input resets all four to 0 at start-up. **Answer: the twisted-ring connection above, no extra gates.**

| present $ABCD$ | next $ABCD$ |
|---|---|
| 0000 | 1000 |
| 1000 | 1100 |
| 1100 | 1110 |
| 1110 | 1111 |
| 1111 | 0111 |
| 0111 | 0011 |
| 0011 | 0001 |
| 0001 | 0000 |

### Method 2: What happens in the unused states
1. A plain Johnson counter is not self-starting: from an unused code such as $0100$ it cycles through another set of eight codes ($0100\to1010\to1101\to0110\to1011\to0101\to0010\to1001\to0100$) and never reaches the main loop.
2. That is why the clear line matters. A self-starting version needs changed excitation functions that steer every unused code into the main loop; the question asks only for the counter started from 0000.

### Check it by computer
```python
jk = lambda q, j, k: int((j and not q) or (not k and q))
def step(A, B, C, D):
    return jk(A, 1 - D, D), jk(B, A, 1 - A), jk(C, B, 1 - B), jk(D, C, 1 - C)
s = (0, 0, 0, 0); seq = []
for _ in range(9):
    seq.append(''.join(map(str, s))); s = step(*s)
print(seq)   # 0000 1000 1100 1110 1111 0111 0011 0001 0000
s = (0, 1, 0, 0); other = []
for _ in range(9):
    other.append(''.join(map(str, s))); s = step(*s)
print(other) # the second, unused loop
```

### Sources
- [Lesson: Sequential circuits](/lessons/sequential-circuits)
- [Ring counter: Johnson counter (Wikipedia)](https://en.wikipedia.org/wiki/Ring_counter)

## E8 | long | Circuits · unequal cells in parallel driving a load | - | part=Eng
$n$ different cells are connected in parallel (all with the same polarity) across an external resistance $R$. Cell $k$ has emf $ke$ and internal resistance $r/k$, for $k=1,2,\dots,n$; so the emfs are $e,2e,\dots,ne$ and the internal resistances $r,r/2,\dots,r/n$. Find the current $i$ through $R$. What is $i$ when $n\gg1$ and $R=2n+1$?

### Method 1: Shortcut, replace the bank of cells by one equivalent cell (Millman's theorem)
1. **Node equation.** Let $V$ be the voltage across $R$. Cell $k$ pushes current $(ke-V)\big/(r/k)=k(ke-V)/r$ into the load node, and the load takes $V/R$:
$$\sum_{k=1}^n\frac{k(ke-V)}{r}=\frac VR.$$
2. **Equivalent cell.** This is the same as one cell with
$$e_{\text{eq}}=\frac{\sum k^2e}{\sum k}=e\cdot\frac{n(n+1)(2n+1)/6}{n(n+1)/2}=\frac{(2n+1)e}{3},\qquad r_{\text{eq}}=\frac{1}{\sum k/r}=\frac{2r}{n(n+1)}.$$
3. **Current:**
$$i=\frac{e_{\text{eq}}}{R+r_{\text{eq}}}=\frac{(2n+1)e/3}{R+\dfrac{2r}{n(n+1)}}=\frac{n(n+1)(2n+1)\,e}{3\left[n(n+1)R+2r\right]}.$$
4. **Large $n$ with $R=2n+1$:** $i=\dfrac{e}{3+\dfrac{6r}{n(n+1)(2n+1)}}\to\dfrac e3$. **Answer: $i=\dfrac{(2n+1)e/3}{R+2r/(n(n+1))}$, and $i\approx e/3$ for $n\gg1$, $R=2n+1$.**
5. **Sense check.** For $n=1$ the formula gives $e/(R+r)$, one cell with its own internal resistance. As $n$ grows the internal resistance of the bank falls like $2r/n^2$, so it stops mattering next to $R$.

### Method 2: The same by superposition on a small case
1. For $n=2$: cells $(e,r)$ and $(2e,r/2)$. Then $e_{\text{eq}}=\dfrac{e/r+2e/(r/2)}{1/r+2/r}=\dfrac{5e}{3}$ and $r_{\text{eq}}=r/3$, so $i=\dfrac{5e/3}{R+r/3}$, which is the general formula with $n=2$.
2. The computer check solves the node equation directly for many $n$ and compares.

### Check it by computer
```python
import numpy as np
e, r = 1.5, 0.8
def i_direct(n, R):
    k = np.arange(1, n + 1)
    V = (np.sum(k * k * e) / r) / (np.sum(k) / r + 1 / R)   # node equation solved for V
    return V / R
def i_formula(n, R):
    return (2*n + 1) * e / 3 / (R + 2*r / (n * (n + 1)))
print(all(abs(i_direct(n, R) - i_formula(n, R)) < 1e-12 for n in range(1, 30) for R in (0.5, 3, 40)))
print([round(i_direct(n, 2*n + 1), 5) for n in (1, 10, 100, 1000)], e / 3)   # tends to e/3 = 0.5
```

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Millman's theorem (Wikipedia)](https://en.wikipedia.org/wiki/Millman%27s_theorem)

## E9 | long | Digital logic · a minimal state table, and the most terms a sum of products can need | - | part=Eng
(a) A sequential circuit has inputs $x_1,x_2$ and output $y$. The output $y$ becomes 1 when the sequence 011 arrives on $x_1$ while $x_2$ stays 1 during all three clock periods. Once $y$ is 1 it stays 1 until $x_2$ becomes 0. Construct a state table with the fewest rows.

(b) (i) Draw the Karnaugh map of a four-variable Boolean function $f(x_1,x_2,x_3,x_4)$ that cannot be simplified at all and whose sum-of-products form has the largest possible number of minterms. (ii) Hence prove that no Boolean function of $n$ variables needs more than $2^{n-1}$ product terms in sum-of-products form.

### Method 1: Shortcut, a four-state Mealy machine; the parity function and pairing minterms
1. **(a) States.** $A$: nothing useful seen (reset). $B$: the last input had $x_1=0$, $x_2=1$ (the "0" of 011). $C$: the last two inputs were $x_1=0,1$ with $x_2=1$ both times. $D$: $y=1$ mode. Outputs are on the transitions (Mealy), so the 1 appears in the same clock period as the final 1 of 011.
2. **(a) State table** (entries are next state, output $y$):

| present | $x_1x_2=00$ | $01$ | $11$ | $10$ |
|---|---|---|---|---|
| $A$ | $A,0$ | $B,0$ | $A,0$ | $A,0$ |
| $B$ | $A,0$ | $B,0$ | $C,0$ | $A,0$ |
| $C$ | $A,0$ | $B,0$ | $D,1$ | $A,0$ |
| $D$ | $A,0$ | $D,1$ | $D,1$ | $A,0$ |

Any input with $x_2=0$ returns to $A$ with $y=0$; a 0 on $x_1$ (with $x_2=1$) always restarts the pattern at $B$, except in $D$, where $y$ simply stays 1.
3. **(a) Why four rows is the minimum.** The states are pairwise distinguishable: input $11$ gives output 1 from $C$ and $D$ but 0 from $A$ and $B$; input $01$ then separates $C$ (output 0) from $D$ (output 1); and the two-step input $11,11$ gives outputs $0,1$ from $B$ but $0,0$ from $A$. So no two rows can be merged.
4. **(b)(i) The map.** Take the parity function $f=x_1\oplus x_2\oplus x_3\oplus x_4$, which is 1 on the 8 minterms with an odd number of 1s. On the K-map (rows $x_1x_2$, columns $x_3x_4$, both in Gray order 00, 01, 11, 10) it is a checkerboard:

| $x_1x_2\backslash x_3x_4$ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 00 | 0 | 1 | 0 | 1 |
| 01 | 1 | 0 | 1 | 0 |
| 11 | 0 | 1 | 0 | 1 |
| 10 | 1 | 0 | 1 | 0 |

No two 1s are adjacent (adjacent cells differ in one variable, which changes the parity), so no two minterms combine and the minimal sum of products is the 8 minterms themselves. An irreducible function cannot have more: among any 9 of the 16 cells, two are adjacent, because the 16 cells split into 8 adjacent pairs (flip $x_4$), and 9 cells must put two in one pair.
5. **(b)(ii) Proof for $n$ variables.** Split the $2^n$ minterms into $2^{n-1}$ pairs $\{m,m'\}$ that differ only in $x_n$. For each pair: if both are in $f$, cover them by one product term of the other $n-1$ literals; if exactly one is, cover it by its minterm; if neither, use no term. Every 1 of $f$ is covered and nothing else, so $f$ is a sum of at most $2^{n-1}$ product terms. **Answer: (a) the four-row table above; (b) the parity (checkerboard) function with 8 minterms, and at most $2^{n-1}$ terms are ever needed.**
6. The bound is exact: the $n$-variable parity function needs exactly $2^{n-1}$ terms, since every product term of fewer than $n$ literals covers two minterms of different parity.

### Method 2: Check (a) against the specification by computer
1. Write the specification directly: $y_t=1$ if $x_1$ read $0,1,1$ at times $t-2,t-1,t$ with $x_2=1$ at all three, or if $y_{t-1}=1$ and $x_2=1$ at time $t$.
2. Run the four-state table and the specification on every input sequence of up to 7 clock periods (all $4^7$ of them); they agree. A Moore machine on the same four states would show the 1 one clock period later, once it is in $D$; the Mealy table raises $y$ in the period in which the final 1 arrives, as the question asks.

### Check it by computer
```python
import itertools
T = {'A': {(0,0):('A',0), (0,1):('B',0), (1,1):('A',0), (1,0):('A',0)},
     'B': {(0,0):('A',0), (0,1):('B',0), (1,1):('C',0), (1,0):('A',0)},
     'C': {(0,0):('A',0), (0,1):('B',0), (1,1):('D',1), (1,0):('A',0)},
     'D': {(0,0):('A',0), (0,1):('D',1), (1,1):('D',1), (1,0):('A',0)}}
def machine(seq):
    q, out = 'A', []
    for s in seq: q, y = T[q][s]; out.append(y)
    return out
def spec(seq):
    out = []
    for t, (x1, x2) in enumerate(seq):
        y = int(t >= 2 and [seq[t-2][0], seq[t-1][0], x1] == [0, 1, 1] and all(seq[u][1] for u in (t-2, t-1, t)))
        y |= int(t >= 1 and out[-1] == 1 and x2 == 1)
        out.append(y)
    return out
ins = [(0,0), (0,1), (1,0), (1,1)]
print(all(machine(list(s)) == spec(list(s)) for n in range(1, 8) for s in itertools.product(ins, repeat=n)))  # True
ones = [m for m in range(16) if bin(m).count('1') % 2]
print(len(ones), any(bin(a ^ b).count('1') == 1 for a in ones for b in ones))   # 8 False: no two adjacent
```

### Sources
- [Lesson: Sequential circuits](/lessons/sequential-circuits)
- [Lesson: Boolean algebra and K-maps](/lessons/boolean-algebra-k-maps)
- [Karnaugh map (Wikipedia)](https://en.wikipedia.org/wiki/Karnaugh_map)
