---
id: isi-2026-ugb
exam: isi-cmi
year: 2026
subject: Mathematics (B.Stat and B.Math)
title: ISI Admission Test 2026, B.Stat and B.Math, UGB (written paper)
paper: https://satisfiedmagma.github.io/writings/posts/isi_2026_discussion/
source: unofficial
status: unverified
key: ISI publishes no solutions for UGB and, as of December 2026, has not published this paper either, so every proof here is our own, checked line by line and, where a computer helps, in Python.
marking: 8 questions, 10 marks each (80 in all), answered with full working in an answer booklet; 2 hours. UGB was the afternoon paper of 10 May 2026; B.Stat and B.Math candidates also sat UGA, the multiple-choice paper, in the morning.
notes: The questions come from two public copies made by candidates after the exam, which agree on every question: the "ISI Entrance 2026 UGB Discussion" page on satisfiedmagma.github.io and a typeset copy titled "The UGB paper compiled by Ayush Behera" on Scribd. ISI itself has not released the 2026 UGB paper; the file on ISI's admission site named BStat-BMath-UGB-2026.pdf actually holds the 2025 paper (solved separately on this site). Questions are restated in our own words, and the figure of Q5 is redrawn. Each answer is a full proof: Method 1 is the shortest complete argument we would write in the hall; later methods give a second route or a computer check.
---

## Q1 | long | Coordinate geometry · rational points on lines and circles | - | m=10
(a) The line $y=a+bx$ (with $a,b$ real) passes through $(x_1,y_1)$ and $(x_2,y_2)$, where $x_1,y_1,x_2,y_2$ are rational, $x_1\ne x_2$ and $y_1\ne y_2$. Prove that $a$ and $b$ are rational and that $b\ne0$.

(b) The circle $(x-\alpha)^2+(y-\beta)^2=r^2$ (with $\alpha,\beta,r$ real and $r>0$) passes through $(x_1,y_1)$, $(x_2,y_2)$ and $(x_3,y_3)$, where $x_1,x_2,x_3$ are distinct rationals and $y_1,y_2,y_3$ are distinct rationals. Prove that $\alpha$ and $\beta$ are rational.

### Method 1: Shortcut, subtract to get linear equations with rational coefficients
1. (a) Both points satisfy the equation: $y_1=a+bx_1$ and $y_2=a+bx_2$. Subtracting, $y_2-y_1=b(x_2-x_1)$. As $x_1\ne x_2$, $b=\dfrac{y_2-y_1}{x_2-x_1}$, a quotient of rationals, so $b$ is rational.
2. The numerator $y_2-y_1$ is not $0$, so $b\ne0$. Then $a=y_1-bx_1$ is rational, since sums and products of rationals are rational. **Part (a) proved.**
3. (b) Each point satisfies $x_j^2+y_j^2-2\alpha x_j-2\beta y_j+(\alpha^2+\beta^2-r^2)=0$. Subtracting the equation for point 1 from those for points 2 and 3 removes the unknown constant $\alpha^2+\beta^2-r^2$:
$$2(x_2-x_1)\,\alpha+2(y_2-y_1)\,\beta=x_2^2-x_1^2+y_2^2-y_1^2,$$
$$2(x_3-x_1)\,\alpha+2(y_3-y_1)\,\beta=x_3^2-x_1^2+y_3^2-y_1^2.$$
4. This is a $2\times2$ linear system for $\alpha,\beta$ whose coefficients and right-hand sides are all rational. Its determinant is $\Delta=4\big[(x_2-x_1)(y_3-y_1)-(x_3-x_1)(y_2-y_1)\big]$.
5. $\Delta=0$ would say exactly that the three points are collinear. But the points are distinct (their $x$-coordinates differ), and a line meets a circle in at most two points, so three distinct points on a circle are never collinear. Hence $\Delta\ne0$.
6. By Cramer's rule $\alpha$ and $\beta$ are quotients of rational expressions by the nonzero rational $\Delta$, so both are rational. **Part (b) proved.**

### Method 2: The centre is where two perpendicular bisectors meet
1. The centre $(\alpha,\beta)$ is the same distance $r$ from all three points, so it lies on the perpendicular bisector of each chord.
2. The chord from point 1 to point 2 has midpoint $\left(\tfrac{x_1+x_2}2,\tfrac{y_1+y_2}2\right)$ (rational) and slope $\tfrac{y_2-y_1}{x_2-x_1}$, rational and nonzero by part (a). So its perpendicular bisector has the rational slope $b'=-\tfrac{x_2-x_1}{y_2-y_1}$ and passes through a rational point, so its equation $y=a'+b'x$ has rational intercept $a'$ too (as in part (a), $a'$ is the $y$-coordinate of that point minus $b'$ times its $x$-coordinate). This is where the hypothesis $y_i$ distinct is used: it keeps the bisectors from being vertical.
3. The same holds for the chord from point 1 to point 3, giving $y=a''+b''x$ with rational coefficients.
4. The two bisectors are not parallel (otherwise the three points would be collinear, impossible as in Method 1), so $b'\ne b''$. Their meeting point has $\alpha=\dfrac{a''-a'}{b'-b''}$ and $\beta=a'+b'\alpha$, both rational. **Proved.**

### Check it by computer
```python
from fractions import Fraction as Fr
pts = [(Fr(-3), Fr(4)), (Fr(4), Fr(-3)), (Fr(5), Fr(0))]   # three rational points on x^2 + y^2 = 25, shifted below
pts = [(x + Fr(1, 2), y - Fr(2, 3)) for x, y in pts]        # centre should come out as (1/2, -2/3)
(x1, y1), (x2, y2), (x3, y3) = pts
A = [[2*(x2-x1), 2*(y2-y1)], [2*(x3-x1), 2*(y3-y1)]]
b = [x2**2-x1**2+y2**2-y1**2, x3**2-x1**2+y3**2-y1**2]
D = A[0][0]*A[1][1] - A[0][1]*A[1][0]
alpha = (b[0]*A[1][1] - A[0][1]*b[1]) / D
beta = (A[0][0]*b[1] - b[0]*A[1][0]) / D
print(alpha, beta)                                          # 1/2 -2/3, exact rationals
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Cramer's rule](https://en.wikipedia.org/wiki/Cramer%27s_rule)

## Q2 | long | Calculus · curve sketching | - | m=10
Sketch the graph of $y=(\ln x)^2+(\ln x)^{-2}$, giving reasons for its shape.

### Method 1: Shortcut, substitute $t=\ln x$ and use AM-GM
1. **Domain.** We need $x>0$ for $\ln x$, and $\ln x\ne0$ for the second term, so $x\in(0,1)\cup(1,\infty)$. Put $t=\ln x$, which runs over all nonzero reals, and $y=t^2+\dfrac1{t^2}$.
2. **Lowest value.** By AM-GM (or $(t-\tfrac1t)^2\ge0$), $t^2+\tfrac1{t^2}\ge2$, with equality exactly when $t^2=1$, that is $t=\pm1$, $x=e$ or $x=\tfrac1e$. So $y\ge2$, the minimum $2$ is reached at two points, and the curve never meets the $x$-axis.
3. **Symmetry.** Replacing $x$ by $\tfrac1x$ changes $t$ to $-t$ and leaves $y$ unchanged. So the graph over $(0,1)$ is the graph over $(1,\infty)$ squeezed by the map $x\mapsto\tfrac1x$.
4. **Ends.** As $x\to0^+$, $t\to-\infty$ and $y\to\infty$. As $x\to1$ from either side, $t\to0$ and $\tfrac1{t^2}\to\infty$: the line $x=1$ is a vertical asymptote with both branches going up. As $x\to\infty$, $y\approx(\ln x)^2\to\infty$, but slowly: $y/x\to0$, so there is no slant asymptote.
5. **Rise and fall.** $\dfrac{dy}{dx}=\dfrac{2t-2t^{-3}}{x}=\dfrac{2(t^4-1)}{x\,t^3}$. With $x>0$, the sign is that of $(t^4-1)/t^3$: negative for $t<-1$, positive for $-1<t<0$, negative for $0<t<1$, positive for $t>1$. So $y$ falls on $(0,\tfrac1e)$, rises on $(\tfrac1e,1)$, falls on $(1,e)$ and rises on $(e,\infty)$.
6. **Bending.** Differentiating again, $\dfrac{d^2y}{dx^2}=\dfrac{2\left(1+3t^{-4}-t+t^{-3}\right)}{x^2}=\dfrac{2\,h(t)}{x^2t^4}$ with $h(t)=3+t+t^4-t^5$.
7. For $t<0$ every part of $h$ helps: $t^4-t^5>0$, and $3+t<0$ only when $t<-3$, where $t^4$ alone beats $|t|$. So $h>0$ and the left branch is convex throughout. For $t>0$, $h(0)=3>0$, $h$ eventually goes to $-\infty$, and $h'(t)=1+4t^3-5t^4$ changes sign once, so $h$ has exactly one positive root $t_0\approx1.6406$. The right branch is convex for $1<x<e^{t_0}\approx5.16$ and concave after that: one point of inflection, at about $(5.16,\,3.06)$.
8. **The sketch.** Two U-shaped branches standing on the line $y=2$, touching it at $(\tfrac1e,2)$ and $(e,2)$, both shooting up along $x=1$. The left branch also shoots up as $x\to0^+$; the right branch climbs ever more slowly as $x\to\infty$, bending over after $x\approx5.16$.

```figure The two branches of the curve. Both touch the dotted line y = 2 at their lowest points (coral), both run up the asymptote x = 1 (dashed), and the right branch turns from convex to concave at the green point.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graph of y equals log x squared plus its reciprocal, with two branches, minima of 2 at x equals 1 over e and x equals e, and a vertical asymptote at x equals 1">
<rect width="560" height="300" fill="#f7f8fe"/>
<line x1="50" y1="260" x2="540" y2="260" stroke="#1b2160" stroke-width="1.5"/>
<line x1="50" y1="270" x2="50" y2="15" stroke="#1b2160" stroke-width="1.5"/>
<line x1="90.0" y1="15" x2="90.0" y2="260" stroke="#64748b" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="50" y1="204.0" x2="540" y2="204.0" stroke="#64748b" stroke-width="1" stroke-dasharray="2 4"/>
<path d="M52.2,20.6 L52.3,27.7 L52.4,34.3 L52.5,40.6 L52.6,46.6 L52.7,52.2 L52.8,57.6 L52.9,62.6 L53.0,67.5 L53.1,72.1 L53.2,76.5 L53.3,80.8 L53.4,84.8 L53.5,88.7 L53.6,92.4 L53.7,96.0 L53.8,99.4 L53.9,102.7 L54.0,105.9 L54.1,108.9 L54.2,111.9 L54.3,114.7 L54.4,117.4 L54.5,120.1 L54.6,122.6 L54.7,125.1 L54.8,127.5 L54.9,129.8 L55.0,132.1 L55.1,134.3 L55.2,136.4 L55.3,138.4 L55.4,140.4 L55.5,142.3 L55.6,144.2 L55.7,146.0 L55.8,147.7 L55.9,149.5 L56.0,151.1 L56.1,152.7 L56.2,154.3 L56.3,155.8 L56.4,157.3 L56.5,158.8 L56.6,160.2 L56.7,161.5 L56.8,162.9 L56.9,164.2 L57.0,165.4 L57.1,166.7 L57.2,167.9 L57.3,169.0 L57.4,170.2 L57.5,171.3 L57.6,172.3 L57.7,173.4 L57.8,174.4 L57.9,175.4 L58.0,176.4 L58.1,177.3 L58.2,178.3 L58.3,179.2 L58.4,180.1 L58.5,180.9 L58.6,181.7 L58.7,182.6 L58.8,183.4 L58.9,184.1 L59.0,184.9 L59.1,185.6 L59.2,186.3 L59.3,187.0 L59.4,187.7 L59.5,188.4 L59.6,189.0 L59.7,189.6 L59.8,190.3 L59.9,190.8 L60.0,191.4 L60.1,192.0 L60.2,192.5 L60.3,193.1 L60.4,193.6 L60.5,194.1 L60.6,194.6 L60.7,195.0 L60.8,195.5 L60.9,195.9 L61.0,196.4 L61.1,196.8 L61.2,197.2 L61.3,197.6 L61.4,198.0 L61.5,198.3 L61.6,198.7 L61.7,199.0 L61.8,199.4 L61.9,199.7 L62.0,200.0 L62.1,200.3 L62.2,200.5 L62.3,200.8 L62.4,201.1 L62.5,201.3 L62.6,201.6 L62.7,201.8 L62.8,202.0 L62.9,202.2 L63.0,202.4 L63.1,202.6 L63.2,202.7 L63.3,202.9 L63.4,203.0 L63.5,203.2 L63.6,203.3 L63.7,203.4 L63.8,203.5 L63.9,203.6 L64.0,203.7 L64.1,203.8 L64.2,203.8 L64.3,203.9 L64.4,203.9 L64.4,204.0 L64.5,204.0 L64.6,204.0 L64.7,204.0 L64.8,204.0 L64.9,204.0 L65.0,203.9 L65.1,203.9 L65.2,203.9 L65.3,203.8 L65.4,203.7 L65.5,203.6 L65.6,203.6 L65.7,203.4 L65.8,203.3 L65.9,203.2 L66.0,203.1 L66.1,202.9 L66.2,202.8 L66.3,202.6 L66.4,202.4 L66.5,202.3 L66.6,202.1 L66.7,201.8 L66.8,201.6 L66.9,201.4 L67.0,201.2 L67.1,200.9 L67.2,200.6 L67.3,200.4 L67.4,200.1 L67.5,199.8 L67.6,199.5 L67.7,199.1 L67.8,198.8 L67.9,198.5 L68.0,198.1 L68.1,197.7 L68.2,197.3 L68.3,196.9 L68.4,196.5 L68.5,196.1 L68.6,195.7 L68.7,195.2 L68.8,194.8 L68.9,194.3 L69.0,193.8 L69.1,193.3 L69.2,192.8 L69.3,192.2 L69.4,191.7 L69.5,191.1 L69.6,190.5 L69.7,189.9 L69.8,189.3 L69.9,188.7 L70.0,188.1 L70.1,187.4 L70.2,186.7 L70.3,186.1 L70.4,185.3 L70.5,184.6 L70.6,183.9 L70.7,183.1 L70.8,182.3 L70.9,181.5 L71.0,180.7 L71.1,179.9 L71.2,179.0 L71.3,178.1 L71.4,177.2 L71.5,176.3 L71.6,175.4 L71.7,174.4 L71.8,173.4 L71.9,172.4 L72.0,171.4 L72.1,170.4 L72.2,169.3 L72.3,168.2 L72.4,167.1 L72.5,165.9 L72.6,164.7 L72.7,163.5 L72.8,162.3 L72.9,161.0 L73.0,159.7 L73.1,158.4 L73.2,157.1 L73.3,155.7 L73.4,154.3 L73.5,152.8 L73.6,151.4 L73.7,149.9 L73.8,148.3 L73.9,146.7 L74.0,145.1 L74.1,143.5 L74.2,141.8 L74.3,140.1 L74.4,138.3 L74.5,136.5 L74.6,134.6 L74.7,132.7 L74.8,130.8 L74.9,128.8 L75.0,126.8 L75.1,124.7 L75.2,122.6 L75.3,120.4 L75.4,118.2 L75.5,115.9 L75.6,113.6 L75.7,111.2 L75.8,108.8 L75.9,106.3 L76.0,103.7 L76.1,101.1 L76.2,98.4 L76.3,95.6 L76.4,92.8 L76.5,89.9 L76.6,86.9 L76.7,83.9 L76.8,80.7 L76.9,77.5 L77.0,74.2 L77.1,70.9 L77.2,67.4 L77.3,63.9 L77.4,60.2 L77.5,56.5 L77.6,52.7 L77.7,48.7 L77.8,44.7 L77.9,40.5 L78.0,36.3 L78.1,31.9 L78.2,27.4 L78.3,22.7" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<path d="M106.6,23.8 L107.7,47.3 L108.8,67.0 L109.9,83.5 L111.0,97.7 L112.1,109.8 L113.2,120.3 L114.3,129.4 L115.4,137.4 L116.5,144.4 L117.6,150.6 L118.7,156.1 L119.8,161.0 L120.9,165.4 L122.0,169.3 L123.1,172.9 L124.2,176.0 L125.3,178.9 L126.4,181.5 L127.5,183.8 L128.6,185.9 L129.7,187.8 L130.8,189.6 L131.9,191.2 L133.0,192.6 L134.1,193.9 L135.2,195.1 L136.4,196.1 L137.5,197.1 L138.6,198.0 L139.7,198.8 L140.8,199.5 L141.9,200.1 L143.0,200.7 L144.1,201.2 L145.2,201.7 L146.3,202.1 L147.4,202.5 L148.5,202.8 L149.6,203.0 L150.7,203.3 L151.8,203.5 L152.9,203.6 L154.0,203.8 L155.1,203.9 L156.2,203.9 L157.3,204.0 L158.4,204.0 L159.5,204.0 L160.6,204.0 L161.7,203.9 L162.8,203.9 L163.9,203.8 L165.0,203.7 L166.1,203.5 L167.2,203.4 L168.3,203.3 L169.4,203.1 L170.5,202.9 L171.6,202.7 L172.7,202.5 L173.8,202.3 L174.9,202.1 L176.0,201.9 L177.1,201.6 L178.3,201.4 L179.4,201.1 L180.5,200.8 L181.6,200.6 L182.7,200.3 L183.8,200.0 L184.9,199.7 L186.0,199.4 L187.1,199.1 L188.2,198.8 L189.3,198.4 L190.4,198.1 L191.5,197.8 L192.6,197.4 L193.7,197.1 L194.8,196.7 L195.9,196.4 L197.0,196.0 L198.1,195.7 L199.2,195.3 L200.3,195.0 L201.4,194.6 L202.5,194.2 L203.6,193.8 L204.7,193.5 L205.8,193.1 L206.9,192.7 L208.0,192.3 L209.1,191.9 L210.2,191.5 L211.3,191.1 L212.4,190.8 L213.5,190.4 L214.6,190.0 L215.7,189.6 L216.8,189.2 L217.9,188.8 L219.1,188.4 L220.2,187.9 L221.3,187.5 L222.4,187.1 L223.5,186.7 L224.6,186.3 L225.7,185.9 L226.8,185.5 L227.9,185.1 L229.0,184.7 L230.1,184.3 L231.2,183.8 L232.3,183.4 L233.4,183.0 L234.5,182.6 L235.6,182.2 L236.7,181.7 L237.8,181.3 L238.9,180.9 L240.0,180.5 L241.1,180.1 L242.2,179.6 L243.3,179.2 L244.4,178.8 L245.5,178.4 L246.6,178.0 L247.7,177.5 L248.8,177.1 L249.9,176.7 L251.0,176.3 L252.1,175.8 L253.2,175.4 L254.3,175.0 L255.4,174.6 L256.5,174.2 L257.6,173.7 L258.7,173.3 L259.8,172.9 L261.0,172.5 L262.1,172.0 L263.2,171.6 L264.3,171.2 L265.4,170.8 L266.5,170.3 L267.6,169.9 L268.7,169.5 L269.8,169.1 L270.9,168.7 L272.0,168.2 L273.1,167.8 L274.2,167.4 L275.3,167.0 L276.4,166.6 L277.5,166.1 L278.6,165.7 L279.7,165.3 L280.8,164.9 L281.9,164.5 L283.0,164.0 L284.1,163.6 L285.2,163.2 L286.3,162.8 L287.4,162.4 L288.5,161.9 L289.6,161.5 L290.7,161.1 L291.8,160.7 L292.9,160.3 L294.0,159.9 L295.1,159.5 L296.2,159.0 L297.3,158.6 L298.4,158.2 L299.5,157.8 L300.6,157.4 L301.8,157.0 L302.9,156.6 L304.0,156.2 L305.1,155.7 L306.2,155.3 L307.3,154.9 L308.4,154.5 L309.5,154.1 L310.6,153.7 L311.7,153.3 L312.8,152.9 L313.9,152.5 L315.0,152.1 L316.1,151.7 L317.2,151.3 L318.3,150.9 L319.4,150.4 L320.5,150.0 L321.6,149.6 L322.7,149.2 L323.8,148.8 L324.9,148.4 L326.0,148.0 L327.1,147.6 L328.2,147.2 L329.3,146.8 L330.4,146.4 L331.5,146.0 L332.6,145.6 L333.7,145.2 L334.8,144.8 L335.9,144.4 L337.0,144.0 L338.1,143.6 L339.2,143.3 L340.3,142.9 L341.4,142.5 L342.5,142.1 L343.7,141.7 L344.8,141.3 L345.9,140.9 L347.0,140.5 L348.1,140.1 L349.2,139.7 L350.3,139.3 L351.4,138.9 L352.5,138.6 L353.6,138.2 L354.7,137.8 L355.8,137.4 L356.9,137.0 L358.0,136.6 L359.1,136.2 L360.2,135.9 L361.3,135.5 L362.4,135.1 L363.5,134.7 L364.6,134.3 L365.7,133.9 L366.8,133.6 L367.9,133.2 L369.0,132.8 L370.1,132.4 L371.2,132.0 L372.3,131.7 L373.4,131.3 L374.5,130.9 L375.6,130.5 L376.7,130.1 L377.8,129.8 L378.9,129.4 L380.0,129.0 L381.1,128.6 L382.2,128.3 L383.3,127.9 L384.4,127.5 L385.6,127.1 L386.7,126.8 L387.8,126.4 L388.9,126.0 L390.0,125.7 L391.1,125.3 L392.2,124.9 L393.3,124.6 L394.4,124.2 L395.5,123.8 L396.6,123.5 L397.7,123.1 L398.8,122.7 L399.9,122.4 L401.0,122.0 L402.1,121.6 L403.2,121.3 L404.3,120.9 L405.4,120.5 L406.5,120.2 L407.6,119.8 L408.7,119.4 L409.8,119.1 L410.9,118.7 L412.0,118.4 L413.1,118.0 L414.2,117.6 L415.3,117.3 L416.4,116.9 L417.5,116.6 L418.6,116.2 L419.7,115.9 L420.8,115.5 L421.9,115.1 L423.0,114.8 L424.1,114.4 L425.2,114.1 L426.4,113.7 L427.5,113.4 L428.6,113.0 L429.7,112.7 L430.8,112.3 L431.9,112.0 L433.0,111.6 L434.1,111.3 L435.2,110.9 L436.3,110.6 L437.4,110.2 L438.5,109.9 L439.6,109.5 L440.7,109.2 L441.8,108.8 L442.9,108.5 L444.0,108.1 L445.1,107.8 L446.2,107.5 L447.3,107.1 L448.4,106.8 L449.5,106.4 L450.6,106.1 L451.7,105.7 L452.8,105.4 L453.9,105.1 L455.0,104.7 L456.1,104.4 L457.2,104.0 L458.3,103.7 L459.4,103.4 L460.5,103.0 L461.6,102.7 L462.7,102.3 L463.8,102.0 L464.9,101.7 L466.0,101.3 L467.1,101.0 L468.3,100.7 L469.4,100.3 L470.5,100.0 L471.6,99.7 L472.7,99.3 L473.8,99.0 L474.9,98.7 L476.0,98.3 L477.1,98.0 L478.2,97.7 L479.3,97.3 L480.4,97.0 L481.5,96.7 L482.6,96.3 L483.7,96.0 L484.8,95.7 L485.9,95.4 L487.0,95.0 L488.1,94.7 L489.2,94.4 L490.3,94.0 L491.4,93.7 L492.5,93.4 L493.6,93.1 L494.7,92.7 L495.8,92.4 L496.9,92.1 L498.0,91.8 L499.1,91.4 L500.2,91.1 L501.3,90.8 L502.4,90.5 L503.5,90.2 L504.6,89.8 L505.7,89.5 L506.8,89.2 L507.9,88.9 L509.0,88.6 L510.2,88.2 L511.3,87.9 L512.4,87.6 L513.5,87.3 L514.6,87.0 L515.7,86.7 L516.8,86.3 L517.9,86.0 L519.0,85.7 L520.1,85.4 L521.2,85.1 L522.3,84.8 L523.4,84.4 L524.5,84.1 L525.6,83.8 L526.7,83.5 L527.8,83.2 L528.9,82.9 L530.0,82.6" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<circle cx="64.7" cy="204.0" r="4.5" fill="#e8553a"/>
<circle cx="158.7" cy="204.0" r="4.5" fill="#e8553a"/>
<circle cx="256.3" cy="174.2" r="4.5" fill="#15803d"/>
<text x="50.7" y="226.0" font-size="13" fill="#1b2160">(1/e, 2)</text>
<text x="138.7" y="226.0" font-size="13" fill="#1b2160">(e, 2)</text>
<text x="236.3" y="162.2" font-size="13" fill="#15803d">inflection, x ≈ 5.16</text>
<text x="74.0" y="292" font-size="13" fill="#64748b">x = 1</text>
<text x="20" y="209.0" font-size="13" fill="#1b2160">2</text>
<text x="544" y="264" font-size="14" fill="#1b2160">x</text>
<text x="30" y="22" font-size="14" fill="#1b2160">y</text>
<text x="126.0" y="278" font-size="13" fill="#1b2160">2</text>
<text x="206.0" y="278" font-size="13" fill="#1b2160">4</text>
<text x="286.0" y="278" font-size="13" fill="#1b2160">6</text>
<text x="366.0" y="278" font-size="13" fill="#1b2160">8</text>
<text x="446.0" y="278" font-size="13" fill="#1b2160">10</text>
<text x="526.0" y="278" font-size="13" fill="#1b2160">12</text>
</svg>
```

### Method 2: Read the shape from $t^2+1/t^2$ alone
1. As a function of $t$, $g(t)=t^2+\tfrac1{t^2}$ is even, has minimum $2$ at $t=\pm1$, and blows up at $t=0$ and at $t=\pm\infty$.
2. $x=e^t$ is increasing, so the graph in $x$ has the same order of rises and falls as $g$ in $t$, with $t=-1,0,1$ moved to $x=\tfrac1e,1,e$. Only the bending can change, because the map stretches the right half and squeezes the left half, which is why the slow growth for large $x$ produces an inflection point that $g$ itself does not have.

### Check it by computer
```python
import numpy as np, sympy as sp
f = lambda x: np.log(x)**2 + np.log(x)**-2
xs = np.concatenate([np.linspace(0.01, 0.99, 20000), np.linspace(1.01, 50, 20000)])
print(round(f(xs).min(), 6), round(f(np.e), 6), round(f(1/np.e), 6))      # 2 at e and 1/e
t = sp.symbols('t')
t0 = [r for r in sp.Poly(t**5 - t**4 - t - 3, t).nroots() if r.is_real][0]
print(round(float(t0), 4), round(float(sp.exp(t0)), 3), round(f(float(sp.exp(t0))), 3))   # 1.6406 5.158 3.063
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Inflection point](https://en.wikipedia.org/wiki/Inflection_point)

## Q3 | long | Algebra · AM-GM with logarithms | - | m=10
Let $n\ge2$ and let $S$ be the set of $(x_1,\dots,x_n)$ with every $x_i$ in $(0,1)$. Define
$$f(x_1,\dots,x_n)=\log_{x_1}\!\left(x_2^{\,2}\right)+\log_{x_2}\!\left(x_3^{\,3}\right)+\cdots+\log_{x_{n-1}}\!\left(x_n^{\,n}\right)+\log_{x_n}x_1 .$$
Find the minimum value of $f$ on $S$.

### Method 1: Shortcut, the terms are positive and their product is $n!$
1. Write $a_i=\ln x_i$. Every $x_i$ is in $(0,1)$, so every $a_i<0$. Change of base gives $\log_{x_{i-1}}\!\left(x_i^{\,i}\right)=\dfrac{i\,a_i}{a_{i-1}}$ for $i=2,\dots,n$, and $\log_{x_n}x_1=\dfrac{a_1}{a_n}$.
2. So $f$ is a sum of $n$ terms $T_2=\tfrac{2a_2}{a_1},\ T_3=\tfrac{3a_3}{a_2},\ \dots,\ T_n=\tfrac{na_n}{a_{n-1}},\ T_1=\tfrac{a_1}{a_n}$. Each is a positive number times a ratio of two negatives, so each is positive.
3. Their product telescopes: $T_1T_2\cdots T_n=(2\cdot3\cdots n)\cdot\dfrac{a_2}{a_1}\cdot\dfrac{a_3}{a_2}\cdots\dfrac{a_n}{a_{n-1}}\cdot\dfrac{a_1}{a_n}=n!$.
4. AM-GM for $n$ positive numbers: $f=T_1+\cdots+T_n\ge n\,(T_1\cdots T_n)^{1/n}=n\,(n!)^{1/n}$.
5. **The bound is reached.** Equality in AM-GM needs all $T_i$ equal to $c=(n!)^{1/n}$. Take $a_1=-1$ and define $a_i=\dfrac{c\,a_{i-1}}{i}$ for $i=2,\dots,n$, so that $T_2=\dots=T_n=c$. All $a_i$ are negative, so $x_i=e^{a_i}\in(0,1)$.
6. Then $a_n=-\dfrac{c^{\,n-1}}{n!}$ and $T_1=\dfrac{a_1}{a_n}=\dfrac{n!}{c^{\,n-1}}=\dfrac{c^{\,n}}{c^{\,n-1}}=c$ as well. So all $n$ terms equal $c$ and $f=nc$.
7. **Answer: the minimum is $n\,(n!)^{1/n}=n\sqrt[n]{n!}$.** For $n=2$ it is $2\sqrt2$; for $n=3$ it is $3\sqrt[3]6$.

### Method 2: Why the condition $0<x_i<1$ matters
1. If some $x_i$ were allowed above $1$ and others below, the $a_i$ would have mixed signs, some $T_i$ would be negative, and $f$ would have no lower bound at all (one negative ratio can be made as large as we like).
2. Keeping every $x_i$ in $(0,1)$ makes every logarithm negative, every ratio positive, and AM-GM applies. (Keeping every $x_i>1$ would work just as well.)

### Check it by computer
```python
import math, random
def f(a):                                   # a[i] = ln x_(i+1) < 0
    n = len(a)
    return sum((i+1)*a[i]/a[i-1] for i in range(1, n)) + a[0]/a[-1]
for n in [2, 3, 5, 8]:
    c = math.factorial(n)**(1/n)
    a = [-1.0]
    for i in range(2, n+1):
        a.append(c*a[-1]/i)
    best = min(f([-random.uniform(0.01, 5) for _ in range(n)]) for _ in range(100000))
    print(n, round(n*c, 6), round(f(a), 6), round(best, 4))   # formula, value at the equality point, random search (never lower)
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Inequality of arithmetic and geometric means](https://en.wikipedia.org/wiki/AM%E2%80%93GM_inequality)

## Q4 | long | Calculus · functional equations | - | m=10
$f:\mathbb R\to\mathbb R$ is twice differentiable and $f(x+y)+f(x-y)=2\big(f(x)+f(y)\big)$ for all real $x,y$.

(a) Prove that $f'(x+y)-f'(x-y)=2f'(y)$ for all real $x,y$.

(b) If also $f''(0)=2$, find $f$.

### Method 1: Shortcut, differentiate in $y$, then in $x$
1. (a) Fix $x$ and differentiate both sides with respect to $y$. The chain rule gives $f'(x+y)\cdot1+f'(x-y)\cdot(-1)$ on the left and $2f'(y)$ on the right (the term $2f(x)$ does not depend on $y$). So $f'(x+y)-f'(x-y)=2f'(y)$. **Part (a) proved.**
2. (b) Now fix $y$ and differentiate the identity of part (a) with respect to $x$: $f''(x+y)-f''(x-y)=0$.
3. Any two reals $u,v$ can be written as $u=x+y$, $v=x-y$ (take $x=\tfrac{u+v}2$, $y=\tfrac{u-v}2$). So $f''(u)=f''(v)$ for all $u,v$: $f''$ is constant, and $f''(0)=2$ makes it $2$ everywhere.
4. Integrating twice, $f(x)=x^2+bx+c$ for some constants $b,c$.
5. Put $x=y=0$ in the original equation: $2f(0)=4f(0)$, so $f(0)=0$ and $c=0$. Put $x=0$: $f(y)+f(-y)=2f(0)+2f(y)$, so $f(-y)=f(y)$ and $f$ is even, which forces $b=0$.
6. Check: $(x+y)^2+(x-y)^2=2x^2+2y^2$. **Answer: $f(x)=x^2$.**

### Method 2: Use part (a) at $x=0$ and Taylor's idea
1. Part (a) with $x=0$ gives $f'(y)-f'(-y)=2f'(y)$, so $f'(-y)=-f'(y)$: $f'$ is odd, and in particular $f'(0)=0$.
2. With $f(0)=0$, $f'(0)=0$ and $f''\equiv2$ (step 3 above), the mean value theorem applied twice gives $f'(x)=2x$ and then $f(x)=x^2$: the function with $f''\equiv2$ is pinned down by its value and slope at one point.
3. Without the condition $f''(0)=2$ the same steps give $f(x)=kx^2$ with $k=\tfrac12f''(0)$; the condition fixes $k=1$.

### Check it by computer
```python
import sympy as sp
x, y, b, c, k = sp.symbols('x y b c k')
f = lambda u: k*u**2 + b*u + c
eq = sp.expand(f(x+y) + f(x-y) - 2*(f(x) + f(y)))
print(sp.solve(sp.Poly(eq, x, y).coeffs(), [b, c], dict=True))   # b = 0, c = 0 for every k
g = lambda u: u**2
print(sp.simplify(g(x+y) + g(x-y) - 2*(g(x) + g(y))), sp.diff(g(x), x, 2))   # 0 and 2
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Parallelogram law](https://en.wikipedia.org/wiki/Parallelogram_law)

## Q5 | long | Geometry · squares and the incircle of a right triangle | - | m=10
$ABCD$ is a square. Points $E,F,G,H$ lie on the sides $AB,BC,CD,DA$ respectively, and $EFGH$ is also a square (the paper's figure shows it tilted inside $ABCD$, one corner on each side). The perimeter of $ABCD$ is $32$ units more than the perimeter of $EFGH$. Find the inradius of triangle $EBF$.

### Method 1: Shortcut, the inradius of a right triangle is (leg + leg − hypotenuse)/2
1. Put $BE=p$ and $BF=q$, and let $c=EF$ be the side of $EFGH$. Triangle $EBF$ has a right angle at $B$, so $c=\sqrt{p^2+q^2}$.
2. **The four corner triangles are congruent.** In triangles $EBF$ and $FCG$: $EF=FG$ (sides of a square), $\angle B=\angle C=90^\circ$, and $\angle BEF=90^\circ-\angle BFE=\angle CFG$, because $\angle BFE+\angle EFG+\angle GFC=180^\circ$ with $\angle EFG=90^\circ$. So they are congruent (two angles and a side), giving $FC=BE=p$ and $CG=BF=q$.
3. Hence the side of $ABCD$ is $BC=BF+FC=q+p$.
4. The perimeters differ by $32$: $4(p+q)-4c=32$, so $p+q-c=8$.
5. In a right triangle the incircle touches both legs at distance $r$ from the right-angle vertex, so the tangent lengths from the other two corners are $p-r$ and $q-r$, and they add up to the hypotenuse: $(p-r)+(q-r)=c$. So $r=\dfrac{p+q-c}2$.
6. **Answer: the inradius is $4$ units.** It does not depend on how far $EFGH$ is tilted.

```figure Square EFGH (blue) inside square ABCD with one corner on each side. The four corner triangles are congruent, with legs p and q, so ABCD has side p + q and EFGH has side c; the coral circle is the incircle of triangle EBF.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Square ABCD with a tilted square EFGH inside it, one corner on each side, and the incircle of the right triangle EBF at corner B">
<rect width="560" height="300" fill="#f7f8fe"/>
<polygon points="165.0,30.0 395.0,30.0 395.0,260.0 165.0,260.0" fill="none" stroke="#1b2160" stroke-width="2"/>
<polygon points="245.0,30.0 395.0,110.0 315.0,260.0 165.0,110.0" fill="none" stroke="#2a3bd1" stroke-width="2"/>
<polygon points="245.0,30.0 395.0,30.0 395.0,110.0" fill="#e8553a" fill-opacity="0.12" stroke="none"/>
<circle cx="365.0" cy="60.0" r="30.0" fill="none" stroke="#e8553a" stroke-width="2"/>
<circle cx="365.0" cy="60.0" r="2.5" fill="#e8553a"/>
<text x="145" y="35" font-size="15" fill="#1b2160">A</text>
<text x="403" y="35" font-size="15" fill="#1b2160">B</text>
<text x="403" y="265" font-size="15" fill="#1b2160">C</text>
<text x="145" y="265" font-size="15" fill="#1b2160">D</text>
<text x="240.0" y="22" font-size="15" fill="#2a3bd1">E</text>
<text x="403" y="115.0" font-size="15" fill="#2a3bd1">F</text>
<text x="310.0" y="280" font-size="15" fill="#2a3bd1">G</text>
<text x="145" y="115.0" font-size="15" fill="#2a3bd1">H</text>
<text x="314.0" y="48" font-size="13" fill="#1b2160">p</text>
<text x="403" y="75.0" font-size="13" fill="#1b2160">q</text>
<text x="199.0" y="48" font-size="13" fill="#1b2160">q</text>
<text x="403" y="190.0" font-size="13" fill="#1b2160">p</text>
<text x="20" y="160" font-size="13" fill="#1b2160">side of ABCD = p + q</text>
<text x="20" y="180" font-size="13" fill="#2a3bd1">side of EFGH = c</text>
<text x="410" y="160" font-size="13" fill="#e8553a">inradius of EBF</text>
<text x="410" y="180" font-size="13" fill="#e8553a">= (p + q − c)/2</text>
</svg>
```

### Method 2: Use area = inradius × semiperimeter
1. For any triangle, area $=r\cdot s$ where $s$ is half the perimeter. For $EBF$: $\tfrac12pq=r\cdot\tfrac{p+q+c}2$, so $r=\dfrac{pq}{p+q+c}$.
2. From $c^2=p^2+q^2$: $2pq=(p+q)^2-c^2=(p+q-c)(p+q+c)$. So $r=\dfrac{(p+q-c)(p+q+c)}{2(p+q+c)}=\dfrac{p+q-c}2=\dfrac82=4$, the same.
3. A trap: the problem does not give the side of either square. Students who assume a $45^\circ$ tilt (midpoints) get the right answer too, but only by luck; the proof must cover every tilt, which the formula $r=\tfrac{p+q-c}2$ does.

### Check it by computer
```python
import math
for p, q in [(1, 23), (6, 18), (10, 14), (12, 12)]:       # many tilts; scale each so that p + q - c = 8
    c = math.hypot(p, q)
    s = 8 / (p + q - c)
    P, Q, C = p*s, q*s, c*s
    perim_gap = 4*(P + Q) - 4*C
    r = (P*Q/2) / ((P + Q + C)/2)                       # area / semiperimeter
    print(round(perim_gap, 9), round(r, 9))             # 32 and 4 every time
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Incircle and excircles](https://en.wikipedia.org/wiki/Incircle_and_excircles)

## Q6 | long | Algebra · non-negative polynomials | - | m=10
$P$ is a real polynomial of degree at least $1$ with $P(x)\ge0$ for every real $x$.

(a) If $P(x_0)=0$ for some real $x_0$, prove that $P(x)=(x-x_0)^{2n}S(x)$ for some positive integer $n$ and some real polynomial $S$ with $S(x_0)\ne0$.

(b) Hence or otherwise, prove that $P(x)=\big(Q(x)\big)^2R(x)$ for some real polynomials $Q$ and $R$ with $R(x)>0$ for every real $x$.

### Method 1: Shortcut, a root of odd order makes the graph cross the axis
1. (a) By the factor theorem, divide out $x-x_0$ as often as possible: $P(x)=(x-x_0)^mS(x)$ with $m\ge1$ and $S(x_0)\ne0$. ($m$ is at most $\deg P$, so this stops.) We must show $m$ is even.
2. Suppose $m$ is odd. $S$ is continuous and $S(x_0)\ne0$, so $S$ keeps the sign of $S(x_0)$ on some interval $(x_0-\delta,x_0+\delta)$.
3. On that interval $(x-x_0)^m$ is negative to the left of $x_0$ and positive to the right (odd power). So $P$ takes both signs near $x_0$, contradicting $P\ge0$. Hence $m=2n$ with $n\ge1$. **Part (a) proved.**
4. Also $S(x)=P(x)/(x-x_0)^{2n}\ge0$ for $x\ne x_0$, and by continuity $S(x_0)\ge0$; as $S(x_0)\ne0$, in fact $S(x_0)>0$. So $S$ is again non-negative everywhere, with one root fewer.
5. (b) $P$ is not the zero polynomial, so it has finitely many distinct real roots $r_1,\dots,r_k$ (possibly none). Apply part (a) at $r_1$, then to the new $S$ at $r_2$ (step 4 says $S$ is still non-negative, and $r_2$ is still a root of it since $(r_2-r_1)^{2n_1}\ne0$), and so on. After $k$ steps
$$P(x)=(x-r_1)^{2n_1}\cdots(x-r_k)^{2n_k}\,R(x),$$
where $R$ is a real polynomial that is non-negative and has no real root.
6. A continuous function that is $\ge0$ everywhere and never $0$ is $>0$ everywhere. So $R(x)>0$ for all real $x$. Put $Q(x)=(x-r_1)^{n_1}\cdots(x-r_k)^{n_k}$ (and $Q=1$ if $P$ has no real root). Then $P=Q^2R$. **Part (b) proved.**

### Method 2: The same in the language of complex roots
1. Real coefficients mean non-real roots come in conjugate pairs $z,\bar z$, and $(x-z)(x-\bar z)=(x-\operatorname{Re}z)^2+(\operatorname{Im}z)^2$ is positive for every real $x$.
2. So $P=c\cdot\prod(x-r_j)^{m_j}\cdot\prod(\text{positive quadratics})$, with $c$ the leading coefficient. Part (a) makes every $m_j$ even, and then letting $x\to\infty$ shows $c>0$.
3. $R=c\cdot\prod(\text{positive quadratics})$ is positive everywhere and $Q=\prod(x-r_j)^{m_j/2}$. This is the first step towards the classical fact that every non-negative real polynomial is a sum of two squares.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
P = sp.expand((x - 1)**2 * (x + 2)**4 * (x**2 + x + 1) * 3)
print(sp.factor_list(P))           # real roots appear only to even powers; x^2 + x + 1 has no real root
Q = (x - 1) * (x + 2)**2
R = sp.cancel(P / Q**2)
print(R, sp.discriminant(R, x))    # 3x^2 + 3x + 3 with negative discriminant, so R > 0 everywhere
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Factor theorem](https://en.wikipedia.org/wiki/Factor_theorem)

## Q7 | long | Number theory · integer polynomials and divisibility | - | m=10
$P$ is a polynomial with integer coefficients.

(a) Prove that $\dfrac{P(m)-P(n)}{m-n}$ is an integer for any two distinct integers $m,n$.

(b) Hence or otherwise, prove that there are no three distinct integers $a,b,c$ with $P(a)=b$, $P(b)=c$ and $P(c)=a$.

### Method 1: Shortcut, $m-n$ divides $P(m)-P(n)$, then chase the divisibility round the cycle
1. (a) Write $P(x)=\sum_{k=0}^dc_kx^k$ with integer $c_k$. For $k\ge1$, $m^k-n^k=(m-n)\left(m^{k-1}+m^{k-2}n+\cdots+n^{k-1}\right)$, and the bracket is an integer.
2. So $P(m)-P(n)=\sum_{k\ge1}c_k\left(m^k-n^k\right)$ is $(m-n)$ times an integer. **Part (a) proved.**
3. (b) Suppose such $a,b,c$ exist. By part (a) with $(m,n)=(a,b)$: $a-b$ divides $P(a)-P(b)=b-c$. Likewise $b-c$ divides $P(b)-P(c)=c-a$, and $c-a$ divides $P(c)-P(a)=a-b$.
4. All three differences are nonzero (the integers are distinct), and if $u\mid v$ with $v\ne0$ then $|u|\le|v|$. So $|a-b|\le|b-c|\le|c-a|\le|a-b|$, and all three have the same absolute value $d>0$.
5. But $(a-b)+(b-c)+(c-a)=0$, and a sum of three numbers each equal to $d$ or $-d$ is $\pm d$ or $\pm3d$, never $0$. Contradiction. **Part (b) proved.**

### Method 2: Look at it as a cycle of length 3
1. Part (b) says the map $x\mapsto P(x)$ on the integers has no cycle of three distinct points. Step 4 above shows more: along any cycle $x_1\to x_2\to\cdots\to x_k\to x_1$, all the gaps $|x_{i+1}-x_i|$ are equal.
2. If two consecutive gaps have opposite signs, then $x_{i+1}-x_i=-(x_i-x_{i-1})$, so $x_{i+1}=x_{i-1}$ and the orbit is already back after two steps. If all the gaps have the same sign, they cannot add up to zero round the cycle. So an integer polynomial has integer cycles of length $1$ or $2$ only. This is a well-known olympiad result; length $3$ is the case asked here.
3. A tempting wrong idea is to use sizes, such as "$|P(x)|$ grows too fast". That fails because $P$ may be linear, for example $P(x)=-x+5$ swaps $2$ and $3$, a 2-cycle that is allowed.

### Check it by computer
```python
import itertools
def has_3_cycle(coeffs, R=12):
    P = lambda x: sum(c * x**i for i, c in enumerate(coeffs))
    for a in range(-R, R+1):
        b = P(a); c = P(b)
        if len({a, b, c}) == 3 and P(c) == a:
            return True
    return False
found = sum(has_3_cycle(cs) for cs in itertools.product(range(-3, 4), repeat=3))
print(found)                      # 0: no quadratic with small integer coefficients has a 3-cycle
print(has_3_cycle([5, -1]))       # False: P(x) = 5 - x only has 2-cycles
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Integer-valued polynomial](https://en.wikipedia.org/wiki/Integer-valued_polynomial)

## Q8 | long | Algebra · sums of powers (Faulhaber) | - | m=10
Let $k$ be a non-negative integer.

(a) Prove that there is exactly one real polynomial $P_k$ of degree $k+1$ such that $1^k+2^k+\cdots+n^k=P_k(n)$ for every integer $n\ge1$.

(b) Find the coefficient of $x^{k+1}$ in $P_k(x)$.

(c) Hence or otherwise, find the coefficient of $x^k$ in $P_k(x)$.

### Method 1: Shortcut, telescope $(i+1)^{k+1}-i^{k+1}$ and use strong induction
1. **Uniqueness.** If two polynomials both give the sum for every $n\ge1$, their difference has infinitely many roots, so it is the zero polynomial. There is at most one $P_k$.
2. **Existence.** Write $S_j(n)=\sum_{i=1}^ni^j$. Sum the binomial expansion $(i+1)^{k+1}-i^{k+1}=\sum_{j=0}^{k}\binom{k+1}{j}i^j$ over $i=1,\dots,n$. The left side telescopes to $(n+1)^{k+1}-1$, so
$$(k+1)\,S_k(n)=(n+1)^{k+1}-1-\sum_{j=0}^{k-1}\binom{k+1}{j}S_j(n).$$
3. Strong induction on $k$. For $k=0$, $S_0(n)=n$, so $P_0(x)=x$, of degree $1$. If $S_j=P_j$ with $\deg P_j=j+1$ for all $j<k$, the right side above is a polynomial in $n$; its $(n+1)^{k+1}$ has degree $k+1$ and leading coefficient $1$, while every other term has degree at most $k$. Dividing by $k+1$ gives $P_k$ of degree exactly $k+1$. **Part (a) proved.**
4. (b) From step 3 the leading coefficient is $\dfrac1{k+1}$. **Answer (b): $\dfrac1{k+1}$.**
5. (c) Take $k\ge1$ and read off the coefficient of $n^k$ in step 2. From $(n+1)^{k+1}$ it is $\binom{k+1}{k}=k+1$; the constant $-1$ does not reach $n^k$; among the $S_j$ with $j<k$ only $S_{k-1}$ has degree $k$, with leading coefficient $\tfrac1k$, entering with weight $\binom{k+1}{k-1}=\tfrac{k(k+1)}2$.
6. So $(k+1)\cdot[\text{coefficient of }x^k]=(k+1)-\dfrac{k(k+1)}2\cdot\dfrac1k=\dfrac{k+1}2$, and the coefficient is $\tfrac12$.
7. **Answer (c): $\tfrac12$ for every $k\ge1$.** For $k=0$, $P_0(x)=x$ and the coefficient of $x^0$ is $0$. (Examples: $\tfrac{x^2}2+\tfrac x2$, $\tfrac{x^3}3+\tfrac{x^2}2+\tfrac x6$.)

### Method 2: Compare $P_k(x)-P_k(x-1)$ with $x^k$
1. $P_k(n)-P_k(n-1)=n^k$ for every $n\ge2$, so the polynomial $P_k(x)-P_k(x-1)-x^k$ has infinitely many roots and is zero: $P_k(x)-P_k(x-1)=x^k$ for all $x$.
2. Write $P_k(x)=Ax^{k+1}+Bx^k+(\text{lower terms})$. Expanding, $x^{k+1}-(x-1)^{k+1}=(k+1)x^k-\binom{k+1}2x^{k-1}+\cdots$ and $x^k-(x-1)^k=kx^{k-1}-\cdots$, while lower terms of $P_k$ only produce powers below $x^{k-1}$.
3. Coefficient of $x^k$: $A(k+1)=1$, so $A=\dfrac1{k+1}$, part (b) again.
4. Coefficient of $x^{k-1}$ (for $k\ge1$ the right side $x^k$ has none): $-A\dfrac{k(k+1)}2+Bk=0$, so $B=\dfrac{A(k+1)}2=\dfrac12$, part (c) again.
5. A way to see the $\tfrac12$: the sum $1^k+\cdots+n^k$ is the area $\int_0^nx^k\,dx=\tfrac{n^{k+1}}{k+1}$ plus about half of the last step $n^k$, the trapezium correction.

### Check it by computer
```python
import sympy as sp
x, i, n = sp.symbols('x i n', integer=True)
for k in range(0, 8):
    Pk = sp.expand(sp.summation(i**k, (i, 1, n)).subs(n, x))
    print(k, sp.degree(Pk, x), Pk.coeff(x, k+1), Pk.coeff(x, k))   # degree k+1, 1/(k+1), and 1/2 (0 when k = 0)
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Faulhaber's formula](https://en.wikipedia.org/wiki/Faulhaber%27s_formula)
