---
slug: metric-spaces-compactness
title: Metric spaces: open and closed sets, completeness, compactness and connectedness
subject: Mathematics
unit: Real analysis
exams: tifr, isi-cmi, cmi, imsc
level: First-year university to exam level
summary: Work with distances beyond the real line: open and closed sets through sequences, complete spaces and the contraction mapping theorem, the three equivalent forms of compactness in a metric space and why closed and bounded is not enough outside ℝⁿ, and how to prove a set is connected, with the examples TIFR, CMI and NBHM test.
refs:
  - MIT OpenCourseWare 18.100B: Real Analysis (metric spaces) | https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/
  - NPTEL: Real Analysis I (IIT Kanpur) | https://nptel.ac.in/courses/111104085
  - Wikipedia: Metric space | https://en.wikipedia.org/wiki/Metric_space
  - Wikipedia: Banach fixed-point theorem | https://en.wikipedia.org/wiki/Banach_fixed-point_theorem
---

## Three ways to measure the same city

A delivery rider in a city of straight streets laid out in a grid cannot fly diagonally. To get from one corner to another, they ride $|x_1 - x_2| + |y_1 - y_2|$ blocks. A drone flies straight: $\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}$. A chess king moves one square in any direction per turn, so it needs $\max(|x_1 - x_2|, |y_1 - y_2|)$ moves.

These are three different answers to "how far apart are two points?" Each is sensible, and each gives a different shape to "all points within distance 1 of the origin":

```figure The open unit ball B(0, 1) in the plane for three metrics. The shapes differ, but each contains a small copy of the others, which is why all three give the same open sets and the same convergent sequences.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Open unit balls around the origin in the plane for three metrics: a diamond for the taxicab metric, a disc for the Euclidean metric and a square for the max metric">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="11" y1="150" x2="179" y2="150" stroke="#64748b" stroke-width="1"/>
<line x1="95" y1="60" x2="95" y2="240" stroke="#64748b" stroke-width="1"/>
<polygon points="163,150 95,82 27,150 95,218" fill="#e8553a" fill-opacity="0.18" stroke="#e8553a" stroke-width="2.5" stroke-dasharray="6 4"/>
<text x="95" y="30" text-anchor="middle" font-weight="bold" fill="#e8553a">d₁ (taxicab)</text>
<text x="95" y="272" text-anchor="middle">|x|+|y| < 1</text>
<text x="167" y="166" font-size="13">1</text>
<line x1="196" y1="150" x2="364" y2="150" stroke="#64748b" stroke-width="1"/>
<line x1="280" y1="60" x2="280" y2="240" stroke="#64748b" stroke-width="1"/>
<circle cx="280" cy="150" r="68" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="2.5" stroke-dasharray="6 4"/>
<text x="280" y="30" text-anchor="middle" font-weight="bold" fill="#2a3bd1">d₂ (Euclidean)</text>
<text x="280" y="272" text-anchor="middle">x²+y² < 1</text>
<text x="352" y="166" font-size="13">1</text>
<line x1="381" y1="150" x2="549" y2="150" stroke="#64748b" stroke-width="1"/>
<line x1="465" y1="60" x2="465" y2="240" stroke="#64748b" stroke-width="1"/>
<rect x="397" y="82" width="136" height="136" fill="#15803d" fill-opacity="0.18" stroke="#15803d" stroke-width="2.5" stroke-dasharray="6 4"/>
<text x="465" y="30" text-anchor="middle" font-weight="bold" fill="#15803d">d∞ (max)</text>
<text x="465" y="272" text-anchor="middle">max(|x|,|y|) < 1</text>
<text x="537" y="166" font-size="13">1</text>
</g>
</svg>
```

Analysis on the real line used only a few facts about $|x - y|$. A **metric space** keeps exactly those facts and throws away the rest, so that the same theorems work for points in $\mathbb{R}^n$, for continuous functions, for matrices and for strings. This lesson does the metric side of the story: sequences, completeness, compactness, connectedness. The general topological versions of compactness and connectedness, and the proofs that are identical in both settings (continuous images, closed subsets of compact sets, the topologist's sine curve), are in [Topological spaces](/lessons/topological-spaces); we link to them rather than repeat them.

## Metrics, balls and open sets

A **metric** on a set $X$ is a function $d : X \times X \to [0, \infty)$ such that for all $x, y, z$:

1. $d(x, y) = 0$ if and only if $x = y$;
2. $d(x, y) = d(y, x)$;
3. $d(x, z) \le d(x, y) + d(y, z)$ (the **triangle inequality**).

Standard examples:

| Space | Metric | Notes |
|---|---|---|
| $\mathbb{R}^n$ | $d_1 = \sum |x_i - y_i|$, $d_2 = \sqrt{\sum (x_i - y_i)^2}$, $d_\infty = \max |x_i - y_i|$ | $d_\infty \le d_2 \le d_1 \le n\, d_\infty$ |
| any set $X$ | discrete: $d(x, y) = 1$ if $x \ne y$ | every set is open |
| $C[a, b]$ | $d_\infty(f, g) = \sup |f(x) - g(x)|$ | convergence = uniform convergence |
| $C[a, b]$ | $d_1(f, g) = \int_a^b |f - g|$ | a genuinely different metric |
| $\mathbb{R}$ | $\dfrac{|x - y|}{1 + |x - y|}$ | bounded by 1, same open sets as usual |

The **open ball** is $B(x, r) = \{y : d(x, y) < r\}$. A set $U$ is **open** if around each of its points there is a ball inside $U$. A set is **closed** if its complement is open.

**Open balls are open.** If $y \in B(x, r)$, put $s = r - d(x, y) > 0$. For $z \in B(y, s)$, $d(x, z) \le d(x, y) + d(y, z) < d(x, y) + s = r$. So $B(y, s) \subseteq B(x, r)$. This is the first of many uses of the triangle inequality, and the picture is worth drawing once: a small ball nestled inside a big one, with radius equal to the distance to the edge.

Unions of open sets are open, finite intersections of open sets are open; for closed sets swap "union" and "intersection". The finiteness matters: $\bigcap_n (-1/n, 1/n) = \{0\}$ is not open.

**Equivalent metrics.** In the table, $d_\infty \le d_2 \le d_1 \le n\, d_\infty$. So every $d_1$-ball contains a $d_\infty$-ball and the other way round: all three metrics on $\mathbb{R}^n$ have the same open sets. That is the content of the figure.

### Sequences do all the work

A sequence $x_n \to x$ in $X$ if $d(x_n, x) \to 0$. Limits are unique (if $x_n \to x$ and $x_n \to y$, then $d(x, y) \le d(x, x_n) + d(x_n, y) \to 0$). In a metric space you can test almost everything with sequences:

- **Closed sets.** $F$ is closed if and only if whenever $x_n \in F$ and $x_n \to x$, then $x \in F$.

  *Proof.* ($\Rightarrow$) If $x \notin F$, some ball $B(x, r)$ misses $F$ (the complement is open), so no sequence in $F$ can get within $r$ of $x$. ($\Leftarrow$) If $F$ were not closed, its complement would not be open: some $x \notin F$ has every ball $B(x, 1/n)$ meeting $F$. Pick $x_n \in F \cap B(x, 1/n)$; then $x_n \to x \notin F$. ∎

- **Closure.** The closure $\overline{A}$ (the smallest closed set containing $A$) is exactly the set of limits of sequences in $A$.
- **Continuity.** $f : X \to Y$ is continuous at $x$ if and only if $x_n \to x$ implies $f(x_n) \to f(x)$; and $f$ is continuous everywhere if and only if $f^{-1}(U)$ is open for every open $U$.

Sequences are not enough in a general topological space. That is one reason metric spaces are so pleasant.

## Completeness and the contraction mapping theorem

A sequence is **Cauchy** if $d(x_m, x_n) \to 0$ as $m, n \to \infty$: the terms crowd together. Every convergent sequence is Cauchy ($d(x_m, x_n) \le d(x_m, x) + d(x, x_n)$). A metric space is **complete** if, conversely, every Cauchy sequence converges.

- $\mathbb{R}$ is complete (this is equivalent to the least upper bound property; see [Sequences and series](/lessons/sequences-and-series)), and so is $\mathbb{R}^n$ with any of the three metrics, coordinate by coordinate.
- $\mathbb{Q}$ is not: the decimal approximations $1, 1.4, 1.41, 1.414, \dots$ to $\sqrt 2$ are Cauchy with no rational limit.
- $(0, 1]$ is not: $1/n$ is Cauchy, and its limit 0 is missing.
- $C[a, b]$ with $d_\infty$ is complete: a $d_\infty$-Cauchy sequence is uniformly Cauchy, so it converges uniformly, and a uniform limit of continuous functions is continuous. Both steps are proved in [Uniform convergence](/lessons/uniform-convergence).

Two facts connect completeness with closedness. Let $Y \subseteq X$.

1. **If $X$ is complete and $Y$ is closed, then $Y$ is complete.** A Cauchy sequence in $Y$ converges in $X$; its limit lies in $Y$ because $Y$ is closed.
2. **If $Y$ is complete, then $Y$ is closed in $X$.** If $y_n \in Y$ and $y_n \to x \in X$, then $(y_n)$ is Cauchy, so it converges to some point of $Y$; by uniqueness of limits that point is $x$.

**Completeness is not a topological property.** On $\mathbb{R}$, the metric $\rho(x, y) = |\arctan x - \arctan y|$ gives the same open sets as the usual one (arctan is a homeomorphism onto $(-\pi/2, \pi/2)$), but $x_n = n$ is $\rho$-Cauchy (as $\arctan n \to \pi/2$) and does not converge. So "complete" depends on the metric, not just on the open sets.

### The contraction mapping theorem

A map $T : X \to X$ is a **contraction** if there is $q < 1$ with $d(Tx, Ty) \le q\, d(x, y)$ for all $x, y$.

**Theorem (Banach).** A contraction on a non-empty complete metric space has exactly one fixed point $x^*$. For any start $x_0$, the iterates $x_{n+1} = T x_n$ converge to $x^*$, with $d(x_n, x^*) \le \dfrac{q^n}{1 - q}\, d(x_1, x_0)$.

*Proof.* By induction $d(x_{k+1}, x_k) \le q^k d(x_1, x_0)$. For $m > n$, the triangle inequality and a geometric sum give

$$d(x_m, x_n) \le \sum_{k=n}^{m-1} q^k d(x_1, x_0) \le \frac{q^n}{1 - q}\, d(x_1, x_0) \to 0,$$

so $(x_n)$ is Cauchy and converges to some $x^*$ by completeness. A contraction is continuous, so $x^* = \lim x_{n+1} = \lim T x_n = T x^*$. If also $Ty = y$, then $d(x^*, y) = d(Tx^*, Ty) \le q\, d(x^*, y)$, forcing $d(x^*, y) = 0$. Letting $m \to \infty$ in the display gives the error bound. ∎

Completeness is essential: $T(x) = x/2$ is a contraction of $(0, 1]$ with no fixed point there. And $q < 1$ must be uniform: $T(x) = x + 1/x$ on $[1, \infty)$ satisfies $|Tx - Ty| < |x - y|$ for $x \ne y$ but has no fixed point.

```figure Solving x = cos x by iteration. Each vertical step applies cos, each horizontal step moves back to the diagonal. Because |cos′| ≤ sin 1 < 1 on [0, 1], the steps shrink geometrically into the unique fixed point.
<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cobweb diagram: starting at 0, repeatedly applying cosine spirals in to the point where y equals cos x meets y equals x">
<rect width="560" height="320" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="70" y1="290" x2="480" y2="290" stroke="#1b2160" stroke-width="1.5"/>
<line x1="70" y1="290" x2="70" y2="20" stroke="#1b2160" stroke-width="1.5"/>
<line x1="70" y1="290" x2="470" y2="30" stroke="#64748b" stroke-width="1.5"/>
<polyline points="70.0,30.0 72.0,30.0 74.0,30.0 76.0,30.0 78.0,30.1 80.0,30.1 82.0,30.1 84.0,30.2 86.0,30.2 88.0,30.3 90.0,30.3 92.0,30.4 94.0,30.5 96.0,30.5 98.0,30.6 100.0,30.7 102.0,30.8 104.0,30.9 106.0,31.1 108.0,31.2 110.0,31.3 112.0,31.4 114.0,31.6 116.0,31.7 118.0,31.9 120.0,32.0 122.0,32.2 124.0,32.4 126.0,32.5 128.0,32.7 130.0,32.9 132.0,33.1 134.0,33.3 136.0,33.5 138.0,33.7 140.0,34.0 142.0,34.2 144.0,34.4 146.0,34.7 148.0,34.9 150.0,35.2 152.0,35.4 154.0,35.7 156.0,36.0 158.0,36.3 160.0,36.6 162.0,36.8 164.0,37.1 166.0,37.5 168.0,37.8 170.0,38.1 172.0,38.4 174.0,38.7 176.0,39.1 178.0,39.4 180.0,39.8 182.0,40.1 184.0,40.5 186.0,40.9 188.0,41.2 190.0,41.6 192.0,42.0 194.0,42.4 196.0,42.8 198.0,43.2 200.0,43.6 202.0,44.0 204.0,44.5 206.0,44.9 208.0,45.3 210.0,45.8 212.0,46.2 214.0,46.7 216.0,47.1 218.0,47.6 220.0,48.1 222.0,48.5 224.0,49.0 226.0,49.5 228.0,50.0 230.0,50.5 232.0,51.0 234.0,51.5 236.0,52.1 238.0,52.6 240.0,53.1 242.0,53.7 244.0,54.2 246.0,54.8 248.0,55.3 250.0,55.9 252.0,56.5 254.0,57.0 256.0,57.6 258.0,58.2 260.0,58.8 262.0,59.4 264.0,60.0 266.0,60.6 268.0,61.2 270.0,61.8 272.0,62.5 274.0,63.1 276.0,63.7 278.0,64.4 280.0,65.0 282.0,65.7 284.0,66.3 286.0,67.0 288.0,67.7 290.0,68.3 292.0,69.0 294.0,69.7 296.0,70.4 298.0,71.1 300.0,71.8 302.0,72.5 304.0,73.2 306.0,74.0 308.0,74.7 310.0,75.4 312.0,76.1 314.0,76.9 316.0,77.6 318.0,78.4 320.0,79.1 322.0,79.9 324.0,80.7 326.0,81.5 328.0,82.2 330.0,83.0 332.0,83.8 334.0,84.6 336.0,85.4 338.0,86.2 340.0,87.0 342.0,87.8 344.0,88.7 346.0,89.5 348.0,90.3 350.0,91.1 352.0,92.0 354.0,92.8 356.0,93.7 358.0,94.5 360.0,95.4 362.0,96.3 364.0,97.1 366.0,98.0 368.0,98.9 370.0,99.8 372.0,100.6 374.0,101.5 376.0,102.4 378.0,103.3 380.0,104.3 382.0,105.2 384.0,106.1 386.0,107.0 388.0,107.9 390.0,108.9 392.0,109.8 394.0,110.7 396.0,111.7 398.0,112.6 400.0,113.6 402.0,114.5 404.0,115.5 406.0,116.5 408.0,117.4 410.0,118.4 412.0,119.4 414.0,120.4 416.0,121.4 418.0,122.3 420.0,123.3 422.0,124.3 424.0,125.3 426.0,126.4 428.0,127.4 430.0,128.4 432.0,129.4 434.0,130.4 436.0,131.5 438.0,132.5 440.0,133.5 442.0,134.6 444.0,135.6 446.0,136.7 448.0,137.7 450.0,138.8 452.0,139.8 454.0,140.9 456.0,142.0 458.0,143.0 460.0,144.1 462.0,145.2 464.0,146.3 466.0,147.3 468.0,148.4 470.0,149.5" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<polyline points="70.0,290.0 70.0,30.0 470.0,30.0 470.0,149.5 286.1,149.5 286.1,67.0 413.0,67.0 413.0,119.9 331.7,119.9 331.7,83.7 387.4,83.7 387.4,107.6 350.5,107.6 350.5,91.4 375.6,91.4 375.6,102.3 358.8,102.3" fill="none" stroke="#e8553a" stroke-width="1.6"/>
<circle cx="365.6" cy="97.8" r="5" fill="#15803d"/>
<line x1="365.6" y1="97.8" x2="390.0" y2="212.0" stroke="#15803d" stroke-width="1"/>
<text x="390.0" y="230.0" text-anchor="middle" fill="#15803d">fixed point 0.739085…</text>
<text x="90.0" y="24.80000000000001" fill="#2a3bd1">y = cos x</text>
<text x="190.0" y="232.8" fill="#64748b">y = x</text>
<text x="70" y="310" text-anchor="middle">0</text>
<text x="270.0" y="310" text-anchor="middle">0.5</text>
<text x="470" y="310" text-anchor="middle">1</text>
<text x="62" y="35" text-anchor="end">1</text>
</g>
</svg>
```

The theorem is behind Newton's method, Picard's existence theorem for differential equations and the inverse function theorem. Here it is solving $x = \cos x$:

```python
import math

x = 0.0
for k in range(1, 61):
    x = math.cos(x)                     # one step of the iteration x -> cos x
    if k in (10, 20, 40, 60):
        print(k, round(x, 10))
```

It prints $0.7314040424$, $0.7389377567$, $0.7390850787$, $0.7390851332$ after 10, 20, 40 and 60 steps. The error shrinks by about $0.67$ per step (the derivative $|{\sin x^*}|$ at the fixed point), faster than the worst-case factor $\sin 1 \approx 0.84$.

A related fact worth knowing by name: the **Baire category theorem** says a complete metric space is not a countable union of closed sets with empty interior. One consequence: $\mathbb{R}$ is uncountable, since it is complete and each point is closed with empty interior.

## Compactness in a metric space

In [Topological spaces](/lessons/topological-spaces) a space is **compact** when every open cover has a finite subcover, and there you will find why closed subsets of compact sets are compact, why continuous images of compact sets are compact, and why a continuous real function on a compact set attains its max and min. In a metric space, compactness has two more faces, and switching between them is the main skill.

- $X$ is **sequentially compact** if every sequence in $X$ has a convergent subsequence (with limit in $X$).
- $X$ is **totally bounded** if for every $\varepsilon > 0$ it is covered by finitely many balls of radius $\varepsilon$ (a finite **$\varepsilon$-net**).

```figure In a metric space the three forms of compactness coincide, and each implies closed and bounded. The way back from closed and bounded holds in ℝⁿ but fails in general.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: in a metric space, compact, sequentially compact, and complete plus totally bounded are equivalent; each implies closed and bounded, and the converse holds in R n">
<rect width="560" height="300" fill="#f7f8fe"/>
<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker><marker id="ahc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#e8553a"/></marker></defs>
<g font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="middle">
<rect x="10" y="30" width="150" height="78" rx="10" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="85" y="58" font-weight="bold" fill="#2a3bd1">compact</text>
<text x="85" y="78" font-size="13">every open cover has</text>
<text x="85" y="95" font-size="13">a finite subcover</text>
<rect x="205" y="30" width="150" height="78" rx="10" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="280" y="58" font-weight="bold" fill="#2a3bd1">sequentially compact</text>
<text x="280" y="78" font-size="13">every sequence has a</text>
<text x="280" y="95" font-size="13">convergent subsequence</text>
<rect x="400" y="30" width="150" height="78" rx="10" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="475" y="58" font-weight="bold" fill="#2a3bd1">complete and</text>
<text x="475" y="78" font-weight="bold" fill="#2a3bd1">totally bounded</text>
<text x="475" y="97" font-size="13">finite ε-nets for every ε</text>
<line x1="166" y1="69" x2="199" y2="69" stroke="#1b2160" stroke-width="2" marker-start="url(#ah)" marker-end="url(#ah)"/>
<line x1="361" y1="69" x2="394" y2="69" stroke="#1b2160" stroke-width="2" marker-start="url(#ah)" marker-end="url(#ah)"/>
<text x="475" y="128" font-size="13" fill="#64748b">equivalent in every</text><text x="475" y="144" font-size="13" fill="#64748b">metric space</text>
<rect x="190" y="200" width="180" height="56" rx="10" fill="#fff" stroke="#b7791f" stroke-width="2"/>
<text x="280" y="233" font-weight="bold" fill="#b7791f">closed and bounded</text>
<line x1="250" y1="112" x2="250" y2="194" stroke="#1b2160" stroke-width="2" marker-end="url(#ah)"/>
<text x="240" y="168" text-anchor="end" font-size="13">always</text>
<line x1="310" y1="196" x2="310" y2="146" stroke="#e8553a" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#ahc)"/>
<text x="320" y="168" text-anchor="start" font-size="13" fill="#e8553a">only in ℝⁿ (Heine–Borel)</text>
<text x="280" y="280" font-size="13" fill="#64748b">fails in general: the unit ball of C[0, 1], or ℝ with a bounded metric</text>
</g>
</svg>
```

**Theorem.** For a metric space $X$, the following are equivalent: (a) compact; (b) sequentially compact; (c) complete and totally bounded.

*Proof.* We prove (a) ⇒ (b) ⇒ (c) ⇒ (b) ⇒ (a).

**(a) ⇒ (b).** Suppose $(x_n)$ has no convergent subsequence. Then every point $p$ has a ball $B(p, r_p)$ containing $x_n$ for only finitely many $n$; otherwise every ball $B(p, 1/k)$ would contain infinitely many terms and we could choose $n_1 < n_2 < \cdots$ with $x_{n_k} \in B(p, 1/k)$, a subsequence converging to $p$. These balls cover $X$; finitely many cover it by compactness; but then only finitely many indices $n$ exist. Contradiction.

**(b) ⇒ (c).** *Complete:* a Cauchy sequence with a convergent subsequence $x_{n_k} \to x$ converges to $x$, because $d(x_n, x) \le d(x_n, x_{n_k}) + d(x_{n_k}, x)$ and both terms are small for large $n$ and $k$. *Totally bounded:* if for some $\varepsilon$ no finite $\varepsilon$-net existed, pick $x_1$, then $x_2 \notin B(x_1, \varepsilon)$, then $x_3 \notin B(x_1, \varepsilon) \cup B(x_2, \varepsilon)$, and so on. All pairwise distances are at least $\varepsilon$, so no subsequence is Cauchy, let alone convergent.

**(c) ⇒ (b).** Take a sequence. Finitely many balls of radius 1 cover $X$, so one of them contains $x_n$ for infinitely many $n$. Finitely many balls of radius $\tfrac12$ cover $X$, so one of them contains infinitely many of *those* terms. Continue with radii $\tfrac13, \tfrac14, \dots$, and pick one index from each stage, increasing. Terms chosen from stage $k$ on all lie in one ball of radius $1/k$, so they are within $2/k$ of each other: the subsequence is Cauchy, and it converges because $X$ is complete.

**(b) ⇒ (a).** First the **Lebesgue number lemma**: for an open cover $\{U_\alpha\}$ of a sequentially compact $X$ there is $\lambda > 0$ such that every ball $B(x, \lambda)$ lies inside a single $U_\alpha$. If not, for each $n$ some $x_n$ has $B(x_n, 1/n)$ inside no $U_\alpha$. A subsequence $x_{n_k} \to p$; say $p \in U_\alpha$ with $B(p, 2r) \subseteq U_\alpha$. For large $k$, $d(x_{n_k}, p) < r$ and $1/n_k < r$, so $B(x_{n_k}, 1/n_k) \subseteq B(p, 2r) \subseteq U_\alpha$. Contradiction. Now $X$ is totally bounded (by (b) ⇒ (c)), so finitely many balls $B(x_i, \lambda)$ cover $X$, and each sits inside some $U_{\alpha_i}$. Those finitely many $U_{\alpha_i}$ cover $X$. ∎

**Compact implies closed and bounded,** in any metric space: a compact subset $K$ is complete, hence closed (fact 2 above); and the balls $B(x_0, n)$ cover $K$, so finitely many do, so $K$ is bounded.

**Heine–Borel.** In $\mathbb{R}^n$ the converse holds: closed and bounded sets are compact. *Proof.* A closed subset of the complete space $\mathbb{R}^n$ is complete. A bounded subset sits in a cube of side $L$; cut the cube into $m^n$ small cubes of side $L/m$, each inside a ball of radius $\sqrt n\, L/m$. That is a finite $\varepsilon$-net for any $\varepsilon$, once $m$ is large. So the set is complete and totally bounded. ∎ In particular, every bounded sequence in $\mathbb{R}^n$ has a convergent subsequence (**Bolzano–Weierstrass**).

**Where Heine–Borel fails.** The missing ingredient is always total boundedness.

- $\mathbb{R}$ with $d(x, y) = \frac{|x - y|}{1 + |x - y|}$: the whole space is closed and bounded (by 1) but not compact, since $x_n = n$ has no convergent subsequence. Bounded is not totally bounded here.
- The closed unit ball of $C[0, 1]$ with $d_\infty$: $f_n(x) = x^n$ all lie in it, but no subsequence converges uniformly, because a uniform limit would have to be the pointwise limit, which is discontinuous.
- An infinite set with the discrete metric: bounded and closed, but the balls of radius $\tfrac12$ are single points, so there is no finite $\tfrac12$-net.

### What compactness buys

- **Uniform continuity (Heine–Cantor).** A continuous $f : K \to Y$ on a compact metric space is uniformly continuous. *Proof.* If not, there are $\varepsilon > 0$ and points $x_n, y_n$ with $d(x_n, y_n) < 1/n$ but $d(f(x_n), f(y_n)) \ge \varepsilon$. A subsequence $x_{n_k} \to p$; then $y_{n_k} \to p$ too, and continuity at $p$ forces $d(f(x_{n_k}), f(y_{n_k})) \to 0$. Contradiction. ∎ The real-line consequences are in [Uniform continuity](/lessons/uniform-continuity).
- **Positive distance.** If $K$ is compact, $F$ is closed and $K \cap F = \varnothing$, then $d(K, F) = \inf\{d(k, f)\} > 0$. The function $k \mapsto d(k, F)$ is continuous (it is 1-Lipschitz), positive on $K$ (as $F$ is closed), so its minimum on $K$ is positive. Two disjoint closed sets can be at distance 0: the $x$-axis and the hyperbola $xy = 1$.
- **Nested compact sets.** A decreasing sequence of non-empty compact sets has non-empty intersection (pick a point in each, take a convergent subsequence; its limit lies in every set). In a complete space, nested non-empty closed sets with diameters tending to 0 meet in exactly one point (**Cantor's intersection theorem**).
- **The Cantor set** $C = \bigcap C_k$, where $C_0 = [0, 1]$ and $C_{k+1}$ removes the open middle third of each interval of $C_k$, is compact (closed and bounded in $\mathbb{R}$), uncountable, has total length $\lim (2/3)^k = 0$, contains no interval and has no isolated points.

## Connectedness in metric spaces

A space is **connected** if it is not the union of two disjoint non-empty open sets. The basic facts (intervals are exactly the connected subsets of $\mathbb{R}$, continuous images of connected sets are connected, path-connected implies connected, the topologist's sine curve is connected but not path-connected) are proved in [Topological spaces](/lessons/topological-spaces). Here are the metric-space tools that exams use.

**A clean way to test connectedness.** $X$ is connected if and only if every continuous $f : X \to \{0, 1\}$ is constant. (A separation $X = U \cup V$ gives $f = 0$ on $U$, $1$ on $V$, and conversely $f^{-1}(0), f^{-1}(1)$ would separate $X$.) Use it like this: to show something is constant on a connected space, show the set where it takes a given value is both open and closed.

**Theorem.** An open connected subset $\Omega$ of $\mathbb{R}^n$ is path-connected, in fact by polygonal paths.

*Proof.* Fix $p \in \Omega$ and let $A$ be the set of points of $\Omega$ that can be joined to $p$ by a polygonal path in $\Omega$. $A$ is non-empty ($p \in A$). $A$ is open: if $x \in A$ and $B(x, r) \subseteq \Omega$, every point of the ball is joined to $x$ by a segment inside the ball (balls are convex), so it is in $A$. $\Omega \setminus A$ is open by the same argument: if some point of $B(x, r)$ were in $A$, then so would $x$ be. As $\Omega$ is connected, $A = \Omega$. ∎

**Disconnecting with a continuous function.** If $f : X \to \mathbb{R}$ is continuous and takes values on both sides of a number $c$ that it never takes, then $X$ is disconnected. So:

- $GL_n(\mathbb{R})$ is disconnected: $\det$ is continuous, never 0, and takes both signs. (It has exactly two components, $\det > 0$ and $\det < 0$.)
- The hyperbola $x^2 - y^2 = 1$ is disconnected: $x \ne 0$ on it, and $x$ takes both signs.
- $O(n)$ is disconnected ($\det = \pm 1$), while $SO(n)$ is connected.

**Removing a countable set from the plane.** If $A \subseteq \mathbb{R}^2$ is countable, then $\mathbb{R}^2 \setminus A$ is path-connected. *Proof.* Take $p \ne q$ outside $A$ and let $L$ be the perpendicular bisector of $pq$. For each $z \in L$ form the path $p \to z \to q$ along two segments. The segment $pz$ lies in the closed half-plane of $p$ and meets $L$ only at $z$; likewise $zq$ on the side of $q$. So paths for different $z$ share only $p$ and $q$. There are uncountably many $z$, while each point of $A$ lies on at most one of these paths; some path misses $A$ entirely. ∎ By contrast, $\mathbb{R}$ minus one point is disconnected, which is one way to see that $\mathbb{R}$ and $\mathbb{R}^2$ are not homeomorphic.

## Worked examples, from routine to CMI

**Example 1 (checking a metric).** Show that $\rho(x, y) = \dfrac{|x - y|}{1 + |x - y|}$ is a metric on $\mathbb{R}$, and decide whether $(\mathbb{R}, \rho)$ is complete and whether it is compact.

The first two axioms are clear. For the triangle inequality, let $\varphi(t) = \frac{t}{1 + t}$ on $[0, \infty)$. It is increasing, and **subadditive**: $\varphi(s + t) = \frac{s}{1 + s + t} + \frac{t}{1 + s + t} \le \frac{s}{1 + s} + \frac{t}{1 + t}$. So $\rho(x, z) = \varphi(|x - z|) \le \varphi(|x - y| + |y - z|) \le \varphi(|x - y|) + \varphi(|y - z|)$. Since $\varphi$ and its inverse $u \mapsto u/(1 - u)$ are continuous at 0, $\rho(x_n, x) \to 0$ exactly when $|x_n - x| \to 0$, and the same for Cauchy sequences. So $(\mathbb{R}, \rho)$ is **complete**. It is closed and bounded in itself but **not compact**: $x_n = n$ has no convergent subsequence.

**Example 2 (a space that is not complete).** Show $C[0, 1]$ with $d_1(f, g) = \int_0^1 |f - g|$ is not complete.

Let $f_n = 0$ on $[0, \tfrac12]$, rise linearly to 1 on $[\tfrac12, \tfrac12 + \tfrac1n]$, and equal 1 after that. For $m > n$, $f_n$ and $f_m$ differ only on an interval of length $\frac1n$, by at most 1, so $d_1(f_n, f_m) \le \frac1n$: Cauchy. Suppose $d_1(f_n, f) \to 0$ for a continuous $f$. Then $\int_0^{1/2} |f| \le d_1(f_n, f) \to 0$, so $f = 0$ on $[0, \tfrac12]$ (a continuous non-negative function with zero integral vanishes). For any $c > \tfrac12$, once $\tfrac12 + \tfrac1n < c$ we get $\int_c^1 |f - 1| \le d_1(f_n, f) \to 0$, so $f = 1$ on $[c, 1]$. Then $f$ jumps at $\tfrac12$: not continuous. **Not complete.** The same sequence shows that $d_1$ and $d_\infty$ are not equivalent on $C[0, 1]$.

**Example 3 (contraction).** Show that $x = \tfrac12 \cos x + \tfrac13$ has exactly one real solution.

Let $T(x) = \tfrac12 \cos x + \tfrac13$ on the complete space $\mathbb{R}$. By the mean value theorem, $|Tx - Ty| = \tfrac12 |\sin \xi|\,|x - y| \le \tfrac12 |x - y|$. So $T$ is a contraction with $q = \tfrac12$, and it has **exactly one** fixed point. (Iterating from 0 gives about $0.7119$.)

**Example 4 (which are compact? TIFR style).** Decide for each subset of $\mathbb{R}^2$ or of matrices.

- $\{(x, y) : x^4 + y^4 = 1\}$: closed (preimage of a point under a continuous map) and bounded ($|x|, |y| \le 1$). **Compact.**
- $\{(x, y) : xy = 1\}$: closed but unbounded. **Not compact.**
- $\{(1/n, 0) : n \ge 1\}$: not closed (its limit point $(0, 0)$ is missing). **Not compact.** Add the origin and it becomes compact.
- $\{A \in M_2(\mathbb{R}) : A^{T} A = I\}$: closed and bounded in $\mathbb{R}^4$. **Compact.**
- $\{A \in M_2(\mathbb{R}) : \det A = 1\}$: closed but contains $\operatorname{diag}(t, 1/t)$ for all $t > 0$. **Not compact.**
- $\mathbb{Q} \cap [0, 1]$: bounded but not closed in $\mathbb{R}$. **Not compact.**

**Example 5 (connected or not?).** Decide for: (i) $\{(x, y) : y = \sin(1/x), x > 0\} \cup \{(0, 0)\}$; (ii) $\{A \in M_n(\mathbb{R}) : A^2 = A\}$ for $n \ge 1$.

(i) The curve $S$ is connected (continuous image of $(0, \infty)$). The point $(0, 0)$ is in the closure of $S$ (take $x = 1/(k\pi)$). A set between a connected set and its closure is connected (the closure argument works for it), so the union is **connected**. It is not path-connected, by the same argument as for the topologist's sine curve.

(ii) **Not connected** for any $n \ge 1$. Both $0$ and $I$ are idempotent. For an idempotent, the trace equals the rank (diagonalise: eigenvalues are 0 or 1), so the trace takes only the values $0, 1, \dots, n$. Trace is continuous, so the set of idempotents with trace 0 (which is $\{0\}$) is open and closed in the set of idempotents, and it is not everything.

**Example 6 (a CMI-type proof).** Let $(X, d)$ be compact and $f : X \to X$ satisfy $d(f(x), f(y)) < d(x, y)$ for all $x \ne y$. Prove $f$ has a unique fixed point.

Banach does not apply: there may be no uniform $q < 1$. Instead consider $g(x) = d(x, f(x))$. It is continuous, as $|g(x) - g(y)| \le d(x, y) + d(f(x), f(y)) \le 2d(x, y)$. On the compact $X$ it attains its minimum at some $x_0$. If $f(x_0) \ne x_0$, then $g(f(x_0)) = d(f(x_0), f(f(x_0))) < d(x_0, f(x_0)) = g(x_0)$, contradicting minimality. So $f(x_0) = x_0$. Uniqueness: two fixed points $x \ne y$ would give $d(x, y) = d(f(x), f(y)) < d(x, y)$. ∎ Compactness is needed: $x \mapsto x + 1/x$ on $[1, \infty)$ is the counterexample.

## Shortcuts and traps

- **Closed and bounded means compact only in $\mathbb{R}^n$** (with the usual metric). In function spaces or with odd metrics, check total boundedness or find a sequence with no convergent subsequence.
- **To prove non-compactness, produce a bad sequence or a bad cover.** A sequence with pairwise distances at least $\varepsilon$ is the cleanest witness.
- **Complete depends on the metric; open sets do not decide it.** $(0, 1)$ and $\mathbb{R}$ are homeomorphic, but only one is complete in the usual metric.
- **A subspace is complete exactly when it is closed** (inside a complete space). $[0, 1) $ is not complete; $[0, \infty)$ is.
- **Banach needs both completeness and a uniform $q < 1$.** "Distance-shrinking" alone gives a fixed point only on a compact space.
- **To show disconnected, find a continuous function that skips a value** (det, trace, a coordinate). To show connected, find paths or use the clopen-set argument.
- **Finite intersections of open sets are open; infinite ones need not be.** Same for unions of closed sets.
- **Equivalent metrics** (each ball contains a ball of the other) give the same open sets, convergent sequences and compact sets, but possibly different Cauchy sequences unless the comparison is by constants, as for $d_1, d_2, d_\infty$.

## Test yourself

<details><summary>1. In R with the discrete metric, which subsets are open, which are compact, and is the space complete?</summary>

Every subset is open (each point is the ball $B(x, \tfrac12)$), hence every subset is also closed. A set is compact exactly when it is **finite**: the cover by singletons has no proper subcover. The space is **complete**: a Cauchy sequence must be eventually constant (distances are 0 or 1).
</details>

<details><summary>2. Is the set of 2 by 2 real orthogonal matrices with determinant 1 compact? Connected?</summary>

**Compact**: it is closed (defined by polynomial equations) and bounded (each column is a unit vector) in $\mathbb{R}^4$. **Connected**: it is the set of rotation matrices $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{pmatrix}$, the continuous image of $[0, 2\pi]$.
</details>

<details><summary>3. Give a closed, bounded, non-compact subset of C[0, 1] with the sup metric.</summary>

The closed unit ball $\{f : \sup|f| \le 1\}$. The sequence $f_n(x) = x^n$ lies in it and has no uniformly convergent subsequence, since the pointwise limit is discontinuous. (Another witness: tent functions with disjoint supports and height 1 are at distance 1 from each other.)
</details>

<details><summary>4. Show that x = e to the power minus x has exactly one solution in [0, 1].</summary>

$T(x) = e^{-x}$ maps $[0, 1]$ into $[e^{-1}, 1] \subseteq [0, 1]$, and $|T'(x)| = e^{-x} \le 1$; that is not quite a contraction on all of $[0, 1]$. Restrict to $[e^{-1}, 1]$, which $T$ maps into $[e^{-1}, e^{-e^{-1}}] \subseteq [e^{-1}, 1]$: there $|T'| \le e^{-1/e} \approx 0.69 < 1$. So $T$ has exactly one fixed point there ($\approx 0.5671$). Any solution in $[0, 1]$ lies in $T([0,1]) \subseteq [e^{-1}, 1]$, so it is the same one.
</details>

<details><summary>5. True or false: if every continuous real function on a metric space X is bounded, then X is compact.</summary>

**True.** If $X$ is not compact, it is not sequentially compact: there is a sequence $(x_n)$ with no convergent subsequence. Passing to a subsequence we may assume the $x_n$ are distinct, and the set $\{x_n\}$ is then closed and discrete, so each $x_n$ has a ball $B(x_n, r_n)$ containing no other $x_m$; shrink so that $r_n < 1/n$ and the balls $B(x_n, r_n/2)$ are pairwise disjoint. The function $f(x) = \sum_n n \max(0, 1 - 2d(x, x_n)/r_n)$ is continuous (near any point $p$ only finitely many terms are nonzero, since otherwise points $x_n$ with $r_n \to 0$ would converge to $p$) and has $f(x_n) = n$: unbounded.
</details>

<details><summary>6. Is the union of the x-axis and the graph of y = 1/x (for x greater than 0) connected? Is it closed?</summary>

**Not connected**: on the graph $y > 0$, on the axis $y = 0$, and both pieces are closed in the union (the distance between them tends to 0 but the hyperbola never reaches the axis), so they separate it. **Closed** in $\mathbb{R}^2$: each piece is closed (the graph is the closed set $\{xy = 1, x > 0\} = \{xy = 1\} \cap \{x \ge 0\}$).
</details>
