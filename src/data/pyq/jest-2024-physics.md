---
id: jest-2024-physics
exam: jest
year: 2024
subject: Physics
title: JEST 2024, Physics
paper: https://snboseplc.com/wp-content/uploads/2024/10/JEST-Physics-2024-Question-Paper-with-Answer-Key.pdf
source: unofficial
status: verified
key: JEST 2024's final physics answer key, published by the organising institute IIST after candidates' challenges (it reproduces the whole paper with the right options marked), read from the public copy linked here because IIST's own file is no longer online; every answer here was checked against it, and the questions where that key accepts two answers or was withdrawn carry notes.
marking: 50 questions, 100 marks, 3 hours. Part A, 25 multiple-choice questions, +1 or −1/3. Part B, 15 multiple-choice questions, +3 or −1. Part C, 10 numerical-answer questions, +3, no negative marks.
notes: These are JEST 2024's own questions, as printed in the final answer key that IIST posted at events.iist.ac.in (that PDF is no longer online); the paper link is a public copy of the same document by S. N. Bose Physics Learning Centre. That document lists the right option first in every question, so the options here are shown in a fixed shuffled order; the letters in the solutions follow this order. Questions are restated in our own words with their exact data, numbered A1 to A25, B1 to B15 and C1 to C10 as in the paper, and figures are described in words. Question B13 (the output of a logic circuit) is left out: JEST withdrew it and gave every candidate the 3 marks, because the circuit's inputs are not labelled in the figure, so its answer cannot be fixed.
---

## A1 | mcq | Electrostatics · stability of equilibrium | d | m=1 neg=0.33 part=A
Three equal charges $+q$ sit at the corners of an equilateral triangle. A test charge, free to move only in the plane of the triangle, is placed at the centre. Which statement is true?
- it is in stable equilibrium
- it is in unstable equilibrium
- it is not in equilibrium
- whether the equilibrium is stable depends on the sign of the test charge

### Method 1: Shortcut, Laplace's equation fixes the in-plane curvature
1. By symmetry the field at the centre is zero, so the test charge is in equilibrium; (c) is out.
2. Near the centre the potential $V$ obeys $\nabla^2 V = 0$, and by the triangle's symmetry the two in-plane curvatures are equal: $2V_{xx} + V_{zz} = 0$.
3. Along the axis $z$ through the centre every charge gets farther away, so $V$ falls: $V_{zz} < 0$, hence $V_{xx} = V_{yy} > 0$. In the plane, $V$ has a minimum at the centre.
4. The potential energy is $q_{\text{test}}V$: a minimum (stable) for a positive test charge, a maximum (unstable) for a negative one. **Answer (d).**

### Method 2: Why the single-word answers fail
1. Earnshaw's theorem forbids stability in all three directions, but here the charge is held in the plane, so stability in two directions is possible.
2. "Stable" and "unstable" are each right for one sign only, so neither holds in general.

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Earnshaw's theorem](https://en.wikipedia.org/wiki/Earnshaw%27s_theorem)

## A2 | mcq | Classical mechanics · total time derivatives in the Lagrangian | c | m=1 neg=0.33 part=A
A system with generalised coordinate $q$ has action $S = \displaystyle\int \left(\dot q^2 + \alpha q\dot q + \beta q^2 \dot q\right) dt$, with constants $\alpha$ and $\beta$. Which statement about its dynamics is true?
- it depends on the ratio $\alpha/\beta$
- it depends only on $\beta$
- it does not depend on $\alpha$ or $\beta$
- it depends only on $\alpha$

### Method 1: Shortcut, spot total derivatives
1. $\alpha q\dot q = \dfrac{d}{dt}\left(\tfrac12\alpha q^2\right)$ and $\beta q^2\dot q = \dfrac{d}{dt}\left(\tfrac13\beta q^3\right)$.
2. Adding a total time derivative to $L$ only adds end-point terms to $S$, which do not change the Euler–Lagrange equation.
3. The equation of motion is that of $L = \dot q^2$ alone: $\ddot q = 0$. **Answer (c).**

### Method 2: Direct check
1. $\partial L/\partial \dot q = 2\dot q + \alpha q + \beta q^2$, so $\dfrac{d}{dt}\dfrac{\partial L}{\partial \dot q} = 2\ddot q + \alpha\dot q + 2\beta q\dot q$.
2. $\partial L/\partial q = \alpha\dot q + 2\beta q\dot q$. Subtracting, the $\alpha$ and $\beta$ terms cancel: $2\ddot q = 0$.

### Sources
- [Lesson: Lagrangian and Hamiltonian mechanics](/lessons/lagrangian-hamiltonian-mechanics)
- [Lagrangian mechanics](https://en.wikipedia.org/wiki/Lagrangian_mechanics)

## A3 | mcq | Linear algebra · commuting Hermitian matrices | a | m=1 neg=0.33 part=A
$A$ and $B$ are $2\times 2$ Hermitian matrices, and $|a_1\rangle$, $|a_2\rangle$ are two linearly independent eigenvectors of $A$. Statement 1: if $|a_1\rangle$ and $|a_2\rangle$ are also eigenvectors of $B$, then $[A, B] = 0$. Statement 2: if $[A, B] = 0$, then $|a_1\rangle$ and $|a_2\rangle$ are eigenvectors of $B$. Which is correct?
- statement 1 is true and statement 2 is false
- statement 2 is true and statement 1 is false
- both statements are true
- both statements are false

### Method 1: Shortcut, a shared eigenbasis gives commuting, not the other way round
1. If both vectors are eigenvectors of $A$ and of $B$, they form a basis in which both matrices are diagonal, and diagonal matrices commute. Statement 1 is true.
2. For statement 2 take $A = I$: every vector is an eigenvector of $A$, and $A$ commutes with every $B$. Choose $|a_1\rangle = (1,0)^T$, $|a_2\rangle = (0,1)^T$ and $B = \sigma_x$; $[A,B] = 0$ but $(1,0)^T$ is not an eigenvector of $\sigma_x$. Statement 2 is false. **Answer (a).**
3. Statement 2 would be true if $A$ had distinct eigenvalues; the trap is forgetting degeneracy.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Commuting matrices](https://en.wikipedia.org/wiki/Commuting_matrices)

## A4 | mcq | Thermodynamics · ideal-gas processes | a | m=1 neg=0.33 part=A
An ideal gas starts at pressure $P_i$ and goes through four reversible steps: (1) an adiabatic expansion that doubles its volume, (2) an isothermal compression back to the original volume, (3) an isothermal expansion that doubles the volume, (4) an adiabatic compression back to the original volume. The final pressure is $P_f$. Which is true?
- $P_f = P_i$
- the relation depends on the initial conditions
- $P_f > P_i$
- $P_f < P_i$

### Method 1: Shortcut, follow the pressure factors
1. Step 1 (adiabatic, $PV^\gamma$ fixed): $P \to P_i\, 2^{-\gamma}$.
2. Step 2 (isothermal, $PV$ fixed, volume halves): $P \to P_i\, 2^{1-\gamma}$.
3. Step 3 (isothermal, volume doubles): $P \to P_i\, 2^{-\gamma}$.
4. Step 4 (adiabatic, volume halves): $P \to P_i\, 2^{-\gamma}\cdot 2^{\gamma} = P_i$. **Answer (a).**

### Method 2: Pair the steps
1. Steps 2 and 3 are isotherms at the same temperature between the same two volumes, so they cancel exactly.
2. What is left is an adiabatic expansion followed by the reverse adiabatic compression, which returns the gas to its start, for any $\gamma$.

### Sources
- [Lesson: Laws of thermodynamics](/lessons/thermodynamics-laws)
- [Adiabatic process](https://en.wikipedia.org/wiki/Adiabatic_process)

## A5 | mcq | Statistical mechanics · two-level truncation | c | m=1 neg=0.33 part=A
A quantum oscillator has levels $E_n = \left(n + \tfrac12\right)\hbar\omega$, $n = 0, 1, 2, \dots$. At a low enough temperature only $n = 0$ and $n = 1$ are occupied. What is the mean energy as a function of $\beta = 1/(k_BT)$?
- $\hbar\omega\left[\dfrac12 + \dfrac{1}{1 - e^{\beta\hbar\omega}}\right]$
- $\hbar\omega\left[1 - e^{-\beta\hbar\omega}\right]$
- $\hbar\omega\left[\dfrac12 + \dfrac{1}{1 + e^{\beta\hbar\omega}}\right]$
- $\hbar\omega\left[1 + e^{-\beta\hbar\omega}\right]$

### Method 1: Shortcut, two-level average
1. Shift out the zero-point energy $\tfrac12\hbar\omega$; the levels are then $0$ and $\hbar\omega$ with weights $1$ and $e^{-\beta\hbar\omega}$.
2. $\langle E\rangle = \tfrac12\hbar\omega + \hbar\omega\,\dfrac{e^{-\beta\hbar\omega}}{1 + e^{-\beta\hbar\omega}} = \hbar\omega\left[\tfrac12 + \dfrac{1}{1 + e^{\beta\hbar\omega}}\right]$. **Answer (c).**

### Method 2: Limits rule out the rest
1. As $T \to 0$ the answer must go to $\tfrac12\hbar\omega$: (d) and (b) give $\hbar\omega$, so they fail.
2. Option (a) is negative for large $\beta$ and is the Bose (all levels) result with the wrong sign; option (c) stays between $\tfrac12\hbar\omega$ and $\hbar\omega$ as it must.

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Two-state quantum system](https://en.wikipedia.org/wiki/Two-state_quantum_system)

## A6 | mcq | Quantum mechanics · momentum expectation | c | m=1 neg=0.33 part=A
A particle in one dimension has wave function $\psi(x) = \exp\!\left[-\alpha\left(x - \dfrac{ik_0}{\alpha}\right)^2\right]\sin^2(k_1 x)$, with $\alpha > 0$ and $k_0$, $k_1$ real. What is $\langle p\rangle$?
- $0$
- $\hbar k_1$
- $2\hbar k_0$
- $\hbar k_0$

### Method 1: Shortcut, read off the plane-wave phase
1. Expand: $-\alpha\left(x - \dfrac{ik_0}{\alpha}\right)^2 = -\alpha x^2 + 2ik_0 x + \dfrac{k_0^2}{\alpha}$.
2. So $\psi = C\, e^{2ik_0x}\, \phi(x)$ with $\phi(x) = e^{-\alpha x^2}\sin^2(k_1x)$ real.
3. For a real $\phi$, $\langle p\rangle = 0$; multiplying by $e^{iKx}$ shifts it by $\hbar K$. Here $K = 2k_0$. **Answer (c).**
4. The trap is (d): the $k_0$ appears divided by $\alpha$ inside a square, and squaring doubles it.

### Sources
- [Lesson: Particle in a box](/lessons/particle-in-a-box)
- [Momentum operator](https://en.wikipedia.org/wiki/Momentum_operator)

## A7 | mcq | Classical mechanics · symmetries and conservation | b | m=1 neg=0.33 part=A
Two particles in three dimensions, at $(x_1, y_1, z_1)$ and $(x_2, y_2, z_2)$, interact through $V = K\left[(x_1^2 + y_1^2) + (x_2^2 + y_2^2) + (z_1 - z_2)^2\right]$, with $K$ constant. With $p^1, p^2$ their linear momenta and $L^1, L^2$ their angular momenta, which statement is true?
- $L_x^1 + L_x^2$ and $L_y^1 + L_y^2$ are conserved
- $L_z^1$, $L_z^2$ and $p_z^1 + p_z^2$ are conserved
- $L_x^1 + L_x^2$, $L_y^1 + L_y^2$ and $L_z^1 + L_z^2$ are conserved
- $L_z^1$ and $L_z^2$ are not separately conserved, but $L_z^1 + L_z^2$ is

### Method 1: Shortcut, list the symmetries of $V$
1. Rotating particle 1 alone about the $z$-axis leaves $x_1^2 + y_1^2$ and $z_1$ unchanged, so $V$ is unchanged: $L_z^1$ is conserved. The same holds for particle 2.
2. Shifting both particles along $z$ by the same amount leaves $z_1 - z_2$ unchanged: $p_z^1 + p_z^2$ is conserved. **Answer (b).**
3. Rotations about $x$ or $y$ mix $z$ with $x$ or $y$ and change $V$, so (c) and (a) fail; (d) wrongly denies the separate conservation.

### Sources
- [Lesson: Lagrangian and Hamiltonian mechanics](/lessons/lagrangian-hamiltonian-mechanics)
- [Noether's theorem](https://en.wikipedia.org/wiki/Noether%27s_theorem)

## A8 | mcq | Rigid bodies · angular momentum and angular velocity | d | m=1 neg=0.33 part=A
A cylindrical rigid body has principal moment $I$ about its symmetry axis and $2I$ about each perpendicular axis through the centre of mass. At some instant the angular momentum in the body's principal frame is $(l, l, l)$ with $l > 0$. What is the cosine of the angle between the angular momentum and the angular velocity?
- $\dfrac23$
- $\dfrac{5}{3\sqrt3}$
- $\dfrac{2}{\sqrt6}$
- $\dfrac{2\sqrt2}{3}$

### Method 1: Shortcut, divide each component by its moment
1. $\omega_i = L_i/I_i$: $\vec\omega = \dfrac{l}{I}\left(1, \tfrac12, \tfrac12\right)$ (symmetry axis first).
2. $\vec L\cdot\vec\omega = \dfrac{l^2}{I}(1 + \tfrac12 + \tfrac12) = \dfrac{2l^2}{I}$; $|\vec L| = \sqrt3\, l$; $|\vec\omega| = \dfrac{l}{I}\sqrt{\tfrac32}$.
3. $\cos\theta = \dfrac{2}{\sqrt3\sqrt{3/2}} = \dfrac{2}{3/\sqrt2} = \dfrac{2\sqrt2}{3} \approx 0.943$. **Answer (d).**
4. Which axis is the symmetry axis does not matter: any ordering of $(1, \tfrac12, \tfrac12)$ gives the same dot product and length.

### Check it by computer
```python
import numpy as np
L = np.array([1, 1, 1.0]); I = np.array([1, 2, 2.0])
w = L / I
print(L @ w / np.linalg.norm(L) / np.linalg.norm(w), 2*np.sqrt(2)/3)
```

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Moment of inertia: inertia tensor](https://en.wikipedia.org/wiki/Moment_of_inertia#Inertia_tensor)

## A9 | mcq | Mechanics · pulley constraints | d | m=1 neg=0.33 part=A hint="Figure in words: pulley P1 hangs from the ceiling; its string carries M1 on one side and the axle of a movable pulley P2 on the other; P2's string carries M2 on one side and is tied to the floor on the other."
A pulley P1 is fixed to the ceiling. A string over it holds block $M_1$ on one side and the axle of a second, movable pulley P2 on the other. A second string runs over P2: one end holds block $M_2$, the other end is tied to the floor. The depths of $M_1$ and $M_2$ below the ceiling are $x_1$ and $x_2$. What is the constraint between $x_1$ and $x_2$?
- $x_2 - x_1 = $ constant
- $x_2 + x_1 = $ constant
- they are not constrained
- $x_2 + 2x_1 = $ constant

### Method 1: Shortcut, one length equation per string
1. Let $y$ be the depth of P2's axle. String 1 over the fixed pulley: $x_1 + y = $ constant, so $\dot y = -\dot x_1$.
2. String 2 over P2, with the floor at fixed depth $H$: $(x_2 - y) + (H - y) = $ constant, so $\dot x_2 = 2\dot y$.
3. Combine: $\dot x_2 = -2\dot x_1$, that is $x_2 + 2x_1 = $ constant. **Answer (d).**
4. Check by intuition: if $M_1$ rises by 1 cm, P2 drops 1 cm, and since the other end of string 2 is anchored to the floor, $M_2$ drops twice as far.

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Atwood machine](https://en.wikipedia.org/wiki/Atwood_machine)

## A10 | mcq | Classical mechanics · canonical transformations | a | m=1 neg=0.33 part=A
For canonical coordinates $q$ and $p$, the new coordinate is $Q = q^2$. Which function is the momentum canonically conjugate to $Q$?
- $\dfrac{p}{2q}$
- $\dfrac{p}{q}$
- $\dfrac{p^2}{2q^2}$
- $p^2$

### Method 1: Shortcut, the Poisson bracket must be 1
1. Need $\{Q, P\} = \dfrac{\partial Q}{\partial q}\dfrac{\partial P}{\partial p} - \dfrac{\partial Q}{\partial p}\dfrac{\partial P}{\partial q} = 2q\,\dfrac{\partial P}{\partial p} = 1$.
2. So $\partial P/\partial p = 1/(2q)$, giving $P = \dfrac{p}{2q}$ (plus any function of $q$). **Answer (a).**
3. Check the others: $p/q$ gives bracket $2$; $p^2$ gives $4qp$; $p^2/(2q^2)$ gives $2p/q$. None is $1$.

### Method 2: Generating function
1. Take $F_2(q, P) = q^2 P$. Then $p = \partial F_2/\partial q = 2qP$ and $Q = \partial F_2/\partial P = q^2$.
2. So $P = p/(2q)$, the same.

### Sources
- [Lesson: Lagrangian and Hamiltonian mechanics](/lessons/lagrangian-hamiltonian-mechanics)
- [Canonical transformation](https://en.wikipedia.org/wiki/Canonical_transformation)

## A11 | mcq | Electrostatics · multipole expansion | c | m=1 neg=0.33 part=A
A solid sphere of radius $R$ carries volume charge density $\rho = \rho_0 \sin 2\theta$ (polar angle $\theta$). Far from the sphere, how does the leading term of the potential depend on the distance $r$?
- it does not depend on $r$
- $r$
- $1/r^2$
- $1/r$

### Method 1: Shortcut, the total charge is zero, the dipole moment is not
1. Total charge: $Q \propto \displaystyle\int_0^\pi \sin 2\theta \sin\theta\, d\theta = \int_0^\pi 2\sin^2\theta\cos\theta\, d\theta = 0$ ($\sin 2\theta$ is odd about the equator). No monopole term.
2. Dipole moment along $z$: $p_z \propto \displaystyle\int_0^\pi \sin 2\theta\cos\theta\sin\theta\, d\theta = \int_0^\pi 2\sin^2\theta\cos^2\theta\, d\theta = \frac{\pi}{4} \ne 0$.
3. A dipole potential falls as $1/r^2$. **Answer (c).**
4. Physically: the northern half is positive and the southern half negative, a clear dipole.

### Check it by computer
```python
from scipy.integrate import quad
import numpy as np
print(quad(lambda t: np.sin(2*t)*np.sin(t), 0, np.pi)[0])            # charge ~ 0
print(quad(lambda t: np.sin(2*t)*np.cos(t)*np.sin(t), 0, np.pi)[0])  # dipole = pi/4
```

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Multipole expansion](https://en.wikipedia.org/wiki/Multipole_expansion)

## A12 | mcq | Group theory · Klein four-group | c | m=1 neg=0.33 part=A
A group $G = \{e, a, b, c\}$ of order 4 has the table: $e$ is the identity; $a^2 = b^2 = c^2 = e$; $ab = ba = c$, $ac = ca = b$, $bc = cb = a$. Which is correct?
- $G$ is cyclic and abelian
- $G$ is non-cyclic and non-abelian
- $G$ is non-cyclic and abelian
- $G$ is cyclic and non-abelian

### Method 1: Shortcut, every element squares to the identity
1. The table is symmetric about its diagonal, so $G$ is abelian.
2. Every non-identity element has order 2, so no element has order 4 and nothing generates the whole group: $G$ is not cyclic. It is the Klein four-group $\mathbb Z_2 \times \mathbb Z_2$. **Answer (c).**
3. Option (d) is impossible for any group: every cyclic group is abelian.

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Klein four-group](https://en.wikipedia.org/wiki/Klein_four-group)

## A13 | mcq | Mathematical physics · Fourier transform and scaling | d | m=1 neg=0.33 part=A
With $g(p) = \displaystyle\int_{-\infty}^{\infty} f(x)\, e^{ipx}\, dx$ and $f(x) = 1/\sqrt{|x|}$, which form does $g(p)$ take, for some constant $\beta$?
- $\beta/|p|$
- $\beta/p^2$
- $\beta/p$
- $\beta/\sqrt{|p|}$

### Method 1: Shortcut, scaling
1. Put $x = u/|p|$: $g(p) = \displaystyle\int \frac{e^{\pm iu}}{\sqrt{|u|/|p|}}\,\frac{du}{|p|} = \frac{1}{\sqrt{|p|}}\int \frac{e^{\pm iu}}{\sqrt{|u|}}\,du$.
2. The last integral is a constant (the same for both signs, since $f$ is even). So $g \propto |p|^{-1/2}$. **Answer (d).**
3. $f$ is even, so $g$ must be even: (c) is odd and out. Powers other than $-1/2$ break the scaling.

### Method 2: The exact constant
1. $\displaystyle\int_{-\infty}^{\infty} \frac{\cos px}{\sqrt{|x|}}\, dx = 2\int_0^\infty \frac{\cos px}{\sqrt x}\, dx = \sqrt{\frac{2\pi}{|p|}}$, so $\beta = \sqrt{2\pi}$.
2. This function is its own Fourier transform up to a constant, a nice fact to remember.

### Sources
- [Lesson: Fourier series and transforms](/lessons/fourier-series-and-transforms)
- [Fourier transform: tables](https://en.wikipedia.org/wiki/Fourier_transform#Tables_of_important_Fourier_transforms)

## A14 | mcq | Modern physics · photon energy | c | m=1 neg=0.33 part=A
A light source emits photons of wavelength $600\ \text{nm}$ at a rate of one photon per second. Taking $h = 6.6 \times 10^{-34}\ \text{J s}$ and $c = 3 \times 10^{8}\ \text{m/s}$, what is its power?
- $3.3 \times 10^{-18}\ \text{W}$
- $6.0 \times 10^{-19}\ \text{W}$
- $3.3 \times 10^{-19}\ \text{W}$
- $6.0 \times 10^{-18}\ \text{W}$

### Method 1: Shortcut, power = energy per photon × rate
1. $E = \dfrac{hc}{\lambda} = \dfrac{6.6\times10^{-34}\times 3\times10^{8}}{600\times10^{-9}} = 3.3\times10^{-19}\ \text{J}$.
2. One photon per second gives $3.3\times10^{-19}\ \text{W}$. **Answer (c).**
3. Option (a) slips a power of ten; (b) and (d) carry the 6 of the wavelength instead of dividing by it.

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Photon energy](https://en.wikipedia.org/wiki/Photon_energy)

## A15 | mcq | Optics · making circular polarisation | c | m=1 neg=0.33 part=A
Which sequence of components turns unpolarised light into circularly polarised light?
- source, then a half-wave plate, then a quarter-wave plate
- source, then a quarter-wave plate, then a half-wave plate
- source, then a linear polariser, then a quarter-wave plate
- source, then a linear polariser, then a half-wave plate

### Method 1: Shortcut, first make it linear, then shift one component by a quarter wave
1. A wave plate acts on a definite polarisation; on unpolarised light its output is still unpolarised. So a linear polariser must come first: (b) and (a) fail.
2. Linear light at $45^\circ$ to the axes of a quarter-wave plate leaves with a $90^\circ$ phase difference between equal components: circular. **Answer (c).**
3. A half-wave plate only rotates linear polarisation, so (d) gives linear light.

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Waveplate](https://en.wikipedia.org/wiki/Waveplate)

## A16 | mcq | Semiconductors · Fermi level | c | m=1 neg=0.33 part=A
Where does the Fermi level of an n-type semiconductor lie?
- in the middle of the band gap
- inside the valence band
- near the bottom of the conduction band
- near the top of the valence band

### Method 1: Shortcut, more electrons pull it up
1. Donors give many electrons to the conduction band; for the occupation to be that high the Fermi level must move up towards the conduction band edge. **Answer (c).**
2. Near the valence band is p-type; mid-gap is (roughly) intrinsic; inside the valence band would be a heavily doped p-type (degenerate) case.

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [Fermi level in semiconductors](https://en.wikipedia.org/wiki/Fermi_level)

## A17 | mcq | Optics · numerical aperture of a fibre | c | m=1 neg=0.33 part=A
A step-index optical fibre has core index $n_1 = 1.474$ and cladding index $n_2 = 1.470$. A ray enters the core from air (index 1) through the flat end, at angle $\theta$ to the fibre axis. Below what limiting $\theta$ is the ray totally internally reflected inside the fibre?
- $4.222^\circ$
- $2.862^\circ$
- $6.229^\circ$
- $58.194^\circ$

### Method 1: Shortcut, acceptance angle from the numerical aperture
1. $\sin\theta_{\max} = \sqrt{n_1^2 - n_2^2} = \sqrt{1.474^2 - 1.470^2} = \sqrt{0.004 \times 2.944} = 0.10852$.
2. $\theta_{\max} = \arcsin(0.10852) = 6.229^\circ$. **Answer (c).**
3. The trap is to give an angle measured inside the core, or against the core–cladding surface, instead of the entry angle in air that the question asks for.

### Check it by computer
```python
import numpy as np
print(np.degrees(np.arcsin(np.sqrt(1.474**2 - 1.470**2))))  # 6.2299
```

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Numerical aperture](https://en.wikipedia.org/wiki/Numerical_aperture)

## A18 | mcq | Gravitation · orbital energy and angular momentum | c | m=1 neg=0.33 part=A
A $2000\ \text{kg}$ satellite is in an elliptic orbit about the Earth with semi-major axis $A$, energy $E$ and angular momentum $L$. Manoeuvres change the orbit to a circle of radius $A$. Which is true?
- $E$ changes but $L$ does not
- both $E$ and $L$ change
- $E$ does not change but $L$ does
- neither $E$ nor $L$ changes

### Method 1: Shortcut, energy depends only on the semi-major axis
1. For a Kepler orbit $E = -\dfrac{GMm}{2a}$; the ellipse and the circle both have $a = A$, so $E$ is the same.
2. $L = m\sqrt{GMa(1 - e^2)}$ depends on the eccentricity; it rises from $e > 0$ to the circle's $e = 0$. So $L$ changes. **Answer (c).**
3. Of all orbits with a given energy, the circle has the largest angular momentum.

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Specific orbital energy](https://en.wikipedia.org/wiki/Specific_orbital_energy)

## A19 | mcq | Thermodynamics · extensivity of the fundamental relation | c | m=1 neg=0.33 part=A
Which of these cannot be a valid fundamental relation $U(S, V, N)$? ($U_0$, $\alpha$, $\beta$, $A$, $B$, $C$ are constants.)
- $\dfrac{BS^2V^2}{N^3}$
- $\dfrac{AV^2}{N} \exp\!\left(\dfrac{\beta VN}{S^2}\right)$
- $U_0 \exp\!\left(\dfrac{\alpha V^2 N}{S^2}\right)$
- $\dfrac{CN^2}{\sqrt{SV}}$

### Method 1: Shortcut, $U$ must be first-order homogeneous
1. Scaling $S, V, N$ by $\lambda$ must scale $U$ by $\lambda$.
2. (c): the exponent $V^2N/S^2$ scales as $\lambda^{3-2} = \lambda$, so $U$ does not scale as $\lambda$. Invalid. **Answer (c).**
3. (b): prefactor $V^2/N \to \lambda$, exponent $VN/S^2 \to \lambda^0$, fine. (a): $\lambda^{4-3} = \lambda$, fine. (d): $\lambda^{2-1} = \lambda$, fine.

### Sources
- [Lesson: Laws of thermodynamics](/lessons/thermodynamics-laws)
- [Fundamental thermodynamic relation](https://en.wikipedia.org/wiki/Fundamental_thermodynamic_relation)

## A20 | mcq | Electronics · Zener clipper | c | m=1 neg=0.33 part=A hint="The four options are sketches of output waveforms, described in words."
An a.c. sine source $V_{\text{in}}$ feeds a series resistor $R$; across the output are two identical Zener diodes connected in series back to back (pointing in opposite directions), and in parallel with them a load $R_L = 10R$, across which $V_{\text{out}}$ is taken. The input amplitude is twice the Zener breakdown voltage. What does $V_{\text{out}}$ look like?
- an undistorted sine wave
- a constant (d.c.) level
- a sine wave flattened at the top and at the bottom, symmetric about zero
- a triangular wave

### Method 1: Shortcut, back-to-back Zeners clip both halves
1. Without the diodes the load would see $V_{\text{in}}\dfrac{R_L}{R + R_L} = \dfrac{10}{11}V_{\text{in}}$, peaking at $\dfrac{10}{11}\times 2V_Z \approx 1.8\,V_Z$.
2. In each half-cycle one diode is forward biased (about $0.7$ V) and the other breaks down at $V_Z$, so the pair limits the output to about $\pm(V_Z + 0.7\ \text{V})$, below $1.8\,V_Z$ for any practical Zener.
3. So the output follows the sine near zero and is flattened at the same level on top and bottom. **Answer (c).**
4. An undistorted sine would need the peak to stay below the clipping level; a triangle or a d.c. level would need a different circuit (an integrator or a regulator with a d.c. input).

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [Clipper (electronics)](https://en.wikipedia.org/wiki/Clipper_(electronics))

## A21 | mcq | Thermodynamics · entropy of melting | c | m=1 neg=0.33 part=A
The latent heat of fusion of ice is $80\ \text{cal/g}$. What is the entropy change when $10\ \text{g}$ of ice at $0\,^\circ\text{C}$ melts into water at the same temperature?
- $2.0\ \text{cal K}^{-1}$
- $3.42\ \text{cal K}^{-1}$
- $2.93\ \text{cal K}^{-1}$
- $4.5\ \text{cal K}^{-1}$

### Method 1: Shortcut, $\Delta S = Q/T$ at constant temperature
1. Heat absorbed: $Q = mL = 10 \times 80 = 800\ \text{cal}$.
2. $\Delta S = \dfrac{800}{273} = 2.93\ \text{cal K}^{-1}$. **Answer (c).**
3. Use the absolute temperature, 273 K: dividing by $0\,^\circ$C is meaningless. The other options do not follow from $mL/T$ with these data.

### Sources
- [Lesson: Laws of thermodynamics](/lessons/thermodynamics-laws)
- [Entropy of fusion](https://en.wikipedia.org/wiki/Entropy_of_fusion)

## A22 | mcq | Statistical mechanics · paramagnet correlations | c | m=1 neg=0.33 part=A
$N$ independent spin-$\tfrac12$ atoms have $H = -g\mu_B B\sum_i S_i^z$ with $S_i^z = \pm\tfrac12$, at temperature $T$ ($\beta = 1/k_BT$). Write $x = \beta g\mu_B B$. What is the probability that two chosen atoms have the same $S^z$?
- $\dfrac{e^{-x}}{2 + e^{-x} + e^{x}}$
- $\dfrac14$
- $\dfrac{e^{-x} + e^{x}}{2 + e^{-x} + e^{x}}$
- $\dfrac{e^{x}}{2 + e^{-x} + e^{x}}$

### Method 1: Shortcut, the two spins are independent
1. One atom: up with weight $e^{x/2}$, down with weight $e^{-x/2}$; $Z_1 = e^{x/2} + e^{-x/2}$.
2. Two atoms: $Z_1^2 = e^{x} + 2 + e^{-x}$. Both up has weight $e^{x}$, both down $e^{-x}$.
3. $P(\text{same}) = \dfrac{e^{x} + e^{-x}}{2 + e^{x} + e^{-x}}$. **Answer (c).**
4. (a) and (d) are only "both down" and "both up"; (b) is the "both up" chance at infinite temperature, not "same".

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Two-state paramagnet](https://en.wikipedia.org/wiki/Paramagnetism#Curie's_law)

## A23 | mcq | Angular momentum · counting $m$ states | a | m=1 neg=0.33 part=A
Two electrons have orbital quantum numbers $l_1 = 3$ and $l_2 = 2$. With $L_z = L_z^{(1)} + L_z^{(2)}$, how many linearly independent orbital states have total $m = 2$?
- 4
- 11
- 3
- 0

### Method 1: Shortcut, count pairs $(m_1, m_2)$
1. Need $m_1 + m_2 = 2$ with $-3 \le m_1 \le 3$ and $-2 \le m_2 \le 2$.
2. $m_2 = 2 - m_1$ lies in $[-2, 2]$ when $0 \le m_1 \le 4$; with $m_1 \le 3$ that is $m_1 = 0, 1, 2, 3$: four pairs. **Answer (a).**

### Method 2: Count by total $L$
1. $L$ runs from $|l_1 - l_2| = 1$ to $l_1 + l_2 = 5$.
2. $m = 2$ appears in $L = 2, 3, 4, 5$: four states, the same.

### Sources
- [Lesson: Angular momentum and spin](/lessons/angular-momentum-and-spin)
- [Angular momentum coupling](https://en.wikipedia.org/wiki/Angular_momentum_coupling)

## A24 | mcq | Quantum mechanics · shifted harmonic oscillator | c | m=1 neg=0.33 part=A
A particle moves in $V(x) = ax + bx^2$ (with $b > 0$ for a bound state). What is its mean position in the first excited state?
- $-\dfrac{a}{b}$
- $\dfrac{a}{b}$
- $-\dfrac{a}{2b}$
- $\dfrac{a}{2b}$

### Method 1: Shortcut, complete the square
1. $V = b\left(x + \dfrac{a}{2b}\right)^2 - \dfrac{a^2}{4b}$: a harmonic well centred at $x_0 = -\dfrac{a}{2b}$.
2. Every oscillator eigenstate has $|\psi|^2$ symmetric about the centre, so $\langle x\rangle = x_0 = -\dfrac{a}{2b}$ in any state, including the first excited one. **Answer (c).**
3. (d) has the wrong sign: the linear term $ax$ pushes the minimum towards negative $x$ when $a > 0$.

### Sources
- [Lesson: The quantum harmonic oscillator](/lessons/harmonic-oscillator-quantum)
- [Quantum harmonic oscillator](https://en.wikipedia.org/wiki/Quantum_harmonic_oscillator)

## A25 | mcq | Statistical mechanics · temperature from the density of states | a | m=1 neg=0.33 part=A note="Strictly the formula gives T = E/((N − 1)k_B); for a large system N − 1 ≈ N, which is the key's answer."
$N$ particles have density of states $g(E, N) = \dfrac{E^{N-1}}{(\hbar\omega)^N (N-1)!}$ for $E \ge 0$ (and $0$ for $E < 0$). What is the temperature at energy $E$?
- $\dfrac{E}{Nk_B}$
- $\dfrac{1}{k_B}\left(\dfrac{E}{N} + \hbar\omega\right)$
- $\dfrac{1}{k_B}\sqrt{\left(\dfrac{E}{N}\right)^2 + (\hbar\omega)^2}$
- $\dfrac{1}{k_B}\left(\dfrac{E}{N} + \dfrac12\hbar\omega\right)$

### Method 1: Shortcut, $1/T = \partial S/\partial E$
1. $S = k_B \ln g = k_B(N-1)\ln E + (\text{terms without } E)$.
2. $\dfrac{1}{T} = \dfrac{\partial S}{\partial E} = \dfrac{k_B(N-1)}{E}$, so $T = \dfrac{E}{(N-1)k_B} \approx \dfrac{E}{Nk_B}$ for large $N$. **Answer (a).**
3. This is equipartition for $N$ classical oscillators: $E = Nk_BT$. Options (d) to (c) add a zero-point-like term that is not in this $g(E)$.

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Microcanonical ensemble](https://en.wikipedia.org/wiki/Microcanonical_ensemble)

## B1 | mcq | Statistical mechanics · fermions with one hole | a | m=3 neg=1 part=B
Spinless, non-interacting fermions have $N + 1$ non-degenerate levels $0, \varepsilon, 2\varepsilon, \dots, N\varepsilon$ ($\varepsilon > 0$). Exactly $N$ of them are in equilibrium at temperature $T$. With $x = e^{-\varepsilon/k_BT}$, what is the mean occupation of the top level $N\varepsilon$?
- $\dfrac{x - x^{N+1}}{1 - x^{N+1}}$
- $\dfrac{x}{1 - x^{N}}$
- $\dfrac{x - x^{N+1}}{1 + x^{N+1}}$
- $\dfrac{x^{N}}{1 + x^{N}}$

### Method 1: Shortcut, track the single empty level
1. $N$ fermions in $N + 1$ levels leave exactly one hole. If the hole is at level $j$, the energy is $E_{\text{full}} - j\varepsilon$, with Boltzmann weight $\propto x^{-j}$.
2. Probability the hole is at the top: $P_N = \dfrac{x^{-N}}{\sum_{j=0}^{N} x^{-j}} = \dfrac{1}{\sum_{k=0}^{N} x^{k}} = \dfrac{1 - x}{1 - x^{N+1}}$.
3. Occupation of the top level $= 1 - P_N = \dfrac{x - x^{N+1}}{1 - x^{N+1}}$. **Answer (a).**

### Method 2: Limits
1. $T \to 0$ ($x \to 0$): the hole sits at the top, occupation $\to 0$. (a) gives $0$; (b) also gives $0$ but fails the next test.
2. $T \to \infty$ ($x \to 1$): every level is equally likely to be the hole, occupation $\to N/(N+1)$. (a) gives $\lim \dfrac{x - x^{N+1}}{1 - x^{N+1}} = \dfrac{N}{N+1}$; (b) blows up.

### Check it by computer
```python
x, N = 0.3, 5
w = [x**(N*(N+1)//2 - j) for j in range(N+1)]   # hole at level j
print(1 - w[N]/sum(w), (x - x**(N+1))/(1 - x**(N+1)))
```

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Fermi–Dirac statistics](https://en.wikipedia.org/wiki/Fermi%E2%80%93Dirac_statistics)

## B2 | mcq | Quantum mechanics · Rabi oscillation | d | m=3 neg=1 part=B
A two-level system has $H = \hbar\omega_0 \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ and starts in $(1, 0)^T$. At what earliest time $t > 0$ does a measurement of $\sigma_z = \operatorname{diag}(1, -1)$ give $-1$ with certainty?
- $\dfrac{\pi}{\omega_0}$
- $\dfrac{2\pi}{\omega_0}$
- never
- $\dfrac{\pi}{2\omega_0}$

### Method 1: Shortcut, $e^{-i\omega_0 t\sigma_x}$
1. $U(t) = e^{-i\omega_0 t\,\sigma_x} = \cos(\omega_0 t)\, I - i\sin(\omega_0 t)\,\sigma_x$.
2. $U(t)(1,0)^T = (\cos\omega_0 t,\ -i\sin\omega_0 t)^T$, so $P(-1) = \sin^2(\omega_0 t)$.
3. It first reaches 1 at $\omega_0 t = \pi/2$: $t = \dfrac{\pi}{2\omega_0}$. **Answer (d).**
4. $\pi/\omega_0$ brings the state back up; the trap is using $2\omega_0$ (the energy splitting over $\hbar$) as if it were $\omega_0$.

### Check it by computer
```python
import numpy as np, scipy.linalg as la
H = np.array([[0, 1], [1, 0]])
print(abs(la.expm(-1j*H*np.pi/2) @ [1, 0])**2)   # [0, 1]
```

### Sources
- [Lesson: Angular momentum and spin](/lessons/angular-momentum-and-spin)
- [Rabi cycle](https://en.wikipedia.org/wiki/Rabi_cycle)

## B3 | mcq | Linear algebra · eigenvalues via a commuting symmetry | a | m=3 neg=1 part=B
The singular matrix $A = \begin{pmatrix} 2 & 3 & 3 \\ 3 & 6 & 3 \\ 3 & 3 & 6 \end{pmatrix}$ commutes with $B = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$. What are the eigenvalues of $A$?
- $0, 3, 11$
- $0, 3, 13$
- $0, 2, 5$
- $0, 0, 12$

### Method 1: Shortcut, trace and singularity
1. Singular means one eigenvalue is 0; the trace is $2 + 6 + 6 = 14$, so the other two add to 14. Only (a) fits ($3 + 11$). **Answer (a).**

### Method 2: Use the swap symmetry
1. $B$ swaps the 2nd and 3rd coordinates; split into the odd vector $(0, 1, -1)$ and the even space spanned by $(1, 0, 0)$ and $(0, 1, 1)$.
2. $A(0,1,-1)^T = (0, 3, -3)^T$: eigenvalue 3.
3. On the even space $A$ acts as $\begin{pmatrix} 2 & 6 \\ 3 & 9 \end{pmatrix}$ (in the basis $(1,0,0)$, $(0,1,1)$), with trace 11 and determinant 0: eigenvalues 0 and 11.

### Check it by computer
```python
import numpy as np
print(np.round(np.linalg.eigvalsh([[2, 3, 3], [3, 6, 3], [3, 3, 6]]), 6))  # [0, 3, 11]
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Eigenvalues and eigenvectors](https://en.wikipedia.org/wiki/Eigenvalues_and_eigenvectors)

## B4 | mcq | Special functions · Chebyshev polynomials | a | m=3 neg=1 part=B
Polynomials $C_n(x)$ of degree $n$ on $[-1, 1]$ satisfy $(1 - x^2)C_n'' - xC_n' + n^2 C_n = 0$ and are orthogonal: $\displaystyle\int_{-1}^{1} \sigma(x)\, C_n C_m\, dx = 0$ for $n \ne m$. What is $\sigma(x)$?
- $(1 - x^2)^{-1/2}$
- $1 - x^2$
- $1$
- $e^{-x^2}$

### Method 1: Shortcut, put it in Sturm–Liouville form
1. Multiply the equation by $\sigma$ so that the first two terms become $\dfrac{d}{dx}\left[p\, C_n'\right]$: need $p = \sigma(1 - x^2)$ and $p' = -x\sigma$.
2. Try $\sigma = (1 - x^2)^{-1/2}$: $p = (1 - x^2)^{1/2}$, $p' = -x(1 - x^2)^{-1/2} = -x\sigma$. It works.
3. The equation is Chebyshev's, and the weight of a Sturm–Liouville problem is the orthogonality weight. **Answer (a).**
4. Weight 1 belongs to Legendre's equation, $e^{-x^2}$ to Hermite's (on the whole line).

### Check it by computer
```python
import numpy as np
from scipy.integrate import quad
T = np.polynomial.chebyshev.Chebyshev
f = lambda x: T.basis(2)(x)*T.basis(4)(x)/np.sqrt(1 - x*x)
print(round(quad(f, -1, 1)[0], 10))   # 0.0
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Chebyshev polynomials](https://en.wikipedia.org/wiki/Chebyshev_polynomials)

## B5 | mcq | Central forces · circular orbits in a logarithmic potential | c | m=3 neg=1 part=B
A particle of mass $m$ and angular momentum $\ell \ne 0$ moves in $V(r) = k\ln r$, $k > 0$. At what radius $R$ is there a circular orbit, and is it stable?
- $R = \dfrac{\ell}{\sqrt{2km}}$, stable
- $R = \dfrac{\ell}{\sqrt{km}}$, unstable
- $R = \dfrac{\ell}{\sqrt{km}}$, stable
- $R = \dfrac{\ell}{\sqrt{2km}}$, unstable

### Method 1: Shortcut, minimum of the effective potential
1. $V_{\text{eff}} = \dfrac{\ell^2}{2mr^2} + k\ln r$; $V_{\text{eff}}' = -\dfrac{\ell^2}{mr^3} + \dfrac{k}{r} = 0 \Rightarrow R^2 = \dfrac{\ell^2}{mk}$.
2. $V_{\text{eff}}'' = \dfrac{3\ell^2}{mR^4} - \dfrac{k}{R^2} = \dfrac{3k}{R^2} - \dfrac{k}{R^2} = \dfrac{2k}{R^2} > 0$: a minimum, so stable. **Answer (c).**
3. The $\sqrt{2}$ options come from forgetting that $\ell^2/(2mr^2)$ differentiates to $-\ell^2/(mr^3)$.

### Sources
- [Lesson: Lagrangian and Hamiltonian mechanics](/lessons/lagrangian-hamiltonian-mechanics)
- [Effective potential](https://en.wikipedia.org/wiki/Effective_potential)

## B6 | mcq | Quantum mechanics · dimensional analysis | b | m=3 neg=1 part=B note="Strictly, a pure 3D delta well needs regularisation to have a bound state; the question only asks which expression has the right form, and dimensional analysis settles that."
A particle of mass $m$ is in the three-dimensional well $V(\vec r) = -\alpha\,\delta^3(\vec r)$, $\alpha > 0$. Which could be a bound-state energy, for some dimensionless $\beta > 0$?
- $\beta\dfrac{\hbar^6}{\alpha^2 m^3}$
- $-\beta\dfrac{\hbar^6}{\alpha^2 m^3}$
- $\beta\dfrac{\alpha^2 m}{\hbar^2}$
- $-\beta\dfrac{\alpha^2 m}{\hbar^2}$

### Method 1: Shortcut, build an energy from $\hbar$, $m$, $\alpha$
1. $\delta^3$ has units of $1/\text{length}^3$, so $\alpha$ has units energy × length$^3$.
2. $\hbar^2/m$ has units energy × length$^2$. Then length $= \alpha m/\hbar^2$ and energy $= \dfrac{\hbar^2}{m\,(\alpha m/\hbar^2)^2} = \dfrac{\hbar^6}{\alpha^2 m^3}$.
3. A bound state lies below zero. **Answer (b).**
4. $\alpha^2 m/\hbar^2$ is the energy scale of the one-dimensional delta well, where $\alpha$ has units energy × length; here it has the wrong units.

### Sources
- [Lesson: Particle in a box](/lessons/particle-in-a-box)
- [Delta potential](https://en.wikipedia.org/wiki/Delta_potential)

## B7 | mcq | Quantum mechanics · delta barrier in front of a wall | c | m=3 neg=1 part=B
A particle of energy $E > 0$ comes in from the right ($x > 0$) on $V(x) = \alpha\delta(x)$ for $x > -a$ and $V = \infty$ for $x \le -a$ ($\alpha, a > 0$). Let $\kappa^2 = 2mE/\hbar^2$, $\xi = \kappa a$, $\beta = \hbar^2/(2m\alpha a)$, and use $\psi'(0^+) - \psi'(0^-) = \psi(0)/(\beta a)$. For some energy the wave is reflected with no phase shift. Which equation fixes that energy?
- $\tanh\xi = \beta\xi$
- $\tanh\xi = -\beta\xi$
- $\tan\xi = -\beta\xi$
- $\tan\xi = \beta\xi$

### Method 1: Shortcut, no phase shift means $\psi'(0^+) = 0$
1. For $x > 0$: $\psi = e^{-i\kappa x} + r e^{i\kappa x}$; no phase shift means $r = 1$, so $\psi = 2\cos\kappa x$ and $\psi'(0^+) = 0$, $\psi(0) = 2$.
2. Between the wall and the delta: $\psi = A\sin\kappa(x + a)$, which vanishes at the wall. Continuity: $A\sin\xi = 2$; slope $\psi'(0^-) = A\kappa\cos\xi$.
3. Jump condition: $0 - A\kappa\cos\xi = \dfrac{A\sin\xi}{\beta a}$, so $\tan\xi = -\beta\kappa a = -\beta\xi$. **Answer (c).**
4. $E > 0$ gives oscillating, not hyperbolic, functions, so the tanh options are out; the sign comes from the repulsive delta.

### Sources
- [Lesson: Particle in a box](/lessons/particle-in-a-box)
- [Delta potential: transmission and reflection](https://en.wikipedia.org/wiki/Delta_potential)

## B8 | mcq | Kinetic theory · moments of the Maxwell distribution | a | m=3 neg=1 part=B note="Option (a) is printed garbled in the copies we could read; the key marks it, and it is meant to be the square root of (√15 k_BT/m), the value derived here."
Molecules of an ideal gas at $\beta = 1/k_BT$ have speed distribution $P(v) = Cv^2 e^{-\beta m v^2/2}$, with $C$ a normalising constant. What is $\langle v^4\rangle^{1/4}$?
- $\sqrt{\sqrt{15}\,k_BT/m}$
- $\sqrt{11k_BT/(\pi m)}$
- $\sqrt{3k_BT/m}$
- $\sqrt{4k_BT/m}$

### Method 1: Shortcut, Gaussian moments
1. Each velocity component is Gaussian with variance $\sigma^2 = k_BT/m$, and $v^4 = (v_x^2 + v_y^2 + v_z^2)^2$.
2. $\langle v_x^4\rangle = 3\sigma^4$ and $\langle v_x^2 v_y^2\rangle = \sigma^4$, so $\langle v^4\rangle = 3\cdot 3\sigma^4 + 6\sigma^4 = 15\sigma^4$.
3. $\langle v^4\rangle^{1/4} = 15^{1/4}\sigma = \sqrt{\sqrt{15}\,k_BT/m} \approx 1.97\sqrt{k_BT/m}$. **Answer (a).**
4. $\sqrt{3k_BT/m}$ is $\langle v^2\rangle^{1/2}$ (the rms speed), a different average; $\sqrt{4k_BT/m}$ and $\sqrt{11k_BT/(\pi m)}$ do not come from this distribution's moments.

### Check it by computer
```python
import sympy as sp
v, b, m = sp.symbols('v beta m', positive=True)
P = v**2*sp.exp(-b*m*v**2/2)
print(sp.simplify(sp.integrate(v**4*P, (v, 0, sp.oo))/sp.integrate(P, (v, 0, sp.oo))))  # 15/(beta^2 m^2)
```

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Maxwell–Boltzmann distribution](https://en.wikipedia.org/wiki/Maxwell%E2%80%93Boltzmann_distribution)

## B9 | mcq | Oscillations · time spent in a region | d | m=3 neg=1 part=B
A classical particle in simple harmonic motion moves between $x = -a$ and $x = a$. A snapshot is taken at a random time. What is the probability of finding it in $(a/2, a)$?
- $\dfrac16$
- $\dfrac25$
- $\dfrac14$
- $\dfrac13$

### Method 1: Shortcut, the phase is uniform
1. Write $x = a\sin\phi$ with $\phi$ uniform over $[0, 2\pi)$.
2. $x > a/2$ when $\phi \in (\pi/6, 5\pi/6)$, an interval of $2\pi/3$.
3. Probability $= \dfrac{2\pi/3}{2\pi} = \dfrac13$. **Answer (d).**
4. The particle is slow near the turning point, so the outer half of the range gets more than a quarter of the time; $\tfrac14$ is the trap of assuming uniform position.

### Method 2: Probability density
1. $p(x) = \dfrac{1}{\pi\sqrt{a^2 - x^2}}$; $\displaystyle\int_{a/2}^{a} p\,dx = \frac{1}{\pi}\left[\arcsin\frac{x}{a}\right]_{1/2}^{1} = \frac{1}{\pi}\left(\frac{\pi}{2} - \frac{\pi}{6}\right) = \frac13$.

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Simple harmonic motion](https://en.wikipedia.org/wiki/Simple_harmonic_motion)

## B10 | mcq | Thermodynamics · entropy in two processes | d | m=3 neg=1 part=B
An ideal gas with $\gamma = c_p/c_v = 3/2$ expands reversibly and isothermally to twice its volume. It is then heated reversibly at constant volume until the entropy change of this second step equals that of the first. What is the ratio of the final to the initial temperature?
- $3$
- $2$
- $\dfrac32$
- $\sqrt2$

### Method 1: Shortcut, equate the two entropy changes
1. Isothermal step: $\Delta S_1 = nR\ln 2$, at fixed temperature $T_i$.
2. $\gamma = 3/2$ gives $c_v = \dfrac{R}{\gamma - 1} = 2R$. Isochoric step: $\Delta S_2 = n\cdot 2R\ln\dfrac{T_f}{T_i}$.
3. $2\ln(T_f/T_i) = \ln 2$, so $T_f/T_i = \sqrt2$. **Answer (d).**
4. Answer (b) comes from forgetting $c_v = 2R$ and using $c_v = R$.

### Sources
- [Lesson: Laws of thermodynamics](/lessons/thermodynamics-laws)
- [Entropy of an ideal gas](https://en.wikipedia.org/wiki/Ideal_gas#Entropy)

## B11 | mcq | Special relativity · relative velocity and length contraction | d | m=3 neg=1 part=B
Two trains, each of proper length $L_0$, approach each other, each with speed $v$ in the ground frame. What length does an observer on one train measure for the other train?
- $L_0\sqrt{1 - \dfrac{v^2}{c^2}}$
- $L_0\sqrt{\dfrac{c^2 - v^2}{c^2 + v^2}}$
- $L_0\sqrt{1 - \dfrac{v^2}{4c^2}}$
- $L_0\dfrac{c^2 - v^2}{c^2 + v^2}$

### Method 1: Shortcut, add the velocities relativistically
1. Relative speed: $u = \dfrac{2v}{1 + v^2/c^2}$.
2. $1 - \dfrac{u^2}{c^2} = \dfrac{(1 + v^2/c^2)^2 - 4v^2/c^2}{(1 + v^2/c^2)^2} = \left(\dfrac{1 - v^2/c^2}{1 + v^2/c^2}\right)^2$.
3. $L = L_0\sqrt{1 - u^2/c^2} = L_0\dfrac{c^2 - v^2}{c^2 + v^2}$. **Answer (d).**
4. (a) is the length seen from the ground; (b) forgets that the square root of a perfect square removes the root.

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Velocity-addition formula](https://en.wikipedia.org/wiki/Velocity-addition_formula)

## B12 | mcq | Electrostatics · superposition with a cavity | b | m=3 neg=1 part=B note="The final key accepts both (b) and (d) because of a possible alternate reading: if only points inside the remaining charge (r ≤ R) are considered, the field is largest at r = R."
An infinitely long cylinder of radius $R$ has uniform volume charge density $\rho$. A sphere of radius $R$, centred on the axis, is cut out of it (so the sphere touches the cylinder's surface). In the plane through the sphere's centre perpendicular to the axis, at what distance $r$ from the axis is the electric field largest?
- $r = \dfrac23 R$
- $r = \dfrac43 R$
- $r = \dfrac32 R$
- $r = R$

### Method 1: Shortcut, cylinder minus sphere
1. Treat the hole as a full cylinder plus a sphere of charge $-\rho$. In the central plane both fields are radial.
2. For $r \le R$: $E = \dfrac{\rho r}{2\varepsilon_0} - \dfrac{\rho r}{3\varepsilon_0} = \dfrac{\rho r}{6\varepsilon_0}$, rising to $\dfrac{\rho R}{6\varepsilon_0}$ at $r = R$.
3. For $r \ge R$: $E = \dfrac{\rho R^2}{2\varepsilon_0 r} - \dfrac{\rho R^3}{3\varepsilon_0 r^2}$. Setting $dE/dr = 0$: $-\dfrac{R^2}{2r^2} + \dfrac{2R^3}{3r^3} = 0$, so $r = \dfrac43 R$.
4. There $E = \dfrac{\rho R}{\varepsilon_0}\left(\dfrac38 - \dfrac{3}{16}\right) = \dfrac{3\rho R}{16\varepsilon_0} > \dfrac{\rho R}{6\varepsilon_0}$. The maximum is outside the cylinder, at $\tfrac43 R$. **Answer (b).**

### Check it by computer
```python
import numpy as np
R = 1.0
E = lambda r: r/6 if r <= R else R**2/(2*r) - R**3/(3*r**2)
rs = np.linspace(0.01, 4, 40001)
print(rs[np.argmax([E(r) for r in rs])])   # about 1.3333
```

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Gauss's law](https://en.wikipedia.org/wiki/Gauss%27s_law)

## B14 | mcq | Complex analysis · a standard integral | d | m=3 neg=1 part=B
Evaluate $\displaystyle\int_0^\infty \frac{dx}{1 + x^3}$.
- $\dfrac{2\pi}{\sqrt3}$
- $\dfrac{\pi}{3\sqrt3}$
- $\dfrac{\pi}{3}$
- $\dfrac{2\pi}{3\sqrt3}$

### Method 1: Shortcut, the formula $\int_0^\infty \frac{dx}{1 + x^n} = \frac{\pi/n}{\sin(\pi/n)}$
1. With $n = 3$: $\dfrac{\pi/3}{\sin(\pi/3)} = \dfrac{\pi/3}{\sqrt3/2} = \dfrac{2\pi}{3\sqrt3} \approx 1.209$. **Answer (d).**

### Method 2: Contour round a wedge
1. Integrate $1/(1 + z^3)$ round the sector $0 \le \arg z \le 2\pi/3$. On the slanted edge $z = re^{2\pi i/3}$ and $z^3 = r^3$, so that edge gives $-e^{2\pi i/3}I$.
2. The only pole inside is $z_0 = e^{i\pi/3}$, residue $\dfrac{1}{3z_0^2}$. So $I(1 - e^{2\pi i/3}) = \dfrac{2\pi i}{3}e^{-2\pi i/3}$.
3. Simplifying gives $I = \dfrac{\pi}{3\sin(\pi/3)} = \dfrac{2\pi}{3\sqrt3}$, the same.

### Check it by computer
```python
from scipy.integrate import quad
import numpy as np
print(quad(lambda x: 1/(1 + x**3), 0, np.inf)[0], 2*np.pi/(3*np.sqrt(3)))
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Residue theorem](https://en.wikipedia.org/wiki/Residue_theorem)

## B15 | mcq | Electronics · inverting amplifier | a | m=3 neg=1 part=B hint="Circuit in words: an op-amp with its non-inverting input grounded; the input goes through 10 kΩ to the inverting input, with 25 kΩ from the output back to the inverting input."
In an inverting amplifier, the input $V_i = 0.5\ \text{V}$ is fed through a $10\ \text{k}\Omega$ resistor to the inverting input of an ideal op-amp, a $25\ \text{k}\Omega$ resistor connects the output to the inverting input, and the non-inverting input is grounded. Find the output $V_o$ and the current $I$ in the $10\ \text{k}\Omega$ resistor.
- $V_o = -1.25\ \text{V}$, $I = 50\ \mu\text{A}$
- $V_o = -1.25\ \text{V}$, $I = 20\ \mu\text{A}$
- $V_o = -0.4\ \text{V}$, $I = 50\ \mu\text{A}$
- $V_o = -0.4\ \text{V}$, $I = 20\ \mu\text{A}$

### Method 1: Shortcut, virtual ground
1. The inverting input sits at 0 V (virtual ground), so $I = \dfrac{0.5}{10\ \text{k}\Omega} = 50\ \mu\text{A}$.
2. The same current flows through $25\ \text{k}\Omega$ to the output: $V_o = -IR_f = -50\ \mu\text{A}\times 25\ \text{k}\Omega = -1.25\ \text{V}$. **Answer (a).**
3. $-0.4$ V comes from swapping the resistors (gain $10/25$); $20\ \mu\text{A}$ comes from dividing by $25\ \text{k}\Omega$.

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [Operational amplifier applications](https://en.wikipedia.org/wiki/Operational_amplifier_applications#Inverting_amplifier)

## C1 | num | Statistical mechanics · two bosons in three levels | 36 | m=3 part=C note="The final key accepts 36 or 15. 15 is what one gets per particle if the two particles are treated as distinguishable (average −15ε/35 each); for identical bosons the answer is 36."
Two non-interacting identical bosons share three non-degenerate single-particle states of energy $-\varepsilon$, $0$ and $\varepsilon$, at a temperature with $e^{-\varepsilon/k_BT} = \tfrac12$. The mean energy of the system is $\langle E\rangle = -\dfrac{n}{35}\varepsilon$. Find the integer $n$.

### Method 1: Shortcut, list the six two-boson states
1. Identical bosons: each unordered pair of levels is one state. Energies (in units of $\varepsilon$): $(-,-) = -2$, $(-,0) = -1$, $(-,+) = 0$, $(0,0) = 0$, $(0,+) = 1$, $(+,+) = 2$.
2. Weights $2^{-E/\varepsilon}$: $4, 2, 1, 1, \tfrac12, \tfrac14$; their sum is $Z = \tfrac{35}{4}$.
3. $\sum E\,w = (-8 - 2 + 0 + 0 + \tfrac12 + \tfrac12)\varepsilon = -9\varepsilon$, so $\langle E\rangle = -\dfrac{9}{35/4}\varepsilon = -\dfrac{36}{35}\varepsilon$. **Answer 36.**

### Check it by computer
```python
x, lv = 0.5, [-1, 0, 1]
states = [(a, b) for a in lv for b in lv if a <= b]      # bosons: unordered pairs
w = [x**(a + b) for a, b in states]
print(35*sum((a + b)*wi for (a, b), wi in zip(states, w))/sum(w))   # -36.0
```

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Bose–Einstein statistics](https://en.wikipedia.org/wiki/Bose%E2%80%93Einstein_statistics)

## C2 | num | Electromagnetism · displacement current | 2 | m=3 part=C
A thin wire runs along the $z$-axis from $-\infty$ to $0$ and carries a steady current $I$ in the $+z$ direction. It is neutral everywhere except at $z = 0$, where the arriving charge piles up as a growing point charge. Find $\left|\dfrac{4}{\mu_0 I}\oint \vec B\cdot d\vec l\right|$ round the circle $x^2 + y^2 = 1$ in the plane $z = 0$.

### Method 1: Shortcut, use a hemisphere with no current through it
1. Ampère–Maxwell: $\oint \vec B\cdot d\vec l = \mu_0 I_{\text{through}} + \mu_0\varepsilon_0 \dfrac{d\Phi_E}{dt}$ for any surface bounded by the loop.
2. Take the upper hemisphere: no wire passes through it. The point charge $q(t)$ at its centre sends half its flux through it: $\Phi_E = \dfrac{q}{2\varepsilon_0}$, and $\dfrac{dq}{dt} = I$.
3. $\oint \vec B\cdot d\vec l = \mu_0\varepsilon_0 \cdot \dfrac{I}{2\varepsilon_0} = \dfrac{\mu_0 I}{2}$, so $\dfrac{4}{\mu_0 I}\cdot\dfrac{\mu_0 I}{2} = 2$. **Answer 2.**

### Method 2: Biot–Savart for the half-line
1. At the end plane of a semi-infinite wire, at distance $s$, $B = \dfrac{\mu_0 I}{4\pi s}$ (half the infinite-wire value).
2. Round a circle of radius 1: $\oint B\,dl = \dfrac{\mu_0 I}{4\pi}\cdot 2\pi = \dfrac{\mu_0 I}{2}$, the same.

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Displacement current](https://en.wikipedia.org/wiki/Displacement_current)

## C3 | num | Linear algebra · angle of a rotation matrix | 4 | m=3 part=C
$R = \dfrac13\begin{pmatrix} 2 & -1 & 2 \\ 2 & 2 & -1 \\ -1 & 2 & 2 \end{pmatrix}$ is a rotation by angle $\phi$. Find $\sec^2\phi$.

### Method 1: Shortcut, the trace is $1 + 2\cos\phi$
1. $\operatorname{tr} R = \dfrac{2 + 2 + 2}{3} = 2 = 1 + 2\cos\phi$, so $\cos\phi = \tfrac12$.
2. $\sec^2\phi = 4$. **Answer 4.**

### Check it by computer
```python
import numpy as np
R = np.array([[2, -1, 2], [2, 2, -1], [-1, 2, 2]])/3
print(np.allclose(R @ R.T, np.eye(3)), round(np.linalg.det(R), 6), 1/((np.trace(R) - 1)/2)**2)
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Rotation matrix: determining the angle](https://en.wikipedia.org/wiki/Rotation_matrix#Determining_the_angle)

## C4 | num | Quantum mechanics · ladder operators | 12 | m=3 part=C
A harmonic oscillator (mass $m$, frequency $\omega$) is in $|\psi\rangle = \dfrac{1}{\sqrt2}\left(|287\rangle + |288\rangle\right)$. With $L_0 = \sqrt{\hbar/m\omega}$ and $\hat x = \dfrac{L_0}{\sqrt2}(a + a^\dagger)$, find $\langle\hat x\rangle/L_0$.

### Method 1: Shortcut, only the cross terms survive
1. $\langle 288|a^\dagger|287\rangle = \sqrt{288}$ and $\langle 287|a|288\rangle = \sqrt{288}$; diagonal terms vanish.
2. $\langle a + a^\dagger\rangle = \tfrac12\left(\sqrt{288} + \sqrt{288}\right) = \sqrt{288} = 12\sqrt2$.
3. $\langle\hat x\rangle = \dfrac{L_0}{\sqrt2}\cdot 12\sqrt2 = 12L_0$. **Answer 12.**

### Sources
- [Lesson: The quantum harmonic oscillator](/lessons/harmonic-oscillator-quantum)
- [Ladder operators](https://en.wikipedia.org/wiki/Creation_and_annihilation_operators)

## C5 | num | Quantum mechanics · symmetry and mean position | 2 | m=3 part=C
A particle in an infinite well with walls at $x = 0$ and $x = 1$ has $\psi(x) = N\left[x\ln x + (1 - x)\ln(1 - x)\right]$ inside. Position measurements on many identical copies average $1/n$ for an integer $n$. Find $n$.

### Method 1: Shortcut, $\psi$ is symmetric about the centre
1. Replacing $x$ by $1 - x$ swaps the two terms, so $\psi(1 - x) = \psi(x)$ and $|\psi|^2$ is symmetric about $x = \tfrac12$.
2. Hence $\langle x\rangle = \tfrac12$ and $n = 2$. **Answer 2.**

### Check it by computer
```python
import numpy as np
from scipy.integrate import quad
f = lambda t: t*np.log(t) + (1 - t)*np.log(1 - t)
print(quad(lambda t: t*f(t)**2, 0, 1)[0]/quad(lambda t: f(t)**2, 0, 1)[0])   # 0.5
```

### Sources
- [Lesson: Particle in a box](/lessons/particle-in-a-box)
- [Expectation value (quantum mechanics)](https://en.wikipedia.org/wiki/Expectation_value_(quantum_mechanics))

## C6 | num | Gravitation · small oscillations | 4 | m=3 part=C
A point mass $m$ moves along the $x$-axis, attracted by two fixed masses $M$ at $(0, a)$ and $(0, -a)$. Give the period of small oscillations about the origin in units of $\pi\sqrt{a^3/(8GM)}$.

### Method 1: Shortcut, linearise the restoring force
1. Each mass pulls with $\dfrac{GMm}{x^2 + a^2}$; the $x$-components add to $F = -\dfrac{2GMm\,x}{(x^2 + a^2)^{3/2}} \approx -\dfrac{2GMm}{a^3}x$.
2. $\omega^2 = \dfrac{2GM}{a^3}$, so $T = 2\pi\sqrt{\dfrac{a^3}{2GM}} = 2\pi\cdot 2\sqrt{\dfrac{a^3}{8GM}} = 4\pi\sqrt{\dfrac{a^3}{8GM}}$. **Answer 4.**

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Small oscillations (harmonic approximation)](https://en.wikipedia.org/wiki/Harmonic_oscillator)

## C7 | num | Atomic physics · hydrogen ground state | 4 | m=3 part=C
The hydrogen ground state is $\psi_{100} \propto e^{-r/a_0}$. With $\langle r\rangle$ the mean and $r_{mp}$ the most probable value of $r$, compute $\dfrac83\cdot\dfrac{\langle r\rangle}{r_{mp}}$.

### Method 1: Shortcut, two standard results
1. Radial probability $P(r) \propto r^2 e^{-2r/a_0}$; it peaks where $2r - 2r^2/a_0 = 0$: $r_{mp} = a_0$.
2. $\langle r\rangle = \dfrac{\int r^3 e^{-2r/a_0}dr}{\int r^2 e^{-2r/a_0}dr} = \dfrac{3!/(2/a_0)^4}{2!/(2/a_0)^3} = \dfrac32 a_0$.
3. $\dfrac83\cdot\dfrac32 = 4$. **Answer 4.**

### Sources
- [Lesson: The hydrogen atom](/lessons/hydrogen-atom)
- [Hydrogen atom](https://en.wikipedia.org/wiki/Hydrogen_atom)

## C8 | num | Electromagnetism · flux of a curl | 0 | m=3 part=C hint="Figure in words: a unit cube in the first octant with a corner at the origin; the shaded face is the bottom face, lying in the xy-plane."
The vector potential is $\vec A = 6\,\hat i + yz^2\,\hat j + (3y + z)\,\hat k$. For the unit cube $0 \le x, y, z \le 1$, find the outward magnetic flux through the five faces other than the bottom face (the one in the $xy$-plane).

### Method 1: Shortcut, the closed-surface flux of $\vec B$ is zero
1. $\nabla\cdot\vec B = 0$, so the flux out of all six faces is 0, and the five faces carry minus the flux out of the bottom face.
2. $\vec B = \nabla\times\vec A = \left(\partial_y A_z - \partial_z A_y,\ \partial_z A_x - \partial_x A_z,\ \partial_x A_y - \partial_y A_x\right) = (3 - 2yz,\ 0,\ 0)$.
3. On the bottom face the normal is $-\hat k$ and $B_z = 0$, so its flux is 0. The five faces carry $0$ too. **Answer 0.**

### Method 2: Face by face
1. Only the faces $x = 1$ and $x = 0$ see $B_x$: $\displaystyle\int_0^1\!\!\int_0^1 (3 - 2yz)\,dy\,dz = 3 - \tfrac12 = \tfrac52$ out of $x = 1$ and $\tfrac52$ into $x = 0$.
2. They cancel, and every other face has zero normal component.

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Magnetic vector potential](https://en.wikipedia.org/wiki/Magnetic_vector_potential)

## C9 | num | Semiconductors · intrinsic conductivity | 24 | m=3 part=C
An intrinsic semiconductor at 300 K has electron density $n_e = 2.5\times10^{20}\ \text{m}^{-3}$, electron mobility $0.4\ \text{m}^2\text{V}^{-1}\text{s}^{-1}$ and hole mobility $0.2\ \text{m}^2\text{V}^{-1}\text{s}^{-1}$. With $e = 1.6\times10^{-19}$ C, find the conductivity in mho/m.

### Method 1: Shortcut, intrinsic means $n = p$
1. $\sigma = n_i e(\mu_e + \mu_h) = 2.5\times10^{20}\times 1.6\times10^{-19}\times 0.6$.
2. $= 40\times 0.6 = 24\ \text{mho/m}$. **Answer 24.**
3. The trap is counting electrons only, which gives 16.

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [Electrical mobility](https://en.wikipedia.org/wiki/Electron_mobility)

## C10 | num | Optics · two-lens system | 25 | m=3 part=C
An object 10 mm tall stands 150 mm to the left of a thin lens of focal length $+50$ mm. A thin lens of focal length $-100$ mm is placed to the right of the first. The final real image is 100 mm to the right of the second lens. Find the separation of the lenses in mm.

### Method 1: Shortcut, work from both ends
1. First lens: $\dfrac1v = \dfrac1{50} - \dfrac1{150} = \dfrac{2}{150}$, so its image is 75 mm to its right.
2. Second lens, working backwards from $v_2 = +100$ mm: $\dfrac{1}{u_2} = \dfrac{1}{v_2} - \dfrac{1}{f_2} = \dfrac{1}{100} + \dfrac{1}{100}$, so $u_2 = +50$ mm: its object is 50 mm to its right (a virtual object).
3. The first image is that object: $75 = d + 50$, so $d = 25$ mm. **Answer 25.**

### Check it by computer
```python
v1 = 1/(1/50 - 1/150)          # 75 mm
u2 = 1/(1/100 + 1/100)          # 50 mm beyond lens 2
print(v1 - u2)                  # 25
```

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Thin lens](https://en.wikipedia.org/wiki/Lens#Thin_lens_equation)
