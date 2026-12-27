---
slug: polynomials-inequalities
title: Polynomials and inequalities: roots, Vieta, irreducibility, AM–GM, Cauchy–Schwarz and Jensen
subject: Mathematics
unit: Algebra
exams: tifr, isi-cmi, cmi, imsc, iit-jee
level: School to exam level
summary: Get information about roots without solving (remainder and factor theorems, Vieta's formulas, Newton's sums, rational roots, multiple roots), prove a polynomial irreducible over the rationals with Eisenstein's criterion and reduction mod p, and prove and apply AM–GM, Cauchy–Schwarz and Jensen, with full proofs and the problems JEE, ISI, CMI and NBHM set.
refs:
  - MIT OpenCourseWare 18.701: Algebra I (Michael Artin) | https://ocw.mit.edu/courses/18-701-algebra-i-fall-2010/
  - Wikipedia: Vieta's formulas | https://en.wikipedia.org/wiki/Vieta%27s_formulas
  - Wikipedia: Eisenstein's criterion | https://en.wikipedia.org/wiki/Eisenstein%27s_criterion
  - Wikipedia: Inequality of arithmetic and geometric means | https://en.wikipedia.org/wiki/Inequality_of_arithmetic_and_geometric_means
---

## Answers without solving

Here is a cubic you cannot solve by hand in any pleasant way: $x^3 - 2x^2 + 3x - 5 = 0$. Call its roots $\alpha, \beta, \gamma$. What is $\alpha^2 + \beta^2 + \gamma^2$?

You do not need the roots. If the cubic factors as $(x - \alpha)(x - \beta)(x - \gamma)$, multiplying out gives $x^3 - (\alpha + \beta + \gamma)x^2 + (\alpha\beta + \beta\gamma + \gamma\alpha)x - \alpha\beta\gamma$. Matching coefficients, $\alpha + \beta + \gamma = 2$ and $\alpha\beta + \beta\gamma + \gamma\alpha = 3$. Then

$$\alpha^2 + \beta^2 + \gamma^2 = (\alpha + \beta + \gamma)^2 - 2(\alpha\beta + \beta\gamma + \gamma\alpha) = 4 - 6 = -2.$$

A sum of three squares came out **negative**. So the roots cannot all be real: there must be a pair of complex conjugate roots. We learned a structural fact about the roots without finding a single one.

That is the spirit of the first half of this lesson: extract information from coefficients. The second half is about inequalities, which are the other half of the "algebra" syllabus at ISI and CMI, and which often meet polynomials (the roots of a polynomial with all real roots satisfy AM–GM in their coefficients, for instance). Quadratics and complex numbers are treated separately in [Complex numbers and quadratics](/lessons/complex-numbers-quadratics), and polynomial rings over general fields in [Rings, ideals and fields](/lessons/rings-ideals-fields).

## Division, remainders and roots

Fix a field $F$ ($\mathbb{Q}$, $\mathbb{R}$, $\mathbb{C}$ or $\mathbb{Z}_p$). For polynomials $f, g$ with $g \ne 0$ there are unique $q, r$ with $f = qg + r$ and $\deg r < \deg g$ (long division).

**Remainder theorem.** The remainder of $f(x)$ on division by $x - a$ is $f(a)$. *Proof:* $f(x) = (x - a)q(x) + r$ with $r$ a constant; put $x = a$. **Factor theorem:** $(x - a) \mid f$ if and only if $f(a) = 0$.

**At most $d$ roots.** A nonzero polynomial of degree $d$ over a field has at most $d$ roots. *Proof by induction:* if $f(a) = 0$, then $f = (x - a)g$ with $\deg g = d - 1$; another root $b \ne a$ gives $(b - a)g(b) = 0$, and since $b - a \ne 0$ is invertible, $g(b) = 0$. ∎

**Identity principle.** If two polynomials of degree at most $d$ agree at $d + 1$ points, they are equal, because their difference has too many roots. This is how you prove polynomial identities by checking a few values.

**Remainders by larger divisors.** To find the remainder of $f$ on division by a quadratic with distinct roots $a, b$, write $f = q(x)(x - a)(x - b) + (cx + e)$ and substitute $x = a, b$. For example $x^{100} \div (x^2 - 3x + 2)$: roots 1 and 2 give $c + e = 1$, $2c + e = 2^{100}$, so the remainder is $(2^{100} - 1)x + (2 - 2^{100})$.

### Multiple roots and the derivative

$r$ is a **multiple root** of $f$ (meaning $(x - r)^2 \mid f$) if and only if $f(r) = f'(r) = 0$.

*Proof.* If $f = (x - r)^2 g$, then $f' = (x - r)\big(2g + (x - r)g'\big)$, which vanishes at $r$. Conversely, if $f(r) = 0$, write $f = (x - r)g$; then $f' = g + (x - r)g'$, so $f'(r) = g(r)$. If this is 0, $(x - r) \mid g$. ∎

```figure A double root is where the graph touches the axis without crossing. There f and f′ vanish together. At the simple root x = −2 the graph crosses and f′ is not zero.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graph of x minus 1 squared times x plus 2, crossing the axis at minus 2 and touching it at 1, with its derivative dashed, which also vanishes at 1">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="60" y1="150" x2="560.0" y2="150" stroke="#1b2160" stroke-width="1.5"/>
<line x1="360" y1="198" x2="360" y2="24.0" stroke="#1b2160" stroke-width="1"/>
<polyline points="88.0,269.6 89.0,267.3 90.0,265.0 91.0,262.7 92.0,260.5 93.0,258.3 94.0,256.1 95.0,253.9 96.0,251.8 97.0,249.6 98.0,247.5 99.0,245.4 100.0,243.3 101.0,241.2 102.0,239.2 103.0,237.2 104.0,235.2 105.0,233.2 106.0,231.2 107.0,229.3 108.0,227.3 109.0,225.4 110.0,223.5 111.0,221.6 112.0,219.8 113.0,217.9 114.0,216.1 115.0,214.3 116.0,212.5 117.0,210.7 118.0,208.9 119.0,207.2 120.0,205.5 121.0,203.8 122.0,202.1 123.0,200.4 124.0,198.8 125.0,197.1 126.0,195.5 127.0,193.9 128.0,192.3 129.0,190.8 130.0,189.2 131.0,187.7 132.0,186.1 133.0,184.6 134.0,183.2 135.0,181.7 136.0,180.2 137.0,178.8 138.0,177.4 139.0,176.0 140.0,174.6 141.0,173.2 142.0,171.8 143.0,170.5 144.0,169.2 145.0,167.9 146.0,166.6 147.0,165.3 148.0,164.0 149.0,162.8 150.0,161.5 151.0,160.3 152.0,159.1 153.0,157.9 154.0,156.7 155.0,155.6 156.0,154.4 157.0,153.3 158.0,152.2 159.0,151.1 160.0,150.0 161.0,148.9 162.0,147.9 163.0,146.8 164.0,145.8 165.0,144.8 166.0,143.8 167.0,142.8 168.0,141.8 169.0,140.9 170.0,139.9 171.0,139.0 172.0,138.1 173.0,137.2 174.0,136.3 175.0,135.4 176.0,134.5 177.0,133.7 178.0,132.8 179.0,132.0 180.0,131.2 181.0,130.4 182.0,129.6 183.0,128.8 184.0,128.1 185.0,127.3 186.0,126.6 187.0,125.9 188.0,125.1 189.0,124.4 190.0,123.8 191.0,123.1 192.0,122.4 193.0,121.8 194.0,121.1 195.0,120.5 196.0,119.9 197.0,119.3 198.0,118.7 199.0,118.1 200.0,117.6 201.0,117.0 202.0,116.5 203.0,115.9 204.0,115.4 205.0,114.9 206.0,114.4 207.0,113.9 208.0,113.4 209.0,113.0 210.0,112.5 211.0,112.1 212.0,111.6 213.0,111.2 214.0,110.8 215.0,110.4 216.0,110.0 217.0,109.6 218.0,109.2 219.0,108.9 220.0,108.5 221.0,108.2 222.0,107.9 223.0,107.5 224.0,107.2 225.0,106.9 226.0,106.6 227.0,106.4 228.0,106.1 229.0,105.8 230.0,105.6 231.0,105.3 232.0,105.1 233.0,104.9 234.0,104.6 235.0,104.4 236.0,104.2 237.0,104.1 238.0,103.9 239.0,103.7 240.0,103.5 241.0,103.4 242.0,103.2 243.0,103.1 244.0,103.0 245.0,102.9 246.0,102.7 247.0,102.6 248.0,102.5 249.0,102.5 250.0,102.4 251.0,102.3 252.0,102.2 253.0,102.2 254.0,102.1 255.0,102.1 256.0,102.1 257.0,102.0 258.0,102.0 259.0,102.0 260.0,102.0 261.0,102.0 262.0,102.0 263.0,102.0 264.0,102.1 265.0,102.1 266.0,102.1 267.0,102.2 268.0,102.2 269.0,102.3 270.0,102.3 271.0,102.4 272.0,102.5 273.0,102.6 274.0,102.7 275.0,102.8 276.0,102.9 277.0,103.0 278.0,103.1 279.0,103.2 280.0,103.3 281.0,103.5 282.0,103.6 283.0,103.8 284.0,103.9 285.0,104.1 286.0,104.2 287.0,104.4 288.0,104.6 289.0,104.7 290.0,104.9 291.0,105.1 292.0,105.3 293.0,105.5 294.0,105.7 295.0,105.9 296.0,106.1 297.0,106.3 298.0,106.5 299.0,106.8 300.0,107.0 301.0,107.2 302.0,107.5 303.0,107.7 304.0,107.9 305.0,108.2 306.0,108.4 307.0,108.7 308.0,109.0 309.0,109.2 310.0,109.5 311.0,109.8 312.0,110.0 313.0,110.3 314.0,110.6 315.0,110.9 316.0,111.2 317.0,111.5 318.0,111.8 319.0,112.1 320.0,112.4 321.0,112.7 322.0,113.0 323.0,113.3 324.0,113.6 325.0,113.9 326.0,114.2 327.0,114.6 328.0,114.9 329.0,115.2 330.0,115.5 331.0,115.9 332.0,116.2 333.0,116.5 334.0,116.9 335.0,117.2 336.0,117.5 337.0,117.9 338.0,118.2 339.0,118.6 340.0,118.9 341.0,119.2 342.0,119.6 343.0,119.9 344.0,120.3 345.0,120.6 346.0,121.0 347.0,121.3 348.0,121.7 349.0,122.1 350.0,122.4 351.0,122.8 352.0,123.1 353.0,123.5 354.0,123.8 355.0,124.2 356.0,124.6 357.0,124.9 358.0,125.3 359.0,125.6 360.0,126.0 361.0,126.4 362.0,126.7 363.0,127.1 364.0,127.4 365.0,127.8 366.0,128.2 367.0,128.5 368.0,128.9 369.0,129.2 370.0,129.6 371.0,129.9 372.0,130.3 373.0,130.7 374.0,131.0 375.0,131.4 376.0,131.7 377.0,132.1 378.0,132.4 379.0,132.8 380.0,133.1 381.0,133.4 382.0,133.8 383.0,134.1 384.0,134.5 385.0,134.8 386.0,135.1 387.0,135.5 388.0,135.8 389.0,136.1 390.0,136.5 391.0,136.8 392.0,137.1 393.0,137.4 394.0,137.8 395.0,138.1 396.0,138.4 397.0,138.7 398.0,139.0 399.0,139.3 400.0,139.6 401.0,139.9 402.0,140.2 403.0,140.5 404.0,140.8 405.0,141.1 406.0,141.4 407.0,141.7 408.0,142.0 409.0,142.2 410.0,142.5 411.0,142.8 412.0,143.0 413.0,143.3 414.0,143.6 415.0,143.8 416.0,144.1 417.0,144.3 418.0,144.5 419.0,144.8 420.0,145.0 421.0,145.2 422.0,145.5 423.0,145.7 424.0,145.9 425.0,146.1 426.0,146.3 427.0,146.5 428.0,146.7 429.0,146.9 430.0,147.1 431.0,147.3 432.0,147.4 433.0,147.6 434.0,147.8 435.0,147.9 436.0,148.1 437.0,148.2 438.0,148.4 439.0,148.5 440.0,148.7 441.0,148.8 442.0,148.9 443.0,149.0 444.0,149.1 445.0,149.2 446.0,149.3 447.0,149.4 448.0,149.5 449.0,149.6 450.0,149.7 451.0,149.7 452.0,149.8 453.0,149.8 454.0,149.9 455.0,149.9 456.0,149.9 457.0,150.0 458.0,150.0 459.0,150.0 460.0,150.0 461.0,150.0 462.0,150.0 463.0,150.0 464.0,149.9 465.0,149.9 466.0,149.9 467.0,149.8 468.0,149.8 469.0,149.7 470.0,149.6 471.0,149.5 472.0,149.5 473.0,149.4 474.0,149.3 475.0,149.1 476.0,149.0 477.0,148.9 478.0,148.8 479.0,148.6 480.0,148.5 481.0,148.3 482.0,148.1 483.0,147.9 484.0,147.8 485.0,147.6 486.0,147.4 487.0,147.1 488.0,146.9 489.0,146.7 490.0,146.4 491.0,146.2 492.0,145.9 493.0,145.6 494.0,145.4 495.0,145.1 496.0,144.8 497.0,144.5 498.0,144.1 499.0,143.8 500.0,143.5 501.0,143.1 502.0,142.8 503.0,142.4 504.0,142.0 505.0,141.6 506.0,141.2 507.0,140.8 508.0,140.4 509.0,139.9 510.0,139.5 511.0,139.0 512.0,138.6 513.0,138.1 514.0,137.6 515.0,137.1 516.0,136.6 517.0,136.1 518.0,135.5 519.0,135.0 520.0,134.4 521.0,133.9 522.0,133.3 523.0,132.7 524.0,132.1 525.0,131.5 526.0,130.9 527.0,130.2 528.0,129.6 529.0,128.9 530.0,128.2 531.0,127.6 532.0,126.9 533.0,126.1 534.0,125.4 535.0,124.7 536.0,123.9 537.0,123.2 538.0,122.4 539.0,121.6 540.0,120.8 541.0,120.0 542.0,119.2 543.0,118.3 544.0,117.5 545.0,116.6 546.0,115.7 547.0,114.8 548.0,113.9 549.0,113.0 550.0,112.1" fill="none" stroke="#2a3bd1" stroke-width="2.5" />
<polyline points="148.0,24.2 149.0,25.7 150.0,27.2 151.0,28.7 152.0,30.2 153.0,31.7 154.0,33.2 155.0,34.7 156.0,36.2 157.0,37.6 158.0,39.1 159.0,40.6 160.0,42.0 161.0,43.4 162.0,44.9 163.0,46.3 164.0,47.7 165.0,49.1 166.0,50.5 167.0,51.9 168.0,53.3 169.0,54.7 170.0,56.0 171.0,57.4 172.0,58.8 173.0,60.1 174.0,61.5 175.0,62.8 176.0,64.1 177.0,65.4 178.0,66.8 179.0,68.1 180.0,69.4 181.0,70.7 182.0,71.9 183.0,73.2 184.0,74.5 185.0,75.8 186.0,77.0 187.0,78.3 188.0,79.5 189.0,80.7 190.0,82.0 191.0,83.2 192.0,84.4 193.0,85.6 194.0,86.8 195.0,88.0 196.0,89.2 197.0,90.4 198.0,91.5 199.0,92.7 200.0,93.8 201.0,95.0 202.0,96.1 203.0,97.3 204.0,98.4 205.0,99.5 206.0,100.6 207.0,101.7 208.0,102.8 209.0,103.9 210.0,105.0 211.0,106.1 212.0,107.1 213.0,108.2 214.0,109.3 215.0,110.3 216.0,111.4 217.0,112.4 218.0,113.4 219.0,114.4 220.0,115.4 221.0,116.4 222.0,117.4 223.0,118.4 224.0,119.4 225.0,120.4 226.0,121.4 227.0,122.3 228.0,123.3 229.0,124.2 230.0,125.2 231.0,126.1 232.0,127.0 233.0,127.9 234.0,128.8 235.0,129.8 236.0,130.6 237.0,131.5 238.0,132.4 239.0,133.3 240.0,134.2 241.0,135.0 242.0,135.9 243.0,136.7 244.0,137.6 245.0,138.4 246.0,139.2 247.0,140.0 248.0,140.8 249.0,141.6 250.0,142.4 251.0,143.2 252.0,144.0 253.0,144.8 254.0,145.6 255.0,146.3 256.0,147.1 257.0,147.8 258.0,148.5 259.0,149.3 260.0,150.0 261.0,150.7 262.0,151.4 263.0,152.1 264.0,152.8 265.0,153.5 266.0,154.2 267.0,154.9 268.0,155.5 269.0,156.2 270.0,156.8 271.0,157.5 272.0,158.1 273.0,158.8 274.0,159.4 275.0,160.0 276.0,160.6 277.0,161.2 278.0,161.8 279.0,162.4 280.0,163.0 281.0,163.5 282.0,164.1 283.0,164.7 284.0,165.2 285.0,165.8 286.0,166.3 287.0,166.8 288.0,167.3 289.0,167.9 290.0,168.4 291.0,168.9 292.0,169.4 293.0,169.8 294.0,170.3 295.0,170.8 296.0,171.3 297.0,171.7 298.0,172.2 299.0,172.6 300.0,173.0 301.0,173.5 302.0,173.9 303.0,174.3 304.0,174.7 305.0,175.1 306.0,175.5 307.0,175.9 308.0,176.3 309.0,176.6 310.0,177.0 311.0,177.4 312.0,177.7 313.0,178.0 314.0,178.4 315.0,178.7 316.0,179.0 317.0,179.3 318.0,179.6 319.0,179.9 320.0,180.2 321.0,180.5 322.0,180.8 323.0,181.1 324.0,181.3 325.0,181.6 326.0,181.8 327.0,182.1 328.0,182.3 329.0,182.5 330.0,182.8 331.0,183.0 332.0,183.2 333.0,183.4 334.0,183.6 335.0,183.8 336.0,183.9 337.0,184.1 338.0,184.3 339.0,184.4 340.0,184.6 341.0,184.7 342.0,184.8 343.0,185.0 344.0,185.1 345.0,185.2 346.0,185.3 347.0,185.4 348.0,185.5 349.0,185.6 350.0,185.6 351.0,185.7 352.0,185.8 353.0,185.8 354.0,185.9 355.0,185.9 356.0,185.9 357.0,186.0 358.0,186.0 359.0,186.0 360.0,186.0 361.0,186.0 362.0,186.0 363.0,186.0 364.0,185.9 365.0,185.9 366.0,185.9 367.0,185.8 368.0,185.8 369.0,185.7 370.0,185.6 371.0,185.6 372.0,185.5 373.0,185.4 374.0,185.3 375.0,185.2 376.0,185.1 377.0,185.0 378.0,184.8 379.0,184.7 380.0,184.6 381.0,184.4 382.0,184.3 383.0,184.1 384.0,183.9 385.0,183.8 386.0,183.6 387.0,183.4 388.0,183.2 389.0,183.0 390.0,182.8 391.0,182.5 392.0,182.3 393.0,182.1 394.0,181.8 395.0,181.6 396.0,181.3 397.0,181.1 398.0,180.8 399.0,180.5 400.0,180.2 401.0,179.9 402.0,179.6 403.0,179.3 404.0,179.0 405.0,178.7 406.0,178.4 407.0,178.0 408.0,177.7 409.0,177.4 410.0,177.0 411.0,176.6 412.0,176.3 413.0,175.9 414.0,175.5 415.0,175.1 416.0,174.7 417.0,174.3 418.0,173.9 419.0,173.5 420.0,173.0 421.0,172.6 422.0,172.2 423.0,171.7 424.0,171.3 425.0,170.8 426.0,170.3 427.0,169.8 428.0,169.4 429.0,168.9 430.0,168.4 431.0,167.9 432.0,167.3 433.0,166.8 434.0,166.3 435.0,165.8 436.0,165.2 437.0,164.7 438.0,164.1 439.0,163.5 440.0,163.0 441.0,162.4 442.0,161.8 443.0,161.2 444.0,160.6 445.0,160.0 446.0,159.4 447.0,158.8 448.0,158.1 449.0,157.5 450.0,156.8 451.0,156.2 452.0,155.5 453.0,154.9 454.0,154.2 455.0,153.5 456.0,152.8 457.0,152.1 458.0,151.4 459.0,150.7 460.0,150.0 461.0,149.3 462.0,148.5 463.0,147.8 464.0,147.1 465.0,146.3 466.0,145.6 467.0,144.8 468.0,144.0 469.0,143.2 470.0,142.4 471.0,141.6 472.0,140.8 473.0,140.0 474.0,139.2 475.0,138.4 476.0,137.6 477.0,136.7 478.0,135.9 479.0,135.0 480.0,134.2 481.0,133.3 482.0,132.4 483.0,131.5 484.0,130.6 485.0,129.8 486.0,128.8 487.0,127.9 488.0,127.0 489.0,126.1 490.0,125.2 491.0,124.2 492.0,123.3 493.0,122.3 494.0,121.4 495.0,120.4 496.0,119.4 497.0,118.4 498.0,117.4 499.0,116.4 500.0,115.4 501.0,114.4 502.0,113.4 503.0,112.4 504.0,111.4 505.0,110.3 506.0,109.3 507.0,108.2 508.0,107.1 509.0,106.1 510.0,105.0 511.0,103.9 512.0,102.8 513.0,101.7 514.0,100.6 515.0,99.5 516.0,98.4 517.0,97.3 518.0,96.1 519.0,95.0 520.0,93.8 521.0,92.7 522.0,91.5 523.0,90.4 524.0,89.2 525.0,88.0 526.0,86.8 527.0,85.6 528.0,84.4 529.0,83.2 530.0,82.0 531.0,80.7 532.0,79.5 533.0,78.3 534.0,77.0 535.0,75.8 536.0,74.5 537.0,73.2 538.0,71.9 539.0,70.7 540.0,69.4 541.0,68.1 542.0,66.8 543.0,65.4 544.0,64.1 545.0,62.8 546.0,61.5 547.0,60.1 548.0,58.8 549.0,57.4 550.0,56.0" fill="none" stroke="#e8553a" stroke-width="2.5" stroke-dasharray="7 5"/>
<circle cx="460" cy="150" r="5" fill="#15803d"/>
<circle cx="160" cy="150" r="5" fill="#1b2160"/>
<text x="160" y="170" text-anchor="middle">-2</text>
<text x="260" y="170" text-anchor="middle">-1</text>
<text x="460" y="170" text-anchor="middle">1</text>
<text x="540" y="192" text-anchor="end" fill="#15803d">double root at 1:</text>
<text x="540" y="210" text-anchor="end" fill="#15803d">f(1) = f′(1) = 0</text>
<text x="300.0" y="234" fill="#2a3bd1">f(x) = (x − 1)²(x + 2)</text>
<text x="300.0" y="254.39999999999998" fill="#e8553a">f′(x) = 3(x − 1)(x + 1), dashed</text>
<text x="150" y="138" text-anchor="end">simple root</text>
</g>
</svg>
```

So $f$ has a repeated root exactly when $f$ and $f'$ have a common factor, which you can test with the Euclidean algorithm on $f$ and $f'$. For instance, for what $k$ does $x^3 - 3x + k$ have a repeated root? $f' = 3(x^2 - 1)$ vanishes at $\pm 1$; $f(1) = k - 2$, $f(-1) = k + 2$. So **$k = \pm 2$**.

### Rational and conjugate roots

**Rational root theorem.** If $p/q$ in lowest terms is a root of $a_n x^n + \dots + a_1 x + a_0$ with integer coefficients, then $p \mid a_0$ and $q \mid a_n$.

*Proof.* Multiply $f(p/q) = 0$ by $q^n$: $a_n p^n + a_{n-1}p^{n-1} q + \dots + a_0 q^n = 0$. Every term except the last is divisible by $p$, so $p \mid a_0 q^n$; as $\gcd(p, q) = 1$, $p \mid a_0$. Similarly every term except the first is divisible by $q$, so $q \mid a_n$. ∎

So $2x^3 - 3x^2 - 3x + 2$ can only have rational roots among $\pm 1, \pm 2, \pm \tfrac12$. Testing: $2, -1, \tfrac12$ all work, and $2x^3 - 3x^2 - 3x + 2 = (x - 2)(x + 1)(2x - 1)$.

**Conjugates.** If $f$ has real coefficients, then $\overline{f(z)} = f(\bar z)$, so non-real roots come in conjugate pairs; an odd-degree real polynomial has a real root. If $f$ has rational coefficients and $a + \sqrt b$ is a root ($a, b$ rational, $\sqrt b$ irrational), so is $a - \sqrt b$. The **fundamental theorem of algebra** (stated without proof) says every non-constant complex polynomial has a complex root, so a degree $n$ polynomial factors into $n$ linear factors over $\mathbb{C}$.

## Vieta's formulas and Newton's sums

If $a_n x^n + a_{n-1}x^{n-1} + \dots + a_0 = a_n (x - r_1)\cdots(x - r_n)$, expanding and comparing coefficients gives **Vieta's formulas**: the elementary symmetric functions of the roots are

$$e_1 = \sum r_i = -\frac{a_{n-1}}{a_n}, \quad e_2 = \sum_{i<j} r_i r_j = \frac{a_{n-2}}{a_n}, \quad \dots, \quad e_n = r_1 \cdots r_n = (-1)^n \frac{a_0}{a_n}.$$

Every symmetric polynomial in the roots is a polynomial in $e_1, \dots, e_n$, so any symmetric expression in the roots can be computed from the coefficients. Two tools do most of the work.

**Newton's sums.** Let $p_k = r_1^k + \dots + r_n^k$. For a cubic $x^3 - e_1 x^2 + e_2 x - e_3$ with roots $r_i$, each root satisfies $r^3 = e_1 r^2 - e_2 r + e_3$. Multiply by $r^{k-3}$ and add over the roots:

$$p_k = e_1 p_{k-1} - e_2 p_{k-2} + e_3 p_{k-3} \quad (k \ge 3), \qquad p_1 = e_1, \quad p_2 = e_1^2 - 2e_2,$$

with $p_0 = 3$. For the opening cubic ($e_1 = 2$, $e_2 = 3$, $e_3 = 5$): $p_1 = 2$, $p_2 = -2$, $p_3 = 2(-2) - 3(2) + 3 \cdot 5 = 5$.

**Transforming the roots.** To get a polynomial whose roots are $g(r_i)$, put $y = g(x)$, solve for $x$, and substitute. Roots $1/r_i$: reverse the coefficients. Roots $r_i + h$: substitute $x = y - h$. Roots $r_i^2$: from $f(x) = 0$ separate even and odd powers, $E(x^2) = -xO(x^2)$, and square.

## Irreducibility over the rationals

A polynomial of degree at least 1 is **irreducible over $\mathbb{Q}$** if it is not a product of two polynomials of lower degree with rational coefficients. Degree 2 and 3 polynomials are reducible exactly when they have a root, so the rational root theorem settles them. Higher degrees need more: $x^4 + 4 = (x^2 + 2x + 2)(x^2 - 2x + 2)$ has no rational root but is reducible.

### Gauss's lemma

An integer polynomial is **primitive** if the gcd of its coefficients is 1.

**Gauss's lemma.** (1) The product of primitive polynomials is primitive. (2) Hence if an integer polynomial factors over $\mathbb{Q}$ into polynomials of lower degree, it factors over $\mathbb{Z}$ into polynomials of the same degrees.

*Proof.* (1) If a prime $p$ divided every coefficient of $gh$, then reducing mod $p$, $\bar g \bar h = 0$ in $\mathbb{Z}_p[x]$. That ring has no zero divisors (compare leading terms), so $\bar g = 0$ or $\bar h = 0$: $p$ divides all coefficients of $g$ or of $h$, contradicting primitivity. (2) Let $f = c \cdot f_0$ with $f_0$ primitive, and $f = gh$ with $g, h \in \mathbb{Q}[x]$. Clearing denominators and pulling out contents, $g = \frac ab g_0$, $h = \frac{a'}{b'} h_0$ with $g_0, h_0$ primitive integer polynomials. Then $f_0 = \lambda\, g_0 h_0$ for some rational $\lambda$; since $f_0$ and $g_0 h_0$ (by part 1) are both primitive integer polynomials, $\lambda = \pm 1$. So $f = (\pm c\, g_0) h_0$ is a factorisation over $\mathbb{Z}$. ∎

### Eisenstein's criterion

**Theorem.** Let $f = a_n x^n + \dots + a_0 \in \mathbb{Z}[x]$, and let $p$ be a prime with $p \nmid a_n$, $p \mid a_i$ for all $i < n$, and $p^2 \nmid a_0$. Then $f$ is irreducible over $\mathbb{Q}$.

*Proof.* Suppose $f = gh$ with $\deg g = k$, $\deg h = n - k$, $1 \le k \le n - 1$; by Gauss we may take $g, h \in \mathbb{Z}[x]$. Reduce mod $p$: $\bar f = \bar a_n x^n = \bar g \bar h$. The leading coefficients of $g, h$ multiply to $a_n \not\equiv 0$, so $\bar g, \bar h$ keep degrees $k$ and $n - k$. In $\mathbb{Z}_p[x]$, factorisation into irreducibles is unique, and $x$ is irreducible, so $\bar g = b x^k$ and $\bar h = c x^{n-k}$. With $k, n - k \ge 1$, both constant terms $g(0)$ and $h(0)$ are divisible by $p$. Then $p^2 \mid g(0)h(0) = a_0$, a contradiction. ∎

Examples: $x^5 - 6x + 3$ (use $p = 3$); $x^n - 2$ for every $n$ (so $\sqrt[n]{2}$ has degree exactly $n$ over $\mathbb{Q}$).

**The shift trick.** $f(x)$ is irreducible if and only if $f(x + 1)$ is (a factorisation of one gives one of the other). The **cyclotomic polynomial** $\Phi_p(x) = x^{p-1} + \dots + x + 1 = \frac{x^p - 1}{x - 1}$ for prime $p$ becomes

$$\Phi_p(x + 1) = \frac{(x + 1)^p - 1}{x} = x^{p-1} + \binom{p}{p-1}x^{p-2} + \dots + \binom{p}{2}x + p,$$

and every $\binom pk$ with $0 < k < p$ is divisible by $p$, while the constant term is exactly $p$. Eisenstein at $p$: **$\Phi_p$ is irreducible.** Likewise $(x + 1)^4 + 1 = x^4 + 4x^3 + 6x^2 + 4x + 2$ shows $x^4 + 1$ is irreducible (Eisenstein at 2).

### Reduction mod p

**Theorem.** Let $f \in \mathbb{Z}[x]$ and $p$ a prime not dividing the leading coefficient. If $\bar f$ is irreducible in $\mathbb{Z}_p[x]$, then $f$ is irreducible over $\mathbb{Q}$.

*Proof.* A factorisation $f = gh$ over $\mathbb{Z}$ (Gauss) into lower degrees reduces to $\bar f = \bar g \bar h$, and the degrees are kept because $p$ does not divide the leading coefficients. So $\bar f$ would be reducible. ∎

Example: $f = x^4 + 2x^3 + 3x + 1$. Mod 2 it is $x^4 + x + 1$, which has no root in $\mathbb{Z}_2$ and is not $(x^2 + x + 1)^2 = x^4 + x^2 + 1$, the square of the only irreducible quadratic mod 2. So it is irreducible mod 2, and **$f$ is irreducible over $\mathbb{Q}$**. The converse fails badly: $x^4 + 1$ is irreducible over $\mathbb{Q}$ but reducible mod every prime (mod 3 it is $(x^2 + x - 1)(x^2 - x - 1)$, mod 5 it is $(x^2 + 2)(x^2 - 2)$).

## AM–GM, Cauchy–Schwarz and Jensen

### AM–GM

**Theorem.** For $a_1, \dots, a_n > 0$,

$$\frac{a_1 + \dots + a_n}{n} \ge \sqrt[n]{a_1 a_2 \cdots a_n},$$

with equality if and only if all $a_i$ are equal.

*Proof.* First, $e^t \ge 1 + t$ for all real $t$, with equality only at $t = 0$: the function $e^t - 1 - t$ has derivative $e^t - 1$, negative for $t < 0$ and positive for $t > 0$, so its minimum is its value 0 at $t = 0$. Put $t = x - 1$: $x \le e^{x-1}$. Now let $A$ be the arithmetic mean and apply this to $x = a_i / A$:

$$\frac{a_1 \cdots a_n}{A^n} = \prod_{i} \frac{a_i}{A} \le \prod_i e^{a_i/A - 1} = e^{\left(\sum a_i\right)/A - n} = e^0 = 1.$$

So $a_1 \cdots a_n \le A^n$. Equality needs $a_i / A = 1$ for every $i$. ∎

The same proof with weights $w_i > 0$, $\sum w_i = 1$, gives **weighted AM–GM**: $\sum w_i a_i \ge \prod a_i^{w_i}$. Applying AM–GM to $1/a_i$ gives $\text{GM} \ge \text{HM} = \frac{n}{\sum 1/a_i}$. Together with the quadratic mean:

$$\sqrt{\frac{\sum a_i^2}{n}} \ge \frac{\sum a_i}{n} \ge \sqrt[n]{\prod a_i} \ge \frac{n}{\sum 1/a_i}.$$

```figure AM ≥ GM in one picture. On a diameter split into a and b, the perpendicular from the split point P to the circle has length √(ab) (similar right triangles), while the radius is (a + b)/2.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A semicircle on a diameter split into lengths a and b. The perpendicular at the split point has length square root of ab, and the radius has length a plus b over two, which is longer">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<polyline points="442.5,230.0 442.5,227.4 442.4,224.9 442.3,222.3 442.2,219.8 442.0,217.3 441.8,214.7 441.5,212.2 441.2,209.6 440.9,207.1 440.5,204.6 440.1,202.1 439.6,199.6 439.1,197.0 438.6,194.6 438.0,192.1 437.4,189.6 436.7,187.1 436.0,184.7 435.3,182.2 434.5,179.8 433.7,177.4 432.9,175.0 432.0,172.6 431.1,170.2 430.1,167.8 429.1,165.5 428.1,163.1 427.0,160.8 425.9,158.5 424.8,156.2 423.6,154.0 422.4,151.7 421.2,149.5 419.9,147.3 418.6,145.1 417.2,142.9 415.8,140.8 414.4,138.7 412.9,136.6 411.5,134.5 409.9,132.4 408.4,130.4 406.8,128.4 405.2,126.4 403.6,124.5 401.9,122.5 400.2,120.6 398.5,118.8 396.7,116.9 394.9,115.1 393.1,113.3 391.2,111.5 389.4,109.8 387.5,108.1 385.5,106.4 383.6,104.8 381.6,103.2 379.6,101.6 377.6,100.1 375.5,98.5 373.4,97.1 371.3,95.6 369.2,94.2 367.1,92.8 364.9,91.4 362.7,90.1 360.5,88.8 358.3,87.6 356.0,86.4 353.8,85.2 351.5,84.1 349.2,83.0 346.9,81.9 344.5,80.9 342.2,79.9 339.8,78.9 337.4,78.0 335.0,77.1 332.6,76.3 330.2,75.5 327.8,74.7 325.3,74.0 322.9,73.3 320.4,72.6 317.9,72.0 315.4,71.4 313.0,70.9 310.4,70.4 307.9,69.9 305.4,69.5 302.9,69.1 300.4,68.8 297.8,68.5 295.3,68.2 292.7,68.0 290.2,67.8 287.7,67.7 285.1,67.6 282.6,67.5 280.0,67.5 277.4,67.5 274.9,67.6 272.3,67.7 269.8,67.8 267.3,68.0 264.7,68.2 262.2,68.5 259.6,68.8 257.1,69.1 254.6,69.5 252.1,69.9 249.6,70.4 247.0,70.9 244.6,71.4 242.1,72.0 239.6,72.6 237.1,73.3 234.7,74.0 232.2,74.7 229.8,75.5 227.4,76.3 225.0,77.1 222.6,78.0 220.2,78.9 217.8,79.9 215.5,80.9 213.1,81.9 210.8,83.0 208.5,84.1 206.2,85.2 204.0,86.4 201.7,87.6 199.5,88.8 197.3,90.1 195.1,91.4 192.9,92.8 190.8,94.2 188.7,95.6 186.6,97.1 184.5,98.5 182.4,100.1 180.4,101.6 178.4,103.2 176.4,104.8 174.5,106.4 172.5,108.1 170.6,109.8 168.8,111.5 166.9,113.3 165.1,115.1 163.3,116.9 161.5,118.8 159.8,120.6 158.1,122.5 156.4,124.5 154.8,126.4 153.2,128.4 151.6,130.4 150.1,132.4 148.5,134.5 147.1,136.6 145.6,138.7 144.2,140.8 142.8,142.9 141.4,145.1 140.1,147.3 138.8,149.5 137.6,151.7 136.4,154.0 135.2,156.2 134.1,158.5 133.0,160.8 131.9,163.1 130.9,165.5 129.9,167.8 128.9,170.2 128.0,172.6 127.1,175.0 126.3,177.4 125.5,179.8 124.7,182.2 124.0,184.7 123.3,187.1 122.6,189.6 122.0,192.1 121.4,194.6 120.9,197.0 120.4,199.6 119.9,202.1 119.5,204.6 119.1,207.1 118.8,209.6 118.5,212.2 118.2,214.7 118.0,217.3 117.8,219.8 117.7,222.3 117.6,224.9 117.5,227.4 117.5,230.0" fill="none" stroke="#1b2160" stroke-width="2"/>
<line x1="117.5" y1="230" x2="442.5" y2="230" stroke="#1b2160" stroke-width="2"/>
<line x1="342.5" y1="230" x2="342.5" y2="80.0" stroke="#e8553a" stroke-width="3"/>
<line x1="280" y1="230" x2="280" y2="67.5" stroke="#2a3bd1" stroke-width="3"/>
<line x1="117.5" y1="230" x2="342.5" y2="80.0" stroke="#64748b" stroke-width="1.2"/>
<line x1="442.5" y1="230" x2="342.5" y2="80.0" stroke="#64748b" stroke-width="1.2"/>
<circle cx="117.5" cy="230" r="3.5" fill="#1b2160"/>
<circle cx="342.5" cy="230" r="3.5" fill="#1b2160"/>
<circle cx="280" cy="230" r="3.5" fill="#1b2160"/>
<circle cx="442.5" cy="230" r="3.5" fill="#1b2160"/>
<text x="210.0" y="252" text-anchor="middle">a</text>
<text x="392.5" y="252" text-anchor="middle">b</text>
<text x="350.5" y="160.0" fill="#e8553a">√(ab)</text>
<text x="272" y="101.5" text-anchor="end" fill="#2a3bd1">(a+b)/2</text>
<text x="342.5" y="252" text-anchor="middle">P</text>
<text x="280" y="252" text-anchor="middle" font-size="13" fill="#2a3bd1">centre</text>
<text x="280" y="275" text-anchor="middle" font-size="13" fill="#64748b">a half-chord can never be longer than the radius; equal only when P is the centre (a = b)</text>
</g>
</svg>
```

**How to use it.** AM–GM bounds a product by a sum or a sum by a product. The art is choosing the terms so that (a) the side you know is constant, and (b) equality is possible. For a fixed sum, the product is largest when the parts are equal; for a fixed product, the sum is smallest when they are equal.

### Cauchy–Schwarz

**Theorem.** For real $a_i, b_i$,

$$\left(\sum a_i b_i\right)^2 \le \left(\sum a_i^2\right)\left(\sum b_i^2\right),$$

with equality if and only if the vectors $(a_i)$ and $(b_i)$ are proportional.

*Proof.* If all $a_i = 0$ there is nothing to prove. Otherwise $q(t) = \sum (a_i t + b_i)^2 = \left(\sum a_i^2\right)t^2 + 2\left(\sum a_i b_i\right)t + \sum b_i^2$ is a quadratic that is never negative, so its discriminant is at most 0: $4\left(\sum a_i b_i\right)^2 - 4\sum a_i^2 \sum b_i^2 \le 0$. Equality means $q$ has a real root $t_0$, so $a_i t_0 + b_i = 0$ for every $i$. ∎

The most useful rewriting is **Engel's form** (also called Titu's lemma): for $y_i > 0$,

$$\frac{x_1^2}{y_1} + \dots + \frac{x_n^2}{y_n} \ge \frac{(x_1 + \dots + x_n)^2}{y_1 + \dots + y_n},$$

which is Cauchy–Schwarz with $a_i = x_i/\sqrt{y_i}$ and $b_i = \sqrt{y_i}$. It is the tool for sums of fractions.

### Jensen

A function $f$ on an interval is **convex** if every chord lies on or above the graph. For a twice-differentiable $f$, $f'' \ge 0$ makes it convex.

**Jensen's inequality.** If $f'' \ge 0$ on an interval $I$, then for $x_i \in I$ and weights $w_i \ge 0$ with $\sum w_i = 1$,

$$f\!\left(\sum w_i x_i\right) \le \sum w_i f(x_i).$$

If $f'' > 0$, equality holds only when all $x_i$ (with positive weight) are equal. For $f'' \le 0$ (concave), the inequality reverses.

*Proof.* Let $c = \sum w_i x_i$, which lies in $I$. Taylor's theorem with the Lagrange remainder gives, for each $x \in I$, $f(x) = f(c) + f'(c)(x - c) + \tfrac12 f''(\xi)(x - c)^2 \ge f(c) + f'(c)(x - c)$: the graph lies above its tangent at $c$. Put $x = x_i$, multiply by $w_i$ and add: $\sum w_i f(x_i) \ge f(c) + f'(c)\sum w_i (x_i - c) = f(c)$, since $\sum w_i(x_i - c) = c - c = 0$. If $f'' > 0$, the dropped term is positive unless $x_i = c$. ∎ (Jensen holds for every convex function, differentiable or not, by induction on $n$ from the two-point definition.)

```figure Jensen's inequality for a convex function. The chord between (x₁, f(x₁)) and (x₂, f(x₂)) lies above the curve; at the mean of x₁ and x₂ the chord's height is the average of the f values, which beats f of the mean.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A convex curve with a chord between two points; at the midpoint the chord, which is the average of the function values, lies above the curve value at the average point">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<polyline points="60.0,255.0 61.4,255.0 62.8,255.0 64.2,255.0 65.6,255.0 67.0,254.9 68.4,254.9 69.8,254.9 71.2,254.8 72.6,254.8 74.0,254.8 75.4,254.7 76.8,254.7 78.2,254.6 79.6,254.5 81.0,254.5 82.4,254.4 83.8,254.3 85.2,254.2 86.6,254.1 88.0,254.0 89.4,253.9 90.8,253.8 92.2,253.7 93.6,253.6 95.0,253.5 96.4,253.4 97.8,253.3 99.2,253.1 100.6,253.0 102.0,252.8 103.4,252.7 104.8,252.5 106.2,252.4 107.6,252.2 109.0,252.1 110.4,251.9 111.8,251.7 113.2,251.5 114.6,251.3 116.0,251.2 117.4,251.0 118.8,250.8 120.2,250.6 121.6,250.4 123.0,250.1 124.4,249.9 125.8,249.7 127.2,249.5 128.6,249.2 130.0,249.0 131.4,248.8 132.8,248.5 134.2,248.3 135.6,248.0 137.0,247.7 138.4,247.5 139.8,247.2 141.2,246.9 142.6,246.6 144.0,246.4 145.4,246.1 146.8,245.8 148.2,245.5 149.6,245.2 151.0,244.9 152.4,244.5 153.8,244.2 155.2,243.9 156.6,243.6 158.0,243.2 159.4,242.9 160.8,242.6 162.2,242.2 163.6,241.9 165.0,241.5 166.4,241.1 167.8,240.8 169.2,240.4 170.6,240.0 172.0,239.6 173.4,239.3 174.8,238.9 176.2,238.5 177.6,238.1 179.0,237.7 180.4,237.2 181.8,236.8 183.2,236.4 184.6,236.0 186.0,235.6 187.4,235.1 188.8,234.7 190.2,234.2 191.6,233.8 193.0,233.3 194.4,232.9 195.8,232.4 197.2,232.0 198.6,231.5 200.0,231.0 201.4,230.5 202.8,230.0 204.2,229.5 205.6,229.0 207.0,228.5 208.4,228.0 209.8,227.5 211.2,227.0 212.6,226.5 214.0,226.0 215.4,225.4 216.8,224.9 218.2,224.4 219.6,223.8 221.0,223.3 222.4,222.7 223.8,222.1 225.2,221.6 226.6,221.0 228.0,220.4 229.4,219.9 230.8,219.3 232.2,218.7 233.6,218.1 235.0,217.5 236.4,216.9 237.8,216.3 239.2,215.7 240.6,215.1 242.0,214.4 243.4,213.8 244.8,213.2 246.2,212.5 247.6,211.9 249.0,211.3 250.4,210.6 251.8,210.0 253.2,209.3 254.6,208.6 256.0,208.0 257.4,207.3 258.8,206.6 260.2,205.9 261.6,205.2 263.0,204.5 264.4,203.8 265.8,203.1 267.2,202.4 268.6,201.7 270.0,201.0 271.4,200.3 272.8,199.6 274.2,198.8 275.6,198.1 277.0,197.3 278.4,196.6 279.8,195.8 281.2,195.1 282.6,194.3 284.0,193.6 285.4,192.8 286.8,192.0 288.2,191.2 289.6,190.4 291.0,189.7 292.4,188.9 293.8,188.1 295.2,187.3 296.6,186.5 298.0,185.6 299.4,184.8 300.8,184.0 302.2,183.2 303.6,182.3 305.0,181.5 306.4,180.7 307.8,179.8 309.2,179.0 310.6,178.1 312.0,177.2 313.4,176.4 314.8,175.5 316.2,174.6 317.6,173.7 319.0,172.9 320.4,172.0 321.8,171.1 323.2,170.2 324.6,169.3 326.0,168.4 327.4,167.4 328.8,166.5 330.2,165.6 331.6,164.7 333.0,163.7 334.4,162.8 335.8,161.9 337.2,160.9 338.6,160.0 340.0,159.0 341.4,158.0 342.8,157.1 344.2,156.1 345.6,155.1 347.0,154.1 348.4,153.2 349.8,152.2 351.2,151.2 352.6,150.2 354.0,149.2 355.4,148.1 356.8,147.1 358.2,146.1 359.6,145.1 361.0,144.1 362.4,143.0 363.8,142.0 365.2,140.9 366.6,139.9 368.0,138.8 369.4,137.8 370.8,136.7 372.2,135.7 373.6,134.6 375.0,133.5 376.4,132.4 377.8,131.3 379.2,130.2 380.6,129.1 382.0,128.0 383.4,126.9 384.8,125.8 386.2,124.7 387.6,123.6 389.0,122.5 390.4,121.3 391.8,120.2 393.2,119.1 394.6,117.9 396.0,116.8 397.4,115.6 398.8,114.4 400.2,113.3 401.6,112.1 403.0,110.9 404.4,109.8 405.8,108.6 407.2,107.4 408.6,106.2 410.0,105.0 411.4,103.8 412.8,102.6 414.2,101.4 415.6,100.2 417.0,98.9 418.4,97.7 419.8,96.5 421.2,95.2 422.6,94.0 424.0,92.8 425.4,91.5 426.8,90.3 428.2,89.0 429.6,87.7 431.0,86.5 432.4,85.2 433.8,83.9 435.2,82.6 436.6,81.3 438.0,80.0 439.4,78.7 440.8,77.4 442.2,76.1 443.6,74.8 445.0,73.5 446.4,72.2 447.8,70.9 449.2,69.5 450.6,68.2 452.0,66.8 453.4,65.5 454.8,64.1 456.2,62.8 457.6,61.4 459.0,60.1 460.4,58.7 461.8,57.3 463.2,55.9 464.6,54.5 466.0,53.2 467.4,51.8 468.8,50.4 470.2,49.0 471.6,47.6 473.0,46.1 474.4,44.7 475.8,43.3 477.2,41.9 478.6,40.4 480.0,39.0" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="60" y1="255" x2="490" y2="255" stroke="#1b2160" stroke-width="1.5"/>
<line x1="130.0" y1="249.0" x2="445.0" y2="73.5" stroke="#e8553a" stroke-width="2.5"/>
<line x1="130.0" y1="255" x2="130.0" y2="249.0" stroke="#64748b" stroke-dasharray="4 4"/>
<line x1="445.0" y1="255" x2="445.0" y2="73.5" stroke="#64748b" stroke-dasharray="4 4"/>
<line x1="287.5" y1="255" x2="287.5" y2="161.2" stroke="#64748b" stroke-dasharray="4 4"/>
<circle cx="287.5" cy="161.2" r="5" fill="#e8553a"/>
<circle cx="287.5" cy="191.6" r="5" fill="#2a3bd1"/>
<circle cx="130.0" cy="249.0" r="4" fill="#1b2160"/>
<circle cx="445.0" cy="73.5" r="4" fill="#1b2160"/>
<text x="275.5" y="149.2" text-anchor="end" fill="#e8553a">(f(x₁) + f(x₂))/2</text>
<text x="297.5" y="209.6" fill="#2a3bd1">f((x₁ + x₂)/2)</text>
<text x="130.0" y="275" text-anchor="middle">x₁</text><text x="445.0" y="275" text-anchor="middle">x₂</text><text x="287.5" y="275" text-anchor="middle">mean</text>
<text x="368.0" y="58.2" fill="#2a3bd1">convex f</text>
<text x="67.0" y="30" fill="#1b2160">the chord lies above the curve, so the average of f exceeds f of the average</text>
</g>
</svg>
```

Jensen with $f = -\ln$ (concave $\ln$) gives weighted AM–GM again; with $f(x) = x^2$ it gives QM ≥ AM; with $f(x) = x^p$ for $p \ge 1$ it gives the **power mean inequality** $\left(\frac{\sum a_i^p}{n}\right)^{1/p} \ge \frac{\sum a_i}{n}$.

## Worked examples, from JEE to ISI

**Example 1 (Vieta and a transformation).** If $\alpha, \beta, \gamma$ are the roots of $x^3 - x - 1 = 0$, find $\displaystyle\sum \frac{1 + \alpha}{1 - \alpha}$.

Put $y = \frac{1 + x}{1 - x}$, so $x = \frac{y - 1}{y + 1}$. Substituting into $x^3 - x - 1 = 0$ and multiplying by $(y + 1)^3$:

$$(y - 1)^3 - (y - 1)(y + 1)^2 - (y + 1)^3 = 0 \;\Longleftrightarrow\; -y^3 - 7y^2 + y - 1 = 0.$$

The three values of $y$ are the roots of $y^3 + 7y^2 - y + 1$, whose sum by Vieta is **$-7$**.

**Example 2 (Newton's sums).** For the opening cubic $x^3 - 2x^2 + 3x - 5$, find $\alpha^3 + \beta^3 + \gamma^3$.

From the recurrence: $p_3 = e_1 p_2 - e_2 p_1 + 3e_3 = 2(-2) - 3(2) + 15 = $ **$5$**. (The $3e_3$ is $e_3 p_0$ with $p_0 = 3$.)

**Example 3 (an ISI classic).** Let $f$ have integer coefficients, with $f(0)$ and $f(1)$ both odd. Prove $f$ has no integer root.

For integers $a \equiv b \pmod 2$, $f(a) \equiv f(b) \pmod 2$ (each power and each product respects congruence). Every integer $n$ is congruent to 0 or 1 mod 2, so $f(n) \equiv f(0)$ or $f(1)$, which is odd. An odd number is never 0. ∎

**Example 4 (irreducibility).** Is $x^4 + 1$ irreducible over $\mathbb{Q}$? Is $x^4 + 4$?

$x^4 + 1$: shift to $(x + 1)^4 + 1 = x^4 + 4x^3 + 6x^2 + 4x + 2$, Eisenstein at 2: **irreducible**. $x^4 + 4 = (x^2 + 2)^2 - (2x)^2 = (x^2 + 2x + 2)(x^2 - 2x + 2)$: **reducible** (Sophie Germain's identity), although it has no rational root.

**Example 5 (AM–GM, JEE optimisation).** A square sheet of side 12 has equal squares of side $x$ cut from its corners, and the sides are folded up into an open box. Find the largest volume.

$V = x(12 - 2x)^2$. We want terms with a constant sum: $4x + (12 - 2x) + (12 - 2x) = 24$. So

$$V = \tfrac14 (4x)(12 - 2x)(12 - 2x) \le \tfrac14 \left(\tfrac{24}{3}\right)^3 = 128,$$

with equality when $4x = 12 - 2x$, that is $x = 2$. **Maximum volume 128**, at $x = 2$. (Writing $x \cdot (12 - 2x)^2$ directly would not work: $x + 2(12 - 2x)$ is not constant.)

**Example 6 (Cauchy–Schwarz, ISI style).** Prove Nesbitt's inequality: for $a, b, c > 0$, $\displaystyle \frac{a}{b + c} + \frac{b}{c + a} + \frac{c}{a + b} \ge \frac32$.

Write each term as $\frac{a^2}{a(b + c)}$ and use Engel's form:

$$\sum \frac{a^2}{ab + ac} \ge \frac{(a + b + c)^2}{2(ab + bc + ca)}.$$

It remains to show $(a + b + c)^2 \ge 3(ab + bc + ca)$, which is $a^2 + b^2 + c^2 \ge ab + bc + ca$, true because the difference is $\tfrac12[(a - b)^2 + (b - c)^2 + (c - a)^2]$. Equality iff $a = b = c$. ∎

**Example 7 (Jensen in a triangle).** Show $\sin A + \sin B + \sin C \le \frac{3\sqrt3}{2}$ for the angles of any triangle.

On $[0, \pi]$, $(\sin x)'' = -\sin x \le 0$, so $\sin$ is concave. Jensen with equal weights: $\frac{\sin A + \sin B + \sin C}{3} \le \sin \frac{A + B + C}{3} = \sin\frac{\pi}{3} = \frac{\sqrt3}{2}$. **Maximum $\frac{3\sqrt3}{2}$, attained by the equilateral triangle.**

## Shortcuts and traps

- **Sum of squares of roots $= e_1^2 - 2e_2$.** If it is negative, not all roots are real. That check alone answers many MCQs.
- **"No rational root" means irreducible only in degree 2 or 3.** $x^4 + 4$ and $(x^2 + 1)(x^2 + 2)$ have no rational roots.
- **Eisenstein after a shift:** try $x \to x + 1$ or $x - 1$ when the criterion fails directly.
- **Mod $p$ irreducible implies $\mathbb{Q}$ irreducible, never the reverse,** and $p$ must not divide the leading coefficient.
- **Repeated root: solve $f = f' = 0$ together.** "For which $k$ does it have a double root" questions are discriminant questions in disguise.
- **Remainder by $(x - a)(x - b)$: substitute the roots.** For $(x - a)^2$, also differentiate.
- **AM–GM needs positive terms and an attainable equality case.** Check the equality case: if the terms you made equal cannot be equal under the constraint, the bound is not the answer.
- **Make the known side constant.** Split terms (like $4x$ with two copies of $12 - 2x$) so that the sum or product is fixed.
- **For sums of fractions, try Engel's form;** for expressions like $(\sum a_i)(\sum 1/a_i)$, Cauchy–Schwarz gives $n^2$ at once.
- **Jensen needs the right convexity on the whole interval where the variables live.** $\sin$ is concave on $[0, \pi]$ but not on $[0, 2\pi]$.

## Test yourself

<details><summary>1. Find the sum of the squares of the roots of 2x³ − 3x² + 4x − 1. What does the answer tell you?</summary>

$e_1 = \tfrac32$, $e_2 = \tfrac42 = 2$, so the sum of squares is $\tfrac94 - 4 = $ **$-\tfrac74$**. It is negative, so the cubic has one real root and a pair of non-real conjugate roots.
</details>

<details><summary>2. Prove that x³ − 3x + 1 is irreducible over the rationals.</summary>

It has degree 3, so it is reducible only if it has a rational root. By the rational root theorem such a root is $\pm 1$. But $f(1) = -1$ and $f(-1) = 3$. So **irreducible**.
</details>

<details><summary>3. Find the remainder when x to the power 2026 is divided by x² − 1.</summary>

Write $x^{2026} = q(x)(x^2 - 1) + cx + e$. At $x = 1$: $c + e = 1$; at $x = -1$: $-c + e = 1$. So $c = 0$, $e = 1$: remainder **1**. (Directly: $x^2 \equiv 1$, so $x^{2026} = (x^2)^{1013} \equiv 1$.)
</details>

<details><summary>4. For positive a, b, c, find the minimum of (a + b + c)(1/a + 1/b + 1/c).</summary>

By Cauchy–Schwarz with $\sqrt a \cdot \frac{1}{\sqrt a}$ and so on, $(a + b + c)\left(\frac1a + \frac1b + \frac1c\right) \ge (1 + 1 + 1)^2 = $ **9**, with equality at $a = b = c$. (AM–GM on each factor gives the same.)
</details>

<details><summary>5. If x² + y² + z² = 9, find the largest value of x + 2y + 2z.</summary>

Cauchy–Schwarz: $(x + 2y + 2z)^2 \le (1 + 4 + 4)(x^2 + y^2 + z^2) = 81$, so the maximum is **9**, attained at $(x, y, z) = (1, 2, 2)$, which is proportional to $(1, 2, 2)$ and has $x^2 + y^2 + z^2 = 9$.
</details>

<details><summary>6. For which k does x³ − 3x + k have a repeated root?</summary>

A repeated root $r$ satisfies $f(r) = f'(r) = 0$. $f'(r) = 3r^2 - 3 = 0$ gives $r = \pm 1$, and $f(\pm 1) = k \mp 2$. So **$k = 2$** (double root at 1) or **$k = -2$** (double root at $-1$).
</details>

<details><summary>7. Prove that n! is at most ((n + 1)/2) to the power n.</summary>

Apply AM–GM to $1, 2, \dots, n$: $\sqrt[n]{n!} \le \frac{1 + 2 + \dots + n}{n} = \frac{n + 1}{2}$. Raise to the $n$-th power. Equality only for $n = 1$ (the numbers must all be equal).
</details>
