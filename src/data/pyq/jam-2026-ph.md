---
id: jam-2026-ph
exam: iit-jam
year: 2026
subject: Physics
title: IIT JAM 2026, Physics (PH)
paper: https://jam.iitkgp.ac.in/docs/2026_PH_QP_AK.pdf
source: official
status: verified
key: Every answer was checked against the master answer key printed with the official JAM 2026 Physics paper (organised by IIT Bombay); the key carries no marks-to-all decisions, and all 60 answers agree with our own working.
marking: 60 questions, 100 marks, 3 hours. Section A has 30 single-answer MCQs (Q1 to Q10 carry 1 mark, minus 1/3 for a wrong answer; Q11 to Q30 carry 2 marks, minus 2/3). Section B has 10 multiple-select questions (Q31 to Q40, 2 marks, all correct options needed, no negative or partial marks). Section C has 20 numerical answers (Q41 to Q50 carry 1 mark, Q51 to Q60 carry 2 marks, no negative marks).
notes: Questions are restated in our own words with the exact data, and circuits and graphs are described in words; open the official paper for the exact wording and figures. Where a question gives no constant, standard values are used.
---

## Q1 | mcq | Optics · optical activity | b | m=1 neg=0.33 part=A
Light of wavelength 632 nm passes through 20 cm of an optically active medium, which turns the plane of polarisation by 18°. What is the magnitude of the difference between the refractive indices for left and right circularly polarised light?
- $1.81\times10^{-5}$
- $3.16\times10^{-7}$
- $3.62\times10^{-5}$
- $6.32\times10^{-7}$

### Method 1: Shortcut, Fresnel's formula for the rotation
1. Plane-polarised light is a sum of left and right circular waves. After a length $d$ their phases differ by $\dfrac{2\pi d}{\lambda}(n_L - n_R)$, and the plane turns by half of that: $\theta = \dfrac{\pi d}{\lambda}\,|n_L - n_R|$.
2. With $\theta = 18^\circ = \pi/10$: $|n_L - n_R| = \dfrac{\theta\lambda}{\pi d} = \dfrac{\lambda}{10\,d} = \dfrac{632\times10^{-9}}{10\times0.20} = 3.16\times10^{-7}$. **Answer (b).**
3. (d) is exactly twice the right value, the result of mixing up the phase difference with the rotation angle; (a) and (c) are about a hundred times too large.

### Check it by computer
```python
import math
lam, d, theta = 632e-9, 0.20, math.radians(18)
print(theta * lam / (math.pi * d))   # 3.16e-07
```

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Optical rotation](https://en.wikipedia.org/wiki/Optical_rotation)

## Q2 | mcq | Electronics · semiconductors | a | m=1 neg=0.33 part=A
In n-type silicon the fully ionised donor concentration is $10^{17}\ \text{cm}^{-3}$ and the intrinsic carrier density is $1.5\times10^{10}\ \text{cm}^{-3}$. What is the equilibrium hole concentration in $\text{cm}^{-3}$?
- $2.25\times10^{3}$
- $1.55\times10^{3}$
- $3.01\times10^{3}$
- $4.52\times10^{3}$

### Method 1: Shortcut, mass-action law
1. In equilibrium $n\,p = n_i^2$, and in this strongly doped n-type sample $n \approx N_D = 10^{17}\ \text{cm}^{-3}$.
2. $p = \dfrac{n_i^2}{N_D} = \dfrac{(1.5\times10^{10})^2}{10^{17}} = \dfrac{2.25\times10^{20}}{10^{17}} = 2.25\times10^{3}\ \text{cm}^{-3}$. **Answer (a).**
3. The other options are near misses: forgetting to square 1.5 or doubling the result does not match any physics.

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [Mass action law (electronics)](https://en.wikipedia.org/wiki/Mass_action_law_(electronics))

## Q3 | mcq | Optics · polarisation | a | m=1 neg=0.33 part=A
Two electromagnetic waves travel along $z$ with fields $\vec E_1 = \hat\imath\,A_1\cos(kz-\omega t)$ and $\vec E_2 = \hat\jmath\,A_2\sin(kz-\omega t+\phi)$, where $A_1, A_2$ are amplitudes and $\phi$ is a relative phase. For which choice is the resultant wave elliptically polarised with its semi-major axis along $\hat\imath$ or $\hat\jmath$?
- $\phi = 0$ and $A_1 \ne A_2$
- $\phi = \pi/2$ and $A_1 = A_2$
- $\phi = \pi/2$ and $A_1 \ne A_2$
- $\phi = 0$ and $A_1 = A_2$

### Method 1: Shortcut, a sine is already a cosine shifted by a quarter cycle
1. With $\phi = 0$ the two components are $A_1\cos u$ and $A_2\sin u$ ($u = kz-\omega t$): they are $90^\circ$ out of phase, so the tip traces $\dfrac{E_x^2}{A_1^2} + \dfrac{E_y^2}{A_2^2} = 1$, an ellipse whose axes lie along $x$ and $y$.
2. It is a true ellipse (not a circle) only if $A_1 \ne A_2$. **Answer (a).**
3. (d) gives $A_1 = A_2$: a circle. (b) and (c) make $\sin(u + \pi/2) = \cos u$, so both components are in phase and the wave is linearly polarised along a tilted line.

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Elliptical polarization](https://en.wikipedia.org/wiki/Elliptical_polarization)

## Q4 | mcq | Electronics · Boolean algebra | d | m=1 neg=0.33 part=A
Simplify $Y = \bar A\bar B\bar C + \bar A B\bar C + A\bar B\bar C + AB\bar C$.
- $A\bar B$
- $\bar A B\bar C$
- $\bar B C$
- $\bar C$

### Method 1: Shortcut, every term carries $\bar C$
1. Factor out $\bar C$: $Y = \bar C\,(\bar A\bar B + \bar AB + A\bar B + AB)$.
2. The bracket lists all four combinations of $A$ and $B$, so it equals 1. Hence $Y = \bar C$. **Answer (d).**
3. (b) is just one of the four terms; (a) and (c) are not even implied by $Y$ (for example (c) needs $C = 1$, where $Y = 0$).

### Check it by computer
```python
from itertools import product
ok = all(((not a and not b and not c) or (not a and b and not c) or (a and not b and not c) or (a and b and not c)) == (not c)
         for a, b, c in product([0, 1], repeat=3))
print(ok)   # True
```

### Sources
- [Lesson: Boolean algebra and K-maps](/lessons/boolean-algebra-k-maps)
- [Boolean algebra](https://en.wikipedia.org/wiki/Boolean_algebra)

## Q5 | mcq | Quantum mechanics · normalisation | c | m=1 neg=0.33 part=A
A particle is confined to $0 \le x \le 2$ and its normalised wavefunction is $\psi(x) = \sqrt{p/5}\,\bigl[1 + \cos(\pi x/2)\bigr]\sin(\pi x/2)$. Find $p$.
- 2
- 3
- 4
- 1

### Method 1: Shortcut, expand the square and use averages
1. $|\psi|^2 = \frac p5\left[\sin^2 u + 2\cos u\,\sin^2 u + \cos^2 u\,\sin^2 u\right]$ with $u = \pi x/2$, so $u$ runs from 0 to $\pi$.
2. Over $0\le x\le2$: $\int\sin^2 u\,dx = 1$ (average $\tfrac12$ times length 2).
3. $\int\cos u\,\sin^2 u\,dx = \frac{2}{\pi}\left[\frac{\sin^3 u}{3}\right]_0^{\pi} = 0$.
4. $\cos^2 u\sin^2 u = \frac14\sin^2 2u = \frac14\sin^2(\pi x)$, whose integral over length 2 is $\frac14\cdot1 = \frac14$.
5. So $\frac p5\left(1 + 0 + \frac14\right) = \frac p4 = 1$, giving $p = 4$. **Answer (c).**
6. (d) would be right only if the bracket were absent; (a) and (b) miss the $\tfrac14$ term or the cross term.

### Check it by computer
```python
import sympy as sp
x, p = sp.symbols('x p', positive=True)
psi2 = p/5 * ((1 + sp.cos(sp.pi*x/2)) * sp.sin(sp.pi*x/2))**2
print(sp.solve(sp.integrate(psi2, (x, 0, 2)) - 1, p))   # [4]
```

### Sources
- [Lesson: Particle in a box](/lessons/particle-in-a-box)
- [Normalisable wave function](https://en.wikipedia.org/wiki/Wave_function#Normalization_condition)

## Q6 | mcq | Quantum mechanics · harmonic oscillator | b | m=1 neg=0.33 part=A
A normalised state $\psi = c_0\phi_0 + c_1\phi_1$ is built from the ground state $\phi_0$ and first excited state $\phi_1$ of a simple harmonic oscillator, with both $c_0$ and $c_1$ purely imaginary. What can be said about $\langle x\rangle + i\langle p\rangle$ in this state?
- It is imaginary
- It is real
- It is zero
- It is complex with non-zero real and imaginary parts

### Method 1: Shortcut, only the cross term survives
1. Write $c_0 = i a$, $c_1 = i b$ with $a, b$ real, so $c_0^* c_1 = ab$ is real.
2. $x$ and $p$ only connect neighbouring levels, so $\langle x\rangle = 2\,\mathrm{Re}\bigl(c_0^*c_1\,x_{01}\bigr)$ and $\langle p\rangle = 2\,\mathrm{Re}\bigl(c_0^*c_1\,p_{01}\bigr)$.
3. With real eigenfunctions, $x_{01} = \sqrt{\hbar/2m\omega}$ is real while $p_{01} = i\sqrt{m\omega\hbar/2}$ is purely imaginary.
4. Hence $\langle x\rangle = 2ab\sqrt{\hbar/2m\omega}$ (real) and $\langle p\rangle = 2ab\,\mathrm{Re}(i\sqrt{m\omega\hbar/2}) = 0$. The combination is real. **Answer (b).**
5. It is zero only in the special case $ab = 0$, so (c) is not true in general; (a) and (d) would need $\langle p\rangle \ne 0$, which requires a relative phase between $c_0$ and $c_1$ that is not $0$ or $\pi$.

### Sources
- [Lesson: The quantum harmonic oscillator](/lessons/harmonic-oscillator-quantum)
- [Quantum harmonic oscillator](https://en.wikipedia.org/wiki/Quantum_harmonic_oscillator)

## Q7 | mcq | Quantum mechanics · harmonic oscillator | d | m=1 neg=0.33 part=A
The potential of a quantum harmonic oscillator changes from $\tfrac12 kx^2$ to $\tfrac12 kx^2 + 3ax$, with constants $k$ and $a$. For $a = 2$ and $k = 1$ (in suitable units), what is the change in the ground-state energy?
- $-3$
- $-6$
- $-12$
- $-18$

### Method 1: Shortcut, complete the square
1. $\tfrac12 kx^2 + 3ax = \tfrac12 k\left(x + \tfrac{3a}{k}\right)^2 - \tfrac{9a^2}{2k}$.
2. The first part is the same oscillator with its centre moved to $x = -3a/k$, which has exactly the same levels $\hbar\omega(n+\tfrac12)$.
3. So every level, the ground state included, drops by the constant $\tfrac{9a^2}{2k} = \tfrac{9\cdot4}{2\cdot1} = 18$. The change is $-18$. **Answer (d).**
4. (a), (b) and (c) come from dropping the 9 or the factor 2 when completing the square.

### Method 2: Perturbation theory agrees
1. First order: $\langle 0|3ax|0\rangle = 0$ because $x$ is odd.
2. Second order: $-\dfrac{|\langle1|3ax|0\rangle|^2}{\hbar\omega} = -\dfrac{9a^2\,\hbar/(2m\omega)}{\hbar\omega} = -\dfrac{9a^2}{2m\omega^2} = -\dfrac{9a^2}{2k}$, the exact answer again, since a linear term only shifts the parabola.

### Sources
- [Lesson: The quantum harmonic oscillator](/lessons/harmonic-oscillator-quantum)
- [Lesson: Perturbation theory](/lessons/perturbation-theory)

## Q8 | mcq | Mathematical methods · differential equations | a | m=1 neg=0.33 part=A
Solve $\dfrac{d^2y}{dt^2} + \omega^2 y = 0$ ($\omega > 0$) with $\left.\dfrac{dy}{dt}\right|_{t=0} = 1$ and $y(0) = \tfrac12$. What is $y$ at $t = \dfrac{\pi}{2\omega}$?
- $\dfrac1\omega$
- $\dfrac{2\pi}{\omega}$
- $0$
- $1$

### Method 1: Shortcut, a quarter period swaps the roles of the two conditions
1. The general solution is $y = C\cos\omega t + D\sin\omega t$. Then $y(0) = C = \tfrac12$ and $y'(0) = D\omega = 1$, so $D = 1/\omega$.
2. At $t = \pi/(2\omega)$, $\cos = 0$ and $\sin = 1$, so $y = D = \dfrac1\omega$. **Answer (a).**
3. (d) forgets to divide the slope by $\omega$; (c) is $y$ of a pure cosine; (b) is a period-like quantity, not a value of $y$.

### Check it by computer
```python
import sympy as sp
t, w = sp.symbols('t omega', positive=True)
y = sp.Function('y')
sol = sp.dsolve(y(t).diff(t, 2) + w**2*y(t), ics={y(0): sp.Rational(1, 2), y(t).diff(t).subs(t, 0): 1})
print(sp.simplify(sol.rhs.subs(t, sp.pi/(2*w))))   # 1/omega
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Harmonic oscillator](https://en.wikipedia.org/wiki/Harmonic_oscillator)

## Q9 | mcq | Electromagnetism · conservative fields | a | m=1 neg=0.33 part=A
The electrostatic potential in a plane is $V(x, y) = x^8y^9$. Find the line integral of the electric field around the square path $(0,0)\to(1,0)\to(1,1)\to(0,1)\to(0,0)$ (the figure shows this closed square, traversed anticlockwise).
- 0
- 1
- 2
- $\tfrac12$

### Method 1: Shortcut, an electrostatic field is a gradient
1. $\vec E = -\nabla V$, so $\int_a^b \vec E\cdot d\vec l = V(a) - V(b)$ depends only on the end points.
2. The path is closed (it starts and ends at the origin), so the integral is $0$. **Answer (a).**
3. The numbers 1, 2 and $\tfrac12$ come from integrating along only some sides of the square; the powers 8 and 9 are there only to tempt a long calculation.

### Check it by computer
```python
import sympy as sp
x, y, s = sp.symbols('x y s')
V = x**8 * y**9
Ex, Ey = -sp.diff(V, x), -sp.diff(V, y)
legs = [((s, 0), (1, 0)), ((1, s), (0, 1)), ((1 - s, 1), (-1, 0)), ((0, 1 - s), (0, -1))]
total = sum(sp.integrate((Ex*d[0] + Ey*d[1]).subs({x: p[0], y: p[1]}), (s, 0, 1)) for p, d in legs)
print(total)   # 0
```

### Sources
- [Lesson: From electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Conservative vector field](https://en.wikipedia.org/wiki/Conservative_vector_field)

## Q10 | mcq | Mathematical methods · determinants | b | m=1 neg=0.33 part=A
For $A = \begin{pmatrix}0&1&1\\0&0&1\\1&0&0\end{pmatrix}$, find $\det(A^{-1})$.
- 4
- 1
- $\tfrac14$
- 0

### Method 1: Shortcut, $\det(A^{-1}) = 1/\det A$
1. Expand along the first column: only the bottom entry 1 survives, with cofactor $(+1)\det\begin{pmatrix}1&1\\0&1\end{pmatrix} = 1$. So $\det A = 1$.
2. Hence $\det(A^{-1}) = 1/1 = 1$. **Answer (b).**
3. (d) would mean $A$ has no inverse at all; (a) and (c) do not match $\det A = 1$.

### Check it by computer
```python
import numpy as np
A = np.array([[0, 1, 1], [0, 0, 1], [1, 0, 0]])
print(round(np.linalg.det(np.linalg.inv(A)), 6))   # 1.0
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Determinant](https://en.wikipedia.org/wiki/Determinant)

## Q11 | mcq | Electronics · transistor biasing | d | m=2 neg=0.66 part=A
In the circuit, an npn transistor has its collector joined through $R_C = 1.2\ \text{k}\Omega$ to a $+10$ V supply, its emitter joined through $3.3\ \text{k}\Omega$ to ground, and its base tied directly to ground. What is the collector voltage $V_C$, in volts?
- 0
- 1.25
- 9.8
- 10

### Method 1: Shortcut, the base-emitter junction cannot switch on
1. The base sits at 0 V. For any emitter current the emitter would sit at or above 0 V, so $V_{BE} \le 0$: the junction is never forward biased.
2. The transistor is cut off, no collector current flows, and there is no drop across $R_C$: $V_C = 10$ V. **Answer (d).**
3. (c) assumes a small current flows; (b) and (a) assume heavy conduction or saturation, which needs $V_{BE} \approx 0.7$ V that this circuit never provides.

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [Bipolar junction transistor: regions of operation](https://en.wikipedia.org/wiki/Bipolar_junction_transistor#Regions_of_operation)

## Q12 | mcq | Classical mechanics · conservation laws | b | m=2 neg=0.66 part=A
A particle of mass $m$ moves in the potential $V(x,y,z) = -k\,\dfrac{y}{x^2+y^2+z^2}$ ($k$ constant). Which statement is correct?
- The force is central
- Angular momentum is not conserved
- Linear momentum along $y$ is conserved
- Energy is not conserved

### Method 1: Shortcut, read off the symmetries of $V$
1. $V = -k\sin\theta\sin\varphi / r$ depends on direction, not only on $r$, so the force has a sideways part: not central, (a) is false.
2. A non-central force exerts a torque about the origin, so $\vec L$ changes: (b) is true. **Answer (b).**
3. $V$ depends on $y$, so $F_y = -\partial V/\partial y \ne 0$ and $p_y$ changes: (c) is false.
4. $V$ does not depend on time, so total energy is conserved: (d) is false.

### Check it by computer
```python
import sympy as sp
x, y, z, k = sp.symbols('x y z k', real=True)
V = -k*y/(x**2 + y**2 + z**2)
F = [-sp.diff(V, s) for s in (x, y, z)]
torque_z = sp.simplify(x*F[1] - y*F[0])
print(torque_z)   # non-zero, so L_z is not conserved
```

### Sources
- [Lesson: Lagrangian and Hamiltonian mechanics](/lessons/lagrangian-hamiltonian-mechanics)
- [Noether's theorem](https://en.wikipedia.org/wiki/Noether%27s_theorem)

## Q13 | mcq | Electromagnetism · field transformations | b | m=2 neg=0.66 part=A
$(\vec E, \vec B)$ are the fields in a rest frame and $(\vec E', \vec B')$ those in a frame moving with constant velocity $\vec v_0$. Assuming the Lorentz force $\vec F = q\vec E + q\vec v\times\vec B$ is the same in both frames under a Galilean transformation, which relation holds?
- $\vec E' = \vec E$ and $\vec B' = \vec B$
- $\vec E' = \vec E + \vec v_0\times\vec B$ and $\vec B' = \vec B$
- $\vec E' = \vec E$ and $\vec v\times\vec B' = (\vec v + \vec v_0)\times\vec B$
- $\vec E' = \vec v_0\times\vec B$ and $\vec v\times\vec B' = \vec E + \vec v\times\vec B$

### Method 1: Shortcut, a charge at rest in the moving frame
1. In the moving frame the particle's velocity is $\vec v' = \vec v - \vec v_0$, and Galilean force is unchanged: $q\vec E' + q(\vec v - \vec v_0)\times\vec B' = q\vec E + q\vec v\times\vec B$ for every $\vec v$.
2. Matching the parts that grow with $\vec v$ gives $\vec B' = \vec B$; the rest gives $\vec E' - \vec v_0\times\vec B = \vec E$, so $\vec E' = \vec E + \vec v_0\times\vec B$. **Answer (b).**
3. (a) ignores that a charge moving with the frame feels $\vec v_0\times\vec B$ as an electric force; (c) and (d) do not hold for all $\vec v$.

### Sources
- [Lesson: From electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Moving magnet and conductor problem](https://en.wikipedia.org/wiki/Moving_magnet_and_conductor_problem)

## Q14 | mcq | Quantum mechanics · classical limit | d | m=2 neg=0.66 part=A
Which sketch shows the position probability density $P(x)$ of a harmonic oscillator correctly? The dashed curve is classical, the solid curve is the quantum ground state, and dotted vertical lines mark the classical turning points. The four sketches are: (A) a flat-topped classical curve that falls off at the turning points, with a bell-shaped quantum curve; (B) a classical curve that is smallest at the centre and rises at the turning points, with a narrow bell that dies away well inside the turning points; (C) the same U-shaped classical curve with a quantum curve shaped like an upside-down parabola that ends exactly at the turning points; (D) the U-shaped classical curve with a bell-shaped quantum curve whose tails spill past the turning points.
- Sketch A
- Sketch B
- Sketch C
- Sketch D

### Method 1: Shortcut, check two features
1. Classical: the particle moves slowest near the turning points, so $P_{\text{cl}}(x) = \dfrac{1}{\pi\sqrt{A^2 - x^2}}$ is smallest at the centre and blows up at $x = \pm A$. That rules out (A).
2. Quantum ground state: $P(x) \propto e^{-x^2/x_0^2}$ with $x_0 = \sqrt{\hbar/m\omega}$, and the turning points of the energy $\tfrac12\hbar\omega$ are exactly at $\pm x_0$. There the Gaussian is still $e^{-1} \approx 37\%$ of its peak, and it continues past them (tunnelling into the forbidden region).
3. (B) is too narrow, (C) stops at the turning points. Only (D) has both features. **Answer (d).**

### Sources
- [Lesson: The quantum harmonic oscillator](/lessons/harmonic-oscillator-quantum)
- [Quantum harmonic oscillator](https://en.wikipedia.org/wiki/Quantum_harmonic_oscillator)

## Q15 | mcq | Special relativity · spacetime diagrams | d | m=2 neg=0.66 part=A
Observer $\bar O(\bar t, \bar x)$ moves at constant velocity along $+x$ relative to observer $O(t, x)$ at rest. In $\bar O$'s own diagram, a light ray leaves point P on the $\bar t$ axis, travels at $45^\circ$ to point Q on the $\bar x$ axis, reflects, and travels at $45^\circ$ back to point R on the $\bar t$ axis. How does the same set of events look in $O$'s diagram? (The four options draw the tilted $\bar t$ and $\bar x$ axes inside $O$'s axes. In (D), P and R lie on the $\bar t$ axis, which is tilted to the right of the $t$ axis, Q lies on the $\bar x$ axis, which is tilted up from the $x$ axis, and both light paths are at $45^\circ$. In (A) the light path from P is not drawn starting on the $\bar t$ axis; in (B) the $\bar x$ axis is drawn along the $x$ axis; in (C) Q lies to the left of the time axes.)
- Sketch A
- Sketch B
- Sketch C
- Sketch D

### Method 1: Shortcut, what Lorentz transformations keep and change
1. Light moves at $c$ in every frame, so both light paths stay at $45^\circ$ in $O$'s diagram.
2. The moving observer's time axis ($\bar x = 0$) is the line $x = vt$, tilted right of $t$; its space axis ($\bar t = 0$) is the line $ct = (v/c)x$, tilted up from $x$, symmetric about the light line.
3. Events keep their labels: P and R have $\bar x = 0$, so they stay on the $\bar t$ axis; Q has $\bar t = 0$, so it stays on the $\bar x$ axis. Only (D) shows this. **Answer (d).**
4. (A) misplaces P, (B) leaves $\bar x$ untilted (that would be Galilean), and (C) sends the light the wrong way.

### Sources
- [Minkowski diagram](https://en.wikipedia.org/wiki/Minkowski_diagram)
- [MIT OCW 8.20: Introduction to Special Relativity](https://ocw.mit.edu/courses/8-20-introduction-to-special-relativity-january-iap-2021/)

## Q16 | mcq | Optics · total internal reflection | c | m=2 neg=0.66 part=A
A stack of thin films has, from bottom to top, layer 1 with $n_0 = 1.45$, layer 2 with $n_1 = 1.95$, layer 3 with $n_2 = 1.33$ and layer 4 with $n_0 = 1.45$. A ray in layer 1 meets the first interface at $20^\circ$ to the horizontal (the interfaces are horizontal). Which statement is correct?
- The ray emerges in layer 4 at $20^\circ$ to the horizontal
- The ray emerges in layer 4 at $56^\circ$ to the horizontal
- The ray never enters layer 3
- The ray emerges in layer 4 at $44^\circ$ to the horizontal

### Method 1: Shortcut, $n\sin\theta$ is the same in every layer
1. $20^\circ$ to the horizontal means $70^\circ$ from the normal. Snell's law across parallel layers keeps $n\sin\theta = 1.45\sin70^\circ = 1.363$.
2. In layer 2: $\sin\theta = 1.363/1.95 = 0.699$, fine.
3. In layer 3 we would need $\sin\theta = 1.363/1.33 = 1.02 > 1$: impossible, so the ray is totally reflected at the 2 to 3 interface. **Answer (c).**
4. (a) is the trap: if the ray could get through, it would indeed leave at $20^\circ$ in layer 4, but it never gets there. (b) and (d) do not keep $n\sin\theta$ constant.

### Check it by computer
```python
import math
inv = 1.45 * math.sin(math.radians(70))
for name, n in [("layer 2", 1.95), ("layer 3", 1.33)]:
    print(name, round(inv / n, 4))   # layer 3 value exceeds 1
```

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Total internal reflection](https://en.wikipedia.org/wiki/Total_internal_reflection)

## Q17 | mcq | Solid state physics · packing fraction | b | m=2 neg=0.66 part=A
A BCC lattice has one atom per lattice point. Its maximum packing fraction is closest to
- 53%
- 68%
- 74%
- 81%

### Method 1: Shortcut, atoms touch along the body diagonal
1. A BCC cube holds 2 atoms. Neighbours touch along the body diagonal: $4r = \sqrt3\,a$.
2. Fraction $= \dfrac{2\cdot\frac43\pi r^3}{a^3} = \dfrac{\sqrt3\,\pi}{8} = 0.680$, about 68%. **Answer (b).**
3. 52 to 53% is simple cubic, 74% is FCC/HCP (closest packing); 81% is not a standard lattice value.

### Check it by computer
```python
import math
print(math.sqrt(3) * math.pi / 8)   # 0.680
```

### Sources
- [Atomic packing factor](https://en.wikipedia.org/wiki/Atomic_packing_factor)
- [NPTEL: Introduction to Solid State Physics](https://nptel.ac.in/courses/115105099)

## Q18 | mcq | Electronics · op-amps | a | m=2 neg=0.66 part=A
An ideal op-amp has its inverting input fed from $V_2$ through $5R$ with a $5R$ feedback resistor to the output; its non-inverting input is fed from $V_1$ through $R$, with $R$ from that input to ground. Find $V_0$.
- $V_1 - V_2$
- $V_1 - 2V_2$
- $V_2 - V_1$
- $2(V_1 - V_2)$

### Method 1: Shortcut, a balanced difference amplifier
1. The non-inverting input is a divider: $V_+ = V_1/2$.
2. By superposition, $V_0 = \left(1 + \dfrac{5R}{5R}\right)V_+ - \dfrac{5R}{5R}V_2 = 2\cdot\dfrac{V_1}{2} - V_2 = V_1 - V_2$. **Answer (a).**
3. (c) has the sign of the inverting stage on the wrong input; (b) and (d) would need unequal resistor ratios.

### Check it by computer
```python
import sympy as sp
V1, V2, V0, R = sp.symbols('V1 V2 V0 R')
Vp = V1/2
eq = sp.Eq((V2 - Vp)/(5*R), (Vp - V0)/(5*R))   # current through input resistor equals feedback current
print(sp.solve(eq, V0)[0])   # V1 - V2
```

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [Operational amplifier applications: differential amplifier](https://en.wikipedia.org/wiki/Operational_amplifier_applications#Differential_amplifier_(difference_amplifier))

## Q19 | mcq | Quantum mechanics · uncertainty principle | b | m=2 neg=0.66 part=A
A particle of mass $10^{-20}$ kg is confined to a length of 1 nm in one dimension. Taking $\Delta x\,\Delta p_x \approx \hbar/2$ and $h = 6.64\times10^{-34}$ J s, the minimum uncertainty in its velocity, in $\mu$m/s and rounded to an integer, is
- 2
- 5
- 10
- 1

### Method 1: Shortcut, $\Delta v = \hbar/(2m\Delta x)$
1. $\hbar = h/2\pi = 1.057\times10^{-34}$ J s.
2. $\Delta v = \dfrac{1.057\times10^{-34}}{2\times10^{-20}\times10^{-9}} = 5.28\times10^{-6}$ m/s $\approx 5\ \mu$m/s. **Answer (b).**
3. (c) drops the factor 1/2 in $\hbar/2$; (a) and (d) do not follow from any form of the relation.

### Check it by computer
```python
import math
h = 6.64e-34
print(h / (2*math.pi) / (2 * 1e-20 * 1e-9) * 1e6)   # about 5.28 micrometre per second
```

### Sources
- [Lesson: Particle in a box](/lessons/particle-in-a-box)
- [Uncertainty principle](https://en.wikipedia.org/wiki/Uncertainty_principle)

## Q20 | mcq | Electromagnetism · magnetic moment | b | m=2 neg=0.66 part=A
A thin ring of mass $m$ and radius $R$ carries charge $Q$ spread uniformly, and spins with angular velocity $\omega$ about the axis through its centre perpendicular to its plane. Which statement is correct?
- The magnetic moment is $\dfrac{Q\omega R^2}{4}$
- The ratio of magnetic moment to angular momentum is $\dfrac{Q}{2m}$
- The magnetic moment is $\dfrac{Q\omega R^2}{6}$
- The ratio of magnetic moment to angular momentum is $\dfrac{Q}{m}$

### Method 1: Shortcut, current times area
1. The charge passes any point $\omega/2\pi$ times a second, so $I = \dfrac{Q\omega}{2\pi}$ and $\mu = I\pi R^2 = \dfrac{Q\omega R^2}{2}$. So (a) and (c) are wrong.
2. $L = I_{\text{ring}}\omega = mR^2\omega$, giving $\dfrac{\mu}{L} = \dfrac{Q}{2m}$. **Answer (b).**
3. (d) is twice the classical gyromagnetic ratio; it holds for no rigid classical body with charge and mass spread alike.

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Gyromagnetic ratio](https://en.wikipedia.org/wiki/Gyromagnetic_ratio)

## Q21 | mcq | Classical mechanics · oscillations | d | m=2 neg=0.66 part=A
A mass hanging from a light vertical spring stretches it by $\Delta x$, and the system oscillates with period $T = 0.2$ s. Taking $g = 9.8\ \text{m/s}^2$, find $\Delta x$ in cm, to the nearest integer.
- 2
- 3
- 4
- 1

### Method 1: Shortcut, the static stretch fixes $k/m$
1. At equilibrium $k\Delta x = mg$, so $\dfrac km = \dfrac{g}{\Delta x}$ and $T = 2\pi\sqrt{\Delta x/g}$.
2. $\Delta x = \dfrac{gT^2}{4\pi^2} = \dfrac{9.8\times0.04}{39.48} = 0.0099$ m $\approx 1$ cm. **Answer (d).**
3. (a) to (c) come from forgetting to square $T$ or dropping the $4\pi^2$ partly.

### Check it by computer
```python
import math
print(9.8 * 0.2**2 / (4 * math.pi**2) * 100)   # 0.99 cm
```

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Simple harmonic motion: mass on a spring](https://en.wikipedia.org/wiki/Simple_harmonic_motion#Mass_on_a_spring)

## Q22 | mcq | Classical mechanics · circular motion | c | m=2 neg=0.66 part=A
A particle moves round a circle at constant speed $v$ (the figure shows it going anticlockwise from P to Q, the radii to P and Q making an angle $\theta$). What is the magnitude of the change in its velocity from P to Q?
- Zero
- $v\cos\theta$
- $2v\sin\dfrac\theta2$
- $v\cos\dfrac\theta2$

### Method 1: Shortcut, two equal vectors with an angle $\theta$ between them
1. The velocity turns through the same angle $\theta$ as the radius, while its length stays $v$.
2. $|\Delta\vec v|^2 = v^2 + v^2 - 2v^2\cos\theta = 4v^2\sin^2\dfrac\theta2$, so $|\Delta\vec v| = 2v\sin\dfrac\theta2$. **Answer (c).**
3. (a) confuses speed (unchanged) with velocity (changed); (b) and (d) are projections, not the length of the difference.

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Circular motion](https://en.wikipedia.org/wiki/Circular_motion)

## Q23 | mcq | Electromagnetism · AC circuits | d | m=2 neg=0.66 part=A
A series LCR circuit has $L = 175$ mH, $C = 62.5\ \mu$F and $R = 40\ \Omega$, driven by a source of amplitude $E_0 = 50$ V at $\omega = 400$ rad/s. Which statement is correct?
- The peak voltage across the inductor is less than 50 V
- The peak voltage across the capacitor is more than 60 V
- The peak voltage across the resistor is 50 V
- The peak voltage across the capacitor equals the peak voltage across the resistor

### Method 1: Shortcut, a 3-4-5 triangle
1. $X_L = \omega L = 70\ \Omega$ and $X_C = 1/(\omega C) = 40\ \Omega$, so $Z = \sqrt{40^2 + 30^2} = 50\ \Omega$ and $I_0 = 50/50 = 1$ A.
2. Peak voltages: $V_L = 70$ V, $V_C = 40$ V, $V_R = 40$ V. So $V_C = V_R$. **Answer (d).**
3. (a) fails (70 V), (b) fails (40 V), (c) fails (40 V, not 50 V: the source voltage is shared out of phase).

### Check it by computer
```python
import math
L, C, R, w, E = 0.175, 62.5e-6, 40, 400, 50
XL, XC = w*L, 1/(w*C)
I = E / math.hypot(R, XL - XC)
print(I*XL, I*XC, I*R)   # 70 40 40
```

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [RLC circuit](https://en.wikipedia.org/wiki/RLC_circuit)

## Q24 | mcq | Mathematical methods · Fourier series | b | m=2 neg=0.66 part=A
A sawtooth $f(x)$ is drawn: on $(0, \pi)$ it falls in a straight line from $\pi/2$ to $-\pi/2$, crossing zero at $\pi/2$; at $x = \pi$ it jumps back up to $\pi/2$ and repeats, so on $(\pi, 2\pi)$ it falls again through zero at $3\pi/2$. It is expanded as $f(x) = \dfrac{a_0}{2} + \sum a_n\cos nx + \sum b_n\sin nx$. Which statement is correct?
- $a_0 = 3\pi$
- All $a_n$ are zero
- All $b_n$ are zero
- $a_0 = \dfrac{3\pi}{2}$

### Method 1: Shortcut, the function is odd
1. On one period $f(x) = \tfrac\pi2 - x$ for $0 < x < \pi$, repeated with period $\pi$. For $-\pi < x < 0$ the repeat gives $f(x) = \tfrac\pi2 - (x + \pi) = -\tfrac\pi2 - x$.
2. So $f(-x) = -f(x)$: the function is odd. All cosine coefficients vanish, $a_0$ included. **Answer (b).**
3. Hence (a) and (d) are false ($a_0 = 0$, the graph has equal area above and below), and (c) is false: an odd non-zero function needs sine terms.

### Check it by computer
```python
import sympy as sp
x, n = sp.symbols('x n', positive=True, integer=True)
f1, f2 = sp.pi/2 - x, 3*sp.pi/2 - x          # on (0, pi) and (pi, 2*pi)
a = lambda g: (sp.integrate(f1*g, (x, 0, sp.pi)) + sp.integrate(f2*g, (x, sp.pi, 2*sp.pi))) / sp.pi
print(sp.simplify(a(1)), [sp.simplify(a(sp.cos(k*x))) for k in range(1, 5)], [sp.simplify(a(sp.sin(k*x))) for k in range(1, 5)])
```

### Sources
- [Lesson: Fourier series and transforms](/lessons/fourier-series-and-transforms)
- [Fourier series](https://en.wikipedia.org/wiki/Fourier_series)

## Q25 | mcq | Mathematical methods · Taylor series | d | m=2 neg=0.66 part=A
Expand $f(x) = x^3 - \tfrac18$ about $x_0 = 1$ up to second order. In the resulting polynomial, what is the coefficient of $x$?
- $-2$
- 3
- 2
- $-3$

### Method 1: Shortcut, expand the truncated series
1. $f(1) = \tfrac78$, $f'(1) = 3$, $f''(1) = 6$, so $f \approx \tfrac78 + 3(x-1) + 3(x-1)^2$.
2. Multiply out: $3(x-1) = 3x - 3$ and $3(x-1)^2 = 3x^2 - 6x + 3$. The $x$ terms give $3x - 6x = -3x$. **Answer (d).**
3. (b) is the coefficient of $(x-1)$, not of $x$: the classic trap.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
f = x**3 - sp.Rational(1, 8)
p = sum(sp.diff(f, x, k).subs(x, 1) / sp.factorial(k) * (x - 1)**k for k in range(3))
print(sp.Poly(sp.expand(p), x).coeff_monomial(x))   # -3
```

### Sources
- [Lesson: Mean value theorem and Taylor series](/lessons/mean-value-theorem-and-taylor)
- [Taylor series](https://en.wikipedia.org/wiki/Taylor_series)

## Q26 | mcq | Mathematical methods · eigenvalues | b | m=2 neg=0.66 part=A
A $2\times2$ matrix $A$ has $\det A = -1$ and trace 1. Its eigenvalues are
- $1, 0$
- $\dfrac{1+\sqrt5}{2},\ \dfrac{1-\sqrt5}{2}$
- $\dfrac{1+\sqrt5}{4},\ \dfrac{1-\sqrt5}{4}$
- $\dfrac{\sqrt5}{2},\ 1-\dfrac{\sqrt5}{2}$

### Method 1: Shortcut, sum and product
1. The eigenvalues solve $\lambda^2 - (\text{tr})\lambda + \det = \lambda^2 - \lambda - 1 = 0$, so $\lambda = \dfrac{1\pm\sqrt5}{2}$. **Answer (b).**
2. Check: sum 1, product $\dfrac{1-5}{4} = -1$. (a) has product 0, (c) has sum $\tfrac12$, (d) has product $\tfrac{\sqrt5}{2} - \tfrac54 \ne -1$.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Eigenvalues and eigenvectors](https://en.wikipedia.org/wiki/Eigenvalues_and_eigenvectors)

## Q27 | mcq | Mathematical methods · vector calculus | a | m=2 neg=0.66 part=A
For $\vec V = xyz\,\hat k$, which statement about $\nabla\times\nabla\times\vec V$ is correct?
- It lies in the $xy$-plane
- It lies in the $yz$-plane
- It lies in the $xz$-plane
- It is along the $x$ direction

### Method 1: Shortcut, curl curl = grad div minus Laplacian
1. $\nabla\times(\nabla\times\vec V) = \nabla(\nabla\cdot\vec V) - \nabla^2\vec V$.
2. $\nabla\cdot\vec V = \partial_z(xyz) = xy$, so $\nabla(xy) = (y, x, 0)$; and $\nabla^2(xyz) = 0$.
3. The result is $y\,\hat\imath + x\,\hat\jmath$: no $z$ part, so it lies in the $xy$-plane. **Answer (a).**
4. (d) forgets the $\hat\jmath$ part; (b) and (c) would need a $z$ component, which is zero.

### Check it by computer
```python
import sympy as sp
from sympy.vector import CoordSys3D, curl
N = CoordSys3D('N')
V = N.x * N.y * N.z * N.k
print(curl(curl(V)))   # N.y*N.i + N.x*N.j
```

### Sources
- [Lesson: From electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Vector calculus identities](https://en.wikipedia.org/wiki/Vector_calculus_identities)

## Q28 | mcq | Optics · interference | d | m=2 neg=0.66 part=A
Two coherent plane waves of wavelength $\lambda$ have wavevectors $\vec k_1 = \dfrac{2\pi}{\lambda}\left(\tfrac12\hat\imath - \tfrac{\sqrt3}{2}\hat\jmath\right)$ and $\vec k_2 = \dfrac{2\pi}{\lambda}\left(-\tfrac12\hat\imath - \tfrac{\sqrt3}{2}\hat\jmath\right)$ and fall on a screen in the $xz$-plane, where they form fringes. What is the fringe width?
- $\dfrac\lambda2$
- $2\lambda$
- $\dfrac{\sqrt3\,\lambda}{2}$
- $\lambda$

### Method 1: Shortcut, the fringes follow $\vec k_1 - \vec k_2$
1. The intensity varies as $\cos^2\!\left(\tfrac12(\vec k_1 - \vec k_2)\cdot\vec r\right)$, and $\vec k_1 - \vec k_2 = \dfrac{2\pi}{\lambda}\hat\imath$, which lies in the screen.
2. Bright fringes repeat when $(\vec k_1 - \vec k_2)\cdot\vec r$ grows by $2\pi$: $\Delta x = \dfrac{2\pi}{2\pi/\lambda} = \lambda$. **Answer (d).**
3. Equivalently each beam makes $30^\circ$ with the normal, and the fringe width is $\dfrac{\lambda}{2\sin30^\circ} = \lambda$. (a) and (b) mishandle the factor 2; (c) uses the cosine instead.

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Wave interference](https://en.wikipedia.org/wiki/Wave_interference)

## Q29 | mcq | Thermodynamics · Carnot cycle | a | m=2 neg=0.66 part=A
A Carnot cycle of an ideal gas ($N$ moles) is drawn as a rectangle on a temperature–entropy diagram: A to B at temperature $T_1$ with entropy rising from $S_1$ to $S_2$ while the volume grows from $V_1$ to $V_2$; B to C straight down at $S_2$ to the cold-bath temperature $T_2$; C to D at $T_2$ back to $S_1$; D to A straight up. Which statement is correct?
- The work along AB is $W_{AB} = -NRT_1\ln\dfrac{V_2}{V_1}$
- The work along BC is $W_{BC} = 0$
- The work along CD is $W_{CD} = -NRT_1\ln\dfrac{V_2}{V_1}$
- The work along DA is $W_{DA} = 0$

### Method 1: Shortcut, read the four strokes
1. AB is an isothermal expansion at $T_1$; the work done by the gas is $NRT_1\ln(V_2/V_1)$, so the work done on the gas is $W_{AB} = -NRT_1\ln(V_2/V_1)$. This is the paper's sign convention (work done on the system). **Answer (a).**
2. BC and DA are vertical lines on a $T$–$S$ diagram, that is reversible adiabats. No heat flows, but the temperature changes, so $W = \Delta U = NC_v\Delta T \ne 0$: (b) and (d) are false.
3. CD happens at $T_2$, not $T_1$, and is a compression, so (c) has the wrong temperature (and the wrong sign).

### Sources
- [Lesson: Laws of thermodynamics](/lessons/thermodynamics-laws)
- [Carnot cycle](https://en.wikipedia.org/wiki/Carnot_cycle)

## Q30 | mcq | Classical mechanics · work and power | c | m=2 neg=0.66 part=A
An object of mass 20 kg speeds up from 2 m/s to 6 m/s in 10 s. What power, in watts, is required?
- 64
- 54
- 32
- 72

### Method 1: Shortcut, kinetic energy gained per second
1. $\Delta K = \tfrac12(20)(6^2 - 2^2) = 10\times32 = 320$ J.
2. Average power $= 320/10 = 32$ W. **Answer (c).**
3. (a) is twice the right value (forgetting the $\tfrac12$); (b) and (d) do not follow from the data.

### Check it by computer
```python
m, v1, v2, t = 20, 2, 6, 10
print(0.5 * m * (v2**2 - v1**2) / t)   # 32.0
```

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Power (physics)](https://en.wikipedia.org/wiki/Power_(physics))

## Q31 | msq | Waves · standing waves | c;d | m=2 neg=0 part=B
A stretched string along the $x$-axis vibrates as $y(x,t) = 2A\cos(kx)\sin(\omega t)$, with amplitude $A$, $k = 2\pi/\lambda$ and angular frequency $\omega$. Which statements are correct ($n$ is an integer)?
- Nodes are at $x = n\dfrac\lambda2$
- Antinodes are at $x = \left(n + \tfrac12\right)\dfrac\lambda2$
- Nodes are at $x = \left(n + \tfrac12\right)\dfrac\lambda2$
- Antinodes are at $x = n\dfrac\lambda2$

### Method 1: Shortcut, where is $\cos kx$ zero or $\pm1$?
1. Nodes: $\cos kx = 0$, so $kx = (n+\tfrac12)\pi$, that is $x = (n+\tfrac12)\dfrac\lambda2$. (c) is true.
2. Antinodes: $|\cos kx| = 1$, so $kx = n\pi$, that is $x = n\dfrac\lambda2$. (d) is true. **Answer (c), (d).**
3. (a) and (b) swap the two; they would be right for a $\sin kx$ profile, such as a string clamped at $x = 0$.

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Standing wave](https://en.wikipedia.org/wiki/Standing_wave)

## Q32 | msq | Electronics · Zener regulator | b;c | m=2 neg=0 part=B
A source $V_i$ feeds, through a series resistor $R = 220\ \Omega$, a Zener diode (reverse biased) in parallel with a load $R_L = 1.2\ \text{k}\Omega$. The Zener voltage is $V_Z = 20$ V and its maximum current is $I_{ZM} = 60$ mA. For which input voltages is the Zener diode on (regulating within its rating)?
- 20 V
- 25 V
- 35 V
- 40 V

### Method 1: Shortcut, find the window of $V_i$
1. While regulating, the load takes $I_L = 20/1200 = 16.7$ mA.
2. Lowest input: the Zener current is just zero, so $V_i = 20 + 0.22\,\text{k}\Omega\times16.7\ \text{mA} = 23.7$ V.
3. Highest input: Zener current is 60 mA, so $V_i = 20 + 0.22\times(60 + 16.7) = 36.9$ V.
4. Of the options, 25 V and 35 V lie in $23.7$ to $36.9$ V. **Answer (b), (c).**
5. At 20 V the divider gives only $20\times1200/1420 = 16.9$ V across the load, below $V_Z$, so the diode is off. At 40 V the Zener current would be about 74 mA, above its rating.

### Check it by computer
```python
R, RL, VZ, IZM = 220, 1200, 20, 0.060
IL = VZ / RL
print(VZ + R*IL, VZ + R*(IZM + IL))   # window 23.7 V to 36.9 V
```

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [Zener diode](https://en.wikipedia.org/wiki/Zener_diode)

## Q33 | msq | Classical mechanics · polar coordinates and fictitious forces | a;c | m=2 neg=0 part=B
For a particle of mass $m$ described with a rotating radial direction, the force is written $\vec F = (F_1 + F_2)\hat e_r + (F_3 + F_4)\hat e_\theta$ with $F_1 = m\ddot r$, $F_2 = -mr\dot\theta^2$, $F_3 = mr\ddot\theta$, $F_4 = 2m\dot r\dot\theta$. Which statements are correct?
- $\hat e_r$ and $\hat e_\theta$ are not constant unit vectors
- $F_1$ and $F_3$ are fictitious forces
- $F_2$ and $F_4$ are fictitious forces
- $F_1$ and $F_2$ are both zero in uniform circular motion

### Method 1: Shortcut, which terms come from the turning axes?
1. $\hat e_r$ and $\hat e_\theta$ turn as the particle moves ($\dot{\hat e}_r = \dot\theta\hat e_\theta$, $\dot{\hat e}_\theta = -\dot\theta\hat e_r$), so (a) is true.
2. $F_1$ and $F_3$ are the accelerations you would see along fixed axes. The extra terms $-mr\dot\theta^2$ and $2m\dot r\dot\theta$ exist only because the axes rotate; moved to the force side in the frame that turns with the particle they are the centrifugal and Coriolis forces. So (c) is true and (b) is false. **Answer (a), (c).**
3. In uniform circular motion $\ddot r = 0$ so $F_1 = 0$, but $F_2 = -mr\dot\theta^2 \ne 0$ (the centripetal term), so (d) is false.

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Fictitious force](https://en.wikipedia.org/wiki/Fictitious_force)

## Q34 | msq | Special relativity · spacetime intervals | d | m=2 neg=0 part=B
Events are given as $(ct, x, y, z)$. Which statements are correct?
- $(1, 0, -10, 1)$ and $(-1, 1, -9, 1)$ are space-like separated
- $(-1, 0, -9, 1)$ and $(1, 1, -10, 1)$ are space-like separated
- $(-10, 0, 1, -1)$ and $(-9, 1, -1, -1)$ are light-like separated
- $(9, -1, 1, -1)$ and $(-10, 1, 0, -1)$ are time-like separated

### Method 1: Shortcut, compute $s^2 = (c\Delta t)^2 - \Delta x^2 - \Delta y^2 - \Delta z^2$
1. (a): differences $(2, -1, -1, 0)$, $s^2 = 4 - 1 - 1 = 2 > 0$: time-like, so (a) is false.
2. (b): $(2, 1, -1, 0)$, $s^2 = 2$: time-like, false.
3. (c): $(1, 1, -2, 0)$, $s^2 = 1 - 1 - 4 = -4$: space-like, not light-like, false.
4. (d): $(19, -2, 1, 0)$, $s^2 = 361 - 4 - 1 = 356 > 0$: time-like, true. **Answer (d).**

### Check it by computer
```python
pairs = {"a": ((1,0,-10,1), (-1,1,-9,1)), "b": ((-1,0,-9,1), (1,1,-10,1)),
         "c": ((-10,0,1,-1), (-9,1,-1,-1)), "d": ((9,-1,1,-1), (-10,1,0,-1))}
for k, (p, q) in pairs.items():
    d = [u - v for u, v in zip(p, q)]
    print(k, d[0]**2 - d[1]**2 - d[2]**2 - d[3]**2)   # >0 time-like, <0 space-like, 0 light-like
```

### Sources
- [Spacetime interval](https://en.wikipedia.org/wiki/Spacetime#Spacetime_interval)
- [MIT OCW 8.20: Introduction to Special Relativity](https://ocw.mit.edu/courses/8-20-introduction-to-special-relativity-january-iap-2021/)

## Q35 | msq | Classical mechanics · phase portraits | d | m=2 neg=0 part=B
A ball of mass $m$ moves on the inverted parabola $U(x) = -\tfrac12 kx^2$; the figure shows it on the right-hand slope, moving up towards the top. With $E = \tfrac12 mv^2 + U(x)$ conserved and $E < 0$, which sketch of velocity $v$ against position $x$ is right? The sketches are: (A) an arc below the $x$-axis, bulging downward like part of an ellipse; (B) an arc above the $x$-axis, curving like part of an ellipse; (C) a horizontal straight line; (D) a curve on the right of the $v$-axis that opens to the right, crossing the $x$-axis at one point, like one branch of a hyperbola.
- Sketch A
- Sketch B
- Sketch C
- Sketch D

### Method 1: Shortcut, the energy equation is a hyperbola
1. $\tfrac12 mv^2 - \tfrac12 kx^2 = E < 0$ gives $\dfrac{x^2}{2|E|/k} - \dfrac{v^2}{2|E|/m} = 1$: a hyperbola that opens along the $x$-axis.
2. The ball starts on the right, so it stays on the branch $x \ge \sqrt{2|E|/k}$: it climbs, slows to $v = 0$ at the turning point, and rolls back. That is sketch (D). **Answer (d).**
3. (A) and (B) are ellipse-like curves, which belong to a potential well, not a hill; (C) is constant speed, which needs no force.

### Sources
- [Lesson: Lagrangian and Hamiltonian mechanics](/lessons/lagrangian-hamiltonian-mechanics)
- [Phase portrait](https://en.wikipedia.org/wiki/Phase_portrait)

## Q36 | msq | Electromagnetism · LC oscillations | a;c;d | m=2 neg=0 part=B
An LC circuit has $C = 4.0\ \mu$F. The peak voltage on the capacitor is 2 V and the peak current through the inductor is 80 mA. Which statements are correct?
- The inductance is 2.5 mH
- The oscillation frequency is 3.2 kHz
- The charge on the capacitor takes about 0.157 ms to rise from zero to its maximum
- The peak voltage across the inductor is 2.0 V

### Method 1: Shortcut, energy swaps between $C$ and $L$
1. $\tfrac12 CV_0^2 = \tfrac12 LI_0^2$ gives $L = \dfrac{CV_0^2}{I_0^2} = \dfrac{4\times10^{-6}\times4}{0.0064} = 2.5$ mH. (a) is true.
2. $\omega = 1/\sqrt{LC} = 1/\sqrt{10^{-8}} = 10^4$ rad/s, so $f = 1.59$ kHz, not 3.2 kHz: (b) is false (3.2 kHz is double).
3. Zero to maximum charge is a quarter period: $\dfrac{\pi}{2\omega} = 1.57\times10^{-4}$ s $= 0.157$ ms. (c) is true.
4. In a pure LC loop $V_L = -V_C$ at every instant, so the inductor's peak voltage is also 2.0 V. (d) is true. **Answer (a), (c), (d).**

### Check it by computer
```python
import math
C, V0, I0 = 4e-6, 2, 0.08
L = C * V0**2 / I0**2
w = 1 / math.sqrt(L * C)
print(L, w / (2*math.pi), math.pi / (2*w))   # 0.0025 H, 1591.5 Hz, 1.57e-4 s
```

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [LC circuit](https://en.wikipedia.org/wiki/LC_circuit)

## Q37 | msq | Thermodynamics · ideal gas | a | m=2 neg=0 part=B
An ideal gas has entropy $S$, molar heat capacity $C_v$, pressure $P$ and volume $V$. Which statements are true?
- Its internal energy depends only on temperature
- $S \propto \ln V$, taking $C_v$ constant
- $S = 0$
- Its internal energy depends on both temperature and pressure

### Method 1: Shortcut, Joule's law and the ideal-gas entropy
1. For an ideal gas $U = nC_vT$ depends on $T$ alone (no forces between molecules). (a) is true and (d) is false. **Answer (a).**
2. $S = nC_v\ln T + nR\ln V + S_0$. It grows with $\ln V$ but is not proportional to it (there is a $T$ term and a constant), so (b) is false.
3. $S = 0$ has no meaning for a classical ideal gas at finite temperature, so (c) is false.

### Sources
- [Lesson: Laws of thermodynamics](/lessons/thermodynamics-laws)
- [Ideal gas: entropy](https://en.wikipedia.org/wiki/Ideal_gas#Entropy)

## Q38 | msq | Electromagnetism · mutual induction | c | m=2 neg=0 part=B
Two small coaxial copper loops P (radius $R_1$) and Q (radius $R_2$) sit on the $x$-axis a distance $s$ apart, with $s \gg R_1, R_2$. Loop Q carries a steady current $I$ and moves away along the $x$-axis at speed $v$. Which statements are correct?
- The magnetic field at the centre of P is $\propto 1/s^2$
- The magnetic flux through P is $\propto 1/s^2$
- The emf induced in P is $\propto 1/s^4$
- The emf induced in P is $\propto v^2$

### Method 1: Shortcut, a small loop is a dipole
1. Far away, Q acts as a magnetic dipole $\mu = I\pi R_2^2$, whose field on its axis is $B = \dfrac{\mu_0\mu}{2\pi s^3}$, so $B \propto 1/s^3$: (a) is false.
2. P is small, so the flux is $B\pi R_1^2 \propto 1/s^3$: (b) is false.
3. $\mathcal E = \left|\dfrac{d\Phi}{dt}\right| = \left|\dfrac{d\Phi}{ds}\right|\dfrac{ds}{dt} \propto \dfrac{3}{s^4}\,v$. So $\mathcal E \propto 1/s^4$: (c) is true. **Answer (c).**
4. The same line shows $\mathcal E \propto v$, not $v^2$: (d) is false.

### Sources
- [Lesson: From electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Magnetic dipole](https://en.wikipedia.org/wiki/Magnetic_dipole)

## Q39 | msq | Electrostatics · conductors and earthing | a;c | m=2 neg=0 part=B
A charge $Q$ is spread uniformly over a sphere of radius $R$, which sits inside a concentric, earthed, conducting hollow sphere of radius $2R$. Which statements are correct?
- The charge on the inner surface of the outer sphere is $-Q$
- The flux through a closed surface lying within the material of the outer sphere is $Q/\epsilon_0$
- The charge on the outer surface of the outer sphere is zero
- The potential at radius $r$ with $R < r < 2R$ is $\dfrac{1}{4\pi\epsilon_0}\dfrac Qr$

### Method 1: Shortcut, Gauss's law inside the metal and $V = 0$ at the shell
1. The field inside the conductor is zero, so a Gaussian surface in the metal has zero flux (so (b) is false) and encloses zero charge: the inner surface carries $-Q$. (a) is true.
2. The shell is earthed and has $V = 0$; with $+Q$ and $-Q$ already enclosed, any charge on the outer surface would make its potential non-zero, so the outer surface carries nothing. (c) is true. **Answer (a), (c).**
3. Between the spheres $V(r) = \dfrac{Q}{4\pi\epsilon_0}\left(\dfrac1r - \dfrac1{2R}\right)$, which vanishes at $r = 2R$. (d) leaves out the constant, so it is false.

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Gauss's law](https://en.wikipedia.org/wiki/Gauss%27s_law)

## Q40 | msq | Thermodynamics · phase transitions | a;c;d | m=2 neg=0 part=B
Which statements are true for a first-order phase transition at temperature $T_c$ ($C_p$ is the molar heat capacity, $S$ the entropy)?
- At the transition point $C_p \to \infty$
- The derivative of the Gibbs function with respect to pressure changes continuously across the transition
- The two thermodynamic states between which the transition happens are distinct
- Entropy changes discontinuously with temperature at $T_c$

### Method 1: Shortcut, Ehrenfest's definition
1. First order means the first derivatives of $G$ jump: $S = -(\partial G/\partial T)_P$ and $V = (\partial G/\partial P)_T$ are discontinuous. So (d) is true and (b) is false.
2. A jump in $S$ at fixed $T$ is the latent heat $L = T_c\Delta S$; heat goes in with no rise in temperature, so $C_p = T(\partial S/\partial T)_P$ is infinite at $T_c$. (a) is true.
3. The two coexisting phases (say liquid and vapour) have different densities and entropies: they are distinct states. (c) is true. **Answer (a), (c), (d).**

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Phase transition: Ehrenfest classification](https://en.wikipedia.org/wiki/Phase_transition#Ehrenfest_classification)

## Q41 | num | Optics · resolving power | 1.01..1.11 | m=1 neg=0 part=C
Taking the pupil of the human eye to be 2 mm across, find the angular resolution of the eye at a wavelength of 500 nm, in minutes of arc (to two decimal places).

### Method 1: Shortcut, Rayleigh's criterion for a round aperture
1. $\theta = 1.22\dfrac{\lambda}{D} = 1.22\times\dfrac{500\times10^{-9}}{2\times10^{-3}} = 3.05\times10^{-4}$ rad.
2. One radian is $\dfrac{180\times60}{\pi} = 3437.7$ arc-minutes, so $\theta = 3.05\times10^{-4}\times3437.7 = 1.05'$. **Answer 1.05** (key range 1.01 to 1.11).
3. Leaving out the 1.22 gives 0.86', outside the range: the factor matters.

### Check it by computer
```python
import math
print(math.degrees(1.22 * 500e-9 / 2e-3) * 60)   # 1.05 arc-minutes
```

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Angular resolution](https://en.wikipedia.org/wiki/Angular_resolution)

## Q42 | num | Electromagnetism · intensity of EM waves | 273.0..276.0 | m=1 neg=0 part=C
A 10 mW laser beam is focused by a lens onto a circular spot of area $10^{-10}\ \text{m}^2$. Find the magnitude (amplitude) of the electric field in the focal plane, in kV/m, to one decimal place. Use $\epsilon_0 = 8.854\times10^{-12}\ \text{C}^2/(\text{N m}^2)$ and $c = 3\times10^8$ m/s.

### Method 1: Shortcut, $I = \tfrac12 c\epsilon_0E_0^2$
1. Intensity $I = P/A = 10^{-2}/10^{-10} = 10^8\ \text{W/m}^2$.
2. $E_0 = \sqrt{\dfrac{2I}{c\epsilon_0}} = \sqrt{\dfrac{2\times10^8}{3\times10^8\times8.854\times10^{-12}}} = 2.744\times10^5$ V/m $= 274.4$ kV/m. **Answer 274.4** (key range 273.0 to 276.0).
3. Without the factor 2 you get the rms field, 194.0 kV/m, which the key does not accept: "magnitude" here means the peak value.

### Check it by computer
```python
import math
I = 10e-3 / 1e-10
print(math.sqrt(2*I / (3e8 * 8.854e-12)) / 1e3)   # 274.4 kV/m
```

### Sources
- [Lesson: From electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Irradiance: electromagnetic waves](https://en.wikipedia.org/wiki/Irradiance)

## Q43 | num | Electronics · CMRR | 160..170 | m=1 neg=0 part=C
An op-amp has differential gain $A_d = 4000$ and CMRR $= 100$. Its inputs are $V_{i1} = 120\ \mu$V and $V_{i2} = 80\ \mu$V. Find the output voltage in mV (an integer).

### Method 1: Shortcut, differential part plus common-mode part
1. Difference $V_d = 40\ \mu$V; common mode $V_c = \tfrac12(120 + 80) = 100\ \mu$V.
2. Common-mode gain $A_c = A_d/\text{CMRR} = 40$.
3. $V_o = A_dV_d + A_cV_c = 4000\times40\ \mu\text{V} + 40\times100\ \mu\text{V} = 160 + 4 = 164$ mV. **Answer 164** (key range 160 to 170).

### Check it by computer
```python
Ad, cmrr, v1, v2 = 4000, 100, 120e-6, 80e-6
print((Ad*(v1 - v2) + Ad/cmrr*(v1 + v2)/2) * 1e3)   # 164 mV
```

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [Common-mode rejection ratio](https://en.wikipedia.org/wiki/Common-mode_rejection_ratio)

## Q44 | num | Modern physics · Bohr quantisation | 6 | m=1 neg=0 part=C
A particle of mass $10^{-20}$ kg moves on a circle of radius 1 nm with the speed that matches the average thermal energy at $10^{-6}$ K. Using Bohr's rule for angular momentum, find the quantum number of the orbit (an integer). Use $h = 6.64\times10^{-34}$ J s and $k_B = 1.38\times10^{-23}$ J/K.

### Method 1: Shortcut, thermal speed, then $mvr = nh/2\pi$
1. Average thermal kinetic energy of a free particle: $\tfrac12mv^2 = \tfrac32k_BT$, so $v = \sqrt{3k_BT/m} = \sqrt{\dfrac{3\times1.38\times10^{-23}\times10^{-6}}{10^{-20}}} = 6.43\times10^{-5}$ m/s.
2. $n = \dfrac{2\pi mvr}{h} = \dfrac{2\pi\times10^{-20}\times6.43\times10^{-5}\times10^{-9}}{6.64\times10^{-34}} = 6.09 \approx 6$. **Answer 6.**
3. Using $\tfrac12k_BT$ (one degree of freedom) would give about 3.5, not an integer the key accepts; the three-dimensional average $\tfrac32k_BT$ is meant.

### Check it by computer
```python
import math
v = math.sqrt(3 * 1.38e-23 * 1e-6 / 1e-20)
print(2*math.pi * 1e-20 * v * 1e-9 / 6.64e-34)   # 6.09
```

### Sources
- [Lesson: The hydrogen atom](/lessons/hydrogen-atom)
- [Bohr model](https://en.wikipedia.org/wiki/Bohr_model)

## Q45 | num | Thermodynamics · isothermal process | 16.5..18.5 | m=1 neg=0 part=C
One mole of an ideal gas expands reversibly and isothermally at 273 K from $1.5\times10^{-5}\ \text{m}^3$ to $1.6\times10^{-5}\ \text{m}^3$. The heat absorbed is $\alpha R$. Find $\alpha$ to one decimal place.

### Method 1: Shortcut, $Q = W$ when $T$ is fixed
1. For an ideal gas at constant $T$, $\Delta U = 0$, so $Q = W = nRT\ln\dfrac{V_f}{V_i}$.
2. $\alpha = 273\ln\dfrac{1.6}{1.5} = 273\times0.06454 = 17.6$. **Answer 17.6** (key range 16.5 to 18.5).

### Check it by computer
```python
import math
print(273 * math.log(1.6 / 1.5))   # 17.6
```

### Sources
- [Lesson: Laws of thermodynamics](/lessons/thermodynamics-laws)
- [Isothermal process](https://en.wikipedia.org/wiki/Isothermal_process)

## Q46 | num | Mathematical methods · complex numbers | -8 | m=1 neg=0 part=C
Find $(1 - i\sqrt3)^3$ (an integer).

### Method 1: Shortcut, polar form and De Moivre
1. $1 - i\sqrt3 = 2e^{-i\pi/3}$ (modulus 2, angle $-60^\circ$).
2. Cubing: $8e^{-i\pi} = -8$. **Answer $-8$.**

### Method 2: Expand directly
1. $(1 - i\sqrt3)^2 = 1 - 2i\sqrt3 - 3 = -2 - 2i\sqrt3$.
2. Multiply by $1 - i\sqrt3$: $-2 + 2i\sqrt3 - 2i\sqrt3 + 2i^2\cdot3 = -2 - 6 = -8$.

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [De Moivre's formula](https://en.wikipedia.org/wiki/De_Moivre%27s_formula)

## Q47 | num | Thermodynamics · thermal equilibrium | 709..712 | m=1 neg=0 part=C
Two systems separated by a diathermic wall obey $U_1 = \tfrac32RN_1T_1$ and $U_2 = \tfrac52RN_2T_2$, where $N_1, N_2$ are mole numbers and $T_1, T_2$ temperatures. In equilibrium the composite system has total energy $1.5\times10^3$ J. With $N_1 = 3$ and $N_2 = 2$, find $U_1$ in joules (an integer).

### Method 1: Shortcut, a diathermic wall equalises temperature
1. In equilibrium $T_1 = T_2 = T$, so $U = \left(\tfrac32\cdot3 + \tfrac52\cdot2\right)RT = 9.5\,RT = 1500$ J, giving $RT = 157.9$ J.
2. $U_1 = 4.5\,RT = 4.5\times157.9 = 710.5$ J. **Answer about 710** (key range 709 to 712).
3. Splitting the energy by moles alone (3:2) would give 900 J; the different heat capacities matter.

### Check it by computer
```python
RT = 1500 / (1.5*3 + 2.5*2)
print(1.5 * 3 * RT)   # 710.5 J
```

### Sources
- [Lesson: Laws of thermodynamics](/lessons/thermodynamics-laws)
- [Thermal equilibrium](https://en.wikipedia.org/wiki/Thermal_equilibrium)

## Q48 | num | Modern physics · photoelectric effect | 0.38..0.44 | m=1 neg=0 part=C
Light of wavelength 500 nm falls on sodium, whose threshold wavelength is 600 nm. Find the maximum kinetic energy of the emitted electrons in eV (to two decimal places). Use $h = 6.625\times10^{-34}$ J s, $c = 3\times10^8$ m/s and $e = 1.6\times10^{-19}$ C.

### Method 1: Shortcut, $K_{\max} = hc\left(\tfrac1\lambda - \tfrac1{\lambda_0}\right)$
1. $hc/e = \dfrac{6.625\times10^{-34}\times3\times10^8}{1.6\times10^{-19}} = 1242$ eV nm.
2. $K_{\max} = 1242\left(\dfrac1{500} - \dfrac1{600}\right) = 1242\times\dfrac{1}{3000} = 0.41$ eV. **Answer 0.41** (key range 0.38 to 0.44).

### Check it by computer
```python
h, c, e = 6.625e-34, 3e8, 1.6e-19
print(h*c*(1/500e-9 - 1/600e-9) / e)   # 0.414 eV
```

### Sources
- [Photoelectric effect](https://en.wikipedia.org/wiki/Photoelectric_effect)
- [OpenStax University Physics Vol. 3: Photoelectric effect](https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect)

## Q49 | num | Solid state physics · X-ray diffraction | 5.55..5.95 | m=1 neg=0 part=C
X-rays of wavelength 1 Å give a first-order Bragg peak from the (100) planes of a simple cubic crystal with lattice constant 5 Å. At what angle, in degrees (two decimal places), is the peak seen?

### Method 1: Shortcut, $2d\sin\theta = \lambda$ with $d_{100} = a$
1. For a cubic lattice $d_{hkl} = a/\sqrt{h^2+k^2+l^2}$, so $d_{100} = 5$ Å.
2. $\sin\theta = \dfrac{\lambda}{2d} = \dfrac{1}{10}$, so $\theta = 5.74^\circ$. **Answer 5.74** (key range 5.55 to 5.95).
3. The scattering angle $2\theta = 11.48^\circ$ is not what is asked.

### Check it by computer
```python
import math
print(math.degrees(math.asin(1 / (2*5))))   # 5.74
```

### Sources
- [Bragg's law](https://en.wikipedia.org/wiki/Bragg%27s_law)
- [NPTEL: Introduction to Solid State Physics](https://nptel.ac.in/courses/115105099)

## Q50 | num | Kinetic theory · rms speed | 1200 | m=1 neg=0 part=C
For hydrogen gas, at what temperature (in K) is the rms speed of the molecules twice their rms speed at 300 K?

### Method 1: Shortcut, $v_{\text{rms}} \propto \sqrt T$
1. $v_{\text{rms}} = \sqrt{3k_BT/m}$, so doubling the speed needs four times the temperature.
2. $T = 4\times300 = 1200$ K. **Answer 1200.**
3. The gas being hydrogen does not matter; 600 K (doubling $T$) is the usual slip.

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Root-mean-square speed](https://en.wikipedia.org/wiki/Root-mean-square_speed)

## Q51 | num | Classical mechanics · anharmonic oscillator | 4 | m=2 neg=0 part=C
A particle of mass $m$ moves periodically in one dimension with conserved energy $E = \tfrac12m\dot x^2 + \tfrac14kx^4$ ($k > 0$). Its period behaves as $T \propto E^{-1/n}$. Find $n$ (an integer).

### Method 1: Shortcut, scaling of amplitude and speed
1. The amplitude satisfies $\tfrac14kA^4 = E$, so $A \propto E^{1/4}$.
2. A typical speed comes from $\tfrac12mv^2 \sim E$, so $v \propto E^{1/2}$.
3. Period $\sim A/v \propto E^{1/4 - 1/2} = E^{-1/4}$, so $n = 4$. **Answer 4.**
4. Compare the ordinary spring ($x^2$ potential): there $A \propto E^{1/2}$ and the period does not depend on $E$ at all.

### Method 2: Do the integral
1. $T = 4\displaystyle\int_0^A\frac{dx}{\sqrt{(2/m)(E - kx^4/4)}}$. Put $x = Au$: $T = 4A\sqrt{\frac{m}{2E}}\displaystyle\int_0^1\frac{du}{\sqrt{1-u^4}}$.
2. The integral is a pure number, so $T \propto A\,E^{-1/2} \propto E^{-1/4}$.

### Check it by computer
```python
import math
from scipy.integrate import quad
def period(E, m=1.0, k=1.0):
    A = (4*E/k)**0.25
    f = lambda u: 1/math.sqrt(1 - u**4)
    return 4*A*math.sqrt(m/(2*E)) * quad(f, 0, 1)[0]
print(math.log(period(1.0)/period(16.0)) / math.log(16))   # 0.25, so T ~ E^(-1/4)
```

### Sources
- [Lesson: Lagrangian and Hamiltonian mechanics](/lessons/lagrangian-hamiltonian-mechanics)
- [Anharmonicity](https://en.wikipedia.org/wiki/Anharmonicity)

## Q52 | num | Gravitation · orbits and escape | 3.0..3.5 | m=2 neg=0 part=C
A spacecraft is in a circular orbit 200 km above the Earth. What is the least increase in speed, in km/s (one decimal place), that puts it on a parabolic orbit? Use $G = 6.67\times10^{-11}$ N m²/kg², Earth's mass $6\times10^{24}$ kg and radius 6400 km.

### Method 1: Shortcut, parabolic means escape speed
1. Orbit radius $r = 6600$ km. Circular speed $v_c = \sqrt{GM/r} = 7.79$ km/s.
2. A parabolic orbit has exactly zero total energy, so the speed must become the escape speed $v_e = \sqrt2\,v_c = 11.01$ km/s.
3. The cheapest way is a forward boost: $\Delta v = (\sqrt2 - 1)v_c = 3.2$ km/s. **Answer 3.2** (key range 3.0 to 3.5).
4. Using $r = 6400$ km by mistake gives 3.3 km/s, still in the range, but the radius from the centre is the right one.

### Check it by computer
```python
import math
G, M, r = 6.67e-11, 6e24, 6600e3
vc = math.sqrt(G*M/r)
print(vc, (math.sqrt(2) - 1) * vc / 1e3)   # 7787 m/s, 3.23 km/s
```

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Escape velocity](https://en.wikipedia.org/wiki/Escape_velocity)

## Q53 | num | Optics · coherence | 1.5 | m=2 neg=0 part=C
A light source of spectral linewidth $10^{10}$ Hz feeds a Michelson interferometer whose mirrors $M_1$ and $M_2$ start equidistant (distance $d_1$) from a thin beam-splitter. By what least distance $d_2$, in cm (one decimal place), must $M_1$ be moved for the fringes to vanish completely? Take $c = 3\times10^8$ m/s.

### Method 1: Shortcut, path difference equals coherence length
1. Coherence length $\ell_c = \dfrac{c}{\Delta\nu} = \dfrac{3\times10^8}{10^{10}} = 3$ cm.
2. Moving a mirror by $d$ changes the path difference by $2d$ (there and back). Fringes vanish when $2d_2 = \ell_c$, so $d_2 = 1.5$ cm. **Answer 1.5.**
3. Answering 3.0 forgets the round trip.

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Coherence length](https://en.wikipedia.org/wiki/Coherence_length)

## Q54 | num | Special relativity · time dilation | 0.992..0.997 | m=2 neg=0 part=C
Muons made high in the atmosphere live $2.2\times10^{-6}$ s in their rest frame. As seen from the ground, the least speed $v$ that lets a muon travel 6000 m is such that $v/c$ is what (three decimal places)? Take $c = 3\times10^8$ m/s.

### Method 1: Shortcut, solve for $\beta\gamma$
1. Ground distance $= v\gamma\tau = c\,(\beta\gamma)\,\tau$, so $\beta\gamma = \dfrac{6000}{3\times10^8\times2.2\times10^{-6}} = \dfrac{6000}{660} = 9.091$.
2. $\beta = \dfrac{\beta\gamma}{\sqrt{1 + (\beta\gamma)^2}} = \dfrac{9.091}{9.146} = 0.994$. **Answer 0.994** (key range 0.992 to 0.997).
3. Without time dilation the muon could go only 660 m, which is why relativity is needed here.

### Check it by computer
```python
import math
bg = 6000 / (3e8 * 2.2e-6)
print(bg / math.sqrt(1 + bg**2))   # 0.994
```

### Sources
- [Time dilation of moving particles](https://en.wikipedia.org/wiki/Time_dilation#Time_dilation_caused_by_a_relative_velocity)
- [MIT OCW 8.20: Introduction to Special Relativity](https://ocw.mit.edu/courses/8-20-introduction-to-special-relativity-january-iap-2021/)

## Q55 | num | Optics · thin-film interference | 0.61..0.71 | m=2 neg=0 part=C
Two beams, $\lambda_1 = 0.64\ \mu$m and $\lambda_2 = 0.40\ \mu$m, fall at $30^\circ$ on a thin water film ($n = 1.33$, the same for both). $\lambda_1$ is reflected as strongly as possible while $\lambda_2$ is not reflected at all. Find the least film thickness in $\mu$m (two decimal places).

### Method 1: Shortcut, match the two conditions
1. Inside the film $\sin\theta_t = \sin30^\circ/1.33 = 0.376$, so $\cos\theta_t = 0.927$ and the optical path difference is $2nt\cos\theta_t = 2.465\,t$.
2. Reflection at the top surface (air to water) adds half a wave; the bottom one does not. So a maximum needs $2nt\cos\theta_t = (m + \tfrac12)\lambda_1$ and a zero needs $2nt\cos\theta_t = m'\lambda_2$.
3. $(m + \tfrac12)(0.64) = m'(0.40)$ means $16m + 8 = 10m'$. The smallest whole-number solution is $m = 2$, $m' = 4$, path difference $1.60\ \mu$m.
4. $t = 1.60/2.465 = 0.65\ \mu$m. **Answer 0.65** (key range 0.61 to 0.71).

### Check it by computer
```python
import math
n = 1.33
ct = math.sqrt(1 - (math.sin(math.radians(30))/n)**2)
for m in range(10):
    opd = (m + 0.5) * 0.64
    if abs(opd/0.40 - round(opd/0.40)) < 1e-9:
        print(m, opd / (2*n*ct)); break   # m = 2, t = 0.649 micrometre
```

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Thin-film interference](https://en.wikipedia.org/wiki/Thin-film_interference)

## Q56 | num | Quantum mechanics · particle in a box | 0.9..1.3 | m=2 neg=0 part=C
An electron in a one-dimensional box of width $L = 10$ Å drops from the first excited state to the ground state. Find the wavelength of the emitted light in $\mu$m (one decimal place). Use $m_e = 9.1\times10^{-31}$ kg, $h = 6.625\times10^{-34}$ J s, $c = 3\times10^8$ m/s.

### Method 1: Shortcut, $E_n = n^2h^2/(8mL^2)$
1. $E_2 - E_1 = \dfrac{3h^2}{8m_eL^2} = \dfrac{3\times(6.625\times10^{-34})^2}{8\times9.1\times10^{-31}\times10^{-18}} = 1.81\times10^{-19}$ J (about 1.13 eV).
2. $\lambda = \dfrac{hc}{\Delta E} = \dfrac{1.988\times10^{-25}}{1.81\times10^{-19}} = 1.10\times10^{-6}$ m $= 1.1\ \mu$m. **Answer 1.1** (key range 0.9 to 1.3).

### Check it by computer
```python
h, me, L, c = 6.625e-34, 9.1e-31, 10e-10, 3e8
dE = 3 * h**2 / (8 * me * L**2)
print(h * c / dE * 1e6)   # 1.10 micrometre
```

### Sources
- [Lesson: Particle in a box](/lessons/particle-in-a-box)
- [Particle in a box](https://en.wikipedia.org/wiki/Particle_in_a_box)

## Q57 | num | Quantum mechanics · uncertainty and diffraction | 6.6..7.4 | m=2 neg=0 part=C
An electron accelerated through 200 V passes through a slit 1.0 nm wide, normal to its path. With $\Delta x\,\Delta p_x \approx \hbar/2$ and $\hbar = 1.054\times10^{-34}$ J s, the largest scattering angle after the slit is $\alpha\times10^{-3}$ rad. Find $\alpha$ to the nearest integer.

### Method 1: Shortcut, angle = sideways momentum / forward momentum
1. Forward momentum: $p = \sqrt{2m_eeV} = \sqrt{2\times9.1\times10^{-31}\times1.6\times10^{-19}\times200} = 7.63\times10^{-24}$ kg m/s (standard electron mass and charge).
2. Sideways spread: $\Delta p_x = \dfrac{\hbar}{2\Delta x} = \dfrac{1.054\times10^{-34}}{2\times10^{-9}} = 5.27\times10^{-26}$ kg m/s.
3. $\theta \approx \Delta p_x/p = 6.9\times10^{-3}$ rad, so $\alpha \approx 7$. **Answer 7** (key range 6.6 to 7.4).

### Check it by computer
```python
import math
p = math.sqrt(2 * 9.1e-31 * 1.6e-19 * 200)
print(1.054e-34 / (2 * 1e-9) / p * 1e3)   # 6.9
```

### Sources
- [Lesson: Particle in a box](/lessons/particle-in-a-box)
- [Uncertainty principle](https://en.wikipedia.org/wiki/Uncertainty_principle)

## Q58 | num | Electrostatics · potential in a uniform field | 34.5..35.5 | m=2 neg=0 part=C
A uniform electric field of 70 V/m points at $60^\circ$ to the positive $x$-axis. Point P is at $(2, 0)$ m and point Q at $(0, \sqrt3)$ m. Find the potential difference between P and Q in volts (one decimal place).

### Method 1: Shortcut, $\Delta V = -\vec E\cdot\Delta\vec r$
1. $\hat E = (\cos60^\circ, \sin60^\circ) = (\tfrac12, \tfrac{\sqrt3}{2})$ and $\vec r_P - \vec r_Q = (2, -\sqrt3)$.
2. $\vec E\cdot(\vec r_P - \vec r_Q) = 70\left(1 - \tfrac32\right) = -35$ V.
3. $V_P - V_Q = -\vec E\cdot(\vec r_P - \vec r_Q) = 35.0$ V: P is at the higher potential. **Answer 35.0.**
4. Projecting each point on the field line: P sits 1 m along the field from the origin and Q sits 1.5 m along it, so Q is 0.5 m further downstream, and $70\times0.5 = 35$ V.

### Check it by computer
```python
import math
E = (70*math.cos(math.radians(60)), 70*math.sin(math.radians(60)))
P, Q = (2, 0), (0, math.sqrt(3))
print(-(E[0]*(P[0]-Q[0]) + E[1]*(P[1]-Q[1])))   # 35.0
```

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Electric potential](https://en.wikipedia.org/wiki/Electric_potential)

## Q59 | num | Experimental physics · error analysis | 5 | m=2 neg=0 part=C
For a simple pendulum, 100 oscillations take 80 s on a stopwatch with least count 1 s, and $g$ is known to within 2.5%. What is the percentage error in the length of the pendulum (an integer)?

### Method 1: Shortcut, relative errors add with their powers
1. $T = 2\pi\sqrt{l/g}$ gives $l = \dfrac{gT^2}{4\pi^2}$, so $\dfrac{\Delta l}{l} = \dfrac{\Delta g}{g} + 2\dfrac{\Delta T}{T}$.
2. The time error is $1/80 = 1.25\%$ (the same for 100 periods as for one).
3. $\dfrac{\Delta l}{l} = 2.5\% + 2\times1.25\% = 5\%$. **Answer 5.**
4. Forgetting the power 2 gives 3.75%. Timing 100 swings instead of one is exactly what keeps the 1 s least count down to 1.25%.

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Propagation of uncertainty](https://en.wikipedia.org/wiki/Propagation_of_uncertainty)

## Q60 | num | Quantum mechanics · expectation of energy | 0.75 | m=2 neg=0 part=C
A particle of mass $m$ in $V(x) = \tfrac12kx^2$ has the normalised wavefunction $\psi = \sum_{n=0}^\infty(\sqrt2)^{-(n+1)}\phi_n(x)$, where $\phi_n$ are the oscillator eigenstates. Find the energy of this state (its expectation value) in units of $\dfrac h\pi\sqrt{\dfrac km}$, to two decimal places. You may use $\sum_{n=0}^\infty a^{-n} = \dfrac{a}{a-1}$ for $a > 1$.

### Method 1: Shortcut, a geometric distribution of levels
1. $|c_n|^2 = 2^{-(n+1)}$, which adds to 1, as it should.
2. $\langle E\rangle = \hbar\omega\left(\langle n\rangle + \tfrac12\right)$ with $\langle n\rangle = \sum n\,2^{-(n+1)} = 1$ (the mean of this geometric distribution). So $\langle E\rangle = \tfrac32\hbar\omega$.
3. In the requested unit, $\dfrac h\pi\sqrt{\dfrac km} = 2\hbar\omega$. Hence $\langle E\rangle = \dfrac{3/2}{2} = 0.75$ units. **Answer 0.75.**
4. The trap is answering 1.5: that is the energy in units of $\hbar\omega$, not of $\frac{h}{\pi}\sqrt{k/m}$.

### Check it by computer
```python
from fractions import Fraction
mean_n = sum(Fraction(n, 2**(n+1)) for n in range(200))
E_hbar_omega = mean_n + Fraction(1, 2)
print(float(E_hbar_omega / 2))   # 0.75
```

### Sources
- [Lesson: The quantum harmonic oscillator](/lessons/harmonic-oscillator-quantum)
- [Quantum harmonic oscillator](https://en.wikipedia.org/wiki/Quantum_harmonic_oscillator)
