---
slug: topological-spaces
title: Topological spaces: open sets, continuity, compactness and connectedness
subject: Topology
unit: Topological spaces
exams: tifr, cmi, imsc
level: Intermediate to exam level
summary: Work with topologies, bases, continuous maps, products and quotients, and decide quickly whether a space is Hausdorff, compact or connected, using the handful of counterexamples that TIFR, CMI and NBHM questions are built on.
refs:
  - MIT OpenCourseWare 18.901: Introduction to Topology | https://ocw.mit.edu/courses/18-901-introduction-to-topology-fall-2004/
  - Wikipedia: Topological space | https://en.wikipedia.org/wiki/Topological_space
  - Wikipedia: Compact space | https://en.wikipedia.org/wiki/Compact_space
  - Wikipedia: Topologist's sine curve | https://en.wikipedia.org/wiki/Topologist%27s_sine_curve
sims:
  - surfaces | Möbius band, torus and Klein bottle in 3D
---

## Nearness without a ruler

Draw a circle on a balloon and blow the balloon up. Distances change, but some things do not: the circle still separates the balloon into an inside and an outside, and a point near the circle is still near it. Topology studies exactly the properties that survive stretching and bending without tearing.

To do that we need a notion of "near" that does not use distance. Here is the trick. In the real line, a set $U$ is **open** if every point of $U$ has a little interval around it that stays inside $U$. Continuity, limits and convergence can all be phrased using open sets alone: $x_n \to x$ means every open set containing $x$ eventually contains all the $x_n$. So we forget the distance and keep only the list of open sets. That list is a **topology**.

> A topology is a decision about which sets count as "open". Everything else (closure, limits, continuity, compactness) is defined from that list.

This lesson assumes you have met open and closed sets in $\mathbb{R}$. If metric spaces are new, read [metric spaces and compactness](/lessons/metric-spaces-compactness) alongside.

## The definition, with small examples

A **topology** on a set $X$ is a collection $\mathcal{T}$ of subsets of $X$ such that

1. $\varnothing \in \mathcal{T}$ and $X \in \mathcal{T}$;
2. any union (finite or infinite) of members of $\mathcal{T}$ is in $\mathcal{T}$;
3. any **finite** intersection of members of $\mathcal{T}$ is in $\mathcal{T}$.

The members of $\mathcal{T}$ are the **open sets**; their complements are the **closed sets**. Why only finite intersections? Because in $\mathbb{R}$ the open intervals $(-1/n, 1/n)$ have intersection $\{0\}$, which is not open. The axioms copy what is true in $\mathbb{R}$.

```figure Three collections of subsets of X = {a, b, c}, with ∅ and X always included. Only the first passes both tests: in the others, a union or an intersection of two open sets falls outside the list.
<svg viewBox="0 0 560 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three collections of subsets of the set a, b, c: the first is a topology, the second misses a union, the third misses an intersection">
<rect width="560" height="230" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="middle">
<text x="100" y="40" font-weight="bold" font-size="15" fill="#15803d">a topology</text><rect x="22" y="62" width="156" height="110" rx="12" fill="none" stroke="#64748b" stroke-width="2"/><text x="166" y="80" fill="#64748b">X</text><rect x="34" y="88" width="90" height="70" rx="10" fill="#15803d" fill-opacity="0.12" stroke="#15803d" stroke-width="2"/><rect x="41" y="98" width="30" height="50" rx="8" fill="#2a3bd1" fill-opacity="0.12" stroke="#2a3bd1" stroke-width="2"/><circle cx="56" cy="130" r="4" fill="#1b2160"/><text x="56" y="120">a</text><circle cx="101" cy="130" r="4" fill="#1b2160"/><text x="101" y="120">b</text><circle cx="146" cy="130" r="4" fill="#1b2160"/><text x="146" y="120">c</text><text x="100" y="196" font-size="13">open: ∅, {a}, {a,b}, X</text><text x="100" y="214" font-size="13"></text>
<text x="285" y="40" font-weight="bold" font-size="15" fill="#e8553a">not a topology</text><rect x="207" y="62" width="156" height="110" rx="12" fill="none" stroke="#64748b" stroke-width="2"/><text x="351" y="80" fill="#64748b">X</text><rect x="226" y="98" width="30" height="50" rx="8" fill="#2a3bd1" fill-opacity="0.12" stroke="#2a3bd1" stroke-width="2"/><rect x="271" y="98" width="30" height="50" rx="8" fill="#2a3bd1" fill-opacity="0.12" stroke="#2a3bd1" stroke-width="2"/><circle cx="241" cy="130" r="4" fill="#1b2160"/><text x="241" y="120">a</text><circle cx="286" cy="130" r="4" fill="#1b2160"/><text x="286" y="120">b</text><circle cx="331" cy="130" r="4" fill="#1b2160"/><text x="331" y="120">c</text><text x="285" y="196" font-size="13">{a} ∪ {b} = {a,b}</text><text x="285" y="214" font-size="13">is missing</text>
<text x="470" y="40" font-weight="bold" font-size="15" fill="#e8553a">not a topology</text><rect x="392" y="62" width="156" height="110" rx="12" fill="none" stroke="#64748b" stroke-width="2"/><text x="536" y="80" fill="#64748b">X</text><rect x="404" y="90" width="88" height="58" rx="10" fill="#e8553a" fill-opacity="0.10" stroke="#e8553a" stroke-width="2"/><rect x="450" y="100" width="88" height="58" rx="10" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="2"/><circle cx="426" cy="130" r="4" fill="#1b2160"/><text x="426" y="120">a</text><circle cx="471" cy="130" r="4" fill="#1b2160"/><text x="471" y="120">b</text><circle cx="516" cy="130" r="4" fill="#1b2160"/><text x="516" y="120">c</text><text x="470" y="196" font-size="13">{a,b} ∩ {b,c} = {b}</text><text x="470" y="214" font-size="13">is missing</text>
</g></svg>
```

Small sets are good for practice. On a two-point set $\{a, b\}$ there are exactly **4** topologies: $\{\varnothing, X\}$, $\{\varnothing, \{a\}, X\}$, $\{\varnothing, \{b\}, X\}$ and the full power set. On a three-point set there are **29** (a short program that tests every collection of subsets confirms this).

The examples you must know:

| Name | Open sets | Remember it for |
|---|---|---|
| Discrete | every subset | everything is continuous out of it |
| Indiscrete | only $\varnothing$ and $X$ | everything is continuous into it |
| Cofinite on an infinite $X$ | $\varnothing$ and sets with finite complement | compact, connected, not Hausdorff |
| Usual topology on $\mathbb{R}$ | unions of open intervals | the model case |
| Sorgenfrey line $\mathbb{R}_\ell$ | unions of intervals $[a, b)$ | finer than usual, disconnected |
| Sierpiński space | $\varnothing, \{1\}, \{0, 1\}$ on $\{0, 1\}$ | smallest space that is not Hausdorff and not indiscrete |

Given a subset $A$, its **interior** $A^\circ$ is the largest open set inside $A$ (the union of all open sets inside $A$), and its **closure** $\overline{A}$ is the smallest closed set containing $A$ (the intersection of all closed sets containing $A$). A point $x$ lies in $\overline{A}$ exactly when every open set containing $x$ meets $A$. For example $\overline{\mathbb{Q}} = \mathbb{R}$ and $\mathbb{Q}^\circ = \varnothing$ in the usual topology. If $\overline{A} = X$, $A$ is **dense**.

When $\mathcal{T}_1 \subseteq \mathcal{T}_2$ we say $\mathcal{T}_2$ is **finer** (more open sets) and $\mathcal{T}_1$ is **coarser**.

## Bases: describing a topology economically

Nobody lists every open set of $\mathbb{R}$. We say "unions of open intervals" instead. That is the idea of a basis.

A collection $\mathcal{B}$ of subsets of $X$ is a **basis** if

- **(B1)** every point of $X$ lies in some $B \in \mathcal{B}$, and
- **(B2)** whenever $x \in B_1 \cap B_2$ with $B_1, B_2 \in \mathcal{B}$, there is a $B_3 \in \mathcal{B}$ with $x \in B_3 \subseteq B_1 \cap B_2$.

The topology it **generates**: $U$ is open if for every $x \in U$ there is a $B \in \mathcal{B}$ with $x \in B \subseteq U$. Equivalently, the open sets are the unions of basis elements.

Why (B2)? Without it, the intersection of two open sets could fail to be open. With it, if $x \in U \cap V$, pick basis sets $x \in B_1 \subseteq U$ and $x \in B_2 \subseteq V$; then (B2) gives $x \in B_3 \subseteq U \cap V$, so $U \cap V$ is open. Unions are open by definition, and $X$ is open by (B1).

**Comparing topologies through bases.** $\mathcal{T}'$ (basis $\mathcal{B}'$) is finer than $\mathcal{T}$ (basis $\mathcal{B}$) exactly when: for every $B \in \mathcal{B}$ and $x \in B$ there is a $B' \in \mathcal{B}'$ with $x \in B' \subseteq B$.

Apply it to the Sorgenfrey line. Any open interval $(a, b)$ containing $x$ contains $[x, b)$, so $\mathbb{R}_\ell$ is finer than the usual topology. But $[0, 1)$ contains no open interval around $0$, so it is strictly finer.

In a metric space the open balls form a basis, and the topology they generate is the **metric topology**. Different metrics can give the same topology: on $\mathbb{R}^2$ the round metric and the taxicab metric do, because every round ball contains a small diamond with the same centre and vice versa.

A **subbasis** is any collection whose finite intersections form a basis. The rays $(-\infty, a)$ and $(a, \infty)$ form a subbasis for the usual topology on $\mathbb{R}$, since $(a, \infty) \cap (-\infty, b) = (a, b)$.

## Continuous maps and homeomorphisms

A map $f : X \to Y$ between topological spaces is **continuous** if $f^{-1}(V)$ is open in $X$ for every open $V$ in $Y$. It is enough to check this for $V$ in a basis (or a subbasis) of $Y$, because preimages respect unions and intersections.

Three equivalent forms are worth having:

1. preimages of closed sets are closed (take complements: $f^{-1}(Y \setminus C) = X \setminus f^{-1}(C)$);
2. $f(\overline{A}) \subseteq \overline{f(A)}$ for every $A \subseteq X$;
3. for each $x$ and each open $V \ni f(x)$, there is an open $U \ni x$ with $f(U) \subseteq V$.

For $X, Y \subseteq \mathbb{R}$ with the usual topology, form 3 is the familiar $\varepsilon$–$\delta$ definition.

Two quick facts that settle many exam questions: **every** map out of a discrete space is continuous, and **every** map into an indiscrete space is continuous. Continuity is easier when the domain has many open sets or the target has few.

A **homeomorphism** is a continuous bijection whose inverse is also continuous. Homeomorphic spaces are the same space as far as topology can tell. For example $(-1, 1) \to \mathbb{R}$, $x \mapsto \tan(\pi x / 2)$, is a homeomorphism, so a bounded open interval and the whole line are topologically identical. Boundedness is not a topological property.

The inverse really can fail to be continuous. The map $f : [0, 2\pi) \to S^1$, $f(t) = (\cos t, \sin t)$, is a continuous bijection. But $[0, \pi)$ is open in $[0, 2\pi)$ while its image, the upper half circle including $(1, 0)$ and excluding $(-1, 0)$, is not open in $S^1$: every arc around $(1, 0)$ dips below the axis. So $f^{-1}$ is not continuous. (Later, compactness explains why: $S^1$ is compact, $[0, 2\pi)$ is not.)

A property preserved by homeomorphisms is a **topological property**: compactness, connectedness, being Hausdorff, the number of components, and how many pieces you get by removing a point.

## New spaces from old: subspaces, products, quotients

**Subspace.** For $A \subseteq X$, the open sets of $A$ are the sets $A \cap U$ with $U$ open in $X$. So $[0, 1/2)$ is open in $[0, 1]$, since it equals $[0, 1] \cap (-1, 1/2)$, though it is not open in $\mathbb{R}$. Always say *open in what*.

**Product.** On $X \times Y$ the **product topology** has basis $\{U \times V : U \text{ open in } X,\ V \text{ open in } Y\}$. The projections are continuous, and a map $t \mapsto (f(t), g(t))$ into $X \times Y$ is continuous exactly when $f$ and $g$ are.

For an infinite product $\prod_\alpha X_\alpha$ the product topology uses basis sets $\prod U_\alpha$ where $U_\alpha = X_\alpha$ for **all but finitely many** $\alpha$. If you allow every factor to be restricted you get the **box topology**, which is finer and badly behaved. In $\mathbb{R}^\omega$ with the box topology, the diagonal map $t \mapsto (t, t, t, \dots)$ is not continuous: the preimage of the box $\prod_n (-1/n, 1/n)$ is $\{0\}$, which is not open in $\mathbb{R}$. Each coordinate is continuous, so the coordinate test fails in the box topology. This is why the product topology is the right one.

**Quotient.** Let $\sim$ be an equivalence relation on $X$ and $q : X \to X/{\sim}$ send each point to its class. A set $V$ in $X/{\sim}$ is open exactly when $q^{-1}(V)$ is open in $X$. This is the finest topology making $q$ continuous. Its key property: a map $g : X/{\sim} \to Z$ is continuous if and only if $g \circ q$ is continuous.

Gluing the ends of $[0, 1]$ ($0 \sim 1$) gives a circle: the map $g([t]) = (\cos 2\pi t, \sin 2\pi t)$ is a well-defined continuous bijection from a compact space to a Hausdorff one, hence a homeomorphism (proved in the compactness section). Gluing the edges of a square gives the surfaces below.

```figure Edge gluings of a square. Matching arrows on both pairs gives a torus; reversing one pair gives a Klein bottle; reversing both gives the projective plane. Gluing only the sides, with a twist, gives a Möbius band.
<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four squares with arrows on their edges showing how gluing makes a torus, a Möbius band, a Klein bottle and the projective plane">
<rect width="560" height="240" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="middle">
<line x1="27" y1="50" x2="113" y2="50" stroke="#e8553a" stroke-width="3"/><line x1="27" y1="136" x2="113" y2="136" stroke="#e8553a" stroke-width="3"/><polygon points="64.0,44 76.0,50 64.0,56" fill="#e8553a"/><polygon points="64.0,130 76.0,136 64.0,142" fill="#e8553a"/><text x="70.0" y="38">a</text><text x="70.0" y="160">a</text><line x1="27" y1="50" x2="27" y2="136" stroke="#2a3bd1" stroke-width="3"/><line x1="113" y1="50" x2="113" y2="136" stroke="#2a3bd1" stroke-width="3"/><polygon points="21,94.5 27,82.5 33,94.5" fill="#2a3bd1"/><polygon points="21,103.5 27,91.5 33,103.5" fill="#2a3bd1"/><polygon points="107,94.5 113,82.5 119,94.5" fill="#2a3bd1"/><polygon points="107,103.5 113,91.5 119,103.5" fill="#2a3bd1"/><text x="12" y="98.0">b</text><text x="128" y="98.0">b</text><text x="70.0" y="192" font-weight="bold" font-size="15">Torus</text>
<line x1="163" y1="50" x2="249" y2="50" stroke="#64748b" stroke-width="2" stroke-dasharray="5 4"/><line x1="163" y1="136" x2="249" y2="136" stroke="#64748b" stroke-width="2" stroke-dasharray="5 4"/><line x1="163" y1="50" x2="163" y2="136" stroke="#2a3bd1" stroke-width="3"/><line x1="249" y1="50" x2="249" y2="136" stroke="#2a3bd1" stroke-width="3"/><polygon points="157,94.5 163,82.5 169,94.5" fill="#2a3bd1"/><polygon points="157,103.5 163,91.5 169,103.5" fill="#2a3bd1"/><polygon points="243,82.5 249,94.5 255,82.5" fill="#2a3bd1"/><polygon points="243,91.5 249,103.5 255,91.5" fill="#2a3bd1"/><text x="148" y="98.0">b</text><text x="264" y="98.0">b</text><text x="206.0" y="192" font-weight="bold" font-size="15">Möbius band</text>
<line x1="299" y1="50" x2="385" y2="50" stroke="#e8553a" stroke-width="3"/><line x1="299" y1="136" x2="385" y2="136" stroke="#e8553a" stroke-width="3"/><polygon points="336.0,44 348.0,50 336.0,56" fill="#e8553a"/><polygon points="336.0,130 348.0,136 336.0,142" fill="#e8553a"/><text x="342.0" y="38">a</text><text x="342.0" y="160">a</text><line x1="299" y1="50" x2="299" y2="136" stroke="#2a3bd1" stroke-width="3"/><line x1="385" y1="50" x2="385" y2="136" stroke="#2a3bd1" stroke-width="3"/><polygon points="293,94.5 299,82.5 305,94.5" fill="#2a3bd1"/><polygon points="293,103.5 299,91.5 305,103.5" fill="#2a3bd1"/><polygon points="379,82.5 385,94.5 391,82.5" fill="#2a3bd1"/><polygon points="379,91.5 385,103.5 391,91.5" fill="#2a3bd1"/><text x="284" y="98.0">b</text><text x="400" y="98.0">b</text><text x="342.0" y="192" font-weight="bold" font-size="15">Klein bottle</text>
<line x1="435" y1="50" x2="521" y2="50" stroke="#e8553a" stroke-width="3"/><line x1="435" y1="136" x2="521" y2="136" stroke="#e8553a" stroke-width="3"/><polygon points="472.0,44 484.0,50 472.0,56" fill="#e8553a"/><polygon points="484.0,130 472.0,136 484.0,142" fill="#e8553a"/><text x="478.0" y="38">a</text><text x="478.0" y="160">a</text><line x1="435" y1="50" x2="435" y2="136" stroke="#2a3bd1" stroke-width="3"/><line x1="521" y1="50" x2="521" y2="136" stroke="#2a3bd1" stroke-width="3"/><polygon points="429,94.5 435,82.5 441,94.5" fill="#2a3bd1"/><polygon points="429,103.5 435,91.5 441,103.5" fill="#2a3bd1"/><polygon points="515,82.5 521,94.5 527,82.5" fill="#2a3bd1"/><polygon points="515,91.5 521,103.5 527,91.5" fill="#2a3bd1"/><text x="420" y="98.0">b</text><text x="536" y="98.0">b</text><text x="478.0" y="192" font-weight="bold" font-size="15">Projective plane</text>
<text x="280" y="226" font-size="13" fill="#55608f">Glue edges with the same letter, arrows agreeing. Dashed edges stay free.</text>
</g></svg>
```

Quotients can destroy nice properties. The **line with two origins** is two copies of $\mathbb{R}$ glued at every point except $0$. Every open set around one origin meets every open set around the other, so the space is not Hausdorff, even though each copy of $\mathbb{R}$ inside it is.

## Hausdorff spaces: when limits are unique

$X$ is **Hausdorff** if any two distinct points have disjoint open neighbourhoods. Every metric space is Hausdorff: for $x \ne y$ with $d = d(x, y)$, the balls of radius $d/2$ are disjoint by the triangle inequality.

**Limits are unique in a Hausdorff space.** Suppose $x_n \to x$ and $x_n \to y$ with $x \ne y$. Take disjoint open $U \ni x$, $V \ni y$. Eventually all $x_n$ lie in $U$, and eventually all lie in $V$, so some $x_n$ lies in $U \cap V = \varnothing$. Contradiction.

Without Hausdorff, strange things happen. In the cofinite topology on $\mathbb{R}$, the sequence $x_n = n$ converges to **every** real number $p$: an open set containing $p$ misses only finitely many reals, so it contains all but finitely many terms. The cofinite topology is not Hausdorff, since two non-empty open sets have finite complements and so always meet.

In a Hausdorff space every single point is closed, hence every finite set is closed. Subspaces and products of Hausdorff spaces are Hausdorff. Quotients need not be, as the line with two origins shows.

## Compactness

An **open cover** of $X$ is a collection of open sets whose union is $X$. $X$ is **compact** if every open cover has a finite subcover. A subset is compact if it is compact as a subspace.

The open interval $(0, 1)$ is not compact: the cover by $(1/n, 1)$, $n \ge 2$, has no finite subcover, since finitely many of them only cover $(1/N, 1)$. The set $\mathbb{R}$ is not compact: the cover by $(-n, n)$ has none either.

**Theorem.** $[0, 1]$ is compact.

*Proof.* Let $\mathcal{U}$ be an open cover. Let $S$ be the set of $x \in [0, 1]$ such that $[0, x]$ is covered by finitely many members of $\mathcal{U}$. Then $0 \in S$, so $s = \sup S$ exists. Some $U \in \mathcal{U}$ contains $s$, and since $U$ is open in $[0, 1]$ there is $\varepsilon > 0$ with $(s - \varepsilon, s + \varepsilon) \cap [0, 1] \subseteq U$. Pick $x \in S$ with $x > s - \varepsilon$. Finitely many sets cover $[0, x]$; add $U$ and they cover $[0, t]$ where $t = \min(s + \varepsilon/2, 1)$. So $t \in S$, and $t \le s$. That forces $t = 1$, so $s = 1$ and $1 \in S$: the whole of $[0, 1]$ has a finite subcover. ∎

The workhorse theorems all have short proofs.

1. **A closed subset $C$ of a compact space $X$ is compact.** Cover $C$ by sets $U_\alpha \cap C$ with $U_\alpha$ open in $X$. The $U_\alpha$ together with $X \setminus C$ cover $X$; take a finite subcover; drop $X \setminus C$. ∎
2. **A compact subset $K$ of a Hausdorff space $X$ is closed.** Fix $x \notin K$. For each $y \in K$ choose disjoint open $U_y \ni x$, $V_y \ni y$. The $V_y$ cover $K$, so finitely many $V_{y_1}, \dots, V_{y_n}$ do. Then $U = U_{y_1} \cap \dots \cap U_{y_n}$ is open, contains $x$, and misses $V_{y_1} \cup \dots \cup V_{y_n} \supseteq K$. So $X \setminus K$ is open. ∎
3. **The continuous image of a compact space is compact.** If $f : X \to Y$ is continuous and $\{V_\alpha\}$ covers $f(X)$, then $\{f^{-1}(V_\alpha)\}$ covers $X$; a finite subcover of that gives a finite subcover of $f(X)$. ∎
4. **Extreme values.** A continuous $f : X \to \mathbb{R}$ on a compact $X$ attains a maximum and a minimum, because $f(X)$ is a compact subset of $\mathbb{R}$, hence closed and bounded, and so contains its sup and inf.
5. **A continuous bijection $f$ from a compact space $X$ to a Hausdorff space $Y$ is a homeomorphism.** We show $f$ maps closed sets to closed sets, which says $f^{-1}$ is continuous. If $C$ is closed in $X$, it is compact by 1, $f(C)$ is compact by 3, and $f(C)$ is closed in $Y$ by 2. ∎

Two results we state without proof. **Heine–Borel:** a subset of $\mathbb{R}^n$ is compact if and only if it is closed and bounded. **Tychonoff:** any product of compact spaces is compact in the product topology. Heine–Borel fails in general metric spaces: in an infinite set with the discrete metric, the whole space is closed and bounded but not compact.

Useful consequences for matrix groups (think of $n \times n$ matrices as $\mathbb{R}^{n^2}$): $O(n)$ is compact, because $A^{T}A = I$ is a closed condition and every column is a unit vector, so all entries lie in $[-1, 1]$. $SL_2(\mathbb{R})$ is closed but unbounded (it contains $\operatorname{diag}(t, 1/t)$ for all $t > 0$), so it is not compact.

## Connectedness

$X$ is **connected** if it is not the union of two disjoint non-empty open sets. Equivalently, the only subsets that are both open and closed (**clopen**) are $\varnothing$ and $X$.

**Theorem.** $[a, b]$ is connected.

*Proof.* Suppose $[a, b] = U \cup V$ with $U, V$ disjoint, non-empty and open in $[a, b]$, and say $a \in U$. Let $s = \sup\{x \in [a, b] : [a, x] \subseteq U\}$. As $U$ is open and contains $a$, $s > a$. If $s \in V$, openness of $V$ gives $\delta > 0$ with $(s - \delta, s] \subseteq V$; but by the choice of $s$ there is $x \in (s - \delta, s)$ with $[a, x] \subseteq U$, so $x \in U \cap V$, impossible. So $s \in U$. If $s < b$, openness of $U$ gives $[a, s + \delta] \subseteq U$ for small $\delta$, contradicting the choice of $s$. So $s = b$ and $[a, b] \subseteq U$, making $V$ empty. Contradiction. ∎

The same argument shows every interval is connected, and conversely a subset of $\mathbb{R}$ that is not an interval is disconnected (if $a < c < b$ with $a, b \in A$, $c \notin A$, then $A \cap (-\infty, c)$ and $A \cap (c, \infty)$ separate $A$).

- **Continuous images of connected spaces are connected:** a separation of $f(X)$ pulls back to a separation of $X$. With $X = [a, b]$ and $Y = \mathbb{R}$ this is the **intermediate value theorem**.
- **The closure of a connected set is connected.** If $\overline{A} = U \cup V$ were a separation, the connected set $A$ would lie inside one piece, say $U$; then $A \subseteq \overline{A} \setminus V$, which is closed, so $\overline{A} \subseteq \overline{A} \setminus V$ and $V = \varnothing$.
- **Path-connected implies connected.** $X$ is path-connected if any two points are joined by a continuous $\gamma : [0, 1] \to X$. If $X = U \cup V$ were a separation with $u \in U$, $v \in V$, a path from $u$ to $v$ would give the separation $\gamma^{-1}(U) \cup \gamma^{-1}(V)$ of $[0, 1]$.

The converse of the last point is false, and the standard counterexample deserves a picture.

```figure The topologist's sine curve. The blue graph is path-connected; adding the coral segment, its set of limit points on the y-axis, keeps the space connected, but no path can cross from the segment onto the curve.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graph of sin of one over x for x between 0 and 1, oscillating faster near zero, with the vertical segment at x equals 0 drawn in coral">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="60" y1="150" x2="545" y2="150" stroke="#64748b" stroke-width="1"/>
<line x1="70" y1="50" x2="545" y2="50" stroke="#64748b" stroke-width="1" stroke-dasharray="3 4"/>
<line x1="70" y1="250" x2="545" y2="250" stroke="#64748b" stroke-width="1" stroke-dasharray="3 4"/>
<polyline points="73.8,91.9 73.8,98.6 73.8,105.5 73.8,112.8 73.8,120.3 73.8,127.9 73.8,135.7 73.9,143.6 73.9,151.6 73.9,159.5 73.9,167.4 73.9,175.1 73.9,182.7 73.9,190.1 73.9,197.2 73.9,204.1 73.9,210.6 73.9,216.7 73.9,222.4 73.9,227.6 73.9,232.4 73.9,236.6 73.9,240.3 73.9,243.4 73.9,246.0 73.9,247.9 73.9,249.2 73.9,249.9 73.9,249.9 73.9,249.4 73.9,248.2 73.9,246.4 73.9,243.9 73.9,240.9 73.9,237.3 73.9,233.2 73.9,228.5 73.9,223.4 73.9,217.8 73.9,211.7 73.9,205.3 73.9,198.5 73.9,191.4 73.9,184.1 73.9,176.5 74.0,168.8 74.0,160.9 74.0,153.0 74.0,145.1 74.0,137.2 74.0,129.3 74.0,121.6 74.0,114.1 74.0,106.8 74.0,99.8 74.0,93.1 74.0,86.8 74.0,80.8 74.0,75.3 74.0,70.3 74.0,65.7 74.0,61.7 74.0,58.3 74.0,55.4 74.0,53.1 74.0,51.5 74.0,50.4 74.0,50.0 74.0,50.2 74.0,51.1 74.0,52.5 74.0,54.6 74.0,57.3 74.0,60.5 74.0,64.4 74.0,68.7 74.0,73.6 74.0,79.0 74.0,84.8 74.0,91.0 74.0,97.6 74.1,104.5 74.1,111.7 74.1,119.2 74.1,126.8 74.1,134.6 74.1,142.5 74.1,150.4 74.1,158.3 74.1,166.2 74.1,174.0 74.1,181.6 74.1,189.0 74.1,196.2 74.1,203.1 74.1,209.6 74.1,215.8 74.1,221.6 74.1,226.9 74.1,231.7 74.1,236.0 74.1,239.8 74.1,243.0 74.1,245.6 74.1,247.6 74.1,249.1 74.1,249.8 74.1,250.0 74.1,249.5 74.1,248.4 74.1,246.7 74.1,244.3 74.1,241.4 74.1,237.9 74.1,233.8 74.1,229.2 74.2,224.2 74.2,218.6 74.2,212.6 74.2,206.2 74.2,199.5 74.2,192.5 74.2,185.1 74.2,177.6 74.2,169.9 74.2,162.1 74.2,154.2 74.2,146.2 74.2,138.3 74.2,130.5 74.2,122.8 74.2,115.2 74.2,107.9 74.2,100.8 74.2,94.1 74.2,87.7 74.2,81.7 74.2,76.1 74.2,71.0 74.2,66.4 74.2,62.3 74.2,58.8 74.2,55.8 74.2,53.4 74.2,51.7 74.2,50.5 74.2,50.0 74.2,50.1 74.2,50.9 74.3,52.3 74.3,54.3 74.3,56.8 74.3,60.0 74.3,63.8 74.3,68.1 74.3,72.9 74.3,78.2 74.3,83.9 74.3,90.1 74.3,96.6 74.3,103.5 74.3,110.6 74.3,118.0 74.3,125.7 74.3,133.4 74.3,141.3 74.3,149.2 74.3,157.2 74.3,165.0 74.3,172.8 74.3,180.5 74.3,187.9 74.3,195.2 74.3,202.1 74.3,208.7 74.3,214.9 74.3,220.8 74.3,226.1 74.3,231.0 74.3,235.4 74.4,239.3 74.4,242.6 74.4,245.3 74.4,247.4 74.4,248.9 74.4,249.8 74.4,250.0 74.4,249.6 74.4,248.6 74.4,247.0 74.4,244.7 74.4,241.9 74.4,238.4 74.4,234.5 74.4,230.0 74.4,224.9 74.4,219.5 74.4,213.5 74.4,207.2 74.4,200.5 74.4,193.5 74.4,186.2 74.4,178.7 74.4,171.0 74.4,163.2 74.4,155.3 74.4,147.4 74.4,139.5 74.4,131.6 74.4,123.9 74.5,116.3 74.5,108.9 74.5,101.8 74.5,95.0 74.5,88.6 74.5,82.5 74.5,76.9 74.5,71.7 74.5,67.0 74.5,62.9 74.5,59.2 74.5,56.2 74.5,53.7 74.5,51.9 74.5,50.7 74.5,50.1 74.5,50.1 74.5,50.7 74.5,52.0 74.5,53.9 74.5,56.4 74.5,59.5 74.5,63.2 74.5,67.4 74.5,72.1 74.5,77.3 74.5,83.0 74.5,89.1 74.5,95.6 74.6,102.4 74.6,109.6 74.6,116.9 74.6,124.5 74.6,132.3 74.6,140.1 74.6,148.1 74.6,156.0 74.6,163.9 74.6,171.7 74.6,179.4 74.6,186.9 74.6,194.1 74.6,201.1 74.6,207.8 74.6,214.0 74.6,219.9 74.6,225.4 74.6,230.4 74.6,234.8 74.6,238.8 74.6,242.1 74.6,244.9 74.6,247.1 74.6,248.7 74.6,249.7 74.6,250.0 74.7,249.7 74.7,248.8 74.7,247.2 74.7,245.1 74.7,242.3 74.7,239.0 74.7,235.1 74.7,230.6 74.7,225.7 74.7,220.3 74.7,214.4 74.7,208.2 74.7,201.5 74.7,194.6 74.7,187.3 74.7,179.8 74.7,172.2 74.7,164.4 74.7,156.5 74.7,148.6 74.7,140.6 74.7,132.8 74.7,125.0 74.7,117.4 74.7,110.0 74.7,102.9 74.8,96.0 74.8,89.5 74.8,83.4 74.8,77.7 74.8,72.4 74.8,67.7 74.8,63.4 74.8,59.7 74.8,56.6 74.8,54.1 74.8,52.1 74.8,50.8 74.8,50.1 74.8,50.0 74.8,50.6 74.8,51.8 74.8,53.6 74.8,56.0 74.8,59.0 74.8,62.6 74.8,66.7 74.8,71.4 74.8,76.5 74.8,82.2 74.8,88.2 74.9,94.6 74.9,101.4 74.9,108.5 74.9,115.8 74.9,123.4 74.9,131.1 74.9,139.0 74.9,146.9 74.9,154.8 74.9,162.7 74.9,170.6 74.9,178.3 74.9,185.8 74.9,193.1 74.9,200.1 74.9,206.8 74.9,213.1 74.9,219.1 74.9,224.6 74.9,229.7 74.9,234.2 74.9,238.2 74.9,241.7 74.9,244.5 75.0,246.8 75.0,248.5 75.0,249.6 75.0,250.0 75.0,249.8 75.0,249.0 75.0,247.5 75.0,245.4 75.0,242.8 75.0,239.5 75.0,235.7 75.0,231.3 75.0,226.5 75.0,221.1 75.0,215.3 75.0,209.1 75.0,202.5 75.0,195.6 75.0,188.4 75.0,181.0 75.0,173.3 75.0,165.5 75.0,157.7 75.0,149.7 75.1,141.8 75.1,133.9 75.1,126.1 75.1,118.5 75.1,111.1 75.1,103.9 75.1,97.0 75.1,90.5 75.1,84.3 75.1,78.5 75.1,73.2 75.1,68.3 75.1,64.0 75.1,60.2 75.1,57.0 75.1,54.4 75.1,52.4 75.1,51.0 75.1,50.2 75.1,50.0 75.1,50.5 75.1,51.6 75.2,53.3 75.2,55.6 75.2,58.6 75.2,62.1 75.2,66.1 75.2,70.7 75.2,75.8 75.2,81.3 75.2,87.3 75.2,93.7 75.2,100.4 75.2,107.4 75.2,114.7 75.2,122.3 75.2,130.0 75.2,137.8 75.2,145.7 75.2,153.7 75.2,161.6 75.2,169.4 75.2,177.1 75.3,184.7 75.3,192.0 75.3,199.1 75.3,205.8 75.3,212.2 75.3,218.2 75.3,223.8 75.3,228.9 75.3,233.6 75.3,237.7 75.3,241.2 75.3,244.2 75.3,246.5 75.3,248.3 75.3,249.4 75.3,250.0 75.3,249.9 75.3,249.1 75.3,247.8 75.3,245.8 75.3,243.2 75.4,240.0 75.4,236.3 75.4,232.0 75.4,227.2 75.4,221.9 75.4,216.2 75.4,210.0 75.4,203.5 75.4,196.6 75.4,189.5 75.4,182.1 75.4,174.5 75.4,166.7 75.4,158.8 75.4,150.9 75.4,143.0 75.4,135.1 75.4,127.3 75.4,119.6 75.4,112.2 75.5,104.9 75.5,98.0 75.5,91.4 75.5,85.2 75.5,79.3 75.5,73.9 75.5,69.0 75.5,64.6 75.5,60.8 75.5,57.5 75.5,54.8 75.5,52.6 75.5,51.1 75.5,50.3 75.5,50.0 75.5,50.4 75.5,51.4 75.5,53.0 75.5,55.3 75.6,58.1 75.6,61.5 75.6,65.5 75.6,70.0 75.6,75.0 75.6,80.5 75.6,86.4 75.6,92.7 75.6,99.4 75.6,106.4 75.6,113.7 75.6,121.2 75.6,128.8 75.6,136.7 75.6,144.6 75.6,152.5 75.6,160.4 75.6,168.3 75.6,176.0 75.7,183.6 75.7,190.9 75.7,198.1 75.7,204.9 75.7,211.3 75.7,217.4 75.7,223.0 75.7,228.2 75.7,232.9 75.7,237.1 75.7,240.7 75.7,243.8 75.7,246.2 75.7,248.1 75.7,249.3 75.7,249.9 75.7,249.9 75.8,249.3 75.8,248.0 75.8,246.1 75.8,243.6 75.8,240.5 75.8,236.9 75.8,232.7 75.8,227.9 75.8,222.7 75.8,217.1 75.8,211.0 75.8,204.5 75.8,197.7 75.8,190.5 75.8,183.2 75.8,175.6 75.8,167.8 75.8,160.0 75.9,152.1 75.9,144.1 75.9,136.2 75.9,128.4 75.9,120.7 75.9,113.2 75.9,106.0 75.9,99.0 75.9,92.3 75.9,86.0 75.9,80.1 75.9,74.7 75.9,69.7 75.9,65.2 75.9,61.3 75.9,57.9 76.0,55.1 76.0,52.9 76.0,51.3 76.0,50.3 76.0,50.0 76.0,50.3 76.0,51.2 76.0,52.7 76.0,54.9 76.0,57.6 76.0,61.0 76.0,64.9 76.0,69.3 76.0,74.2 76.0,79.6 76.0,85.5 76.1,91.8 76.1,98.4 76.1,105.3 76.1,112.6 76.1,120.0 76.1,127.7 76.1,135.5 76.1,143.4 76.1,151.3 76.1,159.3 76.1,167.1 76.1,174.9 76.1,182.5 76.1,189.9 76.1,197.0 76.1,203.9 76.2,210.4 76.2,216.5 76.2,222.2 76.2,227.5 76.2,232.3 76.2,236.5 76.2,240.2 76.2,243.4 76.2,245.9 76.2,247.8 76.2,249.2 76.2,249.9 76.2,250.0 76.2,249.4 76.2,248.2 76.3,246.4 76.3,244.0 76.3,241.0 76.3,237.4 76.3,233.3 76.3,228.7 76.3,223.5 76.3,217.9 76.3,211.9 76.3,205.5 76.3,198.7 76.3,191.6 76.3,184.3 76.3,176.7 76.3,169.0 76.4,161.1 76.4,153.2 76.4,145.3 76.4,137.4 76.4,129.6 76.4,121.9 76.4,114.3 76.4,107.0 76.4,100.0 76.4,93.3 76.4,86.9 76.4,81.0 76.4,75.5 76.4,70.4 76.5,65.9 76.5,61.8 76.5,58.4 76.5,55.5 76.5,53.2 76.5,51.5 76.5,50.4 76.5,50.0 76.5,50.2 76.5,51.0 76.5,52.5 76.5,54.5 76.5,57.2 76.6,60.4 76.6,64.2 76.6,68.6 76.6,73.5 76.6,78.8 76.6,84.6 76.6,90.8 76.6,97.4 76.6,104.3 76.6,111.5 76.6,118.9 76.6,126.6 76.6,134.4 76.6,142.2 76.7,150.2 76.7,158.1 76.7,166.0 76.7,173.7 76.7,181.4 76.7,188.8 76.7,196.0 76.7,202.9 76.7,209.5 76.7,215.6 76.7,221.4 76.7,226.7 76.7,231.6 76.8,235.9 76.8,239.7 76.8,242.9 76.8,245.6 76.8,247.6 76.8,249.0 76.8,249.8 76.8,250.0 76.8,249.5 76.8,248.4 76.8,246.7 76.8,244.4 76.9,241.5 76.9,238.0 76.9,234.0 76.9,229.4 76.9,224.3 76.9,218.8 76.9,212.8 76.9,206.4 76.9,199.7 76.9,192.7 76.9,185.4 76.9,177.8 77.0,170.1 77.0,162.3 77.0,154.4 77.0,146.5 77.0,138.5 77.0,130.7 77.0,123.0 77.0,115.4 77.0,108.1 77.0,101.0 77.0,94.3 77.0,87.9 77.1,81.8 77.1,76.3 77.1,71.1 77.1,66.5 77.1,62.4 77.1,58.9 77.1,55.9 77.1,53.5 77.1,51.7 77.1,50.6 77.1,50.0 77.1,50.1 77.2,50.9 77.2,52.2 77.2,54.2 77.2,56.8 77.2,59.9 77.2,63.7 77.2,67.9 77.2,72.7 77.2,78.0 77.2,83.7 77.2,89.9 77.3,96.4 77.3,103.3 77.3,110.4 77.3,117.8 77.3,125.4 77.3,133.2 77.3,141.1 77.3,149.0 77.3,156.9 77.3,164.8 77.3,172.6 77.4,180.3 77.4,187.7 77.4,195.0 77.4,201.9 77.4,208.5 77.4,214.8 77.4,220.6 77.4,226.0 77.4,230.9 77.4,235.3 77.5,239.2 77.5,242.5 77.5,245.2 77.5,247.3 77.5,248.8 77.5,249.7 77.5,250.0 77.5,249.6 77.5,248.6 77.5,247.0 77.5,244.8 77.6,242.0 77.6,238.6 77.6,234.6 77.6,230.1 77.6,225.1 77.6,219.6 77.6,213.7 77.6,207.4 77.6,200.7 77.6,193.7 77.7,186.5 77.7,179.0 77.7,171.3 77.7,163.5 77.7,155.6 77.7,147.6 77.7,139.7 77.7,131.8 77.7,124.1 77.8,116.5 77.8,109.2 77.8,102.0 77.8,95.2 77.8,88.8 77.8,82.7 77.8,77.0 77.8,71.9 77.8,67.1 77.8,63.0 77.9,59.3 77.9,56.3 77.9,53.8 77.9,51.9 77.9,50.7 77.9,50.1 77.9,50.1 77.9,50.7 77.9,52.0 78.0,53.9 78.0,56.4 78.0,59.4 78.0,63.1 78.0,67.3 78.0,72.0 78.0,77.2 78.0,82.9 78.0,88.9 78.1,95.4 78.1,102.2 78.1,109.3 78.1,116.7 78.1,124.3 78.1,132.0 78.1,139.9 78.1,147.8 78.1,155.8 78.2,163.7 78.2,171.5 78.2,179.2 78.2,186.6 78.2,193.9 78.2,200.9 78.2,207.6 78.2,213.9 78.2,219.8 78.3,225.2 78.3,230.2 78.3,234.7 78.3,238.6 78.3,242.0 78.3,244.9 78.3,247.1 78.3,248.7 78.4,249.6 78.4,250.0 78.4,249.7 78.4,248.8 78.4,247.3 78.4,245.1 78.4,242.4 78.4,239.1 78.5,235.2 78.5,230.8 78.5,225.9 78.5,220.4 78.5,214.6 78.5,208.3 78.5,201.7 78.5,194.8 78.6,187.5 78.6,180.1 78.6,172.4 78.6,164.6 78.6,156.7 78.6,148.8 78.6,140.9 78.6,133.0 78.7,125.2 78.7,117.6 78.7,110.2 78.7,103.1 78.7,96.2 78.7,89.7 78.7,83.6 78.7,77.8 78.8,72.6 78.8,67.8 78.8,63.5 78.8,59.8 78.8,56.7 78.8,54.1 78.8,52.2 78.9,50.8 78.9,50.1 78.9,50.0 78.9,50.6 78.9,51.8 78.9,53.5 78.9,55.9 78.9,58.9 79.0,62.5 79.0,66.6 79.0,71.3 79.0,76.4 79.0,82.0 79.0,88.0 79.0,94.4 79.1,101.2 79.1,108.3 79.1,115.6 79.1,123.2 79.1,130.9 79.1,138.7 79.1,146.7 79.2,154.6 79.2,162.5 79.2,170.3 79.2,178.0 79.2,185.6 79.2,192.9 79.2,199.9 79.3,206.6 79.3,213.0 79.3,218.9 79.3,224.5 79.3,229.5 79.3,234.1 79.4,238.1 79.4,241.6 79.4,244.5 79.4,246.8 79.4,248.5 79.4,249.5 79.4,250.0 79.5,249.8 79.5,249.0 79.5,247.6 79.5,245.5 79.5,242.8 79.5,239.6 79.6,235.8 79.6,231.5 79.6,226.6 79.6,221.3 79.6,215.5 79.6,209.3 79.6,202.7 79.7,195.8 79.7,188.6 79.7,181.2 79.7,173.5 79.7,165.8 79.7,157.9 79.8,150.0 79.8,142.0 79.8,134.1 79.8,126.4 79.8,118.7 79.8,111.3 79.9,104.1 79.9,97.2 79.9,90.6 79.9,84.4 79.9,78.7 79.9,73.3 80.0,68.5 80.0,64.1 80.0,60.3 80.0,57.1 80.0,54.5 80.0,52.4 80.1,51.0 80.1,50.2 80.1,50.0 80.1,50.5 80.1,51.5 80.2,53.2 80.2,55.6 80.2,58.5 80.2,61.9 80.2,66.0 80.2,70.5 80.3,75.6 80.3,81.1 80.3,87.1 80.3,93.5 80.3,100.2 80.4,107.2 80.4,114.5 80.4,122.1 80.4,129.8 80.4,137.6 80.4,145.5 80.5,153.4 80.5,161.3 80.5,169.2 80.5,176.9 80.5,184.5 80.6,191.8 80.6,198.9 80.6,205.6 80.6,212.1 80.6,218.1 80.7,223.7 80.7,228.8 80.7,233.4 80.7,237.5 80.7,241.1 80.8,244.1 80.8,246.5 80.8,248.3 80.8,249.4 80.8,250.0 80.9,249.9 80.9,249.1 80.9,247.8 80.9,245.8 80.9,243.3 81.0,240.1 81.0,236.4 81.0,232.1 81.0,227.4 81.0,222.1 81.1,216.4 81.1,210.2 81.1,203.7 81.1,196.8 81.2,189.7 81.2,182.3 81.2,174.7 81.2,166.9 81.2,159.0 81.3,151.1 81.3,143.2 81.3,135.3 81.3,127.5 81.3,119.8 81.4,112.4 81.4,105.1 81.4,98.2 81.4,91.6 81.5,85.3 81.5,79.5 81.5,74.1 81.5,69.2 81.6,64.7 81.6,60.9 81.6,57.6 81.6,54.8 81.6,52.7 81.7,51.2 81.7,50.3 81.7,50.0 81.7,50.4 81.8,51.4 81.8,53.0 81.8,55.2 81.8,58.0 81.9,61.4 81.9,65.4 81.9,69.8 81.9,74.8 82.0,80.3 82.0,86.2 82.0,92.5 82.0,99.2 82.1,106.2 82.1,113.4 82.1,120.9 82.1,128.6 82.2,136.4 82.2,144.3 82.2,152.3 82.2,160.2 82.3,168.0 82.3,175.8 82.3,183.4 82.3,190.7 82.4,197.9 82.4,204.7 82.4,211.1 82.4,217.2 82.5,222.9 82.5,228.1 82.5,232.8 82.6,237.0 82.6,240.6 82.6,243.7 82.6,246.2 82.7,248.0 82.7,249.3 82.7,249.9 82.7,249.9 82.8,249.3 82.8,248.0 82.8,246.2 82.9,243.7 82.9,240.6 82.9,237.0 82.9,232.8 83.0,228.1 83.0,222.9 83.0,217.2 83.1,211.2 83.1,204.7 83.1,197.9 83.2,190.8 83.2,183.4 83.2,175.8 83.2,168.1 83.3,160.2 83.3,152.3 83.3,144.4 83.4,136.5 83.4,128.6 83.4,121.0 83.5,113.5 83.5,106.2 83.5,99.2 83.6,92.5 83.6,86.2 83.6,80.3 83.6,74.8 83.7,69.9 83.7,65.4 83.7,61.4 83.8,58.0 83.8,55.2 83.8,53.0 83.9,51.4 83.9,50.4 83.9,50.0 84.0,50.3 84.0,51.2 84.0,52.7 84.1,54.8 84.1,57.5 84.1,60.9 84.2,64.7 84.2,69.1 84.3,74.1 84.3,79.5 84.3,85.3 84.4,91.6 84.4,98.2 84.4,105.1 84.5,112.4 84.5,119.8 84.5,127.5 84.6,135.3 84.6,143.2 84.6,151.1 84.7,159.0 84.7,166.9 84.8,174.7 84.8,182.3 84.8,189.7 84.9,196.8 84.9,203.7 84.9,210.2 85.0,216.3 85.0,222.1 85.1,227.3 85.1,232.1 85.1,236.4 85.2,240.1 85.2,243.3 85.3,245.8 85.3,247.8 85.3,249.1 85.4,249.9 85.4,250.0 85.5,249.4 85.5,248.3 85.6,246.5 85.6,244.1 85.6,241.1 85.7,237.6 85.7,233.4 85.8,228.8 85.8,223.7 85.8,218.1 85.9,212.1 85.9,205.7 86.0,198.9 86.0,191.8 86.1,184.5 86.1,176.9 86.2,169.2 86.2,161.4 86.2,153.5 86.3,145.5 86.3,137.6 86.4,129.8 86.4,122.1 86.5,114.5 86.5,107.2 86.6,100.2 86.6,93.5 86.7,87.1 86.7,81.2 86.8,75.6 86.8,70.6 86.9,66.0 86.9,62.0 87.0,58.5 87.0,55.6 87.1,53.3 87.1,51.6 87.2,50.5 87.2,50.0 87.3,50.2 87.3,51.0 87.4,52.4 87.4,54.5 87.5,57.1 87.5,60.3 87.6,64.1 87.6,68.5 87.7,73.3 87.7,78.6 87.8,84.4 87.9,90.6 87.9,97.2 88.0,104.1 88.0,111.3 88.1,118.7 88.1,126.3 88.2,134.1 88.2,142.0 88.3,149.9 88.4,157.9 88.4,165.7 88.5,173.5 88.5,181.2 88.6,188.6 88.7,195.8 88.7,202.7 88.8,209.3 88.8,215.5 88.9,221.3 89.0,226.6 89.0,231.5 89.1,235.8 89.1,239.6 89.2,242.8 89.3,245.5 89.3,247.5 89.4,249.0 89.5,249.8 89.5,250.0 89.6,249.5 89.7,248.5 89.7,246.8 89.8,244.5 89.9,241.6 89.9,238.1 90.0,234.1 90.1,229.5 90.1,224.5 90.2,218.9 90.3,213.0 90.4,206.6 90.4,199.9 90.5,192.9 90.6,185.6 90.7,178.1 90.7,170.4 90.8,162.5 90.9,154.6 90.9,146.7 91.0,138.8 91.1,130.9 91.2,123.2 91.3,115.6 91.3,108.3 91.4,101.2 91.5,94.5 91.6,88.0 91.7,82.0 91.7,76.4 91.8,71.3 91.9,66.6 92.0,62.5 92.1,58.9 92.2,56.0 92.2,53.6 92.3,51.8 92.4,50.6 92.5,50.0 92.6,50.1 92.7,50.8 92.8,52.2 92.8,54.1 92.9,56.7 93.0,59.8 93.1,63.5 93.2,67.8 93.3,72.6 93.4,77.8 93.5,83.5 93.6,89.7 93.7,96.2 93.8,103.1 93.9,110.2 94.0,117.6 94.1,125.2 94.2,133.0 94.3,140.8 94.4,148.8 94.5,156.7 94.6,164.6 94.7,172.4 94.8,180.0 94.9,187.5 95.0,194.7 95.1,201.7 95.2,208.3 95.3,214.6 95.5,220.4 95.6,225.8 95.7,230.8 95.8,235.2 95.9,239.1 96.0,242.4 96.1,245.1 96.3,247.3 96.4,248.8 96.5,249.7 96.6,250.0 96.8,249.6 96.9,248.7 97.0,247.1 97.1,244.9 97.3,242.0 97.4,238.7 97.5,234.7 97.6,230.2 97.8,225.2 97.9,219.8 98.0,213.9 98.2,207.6 98.3,200.9 98.5,193.9 98.6,186.7 98.7,179.2 98.9,171.5 99.0,163.7 99.2,155.8 99.3,147.8 99.5,139.9 99.6,132.1 99.8,124.3 99.9,116.7 100.1,109.4 100.2,102.2 100.4,95.4 100.6,89.0 100.7,82.9 100.9,77.2 101.1,72.0 101.2,67.3 101.4,63.1 101.6,59.4 101.7,56.4 101.9,53.9 102.1,52.0 102.3,50.7 102.4,50.1 102.6,50.1 102.8,50.7 103.0,51.9 103.2,53.8 103.4,56.3 103.6,59.3 103.8,63.0 104.0,67.1 104.2,71.8 104.4,77.0 104.6,82.7 104.8,88.8 105.0,95.2 105.2,102.0 105.4,109.1 105.6,116.5 105.9,124.1 106.1,131.8 106.3,139.7 106.5,147.6 106.8,155.5 107.0,163.4 107.2,171.3 107.5,178.9 107.7,186.4 108.0,193.7 108.2,200.7 108.5,207.4 108.7,213.7 109.0,219.6 109.3,225.1 109.5,230.1 109.8,234.6 110.1,238.5 110.4,241.9 110.6,244.8 110.9,247.0 111.2,248.6 111.5,249.6 111.8,250.0 112.1,249.7 112.4,248.9 112.7,247.3 113.1,245.2 113.4,242.5 113.7,239.2 114.0,235.3 114.4,230.9 114.7,226.0 115.1,220.6 115.4,214.8 115.8,208.5 116.1,201.9 116.5,195.0 116.9,187.8 117.3,180.3 117.7,172.6 118.0,164.8 118.4,156.9 118.9,149.0 119.3,141.1 119.7,133.2 120.1,125.5 120.6,117.8 121.0,110.4 121.5,103.3 121.9,96.4 122.4,89.9 122.9,83.7 123.4,78.0 123.9,72.7 124.4,67.9 124.9,63.7 125.4,59.9 125.9,56.8 126.5,54.2 127.0,52.2 127.6,50.9 128.2,50.1 128.8,50.0 129.4,50.6 130.0,51.7 130.6,53.5 131.3,55.9 131.9,58.8 132.6,62.4 133.3,66.5 134.0,71.1 134.7,76.2 135.4,81.8 136.1,87.8 136.9,94.2 137.7,101.0 138.5,108.1 139.3,115.4 140.2,123.0 141.0,130.7 141.9,138.5 142.8,146.4 143.7,154.4 144.7,162.3 145.6,170.1 146.6,177.8 147.7,185.3 148.7,192.7 149.8,199.7 150.9,206.4 152.1,212.8 153.3,218.8 154.5,224.3 155.7,229.4 157.0,233.9 158.3,238.0 159.7,241.5 161.1,244.4 162.6,246.7 164.1,248.4 165.6,249.5 167.2,250.0 168.9,249.8 170.6,249.0 172.4,247.6 174.2,245.6 176.1,242.9 178.1,239.7 180.2,235.9 182.3,231.6 184.5,226.8 186.8,221.4 189.2,215.7 191.7,209.5 194.4,202.9 197.1,196.0 199.9,188.8 202.9,181.4 206.0,173.8 209.3,166.0 212.7,158.1 216.3,150.2 220.1,142.3 224.1,134.4 228.3,126.6 232.8,119.0 237.5,111.5 242.5,104.3 247.8,97.4 253.4,90.8 259.4,84.6 265.8,78.8 272.6,73.5 280.0,68.6 287.9,64.3 296.4,60.4 305.6,57.2 315.6,54.5 326.4,52.5 338.3,51.0 351.3,50.2 365.7,50.0 381.6,50.4 399.3,51.5 419.1,53.2 441.5,55.5 467.0,58.4 496.2,61.8 530.0,65.9" fill="none" stroke="#2a3bd1" stroke-width="1.3"/>
<line x1="70" y1="50" x2="70" y2="250" stroke="#e8553a" stroke-width="4"/>
<text x="48" y="55" text-anchor="middle">1</text><text x="46" y="255" text-anchor="middle">−1</text><text x="530" y="170" text-anchor="middle">x = 1</text>
<text x="300" y="34" text-anchor="middle">blue: y = sin(1/x) for 0 &lt; x ≤ 1, a connected curve</text>
<text x="300" y="278" text-anchor="middle">coral: the segment x = 0, −1 ≤ y ≤ 1, which the curve piles up on</text>
</g></svg>
```

Let $S = \{(x, \sin(1/x)) : 0 < x \le 1\}$ and $T = \overline{S} = S \cup (\{0\} \times [-1, 1])$. $S$ is the continuous image of $(0, 1]$, so connected, and $T$ is connected as its closure. Suppose a path $\gamma(t) = (x(t), y(t))$ in $T$ ran from $(0, 0)$ to a point of $S$. Let $t_0 = \sup\{t : x(t) = 0\}$; by continuity $x(t_0) = 0$, and $x(t) > 0$ for $t > t_0$. For any $\delta > 0$, $x$ takes every value in $(0, x(t_0 + \delta)]$ on $(t_0, t_0 + \delta]$ (intermediate values), so it hits points $1/(2k\pi + \pi/2)$ and $1/(2k\pi + 3\pi/2)$ where $y = 1$ and $y = -1$. So $y$ is not continuous at $t_0$, a contradiction. $T$ is connected but **not path-connected**.

The maximal connected subsets of $X$ are its **components**; they partition $X$ and are closed. In $\mathbb{Q}$ every component is a single point (between any two rationals sits an irrational to split them), so $\mathbb{Q}$ is **totally disconnected** though no point of it is open.

**Removing points** is the cheapest way to prove two spaces are not homeomorphic. A homeomorphism $X \to Y$ restricts to a homeomorphism $X \setminus \{p\} \to Y \setminus \{f(p)\}$. $\mathbb{R}$ minus a point is disconnected; $\mathbb{R}^2$ minus a point is path-connected. So $\mathbb{R} \not\cong \mathbb{R}^2$.

## Worked examples

**Example 1 (generating a topology).** On $X = \{1, 2, 3, 4\}$, find the smallest topology containing $\{1\}$ and $\{2, 3\}$.

It must contain $\varnothing$, $X$, the two sets, their union $\{1, 2, 3\}$ and their intersection $\varnothing$. The collection $\{\varnothing, \{1\}, \{2, 3\}, \{1, 2, 3\}, X\}$ is already closed under unions and intersections, so it is the answer: **5 open sets**.

**Example 2 (continuity depends on the topologies).** Is $f(x) = -x$ continuous from $\mathbb{R}_\ell$ to $\mathbb{R}_\ell$?

Test a basis set: $f^{-1}([a, b)) = (-b, -a]$. Is it open in $\mathbb{R}_\ell$? It would need some $[-a, -a + \varepsilon) \subseteq (-b, -a]$, which fails. **Not continuous.** But the identity $\mathbb{R}_\ell \to \mathbb{R}$ is continuous (the domain is finer), and the identity $\mathbb{R} \to \mathbb{R}_\ell$ is not.

**Example 3 (which sets are compact?).** In $\mathbb{R}$ or $\mathbb{R}^2$:

- $K = \{0\} \cup \{1/n : n \ge 1\}$: **compact**. Any open set containing $0$ contains all but finitely many $1/n$; cover those finitely many with one set each.
- $\mathbb{Q} \cap [0, 1]$: **not compact**, since it is not closed in $\mathbb{R}$ ($\sqrt2/2$ is a limit point outside it).
- $\{(x, y) : x^2 + y^4 = 1\}$: **compact**, closed (zero set of a continuous function) and bounded ($|x|, |y| \le 1$).

**Example 4 (images).** Is there a continuous surjection $[0, 1] \to (0, 1)$? **No**: the image would be compact, and $(0, 1)$ is not. Is there one $(0, 1) \to [0, 1]$? **Yes**: $f(x) = |\sin 2\pi x|$ is continuous, $f(1/4) = 1$, $f(1/2) = 0$, so by intermediate values every number in $[0, 1]$ is taken.

**Example 5 (no injection from the circle).** Show that no continuous $f : S^1 \to \mathbb{R}$ is one-to-one.

Let $g(\theta) = f(e^{i\theta}) - f(e^{i(\theta + \pi)})$. Then $g$ is continuous and $g(\theta + \pi) = -g(\theta)$. If $g(0) = 0$ we are done; otherwise $g(0)$ and $g(\pi)$ have opposite signs, so $g$ vanishes somewhere in $(0, \pi)$. Either way two antipodal points have the same value, so **$f$ is not injective**. (A different idea, removing one point, shows $S^1 \not\cong [0, 1]$: see question 5.)

**Example 6 (TIFR style, components).** How many connected components does $X = \{A \in M_2(\mathbb{R}) : A^2 = I\}$ have?

From $A^2 = I$ the minimal polynomial divides $x^2 - 1$, so $A = I$, $A = -I$, or $A$ is diagonalisable with eigenvalues $1$ and $-1$, which means trace $0$. The trace is continuous and takes only the values $2, -2, 0$ on $X$, so the three types lie in different clopen pieces. The first two are single points. A trace-zero matrix $\begin{pmatrix} a & b \\ c & -a \end{pmatrix}$ satisfies $A^2 = (a^2 + bc)I$, so the third piece is $a^2 + bc = 1$. Put $b = u + v$, $c = u - v$: it becomes $a^2 + u^2 - v^2 = 1$, a hyperboloid of one sheet, which is path-connected (each horizontal slice $v = $ const is a circle, and the slices vary continuously). So **3 components**.

## A gallery of counterexamples

Most "true or false" questions are answered by one of these spaces. Learn what each one breaks.

| Space | What it shows |
|---|---|
| Cofinite topology on $\mathbb{R}$ | compact and connected but not Hausdorff; sequences have many limits |
| Sorgenfrey line $\mathbb{R}_\ell$ | $[a, \infty)$ is clopen, so disconnected; $[0, 1]$ is not compact in it |
| $[0, 2\pi) \to S^1$ | a continuous bijection need not be a homeomorphism |
| Topologist's sine curve | connected but not path-connected |
| $\mathbb{Q}$ | totally disconnected but no point is open |
| Line with two origins | a quotient of Hausdorff spaces need not be Hausdorff |
| Box topology on $\mathbb{R}^\omega$ | continuous coordinates do not give a continuous map |
| Infinite discrete metric space | closed and bounded but not compact |

Why is $[0, 1]$ not compact in $\mathbb{R}_\ell$? The cover by $[0, 1 - 1/n)$ for $n \ge 2$ together with $[1, 2)$ has no finite subcover.

## Shortcuts and traps

- **Open in what?** $[0, 1/2)$ is open in $[0, 1]$ but not in $\mathbb{R}$. Many wrong answers come from forgetting the ambient space.
- **Continuity test:** check preimages of basis sets only. If the domain is discrete, or the target indiscrete, stop: the map is continuous.
- **Compact into Hausdorff:** a continuous bijection from compact to Hausdorff is automatically a homeomorphism. Use it for every quotient-equals-familiar-space question.
- **To prove two spaces differ**, compare compactness, connectedness, number of components, and what happens when you remove one or two points. $(0, 1)$ and $[0, 1)$ differ because removing $0$ from $[0, 1)$ leaves it connected, while removing any point of $(0, 1)$ disconnects it.
- **Matrix groups:** $\det$ is continuous, so $GL_n(\mathbb{R})$ splits into $\det > 0$ and $\det < 0$ and is disconnected. $O(n)$ is compact with two components. $GL_n(\mathbb{C})$ is connected (stated; the complement of the zero set of $\det$ in $\mathbb{C}^{n^2}$ is path-connected).
- **Trap:** "closed and bounded implies compact" is a theorem about $\mathbb{R}^n$ only.
- **Trap:** a compact set need not be closed if the space is not Hausdorff. In the cofinite topology on $\mathbb{R}$ every subset is compact, including the non-closed set $\mathbb{N}$.
- **Trap:** a union of connected sets is connected only if they share a point (or overlap in a chain).

For a hands-on feel for quotient surfaces, turn the Möbius band and the torus around in the 3D model listed with this lesson, then try the [complex analysis lesson](/lessons/complex-analysis), where connectedness of domains matters for the identity theorem.

## Test yourself

<details><summary>1. In the cofinite topology on the real line, is the space Hausdorff, compact, connected?</summary>

**Not Hausdorff, compact, connected.** Two non-empty open sets have finite complements, so they always meet: no two points can be separated, and no separation into disjoint open sets exists. For compactness, any one non-empty open set misses only finitely many points; add one set for each of them.
</details>

<details><summary>2. Is the Sorgenfrey line connected?</summary>

**No.** $[0, \infty) = \bigcup_n [0, n)$ is open, and its complement $(-\infty, 0) = \bigcup_n [-n, 0)$ is open too. So $[0, \infty)$ is a non-trivial clopen set.
</details>

<details><summary>3. Can a continuous function map the closed interval from 0 to 1 onto the whole real line?</summary>

**No.** The image of a compact set is compact, hence bounded, and $\mathbb{R}$ is unbounded.
</details>

<details><summary>4. How many topologies are there on a two-point set, and how many up to homeomorphism?</summary>

**4** topologies: indiscrete, discrete, $\{\varnothing, \{a\}, X\}$ and $\{\varnothing, \{b\}, X\}$. The last two are homeomorphic by swapping $a$ and $b$, so there are **3** up to homeomorphism.
</details>

<details><summary>5. Is the closed unit interval homeomorphic to the circle?</summary>

**No.** Removing the point $1/2$ disconnects $[0, 1]$, but removing any one point from $S^1$ leaves an arc, which is connected.
</details>

<details><summary>6. Let X be compact and Y Hausdorff. Must a continuous bijection from X onto Y have a continuous inverse? Give the reason in one line.</summary>

**Yes.** Closed sets in $X$ are compact, their images are compact, and compact sets in a Hausdorff space are closed. So $f$ maps closed sets to closed sets, which is continuity of $f^{-1}$.
</details>

<details><summary>7. Is the set of invertible 2 by 2 real matrices with positive determinant and all entries integers compact?</summary>

**No.** It contains $\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$ for every integer $n$, so it is unbounded in $\mathbb{R}^4$, and compact subsets of $\mathbb{R}^4$ are bounded.
</details>
