---
id: jest-2026-physics
exam: jest
year: 2026
subject: Physics
title: JEST 2026, Physics
paper: https://www.jest.org.in/sites/default/files/2026-04/Updated-Answer-keys_Physics_JEST2026.pdf
source: official
status: verified
key: The official updated answer key published by JEST (it reproduces the full paper with the correct options marked); every answer here agrees with it, and Q23 carries a note on a subtle point.
marking: 40 questions, 100 marks, 3 hours. Part A, 10 multiple-choice questions, +1 or −0.33. Part B, 20 multiple-choice questions, +3 or −1. Part C, 10 numerical-answer questions, +3, no negative marks.
notes: Questions are restated in our own words and the options are listed in the order of the official key. The same paper is on the JEST site as the sample physics paper for JEST 2027. Open the official PDF for the exact wording and the circuit diagrams.
---

## Q1 | mcq | Waves and optics · group velocity | a | m=1 neg=0.33 part=A
A light wave of angular frequency $\omega$ travels through a dispersive medium whose refractive index is $n(\omega)$. With $c$ the speed of light in vacuum, what is the group velocity?
- $\dfrac{c}{n + \omega\,\dfrac{dn}{d\omega}}$
- $\dfrac{c\,n}{1 + \dfrac{\omega}{n}\dfrac{dn}{d\omega}}$
- $\dfrac{c\,\omega\,\dfrac{dn}{d\omega}}{1 + \dfrac{\omega}{n}\dfrac{dn}{d\omega}}$
- $\dfrac{c}{1 + \dfrac{n}{\omega}\dfrac{d\omega}{dn}}$

### Method 1: Shortcut, differentiate $k(\omega)$
1. In the medium the wave number is $k = n(\omega)\,\omega/c$.
2. Group velocity is $v_g = d\omega/dk = 1/(dk/d\omega)$.
3. $\dfrac{dk}{d\omega} = \dfrac{1}{c}\left(n + \omega\dfrac{dn}{d\omega}\right)$, so $v_g = \dfrac{c}{n + \omega\, dn/d\omega}$. **Answer (a).**

### Method 2: Check the limits
1. With no dispersion ($dn/d\omega = 0$) the group velocity must equal the phase velocity $c/n$.
2. Option (b) gives $cn$, option (c) gives $0$ and option (d) has $d\omega/dn$, which blows up when $n$ is constant. Only (a) gives $c/n$.

### Sources
- [Lesson: Optics, rays and waves](/lessons/optics-ray-and-wave)
- [Group velocity](https://en.wikipedia.org/wiki/Group_velocity)

## Q2 | mcq | Thermodynamics · van der Waals gas | b | m=1 neg=0.33 part=A
A van der Waals gas has critical volume $V_c$, pressure $P_c$ and temperature $T_c$. Only the strength of the attraction between molecules is changed. What happens to the three critical values?
- $\Delta V_c = 0$, $\Delta P_c = 0$ and $\Delta T_c = 0$
- $\Delta V_c = 0$, $\Delta P_c \ne 0$ and $\Delta T_c \ne 0$
- $\Delta V_c \ne 0$, $\Delta P_c \ne 0$ and $\Delta T_c \ne 0$
- $\Delta V_c \ne 0$, $\Delta P_c = 0$ and $\Delta T_c = 0$

### Method 1: Shortcut, recall the critical constants
1. For $\left(P + \dfrac{a}{V^2}\right)(V - b) = RT$ (per mole): $V_c = 3b$, $P_c = \dfrac{a}{27b^2}$, $T_c = \dfrac{8a}{27Rb}$.
2. The attraction is the constant $a$; the molecular size $b$ stays the same.
3. $V_c$ has no $a$, so it is unchanged; $P_c$ and $T_c$ are proportional to $a$, so both change. **Answer (b).**
4. Options (c) and (d) would need $b$ to change; (a) ignores the $a$ in $P_c$ and $T_c$.

### Sources
- [Lesson: The laws of thermodynamics](/lessons/thermodynamics-laws)
- [Van der Waals equation](https://en.wikipedia.org/wiki/Van_der_Waals_equation)

## Q3 | mcq | Quantum mechanics · Pauli matrices | a | m=1 neg=0.33 part=A
With $\sigma_1 = \begin{pmatrix}0&1\\1&0\end{pmatrix}$ and $\sigma_2 = \begin{pmatrix}0&-i\\i&0\end{pmatrix}$, find $\det\left(\sigma_1^{7641}\right) - \operatorname{Tr}\left(\sigma_2^{7641}\right)$.
- $-1$
- $-11$
- $11$
- $1$

### Method 1: Shortcut, odd powers of a Pauli matrix
1. Every Pauli matrix squares to the identity, so an odd power equals the matrix itself: $\sigma_1^{7641} = \sigma_1$, $\sigma_2^{7641} = \sigma_2$ (7641 is odd).
2. $\det \sigma_1 = 0\cdot 0 - 1\cdot 1 = -1$ and $\operatorname{Tr}\sigma_2 = 0$.
3. The value is $-1 - 0 = -1$. **Answer (a).**

### Method 2: Use eigenvalues
1. Each Pauli matrix has eigenvalues $+1$ and $-1$.
2. The power has eigenvalues $(+1)^{7641} = 1$ and $(-1)^{7641} = -1$: determinant $-1$, trace $0$. Same answer.

### Sources
- [Lesson: Angular momentum and spin](/lessons/angular-momentum-and-spin)
- [Pauli matrices](https://en.wikipedia.org/wiki/Pauli_matrices)

## Q4 | mcq | Probability · binomial distribution | b | m=1 neg=0.33 part=A
A detector registers each passing particle with probability 0.8, independently. If 10 particles pass, what is the probability that exactly 9 are detected?
- $(0.8)^9$
- $2 \times (0.8)^9$
- $0.2 \times (0.8)^9$
- $(0.8)^{10}$

### Method 1: Shortcut, binomial formula
1. $P(9) = \binom{10}{9}(0.8)^9(0.2)^1$.
2. $\binom{10}{9}\times 0.2 = 10 \times 0.2 = 2$, so $P(9) = 2\times(0.8)^9 \approx 0.268$. **Answer (b).**
3. Option (c) forgets that the one missed particle can be any of the 10; (a) and (d) are the chances of other events.

### Check it by computer
```python
from math import comb
print(comb(10, 9) * 0.8**9 * 0.2, 2 * 0.8**9)  # both 0.268...
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Binomial distribution](https://en.wikipedia.org/wiki/Binomial_distribution)

## Q5 | mcq | Statistical physics · pressure from energy | d | m=1 neg=0.33 part=A
The internal energy of a gas in a cube of side $L$ is proportional to $L^{-2}$. How does the pressure depend on $L$?
- $L^{-2}$
- $L^{-3}$
- $L^{-4}$
- $L^{-5}$

### Method 1: Shortcut, $P = -\partial U/\partial V$
1. Write the energy in terms of volume: $V = L^3$, so $U \propto L^{-2} = V^{-2/3}$.
2. At fixed entropy, $P = -\dfrac{\partial U}{\partial V} \propto V^{-5/3}$.
3. $V^{-5/3} = L^{-5}$. **Answer (d).**

### Method 2: The ideal-gas relation
1. This is exactly the particle-in-a-box energy, $E \propto 1/L^2$, for which $PV = \tfrac{2}{3}U$.
2. So $P = \dfrac{2U}{3V} \propto \dfrac{L^{-2}}{L^{3}} = L^{-5}$, the same.
3. Option (a) forgets to divide by the volume; (b) and (c) use the wrong power of $L$ for $V$.

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Lesson: Particle in a box](/lessons/particle-in-a-box)

## Q6 | mcq | Special relativity · length contraction | b | m=1 neg=0.33 part=A
In the lab a closed surface is $16x^2 + 25y^2 + 25z^2 = 25$. An observer moving along the $x$-axis sees it as a sphere of radius 1. How fast is the observer moving?
- $\tfrac{4}{5}c$
- $\tfrac{3}{5}c$
- $\tfrac{9}{25}c$
- $\tfrac{16}{25}c$

### Method 1: Shortcut, contract the long axis
1. Divide by 25: $\dfrac{x^2}{(5/4)^2} + y^2 + z^2 = 1$. It is an ellipsoid with semi-axis $5/4$ along $x$ and $1$ across.
2. A moving observer sees lengths along $x$ shortened by $\sqrt{1 - v^2/c^2}$; the other directions are unchanged.
3. Need $\tfrac54\sqrt{1 - v^2/c^2} = 1$, so $1 - v^2/c^2 = \tfrac{16}{25}$ and $v = \tfrac35 c$. **Answer (b).**
4. (a) swaps the 3 and the 4; (c) and (d) forget the square root.

### Sources
- [Length contraction](https://en.wikipedia.org/wiki/Length_contraction)
- [MIT OCW 8.20: Introduction to Special Relativity](https://ocw.mit.edu/courses/8-20-introduction-to-special-relativity-january-iap-2021/)

## Q7 | mcq | Electronics · op-amp comparator | d | m=1 neg=0.33 part=A
In the circuit, $V_{in}$ goes to the non-inverting (+) input of an op-amp with no feedback. The inverting (−) input sits at the junction of a voltage divider: $8\ \text{k}\Omega$ from a $12\ \text{V}$ supply and $4\ \text{k}\Omega$ to ground. Which graph shows $V_{out}$ against $V_{in}$?
- A step from $-V_{sat}$ up to $+V_{sat}$ at $V_{in} = 2.0\ \text{V}$
- $+V_{sat}$ for $V_{in} < -4.0\ \text{V}$, dropping to $-V_{sat}$ above it
- A step from $-V_{sat}$ up to $+V_{sat}$ at $V_{in} = 0$
- A step from $-V_{sat}$ up to $+V_{sat}$ at $V_{in} = 4.0\ \text{V}$

### Method 1: Shortcut, find the reference voltage
1. The divider sets the inverting input at $12 \times \dfrac{4}{8 + 4} = 4\ \text{V}$.
2. With no feedback the op-amp is a comparator: $V_{out} = +V_{sat}$ when $V_+ > V_-$, and $-V_{sat}$ otherwise.
3. So the output jumps from $-V_{sat}$ to $+V_{sat}$ as $V_{in}$ passes $+4\ \text{V}$. **Answer (d).**
4. (a) uses the wrong divider fraction, (b) is an inverting comparator with the wrong sign, and (c) ignores the divider.

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [Comparator](https://en.wikipedia.org/wiki/Comparator)

## Q8 | mcq | Electromagnetism · divergence-free fields | a | m=1 neg=0.33 part=A
For which $f(x)$ is $\vec B = B_1 f(x)\left(\sin(ay)\,\hat i + \cos(ay)\,\hat j\right) + 2B_2a^2xy\,\hat k$ a possible magnetic field? ($a$, $B_1$, $B_2$ are constants.)
- $e^{ax}$
- $\ln(ax)$
- $\sin(ax)$
- $ax$

### Method 1: Shortcut, set $\nabla\cdot\vec B = 0$
1. A magnetic field must have zero divergence.
2. $\nabla\cdot\vec B = B_1 f'(x)\sin(ay) - B_1 a f(x)\sin(ay) + \dfrac{\partial}{\partial z}(2B_2a^2xy)$, and the last term is $0$.
3. So $f'(x) = a f(x)$ for all $x$, giving $f = Ce^{ax}$. **Answer (a).**
4. For $\ln(ax)$, $\sin(ax)$ or $ax$, $f' \ne af$, so the divergence is not zero.

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Gauss's law for magnetism](https://en.wikipedia.org/wiki/Gauss%27s_law_for_magnetism)

## Q9 | mcq | Quantum mechanics · Hermitian operators | c | m=1 neg=0.33 part=A
For any operators $\hat A$ and $\hat B$, let $\hat C = [\hat A + \hat A^\dagger,\ \hat B\hat B^\dagger]$. Which is true?
- $\hat C$ is Hermitian if both $\hat A$ and $\hat B$ are Hermitian.
- $\hat C$ is always Hermitian.
- $\hat C$ is anti-Hermitian.
- $\hat C$ is Hermitian if $\hat A$ is Hermitian and $\hat B$ is anti-Hermitian.

### Method 1: Shortcut, commutator of two Hermitian operators
1. $\hat X = \hat A + \hat A^\dagger$ and $\hat Y = \hat B\hat B^\dagger$ are both Hermitian, whatever $\hat A$ and $\hat B$ are.
2. $[\hat X, \hat Y]^\dagger = (\hat X\hat Y - \hat Y\hat X)^\dagger = \hat Y\hat X - \hat X\hat Y = -[\hat X, \hat Y]$.
3. So $\hat C^\dagger = -\hat C$: it is anti-Hermitian, always. **Answer (c).**
4. (a), (b) and (d) claim Hermitian; that would need $\hat C = 0$, which is not true in general (for example $x$ and $p$ give $i\hbar$).

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Self-adjoint operator](https://en.wikipedia.org/wiki/Self-adjoint_operator)

## Q10 | mcq | Electrostatics · dipole moment | d | m=1 neg=0.33 part=A
Charge $+q$ is at $a\hat i$ and $-q$ at $a\hat j$. What is the dipole moment of the pair about a point with position vector $\vec r_0$?
- $q\left[a(\hat i - \hat j) - \vec r_0\right]$
- $\sqrt2\,aq(\hat i - \hat j)$
- $q\left[a(\hat i - \hat j) + \vec r_0\right]$
- $qa(\hat i - \hat j)$

### Method 1: Shortcut, zero net charge means no origin dependence
1. $\vec p = \sum q_k(\vec r_k - \vec r_0) = q(a\hat i - \vec r_0) - q(a\hat j - \vec r_0)$.
2. The $\vec r_0$ terms cancel because the total charge is zero: $\vec p = qa(\hat i - \hat j)$. **Answer (d).**
3. (a) and (c) keep an $\vec r_0$ that cancels; (b) puts the length $\sqrt2a$ in twice.

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Electric dipole moment](https://en.wikipedia.org/wiki/Electric_dipole_moment)

## Q11 | mcq | Electrostatics · multipole expansion | a | m=3 neg=1 part=B
A ring of radius $R$ in the $xy$-plane, centred at the origin, carries line charge $\lambda = \lambda_0\cos\phi$. Approximately how much work is needed to bring a unit positive charge from infinity to the point $(r, \theta, \phi)$ with $r \gg R$?
- $\dfrac{\lambda_0R^2}{4\epsilon_0 r^2}\sin\theta\cos\phi$
- $\dfrac{\lambda_0R^2}{4\epsilon_0 r^2}$
- $\dfrac{\lambda_0R^2}{4\epsilon_0 r^2}\cos\theta\cos\phi$
- $\dfrac{\lambda_0R^2}{4\epsilon_0 r^2}\cos\phi$

### Method 1: Shortcut, the ring is a pure dipole
1. Total charge: $\int_0^{2\pi}\lambda_0\cos\phi'\,R\,d\phi' = 0$, so the leading term is the dipole.
2. $\vec p = \int \lambda\,\vec r'\,dl = \lambda_0R^2\int_0^{2\pi}\cos\phi'(\cos\phi', \sin\phi', 0)\,d\phi' = \pi\lambda_0R^2\,\hat x$.
3. $V = \dfrac{\vec p\cdot\hat r}{4\pi\epsilon_0 r^2}$ with $\hat x\cdot\hat r = \sin\theta\cos\phi$, so $V = \dfrac{\lambda_0R^2\sin\theta\cos\phi}{4\epsilon_0 r^2}$.
4. Work on a unit charge equals $V$. **Answer (a).**
5. (b) would need a net charge; (c) points the dipole along $z$; (d) drops the $\theta$ dependence.

### Check it by computer
```python
import numpy as np
from scipy.integrate import quad
R, r, th, ph = 1.0, 200.0, 0.7, 0.4
P = r*np.array([np.sin(th)*np.cos(ph), np.sin(th)*np.sin(ph), np.cos(th)])
V = quad(lambda f: np.cos(f)*R/np.linalg.norm(P - R*np.array([np.cos(f), np.sin(f), 0])), 0, 2*np.pi)[0]/(4*np.pi)
print(V, R**2*np.sin(th)*np.cos(ph)/(4*r**2))  # nearly equal (lambda0 = eps0 = 1)
```

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Multipole expansion](https://en.wikipedia.org/wiki/Multipole_expansion)

## Q12 | mcq | Quantum mechanics · coherent states | b | m=3 neg=1 part=B
In a harmonic oscillator let $|\lambda\rangle = e^{\lambda a^\dagger}|0\rangle$, so that $a|\lambda\rangle = \lambda|\lambda\rangle$ ($a$, $a^\dagger$ are the lowering and raising operators, $|0\rangle$ the ground state). What is $\langle\lambda_1|\lambda_2\rangle$?
- $0$
- $e^{\lambda_1^*\lambda_2}$
- $\delta(\lambda_1 - \lambda_2)$ (a complex delta function)
- $e^{\lambda_1^* + \lambda_2}$

### Method 1: Shortcut, expand in number states
1. $e^{\lambda a^\dagger}|0\rangle = \sum_n \dfrac{\lambda^n (a^\dagger)^n}{n!}|0\rangle = \sum_n \dfrac{\lambda^n}{\sqrt{n!}}|n\rangle$.
2. $\langle\lambda_1|\lambda_2\rangle = \sum_n \dfrac{(\lambda_1^*)^n\lambda_2^n}{n!} = e^{\lambda_1^*\lambda_2}$. **Answer (b).**
3. These states are not normalised and not orthogonal, so (a) and (c) fail; (d) adds where it should multiply.

### Method 2: Move the lowering operator through
1. $\langle\lambda_1|\lambda_2\rangle = \langle 0|e^{\lambda_1^* a}|\lambda_2\rangle$.
2. Since $a|\lambda_2\rangle = \lambda_2|\lambda_2\rangle$, $e^{\lambda_1^*a}|\lambda_2\rangle = e^{\lambda_1^*\lambda_2}|\lambda_2\rangle$, and $\langle0|\lambda_2\rangle = 1$. Same result.

### Sources
- [Lesson: The quantum harmonic oscillator](/lessons/harmonic-oscillator-quantum)
- [Coherent state](https://en.wikipedia.org/wiki/Coherent_state)

## Q13 | mcq | Quantum mechanics · hydrogen atom | a | m=3 neg=1 part=B
In the hydrogen state $|n, l, m\rangle$, what is $\langle 1/r\rangle$ in terms of the Bohr radius $a_0$?
- $\dfrac{1}{n^2a_0}$
- $\dfrac{1}{2n^2a_0}$
- $\dfrac{1}{4n^2a_0}$
- $\dfrac{1}{2na_0}$

### Method 1: Shortcut, virial theorem
1. For a $1/r$ potential, $\langle V\rangle = 2E_n$.
2. $E_n = -\dfrac{e^2}{8\pi\epsilon_0 a_0 n^2}$ and $V = -\dfrac{e^2}{4\pi\epsilon_0 r}$.
3. So $\dfrac{e^2}{4\pi\epsilon_0}\left\langle\dfrac1r\right\rangle = \dfrac{e^2}{4\pi\epsilon_0 a_0n^2}$, giving $\langle 1/r\rangle = \dfrac{1}{n^2a_0}$, the same for every $l$. **Answer (a).**

### Method 2: Check the ground state directly
1. $\psi_{100} = \dfrac{1}{\sqrt{\pi a_0^3}}e^{-r/a_0}$.
2. $\langle 1/r\rangle = \dfrac{4}{a_0^3}\int_0^\infty r\,e^{-2r/a_0}\,dr = \dfrac{4}{a_0^3}\cdot\dfrac{a_0^2}{4} = \dfrac{1}{a_0}$, matching $n = 1$ in (a) and ruling out the others.

### Sources
- [Lesson: The hydrogen atom](/lessons/hydrogen-atom)
- [Virial theorem](https://en.wikipedia.org/wiki/Virial_theorem)

## Q14 | mcq | Quantum mechanics · stationary states | d | m=3 neg=1 part=B
A particle in the infinite well $0 \le x \le a$ starts in $\psi(x) = Ax(a - x)$. Let $P_1(t)$ be the probability that an energy measurement at time $t$ gives $E_1 = \dfrac{\pi^2\hbar^2}{2ma^2}$. Which is true for $t > 0$?
- $P_1(t) \propto \exp\left\{-\dfrac{\pi^2\hbar}{2ma^2}t\right\}$
- $P_1(t) \propto t^2$
- $P_1(t) \propto 1 - \exp\left\{-\dfrac{\pi^2\hbar}{2ma^2}t\right\}$
- $P_1(t)$ does not depend on time

### Method 1: Shortcut, energy probabilities are conserved
1. Expand $\psi = \sum c_n\phi_n$ in energy eigenstates. Each term only gains a phase: $c_n e^{-iE_nt/\hbar}$.
2. So $P_1(t) = |c_1e^{-iE_1t/\hbar}|^2 = |c_1|^2$, a constant (it equals $960/\pi^6 \approx 0.999$). **Answer (d).**
3. The other options describe decay or growth, which cannot happen for a time-independent Hamiltonian.

### Check it by computer
```python
import numpy as np
from scipy.integrate import quad
a = 1.0
A = 1/np.sqrt(quad(lambda x: (x*(a-x))**2, 0, a)[0])
c1 = quad(lambda x: np.sqrt(2/a)*np.sin(np.pi*x/a)*A*x*(a-x), 0, a)[0]
print(c1**2, 960/np.pi**6)  # 0.9986 both
```

### Sources
- [Lesson: Particle in a box](/lessons/particle-in-a-box)
- [MIT OCW 8.04: Quantum Physics I](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/)

## Q15 | mcq | Mathematical methods · series solutions | c | m=3 neg=1 part=B
For which $\lambda$ does $y'' + 2xy' + \lambda y = 0$ have a polynomial solution (expanding about $x = 0$)?
- $-3$
- $1$
- $-2$
- $2$

### Method 1: Shortcut, the series must stop
1. Put $y = \sum a_kx^k$: $(k+2)(k+1)a_{k+2} + (2k + \lambda)a_k = 0$.
2. The series ends at degree $k$ only if $2k + \lambda = 0$, i.e. $\lambda = -2k$ with $k = 0, 1, 2, \dots$.
3. Among the options only $\lambda = -2$ ($k = 1$, $y = x$) works. Check: $0 + 2x\cdot1 - 2x = 0$. **Answer (c).**
4. $-3$ is odd, and $1$, $2$ are positive, so none can be $-2k$.

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Hermite polynomials](https://en.wikipedia.org/wiki/Hermite_polynomials)

## Q16 | mcq | Classical mechanics · phase space | a | m=3 neg=1 part=B
A particle of unit mass has $L = -\sqrt{1 - \dot x^2} - \alpha x$ ($\alpha$ constant, units with $c = 1$). What curve does it trace in phase space?
- a hyperbola
- a circle
- a straight line
- an ellipse

### Method 1: Shortcut, energy conservation in $(x, p)$
1. $p = \dfrac{\partial L}{\partial\dot x} = \dfrac{\dot x}{\sqrt{1 - \dot x^2}}$, so $\sqrt{1 + p^2} = \dfrac{1}{\sqrt{1-\dot x^2}}$.
2. $H = p\dot x - L = \sqrt{1 + p^2} + \alpha x$, and $H = E$ is constant.
3. So $(E - \alpha x)^2 - p^2 = 1$: a hyperbola in the $(x, p)$ plane. **Answer (a).**
4. This is a relativistic particle under a constant force (hyperbolic motion); a circle or ellipse would need a bound oscillator.

### Sources
- [Lesson: Lagrangian and Hamiltonian mechanics](/lessons/lagrangian-hamiltonian-mechanics)
- [Hyperbolic motion (relativity)](https://en.wikipedia.org/wiki/Hyperbolic_motion_(relativity))

## Q17 | mcq | Gravitation · elliptical orbits | d | m=3 neg=1 part=B
A satellite moves on an ellipse (eccentricity not zero) around a planet of mass $M$. At closest approach the distance is $a$ and the angular speed is $\omega_\star$. Which relation holds?
- $a\omega_\star^2 < \dfrac{GM}{a^2}$
- $a\omega_\star^2 = \dfrac{GM}{a^2}$
- $a\omega_\star^2 = \dfrac{GM}{2a^2}$
- $a\omega_\star^2 > \dfrac{GM}{a^2}$

### Method 1: Shortcut, faster than circular at perigee
1. At perigee the satellite moves faster than a circular orbit of the same radius would; that is why it swings out.
2. Circular speed at $a$ satisfies $a\omega^2 = GM/a^2$. Being faster, $a\omega_\star^2 > GM/a^2$. **Answer (d).**

### Method 2: Radial equation
1. $\ddot r = r\omega^2 - GM/r^2$. At the minimum of $r$, $\ddot r > 0$ (the distance starts to grow).
2. So $a\omega_\star^2 - GM/a^2 > 0$. Equality (b) is the circular orbit, which is excluded; (a) and (c) belong to apogee-like points.

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Kepler orbit](https://en.wikipedia.org/wiki/Kepler_orbit)

## Q18 | mcq | Electromagnetism · gauge transformations | d | m=3 neg=1 part=B
A gauge transformation takes $\vec A \to \vec A + \nabla f$ with $f = \alpha x^2t^2$, $\alpha > 0$. What happens to $\vec E$ and to the scalar potential $\phi$ at $(t, x, y, z) = (-1, 1, 0, 0)$?
- $\vec E$ stays the same and $\phi$ decreases.
- Both $\vec E$ and $\phi$ increase.
- Both $\vec E$ and $\phi$ stay the same.
- $\vec E$ stays the same and $\phi$ increases.

### Method 1: Shortcut, $\phi \to \phi - \partial f/\partial t$
1. A gauge transformation never changes $\vec E$ or $\vec B$. That rules out (b).
2. The partner change is $\phi \to \phi - \dfrac{\partial f}{\partial t} = \phi - 2\alpha x^2t$.
3. At $t = -1$, $x = 1$: $-2\alpha(1)(-1) = +2\alpha > 0$, so $\phi$ goes up by $2\alpha$. **Answer (d).**
4. (a) gets the sign of $t$ wrong; (c) forgets that $\phi$ changes.

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Gauge fixing](https://en.wikipedia.org/wiki/Gauge_fixing)

## Q19 | mcq | Electrostatics · Laplace's equation | b | m=3 neg=1 part=B
The potential on the unit sphere is $V(\theta) = \left[2\cos^2(\theta/2) + \cos^2\theta\right]V_0$ and there is no charge inside. Find the potential for $r \le 1$.
- $\left(\dfrac{2 + r^2}{3} + r\cos\theta + r^2\cos^2\theta\right)V_0$
- $\left(\dfrac{4 - r^2}{3} + r\cos\theta + r^2\cos^2\theta\right)V_0$
- $\left(\dfrac{3 - r^2}{2} + r\cos\theta + r^2\cos^2\theta\right)V_0$
- $\left(\dfrac{3 + r^2}{4} + r\cos\theta + r^2\cos^2\theta\right)V_0$

### Method 1: Shortcut, Legendre polynomials
1. $2\cos^2(\theta/2) = 1 + \cos\theta$ and $\cos^2\theta = \tfrac13 + \tfrac23P_2(\cos\theta)$, so $V = V_0\left[\tfrac43 + P_1 + \tfrac23P_2\right]$.
2. Inside, each $P_l$ gets a factor $r^l$: $V = V_0\left[\tfrac43 + r\cos\theta + \tfrac23r^2P_2\right]$.
3. $\tfrac23r^2P_2 = r^2\cos^2\theta - \tfrac{r^2}{3}$, so $V = V_0\left[\dfrac{4 - r^2}{3} + r\cos\theta + r^2\cos^2\theta\right]$. **Answer (b).**

### Method 2: Check the boundary
1. At $r = 1$ all four options reduce to $1 + \cos\theta + \cos^2\theta$, so the boundary alone cannot decide. Laplace's equation can.
2. In Cartesian form (b) is $V_0\left[\tfrac43 - \tfrac{x^2+y^2+z^2}{3} + z + z^2\right]$, whose Laplacian is $V_0(-2 + 2) = 0$.
3. For (a) the Laplacian is $V_0(2 + 2)$, for (c) $V_0(-3 + 2)$ and for (d) $V_0(\tfrac32 + 2)$: none is zero, so none is a charge-free potential.

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Legendre polynomials](https://en.wikipedia.org/wiki/Legendre_polynomials)

## Q20 | mcq | Electrostatics · bound charge | a | m=3 neg=1 part=B
A dielectric sphere has polarisation $\vec P = P_0\,r\,\hat i$, where $r$ is the distance from the centre. What is the bound volume charge density at $(r, \theta, \phi)$ inside?
- $-P_0\sin\theta\cos\phi$
- $P_0\sin\theta\cos\phi$
- $P_0\cos\theta\cos\phi$
- $-P_0\cos\theta\sin\phi$

### Method 1: Shortcut, $\rho_b = -\nabla\cdot\vec P$
1. Only the $x$-component is non-zero: $\nabla\cdot\vec P = P_0\dfrac{\partial r}{\partial x} = P_0\dfrac{x}{r}$.
2. $x/r = \sin\theta\cos\phi$, so $\rho_b = -P_0\sin\theta\cos\phi$. **Answer (a).**
3. (b) forgets the minus sign; (c) and (d) use the wrong angles for $x/r$.

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Polarization density](https://en.wikipedia.org/wiki/Polarization_density)

## Q21 | mcq | Statistical physics · hard rods in one dimension | a | m=3 neg=1 part=B
A large even number of identical hard particles move on a line of length $L$ between two reflecting walls. At $t = 0$ half have velocity $+v$ and half $-v$, mixed at random. All collisions are elastic. Which is correct?
- The velocity distribution stays the same for all later times.
- The velocity distribution becomes Maxwellian within a time $t < L/v$.
- The velocity distribution becomes Maxwellian at about $t \sim L/v$.
- The distribution changes later but never becomes Maxwellian.

### Method 1: Shortcut, equal masses swap velocities
1. In a one-dimensional elastic collision of equal masses the two particles simply exchange velocities.
2. So the gas behaves like free "ghost" particles passing through each other, each bouncing between the walls at speed $v$. A wall only flips the sign of a velocity.
3. Every speed stays exactly $v$, and because the starting positions are random, about half the ghosts move each way at every moment. The distribution stays two spikes at $\pm v$ of equal weight: it does not change. **Answer (a).**
4. Thermalisation (b), (c) needs collisions that share energy unequally, which hard identical particles in 1D cannot do; (d) is wrong because nothing changes at all.

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Elastic collision](https://en.wikipedia.org/wiki/Elastic_collision)

## Q22 | mcq | Statistical physics · classical paramagnet | c | m=3 neg=1 part=B
$N$ non-interacting classical magnetic moments of unit size, fixed in space, sit in a field $\vec B = B\hat k$ at temperature $T$. What is the Helmholtz free energy?
- $Nk_BT\left[\ln\left(2\sinh\dfrac{B}{k_BT}\right) - \ln\left(\dfrac{B}{k_BT}\right)\right]$
- $-Nk_BT\left[\ln\left(2\sinh\dfrac{B}{k_BT}\right) + \ln\left(\dfrac{B}{k_BT}\right)\right]$
- $-Nk_BT\left[\ln\left(2\sinh\dfrac{B}{k_BT}\right) - \ln\left(\dfrac{B}{k_BT}\right)\right]$
- $Nk_BT\left[\ln\left(2\sinh\dfrac{B}{k_BT}\right) + \ln\left(\dfrac{B}{k_BT}\right)\right]$

### Method 1: Shortcut, one-moment partition function
1. Energy $-B\cos\theta$. With $x = B/k_BT$: $Z_1 \propto \int_0^\pi e^{x\cos\theta}\sin\theta\,d\theta = \dfrac{2\sinh x}{x}$.
2. $F = -Nk_BT\ln Z_1 = -Nk_BT\left[\ln(2\sinh x) - \ln x\right]$ (the $2\pi$ from the $\phi$ integral only adds a constant). **Answer (c).**
3. (a) and (d) have the wrong overall sign ($F$ must fall as $T$ rises at fixed $Z$); (b) puts $x$ in the numerator of $Z_1$.

### Check it by computer
```python
import numpy as np
from scipy.integrate import quad
x = 1.7
print(quad(lambda t: np.exp(x*np.cos(t))*np.sin(t), 0, np.pi)[0], 2*np.sinh(x)/x)
```

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Langevin function (Brillouin and Langevin functions)](https://en.wikipedia.org/wiki/Brillouin_and_Langevin_functions)

## Q23 | mcq | Electromagnetism · charge density and relativity | d | m=3 neg=1 part=B note="Official answer kept; see Method 2 for a known subtlety."
In an infinite material, free electrons move against fixed positive charges. At first the average densities satisfy $\rho_+ = -\rho_- = \rho_0$. An electric field is switched on and the electrons reach a steady velocity $\vec u$ everywhere. What is the average net charge density ($c$ is the speed of light)?
- $0$
- $\rho_0\left(1 - \dfrac{1}{(1 - u^2/c^2)^{3/2}}\right)$
- $\rho_0\left(\dfrac{1}{\sqrt{1 - u^2/c^2}} - 1\right)$
- $\rho_0\left(1 - \dfrac{1}{\sqrt{1 - u^2/c^2}}\right)$

### Method 1: Shortcut, the key's reasoning
1. Charge density is the time part of the four-current: a charge cloud of proper density $\rho_{\text{rest}}$ moving at $u$ has lab density $\gamma\rho_{\text{rest}}$, with $\gamma = 1/\sqrt{1 - u^2/c^2}$.
2. Take the electrons' density in their own rest frame to be $-\rho_0$, as it was when they were at rest. In the lab it becomes $-\gamma\rho_0$; the ions stay at $+\rho_0$.
3. Net density: $\rho_0 - \gamma\rho_0 = \rho_0\left(1 - \dfrac{1}{\sqrt{1 - u^2/c^2}}\right)$. **Answer (d)** (the official key).
4. (c) is the same with the sign flipped, and (b) uses the wrong power of $\gamma$.

### Method 2: Why some solvers pick 0
1. If every electron starts moving at the same lab time (a uniform field everywhere), the lab spacing between electrons does not change, so the lab density stays $-\rho_0$ and the net density would be $0$. This is the same puzzle as Bell's spaceship paradox: the electrons' rest-frame spacing stretches instead.
2. The examiners assumed the electrons keep their proper density $\rho_0$ (Method 1). Keep (d) for the exam, and know that the answer depends on that assumption.

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Four-current](https://en.wikipedia.org/wiki/Four-current)
- [Bell's spaceship paradox](https://en.wikipedia.org/wiki/Bell%27s_spaceship_paradox)

## Q24 | mcq | Mathematical methods · contour integration | c | m=3 neg=1 part=B
For $r > 0$ (and $m > 0$), evaluate $\displaystyle\int_0^\infty\frac{k\sin(kr)}{k^2 + m^2}\,dk$.
- $\dfrac{1}{4\pi r}e^{-mr}$
- $\dfrac{\pi r}{1 + m^2r^2}$
- $\dfrac{\pi}{2}e^{-mr}$
- $\dfrac{1}{r\sqrt{1 + m^2r^2}}$

### Method 1: Shortcut, residue at $k = im$
1. The integrand is even, so the integral is $\dfrac12\operatorname{Im}\displaystyle\int_{-\infty}^{\infty}\frac{k\,e^{ikr}}{k^2 + m^2}dk$.
2. Close the contour in the upper half-plane (Jordan's lemma, $r > 0$). The pole at $k = im$ has residue $\dfrac{im\,e^{-mr}}{2im} = \dfrac{e^{-mr}}{2}$.
3. The full integral is $2\pi i\cdot\dfrac{e^{-mr}}{2} = i\pi e^{-mr}$; half its imaginary part is $\dfrac{\pi}{2}e^{-mr}$. **Answer (c).**
4. Check $m = 0$: $\int_0^\infty \frac{\sin kr}{k}dk = \pi/2$, which only (c) gives (as $m \to 0$, (b) and (d) depend on $r$ wrongly).

### Check it by computer
```python
import numpy as np
from scipy.integrate import quad
m, r = 1.3, 0.8
val = quad(lambda k: k/(k**2 + m**2), 0, np.inf, weight='sin', wvar=r)[0]
print(val, np.pi/2*np.exp(-m*r))
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Jordan's lemma](https://en.wikipedia.org/wiki/Jordan%27s_lemma)

## Q25 | mcq | Mathematical methods · integro-differential equations | d | m=3 neg=1 part=B
Find the general solution of $\dfrac{df}{dt} = f(t) + 6\displaystyle\int f(t)\,dt$.
- $f(t) = Ae^{2t} + Be^{-3t}$
- $f(t) = Ae^{-2t} + Be^{-3t}$
- $f(t) = Ae^{2t} + Be^{3t}$
- $f(t) = Ae^{-2t} + Be^{3t}$

### Method 1: Shortcut, differentiate once more
1. Differentiate: $f'' = f' + 6f$.
2. Try $e^{st}$: $s^2 - s - 6 = 0$, so $(s - 3)(s + 2) = 0$ and $s = 3, -2$.
3. $f = Ae^{-2t} + Be^{3t}$. **Answer (d).**

### Method 2: Test an exponential in the original equation
1. For $f = e^{st}$, $\int f\,dt = e^{st}/s$, and the equation says $s = 1 + 6/s$, i.e. $s^2 - s - 6 = 0$ again.
2. $s = 2$ gives $2$ against $1 + 3 = 4$, so (a) and (c) fail; $s = -3$ gives $-3$ against $1 - 2 = -1$, so (b) fails.

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Linear differential equation](https://en.wikipedia.org/wiki/Linear_differential_equation)

## Q26 | mcq | Quantum mechanics · angular momentum algebra | b | m=3 neg=1 part=B
Let $A = L^2 + aL_z^2 + b(L_+L_- + L_-L_+)$ with $L_\pm = L_x \pm iL_y$ and constants $a$, $b$. When does $A$ commute with $L_x^2$?
- $a = b$
- $a = 2b$
- $2a = b$
- $a = -b$

### Method 1: Shortcut, rewrite $A$
1. $L_+L_- + L_-L_+ = 2(L_x^2 + L_y^2) = 2(L^2 - L_z^2)$.
2. So $A = (1 + 2b)L^2 + (a - 2b)L_z^2$.
3. $L^2$ commutes with $L_x^2$, but $L_z^2$ does not. So we need $a - 2b = 0$, i.e. $a = 2b$. **Answer (b).**

### Check it by computer
```python
import numpy as np
l = 2  # use l = 2: for l = 1 the squares Lx^2, Lz^2 happen to commute
m = np.arange(l, -l - 1, -1)
Lz = np.diag(m).astype(complex)
Lp = np.diag(np.sqrt(l*(l + 1) - m[1:]*(m[1:] + 1)), 1).astype(complex)
Lm = Lp.conj().T; Lx = (Lp + Lm)/2; L2 = l*(l + 1)*np.eye(2*l + 1)
for a, b in [(2, 1), (1, 1)]:
    A = L2 + a*Lz@Lz + b*(Lp@Lm + Lm@Lp)
    print(a, b, np.allclose(A@Lx@Lx, Lx@Lx@A))  # True only for a = 2b
```

### Sources
- [Lesson: Angular momentum and spin](/lessons/angular-momentum-and-spin)
- [Ladder operator](https://en.wikipedia.org/wiki/Ladder_operator)

## Q27 | mcq | Optics · Young's double slit | d | m=3 neg=1 part=B
In Young's experiment the screen is $D = 150\ \text{cm}$ from the slits, and the second bright fringe is at point $P$. By how little must $D$ change so that $P$ becomes dark?
- 80 cm
- 20 cm
- 50 cm
- 30 cm

### Method 1: Shortcut, keep $y$ fixed, change the order
1. Bright fringes sit at $y = n\lambda D/d$, dark ones at $y = (m + \tfrac12)\lambda D/d$. At $P$: $y = 2\lambda(150)/d$.
2. For $P$ to be dark with a new distance $D'$: $(m + \tfrac12)D' = 300\ \text{cm}$.
3. $m = 1$: $D' = 200$ (change 50 cm). $m = 2$: $D' = 120$ (change 30 cm). Larger $m$ moves further away.
4. The smallest change is 30 cm (move the screen closer). **Answer (d).**

### Check it by computer
```python
print(min(abs(300/(m + 0.5) - 150) for m in range(0, 20)))  # 30.0
```

### Sources
- [Lesson: Optics, rays and waves](/lessons/optics-ray-and-wave)
- [Double-slit experiment](https://en.wikipedia.org/wiki/Double-slit_experiment)

## Q28 | mcq | Quantum mechanics · momentum representation | a | m=3 neg=1 part=B
Which Hamiltonian, written in the momentum representation, describes a 1D harmonic oscillator of mass $m$, frequency $\omega$, with the potential minimum at $x = a$?
- $-\dfrac{\hbar^2}{2}m\omega^2\dfrac{\partial^2}{\partial p^2} + \dfrac{p^2}{2m} + \dfrac12m\omega^2a^2 - i\hbar m\omega^2a\dfrac{\partial}{\partial p}$
- $-\dfrac{\hbar^2}{2}m\omega^2\dfrac{\partial^2}{\partial p^2} + \dfrac{p^2}{2m} + \dfrac12m\omega^2a^2$
- $-\dfrac{\hbar^2}{2m}\dfrac{\partial^2}{\partial p^2} + \dfrac12m\omega^2(p - a)^2$
- $-\dfrac{\hbar^2}{2}m\omega^2\dfrac{\partial^2}{\partial p^2} + \dfrac{p^2}{2m} + \dfrac12m\omega^2a^2 + i\hbar m\omega^2a\dfrac{\partial}{\partial p}$

### Method 1: Shortcut, $\hat x = i\hbar\,\partial/\partial p$
1. $H = \dfrac{p^2}{2m} + \dfrac12m\omega^2(\hat x - a)^2 = \dfrac{p^2}{2m} + \dfrac12m\omega^2(\hat x^2 - 2a\hat x + a^2)$.
2. In momentum space $\hat x = i\hbar\,\partial_p$, so $\hat x^2 = -\hbar^2\partial_p^2$ and $-2a\hat x = -2ai\hbar\,\partial_p$.
3. $H = -\dfrac{\hbar^2}{2}m\omega^2\partial_p^2 + \dfrac{p^2}{2m} + \dfrac12m\omega^2a^2 - i\hbar m\omega^2a\,\partial_p$. **Answer (a).**
4. (b) drops the cross term, (d) has its sign wrong (that would be $\hat x = -i\hbar\partial_p$), and (c) mixes up $x$ and $p$.

### Sources
- [Lesson: The quantum harmonic oscillator](/lessons/harmonic-oscillator-quantum)
- [Position and momentum spaces](https://en.wikipedia.org/wiki/Position_and_momentum_spaces)

## Q29 | mcq | Statistical physics · counting boson states | c | m=3 neg=1 part=B
Two identical bosons in a 1D harmonic oscillator of frequency $\omega$ have total energy $E = 100\hbar\omega$. What is the entropy of this state?
- $k_B\ln 198$
- $k_B\ln 100$
- $k_B\ln 50$
- $k_B\ln 99$

### Method 1: Shortcut, count unordered pairs
1. Each boson has energy $(n + \tfrac12)\hbar\omega$, so $n_1 + n_2 + 1 = 100$, i.e. $n_1 + n_2 = 99$.
2. Identical bosons: only the unordered pair $\{n_1, n_2\}$ counts. With $n_1 \le n_2$, $n_1 = 0, 1, \dots, 49$: 50 states (99 is odd, so $n_1 = n_2$ is impossible).
3. $S = k_B\ln\Omega = k_B\ln 50$. **Answer (c).**
4. 100 counts ordered pairs (distinguishable particles), 99 forgets the zero-point energy, 198 doubles again.

### Check it by computer
```python
print(len({tuple(sorted((a, 99 - a))) for a in range(100)}))  # 50
```

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Bose–Einstein statistics](https://en.wikipedia.org/wiki/Bose%E2%80%93Einstein_statistics)

## Q30 | mcq | Electronics · comparator with diodes | d | m=3 neg=1 part=B
A sine wave $V_{in}$ (zero crossings at $t_0, t_1, \dots, t_5$, positive between $t_0$ and $t_1$) drives the + input of an op-amp whose − input is grounded. The op-amp output goes through a series diode (pointing towards $V_{out}$) to the output node; a second diode runs from ground to the output node (also pointing towards it). What is the output waveform?
- The same sine wave
- Half-wave rectified sine: positive humps between $t_0$–$t_1$, $t_2$–$t_3$, $t_4$–$t_5$, zero otherwise
- A square wave switching between a positive and a negative level at every crossing
- Rectangular pulses: a constant positive level from $t_0$ to $t_1$, $t_2$ to $t_3$, $t_4$ to $t_5$, zero in between

### Method 1: Shortcut, comparator then rectifier
1. With the − input grounded and no feedback to it, the op-amp is a zero-crossing comparator: output $+V_{sat}$ while $V_{in} > 0$, $-V_{sat}$ while $V_{in} < 0$.
2. The series diode passes only the positive level; when the op-amp output is negative it blocks, and the second diode holds the output node near 0.
3. So $V_{out}$ is a flat positive pulse during each positive half-cycle and about zero otherwise. **Answer (d).**
4. (a) and (b) would need negative feedback (a follower or precision rectifier); (c) ignores the diodes.

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [Zero-crossing detector (comparator)](https://en.wikipedia.org/wiki/Comparator)

## Q31 | num | Electronics · transistor biasing | 100 | m=3 part=C
In the circuit, $V_{CC} = 10\ \text{V}$ feeds the base of an NPN transistor through $R_B = 1\ \text{M}\Omega$ and the collector through $R_C = 10\ \text{k}\Omega$; the emitter is grounded. It is given that $V_{CE} = V_{BE}$. Find the current gain $\beta$.

### Method 1: Shortcut, both resistors carry the same voltage
1. Base current: $I_B = \dfrac{V_{CC} - V_{BE}}{R_B}$. Collector current: $I_C = \dfrac{V_{CC} - V_{CE}}{R_C}$.
2. With $V_{CE} = V_{BE}$ the numerators are equal, so $\beta = \dfrac{I_C}{I_B} = \dfrac{R_B}{R_C} = \dfrac{10^6}{10^4} = 100$. **Answer 100.**

### Method 2: Put in numbers
1. Take $V_{BE} = 0.7\ \text{V}$: $I_B = 9.3\ \mu\text{A}$ and $I_C = 0.93\ \text{mA}$.
2. $I_C/I_B = 100$; the value of $V_{BE}$ cancels, as Method 1 showed.

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [Bipolar junction transistor](https://en.wikipedia.org/wiki/Bipolar_junction_transistor)

## Q32 | num | Gravitation · Kepler's third law | 216 | m=3 part=C
Three planets go round a star on coplanar circular orbits of radii $R$, $4R$ and $9R$. The innermost has a period of 1 year. At some moment the star and all three planets lie on a line (in the same configuration). Ignoring the star's motion, after how many years does the same aligned configuration first return?

### Method 1: Shortcut, periods 1, 8, 27
1. Kepler: $T \propto R^{3/2}$, so the periods are $1$, $4^{3/2} = 8$ and $9^{3/2} = 27$ years.
2. The configuration repeats when the angles of planets 2 and 3 relative to planet 1 both return: $t\left(1 - \tfrac18\right)$ and $t\left(1 - \tfrac1{27}\right)$ must be whole numbers.
3. $\tfrac{7t}{8} \in \mathbb Z$ needs $8 \mid t$; $\tfrac{26t}{27} \in \mathbb Z$ needs $27 \mid t$. The least is $t = 216$. **Answer 216.**

### Method 2: Every planet back at its start
1. At $t = 216$ each planet has made a whole number of orbits (216, 27, 8), so the picture is exactly the same.
2. A smaller time would need $8 \mid t$ and $27 \mid t$ from step 2 above, and $\operatorname{lcm}(8, 27) = 216$.

### Check it by computer
```python
from fractions import Fraction as F
print(next(t for t in range(1, 1000) if (F(7, 8)*t).denominator == 1 and (F(26, 27)*t).denominator == 1))  # 216
```

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Kepler's laws of planetary motion](https://en.wikipedia.org/wiki/Kepler%27s_laws_of_planetary_motion)

## Q33 | num | Quantum mechanics · successive measurements | 32 | m=3 part=C
In a two-state system, non-commuting Hermitian $A$ and $B$ have eigenstates $|\psi_A^i\rangle$ and $|\psi_B^i\rangle$ ($i = 1, 2$), with $|\psi_A^1\rangle = \tfrac{1}{\sqrt5}|\psi_B^1\rangle + \tfrac{2}{\sqrt5}|\psi_B^2\rangle$ and $|\psi_B^1\rangle = \tfrac{1}{\sqrt5}|\psi_A^1\rangle - \tfrac{2}{\sqrt5}|\psi_A^2\rangle$. The system is in $|\psi_A^2\rangle$; $B$ is measured, and then we ask for the state $|\psi_A^1\rangle$. What is the probability, in percent?

### Method 1: Shortcut, add the two routes
1. $|\langle\psi_B^1|\psi_A^2\rangle|^2 = \tfrac45$, so $|\langle\psi_B^2|\psi_A^2\rangle|^2 = \tfrac15$.
2. From $|\psi_B^1\rangle$ the chance of $|\psi_A^1\rangle$ is $\tfrac15$; from $|\psi_B^2\rangle$ it is $\tfrac45$.
3. Total: $\tfrac45\cdot\tfrac15 + \tfrac15\cdot\tfrac45 = \tfrac{8}{25} = 32\%$. **Answer 32.**

### Check it by computer
```python
import numpy as np
A1 = np.array([1, 0]); A2 = np.array([0, 1])
B1 = np.array([1, -2])/np.sqrt(5); B2 = np.array([2, 1])/np.sqrt(5)
print(100*sum(abs(B@A2)**2 * abs(A1@B)**2 for B in (B1, B2)))  # 32.0
```

### Sources
- [Lesson: Angular momentum and spin](/lessons/angular-momentum-and-spin)
- [Born rule](https://en.wikipedia.org/wiki/Born_rule)

## Q34 | num | Special relativity · constant force | 2 | m=3 part=C
A particle of rest mass $m_0$ starts from rest and feels a constant force $m_0g$ along $y$, so $dp/dt = m_0g$ with relativistic momentum $p$. If $y\left(t = \sqrt8\,c/g\right) = n\,c^2/g$, find $n$.

### Method 1: Shortcut, hyperbolic motion
1. $p = m_0gt$, and $v = \dfrac{p/m_0}{\sqrt{1 + p^2/(m_0c)^2}} = \dfrac{gt}{\sqrt{1 + (gt/c)^2}}$.
2. Integrate: $y = \dfrac{c^2}{g}\left(\sqrt{1 + (gt/c)^2} - 1\right)$.
3. At $gt/c = \sqrt8$: $y = \dfrac{c^2}{g}(3 - 1) = 2\dfrac{c^2}{g}$. **Answer 2.**

### Check it by computer
```python
from scipy.integrate import quad
import numpy as np
print(quad(lambda s: s/np.sqrt(1 + s**2), 0, np.sqrt(8))[0])  # 2.0 (units c = g = 1)
```

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Hyperbolic motion (relativity)](https://en.wikipedia.org/wiki/Hyperbolic_motion_(relativity))

## Q35 | num | Quantum mechanics · spin exchange | 75 | m=3 part=C
Two spin-1/2 particles are in $|\uparrow\downarrow\rangle$ for $t < 0$. At $t = 0$ the interaction $\hat H = C\,\hat S^{(1)}\cdot\hat S^{(2)}$ is switched on. What is the probability (in percent) of finding $|\downarrow\uparrow\rangle$ at $t = \dfrac{2\pi}{3C\hbar}$?

### Method 1: Shortcut, triplet and singlet beat
1. $|\uparrow\downarrow\rangle = \tfrac{1}{\sqrt2}(|T_0\rangle + |S\rangle)$, with energies $\tfrac{C\hbar^2}{4}$ (triplet) and $-\tfrac{3C\hbar^2}{4}$ (singlet). The gap is $\Delta E = C\hbar^2$.
2. The amplitude for $|\downarrow\uparrow\rangle = \tfrac{1}{\sqrt2}(|T_0\rangle - |S\rangle)$ is $\tfrac12\left(e^{-iE_Tt/\hbar} - e^{-iE_St/\hbar}\right)$, so $P = \sin^2\left(\dfrac{\Delta E\,t}{2\hbar}\right) = \sin^2\left(\dfrac{C\hbar t}{2}\right)$.
3. At $t = \dfrac{2\pi}{3C\hbar}$: $P = \sin^2(\pi/3) = \tfrac34 = 75\%$. **Answer 75.**

### Check it by computer
```python
import numpy as np
from scipy.linalg import expm
sx = np.array([[0, 1], [1, 0]])/2; sy = np.array([[0, -1j], [1j, 0]])/2; sz = np.diag([1, -1])/2
H = sum(np.kron(s, s) for s in (sx, sy, sz))  # C = hbar = 1
psi = expm(-1j*H*2*np.pi/3) @ np.array([0, 1, 0, 0])
print(100*abs(psi[2])**2)  # 75.0
```

### Sources
- [Lesson: Angular momentum and spin](/lessons/angular-momentum-and-spin)
- [Singlet state](https://en.wikipedia.org/wiki/Singlet_state)

## Q36 | num | Classical mechanics · action on the true path | 48 | m=3 part=C
The action is $S = \displaystyle\int_0^2\left[\left(\frac{dx}{dt}\right)^2 + 6x\right]dt$ with $x(0) = 0$ and $x(2) = 6$. Find $S$ on the extremal path.

### Method 1: Shortcut, solve Euler–Lagrange
1. With $L = \dot x^2 + 6x$: $\dfrac{d}{dt}(2\dot x) = 6$, so $\ddot x = 3$ and $x = \tfrac32t^2 + at + b$.
2. $x(0) = 0$ gives $b = 0$; $x(2) = 6 + 2a = 6$ gives $a = 0$. So $x = \tfrac32t^2$, $\dot x = 3t$.
3. $S = \int_0^2 (9t^2 + 9t^2)\,dt = 18\cdot\tfrac{8}{3} = 48$. **Answer 48.**

### Check it by computer
```python
import sympy as sp
t = sp.symbols('t'); x = sp.Rational(3, 2)*t**2
print(sp.integrate(sp.diff(x, t)**2 + 6*x, (t, 0, 2)))  # 48
```

### Sources
- [Lesson: Lagrangian and Hamiltonian mechanics](/lessons/lagrangian-hamiltonian-mechanics)
- [Principle of least action](https://en.wikipedia.org/wiki/Stationary-action_principle)

## Q37 | num | Probability · Bayes' theorem | 33 | m=3 part=C
A test detects an infection with probability 0.9999, gives a false positive for 0.02% of healthy people, and 1 person in 10,000 is infected. What percentage of people who test positive are actually infected (nearest whole number)?

### Method 1: Shortcut, count 10,000 people
1. Out of $10^4$ people: about 1 infected (tests positive), and $9999\times0.0002 \approx 2$ false positives.
2. So about 1 in 3 positives is infected: $33\%$. **Answer 33.**

### Method 2: Bayes' formula
1. $P(I \mid +) = \dfrac{0.9999\times10^{-4}}{0.9999\times10^{-4} + 2\times10^{-4}\times0.9999} = \dfrac{1}{3}$.
2. That is $33.3\%$, which rounds to 33.

### Check it by computer
```python
p = 0.9999e-4/(0.9999e-4 + 2e-4*(1 - 1e-4))
print(100*p)  # 33.33...
```

### Sources
- [Lesson: Conditional probability and Bayes' theorem](/lessons/conditional-probability-bayes)
- [Base rate fallacy](https://en.wikipedia.org/wiki/Base_rate_fallacy)

## Q38 | num | Classical mechanics · Euler–Lagrange equation | 12 | m=3 part=C
For $L = 10\dot x^2 + 6\dot xt^2 + \alpha xt$, with $x(0) = 0.5$ and $\dot x(0) = 0.5$, find $\alpha$ so that the motion is $x(t) = \dfrac{t + 1}{2}$.

### Method 1: Shortcut, plug the path into the equation
1. Euler–Lagrange: $\dfrac{d}{dt}(20\dot x + 6t^2) = \alpha t$, i.e. $20\ddot x + 12t = \alpha t$.
2. For $x = (t + 1)/2$, $\ddot x = 0$, so $12t = \alpha t$ for all $t$ and $\alpha = 12$. **Answer 12.**
3. The path also meets the starting values: $x(0) = 0.5$, $\dot x(0) = 0.5$.

### Sources
- [Lesson: Lagrangian and Hamiltonian mechanics](/lessons/lagrangian-hamiltonian-mechanics)
- [Euler–Lagrange equation](https://en.wikipedia.org/wiki/Euler%E2%80%93Lagrange_equation)

## Q39 | num | Electromagnetism · current between spheres | 20 | m=3 part=C
Two concentric conducting spheres of radii 4 m and 5 m have a medium of conductivity $\sigma$ between them. With potential difference $V$ a current $I$ flows. Find $\dfrac{I}{4\pi\sigma V}$ in metres.

### Method 1: Shortcut, resistance of a spherical shell
1. Shells in series: $R = \displaystyle\int_a^b\frac{dr}{\sigma\,4\pi r^2} = \frac{1}{4\pi\sigma}\left(\frac1a - \frac1b\right)$.
2. $\dfrac{I}{4\pi\sigma V} = \dfrac{1}{4\pi\sigma R} = \dfrac{1}{1/4 - 1/5} = \dfrac{1}{0.05} = 20\ \text{m}$. **Answer 20.**

### Method 2: Gauss's law
1. $\vec J = \sigma\vec E$ and $I = 4\pi r^2 J$, so $E = \dfrac{I}{4\pi\sigma r^2}$.
2. $V = \int_4^5 E\,dr = \dfrac{I}{4\pi\sigma}\left(\tfrac14 - \tfrac15\right)$, giving the same 20.

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Electrical resistivity and conductivity](https://en.wikipedia.org/wiki/Electrical_resistivity_and_conductivity)

## Q40 | num | Optics · Newton's rings | 1.5..1.6 | m=3 part=C
A biconvex lens (diameter 20 cm, maximum thickness 60 µm) rests on a flat mirror and is lit normally with 600 nm light, giving Newton's rings. When the air gap is filled with a liquid, the fringe separation drops by 20%. Find the refractive index of the liquid.

### Method 1: Shortcut, ring radius goes as $1/\sqrt\mu$
1. Dark rings: $r_n^2 = n\lambda R/\mu$, so every radius, and every gap between rings, scales as $1/\sqrt\mu$.
2. The separation becomes 0.8 of the old: $1/\sqrt\mu = 0.8$, so $\mu = 1/0.64 = 1.5625$. **Answer 1.56 (key range 1.5 to 1.6).**
3. The lens size and thickness only fix $R$ (about 167 m); they cancel in the ratio.

### Check it by computer
```python
print(1/0.8**2)  # 1.5625
```

### Sources
- [Lesson: Optics, rays and waves](/lessons/optics-ray-and-wave)
- [Newton's rings](https://en.wikipedia.org/wiki/Newton%27s_rings)
