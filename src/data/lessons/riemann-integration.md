---
slug: riemann-integration
title: Riemann integration: upper sums, lower sums and which functions integrate
subject: Mathematics
unit: Real analysis
exams: tifr, isi-cmi, cmi, imsc, iit-jam
level: First-year university to exam level
summary: Build the Riemann integral from upper and lower sums, prove which functions are integrable (continuous, monotone, finitely many jumps, Thomae's function) and which are not, prove both halves of the fundamental theorem with their exact hypotheses, and settle the true/false questions TIFR, NBHM and JAM ask about them.
refs:
  - MIT OpenCourseWare 18.100A: Real Analysis | https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/
  - NPTEL: Real Analysis I (IIT Kanpur) | https://nptel.ac.in/courses/111104085
  - Wikipedia: Riemann integral | https://en.wikipedia.org/wiki/Riemann_integral
  - Wikipedia: Thomae's function | https://en.wikipedia.org/wiki/Thomae%27s_function
---

## Trapping an area between two staircases

How much area lies under $y = x^2$ between $x = 0$ and $x = 1$? Suppose you have never heard of antiderivatives. You can still say something honest.

Cut $[0, 1]$ into four strips of width $\tfrac14$. On each strip the curve rises, so its lowest point is at the left edge and its highest at the right. A rectangle as tall as the lowest point fits **under** the curve; one as tall as the highest point **covers** it. Adding up:

$$L = \tfrac14\left(0 + \tfrac1{16} + \tfrac4{16} + \tfrac9{16}\right) = \tfrac{14}{64} \approx 0.219, \qquad U = \tfrac14\left(\tfrac1{16} + \tfrac4{16} + \tfrac9{16} + \tfrac{16}{16}\right) = \tfrac{30}{64} \approx 0.469.$$

Whatever "the area" means, it must lie between these two numbers.

```figure With four strips, the blue rectangles fit under y = x² and the coral ones cover it. The true area is trapped between the two sums, and the gap shrinks like 1/n as the strips get thinner.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The curve y equals x squared on 0 to 1 with four lower rectangles on the left and four upper rectangles on the right">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="40.0" y="250.0" width="55.0" height="0.0" fill="#2a3bd1" fill-opacity="0.25" stroke="#2a3bd1" stroke-width="1.5"/>
<rect x="95.0" y="238.1" width="55.0" height="11.9" fill="#2a3bd1" fill-opacity="0.25" stroke="#2a3bd1" stroke-width="1.5"/>
<rect x="150.0" y="202.5" width="55.0" height="47.5" fill="#2a3bd1" fill-opacity="0.25" stroke="#2a3bd1" stroke-width="1.5"/>
<rect x="205.0" y="143.1" width="55.0" height="106.9" fill="#2a3bd1" fill-opacity="0.25" stroke="#2a3bd1" stroke-width="1.5"/>
<polyline points="40.0,250.0 42.2,250.0 44.4,249.9 46.6,249.8 48.8,249.7 51.0,249.5 53.2,249.3 55.4,249.1 57.6,248.8 59.8,248.5 62.0,248.1 64.2,247.7 66.4,247.3 68.6,246.8 70.8,246.3 73.0,245.7 75.2,245.1 77.4,244.5 79.6,243.8 81.8,243.1 84.0,242.4 86.2,241.6 88.4,240.8 90.6,239.9 92.8,239.1 95.0,238.1 97.2,237.2 99.4,236.1 101.6,235.1 103.8,234.0 106.0,232.9 108.2,231.7 110.4,230.5 112.6,229.3 114.8,228.0 117.0,226.7 119.2,225.4 121.4,224.0 123.6,222.6 125.8,221.1 128.0,219.6 130.2,218.1 132.4,216.5 134.6,214.9 136.8,213.2 139.0,211.5 141.2,209.8 143.4,208.0 145.6,206.2 147.8,204.4 150.0,202.5 152.2,200.6 154.4,198.6 156.6,196.6 158.8,194.6 161.0,192.5 163.2,190.4 165.4,188.3 167.6,186.1 169.8,183.9 172.0,181.6 174.2,179.3 176.4,177.0 178.6,174.6 180.8,172.2 183.0,169.7 185.2,167.2 187.4,164.7 189.6,162.1 191.8,159.5 194.0,156.9 196.2,154.2 198.4,151.5 200.6,148.7 202.8,146.0 205.0,143.1 207.2,140.3 209.4,137.3 211.6,134.4 213.8,131.4 216.0,128.4 218.2,125.3 220.4,122.2 222.6,119.1 224.8,115.9 227.0,112.7 229.2,109.5 231.4,106.2 233.6,102.9 235.8,99.5 238.0,96.1 240.2,92.7 242.4,89.2 244.6,85.7 246.8,82.1 249.0,78.5 251.2,74.9 253.4,71.2 255.6,67.5 257.8,63.8 260.0,60.0" fill="none" stroke="#1b2160" stroke-width="2.5"/>
<line x1="40" y1="250" x2="270" y2="250" stroke="#1b2160" stroke-width="1.5"/>
<line x1="40" y1="250" x2="40" y2="50" stroke="#1b2160" stroke-width="1.5"/>
<text x="40.0" y="270" text-anchor="middle">0</text>
<text x="95.0" y="270" text-anchor="middle">¼</text>
<text x="150.0" y="270" text-anchor="middle">½</text>
<text x="205.0" y="270" text-anchor="middle">¾</text>
<text x="260.0" y="270" text-anchor="middle">1</text>
<text x="32" y="65" text-anchor="end">1</text>
<text x="150.0" y="30" text-anchor="middle" font-weight="bold" fill="#2a3bd1">Lower sum L = 14/64</text>
<rect x="310.0" y="238.1" width="55.0" height="11.9" fill="#e8553a" fill-opacity="0.25" stroke="#e8553a" stroke-width="1.5"/>
<rect x="365.0" y="202.5" width="55.0" height="47.5" fill="#e8553a" fill-opacity="0.25" stroke="#e8553a" stroke-width="1.5"/>
<rect x="420.0" y="143.1" width="55.0" height="106.9" fill="#e8553a" fill-opacity="0.25" stroke="#e8553a" stroke-width="1.5"/>
<rect x="475.0" y="60.0" width="55.0" height="190.0" fill="#e8553a" fill-opacity="0.25" stroke="#e8553a" stroke-width="1.5"/>
<polyline points="310.0,250.0 312.2,250.0 314.4,249.9 316.6,249.8 318.8,249.7 321.0,249.5 323.2,249.3 325.4,249.1 327.6,248.8 329.8,248.5 332.0,248.1 334.2,247.7 336.4,247.3 338.6,246.8 340.8,246.3 343.0,245.7 345.2,245.1 347.4,244.5 349.6,243.8 351.8,243.1 354.0,242.4 356.2,241.6 358.4,240.8 360.6,239.9 362.8,239.1 365.0,238.1 367.2,237.2 369.4,236.1 371.6,235.1 373.8,234.0 376.0,232.9 378.2,231.7 380.4,230.5 382.6,229.3 384.8,228.0 387.0,226.7 389.2,225.4 391.4,224.0 393.6,222.6 395.8,221.1 398.0,219.6 400.2,218.1 402.4,216.5 404.6,214.9 406.8,213.2 409.0,211.5 411.2,209.8 413.4,208.0 415.6,206.2 417.8,204.4 420.0,202.5 422.2,200.6 424.4,198.6 426.6,196.6 428.8,194.6 431.0,192.5 433.2,190.4 435.4,188.3 437.6,186.1 439.8,183.9 442.0,181.6 444.2,179.3 446.4,177.0 448.6,174.6 450.8,172.2 453.0,169.7 455.2,167.2 457.4,164.7 459.6,162.1 461.8,159.5 464.0,156.9 466.2,154.2 468.4,151.5 470.6,148.7 472.8,146.0 475.0,143.1 477.2,140.3 479.4,137.3 481.6,134.4 483.8,131.4 486.0,128.4 488.2,125.3 490.4,122.2 492.6,119.1 494.8,115.9 497.0,112.7 499.2,109.5 501.4,106.2 503.6,102.9 505.8,99.5 508.0,96.1 510.2,92.7 512.4,89.2 514.6,85.7 516.8,82.1 519.0,78.5 521.2,74.9 523.4,71.2 525.6,67.5 527.8,63.8 530.0,60.0" fill="none" stroke="#1b2160" stroke-width="2.5"/>
<line x1="310" y1="250" x2="540" y2="250" stroke="#1b2160" stroke-width="1.5"/>
<line x1="310" y1="250" x2="310" y2="50" stroke="#1b2160" stroke-width="1.5"/>
<text x="310.0" y="270" text-anchor="middle">0</text>
<text x="365.0" y="270" text-anchor="middle">¼</text>
<text x="420.0" y="270" text-anchor="middle">½</text>
<text x="475.0" y="270" text-anchor="middle">¾</text>
<text x="530.0" y="270" text-anchor="middle">1</text>
<text x="302" y="65" text-anchor="end">1</text>
<text x="420.0" y="30" text-anchor="middle" font-weight="bold" fill="#e8553a">Upper sum U = 30/64</text>
<text x="280" y="292" text-anchor="middle" fill="#64748b">true area 1/3 ≈ 0.333 lies between 0.219 and 0.469</text>
</g>
</svg>
```

Now cut more finely. With $n$ equal strips the gap between the staircases is $U_n - L_n = \tfrac1n$ (every rectangle in $U$ except the last also appears in $L$, shifted by one strip, so the difference is just the last rectangle, height 1, width $\tfrac1n$). As $n$ grows the two staircases squeeze together, and the only number that is trapped between all of them is $\tfrac13$.

That is the whole idea of the Riemann integral, in the form Darboux gave it: **a function is integrable when the lower staircases and the upper staircases can be pushed together, and the integral is the number they meet at.** Everything below makes this precise and then asks which functions allow it. Techniques for computing integrals are in [Integration techniques](/lessons/integration-techniques); this lesson is about what an integral *is* and when it exists.

## Partitions, upper sums and lower sums

Throughout, $f : [a, b] \to \mathbb{R}$ is **bounded**: $|f(x)| \le M$ for all $x$. (Unbounded functions are never Riemann integrable in this sense; for them you need improper integrals.)

A **partition** of $[a, b]$ is a finite list $P = \{a = x_0 < x_1 < \dots < x_n = b\}$. Write $\Delta x_i = x_i - x_{i-1}$, and on the $i$-th piece let

$$M_i = \sup_{[x_{i-1}, x_i]} f, \qquad m_i = \inf_{[x_{i-1}, x_i]} f.$$

The **upper sum** and **lower sum** are

$$U(f, P) = \sum_{i=1}^n M_i \, \Delta x_i, \qquad L(f, P) = \sum_{i=1}^n m_i \, \Delta x_i.$$

We use sup and inf, not max and min, because a discontinuous function need not reach its sup on a piece. Obviously $L(f, P) \le U(f, P)$ for each $P$. The useful facts are about *different* partitions.

**Lemma 1 (refining helps).** If $P^*$ is $P$ with extra points added (a **refinement**), then $L(f, P) \le L(f, P^*)$ and $U(f, P^*) \le U(f, P)$.

*Proof.* It is enough to add one point $y$ inside some $[x_{i-1}, x_i]$; then repeat. Only the $i$-th term changes. The sup of $f$ over $[x_{i-1}, y]$ and over $[y, x_i]$ is at most $M_i$, the sup over the whole piece, so the new contribution is at most $M_i(y - x_{i-1}) + M_i(x_i - y) = M_i \Delta x_i$. The same argument with inf shows the lower sum can only go up. ∎

**Lemma 2 (every lower sum is below every upper sum).** For any two partitions $P, Q$: $L(f, P) \le U(f, Q)$.

*Proof.* $P \cup Q$ refines both, so by Lemma 1, $L(f, P) \le L(f, P \cup Q) \le U(f, P \cup Q) \le U(f, Q)$. ∎

Lemma 2 is the hinge of the whole theory. It says the set of all lower sums lies entirely to the left of the set of all upper sums, so we may define

$$\underline{\int_a^b} f = \sup_P L(f, P) \quad \text{(lower integral)}, \qquad \overline{\int_a^b} f = \inf_P U(f, P) \quad \text{(upper integral)},$$

and we always have $\underline{\int} f \le \overline{\int} f$. The function is **Riemann integrable** on $[a, b]$, written $f \in \mathcal{R}[a, b]$, when the two are equal; the common value is $\int_a^b f$.

> A bounded function is integrable exactly when its lower and upper integrals agree.

## The Riemann criterion: the test you actually use

Computing a sup over *all* partitions is hopeless in practice. The criterion below says you only need one good partition for each tolerance.

**Theorem (Riemann's criterion).** A bounded $f$ is integrable on $[a, b]$ if and only if for every $\varepsilon > 0$ there is a partition $P$ with $U(f, P) - L(f, P) < \varepsilon$.

*Proof.* ($\Leftarrow$) For that $P$, $L(f, P) \le \underline{\int} f \le \overline{\int} f \le U(f, P)$, so $0 \le \overline{\int} f - \underline{\int} f < \varepsilon$. Since $\varepsilon$ is arbitrary, the two are equal.

($\Rightarrow$) Let $I = \int_a^b f$. By the definitions of sup and inf there are partitions $P_1, P_2$ with $U(f, P_1) < I + \varepsilon/2$ and $L(f, P_2) > I - \varepsilon/2$. Take $P = P_1 \cup P_2$. By Lemma 1, $U(f, P) \le U(f, P_1)$ and $L(f, P) \ge L(f, P_2)$, so $U(f, P) - L(f, P) < \varepsilon$. ∎

It helps to read $U - L$ geometrically. On each piece, $M_i - m_i$ is the **oscillation** of $f$ there, the height of the smallest band that holds the graph on that piece. So

$$U(f, P) - L(f, P) = \sum_i (\text{oscillation on piece } i) \times (\text{width of piece } i).$$

Integrability means you can make this total small. There are two ways to make a term small: small oscillation, or small width. Every proof below is a mix of the two. A useful identity for later: the oscillation on a set $S$ equals $\sup_{x, y \in S} |f(x) - f(y)|$.

### Riemann sums and the mesh

Many books define the integral with **Riemann sums** instead: pick a point $t_i$ in each piece and form $S(f, P, t) = \sum f(t_i) \Delta x_i$. The **mesh** of $P$ is its widest piece, $\max \Delta x_i$. Since $m_i \le f(t_i) \le M_i$, every Riemann sum satisfies $L(f, P) \le S(f, P, t) \le U(f, P)$.

**Darboux's theorem** (we state it without proof): $f$ is integrable if and only if $S(f, P, t)$ tends to a limit as the mesh tends to 0, whatever the tags, and then the limit is $\int_a^b f$. In particular, for integrable $f$,

$$\lim_{n \to \infty} \frac{b - a}{n} \sum_{k=1}^{n} f\!\left(a + k\,\frac{b-a}{n}\right) = \int_a^b f.$$

For continuous or monotone $f$ you do not need Darboux's theorem: the proofs in the next section show $U - L < \varepsilon$ for *every* partition of small enough mesh, and a Riemann sum is squeezed between $L$ and $U$.

## Which functions are integrable

```figure Every continuous function and every monotone function is integrable; so are functions with "few" discontinuities, like Thomae's. Dirichlet's function is bounded but breaks everywhere, and fails.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nested regions: bounded functions contain Riemann integrable functions, which contain continuous and monotone functions as two overlapping ovals; Dirichlet's function lies outside the integrable region">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="10" y="10" width="540" height="280" rx="12" fill="none" stroke="#64748b" stroke-width="2"/>
<text x="24" y="32" fill="#64748b" font-weight="bold">bounded functions on [a, b]</text>
<rect x="24" y="44" width="376" height="232" rx="12" fill="#15803d" fill-opacity="0.07" stroke="#15803d" stroke-width="2"/>
<text x="36" y="64" fill="#15803d" font-weight="bold">Riemann integrable</text>
<text x="36" y="82" fill="#15803d" font-size="13">(discontinuities of measure zero)</text>
<ellipse cx="150" cy="170" rx="100" ry="58" fill="#2a3bd1" fill-opacity="0.12" stroke="#2a3bd1" stroke-width="2"/>
<ellipse cx="270" cy="170" rx="100" ry="58" fill="#b7791f" fill-opacity="0.12" stroke="#b7791f" stroke-width="2"/>
<text x="95" y="148" fill="#2a3bd1" font-weight="bold">continuous</text>
<text x="78" y="176" font-size="13">|x − ½|</text>
<text x="275" y="148" fill="#b7791f" font-weight="bold">monotone</text>
<text x="288" y="176" font-size="13">floor(x)</text>
<text x="210" y="172" text-anchor="middle" font-size="13">x²</text>
<text x="210" y="188" text-anchor="middle" font-size="13">on [0,1]</text>
<text x="36" y="254" font-size="13">Thomae's function; sin(1/x) with f(0) = 0</text>
<text x="414" y="120" font-size="13">Dirichlet's</text>
<text x="414" y="138" font-size="13">function: 1 on</text>
<text x="414" y="156" font-size="13">rationals, 0 on</text>
<text x="414" y="174" font-size="13">irrationals</text>
<text x="414" y="210" font-size="13" fill="#64748b">x ↦ x on ℚ,</text>
<text x="414" y="228" font-size="13" fill="#64748b">0 off ℚ</text>
</g>
</svg>
```

### Monotone functions

**Theorem.** If $f$ is monotone on $[a, b]$, then $f \in \mathcal{R}[a, b]$.

*Proof.* Say $f$ increases (it is then bounded by $f(a)$ and $f(b)$). Use $n$ equal pieces of width $h = (b - a)/n$. On piece $i$, $M_i = f(x_i)$ and $m_i = f(x_{i-1})$, so the sum telescopes:

$$U - L = h \sum_{i=1}^{n} \big(f(x_i) - f(x_{i-1})\big) = \frac{(b - a)\big(f(b) - f(a)\big)}{n},$$

which is below any $\varepsilon$ for large $n$. ∎

This is exactly the $\tfrac1n$ we saw for $x^2$. Note that a monotone function can have **infinitely many jumps** (one at each $\tfrac1k$, say) and is still integrable.

### Continuous functions

**Theorem.** If $f$ is continuous on $[a, b]$, then $f \in \mathcal{R}[a, b]$.

*Proof.* A continuous function on a closed bounded interval is bounded and **uniformly continuous** (Heine–Cantor; see [Uniform continuity](/lessons/uniform-continuity)). Given $\varepsilon > 0$, pick $\delta > 0$ with $|x - y| < \delta \Rightarrow |f(x) - f(y)| < \varepsilon/(b - a)$. Let $P$ be any partition with mesh less than $\delta$. On each closed piece $f$ attains its max and min, at points $s_i, t_i$ less than $\delta$ apart, so $M_i - m_i = f(s_i) - f(t_i) < \varepsilon/(b - a)$. Then

$$U - L = \sum (M_i - m_i)\, \Delta x_i < \frac{\varepsilon}{b - a} \sum \Delta x_i = \varepsilon. \qquad \blacksquare$$

Here every term has small oscillation. Uniform continuity is essential: plain continuity gives a different $\delta$ at each point and no single partition.

### Finitely many discontinuities

**Theorem.** If $f$ is bounded on $[a, b]$ and continuous except at finitely many points, then $f \in \mathcal{R}[a, b]$, and changing $f$ at finitely many points changes neither integrability nor the integral.

*Proof.* Let $|f| \le M$ and let the bad points be $c_1 < \dots < c_k$. Fix $\varepsilon > 0$ and choose $\eta > 0$ so small that the intervals $J_j = [c_j - \eta, c_j + \eta] \cap [a, b]$ are disjoint and $2Mk \cdot 2\eta < \varepsilon/2$. What is left of $[a, b]$ after removing the interiors of the $J_j$ is a finite union of closed intervals $K_1, \dots, K_r$ on which $f$ is continuous. By the previous theorem, each $K_l$ has a partition with $U - L < \varepsilon/(2r)$ on it. Put all these partitions together with the endpoints of the $J_j$: this is a partition $P$ of $[a, b]$. Its pieces inside the $J_j$ have oscillation at most $2M$ and total width at most $2\eta k$; its other pieces contribute less than $r \cdot \varepsilon/(2r)$. So $U(f, P) - L(f, P) < 2M \cdot 2\eta k + \varepsilon/2 < \varepsilon$.

For the second claim, if $g = f$ except at finitely many points, then $h = g - f$ is zero except at finitely many points. Then $h$ is integrable by what we just proved, and its integral is 0: with pieces of mesh $\delta$, at most $2 \cdot (\text{number of points})$ pieces have nonzero sup or inf, so $|U(h,P)|$ and $|L(h,P)|$ are at most $2 \cdot (\text{number}) \cdot \max|h| \cdot \delta \to 0$. Now $g = f + h$ is integrable with the same integral by linearity (next section). ∎

Here the bad terms are tamed by small width. So $\sin(1/x)$ on $(0, 1]$ with $f(0) = 0$ is integrable on $[0, 1]$: bounded, with one discontinuity.

### Dirichlet's function fails

Let $D(x) = 1$ for rational $x$ and $0$ for irrational $x$, on $[0, 1]$. Every piece of every partition, however small, contains both rationals and irrationals, so $M_i = 1$ and $m_i = 0$ always. Hence $U(D, P) = 1$ and $L(D, P) = 0$ for every $P$: the upper integral is 1, the lower is 0, and $D \notin \mathcal{R}[0, 1]$. It is discontinuous at **every** point.

### Thomae's function succeeds

Now the surprising one. Define $T(x) = \tfrac1q$ if $x = \tfrac pq$ in lowest terms with $q \ge 1$ (so $T(0) = T(1) = 1$), and $T(x) = 0$ if $x$ is irrational.

```figure Thomae's function puts a dot of height 1/q above each fraction p/q (denominators up to 30 drawn). Only finitely many dots reach above any height ε, so all but a few strips have small upper sums.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dots of Thomae's function: height 1 over q at each fraction p over q, with a dashed line at height one fifth">
<rect width="560" height="280" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<circle cx="50.0" cy="40.0" r="3.2" fill="#e8553a"/>
<circle cx="510.0" cy="40.0" r="3.2" fill="#e8553a"/>
<circle cx="280.0" cy="140.0" r="3.2" fill="#e8553a"/>
<circle cx="203.3" cy="173.3" r="3.2" fill="#e8553a"/>
<circle cx="356.7" cy="173.3" r="3.2" fill="#e8553a"/>
<circle cx="165.0" cy="190.0" r="3.2" fill="#e8553a"/>
<circle cx="395.0" cy="190.0" r="3.2" fill="#e8553a"/>
<circle cx="142.0" cy="200.0" r="3.2" fill="#e8553a"/>
<circle cx="234.0" cy="200.0" r="3.2" fill="#e8553a"/>
<circle cx="326.0" cy="200.0" r="3.2" fill="#e8553a"/>
<circle cx="418.0" cy="200.0" r="3.2" fill="#e8553a"/>
<circle cx="126.7" cy="206.7" r="2.2" fill="#2a3bd1"/>
<circle cx="433.3" cy="206.7" r="2.2" fill="#2a3bd1"/>
<circle cx="115.7" cy="211.4" r="2.2" fill="#2a3bd1"/>
<circle cx="181.4" cy="211.4" r="2.2" fill="#2a3bd1"/>
<circle cx="247.1" cy="211.4" r="2.2" fill="#2a3bd1"/>
<circle cx="312.9" cy="211.4" r="2.2" fill="#2a3bd1"/>
<circle cx="378.6" cy="211.4" r="2.2" fill="#2a3bd1"/>
<circle cx="444.3" cy="211.4" r="2.2" fill="#2a3bd1"/>
<circle cx="107.5" cy="215.0" r="2.2" fill="#2a3bd1"/>
<circle cx="222.5" cy="215.0" r="2.2" fill="#2a3bd1"/>
<circle cx="337.5" cy="215.0" r="2.2" fill="#2a3bd1"/>
<circle cx="452.5" cy="215.0" r="2.2" fill="#2a3bd1"/>
<circle cx="101.1" cy="217.8" r="2.2" fill="#2a3bd1"/>
<circle cx="152.2" cy="217.8" r="2.2" fill="#2a3bd1"/>
<circle cx="254.4" cy="217.8" r="2.2" fill="#2a3bd1"/>
<circle cx="305.6" cy="217.8" r="2.2" fill="#2a3bd1"/>
<circle cx="407.8" cy="217.8" r="2.2" fill="#2a3bd1"/>
<circle cx="458.9" cy="217.8" r="2.2" fill="#2a3bd1"/>
<circle cx="96.0" cy="220.0" r="2.2" fill="#2a3bd1"/>
<circle cx="188.0" cy="220.0" r="2.2" fill="#2a3bd1"/>
<circle cx="372.0" cy="220.0" r="2.2" fill="#2a3bd1"/>
<circle cx="464.0" cy="220.0" r="2.2" fill="#2a3bd1"/>
<circle cx="91.8" cy="221.8" r="2.2" fill="#2a3bd1"/>
<circle cx="133.6" cy="221.8" r="2.2" fill="#2a3bd1"/>
<circle cx="175.5" cy="221.8" r="2.2" fill="#2a3bd1"/>
<circle cx="217.3" cy="221.8" r="2.2" fill="#2a3bd1"/>
<circle cx="259.1" cy="221.8" r="2.2" fill="#2a3bd1"/>
<circle cx="300.9" cy="221.8" r="2.2" fill="#2a3bd1"/>
<circle cx="342.7" cy="221.8" r="2.2" fill="#2a3bd1"/>
<circle cx="384.5" cy="221.8" r="2.2" fill="#2a3bd1"/>
<circle cx="426.4" cy="221.8" r="2.2" fill="#2a3bd1"/>
<circle cx="468.2" cy="221.8" r="2.2" fill="#2a3bd1"/>
<circle cx="88.3" cy="223.3" r="2.2" fill="#2a3bd1"/>
<circle cx="241.7" cy="223.3" r="2.2" fill="#2a3bd1"/>
<circle cx="318.3" cy="223.3" r="2.2" fill="#2a3bd1"/>
<circle cx="471.7" cy="223.3" r="2.2" fill="#2a3bd1"/>
<circle cx="85.4" cy="224.6" r="1.4" fill="#2a3bd1"/>
<circle cx="120.8" cy="224.6" r="1.4" fill="#2a3bd1"/>
<circle cx="156.2" cy="224.6" r="1.4" fill="#2a3bd1"/>
<circle cx="191.5" cy="224.6" r="1.4" fill="#2a3bd1"/>
<circle cx="226.9" cy="224.6" r="1.4" fill="#2a3bd1"/>
<circle cx="262.3" cy="224.6" r="1.4" fill="#2a3bd1"/>
<circle cx="297.7" cy="224.6" r="1.4" fill="#2a3bd1"/>
<circle cx="333.1" cy="224.6" r="1.4" fill="#2a3bd1"/>
<circle cx="368.5" cy="224.6" r="1.4" fill="#2a3bd1"/>
<circle cx="403.8" cy="224.6" r="1.4" fill="#2a3bd1"/>
<circle cx="439.2" cy="224.6" r="1.4" fill="#2a3bd1"/>
<circle cx="474.6" cy="224.6" r="1.4" fill="#2a3bd1"/>
<circle cx="82.9" cy="225.7" r="1.4" fill="#2a3bd1"/>
<circle cx="148.6" cy="225.7" r="1.4" fill="#2a3bd1"/>
<circle cx="214.3" cy="225.7" r="1.4" fill="#2a3bd1"/>
<circle cx="345.7" cy="225.7" r="1.4" fill="#2a3bd1"/>
<circle cx="411.4" cy="225.7" r="1.4" fill="#2a3bd1"/>
<circle cx="477.1" cy="225.7" r="1.4" fill="#2a3bd1"/>
<circle cx="80.7" cy="226.7" r="1.4" fill="#2a3bd1"/>
<circle cx="111.3" cy="226.7" r="1.4" fill="#2a3bd1"/>
<circle cx="172.7" cy="226.7" r="1.4" fill="#2a3bd1"/>
<circle cx="264.7" cy="226.7" r="1.4" fill="#2a3bd1"/>
<circle cx="295.3" cy="226.7" r="1.4" fill="#2a3bd1"/>
<circle cx="387.3" cy="226.7" r="1.4" fill="#2a3bd1"/>
<circle cx="448.7" cy="226.7" r="1.4" fill="#2a3bd1"/>
<circle cx="479.3" cy="226.7" r="1.4" fill="#2a3bd1"/>
<circle cx="78.8" cy="227.5" r="1.4" fill="#2a3bd1"/>
<circle cx="136.2" cy="227.5" r="1.4" fill="#2a3bd1"/>
<circle cx="193.8" cy="227.5" r="1.4" fill="#2a3bd1"/>
<circle cx="251.2" cy="227.5" r="1.4" fill="#2a3bd1"/>
<circle cx="308.8" cy="227.5" r="1.4" fill="#2a3bd1"/>
<circle cx="366.2" cy="227.5" r="1.4" fill="#2a3bd1"/>
<circle cx="423.8" cy="227.5" r="1.4" fill="#2a3bd1"/>
<circle cx="481.2" cy="227.5" r="1.4" fill="#2a3bd1"/>
<circle cx="77.1" cy="228.2" r="1.4" fill="#2a3bd1"/>
<circle cx="104.1" cy="228.2" r="1.4" fill="#2a3bd1"/>
<circle cx="131.2" cy="228.2" r="1.4" fill="#2a3bd1"/>
<circle cx="158.2" cy="228.2" r="1.4" fill="#2a3bd1"/>
<circle cx="185.3" cy="228.2" r="1.4" fill="#2a3bd1"/>
<circle cx="212.4" cy="228.2" r="1.4" fill="#2a3bd1"/>
<circle cx="239.4" cy="228.2" r="1.4" fill="#2a3bd1"/>
<circle cx="266.5" cy="228.2" r="1.4" fill="#2a3bd1"/>
<circle cx="293.5" cy="228.2" r="1.4" fill="#2a3bd1"/>
<circle cx="320.6" cy="228.2" r="1.4" fill="#2a3bd1"/>
<circle cx="347.6" cy="228.2" r="1.4" fill="#2a3bd1"/>
<circle cx="374.7" cy="228.2" r="1.4" fill="#2a3bd1"/>
<circle cx="401.8" cy="228.2" r="1.4" fill="#2a3bd1"/>
<circle cx="428.8" cy="228.2" r="1.4" fill="#2a3bd1"/>
<circle cx="455.9" cy="228.2" r="1.4" fill="#2a3bd1"/>
<circle cx="482.9" cy="228.2" r="1.4" fill="#2a3bd1"/>
<circle cx="75.6" cy="228.9" r="1.4" fill="#2a3bd1"/>
<circle cx="177.8" cy="228.9" r="1.4" fill="#2a3bd1"/>
<circle cx="228.9" cy="228.9" r="1.4" fill="#2a3bd1"/>
<circle cx="331.1" cy="228.9" r="1.4" fill="#2a3bd1"/>
<circle cx="382.2" cy="228.9" r="1.4" fill="#2a3bd1"/>
<circle cx="484.4" cy="228.9" r="1.4" fill="#2a3bd1"/>
<circle cx="74.2" cy="229.5" r="1.4" fill="#2a3bd1"/>
<circle cx="98.4" cy="229.5" r="1.4" fill="#2a3bd1"/>
<circle cx="122.6" cy="229.5" r="1.4" fill="#2a3bd1"/>
<circle cx="146.8" cy="229.5" r="1.4" fill="#2a3bd1"/>
<circle cx="171.1" cy="229.5" r="1.4" fill="#2a3bd1"/>
<circle cx="195.3" cy="229.5" r="1.4" fill="#2a3bd1"/>
<circle cx="219.5" cy="229.5" r="1.4" fill="#2a3bd1"/>
<circle cx="243.7" cy="229.5" r="1.4" fill="#2a3bd1"/>
<circle cx="267.9" cy="229.5" r="1.4" fill="#2a3bd1"/>
<circle cx="292.1" cy="229.5" r="1.4" fill="#2a3bd1"/>
<circle cx="316.3" cy="229.5" r="1.4" fill="#2a3bd1"/>
<circle cx="340.5" cy="229.5" r="1.4" fill="#2a3bd1"/>
<circle cx="364.7" cy="229.5" r="1.4" fill="#2a3bd1"/>
<circle cx="388.9" cy="229.5" r="1.4" fill="#2a3bd1"/>
<circle cx="413.2" cy="229.5" r="1.4" fill="#2a3bd1"/>
<circle cx="437.4" cy="229.5" r="1.4" fill="#2a3bd1"/>
<circle cx="461.6" cy="229.5" r="1.4" fill="#2a3bd1"/>
<circle cx="485.8" cy="229.5" r="1.4" fill="#2a3bd1"/>
<circle cx="73.0" cy="230.0" r="1.4" fill="#2a3bd1"/>
<circle cx="119.0" cy="230.0" r="1.4" fill="#2a3bd1"/>
<circle cx="211.0" cy="230.0" r="1.4" fill="#2a3bd1"/>
<circle cx="257.0" cy="230.0" r="1.4" fill="#2a3bd1"/>
<circle cx="303.0" cy="230.0" r="1.4" fill="#2a3bd1"/>
<circle cx="349.0" cy="230.0" r="1.4" fill="#2a3bd1"/>
<circle cx="441.0" cy="230.0" r="1.4" fill="#2a3bd1"/>
<circle cx="487.0" cy="230.0" r="1.4" fill="#2a3bd1"/>
<circle cx="71.9" cy="230.5" r="1.4" fill="#2a3bd1"/>
<circle cx="93.8" cy="230.5" r="1.4" fill="#2a3bd1"/>
<circle cx="137.6" cy="230.5" r="1.4" fill="#2a3bd1"/>
<circle cx="159.5" cy="230.5" r="1.4" fill="#2a3bd1"/>
<circle cx="225.2" cy="230.5" r="1.4" fill="#2a3bd1"/>
<circle cx="269.0" cy="230.5" r="1.4" fill="#2a3bd1"/>
<circle cx="291.0" cy="230.5" r="1.4" fill="#2a3bd1"/>
<circle cx="334.8" cy="230.5" r="1.4" fill="#2a3bd1"/>
<circle cx="400.5" cy="230.5" r="1.4" fill="#2a3bd1"/>
<circle cx="422.4" cy="230.5" r="1.4" fill="#2a3bd1"/>
<circle cx="466.2" cy="230.5" r="1.4" fill="#2a3bd1"/>
<circle cx="488.1" cy="230.5" r="1.4" fill="#2a3bd1"/>
<circle cx="70.9" cy="230.9" r="1.4" fill="#2a3bd1"/>
<circle cx="112.7" cy="230.9" r="1.4" fill="#2a3bd1"/>
<circle cx="154.5" cy="230.9" r="1.4" fill="#2a3bd1"/>
<circle cx="196.4" cy="230.9" r="1.4" fill="#2a3bd1"/>
<circle cx="238.2" cy="230.9" r="1.4" fill="#2a3bd1"/>
<circle cx="321.8" cy="230.9" r="1.4" fill="#2a3bd1"/>
<circle cx="363.6" cy="230.9" r="1.4" fill="#2a3bd1"/>
<circle cx="405.5" cy="230.9" r="1.4" fill="#2a3bd1"/>
<circle cx="447.3" cy="230.9" r="1.4" fill="#2a3bd1"/>
<circle cx="489.1" cy="230.9" r="1.4" fill="#2a3bd1"/>
<circle cx="70.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="90.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="110.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="130.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="150.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="170.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="190.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="210.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="230.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="250.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="270.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="290.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="310.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="330.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="350.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="370.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="390.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="410.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="430.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="450.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="470.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="490.0" cy="231.3" r="1.4" fill="#2a3bd1"/>
<circle cx="69.2" cy="231.7" r="1.4" fill="#2a3bd1"/>
<circle cx="145.8" cy="231.7" r="1.4" fill="#2a3bd1"/>
<circle cx="184.2" cy="231.7" r="1.4" fill="#2a3bd1"/>
<circle cx="260.8" cy="231.7" r="1.4" fill="#2a3bd1"/>
<circle cx="299.2" cy="231.7" r="1.4" fill="#2a3bd1"/>
<circle cx="375.8" cy="231.7" r="1.4" fill="#2a3bd1"/>
<circle cx="414.2" cy="231.7" r="1.4" fill="#2a3bd1"/>
<circle cx="490.8" cy="231.7" r="1.4" fill="#2a3bd1"/>
<circle cx="68.4" cy="232.0" r="1.4" fill="#2a3bd1"/>
<circle cx="86.8" cy="232.0" r="1.4" fill="#2a3bd1"/>
<circle cx="105.2" cy="232.0" r="1.4" fill="#2a3bd1"/>
<circle cx="123.6" cy="232.0" r="1.4" fill="#2a3bd1"/>
<circle cx="160.4" cy="232.0" r="1.4" fill="#2a3bd1"/>
<circle cx="178.8" cy="232.0" r="1.4" fill="#2a3bd1"/>
<circle cx="197.2" cy="232.0" r="1.4" fill="#2a3bd1"/>
<circle cx="215.6" cy="232.0" r="1.4" fill="#2a3bd1"/>
<circle cx="252.4" cy="232.0" r="1.4" fill="#2a3bd1"/>
<circle cx="270.8" cy="232.0" r="1.4" fill="#2a3bd1"/>
<circle cx="289.2" cy="232.0" r="1.4" fill="#2a3bd1"/>
<circle cx="307.6" cy="232.0" r="1.4" fill="#2a3bd1"/>
<circle cx="344.4" cy="232.0" r="1.4" fill="#2a3bd1"/>
<circle cx="362.8" cy="232.0" r="1.4" fill="#2a3bd1"/>
<circle cx="381.2" cy="232.0" r="1.4" fill="#2a3bd1"/>
<circle cx="399.6" cy="232.0" r="1.4" fill="#2a3bd1"/>
<circle cx="436.4" cy="232.0" r="1.4" fill="#2a3bd1"/>
<circle cx="454.8" cy="232.0" r="1.4" fill="#2a3bd1"/>
<circle cx="473.2" cy="232.0" r="1.4" fill="#2a3bd1"/>
<circle cx="491.6" cy="232.0" r="1.4" fill="#2a3bd1"/>
<circle cx="67.7" cy="232.3" r="1.4" fill="#2a3bd1"/>
<circle cx="103.1" cy="232.3" r="1.4" fill="#2a3bd1"/>
<circle cx="138.5" cy="232.3" r="1.4" fill="#2a3bd1"/>
<circle cx="173.8" cy="232.3" r="1.4" fill="#2a3bd1"/>
<circle cx="209.2" cy="232.3" r="1.4" fill="#2a3bd1"/>
<circle cx="244.6" cy="232.3" r="1.4" fill="#2a3bd1"/>
<circle cx="315.4" cy="232.3" r="1.4" fill="#2a3bd1"/>
<circle cx="350.8" cy="232.3" r="1.4" fill="#2a3bd1"/>
<circle cx="386.2" cy="232.3" r="1.4" fill="#2a3bd1"/>
<circle cx="421.5" cy="232.3" r="1.4" fill="#2a3bd1"/>
<circle cx="456.9" cy="232.3" r="1.4" fill="#2a3bd1"/>
<circle cx="492.3" cy="232.3" r="1.4" fill="#2a3bd1"/>
<circle cx="67.0" cy="232.6" r="1.4" fill="#2a3bd1"/>
<circle cx="84.1" cy="232.6" r="1.4" fill="#2a3bd1"/>
<circle cx="118.1" cy="232.6" r="1.4" fill="#2a3bd1"/>
<circle cx="135.2" cy="232.6" r="1.4" fill="#2a3bd1"/>
<circle cx="169.3" cy="232.6" r="1.4" fill="#2a3bd1"/>
<circle cx="186.3" cy="232.6" r="1.4" fill="#2a3bd1"/>
<circle cx="220.4" cy="232.6" r="1.4" fill="#2a3bd1"/>
<circle cx="237.4" cy="232.6" r="1.4" fill="#2a3bd1"/>
<circle cx="271.5" cy="232.6" r="1.4" fill="#2a3bd1"/>
<circle cx="288.5" cy="232.6" r="1.4" fill="#2a3bd1"/>
<circle cx="322.6" cy="232.6" r="1.4" fill="#2a3bd1"/>
<circle cx="339.6" cy="232.6" r="1.4" fill="#2a3bd1"/>
<circle cx="373.7" cy="232.6" r="1.4" fill="#2a3bd1"/>
<circle cx="390.7" cy="232.6" r="1.4" fill="#2a3bd1"/>
<circle cx="424.8" cy="232.6" r="1.4" fill="#2a3bd1"/>
<circle cx="441.9" cy="232.6" r="1.4" fill="#2a3bd1"/>
<circle cx="475.9" cy="232.6" r="1.4" fill="#2a3bd1"/>
<circle cx="493.0" cy="232.6" r="1.4" fill="#2a3bd1"/>
<circle cx="66.4" cy="232.9" r="1.4" fill="#2a3bd1"/>
<circle cx="99.3" cy="232.9" r="1.4" fill="#2a3bd1"/>
<circle cx="132.1" cy="232.9" r="1.4" fill="#2a3bd1"/>
<circle cx="197.9" cy="232.9" r="1.4" fill="#2a3bd1"/>
<circle cx="230.7" cy="232.9" r="1.4" fill="#2a3bd1"/>
<circle cx="263.6" cy="232.9" r="1.4" fill="#2a3bd1"/>
<circle cx="296.4" cy="232.9" r="1.4" fill="#2a3bd1"/>
<circle cx="329.3" cy="232.9" r="1.4" fill="#2a3bd1"/>
<circle cx="362.1" cy="232.9" r="1.4" fill="#2a3bd1"/>
<circle cx="427.9" cy="232.9" r="1.4" fill="#2a3bd1"/>
<circle cx="460.7" cy="232.9" r="1.4" fill="#2a3bd1"/>
<circle cx="493.6" cy="232.9" r="1.4" fill="#2a3bd1"/>
<circle cx="65.9" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="81.7" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="97.6" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="113.4" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="129.3" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="145.2" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="161.0" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="176.9" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="192.8" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="208.6" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="224.5" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="240.3" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="256.2" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="272.1" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="287.9" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="303.8" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="319.7" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="335.5" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="351.4" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="367.2" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="383.1" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="399.0" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="414.8" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="430.7" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="446.6" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="462.4" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="478.3" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="494.1" cy="233.1" r="1.4" fill="#2a3bd1"/>
<circle cx="65.3" cy="233.3" r="1.4" fill="#2a3bd1"/>
<circle cx="157.3" cy="233.3" r="1.4" fill="#2a3bd1"/>
<circle cx="218.7" cy="233.3" r="1.4" fill="#2a3bd1"/>
<circle cx="249.3" cy="233.3" r="1.4" fill="#2a3bd1"/>
<circle cx="310.7" cy="233.3" r="1.4" fill="#2a3bd1"/>
<circle cx="341.3" cy="233.3" r="1.4" fill="#2a3bd1"/>
<circle cx="402.7" cy="233.3" r="1.4" fill="#2a3bd1"/>
<circle cx="494.7" cy="233.3" r="1.4" fill="#2a3bd1"/>
<line x1="50" y1="240" x2="520" y2="240" stroke="#1b2160" stroke-width="1.5"/>
<line x1="50" y1="240" x2="50" y2="28" stroke="#1b2160" stroke-width="1.5"/>
<line x1="50" y1="200.0" x2="510" y2="200.0" stroke="#15803d" stroke-width="1.5" stroke-dasharray="6 4"/>
<text x="516" y="205.0" fill="#15803d">ε</text>
<text x="50" y="260" text-anchor="middle">0</text>
<text x="280.0" y="260" text-anchor="middle">½</text>
<text x="510" y="260" text-anchor="middle">1</text>
<text x="42" y="45" text-anchor="end">1</text>
<text x="42" y="145.0" text-anchor="end">½</text>
<text x="335.2" y="116.0" fill="#e8553a">11 points on or above ε = 1/5</text>
<text x="335.2" y="136.0" fill="#2a3bd1">all others lie below the line</text>
</g>
</svg>
```

$T$ is discontinuous at every rational (irrationals nearby give values 0, but $T(p/q) = 1/q > 0$) and continuous at every irrational (near an irrational, the only fractions are those with large denominators, so $T$ is small).

**Claim.** $T \in \mathcal{R}[0, 1]$ and $\int_0^1 T = 0$.

*Proof.* Every piece contains an irrational, where $T = 0$, and $T \ge 0$, so $m_i = 0$ and $L(T, P) = 0$ for every $P$. Given $\varepsilon > 0$, only finitely many points have $T(x) \ge \varepsilon/2$: those $p/q$ with $q \le 2/\varepsilon$. Call their number $N$. Take $n$ equal pieces of width $\delta = 1/n$. Each of the $N$ points lies in at most two pieces, so at most $2N$ pieces have $M_i > \varepsilon/2$, and on those $M_i \le 1$. On all other pieces $M_i < \varepsilon/2$. Hence

$$U(T, P) \le 2N \delta \cdot 1 + \frac{\varepsilon}{2} \cdot 1 < \varepsilon \quad \text{once } \delta < \frac{\varepsilon}{4N}.$$

So $U - L < \varepsilon$, $T$ is integrable, and since $0 = L \le \int T \le U < \varepsilon$ for every $\varepsilon$, the integral is 0. ∎

In the figure, with $\varepsilon = \tfrac15$ there are exactly 11 points on or above the line (denominators 1 to 5), and these are the only places that cost width.

### The real dividing line: Lebesgue's criterion

A set $E \subseteq \mathbb{R}$ has **measure zero** if for every $\varepsilon > 0$ it can be covered by countably many open intervals of total length less than $\varepsilon$. Every countable set $\{e_1, e_2, \dots\}$ has measure zero: cover $e_k$ by an interval of length $\varepsilon/2^{k+1}$, total less than $\varepsilon$. The Cantor set is uncountable and still has measure zero.

**Lebesgue's criterion** (stated without proof; it is beyond most entrance syllabi but its use is not): a bounded $f$ on $[a, b]$ is Riemann integrable **if and only if** its set of discontinuities has measure zero.

This explains the whole picture at once: $D$ breaks on all of $[0, 1]$ (not measure zero), $T$ breaks only on the rationals (countable), a monotone function has at most countably many jumps. It also gives quick answers:

- If $f \in \mathcal{R}[a, b]$ and $\varphi$ is continuous on an interval containing the range of $f$, then $\varphi \circ f \in \mathcal{R}[a, b]$, because $\varphi \circ f$ is continuous wherever $f$ is.
- The other order, $f \circ \varphi$, can fail even for continuous $\varphi$ and integrable $f$. This is a standard trap; the counterexamples are not simple, so just remember the asymmetry.

## Properties of the integral

All of these follow from the criterion. Let $f, g \in \mathcal{R}[a, b]$.

1. **Linearity.** $f + g$ and $cf$ are integrable, with $\int (f + g) = \int f + \int g$ and $\int cf = c \int f$. *Reason:* on any piece, $\sup(f + g) \le \sup f + \sup g$ and $\inf(f + g) \ge \inf f + \inf g$, so $U(f+g,P) - L(f+g,P) \le [U(f,P) - L(f,P)] + [U(g,P) - L(g,P)]$, and also $L(f,P) + L(g,P) \le L(f+g,P) \le U(f+g,P) \le U(f,P) + U(g,P)$, which pins the value. For $c < 0$, sup and inf swap.
2. **Monotonicity.** If $f \le g$ then $\int f \le \int g$ (each $U(f, P) \le U(g, P)$).
3. **Absolute value.** $|f|$ is integrable and $\left|\int f\right| \le \int |f|$. *Reason:* $\big||f(x)| - |f(y)|\big| \le |f(x) - f(y)|$, so the oscillation of $|f|$ on any piece is at most that of $f$. The inequality follows from $-|f| \le f \le |f|$.
4. **Products.** $fg$ is integrable. *Reason:* with $|f| \le M$, $|f(x)^2 - f(y)^2| = |f(x) + f(y)|\,|f(x) - f(y)| \le 2M |f(x) - f(y)|$, so $f^2$ has at most $2M$ times the oscillation, and $f^2$ is integrable. Then $fg = \tfrac14\big[(f+g)^2 - (f-g)^2\big]$.
5. **Splitting the interval.** For $a < c < b$, $f \in \mathcal{R}[a, b]$ if and only if it is integrable on both $[a, c]$ and $[c, b]$, and then $\int_a^b = \int_a^c + \int_c^b$ (add $c$ to the partition).
6. **Mean value theorem for integrals.** If $f$ is continuous on $[a, b]$, then $\int_a^b f = f(c)(b - a)$ for some $c \in [a, b]$. *Reason:* with $m, M$ the min and max of $f$, monotonicity gives $m \le \frac{1}{b-a}\int_a^b f \le M$, and the intermediate value theorem gives a $c$ where $f$ takes that value.

Warning about property 3: the converse fails. If $f = 1$ on rationals and $-1$ on irrationals, then $|f| = 1$ and $f^2 = 1$ are integrable but $f$ is not ($U = 1$, $L = -1$ on every partition).

## The fundamental theorem, with its exact hypotheses

The fundamental theorem has two halves, and exams test the hypotheses of each.

**Part 1 (integrating then differentiating).** Let $f \in \mathcal{R}[a, b]$ and $F(x) = \int_a^x f(t)\, dt$. Then:

- $F$ is **Lipschitz**, hence uniformly continuous: if $|f| \le M$ then $|F(x) - F(y)| = \left|\int_y^x f\right| \le M|x - y|$.
- If $f$ is **continuous at** $c$, then $F$ is differentiable at $c$ and $F'(c) = f(c)$.

*Proof of the second point.* For $h \ne 0$ small,

$$\frac{F(c + h) - F(c)}{h} - f(c) = \frac1h \int_c^{c+h} \big(f(t) - f(c)\big)\, dt,$$

so its absolute value is at most $\sup\{|f(t) - f(c)| : |t - c| \le |h|\}$, which tends to 0 by continuity at $c$. ∎

The hypothesis matters. For $f(x) = -1$ on $[-1, 0)$ and $1$ on $[0, 1]$, $F(x) = \int_{-1}^x f = |x| - 1$, which has a corner at 0, exactly where $f$ jumps.

**Part 2 (differentiating then integrating).** If $F$ is continuous on $[a, b]$, differentiable on $(a, b)$, and $F' = f$ is **Riemann integrable** on $[a, b]$ (define $f$ at the endpoints however you like), then $\int_a^b f = F(b) - F(a)$.

*Proof.* Take any partition $P$. On each piece the mean value theorem gives $t_i \in (x_{i-1}, x_i)$ with $F(x_i) - F(x_{i-1}) = F'(t_i)\Delta x_i = f(t_i) \Delta x_i$, and this lies between $m_i \Delta x_i$ and $M_i \Delta x_i$. Summing, the left side telescopes:

$$L(f, P) \le F(b) - F(a) \le U(f, P) \quad \text{for every } P.$$

So $F(b) - F(a)$ lies between the lower and upper integrals, which are equal. ∎

Notice what Part 2 does **not** say. A derivative need not be integrable. $F(x) = x^2 \sin(1/x^2)$ with $F(0) = 0$ is differentiable everywhere, with $F'(x) = 2x \sin(1/x^2) - \tfrac{2}{x}\cos(1/x^2)$ for $x \ne 0$, which is **unbounded** near 0, so $F'$ is not Riemann integrable on $[0, 1]$. (Volterra built a function with a *bounded* derivative that is still not Riemann integrable.) For the chain rule version used in exams,

$$\frac{d}{dx}\int_{u(x)}^{v(x)} f(t)\, dt = f(v(x))\, v'(x) - f(u(x))\, u'(x) \quad \text{for continuous } f \text{ and differentiable } u, v.$$

## Worked examples, from definition to TIFR

**Example 1 (from the definition).** Show $\int_0^b x^2\, dx = b^3/3$ without antiderivatives.

With $n$ equal pieces of width $b/n$, the function increases, so

$$U_n = \frac{b^3}{n^3}\sum_{k=1}^n k^2 = \frac{b^3 (n+1)(2n+1)}{6n^2}, \qquad L_n = \frac{b^3}{n^3}\sum_{k=0}^{n-1} k^2 = \frac{b^3 (n-1)(2n-1)}{6n^2}.$$

$U_n - L_n = b^3/n \to 0$, so $x^2$ is integrable, and both tend to $b^3/3$. **Answer: $b^3/3$.** You can watch the squeeze numerically:

```python
from fractions import Fraction as Fr
import math

def lower_upper(f, a, b, n):
    """Lower and upper sums of an increasing f on [a, b] with n equal strips."""
    h = Fr(b - a, n)
    xs = [a + i * h for i in range(n + 1)]
    L = sum(f(xs[i]) * h for i in range(n))      # min on each strip is at the left end
    U = sum(f(xs[i + 1]) * h for i in range(n))  # max is at the right end
    return L, U

for n in [4, 10, 100, 1000]:
    L, U = lower_upper(lambda x: x * x, 0, 1, n)
    print(n, float(L), float(U), U - L)

for n in [10, 1000, 100000]:  # sum of n/(n^2+k^2) tends to pi/4
    print(n, sum(n / (n * n + k * k) for k in range(1, n + 1)), math.pi / 4)
```

It prints the pairs $(0.21875, 0.46875)$, $(0.285, 0.385)$, $(0.32835, 0.33835)$, $(0.3328335, 0.3338335)$ with gaps exactly $1/4, 1/10, 1/100, 1/1000$, then sums $0.75998$, $0.785148$, $0.7853957$ approaching $\pi/4 \approx 0.7853982$.

**Example 2 (a function that is integrable nowhere near "nice").** Let $f(x) = x$ for rational $x$ and $0$ for irrational $x$, on $[0, 1]$. Is it integrable?

Every piece contains irrationals, so $m_i = 0$ and $L = 0$. Rationals are dense, so $M_i = x_i$ (the right endpoint). Then

$$U(f, P) = \sum x_i \Delta x_i \ge \sum \frac{x_i + x_{i-1}}{2}\,\Delta x_i = \frac12 \sum (x_i^2 - x_{i-1}^2) = \frac12.$$

So the upper integral is at least $\tfrac12$ (in fact exactly $\tfrac12$, the limit of $U$ for equal pieces), the lower integral is 0, and **$f$ is not integrable**. It is continuous only at $x = 0$, which agrees with Lebesgue's criterion.

**Example 3 (a limit of sums, JAM style).** Find $\displaystyle\lim_{n\to\infty} \sum_{k=1}^n \frac{n}{n^2 + k^2}$.

Divide top and bottom by $n^2$: the sum is $\frac1n \sum_{k=1}^n \frac{1}{1 + (k/n)^2}$, a right-endpoint Riemann sum for $\frac{1}{1+x^2}$ on $[0, 1]$, which is continuous. So the limit is $\int_0^1 \frac{dx}{1+x^2} = $ **$\pi/4$**. More of this pattern is in [Integration techniques](/lessons/integration-techniques).

**Example 4 (differentiating an integral).** Find $F'(x)$ for $F(x) = \int_0^{x^2} \sin(t^2)\, dt$, and find $\lim_{x \to 0} \frac{1}{x^3}\int_0^x \sin(t^2)\, dt$.

By the chain-rule form, $F'(x) = \sin(x^4) \cdot 2x$. **$F'(x) = 2x\sin(x^4)$.** For the limit, both top and bottom tend to 0; L'Hospital and Part 1 give $\lim \frac{\sin(x^2)}{3x^2} = $ **$\tfrac13$**.

**Example 5 (positivity, a standard proof question).** Let $f$ be continuous on $[a, b]$, $f \ge 0$, and $\int_a^b f = 0$. Prove $f \equiv 0$.

Suppose $f(c) > 0$ for some $c$. By continuity there is an interval $[\alpha, \beta] \ni c$ of positive length on which $f > f(c)/2$. Then, as $f \ge 0$ elsewhere, $\int_a^b f \ge \int_\alpha^\beta f \ge \frac{f(c)}{2}(\beta - \alpha) > 0$, a contradiction. ∎ (Continuity is needed: Thomae's function is $\ge 0$ with integral 0 but is not zero.)

**Example 6 (TIFR/NBHM level).** Let $f$ be continuous on $[0, 1]$. Prove that $\displaystyle\lim_{n \to \infty} n \int_0^1 x^n f(x)\, dx = f(1)$.

Write $f(x) = f(1) + (f(x) - f(1))$. The first part gives $n \int_0^1 x^n f(1)\, dx = \frac{n}{n+1} f(1) \to f(1)$. For the rest, let $\varepsilon > 0$, let $|f| \le M$, and choose $\delta \in (0, 1)$ with $|f(x) - f(1)| < \varepsilon$ on $[1 - \delta, 1]$. Then

$$\left| n\int_0^1 x^n (f(x) - f(1))\, dx \right| \le n \int_0^{1-\delta} x^n \cdot 2M\, dx + n \int_{1-\delta}^1 x^n \varepsilon\, dx \le \frac{2Mn}{n+1}(1 - \delta)^{n+1} + \varepsilon.$$

The first term tends to 0 because $(1-\delta)^{n+1}$ decays geometrically, so the expression is below $2\varepsilon$ for large $n$. Hence the limit is **$f(1)$**. (For $f = \cos$, the values at $n = 10, 100, 1000$ are $0.5514, 0.5431, 0.5406$, approaching $\cos 1 \approx 0.5403$.) The weight $n x^n$ piles all its mass near $x = 1$; that is the intuition to remember.

## Shortcuts and traps

- **To prove integrability, find one partition.** Riemann's criterion needs a single $P$ with $U - L < \varepsilon$. Split the interval into "small oscillation" pieces and "small width" pieces.
- **Bounded is part of the deal.** $1/\sqrt{x}$ on $(0, 1]$ is not Riemann integrable on $[0, 1]$, whatever you set at 0; $\int_0^1 x^{-1/2}\,dx = 2$ is an improper integral.
- **Count discontinuities, then think measure zero.** Finitely many or countably many discontinuities: integrable (if bounded). Discontinuous on an interval: not integrable.
- **$|f|$ or $f^2$ integrable does not make $f$ integrable.** The $\pm 1$ on rationals and irrationals example kills both.
- **$\varphi \circ f$ is safe for continuous $\varphi$; $f \circ \varphi$ is not.**
- **FTC Part 1 needs continuity at the point,** not just integrability. FTC Part 2 needs $F'$ integrable, which is not automatic.
- **Changing finitely many values changes nothing;** changing countably many can destroy integrability (turn the zero function into Dirichlet's function).
- **Limits of sums:** spot $\frac1n\sum f(k/n)$; the shift from $k = 0$ to $k = n$ or $n - 1$ does not change the limit, since one term is only $\frac1n f(\cdot) \to 0$.
- **Pointwise limits of integrable functions need not be integrable.** List the rationals as $r_1, r_2, \dots$ and let $f_n$ be 1 at $r_1, \dots, r_n$ and 0 elsewhere: each $f_n$ is integrable, but the limit is Dirichlet's function. Swapping limit and integral needs uniform convergence; see [Uniform convergence](/lessons/uniform-convergence).

## Test yourself

<details><summary>1. Is f(x) = sin(1/x) for x not 0, with f(0) = 5, Riemann integrable on [-1, 1]?</summary>

**Yes.** It is bounded (by 5) and continuous except at the single point 0. The value at one point is irrelevant.
</details>

<details><summary>2. Evaluate the limit of (1/n) times the sum of e to the power k/n, for k from 1 to n.</summary>

It is a right-endpoint Riemann sum for $e^x$ on $[0, 1]$, so the limit is $\int_0^1 e^x\, dx = $ **$e - 1$**.
</details>

<details><summary>3. True or false: if |f| is Riemann integrable on [0, 1], so is f.</summary>

**False.** Take $f = 1$ on rationals and $-1$ on irrationals. Then $|f| \equiv 1$, but $U(f, P) = 1$ and $L(f, P) = -1$ for every partition.
</details>

<details><summary>4. Differentiate G(x), the integral from x to x cubed of 1/(1 + t to the 4).</summary>

$G'(x) = \dfrac{3x^2}{1 + x^{12}} - \dfrac{1}{1 + x^4}$, by the chain-rule form of the fundamental theorem (the integrand is continuous).
</details>

<details><summary>5. Let f(1/n) = 1/n for every positive integer n and f(x) = 0 at all other points of [0, 1]. Is f integrable, and what is its integral?</summary>

**Yes, with integral 0.** $f$ is bounded, continuous at 0 (the values $1/n$ tend to 0) and at every point not of the form $1/n$, so its discontinuities form a countable set, of measure zero. Every lower sum is 0 because each piece contains points where $f = 0$ and $f \ge 0$; so the integral, which equals the lower integral, is 0. (A direct proof: only finitely many $1/n$ exceed $\varepsilon/2$; copy the Thomae argument.)
</details>

<details><summary>6. If f is continuous on [0, 1] and its integral over [0, 1] is 0, must f vanish somewhere? Must it vanish everywhere?</summary>

It must vanish **somewhere**: by the mean value theorem for integrals, $0 = \int_0^1 f = f(c)$ for some $c$. It need not vanish everywhere: $f(x) = x - \tfrac12$ has integral 0. (If also $f \ge 0$, then $f \equiv 0$, by Example 5.)
</details>

<details><summary>7. True or false: every function with an antiderivative on [0, 1] is Riemann integrable there.</summary>

**False.** $F(x) = x^2\sin(1/x^2)$, $F(0) = 0$, is differentiable on $[0, 1]$, but $F'$ is unbounded near 0, so it is not Riemann integrable. Being a derivative and being integrable are independent properties.
</details>
