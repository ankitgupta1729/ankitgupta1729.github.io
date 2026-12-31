---
id: cmi-2024-mcs
exam: cmi
year: 2024
subject: Computer Science (M.Sc./Ph.D.)
title: CMI 2024, M.Sc./Ph.D. Computer Science entrance
paper: https://www.cmi.ac.in/admissions/sample-qp/pgcs2024.pdf
source: official
status: verified
key: Checked against CMI's own solutions (https://www.cmi.ac.in/admissions/sample-qp/pgcs2024-solutions.pdf); every Part A answer and every final result in Part B agrees with them.
marking: 100 marks. Part A has 10 multiple-choice questions at 3 marks each, each with exactly one right option; the paper states no negative marks. Part B has 7 long questions at 10 marks each.
notes: Questions are restated in our own words; open the official paper for the exact wording and the figure of A3 (described here in words). In this paper a "graph" is undirected, with no self-loops and at most one edge between two vertices, unless a question says otherwise. The long answers here are model solutions written by us; CMI's own solutions are linked above.
---

## A1 | mcq | Logical reasoning · truth-tellers and liars | c | m=3 part=A
In a forest every inhabitant is either an Ent, who always tells the truth, or a Bent, who always lies. You meet four of them, A, B, C and D. A says "exactly one of us four is a Bent", B says "exactly two of us are Bents", C says "exactly three of us are Bents" and D says "all four of us are Bents". How many of the four are Bents?
- 1
- 2
- 3
- 4

### Method 1: Shortcut, the four claims contradict each other
1. The four claims give four different numbers, so at most one of them can be true. Hence at most one speaker is an Ent, and at least three are Bents.
2. If all four were Bents, D's claim "all four are Bents" would be true, but a Bent cannot say something true. So exactly one is an Ent and exactly three are Bents.
3. Check: the Ent must be the one whose claim is true, and "exactly three Bents" is C's claim. A, B and D are Bents and all three of them lie. Everything fits. **Answer (c).**
4. Why the others fail: with 1 or 2 Bents there would be 3 or 2 Ents, so at least two true claims, which is impossible; 4 Bents makes D truthful, as shown.

### Check it by computer
```python
import itertools
for liar in itertools.product([0, 1], repeat=4):       # 1 = Bent
    k = sum(liar)
    if all((k == i + 1) == (not liar[i]) for i in range(4)):
        print(liar, k)      # (1, 1, 0, 1) 3: only C tells the truth
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Knights and knaves puzzles](https://en.wikipedia.org/wiki/Knights_and_Knaves)

## A2 | mcq | Combinatorics · counting with a budget | a | m=3 part=A
Akshay and Bipasha explore a fair with 50 stalls, separately. Starting at 8 am, each of them visits one stall every 10 minutes (revisits are allowed). After each visit, each sends the other a text: "new" if the stall is one they have never visited before, "old" otherwise. One round is one message from each of them. What is the largest number of rounds they can go before both of them send "old" in the same round?
- 99
- 100
- 2500
- 50

### Method 1: Shortcut, every good round spends a "new"
1. Each person can send "new" at most 50 times, once per stall. A round that is not (old, old) uses at least one of these 100 "new"s.
2. The first round is always (new, new), because nobody has seen any stall yet. That uses two "new"s in one round.
3. Each later good round uses at least one of the remaining 98 "new"s, so there are at most 98 more good rounds: at most $1 + 98 = 99$ in all.
4. 99 is reached: Akshay goes to stall 1 and then to new stalls only every other round (1, 1, 2, 2, 3, 3, ...), while Bipasha goes to a new stall exactly in the rounds where Akshay repeats. After round 1 each round has exactly one "new", until both have seen all 50. **Answer (a).**
5. 100 forgets that round 1 spends two "new"s at once; 2500 and 50 do not count the budget at all.

### Check it by computer
```python
from functools import lru_cache
def most_rounds(k):                      # k stalls
    @lru_cache(None)
    def f(a, b):                         # stalls seen so far by each
        best = 0
        for na in ([1] if a < k else []) + ([0] if a > 0 else []):
            for nb in ([1] if b < k else []) + ([0] if b > 0 else []):
                if na or nb:
                    best = max(best, 1 + f(a + na, b + nb))
        return best
    return f(0, 0)
print([most_rounds(k) for k in range(1, 7)])   # [1, 3, 5, 7, 9, 11]: 2k - 1
print(2 * 50 - 1)                               # 99
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2024-solutions.pdf)

## A3 | mcq | Combinatorics · counting lattice paths | b | m=3 part=A hint="The paper's figure is described in words in the question."
A city is an equilateral triangle of side 2 km with corners A (top), B (bottom left) and C (bottom right). It is cut into small equilateral triangular blocks of side 500 m, so each side of the city is 4 blocks long, and roads run along every block edge (three families of parallel roads). You walk from A to B along the roads, never leaving the city and never visiting a crossing twice, and you allow yourself routes of total length at most 2.5 km. How many different routes are there?
- 5
- 11
- 21
- 45

### Method 1: Shortcut, a 5-block route is the straight route with one SW step split into SE + W
1. Each road segment is 500 m, so a route uses at most 5 segments. The straight route down the side AB is 4 south-west (SW) steps: 1 route.
2. On a triangular grid the six step directions are SW, SE, W, E, NE, NW, and SW = SE + W. Five steps that still add up to 4 SW must be 3 SW, 1 SE and 1 W (any other mix overshoots or needs more steps).
3. Staying inside the city: starting on side AB, a W step would leave the city unless an SE step has already moved you off that side. So the SE step must come before the W step.
4. Arrange 3 SW, 1 SE, 1 W in a row: $\frac{5!}{3!\,1!\,1!} = 20$ orders, and in exactly half of them SE comes before W: 10 routes.
5. Total $1 + 10 = 11$. **Answer (b).** (5 counts only some of the detours; 21 and 45 count orders where the walk leaves the city.)

### Check it by computer
```python
N = 4                                     # 4 blocks per side; A=(0,0), B=(4,0), C=(0,4)
S = {(i, j) for i in range(N + 1) for j in range(N + 1) if i + j <= N}
dirs = [(1, 0), (-1, 0), (0, 1), (0, -1), (1, -1), (-1, 1)]   # the six road directions
count = {}
def walk(p, path):
    L = len(path) - 1
    if p == (4, 0):
        count[L] = count.get(L, 0) + 1; return
    if L == 5: return
    for d in dirs:
        q = (p[0] + d[0], p[1] + d[1])
        if q in S and q not in path: walk(q, path + [q])
walk((0, 0), [(0, 0)])
print(count, sum(count.values()))        # {4: 1, 5: 10} 11
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Lattice path](https://en.wikipedia.org/wiki/Lattice_path)

## A4 | mcq | Probability · waiting for patterns | a | m=3 part=A
A fair coin is tossed again and again until one of two patterns appears in consecutive tosses. Rohit wins if HH appears first; Ben wins if TH appears first. What are the probabilities that Rohit and Ben win, in that order?
- 1/4 and 3/4
- 1/4 and 1/4
- 1/2 and 1/2
- 1/3 and 2/3

### Method 1: Shortcut, once a tail appears Rohit has lost
1. Suppose a T ever appears. The first H after it completes TH, and any HH would need an H after that same T first. So Ben always gets there first.
2. So Rohit wins only if there is no T before HH, that is, only if the first two tosses are both H.
3. $P(\text{Rohit}) = \frac12 \cdot \frac12 = \frac14$ and $P(\text{Ben}) = 1 - \frac14 = \frac34$ (the game ends with probability 1). **Answer (a).**
4. The trap is (c): HH and TH each have chance $\frac14$ at any fixed position, but the race is not symmetric.

### Method 2: First-step equations
1. Let $p_s$, $p_H$, $p_T$ be Rohit's chances from the start, after an H, after a T.
2. $p_T = \frac12 \cdot 0 + \frac12 p_T$, so $p_T = 0$. $p_H = \frac12 \cdot 1 + \frac12 p_T = \frac12$.
3. $p_s = \frac12 p_H + \frac12 p_T = \frac14$.

### Check it by computer
```python
import random
random.seed(1)
wins = 0; trials = 200000
for _ in range(trials):
    prev = None
    while True:
        c = random.choice("HT")
        if prev == "H" and c == "H": wins += 1; break
        if prev == "T" and c == "H": break
        prev = c
print(round(wins / trials, 3))   # close to 0.25
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Penney's game](https://en.wikipedia.org/wiki/Penney%27s_game)

## A5 | mcq | Automata · language of a grammar | c | m=3 part=A
A grammar over $\{a, b, c\}$ has start symbol $S$ and the rules $S \to \varepsilon$, $S \to aS$, $S \to Sb$, $S \to cS$. Which regular expression describes the language it generates?
- $(a + b + c)^* b^*$
- $(a + b + c)^* c^*$
- $(a + c)^* b^*$
- $(a + b)^* c^*$

### Method 1: Shortcut, a and c are added on the left, b on the right
1. In every sentential form there is exactly one $S$. The rules $S \to aS$ and $S \to cS$ put a letter to the left of $S$; the rule $S \to Sb$ puts a $b$ to its right.
2. So every form looks like $x\,S\,b^k$ with $x$ a string of $a$s and $c$s, and finishing with $S \to \varepsilon$ gives $x\,b^k$: a string in $(a + c)^* b^*$.
3. Conversely, any $x\,b^k$ is produced by adding the letters of $x$ one by one on the left, then $k$ $b$s on the right, then $S \to \varepsilon$. **Answer (c).**
4. Nothing but more $b$s ever ends up to the right of a $b$. (a) and (b) both contain $ba$, and (d) contains $bc$, so they are too big, and (d) also misses $cb$.

### Check it by computer
```python
import itertools, re
gen = set()
def grow(form, depth):
    if depth == 0: return
    i = form.index("S")
    for rhs in ["", "aS", "Sb", "cS"]:
        new = form[:i] + rhs + form[i + 1:]
        if "S" in new: grow(new, depth - 1)
        else: gen.add(new)
grow("S", 6)
words = {"".join(p) for n in range(5) for p in itertools.product("abc", repeat=n)}
for name, rx in [("a", "[abc]*b*"), ("b", "[abc]*c*"), ("c", "[ac]*b*"), ("d", "[ab]*c*")]:
    print(name, {w for w in words if re.fullmatch(rx, w)} == {w for w in gen if len(w) < 5})
# only c prints True
```

### Sources
- [Lesson: Context-free grammars and PDAs](/lessons/context-free-grammars-pda)
- [Context-free grammar](https://en.wikipedia.org/wiki/Context-free_grammar)

## A6 | mcq | Automata · NFA versus DFA size | b | m=3 part=A
The alphabet is $\Sigma = \{a_1, \dots, a_n\}$. $L_1$ is the set of strings in which some letter occurs at least twice (anywhere). $L_2$ is the set of strings that contain some letter twice in a row ($a_i a_i$ as a factor). Which of these are true? (I) Some NFA with $O(n)$ states accepts $L_1$. (II) Some DFA with $O(n)$ states accepts $L_1$. (III) Some NFA with $O(n)$ states accepts $L_2$. (IV) Some DFA with $O(n)$ states accepts $L_2$.
- All four
- I, III and IV only
- I and III only
- I, II and III only

### Method 1: Shortcut, guessing is cheap, remembering a set is not
1. (I) True. The NFA loops in a start state, guesses a letter $a_i$ when it first sees the repeated letter and moves to state $i$, loops there, and on a second $a_i$ moves to an accepting sink. That is $n + 2$ states.
2. (II) False. A DFA reading a string of distinct letters must remember which letters it has seen: for two different sets $X \ne Y$ of letters, say $a_i \in X \setminus Y$, the suffix $a_i$ leads to acceptance after $X$ but not after $Y$. So it needs at least $2^n$ states.
3. (IV) True. A DFA only needs to remember the last letter: states $q_0$ (nothing read), $q_i$ (last letter $a_i$) and an accepting sink $f$. On $a_j$ from $q_i$ go to $f$ if $j = i$, else to $q_j$. That is $n + 2$ states.
4. (III) True, because every DFA is an NFA. **Answer (b).**
5. Options (a) and (d) need (II), which fails; (c) misses (IV).

### Check it by computer
```python
import itertools
n = 4
letters = range(n)
def in_L1(w): return len(set(w)) < len(w)
# strings of distinct letters reaching different "seen" sets are told apart by one more letter
sets = [frozenset(s) for k in range(n + 1) for s in itertools.combinations(letters, k)]
distinct = all(any(in_L1(list(X) + [a]) != in_L1(list(Y) + [a]) for a in letters)
               for X in sets for Y in sets if X != Y)
print(len(sets), distinct)    # 16 True: a DFA for L1 needs at least 2^n states
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2024-solutions.pdf)

## A7 | mcq | Algorithms · solving recurrences | c | m=3 part=A
Two recurrences with a constant base case: $T_1(n) = T_1(n/2) + T_1(n/3) + \Theta(n)$ and $T_2(n) = T_2(2n/3) + T_2(n/3) + \Theta(n)$. Which is right?
- $T_1(n) = \Theta(n)$ and $T_2(n) = \Theta(n)$
- $T_1(n) = \Theta(n \log n)$ and $T_2(n) = \Theta(n \log n)$
- $T_1(n) = \Theta(n)$ and $T_2(n) = \Theta(n \log n)$
- $T_1(n) = \Theta(n \log n)$ and $T_2(n) = \Theta(n)$

### Method 1: Shortcut, add up the work level by level
1. In the recursion tree of $T_1$, a level's subproblem sizes add up to $(\frac12 + \frac13)$ times the level above, so level $k$ costs about $(\frac56)^k n$. A geometric series: total $\le n / (1 - \frac56) = 6n$, and the root alone costs $n$. So $T_1 = \Theta(n)$.
2. In $T_2$ the sizes add up to $\frac23 + \frac13 = 1$ of the level above, so every full level costs about $n$. The tree has depth between $\log_3 n$ (shortest branch) and $\log_{3/2} n$ (longest), so the total is $\Theta(n \log n)$. **Answer (c).**
3. This is the Akra–Bazzi rule: find $p$ with $\sum a_i b_i^p = 1$. For $T_1$, $p < 1$, so the $n$ term wins; for $T_2$, $p = 1$ exactly, which gives the extra $\log n$.

### Check it by computer
```python
from functools import lru_cache
import math
@lru_cache(None)
def T1(n): return 2 if n <= 1 else T1(n // 2) + T1(n // 3) + n
@lru_cache(None)
def T2(n): return 2 if n <= 1 else T2(2 * n // 3) + T2(n // 3) + n
for n in [10**3, 10**5, 10**7]:
    print(n, round(T1(n) / n, 2), round(T2(n) / (n * math.log(n)), 2))
# T1/n settles near 6; T2/(n ln n) settles near 1.6: Theta(n) and Theta(n log n)
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Akra–Bazzi method](https://en.wikipedia.org/wiki/Akra%E2%80%93Bazzi_method)

## A8 | mcq | Graph algorithms · minimum spanning trees | a | m=3 part=A
$G$ is a connected undirected graph with all edge weights distinct; $e_{\min}$ is its lightest edge and $e_{\max}$ its heaviest. Statement I: every minimum spanning tree of $G$ contains $e_{\min}$. Statement II: no minimum spanning tree of $G$ contains $e_{\max}$. Which is right?
- I is true, but II is false
- I is false, but II is true
- Both I and II are false
- Both I and II are true

### Method 1: Shortcut, Kruskal's first pick and a bridge
1. I: Kruskal's algorithm looks at $e_{\min}$ first, and a single edge never makes a cycle, so it is taken. With distinct weights the MST is unique, so every MST contains $e_{\min}$. (Cut property: $e_{\min}$ is the lightest edge across the cut that separates its two ends.) True.
2. II: if $e_{\max}$ is a bridge, every spanning tree must use it. Example: a path $u - v - w$ with weights 1 and 2: the only spanning tree contains the heaviest edge. False.
3. **Answer (a).**
4. The trap is (d): $e_{\max}$ is left out only when it lies on a cycle (cycle property), not always.

### Sources
- [Lesson: MST and shortest paths](/lessons/mst-and-shortest-paths)
- [Minimum spanning tree](https://en.wikipedia.org/wiki/Minimum_spanning_tree)

## A9 | mcq | Graph algorithms · shortest paths | c | m=3 part=A
$G$ is a directed graph with distinct non-negative edge weights, and there is at least one path from $s$ to $t$; $e_{\min}$ and $e_{\max}$ are the lightest and heaviest edges of $G$. Statement I: every shortest $s$-$t$ path uses $e_{\min}$. Statement II: no shortest $s$-$t$ path uses $e_{\max}$. Which is right?
- I is true, but II is false
- I is false, but II is true
- Both I and II are false
- Both I and II are true

### Method 1: Shortcut, a small counterexample for each
1. I fails: edges $s \to s_1$ (weight 0), $s_1 \to t$ (weight 100), $s \to t$ (weight 10). The shortest path is the direct edge, of weight 10, and it avoids $e_{\min}$ (weight 0).
2. II fails: edges $s \to s_1$ (weight 0) and $s_1 \to t$ (weight 1). The only path, which is therefore shortest, uses $e_{\max}$.
3. **Answer (c).**
4. Shortest paths depend on totals along a route, not on single edges; that is why the MST facts of A8 do not carry over. Also $e_{\min}$ may lie nowhere near any $s$-$t$ path.

### Sources
- [Lesson: MST and shortest paths](/lessons/mst-and-shortest-paths)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2024-solutions.pdf)

## A10 | mcq | Programming · tracing recursion | d | m=3 part=A
`foo(A, first, last)` returns `A[first]` if `first >= last`; otherwise it sets `mid = (first + last) // 2` (floor division), computes `l = foo(A, first, mid)` and `r = foo(A, mid + 1, last)`, and returns `l + r`. With `A = [1, 2, 3, 4, 5, 6]` (indices 0 to 5), what does `foo(A, 0, 5)` return?
- 3
- 7
- 15
- 21

### Method 1: Shortcut, it is the sum of the range
1. On a single index it returns that element. Otherwise it splits $[\text{first}, \text{last}]$ into two non-empty halves and adds the answers.
2. By induction on the length of the range, `foo` returns the sum $A[\text{first}] + \dots + A[\text{last}]$.
3. So `foo(A, 0, 5)` $= 1 + 2 + 3 + 4 + 5 + 6 = 21$. **Answer (d).**
4. 3, 7 and 15 come from adding only some of the halves, for example $1 + 2$, $3 + 4$ or $4 + 5 + 6$.

### Check it by computer
```python
def foo(A, first, last):
    if first >= last: return A[first]
    mid = (first + last) // 2
    return foo(A, first, mid) + foo(A, mid + 1, last)
print(foo([1, 2, 3, 4, 5, 6], 0, 5))   # 21
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [Divide-and-conquer algorithm](https://en.wikipedia.org/wiki/Divide-and-conquer_algorithm)

## B1 | long | Data structures · binary search trees from preorder | - | m=10 part=B
In a binary search tree (BST) every node is strictly larger than all keys in its left subtree and strictly smaller than all keys in its right subtree, and both subtrees are BSTs. The preorder listing writes the root, then the left subtree in preorder, then the right subtree in preorder. (a) Given an integer array $A[1..n]$, give an algorithm that answers Yes if $A$ is the preorder listing of some BST and No otherwise, with its worst-case running time. (b) Given an array $A[1..n]$ that is known to be such a listing, give an algorithm that builds a BST whose preorder listing is $A$, with its worst-case running time.

### Method 1: Shortcut, the root splits the rest into "smaller, then larger"
1. In any preorder listing of a BST, $A[1]$ is the root. All of the left subtree comes next, and every key there is smaller than $A[1]$; then the right subtree, with every key larger. So $A[2..n]$ must be a block of keys smaller than $A[1]$ followed by a block of keys larger than $A[1]$.
2. (a) Scan from $A[2]$ while the keys are smaller than $A[1]$; let the block end at $j$. Then check that every key in $A[j+1..n]$ is larger than $A[1]$ (an equal key also fails, since keys are strict). If not, answer No. If so, check the two blocks $A[2..j]$ and $A[j+1..n]$ recursively; an empty or one-element block is always fine. Answer Yes only if both recursive checks say Yes.
3. Correctness: if $A$ is a listing, the split is forced as in step 1 and each block is the listing of a subtree, so the algorithm says Yes. If the algorithm says Yes, build the tree with root $A[1]$, left subtree from the first block and right subtree from the second; by induction it is a BST with preorder $A$.
4. (b) The same recursion builds the tree: make a node for $A[1]$, find $j$, build the left subtree from $A[2..j]$ and the right subtree from $A[j+1..n]$, and attach them.
5. Running time: each call does linear work on its block. For a sorted (or reverse sorted) array every split is lopsided, giving $n + (n-1) + \dots + 1 = \Theta(n^2)$. So both algorithms take **$O(n^2)$ time in the worst case**, which is what CMI's solutions give.

### Method 2: A faster check with a stack, in $O(n)$
1. Walk through $A$ keeping a stack of the nodes on the current path whose right subtree is still open, and a lower bound `low` (start at $-\infty$).
2. For each key $x$: if $x \le$ `low`, answer No (it belongs to a left part that is already closed). While the stack top is smaller than $x$, pop it and set `low` to the popped key: $x$ goes into the right subtree of the last popped node, so later keys must exceed it. Push $x$.
3. If the scan ends without a No, answer Yes. Each key is pushed and popped at most once, so the time is $O(n)$.
4. The same idea builds the tree in $O(n)$ (attach $x$ as the right child of the last popped node, or as the left child of the stack top). The $O(n^2)$ answer above is enough for full marks; this is a bonus.

### Check it by computer
```python
import random, itertools
def check_split(A):
    if len(A) <= 1: return True
    r = A[0]; j = 1
    while j < len(A) and A[j] < r: j += 1
    if any(x <= r for x in A[j:]): return False
    return check_split(A[1:j]) and check_split(A[j:])
def check_stack(A):
    low, st = float("-inf"), []
    for x in A:
        if x <= low: return False
        while st and st[-1] < x: low = st.pop()
        st.append(x)
    return True
def preorder_of_some_bst(A):            # brute force: insert in order, compare preorder
    def ins(node, x):
        if node is None: return [x, None, None]
        if x == node[0]: raise ValueError
        i = 1 if x < node[0] else 2
        node[i] = ins(node[i], x); return node
    root = None
    try:
        for x in A: root = ins(root, x)
    except ValueError: return False
    out = []
    def pre(n):
        if n: out.append(n[0]); pre(n[1]); pre(n[2])
    pre(root); return out == list(A)
ok = all(check_split(list(p)) == check_stack(list(p)) == preorder_of_some_bst(list(p))
         for n in range(1, 7) for p in itertools.permutations(range(n)))
print(ok)   # True: both checks agree with the brute force on every permutation up to 6
```

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)
- [Binary search tree](https://en.wikipedia.org/wiki/Binary_search_tree)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2024-solutions.pdf)

## B2 | long | Automata · a faulty Kleene star construction | - | m=10 part=B
$M_1$ is an NFA with states $Q_1$, a single start state $q_1$, transitions $\Delta_1$ (which may include $\varepsilon$-moves) and final states $F_1$; it accepts $L_1 \subseteq \{0, 1\}^*$. Build $M_2$ with the same states and start state, final states $F_1 \cup \{q_1\}$, and transitions: all of $\Delta_1$, plus an $\varepsilon$-move from every state of $F_1$ back to $q_1$. Prove or disprove: $M_2$ accepts exactly $L_1^*$.

### Method 1: Shortcut, a loop back into the start state lets in extra strings
1. The claim is false. The trouble: making $q_1$ final also accepts any string that leads from $q_1$ back to $q_1$ inside $M_1$, even if $M_1$ never accepts it.
2. Counterexample: states $q_1$ and $p$, final state $p$ only, transitions $q_1 \xrightarrow{0} q_1$ and $q_1 \xrightarrow{1} p$. Then $L_1 = 0^*1$, the strings of 0s followed by one 1.
3. In $M_2$, the start state $q_1$ is final, and reading 0 from $q_1$ stays in $q_1$. So $M_2$ accepts the string 0.
4. But 0 is not in $L_1^*$: every non-empty string in $L_1^*$ is a concatenation of words of $L_1$, each ending in 1, so it ends in 1. **So $L(M_2) \ne L_1^*$: disproved.**

### Method 2: What does hold
1. $L_1^* \subseteq L(M_2)$ always: $\varepsilon$ is accepted because $q_1$ is final, and for $w = w_1 w_2 \cdots w_k$ with each $w_i \in L_1$, run $M_1$ on $w_1$ to a final state, take the new $\varepsilon$-move to $q_1$, run on $w_2$, and so on.
2. The reverse inclusion is what fails, exactly when some non-empty run returns to $q_1$ without passing a final state, as in the counterexample.
3. The textbook fix: add a fresh start state $q_0$, final, with an $\varepsilon$-move to $q_1$, and point the back-edges at $q_1$. Since nothing enters $q_0$, accepting $\varepsilon$ adds nothing else, and the construction is correct.

### Check it by computer
```python
# M2 for the counterexample: q1 -0-> q1, q1 -1-> p, p -eps-> q1; finals {p, q1}
delta = {("q1", "0"): {"q1"}, ("q1", "1"): {"p"}}
eps = {"p": {"q1"}}
def close(S):
    S = set(S); stack = list(S)
    while stack:
        for r in eps.get(stack.pop(), ()):
            if r not in S: S.add(r); stack.append(r)
    return S
def M2_accepts(w):
    S = close({"q1"})
    for c in w: S = close(set().union(*[delta.get((q, c), set()) for q in S]))
    return bool(S & {"p", "q1"})
import re
in_L1_star = lambda w: re.fullmatch(r"(0*1)*", w) is not None
print(M2_accepts("0"), in_L1_star("0"))   # True False: M2 accepts a string outside L1*
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Thompson's construction](https://en.wikipedia.org/wiki/Thompson%27s_construction)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2024-solutions.pdf)

## B3 | long | Probability · a random walk with steps 1 and 2 | - | m=10 part=B
You start at 0 on the number line and toss a fair coin again and again. Heads moves you 2 to the right, tails moves you 1 to the right. Show that the probability that you land on position $n$ (at some time) is $\frac13\left[2 + \left(-\frac12\right)^n\right]$.

### Method 1: Shortcut, you miss $n$ only by jumping over it from $n - 1$
1. Let $P_n$ be the probability of landing on $n$. You start on 0, so $P_0 = 1$.
2. The walk moves right by 1 or 2, so you skip $n$ exactly when you stand on $n - 1$ and then toss heads. Hence, for $n \ge 1$, $1 - P_n = \frac12 P_{n-1}$, that is $P_n = 1 - \frac12 P_{n-1}$.
3. Check the formula at $n = 0$: $\frac13(2 + 1) = 1$. Correct.
4. Induction step: if $P_{n-1} = \frac13\left[2 + (-\frac12)^{n-1}\right]$, then $P_n = 1 - \frac13 - \frac13 \cdot \frac12 (-\frac12)^{n-1} = \frac23 + \frac13 (-\frac12)^n$, which is the formula. **Done.**

### Method 2: The two-step recurrence (CMI's route)
1. You land on $n \ge 2$ either from $n - 1$ by tails or from $n - 2$ by heads. These two cases are disjoint: if you stand on $n - 2$ and toss heads, you never visit $n - 1$.
2. So $P_n = \frac12 P_{n-1} + \frac12 P_{n-2}$, with $P_0 = 1$ and $P_1 = \frac12$ (the first toss must be tails).
3. The characteristic equation $x^2 = \frac12 x + \frac12$ has roots $1$ and $-\frac12$, so $P_n = \alpha + \beta(-\frac12)^n$. From $P_0 = 1$ and $P_1 = \frac12$: $\alpha + \beta = 1$ and $\alpha - \frac{\beta}{2} = \frac12$, so $\alpha = \frac23$ and $\beta = \frac13$.
4. As $n$ grows, $P_n \to \frac23$: the average step is $\frac32$, so you visit about two positions out of three.

### Check it by computer
```python
from fractions import Fraction as F
import random
P = [F(1), F(1, 2)]
for n in range(2, 12): P.append(P[-1] / 2 + P[-2] / 2)
print(all(P[n] == F(1, 3) * (2 + F(-1, 2) ** n) for n in range(12)))   # True
random.seed(3); hits = 0; trials = 100000
for _ in range(trials):
    pos = 0
    while pos < 7: pos += random.choice([1, 2])
    hits += pos == 7
print(round(hits / trials, 3), float(F(1, 3) * (2 + F(-1, 2) ** 7)))    # both about 0.664
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2024-solutions.pdf)

## B4 | long | Combinatorics · a monochromatic right triangle | - | m=10 part=B
Every point of the plane with integer coordinates is coloured blue or green. Show that some isosceles right-angled triangle has all three vertices of the same colour.

### Method 1: Shortcut, look inside one 3 by 3 block of points
1. Any three corners of a square form an isosceles right triangle. So if some square with lattice corners has three corners of one colour, we are done. Assume, for a contradiction, that every such square has exactly two corners of each colour.
2. Look at the nine points $(x, y)$ with $0 \le x, y \le 2$. The big square with corners $(0,0), (2,0), (2,2), (0,2)$ has two blue and two green corners. Say the centre $(1,1)$ is blue.
3. If the two blue corners are next to each other on the big square, say $(0,0)$ and $(2,0)$, then they and the centre $(1,1)$ form an isosceles right triangle (right angle at the centre, both legs $\sqrt2$). All blue, done. So the blue corners are opposite: $(0,0)$ and $(2,2)$ blue, $(2,0)$ and $(0,2)$ green.
4. The unit square with corners $(0,0), (1,0), (1,1), (0,1)$ already has two blue corners, $(0,0)$ and $(1,1)$, so $(1,0)$ and $(0,1)$ are green. In the same way, the unit square at $(1,1), (2,1), (2,2), (1,2)$ forces $(2,1)$ and $(1,2)$ to be green.
5. Now $(0,1)$, $(0,2)$ and $(1,2)$ are all green, and they form an isosceles right triangle with the right angle at $(0,2)$ and legs of length 1. This contradicts the assumption. **So a one-coloured isosceles right triangle always exists**, in fact inside any 3 by 3 block of lattice points.

### Method 2: Why a smaller block is not enough
1. In a 2 by 2 block (one unit square) you can colour two corners blue and two green, and every triangle there uses three of the four corners, so it is two-coloured. So some larger block is needed.
2. The case split in Method 1 shows that 3 by 3 always works. The computer check below confirms it by trying all $2^9 = 512$ colourings of the nine points.

### Check it by computer
```python
import itertools
pts = [(x, y) for x in range(3) for y in range(3)]
def iso_right(a, b, c):
    for p, q, r in [(a, b, c), (b, a, c), (c, a, b)]:      # right angle at p
        u = (q[0] - p[0], q[1] - p[1]); v = (r[0] - p[0], r[1] - p[1])
        if u[0] * v[0] + u[1] * v[1] == 0 and u[0]**2 + u[1]**2 == v[0]**2 + v[1]**2 > 0:
            return True
    return False
tris = [t for t in itertools.combinations(pts, 3) if iso_right(*t)]
ok = all(any(col[pts.index(a)] == col[pts.index(b)] == col[pts.index(c)] for a, b, c in tris)
         for col in itertools.product([0, 1], repeat=9))
print(len(tris), ok)   # every one of the 512 colourings has a one-coloured triangle: True
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Ramsey theory](https://en.wikipedia.org/wiki/Ramsey_theory)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2024-solutions.pdf)

## B5 | long | Automata · reversal of languages | - | m=10 part=B
For a string, $\mathrm{rev}(\varepsilon) = \varepsilon$ and $\mathrm{rev}(wa) = a\,\mathrm{rev}(w)$ for a string $w$ and a letter $a$; for a language, $\mathrm{rev}(L) = \{\mathrm{rev}(w) : w \in L\}$. (a) Is $\mathrm{rev}(L_1 \cap L_2) = \mathrm{rev}(L_1) \cap \mathrm{rev}(L_2)$ for all languages $L_1, L_2$? (b) Prove or disprove: $w \in L \cap \mathrm{rev}(L)$ if and only if $w = \mathrm{rev}(w)$. (c) Show that if $L$ is regular, so is $\mathrm{rev}(L)$.

### Method 1: Shortcut, reversal is a bijection that undoes itself
1. Key fact: $\mathrm{rev}(\mathrm{rev}(w)) = w$ (by induction on the length of $w$). So $w \in \mathrm{rev}(L)$ exactly when $\mathrm{rev}(w) \in L$.
2. (a) Yes. $w \in \mathrm{rev}(L_1 \cap L_2)$ $\iff$ $\mathrm{rev}(w) \in L_1 \cap L_2$ $\iff$ $\mathrm{rev}(w) \in L_1$ and $\mathrm{rev}(w) \in L_2$ $\iff$ $w \in \mathrm{rev}(L_1)$ and $w \in \mathrm{rev}(L_2)$. Each step is reversible, so the two sets are equal.
3. (b) False in both directions. Take $L = \{ab, ba\}$. Then $\mathrm{rev}(L) = L$, so $ab \in L \cap \mathrm{rev}(L)$, yet $ab \ne \mathrm{rev}(ab) = ba$. The other direction fails too: $w = a$ is a palindrome but is not in $L \cap \mathrm{rev}(L)$. **Disproved.**
4. (c) Take a DFA $M$ for $L$ with start state $q_0$ and final states $F$. Build an NFA $M^R$: same states, every transition $p \xrightarrow{a} q$ turned into $q \xrightarrow{a} p$, start states $F$ (or one new start state with $\varepsilon$-moves to each state of $F$), and single final state $q_0$.
5. A path $q_0 \xrightarrow{a_1} \cdots \xrightarrow{a_k} f$ in $M$ with $f \in F$ is exactly a path $f \xrightarrow{a_k} \cdots \xrightarrow{a_1} q_0$ in $M^R$. So $M$ accepts $a_1 \cdots a_k$ if and only if $M^R$ accepts $a_k \cdots a_1$, and $L(M^R) = \mathrm{rev}(L)$. NFAs accept only regular languages, so **$\mathrm{rev}(L)$ is regular.**

### Method 2: (c) through regular expressions
1. Define $E^R$ for a regular expression $E$: $\emptyset^R = \emptyset$, $\varepsilon^R = \varepsilon$, $a^R = a$, $(E + F)^R = E^R + F^R$, $(EF)^R = F^R E^R$, $(E^*)^R = (E^R)^*$.
2. By induction on $E$, $L(E^R) = \mathrm{rev}(L(E))$. The only step needing care is concatenation: $\mathrm{rev}(uv) = \mathrm{rev}(v)\,\mathrm{rev}(u)$, which is why the order flips.
3. So a regular expression for $L$ gives one for $\mathrm{rev}(L)$.

### Check it by computer
```python
L = {"ab", "ba"}
rev = lambda w: w[::-1]
R = {rev(w) for w in L}
print(R == L, "ab" in L & R, "ab" == rev("ab"))   # True True False: (b) fails
# (c): reverse the DFA for "ends in ab" and test it on all short strings
import itertools
d = {(0, "a"): 1, (0, "b"): 0, (1, "a"): 1, (1, "b"): 2, (2, "a"): 1, (2, "b"): 0}
back = {}
for (p, c), q in d.items(): back.setdefault((q, c), set()).add(p)
def rev_accepts(w):
    S = {2}                                     # old final state is the start
    for c in w: S = set().union(*[back.get((q, c), set()) for q in S])
    return 0 in S                               # old start state is final
words = ["".join(p) for n in range(7) for p in itertools.product("ab", repeat=n)]
print(all(rev_accepts(w) == rev(w).endswith("ab") for w in words))   # True
```

### Sources
- [Lesson: Pumping lemma and closure properties](/lessons/pumping-lemma-and-closure)
- [Lesson: Finite automata](/lessons/finite-automata)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2024-solutions.pdf)

## B6 | long | Graph theory · kings in tournaments | - | m=10 part=B
A tournament is a directed graph with exactly one directed edge between every pair of distinct vertices. A king is a vertex from which every other vertex can be reached by a directed path of length at most 2. (a) Prove that every tournament has a king. (b) Can a tournament have more than one king? Justify.

### Method 1: Shortcut, a vertex with the most out-edges is a king
1. Let $v$ have the largest out-degree, and let $N^+(v)$ be the set of vertices $v$ beats. Every vertex of $N^+(v)$ is reached in one step.
2. Take any other vertex $u$ not in $N^+(v)$, $u \ne v$. Then $u$ beats $v$.
3. Suppose no vertex of $N^+(v)$ beats $u$. Then $u$ beats every vertex of $N^+(v)$ and also $v$, so its out-degree is at least $|N^+(v)| + 1$, more than $v$'s. That contradicts the choice of $v$.
4. So some $w \in N^+(v)$ beats $u$, and $v \to w \to u$ is a path of length 2. Every vertex is reached within 2 steps: **$v$ is a king.** (A one-vertex tournament is its own king.)
5. (b) Yes. In the directed triangle $x \to y \to z \to x$, each vertex reaches the next in one step and the one after in two. **All three vertices are kings.**

### Method 2: Induction on the number of vertices (CMI's route)
1. Remove any vertex $v$; the remaining tournament has a king $k$ by induction.
2. If $k \to v$, or $k \to w \to v$ for some $w$, then $k$ is still a king.
3. Otherwise $v \to k$, and $v$ beats every vertex $w$ that $k$ beats (if such a $w$ beat $v$, then $k \to w \to v$). Now $v$ reaches $k$ and all of $k$'s out-neighbours in one step, and a vertex $u$ that $k$ reaches by $k \to w \to u$ is reached by $v \to w \to u$. So $v$ is a king.
4. In fact a tournament can never have exactly two kings, but the question only asks whether more than one is possible, and the triangle settles it.

### Check it by computer
```python
import random, itertools
random.seed(5)
def kings(n, beats):
    out = lambda u: {w for w in range(n) if beats[u][w]}
    return [v for v in range(n)
            if all(u == v or u in out(v) or any(u in out(w) for w in out(v)) for u in range(n))]
ok = True
for _ in range(500):
    n = random.randint(1, 9)
    b = [[False] * n for _ in range(n)]
    for i, j in itertools.combinations(range(n), 2):
        if random.random() < 0.5: b[i][j] = True
        else: b[j][i] = True
    K = kings(n, b)
    top = max(range(n), key=lambda v: sum(b[v]))
    ok &= top in K
print(ok)                                                       # True: max out-degree is a king
tri = [[False, True, False], [False, False, True], [True, False, False]]
print(kings(3, tri))                                            # [0, 1, 2]
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Tournament (graph theory)](https://en.wikipedia.org/wiki/Tournament_(graph_theory))
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2024-solutions.pdf)

## B7 | long | Algorithms · dynamic programming (subsequence sum) | - | m=10 part=B
You are given an array $A[1..n]$ of positive integers and an integer $T \ge 0$. A subsequence is what is left after deleting zero or more elements. Give an algorithm that outputs True if some subsequence has sum exactly $T$ and False otherwise (it need not find the subsequence), running in time $O(n^c\,T^d)$ for constants $c$ and $d$ that you state. Explain why it is correct and why it is that fast.

### Method 1: Shortcut, a table of reachable sums
1. Let $R[i][j]$ be True when some subsequence of $A[1..i]$ has sum $j$, for $0 \le i \le n$ and $0 \le j \le T$. The answer is $R[n][T]$.
2. Base: $R[0][0]$ = True (the empty subsequence) and $R[0][j]$ = False for $j > 0$.
3. Step: $R[i][j] = R[i-1][j]$ OR ($A[i] \le j$ AND $R[i-1][j - A[i]]$). Sums above $T$ are never needed, because every element is positive, so a subsequence that passes $T$ can never come back to it.
4. Correctness: a subsequence of $A[1..i]$ with sum $j$ either leaves out $A[i]$ (then it is a subsequence of $A[1..i-1]$ with sum $j$) or uses it (then the rest has sum $j - A[i]$). The recurrence checks exactly these two cases, so by induction on $i$ every entry is right.
5. Time: $(n+1)(T+1)$ entries, each filled in $O(1)$ time, so $O(nT)$ (taking $T \ge 1$; for $T = 0$ answer True at once). **So $c = 1$ and $d = 1$.** Only two rows are needed at a time, so the space is $O(T)$.

### Method 2: The same idea as a set of sums
1. Keep the set $S$ of sums up to $T$ that some subsequence of the elements seen so far achieves. Start with $S = \{0\}$.
2. For each element $x$, replace $S$ by $S \cup \{s + x : s \in S,\ s + x \le T\}$. Each update touches at most $T + 1$ sums, so the total is again $O(nT)$.
3. Answer whether $T \in S$. Note that $O(nT)$ is pseudo-polynomial: $T$ can be exponential in the number of bits used to write it, and the general problem (Subset Sum) is NP-complete.

### Check it by computer
```python
import random, itertools
def has_sum(A, T):
    R = [True] + [False] * T
    for x in A:
        for j in range(T, x - 1, -1):          # go downwards so each element is used once
            R[j] = R[j] or R[j - x]
    return R[T]
random.seed(2); ok = True
for _ in range(400):
    A = [random.randint(1, 12) for _ in range(random.randint(0, 7))]
    T = random.randint(0, 40)
    brute = any(sum(c) == T for k in range(len(A) + 1) for c in itertools.combinations(A, k))
    ok &= has_sum(A, T) == brute
print(ok)   # True: the table agrees with trying every subsequence
```

### Sources
- [Lesson: Greedy, divide and conquer, dynamic programming](/lessons/greedy-divide-dp)
- [Subset sum problem](https://en.wikipedia.org/wiki/Subset_sum_problem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2024-solutions.pdf)
