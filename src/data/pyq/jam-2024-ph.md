---
id: jam-2024-ph
exam: iit-jam
year: 2024
subject: Physics
title: IIT JAM 2024, Physics (PH)
paper: https://jam.iitkgp.ac.in/docs/2024_PH_QP_AK.pdf
source: official
status: verified
key: Every answer was checked against the master answer key for PH printed at the end of the official JAM 2024 question paper (organising institute IIT Madras), as hosted on the JAM archive at https://jam.iitkgp.ac.in/docs/2024_PH_QP_AK.pdf. The key gave marks to all for two questions; those two carry a note with our own worked answer, and any question where our reasoning differs from the key carries a note too.
marking: 60 questions, 100 marks, 3 hours. Section A has 30 single-answer MCQs (Q1 to Q10 carry 1 mark, minus 1/3 for a wrong answer; Q11 to Q30 carry 2 marks, minus 2/3). Section B has 10 multiple-select questions (Q31 to Q40, 2 marks, all correct options needed, no negative or partial marks). Section C has 20 numerical answers (Q41 to Q50 carry 1 mark, Q51 to Q60 carry 2 marks, no negative marks).
notes: Questions are restated in our own words with the exact data; circuits, graphs and other figures are described in words. Open the official paper (also at https://jam2025.iitd.ac.in/jam2025/oldqp/PH2024.pdf) for the exact wording and figures. Where a question gives no constant, standard values are used.
---

## Q1 | mcq | Solid state physics · crystal structures | c | m=1 neg=0.33 part=A
How many ions in total (Na$^+$ and Cl$^-$ together) belong to one conventional cubic unit cell of rock salt, NaCl?
- 2
- 4
- 8
- 16

### Method 1: Shortcut, NaCl is two interpenetrating FCC lattices
1. Rock salt is an FCC lattice of Cl$^-$ with an identical FCC lattice of Na$^+$ shifted by half a cube edge.
2. A conventional FCC cell holds 4 lattice points: $8\times\tfrac18 + 6\times\tfrac12 = 4$.
3. So the cell holds 4 Cl$^-$ and 4 Na$^+$ (check for Na$^+$: 12 edge centres $\times\tfrac14$ plus 1 body centre $= 4$), 8 ions in all. **Answer (c).**
4. (b) counts only one kind of ion (4 formula units); (a) is the primitive cell's count; (d) double-counts shared corners and faces.

### Sources
- [Sodium chloride: crystal structure](https://en.wikipedia.org/wiki/Sodium_chloride)
- [Cubic crystal system](https://en.wikipedia.org/wiki/Cubic_crystal_system)

## Q2 | mcq | Electronics · binary numbers | c | m=1 neg=0.33 part=A
Add the three binary numbers $10110.10$, $11010.01$ and $10101.11$. What is the sum in decimal?
- 70.75
- 70.25
- 70.50
- 69.50

### Method 1: Shortcut, convert each number and add in decimal
1. $10110.10_2 = 16+4+2+\tfrac12 = 22.5$.
2. $11010.01_2 = 16+8+2+\tfrac14 = 26.25$.
3. $10101.11_2 = 16+4+1+\tfrac12+\tfrac14 = 21.75$.
4. Sum: $22.5+26.25+21.75 = 70.50$. **Answer (c).**
5. (a) and (b) come from misreading one fractional bit ($.11$ as $.01$ or similar); (d) drops a carry.

### Check it by computer
```python
def b2d(s):
    i, f = s.split('.')
    return int(i, 2) + sum(int(d) / 2**(k + 1) for k, d in enumerate(f))
print(b2d('10110.10') + b2d('11010.01') + b2d('10101.11'))   # 70.5
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)
- [Binary number](https://en.wikipedia.org/wiki/Binary_number)

## Q3 | mcq | Mathematical methods · matrices | a | m=1 neg=0.33 part=A
Which matrix is both Hermitian and unitary?
- $\begin{pmatrix}0 & -i\\ i & 0\end{pmatrix}$
- $\begin{pmatrix}0 & i\\ i & 0\end{pmatrix}$
- $\begin{pmatrix}1 & -i\\ i & 1\end{pmatrix}$
- $\begin{pmatrix}0 & 1+i\\ 1-i & 0\end{pmatrix}$

### Method 1: Shortcut, Hermitian plus unitary means $M^2 = I$
1. If $M^\dagger = M$ and $M^\dagger M = I$, then $M^2 = I$. So test which Hermitian option squares to the identity.
2. (a) is the Pauli matrix $\sigma_y$: it equals its conjugate transpose, and $\sigma_y^2 = I$. **Answer (a).**
3. (b) is not Hermitian: its conjugate transpose has $-i$ off the diagonal. It is unitary, but that is not enough.
4. (c) is Hermitian but $M^2 = 2M$, not $I$ (its eigenvalues are 0 and 2). (d) is Hermitian but its eigenvalues are $\pm\sqrt2$, so $M^2 = 2I$.

### Check it by computer
```python
import numpy as np
opts = [[[0,-1j],[1j,0]], [[0,1j],[1j,0]], [[1,-1j],[1j,1]], [[0,1+1j],[1-1j,0]]]
for name, M in zip("abcd", map(np.array, opts)):
    print(name, np.allclose(M, M.conj().T), np.allclose(M @ M.conj().T, np.eye(2)))
# only (a) prints True True
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Pauli matrices](https://en.wikipedia.org/wiki/Pauli_matrices)

## Q4 | mcq | Mathematical methods · divergence | a | m=1 neg=0.33 part=A
Find the divergence of the vector field $\hat r/r^3$ (for $r \neq 0$), where $\hat r$ is the radial unit vector.
- $-1/r^4$
- $0$
- $1/r^3$
- $-3/r^4$

### Method 1: Shortcut, radial divergence formula
1. For a purely radial field $F_r(r)\,\hat r$, $\nabla\cdot\mathbf F = \dfrac{1}{r^2}\dfrac{d}{dr}\left(r^2F_r\right)$.
2. Here $r^2F_r = r^2\cdot r^{-3} = r^{-1}$, whose derivative is $-r^{-2}$.
3. Dividing by $r^2$: $\nabla\cdot\mathbf F = -1/r^4$. **Answer (a).**
4. (b) is the result for $\hat r/r^2$ (the Coulomb field), the one radial field with zero divergence away from the origin; (d) wrongly uses $\tfrac{d}{dr}F_r$ times 3.

### Check it by computer
```python
import sympy as sp
r = sp.symbols('r', positive=True)
print(sp.simplify(sp.diff(r**2 * r**-3, r) / r**2))   # -1/r**4
```

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Divergence in spherical coordinates](https://en.wikipedia.org/wiki/Del_in_cylindrical_and_spherical_coordinates)

## Q5 | mcq | Atomic and nuclear physics · magnetic moments | a | m=1 neg=0.33 part=A
Let $\mu_e$, $\mu_p$ and $\mu_n$ be the magnitudes of the spin magnetic moments of the electron, proton and neutron. Which ordering is correct?
- $\mu_e > \mu_p > \mu_n$
- $\mu_e = \mu_p > \mu_n$
- $\mu_e < \mu_p < \mu_n$
- $\mu_e < \mu_p = \mu_n$

### Method 1: Shortcut, magnetons scale as $1/\text{mass}$
1. The electron's moment is about one Bohr magneton, $e\hbar/2m_e$; nucleon moments are measured in nuclear magnetons, $e\hbar/2m_p$, which is 1836 times smaller.
2. Measured values: $\mu_e \approx 1838\,\mu_N$, $\mu_p \approx 2.79\,\mu_N$, $|\mu_n| \approx 1.91\,\mu_N$.
3. So $\mu_e > \mu_p > \mu_n$. **Answer (a).**
4. (b) ignores the mass ratio; (c) and (d) reverse it. The neutron has a moment at all only because it is made of charged quarks.

### Sources
- [Nuclear magneton](https://en.wikipedia.org/wiki/Nuclear_magneton)
- [Neutron magnetic moment](https://en.wikipedia.org/wiki/Neutron_magnetic_moment)

## Q6 | mcq | Quantum mechanics · potential step | c | m=1 neg=0.33 part=A
A particle of energy $E$ comes in from $x = -\infty$ towards $x = 0$ and meets a potential $V(x)$. Long after ($t\to\infty$) its probability density $P(x)$ looks like this (figure in the paper): for $x<0$ it oscillates up and down between fixed limits, and for $x>0$ it is a flat, constant line that goes on for ever. Which potential fits? The four options are sketches:
- A barrier of height $V_0$ between $x = 0$ and $x = a$ (zero elsewhere), with $E < V_0$
- A step of height $V_0$ for all $x > 0$, with $E < V_0$
- A step of height $V_0$ for all $x > 0$, with $E > V_0$
- A barrier of height $V_0$ between $x = 0$ and $x = a$, with $E > V_0$

### Method 1: Shortcut, read each region of $P(x)$
1. For $x<0$: incident plus reflected waves interfere, $|Ae^{ikx}+Be^{-ikx}|^2$ oscillates. So there is reflection at $x = 0$.
2. For $x>0$: $P$ is constant all the way to $+\infty$. Only a single travelling wave $Ce^{ik'x}$ gives that, so the particle moves freely for all $x>0$ with real $k'$, which needs $E > V(x)$ there.
3. A step to $V_0 < E$ for all $x>0$ gives exactly this. **Answer (c).**
4. (b) would give a decaying exponential for $x>0$. With a barrier of width $a$, the density between $0$ and $a$ would differ from the flat part beyond $a$: it would decay inside the barrier in (a), and it would oscillate there in (d) because waves reflect from both edges. The figure shows one flat line starting right at $x = 0$.

### Sources
- [Lesson: Particle in a box](/lessons/particle-in-a-box)
- [Step potential](https://en.wikipedia.org/wiki/Step_potential)

## Q7 | mcq | Optics · Brewster angle | c | m=1 neg=0.33 part=A
A plane electromagnetic wave in medium 1 ($n_1 = 1.5$) hits a flat interface with medium 2 ($n_2 = 2.0$) at the Brewster angle $\theta_B$. What is the angle $\alpha$, in degrees, between the reflected ray and the refracted ray?
- 120
- 116
- 90
- 74

### Method 1: Shortcut, at Brewster incidence reflected and refracted rays are perpendicular
1. Brewster's condition $\tan\theta_B = n_2/n_1$ is exactly the condition $\theta_B + \theta_t = 90^\circ$, where $\theta_t$ is the refraction angle.
2. The angle between the reflected ray and the refracted ray is $180^\circ - \theta_B - \theta_t = 90^\circ$. **Answer (c).**
3. This does not depend on the indices, so (a), (b) and (d) cannot be right.

### Method 2: Put numbers in
1. $\theta_B = \tan^{-1}(2.0/1.5) = 53.13^\circ$.
2. Snell: $\sin\theta_t = 1.5\sin53.13^\circ/2.0 = 0.6$, so $\theta_t = 36.87^\circ$.
3. $180 - 53.13 - 36.87 = 90^\circ$.

### Check it by computer
```python
import numpy as np
tb = np.arctan(2.0 / 1.5)
tt = np.arcsin(1.5 * np.sin(tb) / 2.0)
print(round(180 - np.degrees(tb) - np.degrees(tt), 6))   # 90.0
```

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Brewster's angle](https://en.wikipedia.org/wiki/Brewster%27s_angle)

## Q8 | mcq | Electromagnetism · plane waves | a | m=1 neg=0.33 part=A
The electric field of an electromagnetic wave is $\mathbf E = (4\hat x + 3\hat y)\,e^{i(\omega t + ax - 600y)}$ in SI units. Find $a$.
- 450
- $-450$
- 800
- $-800$

### Method 1: Shortcut, the field is transverse, $\mathbf E\cdot\mathbf k = 0$
1. The phase $\omega t + ax - 600y$ means the wave vector is parallel to $(a, -600, 0)$ (the overall sign does not matter for the dot product).
2. In free space $\nabla\cdot\mathbf E = 0$, which for a plane wave means $\mathbf E\cdot\mathbf k = 0$: $4a + 3(-600) = 0$.
3. So $a = 450$. **Answer (a).**
4. (b) flips a sign; (c) and (d) would come from requiring $|\mathbf k| \propto 1000$ with the wrong pairing ($800^2 + 600^2 = 1000^2$), which is not a condition of the problem.

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Electromagnetic wave equation](https://en.wikipedia.org/wiki/Electromagnetic_wave_equation)

## Q9 | mcq | Electrostatics · curl of E | a | m=1 neg=0.33 part=A
In cylindrical coordinates $(s, \phi, z)$, $\mathbf F = \dfrac{A}{s}\hat s + \dfrac{B}{s}\hat z$. For which values can $\mathbf F$ be an electrostatic field?
- $A = 1$, $B = 0$
- $A = 0$, $B = 1$
- $A = -1$, $B = 1$
- $A = 1$, $B = -1$

### Method 1: Shortcut, an electrostatic field has zero curl
1. Only the $\phi$-component of the curl can be non-zero here: $(\nabla\times\mathbf F)_\phi = \partial_z F_s - \partial_s F_z = 0 - \partial_s(B/s) = B/s^2$.
2. Zero curl needs $B = 0$; $A$ is free. Of the options only (a) has $B = 0$. **Answer (a).**
3. (b), (c), (d) all have $B \ne 0$, so their curl is $\pm\hat\phi/s^2$, not electrostatic. (With $B=0$ the field $\hat s/s$ is that of a long line charge.)

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Curl in cylindrical coordinates](https://en.wikipedia.org/wiki/Del_in_cylindrical_and_spherical_coordinates)

## Q10 | mcq | Classical mechanics · trajectories | a | m=1 neg=0.33 part=A
A trajectory is $y(x) = ax^2 + bx + c$, where $a$, $b$, $c$ are constants and $x$, $y$ are position coordinates. Which motion can this describe?
- Projectile motion in a uniform gravitational field
- Simple harmonic motion
- Uniform circular motion
- Motion on an inclined plane in a uniform gravitational field

### Method 1: Shortcut, a parabola in the plane
1. A projectile has $x = x_0 + u_xt$ and $y = y_0 + u_yt - \tfrac12gt^2$. Eliminating $t$ gives $y$ as a quadratic in $x$: a parabola. **Answer (a).**
2. SHM is along a straight line (or an ellipse for two perpendicular SHMs); uniform circular motion traces a circle; sliding on an incline is a straight line. None is a parabola $y(x)$.

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Projectile motion](https://en.wikipedia.org/wiki/Projectile_motion)

## Q11 | mcq | Solid state physics · Miller indices | a | m=2 neg=0.66 part=A
A crystal plane cuts the three crystal axes $\mathbf a_1$, $\mathbf a_2$, $\mathbf a_3$ at $3a_1$, $4a_2$ and $2a_3$. What are its Miller indices?
- $(436)$
- $(342)$
- $(634)$
- $(243)$

### Method 1: Shortcut, reciprocals cleared to integers
1. Intercepts in units of the axes: $3, 4, 2$.
2. Reciprocals: $\tfrac13, \tfrac14, \tfrac12$.
3. Multiply by the LCM 12: $4, 3, 6$. So the plane is $(436)$. **Answer (a).**
4. (b) lists the intercepts themselves, a common slip; (c) and (d) permute the indices.

### Sources
- [Miller index](https://en.wikipedia.org/wiki/Miller_index)
- [MIT OCW 3.091: Introduction to Solid-State Chemistry](https://ocw.mit.edu/courses/3-091-introduction-to-solid-state-chemistry-fall-2018/)

## Q12 | mcq | Solid state physics · crystal structures | b | m=2 neg=0.66 part=A
How many atoms make up the basis of the primitive cell of the hexagonal close-packed (HCP) structure?
- 1
- 2
- 3
- 4

### Method 1: Shortcut, HCP is a hexagonal Bravais lattice with a two-atom basis
1. The HCP layers stack A B A B. The A sites alone form a simple hexagonal Bravais lattice, but the B sites are not lattice translations of the A sites (their surroundings are rotated).
2. So each primitive hexagonal cell carries two atoms: one at $(0,0,0)$ and one at $(\tfrac23, \tfrac13, \tfrac12)$ in cell coordinates. **Answer (b).**
3. (a) would make HCP a Bravais lattice, which it is not; (d) mixes in the FCC conventional count; the conventional hexagonal prism holds 6 atoms, which is 3 primitive cells of 2.

### Sources
- [Close-packing of equal spheres](https://en.wikipedia.org/wiki/Close-packing_of_equal_spheres)
- [Hexagonal crystal family](https://en.wikipedia.org/wiki/Hexagonal_crystal_family)

## Q13 | mcq | Electronics · logic gates | a | m=2 neg=0.66 part=A
In the circuit (figure in the paper), inputs $A$ and $B$ go into an AND gate. The output of the AND gate and the input $A$ itself go into an XNOR gate, whose output is $Y$. When is $Y$ LOW?
- $A$ HIGH and $B$ LOW
- $A$ LOW and $B$ HIGH
- Both $A$ and $B$ LOW
- Both $A$ and $B$ HIGH

### Method 1: Shortcut, XNOR is LOW only when its inputs differ
1. $Y = \overline{A \oplus AB}$. It is LOW exactly when $A \ne AB$.
2. If $A = 0$ then $AB = 0 = A$, so $Y$ is HIGH. If $A = 1$ then $AB = B$, so $Y$ is LOW only when $B = 0$.
3. So $Y$ is LOW for $A = 1$, $B = 0$. **Answer (a).**
4. In (b), (c) and (d) the two XNOR inputs are equal, so $Y$ is HIGH.

### Check it by computer
```python
for A in (0, 1):
    for B in (0, 1):
        print(A, B, int(A == (A & B)))   # Y; only A=1, B=0 gives 0
```

### Sources
- [Lesson: Boolean algebra and K-maps](/lessons/boolean-algebra-k-maps)
- [XNOR gate](https://en.wikipedia.org/wiki/XNOR_gate)

## Q14 | mcq | Mathematical methods · Stokes' theorem | a | m=2 neg=0.66 part=A
Evaluate $\oint \mathbf v\cdot d\mathbf l$ for $\mathbf v = 2\hat x + yz^2\hat y + (3y + z^2)\hat z$ around the closed path O A B O in the $yz$-plane: from the origin O straight to A $= (0, 1, 0)$ on the $y$-axis, then along the quarter circle of radius 1 to B $= (0, 0, 1)$ on the $z$-axis, then straight down the $z$-axis back to O.
- $\tfrac14(3\pi - 1)$
- $3\pi - \tfrac14$
- $\tfrac{3\pi}{4} - 1$
- $3\pi - 1$

### Method 1: Shortcut, Stokes' theorem over the quarter disc
1. The loop lies in the plane $x = 0$ and goes $y \to z$, so its normal is $+\hat x$. Only $(\nabla\times\mathbf v)_x$ matters: $\partial_y v_z - \partial_z v_y = 3 - 2yz$.
2. Over the quarter disc of radius 1: $\iint 3\,dA = 3\cdot\tfrac{\pi}{4}$.
3. $\iint yz\,dA = \int_0^{\pi/2}\!\int_0^1 r^3\cos\phi\sin\phi\,dr\,d\phi = \tfrac14\cdot\tfrac12 = \tfrac18$, so $\iint 2yz\,dA = \tfrac14$.
4. Total: $\tfrac{3\pi}{4} - \tfrac14 = \tfrac14(3\pi - 1)$. **Answer (a).**

### Method 2: Walk the three pieces
1. O to A ($z = 0$): $v_y = 0$, contributes 0.
2. B to O ($y = 0$, $z$ from 1 to 0): $\int_1^0 z^2\,dz = -\tfrac13$.
3. Arc ($y = \cos t$, $z = \sin t$, $t: 0\to\pi/2$): $\int(-yz^2\sin t + (3y + z^2)\cos t)\,dt = \tfrac{3\pi}{4} + \tfrac13 - \tfrac14$ (the $z^2$ term gives $\tfrac13$, the $yz^2$ term gives $-\tfrac14$).
4. Sum: $\tfrac{3\pi}{4} - \tfrac14$, the same.
5. (c) forgets that $\iint 2yz$ is $\tfrac14$, not 1; (b) and (d) use the full-circle area $\pi$ instead of $\pi/4$.

### Check it by computer
```python
import sympy as sp
t, z = sp.symbols('t z')
arc = sp.integrate((-sp.cos(t)*sp.sin(t)**2)*sp.sin(t) + (3*sp.cos(t) + sp.sin(t)**2)*sp.cos(t), (t, 0, sp.pi/2))
down = sp.integrate(z**2, (z, 1, 0))
print(sp.simplify(arc + down), sp.simplify((3*sp.pi - 1)/4))
```

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Stokes' theorem](https://en.wikipedia.org/wiki/Stokes%27_theorem)

## Q15 | mcq | Mathematical methods · Stokes' theorem | b | m=2 neg=0.66 part=A
In the $xy$-plane, $\mathbf F(x, y) = \dfrac{-y\,\hat x + x\,\hat y}{x^2 + y^2}$. Find the magnitude of the flux of $\nabla\times\mathbf F$ through the circular loop of radius 2 centred at the origin.
- $\pi$
- $2\pi$
- $4\pi$
- $0$

### Method 1: Shortcut, Stokes turns the flux into a circulation
1. The flux of $\nabla\times\mathbf F$ through the disc equals $\oint\mathbf F\cdot d\mathbf l$ around its edge.
2. On a circle of radius $R$, $\mathbf F = \hat\phi/R$ and $d\mathbf l = R\,d\phi\,\hat\phi$, so the circulation is $\int_0^{2\pi} d\phi = 2\pi$, for any $R$. **Answer (b).**
3. The trap is (d): away from the origin $\nabla\times\mathbf F = 0$, so it looks as if the flux must vanish. But $\mathbf F$ is singular at the origin, where the curl is $2\pi\,\delta^2(\mathbf r)\,\hat z$; all the flux sits there. (a) and (c) wrongly bring in the radius.

### Check it by computer
```python
import numpy as np
t = np.linspace(0, 2*np.pi, 200001); R = 2
x, y = R*np.cos(t), R*np.sin(t); dx, dy = -R*np.sin(t), R*np.cos(t)
print(np.trapezoid((-y*dx + x*dy)/(x**2 + y**2), t), 2*np.pi)   # 6.2832 6.2832
```

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Stokes' theorem](https://en.wikipedia.org/wiki/Stokes%27_theorem)

## Q16 | mcq | Mathematical methods · roots of polynomials | b | m=2 neg=0.66 part=A
The roots of $f(z) = z^4 - 8z^3 + 27z^2 - 38z + 26$ are $z_1, z_2, z_3, z_4$. Which statement is correct?
- $\dfrac{z_1+z_2+z_3+z_4}{z_1z_2z_3z_4} = -\dfrac{4}{19}$
- $\dfrac{z_1+z_2+z_3+z_4}{z_1z_2z_3z_4} = \dfrac{4}{13}$
- $\dfrac{z_1z_2z_3z_4}{z_1+z_2+z_3+z_4} = -\dfrac{26}{27}$
- $\dfrac{z_1z_2z_3z_4}{z_1+z_2+z_3+z_4} = \dfrac{13}{19}$

### Method 1: Shortcut, Vieta's formulas
1. For a monic quartic $z^4 + a_3z^3 + a_2z^2 + a_1z + a_0$: sum of roots $= -a_3 = 8$, product $= a_0 = 26$.
2. Sum over product $= 8/26 = 4/13$. **Answer (b).**
3. The inverse ratio is $26/8 = 13/4$, which matches neither (c) nor (d); (a) and (c) carry wrong signs and use other coefficients (38, 27).

### Check it by computer
```python
import numpy as np
r = np.roots([1, -8, 27, -38, 26])
print(r.sum().real, np.prod(r).real, r.sum().real / np.prod(r).real, 4/13)   # roots are 1±i, 3±2i
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Vieta's formulas](https://en.wikipedia.org/wiki/Vieta%27s_formulas)

## Q17 | mcq | Modern physics · black-body radiation | a | m=2 neg=0.66 part=A
The ultraviolet catastrophe of the classical Rayleigh-Jeans theory of cavity radiation comes from which assumption?
- Standing waves of every allowed frequency in the cavity have the same average energy
- The density of standing waves does not depend on the cavity's shape and size
- The allowed standing-wave frequencies have no upper limit
- The number of allowed frequencies between $\nu$ and $\nu + d\nu$ is proportional to $\nu^2$

### Method 1: Shortcut, the faulty step is equipartition
1. Rayleigh-Jeans: energy density $= (\text{number of modes per }d\nu)\times(\text{average energy per mode}) = \dfrac{8\pi\nu^2}{c^3}\,kT$.
2. Mode counting ($\propto\nu^2$, no upper limit, shape-independent for large cavities) is correct and is kept by Planck too.
3. What Planck changed is the average energy per mode: $\dfrac{h\nu}{e^{h\nu/kT} - 1}$ instead of $kT$, which shuts off high-frequency modes. So the blame lies with giving every mode the same energy $kT$. **Answer (a).**
4. (b), (c) and (d) are all true statements that survive in Planck's correct law, so none of them is the cause.

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Ultraviolet catastrophe](https://en.wikipedia.org/wiki/Ultraviolet_catastrophe)

## Q18 | mcq | Special relativity · energy and speed | a | m=2 neg=0.66 part=A
An electron (rest energy 0.511 MeV) has kinetic energy 5.11 MeV. Its speed, in units of $c$, is closest to
- 0.996
- 0.993
- 0.990
- 0.998

### Method 1: Shortcut, kinetic energy is ten rest energies, so $\gamma = 11$
1. $\gamma = 1 + K/mc^2 = 1 + 10 = 11$.
2. $\beta = \sqrt{1 - 1/\gamma^2} = \sqrt{1 - 1/121} = \sqrt{120/121} = 0.99586$.
3. Closest is 0.996. **Answer (a).**
4. (c) uses $\gamma = 10$ (forgetting the rest energy is part of the total); (d) uses too large a $\gamma$; (b) is a rounding slip.

### Check it by computer
```python
g = 1 + 5.11 / 0.511
print(g, (1 - 1/g**2) ** 0.5)   # 11.0 0.99586
```

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Lorentz factor](https://en.wikipedia.org/wiki/Lorentz_factor)

## Q19 | mcq | Quantum mechanics · infinite square well | c | m=2 neg=0.66 part=A
An infinite square well has $V = 0$ for $-a/2 < x < a/2$ and $V = \infty$ elsewhere. Let $E_e$, $\psi_e$ be the ground-state energy and wavefunction for an electron in the well, and $E_\mu$, $\psi_\mu$ those for a muon. Each option pairs an energy-level sketch with a wavefunction sketch:
- $E_e = E_\mu$, and $\psi_\mu$ is a single positive hump (half a cosine) vanishing at the walls
- $E_\mu$ above $E_e$, and $\psi_\mu$ is one full sine wave (negative on the left half, positive on the right)
- $E_e$ above $E_\mu$, and $\psi_\mu$ is a single positive hump vanishing at the walls
- $E_e$ above $E_\mu$, and $\psi_e$ is one full sine wave

### Method 1: Shortcut, energy falls with mass, the shape does not care about mass
1. Ground-state energy $E_1 = \dfrac{\pi^2\hbar^2}{2ma^2} \propto 1/m$. The muon is about 207 times heavier than the electron, so $E_\mu < E_e$.
2. The ground-state wavefunction $\sqrt{2/a}\cos(\pi x/a)$ contains no mass: both particles have the same single hump with no node.
3. That is option (c). **Answer (c).**
4. (a) ignores the mass dependence; (b) reverses it; (b) and (d) draw the first excited state (one node), not the ground state.

### Sources
- [Lesson: Particle in a box](/lessons/particle-in-a-box)
- [Particle in a box](https://en.wikipedia.org/wiki/Particle_in_a_box)

## Q20 | mcq | Optics · Newton's rings | a | m=2 neg=0.66 part=A
In a Newton's rings set-up seen in reflected light of wavelength 580 nm (in vacuum), the plano-convex lens sits a height $d$ above the glass plate, leaving an air gap $d$ at the centre. The central spot is bright. What is the smallest possible $d$?
- 145 nm
- 290 nm
- 580 nm
- 72.5 nm

### Method 1: Shortcut, reflection adds half a wave
1. The two reflected beams (from the lens's lower surface and from the plate) differ in path by $2d$ in air, and the reflection at the plate (air to glass) adds an extra $\lambda/2$.
2. Bright: $2d + \tfrac{\lambda}{2} = m\lambda$. The smallest positive gap uses $m = 1$: $2d = \lambda/2$, so $d = \lambda/4$.
3. $d = 580/4 = 145$ nm. **Answer (a).**
4. (b) $= \lambda/2$ gives a dark centre (like contact, $d = 0$); (c) $= \lambda$ is also dark; (d) $= \lambda/8$ gives neither a maximum nor a minimum.

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Newton's rings](https://en.wikipedia.org/wiki/Newton%27s_rings)

## Q21 | mcq | Optics · wave plates | a | m=2 neg=0.66 part=A
Linearly polarised light of vacuum wavelength $\lambda_0 = 600$ nm falls normally on a birefringent plate with $n_e - n_o = 0.05$. Whatever the angle between the light's polarisation and the optic axis, the light that comes out is still linearly polarised. What is the smallest thickness of the plate, in $\mu$m?
- 6
- 3
- 2
- 1

### Method 1: Shortcut, it must be a half-wave plate
1. Linear in, linear out for every orientation means the phase difference between the two components is a multiple of $\pi$. A quarter-wave plate would turn most inputs elliptical, so the thinnest choice is a half-wave plate.
2. Half-wave: $(n_e - n_o)\,t = \lambda_0/2$, so $t = \dfrac{600\text{ nm}}{2\times0.05} = 6000$ nm $= 6\ \mu$m. **Answer (a).**
3. (b) is the quarter-wave thickness, which fails the "any angle" condition; (c) and (d) are not multiples of a half-wave retardation.

### Check it by computer
```python
print(600e-9 / (2 * 0.05) * 1e6)   # 6.0 micrometres
```

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Waveplate](https://en.wikipedia.org/wiki/Waveplate)

## Q22 | mcq | Electromagnetism · intensity of waves | a | m=2 neg=0.66 part=A
A laser beam of power 15.7 mW has a circular cross-section of diameter 4 mm. The amplitude of its magnetic field is written as $A/\sqrt{\varepsilon_0c^3}$ (SI units). Find $A$.
- 50
- 35.4
- 100
- 70.8

### Method 1: Shortcut, write intensity in terms of $B_0$
1. Intensity $I = \dfrac{P}{\pi r^2} = \dfrac{15.7\times10^{-3}}{\pi(2\times10^{-3})^2} \approx 1249$ W/m$^2$ (note $15.7 \approx 5\pi$, so $I \approx 1250$).
2. For a plane wave $I = \tfrac12\varepsilon_0cE_0^2$ and $E_0 = cB_0$, so $I = \tfrac12\varepsilon_0c^3B_0^2$.
3. $B_0 = \dfrac{\sqrt{2I}}{\sqrt{\varepsilon_0c^3}}$, so $A = \sqrt{2\times1250} = 50$. **Answer (a).**
4. (b) is $50/\sqrt2$ (drops the factor 2 from the time average); (c) and (d) double those, as if the beam radius were 4 mm instead of the diameter.

### Check it by computer
```python
import math
I = 15.7e-3 / (math.pi * 2e-3**2)
print(I, math.sqrt(2 * I))   # 1249.4 49.99
```

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Poynting vector](https://en.wikipedia.org/wiki/Poynting_vector)

## Q23 | mcq | Electrostatics · boundary conditions | c | m=2 neg=0.66 part=A
The plane $z = 0$ separates two linear dielectrics: medium 1 with $\varepsilon_{r1} = 4$ and medium 2 with $\varepsilon_{r2} = 3$. There is no free charge on the interface. In medium 1, $\mathbf E_1 = 3\hat x + 2\hat y + 4\hat z$. Find $\mathbf D_2$ in medium 2.
- $(3\hat x + 4\hat y + 6\hat z)\varepsilon_0$
- $(3\hat x + 6\hat y + 8\hat z)\varepsilon_0$
- $(9\hat x + 6\hat y + 16\hat z)\varepsilon_0$
- $(4\hat x + 2\hat y + 3\hat z)\varepsilon_0$

### Method 1: Shortcut, tangential E and normal D carry across
1. Tangential $\mathbf E$ is continuous: $E_{2x} = 3$, $E_{2y} = 2$, so $D_{2x} = 3\varepsilon_0\cdot3 = 9\varepsilon_0$ and $D_{2y} = 3\varepsilon_0\cdot2 = 6\varepsilon_0$.
2. With no free surface charge, normal $\mathbf D$ is continuous: $D_{2z} = D_{1z} = 4\varepsilon_0\cdot4 = 16\varepsilon_0$.
3. $\mathbf D_2 = (9\hat x + 6\hat y + 16\hat z)\varepsilon_0$. **Answer (c).**
4. The others mix up which component keeps $\mathbf E$ and which keeps $\mathbf D$, or use one permittivity for all three components.

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Interface conditions for electromagnetic fields](https://en.wikipedia.org/wiki/Interface_conditions_for_electromagnetic_fields)

## Q24 | mcq | Fluids · Torricelli's law | d | m=2 neg=0.66 part=A
A tank standing on the ground is filled with water to height $h$. A small hole is made in its side at height $h_1 < h$ above the ground, and the jet lands on the ground a horizontal distance $D$ from the tank. Which statement is correct?
- The speed of the water leaving the hole is $\sqrt{2gh_1}$
- $D = 2(h - h_1)$
- $D$ is largest when $h_1 = \tfrac23h$
- The largest possible value of $D$ is $h$

### Method 1: Shortcut, $D = 2\sqrt{h_1(h - h_1)}$
1. Torricelli: the jet leaves horizontally with $v = \sqrt{2g(h - h_1)}$ (depth below the surface, not height above the ground). So (a) is wrong.
2. It falls $h_1$ in time $t = \sqrt{2h_1/g}$, so $D = vt = 2\sqrt{h_1(h - h_1)}$. So (b) is wrong.
3. $h_1(h - h_1)$ is largest at $h_1 = h/2$ (not $2h/3$, so (c) is wrong), giving $D_{max} = 2\sqrt{h^2/4} = h$. **Answer (d).**

### Check it by computer
```python
import sympy as sp
h, h1 = sp.symbols('h h1', positive=True)
D = 2 * sp.sqrt(h1 * (h - h1))
best = sp.solve(sp.diff(D, h1), h1)[0]
print(best, sp.simplify(D.subs(h1, best)))   # h/2 h
```

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Torricelli's law](https://en.wikipedia.org/wiki/Torricelli%27s_law)

## Q25 | mcq | Fluids · continuity and Bernoulli | a | m=2 neg=0.66 part=A note="The key's answer treats the fluid as speeding up as it falls through the pipe while still filling the area A₀ just above the mesh; for a pipe that is completely full, continuity alone would give A₀v₀/n per hole. See step 4."
An incompressible fluid flows down a vertical pipe of height $h$ and cross-section $A_0$. A thin mesh with $n$ circular holes, each of area $A_h$, closes the bottom of the pipe. The fluid enters the top of the pipe with speed $v_0$. What is the volume flow rate through one hole of the mesh?
- $\dfrac{A_0}{n}\sqrt{v_0^2 + 2gh}$
- $\dfrac{A_0}{n}\sqrt{v_0^2 + gh}$
- $n(A_0 - A_h)\sqrt{v_0^2 + 2gh}$
- $n(A_0 - A_h)\sqrt{v_0^2 + gh_0}$

### Method 1: Shortcut, energy for the speed, then share the flow among $n$ holes
1. Falling through height $h$, the fluid gains speed: $v^2 = v_0^2 + 2gh$ (Bernoulli along a streamline at the same pressure).
2. Just above the mesh, the flow rate across the pipe's area is $A_0\sqrt{v_0^2 + 2gh}$.
3. All of it leaves through the $n$ identical holes, so each carries $\dfrac{A_0}{n}\sqrt{v_0^2 + 2gh}$. **Answer (a).**
4. A caution on the model: if the pipe ran completely full, continuity would force the same speed $v_0$ all the way down and the flow per hole would be $A_0v_0/n$; the expected answer assumes the fluid accelerates under gravity at a pressure that does not change along the pipe. (b) has the wrong energy factor ($gh$ instead of $2gh$); (c) and (d) multiply by $n$, giving no flow "per hole", and (d) uses an undefined $h_0$.

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Bernoulli's principle](https://en.wikipedia.org/wiki/Bernoulli%27s_principle)

## Q26 | mcq | Classical mechanics · bouncing ball | b | m=2 neg=0.66 part=A
A ball is dropped from height $h$ onto the ground; the coefficient of restitution is $e$. The total time until it stops bouncing is proportional to
- $\dfrac{2+e}{1-e}$
- $\dfrac{1+e}{1-e}$
- $\dfrac{1-e}{1+e}$
- $\dfrac{2-e}{1+e}$

### Method 1: Shortcut, a geometric series of flight times
1. First fall takes $t_0 = \sqrt{2h/g}$. After the $k$-th bounce the speed is $e^k$ times the first impact speed, so each up-and-down flight takes $2t_0e^k$.
2. Total: $T = t_0\left(1 + 2e + 2e^2 + \dots\right) = t_0\left(1 + \dfrac{2e}{1-e}\right) = t_0\,\dfrac{1+e}{1-e}$. **Answer (b).**
3. (a) counts the first fall twice; (c) inverts the ratio, which would make a perfectly elastic ball ($e\to1$) stop at once; (d) has no such pole at $e = 1$.

### Check it by computer
```python
e, t0 = 0.6, 1.0
print(t0 + sum(2*t0*e**k for k in range(1, 400)), t0*(1 + e)/(1 - e))   # 4.0 4.0
```

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Coefficient of restitution](https://en.wikipedia.org/wiki/Coefficient_of_restitution)

## Q27 | mcq | Kinetic theory · mean free time | a | m=2 neg=0.66 part=A
A cylinder with a piston holds $N$ atoms of an ideal gas. Let $t_{avg}$ be the average time between successive collisions of one atom with the others. The temperature $T$ is raised at constant pressure. Then $t_{avg}$ is proportional to
- $\sqrt T$
- $1/\sqrt T$
- $T$
- $1/T$

### Method 1: Shortcut, mean free path over mean speed
1. Mean free path $\lambda = \dfrac{1}{\sqrt2\,n\sigma}$ with number density $n = P/kT$. At fixed $P$, $\lambda \propto T$.
2. Mean speed $\bar v \propto \sqrt T$.
3. $t_{avg} = \lambda/\bar v \propto T/\sqrt T = \sqrt T$. **Answer (a).**
4. (b) is the answer at constant volume (fixed $n$); (c) and (d) forget the speed or the density.

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Mean free path](https://en.wikipedia.org/wiki/Mean_free_path)

## Q28 | mcq | Thermodynamics · specific heats | c | m=2 neg=0.66 part=A
Each particle of a gas has three translational and three rotational degrees of freedom. What is $C_p/C_v$?
- $5/3$
- $7/5$
- $4/3$
- $3/2$

### Method 1: Shortcut, $\gamma = 1 + 2/f$
1. By equipartition $C_v = \tfrac f2R$ with $f = 3 + 3 = 6$, so $C_v = 3R$ and $C_p = 4R$.
2. $\gamma = 4R/3R = 4/3$. **Answer (c).**
3. (a) is a monatomic gas ($f = 3$), (b) a rigid linear molecule ($f = 5$), (d) would need $f = 4$.

### Sources
- [Lesson: Thermodynamics laws](/lessons/thermodynamics-laws)
- [Heat capacity ratio](https://en.wikipedia.org/wiki/Heat_capacity_ratio)

## Q29 | mcq | Waves · superposition | c | m=2 neg=0.66 part=A
Two travelling waves $y_1 = A_0\sin(kx - \omega t)$ and $y_2 = A_0\sin(\alpha kx - \beta\omega t)$ are superposed. Which statement is correct?
- For $\alpha = \beta = 1$ the result is a standing wave
- For $\alpha = \beta = -1$ the result is a standing wave
- For $\alpha = \beta = 2$ the carrier frequency of the result is $\tfrac32\omega$
- For $\alpha = \beta = 2$ the carrier frequency of the result is $3\omega$

### Method 1: Shortcut, sum-to-product
1. With $\theta = kx - \omega t$ and $\alpha = \beta = 2$: $\sin\theta + \sin2\theta = 2\sin\tfrac{3\theta}{2}\cos\tfrac{\theta}{2}$.
2. The fast factor $\sin\tfrac32(kx - \omega t)$ is the carrier, with angular frequency $\tfrac32\omega$; the slow factor $\cos\tfrac12(\ldots)$ is the envelope. **Answer (c).**
3. (a): $y_1 + y_2 = 2A_0\sin(kx - \omega t)$, still travelling. (b): $y_2 = -y_1$, the waves cancel completely, which is not a standing wave (a standing wave needs $\alpha = 1$, $\beta = -1$). (d) adds the frequencies instead of averaging them.

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Beat (acoustics)](https://en.wikipedia.org/wiki/Beat_(acoustics))

## Q30 | mcq | Optics · dispersion | a | m=2 neg=0.66 part=A
A medium has refractive index $n(\lambda) = n_0 + \dfrac{a}{\lambda^2} - \dfrac{b}{\lambda^4}$, with constants $n_0, a, b$. At which wavelength are the group and phase velocities equal?
- $\sqrt{2b/a}$
- $\sqrt{b/(2a)}$
- $\sqrt{3b/a}$
- $\sqrt{b/(3a)}$

### Method 1: Shortcut, $v_g = v_p$ needs $dn/d\lambda = 0$
1. $v_g = v_p\left(1 + \dfrac{\lambda}{n}\dfrac{dn}{d\lambda}\right)$, so the two are equal where $dn/d\lambda = 0$.
2. $\dfrac{dn}{d\lambda} = -\dfrac{2a}{\lambda^3} + \dfrac{4b}{\lambda^5} = 0 \Rightarrow \lambda^2 = \dfrac{2b}{a}$.
3. $\lambda = \sqrt{2b/a}$. **Answer (a).**
4. (b) inverts the factor 2; (c) and (d) would come from wrong powers in the derivative.

### Check it by computer
```python
import sympy as sp
lam, a, b, n0 = sp.symbols('lam a b n0', positive=True)
print(sp.solve(sp.diff(n0 + a/lam**2 - b/lam**4, lam), lam))   # [sqrt(2)*sqrt(b)/sqrt(a)]
```

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Group velocity](https://en.wikipedia.org/wiki/Group_velocity)

## Q31 | msq | Electronics · semiconductors | a;b;c | m=2 neg=0 part=B
Doping a pure silicon crystal with which element(s) makes it $n$-type?
- P
- As
- Sb
- In

### Method 1: Shortcut, group 15 donates, group 13 accepts
1. Silicon has 4 valence electrons. A group 15 atom (5 valence electrons) in its place has one electron left over, which is easily freed: a donor, giving an $n$-type crystal.
2. Phosphorus, arsenic and antimony are all in group 15. **Answer (a), (b), (c).**
3. Indium is in group 13 (3 valence electrons): it leaves a hole, an acceptor, so it makes $p$-type silicon.

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [Doping (semiconductor)](https://en.wikipedia.org/wiki/Doping_(semiconductor))

## Q32 | msq | Electronics · op-amp circuits | a;b | m=2 neg=0 part=B
Two ideal op-amps (figure in the paper). Op-amp 1: $v_{in}$ drives its + input; its − input goes to ground through $R_1$, with $R_2$ from its output back to its − input. Op-amp 2: the output of op-amp 1 feeds its − input through $R_2$, with feedback $R_1$ from its output; its + input is fed from $v_{in}$ through $R_3$ and is tied to ground by another $R_3$. The output $v_{out}$ of op-amp 2 drives a load $R_L$. Which statements are correct?
- $v_{out}$ is out of phase with $v_{in}$
- The gain is unity when $R_1 = R_2$
- $v_{out}$ is in phase with $v_{in}$
- $v_{out}$ is zero

### Method 1: Shortcut, a non-inverting stage feeding a difference amplifier
1. Op-amp 1 is non-inverting: $v_1 = v_{in}\left(1 + \dfrac{R_2}{R_1}\right)$.
2. The $R_3$–$R_3$ divider puts $v_+ = v_{in}/2$ on op-amp 2.
3. Op-amp 2 (inverting gain $R_1/R_2$ for $v_1$, non-inverting gain $1 + R_1/R_2$ for $v_+$): $v_{out} = \dfrac{v_{in}}{2}\left(1 + \dfrac{R_1}{R_2}\right) - \dfrac{R_1}{R_2}\,v_{in}\left(1 + \dfrac{R_2}{R_1}\right) = -\dfrac{v_{in}}{2}\left(1 + \dfrac{R_1}{R_2}\right)$.
4. The minus sign means $v_{out}$ is $180^\circ$ out of phase with $v_{in}$, and with $R_1 = R_2$ the gain is $-\tfrac12\cdot2 = -1$, magnitude 1. **Answer (a), (b).**
5. (c) contradicts the sign; (d) would need $R_1/R_2 = -1$, impossible.

### Check it by computer
```python
import sympy as sp
vin, R1, R2 = sp.symbols('v_in R1 R2', positive=True)
v1 = vin * (1 + R2/R1)
vout = (vin/2) * (1 + R1/R2) - (R1/R2) * v1
print(sp.simplify(vout), sp.simplify(vout.subs(R2, R1)))   # -v_in*(R1 + R2)/(2*R2)  -v_in
```

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [Operational amplifier applications](https://en.wikipedia.org/wiki/Operational_amplifier_applications)

## Q33 | msq | Oscillations · damped motion | c;d | m=2 neg=0 part=B
A mass of 5 kg on a spring ($k = 80$ N/m) lies along the $y$-axis on a horizontal table; the other end of the spring is fixed. The damping coefficient is $b = 40$ N s/m. The mass is pulled 0.5 m from equilibrium and released from rest. Ignore the spring's mass. Which statements are correct?
- The motion is underdamped
- $y(t) = \tfrac12(1 + t)e^{-4t}$
- The motion is critically damped
- $y(t) = \tfrac12(1 + 4t)e^{-4t}$

### Method 1: Shortcut, compare $b^2$ with $4mk$
1. $b^2 = 1600$ and $4mk = 4\times5\times80 = 1600$: equal, so the motion is critically damped, not underdamped.
2. Critical damping: $y = (A + Bt)e^{-\gamma t}$ with $\gamma = b/2m = 4$ s$^{-1}$.
3. $y(0) = 0.5$ gives $A = 0.5$; $\dot y(0) = B - 4A = 0$ gives $B = 2$. So $y = 0.5(1 + 4t)e^{-4t}$. **Answer (c), (d).**
4. (b) has the right form but its velocity at $t = 0$ is $0.5 - 2 = -1.5$ m/s, not zero.

### Check it by computer
```python
import sympy as sp
t = sp.symbols('t')
y = sp.Function('y')
sol = sp.dsolve(5*y(t).diff(t, 2) + 40*y(t).diff(t) + 80*y(t), y(t),
                ics={y(0): sp.Rational(1, 2), y(t).diff(t).subs(t, 0): 0})
print(sp.simplify(sol.rhs))   # (4*t + 1)*exp(-4*t)/2
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Damping](https://en.wikipedia.org/wiki/Damping)

## Q34 | msq | Modern physics · Compton scattering | a;b | m=2 neg=0 part=B
X-rays ($\lambda = 1.024$ Å) and $\gamma$-rays ($\lambda = 0.049$ Å) are Compton scattered by free electrons at rest. Let $\lambda'$ be the scattered wavelength at angle $\theta$ and $\Delta\lambda = \lambda' - \lambda$. Use $h = 6.63\times10^{-34}$ J s, $m_e = 9.11\times10^{-31}$ kg, $c = 3\times10^8$ m/s. Which statements are correct?
- For the $\gamma$-rays, $\lambda'_{max} \approx 0.098$ Å
- For the X-rays, $(\Delta\lambda)_{max}$ occurs at $\theta = 180^\circ$
- For the X-rays, $(\Delta\lambda)_{max} \approx 1.049$ Å
- For the $\gamma$-rays, $\lambda' \approx 0.049$ Å at $\theta = 90^\circ$

### Method 1: Shortcut, $\Delta\lambda = \lambda_C(1 - \cos\theta)$ is the same for every wavelength
1. Compton wavelength $\lambda_C = h/m_ec = 0.02426$ Å. The shift $\lambda_C(1 - \cos\theta)$ is largest at $\theta = 180^\circ$, where it is $2\lambda_C = 0.0485$ Å. So (b) is true.
2. $\gamma$-rays: $\lambda'_{max} = 0.049 + 0.0485 = 0.0975 \approx 0.098$ Å. So (a) is true. **Answer (a), (b).**
3. (c) is wrong: the largest shift for X-rays is 0.0485 Å; 1.0725 Å is the largest $\lambda'$, and 1.049 Å is neither.
4. (d) is wrong: at $90^\circ$ the shift is $\lambda_C$, so $\lambda' = 0.049 + 0.024 = 0.073$ Å.

### Check it by computer
```python
lc = 6.63e-34 / (9.11e-31 * 3e8) * 1e10   # in angstrom
print(round(lc, 5), round(0.049 + 2*lc, 4), round(2*lc, 4), round(0.049 + lc, 4))
# 0.02426 0.0975 0.0485 0.0733
```

### Sources
- [Compton scattering](https://en.wikipedia.org/wiki/Compton_scattering)
- [MIT OCW 8.04: Quantum Physics I](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/)

## Q35 | msq | Gravitation · parabolic orbits | b;c | m=2 neg=0 part=B
A particle of mass $m$, energy $E$ and angular momentum $L$ moves on a parabolic path around a planet of mass $M$. Its closest distance to the planet is $r_m$. Which statements are correct?
- $E > 0$
- $E = 0$
- $L = \sqrt{2GMm^2r_m}$
- $L = \sqrt{2GM^2mr_m}$

### Method 1: Shortcut, a parabola is the zero-energy orbit
1. Orbits with $E<0$ are ellipses, $E>0$ hyperbolas, and exactly $E = 0$ a parabola. So (b) is true, (a) false.
2. At closest approach the velocity is perpendicular to the radius. $E = 0$ gives $\tfrac12mv^2 = GMm/r_m$, so $v = \sqrt{2GM/r_m}$.
3. $L = mvr_m = m\sqrt{2GMr_m} = \sqrt{2GMm^2r_m}$. **Answer (b), (c).**
4. (d) has the masses swapped; check units: $GMm^2r$ has units of $(\text{angular momentum})^2$, $GM^2mr$ does not.

### Sources
- [Lesson: Lagrangian and Hamiltonian mechanics](/lessons/lagrangian-hamiltonian-mechanics)
- [Parabolic trajectory](https://en.wikipedia.org/wiki/Parabolic_trajectory)

## Q36 | msq | Special relativity · Lorentz transformation | a;d | m=2 neg=0 part=B
Frame $S'$ moves relative to frame $S$ with speed $v = 0.6c$ along the negative $x$-direction; the origins coincide at $t = t' = 0$. Two events happen at the same time in $S'$ at points on the $x'$-axis that are $\Delta x' = 5$ m apart. Let $\Delta t$ and $\Delta x$ be the sizes of the time and space separations in $S$ (take $c = 3\times10^8$ m/s). Which statements are correct?
- $\Delta t = 12.5$ ns
- $\Delta t = 4.2$ ns
- $\Delta x = 10.6$ m
- $\Delta x = 6.25$ m

### Method 1: Shortcut, transform from $S'$ with $\Delta t' = 0$
1. $\gamma = 1/\sqrt{1 - 0.36} = 1.25$. The inverse transformation gives $\Delta x = \gamma(\Delta x' \pm v\Delta t')$ and $\Delta t = \gamma(\Delta t' \pm v\Delta x'/c^2)$; the sign depends on the direction, but only magnitudes are asked.
2. With $\Delta t' = 0$: $\Delta x = \gamma\Delta x' = 6.25$ m.
3. $|\Delta t| = \gamma v\Delta x'/c^2 = 1.25\times0.6\times5/(3\times10^8) = 12.5$ ns. **Answer (a), (d).**
4. (c) and (b) come from mixing up length contraction with the transformation of an event pair: the events are not the two ends of a rod measured simultaneously in $S$, so $\Delta x$ is not $\Delta x'/\gamma = 4$ m either.

### Check it by computer
```python
g = 1 / (1 - 0.6**2) ** 0.5
print(g * 5, g * 0.6 * 5 / 3e8 * 1e9)   # 6.25 m, 12.5 ns
```

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Relativity of simultaneity](https://en.wikipedia.org/wiki/Relativity_of_simultaneity)

## Q37 | msq | Electronics · LCR resonance | b;d | m=2 neg=0 part=B
A series LCR circuit (figure in the paper: $L$, $C$ and $R$ in series with an AC source $V_{in}$; $V_R$ is the voltage across $R$ and $I$ the current) has resonance frequency $\omega_0$. Which statements are correct?
- $\omega_0$ depends on $L$, $C$ and $R$
- At $\omega = \omega_0$, $V_R$ and $I$ are in phase
- The amplitude of $V_R$ at $\omega = \omega_0/2$ does not depend on $R$
- The amplitude of $V_R$ at $\omega = \omega_0$ does not depend on $L$ and $C$

### Method 1: Shortcut, at resonance the reactances cancel
1. $\omega_0 = 1/\sqrt{LC}$, with no $R$. So (a) is false.
2. Across a resistor, voltage and current are always in phase (Ohm's law), so (b) is true at any frequency, $\omega_0$ included.
3. At $\omega_0$ the impedance is just $R$, so $I_0 = V_{in}/R$ and $V_R = I_0R = V_{in}$, independent of $L$ and $C$ (and of $R$). (d) is true. **Answer (b), (d).**
4. At $\omega_0/2$ the reactance $X = \omega L - 1/\omega C$ is not zero, so $V_R = V_{in}R/\sqrt{R^2 + X^2}$ depends on $R$; (c) is false.

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [RLC circuit](https://en.wikipedia.org/wiki/RLC_circuit)

## Q38 | msq | Thermodynamics · heat engine cycles | a;b;c | m=2 neg=0 part=B note="Marks to all (MTA): JAM gave every candidate these marks. The figure draws 2→3 and 4→1 at constant pressure while the text calls them constant-volume steps; under either reading (a), (b) and (c) hold, which is our answer."
The $P$-$V$ diagram of an engine (figure in the paper) is a cycle 1 → 2 → 3 → 4 → 1 with temperatures $T_1, T_2, T_3, T_4$ at the four corners. The text says 1→2 and 3→4 are adiabatic and 2→3 and 4→1 are isochoric; the figure draws 2→3 as a horizontal line at the upper pressure $P_2$ and 4→1 at the lower pressure $P_1$, with 1→2 and 3→4 as curves. $\gamma = C_p/C_v$. Which statements are correct?
- $T_1T_3 = T_2T_4$
- The efficiency of the engine is $1 - \left(\dfrac{P_1}{P_2}\right)^{(\gamma-1)/\gamma}$
- The change in entropy over the whole cycle is zero
- $T_1T_2 = T_3T_4$

### Method 1: Shortcut, both adiabats have the same compression ratio
1. Adiabatic: $T\propto P^{(\gamma-1)/\gamma}$. Reading the figure (a Brayton cycle), 1→2 and 4→3 both run between pressures $P_1$ and $P_2$, so $\dfrac{T_2}{T_1} = \dfrac{T_3}{T_4} = \left(\dfrac{P_2}{P_1}\right)^{(\gamma-1)/\gamma}$, which gives $T_1T_3 = T_2T_4$. (a) is true.
2. Efficiency $= 1 - \dfrac{T_4 - T_1}{T_3 - T_2} = 1 - \dfrac{T_1}{T_2} = 1 - \left(\dfrac{P_1}{P_2}\right)^{(\gamma-1)/\gamma}$. (b) is true.
3. Entropy is a state function, so over any closed cycle the working gas's entropy change is zero. (c) is true. **Answer (a), (b), (c).**
4. (d) does not follow from either reading.
5. Reading the text instead (an Otto cycle with volumes $V_1 > V_2$): $T_2/T_1 = T_3/T_4 = (V_1/V_2)^{\gamma-1}$, so (a) still holds, and with $P_1$, $P_2$ the pressures at points 1 and 2, $T_1/T_2 = (P_1/P_2)^{(\gamma-1)/\gamma}$ along the adiabat 1→2, so (b) holds too. The clash between text and figure is why marks went to all.

### Sources
- [Lesson: Thermodynamics laws](/lessons/thermodynamics-laws)
- [Brayton cycle](https://en.wikipedia.org/wiki/Brayton_cycle)

## Q39 | msq | Waves · Doppler effect | a;b | m=2 neg=0 part=B
A whistle S of frequency $f$ oscillates along the $x$-axis: $x(t) = a\sin\omega t$, velocity $v(t) = v_0\cos\omega t$. An observer P sits on the $y$-axis at distance $L$ from the origin. Let $v_{PS}(t)$ be the component of the source's velocity along the line from S to P. Which options are correct?
- $v_{PS}(t) = \dfrac{\tfrac12av_0\sin2\omega t}{\sqrt{a^2\sin^2\omega t + L^2}}$
- The observed frequency equals $f$ when the source is at $x = 0$ and at $x = \pm a$
- The observed frequency equals $f$ when the source is at $x = \pm a/2$
- $v_{PS}(t) = \dfrac{\tfrac12av_0\sin2\omega t}{\sqrt{a^2 + L^2}}$

### Method 1: Shortcut, project the velocity onto the line of sight
1. The source at $(x, 0)$ sees the observer at $(0, L)$; the cosine of the angle between the $x$-axis and the line S–P has size $x/\sqrt{x^2 + L^2}$.
2. $v_{PS} = v\cdot\dfrac{x}{\sqrt{x^2 + L^2}} = \dfrac{v_0\cos\omega t\cdot a\sin\omega t}{\sqrt{a^2\sin^2\omega t + L^2}} = \dfrac{\tfrac12av_0\sin2\omega t}{\sqrt{a^2\sin^2\omega t + L^2}}$. So (a) is true and (d), which freezes the distance at its largest value, is false.
3. The heard frequency equals $f$ when $v_{PS} = 0$, i.e. $\sin2\omega t = 0$: either $\sin\omega t = 0$ ($x = 0$, where the motion is across the line of sight) or $\cos\omega t = 0$ ($x = \pm a$, where the source is momentarily at rest). **Answer (a), (b).**
4. At $x = \pm a/2$ both the speed and the projection are non-zero, so (c) is false.

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Doppler effect](https://en.wikipedia.org/wiki/Doppler_effect)

## Q40 | msq | Thermodynamics · ideal gas processes | b;c | m=2 neg=0 part=B
One mole of an ideal monatomic gas at temperature $T_0$ expands from volume $V_0$ to $2.5V_0$. Which statements are correct?
- In an isothermal process, the work done is $RT_0\ln2$
- In an isothermal process, the change in internal energy is zero
- In an isobaric process, the work done is $\tfrac32RT_0$
- In an isobaric process, the change in internal energy is $\tfrac92RT_0$

### Method 1: Shortcut, write each quantity down
1. Isothermal: $W = RT_0\ln(2.5V_0/V_0) = RT_0\ln2.5$, not $\ln2$; (a) false. $U$ depends only on $T$, so $\Delta U = 0$; (b) true.
2. Isobaric: $W = P\Delta V = P(1.5V_0) = 1.5\,RT_0$ since $PV_0 = RT_0$; (c) true.
3. Isobaric: $T$ rises to $2.5T_0$, so $\Delta U = \tfrac32R(1.5T_0) = \tfrac94RT_0$, not $\tfrac92RT_0$; (d) false. **Answer (b), (c).**

### Check it by computer
```python
import math
R, T0 = 8.314, 300.0
print(R*T0*math.log(2.5), R*T0*math.log(2))   # different: (a) false
print(1.5*R*T0, 1.5*R*1.5*T0, 4.5*R*T0)        # W, dU (isobaric), the 9/2 RT0 of (d)
```

### Sources
- [Lesson: Thermodynamics laws](/lessons/thermodynamics-laws)
- [Isobaric process](https://en.wikipedia.org/wiki/Isobaric_process)
