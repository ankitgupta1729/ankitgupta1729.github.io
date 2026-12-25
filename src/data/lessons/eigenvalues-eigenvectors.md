---
slug: eigenvalues-eigenvectors
title: Eigenvalues and eigenvectors, seen and understood
subject: Linear algebra
unit: Eigenvalues
exams: gate, tifr, isi-cmi, cmi, jest
level: Beginner to exam level
summary: What a matrix does to space, which directions it leaves pointing the same way, how to find them, and the trace and determinant shortcuts that solve most exam questions in a line.
refs:
  - MIT OpenCourseWare 18.06: Linear Algebra (Gilbert Strang), lecture 21 | https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
  - 3Blue1Brown: Eigenvectors and eigenvalues (Essence of Linear Algebra) | https://www.3blue1brown.com/lessons/eigenvalues
  - Wikipedia: Eigenvalues and eigenvectors | https://en.wikipedia.org/wiki/Eigenvalues_and_eigenvectors
sims:
  - matrix | What a matrix does, in 3D
---

## A matrix moves every vector

Multiply a vector by a matrix and you get another vector. If you do this to every point of the plane, the matrix **stretches, squashes, flips or turns** the whole plane. Most vectors get knocked off their original direction.

But some special directions don't turn at all: the matrix only stretches (or shrinks, or flips) vectors along them. Those are the **eigenvectors**, and the stretch factors are the **eigenvalues**:

$$A\mathbf{v} = \lambda \mathbf{v}, \qquad \mathbf{v} \neq \mathbf{0}.$$

Read it aloud: "A applied to v is just a number times v". The vector stays on its own line through the origin.

Turn the blue vector $\mathbf{v}$ below. The red arrow is $A\mathbf{v}$. For most directions the two point different ways. Find the directions where they line up: those are the eigenvectors (dashed).

```widget eigen
{"m":[2,1,1,2]}
```

For $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ you should find two directions: along $(1, 1)$ the vector is stretched by 3, and along $(1, -1)$ it is left alone (stretched by 1).

```figure What A = [[2, 1], [1, 2]] does to the unit circle: it becomes an ellipse whose axes lie along the eigenvectors. Along (1, 1) vectors are stretched by 3, along (1, −1) they are unchanged, and any other vector, such as (1, 0), is turned as well as stretched.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The unit circle and its image under the matrix with rows 2 1 and 1 2, an ellipse. Along the eigenvector direction 1 1 the vector is stretched by 3; along 1 minus 1 it is unchanged; a vector along 1 0 is turned as well as stretched">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="30" y1="150" x2="370" y2="150" stroke="#dfe3f3" stroke-width="1"/>
<line x1="200" y1="5" x2="200" y2="295" stroke="#dfe3f3" stroke-width="1"/>
<polyline points="242,150 242,148.7 241.9,147.3 241.8,146 241.7,144.7 241.5,143.4 241.2,142.1 241,140.8 240.7,139.5 240.3,138.2 239.9,137 239.5,135.7 239,134.5 238.5,133.2 238,132 237.4,130.8 236.8,129.7 236.1,128.5 235.4,127.4 234.7,126.3 233.9,125.2 233.1,124.1 232.3,123.1 231.4,122.1 230.5,121.1 229.6,120.2 228.6,119.3 227.6,118.4 226.6,117.5 225.6,116.7 224.5,115.9 223.4,115.1 222.3,114.4 221.2,113.7 220,113.1 218.9,112.5 217.7,111.9 216.5,111.4 215.2,110.9 214,110.4 212.7,110 211.5,109.6 210.2,109.3 208.9,109 207.6,108.7 206.3,108.5 205,108.3 203.6,108.2 202.3,108.1 201,108 199.7,108 198.3,108 197,108.1 195.7,108.2 194.4,108.4 193.1,108.6 191.8,108.8 190.5,109.1 189.2,109.4 187.9,109.8 186.6,110.2 185.4,110.6 184.2,111.1 182.9,111.6 181.7,112.2 180.5,112.8 179.4,113.4 178.2,114.1 177.1,114.8 176,115.5 174.9,116.3 173.9,117.1 172.9,117.9 171.9,118.8 170.9,119.7 170,120.7 169,121.6 168.2,122.6 167.3,123.6 166.5,124.7 165.7,125.7 165,126.8 164.2,128 163.6,129.1 162.9,130.3 162.3,131.4 161.8,132.6 161.2,133.9 160.7,135.1 160.3,136.3 159.9,137.6 159.5,138.9 159.2,140.1 158.9,141.4 158.6,142.7 158.4,144.1 158.3,145.4 158.1,146.7 158,148 158,149.3 158,150.7 158,152 158.1,153.3 158.3,154.6 158.4,155.9 158.6,157.3 158.9,158.6 159.2,159.9 159.5,161.1 159.9,162.4 160.3,163.7 160.7,164.9 161.2,166.1 161.8,167.4 162.3,168.6 162.9,169.7 163.6,170.9 164.2,172 165,173.2 165.7,174.3 166.5,175.3 167.3,176.4 168.2,177.4 169,178.4 170,179.3 170.9,180.3 171.9,181.2 172.9,182.1 173.9,182.9 174.9,183.7 176,184.5 177.1,185.2 178.2,185.9 179.4,186.6 180.5,187.2 181.7,187.8 182.9,188.4 184.2,188.9 185.4,189.4 186.6,189.8 187.9,190.2 189.2,190.6 190.5,190.9 191.8,191.2 193.1,191.4 194.4,191.6 195.7,191.8 197,191.9 198.3,192 199.7,192 201,192 202.3,191.9 203.6,191.8 205,191.7 206.3,191.5 207.6,191.3 208.9,191 210.2,190.7 211.5,190.4 212.7,190 214,189.6 215.2,189.1 216.5,188.6 217.7,188.1 218.9,187.5 220,186.9 221.2,186.3 222.3,185.6 223.4,184.9 224.5,184.1 225.6,183.3 226.6,182.5 227.6,181.6 228.6,180.7 229.6,179.8 230.5,178.9 231.4,177.9 232.3,176.9 233.1,175.9 233.9,174.8 234.7,173.7 235.4,172.6 236.1,171.5 236.8,170.3 237.4,169.2 238,168 238.5,166.8 239,165.5 239.5,164.3 239.9,163 240.3,161.8 240.7,160.5 241,159.2 241.2,157.9 241.5,156.6 241.7,155.3 241.8,154 241.9,152.7 242,151.3 242,150" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="5 4"/>
<polyline points="284,108 285.3,105.4 286.5,102.8 287.6,100.2 288.6,97.8 289.6,95.3 290.4,92.9 291.2,90.6 291.8,88.3 292.4,86.1 292.9,84 293.3,81.9 293.6,79.9 293.8,78 293.9,76.1 293.9,74.3 293.8,72.6 293.7,71 293.4,69.4 293,67.9 292.6,66.5 292.1,65.2 291.4,64 290.7,62.8 289.9,61.8 289,60.8 288,59.9 286.9,59.1 285.7,58.4 284.5,57.8 283.1,57.3 281.7,56.9 280.2,56.5 278.6,56.3 277,56.1 275.2,56.1 273.4,56.1 271.6,56.3 269.6,56.5 267.6,56.8 265.5,57.2 263.3,57.7 261.1,58.3 258.8,59 256.5,59.8 254.1,60.7 251.6,61.6 249.1,62.7 246.6,63.8 244,65 241.3,66.3 238.7,67.7 235.9,69.2 233.2,70.7 230.4,72.4 227.6,74.1 224.7,75.9 221.8,77.7 218.9,79.7 216,81.6 213.1,83.7 210.2,85.9 207.2,88 204.3,90.3 201.3,92.6 198.3,95 195.4,97.4 192.4,99.9 189.4,102.4 186.5,105 183.6,107.7 180.7,110.3 177.8,113 174.9,115.8 172.1,118.5 169.2,121.4 166.5,124.2 163.7,127.1 161,129.9 158.3,132.9 155.7,135.8 153.1,138.7 150.5,141.7 148,144.6 145.6,147.6 143.2,150.5 140.9,153.5 138.6,156.5 136.4,159.4 134.2,162.4 132.2,165.3 130.1,168.2 128.2,171.1 126.3,174 124.5,176.9 122.8,179.7 121.1,182.5 119.6,185.2 118.1,188 116.7,190.7 115.3,193.3 114.1,195.9 112.9,198.5 111.9,201 110.9,203.5 110,205.9 109.2,208.2 108.5,210.5 107.9,212.8 107.3,214.9 106.9,217.1 106.6,219.1 106.3,221.1 106.2,223 106.1,224.8 106.1,226.6 106.2,228.2 106.5,229.8 106.8,231.4 107.2,232.8 107.7,234.2 108.3,235.4 108.9,236.6 109.7,237.7 110.6,238.7 111.5,239.7 112.5,240.5 113.7,241.2 114.9,241.9 116.2,242.5 117.6,242.9 119,243.3 120.6,243.6 122.2,243.8 123.9,243.9 125.6,243.9 127.5,243.8 129.4,243.6 131.4,243.4 133.5,243 135.6,242.5 137.8,242 140,241.3 142.3,240.6 144.7,239.8 147.1,238.9 149.6,237.9 152.1,236.8 154.7,235.6 157.3,234.3 160,233 162.7,231.6 165.4,230 168.2,228.5 171,226.8 173.9,225 176.7,223.2 179.6,221.3 182.5,219.4 185.4,217.3 188.4,215.2 191.3,213.1 194.3,210.8 197.2,208.5 200.2,206.2 203.2,203.8 206.1,201.3 209.1,198.8 212,196.3 215,193.7 217.9,191 220.8,188.3 223.7,185.6 226.5,182.8 229.3,180 232.1,177.2 234.9,174.4 237.7,171.5 240.3,168.6 243,165.7 245.6,162.8 248.2,159.8 250.7,156.9 253.2,153.9 255.6,150.9 258,148 260.3,145 262.5,142 264.7,139.1 266.8,136.2 268.9,133.2 270.8,130.3 272.7,127.4 274.6,124.6 276.4,121.7 278,118.9 279.7,116.1 281.2,113.4 282.6,110.7 284,108" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="200" y1="150" x2="282" y2="68" stroke="#15803d" stroke-width="3.5"/>
<polygon points="289.1,60.9 285.6,71.5 278.5,64.4" fill="#15803d" stroke="none" stroke-width="1"/>
<line x1="200" y1="150" x2="223.3" y2="126.7" stroke="#1b2160" stroke-width="2.5"/>
<polygon points="229.7,120.3 226.5,129.8 220.2,123.5" fill="#1b2160" stroke="none" stroke-width="1"/>
<line x1="200" y1="150" x2="222.6" y2="172.6" stroke="#15803d" stroke-width="3.5"/>
<polygon points="229.7,179.7 219.1,176.2 226.2,169.1" fill="#15803d" stroke="none" stroke-width="1"/>
<line x1="200" y1="150" x2="276" y2="112" stroke="#e8553a" stroke-width="3"/>
<polygon points="284,108 278,116 273.9,108" fill="#e8553a" stroke="none" stroke-width="1"/>
<line x1="200" y1="150" x2="234" y2="150" stroke="#1b2160" stroke-width="2"/>
<polygon points="242,150 234,154 234,146" fill="#1b2160" stroke="none" stroke-width="1"/>
<text x="297.1" y="64.9" font-size="14" fill="#15803d" text-anchor="start" font-weight="bold">A v₁ = 3 v₁</text>
<text x="237.7" y="193.7" font-size="14" fill="#15803d" text-anchor="start" font-weight="bold">A v₂ = v₂</text>
<text x="292" y="114" font-size="14" fill="#e8553a" text-anchor="start" font-weight="bold">A(1, 0) = (2, 1): turned</text>
<text x="455" y="195" font-size="13" fill="#64748b" text-anchor="middle">grey: unit circle</text>
<text x="455" y="213" font-size="13" fill="#2a3bd1" text-anchor="middle">blue: its image, an ellipse</text>
<text x="455" y="255" font-size="13" fill="#1b2160" text-anchor="middle">the ellipse's axes are the</text>
<text x="455" y="273" font-size="13" fill="#1b2160" text-anchor="middle">eigenvector directions</text>
</g>
</svg>
```

## Finding them: the characteristic equation

$A\mathbf{v} = \lambda\mathbf{v}$ means $(A - \lambda I)\mathbf{v} = \mathbf{0}$ with $\mathbf{v} \neq \mathbf{0}$. A matrix can send a non-zero vector to zero only if it is **singular**, so

$$\det(A - \lambda I) = 0.$$

This is the **characteristic equation**. For an $n \times n$ matrix it is a polynomial of degree $n$, so there are $n$ eigenvalues, counted with multiplicity, possibly complex.

### Worked example

For $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$:

1. $\det\begin{pmatrix} 2-\lambda & 1 \\ 1 & 2-\lambda \end{pmatrix} = (2-\lambda)^2 - 1 = \lambda^2 - 4\lambda + 3 = (\lambda - 1)(\lambda - 3).$
2. So $\lambda = 1$ or $\lambda = 3$.
3. For $\lambda = 3$: solve $(A - 3I)\mathbf{v} = 0$, that is $-v_1 + v_2 = 0$, so $\mathbf{v} = (1, 1)$.
4. For $\lambda = 1$: $v_1 + v_2 = 0$, so $\mathbf{v} = (1, -1)$.

Any non-zero multiple of an eigenvector is also an eigenvector, so we usually give the simplest one.

## The shortcuts that win exam marks

For any square matrix, with eigenvalues $\lambda_1, \dots, \lambda_n$:

- $\lambda_1 + \lambda_2 + \dots + \lambda_n = \operatorname{trace}(A)$, the sum of the diagonal entries;
- $\lambda_1 \lambda_2 \cdots \lambda_n = \det(A)$.

For a $2 \times 2$ matrix that is everything: the eigenvalues are the roots of $\lambda^2 - (\operatorname{tr} A)\lambda + \det A = 0$. Above, trace 4 and determinant 3 give roots 1 and 3 in your head.

More facts that turn hard questions into one-liners:

| If A has eigenvalue λ (eigenvector v), then… | eigenvalue |
|---|---|
| $A^k$ | $\lambda^k$ (same v) |
| $A^{-1}$ (if A is invertible) | $1/\lambda$ |
| $A + cI$ | $\lambda + c$ |
| $cA$ | $c\lambda$ |
| $p(A)$ for a polynomial $p$ | $p(\lambda)$ |
| $A^T$ | same eigenvalues (different eigenvectors in general) |

And by matrix type:

- **Triangular (or diagonal) matrix:** the eigenvalues are the diagonal entries. No calculation needed.
- **Real symmetric matrix:** all eigenvalues are real, and eigenvectors for different eigenvalues are perpendicular.
- **Orthogonal (rotation) matrix:** every eigenvalue has $|\lambda| = 1$. A rotation of the plane by an angle that is not 0 or 180° has no real eigenvalues, because no direction survives.
- **Singular matrix:** 0 is an eigenvalue (because the determinant, the product of the eigenvalues, is 0).
- **Nilpotent matrix** ($A^k = 0$): all eigenvalues are 0.
- **Idempotent** ($A^2 = A$, a projection): eigenvalues are 0 or 1.
- **Every row sums to s:** then $s$ is an eigenvalue, with eigenvector $(1, 1, \dots, 1)$.

### Example: an instant answer

Find the eigenvalues of $A = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$.

The rank is 1, so two eigenvalues are 0. The trace is 3, so the third is 3. **Eigenvalues: 0, 0, 3.** (Also: every row sums to 3, confirming the eigenvector $(1,1,1)$.)

## Diagonalisation: why eigenvectors matter

If an $n \times n$ matrix has $n$ independent eigenvectors, put them as the columns of $P$ and the eigenvalues on the diagonal of $D$. Then

$$A = PDP^{-1}.$$

In the eigenvector "coordinates", the matrix just stretches each axis separately. This makes powers easy: $A^k = PD^kP^{-1}$, and $D^k$ only needs each diagonal entry raised to the power $k$. It's how we solve recurrences like Fibonacci, predict the long-run behaviour of Markov chains, and decouple systems of differential equations.

### Worked example: a high power without multiplying

Find $A^{10}$ for $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$.

With $\mathbf{v}_1 = (1, 1)$ for $\lambda = 3$ and $\mathbf{v}_2 = (1, -1)$ for $\lambda = 1$: $P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$, $P^{-1} = \tfrac12 \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$. Then

$$A^k = P \begin{pmatrix} 3^k & 0 \\ 0 & 1 \end{pmatrix} P^{-1} = \frac12 \begin{pmatrix} 3^k + 1 & 3^k - 1 \\ 3^k - 1 & 3^k + 1 \end{pmatrix}.$$

For $k = 10$, $3^{10} = 59049$, so **$A^{10} = \begin{pmatrix} 29525 & 29524 \\ 29524 & 29525 \end{pmatrix}$**. Check $k = 1$: the formula gives back $A$.

### Worked example: where repeated multiplication points

Start from $\mathbf{v} = (1, 0)$ and apply $A$ again and again: $(2, 1)$, $(5, 4)$, $(14, 13)$, $(41, 40)$. The vectors swing towards the line through $(1, 1)$. The reason is visible in the eigenvector coordinates: $(1, 0) = \tfrac12 \mathbf{v}_1 + \tfrac12 \mathbf{v}_2$, so

$$A^k (1, 0) = \tfrac12\, 3^k\, \mathbf{v}_1 + \tfrac12\, \mathbf{v}_2.$$

The first part grows like $3^k$ and the second stays the same size, so the direction tends to $\mathbf{v}_1$. This is the **power method**, the simplest way computers find the largest eigenvalue: multiply repeatedly and normalise. It converges at a rate set by the ratio $|\lambda_2 / \lambda_1|$, here $1/3$ per step.

```figure The vectors v, Av, A²v, … drawn as directions. Because the eigenvalue 3 beats the eigenvalue 1, the component along (1, 1) takes over and the directions approach 45°.
<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Repeatedly applying the matrix to the vector 1 0 gives 2 1, 5 4, 14 13, 41 40. Drawn as unit directions, they swing towards the dominant eigenvector direction 1 1 at 45 degrees">
<rect width="560" height="270" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="90" y1="230" x2="300" y2="230" stroke="#dfe3f3" stroke-width="1"/>
<line x1="90" y1="230" x2="90" y2="30" stroke="#dfe3f3" stroke-width="1"/>
<path d="M260,230 A170,170 0 0 0 90,60" fill="none" stroke="#dfe3f3" stroke-width="1.5"/>
<line x1="90" y1="230" x2="251" y2="230" stroke="#1b2160" stroke-width="2.5"/>
<polygon points="260,230 251,234.5 251,225.5" fill="#1b2160" stroke="none" stroke-width="1"/>
<text x="274" y="235" font-size="13" fill="#1b2160" text-anchor="start">v (1, 0)</text>
<line x1="90" y1="230" x2="234" y2="158" stroke="#7c3aed" stroke-width="2.5"/>
<polygon points="242.1,154 236,162 232,154" fill="#7c3aed" stroke="none" stroke-width="1"/>
<text x="254.6" y="152.7" font-size="13" fill="#7c3aed" text-anchor="start">Av (2, 1)</text>
<line x1="90" y1="230" x2="215.7" y2="129.4" stroke="#2a3bd1" stroke-width="2.5"/>
<polygon points="222.7,123.8 218.5,132.9 212.9,125.9" fill="#2a3bd1" stroke="none" stroke-width="1"/>
<text x="233.7" y="120.1" font-size="13" fill="#2a3bd1" text-anchor="start">A²v (5, 4)</text>
<line x1="90" y1="230" x2="208" y2="120.4" stroke="#b7791f" stroke-width="2.5"/>
<polygon points="214.6,114.3 211,123.7 204.9,117.1" fill="#b7791f" stroke="none" stroke-width="1"/>
<line x1="90" y1="230" x2="205.2" y2="117.6" stroke="#e8553a" stroke-width="2.5"/>
<polygon points="211.7,111.3 208.4,120.8 202.1,114.3" fill="#e8553a" stroke="none" stroke-width="1"/>
<line x1="90" y1="230" x2="231.4" y2="88.6" stroke="#15803d" stroke-width="2" stroke-dasharray="6 4"/>
<text x="230.2" y="79.8" font-size="13" fill="#15803d" text-anchor="middle" font-weight="bold">eigenvector (1, 1)</text>
<text x="420" y="120" font-size="13" fill="#1b2160" text-anchor="middle">A⁴v is already</text>
<text x="420" y="138" font-size="13" fill="#1b2160" text-anchor="middle">within 1° of 45°</text>
<text x="420" y="175" font-size="13" fill="#64748b" text-anchor="middle">the λ = 3 part grows like 3ᵏ,</text>
<text x="420" y="193" font-size="13" fill="#64748b" text-anchor="middle">the λ = 1 part stays put</text>
</g>
</svg>
```

### Worked example: the long run of a Markov chain (GATE and ISI style)

If today is sunny, tomorrow is sunny with probability 0.9; if today is rainy, tomorrow is sunny with probability 0.5. Write the transition matrix with rows "from" and columns "to": $T = \begin{pmatrix} 0.9 & 0.1 \\ 0.5 & 0.5 \end{pmatrix}$. In the long run, what fraction of days are sunny?

Each row sums to 1, so 1 is an eigenvalue (the row-sum rule above). The trace is 1.4, so the other eigenvalue is 0.4, and its influence dies out like $0.4^k$. The long-run distribution $\boldsymbol\pi$ is the left eigenvector for eigenvalue 1: $\boldsymbol\pi T = \boldsymbol\pi$, that is $0.1\pi_1 = 0.5\pi_2$, with $\pi_1 + \pi_2 = 1$. So **$\boldsymbol\pi = (5/6, 1/6)$**: about 83% of days are sunny, whatever the weather on day one.

A matrix **fails** to be diagonalisable when an eigenvalue repeats but doesn't have enough independent eigenvectors. The standard example is $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$: eigenvalue 1 twice, but only one eigenvector direction, $(1, 0)$. Try it in the simulator: you'll find only one dashed line.

Two multiplicities, to keep apart:

- **algebraic multiplicity:** how many times $\lambda$ is a root of the characteristic polynomial;
- **geometric multiplicity:** how many independent eigenvectors it has (the dimension of the null space of $A - \lambda I$).

Always geometric ≤ algebraic, and the matrix is diagonalisable exactly when they are equal for every eigenvalue. Distinct eigenvalues guarantee this.

## Cayley–Hamilton

Every square matrix satisfies its own characteristic equation. For our example, $A^2 - 4A + 3I = 0$. Exams use this to find $A^{-1}$ or high powers without multiplying: from $A^2 = 4A - 3I$, multiplying by $A^{-1}$ gives $A^{-1} = \frac{1}{3}(4I - A)$.

## Test yourself

<details><summary>1. A 3×3 matrix has trace 6 and determinant 6, and one eigenvalue is 1. Find the others.</summary>

The other two have sum $6 - 1 = 5$ and product $6 / 1 = 6$, so they are **2 and 3**.
</details>

<details><summary>2. If 2 is an eigenvalue of A, what is an eigenvalue of A² − 3A + I?</summary>

$2^2 - 3(2) + 1 = $ **−1**.
</details>

<details><summary>3. Does the rotation by 90°, [[0, −1], [1, 0]], have real eigenvalues?</summary>

**No.** The characteristic equation is $\lambda^2 + 1 = 0$, so $\lambda = \pm i$. Geometrically, a quarter turn leaves no direction unchanged. Enter it in the simulator to see.
</details>

<details><summary>4. Is [[2, 1], [0, 2]] diagonalisable?</summary>

**No.** Eigenvalue 2 has algebraic multiplicity 2, but $A - 2I = \begin{pmatrix} 0 & 1 \\ 0 & 0\end{pmatrix}$ has rank 1, so only one independent eigenvector.
</details>
