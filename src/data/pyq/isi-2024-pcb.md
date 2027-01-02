---
id: isi-2024-pcb
exam: isi-cmi
year: 2024
subject: Computer Science (M.Tech CS and M.Tech Cryptology and Security)
title: ISI Admission Test 2024, M.Tech CS and CrS, PCB (descriptive paper)
paper: https://admission.isical.ac.in/PreviousQuestion/MTech-CS-and-CrS-PCB-2024.pdf
source: official
status: unverified
key: ISI publishes the PCB question paper but no answer key or model solutions, so every answer here is our own full solution. Programs, queries and algorithms were run on test data, and proofs were checked on small cases by computer.
marking: Part A has three questions (5, 8 and 7 marks). Part B has a CS group and a non-CS group of ten questions each, every question worth 10 marks. The question paper itself prints no rule on how many questions to attempt. Answers are written out in full with working; there are no options and no negative marking.
notes: Three non-CS questions repeat CS questions: non-CS Q1 is C3, Q2 is C4 and Q3 is C5, so each is solved once, under its C number, and the non-CS questions here are numbered N4 to N10 as on the paper. C6 (functional completeness of a gate T) is left out because its gate and truth table are given only in figures that we could not read reliably. In the PDF's text a few relation symbols (such as ≤ and ≥) do not survive; where that happens (A2(b), C5, C9(b)) we say which reading we use and why only that reading makes sense. Questions are restated in our own words; open the official paper for the exact wording. Method 1 is the answer we would write in the hall; later methods give a second route or a computer check.
---

## A1 | long | Logical reasoning · honest, liar and normal suspects | - | m=5 part=A
Each person is one of three kinds: **honest** (always tells the truth), **liar** (always lies) or **normal** (sometimes tells the truth, sometimes lies). A crime was committed by one of the suspects $A$, $B$, $C$. It is known for certain that exactly one of the three is honest, and that the honest one committed the crime. They say:

- $A$: "I did not commit the crime."
- $B$: "Yes, $A$ did not commit the crime."
- $C$: "$B$ is not normal."

Who committed the crime? Justify your answer.

### Method 1: Shortcut, the criminal is honest, so the criminal cannot deny it
1. **$A$ is not honest.** If $A$ were honest, $A$ would be the criminal, and then "I did not commit the crime" would be a lie, which an honest person never tells. So $A$ is not honest, and therefore $A$ did not commit the crime (only the honest one did).
2. **So $A$'s statement is true, and $A$ is normal.** A liar never says something true, so $A$ is not a liar either. Hence $A$ is normal.
3. **$B$'s statement is also true**, so $B$ is not a liar: $B$ is honest or normal.
4. **$C$ is not honest.** Suppose $C$ were honest. Then "$B$ is not normal" is true, so $B$ is honest or a liar; $B$ is not a liar (step 3), so $B$ would be honest too. That makes two honest people, but exactly one is honest. Contradiction.
5. The honest person is neither $A$ nor $C$, so it is $B$, and $B$ committed the crime. **Answer: $B$.**
6. **Check that everything fits.** $B$ honest says the true "$A$ did not do it". $C$'s statement "$B$ is not normal" is then true, so $C$ is not a liar, and $C$ is not honest, so $C$ is normal. $A$ is normal. Exactly one honest person, and it is the criminal. The story is consistent, and steps 1 to 5 show it is the only one.

### Check it by computer
```python
import itertools
found = []
for kinds in itertools.product("HLN", repeat=3):          # honest, liar, normal for A, B, C
    T = dict(zip("ABC", kinds))
    if kinds.count("H") != 1: continue
    culprit = [p for p in "ABC" if T[p] == "H"][0]
    said = {"A": culprit != "A", "B": culprit != "A", "C": T["B"] != "N"}   # truth value of each statement
    if all((T[p] != "H" or said[p]) and (T[p] != "L" or not said[p]) for p in "ABC"):
        found.append((T, culprit))
print(found)          # one solution: A normal, B honest, C normal; culprit B
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Knights and Knaves](https://en.wikipedia.org/wiki/Knights_and_Knaves)

## A2 | long | Complex numbers · roots of unity and repeated squaring | - | m=8 part=A
For a set $S\subseteq\mathbb C$ let $S^2=\{x^2 : x\in S\}$. Call $S$ **engulfing** if either $|S|=1$, or both $|S^2|=|S|/2$ and $S^2$ is itself engulfing.

(a) Find an engulfing set with exactly $4$ elements (4 marks).

(b) Find an engulfing set with at least $6$ elements (4 marks).

### Method 1: Shortcut, roots of unity halve when you square them
1. **(a)** Take $S=\{1,-1,i,-i\}$, the fourth roots of unity. Squaring gives $1,1,-1,-1$, so $S^2=\{1,-1\}$ and $|S^2|=2=|S|/2$.
2. Next, $\{1,-1\}^2=\{1\}$, which has $1=2/2$ elements, and a one-element set is engulfing by definition. So $\{1,-1\}$ is engulfing, and hence $S$ is. **Answer (a): $\{1,-1,i,-i\}$.**
3. **Sizes must be powers of $2$.** If $S$ is engulfing with $|S|>1$, then $|S|=2|S^2|$, and $S^2$ is engulfing, so by induction $|S|=2^k$. So no engulfing set has $6$ or $7$ elements, and the smallest size that is at least $6$ is $8$.
4. **(b)** Take the eighth roots of unity $S=\{e^{2\pi i j/8}: j=0,\dots,7\}=\{\pm1,\pm i,\pm\tfrac{1+i}{\sqrt2},\pm\tfrac{1-i}{\sqrt2}\}$. Squaring $e^{2\pi ij/8}$ gives $e^{2\pi ij/4}$, and $j$ and $j+4$ give the same square, so $S^2$ is exactly the four fourth roots of unity: $|S^2|=4=8/2$.
5. $S^2=\{1,-1,i,-i\}$ is engulfing by part (a), so $S$ is engulfing. **Answer (b): the eight eighth roots of unity.** In general the $2^k$-th roots of unity form an engulfing set of size $2^k$.
6. (The symbol between "cardinality" and "6" is lost in the PDF's text. It must be "at least": "at most 6" is already answered by (a), and step 3 shows "exactly 6" is impossible.)

### Method 2: Why squaring a set of roots of unity halves it
1. The map $x\mapsto x^2$ sends the group of $m$-th roots of unity to itself. Its kernel is $\{1,-1\}$ when $m$ is even, so each square is hit exactly twice, and the image has $m/2$ elements: the $(m/2)$-th roots of unity.
2. Starting from $m=8$ this gives $8\to4\to2\to1$, halving at every stage, which is exactly the engulfing condition.
3. Scaling keeps the property: if $S$ is engulfing and $r\ne0$, then $(rS)^2=r^2S^2$, so $rS$ is engulfing too. For example $\{2,-2,2i,-2i\}$ squares to $\{4,-4\}$ and then to $\{16\}$.

### Check it by computer
```python
import cmath
def distinct(S):                      # drop numbers equal up to rounding error, keeping the exact values
    out = []
    for x in S:
        if all(abs(x - y) > 1e-9 for y in out): out.append(x)
    return out
def engulfing(S):
    S = distinct(S)
    if len(S) == 1: return True
    T = distinct([x * x for x in S])
    return 2 * len(T) == len(S) and engulfing(T)
four = [1, -1, 1j, -1j]
eight = [cmath.exp(2j * cmath.pi * j / 8) for j in range(8)]
six = [cmath.exp(2j * cmath.pi * j / 6) for j in range(6)]
print(engulfing(four), engulfing(eight), engulfing(six))   # True True False
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Root of unity](https://en.wikipedia.org/wiki/Root_of_unity)

## A3 | long | Algorithms · greedy vertex cover fails | - | m=7 part=A
A minimum vertex cover of a graph is a smallest set of vertices that contains at least one end of every edge. An algorithm claims to find one by repeating: pick a vertex of maximum degree and delete it (with its edges) from the graph; it stops as soon as the chosen vertices cover every edge. Construct a graph on which this algorithm does not return a minimum vertex cover.

### Method 1: Shortcut, a centre whose neighbours each carry a pendant leaf
1. **The graph.** Take a centre $c$ joined to $u_1,u_2,u_3$, and give each $u_j$ one extra neighbour $\ell_j$ (a leaf). Seven vertices and six edges: $cu_1,cu_2,cu_3,u_1\ell_1,u_2\ell_2,u_3\ell_3$ (drawn below).
2. **Degrees.** $c$ has degree $3$, each $u_j$ degree $2$, each $\ell_j$ degree $1$. So the algorithm must pick $c$ first: it is the unique vertex of maximum degree.
3. **After deleting $c$** the graph is three separate edges $u_1\ell_1,u_2\ell_2,u_3\ell_3$. Each needs its own vertex, so the algorithm picks three more vertices. It returns a cover of size $4$, for example $\{c,u_1,u_2,u_3\}$.
4. **A smaller cover exists.** $\{u_1,u_2,u_3\}$ covers all six edges (every edge has some $u_j$ as an end). It is minimum, since the three edges $u_j\ell_j$ share no vertex, so any cover needs at least $3$ vertices.
5. So the algorithm returns $4$ vertices while the minimum is $3$. **Answer: the "spider" with centre $c$, legs $c\!-\!u_j\!-\!\ell_j$ for $j=1,2,3$.** Choosing the highest-degree vertex looks greedy-safe, but here the best cover avoids it entirely.

```figure The spider graph: the centre c has the largest degree, yet the minimum cover is the three middle vertices u1, u2, u3 (blue), and the centre is not needed at all.
<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A centre vertex c joined to three vertices u1, u2, u3, each of which is joined to its own leaf l1, l2, l3; the vertices u1, u2, u3 are highlighted as the minimum vertex cover">
<rect width="560" height="260" fill="#f7f8fe"/>
<line x1="280" y1="50" x2="140" y2="135" stroke="#1b2160" stroke-width="2"/>
<line x1="280" y1="50" x2="280" y2="135" stroke="#1b2160" stroke-width="2"/>
<line x1="280" y1="50" x2="420" y2="135" stroke="#1b2160" stroke-width="2"/>
<line x1="140" y1="135" x2="140" y2="215" stroke="#1b2160" stroke-width="2"/>
<line x1="280" y1="135" x2="280" y2="215" stroke="#1b2160" stroke-width="2"/>
<line x1="420" y1="135" x2="420" y2="215" stroke="#1b2160" stroke-width="2"/>
<circle cx="280" cy="50" r="18" fill="#e8553a"/>
<circle cx="140" cy="135" r="18" fill="#2a3bd1"/>
<circle cx="280" cy="135" r="18" fill="#2a3bd1"/>
<circle cx="420" cy="135" r="18" fill="#2a3bd1"/>
<circle cx="140" cy="215" r="18" fill="#64748b"/>
<circle cx="280" cy="215" r="18" fill="#64748b"/>
<circle cx="420" cy="215" r="18" fill="#64748b"/>
<text x="280" y="55" font-size="14" fill="#ffffff" text-anchor="middle">c</text>
<text x="140" y="140" font-size="14" fill="#ffffff" text-anchor="middle">u1</text>
<text x="280" y="140" font-size="14" fill="#ffffff" text-anchor="middle">u2</text>
<text x="420" y="140" font-size="14" fill="#ffffff" text-anchor="middle">u3</text>
<text x="140" y="220" font-size="14" fill="#ffffff" text-anchor="middle">l1</text>
<text x="280" y="220" font-size="14" fill="#ffffff" text-anchor="middle">l2</text>
<text x="420" y="220" font-size="14" fill="#ffffff" text-anchor="middle">l3</text>
<text x="310" y="40" font-size="13" fill="#e8553a">degree 3: picked first</text>
<text x="440" y="140" font-size="13" fill="#2a3bd1">minimum cover</text>
</svg>
```

### Method 2: A bigger family where greedy does even worse
1. The same idea scales: join a centre to $k$ vertices $u_1,\dots,u_k$ and give each $u_j$ a leaf. Greedy takes the centre and then $k$ more, $k+1$ in all, against the optimum $k$.
2. Worse examples exist. A standard textbook construction gives bipartite graphs on which this rule (with ties broken against it) picks about $k\ln k$ vertices while $k$ suffice, so the max-degree greedy rule is not even within a constant factor of the optimum; its ratio can grow like $\log k$.
3. For an exam answer the seven-vertex spider is enough: it is small, the algorithm has no ties at the first step, and the gap is easy to check by hand.

### Check it by computer
```python
import itertools
edges = [("c","u1"), ("c","u2"), ("c","u3"), ("u1","l1"), ("u2","l2"), ("u3","l3")]
def greedy(E):
    E, cover = set(E), []
    while E:
        deg = {}
        for a, b in E:
            deg[a] = deg.get(a, 0) + 1; deg[b] = deg.get(b, 0) + 1
        v = max(deg, key=deg.get)
        cover.append(v); E = {e for e in E if v not in e}
    return cover
V = sorted({x for e in edges for x in e})
opt = min(len(S) for r in range(len(V) + 1) for S in itertools.combinations(V, r)
          if all(a in S or b in S for a, b in edges))
print(len(greedy(edges)), opt)      # 4 3
```

### Sources
- [Lesson: NP-completeness](/lessons/np-completeness)
- [Vertex cover](https://en.wikipedia.org/wiki/Vertex_cover)

## C1 | long | Data structures · merging two AVL trees by one link | - | m=10 part=CS
$T_1$ and $T_2$ are binary search trees with roots $\mathit{Root}_1$ and $\mathit{Root}_2$. $T_1$ is an AVL tree with $M>0$ nodes and $T_2$ an AVL tree with $N>0$ nodes; each node has the fields value, left-link and right-link, and the two trees share no value. To **merge** $T_2$ with $T_1$ means to make one binary search tree by attaching $\mathit{Root}_2$ to a free (null) left or right link of some node of $T_1$; inserting the nodes of one tree into the other one at a time is not allowed.

(a) Give two AVL trees $T_A$ with $6$ integer values and $T_B$ with $7$ integer values, with no value in common, such that $T_B$ cannot be merged with $T_A$ (4 marks).

(b) Design an algorithm that takes AVL trees $T_1,T_2$ and merges $T_2$ with $T_1$ if possible, otherwise reports an error. Explain it, find its time complexity, and find the largest possible height of the merged tree in terms of the heights $h_1,h_2$ of $T_1,T_2$ (4 + 2 marks).

### Method 1: Shortcut, $T_2$ must fit in one gap between consecutive keys of $T_1$
1. **When is a merge possible?** After attaching, $T_2$ is one subtree hanging from a null link of $T_1$. Each null link of $T_1$ stands for an open interval between two consecutive keys of $T_1$ (or beyond the smallest or largest key), and a BST needs every key placed there to lie in that interval. So the merge is possible **if and only if no key of $T_1$ lies between $\min T_2$ and $\max T_2$**, and then the link is the one whose interval contains $T_2$'s keys.
2. **(a)** Take $T_A$ with keys $10,20,30,40,50,60$: root $40$, left child $20$ (children $10$ and $30$), right child $60$ (left child $50$). Heights of sibling subtrees differ by at most $1$ everywhere, so it is AVL. Take $T_B$ with keys $5,15,25,35,45,55,65$: root $35$, children $15$ and $55$, and leaves $5,25,45,65$, a perfect tree. $T_B$ has $\min=5$ and $\max=65$, and $T_A$'s key $10$ lies between them. Wherever $T_B$ hangs, $5$ and $65$ sit in the same subtree while $10$ is outside it, so no attachment keeps the BST order. **$T_B$ cannot be merged with $T_A$.**
3. **(b) Algorithm.**
```text
MERGE(Root1, Root2):
    lo <- value of the leftmost node of T2      (follow left links from Root2)
    hi <- value of the rightmost node of T2     (follow right links from Root2)
    v  <- Root1
    loop:
        if lo < v.value:
            if hi > v.value: report ERROR       (v lies strictly inside T2's range)
            if v.left = NULL: v.left <- Root2; return Root1
            v <- v.left
        else:                                   (lo > v.value, hence all of T2 > v.value)
            if v.right = NULL: v.right <- Root2; return Root1
            v <- v.right
```
4. **Why it is right.** The walk is an ordinary BST search for `lo`. At each node $v$ it checks that all of $T_2$ is on the same side of $v$. When it reaches a null link, the last node where it turned left is the successor of `lo` in $T_1$ and the last node where it turned right is the predecessor, and the checks have shown that `hi` is below the successor. So every key of $T_2$ lies in the gap of that null link, and the result is a BST. If the algorithm reports an error, some key $v$ of $T_1$ has $\text{lo}<v<\text{hi}$, so by step 1 no merge exists.
5. **Time.** Finding `lo` and `hi` takes $O(h_2)$ steps, the walk in $T_1$ takes $O(h_1)$ steps, and the attachment is $O(1)$. Since AVL trees have height $O(\log)$ of their size, the total is $O(h_1+h_2)=O(\log M+\log N)$.
6. **Height.** Count the height of a single node as $0$. A null link of $T_1$ is at depth at most $h_1+1$ (a child link of a deepest node), so $\mathit{Root}_2$ lands at depth at most $h_1+1$ and its deepest descendant at depth at most $h_1+1+h_2$. **The merged height is at most $h_1+h_2+1$**, and this is reached when $T_2$'s keys fit under a deepest leaf of $T_1$ (for example $T_1=\{10,20,30\}$, $T_2=\{31,32\}$: height $1+1+1=3$). If height counts nodes instead (a single node has height $1$), the bound reads $h_1+h_2$. The merged tree need not be AVL any more.

### Check it by computer
```python
import random
class Node:
    def __init__(s, v): s.value, s.left, s.right = v, None, None
def build(vals):                           # balanced BST from sorted values: an AVL tree
    vals = sorted(vals)
    if not vals: return None
    m = len(vals) // 2
    n = Node(vals[m]); n.left, n.right = build(vals[:m]), build(vals[m + 1:]); return n
def height(r): return -1 if r is None else 1 + max(height(r.left), height(r.right))
def inorder(r): return [] if r is None else inorder(r.left) + [r.value] + inorder(r.right)
def merge(root1, root2):
    lo = root2
    while lo.left: lo = lo.left
    hi = root2
    while hi.right: hi = hi.right
    lo, hi, v = lo.value, hi.value, root1
    while True:
        if lo < v.value:
            if hi > v.value: return None   # error: cannot merge
            if v.left is None: v.left = root2; return root1
            v = v.left
        else:
            if v.right is None: v.right = root2; return root1
            v = v.right
print(merge(build([10, 20, 30, 40, 50, 60]), build([5, 15, 25, 35, 45, 55, 65])))   # None
for _ in range(2000):
    vals = random.sample(range(200), random.randint(2, 30)); k = random.randint(1, len(vals) - 1)
    A, B = vals[:k], vals[k:]
    T1, T2 = build(A), build(B); h1, h2 = height(T1), height(T2)
    R = merge(T1, T2)
    assert (R is not None) == (not any(min(B) < a < max(B) for a in A))
    if R: assert inorder(R) == sorted(vals) and height(R) <= h1 + h2 + 1
print("all random cases agree")
```

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)
- [AVL tree](https://en.wikipedia.org/wiki/AVL_tree)

## C2 | long | Algorithms · sorting a rise-then-fall array in linear time | - | m=10 part=CS
An array $X[0..n-1]$ of $n$ distinct elements satisfies
$$X[0]<X[1]<\cdots<X[i-1]<X[i]>X[i+1]>\cdots>X[n-1]$$
for some index $i$: it rises to a peak at $i$ and then falls. Give a linear-time algorithm to sort $X$.

### Method 1: Shortcut, the smallest remaining element is always at one of the two ends
1. **Key fact.** In a rise-then-fall array the minimum is $X[0]$ or $X[n-1]$: everything left of the peak is larger than $X[0]$, everything right of it is larger than $X[n-1]$. Removing an end element leaves an array of the same shape.
2. **Algorithm.** Keep two pointers, `lo` at the left end and `hi` at the right end. Repeat $n$ times: compare $X[\text{lo}]$ with $X[\text{hi}]$, copy the smaller to the next place of the output array $Y$, and move that pointer inward. (When `lo` = `hi` the single element left is copied.)
```c
void sort_rise_fall(const int X[], int Y[], int n) {
    int lo = 0, hi = n - 1;
    for (int k = 0; k < n; k++) {          /* smallest remaining value is at an end */
        if (X[lo] < X[hi]) Y[k] = X[lo++];
        else               Y[k] = X[hi--];
    }
}
```
3. **Correctness.** Invariant: before step $k$, $Y[0..k-1]$ holds the $k$ smallest elements in ascending order, and $X[\text{lo}..\text{hi}]$ holds the rest and still rises then falls. By step 1 the smaller end is the minimum of what is left, so appending it keeps $Y$ sorted and keeps the invariant. After $n$ steps $Y$ is $X$ sorted.
4. **Time.** Each step does one comparison and $O(1)$ work, so $n$ steps cost $\Theta(n)$ time (at most $n-1$ comparisons) and $\Theta(n)$ extra space for $Y$. For $X=(2,5,9,14,11,7,3,1)$ the output is $1,2,3,5,7,9,11,14$. **Answer: merge from both ends, $\Theta(n)$ time.**

### Method 2: Find the peak, reverse the falling part, merge
1. Scan once to find the peak $i$ (the first index with $X[i]>X[i+1]$, or $n-1$ if none): at most $n-1$ comparisons.
2. $X[0..i]$ is ascending and $X[i+1..n-1]$ is descending; reverse the second part in place, with no comparisons.
3. Merge the two ascending runs with the standard two-pointer merge: at most $n-1$ comparisons. Total $\Theta(n)$. Method 1 is the same merge done without the explicit reversal.
4. Both beat the $\Omega(n\log n)$ lower bound for general comparison sorting because the shape of the input already tells us almost all of the order.

### Check it by computer
```python
import random
def sort_rise_fall(X):
    lo, hi, Y = 0, len(X) - 1, []
    while lo <= hi:
        if X[lo] < X[hi]: Y.append(X[lo]); lo += 1
        else: Y.append(X[hi]); hi -= 1
    return Y
print(sort_rise_fall([2, 5, 9, 14, 11, 7, 3, 1]))
for _ in range(3000):
    v = random.sample(range(1000), random.randint(1, 25)); v.sort()
    peak = v.pop(); left = sorted(random.sample(v, random.randint(0, len(v))))
    right = sorted(set(v) - set(left), reverse=True)
    X = left + [peak] + right
    assert sort_rise_fall(X) == sorted(X)
print("all random rise-then-fall arrays sorted correctly")
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Bitonic sequences](https://en.wikipedia.org/wiki/Bitonic_sorter)

## C3 | long | Linear algebra · determinant of a ±1 matrix | - | m=10 part=CS
(This is also Q1 of the non-CS group.)

$A=(a_{ij})$ is an $n\times n$ matrix with every entry $a_{ij}\in\{1,-1\}$. Prove that $2^{n-1}$ divides $\det A$.

### Method 1: Shortcut, subtract the first row and factor out a 2 from each other row
1. Subtract row $1$ from each of rows $2,\dots,n$. These row operations do not change the determinant.
2. An entry of a new row is $a_{ij}-a_{1j}$, a difference of two numbers from $\{1,-1\}$, so it is $0$, $2$ or $-2$. Every entry of rows $2,\dots,n$ is now even.
3. Take a factor $2$ out of each of these $n-1$ rows (the determinant is linear in each row): $\det A=2^{n-1}\det B$, where row $1$ of $B$ is row $1$ of $A$ and the other rows have entries in $\{0,1,-1\}$.
4. $B$ has integer entries, so $\det B$ is an integer (the Leibniz formula is a sum of products of entries). **Hence $2^{n-1}\mid\det A$.** For $n=1$ the claim is $1\mid\det A$, true trivially.
5. Example: $\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ has determinant $-2$, divisible by $2^1$.

### Method 2: The bound is the best possible in general
1. The divisibility cannot be improved to $2^n$ for every $n$: for $n=2$ the matrix above has $\det=-2$, not divisible by $4$.
2. It is also why determinants of $\pm1$ matrices come in steps of $2^{n-1}$: for $n=3$ the possible values are $0,\pm4$, and for $n=4$ they are $0,\pm8,\pm16$.
3. The same argument proves the statement for any matrix whose entries are all odd: after subtracting row $1$ every other row is even.

### Check it by computer
```python
import itertools
import numpy as np
for n in (2, 3, 4):
    dets = set()
    for entries in itertools.product((1, -1), repeat=n * n):
        d = round(np.linalg.det(np.array(entries).reshape(n, n)))   # exact after rounding for these sizes
        assert d % 2**(n - 1) == 0
        dets.add(d)
    print(n, sorted(dets))
# 2 [-2, 0, 2]   3 [-4, 0, 4]   4 [-16, -8, 0, 8, 16]
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Determinant: properties](https://en.wikipedia.org/wiki/Determinant)

## C4 | long | Graph theory · every colour class of an optimal colouring has a full vertex | - | m=10 part=CS
(This is also Q2 of the non-CS group.)

A proper vertex colouring gives adjacent vertices different colours; it is optimal if it uses the fewest colours possible, $\chi(G)$. $G$ is a graph with an optimal colouring. Show that for each colour $i$ there is a vertex of colour $i$ that is adjacent to vertices of every other colour.

### Method 1: Shortcut, otherwise recolour the whole class and save a colour
1. Let the optimal colouring use colours $1,\dots,k$, $k=\chi(G)$. Every colour is used (else fewer colours would do). If $k=1$ the claim is empty, so take $k\ge2$.
2. Suppose, for contradiction, that some colour $i$ has **no** such vertex. Then every vertex $v$ of colour $i$ misses some colour $j(v)\ne i$ among its neighbours.
3. **Recolour** every vertex $v$ of colour $i$ with $j(v)$, all at once, and leave every other vertex alone.
4. **The result is proper.** Take a recoloured $v$. Its neighbours are not of colour $i$ (the class $i$ is independent, because the colouring was proper), so none of them was recoloured, and none of them has colour $j(v)$ by the choice of $j(v)$. Edges not touching class $i$ are unchanged.
5. The new colouring is proper and uses only the $k-1$ colours other than $i$, so $\chi(G)\le k-1$, contradicting optimality.
6. **So every colour class contains a vertex adjacent to all $k-1$ other colours.** (Such a vertex is called a b-vertex; the statement says every optimal colouring is a b-colouring.)

### Method 2: The same idea read as a greedy step
1. Think of it as a "can colour $i$ be eliminated?" test. A vertex of colour $i$ that misses colour $j$ can be moved to class $j$ safely on its own.
2. The proof of Method 1 says that if **every** vertex of class $i$ can be moved, class $i$ disappears. Moves inside the same class never conflict, because no two vertices of a class are adjacent.
3. So in an optimal colouring at least one vertex of each class is stuck, that is, it sees all the other colours. This is also the reasoning behind the Grundy (first-fit) number and the b-chromatic number studied in colouring theory.

### Check it by computer
```python
import random, itertools
def colourings(n, E, k):
    for c in itertools.product(range(k), repeat=n):
        if all(c[a] != c[b] for a, b in E): yield c
random.seed(1); bad = 0
for _ in range(150):
    n = random.randint(2, 7)
    E = [e for e in itertools.combinations(range(n), 2) if random.random() < 0.5]
    k = next(k for k in range(1, n + 1) if any(True for _ in colourings(n, E, k)))
    for c in colourings(n, E, k):                         # every optimal colouring
        nb = lambda v: {c[u] for u in range(n) if (u, v) in E or (v, u) in E}
        for col in range(k):
            bad += not any(nb(v) >= set(range(k)) - {col} for v in range(n) if c[v] == col)
print("violations:", bad)                                 # 0
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [b-chromatic number](https://en.wikipedia.org/wiki/B-coloring)

## C5 | long | Theory of computation · a language that is regular either way | - | m=10 part=CS
(This is also Q3 of the non-CS group.)

Primes $p$ and $q$ are twin primes if $q=p+2$. Let
$$L=\{1^n : \text{there are twin primes } p,q \text{ with } q\ge p\ge n\}\subseteq\{1\}^*,$$
the strings of $n$ ones such that some twin-prime pair lies at or beyond $n$. Prove that $L$ is regular, whether there are finitely many or infinitely many twin primes.

### Method 1: Shortcut, either $L$ is everything or $L$ is finite
1. Nobody knows whether there are infinitely many twin primes (the twin prime conjecture is open). We do not need to know: we prove "regular" in each case separately, and one of the two cases is true.
2. **Case 1: infinitely many twin primes.** For any $n$ there is a twin pair with $p\ge n$, so every $1^n$ is in $L$. Then $L=\{1\}^*$, accepted by a one-state DFA, so $L$ is regular.
3. **Case 2: finitely many.** There is a largest twin pair, say $(P,P+2)$ (at least $(3,5)$ exists). Then $1^n\in L$ exactly when $n\le P$, so $L=\{1^0,1^1,\dots,1^P\}$, a finite language. Every finite language is regular (a DFA with states $0,1,\dots,P+1$ counting ones, with $P+1$ a dead state).
4. In both cases $L$ is regular. **So $L$ is regular**, even though we cannot say which DFA accepts it. The proof is non-constructive: it proves existence without exhibiting the automaton.
5. **Reading note.** The inequality signs in the definition of $L$ are lost in the PDF's text. With $q=p+2$, a condition "$q\le p$" is impossible, so the intended condition is a twin pair at or beyond $n$, as above; the same proof works with $>$ instead of $\ge$. (Under the other possible reading, "a twin pair with $q\le n$", $L=\{1^n:n\ge5\}$ because $(3,5)$ is a twin pair, which is also regular.)

### Method 2: The general principle behind it
1. For any set $A\subseteq\mathbb N$ that is **downward closed** (if $n\in A$ and $m<n$ then $m\in A$), the unary language $\{1^n:n\in A\}$ is regular: $A$ is either all of $\mathbb N$ or $\{0,\dots,P\}$ for some $P$.
2. Our set $A=\{n:\exists\text{ twin pair with }p\ge n\}$ is downward closed: a twin pair beyond $n$ is also beyond any $m<n$.
3. So regularity follows at once. The same trick shows, for instance, that $\{1^n:\text{there are } n \text{ consecutive 7s somewhere in the decimal digits of } \pi\}$ is regular, though we do not know which regular language it is.

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Twin prime conjecture](https://en.wikipedia.org/wiki/Twin_prime)

## C7 | long | Computer organisation · replacing one cache level by two without slowing down | - | m=10 part=CS note="We use the usual hierarchical model, with the L1 hit time the same before and after; under a model that ignores the L1 time and lets L1 and L2 be looked up in parallel, (c) would give 5/9 instead."
A processor has a single cache level, L1, with hit rate $95\%$. You must redesign the hierarchy, without increasing the effective memory access time (EMAT), using a smaller, cheaper L1 with hit rate $0.9$ plus an L2 cache.

(a) Show that the access time of L2 must be at most half the main memory access time.

(b) Find the minimum L2 hit rate needed to keep the EMAT.

(c) If the L2 access time is $1/10$ of the main memory access time, find the minimum L2 hit rate needed.

### Method 1: Shortcut, the 10% of L1 misses must cost no more than the old 5%
1. **Model.** Let $t_1$ be the L1 access time (the same in both designs), $t_2$ the L2 access time, $t_m$ the main memory access time, and $h_2$ the L2 hit rate among accesses that miss in L1. Each level is tried in turn, so
$$\text{old EMAT}=t_1+0.05\,t_m,\qquad \text{new EMAT}=t_1+0.1\,\big(t_2+(1-h_2)\,t_m\big).$$
2. **The requirement.** New $\le$ old means $0.1\,(t_2+(1-h_2)t_m)\le0.05\,t_m$, that is
$$t_2+(1-h_2)\,t_m\le\tfrac12\,t_m .$$
3. **(a)** Since $(1-h_2)t_m\ge0$, this forces $t_2\le\tfrac12 t_m$. Even a perfect L2 ($h_2=1$) only meets the target if its access time is at most half of main memory's. **Part (a) proved.** The reason in words: twice as many accesses now leave L1, so each of them may cost at most half as much as a trip to memory used to.
4. **(b)** Solving the inequality of step 2 for $h_2$:
$$h_2\ \ge\ \frac12+\frac{t_2}{t_m}.$$
This is the minimum L2 hit rate, and it is at most $1$ exactly when (a) holds. **Answer (b): $h_2\ge\tfrac12+t_2/t_m$.**
5. **(c)** With $t_2=t_m/10$: $h_2\ge0.5+0.1=0.6$. **Answer (c): the L2 hit rate must be at least $60\%$.**
6. **Check with numbers.** Take $t_1=1$, $t_m=100$, $t_2=10$. Old EMAT $=1+5=6$. New with $h_2=0.6$: $1+0.1(10+0.4\cdot100)=1+5=6$, equal; any higher $h_2$ is faster.
7. **Assumption.** A smaller L1 is usually no slower, so keeping $t_1$ the same is the safe case: if the new L1 is faster, the condition above is sufficient with room to spare.

### Method 2: Count the extra time per L1 miss
1. Per 100 accesses the old design goes to memory 5 times: extra cost $5t_m$ beyond L1.
2. The new design sends 10 accesses to L2 (cost $10t_2$), and $10(1-h_2)$ of them on to memory (cost $10(1-h_2)t_m$).
3. Require $10t_2+10(1-h_2)t_m\le5t_m$: divide by $10t_m$ to get $t_2/t_m+1-h_2\le\tfrac12$, the same inequality, giving (a) $t_2\le t_m/2$, (b) $h_2\ge\tfrac12+t_2/t_m$ and (c) $h_2\ge0.6$.

### Check it by computer
```python
from sympy import symbols, solve, Rational, simplify
t1, t2, tm, h2 = symbols("t1 t2 tm h2", positive=True)
old = t1 + Rational(5, 100) * tm
new = t1 + Rational(1, 10) * (t2 + (1 - h2) * tm)
hmin = solve(new - old, h2)[0]
print(simplify(hmin))                      # t2/tm + 1/2
print(hmin.subs(t2, tm / 10))              # 3/5
print(solve(hmin - 1, t2))                 # [tm/2]: h2 <= 1 needs t2 <= tm/2
```

### Sources
- [Lesson: Cache memory](/lessons/cache-memory)
- [Cache hierarchy](https://en.wikipedia.org/wiki/Cache_hierarchy)

## C8 | long | Computer networks · bit stuffing with the flag 0 1…1 0 | - | m=10 part=CS
A framing method marks the start and end of every frame with the flag $01^k0$ ($1^k$ means $k$ ones; $k\ge2$). The sender stuffs a $0$ whenever $01^{k-1}$ appears in the bit stream, and the receiver removes a $0$ whenever it comes right after $01^{k-1}$.

(a) Is it necessary to stuff a $0$ in $01^{k-1}0$? Justify (5 marks).

(b) In the worst case, how many bits are stuffed into a data packet of length $L$? (5 marks)

### Method 1: Shortcut, the receiver cannot see the next bit's intention
1. **(a) Yes, it is necessary.** The pattern $01^{k-1}0$ cannot be mistaken for a flag, so the stuffed $0$ is not needed to prevent a false flag. It is needed so that the receiver can undo stuffing without ambiguity.
2. The receiver's rule deletes every $0$ that follows $01^{k-1}$. If the sender did **not** stuff in $01^{k-1}0$, the receiver would delete the genuine data $0$ and deliver $01^{k-1}$ followed by the next data bit: wrong data.
3. Put the other way: if stuffing were done only before a $1$, the data $01^{k-1}1$ would be sent as $01^{k-1}01$, and the data $01^{k-1}01$ would be sent unchanged as $01^{k-1}01$ too. The receiver could not tell them apart. Always stuffing after $01^{k-1}$, whatever comes next, makes the rule reversible: $01^{k-1}0$ is sent as $01^{k-1}00$, and the receiver drops the first $0$ after the ones. **Answer (a): yes.**
4. **(b)** The counting of $01^{k-1}$ includes the $0$ that ends the opening flag and every stuffed $0$ (otherwise a run of ones in the data could join a stuffed $0$ to form $01^k0$). So a $0$ is stuffed after every $k-1$ consecutive ones.
5. **Worst case.** Data of $L$ ones: after the flag's final $0$, a $0$ is stuffed after ones number $k-1,\ 2(k-1),\ \dots$, giving $\lfloor L/(k-1)\rfloor$ stuffed bits. (The last one, when $k-1$ divides $L$, is needed too: it stops the closing flag's first $0$ from being deleted by the receiver.)
6. **No data can need more.** Each stuffed $0$ comes right after a block of $k-1$ data ones, with no other $0$ in between, so different stuffed bits use disjoint blocks of data ones. Hence (stuffed bits)$\times(k-1)\le L$. **Answer (b): $\lfloor L/(k-1)\rfloor$.** For HDLC ($k=6$) that is $\lfloor L/5\rfloor$.

### Method 2: Check on HDLC
1. HDLC uses the flag $01111110$, so $k=6$: the sender inserts a $0$ after every five consecutive ones.
2. Data $0111110$ ($01^50$) is sent as $01111100$ (eight bits): the stuffed $0$ is added even though the next data bit is already $0$, exactly as part (a) says.
3. Data of ten ones is sent as $11111\,0\,11111\,0$: two stuffed bits, $\lfloor10/5\rfloor=2$, matching part (b).

### Check it by computer
```python
import itertools
def stuff(data, k):
    out, ones = [], 0                       # the opening flag ends in 0
    for b in data:
        out.append(b); ones = ones + 1 if b else 0
        if ones == k - 1: out.append(0); ones = 0
    return out
def unstuff(bits, k):
    out, ones, i = [], 0, 0
    while i < len(bits):
        out.append(bits[i]); ones = ones + 1 if bits[i] else 0
        if ones == k - 1: i += 1; ones = 0  # skip the stuffed 0
        i += 1
    return out
for k in range(2, 6):
    flag = "0" + "1" * k + "0"
    for L in range(13):
        worst = 0
        for data in itertools.product((0, 1), repeat=L):
            body = stuff(list(data), k)
            frame = flag + "".join(map(str, body)) + flag
            assert frame.find(flag, 1) == len(frame) - len(flag)     # no false flag inside
            assert unstuff(body, k) == list(data)
            worst = max(worst, len(body) - L)
        assert worst == L // (k - 1)
print("no false flags, decoding exact, worst case L // (k-1)")
```

### Sources
- [Lesson: Data link layer](/lessons/data-link-layer)
- [Bit stuffing](https://en.wikipedia.org/wiki/Bit_stuffing)

## C9 | long | Operating systems · LOOK and preemptive SSTF disk scheduling | - | m=10 part=CS
A disk has cylinders $0$ (innermost) to $511$ (outermost). At $t=0$ the head is at cylinder $120$, moving outward. Moving one cylinder takes $1$ ms; ignore reading time. Requests arrive as follows (time in ms, cylinder): $r_1$ $(1,480)$, $r_2$ $(10,240)$, $r_3$ $(15,360)$, $r_4$ $(20,100)$, $r_5$ $(25,140)$, $r_6$ $(30,185)$. **LOOK** sweeps in one direction serving pending requests as it reaches them, goes only as far as the last pending request in that direction, then reverses. **Preemptive SSTF** reruns shortest-seek-time-first every time a new request arrives.

(a) In what order are the six requests served under (i) LOOK and (ii) preemptive SSTF? (1 + 4 marks)

(b) Two requests arrive at $t=0$ for cylinders $x_1,x_2\in[0,511]$; let $T_{\text{LOOK}}(S)$ and $T_{\text{SSTF}}(S)$ be the total times to serve $S=(x_1,x_2)$. Compare them and prove the comparison for all $x_1,x_2$ (5 marks).

### Method 1: Shortcut, track the head's position at each arrival time
1. **(i) LOOK.** The head moves outward one cylinder per ms, so at time $t$ (before any reversal) it is at $120+t$. At the arrivals it is at $121$ ($r_1$, ahead), $130$ ($r_2$, ahead), $135$ ($r_3$, ahead), $140$ ($r_4$ at $100$, behind), $145$ ($r_5$ at $140$, just passed, behind), $150$ ($r_6$ at $185$, ahead).
2. Going outward it serves $185$ at $t=65$, $240$ at $120$, $360$ at $240$, $480$ at $360$. No request lies beyond $480$, so it reverses and serves $140$ at $700$ and $100$ at $740$. **LOOK order: $r_6,r_2,r_3,r_1,r_5,r_4$** (all done at $740$ ms).
3. **(ii) Preemptive SSTF.** $t=1$: only $r_1$, head at $121$ heads for $480$. $t=10$ (head $130$): $r_2$ is $110$ away, $r_1$ $350$: switch to $r_2$. $t=15$ (head $135$): $r_2$ at $105$ is still nearest ($r_3$ is $225$ away).
4. $t=20$ (head $140$): $r_4$ at $100$ is $40$ away, nearer than $r_2$ ($100$ away): the head turns inward. $t=25$ (head $135$): $r_5$ at $140$ is only $5$ away: turn again, reaching $140$ at $t=30$ and serving $r_5$.
5. At $t=30$ ($r_6$ arrives) the head is at $140$: distances $r_4$ $40$, $r_6$ $45$, $r_2$ $100$, $r_3$ $220$, $r_1$ $340$. Serve $r_4$ at $t=70$. From $100$: $r_6$ at $t=155$, then $r_2$ at $210$, $r_3$ at $330$, $r_1$ at $450$. **SSTF order: $r_5,r_4,r_6,r_2,r_3,r_1$** (done at $450$ ms). If instead the head waits at $120$ until the first request, every time shifts by $1$ ms and the orders stay the same.
6. **(b) Claim: $T_{\text{SSTF}}(S)\le T_{\text{LOOK}}(S)$ for every $x_1,x_2$** (SSTF is never slower here). Let $h=120$, $m=\min(x_1,x_2,h)$ and $M=\max(x_1,x_2,h)$. Any schedule must visit both ends of $[m,M]$ starting from $h$, so it needs at least $(M-m)+\min(h-m,\,M-h)$: cover the interval once, plus the return from whichever end is visited first.
7. **SSTF attains this.** If both requests are on one side of $h$, one end of $[m,M]$ is $h$ itself; SSTF serves the nearer request and then the farther, total $M-m$, the minimum. If they are on opposite sides, SSTF goes first to the nearer one, which is the nearer end, and then crosses to the other: total $\min(h-m,M-h)+(M-m)$, again the minimum. So SSTF is optimal for two requests, and in particular $T_{\text{SSTF}}(S)\le T_{\text{LOOK}}(S)$. **Answer (b): $T_{\text{LOOK}}(S)\ge T_{\text{SSTF}}(S)$ always, with equality unless the two requests lie on opposite sides with the inner one nearer.**
8. **Reading note.** The relation sign in (b) is lost in the PDF's text. Only this direction is true: with $x_1=400$, $x_2=100$, LOOK goes out first and takes $280+300=580$ ms, while SSTF serves $100$ first and takes $20+300=320$ ms.

### Check it by computer
```python
reqs = [("r1", 1, 480), ("r2", 10, 240), ("r3", 15, 360), ("r4", 20, 100), ("r5", 25, 140), ("r6", 30, 185)]
def run(policy, head=120, d=+1):
    t, done, order = 0, set(), []
    while len(done) < len(reqs):
        pend = [r for r in reqs if r[1] <= t and r[0] not in done]
        hit = [r for r in pend if r[2] == head]
        if hit:
            for r in hit: done.add(r[0]); order.append((r[0], t))
            continue
        if policy == "LOOK":
            if pend and not [r for r in pend if (r[2] - head) * d > 0]: d = -d
            head += d
        else:                                     # SSTF: nearest pending request, re-chosen every ms
            tgt = min(pend, key=lambda r: abs(r[2] - head))[2] if pend else head + 1
            head += 1 if tgt > head else -1
        t += 1
    return order
print(run("LOOK")); print(run("SSTF"))
def T_look(h, a, b):
    out = [x for x in (a, b) if x >= h]; inn = [x for x in (a, b) if x < h]
    return (max(out) - h + (max(out) - min(inn) if inn else 0)) if out else h - min(inn)
def T_sstf(h, a, b):
    near, far = sorted((a, b), key=lambda x: abs(x - h))
    return abs(near - h) + abs(far - near)
print(all(T_sstf(120, a, b) <= T_look(120, a, b) for a in range(512) for b in range(512)), T_look(120, 400, 100), T_sstf(120, 400, 100))
```

### Sources
- [Lesson: CPU and disk scheduling](/lessons/cpu-and-disk-scheduling)
- [Elevator algorithm (SCAN and LOOK)](https://en.wikipedia.org/wiki/Elevator_algorithm)

## C10 | long | Databases · finding directed triangles with a self-join | - | m=10 part=CS
A directed graph is stored as a table `G_edges(source, target)`, one row per edge. A triangle is a directed cycle of length $3$. For example, with edges $(B,A),(B,C),(C,D),(D,B),(D,E),(E,F),(F,G),(G,D)$, the cycle $B\to C\to D\to B$ is a triangle, while $D\to E\to F\to G\to D$ is a cycle but not a triangle. Write a relational algebra expression or an SQL query that outputs all triangles, and briefly justify it.

### Method 1: Shortcut, join the edge table with itself three times
1. **Idea.** A triangle $a\to b\to c\to a$ is three edges where the target of each is the source of the next and the last returns to the start. Take three copies $e_1,e_2,e_3$ of the table and require $e_1.\text{target}=e_2.\text{source}$, $e_2.\text{target}=e_3.\text{source}$, $e_3.\text{target}=e_1.\text{source}$.
2. **Report each triangle once.** The same cycle appears three times, starting at $a$, $b$ or $c$. Keep only the rotation that starts at the smallest vertex: $a<b$ and $a<c$. Also require $b\ne c$, which (with $a<b$, $a<c$) makes the three vertices distinct, so self-loops and 2-cycles cannot produce fake triangles.
```sql
SELECT DISTINCT e1.source AS a, e2.source AS b, e3.source AS c
FROM G_edges e1
JOIN G_edges e2 ON e2.source = e1.target
JOIN G_edges e3 ON e3.source = e2.target AND e3.target = e1.source
WHERE e1.source < e2.source AND e1.source < e3.source AND e2.source <> e3.source;
```
3. **Relational algebra.** With renamed copies $E_1,E_2,E_3$ of `G_edges`:
$$\pi_{E_1.s,\,E_2.s,\,E_3.s}\Big(\sigma_{E_1.s<E_2.s\ \wedge\ E_1.s<E_3.s\ \wedge\ E_2.s\ne E_3.s}\big(E_1\bowtie_{E_1.t=E_2.s}E_2\bowtie_{E_2.t=E_3.s\ \wedge\ E_3.t=E_1.s}E_3\big)\Big).$$
4. **Correctness.** Every row of the join is three edges $a\to b$, $b\to c$, $c\to a$, a closed walk of length $3$; the conditions make $a,b,c$ distinct, so it is a directed triangle. Conversely every triangle has exactly one rotation starting at its smallest vertex, and that rotation passes all the conditions, so it is output exactly once. **On the example the output is the single row $(B,C,D)$.** The 4-cycle $D,E,F,G$ is not found, because no three of its edges close up.

### Method 2: The same query with the start vertex in a WHERE clause
1. The joins can be written as a plain product with conditions: `FROM G_edges e1, G_edges e2, G_edges e3 WHERE e1.target = e2.source AND e2.target = e3.source AND e3.target = e1.source AND ...`, with the same three ordering conditions.
2. Without the ordering conditions the query still finds every triangle but lists each one three times, as $(B,C,D)$, $(C,D,B)$ and $(D,B,C)$; that is also acceptable if the question only asks for the triangles' vertex sequences, but the canonical rotation is cleaner.
3. `DISTINCT` guards against duplicate rows when the table itself holds an edge twice.

### Check it by computer
```python
import sqlite3, random, itertools
Q = """SELECT DISTINCT e1.source, e2.source, e3.source FROM G_edges e1
JOIN G_edges e2 ON e2.source = e1.target
JOIN G_edges e3 ON e3.source = e2.target AND e3.target = e1.source
WHERE e1.source < e2.source AND e1.source < e3.source AND e2.source <> e3.source"""
def run(edges):
    db = sqlite3.connect(":memory:"); db.execute("CREATE TABLE G_edges(source TEXT, target TEXT)")
    db.executemany("INSERT INTO G_edges VALUES (?, ?)", edges); return sorted(db.execute(Q).fetchall())
print(run([("B","A"), ("B","C"), ("C","D"), ("D","B"), ("D","E"), ("E","F"), ("F","G"), ("G","D")]))
random.seed(2)
for _ in range(300):                     # compare with brute force, self-loops included
    E = {(random.choice("ABCDEF"), random.choice("ABCDEF")) for _ in range(random.randint(0, 20))}
    want = {min([(a, b, c), (b, c, a), (c, a, b)]) for a, b, c in itertools.permutations("ABCDEF", 3)
            if (a, b) in E and (b, c) in E and (c, a) in E}
    assert run(list(E)) == sorted(want)
print("query matches brute force")
```

### Sources
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)
- [Relational algebra](https://en.wikipedia.org/wiki/Relational_algebra)

## N4 | long | Linear algebra · a basis that avoids two proper subspaces | - | m=10 part=Non-CS
$V$ is an $n$-dimensional vector space over $\mathbb C$, and $W_1,W_2$ are two distinct subspaces of $V$, each non-zero and not all of $V$.

(a) Prove that some non-zero vector $\alpha\in V$ lies in neither $W_1$ nor $W_2$ (4 marks).

(b) Prove that $V$ has a basis $\{b_1,\dots,b_n\}$ with no $b_i$ in $W_1\cup W_2$ (6 marks).

### Method 1: Shortcut, add the two "outsiders"; then slide a basis along $\alpha$
1. **(a), case $W_1\subseteq W_2$ (or the other way round).** Then $W_1\cup W_2=W_2\ne V$, so any $\alpha\notin W_2$ works, and $\alpha\ne0$ because $0\in W_2$.
2. **(a), case neither contains the other.** Pick $u\in W_1\setminus W_2$ and $v\in W_2\setminus W_1$, and let $\alpha=u+v$. If $\alpha\in W_1$ then $v=\alpha-u\in W_1$, false; if $\alpha\in W_2$ then $u=\alpha-v\in W_2$, false. So $\alpha\notin W_1\cup W_2$, and in particular $\alpha\ne0$. **Part (a) proved.**
3. **(b) Start.** Extend $\{\alpha\}$ to a basis $\{\alpha,v_2,\dots,v_n\}$ of $V$. Put $b_1=\alpha$ and, for $i\ge2$, $b_i=v_i+t_i\alpha$ with scalars $t_i$ still to be chosen.
4. **At most one bad scalar per subspace.** Fix $i$ and a subspace $W=W_1$ or $W_2$. If $v_i+t\alpha$ and $v_i+t'\alpha$ were both in $W$ with $t\ne t'$, their difference $(t-t')\alpha$ would be in $W$, so $\alpha\in W$, which is false. So at most one value of $t$ puts $v_i+t\alpha$ in $W_1$ and at most one puts it in $W_2$.
5. $\mathbb C$ is infinite, so choose each $t_i$ avoiding those (at most two) bad values. Then no $b_i$ lies in $W_1\cup W_2$.
6. **Still a basis.** The change from $\{\alpha,v_2,\dots,v_n\}$ to $\{\alpha,v_2+t_2\alpha,\dots,v_n+t_n\alpha\}$ is triangular with $1$s on the diagonal (each $v_i=b_i-t_ib_1$), so the new set spans $V$ and has $n$ elements: it is a basis. **Part (b) proved.**

### Method 2: (b) by a dimension count, one vector at a time
1. Build the basis greedily. Suppose $b_1,\dots,b_k$ ($k<n$) are independent and outside $W_1\cup W_2$; let $U=\operatorname{span}(b_1,\dots,b_k)$, a proper subspace.
2. We need a vector outside $U\cup W_1\cup W_2$. A vector space over an infinite field is never a union of finitely many proper subspaces (the same sliding trick as step 4 of Method 1: on a line $x+t y$ each proper subspace not containing it meets it at most once).
3. Pick such a vector as $b_{k+1}$: it is outside $U$, so $b_1,\dots,b_{k+1}$ stay independent. After $n$ steps we have the basis. The infinite field matters: over $\mathbb F_2$, $\mathbb F_2^2$ is the union of its three lines.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
def inside(W, x):                              # is x in the column space of W?
    return np.linalg.matrix_rank(np.column_stack([W, x]), tol=1e-8) == np.linalg.matrix_rank(W, tol=1e-8)
n = 5
W1 = rng.normal(size=(n, 3)) + 1j * rng.normal(size=(n, 3))      # a 3-dimensional subspace
W2 = rng.normal(size=(n, 2)) + 1j * rng.normal(size=(n, 2))      # a 2-dimensional subspace
u, v = W1[:, 0], W2[:, 0]; alpha = u + v
print(inside(W1, alpha), inside(W2, alpha))                       # False False
basis = [alpha] + [np.eye(n)[:, i] + 0.37 * alpha for i in range(1, n)]
print(np.linalg.matrix_rank(np.column_stack(basis)), [bool(inside(W1, b) or inside(W2, b)) for b in basis])
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Basis (linear algebra)](https://en.wikipedia.org/wiki/Basis_(linear_algebra))

## N5 | long | Probability · a geometric number of rolls, then a binomial count | - | m=10 part=Non-CS
$A$ rolls a fair die until a $6$ appears. Then $B$ rolls the same die as many times as $A$ did. Find the probability that $B$ gets exactly one $6$.

### Method 1: Shortcut, condition on the number of rolls $N$
1. $A$'s number of rolls $N$ is geometric: $P(N=n)=\left(\tfrac56\right)^{n-1}\tfrac16$ for $n=1,2,\dots$
2. Given $N=n$, $B$'s count of sixes is binomial$(n,\tfrac16)$, so $P(\text{exactly one }6\mid N=n)=n\cdot\tfrac16\left(\tfrac56\right)^{n-1}$.
3. By total probability,
$$P=\sum_{n\ge1}\frac16\Big(\frac56\Big)^{n-1}\cdot n\,\frac16\Big(\frac56\Big)^{n-1}=\frac1{36}\sum_{n\ge1}n\Big(\frac{25}{36}\Big)^{n-1}.$$
4. Use $\sum_{n\ge1}nx^{n-1}=\dfrac1{(1-x)^2}$ for $|x|<1$, with $x=\tfrac{25}{36}$, $1-x=\tfrac{11}{36}$:
$$P=\frac1{36}\cdot\frac{36^2}{11^2}=\frac{36}{121}\approx0.2975 .$$
**Answer: $36/121$.**

### Method 2: Check by simulation
1. Simulate many rounds: draw $N$ from the geometric distribution, then $B$'s count from binomial$(N,1/6)$, and record how often it is exactly $1$.
2. The frequency settles near $0.2975$, matching $36/121$ (see the check below). A common slip is to treat $N$ as fixed at its mean $6$, which gives $6\cdot\tfrac16(\tfrac56)^5\approx0.402$: averaging a non-linear function is not the same as plugging in the average.

### Check it by computer
```python
from fractions import Fraction
import numpy as np
exact = sum(Fraction(1, 6) * Fraction(5, 6)**(n - 1) * n * Fraction(1, 6) * Fraction(5, 6)**(n - 1) for n in range(1, 500))
print(float(exact), 36 / 121)                           # both 0.29752...
rng = np.random.default_rng(1)
N = rng.geometric(1 / 6, 400_000)
print((rng.binomial(N, 1 / 6) == 1).mean())            # about 0.297
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Law of total probability](https://en.wikipedia.org/wiki/Law_of_total_probability)

## N6 | long | Polynomials · all roots of a quartic with the same modulus | - | m=10 part=Non-CS
Find all complex numbers $a$ for which every root of $x^4+ax^2+a^2x-1=0$ has the same absolute value.

### Method 1: Shortcut, the common modulus is 1, so the polynomial must be self-reciprocal
1. **The common modulus is $1$.** The product of the four roots of a monic quartic is its constant term (the sign is $+$ for even degree): $r_1r_2r_3r_4=-1$. If all $|r_i|=\rho$ then $\rho^4=1$, so $\rho=1$.
2. **Roots on the unit circle.** For $|r|=1$ we have $1/\bar r=r$. Let $p(x)=x^4+ax^2+a^2x-1$ and form its conjugate reciprocal
$$q(x)=x^4\,\overline{p(1/\bar x)}=-x^4+\bar a^{2}x^3+\bar a\,x^2+0\cdot x+1 .$$
The roots of $q$ are the numbers $1/\bar r_i$, which equal the $r_i$, with the same multiplicities. So $q$ and $p$ have the same roots, and $q=\lambda p$ for a constant $\lambda$.
3. **Compare coefficients.** $x^4$: $\lambda=-1$. $x^3$: $\bar a^2=-1\cdot0=0$, so $a=0$. (The $x^2$ and $x$ terms, $\bar a=-a$ and $0=-a^2$, then hold too.)
4. **Check $a=0$.** The equation is $x^4=1$, with roots $1,-1,i,-i$, all of absolute value $1$.
5. **Answer: $a=0$ is the only value.**

### Method 2: Vieta's formulas directly
1. With $|r_i|=1$, $\bar r_i=1/r_i$. The coefficient of $x^3$ is $0$, so $\sum r_i=0$.
2. The coefficient of $x$ is $a^2=-\sum_{i<j<k}r_ir_jr_k=-r_1r_2r_3r_4\sum_i\frac1{r_i}=\sum_i\bar r_i=\overline{\sum_i r_i}=0$.
3. So $a^2=0$ and $a=0$, the same answer, checked in step 4 above.

### Check it by computer
```python
import numpy as np
def spread(a):                                   # max |root| minus min |root|
    r = np.abs(np.roots([1, 0, a, a * a, -1]))
    return r.max() - r.min()
grid = [complex(x, y) for x in np.linspace(-3, 3, 121) for y in np.linspace(-3, 3, 121)]
best = sorted(grid, key=spread)[:3]
print([(b, round(spread(b), 6)) for b in best])  # only a = 0 gives spread 0
print(np.round(np.roots([1, 0, 0, 0, -1]), 6))   # 1, -1, i, -i
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Vieta's formulas](https://en.wikipedia.org/wiki/Vieta%27s_formulas)

## N7 | long | Optimisation · an integer linear program for choosing drilling sites | - | m=10 part=Non-CS note="'Only two' in the last rule is read as at most two; if it means exactly two, replace that inequality by an equality."
An oil company has $10$ possible drilling sites $S_1,\dots,S_{10}$, with drilling costs $C_1,\dots,C_{10}$. It must drill exactly $5$ of them, subject to: (1) if $S_1$ and $S_7$ are both drilled, $S_8$ cannot be drilled; (2) drilling $S_3$ or $S_4$ rules out $S_5$; (3) of $S_5,S_6,S_7,S_8$, only two may be drilled. Formulate the problem of minimising total cost as an integer linear program.

### Method 1: Shortcut, one 0-1 variable per site and one inequality per rule
1. **Variables.** $x_i\in\{0,1\}$, with $x_i=1$ meaning site $S_i$ is drilled.
2. **Objective.** Minimise $\displaystyle\sum_{i=1}^{10}C_ix_i$.
3. **Exactly five sites.** $\displaystyle\sum_{i=1}^{10}x_i=5$.
4. **Rule (1).** "Not all three of $S_1,S_7,S_8$": $x_1+x_7+x_8\le2$. (Equivalently $x_8\le 2-x_1-x_7$.) It forbids only $x_1=x_7=x_8=1$.
5. **Rule (2).** "$S_3$ or $S_4$ drilled $\Rightarrow$ $S_5$ not drilled" is two rules, one for each: $x_3+x_5\le1$ and $x_4+x_5\le1$.
6. **Rule (3).** $x_5+x_6+x_7+x_8\le2$ (read as "at most two"; use $=2$ if exactly two are meant).
7. **The program.**
$$\begin{aligned}\min\ &\textstyle\sum_{i=1}^{10}C_ix_i\\ \text{s.t. }&\textstyle\sum_i x_i=5,\quad x_1+x_7+x_8\le2,\quad x_3+x_5\le1,\quad x_4+x_5\le1,\\ &x_5+x_6+x_7+x_8\le2,\quad x_i\in\{0,1\}\ (i=1,\dots,10).\end{aligned}$$

### Method 2: Why each inequality is exactly the rule
1. For 0-1 variables, "not all of $x_a,x_b,x_c$" is $x_a+x_b+x_c\le2$, and "not both $x_a,x_b$" is $x_a+x_b\le1$.
2. A tempting single inequality for rule (2), $x_3+x_4+x_5\le1$, is wrong: it would also forbid drilling $S_3$ and $S_4$ together, which the rule allows. The pair of inequalities, or $x_3+x_4+2x_5\le2$, is exact.
3. The check below compares the inequalities with the rules on all $2^{10}$ choices: they agree, and $114$ choices are feasible.

### Check it by computer
```python
import itertools
feasible = 0
for bits in itertools.product((0, 1), repeat=10):
    x = (None,) + bits                           # x[1..10]
    rules = (sum(bits) == 5 and not (x[1] and x[7] and x[8])
             and not ((x[3] or x[4]) and x[5]) and x[5] + x[6] + x[7] + x[8] <= 2)
    ilp = (sum(bits) == 5 and x[1] + x[7] + x[8] <= 2 and x[3] + x[5] <= 1
           and x[4] + x[5] <= 1 and x[5] + x[6] + x[7] + x[8] <= 2)
    assert rules == ilp
    feasible += ilp
print("inequalities match the rules;", feasible, "feasible choices")
```

### Sources
- [Integer programming](https://en.wikipedia.org/wiki/Integer_programming)
- [MIT OCW 15.053: Optimization Methods in Management Science](https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/)

## N8 | long | Sequences · the Babylonian iteration for the square root of 4 | - | m=10 part=Non-CS
A sequence satisfies $a_{n+1}=\dfrac12\left(a_n+\dfrac4{a_n}\right)$. Prove that $\lim_{n\to\infty}a_n$ exists and find it. (The paper does not give $a_1$; it must be non-zero for the sequence to be defined.)

### Method 1: Shortcut, AM-GM bounds it below by 2, and then it falls
1. **Case $a_1>0$.** By induction every $a_n>0$. By AM-GM, for $n\ge1$, $a_{n+1}=\tfrac12(a_n+4/a_n)\ge\sqrt{a_n\cdot4/a_n}=2$. So $a_n\ge2$ for all $n\ge2$.
2. **Decreasing from $n=2$.** $a_{n+1}-a_n=\dfrac{4-a_n^2}{2a_n}\le0$ when $a_n\ge2$.
3. A decreasing sequence bounded below converges, so $L=\lim a_n$ exists and $L\ge2$.
4. **The value.** Let $n\to\infty$ in the recurrence (allowed since $L\ne0$): $L=\tfrac12(L+4/L)$, so $L^2=4$ and $L=2$. **Limit $2$.**
5. **Case $a_1<0$.** Then $b_n=-a_n$ satisfies the same recurrence with $b_1>0$, so $b_n\to2$ and $a_n\to-2$.
6. **Answer: the limit exists and equals $2$ if $a_1>0$, and $-2$ if $a_1<0$** (the usual reading is $a_1>0$, giving $2$). This is Newton's method for $x^2=4$.

### Method 2: An exact formula through a squaring ratio
1. Compute $a_{n+1}-2=\dfrac{(a_n-2)^2}{2a_n}$ and $a_{n+1}+2=\dfrac{(a_n+2)^2}{2a_n}$.
2. So $r_n=\dfrac{a_n-2}{a_n+2}$ satisfies $r_{n+1}=r_n^2$, hence $r_n=r_1^{\,2^{n-1}}$.
3. If $a_1>0$ then $|a_1-2|<a_1+2$, so $|r_1|<1$ and $r_n\to0$ extremely fast. From $a_n=2\,\dfrac{1+r_n}{1-r_n}$ we get $a_n\to2$. (For $a_1<0$, $|r_1|>1$, $1/r_n\to0$ and $a_n\to-2$.)
4. The squaring shows the convergence is quadratic: the number of correct digits roughly doubles each step.

### Check it by computer
```python
for a1 in (0.1, 3, 100, -5):
    a = a1
    for _ in range(60):
        a = (a + 4 / a) / 2
    print(a1, a)          # 2.0 for positive starts, -2.0 for negative
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Methods of computing square roots](https://en.wikipedia.org/wiki/Methods_of_computing_square_roots)

## N9 | long | Counting · lattice points on the plane x + y + z = n | - | m=10 part=Non-CS
Let $P=\{(x,y,z):x,y,z\in\{0,1,\dots,n\}\}$. How many points of $P$ lie on the plane through $(n,0,0)$, $(0,n,0)$ and $(0,0,n)$?

### Method 1: Shortcut, stars and bars
1. **The plane.** $x+y+z=n$ passes through all three given points, and three non-collinear points fix a plane, so this is it.
2. We need non-negative integers $x,y,z\le n$ with $x+y+z=n$. The bound $\le n$ is automatic, since each coordinate is at most the sum.
3. Non-negative solutions of $x+y+z=n$ correspond to arrangements of $n$ stars and $2$ bars: $\binom{n+2}{2}$.
4. **Answer: $\dbinom{n+2}{2}=\dfrac{(n+1)(n+2)}{2}$ points.** For $n=1$: $3$ points (the three given ones); for $n=2$: $6$.

### Method 2: Count by the value of $x$
1. Fix $x=k$ with $0\le k\le n$. Then $y+z=n-k$ has $n-k+1$ solutions ($y=0,\dots,n-k$).
2. Sum over $k$: $\sum_{k=0}^{n}(n-k+1)=(n+1)+n+\cdots+1=\dfrac{(n+1)(n+2)}2$, the same answer. These points form a triangular array in the plane.

### Check it by computer
```python
for n in range(1, 9):
    count = sum(1 for x in range(n + 1) for y in range(n + 1) for z in range(n + 1) if x + y + z == n)
    assert count == (n + 1) * (n + 2) // 2
print("formula (n+1)(n+2)/2 agrees for n = 1..8")
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Stars and bars](https://en.wikipedia.org/wiki/Stars_and_bars_(combinatorics))

## N10 | long | Combinatorics · inversion matrices of permutations | - | m=10 part=Non-CS
For a permutation $\pi$ of $\{1,\dots,n\}$ define the $n\times n$ matrix $A$ by $A_{ij}=1$ if $(i-j)(\pi(i)-\pi(j))<0$ and $A_{ij}=0$ otherwise. Is every symmetric $n\times n$ matrix with entries in $\{0,1\}$ of this form for some $\pi$? Justify.

### Method 1: Shortcut, no: the diagonal, and a counting or a small counterexample
1. **What $A$ records.** $A_{ij}=1$ exactly when the pair $\{i,j\}$ is an inversion of $\pi$ (the order of $i,j$ is reversed by $\pi$). So $A$ is symmetric, and $A_{ii}=0$ always, since $i-i=0$.
2. **Immediate counterexample.** Any symmetric $0$-$1$ matrix with a $1$ on the diagonal, such as the $1\times1$ matrix $(1)$ or the $2\times 2$ identity, is not of this form.
3. **Even with zero diagonal the answer is no.** Take $n=3$ and the matrix with $A_{13}=A_{31}=1$ and all other entries $0$. It says: $1,3$ are inverted, but $1,2$ and $2,3$ are not. Then $\pi(1)<\pi(2)$ and $\pi(2)<\pi(3)$, so $\pi(1)<\pi(3)$, contradicting the inversion of $1,3$. No $\pi$ works.
4. **Counting confirms it for every $n\ge3$.** There are $2^{n(n-1)/2}$ symmetric $0$-$1$ matrices with zero diagonal but only $n!$ permutations; for $n=3$ that is $8>6$, and the gap grows fast. **Answer: no.**
5. (For $n\le2$ with zero diagonal every such matrix does arise: $n=2$ gives the identity permutation and the swap. The matrices that arise are exactly the adjacency matrices of the "permutation graphs".)

### Method 2: The transitivity condition that every inversion matrix satisfies
1. For $i<j<k$: if $\{i,j\}$ and $\{j,k\}$ are both non-inversions, then $\pi(i)<\pi(j)<\pi(k)$, so $\{i,k\}$ is a non-inversion; similarly, if both are inversions then $\{i,k\}$ is an inversion.
2. So an inversion matrix can never have $A_{ij}=A_{jk}=0$ with $A_{ik}=1$, nor $A_{ij}=A_{jk}=1$ with $A_{ik}=0$. The matrix of step 3 of Method 1 breaks the first condition, and the matrix with $A_{12}=A_{23}=1$, $A_{13}=0$ breaks the second.

### Check it by computer
```python
import itertools
for n in (2, 3, 4, 5):
    mats = {tuple((i - j) * (p[i] - p[j]) < 0 for i in range(n) for j in range(n))
            for p in itertools.permutations(range(n))}
    print(n, len(mats), "of", 2 ** (n * (n - 1) // 2), "zero-diagonal symmetric 0-1 matrices arise")
T = [[0, 0, 1], [0, 0, 0], [1, 0, 0]]
print(any(all(((i - j) * (p[i] - p[j]) < 0) == bool(T[i][j]) for i in range(3) for j in range(3))
          for p in itertools.permutations(range(3))))      # False: this matrix never arises
```

### Sources
- [Lesson: Permutations and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Permutation graph](https://en.wikipedia.org/wiki/Permutation_graph)
