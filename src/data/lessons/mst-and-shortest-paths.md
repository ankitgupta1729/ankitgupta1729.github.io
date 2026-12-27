---
slug: mst-and-shortest-paths
title: Minimum spanning trees and shortest paths
subject: Algorithms
unit: Algorithms
exams: gate, tifr, cmi, iiith
level: Beginner to exam level
summary: Build a minimum spanning tree with Kruskal's and Prim's algorithms and justify them with the cut and cycle properties, then find shortest paths with Dijkstra, Bellman–Ford and Floyd–Warshall, knowing which one to use, what each costs, and where each breaks.
refs:
  - MIT OpenCourseWare 6.006: Introduction to Algorithms | https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/
  - NPTEL: Design and Analysis of Algorithms (IIT Madras) | https://nptel.ac.in/courses/106106131
  - Wikipedia: Minimum spanning tree | https://en.wikipedia.org/wiki/Minimum_spanning_tree
  - Wikipedia: Dijkstra's algorithm | https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm
  - Wikipedia: Floyd–Warshall algorithm | https://en.wikipedia.org/wiki/Floyd%E2%80%93Warshall_algorithm
sims:
  - pathfinding | Shortest paths in 3D
---

## Two questions about the same villages

Seven villages, A to G, are joined by the dirt roads in the figure below, each marked with its length in kilometres. Two different officials look at the map.

The **electricity board** wants to run cable along some of the roads so that every village is connected to every other, using as little cable as possible. It doesn't care how long the route between two particular villages is, only the total. The answer is a **minimum spanning tree** (MST): a set of roads that connects everything, has no loops (a loop would mean some cable is unnecessary) and has the least total length.

The **ambulance service** at village A wants the quickest route from A to each village. It doesn't care about the total; it cares about each journey separately. The answer is a **shortest-path tree** from A.

```figure The same seven villages, twice. Left: the cheapest cable network (total 30). Right: the fastest routes from A, with each village's distance in violet. They share four roads but not all: E is reached directly from A (9) rather than through B (7 + 4 = 11), and F through D (18) rather than through C.
<svg viewBox="0 0 560 305" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The same weighted graph twice: on the left its minimum spanning tree of weight 30, on the right the shortest-path tree from A with each vertex's distance, which uses different edges">
<rect width="560" height="305" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<text x="148" y="22" fill="#15803d" font-weight="bold">minimum spanning tree</text>
<line x1="44.5" y1="133.4" x2="90.5" y2="76.6" stroke="#15803d" stroke-width="4"/>
<text x="76.0373" y="115.937" font-weight="bold">7</text>
<line x1="40.0" y1="159.1" x2="60.0" y2="215.9" stroke="#15803d" stroke-width="4"/>
<text x="39.6271" y="195.161" font-weight="bold">6</text>
<line x1="49.7" y1="147.9" x2="145.3" y2="167.1" stroke="#b8bfd6" stroke-width="1.5"/>
<text x="95.3427" y="172.286" fill="#64748b">9</text>
<line x1="114.5" y1="69.0" x2="165.5" y2="83.0" stroke="#b8bfd6" stroke-width="1.5"/>
<text x="137.083" y="90.6063" fill="#64748b">5</text>
<line x1="107.4" y1="78.0" x2="152.6" y2="157.0" stroke="#15803d" stroke-width="4"/>
<text x="120.449" y="126.958" font-weight="bold">4</text>
<line x1="163.5" y1="155.4" x2="176.5" y2="101.6" stroke="#15803d" stroke-width="4"/>
<text x="180.694" y="135.077" font-weight="bold">2</text>
<line x1="194.5" y1="83.0" x2="245.5" y2="69.0" stroke="#15803d" stroke-width="4"/>
<text x="222.917" y="90.6063" font-weight="bold">8</text>
<line x1="260.0" y1="80.0" x2="260.0" y2="175.0" stroke="#15803d" stroke-width="4"/>
<text x="249" y="131.5" font-weight="bold">3</text>
<line x1="174.7" y1="172.9" x2="245.3" y2="187.1" stroke="#b8bfd6" stroke-width="1.5"/>
<text x="210" y="172" fill="#64748b">11</text>
<line x1="77.7" y1="222.0" x2="147.3" y2="178.0" stroke="#b8bfd6" stroke-width="1.5"/>
<text x="120.5" y="210" fill="#64748b">14</text>
<line x1="79.7" y1="227.0" x2="245.3" y2="193.0" stroke="#b8bfd6" stroke-width="1.5"/>
<text x="162.5" y="224" fill="#64748b">12</text>
<line x1="249.7" y1="75.9" x2="170.3" y2="159.1" stroke="#b8bfd6" stroke-width="1.5"/>
<text x="218" y="111.5" fill="#64748b">15</text>
<circle cx="35" cy="145" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="35" y="150" font-weight="bold">A</text>
<circle cx="100" cy="65" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="100" y="70" font-weight="bold">B</text>
<circle cx="180" cy="87" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="180" y="92" font-weight="bold">G</text>
<circle cx="260" cy="65" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="260" y="70" font-weight="bold">C</text>
<circle cx="65" cy="230" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="65" y="235" font-weight="bold">D</text>
<circle cx="160" cy="170" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="160" y="175" font-weight="bold">E</text>
<circle cx="260" cy="190" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="260" y="195" font-weight="bold">F</text>
<text x="148" y="292" fill="#15803d">total weight 30</text>
<text x="428" y="22" fill="#7c3aed" font-weight="bold">shortest paths from A</text>
<line x1="324.5" y1="133.4" x2="370.5" y2="76.6" stroke="#7c3aed" stroke-width="4"/>
<text x="356.037" y="115.937" font-weight="bold">7</text>
<line x1="320.0" y1="159.1" x2="340.0" y2="215.9" stroke="#7c3aed" stroke-width="4"/>
<text x="319.627" y="195.161" font-weight="bold">6</text>
<line x1="329.7" y1="147.9" x2="425.3" y2="167.1" stroke="#7c3aed" stroke-width="4"/>
<text x="375.343" y="172.286" font-weight="bold">9</text>
<line x1="394.5" y1="69.0" x2="445.5" y2="83.0" stroke="#b8bfd6" stroke-width="1.5"/>
<text x="417.083" y="90.6063" fill="#64748b">5</text>
<line x1="387.4" y1="78.0" x2="432.6" y2="157.0" stroke="#b8bfd6" stroke-width="1.5"/>
<text x="400.449" y="126.958" fill="#64748b">4</text>
<line x1="443.5" y1="155.4" x2="456.5" y2="101.6" stroke="#7c3aed" stroke-width="4"/>
<text x="460.694" y="135.077" font-weight="bold">2</text>
<line x1="474.5" y1="83.0" x2="525.5" y2="69.0" stroke="#7c3aed" stroke-width="4"/>
<text x="502.917" y="90.6063" font-weight="bold">8</text>
<line x1="540.0" y1="80.0" x2="540.0" y2="175.0" stroke="#b8bfd6" stroke-width="1.5"/>
<text x="529" y="131.5" fill="#64748b">3</text>
<line x1="454.7" y1="172.9" x2="525.3" y2="187.1" stroke="#b8bfd6" stroke-width="1.5"/>
<text x="490" y="172" fill="#64748b">11</text>
<line x1="357.7" y1="222.0" x2="427.3" y2="178.0" stroke="#b8bfd6" stroke-width="1.5"/>
<text x="400.5" y="210" fill="#64748b">14</text>
<line x1="359.7" y1="227.0" x2="525.3" y2="193.0" stroke="#7c3aed" stroke-width="4"/>
<text x="442.5" y="224" font-weight="bold">12</text>
<line x1="529.7" y1="75.9" x2="450.3" y2="159.1" stroke="#b8bfd6" stroke-width="1.5"/>
<text x="498" y="111.5" fill="#64748b">15</text>
<circle cx="315" cy="145" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="315" y="150" font-weight="bold">A</text>
<circle cx="380" cy="65" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="380" y="70" font-weight="bold">B</text>
<text x="380" y="45" fill="#7c3aed" font-weight="bold">7</text>
<circle cx="460" cy="87" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="460" y="92" font-weight="bold">G</text>
<text x="460" y="68" fill="#7c3aed" font-weight="bold">11</text>
<circle cx="540" cy="65" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="540" y="70" font-weight="bold">C</text>
<text x="540" y="45" fill="#7c3aed" font-weight="bold">19</text>
<circle cx="345" cy="230" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="345" y="235" font-weight="bold">D</text>
<text x="345" y="266" fill="#7c3aed" font-weight="bold">6</text>
<circle cx="440" cy="170" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="440" y="175" font-weight="bold">E</text>
<text x="466" y="164" fill="#7c3aed" font-weight="bold">9</text>
<circle cx="540" cy="190" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="540" y="195" font-weight="bold">F</text>
<text x="540" y="226" fill="#7c3aed" font-weight="bold">18</text>
<text x="428" y="292" fill="#7c3aed">tree weight 2+6+7+8+9+12 = 44</text>
</g></svg>
```

Both answers are trees with $V - 1 = 6$ edges, and beginners often think they must be the same. They aren't, and exams love the difference. This lesson builds both. The searches underneath, breadth-first and depth-first, are in [graph traversals](/lessons/graph-traversals); spanning trees as objects (how many a graph has, Cayley's $n^{n-2}$) are in [graph theory](/lessons/graph-theory).

## Why the greedy MST algorithms work: cuts and cycles

Throughout, the graph is connected and undirected, with weights on the edges. Two simple facts justify every MST algorithm.

A **cut** splits the vertices into two non-empty groups $S$ and $V \setminus S$. An edge **crosses** the cut if its ends are on different sides.

> **Cut property.** For any cut, a lightest edge crossing it belongs to some MST. If it is the only lightest crossing edge, it belongs to every MST.

Proof by exchange. Let $e = (u, v)$ be the lightest crossing edge and $T$ an MST without it. $T$ connects $u$ to $v$ by some path, and since $u$ and $v$ are on opposite sides, that path crosses the cut at some edge $f$. Swap: $T - f + e$ is still connected with $V - 1$ edges, so it is a spanning tree, and its weight is $w(T) - w(f) + w(e) \le w(T)$. So it is also an MST, and it contains $e$. If $e$ is strictly lightest, the swap would make $T$ strictly lighter, which is impossible, so every MST contains $e$.

> **Cycle property.** For any cycle, a heaviest edge on it that is strictly heavier than the others is in no MST.

If it were in an MST, deleting it splits the tree into two parts; the rest of the cycle crosses between those parts somewhere, and swapping that lighter edge in would give a lighter tree.

```figure A cut: S = {A, B, D} on the shaded side. Five edges cross it (blue). The lightest, B–E with weight 4, must be in every MST, and it is: look back at the left half of the first figure.
<svg viewBox="0 0 560 275" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The example graph cut into S equals A, B, D (shaded) and the rest; the five crossing edges are blue and the lightest, B to E of weight 4, is highlighted">
<rect width="560" height="275" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<path d="M140,38 Q185,50 172,85 L128,178 Q150,255 100,262 Q60,266 60,232 L30,160 Q25,110 80,80 Q110,40 140,38 Z" fill="#fdf3dc" stroke="#b7791f" stroke-width="1.5" stroke-dasharray="6 4"/>
<line x1="71.9" y1="139.5" x2="131.8" y2="80.5" stroke="#b8bfd6" stroke-width="1.5"/>
<text x="109.593" y="121.838" fill="#64748b">7</text>
<line x1="67.3" y1="163.7" x2="92.7" y2="221.3" stroke="#b8bfd6" stroke-width="1.5"/>
<text x="69.9359" y="200.94" fill="#64748b">6</text>
<line x1="76.1" y1="152.4" x2="202.7" y2="172.6" stroke="#2a3bd1" stroke-width="2.2"/>
<text x="137.637" y="177.362" fill="#2a3bd1" font-weight="bold">9</text>
<line x1="157.1" y1="73.2" x2="227.9" y2="88.8" stroke="#2a3bd1" stroke-width="2.2"/>
<text x="190.137" y="95.7431" fill="#2a3bd1" font-weight="bold">5</text>
<line x1="151.2" y1="82.2" x2="208.8" y2="162.8" stroke="#e8553a" stroke-width="4"/>
<text x="171.049" y="132.894" fill="#e8553a" font-weight="bold">4</text>
<line x1="221.8" y1="160.6" x2="238.2" y2="106.4" stroke="#b8bfd6" stroke-width="1.5"/>
<text x="240.533" y="140.672" fill="#64748b">2</text>
<line x1="257.1" y1="88.8" x2="327.9" y2="73.2" stroke="#b8bfd6" stroke-width="1.5"/>
<text x="294.863" y="95.7431" fill="#64748b">8</text>
<line x1="342.5" y1="85.0" x2="342.5" y2="180.0" stroke="#b8bfd6" stroke-width="1.5"/>
<text x="331.5" y="136.5" fill="#64748b">3</text>
<line x1="232.3" y1="177.4" x2="327.7" y2="192.6" stroke="#b8bfd6" stroke-width="1.5"/>
<text x="280" y="177" fill="#64748b">11</text>
<line x1="112.1" y1="228.2" x2="204.1" y2="181.8" stroke="#2a3bd1" stroke-width="2.2"/>
<text x="168.125" y="217" fill="#2a3bd1" font-weight="bold">14</text>
<line x1="113.6" y1="232.6" x2="327.7" y2="197.4" stroke="#2a3bd1" stroke-width="2.2"/>
<text x="220.625" y="231" fill="#2a3bd1" font-weight="bold">12</text>
<line x1="331.0" y1="79.6" x2="229.0" y2="165.4" stroke="#b8bfd6" stroke-width="1.5"/>
<text x="290" y="116.5" fill="#64748b">15</text>
<circle cx="61.25" cy="150" r="15" fill="#fdf3dc" stroke="#2a3bd1" stroke-width="2"/><text x="61.25" y="155" font-weight="bold">A</text>
<circle cx="142.5" cy="70" r="15" fill="#fdf3dc" stroke="#2a3bd1" stroke-width="2"/><text x="142.5" y="75" font-weight="bold">B</text>
<circle cx="242.5" cy="92" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="242.5" y="97" font-weight="bold">G</text>
<circle cx="342.5" cy="70" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="342.5" y="75" font-weight="bold">C</text>
<circle cx="98.75" cy="235" r="15" fill="#fdf3dc" stroke="#2a3bd1" stroke-width="2"/><text x="98.75" y="240" font-weight="bold">D</text>
<circle cx="217.5" cy="175" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="217.5" y="180" font-weight="bold">E</text>
<circle cx="342.5" cy="195" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="342.5" y="200" font-weight="bold">F</text>
<text x="400" y="70" text-anchor="start" fill="#b7791f" font-weight="bold">S = {A, B, D}</text>
<text x="400" y="98" text-anchor="start">edges crossing the cut:</text>
<text x="400" y="120" text-anchor="start" fill="#2a3bd1" font-weight="bold">4, 5, 9, 12, 14</text>
<text x="400" y="152" text-anchor="start" fill="#e8553a" font-weight="bold">the lightest, B–E (4),</text>
<text x="400" y="174" text-anchor="start" fill="#e8553a" font-weight="bold">is in every MST</text>
<text x="400" y="212" text-anchor="start" fill="#64748b">any cut works:</text>
<text x="400" y="232" text-anchor="start" fill="#64748b">Kruskal and Prim just</text>
<text x="400" y="252" text-anchor="start" fill="#64748b">pick cuts cleverly</text>
</g></svg>
```

Two consequences:

- If all edge weights are **distinct**, the MST is **unique**. (The converse fails: a graph with repeated weights can still have only one MST.)
- Any algorithm that only ever adds a lightest edge across some cut separating the tree built so far is correct. Kruskal and Prim are two ways of choosing the cut.

## Kruskal's algorithm

> Sort all edges by weight. Go through them in order, adding an edge if it joins two different trees of the forest built so far, and skipping it if it would close a cycle.

Why it's right: when Kruskal adds $(u, v)$, take the cut between $u$'s current tree and everything else. No lighter edge crosses it (any lighter edge was already considered and either added, making it internal, or skipped because both ends were in one tree). So $(u, v)$ is a lightest crossing edge.

To test "same tree?" quickly, keep a **union–find** (disjoint-set) structure: `find(x)` returns the representative of $x$'s tree, `union` joins two trees. With union by rank and path compression each operation is almost constant (the inverse Ackermann function, below 5 for any real input). Sorting dominates: **$O(E \log E) = O(E \log V)$**.

```python
import heapq

edges = [("A", "B", 7), ("A", "D", 6), ("A", "E", 9), ("B", "G", 5), ("B", "E", 4),
         ("E", "G", 2), ("G", "C", 8), ("C", "F", 3), ("E", "F", 11), ("D", "E", 14),
         ("D", "F", 12), ("C", "E", 15)]
vertices = sorted({x for e in edges for x in e[:2]})

def kruskal():
    parent = {v: v for v in vertices}
    def find(x):                                  # root of x's tree, with path halving
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    tree = []
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        ru, rv = find(u), find(v)
        if ru == rv:
            print(f"skip {u}{v} {w}")           # would close a cycle
        else:
            parent[ru] = rv                       # join the two trees
            tree.append((u, v, w))
            print(f"take {u}{v} {w}")
        if len(tree) == len(vertices) - 1:
            break
    return tree

def prim(start):
    adj = {v: [] for v in vertices}
    for u, v, w in edges:
        adj[u].append((w, v)); adj[v].append((w, u))
    seen, tree = {start}, []
    heap = [(w, start, v) for w, v in adj[start]]
    heapq.heapify(heap)
    while heap:
        w, u, v = heapq.heappop(heap)             # lightest edge leaving the tree
        if v in seen:
            continue
        seen.add(v)
        tree.append(f"{u}{v} {w}")
        for w2, x in adj[v]:
            if x not in seen:
                heapq.heappush(heap, (w2, v, x))
    return tree

t = kruskal()
print("Kruskal weight", sum(w for _, _, w in t))
print("Prim from A:", ", ".join(prim("A")))
```

```text
take EG 2
take CF 3
take BE 4
skip BG 5
take AD 6
take AB 7
take GC 8
Kruskal weight 30
Prim from A: AD 6, AB 7, BE 4, EG 2, GC 8, CF 3
```

### Worked example 1: Kruskal by hand

1. Sorted weights: 2 (EG), 3 (CF), 4 (BE), 5 (BG), 6 (AD), 7 (AB), 8 (GC), 9 (AE), 11, 12, 14, 15.
2. Take EG, CF, BE: the forest is $\{B, E, G\}$, $\{C, F\}$, and A and D alone.
3. **BG (5) is skipped**: B and G are already joined through E. (It is the heaviest edge of the triangle B, E, G, so the cycle property rules it out too.)
4. Take AD (6), then AB (7), which merges $\{A, D\}$ with $\{B, E, G\}$, then GC (8), which brings in $\{C, F\}$. Six edges: stop.
5. MST weight $2 + 3 + 4 + 6 + 7 + 8 = $ **30**. The remaining edges are never needed.

## Prim's algorithm

> Start from any vertex. Repeatedly add the lightest edge with exactly one end in the tree, until the tree spans everything.

This is the cut property with the cut (tree, rest) at every step. Store, for each vertex outside the tree, the lightest edge joining it to the tree, in a priority queue keyed by that weight.

| Implementation | Time | Best for |
|---|---|---|
| adjacency matrix, scan an array for the minimum | $O(V^2)$ | dense graphs |
| adjacency lists, binary heap | $O(E \log V)$ | sparse graphs |
| Fibonacci heap | $O(E + V \log V)$ | theory |

### Worked example 2: Prim from A

1. Tree $\{A\}$. Edges out: AB 7, AD 6, AE 9. Take **AD (6)**.
2. Tree $\{A, D\}$. Candidates: AB 7, AE 9, DE 14, DF 12. Take **AB (7)**.
3. Tree $\{A, B, D\}$. Candidates now include BE 4 and BG 5. Take **BE (4)**. (This is exactly the cut in the second figure.)
4. Take **EG (2)**, then the lightest edge out of $\{A, B, D, E, G\}$ is **GC (8)** (BG 5 now joins two tree vertices and is useless), then **CF (3)**.
5. The same six edges as Kruskal, in a different order: **AD, AB, BE, EG, GC, CF**, weight 30. With distinct weights there is only one MST, so every correct algorithm must find it.

Notice that Prim's order of adding edges is not sorted (7 before 4 before 2), while Kruskal's is. Questions that ask "which sequence of edges could Prim add?" test exactly this: each new edge must be the lightest one leaving the current tree, not the lightest overall.

### Facts about MSTs that exams test

- Adding the same constant to every weight, or applying any increasing function (squaring positive weights, say), **does not change the MST**: every spanning tree has $V - 1$ edges, and only the order of weights matters to Kruskal.
- MST algorithms work with **negative weights** too.
- The MST minimises the largest edge as well: it is a **minimum bottleneck spanning tree**, and the path between two vertices in the MST has the smallest possible maximum edge of any path between them.
- With repeated weights there can be several MSTs, all with the same total weight. The **multiset** of weights is the same in every MST.
- A graph's lightest edge (if unique) is in every MST; its unique heaviest edge is in no MST unless it is a bridge.

## Shortest paths from one source

Now the ambulance. The graph may be directed, and the length of a path is the sum of its weights. Let $\delta(s, v)$ be the true shortest distance and $d[v]$ our current estimate, starting at $d[s] = 0$ and $\infty$ elsewhere. Every algorithm below is built from one move, **relaxation**:

$$\text{relax}(u, v):\quad \text{if } d[u] + w(u, v) < d[v] \text{ then } d[v] \leftarrow d[u] + w(u, v),\ \text{parent}[v] \leftarrow u.$$

Relaxing never makes an estimate wrong in the dangerous direction ($d[v] \ge \delta(s, v)$ always), and once $d[u]$ is exact, relaxing $(u, v)$ along the last edge of a shortest path makes $d[v]$ exact. The algorithms differ only in the order of relaxations.

Shortest paths have **optimal substructure**: any part of a shortest path is a shortest path. If the graph has **no negative cycle** reachable from $s$, shortest paths are simple, so they have at most $V - 1$ edges. If there is one, going round it again and again makes paths arbitrarily short, and "shortest" has no meaning.

With all weights equal, BFS is already the answer, in $O(V + E)$.

## Dijkstra's algorithm

> For non-negative weights: repeatedly take the vertex with the smallest estimate that isn't final yet, declare it final, and relax all its outgoing edges.

It is Prim's algorithm with a different key: Prim keys a vertex by the weight of one edge to the tree, Dijkstra by the length of the whole path from $s$.

**Why it is right.** Suppose $u$ is the next vertex taken but $d[u] > \delta(s, u)$. Follow a true shortest path from $s$ to $u$; let $y$ be its first vertex that isn't final, and $x$ the vertex before it, which is final. When $x$ became final, edge $(x, y)$ was relaxed, so $d[y] = \delta(s, y)$. Because weights are non-negative, $\delta(s, y) \le \delta(s, u) < d[u]$. So $d[y] < d[u]$, and the algorithm would have taken $y$ before $u$. Contradiction. The step "$\delta(s, y) \le \delta(s, u)$" is exactly where **non-negative weights** are used.

```c
#include <stdio.h>

#define INF 1000000

/* Dijkstra with an array, O(V^2): w[u][v] = 0 means no edge */
void dijkstra(int n, int w[][8], int s, const char *name) {
    int d[8], done[8] = {0};
    for (int v = 0; v < n; v++) d[v] = INF;
    d[s] = 0;
    printf("order:");
    for (int round = 0; round < n; round++) {
        int u = -1;
        for (int v = 0; v < n; v++)               /* closest vertex not yet final */
            if (!done[v] && (u < 0 || d[v] < d[u])) u = v;
        if (d[u] == INF) break;
        done[u] = 1;                              /* d[u] is now final */
        printf(" %c=%d", name[u], d[u]);
        for (int v = 0; v < n; v++)               /* relax every edge out of u */
            if (w[u][v] && !done[v] && d[u] + w[u][v] < d[v])
                d[v] = d[u] + w[u][v];
    }
    printf("\n");
}

int main(void) {
    /* undirected example graph, vertices A B C D E F G */
    int g[8][8] = {0};
    int e[][3] = {{0,1,7},{0,3,6},{0,4,9},{1,6,5},{1,4,4},{4,6,2},
                  {6,2,8},{2,5,3},{4,5,11},{3,4,14},{3,5,12},{2,4,15}};
    for (int i = 0; i < 12; i++) {
        g[e[i][0]][e[i][1]] = e[i][2];
        g[e[i][1]][e[i][0]] = e[i][2];
    }
    dijkstra(7, g, 0, "ABCDEFG");

    /* directed graph with one negative edge, vertices S A B C */
    int h[8][8] = {0};
    h[0][1] = 3; h[0][2] = 4; h[2][1] = -2; h[1][3] = 1;
    dijkstra(4, h, 0, "SABC");
    return 0;
}
```

Output: `order: A=0 D=6 B=7 E=9 G=11 F=18 C=19` and then `order: S=0 A=3 B=4 C=4`. The second line is wrong, as the next section explains.

### Worked example 3: the Dijkstra table

Estimates after each vertex is made final (brackets mark final values):

| Made final | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| A | [0] | 7 | ∞ | 6 | 9 | ∞ | ∞ |
| D | [0] | 7 | ∞ | [6] | 9 | 18 | ∞ |
| B | [0] | [7] | ∞ | [6] | 9 | 18 | 12 |
| E | [0] | [7] | 24 | [6] | [9] | 18 | 11 |
| G | [0] | [7] | 19 | [6] | [9] | 18 | [11] |
| F | [0] | [7] | 19 | [6] | [9] | [18] | [11] |
| C | [0] | [7] | [19] | [6] | [9] | [18] | [11] |

Read the hard steps. When D is final, F gets $6 + 12 = 18$ and E is offered $6 + 14 = 20$, worse than 9. When B is final, E is offered $7 + 4 = 11$, still worse than the direct 9, which is why the MST edge BE is *not* on the shortest path to E. When E is final, G drops from 12 to $9 + 2 = 11$, and C gets a first estimate of $9 + 15 = 24$, later improved to $11 + 8 = 19$ through G.

**Cost.** Each vertex is extracted once and each edge relaxed once. With a binary heap that is $O((V + E)\log V)$; with an array, as in the program, $O(V^2)$, which is better for dense graphs; with a Fibonacci heap $O(E + V\log V)$.

### Where Dijkstra breaks

```figure One negative edge is enough. Dijkstra makes A final at distance 3, then finds the cheaper route S → B → A of length 4 − 2 = 2 too late; C inherits the wrong value.
<svg viewBox="0 0 560 268" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Directed graph S to A weight 3, S to B weight 4, B to A weight minus 2, A to C weight 1, with a table showing Dijkstra's wrong distances 3 and 4 for A and C against the true 2 and 3">
<rect width="560" height="268" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<defs><marker id="an" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1b2160"/></marker></defs>
<defs><marker id="ac" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#e8553a"/></marker></defs>
<line x1="66.3" y1="112.4" x2="181.9" y2="58.5" stroke="#1b2160" stroke-width="2.2" marker-end="url(#an)"/>
<text x="113" y="77" font-weight="bold">3</text>
<line x1="66.3" y1="127.6" x2="181.9" y2="181.5" stroke="#1b2160" stroke-width="2.2" marker-end="url(#an)"/>
<text x="113" y="173" font-weight="bold">4</text>
<line x1="200.0" y1="172.0" x2="200.0" y2="70.0" stroke="#e8553a" stroke-width="3" marker-end="url(#ac)"/>
<text x="216" y="125" fill="#e8553a" font-weight="bold">−2</text>
<line x1="218.0" y1="50.0" x2="320.0" y2="50.0" stroke="#1b2160" stroke-width="2.2" marker-end="url(#an)"/>
<text x="270" y="40" font-weight="bold">1</text>
<circle cx="50" cy="120" r="18" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="50" y="125" font-size="14" font-weight="bold">S</text>
<circle cx="200" cy="50" r="18" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="200" y="55" font-size="14" font-weight="bold">A</text>
<circle cx="200" cy="190" r="18" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="200" y="195" font-size="14" font-weight="bold">B</text>
<circle cx="340" cy="50" r="18" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="340" y="55" font-size="14" font-weight="bold">C</text>
<text x="435" y="110" font-weight="bold">vertex</text>
<text x="488" y="110" font-weight="bold">Dijkstra</text>
<text x="533" y="110" font-weight="bold">true</text>
<text x="435" y="138" font-weight="bold">A</text>
<text x="488" y="138" fill="#e8553a">3</text>
<text x="533" y="138" fill="#15803d">2</text>
<text x="435" y="166" font-weight="bold">B</text>
<text x="488" y="166">4</text>
<text x="533" y="166" fill="#15803d">4</text>
<text x="435" y="194" font-weight="bold">C</text>
<text x="488" y="194" fill="#e8553a">4</text>
<text x="533" y="194" fill="#15803d">3</text>
<text x="220" y="250">Dijkstra makes A final at 3 before it sees the edge B → A of weight −2</text>
</g></svg>
```

Dijkstra takes S, then A (estimate 3, the smallest) and declares it final, relaxing A → C to give C = 4. Then it takes B (4) and sees B → A with weight −2, offering A the value 2, but A is already final. The true distances are A = 2 and C = 3. Adding a constant to every weight to make them non-negative does **not** fix this: a path with more edges gains more, so the shortest path itself can change.

## Bellman–Ford: negative edges and negative cycles

> Relax every edge, $V - 1$ times over. Then relax every edge once more: if anything still improves, there is a negative cycle reachable from the source.

Why $V - 1$ rounds: a shortest path has at most $V - 1$ edges, and after round $i$, every vertex whose shortest path has at most $i$ edges has its correct distance (by induction, the $i$-th edge of the path gets relaxed in round $i$ at the latest). If round $V$ still improves something, some "shortest path" would need $V$ or more edges, which only a negative cycle allows. Cost **$O(VE)$**. In practice you stop early when a whole round changes nothing.

```python
INF = float("inf")

def bellman_ford(vertices, edges, s):
    d = {v: INF for v in vertices}
    d[s] = 0
    for p in range(1, len(vertices)):           # V - 1 passes
        changed = False
        for u, v, w in edges:
            if d[u] + w < d[v]:
                d[v] = d[u] + w
                changed = True
        print("after pass", p, d)
        if not changed:
            break
    for u, v, w in edges:                        # one more pass: anything still improving?
        if d[u] + w < d[v]:
            return None                          # a negative cycle is reachable from s
    return d

edges = [("A", "C", 1), ("B", "A", -2), ("S", "A", 3), ("S", "B", 4)]
print(bellman_ford("SABC", edges, "S"))

def floyd_warshall(n, edges):
    D = [[0 if i == j else INF for j in range(n + 1)] for i in range(n + 1)]
    for u, v, w in edges:
        D[u][v] = w
    for k in range(1, n + 1):                    # allow k as an intermediate vertex
        for i in range(1, n + 1):
            for j in range(1, n + 1):
                if D[i][k] + D[k][j] < D[i][j]:
                    D[i][j] = D[i][k] + D[k][j]
    return D

D = floyd_warshall(4, [(1, 2, 3), (1, 3, 4), (2, 3, -2), (2, 4, 5), (3, 4, 2), (4, 1, 1)])
for i in range(1, 5):
    print(*D[i][1:])
```

```text
after pass 1 {'S': 0, 'A': 3, 'B': 4, 'C': inf}
after pass 2 {'S': 0, 'A': 2, 'B': 4, 'C': 4}
after pass 3 {'S': 0, 'A': 2, 'B': 4, 'C': 3}
{'S': 0, 'A': 2, 'B': 4, 'C': 3}
0 3 1 3
1 0 -2 0
3 6 0 2
1 4 2 0
```

### Worked example 4: why the edge order matters

The edges were deliberately listed in a bad order: (A, C) first, then (B, A), then the edges out of S.

1. Pass 1: A → C and B → A do nothing (A and B are still ∞). S → A sets A = 3, S → B sets B = 4.
2. Pass 2: A → C sets C = 4. B → A improves A to 2. (C was computed from the old A.)
3. Pass 3: A → C improves C to 3. Now all correct, and it took all $V - 1 = 3$ passes, because the shortest path to C, S → B → A → C, has 3 edges and the edges were met in the worst order.
4. Listing the edges in the order S → B, B → A, A → C would have finished in one pass. Bellman–Ford's bound is a worst case.

**Shortest paths in a DAG** need neither Dijkstra's restriction nor Bellman–Ford's cost: relax the edges out of each vertex in **topological order**, one pass, $O(V + E)$, negative weights allowed. Replacing min by max gives **longest** paths in a DAG (critical paths in project planning); in general graphs, longest simple path is NP-hard.

## All pairs: Floyd–Warshall

To get the distance between every pair, you could run Dijkstra from every vertex ($O(VE\log V)$, non-negative weights only). **Floyd–Warshall** is a three-line dynamic program that handles negative edges.

Number the vertices $1..n$. Let $D_k[i][j]$ be the shortest $i \to j$ path whose **intermediate** vertices all lie in $\{1, \dots, k\}$. Either the best such path avoids $k$, or it passes through $k$ once:

$$D_k[i][j] = \min\big(D_{k-1}[i][j],\ D_{k-1}[i][k] + D_{k-1}[k][j]\big),$$

starting from $D_0$ = the weight matrix (0 on the diagonal, ∞ where there is no edge). The loop over $k$ must be the **outermost**. One matrix can be updated in place. Time $\Theta(n^3)$, space $\Theta(n^2)$. A **negative cycle** shows up as a negative entry on the diagonal.

### Worked example 5: four vertices

Edges: 1 → 2 (3), 1 → 3 (4), 2 → 3 (−2), 2 → 4 (5), 3 → 4 (2), 4 → 1 (1). Every cycle has positive length (1, 2, 3, 4, 1 has length 4).

1. $k = 1$: only paths through 1 can improve, and the only edge into 1 is from 4. So $D[4][2] = 1 + 3 = 4$ and $D[4][3] = 1 + 4 = 5$.
2. $k = 2$: through 2. $D[1][3] = \min(4, 3 - 2) = 1$, $D[1][4] = 3 + 5 = 8$, $D[4][3] = \min(5, 4 - 2) = 2$.
3. $k = 3$: through 3. $D[1][4] = \min(8, 1 + 2) = 3$, $D[2][4] = \min(5, -2 + 2) = 0$.
4. $k = 4$: through 4, whose edge to 1 now opens the way back. $D[2][1] = 0 + 1 = 1$, $D[3][1] = 2 + 1 = 3$, $D[3][2] = 2 + 4 = 6$.
5. The final matrix is the one the program prints, rows 1 to 4: (0, 3, 1, 3), (1, 0, −2, 0), (3, 6, 0, 2), (1, 4, 2, 0). The diagonal stays 0, so there is no negative cycle.

### Choosing the algorithm

| Situation | Algorithm | Time |
|---|---|---|
| unweighted, one source | BFS | $O(V + E)$ |
| DAG, any weights, one source | topological order relaxation | $O(V + E)$ |
| non-negative weights, one source | Dijkstra | $O((V + E)\log V)$ heap, $O(V^2)$ array |
| negative edges, one source, or detect negative cycles | Bellman–Ford | $O(VE)$ |
| all pairs, dense or with negative edges | Floyd–Warshall | $\Theta(V^3)$ |
| all pairs, sparse, negative edges | Johnson (reweight with Bellman–Ford, then Dijkstra from each) | $O(VE\log V)$ |

## Shortcuts and traps

- **MST ≠ shortest-path tree.** Check the first figure whenever you're tempted.
- **Adding a constant to every weight** keeps the MST but can change shortest paths (paths with more edges get longer faster). **Multiplying** every weight by a positive constant keeps both.
- **Distinct weights ⇒ unique MST.** To count MSTs with ties, find which edges of equal weight are interchangeable.
- **Kruskal adds edges in sorted order; Prim does not.** A valid Prim sequence always extends one connected tree.
- **Prim and Dijkstra look alike** but use different keys: one edge's weight versus the whole distance from the source.
- **Dijkstra with negative edges** can give wrong answers even with no negative cycle. Bellman–Ford is the fix, or topological order for a DAG.
- **Bellman–Ford rounds**: $V - 1$ in the worst case, but the count depends on the edge order; the $V$-th round is the negative cycle test.
- **Floyd–Warshall loop order**: $k$ outermost. With $i$ or $j$ outermost the algorithm is wrong.
- **Negative cycle in Floyd–Warshall**: some $D[i][i] < 0$ at the end.
- **Complexities to remember**: Kruskal $O(E\log E)$; Prim and Dijkstra $O(E\log V)$ with a binary heap, $O(V^2)$ with a matrix; Bellman–Ford $O(VE)$; Floyd–Warshall $\Theta(V^3)$.

## Test yourself

<details><summary>1. A square ABCD has sides of weight 1 and the diagonal AC of weight 2. How many minimum spanning trees does it have?</summary>

The diagonal is the heaviest edge on both triangles and is never needed. Any 3 of the 4 sides form a spanning tree of weight 3: **4** MSTs.
</details>

<details><summary>2. Every edge weight of a connected graph is increased by 10. Which can change: the MST, the shortest path between two vertices, or both?</summary>

**Only shortest paths.** Every spanning tree has $V - 1$ edges, so all tree weights rise by the same $10(V - 1)$ and the MST stays. A path with $k$ edges rises by $10k$, so a path with fewer edges can become the new shortest one.
</details>

<details><summary>3. For the example graph of this lesson, starting Prim at G, in what order are the MST edges added?</summary>

From G: EG (2); then from $\{E, G\}$ the lightest edge out is BE (4); then from $\{B, E, G\}$, the candidates are AB 7, AE 9, GC 8, EF 11, DE 14, CE 15 (BG 5 joins two tree vertices): AB (7); then AD (6); then GC (8); then CF (3). Order **EG, BE, AB, AD, GC, CF**, weight 30.
</details>

<details><summary>4. Dijkstra runs from S on a directed graph with S to X weight 1, S to Y weight 5, X to Y weight 2, Y to Z weight 1 and X to Z weight 6. In what order are the vertices made final, and what are the distances?</summary>

S (0); X (1), which sets Y = 3 and Z = 7; Y (3), which lowers Z to 4; Z (4). Order **S, X, Y, Z**, distances **0, 1, 3, 4**.
</details>

<details><summary>5. A graph has 1000 vertices and 3000 edges. Which is faster for single-source shortest paths with non-negative weights: Dijkstra with a binary heap or with an array?</summary>

Heap: $(V + E)\log_2 V \approx 4000 \times 10 = 40{,}000$ steps. Array: $V^2 = 10^6$. The **binary heap** wins for this sparse graph. For a dense graph with $E \approx V^2$ the array version wins.
</details>

<details><summary>6. How can you tell from the output of Floyd–Warshall that the graph has a negative cycle?</summary>

Some diagonal entry $D[i][i]$ is **negative**: vertex $i$ lies on a cycle of negative length, so going round it gives a "path" from $i$ to itself shorter than 0.
</details>

<details><summary>7. Why can Bellman–Ford stop after V − 1 rounds when there is no negative cycle?</summary>

With no negative cycle, some shortest path to each vertex is **simple**, so it has at most $V - 1$ edges. Round $i$ fixes every vertex whose shortest path has at most $i$ edges, so after $V - 1$ rounds every distance is correct.
</details>

<details><summary>8. In a connected graph with distinct weights, the heaviest edge e lies on a cycle. Can e be in the MST?</summary>

**No.** By the cycle property, the strictly heaviest edge on a cycle is in no MST: removing it from any spanning tree that contains it and adding the lighter cycle edge that reconnects the two parts gives a lighter tree.
</details>
