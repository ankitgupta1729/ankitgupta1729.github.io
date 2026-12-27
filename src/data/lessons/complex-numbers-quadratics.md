---
slug: complex-numbers-quadratics
title: Complex numbers and quadratics: roots, where they lie, De Moivre and loci
subject: Mathematics
unit: Algebra and coordinate geometry
exams: iit-jee, isi-cmi, iiser-nest
level: Class 11 to JEE Advanced and ISI level
summary: Read everything about a quadratic's roots from its coefficients (discriminant, Vieta, common roots) and decide where the roots lie relative to given numbers, then use complex numbers as points and rotations: modulus and argument, De Moivre's theorem, nth roots and roots of unity, and the loci JEE and ISI ask for.
refs:
  - NCERT Mathematics Class 11, chapter 4: Complex numbers and quadratic equations | https://ncert.nic.in/textbook.php
  - OpenStax Precalculus 2e, section 8.5: Polar form of complex numbers | https://openstax.org/books/precalculus-2e/pages/8-5-polar-form-of-complex-numbers
  - Wikipedia: De Moivre's formula | https://en.wikipedia.org/wiki/De_Moivre%27s_formula
  - Wikipedia: Root of unity | https://en.wikipedia.org/wiki/Root_of_unity
---

## A real answer through an impossible road

In the 1500s, Cardano published a formula for cubics. Applied to $x^3 = 15x + 4$, it gives

$$x = \sqrt[3]{2 + \sqrt{-121}} + \sqrt[3]{2 - \sqrt{-121}}.$$

There is a square root of a negative number in the middle. Yet the equation has the perfectly ordinary root $x = 4$ ($64 = 60 + 4$). Bombelli resolved the puzzle by daring to compute with $\sqrt{-1}$, written $i$, as if it were a number with $i^2 = -1$. He noticed that

$$(2 + i)^3 = 8 + 12i + 6i^2 + i^3 = 8 + 12i - 6 - i = 2 + 11i,$$

and $11i = \sqrt{-121}$. So the first cube root is $2 + i$, the second is $2 - i$, and their sum is **4**. The imaginary parts cancel. Complex numbers entered mathematics not to solve $x^2 + 1 = 0$ but because they were the only road to real answers.

This lesson has two halves that JEE and ISI treat as one unit. First, quadratics: what the coefficients tell you about the roots, and where the roots lie relative to given numbers. Then complex numbers as points of the plane, where multiplication is rotation, which turns powers, roots and geometry problems into angle arithmetic. Polynomials of higher degree, Vieta in general and irreducibility are in [Polynomials and inequalities](/lessons/polynomials-inequalities).

## Quadratics: discriminant, Vieta and common roots

For $ax^2 + bx + c = 0$ with $a \ne 0$, completing the square gives

$$\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}, \qquad x = \frac{-b \pm \sqrt{D}}{2a}, \quad D = b^2 - 4ac.$$

With real coefficients: $D > 0$ two distinct real roots, $D = 0$ one repeated real root $-\frac{b}{2a}$, $D < 0$ a pair of complex conjugate roots. With **rational** coefficients the roots are rational exactly when $D$ is the square of a rational; otherwise irrational roots come in pairs $p \pm \sqrt q$.

**Vieta.** $\alpha + \beta = -\frac ba$, $\alpha\beta = \frac ca$. Everything symmetric in the roots follows:

$$\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta, \quad \alpha^3 + \beta^3 = (\alpha + \beta)^3 - 3\alpha\beta(\alpha + \beta), \quad |\alpha - \beta| = \frac{\sqrt{D}}{|a|}.$$

A quadratic with roots $\alpha, \beta$ is $x^2 - (\alpha + \beta)x + \alpha\beta = 0$.

**Sign of a quadratic.** $f(x) = ax^2 + bx + c$ has the same sign as $a$ for **every** real $x$ exactly when $D < 0$. Its extreme value is $f(-\frac b{2a}) = -\frac{D}{4a}$ (a minimum if $a > 0$). So $f(x) > 0$ for all $x$ iff $a > 0$ and $D < 0$.

**Common root.** If $a_1x^2 + b_1x + c_1 = 0$ and $a_2x^2 + b_2x + c_2 = 0$ share a root $\alpha$, treat $\alpha^2$ and $\alpha$ as unknowns in two linear equations. Cramer's rule gives $\frac{\alpha^2}{b_1c_2 - b_2c_1} = \frac{\alpha}{c_1a_2 - c_2a_1} = \frac{1}{a_1b_2 - a_2b_1}$, and eliminating $\alpha$:

$$(c_1a_2 - c_2a_1)^2 = (b_1c_2 - b_2c_1)(a_1b_2 - a_2b_1).$$

Both roots are common exactly when the coefficients are proportional.

## Where the roots lie

Many JEE questions ask for the parameter values that put the roots of a quadratic in a given place. Do not solve for the roots; read the answer off the graph. Take $a > 0$ for the picture (otherwise multiply through by $-1$, which is why the conditions are written with $a \cdot f(k)$).

```figure Three situations for an upward parabola f(x) = ax² + bx + c and given numbers. The sign of f at k says whether k is outside or between the roots; the vertex −b/2a says on which side.
<svg viewBox="0 0 560 295" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three panels of an upward parabola against dashed vertical lines: both roots to the right of k; k between the two roots; both roots between k1 and k2, with the sign conditions written under each">
<rect width="560" height="295" fill="#f7f8fe"/>
<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="context-stroke"/></marker></defs>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="15" y1="190" x2="180" y2="190" stroke="#1b2160" stroke-width="1.5"/>
<polyline points="30.5,49.8 31.2,53.1 32.0,56.3 32.8,59.5 33.5,62.7 34.2,65.8 35.0,68.9 35.8,72.0 36.5,75.0 37.2,78.1 38.0,81.0 38.8,84.0 39.5,86.9 40.2,89.7 41.0,92.6 41.8,95.4 42.5,98.1 43.2,100.9 44.0,103.6 44.8,106.2 45.5,108.9 46.2,111.5 47.0,114.1 47.8,116.6 48.5,119.1 49.2,121.6 50.0,124.0 50.8,126.4 51.5,128.8 52.3,131.1 53.0,133.4 53.8,135.7 54.5,137.9 55.2,140.1 56.0,142.3 56.8,144.4 57.5,146.5 58.2,148.6 59.0,150.6 59.8,152.6 60.5,154.6 61.2,156.6 62.0,158.5 62.7,160.3 63.5,162.2 64.2,164.0 65.0,165.7 65.8,167.5 66.5,169.2 67.2,170.9 68.0,172.5 68.8,174.1 69.5,175.7 70.2,177.2 71.0,178.7 71.8,180.2 72.5,181.6 73.2,183.0 74.0,184.4 74.8,185.7 75.5,187.0 76.2,188.3 77.0,189.6 77.8,190.8 78.5,191.9 79.2,193.1 80.0,194.2 80.8,195.3 81.5,196.3 82.2,197.3 83.0,198.3 83.8,199.2 84.5,200.1 85.2,201.0 86.0,201.8 86.7,202.6 87.5,203.4 88.2,204.1 89.0,204.9 89.8,205.5 90.5,206.2 91.2,206.8 92.0,207.3 92.8,207.9 93.5,208.4 94.2,208.9 95.0,209.3 95.8,209.7 96.5,210.1 97.2,210.4 98.0,210.7 98.8,211.0 99.5,211.2 100.2,211.5 101.0,211.6 101.8,211.8 102.5,211.9 103.3,212.0 104.0,212.0 104.8,212.0 105.5,212.0 106.2,211.9 107.0,211.8 107.7,211.7 108.5,211.5 109.2,211.3 110.0,211.1 110.8,210.9 111.5,210.6 112.2,210.2 113.0,209.9 113.8,209.5 114.5,209.1 115.2,208.6 116.0,208.1 116.8,207.6 117.5,207.0 118.2,206.4 119.0,205.8 119.8,205.2 120.5,204.5 121.2,203.7 122.0,203.0 122.8,202.2 123.5,201.4 124.2,200.5 125.0,199.6 125.8,198.7 126.5,197.7 127.2,196.8 128.0,195.7 128.8,194.7 129.5,193.6 130.2,192.5 131.0,191.3 131.8,190.1 132.5,188.9 133.2,187.6 134.0,186.3 134.8,185.0 135.5,183.7 136.2,182.3 137.0,180.8 137.8,179.4 138.5,177.9 139.2,176.4 140.0,174.8 140.8,173.2 141.5,171.6 142.2,170.0 143.0,168.3 143.8,166.5 144.5,164.8 145.2,163.0 146.0,161.2 146.8,159.3 147.5,157.4 148.2,155.5 149.0,153.5 149.8,151.6 150.5,149.5 151.2,147.5 152.0,145.4 152.8,143.3 153.5,141.1 154.2,138.9 155.0,136.7 155.8,134.4 156.5,132.2 157.2,129.8 158.0,127.5 158.8,125.1 159.5,122.7 160.2,120.2 161.0,117.7 161.8,115.2 162.5,112.7 163.3,110.1 164.0,107.4 164.8,104.8 165.5,102.1 166.2,99.4 167.0,96.6 167.8,93.8 168.5,91.0 169.2,88.2 170.0,85.3" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<circle cx="77.3" cy="190" r="4" fill="#2a3bd1"/>
<circle cx="131.8" cy="190" r="4" fill="#2a3bd1"/>
<line x1="50.0" y1="62.400000000000006" x2="50.0" y2="240.6" stroke="#b7791f" stroke-width="2" stroke-dasharray="5 4"/>
<text x="50.0" y="56.400000000000006" text-anchor="middle" fill="#b7791f">k</text>
<text x="97" y="26" text-anchor="middle" font-weight="bold">both roots > k</text>
<text x="97" y="252" text-anchor="middle" font-size="13">D ≥ 0, a·f(k) > 0,</text>
<text x="97" y="270" text-anchor="middle" font-size="13">−b/2a > k</text>
<line x1="200" y1="190" x2="365" y2="190" stroke="#1b2160" stroke-width="1.5"/>
<polyline points="205.0,95.6 205.8,98.6 206.5,101.6 207.2,104.5 208.0,107.5 208.8,110.3 209.5,113.2 210.2,116.0 211.0,118.8 211.8,121.5 212.5,124.2 213.2,126.9 214.0,129.5 214.8,132.1 215.5,134.7 216.2,137.3 217.0,139.8 217.8,142.2 218.5,144.7 219.2,147.1 220.0,149.5 220.8,151.8 221.5,154.1 222.2,156.4 223.0,158.6 223.8,160.8 224.5,163.0 225.2,165.2 226.0,167.3 226.8,169.4 227.5,171.4 228.2,173.4 229.0,175.4 229.8,177.3 230.5,179.2 231.2,181.1 232.0,183.0 232.8,184.8 233.5,186.5 234.2,188.3 235.0,190.0 235.8,191.7 236.5,193.3 237.2,194.9 238.0,196.5 238.8,198.1 239.5,199.6 240.2,201.0 241.0,202.5 241.8,203.9 242.5,205.3 243.2,206.6 244.0,207.9 244.8,209.2 245.5,210.5 246.2,211.7 247.0,212.8 247.8,214.0 248.5,215.1 249.2,216.2 250.0,217.2 250.8,218.2 251.5,219.2 252.2,220.2 253.0,221.1 253.8,222.0 254.5,222.8 255.2,223.6 256.0,224.4 256.8,225.1 257.5,225.8 258.2,226.5 259.0,227.2 259.8,227.8 260.5,228.4 261.2,228.9 262.0,229.4 262.8,229.9 263.5,230.3 264.2,230.8 265.0,231.1 265.8,231.5 266.5,231.8 267.2,232.1 268.0,232.3 268.8,232.5 269.5,232.7 270.2,232.9 271.0,233.0 271.8,233.1 272.5,233.1 273.2,233.1 274.0,233.1 274.8,233.0 275.5,233.0 276.2,232.8 277.0,232.7 277.8,232.5 278.5,232.3 279.2,232.0 280.0,231.7 280.8,231.4 281.5,231.1 282.2,230.7 283.0,230.3 283.8,229.8 284.5,229.3 285.2,228.8 286.0,228.3 286.8,227.7 287.5,227.1 288.2,226.4 289.0,225.7 289.8,225.0 290.5,224.2 291.2,223.5 292.0,222.6 292.8,221.8 293.5,220.9 294.2,220.0 295.0,219.0 295.8,218.1 296.5,217.0 297.2,216.0 298.0,214.9 298.8,213.8 299.5,212.6 300.2,211.4 301.0,210.2 301.8,209.0 302.5,207.7 303.2,206.4 304.0,205.0 304.8,203.6 305.5,202.2 306.2,200.8 307.0,199.3 307.8,197.8 308.5,196.2 309.2,194.6 310.0,193.0 310.8,191.4 311.5,189.7 312.2,188.0 313.0,186.2 313.8,184.4 314.5,182.6 315.2,180.8 316.0,178.9 316.8,177.0 317.5,175.0 318.2,173.0 319.0,171.0 319.8,169.0 320.5,166.9 321.2,164.8 322.0,162.6 322.8,160.4 323.5,158.2 324.2,156.0 325.0,153.7 325.8,151.4 326.5,149.0 327.2,146.7 328.0,144.2 328.8,141.8 329.5,139.3 330.2,136.8 331.0,134.2 331.8,131.7 332.5,129.0 333.2,126.4 334.0,123.7 334.8,121.0 335.5,118.3 336.2,115.5 337.0,112.7 337.8,109.8 338.5,106.9 339.2,104.0 340.0,101.1 340.8,98.1 341.5,95.1 342.2,92.0 343.0,88.9 343.8,85.8 344.5,82.7 345.2,79.5 346.0,76.3 346.8,73.0 347.5,69.8 348.2,66.4 349.0,63.1 349.8,59.7 350.5,56.3 351.2,52.9 352.0,49.4" fill="none" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="235.0" cy="190" r="4" fill="#e8553a"/>
<circle cx="311.4" cy="190" r="4" fill="#e8553a"/>
<line x1="273.2" y1="62.400000000000006" x2="273.2" y2="240.6" stroke="#b7791f" stroke-width="2" stroke-dasharray="5 4"/>
<text x="273.2" y="56.400000000000006" text-anchor="middle" fill="#b7791f">k</text>
<text x="282" y="26" text-anchor="middle" font-weight="bold">k between roots</text>
<text x="282" y="252" text-anchor="middle" font-size="13">a·f(k) < 0</text>
<text x="282" y="270" text-anchor="middle" font-size="13">(nothing else needed)</text>
<line x1="385" y1="190" x2="550" y2="190" stroke="#1b2160" stroke-width="1.5"/>
<polyline points="391.5,50.2 392.2,53.4 393.0,56.5 393.8,59.6 394.5,62.7 395.2,65.8 396.0,68.8 396.8,71.8 397.5,74.7 398.2,77.6 399.0,80.5 399.8,83.4 400.5,86.2 401.2,89.0 402.0,91.7 402.8,94.4 403.5,97.1 404.2,99.8 405.0,102.4 405.8,105.0 406.5,107.5 407.2,110.0 408.0,112.5 408.8,115.0 409.5,117.4 410.2,119.8 411.0,122.1 411.8,124.5 412.5,126.7 413.2,129.0 414.0,131.2 414.8,133.4 415.5,135.5 416.2,137.7 417.0,139.7 417.8,141.8 418.5,143.8 419.2,145.8 420.0,147.8 420.8,149.7 421.5,151.6 422.2,153.4 423.0,155.2 423.8,157.0 424.5,158.8 425.2,160.5 426.0,162.2 426.8,163.8 427.5,165.5 428.2,167.0 429.0,168.6 429.8,170.1 430.5,171.6 431.2,173.1 432.0,174.5 432.8,175.9 433.5,177.2 434.2,178.5 435.0,179.8 435.8,181.1 436.5,182.3 437.2,183.5 438.0,184.6 438.8,185.8 439.5,186.8 440.2,187.9 441.0,188.9 441.8,189.9 442.5,190.9 443.2,191.8 444.0,192.7 444.8,193.5 445.5,194.4 446.2,195.1 447.0,195.9 447.8,196.6 448.5,197.3 449.2,198.0 450.0,198.6 450.8,199.2 451.5,199.7 452.2,200.2 453.0,200.7 453.8,201.2 454.5,201.6 455.2,202.0 456.0,202.4 456.8,202.7 457.5,203.0 458.2,203.2 459.0,203.4 459.8,203.6 460.5,203.8 461.2,203.9 462.0,204.0 462.8,204.1 463.5,204.1 464.2,204.1 465.0,204.0 465.8,203.9 466.5,203.8 467.2,203.7 468.0,203.5 468.8,203.3 469.5,203.1 470.2,202.8 471.0,202.5 471.8,202.1 472.5,201.8 473.2,201.3 474.0,200.9 474.8,200.4 475.5,199.9 476.2,199.4 477.0,198.8 477.8,198.2 478.5,197.5 479.2,196.9 480.0,196.2 480.8,195.4 481.5,194.6 482.2,193.8 483.0,193.0 483.8,192.1 484.5,191.2 485.2,190.3 486.0,189.3 486.8,188.3 487.5,187.2 488.2,186.2 489.0,185.1 489.8,183.9 490.5,182.7 491.2,181.5 492.0,180.3 492.8,179.0 493.5,177.7 494.2,176.4 495.0,175.0 495.8,173.6 496.5,172.1 497.2,170.7 498.0,169.2 498.8,167.6 499.5,166.0 500.2,164.4 501.0,162.8 501.8,161.1 502.5,159.4 503.2,157.7 504.0,155.9 504.8,154.1 505.5,152.2 506.2,150.4 507.0,148.5 507.8,146.5 508.5,144.5 509.2,142.5 510.0,140.5 510.8,138.4 511.5,136.3 512.2,134.2 513.0,132.0 513.8,129.8 514.5,127.6 515.2,125.3 516.0,123.0 516.8,120.6 517.5,118.3 518.2,115.9 519.0,113.4 519.8,110.9 520.5,108.4 521.2,105.9 522.0,103.3 522.8,100.7 523.5,98.1 524.2,95.4 525.0,92.7 525.8,90.0 526.5,87.2 527.2,84.4 528.0,81.5 528.8,78.7 529.5,75.8 530.2,72.8 531.0,69.9 531.8,66.9 532.5,63.8 533.2,60.7 534.0,57.6 534.8,54.5 535.5,51.3 536.2,48.1" fill="none" stroke="#15803d" stroke-width="2.5"/>
<circle cx="441.8" cy="190" r="4" fill="#15803d"/>
<circle cx="485.5" cy="190" r="4" fill="#15803d"/>
<line x1="411.8" y1="62.400000000000006" x2="411.8" y2="240.6" stroke="#b7791f" stroke-width="2" stroke-dasharray="5 4"/>
<text x="411.8" y="56.400000000000006" text-anchor="middle" fill="#b7791f">k₁</text>
<line x1="518.2" y1="62.400000000000006" x2="518.2" y2="240.6" stroke="#b7791f" stroke-width="2" stroke-dasharray="5 4"/>
<text x="518.2" y="56.400000000000006" text-anchor="middle" fill="#b7791f">k₂</text>
<text x="467" y="26" text-anchor="middle" font-weight="bold">both roots in (k₁, k₂)</text>
<text x="467" y="252" text-anchor="middle" font-size="13">D ≥ 0, a·f(k₁) > 0, a·f(k₂) > 0,</text>
<text x="467" y="270" text-anchor="middle" font-size="13">k₁ < −b/2a < k₂</text>
</g>
</svg>
```

Let the roots be $\alpha \le \beta$ when real. The key identity is $a \cdot f(k) = a^2(k - \alpha)(k - \beta)$.

- **$k$ lies strictly between the roots** iff $a \cdot f(k) < 0$. *Proof.* If the roots are real, $(k - \alpha)(k - \beta) < 0$ says exactly that $k$ is between them. If they are complex conjugates, $(k - \alpha)(k - \beta) = |k - \alpha|^2 > 0$, so the condition fails, as it should. No condition on $D$ is needed.
- **Both roots greater than $k$** iff $D \ge 0$, $a \cdot f(k) > 0$ and $-\frac{b}{2a} > k$. *Proof.* $D \ge 0$ makes the roots real; $a f(k) > 0$ puts $k$ outside $[\alpha, \beta]$; and $-\frac b{2a} = \frac{\alpha + \beta}{2} > k$ puts it on the left. Conversely, if $k < \alpha \le \beta$, all three hold.
- **Both roots less than $k$:** the same with $-\frac b{2a} < k$.
- **Both roots in $(k_1, k_2)$** iff $D \ge 0$, $a f(k_1) > 0$, $a f(k_2) > 0$ and $k_1 < -\frac b{2a} < k_2$.
- **Exactly one root in $(k_1, k_2)$** (and neither at an endpoint) iff $f(k_1) f(k_2) < 0$.
- **Both roots positive:** $D \ge 0$, $\alpha + \beta > 0$, $\alpha\beta > 0$. **Opposite signs:** $\alpha\beta < 0$, that is $\frac ca < 0$.

## Complex numbers as points and arrows

A complex number $z = x + iy$ is the point $(x, y)$ of the **Argand plane**. Its **conjugate** is $\bar z = x - iy$ (reflection in the real axis), its **modulus** is $|z| = \sqrt{x^2 + y^2}$ (distance from 0), and $z\bar z = |z|^2$. So $\frac1z = \frac{\bar z}{|z|^2}$: divide by multiplying top and bottom by the conjugate.

Useful rules: $\overline{z + w} = \bar z + \bar w$, $\overline{zw} = \bar z\,\bar w$, $|zw| = |z||w|$, $\operatorname{Re} z = \frac{z + \bar z}{2}$; $z$ is real iff $z = \bar z$ and purely imaginary iff $z = -\bar z$.

**Triangle inequality.** $|z + w| \le |z| + |w|$, with equality iff $z$ and $w$ point the same way. *Proof.* $|z + w|^2 = (z + w)(\bar z + \bar w) = |z|^2 + |w|^2 + 2\operatorname{Re}(z\bar w)$, and $\operatorname{Re}(z \bar w) \le |z\bar w| = |z||w|$. So $|z + w|^2 \le (|z| + |w|)^2$. Equality needs $z\bar w$ real and non-negative. ∎ Also $\big||z| - |w|\big| \le |z - w|$. Since $|z - w|$ is the distance between the points $z$ and $w$, these are statements about triangles.

### Polar form and multiplication

Every $z \ne 0$ can be written $z = r(\cos\theta + i\sin\theta)$ with $r = |z|$ and $\theta = \arg z$. The **principal argument** is the one in $(-\pi, \pi]$. It is convenient to write $\cos\theta + i\sin\theta = e^{i\theta}$ (Euler's notation, justified by the power series of $e^x$).

Multiply two such numbers and use the addition formulas for cosine and sine:

$$r_1 e^{i\theta_1} \cdot r_2 e^{i\theta_2} = r_1r_2\big[(\cos\theta_1\cos\theta_2 - \sin\theta_1\sin\theta_2) + i(\sin\theta_1\cos\theta_2 + \cos\theta_1\sin\theta_2)\big] = r_1r_2\, e^{i(\theta_1 + \theta_2)}.$$

> Multiplying complex numbers multiplies lengths and adds angles.

```figure Multiplication in the Argand plane. z has length 1.6 at 25°, w has length 1.25 at 50°, and zw has length 2 at 75°. Multiplying by w is a rotation by 50° combined with a stretch by 1.25.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Argand diagram with z of modulus 1.6 at 25 degrees, w of modulus 1.25 at 50 degrees, and their product of modulus 2 at 75 degrees">
<rect width="560" height="300" fill="#f7f8fe"/>
<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="context-stroke"/></marker></defs>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="30" y1="250" x2="540" y2="250" stroke="#94a3b8"/><line x1="200" y1="268" x2="200" y2="18" stroke="#94a3b8"/>
<text x="530" y="268" text-anchor="end" fill="#64748b">real</text><text x="206" y="30" fill="#64748b">imaginary</text>
<line x1="200" y1="250" x2="308.8" y2="199.3" stroke="#2a3bd1" stroke-width="2.5"/>
<circle cx="308.8" cy="199.3" r="4.5" fill="#2a3bd1"/>
<text x="318.8" y="204.3" fill="#2a3bd1">z = 1.6 (cos 25° + i sin 25°)</text>
<line x1="200" y1="250" x2="260.3" y2="178.2" stroke="#15803d" stroke-width="2.5"/>
<circle cx="260.3" cy="178.2" r="4.5" fill="#15803d"/>
<text x="270.3" y="183.2" fill="#15803d">w = 1.25 (cos 50° + i sin 50°)</text>
<line x1="200" y1="250" x2="238.8" y2="105.1" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="238.8" cy="105.1" r="4.5" fill="#e8553a"/>
<text x="248.8" y="110.1" fill="#e8553a">zw = 2 (cos 75° + i sin 75°)</text>
<polyline points="240.0,250.0 240.0,249.4 240.0,248.8 240.0,248.3 239.9,247.7 239.9,247.1 239.8,246.5 239.8,245.9 239.7,245.4 239.7,244.8 239.6,244.2 239.5,243.6 239.4,243.1 239.3,242.5 239.2,241.9 239.1,241.3 238.9,240.8 238.8,240.2 238.6,239.6 238.5,239.1 238.3,238.5 238.1,238.0 238.0,237.4 237.8,236.9 237.6,236.3 237.4,235.8 237.2,235.2 237.0,234.7 236.7,234.2 236.5,233.6 236.3,233.1" fill="none" stroke="#2a3bd1" stroke-width="1.8"/>
<polyline points="258.0,250.0 258.0,248.3 257.9,246.6 257.8,244.9 257.6,243.3 257.4,241.6 257.1,239.9 256.8,238.3 256.4,236.6 256.0,235.0 255.6,233.4 255.1,231.8 254.5,230.2 253.9,228.6 253.3,227.0 252.6,225.5 251.8,224.0 251.1,222.5 250.2,221.0 249.4,219.6 248.5,218.1 247.5,216.7 246.5,215.4 245.5,214.0 244.4,212.7 243.3,211.4 242.2,210.2 241.0,209.0 239.8,207.8 238.6,206.7 237.3,205.6" fill="none" stroke="#15803d" stroke-width="1.8"/>
<polyline points="276.0,250.0 275.9,246.7 275.7,243.4 275.3,240.1 274.8,236.8 274.2,233.6 273.4,230.3 272.5,227.1 271.4,224.0 270.2,220.9 268.9,217.9 267.4,214.9 265.8,212.0 264.1,209.2 262.3,206.4 260.3,203.7 258.2,201.1 256.0,198.7 253.7,196.3 251.3,194.0 248.9,191.8 246.3,189.7 243.6,187.7 240.8,185.9 238.0,184.2 235.1,182.6 232.1,181.1 229.1,179.8 226.0,178.6 222.9,177.5 219.7,176.6" fill="none" stroke="#e8553a" stroke-width="1.8"/>
<text x="370" y="285" text-anchor="middle" fill="#64748b" font-size="13">lengths multiply: 1.6 × 1.25 = 2; angles add: 25° + 50° = 75°</text>
</g>
</svg>
```

In particular, multiplying by $i = e^{i\pi/2}$ rotates by $90°$, and multiplying by $e^{i\alpha}$ rotates by $\alpha$. This gives the **rotation formula**: if the segment from $z_1$ to $z_3$ is the segment from $z_1$ to $z_2$ turned by $\alpha$ and scaled,

$$\frac{z_3 - z_1}{z_2 - z_1} = \frac{|z_3 - z_1|}{|z_2 - z_1|}\, e^{i\alpha}.$$

So $z_1, z_2, z_3$ are collinear iff $\frac{z_3 - z_1}{z_2 - z_1}$ is real, and the angle at $z_1$ is a right angle iff it is purely imaginary.

## De Moivre's theorem and roots of unity

**De Moivre's theorem.** For every integer $n$, $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$.

*Proof.* For $n \ge 0$, by induction using the multiplication rule: $e^{i\theta}\cdot e^{in\theta} = e^{i(n+1)\theta}$. For $n < 0$, note $(\cos\theta + i\sin\theta)(\cos\theta - i\sin\theta) = 1$, so $(e^{i\theta})^{-1} = \cos(-\theta) + i\sin(-\theta)$, and apply the positive case to it. ∎

Two immediate uses. Powers: $(1 + i)^{10} = (\sqrt2\, e^{i\pi/4})^{10} = 32\, e^{i\,5\pi/2} = 32i$. Multiple angles: expanding $(\cos\theta + i\sin\theta)^3$ and comparing real parts gives $\cos 3\theta = \cos^3\theta - 3\cos\theta\sin^2\theta = 4\cos^3\theta - 3\cos\theta$.

### nth roots

To solve $z^n = w$ with $w = \rho e^{i\varphi} \ne 0$, write $z = re^{i\theta}$: then $r^n = \rho$ and $n\theta = \varphi + 2\pi k$. So

$$z_k = \rho^{1/n}\, e^{i(\varphi + 2\pi k)/n}, \qquad k = 0, 1, \dots, n - 1.$$

These are $n$ distinct numbers (their angles differ by less than $2\pi$ multiples), and there can be no more, since $z^n - w$ has degree $n$. Geometrically: a regular $n$-gon centred at 0 with circumradius $\rho^{1/n}$.

### Roots of unity

The solutions of $z^n = 1$ are $1, \zeta, \zeta^2, \dots, \zeta^{n-1}$ with $\zeta = e^{2\pi i/n}$.

```figure The sixth roots of unity form a regular hexagon. Every other one, 1, ω, ω², are the cube roots of unity, an equilateral triangle. Each set is symmetric about 0, so it adds up to 0.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The six sixth roots of unity on the unit circle forming a regular hexagon; every other vertex, 1, omega and omega squared, forms an equilateral triangle of cube roots of unity">
<rect width="560" height="300" fill="#f7f8fe"/>
<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="context-stroke"/></marker></defs>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="70" y1="150" x2="370" y2="150" stroke="#94a3b8"/><line x1="220" y1="10" x2="220" y2="290" stroke="#94a3b8"/>
<circle cx="220" cy="150" r="105" fill="none" stroke="#64748b" stroke-dasharray="4 4"/>
<polygon points="325.0,150.0 272.5,59.1 167.5,59.1 115.0,150.0 167.5,240.9 272.5,240.9" fill="#2a3bd1" fill-opacity="0.07" stroke="#2a3bd1" stroke-width="1.5"/>
<polygon points="325.0,150.0 167.5,59.1 167.5,240.9" fill="none" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="325.0" cy="150.0" r="5.5" fill="#e8553a"/>
<text x="337.0" y="155.0" text-anchor="start" fill="#e8553a">1</text>
<circle cx="272.5" cy="59.1" r="5.5" fill="#2a3bd1"/>
<text x="280.5" y="49.1" text-anchor="start" fill="#2a3bd1">ζ</text>
<circle cx="167.5" cy="59.1" r="5.5" fill="#e8553a"/>
<text x="159.5" y="49.1" text-anchor="end" fill="#e8553a">ζ² = ω</text>
<circle cx="115.0" cy="150.0" r="5.5" fill="#2a3bd1"/>
<text x="103.0" y="155.0" text-anchor="end" fill="#2a3bd1">ζ³ = −1</text>
<circle cx="167.5" cy="240.9" r="5.5" fill="#e8553a"/>
<text x="159.5" y="262.9" text-anchor="end" fill="#e8553a">ζ⁴ = ω²</text>
<circle cx="272.5" cy="240.9" r="5.5" fill="#2a3bd1"/>
<text x="280.5" y="262.9" text-anchor="start" fill="#2a3bd1">ζ⁵</text>
<text x="390" y="70" fill="#2a3bd1">ζ = cos 60° + i sin 60°</text>
<text x="390" y="95" fill="#2a3bd1">sixth roots: hexagon</text>
<text x="390" y="135" fill="#e8553a">1, ω, ω²: cube roots,</text>
<text x="390" y="155" fill="#e8553a">every other vertex</text>
<text x="390" y="200">each set adds to 0,</text>
<text x="390" y="220">by symmetry about</text>
<text x="390" y="240">the centre</text>
</g>
</svg>
```

- **Sum of powers.** $1 + \zeta^k + \zeta^{2k} + \dots + \zeta^{(n-1)k}$ is $n$ if $n \mid k$ and $0$ otherwise: it is a geometric series with ratio $\zeta^k$, which is 1 exactly when $n \mid k$, and otherwise sums to $\frac{\zeta^{nk} - 1}{\zeta^k - 1} = 0$.
- **Factorisation.** $z^n - 1 = \prod_{k=0}^{n-1}(z - \zeta^k)$, so $1 + z + \dots + z^{n-1} = \prod_{k=1}^{n-1}(z - \zeta^k)$, and at $z = 1$: $\prod_{k=1}^{n-1}(1 - \zeta^k) = n$.
- **Cube roots of unity** $1, \omega, \omega^2$ with $\omega = e^{2\pi i/3} = \frac{-1 + i\sqrt3}{2}$: $\omega^3 = 1$, $1 + \omega + \omega^2 = 0$, $\bar\omega = \omega^2$, and $x^2 + x + 1 = (x - \omega)(x - \omega^2)$. Also $a^2 + b^2 + c^2 - ab - bc - ca = (a + b\omega + c\omega^2)(a + b\omega^2 + c\omega)$.

## Loci and geometry with complex numbers

Since $|z - a|$ is the distance from $z$ to $a$, many curves have one-line descriptions:

| Condition on $z$ | Locus |
|---|---|
| $\lvert z - a\rvert = r$ | circle, centre $a$, radius $r$ |
| $\lvert z - a\rvert = \lvert z - b\rvert$ | perpendicular bisector of $ab$ |
| $\lvert z - a\rvert = k\lvert z - b\rvert$, $k > 0$, $k \ne 1$ | a circle (Apollonius) |
| $\lvert z - a\rvert + \lvert z - b\rvert = 2c$, $2c > \lvert a - b\rvert$ | ellipse with foci $a, b$ |
| $\big\lvert \lvert z - a\rvert - \lvert z - b\rvert \big\rvert = 2c$, $0 < 2c < \lvert a - b\rvert$ | hyperbola with foci $a, b$ |
| $\arg\dfrac{z - a}{z - b} = \theta$, $0 < \theta < \pi$ | an arc of a circle through $a$ and $b$ (endpoints excluded) |
| $\operatorname{Re}\dfrac{z - a}{z - b} = 0$ | the circle on diameter $ab$, minus $a$ and $b$ |

The ellipse and hyperbola rows are the focal-distance property from [Coordinate geometry and conics](/lessons/coordinate-geometry-conics). The arc row is the inscribed angle theorem: the angle subtended by the chord $ab$ is constant along an arc.

**Equilateral triangles.** $z_1, z_2, z_3$ form an equilateral triangle iff $z_1^2 + z_2^2 + z_3^2 = z_1z_2 + z_2z_3 + z_3z_1$.

*Proof.* Using $1 + \omega + \omega^2 = 0$: $z_1 + \omega z_2 + \omega^2 z_3 = (z_1 - z_3) + \omega(z_2 - z_3)$. So $z_1 + \omega z_2 + \omega^2 z_3 = 0$ iff $z_1 - z_3 = -\omega(z_2 - z_3)$, and $-\omega = e^{-i\pi/3}$: the side $z_3z_1$ is the side $z_3z_2$ turned by $60°$ with the same length, which means an equilateral triangle of one orientation. The other orientation is $z_1 + \omega^2 z_2 + \omega z_3 = 0$. By the factorisation above, the product of these two expressions is $z_1^2 + z_2^2 + z_3^2 - z_1z_2 - z_2z_3 - z_3z_1$, which vanishes iff one of them does. ∎

## Worked examples, from JEE Main to ISI

**Example 1 (Vieta).** If $\alpha, \beta$ are the roots of $x^2 - 5x + 3 = 0$, find $\alpha^2 + \beta^2$ and $\alpha^3 + \beta^3$.

$\alpha + \beta = 5$, $\alpha\beta = 3$. So $\alpha^2 + \beta^2 = 25 - 6 = $ **19** and $\alpha^3 + \beta^3 = 125 - 3 \cdot 3 \cdot 5 = $ **80**.

**Example 2 (sign for all $x$).** For which $k$ is $x^2 + kx + 4 > 0$ for every real $x$?

$a = 1 > 0$; need $D = k^2 - 16 < 0$: **$-4 < k < 4$**.

**Example 3 (location of roots).** Find all $m$ for which both roots of $x^2 - 2mx + m^2 - 1 = 0$ lie in $(-2, 4)$.

Use the conditions. $D = 4m^2 - 4(m^2 - 1) = 4 > 0$ always. $f(-2) = 4 + 4m + m^2 - 1 = m^2 + 4m + 3 = (m + 1)(m + 3) > 0$ gives $m < -3$ or $m > -1$. $f(4) = m^2 - 8m + 15 = (m - 3)(m - 5) > 0$ gives $m < 3$ or $m > 5$. The vertex $m$ must satisfy $-2 < m < 4$. Together: **$-1 < m < 3$**. (Check: the roots are $m \pm 1$, and $-2 < m - 1$, $m + 1 < 4$ give the same interval.)

**Example 4 (a number between the roots).** For which $a$ does 1 lie strictly between the roots of $x^2 + ax + a - 3 = 0$?

Need $f(1) < 0$: $1 + a + a - 3 = 2a - 2 < 0$, so **$a < 1$**. No discriminant condition is needed: $f(1) < 0$ with an upward parabola forces two real roots.

**Example 5 (roots of a complex number).** Solve $z^4 = -16$.

$-16 = 16 e^{i\pi}$, so $z = 2e^{i(\pi + 2\pi k)/4} = 2e^{i(\pi/4 + k\pi/2)}$, $k = 0, 1, 2, 3$: **$z = \pm\sqrt2 \pm \sqrt2\, i$** (all four sign choices), the vertices of a square.

**Example 6 (cube roots of unity).** Find $(1 + \omega - \omega^2)(1 - \omega + \omega^2)$ and $(1 + \omega - \omega^2)^3$.

Since $1 + \omega = -\omega^2$ and $1 + \omega^2 = -\omega$: $1 + \omega - \omega^2 = -2\omega^2$ and $1 - \omega + \omega^2 = -2\omega$. The product is $4\omega^3 = $ **4**, and $(-2\omega^2)^3 = -8\omega^6 = $ **$-8$**.

**Example 7 (a locus).** Find the locus of $z$ with $|z - 1| = 2|z + 1|$.

With $z = x + iy$: $(x - 1)^2 + y^2 = 4\big((x + 1)^2 + y^2\big)$, so $3x^2 + 3y^2 + 10x + 3 = 0$, that is $\left(x + \frac53\right)^2 + y^2 = \frac{16}{9}$: **the circle with centre $-\frac53$ and radius $\frac43$**, an Apollonius circle.

**Example 8 (ISI, roots of unity at work).** Prove that $\displaystyle\prod_{k=1}^{n-1}\sin\frac{k\pi}{n} = \frac{n}{2^{n-1}}$.

From the factorisation, $\prod_{k=1}^{n-1}(1 - \zeta^k) = n$ with $\zeta = e^{2\pi i/n}$. Take moduli. For $0 < \varphi < 2\pi$, $|1 - e^{i\varphi}| = |e^{-i\varphi/2} - e^{i\varphi/2}| = 2\sin\frac\varphi2$. With $\varphi = \frac{2\pi k}{n}$: $\prod_{k=1}^{n-1} 2\sin\frac{k\pi}{n} = n$. Divide by $2^{n-1}$. ∎ (For $n = 5$: $\frac{5}{16}$; for $n = 7$: $\frac{7}{64}$.)

## Shortcuts and traps

- **$\sqrt{a}\sqrt{b} = \sqrt{ab}$ fails when both are negative:** $\sqrt{-1}\cdot\sqrt{-1} = i^2 = -1$, not $\sqrt{1} = 1$. Work with $i$ explicitly.
- **$\arg(zw) = \arg z + \arg w$ only up to a multiple of $2\pi$.** With principal arguments, adjust back into $(-\pi, \pi]$. For $z = -1 - i$ the principal argument is $-\frac{3\pi}{4}$, not $\frac{\pi}{4}$ or $\frac{5\pi}{4}$: always check the quadrant.
- **"$k$ between the roots" needs only $a f(k) < 0$;** "both roots on one side" needs three conditions ($D$, sign of $af(k)$, vertex). Forgetting the vertex condition is the classic error.
- **Coefficient of $x^2$ containing the parameter:** if it can be 0, the "quadratic" becomes linear for that value; check it separately.
- **Complex roots of real equations come in conjugate pairs;** this fails if a coefficient is non-real.
- **Use $1 + \omega + \omega^2 = 0$ and $\omega^3 = 1$ to reduce everything:** $1 + \omega = -\omega^2$, $\omega^{3m + r} = \omega^r$.
- **Extreme values of $|z|$ on a circle $|z - a| = r$** are $|a| - r$ and $|a| + r$ (if $|a| \ge r$): go along the line through 0 and $a$.
- **For $|z - a| + |z - b| = 2c$, check $2c$ against $|a - b|$:** equal gives the segment $ab$; smaller gives no points.
- **Dividing by a complex number:** multiply by the conjugate; never "divide componentwise".

## Test yourself

<details><summary>1. If α and β are the roots of 2x² + 3x − 4 = 0, find α² + β².</summary>

$\alpha + \beta = -\tfrac32$, $\alpha\beta = -2$, so $\alpha^2 + \beta^2 = \tfrac94 + 4 = $ **$\tfrac{25}{4}$**.
</details>

<details><summary>2. Find all z with z³ = 8i.</summary>

$8i = 8e^{i\pi/2}$, so $z = 2e^{i(\pi/6 + 2\pi k/3)}$: **$\sqrt3 + i$, $-\sqrt3 + i$ and $-2i$**, an equilateral triangle.
</details>

<details><summary>3. Describe the locus of z with |z − 2i| = |z + 2|.</summary>

Points equidistant from $2i$ and $-2$: the perpendicular bisector of the segment joining $(0, 2)$ and $(-2, 0)$. Its midpoint is $(-1, 1)$ and the segment has slope 1, so the locus is the line **$y = -x$**.
</details>

<details><summary>4. Write (1 + ω) to the power 7 in the form A + Bω, where ω is a non-real cube root of unity.</summary>

$1 + \omega = -\omega^2$, so $(1 + \omega)^7 = -\omega^{14} = -\omega^2 = 1 + \omega$. So **$A = 1$, $B = 1$**.
</details>

<details><summary>5. If |z| = 1 and z is not −1, show that (z − 1)/(z + 1) is purely imaginary.</summary>

Write $z = e^{i\theta}$ with $\theta \ne \pi$. Then $\frac{e^{i\theta} - 1}{e^{i\theta} + 1} = \frac{e^{i\theta/2} - e^{-i\theta/2}}{e^{i\theta/2} + e^{-i\theta/2}} = \frac{2i\sin(\theta/2)}{2\cos(\theta/2)} = i\tan\frac\theta2$, purely imaginary. (Alternatively, $\bar z = 1/z$ shows the expression equals minus its own conjugate.)
</details>

<details><summary>6. If |z − 3 − 4i| = 2, find the largest and smallest possible values of |z|.</summary>

$z$ lies on the circle of radius 2 about $3 + 4i$, which is at distance 5 from the origin. So $|z|$ ranges from $5 - 2 = $ **3** to $5 + 2 = $ **7**.
</details>

<details><summary>7. For which real a are both roots of x² − 2ax + a + 6 = 0 greater than 1?</summary>

Need $D \ge 0$: $4a^2 - 4(a + 6) \ge 0$, so $a^2 - a - 6 = (a - 3)(a + 2) \ge 0$: $a \le -2$ or $a \ge 3$. Need $f(1) > 0$: $1 - 2a + a + 6 = 7 - a > 0$: $a < 7$. Need the vertex $a > 1$. Together: **$3 \le a < 7$**.
</details>
