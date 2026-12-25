---
slug: graph-theory
title: Graphs: degrees, trees, matching, colouring and planarity
subject: Discrete mathematics
unit: Graph theory
exams: gate, tifr, iiith, jest
level: Beginner to exam level
summary: Use the handshaking lemma, tree facts, Hall's theorem, colouring bounds, Euler's formula and the Euler and Hamilton tests to settle graph questions quickly, with proofs at the level TIFR and JEST expect.
refs:
  - MIT OpenCourseWare 6.042J: Mathematics for Computer Science | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/
  - NPTEL: Graph Theory (IISc) | https://nptel.ac.in/courses/111106050
  - Wikipedia: Graph theory | https://en.wikipedia.org/wiki/Graph_theory
  - Wikipedia: Hall's marriage theorem | https://en.wikipedia.org/wiki/Hall%27s_marriage_theorem
sims:
  - pathfinding | Shortest paths in 3D
---

## A handshake puzzle

At a party, some guests shake hands. Afterwards each guest writes down how many hands they shook. Can exactly three guests have written an odd number?

Add up all the numbers. Every handshake involves two hands, so it is counted twice, once by each person. The total is therefore **even**. A sum of whole numbers is even only if an even number of them are odd. So three odd counts is impossible.

That argument is the first theorem of graph theory, and it already shows the style of the subject: draw dots for people, lines for handshakes, and count the same thing in two ways. In this lesson we go from there to trees, matchings, colourings and drawings without crossings, which together cover what GATE, TIFR, IIIT Hyderabad and JEST ask.

## The vocabulary and the handshaking lemma

A **graph** $G = (V, E)$ is a set of vertices and a set of edges, each edge joining two vertices. Unless said otherwise, graphs here are **simple**: no loops, no repeated edges, edges without direction. We write $n = |V|$ and $m = |E|$.

- The **degree** $\deg(v)$ is the number of edges at $v$. $\delta$ and $\Delta$ are the smallest and largest degrees.
- A graph is **$k$-regular** if every vertex has degree $k$.
- $K_n$, the **complete graph**, has every possible edge: $\binom{n}{2} = n(n-1)/2$ of them.
- The **complement** $\bar{G}$ has exactly the edges $G$ lacks. There are $2^{\binom{n}{2}}$ simple graphs on $n$ labelled vertices.
- A **walk** is a sequence of vertices joined by edges; a **path** repeats no vertex; a **cycle** is a closed path. $C_n$ is the cycle on $n$ vertices, $P_n$ the path.

> **Handshaking lemma.** The degrees add up to twice the number of edges: Σ deg(v) = 2m. So every graph has an even number of odd-degree vertices.

**Worked example 1.** A graph has 10 edges. Four vertices have degree 3 and all the others have degree 2. How many vertices does it have?

$\sum \deg = 2 \times 10 = 20 = 4 \times 3 + 2k$, so $k = 4$ vertices of degree 2. **8 vertices.**

### Which degree lists are possible

A list is **graphic** if some simple graph has exactly those degrees. The sum must be even, but that is not enough. The **Havel–Hakimi** test: sort the list in decreasing order, remove the first entry $d$, subtract 1 from the next $d$ entries, and repeat. The list is graphic exactly when you reach all zeros without a negative number appearing.

**Worked example 2.** Is $(4, 4, 3, 2, 1)$ graphic? Remove 4, subtract from the next four: $(3, 2, 1, 0)$. Remove 3, subtract from the next three: $(1, 0, -1)$. A negative entry, so **not graphic**, even though the sum, 14, is even. (Directly: two vertices of degree 4 in a 5-vertex graph are adjacent to everyone, so no vertex can have degree 1.)

```python
from itertools import product

def graphic(seq):
    """Havel–Hakimi: can this list be the degrees of a simple graph?"""
    seq = sorted(seq, reverse=True)
    while seq and seq[0] > 0:
        d = seq.pop(0)
        if d > len(seq):
            return False
        for i in range(d):
            seq[i] -= 1
            if seq[i] < 0:
                return False
        seq.sort(reverse=True)
    return True

print(graphic([3, 3, 3, 3, 3, 1]), graphic([4, 4, 3, 2, 1]), graphic([3, 3, 3, 3]))

def colourings(n, edges, k):
    return sum(all(c[u] != c[v] for u, v in edges) for c in product(range(k), repeat=n))

C4 = [(0, 1), (1, 2), (2, 3), (3, 0)]
print([colourings(4, C4, k) for k in range(1, 5)])
```

It prints `True False True` and then `[0, 2, 18, 84]`, the number of proper colourings of a 4-cycle with 1, 2, 3 and 4 colours, which we will meet again in the colouring section.

## Connectivity

A graph is **connected** if every pair of vertices is joined by a path. The maximal connected pieces are its **components**.

**How many edges force connectivity?** A disconnected graph on $n$ vertices has at most $\binom{n-1}{2}$ edges: the extreme case is $K_{n-1}$ plus one isolated vertex. So **any simple graph with more than $\binom{n-1}{2}$ edges is connected.** For $n = 10$, 37 edges guarantee it.

At the other end, a connected graph needs at least $n - 1$ edges, and a graph with $c$ components needs at least $n - c$.

**Worked example 3 (proof style).** Show that if $\delta \ge (n-1)/2$ then $G$ is connected.

Take two vertices $u, v$. If they are adjacent we are done. If not, their neighbours lie among the other $n - 2$ vertices, and $\deg u + \deg v \ge n - 1 > n - 2$. By pigeonhole they share a neighbour $w$, giving the path $u, w, v$. So every pair is joined by a path of length at most 2. ∎

**Cut vertices and bridges.** A **cut vertex** is one whose removal increases the number of components; a **bridge** is such an edge. An edge is a bridge exactly when it lies on no cycle. The **vertex connectivity** $\kappa$ is the fewest vertices whose removal disconnects the graph (or leaves one vertex); the **edge connectivity** $\lambda$ is the same for edges. Whitney's inequality says

$$\kappa(G) \le \lambda(G) \le \delta(G).$$

The second inequality is easy: deleting the $\delta$ edges at a minimum-degree vertex cuts it off.

## Trees

A **tree** is a connected graph with no cycle. Trees are the skeletons of connected graphs, and they show up everywhere: spanning trees, search trees, parse trees.

For a graph on $n$ vertices, any two of these imply the third, and then it is a tree:

1. it is connected;
2. it has no cycle;
3. it has $n - 1$ edges.

Other equivalent descriptions: there is exactly one path between any two vertices; every edge is a bridge; adding any edge creates exactly one cycle.

**Why a tree has n − 1 edges.** Take a longest path in the tree. Its end vertex $\ell$ has no neighbour off the path (the path would be longer) and none on the path except its predecessor (that would close a cycle). So $\ell$ is a **leaf**, degree 1. Remove it: what remains is still a tree, with one vertex and one edge fewer. Repeat down to a single vertex with 0 edges. Counting back up, $n$ vertices give $n - 1$ edges. The same argument shows every tree with $n \ge 2$ has at least two leaves (both ends of the longest path).

A **forest** with $n$ vertices and $c$ components has $n - c$ edges.

**Counting.** By **Cayley's formula** there are $n^{n-2}$ labelled trees on $n$ vertices, which is also the number of spanning trees of $K_n$. $K_4$ has $4^2 = 16$ spanning trees.

**Worked example 4.** A tree has 3 vertices of degree 4, 2 of degree 3, and the rest are leaves. How many leaves?

Let there be $\ell$ leaves, so $n = 5 + \ell$ and $m = 4 + \ell$. Handshaking: $3 \cdot 4 + 2 \cdot 3 + \ell = 2(4 + \ell)$, so $18 + \ell = 8 + 2\ell$, giving **$\ell = 10$**.

## Euler and Hamilton

An **Euler circuit** uses every **edge** exactly once and returns to the start; an **Euler path** uses every edge once but may end elsewhere.

> A connected graph has an Euler circuit exactly when every degree is even, and an Euler path (not a circuit) exactly when exactly two vertices have odd degree. The path must start at one odd vertex and end at the other.

The reason: each time the route passes through a vertex it uses two edges there, one in and one out. Only the start and finish can have an unpaired edge.

```figure Seven edges, degree sum 14. Only A and D have odd degree, so there is an Euler path from A to D but no Euler circuit. One such path is shown by the numbers.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A six-vertex graph with seven edges. Vertices A and D have odd degree 3, the rest degree 2, and the edges are numbered along an Euler path from A to D">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="125" y1="145" x2="177.5" y2="235.9" stroke="#2a3bd1" stroke-width="2.5"/>
<circle cx="137.4" cy="193.5" r="10" fill="#fff4d6" stroke="#b7791f" stroke-width="1.5"/>
<text x="137.4" y="198.5" font-size="13" fill="#b7791f" text-anchor="middle" font-weight="bold">1</text>
<line x1="177.5" y1="235.9" x2="282.5" y2="235.9" stroke="#2a3bd1" stroke-width="2.5"/>
<circle cx="230" cy="246.9" r="10" fill="#fff4d6" stroke="#b7791f" stroke-width="1.5"/>
<text x="230" y="251.9" font-size="13" fill="#b7791f" text-anchor="middle" font-weight="bold">2</text>
<line x1="282.5" y1="235.9" x2="335" y2="145" stroke="#2a3bd1" stroke-width="2.5"/>
<circle cx="322.6" cy="193.5" r="10" fill="#fff4d6" stroke="#b7791f" stroke-width="1.5"/>
<text x="322.6" y="198.5" font-size="13" fill="#b7791f" text-anchor="middle" font-weight="bold">3</text>
<line x1="335" y1="145" x2="125" y2="145" stroke="#2a3bd1" stroke-width="2.5"/>
<circle cx="270" cy="130" r="10" fill="#fff4d6" stroke="#b7791f" stroke-width="1.5"/>
<text x="270" y="135" font-size="13" fill="#b7791f" text-anchor="middle" font-weight="bold">4</text>
<line x1="125" y1="145" x2="177.5" y2="54.1" stroke="#2a3bd1" stroke-width="2.5"/>
<circle cx="137.4" cy="86.5" r="10" fill="#fff4d6" stroke="#b7791f" stroke-width="1.5"/>
<text x="137.4" y="91.5" font-size="13" fill="#b7791f" text-anchor="middle" font-weight="bold">5</text>
<line x1="177.5" y1="54.1" x2="282.5" y2="54.1" stroke="#2a3bd1" stroke-width="2.5"/>
<circle cx="230" cy="33.1" r="10" fill="#fff4d6" stroke="#b7791f" stroke-width="1.5"/>
<text x="230" y="38.1" font-size="13" fill="#b7791f" text-anchor="middle" font-weight="bold">6</text>
<line x1="282.5" y1="54.1" x2="335" y2="145" stroke="#2a3bd1" stroke-width="2.5"/>
<circle cx="322.6" cy="86.5" r="10" fill="#fff4d6" stroke="#b7791f" stroke-width="1.5"/>
<text x="322.6" y="91.5" font-size="13" fill="#b7791f" text-anchor="middle" font-weight="bold">7</text>
<circle cx="125" cy="145" r="17" fill="#fde3dd" stroke="#e8553a" stroke-width="2"/>
<text x="125" y="150" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">A</text>
<text x="113" y="119" font-size="13" fill="#e8553a" text-anchor="middle">deg 3</text>
<circle cx="177.5" cy="54.1" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="177.5" y="59.1" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">B</text>
<text x="160.5" y="29.6" font-size="13" fill="#64748b" text-anchor="middle">deg 2</text>
<circle cx="282.5" cy="54.1" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="282.5" y="59.1" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">C</text>
<text x="299.5" y="29.6" font-size="13" fill="#64748b" text-anchor="middle">deg 2</text>
<circle cx="335" cy="145" r="17" fill="#fde3dd" stroke="#e8553a" stroke-width="2"/>
<text x="335" y="150" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">D</text>
<text x="347" y="119" font-size="13" fill="#e8553a" text-anchor="middle">deg 3</text>
<circle cx="282.5" cy="235.9" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="282.5" y="240.9" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">E</text>
<text x="299.5" y="270.4" font-size="13" fill="#64748b" text-anchor="middle">deg 2</text>
<circle cx="177.5" cy="235.9" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="177.5" y="240.9" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">F</text>
<text x="160.5" y="270.4" font-size="13" fill="#64748b" text-anchor="middle">deg 2</text>
<text x="450" y="90" font-size="14" fill="#1b2160" text-anchor="middle">degree sum = 14</text>
<text x="450" y="112" font-size="14" fill="#1b2160" text-anchor="middle">= 2 × 7 edges</text>
<text x="450" y="160" font-size="14" fill="#e8553a" text-anchor="middle">odd vertices: A, D</text>
<text x="450" y="182" font-size="14" fill="#b7791f" text-anchor="middle">Euler path A → D</text>
<text x="450" y="204" font-size="13" fill="#b7791f" text-anchor="middle">(follow 1 to 7)</text>
</g>
</svg>
```

A **Hamiltonian cycle** visits every **vertex** exactly once. It sounds similar but is far harder: deciding whether one exists is NP-complete, and there is no neat degree test. What we have are sufficient conditions:

- **Dirac:** if $n \ge 3$ and $\delta \ge n/2$, the graph is Hamiltonian.
- **Ore:** if $n \ge 3$ and $\deg u + \deg v \ge n$ for every non-adjacent pair, the graph is Hamiltonian.

And quick obstacles: a cut vertex rules out a Hamiltonian cycle; a bipartite graph with unequal sides has none; $K_{m,n}$ is Hamiltonian only when $m = n \ge 2$.

$K_n$ has an Euler circuit exactly when $n$ is odd (every degree is $n - 1$). It is Hamiltonian for all $n \ge 3$, with $(n-1)!/2$ distinct Hamiltonian cycles.

## Bipartite graphs and matching

A graph is **bipartite** if its vertices split into two sides $X$ and $Y$ with every edge going across. $K_{m,n}$ has all $mn$ cross edges.

> A graph is bipartite exactly when it has no odd cycle.

One direction is clear: a cycle alternates sides, so it has even length. For the other, run breadth-first search from any vertex and put even levels in $X$, odd levels in $Y$; an edge inside one side would close an odd cycle. Trees and even cycles are bipartite; every bipartite graph on $n$ vertices has at most $\lfloor n^2/4 \rfloor$ edges.

A **matching** is a set of edges with no shared vertex. It is **perfect** if it covers every vertex, and **maximum** if no matching is larger.

**Hall's theorem.** In a bipartite graph with sides $X$ and $Y$, there is a matching that covers all of $X$ if and only if every subset $A \subseteq X$ has at least $|A|$ neighbours:

$$|N(A)| \ge |A| \quad \text{for every } A \subseteq X.$$

Necessity is immediate: if $A$ is matched into $Y$, the partners are $|A|$ distinct neighbours. Sufficiency is the deep half, proved by induction on $|X|$ (see the references). In practice you use the theorem in the easy direction to show a matching **cannot** exist: find one set $A$ with too few neighbours.

```figure Students P, Q and R together accept only projects 1 and 2. The set A = {P, Q, R} has |N(A)| = 2 < 3, so by Hall's theorem no matching covers all students. The best possible is 3 pairs, shown in green.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bipartite graph of four students and four projects. Students P, Q and R together like only projects 1 and 2, so no perfect matching exists">
<rect width="560" height="280" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="70" y="32" width="80" height="176" rx="12" fill="#fde3dd" stroke="#e8553a" stroke-width="1.5"/>
<rect x="380" y="32" width="80" height="116" rx="12" fill="#fde3dd" stroke="#e8553a" stroke-width="1.5"/>
<line x1="110" y1="60" x2="420" y2="60" stroke="#15803d" stroke-width="4"/>
<line x1="110" y1="120" x2="420" y2="60" stroke="#64748b" stroke-width="1.8"/>
<line x1="110" y1="120" x2="420" y2="120" stroke="#15803d" stroke-width="4"/>
<line x1="110" y1="180" x2="420" y2="60" stroke="#64748b" stroke-width="1.8"/>
<line x1="110" y1="180" x2="420" y2="120" stroke="#64748b" stroke-width="1.8"/>
<line x1="110" y1="240" x2="420" y2="120" stroke="#64748b" stroke-width="1.8"/>
<line x1="110" y1="240" x2="420" y2="180" stroke="#15803d" stroke-width="4"/>
<line x1="110" y1="240" x2="420" y2="240" stroke="#64748b" stroke-width="1.8"/>
<circle cx="110" cy="60" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="110" y="65" font-size="15" fill="#1b2160" text-anchor="middle">P</text>
<circle cx="110" cy="120" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="110" y="125" font-size="15" fill="#1b2160" text-anchor="middle">Q</text>
<circle cx="110" cy="180" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="110" y="185" font-size="15" fill="#1b2160" text-anchor="middle">R</text>
<circle cx="110" cy="240" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="110" y="245" font-size="15" fill="#1b2160" text-anchor="middle">S</text>
<circle cx="420" cy="60" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="420" y="65" font-size="15" fill="#1b2160" text-anchor="middle">1</text>
<circle cx="420" cy="120" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="420" y="125" font-size="15" fill="#1b2160" text-anchor="middle">2</text>
<circle cx="420" cy="180" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="420" y="185" font-size="15" fill="#1b2160" text-anchor="middle">3</text>
<circle cx="420" cy="240" r="17" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="420" y="245" font-size="15" fill="#1b2160" text-anchor="middle">4</text>
<text x="110" y="22" font-size="13" fill="#64748b" text-anchor="middle">students</text>
<text x="420" y="22" font-size="13" fill="#64748b" text-anchor="middle">projects</text>
<text x="265" y="265" font-size="13" fill="#15803d" text-anchor="middle">green: a maximum matching of size 3</text>
<text x="40" y="128" font-size="14" fill="#e8553a" text-anchor="middle" font-weight="bold">A</text>
<text x="500" y="95" font-size="14" fill="#e8553a" text-anchor="middle" font-weight="bold">N(A)</text>
</g>
</svg>
```

**Worked example 5.** Show that every $k$-regular bipartite graph with $k \ge 1$ has a perfect matching.

Counting edges from each side, $k|X| = m = k|Y|$, so $|X| = |Y|$. Take $A \subseteq X$. Exactly $k|A|$ edges leave $A$, all ending in $N(A)$. The vertices of $N(A)$ receive at most $k|N(A)|$ edges in total. So $k|A| \le k|N(A)|$, i.e. $|N(A)| \ge |A|$. Hall gives a matching covering $X$, and since $|X| = |Y|$ it is **perfect**. ∎

**Related numbers.** A **vertex cover** is a set of vertices touching every edge; an **independent set** has no edge inside. A set is independent exactly when its complement is a vertex cover, so $\alpha(G) + \tau(G) = n$ (largest independent set plus smallest vertex cover). **König's theorem:** in a bipartite graph, the size of a maximum matching equals the size of a minimum vertex cover. In general graphs the matching is only a lower bound for the cover.

## Colouring

A **proper colouring** gives adjacent vertices different colours. The **chromatic number** $\chi(G)$ is the fewest colours that work. It models timetabling (exams that share a student need different slots) and register allocation.

| Graph | $\chi$ |
|---|---|
| no edges | 1 |
| bipartite with an edge (trees, even cycles) | 2 |
| odd cycle | 3 |
| $K_n$ | $n$ |
| planar | at most 4 |

Bounds to remember:

- $\chi \ge \omega$, the size of the largest clique; and $\chi \ge n/\alpha$, since each colour class is an independent set.
- $\chi \le \Delta + 1$: colour greedily, each vertex has at most $\Delta$ coloured neighbours.
- **Brooks:** for a connected graph that is neither complete nor an odd cycle, $\chi \le \Delta$.
- **Edge colouring (Vizing):** the edges can be coloured with $\Delta$ or $\Delta + 1$ colours; bipartite graphs always need exactly $\Delta$.

**The chromatic polynomial** $P(G, k)$ counts proper colourings with $k$ available colours. Useful closed forms:

- tree on $n$ vertices: $k(k-1)^{n-1}$ (colour a root, then each child avoids its parent);
- $K_n$: $k(k-1)(k-2)\cdots(k-n+1)$;
- cycle $C_n$: $(k-1)^n + (-1)^n (k-1)$.

**Worked example 6.** In how many ways can the four corners of a square (the cycle $C_4$) be coloured with 3 colours so that neighbours differ?

$(3-1)^4 + (3-1) = 16 + 2 =$ **18**, matching the program above.

## Planar graphs and Euler's formula

A graph is **planar** if it can be drawn in the plane without crossing edges. Such a drawing cuts the plane into **faces**, including the unbounded outer face.

> **Euler's formula.** For a connected planar drawing, v − e + f = 2. (With c components, v − e + f = 1 + c.)

From it come the inequalities that do most of the work. In a simple connected planar graph with $v \ge 3$, every face is bounded by at least 3 edges and every edge borders at most 2 faces, so $3f \le 2e$. Substituting $f \le 2e/3$ into Euler's formula:

$$2 = v - e + f \le v - e + \tfrac{2e}{3} \quad\Longrightarrow\quad e \le 3v - 6.$$

If the graph has no triangles, every face needs at least 4 edges, $4f \le 2e$, and the same steps give $e \le 2v - 4$.

```figure K₄ drawn with no crossings has 4 faces, and 4 − 6 + 4 = 2. K₃,₃ has no triangles, so a planar drawing would need e ≤ 2v − 4 = 8; it has 9 edges, so it is not planar.
<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left: the complete graph on four vertices drawn without crossings, with its four faces labelled. Right: K3,3, which cannot be drawn without a crossing">
<rect width="560" height="270" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="150" y1="45" x2="50" y2="215" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="150" y1="45" x2="250" y2="215" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="50" y1="215" x2="250" y2="215" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="150" y1="45" x2="150" y2="150" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="50" y1="215" x2="150" y2="150" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="250" y1="215" x2="150" y2="150" stroke="#2a3bd1" stroke-width="2.5"/>
<circle cx="150" cy="45" r="9" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<circle cx="50" cy="215" r="9" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<circle cx="250" cy="215" r="9" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<circle cx="150" cy="150" r="9" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="150" y="190" font-size="14" fill="#7c3aed" text-anchor="middle">f₁</text>
<text x="118" y="140" font-size="14" fill="#7c3aed" text-anchor="middle">f₂</text>
<text x="182" y="140" font-size="14" fill="#7c3aed" text-anchor="middle">f₃</text>
<text x="40" y="70" font-size="14" fill="#7c3aed" text-anchor="start">f₄ (outer)</text>
<text x="150" y="250" font-size="14" fill="#1b2160" text-anchor="middle">K₄: v − e + f = 4 − 6 + 4 = 2</text>
<line x1="350" y1="60" x2="350" y2="200" stroke="#e8553a" stroke-width="2"/>
<line x1="350" y1="60" x2="420" y2="200" stroke="#e8553a" stroke-width="2"/>
<line x1="350" y1="60" x2="490" y2="200" stroke="#e8553a" stroke-width="2"/>
<line x1="420" y1="60" x2="350" y2="200" stroke="#e8553a" stroke-width="2"/>
<line x1="420" y1="60" x2="420" y2="200" stroke="#e8553a" stroke-width="2"/>
<line x1="420" y1="60" x2="490" y2="200" stroke="#e8553a" stroke-width="2"/>
<line x1="490" y1="60" x2="350" y2="200" stroke="#e8553a" stroke-width="2"/>
<line x1="490" y1="60" x2="420" y2="200" stroke="#e8553a" stroke-width="2"/>
<line x1="490" y1="60" x2="490" y2="200" stroke="#e8553a" stroke-width="2"/>
<circle cx="350" cy="60" r="9" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<circle cx="420" cy="60" r="9" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<circle cx="490" cy="60" r="9" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<circle cx="350" cy="200" r="9" fill="#e6e9fb" stroke="#1b2160" stroke-width="2"/>
<circle cx="420" cy="200" r="9" fill="#e6e9fb" stroke="#1b2160" stroke-width="2"/>
<circle cx="490" cy="200" r="9" fill="#e6e9fb" stroke="#1b2160" stroke-width="2"/>
<text x="420" y="250" font-size="14" fill="#1b2160" text-anchor="middle">K₃,₃: 9 edges > 2·6 − 4 = 8</text>
</g>
</svg>
```

Consequences:

- **$K_5$ is not planar:** $e = 10 > 3 \cdot 5 - 6 = 9$.
- **$K_{3,3}$ is not planar:** triangle-free and $e = 9 > 2 \cdot 6 - 4 = 8$.
- Every simple planar graph has a vertex of degree at most 5 (otherwise $2e \ge 6v$, contradicting $e \le 3v - 6$). That fact gives an easy proof that planar graphs are 6-colourable; the **four colour theorem** says 4 colours always suffice (proved by computer in 1976).
- **Kuratowski's theorem:** a graph is planar exactly when it contains no subdivision of $K_5$ or $K_{3,3}$.

The inequalities only rule graphs **out**. A graph can satisfy $e \le 3v - 6$ and still be non-planar ($K_{3,3}$ satisfies it; you need the triangle-free version).

**Worked example 7.** A connected planar graph has 10 vertices, each of degree 3. How many faces does any planar drawing have?

$e = 10 \cdot 3 / 2 = 15$. $f = 2 - v + e = 2 - 10 + 15 =$ **7**.

**Worked example 8 (exam style).** What is the largest number of edges in a simple planar graph with 12 vertices, and with 12 vertices and no triangle?

$3 \cdot 12 - 6 =$ **30**, and $2 \cdot 12 - 4 =$ **20**. Both bounds are reached: by a triangulation (the icosahedron has 12 vertices and 30 edges) and by a planar bipartite graph whose faces are all squares.

## Shortcuts and traps

- **Count edges twice.** Any question with degrees and edges starts from $\sum \deg = 2m$.
- **Odd vertices come in pairs.** 0 odd vertices: Euler circuit. 2: Euler path. More: neither (for connected graphs).
- **Euler is about edges, Hamilton about vertices.** Euler has an exact test; Hamilton only has sufficient conditions.
- **A tree is any two of: connected, acyclic, n − 1 edges.**
- **More than C(n − 1, 2) edges forces connectivity.**
- **Bipartite = no odd cycle = 2-colourable** (if there is at least one edge).
- **Hall is a "no" machine in exams:** one set with too few neighbours proves no perfect matching exists.
- **Planarity tests rule out, not in.** Use $e \le 3v - 6$, and $e \le 2v - 4$ for triangle-free graphs.
- **$\alpha + \tau = n$ always; matching = cover only for bipartite graphs.**
- **Chromatic polynomial of a cycle** is the formula most often asked: $(k-1)^n + (-1)^n(k-1)$.

## Test yourself

<details><summary>1. Can a simple graph have degree list 5, 5, 4, 3, 2, 1?</summary>

The sum is 20, even. Havel–Hakimi: remove 5, subtract from the next five: $(4, 3, 2, 1, 0)$. Remove 4: $(2, 1, 0, -1)$. Negative, so **no**. (Two vertices of degree 5 among 6 vertices touch everyone, so no vertex can have degree 1.)
</details>

<details><summary>2. A forest has 40 vertices and 34 edges. How many trees does it have?</summary>

A forest with $c$ components has $n - c$ edges, so $c = 40 - 34 = 6$ trees.
</details>

<details><summary>3. For which n does the complete graph K_n have an Euler circuit, and for which m, n does K_(m,n) have one?</summary>

$K_n$: every degree is $n - 1$, so we need $n$ odd. $K_{m,n}$: degrees are $n$ (on the $m$ side) and $m$, so both $m$ and $n$ must be even.
</details>

<details><summary>4. What is the chromatic number of the cycle on 7 vertices, and of the wheel formed by joining a new centre to all 7 cycle vertices?</summary>

$C_7$ is an odd cycle: $\chi = 3$. The centre is adjacent to everything, so it needs a colour of its own: $\chi = 4$.
</details>

<details><summary>5. Show that the Petersen graph (10 vertices, 15 edges, no cycle shorter than 5) is not planar.</summary>

If it were planar, every face would have at least 5 edges, so $5f \le 2e = 30$, $f \le 6$. Euler's formula needs $f = 2 - 10 + 15 = 7$. Contradiction, so it is **not planar**.
</details>

<details><summary>6. In a bipartite graph with sides of size 5 and 5, the maximum matching has 3 edges. What is the smallest vertex cover, and the largest independent set?</summary>

König: minimum vertex cover = maximum matching = **3**. Then $\alpha = n - \tau = 10 - 3 =$ **7**.
</details>

<details><summary>7. How many spanning trees does K_5 have, and how many labelled graphs are there on 5 vertices?</summary>

Cayley: $5^{3} = 125$ spanning trees. Labelled simple graphs: $2^{\binom{5}{2}} = 2^{10} = 1024$.
</details>
