---
slug: sets-relations-lattices
title: Sets, relations, functions, posets and lattices
subject: Discrete mathematics
unit: Discrete mathematics
exams: gate, iiith
level: Beginner to exam level
summary: Test any relation for the four key properties, find equivalence classes, count relations and functions of every kind, draw Hasse diagrams, and decide whether a poset is a lattice, a distributive lattice or a Boolean algebra.
refs:
  - MIT OpenCourseWare 6.042J: Mathematics for Computer Science | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/
  - Wikipedia: Binary relation | https://en.wikipedia.org/wiki/Binary_relation
  - Wikipedia: Lattice (order) | https://en.wikipedia.org/wiki/Lattice_(order)
  - Wikipedia: Partially ordered set | https://en.wikipedia.org/wiki/Partially_ordered_set
---

## Who is related to whom

Take five people in a hostel and think of three ways they can be connected: "is in the same room as", "is older than", "has the same birthday as or is older than". The first splits the hostel into rooms. The second lines people up. The third does something muddled. Discrete mathematics gives names to these behaviours, and once you know the names, a large share of GATE questions on this topic become a matter of checking a short list.

We will start with sets, move to relations and their properties, then the two most important kinds of relation: **equivalence relations**, which split a set into blocks, and **partial orders**, which arrange it in layers. Partial orders lead to lattices and Boolean algebras.

## Sets in one page

A **set** is a collection of distinct objects; order and repetition do not matter, so $\{1, 2, 2\} = \{2, 1\}$. For sets $A$ and $B$ inside a universe $U$:

- union $A \cup B$, intersection $A \cap B$, difference $A - B$, complement $\bar{A} = U - A$;
- symmetric difference $A \oplus B = (A - B) \cup (B - A)$, the elements in exactly one of them;
- **power set** $\mathcal{P}(A)$, the set of all subsets. If $|A| = n$ then $|\mathcal{P}(A)| = 2^n$, because each element is either in or out of a subset;
- **Cartesian product** $A \times B = \{(a, b) : a \in A, b \in B\}$, with $|A \times B| = |A|\,|B|$.

Set laws mirror the logic laws: De Morgan's $\overline{A \cup B} = \bar{A} \cap \bar{B}$, distributivity, absorption $A \cup (A \cap B) = A$. Inclusion–exclusion for two sets is $|A \cup B| = |A| + |B| - |A \cap B|$; the full version is in [Counting and recurrences](/lessons/counting-and-recurrences).

## Relations and their four key properties

A **relation** $R$ from $A$ to $B$ is any subset of $A \times B$. We write $a\,R\,b$ when $(a, b) \in R$. A relation **on** $A$ is a subset of $A \times A$. Draw it as arrows between points, or as a 0/1 matrix with a 1 in row $a$, column $b$ when $a\,R\,b$.

For a relation $R$ on $A$:

| Property | Definition | In the matrix |
|---|---|---|
| Reflexive | $a\,R\,a$ for every $a$ | diagonal all 1 |
| Irreflexive | $a\,R\,a$ for no $a$ | diagonal all 0 |
| Symmetric | $a\,R\,b \Rightarrow b\,R\,a$ | matrix equals its transpose |
| Antisymmetric | $a\,R\,b$ and $b\,R\,a \Rightarrow a = b$ | no 1 in both $(i, j)$ and $(j, i)$ off the diagonal |
| Asymmetric | $a\,R\,b \Rightarrow \neg(b\,R\,a)$ | antisymmetric and irreflexive |
| Transitive | $a\,R\,b$ and $b\,R\,c \Rightarrow a\,R\,c$ | wherever $M^2$ has a nonzero entry, $M$ has a 1 |

```figure What each property looks like as arrows. Transitive is the only one that needs a little search: every two-step path must have a direct shortcut (the coral arrow).
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four small arrow diagrams showing what reflexive, symmetric, antisymmetric and transitive look like">
<rect width="560" height="250" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="10" y="10" width="130" height="230" rx="8" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="75" y="34" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">reflexive</text>
<circle cx="40" cy="156" r="10" fill="none" stroke="#15803d" stroke-width="2"/>
<circle cx="110" cy="156" r="10" fill="none" stroke="#15803d" stroke-width="2"/>
<circle cx="75" cy="81" r="10" fill="none" stroke="#15803d" stroke-width="2"/>
<line x1="54" y1="180" x2="88" y2="180" stroke="#1b2160" stroke-width="2"/>
<polygon points="96,180 88,184 88,176" fill="#1b2160" stroke="none" stroke-width="1"/>
<circle cx="40" cy="180" r="13" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="40" y="185" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<circle cx="110" cy="180" r="13" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="110" y="185" font-size="14" fill="#1b2160" text-anchor="middle">2</text>
<circle cx="75" cy="105" r="13" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="75" y="110" font-size="14" fill="#1b2160" text-anchor="middle">3</text>
<text x="75" y="220" font-size="13" fill="#64748b" text-anchor="middle">a loop at</text>
<text x="75" y="235" font-size="13" fill="#64748b" text-anchor="middle">every point</text>
<rect x="147" y="10" width="130" height="230" rx="8" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="212" y="34" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">symmetric</text>
<path d="M190.5,183.8 Q212.0,190.0 233.5,183.8" fill="none" stroke="#2a3bd1" stroke-width="2"/>
<polygon points="233.5,183.8 226.9,189.9 224.7,182.2" fill="#2a3bd1" stroke="none" stroke-width="1"/>
<path d="M233.5,176.2 Q212.0,170.0 190.5,176.2" fill="none" stroke="#2a3bd1" stroke-width="2"/>
<polygon points="190.5,176.2 197.1,170.1 199.3,177.8" fill="#2a3bd1" stroke="none" stroke-width="1"/>
<path d="M185.2,168.7 Q201.7,145.9 208.6,118.6" fill="none" stroke="#2a3bd1" stroke-width="2"/>
<polygon points="208.6,118.6 210.5,127.3 202.8,125.4" fill="#2a3bd1" stroke="none" stroke-width="1"/>
<path d="M203.8,116.3 Q187.3,139.1 180.4,166.4" fill="none" stroke="#2a3bd1" stroke-width="2"/>
<polygon points="180.4,166.4 178.5,157.7 186.2,159.6" fill="#2a3bd1" stroke="none" stroke-width="1"/>
<circle cx="177" cy="180" r="13" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="177" y="185" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<circle cx="247" cy="180" r="13" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="247" y="185" font-size="14" fill="#1b2160" text-anchor="middle">2</text>
<circle cx="212" cy="105" r="13" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="212" y="110" font-size="14" fill="#1b2160" text-anchor="middle">3</text>
<text x="212" y="220" font-size="13" fill="#64748b" text-anchor="middle">every arrow has</text>
<text x="212" y="235" font-size="13" fill="#64748b" text-anchor="middle">a return</text>
<rect x="284" y="10" width="130" height="230" rx="8" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="349" y="34" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">antisymmetric</text>
<line x1="328" y1="180" x2="362" y2="180" stroke="#b7791f" stroke-width="2"/>
<polygon points="370,180 362,184 362,176" fill="#b7791f" stroke="none" stroke-width="1"/>
<line x1="378.1" y1="167.3" x2="358.3" y2="124.9" stroke="#b7791f" stroke-width="2"/>
<polygon points="354.9,117.7 361.9,123.2 354.7,126.6" fill="#b7791f" stroke="none" stroke-width="1"/>
<circle cx="314" cy="156" r="10" fill="none" stroke="#b7791f" stroke-width="2"/>
<circle cx="314" cy="180" r="13" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="314" y="185" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<circle cx="384" cy="180" r="13" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="384" y="185" font-size="14" fill="#1b2160" text-anchor="middle">2</text>
<circle cx="349" cy="105" r="13" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="349" y="110" font-size="14" fill="#1b2160" text-anchor="middle">3</text>
<text x="349" y="220" font-size="13" fill="#64748b" text-anchor="middle">no two-way pair</text>
<text x="349" y="235" font-size="13" fill="#64748b" text-anchor="middle"></text>
<rect x="421" y="10" width="130" height="230" rx="8" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="486" y="34" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">transitive</text>
<line x1="456.9" y1="167.3" x2="476.7" y2="124.9" stroke="#7c3aed" stroke-width="2"/>
<polygon points="480.1,117.7 480.3,126.6 473.1,123.2" fill="#7c3aed" stroke="none" stroke-width="1"/>
<line x1="491.9" y1="117.7" x2="511.7" y2="160.1" stroke="#7c3aed" stroke-width="2"/>
<polygon points="515.1,167.3 508.1,161.8 515.3,158.4" fill="#7c3aed" stroke="none" stroke-width="1"/>
<line x1="465" y1="180" x2="499" y2="180" stroke="#e8553a" stroke-width="2"/>
<polygon points="507,180 499,184 499,176" fill="#e8553a" stroke="none" stroke-width="1"/>
<circle cx="451" cy="180" r="13" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="451" y="185" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<circle cx="521" cy="180" r="13" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="521" y="185" font-size="14" fill="#1b2160" text-anchor="middle">2</text>
<circle cx="486" cy="105" r="13" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="486" y="110" font-size="14" fill="#1b2160" text-anchor="middle">3</text>
<text x="486" y="220" font-size="13" fill="#64748b" text-anchor="middle">every 2-step path</text>
<text x="486" y="235" font-size="13" fill="#64748b" text-anchor="middle">has a shortcut</text>
</g>
</svg>
```

Two warnings that cost marks every year:

- **Symmetric and antisymmetric are not opposites.** The empty relation and the equality relation $\{(a, a)\}$ are both. The relation $\{(1, 2), (2, 1), (1, 3)\}$ is neither.
- **Not reflexive is not the same as irreflexive.** $\{(1, 1)\}$ on $\{1, 2\}$ is neither reflexive (missing $(2, 2)$) nor irreflexive (has $(1, 1)$).

The empty relation on a non-empty set is symmetric, antisymmetric and transitive (there is nothing to check), but not reflexive.

### Counting relations

On a set with $n$ elements there are $n^2$ ordered pairs, so $2^{n^2}$ relations. Counting the special ones is a matter of deciding pair by pair:

| Kind | Count | Reason |
|---|---|---|
| All relations | $2^{n^2}$ | each pair in or out |
| Reflexive | $2^{n^2 - n}$ | diagonal fixed, rest free |
| Symmetric | $2^{n(n+1)/2}$ | choose diagonal and each unordered pair |
| Antisymmetric | $2^n \cdot 3^{n(n-1)/2}$ | each off-diagonal pair $\{i, j\}$: neither, $(i,j)$ only, or $(j,i)$ only |
| Asymmetric | $3^{n(n-1)/2}$ | diagonal must be empty |
| Reflexive and symmetric | $2^{n(n-1)/2}$ | only the unordered pairs are free |
| Equivalence relations | Bell number $B_n$ | one for each partition |

There is no simple formula for transitive relations; that count is found by computer. The program below checks the table for $n = 3$ by trying all 512 relations.

```python
from itertools import product

A = [0, 1, 2]
pairs = [(a, b) for a in A for b in A]
count = dict(total=0, reflexive=0, symmetric=0, antisymmetric=0, transitive=0, equivalence=0, partial_order=0)
for bits in product([0, 1], repeat=len(pairs)):
    R = {p for p, b in zip(pairs, bits) if b}
    ref = all((a, a) in R for a in A)
    sym = all((b, a) in R for (a, b) in R)
    anti = all(a == b or (b, a) not in R for (a, b) in R)
    tra = all((a, d) in R for (a, b) in R for (c, d) in R if b == c)
    count["total"] += 1
    count["reflexive"] += ref
    count["symmetric"] += sym
    count["antisymmetric"] += anti
    count["transitive"] += tra
    count["equivalence"] += ref and sym and tra
    count["partial_order"] += ref and anti and tra
print(count)
```

It prints 512 relations, 64 reflexive, 64 symmetric, 216 antisymmetric, 171 transitive, 5 equivalence relations and 19 partial orders. The formulas agree: $2^6 = 64$, $2^6 = 64$, $2^3 \cdot 3^3 = 216$, $B_3 = 5$.

### Closures

The **reflexive closure** adds all $(a, a)$. The **symmetric closure** adds $(b, a)$ for every $(a, b)$, that is $R \cup R^{-1}$. The **transitive closure** $R^+$ adds every pair joined by a path of arrows, $R^+ = R \cup R^2 \cup \dots \cup R^n$ on an $n$-element set; Warshall's algorithm computes it in $O(n^3)$. There is no "antisymmetric closure": adding pairs can never remove a two-way pair.

## Equivalence relations and partitions

A relation that is **reflexive, symmetric and transitive** is an **equivalence relation**. It behaves like "is the same as, in some respect". The **equivalence class** of $a$ is $[a] = \{x : x\,R\,a\}$.

> The classes of an equivalence relation never overlap and together cover the set. They form a partition, and every partition comes from exactly one equivalence relation.

So counting equivalence relations on $n$ elements is counting partitions: the **Bell numbers** $1, 1, 2, 5, 15, 52, 203$ for $n = 0, \dots, 6$. They satisfy $B_{n+1} = \sum_{k=0}^{n} \binom{n}{k} B_k$ (choose which $k$ of the other elements are *not* in the new element's block).

**Worked example 1.** On $A = \{1, 2, 3, 4\}$, $R = \{(1,1), (2,2), (3,3), (4,4), (1,3), (3,1), (2,4), (4,2)\}$. Is it an equivalence relation?

Diagonal is complete, so reflexive. Each off-diagonal pair has its mirror, so symmetric. Transitive: the only two-step paths are $1 \to 3 \to 1$ (needs $(1,1)$, present), $3 \to 1 \to 3$, $2 \to 4 \to 2$, $4 \to 2 \to 4$, and paths through loops. All fine. **Yes; the classes are $\{1, 3\}$ and $\{2, 4\}$.**

**Worked example 2.** On the integers, $a \equiv b \pmod 5$ means $5 \mid (a - b)$. Reflexive: $5 \mid 0$. Symmetric: $5 \mid (a-b) \Rightarrow 5 \mid (b-a)$. Transitive: $(a - b) + (b - c) = a - c$. **There are 5 classes**, $[0], [1], [2], [3], [4]$, one for each remainder.

**Worked example 3.** How many equivalence relations on a 4-element set have exactly 2 classes?

Splitting 4 elements into 2 non-empty unlabelled blocks: the Stirling number $S(4, 2) = (2^4 - 2)/2 = 7$. (Assign each element to block A or B, discard the two assignments with an empty block, then halve because the blocks have no names.) **Answer: 7.**

## Functions and how to count them

A **function** $f : A \to B$ is a relation in which every $a \in A$ is paired with **exactly one** $b \in B$. $A$ is the domain, $B$ the codomain, and $f(A)$ the range.

- **Injective** (one-to-one): different inputs give different outputs.
- **Surjective** (onto): every $b \in B$ is hit.
- **Bijective**: both. Only bijections have inverses.

With $|A| = m$ and $|B| = n$:

| Kind | Count | Possible when |
|---|---|---|
| All functions | $n^m$ | always |
| Injective | $n(n-1)\cdots(n-m+1) = \dfrac{n!}{(n-m)!}$ | $m \le n$ |
| Surjective | $\displaystyle\sum_{k=0}^{n} (-1)^k \binom{n}{k} (n-k)^m = n!\,S(m, n)$ | $m \ge n$ |
| Bijective | $n!$ | $m = n$ |
| All relations from A to B | $2^{mn}$ | always |

The surjection formula is inclusion–exclusion: from all $n^m$ functions remove those missing a chosen element, add back those missing two, and so on.

**Worked example 4.** How many onto functions are there from a 5-element set to a 3-element set?

$3^5 - \binom{3}{1} 2^5 + \binom{3}{2} 1^5 = 243 - 96 + 3 =$ **150**. Check: $S(5, 3) = 25$ and $3! \cdot 25 = 150$.

**Composition.** $(g \circ f)(x) = g(f(x))$. If $f$ and $g$ are injective, so is $g \circ f$; the same for surjective. In the other direction: if $g \circ f$ is injective then $f$ is injective, and if $g \circ f$ is surjective then $g$ is surjective. These two facts answer many "which must be true" questions.

For **finite sets of the same size**, injective, surjective and bijective are all the same thing (a pigeonhole argument). For infinite sets they are not: $f(n) = 2n$ on the naturals is injective but not onto.

## Partial orders and Hasse diagrams

A relation that is **reflexive, antisymmetric and transitive** is a **partial order**, written $\preceq$, and $(A, \preceq)$ is a **poset**. Examples: $\le$ on numbers, $\subseteq$ on subsets, and "divides" on positive integers. "Partial" means two elements may be **incomparable**: neither $2 \mid 3$ nor $3 \mid 2$. If every pair is comparable it is a **total order** (a chain).

A **Hasse diagram** draws a poset without clutter: put smaller elements lower, draw a line only when $b$ **covers** $a$ (that is $a \prec b$ with nothing in between), and leave out loops and lines implied by transitivity.

Words for special elements of a poset:

- **minimal**: nothing is below it; **maximal**: nothing is above it. There can be several.
- **least** (bottom): below everything; **greatest** (top): above everything. At most one each.
- an **upper bound** of a subset $S$ is an element above every member of $S$; the **least upper bound** (lub, join, $a \lor b$) is the smallest such. Lower bounds and **greatest lower bound** (glb, meet, $a \land b$) are the same idea downwards.
- a **chain** is a set of pairwise comparable elements; an **antichain** is a set of pairwise incomparable ones.

**Worked example 5.** Poset $\{2, 3, 4, 5, 6, 12, 20\}$ under divisibility. Find minimal and maximal elements, and the lub of $\{2, 3\}$ and of $\{4, 5\}$.

Minimal: nothing in the set divides 2, 3 or 5, so **2, 3, 5 are minimal**. Maximal: 12 and 20 divide nothing else in the set, so **12 and 20 are maximal**. There is no least or greatest element. Upper bounds of $\{2, 3\}$: 6 and 12, so **lub = 6**. Upper bounds of $\{4, 5\}$: only 20, so **lub = 20**. The pair $\{12, 20\}$ has no upper bound, so this poset is not a lattice.

Every finite poset can be extended to a total order that respects it: a **topological sort**, the same idea as ordering tasks with prerequisites.

## Lattices and Boolean algebras

A **lattice** is a poset in which **every pair** has both a join (lub) and a meet (glb). Every finite lattice has a top $1$ and a bottom $0$ (join or meet everything).

The standard examples:

- $(\mathcal{P}(S), \subseteq)$: join is $\cup$, meet is $\cap$.
- $D_n$, the divisors of $n$ under divisibility: join is lcm, meet is gcd.
- any chain: join is max, meet is min.

```figure Divisors of 12 and of 30 under divisibility. In D₃₀ every element has a complement (for example 6 and 5: gcd 1, lcm 30), so it is a Boolean lattice, the same shape as the subsets of a 3-element set. In D₁₂ the element 2 has no complement.
<svg viewBox="0 0 560 315" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hasse diagrams of the divisors of 12 and of the divisors of 30 under divisibility. The divisors of 30 form a cube">
<rect width="560" height="315" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="140" y1="250" x2="90" y2="180" stroke="#1b2160" stroke-width="2"/>
<line x1="140" y1="250" x2="190" y2="180" stroke="#1b2160" stroke-width="2"/>
<line x1="90" y1="180" x2="60" y2="110" stroke="#1b2160" stroke-width="2"/>
<line x1="90" y1="180" x2="160" y2="110" stroke="#1b2160" stroke-width="2"/>
<line x1="190" y1="180" x2="160" y2="110" stroke="#1b2160" stroke-width="2"/>
<line x1="60" y1="110" x2="110" y2="45" stroke="#1b2160" stroke-width="2"/>
<line x1="160" y1="110" x2="110" y2="45" stroke="#1b2160" stroke-width="2"/>
<circle cx="140" cy="250" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="140" y="255" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<circle cx="90" cy="180" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="90" y="185" font-size="14" fill="#1b2160" text-anchor="middle">2</text>
<circle cx="190" cy="180" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="190" y="185" font-size="14" fill="#1b2160" text-anchor="middle">3</text>
<circle cx="60" cy="110" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="60" y="115" font-size="14" fill="#1b2160" text-anchor="middle">4</text>
<circle cx="160" cy="110" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="160" y="115" font-size="14" fill="#1b2160" text-anchor="middle">6</text>
<circle cx="110" cy="45" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="110" y="50" font-size="14" fill="#1b2160" text-anchor="middle">12</text>
<text x="140" y="303" font-size="13" fill="#64748b" text-anchor="middle">D₁₂: 6 elements, not Boolean</text>
<line x1="410" y1="255" x2="330" y2="185" stroke="#1b2160" stroke-width="2"/>
<line x1="410" y1="255" x2="410" y2="185" stroke="#1b2160" stroke-width="2"/>
<line x1="410" y1="255" x2="490" y2="185" stroke="#1b2160" stroke-width="2"/>
<line x1="330" y1="185" x2="330" y2="110" stroke="#1b2160" stroke-width="2"/>
<line x1="330" y1="185" x2="410" y2="110" stroke="#1b2160" stroke-width="2"/>
<line x1="410" y1="185" x2="330" y2="110" stroke="#1b2160" stroke-width="2"/>
<line x1="410" y1="185" x2="490" y2="110" stroke="#1b2160" stroke-width="2"/>
<line x1="490" y1="185" x2="410" y2="110" stroke="#1b2160" stroke-width="2"/>
<line x1="490" y1="185" x2="490" y2="110" stroke="#1b2160" stroke-width="2"/>
<line x1="330" y1="110" x2="410" y2="40" stroke="#1b2160" stroke-width="2"/>
<line x1="410" y1="110" x2="410" y2="40" stroke="#1b2160" stroke-width="2"/>
<line x1="490" y1="110" x2="410" y2="40" stroke="#1b2160" stroke-width="2"/>
<circle cx="410" cy="255" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="410" y="260" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<circle cx="330" cy="185" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="330" y="190" font-size="14" fill="#1b2160" text-anchor="middle">2</text>
<circle cx="410" cy="185" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="410" y="190" font-size="14" fill="#1b2160" text-anchor="middle">3</text>
<circle cx="490" cy="185" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="490" y="190" font-size="14" fill="#1b2160" text-anchor="middle">5</text>
<circle cx="330" cy="110" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="330" y="115" font-size="14" fill="#1b2160" text-anchor="middle">6</text>
<circle cx="410" cy="110" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="410" y="115" font-size="14" fill="#1b2160" text-anchor="middle">10</text>
<circle cx="490" cy="110" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="490" y="115" font-size="14" fill="#1b2160" text-anchor="middle">15</text>
<circle cx="410" cy="40" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="410" y="45" font-size="14" fill="#1b2160" text-anchor="middle">30</text>
<text x="410" y="303" font-size="13" fill="#64748b" text-anchor="middle">D₃₀: 8 elements, a Boolean lattice (cube)</text>
</g>
</svg>
```

### Distributive and complemented

A lattice is **distributive** if $a \land (b \lor c) = (a \land b) \lor (a \land c)$ for all elements (the dual law then follows). Power sets, chains and every $D_n$ are distributive.

> A lattice is distributive exactly when it has no sublattice shaped like the diamond M₃ or the pentagon N₅.

```figure The two smallest non-distributive lattices. In M₃, a ∧ (b ∨ c) = a ∧ 1 = a, but (a ∧ b) ∨ (a ∧ c) = 0 ∨ 0 = 0. In N₅ (with a below b), b ∧ (a ∨ c) = b while (b ∧ a) ∨ (b ∧ c) = a.
<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The two forbidden lattices: the diamond M3 with three middle elements and the pentagon N5">
<rect width="560" height="270" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="140" y1="225" x2="60" y2="140" stroke="#1b2160" stroke-width="2"/>
<line x1="140" y1="225" x2="140" y2="140" stroke="#1b2160" stroke-width="2"/>
<line x1="140" y1="225" x2="220" y2="140" stroke="#1b2160" stroke-width="2"/>
<line x1="60" y1="140" x2="140" y2="55" stroke="#1b2160" stroke-width="2"/>
<line x1="140" y1="140" x2="140" y2="55" stroke="#1b2160" stroke-width="2"/>
<line x1="220" y1="140" x2="140" y2="55" stroke="#1b2160" stroke-width="2"/>
<circle cx="140" cy="225" r="16" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="140" y="230" font-size="14" fill="#1b2160" text-anchor="middle">0</text>
<circle cx="60" cy="140" r="16" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="60" y="145" font-size="14" fill="#1b2160" text-anchor="middle">a</text>
<circle cx="140" cy="140" r="16" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="140" y="145" font-size="14" fill="#1b2160" text-anchor="middle">b</text>
<circle cx="220" cy="140" r="16" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="220" y="145" font-size="14" fill="#1b2160" text-anchor="middle">c</text>
<circle cx="140" cy="55" r="16" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="140" y="60" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<text x="140" y="262" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">M₃ (diamond)</text>
<line x1="410" y1="225" x2="340" y2="160" stroke="#1b2160" stroke-width="2"/>
<line x1="340" y1="160" x2="340" y2="100" stroke="#1b2160" stroke-width="2"/>
<line x1="340" y1="100" x2="410" y2="45" stroke="#1b2160" stroke-width="2"/>
<line x1="410" y1="225" x2="480" y2="140" stroke="#1b2160" stroke-width="2"/>
<line x1="480" y1="140" x2="410" y2="45" stroke="#1b2160" stroke-width="2"/>
<circle cx="410" cy="225" r="16" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="410" y="230" font-size="14" fill="#1b2160" text-anchor="middle">0</text>
<circle cx="340" cy="160" r="16" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="340" y="165" font-size="14" fill="#1b2160" text-anchor="middle">a</text>
<circle cx="340" cy="100" r="16" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="340" y="105" font-size="14" fill="#1b2160" text-anchor="middle">b</text>
<circle cx="480" cy="140" r="16" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="480" y="145" font-size="14" fill="#1b2160" text-anchor="middle">c</text>
<circle cx="410" cy="45" r="16" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="410" y="50" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<text x="410" y="262" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">N₅ (pentagon)</text>
</g>
</svg>
```

A **complement** of $a$ is an element $b$ with $a \lor b = 1$ and $a \land b = 0$. A lattice is **complemented** if every element has at least one complement. In a distributive lattice, complements are **unique** when they exist. In $M_3$, $a$ has two complements, $b$ and $c$, another sign that $M_3$ is not distributive.

A **Boolean algebra** (Boolean lattice) is a lattice that is both **complemented and distributive**. Every finite Boolean algebra looks exactly like the power set of some set, so it has $2^k$ elements and its Hasse diagram is a $k$-dimensional cube.

**Worked example 6.** For which $n$ is $D_n$ a Boolean algebra?

$D_n$ is always distributive, so we need complements. The complement of $d$ would have to be $n/d$, with $\gcd(d, n/d) = 1$. If some prime $p$ has $p^2 \mid n$, then $d = p$ fails: $\gcd(p, n/p) \ge p$. If $n$ is square-free, every $d$ is coprime to $n/d$. **So $D_n$ is Boolean exactly when $n$ is square-free** (a product of distinct primes). $D_{30}$ and $D_{110}$ are Boolean; $D_{12}$, $D_{36}$ and $D_{8}$ are not.

**Worked example 7 (exam style).** In $D_{12}$, which elements have complements?

$1 \leftrightarrow 12$, $3 \leftrightarrow 4$ ($\gcd 1$, $\operatorname{lcm} 12$). For 2 we need an odd divisor $x$ with $\operatorname{lcm}(2, x) = 12$: no odd divisor has a factor 4, so **2 and 6 have no complement**. Hence $D_{12}$ is distributive but not complemented.

## Shortcuts and traps

- **Equivalence = R, S, T. Partial order = R, A, T.** Only the middle letter differs.
- **Matrix tests are fastest**: check the diagonal for reflexive, the transpose for symmetric, mirrored pairs for antisymmetric.
- **Transitivity checks only actual two-step paths.** A relation with no two-step paths (such as $\{(1, 2)\}$) is transitive.
- **Partition count = Bell number; with exactly k blocks = Stirling number S(n, k).**
- **Onto counts use inclusion–exclusion.** A common slip is to write $\binom{m}{n} n!$, which undercounts.
- **Maximal is not maximum.** A poset can have many maximal elements and no greatest one.
- **Lattice check:** look for a pair with two incomparable minimal upper bounds, or no upper bound at all. One such pair kills it.
- **$D_n$ is Boolean iff n is square-free**; then it has $2^k$ elements, $k$ the number of prime factors.
- **Complements are unique in distributive lattices.** If an element has two complements, the lattice is not distributive.

## Test yourself

<details><summary>1. On the set of all lines in a plane, is "is perpendicular to" reflexive, symmetric, transitive?</summary>

Not reflexive (no line is perpendicular to itself), **symmetric** (yes), not transitive ($a \perp b$ and $b \perp c$ make $a \parallel c$, not $a \perp c$).
</details>

<details><summary>2. How many relations on a 4-element set are both reflexive and symmetric?</summary>

The diagonal is fixed in, and each of the $\binom{4}{2} = 6$ unordered pairs is in or out together: $2^6 = 64$.
</details>

<details><summary>3. How many functions from a 4-element set to a 3-element set are not onto?</summary>

All functions: $3^4 = 81$. Onto: $3^4 - 3 \cdot 2^4 + 3 \cdot 1 = 81 - 48 + 3 = 36$. Not onto: $81 - 36 = 45$.
</details>

<details><summary>4. Is the set of subsets of a 3-element set, ordered by inclusion, a Boolean algebra? What is the complement of a 1-element set?</summary>

Yes: it is complemented and distributive, with $2^3 = 8$ elements (a cube). The complement of $\{a\}$ is the set of the other two elements, $\{b, c\}$.
</details>

<details><summary>5. If g composed with f is one-to-one, must g be one-to-one?</summary>

No. Only $f$ must be. Example: $f : \{1\} \to \{1, 2\}$ with $f(1) = 1$, and $g : \{1, 2\} \to \{1\}$. Then $g \circ f$ is injective, but $g$ is not.
</details>

<details><summary>6. How many equivalence relations are there on a 5-element set?</summary>

The Bell number $B_5 = 52$. From the recurrence: $B_5 = \binom{4}{0}1 + \binom{4}{1}1 + \binom{4}{2}2 + \binom{4}{3}5 + \binom{4}{4}15 = 1 + 4 + 12 + 20 + 15 = 52$.
</details>

<details><summary>7. Show that in a distributive lattice an element has at most one complement.</summary>

Suppose $b$ and $c$ are both complements of $a$. Then $b = b \land 1 = b \land (a \lor c) = (b \land a) \lor (b \land c) = 0 \lor (b \land c) = b \land c$. By the same steps with $b$ and $c$ swapped, $c = c \land b$. So $b = c$.
</details>
