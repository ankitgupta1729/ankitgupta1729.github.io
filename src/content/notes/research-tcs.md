---
title: "Theoretical CS — Discrete maths, automata and algorithms"
---

## Counting
- **Stars and bars:** $n$ alike items to $k$ people in $\binom{n+k-1}{k-1}$ ways.
- **Onto functions** by inclusion–exclusion: $\sum_j(-1)^j\binom kj(k-j)^n$.
- **Catalan** $\frac1{n+1}\binom{2n}n$: matched brackets, binary trees. **Bell** 1, 2, 5, 15, 52: equivalence relations.
- **Pigeonhole:** choose the boxes cleverly. $nk+1$ items in $n$ boxes put $k+1$ in one.
- **Derangements** $D_n\approx n!/e$: 0, 1, 2, 9, 44.

## Probability
- **Linearity of expectation** needs no independence. Write a count as a sum of 0–1 variables.
- **Markov:** $P(X\ge a)\le E[X]/a$. **Chebyshev:** $P(|X-\mu|\ge k\sigma)\le1/k^2$.
- **Probabilistic method:** if the average is $m$, some outcome is at least $m$.
- **Coupon collector:** $nH_n$. **Birthday:** a clash becomes likely at about $1.2\sqrt n$.

## Graphs
- Degrees add to $2|E|$, so the number of vertices of odd degree is even.
- **Tree:** connected with $n-1$ edges. There are $n^{n-2}$ labelled trees.
- **Bipartite** exactly when there is no odd cycle. **Hall:** a matching covers $A$ exactly when $|N(S)|\ge|S|$ for every $S\subseteq A$.
- **Planar:** $V-E+F=2$ when connected, and $E\le3V-6$ for simple graphs with $V\ge3$. $K_5$ and $K_{3,3}$ are not planar.
- **Euler circuit:** connected with all degrees even. For a Hamiltonian cycle no such simple test is known.
- **Triangle-free** ⇒ at most $n^2/4$ edges.

## Logic
- $p\to q\equiv\neg q\to\neg p\equiv\neg p\lor q$. The negation is $p\land\neg q$.
- $\neg\forall x\,P(x)\equiv\exists x\,\neg P(x)$. The order of mixed quantifiers matters.
- NAND alone, or NOR alone, builds everything. There are $2^{2^n}$ Boolean functions of $n$ variables.

## Automata and languages
- **Regular:** DFA = NFA = regular expression. Closed under union, intersection, complement, concatenation, star and reversal.
- **Smallest DFA:** one state for each class of strings that no ending can tell apart (Myhill–Nerode).
- **Context-free:** closed under union, concatenation and star, but not intersection or complement. Intersecting with a regular language is fine.
- **Know which is which:** $a^nb^n$ and palindromes are context-free, not regular. $a^nb^nc^n$ and $ww$ are not context-free.

## Computability and complexity
- The halting problem is recursively enumerable, not decidable. Its complement is not recursively enumerable.
- **Rice:** every non-trivial property of the language of a Turing machine is undecidable.
- **Undecidable for context-free grammars:** generates everything, equality, ambiguity. **Decidable:** membership, emptiness, finiteness.
- **In P:** 2-SAT, matching, shortest paths, primality. **NP-complete:** 3-SAT, clique, vertex cover, Hamiltonian cycle, 3-colouring, subset sum.
- To prove a problem NP-hard, reduce a known hard problem **to** it, not from it.

## Algorithms
- **Master theorem:** compare $f(n)$ with $n^{\log_ba}$. $3T(n/2)+n$ gives $n^{1.585}$.
- **Lower bounds:** comparison sorting needs $\Omega(n\log n)$. Finding both the largest and smallest takes $3n/2-2$ comparisons for even $n$.
- **Building a heap** is $O(n)$. Median in worst-case linear time is possible.
- **Shortest paths:** BFS (equal weights), Dijkstra (no negative weights), Bellman–Ford (negative weights), Floyd–Warshall (all pairs).
- **Greedy** needs an exchange argument. **Dynamic programming** needs a clear definition of the subproblem: write that sentence first.

## Writing a proof that scores
1. Say what you are proving, and by which method.
2. For an algorithm: the idea, short pseudocode, why it is right, the running time.
3. For induction, state exactly what is assumed for $n$.
4. Test your claim on the smallest case before writing it out.
