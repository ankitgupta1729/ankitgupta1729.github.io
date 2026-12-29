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
