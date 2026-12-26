---
slug: mean-value-theorem-and-taylor
title: The mean value theorems and Taylor's theorem
subject: Mathematics
unit: Calculus
exams: gate, iit-jee, tifr, isi-cmi, cmi, iit-jam
level: School to first-year university
summary: Rolle's theorem, the mean value theorems of Lagrange and Cauchy and Taylor's theorem with remainder, each proved from scratch, and how to use them to count roots, prove inequalities, bound errors and settle the true-or-false questions that TIFR, ISI and JAM love.
refs:
  - MIT OpenCourseWare 18.01SC: Single Variable Calculus (mean value theorem, Taylor series) | https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/
  - MIT OpenCourseWare 18.100A: Real Analysis | https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/
  - OpenStax Calculus Volume 1, section 4.4: The Mean Value Theorem | https://openstax.org/books/calculus-volume-1/pages/4-4-the-mean-value-theorem
  - Wikipedia: Taylor's theorem | https://en.wikipedia.org/wiki/Taylor%27s_theorem
---

## The toll ticket that proves you were speeding

Some highways in India time you between two toll plazas. Say the plazas are 120 km apart and your ticket shows you took 80 minutes. Your average speed was $120 \div \frac{80}{60} = 90$ km/h. The operator does not need a camera to know that at some instant your speedometer read exactly 90 km/h. If you were always below 90, you would have taken longer; if always above, less time. Since speed changes smoothly, somewhere in between it must have hit 90 exactly.

That is the **mean value theorem**: an average rate of change is always achieved as an instantaneous rate somewhere. It sounds obvious, and it is the single most used theorem in real analysis. It turns a statement about two points, $f(b) - f(a)$, into a statement about one point, $f'(c)$, and that is how we prove almost everything about derivatives: that $f' > 0$ means increasing, that $f' = 0$ means constant, that $\sin x < x$, and that Taylor polynomials approximate functions with a known error.

This lesson builds the chain Rolle, then Lagrange, then Cauchy, then Taylor, proving each from the one before.

## Rolle's theorem

> **Rolle's theorem.** Let $f$ be continuous on $[a, b]$ and differentiable on $(a, b)$, with $f(a) = f(b)$. Then $f'(c) = 0$ for some $c \in (a, b)$.

Picture a ball thrown up and caught at the same height. At the top of its flight it is, for an instant, moving neither up nor down.

**Proof.** A continuous function on a closed bounded interval attains a maximum value $M$ and a minimum value $m$ (the extreme value theorem; see [limits, continuity and differentiability](/lessons/limits-continuity-differentiability)).

- If both are attained only at the endpoints, then $M = m$ because $f(a) = f(b)$, so $f$ is constant and $f'(c) = 0$ for every $c$.
- Otherwise one of them, say the maximum, is attained at some interior point $c$. For small $h > 0$, $f(c + h) - f(c) \le 0$, so $\frac{f(c+h) - f(c)}{h} \le 0$, and letting $h \to 0^+$ gives $f'(c) \le 0$. For $h < 0$ the same difference over a negative $h$ is $\ge 0$, so $f'(c) \ge 0$. Hence $f'(c) = 0$. (This is Fermat's theorem; the minimum case is the same with the inequalities reversed.) $\blacksquare$

Every hypothesis matters, and exams test exactly this:

```figure Why each hypothesis of Rolle's theorem is needed. In every panel the slope is never 0, because the function has a corner, or a jump at an end or inside, even though f(−1) = f(1) each time.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three small graphs: the absolute value function on minus 1 to 1 with a corner at 0; a line of slope one half that jumps down to 0 at x equals 1; and two parallel line pieces of slope one half with a downward jump at 0, both ends at height 0">
<rect width="560" height="250" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="20" y1="137.3" x2="180" y2="137.3" stroke="#64748b" stroke-width="1.3"/>
<line x1="100" y1="45" x2="100" y2="195" stroke="#64748b" stroke-width="1.3"/>
<line x1="36" y1="134.3" x2="36" y2="140.3" stroke="#64748b"/>
<text x="36" y="154.3" font-size="13" fill="#64748b" text-anchor="middle">-1</text>
<line x1="164" y1="134.3" x2="164" y2="140.3" stroke="#64748b"/>
<text x="164" y="154.3" font-size="13" fill="#64748b" text-anchor="middle">1</text>
<text x="100" y="24" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">a corner</text>
<text x="100" y="222" font-size="13" fill="#64748b" text-anchor="middle">f(x) = |x|, f′(0) missing</text>
<polyline points="36,60.4 37.3,61.9 38.6,63.5 39.8,65 41.1,66.5 42.4,68.1 43.7,69.6 45,71.2 46.2,72.7 47.5,74.2 48.8,75.8 50.1,77.3 51.4,78.8 52.6,80.4 53.9,81.9 55.2,83.5 56.5,85 57.8,86.5 59,88.1 60.3,89.6 61.6,91.2 62.9,92.7 64.2,94.2 65.4,95.8 66.7,97.3 68,98.8 69.3,100.4 70.6,101.9 71.8,103.5 73.1,105 74.4,106.5 75.7,108.1 77,109.6 78.2,111.2 79.5,112.7 80.8,114.2 82.1,115.8 83.4,117.3 84.6,118.8 85.9,120.4 87.2,121.9 88.5,123.5 89.8,125 91,126.5 92.3,128.1 93.6,129.6 94.9,131.2 96.2,132.7 97.4,134.2 98.7,135.8 100,137.3 101.3,135.8 102.6,134.2 103.8,132.7 105.1,131.2 106.4,129.6 107.7,128.1 109,126.5 110.2,125 111.5,123.5 112.8,121.9 114.1,120.4 115.4,118.8 116.6,117.3 117.9,115.8 119.2,114.2 120.5,112.7 121.8,111.2 123,109.6 124.3,108.1 125.6,106.5 126.9,105 128.2,103.5 129.4,101.9 130.7,100.4 132,98.8 133.3,97.3 134.6,95.8 135.8,94.2 137.1,92.7 138.4,91.2 139.7,89.6 141,88.1 142.2,86.5 143.5,85 144.8,83.5 146.1,81.9 147.4,80.4 148.6,78.8 149.9,77.3 151.2,75.8 152.5,74.2 153.8,72.7 155,71.2 156.3,69.6 157.6,68.1 158.9,66.5 160.2,65 161.4,63.5 162.7,61.9 164,60.4" fill="none" stroke="#2a3bd1" stroke-width="2.6" stroke-linejoin="round"/>
<circle cx="36" cy="60.4" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="164" cy="60.4" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<line x1="200" y1="137.3" x2="360" y2="137.3" stroke="#64748b" stroke-width="1.3"/>
<line x1="280" y1="45" x2="280" y2="195" stroke="#64748b" stroke-width="1.3"/>
<line x1="216" y1="134.3" x2="216" y2="140.3" stroke="#64748b"/>
<text x="216" y="154.3" font-size="13" fill="#64748b" text-anchor="middle">-1</text>
<line x1="344" y1="134.3" x2="344" y2="140.3" stroke="#64748b"/>
<text x="344" y="154.3" font-size="13" fill="#64748b" text-anchor="middle">1</text>
<text x="280" y="24" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">a jump at the end</text>
<text x="280" y="222" font-size="13" fill="#64748b" text-anchor="middle">f = (x + 1)/2, but f(1) = 0</text>
<polyline points="216,137.3 217.3,136.5 218.5,135.8 219.8,135 221.1,134.3 222.3,133.5 223.6,132.7 224.9,132 226.1,131.2 227.4,130.5 228.7,129.7 229.9,128.9 231.2,128.2 232.5,127.4 233.7,126.6 235,125.9 236.3,125.1 237.5,124.4 238.8,123.6 240.1,122.8 241.3,122.1 242.6,121.3 243.9,120.6 245.1,119.8 246.4,119 247.7,118.3 248.9,117.5 250.2,116.7 251.5,116 252.7,115.2 254,114.5 255.3,113.7 256.6,112.9 257.8,112.2 259.1,111.4 260.4,110.7 261.6,109.9 262.9,109.1 264.2,108.4 265.4,107.6 266.7,106.8 268,106.1 269.2,105.3 270.5,104.6 271.8,103.8 273,103 274.3,102.3 275.6,101.5 276.8,100.8 278.1,100 279.4,99.2 280.6,98.5 281.9,97.7 283.2,96.9 284.4,96.2 285.7,95.4 287,94.7 288.2,93.9 289.5,93.1 290.8,92.4 292,91.6 293.3,90.9 294.6,90.1 295.8,89.3 297.1,88.6 298.4,87.8 299.6,87 300.9,86.3 302.2,85.5 303.4,84.8 304.7,84 306,83.2 307.2,82.5 308.5,81.7 309.8,81 311,80.2 312.3,79.4 313.6,78.7 314.8,77.9 316.1,77.1 317.4,76.4 318.6,75.6 319.9,74.9 321.2,74.1 322.4,73.3 323.7,72.6 325,71.8 326.2,71.1 327.5,70.3 328.8,69.5 330,68.8 331.3,68 332.6,67.2 333.8,66.5 335.1,65.7 336.4,65 337.7,64.2 338.9,63.4 340.2,62.7 341.5,61.9 342.7,61.2" fill="none" stroke="#2a3bd1" stroke-width="2.6" stroke-linejoin="round"/>
<circle cx="344" cy="60.4" r="3.5" fill="#f7f8fe" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="344" cy="137.3" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="216" cy="137.3" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<line x1="380" y1="137.3" x2="540" y2="137.3" stroke="#64748b" stroke-width="1.3"/>
<line x1="460" y1="45" x2="460" y2="195" stroke="#64748b" stroke-width="1.3"/>
<line x1="396" y1="134.3" x2="396" y2="140.3" stroke="#64748b"/>
<text x="396" y="154.3" font-size="13" fill="#64748b" text-anchor="middle">-1</text>
<line x1="524" y1="134.3" x2="524" y2="140.3" stroke="#64748b"/>
<text x="524" y="154.3" font-size="13" fill="#64748b" text-anchor="middle">1</text>
<text x="460" y="24" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">a jump inside</text>
<text x="460" y="222" font-size="13" fill="#64748b" text-anchor="middle">slope 1/2 except at 0</text>
<polyline points="396,137.3 396.6,136.9 397.3,136.5 397.9,136.2 398.6,135.8 399.2,135.4 399.8,135 400.5,134.6 401.1,134.2 401.8,133.8 402.4,133.5 403,133.1 403.7,132.7 404.3,132.3 405,131.9 405.6,131.5 406.2,131.2 406.9,130.8 407.5,130.4 408.2,130 408.8,129.6 409.4,129.2 410.1,128.8 410.7,128.5 411.4,128.1 412,127.7 412.6,127.3 413.3,126.9 413.9,126.5 414.6,126.2 415.2,125.8 415.8,125.4 416.5,125 417.1,124.6 417.8,124.2 418.4,123.8 419,123.5 419.7,123.1 420.3,122.7 421,122.3 421.6,121.9 422.2,121.5 422.9,121.2 423.5,120.8 424.2,120.4 424.8,120 425.4,119.6 426.1,119.2 426.7,118.8 427.4,118.5 428,118.1 428.6,117.7 429.3,117.3 429.9,116.9 430.6,116.5 431.2,116.2 431.8,115.8 432.5,115.4 433.1,115 433.8,114.6 434.4,114.2 435,113.8 435.7,113.5 436.3,113.1 437,112.7 437.6,112.3 438.2,111.9 438.9,111.5 439.5,111.2 440.2,110.8 440.8,110.4 441.4,110 442.1,109.6 442.7,109.2 443.4,108.8 444,108.5 444.6,108.1 445.3,107.7 445.9,107.3 446.6,106.9 447.2,106.5 447.8,106.2 448.5,105.8 449.1,105.4 449.8,105 450.4,104.6 451,104.2 451.7,103.8 452.3,103.5 453,103.1 453.6,102.7 454.2,102.3 454.9,101.9 455.5,101.5 456.2,101.2 456.8,100.8 457.4,100.4 458.1,100 458.7,99.6 459.4,99.2 460,98.8" fill="none" stroke="#2a3bd1" stroke-width="2.6" stroke-linejoin="round"/>
<polyline points="461.3,175 461.9,174.6 462.5,174.2 463.2,173.9 463.8,173.5 464.4,173.1 465,172.7 465.7,172.4 466.3,172 466.9,171.6 467.6,171.2 468.2,170.9 468.8,170.5 469.4,170.1 470.1,169.7 470.7,169.3 471.3,169 471.9,168.6 472.6,168.2 473.2,167.8 473.8,167.5 474.5,167.1 475.1,166.7 475.7,166.3 476.3,166 477,165.6 477.6,165.2 478.2,164.8 478.8,164.4 479.5,164.1 480.1,163.7 480.7,163.3 481.4,162.9 482,162.6 482.6,162.2 483.2,161.8 483.9,161.4 484.5,161.1 485.1,160.7 485.7,160.3 486.4,159.9 487,159.5 487.6,159.2 488.2,158.8 488.9,158.4 489.5,158 490.1,157.7 490.8,157.3 491.4,156.9 492,156.5 492.6,156.2 493.3,155.8 493.9,155.4 494.5,155 495.1,154.6 495.8,154.3 496.4,153.9 497,153.5 497.7,153.1 498.3,152.8 498.9,152.4 499.5,152 500.2,151.6 500.8,151.3 501.4,150.9 502,150.5 502.7,150.1 503.3,149.7 503.9,149.4 504.6,149 505.2,148.6 505.8,148.2 506.4,147.9 507.1,147.5 507.7,147.1 508.3,146.7 508.9,146.4 509.6,146 510.2,145.6 510.8,145.2 511.5,144.8 512.1,144.5 512.7,144.1 513.3,143.7 514,143.3 514.6,143 515.2,142.6 515.8,142.2 516.5,141.8 517.1,141.5 517.7,141.1 518.4,140.7 519,140.3 519.6,139.9 520.2,139.6 520.9,139.2 521.5,138.8 522.1,138.4 522.7,138.1 523.4,137.7 524,137.3" fill="none" stroke="#2a3bd1" stroke-width="2.6" stroke-linejoin="round"/>
<circle cx="396" cy="137.3" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="460" cy="98.8" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="460" cy="175.8" r="3.5" fill="#f7f8fe" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="524" cy="137.3" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
</g>
</svg>
```

### Counting roots with Rolle

Between two roots of $f$ lies a root of $f'$. Turned around: **if $f'$ is never zero on an interval, $f$ has at most one root there.** More generally, if $f'$ has $k$ roots then $f$ has at most $k + 1$.

**Example.** Show that $x^5 + 5x + 1 = 0$ has exactly one real root.

Let $f(x) = x^5 + 5x + 1$. Then $f(-1) = -5 < 0$ and $f(0) = 1 > 0$, so by the intermediate value theorem there is a root in $(-1, 0)$. If there were two roots, Rolle would give a zero of $f'(x) = 5x^4 + 5$, which is always at least 5. So **exactly one real root**, lying in $(-1, 0)$ (it is about $-0.19994$).

## Lagrange's mean value theorem

> **Mean value theorem (Lagrange).** If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then for some $c \in (a, b)$
> $$f'(c) = \frac{f(b) - f(a)}{b - a}.$$

Geometrically: some tangent is parallel to the chord joining the endpoints.

```figure For f(x) = x³ − 6x² + 9x + 1 on [0, 4] the chord from A to B has slope 1. The mean value theorem promises at least one point where the tangent is parallel to the chord; here there are two.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graph of a cubic on 0 to 4 with the chord joining A(0,1) and B(4,5) and two dashed tangent lines parallel to it, touching the curve at c1 about 0.845 and c2 about 3.155">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="40" y1="260" x2="400" y2="260" stroke="#64748b" stroke-width="1.3"/>
<line x1="63" y1="20" x2="63" y2="260" stroke="#64748b" stroke-width="1.3"/>
<line x1="139.6" y1="257" x2="139.6" y2="263" stroke="#64748b"/>
<text x="139.6" y="277" font-size="13" fill="#64748b" text-anchor="middle">1</text>
<line x1="216.2" y1="257" x2="216.2" y2="263" stroke="#64748b"/>
<text x="216.2" y="277" font-size="13" fill="#64748b" text-anchor="middle">2</text>
<line x1="292.8" y1="257" x2="292.8" y2="263" stroke="#64748b"/>
<text x="292.8" y="277" font-size="13" fill="#64748b" text-anchor="middle">3</text>
<line x1="369.4" y1="257" x2="369.4" y2="263" stroke="#64748b"/>
<text x="369.4" y="277" font-size="13" fill="#64748b" text-anchor="middle">4</text>
<line x1="60" y1="221.3" x2="66" y2="221.3" stroke="#64748b"/>
<text x="57" y="225.3" font-size="13" fill="#64748b" text-anchor="end">1</text>
<line x1="60" y1="143.9" x2="66" y2="143.9" stroke="#64748b"/>
<text x="57" y="147.9" font-size="13" fill="#64748b" text-anchor="end">3</text>
<line x1="60" y1="66.5" x2="66" y2="66.5" stroke="#64748b"/>
<text x="57" y="70.5" font-size="13" fill="#64748b" text-anchor="end">5</text>
<text x="398" y="254" font-size="13" fill="#64748b" text-anchor="end" font-style="italic">x</text>
<text x="69" y="32" font-size="13" fill="#64748b" text-anchor="start" font-style="italic">y</text>
<line x1="63" y1="221.3" x2="369.4" y2="66.5" stroke="#b7791f" stroke-width="2.2"/>
<line x1="51.1" y1="108.1" x2="204.3" y2="30.7" stroke="#e8553a" stroke-width="2.2" stroke-dasharray="7 4"/>
<line x1="127.7" y1="260" x2="127.7" y2="69.4" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<circle cx="127.7" cy="69.4" r="4" fill="#e8553a" stroke="#e8553a" stroke-width="2"/>
<line x1="228" y1="257.1" x2="381.2" y2="179.7" stroke="#e8553a" stroke-width="2.2" stroke-dasharray="7 4"/>
<line x1="304.6" y1="260" x2="304.6" y2="218.4" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
<circle cx="304.6" cy="218.4" r="4" fill="#e8553a" stroke="#e8553a" stroke-width="2"/>
<polyline points="54.8,261.1 56.5,252.5 58.2,244.2 59.8,236.1 61.5,228.2 63.2,220.5 64.8,213.1 66.5,205.8 68.1,198.8 69.8,192 71.5,185.4 73.1,179 74.8,172.9 76.5,166.9 78.1,161.1 79.8,155.5 81.5,150.2 83.1,145 84.8,140 86.5,135.2 88.1,130.5 89.8,126.1 91.5,121.8 93.1,117.8 94.8,113.9 96.5,110.1 98.1,106.6 99.8,103.2 101.5,100 103.1,96.9 104.8,94 106.5,91.3 108.1,88.7 109.8,86.3 111.5,84 113.1,81.9 114.8,79.9 116.5,78.1 118.1,76.4 119.8,74.9 121.5,73.5 123.1,72.2 124.8,71.1 126.5,70.1 128.1,69.2 129.8,68.4 131.5,67.8 133.1,67.3 134.8,66.9 136.5,66.6 138.1,66.5 139.8,66.5 141.5,66.5 143.1,66.7 144.8,67 146.4,67.4 148.1,67.8 149.8,68.4 151.4,69.1 153.1,69.9 154.8,70.7 156.4,71.7 158.1,72.7 159.8,73.8 161.4,75 163.1,76.3 164.8,77.6 166.4,79.1 168.1,80.6 169.8,82.1 171.4,83.8 173.1,85.5 174.8,87.2 176.4,89 178.1,90.9 179.8,92.8 181.4,94.8 183.1,96.8 184.8,98.9 186.4,101 188.1,103.2 189.8,105.4 191.4,107.7 193.1,109.9 194.8,112.3 196.4,114.6 198.1,117 199.8,119.4 201.4,121.8 203.1,124.2 204.8,126.7 206.4,129.2 208.1,131.7 209.8,134.2 211.4,136.7 213.1,139.2 214.8,141.7 216.4,144.2 218.1,146.8 219.8,149.3 221.4,151.8 223.1,154.3 224.7,156.8 226.4,159.3 228.1,161.8 229.7,164.2 231.4,166.7 233.1,169.1 234.7,171.5 236.4,173.8 238.1,176.2 239.7,178.5 241.4,180.8 243.1,183 244.7,185.2 246.4,187.3 248.1,189.4 249.7,191.5 251.4,193.5 253.1,195.5 254.7,197.4 256.4,199.3 258.1,201.1 259.7,202.8 261.4,204.5 263.1,206.1 264.7,207.6 266.4,209.1 268.1,210.5 269.7,211.8 271.4,213.1 273.1,214.3 274.7,215.4 276.4,216.4 278.1,217.3 279.7,218.1 281.4,218.9 283.1,219.5 284.7,220.1 286.4,220.5 288.1,220.9 289.7,221.1 291.4,221.3 293.1,221.3 294.7,221.2 296.4,221 298.1,220.7 299.7,220.3 301.4,219.8 303,219.1 304.7,218.3 306.4,217.4 308,216.4 309.7,215.2 311.4,213.9 313,212.4 314.7,210.8 316.4,209.1 318,207.3 319.7,205.2 321.4,203.1 323,200.8 324.7,198.3 326.4,195.7 328,192.9 329.7,189.9 331.4,186.8 333,183.6 334.7,180.1 336.4,176.5 338,172.7 339.7,168.8 341.4,164.6 343,160.3 344.7,155.8 346.4,151.2 348,146.3 349.7,141.2 351.4,136 353,130.6 354.7,124.9 356.4,119.1 358,113.1 359.7,106.8 361.4,100.4 363,93.7 364.7,86.8 366.4,79.8 368,72.5 369.7,65 371.4,57.2 373,49.3 374.7,41.1 376.4,32.7 378,24.1" fill="none" stroke="#2a3bd1" stroke-width="2.8" stroke-linejoin="round"/>
<circle cx="63" cy="221.3" r="4" fill="#1b2160" stroke="#1b2160" stroke-width="2"/>
<circle cx="369.4" cy="66.5" r="4" fill="#1b2160" stroke="#1b2160" stroke-width="2"/>
<text x="69.1" y="238.7" font-size="13" fill="#1b2160" text-anchor="start">A(0, 1)</text>
<text x="375.5" y="80" font-size="13" fill="#1b2160" text-anchor="start">B(4, 5)</text>
<text x="127.7" y="250.3" font-size="13" fill="#1b2160" text-anchor="start"></text>
<text x="133.1" y="248.4" font-size="13" fill="#e8553a" text-anchor="start">c₁</text>
<text x="310" y="248.4" font-size="13" fill="#e8553a" text-anchor="start">c₂</text>
<text x="480" y="70" font-size="13" fill="#b7791f" text-anchor="middle" font-weight="bold">chord AB: slope</text>
<text x="480" y="88" font-size="13" fill="#b7791f" text-anchor="middle">(5 − 1)/(4 − 0) = 1</text>
<text x="480" y="130" font-size="13" fill="#e8553a" text-anchor="middle" font-weight="bold">tangents at c₁, c₂:</text>
<text x="480" y="148" font-size="13" fill="#e8553a" text-anchor="middle">slope f′(c) = 1</text>
<text x="480" y="190" font-size="13" fill="#1b2160" text-anchor="middle" font-weight="bold">c = 2 ± 2/√3</text>
<text x="480" y="208" font-size="13" fill="#1b2160" text-anchor="middle">≈ 0.845 and 3.155</text>
</g>
</svg>
```

**Proof.** Tilt the picture until the chord is horizontal, then use Rolle. Precisely, let

$$\varphi(x) = f(x) - f(a) - \frac{f(b) - f(a)}{b - a}(x - a),$$

which is $f$ minus its chord. It is continuous on $[a, b]$, differentiable on $(a, b)$, and $\varphi(a) = 0 = \varphi(b)$. Rolle gives $c$ with $0 = \varphi'(c) = f'(c) - \frac{f(b) - f(a)}{b - a}$. $\blacksquare$

A form that is often handier: writing $b = a + h$, $f(a + h) = f(a) + h\,f'(a + \theta h)$ for some $\theta \in (0, 1)$.

### What the MVT gives you for free

Each of these follows in one line from $f(y) - f(x) = f'(c)(y - x)$:

1. **$f' = 0$ on an interval means $f$ is constant there.** So two functions with the same derivative differ by a constant, which is why every antiderivative is "$F + C$".
2. **$f' > 0$ on an interval means $f$ is strictly increasing there** ($f' \ge 0$: non-decreasing). The converse fails: $x^3$ is strictly increasing but $f'(0) = 0$.
3. **$|f'| \le M$ means $|f(x) - f(y)| \le M|x - y|$** (a Lipschitz bound). Since $|\cos| \le 1$, $|\sin a - \sin b| \le |a - b|$ for all $a, b$. A Lipschitz function is [uniformly continuous](/lessons/uniform-continuity).
4. **Two-sided inequalities.** For $x > 0$, apply the MVT to $\ln(1 + t)$ on $[0, x]$: $\ln(1 + x) = \frac{x}{1 + c}$ with $0 < c < x$. Since $1 < 1 + c < 1 + x$,
$$\frac{x}{1 + x} < \ln(1 + x) < x.$$

### Worked examples

**1. (GATE)** Find the value of $c$ given by the mean value theorem for $f(x) = x(x - 1)(x - 2)$ on $\left[0, \frac12\right]$.

$f(0) = 0$ and $f\left(\frac12\right) = \frac12\cdot\left(-\frac12\right)\cdot\left(-\frac32\right) = \frac38$, so the chord slope is $\frac{3/8}{1/2} = \frac34$. Now $f(x) = x^3 - 3x^2 + 2x$, so $f'(c) = 3c^2 - 6c + 2 = \frac34$, that is $12c^2 - 24c + 5 = 0$, giving $c = 1 \pm \frac{\sqrt{21}}{6}$. Only the minus sign lands in $\left(0, \frac12\right)$: **$c = 1 - \frac{\sqrt{21}}{6} \approx 0.236$**.

**2. (ISI)** $f$ is continuous on $[0, 1]$, differentiable on $(0, 1)$, $f(0) = 0$ and $f(1) = 1$. Show there are distinct $c_1, c_2 \in (0, 1)$ with $f'(c_1) + f'(c_2) = 2$.

The trick is to split the interval. On $\left[0, \frac12\right]$ the MVT gives $c_1 \in \left(0, \frac12\right)$ with $f'(c_1) = \frac{f(1/2) - 0}{1/2} = 2f\left(\frac12\right)$. On $\left[\frac12, 1\right]$ it gives $c_2 \in \left(\frac12, 1\right)$ with $f'(c_2) = 2\left(1 - f\left(\frac12\right)\right)$. Adding, **$f'(c_1) + f'(c_2) = 2$**, and $c_1 < \frac12 < c_2$ makes them distinct.

**3. (TIFR, CMI)** $f : \mathbb{R} \to \mathbb{R}$ is differentiable, $f(0) = 0$, and $|f'(x)| \le |f(x)|$ for all $x$. Prove $f \equiv 0$.

Let $M$ be the maximum of $|f|$ on $\left[0, \frac12\right]$, attained at some $x_0$. By the MVT on $[0, x_0]$, $f(x_0) = f(x_0) - f(0) = x_0 f'(c)$ for some $c \in (0, x_0)$, so

$$M = |f(x_0)| = x_0|f'(c)| \le \tfrac12|f(c)| \le \tfrac12 M.$$

So $M \le \frac M2$, forcing $M = 0$: $f = 0$ on $\left[0, \frac12\right]$. Now $f\left(\frac12\right) = 0$, and the same argument on $\left[\frac12, 1\right]$ (measuring from $\frac12$) gives $f = 0$ there, and so on, half a unit at a time, in both directions. So **$f \equiv 0$** on all of $\mathbb{R}$. (The point of working on intervals of length $\frac12$ is to get the factor $\frac12 < 1$.)

**4. (JEE)** Find $\displaystyle\lim_{x\to0}\frac{e^{\sin x} - e^x}{\sin x - x}$.

Expanding would work but is slow. The MVT for $e^t$ between $x$ and $\sin x$ says the fraction equals $e^{c}$ for some $c$ between $\sin x$ and $x$. As $x \to 0$, both ends go to 0, so $c \to 0$ and the limit is **$e^0 = 1$**.

## Cauchy's mean value theorem and L'Hôpital's rule

Lagrange's theorem compares one function with $x$. Cauchy's compares two functions with each other.

> **Cauchy's mean value theorem.** If $f, g$ are continuous on $[a, b]$ and differentiable on $(a, b)$, there is $c \in (a, b)$ with
> $$\big(f(b) - f(a)\big)\,g'(c) = \big(g(b) - g(a)\big)\,f'(c).$$
> If also $g' \ne 0$ on $(a, b)$, this reads $\dfrac{f(b) - f(a)}{g(b) - g(a)} = \dfrac{f'(c)}{g'(c)}$.

Think of $(g(t), f(t))$ as a point moving along a curve in the plane as $t$ runs from $a$ to $b$. The theorem says that at some moment its velocity points along the chord from start to finish.

**Proof.** Let $h(t) = \big(f(b) - f(a)\big)g(t) - \big(g(b) - g(a)\big)f(t)$. Multiplying out, $h(a) = f(b)g(a) - g(b)f(a) = h(b)$. Rolle gives $h'(c) = 0$, which is the claim. If $g' \ne 0$ on $(a, b)$, then $g(b) \ne g(a)$ (otherwise Rolle would give a zero of $g'$), so we may divide. $\blacksquare$

Taking $g(x) = x$ gives back Lagrange.

### Why L'Hôpital's rule works

**Claim.** Let $f, g$ be differentiable on $(a, b)$ with $g' \ne 0$ there, $f(x) \to 0$ and $g(x) \to 0$ as $x \to a^+$, and $\frac{f'(x)}{g'(x)} \to L$. Then $\frac{f(x)}{g(x)} \to L$.

**Proof.** Set $f(a) = g(a) = 0$, so both are continuous on $[a, x]$ for each $x \in (a, b)$. Cauchy's theorem on $[a, x]$ gives $c_x \in (a, x)$ with

$$\frac{f(x)}{g(x)} = \frac{f(x) - f(a)}{g(x) - g(a)} = \frac{f'(c_x)}{g'(c_x)}.$$

As $x \to a^+$, $c_x$ is squeezed between $a$ and $x$, so $c_x \to a^+$ and the right side tends to $L$. $\blacksquare$

Notice what the proof needs: the ratio of derivatives must have a limit. If it does not (as for $\frac{x + \sin x}{x}$ at infinity), the rule is silent, not wrong.

## Taylor's theorem with remainder

The MVT says $f(x) = f(a) + f'(c)(x - a)$: a constant approximation plus an error controlled by $f'$. Taylor's theorem is the same idea one level at a time: a polynomial approximation of degree $n$, plus an error controlled by $f^{(n+1)}$.

The **Taylor polynomial** of degree $n$ at $a$ is the polynomial that matches $f$ and its first $n$ derivatives at $a$:

$$P_n(x) = f(a) + f'(a)(x - a) + \frac{f''(a)}{2!}(x - a)^2 + \cdots + \frac{f^{(n)}(a)}{n!}(x - a)^n.$$

> **Taylor's theorem (Lagrange remainder).** Suppose $f^{(n)}$ is continuous on $[a, b]$ and $f^{(n+1)}$ exists on $(a, b)$. Then for some $c \in (a, b)$,
> $$f(b) = P_n(b) + \frac{f^{(n+1)}(c)}{(n + 1)!}(b - a)^{n+1}.$$
> The same holds with $b < a$, with $c$ between $b$ and $a$.

For $n = 0$ this is exactly the MVT.

**Proof.** Choose the number $K$ so that $f(b) = P_n(b) + K\frac{(b - a)^{n+1}}{(n+1)!}$; we must show $K = f^{(n+1)}(c)$ for some $c$. Let

$$g(t) = f(t) - P_n(t) - K\frac{(t - a)^{n+1}}{(n + 1)!}.$$

Because $P_n$ matches $f$ to order $n$ at $a$, and the last term and its first $n$ derivatives vanish at $t = a$, we have $g(a) = g'(a) = \cdots = g^{(n)}(a) = 0$. By the choice of $K$, also $g(b) = 0$.

- Rolle on $[a, b]$ (since $g(a) = g(b) = 0$) gives $c_1 \in (a, b)$ with $g'(c_1) = 0$.
- Rolle on $[a, c_1]$ (since $g'(a) = g'(c_1) = 0$) gives $c_2 \in (a, c_1)$ with $g''(c_2) = 0$.
- Continue: after $n + 1$ steps, $g^{(n+1)}(c_{n+1}) = 0$ for some $c_{n+1} \in (a, b)$.

Each step is legal: $g^{(k)}$ for $k < n$ is differentiable on $[a, b]$, and $g^{(n)}$ is continuous on $[a, b]$ and differentiable on $(a, b)$. Finally, $P_n$ has degree $n$, so its $(n+1)$-th derivative is 0, and $g^{(n+1)}(t) = f^{(n+1)}(t) - K$. So $K = f^{(n+1)}(c_{n+1})$. $\blacksquare$

The point of the remainder is that it is **a guaranteed error bar**: if $|f^{(n+1)}| \le M$ between $a$ and $x$, then

$$|f(x) - P_n(x)| \le \frac{M\,|x - a|^{n+1}}{(n + 1)!}.$$

```figure Taylor polynomials of sin x about 0 of degrees 1, 3, 5 and 7. Each one hugs the sine curve over a wider stretch before it shoots off; the remainder bound |x|ⁿ⁺¹/(n + 1)! explains exactly where.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The sine curve from minus 7 to 7 with its Taylor polynomials of degree 1, 3, 5 and 7 about 0; higher degrees follow the sine wave further from the origin before diverging">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="75.7" y1="20" x2="75.7" y2="270" stroke="#dfe3f3" stroke-width="1"/>
<line x1="182.9" y1="20" x2="182.9" y2="270" stroke="#dfe3f3" stroke-width="1"/>
<line x1="397.1" y1="20" x2="397.1" y2="270" stroke="#dfe3f3" stroke-width="1"/>
<line x1="504.3" y1="20" x2="504.3" y2="270" stroke="#dfe3f3" stroke-width="1"/>
<line x1="40" y1="258.6" x2="540" y2="258.6" stroke="#dfe3f3" stroke-width="1"/>
<line x1="40" y1="201.8" x2="540" y2="201.8" stroke="#dfe3f3" stroke-width="1"/>
<line x1="40" y1="88.2" x2="540" y2="88.2" stroke="#dfe3f3" stroke-width="1"/>
<line x1="40" y1="31.4" x2="540" y2="31.4" stroke="#dfe3f3" stroke-width="1"/>
<line x1="40" y1="145" x2="540" y2="145" stroke="#64748b" stroke-width="1.3"/>
<line x1="290" y1="20" x2="290" y2="270" stroke="#64748b" stroke-width="1.3"/>
<line x1="75.7" y1="142" x2="75.7" y2="148" stroke="#64748b"/>
<text x="75.7" y="162" font-size="13" fill="#64748b" text-anchor="middle">-6</text>
<line x1="182.9" y1="142" x2="182.9" y2="148" stroke="#64748b"/>
<text x="182.9" y="162" font-size="13" fill="#64748b" text-anchor="middle">-3</text>
<line x1="397.1" y1="142" x2="397.1" y2="148" stroke="#64748b"/>
<text x="397.1" y="162" font-size="13" fill="#64748b" text-anchor="middle">3</text>
<line x1="504.3" y1="142" x2="504.3" y2="148" stroke="#64748b"/>
<text x="504.3" y="162" font-size="13" fill="#64748b" text-anchor="middle">6</text>
<line x1="287" y1="258.6" x2="293" y2="258.6" stroke="#64748b"/>
<text x="284" y="262.6" font-size="13" fill="#64748b" text-anchor="end">-2</text>
<line x1="287" y1="201.8" x2="293" y2="201.8" stroke="#64748b"/>
<text x="284" y="205.8" font-size="13" fill="#64748b" text-anchor="end">-1</text>
<line x1="287" y1="88.2" x2="293" y2="88.2" stroke="#64748b"/>
<text x="284" y="92.2" font-size="13" fill="#64748b" text-anchor="end">1</text>
<line x1="287" y1="31.4" x2="293" y2="31.4" stroke="#64748b"/>
<text x="284" y="35.4" font-size="13" fill="#64748b" text-anchor="end">2</text>
<text x="538" y="139" font-size="13" fill="#64748b" text-anchor="end" font-style="italic">x</text>
<polyline points="208.7,274.3 210,272.3 211.2,270.3 212.5,268.3 213.8,266.3 215,264.3 216.2,262.3 217.5,260.3 218.8,258.4 220,256.4 221.2,254.4 222.5,252.4 223.8,250.4 225,248.4 226.2,246.4 227.5,244.4 228.8,242.4 230,240.5 231.2,238.5 232.5,236.5 233.8,234.5 235,232.5 236.2,230.5 237.5,228.5 238.8,226.5 240,224.5 241.2,222.6 242.5,220.6 243.8,218.6 245,216.6 246.3,214.6 247.5,212.6 248.8,210.6 250,208.6 251.2,206.6 252.5,204.7 253.8,202.7 255,200.7 256.2,198.7 257.5,196.7 258.8,194.7 260,192.7 261.2,190.7 262.5,188.7 263.8,186.8 265,184.8 266.2,182.8 267.5,180.8 268.8,178.8 270,176.8 271.2,174.8 272.5,172.8 273.8,170.9 275,168.9 276.2,166.9 277.5,164.9 278.8,162.9 280,160.9 281.2,158.9 282.5,156.9 283.8,154.9 285,153 286.2,151 287.5,149 288.8,147 290,145 291.2,143 292.5,141 293.8,139 295,137 296.2,135.1 297.5,133.1 298.8,131.1 300,129.1 301.3,127.1 302.5,125.1 303.8,123.1 305,121.1 306.2,119.1 307.5,117.2 308.8,115.2 310,113.2 311.2,111.2 312.5,109.2 313.8,107.2 315,105.2 316.2,103.2 317.5,101.3 318.8,99.3 320,97.3 321.2,95.3 322.5,93.3 323.8,91.3 325,89.3 326.2,87.3 327.5,85.3 328.8,83.4 330,81.4 331.2,79.4 332.5,77.4 333.8,75.4 335,73.4 336.2,71.4 337.5,69.4 338.8,67.4 340,65.5 341.2,63.5 342.5,61.5 343.8,59.5 345,57.5 346.2,55.5 347.5,53.5 348.7,51.5 350,49.5 351.2,47.6 352.5,45.6 353.8,43.6 355,41.6 356.3,39.6 357.5,37.6 358.8,35.6 360,33.6 361.2,31.6 362.5,29.7 363.8,27.7 365,25.7 366.2,23.7 367.5,21.7 368.8,19.7 370,17.7 371.2,15.7" fill="none" stroke="#b7791f" stroke-width="2" stroke-linejoin="round"/>
<polyline points="176.2,20 177.5,28 178.7,35.8 180,43.3 181.3,50.7 182.5,57.8 183.8,64.7 185,71.4 186.2,77.9 187.5,84.2 188.8,90.3 190,96.2 191.3,101.9 192.5,107.4 193.8,112.8 195,117.9 196.2,122.9 197.5,127.6 198.8,132.2 200,136.6 201.2,140.9 202.5,144.9 203.8,148.8 205,152.6 206.2,156.1 207.5,159.5 208.7,162.8 210,165.8 211.2,168.8 212.5,171.5 213.8,174.1 215,176.6 216.2,178.9 217.5,181.1 218.8,183.2 220,185.1 221.2,186.8 222.5,188.5 223.8,190 225,191.3 226.2,192.6 227.5,193.7 228.8,194.7 230,195.6 231.2,196.3 232.5,197 233.8,197.5 235,197.9 236.2,198.2 237.5,198.4 238.8,198.6 240,198.6 241.2,198.5 242.5,198.3 243.8,198 245,197.6 246.3,197.2 247.5,196.7 248.8,196 250,195.3 251.2,194.6 252.5,193.7 253.8,192.8 255,191.8 256.2,190.7 257.5,189.6 258.8,188.4 260,187.1 261.2,185.8 262.5,184.4 263.8,183 265,181.5 266.2,180 267.5,178.4 268.8,176.8 270,175.2 271.2,173.5 272.5,171.7 273.8,170 275,168.2 276.2,166.3 277.5,164.5 278.8,162.6 280,160.7 281.2,158.8 282.5,156.8 283.8,154.9 285,152.9 286.2,151 287.5,149 288.8,147 290,145 291.2,143 292.5,141 293.8,139 295,137.1 296.2,135.1 297.5,133.2 298.8,131.2 300,129.3 301.3,127.4 302.5,125.5 303.8,123.7 305,121.8 306.2,120 307.5,118.3 308.8,116.5 310,114.8 311.2,113.2 312.5,111.6 313.8,110 315,108.5 316.2,107 317.5,105.6 318.8,104.2 320,102.9 321.2,101.6 322.5,100.4 323.8,99.3 325,98.2 326.2,97.2 327.5,96.3 328.8,95.4 330,94.7 331.2,94 332.5,93.3 333.8,92.8 335,92.4 336.2,92 337.5,91.7 338.8,91.5 340,91.4 341.2,91.4 342.5,91.6 343.8,91.8 345,92.1 346.2,92.5 347.5,93 348.7,93.7 350,94.4 351.2,95.3 352.5,96.3 353.8,97.4 355,98.7 356.3,100 357.5,101.5 358.8,103.2 360,104.9 361.2,106.8 362.5,108.9 363.8,111.1 365,113.4 366.2,115.9 367.5,118.5 368.8,121.2 370,124.2 371.2,127.2 372.5,130.5 373.8,133.9 375,137.4 376.2,141.2 377.5,145.1 378.8,149.1 380,153.4 381.2,157.8 382.5,162.4 383.8,167.1 385,172.1 386.2,177.2 387.5,182.6 388.8,188.1 390,193.8 391.2,199.7 392.5,205.8 393.7,212.1 395,218.6 396.2,225.3 397.5,232.2 398.8,239.3 400,246.7 401.2,254.2 402.5,262 403.8,270" fill="none" stroke="#15803d" stroke-width="2" stroke-linejoin="round"/>
<polyline points="143.8,272.6 145,264.3 146.2,256.4 147.5,249 148.8,242.1 150,235.6 151.2,229.5 152.5,223.9 153.8,218.6 155,213.7 156.2,209.2 157.5,205 158.8,201.2 160,197.7 161.2,194.5 162.5,191.5 163.8,188.9 165,186.5 166.2,184.4 167.5,182.5 168.8,180.9 170,179.5 171.2,178.2 172.5,177.2 173.8,176.4 175,175.7 176.2,175.2 177.5,174.8 178.7,174.6 180,174.6 181.3,174.6 182.5,174.8 183.8,175 185,175.4 186.2,175.9 187.5,176.4 188.8,177 190,177.7 191.3,178.4 192.5,179.2 193.8,180.1 195,181 196.2,181.9 197.5,182.8 198.8,183.8 200,184.8 201.2,185.7 202.5,186.7 203.8,187.7 205,188.7 206.2,189.7 207.5,190.7 208.7,191.6 210,192.5 211.2,193.4 212.5,194.3 213.8,195.2 215,196 216.2,196.7 217.5,197.4 218.8,198.1 220,198.8 221.2,199.3 222.5,199.9 223.8,200.4 225,200.8 226.2,201.1 227.5,201.5 228.8,201.7 230,201.9 231.2,202 232.5,202.1 233.8,202.1 235,202 236.2,201.9 237.5,201.7 238.8,201.4 240,201.1 241.2,200.7 242.5,200.3 243.8,199.7 245,199.2 246.3,198.5 247.5,197.8 248.8,197 250,196.2 251.2,195.3 252.5,194.3 253.8,193.3 255,192.2 256.2,191.1 257.5,189.9 258.8,188.6 260,187.3 261.2,186 262.5,184.6 263.8,183.1 265,181.6 266.2,180.1 267.5,178.5 268.8,176.8 270,175.2 271.2,173.5 272.5,171.7 273.8,170 275,168.2 276.2,166.3 277.5,164.5 278.8,162.6 280,160.7 281.2,158.8 282.5,156.8 283.8,154.9 285,152.9 286.2,151 287.5,149 288.8,147 290,145 291.2,143 292.5,141 293.8,139 295,137.1 296.2,135.1 297.5,133.2 298.8,131.2 300,129.3 301.3,127.4 302.5,125.5 303.8,123.7 305,121.8 306.2,120 307.5,118.3 308.8,116.5 310,114.8 311.2,113.2 312.5,111.5 313.8,109.9 315,108.4 316.2,106.9 317.5,105.4 318.8,104 320,102.7 321.2,101.4 322.5,100.1 323.8,98.9 325,97.8 326.2,96.7 327.5,95.7 328.8,94.7 330,93.8 331.2,93 332.5,92.2 333.8,91.5 335,90.8 336.2,90.3 337.5,89.7 338.8,89.3 340,88.9 341.2,88.6 342.5,88.3 343.8,88.1 345,88 346.2,87.9 347.5,87.9 348.7,88 350,88.1 351.2,88.3 352.5,88.5 353.8,88.9 355,89.2 356.3,89.6 357.5,90.1 358.8,90.7 360,91.2 361.2,91.9 362.5,92.6 363.8,93.3 365,94 366.2,94.8 367.5,95.7 368.8,96.6 370,97.5 371.2,98.4 372.5,99.3 373.8,100.3 375,101.3 376.2,102.3 377.5,103.3 378.8,104.3 380,105.2 381.2,106.2 382.5,107.2 383.8,108.1 385,109 386.2,109.9 387.5,110.8 388.8,111.6 390,112.3 391.2,113 392.5,113.6 393.7,114.1 395,114.6 396.2,115 397.5,115.2 398.8,115.4 400,115.4 401.2,115.4 402.5,115.2 403.8,114.8 405,114.3 406.2,113.6 407.5,112.8 408.7,111.8 410,110.5 411.2,109.1 412.5,107.5 413.7,105.6 415,103.5 416.3,101.1 417.5,98.5 418.8,95.5 420,92.3 421.3,88.8 422.5,85 423.8,80.8 425,76.3 426.2,71.4 427.5,66.1 428.8,60.5 430,54.4 431.2,47.9 432.5,41 433.8,33.6 435,25.7 436.3,17.4" fill="none" stroke="#7c3aed" stroke-width="2" stroke-linejoin="round"/>
<polyline points="135,19.6 136.2,25.2 137.5,30.7 138.8,35.9 140,41 141.2,45.8 142.5,50.4 143.8,54.9 145,59.3 146.2,63.5 147.5,67.5 148.8,71.4 150,75.2 151.2,78.9 152.5,82.5 153.8,86 155,89.4 156.2,92.7 157.5,96 158.8,99.1 160,102.2 161.2,105.3 162.5,108.2 163.8,111.1 165,114 166.2,116.8 167.5,119.6 168.8,122.3 170,125 171.2,127.6 172.5,130.2 173.8,132.7 175,135.2 176.2,137.7 177.5,140.1 178.7,142.5 180,144.9 181.3,147.2 182.5,149.5 183.8,151.8 185,154 186.2,156.2 187.5,158.3 188.8,160.4 190,162.5 191.3,164.5 192.5,166.5 193.8,168.4 195,170.3 196.2,172.2 197.5,174 198.8,175.8 200,177.5 201.2,179.1 202.5,180.8 203.8,182.3 205,183.8 206.2,185.3 207.5,186.7 208.7,188.1 210,189.4 211.2,190.6 212.5,191.8 213.8,192.9 215,193.9 216.2,194.9 217.5,195.8 218.8,196.7 220,197.5 221.2,198.2 222.5,198.9 223.8,199.5 225,200 226.2,200.5 227.5,200.9 228.8,201.2 230,201.5 231.2,201.6 232.5,201.8 233.8,201.8 235,201.8 236.2,201.7 237.5,201.5 238.8,201.3 240,201 241.2,200.6 242.5,200.2 243.8,199.7 245,199.1 246.3,198.5 247.5,197.7 248.8,197 250,196.1 251.2,195.2 252.5,194.3 253.8,193.3 255,192.2 256.2,191.1 257.5,189.9 258.8,188.6 260,187.3 261.2,186 262.5,184.6 263.8,183.1 265,181.6 266.2,180.1 267.5,178.5 268.8,176.8 270,175.2 271.2,173.5 272.5,171.7 273.8,170 275,168.2 276.2,166.3 277.5,164.5 278.8,162.6 280,160.7 281.2,158.8 282.5,156.8 283.8,154.9 285,152.9 286.2,151 287.5,149 288.8,147 290,145 291.2,143 292.5,141 293.8,139 295,137.1 296.2,135.1 297.5,133.2 298.8,131.2 300,129.3 301.3,127.4 302.5,125.5 303.8,123.7 305,121.8 306.2,120 307.5,118.3 308.8,116.5 310,114.8 311.2,113.2 312.5,111.5 313.8,109.9 315,108.4 316.2,106.9 317.5,105.4 318.8,104 320,102.7 321.2,101.4 322.5,100.1 323.8,98.9 325,97.8 326.2,96.7 327.5,95.7 328.8,94.8 330,93.9 331.2,93 332.5,92.3 333.8,91.5 335,90.9 336.2,90.3 337.5,89.8 338.8,89.4 340,89 341.2,88.7 342.5,88.5 343.8,88.3 345,88.2 346.2,88.2 347.5,88.2 348.7,88.4 350,88.5 351.2,88.8 352.5,89.1 353.8,89.5 355,90 356.3,90.5 357.5,91.1 358.8,91.8 360,92.5 361.2,93.3 362.5,94.2 363.8,95.1 365,96.1 366.2,97.1 367.5,98.2 368.8,99.4 370,100.6 371.2,101.9 372.5,103.3 373.8,104.7 375,106.2 376.2,107.7 377.5,109.2 378.8,110.9 380,112.5 381.2,114.2 382.5,116 383.8,117.8 385,119.7 386.2,121.6 387.5,123.5 388.8,125.5 390,127.5 391.2,129.6 392.5,131.7 393.7,133.8 395,136 396.2,138.2 397.5,140.5 398.8,142.8 400,145.1 401.2,147.5 402.5,149.9 403.8,152.3 405,154.8 406.2,157.3 407.5,159.8 408.7,162.4 410,165 411.2,167.7 412.5,170.4 413.7,173.2 415,176 416.3,178.9 417.5,181.8 418.8,184.7 420,187.8 421.3,190.9 422.5,194 423.8,197.3 425,200.6 426.2,204 427.5,207.5 428.8,211.1 430,214.8 431.2,218.6 432.5,222.5 433.8,226.5 435,230.7 436.3,235.1 437.5,239.6 438.8,244.2 440,249 441.2,254.1 442.5,259.3 443.8,264.8 445,270.4" fill="none" stroke="#e8553a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="40,182.3 41.3,180.8 42.5,179.2 43.8,177.6 45,176 46.2,174.3 47.5,172.6 48.8,170.8 50,169 51.3,167.2 52.5,165.4 53.7,163.5 55,161.6 56.2,159.7 57.5,157.8 58.8,155.8 60,153.9 61.2,151.9 62.5,149.9 63.8,147.9 65,146 66.3,144 67.5,142 68.7,140 70,138 71.2,136 72.5,134.1 73.8,132.1 75,130.2 76.2,128.3 77.5,126.4 78.8,124.5 80,122.7 81.2,120.9 82.5,119.1 83.8,117.4 85,115.6 86.2,113.9 87.5,112.3 88.8,110.7 90,109.1 91.3,107.6 92.5,106.1 93.8,104.7 95,103.3 96.2,102 97.5,100.7 98.7,99.5 100,98.4 101.2,97.2 102.5,96.2 103.8,95.2 105,94.3 106.3,93.4 107.5,92.6 108.7,91.9 110,91.2 111.3,90.6 112.5,90.1 113.7,89.6 115,89.2 116.2,88.8 117.5,88.6 118.8,88.4 120,88.2 121.3,88.2 122.5,88.2 123.8,88.3 125,88.4 126.3,88.6 127.5,88.9 128.8,89.3 130,89.7 131.2,90.2 132.5,90.8 133.8,91.4 135,92.1 136.2,92.8 137.5,93.7 138.8,94.5 140,95.5 141.2,96.5 142.5,97.5 143.8,98.7 145,99.9 146.2,101.1 147.5,102.4 148.8,103.7 150,105.1 151.2,106.5 152.5,108 153.8,109.6 155,111.1 156.2,112.8 157.5,114.4 158.8,116.1 160,117.8 161.2,119.6 162.5,121.4 163.8,123.2 165,125.1 166.2,126.9 167.5,128.8 168.8,130.8 170,132.7 171.2,134.6 172.5,136.6 173.8,138.6 175,140.5 176.2,142.5 177.5,144.5 178.7,146.5 180,148.5 181.3,150.5 182.5,152.5 183.8,154.4 185,156.4 186.2,158.3 187.5,160.2 188.8,162.1 190,164 191.3,165.9 192.5,167.7 193.8,169.5 195,171.3 196.2,173.1 197.5,174.8 198.8,176.5 200,178.1 201.2,179.7 202.5,181.2 203.8,182.7 205,184.2 206.2,185.6 207.5,187 208.7,188.3 210,189.6 211.2,190.8 212.5,191.9 213.8,193 215,194 216.2,195 217.5,195.9 218.8,196.8 220,197.6 221.2,198.3 222.5,198.9 223.8,199.5 225,200.1 226.2,200.5 227.5,200.9 228.8,201.2 230,201.5 231.2,201.7 232.5,201.8 233.8,201.8 235,201.8 236.2,201.7 237.5,201.5 238.8,201.3 240,201 241.2,200.6 242.5,200.2 243.8,199.7 245,199.1 246.3,198.5 247.5,197.7 248.8,197 250,196.1 251.2,195.2 252.5,194.3 253.8,193.3 255,192.2 256.2,191.1 257.5,189.9 258.8,188.6 260,187.3 261.2,186 262.5,184.6 263.8,183.1 265,181.6 266.2,180.1 267.5,178.5 268.8,176.8 270,175.2 271.2,173.5 272.5,171.7 273.8,170 275,168.2 276.2,166.3 277.5,164.5 278.8,162.6 280,160.7 281.2,158.8 282.5,156.8 283.8,154.9 285,152.9 286.2,151 287.5,149 288.8,147 290,145 291.2,143 292.5,141 293.8,139 295,137.1 296.2,135.1 297.5,133.2 298.8,131.2 300,129.3 301.3,127.4 302.5,125.5 303.8,123.7 305,121.8 306.2,120 307.5,118.3 308.8,116.5 310,114.8 311.2,113.2 312.5,111.5 313.8,109.9 315,108.4 316.2,106.9 317.5,105.4 318.8,104 320,102.7 321.2,101.4 322.5,100.1 323.8,98.9 325,97.8 326.2,96.7 327.5,95.7 328.8,94.8 330,93.9 331.2,93 332.5,92.3 333.8,91.5 335,90.9 336.2,90.3 337.5,89.8 338.8,89.4 340,89 341.2,88.7 342.5,88.5 343.8,88.3 345,88.2 346.2,88.2 347.5,88.2 348.7,88.3 350,88.5 351.2,88.8 352.5,89.1 353.8,89.5 355,89.9 356.3,90.5 357.5,91.1 358.8,91.7 360,92.4 361.2,93.2 362.5,94.1 363.8,95 365,96 366.2,97 367.5,98.1 368.8,99.2 370,100.4 371.2,101.7 372.5,103 373.8,104.4 375,105.8 376.2,107.3 377.5,108.8 378.8,110.3 380,111.9 381.2,113.5 382.5,115.2 383.8,116.9 385,118.7 386.2,120.5 387.5,122.3 388.8,124.1 390,126 391.2,127.9 392.5,129.8 393.7,131.7 395,133.6 396.2,135.6 397.5,137.5 398.8,139.5 400,141.5 401.2,143.5 402.5,145.5 403.8,147.5 405,149.5 406.2,151.4 407.5,153.4 408.7,155.4 410,157.3 411.2,159.2 412.5,161.2 413.7,163.1 415,164.9 416.3,166.8 417.5,168.6 418.8,170.4 420,172.2 421.3,173.9 422.5,175.6 423.8,177.2 425,178.9 426.2,180.4 427.5,182 428.8,183.5 430,184.9 431.2,186.3 432.5,187.6 433.8,188.9 435,190.1 436.3,191.3 437.5,192.5 438.8,193.5 440,194.5 441.2,195.5 442.5,196.3 443.8,197.2 445,197.9 446.2,198.6 447.5,199.2 448.8,199.8 450,200.3 451.2,200.7 452.5,201.1 453.8,201.4 455,201.6 456.2,201.7 457.5,201.8 458.8,201.8 460,201.8 461.2,201.6 462.5,201.4 463.8,201.2 465,200.8 466.2,200.4 467.5,199.9 468.8,199.4 470,198.8 471.2,198.1 472.5,197.4 473.7,196.6 475,195.7 476.2,194.8 477.5,193.8 478.8,192.8 480,191.6 481.3,190.5 482.5,189.3 483.8,188 485,186.7 486.2,185.3 487.5,183.9 488.8,182.4 490,180.9 491.2,179.3 492.5,177.7 493.8,176.1 495,174.4 496.2,172.6 497.5,170.9 498.8,169.1 500,167.3 501.2,165.5 502.5,163.6 503.8,161.7 505,159.8 506.2,157.9 507.5,155.9 508.8,154 510,152 511.2,150 512.5,148 513.8,146 515,144 516.2,142.1 517.5,140.1 518.8,138.1 520,136.1 521.2,134.2 522.5,132.2 523.8,130.3 525,128.4 526.2,126.5 527.5,124.6 528.8,122.8 530,121 531.2,119.2 532.5,117.4 533.8,115.7 535,114 536.2,112.4 537.5,110.8 538.8,109.2 540,107.7" fill="none" stroke="#2a3bd1" stroke-width="3.2" stroke-linejoin="round"/>
<text x="370.4" y="39.9" font-size="13" fill="#b7791f" text-anchor="start" font-weight="bold">T₁</text>
<text x="388.2" y="255.8" font-size="13" fill="#15803d" text-anchor="start" font-weight="bold">T₃</text>
<text x="436.4" y="34.2" font-size="13" fill="#7c3aed" text-anchor="start" font-weight="bold">T₅</text>
<text x="465" y="255.8" font-size="13" fill="#e8553a" text-anchor="start" font-weight="bold">T₇</text>
<text x="50.7" y="56.9" font-size="14" fill="#2a3bd1" text-anchor="start" font-weight="bold">sin x</text>
</g>
</svg>
```

### The series you must know

At $a = 0$ (Maclaurin series), with the range where the series equals the function:

| Function | Series | Valid for |
|---|---|---|
| $e^x$ | $1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots$ | all $x$ |
| $\sin x$ | $x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots$ | all $x$ |
| $\cos x$ | $1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots$ | all $x$ |
| $\ln(1 + x)$ | $x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$ | $-1 < x \le 1$ |
| $(1 + x)^\alpha$ | $1 + \alpha x + \frac{\alpha(\alpha - 1)}{2!}x^2 + \cdots$ | $\lvert x\rvert < 1$ |
| $\tan^{-1}x$ | $x - \frac{x^3}{3} + \frac{x^5}{5} - \cdots$ | $\lvert x\rvert \le 1$ |
| $\tan x$ | $x + \frac{x^3}{3} + \frac{2x^5}{15} + \cdots$ | $\lvert x\rvert < \frac\pi2$ |

For $e^x$, $\sin x$ and $\cos x$ the remainder visibly goes to 0: every derivative is bounded by $e^{|x|}$ (or by 1), and $\frac{|x|^{n+1}}{(n+1)!} \to 0$ for every fixed $x$, because factorials eventually beat powers.

### A smooth function that is not its Taylor series

Being infinitely differentiable is **not** enough for the series to equal the function. Take $f(x) = e^{-1/x^2}$ for $x \ne 0$ and $f(0) = 0$.

For $x \ne 0$, induction shows $f^{(k)}(x) = Q_k(1/x)\,e^{-1/x^2}$ for some polynomial $Q_k$. At 0, again by induction, $f^{(k)}(0) = \lim_{h\to0}\frac{f^{(k-1)}(h)}{h} = \lim_{h \to 0}\frac1h Q_{k-1}\left(\frac1h\right)e^{-1/h^2} = 0$, because $u^m e^{-u^2} \to 0$ as $|u| \to \infty$ for every power $m$. So every Taylor coefficient at 0 is 0, the Taylor series is the zero function, and yet $f(x) > 0$ for every $x \ne 0$. The remainder here never shrinks. (Functions that do equal their Taylor series near each point are called **analytic**; [complex analysis](/lessons/complex-analysis) explains why this is automatic for complex-differentiable functions.)

### Worked examples with Taylor

**5. Error bar.** Estimate $\sqrt{4.1}$ with the degree 2 Taylor polynomial of $\sqrt x$ at 4, and bound the error.

$f = x^{1/2}$, $f' = \frac12x^{-1/2}$, $f'' = -\frac14x^{-3/2}$, $f''' = \frac38x^{-5/2}$. At 4: $f = 2$, $f' = \frac14$, $f'' = -\frac1{32}$. So $P_2(4.1) = 2 + \frac{0.1}{4} - \frac{1}{64}(0.1)^2 = 2.02484375$. The remainder is $\frac{f'''(c)}{6}(0.1)^3$ with $4 < c < 4.1$, and $f'''(c) < \frac38\cdot4^{-5/2} = \frac{3}{256}$, so the error is positive and below $\frac{3}{256}\cdot\frac{0.001}{6} \approx 1.95\times10^{-6}$. **$\sqrt{4.1} \approx 2.024844$, correct to better than $2\times10^{-6}$.** (The true error is $1.92\times10^{-6}$.)

**6. How many terms?** How many terms of $1 + 1 + \frac1{2!} + \frac1{3!} + \cdots$ give $e$ within $10^{-6}$?

Stopping after $\frac1{n!}$ leaves the remainder $\frac{e^c}{(n+1)!}$ with $0 < c < 1$, which is less than $\frac{3}{(n+1)!}$. We need $(n+1)! > 3\times10^6$. Since $9! = 362880$ and $10! = 3628800$, take $n + 1 = 10$: **the terms up to $\frac1{9!}$, ten terms**. (The actual error is about $3\times10^{-7}$.)

**7. Limits by expansion.** $\displaystyle\lim_{x\to0}\frac{\sin x - x + \frac{x^3}{6}}{x^5}$. The numerator is $\frac{x^5}{120} - \frac{x^7}{5040} + \cdots$, so the limit is **$\frac{1}{120}$**.

**8. Inequalities from the sign of the remainder.** For every real $x$, $\cos x \ge 1 - \frac{x^2}{2}$. Taylor with $n = 1$ at 0: $\cos x = 1 + 0\cdot x - \frac{\cos c}{2}x^2$, and $\cos c \le 1$. Likewise $e^x = 1 + x + \frac{e^c}{2}x^2 \ge 1 + x$, with equality only at $x = 0$.

The last example is the general principle behind convexity: if $f'' \ge 0$ on an interval, then $f(x) = f(a) + f'(a)(x - a) + \frac{f''(c)}{2}(x - a)^2 \ge f(a) + f'(a)(x - a)$, so **a convex function lies above all its tangent lines**. The same expansion gives the higher derivative test for extrema used in [maxima and minima](/lessons/maxima-and-minima): if the first non-zero derivative at a critical point has even order, it is an extremum; if odd, it is not.

## True or false: the questions TIFR asks

TIFR and JAM like statements that sound right. Here is how the MVT settles some favourites.

- **"If $f$ is differentiable on $(0, \infty)$ and $\lim_{x\to\infty}f(x)$ exists, then $f'(x) \to 0$."** **False.** Take $f(x) = \frac{\sin(x^2)}{x}$. It tends to 0, but $f'(x) = 2\cos(x^2) - \frac{\sin(x^2)}{x^2}$ keeps swinging between about $-2$ and $2$.
- **"If both $\lim f(x)$ and $\lim f'(x)$ exist as $x \to \infty$, then $\lim f'(x) = 0$."** **True.** The MVT on $[n, n+1]$ gives $f(n+1) - f(n) = f'(c_n)$ with $c_n \to \infty$. The left side tends to $L - L = 0$, and the right side tends to $\lim f'$.
- **"If $f'(x) > 0$ for all $x$, then $f(x) \to \infty$ as $x \to \infty$."** **False:** $\tan^{-1}x$ has positive derivative and tends to $\frac\pi2$.
- **"A differentiable function with bounded derivative on $\mathbb{R}$ is uniformly continuous."** **True:** it is Lipschitz by the MVT.
- **"There is a differentiable $f$ with $f(0) = -1$, $f(2) = 4$ and $f' \le 2$ everywhere."** **False:** some $f'(c) = \frac{4 - (-1)}{2} = \frac52 > 2$.

## Shortcuts and traps

- **Check the hypotheses first.** Continuity on the *closed* interval and differentiability on the *open* one. $|x|$ on $[-1, 1]$, or $x^{2/3}$ on $[-1, 1]$, fail Rolle because of the point 0; "find $c$" questions on such functions have no answer.
- **The MVT gives existence, not location.** You learn that $c$ exists somewhere in $(a, b)$, not where, and there may be several.
- **To get two different points, split the interval** (worked example 2). Applying the MVT twice on the same interval may give the same $c$ twice.
- **"$f'$ has no root" means "at most one root of $f$".** Combine with the IVT to get "exactly one".
- **For a limit of the form $\frac{g(u) - g(v)}{u - v}$, think MVT**: the answer is $g'$ at the common limit of $u$ and $v$.
- **Taylor remainder signs prove inequalities.** If the remainder's derivative has a fixed sign, the polynomial is a one-sided bound.
- **Smooth does not mean analytic.** $e^{-1/x^2}$ has every derivative 0 at 0.
- **Do not differentiate a limit you have not got.** "$f(x) \to L$" says nothing about $f'$ ($\frac{\sin x^2}{x}$), but "$f'(x) \to L \ne 0$" does force $f(x) \to \pm\infty$.
- **Radius of convergence can be smaller than the domain.** $\frac{1}{1 + x^2}$ is smooth on all of $\mathbb{R}$, but its Maclaurin series $1 - x^2 + x^4 - \cdots$ only converges for $|x| < 1$.

## Test yourself

<details><summary>1. Find the point c given by the mean value theorem for the square root function on [1, 4].</summary>

Chord slope $\frac{2 - 1}{4 - 1} = \frac13$. Solve $\frac{1}{2\sqrt c} = \frac13$: $\sqrt c = \frac32$, so **$c = \frac94$**, which lies in $(1, 4)$.
</details>

<details><summary>2. How many real roots does x^7 + 2x − 5 = 0 have?</summary>

The derivative $7x^6 + 2 > 0$, so at most one root. $f(1) = -2 < 0$ and $f(2) = 127 > 0$, so there is one in $(1, 2)$. **Exactly one** (about 1.152).
</details>

<details><summary>3. Prove that tan x is greater than x for x in (0, π/2).</summary>

The MVT for $\tan$ on $[0, x]$: $\tan x = x\sec^2 c$ for some $c \in (0, x)$, and $\sec^2 c > 1$ since $0 < c < \frac\pi2$. So $\tan x > x$.
</details>

<details><summary>4. f is twice differentiable on [0, 2] with f(0) = 0, f(1) = 1, f(2) = 2. Show that f″(c) = 0 for some c.</summary>

The MVT on $[0, 1]$ and on $[1, 2]$ gives $c_1 \in (0, 1)$ and $c_2 \in (1, 2)$ with $f'(c_1) = 1 = f'(c_2)$. Rolle for $f'$ on $[c_1, c_2]$ gives $c$ with **$f''(c) = 0$**.
</details>

<details><summary>5. Estimate ln 1.2 using three terms of its series and bound the error with the Lagrange remainder.</summary>

$0.2 - \frac{0.04}{2} + \frac{0.008}{3} = 0.182667$. Here $f^{(4)}(t) = -\frac{6}{(1 + t)^4}$, so the remainder is $-\frac{6}{(1 + c)^4}\cdot\frac{(0.2)^4}{24}$, of size at most $\frac{(0.2)^4}{4} = 0.0004$. **So ln 1.2 ≈ 0.1827 with error under 0.0004** (the true value is 0.182322, error 0.000345).
</details>

<details><summary>6. Find the limit of (cos x − 1 + x²/2)/x⁴ as x tends to 0.</summary>

$\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots$, so the limit is **$\frac1{24}$**.
</details>

<details><summary>7. True or false: there is a differentiable function on the real line with f(0) = 0, f(1) = 2 and |f′(x)| at most 1 for every x.</summary>

**False.** The MVT gives $f'(c) = 2$ for some $c \in (0, 1)$.
</details>

<details><summary>8. True or false: if f is differentiable on the real line and f′(x) tends to 3 as x tends to infinity, then f(x) tends to infinity.</summary>

**True.** For large $x_0$, $f' > 2$ on $[x_0, \infty)$, so the MVT gives $f(x) \ge f(x_0) + 2(x - x_0) \to \infty$.
</details>
