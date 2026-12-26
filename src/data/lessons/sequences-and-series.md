---
slug: sequences-and-series
title: Sequences and series: limits, limsup and every convergence test
subject: Mathematics
unit: Real analysis
exams: tifr, isi-cmi, cmi, imsc, iit-jam
level: First-year university to exam level
summary: How to prove a sequence converges, what limsup and liminf really measure, which convergence test to reach for and why each one works, and the strange behaviour of conditionally convergent series, where rearranging the terms changes the sum.
refs:
  - MIT OpenCourseWare 18.100A: Real Analysis | https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/
  - OpenStax Calculus Volume 2, chapter 5: Sequences and Series | https://openstax.org/books/calculus-volume-2/pages/5-introduction
  - NPTEL: Real Analysis I (IIT Kanpur) | https://nptel.ac.in/courses/111104085
  - Wikipedia: Riemann series theorem | https://en.wikipedia.org/wiki/Riemann_series_theorem
---

## How far can a stack of books lean?

Put a book on a table and slide it out until it is about to fall: its centre sits exactly at the edge, so it overhangs by half its length. Now take a stack of books and push each one out as far as the stack below it allows. The top book can stick out $\frac12$ beyond the second, the top two together $\frac14$ beyond the third, then $\frac16$, then $\frac18$. (Each time, the centre of mass of the books above sits exactly over the edge of the book below.) With $n$ books, the total overhang is

$$\frac12\left(1 + \frac12 + \frac13 + \cdots + \frac1n\right).$$

```figure Five equal books, each pushed out as far as balance allows: the k-th book from the top sticks out 1/(2k) beyond the one below. With just four books the top one already clears the table edge completely. The overhang grows like half the harmonic series, so it has no limit, but it grows very slowly.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five books stacked in a staircase leaning out over a table edge; the offsets from the top are one half, one quarter, one sixth, one eighth and one tenth of a book length, and the top book lies entirely beyond the edge. A small table lists overhangs for 4, 10, 100 and 1000 books">
<rect width="560" height="280" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="20" y="225.7" width="173.7" height="34.3" rx="0" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>
<text x="106.9" y="246.3" font-size="13" fill="#64748b" text-anchor="middle">table</text>
<rect x="96" y="194.2" width="108.6" height="31.5" rx="0" fill="#e8553a" fill-opacity="0.35" stroke="#1b2160" stroke-width="1.2"/>
<text x="208.9" y="214.1" font-size="13" fill="#1b2160" text-anchor="start">+1/10</text>
<rect x="109.6" y="159.9" width="108.6" height="31.5" rx="0" fill="#b7791f" fill-opacity="0.35" stroke="#1b2160" stroke-width="1.2"/>
<text x="222.5" y="179.8" font-size="13" fill="#1b2160" text-anchor="start">+1/8</text>
<rect x="127.7" y="125.6" width="108.6" height="31.5" rx="0" fill="#15803d" fill-opacity="0.35" stroke="#1b2160" stroke-width="1.2"/>
<text x="240.6" y="145.5" font-size="13" fill="#1b2160" text-anchor="start">+1/6</text>
<rect x="154.8" y="91.3" width="108.6" height="31.5" rx="0" fill="#7c3aed" fill-opacity="0.35" stroke="#1b2160" stroke-width="1.2"/>
<text x="267.7" y="111.2" font-size="13" fill="#1b2160" text-anchor="start">+1/4</text>
<rect x="209.1" y="57" width="108.6" height="31.5" rx="0" fill="#2a3bd1" fill-opacity="0.35" stroke="#1b2160" stroke-width="1.2"/>
<text x="322" y="76.9" font-size="13" fill="#1b2160" text-anchor="start">+1/2</text>
<line x1="193.7" y1="260" x2="193.7" y2="26.9" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="197" y="37.1" font-size="13" fill="#64748b" text-anchor="start">table edge</text>
<text x="470" y="60" font-size="13" fill="#1b2160" text-anchor="middle" font-weight="bold">overhang with n books</text>
<text x="470" y="80" font-size="13" fill="#1b2160" text-anchor="middle">= ½(1 + ½ + ⅓ + … + 1/n)</text>
<text x="440" y="120" font-size="13" fill="#1b2160" text-anchor="middle">n = 4</text>
<text x="510" y="120" font-size="13" fill="#2a3bd1" text-anchor="middle" font-weight="bold">1.04</text>
<text x="440" y="142" font-size="13" fill="#1b2160" text-anchor="middle">n = 10</text>
<text x="510" y="142" font-size="13" fill="#2a3bd1" text-anchor="middle" font-weight="bold">1.46</text>
<text x="440" y="164" font-size="13" fill="#1b2160" text-anchor="middle">n = 100</text>
<text x="510" y="164" font-size="13" fill="#2a3bd1" text-anchor="middle" font-weight="bold">2.59</text>
<text x="440" y="186" font-size="13" fill="#1b2160" text-anchor="middle">n = 1000</text>
<text x="510" y="186" font-size="13" fill="#2a3bd1" text-anchor="middle" font-weight="bold">3.74</text>
<text x="470" y="225" font-size="13" fill="#64748b" text-anchor="middle">(in book lengths)</text>
</g>
</svg>
```

Can the stack reach two book lengths out? Three? A hundred? Each new book adds less than the one before, and the additions shrink to 0, so it is tempting to say the overhang must level off. It doesn't. The sum $1 + \frac12 + \frac13 + \cdots$ grows past every number, just very slowly: an overhang of 2 needs 31 books, 3 needs 227.

That is the whole subject in one picture. A **sequence** is a list $a_1, a_2, a_3, \ldots$; a **series** is what you get by adding up a sequence. Terms shrinking to 0 is necessary for a series to settle down, but not enough. This lesson gives the tools to decide, with proof, which series settle and which don't.

## Sequences: what convergence means

$a_n \to L$ means: however small a tolerance $\varepsilon > 0$ you choose, the sequence is eventually within $\varepsilon$ of $L$ and stays there. Precisely, there is an $N$ with $|a_n - L| < \varepsilon$ for all $n \ge N$. A convergent sequence has only one limit and is bounded.

### Monotone sequences

> **Monotone convergence theorem.** A bounded increasing sequence converges, to its supremum. (Likewise, bounded decreasing converges to its infimum.)

**Proof.** Let $L = \sup a_n$, which exists by the completeness of $\mathbb{R}$. Given $\varepsilon > 0$, $L - \varepsilon$ is not an upper bound, so some $a_N > L - \varepsilon$. For $n \ge N$, $L - \varepsilon < a_N \le a_n \le L$. $\blacksquare$

This is how you handle recursive sequences: prove bounded and monotone by induction, then find the limit from the recursion.

**Example.** $a_1 = \sqrt2$, $a_{n+1} = \sqrt{2 + a_n}$. If $a_n < 2$ then $a_{n+1} < \sqrt{4} = 2$, so all terms are below 2. And $a_{n+1}^2 - a_n^2 = 2 + a_n - a_n^2 = (2 - a_n)(1 + a_n) > 0$, so the sequence increases. It converges to some $L$, and passing to the limit in the recursion, $L = \sqrt{2 + L}$, so $L^2 - L - 2 = 0$ and **$L = 2$** (the root $-1$ is impossible, since all terms are positive).

**Example: the number $e$.** Let $e_n = \left(1 + \frac1n\right)^n$. By AM–GM applied to $n$ copies of $1 + \frac1n$ and one copy of 1,

$$\left(\frac{n\left(1 + \frac1n\right) + 1}{n + 1}\right)^{n+1} \ge \left(1 + \frac1n\right)^n\cdot 1, \quad\text{that is}\quad e_{n+1} \ge e_n.$$

And by the binomial theorem, $e_n = \sum_{k=0}^n\binom nk\frac{1}{n^k} \le \sum_{k=0}^n\frac{1}{k!} \le 1 + 1 + \frac12 + \frac14 + \cdots = 3$, because $\binom{n}{k}\frac{1}{n^k} = \frac{1}{k!}\cdot\frac nn\cdot\frac{n-1}{n}\cdots\frac{n-k+1}{n} \le \frac1{k!}$. Increasing and bounded, so the limit exists; we call it $e$.

### Limits worth knowing by heart

| Sequence | Limit | Why |
|---|---|---|
| $a^{1/n}$, $a > 0$ | 1 | for $a \ge 1$, $1 \le a^{1/n} \le n^{1/n}$ once $n \ge a$; for $a < 1$ take reciprocals |
| $n^{1/n}$ | 1 | write $n^{1/n} = 1 + h_n$; then $n = (1 + h_n)^n \ge \binom n2 h_n^2$, so $0 \le h_n \le \sqrt{\frac{2}{n - 1}}$ |
| $\frac{n^k}{a^n}$, $a > 1$ | 0 | the ratio of consecutive terms tends to $\frac1a < 1$ |
| $\frac{a^n}{n!}$ | 0 | the ratio is $\frac{a}{n + 1} \to 0$ |
| $\left(1 + \frac xn\right)^n$ | $e^x$ | from $e$ above, or take logs |
| $\frac{a_1 + \cdots + a_n}{n}$ when $a_n \to L$ | $L$ | Cesàro: averages inherit the limit |

### Subsequences, Bolzano–Weierstrass and Cauchy sequences

> **Bolzano–Weierstrass.** Every bounded sequence of real numbers has a convergent subsequence.

**Proof.** First, every sequence has a monotone subsequence. Call $n$ a *peak* if $a_n \ge a_m$ for all $m > n$. If there are infinitely many peaks $n_1 < n_2 < \cdots$, then $a_{n_1} \ge a_{n_2} \ge \cdots$ is decreasing. If there are finitely many, pick $n_1$ beyond the last peak; since $n_1$ is not a peak, some $n_2 > n_1$ has $a_{n_2} > a_{n_1}$; $n_2$ is not a peak either, and so on, giving an increasing subsequence. A bounded monotone subsequence converges by the monotone convergence theorem. $\blacksquare$

A sequence is **Cauchy** if its terms get close *to each other*: for every $\varepsilon > 0$ there is $N$ with $|a_m - a_n| < \varepsilon$ for all $m, n \ge N$. The value of this idea is that it doesn't mention the limit, so you can prove convergence without knowing what the limit is.

> **Cauchy criterion.** A real sequence converges if and only if it is Cauchy.

**Proof.** If $a_n \to L$, then $|a_m - a_n| \le |a_m - L| + |L - a_n| < \varepsilon$ once both are within $\frac\varepsilon2$ of $L$. Conversely, a Cauchy sequence is bounded (take $\varepsilon = 1$: all terms after $N$ lie within 1 of $a_N$). By Bolzano–Weierstrass some subsequence $a_{n_k} \to L$. Given $\varepsilon$, choose $N$ from the Cauchy condition for $\frac\varepsilon2$ and $k$ with $n_k \ge N$ and $|a_{n_k} - L| < \frac\varepsilon2$. For $n \ge N$, $|a_n - L| \le |a_n - a_{n_k}| + |a_{n_k} - L| < \varepsilon$. $\blacksquare$

This uses completeness of $\mathbb{R}$; in $\mathbb{Q}$ the decimal approximations to $\sqrt2$ are Cauchy but have no rational limit. The general setting is [metric spaces](/lessons/metric-spaces-compactness).

## Limsup and liminf

A divergent sequence can still have structure. $x_n = (-1)^n\left(1 + \frac1n\right)$ has no limit, but its even terms crowd towards 1 and its odd terms towards $-1$. The limsup and liminf record these two extremes.

Look at the tail from $n$ onwards and take its supremum, $s_n = \sup\{a_k : k \ge n\}$. As $n$ grows you take the sup over fewer terms, so $s_n$ can only go down. A decreasing sequence always has a limit (possibly $-\infty$), and that limit is the limsup:

$$\limsup_{n\to\infty}a_n = \lim_{n\to\infty}\,\sup_{k\ge n}a_k = \inf_{n}\sup_{k \ge n}a_k, \qquad \liminf_{n\to\infty}a_n = \lim_{n\to\infty}\,\inf_{k\ge n}a_k.$$

```figure The sequence xₙ = (−1)ⁿ(1 + 1/n) (blue dots). The coral staircase is the supremum of everything from n onwards; it can only step down, so it has a limit, the limsup, here 1. The violet staircase, the infimum of the tail, rises to the liminf, −1. The sequence diverges because the two differ.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dots of a sequence alternating between values just above 1 and just below minus 1, with a decreasing staircase above them settling at 1 and an increasing staircase below them settling at minus 1">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="45" y1="129.9" x2="540" y2="129.9" stroke="#64748b" stroke-width="1.3"/>
<line x1="45" y1="20" x2="45" y2="265" stroke="#64748b" stroke-width="1.3"/>
<line x1="124.8" y1="126.9" x2="124.8" y2="132.9" stroke="#64748b"/>
<text x="124.8" y="146.9" font-size="13" fill="#64748b" text-anchor="middle">5</text>
<line x1="204.7" y1="126.9" x2="204.7" y2="132.9" stroke="#64748b"/>
<text x="204.7" y="146.9" font-size="13" fill="#64748b" text-anchor="middle">10</text>
<line x1="284.5" y1="126.9" x2="284.5" y2="132.9" stroke="#64748b"/>
<text x="284.5" y="146.9" font-size="13" fill="#64748b" text-anchor="middle">15</text>
<line x1="364.4" y1="126.9" x2="364.4" y2="132.9" stroke="#64748b"/>
<text x="364.4" y="146.9" font-size="13" fill="#64748b" text-anchor="middle">20</text>
<line x1="444.2" y1="126.9" x2="444.2" y2="132.9" stroke="#64748b"/>
<text x="444.2" y="146.9" font-size="13" fill="#64748b" text-anchor="middle">25</text>
<line x1="524" y1="126.9" x2="524" y2="132.9" stroke="#64748b"/>
<text x="524" y="146.9" font-size="13" fill="#64748b" text-anchor="middle">30</text>
<line x1="42" y1="255.6" x2="48" y2="255.6" stroke="#64748b"/>
<text x="39" y="259.6" font-size="13" fill="#64748b" text-anchor="end">-2</text>
<line x1="42" y1="192.8" x2="48" y2="192.8" stroke="#64748b"/>
<text x="39" y="196.8" font-size="13" fill="#64748b" text-anchor="end">-1</text>
<line x1="42" y1="67.1" x2="48" y2="67.1" stroke="#64748b"/>
<text x="39" y="71.1" font-size="13" fill="#64748b" text-anchor="end">1</text>
<text x="538" y="123.9" font-size="13" fill="#64748b" text-anchor="end" font-style="italic">n</text>
<line x1="45" y1="67.1" x2="540" y2="67.1" stroke="#15803d" stroke-width="1.3" stroke-dasharray="5 4"/>
<line x1="45" y1="192.8" x2="540" y2="192.8" stroke="#15803d" stroke-width="1.3" stroke-dasharray="5 4"/>
<polyline points="53,35.7 69,35.7 69,35.7 84.9,35.7 84.9,51.4 100.9,51.4 100.9,51.4 116.9,51.4 116.9,56.6 132.8,56.6 132.8,56.6 148.8,56.6 148.8,59.3 164.8,59.3 164.8,59.3 180.7,59.3 180.7,60.8 196.7,60.8 196.7,60.8 212.7,60.8 212.7,61.9 228.6,61.9 228.6,61.9 244.6,61.9 244.6,62.6 260.6,62.6 260.6,62.6 276.5,62.6 276.5,63.2 292.5,63.2 292.5,63.2 308.5,63.2 308.5,63.6 324.4,63.6 324.4,63.6 340.4,63.6 340.4,64 356.4,64 356.4,64 372.3,64 372.3,64.3 388.3,64.3 388.3,64.3 404.3,64.3 404.3,64.5 420.2,64.5 420.2,64.5 436.2,64.5 436.2,64.7 452.2,64.7 452.2,64.7 468.1,64.7 468.1,64.9 484.1,64.9 484.1,64.9 500.1,64.9 500.1,65 516,65 516,65 532,65" fill="none" stroke="#e8553a" stroke-width="2.2" stroke-linejoin="round"/>
<polyline points="53,255.6 69,255.6 69,213.7 84.9,213.7 84.9,213.7 100.9,213.7 100.9,205.3 116.9,205.3 116.9,205.3 132.8,205.3 132.8,201.7 148.8,201.7 148.8,201.7 164.8,201.7 164.8,199.7 180.7,199.7 180.7,199.7 196.7,199.7 196.7,198.5 212.7,198.5 212.7,198.5 228.6,198.5 228.6,197.6 244.6,197.6 244.6,197.6 260.6,197.6 260.6,196.9 276.5,196.9 276.5,196.9 292.5,196.9 292.5,196.5 308.5,196.5 308.5,196.5 324.4,196.5 324.4,196.1 340.4,196.1 340.4,196.1 356.4,196.1 356.4,195.7 372.3,195.7 372.3,195.7 388.3,195.7 388.3,195.5 404.3,195.5 404.3,195.5 420.2,195.5 420.2,195.3 436.2,195.3 436.2,195.3 452.2,195.3 452.2,195.1 468.1,195.1 468.1,195.1 484.1,195.1 484.1,194.9 500.1,194.9 500.1,194.9 516,194.9 516,194.8 532,194.8" fill="none" stroke="#7c3aed" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="61" cy="255.6" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="76.9" cy="35.7" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="92.9" cy="213.7" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="108.9" cy="51.4" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="124.8" cy="205.3" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="140.8" cy="56.6" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="156.8" cy="201.7" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="172.7" cy="59.3" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="188.7" cy="199.7" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="204.7" cy="60.8" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="220.6" cy="198.5" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="236.6" cy="61.9" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="252.6" cy="197.6" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="268.5" cy="62.6" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="284.5" cy="196.9" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="300.5" cy="63.2" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="316.5" cy="196.5" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="332.4" cy="63.6" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="348.4" cy="196.1" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="364.4" cy="64" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="380.3" cy="195.7" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="396.3" cy="64.3" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="412.3" cy="195.5" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="428.2" cy="64.5" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="444.2" cy="195.3" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="460.2" cy="64.7" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="476.1" cy="195.1" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="492.1" cy="64.9" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="508.1" cy="194.9" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="524" cy="65" r="3" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<text x="300.5" y="43.2" font-size="13" fill="#e8553a" text-anchor="middle" font-weight="bold">sup of the tail, sₙ = sup{xₖ : k ≥ n}</text>
<text x="300.5" y="239.9" font-size="13" fill="#7c3aed" text-anchor="middle" font-weight="bold">inf of the tail</text>
<text x="533.6" y="84.7" font-size="13" fill="#15803d" text-anchor="end">limsup = 1</text>
<text x="533.6" y="183.3" font-size="13" fill="#15803d" text-anchor="end">liminf = −1</text>
</g>
</svg>
```

Three facts do most of the work:

1. **$\limsup a_n$ is the largest limit of any subsequence**, and $\liminf a_n$ the smallest. (So for bounded sequences they always exist, as Bolzano–Weierstrass suggests.)
2. **$a_n$ converges if and only if $\limsup a_n = \liminf a_n$** (finite), and then the common value is the limit.
3. **For any $\varepsilon > 0$**, eventually $a_n < \limsup a_n + \varepsilon$, while $a_n > \limsup a_n - \varepsilon$ happens infinitely often.

**Do not confuse limsup with sup.** For $a_n = \frac{1 + (-1)^n}{2} + \frac{(-1)^n}{n}$, the even terms are $1 + \frac1n$ and the odd ones $-\frac1n$. The largest term is $a_2 = \frac32$, so $\sup a_n = \frac32$; but $\limsup a_n = 1$ and $\liminf a_n = 0$. The sup can be decided by a few early terms; the limsup ignores any finite number of them.

## Series: the basic tests

A series $\sum a_n$ converges if its partial sums $S_N = a_1 + \cdots + a_N$ converge. Two series to compare everything with:

- **Geometric:** $\sum r^n$ converges if and only if $|r| < 1$, with $\sum_{n\ge0}r^n = \frac{1}{1 - r}$.
- **$p$-series:** $\sum\frac{1}{n^p}$ converges if and only if $p > 1$.

The first test to apply, always: **if $a_n \not\to 0$, the series diverges** (since $a_n = S_n - S_{n-1}$). The converse is false: the harmonic series. Group its terms:

$$1 + \frac12 + \underbrace{\frac13 + \frac14}_{\ge 2\cdot\frac14} + \underbrace{\frac15 + \cdots + \frac18}_{\ge 4\cdot\frac18} + \cdots \ge 1 + \frac12 + \frac12 + \frac12 + \cdots,$$

so $S_{2^k} \ge 1 + \frac k2$, which is unbounded.

### Tests for series of positive terms

For $a_n \ge 0$ the partial sums increase, so **the series converges if and only if the partial sums are bounded**. Every test below is a way of proving or refuting that bound.

- **Comparison.** If $0 \le a_n \le b_n$ and $\sum b_n$ converges, so does $\sum a_n$. If $\sum a_n$ diverges, so does $\sum b_n$.
- **Limit comparison.** If $a_n, b_n > 0$ and $\frac{a_n}{b_n} \to L$ with $0 < L < \infty$, they converge or diverge together. (Eventually $\frac L2 b_n \le a_n \le 2L b_n$.) In practice: find the dominant behaviour of $a_n$, a power of $n$, and compare with the $p$-series.
- **Integral test.** If $f$ is positive and decreasing on $[1, \infty)$, then $\sum f(n)$ and $\int_1^\infty f$ converge or diverge together, because $\int_{n}^{n+1}f \le f(n) \le \int_{n-1}^n f$. This proves the $p$-test; the integrals are in [integration techniques](/lessons/integration-techniques).
- **Cauchy condensation.** If $a_n \ge 0$ is decreasing, then $\sum a_n$ converges if and only if $\sum 2^k a_{2^k}$ does.

  *Proof.* Group the terms in blocks from $2^k$ to $2^{k+1} - 1$; there are $2^k$ terms in the block, each between $a_{2^{k+1}}$ and $a_{2^k}$. So the block sum lies between $\frac12\cdot 2^{k+1}a_{2^{k+1}}$ and $2^k a_{2^k}$. Summing over $k$ bounds the partial sums of each series by a multiple of the other's. $\blacksquare$

  Condensation turns logarithms into powers. For $a_n = \frac{1}{n(\ln n)^p}$, $2^k a_{2^k} = \frac{1}{(k\ln 2)^p}$, a $p$-series in $k$. So **$\sum\frac{1}{n(\ln n)^p}$ converges if and only if $p > 1$**.

### Ratio and root tests

> **Root test.** Let $\rho = \limsup|a_n|^{1/n}$. If $\rho < 1$, $\sum a_n$ converges absolutely; if $\rho > 1$, it diverges; if $\rho = 1$, the test says nothing.

**Proof.** If $\rho < 1$, pick $r$ with $\rho < r < 1$. By fact 3 about limsup, eventually $|a_n|^{1/n} < r$, so $|a_n| < r^n$, and compare with the geometric series. If $\rho > 1$, then $|a_n|^{1/n} > 1$ infinitely often, so $|a_n| > 1$ infinitely often and $a_n \not\to 0$. $\blacksquare$

> **Ratio test.** If $\limsup\left|\frac{a_{n+1}}{a_n}\right| < 1$ the series converges absolutely. If $\left|\frac{a_{n+1}}{a_n}\right| \ge 1$ for all large $n$ (in particular if $\liminf\left|\frac{a_{n+1}}{a_n}\right| > 1$), it diverges.

The ratio test is easier with factorials; the root test with $n$-th powers. The root test is strictly stronger: since $\liminf\left|\frac{a_{n+1}}{a_n}\right| \le \liminf|a_n|^{1/n} \le \limsup|a_n|^{1/n} \le \limsup\left|\frac{a_{n+1}}{a_n}\right|$, whenever the ratio limits are below 1 or above 1, the root test agrees, but not conversely. For $a_n = 2^{(-1)^n - n}$ (the terms are $\frac14, \frac12, \frac1{16}, \frac18, \ldots$) the ratios alternate between 2 and $\frac18$, so the ratio test is silent, while $a_n^{1/n} = 2^{(-1)^n/n - 1} \to \frac12$ and the root test says converge. (The sum is exactly 1.)

**When both give 1** (any rational function of $n$, for instance), go back to limit comparison with $\frac1{n^p}$. For JAM, **Raabe's test** (stated here without proof) also helps: if $n\left(\frac{a_n}{a_{n+1}} - 1\right) \to L$, the series of positive terms converges when $L > 1$ and diverges when $L < 1$.

## Series with signs: absolute and conditional convergence

> **Absolute convergence implies convergence.** If $\sum|a_n|$ converges then so does $\sum a_n$.

**Proof.** $\left|\sum_{n=m}^{M}a_n\right| \le \sum_{n=m}^{M}|a_n|$, and the right side is small for large $m$ by the Cauchy criterion applied to $\sum|a_n|$. So the partial sums of $\sum a_n$ are Cauchy. $\blacksquare$

A series that converges but not absolutely is **conditionally convergent**. The main source of them:

> **Alternating series test (Leibniz).** If $b_n$ decreases to 0, then $\sum(-1)^{n+1}b_n$ converges, and the error after $N$ terms is at most $b_{N+1}$.

**Proof.** $S_{2n+2} - S_{2n} = b_{2n+1} - b_{2n+2} \ge 0$, so the even partial sums increase; similarly the odd ones decrease; and $S_{2n} \le S_{2n+1} \le S_1$. Both are bounded monotone, so both converge, and $S_{2n+1} - S_{2n} = b_{2n+1} \to 0$ makes the limits equal. The sum $S$ lies between any two consecutive partial sums, so $|S - S_N| \le |S_{N+1} - S_N| = b_{N+1}$. $\blacksquare$

So $1 - \frac12 + \frac13 - \cdots$ converges (to $\ln 2$), although $\sum\frac1n$ diverges.

**Dirichlet's test** handles signs that are not strictly alternating: if the partial sums $A_n = a_1 + \cdots + a_n$ are bounded, say $|A_n| \le K$, and $b_n$ decreases to 0, then $\sum a_nb_n$ converges.

*Proof.* Summation by parts: $\sum_{n=1}^N a_nb_n = A_Nb_N + \sum_{n=1}^{N-1}A_n(b_n - b_{n+1})$. The first term tends to 0, and the series $\sum A_n(b_n - b_{n+1})$ converges absolutely because $|A_n(b_n - b_{n+1})| \le K(b_n - b_{n+1})$, which telescopes to at most $Kb_1$. $\blacksquare$

For example $\sum\frac{\sin n}{n}$ converges, since $\left|\sum_{k=1}^n\sin k\right| \le \frac{1}{\sin(1/2)}$ (multiply the sum by $2\sin\frac12$ and it telescopes).

### Rearrangements: when order matters

Finite sums can be added in any order. Infinite ones cannot, unless they converge absolutely.

**Worked example.** Rearrange $1 - \frac12 + \frac13 - \frac14 + \cdots$ as one positive term followed by two negative ones:

$$1 - \frac12 - \frac14 + \frac13 - \frac16 - \frac18 + \frac15 - \frac1{10} - \frac1{12} + \cdots$$

Group in threes. The $k$-th group is $\frac{1}{2k-1} - \frac{1}{4k-2} - \frac{1}{4k} = \frac{1}{4k-2} - \frac{1}{4k} = \frac12\left(\frac{1}{2k-1} - \frac{1}{2k}\right)$. So the groups add up to $\frac12\left(1 - \frac12 + \frac13 - \frac14 + \cdots\right) = \frac12\ln 2$. (Grouping is safe here because the terms tend to 0, so partial sums that stop inside a group differ from group sums by at most two small terms.) **Same terms, half the sum.**

```figure Partial sums of the alternating harmonic series (blue) and of a rearrangement that uses exactly the same terms, one positive then two negative (coral). The first settles at ln 2, the second at half of that.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two zigzag lines of partial sums over 60 terms: the blue one closing in on ln 2, about 0.693, and the coral one closing in on half of ln 2, about 0.347">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="50" y1="255" x2="540" y2="255" stroke="#64748b" stroke-width="1.3"/>
<line x1="50" y1="20" x2="50" y2="255" stroke="#64748b" stroke-width="1.3"/>
<line x1="130.3" y1="252" x2="130.3" y2="258" stroke="#64748b"/>
<text x="130.3" y="272" font-size="13" fill="#64748b" text-anchor="middle">10</text>
<line x1="210.7" y1="252" x2="210.7" y2="258" stroke="#64748b"/>
<text x="210.7" y="272" font-size="13" fill="#64748b" text-anchor="middle">20</text>
<line x1="291" y1="252" x2="291" y2="258" stroke="#64748b"/>
<text x="291" y="272" font-size="13" fill="#64748b" text-anchor="middle">30</text>
<line x1="371.3" y1="252" x2="371.3" y2="258" stroke="#64748b"/>
<text x="371.3" y="272" font-size="13" fill="#64748b" text-anchor="middle">40</text>
<line x1="451.6" y1="252" x2="451.6" y2="258" stroke="#64748b"/>
<text x="451.6" y="272" font-size="13" fill="#64748b" text-anchor="middle">50</text>
<line x1="532" y1="252" x2="532" y2="258" stroke="#64748b"/>
<text x="532" y="272" font-size="13" fill="#64748b" text-anchor="middle">60</text>
<line x1="47" y1="199" x2="53" y2="199" stroke="#64748b"/>
<text x="44" y="203" font-size="13" fill="#64748b" text-anchor="end">0.25</text>
<line x1="47" y1="143.1" x2="53" y2="143.1" stroke="#64748b"/>
<text x="44" y="147.1" font-size="13" fill="#64748b" text-anchor="end">0.5</text>
<line x1="47" y1="87.1" x2="53" y2="87.1" stroke="#64748b"/>
<text x="44" y="91.1" font-size="13" fill="#64748b" text-anchor="end">0.75</text>
<line x1="47" y1="31.2" x2="53" y2="31.2" stroke="#64748b"/>
<text x="44" y="35.2" font-size="13" fill="#64748b" text-anchor="end">1</text>
<text x="538" y="249" font-size="13" fill="#64748b" text-anchor="end" font-style="italic">number of terms</text>
<line x1="50" y1="99.9" x2="540" y2="99.9" stroke="#2a3bd1" stroke-width="1.3" stroke-dasharray="5 4"/>
<line x1="50" y1="177.4" x2="540" y2="177.4" stroke="#e8553a" stroke-width="1.3" stroke-dasharray="5 4"/>
<polyline points="58,31.2 66.1,143.1 74.1,68.5 82.1,124.4 90.2,79.7 98.2,117 106.2,85 114.3,113 122.3,88.1 130.3,110.5 138.4,90.2 146.4,108.8 154.4,91.6 162.5,107.6 170.5,92.7 178.5,106.6 186.6,93.5 194.6,105.9 202.6,94.1 210.7,105.3 218.7,94.7 226.7,104.8 234.8,95.1 242.8,104.4 250.8,95.5 258.9,104.1 266.9,95.8 274.9,103.8 283,96.1 291,103.5 299,96.3 307,103.3 315.1,96.5 323.1,103.1 331.1,96.7 339.2,102.9 347.2,96.9 355.2,102.8 363.3,97 371.3,102.6 379.3,97.2 387.4,102.5 395.4,97.3 403.4,102.4 411.5,97.4 419.5,102.3 427.5,97.5 435.6,102.2 443.6,97.6 451.6,102.1 459.7,97.7 467.7,102 475.7,97.8 483.8,101.9 491.8,97.9 499.8,101.8 507.9,97.9 515.9,101.8 523.9,98 532,101.7" fill="none" stroke="#2a3bd1" stroke-width="1.8" stroke-linejoin="round"/>
<polyline points="58,31.2 66.1,143.1 74.1,199 82.1,124.4 90.2,161.7 98.2,189.7 106.2,145 114.3,167.3 122.3,186 130.3,154 138.4,170 146.4,184 154.4,159.1 162.5,171.6 170.5,182.8 178.5,162.4 186.6,172.6 194.6,181.9 202.6,164.7 210.7,173.3 218.7,181.3 226.7,166.4 234.8,173.8 242.8,180.8 250.8,167.7 258.9,174.2 266.9,180.5 274.9,168.7 283,174.6 291,180.2 299,169.5 307,174.8 315.1,179.9 323.1,170.2 331.1,175.1 339.2,179.7 347.2,170.8 355.2,175.2 363.3,179.5 371.3,171.3 379.3,175.4 387.4,179.4 395.4,171.7 403.4,175.5 411.5,179.3 419.5,172 427.5,175.7 435.6,179.2 443.6,172.4 451.6,175.8 459.7,179.1 467.7,172.7 475.7,175.9 483.8,179 491.8,172.9 499.8,175.9 507.9,178.9 515.9,173.1 523.9,176 532,178.8" fill="none" stroke="#e8553a" stroke-width="1.8" stroke-linejoin="round"/>
<text x="532" y="84.2" font-size="13" fill="#2a3bd1" text-anchor="end" font-weight="bold">1 − ½ + ⅓ − ¼ + …  →  ln 2 ≈ 0.693</text>
<text x="532" y="197.6" font-size="13" fill="#e8553a" text-anchor="end" font-weight="bold">1 − ½ − ¼ + ⅓ − ⅙ − ⅛ + …  →  ½ ln 2 ≈ 0.347</text>
</g>
</svg>
```

> **Riemann rearrangement theorem.** If $\sum a_n$ converges conditionally, then for any real $T$ (or $\pm\infty$) some rearrangement converges to $T$. If $\sum a_n$ converges absolutely, every rearrangement converges to the same sum.

**Why (the first part).** Split into positive terms $p_1, p_2, \ldots$ and the sizes of the negative terms $q_1, q_2, \ldots$. Both $\sum p_i$ and $\sum q_i$ must diverge: if both converged, the series would converge absolutely; if exactly one did, the series itself would diverge. Now build the rearrangement greedily: take positive terms until the running total first exceeds $T$, then negative terms until it first drops below $T$, and repeat. Each phase ends because the supply on each side is unlimited. After each switch the total is off from $T$ by at most the last term used, and the terms tend to 0, so the running totals converge to $T$.

## Worked examples, from routine to TIFR

**1.** $\displaystyle\sum\frac{n!}{n^n}$. Ratio: $\frac{(n+1)!}{(n+1)^{n+1}}\cdot\frac{n^n}{n!} = \left(\frac{n}{n+1}\right)^n \to \frac1e < 1$. **Converges.**

**2.** $\displaystyle\sum\left(1 - \frac1n\right)^{n^2}$. Root: $\left(1 - \frac1n\right)^n \to \frac1e < 1$. **Converges.**

**3.** $\displaystyle\sum\sin\frac1n$ and $\displaystyle\sum\left(1 - \cos\frac1n\right)$. Since $\frac{\sin(1/n)}{1/n} \to 1$, the first behaves like $\sum\frac1n$: **diverges**. Since $1 - \cos\frac1n \sim \frac{1}{2n^2}$, the second **converges**.

**4. (TIFR trap)** $\displaystyle\sum\frac{1}{n^{1 + 1/n}}$. The exponent is always above 1, so it looks like a convergent $p$-series. But the exponent is not a fixed $p > 1$: $\frac{1/n^{1+1/n}}{1/n} = \frac{1}{n^{1/n}} \to 1$, so by limit comparison with $\sum\frac1n$ it **diverges**.

**5.** For which real $x$ does $\displaystyle\sum_{n\ge1}\frac{x^n}{n}$ converge? Root test: $\left|\frac{x^n}{n}\right|^{1/n} = \frac{|x|}{n^{1/n}} \to |x|$. So it converges absolutely for $|x| < 1$ and diverges for $|x| > 1$. At $x = 1$ it is harmonic (diverges); at $x = -1$ it is alternating harmonic (converges conditionally). **Answer: $-1 \le x < 1$.** (The function it defines is $-\ln(1 - x)$; power series are taken further in [uniform convergence](/lessons/uniform-convergence).)

**6. (JAM)** $\displaystyle\sum\frac{(-1)^n}{\sqrt n}$ converges by Leibniz, but $\sum\frac1{\sqrt n}$ diverges ($p = \frac12$). **Conditionally convergent.** Note that squaring the terms gives $\sum\frac1n$, divergent: for conditionally convergent series, $\sum a_n$ converging does not make $\sum a_n^2$ converge.

## Shortcuts and traps

- **Which test, quickly.** Factorials: ratio. $n$-th powers: root. Rational or algebraic in $n$: limit comparison with $\frac1{n^p}$, where $p$ is (degree of bottom) $-$ (degree of top). Logs: condensation or the integral test. Signs: absolute convergence first, then Leibniz or Dirichlet.
- **$a_n \to 0$ is necessary, never sufficient.** It only ever proves divergence.
- **Ratio or root limit equal to 1 tells you nothing.** Both $\sum\frac1n$ and $\sum\frac1{n^2}$ give 1.
- **The exponent must be a fixed $p > 1$.** $\sum n^{-1-1/n}$ diverges.
- **Leibniz needs monotone decrease**, not just $b_n \to 0$ (see question 6 below).
- **Limit comparison needs positive terms.** $a_n = \frac{(-1)^n}{\sqrt n}$ and $b_n = \frac{(-1)^n}{\sqrt n} + \frac1n$ have $\frac{a_n}{b_n} \to 1$, yet $\sum a_n$ converges and $\sum b_n$ diverges.
- **Logs lose to powers, powers lose to exponentials, exponentials lose to factorials,** and $n^n$ beats them all.
- **limsup is not sup.** Early terms decide the sup; only the tail decides the limsup.
- **Don't rearrange or regroup a conditionally convergent series casually.** Grouping consecutive terms is safe if the original converges; reordering is not.

## Test yourself

<details><summary>1. Does the series of (n/(n + 1)) raised to the power n² converge?</summary>

Root test: $\left(\frac{n}{n+1}\right)^n = \left(1 + \frac1n\right)^{-n} \to \frac1e < 1$. **Converges.**
</details>

<details><summary>2. Find the sup, limsup and liminf of a(n) = (1 + (−1)^n)/2 + (−1)^n/n.</summary>

Even $n$: $1 + \frac1n$, largest at $n = 2$. Odd $n$: $-\frac1n$. **sup = 3/2, limsup = 1, liminf = 0** (and inf $= -1$ at $n = 1$).
</details>

<details><summary>3. Does the sum of (−1)^n (ln n)/n converge absolutely, conditionally, or not at all?</summary>

$\frac{\ln n}{n} \to 0$ and decreases for $n \ge 3$ (the derivative of $\frac{\ln x}{x}$ is $\frac{1 - \ln x}{x^2} < 0$ for $x > e$), so Leibniz gives convergence. But $\frac{\ln n}{n} \ge \frac1n$ for $n \ge 3$, so the absolute series diverges. **Conditionally.**
</details>

<details><summary>4. Does the sum of 1/(ln n)^(ln n), from n = 2, converge?</summary>

$(\ln n)^{\ln n} = e^{\ln n\cdot\ln\ln n} = n^{\ln\ln n}$. Once $\ln\ln n \ge 2$ (that is $n \ge e^{e^2} \approx 1618$), the term is at most $\frac1{n^2}$. **Converges.** Compare: $\sum\frac{1}{(\ln n)^k}$ diverges for every fixed $k$, since $(\ln n)^k < n$ eventually.
</details>

<details><summary>5. Suppose |a(n+1) − a(n)| is at most rⁿ for all n, where 0 < r < 1. Prove that a(n) converges.</summary>

For $m > n$, $|a_m - a_n| \le r^n + r^{n+1} + \cdots + r^{m-1} < \frac{r^n}{1 - r}$, which tends to 0. So the sequence is Cauchy, hence **convergent**.
</details>

<details><summary>6. True or false: if b(n) is positive and tends to 0, then the sum of (−1)^n b(n) converges.</summary>

**False.** Take $b_{2k-1} = \frac1k$ and $b_{2k} = \frac{1}{k^2}$. The pairs contribute $-\frac1k + \frac1{k^2}$, and $\sum\left(\frac1{k^2} - \frac1k\right) = -\infty$. Leibniz needs $b_n$ to decrease.
</details>

<details><summary>7. True or false: if the sum of a(n) converges absolutely, then the sum of a(n)² converges.</summary>

**True.** $|a_n| \to 0$, so eventually $|a_n| \le 1$ and $a_n^2 \le |a_n|$; compare. Without absolute convergence it fails: $a_n = \frac{(-1)^n}{\sqrt n}$.
</details>

<details><summary>8. Find the limit of the sequence a(1) = 1, a(n+1) = (a(n) + 2/a(n))/2.</summary>

By AM–GM, $a_{n+1} \ge \sqrt{a_n\cdot\frac{2}{a_n}} = \sqrt2$ for $n \ge 1$, and then $a_{n+1} - a_n = \frac{2 - a_n^2}{2a_n} \le 0$ from $a_2$ on. Decreasing and bounded below, so it converges to $L > 0$ with $L = \frac12\left(L + \frac2L\right)$, giving **$L = \sqrt2$**. (This is Newton's method for $x^2 = 2$.)
</details>
