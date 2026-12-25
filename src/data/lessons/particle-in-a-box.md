---
slug: particle-in-a-box
title: The Schrödinger equation and the particle in a box
subject: Quantum mechanics
unit: One-dimensional problems
exams: tifr, jest, iit-jee
level: Beginner to exam level
summary: Why trapping a particle forces its energy into steps, solved from the Schrödinger equation one line at a time, with the wavefunctions you can watch, the formulas exams use, and where the classical picture breaks.
refs:
  - MIT OpenCourseWare 8.04: Quantum Physics I (Barton Zwiebach) | https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/
  - OpenStax University Physics Volume 3, section 7.4: The Quantum Particle in a Box | https://openstax.org/books/university-physics-volume-3/pages/7-4-the-quantum-particle-in-a-box
  - HyperPhysics: Particle in a box | http://hyperphysics.phy-astr.gsu.edu/hbase/quantum/pbox.html
  - NCERT Physics Part 2 (Class 12), chapter 11: Dual Nature of Radiation and Matter | https://ncert.nic.in/textbook.php
  - Wikipedia: Particle in a box | https://en.wikipedia.org/wiki/Particle_in_a_box
sims:
  - orbitals | Atomic orbitals in 3D
---

## Waves that have to fit

Pluck a guitar string. It can vibrate with one hump, two humps, three… but never two and a half, because both ends are held fixed. Only waves that **fit exactly** between the ends survive, so only certain notes (frequencies) are possible.

Quantum mechanics says that an electron is also described by a wave. Trap it between two walls, and the same thing happens: only waves that fit are allowed. And because a particle's energy is tied to its wavelength, **only certain energies are allowed**. That is where the word *quantum* comes from, and the particle in a box is the simplest place to see it.

## The setup

A particle of mass $m$ moves along a line. Between $x = 0$ and $x = L$ it feels no force ($V = 0$); outside, the potential is infinite, so it can never be there. These are perfectly hard walls.

The time-independent **Schrödinger equation** is

$$-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V(x)\,\psi = E\,\psi,$$

where $\psi(x)$ is the **wavefunction**: $|\psi(x)|^2\,dx$ is the probability of finding the particle between $x$ and $x + dx$. Read the equation as energy bookkeeping: kinetic energy (the second-derivative term) plus potential energy equals total energy.

## Solving it, step by step

**Step 1: inside the box.** With $V = 0$,

$$\frac{d^2\psi}{dx^2} = -k^2\psi, \qquad \text{where } k = \frac{\sqrt{2mE}}{\hbar}.$$

A function whose second derivative is minus a constant times itself is a sine or cosine, so

$$\psi(x) = A\sin kx + B\cos kx.$$

**Step 2: the walls.** The particle can't be outside, so $\psi = 0$ there, and $\psi$ must be continuous, so $\psi(0) = 0$ and $\psi(L) = 0$.

- $\psi(0) = B = 0$, which leaves $\psi = A \sin kx$.
- $\psi(L) = A \sin kL = 0$. We can't take $A = 0$ (then there's no particle), so $\sin kL = 0$, which means

$$kL = n\pi, \qquad n = 1, 2, 3, \dots$$

($n = 0$ gives $\psi = 0$ everywhere, and negative $n$ gives the same states again.)

**Step 3: the energies.** From $k = n\pi/L$ and $E = \hbar^2k^2/2m$:

$$\boxed{E_n = \frac{n^2\pi^2\hbar^2}{2mL^2} = \frac{n^2 h^2}{8mL^2}}$$

**Step 4: normalise.** The particle must be somewhere, so $\int_0^L |\psi|^2 dx = 1$. Since the average of $\sin^2$ over whole half-waves is $\tfrac12$, this gives $A^2 L/2 = 1$:

$$\psi_n(x) = \sqrt{\frac{2}{L}}\,\sin\!\left(\frac{n\pi x}{L}\right).$$

That's the complete solution. Now look at it:

```widget box
{}
```

## What the solution tells us

1. **Energy comes in steps.** $E_n \propto n^2$: the levels are $E_1, 4E_1, 9E_1, 16E_1, \dots$, getting further apart as you go up.
2. **The lowest energy isn't zero.** The ground state has $E_1 = \pi^2\hbar^2/2mL^2 > 0$. A trapped particle can never be perfectly at rest. This **zero-point energy** is a direct consequence of the uncertainty principle: confining it to a width $L$ forces a spread in momentum of about $\hbar/L$.
3. **Nodes.** The $n$-th state has $n - 1$ points inside the box where $|\psi|^2 = 0$: the particle is never found there. Classically, a ball bouncing between walls is equally likely to be anywhere.
4. **Smaller box, bigger energies.** $E \propto 1/L^2$. This is why electrons in atoms (tiny boxes) have energies of electron-volts, and why **quantum dots** of different sizes glow in different colours.
5. **Heavier particle, smaller gaps.** $E \propto 1/m$. For a marble in a shoebox the levels are so close together that the steps are invisible, which is why everyday objects look classical.
6. **Wavelengths fit the box.** $\lambda_n = 2L/n$: a whole number of half-wavelengths, exactly like the guitar string. With de Broglie's $p = h/\lambda$ this gives $p_n = nh/2L$ and $E_n = p_n^2/2m = n^2h^2/8mL^2$, the same answer in one line. **This is the fastest way to remember it.**

## A worked example

An electron is confined to a box of width $L = 1$ nm. Find the ground-state energy and the wavelength of light emitted when it drops from $n = 2$ to $n = 1$.

1. $E_1 = \dfrac{h^2}{8mL^2} = \dfrac{(6.626 \times 10^{-34})^2}{8 \times 9.109 \times 10^{-31} \times (10^{-9})^2} \approx 6.02 \times 10^{-20}$ J $\approx$ **0.376 eV**.
2. $E_2 - E_1 = (4 - 1)E_1 = 3E_1 \approx 1.13$ eV.
3. $\lambda = \dfrac{hc}{\Delta E} = \dfrac{1240 \text{ eV·nm}}{1.13 \text{ eV}} \approx$ **1100 nm**, in the near infrared.

The handy constant $hc \approx 1240$ eV·nm saves a lot of time in exams.

## Expectation values

Using $\psi_n$ you can compute averages:

- $\langle x \rangle = L/2$ for every $n$, by symmetry.
- $\langle p \rangle = 0$: the particle is equally likely to be moving left or right.
- $\langle p^2 \rangle = (n\pi\hbar/L)^2 = 2mE_n$, consistent with all the energy being kinetic.
- $\langle x^2 \rangle = L^2\left(\dfrac{1}{3} - \dfrac{1}{2n^2\pi^2}\right)$, which tends to the classical value $L^2/3$ for large $n$. This is the **correspondence principle**: quantum results approach classical ones for large quantum numbers.

## Beyond the infinite box

- **Finite walls:** the wavefunction leaks a little into the walls (an exponentially decaying tail), there are only finitely many bound states, and the energies are slightly *lower* than in the infinite box. This leaking is the start of **quantum tunnelling**.
- **A 3D box** with sides $a, b, c$: $E = \dfrac{h^2}{8m}\left(\dfrac{n_x^2}{a^2} + \dfrac{n_y^2}{b^2} + \dfrac{n_z^2}{c^2}\right)$. In a cube, different $(n_x, n_y, n_z)$ can give the same energy, for example $(1,1,2)$, $(1,2,1)$ and $(2,1,1)$: **degeneracy**, a favourite JEST and TIFR question.
- **Harmonic oscillator:** a smooth parabolic potential instead of walls gives *equally spaced* levels, $E_n = (n + \tfrac12)\hbar\omega$.

## Test yourself

<details><summary>1. If the box width is doubled, what happens to the ground-state energy?</summary>

$E \propto 1/L^2$, so it becomes **one quarter** of what it was.
</details>

<details><summary>2. What is the probability of finding the particle in the left half of the box in the state n = 2?</summary>

**1/2**, by symmetry: $|\psi_2|^2$ is the same shape in each half. (For any $n$ the answer is 1/2.)
</details>

<details><summary>3. In a cubic box, what is the degeneracy of the level with n_x² + n_y² + n_z² = 6?</summary>

The combinations are permutations of (1, 1, 2): **3** states.
</details>

<details><summary>4. Ratio E₃ : E₂ : E₁?</summary>

**9 : 4 : 1.**
</details>
