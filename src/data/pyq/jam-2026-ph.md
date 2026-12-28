---
id: jam-2026-ph
exam: iit-jam
year: 2026
subject: Physics
title: IIT JAM 2026, Physics (PH)
paper: https://jam.iitkgp.ac.in/docs/2026_PH_QP_AK.pdf
source: official
status: verified
key: Every answer was checked against the master answer key printed with the official JAM 2026 Physics paper (organised by IIT Bombay); the key carries no marks-to-all decisions.
marking: 60 questions, 100 marks, 3 hours. Section A has 30 single-answer MCQs (Q1 to Q10 carry 1 mark, minus 1/3 for a wrong answer; Q11 to Q30 carry 2 marks, minus 2/3). Section B has 10 multiple-select questions (Q31 to Q40, 2 marks, all correct options needed, no negative or partial marks). Section C has 20 numerical answers (Q41 to Q50 carry 1 mark, Q51 to Q60 carry 2 marks, no negative marks).
notes: Questions are restated in our own words with the exact data, and circuits and graphs are described in words; open the official paper for the exact wording and figures.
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
Observer $\bar O(\bar t, \bar x)$ moves at constant velocity along $+x$ relative to observer $O(t, x)$ at rest. In $\bar O$'s own diagram, a light ray leaves point P on the $\bar t$ axis, travels at $45^\circ$ to point Q on the $\bar x$ axis, reflects, and travels at $45^\circ$ back to point R on the $\bar t$ axis. How does the same set of events look in $O$'s diagram? (The four options draw the tilted $\bar t$ and $\bar x$ axes inside $O$'s axes. In (D), P and R lie on the $\bar t$ axis, which is tilted to the right of the $t$ axis, Q lies on the $\bar x$ axis, which is tilted up from the $x$ axis, and both light paths are at $45^\circ$. In (A) P sits on $O$'s own $t$ axis instead; in (B) the $\bar x$ axis is drawn along the $x$ axis; in (C) Q lies to the left of the time axes.)
- Sketch A
- Sketch B
- Sketch C
- Sketch D

### Method 1: Shortcut, what Lorentz transformations keep and change
1. Light moves at $c$ in every frame, so both light paths stay at $45^\circ$ in $O$'s diagram.
2. The moving observer's time axis ($\bar x = 0$) is the line $x = vt$, tilted right of $t$; its space axis ($\bar t = 0$) is the line $ct = (v/c)x$, tilted up from $x$, symmetric about the light line.
3. Events keep their labels: P and R have $\bar x = 0$, so they stay on the $\bar t$ axis; Q has $\bar t = 0$, so it stays on the $\bar x$ axis. Only (D) shows this. **Answer (d).**
4. (A) puts P on the wrong axis, (B) leaves $\bar x$ untilted (that would be Galilean), and (C) sends the light the wrong way.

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
3. (c) uses $\hbar$ without the 1/2; (d) and (a) come from using $h$ or $4\pi$ in the wrong place.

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
