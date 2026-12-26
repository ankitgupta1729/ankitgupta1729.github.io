---
slug: maxima-and-minima
title: Maxima and minima, in one and two variables
subject: Mathematics
unit: Calculus
exams: gate, iit-jee, isi-cmi, iit-jam
level: School to first-year university
summary: How to find the largest and smallest values of a function: critical points and the derivative tests in one variable, the Hessian test for functions of two variables, global extrema on closed regions, and Lagrange multipliers for problems with a constraint.
refs:
  - MIT OpenCourseWare 18.02SC: Multivariable Calculus, Part II (partial derivatives, Lagrange multipliers) | https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/
  - OpenStax Calculus Volume 1, section 4.3: Maxima and Minima | https://openstax.org/books/calculus-volume-1/pages/4-3-maxima-and-minima
  - OpenStax Calculus Volume 3, section 4.8: Lagrange Multipliers | https://openstax.org/books/calculus-volume-3/pages/4-8-lagrange-multipliers
  - NCERT Class 12 Mathematics Part I, chapter 6: Application of Derivatives | https://ncert.nic.in/textbook.php?lemh1=6-6
sims:
  - descent | Bowls, saddles and valleys, with gradient descent
---

## The best box from a square sheet

You have a square sheet of card, 12 cm on a side. Cut an equal square of side $x$ from each corner, fold up the four flaps, and you get an open box. Small $x$ gives a wide, flat tray; large $x$ gives a tall box with a tiny base. Somewhere in between the volume is as big as it can be.

The base is $(12 - 2x)$ on a side and the height is $x$, so

$$V(x) = x(12 - 2x)^2, \qquad 0 \le x \le 6.$$

```figure Cut a square of side x from each corner of a 12 cm sheet and fold. The volume rises from 0, peaks at x = 2 with 128 cm³, and falls back to 0 at x = 6, where nothing of the base is left.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left: a 12 by 12 square with small corner squares of side x removed, leaving a base of side 12 minus 2x. Right: the graph of the volume x times 12 minus 2x squared for x from 0 to 6, peaking at 128 when x is 2">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="35" y="45" width="180" height="180" rx="0" fill="#ffffff" stroke="#1b2160" stroke-width="1.5"/>
<rect x="35" y="45" width="30" height="30" rx="0" fill="#e8553a" fill-opacity="0.35" stroke="#e8553a" stroke-width="1"/>
<rect x="185" y="45" width="30" height="30" rx="0" fill="#e8553a" fill-opacity="0.35" stroke="#e8553a" stroke-width="1"/>
<rect x="35" y="195" width="30" height="30" rx="0" fill="#e8553a" fill-opacity="0.35" stroke="#e8553a" stroke-width="1"/>
<rect x="185" y="195" width="30" height="30" rx="0" fill="#e8553a" fill-opacity="0.35" stroke="#e8553a" stroke-width="1"/>
<rect x="65" y="75" width="120" height="120" rx="0" fill="none" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="125" y="35" font-size="13" fill="#1b2160" text-anchor="middle">12 cm</text>
<text x="50" y="65" font-size="13" fill="#e8553a" text-anchor="middle" font-weight="bold">x</text>
<text x="125" y="140" font-size="13" fill="#2a3bd1" text-anchor="middle">base 12 − 2x</text>
<text x="125" y="247" font-size="13" fill="#64748b" text-anchor="middle">cut, fold up the flaps</text>
<text x="125" y="265" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">V = x(12 − 2x)²</text>
<line x1="338.1" y1="25" x2="338.1" y2="240" stroke="#dfe3f3" stroke-width="1"/>
<line x1="376.2" y1="25" x2="376.2" y2="240" stroke="#dfe3f3" stroke-width="1"/>
<line x1="414.3" y1="25" x2="414.3" y2="240" stroke="#dfe3f3" stroke-width="1"/>
<line x1="452.4" y1="25" x2="452.4" y2="240" stroke="#dfe3f3" stroke-width="1"/>
<line x1="490.5" y1="25" x2="490.5" y2="240" stroke="#dfe3f3" stroke-width="1"/>
<line x1="528.6" y1="25" x2="528.6" y2="240" stroke="#dfe3f3" stroke-width="1"/>
<line x1="300" y1="168.3" x2="540" y2="168.3" stroke="#dfe3f3" stroke-width="1"/>
<line x1="300" y1="96.7" x2="540" y2="96.7" stroke="#dfe3f3" stroke-width="1"/>
<line x1="300" y1="25" x2="540" y2="25" stroke="#dfe3f3" stroke-width="1"/>
<line x1="300" y1="240" x2="540" y2="240" stroke="#64748b" stroke-width="1.3"/>
<line x1="300" y1="25" x2="300" y2="240" stroke="#64748b" stroke-width="1.3"/>
<line x1="338.1" y1="237" x2="338.1" y2="243" stroke="#64748b"/>
<text x="338.1" y="257" font-size="13" fill="#64748b" text-anchor="middle">1</text>
<line x1="376.2" y1="237" x2="376.2" y2="243" stroke="#64748b"/>
<text x="376.2" y="257" font-size="13" fill="#64748b" text-anchor="middle">2</text>
<line x1="414.3" y1="237" x2="414.3" y2="243" stroke="#64748b"/>
<text x="414.3" y="257" font-size="13" fill="#64748b" text-anchor="middle">3</text>
<line x1="452.4" y1="237" x2="452.4" y2="243" stroke="#64748b"/>
<text x="452.4" y="257" font-size="13" fill="#64748b" text-anchor="middle">4</text>
<line x1="490.5" y1="237" x2="490.5" y2="243" stroke="#64748b"/>
<text x="490.5" y="257" font-size="13" fill="#64748b" text-anchor="middle">5</text>
<line x1="528.6" y1="237" x2="528.6" y2="243" stroke="#64748b"/>
<text x="528.6" y="257" font-size="13" fill="#64748b" text-anchor="middle">6</text>
<line x1="297" y1="168.3" x2="303" y2="168.3" stroke="#64748b"/>
<text x="294" y="172.3" font-size="13" fill="#64748b" text-anchor="end">50</text>
<line x1="297" y1="96.7" x2="303" y2="96.7" stroke="#64748b"/>
<text x="294" y="100.7" font-size="13" fill="#64748b" text-anchor="end">100</text>
<line x1="297" y1="25" x2="303" y2="25" stroke="#64748b"/>
<text x="294" y="29" font-size="13" fill="#64748b" text-anchor="end">150</text>
<text x="538" y="234" font-size="13" fill="#64748b" text-anchor="end" font-style="italic">x</text>
<text x="306" y="37" font-size="13" fill="#64748b" text-anchor="start" font-style="italic">V</text>
<polyline points="300,240 301.1,233.9 302.3,227.9 303.4,222 304.6,216.2 305.7,210.6 306.9,205 308,199.6 309.1,194.3 310.3,189.2 311.4,184.1 312.6,179.2 313.7,174.3 314.9,169.6 316,165 317.1,160.5 318.3,156.1 319.4,151.9 320.6,147.7 321.7,143.6 322.9,139.7 324,135.8 325.1,132.1 326.3,128.5 327.4,124.9 328.6,121.5 329.7,118.1 330.9,114.9 332,111.8 333.1,108.7 334.3,105.8 335.4,102.9 336.6,100.2 337.7,97.5 338.9,95 340,92.5 341.1,90.1 342.3,87.8 343.4,85.6 344.6,83.5 345.7,81.5 346.9,79.5 348,77.7 349.1,75.9 350.3,74.2 351.4,72.6 352.6,71.1 353.7,69.7 354.9,68.3 356,67 357.1,65.8 358.3,64.7 359.4,63.7 360.6,62.7 361.7,61.8 362.9,61 364,60.2 365.1,59.6 366.3,59 367.4,58.4 368.6,58 369.7,57.6 370.9,57.2 372,57 373.1,56.8 374.3,56.6 375.4,56.5 376.6,56.5 377.7,56.6 378.9,56.7 380,56.9 381.1,57.1 382.3,57.4 383.4,57.7 384.6,58.1 385.7,58.6 386.9,59.1 388,59.7 389.1,60.3 390.3,61 391.4,61.7 392.6,62.4 393.7,63.3 394.9,64.1 396,65 397.1,66 398.3,67 399.4,68 400.6,69.1 401.7,70.3 402.9,71.4 404,72.6 405.1,73.9 406.3,75.2 407.4,76.5 408.6,77.9 409.7,79.3 410.9,80.7 412,82.2 413.1,83.7 414.3,85.2 415.4,86.8 416.6,88.4 417.7,90 418.9,91.6 420,93.3 421.1,95 422.3,96.7 423.4,98.5 424.6,100.3 425.7,102.1 426.9,103.9 428,105.7 429.1,107.6 430.3,109.5 431.4,111.4 432.6,113.3 433.7,115.2 434.9,117.2 436,119.1 437.1,121.1 438.3,123.1 439.4,125.1 440.6,127.1 441.7,129.1 442.9,131.2 444,133.2 445.1,135.2 446.3,137.3 447.4,139.3 448.6,141.4 449.7,143.5 450.9,145.5 452,147.6 453.1,149.6 454.3,151.7 455.4,153.8 456.6,155.8 457.7,157.9 458.9,159.9 460,162 461.1,164 462.3,166.1 463.4,168.1 464.6,170.1 465.7,172.1 466.9,174.1 468,176.1 469.1,178.1 470.3,180 471.4,181.9 472.6,183.9 473.7,185.8 474.9,187.7 476,189.6 477.1,191.4 478.3,193.2 479.4,195.1 480.6,196.9 481.7,198.6 482.9,200.4 484,202.1 485.1,203.8 486.3,205.5 487.4,207.1 488.6,208.7 489.7,210.3 490.9,211.8 492,213.4 493.1,214.9 494.3,216.3 495.4,217.7 496.6,219.1 497.7,220.5 498.9,221.8 500,223.1 501.1,224.3 502.3,225.5 503.4,226.7 504.6,227.8 505.7,228.9 506.9,229.9 508,230.9 509.1,231.8 510.3,232.7 511.4,233.6 512.6,234.4 513.7,235.1 514.9,235.8 516,236.5 517.1,237.1 518.3,237.6 519.4,238.1 520.6,238.5 521.7,238.9 522.9,239.2 524,239.5 525.1,239.7 526.3,239.9 527.4,240 528.6,240" fill="none" stroke="#2a3bd1" stroke-width="2.5" stroke-linejoin="round"/>
<line x1="376.2" y1="240" x2="376.2" y2="56.5" stroke="#e8553a" stroke-width="1.3" stroke-dasharray="4 3"/>
<circle cx="376.2" cy="56.5" r="5" fill="#e8553a" stroke="#e8553a" stroke-width="2"/>
<text x="383.8" y="42.2" font-size="13" fill="#e8553a" text-anchor="start" font-weight="bold">max 128 at x = 2</text>
</g>
</svg>
```

At the top of the hump the graph is momentarily flat: its slope is zero. Differentiate:

$$V'(x) = (12 - 2x)^2 - 4x(12 - 2x) = (12 - 2x)(12 - 6x).$$

$V'(x) = 0$ at $x = 2$ and $x = 6$. At $x = 6$ the box has no base, $V = 0$. At $x = 2$, $V = 2 \cdot 8^2 =$ **128 cm³**. The whole lesson is this idea made careful: where the slope is zero, where it doesn't exist, and at the edges.

## Local and global extrema in one variable

$f$ has a **local maximum** at $a$ if $f(a) \ge f(x)$ for all $x$ near $a$; a **global (absolute) maximum** if $f(a) \ge f(x)$ for every $x$ in the domain. Minima are the same with $\le$. "Extremum" means either.

### Fermat's theorem: why the slope is zero

> If $f$ has a local extremum at an interior point $a$ and $f'(a)$ exists, then $f'(a) = 0$.

*Proof.* Take a local maximum. For small $h > 0$, $f(a + h) - f(a) \le 0$, so $\frac{f(a+h) - f(a)}{h} \le 0$, and the right-hand limit is $\le 0$. For small $h < 0$ the same numerator is $\le 0$ but $h < 0$, so the quotient is $\ge 0$ and the left-hand limit is $\ge 0$. Both limits equal $f'(a)$, so $f'(a) = 0$. A minimum is the same with signs reversed. ∎

So the only candidates for an extremum are **critical points**: interior points where $f' = 0$ or $f'$ does not exist, plus the **endpoints** of the domain. The converse fails: $f(x) = x^3$ has $f'(0) = 0$ but no extremum at 0.

### The tests

- **First derivative test.** If $f'$ changes from $+$ to $-$ at $a$, local max; from $-$ to $+$, local min; no change, no extremum. Works even where $f'(a)$ does not exist ($|x|$ at 0).
- **Second derivative test.** If $f'(a) = 0$ and $f''(a) < 0$, local max; $f''(a) > 0$, local min; $f''(a) = 0$, the test says nothing.
- **Higher-order test.** Suppose $f'(a) = \cdots = f^{(n-1)}(a) = 0$, $f^{(n)}(a) \ne 0$, and $f^{(n)}$ is continuous near $a$. If $n$ is even, $a$ is a local min when $f^{(n)}(a) > 0$ and a local max when $f^{(n)}(a) < 0$. If $n$ is odd, there is no extremum.

*Why the higher-order test works.* Taylor's theorem with the Lagrange remainder (see [Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)) gives $f(a + h) - f(a) = \frac{f^{(n)}(c)}{n!}h^n$ for some $c$ between $a$ and $a + h$, because all the lower terms vanish. By continuity $f^{(n)}(c)$ has the sign of $f^{(n)}(a)$ for $h$ small. If $n$ is even, $h^n > 0$ on both sides, so $f(a+h) - f(a)$ has one sign: an extremum. If $n$ is odd, $h^n$ changes sign with $h$: no extremum. ∎

So $x^4$ has a minimum at 0 ($f^{(4)} = 24 > 0$) while $x^3$ and $x^5$ have none, even though the second derivative is 0 in all three.

### Global extrema on a closed interval

A continuous function on $[a, b]$ always has a global max and min (the extreme value theorem). To find them: list the critical points inside, add $a$ and $b$, evaluate $f$ at all of them, and pick the largest and smallest. No second-derivative test is needed.

### Worked examples

**1. Closed interval (JEE Main style).** Global extrema of $f(x) = x^3 - 6x^2 + 9x + 1$ on $[0, 5]$.

$f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$, so the critical points are 1 and 3. Evaluate: $f(0) = 1$, $f(1) = 5$, $f(3) = 1$, $f(5) = 21$. **Global max 21 at x = 5; global min 1, at both x = 0 and x = 3.** The local max at 1 is not the global max: the endpoint wins.

**2. Nearest point (GATE style).** Which point of $y = x^2$ is closest to $(0, 2)$?

Minimise the squared distance $D(x) = x^2 + (x^2 - 2)^2 = x^4 - 3x^2 + 4$ (the square root is increasing, so it has the same minimisers). $D'(x) = 4x^3 - 6x = 2x(2x^2 - 3)$, zero at $0$ and $\pm\sqrt{3/2}$. $D(0) = 4$, $D(\pm\sqrt{3/2}) = \frac94 - \frac92 + 4 = \frac74$. As $|x| \to \infty$, $D \to \infty$, so the smaller value is global. **Closest points $\left(\pm\sqrt{3/2},\ \tfrac32\right)$, at distance $\tfrac{\sqrt7}{2}$.**

**3. Geometry (JEE).** The largest cylinder inside a sphere of radius $R$.

Let the cylinder have height $h$; its radius $r$ satisfies $r^2 + (h/2)^2 = R^2$. So $V(h) = \pi\left(R^2 - \frac{h^2}{4}\right)h$ on $0 \le h \le 2R$. $V'(h) = \pi\left(R^2 - \frac{3h^2}{4}\right) = 0$ gives $h = \frac{2R}{\sqrt3}$. $V = 0$ at both ends, so this is the max: **$V_{\max} = \dfrac{4\pi R^3}{3\sqrt3}$.** Notice that it is $\frac{1}{\sqrt3}$ of the sphere's volume.

**4. A parameter (JEE Advanced 2016).** Find the least $\alpha$ such that $4\alpha x^2 + \frac1x \ge 1$ for all $x > 0$.

For $\alpha > 0$, $g(x) = 4\alpha x^2 + \frac1x$ goes to $\infty$ at both ends of $(0, \infty)$, so its minimum is at the critical point: $g'(x) = 8\alpha x - \frac1{x^2} = 0$ gives $x^3 = \frac1{8\alpha}$, $x = \frac{1}{2\alpha^{1/3}}$. Then $g = \alpha^{1/3} + 2\alpha^{1/3} = 3\alpha^{1/3}$. We need $3\alpha^{1/3} \ge 1$. **Least α = 1/27.** (For $\alpha \le 0$, $g(x) \to -\infty$ or to $0$ as $x \to \infty$, so the inequality fails.)

**5. Counting roots (ISI style).** For which $k$ does $x^3 - 3x + k = 0$ have three distinct real roots?

$p(x) = x^3 - 3x + k$ has $p'(x) = 3(x^2 - 1)$: local max at $-1$ with $p(-1) = k + 2$, local min at $1$ with $p(1) = k - 2$. Three crossings need the max above 0 and the min below 0: $k + 2 > 0 > k - 2$. **Exactly when |k| < 2.**

**6. An inequality.** Prove $\ln x \le x - 1$ for $x > 0$.

$h(x) = x - 1 - \ln x$ has $h'(x) = 1 - \frac1x$, negative on $(0, 1)$ and positive on $(1, \infty)$. So $h$ falls to its global minimum $h(1) = 0$ and rises again: $h \ge 0$. ∎ Many ISI inequalities are "find the minimum of the difference".

## Two variables: critical points and the Hessian

For $f(x, y)$, a local extremum at an interior point where the partial derivatives exist needs

$$f_x = 0 \quad\text{and}\quad f_y = 0,$$

because fixing $y$ and moving $x$ is a one-variable problem, and Fermat applies to it (and likewise in $y$). Points where both vanish are **critical (stationary) points**. A new kind appears: the **saddle point**, a minimum in one direction and a maximum in another, like the middle of a horse saddle or a mountain pass.

### The second derivative test

At a critical point $(a, b)$ write $A = f_{xx}$, $B = f_{xy}$, $C = f_{yy}$ there, and

$$D = AC - B^2 = \det\begin{pmatrix} A & B \\ B & C \end{pmatrix}.$$

| $D$ | $A$ | conclusion |
|---|---|---|
| $D > 0$ | $A > 0$ | local minimum |
| $D > 0$ | $A < 0$ | local maximum |
| $D < 0$ | any | saddle point |
| $D = 0$ | any | no conclusion |

*Why.* Near a critical point the second-order Taylor term decides the shape: $f(a + h, b + k) - f(a, b) \approx \frac12 Q(h, k)$ with $Q = Ah^2 + 2Bhk + Ck^2$. When $A \ne 0$, complete the square:

$$Q = A\left[\left(h + \frac{B}{A}k\right)^2 + \frac{AC - B^2}{A^2}k^2\right].$$

If $D > 0$ the bracket is positive for every $(h, k) \ne (0, 0)$, so $Q$ has the sign of $A$ in every direction. If $D < 0$ the bracket is positive at $k = 0$ and negative along $h = -\frac BA k$, so $Q$ takes both signs: a saddle. (When $A = 0$ and $D < 0$, $B \ne 0$ and $Q = k(2Bh + Ck)$ also takes both signs.) The cubic remainder is too small to change these strict signs close to the point; when $D = 0$ it can, which is why that case is undecided. In matrix language: $D > 0, A > 0$ means the Hessian is positive definite; see [Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors).

### Worked example: a minimum and a saddle (GATE, JAM)

$f(x, y) = x^3 + y^3 - 3xy$.

1. $f_x = 3x^2 - 3y = 0$ and $f_y = 3y^2 - 3x = 0$. So $y = x^2$ and $x = y^2 = x^4$, giving $x = 0$ or $x = 1$. Critical points $(0, 0)$ and $(1, 1)$.
2. $f_{xx} = 6x$, $f_{xy} = -3$, $f_{yy} = 6y$.
3. At $(0, 0)$: $D = 0 - 9 < 0$: **saddle**.
4. At $(1, 1)$: $D = 36 - 9 = 27 > 0$, $A = 6 > 0$: **local minimum, f(1, 1) = −1**.

It is not a global minimum: along the line $y = 0$, $f = x^3 \to -\infty$.

```figure Level curves of f = x³ + y³ − 3xy. Near the minimum (1, 1) they are small closed loops; at the saddle (0, 0) the zero level crosses itself, with f positive in two opposite sectors and negative in the other two.
<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Contour plot of x cubed plus y cubed minus 3 x y. Closed loops shrink around the minimum at 1 1. At the origin the zero level curve crosses itself, marking a saddle point">
<rect width="560" height="320" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="40" y1="185.3" x2="340" y2="185.3" stroke="#64748b" stroke-width="1.3"/>
<line x1="169.7" y1="15" x2="169.7" y2="315" stroke="#64748b" stroke-width="1.3"/>
<line x1="88.6" y1="182.3" x2="88.6" y2="188.3" stroke="#64748b"/>
<text x="88.6" y="202.3" font-size="13" fill="#64748b" text-anchor="middle">-1</text>
<line x1="250.8" y1="182.3" x2="250.8" y2="188.3" stroke="#64748b"/>
<text x="250.8" y="202.3" font-size="13" fill="#64748b" text-anchor="middle">1</text>
<line x1="331.9" y1="182.3" x2="331.9" y2="188.3" stroke="#64748b"/>
<text x="331.9" y="202.3" font-size="13" fill="#64748b" text-anchor="middle">2</text>
<line x1="166.7" y1="266.4" x2="172.7" y2="266.4" stroke="#64748b"/>
<text x="163.7" y="270.4" font-size="13" fill="#64748b" text-anchor="end">-1</text>
<line x1="166.7" y1="104.2" x2="172.7" y2="104.2" stroke="#64748b"/>
<text x="163.7" y="108.2" font-size="13" fill="#64748b" text-anchor="end">1</text>
<line x1="166.7" y1="23.1" x2="172.7" y2="23.1" stroke="#64748b"/>
<text x="163.7" y="27.1" font-size="13" fill="#64748b" text-anchor="end">2</text>
<text x="338" y="179.3" font-size="13" fill="#64748b" text-anchor="end" font-style="italic">x</text>
<text x="175.7" y="27" font-size="13" fill="#64748b" text-anchor="start" font-style="italic">y</text>
<polyline points="219.7,315 217.1,312.3 214.4,309.5 211.7,306.8 209.1,304.1 206.4,301.3 203.6,298.5 200.9,295.7 198.2,292.9 195.5,290.1 192.7,287.3 190,284.5 187.3,281.7 184.5,278.9 181.8,276 179.1,273.2 176.4,270.4 173.6,267.6 170.9,264.8 168.2,261.9 165.5,259.1 162.7,256.3 160,253.5 157.3,250.6 154.5,247.8 151.8,245 149.1,242.2 146.4,239.4 143.6,236.6 140.9,233.9 138.2,231.1 135.5,228.4 132.7,225.6 130,222.9 127.3,220.2 124.5,217.5 121.8,214.8 119.1,212.1 116.4,209.4 113.6,206.8 110.9,204.1 108.2,201.5 105.5,198.8 102.7,196.2 100,193.5 97.3,190.9 94.5,188.3 91.8,185.6 89.1,183 86.4,180.4 83.6,177.7 80.9,175.1 78.2,172.5 75.5,169.8 72.7,167.2 70,164.5 67.3,161.9 64.5,159.2 61.8,156.6 59.1,153.9 56.4,151.3 53.6,148.6 50.9,145.9 48.1,143.2 45.3,140.5 42.5,137.7 40,135.3" fill="none" stroke="#15803d" stroke-width="1.6" stroke-linejoin="round"/>
<polyline points="239.1,122.1 236.4,121.1 233.6,118.2 232.7,113.2 233.6,108.6 235.1,105 236.7,102.3 239.1,99 241.8,96.1 244.5,93.7 248,91.4 252.7,89.1 255.5,88.3 260.9,88.2 263.6,89.3 266.4,92.7 267,96.8 266.4,100.9 264.7,105 263.2,107.7 260.9,110.9 258.2,113.9 255.5,116.3 252.2,118.6 247.3,121.1 244.5,121.9 239.1,122.1" fill="none" stroke="#15803d" stroke-width="1.6" stroke-linejoin="round"/>
<polyline points="223.8,315 221.3,312.3 218.7,309.5 216.2,306.8 213.7,304.1 211.3,301.4 208.8,298.6 206.3,295.9 203.6,292.9 200.9,289.8 198.2,286.7 195.5,283.6 192.7,280.5 190,277.4 187.3,274.3 184.8,271.4 182.4,268.6 180.1,265.9 177.8,263.2 175.5,260.5 173.2,257.7 170.9,255 168.2,251.8 165.5,248.6 162.7,245.3 160,242.1 157.3,239 154.6,235.9 152.2,233.2 149.8,230.5 147.3,227.7 144.8,225 142.2,222.3 139.5,219.5 136.8,216.8 134,214.1 131.2,211.4 128.3,208.6 125.3,205.9 122.2,203.2 119.1,200.5 116.4,198 113.6,195.7 110.9,193.4 108.2,191 105.5,188.7 102.7,186.4 99.9,184.1 96.7,181.4 93.5,178.6 90.3,175.9 87.1,173.2 83.9,170.5 80.9,167.9 78.2,165.5 75.5,163.2 72.7,160.8 70,158.4 67.3,156 64.5,153.5 61.8,151.1 59.1,148.6 56.1,145.9 53.1,143.2 50.1,140.5 47.1,137.7 44.1,135 41.2,132.3 40,131.2" fill="none" stroke="#15803d" stroke-width="1.6" stroke-linejoin="round"/>
<polyline points="225.5,143.5 222.7,143.1 217.3,140.6 214.5,137.9 212.8,135 211.8,131.8 211.3,126.8 211.8,122.1 212.6,118.6 214.4,113.2 215.6,110.5 217.3,107.3 220,102.8 222.2,99.5 224.3,96.8 226.7,94.1 229.2,91.4 232,88.6 235.1,85.9 238.6,83.2 241.8,81 244.5,79.3 247.5,77.7 252.7,75.4 255.5,74.5 260.9,73.2 266.4,72.9 271.8,73.9 274.5,75.1 277.9,77.7 280,80.6 281.8,85.9 282.1,91.4 281.2,96.8 280,101.1 278.5,105 277.2,107.7 274.5,112.3 272.1,115.9 270.1,118.6 267.8,121.4 265.3,124.1 262.5,126.8 259.5,129.5 256.1,132.3 252.7,134.7 250,136.4 247.3,138 242.1,140.5 239.1,141.6 233.6,143.1 230.9,143.5 225.5,143.5" fill="none" stroke="#15803d" stroke-width="1.6" stroke-linejoin="round"/>
<polyline points="227.7,315 225.3,312.3 222.7,309.3 220,306.1 217.3,302.9 214.5,299.6 211.8,296.4 209.2,293.2 206.9,290.5 204.7,287.7 202.6,285 200.4,282.3 198.2,279.4 195.5,275.9 192.7,272.3 190,268.6 188,265.9 186,263.2 184.1,260.5 181.8,257.3 179.1,253.3 176.5,249.5 174.6,246.8 172.8,244.1 170.9,241.3 168.2,237.2 165.5,233.2 163.6,230.5 161.7,227.7 159.8,225 157.3,221.6 154.5,218 151.8,214.7 149.1,211.7 146.4,208.8 143.6,206.2 140.9,203.8 138.2,201.5 135.5,199.3 132.7,197.2 129.7,195 125.8,192.3 121.8,189.5 119.1,187.7 116.4,185.9 113.6,184.1 109.7,181.4 105.6,178.6 102.7,176.7 100,174.8 97.3,172.9 93.9,170.5 90.1,167.7 86.4,165 83.6,163 80.9,160.9 78.2,158.8 75.5,156.7 72.1,154.1 68.7,151.4 65.3,148.6 61.9,145.9 59.1,143.6 56.4,141.3 53.6,139 50.9,136.7 48.2,134.4 45.5,132.1 42.6,129.5 40,127.3" fill="none" stroke="#15803d" stroke-width="1.6" stroke-linejoin="round"/>
<polyline points="206.4,160 203.6,158.9 200.3,156.8 197.7,154.1 195.5,149.9 194.4,145.9 194,140.5 194.4,135 195.5,130 196.4,126.8 198.2,121.7 199.5,118.6 200.9,115.6 203.6,110.5 205.3,107.7 207.1,105 209.1,102.1 211.8,98.5 214.5,95.1 217.3,92 220,89.1 222.7,86.5 225.5,84 228.2,81.6 230.9,79.4 233.6,77.4 237.1,75 241.5,72.3 244.5,70.6 247.3,69.2 252.7,66.9 255.5,66 260.9,64.6 263.6,64.1 269.1,63.7 274,64.1 277.3,64.9 281.7,66.8 285.3,69.5 287.5,72.3 289.1,75 290.8,80.5 291.2,83.2 291.2,88.6 290.9,91.5 289.8,96.8 288.2,102 287,105 285.5,108.4 282.9,113.2 281.3,115.9 279.5,118.6 277.3,121.9 274.5,125.4 271.8,128.7 269.1,131.7 266.4,134.5 263.6,137.1 260.9,139.6 258.2,141.9 255.5,144 252.7,146 248.9,148.6 244.5,151.3 241.8,152.8 239.1,154.2 233.6,156.7 230.9,157.7 225.5,159.4 222.7,160.1 217.3,160.9 211.8,160.9 206.4,160" fill="none" stroke="#15803d" stroke-width="1.6" stroke-linejoin="round"/>
<polyline points="231.5,315 229.2,312.3 227,309.5 224.8,306.8 222.6,304.1 220,300.7 217.3,297.2 214.5,293.6 212.2,290.5 210.2,287.7 208.3,285 206.3,282.3 203.6,278.3 200.9,274.3 199,271.4 197.3,268.6 195.5,265.7 192.7,261.1 190.8,257.7 189.3,255 187.3,251.2 185.1,246.8 183.8,244.1 181.8,239.7 180.2,235.9 179.1,233.2 177.1,227.7 176.2,225 174.5,219.5 173.6,216.1 172.5,211.4 171.5,205.9 170.9,202.1 170.4,197.7 169.9,192.3 169.7,186.8 173.6,185.2 179.1,184.9 184.5,184.4 187.3,184 192.7,183.1 198.2,181.9 200.9,181.3 206.4,179.7 209.8,178.6 214.5,177 217.3,175.9 222.7,173.6 225.5,172.3 229.3,170.5 233.6,168.2 236.4,166.6 239.1,165 243.4,162.3 247.3,159.7 250,157.7 252.7,155.7 255.5,153.5 258.2,151.3 261.2,148.6 264.2,145.9 267,143.2 269.7,140.5 272.3,137.7 274.7,135 277.3,131.9 280,128.4 282.7,124.7 285,121.4 286.7,118.6 288.3,115.9 290.9,111 292.4,107.7 293.6,105 295.6,99.5 296.4,96.8 297.6,91.4 298.3,85.9 298.3,80.5 297.5,75 296.4,71.4 294,66.8 291.7,64.1 288.6,61.4 285.5,59.5 282.7,58.3 277.3,57 271.8,56.6 266.4,56.9 260.9,57.9 258,58.6 252.7,60.3 250,61.4 244.5,63.8 241.8,65.2 238.9,66.8 234.4,69.5 230.9,71.9 228.2,73.8 225.5,75.9 222.7,78 219.8,80.5 216.8,83.2 213.9,85.9 211.2,88.6 208.6,91.4 206.1,94.1 203.6,96.9 200.9,100.3 198.2,103.8 195.5,107.6 193.5,110.5 191.7,113.2 190,115.9 187.3,120.6 185.4,124.1 184,126.8 181.8,131.4 180.2,135 179.1,137.7 177.1,143.2 176.1,145.9 174.5,151.4 173.6,154.5 172.5,159.5 171.4,165 170.9,168.5 170.3,173.2 169.9,178.6 169.7,184.1 165.5,185.2 160,184.9 154.5,184.3 151.8,184 146.4,183 140.9,181.9 138.2,181.2 132.7,179.7 129.5,178.6 124.5,176.9 121.8,175.9 116.4,173.7 113.6,172.5 109.3,170.5 105.5,168.6 102.7,167.2 98.7,165 94.5,162.7 91.8,161.1 89.1,159.4 85,156.8 80.9,154.2 78.2,152.4 75.5,150.6 72.7,148.6 68.9,145.9 65.1,143.2 61.8,140.8 59.1,138.7 56.4,136.6 53.6,134.5 50.8,132.3 47.4,129.5 44,126.8 40.7,124.1 40,123.5" fill="none" stroke="#1b2160" stroke-width="2.2" stroke-linejoin="round"/>
<polyline points="238.7,315 236.4,311.8 233.6,308 230.9,304.1 229.1,301.4 227.3,298.6 225.5,295.8 222.7,291.5 220.5,287.7 218.9,285 217.3,282.1 214.5,276.9 213.2,274.1 211.8,271.2 209.5,265.9 208.5,263.2 206.6,257.7 205.8,255 204.5,249.5 203.6,244.4 203.3,241.4 203.2,235.9 203.6,230.7 204.1,227.7 205.7,222.3 206.8,219.5 209.1,215.1 211.5,211.4 213.5,208.6 215.7,205.9 218.2,203.2 220.9,200.5 223.8,197.7 226.8,195 229.9,192.3 233,189.5 236.3,186.8 239.1,184.4 241.8,182.1 244.5,179.8 247.3,177.5 250,175.1 252.7,172.7 255.5,170.2 258.2,167.7 261.1,165 263.9,162.3 266.6,159.5 269.2,156.8 271.8,154.1 274.5,151.1 277.3,148 280,144.7 282.7,141.3 285.5,137.8 287.5,135 289.4,132.3 291.2,129.5 293.6,125.8 296.3,121.4 297.8,118.6 299.2,115.9 301.8,110.5 303,107.7 304.5,103.8 306,99.5 307.3,95.2 308.2,91.4 309.1,85.9 309.5,80.5 309.4,75 308.6,69.5 307.3,64.9 305.7,61.4 304.2,58.6 301.8,55.6 299.1,52.9 295.8,50.5 290.9,48 288.2,47.1 282.7,45.9 277.3,45.5 271.8,45.6 266.4,46.3 260.9,47.4 258.2,48.2 252.7,49.9 250,50.9 244.5,53.2 241.8,54.5 238.9,55.9 233.8,58.6 230.9,60.4 228.2,62 225,64.1 221,66.8 217.3,69.5 214.5,71.6 211.8,73.8 209.1,76 206.4,78.3 203.6,80.7 200.9,83.2 198,85.9 195.2,88.6 192.5,91.4 189.9,94.1 187.3,96.8 184.5,99.8 181.8,102.8 179.1,105.9 176.4,109.1 173.6,112.3 170.9,115.5 168.3,118.6 165.9,121.4 163.6,124.1 161.2,126.8 158.8,129.5 156.3,132.3 153.6,135 150.8,137.7 147.6,140.5 144.1,143.2 140.9,145.3 138.2,146.9 134.4,148.6 130,150.2 124.5,151.3 121.8,151.7 116.4,151.8 110.9,151.4 108.2,151 102.7,149.9 98.1,148.6 94.5,147.5 90.3,145.9 86.4,144.3 83.6,143.1 78.2,140.5 75.5,139.1 72.7,137.6 68.1,135 64.5,132.9 61.8,131.2 59.1,129.5 55,126.8 50.9,124.1 48.2,122.2 45.5,120.3 42.7,118.3 40,116.3" fill="none" stroke="#2a3bd1" stroke-width="1.6" stroke-linejoin="round"/>
<polyline points="253.8,315 252.3,312.3 250,307.9 248,304.1 246.7,301.4 244.5,296.5 243.1,293.2 241.8,289.7 240.2,285 239.1,281.5 237.8,276.8 236.7,271.4 236.3,268.6 235.7,263.2 235.6,257.7 235.8,252.3 236.4,248.2 237.1,244.1 238.5,238.6 239.4,235.9 241.5,230.5 242.7,227.7 244.5,224.1 247,219.5 248.6,216.8 250.4,214.1 252.7,210.6 255.5,206.7 258,203.2 260,200.5 262.1,197.7 264.2,195 266.4,192.2 269.1,188.8 271.8,185.4 274.5,181.9 277.1,178.6 279.3,175.9 281.4,173.2 283.5,170.5 285.6,167.7 288.2,164.3 290.9,160.6 293.6,156.8 295.5,154.1 297.4,151.4 299.2,148.6 301.8,144.6 304.4,140.5 306.1,137.7 307.7,135 310,130.9 312.2,126.8 313.6,124.1 315.5,120.3 317.5,115.9 318.6,113.2 320.8,107.7 321.8,105 323.6,99.5 324.4,96.8 325.8,91.4 326.4,88.6 327.3,83.2 327.9,77.7 328.2,72.3 328,66.8 327.3,61.4 326.4,57.1 325.1,53.2 323.6,49.5 321.2,45 319.2,42.3 316.9,39.5 314,36.8 310.4,34.1 307.3,32.3 304.5,30.9 299.1,29 296.4,28.2 290.9,27.3 285.5,26.9 280,26.9 274.5,27.3 269.1,28.1 266.1,28.6 260.9,29.9 255.5,31.4 252.7,32.3 247.5,34.1 244.5,35.2 240.7,36.8 236.4,38.8 233.6,40.1 229.2,42.3 225.5,44.3 222.7,45.8 219.3,47.7 214.7,50.5 211.8,52.3 209.1,54 206.2,55.9 202.2,58.6 198.2,61.4 195.5,63.4 192.7,65.4 190,67.4 187.1,69.5 183.5,72.3 180,75 176.5,77.7 173.6,80 170.9,82.2 168.2,84.4 165.5,86.5 162.7,88.7 159.3,91.4 155.7,94.1 152.1,96.8 149.1,99 146.4,101 143.6,102.8 140.3,105 135.9,107.7 132.7,109.5 130,111 125.3,113.2 121.8,114.6 118.2,115.9 113.6,117.3 108.2,118.4 105.5,118.8 100,119.3 94.5,119.4 89.1,119 86.1,118.6 80.9,117.8 75.5,116.5 72.7,115.7 67.3,113.9 64.5,112.9 59.1,110.7 56.4,109.5 52.5,107.7 48.2,105.6 45.5,104.2 42,102.3 40,101.2" fill="none" stroke="#2a3bd1" stroke-width="1.6" stroke-linejoin="round"/>
<polyline points="280.4,315 279.5,312.3 277.8,306.8 277.1,304.1 275.9,298.6 274.9,293.2 274.5,290.5 273.9,285 273.6,279.5 273.6,274.1 273.9,268.6 274.5,263.2 275,260.5 276,255 277.3,250 278.2,246.8 279.9,241.4 280.9,238.6 282.7,233.9 284.2,230.5 285.5,227.6 287.9,222.3 289.3,219.5 290.9,216.3 293.5,211.4 295,208.6 296.5,205.9 299.1,201.3 301.1,197.7 302.7,195 304.5,191.8 307.3,187.2 309.1,184.1 310.7,181.4 312.7,177.8 315.4,173.2 317,170.5 318.5,167.7 320.9,163.5 323.1,159.5 324.6,156.8 326.4,153.5 328.9,148.6 330.3,145.9 331.8,142.9 334.4,137.7 335.6,135 337.3,131.4 339.3,126.8 340,125.2" fill="none" stroke="#2a3bd1" stroke-width="1.6" stroke-linejoin="round"/>
<polyline points="229.8,15 225.5,16.9 222.7,18.1 217.7,20.5 214.5,22 211.8,23.3 206.7,25.9 203.6,27.5 200.9,28.9 196.4,31.4 192.7,33.4 190,34.9 186.7,36.8 181.9,39.5 179.1,41.2 176.4,42.8 172.5,45 168.2,47.5 165.5,49.1 162.7,50.7 158.5,53.2 154.5,55.4 151.8,57 148.8,58.6 143.8,61.4 140.9,62.9 138.2,64.3 133.2,66.8 130,68.4 127.3,69.6 121.8,72 119.1,73.1 113.8,75 110.9,76 105.5,77.6 102.7,78.3 97.3,79.5 91.8,80.5 89.1,80.8 83.6,81.3 78.2,81.4 72.7,81.3 67.3,80.9 64,80.5 59.1,79.7 53.6,78.5 50.4,77.7 45.5,76.4 41.2,75 40,74.6" fill="none" stroke="#2a3bd1" stroke-width="1.6" stroke-linejoin="round"/>
<polyline points="340,18.6 339.2,17.7 337.3,15.8 336.4,15" fill="none" stroke="#2a3bd1" stroke-width="1.6" stroke-linejoin="round"/>
<polyline points="203.9,315 200.9,312.5 198.2,310.3 195.5,308 192.7,305.8 190,303.6 187.2,301.4 183.8,298.6 180.4,295.9 177,293.2 173.6,290.5 170.9,288.3 168.2,286.2 165.5,284 162.7,281.9 159.8,279.5 156.4,276.8 153,274.1 149.7,271.4 146.4,268.6 143.6,266.4 140.9,264.1 138.2,261.8 135.5,259.4 132.7,257 130,254.6 127.3,252.1 124.5,249.5 121.6,246.8 118.7,244.1 115.9,241.4 113.2,238.6 110.6,235.9 107.9,233.2 105.4,230.5 102.7,227.6 100,224.6 97.3,221.5 94.5,218.3 91.8,215.2 89.1,211.9 86.4,208.6 84.1,205.9 81.9,203.2 79.7,200.5 77.5,197.7 75.3,195 72.7,191.8 70,188.3 67.3,184.9 64.5,181.5 62.3,178.6 60.1,175.9 58,173.2 55.8,170.5 53.6,167.7 50.9,164.4 48.2,161.1 45.5,157.7 42.7,154.4 40.2,151.4 40,151.1" fill="none" stroke="#e8553a" stroke-width="1.6" stroke-linejoin="round"/>
<polyline points="154.6,315 151.8,313.3 149.1,311.7 145.5,309.5 141.1,306.8 138.2,305 135.5,303.2 132.6,301.4 128.5,298.6 124.5,296 121.8,294 119.1,292.1 116.4,290.1 113.2,287.7 109.7,285 106.3,282.3 103,279.5 100,277 97.3,274.5 94.5,272 91.8,269.5 89.1,266.8 86.4,264 83.6,261.2 80.9,258.2 78.2,255.2 75.7,252.3 73.4,249.5 71.2,246.8 69,244.1 66.9,241.4 64.5,238.2 61.8,234.4 59.1,230.5 57.2,227.7 55.3,225 53.5,222.3 50.9,218.2 48.3,214.1 46.6,211.4 45,208.6 42.7,205 40,200.5 40,200.4" fill="none" stroke="#e8553a" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="169.7" cy="185.3" r="5" fill="#e8553a" stroke="#e8553a" stroke-width="2"/>
<circle cx="250.8" cy="104.2" r="5" fill="#15803d" stroke="#15803d" stroke-width="2"/>
<text x="360" y="60" font-size="14" fill="#1b2160" text-anchor="start" font-weight="bold">f = x³ + y³ − 3xy</text>
<text x="360" y="100" font-size="13" fill="#15803d" text-anchor="start" font-weight="bold">● (1, 1): minimum, f = −1</text>
<text x="374" y="118" font-size="13" fill="#15803d" text-anchor="start">rings close in around it</text>
<text x="360" y="152" font-size="13" fill="#e8553a" text-anchor="start" font-weight="bold">● (0, 0): saddle, f = 0</text>
<text x="374" y="170" font-size="13" fill="#e8553a" text-anchor="start">the level f = 0 crosses</text>
<text x="374" y="188" font-size="13" fill="#e8553a" text-anchor="start">itself there</text>
<text x="360" y="230" font-size="13" fill="#15803d" text-anchor="start">green: f &lt; 0 levels</text>
<text x="360" y="248" font-size="13" fill="#1b2160" text-anchor="start">black: f = 0</text>
<text x="360" y="266" font-size="13" fill="#2a3bd1" text-anchor="start">blue: f &gt; 0, coral: f &lt; −1</text>
</g>
</svg>
```

### Worked example: when D = 0

$f = x^4 + y^4$ and $g = x^4 - y^4$ both have $D = 0$ at the origin. $f \ge 0 = f(0, 0)$, a minimum; $g$ is positive along the $x$-axis and negative along the $y$-axis, a saddle. When $D = 0$, look at $f$ itself along lines and curves through the point.

### Global extrema on a closed bounded region

A continuous function on a closed, bounded region has a global max and min. Find the interior critical points, then find the extremes **on the boundary** (usually a one-variable problem after parametrising it, or a Lagrange problem), and compare all the values.

**Example (JAM style).** Extremes of $f(x, y) = x^2 + 2y^2 - x$ on the disc $x^2 + y^2 \le 1$.

1. Interior: $f_x = 2x - 1 = 0$, $f_y = 4y = 0$, so $\left(\tfrac12, 0\right)$ with $f = -\tfrac14$.
2. Boundary: put $y^2 = 1 - x^2$, so $f = 2 - x - x^2$ for $-1 \le x \le 1$. Its derivative $-1 - 2x$ vanishes at $x = -\frac12$, where $f = \frac94$. At the ends: $f(1) = 0$, $f(-1) = 2$.
3. Compare $-\frac14, \frac94, 0, 2$. **Max 9/4 at (−1/2, ±√3/2); min −1/4 at (1/2, 0).**

## Lagrange multipliers: optimising on a constraint

Many problems ask for the extremes of $f(x, y)$ only among points with $g(x, y) = c$. Picture the level curves $f = \text{const}$ sliding across the constraint curve.

```figure Maximising x + 2y on the circle x² + y² = 5. The level lines of f slide across the circle; the extreme values are where a level line just touches it. There the gradient of f and the normal to the circle point the same way, which is the Lagrange condition ∇f = λ∇g.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A circle of radius root 5 crossed by parallel lines x plus 2 y equals c. The lines for c equals 5 and minus 5 are tangent at 1 2 and minus 1 minus 2, where the gradient of f is parallel to the gradient of the constraint">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="30" y1="150" x2="370" y2="150" stroke="#64748b" stroke-width="1.3"/>
<line x1="200" y1="10" x2="200" y2="290" stroke="#64748b" stroke-width="1.3"/>
<text x="368" y="144" font-size="13" fill="#64748b" text-anchor="end" font-style="italic">x</text>
<text x="206" y="22" font-size="13" fill="#64748b" text-anchor="start" font-style="italic">y</text>
<polyline points="30,191 64,207 98,222.9 132,238.8 166,254.8 200,270.7 234,286.6" fill="none" stroke="#e8553a" stroke-width="2.2" stroke-linejoin="round"/>
<polyline points="30,130.7 64,146.6 98,162.6 132,178.5 166,194.4 200,210.3 234,226.3 268,242.2 302,258.1 336,274.1 370,290" fill="none" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4" stroke-linejoin="round"/>
<polyline points="30,70.3 64,86.3 98,102.2 132,118.1 166,134.1 200,150 234,165.9 268,181.9 302,197.8 336,213.7 370,229.7" fill="none" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4" stroke-linejoin="round"/>
<polyline points="30,10 64,25.9 98,41.9 132,57.8 166,73.7 200,89.7 234,105.6 268,121.5 302,137.4 336,153.4 370,169.3" fill="none" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4" stroke-linejoin="round"/>
<polyline points="166,13.4 200,29.3 234,45.2 268,61.2 302,77.1 336,93 370,109" fill="none" stroke="#e8553a" stroke-width="2.2" stroke-linejoin="round"/>
<polyline points="315.2,150 315.1,146.6 315,143.2 314.7,139.8 314.3,136.5 313.8,133.1 313.2,129.8 312.4,126.5 311.6,123.2 310.6,119.9 309.6,116.6 308.4,113.4 307.1,110.3 305.7,107.1 304.2,104 302.6,101 300.9,98 299.2,95 297.3,92.2 295.3,89.3 293.2,86.5 291,83.8 288.8,81.2 286.4,78.6 284,76.1 281.5,73.7 278.9,71.3 276.2,69 273.4,66.8 270.6,64.7 267.7,62.7 264.7,60.7 261.7,58.9 258.6,57.1 255.5,55.4 252.3,53.8 249,52.3 245.7,50.9 242.4,49.6 239,48.4 235.6,47.3 232.1,46.3 228.6,45.4 225.1,44.7 221.6,44 218,43.4 214.4,42.9 210.8,42.5 207.2,42.3 203.6,42.1 200,42.1 196.4,42.1 192.8,42.3 189.2,42.5 185.6,42.9 182,43.4 178.4,44 174.9,44.7 171.4,45.4 167.9,46.3 164.4,47.3 161,48.4 157.6,49.6 154.3,50.9 151,52.3 147.7,53.8 144.5,55.4 141.4,57.1 138.3,58.9 135.3,60.7 132.3,62.7 129.4,64.7 126.6,66.8 123.8,69 121.1,71.3 118.5,73.7 116,76.1 113.6,78.6 111.2,81.2 109,83.8 106.8,86.5 104.7,89.3 102.7,92.2 100.8,95 99.1,98 97.4,101 95.8,104 94.3,107.1 92.9,110.3 91.6,113.4 90.4,116.6 89.4,119.9 88.4,123.2 87.6,126.5 86.8,129.8 86.2,133.1 85.7,136.5 85.3,139.8 85,143.2 84.9,146.6 84.8,150 84.9,153.4 85,156.8 85.3,160.2 85.7,163.5 86.2,166.9 86.8,170.2 87.6,173.5 88.4,176.8 89.4,180.1 90.4,183.4 91.6,186.6 92.9,189.7 94.3,192.9 95.8,196 97.4,199 99.1,202 100.8,205 102.7,207.8 104.7,210.7 106.8,213.5 109,216.2 111.2,218.8 113.6,221.4 116,223.9 118.5,226.3 121.1,228.7 123.8,231 126.6,233.2 129.4,235.3 132.3,237.3 135.3,239.3 138.3,241.1 141.4,242.9 144.5,244.6 147.7,246.2 151,247.7 154.3,249.1 157.6,250.4 161,251.6 164.4,252.7 167.9,253.7 171.4,254.6 174.9,255.3 178.4,256 182,256.6 185.6,257.1 189.2,257.5 192.8,257.7 196.4,257.9 200,257.9 203.6,257.9 207.2,257.7 210.8,257.5 214.4,257.1 218,256.6 221.6,256 225.1,255.3 228.6,254.6 232.1,253.7 235.6,252.7 239,251.6 242.4,250.4 245.7,249.1 249,247.7 252.3,246.2 255.5,244.6 258.6,242.9 261.7,241.1 264.7,239.3 267.7,237.3 270.6,235.3 273.4,233.2 276.2,231 278.9,228.7 281.5,226.3 284,223.9 286.4,221.4 288.8,218.8 291,216.2 293.2,213.5 295.3,210.7 297.3,207.8 299.2,205 300.9,202 302.6,199 304.2,196 305.7,192.9 307.1,189.7 308.4,186.6 309.6,183.4 310.6,180.1 311.6,176.8 312.4,173.5 313.2,170.2 313.8,166.9 314.3,163.5 314.7,160.2 315,156.8 315.1,153.4 315.2,150" fill="none" stroke="#2a3bd1" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="251.5" cy="53.4" r="4.5" fill="#1b2160" stroke="#1b2160" stroke-width="2"/>
<circle cx="148.5" cy="246.6" r="4.5" fill="#1b2160" stroke="#1b2160" stroke-width="2"/>
<line x1="251.5" y1="53.4" x2="270.5" y2="17.9" stroke="#15803d" stroke-width="2.5"/>
<polygon points="274.7,10 274.4,20.1 266.5,15.8" fill="#15803d"/>
<text x="259.2" y="31.7" font-size="13" fill="#1b2160" text-anchor="start"></text>
<text x="281.5" y="45.4" font-size="13" fill="#1b2160" text-anchor="start" font-weight="bold">(1, 2): max 5</text>
<text x="138.5" y="268.6" font-size="13" fill="#1b2160" text-anchor="end" font-weight="bold">(−1, −2): min −5</text>
<text x="280.7" y="22" font-size="13" fill="#15803d" text-anchor="start" font-weight="bold">∇f ∥ ∇g</text>
<text x="470" y="40" font-size="13" fill="#2a3bd1" text-anchor="middle" font-weight="bold">blue: the circle x² + y² = 5</text>
<text x="470" y="70" font-size="13" fill="#64748b" text-anchor="middle">lines x + 2y = c</text>
<text x="470" y="88" font-size="13" fill="#64748b" text-anchor="middle">slide across the circle</text>
<text x="470" y="130" font-size="13" fill="#e8553a" text-anchor="middle">the last lines that still</text>
<text x="470" y="148" font-size="13" fill="#e8553a" text-anchor="middle">touch it are tangent:</text>
<text x="470" y="166" font-size="13" fill="#e8553a" text-anchor="middle" font-weight="bold">c = 5 and c = −5</text>
<text x="470" y="210" font-size="13" fill="#1b2160" text-anchor="middle">at a tangent point the</text>
<text x="470" y="228" font-size="13" fill="#1b2160" text-anchor="middle">normals ∇f and ∇g</text>
<text x="470" y="246" font-size="13" fill="#1b2160" text-anchor="middle">are parallel</text>
</g>
</svg>
```

Where $f$ is largest on the curve, the level curve of $f$ through that point must just touch the constraint, not cross it (if it crossed, you could move along the constraint into higher values). Touching curves share a tangent, so their normals $\nabla f$ and $\nabla g$ are parallel:

$$\nabla f = \lambda\,\nabla g, \qquad g(x, y) = c.$$

The number $\lambda$ is the **Lagrange multiplier**. In three variables you get four equations in $x, y, z, \lambda$; with two constraints $g = c_1$, $h = c_2$ the condition is $\nabla f = \lambda\nabla g + \mu\nabla h$.

*Why, more carefully.* Suppose $\nabla g \ne 0$ at the optimum $P$. Then near $P$ the curve $g = c$ is a smooth path $\mathbf r(t)$ with $\mathbf r(0) = P$ and $\mathbf r'(0) \ne 0$ (the implicit function theorem). $f(\mathbf r(t))$ has an extremum at $t = 0$, so its derivative $\nabla f \cdot \mathbf r'(0)$ is 0. Also $g(\mathbf r(t)) = c$ for all $t$, so $\nabla g \cdot \mathbf r'(0) = 0$. In the plane, $\nabla f$ and the non-zero $\nabla g$ are both perpendicular to the same non-zero vector, so $\nabla f = \lambda\nabla g$. ∎

Lagrange gives **candidates**. If the constraint set is closed and bounded (a circle, an ellipse, a sphere), the extreme value theorem says the max and min exist, so just evaluate $f$ at every candidate and compare.

### Worked examples

**1. A line on a circle.** Extremes of $f = x + 2y$ on $x^2 + y^2 = 5$.

$\nabla f = (1, 2)$, $\nabla g = (2x, 2y)$. So $1 = 2\lambda x$ and $2 = 2\lambda y$, giving $y = 2x$. Then $5x^2 = 5$, $x = \pm1$. **Max 5 at (1, 2), min −5 at (−1, −2).** (Cauchy–Schwarz agrees: $|x + 2y| \le \sqrt{1 + 4}\sqrt{x^2 + y^2} = 5$.)

**2. Nearest point of a plane (GATE).** The point of $x + 2y + 2z = 9$ nearest the origin.

Minimise $x^2 + y^2 + z^2$: $(2x, 2y, 2z) = \lambda(1, 2, 2)$, so $(x, y, z) = \frac\lambda2(1, 2, 2)$. Substituting, $\frac\lambda2 \cdot 9 = 9$, so $\lambda = 2$. **The point is (1, 2, 2), at distance 3**, which matches the formula $\frac{|9|}{\sqrt{1 + 4 + 4}} = 3$.

**3. A closed box (JEE, ISI).** Among boxes with surface area 24, which has the largest volume?

Maximise $xyz$ with $2(xy + yz + zx) = 24$. The conditions are $yz = 2\lambda(y + z)$, $xz = 2\lambda(x + z)$, $xy = 2\lambda(x + y)$. Here $\lambda \ne 0$, since otherwise $yz = 0$. Multiply the three equations by $x$, $y$, $z$ respectively: each left side becomes $xyz$, so $x(y + z) = y(x + z) = z(x + y)$, which gives $xz = yz$ and $xy = xz$, so $x = y = z$ (all positive). Then $6x^2 = 24$, **x = y = z = 2, volume 8: a cube.** The same answer comes from AM–GM: $(xy)(yz)(zx) \le \left(\frac{xy + yz + zx}{3}\right)^3 = 64$, so $xyz \le 8$.

**4. A product on a circle.** Extremes of $xy$ on $x^2 + y^2 = 1$: $(y, x) = \lambda(2x, 2y)$ gives $y^2 = x^2$, so the candidates are $\left(\pm\frac1{\sqrt2}, \pm\frac1{\sqrt2}\right)$. **Max 1/2, min −1/2.**

## Shortcuts and traps

- **Endpoints and corners count.** On a closed interval or region, the global answer is often on the boundary (example 1 above). Never skip it.
- **$f'' = 0$ does not mean "no extremum".** $x^4$ has a minimum at 0. Use the higher-order test or look at the sign of $f'$.
- **Critical points include points where $f'$ does not exist**: $|x - 2|$ has its minimum at 2 where there is no derivative.
- **One critical point is not enough in two variables.** In one variable, a continuous function on an interval with a single local minimum and no other critical point has its global minimum there. In two variables this fails: $f(x, y) = x^2 + y^2(1 - x)^3$ has only one critical point, $(0, 0)$, a local minimum, yet $f(4, y) = 16 - 27y^2 \to -\infty$.
- **Lagrange needs $\nabla g \ne 0$.** Minimise $x$ on the curve $y^2 = x^3$: the curve forces $x \ge 0$, so the minimum is at the origin, but there $\nabla g = (-3x^2, 2y) = (0, 0)$ and $\nabla f = (1, 0) = \lambda\nabla g$ has no solution. Check points where $\nabla g = 0$ separately.
- **Unbounded domains**: check the behaviour as $|x| \to \infty$ before calling a local extremum global.
- **AM–GM is a shortcut for products with a fixed sum**: $x + y + z = 12$ with positive terms forces $xyz \le 4^3 = 64$, equality at $x = y = z = 4$.
- **Minimise the square of a distance**, never the distance itself: same minimiser, no square roots.
- **$\sin x + \cos x$ and $a\sin x + b\cos x$** have maximum $\sqrt{a^2 + b^2}$; no calculus needed.

## Test yourself

<details><summary>1. Find the maximum value of x times e to the power minus x for x at least 0.</summary>

$f'(x) = (1 - x)e^{-x}$, positive before 1 and negative after. **Max $f(1) = \frac1e$.**
</details>

<details><summary>2. Classify the critical points of f(x, y) = x⁴ + y⁴ − 4xy + 1.</summary>

$f_x = 4x^3 - 4y = 0$, $f_y = 4y^3 - 4x = 0$ give $y = x^3$, $x = x^9$, so $(0,0)$, $(1,1)$, $(-1,-1)$. The Hessian is $\begin{pmatrix} 12x^2 & -4 \\ -4 & 12y^2 \end{pmatrix}$. At the origin $D = -16$: **saddle**. At $(\pm1, \pm1)$: $D = 144 - 16 = 128 > 0$, $A = 12 > 0$: **minima, with f = −1**.
</details>

<details><summary>3. What is the minimum of x² + y² + z² subject to x + y + z = 3?</summary>

Lagrange gives $x = y = z$, so $(1, 1, 1)$ and the minimum is **3**. (Also: by Cauchy–Schwarz, $(x + y + z)^2 \le 3(x^2 + y^2 + z^2)$.)
</details>

<details><summary>4. A rectangle is inscribed in the ellipse x²/a² + y²/b² = 1 with sides parallel to the axes. What is its largest possible area?</summary>

With corner $(a\cos t, b\sin t)$, $0 < t < \frac\pi2$, the area is $4ab\sin t\cos t = 2ab\sin 2t$. **Max 2ab, at t = π/4.**
</details>

<details><summary>5. Does f(x) = x³ − 3x² + 3x have a local extremum?</summary>

$f'(x) = 3(x - 1)^2 \ge 0$, so $f$ is increasing everywhere. **No extremum.** At $x = 1$: $f' = f'' = 0$ and $f''' = 6 \ne 0$, an odd order, so it is a point of inflection.
</details>

<details><summary>6. Find the maximum of f(x, y) = xy on the triangle x at least 0, y at least 0, x + y at most 4.</summary>

The only interior critical point is $(0, 0)$, which is on the boundary anyway. On $x = 0$ or $y = 0$, $f = 0$. On $x + y = 4$, $f = x(4 - x)$, maximised at $x = 2$. **Max 4 at (2, 2).**
</details>

<details><summary>7. For which k does f(x, y) = x² + kxy + y² have a strict local minimum at the origin?</summary>

$A = 2$, $B = k$, $C = 2$, so $D = 4 - k^2$. $D > 0$ gives a strict minimum: **|k| < 2**. (At $|k| = 2$, $f = (x \pm y)^2 \ge 0$ is still a minimum, though not a strict one; for $|k| > 2$ it is a saddle.)
</details>
