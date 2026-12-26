---
slug: integration-techniques
title: Integration: techniques, symmetry tricks and improper integrals
subject: Mathematics
unit: Calculus
exams: gate, iit-jee, isi-cmi, iit-jam
level: School to first-year university
summary: How to evaluate integrals by substitution and by parts, the symmetry properties of definite integrals that turn hard problems into one-line answers, limits of sums written as integrals, and when an integral over an infinite range or an unbounded function still has a finite value.
refs:
  - MIT OpenCourseWare 18.01SC: Single Variable Calculus, Unit 3 and Unit 4 (techniques of integration) | https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/
  - OpenStax Calculus Volume 2, chapter 3: Techniques of Integration | https://openstax.org/books/calculus-volume-2/pages/3-introduction
  - NCERT Class 12 Mathematics Part II, chapter 7: Integrals | https://ncert.nic.in/textbook.php?lemh2=1-6
  - Wikipedia: Improper integral | https://en.wikipedia.org/wiki/Improper_integral
sims:
  - revolution | Solids of revolution and their integrals
---

## An integral you never have to integrate

Find

$$I = \int_0^{\pi/2}\frac{\sin x}{\sin x + \cos x}\,dx.$$

You can hunt for an antiderivative (it exists, but it is messy). Or you can notice something. Replace $x$ by $\frac\pi2 - x$: sine and cosine swap places, and the interval $[0, \frac\pi2]$ maps onto itself. So

$$I = \int_0^{\pi/2}\frac{\cos x}{\cos x + \sin x}\,dx.$$

Add the two forms of $I$: the integrands add up to exactly 1, so $2I = \int_0^{\pi/2}1\,dx = \frac\pi2$, and **$I = \frac\pi4$**.

```figure The two integrands are reflections of each other in the line x = π/4, so they enclose equal areas, and they add up to 1 everywhere. Each area is therefore half of π/2.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graphs of sine over sine plus cosine, rising from 0 to 1, and cosine over sine plus cosine, falling from 1 to 0, on the interval 0 to pi over 2. They are mirror images in the line x equals pi over 4; the area under the rising curve is shaded and equals pi over 4">
<rect width="560" height="280" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<polygon points="50,245 50,245 52.7,242.4 55.3,239.9 58,237.4 60.7,235 63.3,232.6 66,230.3 68.7,228.1 71.3,225.9 74,223.7 76.7,221.6 79.3,219.6 82,217.5 84.7,215.5 87.3,213.6 90,211.7 92.7,209.8 95.3,207.9 98,206.1 100.7,204.3 103.3,202.5 106,200.8 108.7,199.1 111.3,197.4 114,195.7 116.7,194.1 119.3,192.5 122,190.9 124.7,189.3 127.3,187.7 130,186.2 132.7,184.6 135.3,183.1 138,181.6 140.7,180.1 143.3,178.7 146,177.2 148.7,175.7 151.3,174.3 154,172.9 156.7,171.5 159.3,170.1 162,168.7 164.7,167.3 167.3,165.9 170,164.5 172.7,163.2 175.3,161.8 178,160.5 180.7,159.1 183.3,157.8 186,156.4 188.7,155.1 191.3,153.8 194,152.5 196.7,151.1 199.3,149.8 202,148.5 204.7,147.2 207.3,145.9 210,144.6 212.7,143.2 215.3,141.9 218,140.6 220.7,139.3 223.3,138 226,136.6 228.7,135.3 231.3,134 234,132.7 236.7,131.3 239.3,130 242,128.6 244.7,127.3 247.3,125.9 250,124.6 252.7,123.2 255.3,121.8 258,120.4 260.7,119 263.3,117.6 266,116.2 268.7,114.8 271.3,113.4 274,111.9 276.7,110.5 279.3,109 282,107.5 284.7,106 287.3,104.5 290,102.9 292.7,101.4 295.3,99.8 298,98.2 300.7,96.6 303.3,95 306,93.4 308.7,91.7 311.3,90 314,88.3 316.7,86.6 319.3,84.8 322,83 324.7,81.2 327.3,79.3 330,77.4 332.7,75.5 335.3,73.6 338,71.6 340.7,69.5 343.3,67.5 346,65.4 348.7,63.2 351.3,61 354,58.8 356.7,56.5 359.3,54.1 362,51.7 364.7,49.2 367.3,46.7 370,44.1 370,245" fill="#2a3bd1" fill-opacity="0.15" stroke="#2a3bd1" stroke-width="0" stroke-linejoin="round"/>
<line x1="50" y1="20" x2="50" y2="245" stroke="#dfe3f3" stroke-width="1"/>
<line x1="210" y1="20" x2="210" y2="245" stroke="#dfe3f3" stroke-width="1"/>
<line x1="370" y1="20" x2="370" y2="245" stroke="#dfe3f3" stroke-width="1"/>
<line x1="50" y1="144.6" x2="370" y2="144.6" stroke="#dfe3f3" stroke-width="1"/>
<line x1="50" y1="44.1" x2="370" y2="44.1" stroke="#dfe3f3" stroke-width="1"/>
<line x1="50" y1="245" x2="370" y2="245" stroke="#64748b" stroke-width="1.3"/>
<line x1="50" y1="20" x2="50" y2="245" stroke="#64748b" stroke-width="1.3"/>
<line x1="50" y1="242" x2="50" y2="248" stroke="#64748b"/>
<text x="50" y="262" font-size="13" fill="#64748b" text-anchor="middle">0</text>
<line x1="210" y1="242" x2="210" y2="248" stroke="#64748b"/>
<text x="210" y="262" font-size="13" fill="#64748b" text-anchor="middle">π/4</text>
<line x1="370" y1="242" x2="370" y2="248" stroke="#64748b"/>
<text x="370" y="262" font-size="13" fill="#64748b" text-anchor="middle">π/2</text>
<line x1="47" y1="144.6" x2="53" y2="144.6" stroke="#64748b"/>
<text x="44" y="148.6" font-size="13" fill="#64748b" text-anchor="end">0.5</text>
<line x1="47" y1="44.1" x2="53" y2="44.1" stroke="#64748b"/>
<text x="44" y="48.1" font-size="13" fill="#64748b" text-anchor="end">1</text>
<text x="368" y="239" font-size="13" fill="#64748b" text-anchor="end" font-style="italic">x</text>
<line x1="210" y1="245" x2="210" y2="88.3" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4"/>
<polyline points="50,245 52.1,242.9 54.3,240.9 56.4,238.9 58.5,236.9 60.7,235 62.8,233.1 64.9,231.3 67.1,229.4 69.2,227.7 71.3,225.9 73.5,224.2 75.6,222.5 77.7,220.8 79.9,219.2 82,217.5 84.1,215.9 86.3,214.4 88.4,212.8 90.5,211.3 92.7,209.8 94.8,208.3 96.9,206.8 99.1,205.4 101.2,204 103.3,202.5 105.5,201.2 107.6,199.8 109.7,198.4 111.9,197.1 114,195.7 116.1,194.4 118.3,193.1 120.4,191.8 122.5,190.5 124.7,189.3 126.8,188 128.9,186.8 131.1,185.5 133.2,184.3 135.3,183.1 137.5,181.9 139.6,180.7 141.7,179.5 143.9,178.4 146,177.2 148.1,176 150.3,174.9 152.4,173.7 154.5,172.6 156.7,171.5 158.8,170.3 160.9,169.2 163.1,168.1 165.2,167 167.3,165.9 169.5,164.8 171.6,163.7 173.7,162.6 175.9,161.5 178,160.5 180.1,159.4 182.3,158.3 184.4,157.2 186.5,156.2 188.7,155.1 190.8,154 192.9,153 195.1,151.9 197.2,150.9 199.3,149.8 201.5,148.8 203.6,147.7 205.7,146.7 207.9,145.6 210,144.6 212.1,143.5 214.3,142.4 216.4,141.4 218.5,140.3 220.7,139.3 222.8,138.2 224.9,137.2 227.1,136.1 229.2,135.1 231.3,134 233.5,132.9 235.6,131.9 237.7,130.8 239.9,129.7 242,128.6 244.1,127.6 246.3,126.5 248.4,125.4 250.5,124.3 252.7,123.2 254.8,122.1 256.9,121 259.1,119.9 261.2,118.8 263.3,117.6 265.5,116.5 267.6,115.4 269.7,114.2 271.9,113.1 274,111.9 276.1,110.7 278.3,109.6 280.4,108.4 282.5,107.2 284.7,106 286.8,104.8 288.9,103.6 291.1,102.3 293.2,101.1 295.3,99.8 297.5,98.6 299.6,97.3 301.7,96 303.9,94.7 306,93.4 308.1,92 310.3,90.7 312.4,89.3 314.5,88 316.7,86.6 318.8,85.1 320.9,83.7 323.1,82.3 325.2,80.8 327.3,79.3 329.5,77.8 331.6,76.3 333.7,74.7 335.9,73.2 338,71.6 340.1,70 342.3,68.3 344.4,66.6 346.5,64.9 348.7,63.2 350.8,61.5 352.9,59.7 355.1,57.9 357.2,56 359.3,54.1 361.5,52.2 363.6,50.2 365.7,48.2 367.9,46.2 370,44.1" fill="none" stroke="#2a3bd1" stroke-width="2.8" stroke-linejoin="round"/>
<polyline points="50,44.1 52.1,46.2 54.3,48.2 56.4,50.2 58.5,52.2 60.7,54.1 62.8,56 64.9,57.9 67.1,59.7 69.2,61.5 71.3,63.2 73.5,64.9 75.6,66.6 77.7,68.3 79.9,70 82,71.6 84.1,73.2 86.3,74.7 88.4,76.3 90.5,77.8 92.7,79.3 94.8,80.8 96.9,82.3 99.1,83.7 101.2,85.1 103.3,86.6 105.5,88 107.6,89.3 109.7,90.7 111.9,92 114,93.4 116.1,94.7 118.3,96 120.4,97.3 122.5,98.6 124.7,99.8 126.8,101.1 128.9,102.3 131.1,103.6 133.2,104.8 135.3,106 137.5,107.2 139.6,108.4 141.7,109.6 143.9,110.7 146,111.9 148.1,113.1 150.3,114.2 152.4,115.4 154.5,116.5 156.7,117.6 158.8,118.8 160.9,119.9 163.1,121 165.2,122.1 167.3,123.2 169.5,124.3 171.6,125.4 173.7,126.5 175.9,127.6 178,128.6 180.1,129.7 182.3,130.8 184.4,131.9 186.5,132.9 188.7,134 190.8,135.1 192.9,136.1 195.1,137.2 197.2,138.2 199.3,139.3 201.5,140.3 203.6,141.4 205.7,142.4 207.9,143.5 210,144.6 212.1,145.6 214.3,146.7 216.4,147.7 218.5,148.8 220.7,149.8 222.8,150.9 224.9,151.9 227.1,153 229.2,154 231.3,155.1 233.5,156.2 235.6,157.2 237.7,158.3 239.9,159.4 242,160.5 244.1,161.5 246.3,162.6 248.4,163.7 250.5,164.8 252.7,165.9 254.8,167 256.9,168.1 259.1,169.2 261.2,170.3 263.3,171.5 265.5,172.6 267.6,173.7 269.7,174.9 271.9,176 274,177.2 276.1,178.4 278.3,179.5 280.4,180.7 282.5,181.9 284.7,183.1 286.8,184.3 288.9,185.5 291.1,186.8 293.2,188 295.3,189.3 297.5,190.5 299.6,191.8 301.7,193.1 303.9,194.4 306,195.7 308.1,197.1 310.3,198.4 312.4,199.8 314.5,201.2 316.7,202.5 318.8,204 320.9,205.4 323.1,206.8 325.2,208.3 327.3,209.8 329.5,211.3 331.6,212.8 333.7,214.4 335.9,215.9 338,217.5 340.1,219.2 342.3,220.8 344.4,222.5 346.5,224.2 348.7,225.9 350.8,227.7 352.9,229.4 355.1,231.3 357.2,233.1 359.3,235 361.5,236.9 363.6,238.9 365.7,240.9 367.9,242.9 370,245" fill="none" stroke="#e8553a" stroke-width="2.8" stroke-linejoin="round"/>
<text x="210" y="72.2" font-size="13" fill="#2a3bd1" text-anchor="middle" font-weight="bold">sin x / (sin x + cos x)</text>
<text x="210" y="50.1" font-size="13" fill="#e8553a" text-anchor="middle" font-weight="bold">cos x / (sin x + cos x)</text>
<text x="465" y="80" font-size="13" fill="#1b2160" text-anchor="middle">mirror images in x = π/4</text>
<text x="465" y="98" font-size="13" fill="#1b2160" text-anchor="middle">so the two areas are equal</text>
<text x="465" y="140" font-size="13" fill="#1b2160" text-anchor="middle">and they add to 1 at every x,</text>
<text x="465" y="158" font-size="13" fill="#1b2160" text-anchor="middle">so the areas add to π/2</text>
<text x="465" y="205" font-size="14" fill="#2a3bd1" text-anchor="middle" font-weight="bold">shaded area = π/4</text>
</g>
</svg>
```

That trick, and a handful like it, is what exam integration is mostly about. This lesson first collects the standard techniques (substitution, parts, reduction formulas), then the symmetry properties, then limits of sums, and finally integrals over infinite ranges.

## The definite integral and the fundamental theorem

$\int_a^b f(x)\,dx$ is the signed area between the graph of $f$ and the $x$-axis: area above counts positive, area below negative. It is defined as a limit of sums of thin rectangles; [Riemann integration](/lessons/riemann-integration) makes that precise. What connects area to antiderivatives is:

> **Fundamental theorem of calculus.** If $f$ is continuous on $[a, b]$, then $F(x) = \int_a^x f(t)\,dt$ is differentiable with $F'(x) = f(x)$. Consequently, if $G' = f$ on $[a, b]$, then $\int_a^b f = G(b) - G(a)$.

With the chain rule this gives the **Leibniz rule** for variable limits:

$$\frac{d}{dx}\int_{a(x)}^{b(x)} f(t)\,dt = f(b(x))\,b'(x) - f(a(x))\,a'(x).$$

**Example (JEE).** Find $\displaystyle\lim_{x\to0^+}\frac{1}{x^3}\int_0^{x^2}\sin\sqrt t\,dt$.

Both top and bottom tend to 0, so use L'Hôpital. The derivative of the top is $\sin\sqrt{x^2}\cdot 2x = 2x\sin x$ (for $x > 0$), and of the bottom $3x^2$. The ratio $\frac{2x\sin x}{3x^2} = \frac23\cdot\frac{\sin x}{x} \to$ **2/3**. (From the left, $\sqrt{x^2} = -x$ and the limit is $-\frac23$, which is why the question says $0^+$.)

## Substitution and integration by parts

### Substitution

If $x = g(u)$, then $dx = g'(u)\,du$, and for a definite integral the limits move too:

$$\int_{g(\alpha)}^{g(\beta)} f(x)\,dx = \int_\alpha^\beta f(g(u))\,g'(u)\,du.$$

Change the limits and never go back to $x$. Spot the pattern "a function times the derivative of its inside":

- $\int_0^1 x e^{x^2}dx$: put $u = x^2$, $du = 2x\,dx$: $\frac12\int_0^1 e^u du = \frac{e - 1}{2}$.
- $\int_0^1 x\sqrt{1 - x^2}\,dx$: put $u = 1 - x^2$: $\frac12\int_0^1\sqrt u\,du = \frac13$.

**Trigonometric substitutions** remove square roots: $\sqrt{a^2 - x^2}$ with $x = a\sin\theta$; $\sqrt{a^2 + x^2}$ with $x = a\tan\theta$; $\sqrt{x^2 - a^2}$ with $x = a\sec\theta$. For example $\int_0^2\sqrt{4 - x^2}\,dx = \int_0^{\pi/2}4\cos^2\theta\,d\theta = \pi$: a quarter of a circle of radius 2, as it should be.

**The half-angle substitution** $t = \tan\frac x2$ turns any rational function of $\sin x$ and $\cos x$ into a rational function of $t$, using

$$\sin x = \frac{2t}{1 + t^2},\qquad \cos x = \frac{1 - t^2}{1 + t^2},\qquad dx = \frac{2\,dt}{1 + t^2}.$$

**Example.** $\displaystyle\int_0^{\pi/2}\frac{dx}{2 + \cos x} = \int_0^1\frac{2\,dt}{2(1 + t^2) + 1 - t^2} = \int_0^1\frac{2\,dt}{3 + t^2} = \frac{2}{\sqrt3}\tan^{-1}\frac{1}{\sqrt3} = \frac{2}{\sqrt3}\cdot\frac\pi6 =$ **$\dfrac{\pi}{3\sqrt3}$**.

### Integration by parts

From the product rule, $(uv)' = u'v + uv'$:

$$\int_a^b u\,dv = \Big[uv\Big]_a^b - \int_a^b v\,du.$$

Choose $u$ to be the factor that gets simpler when differentiated. The usual order of preference for $u$ is **LIATE**: Logarithm, Inverse trig, Algebraic, Trigonometric, Exponential.

- $\int\ln x\,dx$: $u = \ln x$, $dv = dx$: $x\ln x - x + C$.
- $\int_0^\pi x^2\sin x\,dx$: parts twice gives $\Big[-x^2\cos x + 2x\sin x + 2\cos x\Big]_0^\pi = \pi^2 - 4$.
- $\int e^x\sin x\,dx$: parts twice brings the original integral back. Calling it $J$, you get $J = e^x\sin x - e^x\cos x - J$, so $J = \frac{e^x(\sin x - \cos x)}{2} + C$.
- **A pattern worth knowing:** $\int e^x\big(f(x) + f'(x)\big)\,dx = e^x f(x) + C$. So $\int e^x\left(\frac1x - \frac1{x^2}\right)dx = \frac{e^x}{x} + C$ in one line.

### Reduction formulas: Wallis

Let $I_n = \int_0^{\pi/2}\sin^n x\,dx$. Parts with $u = \sin^{n-1}x$, $dv = \sin x\,dx$:

$$I_n = \Big[-\sin^{n-1}x\cos x\Big]_0^{\pi/2} + (n - 1)\int_0^{\pi/2}\sin^{n-2}x\cos^2 x\,dx = (n-1)(I_{n-2} - I_n),$$

using $\cos^2 x = 1 - \sin^2 x$. So $I_n = \frac{n-1}{n}I_{n-2}$, with $I_0 = \frac\pi2$ and $I_1 = 1$:

$$I_n = \frac{n-1}{n}\cdot\frac{n-3}{n-2}\cdots\begin{cases}\frac12\cdot\frac\pi2 & n \text{ even}\\[2pt] \frac23\cdot 1 & n \text{ odd.}\end{cases}$$

So $\int_0^{\pi/2}\sin^6 x\,dx = \frac56\cdot\frac34\cdot\frac12\cdot\frac\pi2 = \frac{5\pi}{32}$ and $\int_0^{\pi/2}\sin^5 x\,dx = \frac45\cdot\frac23 = \frac{8}{15}$. By the King property below, the same values hold for $\cos^n x$.

### Partial fractions

A rational function with a factorised denominator splits into simple pieces: $\frac{1}{x(x+1)} = \frac1x - \frac{1}{x+1}$, so $\int_1^R\frac{dx}{x(x+1)} = \Big[\ln\frac{x}{x+1}\Big]_1^R \to \ln 2$ as $R \to \infty$. Repeated factors need $\frac{A}{x-a} + \frac{B}{(x-a)^2}$, and irreducible quadratics need $\frac{Ax + B}{x^2 + px + q}$.

## Symmetry: the properties that save the most time

| Property | When to reach for it |
|---|---|
| $\int_a^b f(x)\,dx = \int_a^b f(a + b - x)\,dx$ (the "King" property) | the integrand changes nicely under $x \to a + b - x$ |
| $\int_{-a}^a f = 2\int_0^a f$ if $f$ is even; $= 0$ if $f$ is odd | symmetric limits |
| $\int_0^{2a} f = 2\int_0^a f$ if $f(2a - x) = f(x)$; $= 0$ if $f(2a - x) = -f(x)$ | $[0, \pi]$, $[0, 2\pi]$ with sines and cosines |
| $\int_a^{a+T} f$ is the same for every $a$, and $\int_0^{nT} f = n\int_0^T f$ if $f$ has period $T$ | periodic integrands, long ranges |
| $\int_{-a}^a\frac{f(x)}{1 + b^x}dx = \int_0^a f(x)\,dx$ if $f$ is even ($b > 0$) | a $1 + e^x$ or $1 + 2^x$ in the denominator |
| $\int_0^\pi x\,f(\sin x)\,dx = \frac\pi2\int_0^\pi f(\sin x)\,dx$ | an $x$ multiplying a function of $\sin x$ |

Each follows from one substitution. The King property is $u = a + b - x$, which reverses the interval and reverses it back through $du = -dx$. The last one is the King property on $[0, \pi]$: $\sin(\pi - x) = \sin x$, so $I = \int_0^\pi(\pi - x)f(\sin x)\,dx$; add to the original to get $2I = \pi\int_0^\pi f(\sin x)\,dx$. For the $1 + b^x$ row, substitute $x \to -x$ to get $I = \int_{-a}^a\frac{b^x f(x)}{1 + b^x}dx$; adding, $2I = \int_{-a}^a f = 2\int_0^a f$.

### Worked examples

**1.** $\displaystyle\int_{-\pi/2}^{\pi/2}\frac{\cos x}{1 + e^x}\,dx$. Cosine is even, so by the $1 + b^x$ row this is $\int_0^{\pi/2}\cos x\,dx =$ **1**.

**2. (JEE classic)** $\displaystyle\int_0^\pi\frac{x\sin x}{1 + \cos^2 x}\,dx$. By the last row,

$$I = \frac\pi2\int_0^\pi\frac{\sin x}{1 + \cos^2 x}dx = \frac\pi2\Big[-\tan^{-1}(\cos x)\Big]_0^\pi = \frac\pi2\left(\frac\pi4 + \frac\pi4\right) = \frac{\pi^2}{4}.$$ **Answer: π²/4.**

**3. (JEE Advanced, ISI)** $\displaystyle\int_0^1\frac{\ln(1 + x)}{1 + x^2}\,dx$.

Put $x = \tan\theta$: $I = \int_0^{\pi/4}\ln(1 + \tan\theta)\,d\theta$. Now King on $[0, \frac\pi4]$: $1 + \tan\left(\frac\pi4 - \theta\right) = 1 + \frac{1 - \tan\theta}{1 + \tan\theta} = \frac{2}{1 + \tan\theta}$. So $I = \int_0^{\pi/4}\big(\ln 2 - \ln(1 + \tan\theta)\big)d\theta = \frac\pi4\ln 2 - I$. **Answer: $\frac{\pi}{8}\ln 2$.**

**4. (JAM, ISI)** $\displaystyle\int_0^{\pi/2}\ln\sin x\,dx$. (It converges: near 0, $\ln\sin x$ behaves like $\ln x$, whose integral near 0 is finite; see the improper integrals section.)

By King, $I = \int_0^{\pi/2}\ln\cos x\,dx$. Add: $2I = \int_0^{\pi/2}\ln(\sin x\cos x)\,dx = \int_0^{\pi/2}\ln\sin 2x\,dx - \frac\pi2\ln 2$. In the last integral put $u = 2x$: it becomes $\frac12\int_0^\pi\ln\sin u\,du = \frac12\cdot 2I = I$, because $\sin u$ is symmetric about $\frac\pi2$. So $2I = I - \frac\pi2\ln 2$. **Answer: $-\frac{\pi}{2}\ln 2$.**

**5. A greatest-integer integral.** $\int_0^2[x^2]\,dx$. Split where $x^2$ crosses an integer: $[x^2]$ is 0 on $[0, 1)$, 1 on $[1, \sqrt2)$, 2 on $[\sqrt2, \sqrt3)$, 3 on $[\sqrt3, 2)$. So the integral is $(\sqrt2 - 1) + 2(\sqrt3 - \sqrt2) + 3(2 - \sqrt3) =$ **$5 - \sqrt2 - \sqrt3$**.

## Limits of sums as integrals

A sum $\frac1n\sum_{k=1}^n f\left(\frac kn\right)$ is the total area of $n$ rectangles of width $\frac1n$ under $y = f(x)$ on $[0, 1]$. For continuous $f$, as $n \to \infty$,

$$\lim_{n\to\infty}\frac1n\sum_{k=1}^n f\!\left(\frac kn\right) = \int_0^1 f(x)\,dx.$$

The recipe: pull out $\frac1n$, write everything else in terms of $\frac kn$, and replace $\frac kn$ by $x$ and $\frac1n\sum$ by $\int_0^1$.

**Example.** $\displaystyle\lim_{n\to\infty}\sum_{k=1}^n\frac{n}{n^2 + k^2} = \lim\frac1n\sum\frac{1}{1 + (k/n)^2} = \int_0^1\frac{dx}{1 + x^2} =$ **$\dfrac\pi4$**.

```figure The sum of n/(n² + k²) for k = 1 to n is exactly the total area of these n strips under y = 1/(1 + x²). As n grows the strips fill the region, and the sum tends to the integral π/4.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Eight right-endpoint rectangles of width one eighth under the curve y equals 1 over 1 plus x squared on 0 to 1. Their total area is close to pi over 4">
<rect width="560" height="280" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="50" y="43.6" width="36.9" height="201.4" rx="0" fill="#b7791f" fill-opacity="0.25" stroke="#b7791f" stroke-width="1"/>
<rect x="86.9" y="52.5" width="36.9" height="192.5" rx="0" fill="#b7791f" fill-opacity="0.25" stroke="#b7791f" stroke-width="1"/>
<rect x="123.8" y="65.7" width="36.9" height="179.3" rx="0" fill="#b7791f" fill-opacity="0.25" stroke="#b7791f" stroke-width="1"/>
<rect x="160.7" y="81.4" width="36.9" height="163.6" rx="0" fill="#b7791f" fill-opacity="0.25" stroke="#b7791f" stroke-width="1"/>
<rect x="197.6" y="97.9" width="36.9" height="147.1" rx="0" fill="#b7791f" fill-opacity="0.25" stroke="#b7791f" stroke-width="1"/>
<rect x="234.5" y="114.1" width="36.9" height="130.9" rx="0" fill="#b7791f" fill-opacity="0.25" stroke="#b7791f" stroke-width="1"/>
<rect x="271.4" y="129.2" width="36.9" height="115.8" rx="0" fill="#b7791f" fill-opacity="0.25" stroke="#b7791f" stroke-width="1"/>
<rect x="308.3" y="142.7" width="36.9" height="102.3" rx="0" fill="#b7791f" fill-opacity="0.25" stroke="#b7791f" stroke-width="1"/>
<line x1="50" y1="245" x2="360" y2="245" stroke="#64748b" stroke-width="1.3"/>
<line x1="50" y1="20" x2="50" y2="245" stroke="#64748b" stroke-width="1.3"/>
<line x1="50" y1="242" x2="50" y2="248" stroke="#64748b"/>
<text x="50" y="262" font-size="13" fill="#64748b" text-anchor="middle">0</text>
<line x1="123.8" y1="242" x2="123.8" y2="248" stroke="#64748b"/>
<text x="123.8" y="262" font-size="13" fill="#64748b" text-anchor="middle">¼</text>
<line x1="197.6" y1="242" x2="197.6" y2="248" stroke="#64748b"/>
<text x="197.6" y="262" font-size="13" fill="#64748b" text-anchor="middle">½</text>
<line x1="271.4" y1="242" x2="271.4" y2="248" stroke="#64748b"/>
<text x="271.4" y="262" font-size="13" fill="#64748b" text-anchor="middle">¾</text>
<line x1="345.2" y1="242" x2="345.2" y2="248" stroke="#64748b"/>
<text x="345.2" y="262" font-size="13" fill="#64748b" text-anchor="middle">1</text>
<line x1="47" y1="142.7" x2="53" y2="142.7" stroke="#64748b"/>
<text x="44" y="146.7" font-size="13" fill="#64748b" text-anchor="end">0.5</text>
<line x1="47" y1="40.5" x2="53" y2="40.5" stroke="#64748b"/>
<text x="44" y="44.5" font-size="13" fill="#64748b" text-anchor="end">1</text>
<text x="358" y="239" font-size="13" fill="#64748b" text-anchor="end" font-style="italic">x</text>
<polyline points="50,40.5 53,40.5 55.9,40.5 58.9,40.6 61.8,40.8 64.8,41 67.7,41.2 70.7,41.5 73.6,41.8 76.6,42.1 79.5,42.5 82.5,42.9 85.4,43.4 88.4,43.9 91.3,44.4 94.3,45 97.2,45.6 100.2,46.2 103.1,46.9 106.1,47.6 109,48.3 112,49.1 115,49.9 117.9,50.7 120.9,51.6 123.8,52.5 126.8,53.4 129.7,54.4 132.7,55.3 135.6,56.3 138.6,57.3 141.5,58.4 144.5,59.5 147.4,60.5 150.4,61.6 153.3,62.8 156.3,63.9 159.2,65.1 162.2,66.3 165.1,67.5 168.1,68.7 171,69.9 174,71.1 177,72.4 179.9,73.6 182.9,74.9 185.8,76.2 188.8,77.5 191.7,78.8 194.7,80.1 197.6,81.4 200.6,82.7 203.5,84 206.5,85.3 209.4,86.6 212.4,88 215.3,89.3 218.3,90.6 221.2,91.9 224.2,93.3 227.1,94.6 230.1,95.9 233,97.2 236,98.6 239,99.9 241.9,101.2 244.9,102.5 247.8,103.8 250.8,105.1 253.7,106.4 256.7,107.7 259.6,109 262.6,110.3 265.5,111.6 268.5,112.8 271.4,114.1 274.4,115.3 277.3,116.6 280.3,117.8 283.2,119.1 286.2,120.3 289.1,121.5 292.1,122.7 295,123.9 298,125.1 301,126.3 303.9,127.4 306.9,128.6 309.8,129.7 312.8,130.9 315.7,132 318.7,133.1 321.6,134.2 324.6,135.3 327.5,136.4 330.5,137.5 333.4,138.6 336.4,139.6 339.3,140.7 342.3,141.7 345.2,142.7" fill="none" stroke="#2a3bd1" stroke-width="2.8" stroke-linejoin="round"/>
<text x="212.4" y="40.5" font-size="13" fill="#2a3bd1" text-anchor="start" font-weight="bold">y = 1/(1 + x²)</text>
<text x="460" y="70" font-size="13" fill="#1b2160" text-anchor="middle">strip k: width 1/n,</text>
<text x="460" y="88" font-size="13" fill="#1b2160" text-anchor="middle">height 1/(1 + (k/n)²)</text>
<text x="460" y="128" font-size="13" fill="#b7791f" text-anchor="middle" font-weight="bold">n = 8: total 0.7535</text>
<text x="460" y="148" font-size="13" fill="#b7791f" text-anchor="middle" font-weight="bold">n = 1000: total 0.7851</text>
<text x="460" y="188" font-size="13" fill="#2a3bd1" text-anchor="middle">area under curve</text>
<text x="460" y="206" font-size="13" fill="#2a3bd1" text-anchor="middle" font-weight="bold">π/4 = 0.7854</text>
</g>
</svg>
```

**Example (JEE Advanced).** $\displaystyle L = \lim_{n\to\infty}\frac1n\big((n+1)(n+2)\cdots(2n)\big)^{1/n}$.

Take logs: $\ln L = \lim\frac1n\sum_{k=1}^n\ln\frac{n + k}{n} = \int_0^1\ln(1 + x)\,dx = \Big[(1+x)\ln(1+x) - x\Big]_0^1 = 2\ln 2 - 1$. **So $L = \frac4e$.**

## Improper integrals

An integral is **improper** when the range is infinite or the integrand is unbounded somewhere in it. It is then defined as a limit, and it **converges** when the limit is finite:

$$\int_a^\infty f = \lim_{R\to\infty}\int_a^R f,\qquad \int_0^1 f = \lim_{\varepsilon\to0^+}\int_\varepsilon^1 f \ \ (\text{if } f \text{ blows up at } 0).$$

If there are several bad points, split so each piece has one, and the whole converges only if every piece does.

### The p-test, the yardstick for everything else

$$\int_1^\infty\frac{dx}{x^p}\ \text{converges} \iff p > 1, \qquad \int_0^1\frac{dx}{x^p}\ \text{converges} \iff p < 1.$$

For $p \ne 1$ the antiderivative is $\frac{x^{1-p}}{1-p}$; at $\infty$ it stays bounded only when $1 - p < 0$, and at 0 only when $1 - p > 0$. For $p = 1$ it is $\ln x$, which is unbounded at both ends.

```figure The p-test in pictures. On the left, 1/x² dies fast enough for its infinite tail to have area 1, but 1/x does not. On the right, near 0 the spike of 1/√x is thin enough to have area 2, while 1/x again has infinite area. The dividing line is p = 1 in both cases, but the safe side flips.
<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two panels. Left: graphs of 1 over x and 1 over x squared for x from 1 onwards, with the finite area under 1 over x squared shaded. Right: graphs of 1 over root x and 1 over x on 0 to 1, with the finite area under 1 over root x shaded">
<rect width="560" height="320" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<polygon points="62.1,250 62.1,67.4 64.1,92 66.1,111.9 68.1,128.3 70.2,141.9 72.2,153.4 74.2,163.1 76.3,171.5 78.3,178.7 80.3,184.9 82.4,190.4 84.4,195.2 86.4,199.4 88.4,203.2 90.5,206.5 92.5,209.6 94.5,212.3 96.6,214.7 98.6,216.9 100.6,218.9 102.6,220.8 104.7,222.5 106.7,224 108.7,225.4 110.8,226.7 112.8,227.9 114.8,229 116.9,230 118.9,231 120.9,231.9 122.9,232.7 125,233.5 127,234.2 129,234.9 131.1,235.5 133.1,236.1 135.1,236.7 137.1,237.2 139.2,237.7 141.2,238.1 143.2,238.6 145.3,239 147.3,239.4 149.3,239.8 151.4,240.1 153.4,240.5 155.4,240.8 157.4,241.1 159.5,241.4 161.5,241.6 163.5,241.9 165.6,242.2 167.6,242.4 169.6,242.6 171.6,242.8 173.7,243 175.7,243.2 177.7,243.4 179.8,243.6 181.8,243.8 183.8,244 185.9,244.1 187.9,244.3 189.9,244.4 191.9,244.6 194,244.7 196,244.8 198,245 200.1,245.1 202.1,245.2 204.1,245.3 206.1,245.4 208.2,245.5 210.2,245.6 212.2,245.7 214.3,245.8 216.3,245.9 218.3,246 220.4,246.1 222.4,246.2 224.4,246.3 226.4,246.4 228.5,246.4 230.5,246.5 232.5,246.6 234.6,246.6 236.6,246.7 238.6,246.8 240.6,246.8 242.7,246.9 244.7,247 246.7,247 248.8,247.1 250.8,247.1 252.8,247.2 254.9,247.2 256.9,247.3 258.9,247.3 260.9,247.4 263,247.4 265,247.5 265,250" fill="#15803d" fill-opacity="0.18" stroke="#15803d" stroke-width="0" stroke-linejoin="round"/>
<line x1="35" y1="250" x2="265" y2="250" stroke="#64748b" stroke-width="1.3"/>
<line x1="35" y1="40" x2="35" y2="250" stroke="#64748b" stroke-width="1.3"/>
<line x1="62.1" y1="247" x2="62.1" y2="253" stroke="#64748b"/>
<text x="62.1" y="267" font-size="13" fill="#64748b" text-anchor="middle">1</text>
<line x1="143.2" y1="247" x2="143.2" y2="253" stroke="#64748b"/>
<text x="143.2" y="267" font-size="13" fill="#64748b" text-anchor="middle">4</text>
<line x1="251.5" y1="247" x2="251.5" y2="253" stroke="#64748b"/>
<text x="251.5" y="267" font-size="13" fill="#64748b" text-anchor="middle">8</text>
<line x1="32" y1="67.4" x2="38" y2="67.4" stroke="#64748b"/>
<text x="29" y="71.4" font-size="13" fill="#64748b" text-anchor="end">1</text>
<text x="263" y="244" font-size="13" fill="#64748b" text-anchor="end" font-style="italic">x</text>
<polyline points="58.5,40.1 59.9,51.7 61.3,62.1 62.7,71.4 64,79.9 65.4,87.6 66.8,94.6 68.2,101.1 69.6,107 70.9,112.5 72.3,117.5 73.7,122.3 75.1,126.6 76.4,130.7 77.8,134.6 79.2,138.2 80.6,141.6 81.9,144.7 83.3,147.7 84.7,150.6 86.1,153.2 87.4,155.8 88.8,158.2 90.2,160.5 91.6,162.7 93,164.7 94.3,166.7 95.7,168.6 97.1,170.4 98.5,172.1 99.8,173.8 101.2,175.4 102.6,176.9 104,178.3 105.3,179.8 106.7,181.1 108.1,182.4 109.5,183.6 110.8,184.9 112.2,186 113.6,187.1 115,188.2 116.3,189.3 117.7,190.3 119.1,191.2 120.5,192.2 121.9,193.1 123.2,194 124.6,194.9 126,195.7 127.4,196.5 128.7,197.3 130.1,198 131.5,198.8 132.9,199.5 134.2,200.2 135.6,200.9 137,201.6 138.4,202.2 139.7,202.8 141.1,203.4 142.5,204 143.9,204.6 145.3,205.2 146.6,205.7 148,206.3 149.4,206.8 150.8,207.3 152.1,207.8 153.5,208.3 154.9,208.8 156.3,209.3 157.6,209.7 159,210.2 160.4,210.6 161.8,211 163.1,211.4 164.5,211.9 165.9,212.3 167.3,212.6 168.7,213 170,213.4 171.4,213.8 172.8,214.1 174.2,214.5 175.5,214.8 176.9,215.2 178.3,215.5 179.7,215.8 181,216.2 182.4,216.5 183.8,216.8 185.2,217.1 186.5,217.4 187.9,217.7 189.3,218 190.7,218.3 192.1,218.5 193.4,218.8 194.8,219.1 196.2,219.3 197.6,219.6 198.9,219.9 200.3,220.1 201.7,220.4 203.1,220.6 204.4,220.8 205.8,221.1 207.2,221.3 208.6,221.5 209.9,221.8 211.3,222 212.7,222.2 214.1,222.4 215.4,222.6 216.8,222.8 218.2,223 219.6,223.2 221,223.4 222.3,223.6 223.7,223.8 225.1,224 226.5,224.2 227.8,224.4 229.2,224.6 230.6,224.7 232,224.9 233.3,225.1 234.7,225.3 236.1,225.4 237.5,225.6 238.8,225.8 240.2,225.9 241.6,226.1 243,226.2 244.4,226.4 245.7,226.6 247.1,226.7 248.5,226.9 249.9,227 251.2,227.1 252.6,227.3 254,227.4 255.4,227.6 256.7,227.7 258.1,227.9 259.5,228 260.9,228.1 262.2,228.3 263.6,228.4 265,228.5" fill="none" stroke="#e8553a" stroke-width="2.5" stroke-linejoin="round"/>
<polyline points="60.2,38.9 61.5,60 62.9,78.2 64.3,93.8 65.6,107.5 67,119.4 68.4,129.8 69.7,139.1 71.1,147.3 72.5,154.7 73.8,161.3 75.2,167.2 76.6,172.6 77.9,177.4 79.3,181.8 80.6,185.8 82,189.5 83.4,192.9 84.7,196 86.1,198.8 87.5,201.4 88.8,203.9 90.2,206.1 91.6,208.2 92.9,210.2 94.3,212 95.7,213.7 97,215.3 98.4,216.7 99.8,218.1 101.1,219.4 102.5,220.7 103.9,221.8 105.2,222.9 106.6,223.9 108,224.9 109.3,225.8 110.7,226.7 112.1,227.5 113.4,228.3 114.8,229 116.2,229.7 117.5,230.4 118.9,231 120.2,231.6 121.6,232.2 123,232.7 124.3,233.3 125.7,233.8 127.1,234.2 128.4,234.7 129.8,235.1 131.2,235.5 132.5,235.9 133.9,236.3 135.3,236.7 136.6,237.1 138,237.4 139.4,237.7 140.7,238 142.1,238.3 143.5,238.6 144.8,238.9 146.2,239.2 147.6,239.4 148.9,239.7 150.3,239.9 151.7,240.2 153,240.4 154.4,240.6 155.8,240.8 157.1,241 158.5,241.2 159.9,241.4 161.2,241.6 162.6,241.8 163.9,242 165.3,242.1 166.7,242.3 168,242.4 169.4,242.6 170.8,242.7 172.1,242.9 173.5,243 174.9,243.2 176.2,243.3 177.6,243.4 179,243.5 180.3,243.7 181.7,243.8 183.1,243.9 184.4,244 185.8,244.1 187.2,244.2 188.5,244.3 189.9,244.4 191.3,244.5 192.6,244.6 194,244.7 195.4,244.8 196.7,244.9 198.1,245 199.5,245.1 200.8,245.1 202.2,245.2 203.5,245.3 204.9,245.4 206.3,245.4 207.6,245.5 209,245.6 210.4,245.7 211.7,245.7 213.1,245.8 214.5,245.8 215.8,245.9 217.2,246 218.6,246 219.9,246.1 221.3,246.1 222.7,246.2 224,246.3 225.4,246.3 226.8,246.4 228.1,246.4 229.5,246.5 230.9,246.5 232.2,246.6 233.6,246.6 235,246.7 236.3,246.7 237.7,246.7 239.1,246.8 240.4,246.8 241.8,246.9 243.2,246.9 244.5,247 245.9,247 247.2,247 248.6,247.1 250,247.1 251.3,247.1 252.7,247.2 254.1,247.2 255.4,247.2 256.8,247.3 258.2,247.3 259.5,247.3 260.9,247.4 262.3,247.4 263.6,247.4 265,247.5" fill="none" stroke="#15803d" stroke-width="2.5" stroke-linejoin="round"/>
<text x="205.5" y="208" font-size="13" fill="#e8553a" text-anchor="start" font-weight="bold">1/x</text>
<text x="94.5" y="235.4" font-size="13" fill="#15803d" text-anchor="start"></text>
<text x="156.8" y="233.6" font-size="13" fill="#15803d" text-anchor="start" font-weight="bold">1/x²</text>
<text x="150" y="22" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">tails on [1, ∞)</text>
<text x="150" y="292" font-size="13" fill="#15803d" text-anchor="middle">∫ 1/x² = 1 (finite)</text>
<text x="150" y="310" font-size="13" fill="#e8553a" text-anchor="middle">∫ 1/x = ∞ (log grows forever)</text>
<polygon points="320.2,250 320.2,40.1 321.6,64.1 323,81.4 324.5,94.6 325.9,105.1 327.3,113.8 328.7,121 330.2,127.2 331.6,132.6 333,137.4 334.4,141.6 335.9,145.3 337.3,148.7 338.7,151.8 340.2,154.7 341.6,157.2 343,159.6 344.4,161.9 345.9,163.9 347.3,165.8 348.7,167.6 350.1,169.3 351.6,170.9 353,172.4 354.4,173.8 355.8,175.2 357.3,176.4 358.7,177.7 360.1,178.8 361.5,179.9 363,181 364.4,182 365.8,182.9 367.2,183.8 368.7,184.7 370.1,185.6 371.5,186.4 372.9,187.2 374.4,187.9 375.8,188.7 377.2,189.4 378.6,190.1 380.1,190.7 381.5,191.4 382.9,192 384.3,192.6 385.8,193.2 387.2,193.7 388.6,194.3 390.1,194.8 391.5,195.3 392.9,195.8 394.3,196.3 395.8,196.8 397.2,197.3 398.6,197.7 400,198.1 401.5,198.6 402.9,199 404.3,199.4 405.7,199.8 407.2,200.2 408.6,200.6 410,200.9 411.4,201.3 412.9,201.7 414.3,202 415.7,202.4 417.1,202.7 418.6,203 420,203.3 421.4,203.6 422.8,204 424.3,204.3 425.7,204.6 427.1,204.8 428.5,205.1 430,205.4 431.4,205.7 432.8,205.9 434.2,206.2 435.7,206.5 437.1,206.7 438.5,207 440,207.2 441.4,207.5 442.8,207.7 444.2,207.9 445.7,208.2 447.1,208.4 448.5,208.6 449.9,208.8 451.4,209.1 452.8,209.3 454.2,209.5 455.6,209.7 457.1,209.9 458.5,210.1 459.9,210.3 461.3,210.5 462.8,210.7 464.2,210.9 465.6,211 467,211.2 468.5,211.4 469.9,211.6 471.3,211.8 472.7,211.9 474.2,212.1 475.6,212.3 477,212.4 478.4,212.6 479.9,212.8 481.3,212.9 482.7,213.1 484.1,213.2 485.6,213.4 487,213.5 488.4,213.7 489.9,213.8 491.3,214 492.7,214.1 494.1,214.3 495.6,214.4 497,214.6 498.4,214.7 499.8,214.8 501.3,215 502.7,215.1 504.1,215.2 505.5,215.4 507,215.5 508.4,215.6 509.8,215.7 511.2,215.9 512.7,216 514.1,216.1 515.5,216.2 516.9,216.4 518.4,216.5 519.8,216.6 521.2,216.7 522.6,216.8 524.1,216.9 525.5,217 526.9,217.2 528.3,217.3 529.8,217.4 531.2,217.5 532.6,217.6 534,217.7 534,250" fill="#15803d" fill-opacity="0.18" stroke="#15803d" stroke-width="0" stroke-linejoin="round"/>
<line x1="315" y1="250" x2="545" y2="250" stroke="#64748b" stroke-width="1.3"/>
<line x1="315" y1="40" x2="315" y2="250" stroke="#64748b" stroke-width="1.3"/>
<line x1="424.5" y1="247" x2="424.5" y2="253" stroke="#64748b"/>
<text x="424.5" y="267" font-size="13" fill="#64748b" text-anchor="middle">½</text>
<line x1="534" y1="247" x2="534" y2="253" stroke="#64748b"/>
<text x="534" y="267" font-size="13" fill="#64748b" text-anchor="middle">1</text>
<line x1="312" y1="185.4" x2="318" y2="185.4" stroke="#64748b"/>
<text x="309" y="189.4" font-size="13" fill="#64748b" text-anchor="end">2</text>
<line x1="312" y1="120.8" x2="318" y2="120.8" stroke="#64748b"/>
<text x="309" y="124.8" font-size="13" fill="#64748b" text-anchor="end">4</text>
<line x1="312" y1="56.2" x2="318" y2="56.2" stroke="#64748b"/>
<text x="309" y="60.2" font-size="13" fill="#64748b" text-anchor="end">6</text>
<text x="543" y="244" font-size="13" fill="#64748b" text-anchor="end" font-style="italic">x</text>
<polyline points="320.2,40.1 321.6,64.1 323,81.4 324.5,94.6 325.9,105.1 327.3,113.8 328.7,121 330.2,127.2 331.6,132.6 333,137.4 334.4,141.6 335.9,145.3 337.3,148.7 338.7,151.8 340.2,154.7 341.6,157.2 343,159.6 344.4,161.9 345.9,163.9 347.3,165.8 348.7,167.6 350.1,169.3 351.6,170.9 353,172.4 354.4,173.8 355.8,175.2 357.3,176.4 358.7,177.7 360.1,178.8 361.5,179.9 363,181 364.4,182 365.8,182.9 367.2,183.8 368.7,184.7 370.1,185.6 371.5,186.4 372.9,187.2 374.4,187.9 375.8,188.7 377.2,189.4 378.6,190.1 380.1,190.7 381.5,191.4 382.9,192 384.3,192.6 385.8,193.2 387.2,193.7 388.6,194.3 390.1,194.8 391.5,195.3 392.9,195.8 394.3,196.3 395.8,196.8 397.2,197.3 398.6,197.7 400,198.1 401.5,198.6 402.9,199 404.3,199.4 405.7,199.8 407.2,200.2 408.6,200.6 410,200.9 411.4,201.3 412.9,201.7 414.3,202 415.7,202.4 417.1,202.7 418.6,203 420,203.3 421.4,203.6 422.8,204 424.3,204.3 425.7,204.6 427.1,204.8 428.5,205.1 430,205.4 431.4,205.7 432.8,205.9 434.2,206.2 435.7,206.5 437.1,206.7 438.5,207 440,207.2 441.4,207.5 442.8,207.7 444.2,207.9 445.7,208.2 447.1,208.4 448.5,208.6 449.9,208.8 451.4,209.1 452.8,209.3 454.2,209.5 455.6,209.7 457.1,209.9 458.5,210.1 459.9,210.3 461.3,210.5 462.8,210.7 464.2,210.9 465.6,211 467,211.2 468.5,211.4 469.9,211.6 471.3,211.8 472.7,211.9 474.2,212.1 475.6,212.3 477,212.4 478.4,212.6 479.9,212.8 481.3,212.9 482.7,213.1 484.1,213.2 485.6,213.4 487,213.5 488.4,213.7 489.9,213.8 491.3,214 492.7,214.1 494.1,214.3 495.6,214.4 497,214.6 498.4,214.7 499.8,214.8 501.3,215 502.7,215.1 504.1,215.2 505.5,215.4 507,215.5 508.4,215.6 509.8,215.7 511.2,215.9 512.7,216 514.1,216.1 515.5,216.2 516.9,216.4 518.4,216.5 519.8,216.6 521.2,216.7 522.6,216.8 524.1,216.9 525.5,217 526.9,217.2 528.3,217.3 529.8,217.4 531.2,217.5 532.6,217.6 534,217.7" fill="none" stroke="#15803d" stroke-width="2.5" stroke-linejoin="round"/>
<polyline points="348.7,40.2 350,47.6 351.2,54.5 352.4,61 353.7,67 354.9,72.7 356.1,78 357.4,83 358.6,87.7 359.9,92.2 361.1,96.4 362.3,100.5 363.6,104.3 364.8,107.9 366,111.3 367.3,114.6 368.5,117.7 369.7,120.7 371,123.6 372.2,126.3 373.4,128.9 374.7,131.4 375.9,133.8 377.1,136.1 378.4,138.3 379.6,140.5 380.9,142.5 382.1,144.5 383.3,146.4 384.6,148.3 385.8,150 387,151.8 388.3,153.4 389.5,155 390.7,156.6 392,158.1 393.2,159.5 394.4,160.9 395.7,162.3 396.9,163.6 398.2,164.9 399.4,166.1 400.6,167.3 401.9,168.5 403.1,169.7 404.3,170.8 405.6,171.9 406.8,172.9 408,173.9 409.3,174.9 410.5,175.9 411.7,176.8 413,177.8 414.2,178.7 415.4,179.5 416.7,180.4 417.9,181.2 419.2,182.1 420.4,182.8 421.6,183.6 422.9,184.4 424.1,185.1 425.3,185.9 426.6,186.6 427.8,187.3 429,187.9 430.3,188.6 431.5,189.3 432.7,189.9 434,190.5 435.2,191.1 436.4,191.7 437.7,192.3 438.9,192.9 440.2,193.5 441.4,194 442.6,194.5 443.9,195.1 445.1,195.6 446.3,196.1 447.6,196.6 448.8,197.1 450,197.6 451.3,198.1 452.5,198.5 453.7,199 455,199.4 456.2,199.9 457.5,200.3 458.7,200.7 459.9,201.2 461.2,201.6 462.4,202 463.6,202.4 464.9,202.8 466.1,203.2 467.3,203.5 468.6,203.9 469.8,204.3 471,204.6 472.3,205 473.5,205.4 474.7,205.7 476,206 477.2,206.4 478.5,206.7 479.7,207 480.9,207.3 482.2,207.7 483.4,208 484.6,208.3 485.9,208.6 487.1,208.9 488.3,209.2 489.6,209.5 490.8,209.7 492,210 493.3,210.3 494.5,210.6 495.7,210.8 497,211.1 498.2,211.4 499.5,211.6 500.7,211.9 501.9,212.1 503.2,212.4 504.4,212.6 505.6,212.9 506.9,213.1 508.1,213.4 509.3,213.6 510.6,213.8 511.8,214 513,214.3 514.3,214.5 515.5,214.7 516.8,214.9 518,215.1 519.2,215.3 520.5,215.6 521.7,215.8 522.9,216 524.2,216.2 525.4,216.4 526.6,216.6 527.9,216.8 529.1,216.9 530.3,217.1 531.6,217.3 532.8,217.5 534,217.7" fill="none" stroke="#e8553a" stroke-width="2.5" stroke-linejoin="round"/>
<text x="387.3" y="114.3" font-size="13" fill="#e8553a" text-anchor="start" font-weight="bold">1/x</text>
<text x="424.5" y="227.4" font-size="13" fill="#15803d" text-anchor="start" font-weight="bold">1/√x</text>
<text x="430" y="22" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">spikes at 0</text>
<text x="430" y="292" font-size="13" fill="#15803d" text-anchor="middle">∫ 1/√x = 2 (finite)</text>
<text x="430" y="310" font-size="13" fill="#e8553a" text-anchor="middle">∫ 1/x = ∞ again</text>
</g>
</svg>
```

### Comparison tests

For $f, g \ge 0$:

- **Direct comparison:** if $f \le g$ and $\int g$ converges, so does $\int f$; if $\int f$ diverges, so does $\int g$.
- **Limit comparison:** if $\frac{f(x)}{g(x)} \to L$ with $0 < L < \infty$ at the bad point, then $\int f$ and $\int g$ converge or diverge together.

So you only need to know how the integrand behaves near each bad point, and compare with $x^{-p}$. For example $\int_0^\infty\frac{dx}{\sqrt x(1 + x)}$: near 0 it is like $x^{-1/2}$ (fine, $p < 1$), near $\infty$ like $x^{-3/2}$ (fine, $p > 1$). So it converges, and $x = u^2$ gives $\int_0^\infty\frac{2\,du}{1 + u^2} = \pi$.

More quick verdicts:

- $\int_0^1\ln x\,dx = \Big[x\ln x - x\Big]_0^1 = -1$, because $x\ln x \to 0$. Converges.
- $\int_1^\infty\frac{\ln x}{x^2}dx = 1$ (parts). Converges: $\ln x$ grows slower than any power.
- $\int_2^\infty\frac{dx}{x\ln x} = \Big[\ln\ln x\Big]_2^\infty$: **diverges**, even though $\frac{1}{x\ln x}$ is smaller than $\frac1x$ only by a log.
- $\int_0^\infty x^{a-1}e^{-x}dx$ converges exactly when $a > 0$ (near 0 it is like $x^{a-1}$; at $\infty$ the exponential wins).

### Absolute and conditional convergence

If $\int|f|$ converges then $\int f$ converges (**absolute convergence**). The converse fails. The standard example is $\int_0^\infty\frac{\sin x}{x}dx$:

- *It converges.* Near 0 the integrand tends to 1, so there is no problem there. On $[1, R]$, parts gives $\int_1^R\frac{\sin x}{x}dx = \Big[-\frac{\cos x}{x}\Big]_1^R - \int_1^R\frac{\cos x}{x^2}dx$. The bracket has a limit as $R \to \infty$, and the last integral converges absolutely since $\left|\frac{\cos x}{x^2}\right| \le \frac{1}{x^2}$. (Its value is $\frac\pi2$.)
- *It does not converge absolutely.* On $[k\pi, (k+1)\pi]$, $\frac{|\sin x|}{x} \ge \frac{|\sin x|}{(k+1)\pi}$, and $\int_{k\pi}^{(k+1)\pi}|\sin x|\,dx = 2$. So $\int_0^{N\pi}\frac{|\sin x|}{x}dx \ge \frac2\pi\sum_{k=1}^{N}\frac1k$, which grows without bound like the harmonic series.

### Gamma, Beta and the Gaussian (JAM, GATE)

The **Gamma function** is $\Gamma(s) = \int_0^\infty x^{s-1}e^{-x}dx$ for $s > 0$. Parts gives $\Gamma(s + 1) = s\,\Gamma(s)$, and $\Gamma(1) = 1$, so $\Gamma(n + 1) = n!$. Thus $\int_0^\infty x^2e^{-x}dx = 2! = 2$ instantly.

The **Gaussian integral**: $\int_0^\infty e^{-x^2}dx = \frac{\sqrt\pi}{2}$. Here is the classic argument. Call it $G$. Then $G^2 = \int_0^\infty\int_0^\infty e^{-(x^2 + y^2)}dx\,dy$ (the integrand is positive, so the double integral may be computed either way). In polar coordinates over the first quadrant,

$$G^2 = \int_0^{\pi/2}\int_0^\infty e^{-r^2}r\,dr\,d\theta = \frac\pi2\cdot\frac12 = \frac\pi4.$$

So $G = \frac{\sqrt\pi}{2}$, and with $x = u^2$ this gives $\Gamma\left(\frac12\right) = \sqrt\pi$.

The **Beta function** $B(m, n) = \int_0^1 x^{m-1}(1 - x)^{n-1}dx = \frac{\Gamma(m)\Gamma(n)}{\Gamma(m + n)}$ (for $m, n > 0$), and with $x = \sin^2\theta$,

$$\int_0^{\pi/2}\sin^{2m-1}\theta\cos^{2n-1}\theta\,d\theta = \frac12B(m, n).$$

**Example.** $\int_0^{\pi/2}\sin^3\theta\cos^5\theta\,d\theta$: $2m - 1 = 3$, $2n - 1 = 5$, so $m = 2$, $n = 3$, and the answer is $\frac12\cdot\frac{1!\,2!}{4!} =$ **$\dfrac1{24}$**.

```python
from sympy import symbols, integrate, sin, cos, log, exp, pi, oo, sqrt
x = symbols('x', positive=True)
print(integrate(sin(x)**6, (x, 0, pi/2)), integrate(1/(2 + cos(x)), (x, 0, pi/2)))
print(integrate(sin(x)**3*cos(x)**5, (x, 0, pi/2)), integrate(exp(-x**2), (x, 0, oo)))
print(integrate(1/(sqrt(x)*(1 + x)), (x, 0, oo)), integrate(log(1 + x), (x, 0, 1)))
```

This prints `5*pi/32 sqrt(3)*pi/9`, then `1/24 sqrt(pi)/2`, then `pi -1 + 2*log(2)`. (Note $\frac{\sqrt3\,\pi}{9} = \frac{\pi}{3\sqrt3}$.)

## Shortcuts and traps

- **Try the King property first** on any definite integral whose integrand looks unfriendly. If $f(a + b - x)$ relates simply to $f(x)$ (a swap of sin and cos, $x$ to $\pi - x$, $\tan$ to $\cot$), add the two forms.
- **Odd parts vanish on symmetric intervals.** $\int_{-1}^1(x^3 + |x|)\,dx = 0 + 2\cdot\frac12 = 1$. Split any integrand into its even and odd parts if you have to.
- **Check for a hidden discontinuity before using $G(b) - G(a)$.** $\int_{-1}^1\frac{dx}{x^2}$ is **not** $\Big[-\frac1x\Big]_{-1}^1 = -2$. A positive integrand cannot give a negative answer: the integral diverges, because $\frac1{x^2}$ blows up at 0 with $p = 2 \ge 1$.
- **$\int_{-1}^1\frac{dx}{x}$ diverges**, even though the two halves "cancel". Each half must converge on its own. (The symmetric cancellation is called the Cauchy principal value; it is a different thing.)
- **The p-test flips:** at $\infty$ you need $p > 1$, at 0 you need $p < 1$. $\frac1x$ fails at both.
- **Change the limits when you substitute** and never return to the old variable in a definite integral.
- **Greatest-integer and modulus integrands:** find the break points first, split, then integrate each piece.
- **Wallis in a line:** $\int_0^{\pi/2}\sin^n = \int_0^{\pi/2}\cos^n$ = product of $\frac{n-1}{n}\frac{n-3}{n-2}\cdots$, times $\frac\pi2$ only if $n$ is even.
- **Periodic integrands over long ranges:** $\int_0^{10\pi}|\sin x|\,dx = 10\int_0^\pi\sin x\,dx = 20$.

## Test yourself

<details><summary>1. Evaluate the integral of 1/(1 + √(tan x)) from 0 to π/2.</summary>

King: $\tan\left(\frac\pi2 - x\right) = \cot x$, and $\frac{1}{1 + \sqrt{\cot x}} = \frac{\sqrt{\tan x}}{\sqrt{\tan x} + 1}$. The two forms add to 1, so $2I = \frac\pi2$: **π/4**.
</details>

<details><summary>2. Find the limit as n tends to infinity of 1/(n+1) + 1/(n+2) + ... + 1/(2n).</summary>

$\frac1n\sum_{k=1}^n\frac{1}{1 + k/n} \to \int_0^1\frac{dx}{1 + x} =$ **ln 2**.
</details>

<details><summary>3. Evaluate the integral of x² sin x from 0 to π.</summary>

By parts twice: **π² − 4**.
</details>

<details><summary>4. Does the integral of 1/(x (ln x)²) from 2 to infinity converge? If so, to what?</summary>

Put $u = \ln x$: $\int_{\ln 2}^\infty\frac{du}{u^2} = \frac{1}{\ln 2}$. **Converges, to 1/ln 2.** Compare with $\frac{1}{x\ln x}$, which diverges.
</details>

<details><summary>5. For which real a does the integral of x^(a−1)/(1 + x) from 0 to infinity converge?</summary>

Near 0 the integrand is like $x^{a-1}$, which needs $1 - a < 1$, that is $a > 0$. Near $\infty$ it is like $x^{a-2}$, which needs $2 - a > 1$, that is $a < 1$. **Converges exactly for 0 < a < 1.** (Its value is $\frac{\pi}{\sin\pi a}$; at $a = \frac12$ that is the $\pi$ found above.)
</details>

<details><summary>6. Evaluate the integral of cos⁶ x from 0 to π/2, and of sin⁷ x from 0 to π/2.</summary>

Wallis: $\frac56\cdot\frac34\cdot\frac12\cdot\frac\pi2 = \frac{5\pi}{32}$ and $\frac67\cdot\frac45\cdot\frac23 = \frac{16}{35}$.
</details>

<details><summary>7. A student writes that the integral of 1/x² from −1 to 1 equals −2. What went wrong?</summary>

The integrand is unbounded at $x = 0$, inside the interval, so the fundamental theorem does not apply across it. Split at 0: $\int_0^1\frac{dx}{x^2}$ already diverges ($p = 2 \ge 1$), so **the integral diverges**. A positive function cannot have a negative integral.
</details>
