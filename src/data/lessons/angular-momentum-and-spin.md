---
slug: angular-momentum-and-spin
title: Angular momentum and spin
subject: Quantum mechanics
unit: Quantum mechanics
exams: tifr, jest
level: Intermediate to exam level
summary: Get every angular momentum result from three commutators: the allowed values of L squared and Lz, the ladder operators, spin one-half with Pauli matrices, and how to add two angular momenta, with the counting tricks TIFR and JEST reward.
refs:
  - MIT OpenCourseWare 8.05: Quantum Physics II (Barton Zwiebach) | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/
  - NPTEL: Quantum Mechanics (IIT Madras) | https://nptel.ac.in/courses/115106066
  - Wikipedia: Angular momentum operator | https://en.wikipedia.org/wiki/Angular_momentum_operator
  - Wikipedia: Clebsch–Gordan coefficients | https://en.wikipedia.org/wiki/Clebsch%E2%80%93Gordan_coefficients
sims:
  - qubit | A spin one-half on the Bloch sphere
  - gyroscope | Precession of a spinning top
---

## Two spots instead of a smear

In 1922 Otto Stern and Walther Gerlach sent a beam of silver atoms through a magnet whose field was much stronger at the top than at the bottom. Each atom carries a tiny magnetic moment, so it should be pushed up or down by an amount that depends on how its moment is tilted. Tilts are random, so classically you expect a vertical smear on the screen.

They got **two separate spots**. The component of the atom's magnetic moment along the field could take only two values. Whatever silver's outer electron carries, its projection on an axis is quantised, and it comes in two possibilities. That property is **spin**, and the rules it obeys are the rules of angular momentum in general.

This lesson builds those rules from scratch. You need only one fact from the [harmonic oscillator](/lessons/harmonic-oscillator-quantum) lesson: that ladder operators can turn an eigenvalue problem into algebra.

## The commutators that fix everything

Orbital angular momentum is $\mathbf L = \mathbf r \times \mathbf p$. With $\hat p_x = -i\hbar\,\partial_x$ and $[\hat x, \hat p_x] = i\hbar$, compute one commutator by hand:

$$[\hat L_x, \hat L_y] = [y p_z - z p_y,\; z p_x - x p_z] = y p_x [p_z, z] + x p_y [z, p_z] = i\hbar(x p_y - y p_x) = i\hbar \hat L_z .$$

Only the pairs with a $z$ and a $p_z$ fail to commute, which is why just two terms survive. Cycling $x \to y \to z$ gives the rest:

$$[\hat L_x, \hat L_y] = i\hbar\hat L_z, \qquad [\hat L_y, \hat L_z] = i\hbar\hat L_x, \qquad [\hat L_z, \hat L_x] = i\hbar\hat L_y .$$

Two consequences follow at once.

1. **No two components can be known together.** Their commutator is not zero, so there is no common eigenstate (except the trivial one with $\mathbf L = 0$).
2. **$\hat L^2 = \hat L_x^2 + \hat L_y^2 + \hat L_z^2$ commutes with each component.** So we can label states by the eigenvalues of $\hat L^2$ and of one component, conventionally $\hat L_z$.

From here on, write $\hat{\mathbf J}$ for any operator with these commutators: orbital $\mathbf L$, spin $\mathbf S$, or a total $\mathbf L + \mathbf S$. Everything below uses only the commutators, so it holds for all of them.

## Eigenvalues from ladder operators

Define $\hat J_\pm = \hat J_x \pm i\hat J_y$. Three identities do all the work:

$$[\hat J_z, \hat J_\pm] = \pm\hbar\hat J_\pm, \qquad [\hat J^2, \hat J_\pm] = 0, \qquad \hat J_\mp\hat J_\pm = \hat J^2 - \hat J_z^2 \mp \hbar\hat J_z .$$

Let $|\lambda, m\rangle$ satisfy $\hat J^2|\lambda,m\rangle = \lambda\hbar^2|\lambda,m\rangle$ and $\hat J_z|\lambda,m\rangle = m\hbar|\lambda,m\rangle$.

**Step 1: $\hat J_\pm$ shift $m$ by one.** From the first identity, $\hat J_z(\hat J_+|\lambda,m\rangle) = (m+1)\hbar\,\hat J_+|\lambda,m\rangle$, and $\hat J^2$ is unchanged.

**Step 2: $m$ is bounded.** $\langle \hat J^2 - \hat J_z^2\rangle = \langle \hat J_x^2 + \hat J_y^2\rangle \ge 0$, so $m^2 \le \lambda$. The ladder must stop at a top value $j$ with $\hat J_+|\lambda, j\rangle = 0$.

**Step 3: the top fixes $\lambda$.** Apply $\hat J_-\hat J_+ = \hat J^2 - \hat J_z^2 - \hbar\hat J_z$ to the top state: $0 = \lambda - j^2 - j$, so $\lambda = j(j+1)$.

**Step 4: the bottom.** Likewise there is a bottom $m = j'$ with $\hat J_-|\lambda,j'\rangle = 0$, and $\hat J_+\hat J_-$ gives $\lambda = j'(j'-1)$. So $j' = -j$.

**Step 5: whole steps.** Getting from $-j$ to $j$ takes a whole number of unit steps, so $2j$ is a whole number:

$$\boxed{J^2 = j(j+1)\hbar^2,\quad j = 0, \tfrac12, 1, \tfrac32, \dots; \qquad J_z = m\hbar,\quad m = -j, -j+1, \dots, j .}$$

Each $j$ has $2j+1$ states. The same algebra fixes the coefficients:

$$\hat J_\pm|j,m\rangle = \hbar\sqrt{j(j+1) - m(m\pm1)}\;|j, m\pm1\rangle = \hbar\sqrt{(j\mp m)(j\pm m+1)}\;|j,m\pm1\rangle .$$

### Orbital angular momentum: only whole numbers

In spherical coordinates $\hat L_z = -i\hbar\,\partial_\phi$, so its eigenfunctions go as $e^{im\phi}$. Going once round ($\phi \to \phi + 2\pi$) must bring the wavefunction back to itself, so $m$, and hence $l$, must be a **whole number**. The eigenfunctions of $\hat L^2$ and $\hat L_z$ are the spherical harmonics $Y_l^m(\theta,\phi)$:

$$Y_0^0 = \frac{1}{\sqrt{4\pi}}, \qquad Y_1^0 = \sqrt{\frac{3}{4\pi}}\cos\theta, \qquad Y_1^{\pm1} = \mp\sqrt{\frac{3}{8\pi}}\sin\theta\,e^{\pm i\phi}.$$

The half-integer values allowed by the algebra are not orbital at all. They describe **spin**, an angular momentum with no $\mathbf r \times \mathbf p$ behind it.

```figure The vector model for l = 2. The vector has length √6 ħ, larger than any allowed z-component, so it always leans away from the axis. Each arrow stands for a cone, because Lx and Ly have no definite values once Lz is fixed.
<svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vector model for l = 2: a vector of length root 6 hbar can point only so that its z-component is -2, -1, 0, 1 or 2 hbar">
<defs><marker id="ar15803d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#15803d"/></marker><marker id="ar1b2160" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker><marker id="ar2a3bd1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2a3bd1"/></marker><marker id="ar7c3aed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#7c3aed"/></marker><marker id="arb7791f" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#b7791f"/></marker><marker id="are8553a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#e8553a"/></marker></defs>
<rect width="560" height="330" fill="#f7f8fe"/>
<g font-family="sans-serif">
<polyline points="200,299.7 204.3,299.7 208.5,299.5 212.8,299.1 217.1,298.6 221.3,298 225.5,297.3 229.7,296.4 233.8,295.4 238,294.3 242,293 246.1,291.6 250.1,290.1 254,288.4 257.9,286.6 261.7,284.7 265.5,282.7 269.2,280.6 272.8,278.3 276.4,276 279.9,273.5 283.3,270.9 286.6,268.2 289.8,265.4 293,262.5 296,259.5 299,256.4 301.8,253.2 304.6,249.9 307.2,246.6 309.7,243.1 312.2,239.6 314.5,236 316.7,232.4 318.8,228.6 320.7,224.8 322.5,221 324.3,217 325.9,213.1 327.3,209.1 328.6,205 329.9,200.9 330.9,196.8 331.9,192.6 332.7,188.4 333.4,184.2 333.9,179.9 334.3,175.7 334.6,171.4 334.7,167.1 334.7,162.9 334.6,158.6 334.3,154.3 333.9,150.1 333.4,145.8 332.7,141.6 331.9,137.4 330.9,133.2 329.9,129.1 328.6,125 327.3,120.9 325.9,116.9 324.3,113 322.5,109 320.7,105.2 318.8,101.4 316.7,97.6 314.5,94 312.2,90.4 309.7,86.9 307.2,83.4 304.6,80.1 301.8,76.8 299,73.6 296,70.5 293,67.5 289.8,64.6 286.6,61.8 283.3,59.1 279.9,56.5 276.4,54 272.8,51.7 269.2,49.4 265.5,47.3 261.7,45.3 257.9,43.4 254,41.6 250.1,39.9 246.1,38.4 242,37 238,35.7 233.8,34.6 229.7,33.6 225.5,32.7 221.3,32 217.1,31.4 212.8,30.9 208.5,30.5 204.3,30.3 200,30.3" fill="none" stroke="#c5cbe8" stroke-width="2" stroke-linejoin="round" stroke-dasharray="5 4"/>
<line x1="200" y1="317.7" x2="200" y2="8.3" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<text x="208" y="18.3" font-size="14" text-anchor="start" fill="#1b2160" font-style="italic">z</text>
<line x1="192" y1="55" x2="344.7" y2="55" stroke="#dfe3f5" stroke-width="1"/>
<line x1="200" y1="165" x2="277.8" y2="55" stroke="#7c3aed" stroke-width="3" marker-end="url(#ar7c3aed)"/>
<circle cx="200" cy="55" r="3.5" fill="#7c3aed" stroke="#7c3aed" stroke-width="1"/>
<text x="188" y="60" font-size="14" text-anchor="end" fill="#7c3aed">m = +2</text>
<line x1="192" y1="110" x2="344.7" y2="110" stroke="#dfe3f5" stroke-width="1"/>
<line x1="200" y1="165" x2="323" y2="110" stroke="#2a3bd1" stroke-width="3" marker-end="url(#ar2a3bd1)"/>
<circle cx="200" cy="110" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="188" y="115" font-size="14" text-anchor="end" fill="#2a3bd1">m = +1</text>
<line x1="192" y1="165" x2="344.7" y2="165" stroke="#dfe3f5" stroke-width="1"/>
<line x1="200" y1="165" x2="334.7" y2="165" stroke="#15803d" stroke-width="3" marker-end="url(#ar15803d)"/>
<circle cx="200" cy="165" r="3.5" fill="#15803d" stroke="#15803d" stroke-width="1"/>
<text x="188" y="170" font-size="14" text-anchor="end" fill="#15803d">m = 0</text>
<line x1="192" y1="220" x2="344.7" y2="220" stroke="#dfe3f5" stroke-width="1"/>
<line x1="200" y1="165" x2="323" y2="220" stroke="#b7791f" stroke-width="3" marker-end="url(#arb7791f)"/>
<circle cx="200" cy="220" r="3.5" fill="#b7791f" stroke="#b7791f" stroke-width="1"/>
<text x="188" y="225" font-size="14" text-anchor="end" fill="#b7791f">m = −1</text>
<line x1="192" y1="275" x2="344.7" y2="275" stroke="#dfe3f5" stroke-width="1"/>
<line x1="200" y1="165" x2="277.8" y2="275" stroke="#e8553a" stroke-width="3" marker-end="url(#are8553a)"/>
<circle cx="200" cy="275" r="3.5" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<text x="188" y="280" font-size="14" text-anchor="end" fill="#e8553a">m = −2</text>
<text x="354.7" y="60.3" font-size="15" text-anchor="start" fill="#1b2160">|L| = √6 ħ ≈ 2.45ħ</text>
<text x="354.7" y="85.3" font-size="14" text-anchor="start" fill="#64748b">largest Lz = 2ħ</text>
<text x="354.7" y="108.3" font-size="14" text-anchor="start" fill="#64748b">so L never points</text>
<text x="354.7" y="128.3" font-size="14" text-anchor="start" fill="#64748b">straight along z</text>
<text x="354.7" y="225" font-size="14" text-anchor="start" fill="#64748b">each arrow is really a cone:</text>
<text x="354.7" y="245" font-size="14" text-anchor="start" fill="#64748b">Lx and Ly have no sharp value</text>
</g></svg>
```

## Spin one-half and the Pauli matrices

For $s = \tfrac12$ there are two states, $|\uparrow\rangle = |\tfrac12, +\tfrac12\rangle$ and $|\downarrow\rangle = |\tfrac12,-\tfrac12\rangle$. Using the ladder formula, $\hat S_+|\downarrow\rangle = \hbar|\uparrow\rangle$ and nothing else, and $\hat S = \tfrac{\hbar}{2}\boldsymbol\sigma$ with

$$\sigma_x = \begin{pmatrix}0 & 1\\ 1 & 0\end{pmatrix}, \qquad \sigma_y = \begin{pmatrix}0 & -i\\ i & 0\end{pmatrix}, \qquad \sigma_z = \begin{pmatrix}1 & 0\\ 0 & -1\end{pmatrix}.$$

Their algebra in one line: $\sigma_i\sigma_j = \delta_{ij}I + i\,\epsilon_{ijk}\sigma_k$. So each $\sigma_i^2 = I$ (eigenvalues $\pm1$), $\sigma_x\sigma_y = i\sigma_z$, different Paulis anticommute, and each is traceless. A useful corollary is $(\boldsymbol\sigma\cdot\mathbf a)(\boldsymbol\sigma\cdot\mathbf b) = (\mathbf a\cdot\mathbf b)I + i\boldsymbol\sigma\cdot(\mathbf a\times\mathbf b)$.

**Spin along any direction.** For the unit vector $\hat n = (\sin\theta\cos\phi, \sin\theta\sin\phi, \cos\theta)$, the state with spin $+\hbar/2$ along $\hat n$ is

$$|{+}\hat n\rangle = \cos\tfrac{\theta}{2}\,|\uparrow\rangle + e^{i\phi}\sin\tfrac{\theta}{2}\,|\downarrow\rangle .$$

If you prepare $|\uparrow\rangle$ and measure along $\hat n$, you get $+\hbar/2$ with probability $\cos^2(\theta/2)$. The half angles are the fingerprint of spin one-half: rotating by $2\pi$ multiplies the state by $-1$, and it takes $4\pi$ to come back.

**Spin in a magnetic field.** With $\boldsymbol\mu = \gamma\hat{\mathbf S}$ and $\mathbf B = B\hat z$, $\hat H = -\gamma B\hat S_z$. The two levels split by $\hbar\omega$ with $\omega = \gamma B$, and the expectation value $\langle\hat{\mathbf S}\rangle$ precesses about $\mathbf B$ at this **Larmor frequency**, just like a spinning top in gravity. For the electron, $\gamma \approx -2\mu_B/\hbar$, the factor 2 being the electron's $g$-factor.

```figure Sequential Stern-Gerlach magnets. Keep only +z, then measure along x and keep +x. A last z magnet splits the beam 50:50 again: the x measurement has destroyed the earlier z information, because Sx and Sz do not commute.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three Stern-Gerlach magnets in a row: z, then x, then z again; after the x measurement the z result is random again">
<defs><marker id="ar1b2160" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker><marker id="ar2a3bd1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2a3bd1"/></marker><marker id="are8553a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#e8553a"/></marker></defs>
<rect width="560" height="250" fill="#f7f8fe"/>
<g font-family="sans-serif">
<rect x="10" y="108" width="44" height="34" rx="4" fill="#64748b" stroke="#64748b" stroke-width="2"/>
<text x="32" y="165" font-size="13" text-anchor="middle" fill="#1b2160">oven</text>
<line x1="54" y1="125" x2="88" y2="125" stroke="#1b2160" stroke-width="2" marker-end="url(#ar1b2160)"/>
<rect x="90" y="95" width="70" height="60" rx="6" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="125" y="131" font-size="16" text-anchor="middle" fill="#1b2160" font-weight="bold">SG z</text>
<line x1="160" y1="115" x2="215" y2="85" stroke="#2a3bd1" stroke-width="2.5" marker-end="url(#ar2a3bd1)"/>
<text x="190" y="72" font-size="14" text-anchor="middle" fill="#2a3bd1">+z  50%</text>
<line x1="160" y1="135" x2="200" y2="160" stroke="#e8553a" stroke-width="2.5"/>
<rect x="200" y="155" width="10" height="16" rx="0" fill="#1b2160" stroke="#1b2160" stroke-width="2"/>
<text x="205" y="192" font-size="13" text-anchor="middle" fill="#e8553a">−z blocked</text>
<line x1="215" y1="85" x2="245" y2="115" stroke="#2a3bd1" stroke-width="2.5" marker-end="url(#ar2a3bd1)"/>
<rect x="248" y="95" width="70" height="60" rx="6" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="283" y="131" font-size="16" text-anchor="middle" fill="#1b2160" font-weight="bold">SG x</text>
<line x1="318" y1="115" x2="373" y2="85" stroke="#2a3bd1" stroke-width="2.5" marker-end="url(#ar2a3bd1)"/>
<text x="348" y="72" font-size="14" text-anchor="middle" fill="#2a3bd1">+x  50%</text>
<line x1="318" y1="135" x2="358" y2="160" stroke="#e8553a" stroke-width="2.5"/>
<rect x="358" y="155" width="10" height="16" rx="0" fill="#1b2160" stroke="#1b2160" stroke-width="2"/>
<text x="363" y="192" font-size="13" text-anchor="middle" fill="#e8553a">−x blocked</text>
<line x1="373" y1="85" x2="403" y2="115" stroke="#2a3bd1" stroke-width="2.5" marker-end="url(#ar2a3bd1)"/>
<rect x="406" y="95" width="70" height="60" rx="6" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="441" y="131" font-size="16" text-anchor="middle" fill="#1b2160" font-weight="bold">SG z</text>
<line x1="476" y1="115" x2="530" y2="85" stroke="#2a3bd1" stroke-width="2.5" marker-end="url(#ar2a3bd1)"/>
<text x="520" y="72" font-size="14" text-anchor="middle" fill="#2a3bd1">+z 50%</text>
<line x1="476" y1="135" x2="530" y2="165" stroke="#e8553a" stroke-width="2.5" marker-end="url(#are8553a)"/>
<text x="520" y="190" font-size="14" text-anchor="middle" fill="#e8553a">−z 50%</text>
<text x="280" y="232" font-size="14" text-anchor="middle" fill="#64748b">measuring Sx erases what Sz was: the −z beam comes back</text>
</g></svg>
```

## Adding angular momenta

Two angular momenta $\hat{\mathbf J}_1$ and $\hat{\mathbf J}_2$ acting on different parts of a system commute with each other, and their sum $\hat{\mathbf J} = \hat{\mathbf J}_1 + \hat{\mathbf J}_2$ obeys the same commutators. So the total has its own $j$ and $m$. Which values occur?

**Counting argument.** In the product basis $|m_1\rangle|m_2\rangle$, the total $M = m_1 + m_2$ is sharp. The largest $M$ is $j_1 + j_2$, reached in one way, so it must be the top of a multiplet with $j = j_1 + j_2$. The next value of $M$ is reached in two ways: one combination belongs to that first multiplet, and the other must start a new one with $j = j_1 + j_2 - 1$. This continues until the number of ways stops growing, which happens at $j = |j_1 - j_2|$:

$$\boxed{j = |j_1 - j_2|,\ |j_1 - j_2| + 1,\ \dots,\ j_1 + j_2}$$

The dimension check is the fastest sanity test: $\sum_{j}(2j+1) = (2j_1+1)(2j_2+1)$.

```figure Adding two spin-1 objects. The nine product states lie on diagonals of constant M = m1 + m2 holding 1, 2, 3, 2, 1 states. Peeling off multiplets from the top leaves j = 2, 1 and 0, and 5 + 3 + 1 = 9.
<svg viewBox="0 0 560 345" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grid of the nine product states for two spin-1 objects; diagonals of constant total M hold 1, 2, 3, 2, 1 states, which decompose into j = 2, 1 and 0">
<rect width="560" height="345" fill="#f7f8fe"/>
<g font-family="sans-serif">
<text x="90" y="300" font-size="14" text-anchor="middle" fill="#1b2160">−1</text>
<text x="170" y="300" font-size="14" text-anchor="middle" fill="#1b2160">0</text>
<text x="250" y="300" font-size="14" text-anchor="middle" fill="#1b2160">+1</text>
<text x="62" y="75" font-size="14" text-anchor="middle" fill="#1b2160">+1</text>
<text x="62" y="155" font-size="14" text-anchor="middle" fill="#1b2160">0</text>
<text x="62" y="235" font-size="14" text-anchor="middle" fill="#1b2160">−1</text>
<text x="170" y="322" font-size="14" text-anchor="middle" fill="#1b2160" font-style="italic">m₁</text>
<text x="35" y="155" font-size="14" text-anchor="middle" fill="#1b2160" font-style="italic">m₂</text>
<circle cx="90" cy="230" r="9" fill="#e8553a" stroke="#e8553a" stroke-width="2"/>
<line x1="90" y1="150" x2="170" y2="230" stroke="#b7791f" stroke-width="2" stroke-dasharray="5 4"/>
<circle cx="90" cy="150" r="9" fill="#b7791f" stroke="#b7791f" stroke-width="2"/>
<circle cx="170" cy="230" r="9" fill="#b7791f" stroke="#b7791f" stroke-width="2"/>
<line x1="90" y1="70" x2="250" y2="230" stroke="#15803d" stroke-width="2" stroke-dasharray="5 4"/>
<circle cx="90" cy="70" r="9" fill="#15803d" stroke="#15803d" stroke-width="2"/>
<circle cx="170" cy="150" r="9" fill="#15803d" stroke="#15803d" stroke-width="2"/>
<circle cx="250" cy="230" r="9" fill="#15803d" stroke="#15803d" stroke-width="2"/>
<line x1="170" y1="70" x2="250" y2="150" stroke="#2a3bd1" stroke-width="2" stroke-dasharray="5 4"/>
<circle cx="170" cy="70" r="9" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="250" cy="150" r="9" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="250" cy="70" r="9" fill="#7c3aed" stroke="#7c3aed" stroke-width="2"/>
<text x="274" y="58" font-size="14" text-anchor="start" fill="#7c3aed">M = 2</text>
<text x="274" y="136" font-size="14" text-anchor="start" fill="#2a3bd1">M = 1</text>
<text x="274" y="216" font-size="14" text-anchor="start" fill="#15803d">M = 0</text>
<text x="170" y="260" font-size="14" text-anchor="middle" fill="#b7791f">M = −1</text>
<text x="90" y="260" font-size="14" text-anchor="middle" fill="#e8553a">M = −2</text>
<text x="470" y="30" font-size="14" text-anchor="middle" fill="#1b2160">states per M</text>
<text x="372" y="63" font-size="14" text-anchor="end" fill="#1b2160">+2</text>
<rect x="380" y="45" width="50" height="28" rx="4" fill="#7c3aed" stroke="#7c3aed" stroke-width="1"/>
<text x="372" y="107" font-size="14" text-anchor="end" fill="#1b2160">+1</text>
<rect x="380" y="89" width="50" height="28" rx="4" fill="#7c3aed" stroke="#7c3aed" stroke-width="1"/>
<rect x="436" y="89" width="50" height="28" rx="4" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="372" y="151" font-size="14" text-anchor="end" fill="#1b2160">0</text>
<rect x="380" y="133" width="50" height="28" rx="4" fill="#7c3aed" stroke="#7c3aed" stroke-width="1"/>
<rect x="436" y="133" width="50" height="28" rx="4" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<rect x="492" y="133" width="50" height="28" rx="4" fill="#15803d" stroke="#15803d" stroke-width="1"/>
<text x="372" y="195" font-size="14" text-anchor="end" fill="#1b2160">−1</text>
<rect x="380" y="177" width="50" height="28" rx="4" fill="#7c3aed" stroke="#7c3aed" stroke-width="1"/>
<rect x="436" y="177" width="50" height="28" rx="4" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="372" y="239" font-size="14" text-anchor="end" fill="#1b2160">−2</text>
<rect x="380" y="221" width="50" height="28" rx="4" fill="#7c3aed" stroke="#7c3aed" stroke-width="1"/>
<text x="405" y="283" font-size="14" text-anchor="middle" fill="#7c3aed">j = 2</text>
<text x="459" y="283" font-size="14" text-anchor="middle" fill="#2a3bd1">j = 1</text>
<text x="513" y="283" font-size="14" text-anchor="middle" fill="#15803d">j = 0</text>
<text x="465" y="307" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold">9 = 5 + 3 + 1</text>
</g></svg>
```

### Two spin one-halves: triplet and singlet

Here $\tfrac12\otimes\tfrac12 = 1 \oplus 0$:

$$\text{triplet } (s = 1):\quad |\uparrow\uparrow\rangle,\quad \tfrac{1}{\sqrt2}\left(|\uparrow\downarrow\rangle + |\downarrow\uparrow\rangle\right),\quad |\downarrow\downarrow\rangle$$

$$\text{singlet } (s = 0):\quad \tfrac{1}{\sqrt2}\left(|\uparrow\downarrow\rangle - |\downarrow\uparrow\rangle\right).$$

The middle triplet state comes from applying $\hat S_- = \hat S_{1-} + \hat S_{2-}$ to $|\uparrow\uparrow\rangle$; the singlet is the combination orthogonal to it. The triplet is symmetric under swapping the two spins, the singlet antisymmetric, which matters for identical particles (the Pauli principle).

**The dot-product trick.** Since $\hat S^2 = \hat S_1^2 + \hat S_2^2 + 2\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2$,

$$\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2 = \tfrac12\left(\hat S^2 - \hat S_1^2 - \hat S_2^2\right) = \begin{cases} +\tfrac14\hbar^2 & \text{triplet}\\ -\tfrac34\hbar^2 & \text{singlet.}\end{cases}$$

The same trick gives spin-orbit energies: $\hat{\mathbf L}\cdot\hat{\mathbf S} = \tfrac12\left[j(j+1) - l(l+1) - s(s+1)\right]\hbar^2$.

### Clebsch–Gordan coefficients

The coefficients that write $|j, m\rangle$ in terms of $|m_1\rangle|m_2\rangle$ are the Clebsch–Gordan coefficients. You rarely need tables: start at the top state, lower with $\hat J_-$, and use orthogonality. For $l = 1$ and $s = \tfrac12$:

$$|\tfrac32, \tfrac12\rangle = \sqrt{\tfrac23}\,|1,0\rangle|\uparrow\rangle + \sqrt{\tfrac13}\,|1,1\rangle|\downarrow\rangle, \qquad |\tfrac12,\tfrac12\rangle = -\sqrt{\tfrac13}\,|1,0\rangle|\uparrow\rangle + \sqrt{\tfrac23}\,|1,1\rangle|\downarrow\rangle .$$

(Overall signs follow the Condon–Shortley convention; books differ, probabilities don't.)

## Worked examples

### Example 1 (easy): eigenvalues of Lx for l = 1

In the basis $m = 1, 0, -1$, the ladder formula gives

$$\hat L_x = \frac{\hbar}{\sqrt2}\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix}.$$

Its characteristic polynomial is $-\lambda(\lambda^2 - \hbar^2) = 0$, so the eigenvalues are **$\hbar, 0, -\hbar$**. Of course: nothing singles out $z$, so $\hat L_x$ must have the same eigenvalues as $\hat L_z$. Use this to check any matrix you build.

### Example 2: measuring a spin state

A spin is in $|\chi\rangle = \tfrac15\left(3|\uparrow\rangle + 4i|\downarrow\rangle\right)$. Find $\langle\boldsymbol\sigma\rangle$ and the probability of $+\hbar/2$ along $x$.

1. With $\chi = (a, b)^T$: $\langle\sigma_x\rangle = 2\,\mathrm{Re}(a^*b) = 0$, $\langle\sigma_y\rangle = 2\,\mathrm{Im}(a^*b) = 24/25$, $\langle\sigma_z\rangle = |a|^2 - |b|^2 = -7/25$.
2. So **$\langle\boldsymbol\sigma\rangle = (0, \tfrac{24}{25}, -\tfrac{7}{25})$**, a unit vector, as for every pure spin-½ state: it points to the state's spot on the Bloch sphere.
3. $P(+x) = \tfrac12(1 + \langle\sigma_x\rangle) =$ **1/2**.

### Example 3: precession

A spin starts in $|{+}x\rangle$ in a field along $z$, with $\hat H = -\gamma B\hat S_z$. The up and down parts pick up opposite phases $e^{\pm i\omega t/2}$ with $\omega = \gamma B$, so

$$\langle \hat S_x\rangle = \tfrac{\hbar}{2}\cos\omega t, \qquad \langle\hat S_y\rangle = -\tfrac{\hbar}{2}\sin\omega t, \qquad \langle\hat S_z\rangle = 0 .$$

The spin swings round the field at the **Larmor frequency $\omega = \gamma B$**. The probability of finding it along $+x$ at time $t$ is $\cos^2(\omega t/2)$. This is the basis of NMR and MRI.

### Example 4: a wavefunction with mixed m

A particle has angular part $\propto \sin\theta\cos\phi$. What does a measurement of $\hat L_z$ give?

1. $\sin\theta\cos\phi = \tfrac12\sin\theta\,(e^{i\phi} + e^{-i\phi})$, which is a combination of $Y_1^{1}$ and $Y_1^{-1}$ with equal weights (up to sign).
2. So $l = 1$ for sure: $L^2 = 2\hbar^2$.
3. $L_z$ gives **$+\hbar$ or $-\hbar$, each with probability 1/2**, and never 0. (This is the $p_x$ orbital, $x/r$.)

### Example 5 (exam level): two electrons with an interaction

Two spin-½ particles have $\hat H = A\,\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2$ with $A > 0$. Find the levels and the time evolution of $|\uparrow\downarrow\rangle$.

1. Levels: triplet at $A\hbar^2/4$ (three states), singlet at $-3A\hbar^2/4$ (one state). The gap is $A\hbar^2$.
2. Write $|\uparrow\downarrow\rangle = \tfrac{1}{\sqrt2}\left(|T_0\rangle + |S\rangle\right)$.
3. Evolve each part with its own phase; the relative phase grows as $A\hbar t$. The probability of finding $|\downarrow\uparrow\rangle$ at time $t$ is $\left|\tfrac12\left(e^{-iA\hbar t/4} - e^{+3iA\hbar t/4}\right)\right|^2 = \sin^2(A\hbar t/2)$.
4. So the two spins **swap completely** at $t = \pi/(A\hbar)$. This is the "SWAP" used in spin qubits.

### Example 6: counting states of an atom

A p-electron ($l = 1$) and a d-electron ($l = 2$), ignoring spin. Possible total $L$: $1, 2, 3$. Check: $3 + 5 + 7 = 15 = 3\times5$. With both spins too, $S = 0$ or $1$, and each $(L, S)$ pair gives $J$ from $|L - S|$ to $L + S$.

## Shortcuts and traps

- **$L^2$ is $l(l+1)\hbar^2$, not $l^2\hbar^2$.** The vector is always longer than its largest projection; the difference is the leftover uncertainty in $L_x$ and $L_y$.
- **Ladder coefficients.** $\hat J_+|j, m\rangle$ carries $\sqrt{(j - m)(j + m + 1)}$; it vanishes at $m = j$. Plug in $m = j$ to check you have the signs right.
- **Dot-product trick.** Any Hamiltonian built from $\hat{\mathbf J}_1\cdot\hat{\mathbf J}_2$ is diagonal in the total-$j$ basis. Never diagonalise a $4\times4$ matrix in an exam when $\tfrac12(J^2 - J_1^2 - J_2^2)$ does it in one line.
- **Pauli identities.** $\sigma_i^2 = I$, $\mathrm{tr}\,\sigma_i = 0$, $\det\sigma_i = -1$, $e^{i\alpha\,\hat n\cdot\boldsymbol\sigma} = \cos\alpha\,I + i\sin\alpha\,\hat n\cdot\boldsymbol\sigma$.
- **Half angles.** Probability of $+$ along $\hat n$ for a spin prepared along $z$ is $\cos^2(\theta/2)$, not $\cos^2\theta$. For spin 1 the answers are different again.
- **Symmetry.** Triplet symmetric, singlet antisymmetric. For two identical fermions in the same spatial state, only the singlet is allowed.
- **Count before you compute.** Total states $(2j_1+1)(2j_2+1)$ must match $\sum(2j+1)$. It catches missing or extra multiplets instantly.
- **Orbital l must be whole.** A question offering $l = \tfrac12$ for an orbital state is a trap.

## Test yourself

<details><summary>1. What are the possible values of the magnitude of L for a d-electron?</summary>

$l = 2$ only, so $|\mathbf L| = \sqrt{2\cdot3}\,\hbar =$ **$\sqrt6\,\hbar$**. (Its $z$-component can be $0, \pm\hbar, \pm2\hbar$.)
</details>

<details><summary>2. Compute the commutator of L-squared with L-plus.</summary>

**Zero.** $\hat L^2$ commutes with every component, hence with $\hat L_x + i\hat L_y$. That is why $\hat L_+$ doesn't change $l$.
</details>

<details><summary>3. Evaluate L-minus acting on the state l = 2, m = 1.</summary>

$\hbar\sqrt{2\cdot3 - 1\cdot0}\,|2, 0\rangle =$ **$\sqrt6\,\hbar\,|2,0\rangle$**.
</details>

<details><summary>4. Which total j values arise when j1 = 3/2 and j2 = 1, and how many states in all?</summary>

**$j = \tfrac12, \tfrac32, \tfrac52$**, with $2 + 4 + 6 = 12 = 4\times3$ states.
</details>

<details><summary>5. A spin is prepared up along z and measured along a direction 60 degrees from z. Probability of spin up along that direction?</summary>

$\cos^2(30^\circ) =$ **3/4**.
</details>

<details><summary>6. For l = 1 and s = 1/2, find the eigenvalues of L·S.</summary>

$j = \tfrac32$: $\tfrac12\left(\tfrac{15}{4} - 2 - \tfrac34\right)\hbar^2 =$ **$\tfrac12\hbar^2$** (4 states). $j = \tfrac12$: $\tfrac12\left(\tfrac34 - 2 - \tfrac34\right)\hbar^2 =$ **$-\hbar^2$** (2 states). Check the weighted average: $4\cdot\tfrac12 + 2\cdot(-1) = 0$, as it must be since $\mathrm{tr}(\hat{\mathbf L}\cdot\hat{\mathbf S}) = 0$.
</details>

<details><summary>7. Find the product of sigma-x, sigma-y and sigma-z.</summary>

$\sigma_x\sigma_y = i\sigma_z$, so $\sigma_x\sigma_y\sigma_z = i\sigma_z^2 =$ **$iI$**.
</details>
