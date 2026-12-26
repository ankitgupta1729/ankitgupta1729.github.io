---
slug: complex-analysis
title: Complex analysis: analytic functions, Cauchy's theorem and residues
subject: Complex analysis
unit: Analytic functions and residues
exams: tifr, jest, imsc
level: Intermediate to exam level
summary: Test a function for complex differentiability, use Cauchy's formula, Liouville, Laurent series and the residue theorem, evaluate the standard real integrals, and count zeros with Rouché, at the level of TIFR, JEST and NBHM.
refs:
  - MIT OpenCourseWare 18.04: Complex Variables with Applications | https://ocw.mit.edu/courses/18-04-complex-variables-with-applications-spring-2018/
  - Wikipedia: Residue theorem | https://en.wikipedia.org/wiki/Residue_theorem
  - Wikipedia: Cauchy's integral formula | https://en.wikipedia.org/wiki/Cauchy%27s_integral_formula
  - Wikipedia: Rouché's theorem | https://en.wikipedia.org/wiki/Rouch%C3%A9%27s_theorem
---

## One derivative that changes everything

Here is a surprising fact. Take $\int_{-\infty}^{\infty} \frac{dx}{1 + x^4}$. A real-variable attack means partial fractions with $\sqrt2$ everywhere and an arctan mess. With complex numbers the answer, $\pi/\sqrt2$, falls out in four lines, because the integral only "sees" two points in the complex plane where the integrand blows up.

The reason is that being differentiable in the complex sense is a far stronger demand than being differentiable in the real sense. A real function can be differentiable once and not twice. A complex function that is differentiable once on an open set is automatically differentiable infinitely often, equals its Taylor series, and is completely determined by its values on any small arc. Those rigid facts are what make contour integration work.

> Real differentiability is a local condition. Complex differentiability is almost a global one.

## Complex differentiability and the Cauchy–Riemann equations

A function $f$ defined near $z_0$ is **complex differentiable** at $z_0$ if
$$f'(z_0) = \lim_{h \to 0} \frac{f(z_0 + h) - f(z_0)}{h}$$
exists, where $h$ approaches $0$ through complex values, **from every direction**. $f$ is **analytic** (holomorphic) on an open set if it is complex differentiable at every point of it. An **entire** function is analytic on all of $\mathbb{C}$.

Write $f = u + iv$ with $z = x + iy$. Letting $h$ be real gives $f' = u_x + i v_x$; letting $h = ik$ be imaginary gives $f' = \frac{1}{i}(u_y + i v_y) = v_y - i u_y$. The two must agree:
$$u_x = v_y, \qquad u_y = -v_x.$$
These are the **Cauchy–Riemann (CR) equations**. Conversely, if $u$ and $v$ have continuous first partial derivatives near $z_0$ and satisfy CR at $z_0$, then $f$ is complex differentiable there.

**Examples.**

- $f(z) = \bar z = x - iy$: $u_x = 1$, $v_y = -1$. CR fails everywhere, so $\bar z$ is **nowhere** differentiable, though it is as smooth as can be as a map of $\mathbb{R}^2$.
- $f(z) = |z|^2 = x^2 + y^2$: $u_x = 2x$, $v_y = 0$, $u_y = 2y$, $v_x = 0$. CR holds **only at $z = 0$**. So $|z|^2$ is differentiable at one point and analytic nowhere (analytic needs an open set).
- $e^z = e^x(\cos y + i \sin y)$: $u_x = e^x \cos y = v_y$ and $u_y = -e^x \sin y = -v_x$. Entire, with $(e^z)' = e^z$.

**Harmonic functions.** If $f = u + iv$ is analytic (and we will see it is then infinitely differentiable), CR gives $u_{xx} = v_{yx} = v_{xy} = -u_{yy}$, so $u_{xx} + u_{yy} = 0$. The real and imaginary parts of an analytic function are **harmonic**, and $v$ is called a **harmonic conjugate** of $u$.

**Geometry.** Where $f'(z_0) \ne 0$, near $z_0$ the map looks like multiplication by the complex number $f'(z_0)$: a rotation and a scaling. So $f$ preserves angles between curves. Such a map is **conformal**.

```figure The map w = z² sends the vertical lines x = 0.3, 0.6, 0.9, 1.2 to left-opening parabolas and the horizontal lines to right-opening ones. Every crossing is still a right angle, because the derivative 2z is not zero there.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A square grid in the z-plane and its image under w equals z squared: vertical lines become blue parabolas, horizontal lines become coral parabolas, still crossing at right angles">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="30" y1="255" x2="240" y2="255" stroke="#64748b"/><line x1="40" y1="265" x2="40" y2="55" stroke="#64748b"/><line x1="82.0" y1="255.0" x2="82.0" y2="66.0" stroke="#2a3bd1" stroke-width="2"/><line x1="40.0" y1="213.0" x2="229.0" y2="213.0" stroke="#e8553a" stroke-width="2"/><line x1="124.0" y1="255.0" x2="124.0" y2="66.0" stroke="#2a3bd1" stroke-width="2"/><line x1="40.0" y1="171.0" x2="229.0" y2="171.0" stroke="#e8553a" stroke-width="2"/><line x1="166.0" y1="255.0" x2="166.0" y2="66.0" stroke="#2a3bd1" stroke-width="2"/><line x1="40.0" y1="129.0" x2="229.0" y2="129.0" stroke="#e8553a" stroke-width="2"/><line x1="208.0" y1="255.0" x2="208.0" y2="66.0" stroke="#2a3bd1" stroke-width="2"/><line x1="40.0" y1="87.0" x2="229.0" y2="87.0" stroke="#e8553a" stroke-width="2"/><text x="140" y="40" text-anchor="middle" font-weight="bold">z-plane</text><text x="232" y="275" text-anchor="middle">x</text><text x="26" y="62" text-anchor="middle">y</text><line x1="339" y1="255" x2="547" y2="255" stroke="#64748b"/><line x1="440" y1="265" x2="440" y2="68" stroke="#64748b"/><polyline points="444.7,255.0 444.7,254.3 444.6,253.6 444.4,252.9 444.2,252.1 444.0,251.4 443.7,250.7 443.3,250.0 442.9,249.3 442.5,248.6 442.0,247.9 441.4,247.1 440.8,246.4 440.1,245.7 439.3,245.0 438.6,244.3 437.7,243.6 436.8,242.9 435.9,242.1 434.9,241.4 433.8,240.7 432.7,240.0 431.5,239.3 430.3,238.6 429.0,237.9 427.7,237.2 426.3,236.4 424.8,235.7 423.3,235.0 421.8,234.3 420.2,233.6 418.5,232.9 416.8,232.2 415.0,231.4 413.2,230.7 411.3,230.0 409.4,229.3 407.4,228.6 405.4,227.9 403.3,227.2 401.1,226.4 398.9,225.7 396.7,225.0 394.3,224.3 392.0,223.6 389.5,222.9 387.1,222.2 384.5,221.4 382.0,220.7 379.3,220.0 376.6,219.3 373.9,218.6 371.1,217.9 368.2,217.2 365.3,216.4 362.3,215.7 359.3,215.0 356.2,214.3 353.1,213.6 349.9,212.9" fill="none" stroke="#2a3bd1" stroke-width="2"/><polyline points="435.3,255.0 435.3,254.3 435.4,253.6 435.6,252.9 435.8,252.1 436.0,251.4 436.3,250.7 436.7,250.0 437.1,249.3 437.5,248.6 438.0,247.9 438.6,247.1 439.2,246.4 439.9,245.7 440.7,245.0 441.4,244.3 442.3,243.6 443.2,242.9 444.1,242.1 445.1,241.4 446.2,240.7 447.3,240.0 448.5,239.3 449.7,238.6 451.0,237.9 452.3,237.2 453.7,236.4 455.2,235.7 456.7,235.0 458.2,234.3 459.8,233.6 461.5,232.9 463.2,232.2 465.0,231.4 466.8,230.7 468.7,230.0 470.6,229.3 472.6,228.6 474.6,227.9 476.7,227.2 478.9,226.4 481.1,225.7 483.3,225.0 485.7,224.3 488.0,223.6 490.5,222.9 492.9,222.2 495.5,221.4 498.0,220.7 500.7,220.0 503.4,219.3 506.1,218.6 508.9,217.9 511.8,217.2 514.7,216.4 517.7,215.7 520.7,215.0 523.8,214.3 526.9,213.6 530.1,212.9" fill="none" stroke="#e8553a" stroke-width="2"/><polyline points="458.7,255.0 458.7,253.6 458.6,252.1 458.5,250.7 458.3,249.3 458.0,247.9 457.7,246.4 457.4,245.0 457.0,243.6 456.5,242.1 456.0,240.7 455.4,239.3 454.8,237.9 454.1,236.4 453.4,235.0 452.6,233.6 451.8,232.2 450.9,230.7 449.9,229.3 448.9,227.9 447.8,226.4 446.7,225.0 445.5,223.6 444.3,222.2 443.0,220.7 441.7,219.3 440.3,217.9 438.9,216.4 437.4,215.0 435.8,213.6 434.2,212.2 432.6,210.7 430.8,209.3 429.1,207.9 427.2,206.5 425.4,205.0 423.4,203.6 421.4,202.2 419.4,200.7 417.3,199.3 415.2,197.9 413.0,196.5 410.7,195.0 408.4,193.6 406.0,192.2 403.6,190.7 401.1,189.3 398.6,187.9 396.0,186.5 393.4,185.0 390.7,183.6 387.9,182.2 385.1,180.8 382.2,179.3 379.3,177.9 376.4,176.5 373.3,175.0 370.3,173.6 367.1,172.2 363.9,170.8" fill="none" stroke="#2a3bd1" stroke-width="2"/><polyline points="421.3,255.0 421.3,253.6 421.4,252.1 421.5,250.7 421.7,249.3 422.0,247.9 422.3,246.4 422.6,245.0 423.0,243.6 423.5,242.1 424.0,240.7 424.6,239.3 425.2,237.9 425.9,236.4 426.6,235.0 427.4,233.6 428.2,232.2 429.1,230.7 430.1,229.3 431.1,227.9 432.2,226.4 433.3,225.0 434.5,223.6 435.7,222.2 437.0,220.7 438.3,219.3 439.7,217.9 441.1,216.4 442.6,215.0 444.2,213.6 445.8,212.2 447.4,210.7 449.2,209.3 450.9,207.9 452.8,206.5 454.6,205.0 456.6,203.6 458.6,202.2 460.6,200.7 462.7,199.3 464.8,197.9 467.0,196.5 469.3,195.0 471.6,193.6 474.0,192.2 476.4,190.7 478.9,189.3 481.4,187.9 484.0,186.5 486.6,185.0 489.3,183.6 492.1,182.2 494.9,180.8 497.8,179.3 500.7,177.9 503.6,176.5 506.7,175.0 509.7,173.6 512.9,172.2 516.0,170.8" fill="none" stroke="#e8553a" stroke-width="2"/><polyline points="482.1,255.0 482.1,252.9 482.0,250.7 481.9,248.6 481.7,246.4 481.4,244.3 481.1,242.1 480.8,240.0 480.4,237.9 479.9,235.7 479.4,233.6 478.8,231.4 478.2,229.3 477.5,227.2 476.8,225.0 476.0,222.9 475.2,220.7 474.3,218.6 473.3,216.4 472.3,214.3 471.2,212.2 470.1,210.0 468.9,207.9 467.7,205.7 466.4,203.6 465.1,201.5 463.7,199.3 462.3,197.2 460.8,195.0 459.2,192.9 457.6,190.7 456.0,188.6 454.2,186.5 452.5,184.3 450.6,182.2 448.8,180.0 446.8,177.9 444.8,175.8 442.8,173.6 440.7,171.5 438.6,169.3 436.4,167.2 434.1,165.0 431.8,162.9 429.4,160.8 427.0,158.6 424.5,156.5 422.0,154.3 419.4,152.2 416.8,150.1 414.1,147.9 411.3,145.8 408.5,143.6 405.6,141.5 402.7,139.3 399.8,137.2 396.7,135.1 393.7,132.9 390.5,130.8 387.4,128.6" fill="none" stroke="#2a3bd1" stroke-width="2"/><polyline points="397.9,255.0 397.9,252.9 398.0,250.7 398.1,248.6 398.3,246.4 398.6,244.3 398.9,242.1 399.2,240.0 399.6,237.9 400.1,235.7 400.6,233.6 401.2,231.4 401.8,229.3 402.5,227.2 403.2,225.0 404.0,222.9 404.8,220.7 405.7,218.6 406.7,216.4 407.7,214.3 408.8,212.2 409.9,210.0 411.1,207.9 412.3,205.7 413.6,203.6 414.9,201.5 416.3,199.3 417.7,197.2 419.2,195.0 420.8,192.9 422.4,190.7 424.0,188.6 425.8,186.5 427.5,184.3 429.4,182.2 431.2,180.0 433.2,177.9 435.2,175.8 437.2,173.6 439.3,171.5 441.4,169.3 443.6,167.2 445.9,165.0 448.2,162.9 450.6,160.8 453.0,158.6 455.5,156.5 458.0,154.3 460.6,152.2 463.2,150.1 465.9,147.9 468.7,145.8 471.5,143.6 474.4,141.5 477.3,139.3 480.2,137.2 483.3,135.1 486.3,132.9 489.5,130.8 492.6,128.6" fill="none" stroke="#e8553a" stroke-width="2"/><polyline points="514.9,255.0 514.9,252.1 514.8,249.3 514.6,246.4 514.4,243.6 514.2,240.7 513.9,237.9 513.5,235.0 513.1,232.2 512.7,229.3 512.2,226.4 511.6,223.6 511.0,220.7 510.3,217.9 509.5,215.0 508.8,212.2 507.9,209.3 507.0,206.5 506.1,203.6 505.1,200.7 504.0,197.9 502.9,195.0 501.7,192.2 500.5,189.3 499.2,186.5 497.9,183.6 496.5,180.8 495.0,177.9 493.5,175.0 492.0,172.2 490.4,169.3 488.7,166.5 487.0,163.6 485.2,160.8 483.4,157.9 481.5,155.1 479.6,152.2 477.6,149.3 475.6,146.5 473.5,143.6 471.3,140.8 469.1,137.9 466.9,135.1 464.5,132.2 462.2,129.4 459.7,126.5 457.3,123.6 454.7,120.8 452.2,117.9 449.5,115.1 446.8,112.2 444.1,109.4 441.3,106.5 438.4,103.7 435.5,100.8 432.5,97.9 429.5,95.1 426.4,92.2 423.3,89.4 420.1,86.5" fill="none" stroke="#2a3bd1" stroke-width="2"/><polyline points="365.1,255.0 365.1,252.1 365.2,249.3 365.4,246.4 365.6,243.6 365.8,240.7 366.1,237.9 366.5,235.0 366.9,232.2 367.3,229.3 367.8,226.4 368.4,223.6 369.0,220.7 369.7,217.9 370.5,215.0 371.2,212.2 372.1,209.3 373.0,206.5 373.9,203.6 374.9,200.7 376.0,197.9 377.1,195.0 378.3,192.2 379.5,189.3 380.8,186.5 382.1,183.6 383.5,180.8 385.0,177.9 386.5,175.0 388.0,172.2 389.6,169.3 391.3,166.5 393.0,163.6 394.8,160.8 396.6,157.9 398.5,155.1 400.4,152.2 402.4,149.3 404.4,146.5 406.5,143.6 408.7,140.8 410.9,137.9 413.1,135.1 415.5,132.2 417.8,129.4 420.3,126.5 422.7,123.6 425.3,120.8 427.8,117.9 430.5,115.1 433.2,112.2 435.9,109.4 438.7,106.5 441.6,103.7 444.5,100.8 447.5,97.9 450.5,95.1 453.6,92.2 456.7,89.4 459.9,86.5" fill="none" stroke="#e8553a" stroke-width="2"/><text x="440" y="40" text-anchor="middle" font-weight="bold">w = z²</text><text x="544" y="275" text-anchor="middle">u</text><text x="428" y="70" text-anchor="middle">v</text><path d="M250 150 L300 150" stroke="#1b2160" stroke-width="2"/><polygon points="300,144 312,150 300,156" fill="#1b2160"/></g></svg>
```

## Power series and where they converge

A power series $\sum a_n (z - a)^n$ converges absolutely for $|z - a| < R$ and diverges for $|z - a| > R$, where
$$\frac{1}{R} = \limsup_{n \to \infty} |a_n|^{1/n}$$
(the Cauchy–Hadamard formula; use the ratio test when it is easier). Inside the disc of convergence the series can be differentiated term by term, so its sum is analytic.

The converse is the striking part, which we prove below with Cauchy's formula: **an analytic function equals its Taylor series on the largest open disc around $a$ that stays inside its domain.** So the radius of convergence of the Taylor series at $a$ is the distance from $a$ to the nearest singularity.

This explains a real-analysis puzzle. $\frac{1}{1 + x^2}$ is smooth on all of $\mathbb{R}$, yet its Maclaurin series $1 - x^2 + x^4 - \cdots$ converges only for $|x| < 1$. The culprit is invisible on the real line: the singularities at $z = \pm i$, at distance 1 from the origin. Likewise $\tan z$ has radius $\pi/2$ at $0$.

## Cauchy's theorem and Cauchy's integral formula

For a piecewise smooth curve $\gamma : [a, b] \to \mathbb{C}$, $\int_\gamma f(z)\, dz = \int_a^b f(\gamma(t))\, \gamma'(t)\, dt$. The single most important computation: for the circle $|z - a| = r$ traced once anticlockwise, $z = a + re^{it}$,
$$\oint \frac{dz}{z - a} = \int_0^{2\pi} \frac{ire^{it}}{re^{it}}\, dt = 2\pi i, \qquad \oint (z - a)^n\, dz = 0 \text{ for every other integer } n.$$
(For $n \ne -1$, $(z - a)^n$ has the antiderivative $(z - a)^{n+1}/(n + 1)$ on the circle.) The bound you will use constantly: $\left|\int_\gamma f\, dz\right| \le \max_\gamma |f| \cdot \text{length}(\gamma)$.

**Cauchy's theorem.** If $f$ is analytic on a simply connected domain $D$ and $\gamma$ is a closed curve in $D$, then $\oint_\gamma f(z)\, dz = 0$.

*Proof when $f'$ is continuous and $\gamma$ bounds a region $\Omega \subseteq D$.* Write $f\, dz = (u + iv)(dx + i\, dy) = (u\, dx - v\, dy) + i(v\, dx + u\, dy)$. Green's theorem turns each real line integral into a double integral:
$$\oint_\gamma f\, dz = \iint_\Omega (-v_x - u_y)\, dA + i \iint_\Omega (u_x - v_y)\, dA = 0,$$
since both integrands vanish by CR. ∎ (Goursat's theorem removes the assumption that $f'$ is continuous; we will not need that refinement.)

A consequence: integrals of analytic functions can be **deformed**. If $f$ is analytic between two closed curves, the integrals over them are equal. So any closed curve going once around $a$ gives $\oint \frac{dz}{z - a} = 2\pi i$.

**Cauchy's integral formula.** Let $f$ be analytic on and inside a simple closed curve $\gamma$ (anticlockwise) and $a$ a point inside. Then
$$f(a) = \frac{1}{2\pi i} \oint_\gamma \frac{f(z)}{z - a}\, dz, \qquad f^{(n)}(a) = \frac{n!}{2\pi i} \oint_\gamma \frac{f(z)}{(z - a)^{n+1}}\, dz.$$

*Proof of the first formula.* Shrink $\gamma$ to a small circle $|z - a| = r$; this does not change the integral, because $f(z)/(z - a)$ is analytic between them. Then
$$\oint \frac{f(z)}{z - a}\, dz - 2\pi i f(a) = \oint \frac{f(z) - f(a)}{z - a}\, dz.$$
The integrand is bounded near $a$ (by about $|f'(a)| + 1$ for small $r$), and the circle has length $2\pi r$, so the right side tends to $0$ as $r \to 0$. Since the left side does not depend on $r$, it is $0$. ∎

The derivative formulas come from differentiating under the integral sign in $a$. They also give the Taylor expansion: on a circle $|z - a| = r$ inside the domain, for $|w - a| < r$ expand $\frac{1}{z - w} = \sum_{n \ge 0} \frac{(w - a)^n}{(z - a)^{n+1}}$ (a geometric series that converges uniformly on the circle), substitute into the formula for $f(w)$ and integrate term by term. You get $f(w) = \sum a_n (w - a)^n$ with $a_n = f^{(n)}(a)/n!$, valid on the whole disc.

## Consequences: Liouville, zeros, maximum modulus

**Cauchy's estimate.** If $|f| \le M$ on $|z - a| = R$, the derivative formula and the length bound give
$$|f^{(n)}(a)| \le \frac{n!}{2\pi} \cdot \frac{M}{R^{n+1}} \cdot 2\pi R = \frac{n!\, M}{R^n}.$$

**Liouville's theorem.** A bounded entire function is constant.

*Proof.* If $|f| \le M$ everywhere, then $|f'(a)| \le M/R$ for every $R$. Let $R \to \infty$: $f'(a) = 0$ for all $a$, so $f$ is constant. ∎

**The fundamental theorem of algebra** follows. If a non-constant polynomial $p$ had no root, $1/p$ would be entire, and since $|p(z)| \to \infty$ as $|z| \to \infty$, $1/p$ would be bounded. Liouville makes $1/p$, hence $p$, constant. Contradiction.

**Zeros are isolated.** If $f$ is analytic on a connected open set, not identically zero, and $f(a) = 0$, then $f(z) = (z - a)^m g(z)$ with $g(a) \ne 0$ (take $m$ = the first non-zero Taylor coefficient). By continuity $g \ne 0$ near $a$, so no other zero lies close to $a$. The **identity theorem** follows (stated): two analytic functions on a connected open set that agree on a set with a limit point in that set agree everywhere. So if $f(1/n) = 1/n^2$ for all $n$, then $f(z) = z^2$; and no analytic $f$ on the unit disc has $f(1/n) = (-1)^n/n$, since $f(z) = z$ and $f(z) = -z$ would both be forced along different subsequences.

**Maximum modulus principle.** If $f$ is analytic and non-constant on a connected open set, $|f|$ has no local maximum there. On a closed bounded region, $\max |f|$ is attained on the boundary.

*Proof.* By Cauchy's formula on the circle $|z - a| = r$, $f(a) = \frac{1}{2\pi}\int_0^{2\pi} f(a + re^{it})\, dt$: the value at the centre is the average over the circle. If $|f(a)|$ were a maximum, $|f(a)| \le \frac{1}{2\pi}\int |f(a + re^{it})|\, dt \le |f(a)|$, so equality holds and $|f| = |f(a)|$ on every small circle, that is, on a disc. An analytic function with constant modulus on a disc is constant there (CR applied to $u^2 + v^2 = c$), and by the identity theorem it is constant everywhere. ∎

**Schwarz's lemma** is a favourite TIFR application. If $f$ is analytic on the unit disc, $|f| < 1$ and $f(0) = 0$, then $|f(z)| \le |z|$ and $|f'(0)| \le 1$. *Proof:* $g(z) = f(z)/z$ (with $g(0) = f'(0)$) is analytic. On $|z| = r < 1$, $|g| \le 1/r$, so by maximum modulus $|g| \le 1/r$ on $|z| \le r$. Let $r \to 1$: $|g| \le 1$. ∎

## Laurent series and singularities

Near a point where $f$ is not analytic we cannot use a Taylor series, but on an **annulus** $r < |z - a| < R$ where $f$ is analytic it has a **Laurent series**
$$f(z) = \sum_{n = -\infty}^{\infty} c_n (z - a)^n, \qquad c_n = \frac{1}{2\pi i} \oint \frac{f(z)}{(z - a)^{n+1}}\, dz.$$
The part with negative powers is the **principal part**. The expansion depends on the annulus, and this is where students slip.

**Example.** $f(z) = \frac{1}{(z - 1)(z - 2)} = \frac{1}{z - 2} - \frac{1}{z - 1}$ has three Laurent series about $0$, one for each region in the figure. In $1 < |z| < 2$ we need $|z/2| < 1$ and $|1/z| < 1$:
$$\frac{1}{z - 2} = -\frac{1}{2} \cdot \frac{1}{1 - z/2} = -\sum_{n \ge 0} \frac{z^n}{2^{n+1}}, \qquad -\frac{1}{z - 1} = -\frac{1}{z} \cdot \frac{1}{1 - 1/z} = -\sum_{n \ge 0} \frac{1}{z^{n+1}}.$$

```figure Around 0, the poles at 1 and 2 cut the plane into three regions, and the same function has a different series in each. Only region A gives a Taylor series.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three regions around the origin separated by circles of radius 1 and 2, where 1 over (z minus 1)(z minus 2) has three different Laurent series">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="20" y="15" width="300" height="270" fill="#7c3aed" fill-opacity="0.07"/><circle cx="170" cy="150" r="120" fill="#e8553a" fill-opacity="0.12" stroke="#e8553a" stroke-width="2"/><circle cx="170" cy="150" r="60" fill="#f7f8fe" stroke="#2a3bd1" stroke-width="2"/><circle cx="170" cy="150" r="60" fill="#2a3bd1" fill-opacity="0.14"/><line x1="30" y1="150" x2="310" y2="150" stroke="#64748b"/><line x1="170" y1="22" x2="170" y2="280" stroke="#64748b"/><g stroke="#1b2160" stroke-width="3"><line x1="225" y1="145" x2="235" y2="155"/><line x1="225" y1="155" x2="235" y2="145"/></g><text x="238" y="170">1</text><g stroke="#1b2160" stroke-width="3"><line x1="285" y1="145" x2="295" y2="155"/><line x1="285" y1="155" x2="295" y2="145"/></g><text x="298" y="170">2</text><text x="140" y="128" text-anchor="middle" font-weight="bold" fill="#2a3bd1">A</text><text x="84" y="100" text-anchor="middle" font-weight="bold" fill="#e8553a">B</text><text x="40" y="40" font-weight="bold" fill="#7c3aed">C</text><text x="340" y="70" font-weight="bold" fill="#2a3bd1">A: |z| < 1</text><text x="340" y="92">Σ (1 − 2^−(n+1)) zⁿ, Taylor</text><text x="340" y="145" font-weight="bold" fill="#e8553a">B: 1 < |z| < 2</text><text x="340" y="167">−Σ zⁿ/2ⁿ⁺¹ − Σ 1/zⁿ⁺¹</text><text x="340" y="220" font-weight="bold" fill="#7c3aed">C: |z| > 2</text><text x="340" y="242">Σ (2ⁿ − 1)/zⁿ⁺¹</text><text x="340" y="282" font-size="13" fill="#55608f">sums over n ≥ 0; poles at 1 and 2</text></g></svg>
```

An **isolated singularity** $a$ (where $f$ is analytic on $0 < |z - a| < r$) is

- **removable** if no negative powers appear, e.g. $\frac{\sin z}{z}$ at $0$; then $f$ is bounded near $a$;
- a **pole of order $m$** if the principal part stops at $(z - a)^{-m}$; then $|f| \to \infty$;
- **essential** if infinitely many negative powers appear, e.g. $e^{1/z} = \sum_{n \ge 0} \frac{1}{n!\, z^n}$ at $0$. By the **Casorati–Weierstrass theorem** (stated), near an essential singularity $f$ comes arbitrarily close to every complex value.

Quick test: a pole of order $m$ at $a$ means $(z - a)^m f(z)$ has a non-zero finite limit. If $f = p/q$ with $p(a) \ne 0$ and $q$ having a zero of order $m$, it is a pole of order $m$.

## Residues and the residue theorem

The **residue** $\operatorname{Res}(f, a)$ is the coefficient $c_{-1}$ of the Laurent series at $a$. It is the only coefficient that survives integration around $a$, because $\oint (z - a)^n\, dz = 0$ unless $n = -1$.

**Residue theorem.** If $f$ is analytic inside and on a simple closed curve $\gamma$ (anticlockwise) except at finitely many points $a_1, \dots, a_k$ inside, then
$$\oint_\gamma f(z)\, dz = 2\pi i \sum_{j} \operatorname{Res}(f, a_j).$$

*Proof.* Deform $\gamma$ into small circles around each $a_j$ joined by cuts traversed both ways (the cuts cancel). On each small circle integrate the Laurent series term by term: only $c_{-1}$ contributes, giving $2\pi i\, c_{-1}$. ∎

**Computing residues.**

| Situation | Residue at $a$ |
|---|---|
| simple pole | $\lim_{z \to a} (z - a) f(z)$ |
| $f = p/q$, $p(a) \ne 0$, simple zero of $q$ | $p(a)/q'(a)$ |
| pole of order $m$ | $\dfrac{1}{(m - 1)!} \lim_{z \to a} \dfrac{d^{m-1}}{dz^{m-1}} \big[(z - a)^m f(z)\big]$ |
| essential singularity | read $c_{-1}$ off the Laurent series |

**Worked example 1 (Cauchy's formula).** $\oint_{|z| = 2} \frac{e^z}{(z - 1)^3}\, dz = \frac{2\pi i}{2!} \cdot \frac{d^2}{dz^2} e^z \Big|_{z = 1} = $ **$\pi i e$**.

**Worked example 2.** $\oint_{|z| = 1} \frac{dz}{z^2 (z - 3)}$. Only $z = 0$ is inside, a double pole. $\operatorname{Res} = \frac{d}{dz}\frac{1}{z - 3}\Big|_0 = -\frac{1}{9}$. Answer **$-2\pi i/9$**.

**Worked example 3 (essential singularity).** $\oint_{|z| = 1} z\, e^{1/z}\, dz$. Expand: $z e^{1/z} = z + 1 + \frac{1}{2z} + \frac{1}{6z^2} + \cdots$, so the residue is $\frac12$ and the integral is **$\pi i$**.

## Real integrals by residues

Three patterns cover almost every exam question.

### Pattern 1: rational functions over the whole line

If $p/q$ is rational, $q$ has no real zeros and $\deg q \ge \deg p + 2$, close the real segment $[-R, R]$ with the upper semicircle $C_R$. On $C_R$ the integrand is $O(1/R^2)$ and the arc has length $\pi R$, so its integral tends to $0$. Then $\int_{-\infty}^\infty \frac{p}{q}\, dx = 2\pi i \sum_{\text{upper half plane}} \operatorname{Res}$.

```figure The contour for the integral of 1/(1 + x⁴): the segment from −R to R plus the arc. Two poles lie inside, two below. The arc integral is at most its length πR times the maximum of the integrand, 1/(R⁴ − 1).
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Semicircular contour in the upper half plane enclosing two of the four poles of 1 over 1 plus z to the fourth">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="40" y1="210" x2="520" y2="210" stroke="#64748b"/><line x1="280" y1="282" x2="280" y2="30" stroke="#64748b"/><path d="M130 210 L430 210 A150 150 0 0 0 130 210" fill="#2a3bd1" fill-opacity="0.06" stroke="#2a3bd1" stroke-width="3"/><polygon points="350,204 362,210 350,216" fill="#2a3bd1"/><polygon points="344.6,74.1 358.0,74.9 352.0,85.3" fill="#2a3bd1"/><g stroke="#e8553a" stroke-width="3"><line x1="341.2" y1="136.8" x2="353.2" y2="148.8"/><line x1="341.2" y1="148.8" x2="353.2" y2="136.8"/></g><g stroke="#e8553a" stroke-width="3"><line x1="206.8" y1="136.8" x2="218.8" y2="148.8"/><line x1="206.8" y1="148.8" x2="218.8" y2="136.8"/></g><g stroke="#64748b" stroke-width="3"><line x1="206.8" y1="271.2" x2="218.8" y2="283.2"/><line x1="206.8" y1="283.2" x2="218.8" y2="271.2"/></g><g stroke="#64748b" stroke-width="3"><line x1="341.2" y1="271.2" x2="353.2" y2="283.2"/><line x1="341.2" y1="283.2" x2="353.2" y2="271.2"/></g><text x="347" y="168" text-anchor="middle">e^(iπ/4)</text><text x="213" y="168" text-anchor="middle">e^(3iπ/4)</text><text x="198" y="282" text-anchor="end">outside</text><text x="362" y="282" text-anchor="start">outside</text><text x="130" y="230" text-anchor="middle">−R</text><text x="430" y="230" text-anchor="middle">R</text><text x="402" y="52" fill="#2a3bd1">on the arc C_R:</text><text x="402" y="74" fill="#2a3bd1">|∫| ≤ πR/(R⁴−1) → 0</text><text x="300" y="232" fill="#2a3bd1">the real integral</text></g></svg>
```

**Worked example 4.** $\int_{-\infty}^\infty \frac{dx}{1 + x^4}$. The poles in the upper half plane are $\alpha = e^{i\pi/4}$ and $\beta = e^{3i\pi/4}$. At a simple zero $a$ of $z^4 + 1$, $\operatorname{Res} = \frac{1}{4a^3} = \frac{a}{4a^4} = -\frac{a}{4}$, using $a^4 = -1$. So
$$\int = 2\pi i \cdot \left(-\frac{\alpha + \beta}{4}\right) = 2\pi i \cdot \left(-\frac{i\sqrt2}{4}\right) = \frac{\pi}{\sqrt2},$$
since $\alpha + \beta = i\sqrt2$. **Answer $\pi/\sqrt2 \approx 2.2214$.**

**Worked example 5 (double pole).** $\int_{-\infty}^\infty \frac{dx}{(1 + x^2)^2}$. The pole $z = i$ has order 2. $\operatorname{Res} = \frac{d}{dz} \frac{1}{(z + i)^2}\Big|_{i} = \frac{-2}{(2i)^3} = -\frac{i}{4}$. Integral $= 2\pi i \cdot (-\frac{i}{4}) = $ **$\pi/2$**.

### Pattern 2: trigonometric integrals over a full period

For $\int_0^{2\pi} R(\cos\theta, \sin\theta)\, d\theta$, put $z = e^{i\theta}$: $\cos\theta = \frac{z + z^{-1}}{2}$, $\sin\theta = \frac{z - z^{-1}}{2i}$, $d\theta = \frac{dz}{iz}$, and integrate over $|z| = 1$.

**Worked example 6.** $\int_0^{2\pi} \frac{d\theta}{5 + 4\cos\theta} = \oint_{|z|=1} \frac{1}{5 + 2(z + z^{-1})} \cdot \frac{dz}{iz} = \oint \frac{dz}{i(2z + 1)(z + 2)}$. Only $z = -\frac12$ is inside, with residue $\frac{1}{i \cdot 2 \cdot \frac32} = \frac{1}{3i}$. Answer $2\pi i \cdot \frac{1}{3i} = $ **$2\pi/3$**. (In general $\int_0^{2\pi} \frac{d\theta}{a + b\cos\theta} = \frac{2\pi}{\sqrt{a^2 - b^2}}$ for $a > |b|$; here $\sqrt{25 - 16} = 3$.)

### Pattern 3: Fourier-type integrals with $\cos$ or $\sin$

Write $\cos x = \operatorname{Re} e^{ix}$ and use $e^{iz}$, which satisfies $|e^{iz}| = e^{-y} \le 1$ in the upper half plane. (Never use $\cos z$ itself: it grows like $e^{|y|}/2$.)

**Worked example 7.** $\int_{-\infty}^\infty \frac{\cos x}{x^2 + 1}\, dx = \operatorname{Re} \left[2\pi i \operatorname{Res}_{z = i} \frac{e^{iz}}{z^2 + 1}\right] = \operatorname{Re}\left[2\pi i \cdot \frac{e^{-1}}{2i}\right] = $ **$\pi/e$**. The arc integral is at most $\frac{\pi R}{R^2 - 1} \to 0$.

**Worked example 8 (indented contour).** $\int_0^\infty \frac{\sin x}{x}\, dx$. Integrate $e^{iz}/z$ along $[-R, -\varepsilon]$, a small upper semicircle of radius $\varepsilon$ around $0$ traversed clockwise, $[\varepsilon, R]$, and the big arc. No poles are inside, so the total is $0$. The big arc tends to $0$ by **Jordan's lemma** (stated: $\int_{C_R} e^{iz} g(z)\, dz \to 0$ when $\max_{C_R}|g| \to 0$). On the small semicircle $\frac{e^{iz}}{z} = \frac1z + (\text{bounded})$, so its integral tends to $-\pi i$ (half of $2\pi i$, with a minus sign for clockwise). Hence $\int_{-\infty}^\infty \frac{e^{ix}}{x}\, dx = \pi i$ as a principal value; taking imaginary parts, $\int_{-\infty}^\infty \frac{\sin x}{x}\, dx = \pi$, and by evenness **$\int_0^\infty \frac{\sin x}{x}\, dx = \pi/2$**.

## Counting zeros: the argument principle and Rouché

**Argument principle.** If $f$ is analytic inside and on $\gamma$ except for poles, with no zeros or poles on $\gamma$, then
$$\frac{1}{2\pi i} \oint_\gamma \frac{f'(z)}{f(z)}\, dz = Z - P,$$
the number of zeros minus the number of poles inside, counted with multiplicity. *Proof:* near a zero of order $m$, $f = (z - a)^m g$ gives $\frac{f'}{f} = \frac{m}{z - a} + \frac{g'}{g}$, a residue of $m$; a pole of order $m$ gives $-m$. Apply the residue theorem. ∎

**Rouché's theorem.** If $f$ and $g$ are analytic inside and on $\gamma$ and $|g| < |f|$ on $\gamma$, then $f$ and $f + g$ have the same number of zeros inside $\gamma$.

*Proof.* For $0 \le t \le 1$, $|f + tg| \ge |f| - |g| > 0$ on $\gamma$, so $N(t) = \frac{1}{2\pi i}\oint \frac{(f + tg)'}{f + tg}\, dz$ is defined, is a continuous function of $t$, and is an integer by the argument principle. A continuous integer-valued function on $[0, 1]$ is constant, so $N(0) = N(1)$. ∎

**Worked example 9 (TIFR style).** How many zeros does $p(z) = z^4 - 6z + 3$ have in $|z| < 1$ and in $1 < |z| < 2$?

- On $|z| = 1$: take $f = -6z$, $g = z^4 + 3$. Then $|g| \le 1 + 3 = 4 < 6 = |f|$, and $-6z$ has one zero inside. So **one zero** in $|z| < 1$.
- On $|z| = 2$: take $f = z^4$, $g = -6z + 3$. Then $|g| \le 12 + 3 = 15 < 16 = |f|$, so all **four** zeros lie in $|z| < 2$.
- No zero lies on $|z| = 1$ (there $|p| \ge 6 - 4 > 0$), so **three zeros** lie in $1 < |z| < 2$.

A numerical check of the roots gives moduli $0.511$, $1.604$, $1.912$, $1.912$, as predicted.

## Shortcuts and traps

- **CR is necessary, not sufficient,** unless the partial derivatives are continuous. For quick yes/no questions, functions built from $\bar z$, $|z|$, $\operatorname{Re} z$ or $\operatorname{Im} z$ are almost never analytic.
- **Harmonic conjugate in two lines:** integrate $v_y = u_x$ in $y$, then fix the function of $x$ with $v_x = -u_y$. For $u = x^2 - y^2 + 2x$: $v = 2xy + 2y + c$, so $f = z^2 + 2z + ic$.
- **Radius of convergence = distance to the nearest singularity,** including complex ones you cannot see on the real line.
- **Orientation and location:** only poles **inside** the contour count, and clockwise contours flip the sign. Draw the poles before computing anything.
- **Residue at a simple pole of $p/q$ is $p/q'$.** It is the fastest formula in the subject.
- **Trap:** using $\cos z$ or $\sin z$ on a semicircle. Replace with $e^{iz}$ and take real or imaginary parts at the end.
- **Trap:** a Laurent series must match the annulus. "Residue at 0" uses the series valid on $0 < |z| < r$, not the one on some outer annulus.
- **Trap:** a removable singularity has residue $0$, but residue $0$ does not mean removable: $1/z^2$ has residue $0$ at a double pole.
- **Rouché recipe:** pick the single largest term on the circle as $f$, bound everything else by the triangle inequality, and check strict inequality.
- **Entire and bounded means constant;** entire with $|f(z)| \le A|z|^n + B$ means a polynomial of degree at most $n$ (Cauchy's estimate with large $R$ kills higher coefficients).

## Test yourself

<details><summary>1. Where is f(z) = x² + i y² complex differentiable? Is it analytic anywhere?</summary>

$u = x^2$, $v = y^2$. CR: $u_x = 2x = v_y = 2y$ and $u_y = 0 = -v_x = 0$. So $f$ is differentiable exactly on the line $y = x$, and **analytic nowhere**, since a line contains no open set.
</details>

<details><summary>2. Find the radius of convergence of the Taylor series of 1/(z² + 4) about z = 1.</summary>

The singularities are $\pm 2i$, both at distance $|1 - 2i| = \sqrt5$ from $1$. **Radius $\sqrt5$.**
</details>

<details><summary>3. Evaluate the integral of e^z / z^4 around the unit circle, anticlockwise.</summary>

By the derivative formula, $\oint \frac{e^z}{z^4}\, dz = \frac{2\pi i}{3!} (e^z)'''|_0 = \frac{2\pi i}{6} = $ **$\pi i/3$**. (Equivalently, the residue is the coefficient of $z^3$ in $e^z$, which is $1/6$.)
</details>

<details><summary>4. Evaluate the integral from minus infinity to infinity of x² / (x⁴ + 1).</summary>

At a pole $a$ of $z^4 + 1$, $\operatorname{Res} \frac{z^2}{z^4 + 1} = \frac{a^2}{4a^3} = \frac{1}{4a}$. For $\alpha = e^{i\pi/4}$, $\beta = e^{3i\pi/4}$: $\frac{1}{4}(e^{-i\pi/4} + e^{-3i\pi/4}) = -\frac{i\sqrt2}{4}$. Times $2\pi i$: **$\pi/\sqrt2$**, the same as $\int \frac{dx}{1 + x^4}$ (substitute $x \to 1/x$ to see why).
</details>

<details><summary>5. An entire function satisfies |f(z)| ≤ 5 + |z|^(1/2) for all z. What can f be?</summary>

**A constant.** Cauchy's estimate on $|z| = R$ gives $|f'(0)| \le (5 + \sqrt R)/R \to 0$, and the same at any centre $a$ (with $|f| \le 5 + \sqrt{R + |a|}$ on that circle). So $f' \equiv 0$.
</details>

<details><summary>6. How many zeros does z⁵ + 7z + 1 have in the annulus 1 < |z| < 2?</summary>

On $|z| = 1$: $|7z| = 7 > |z^5 + 1| \le 2$, so **1** zero inside $|z| < 1$. On $|z| = 2$: $|z^5| = 32 > |7z + 1| \le 15$, so all **5** inside $|z| < 2$. None on $|z| = 1$, so **4** zeros in the annulus.
</details>

<details><summary>7. Classify the singularity at 0 of (1 − cos z)/z³ and find its residue.</summary>

$1 - \cos z = \frac{z^2}{2} - \frac{z^4}{24} + \cdots$, so the function is $\frac{1}{2z} - \frac{z}{24} + \cdots$: a **simple pole** with **residue $1/2$**.
</details>
