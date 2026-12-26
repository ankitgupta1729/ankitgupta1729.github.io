---
slug: equations-inequalities-functions
title: Equations, inequalities and functions for CAT
subject: Quantitative aptitude
unit: Algebra, geometry, numbers
exams: cat
level: Beginner to exam level
summary: Read modulus as distance, quadratics through the sum and product of roots, inequalities with a sign chart and functions as machines you can shift and flip, so CAT's algebra questions become pictures you can count from.
refs:
  - NCERT Mathematics, Class 10, Quadratic Equations | https://ncert.nic.in/textbook.php
  - NCERT Mathematics, Class 11, Linear Inequalities; Relations and Functions | https://ncert.nic.in/textbook.php
  - OpenStax: College Algebra 2e | https://openstax.org/details/books/college-algebra-2e
  - Wikipedia: Vieta's formulas | https://en.wikipedia.org/wiki/Vieta%27s_formulas
---

## A strange equation

Solve $|x - 3| + |x + 2| = 5$.

If you split into cases you will get there, slowly. Try a picture instead. $|x - 3|$ is the **distance** from $x$ to 3 on the number line, and $|x + 2| = |x - (-2)|$ is the distance from $x$ to $-2$. The two fixed points are 5 apart. So the equation asks: where on the line is the total distance to $-2$ and to 3 exactly 5?

Anywhere **between** them. Stand at 0: you are 2 from one end and 3 from the other. Stand at 1: 3 and 2. Every point from $-2$ to $3$ works, and nothing outside does, because outside you walk past one end and add extra. The equation has infinitely many solutions: $-2 \le x \le 3$.

```figure The total distance from x to −2 and to 3. It is flat at 5 between the two points and rises with slope 2 outside them, so it is at most 9 exactly when −4 ≤ x ≤ 5.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graph of the sum of distances from 3 and from minus 2: a V shape with a flat floor at height 5 between minus 2 and 3, crossing the line at height 9 at minus 4 and 5">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<line x1="60" y1="255" x2="515" y2="255" stroke="#d6daf0"/><text x="52" y="259" text-anchor="end" fill="#64748b">0</text>
<line x1="60" y1="210" x2="515" y2="210" stroke="#d6daf0"/><text x="52" y="214" text-anchor="end" fill="#64748b">3</text>
<line x1="60" y1="165" x2="515" y2="165" stroke="#d6daf0"/><text x="52" y="169" text-anchor="end" fill="#64748b">6</text>
<line x1="60" y1="120" x2="515" y2="120" stroke="#d6daf0"/><text x="52" y="124" text-anchor="end" fill="#64748b">9</text>
<line x1="60" y1="75" x2="515" y2="75" stroke="#d6daf0"/><text x="52" y="79" text-anchor="end" fill="#64748b">12</text>
<text x="60" y="275" fill="#64748b">-6</text>
<text x="130" y="275" fill="#64748b">-4</text>
<text x="200" y="275" fill="#64748b">-2</text>
<text x="270" y="275" fill="#64748b">0</text>
<text x="340" y="275" fill="#64748b">2</text>
<text x="410" y="275" fill="#64748b">4</text>
<text x="480" y="275" fill="#64748b">6</text>
<rect x="130" y="120" width="315" height="135" fill="#15803d" opacity="0.10"/>
<polyline points="77.5,75.0 81.0,78.0 84.5,81.0 88.0,84.0 91.5,87.0 95.0,90.0 98.5,93.0 102.0,96.0 105.5,99.0 109.0,102.0 112.5,105.0 116.0,108.0 119.5,111.0 123.0,114.0 126.5,117.0 130.0,120.0 133.5,123.0 137.0,126.0 140.5,129.0 144.0,132.0 147.5,135.0 151.0,138.0 154.5,141.0 158.0,144.0 161.5,147.0 165.0,150.0 168.5,153.0 172.0,156.0 175.5,159.0 179.0,162.0 182.5,165.0 186.0,168.0 189.5,171.0 193.0,174.0 196.5,177.0 200.0,180.0 203.5,180.0 207.0,180.0 210.5,180.0 214.0,180.0 217.5,180.0 221.0,180.0 224.5,180.0 228.0,180.0 231.5,180.0 235.0,180.0 238.5,180.0 242.0,180.0 245.5,180.0 249.0,180.0 252.5,180.0 256.0,180.0 259.5,180.0 263.0,180.0 266.5,180.0 270.0,180.0 273.5,180.0 277.0,180.0 280.5,180.0 284.0,180.0 287.5,180.0 291.0,180.0 294.5,180.0 298.0,180.0 301.5,180.0 305.0,180.0 308.5,180.0 312.0,180.0 315.5,180.0 319.0,180.0 322.5,180.0 326.0,180.0 329.5,180.0 333.0,180.0 336.5,180.0 340.0,180.0 343.5,180.0 347.0,180.0 350.5,180.0 354.0,180.0 357.5,180.0 361.0,180.0 364.5,180.0 368.0,180.0 371.5,180.0 375.0,180.0 378.5,177.0 382.0,174.0 385.5,171.0 389.0,168.0 392.5,165.0 396.0,162.0 399.5,159.0 403.0,156.0 406.5,153.0 410.0,150.0 413.5,147.0 417.0,144.0 420.5,141.0 424.0,138.0 427.5,135.0 431.0,132.0 434.5,129.0 438.0,126.0 441.5,123.0 445.0,120.0 448.5,117.0 452.0,114.0 455.5,111.0 459.0,108.0 462.5,105.0 466.0,102.0 469.5,99.0 473.0,96.0 476.5,93.0 480.0,90.0 483.5,87.0 487.0,84.0 490.5,81.0 494.0,78.0 497.5,75.0" fill="none" stroke="#2a3bd1" stroke-width="3"/>
<line x1="60" y1="120" x2="515" y2="120" stroke="#e8553a" stroke-width="2" stroke-dasharray="6 4"/>
<text x="512" y="114" text-anchor="end" fill="#e8553a">height 9</text>
<circle cx="130" cy="120" r="5" fill="#e8553a"/><line x1="130" y1="120" x2="130" y2="255" stroke="#e8553a" stroke-dasharray="3 3"/>
<circle cx="445" cy="120" r="5" fill="#e8553a"/><line x1="445" y1="120" x2="445" y2="255" stroke="#e8553a" stroke-dasharray="3 3"/>
<text x="287.5" y="200" fill="#2a3bd1">flat at 5 from −2 to 3</text>
<text x="287.5" y="86" fill="#15803d">sum of distances ≤ 9 for −4 ≤ x ≤ 5</text>
<text x="290" y="292">x</text>
</g></svg>
```

The same picture answers the harder question "for how many integers is $|x - 3| + |x + 2| \le 9$?" The sum rises by 2 for each step outside the interval, so it reaches 9 two steps beyond each end: at $-4$ and at $5$. That gives the 10 integers from $-4$ to $5$.

This lesson is about seeing algebra that way: modulus as distance, quadratics through their roots, inequalities as signs, functions as graphs you can slide around.

## Linear equations and word problems

A **linear** equation has its unknowns only to the first power. One equation pins down one unknown; for two unknowns you need two independent equations. Two linear equations $a_1x + b_1y = c_1$ and $a_2x + b_2y = c_2$ have

- exactly one solution if $\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$ (the lines cross);
- no solution if $\frac{a_1}{a_2} = \frac{b_1}{b_2} \neq \frac{c_1}{c_2}$ (parallel lines);
- infinitely many if all three ratios are equal (the same line).

For the matrix view, see [Systems of equations and determinants](/lessons/systems-of-equations-and-determinants).

In word problems, the work is choosing the unknown. Name the quantity the question asks for, or the one that makes the other quantities easy to write. For a two-digit number with digits $a$ and $b$, write it as $10a + b$; reversing gives $10b + a$, and their sum is always $11(a + b)$, their difference $9(a - b)$.

**Integer solutions.** CAT often adds "where $x$ and $y$ are positive integers". For $3x + 5y = 47$, find one solution ($x = 4$, $y = 7$), then step: $x$ changes by 5 while $y$ changes by 3 in the opposite direction. Positive solutions are $(4, 7), (9, 4), (14, 1)$: three of them.

## Quadratic equations

A quadratic $ax^2 + bx + c = 0$ (with $a \neq 0$) has roots

$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}.$$

The quantity $D = b^2 - 4ac$, the **discriminant**, tells you what kind of roots to expect before you find them:

| $D$ | Roots |
|---|---|
| $D > 0$ | two different real roots (rational if $D$ is a perfect square and $a, b, c$ are integers) |
| $D = 0$ | one repeated real root, $-\frac{b}{2a}$ |
| $D < 0$ | no real roots; the graph never touches the $x$-axis |

### Sum and product of roots

If the roots are $\alpha$ and $\beta$, then $ax^2 + bx + c = a(x - \alpha)(x - \beta)$. Expanding and matching terms:

$$\alpha + \beta = -\frac{b}{a}, \qquad \alpha\beta = \frac{c}{a}.$$

These are **Vieta's formulas**, and they let you answer questions about roots without finding them. Anything symmetric in $\alpha$ and $\beta$ can be built from the sum and product:

$$\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta, \qquad \frac{1}{\alpha} + \frac{1}{\beta} = \frac{\alpha + \beta}{\alpha\beta}, \qquad (\alpha - \beta)^2 = (\alpha + \beta)^2 - 4\alpha\beta.$$

Going the other way, the quadratic with roots $p$ and $q$ is $x^2 - (p + q)x + pq = 0$.

### Sign of a quadratic

For $a > 0$ the graph is a U. It is negative only **between** its two real roots and positive outside them. So $x^2 - 8x + 12 \le 0$, which factors as $(x - 2)(x - 6) \le 0$, holds exactly for $2 \le x \le 6$. If $D < 0$ and $a > 0$, the quadratic is positive for every $x$.

## Inequalities

Inequalities follow the same rules as equations with one exception that causes most errors:

> Multiplying or dividing by a negative number flips the inequality sign.

So never multiply both sides by an expression whose sign you don't know, such as $x - 4$. Move everything to one side and study the **sign** instead.

### The sign chart (wavy curve)

To solve $\frac{(x + 2)(x - 1)}{x - 4} \le 0$:

1. Mark the **critical points** where a factor is zero: $-2, 1, 4$.
2. To the right of the largest one, every factor is positive, so the expression is $+$.
3. Move left. Each time you cross a point from a factor with odd power, the sign flips. (A squared factor does not flip it.)
4. Pick the intervals with the sign you want. Include a point where the numerator is zero if the inequality allows equality; **never** include a zero of the denominator.

```figure The sign chart for (x + 2)(x − 1)/(x − 4). Start positive on the right and flip at each critical point. The expression is ≤ 0 on the green parts: up to −2 (included) and from 1 (included) to 4 (excluded).
<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Number line with critical points minus 2, 1 and 4; a snake curve above the line right of 4, below between 1 and 4, above between minus 2 and 1, below left of minus 2">
<rect width="560" height="220" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<line x1="30" y1="120" x2="530" y2="120" stroke="#1b2160" stroke-width="2"/>
<rect x="30" y="115" width="120" height="10" fill="#15803d" opacity="0.5"/>
<rect x="290" y="115" width="140" height="10" fill="#15803d" opacity="0.5"/>
<path d="M520 60 Q475.0 60 430 120 Q360.0 190 290 120 Q220.0 50 150 120 Q95.0 180 40 180" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<circle cx="150" cy="120" r="6" fill="#1b2160" stroke="#1b2160" stroke-width="2"/>
<text x="150" y="150">-2</text>
<circle cx="290" cy="120" r="6" fill="#1b2160" stroke="#1b2160" stroke-width="2"/>
<text x="290" y="150">1</text>
<circle cx="430" cy="120" r="6" fill="#f7f8fe" stroke="#1b2160" stroke-width="2"/>
<text x="430" y="150">4</text>
<text x="70" y="158" font-size="22" fill="#e8553a">−</text>
<text x="220.0" y="80" font-size="22" fill="#2a3bd1">+</text>
<text x="360.0" y="180" font-size="22" fill="#e8553a">−</text>
<text x="500" y="95" font-size="22" fill="#2a3bd1">+</text>
<text x="280" y="22" font-size="14">sign of (x + 2)(x − 1) / (x − 4), starting + on the far right</text>
<text x="280" y="212" fill="#15803d">≤ 0 (green): x ≤ −2, or 1 ≤ x &lt; 4; the 4 is open because the denominator is 0 there</text>
</g></svg>
```

### Modulus inequalities

Read $|x - a|$ as "distance from $a$":

- $|x - a| < r$ means $a - r < x < a + r$ (within $r$ of $a$);
- $|x - a| > r$ means $x < a - r$ or $x > a + r$ (further than $r$ from $a$).

So $|2x - 5| < 3$ becomes $-3 < 2x - 5 < 3$, that is $1 < x < 4$.

### AM–GM: the cheapest maximum and minimum

For non-negative numbers, the arithmetic mean is at least the geometric mean, with equality only when the numbers are equal:

$$\frac{a + b}{2} \ge \sqrt{ab}.$$

Two consequences used constantly: with a **fixed sum**, the product is largest when the numbers are equal (if $a + b = 10$, then $ab \le 25$); with a **fixed product**, the sum is smallest when they are equal (for $x > 0$, $x + \frac{16}{x} \ge 2\sqrt{16} = 8$, at $x = 4$).

## Functions

A **function** $f$ is a rule that gives exactly one output for each allowed input. The allowed inputs form the **domain**; the outputs that actually occur form the **range**. Domain questions are about what breaks a formula: a zero denominator, the square root of a negative number, the log of a non-positive number.

**Composition** means feeding one function into another: $(f \circ g)(x) = f(g(x))$. Order matters. With $f(x) = 3x - 2$ and $g(x) = x^2$, $f(g(2)) = 10$ but $g(f(2)) = 16$.

The **inverse** $f^{-1}$ undoes $f$. To find it, write $y = f(x)$ and solve for $x$. Only one-to-one functions have inverses; $x^2$ on all real numbers does not, because 2 and $-2$ give the same output.

**Even and odd.** $f$ is even if $f(-x) = f(x)$ (graph symmetric about the $y$-axis, like $x^2$ or $|x|$) and odd if $f(-x) = -f(x)$ (symmetric about the origin, like $x^3$ or $x^3 + x$).

### Moving graphs

CAT loves asking which graph matches a formula. Learn four moves, all starting from a graph of $y = f(x)$:

| Formula | What happens to the graph |
|---|---|
| $y = f(x - h)$ | shifts **right** by $h$ (inside the bracket, the sign feels backwards) |
| $y = f(x) + k$ | shifts **up** by $k$ |
| $y = -f(x)$ | flips upside down about the $x$-axis |
| $y = f(-x)$ | flips left to right about the $y$-axis |

```figure Starting from y = |x| (dashed), replacing x by x − 2 moves the V right by 2, and subtracting 1 outside moves it down by 1. The new vertex is at (2, −1).
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graphs of y equals absolute x, its shift right by 2, and that shift moved down by 1">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<line x1="70" y1="260" x2="510" y2="260" stroke="#d6daf0"/><text x="62" y="264" text-anchor="end" fill="#64748b">-1</text>
<line x1="70" y1="220" x2="510" y2="220" stroke="#d6daf0"/><text x="62" y="224" text-anchor="end" fill="#64748b">0</text>
<line x1="70" y1="180" x2="510" y2="180" stroke="#d6daf0"/><text x="62" y="184" text-anchor="end" fill="#64748b">1</text>
<line x1="70" y1="140" x2="510" y2="140" stroke="#d6daf0"/><text x="62" y="144" text-anchor="end" fill="#64748b">2</text>
<line x1="70" y1="100" x2="510" y2="100" stroke="#d6daf0"/><text x="62" y="104" text-anchor="end" fill="#64748b">3</text>
<line x1="70" y1="60" x2="510" y2="60" stroke="#d6daf0"/><text x="62" y="64" text-anchor="end" fill="#64748b">4</text>
<text x="70" y="280" fill="#64748b">-3</text>
<text x="125" y="280" fill="#64748b">-2</text>
<text x="180" y="280" fill="#64748b">-1</text>
<text x="235" y="280" fill="#64748b">0</text>
<text x="290" y="280" fill="#64748b">1</text>
<text x="345" y="280" fill="#64748b">2</text>
<text x="400" y="280" fill="#64748b">3</text>
<text x="455" y="280" fill="#64748b">4</text>
<text x="510" y="280" fill="#64748b">5</text>
<polyline points="70.0,100.0 75.5,104.0 81.0,108.0 86.5,112.0 92.0,116.0 97.5,120.0 103.0,124.0 108.5,128.0 114.0,132.0 119.5,136.0 125.0,140.0 130.5,144.0 136.0,148.0 141.5,152.0 147.0,156.0 152.5,160.0 158.0,164.0 163.5,168.0 169.0,172.0 174.5,176.0 180.0,180.0 185.5,184.0 191.0,188.0 196.5,192.0 202.0,196.0 207.5,200.0 213.0,204.0 218.5,208.0 224.0,212.0 229.5,216.0 235.0,220.0 240.5,216.0 246.0,212.0 251.5,208.0 257.0,204.0 262.5,200.0 268.0,196.0 273.5,192.0 279.0,188.0 284.5,184.0 290.0,180.0 295.5,176.0 301.0,172.0 306.5,168.0 312.0,164.0 317.5,160.0 323.0,156.0 328.5,152.0 334.0,148.0 339.5,144.0 345.0,140.0 350.5,136.0 356.0,132.0 361.5,128.0 367.0,124.0 372.5,120.0 378.0,116.0 383.5,112.0 389.0,108.0 394.5,104.0 400.0,100.0" fill="none" stroke="#64748b" stroke-width="3" stroke-dasharray="6 5"/>
<polyline points="108.5,48.0 114.0,52.0 119.5,56.0 125.0,60.0 130.5,64.0 136.0,68.0 141.5,72.0 147.0,76.0 152.5,80.0 158.0,84.0 163.5,88.0 169.0,92.0 174.5,96.0 180.0,100.0 185.5,104.0 191.0,108.0 196.5,112.0 202.0,116.0 207.5,120.0 213.0,124.0 218.5,128.0 224.0,132.0 229.5,136.0 235.0,140.0 240.5,144.0 246.0,148.0 251.5,152.0 257.0,156.0 262.5,160.0 268.0,164.0 273.5,168.0 279.0,172.0 284.5,176.0 290.0,180.0 295.5,184.0 301.0,188.0 306.5,192.0 312.0,196.0 317.5,200.0 323.0,204.0 328.5,208.0 334.0,212.0 339.5,216.0 345.0,220.0 350.5,216.0 356.0,212.0 361.5,208.0 367.0,204.0 372.5,200.0 378.0,196.0 383.5,192.0 389.0,188.0 394.5,184.0 400.0,180.0 405.5,176.0 411.0,172.0 416.5,168.0 422.0,164.0 427.5,160.0 433.0,156.0 438.5,152.0 444.0,148.0 449.5,144.0 455.0,140.0 460.5,136.0 466.0,132.0 471.5,128.0 477.0,124.0 482.5,120.0 488.0,116.0 493.5,112.0 499.0,108.0 504.5,104.0 510.0,100.0" fill="none" stroke="#2a3bd1" stroke-width="3" />
<polyline points="70.0,60.0 75.5,64.0 81.0,68.0 86.5,72.0 92.0,76.0 97.5,80.0 103.0,84.0 108.5,88.0 114.0,92.0 119.5,96.0 125.0,100.0 130.5,104.0 136.0,108.0 141.5,112.0 147.0,116.0 152.5,120.0 158.0,124.0 163.5,128.0 169.0,132.0 174.5,136.0 180.0,140.0 185.5,144.0 191.0,148.0 196.5,152.0 202.0,156.0 207.5,160.0 213.0,164.0 218.5,168.0 224.0,172.0 229.5,176.0 235.0,180.0 240.5,184.0 246.0,188.0 251.5,192.0 257.0,196.0 262.5,200.0 268.0,204.0 273.5,208.0 279.0,212.0 284.5,216.0 290.0,220.0 295.5,224.0 301.0,228.0 306.5,232.0 312.0,236.0 317.5,240.0 323.0,244.0 328.5,248.0 334.0,252.0 339.5,256.0 345.0,260.0 350.5,256.0 356.0,252.0 361.5,248.0 367.0,244.0 372.5,240.0 378.0,236.0 383.5,232.0 389.0,228.0 394.5,224.0 400.0,220.0 405.5,216.0 411.0,212.0 416.5,208.0 422.0,204.0 427.5,200.0 433.0,196.0 438.5,192.0 444.0,188.0 449.5,184.0 455.0,180.0 460.5,176.0 466.0,172.0 471.5,168.0 477.0,164.0 482.5,160.0 488.0,156.0 493.5,152.0 499.0,148.0 504.5,144.0 510.0,140.0" fill="none" stroke="#e8553a" stroke-width="3" />
<text x="125" y="176.0" fill="#64748b">y = |x|</text>
<text x="504.5" y="76.0" text-anchor="end" fill="#2a3bd1">y = |x − 2|</text>
<text x="400.0" y="244.0" text-anchor="start" fill="#e8553a">y = |x − 2| − 1</text>
<text x="290" y="26">replace x by x − 2: shift right 2; subtract 1 outside: shift down 1</text>
</g></svg>
```

### max, min and functional equations

$\max(f, g)$ takes the higher of two graphs at each $x$. To minimise $\max(x + 3, 7 - x)$, notice one line rises and the other falls, so the larger of the two is smallest where they **cross**: $x + 3 = 7 - x$ at $x = 2$, giving 5.

A **functional equation** gives a rule the function satisfies instead of a formula. The usual trick is to substitute cleverly chosen values (like $x$ and $\frac{1}{x}$, or $x = 0$, or $y = x$) to get enough equations to solve.

## Worked examples, easy to exam level

**Example 1.** The sum of a two-digit number and the number formed by reversing its digits is 121, and the digits differ by 3. Find the number.

$11(a + b) = 121$ gives $a + b = 11$; with $a - b = \pm 3$ the digits are 7 and 4. **The number is 74 or 47**; both fit, so a careful question will say which digit is larger.

**Example 2.** If $\alpha$ and $\beta$ are the roots of $x^2 - 5x + 3 = 0$, find $\alpha^2 + \beta^2$ and $\frac{1}{\alpha} + \frac{1}{\beta}$.

Sum 5, product 3. $\alpha^2 + \beta^2 = 25 - 6 = $ **19**; $\frac{1}{\alpha} + \frac{1}{\beta} = $ **$\frac{5}{3}$**.

**Example 3.** For how many integers $k$ does $x^2 + kx + 12 = 0$ have two integer roots?

Integer roots $p, q$ must have $pq = 12$ and $p + q = -k$. The factor pairs are $(1, 12), (2, 6), (3, 4)$ and their negatives, giving $k = \mp 13, \mp 8, \mp 7$: **6 values**.

**Example 4.** Solve $\frac{(x + 2)(x - 1)}{x - 4} \le 0$.

From the sign chart: **$x \le -2$ or $1 \le x < 4$**.

**Example 5.** Find the minimum of $x + \frac{16}{x}$ for $x > 0$.

AM–GM with a fixed product 16: the sum is at least $2\sqrt{16} = $ **8**, reached at $x = 4$.

**Example 6.** Find the inverse of $f(x) = \frac{2x + 3}{x - 1}$.

Set $y = \frac{2x + 3}{x - 1}$, so $xy - y = 2x + 3$, $x(y - 2) = y + 3$, $x = \frac{y + 3}{y - 2}$. **$f^{-1}(x) = \frac{x + 3}{x - 2}$.** (Notice the domain of the inverse excludes 2, which is the one value $f$ never takes.)

**Example 7 (functional equation).** $f(x) + 2f\left(\frac{1}{x}\right) = 3x$ for all $x \neq 0$. Find $f(2)$.

Put $x = 2$: $f(2) + 2f\left(\frac{1}{2}\right) = 6$. Put $x = \frac{1}{2}$: $f\left(\frac{1}{2}\right) + 2f(2) = \frac{3}{2}$. From the second, $f\left(\frac{1}{2}\right) = \frac{3}{2} - 2f(2)$; substitute into the first: $f(2) + 3 - 4f(2) = 6$, so **$f(2) = -1$**. (In general $f(x) = \frac{2}{x} - x$.)

**Example 8 (CAT level).** How many integers satisfy $x^2 - 7|x| + 10 < 0$?

Since $x^2 = |x|^2$, put $t = |x|$: $t^2 - 7t + 10 < 0$, that is $(t - 2)(t - 5) < 0$, so $2 < |x| < 5$. The integers are $\pm 3, \pm 4$: **4 integers**.

```python
print([n for n in range(-50, 51) if abs(n - 3) + abs(n + 2) <= 9])   # -4 to 5
print([n for n in range(-50, 51) if n*n - 7*abs(n) + 10 < 0])         # [-4, -3, 3, 4]
ks = {-(p + 12 // p) for p in range(-12, 13) if p != 0 and 12 % p == 0}
print(sorted(ks), len(ks))                                          # Example 3: 6 values
```

## Shortcuts and traps

- **Modulus is distance.** $|x - a| + |x - b|$ is smallest (equal to $|a - b|$) for every $x$ between $a$ and $b$.
- **Never multiply an inequality by something whose sign you don't know.** Bring everything to one side and use a sign chart.
- **Denominator zeros are never in the answer,** even with $\le$ or $\ge$.
- **Squared factors don't flip the sign,** but they can still be zero: $(x - 3)^2 \ge 0$ is true everywhere, $(x - 3)^2 > 0$ everywhere except 3.
- **Check the discriminant first** when asked "how many real roots" or "for what $k$ are the roots real".
- **$f(x - h)$ shifts right, not left.** Test with one point if unsure: the vertex of $|x - 2|$ is where $x - 2 = 0$.
- **AM–GM needs non-negative numbers** and equality must be reachable; if the numbers can't be equal within the constraints, the bound isn't attained.
- **Integer-count questions:** solve as a real inequality first, then count integers at the ends carefully (open or closed?).
- **Plug the options in.** With type-in answers you can't, but for multiple choice, testing $x = 0$, $1$ or $-1$ often eliminates three options in seconds.

## Test yourself

<details><summary>1. Find the roots, their sum and their product for 2x squared minus 7x plus 3 equals 0.</summary>

Sum $\frac{7}{2}$, product $\frac{3}{2}$. Factor: $(2x - 1)(x - 3) = 0$, so the roots are **$\frac{1}{2}$ and 3**.
</details>

<details><summary>2. For what values of k does x squared plus kx plus 9 equals 0 have equal roots?</summary>

$D = k^2 - 36 = 0$, so **$k = \pm 6$**.
</details>

<details><summary>3. Solve the absolute value of (2x minus 5) less than 3.</summary>

$-3 < 2x - 5 < 3$, so **$1 < x < 4$**.
</details>

<details><summary>4. How many integers satisfy x squared minus 8x plus 12 at most 0?</summary>

$(x - 2)(x - 6) \le 0$ means $2 \le x \le 6$: **5 integers**.
</details>

<details><summary>5. With f(x) = 3x minus 2 and g(x) = x squared, find f(g(2)) and g(f(2)).</summary>

$f(g(2)) = f(4) = $ **10**; $g(f(2)) = g(4) = $ **16**.
</details>

<details><summary>6. What is the smallest value of max(2x plus 1, 10 minus x) over all real x?</summary>

One line rises, the other falls, so the max is smallest where they meet: $2x + 1 = 10 - x$ at $x = 3$. The value is **7**.
</details>

<details><summary>7. How many positive integer solutions does 3x plus 5y equals 47 have?</summary>

$(4, 7), (9, 4), (14, 1)$: **three**. (Step $x$ by 5 and $y$ by $-3$ from one solution.)
</details>
