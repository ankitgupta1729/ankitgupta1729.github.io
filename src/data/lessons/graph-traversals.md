---
slug: graph-traversals
title: Graph traversals: BFS, DFS, topological order and components
subject: Programming and data structures
unit: Programming and data structures
exams: gate, tifr, iiith
level: Beginner to exam level
summary: Store a graph as a matrix or as lists, explore it breadth-first and depth-first, read discovery and finish times, classify edges, and use one traversal to find shortest unweighted paths, topological orders, connected and strongly connected components, bridges and articulation points.
refs:
  - MIT OpenCourseWare 6.006: Introduction to Algorithms | https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/
  - NPTEL: Design and Analysis of Algorithms (IIT Madras) | https://nptel.ac.in/courses/106106131
  - Wikipedia: Depth-first search | https://en.wikipedia.org/wiki/Depth-first_search
  - Wikipedia: Breadth-first search | https://en.wikipedia.org/wiki/Breadth-first_search
  - Wikipedia: Bridge (graph theory) | https://en.wikipedia.org/wiki/Bridge_(graph_theory)
sims:
  - pathfinding | Shortest paths in 3D
---

## Two ways to search a cave

A school group is lost in a cave of tunnels and chambers, and there are two ways to look for the exit.

The **cautious way**: everyone stays together. First check every chamber one tunnel away from the entrance, then every chamber two tunnels away, then three. The group spreads like a ripple, and the first time it reaches the exit, it has found the route with the fewest tunnels.

The **explorer's way**: one person ties a thread at the entrance and walks. At each chamber they take a tunnel they haven't tried; when every tunnel from a chamber leads somewhere already visited, they follow the thread back one chamber and try again from there. They go deep fast, and the thread is always a path back to the start.

The first is **breadth-first search** (BFS), and its memory is a **queue**: chambers wait their turn in the order they were found. The second is **depth-first search** (DFS), and its memory is a **stack**: the thread, or in code the chain of recursive calls. Almost every graph question in GATE and TIFR that isn't about weights is one of these two searches plus a small extra idea. Weighted shortest paths and spanning trees build on them in [MST and shortest paths](/lessons/mst-and-shortest-paths); the vocabulary of graphs (degree, paths, connectivity, trees, bipartite graphs) is in [graph theory](/lessons/graph-theory).

## Storing a graph

A graph has $V$ vertices and $E$ edges. There are two standard ways to keep it in memory.

- **Adjacency matrix**: a $V \times V$ array with $A[u][v] = 1$ if there is an edge from $u$ to $v$ (or the weight, for a weighted graph). An undirected graph gives a symmetric matrix.
- **Adjacency lists**: for each vertex, a list of its neighbours (an array of linked lists, or of dynamic arrays). An undirected edge appears in two lists, so the lists hold $2E$ entries in all; a directed graph's lists hold $E$.

| | Matrix | Lists |
|---|---|---|
| space | $\Theta(V^2)$ | $\Theta(V + E)$ |
| is $(u, v)$ an edge? | $O(1)$ | $O(\deg u)$ |
| list the neighbours of $u$ | $\Theta(V)$ | $\Theta(\deg u)$ |
| BFS or DFS of the whole graph | $\Theta(V^2)$ | $\Theta(V + E)$ |
| add an edge | $O(1)$ | $O(1)$ |
| good for | dense graphs, $E$ close to $V^2$ | sparse graphs, most real ones |

Example: a road network with 1000 junctions and 5000 two-way roads. The matrix has $10^6$ cells, almost all zero. The lists have $1000$ heads and $2 \times 5000 = 10{,}000$ entries. Most graphs met in practice have $E$ far below $V^2$, which is why algorithms are stated for adjacency lists unless the question says otherwise.

Two more facts that turn up in questions. Squaring the adjacency matrix counts walks: $(A^k)[u][v]$ is the number of walks of length $k$ from $u$ to $v$. And the sum of all degrees is $2E$ (the handshaking lemma), so the total length of the adjacency lists is $2E$ for an undirected graph.

## Breadth-first search

BFS from a source $s$ visits vertices in order of their distance from $s$, counted in edges.

1. Mark $s$ as seen with distance 0 and put it in a queue.
2. Take the vertex $u$ at the front of the queue. For each neighbour $v$ not yet seen, mark it seen, set $\text{dist}[v] = \text{dist}[u] + 1$ and $\text{parent}[v] = u$, and add it to the back.
3. Repeat until the queue is empty.

The order matters at one place: a vertex is marked **when it enters the queue**, not when it leaves. Mark it late and the same vertex can be queued many times.

Each vertex enters the queue once and each adjacency list is scanned once, so BFS takes $\Theta(V + E)$ with lists and $\Theta(V^2)$ with a matrix.

```python
from collections import deque

edges = [(1, 2), (1, 3), (2, 3), (3, 4), (4, 5), (4, 6), (5, 6),
         (6, 7), (7, 8), (7, 9), (8, 9)]
adj = {v: [] for v in range(1, 10)}
for u, v in edges:
    adj[u].append(v)
    adj[v].append(u)

def bfs(s):
    dist, parent = {s: 0}, {s: None}
    q = deque([s])
    while q:
        u = q.popleft()
        for v in adj[u]:
            if v not in dist:              # first time seen: shortest distance
                dist[v] = dist[u] + 1
                parent[v] = u
                q.append(v)
    return dist, parent

dist, parent = bfs(1)
print("dist", dist)
odd = [(u, v) for u, v in edges if dist[u] == dist[v]]
print("same-level edges", odd)              # each one closes an odd cycle
```

It prints `dist {1: 0, 2: 1, 3: 1, 4: 2, 5: 3, 6: 3, 7: 4, 8: 5, 9: 5}` and `same-level edges [(2, 3), (5, 6), (8, 9)]`.

```figure The graph from the code, laid out by BFS level from vertex 1. The parent pointers form the BFS tree (solid). In an undirected graph every other edge joins two vertices on the same level or on neighbouring levels; here all three join the same level, and each closes a triangle.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Undirected graph on vertices 1 to 9 laid out by BFS level from vertex 1, with tree edges solid and the three same-level edges dashed">
<rect width="560" height="250" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<text x="45" y="30" fill="#64748b">level 0</text>
<text x="139" y="30" fill="#64748b">level 1</text>
<text x="233" y="30" fill="#64748b">level 2</text>
<text x="327" y="30" fill="#64748b">level 3</text>
<text x="421" y="30" fill="#64748b">level 4</text>
<text x="515" y="30" fill="#64748b">level 5</text>
<line x1="60.6" y1="118.3" x2="123.4" y2="91.7" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="60.6" y1="131.7" x2="123.4" y2="158.3" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="139.0" y1="102.0" x2="139.0" y2="148.0" stroke="#e8553a" stroke-width="2" stroke-dasharray="5 4"/>
<line x1="154.6" y1="158.3" x2="217.4" y2="131.7" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="248.6" y1="118.3" x2="311.4" y2="91.7" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="248.6" y1="131.7" x2="311.4" y2="158.3" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="327.0" y1="102.0" x2="327.0" y2="148.0" stroke="#e8553a" stroke-width="2" stroke-dasharray="5 4"/>
<line x1="342.6" y1="158.3" x2="405.4" y2="131.7" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="436.6" y1="118.3" x2="499.4" y2="91.7" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="436.6" y1="131.7" x2="499.4" y2="158.3" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="515.0" y1="102.0" x2="515.0" y2="148.0" stroke="#e8553a" stroke-width="2" stroke-dasharray="5 4"/>
<circle cx="45" cy="125" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="45" y="130" font-size="14" font-weight="bold">1</text>
<circle cx="139" cy="85" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="139" y="90" font-size="14" font-weight="bold">2</text>
<circle cx="139" cy="165" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="139" y="170" font-size="14" font-weight="bold">3</text>
<circle cx="233" cy="125" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="233" y="130" font-size="14" font-weight="bold">4</text>
<circle cx="327" cy="85" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="327" y="90" font-size="14" font-weight="bold">5</text>
<circle cx="327" cy="165" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="327" y="170" font-size="14" font-weight="bold">6</text>
<circle cx="421" cy="125" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="421" y="130" font-size="14" font-weight="bold">7</text>
<circle cx="515" cy="85" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="515" y="90" font-size="14" font-weight="bold">8</text>
<circle cx="515" cy="165" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="515" y="170" font-size="14" font-weight="bold">9</text>
<line x1="40.0" y1="232.0" x2="70.0" y2="232.0" stroke="#2a3bd1" stroke-width="2.5"/>
<text x="78" y="237" text-anchor="start">BFS tree edge</text>
<line x1="220.0" y1="232.0" x2="250.0" y2="232.0" stroke="#e8553a" stroke-width="2" stroke-dasharray="5 4"/>
<text x="258" y="237" text-anchor="start">other edge (same level here, so an odd cycle)</text>
</g></svg>
```

### What BFS guarantees

- **Shortest paths in an unweighted graph.** $\text{dist}[v]$ is the fewest edges on any path from $s$ to $v$, and following parent pointers back from $v$ gives such a path. The reason: the queue always holds vertices of at most two consecutive distances, $k$ then $k+1$, so vertices leave in order of distance, and a vertex is first reached by a shortest route. This is false as soon as edges have different weights; then you need Dijkstra's algorithm.
- **Non-tree edges in an undirected graph join the same level or adjacent levels**, never levels two apart (otherwise the far vertex would have been found earlier).
- **Bipartite test.** Colour vertices by the parity of their level. The graph is bipartite exactly when no edge joins two vertices on the same level; a same-level edge, together with the two tree paths up to their common ancestor, makes an odd cycle. The graph above has three such edges, so it is not bipartite.
- In a directed graph, BFS has no forward edges, and a non-tree edge $(u, v)$ has $\text{dist}[v] \le \text{dist}[u] + 1$.

### Worked example 1: is this a BFS order?

For the graph in the figure, starting at 1, which of these could be a BFS visiting order? (a) 1 3 2 4 6 5 7 9 8, (b) 1 2 3 4 6 7 5 8 9.

1. BFS visits all of level $k$ before any of level $k + 1$. Levels: $\{1\}$, $\{2, 3\}$, $\{4\}$, $\{5, 6\}$, $\{7\}$, $\{8, 9\}$.
2. (a) lists level by level, and within each level any order is possible here because the vertices of a level share one parent. **(a) is valid.**
3. (b) puts 7 (level 4) before 5 (level 3). **(b) is not a BFS order.**
4. A finer rule for harder questions: if $u$ is dequeued before $w$, every vertex first discovered by $u$ comes before every vertex first discovered by $w$.

## Depth-first search

DFS goes as deep as it can, then backs up. Give every vertex a colour: **white** (not yet found), **grey** (found, still being explored, on the recursion stack) and **black** (finished). Keep a clock, and record the time $d[u]$ when $u$ turns grey and $f[u]$ when it turns black.

```text
DFS(u): colour u grey; d[u] = ++time
        for each neighbour v of u:
            if v is white: parent[v] = u; DFS(v)
        colour u black; f[u] = ++time
```

Run it from every vertex that is still white, and the parent pointers form a **DFS forest**. Time is $\Theta(V + E)$ with lists, as for BFS.

### Edge classification

During a DFS of a directed graph, the colour of $v$ at the moment edge $(u, v)$ is examined says what kind of edge it is:

| Colour of $v$ | Kind | Meaning | Times |
|---|---|---|---|
| white | **tree** | $v$ is discovered through this edge | $d[u] < d[v] < f[v] < f[u]$ |
| grey | **back** | $v$ is an ancestor of $u$, still open | $d[v] \le d[u] < f[u] \le f[v]$ |
| black, $d[u] < d[v]$ | **forward** | $v$ is a descendant already finished | $d[u] < d[v] < f[v] < f[u]$ |
| black, $d[u] > d[v]$ | **cross** | $v$ is in a branch already finished | $d[v] < f[v] < d[u] < f[u]$ |

The C program below runs DFS on an eight-vertex directed graph, visiting neighbours in alphabetical order, and labels every edge as it meets it.

```c
#include <stdio.h>

#define N 8
/* adjacency lists of the directed graph, vertices a..h */
const char *adj[N] = {"bcd", "c", "b", "ce", "f", "d", "eh", "g"};
int d[N], f[N], t = 0;
enum { WHITE, GREY, BLACK } colour[N];

void dfs(int u) {
    colour[u] = GREY;
    d[u] = ++t;
    for (const char *p = adj[u]; *p; p++) {
        int v = *p - 'a';
        const char *kind;
        if (colour[v] == WHITE)     kind = "tree";
        else if (colour[v] == GREY) kind = "back";      /* v is an ancestor still open */
        else if (d[u] < d[v])       kind = "forward";   /* v is a finished descendant */
        else                        kind = "cross";     /* v finished in another branch */
        printf("%c->%c %s\n", 'a' + u, 'a' + v, kind);
        if (colour[v] == WHITE) dfs(v);
    }
    colour[u] = BLACK;
    f[u] = ++t;
}

int main(void) {
    for (int u = 0; u < N; u++)
        if (colour[u] == WHITE) dfs(u);
    for (int u = 0; u < N; u++) printf("%c %d/%d  ", 'a' + u, d[u], f[u]);
    printf("\n");
    return 0;
}
```

It prints, one per line, `a->b tree`, `b->c tree`, `c->b back`, `a->c forward`, `a->d tree`, `d->c cross`, `d->e tree`, `e->f tree`, `f->d back`, `g->e cross`, `g->h tree`, `h->g back`, and then the times `a 1/12  b 2/5  c 3/4  d 6/11  e 7/10  f 8/9  g 13/16  h 14/15`.

```figure The same run drawn out: discovery/finish times in gold beside each vertex. a starts the first tree, which ends at time 12; g starts a second tree. Every edge type appears once or more.
<svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Directed graph on a to h with DFS discovery and finish times beside each vertex, and edges coloured as tree, back, forward and cross edges">
<rect width="560" height="330" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<defs><marker id="m_tree" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1b2160"/></marker></defs>
<defs><marker id="m_back" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#e8553a"/></marker></defs>
<defs><marker id="m_forward" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#7c3aed"/></marker></defs>
<defs><marker id="m_cross" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#15803d"/></marker></defs>
<line x1="155.9" y1="71.2" x2="84.8" y2="128.1" stroke="#1b2160" stroke-width="2.2" marker-end="url(#m_tree)"/>
<path d="M75.6,157.1 Q88.0,195.0 75.6,232.9" fill="none" stroke="#1b2160" stroke-width="2.2" marker-end="url(#m_tree)"/>
<path d="M64.4,232.9 Q52.0,195.0 64.4,157.1" fill="none" stroke="#e8553a" stroke-width="2.2" stroke-dasharray="6 4" marker-end="url(#m_back)"/>
<path d="M166.2,77.6 Q146.5,169.0 82.4,236.9" fill="none" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="6 4" marker-end="url(#m_forward)"/>
<line x1="183.4" y1="72.0" x2="255.9" y2="137.3" stroke="#1b2160" stroke-width="2.2" marker-end="url(#m_tree)"/>
<line x1="253.9" y1="158.0" x2="87.0" y2="241.5" stroke="#15803d" stroke-width="2.2" stroke-dasharray="5 4" marker-end="url(#m_cross)"/>
<line x1="288.0" y1="150.0" x2="371.0" y2="150.0" stroke="#1b2160" stroke-width="2.2" marker-end="url(#m_tree)"/>
<line x1="380.7" y1="165.4" x2="339.8" y2="233.7" stroke="#1b2160" stroke-width="2.2" marker-end="url(#m_tree)"/>
<line x1="320.7" y1="234.6" x2="279.8" y2="166.3" stroke="#e8553a" stroke-width="2.2" stroke-dasharray="5 4" marker-end="url(#m_back)"/>
<line x1="476.6" y1="72.0" x2="404.1" y2="137.3" stroke="#15803d" stroke-width="2.2" stroke-dasharray="5 4" marker-end="url(#m_cross)"/>
<path d="M494.0,77.6 Q508.0,140.0 494.0,202.4" fill="none" stroke="#1b2160" stroke-width="2.2" marker-end="url(#m_tree)"/>
<path d="M486.0,202.4 Q472.0,140.0 486.0,77.6" fill="none" stroke="#e8553a" stroke-width="2.2" stroke-dasharray="6 4" marker-end="url(#m_back)"/>
<circle cx="170" cy="60" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="170" y="65" font-size="14" font-weight="bold">a</text>
<text x="170" y="34" fill="#b7791f" font-weight="bold">1/12</text>
<circle cx="70" cy="140" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="70" y="145" font-size="14" font-weight="bold">b</text>
<text x="68" y="114" fill="#b7791f" font-weight="bold">2/5</text>
<circle cx="70" cy="250" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="70" y="255" font-size="14" font-weight="bold">c</text>
<text x="70" y="286" fill="#b7791f" font-weight="bold">3/4</text>
<circle cx="270" cy="150" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="270" y="155" font-size="14" font-weight="bold">d</text>
<text x="294" y="126" fill="#b7791f" font-weight="bold">6/11</text>
<circle cx="390" cy="150" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="390" y="155" font-size="14" font-weight="bold">e</text>
<text x="368" y="126" fill="#b7791f" font-weight="bold">7/10</text>
<circle cx="330" cy="250" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="330" y="255" font-size="14" font-weight="bold">f</text>
<text x="330" y="286" fill="#b7791f" font-weight="bold">8/9</text>
<circle cx="490" cy="60" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="490" y="65" font-size="14" font-weight="bold">g</text>
<text x="490" y="34" fill="#b7791f" font-weight="bold">13/16</text>
<circle cx="490" cy="220" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="490" y="225" font-size="14" font-weight="bold">h</text>
<text x="490" y="256" fill="#b7791f" font-weight="bold">14/15</text>
<line x1="150.0" y1="312.0" x2="178.0" y2="312.0" stroke="#1b2160" stroke-width="2.2"/>
<text x="184" y="317" text-anchor="start" font-weight="bold">tree</text>
<line x1="240.0" y1="312.0" x2="268.0" y2="312.0" stroke="#e8553a" stroke-width="2.2" stroke-dasharray="5 4"/>
<text x="274" y="317" text-anchor="start" fill="#e8553a" font-weight="bold">back</text>
<line x1="330.0" y1="312.0" x2="358.0" y2="312.0" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="5 4"/>
<text x="364" y="317" text-anchor="start" fill="#7c3aed" font-weight="bold">forward</text>
<line x1="420.0" y1="312.0" x2="448.0" y2="312.0" stroke="#15803d" stroke-width="2.2" stroke-dasharray="5 4"/>
<text x="454" y="317" text-anchor="start" fill="#15803d" font-weight="bold">cross</text>
</g></svg>
```

Look at the edge $a \to c$. When $a$ reaches it, $c$ has already been found and finished through $b$, so it is a forward edge. And $d \to c$ is a cross edge because $c$'s whole life (3 to 4) ended before $d$ was born (6).

### The parenthesis theorem

Write "(u" at time $d[u]$ and "u)" at time $f[u]$. The result is always properly nested, like brackets: for any two vertices, their intervals $[d, f]$ are either **disjoint** or **one inside the other**, never partly overlapping. One interval inside another means one vertex is a descendant of the other in the DFS forest.

```figure The intervals from the run above. a's interval contains b, c, d, e and f, its descendants; g's contains h. Intervals of vertices in different branches, like b and d, do not overlap at all.
<svg viewBox="0 0 560 275" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timeline of the DFS: one bar per vertex from discovery to finish time, showing the bars nest like brackets or are disjoint">
<rect width="560" height="275" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<line x1="70" y1="36" x2="70" y2="246" stroke="#d6dbef" stroke-width="1"/>
<text x="70" y="262" fill="#64748b">1</text>
<line x1="100" y1="36" x2="100" y2="246" stroke="#d6dbef" stroke-width="1"/>
<text x="100" y="262" fill="#64748b">2</text>
<line x1="130" y1="36" x2="130" y2="246" stroke="#d6dbef" stroke-width="1"/>
<text x="130" y="262" fill="#64748b">3</text>
<line x1="160" y1="36" x2="160" y2="246" stroke="#d6dbef" stroke-width="1"/>
<text x="160" y="262" fill="#64748b">4</text>
<line x1="190" y1="36" x2="190" y2="246" stroke="#d6dbef" stroke-width="1"/>
<text x="190" y="262" fill="#64748b">5</text>
<line x1="220" y1="36" x2="220" y2="246" stroke="#d6dbef" stroke-width="1"/>
<text x="220" y="262" fill="#64748b">6</text>
<line x1="250" y1="36" x2="250" y2="246" stroke="#d6dbef" stroke-width="1"/>
<text x="250" y="262" fill="#64748b">7</text>
<line x1="280" y1="36" x2="280" y2="246" stroke="#d6dbef" stroke-width="1"/>
<text x="280" y="262" fill="#64748b">8</text>
<line x1="310" y1="36" x2="310" y2="246" stroke="#d6dbef" stroke-width="1"/>
<text x="310" y="262" fill="#64748b">9</text>
<line x1="340" y1="36" x2="340" y2="246" stroke="#d6dbef" stroke-width="1"/>
<text x="340" y="262" fill="#64748b">10</text>
<line x1="370" y1="36" x2="370" y2="246" stroke="#d6dbef" stroke-width="1"/>
<text x="370" y="262" fill="#64748b">11</text>
<line x1="400" y1="36" x2="400" y2="246" stroke="#d6dbef" stroke-width="1"/>
<text x="400" y="262" fill="#64748b">12</text>
<line x1="430" y1="36" x2="430" y2="246" stroke="#d6dbef" stroke-width="1"/>
<text x="430" y="262" fill="#64748b">13</text>
<line x1="460" y1="36" x2="460" y2="246" stroke="#d6dbef" stroke-width="1"/>
<text x="460" y="262" fill="#64748b">14</text>
<line x1="490" y1="36" x2="490" y2="246" stroke="#d6dbef" stroke-width="1"/>
<text x="490" y="262" fill="#64748b">15</text>
<line x1="520" y1="36" x2="520" y2="246" stroke="#d6dbef" stroke-width="1"/>
<text x="520" y="262" fill="#64748b">16</text>
<text x="30" y="262" fill="#64748b">time</text>
<rect x="64" y="41" width="342" height="18" rx="9" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.8"/>
<text x="56" y="55" text-anchor="end" font-weight="bold">a</text>
<text x="70" y="55" fill="#2a3bd1" font-weight="bold">(</text>
<text x="400" y="55" fill="#2a3bd1" font-weight="bold">)</text>
<rect x="94" y="66" width="102" height="18" rx="9" fill="#7c3aed" fill-opacity="0.18" stroke="#7c3aed" stroke-width="1.8"/>
<text x="86" y="80" text-anchor="end" font-weight="bold">b</text>
<text x="100" y="80" fill="#7c3aed" font-weight="bold">(</text>
<text x="190" y="80" fill="#7c3aed" font-weight="bold">)</text>
<rect x="124" y="91" width="42" height="18" rx="9" fill="#7c3aed" fill-opacity="0.18" stroke="#7c3aed" stroke-width="1.8"/>
<text x="116" y="105" text-anchor="end" font-weight="bold">c</text>
<text x="130" y="105" fill="#7c3aed" font-weight="bold">(</text>
<text x="160" y="105" fill="#7c3aed" font-weight="bold">)</text>
<rect x="214" y="116" width="162" height="18" rx="9" fill="#15803d" fill-opacity="0.18" stroke="#15803d" stroke-width="1.8"/>
<text x="206" y="130" text-anchor="end" font-weight="bold">d</text>
<text x="220" y="130" fill="#15803d" font-weight="bold">(</text>
<text x="370" y="130" fill="#15803d" font-weight="bold">)</text>
<rect x="244" y="141" width="102" height="18" rx="9" fill="#15803d" fill-opacity="0.18" stroke="#15803d" stroke-width="1.8"/>
<text x="236" y="155" text-anchor="end" font-weight="bold">e</text>
<text x="250" y="155" fill="#15803d" font-weight="bold">(</text>
<text x="340" y="155" fill="#15803d" font-weight="bold">)</text>
<rect x="274" y="166" width="42" height="18" rx="9" fill="#15803d" fill-opacity="0.18" stroke="#15803d" stroke-width="1.8"/>
<text x="266" y="180" text-anchor="end" font-weight="bold">f</text>
<text x="280" y="180" fill="#15803d" font-weight="bold">(</text>
<text x="310" y="180" fill="#15803d" font-weight="bold">)</text>
<rect x="424" y="191" width="102" height="18" rx="9" fill="#e8553a" fill-opacity="0.18" stroke="#e8553a" stroke-width="1.8"/>
<text x="416" y="205" text-anchor="end" font-weight="bold">g</text>
<text x="430" y="205" fill="#e8553a" font-weight="bold">(</text>
<text x="520" y="205" fill="#e8553a" font-weight="bold">)</text>
<rect x="454" y="216" width="42" height="18" rx="9" fill="#e8553a" fill-opacity="0.18" stroke="#e8553a" stroke-width="1.8"/>
<text x="446" y="230" text-anchor="end" font-weight="bold">h</text>
<text x="460" y="230" fill="#e8553a" font-weight="bold">(</text>
<text x="490" y="230" fill="#e8553a" font-weight="bold">)</text>
<text x="280" y="22">each vertex is open from its discovery time to its finish time</text>
</g></svg>
```

Two consequences exams use:

- **White-path theorem**: $v$ becomes a descendant of $u$ exactly when, at time $d[u]$, there is a path from $u$ to $v$ through white vertices only.
- No edge $(u, v)$ can have $f[u] < d[v]$: when $u$ was explored, $v$ was white, so it would have been visited from $u$ before $u$ finished.

### DFS on an undirected graph

Each undirected edge is examined from both ends, and the first examination decides its type. Only **tree** and **back** edges occur: a forward or cross edge would mean that $v$ was finished while the edge $(u, v)$ was still unexplored from $v$'s side, which DFS never allows. So an undirected graph has a cycle exactly when DFS finds a back edge (ignoring the edge to the parent).

### Cycles in directed graphs

> A directed graph has a cycle if and only if DFS finds a back edge.

A back edge $(u, v)$ plus the tree path from $v$ down to $u$ is a cycle. Conversely, if there is a cycle, let $v$ be its first vertex to be discovered; by the white-path theorem the vertex just before $v$ on the cycle becomes its descendant, and its edge to $v$ is a back edge. Forward and cross edges never make cycles on their own.

## Topological order

A **topological order** of a directed graph lists the vertices so that every edge goes from left to right. It exists exactly when the graph has no directed cycle (a **DAG**). Think of courses and prerequisites: you must take Programming before Data structures.

**By DFS.** Run DFS and list the vertices in **decreasing finish time**. In a DAG there are no back edges, and for tree, forward and cross edges alike the table above gives $f[v] < f[u]$, so every edge points from a later finish to an earlier one. Pushing each vertex onto a stack as it finishes and then popping them all gives the order directly.

**By removing sources (Kahn's algorithm).** Count the in-degree of every vertex. Put every vertex of in-degree 0 in a queue. Repeatedly remove one, output it, and decrease the in-degree of its out-neighbours, queuing any that reach 0. If fewer than $V$ vertices come out, the rest contain a cycle. Both methods are $\Theta(V + E)$.

### Worked example 2: courses, and how many orders there are

Seven courses with prerequisites: Programming → Data structures → Algorithms → Compilers, Maths → Logic → Algorithms, and Logic → Theory of computation → Compilers. Write them P, D, A, C, M, L, T.

1. Sources (in-degree 0): M and P. Kahn's algorithm with the queue in the order M, P gives **M P L D T A C**. Other tie-breaks give other valid orders.
2. How many topological orders are there? C must be last (it needs both A and T). Before it, the constraints are P before D, M before L, both D and L before A, and L before T.
3. Ignore T first. P, D, M, L interleave in $\binom{4}{2} = 6$ ways, then A. Now insert T anywhere after L, before C. If L is 2nd of the first four (1 such interleaving), T has 4 slots; if L is 3rd (2 interleavings), 3 slots; if L is 4th (3 interleavings), 2 slots.
4. Total $1 \times 4 + 2 \times 3 + 3 \times 2 = $ **16**, which a brute-force check over all $7!$ orders confirms.

A DAG has a **unique** topological order exactly when consecutive vertices in that order are joined by edges, that is, when the DAG has a path through every vertex.

## Connected and strongly connected components

**Undirected graphs.** Run BFS or DFS from any unvisited vertex; everything it reaches is one connected component. Repeat from the next unvisited vertex. The number of searches started is the number of components, all in $\Theta(V + E)$.

**Directed graphs.** Vertices $u$ and $v$ are **strongly connected** if each can reach the other. The classes are the **strongly connected components** (SCCs). In the graph above they are $\{a\}$, $\{b, c\}$, $\{d, e, f\}$ and $\{g, h\}$. Shrinking each SCC to a single vertex always leaves a DAG (the **condensation**): if two components could reach each other, they would be one component.

**Kosaraju's algorithm** finds them with two DFS runs:

1. Run DFS on $G$ and note the finish times.
2. Reverse every edge.
3. Run DFS on the reversed graph, starting each new tree from the remaining vertex with the **largest** finish time from step 1. Each tree of this second run is one SCC.

On our graph, decreasing finish order is g, h, a, d, e, f, b, c. In the reversed graph, a search from g reaches only h: SCC $\{g, h\}$. From a, nothing new: $\{a\}$. From d it reaches f and then e (g is used up): $\{d, e, f\}$. From b it reaches c: $\{b, c\}$. Why it works: the vertex with the latest finish lies in a **source** component of the condensation, and reversing the edges turns that into a **sink**, from which a search cannot leak into other components. Tarjan's algorithm does the same job in a single DFS using low values like those in the next section.

## Bridges and articulation points

In a connected undirected graph, a **bridge** is an edge whose removal disconnects the graph, and an **articulation point** (cut vertex) is a vertex whose removal does. In the BFS figure, edges 3–4 and 6–7 are bridges, and vertices 3, 4, 6 and 7 are articulation points. An edge is a bridge exactly when it lies on no cycle.

Checking each edge by deleting it and searching costs $O(E(V + E))$. One DFS is enough, using a **low value**:

$$\text{low}[u] = \min\big(d[u],\ d[w] \text{ for every back edge } (x, w) \text{ with } x \text{ in } u\text{'s subtree}\big),$$

the earliest-discovered vertex that $u$'s subtree can reach with one back edge. For a tree edge $(u, v)$, with $v$ the child:

- $(u, v)$ is a **bridge** if $\text{low}[v] > d[u]$: nothing below $v$ climbs back to $u$ or above.
- $u$ is an **articulation point** if $\text{low}[v] \ge d[u]$ for some child $v$, when $u$ is not the root. The **root** is an articulation point exactly when it has two or more children in the DFS tree.

```python
edges = [(1, 2), (1, 3), (2, 3), (3, 4), (4, 5), (4, 6), (5, 6),
         (6, 7), (7, 8), (7, 9), (8, 9)]
adj = {v: [] for v in range(1, 10)}
for u, v in edges:
    adj[u].append(v)
    adj[v].append(u)

def cut_parts(root):
    disc, low, t = {}, {}, [0]
    bridges, points = [], set()
    def dfs(u, p):
        t[0] += 1
        disc[u] = low[u] = t[0]
        children = 0
        for v in adj[u]:
            if v == p:
                continue
            if v in disc:                  # back edge
                low[u] = min(low[u], disc[v])
            else:
                children += 1
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if low[v] > disc[u]:
                    bridges.append((u, v))
                if p is not None and low[v] >= disc[u]:
                    points.add(u)
        if p is None and children > 1:
            points.add(u)
    dfs(root, None)
    return disc, low, bridges, sorted(points)

disc, low, bridges, points = cut_parts(1)
print("disc", disc)
print("low ", low)
print("bridges", bridges, "articulation points", points)
```

Output: the DFS happens to walk 1, 2, …, 9 in order, so `disc` is each vertex's own number; `low {1: 1, 2: 1, 3: 1, 4: 4, 5: 4, 6: 4, 7: 7, 8: 7, 9: 7}`; and `bridges [(6, 7), (3, 4)] articulation points [3, 4, 6, 7]`.

### Worked example 3: reading the low values

1. Vertex 3 can climb to 1 through the back edge 3–1, so $\text{low}[3] = 1$; likewise 2 and 1 have low 1.
2. Below 4, the best back edge is 6–4, so $\text{low}[4] = \text{low}[5] = \text{low}[6] = 4$.
3. Tree edge 3–4: $\text{low}[4] = 4 > d[3] = 3$, so **3–4 is a bridge**, and since $4 \ge 3$, **3 is an articulation point**.
4. Tree edge 4–5: $\text{low}[5] = 4 \ge d[4] = 4$, so **4 is an articulation point**, but $4 > 4$ fails, so 4–5 is not a bridge (it lies on the triangle 4, 5, 6).
5. The same reasoning at 6–7 gives the bridge 6–7 and the articulation points 6 and 7. The root 1 has one child, so it is not an articulation point.

(The parent test `v == p` assumes no parallel edges; with a multigraph, skip the parent edge by its identity, not by the vertex.)

## Shortcuts and traps

- **Matrix or lists?** BFS and DFS are $\Theta(V^2)$ on a matrix even for a sparse graph, because scanning a row costs $V$.
- **BFS gives shortest paths only for unweighted graphs** (or all weights equal). With weights 0 and 1 only, a deque version (0-1 BFS) still works; otherwise use Dijkstra.
- **Mark on enqueue** in BFS. Marking on dequeue still finds correct distances but can queue a vertex many times.
- **Valid BFS order**: levels in order, and children in the order their parents were dequeued. **Valid DFS order**: each new vertex must be a neighbour of the most recent vertex that still has an unvisited neighbour.
- **Edge types from times**: nested intervals mean ancestor and descendant (tree, forward or back); disjoint intervals mean a cross edge, always from the later interval to the earlier one.
- **Undirected DFS has only tree and back edges; undirected BFS has only tree and cross edges** (no back edges, because every non-tree edge joins the same or neighbouring levels).
- **Cycle test**: a back edge in DFS. For an undirected graph, a connected graph with $E \ge V$ must have a cycle.
- **Topological order**: decreasing finish time, not increasing discovery time. Increasing discovery time fails, for example, on edges $a \to b$ and $c \to b$ when the DFS starts at $a$ and then reaches $b$ before $c$.
- **Number of topological orders**: count by fixing forced positions first, then multiply choices, or interleave chains with binomial coefficients.
- **Kosaraju**: second pass on the **reversed** graph in **decreasing** finish order. Forgetting either gives wrong components.
- **Bridge endpoints**: an endpoint of a bridge is an articulation point unless it has degree 1. Every edge of a tree is a bridge; no edge of a cycle is.

## Test yourself

<details><summary>1. A DFS of a directed graph gives d = 4, f = 9 for u and d = 2, f = 11 for v. What kind of edge is u to v, and what does it tell you?</summary>

$[4, 9]$ lies inside $[2, 11]$, so $v$ is an ancestor of $u$ and the edge $u \to v$ goes up the tree: a **back edge**, so the graph **has a cycle**.
</details>

<details><summary>2. Starting at vertex 1 in the nine-vertex graph of the BFS figure, could 1 3 4 6 7 9 8 5 2 be a DFS visiting order? Could 1 2 3 4 5 7 6 8 9?</summary>

The first is **valid**: 1 → 3 → 4 → 6 → 7 → 9 → 8, back up to 6, then 5 (neighbour of 6), back up to 3, then 2. The second is **not**: after 5, the most recent vertex with an unvisited neighbour is 5 itself (6 is unvisited), and 7 is not adjacent to 5.
</details>

<details><summary>3. A DAG on vertices a to f has edges a to b, a to c, b to d, c to d and d to e, and f has no edges. How many topological orders does it have?</summary>

Without f: a first, then b and c in either order, then d, then e: 2 orders. f can go into any of the 6 positions of each: $2 \times 6 = $ **12**.
</details>

<details><summary>4. In a BFS of a connected undirected graph from s, an edge joins u and v, with u at distance 3 from s. What distances can v have?</summary>

**2, 3 or 4**. An edge never spans two levels, because the farther end would have been discovered from the nearer one.
</details>

<details><summary>5. Two triangles, on vertices 1, 2, 3 and 5, 6, 7, are joined by the path 3, 4, 5. How many bridges and articulation points are there?</summary>

The edges 3–4 and 4–5 lie on no cycle: **2 bridges**. Removing 3, 4 or 5 disconnects the graph: **3 articulation points**.
</details>

<details><summary>6. In the eight-vertex directed graph of the DFS figure, we add the edge c to a. How many strongly connected components are there now?</summary>

Now a → b → c → a is a cycle, and a → d → c → a is one too, so a, b, c, d, e, f all reach one another. g and h stay apart (nothing comes back to them). **2** components: $\{a, b, c, d, e, f\}$ and $\{g, h\}$.
</details>

<details><summary>7. Why does BFS on a graph stored as an adjacency matrix take order V squared time even if the graph has only V edges?</summary>

To find the neighbours of each dequeued vertex it must scan a whole row of $V$ entries, whatever the degree. $V$ rows times $V$ entries gives $\Theta(V^2)$.
</details>

<details><summary>8. What is the largest number of edges a directed acyclic graph on n vertices can have, and why?</summary>

Take a topological order: every edge goes from an earlier vertex to a later one, so there are at most $\binom{n}{2} = $ **n(n − 1)/2** edges, and taking every forward pair achieves it.
</details>
