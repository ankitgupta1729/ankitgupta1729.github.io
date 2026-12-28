---
id: tifr-2025-physics
exam: tifr
year: 2025
subject: Physics
title: TIFR GS 2025, Physics (PhD)
paper: https://www.tifr.res.in/academics/docs/past_QP/GS2025_QP_Physics_PhD.pdf
source: official
status: verified
key: TIFR's posted paper is its Final Answer Key, with the correct choice of every question marked in red; every answer here follows it, and the few places where our own working differs are explained in a note.
marking: 40 multiple-choice questions with four options each. Section A has 25 questions on general physics and mathematics, Section C has 15 harder ones. The posted paper does not print the marks; see TIFR's exam instructions for the scheme.
notes: This is the PhD paper. Questions are restated in our own words, and figures are described in words; open the official PDF for the exact wording and drawings.
---

## A1 | mcq | Mathematical physics · spherical geometry | a | part=A
On a sphere of radius 1, join the three points $(\tfrac12, \tfrac{\sqrt3}{2}, 0)$, $(-\tfrac12, \tfrac{\sqrt3}{2}, 0)$ and $(0, 0, 1)$ by arcs of great circles. What is the area of the spherical triangle they enclose?
- $\pi/3$
- $\sqrt3\,\pi/2$
- $\sqrt3\,\pi$
- $2\pi/3$

### Method 1: Shortcut, the triangle is a slice of a hemisphere
1. The first two points lie on the equator, at azimuths $60^\circ$ and $120^\circ$. The third is the north pole.
2. The arcs from the pole to the equator are meridians, and the arc between the two equator points is the equator itself (a great circle). So the triangle is the wedge of the northern hemisphere between azimuths $60^\circ$ and $120^\circ$.
3. That wedge spans $60^\circ$ out of $360^\circ$, so its area is $\tfrac16$ of the hemisphere's $2\pi$: area $= 2\pi/6 = \pi/3$. **Answer (a).**

### Method 2: Girard's theorem
1. On a unit sphere the area of a geodesic triangle is its angle excess: $A = \alpha + \beta + \gamma - \pi$.
2. Meridians meet the equator at right angles, so the two base angles are $\pi/2$ each. At the pole the two meridians meet at the difference in azimuth, $\pi/3$.
3. $A = \pi/2 + \pi/2 + \pi/3 - \pi = \pi/3$. The other options (b, c, d) are all larger than the hemisphere wedge allows.

### Check it by computer
```python
import numpy as np
P = [np.array([.5, np.sqrt(3)/2, 0]), np.array([-.5, np.sqrt(3)/2, 0]), np.array([0, 0, 1.])]
def angle(a, b, c):
    tb, tc = b - (a @ b)*a, c - (a @ c)*a
    return np.arccos(tb @ tc/np.linalg.norm(tb)/np.linalg.norm(tc))
excess = angle(*P) + angle(P[1], P[0], P[2]) + angle(P[2], P[0], P[1]) - np.pi
print(round(excess, 6), round(np.pi/3, 6))  # 1.047198 1.047198
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Spherical trigonometry: area and spherical excess](https://en.wikipedia.org/wiki/Spherical_trigonometry#Area_and_spherical_excess)

## A2 | mcq | Electrostatics · superposition | a | part=A
A regular pentagon is centred on the origin $O$. Four of its vertices carry point charges $-q$; the fifth vertex, at position $\vec r$ measured from $O$, is empty. What is the electric field at $O$?
- $\vec E = \dfrac{-q\,\vec r}{4\pi\epsilon_0 r^3}$
- $\vec E = \dfrac{-4q\,\vec r}{4\pi\epsilon_0 r^3}$
- $\vec E = \dfrac{q\,\vec r}{4\pi\epsilon_0 r^3}$
- $\vec E = \dfrac{-4q\,(\sin\frac{\pi}{10}\,\hat x + \cos\frac{\pi}{10}\,\hat y)}{4\pi\epsilon_0 r^2}$

### Method 1: Shortcut, full pentagon minus one charge
1. With all five vertices charged $-q$, symmetry makes the field at the centre zero.
2. Our arrangement is the full pentagon plus a charge $+q$ placed at $\vec r$ (which cancels the fifth $-q$). So the field is just that of $+q$ at $\vec r$.
3. A positive charge at $\vec r$ pushes a test charge at $O$ away from itself, along $-\vec r$: $\vec E = \dfrac{q}{4\pi\epsilon_0 r^2}(-\hat r) = \dfrac{-q\,\vec r}{4\pi\epsilon_0 r^3}$. **Answer (a).**

### Method 2: Why the others fail
1. (c) has the right size but the wrong sign: it is the field of $-q$ at $\vec r$, not of the "missing" charge.
2. (b) and (d) carry a factor 4, as if the four charges added up in one direction; they don't, most of their pull cancels.

### Check it by computer
```python
import numpy as np
q = 1.0
pos = [np.array([np.cos(t), np.sin(t)]) for t in np.pi/2 + 2*np.pi*np.arange(5)/5]
r = pos[4]
E = sum(-q*(-p)/np.linalg.norm(p)**3 for p in pos[:4])   # k = 1
print(np.round(E, 4), np.round(-q*r, 4))  # the two agree
```

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Superposition principle](https://en.wikipedia.org/wiki/Superposition_principle)

## A3 | mcq | Solid state · specific heat | a | part=A
A two-dimensional insulating crystal is held at low temperature. How does its specific heat per unit area, $c_a = d\mathcal E/dT$ (with $\mathcal E$ the energy per unit area), depend on $T$?
- $c_a \sim T^2$
- $c_a \sim T^3$
- $c_a \sim T$
- $c_a$ is independent of $T$

### Method 1: Shortcut, Debye law in $d$ dimensions
1. In an insulator the heat is carried by phonons. At low $T$ only the acoustic modes with $\hbar\omega \lesssim k_BT$ are excited, and they have $\omega = vk$.
2. In $d$ dimensions the number of such modes grows as $k^d \propto T^d$, each holding energy about $k_BT$, so $\mathcal E \propto T^{d+1}$ and $c \propto T^d$.
3. For $d = 2$: $c_a \propto T^2$. **Answer (a).**

### Method 2: Why the others fail
1. $T^3$ (b) is the familiar three-dimensional Debye law.
2. $T$ (c) is the electronic specific heat of a metal; an insulator has no free electrons.
3. A constant (d) is the high-temperature Dulong–Petit limit, not low $T$.

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Debye model](https://en.wikipedia.org/wiki/Debye_model)

## A4 | mcq | Mechanics · Kepler orbits | a | part=A
A rocket launched from the Earth has reached a point $A$ on the Earth's elliptical orbit around the Sun, far enough from the Earth that the Earth's gravity there is negligible. Its engines are off. In the Sun's rest frame its velocity at $A$ has the same size as the Earth's velocity when the Earth was at $A$, but points the opposite way. What happens next?
- It moves exactly along the Earth's elliptical orbit and eventually collides with the Earth
- It eventually escapes the Sun's gravity
- It eventually reverses direction and follows the Earth
- It turns towards the Sun and eventually collides with it

### Method 1: Shortcut, time reversal of an orbit
1. Under gravity alone the equations of motion are unchanged if time runs backwards. Reversing the velocity at a point therefore sends the body back along the same path.
2. So the rocket retraces the Earth's ellipse in the opposite sense. Same position and same speed also mean the same energy (same semi-major axis) and the same size of angular momentum.
3. Going round the same ellipse in opposite directions, the rocket and the Earth must meet. **Answer (a).**

### Method 2: Why the others fail
1. (b): escape needs more energy than the Earth has, but the rocket has exactly the Earth's energy at that point, so it stays bound.
2. (c): a central force cannot reverse the sense of rotation, because angular momentum is conserved.
3. (d): reaching the Sun needs zero angular momentum; the rocket's is as large as the Earth's.

### Sources
- [Lesson: Lagrangian and Hamiltonian mechanics](/lessons/lagrangian-hamiltonian-mechanics)
- [Kepler orbit](https://en.wikipedia.org/wiki/Kepler_orbit)

## A5 | mcq | Fluids · Torricelli and continuity | a | part=A
Water leaves a tank of height $H$ through a small horizontal opening of area $A$ at the bottom of its side wall, in steady laminar flow under gravity. Ignoring air pressure and losses, and treating the stream as thin compared with $H$ and $h$, what is the stream's cross-section $A'$ (across the flow) at a height $h$ below the opening?
- $A\sqrt{\dfrac{H}{h+H}}$
- $A\,\dfrac{H}{h+H}$
- $A\left(1 + \dfrac hH\right)$
- $A\sqrt{1 + \dfrac hH}$

### Method 1: Shortcut, the stream speeds up, so it thins
1. Torricelli: the water leaves the opening at speed $v_0 = \sqrt{2gH}$.
2. Falling a further height $h$ freely, its speed becomes $v = \sqrt{2g(H+h)}$ (energy conservation; the direction changes but only the speed matters for flux).
3. The volume flux is the same everywhere: $A v_0 = A' v$, so $A' = A\sqrt{H/(H+h)}$. **Answer (a).**

### Method 2: Why the others fail
1. (b) forgets that speed goes as the square root of height.
2. (c) and (d) make the stream wider as it falls; a faster stream carrying the same flux must be narrower.

### Check it by computer
```python
import math
g, H, h, A = 9.8, 2.0, 0.5, 1.0
v0, v = math.sqrt(2*g*H), math.sqrt(2*g*(H + h))
print(round(A*v0/v, 4), round(A*math.sqrt(H/(H + h)), 4))  # 0.8944 0.8944
```

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Torricelli's law](https://en.wikipedia.org/wiki/Torricelli%27s_law)

## A6 | mcq | Electromagnetism · eddy-current braking | a | part=A note="Exact working gives v0(1 − 2a³B²/(mRv0)); the official key (a) agrees with it to first order in the small loss."
A small square loop of wire, side $a$, mass $m$ and resistance $R$, moves with velocity $v_0\hat x$ into a region of length $L > a$ that holds a uniform field $B\hat z$ (perpendicular to the loop's plane). It is fast enough to come out on the far side. What is its velocity once it has fully left the region?
- $v_0\left(1 - \dfrac{a^3B^2}{mRv_0}\right)^2\hat x$
- $v_0\,e^{-a^2B^2L/(mRv_0)}\,\hat x$
- $v_0\left(1 - \dfrac{a^3B^2}{mRv_0}\right)\hat x$
- $v_0\,\hat x$

### Method 1: Shortcut, the braking force is proportional to speed, so speed drops linearly with distance
1. While one edge is inside the field, the flux changes at rate $Bav$, so the current is $I = Bav/R$ and the force on that edge is $BIa = B^2a^2v/R$, opposing the motion.
2. $m\,dv/dt = -B^2a^2v/R$; dividing by $v = dx/dt$ gives $m\,dv/dx = -B^2a^2/R$: each metre travelled costs the same speed, whatever the speed.
3. Force acts only while the flux changes: over the distance $a$ going in and the distance $a$ coming out (fully inside, the flux is constant and nothing happens). Each costs $\Delta v = a^3B^2/(mR)$.
4. Exactly, $v_f = v_0 - 2a^3B^2/(mR) = v_0(1 - 2x)$ with $x = a^3B^2/(mRv_0)$. Option (a) expands to $v_0(1 - 2x + x^2)$, the same to first order in the small loss $x$, and it is the option TIFR's key marks. **Answer (a).**

### Method 2: Why the others fail
1. (c) counts only one of the two passages through the field edge, so it gives half the loss.
2. (b) treats the loop as braked over the whole length $L$; inside the uniform field there is no current and no force, so $L$ cannot appear.
3. (d) ignores the induced current altogether.

### Check it by computer
```python
from scipy.integrate import solve_ivp
m, R, a, B, L, v0 = 1.0, 1.0, 1.0, 0.3, 3.0, 1.0
def overlap_rate(x):            # d(flux)/dx divided by B*a: +1 entering, -1 leaving, 0 otherwise
    front = x + a
    return 1.0 if 0 < front < a else (-1.0 if L < front < L + a else 0.0)
def f(t, y):
    x, v = y
    return [v, -(B*a)**2*v*abs(overlap_rate(x))/(m*R)]
sol = solve_ivp(f, [0, 20], [-a - 0.01, v0], max_step=1e-3)
x = a**3*B**2/(m*R*v0)
print(round(sol.y[1][-1], 4), round(v0*(1 - 2*x), 4), round(v0*(1 - x)**2, 4))  # 0.8199 0.82 0.8281
```

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Eddy current braking](https://en.wikipedia.org/wiki/Eddy_current_brake)

## A7 | mcq | Electronics · logic gates | a | part=A
In the circuit, three two-input AND gates form $AB$, $BC$ and $CA$, and their outputs go to a three-input OR gate whose output is $Y$. The synchronised input trains are $A = 00001111$, $B = 00110011$, $C = 01010101$. What is $Y$?
- 00010111
- 00100111
- 01010101
- 00010001

### Method 1: Shortcut, it is the majority gate
1. $Y = AB + BC + CA$ is 1 exactly when at least two inputs are 1.
2. Read the eight time slots as the three-bit numbers $ABC = 000, 001, 010, 011, 100, 101, 110, 111$.
3. Two or more ones occur in slots 4, 6, 7 and 8: $Y = 00010111$. **Answer (a).**

### Method 2: Why the others fail
1. (c) is just $C$, and (d) is $BC$ alone; both miss the other gates.
2. (b) puts a 1 in slot 3 ($ABC = 010$), where only one input is high.

### Check it by computer
```python
A, B, C = "00001111", "00110011", "01010101"
print("".join(str(int(a)&int(b) | int(b)&int(c) | int(c)&int(a)) for a, b, c in zip(A, B, C)))  # 00010111
```

### Sources
- [Lesson: Combinational circuits](/lessons/combinational-circuits)
- [Majority function](https://en.wikipedia.org/wiki/Majority_function)

## A8 | mcq | Quantum mechanics · spin precession | a | part=A note="Marks to all (MTA): TIFR gave every candidate full marks for this question because of a typo in the options."
An electron at rest sits in a steady, uniform magnetic field of strength $B_0/4$ along $\hat z$. Its Hamiltonian is $H = -\dfrac{e}{m}\,\vec S\cdot\vec B$, with $\vec S$ the spin-1/2 operator, and the spin starts pointing along $\hat x$. At what (angular) frequency does the spin precess?
- $\dfrac{|e|B_0}{4m}$
- $\dfrac{|e|B_0}{8m}$
- $\dfrac{|e|B_0}{2m}$
- $0$

### Method 1: Shortcut, the energy splitting sets the precession rate
1. With $B = B_0/4$ along $z$, $H = -\dfrac{eB_0}{4m}S_z$, whose two levels ($S_z = \pm\hbar/2$) differ by $\Delta E = \dfrac{|e|B_0\hbar}{4m}$.
2. A spin along $\hat x$ is an equal mix of the two levels, so its direction turns about $z$ at the angular frequency $\omega = \Delta E/\hbar = |e|B_0/(4m)$.
3. This is the option the key marks. **Answer (a).** (TIFR then awarded full marks to everyone because of a typo in the options, perhaps the use of "frequency" for an angular frequency.)

### Method 2: Heisenberg equation
1. $\dot{\vec S} = \dfrac{i}{\hbar}[H, \vec S] = \dfrac{e}{m}\,\vec S\times\vec B$, a rotation of $\vec S$ about $\vec B$ at rate $|e|B/m$.
2. With $B = B_0/4$ the rate is $|e|B_0/(4m)$. Option (d) would need $\vec S \parallel \vec B$; (b) and (c) are off by a factor 2 from mixing up $B$ with $B_0/4$ or $g$-factors.

### Sources
- [Lesson: Angular momentum and spin](/lessons/angular-momentum-and-spin)
- [Larmor precession](https://en.wikipedia.org/wiki/Larmor_precession)

## A9 | mcq | Special relativity · spacetime intervals | a | part=A
On a spacetime diagram ($x$ across, $ct$ up, same units), event $A$ is at $(x, ct) = (1, 0)$, event $B$ at $(4, 1)$ and event $C$ at $(2, 4)$. Which statement is true?
- Some inertial observer sees $A$ and $B$ as simultaneous; no inertial observer sees $A$ and $C$ as simultaneous
- Some inertial observer sees $A$ and $C$ as simultaneous; no inertial observer sees $A$ and $B$ as simultaneous
- Inertial observers can be found for both pairs
- No inertial observer exists for either pair

### Method 1: Shortcut, simultaneity is possible only for spacelike pairs
1. Two events can be made simultaneous by a boost exactly when their separation is spacelike: $|\Delta x| > |c\Delta t|$.
2. $A$ to $B$: $\Delta x = 3$, $c\Delta t = 1$. Spacelike, so yes.
3. $A$ to $C$: $\Delta x = 1$, $c\Delta t = 4$. Timelike, so every observer sees $A$ before $C$. **Answer (a).**

### Method 2: The boost that does it
1. For a frame moving at $\beta$, $c\Delta t' = \gamma(c\Delta t - \beta\Delta x)$. For $A$, $B$ this is zero at $\beta = 1/3 < 1$: allowed.
2. For $A$, $C$ it would need $\beta = 4$, faster than light. So (b), (c) and (d) fail.

### Sources
- [Spacetime diagrams and the light cone](https://en.wikipedia.org/wiki/Spacetime_diagram)
- [Relativity of simultaneity](https://en.wikipedia.org/wiki/Relativity_of_simultaneity)

## A10 | mcq | Mechanics · statics with torques | a | part=A
A massless rigid rod of length $L$ is hinged at one end $Q$ to the ceiling. Its other end $P$ hangs from a spring of constant $k$ and zero rest length, whose top is fixed to the ceiling a distance $L$ from $Q$ (directly above where $P$ would be if the rod lay along the ceiling). A mass $m$ hangs from the rod's midpoint, and the rod settles at angle $\theta$ below the ceiling. What is $\theta$?
- $\tan^{-1}\left(\dfrac{mg}{2kL}\right)$
- $\sin^{-1}\left(\dfrac{mg}{2kL}\right)$
- $\cos^{-1}\left(\dfrac{mg}{kL}\right)$
- $\sec^{-1}\left(\dfrac{mg}{kL}\right)$

### Method 1: Shortcut, torques about the hinge
1. Put $Q$ at the origin and the spring's top at $O = (-L, 0)$. Then $P = (-L\cos\theta, -L\sin\theta)$, and a zero-length spring pulls $P$ with force $k(O - P)$.
2. Torque of the spring about $Q$: working out $\vec r_P\times\vec F$ gives a size $kL^2\sin\theta$ (the triangle $QOP$ is isosceles, which makes the algebra collapse).
3. Torque of the weight: $mg\cdot\tfrac L2\cos\theta$.
4. Balance: $kL^2\sin\theta = \tfrac12 mgL\cos\theta$, so $\tan\theta = \dfrac{mg}{2kL}$. **Answer (a).**

### Method 2: Why (b) is tempting but wrong
1. If the spring stayed vertical, its stretch would be $L\sin\theta$ and the torques would give $\sin\theta = mg/(2kL)$, option (b).
2. But the spring's top is fixed, so as $P$ swings in the spring leans, and its horizontal pull also gives torque. That turns $\sin$ into $\tan$. (c) and (d) have the wrong factor and can exceed 1 for a weak spring.

### Check it by computer
```python
import numpy as np
from scipy.optimize import brentq
k, L, m, g = 3.0, 1.0, 1.0, 9.8
def torque(th):
    P = np.array([-L*np.cos(th), -L*np.sin(th)]); F = k*(np.array([-L, 0]) - P)
    tau_spring = P[0]*F[1] - P[1]*F[0]
    tau_weight = (P[0]/2)*(-m*g)
    return tau_spring + tau_weight
th = brentq(torque, 1e-6, np.pi/2 - 1e-6)
print(round(th, 6), round(np.arctan(m*g/(2*k*L)), 6))  # 1.021422 1.021422
```

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Torque](https://en.wikipedia.org/wiki/Torque)

## A11 | mcq | Geometry of light · projection | a | part=A
An open window, $1\ \text{m}\times 1\ \text{m}$, is in a wall that faces north-east. The Sun rises due east at 6 am and is overhead at noon (moving steadily across the sky). At 9 am, sunlight through the window lights a patch on the floor. What is the patch's area?
- $\dfrac{1}{\sqrt2}\ \text{m}^2$
- $1\ \text{m}^2$
- $\dfrac12\ \text{m}^2$
- $\sqrt2\ \text{m}^2$

### Method 1: Shortcut, same light through two surfaces
1. At 9 am the Sun is halfway from the horizon to overhead, $45^\circ$ up in the east: unit vector towards the Sun $\hat s = (\hat E + \hat z)/\sqrt2$.
2. The light through a surface of area $S$ and normal $\hat n$ is proportional to $S\,|\hat s\cdot\hat n|$. The same beam lands on the floor (normal $\hat z$), so $A_{\text{floor}}\,|\hat s\cdot\hat z| = A_{\text{window}}\,|\hat s\cdot\hat n|$.
3. Window normal $\hat n = (\hat E + \hat N)/\sqrt2$: $\hat s\cdot\hat n = \tfrac12$. Floor: $\hat s\cdot\hat z = 1/\sqrt2$.
4. $A_{\text{floor}} = 1 \times \dfrac{1/2}{1/\sqrt2} = \dfrac{1}{\sqrt2}\ \text{m}^2$. **Answer (a).**

### Method 2: Why the others fail
1. 1 m² (b) assumes the patch is the window's own size, which is true only when the window and floor make equal angles with the rays.
2. 1/2 (c) uses only the window's tilt to the Sun and forgets the floor's; $\sqrt2$ (d) inverts the ratio.

### Check it by computer
```python
import numpy as np
s = np.array([1, 0, 1])/np.sqrt(2)      # (E, N, up)
n = np.array([1, 1, 0])/np.sqrt(2)
print(round(abs(s @ n)/abs(s[2]), 4), round(1/np.sqrt(2), 4))  # 0.7071 0.7071
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Lambert's cosine law](https://en.wikipedia.org/wiki/Lambert%27s_cosine_law)

## A12 | mcq | Quantum mechanics · harmonic oscillator | a | part=A
A one-dimensional quantum harmonic oscillator is in its ground state at $t = 0$. What are $\langle x(t)\rangle$ and $\langle p(t)\rangle$ at later times?
- $\langle x(t)\rangle = \langle p(t)\rangle = 0$
- $\langle x(t)\rangle = \sqrt{\hbar/(m\omega)}\,\sin\omega t$, $\langle p(t)\rangle = 0$
- $\langle x(t)\rangle = \sqrt{\hbar/(m\omega)}\,\sin\omega t$, $\langle p(t)\rangle = \sqrt{\hbar m\omega}\,\cos\omega t$
- $\langle x(t)\rangle = 0$, $\langle p(t)\rangle = \sqrt{\hbar m\omega}\,\cos\omega t$

### Method 1: Shortcut, a stationary state does not move
1. An energy eigenstate only picks up a phase $e^{-iE_0t/\hbar}$, so every expectation value is constant in time.
2. At $t = 0$ the ground state is an even Gaussian, so $\langle x\rangle = 0$, and it is real, so $\langle p\rangle = 0$.
3. Both stay zero. **Answer (a).**

### Method 2: Ehrenfest check
1. Ehrenfest: $\langle x(t)\rangle = \langle x(0)\rangle\cos\omega t + \dfrac{\langle p(0)\rangle}{m\omega}\sin\omega t$. With both initial values zero, it stays zero.
2. (b), (c) and (d) describe a coherent state that has been displaced; that is not the ground state. Also (b) breaks Ehrenfest's $\langle p\rangle = m\,d\langle x\rangle/dt$.

### Sources
- [Lesson: The quantum harmonic oscillator](/lessons/harmonic-oscillator-quantum)
- [Ehrenfest theorem](https://en.wikipedia.org/wiki/Ehrenfest_theorem)
