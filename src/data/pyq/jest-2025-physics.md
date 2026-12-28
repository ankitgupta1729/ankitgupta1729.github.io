---
id: jest-2025-physics
exam: jest
year: 2025
subject: Physics
title: JEST 2025, Physics
paper: https://www.physicsbyfiziks.com/wp-content/uploads/2025/08/JEST-Physics-2025_Question-Paper.pdf
source: unofficial
status: unverified
key: No official key could be checked: JEST's 2025 answer key is no longer on jest.org.in, so every answer here is our own worked solution, compared with two coaching-centre keys (Physics by fiziks and S. N. Bose Physics Learning Centre). We agree with both on 46 questions and with the fiziks key on B13 (a figure question we could not match in the other copy); A23, B3 and C9 carry notes where the keys differ.
marking: 50 questions, 100 marks, 3 hours. Section A, 25 multiple-choice questions, +1 or −1/3. Section B, 15 multiple-choice questions, +3 or −1. Section C, 10 numerical-answer questions, +3, no negative marks.
notes: JEST no longer posts the 2025 paper, so this follows a public copy made by the coaching centre Physics by fiziks; another public copy (S. N. Bose Physics Learning Centre) has the same questions in a different order. Questions are numbered A1 to A25, B1 to B15 and C1 to C10 as in that copy, and restated in our own words with their exact data; figures are described in words. Several of these questions reappear in JEST's own sample paper for JEST 2026.
---

## A1 | mcq | Special relativity · force and acceleration | d | m=1 neg=0.33 part=A
For a relativistic particle the momentum is $\vec p = \dfrac{m_0\vec v}{\sqrt{1 - v^2/c^2}}$, with $\vec v$ the velocity seen by an inertial observer. When does the acceleration point in the same direction as the applied force?
- always
- never
- only when the force is neither parallel nor perpendicular to the velocity
- only when the force is parallel or perpendicular to the velocity

### Method 1: Shortcut, split the force along and across $\vec v$
1. Write $\vec F = d\vec p/dt = \gamma m_0 \vec a + m_0 \vec v\, \dfrac{d\gamma}{dt}$, with $\gamma = 1/\sqrt{1 - v^2/c^2}$.
2. Working it out gives $\vec F_\parallel = \gamma^3 m_0 \vec a_\parallel$ and $\vec F_\perp = \gamma m_0 \vec a_\perp$: the "mass" is $\gamma^3 m_0$ along the velocity and $\gamma m_0$ across it.
3. If $\vec F$ is purely along $\vec v$ or purely across it, $\vec a$ is just $\vec F$ divided by one number, so they are parallel. For any other direction the two parts are divided by different numbers and $\vec a$ tilts towards the perpendicular. **Answer (d).**

### Method 2: Why the other options fail
1. "Always" ignores the two different effective masses; "never" fails for a force along the velocity (straight-line push) or across it (circular motion).
2. Option (c) is exactly backwards: the general direction is the one where they differ.

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Relativistic mechanics: force](https://en.wikipedia.org/wiki/Relativistic_mechanics#Force)

## A2 | mcq | Fluids · Archimedes' principle | a | m=1 neg=0.33 part=A
A boat floats in a pond of still water with a heavy stone on board. The stone is lowered gently into the water and sinks to the bottom. What happens to the water level of the pond?
- it goes down
- it goes up
- it goes up or down depending on the size of the stone
- it stays the same

### Method 1: Shortcut, compare the water displaced
1. On the boat, the stone makes the boat displace water of the stone's weight: volume $V\rho_s/\rho_w$, where $V$ is the stone's volume.
2. On the bottom, the stone displaces only its own volume $V$.
3. A heavy stone has $\rho_s > \rho_w$, so $V\rho_s/\rho_w > V$: less water is displaced afterwards and the level falls. **Answer (a).**

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Archimedes' principle](https://en.wikipedia.org/wiki/Archimedes%27_principle)

## A3 | mcq | Quantum mechanics · unitary evolution | b | m=1 neg=0.33 part=A
A quantum system is evolved in turn by Hermitian Hamiltonians $H_0, H_1, \dots, H_n$. Step $j$ gives $U_j = e^{-iH_j}$, and the whole evolution is $O = U_n U_{n-1}\cdots U_1 U_0$, written as $O = e^{-iH}$. What kind of operator is $H$?
- undefined
- a Hermitian operator
- a unitary operator
- none of the others

### Method 1: Shortcut, a product of unitaries is unitary
1. Each $U_j = e^{-iH_j}$ with $H_j$ Hermitian is unitary.
2. A product of unitary operators is unitary, so $O$ is unitary.
3. Every unitary operator can be written $e^{-iH}$ with $H$ Hermitian (diagonalise $O$: its eigenvalues are $e^{-i\theta_k}$ with real $\theta_k$, and take $H$ with eigenvalues $\theta_k$). **Answer (b).**

### Method 2: Why not the others
1. $H$ is a well-defined Hermitian operator (it is not unique, since each $\theta_k$ can shift by $2\pi$, but it exists), so "undefined" is wrong.
2. "Unitary" describes $O$, not $H$. In general $H \ne \sum_j H_j$ when the $H_j$ do not commute, but it stays Hermitian.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Unitary operator](https://en.wikipedia.org/wiki/Unitary_operator)

## A4 | mcq | Gravitation · slowly changing orbits | d | m=1 neg=0.33 part=A
Suppose the Sun's mass is reduced very slowly to half its value, say over a billion years. What happens to the Earth's orbit?
- the Earth flies away
- the orbit stays closed but is no longer an ellipse
- it stays an ellipse with the same mean radius
- it stays an ellipse, but the mean radius changes

### Method 1: Shortcut, slow change keeps angular momentum
1. The force stays central, so the Earth's angular momentum $L$ is exactly conserved.
2. At every moment the force is still an inverse-square law, so the orbit is always a Kepler ellipse.
3. For a circular orbit $L = m\sqrt{GMr}$; with $L$ fixed, $r \propto 1/M$, so halving $M$ doubles the radius. (For an ellipse the eccentricity is an adiabatic invariant and stays the same while the size doubles.) **Answer (d).**

### Method 2: Why the Earth does not fly away
1. Escape needs the kinetic energy to exceed the binding energy suddenly; that happens only if half the mass vanishes at once (then a circular orbit just becomes parabolic).
2. A change over a billion years is a billion orbits, so the orbit adjusts gradually and stays bound.

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Adiabatic invariant](https://en.wikipedia.org/wiki/Adiabatic_invariant)

## A5 | mcq | Solid state · Debye $T^3$ law | c | m=1 neg=0.33 part=A
The lattice part of the heat capacity $C_V$ of a crystal is $0.5\ \text{mJ mol}^{-1}\text{K}^{-1}$ at $2\ \text{K}$. What is it at $4\ \text{K}$?
- $2\ \text{mJ mol}^{-1}\text{K}^{-1}$
- $1\ \text{mJ mol}^{-1}\text{K}^{-1}$
- $4\ \text{mJ mol}^{-1}\text{K}^{-1}$
- $8\ \text{mJ mol}^{-1}\text{K}^{-1}$

### Method 1: Shortcut, Debye $T^3$
1. At temperatures far below the Debye temperature the lattice heat capacity goes as $T^3$.
2. Doubling $T$ multiplies $C_V$ by $2^3 = 8$: $0.5 \times 8 = 4\ \text{mJ mol}^{-1}\text{K}^{-1}$. **Answer (c).**
3. Option (b) is the linear (electronic) law and (a) a $T^2$ law; neither describes lattice vibrations at low $T$.

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Debye model](https://en.wikipedia.org/wiki/Debye_model)

## A6 | mcq | Mechanics · conservative forces | b | m=1 neg=0.33 part=A
A particle moves in the force field $\vec F = k\vec r$ ($k > 0$) from $A(-1, 0, 0)$ to $B(1, 0, 0)$, once along a clockwise semicircle and once along an anticlockwise semicircle in the $xy$-plane. What is the difference between the two amounts of work done?
- $2\pi k$
- $0$
- $\pi k$
- $\tfrac12 \pi k$

### Method 1: Shortcut, the force is conservative
1. $\vec F = k\vec r = -\nabla U$ with $U = -\tfrac12 k r^2$, so the work depends only on the end points.
2. Both paths go from $A$ to $B$, so the works are equal and the difference is $0$. (Each is in fact $0$, since $|\vec r| = 1$ at both ends.) **Answer (b).**

### Method 2: Check the curl
1. $\nabla \times (k\vec r) = 0$, so the closed loop (one semicircle out, the other back) encloses no "circulation".
2. The options with $\pi$ come from treating it like a magnetic-type field that curls round the origin.

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Conservative force](https://en.wikipedia.org/wiki/Conservative_force)

## A7 | mcq | Electromagnetism · plane waves | c | m=1 neg=0.33 part=A
For a plane electromagnetic wave with wave vector $\vec k$ in a homogeneous, isotropic medium, which relation holds?
- $\vec E \times \vec B = \vec 0$
- none of the others
- $\vec E \cdot \vec B = 0$
- $\vec k \cdot (\vec E \times \vec B) = 0$

### Method 1: Shortcut, the three vectors form a right-handed set
1. Maxwell's equations give $\vec k \cdot \vec E = 0$ and $\vec B = \dfrac{1}{\omega}\vec k \times \vec E$.
2. So $\vec B$ is perpendicular to $\vec E$: $\vec E \cdot \vec B = 0$. **Answer (c).**
3. $\vec E \times \vec B$ points along $\vec k$ (the energy flow), so it is not zero and $\vec k \cdot (\vec E \times \vec B) > 0$; options (a) and (d) fail.

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Electromagnetic radiation: properties](https://en.wikipedia.org/wiki/Electromagnetic_radiation)

## A8 | mcq | Quantum mechanics · expectation values | b | m=1 neg=0.33 part=A
A system is spanned by the eigenstates $|a_1\rangle$ and $|a_2\rangle$ of a Hermitian operator $A$, with distinct eigenvalues $a_1$ and $a_2$. What is the expectation value of $(A - a_1)(A - a_2)$ in the state $\dfrac{|a_1\rangle + |a_2\rangle}{\sqrt 2}$?
- $1$
- $0$
- $(a_2 - a_1)(a_1 - a_2)$
- $\dfrac{(a_2 - a_1)(a_1 - a_2)}{2}$

### Method 1: Shortcut, the operator kills both basis states
1. $(A - a_1)(A - a_2)|a_2\rangle = 0$ and, since the factors commute, $(A - a_1)(A - a_2)|a_1\rangle = 0$.
2. The operator is the zero operator on this two-dimensional space, so every expectation value is $0$. **Answer (b).**
3. Options (c) and (d) come from wrongly letting $A$ act as $a_1$ on one factor and $a_2$ on the other.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Cayley–Hamilton theorem](https://en.wikipedia.org/wiki/Cayley%E2%80%93Hamilton_theorem)

## A9 | mcq | Quantum mechanics · successive spin measurements | c | m=1 neg=0.33 part=A
Three observers measure the spin of a proton in turn: along $z$, then $x$, then $z$ again. The first finds $+\tfrac12$. With no other influence, what is the probability that the third finds $-\tfrac12$?
- $0$
- $1$
- $0.5$
- none of the others

### Method 1: Shortcut, the $x$ measurement wipes the memory
1. After the $x$ measurement the spin is in $|{+x}\rangle$ or $|{-x}\rangle$, whatever the first result was.
2. Each of these is an equal mix of $|{+z}\rangle$ and $|{-z}\rangle$: $|\langle -z|\pm x\rangle|^2 = \tfrac12$.
3. So the third measurement gives $-\tfrac12$ with probability $\tfrac12$. **Answer (c).**
4. Option (a) would be right only without the middle measurement.

### Sources
- [Lesson: Angular momentum and spin](/lessons/angular-momentum-and-spin)
- [Stern–Gerlach experiment: sequential experiments](https://en.wikipedia.org/wiki/Stern%E2%80%93Gerlach_experiment)

## A10 | mcq | Thermodynamics · adiabatic process | a | m=1 neg=0.33 part=A
One mole of an ideal gas with constant $C_V$ expands reversibly and adiabatically, with $\gamma = C_P/C_V$. Which relation holds?
- $P^{1-\gamma}T^{\gamma} = \text{constant}$
- $V^{\gamma}T = \text{constant}$
- $P^{\gamma-1}T^{\gamma} = \text{constant}$
- $VT^{\gamma} = \text{constant}$

### Method 1: Shortcut, start from $PV^\gamma$
1. Adiabatic: $PV^\gamma = \text{const}$, and $V = RT/P$.
2. Then $P (T/P)^\gamma = P^{1-\gamma}T^\gamma = \text{const}$. **Answer (a).**
3. The volume form is $TV^{\gamma-1} = \text{const}$, which rules out (b) and (d); (c) has the sign of the exponent flipped.

### Check it by computer
```python
import sympy as sp
P, V, g, R = sp.symbols('P V gamma R', positive=True)
T = P*V/R
# along PV^g = c, write P = c V^-g and test d/dV of P^(1-g) T^g
c = sp.symbols('c', positive=True)
expr = (P**(1-g)*T**g).subs(P, c*V**(-g))
print(sp.simplify(sp.diff(expr, V)))  # 0
```

### Sources
- [Lesson: Thermodynamics laws](/lessons/thermodynamics-laws)
- [Adiabatic process](https://en.wikipedia.org/wiki/Adiabatic_process)

## A11 | mcq | Electrostatics · equilibrium of charged balls | b | m=1 neg=0.33 part=A
Two identical balls, each of mass $m$ and charge $q$: one sits held on a frictionless insulating horizontal surface, and the other is placed directly above it at height $h$, where Coulomb repulsion balances its weight. The upper ball is moved sideways to the right by $d \ll h$, and then both balls are released. How do they start to move?
- the ball on the surface moves right and the upper ball moves up
- the ball on the surface moves left and the upper ball moves down
- both balls oscillate about their original positions
- both balls stay where they are

### Method 1: Shortcut, the repulsion weakens and tilts
1. After the shift the separation is $\sqrt{h^2 + d^2} > h$, so the repulsion is weaker, and its vertical part is weaker still (multiplied by $h/\sqrt{h^2+d^2}$). Gravity wins: the upper ball starts down.
2. The repulsion now has a horizontal part along the line joining the balls: it pushes the upper ball to the right and the lower ball to the left. The lower ball is free to slide on the frictionless surface. **Answer (b).**
3. Option (c) would need the vertical equilibrium to be stable against a sideways shift; here it is not, and nothing pulls the balls back horizontally.

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [Coulomb's law](https://en.wikipedia.org/wiki/Coulomb%27s_law)

## A12 | mcq | Optics · thin lens magnification | a | m=1 neg=0.33 part=A
A wire $0.01\ \text{mm}$ long stands perpendicular to the axis of a thin convex lens, $30\ \text{cm}$ from its centre. The focal length is $20\ \text{cm}$. How long is the image?
- $0.02\ \text{mm}$
- $0.01\ \text{mm}$
- $1\ \text{mm}$
- $0.03\ \text{mm}$

### Method 1: Shortcut, lens formula then magnification
1. $\dfrac1v = \dfrac1f - \dfrac1u = \dfrac1{20} - \dfrac1{30} = \dfrac1{60}$, so $v = 60\ \text{cm}$.
2. Magnification $|m| = v/u = 60/30 = 2$, so the image is $0.02\ \text{mm}$ long (inverted). **Answer (a).**

### Sources
- [Lesson: Optics, rays and waves](/lessons/optics-ray-and-wave)
- [Magnification](https://en.wikipedia.org/wiki/Magnification)

## A13 | mcq | Electrostatics · dipole moment | b | m=1 neg=0.33 part=A
The electric dipole moment of a charge distribution does not depend on where the origin is chosen only when
- the distribution is discrete
- the total charge is zero
- no magnetic field is present
- the distribution does not change with time

### Method 1: Shortcut, shift the origin
1. $\vec p = \int \vec r\,\rho\, dV$. Move the origin by $\vec a$: $\vec r \to \vec r - \vec a$.
2. Then $\vec p \to \vec p - \vec a\,Q$, with $Q$ the total charge. It is unchanged for every $\vec a$ only if $Q = 0$. **Answer (b).**
3. Discreteness, magnetic fields and time dependence do not enter this formula.

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Electric dipole moment](https://en.wikipedia.org/wiki/Electric_dipole_moment)

## A14 | mcq | Quantum mechanics · real potentials | a | m=1 neg=0.33 part=A
In the time-independent Schrödinger equation the potential is real, and $\psi(x)$ is a solution. Which statement is true?
- $\psi^*$ is a solution of the same equation
- $\psi^*$ is never a solution of the same equation
- $\psi^*$ is a solution only if the potential is symmetric about $x = 0$
- $\psi^*$ is a solution only if the potential vanishes at infinity

### Method 1: Shortcut, take the complex conjugate of the equation
1. $-\dfrac{\hbar^2}{2m}\psi'' + V\psi = E\psi$, with $V$ and $E$ real.
2. Conjugating every term changes nothing except $\psi \to \psi^*$, so $\psi^*$ solves the same equation with the same $E$. **Answer (a).**
3. No symmetry of $V$ or behaviour at infinity is needed; that is why bound states can always be chosen real.

### Sources
- [Lesson: Particle in a box](/lessons/particle-in-a-box)
- [Schrödinger equation](https://en.wikipedia.org/wiki/Schr%C3%B6dinger_equation)

## A15 | mcq | Statistical physics · partition function of bosons | b | m=1 neg=0.33 part=A
Two indistinguishable bosons at temperature $T$ can occupy two single-particle levels $\epsilon_1$ and $\epsilon_2$. With $\beta = 1/k_BT$, what is the partition function?
- $\left(e^{-\beta\epsilon_1} + e^{-\beta\epsilon_2}\right)^2$
- $e^{-2\beta\epsilon_1} + e^{-2\beta\epsilon_2} + e^{-\beta(\epsilon_1+\epsilon_2)}$
- $e^{-2\beta\epsilon_1} + e^{-2\beta\epsilon_2} + e^{-2\beta(\epsilon_1+\epsilon_2)}$
- $\dfrac{1}{2!}\left(e^{-\beta\epsilon_1} + e^{-\beta\epsilon_2}\right)^2$

### Method 1: Shortcut, list the states
1. For bosons a state is fixed by the occupation numbers: both in level 1, both in level 2, or one in each. That is three states.
2. Their energies are $2\epsilon_1$, $2\epsilon_2$ and $\epsilon_1 + \epsilon_2$, so $Z = e^{-2\beta\epsilon_1} + e^{-2\beta\epsilon_2} + e^{-\beta(\epsilon_1+\epsilon_2)}$. **Answer (b).**
3. Option (a) treats the particles as distinguishable (four states); (d) is the classical $1/N!$ fix, which wrongly halves the doubly occupied states; (c) has the wrong energy for the mixed state.

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Bose–Einstein statistics](https://en.wikipedia.org/wiki/Bose%E2%80%93Einstein_statistics)

## A16 | mcq | Group theory · non-abelian groups | a | m=1 neg=0.33 part=A
In the usual notation, $Z_n$ is the group of rotations by multiples of $2\pi/n$ about an axis, $S_n$ the permutation group of $\{1, 2, \dots, n\}$, and $D_n$ the symmetry group (rotations and reflections) of a regular $n$-gon. Which of these is the smallest non-abelian group?
- $S_3$
- $Z_3$
- $S_4$
- $D_4$

### Method 1: Shortcut, the smallest non-abelian group has order 6
1. Every group of order 1 to 5 is abelian (orders 2, 3, 5 are prime and cyclic; order 4 groups are $Z_4$ or $Z_2 \times Z_2$).
2. $S_3$ has order 6 and is non-abelian: swapping 1,2 then 2,3 differs from the other order. **Answer (a).**
3. $Z_3$ is abelian; $D_4$ (order 8) and $S_4$ (order 24) are non-abelian but larger. ($D_3$ is the same group as $S_3$.)

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Symmetric group S3](https://en.wikipedia.org/wiki/Dihedral_group_of_order_6)

## A17 | mcq | Mathematical methods · eigenfunctions of operators | d | m=1 neg=0.33 part=A
For the operator $D = \dfrac{d^2}{dx^2} + P\dfrac{d}{dx} + Q$, with constants $P$ and $Q$, what is the eigenvalue belonging to the eigenfunction $y = e^x$?
- $P + Q$
- $1 + Q$
- $P + Q - 1$
- $1 + P + Q$

### Method 1: Shortcut, every derivative of $e^x$ is $e^x$
1. $D e^x = e^x + P e^x + Q e^x = (1 + P + Q)e^x$. **Answer (d).**
2. The other options each drop or change one of the three terms.

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Eigenfunction](https://en.wikipedia.org/wiki/Eigenfunction)

## A18 | mcq | Optics · Fraunhofer diffraction | d | m=1 neg=0.33 part=A
What does the Fraunhofer diffraction pattern of an elliptical aperture look like?
- circular
- elliptical, with its major axis parallel to that of the aperture
- hyperbolic
- elliptical, with its major axis perpendicular to that of the aperture

### Method 1: Shortcut, narrow openings spread light more
1. The far-field pattern is the Fourier transform of the aperture, and the spread in any direction goes as $\lambda/(\text{width in that direction})$.
2. Stretch a circle into an ellipse along $x$: the pattern shrinks along $x$ and is wider along $y$. So the pattern is an ellipse turned through $90°$. **Answer (d).**
3. A circular pattern would need a circular aperture; a hyperbola is not a closed bright region at all.

### Sources
- [Lesson: Optics, rays and waves](/lessons/optics-ray-and-wave)
- [Fraunhofer diffraction](https://en.wikipedia.org/wiki/Fraunhofer_diffraction)

## A19 | mcq | Modern physics · photon interactions | c | m=1 neg=0.33 part=A
Match each process with a statement. Processes: A1 photoelectric effect, A2 Compton scattering, A3 pair production, A4 bremsstrahlung. Statements: B1 involves loosely bound or free electrons; B2 is the inverse photoelectric effect; B3 needs at least $1.02\ \text{MeV}$ from the incoming radiation; B4 involves bound electrons and depends on the details of the material.
- A1-B3, A2-B4, A3-B2, A4-B1
- A1-B3, A2-B2, A3-B1, A4-B4
- A1-B4, A2-B1, A3-B3, A4-B2
- A1-B4, A2-B3, A3-B2, A4-B1

### Method 1: Shortcut, start from the sure pair
1. Pair production makes an electron and a positron, so it needs $2m_ec^2 = 1.022\ \text{MeV}$: A3-B3. Only option (c) has it.
2. Check the rest: the photoelectric effect frees a bound electron (work function depends on the material): A1-B4. Compton scattering is off nearly free electrons: A2-B1. Bremsstrahlung turns an electron's kinetic energy into a photon, the reverse of photoemission: A4-B2. **Answer (c).**

### Sources
- [Lesson: Optics, rays and waves](/lessons/optics-ray-and-wave)
- [Pair production](https://en.wikipedia.org/wiki/Pair_production)

## A20 | mcq | Classical mechanics · constants of motion | d | m=1 neg=0.33 part=A
A two-dimensional system has the Lagrangian $L = \tfrac12 m(\dot x^2 + \dot y^2) - k(x^2 + y^2)^{-1.5}$. Which quantities are conserved?
- energy only
- none of the others
- angular momentum only
- energy and angular momentum

### Method 1: Shortcut, look for symmetries
1. $L$ has no explicit time dependence, so the energy is conserved.
2. The potential depends only on $r = \sqrt{x^2 + y^2}$, so $L$ is unchanged by rotations about the origin, and the angular momentum $m(x\dot y - y\dot x)$ is conserved. **Answer (d).**

### Sources
- [Lesson: Lagrangian and Hamiltonian mechanics](/lessons/lagrangian-hamiltonian-mechanics)
- [Noether's theorem](https://en.wikipedia.org/wiki/Noether%27s_theorem)

## A21 | mcq | Thermodynamics · state functions | b | m=1 neg=0.33 part=A
Which of these is not a function of state for an ideal gas?
- entropy
- none of the others
- temperature
- pressure

### Method 1: Shortcut, all three are state variables
1. Pressure and temperature are read off the present state; entropy is defined by $dS = dQ_{\text{rev}}/T$ and is a state function too.
2. Heat and work are the path-dependent quantities, and neither is listed. **Answer (b).**

### Sources
- [Lesson: Thermodynamics laws](/lessons/thermodynamics-laws)
- [State function](https://en.wikipedia.org/wiki/State_function)

## A22 | mcq | Measurements · vernier calipers | c | m=1 neg=0.33 part=A
A slide caliper has a smallest main-scale division of $0.4\ \text{mm}$, and 40 vernier divisions match 38 main-scale divisions. What is its vernier constant?
- $0.05\ \text{mm}$
- $0.01\ \text{mm}$
- $0.02\ \text{mm}$
- $0.1\ \text{mm}$

### Method 1: Shortcut, one MSD minus one VSD
1. One vernier division $= \dfrac{38}{40} \times 0.4 = 0.38\ \text{mm}$.
2. Vernier constant $= 0.40 - 0.38 = 0.02\ \text{mm}$. **Answer (c).**
3. The tempting $0.01\ \text{mm}$ comes from $0.4/40$, which is right only when $n$ vernier divisions match $n - 1$ main divisions; here they match $n - 2$.

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Vernier scale](https://en.wikipedia.org/wiki/Vernier_scale)

## A23 | mcq | Electronics · RC charging | d | m=1 neg=0.33 part=A note="One coaching key gives 'none of the others'; we keep (d), the ideal-circuit answer."
A capacitor $C$ is charging through a resistor $R$ from an ideal DC source of voltage $V_S$. At some instant the resistor is replaced by a wire of zero resistance. Which statement is true?
- none of the others is true
- the voltage across the capacitor rises slowly
- the voltage across the capacitor drops at once to zero
- the capacitor at once reaches the source voltage $V_S$

### Method 1: Shortcut, the time constant becomes zero
1. Charging follows $V_C = V_S(1 - e^{-t/RC})$, with time constant $RC$.
2. With $R = 0$ the loop has only the ideal source and the capacitor, so Kirchhoff's voltage law forces $V_C = V_S$ at once. **Answer (d).**
3. "Rises slowly" needs a resistance; "drops to zero" would need the capacitor to be shorted, not the resistor.

### Method 2: A note on the "none of the others" reading
1. With zero resistance the current is an infinite spike, which no real circuit can carry: in practice wire resistance and inductance set the speed.
2. One coaching key chose "none of the others" for this reason. In the ideal model the question describes, (d) is the consistent answer, and the Physics by fiziks key agrees. JEST's own key could not be checked.

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [RC circuit](https://en.wikipedia.org/wiki/RC_circuit)

## A24 | mcq | Linear algebra · Hermitian matrices | c | m=1 neg=0.33 part=A
How many independent real numbers are needed to specify an arbitrary $3 \times 3$ Hermitian matrix?
- $3$
- $8$
- $9$
- $6$

### Method 1: Shortcut, diagonal real, the rest in pairs
1. The 3 diagonal entries must be real: 3 numbers.
2. The 3 entries above the diagonal are free complex numbers (6 real numbers); those below are their conjugates.
3. Total $3 + 6 = 9 = n^2$. **Answer (c).**
4. 8 is the count for traceless Hermitian matrices (the generators of SU(3)); 6 is for real symmetric matrices.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Hermitian matrix](https://en.wikipedia.org/wiki/Hermitian_matrix)

## A25 | mcq | Linear algebra · matrix powers | a | m=1 neg=0.33 part=A
The matrix $A = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$ has eigenvalues $\lambda_1 = \dfrac{1+\sqrt5}{2}$ and $\lambda_2 = \dfrac{1-\sqrt5}{2}$. For every natural number $n$, which formula is right?
- $A^n = \dfrac{1}{\sqrt5}\begin{pmatrix} \lambda_1^{n-1} - \lambda_2^{n-1} & \lambda_1^n - \lambda_2^n \\ \lambda_1^n - \lambda_2^n & \lambda_1^{n+1} - \lambda_2^{n+1} \end{pmatrix}$
- $A^n = \dfrac{1}{\sqrt5}\begin{pmatrix} \lambda_1^{n-1} - \lambda_2^{n-1} & \lambda_1^n + \lambda_2^n \\ \lambda_1^n + \lambda_2^n & \lambda_1^{n+1} - \lambda_2^{n+1} \end{pmatrix}$
- $A^n = \dfrac{1}{\sqrt5}\begin{pmatrix} \lambda_1^{n-1} + \lambda_2^{n-1} & \lambda_1^n + \lambda_2^n \\ \lambda_1^n + \lambda_2^n & \lambda_1^{n+1} + \lambda_2^{n+1} \end{pmatrix}$
- $A^n = \dfrac{1}{\sqrt5}\begin{pmatrix} \lambda_1^{n-1} + \lambda_2^{n-1} & \lambda_1^n - \lambda_2^n \\ \lambda_1^n - \lambda_2^n & \lambda_1^{n+1} + \lambda_2^{n+1} \end{pmatrix}$

### Method 1: Shortcut, test $n = 1$
1. $A^1$ has a $0$ in the top-left corner. With $n = 1$ the top-left entry is $\lambda_1^0 \pm \lambda_2^0$, which is $0$ only with the minus sign: options (c) and (d) fail.
2. The off-diagonal entry must be $1$: $(\lambda_1 - \lambda_2)/\sqrt5 = \sqrt5/\sqrt5 = 1$, while $(\lambda_1 + \lambda_2)/\sqrt5 = 1/\sqrt5$. So (b) fails. **Answer (a).**

### Method 2: Fibonacci numbers
1. By induction $A^n = \begin{pmatrix} F_{n-1} & F_n \\ F_n & F_{n+1} \end{pmatrix}$ with $F_0 = 0$, $F_1 = 1$.
2. Binet's formula $F_n = (\lambda_1^n - \lambda_2^n)/\sqrt5$ turns every entry into option (a).

### Check it by computer
```python
import numpy as np
A = np.array([[0, 1], [1, 1]]); l1, l2 = (1 + 5**0.5)/2, (1 - 5**0.5)/2
for n in range(1, 8):
    B = np.array([[l1**(n-1) - l2**(n-1), l1**n - l2**n], [l1**n - l2**n, l1**(n+1) - l2**(n+1)]])/5**0.5
    assert np.allclose(np.linalg.matrix_power(A, n), B)
print("option (a) holds for n = 1..7")
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Fibonacci sequence: matrix form](https://en.wikipedia.org/wiki/Fibonacci_sequence#Matrix_form)

## B1 | mcq | Magnetostatics · magnetic dipole field | a | m=3 neg=1 part=B
A circular loop of radius $a$ lies in the $xy$-plane, centred at the origin, and carries a current $I$ that runs anticlockwise when seen from the positive $z$ axis looking down. What is the magnetic field at a point of the $xy$-plane at distance $r \gg a$?
- $\dfrac{\mu_0 I}{4}\dfrac{a^2}{r^3}$ in the negative $z$ direction
- $\dfrac{\mu_0 I}{4}\dfrac{a^2}{r^3}\,\hat r$
- $0$
- $\dfrac{\mu_0 I}{4\pi}\dfrac{a^2}{r^3}$ in the positive $z$ direction

### Method 1: Shortcut, a small loop is a dipole
1. Far away the loop acts as a magnetic dipole $\vec m = I\pi a^2\,\hat z$ (right-hand rule for an anticlockwise current seen from above).
2. In the equatorial plane a dipole field is $\vec B = -\dfrac{\mu_0}{4\pi}\dfrac{\vec m}{r^3}$, pointing opposite to $\vec m$.
3. $|\vec B| = \dfrac{\mu_0}{4\pi}\dfrac{I\pi a^2}{r^3} = \dfrac{\mu_0 I a^2}{4 r^3}$, along $-\hat z$. **Answer (a).**

### Method 2: Why the others fail
1. A radial field (b) would need magnetic monopoles; the dipole field in its equatorial plane is purely along the axis.
2. Option (d) has both the wrong direction (field lines return outside the loop pointing down) and an extra $\pi$ in the denominator.

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Magnetic dipole: external field](https://en.wikipedia.org/wiki/Magnetic_dipole)

## B2 | mcq | Vector calculus · divergence | d | m=3 neg=1 part=B
Find $\nabla \cdot (r^4\,\vec r)$, where $\vec r$ is the position vector in three dimensions.
- $4r^4$
- $0$
- $5r^4$
- $7r^4$

### Method 1: Shortcut, the formula for $\nabla\cdot(r^n\vec r)$
1. $\nabla \cdot (f\vec r) = 3f + \vec r \cdot \nabla f$, and for $f = r^n$, $\vec r \cdot \nabla r^n = n r^n$.
2. So $\nabla \cdot (r^n \vec r) = (n + 3) r^n$; with $n = 4$ this is $7r^4$. **Answer (d).**

### Method 2: Spherical coordinates
1. $r^4\vec r = r^5\,\hat r$, and $\nabla \cdot (F_r \hat r) = \dfrac{1}{r^2}\dfrac{d}{dr}(r^2 F_r)$.
2. $\dfrac{1}{r^2}\dfrac{d}{dr} r^7 = 7r^4$.

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Divergence](https://en.wikipedia.org/wiki/Divergence)

## B3 | mcq | Statistical physics · Fermi gas model of the nucleus | a | m=3 neg=1 part=B note="Keys differ: S. N. Bose's key agrees with (a); the fiziks key prints (b), which the physics does not support."
A nucleus is treated as a three-dimensional Fermi gas whose volume is proportional to the number of fermions in it. If the number of fermions goes from $N$ to $2N$, the total energy of the system will
- double
- halve
- stay the same
- become 4 times as large

### Method 1: Shortcut, constant density means constant $E_F$
1. The Fermi energy depends only on the density: $E_F = \dfrac{\hbar^2}{2m}\left(3\pi^2 \dfrac{N}{V}\right)^{2/3}$.
2. With $V \propto N$ the density is fixed, so $E_F$ does not change.
3. The total ground-state energy is $E = \tfrac35 N E_F$, so it is proportional to $N$ and doubles. **Answer (a).**

### Method 2: About the published keys
1. The two coaching-centre keys disagree here: one prints (a), the other (b). Halving would need $E_F$ to drop by a factor 4, which happens only if the density falls, and it does not.
2. JEST's own key could not be checked, so we keep the answer the physics gives.

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Fermi gas: nuclear model](https://en.wikipedia.org/wiki/Fermi_gas)

## B4 | mcq | Statistical physics · two-dimensional Fermi gas | c | m=3 neg=1 part=B
A two-dimensional Fermi gas is at $0\ \text{K}$ with Fermi energy $\epsilon_F$. What is the average energy per particle?
- $\dfrac{3\epsilon_F}{5}$
- $\dfrac{\epsilon_F}{4}$
- $\dfrac{\epsilon_F}{2}$
- $\dfrac{\epsilon_F}{3}$

### Method 1: Shortcut, constant density of states in 2D
1. In two dimensions the density of states $g(\epsilon)$ is a constant.
2. All levels up to $\epsilon_F$ are filled evenly, so the mean energy is the midpoint: $\langle\epsilon\rangle = \dfrac{\int_0^{\epsilon_F} \epsilon\, d\epsilon}{\int_0^{\epsilon_F} d\epsilon} = \dfrac{\epsilon_F}{2}$. **Answer (c).**
3. $3\epsilon_F/5$ is the three-dimensional result, where $g \propto \sqrt\epsilon$.

### Check it by computer
```python
import sympy as sp
e, eF = sp.symbols('epsilon epsilon_F', positive=True)
for d, g in [(1, e**sp.Rational(-1, 2)), (2, 1), (3, sp.sqrt(e))]:
    print(d, "D:", sp.simplify(sp.integrate(e*g, (e, 0, eF))/sp.integrate(g, (e, 0, eF))))
```

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Fermi gas](https://en.wikipedia.org/wiki/Fermi_gas)

## B5 | mcq | Quantum mechanics · particle in a box | a | m=3 neg=1 part=B
For a particle in a one-dimensional box of width $L$, what is the momentum uncertainty $\Delta p$ in the $n$-th energy eigenstate, for large $n$?
- $\dfrac{n\pi\hbar}{L}$
- $\dfrac{\hbar}{n\pi L}$
- $\dfrac{2n\hbar}{L}$
- $\dfrac{2n\pi\hbar}{L}$

### Method 1: Shortcut, use the energy
1. $\langle p \rangle = 0$ (the state is real and standing), so $(\Delta p)^2 = \langle p^2 \rangle = 2mE_n$.
2. $E_n = \dfrac{n^2\pi^2\hbar^2}{2mL^2}$ gives $\Delta p = \dfrac{n\pi\hbar}{L}$, in fact for every $n$. **Answer (a).**
3. Option (b) has the dependence on $n$ and $L$ upside down; (d) doubles it, as if counting the momenta $+p$ and $-p$ as a spread of $2p$.

### Sources
- [Lesson: Particle in a box](/lessons/particle-in-a-box)
- [Particle in a box](https://en.wikipedia.org/wiki/Particle_in_a_box)

## B6 | mcq | Group theory · elements of order 2 | c | m=3 neg=1 part=B
In $S_4$, the group of permutations of $\{1, 2, 3, 4\}$, how many elements other than the identity are their own inverse (have order 2)?
- $8$
- $12$
- $9$
- $6$

### Method 1: Shortcut, count by cycle type
1. A permutation has order 2 when it is made only of 2-cycles (and fixed points).
2. Single transpositions $(ab)$: $\binom42 = 6$. Double transpositions $(ab)(cd)$: $3$.
3. Total $6 + 3 = 9$. **Answer (c).**
4. Option (d) forgets the double transpositions; (a) is the number of 3-cycles.

### Check it by computer
```python
from itertools import permutations
print(sum(1 for p in permutations(range(4)) if p != (0, 1, 2, 3) and all(p[p[i]] == i for i in range(4))))  # 9
```

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Involution (mathematics)](https://en.wikipedia.org/wiki/Involution_(mathematics))

## B7 | mcq | Mechanics · moment of inertia | c | m=3 neg=1 part=B
A disc of radius $R$ and mass $M$ lies in the $xy$-plane with surface density $\sigma(r) = \sigma_0 e^{-r^2/a^2}$, $r$ being the distance from the centre. Taking $R \gg a$, what is its moment of inertia about the $z$ axis through the centre?
- $\tfrac12 Ma^2$
- $6Ma^2$
- $Ma^2$
- $\tfrac13 Ma^2$

### Method 1: Shortcut, Gaussian integrals to infinity
1. With $R \gg a$ the integrals can run to infinity. Mass: $M = \int_0^\infty \sigma_0 e^{-r^2/a^2}\, 2\pi r\, dr = \pi\sigma_0 a^2$.
2. Moment of inertia: $I = \int_0^\infty \sigma_0 e^{-r^2/a^2}\, 2\pi r^3\, dr = \pi\sigma_0 a^4$.
3. $I/M = a^2$, so $I = Ma^2$. **Answer (c).**
4. $\tfrac12 Ma^2$ is the uniform disc of radius $a$; the Gaussian has more mass far out.

### Check it by computer
```python
import sympy as sp
r, a, s0 = sp.symbols('r a sigma_0', positive=True)
M = sp.integrate(s0*sp.exp(-r**2/a**2)*2*sp.pi*r, (r, 0, sp.oo))
I = sp.integrate(s0*sp.exp(-r**2/a**2)*2*sp.pi*r**3, (r, 0, sp.oo))
print(sp.simplify(I/(M*a**2)))  # 1
```

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Moment of inertia](https://en.wikipedia.org/wiki/Moment_of_inertia)

## B8 | mcq | Optics · refraction and critical angle | d | m=3 neg=1 part=B
A ray strikes the top face of a glass cube of refractive index $1.414$ at angle of incidence $\theta_i$ (figure: the ray enters the top face, crosses the cube and reaches a vertical side face). For what $\theta_i$ does the ray just graze along that side face?
- $\pi/3$
- $\pi/4$
- $0$
- $\pi/2$

### Method 1: Shortcut, critical angle at the side face
1. Let the refracted angle at the top be $\theta_r$. The ray meets the vertical side at angle $90° - \theta_r$ to its normal.
2. Grazing means this equals the critical angle: $\sin(90° - \theta_r) = \cos\theta_r = 1/n = 1/\sqrt2$, so $\theta_r = 45°$.
3. Snell at the top: $\sin\theta_i = n\sin 45° = \sqrt2 \cdot \tfrac{1}{\sqrt2} = 1$, so $\theta_i = \pi/2$. **Answer (d).**
4. Any smaller $\theta_i$ gives a smaller $\theta_r$, a steeper hit on the side, and total internal reflection there; so grazing happens only for light arriving along the top face.

### Sources
- [Lesson: Optics, rays and waves](/lessons/optics-ray-and-wave)
- [Total internal reflection](https://en.wikipedia.org/wiki/Total_internal_reflection)

## B9 | mcq | Oscillations · damped spring in a liquid | d | m=3 neg=1 part=B
A block hangs from a massless spring, fully immersed in a liquid. Given: block mass $m$ and density $\rho_b$, natural length of the spring $L$, spring constant $k$, gravity $g$, liquid density $\rho_l$, and damping coefficient of the liquid $\gamma$ (damping force per unit mass per unit velocity). What is the period of small oscillations?
- $2\pi\sqrt{\dfrac{m}{k}}$
- $2\pi\sqrt{\dfrac{L}{(1 - \rho_l/\rho_b)g}}$
- $2\pi\sqrt{\dfrac{1}{k/m + \gamma^2/4}}$
- $2\pi\sqrt{\dfrac{1}{k/m - \gamma^2/4}}$

### Method 1: Shortcut, buoyancy shifts, damping slows
1. Gravity and buoyancy are constant forces: they only move the equilibrium point. About it, $\ddot x + \gamma\dot x + \dfrac km x = 0$.
2. Try $x = e^{-\gamma t/2}\cos\omega t$: $\omega^2 = \dfrac km - \dfrac{\gamma^2}{4}$.
3. $T = \dfrac{2\pi}{\omega} = 2\pi\sqrt{\dfrac{1}{k/m - \gamma^2/4}}$. **Answer (d).**
4. Option (a) ignores the damping; (b) is a pendulum-like formula that the spring does not obey; (c) has the wrong sign, since damping always lowers the frequency.

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Harmonic oscillator: damped](https://en.wikipedia.org/wiki/Harmonic_oscillator#Damped_harmonic_oscillator)

## B10 | mcq | Electronics · diode equation | b | m=3 neg=1 part=B
A silicon p-n junction diode works at $27°\text{C}$ with current $I \gg I_s$ (the reverse saturation current) and emission coefficient $\eta = 2$. The forward bias is increased so that the current doubles. By about how much did the bias increase?
- $18\ \text{mV}$
- $36\ \text{mV}$
- $54\ \text{mV}$
- $72\ \text{mV}$

### Method 1: Shortcut, $\Delta V = \eta V_T \ln 2$
1. For $I \gg I_s$, $I \approx I_s e^{V/\eta V_T}$, with $V_T = k_BT/e = 25.9\ \text{mV}$ at $300\ \text{K}$.
2. Doubling $I$: $\Delta V = \eta V_T \ln 2 = 2 \times 25.9 \times 0.693 \approx 36\ \text{mV}$. **Answer (b).**
3. 18 mV is what you get with $\eta = 1$; 54 and 72 mV come from using $\ln 3$ or $\ln 4$.

### Check it by computer
```python
import math
VT = 1.380649e-23*300.15/1.602176634e-19
print(round(2*VT*math.log(2)*1e3, 1), "mV")  # 35.9
```

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [Shockley diode equation](https://en.wikipedia.org/wiki/Shockley_diode_equation)

## B11 | mcq | Electrostatics · charge density from a potential | b | m=3 neg=1 part=B
The time-averaged electrostatic potential of a neutral hydrogen atom is $\Phi(r) = \dfrac{q}{4\pi\epsilon_0}\dfrac{e^{-\alpha r}}{r}\left(1 + \dfrac{\alpha r}{2}\right)$. Which classical charge distribution produces it?
- $-\dfrac{q}{8\pi}\alpha^3 e^{-\alpha r}$
- $-\dfrac{q}{8\pi}\alpha^3 e^{-\alpha r} + q\,\delta^3(\vec r)$
- $\dfrac{q}{8\pi}\alpha^3 e^{-\alpha r}\left(1 + \dfrac{\alpha r}{2}\right) - q\,\delta^3(\vec r)$
- $q\,e^{-\alpha r}\left(1 + \dfrac{\alpha r}{2}\right)$

### Method 1: Shortcut, a neutral atom needs a point nucleus plus a cloud
1. Near $r = 0$, $\Phi \approx \dfrac{q}{4\pi\epsilon_0 r}$: a point charge $q$ at the origin, the term $q\,\delta^3(\vec r)$.
2. Far away $\Phi$ dies exponentially, so the total charge is zero: the rest must be a negative cloud of total charge $-q$.
3. Only option (b) has $+q$ at the centre and a negative cloud; check the cloud's charge: $\int_0^\infty \dfrac{q\alpha^3}{8\pi} e^{-\alpha r} 4\pi r^2 dr = \dfrac{q\alpha^3}{8\pi}\cdot\dfrac{8\pi}{\alpha^3} = q$. **Answer (b).**

### Method 2: Poisson's equation
1. For $r > 0$, $\rho = -\epsilon_0 \nabla^2\Phi = -\dfrac{\epsilon_0}{r^2}\dfrac{d}{dr}\left(r^2 \dfrac{d\Phi}{dr}\right)$, which works out to $-\dfrac{q\alpha^3}{8\pi}e^{-\alpha r}$.
2. The $1/r$ behaviour at the origin adds the point charge $q\,\delta^3(\vec r)$.

### Check it by computer
```python
import sympy as sp
r, a, q = sp.symbols('r alpha q', positive=True)
phi = q/(4*sp.pi)*sp.exp(-a*r)/r*(1 + a*r/2)     # units with epsilon_0 = 1
rho = -sp.diff(r**2*sp.diff(phi, r), r)/r**2
print(sp.simplify(rho))                            # cloud for r > 0
print(sp.limit(-4*sp.pi*r**2*sp.diff(phi, r), r, 0))  # charge enclosed by a tiny sphere: q
```

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Poisson's equation](https://en.wikipedia.org/wiki/Poisson%27s_equation)

## B12 | mcq | Thermodynamics · stability and entropy | d | m=3 neg=1 part=B
An isolated system has energy $E$, volume $V$ and particle number $N$, and entropy $S(E, V, N)$. For small changes $\Delta E$ and $\Delta V$, which condition expresses stable thermal equilibrium?
- $S(E + \Delta E, V + \Delta V, N) + S(E - \Delta E, V - \Delta V, N) + 2S(E, V, N) < 0$
- $S(E + \Delta E, V + \Delta V, N) - S(E - \Delta E, V - \Delta V, N) - 2S(E, V, N) < 0$
- $-S(E + \Delta E, V + \Delta V, N) + S(E - \Delta E, V - \Delta V, N) - 2S(E, V, N) < 0$
- $S(E + \Delta E, V + \Delta V, N) + S(E - \Delta E, V - \Delta V, N) - 2S(E, V, N) < 0$

### Method 1: Shortcut, entropy is at a maximum
1. Split the system into two equal halves and move $\Delta E$, $\Delta V$ from one to the other. Stability means the total entropy must go down.
2. That is $S(E + \Delta E, V + \Delta V) + S(E - \Delta E, V - \Delta V) < 2S(E, V)$: $S$ is concave. **Answer (d).**
3. This is a second difference: to second order it equals $\Delta^2 S < 0$. Options (b) and (c) are first differences with an extra $-2S$, and (a) is negative only if $S$ itself is negative.

### Sources
- [Lesson: Thermodynamics laws](/lessons/thermodynamics-laws)
- [Thermodynamic equilibrium: stability](https://en.wikipedia.org/wiki/Thermodynamic_equilibrium)

## B13 | mcq | Electronics · logic gates | d | m=3 neg=1 part=B
A circuit has four two-input NAND gates. Gate 1 takes $P$ and $Q$. Gate 2 takes $P$ and the output of gate 1; gate 3 takes $Q$ and the output of gate 1. Gate 4 takes the outputs of gates 2 and 3 and gives $Y$. Time is measured in equal steps: $P$ is high during $0$ to $1$, $2$ to $3$, $4$ to $5$, $6$ to $7$, $8$ to $9$ and low in between; $Q$ is high during $0$ to $2$, $4$ to $6$, $8$ to $10$ and low in between. Which waveform is $Y$ (options as drawn in the paper, read on the same time steps)?
- high during $0$ to $1$, $3$ to $5$ and $7$ to $9$
- high during $0$ to $1$, $2$ to $3$, $4$ to $5$, $6$ to $7$, $8$ to $9$ (the same as $P$)
- high during $2$ to $4$ and $6$ to $8$
- high during $1$ to $3$ and $5$ to $7$

### Method 1: Shortcut, four NANDs in this pattern make XOR
1. Let $N = \overline{PQ}$. Gate 2 gives $\overline{P N}$, gate 3 gives $\overline{Q N}$, and gate 4 gives $Y = PN + QN = (P + Q)\overline{PQ} = P \oplus Q$.
2. $Y$ is high exactly when $P$ and $Q$ differ. Step by step: $0$ to $1$ both high (0), $1$ to $2$ only $Q$ (1), $2$ to $3$ only $P$ (1), $3$ to $4$ both low (0), and the pattern repeats every 4 steps.
3. So $Y$ is high during $1$ to $3$ and $5$ to $7$. **Answer (d).**
4. Option (a) is XNOR (high when they agree), (b) is just $P$, and (c) is the right shape shifted by one step.

### Check it by computer
```python
P = [1, 0]*5                    # steps 0..9
Q = ([1, 1, 0, 0]*3)[:10]
nand = lambda a, b: 1 - a*b
Y = []
for p, q in zip(P, Q):
    n = nand(p, q)
    Y.append(nand(nand(p, n), nand(q, n)))
print([t for t, y in enumerate(Y) if y])  # steps 1, 2, 5, 6, 9 are high: 1 to 3, 5 to 7, ...
```

### Sources
- [Lesson: Boolean algebra and K-maps](/lessons/boolean-algebra-k-maps)
- [NAND logic: XOR](https://en.wikipedia.org/wiki/NAND_logic#XOR)

## B14 | mcq | Special relativity · velocity transformation | c | m=3 neg=1 part=B note="Options (c) and (d) have the same value; both coaching keys give (c)."
In frame $S$ a particle has velocity components $v_x = v_y = v_z = c/2$. Frame $S'$ moves at $c/2$ relative to $S$ along the common $x$ axis. What is the ratio of $v_y$ (measured in $S$) to $v'_y$ (measured in $S'$)?
- $\cos(\pi/3)$
- $\sin(\pi/6)$
- $\cos(\pi/6)$
- $\sin(\pi/3)$

### Method 1: Shortcut, transverse velocity formula
1. $v'_y = \dfrac{v_y\sqrt{1 - u^2/c^2}}{1 - uv_x/c^2}$ with $u = c/2$.
2. $\sqrt{1 - 1/4} = \tfrac{\sqrt3}{2}$ and $1 - \tfrac14 = \tfrac34$, so $v'_y = v_y \cdot \dfrac{\sqrt3/2}{3/4} = \dfrac{2}{\sqrt3}v_y$.
3. $\dfrac{v_y}{v'_y} = \dfrac{\sqrt3}{2} = \cos(\pi/6)$. **Answer (c).**
4. Option (d), $\sin(\pi/3)$, is the same number, $\sqrt3/2$. The paper lists both, so the intended answer is ambiguous in print; (c) is the one the coaching keys give. Options (a) and (b) equal $\tfrac12$.

### Check it by computer
```python
import math
u, vx, vy = 0.5, 0.5, 0.5     # in units of c
vyp = vy*math.sqrt(1 - u*u)/(1 - u*vx)
print(vy/vyp, math.cos(math.pi/6), math.sin(math.pi/3))
```

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Velocity-addition formula](https://en.wikipedia.org/wiki/Velocity-addition_formula)

## B15 | mcq | Quantum mechanics · perturbation theory | c | m=3 neg=1 part=B
A one-dimensional harmonic oscillator of mass $m$ and angular frequency $\omega$ gets a perturbation $\lambda x^4$ ($\lambda > 0$). Using $\hat x = \sqrt{\dfrac{\hbar}{2m\omega}}(\hat a + \hat a^\dagger)$, what is the lowest-order correction to the ground-state energy?
- $\dfrac{3\lambda}{2}\left(\dfrac{\hbar}{m\omega}\right)^2$
- $\dfrac{5\lambda}{4}\left(\dfrac{\hbar}{m\omega}\right)^2$
- $\dfrac{3\lambda}{4}\left(\dfrac{\hbar}{m\omega}\right)^2$
- $\dfrac{5\lambda}{2}\left(\dfrac{\hbar}{m\omega}\right)^2$

### Method 1: Shortcut, Gaussian fourth moment
1. The ground state is a Gaussian with $\langle x^2\rangle = \sigma^2 = \dfrac{\hbar}{2m\omega}$, and for a Gaussian $\langle x^4\rangle = 3\sigma^4$.
2. First-order correction: $\lambda\langle x^4\rangle = 3\lambda\left(\dfrac{\hbar}{2m\omega}\right)^2 = \dfrac{3\lambda}{4}\left(\dfrac{\hbar}{m\omega}\right)^2$. **Answer (c).**

### Method 2: Ladder operators
1. $\langle 0|(\hat a + \hat a^\dagger)^4|0\rangle$ counts the paths of four steps up or down that start and end at $|0\rangle$ and never go below it, weighted by $\sqrt{n}$ factors: $1 + 2 = 3$.
2. Multiply by $\left(\dfrac{\hbar}{2m\omega}\right)^2$ and $\lambda$ to get the same result. Option (a) forgets the $1/4$ from squaring the $1/2$.

### Check it by computer
```python
import numpy as np
n = 10
a = np.diag(np.sqrt(np.arange(1, n)), 1)
X = a + a.T
print((np.linalg.matrix_power(X, 4))[0, 0])   # 3, so <x^4> = 3 (hbar/2 m w)^2
```

### Sources
- [Lesson: Perturbation theory](/lessons/perturbation-theory)
- [Lesson: The quantum harmonic oscillator](/lessons/harmonic-oscillator-quantum)

## C1 | num | Atomic physics · reduced mass | 272 | m=3 part=C
Take the proton mass $m_p \approx 1836\,m_e$ and the deuteron mass $m_d \approx 3670\,m_e$, where $m_e$ is the electron mass. By what fraction (in parts per million, to the nearest integer) does the ground-state energy of deuterium differ from that of hydrogen?

### Method 1: Shortcut, energy is proportional to the reduced mass
1. $E_1 \propto \mu = \dfrac{m_e M}{m_e + M} = \dfrac{m_e}{1 + m_e/M}$.
2. $\dfrac{\mu_D}{\mu_H} - 1 = \dfrac{1 + 1/1836}{1 + 1/3670} - 1 \approx \dfrac{1}{1836} - \dfrac{1}{3670} = 544.7 - 272.5 = 272.2$ ppm. **Answer 272.**

### Check it by computer
```python
mp, md = 1836, 3670
muH, muD = mp/(mp + 1), md/(md + 1)
print(round((muD/muH - 1)*1e6))  # 272
```

### Sources
- [Lesson: The hydrogen atom](/lessons/hydrogen-atom)
- [Reduced mass](https://en.wikipedia.org/wiki/Reduced_mass)

## C2 | num | AC circuits · power in an RC circuit | 3444 | m=3 part=C
A $10\ \text{k}\Omega$ resistor and a $0.5\ \mu\text{F}$ capacitor are in series across a $220\ \text{V}$ (rms), $50\ \text{Hz}$ supply. What average power, in mW to the nearest integer, is dissipated?

### Method 1: Shortcut, only the resistor dissipates
1. $X_C = \dfrac{1}{2\pi f C} = \dfrac{1}{2\pi \cdot 50 \cdot 0.5\times10^{-6}} = 6366\ \Omega$.
2. $Z = \sqrt{R^2 + X_C^2} = \sqrt{10^8 + 4.053\times10^7} = 11855\ \Omega$, so $I_{\text{rms}} = 220/11855 = 18.56\ \text{mA}$.
3. $P = I_{\text{rms}}^2 R = (0.01856)^2 \times 10^4 = 3.444\ \text{W} = 3444\ \text{mW}$. **Answer 3444.**

### Method 2: Power factor
1. $P = \dfrac{V_{\text{rms}}^2 R}{R^2 + X_C^2} = \dfrac{48400 \times 10^4}{1.4053\times10^8} = 3.444\ \text{W}$, the same.

### Check it by computer
```python
import math
R, C, f, V = 1e4, 0.5e-6, 50, 220
Xc = 1/(2*math.pi*f*C)
print(round(V**2*R/(R**2 + Xc**2)*1e3))  # 3444
```

### Sources
- [Lesson: Electrostatics, current and magnetism](/lessons/electrostatics-current-magnetism)
- [AC power](https://en.wikipedia.org/wiki/AC_power)

## C3 | num | Special relativity · time dilation | 233 | m=3 part=C
A muon lives on average $2200\ \text{ns}$ in its rest frame. It is created moving at $c/3$. How far, in metres to the nearest integer, does it travel on average before decaying?

### Method 1: Shortcut, distance $= \gamma v\tau$
1. $\gamma = 1/\sqrt{1 - 1/9} = \dfrac{3}{2\sqrt2} = 1.0607$.
2. Distance $= \gamma v \tau = 1.0607 \times 10^8\ \text{m/s} \times 2.2\times10^{-6}\ \text{s} = 233.3\ \text{m}$ (with $c = 3\times10^8$ m/s). **Answer 233.**
3. Without time dilation one gets $220\ \text{m}$, a common slip.

### Check it by computer
```python
import math
c, tau = 3e8, 2.2e-6
g = 1/math.sqrt(1 - 1/9)
print(round(g*(c/3)*tau))  # 233
```

### Sources
- [Time dilation of moving particles](https://en.wikipedia.org/wiki/Time_dilation#Time_dilation_of_moving_particles)
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)

## C4 | num | Optics · single-slit diffraction | 1 | m=3 part=C
The Fraunhofer pattern of a single slit of width $a$ is $I = A_0^2\left(\dfrac{\sin\beta}{\beta}\right)^2$ with $\beta = \dfrac{\pi a\sin\theta}{\lambda}$, where $\theta$ is the angle from the incident direction. For $a = 1\ \text{mm}$ and $\lambda = 5000\ \text{Å}$, what is the angular separation, in milliradians, between the first minima on the two sides of the central maximum?

### Method 1: Shortcut, minima at $a\sin\theta = \pm\lambda$
1. The first zeros are at $\beta = \pm\pi$, so $\sin\theta = \pm\lambda/a = \pm 5\times10^{-4}$.
2. The separation is $2\theta \approx 2\lambda/a = 10^{-3}\ \text{rad} = 1\ \text{mrad}$. **Answer 1.**
3. The trap is to give the half-width, $0.5$ mrad.

### Sources
- [Lesson: Optics, rays and waves](/lessons/optics-ray-and-wave)
- [Diffraction: single slit](https://en.wikipedia.org/wiki/Diffraction#Single-slit_diffraction)

## C5 | num | Thermodynamics · entropy change on heating | 6 | m=3 part=C
A current of $10\ \text{A}$ flows for $1\ \text{s}$ through a thermally insulated $25\ \Omega$ resistor that starts at $23°\text{C}$. The resistor has mass $10\ \text{g}$ and specific heat $836\ \text{J kg}^{-1}\text{K}^{-1}$. What is its entropy change, in $\text{J K}^{-1}$, to the nearest whole number?

### Method 1: Shortcut, heat it reversibly in your head
1. Heat produced: $I^2Rt = 100 \times 25 \times 1 = 2500\ \text{J}$. Heat capacity: $mc = 0.01 \times 836 = 8.36\ \text{J/K}$.
2. Temperature rise $2500/8.36 = 299.0\ \text{K}$: from $296.15\ \text{K}$ to $595.2\ \text{K}$.
3. Entropy is a state function, so use a reversible path: $\Delta S = mc\ln\dfrac{T_f}{T_i} = 8.36 \ln\dfrac{595.2}{296.15} = 5.84 \approx 6\ \text{J/K}$. **Answer 6.**
4. Dividing the heat by the initial temperature ($2500/296 = 8.4$) overestimates, because the resistor warms up as it absorbs heat.

### Check it by computer
```python
import math
mc, Ti = 0.01*836, 296.15
Tf = Ti + 100*25*1/mc
print(round(mc*math.log(Tf/Ti), 2))  # 5.84
```

### Sources
- [Lesson: Thermodynamics laws](/lessons/thermodynamics-laws)
- [Entropy: heating a body](https://en.wikipedia.org/wiki/Entropy#Classical_thermodynamics)

## C6 | num | Mechanics · pendulum in an electric field | 2 | m=3 part=C
A simple pendulum of length $l$ with a bob of mass $m$ has period $T_1$. The bob is now given a charge $+Q$ and made to swing just above an infinite sheet with surface charge density $+\sigma$, where $\dfrac{Q\sigma}{mg\epsilon_0} = \dfrac32$. If the new period is $T_2$, find $T_2/T_1$ (ignore radiation).

### Method 1: Shortcut, a weaker effective gravity
1. The sheet's field is $\sigma/2\epsilon_0$, uniform and upward, so the bob feels an upward force $\dfrac{Q\sigma}{2\epsilon_0} = \dfrac34 mg$.
2. Effective gravity: $g_{\text{eff}} = g - \dfrac34 g = \dfrac g4$.
3. $T \propto 1/\sqrt{g_{\text{eff}}}$, so $T_2/T_1 = \sqrt{4} = 2$. **Answer 2.**
4. Using $\sigma/\epsilon_0$ (the field near a conductor) would give an upward force $\tfrac32 mg$ and an upside-down pendulum; the sheet here is a plain charged sheet.

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Pendulum: period](https://en.wikipedia.org/wiki/Pendulum_(mechanics))

## C7 | num | Complex analysis · residues | 0 | m=3 part=C
Find $I = \dfrac{3}{2\pi}\oint_C \dfrac{dz}{1 + z^2}$, where $C$ is the circle of radius 2 centred at the origin.

### Method 1: Shortcut, the residues cancel
1. The poles are at $z = \pm i$, both inside $|z| = 2$.
2. Residues: at $i$, $\dfrac{1}{2i}$; at $-i$, $-\dfrac{1}{2i}$. They sum to $0$.
3. So $\oint_C = 2\pi i \times 0 = 0$ and $I = 0$. **Answer 0.**

### Method 2: Large circle
1. For a rational function that falls like $1/z^2$, the integral over any circle enclosing all poles equals the integral over a huge circle, where it tends to $0$.

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Residue theorem](https://en.wikipedia.org/wiki/Residue_theorem)

## C8 | num | Quantum mechanics · free particle | 2 | m=3 part=C
The wave function of a free particle in one dimension obeys $\dfrac{d^2\psi}{dx^2} = -4\psi$, in units with $\hbar = 1$. What is the magnitude of the particle's momentum?

### Method 1: Shortcut, read off $k$
1. Solutions are $e^{\pm 2ix}$, so $k = 2$.
2. $|p| = \hbar k = 2$. **Answer 2.**
3. Equivalently, $\hat p^2\psi = -\hbar^2\psi'' = 4\psi$, so $p^2 = 4$.

### Sources
- [Lesson: Particle in a box](/lessons/particle-in-a-box)
- [Free particle](https://en.wikipedia.org/wiki/Free_particle)

## C9 | num | Linear algebra · minimal polynomial | 8 | m=3 part=C note="Both coaching keys give 6, which does not fit the question as printed; we give 8. JEST's own key could not be checked."
A $3\times3$ matrix $M$ satisfies $M^2 - 3M + 2I = 0$ and has trace 6. Find $\det M$.

### Method 1: Shortcut, eigenvalues are 1 or 2
1. $M^2 - 3M + 2I = (M - I)(M - 2I) = 0$, so every eigenvalue is 1 or 2, and $M$ is diagonalisable.
2. Three eigenvalues from $\{1, 2\}$ summing to 6 must all be 2. Then $M = 2I$ and $\det M = 2^3 = 8$. **Answer 8.**

### Method 2: About the published keys
1. Both coaching keys print 6. No choice of eigenvalues from $\{1, 2\}$ gives trace 6 and determinant 6; the possible traces are 3, 4, 5, 6 with determinants 1, 2, 4, 8.
2. So either the keys carry a slip or the original question differed from the public copies. JEST's own key could not be checked, so we give the answer the printed question leads to.

### Check it by computer
```python
from itertools import combinations_with_replacement
from math import prod
print({sum(e): prod(e) for e in combinations_with_replacement([1, 2], 3)})  # trace: det
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Minimal polynomial](https://en.wikipedia.org/wiki/Minimal_polynomial_(linear_algebra))

## C10 | num | Thermodynamics · Carnot efficiency | 327 | m=3 part=C
A heat engine works between a hot source and a sink at $27°\text{C}$. Its maximum possible efficiency is 50%. What is the source temperature in $°\text{C}$?

### Method 1: Shortcut, Carnot
1. $\eta_{\max} = 1 - \dfrac{T_C}{T_H}$, with temperatures in kelvin: $0.5 = 1 - \dfrac{300}{T_H}$.
2. $T_H = 600\ \text{K} = 327°\text{C}$. **Answer 327.**
3. Doing it in Celsius ($27/0.5 = 54$) is the classic mistake.

### Sources
- [Lesson: Thermodynamics laws](/lessons/thermodynamics-laws)
- [Carnot's theorem](https://en.wikipedia.org/wiki/Carnot%27s_theorem_(thermodynamics))
