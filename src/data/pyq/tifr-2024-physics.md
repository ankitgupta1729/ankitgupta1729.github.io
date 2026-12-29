---
id: tifr-2024-physics
exam: tifr
year: 2024
subject: Physics
title: TIFR GS 2024, Physics (PhD)
paper: https://www.tifr.res.in/academics/docs/past_QP/GS2024_QP_Phys_PhD.pdf
source: official
status: verified
key: TIFR's posted paper is its answer key, with the correct choice of every question marked in colour; every answer here follows it.
marking: 40 multiple-choice questions with four options each, one per page. Section A has 25 questions on general physics and mathematics, Section C has 15 harder ones. The posted paper does not print the marks; see TIFR's exam instructions for the scheme.
notes: This is the PhD paper. TIFR's posted paper records two fixes from an earlier version: an arrow in the A15 figure and the marked key of C5. In C4 the printed options all lack a factor 1/L² in the kinetic term; it does not change which option is right. The posted key lists the right option first in nearly every question, so the options here are shown in a fixed shuffled order; the letters in the solutions follow this order. Questions are restated in our own words, and figures are described in words; open the official PDF for the exact wording and drawings.
---

## A1 | mcq | Geometry · nets of an octahedron | b | part=A
A regular octahedron has eight equilateral-triangle faces, four meeting at each of its six corners. Which flat sheet, cut along its outline and folded along the drawn lines, closes up into a regular octahedron? All four sheets are made of eight triangles.
- A square with both diagonals drawn, with a triangle on each of its four sides (all eight pieces are right-angled isosceles triangles)
- Three rows of a triangle grid: two triangles side by side on top (offset to the left), then a row of three, then a row of three directly below it
- A straight slanted strip of eight equilateral triangles, alternately pointing down and up
- A regular hexagon of six triangles around one central point, with one extra triangle on its top edge and one on its bottom edge

### Method 1: Shortcut, count the triangles at each corner
1. At every corner of the octahedron exactly four faces meet, so no point of a good net can have more than four triangles around it, and the faces must be equilateral.
2. Sheet (a) is made of right-angled triangles, not equilateral ones, so it cannot give a regular octahedron.
3. Sheet (d) has six triangles meeting at its centre. Six faces never meet at one corner of the octahedron, so (d) fails.
4. Sheet (c), the straight strip, wraps once round the solid's "waist" after six triangles; the seventh and eighth land on faces already covered, leaving the two opposite caps open.
5. Sheet (b) is one of the 11 genuine nets of the octahedron. **Answer (b).**

### Method 2: Label the faces by sign patterns
1. Put the corners at $\pm\hat x, \pm\hat y, \pm\hat z$. Each face has one corner on each axis, so a face is a sign pattern $(\pm,\pm,\pm)$: eight patterns for eight faces.
2. Rolling across an edge swaps exactly one corner for the opposite one on the same axis, so it flips one sign.
3. On a triangle grid, give each grid point one of three "axis colours" so that every small triangle has one of each. Unfold a sheet triangle by triangle and flip the sign of the colour of each new point.
4. A sheet folds into the octahedron exactly when its eight triangles get eight different sign patterns. The computer check below does this: sheet (b) gives all eight patterns, the strip (c) repeats some.

### Check it by computer
```python
def colour(p):                      # 3-colouring of the triangle grid
    x, k = p
    return ((x - k)//2 - k) % 3
def folds(tris):
    tris = [frozenset(t) for t in tris]
    face, todo = {tris[0]: (1, 1, 1)}, [tris[0]]
    while todo:
        t = todo.pop()
        for u in tris:
            if u not in face and len(t & u) == 2:
                f = list(face[t]); f[colour(next(iter(u - t)))] *= -1
                face[u] = tuple(f); todo.append(u)
    return len(set(face.values())) == 8
a = [[(0,0),(2,0),(1,1)], [(1,1),(3,1),(2,0)], [(1,1),(3,1),(2,2)], [(2,2),(4,2),(3,1)],
     [(3,1),(5,1),(4,2)], [(1,3),(3,3),(2,2)], [(2,2),(4,2),(3,3)], [(3,3),(5,3),(4,2)]]
b = [t for k in range(4) for t in ([(k,k),(k+2,k),(k+1,k+1)], [(k+1,k+1),(k+3,k+1),(k+2,k)])]
print("sheet a folds:", folds(a), " strip b folds:", folds(b))   # True, False
```

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)
- [Wolfram MathWorld: Octahedron (its 11 nets)](https://mathworld.wolfram.com/Octahedron.html)

## A2 | mcq | Vector calculus · gradient and tangent planes | a | part=A
The surface $2x^3z + 4y^2z + 3z^2 = 81$ passes through the point $(x,y,z) = (1,2,3)$. Which vector is tangent to the surface at that point?
- $2\hat i - 3\hat j + 3\hat k$
- $-3\hat i + 2\hat j + 6\hat k$
- $-3\hat i - 2\hat j + 6\hat k$
- $18\hat i + 48\hat j + 36\hat k$

### Method 1: Shortcut, tangent means perpendicular to the gradient
1. Check the point lies on the surface: $2(1)(3) + 4(4)(3) + 3(9) = 6 + 48 + 27 = 81$. Good.
2. The normal is $\nabla F = (6x^2z,\; 8yz,\; 2x^3 + 4y^2 + 6z) = (18, 48, 36)$ at $(1,2,3)$.
3. A tangent vector has zero dot product with the normal. For (a): $18(2) + 48(-3) + 36(3) = 36 - 144 + 108 = 0$. **Answer (a).**

### Method 2: Why the others fail
1. (d) is the normal itself, the opposite of tangent.
2. (b): $-54 + 96 + 216 = 258 \ne 0$. (c): $-54 - 96 + 216 = 66 \ne 0$. Neither lies in the tangent plane.

### Check it by computer
```python
import numpy as np
n = np.array([6*1*3, 8*2*3, 2*1 + 4*4 + 6*3])
for name, v in zip("abcd", [(2,-3,3), (18,48,36), (-3,2,6), (-3,-2,6)]):
    print(name, n @ np.array(v))   # only (a) gives 0
```

### Sources
- [Lesson: Maxima and minima (gradients)](/lessons/maxima-and-minima)
- [Wikipedia: Tangent space of a level surface](https://en.wikipedia.org/wiki/Implicit_surface)

## A3 | mcq | Differential equations · phase curves | c | part=A
Two quantities obey $\dfrac{dx}{dt} = a\,y(t)$ and $\dfrac{dy}{dt} = a$, with $a$ a positive constant. The solutions trace a family of curves in the $xy$ plane. What kind of curves are they?
- Hyperbolas
- Circles
- Parabolas
- Ellipses

### Method 1: Shortcut, divide the two equations
1. Dividing removes time: $\dfrac{dx}{dy} = \dfrac{a y}{a} = y$.
2. Integrate: $x = \tfrac12 y^2 + C$.
3. Each constant $C$ gives a parabola opening along $+x$. **Answer (c).**

### Method 2: Solve in time
1. $y = at + y_0$, a straight-line growth.
2. Then $\dot x = a(at + y_0)$, so $x = \tfrac12 a^2 t^2 + a y_0 t + x_0$: quadratic in $t$ while $y$ is linear in $t$, which is the parametric form of a parabola.
3. Circles and ellipses need a closed, periodic motion; hyperbolas need $x^2 - y^2$ type invariants. None appear here.

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Wikipedia: Phase portrait](https://en.wikipedia.org/wiki/Phase_portrait)

## A4 | mcq | Mechanics · springs in series and parallel | a | part=A
Two identical springs A (constant $k_A$) run from a wall to a common knot, one above and one below the horizontal, each making angle $\theta = \pi/3$ with the wall. From the knot a spring B (constant $k_B$) runs horizontally to a mass $m$. All springs are relaxed in this position. The mass is pulled a small distance horizontally and released (no gravity, no friction). What is the angular frequency of small oscillations?
- $\sqrt{3k_Ak_B/[m(2k_B + 3k_A)]}$
- $\sqrt{\sqrt3\,k_Ak_B/[m(k_B + \sqrt3\,k_A)]}$
- $\sqrt{2k_Ak_B/[m(k_B + 2k_A)]}$
- $\sqrt{k_Ak_B/[m(k_B + k_A)]}$

### Method 1: Shortcut, effective stiffness of the V, then series with B
1. Each A spring makes $\pi/3$ with the wall, so $\pi/6$ with the horizontal. If the knot moves a small $x$ horizontally, each A stretches by $x\cos(\pi/6) = \tfrac{\sqrt3}{2}x$.
2. Its tension's horizontal part is $k_A\tfrac{\sqrt3}{2}x\cdot\tfrac{\sqrt3}{2} = \tfrac34 k_A x$; the vertical parts of the two A springs cancel. Two of them give $k_V = \tfrac32 k_A$.
3. The massless knot passes the same force through B, so the V and B are in series: $k = \dfrac{k_V k_B}{k_V + k_B} = \dfrac{3k_Ak_B}{3k_A + 2k_B}$.
4. $\omega = \sqrt{k/m} = \sqrt{3k_Ak_B/[m(2k_B + 3k_A)]}$. **Answer (a).**

### Method 2: Why the others fail
1. (d) treats the V as a single spring $k_A$, ignoring that there are two and that they pull at an angle.
2. (c) counts two springs but forgets the $\cos^2(\pi/6) = 3/4$ factor; (b) uses $\cos$ instead of $\cos^2$ and the wrong angle.

### Check it by computer
```python
import sympy as sp
kA, kB, m, x = sp.symbols('k_A k_B m x', positive=True)
kV = 2*kA*sp.cos(sp.pi/6)**2
k = sp.simplify(kV*kB/(kV + kB))
print(sp.simplify(k - 3*kA*kB/(3*kA + 2*kB)))   # 0
```

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Wikipedia: Series and parallel springs](https://en.wikipedia.org/wiki/Series_and_parallel_springs)

## A5 | mcq | Mechanics · linear air drag | d | part=A
An object of mass $m$ falls from rest at $t = 0$. Besides gravity it feels a drag force $bv$ opposite its velocity. How far has it fallen at time $t = m/b$?
- $\dfrac{m^2g}{b^2}\left(2 - \dfrac1e\right)$
- $\dfrac{m^2g}{b^2}(e - 1)$
- $\dfrac{m^2g}{b^2}\left(1 - \dfrac1e\right)$
- $\dfrac{m^2g}{b^2}\cdot\dfrac1e$

### Method 1: Shortcut, use the time constant $\tau = m/b$
1. $m\dot v = mg - bv$ gives $v = g\tau(1 - e^{-t/\tau})$ with $\tau = m/b$.
2. Integrate: $x = g\tau t - g\tau^2(1 - e^{-t/\tau})$.
3. At $t = \tau$: $x = g\tau^2 - g\tau^2(1 - e^{-1}) = g\tau^2/e = \dfrac{m^2g}{b^2}\cdot\dfrac1e$. **Answer (d).**

### Method 2: Sanity checks on the options
1. Without drag the fall in time $\tau$ would be $\tfrac12 g\tau^2$, and drag can only reduce it. So the answer must be below $0.5\,g\tau^2$.
2. (d) gives $0.368\,g\tau^2$; (c) $0.632$, (b) $1.718$ and (a) $1.632$ all exceed the drag-free value.

### Check it by computer
```python
import numpy as np
from scipy.integrate import solve_ivp
m, b, g = 2.0, 0.5, 9.8
sol = solve_ivp(lambda t, s: [s[1], g - b*s[1]/m], [0, m/b], [0, 0], rtol=1e-10)
print(sol.y[0, -1], m**2*g/b**2/np.e)   # equal
```

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Wikipedia: Drag (physics), linear drag](https://en.wikipedia.org/wiki/Drag_(physics))

## A6 | mcq | Mechanics · equilibrium of a disc | c | part=A
A frictionless disc of mass $m$ rests on the edges A and B of two platforms at equal height, with a gap between them. The line from the disc's centre C to A makes angle $\pi/3$ with the vertical (and by symmetry so does CB). What force does edge A exert on the disc?
- $mg/2$
- $mg/\sqrt3$
- $mg$
- $mg\sqrt3/2$

### Method 1: Shortcut, balance the vertical components
1. With no friction, each edge pushes along the line from the contact point to the centre, at $\pi/3$ to the vertical.
2. The horizontal parts of the two pushes cancel by symmetry. The vertical parts hold up the weight: $2N\cos(\pi/3) = mg$.
3. $\cos(\pi/3) = \tfrac12$, so $N = mg$. **Answer (c).**

### Method 2: Why the others fail
1. (a) $mg/2$ is what each edge would give if the pushes were vertical; tilted pushes must be larger.
2. (b) and (d) use $\tan$ or $\sin$ of the angle instead of $\cos$ in the vertical balance.

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Wikipedia: Mechanical equilibrium](https://en.wikipedia.org/wiki/Mechanical_equilibrium)

## A7 | mcq | Quantum mechanics · half oscillator | a | part=A
A particle of mass $m$ moves in one dimension in $V(x) = \tfrac12 kx^2$ for $x > 0$ and $V = \infty$ for $x \le 0$. What is its quantum ground-state energy?
- $\tfrac32\hbar\sqrt{k/m}$
- $\tfrac12\hbar\sqrt{k/m}$
- $\tfrac52\hbar\sqrt{k/m}$
- $\hbar\sqrt{k/m}$

### Method 1: Shortcut, keep only the odd oscillator states
1. The wall forces $\psi(0) = 0$. For $x > 0$ the equation is the ordinary oscillator's, so allowed states are full-oscillator states that vanish at the origin: the odd ones, $n = 1, 3, 5, \dots$
2. The lowest odd state is $n = 1$, with $E = (1 + \tfrac12)\hbar\omega$, $\omega = \sqrt{k/m}$.
3. $E_0 = \tfrac32\hbar\sqrt{k/m}$. **Answer (a).**

### Method 2: Why the others fail
1. (b) is the full oscillator's ground state; its Gaussian is not zero at $x = 0$, so the wall rules it out.
2. (d) is not an oscillator level at all. (c), $\tfrac52\hbar\omega$, is the full oscillator's $n = 2$ level, an even state, so the wall removes it too. The half oscillator's levels are $\tfrac32, \tfrac72, \tfrac{11}{2}, \dots$ times $\hbar\omega$.

### Sources
- [Lesson: The quantum harmonic oscillator](/lessons/harmonic-oscillator-quantum)
- [Wikipedia: Quantum harmonic oscillator](https://en.wikipedia.org/wiki/Quantum_harmonic_oscillator)

## A8 | mcq | Quantum mechanics · oscillator eigenfunctions | b | part=A
In units with $m = \hbar = \omega = 1$, a harmonic-oscillator eigenfunction (not normalised) is $\psi_a = (2x^3 - 3x)e^{-x^2/2}$. Which pair of other (unnormalised) eigenfunctions are closest to it in energy?
- $(2x^2 - 1)e^{-x^2/2}$ and $(4x^5 + 20x^3 + 15x)e^{-x^2/2}$
- $(2x^2 - 1)e^{-x^2/2}$ and $(4x^4 - 12x^2 + 3)e^{-x^2/2}$
- $x\,e^{-x^2/2}$ and $(4x^5 - 20x^3 + 15x)e^{-x^2/2}$
- $e^{-x^2/2}$ and $(2x^2 - 1)e^{-x^2/2}$

### Method 1: Shortcut, read off $n$ from the highest power
1. Eigenfunctions are $H_n(x)e^{-x^2/2}$ with energy $n + \tfrac12$, and $H_n$ has degree $n$. $\psi_a$ has degree 3, so $n = 3$ ($H_3 = 8x^3 - 12x = 4(2x^3 - 3x)$).
2. The nearest levels are $n = 2$ and $n = 4$: $H_2 = 4x^2 - 2 \propto 2x^2 - 1$ and $H_4 = 16x^4 - 48x^2 + 12 \propto 4x^4 - 12x^2 + 3$.
3. That is pair (b). **Answer (b).**

### Method 2: Why the others fail
1. (d) is $n = 0$ and $n = 2$; $n = 0$ is two levels away.
2. (c) is $n = 1$ and $n = 5$, both two levels away.
3. In (a), $4x^5 + 20x^3 + 15x$ is not a Hermite polynomial (the true $H_5 \propto 4x^5 - 20x^3 + 15x$), so it is not an eigenfunction at all.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
for n in range(6):
    print(n, sp.expand(sp.hermite(n, x)))
# H3 = 8x^3-12x, H2 = 4x^2-2, H4 = 16x^4-48x^2+12
```

### Sources
- [Lesson: The quantum harmonic oscillator](/lessons/harmonic-oscillator-quantum)
- [Wikipedia: Hermite polynomials](https://en.wikipedia.org/wiki/Hermite_polynomials)

## A9 | mcq | Quantum mechanics · angular momentum | c | part=A
A particle's normalised wavefunction is $\psi(x,y,z) = \dfrac{\alpha^{5/2}}{\sqrt\pi}\,z\,e^{-\alpha\sqrt{x^2+y^2+z^2}}$. What are its orbital quantum number $\ell$, the value of $L^2$ and the value of $L_z$?
- $2;\ 6\hbar^2;\ 0$
- $0;\ 0;\ 0$
- $1;\ 2\hbar^2;\ 0$
- $1;\ 2\hbar^2;\ \hbar$

### Method 1: Shortcut, $z = r\cos\theta$
1. Write $\psi = \dfrac{\alpha^{5/2}}{\sqrt\pi}\,r e^{-\alpha r}\cos\theta$. The angle part $\cos\theta$ is $Y_{1,0}$ up to a constant.
2. So $\ell = 1$, $L^2 = \ell(\ell+1)\hbar^2 = 2\hbar^2$, and $m = 0$ gives $L_z = 0$.
3. **Answer (c).** (It is the hydrogen-like $2p_z$ shape.)

### Method 2: Why the others fail
1. (b) would need no angle dependence at all, but $\psi$ changes sign with $z$.
2. (d) would need $e^{i\phi}$, i.e. $x + iy$, not $z$. (a) would need a quadratic angular factor such as $3z^2 - r^2$.

### Sources
- [Lesson: Angular momentum and spin](/lessons/angular-momentum-and-spin)
- [Wikipedia: Spherical harmonics](https://en.wikipedia.org/wiki/Spherical_harmonics)

## A10 | mcq | Electrostatics · force on a charged hemisphere | b | part=A
A thin spherical shell of radius $R$ carries uniform surface charge density $\sigma$. It is cut into two equal hemispheres. What is the electrostatic force between the two halves?
- $\dfrac{\pi}{4}\dfrac{\sigma^2R^2}{\epsilon_0}$
- $\dfrac{\pi}{2}\dfrac{\sigma^2R^2}{\epsilon_0}$
- $\pi\dfrac{\sigma^2R^2}{\epsilon_0}$
- $2\pi\dfrac{\sigma^2R^2}{\epsilon_0}$

### Method 1: Shortcut, outward pressure times the shadow area
1. The field just outside is $\sigma/\epsilon_0$ and inside is $0$; a surface element feels the average, $\sigma/(2\epsilon_0)$, so the outward pressure is $P = \sigma^2/(2\epsilon_0)$.
2. The net force on a hemisphere from a uniform pressure equals $P$ times its projected (flat) area $\pi R^2$.
3. $F = \dfrac{\sigma^2}{2\epsilon_0}\pi R^2 = \dfrac{\pi}{2}\dfrac{\sigma^2R^2}{\epsilon_0}$. **Answer (b).**

### Method 2: Integrate directly
1. Force along the axis: $F = \int P\cos\theta\,dA = \dfrac{\sigma^2}{2\epsilon_0}\int_0^{\pi/2} \cos\theta \cdot 2\pi R^2\sin\theta\,d\theta$.
2. The integral of $\sin\theta\cos\theta$ from $0$ to $\pi/2$ is $\tfrac12$, giving $\dfrac{\pi\sigma^2R^2}{2\epsilon_0}$ again.
3. (c) forgets the factor $\tfrac12$ in the field acting on the surface; (d) also uses the whole sphere's area.

### Check it by computer
```python
import numpy as np
from scipy.integrate import quad
sig, R, e0 = 1.0, 1.0, 1.0
F = quad(lambda t: sig**2/(2*e0)*np.cos(t)*2*np.pi*R**2*np.sin(t), 0, np.pi/2)[0]
print(F, np.pi/2)   # equal
```

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Wikipedia: Maxwell stress tensor](https://en.wikipedia.org/wiki/Maxwell_stress_tensor)

## A11 | mcq | Electrostatics · multipole expansion | d | part=A
Three charges sit on the $z$ axis: $-q$ at $(0,0,d)$, $+\alpha q$ at the origin and $-\beta q$ at $(0,0,-d)$. The numbers $\alpha$ and $\beta$ are chosen so that the monopole and dipole terms of the potential vanish. What is the quadrupole term of the potential at a point $(x, y, 0)$ in the $xy$ plane?
- $\dfrac{q}{2\pi\epsilon_0}\dfrac{d^2}{(x^2+y^2)^{3/2}}$
- $0$
- $\dfrac{q}{4\pi\epsilon_0}\dfrac{1}{(x^2+y^2)^{1/2}}$
- $\dfrac{q}{4\pi\epsilon_0}\dfrac{d^2}{(x^2+y^2)^{3/2}}$

### Method 1: Shortcut, expand the exact potential in the plane
1. No dipole: $\sum q_i z_i = -qd + \beta q d = 0$, so $\beta = 1$. No monopole: $-q + \alpha q - q = 0$, so $\alpha = 2$.
2. In the plane, with $s = \sqrt{x^2+y^2}$, the exact potential is $V = \dfrac{q}{4\pi\epsilon_0}\left(\dfrac{2}{s} - \dfrac{2}{\sqrt{s^2+d^2}}\right)$.
3. For $s \gg d$, $\dfrac{1}{\sqrt{s^2+d^2}} \approx \dfrac1s\left(1 - \dfrac{d^2}{2s^2}\right)$, so $V \approx \dfrac{q}{4\pi\epsilon_0}\dfrac{d^2}{s^3}$, the first surviving (quadrupole) term. **Answer (d).**

### Method 2: Use the quadrupole formula
1. The axial quadrupole moment is $Q_{zz} = \sum q_i(3z_i^2 - r_i^2) = 2(-q)(2d^2) = -4qd^2$.
2. The quadrupole potential is $\dfrac{1}{4\pi\epsilon_0}\dfrac{Q_{zz}}{4r^3}(3\cos^2\theta - 1)$. In the plane $\theta = \pi/2$, so the bracket is $-1$.
3. $V = \dfrac{1}{4\pi\epsilon_0}\dfrac{4qd^2}{4s^3} = \dfrac{q d^2}{4\pi\epsilon_0 s^3}$, the same. (a) is twice this, (b) would need the quadrupole to vanish too, and (c) has monopole form, which is zero by construction.

### Check it by computer
```python
import sympy as sp
s, d = sp.symbols('s d', positive=True)
V = 2/s - 2/sp.sqrt(s**2 + d**2)          # in units of q/(4 pi eps0)
print(sp.series(V, d, 0, 4))              # d**2/s**3 + O(d**4)
```

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Wikipedia: Multipole expansion](https://en.wikipedia.org/wiki/Multipole_expansion)

## A12 | mcq | Gravitation · negative effective mass of bubbles | b | part=A
Two spherical gas bubbles, radii $r_1$ and $r_2$, float in an infinite fluid of density $\rho$; the gas has density $\rho_g < \rho$. Their centres are a distance $R \gg r_1, r_2$ apart and only gravity acts. What happens?
- They move towards each other, with attractive force $F = G(\rho - \rho_g)^2\left(\tfrac{4\pi}{3}\right)\dfrac{r_1^3r_2^3}{R^2}$
- They move towards each other, with attractive force $F = G(\rho - \rho_g)^2\left(\tfrac{4\pi}{3}\right)^2\dfrac{r_1^3r_2^3}{R^2}$
- They move apart, with repulsive force $F = G(\rho - \rho_g)^2\left(\tfrac{4\pi}{3}\right)\dfrac{r_1^3r_2^3}{R^2}$
- They move apart, with repulsive force $F = G(\rho - \rho_g)^2\left(\tfrac{4\pi}{3}\right)^2\dfrac{r_1^3r_2^3}{R^2}$

### Method 1: Shortcut, a bubble is a negative mass
1. A uniform infinite fluid exerts no net pull anywhere, so only the "missing mass" matters. Each bubble acts like a mass $-m_i$ with $m_i = (\rho - \rho_g)\tfrac{4\pi}{3}r_i^3$.
2. Bubble 1's deficit makes a field pointing away from it, of size $Gm_1/R^2$. Bubble 2, with effective mass $-m_2$, feels a force opposite to that field, i.e. towards bubble 1.
3. So they attract, with $F = Gm_1m_2/R^2 = G(\rho-\rho_g)^2\left(\tfrac{4\pi}{3}\right)^2\dfrac{r_1^3r_2^3}{R^2}$. **Answer (b).**

### Method 2: Buoyancy picture
1. Near bubble 1 the fluid is pulled less towards that spot, so the fluid's own pressure field around it acts like an anti-gravity source; the buoyant push on bubble 2 points up that "anti-field", which is towards bubble 1.
2. The product of two negative masses is positive, the same as ordinary attraction. The force must contain each volume once, so $(4\pi/3)^2$ appears; options (a) and (c) carry only one factor and have the wrong dimensions.
3. (d) and (c) get the sign wrong: one bubble alone would be repelled by a normal mass, but two bubbles attract.

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Wikipedia: Buoyancy](https://en.wikipedia.org/wiki/Buoyancy)

## A13 | mcq | Thermodynamics · entropy of mixing water | c | part=A
$M$ kg of water at temperature $T_a$ is mixed, at constant pressure and with no heat lost, with $M$ kg of water at $T_b$. The specific heat at constant pressure is $C_p$. What is the entropy change of the system?
- $\Delta S = MC_p\ln\left\{1 + \dfrac{4T_aT_b}{(T_a - T_b)^2}\right\}$
- $\Delta S = MC_p\ln\left\{\dfrac{T_a + T_b}{\sqrt{T_aT_b}}\right\}$
- $\Delta S = MC_p\ln\left\{1 + \dfrac{(T_a - T_b)^2}{4T_aT_b}\right\}$
- $\Delta S = MC_p\ln\left\{1 - \dfrac{(T_a + T_b)^2}{4T_aT_b}\right\}$

### Method 1: Shortcut, final temperature is the average
1. Equal masses reach $T_f = \tfrac12(T_a + T_b)$.
2. $\Delta S = MC_p\ln\dfrac{T_f}{T_a} + MC_p\ln\dfrac{T_f}{T_b} = MC_p\ln\dfrac{(T_a+T_b)^2}{4T_aT_b}$.
3. Since $(T_a+T_b)^2 = 4T_aT_b + (T_a - T_b)^2$, this is $MC_p\ln\left\{1 + \dfrac{(T_a-T_b)^2}{4T_aT_b}\right\}$. **Answer (c).**

### Method 2: Test with equal temperatures
1. If $T_a = T_b$ nothing happens, so $\Delta S$ must be $0$.
2. (c) gives $\ln 1 = 0$. (d) gives $\ln 0$, undefined. (a) blows up. (b) gives $MC_p\ln 2 \ne 0$.
3. Only (c) survives, and it is positive whenever $T_a \ne T_b$, as the second law demands.

### Sources
- [Lesson: Laws of thermodynamics](/lessons/thermodynamics-laws)
- [Wikipedia: Entropy (classical thermodynamics)](https://en.wikipedia.org/wiki/Entropy_(classical_thermodynamics))

## A14 | mcq | Statistical mechanics · counting arrangements | d | part=A
A string holds 8 beads in a row: $n$ identical red beads and $8 - n$ identical blue ones. All arrangements are equally likely. Replacing one red bead by a blue one changes the entropy from $S$ to $S + k_B\ln 2$. What is $n$?
- 2
- 8
- 4
- 6

### Method 1: Shortcut, the ratio of multiplicities is 2
1. $S = k_B\ln\Omega$ with $\Omega = \binom{8}{n}$. After the swap there are $n - 1$ red beads.
2. We need $\dbinom{8}{n-1}\Big/\dbinom{8}{n} = \dfrac{n}{9-n} = 2$.
3. So $n = 18 - 2n$, giving $n = 6$: $\binom86 = 28 \to \binom85 = 56$. **Answer (d).**

### Method 2: Check the others
1. $n = 2$: $\binom82 = 28 \to \binom81 = 8$, entropy falls.
2. $n = 4$: $70 \to 56$, falls. $n = 8$: $1 \to 8$, rises by $k_B\ln 8$, not $\ln 2$.

### Check it by computer
```python
from math import comb, log
for n in [6, 2, 4, 8]:
    print(n, log(comb(8, n-1)/comb(8, n))/log(2))   # 1.0 only for n = 6
```

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Wikipedia: Boltzmann's entropy formula](https://en.wikipedia.org/wiki/Boltzmann%27s_entropy_formula)

## A15 | mcq | Thermodynamics · state functions on a PV diagram | c | part=A note="TIFR's posted paper says an arrow on segment MN was misdrawn in an earlier version and has been fixed; the question and its answer were not affected."
On a $P$-$V$ diagram, four states form a rectangle: K (high pressure, small volume), L (high pressure, large volume), M (low pressure, small volume) and N (low pressure, large volume). An ideal gas goes from K to N by three routes: K→L→N, straight along the diagonal K→N, and K→M→N. Which statement is true?
- The same heat is added to the gas along each path
- The same work is done along each path
- The change in internal energy is the same along each path
- No work is done along the path K→N

### Method 1: Shortcut, internal energy is a state function
1. Internal energy depends only on the state, and all three routes start at K and end at N.
2. So $\Delta U = U_N - U_K$ for every route. **Answer (c).**

### Method 2: Why the others fail
1. Work is the area under the path. K→L→N runs at high pressure while the volume grows, K→M→N at low pressure, and the diagonal in between, so the three works differ. That rules out (b).
2. Heat $Q = \Delta U + W$ then differs too, ruling out (a).
3. Along the diagonal the volume grows, so $W = \int P\,dV > 0$, ruling out (d).

### Sources
- [Lesson: Laws of thermodynamics](/lessons/thermodynamics-laws)
- [Wikipedia: State function](https://en.wikipedia.org/wiki/State_function)

## A16 | mcq | Digital electronics · fault finding with a timing diagram | b | part=A
A circuit is drawn as: input A (pin 1) into an inverter (output pin 2); pin 2 and a second input B (pin 3) go into an OR gate (output pin 4); pin 4 goes through a second inverter to the output Y (pin 5). The measured logic levels over seven equal time slots are:

| slot | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| pin 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 |
| pin 2 | 1 | 0 | 1 | 0 | 1 | 0 | 1 |
| pin 3 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |
| pin 4 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| pin 5 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

What is wrong with the instrument?
- The output inverter is faulty
- An AND gate is used where an OR gate should have been used
- Pin 4 is shorted to ground
- The input inverter acts like an OR gate

### Method 1: Shortcut, test the middle gate's truth table
1. Pin 2 is always the opposite of pin 1, so the input inverter works. Pin 5 is always the opposite of pin 4, so the output inverter works.
2. Pin 4 is 1 only in slot 3, where pins 2 and 3 are both 1. In slot 1 pin 2 is 1 but pin 4 is 0, which an OR gate would never do.
3. "1 only when both inputs are 1" is AND. **Answer (b).**

### Method 2: Why the others fail
1. (d): pin 2 is exactly NOT pin 1 in every slot.
2. (c): pin 4 does go high in slot 3, so it is not stuck at ground.
3. (a): pin 5 is NOT pin 4 in every slot.

### Sources
- [Lesson: Combinational circuits](/lessons/combinational-circuits)
- [Wikipedia: Logic gate](https://en.wikipedia.org/wiki/Logic_gate)

## A17 | mcq | Digital electronics · NAND-only circuits | d | part=A
What is the smallest number of two-input NAND gates that can produce $Y = \bar A B + \bar C$ from the inputs $A$, $B$, $C$?
- 7
- 4
- 6
- 3

### Method 1: Shortcut, De Morgan once
1. $\bar A B + \bar C = \overline{\overline{\bar A B}\cdot C}$, which is $\text{NAND}\big(\text{NAND}(\bar A, B),\, C\big)$.
2. $\bar A$ itself is $\text{NAND}(A, A)$.
3. Gates: $g_1 = \text{NAND}(A,A)$, $g_2 = \text{NAND}(g_1, B)$, $Y = \text{NAND}(g_2, C)$. That is 3 gates. **Answer (d).**

### Method 2: Why fewer is impossible
1. With one gate the output is $\overline{xy}$ for two of the inputs, which ignores the third input.
2. A search over every circuit of one or two NAND gates (below) finds none that gives $Y$, so 3 is the minimum. The larger options (4, 6, 7) come from converting each AND, OR and NOT separately without simplifying.

### Check it by computer
```python
from itertools import product
rows = list(product([0, 1], repeat=3))
target = tuple(int(((1-a) and b) or (1-c)) for a, b, c in rows)
A, B, C = (tuple(r[i] for r in rows) for i in range(3))
nand = lambda x, y: tuple(1 - (p & q) for p, q in zip(x, y))
level = {frozenset([A, B, C])}
for g in range(1, 5):
    level = {s | {nand(x, y)} for s in level for x in s for y in s}
    if any(target in s for s in level):
        print("fewest NAND gates:", g); break   # 3
```

### Sources
- [Lesson: Boolean algebra and K-maps](/lessons/boolean-algebra-k-maps)
- [Wikipedia: NAND logic](https://en.wikipedia.org/wiki/NAND_logic)

## A18 | mcq | Experimental physics · Poisson counting statistics | b | part=A
A student times decays of a source with a 13,000-year half-life and writes down these counts per 10 s: 158, 146, 145, 163, 154, 163, 160, 160, 152, 157, 154, 156, 149, 168, 152. The teacher suspects the numbers were made up. Why?
- The median is less than the mean, unlike what is expected for a Poisson distribution
- The variance is much less than the mean, unlike what is expected for a Poisson distribution
- The median is greater than the mean, as expected for a Poisson distribution
- The standard deviation is much less than the variance, as expected for a Poisson distribution

### Method 1: Shortcut, Poisson counts have variance equal to the mean
1. With a half-life of 13,000 years the rate is constant, so the counts should be Poisson with variance about equal to the mean.
2. The mean is $155.8$; the sample variance is only about $42$, a quarter of what Poisson needs (spread $\sqrt{156} \approx 12.5$, but the data spread is about $6.5$).
3. The numbers are too tidy. **Answer (b).**

### Method 2: Why the others fail
1. (d) and (c) describe things that would not raise suspicion, and (d) is just arithmetic: for any variance above 1, the standard deviation is smaller than the variance.
2. (a): here the median (156) is in fact slightly above the mean, and for Poisson the median sits close to the mean anyway, so the median gives no clue.

### Check it by computer
```python
import numpy as np
d = np.array([158,146,145,163,154,163,160,160,152,157,154,156,149,168,152])
print(d.mean(), d.var(ddof=1), np.median(d))   # 155.8, 42.0, 156
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Wikipedia: Poisson distribution](https://en.wikipedia.org/wiki/Poisson_distribution)

## A19 | mcq | Optics · Malus's law | b | part=A
Unpolarised light of intensity $200\ \text{W/m}^2$ passes through two ideal polarisers in turn. The first has its transmission axis at $+55^\circ$ to the vertical, the second at $+100^\circ$. What intensity comes out?
- $100\ \text{W/m}^2$
- $50\ \text{W/m}^2$
- $1.98\ \text{W/m}^2$
- $3.01\ \text{W/m}^2$

### Method 1: Shortcut, half, then $\cos^2$ of the angle between axes
1. The first polariser passes half of unpolarised light: $100\ \text{W/m}^2$.
2. The axes differ by $100^\circ - 55^\circ = 45^\circ$, and Malus's law gives a factor $\cos^2 45^\circ = \tfrac12$.
3. $I = 100 \times \tfrac12 = 50\ \text{W/m}^2$. **Answer (b).**

### Method 2: Why the others fail
1. (a) stops after the first polariser.
2. (c) and (d) come from mixing up the angles (for example using each axis angle on its own, or feeding degrees into a calculator set to radians). Only the angle between the two axes matters.

### Sources
- [Lesson: Optics, ray and wave](/lessons/optics-ray-and-wave)
- [Wikipedia: Polarizer, Malus's law](https://en.wikipedia.org/wiki/Polarizer#Malus's_law_and_other_properties)

## A20 | mcq | Waves · two-source interference of sound | c | part=A
Two small loudspeakers A and B, 15 cm apart, face a small microphone 1.5 m away along the perpendicular from the middle of AB. As the microphone slides parallel to AB, the recorded intensity rises and falls. The graph is symmetric about a deep dip at the central position, with the two tallest peaks either side of it, and dips repeat every 14.5 cm. Sound travels at 343 m/s. What can be concluded?
- The speakers vibrate at 47.3 kHz and are in phase
- The speakers vibrate at 23.65 kHz and are in phase
- The speakers vibrate at 23.65 kHz and are out of phase
- The speakers vibrate at 47.3 kHz and are out of phase

### Method 1: Shortcut, fringe spacing, then look at the centre
1. For two sources a distance $d$ apart seen from distance $L \gg d$, the fringe spacing is $\Delta y = \lambda L/d$.
2. $\lambda = \dfrac{\Delta y\, d}{L} = \dfrac{14.5 \times 15}{150}\ \text{cm} = 1.45\ \text{cm}$, so $f = \dfrac{343}{0.0145} \approx 23.65\ \text{kHz}$.
3. On the central line both paths are equal. Sources in phase would give a maximum there; the graph has a minimum at its centre, so the speakers are out of phase. **Answer (c).**

### Method 2: Why the others fail
1. (b) and (a) would need a central peak.
2. 47.3 kHz in (a) and (d) would halve $\lambda$ and the dip spacing to about 7.3 cm.

### Check it by computer
```python
dy, d, L, v = 0.145, 0.15, 1.5, 343
lam = dy*d/L
print(lam, v/lam)   # 0.0145 m, 23655 Hz
```

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Wikipedia: Double-slit experiment, fringe spacing](https://en.wikipedia.org/wiki/Double-slit_experiment)

## A21 | mcq | Atomic physics · reduced mass and isotope shift | d | part=A
The ionisation energy of hydrogen is 13.598 eV. Taking the proton mass as $1.673\times10^{-27}$ kg, the electron mass as $9.109\times10^{-31}$ kg and the deuteron mass as $3.344\times10^{-27}$ kg, what is the ionisation energy of deuterium?
- 13.594 eV
- 13.598 eV
- 27.188 eV
- 13.602 eV

### Method 1: Shortcut, energy scales with the reduced mass
1. Bohr energies are proportional to the reduced mass $\mu = m_eM/(m_e + M)$.
2. A heavier nucleus makes $\mu$ slightly closer to $m_e$, so the energy goes up a little.
3. $E_D = 13.598 \times \dfrac{\mu_D}{\mu_H} = 13.598 \times 1.000272 \approx 13.602$ eV. **Answer (d).**

### Method 2: Why the others fail
1. (a) moves the wrong way (it would need a lighter nucleus).
2. (b) ignores nuclear motion entirely, and (c) doubles the energy as if the nuclear charge were doubled; deuterium still has charge $+e$.

### Check it by computer
```python
mp, me, md = 1.673e-27, 9.109e-31, 3.344e-27
mu = lambda M: me*M/(me + M)
print(13.598*mu(md)/mu(mp))   # 13.6017
```

### Sources
- [Lesson: The hydrogen atom](/lessons/hydrogen-atom)
- [Wikipedia: Reduced mass](https://en.wikipedia.org/wiki/Reduced_mass)

## A22 | mcq | Special relativity · light inside a moving ship | b | part=A
A spaceship of length $L$ (measured on board) moves along $+x$ at speed $v_x$ relative to a frame F. A lamp at the rear end A flashes and the light is caught by a detector at the front end B. How long does the trip from A to B take as measured in F?
- $\dfrac{L}{c}\sqrt{1 - \dfrac{v_x^2}{c^2}}$
- $\dfrac{L}{c}\sqrt{\dfrac{1 + v_x/c}{1 - v_x/c}}$
- $\dfrac{L}{c}\dfrac{1}{\sqrt{1 - v_x^2/c^2}}$
- $\dfrac{L}{c}\sqrt{\dfrac{1 - v_x/c}{1 + v_x/c}}$

### Method 1: Shortcut, a chase in frame F
1. In F the ship is contracted to $L/\gamma$, $\gamma = 1/\sqrt{1-\beta^2}$, $\beta = v_x/c$.
2. The light closes the gap to the receding front at relative speed $c - v_x$: $t = \dfrac{L/\gamma}{c - v_x} = \dfrac{L}{c}\dfrac{\sqrt{1-\beta^2}}{1-\beta}$.
3. $\dfrac{\sqrt{(1-\beta)(1+\beta)}}{1-\beta} = \sqrt{\dfrac{1+\beta}{1-\beta}}$. **Answer (b).**

### Method 2: Lorentz transformation
1. On board the trip is $\Delta x' = L$, $\Delta t' = L/c$.
2. $\Delta t = \gamma(\Delta t' + v_x\Delta x'/c^2) = \gamma\dfrac{L}{c}(1 + \beta) = \dfrac{L}{c}\sqrt{\dfrac{1+\beta}{1-\beta}}$.
3. The trip must take longer than $L/c$ in F because the front runs away, which rules out (a) and (d). (c) is plain time dilation, which does not apply because the two events happen at different places on board.

### Sources
- [Wikipedia: Lorentz transformation](https://en.wikipedia.org/wiki/Lorentz_transformation)
- [Wikipedia: Relativistic Doppler effect](https://en.wikipedia.org/wiki/Relativistic_Doppler_effect)

## A23 | mcq | Nuclear physics · neutron absorption length | a | part=A
A neutron beam falls normally on a thick cadmium sheet. Cadmium has density $8.6\ \text{g/cm}^3$ and atomic weight $112.40$ g/mol, and its neutron absorption cross-section is $2.5\times10^{-20}\ \text{cm}^2$. Take $N_A = 6.02\times10^{23}$. At what depth has the beam intensity fallen by a factor $1/e$?
- $9\ \mu\text{m}$
- $9\ \text{fm}$
- $900\ \text{fm}$
- $9\ \text{nm}$

### Method 1: Shortcut, $1/e$ depth is $1/(n\sigma)$
1. Number density: $n = \dfrac{8.6}{112.40}\times 6.02\times10^{23} \approx 4.61\times10^{22}\ \text{cm}^{-3}$.
2. Intensity falls as $e^{-n\sigma x}$, so the $1/e$ depth is $x = \dfrac{1}{n\sigma} = \dfrac{1}{4.61\times10^{22}\times 2.5\times10^{-20}}\ \text{cm} \approx 8.7\times10^{-4}$ cm.
3. That is about $9\ \mu$m. **Answer (a).**

### Method 2: Why the others fail
1. The cross-section ($2.5\times10^{-20}$ cm², i.e. 25,000 barns) is huge for a nucleus, so the beam is stopped within micrometres, not nanometres.
2. Femtometre answers (b, d) are nuclear sizes, smaller than the spacing between atoms (about 0.3 nm), so they cannot be a penetration depth in a solid.

### Check it by computer
```python
n = 8.6/112.40*6.02e23
print(1/(n*2.5e-20)*1e4, "micrometres")   # 8.68
```

### Sources
- [Wikipedia: Neutron cross section](https://en.wikipedia.org/wiki/Neutron_cross_section)
- [Wikipedia: Mean free path](https://en.wikipedia.org/wiki/Mean_free_path)

## A24 | mcq | Quantum mechanics · two-dimensional box | d | part=A
An electron in a square two-dimensional box (side unknown) is in its ground state. It jumps to the first excited state by absorbing light of wavelength 4,040 nm. What is the side of the box?
- 2.55 nm
- 1.68 nm
- 3.82 nm
- 1.91 nm

### Method 1: Shortcut, the gap is $3$ units of $h^2/8mL^2$
1. Levels are $E = \dfrac{h^2}{8mL^2}(n_x^2 + n_y^2)$. Ground state $(1,1)$ gives 2 units; first excited $(1,2)$ or $(2,1)$ gives 5 units.
2. So $\Delta E = \dfrac{3h^2}{8mL^2} = \dfrac{hc}{\lambda}$, giving $L = \sqrt{\dfrac{3h\lambda}{8mc}}$.
3. With $\lambda = 4040$ nm this is $L \approx 1.92$ nm, which matches (d) to rounding. **Answer (d).**

### Method 2: Why the others fail
1. The gap scales as $1/L^2$, so a box of side 1.68, 2.55 or 3.82 nm would absorb at $4040\times(L/1.917)^2$ nm: about 3100, 7150 or 16,000 nm, not 4040 nm.
2. A common slip is to take $(2,2)$ as the first excited state; but $(1,2)$ and $(2,1)$, with 5 units, lie lower.

### Check it by computer
```python
from scipy.constants import h, m_e, c
print((3*h*4040e-9/(8*m_e*c))**0.5*1e9, "nm")   # 1.917
```

### Sources
- [Lesson: Particle in a box](/lessons/particle-in-a-box)
- [Wikipedia: Particle in a box, higher dimensions](https://en.wikipedia.org/wiki/Particle_in_a_box)

## A25 | mcq | Solid state · Brillouin zone and valleys | b | part=A
A new semiconductor with lattice constant $a$ has the face-centred cubic lattice. Its conduction-band minimum lies at every wavevector equivalent by symmetry to $\vec k = (0.5, 0, 0)\,\pi/a$. How many conduction-band minima lie inside the first Brillouin zone?
- 4
- 6
- 1
- 3

### Method 1: Shortcut, count the cubic images of a point on an axis
1. A point on a cube axis has images along $\pm k_x$, $\pm k_y$, $\pm k_z$: 6 points.
2. In the fcc Brillouin zone the zone face along $k_x$ (the X point) is at $2\pi/a$. Our point is at $0.5\pi/a$, a quarter of the way out, so all 6 images are strictly inside and none are shared with a neighbouring zone.
3. So there are 6 minima. **Answer (b).** (Silicon's six conduction-band valleys are the same story, though they sit about 85% of the way to X.)

### Method 2: Why the others fail
1. (d) 3 would be right only if the points sat on the zone faces, where opposite points are the same state and each counts half.
2. (a) 4 is the count of the L-point valleys in germanium (8 half-points on hexagonal faces), and (c) 1 is a minimum at the zone centre.

### Sources
- [Wikipedia: Brillouin zone](https://en.wikipedia.org/wiki/Brillouin_zone)
- [Wikipedia: Electronic band structure](https://en.wikipedia.org/wiki/Electronic_band_structure)

## C1 | mcq | Linear algebra · determinant of a matrix exponential | c | part=C
For the $4\times4$ matrix
$$M = \begin{pmatrix} 1 & 5 & -7 & 1\\ 1 & 0 & 2 & 2\\ 9 & -1 & 3 & 1\\ 9 & 6 & -7 & -4\end{pmatrix},$$
what is $\det e^{M}$?
- $e^{-1210}$
- $e^{1210}$
- $1$
- $e$

### Method 1: Shortcut, $\det e^M = e^{\operatorname{tr} M}$
1. For any square matrix, $\det e^{M} = e^{\operatorname{tr}M}$ (the eigenvalues of $e^M$ are $e^{\lambda_i}$, and their product is $e^{\sum\lambda_i}$).
2. The diagonal is $1, 0, 3, -4$, so $\operatorname{tr}M = 0$.
3. $\det e^M = e^0 = 1$. **Answer (c).**

### Method 2: Why the others fail
1. Only the trace matters, not the determinant of $M$ (which is $-526$) or any product of entries.
2. (d) would need trace 1, and (b), (a) would need a trace of $\pm1210$, far beyond what four small diagonal entries can give.

### Check it by computer
```python
import numpy as np
from scipy.linalg import expm
M = np.array([[1,5,-7,1],[1,0,2,2],[9,-1,3,1],[9,6,-7,-4]], float)
print(np.trace(M), np.linalg.det(expm(M)))   # 0.0, 1.0
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Wikipedia: Matrix exponential, determinant](https://en.wikipedia.org/wiki/Matrix_exponential)

## C2 | mcq | Mathematical physics · Gaussian integrals | a | part=C
Let $F(\lambda) = \displaystyle\int_{-\infty}^{\infty} e^{\lambda x - x^2}\,dx$ and expand $F(\lambda) = F_0 + F_1\lambda + F_2\lambda^2 + \cdots$ about $\lambda = 0$. What is $F_2$? (You may use $\int_{-\infty}^{\infty}e^{-\alpha x^2}dx = \sqrt{\pi/\alpha}$ for $\alpha > 0$.)
- $\sqrt\pi/4$
- $\sqrt\pi$
- $\sqrt\pi/8$
- $\sqrt\pi/2$

### Method 1: Shortcut, complete the square
1. $\lambda x - x^2 = -(x - \lambda/2)^2 + \lambda^2/4$.
2. The shifted Gaussian integrates to $\sqrt\pi$, so $F(\lambda) = \sqrt\pi\,e^{\lambda^2/4} = \sqrt\pi\left(1 + \tfrac{\lambda^2}{4} + \cdots\right)$.
3. $F_2 = \sqrt\pi/4$. **Answer (a).**

### Method 2: Expand under the integral
1. $F_2 = \dfrac{1}{2!}\displaystyle\int x^2 e^{-x^2}dx$.
2. $\int x^2e^{-x^2}dx = \sqrt\pi/2$ (differentiate $\sqrt{\pi/\alpha}$ with respect to $\alpha$ and set $\alpha = 1$).
3. $F_2 = \tfrac12\cdot\tfrac{\sqrt\pi}{2} = \sqrt\pi/4$. (d) forgets the $1/2!$; (c) halves once too often.

### Check it by computer
```python
import sympy as sp
x, l = sp.symbols('x lambda', real=True)
F = sp.integrate(sp.exp(l*x - x**2), (x, -sp.oo, sp.oo))
print(sp.series(F, l, 0, 3))   # sqrt(pi) + sqrt(pi)*lambda**2/4 + ...
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Wikipedia: Gaussian integral](https://en.wikipedia.org/wiki/Gaussian_integral)

## C3 | mcq | Rigid bodies · rolling under an applied force | b | part=C
A uniform disc (mass $m$, radius $r$) stands on a horizontal floor. A constant horizontal force $F$ is applied at height $h$ above the floor ($h < 2r$). Starting from rest at $t = 0$, it rolls without slipping. What is the speed of its centre at time $t$?
- $\dfrac{3Fht}{2mr}$
- $\dfrac{2Fht}{3mr}$
- $\dfrac{2Ft}{3m}$
- $\dfrac{Ft}{m}$

### Method 1: Shortcut, take torques about the contact point
1. Friction and the normal force act at the contact point, so they give no torque about it. Only $F$ does, with lever arm $h$.
2. The moment of inertia about the contact point is $\tfrac12mr^2 + mr^2 = \tfrac32mr^2$, so $Fh = \tfrac32mr^2\,\alpha$.
3. Rolling means $a = r\alpha = \dfrac{2Fh}{3mr}$, constant, so $v = \dfrac{2Fht}{3mr}$. **Answer (b).**

### Method 2: Forces plus torque about the centre
1. $ma = F + f$ (friction $f$ forward or back) and $\tfrac12mr^2\alpha = F(h - r) - fr$.
2. With $\alpha = a/r$, eliminate $f$: $\tfrac12 ma = F(h-r)/r - (ma - F) \Rightarrow \tfrac32ma = Fh/r$, the same.
3. (d) ignores rotation and friction; (c) is the special case $h = r$ only; (a) inverts the inertia factor.

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Wikipedia: Rolling](https://en.wikipedia.org/wiki/Rolling)

## C4 | mcq | Classical mechanics · Hamiltonian of a spherical pendulum | b | part=C note="As printed, the kinetic part of every option lacks a factor 1/L² (it should be (p_θ² + p_φ² cosec²θ)/(2mL²)); the key's choice (b) is the correct one apart from this."
A particle of mass $m$ hangs from a fixed point P on a light string of length $L$ that stays taut, and moves under gravity in three dimensions. Use the angle $\theta$ between the string and the downward vertical and the azimuthal angle $\phi$ of the string's horizontal projection, with conjugate momenta $p_\theta$, $p_\phi$. Which is the Hamiltonian (as printed in the options)?
- $\dfrac{1}{2m}\left[p_\theta^2 + p_\phi^2\sin^2\theta\right] - 2mgL\sin^2(\theta/2)$
- $\dfrac{1}{2m}\left[p_\theta^2 + p_\phi^2\operatorname{cosec}^2\theta\right] + 2mgL\sin^2(\theta/2)$
- $\dfrac{1}{2m}\left[p_\theta^2 + p_\phi^2\sin^2\theta\right] + 2mgL\sin^2(\theta/2)$
- $\dfrac{1}{2m}\left[p_\theta^2 + p_\phi^2\operatorname{cosec}^2\theta\right] - 2mgL\sin^2(\theta/2)$

### Method 1: Shortcut, two sign checks
1. The kinetic energy is $\tfrac12mL^2(\dot\theta^2 + \sin^2\theta\,\dot\phi^2)$, so $p_\theta = mL^2\dot\theta$ and $p_\phi = mL^2\sin^2\theta\,\dot\phi$. The $\phi$ term in $H$ is therefore $p_\phi^2/(2mL^2\sin^2\theta)$: it has $\operatorname{cosec}^2\theta$, ruling out (c) and (a).
2. Height below P is $L\cos\theta$, so $V = -mgL\cos\theta = 2mgL\sin^2(\theta/2) - mgL$. Dropping the constant, $V$ grows with $\theta$ (the mass rises as it swings out), so the sign is $+$.
3. That is (b). **Answer (b).** As printed, all four options lack the factor $1/L^2$ in front of the bracket; this does not change which one is right.

### Method 2: Legendre transform in full
1. $L_{\text{ag}} = \tfrac12mL^2(\dot\theta^2 + \sin^2\theta\,\dot\phi^2) + mgL\cos\theta$.
2. $H = p_\theta\dot\theta + p_\phi\dot\phi - L_{\text{ag}} = \dfrac{p_\theta^2}{2mL^2} + \dfrac{p_\phi^2}{2mL^2\sin^2\theta} - mgL\cos\theta$.
3. Use $-\cos\theta = 2\sin^2(\theta/2) - 1$: $H = \dfrac{1}{2mL^2}\left[p_\theta^2 + p_\phi^2\operatorname{cosec}^2\theta\right] + 2mgL\sin^2(\theta/2) - mgL$. (d) has the potential upside down, as for a mass balanced above P.

### Check it by computer
```python
import sympy as sp
m, g, L, th, thd, phd, pt, pp = sp.symbols('m g L theta thetadot phidot p_theta p_phi', positive=True)
Lag = m*L**2*(thd**2 + sp.sin(th)**2*phd**2)/2 + m*g*L*sp.cos(th)
sol = sp.solve([sp.diff(Lag, thd) - pt, sp.diff(Lag, phd) - pp], [thd, phd], dict=True)[0]
H = sp.simplify((pt*thd + pp*phd - Lag).subs(sol))
target = (pt**2 + pp**2/sp.sin(th)**2)/(2*m*L**2) + 2*m*g*L*sp.sin(th/2)**2 - m*g*L
print(sp.simplify(H - target))   # 0
```

### Sources
- [Lesson: Lagrangian and Hamiltonian mechanics](/lessons/lagrangian-hamiltonian-mechanics)
- [Wikipedia: Spherical pendulum](https://en.wikipedia.org/wiki/Spherical_pendulum)

## C5 | mcq | Quantum mechanics · momentum generates translations | c | part=C note="TIFR's posted paper says an earlier version marked a different option for this question and that the key was corrected to the one given here."
Let $\hat x$ and $\hat p_x$ be the position and momentum operators, with eigenstates $|x\rangle$ and $|p_x\rangle$. The state $|\psi\rangle = e^{i\hat p_x a/(2\hbar)}|x\rangle$ is an eigenstate of $\hat x$. With what eigenvalue?
- $x + a$
- $x + a/2$
- $x - a/2$
- $x - a$

### Method 1: Shortcut, $e^{-i\hat p d/\hbar}$ moves a state by $+d$
1. The translation operator is $T(d) = e^{-i\hat p_x d/\hbar}$, and $T(d)|x\rangle = |x + d\rangle$.
2. Here the exponent is $+i\hat p_x a/(2\hbar)$, which is $T(-a/2)$.
3. So $|\psi\rangle = |x - a/2\rangle$, with eigenvalue $x - a/2$. **Answer (c).**

### Method 2: Check with a commutator
1. From $[\hat x, \hat p_x] = i\hbar$ we get $[\hat x, e^{i\hat p_x s/\hbar}] = -s\,e^{i\hat p_x s/\hbar}$ (differentiate in $s$).
2. Then $\hat x\,e^{i\hat p_x s/\hbar}|x\rangle = e^{i\hat p_x s/\hbar}(\hat x - s)|x\rangle = (x - s)\,e^{i\hat p_x s/\hbar}|x\rangle$.
3. With $s = a/2$ the eigenvalue is $x - a/2$. (b) has the shift the wrong way; (a) and (d) lose the factor $\tfrac12$.

### Sources
- [Wikipedia: Translation operator (quantum mechanics)](https://en.wikipedia.org/wiki/Translation_operator_(quantum_mechanics))
- [MIT OCW 8.04: Quantum Physics I](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/)

## C6 | mcq | Quantum mechanics · kinetic energy of a moving Gaussian | d | part=C
A particle of mass $m$ in one dimension has $\psi(x) = \dfrac{1}{\pi^{1/4}\sqrt a}\,e^{ipx/\hbar}\,e^{-x^2/2a^2}$. What is its average kinetic energy?
- $\dfrac{p^2}{2m} + \dfrac{\hbar^2}{4a^2m} + \dfrac{p\hbar}{2ma}$
- $\dfrac{1}{2m}\left(p + \dfrac{\sqrt\pi\,\hbar}{a}\right)^2$
- $\dfrac{1}{2m}\left(-p + \dfrac{\sqrt\pi\,\hbar}{a}\right)^2$
- $\dfrac{p^2}{2m} + \dfrac{\hbar^2}{4a^2m}$

### Method 1: Shortcut, mean squared plus spread squared
1. $\langle \hat p^2\rangle = \langle\hat p\rangle^2 + (\Delta p)^2$. The plane-wave factor gives $\langle\hat p\rangle = p$.
2. A real Gaussian $e^{-x^2/2a^2}$ has $\Delta x = a/\sqrt2$ and is a minimum-uncertainty state, so $\Delta p = \hbar/(2\Delta x) = \hbar/(\sqrt2\,a)$.
3. $\langle T\rangle = \dfrac{p^2 + \hbar^2/(2a^2)}{2m} = \dfrac{p^2}{2m} + \dfrac{\hbar^2}{4ma^2}$. **Answer (d).**

### Method 2: Why the others fail
1. There is no cross term between $p$ and the spread, because the Gaussian part is real and even: this rules out (a).
2. (b) and (c) contain a $\sqrt\pi$ inside the momentum, which comes from mixing the normalisation constant into $\Delta p$; they also give a cross term.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x', real=True)
a, p, hb, m = sp.symbols('a p hbar m', positive=True)
psi = sp.exp(sp.I*p*x/hb - x**2/(2*a**2))/(sp.pi**sp.Rational(1, 4)*sp.sqrt(a))
T = sp.integrate(sp.conjugate(psi)*(-hb**2/(2*m))*sp.diff(psi, x, 2), (x, -sp.oo, sp.oo))
print(sp.simplify(T - (p**2/(2*m) + hb**2/(4*a**2*m))))   # 0
```

### Sources
- [Lesson: The quantum harmonic oscillator](/lessons/harmonic-oscillator-quantum)
- [Wikipedia: Wave packet](https://en.wikipedia.org/wiki/Wave_packet)

## C7 | mcq | Electromagnetic waves · intensity and field strength | b | part=C
A smartphone radiates 1 W of electromagnetic power. Roughly what is the r.m.s. magnetic field 25 cm away?
- $10^{-11}$ T
- $10^{-7}$ T
- $10^{-5}$ T
- $10^{-9}$ T

### Method 1: Shortcut, intensity, then $I = cB_{\text{rms}}^2/\mu_0$
1. Spread evenly over a sphere: $I = \dfrac{1}{4\pi(0.25)^2} \approx 1.27\ \text{W/m}^2$.
2. For a plane wave $I = cB_{\text{rms}}^2/\mu_0$, so $B_{\text{rms}} = \sqrt{\mu_0 I/c} = \sqrt{\dfrac{4\pi\times10^{-7}\times1.27}{3\times10^8}} \approx 7\times10^{-8}$ T.
3. That is of order $10^{-7}$ T. **Answer (b).**

### Method 2: Through the electric field
1. $E_{\text{rms}} = \sqrt{\mu_0 c I} \approx 22$ V/m.
2. $B_{\text{rms}} = E_{\text{rms}}/c \approx 7\times10^{-8}$ T, the same.
3. (c) is close to the Earth's field (about $5\times10^{-5}$ T), far stronger than a phone's radio wave; (d) and (a) are too weak by factors of 100 and more.

### Check it by computer
```python
import numpy as np
I = 1/(4*np.pi*0.25**2)
print(np.sqrt(4e-7*np.pi*I/2.998e8))   # 7.3e-08 T
```

### Sources
- [Lesson: Electrostatics to Maxwell's equations](/lessons/electrostatics-to-maxwell)
- [Wikipedia: Poynting vector](https://en.wikipedia.org/wiki/Poynting_vector)

## C8 | mcq | Statistical mechanics · constrained spin chain | b | part=C
Each of the $N$ sites of an open linear chain holds a spin with three possible states (energies $0$ and $\pm\epsilon$). Neighbouring spins may not be in the same state. What is the entropy at infinite temperature (in units of $k_B$)?
- $(N-1)\ln2$
- $N\ln2 + \ln\tfrac32$
- $N\ln2$
- $N\ln3$

### Method 1: Shortcut, count allowed sequences
1. At infinite temperature every allowed configuration is equally likely, so $S = \ln\Omega$.
2. The first site has 3 choices; each later site has 2 (anything but its left neighbour's state). $\Omega = 3\cdot2^{N-1}$.
3. $S = \ln3 + (N-1)\ln2 = N\ln2 + \ln\tfrac32$. **Answer (b).**

### Method 2: Why the others fail
1. (d) ignores the constraint. (a) forgets the 3 choices at the first site (it counts $2^{N-1}$). (c) gives each site 2 choices, including the first.
2. Small check: $N = 2$ gives 6 allowed pairs, and $2\ln2 + \ln1.5 = \ln6$.

### Check it by computer
```python
from itertools import product
from math import log
for N in range(2, 7):
    n = sum(all(s[i] != s[i+1] for i in range(N-1)) for s in product(range(3), repeat=N))
    print(N, n, round(log(n) - (N*log(2) + log(1.5)), 12))   # difference 0
```

### Sources
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Wikipedia: Transfer-matrix method](https://en.wikipedia.org/wiki/Transfer-matrix_method)

## C9 | mcq | Detectors · ionisation chamber pulse shape | d | part=C
A parallel-plate ionisation chamber (gap 20 mm, argon fill, ionisation energy 16 eV) is held at 1 kV and read out through a 100 Ω resistor; its effective capacitance is 100 pF. A 5.5 MeV alpha particle crosses the chamber parallel to the plates, 4 mm from the bottom plate, leaving a track of electron-ion pairs. What does the voltage pulse across the resistor look like?
- No pulse, because electrons and ions neutralise the collected charge
- Two sharp voltage pulses of the same size and sign
- Two sharp voltage pulses of equal size and opposite sign
- A sharp voltage pulse followed by a very weak, broad pulse

### Method 1: Shortcut, electrons are fast, ions are slow
1. Each moving charge induces a current $i = qv/d$ in the plates while it drifts (Shockley-Ramo). Electrons and ions move in opposite directions with opposite charges, so their currents have the same sign.
2. Electrons drift about a thousand times faster than argon ions, so their current is large and lasts a short time; the ions give a small current spread over a much longer time.
3. The time constant $RC = 100\ \Omega\times100\ \text{pF} = 10$ ns is short, so the voltage follows the current: a sharp spike, then a long, faint tail. **Answer (d).**

### Method 2: Why the others fail
1. (c): the two currents do not have opposite signs, as explained above.
2. (b): the ion pulse cannot be sharp; the ions are slow.
3. (a): the charges are separated by the field and collected on opposite plates, which is exactly what drives current through R.

### Sources
- [Wikipedia: Ionization chamber](https://en.wikipedia.org/wiki/Ionization_chamber)
- [Wikipedia: Shockley-Ramo theorem](https://en.wikipedia.org/wiki/Shockley%E2%80%93Ramo_theorem)

## C10 | mcq | Experimental physics · error on a half-life | a | part=C
A counter has a background of 50 counts/min (taken as exact). With a source present it records 168 counts in one minute; 24 hours later it records 91 counts in one minute. The half-life $\tau$ is worked out from these two readings, and the times are exact. What is the percentage error $100\,\sigma_\tau/\tau$ from counting statistics?
- 24.3%
- 25.7%
- 21.2%
- 18.2%

### Method 1: Shortcut, propagate errors through the logarithm
1. Net counts: $A_1 = 168 - 50 = 118$, $A_2 = 91 - 50 = 41$. Then $\tau = \dfrac{t\ln2}{\ln(A_1/A_2)}$ with $t = 24$ h, giving $\tau \approx 15.7$ h.
2. Poisson errors come from the totals: $\sigma_{A_1} = \sqrt{168}$, $\sigma_{A_2} = \sqrt{91}$. The relative error of $r = A_1/A_2$ is $\sqrt{168/118^2 + 91/41^2} \approx 0.257$.
3. $\dfrac{\sigma_\tau}{\tau} = \dfrac{\sigma_r/r}{\ln r} = \dfrac{0.257}{\ln 2.878} \approx 0.243$. **Answer (a).**

### Method 2: Where the other numbers come from
1. (b) 25.7% is the error on the ratio $r$, forgetting to divide by $\ln r$.
2. Using $\sqrt{A}$ of the net counts instead of the totals (ignoring that the source-plus-background total is what fluctuates) gives only about 17%. The other options do not follow from a correct propagation.

### Check it by computer
```python
import numpy as np
A1, A2 = 168 - 50, 91 - 50
rel_r = np.sqrt(168/A1**2 + 91/A2**2)
print(24*np.log(2)/np.log(A1/A2), 100*rel_r/np.log(A1/A2))   # 15.7 h, 24.3 %
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Wikipedia: Propagation of uncertainty](https://en.wikipedia.org/wiki/Propagation_of_uncertainty)

## C11 | mcq | Atomic physics · electron repulsion in helium | d | part=C
For helium write $H = H_0 + H_I$, where $H_0 = \dfrac{p_1^2 + p_2^2}{2\mu} - \dfrac{2e^2}{4\pi\epsilon_0 r_1} - \dfrac{2e^2}{4\pi\epsilon_0 r_2}$ (two electrons, each bound to a charge $2e$, with no repulsion) and $H_I = \dfrac{e^2}{4\pi\epsilon_0 r_{12}}$. The first ionisation energy of helium is 24.6 eV. By how much does $H_I$ shift the ground-state energy relative to that of $H_0$?
- $-2.6$ eV
- $-29.8$ eV
- $84.2$ eV
- $29.8$ eV

### Method 1: Shortcut, compare the true energy with the no-repulsion energy
1. Without repulsion each electron is in a hydrogen-like ground state with $Z = 2$: $-Z^2(13.6) = -54.4$ eV each, so $E_0 = -108.8$ eV.
2. The true ground energy is minus the energy to strip both electrons: $24.6$ eV for the first, then $54.4$ eV for the second (He$^+$ is hydrogen-like). So $E = -79.0$ eV.
3. The shift is $E - E_0 = -79.0 + 108.8 = +29.8$ eV. **Answer (d).**

### Method 2: Sense checks
1. Repulsion between the electrons raises the energy, so the shift must be positive: (b) and (a) are out.
2. First-order perturbation theory gives $\tfrac54 Z(13.6) = 34$ eV, of the right size; the exact shift (29.8 eV) is a bit smaller because the electrons rearrange to avoid each other. (c) 84.2 eV is far too large.

### Check it by computer
```python
Ry = 13.6
E0 = -2*(2**2)*Ry
E = -(24.6 + 2**2*Ry)
print(E0, E, E - E0)   # -108.8, -79.0, 29.8
```

### Sources
- [Lesson: Perturbation theory](/lessons/perturbation-theory)
- [Wikipedia: Helium atom](https://en.wikipedia.org/wiki/Helium_atom)

## C12 | mcq | Nuclear physics · shell-model gaps from binding energies | c | part=C
Treat oxygen nuclei ($Z = 8$) as independent protons and neutrons filling levels in the order $1s_{1/2}, 1p_{3/2}, 1p_{1/2}, 1d_{5/2}, 2s_{1/2}, 1d_{3/2}, \dots$ The binding energies are 111.96 MeV for $^{15}$O, 127.62 MeV for $^{16}$O and 131.76 MeV for $^{17}$O. What is the energy gap between the $1p_{1/2}$ and $1d_{5/2}$ levels?
- 15.66 MeV
- 4.14 MeV
- 11.52 MeV
- 19.81 MeV

### Method 1: Shortcut, two neutron separation energies
1. $^{16}$O has 8 neutrons, filling up to $1p_{1/2}$. Removing one costs $S_n(^{16}\text{O}) = 127.62 - 111.96 = 15.66$ MeV: that is how deep $1p_{1/2}$ lies.
2. The ninth neutron in $^{17}$O goes into $1d_{5/2}$, bound by $131.76 - 127.62 = 4.14$ MeV.
3. The gap is $15.66 - 4.14 = 11.52$ MeV. **Answer (c).**

### Method 2: Why the others fail
1. (a) and (b) are the two separation energies themselves, each only one side of the gap.
2. (d) adds them instead of subtracting.

### Check it by computer
```python
B15, B16, B17 = 111.96, 127.62, 131.76
print(round((B16 - B15) - (B17 - B16), 2))   # 11.52
```

### Sources
- [Wikipedia: Nuclear shell model](https://en.wikipedia.org/wiki/Nuclear_shell_model)
- [Wikipedia: Separation energy](https://en.wikipedia.org/wiki/Separation_energy)

## C13 | mcq | Cosmology · age from the Hubble rate | d | part=C
A universe expands with scale factor $a(t) = Ct^{2/3}$. The Hubble parameter is $H = \dot a/a$, and its present value is $H_0 = 975\ \text{km s}^{-1}\text{Mpc}^{-1}$, with $1\ \text{Mpc} = 3.1\times10^{22}$ m. Roughly how old is this universe?
- $10^{11}$ years
- $10^{13}$ years
- $10^7$ years
- $10^9$ years

### Method 1: Shortcut, $t_0 = \tfrac{2}{3H_0}$
1. $H = \dfrac{\dot a}{a} = \dfrac{2}{3t}$, so the present age is $t_0 = \dfrac{2}{3H_0}$.
2. $H_0 = \dfrac{975\times10^3}{3.1\times10^{22}}\ \text{s}^{-1} \approx 3.1\times10^{-17}\ \text{s}^{-1}$, so $t_0 \approx 2.1\times10^{16}$ s.
3. Dividing by $3.16\times10^7$ s per year gives about $6.7\times10^8$ years, closest to $10^9$. **Answer (d).**

### Method 2: Scale from the real universe
1. For our universe ($H_0 \approx 70$) the Hubble time $1/H_0$ is about 14 billion years.
2. This $H_0$ is about 14 times larger, so $1/H_0 \approx 10^9$ years, and $\tfrac23$ of it is about $7\times10^8$ years.
3. The other options are off by factors of 100 or more.

### Check it by computer
```python
H0 = 975e3/3.1e22
print(2/(3*H0)/3.156e7, "years")   # 6.7e8
```

### Sources
- [Wikipedia: Hubble's law](https://en.wikipedia.org/wiki/Hubble%27s_law)
- [Wikipedia: Friedmann equations, matter-dominated universe](https://en.wikipedia.org/wiki/Friedmann_equations)

## C14 | mcq | Solid state · Bragg diffraction | d | part=C
X-rays of wavelength 3.1 Å strike the (110) planes of a simple cubic lattice of lattice constant $a$ and give a second-order Bragg reflection at $\theta = 30^\circ$, where $\theta$ is measured from the normal to the planes. What is $a$?
- 3.58 Å
- 8.77 Å
- 5.46 Å
- 5.06 Å

### Method 1: Shortcut, convert to the glancing angle first
1. Bragg's law uses the angle to the plane: $90^\circ - 30^\circ = 60^\circ$.
2. $2d\sin60^\circ = 2\lambda$ gives $d = \lambda/\sin60^\circ = 3.1/0.866 = 3.58$ Å.
3. For (110) planes of a cubic lattice $d = a/\sqrt2$, so $a = 3.58\sqrt2 = 5.06$ Å. **Answer (d).**

### Method 2: Why the others fail
1. (a) stops at the plane spacing $d$.
2. Using $30^\circ$ as the glancing angle gives $d = 6.2$ Å and $a = 8.77$ Å, which is (b).
3. (c) mixes the steps up; it does not come from $n = 2$ and the correct angle.

### Check it by computer
```python
import numpy as np
lam, n = 3.1, 2
d = n*lam/(2*np.sin(np.radians(60)))
print(d, d*np.sqrt(2))   # 3.58, 5.06
```

### Sources
- [Wikipedia: Bragg's law](https://en.wikipedia.org/wiki/Bragg%27s_law)
- [Wikipedia: Miller index, interplanar spacing](https://en.wikipedia.org/wiki/Miller_index)

## C15 | mcq | Particle physics · charge-conjugation selection rule | c | part=C
A proton and an antiproton form a bound state with $\ell = 0$ and total spin $0$ (spin singlet). Which decay is NOT possible?
- $e^+ + e^- + \gamma$
- $\mu^+ + \mu^- + \gamma$
- $\gamma + \gamma + \gamma$
- $\gamma + \gamma$

### Method 1: Shortcut, charge-conjugation parity
1. A particle-antiparticle pair of spin-$\tfrac12$ fermions has $C = (-1)^{\ell + s}$. Here $\ell = 0$, $s = 0$, so $C = +1$.
2. Each photon has $C = -1$, so $n$ photons have $C = (-1)^n$. Three photons give $C = -1$, which electromagnetism (which conserves $C$) forbids.
3. So $\gamma\gamma\gamma$ cannot occur. **Answer (c).** It is the same rule that lets para-positronium decay to two photons but not three.

### Method 2: Why the others are allowed
1. $\gamma\gamma$ has $C = +1$: allowed.
2. In $\mu^+\mu^-\gamma$ and $e^+e^-\gamma$ the lepton pair can be in a state with $C = -1$ (for example spin 1, $\ell = 0$), which with the photon's $-1$ gives $+1$: allowed.

### Sources
- [Wikipedia: C parity](https://en.wikipedia.org/wiki/C_parity)
- [Wikipedia: Positronium](https://en.wikipedia.org/wiki/Positronium)
