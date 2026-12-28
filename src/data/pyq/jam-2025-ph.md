---
id: jam-2025-ph
exam: iit-jam
year: 2025
subject: Physics
title: IIT JAM 2025, Physics (PH)
paper: https://jam2025.iitd.ac.in/jam2025/PH_QP.pdf
source: official
status: verified
key: Every answer was checked against the Final Answer Key for PH published by IIT Delhi, the organising institute of JAM 2025 (https://jam2025.iitd.ac.in/jam2025/PH_FinalKey.pdf). The key has no marks-to-all decisions; where our reading of a question differs from the key, the official answer is kept and the difference is explained.
marking: 60 questions, 100 marks, 3 hours. Section A has 30 single-answer MCQs (Q1 to Q10 carry 1 mark, minus 1/3 for a wrong answer; Q11 to Q30 carry 2 marks, minus 2/3). Section B has 10 multiple-select questions (Q31 to Q40, 2 marks, all correct options needed, no negative or partial marks). Section C has 20 numerical answers (Q41 to Q50 carry 1 mark, Q51 to Q60 carry 2 marks, no negative marks).
notes: Questions are restated in our own words with the exact data; circuits, graphs and other figures are described in words. Open the official paper for the exact wording and figures. Where a question gives no constant, standard values are used.
---

## Q1 | mcq | Mathematical methods · divergence theorem | c | m=1 neg=0.33 part=A
A volume $V$ is enclosed by a closed surface $S$ with outward unit normal $\hat n$. With $\mathbf r = x\hat\imath + y\hat\jmath + z\hat k$, find $\dfrac19\oint_S \mathbf r\cdot\hat n\,dS$.
- $V$
- $3V$
- $V/3$
- $V/9$

### Method 1: Shortcut, divergence of the position vector is 3
1. By the divergence theorem, $\oint_S \mathbf r\cdot\hat n\,dS = \int_V \nabla\cdot\mathbf r\,dV$.
2. $\nabla\cdot\mathbf r = \partial_x x + \partial_y y + \partial_z z = 3$, so the surface integral is $3V$.
3. Dividing by 9 gives $3V/9 = V/3$. **Answer (c).**
4. (b) forgets the factor $\tfrac19$; (a) and (d) use a divergence of 9 or 1 instead of 3.

### Check it by computer
```python
# check on a unit cube [0,1]^3: flux of r through its six faces
# only the faces x=1, y=1, z=1 contribute (r.n = 1 there, area 1 each)
flux = 3 * 1.0
V = 1.0
print(flux / 9, V / 3)   # 0.333... 0.333...
```

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Divergence theorem](https://en.wikipedia.org/wiki/Divergence_theorem)

## Q2 | mcq | Classical mechanics · collisions | a | m=1 neg=0.33 part=A
Two point particles of masses $m_1$ and $m_2$ approach each other at right angles: $m_1$ moves along $+x$ with speed $v_1$ and $m_2$ moves along $-y$ with speed $v_2$. After an elastic collision they move apart at right angles: $m_2$ along $+x$ with speed $v_2'$ and $m_1$ along $-y$ with speed $v_1'$ (this is the figure in the paper). Find $v_2'/v_1'$.
- $\dfrac{m_1^2 v_1}{m_2^2 v_2}$
- $\dfrac{m_1 v_1}{m_2 v_2}$
- $\dfrac{m_1^2 v_2}{m_2^2 v_1}$
- $\dfrac{m_1 v_2}{m_2 v_1}$

### Method 1: Shortcut, conserve each momentum component separately
1. $x$-momentum: before, only $m_1$ moves along $x$; after, only $m_2$ does. So $m_1 v_1 = m_2 v_2'$, giving $v_2' = m_1 v_1/m_2$.
2. $y$-momentum: before, only $m_2$ moves along $y$; after, only $m_1$ does. So $m_2 v_2 = m_1 v_1'$, giving $v_1' = m_2 v_2/m_1$.
3. Divide: $\dfrac{v_2'}{v_1'} = \dfrac{m_1 v_1/m_2}{m_2 v_2/m_1} = \dfrac{m_1^2 v_1}{m_2^2 v_2}$. **Answer (a).**
4. (b) drops one factor of the mass ratio (it divides momenta, not speeds); (c) and (d) swap $v_1$ and $v_2$. The elastic condition is not needed for the ratio.

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Elastic collision](https://en.wikipedia.org/wiki/Elastic_collision)

## Q3 | mcq | Mathematical methods · vector fields | a | m=1 neg=0.33 part=A
Which sketch shows the vector field $\mathbf A = y\,\hat\imath$? The four options are arrow plots in the $xy$-plane, all with horizontal arrows. In words:
- Above the $x$-axis every arrow points to $+x$, below it every arrow points to $-x$, and the arrows get longer the farther they are from the $x$-axis
- Above the axis arrows point left for $x<0$ and right for $x>0$; below the axis the reverse
- Above the $x$-axis every arrow points to $-x$, below it every arrow points to $+x$, longer farther from the axis
- Above the axis arrows point right for $x<0$ and left for $x>0$; below the axis the reverse

### Method 1: Shortcut, read the field at a few points
1. $\mathbf A = y\,\hat\imath$ is always horizontal, and its size $|y|$ does not depend on $x$, so the picture must look the same on both sides of the $y$-axis. That rules out (b) and (d).
2. For $y>0$ the field points along $+\hat\imath$; for $y<0$ along $-\hat\imath$; on the $x$-axis it vanishes, and its length grows with $|y|$.
3. That is plot (a). **Answer (a).**
4. (c) is the field $-y\,\hat\imath$; (b) and (d) depend on the sign of $x$, which $y\hat\imath$ does not.

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Vector field](https://en.wikipedia.org/wiki/Vector_field)

## Q4 | mcq | Optics · refraction | a | m=1 neg=0.33 part=A
Two parallel rays in air fall at $45^\circ$ on a block made of flat parallel layers. Ray 1 crosses medium P ($n_P = \sqrt3$), then a 1 cm layer of air, then medium Q ($n_Q = \sqrt2$); ray 2 crosses P and then Q directly. Each of P and Q is 2 cm thick, and both rays leave into air below. What is the angle (in radians) between the two rays after they leave?
- $0$
- $\tan^{-1}\sqrt{3/2}$
- $\tan^{-1}\sqrt{2/3}$
- $\tan^{-1}\sqrt{1/3}$

### Method 1: Shortcut, $n\sin\theta$ is the same in every parallel layer
1. At every flat boundary Snell's law keeps $n\sin\theta$ unchanged, and all the boundaries here are parallel.
2. Each ray starts in air with $n\sin\theta = \sin45^\circ$ and ends in air, so each leaves at $45^\circ$ again, whatever layers it crossed.
3. Both rays leave parallel to their original direction, so they are parallel to each other (only shifted sideways). The angle between them is 0. **Answer (a).**
4. The other options are angles one gets by comparing directions inside P or Q, not after the rays have returned to air.

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Snell's law](https://en.wikipedia.org/wiki/Snell%27s_law)

## Q5 | mcq | Electrostatics · Gauss's law | d | m=1 neg=0.33 part=A
A point charge $q$ sits at the centre of the square base of a pyramid (four identical slanted faces). What is the net outward electric flux through one slanted face?
- $q/\varepsilon_0$
- $q/(2\varepsilon_0)$
- $q/(4\varepsilon_0)$
- $q/(8\varepsilon_0)$

### Method 1: Shortcut, symmetry halves and then quarters the flux
1. The charge lies in the plane of the base. Imagine a mirror-image pyramid below the base: the two pyramids together enclose $q$, so their total flux is $q/\varepsilon_0$.
2. The base plane itself carries no flux (the field of $q$ is radial and lies along that plane), and by symmetry the upper half-space gets half: $q/(2\varepsilon_0)$ through the four slanted faces.
3. The four slanted faces are identical, so each gets $\dfrac{q}{8\varepsilon_0}$. **Answer (d).**
4. (a) is the flux through a closed surface around the whole charge; (b) is the total through all four faces; (c) forgets that only half the flux goes upward.

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Gauss's law](https://en.wikipedia.org/wiki/Gauss%27s_law)

## Q8 | mcq | Nuclear physics · radioactive chains | a | m=1 neg=0.33 part=A
Nuclide A decays to B (decay constant $\lambda_A$) and B decays to C (decay constant $\lambda_B$), with B's half-life shorter than A's. Given $N_B(t) = \dfrac{\lambda_A}{\lambda_B - \lambda_A}(N_A)_0\left(e^{-\lambda_A t} - e^{-\lambda_B t}\right)$, find $N_B/N_A$ for $t \gg (T_{1/2})_A$.
- $\dfrac{\lambda_A}{\lambda_B - \lambda_A}$
- $\dfrac{\lambda_B}{\lambda_A}$
- $\dfrac{\lambda_A}{\lambda_B}$
- $\dfrac{\lambda_B}{\lambda_B - \lambda_A}$

### Method 1: Shortcut, transient equilibrium
1. Since B lives shorter, $\lambda_B > \lambda_A$, so at late times $e^{-\lambda_B t}$ is negligible next to $e^{-\lambda_A t}$.
2. Then $N_B \approx \dfrac{\lambda_A}{\lambda_B - \lambda_A}(N_A)_0 e^{-\lambda_A t}$, and $N_A = (N_A)_0 e^{-\lambda_A t}$.
3. Ratio: $\dfrac{N_B}{N_A} = \dfrac{\lambda_A}{\lambda_B - \lambda_A}$, a constant (transient equilibrium). **Answer (a).**
4. (c) is the secular-equilibrium result, valid only when $\lambda_B \gg \lambda_A$; (b) and (d) are not limits of the given formula.

### Check it by computer
```python
import math
lA, lB, t = 0.1, 0.5, 200.0
NB = lA/(lB - lA) * (math.exp(-lA*t) - math.exp(-lB*t))
NA = math.exp(-lA*t)
print(NB/NA, lA/(lB - lA))   # both 0.25
```

### Sources
- [Radioactive decay chains](https://en.wikipedia.org/wiki/Radioactive_decay#Chain-decay_processes)
- [Bateman equation](https://en.wikipedia.org/wiki/Bateman_equation)

## Q9 | mcq | Quantum mechanics · de Broglie waves | b | m=1 neg=0.33 part=A
For a free non-relativistic particle, what is the ratio of its phase velocity to its group velocity?
- 2
- $1/2$
- 1
- $1/4$

### Method 1: Shortcut, $\omega \propto k^2$
1. With $E = \hbar\omega$ and $p = \hbar k$, the free-particle relation $E = p^2/2m$ gives $\omega = \hbar k^2/2m$.
2. Phase velocity $v_p = \omega/k = \hbar k/2m$; group velocity $v_g = d\omega/dk = \hbar k/m$.
3. $v_p/v_g = 1/2$. **Answer (b).**
4. (a) is the inverse ratio; (c) holds only for a non-dispersive wave such as light in vacuum.

### Sources
- [Lesson: Particle in a box](/lessons/particle-in-a-box)
- [Group velocity](https://en.wikipedia.org/wiki/Group_velocity)

## Q13 | mcq | Mathematical methods · linear systems | b | m=2 neg=0.66 part=A
The homogeneous system $x + my + az = 0$, $2x + ay + mz = 0$, $ax + 2y - z = 0$ (with $m$ and $a$ non-zero constants) has a non-trivial solution when
- $m^2 - a^2 = 3$
- $m^2 - a^2 = -3$
- $a^2 - 2m^2 = -3$
- $m^2 - 2a^2 = 3$

### Method 1: Shortcut, set the determinant to zero
1. A homogeneous system has a non-zero solution exactly when its coefficient determinant vanishes.
2. $\begin{vmatrix}1 & m & a\\ 2 & a & m\\ a & 2 & -1\end{vmatrix} = 1(-a - 2m) - m(-2 - ma) + a(4 - a^2) = -a - 2m + 2m + m^2a + 4a - a^3$.
3. This simplifies to $a\,(m^2 - a^2 + 3)$. With $a \ne 0$ we need $m^2 - a^2 = -3$. **Answer (b).**
4. (a) is the usual sign slip in the cofactor expansion; (c) and (d) do not come from this determinant.

### Check it by computer
```python
import sympy as sp
m, a = sp.symbols('m a')
M = sp.Matrix([[1, m, a], [2, a, m], [a, 2, -1]])
print(sp.factor(M.det()))   # a*(-a**2 + m**2 + 3)
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Homogeneous system of linear equations](https://en.wikipedia.org/wiki/System_of_linear_equations#Homogeneous_systems)

## Q14 | mcq | Mathematical methods · complex numbers | b | m=2 neg=0.66 part=A
If $\left(\dfrac{1-i}{1+i}\right)^{n/2} = -1$ with $i = \sqrt{-1}$, a possible value of $n$ is
- 2
- 4
- 6
- 8

### Method 1: Shortcut, the ratio is just $-i$
1. $\dfrac{1-i}{1+i} = \dfrac{(1-i)^2}{(1+i)(1-i)} = \dfrac{-2i}{2} = -i = e^{-i\pi/2}$.
2. So $(-i)^{n/2} = e^{-i\pi n/4}$, which equals $-1$ when $n\pi/4$ is an odd multiple of $\pi$, that is $n = 4, 12, 20, \dots$
3. Among the options only $n = 4$ works: $(-i)^2 = -1$. **Answer (b).**
4. $n = 2$ gives $-i$, $n = 6$ gives $(-i)^3 = i$, and $n = 8$ gives $(-i)^4 = 1$.

### Check it by computer
```python
z = (1 - 1j) / (1 + 1j)
for n in (2, 4, 6, 8):
    print(n, z ** (n // 2))   # only n=4 gives (-1+0j)
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Euler's formula](https://en.wikipedia.org/wiki/Euler%27s_formula)

## Q15 | mcq | Mathematical methods · Jacobians | d | m=2 neg=0.66 part=A
Let $u = \tfrac12(x^2 - y^2)$ and $v = xy$, and let $(r, \theta)$ be plane polar coordinates. Find $\left|\dfrac{\partial(u, v)}{\partial(r, \theta)}\right|$.
- $r$
- $1/r$
- $r^2$
- $r^3$

### Method 1: Shortcut, chain rule for Jacobians
1. $\dfrac{\partial(u,v)}{\partial(r,\theta)} = \dfrac{\partial(u,v)}{\partial(x,y)}\cdot\dfrac{\partial(x,y)}{\partial(r,\theta)}$.
2. $\dfrac{\partial(u,v)}{\partial(x,y)} = \begin{vmatrix} x & -y\\ y & x\end{vmatrix} = x^2 + y^2 = r^2$.
3. The polar Jacobian is $\dfrac{\partial(x,y)}{\partial(r,\theta)} = r$. The product is $r^3$. **Answer (d).**
4. (a) is only the polar factor; (c) is only the $(u,v)$-to-$(x,y)$ factor.

### Method 2: Go straight to polar form
1. In polar form $u = \tfrac12 r^2\cos2\theta$ and $v = \tfrac12 r^2\sin2\theta$.
2. $u_r = r\cos2\theta$, $u_\theta = -r^2\sin2\theta$, $v_r = r\sin2\theta$, $v_\theta = r^2\cos2\theta$.
3. $u_r v_\theta - u_\theta v_r = r^3\cos^2 2\theta + r^3\sin^2 2\theta = r^3$.

### Check it by computer
```python
import sympy as sp
r, t = sp.symbols('r theta', positive=True)
x, y = r*sp.cos(t), r*sp.sin(t)
u, v = (x**2 - y**2)/2, x*y
J = sp.Matrix([[sp.diff(u, r), sp.diff(u, t)], [sp.diff(v, r), sp.diff(v, t)]]).det()
print(sp.simplify(J))   # r**3
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Jacobian matrix and determinant](https://en.wikipedia.org/wiki/Jacobian_matrix_and_determinant)

## Q16 | mcq | Gravitation · circular orbits | b | m=2 neg=0.66 part=A
Three equal masses $M$ sit at the corners of an equilateral triangle of side $d$ and attract each other by gravity. The triangle rotates with angular velocity $\omega$ about the perpendicular axis through its centre of mass, keeping its side $d$. Find $\omega$.
- $\sqrt{2GM/d^3}$
- $\sqrt{3GM/d^3}$
- $\sqrt{GM/(3d^3)}$
- $\sqrt{GM/d^3}$

### Method 1: Shortcut, net pull towards the centre supplies $M\omega^2 R$
1. Each mass feels two pulls of size $GM^2/d^2$ at $60^\circ$ to each other. Their sum points to the centre and has size $2\,\dfrac{GM^2}{d^2}\cos30^\circ = \sqrt3\,\dfrac{GM^2}{d^2}$.
2. The distance from a corner to the centre is $R = d/\sqrt3$.
3. $M\omega^2 \dfrac{d}{\sqrt3} = \sqrt3\dfrac{GM^2}{d^2}$ gives $\omega^2 = \dfrac{3GM}{d^3}$. **Answer (b).**
4. (d) comes from one pull $GM^2/d^2$ with radius $d$; (a) adds the two pulls without the $\cos30^\circ$ and again uses radius $d$; (c) puts the factor 3 upside down.

### Check it by computer
```python
import math
G = M = d = 1.0
F = 2 * G*M*M/d**2 * math.cos(math.radians(30))
R = d / math.sqrt(3)
print(math.sqrt(F / (M*R)), math.sqrt(3*G*M/d**3))   # equal
```

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Lagrange's equilateral solution of the three-body problem](https://en.wikipedia.org/wiki/Three-body_problem#Lagrangian_points)

## Q18 | mcq | Classical mechanics · variable mass | a | m=2 neg=0.66 part=A
A long chain of uniform mass per unit length $\rho$ lies on the ground. Its top end is pulled straight up at a constant speed $v$ by a force $F$. What is $F$ when the top end is at height $H$ ($g$ is the acceleration due to gravity)?
- $\rho(gH + v^2)$
- $\rho(gH + 2v^2)$
- $\rho(2gH + v^2)$
- $\rho^2(gH + v^2)$

### Method 1: Shortcut, weight held up plus momentum fed in
1. The lifted part has mass $\rho H$ and moves at constant speed, so part of $F$ just balances its weight: $\rho g H$.
2. Each second a length $v$ of chain (mass $\rho v$) is jerked from rest to speed $v$; that needs a momentum supply $\rho v\cdot v = \rho v^2$ per second.
3. $F = \rho gH + \rho v^2 = \rho(gH + v^2)$. **Answer (a).**
4. (b) double-counts the momentum term (it would come from an energy argument that ignores the loss in the jerk); (d) has the wrong units.

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Variable-mass system](https://en.wikipedia.org/wiki/Variable-mass_system)

## Q19 | mcq | Optics · double-slit diffraction | a | m=2 neg=0.66 part=A
In a Fraunhofer two-slit pattern each slit is 0.1 mm wide and the slits are 0.8 mm apart (centre to centre). How many interference minima lie between the first diffraction minima on the two sides of the central maximum?
- 16
- 18
- 8
- 9

### Method 1: Shortcut, count half-integer orders inside the envelope
1. Interference minima sit at $d\sin\theta = (m + \tfrac12)\lambda$; the first diffraction minima sit at $a\sin\theta = \pm\lambda$, that is $d\sin\theta = \pm(d/a)\lambda = \pm 8\lambda$.
2. We need $|m + \tfrac12| < 8$, so $m + \tfrac12 = \pm\tfrac12, \pm\tfrac32, \dots, \pm\tfrac{15}{2}$.
3. That is 8 values on each side: 16 minima. **Answer (a).**
4. (c) counts one side only. Counting bright fringes instead gives 15 (orders $-7$ to $7$, the order $\pm8$ being missing), which is not an option.

### Check it by computer
```python
d_over_a = 0.8 / 0.1
print(sum(1 for m in range(-20, 20) if abs(m + 0.5) < d_over_a))   # 16
```

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Double-slit experiment](https://en.wikipedia.org/wiki/Double-slit_experiment)

## Q20 | mcq | Waves · Lissajous figures | a | m=2 neg=0.66 part=A
Two perpendicular simple harmonic motions, $y_1 = a\cos2\omega t$ and $y_2 = b\cos(\omega t + \phi)$ ($a$, $b$, $\omega$ constants), are superposed with $\phi = \pi$. The resultant path is
- a parabola
- a hyperbola
- an ellipse
- a circle

### Method 1: Shortcut, double-angle formula
1. With $\phi = \pi$, $y_2 = -b\cos\omega t$, so $\cos\omega t = -y_2/b$.
2. $y_1 = a\cos2\omega t = a(2\cos^2\omega t - 1) = a\left(\dfrac{2y_2^2}{b^2} - 1\right)$.
3. $y_1$ is a quadratic function of $y_2$: a parabola (an arc of it between $y_2 = \pm b$). **Answer (a).**
4. An ellipse or circle needs equal frequencies; a 2:1 frequency ratio with these phases gives a parabola.

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Lissajous curve](https://en.wikipedia.org/wiki/Lissajous_curve)

## Q22 | mcq | Electromagnetism · displacement current | a | m=2 neg=0.66 part=A
A parallel-plate capacitor has circular plates of area $A$ and separation $d$. It is charged slowly so that the field between the plates is $E = E_0\sin\omega t$. Neglecting fringing, find the magnitude of the magnetic field at the outer edge of the plates ($c$ is the speed of light).
- $\dfrac{1}{2c^2}\sqrt{\dfrac A\pi}\,E_0\omega\cos\omega t$
- $\dfrac{1}{2c^2}\sqrt{\dfrac A\pi}\,E_0\omega\sin\omega t$
- $\dfrac{1}{c^2}\sqrt{\dfrac A\pi}\,E_0\omega\cos\omega t$
- $\dfrac{1}{c^2}\sqrt{\dfrac A\pi}\,E_0\omega\sin\omega t$

### Method 1: Shortcut, Ampère–Maxwell law on a circle at the rim
1. Take a circle of radius $R = \sqrt{A/\pi}$ (the plate radius) between the plates. No conduction current passes through it, only displacement current.
2. $B\cdot 2\pi R = \mu_0\varepsilon_0\dfrac{d}{dt}(E\,\pi R^2) = \dfrac{1}{c^2}\pi R^2 E_0\omega\cos\omega t$.
3. $B = \dfrac{R}{2c^2}E_0\omega\cos\omega t = \dfrac{1}{2c^2}\sqrt{\dfrac A\pi}\,E_0\omega\cos\omega t$. **Answer (a).**
4. $B$ follows $dE/dt$, so the sine options (b), (d) are out; (c) loses the factor $\tfrac12$ from dividing $\pi R^2$ by $2\pi R$.

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Displacement current](https://en.wikipedia.org/wiki/Displacement_current)

## Q23 | mcq | Magnetostatics · surface current | a | m=2 neg=0.66 part=A
A surface current flows along a flat strip of width $b$ (the strip spans $0 \le y \le b$ across the flow). The surface current density is $K = a\,e^{-y}$ with $a$ a constant. What is the total current in the strip?
- $a(1 - e^{-b})$
- $a(1 + e^{-b})$
- $a(e^{-b} - 1)$
- $a(e^{b} + e^{-b})$

### Method 1: Shortcut, integrate $K$ across the width
1. Surface current density is current per unit width, so $I = \int_0^b K\,dy$.
2. $I = a\int_0^b e^{-y}\,dy = a\left[-e^{-y}\right]_0^b = a(1 - e^{-b})$. **Answer (a).**
3. (c) is the same with the wrong sign (a negative current for positive $a$); (b) and (d) are not integrals of $e^{-y}$ over $[0, b]$.

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Current density](https://en.wikipedia.org/wiki/Current_density)

## Q24 | mcq | Electromagnetism · plane waves | a | m=2 neg=0.66 part=A
An electromagnetic wave in vacuum has $\mathbf E = E_0\,e^{-i[a(x+y) - \omega t]}\,\hat k$. Find its magnetic field ($c$ is the speed of light).
- $\dfrac{1}{c\sqrt2}E_0 e^{-i[a(x+y)-\omega t]}(\hat\imath - \hat\jmath)$
- $\dfrac{1}{c\sqrt2}E_0 e^{-i[a(x+y)-\omega t]}(\hat\imath + \hat\jmath)$
- $\dfrac{1}{c\sqrt2}E_0 e^{-i[a(x+y)-\omega t]}(-\hat\imath - \hat\jmath)$
- $\dfrac{1}{c\sqrt2}E_0 e^{-i[a(x+y)-\omega t]}(-\hat\imath + \hat\jmath)$

### Method 1: Shortcut, $\mathbf B = \dfrac1c\,\hat n\times\mathbf E$
1. The phase is $\omega t - a(x+y)$, so the wave travels along $\hat n = (\hat\imath + \hat\jmath)/\sqrt2$.
2. $\hat n\times\hat k = \dfrac{1}{\sqrt2}(\hat\imath\times\hat k + \hat\jmath\times\hat k) = \dfrac{1}{\sqrt2}(-\hat\jmath + \hat\imath)$.
3. So $\mathbf B = \dfrac{1}{c\sqrt2}E_0 e^{-i[a(x+y)-\omega t]}(\hat\imath - \hat\jmath)$. **Answer (a).**
4. (d) is the field for a wave moving the other way; (b) and (c) are parallel to the direction of travel, which a light wave's $\mathbf B$ can never be.

### Check it by computer
```python
import numpy as np
n = np.array([1, 1, 0]) / np.sqrt(2)
print(np.cross(n, [0, 0, 1]) * np.sqrt(2))   # [ 1. -1.  0.]
```

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Electromagnetic wave equation](https://en.wikipedia.org/wiki/Electromagnetic_wave_equation)

## Q26 | mcq | Special relativity · inelastic collision | a | m=2 neg=0.66 part=A
A particle of rest mass $2m$ moving with speed $v$ along $x$ hits head-on a particle of rest mass $m$ moving with speed $v$ in the opposite direction. They stick together into one particle of rest mass $M$. With $\beta = v/c$, find $M$.
- $m\sqrt{\dfrac{9 - \beta^2}{1 - \beta^2}}$
- $2m\sqrt{\dfrac{3 - \beta^2}{1 - \beta^2}}$
- $\dfrac m2\sqrt{\dfrac{9 - \beta^2}{2 - \beta^2}}$
- $\dfrac m4\sqrt{\dfrac{1 - \beta^2}{2 - \beta^2}}$

### Method 1: Shortcut, invariant mass $M^2c^4 = E^2 - p^2c^2$
1. With $\gamma = 1/\sqrt{1-\beta^2}$: total energy $E = 2m\gamma c^2 + m\gamma c^2 = 3m\gamma c^2$.
2. Total momentum $p = 2m\gamma v - m\gamma v = m\gamma v$.
3. $M^2c^4 = 9m^2\gamma^2c^4 - m^2\gamma^2v^2c^2 = m^2\gamma^2c^4(9 - \beta^2)$, so $M = m\sqrt{\dfrac{9-\beta^2}{1-\beta^2}}$. **Answer (a).**
4. Check: at $\beta = 0$ this gives $M = 3m$, as it must; (b) gives $2\sqrt3\,m$ and (c), (d) do not reduce to $3m$.

### Check it by computer
```python
import math
m, b = 1.0, 0.6
g = 1/math.sqrt(1 - b*b)
E, p = 3*m*g, m*g*b
print(math.sqrt(E*E - p*p), m*math.sqrt((9 - b*b)/(1 - b*b)))   # equal
```

### Sources
- [Invariant mass](https://en.wikipedia.org/wiki/Invariant_mass)
- [Energy–momentum relation](https://en.wikipedia.org/wiki/Energy%E2%80%93momentum_relation)

## Q27 | mcq | Quantum mechanics · Schrödinger equation | a | m=2 neg=0.66 part=A
A particle of mass $m$ moves in a potential $V(x)$. Its wavefunction is $\psi = \alpha x^2 e^{-\beta x}e^{i\gamma t/\hbar}$ for $x > 0$ and zero for $x \le 0$, with $\alpha, \beta, \gamma$ constants. Find $V(x)$ for $x > 0$.
- $-\gamma + \dfrac{\hbar^2}{2m}\left(\dfrac{2}{x^2} - \dfrac{4\beta}{x} + \beta^2\right)$
- $-\gamma + \dfrac{\hbar^2}{2m}\left(\dfrac{2}{x^2} + \dfrac{4\beta}{x} + \beta^2\right)$
- $-\gamma + \dfrac{\hbar^2}{2m}\left(\dfrac{2}{x^2} - \dfrac{4\beta}{x} - \beta^2\right)$
- $-\gamma + \dfrac{\hbar^2}{2m}\left(-\dfrac{2}{x^2} - \dfrac{4\beta}{x} + \beta^2\right)$

### Method 1: Shortcut, invert the Schrödinger equation
1. The time factor $e^{i\gamma t/\hbar}$ means $i\hbar\,\partial_t\psi = -\gamma\psi$, so the energy is $E = -\gamma$.
2. The time-independent equation gives $V = E + \dfrac{\hbar^2}{2m}\dfrac{\psi''}{\psi}$.
3. For $f = x^2e^{-\beta x}$: $f' = (2x - \beta x^2)e^{-\beta x}$ and $f'' = (2 - 4\beta x + \beta^2x^2)e^{-\beta x}$, so $f''/f = \dfrac{2}{x^2} - \dfrac{4\beta}{x} + \beta^2$.
4. $V = -\gamma + \dfrac{\hbar^2}{2m}\left(\dfrac{2}{x^2} - \dfrac{4\beta}{x} + \beta^2\right)$. **Answer (a).**
5. The other options flip the sign of one of the three terms of $f''/f$.

### Check it by computer
```python
import sympy as sp
x, b = sp.symbols('x beta', positive=True)
f = x**2 * sp.exp(-b*x)
print(sp.expand(sp.simplify(sp.diff(f, x, 2) / f)))   # beta**2 - 4*beta/x + 2/x**2
```

### Sources
- [Lesson: Particle in a box](/lessons/particle-in-a-box)
- [Schrödinger equation](https://en.wikipedia.org/wiki/Schr%C3%B6dinger_equation)

## Q28 | mcq | Classical mechanics · Galilean invariance | a | m=2 neg=0.66 part=A
Two non-relativistic particles of masses $m_1$ and $m_2$ have momenta $p_1, p_2$ in frame S and $p_1', p_2'$ in frame S$'$, which moves at a constant velocity relative to S. Which relation holds?
- $m_2p_1' - m_1p_2' = m_2p_1 - m_1p_2$
- $m_2p_1' + m_1p_2' = m_2p_1 + m_1p_2$
- $m_1p_1' - m_2p_2' = m_1p_1 - m_2p_2$
- $m_1p_1' + m_2p_2' = m_1p_1 + m_2p_2$

### Method 1: Shortcut, relative velocity does not change
1. If S$'$ moves at velocity $u$, then $p_1' = p_1 - m_1u$ and $p_2' = p_2 - m_2u$.
2. $m_2p_1' - m_1p_2' = m_2p_1 - m_1m_2u - m_1p_2 + m_1m_2u = m_2p_1 - m_1p_2$. **Answer (a).**
3. This is $m_1m_2(v_1 - v_2)$, the relative velocity times a constant, which is frame-independent. In (b), (c) and (d) the $u$ terms add instead of cancelling.

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Galilean transformation](https://en.wikipedia.org/wiki/Galilean_transformation)

## Q29 | mcq | Nuclear physics · semi-empirical mass formula | b | m=2 neg=0.66 part=A
The binding energy is $B(A,Z) = a_1A - a_2A^{2/3} - a_3\dfrac{Z^2}{A^{1/3}} - a_4\dfrac{(A-2Z)^2}{A}$, with $N = A - Z$. For the mirror nucleus (protons and neutrons swapped, $Z' = N$), how does $B(A,Z) - B(A,Z')$ depend on $Z$ and $N$ at fixed $A$?
- proportional to $Z^2$
- proportional to $Z^2 - N^2$
- proportional to $N^2$
- a constant

### Method 1: Shortcut, only the Coulomb term notices the swap
1. Volume and surface terms depend on $A$ only. The asymmetry term uses $(A - 2Z)^2 = (N - Z)^2$, which is unchanged when $Z$ and $N$ swap.
2. Only the Coulomb term changes: $B(A,Z) - B(A,N) = -\dfrac{a_3}{A^{1/3}}(Z^2 - N^2)$.
3. At fixed $A$ this is proportional to $Z^2 - N^2$. **Answer (b).**
4. (a) and (c) keep only one of the two Coulomb terms; (d) would be true only if the Coulomb term were absent.

### Sources
- [Semi-empirical mass formula](https://en.wikipedia.org/wiki/Semi-empirical_mass_formula)
- [Mirror nuclei](https://en.wikipedia.org/wiki/Mirror_nuclei)

## Q30 | mcq | Magnetostatics · vector potential | d | m=2 neg=0.66 part=A
The magnetic field is $\mathbf B = \nabla\times\mathbf A$ with $\mathbf A = (ax^2 + by^2)\,\hat\imath$, where $a, b$ are non-zero constants. Find the current density $\mathbf J$.
- $-\dfrac{1}{\mu_0}(2a + 2b)\hat\imath$
- $\dfrac{1}{\mu_0}(2a + 2b)\hat\imath$
- $-\dfrac{1}{\mu_0}(2a)\hat\imath$
- $-\dfrac{1}{\mu_0}(2b)\hat\imath$

### Method 1: Shortcut, curl twice
1. With only $A_x \ne 0$: $\mathbf B = \left(0, \partial_zA_x, -\partial_yA_x\right) = (0, 0, -2by)$.
2. $\nabla\times\mathbf B = \left(\partial_yB_z, -\partial_xB_z, 0\right) = (-2b, 0, 0)$.
3. $\mathbf J = \dfrac{1}{\mu_0}\nabla\times\mathbf B = -\dfrac{2b}{\mu_0}\hat\imath$. **Answer (d).**
4. The $ax^2$ part is a gradient ($\nabla(ax^3/3)$), so it carries no field at all: any option with $a$ in it is wrong.

### Check it by computer
```python
import sympy as sp
from sympy.vector import CoordSys3D, curl
N = CoordSys3D('N'); a, b = sp.symbols('a b')
A = (a*N.x**2 + b*N.y**2) * N.i
print(curl(curl(A)))   # (-2*b)*N.i, so J = curl B / mu0 = -2b/mu0 i
```

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Magnetic vector potential](https://en.wikipedia.org/wiki/Magnetic_vector_potential)

## Q32 | msq | Gravitation · two-body orbits | a;b;c | m=2 neg=0 part=B
Two masses $m_1$ and $m_2$ attract each other by gravity and move on circles about their common centre of mass with the same angular velocity $\omega$, at fixed distances $r_1$ and $r_2$ from it. $L_1, L_2$ are their angular momenta and $K_1, K_2$ their kinetic energies about the centre of mass. Which are correct?
- $L_1/L_2 = m_2/m_1$
- $K_1/K_2 = m_2/m_1$
- $\omega = \sqrt{\dfrac{G(m_1+m_2)}{(r_1+r_2)^3}}$
- $m_2r_1 = m_1r_2$

### Method 1: Shortcut, start from $m_1r_1 = m_2r_2$
1. The centre of mass condition is $m_1r_1 = m_2r_2$, so $r_1/r_2 = m_2/m_1$. Option (d) has the masses swapped: false.
2. $L = mr^2\omega$, so $\dfrac{L_1}{L_2} = \dfrac{m_1r_1^2}{m_2r_2^2} = \dfrac{(m_1r_1)r_1}{(m_2r_2)r_2} = \dfrac{r_1}{r_2} = \dfrac{m_2}{m_1}$. (a) true.
3. $K = \tfrac12mr^2\omega^2$, so $K_1/K_2$ is the same ratio $m_2/m_1$. (b) true.
4. For $m_1$: $m_1\omega^2r_1 = \dfrac{Gm_1m_2}{(r_1+r_2)^2}$ with $r_1 = \dfrac{m_2}{m_1+m_2}(r_1+r_2)$, which gives $\omega^2 = \dfrac{G(m_1+m_2)}{(r_1+r_2)^3}$ (Kepler's third law). (c) true. **Answer (a), (b), (c).**

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Two-body problem](https://en.wikipedia.org/wiki/Two-body_problem)

## Q33 | msq | Solid state physics · Miller indices | a;b | m=2 neg=0 part=B
In a cubic lattice, which pairs of planes are perpendicular to each other?
- $(100)$ and $(010)$
- $(220)$ and $(001)$
- $(110)$ and $(010)$
- $(112)$ and $(220)$

### Method 1: Shortcut, dot product of the normals
1. In a cubic lattice the normal to $(hkl)$ is the direction $[hkl]$, so two planes are perpendicular when $h_1h_2 + k_1k_2 + l_1l_2 = 0$.
2. (a) $0 + 0 + 0 = 0$: perpendicular. (b) $0 + 0 + 0 = 0$: perpendicular.
3. (c) $0 + 1 + 0 = 1$: not perpendicular (they meet at $45^\circ$). (d) $2 + 2 + 0 = 4$: not perpendicular. **Answer (a), (b).**

### Check it by computer
```python
import numpy as np
for p, q in [((1,0,0),(0,1,0)), ((2,2,0),(0,0,1)), ((1,1,0),(0,1,0)), ((1,1,2),(2,2,0))]:
    print(p, q, np.dot(p, q) == 0)
```

### Sources
- [Miller index](https://en.wikipedia.org/wiki/Miller_index)
- [NPTEL: Introduction to solid state physics](https://nptel.ac.in/courses/115105099)

## Q35 | msq | Waves · travelling waves | a;c;d | m=2 neg=0 part=B
Which of these, with $A_0, B_0, a, b$ positive constants, describe travelling waves?
- $\psi(x,t) = A_0(x + t)^2$
- $\psi(x,t) = A_0\sin(ax^2 + bt^2)$
- $\psi(x,t) = \dfrac{A_0}{B_0(x - t)^2 + 1}$
- $\psi(x,t) = A_0\,e^{(ax + bt)^2}$

### Method 1: Shortcut, look for a function of $x \pm vt$ only
1. A travelling wave keeps its shape and moves, so it must be a function of one combination $x \pm vt$.
2. (a) is a function of $x + t$ (moves left at speed 1); (c) is a function of $x - t$ (moves right at speed 1).
3. (d): $(ax + bt)^2 = a^2(x + \tfrac ba t)^2$, a function of $x + vt$ with $v = b/a$.
4. (b): $ax^2 + bt^2$ cannot be written as a function of $x \pm vt$. **Answer (a), (c), (d).**
5. Being a function of $x \pm vt$ is what the question tests; that (a) and (d) grow without bound does not change it.

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Wave equation: d'Alembert's solution](https://en.wikipedia.org/wiki/D%27Alembert%27s_formula)

## Q36 | msq | Electrostatics · Gauss's law | b | m=2 neg=0 part=B
A ball of radius $R$ carries a uniformly spread charge $Q$. It pulsates at angular frequency $\omega$, its radius swinging by $\pm10\%$ about $R$ while staying spherical and uniformly charged. Which are correct?
- The net outward flux through a sphere of radius $r > 1.5R$ pulsates at frequency $\omega$
- The net outward flux through a sphere of radius $r = 2R$ is $Q/\varepsilon_0$
- The potential at $r = 2R$ oscillates at frequency $\omega$
- The electric field inside, at $r = 0.5R$, does not depend on time

### Method 1: Shortcut, outside a spherical charge nothing changes
1. The ball never grows beyond $1.1R$, so a sphere of radius $1.5R$ or $2R$ always encloses all of $Q$. Its flux is always $Q/\varepsilon_0$: (b) true, (a) false.
2. Outside a spherically symmetric charge the field and potential are those of a point charge $Q$ at the centre, so the potential at $2R$ is fixed: (c) false.
3. Inside, $E = \dfrac{Q r}{4\pi\varepsilon_0 R(t)^3}$; at $r = 0.5R$ (always inside) this changes as $R(t)$ changes: (d) false. **Answer (b).**

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Shell theorem](https://en.wikipedia.org/wiki/Shell_theorem)

## Q37 | msq | Electrostatics · dielectrics | a;b;c | m=2 neg=0 part=B
For a linear dielectric, with $\mathbf E$ the field, $\mathbf P$ the polarisation, $\mathbf D$ the displacement, $\varepsilon$ the permittivity, $\chi_e$ the susceptibility, and $\rho_f, \rho_b$ the free and bound charge densities, which relations hold?
- $\mathbf P = \varepsilon_0\chi_e\mathbf E$
- $\varepsilon = \varepsilon_0(1 + \chi_e)$
- $\mathbf D = \varepsilon_0\mathbf E + \mathbf P$
- $\nabla\cdot\mathbf D = \rho_f + \rho_b$

### Method 1: Shortcut, $\mathbf D$ sees only free charge
1. (c) is the definition of $\mathbf D$, true in any material; (a) is the definition of a linear dielectric.
2. Put (a) into (c): $\mathbf D = \varepsilon_0(1 + \chi_e)\mathbf E = \varepsilon\mathbf E$, so (b) is true.
3. Gauss's law for $\mathbf D$ is $\nabla\cdot\mathbf D = \rho_f$; the bound charge is already inside $\mathbf P$ (since $\rho_b = -\nabla\cdot\mathbf P$). (d) is false. **Answer (a), (b), (c).**

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Electric displacement field](https://en.wikipedia.org/wiki/Electric_displacement_field)

## Q40 | msq | Solid state physics · X-ray diffraction | b | m=2 neg=0 part=B
For a body-centred cubic (bcc) lattice, which values of $h^2 + k^2 + l^2$ can give an observed X-ray diffraction peak?
- 3
- 4
- 5
- 7

### Method 1: Shortcut, bcc needs $h + k + l$ even
1. The structure factor of bcc is $1 + e^{i\pi(h+k+l)}$, which vanishes when $h + k + l$ is odd. Allowed sums of squares are 2, 4, 6, 8, 10, 12, ...
2. 3 comes only from (111), with odd sum: absent. 5 comes only from (210): absent. 7 cannot be written as a sum of three squares at all.
3. 4 comes from (200), with even sum: observed. **Answer (b).**

### Check it by computer
```python
from itertools import product
ok = sorted({h*h + k*k + l*l for h, k, l in product(range(4), repeat=3) if (h + k + l) % 2 == 0 and h + k + l > 0})
print([s for s in (3, 4, 5, 7) if s in ok])   # [4]
```

### Sources
- [Structure factor: bcc lattice](https://en.wikipedia.org/wiki/Structure_factor#Body-centered_cubic_(BCC))
- [NPTEL: Introduction to solid state physics](https://nptel.ac.in/courses/115105099)

## Q41 | num | Classical mechanics · moment of inertia | 2 | m=1 neg=0 part=C
Two solid cylinders of the same density have equal moments of inertia about their own axes. The second is 16 times as long as the first, and the first has radius 4 cm. Find the radius of the second, in cm (an integer).

### Method 1: Shortcut, $I \propto LR^4$
1. For a solid cylinder about its axis, $I = \tfrac12MR^2 = \tfrac12(\rho\pi R^2L)R^2 \propto LR^4$.
2. Equal $I$: $L_1R_1^4 = 16L_1R_2^4$, so $R_2 = R_1/16^{1/4} = R_1/2$.
3. $R_2 = 4/2 = 2$ cm. **Answer 2.**

### Check it by computer
```python
print(4 / 16 ** 0.25)   # 2.0
```

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [List of moments of inertia](https://en.wikipedia.org/wiki/List_of_moments_of_inertia)

## Q42 | num | Optics · thin lenses | 80 | m=1 neg=0 part=C
A thin convex lens has focal length 20 cm. What is the smallest possible distance between an object and its real image, in cm (an integer)?

### Method 1: Shortcut, the minimum is $4f$
1. With object distance $u$ and image distance $v$ (both positive for a real image), $\dfrac1u + \dfrac1v = \dfrac1f$.
2. The separation $u + v$ is smallest when $u = v = 2f$, giving $4f$.
3. $4\times20 = 80$ cm. **Answer 80.**

### Method 2: Calculus
1. $v = \dfrac{uf}{u-f}$, so $D(u) = u + \dfrac{uf}{u-f}$ for $u > f$.
2. $D'(u) = 1 - \dfrac{f^2}{(u-f)^2} = 0$ gives $u = 2f$ and $D = 4f$.

### Check it by computer
```python
f = 20.0
print(min(u + u*f/(u - f) for u in [20.01 + 0.01*i for i in range(10000)]))   # 80.0
```

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Thin lens](https://en.wikipedia.org/wiki/Thin_lens)

## Q43 | num | Electrostatics · boundary conditions | 12.65..13.05 | m=1 neg=0 part=C
Medium 1 (permittivity $\varepsilon_0$) and medium 2 (permittivity $2\varepsilon_0$) meet at the $xy$-plane. In medium 1 the field is $\mathbf E_1 = 4\hat\imath - 5\hat\jmath - \hat k$. Find $|\mathbf D_2|$ in medium 2, in units of $\varepsilon_0$, to two decimal places.

### Method 1: Shortcut, tangential $E$ and normal $D$ carry over
1. The normal is $\hat k$. With no free surface charge, the tangential parts of $\mathbf E$ match: $E_{2x} = 4$, $E_{2y} = -5$.
2. The normal part of $\mathbf D$ matches: $2\varepsilon_0E_{2z} = \varepsilon_0(-1)$, so $D_{2z} = -\varepsilon_0$.
3. In the plane $D_{2x} = 2\varepsilon_0\times4$ and $D_{2y} = 2\varepsilon_0\times(-5)$, so $\mathbf D_2 = \varepsilon_0(8, -10, -1)$.
4. $|\mathbf D_2| = \varepsilon_0\sqrt{64 + 100 + 1} = \sqrt{165}\,\varepsilon_0 \approx 12.85\,\varepsilon_0$. **Answer 12.85 (key range 12.65 to 13.05).**

### Check it by computer
```python
import math
print(round(math.sqrt(8**2 + 10**2 + 1**2), 2))   # 12.85
```

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Interface conditions for electromagnetic fields](https://en.wikipedia.org/wiki/Interface_conditions_for_electromagnetic_fields)

## Q44 | num | Kinetic theory · molecular speeds | 2 | m=1 neg=0 part=C
Ideal gas G1 is at temperature $T_1$ and ideal gas G2 at $T_2$. Their molecules have the same average speed, and the molecular weight of G1 is half that of G2. Using the Maxwell–Boltzmann distribution, find $T_2/T_1$.

### Method 1: Shortcut, $\bar v \propto \sqrt{T/M}$
1. The mean speed is $\bar v = \sqrt{\dfrac{8RT}{\pi M}}$, so equal mean speeds need equal $T/M$.
2. $\dfrac{T_2}{T_1} = \dfrac{M_2}{M_1} = 2$. **Answer 2.**

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Maxwell–Boltzmann distribution](https://en.wikipedia.org/wiki/Maxwell%E2%80%93Boltzmann_distribution)

## Q45 | num | Electronics · diodes | 0.95..1.05 | m=1 neg=0 part=C
An ideal p-n junction diode (ideality factor $\eta = 1$) is forward biased at room temperature, where $k_BT = 26$ meV. At an applied bias of 1.0 V the current is 26 mA. Find the dynamic (ac) resistance in ohms, to two decimal places.

### Method 1: Shortcut, $r_{ac} = \eta V_T/I$
1. From $I = I_0(e^{V/\eta V_T} - 1) \approx I_0e^{V/\eta V_T}$ in forward bias, $\dfrac{dI}{dV} = \dfrac{I}{\eta V_T}$.
2. $r_{ac} = \dfrac{\eta V_T}{I} = \dfrac{0.026\ \text{V}}{0.026\ \text{A}} = 1.00\ \Omega$. **Answer 1.00 (key range 0.95 to 1.05).**
3. The bias of 1.0 V is not needed; dividing it by the current (38.5 Ω) gives the static resistance, a common trap.

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [Diode modelling: small-signal model](https://en.wikipedia.org/wiki/Diode_modelling#Small-signal_modelling)

## Q46 | num | Statistical mechanics · Boltzmann factor | 591..597 | m=1 neg=0 part=C
In a two-level atom the excited state lies 0.2 eV above the ground state. Using the Maxwell–Boltzmann distribution with $k_B = 8.62\times10^{-5}$ eV/K, at what temperature (in K, to two decimal places) are 2% of the atoms in the excited state?

### Method 1: Shortcut, ratio of populations
1. 2% excited means 98% in the ground state, so $\dfrac{N_e}{N_g} = \dfrac{2}{98} = \dfrac{1}{49} = e^{-\Delta E/k_BT}$.
2. $T = \dfrac{\Delta E}{k_B\ln49} = \dfrac{0.2}{8.62\times10^{-5}\times3.892} \approx 596.2$ K. **Answer 596.2 (key range 591 to 597).**
3. Using $N_e/N_g = 0.02$ (forgetting that the total is fixed) gives about 593 K, which the key's range also allows.

### Check it by computer
```python
import math
print(round(0.2 / (8.62e-5 * math.log(49)), 2))   # 596.16
print(round(0.2 / (8.62e-5 * math.log(50)), 2))   # 593.1
```

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Boltzmann distribution](https://en.wikipedia.org/wiki/Boltzmann_distribution)

## Q47 | num | Quantum mechanics · potential step | 1.55..1.70 | m=1 neg=0 part=C
Neutrons of kinetic energy 8 MeV meet a potential step of height 48 MeV. Take the neutron rest energy as 1 GeV and $\hbar c = 200$ MeV fm. Inside the step, at what depth (in fm, to two decimal places) has the probability density fallen to 1/100 of its value at the edge?

### Method 1: Shortcut, $|\psi|^2 \propto e^{-2\kappa x}$
1. Inside the step $\psi \propto e^{-\kappa x}$ with $\kappa = \dfrac{\sqrt{2mc^2(V_0 - E)}}{\hbar c} = \dfrac{\sqrt{2\times1000\times40}}{200} = \sqrt2 \approx 1.414$ fm$^{-1}$.
2. The density falls as $e^{-2\kappa x}$; set $e^{-2\kappa x} = 10^{-2}$: $x = \dfrac{\ln100}{2\kappa} = \dfrac{4.605}{2.828} \approx 1.63$ fm. **Answer 1.63 (key range 1.55 to 1.70).**
3. A common slip is to use $e^{-\kappa x}$ for the density, which doubles the answer.

### Check it by computer
```python
import math
k = math.sqrt(2 * 1000 * (48 - 8)) / 200
print(round(math.log(100) / (2 * k), 2))   # 1.63
```

### Sources
- [Lesson: Particle in a box](/lessons/particle-in-a-box)
- [Finite potential barrier](https://en.wikipedia.org/wiki/Finite_potential_barrier_(QM))

## Q48 | num | Modern physics · black-body radiation | 24 | m=1 neg=0 part=C
At some temperature the Planck spectral energy density per unit frequency is $\rho_T(\nu) = 8\times10^{-18}$ J s m$^{-3}$ at $\nu = 3\times10^{14}$ Hz. Find the spectral energy density per unit wavelength $\rho_T(\lambda)$ at the matching wavelength, in units of $10^2$ J m$^{-4}$ (an integer). Take $c = 3\times10^8$ m/s.

### Method 1: Shortcut, $\rho(\lambda)\,|d\lambda| = \rho(\nu)\,|d\nu|$
1. The energy in a band is the same however it is labelled, and $|d\nu/d\lambda| = c/\lambda^2 = \nu^2/c$.
2. $\rho_T(\lambda) = \rho_T(\nu)\dfrac{\nu^2}{c} = 8\times10^{-18}\times\dfrac{9\times10^{28}}{3\times10^8} = 2.4\times10^{3}$ J m$^{-4}$.
3. In units of $10^2$ J m$^{-4}$ that is 24. **Answer 24.**
4. Units check: per-frequency density is energy per volume per hertz (J s m$^{-3}$); multiplying by Hz$^2$ and dividing by m/s gives J m$^{-4}$, energy per volume per metre of wavelength.

### Check it by computer
```python
rho_nu, nu, c = 8e-18, 3e14, 3e8
print(rho_nu * nu**2 / c / 1e2)   # 24.0
```

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Planck's law: different forms](https://en.wikipedia.org/wiki/Planck%27s_law#Different_forms)

## Q49 | num | Solid state physics · planar density | 0.80..0.84 | m=1 neg=0 part=C
For a simple cubic lattice, find the ratio of the atomic density of the (111) plane to that of the (110) plane, to two decimal places.

### Method 1: Shortcut, area per lattice point is $a^3/d$
1. Each lattice point owns a volume $a^3$; planes of a family are $d_{hkl}$ apart, so each point owns an area $a^3/d_{hkl}$ in its plane. Planar density is $d_{hkl}/a^3$.
2. In simple cubic $d_{111} = a/\sqrt3$ and $d_{110} = a/\sqrt2$.
3. Ratio $= \dfrac{d_{111}}{d_{110}} = \dfrac{\sqrt2}{\sqrt3} \approx 0.816$. **Answer 0.82 (key range 0.80 to 0.84).**

### Method 2: Count atoms directly
1. (110) plane: a rectangle $a\times\sqrt2a$ with 4 corner atoms, each shared by 4: density $1/(\sqrt2a^2)$.
2. (111) plane: an equilateral triangle of side $\sqrt2a$ (area $\tfrac{\sqrt3}{2}a^2$) with 3 corners each shared by 6: $\tfrac12$ atom, density $1/(\sqrt3a^2)$.
3. Ratio $\sqrt2/\sqrt3 \approx 0.816$.

### Check it by computer
```python
import math
print(round(math.sqrt(2/3), 3))   # 0.816
```

### Sources
- [Miller index](https://en.wikipedia.org/wiki/Miller_index)
- [NPTEL: Introduction to solid state physics](https://nptel.ac.in/courses/115105099)

## Q50 | num | Solid state physics · packing fraction | 0.89..0.93 | m=1 neg=0 part=C
A two-dimensional hexagonal lattice is built from regular hexagons of side $2r$, with an atom of radius $r$ at every vertex and one at the centre of each hexagon. Find the packing fraction (fraction of area covered), to two decimal places.

### Method 1: Shortcut, count atoms per hexagon
1. Each vertex is shared by 3 hexagons, so the 6 vertices give 2 atoms; with the centre atom that is 3 atoms per hexagon.
2. Hexagon area $= \dfrac{3\sqrt3}{2}(2r)^2 = 6\sqrt3\,r^2$.
3. Packing fraction $= \dfrac{3\pi r^2}{6\sqrt3\,r^2} = \dfrac{\pi}{2\sqrt3} \approx 0.907$. **Answer 0.91 (key range 0.89 to 0.93).**
4. This is the densest packing of equal circles in a plane.

### Check it by computer
```python
import math
print(round(math.pi / (2 * math.sqrt(3)), 3))   # 0.907
```

### Sources
- [Circle packing](https://en.wikipedia.org/wiki/Circle_packing)
- [Hexagonal lattice](https://en.wikipedia.org/wiki/Hexagonal_lattice)

## Q53 | num | Thermodynamics · entropy of the universe | 0.90..1.10 | m=2 neg=0 part=C
1 kg of water at 27 °C is put in contact with a reservoir at 37 °C until it reaches 37 °C, and then with a reservoir at 47 °C until it reaches 47 °C. With $c_p = 1$ cal g$^{-1}$ K$^{-1}$, find the total entropy change of water plus reservoirs, in cal/K, to two decimal places.

### Method 1: Shortcut, water gains $mc\ln(T_f/T_i)$, each reservoir loses $Q/T$
1. Water: $\Delta S_w = 1000\ln\dfrac{320.15}{300.15} \approx 64.51$ cal/K (the path does not matter for the water).
2. Reservoir at 310.15 K gives 10 000 cal: $\Delta S_1 = -\dfrac{10000}{310.15} \approx -32.24$ cal/K.
3. Reservoir at 320.15 K gives 10 000 cal: $\Delta S_2 = -\dfrac{10000}{320.15} \approx -31.24$ cal/K.
4. Total $\approx 64.51 - 32.24 - 31.24 = 1.03$ cal/K, positive as it must be for an irreversible process. **Answer 1.03 (key range 0.90 to 1.10).**
5. Heating in two steps instead of one reduces the entropy produced (one step straight to 47 °C would give about 2.04 cal/K).

### Check it by computer
```python
import math
m = 1000.0
Ti, T1, T2 = 300.15, 310.15, 320.15
dS = m*math.log(T2/Ti) - m*(T1 - Ti)/T1 - m*(T2 - T1)/T2
print(round(dS, 2))   # 1.03
print(round(m*math.log(T2/Ti) - m*(T2 - Ti)/T2, 2))   # 2.04 for a single step
```

### Sources
- [Lesson: Thermodynamics laws](/lessons/thermodynamics-laws)
- [Entropy production](https://en.wikipedia.org/wiki/Entropy_production)

## Q54 | num | Mathematical methods · Green's theorem | 1 | m=2 neg=0 part=C
Evaluate $\oint\mathbf F\cdot d\mathbf r$ anticlockwise round the unit circle $x^2 + y^2 = 1$, where $\mathbf F = \dfrac1\pi\left[-\sin y\,\hat\imath + x(1 - \cos y)\,\hat\jmath\right]$. Give an integer.

### Method 1: Shortcut, Green's theorem
1. With $P = -\dfrac{\sin y}{\pi}$ and $Q = \dfrac{x(1 - \cos y)}{\pi}$: $\dfrac{\partial Q}{\partial x} - \dfrac{\partial P}{\partial y} = \dfrac{1 - \cos y}{\pi} + \dfrac{\cos y}{\pi} = \dfrac1\pi$.
2. $\oint\mathbf F\cdot d\mathbf r = \iint\dfrac1\pi\,dA = \dfrac1\pi\times\pi = 1$. **Answer 1.**

### Check it by computer
```python
import numpy as np
t = np.linspace(0, 2*np.pi, 200001)
x, y = np.cos(t), np.sin(t)
Fx, Fy = -np.sin(y)/np.pi, x*(1 - np.cos(y))/np.pi
print(round(np.trapezoid(Fx*np.gradient(x, t) + Fy*np.gradient(y, t), t), 4))   # 1.0
```

### Sources
- [Lesson: Electrostatics to Maxwell](/lessons/electrostatics-to-maxwell)
- [Green's theorem](https://en.wikipedia.org/wiki/Green%27s_theorem)

## Q55 | num | Classical mechanics · polar coordinates | 1 | m=2 neg=0 part=C
A particle moves in a plane with constant angular velocity $\dot\theta = 2$ rad/s while its distance from the origin is $r = r_0e^{2\beta t}$, with $r_0$ and $\beta$ positive constants. For what $\beta$ (in s$^{-1}$, an integer) is the radial acceleration zero?

### Method 1: Shortcut, $a_r = \ddot r - r\dot\theta^2$
1. $\ddot r = 4\beta^2r$ and $r\dot\theta^2 = 4r$.
2. $a_r = r(4\beta^2 - 4) = 0$ gives $\beta = 1$ (taking $\beta > 0$). **Answer 1.**
3. Forgetting the centripetal term $-r\dot\theta^2$ would make $a_r$ never zero.

### Sources
- [Lesson: Lagrangian and Hamiltonian mechanics](/lessons/lagrangian-hamiltonian-mechanics)
- [Polar coordinate system: vector calculus](https://en.wikipedia.org/wiki/Polar_coordinate_system#Vector_calculus)

## Q56 | num | Gravitation · Kepler orbits | 3 | m=2 neg=0 part=C
A planet moves on an ellipse with its star at one focus. The distance from the centre of the ellipse to the focus is half the semi-major axis. Find the ratio of the planet's speed at perihelion to its speed at aphelion (an integer).

### Method 1: Shortcut, angular momentum at the two ends
1. The centre-to-focus distance is $ae$, so $e = 1/2$.
2. Perihelion distance $a(1-e)$, aphelion distance $a(1+e)$; at both points the velocity is perpendicular to the radius.
3. Equal angular momentum: $v_p\,a(1-e) = v_a\,a(1+e)$, so $\dfrac{v_p}{v_a} = \dfrac{1+e}{1-e} = \dfrac{1.5}{0.5} = 3$. **Answer 3.**

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Kepler's laws of planetary motion](https://en.wikipedia.org/wiki/Kepler%27s_laws_of_planetary_motion)

## Q57 | num | Optics · polarisation | 3.59..3.63 | m=2 neg=0 part=C
Light with $\mathbf E = E_{01}\sin(kz - \omega t)\,\hat\imath + E_{02}\sin(kz - \omega t + \pi/6)\,\hat\jmath$, where $E_{01} = 4$ V/m and $E_{02} = 2$ V/m, passes through an ideal linear polariser whose transmission axis lies in the $xy$-plane at $60^\circ$ to the $x$-axis. Find the amplitude of the emerging light in V/m, to two decimal places.

### Method 1: Shortcut, add the projected components as phasors
1. Along the axis $\hat u = (\cos60^\circ, \sin60^\circ)$ the passed field is $E_{01}\cos60^\circ\sin\phi + E_{02}\sin60^\circ\sin(\phi + \pi/6)$, with $\phi = kz - \omega t$.
2. That is $2\sin\phi + \sqrt3\sin(\phi + \pi/6)$: two waves of amplitudes 2 and $\sqrt3$ with a $30^\circ$ phase difference.
3. Amplitude $= \sqrt{2^2 + 3 + 2\cdot2\sqrt3\cos30^\circ} = \sqrt{4 + 3 + 6} = \sqrt{13} \approx 3.61$ V/m. **Answer 3.61 (key range 3.59 to 3.63).**
4. Treating the two components as in phase would give $2 + \sqrt3 \approx 3.73$; treating them as $90^\circ$ apart would give $\sqrt7 \approx 2.65$.

### Check it by computer
```python
import numpy as np
phi = np.linspace(0, 2*np.pi, 100001)
E = 4*np.cos(np.pi/3)*np.sin(phi) + 2*np.sin(np.pi/3)*np.sin(phi + np.pi/6)
print(round(E.max(), 3), round(np.sqrt(13), 3))   # 3.606 3.606
```

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Polarizer](https://en.wikipedia.org/wiki/Polarizer)

## Q58 | num | Optics · wedge films | 24 | m=2 neg=0 part=C
A wedge-shaped soap film of refractive index 1.25 is viewed in reflected light of wavelength 600 nm at near-normal incidence, and 10 fringes are seen per cm. Find the wedge angle in units of $10^{-5}$ rad (an integer).

### Method 1: Shortcut, fringe width $\beta = \lambda/(2n\alpha)$
1. Neighbouring dark fringes are where the film thickness changes by $\lambda/2n$; along the wedge thickness grows by $\alpha$ per unit length, so the fringe width is $\beta = \dfrac{\lambda}{2n\alpha}$.
2. 10 fringes per cm means $\beta = 1$ mm.
3. $\alpha = \dfrac{\lambda}{2n\beta} = \dfrac{600\times10^{-9}}{2\times1.25\times10^{-3}} = 2.4\times10^{-4}$ rad $= 24\times10^{-5}$ rad. **Answer 24.**
4. Leaving out the refractive index gives 30; leaving out the 2 gives 48.

### Check it by computer
```python
print(600e-9 / (2 * 1.25 * 1e-3) / 1e-5)   # 24.0
```

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Thin-film interference](https://en.wikipedia.org/wiki/Thin-film_interference)

## Q60 | num | Kinetic theory · mean free path | 0.70..1.20 | m=2 neg=0 part=C
A chamber at 27 °C holds a gas whose molecules have diameter 0.35 nm. To what pressure must it be pumped so that the mean free path is 1 km? Give the answer in units of $10^{-5}$ Pa to two decimal places, with $k_B = 1.38\times10^{-23}$ J/K.

### Method 1: Shortcut, $\lambda = \dfrac{k_BT}{\sqrt2\pi d^2p}$
1. Solve for $p$: $p = \dfrac{k_BT}{\sqrt2\pi d^2\lambda}$.
2. $p = \dfrac{1.38\times10^{-23}\times300}{1.414\times\pi\times(0.35\times10^{-9})^2\times10^{3}} \approx 7.6\times10^{-6}$ Pa $= 0.76\times10^{-5}$ Pa. **Answer 0.76 (key range 0.70 to 1.20).**
3. The key's wide range also accepts the simpler formula without $\sqrt2$, which gives about 1.08.

### Check it by computer
```python
import math
kT = 1.38e-23 * 300.15
d, lam = 0.35e-9, 1e3
print(round(kT / (math.sqrt(2)*math.pi*d*d*lam) / 1e-5, 2))   # 0.76
print(round(kT / (math.pi*d*d*lam) / 1e-5, 2))                # 1.08
```

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Mean free path](https://en.wikipedia.org/wiki/Mean_free_path)

