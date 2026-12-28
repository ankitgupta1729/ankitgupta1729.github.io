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
notes: This is the PhD paper. TIFR gave every candidate full marks on A8, A24, C4 and C11 (typos or ambiguity); for A24 and C4 its key marks no option, so the answers shown there are ours. In A6 the key's option agrees with the exact result only to first order (see its note). Questions are restated in our own words, and figures are described in words; open the official PDF for the exact wording and drawings.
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

## A13 | mcq | Kinetic theory · pressure and momentum | a | part=A
Two ideal gases $A$ and $B$ have atomic masses $m_A > m_B$. Equal numbers of moles of each are held at the same temperature in containers of the same volume. Which gas exerts more pressure, and whose molecules have the larger root-mean-square momentum?
- Same pressure; gas $A$ has the larger RMS momentum
- Gas $A$ exerts more pressure; gas $B$ has the larger RMS momentum
- Gas $B$ exerts more pressure; gas $A$ has the larger RMS momentum
- Same pressure and the same RMS momentum

### Method 1: Shortcut, pressure counts molecules, momentum feels mass
1. $pV = nRT$ contains no mass. Same $n$, $V$, $T$ give the same pressure.
2. Equipartition fixes the average kinetic energy: $\langle p^2\rangle/(2m) = \tfrac32 k_BT$, so $p_{\text{rms}} = \sqrt{3mk_BT}$.
3. Heavier atoms move more slowly but carry more momentum: $p_{\text{rms}} \propto \sqrt m$, so gas $A$ wins. **Answer (a).**

### Method 2: Why the others fail
1. (b) and (c) let mass change the pressure. Heavier atoms hit the wall less often but harder; the two effects cancel exactly.
2. (d) mixes up momentum with kinetic energy: it is the kinetic energy, not the momentum, that is the same for both gases.

### Sources
- [Lesson: Thermodynamics laws](/lessons/thermodynamics-laws)
- [Kinetic theory of gases](https://en.wikipedia.org/wiki/Kinetic_theory_of_gases)

## A14 | mcq | Experimental physics · counting statistics | a | part=A
A counter collects data for 10 minutes, giving a statistical uncertainty of 2.5%. How much extra counting time is needed to bring the statistical uncertainty down to 0.5%?
- 240 minutes
- 40 minutes
- 250 minutes
- 50 minutes

### Method 1: Shortcut, Poisson errors shrink as one over root time
1. With $N$ counts the relative error is $1/\sqrt N$, and $N \propto t$, so the relative error goes as $1/\sqrt t$.
2. To cut it by a factor $2.5/0.5 = 5$, the time must grow by $5^2 = 25$: from 10 to 250 minutes.
3. Extra time $= 250 - 10 = 240$ minutes. **Answer (a).**

### Method 2: Why the others fail
1. 250 minutes (c) is the total time, not the additional time the question asks for.
2. 40 (b) and 50 (d) scale the time linearly with the error, forgetting the square root.

### Check it by computer
```python
t0, e0, e1 = 10, 2.5, 0.5
total = t0*(e0/e1)**2
print(total, total - t0)  # 250.0 240.0
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Poisson distribution](https://en.wikipedia.org/wiki/Poisson_distribution)

## A15 | mcq | Optics · thin-film interference | a | part=A
Laser light falls normally on a thin film (in air) whose refractive index $n_s$ is larger than air's. As the wavelength is varied, the transmitted intensity peaks at 633 nm. The film is 118 nm thick. What is the smallest possible $n_s$, approximately?
- 2.68
- 5.36
- 1.34
- 3.68

### Method 1: Shortcut, transmission peaks where reflection vanishes
1. With no absorption, a transmission maximum is a reflection minimum.
2. Reflection at the top face (air to film) adds a half-wave phase flip; reflection at the bottom face (film to air) does not. So the two reflected waves cancel when the extra path is a whole number of wavelengths: $2n_sd = m\lambda$.
3. The smallest index comes from $m = 1$: $n_s = \lambda/(2d) = 633/236 = 2.68$. **Answer (a).**

### Method 2: Why the others fail
1. 1.34 (c) uses $2n_sd = \lambda/2$, the condition for a reflection maximum, which would be a transmission minimum.
2. 5.36 (b) is the $m = 2$ value, allowed but not the smallest; 3.68 (d) matches no order.

### Check it by computer
```python
lam, d = 633, 118
print([round(m*lam/(2*d), 2) for m in (1, 2)], round(lam/(4*d), 2))  # [2.68, 5.36] 1.34
```

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Thin-film interference](https://en.wikipedia.org/wiki/Thin-film_interference)

## A16 | mcq | Mathematical physics · series expansions | a | part=A
What is the expansion of $x\,\tanh^{-1}(1/x)$ for large $x$?
- $1 + \dfrac{1}{3x^2} + \dfrac{1}{5x^4} + \dfrac{1}{7x^6} + \cdots$
- $1 - \dfrac{1}{3x^2} + \dfrac{1}{5x^4} - \dfrac{1}{7x^6} + \cdots$
- $x + \dfrac{1}{2x} + \dfrac{1}{4x^3} + \dfrac{1}{6x^5} + \cdots$
- $1 + \dfrac{1}{2x^2} + \dfrac{1}{4x^4} + \dfrac{1}{6x^6} + \cdots$

### Method 1: Shortcut, the series of artanh
1. For $|u| < 1$, $\tanh^{-1}u = u + \dfrac{u^3}{3} + \dfrac{u^5}{5} + \dfrac{u^7}{7} + \cdots$ (all signs positive).
2. Put $u = 1/x$ and multiply by $x$: $1 + \dfrac{1}{3x^2} + \dfrac{1}{5x^4} + \dfrac{1}{7x^6} + \cdots$. **Answer (a).**

### Method 2: Why the others fail
1. (b) has alternating signs: that is the series of $\tan^{-1}$, not $\tanh^{-1}$.
2. (c) starts at $x$, but $x\tanh^{-1}(1/x) \to 1$ as $x \to \infty$. (d) has the wrong denominators.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x', positive=True)
print(sp.series(x*sp.atanh(1/x), x, sp.oo, 8))  # 1/(7*x**6) + 1/(5*x**4) + 1/(3*x**2) + 1 + O(...)
```

### Sources
- [Lesson: Mean value theorem and Taylor series](/lessons/mean-value-theorem-and-taylor)
- [Inverse hyperbolic functions: series](https://en.wikipedia.org/wiki/Inverse_hyperbolic_functions#Series_expansions)

## A17 | mcq | Linear algebra · eigenvalues | a | part=A
Let $M$ be the $n\times n$ matrix ($n > 4$) with every entry equal to 1. Which describes its eigenvalues?
- Exactly $n - 1$ equal (degenerate) eigenvalues and one other, non-degenerate eigenvalue
- Exactly $n - 2$ degenerate eigenvalues and two other non-degenerate ones
- Exactly 2 degenerate eigenvalues and $n - 2$ other non-degenerate ones
- No degenerate eigenvalues

### Method 1: Shortcut, rank one
1. Every row of $M$ is the same, so $M$ has rank 1, and its null space has dimension $n - 1$: the eigenvalue 0 appears $n - 1$ times.
2. The all-ones vector gives $M\mathbf 1 = n\mathbf 1$, so the remaining eigenvalue is $n$ (check: the trace is $n = 0\cdot(n-1) + n$).
3. So $n - 1$ degenerate eigenvalues (all 0) and one non-degenerate one ($n$). **Answer (a).**

### Method 2: Why the others fail
1. A rank-one matrix has only one non-zero eigenvalue, which rules out (b) and (c).
2. (d) would need $n$ distinct eigenvalues, but 0 is repeated.

### Check it by computer
```python
import numpy as np
print(np.round(np.linalg.eigvalsh(np.ones((6, 6))), 6) + 0)  # [0. 0. 0. 0. 0. 6.]
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Matrix of ones](https://en.wikipedia.org/wiki/Matrix_of_ones)

## A18 | mcq | Special relativity · time dilation | a | part=A
A spaceship moves at constant speed $v$ along $\hat x'$ relative to an inertial frame $F'$. In the ship's frame $F$, light goes from a source $S$ to a detector $D$ that sits a distance $h$ away along $\hat y$ (across the direction of motion). How long does the light take in frame $F'$?
- $\dfrac{h/c}{\sqrt{1 - v^2/c^2}}$
- $\dfrac hc\sqrt{1 - v^2/c^2}$
- $\dfrac hc\sqrt{\dfrac{1 - v/c}{1 + v/c}}$
- $\dfrac hc$

### Method 1: Shortcut, the light clock
1. In the ship the light goes straight across: $t = h/c$. Both events (emission at $S$, arrival at $D$) happen at the same $x$ in $F$, so $t$ is a proper time.
2. In $F'$ the ship moves while the light crosses, so the light runs along a diagonal: $(ct')^2 = h^2 + (vt')^2$ (the transverse distance $h$ is not contracted).
3. Solving, $t' = \dfrac{h/c}{\sqrt{1 - v^2/c^2}} = \gamma\,\dfrac hc$. **Answer (a).**

### Method 2: Why the others fail
1. (b) divides instead of multiplying by $\gamma$; a moving clock runs slow, so the outside time is longer.
2. (c) is a Doppler factor, which belongs to light sent along the motion. (d) ignores the motion altogether.

### Sources
- [Time dilation (light clock)](https://en.wikipedia.org/wiki/Time_dilation)
- [MIT OCW 8.20 Special Relativity](https://ocw.mit.edu/courses/8-20-introduction-to-special-relativity-january-iap-2021/)

## A19 | mcq | Electronics · RC filters | a | part=A
The signal $V_{in} = V_i\sin(2\pi ft)$ feeds a high-pass filter: a capacitor $C$ in series, with the output $V_{out}$ taken across a resistor $R$ to ground. The output is $V_{out} = V_i|A|\sin(2\pi ft + \phi)$. What is $|A|$?
- $\left[1 + \left(\dfrac{1}{2\pi RCf}\right)^2\right]^{-1/2}$
- $\left[1 + \dfrac{1}{2\pi RCf}\right]^{-1}$
- $\left[1 + \left(\dfrac{1}{2\pi RCf}\right)^2\right]^{-1}$
- $\left[1 + \dfrac{1}{2\pi RCf}\right]^{-1/2}$

### Method 1: Shortcut, a complex voltage divider
1. The capacitor's impedance is $1/(i\omega C)$ with $\omega = 2\pi f$, so $A = \dfrac{R}{R + 1/(i\omega C)} = \dfrac{1}{1 - i/(\omega RC)}$.
2. The magnitude of $1/(1 - iy)$ is $1/\sqrt{1 + y^2}$, with $y = 1/(2\pi RCf)$. **Answer (a).**

### Method 2: Why the others fail
1. Real and imaginary parts add in quadrature, never directly, so (b) and (d) are out.
2. (c) is $|A|^2$, the power ratio, not the voltage ratio.
3. Sanity check: (a) tends to 1 at high $f$ (passes) and to 0 at low $f$ (blocks), as a high-pass filter must.

### Check it by computer
```python
import sympy as sp
f, R, C = sp.symbols('f R C', positive=True)
A = R/(R + 1/(sp.I*2*sp.pi*f*C))
print(sp.simplify(sp.Abs(A)**2 - 1/(1 + (1/(2*sp.pi*f*R*C))**2)))  # 0
```

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [High-pass filter](https://en.wikipedia.org/wiki/High-pass_filter)

## A20 | mcq | Electronics · op-amp peak detector | a | part=A
An op-amp has its + input at $V_{in}$. Its output drives a diode (pointing away from the op-amp) into the node $V_{out}$, which is fed back to the − input and has a capacitor $C$ to ground. The input is a sine wave of period about 2 whose peaks grow: about $+0.7$, then $-1.2$, $+1.6$, $-1.9$, $+2.1$. Which sketch shows $V_{out}$? (a) a staircase that rises with each positive peak (to about 0.7, then 1.6, then 2.1) and stays flat in between; (b) only the positive half-cycles, dropping to zero between them; (c) only the negative half-cycles; (d) a square wave jumping between the successive peak values, positive and negative.
- sketch (a)
- sketch (b)
- sketch (c)
- sketch (d)

### Method 1: Shortcut, it is a precision peak detector
1. When $V_{in} > V_{out}$, the op-amp output rises, the diode conducts and the feedback makes $V_{out}$ follow $V_{in}$ exactly, charging $C$.
2. When $V_{in}$ falls below $V_{out}$, the op-amp output swings down, the diode is reverse-biased and nothing can discharge $C$. $V_{out}$ holds.
3. So $V_{out}$ is the largest value of $V_{in}$ so far: a rising staircase with steps at 0.7, 1.6 and 2.1. **Answer (a).**

### Method 2: Why the others fail
1. (b) is a half-wave rectifier without the capacitor; the capacitor is what holds the peak.
2. (c) would need the diode reversed. (d) needs a discharge path, which this circuit doesn't have.

### Check it by computer
```python
import numpy as np
t = np.linspace(0, 5, 5001)
vin = (0.7 + 0.35*t)*np.sin(np.pi*t)           # a growing sine, period 2
vout = np.maximum.accumulate(np.maximum(vin, 0))  # ideal peak detector, C starts uncharged
print([round(float(vout[i]), 2) for i in (1000, 2000, 3000, 4000, 5000)])  # [0.88, 0.88, 1.58, 1.58, 2.28]: steps up, never down
```

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [Peak detector](https://en.wikipedia.org/wiki/Peak_detector)

## A21 | mcq | Electromagnetism · boundary conditions | a | part=A
Light in a medium ($\epsilon$, $\mu$) meets a flat interface with a second medium ($\epsilon'$, $\mu'$); the normal to the interface is $\hat y$. The angle of incidence is $i$ and of refraction $r$. The electric fields of the incident, reflected and transmitted waves ($E$, $E''$, $E'$) lie in the plane of incidence, and the magnetic fields ($B$, $B''$, $B'$) point along $\hat z$, with directions as drawn in the paper's figure. Which is a correct boundary condition?
- $\epsilon\,(E\sin i + E''\sin i) = \epsilon' E'\sin r$
- $\epsilon\,(E\cos i - E''\cos i) = \epsilon' E'\cos r$
- $E\sin i + E''\sin i = E'\sin r$
- $\mu\,(B + B'') = \mu' B'$

### Method 1: Shortcut, normal $D$ is continuous
1. With no free surface charge, the normal component of $\vec D = \epsilon\vec E$ is the same on both sides.
2. Each $\vec E$ is perpendicular to its own wave vector, and the wave vector makes angle $i$ (or $r$) with the normal. So $\vec E$ makes that angle with the interface, and its normal component is $E\sin i$ (or $E'\sin r$).
3. With the reflected field drawn as in the figure, the incident and reflected normal parts add: $\epsilon(E\sin i + E''\sin i) = \epsilon'E'\sin r$. **Answer (a).**

### Method 2: Why the others fail
1. (b) uses tangential $\vec E$, which is continuous by itself, without any $\epsilon$.
2. (c) drops the permittivities, so it is the condition for $E$, not $D$; the normal $E$ jumps when $\epsilon \ne \epsilon'$.
3. (d) inverts the rule for $\vec H = \vec B/\mu$: the tangential condition is $(B + B'')/\mu = B'/\mu'$.

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Fresnel equations](https://en.wikipedia.org/wiki/Fresnel_equations)

## A22 | mcq | Magnetism · magnetic shielding | a | part=A
An experiment must sit in (nearly) zero magnetic field, cancelling the Earth's field. How can this be done?
- Enclose it completely in a sheet of metal of very high magnetic permeability
- Enclose it completely in a sheet of metal of very high permittivity
- Place it at the centre of a long solenoid
- Enclose it completely in a sheet of insulating material

### Method 1: Shortcut, give the field lines an easier path
1. A high-permeability shell (mu-metal) carries magnetic flux far more easily than air, so the Earth's field lines crowd into the shell walls and go around the inside.
2. The field in the enclosed space drops sharply. **Answer (a).**

### Method 2: Why the others fail
1. (b) and (d): permittivity and insulation act on electric fields, not on a static magnetic field.
2. (c): the inside of a long solenoid has a strong uniform field of its own. It could cancel one component of the Earth's field if tuned, but it does not give zero field by itself.

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Mu-metal](https://en.wikipedia.org/wiki/Mu-metal)

## A23 | mcq | Statistical mechanics · entropy of mixing | a | part=A
Particles $A$ and $B$ have the same mass but differ in an internal degree of freedom. A classical ideal gas in volume $V$ at temperature $T$ holds either (X) $2N$ particles of type $A$, or (Y) $N$ of type $A$ and $N$ of type $B$. Which is true?
- Same pressure; (Y) has more entropy than (X)
- Same pressure; (X) has more entropy than (Y)
- (X) has the higher pressure and more entropy
- (X) has the higher pressure; (Y) has more entropy

### Method 1: Shortcut, pressure counts particles; entropy counts distinguishability
1. $pV = Nk_BT$ cares only about the total number of particles, $2N$ in both cases. Same pressure.
2. In (X) all $2N$ particles are identical; in (Y) there are two kinds. Swapping an $A$ with a $B$ gives a new state, so (Y) has more states: the entropy of mixing, $\Delta S = 2Nk_B\ln 2$.
3. So (Y) has more entropy. **Answer (a).**

### Method 2: Gibbs factors
1. $S = k_B\ln\left(\dfrac{V^{N_{\text{tot}}}}{\prod_j N_j!}\cdots\right)$: (X) divides by $(2N)!$, (Y) only by $(N!)^2$.
2. $\ln\dfrac{(2N)!}{(N!)^2} \approx 2N\ln 2$, positive. Options (b), (c), (d) get either the pressure or the sign of the difference wrong.

### Check it by computer
```python
from math import lgamma, log
N = 10**6
print(round((lgamma(2*N + 1) - 2*lgamma(N + 1))/(2*N*log(2)), 4))  # 1.0 (to leading order)
```

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Gibbs paradox and mixing entropy](https://en.wikipedia.org/wiki/Gibbs_paradox)

## A24 | mcq | Electromagnetism · field of a moving charge | a | part=A unverified note="Marks to all (MTA): TIFR gave everyone full marks because the question is ambiguous; the key marks no option. Our answer assumes the orbiting particle's mass is unchanged."
A charge $-q$ orbits a fixed positive charge in a classical circle at non-relativistic speed $v$; the magnetic field it makes at the centre is $B_1$. In a second case a charge $-2q$ orbits the same positive charge at the same speed $v$, making a field $B_2$ at the centre. What is $B_2/B_1$?
- 1/2
- 1
- 2
- 4

### Method 1: Shortcut, the orbit grows with the charge
1. Circular orbit: $\dfrac{mv^2}{r} = \dfrac{Qq}{4\pi\epsilon_0r^2}$, so $r = \dfrac{Qq}{4\pi\epsilon_0mv^2} \propto q$ at fixed $v$ and mass $m$.
2. A point charge moving at speed $v$ gives a field $B = \dfrac{\mu_0qv}{4\pi r^2}$ at a point a distance $r$ away, across its motion.
3. $B \propto q/r^2 \propto q/q^2 = 1/q$. Doubling $q$ halves the field: $B_2/B_1 = 1/2$. **Answer (a)**, assuming the same orbiting mass.

### Method 2: Where the ambiguity lies
1. The question does not say whether the second particle has the same mass. If instead the radius were the same, $B \propto q$ and the ratio would be 2 (c).
2. Because the data do not fix the answer, TIFR awarded full marks to everyone.

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Biot–Savart law: point charge](https://en.wikipedia.org/wiki/Biot%E2%80%93Savart_law)

## A25 | mcq | Signals · Fourier series of a chopped beam | a | part=A
A fan has two blades, each a quarter of a disc, filling two opposite quadrants; it spins at frequency $f$. A thin light beam of intensity $I_0$ passes near the outer edge, so the blades cut it on and off, and a detector gives a voltage $V$ proportional to the transmitted intensity. Which expression best describes the signal?
- $V_0\left[\dfrac12 + \displaystyle\sum_n \dfrac{4}{\pi n}\sin(2\pi nft)\right]$, $n = 2, 6, 10, 14, \ldots$
- $V_0\displaystyle\sum_n \left[\cos^2(2\pi nft) - \sin^2(2\pi nft)\right]$, $n = 2, 6, 10, \ldots$
- $V_0\left[\dfrac12 + \dfrac12\sin(4\pi ft)\right]$
- $V_0\cos^2(4\pi ft)$

### Method 1: Shortcut, a square wave at twice the rotation frequency
1. Two blades pass per turn, each blocking a quarter turn, so the beam is on for a quarter turn and off for a quarter turn: a 0-or-$V_0$ square wave of frequency $2f$ and 50% duty cycle.
2. A square wave of frequency $F$ that is on for the first half of each period is $\tfrac12 + \sum_{k\ \text{odd}}\dfrac{2}{\pi k}\sin(2\pi kFt)$.
3. With $F = 2f$ and $n = 2k$: $\dfrac{2}{\pi k} = \dfrac{4}{\pi n}$ and $n = 2, 6, 10, \ldots$ **Answer (a).**

### Method 2: Why the others fail
1. (c) and (d) are smooth single tones; the blade edges cut the beam sharply, which needs many harmonics.
2. (b) has no average (DC) part, yet the light is on half the time, so the average signal is $V_0/2$.

### Check it by computer
```python
import numpy as np
f = 1.0
t = np.linspace(0, 1/(2*f), 200001)[:-1]           # one period of the square wave
s = (t < 1/(4*f)).astype(float)                    # on for the first quarter turn
print(round(float(s.mean()), 3), [(n, round(float(2*np.mean(s*np.sin(2*np.pi*n*f*t))), 4), round(4/(np.pi*n), 4)) for n in (2, 6, 10)])
# 0.5 [(2, 0.6366, 0.6366), (6, 0.2122, 0.2122), (10, 0.1273, 0.1273)]
```

### Sources
- [Lesson: Fourier series and transforms](/lessons/fourier-series-and-transforms)
- [Square wave: Fourier series](https://en.wikipedia.org/wiki/Square_wave)

## C1 | mcq | Probability · bivariate Gaussian | a | part=C
Two random variables have the joint density $P(x, y) = \dfrac{1}{2\pi\sqrt{1 - a^2}}\exp\left[\dfrac{2axy - x^2 - y^2}{2(1 - a^2)}\right]$ with $0 < a < 1$. In the rotated coordinates $z = x - y$, $u = x + y$, what is the distribution of $z$?
- A Gaussian with mean 0 and standard deviation $\sqrt{2(1 - a)}$
- A Gaussian with mean $\sqrt a$ and standard deviation $\sqrt{2(1 - a)}$
- A Gaussian with mean 0 and standard deviation $\sqrt{2(1 - a^2)}$
- Not a Gaussian distribution

### Method 1: Shortcut, read off the covariance
1. This is the standard bivariate normal: means 0, variances 1, correlation $a$.
2. Any linear combination of jointly Gaussian variables is Gaussian. $z = x - y$ has mean 0 and variance $\text{Var}\,x + \text{Var}\,y - 2\,\text{Cov}(x,y) = 2 - 2a$.
3. So $z$ is Gaussian with standard deviation $\sqrt{2(1 - a)}$. **Answer (a).**

### Method 2: Change variables directly
1. With $x = (u + z)/2$, $y = (u - z)/2$: $x^2 + y^2 = (u^2 + z^2)/2$ and $xy = (u^2 - z^2)/4$.
2. The exponent becomes $-\dfrac{u^2}{4(1 + a)} - \dfrac{z^2}{4(1 - a)}$: it separates, and the $z$ part is a Gaussian of variance $2(1 - a)$.
3. (b) invents a mean (the density is symmetric under $x, y \to -x, -y$), (c) uses $1 - a^2$, which is the conditional variance, and (d) is wrong because Gaussians stay Gaussian under linear maps.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(1); a = 0.6
s = rng.multivariate_normal([0, 0], [[1, a], [a, 1]], 400000)
z = s[:, 0] - s[:, 1]
print(round(float(z.mean()), 2), round(float(z.std()), 2), round(np.sqrt(2*(1 - a)), 2))  # 0.0 0.89 0.89
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Multivariate normal distribution](https://en.wikipedia.org/wiki/Multivariate_normal_distribution)

## C2 | mcq | Quantum mechanics · perturbation theory | a | part=C
A particle of mass $m$ is in the oscillator $\hat H = \dfrac{\hat p^2}{2m} + \dfrac{m\omega^2\hat x^2}{2}$. A small term $\Delta\hat H = \lambda\sin\hat x$ is added, with $\lambda \ll \hbar\omega$. To leading order, how big is the relative change in the ground-state energy?
- $O\!\left(\dfrac{\lambda^2}{(\hbar\omega)^2}\right)$
- $O\!\left(\dfrac{\lambda}{\hbar\omega}\right)$
- $O(1)$
- The ground-state energy does not change

### Method 1: Shortcut, parity kills first order
1. The ground state is even in $x$ and $\sin x$ is odd, so $\langle 0|\lambda\sin\hat x|0\rangle = 0$: no first-order shift.
2. Second order is $-\sum_n \dfrac{|\langle n|\lambda\sin\hat x|0\rangle|^2}{E_n - E_0}$, which is not zero (odd states like $n = 1$ couple) and is negative.
3. Relative to $E_0 = \hbar\omega/2$, the change is of order $\lambda^2/(\hbar\omega)^2$. **Answer (a).**

### Method 2: Why the others fail
1. (b) would need a non-zero first-order term, which parity forbids.
2. (d) forgets second order: the perturbation does mix in odd states and lowers the energy. (c) would mean the small perturbation changes the energy by a finite fraction.

### Check it by computer
```python
import numpy as np
from scipy.linalg import eigh_tridiagonal
N = 1500; x = np.linspace(-12, 12, N); h = x[1] - x[0]   # units hbar = m = omega = 1
def E0(lam):
    d = 1/h**2 + 0.5*x**2 + lam*np.sin(x); e = -0.5/h**2*np.ones(N - 1)
    return eigh_tridiagonal(d, e, select='i', select_range=(0, 0))[0][0]
base = E0(0)
print([round(float((E0(l) - base)/base/l**2), 3) for l in (0.01, 0.02, 0.04)])  # about -0.615 each time: change grows as lambda^2
```

### Sources
- [Lesson: Perturbation theory](/lessons/perturbation-theory)
- [Perturbation theory (quantum mechanics)](https://en.wikipedia.org/wiki/Perturbation_theory_(quantum_mechanics))

## C3 | mcq | Gravitation · stable circular orbits | a | part=C
A relativistic particle moving under gravity has the effective potential $V_{\text{eff}}(r) = -\dfrac{GMm}{r} + \dfrac{l^2}{2mr^2} - \dfrac{GMl^2}{mc^2r^3}$, the last term being the relativistic correction. What is the smallest radius at which a stable circular orbit exists for some angular momentum $l$?
- $6GM/c^2$
- $3GM/c^2$
- $2GM/c^2$
- There are no stable circular orbits

### Method 1: Shortcut, the innermost stable circular orbit
1. Circular orbits sit where $V'_{\text{eff}} = 0$; they are stable where $V''_{\text{eff}} > 0$. The innermost stable one is where the minimum and maximum merge: $V' = V'' = 0$.
2. Write $R_s = 2GM/c^2$ and $\ell = l/(mc)$. $V' = 0$ gives $GM r^2 - c^2\ell^2 r + 3GM\ell^2 = 0$ (in units with $m = 1$), a quadratic in $r$.
3. The two roots merge when the discriminant vanishes: $c^4\ell^4 = 12G^2M^2\ell^2$, and then $r = c^2\ell^2/(2GM) = 6GM/c^2$. **Answer (a).**

### Method 2: Why the others fail
1. $3GM/c^2$ (b) is the photon sphere, where only unstable circular light orbits exist.
2. $2GM/c^2$ (c) is the Schwarzschild radius, the horizon itself. (d) is wrong because large orbits are plainly stable (they become Newtonian).

### Check it by computer
```python
import sympy as sp
r, l, G, M, m, c = sp.symbols('r l G M m c', positive=True)
V = -G*M*m/r + l**2/(2*m*r**2) - G*M*l**2/(m*c**2*r**3)
sol = sp.solve([sp.diff(V, r), sp.diff(V, r, 2)], [r, l], dict=True)
print([sp.simplify(s[r]) for s in sol])  # [6*G*M/c**2]
```

### Sources
- [Lesson: Lagrangian and Hamiltonian mechanics](/lessons/lagrangian-hamiltonian-mechanics)
- [Innermost stable circular orbit](https://en.wikipedia.org/wiki/Innermost_stable_circular_orbit)

## C4 | mcq | Mathematical physics · contour integration | a | part=C unverified note="Marks to all (MTA): TIFR gave everyone full marks because the question is ambiguous (the sign of x is not given); the key marks no option. Our answer takes x > 0."
What is $\displaystyle\int_{-\infty}^{+\infty} dk\,\dfrac{e^{-ikx}}{k^2 + 1}$?
- $\pi e^{-x}$
- $\pi e^{x}$
- $-\pi e^{-x}$
- $-\pi e^{x}$

### Method 1: Shortcut, close the contour on the decaying side
1. For $x > 0$, $e^{-ikx}$ decays in the lower half plane, so close the contour there (clockwise). The only pole inside is $k = -i$.
2. Residue of $\dfrac{e^{-ikx}}{(k - i)(k + i)}$ at $k = -i$: $\dfrac{e^{-x}}{-2i}$. Clockwise gives $-2\pi i$ times this: $\pi e^{-x}$.
3. In general the answer is $\pi e^{-|x|}$, which is $\pi e^{-x}$ for $x > 0$. **Answer (a)**, for $x > 0$.

### Method 2: Why TIFR gave marks to all
1. The integrand's real part is even in $x$, so the integral is $\pi e^{-|x|}$: it equals (a) for $x > 0$ and (b) for $x < 0$. Since the question did not fix the sign of $x$, both could be defended.
2. (c) and (d) are negative, but the integral at $x = 0$ is $\int dk/(k^2 + 1) = \pi > 0$, so they are wrong for every $x$.

### Check it by computer
```python
import numpy as np
from scipy.integrate import quad
for x in (0.5, 2.0):
    val = 2*quad(lambda k: 1/(k**2 + 1), 0, np.inf, weight='cos', wvar=x)[0]  # even integrand; the sine part gives 0
    print(x, round(val, 5), round(np.pi*np.exp(-x), 5))  # the two agree
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Residue theorem](https://en.wikipedia.org/wiki/Residue_theorem)

## C5 | mcq | Statistical mechanics · ideal Fermi gas | a | part=C
A non-relativistic gas of fermions is held at fixed density $n$. Which sketch best shows its chemical potential $\mu$ against temperature $T$? (a) starts at a positive value with zero slope, falls through zero and keeps falling without limit; (b) starts negative and rises through zero to a positive plateau; (c) starts positive, falls through zero and levels off at a negative constant; (d) starts positive and decays towards zero from above.
- sketch (a)
- sketch (b)
- sketch (c)
- sketch (d)

### Method 1: Shortcut, Fermi energy at the start, classical gas at the end
1. At $T = 0$, $\mu = E_F > 0$. The Sommerfeld expansion gives $\mu = E_F\left[1 - \tfrac{\pi^2}{12}(k_BT/E_F)^2\right]$: a flat start that bends down.
2. At high $T$ the gas becomes classical: $\mu = k_BT\ln(n\lambda_T^3)$ with $\lambda_T \propto T^{-1/2}$, so $n\lambda_T^3 \to 0$ and $\mu \to -\infty$, roughly like $-\tfrac32 k_BT\ln T$.
3. So $\mu$ falls from $E_F$, crosses zero (near $T \approx T_F$) and keeps falling: sketch (a). **Answer (a).**

### Method 2: Why the others fail
1. (b) rises with $T$, the wrong way: heating spreads particles to higher energies, and keeping $n$ fixed then needs a lower $\mu$.
2. (c) and (d) level off, but the classical limit has no floor.

### Check it by computer
```python
import mpmath as mp, numpy as np
from scipy.optimize import brentq
c = 4/(3*np.sqrt(np.pi))           # density condition in units E_F = k T_F = 1
def mu(t):
    g = lambda m: float(mp.re(-mp.polylog(1.5, -mp.e**(m/t))))*t**1.5 - c
    return brentq(g, -50*t - 5, 5)
print([round(mu(t), 3) for t in (0.05, 0.5, 0.99, 2, 5)])  # [0.998, 0.743, -0.002, -2.461, -13.375]
```

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Fermi gas](https://en.wikipedia.org/wiki/Fermi_gas)

## C6 | mcq | Solid state · reciprocal lattice | a | part=C
A triangular lattice with lattice constant $a$ has primitive vectors $\vec a_1 = a\hat x$ and $\vec a_2 = a\left(-\tfrac12\hat x + \tfrac{\sqrt3}{2}\hat y\right)$ (as in the paper's figure, $\vec a_2$ points up and to the left). What are the primitive reciprocal-lattice vectors?
- $\vec b_1 = \dfrac{2\pi}{a}\hat x + \dfrac{2\pi}{a\sqrt3}\hat y$, $\ \vec b_2 = \dfrac{4\pi}{a\sqrt3}\hat y$
- $\vec b_1 = \dfrac{2\pi}{a\sqrt3}\hat x + \dfrac{2\pi}{a}\hat y$, $\ \vec b_2 = \dfrac{4\pi}{a\sqrt3}\hat y$
- $\vec b_1 = \dfrac{2\pi}{a}\hat x - \dfrac{2\pi}{a\sqrt3}\hat y$, $\ \vec b_2 = \dfrac{4\pi}{a\sqrt3}\hat x$
- $\vec b_1 = \dfrac{2\pi}{a\sqrt3}\hat x - \dfrac{2\pi}{a}\hat y$, $\ \vec b_2 = \dfrac{4\pi}{a\sqrt3}\hat x$

### Method 1: Shortcut, solve $\vec a_i\cdot\vec b_j = 2\pi\delta_{ij}$
1. $\vec b_2\cdot\vec a_1 = 0$ forces $\vec b_2 \parallel \hat y$; then $\vec b_2\cdot\vec a_2 = 2\pi$ gives $b_{2y}\,a\sqrt3/2 = 2\pi$, so $\vec b_2 = \dfrac{4\pi}{a\sqrt3}\hat y$.
2. $\vec b_1\cdot\vec a_1 = 2\pi$ gives $b_{1x} = 2\pi/a$. Then $\vec b_1\cdot\vec a_2 = 0$: $-\tfrac12\cdot\tfrac{2\pi}{a}\,a + b_{1y}\tfrac{\sqrt3}{2}a = 0$, so $b_{1y} = \dfrac{2\pi}{a\sqrt3}$.
3. That is option (a). **Answer (a).**

### Method 2: Why the others fail
1. (c) and (d) put $\vec b_2$ along $\hat x$, which is not perpendicular to $\vec a_1$.
2. (b) swaps the components of $\vec b_1$; then $\vec b_1\cdot\vec a_1 = 2\pi/\sqrt3 \ne 2\pi$.

### Check it by computer
```python
import numpy as np
a1 = np.array([1, 0]); a2 = np.array([-0.5, np.sqrt(3)/2])      # a = 1
b1 = 2*np.pi*np.array([1, 1/np.sqrt(3)]); b2 = 4*np.pi/np.sqrt(3)*np.array([0, 1])
print(np.round(np.array([b1 @ a1, b1 @ a2, b2 @ a1, b2 @ a2])/(2*np.pi), 6) + 0)  # [1. 0. 0. 1.]
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Reciprocal lattice](https://en.wikipedia.org/wiki/Reciprocal_lattice)

## C7 | mcq | Quantum mechanics · momentum-space wavefunction | a | part=C
A free particle in three dimensions ($\hat H = \hat{\vec p}^2/2m$) starts in the normalised state $\psi(\vec r, 0) = (\gamma/\pi)^{3/4}e^{-\gamma r^2/2}$. What is the probability density for finding it with energy $E$ at time $t$? (Useful: $\int_{-\infty}^{\infty}\dfrac{dx}{\sqrt{2\pi}}e^{-ikx}e^{-\gamma x^2/2} = \dfrac{1}{\sqrt\gamma}e^{-k^2/(2\gamma)}$.)
- $\dfrac{4\pi m}{\hbar^3}(\gamma\pi)^{-3/2}\sqrt{2mE}\,e^{-2mE/(\gamma\hbar^2)}$
- $\dfrac{4\pi m}{\hbar^3}(\gamma\pi)^{-3/2}\sqrt{\dfrac{2m\hbar}{t}}\,e^{-2mE/(\gamma\hbar^2)}$
- $\dfrac{2m}{\hbar}\dfrac{1}{\sqrt{2mE}}(\gamma\pi)^{-1/2}e^{-2mE/(\gamma\hbar^2)}$
- $\dfrac{2\pi m}{\hbar^2}(\gamma\pi)^{-1}e^{-2mE/(\gamma\hbar^2)}$

### Method 1: Shortcut, energy is conserved, so use the $t = 0$ momentum spread
1. $\hat H$ commutes with $\hat{\vec p}$, so the momentum distribution, and hence the energy distribution, does not change with time: the answer cannot contain $t$.
2. The Fourier transform (with the given integral, in each direction) is $\phi(\vec p) = (\pi\gamma\hbar^2)^{-3/4}e^{-p^2/(2\gamma\hbar^2)}$, so $|\phi|^2 = (\pi\gamma)^{-3/2}\hbar^{-3}e^{-p^2/(\gamma\hbar^2)}$.
3. Shells in momentum space: $P(E)\,dE = |\phi|^2\,4\pi p^2\,dp$ with $p = \sqrt{2mE}$ and $dp = (m/p)\,dE$. So $P(E) = 4\pi m\,p\,|\phi|^2 = \dfrac{4\pi m}{\hbar^3}(\gamma\pi)^{-3/2}\sqrt{2mE}\,e^{-2mE/(\gamma\hbar^2)}$. **Answer (a).**

### Method 2: Why the others fail
1. (b) depends on $t$, which a conserved quantity cannot.
2. (c) is a one-dimensional result (density of states $\propto 1/\sqrt E$), and (d) a two-dimensional one (constant density of states). In three dimensions the shell area brings a factor $\sqrt E$.

### Check it by computer
```python
import numpy as np
from scipy.integrate import quad
m = hbar = 1.0; g = 0.7
P = lambda E: 4*np.pi*m/hbar**3*(g*np.pi)**-1.5*np.sqrt(2*m*E)*np.exp(-2*m*E/(g*hbar**2))
print(round(quad(P, 0, np.inf)[0], 6), round(quad(lambda E: E*P(E), 0, np.inf)[0], 6), round(3*g*hbar**2/(4*m), 6))
# 1.0 0.525 0.525  (normalised, and the mean energy equals <p^2>/2m computed in position space)
```

### Sources
- [Lesson: Particle in a box](/lessons/particle-in-a-box)
- [Momentum-space wavefunction](https://en.wikipedia.org/wiki/Position_and_momentum_spaces)

## C8 | mcq | Special relativity · threshold energy | a | part=C
Two particles, each of mass $m$ and momentum of size $p$, collide head-on and produce two heavier particles, each of mass $\alpha m$ with $\alpha > 1$. What is the smallest $p$ that allows this?
- $\sqrt{\alpha^2 - 1}\,mc$
- $(\alpha - 1)\,mc$
- $2\alpha mc$
- $(\sqrt\alpha - 1)^2\,mc$

### Method 1: Shortcut, the lab is already the centre-of-momentum frame
1. Equal and opposite momenta mean zero total momentum: this is the CM frame.
2. At threshold the products are created at rest, so the energy available, $2\sqrt{p^2c^2 + m^2c^4}$, must equal $2\alpha mc^2$.
3. $p^2c^2 = (\alpha^2 - 1)m^2c^4$, so $p = \sqrt{\alpha^2 - 1}\,mc$. **Answer (a).**

### Method 2: Why the others fail
1. Test $\alpha = 2$: each incoming particle needs energy $2mc^2$. (a) gives $p = \sqrt3\,mc$ and energy $\sqrt{3 + 1}\,mc^2 = 2mc^2$, as needed; (b) gives $p = mc$ and energy only $\sqrt2\,mc^2$, too little.
2. (c) and (d) also fail this check: they give the wrong energy at $\alpha = 2$.

### Check it by computer
```python
import math
m = c = 1.0
for alpha in (1.5, 2.0, 3.0):
    p = math.sqrt(alpha**2 - 1)*m*c
    print(alpha, round(math.sqrt(p**2*c**2 + m**2*c**4), 6))  # equals alpha*m*c**2
```

### Sources
- [Four-momentum and invariant mass](https://en.wikipedia.org/wiki/Invariant_mass)
- [MIT OCW 8.20 Special Relativity](https://ocw.mit.edu/courses/8-20-introduction-to-special-relativity-january-iap-2021/)

## C9 | mcq | Statistical physics · biased random walk | a | part=C
A particle on a one-dimensional lattice of spacing $a$ hops one site per step: right with probability $p$, left with probability $q = 1 - p$. Starting at $x = 0$, what is $\langle(x - \langle x\rangle)^2\rangle$ after $N$ steps?
- $4Na^2pq$
- $4Na^2(p - q)$
- $2Na^2pq$
- $2Na^2(p - q)$

### Method 1: Shortcut, variances of independent steps add
1. One step is $+a$ or $-a$: mean $a(p - q)$, mean square $a^2$.
2. Variance of one step: $a^2 - a^2(p - q)^2 = a^2\left[(p + q)^2 - (p - q)^2\right] = 4a^2pq$.
3. $N$ independent steps: $4Na^2pq$. **Answer (a).**

### Method 2: Why the others fail
1. (b) and (d) can be negative (for $p < q$), impossible for a variance.
2. (c) is half the right value; check $p = q = \tfrac12$: the unbiased walk has variance $Na^2$, which (a) gives and (c) does not.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0); p, N = 0.7, 100
x = np.where(rng.random((200000, N)) < p, 1, -1).sum(axis=1)   # a = 1
print(round(float(x.var()), 1), round(4*N*p*(1 - p), 1))  # 84.4 84.0 (sampling noise aside, they agree)
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Random walk](https://en.wikipedia.org/wiki/Random_walk)

## C10 | mcq | Nuclear physics · spin-orbit splitting | a | part=C
In the nuclear shell model, states are labelled $nL_j$ with $\vec J = \vec L + \vec S$, and the spin-orbit term is $\hat H_{so} = C\,\vec L\cdot\vec S$. With $C = -2$ MeV (and $\hbar = 1$), what is the energy difference between $1d_{5/2}$ and $1d_{3/2}$?
- 5 MeV
- 2 MeV
- 3 MeV
- 4 MeV

### Method 1: Shortcut, the splitting is $C(2l+1)/2$
1. $\vec L\cdot\vec S = \tfrac12\left[j(j+1) - l(l+1) - s(s+1)\right]$.
2. For $l = 2$, $s = \tfrac12$: $j = 5/2$ gives $\tfrac12(35/4 - 6 - 3/4) = 1$; $j = 3/2$ gives $\tfrac12(15/4 - 6 - 3/4) = -3/2$. The difference is $5/2 = (2l+1)/2$.
3. Energy difference $= |C|\times 5/2 = 5$ MeV (with $C < 0$, the $d_{5/2}$ level lies lower, as in real nuclei). **Answer (a).**

### Method 2: Why the others fail
1. 2 MeV (b) is $|C|$ itself; 3 and 4 MeV are $|C|$ times the wrong factor ($3/2$ or 2).
2. Only the full difference $(2l+1)/2 = 5/2$ in $\vec L\cdot\vec S$ gives 5 MeV.

### Check it by computer
```python
LS = lambda j, l, s=0.5: 0.5*(j*(j + 1) - l*(l + 1) - s*(s + 1))
C = -2.0
print(abs(C*(LS(2.5, 2) - LS(1.5, 2))))  # 5.0
```

### Sources
- [Lesson: Angular momentum and spin](/lessons/angular-momentum-and-spin)
- [Nuclear shell model: spin-orbit interaction](https://en.wikipedia.org/wiki/Nuclear_shell_model)

## C11 | mcq | Electromagnetism · radiation pressure | a | part=C note="Marks to all (MTA): TIFR gave every candidate full marks because of a typo in the options; the key still marks (a)."
A perfect mirror hangs horizontally from the ceiling on a spring of constant $K$. A plane-wave laser beam of cross-sectional area $A$, with $\vec E(\vec r, t) = E_0\hat z\cos(\vec k\cdot\vec r - \omega t)$, strikes it from below at angle $\theta$ to the vertical and reflects, lifting the mirror by $\Delta x$ (averaged over a cycle). What is $\Delta x$?
- $\dfrac{E_0^2A\cos\theta}{Kc}\sqrt{\dfrac{\epsilon_0}{\mu_0}}$
- $\dfrac{E_0^2A\cos^2\theta}{Kc}\sqrt{\dfrac{\epsilon_0}{\mu_0}}$
- $\dfrac{\epsilon_0E_0^2A}{Kc}\sqrt{\dfrac{\epsilon_0}{\mu_0}}$
- $\dfrac{2\epsilon_0E_0^2A\cos^2\theta}{Kc}\sqrt{\dfrac{\epsilon_0}{\mu_0}}$

### Method 1: Shortcut, momentum flux of the beam, reversed along the normal
1. Average intensity: $I = \tfrac12 c\epsilon_0E_0^2 = \tfrac12E_0^2\sqrt{\epsilon_0/\mu_0}$ (because $c\epsilon_0 = \sqrt{\epsilon_0/\mu_0}$).
2. The beam carries power $IA$ and momentum $IA/c$ per second. On reflection the component along the normal reverses: the push is $2(IA/c)\cos\theta$.
3. The spring balances it: $K\Delta x = \dfrac{2IA\cos\theta}{c} = \dfrac{E_0^2A\cos\theta}{c}\sqrt{\dfrac{\epsilon_0}{\mu_0}}$. **Answer (a).**

### Method 2: When $\cos^2\theta$ appears, and the MTA
1. If $A$ meant the lit area on the mirror instead of the beam's cross-section, the beam would carry only $IA\cos\theta$, and the push would have $\cos^2\theta$, as in (b). With $A$ the beam's area, (a) is right. (c) drops the angle and has a stray $\epsilon_0$; (d) has dimensions off by $\epsilon_0$.
2. TIFR's key marks (a) but gave full marks to everyone, citing a typo in the options.

### Check it by computer
```python
import math
eps0, mu0 = 8.854e-12, 4e-7*math.pi
c = 1/math.sqrt(eps0*mu0)
E0, A, K, th = 1e4, 1e-4, 1e-3, math.radians(30)
I = 0.5*c*eps0*E0**2
print(f"{2*I*A*math.cos(th)/(c*K):.4e}", f"{E0**2*A*math.cos(th)/(K*c)*math.sqrt(eps0/mu0):.4e}")  # the two agree
```

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Radiation pressure](https://en.wikipedia.org/wiki/Radiation_pressure)

## C12 | mcq | Mechanics · Lagrangian of a double pendulum | a | part=C
A pendulum is made of two massless rods of length $L$ joined by a hinge $H'$; the top rod hangs from a ceiling hinge $H$, and a mass $m$ hangs at the free end of the lower rod. Both rods swing in the vertical $xy$ plane, at angles $\theta_1$ and $\theta_2$ from the vertical. What is the Lagrangian?
- $\dfrac{L^2m\left(\dot\theta_1^2 + \dot\theta_2^2 + 2\dot\theta_1\dot\theta_2\cos(\theta_1 - \theta_2)\right)}{2} + gLm(\cos\theta_1 + \cos\theta_2)$
- $\dfrac{L^2m\left(\dot\theta_1^2 + \dot\theta_2^2\right)}{2} + gLm(\cos\theta_1 + \cos\theta_2)$
- $\dfrac{L^2m\left(\dot\theta_1^2 + \dot\theta_2^2 + 2\dot\theta_1\dot\theta_2\sin(\theta_1 - \theta_2)\right)}{2} - gLm(\cos\theta_1 + \cos\theta_2)$
- $\dfrac{L^2m\left(\dot\theta_1^2 + \dot\theta_2^2 - 2\dot\theta_1\dot\theta_2\cos(\theta_1 - \theta_2)\right)}{2} - gLm(\cos\theta_1 + \cos\theta_2)$

### Method 1: Shortcut, only the end mass counts
1. Position of $m$: $x = L(\sin\theta_1 + \sin\theta_2)$, $y = -L(\cos\theta_1 + \cos\theta_2)$.
2. Velocity squared: $\dot x^2 + \dot y^2 = L^2\left[\dot\theta_1^2 + \dot\theta_2^2 + 2\dot\theta_1\dot\theta_2\cos(\theta_1 - \theta_2)\right]$.
3. Potential $V = mgy = -mgL(\cos\theta_1 + \cos\theta_2)$, so $L = T - V$ has $+gLm(\cos\theta_1 + \cos\theta_2)$. **Answer (a).**

### Method 2: Why the others fail
1. (b) drops the cross term: the two angular velocities add as vectors at an angle $\theta_1 - \theta_2$.
2. (c) and (d) have the wrong sign of the potential term (they would make the hanging position a maximum), and wrong cross terms.

### Check it by computer
```python
import sympy as sp
t = sp.symbols('t'); L, m, g = sp.symbols('L m g', positive=True)
th1, th2 = sp.Function('theta1')(t), sp.Function('theta2')(t)
x = L*(sp.sin(th1) + sp.sin(th2)); y = -L*(sp.cos(th1) + sp.cos(th2))
Lag = m/2*(sp.diff(x, t)**2 + sp.diff(y, t)**2) - m*g*y
d1, d2 = sp.diff(th1, t), sp.diff(th2, t)
opt_a = L**2*m*(d1**2 + d2**2 + 2*d1*d2*sp.cos(th1 - th2))/2 + g*L*m*(sp.cos(th1) + sp.cos(th2))
print(sp.simplify(sp.expand_trig(Lag - opt_a)))  # 0
```

### Sources
- [Lesson: Lagrangian and Hamiltonian mechanics](/lessons/lagrangian-hamiltonian-mechanics)
- [Double pendulum](https://en.wikipedia.org/wiki/Double_pendulum)

## C13 | mcq | Nuclear physics · alpha decay | a | part=C
A $^{224}$U nucleus at rest alpha-decays to $^{220}$Th. Atomic masses: $^{224}$U 224.0276 u, $^{220}$Th 220.0158 u, $^4$He 4.0026 u; 1 u corresponds to 931.5 MeV/$c^2$. Estimate the kinetic energy of the alpha particle.
- 8.4163 MeV
- 8.5698 MeV
- 8.7261 MeV
- 8.1066 MeV

### Method 1: Shortcut, Q value shared by momentum
1. Q value: $(224.0276 - 220.0158 - 4.0026)\times 931.5 = 0.0092\times 931.5 = 8.5698$ MeV.
2. The daughter and the alpha fly apart with equal and opposite momenta, so the kinetic energies are in inverse ratio to the masses: $K_\alpha = Q\,\dfrac{M_{\text{Th}}}{M_{\text{Th}} + M_\alpha} \approx 8.5698\times\dfrac{220}{224} = 8.417$ MeV.
3. The nearest option is 8.4163 MeV (the small difference is rounding of the masses). **Answer (a).**

### Method 2: Why the others fail
1. 8.5698 MeV (b) is the whole Q value; it forgets the recoil of the thorium.
2. 8.7261 MeV (c) is larger than Q, impossible. 8.1066 MeV (d) takes away far too much for recoil.

### Check it by computer
```python
u = 931.5
MU, MT, MA = 224.0276*u, 220.0158*u, 4.0026*u
Q = MU - MT - MA
K_nonrel = Q*MT/(MT + MA)
K_rel = (MU**2 + MA**2 - MT**2)/(2*MU) - MA      # exact two-body decay
print(round(Q, 4), round(K_nonrel, 4), round(K_rel, 4))  # 8.5698 8.4167 8.4165
```

### Sources
- [Alpha decay](https://en.wikipedia.org/wiki/Alpha_decay)
- [Q value (nuclear science)](https://en.wikipedia.org/wiki/Q_value_(nuclear_science))

## C14 | mcq | Experimental physics · combining uncertainties | a | part=C
Student A counts for 1 minute, five times, getting 25, 35, 30, 23 and 27 counts, and reports the mean count rate (counts per minute). Student B counts once for 5 minutes, gets 145 counts, and reports that rate. The clock used is good to 0.1 minute, and there is no other source of error. What can we conclude?
- A's reported rate has the larger uncertainty
- B's reported rate has the larger uncertainty
- The two uncertainties are identical
- Nothing can be said about which is larger

### Method 1: Shortcut, same counting error, very different timing error
1. Counting (Poisson) error depends on the total counts: A has 140, B has 145. Relative errors $1/\sqrt{140} = 8.5\%$ and $1/\sqrt{145} = 8.3\%$, almost the same.
2. Timing: an error of 0.1 min on a 1-minute interval is 10%, on a 5-minute interval only 2%. Even if A's five timing errors were independent and averaged down, they leave $10\%/\sqrt5 = 4.5\%$.
3. Adding in quadrature: A $= 28.0 \pm 2.7$ (or $\pm 3.7$ if the clock error is the same every time), B $= 29.0 \pm 2.5$ per minute. A's is larger. **Answer (a).**

### Method 2: Why the others fail
1. (b) would need B's timing to be worse, but a longer interval makes the same 0.1-minute error relatively smaller.
2. (c) ignores the timing error; (d) is wrong because the comparison above is clear whatever reasonable assumption is made about the clock.

### Check it by computer
```python
import numpy as np
A = np.array([25, 35, 30, 23, 27]); rA = A.mean()
statA = np.sqrt(A.sum())/5
print(rA, round(float(np.hypot(statA, rA*0.1/np.sqrt(5))), 2), round(float(np.hypot(statA, rA*0.1)), 2))  # 28.0 2.68 3.67
rB = 145/5
print(rB, round(float(np.hypot(np.sqrt(145)/5, rB*0.1/5)), 2))  # 29.0 2.48
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Propagation of uncertainty](https://en.wikipedia.org/wiki/Propagation_of_uncertainty)

## C15 | mcq | Molecular physics · rotational levels | a | part=C
O$_2$ is a linear molecule with bond length 1.2 Å; each oxygen atom has mass $2.7\times10^{-26}$ kg. A neutron hits an O$_2$ molecule and loses energy by exciting a rotational level. Ignoring any transfer of translational energy, what is the best estimate of the smallest energy the neutron must give up?
- $3.6\times10^{-4}$ eV
- $7.2\times10^{-4}$ eV
- $1.8\times10^{-4}$ eV
- $1.4\times10^{-3}$ eV

### Method 1: Shortcut, the first rotational step is $2B$
1. Moment of inertia: $I = \mu r^2$ with reduced mass $\mu = m/2 = 1.35\times10^{-26}$ kg, so $I = 1.35\times10^{-26}\times(1.2\times10^{-10})^2 = 1.94\times10^{-46}$ kg m².
2. Rotational levels $E_J = \dfrac{\hbar^2}{2I}J(J+1)$, with $B = \hbar^2/(2I) = 1.79\times10^{-4}$ eV.
3. The smallest step, $J = 0 \to 1$, is $2B = 3.6\times10^{-4}$ eV. **Answer (a).**

### Method 2: Why the others fail, and a caveat
1. $1.8\times10^{-4}$ eV (c) is $B$ itself, not a level spacing. $7.2\times10^{-4}$ eV (b) is $4B$, the $J = 1 \to 2$ step. (d) matches no low step.
2. Caveat for the curious: for real $^{16}$O$_2$, nuclear-spin statistics allow only odd rotational levels, so the true lowest step would be larger. The question intends the simple rigid rotor, where (a) is right.

### Check it by computer
```python
from scipy.constants import hbar, e
I = (2.7e-26/2)*(1.2e-10)**2
B = hbar**2/(2*I)/e
print(f"{B:.2e} {2*B:.2e}")  # 1.79e-04 3.57e-04
```

### Sources
- [Rigid rotor](https://en.wikipedia.org/wiki/Rigid_rotor)
- [Rotational spectroscopy](https://en.wikipedia.org/wiki/Rotational_spectroscopy)
