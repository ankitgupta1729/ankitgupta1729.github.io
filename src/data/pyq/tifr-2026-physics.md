---
id: tifr-2026-physics
exam: tifr
year: 2026
subject: Physics
title: TIFR GS 2026, Physics (PhD)
paper: https://www.tifr.res.in/academics/docs/past_QP/GS2026_QP_Physics_PhD.pdf
source: official
status: verified
key: The official paper marks the correct choice of every question in red; every answer here agrees with it (A13 accepts two options, see its note).
marking: 40 multiple-choice questions with four options each. Section A has 25 questions on general physics and mathematics, Section C has 15 harder ones. The posted paper does not print the marks; see TIFR's exam instructions for the scheme.
notes: This is the PhD paper; TIFR also posts a separate Integrated PhD paper for 2026. Questions are restated in our own words, and figures are described in words; open the official PDF for the exact wording and drawings.
---

## A1 | mcq | Mechanics · kinematics of a curved path | a | part=A
A particle moves in a plane with a velocity and an acceleration that are both continuous in time. The figure shows its path: a smooth curve that makes a loop and, at one point, comes to a sharp spike (a cusp), where the path reverses direction. At a point $P$ at the bottom of the loop, where the path is curving, an arrow $\vec a$ is drawn tipped slightly below the direction of motion, that is, towards the outside of the bend (the convex side). (1) Can the path have this shape? (2) Can the acceleration at $P$ point as drawn?
- (1) Yes, (2) No
- (1) Yes, (2) Yes
- (1) No, (2) No
- (1) No, (2) Yes

### Method 1: Shortcut, a cusp needs only a stop; acceleration must point into the bend
1. A sharp corner looks impossible, but it is not: if the particle slows to rest exactly at the spike and then moves off backwards, the velocity is continuous (it passes through zero). A point on the rim of a rolling wheel traces cusps in exactly this way (a cycloid). So (1) is **Yes**.
2. Split the acceleration into a part along the path, $dv/dt$, and a part across it, $v^2/\rho$, where $\rho$ is the radius of curvature.
3. The across part always points towards the centre of curvature, that is, into the concave side of the bend. An acceleration pointing towards the convex side has a component away from the centre, which cannot happen on a curved stretch. So (2) is **No**. **Answer (a).**

### Method 2: Why the other options fail
1. (c) and (d) say the shape is impossible; they forget that a particle can come to rest at the tip and reverse, keeping $\vec v$ continuous.
2. (b) would need the normal acceleration to point outwards, which would bend the path the other way.

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Cycloid (cusps of a rolling point)](https://en.wikipedia.org/wiki/Cycloid)

## A2 | mcq | Fluids · Bernoulli's equation | a | part=A
A steady, incompressible stream of air of density $\rho = 1.2\ \text{kg/m}^3$ blows horizontally at $v_0 = 15$ m/s towards a hill of height $h = 50$ m. Over the hilltop the streamlines crowd together and the speed rises to $v_1 = 19.5$ m/s. Roughly what is the pressure at the base minus the pressure at the top?
- $681\ \text{N/m}^2$
- $495\ \text{N/m}^2$
- $588\ \text{N/m}^2$
- $93\ \text{N/m}^2$

### Method 1: Shortcut, Bernoulli along a streamline
1. Along a streamline, $p + \tfrac12\rho v^2 + \rho g y$ is constant. Take the base at $y = 0$ and the top at $y = h$.
2. So $p_0 - p_1 = \rho g h + \tfrac12\rho\,(v_1^2 - v_0^2)$.
3. Height part: $1.2 \times 9.8 \times 50 = 588$ Pa. Speed part: $0.6 \times (380.25 - 225) = 93.2$ Pa.
4. Total $\approx 681$ Pa. **Answer (a).**

### Method 2: Spot the traps
1. 588 Pa (c) is the height term alone and 93 Pa (d) is the speed term alone; the question needs both.
2. 495 Pa (b) is $588 - 93$: it subtracts the speed term, as if the air slowed down at the top.

### Check it by computer
```python
rho, g, h, v0, v1 = 1.2, 9.8, 50, 15, 19.5
print(round(rho*g*h + 0.5*rho*(v1**2 - v0**2), 1))  # 681.1
```

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Bernoulli's principle](https://en.wikipedia.org/wiki/Bernoulli%27s_principle)

## A3 | mcq | Experimental physics · propagation of errors | a | part=A
A simple pendulum is used to measure $g$. The length is $L = 1.00 \pm 0.01$ m and 50 oscillations take $t_{50} = 100.0 \pm 1.0$ s. Taking the two errors as independent, what is $g$ with its uncertainty?
- $9.87 \pm 0.22\ \text{m/s}^2$
- $9.87 \pm 0.11\ \text{m/s}^2$
- $9.87 \pm 0.44\ \text{m/s}^2$
- $9.87 \pm 0.05\ \text{m/s}^2$

### Method 1: Shortcut, add relative errors in quadrature
1. The period is $T = t_{50}/50 = 2.000$ s, so $g = 4\pi^2 L/T^2 = 4\pi^2 \times 1.00/4 = 9.87\ \text{m/s}^2$.
2. For $g \propto L\,T^{-2}$, the relative errors combine as $\dfrac{\delta g}{g} = \sqrt{\left(\dfrac{\delta L}{L}\right)^2 + \left(2\dfrac{\delta T}{T}\right)^2}$. The power 2 on $T$ doubles its relative error.
3. $\delta L/L = 0.01$ and $\delta T/T = 1.0/100 = 0.01$, so $\delta g/g = \sqrt{0.0001 + 0.0004} = 0.0224$.
4. $\delta g = 0.0224 \times 9.87 = 0.22\ \text{m/s}^2$. **Answer (a).**

### Method 2: Why the other values appear
1. Forgetting the factor 2 on the time error gives $\sqrt{0.01^2+0.01^2}\times 9.87 = 0.14$, which is not offered; 0.11 (b) is simply half the correct value and 0.44 (c) is double it.
2. 0.05 (d) is too small: the time error alone already contributes $2 \times 0.01 \times 9.87 = 0.20$.

### Check it by computer
```python
import math
L, dL, t, dt = 1.00, 0.01, 100.0, 1.0
T = t/50; g = 4*math.pi**2*L/T**2
dg = g*math.sqrt((dL/L)**2 + (2*dt/t)**2)
print(round(g, 2), round(dg, 2))  # 9.87 0.22
```

### Sources
- [Propagation of uncertainty](https://en.wikipedia.org/wiki/Propagation_of_uncertainty)
- [NIST/SEMATECH e-Handbook: propagation of error](https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc55.htm)

## A4 | mcq | Mathematical physics · Pauli matrices | a | part=A
Let $A = (a_0 + i\,\vec\sigma\cdot\vec a)(a_0 - i\,\vec\sigma\cdot\vec a)^{-1}$, where $a_0$ is a non-zero real number, $\vec a$ is a non-zero real 3-vector and $\vec\sigma = (\sigma_x, \sigma_y, \sigma_z)$ are the Pauli matrices. The matrix $A$ is:
- unitary but not Hermitian
- Hermitian but not unitary
- both unitary and Hermitian
- neither unitary nor Hermitian

### Method 1: Shortcut, a Cayley transform of a Hermitian matrix
1. $H = \vec\sigma\cdot\vec a$ is Hermitian, and its eigenvalues are $\pm|\vec a|$ (because $H^2 = |\vec a|^2 I$).
2. $A = (a_0 + iH)(a_0 - iH)^{-1}$ is a function of $H$, so it has the same eigenvectors, with eigenvalues $\lambda_\pm = \dfrac{a_0 \pm i|\vec a|}{a_0 \mp i|\vec a|}$.
3. Each $\lambda_\pm$ is a complex number divided by its conjugate, so $|\lambda_\pm| = 1$: $A$ is unitary.
4. A Hermitian matrix needs real eigenvalues. $\lambda_+$ is real only if $a_0|\vec a| = 0$, which is excluded. So $A$ is not Hermitian. **Answer (a).**

### Method 2: Direct check
1. $A^\dagger = \left[(a_0 - iH)^{-1}\right]^\dagger (a_0 + iH)^\dagger = (a_0 + iH)^{-1}(a_0 - iH)$.
2. All these factors commute (they are functions of one matrix $H$), so $A^\dagger A = I$: unitary.
3. $A^\dagger = A^{-1} \ne A$ unless $A^2 = I$, which would need $\lambda_\pm = \pm 1$; that fails, so (b), (c) and (d) are out.

### Check it by computer
```python
import numpy as np
sx = np.array([[0,1],[1,0]]); sy = np.array([[0,-1j],[1j,0]]); sz = np.array([[1,0],[0,-1]])
a0, a = 0.7, np.array([0.3, -1.2, 0.5])
H = a[0]*sx + a[1]*sy + a[2]*sz
A = (a0*np.eye(2) + 1j*H) @ np.linalg.inv(a0*np.eye(2) - 1j*H)
print(np.allclose(A.conj().T @ A, np.eye(2)), np.allclose(A, A.conj().T))  # True False
```

### Sources
- [Lesson: Angular momentum and spin](/lessons/angular-momentum-and-spin)
- [Cayley transform](https://en.wikipedia.org/wiki/Cayley_transform)

## A5 | mcq | Electrostatics · dielectric boundary | a | part=A
A positive point charge $+q$ sits in a dielectric of permittivity $\epsilon_1$ just above a flat interface; below the interface is a second dielectric of permittivity $\epsilon_2$. The figure shows lines of the displacement field $\vec D$ spreading out from the charge: below the interface the lines are noticeably more numerous and bend away from the vertical more than they would without the interface. Which is true?
- $\epsilon_2 > \epsilon_1$, and the net (bound) surface charge on the interface is negative
- $\epsilon_1 > \epsilon_2$, and the net surface charge on the interface is positive
- $\epsilon_2 > \epsilon_1$, and the net surface charge on the interface is positive
- $\epsilon_1 > \epsilon_2$, and the net surface charge on the interface is negative

### Method 1: Shortcut, field lines prefer the higher permittivity
1. At the interface the normal component of $\vec D$ is continuous, while the tangential component scales with $\epsilon$ (because tangential $\vec E$ is continuous). So $\tan\theta_2/\tan\theta_1 = \epsilon_2/\epsilon_1$: lines entering a higher-$\epsilon$ medium tilt away from the normal and the medium draws in more flux.
2. The figure shows exactly this below the interface, so $\epsilon_2 > \epsilon_1$.
3. The image-charge solution for a charge in medium 1 gives an image charge, and a total bound charge on the interface, proportional to $-q\,\dfrac{\epsilon_2-\epsilon_1}{\epsilon_2+\epsilon_1}$. For $\epsilon_2 > \epsilon_1$ this is negative: the more polarisable medium pulls its negative ends towards $+q$. **Answer (a).**

### Method 2: Physical picture
1. A dielectric with larger $\epsilon$ polarises more. Its dipoles turn their negative ends towards the positive charge, leaving a sheet of negative bound charge on the face nearest $+q$.
2. That negative sheet attracts the field lines downwards, which is why the $\vec D$ lines crowd into the lower medium. Options (b), (c), (d) get either the inequality or the sign backwards.

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [MIT OCW 8.02: Electricity and Magnetism](https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/)

## A6 | mcq | Wave optics · thin-film interference | a | part=A
A thin oil film ($n_{oil} = 1.40$) floats on water ($n_{water} = 1.33$). White light falls on it at normal incidence from air, and in the light reflected straight back, green light of wavelength $\lambda_0 = 560$ nm (in air) is strengthened. What is the smallest possible thickness of the film?
- 100 nm
- 2000 nm
- 200 nm
- 360 nm

### Method 1: Shortcut, count the phase flips
1. Reflection off a denser medium flips the phase by $\pi$. At air to oil ($1.00 \to 1.40$) there is a flip; at oil to water ($1.40 \to 1.33$) there is none. One flip in total.
2. With one flip, bright reflection needs $2 n t = \left(m + \tfrac12\right)\lambda_0$.
3. The smallest thickness ($m = 0$) is $t = \dfrac{\lambda_0}{4n} = \dfrac{560}{4 \times 1.40} = 100$ nm. **Answer (a).**

### Method 2: Why not the others
1. 200 nm (c) is $\lambda_0/2n$, the answer if there were zero or two flips; that is the condition for a dark green reflection here.
2. 360 nm (d) and 2000 nm (b) are not of the form $(2m+1) \times 100$ nm for any whole $m$ (300 nm and 500 nm would be the next bright thicknesses).

### Check it by computer
```python
lam, n = 560, 1.40
print([round((m + 0.5)*lam/(2*n)) for m in range(4)])  # [100, 300, 500, 700]
```

### Sources
- [Lesson: Optics, rays and waves](/lessons/optics-ray-and-wave)
- [Thin-film interference](https://en.wikipedia.org/wiki/Thin-film_interference)

## A7 | mcq | Electrostatics · Laplace's equation | a | part=A
Four infinitely long, very thin electrodes run parallel to the $z$ axis through the points $(\pm a, 0)$ and $(0, \pm a)$ of the $xy$ plane. The two on the $x$ axis are held at $+V_0$, the two on the $y$ axis at $-V_0$, and the potential at the origin is 0. What is the electric field in the region between the electrodes (near the axis)?
- $\vec E = -\dfrac{2V_0}{a^2}\,(x\,\hat x - y\,\hat y)$
- $\vec E = -\dfrac{V_0}{a}\,(\hat x - \hat y)$
- $\vec E = \dfrac{2\pi V_0}{a^2}\left(\sin\dfrac{2\pi x}{a}\,\hat x - \sin\dfrac{2\pi y}{a}\,\hat y\right)$
- $\vec E = -\dfrac{V_0}{x^2+y^2}\,(\hat x - \hat y)$

### Method 1: Shortcut, the quadrupole potential
1. The set-up is symmetric under $x \to -x$ and $y \to -y$, and changes sign when $x$ and $y$ are swapped. The simplest solution of Laplace's equation with these symmetries is $V = k(x^2 - y^2)$.
2. It is 0 at the origin, and at $(\pm a, 0)$ it must be $V_0$, so $k = V_0/a^2$. At $(0, \pm a)$ it gives $-V_0$, as required.
3. $\vec E = -\nabla V = -\dfrac{2V_0}{a^2}(x\,\hat x - y\,\hat y)$. **Answer (a).**

### Method 2: Test the options
1. Option (b) is a uniform field; its potential is linear, $V \propto x - y$, which is not symmetric under $x \to -x$.
2. Option (c) has divergence $\dfrac{4\pi^2V_0}{a^3}\left(\cos\dfrac{2\pi x}{a} - \cos\dfrac{2\pi y}{a}\right) \ne 0$ in general, so it would need free charge in empty space.
3. Option (d) blows up at the origin, where the potential is supposed to be a smooth 0. Only (a) is a valid charge-free field.

### Check it by computer
```python
import sympy as sp
x, y, a, V0 = sp.symbols('x y a V0', positive=True)
V = V0*(x**2 - y**2)/a**2
print(sp.diff(V, x, 2) + sp.diff(V, y, 2), V.subs({x: a, y: 0}), V.subs({x: 0, y: a}))  # 0 V0 -V0
```

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Quadrupole ion trap (the same field)](https://en.wikipedia.org/wiki/Quadrupole_ion_trap)

## A8 | mcq | Electronics · logic gates | a | part=A
Three rooms have smoke detectors D1, D2, D3, each giving logic True when it senses smoke. The alarm circuit uses only NAND gates: D1 and D2 each go into a NAND gate whose two inputs are tied together; those two outputs feed a third NAND; its output and D3 feed a fourth NAND; and that output goes into a fifth NAND with tied inputs, which drives the alarm. In which case will the alarm certainly ring?
- smoke in rooms 2 and 3
- smoke in rooms 1 and 2
- smoke in room 1 or room 2
- smoke in any two of the three rooms

### Method 1: Shortcut, read the gates left to right
1. A NAND with tied inputs is a NOT gate, so the first two gates give $\overline{D_1}$ and $\overline{D_2}$.
2. NAND of these is $\overline{\overline{D_1}\,\overline{D_2}} = D_1 + D_2$ (De Morgan): an OR gate.
3. The fourth gate gives $\overline{(D_1 + D_2)D_3}$ and the last NOT removes the bar. Alarm $= (D_1 + D_2)\,D_3$.
4. Rooms 2 and 3: $(0 + 1)\cdot 1 = 1$, it rings. **Answer (a).**

### Method 2: Why the others fail
1. Rooms 1 and 2 (b): $D_3 = 0$, so the output is 0.
2. "1 or 2" (c) also leaves $D_3 = 0$.
3. "Any two" (d) includes the pair 1 and 2, which does not ring, so it is not certain.

### Sources
- [Lesson: Combinational circuits](/lessons/combinational-circuits)
- [NAND logic](https://en.wikipedia.org/wiki/NAND_logic)

## A9 | mcq | Calculus · limits | a | part=A
Find $\displaystyle\lim_{x\to+\infty} x \log\left(\frac{x+1}{x-1}\right)$.
- 2
- 1
- 0
- the limit does not exist

### Method 1: Shortcut, $\log(1+u) \approx u$
1. Write $\dfrac{x+1}{x-1} = 1 + \dfrac{2}{x-1}$. For large $x$, $u = \dfrac{2}{x-1}$ is small.
2. $\log(1+u) \approx u$, so $x\log(\ldots) \approx \dfrac{2x}{x-1} \to 2$. **Answer (a).**

### Method 2: Series in $1/x$
1. $\log\dfrac{1+1/x}{1-1/x} = 2\left(\dfrac1x + \dfrac{1}{3x^3} + \dots\right)$ (the series of $2\,\text{artanh}(1/x)$).
2. Multiply by $x$: $2 + \dfrac{2}{3x^2} + \dots \to 2$. Options (b) and (c) come from dropping one of the two logs, and the limit clearly exists.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
print(sp.limit(x*sp.log((x+1)/(x-1)), x, sp.oo))  # 2
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [MIT OCW 18.01: Single Variable Calculus](https://ocw.mit.edu/courses/18-01-single-variable-calculus-fall-2006/)

## A10 | mcq | Probability · Bayes' theorem | a | part=A
In an underground experiment, interaction $A$ happens twice as often as interaction $B$. $A$ produces a detector signal with probability $1/8$, $B$ with probability $1/2$. Given that a signal is seen, what is the probability it came from $A$?
- $1/3$
- $1/5$
- $1/9$
- $2/3$

### Method 1: Shortcut, count 24 events
1. Imagine 24 interactions: 16 of type $A$ and 8 of type $B$ (twice as many $A$).
2. Signals: $16 \times \tfrac18 = 2$ from $A$ and $8 \times \tfrac12 = 4$ from $B$.
3. Of 6 signals, 2 are from $A$: $2/6 = 1/3$. **Answer (a).**

### Method 2: Bayes' formula
1. $P(A) = 2/3$, $P(B) = 1/3$.
2. $P(A \mid S) = \dfrac{\frac23\cdot\frac18}{\frac23\cdot\frac18 + \frac13\cdot\frac12} = \dfrac{1/12}{1/12 + 2/12} = \dfrac13$.
3. The trap is (d), $2/3$, which is just the prior $P(A)$ and ignores how much better $B$ is at making signals.

### Check it by computer
```python
from fractions import Fraction as F
pA, pB = F(2, 3), F(1, 3)
print(pA*F(1, 8) / (pA*F(1, 8) + pB*F(1, 2)))  # 1/3
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Bayes' theorem](https://en.wikipedia.org/wiki/Bayes%27_theorem)

## A11 | mcq | Thermodynamics · adiabatic process | a | part=A
A gas obeys $\left(p + \dfrac{a}{v^2}\right)(v - b) = RT$, where $v$ is the molar volume, and its molar internal energy is $U(T, v) = \tfrac32 RT - \dfrac{a}{v}$. Which equation describes a reversible adiabatic change at fixed amount of gas?
- $(v-b)^2\,T^3 = \text{constant}$
- $(v-b)^2\,T^{-3} = \text{constant}$
- $(v-b)^2\,T^{3/2} = \text{constant}$
- $(v-b)^2\,T^{-3/2} = \text{constant}$

### Method 1: Shortcut, $dU + p\,dv = 0$
1. Adiabatic and reversible means $dQ = dU + p\,dv = 0$.
2. $dU = \tfrac32 R\,dT + \dfrac{a}{v^2}dv$ and $p = \dfrac{RT}{v-b} - \dfrac{a}{v^2}$.
3. Adding, the $a/v^2$ terms cancel: $\tfrac32 R\,dT + \dfrac{RT}{v-b}dv = 0$, so $\tfrac32\dfrac{dT}{T} = -\dfrac{dv}{v-b}$.
4. Integrating, $T^{3/2}(v-b) = $ const; squaring, $(v-b)^2T^3 = $ const. **Answer (a).**

### Method 2: Sanity check with the ideal gas
1. With $a = b = 0$ this is a monatomic ideal gas, for which $TV^{\gamma-1} = TV^{2/3}$ is constant, i.e. $V^2T^3$ constant.
2. Only (a) reduces to this. (b) and (d) have $T$ rising as the gas expands, which is wrong for adiabatic expansion; (c) has the wrong power.

### Check it by computer
```python
import sympy as sp
T, v, a, b, R = sp.symbols('T v a b R', positive=True)
U = sp.Rational(3, 2)*R*T - a/v
p = R*T/(v - b) - a/v**2
dTdv = -(sp.diff(U, v) + p)/sp.diff(U, T)       # slope dT/dv along dQ = 0
f = (v - b)**2*T**3
print(sp.simplify(sp.diff(f, v) + sp.diff(f, T)*dTdv))  # 0, so f is constant
```

### Sources
- [Lesson: Laws of thermodynamics](/lessons/thermodynamics-laws)
- [Van der Waals equation](https://en.wikipedia.org/wiki/Van_der_Waals_equation)

## A12 | mcq | Electricity · Drude model | a | part=A
Electrons in a metal are pushed by a constant field $\vec E$ and feel a drag force $-\eta\vec v$ from the medium. If the electron density is $n$ and the current is steady, what is the conductivity $\sigma$?
- $\sigma = \dfrac{ne^2}{\eta}$
- $\sigma = \dfrac{ne^2E}{\eta}$
- $\sigma = \dfrac{ne^2}{m\eta}$
- $\sigma = \dfrac{neE}{m\eta}$

### Method 1: Shortcut, forces balance at steady current
1. Steady current means constant drift velocity, so the forces cancel: $eE = \eta v_d$, giving $v_d = eE/\eta$.
2. Current density $j = n e v_d = \dfrac{ne^2}{\eta}E$.
3. Since $j = \sigma E$, $\sigma = ne^2/\eta$. **Answer (a).**

### Method 2: Units kill the rest
1. Conductivity cannot depend on $E$ (Ohm's law is linear), which rules out (b) and (d).
2. Here $\eta$ already has units of force per speed (kg/s), so an extra $1/m$ as in (c) gives wrong units. In the usual Drude form, $\eta = m/\tau$ and (a) becomes the familiar $ne^2\tau/m$.

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Drude model](https://en.wikipedia.org/wiki/Drude_model)

## A13 | mcq | Solid state · thermistors | a | part=A note="Official note: both (a) and (b) are accepted for full marks."
A thermistor reads temperature through the change in electrical resistivity of a material. Which kind of material is best suited for thermistors working between $-100\,^\circ$C and $300\,^\circ$C?
- semiconductors
- metals
- superconductors
- a gas of atoms

### Method 1: Shortcut, which resistivities change usefully with temperature
1. Semiconductors: carriers are thermally excited, so resistance falls roughly exponentially with temperature. This large, sensitive change is what an ordinary (NTC) thermistor uses.
2. Metals: resistance rises almost linearly with temperature over a wide range; platinum resistance thermometers work across exactly this kind of range. The paper notes that either can be right depending on the application, so both earn full marks.
3. A superconductor has zero resistance below a low critical temperature, useless across $-100$ to $300\,^\circ$C, and a gas is not a practical resistive sensor. **Answer (a) (or (b)).**

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [Thermistor](https://en.wikipedia.org/wiki/Thermistor)

## A14 | mcq | Modern physics · electron diffraction | a | part=A
An electron beam is accelerated through a potential difference $V$ and hits a crystal of lattice constant $5$ Å. Roughly what is the smallest $V$ for which the beam can resolve the crystal?
- 5 V
- 30 V
- 300 V
- 0.5 V

### Method 1: Shortcut, wavelength comparable to the spacing
1. To resolve (diffract from) the lattice, the de Broglie wavelength must be about the lattice spacing or less: $\lambda \lesssim 5$ Å.
2. For electrons, $\lambda = \dfrac{h}{\sqrt{2meV}} \approx \dfrac{12.27}{\sqrt{V}}$ Å with $V$ in volts.
3. $\lambda = 5$ Å needs $V = (12.27/5)^2 \approx 6$ V. The closest option is 5 V. **Answer (a).**

### Method 2: The order-of-magnitude view
1. Strictly, Bragg's law $2d\sin\theta = \lambda$ allows any $\lambda < 2d$, which would push the threshold down to about 1.5 V. Either way, the answer is a few volts.
2. 0.5 V gives $\lambda \approx 17$ Å, longer than $2d = 10$ Å, so no diffraction at all; 30 V and 300 V work but are not the minimum.

### Check it by computer
```python
import math
h, m, e = 6.626e-34, 9.109e-31, 1.602e-19
lam = lambda V: h/math.sqrt(2*m*e*V)*1e10   # in angstrom
print([round(lam(V), 2) for V in (0.5, 5, 30, 300)])  # [17.35, 5.49, 2.24, 0.71]
```

### Sources
- [Lesson: Optics, rays and waves](/lessons/optics-ray-and-wave)
- [Matter wave (de Broglie wavelength)](https://en.wikipedia.org/wiki/Matter_wave)

## A15 | mcq | Electrostatics · multipole expansion | a | part=A
Point charges sit in the $xy$ plane on a square with corners $(\pm1, \pm1, 0)$: $-q$ at $(-1, 1)$, $+q$ at $(1, 1)$, $+q$ at $(-1, -1)$, $-q$ at $(1, -1)$; $+q$ at the edge midpoints $(\pm1, 0)$; and $-2q$ at the centre. Far away (distance $r$), the electric field falls off as:
- $1/r^4$
- $1/r^2$
- $1/r^3$
- $1/r^5$

### Method 1: Shortcut, find the first moment that is not zero
1. Total charge: $-1+1+1-1+1+1-2 = 0$. No monopole, so no $1/r^2$.
2. Dipole moment: the $x$ components are $(+1) + 1 + (-1) + (-1) + (-1) + 1 = 0$ (in units of $q$), and the $y$ components also cancel. No $1/r^3$.
3. The quadrupole is not zero: for example $\sum q\,xy = (-1)(-1) + (1)(1) + (1)(1) + (-1)(-1) = 4q \ne 0$ from the corners.
4. A quadrupole potential falls as $1/r^3$, so its field falls as $1/r^4$. **Answer (a).**

### Method 2: Why not $1/r^5$
1. $1/r^5$ would need the quadrupole to vanish as well, leaving an octupole. One non-zero quadrupole component is enough to rule it out.

### Check it by computer
```python
import numpy as np
ch = [(-1,1,-1),(1,1,1),(-1,0,1),(0,0,-2),(1,0,1),(-1,-1,1),(1,-1,-1)]
Q = sum(q*(3*np.outer([x,y],[x,y]) - (x*x+y*y)*np.eye(2)) for x,y,q in ch)
print(sum(q for *_, q in ch), sum(q*x for x,_,q in ch), sum(q*y for _,y,q in ch), Q.tolist())
# 0 0 0 [[4.0, 12.0], [12.0, -2.0]]
```

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Multipole expansion](https://en.wikipedia.org/wiki/Multipole_expansion)

## A16 | mcq | Electronics · driving an LED | a | part=A
A 9 V battery and a switch drive an LED, followed by one of four networks to ground. Which works best to get light from the LED once the switch is closed? (a) a resistor in series; (b) an inductor and a resistor in parallel; (c) an inductor and a capacitor in parallel; (d) a capacitor in series.
- LED with a series resistor
- LED with an inductor in parallel with a resistor
- LED with an inductor in parallel with a capacitor
- LED with a series capacitor

### Method 1: Shortcut, think about the steady state
1. Long after the switch closes, an inductor acts like a plain wire and a capacitor like a break.
2. (b) and (c): the inductor shorts the parallel element, so nothing limits the current and the LED burns out.
3. (d): the capacitor charges and then blocks the current, so the LED gives only a brief flash.
4. (a): the resistor sets a steady, safe current $I = (9 - V_{LED})/R$. **Answer (a).**

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [LED circuit](https://en.wikipedia.org/wiki/LED_circuit)

## A17 | mcq | Waves · phase and group velocity | a | part=A
For light in some medium, the plot of $\omega$ against $k$ (linear axes) is shown near the green frequency $\omega_{green}$: the curve bends upwards, getting steeper as $k$ grows, and the slope at $\omega_{green}$ is larger than the slope of the line from the origin to that point. Which statement is correct?
- The phase velocity of green light is smaller than its group velocity.
- The refractive index for red light is smaller than for blue light.
- The phase velocity of green light is larger than its group velocity.
- Light in this medium travels at the same speed as in vacuum for green light.

### Method 1: Shortcut, compare a slope with a chord
1. Phase velocity is $\omega/k$, the slope of the line from the origin to the point. Group velocity is $d\omega/dk$, the slope of the curve.
2. The curve is steeper than the chord at $\omega_{green}$, so $v_g > v_p$. **Answer (a).**

### Method 2: What it says about $n$
1. $n = ck/\omega = c/v_p$. As $\omega$ rises along this curve, $\omega/k$ rises, so $n$ falls with frequency: anomalous dispersion.
2. Then red light (lower $\omega$) has the larger index, so (b) is false. (c) is the normal-dispersion case, and (d) would need $\omega = ck$, a straight line through the origin.

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Group velocity](https://en.wikipedia.org/wiki/Group_velocity)

## A18 | mcq | Atomic physics · natural linewidth | a | part=A
The $n = 2 \to n = 1$ transition of hydrogen has a decay rate of about $6 \times 10^8$ per second. With $E_n = -13.6/n^2$ eV, the uncertainty (spread) in the emitted wavelength is closest to:
- 30 fm
- 0.1 fm
- 122 nm
- 19.4 nm

### Method 1: Shortcut, frequency spread equals the decay rate
1. The line is at $E = 13.6\left(1 - \tfrac14\right) = 10.2$ eV, so $\lambda = hc/E = 1240/10.2 \approx 121.6$ nm.
2. A state living for $\tau = 1/\Gamma$ has a frequency spread $\Delta\nu \approx \Gamma = 6 \times 10^8$ Hz (energy-time uncertainty in the form $\Delta E\,\Delta t \approx h$).
3. $\Delta\lambda = \dfrac{\lambda^2}{c}\Delta\nu = \dfrac{(1.216\times10^{-7})^2 \times 6\times10^8}{3\times10^8} \approx 3\times10^{-14}$ m $= 30$ fm. **Answer (a).**

### Method 2: The $\hbar$ version and the traps
1. Using $\Delta E = \hbar\Gamma$ instead gives a value $2\pi$ times smaller, about 5 fm. It is still far closer to 30 fm than to 0.1 fm, so the choice does not change.
2. 122 nm (c) is the wavelength itself, not its spread, and 19.4 nm (d) is unrelated to this line.

### Check it by computer
```python
import math
lam = 1239.84/(13.6*0.75)*1e-9; c = 2.998e8; G = 6e8
print(round(lam*1e9, 1), round(lam**2*G/c*1e15, 1), round(lam**2*G/(2*math.pi*c)*1e15, 1))  # 121.6 29.6 4.7
```

### Sources
- [Lesson: The hydrogen atom](/lessons/hydrogen-atom)
- [Spectral line: natural broadening](https://en.wikipedia.org/wiki/Spectral_line#Natural_broadening)

## A19 | mcq | Quantum mechanics · symmetry of eigenstates | a | part=A
A particle of mass $m$ in three dimensions has $H = \dfrac{p^2}{2m} + \tfrac12 m\omega^2(x^2 + y^2 + z^2) + \lambda(x^6 + y^6)$ with $\lambda > 0$. If $\psi_3(\vec r)$ is the third excited state, which is correct?
- $|\psi_3(\vec r)|^2 = |\psi_3(-\vec r)|^2$
- $\psi_3$ is an eigenstate of $L^2$
- $\psi_3$ is an eigenstate of $L_z$
- $\psi_3$ is an eigenstate of $p_z$

### Method 1: Shortcut, which symmetries survive the $\lambda$ term
1. The potential is unchanged under $\vec r \to -\vec r$, so parity commutes with $H$. The problem also separates into $x$, $y$ and $z$ parts, and each one-dimensional eigenfunction is even or odd.
2. So every eigenstate (including combinations within a degenerate level, whose members share the same parity here) satisfies $\psi(-\vec r) = \pm\psi(\vec r)$, and hence $|\psi(\vec r)|^2 = |\psi(-\vec r)|^2$. **Answer (a).**

### Method 2: Why the others fail
1. $x^6 + y^6$ is not rotationally symmetric, so $L^2$ is not conserved: (b) fails.
2. It is not symmetric under rotation about $z$ by an arbitrary angle (only by multiples of $90^\circ$), so $L_z$ does not commute with $H$: (c) fails.
3. A bound state cannot be a momentum eigenstate, since that would be a plane wave: (d) fails.

### Sources
- [Lesson: The quantum harmonic oscillator](/lessons/harmonic-oscillator-quantum)
- [Parity (physics)](https://en.wikipedia.org/wiki/Parity_(physics))

## A20 | mcq | Mathematical methods · series | a | part=A
Consider $S = \displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{3/2}}$. Which is correct?
- $S$ converges and $S > 2$
- $S$ converges and $S < 2$
- $S$ converges and $S = 2$
- $S$ diverges

### Method 1: Shortcut, $p$-series plus an integral bound
1. It is a $p$-series with $p = 3/2 > 1$, so it converges; (d) is out.
2. Lower bound by an integral: $S > \displaystyle\int_1^\infty x^{-3/2}\,dx = 2$, because each term $n^{-3/2}$ is larger than the area under $x^{-3/2}$ from $n$ to $n+1$.
3. So $S > 2$. In fact $S = \zeta(3/2) \approx 2.612$. **Answer (a).**

### Check it by computer
```python
from scipy.special import zeta
print(round(zeta(1.5), 3))  # 2.612
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Riemann zeta function](https://en.wikipedia.org/wiki/Riemann_zeta_function)

## A21 | mcq | Mechanics · central-force orbits | a | part=A
A relativistic particle of mass $m$ and angular momentum $L$ moves around a mass $M$ in the effective potential $V(r) = -\dfrac{GMm}{r} + \dfrac{L^2}{2mr^2} - \dfrac{GML^2}{mc^2r^3}$, where the last term is the relativistic correction. For large enough $L$, the particle has:
- two circular orbits; the smaller is unstable and the larger is stable
- two circular orbits; the smaller is stable and the larger is unstable
- three circular orbits; the middle one is unstable and the others stable
- three circular orbits; the middle one is stable and the others unstable

### Method 1: Shortcut, look at the shape of $V(r)$
1. At small $r$ the $-1/r^3$ term wins, so $V \to -\infty$. At large $r$ the $-1/r$ term wins, so $V \to 0^-$. In between, the $+1/r^2$ term can push $V$ up.
2. Going outwards, $V$ therefore rises to a hump (a maximum) and then falls into a dip (a minimum) before creeping up to 0.
3. Circular orbits sit where $V'(r) = 0$: the inner one at the hump is unstable, the outer one in the dip is stable. **Answer (a).**

### Method 2: Count the roots
1. $V'(r) = 0$ times $r^4$ gives $GMm\,r^2 - \dfrac{L^2}{m}r + \dfrac{3GML^2}{mc^2} = 0$, a quadratic in $r$: at most two circular orbits, so (c) and (d) are out.
2. Real roots need $L^4/m^2 > 12G^2M^2L^2/c^2$, i.e. $L > 2\sqrt3\,GMm/c$: this is the "large enough $L$" condition.
3. Between the roots $V'$ is negative (the quadratic is negative there), so the smaller root is a maximum and the larger a minimum, ruling out (b).

### Check it by computer
```python
import numpy as np
G = M = m = c = 1.0; L = 4.0
V = lambda r: -G*M*m/r + L**2/(2*m*r**2) - G*M*L**2/(m*c**2*r**3)
for r0 in sorted(np.roots([G*M*m, -L**2/m, 3*G*M*L**2/(m*c**2)]).real):
    h = 1e-3; print(r0, "stable" if V(r0+h) + V(r0-h) - 2*V(r0) > 0 else "unstable")
# 4.0 unstable, then 12.0 stable
```

### Sources
- [Lesson: Lagrangian and Hamiltonian mechanics](/lessons/lagrangian-hamiltonian-mechanics)
- [Schwarzschild geodesics: effective potential](https://en.wikipedia.org/wiki/Schwarzschild_geodesics)

## A22 | mcq | Quantum mechanics · finite well next to a wall | a | part=A
A particle in one dimension sees an infinite wall for $x < 0$, a well of depth $V_0$ (potential $-V_0$) for $0 < x < L$, and zero potential for $x > L$. Keeping $V_0$ fixed, how does the ground-state energy $E_g$ change as the width $L$ grows? The four sketches are: (a) $E_g$ stays at 0 up to some width, then falls smoothly and levels off towards a negative value; (b) $E_g$ starts falling straight from $L = 0$ and levels off; (c) $E_g$ stays at 0 for a while, then falls ever more steeply without levelling off; (d) $E_g$ falls in a straight line from $L = 0$.
- sketch (a)
- sketch (b)
- sketch (c)
- sketch (d)

### Method 1: Shortcut, half of a symmetric well
1. The wall forces $\psi(0) = 0$, so the bound states are the odd states of a symmetric well of width $2L$. Unlike the 1D symmetric well, the odd states need a minimum width to exist.
2. Inside, $\psi \propto \sin kx$ with $k = \sqrt{2m(E+V_0)}/\hbar$. A bound state first appears when $kL$ reaches $\pi/2$ at $E = 0$: $L_c = \dfrac{\pi\hbar}{2\sqrt{2mV_0}}$. Below $L_c$ there is no bound state (we read $E_g$ as 0).
3. As $L \to \infty$ the ground state sinks towards the bottom of the well, $E_g \to -V_0$, approaching it like $-V_0 + \pi^2\hbar^2/(2mL^2)$: it levels off.
4. So $E_g$ is 0 up to $L_c$, then decreases and flattens towards $-V_0$. **Answer (a).**

### Method 2: Why the others fail
1. (b) and (d) put a bound state at every width; the wall makes that false.
2. (c) and (d) never level off, but the energy cannot go below $-V_0$.

### Check it by computer
```python
import numpy as np
from scipy.optimize import brentq
hbar = m = V0 = 1.0
def Eg(L):   # bound state: k cot(kL) = -kappa
    f = lambda E: np.sqrt(2*m*(E+V0))/np.tan(np.sqrt(2*m*(E+V0))*L) + np.sqrt(-2*m*E)
    xs = np.linspace(-V0 + 1e-9, -1e-9, 20000); fs = f(xs)
    for i in range(len(xs) - 1):
        if fs[i]*fs[i+1] < 0 and abs(fs[i]) < 50: return brentq(f, xs[i], xs[i+1])
    return 0.0
print(round(np.pi*hbar/(2*np.sqrt(2*m*V0)), 3), [round(Eg(L), 3) for L in (1.0, 1.5, 3, 10)])
# 1.111 [0.0, -0.145, -0.65, -0.957]
```

### Sources
- [Lesson: Particle in a box](/lessons/particle-in-a-box)
- [Finite potential well](https://en.wikipedia.org/wiki/Finite_potential_well)

## A23 | mcq | Statistical mechanics · heat capacity of a diatomic gas | a | part=A
An ideal classical gas of $N$ nitrogen molecules has heat capacity $C_v$ at constant volume. How does $C_v/(Nk_B)$ behave with temperature? (Ignore rotation about the molecular axis. The paper prints the ratio as $C_v/(Nk_BT)$; the options make sense only for $C_v/(Nk_B)$, which is what we use.)
- $3/2$ at very low $T$, $5/2$ near room temperature, $7/2$ at high $T$
- $7/2$ at very low $T$, $5/2$ near room temperature, $3/2$ at high $T$
- $3/2$ at very low $T$, $2$ near room temperature, $5/2$ at high $T$
- $3/2$ at very low $T$, $2$ near room temperature, $3$ at high $T$

### Method 1: Shortcut, unfreeze one kind of motion at a time
1. Translation (3 quadratic terms) is always active: $\tfrac32$.
2. Rotation about the two axes perpendicular to the bond switches on at a few kelvin for $N_2$ ($\theta_{rot} \approx 2.9$ K), adding $2 \times \tfrac12 = 1$: $\tfrac52$ at room temperature.
3. Vibration (kinetic plus potential, 2 quadratic terms) switches on near $\theta_{vib} \approx 3400$ K, adding 1: $\tfrac72$.
4. So the sequence is $\tfrac32 \to \tfrac52 \to \tfrac72$. **Answer (a).**

### Method 2: Why the others fail
1. (b) runs backwards: heating cannot freeze degrees of freedom.
2. (c) and (d) add only $\tfrac12$ for two rotational axes; each axis gives $\tfrac12$, so two give 1.

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Molar heat capacity of gases](https://en.wikipedia.org/wiki/Molar_heat_capacity#Diatomic_gases)

## A24 | mcq | Waves · seismic waves and bulk modulus | a | part=A
A longitudinal (P) wave from an earthquake travels 1000 km through the crust in 3 minutes. With crust density $2700\ \text{kg/m}^3$, and ignoring the shear modulus and any variation of density or modulus, the bulk modulus of the crust is closest to:
- $8.3 \times 10^{10}\ \text{N/m}^2$
- $2.1 \times 10^{11}\ \text{N/m}^2$
- $8.3 \times 10^{8}\ \text{N/m}^2$
- $2.1 \times 10^{9}\ \text{N/m}^2$

### Method 1: Shortcut, $v = \sqrt{B/\rho}$
1. Speed $v = 10^6\ \text{m}/180\ \text{s} = 5556$ m/s.
2. Ignoring shear, a longitudinal wave has $v = \sqrt{B/\rho}$, so $B = \rho v^2 = 2700 \times (5556)^2$.
3. $B \approx 8.3 \times 10^{10}$ Pa. **Answer (a).**

### Method 2: Spot the slips
1. Using 3 s or 1000 m by mistake changes the answer by factors of $60^2$ or $10^6$, giving the $10^8$ to $10^9$ options (c), (d).
2. $2.1 \times 10^{11}$ (b) is about $2.5$ times too big, as if the speed were about $1.6$ times larger.

### Check it by computer
```python
rho, v = 2700, 1e6/180
print(f"{rho*v**2:.2e}")  # 8.33e+10
```

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [P wave](https://en.wikipedia.org/wiki/P_wave)

## A25 | mcq | Complex analysis · conformal maps | a | part=A
The map $w = z^2$ is applied to a circle $C$ in the $z$-plane that passes through the origin and has its centre on the positive real axis. Which curve is the image of $C$? The sketches are: (a) a heart-shaped curve (cardioid) with its cusp at the origin, pointing towards negative real $w$; (b) a circle through the origin; (c) two equal circles touching at the origin, one on each side; (d) a rounded teardrop with two inward dents near the origin.
- sketch (a), a cardioid with its cusp at the origin
- sketch (b), a circle through the origin
- sketch (c), two touching circles
- sketch (d), a dented teardrop

### Method 1: Shortcut, square in polar form
1. A circle of radius $R$ through the origin, centred at $R$, is $z = R(1 + e^{i\theta})$. Write $1 + e^{i\theta} = 2\cos(\theta/2)\,e^{i\theta/2}$.
2. Then $w = z^2 = 4R^2\cos^2(\theta/2)\,e^{i\theta} = 2R^2(1 + \cos\theta)\,e^{i\theta}$.
3. In polar form $|w| = 2R^2(1 + \cos\varphi)$ with $\varphi = \theta$: exactly a cardioid, with its cusp at $w = 0$ (where $\theta = \pi$). **Answer (a).**

### Method 2: Why not the others
1. Squaring doubles angles. The circle meets the origin travelling vertically, from angle $+\pi/2$ to $-\pi/2$; doubling gives directions $\pm\pi$, both pointing along the negative real axis. The image curve comes back on itself there, forming a cusp, not the smooth crossing of a circle (b).
2. (c) would need the image to wind twice round, but the map is one-to-one on this circle (it lies in the right half-plane). (d) has dents, which a cardioid does not.

### Check it by computer
```python
import numpy as np
R = 1.0; th = np.linspace(0, 2*np.pi, 7)
w = (R*(1 + np.exp(1j*th)))**2
print(np.allclose(np.abs(w), 2*R**2*(1 + np.cos(np.angle(w)))))  # True: a cardioid
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Cardioid](https://en.wikipedia.org/wiki/Cardioid)

## C1 | mcq | Quantum mechanics · expectation values in a stationary state | a | part=C
A particle in one dimension has $H = \dfrac{p^2}{2m} + V(x)$, and $|\psi(0)\rangle$ is a normalised eigenstate of $H$. What is $\langle\psi(t)|\,\hat x\hat p\,|\psi(t)\rangle$? (Hint: consider $\dfrac{d}{dt}\langle x^2\rangle$.)
- $i\hbar/2$
- $-i\hbar$
- $\hbar$
- 0

### Method 1: Shortcut, stationary states change nothing
1. In an eigenstate every expectation value is constant, so $\dfrac{d}{dt}\langle x^2\rangle = 0$.
2. By Ehrenfest, $\dfrac{d}{dt}\langle x^2\rangle = \dfrac{i}{\hbar}\langle[H, x^2]\rangle = \dfrac{1}{m}\langle xp + px\rangle$. So $\langle xp + px\rangle = 0$.
3. Also $xp - px = i\hbar$, so $\langle xp - px\rangle = i\hbar$.
4. Adding the two and halving: $\langle xp\rangle = i\hbar/2$. **Answer (a).**

### Method 2: Why the tempting 0 is wrong
1. $xp$ is not Hermitian, so its expectation value need not be real. Only the symmetric part $\tfrac12(xp + px)$ has zero average; the antisymmetric part is fixed at $\tfrac12 i\hbar$ by the commutator.
2. For example, the harmonic oscillator ground state gives exactly $i\hbar/2$.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x', real=True); hbar, m, w = sp.symbols('hbar m omega', positive=True)
psi = (m*w/(sp.pi*hbar))**sp.Rational(1, 4)*sp.exp(-m*w*x**2/(2*hbar))   # oscillator ground state
print(sp.simplify(sp.integrate(psi*x*(-sp.I*hbar)*sp.diff(psi, x), (x, -sp.oo, sp.oo))))  # I*hbar/2
```

### Sources
- [Lesson: The quantum harmonic oscillator](/lessons/harmonic-oscillator-quantum)
- [Ehrenfest theorem](https://en.wikipedia.org/wiki/Ehrenfest_theorem)

## C2 | mcq | Quantum mechanics · spin-1 matrices | a | part=C
In the standard eigenbasis of $S^2$ and $S_z$ for a spin-1 particle (ordered $m = 1, 0, -1$), which matrix represents $S_x^2 - S_y^2$?
- $\hbar^2\begin{pmatrix}0&0&1\\0&0&0\\1&0&0\end{pmatrix}$
- $\hbar^2\begin{pmatrix}1&0&0\\0&2&0\\0&0&1\end{pmatrix}$
- $\hbar^2\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix}$
- $\hbar^2\begin{pmatrix}1&0&0\\0&0&0\\0&0&1\end{pmatrix}$

### Method 1: Shortcut, use ladder operators
1. $S_\pm = S_x \pm iS_y$ gives $S_+^2 + S_-^2 = 2(S_x^2 - S_y^2)$, so $S_x^2 - S_y^2 = \tfrac12(S_+^2 + S_-^2)$.
2. $S_+^2$ raises $m$ by 2: it only takes $m = -1$ to $m = +1$, with factor $\sqrt2\hbar \cdot \sqrt2\hbar = 2\hbar^2$. Likewise $S_-^2$ takes $+1$ to $-1$ with $2\hbar^2$.
3. Halving, the matrix has $\hbar^2$ in the two corner entries and zeros elsewhere. **Answer (a).**

### Method 2: Why not the others
1. (b) is $S_x^2 + S_y^2 = S^2 - S_z^2$, and (d) is $S_z^2$; both are diagonal, but $S_x^2 - S_y^2$ changes $m$ by 2 and must be off-diagonal.
2. (c) is proportional to $S_x$ itself, which changes $m$ by 1.

### Check it by computer
```python
import numpy as np
s2 = np.sqrt(2)
Sp = np.array([[0, s2, 0], [0, 0, s2], [0, 0, 0]])   # hbar = 1, basis m = 1, 0, -1
Sx = (Sp + Sp.T)/2; Sy = (Sp - Sp.T)/(2j)
print(np.round((Sx @ Sx - Sy @ Sy).real, 6))  # corners 1, rest 0
```

### Sources
- [Lesson: Angular momentum and spin](/lessons/angular-momentum-and-spin)
- [Spin (physics): spin operators](https://en.wikipedia.org/wiki/Spin_(physics))

## C3 | mcq | Quantum mechanics · time evolution | a | part=C
A three-level system has Hamiltonian $\omega_0\begin{pmatrix}0&\sqrt2&0\\\sqrt2&0&\sqrt2\\0&\sqrt2&0\end{pmatrix}$ in the basis $|1\rangle, |2\rangle, |3\rangle$ (energy units with $\hbar = 1$). At $t = 0$ the state is $(|1\rangle - |3\rangle)/\sqrt2$. What is the probability of finding the system in $|2\rangle$ at time $t$?
- 0
- $\sin^2(2\omega_0t)$
- $\sin^2(\omega_0t)$
- $\sin^2(\omega_0t/2)$

### Method 1: Shortcut, the start is an eigenstate
1. Apply $H$ to $(1, 0, -1)^T$: the middle row gives $\sqrt2(1) + \sqrt2(-1) = 0$ and the other rows give 0. So $H$ times this vector is zero.
2. The initial state is an eigenstate (eigenvalue 0) and does not change in time apart from a phase.
3. It has no $|2\rangle$ component at $t = 0$, so it never does: probability 0. **Answer (a).**

### Method 2: Full spectrum
1. The eigenvalues of $H$ are $0$ and $\pm 2\omega_0$. The other two eigenvectors are $(1, \pm\sqrt2, 1)/2$, both symmetric in $|1\rangle \leftrightarrow |3\rangle$.
2. The antisymmetric start overlaps none of them, so the oscillating answers (b) to (d) never get going. (b) is what one gets for the symmetric start $(|1\rangle + |3\rangle)/\sqrt2$.

### Check it by computer
```python
import numpy as np
from scipy.linalg import expm
r = np.sqrt(2); H = np.array([[0, r, 0], [r, 0, r], [0, r, 0]])
psi0 = np.array([1, 0, -1])/r
print([float(round(abs((expm(-1j*H*t) @ psi0)[1])**2, 12)) for t in (0.3, 1.0, 2.5)])  # [0.0, 0.0, 0.0]
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [MIT OCW 8.05: Quantum Physics II](https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/)

## C4 | mcq | Nuclear physics · Coulomb barrier | a | part=C
An iron nucleus ($A = 56$, $Z = 26$) comes from far away with speed $v$, head-on towards a cobalt nucleus ($A = 59$, $Z = 27$) at rest. Treat both as uniformly charged spheres of radius $R = 1.2A^{1/3}$ fm that stay spherical; a reaction can happen once they touch. Ignoring the neutron-proton mass difference and nuclear forces, what is the smallest $v$ for a reaction?
- $2.70 \times 10^7$ m/s
- $1.91 \times 10^7$ m/s
- $1.37 \times 10^7$ m/s
- $0.95 \times 10^7$ m/s

### Method 1: Shortcut, energy in the centre-of-mass frame
1. Momentum is conserved, so only the kinetic energy of relative motion, $\tfrac12\mu v^2$ with $\mu = \dfrac{m_1m_2}{m_1+m_2}$, can be spent climbing the Coulomb hill.
2. Touching distance: $d = 1.2(56^{1/3} + 59^{1/3}) = 9.26$ fm. Barrier: $U = \dfrac{Z_1Z_2e^2}{4\pi\epsilon_0d} = \dfrac{1.44 \times 26 \times 27}{9.26}$ MeV $= 109$ MeV.
3. $\mu c^2 = \dfrac{56 \times 59}{115} \times 931.5$ MeV $= 2.68 \times 10^4$ MeV.
4. $v = c\sqrt{2U/\mu c^2} = 3\times10^8 \times \sqrt{2 \times 109/26760} = 2.71 \times 10^7$ m/s. **Answer (a).**

### Method 2: The common slip
1. Using the iron mass alone instead of $\mu$ (forgetting that the cobalt recoils) gives $v = c\sqrt{2U/(56 \times 931.5)} \approx 1.9 \times 10^7$ m/s, which is option (b). It is too small because part of the kinetic energy always stays as motion of the centre of mass.

### Check it by computer
```python
import math
d = 1.2*(56**(1/3) + 59**(1/3)); U = 1.44*26*27/d        # MeV
mu = 56*59/115*931.5; c = 3e8
print(round(d, 2), round(U, 1), f"{c*math.sqrt(2*U/mu):.3g}", f"{c*math.sqrt(2*U/(56*931.5)):.3g}")
# 9.26 109.1 2.71e+07 1.94e+07
```

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Coulomb barrier](https://en.wikipedia.org/wiki/Coulomb_barrier)

## C5 | mcq | Mechanics · constrained motion | a | part=C
A particle of mass $m$ in the $xy$ plane is constrained to the curve $x^4 + y^4 = 1$, with no other force. In polar coordinates $(r, \theta)$, which relation holds?
- $\ddot\theta + 2\dfrac{\dot r\dot\theta}{r} \propto r^2\sin 4\theta$
- $\ddot\theta \propto r^2\sin 4\theta$
- $\ddot\theta \propto r^4\sin^2 2\theta$
- $\ddot\theta + 2\dfrac{\dot r\dot\theta}{r} \propto r^4\sin^2 2\theta$

### Method 1: Shortcut, the constraint force is along the gradient
1. The only force is the normal (constraint) force, along $\nabla(x^4 + y^4) = 4(x^3, y^3)$, with some time-dependent strength $\lambda$.
2. Its component along $\hat\theta = (-\sin\theta, \cos\theta)$ is $4\lambda r^3(-\cos^3\theta\sin\theta + \sin^3\theta\cos\theta) = -\lambda r^3\sin 4\theta$, using $\sin\theta\cos\theta(\cos^2\theta - \sin^2\theta) = \tfrac14\sin4\theta$.
3. The transverse acceleration is $a_\theta = r\ddot\theta + 2\dot r\dot\theta$. Dividing $m a_\theta = F_\theta$ by $mr$: $\ddot\theta + 2\dfrac{\dot r\dot\theta}{r} \propto r^2\sin 4\theta$. **Answer (a).**

### Method 2: Why the others fail
1. (b) and (c) drop the Coriolis-like term $2\dot r\dot\theta/r$; $r$ changes along this curve, so the term is there.
2. (c) and (d) have $\sin^2 2\theta$, which never changes sign. But the torque must reverse sign across $\theta = \pi/4$, where the curve is symmetric, so it must be odd about that line, like $\sin 4\theta$.

### Check it by computer
```python
import sympy as sp
r, th, lam = sp.symbols('r theta lambda')
x, y = r*sp.cos(th), r*sp.sin(th)
F = lam*sp.Matrix([4*x**3, 4*y**3])
Fth = (F.T*sp.Matrix([-sp.sin(th), sp.cos(th)]))[0]
print(sp.simplify(sp.expand_trig(Fth + lam*r**3*sp.sin(4*th))))  # 0
```

### Sources
- [Lesson: Lagrangian and Hamiltonian mechanics](/lessons/lagrangian-hamiltonian-mechanics)
- [Polar coordinates: radial and transverse acceleration](https://en.wikipedia.org/wiki/Polar_coordinate_system#Vector_calculus)

## C6 | mcq | Special relativity · inelastic collision | a | part=C
A particle of rest mass $m$ moving at speed $v$ hits an identical particle at rest and sticks to it, forming a single body of rest mass $M = \dfrac{4}{\sqrt3}m$. What is the ratio of the speed of $M$ to $v$?
- $5/8$
- $1/2$
- $3/5$
- $2/3$

### Method 1: Shortcut, invariant mass then momentum over energy
1. The invariant mass of the pair is $M^2c^4 = (E_1 + mc^2)^2 - p_1^2c^2 = 2m^2c^4(1 + \gamma)$, where $\gamma$ belongs to the moving particle.
2. $M^2 = \tfrac{16}{3}m^2$ gives $1 + \gamma = \tfrac83$, so $\gamma = \tfrac53$ and $v = \tfrac45c$.
3. The final speed is $V = \dfrac{pc^2}{E} = \dfrac{\gamma m v}{\gamma m + m} = \dfrac{\gamma}{\gamma+1}v$.
4. $V/v = \dfrac{5/3}{8/3} = \dfrac58$. **Answer (a).**

### Method 2: Check the numbers
1. $V = \tfrac58 \times \tfrac45 c = \tfrac12 c$, so the composite has $\gamma_M = 2/\sqrt3$.
2. Its momentum $\gamma_M M V = \tfrac{2}{\sqrt3}\cdot\tfrac{4}{\sqrt3}m\cdot\tfrac{c}{2} = \tfrac43 mc$ equals the incoming $\gamma m v = \tfrac53 \cdot \tfrac45 mc = \tfrac43 mc$. It balances.
3. $1/2$ (b) is $V/c$, not $V/v$; $3/5$ and $2/3$ come from mixing up $\gamma$ and $v/c$.

### Check it by computer
```python
from fractions import Fraction as F
g = F(16, 3)/2 - 1          # from M^2 = 2 m^2 (1 + gamma)
print(g, g/(g + 1))  # 5/3 5/8
```

### Sources
- [Four-momentum and invariant mass](https://en.wikipedia.org/wiki/Four-momentum)
- [MIT OCW 8.20: Introduction to Special Relativity](https://ocw.mit.edu/courses/8-20-introduction-to-special-relativity-january-iap-2021/)

## C7 | mcq | Electrodynamics · transformation of charge and current | a | part=C
In the lab, an infinite thin wire along $z$ is electrically neutral and carries current $I$. An observer moves along the current direction at relativistic speed $v$. What is the magnitude of the linear charge density this observer sees on the wire?
- $\dfrac{Iv}{c\sqrt{c^2 - v^2}}$
- $\dfrac{I}{\sqrt{c^2 - v^2}}$
- $\dfrac{I\sqrt{c^2 - v^2}}{vc}$
- 0

### Method 1: Shortcut, $(c\lambda, I)$ is a four-vector
1. Charge density and current transform like time and space parts of a four-vector: $\lambda' = \gamma\left(\lambda - \dfrac{vI}{c^2}\right)$.
2. With $\lambda = 0$: $|\lambda'| = \dfrac{\gamma vI}{c^2} = \dfrac{vI}{c^2\sqrt{1 - v^2/c^2}} = \dfrac{Iv}{c\sqrt{c^2 - v^2}}$. **Answer (a).**

### Method 2: Physical picture
1. The positive ions and the drifting electrons move at different speeds relative to the observer, so their length contractions differ and the cancellation fails. The wire looks charged, which is how a pure magnetic force in one frame becomes partly electric in another.
2. (d) ignores this; (b) and (c) have wrong units (charge per length needs $I$ times a time-like factor $v/c^2$).

### Check it by computer
```python
import sympy as sp
I, c = sp.symbols('I c', positive=True); b = sp.Rational(3, 5)   # try v = 0.6c
v = b*c
lam_prime = (0 - v*I/c**2)/sp.sqrt(1 - v**2/c**2)
print(sp.Abs(lam_prime), sp.simplify(I*v/(c*sp.sqrt(c**2 - v**2))))  # 3*I/(4*c) 3*I/(4*c)
```

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Relativistic electromagnetism](https://en.wikipedia.org/wiki/Relativistic_electromagnetism)

## C8 | mcq | Electrodynamics · radiation pressure | a | part=C
A plane wave $\vec E = E\,\hat x\cos(ky - \omega t)$ travels in $+y$ and strikes a hemispherical mirror of radius $R$ whose outer (curved) surface faces the wave and reflects perfectly. What is the time-averaged force on the mirror?
- $\dfrac{\pi\epsilon_0E^2R^2}{2}$
- $\dfrac{2\pi\epsilon_0E^2R^2}{3}$
- $\pi\epsilon_0E^2R^2$
- $\dfrac{4\pi\epsilon_0E^2R^2}{3}$

### Method 1: Shortcut, a perfect convex mirror pushes like a black disc
1. The time-averaged intensity is $I = \tfrac12\epsilon_0cE^2$, so the momentum flux (pressure on a perfect absorber) is $I/c = \tfrac12\epsilon_0E^2$.
2. On a surface element whose normal makes angle $\theta$ with the beam, reflection gives pressure $2(I/c)\cos^2\theta$ along the normal; the part along the beam is $2(I/c)\cos^3\theta$ per unit area (sideways parts cancel by symmetry).
3. Integrate over the hemisphere with $dA = 2\pi R^2\sin\theta\,d\theta$: $F = \dfrac{2I}{c}\,2\pi R^2\displaystyle\int_0^{\pi/2}\cos^3\theta\sin\theta\,d\theta = \dfrac{I}{c}\pi R^2$.
4. $F = \tfrac12\epsilon_0E^2 \cdot \pi R^2 = \dfrac{\pi\epsilon_0E^2R^2}{2}$. **Answer (a).**

### Method 2: Why the others fail
1. $\pi\epsilon_0E^2R^2$ (c) is a flat mirror of area $\pi R^2$ facing the beam, which gets twice the push; the curved mirror sends light sideways and so receives less momentum.
2. (b) and (d) come from integrating with the wrong power of $\cos\theta$.

### Check it by computer
```python
import numpy as np
from scipy.integrate import quad
val = 2*2*np.pi*quad(lambda t: np.cos(t)**3*np.sin(t), 0, np.pi/2)[0]
print(round(val/np.pi, 6))  # 1.0, so F = (I/c) * pi R^2
```

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Radiation pressure](https://en.wikipedia.org/wiki/Radiation_pressure)

## C9 | mcq | Mathematical methods · adjoint of an operator | a | part=C
On $[0, 1]$ define $\langle f|g\rangle = \displaystyle\int_0^1 x(1-x)\,f^*(x)\,g(x)\,dx$, and define the adjoint by $\langle f|\hat Og\rangle = \langle\hat O^\dagger f|g\rangle$. For differentiable $f, g$, what is the adjoint of $\hat O = d/dx$?
- $\dfrac{2x-1}{x(1-x)} - \dfrac{d}{dx}$
- $-\dfrac{d}{dx}$
- $\dfrac{1}{x(1-x)}\dfrac{d}{dx}$
- $\dfrac{-1}{x(1-x)}\dfrac{d}{dx}$

### Method 1: Shortcut, integrate by parts with the weight
1. Let $w = x(1-x)$. Then $\langle f|g'\rangle = \displaystyle\int_0^1 w f^* g'\,dx = \Big[w f^* g\Big]_0^1 - \int_0^1 (w f^*)'\,g\,dx$.
2. The boundary term vanishes because $w(0) = w(1) = 0$: no boundary conditions on $f, g$ are needed.
3. $(wf^*)' = w\left(f^{*\prime} + \dfrac{w'}{w}f^*\right)$, so $\hat O^\dagger f = -f' - \dfrac{w'}{w}f$ with $\dfrac{w'}{w} = \dfrac{1-2x}{x(1-x)}$.
4. $\hat O^\dagger = \dfrac{2x-1}{x(1-x)} - \dfrac{d}{dx}$. **Answer (a).**

### Method 2: Why not $-d/dx$
1. $-d/dx$ (b) is the adjoint for the plain inner product with weight 1. The weight adds the extra multiplicative term $-w'/w$.
2. (c) and (d) have no $-d/dx$ term at all, so they fail even when $w$ is nearly constant near the middle of the interval.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x'); f = x**2 + 3; g = sp.exp(x)
w = x*(1 - x)
lhs = sp.integrate(w*f*sp.diff(g, x), (x, 0, 1))
Odag_f = (2*x - 1)/(x*(1 - x))*f - sp.diff(f, x)
rhs = sp.integrate(w*Odag_f*g, (x, 0, 1))
print(sp.simplify(lhs - rhs))  # 0
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Hermitian adjoint](https://en.wikipedia.org/wiki/Hermitian_adjoint)

## C10 | mcq | Mathematical methods · definite integrals | a | part=C
For $a > 0$, evaluate $\displaystyle\int_0^\infty \frac{\sin x}{x}\,\frac{1}{x^2 + a^2}\,dx$.
- $\dfrac{\pi}{2a^2}\left(1 - e^{-a}\right)$
- $\dfrac{\pi}{2a^2}\left(1 + e^{-a}\right)$
- $\dfrac{\pi\sinh a}{2a^2}$
- $\dfrac{\pi\sin a}{2a^2}$

### Method 1: Shortcut, partial fractions in $x^2$
1. $\dfrac{1}{x^2(x^2+a^2)} = \dfrac{1}{a^2}\left(\dfrac{1}{x^2} - \dfrac{1}{x^2+a^2}\right)$, so the integrand is $\dfrac{1}{a^2}\left(\dfrac{\sin x}{x} - \dfrac{x\sin x}{x^2+a^2}\right)$.
2. Two standard results: $\displaystyle\int_0^\infty\frac{\sin x}{x}dx = \frac\pi2$ and $\displaystyle\int_0^\infty\frac{x\sin x}{x^2+a^2}dx = \frac\pi2e^{-a}$ (by contour integration).
3. The integral is $\dfrac{1}{a^2}\cdot\dfrac\pi2\left(1 - e^{-a}\right)$. **Answer (a).**

### Method 2: Limits check
1. Small $a$: the integral must blow up like $\dfrac{1}{a^2}\cdot\dfrac{\pi a}{2} = \dfrac{\pi}{2a}$ (the region $x \lesssim a$ dominates). (a) gives $\dfrac{\pi}{2a^2}(a - \dots) \approx \dfrac{\pi}{2a}$; (b) gives $\pi/a^2$, too big.
2. Large $a$: it must fall like $\dfrac{\pi}{2a^2}$. (c) grows exponentially and (d) changes sign, so both fail.

### Check it by computer
```python
import mpmath as mp
a = 1.3
num = mp.quadosc(lambda x: mp.sinc(x)/(x*x + a*a), [0, mp.inf], omega=1)
print(round(float(num), 5), round(float(mp.pi/(2*a*a)*(1 - mp.exp(-a))), 5))  # 0.67616 0.67616
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Contour integration](https://en.wikipedia.org/wiki/Contour_integration)

## C11 | mcq | Statistical mechanics · partition function | a | part=C
A single particle has levels $E_n = n\epsilon$ ($n = 0, 1, 2, \dots$, $\epsilon > 0$), and level $n$ has degeneracy $2n + 1$. At temperature $T$, what is $\langle H\rangle$? ($k$ is Boltzmann's constant.)
- $\epsilon\,\dfrac{3e^{\epsilon/kT} + 1}{e^{2\epsilon/kT} - 1}$
- $\epsilon\,\dfrac{1}{e^{\epsilon/kT} - 1}$
- $\epsilon\,\dfrac{3e^{\epsilon/kT} + 1}{\left(e^{\epsilon/kT} - 1\right)^2}$
- $\epsilon\,\dfrac{1}{\left(e^{\epsilon/kT} - 1\right)^2}$

### Method 1: Shortcut, sum the series and take a log derivative
1. With $q = e^{-\epsilon/kT}$, $Z = \sum (2n+1)q^n = \dfrac{2q}{(1-q)^2} + \dfrac{1}{1-q} = \dfrac{1+q}{(1-q)^2}$.
2. $\langle H\rangle = \epsilon\,q\dfrac{d\ln Z}{dq} = \epsilon q\left(\dfrac{1}{1+q} + \dfrac{2}{1-q}\right) = \epsilon\,\dfrac{q(3+q)}{1-q^2}$.
3. Multiply top and bottom by $e^{2\epsilon/kT} = 1/q^2$: $\langle H\rangle = \epsilon\,\dfrac{3e^{\epsilon/kT} + 1}{e^{2\epsilon/kT} - 1}$. **Answer (a).**

### Method 2: High-temperature check
1. For $kT \gg \epsilon$, (a) gives $\epsilon \cdot \dfrac{4}{2\epsilon/kT} = 2kT$. That is right: with degeneracy growing like $2n$, the density of states grows linearly, like a two-dimensional oscillator, which has mean energy $2kT$.
2. (b) gives $kT$ (one oscillator, degeneracy ignored); (c) and (d) grow like $T^2$, too fast.

### Check it by computer
```python
import sympy as sp
q, e = sp.symbols('q epsilon', positive=True)
Z = (1 + q)/(1 - q)**2
print(sp.series(Z, q, 0, 5).removeO() - sum((2*n + 1)*q**n for n in range(5)))  # 0, the series matches
E = e*q*sp.diff(sp.log(Z), q)
print(sp.simplify(E - e*(3/q + 1)/(1/q**2 - 1)))  # 0
```

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Partition function (statistical mechanics)](https://en.wikipedia.org/wiki/Partition_function_(statistical_mechanics))

## C12 | mcq | Statistical mechanics · ideal gas with a potential step | a | part=C
$N$ classical non-interacting particles of mass $m$ fill a cubic box of volume $V$. Inside the box is a fixed region of volume $V_0 < V$ where a constant potential energy $U$ acts. If $P$ is the pressure and $T$ the temperature, which holds?
- $\dfrac{P}{Nk_BT} = \dfrac{1}{V - V_0\left(1 - e^{-U/k_BT}\right)}$
- $\dfrac{P}{Nk_BT} = \dfrac{1}{V - V_0e^{-U/k_BT}}$
- $\dfrac{P}{Nk_BT} = \dfrac{1}{V_0e^{-U/k_BT}}$
- $\dfrac{P}{Nk_BT} = \dfrac{1}{V - V_0}$

### Method 1: Shortcut, an effective volume
1. The one-particle partition function is proportional to $\displaystyle\int e^{-U(\vec r)/k_BT}d^3r = (V - V_0) + V_0e^{-U/k_BT} = V - V_0\left(1 - e^{-U/k_BT}\right) \equiv V_{\text{eff}}$.
2. $P = Nk_BT\,\dfrac{\partial\ln Z_1}{\partial V}$ with $V_0$ fixed, so $\dfrac{P}{Nk_BT} = \dfrac{1}{V_{\text{eff}}}$. **Answer (a).**

### Method 2: Limits check
1. $U = 0$: the region is invisible and (a) gives the ideal gas $1/V$. Option (b) gives $1/(V - V_0)$, wrong.
2. $U \to \infty$: the region is forbidden and (a) gives $1/(V - V_0)$, as it should. Option (d) is this limit only, and (c) does not even depend on $V$.

### Check it by computer
```python
import sympy as sp
V, V0, U, k, T, N = sp.symbols('V V_0 U k T N', positive=True)
Z1 = (V - V0) + V0*sp.exp(-U/(k*T))
P = N*k*T*sp.diff(sp.log(Z1), V)
print(sp.simplify(P/(N*k*T) - 1/(V - V0*(1 - sp.exp(-U/(k*T))))))  # 0
```

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [MIT OCW 8.333: Statistical Mechanics I](https://ocw.mit.edu/courses/8-333-statistical-mechanics-i-statistical-mechanics-of-particles-fall-2013/)

## C13 | mcq | Statistical mechanics · heat capacity of bosonic modes | a | part=C
In a two-dimensional system, a bosonic excitation (like a phonon, with no conserved number) has density of states $\rho(E) = \rho_0\left[1 - \left(\dfrac{E}{E_0} - 1\right)^2\right]$ for $0 \le E \le 2E_0$ and zero otherwise. For $k_BT \gg E_0$, how does the specific heat depend on temperature?
- $C_V \propto T^0$
- $C_V \propto T^3$
- $C_V \propto T^2$
- $C_V \propto T$

### Method 1: Shortcut, every mode is classical when $k_BT$ exceeds the top of the band
1. The spectrum stops at $2E_0$. When $k_BT \gg E_0$, every mode has $E \ll k_BT$ and holds on average $\dfrac{E}{e^{E/k_BT} - 1} \approx k_BT$.
2. Total energy $\approx k_BT \times (\text{number of modes})$, a fixed number $\int\rho\,dE = \tfrac43\rho_0E_0$.
3. So $C_V \approx k_B \cdot \tfrac43\rho_0E_0$, independent of $T$, like the Dulong-Petit law. **Answer (a).**

### Method 2: Why the power laws are traps
1. $T^2$ (c) is the low-temperature Debye law in two dimensions, and $T^3$ (b) the three-dimensional one. They hold when $k_BT$ is far below the band edge, the opposite limit.
2. $T$ (d) is the behaviour of a degenerate Fermi gas, not of bosonic modes with a bounded band.

### Check it by computer
```python
import numpy as np
from scipy.integrate import quad
E0 = 1.0; rho = lambda E: 1 - (E/E0 - 1)**2
U = lambda T: quad(lambda E: rho(E)*E/np.expm1(E/T), 0, 2*E0)[0]
C = lambda T, h=1e-3: (U(T + h) - U(T - h))/(2*h)
print([round(C(T), 4) for T in (20, 50, 100)], round(4/3, 4))  # [1.333, 1.3333, 1.3333] 1.3333
```

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Debye model](https://en.wikipedia.org/wiki/Debye_model)

## C14 | mcq | Electronics · op-amp with a current-boosting transistor | a | part=C
An op-amp's non-inverting input is held at 5 V. Its output drives the base of a silicon npn transistor whose collector is at 12 V and whose emitter connects to ground through a $47\ \Omega$ load; the emitter is also wired back to the op-amp's inverting input. The transistor's current gain is $\beta = 120$. About how much current does the op-amp output supply?
- 0.88 mA
- 0.76 mA
- 1.23 mA
- 2.11 mA

### Method 1: Shortcut, feedback fixes the emitter voltage
1. Negative feedback makes the op-amp drive its inputs equal, so the emitter sits at 5 V (the op-amp output rises to about 5.7 V to supply the base-emitter drop).
2. Emitter current $I_E = 5/47 = 106.4$ mA.
3. Base current $I_B = \dfrac{I_E}{\beta + 1} = \dfrac{106.4}{121} = 0.88$ mA. This is what the op-amp supplies. **Answer (a).**

### Method 2: Spot the slips
1. Using $I_E/\beta$ instead of $I_E/(\beta+1)$ gives 0.887 mA, still far closer to 0.88 mA than to any other option, so the answer is robust.
2. Putting the 0.7 V drop on the wrong side, $(5 - 0.7)/47/121 = 0.76$ mA (b), forgets that feedback holds the emitter, not the base, at 5 V.

### Check it by computer
```python
IE = 5/47; beta = 120
print(round(IE*1e3, 1), round(IE/(beta + 1)*1e3, 3), round((5 - 0.7)/47/(beta + 1)*1e3, 3))  # 106.4 0.879 0.756
```

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [Common collector (emitter follower)](https://en.wikipedia.org/wiki/Common_collector)

## C15 | mcq | Solid state · lattice vibrations | a | part=C
A one-dimensional chain has masses $M$ spaced $a$ apart, with nearest neighbours joined by springs of constant $K$. Which sketch best shows the dispersion $E(p)$ of longitudinal vibrations over $-\pi/a \le p \le \pi/a$? (a) a V-shaped cusp at $p = 0$ that rounds over and flattens at the zone edges; (b) an upward parabola touching zero at $p = 0$ and steepest at the edges; (c) a smooth valley (like $1 - \cos$), flat at $p = 0$; (d) a straight V, $E \propto |p|$.
- sketch (a)
- sketch (b)
- sketch (c)
- sketch (d)

### Method 1: Shortcut, the monatomic chain result
1. Newton's law for mass $n$: $M\ddot u_n = K(u_{n+1} - 2u_n + u_{n-1})$. Trying $u_n \propto e^{i(pna - \omega t)}$ gives $\omega = 2\sqrt{K/M}\,\left|\sin\dfrac{pa}{2}\right|$.
2. Near $p = 0$: $\omega \approx \sqrt{K/M}\,a|p|$, linear (sound waves), so the curve has a V-shaped tip at the origin.
3. At $p = \pm\pi/a$: $\omega$ reaches its maximum with zero slope (standing waves, zero group velocity). That is sketch (a). **Answer (a).**

### Method 2: Why the others fail
1. (b) and (c) start quadratically at $p = 0$, like a free particle or a tight-binding electron; acoustic phonons start linearly.
2. (d) stays linear all the way, ignoring the discreteness of the lattice, which bends the curve over at the zone edge.

### Check it by computer
```python
import numpy as np
K = M = a = 1.0
w = lambda p: 2*np.sqrt(K/M)*np.abs(np.sin(p*a/2))
h = 1e-6
print(round(w(h)/h, 4), round((w(np.pi) - w(np.pi - h))/h, 4))  # 1.0 0.0 (linear start, flat edge)
```

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Phonon: one-dimensional lattice](https://en.wikipedia.org/wiki/Phonon)
