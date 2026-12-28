---
slug: np-completeness
title: P, NP and NP-completeness
subject: Theory of computation
unit: Complexity
exams: gate, tifr, cmi, jest, iiith
level: Beginner to exam level
summary: What P and NP really mean, how a polynomial-time reduction carries hardness from one problem to another, how to prove a new problem NP-complete in two steps, and the classic problems and traps that entrance exams test.
refs:
  - MIT OpenCourseWare 18.404J: Theory of Computation (Michael Sipser) | https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/
  - Stanford Encyclopedia of Philosophy: Computational Complexity Theory | https://plato.stanford.edu/entries/computational-complexity/
  - Clay Mathematics Institute: P vs NP | https://www.claymath.org/millennium/p-vs-np/
  - Wikipedia: Karp's 21 NP-complete problems | https://en.wikipedia.org/wiki/Karp%27s_21_NP-complete_problems
  - Wikipedia: NP-completeness | https://en.wikipedia.org/wiki/NP-completeness
---

## Easy to check, hard to find

Here are six numbers: 3, 34, 4, 12, 5, 2. Is there a group of them that adds up to exactly 9?

If a friend says "yes: 4 and 5", you can check the claim in a second. But if nobody gives you a hint, the honest way to be sure is to try groups, and six numbers already have $2^6 = 64$ groups. Sixty numbers have $2^{60}$ groups; at a billion checks a second that is about **36 years** of work.

That gap, between *checking* an answer someone hands you and *finding* one yourself, is the whole subject of this lesson. Thousands of practical problems (timetables, routes, circuit layouts, packing, scheduling) have the same shape: a proposed answer is easy to check, and nobody knows a fast way to find one. NP-completeness explains why they all stand or fall together.

Here we care about **how fast** a problem can be solved. The earlier lessons, [Turing machines](/lessons/turing-machines) and [Decidability](/lessons/decidability), asked whether a problem can be solved **at all**. Everything below is about decidable problems.

## Decision problems and the class P

Complexity theory works with **decision problems**: questions with a yes or no answer. "What is the shortest route?" becomes "Is there a route of length at most $k$?" This loses little, because if you can answer the yes/no version fast you can usually find the best value by binary search on $k$.

Running time is measured against the **length of the input in bits**, written $n$. That detail matters, as we will see with subset sum.

> **P** is the class of decision problems that a deterministic machine can solve in time $O(n^c)$ for some fixed constant $c$.

Why polynomials? Two reasons. They are closed under the things programs do (calling a polynomial routine a polynomial number of times is still polynomial), and they don't depend on the machine model: a one-tape Turing machine, a multi-tape machine and a real computer differ only by a polynomial factor. So P is the same class whichever reasonable model you use.

In P you already know: sorting, shortest paths (Dijkstra), minimum spanning trees, 2-colouring a graph, bipartite matching, linear programming (Khachiyan, 1979) and, since the AKS algorithm of 2002, **testing whether a number is prime**. Many come from the [greedy, divide-and-conquer and DP](/lessons/greedy-divide-dp) toolkit.

## NP: problems with short, checkable certificates

> **NP** is the class of decision problems where every "yes" instance has a **certificate** (a proof) of polynomial length that a polynomial-time **verifier** can check.

For subset sum the certificate is the chosen numbers; the verifier adds them up. For "does this graph have a Hamiltonian cycle?" (a cycle through every vertex exactly once) the certificate is the order of the vertices; the verifier walks it. For SAT, "does this Boolean formula have a satisfying assignment?", the certificate is the assignment.

Notice the asymmetry. Only the **yes** answers need short proofs. To convince someone a formula is *unsatisfiable*, there is no known short certificate.

There is an equivalent definition, which explains the name: NP is the set of problems a **nondeterministic** Turing machine decides in polynomial time. The machine "guesses" the certificate on one branch and verifies it; it accepts if any branch accepts. The two definitions match because a guess is a certificate, and a certificate is a recorded guess.

> NP means *nondeterministic polynomial*, **not** "non-polynomial". Every problem in P is in NP (the verifier ignores the certificate and solves the problem), so $\mathrm{P} \subseteq \mathrm{NP}$.

Whether $\mathrm{P} = \mathrm{NP}$ is the most famous open problem in computer science; the Clay Mathematics Institute offers a million dollars for a proof either way. Most experts believe $\mathrm{P} \neq \mathrm{NP}$, but there is no proof, as of December 2026.

Upwards, the known chain is $\mathrm{P} \subseteq \mathrm{NP} \subseteq \mathrm{PSPACE} \subseteq \mathrm{EXP}$, and the time hierarchy theorem gives $\mathrm{P} \neq \mathrm{EXP}$, so at least one of those inclusions is strict. Nobody knows which.

## Reductions: carrying hardness from one problem to another

A **polynomial-time reduction** from $A$ to $B$, written $A \le_p B$, is a function $f$, computable in polynomial time, such that

$$x \in A \iff f(x) \in B.$$

It translates every question about $A$ into a question about $B$ with the **same answer**. Read $A \le_p B$ as "A is no harder than B": a fast solver for $B$ plus the translator gives a fast solver for $A$.

The three facts every exam uses:

1. If $A \le_p B$ and $B \in \mathrm{P}$, then $A \in \mathrm{P}$. (Translate, then solve.)
2. If $A \le_p B$ and $A$ is hard, then $B$ is hard. (This is the contrapositive of 1.)
3. Reductions chain: $A \le_p B$ and $B \le_p C$ give $A \le_p C$, since a polynomial of a polynomial is a polynomial.

Now the two definitions:

- $B$ is **NP-hard** if **every** problem in NP reduces to $B$.
- $B$ is **NP-complete** if it is NP-hard **and** it is in NP.

So NP-complete problems are the hardest problems inside NP. If any single one of them is in P, then by fact 1 every NP problem is, and $\mathrm{P} = \mathrm{NP}$. If any one of them is not in P, none of them is.

But how do you show that *every* NP problem reduces to something? You need a first problem. That is the **Cook–Levin theorem** (Stephen Cook 1971, and Leonid Levin independently in the Soviet Union): **SAT is NP-complete**. The proof idea: for a nondeterministic machine $M$ running in time $n^c$, write a formula whose variables describe the whole $n^c \times n^c$ table of tape contents over time, with clauses saying "row 1 is the start", "each row follows from the one above by a rule of $M$", and "some row is accepting". The formula has polynomial size and is satisfiable exactly when $M$ has an accepting branch. In 1972 Richard Karp used reductions from SAT to show that 21 well-known problems are NP-complete, and the subject took off.

```figure The picture most experts expect, drawn assuming P ≠ NP. NP-complete problems sit on the edge of NP furthest from co-NP; if P = NP the whole picture collapses into one class.
<svg viewBox="0 0 560 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two overlapping ellipses labelled NP and co-NP, with P in their overlap, an NP-complete band on the far left of NP and a co-NP-complete band on the far right of co-NP">
<rect width="560" height="310" fill="#f7f8fe"/>
<defs><clipPath id="npcL"><rect x="0" y="0" width="92" height="310"/></clipPath><clipPath id="npcR"><rect x="468" y="0" width="92" height="310"/></clipPath></defs>
<ellipse cx="200" cy="140" rx="172" ry="110" fill="#2a3bd1" fill-opacity="0.12" stroke="#2a3bd1" stroke-width="2"/>
<ellipse cx="360" cy="140" rx="172" ry="110" fill="#7c3aed" fill-opacity="0.12" stroke="#7c3aed" stroke-width="2"/>
<ellipse cx="200" cy="140" rx="172" ry="110" fill="#e8553a" fill-opacity="0.75" clip-path="url(#npcL)"/>
<ellipse cx="360" cy="140" rx="172" ry="110" fill="#b7791f" fill-opacity="0.75" clip-path="url(#npcR)"/>
<circle cx="280" cy="140" r="40" fill="#15803d" fill-opacity="0.85"/>
<g font-family="sans-serif" fill="#1b2160" text-anchor="middle">
<text x="280" y="147" font-size="20" font-weight="bold" fill="#ffffff">P</text>
<text x="64" y="140" font-size="13" fill="#ffffff" font-weight="bold" transform="rotate(-90 64 140)">NP-complete</text>
<text x="500" y="140" font-size="13" fill="#ffffff" font-weight="bold" transform="rotate(-90 500 140)">co-NP-complete</text>
<text x="140" y="132" font-size="18" font-weight="bold">NP</text><text x="140" y="152" font-size="13">clique,</text><text x="140" y="168" font-size="13">subset sum</text>
<text x="420" y="132" font-size="18" font-weight="bold">co-NP</text><text x="420" y="152" font-size="13">"no clique",</text><text x="420" y="168" font-size="13">tautology</text>
<text x="280" y="78" font-size="13">NP ∩ co-NP</text>
<text x="280" y="210" font-size="13">factoring</text><text x="280" y="226" font-size="13">(decision form)</text>
<text x="280" y="280" font-size="13">NP-hard = NP-complete and everything at least as hard,</text>
<text x="280" y="298" font-size="13">including problems outside NP such as the halting problem</text>
</g></svg>
```

## How to prove a problem NP-complete

To show a new problem $B$ is NP-complete you need two things:

1. **$B \in$ NP.** Say what the certificate is and why checking it takes polynomial time. Usually one line.
2. **A known NP-complete problem $A$ reduces to $B$.** Build $f$ that turns an instance of $A$ into an instance of $B$, show $f$ runs in polynomial time, and prove **both directions**: a yes for $A$ gives a yes for $B$, and a yes for $B$ gives a yes for $A$.

> Direction check: reduce **from** the known hard problem **to** the new one. "Known $\le_p$ new."

The usual mistake is to prove only one direction of the "if and only if". The second usual mistake is to reduce the wrong way, which proves nothing.

### SAT to 3-SAT

3-SAT is SAT restricted to formulas in conjunctive normal form (CNF) with exactly three literals per clause. It is in NP for the same reason SAT is. For the reduction, take any CNF formula and fix each clause:

- A long clause $(\ell_1 \lor \ell_2 \lor \dots \lor \ell_k)$ with $k > 3$ becomes, with new variables $y_1, \dots, y_{k-3}$,
  $$(\ell_1 \lor \ell_2 \lor y_1) \land (\lnot y_1 \lor \ell_3 \lor y_2) \land \dots \land (\lnot y_{k-3} \lor \ell_{k-1} \lor \ell_k).$$
  If some $\ell_i$ is true, set the $y$'s before it true and those after it false: every small clause is satisfied. If all $\ell_i$ are false, the first clause forces $y_1$ true, the next forces $y_2$ true, and so on, and the last clause fails. So the chain is satisfiable exactly when the long clause is.
- A short clause is padded by repeating a literal, $(\ell_1 \lor \ell_2) \to (\ell_1 \lor \ell_2 \lor \ell_2)$, or with fresh variables if repeats are not allowed.

A general formula can be turned into CNF in polynomial time if you add new variables (the Tseitin method); the naive distributive expansion can blow up exponentially, which is why we don't use it.

### 3-SAT to independent set

An **independent set** is a set of vertices with no edge between any two of them. INDEPENDENT-SET asks: does graph $G$ have one of size $k$? It is in NP: the certificate is the set, and checking all pairs takes $O(k^2)$ time.

Given a 3-CNF formula with $m$ clauses, build a graph:

- one vertex for each literal in each clause, so $3m$ vertices;
- join the three vertices of each clause into a **triangle**;
- join every pair of **opposite literals** ($x_i$ in one clause and $\lnot x_i$ in another) with a conflict edge;
- set $k = m$.

```figure The graph built from a three-clause formula. Each clause is a triangle, dashed edges join opposite literals, and the green vertices (one per triangle, no two joined) come from the satisfying assignment x1 = 1, x2 = 0, x3 = 0.
<svg viewBox="0 0 560 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three triangles, one per clause, with dashed edges joining opposite literals; three circled nodes form an independent set"><rect width="560" height="380" fill="#f7f8fe"/><g font-family="sans-serif" font-size="14"><line x1="220" y1="70" x2="340" y2="70" stroke="#2a3bd1" stroke-width="2.5"/><line x1="220" y1="70" x2="280" y2="150" stroke="#2a3bd1" stroke-width="2.5"/><line x1="340" y1="70" x2="280" y2="150" stroke="#2a3bd1" stroke-width="2.5"/><line x1="125" y1="225" x2="70" y2="310" stroke="#2a3bd1" stroke-width="2.5"/><line x1="125" y1="225" x2="180" y2="310" stroke="#2a3bd1" stroke-width="2.5"/><line x1="70" y1="310" x2="180" y2="310" stroke="#2a3bd1" stroke-width="2.5"/><line x1="380" y1="230" x2="490" y2="230" stroke="#2a3bd1" stroke-width="2.5"/><line x1="380" y1="230" x2="435" y2="310" stroke="#2a3bd1" stroke-width="2.5"/><line x1="490" y1="230" x2="435" y2="310" stroke="#2a3bd1" stroke-width="2.5"/><line x1="220" y1="70" x2="180" y2="310" stroke="#e8553a" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="340" y1="70" x2="125" y2="225" stroke="#e8553a" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="340" y1="70" x2="380" y2="230" stroke="#e8553a" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="280" y1="150" x2="70" y2="310" stroke="#e8553a" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="280" y1="150" x2="490" y2="230" stroke="#e8553a" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="180" y1="310" x2="435" y2="310" stroke="#e8553a" stroke-width="1.8" stroke-dasharray="6 4"/><circle cx="220" cy="70" r="21" fill="#15803d" stroke="#1b2160" stroke-width="2"/><text x="220" y="75" text-anchor="middle" fill="#ffffff" font-weight="bold">x1</text><circle cx="340" cy="70" r="21" fill="#ffffff" stroke="#1b2160" stroke-width="2"/><text x="340" y="75" text-anchor="middle" fill="#1b2160" font-weight="bold">x2</text><circle cx="280" cy="150" r="21" fill="#ffffff" stroke="#1b2160" stroke-width="2"/><text x="280" y="155" text-anchor="middle" fill="#1b2160" font-weight="bold">¬x3</text><circle cx="125" cy="225" r="21" fill="#15803d" stroke="#1b2160" stroke-width="2"/><text x="125" y="230" text-anchor="middle" fill="#ffffff" font-weight="bold">¬x2</text><circle cx="70" cy="310" r="21" fill="#ffffff" stroke="#1b2160" stroke-width="2"/><text x="70" y="315" text-anchor="middle" fill="#1b2160" font-weight="bold">x3</text><circle cx="180" cy="310" r="21" fill="#ffffff" stroke="#1b2160" stroke-width="2"/><text x="180" y="315" text-anchor="middle" fill="#1b2160" font-weight="bold">¬x1</text><circle cx="380" cy="230" r="21" fill="#ffffff" stroke="#1b2160" stroke-width="2"/><text x="380" y="235" text-anchor="middle" fill="#1b2160" font-weight="bold">¬x2</text><circle cx="490" cy="230" r="21" fill="#ffffff" stroke="#1b2160" stroke-width="2"/><text x="490" y="235" text-anchor="middle" fill="#1b2160" font-weight="bold">x3</text><circle cx="435" cy="310" r="21" fill="#15803d" stroke="#1b2160" stroke-width="2"/><text x="435" y="315" text-anchor="middle" fill="#ffffff" font-weight="bold">x1</text><g fill="#1b2160" font-size="14"><text x="280" y="30" text-anchor="middle">C1 = (x1 ∨ x2 ∨ ¬x3)</text><text x="120" y="345" text-anchor="middle">C2 = (¬x1 ∨ ¬x2 ∨ x3)</text><text x="440" y="345" text-anchor="middle">C3 = (x1 ∨ ¬x2 ∨ x3)</text></g><g font-size="13"><line x1="20" y1="368" x2="50" y2="368" stroke="#2a3bd1" stroke-width="2.5"/><text x="56" y="372" fill="#1b2160">same clause</text><line x1="160" y1="368" x2="190" y2="368" stroke="#e8553a" stroke-width="1.8" stroke-dasharray="6 4"/><text x="196" y="372" fill="#1b2160">opposite literals</text><circle cx="335" cy="368" r="7" fill="#15803d"/><text x="348" y="372" fill="#1b2160">independent set, size 3</text></g></g></svg>
```

**Why it works, both directions.**

- *Satisfiable gives an independent set.* Fix a satisfying assignment. Every clause has at least one true literal; pick one per clause. That is $m$ vertices, one per triangle, so no triangle edge joins two of them. Two chosen literals are both true, so they can't be $x_i$ and $\lnot x_i$: no conflict edge either.
- *An independent set gives a satisfying assignment.* An independent set of size $m$ can take at most one vertex per triangle, so it takes exactly one from each. It never holds both $x_i$ and $\lnot x_i$, so we can set every chosen literal true without contradiction (other variables any way). Then every clause has a true literal.

The graph has $3m$ vertices and $O(m^2)$ edges, built in polynomial time. This program builds the graph for the formula in the figure and checks both sides by brute force:

```python
from itertools import combinations, product

phi = [[1, 2, -3], [-1, -2, 3], [1, -2, 3]]   # 3 means x3, -3 means not x3

def satisfies(a, f):            # the verifier: linear in the size of f
    return all(any(a[abs(l)] == (l > 0) for l in c) for c in f)

nodes = [(i, l) for i, c in enumerate(phi) for l in c]   # one vertex per literal
edges = {(u, v) for u, v in combinations(range(len(nodes)), 2)
         if nodes[u][0] == nodes[v][0] or nodes[u][1] == -nodes[v][1]}

def independent(S):
    return all((u, v) not in edges for u, v in combinations(S, 2))

k = len(phi)
sat = any(satisfies(dict(zip([1, 2, 3], bits)), phi)
          for bits in product([False, True], repeat=3))
has_is = any(independent(S) for S in combinations(range(len(nodes)), k))
print(len(nodes), "nodes,", len(edges), "edges")
print("satisfiable:", sat, "| independent set of size", k, ":", has_is)
```

It prints `9 nodes, 15 edges` (9 triangle edges and 6 conflict edges) and `satisfiable: True | independent set of size 3 : True`.

### Independent set, clique and vertex cover: three faces of one problem

- **Clique**: $S$ is independent in $G$ exactly when $S$ is a clique (all pairs joined) in the complement graph $\bar G$. So $(G, k) \mapsto (\bar G, k)$ reduces INDEPENDENT-SET to CLIQUE.
- **Vertex cover** (a set touching every edge): $S$ is independent exactly when $V \setminus S$ is a vertex cover, because an edge with neither end in $V \setminus S$ would have both ends in $S$. So $(G, k) \mapsto (G, n - k)$ reduces INDEPENDENT-SET to VERTEX-COVER.

Both maps take polynomial time and both directions are the one-line equivalences above. Both problems are in NP (the certificate is the set), so all three are NP-complete.

### Subset sum

SUBSET-SUM: given positive integers $a_1, \dots, a_n$ and a target $T$, is there a subset summing to $T$? From 3-SAT with variables $x_1, \dots, x_v$ and clauses $C_1, \dots, C_m$, write numbers in base 10 with $v + m$ digits:

- for each variable, two numbers $y_i$ (for $x_i$ true) and $z_i$ (for $x_i$ false), each with a 1 in variable digit $i$, and a 1 in clause digit $j$ whenever that literal appears in $C_j$;
- for each clause, two "slack" numbers with a single 1 in clause digit $j$;
- target $T$: a 1 in every variable digit and a 3 in every clause digit.

No column ever sums past 5, so there are no carries and each digit can be read on its own. The variable digits force exactly one of $y_i, z_i$: that is an assignment. A clause digit gets 0 to 3 from the chosen literals and needs 3; the two slack numbers add at most 2, so the target is reachable exactly when every clause has at least one true literal (then the slack makes up the rest). The numbers have $v + m$ digits, polynomial in the formula size.

From subset sum, small changes give PARTITION (split a set into two halves with equal sums) and 0/1 KNAPSACK.

### Hamiltonian cycle and the travelling salesman

HAMILTONIAN-CYCLE is NP-complete; Karp's proof goes through vertex cover, and Sipser's book reduces from 3-SAT with a gadget for each variable. The gadgets are long, and exams rarely ask for them. What exams do ask:

- **Ham path $\le_p$ Ham cycle**: add one new vertex joined to every old vertex. A Hamiltonian path from $u$ to $w$ closes into a cycle through the new vertex; a Hamiltonian cycle, with the new vertex removed, leaves a Hamiltonian path.
- **Ham cycle $\le_p$ TSP**: give edges of $G$ weight 1 and non-edges weight 2, and ask for a tour of total weight at most $n$. A tour of weight $n$ uses only weight-1 edges, which is a Hamiltonian cycle of $G$; a Hamiltonian cycle is such a tour.

```figure The chain of reductions behind the classic NP-complete problems. An arrow A → B means A reduces to B, so B is at least as hard as A.
<svg viewBox="0 0 560 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tree of reductions: every NP problem to SAT, SAT to 3-SAT, 3-SAT to independent set, subset sum and 3-colouring, and on to clique, vertex cover, Hamiltonian cycle, TSP, partition and knapsack">
<rect width="560" height="380" fill="#f7f8fe"/>
<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#64748b"/></marker></defs>
<g stroke="#64748b" stroke-width="2" marker-end="url(#ah)">
<line x1="280" y1="49" x2="280" y2="73"/><line x1="280" y1="109" x2="280" y2="133"/>
<line x1="250" y1="169" x2="120" y2="198"/><line x1="280" y1="169" x2="280" y2="198"/><line x1="310" y1="169" x2="445" y2="198"/>
<line x1="80" y1="234" x2="64" y2="263"/><line x1="110" y1="234" x2="160" y2="263"/><line x1="290" y1="234" x2="320" y2="263"/>
<line x1="172" y1="299" x2="172" y2="328"/><line x1="250" y1="347" x2="326" y2="347"/>
</g>
<g font-family="sans-serif" font-size="14" text-anchor="middle" fill="#1b2160">
<rect x="190" y="15" width="180" height="34" rx="8" fill="#ffffff" stroke="#1b2160" stroke-width="1.5"/><text x="280" y="37">Every problem in NP</text>
<text x="292" y="66" text-anchor="start" font-size="13" fill="#e8553a">Cook–Levin</text>
<rect x="230" y="75" width="100" height="34" rx="8" fill="#e8553a"/><text x="280" y="97" fill="#ffffff" font-weight="bold">SAT</text>
<rect x="230" y="135" width="100" height="34" rx="8" fill="#e8553a"/><text x="280" y="157" fill="#ffffff" font-weight="bold">3-SAT</text>
<rect x="25" y="200" width="140" height="34" rx="8" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="95" y="222">Independent set</text>
<rect x="215" y="200" width="130" height="34" rx="8" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="280" y="222">Subset sum</text>
<rect x="405" y="200" width="130" height="34" rx="8" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="470" y="222">3-colouring</text>
<rect x="12" y="265" width="90" height="34" rx="8" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="57" y="287">Clique</text>
<rect x="115" y="265" width="120" height="34" rx="8" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="175" y="287">Vertex cover</text>
<rect x="250" y="265" width="170" height="34" rx="8" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="335" y="287">Partition, knapsack</text>
<rect x="95" y="330" width="155" height="34" rx="8" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="172" y="352">Hamiltonian cycle</text>
<rect x="330" y="330" width="130" height="34" rx="8" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="395" y="352">TSP (decision)</text>
</g></svg>
```

## Look-alike pairs: one easy, one hard

Many NP-complete problems have a twin in P that differs by one small change. Exams love these pairs.

| In P | NP-complete |
|---|---|
| 2-SAT (two literals per clause): implication graph, linear time | 3-SAT |
| Euler circuit (every **edge** once): check degrees are even | Hamiltonian cycle (every **vertex** once) |
| Shortest simple path | Longest simple path |
| 2-colouring (is the graph bipartite?) | 3-colouring, even for planar graphs |
| Minimum cut | Maximum cut |
| Vertex cover on bipartite graphs and trees | Vertex cover on general graphs |
| Clique of a **fixed** size, such as 3 or 4: $O(n^k)$ | Clique of size $k$ given in the input |
| Linear programming | Integer linear programming |
| Subset sum with numbers written in unary | Subset sum with numbers written in binary |

The last row needs care. Here is the textbook dynamic program:

```python
def subset_sum(A, T):
    reach = {0}                      # sums we can make so far
    for a in A:
        reach |= {s + a for s in reach if s + a <= T}
    return T in reach

print(subset_sum([3, 34, 4, 12, 5, 2], 9))    # 4 + 5
print(subset_sum([3, 34, 4, 12, 5, 2], 30))
```

It prints `True` then `False`. The set `reach` holds at most $T + 1$ sums, so the time is $O(nT)$. That *looks* polynomial, but $T$ is a **number**, and the input holds only about $\log_2 T$ bits for it. A 60-bit target makes $T$ about $10^{18}$, so $O(nT)$ is exponential in the input length. This is called **pseudo-polynomial** time. Subset sum and knapsack are "weakly" NP-complete: hard only when the numbers are huge. If the numbers are written in unary (so $T$ takes $T$ symbols), the same algorithm is genuinely polynomial in the input length.

## co-NP and the problems beyond NP

The **complement** of a problem swaps yes and no. **co-NP** is the class of problems whose complements are in NP: problems where every **no** instance has a short checkable proof. Examples: UNSAT (is this formula unsatisfiable?) and TAUTOLOGY (is it true under every assignment?), both **co-NP-complete**. The certificate for a "no" to TAUTOLOGY is one falsifying assignment.

Facts worth knowing:

- $\mathrm{P} \subseteq \mathrm{NP} \cap \text{co-NP}$, because P is closed under complement: flip the answer of a polynomial algorithm.
- If $\mathrm{P} = \mathrm{NP}$ then $\mathrm{NP} = \text{co-NP}$. The converse is not known.
- If any NP-complete problem is in co-NP, then $\mathrm{NP} = \text{co-NP}$. That is why nobody expects short proofs of unsatisfiability.
- Factoring in decision form ("does $N$ have a factor below $k$?") is in $\mathrm{NP} \cap \text{co-NP}$: the prime factorisation certifies both yes and no answers. It is not believed to be NP-complete.
- **Ladner's theorem** (1975): if $\mathrm{P} \neq \mathrm{NP}$, there are problems in NP that are neither in P nor NP-complete. Graph isomorphism is the usual suspected example; László Babai announced a quasi-polynomial algorithm for it in 2015.

**NP-hard does not mean in NP.** The halting problem is NP-hard but undecidable. The reduction from SAT: given a formula $\varphi$, build a program that tries every assignment of $\varphi$, halts if it finds a satisfying one, and loops forever otherwise. Writing that program down takes polynomial time (running it does not, but the reduction never runs it), and it halts exactly when $\varphi$ is satisfiable. Optimisation versions ("find the largest clique") are also called NP-hard; they are not yes/no problems, so they cannot be in NP at all.

## Worked examples, easy to hard

**Example 1 (reading the definitions).** $A$ is NP-complete, $B$ is in NP, and $A \le_p B$. What can you say about $B$?

$B$ is in NP, and every NP problem reduces to $A$, hence (chaining) to $B$. So **$B$ is NP-complete**. If instead you were told $B \le_p A$, you would learn only that $B$ is in NP, which you knew.

**Example 2 (the fixed-size trap).** Is "does $G$ contain a clique on 4 vertices?" NP-complete?

No. Try all $\binom{n}{4}$ sets of four vertices and check six edges in each: $O(n^4)$, **polynomial, so it is in P**. For $n = 1000$ that is 41,417,124,750 sets, slow but polynomial. CLIQUE is hard only when $k$ is part of the input and may grow with $n$.

**Example 3 (vertex cover from independent set).** A graph on 10 vertices has an independent set of size 6. What vertex cover does that give?

The other $10 - 6 = $ **4 vertices form a vertex cover**, since any edge missing them would have both ends in the independent set.

**Example 4 (a padding reduction).** DOUBLE-SAT asks: does $\varphi$ have **at least two** satisfying assignments? Show it is NP-complete.

In NP: the certificate is two different assignments, checked in polynomial time. Reduction from SAT: map $\varphi$ to $\varphi' = \varphi \land (y \lor \lnot y)$ with a new variable $y$. If $\varphi$ has a satisfying assignment, extending it with $y = 0$ and with $y = 1$ gives two for $\varphi'$. If $\varphi'$ has two (or even one), dropping $y$ gives one for $\varphi$. **So DOUBLE-SAT is NP-complete.**

**Example 5 (graduate-exam level).** HALF-CLIQUE asks whether a graph on $n$ vertices ($n$ even) has a clique of size $n/2$. Prove it NP-complete.

In NP: the certificate is the clique. Reduce from CLIQUE $(G, k)$ with $G$ on $n$ vertices:

- If $k = n/2$, output $G$.
- If $k < n/2$, add $m = n - 2k$ new vertices joined to every vertex, old and new. The new graph has $2n - 2k$ vertices, so half is $n - k$. A $k$-clique of $G$ plus all $m$ new vertices is a clique of size $k + n - 2k = n - k$. Conversely, a clique of size $n - k$ contains at most $m$ new vertices, so at least $n - k - m = k$ old ones, and those form a $k$-clique in $G$.
- If $k > n/2$, add $m = 2k - n$ isolated vertices. Half of the $2k$ vertices is $k$. An isolated vertex can't sit in a clique of size $k \ge 2$, so a $k$-clique of the new graph lies inside $G$, and the converse is immediate.

The new graph has fewer than $2n$ vertices and is built in polynomial time. **HALF-CLIQUE is NP-complete.**

## Shortcuts and traps

- **Direction.** To show $B$ is hard, reduce a known hard problem **to** $B$. Reducing $B$ to SAT only shows $B$ is in NP.
- **Both directions of the iff.** A map that sends yes to yes but might also send some no to yes is not a reduction.
- **The reduction must be polynomial.** Solving the problem by brute force inside $f$ is cheating.
- **Fixed parameters make problems easy.** A clique of size 5, a vertex cover of size 3, 2-SAT: all polynomial.
- **Pseudo-polynomial is not polynomial.** $O(nW)$ for knapsack does not prove $\mathrm{P} = \mathrm{NP}$.
- **"NP" is not "non-polynomial"**, and P is inside NP. A problem being in NP says it is *easy to check*, not that it is hard.
- **NP-hard problems need not be in NP**: the halting problem, optimisation versions, and problems complete for EXP.
- **If $\mathrm{P} = \mathrm{NP}$**, every problem in P except the two trivial ones (the empty language and the language of all strings) becomes NP-complete, because a reduction can solve the input itself and output a fixed yes or no instance.
- **Edge vs vertex.** Euler (edges) is easy, Hamilton (vertices) is hard. Read which one the question says.
- **"No polynomial algorithm is known"** is the honest status of every NP-complete problem. Never write that one has been proved impossible.

## Test yourself

<details><summary>1. True or false: if A reduces to B in polynomial time and B is NP-complete, then A is NP-complete.</summary>

**False.** It only shows $A$ is in NP (and no harder than $B$). For instance, any problem in P reduces to SAT. Hardness flows **from** $A$ **to** $B$, not back.
</details>

<details><summary>2. 2-SAT is in P and 3-SAT is NP-complete. Does the clause-splitting trick also reduce 3-SAT to 2-SAT?</summary>

No. Each piece of a split clause keeps at least one original literal and needs a new variable on each side to link it to its neighbours, so the middle pieces have three literals; you can't get down to two. If 3-SAT reduced to 2-SAT, then $\mathrm{P} = \mathrm{NP}$, since 2-SAT is solved in linear time with the implication graph and strongly connected components.
</details>

<details><summary>3. The knapsack DP runs in O(nW) time. Why doesn't this prove P = NP?</summary>

The capacity $W$ takes only about $\log_2 W$ bits to write down, so $O(nW)$ is exponential in the input length. It is **pseudo-polynomial**: fast only when the numbers are small.
</details>

<details><summary>4. A graph on 12 vertices has a vertex cover of size 5. What does that say about independent sets?</summary>

The remaining $12 - 5 = 7$ vertices form an **independent set of size 7**: an edge between two of them would not be covered.
</details>

<details><summary>5. Show that the halting problem is NP-hard. Is it NP-complete?</summary>

Map a formula $\varphi$ to a program that tries every assignment and halts if one satisfies $\varphi$, looping otherwise. The program is written down in polynomial time and halts exactly when $\varphi$ is satisfiable, so SAT $\le_p$ HALT and HALT is NP-hard. It is **not** NP-complete: it is undecidable, so it isn't in NP.
</details>

<details><summary>6. If someone proves that TAUTOLOGY is in NP, what follows?</summary>

TAUTOLOGY is co-NP-complete, so every co-NP problem reduces to it and would lie in NP, giving $\text{co-NP} \subseteq \mathrm{NP}$, and by taking complements $\mathrm{NP} = \text{co-NP}$. It would **not** by itself give $\mathrm{P} = \mathrm{NP}$.
</details>

<details><summary>7. Is deciding whether a graph has an Euler circuit NP-complete?</summary>

Not unless $\mathrm{P} = \mathrm{NP}$. A graph has an Euler circuit exactly when every vertex has even degree and all edges lie in one connected component, which is checked in **linear time**, so the problem is in P.
</details>
