---
slug: inner-products-and-projections
title: Inner products, orthogonality and projections
subject: Mathematics
unit: Linear algebra
exams: gate, tifr, isi-cmi, cmi
level: Beginner to exam level
summary: Use inner products to measure length and angle, project vectors onto lines and subspaces, build orthonormal bases with Gram–Schmidt, recognise orthogonal matrices and their properties, and see least squares as a projection.
refs:
  - MIT OpenCourseWare 18.06: Linear Algebra (Gilbert Strang), Lectures 14 to 17 | https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
  - Sheldon Axler, Linear Algebra Done Right (free open-access edition) | https://linear.axler.net/
  - Wikipedia: Gram–Schmidt process | https://en.wikipedia.org/wiki/Gram%E2%80%93Schmidt_process
  - Wikipedia: Projection (linear algebra) | https://en.wikipedia.org/wiki/Projection_(linear_algebra)
sims:
  - vectors | Vectors and spans in 3D
---

## The shadow of a stick

Hold a stick in the sun. Its shadow on the ground is the part of the stick that "points along the ground"; the rest of it points straight up. The shadow is the closest the ground can get to the stick's tip, and the line from the shadow's tip to the stick's tip stands at a right angle to the ground.

That picture is a **projection**, and it answers a surprising range of questions: the best approximation of a vector by vectors of a simpler kind, the distance from a point to a plane, the best-fit line through data that no line fits exactly. All of them need just one tool, the inner product, which brings lengths and right angles into linear algebra.

## Inner products, length and angle

On $\mathbb{R}^n$ the **dot product** is $\mathbf{u}^\top\mathbf{v} = u_1v_1 + \dots + u_nv_n$. It gives

- **length**: $\|\mathbf{v}\| = \sqrt{\mathbf{v}^\top\mathbf{v}}$;
- **angle**: $\cos\theta = \dfrac{\mathbf{u}^\top\mathbf{v}}{\|\mathbf{u}\|\,\|\mathbf{v}\|}$;
- **orthogonality**: $\mathbf{u} \perp \mathbf{v}$ exactly when $\mathbf{u}^\top\mathbf{v} = 0$.

More generally, an **inner product** on a real vector space is any rule $\langle \mathbf{u}, \mathbf{v}\rangle$ that is symmetric, linear in each argument, and **positive definite** ($\langle \mathbf{v}, \mathbf{v}\rangle \gt 0$ for $\mathbf{v} \ne 0$). Examples:

- weighted dot products $\langle \mathbf{u}, \mathbf{v}\rangle = \mathbf{u}^\top M\mathbf{v}$, for any symmetric positive definite $M$;
- functions on $[-1, 1]$: $\langle f, g\rangle = \int_{-1}^{1} f(x)g(x)\,dx$;
- matrices: $\langle A, B\rangle = \operatorname{tr}(A^\top B) = \sum_{i,j} a_{ij}b_{ij}$.

Everything below works in any inner product space; just replace $\mathbf{u}^\top\mathbf{v}$ by $\langle\mathbf{u}, \mathbf{v}\rangle$.

> **Cauchy–Schwarz.** |⟨u, v⟩| ≤ ‖u‖ ‖v‖, with equality exactly when u and v are parallel.

**Proof.** If $\mathbf{v} = 0$ both sides are 0. Otherwise, for every real $t$, $0 \le \|\mathbf{u} - t\mathbf{v}\|^2 = \|\mathbf{u}\|^2 - 2t\langle \mathbf{u}, \mathbf{v}\rangle + t^2\|\mathbf{v}\|^2$. A quadratic in $t$ that is never negative has discriminant at most 0: $4\langle \mathbf{u}, \mathbf{v}\rangle^2 - 4\|\mathbf{u}\|^2\|\mathbf{v}\|^2 \le 0$. Equality forces $\mathbf{u} - t\mathbf{v} = 0$ for some $t$. ∎

From it comes the **triangle inequality** $\|\mathbf{u} + \mathbf{v}\| \le \|\mathbf{u}\| + \|\mathbf{v}\|$, and for orthogonal vectors, **Pythagoras**: $\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2$.

**Worked example 1 (ISI and JEE style).** Find the largest value of $2x + 3y + 6z$ when $x^2 + y^2 + z^2 = 1$.

$2x + 3y + 6z = (2, 3, 6)^\top(x, y, z) \le \|(2, 3, 6)\| \cdot 1 = \sqrt{49} = 7$, with equality at $(x, y, z) = \tfrac17(2, 3, 6)$. **Maximum 7.**

## Projection onto a line

Project $\mathbf{b}$ onto the line through $\mathbf{a}$. The projection is some multiple $\mathbf{p} = \hat{x}\mathbf{a}$, and the error $\mathbf{e} = \mathbf{b} - \hat{x}\mathbf{a}$ must be perpendicular to $\mathbf{a}$:

$$\mathbf{a}^\top(\mathbf{b} - \hat{x}\mathbf{a}) = 0 \quad\Longrightarrow\quad \hat{x} = \frac{\mathbf{a}^\top\mathbf{b}}{\mathbf{a}^\top\mathbf{a}}, \qquad \mathbf{p} = \frac{\mathbf{a}^\top\mathbf{b}}{\mathbf{a}^\top\mathbf{a}}\,\mathbf{a} = \underbrace{\frac{\mathbf{a}\mathbf{a}^\top}{\mathbf{a}^\top\mathbf{a}}}_{P}\,\mathbf{b}.$$

```figure Projecting b onto the line through a. The projection p is the point of the line closest to b, and the error e = b − p meets the line at a right angle.
<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vector b projected onto the line through vector a. The projection p lies on the line and the error e from p to b is perpendicular to the line">
<rect width="560" height="270" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="-14" y1="245.2" x2="476" y2="98.2" stroke="#c9cfe8" stroke-width="2"/>
<line x1="70" y1="220" x2="340.4" y2="138.9" stroke="#2a3bd1" stroke-width="3"/>
<polygon points="350,136 341.9,143.7 339,134.1" fill="#2a3bd1" stroke="none" stroke-width="1"/>
<text x="358" y="154" font-size="16" fill="#2a3bd1" text-anchor="start" font-weight="bold">a</text>
<line x1="70" y1="220" x2="245.2" y2="31.3" stroke="#1b2160" stroke-width="3"/>
<polygon points="252,24 248.9,34.7 241.5,27.9" fill="#1b2160" stroke="none" stroke-width="1"/>
<text x="244" y="18" font-size="16" fill="#1b2160" text-anchor="end" font-weight="bold">b</text>
<line x1="70" y1="220" x2="280.4" y2="156.9" stroke="#15803d" stroke-width="4"/>
<polygon points="290.9,153.7 282,162.2 278.8,151.6" fill="#15803d" stroke="none" stroke-width="1"/>
<text x="195.5" y="207.5" font-size="15" fill="#15803d" text-anchor="middle" font-weight="bold">p = (aᵀb / aᵀa) a</text>
<line x1="290.9" y1="153.7" x2="252" y2="24" stroke="#e8553a" stroke-width="2.5" stroke-dasharray="7 4"/>
<text x="281.5" y="88.9" font-size="15" fill="#e8553a" text-anchor="start" font-weight="bold">e = b − p</text>
<polyline points="279.4,157.2 276.0,145.7 287.5,142.2" fill="none" stroke="#1b2160" stroke-width="1.5"/>
<text x="450" y="60" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">aᵀe = 0</text>
<text x="450" y="82" font-size="13" fill="#64748b" text-anchor="middle">p is the closest point</text>
<text x="450" y="100" font-size="13" fill="#64748b" text-anchor="middle">of the line to b</text>
</g>
</svg>
```

Why is $\mathbf{p}$ the closest point? For any other point $c\mathbf{a}$ on the line, $\mathbf{b} - c\mathbf{a} = \mathbf{e} + (\hat{x} - c)\mathbf{a}$, a sum of two perpendicular vectors, so by Pythagoras $\|\mathbf{b} - c\mathbf{a}\|^2 = \|\mathbf{e}\|^2 + (\hat x - c)^2\|\mathbf{a}\|^2 \ge \|\mathbf{e}\|^2$.

**Worked example 2.** Project $\mathbf{b} = (1, 1, 1)$ onto $\mathbf{a} = (1, 2, 2)$.

$\mathbf{a}^\top\mathbf{b} = 5$, $\mathbf{a}^\top\mathbf{a} = 9$. **$\mathbf{p} = \tfrac59(1, 2, 2)$**, $\mathbf{e} = (\tfrac49, -\tfrac19, -\tfrac19)$. Check: $\mathbf{a}^\top\mathbf{e} = \tfrac49 - \tfrac29 - \tfrac29 = 0$.

The matrix $P = \mathbf{a}\mathbf{a}^\top/\mathbf{a}^\top\mathbf{a}$ has rank 1, and it satisfies $P^2 = P$ (projecting twice is the same as once) and $P^\top = P$.

## Projection onto a subspace

Now project $\mathbf{b}$ onto the column space of an $m \times n$ matrix $A$ with independent columns. The projection is $\mathbf{p} = A\hat{\mathbf{x}}$, and the error must be perpendicular to **every** column:

$$A^\top(\mathbf{b} - A\hat{\mathbf{x}}) = 0 \quad\Longrightarrow\quad A^\top A\,\hat{\mathbf{x}} = A^\top\mathbf{b}, \qquad P = A(A^\top A)^{-1}A^\top.$$

$A^\top A$ is invertible because the columns are independent ($A^\top A\mathbf{x} = 0$ gives $\|A\mathbf{x}\|^2 = 0$, so $\mathbf{x} = 0$).

> A matrix P is an orthogonal projection exactly when P² = P and Pᵀ = P. Its eigenvalues are 0 and 1, its trace equals its rank, and I − P projects onto the orthogonal complement.

The **orthogonal complement** $W^\perp$ of a subspace $W$ is the set of vectors perpendicular to all of $W$. Every $\mathbf{b}$ splits uniquely as $\mathbf{b} = P\mathbf{b} + (I - P)\mathbf{b}$, one piece in $W$ and one in $W^\perp$, and $\dim W + \dim W^\perp = n$. For a matrix, the null space is the orthogonal complement of the row space: $N(A) = C(A^\top)^\perp$, because $A\mathbf{x} = 0$ says exactly that $\mathbf{x}$ is perpendicular to every row.

**Worked example 3.** Find the matrix of projection onto the plane $x + y + z = 0$ in $\mathbb{R}^3$, and the distance from $(1, 2, 3)$ to the plane.

The plane is the complement of the line through $\mathbf{n} = (1, 1, 1)$. Projection onto that line is $\mathbf{n}\mathbf{n}^\top/3 = \tfrac13 J$ (all entries $\tfrac13$), so the projection onto the plane is **$P = I - \tfrac13 J$**: diagonal entries $\tfrac23$, off-diagonal $-\tfrac13$. Its trace is 2, the plane's dimension. The distance is the length of the part along $\mathbf{n}$: $\dfrac{|\mathbf{n}^\top(1, 2, 3)|}{\|\mathbf{n}\|} = \dfrac{6}{\sqrt3} =$ **$2\sqrt3$**.

## Least squares is a projection

When $A\mathbf{x} = \mathbf{b}$ has no solution ($\mathbf{b}$ is not in the column space), the best we can do is make $\|A\mathbf{x} - \mathbf{b}\|$ as small as possible. The closest point of the column space to $\mathbf{b}$ is its projection, so the **least squares solution** satisfies the normal equations

$$A^\top A\,\hat{\mathbf{x}} = A^\top\mathbf{b}.$$

**Worked example 4.** Fit a line $b = C + Dt$ to the points $(0, 6)$, $(1, 0)$, $(2, 0)$.

Three equations, two unknowns: $C = 6$, $C + D = 0$, $C + 2D = 0$. So $A = \begin{pmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2\end{pmatrix}$, $\mathbf{b} = (6, 0, 0)$. Then $A^\top A = \begin{pmatrix} 3 & 3 \\ 3 & 5\end{pmatrix}$, $A^\top\mathbf{b} = (6, 0)$. Solving: **$C = 5$, $D = -3$**, the line $b = 5 - 3t$. The errors $\mathbf{e} = (1, -2, 1)$ are perpendicular to both columns of $A$.

```figure The least squares line for three points. The vertical errors (coral) form the vector e = (1, −2, 1), which is perpendicular to the column space of A, just as the error in the first figure is perpendicular to the line.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three points (0, 6), (1, 0), (2, 0) with the least squares line 5 minus 3t and vertical errors 1, minus 2 and 1">
<rect width="560" height="280" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="70" y1="240" x2="380" y2="240" stroke="#dfe3f3" stroke-width="1"/>
<text x="64" y="245" font-size="13" fill="#64748b" text-anchor="end">-2</text>
<line x1="70" y1="193.3" x2="380" y2="193.3" stroke="#dfe3f3" stroke-width="1"/>
<text x="64" y="198.3" font-size="13" fill="#64748b" text-anchor="end">0</text>
<line x1="70" y1="146.7" x2="380" y2="146.7" stroke="#dfe3f3" stroke-width="1"/>
<text x="64" y="151.7" font-size="13" fill="#64748b" text-anchor="end">2</text>
<line x1="70" y1="100" x2="380" y2="100" stroke="#dfe3f3" stroke-width="1"/>
<text x="64" y="105" font-size="13" fill="#64748b" text-anchor="end">4</text>
<line x1="70" y1="53.3" x2="380" y2="53.3" stroke="#dfe3f3" stroke-width="1"/>
<text x="64" y="58.3" font-size="13" fill="#64748b" text-anchor="end">6</text>
<line x1="120" y1="240" x2="120" y2="245" stroke="#64748b" stroke-width="1"/>
<text x="120" y="260" font-size="13" fill="#64748b" text-anchor="middle">0</text>
<line x1="220" y1="240" x2="220" y2="245" stroke="#64748b" stroke-width="1"/>
<text x="220" y="260" font-size="13" fill="#64748b" text-anchor="middle">1</text>
<line x1="320" y1="240" x2="320" y2="245" stroke="#64748b" stroke-width="1"/>
<text x="320" y="260" font-size="13" fill="#64748b" text-anchor="middle">2</text>
<line x1="70" y1="240" x2="380" y2="240" stroke="#1b2160" stroke-width="1.5"/>
<line x1="70" y1="30" x2="70" y2="240" stroke="#1b2160" stroke-width="1.5"/>
<text x="225" y="280" font-size="14" fill="#1b2160" text-anchor="middle">t</text>
<text x="26" y="135" font-size="14" fill="#1b2160" text-anchor="middle" transform="rotate(-90 26 135)">b</text>
<polyline points="80,48.7 81.5,49.7 82.9,50.7 84.3,51.7 85.8,52.7 87.2,53.7 88.7,54.8 90.2,55.8 91.6,56.8 93,57.8 94.5,58.8 95.9,59.8 97.4,60.8 98.8,61.9 100.3,62.9 101.8,63.9 103.2,64.9 104.6,65.9 106.1,66.9 107.5,68 109,69 110.4,70 111.9,71 113.3,72 114.8,73 116.2,74 117.7,75.1 119.1,76.1 120.6,77.1 122,78.1 123.5,79.1 124.9,80.1 126.4,81.1 127.8,82.2 129.3,83.2 130.8,84.2 132.2,85.2 133.6,86.2 135.1,87.2 136.6,88.3 138,89.3 139.4,90.3 140.9,91.3 142.4,92.3 143.8,93.3 145.2,94.3 146.7,95.4 148.1,96.4 149.6,97.4 151,98.4 152.5,99.4 153.9,100.4 155.4,101.4 156.8,102.5 158.3,103.5 159.8,104.5 161.2,105.5 162.6,106.5 164.1,107.5 165.5,108.6 167,109.6 168.4,110.6 169.9,111.6 171.4,112.6 172.8,113.6 174.2,114.6 175.7,115.7 177.1,116.7 178.6,117.7 180,118.7 181.5,119.7 182.9,120.7 184.4,121.7 185.9,122.8 187.3,123.8 188.8,124.8 190.2,125.8 191.6,126.8 193.1,127.8 194.5,128.9 196,129.9 197.5,130.9 198.9,131.9 200.4,132.9 201.8,133.9 203.2,134.9 204.7,136 206.1,137 207.6,138 209,139 210.5,140 211.9,141 213.4,142 214.8,143.1 216.3,144.1 217.8,145.1 219.2,146.1 220.7,147.1 222.1,148.1 223.5,149.2 225,150.2 226.4,151.2 227.9,152.2 229.3,153.2 230.8,154.2 232.2,155.2 233.7,156.3 235.2,157.3 236.6,158.3 238,159.3 239.5,160.3 240.9,161.3 242.4,162.3 243.8,163.4 245.3,164.4 246.8,165.4 248.2,166.4 249.6,167.4 251.1,168.4 252.6,169.5 254,170.5 255.4,171.5 256.9,172.5 258.3,173.5 259.8,174.5 261.2,175.5 262.7,176.6 264.1,177.6 265.6,178.6 267,179.6 268.5,180.6 269.9,181.6 271.4,182.6 272.9,183.7 274.3,184.7 275.8,185.7 277.2,186.7 278.6,187.7 280.1,188.7 281.5,189.8 283,190.8 284.4,191.8 285.9,192.8 287.4,193.8 288.8,194.8 290.2,195.8 291.7,196.9 293.1,197.9 294.6,198.9 296,199.9 297.5,200.9 298.9,201.9 300.4,202.9 301.9,204 303.3,205 304.8,206 306.2,207 307.6,208 309.1,209 310.5,210.1 312,211.1 313.4,212.1 314.9,213.1 316.4,214.1 317.8,215.1 319.2,216.1 320.7,217.2 322.1,218.2 323.6,219.2 325.1,220.2 326.5,221.2 327.9,222.2 329.4,223.2 330.8,224.3 332.3,225.3 333.8,226.3 335.2,227.3 336.6,228.3 338.1,229.3 339.6,230.4 341,231.4 342.4,232.4 343.9,233.4 345.3,234.4 346.8,235.4 348.2,236.4 349.7,237.5 351.1,238.5 352.6,239.5 354.1,240.5 355.5,241.5 356.9,242.5 358.4,243.5 359.8,244.6 361.3,245.6 362.8,246.6 364.2,247.6 365.6,248.6 367.1,249.6 368.6,250.7 370,251.7" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="120" y1="53.3" x2="120" y2="76.7" stroke="#e8553a" stroke-width="3"/>
<line x1="220" y1="193.3" x2="220" y2="146.7" stroke="#e8553a" stroke-width="3"/>
<line x1="320" y1="193.3" x2="320" y2="216.7" stroke="#e8553a" stroke-width="3"/>
<circle cx="120" cy="53.3" r="5.5" fill="#1b2160" stroke="#fff" stroke-width="1.5"/>
<circle cx="220" cy="193.3" r="5.5" fill="#1b2160" stroke="#fff" stroke-width="1.5"/>
<circle cx="320" cy="193.3" r="5.5" fill="#1b2160" stroke="#fff" stroke-width="1.5"/>
<text x="130" y="70" font-size="13" fill="#e8553a" text-anchor="start">e₁ = 1</text>
<text x="210" y="175" font-size="13" fill="#e8553a" text-anchor="end">e₂ = −2</text>
<text x="328" y="207.7" font-size="13" fill="#e8553a" text-anchor="start">e₃ = 1</text>
<text x="260" y="88.3" font-size="15" fill="#2a3bd1" text-anchor="start" font-weight="bold">b = 5 − 3t</text>
<text x="470" y="70" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">AᵀA x̂ = Aᵀb</text>
<text x="470" y="100" font-size="14" fill="#1b2160" text-anchor="middle">[3 3; 3 5] x̂ = [6; 0]</text>
<text x="470" y="125" font-size="14" fill="#2a3bd1" text-anchor="middle" font-weight="bold">x̂ = (5, −3)</text>
<text x="470" y="165" font-size="14" fill="#e8553a" text-anchor="middle">e = (1, −2, 1)</text>
<text x="470" y="190" font-size="13" fill="#64748b" text-anchor="middle">is ⟂ to both columns</text>
<text x="470" y="208" font-size="13" fill="#64748b" text-anchor="middle">of A: sum 0, and</text>
<text x="470" y="226" font-size="13" fill="#64748b" text-anchor="middle">0·1 + 1·(−2) + 2·1 = 0</text>
</g>
</svg>
```

This is exactly linear regression; the statistics of it are in [Linear regression](/lessons/linear-regression).

## Orthonormal bases and Gram–Schmidt

Vectors $\mathbf{q}_1, \dots, \mathbf{q}_k$ are **orthonormal** if they are mutually perpendicular unit vectors: $\mathbf{q}_i^\top\mathbf{q}_j = 0$ for $i \ne j$ and $1$ for $i = j$. Orthonormal vectors are automatically independent. With an orthonormal basis, everything becomes easy:

- **coordinates are dot products**: $\mathbf{v} = \sum_i (\mathbf{q}_i^\top\mathbf{v})\,\mathbf{q}_i$, no system to solve;
- **lengths add up**: $\|\mathbf{v}\|^2 = \sum_i (\mathbf{q}_i^\top\mathbf{v})^2$ (Parseval);
- **projection onto their span** is $P = QQ^\top$, where $Q$ has the $\mathbf{q}_i$ as columns, because $Q^\top Q = I$ makes $(A^\top A)^{-1}$ disappear.

**Gram–Schmidt** turns any independent list $\mathbf{v}_1, \mathbf{v}_2, \dots$ into an orthonormal one with the same span at every stage. At each step, subtract from the new vector its projections onto the $\mathbf{q}$'s already built, then normalise:

$$\mathbf{w}_k = \mathbf{v}_k - \sum_{i \lt k}(\mathbf{q}_i^\top\mathbf{v}_k)\,\mathbf{q}_i, \qquad \mathbf{q}_k = \frac{\mathbf{w}_k}{\|\mathbf{w}_k\|}.$$

```figure One Gram–Schmidt step. Remove from v₂ its shadow on q₁; what is left, w₂, is perpendicular to q₁. Scaling it to length 1 gives q₂.
<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="One Gram–Schmidt step in the plane: from v2 subtract its projection onto the unit vector q1; what remains, w2, is perpendicular to q1 and is then scaled to length one">
<rect width="560" height="260" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="80" y1="210" x2="359" y2="210" stroke="#c9cfe8" stroke-width="1.5"/>
<polygon points="366,210 359,213.5 359,206.5" fill="#c9cfe8" stroke="none" stroke-width="1"/>
<line x1="80" y1="210" x2="179" y2="210" stroke="#2a3bd1" stroke-width="3.5"/>
<polygon points="190,210 179,215.5 179,204.5" fill="#2a3bd1" stroke="none" stroke-width="1"/>
<text x="135" y="232" font-size="16" fill="#2a3bd1" text-anchor="middle" font-weight="bold">q₁</text>
<line x1="80" y1="210" x2="215.8" y2="79.4" stroke="#1b2160" stroke-width="3"/>
<polygon points="223,72.5 219.3,83 212.3,75.8" fill="#1b2160" stroke="none" stroke-width="1"/>
<text x="231" y="68.5" font-size="16" fill="#1b2160" text-anchor="start" font-weight="bold">v₂</text>
<line x1="223" y1="210" x2="223" y2="72.5" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/>
<circle cx="223" cy="210" r="4" fill="#b7791f" stroke="#b7791f" stroke-width="1"/>
<text x="229" y="232" font-size="14" fill="#b7791f" text-anchor="start" font-weight="bold">(q₁ᵀv₂) q₁</text>
<line x1="80" y1="210" x2="80" y2="83.5" stroke="#e8553a" stroke-width="3.5"/>
<polygon points="80,72.5 85.5,83.5 74.5,83.5" fill="#e8553a" stroke="none" stroke-width="1"/>
<text x="88" y="74.5" font-size="16" fill="#e8553a" text-anchor="start" font-weight="bold">w₂</text>
<line x1="80" y1="210" x2="80" y2="111" stroke="#15803d" stroke-width="3.5"/>
<polygon points="80,100 85.5,111 74.5,111" fill="#15803d" stroke="none" stroke-width="1"/>
<text x="72" y="118" font-size="16" fill="#15803d" text-anchor="end" font-weight="bold">q₂</text>
<polyline points="94.0,210.0 94.0,196.0 80.0,196.0" fill="none" stroke="#1b2160" stroke-width="1.5"/>
<text x="420" y="70" font-size="15" fill="#e8553a" text-anchor="middle" font-weight="bold">w₂ = v₂ − (q₁ᵀv₂) q₁</text>
<text x="420" y="95" font-size="15" fill="#15803d" text-anchor="middle" font-weight="bold">q₂ = w₂ / ‖w₂‖</text>
<text x="420" y="130" font-size="13" fill="#64748b" text-anchor="middle">subtract the shadow,</text>
<text x="420" y="148" font-size="13" fill="#64748b" text-anchor="middle">keep what is left,</text>
<text x="420" y="166" font-size="13" fill="#64748b" text-anchor="middle">then normalise</text>
</g>
</svg>
```

**Worked example 5.** Apply Gram–Schmidt to $\mathbf{v}_1 = (1, 1, 0)$, $\mathbf{v}_2 = (1, 0, 1)$, $\mathbf{v}_3 = (0, 1, 1)$.

- $\mathbf{q}_1 = \tfrac{1}{\sqrt2}(1, 1, 0)$.
- $\mathbf{q}_1^\top\mathbf{v}_2 = \tfrac{1}{\sqrt2}$, so $\mathbf{w}_2 = (1, 0, 1) - \tfrac12(1, 1, 0) = (\tfrac12, -\tfrac12, 1)$ and **$\mathbf{q}_2 = \tfrac{1}{\sqrt6}(1, -1, 2)$**.
- $\mathbf{q}_1^\top\mathbf{v}_3 = \tfrac{1}{\sqrt2}$ and $\mathbf{q}_2^\top\mathbf{v}_3 = \tfrac{1}{\sqrt6}$, so $\mathbf{w}_3 = (0, 1, 1) - \tfrac12(1, 1, 0) - \tfrac16(1, -1, 2) = (-\tfrac23, \tfrac23, \tfrac23)$ and **$\mathbf{q}_3 = \tfrac{1}{\sqrt3}(-1, 1, 1)$**.

Check: $\mathbf{q}_1^\top\mathbf{q}_2 = \tfrac{1 - 1 + 0}{\sqrt{12}} = 0$, $\mathbf{q}_1^\top\mathbf{q}_3 = 0$, $\mathbf{q}_2^\top\mathbf{q}_3 = \tfrac{-1 - 1 + 2}{\sqrt{18}} = 0$.

**Worked example 6 (TIFR and ISI style).** Gram–Schmidt on $1, x, x^2$ with $\langle f, g\rangle = \int_{-1}^{1} fg\,dx$ (without normalising).

$p_0 = 1$. $\langle x, 1\rangle = 0$, so $p_1 = x$. $\langle x^2, 1\rangle = \tfrac23$, $\langle 1, 1\rangle = 2$, $\langle x^2, x\rangle = 0$, so $p_2 = x^2 - \tfrac{2/3}{2}\cdot 1 = x^2 - \tfrac13$. These are multiples of the **Legendre polynomials** $1, x, \tfrac12(3x^2 - 1)$.

**QR factorisation.** Recording Gram–Schmidt gives $A = QR$, with $Q$ having orthonormal columns and $R$ upper triangular ($r_{ij} = \mathbf{q}_i^\top\mathbf{v}_j$ for $i \le j$). Least squares then becomes $R\hat{\mathbf{x}} = Q^\top\mathbf{b}$, solved by back substitution, which is numerically more reliable than forming $A^\top A$. In floating point, the **modified** Gram–Schmidt (subtract each projection from the current partial vector, one at a time) or Householder reflections are preferred.

## Orthogonal matrices

A square matrix $Q$ is **orthogonal** if $Q^\top Q = I$, i.e. $Q^{-1} = Q^\top$: its columns (and rows) are orthonormal. Orthogonal matrices are exactly the linear maps that preserve inner products:

$$(Q\mathbf{u})^\top(Q\mathbf{v}) = \mathbf{u}^\top Q^\top Q\mathbf{v} = \mathbf{u}^\top\mathbf{v},$$

so they preserve lengths and angles. Consequences:

- $\det Q = \pm 1$, since $(\det Q)^2 = \det(Q^\top Q) = 1$. In the plane, $\det Q = 1$ means a **rotation** $\begin{pmatrix}\cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{pmatrix}$ and $\det Q = -1$ a **reflection**.
- every eigenvalue has $|\lambda| = 1$ (from $\|Q\mathbf{v}\| = \|\mathbf{v}\|$);
- products and inverses of orthogonal matrices are orthogonal;
- a $3 \times 3$ rotation ($\det = 1$) always has eigenvalue 1: the axis.

The **Householder reflection** $H = I - 2\mathbf{u}\mathbf{u}^\top$ (with $\|\mathbf{u}\| = 1$) reflects across the plane perpendicular to $\mathbf{u}$. It is symmetric and orthogonal, so $H^2 = I$, and $\det H = -1$. For $\mathbf{u} = \tfrac{1}{\sqrt2}(1, 1)$, $H = \begin{pmatrix} 0 & -1 \\ -1 & 0\end{pmatrix}$, which swaps the coordinates and changes their signs.

**Worked example 7 (GATE pattern).** For which $a, b$ is $\begin{pmatrix} a & b \\ \tfrac35 & \tfrac45 \end{pmatrix}$ orthogonal?

The first row must be a unit vector perpendicular to $(\tfrac35, \tfrac45)$: $\tfrac35 a + \tfrac45 b = 0$ and $a^2 + b^2 = 1$. So **$(a, b) = (\tfrac45, -\tfrac35)$ or $(-\tfrac45, \tfrac35)$**, with determinants $1$ and $-1$.

The examples, checked numerically:

```python
import numpy as np

def gram_schmidt(vectors):
    basis = []
    for v in vectors:
        w = v - sum((v @ q) * q for q in basis)
        basis.append(w / np.linalg.norm(w))
    return np.array(basis)

Q = gram_schmidt(np.array([[1, 1, 0], [1, 0, 1], [0, 1, 1]], dtype=float))
print((Q * np.array([[2**0.5], [6**0.5], [3**0.5]])).round(6))
print("Q Q^T = I:", np.allclose(Q @ Q.T, np.eye(3)))

a, b = np.array([1., 2, 2]), np.array([1., 1, 1])
p = (a @ b) / (a @ a) * a
print("projection:", (9 * p).round(6), "/ 9   error dotted with a:", round(abs(a @ (b - p)), 12))

A = np.array([[1., 0], [1, 1], [1, 2]])
y = np.array([6., 0, 0])
x = np.linalg.solve(A.T @ A, A.T @ y)
print("least squares C, D =", x.round(6), " errors:", (y - A @ x).round(6))
```

It prints the rows $(1, 1, 0)$, $(1, -1, 2)$, $(-1, 1, 1)$ (the $\mathbf{q}$'s scaled by $\sqrt2, \sqrt6, \sqrt3$), `Q Q^T = I: True`, the projection $(5, 10, 10)/9$ with zero dot product, and `C, D = [ 5. -3.]` with errors `[ 1. -2.  1.]`.

## Shortcuts and traps

- **Projection onto a line**: $\mathbf{p} = \dfrac{\mathbf{a}^\top\mathbf{b}}{\mathbf{a}^\top\mathbf{a}}\mathbf{a}$. Forgetting to divide by $\mathbf{a}^\top\mathbf{a}$ is the commonest slip.
- **Projection test**: $P^2 = P$ **and** $P^\top = P$. A matrix with $P^2 = P$ but not symmetric is an oblique projection.
- **trace(P) = rank(P) = dimension of the subspace**; eigenvalues are only 0 and 1.
- **Projection onto a plane = I − projection onto its normal.**
- **Distance from a point to a plane through 0** is $|\mathbf{n}^\top\mathbf{x}|/\|\mathbf{n}\|$.
- **Least squares**: the error is perpendicular to the column space, so $A^\top\mathbf{e} = 0$ gives the normal equations.
- **Orthonormal columns make $P = QQ^\top$** and coordinates simple dot products.
- **Orthogonal matrix**: $Q^{-1} = Q^\top$, $\det = \pm 1$, $|\lambda| = 1$, lengths and angles kept. A matrix with orthogonal but not unit columns is not orthogonal.
- **Cauchy–Schwarz** turns "maximise a linear expression on a sphere" into one line.
- **Gram–Schmidt keeps the span at every stage**: $\mathbf{q}_1, \dots, \mathbf{q}_k$ span the same space as $\mathbf{v}_1, \dots, \mathbf{v}_k$.

## Test yourself

<details><summary>1. Find the angle between (1, 0, 1) and (0, 1, 1).</summary>

$\cos\theta = \dfrac{1}{\sqrt2\sqrt2} = \tfrac12$, so $\theta = 60°$.
</details>

<details><summary>2. Write the matrix that projects onto the line through (1, 2) and find its eigenvalues.</summary>

$P = \tfrac15\begin{pmatrix} 1 & 2 \\ 2 & 4\end{pmatrix}$. Eigenvalues 1 (along $(1, 2)$) and 0 (along $(2, -1)$); trace $= 1 =$ rank.
</details>

<details><summary>3. If P is a projection matrix, show that I minus 2P is orthogonal.</summary>

$(I - 2P)^\top(I - 2P) = (I - 2P)^2 = I - 4P + 4P^2 = I - 4P + 4P = I$, using $P^\top = P$ and $P^2 = P$. (It is the reflection across the complement of the subspace.)
</details>

<details><summary>4. Find the least squares solution of x = 1, x = 2, x = 6 (one unknown).</summary>

$A = (1, 1, 1)^\top$: $A^\top A = 3$, $A^\top\mathbf{b} = 9$, so $\hat x = 3$, the average. Least squares for a constant is the mean.
</details>

<details><summary>5. Can a 3 by 3 real orthogonal matrix have eigenvalues 2, 1/2 and 1?</summary>

No. Every eigenvalue of an orthogonal matrix has absolute value 1.
</details>

<details><summary>6. Apply Gram–Schmidt to (3, 4) and (1, 0).</summary>

$\mathbf{q}_1 = (\tfrac35, \tfrac45)$. $\mathbf{q}_1^\top(1, 0) = \tfrac35$, so $\mathbf{w}_2 = (1, 0) - \tfrac35(\tfrac35, \tfrac45) = (\tfrac{16}{25}, -\tfrac{12}{25})$, of length $\tfrac{20}{25}$. Then $\mathbf{q}_2 = (\tfrac45, -\tfrac35)$.
</details>

<details><summary>7. In the space of 2 by 2 real matrices with inner product trace of A transpose B, are symmetric and skew-symmetric matrices orthogonal?</summary>

Yes. If $S^\top = S$ and $K^\top = -K$, then $\operatorname{tr}(S^\top K) = \operatorname{tr}(SK)$, and also $\operatorname{tr}(SK) = \operatorname{tr}((SK)^\top) = \operatorname{tr}(K^\top S^\top) = -\operatorname{tr}(KS) = -\operatorname{tr}(SK)$. So it is 0: the two subspaces are orthogonal complements.
</details>
