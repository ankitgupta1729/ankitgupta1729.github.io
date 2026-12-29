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
notes: This is the PhD paper. Questions are restated in our own words, and figures are described in words; open the official PDF for the exact wording and drawings.
---

## A1 | mcq | Geometry · nets of an octahedron | a | part=A
A regular octahedron has eight equilateral-triangle faces, four meeting at each of its six corners. Which flat sheet, cut along its outline and folded along the drawn lines, closes up into a regular octahedron? All four sheets are made of eight triangles.
- Three rows of a triangle grid: two triangles side by side on top (offset to the left), then a row of three, then a row of three directly below it
- A straight slanted strip of eight equilateral triangles, alternately pointing down and up
- A square with both diagonals drawn, with a triangle on each of its four sides (all eight pieces are right-angled isosceles triangles)
- A regular hexagon of six triangles around one central point, with one extra triangle on its top edge and one on its bottom edge

### Method 1: Shortcut, count the triangles at each corner
1. At every corner of the octahedron exactly four faces meet, so no point of a good net can have more than four triangles around it, and the faces must be equilateral.
2. Sheet (c) is made of right-angled triangles, not equilateral ones, so it cannot give a regular octahedron.
3. Sheet (d) has six triangles meeting at its centre. Six faces never meet at one corner of the octahedron, so (d) fails.
4. Sheet (b), the straight strip, wraps once round the solid's "waist" after six triangles; the seventh and eighth land on faces already covered, leaving the two opposite caps open.
5. Sheet (a) is one of the 11 genuine nets of the octahedron. **Answer (a).**

### Method 2: Label the faces by sign patterns
1. Put the corners at $\pm\hat x, \pm\hat y, \pm\hat z$. Each face has one corner on each axis, so a face is a sign pattern $(\pm,\pm,\pm)$: eight patterns for eight faces.
2. Rolling across an edge swaps exactly one corner for the opposite one on the same axis, so it flips one sign.
3. On a triangle grid, give each grid point one of three "axis colours" so that every small triangle has one of each. Unfold a sheet triangle by triangle and flip the sign of the colour of each new point.
4. A sheet folds into the octahedron exactly when its eight triangles get eight different sign patterns. The computer check below does this: sheet (a) gives all eight patterns, the strip (b) repeats some.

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
- $18\hat i + 48\hat j + 36\hat k$
- $-3\hat i + 2\hat j + 6\hat k$
- $-3\hat i - 2\hat j + 6\hat k$

### Method 1: Shortcut, tangent means perpendicular to the gradient
1. Check the point lies on the surface: $2(1)(3) + 4(4)(3) + 3(9) = 6 + 48 + 27 = 81$. Good.
2. The normal is $\nabla F = (6x^2z,\; 8yz,\; 2x^3 + 4y^2 + 6z) = (18, 48, 36)$ at $(1,2,3)$.
3. A tangent vector has zero dot product with the normal. For (a): $18(2) + 48(-3) + 36(3) = 36 - 144 + 108 = 0$. **Answer (a).**

### Method 2: Why the others fail
1. (b) is the normal itself, the opposite of tangent.
2. (c): $-54 + 96 + 216 = 258 \ne 0$. (d): $-54 - 96 + 216 = 66 \ne 0$. Neither lies in the tangent plane.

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

## A3 | mcq | Differential equations · phase curves | a | part=A
Two quantities obey $\dfrac{dx}{dt} = a\,y(t)$ and $\dfrac{dy}{dt} = a$, with $a$ a positive constant. The solutions trace a family of curves in the $xy$ plane. What kind of curves are they?
- Parabolas
- Circles
- Hyperbolas
- Ellipses

### Method 1: Shortcut, divide the two equations
1. Dividing removes time: $\dfrac{dx}{dy} = \dfrac{a y}{a} = y$.
2. Integrate: $x = \tfrac12 y^2 + C$.
3. Each constant $C$ gives a parabola opening along $+x$. **Answer (a).**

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
- $\sqrt{k_Ak_B/[m(k_B + k_A)]}$
- $\sqrt{2k_Ak_B/[m(k_B + 2k_A)]}$
- $\sqrt{\sqrt3\,k_Ak_B/[m(k_B + \sqrt3\,k_A)]}$

### Method 1: Shortcut, effective stiffness of the V, then series with B
1. Each A spring makes $\pi/3$ with the wall, so $\pi/6$ with the horizontal. If the knot moves a small $x$ horizontally, each A stretches by $x\cos(\pi/6) = \tfrac{\sqrt3}{2}x$.
2. Its tension's horizontal part is $k_A\tfrac{\sqrt3}{2}x\cdot\tfrac{\sqrt3}{2} = \tfrac34 k_A x$; the vertical parts of the two A springs cancel. Two of them give $k_V = \tfrac32 k_A$.
3. The massless knot passes the same force through B, so the V and B are in series: $k = \dfrac{k_V k_B}{k_V + k_B} = \dfrac{3k_Ak_B}{3k_A + 2k_B}$.
4. $\omega = \sqrt{k/m} = \sqrt{3k_Ak_B/[m(2k_B + 3k_A)]}$. **Answer (a).**

### Method 2: Why the others fail
1. (b) treats the V as a single spring $k_A$, ignoring that there are two and that they pull at an angle.
2. (c) counts two springs but forgets the $\cos^2(\pi/6) = 3/4$ factor; (d) uses $\cos$ instead of $\cos^2$ and the wrong angle.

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

## A5 | mcq | Mechanics · linear air drag | a | part=A
An object of mass $m$ falls from rest at $t = 0$. Besides gravity it feels a drag force $bv$ opposite its velocity. How far has it fallen at time $t = m/b$?
- $\dfrac{m^2g}{b^2}\cdot\dfrac1e$
- $\dfrac{m^2g}{b^2}\left(1 - \dfrac1e\right)$
- $\dfrac{m^2g}{b^2}(e - 1)$
- $\dfrac{m^2g}{b^2}\left(2 - \dfrac1e\right)$

### Method 1: Shortcut, use the time constant $\tau = m/b$
1. $m\dot v = mg - bv$ gives $v = g\tau(1 - e^{-t/\tau})$ with $\tau = m/b$.
2. Integrate: $x = g\tau t - g\tau^2(1 - e^{-t/\tau})$.
3. At $t = \tau$: $x = g\tau^2 - g\tau^2(1 - e^{-1}) = g\tau^2/e = \dfrac{m^2g}{b^2}\cdot\dfrac1e$. **Answer (a).**

### Method 2: Sanity checks on the options
1. Without drag the fall in time $\tau$ would be $\tfrac12 g\tau^2$, and drag can only reduce it. So the answer must be below $0.5\,g\tau^2$.
2. (a) gives $0.368\,g\tau^2$; (b) $0.632$, (c) $1.718$ and (d) $1.632$ all exceed the drag-free value.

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

## A6 | mcq | Mechanics · equilibrium of a disc | a | part=A
A frictionless disc of mass $m$ rests on the edges A and B of two platforms at equal height, with a gap between them. The line from the disc's centre C to A makes angle $\pi/3$ with the vertical (and by symmetry so does CB). What force does edge A exert on the disc?
- $mg$
- $mg/2$
- $mg/\sqrt3$
- $mg\sqrt3/2$

### Method 1: Shortcut, balance the vertical components
1. With no friction, each edge pushes along the line from the contact point to the centre, at $\pi/3$ to the vertical.
2. The horizontal parts of the two pushes cancel by symmetry. The vertical parts hold up the weight: $2N\cos(\pi/3) = mg$.
3. $\cos(\pi/3) = \tfrac12$, so $N = mg$. **Answer (a).**

### Method 2: Why the others fail
1. (b) $mg/2$ is what each edge would give if the pushes were vertical; tilted pushes must be larger.
2. (c) and (d) use $\tan$ or $\sin$ of the angle instead of $\cos$ in the vertical balance.

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Wikipedia: Mechanical equilibrium](https://en.wikipedia.org/wiki/Mechanical_equilibrium)

## A7 | mcq | Quantum mechanics · half oscillator | a | part=A
A particle of mass $m$ moves in one dimension in $V(x) = \tfrac12 kx^2$ for $x > 0$ and $V = \infty$ for $x \le 0$. What is its quantum ground-state energy?
- $\tfrac32\hbar\sqrt{k/m}$
- $\tfrac12\hbar\sqrt{k/m}$
- $\hbar\sqrt{k/m}$
- $\tfrac52\hbar\sqrt{k/m}$

### Method 1: Shortcut, keep only the odd oscillator states
1. The wall forces $\psi(0) = 0$. For $x > 0$ the equation is the ordinary oscillator's, so allowed states are full-oscillator states that vanish at the origin: the odd ones, $n = 1, 3, 5, \dots$
2. The lowest odd state is $n = 1$, with $E = (1 + \tfrac12)\hbar\omega$, $\omega = \sqrt{k/m}$.
3. $E_0 = \tfrac32\hbar\sqrt{k/m}$. **Answer (a).**

### Method 2: Why the others fail
1. (b) is the full oscillator's ground state; its Gaussian is not zero at $x = 0$, so the wall rules it out.
2. (c) is not an oscillator level at all. (d), $\tfrac52\hbar\omega$, is the full oscillator's $n = 2$ level, an even state, so the wall removes it too. The half oscillator's levels are $\tfrac32, \tfrac72, \tfrac{11}{2}, \dots$ times $\hbar\omega$.

### Sources
- [Lesson: The quantum harmonic oscillator](/lessons/harmonic-oscillator-quantum)
- [Wikipedia: Quantum harmonic oscillator](https://en.wikipedia.org/wiki/Quantum_harmonic_oscillator)

## A8 | mcq | Quantum mechanics · oscillator eigenfunctions | a | part=A
In units with $m = \hbar = \omega = 1$, a harmonic-oscillator eigenfunction (not normalised) is $\psi_a = (2x^3 - 3x)e^{-x^2/2}$. Which pair of other (unnormalised) eigenfunctions are closest to it in energy?
- $(2x^2 - 1)e^{-x^2/2}$ and $(4x^4 - 12x^2 + 3)e^{-x^2/2}$
- $e^{-x^2/2}$ and $(2x^2 - 1)e^{-x^2/2}$
- $x\,e^{-x^2/2}$ and $(4x^5 - 20x^3 + 15x)e^{-x^2/2}$
- $(2x^2 - 1)e^{-x^2/2}$ and $(4x^5 + 20x^3 + 15x)e^{-x^2/2}$

### Method 1: Shortcut, read off $n$ from the highest power
1. Eigenfunctions are $H_n(x)e^{-x^2/2}$ with energy $n + \tfrac12$, and $H_n$ has degree $n$. $\psi_a$ has degree 3, so $n = 3$ ($H_3 = 8x^3 - 12x = 4(2x^3 - 3x)$).
2. The nearest levels are $n = 2$ and $n = 4$: $H_2 = 4x^2 - 2 \propto 2x^2 - 1$ and $H_4 = 16x^4 - 48x^2 + 12 \propto 4x^4 - 12x^2 + 3$.
3. That is pair (a). **Answer (a).**

### Method 2: Why the others fail
1. (b) is $n = 0$ and $n = 2$; $n = 0$ is two levels away.
2. (c) is $n = 1$ and $n = 5$, both two levels away.
3. In (d), $4x^5 + 20x^3 + 15x$ is not a Hermite polynomial (the true $H_5 \propto 4x^5 - 20x^3 + 15x$), so it is not an eigenfunction at all.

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

## A9 | mcq | Quantum mechanics · angular momentum | a | part=A
A particle's normalised wavefunction is $\psi(x,y,z) = \dfrac{\alpha^{5/2}}{\sqrt\pi}\,z\,e^{-\alpha\sqrt{x^2+y^2+z^2}}$. What are its orbital quantum number $\ell$, the value of $L^2$ and the value of $L_z$?
- $1;\ 2\hbar^2;\ 0$
- $0;\ 0;\ 0$
- $1;\ 2\hbar^2;\ \hbar$
- $2;\ 6\hbar^2;\ 0$

### Method 1: Shortcut, $z = r\cos\theta$
1. Write $\psi = \dfrac{\alpha^{5/2}}{\sqrt\pi}\,r e^{-\alpha r}\cos\theta$. The angle part $\cos\theta$ is $Y_{1,0}$ up to a constant.
2. So $\ell = 1$, $L^2 = \ell(\ell+1)\hbar^2 = 2\hbar^2$, and $m = 0$ gives $L_z = 0$.
3. **Answer (a).** (It is the hydrogen-like $2p_z$ shape.)

### Method 2: Why the others fail
1. (b) would need no angle dependence at all, but $\psi$ changes sign with $z$.
2. (c) would need $e^{i\phi}$, i.e. $x + iy$, not $z$. (d) would need a quadratic angular factor such as $3z^2 - r^2$.

### Sources
- [Lesson: Angular momentum and spin](/lessons/angular-momentum-and-spin)
- [Wikipedia: Spherical harmonics](https://en.wikipedia.org/wiki/Spherical_harmonics)

## A10 | mcq | Electrostatics · force on a charged hemisphere | a | part=A
A thin spherical shell of radius $R$ carries uniform surface charge density $\sigma$. It is cut into two equal hemispheres. What is the electrostatic force between the two halves?
- $\dfrac{\pi}{2}\dfrac{\sigma^2R^2}{\epsilon_0}$
- $\dfrac{\pi}{4}\dfrac{\sigma^2R^2}{\epsilon_0}$
- $\pi\dfrac{\sigma^2R^2}{\epsilon_0}$
- $2\pi\dfrac{\sigma^2R^2}{\epsilon_0}$

### Method 1: Shortcut, outward pressure times the shadow area
1. The field just outside is $\sigma/\epsilon_0$ and inside is $0$; a surface element feels the average, $\sigma/(2\epsilon_0)$, so the outward pressure is $P = \sigma^2/(2\epsilon_0)$.
2. The net force on a hemisphere from a uniform pressure equals $P$ times its projected (flat) area $\pi R^2$.
3. $F = \dfrac{\sigma^2}{2\epsilon_0}\pi R^2 = \dfrac{\pi}{2}\dfrac{\sigma^2R^2}{\epsilon_0}$. **Answer (a).**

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

## A11 | mcq | Electrostatics · multipole expansion | a | part=A
Three charges sit on the $z$ axis: $-q$ at $(0,0,d)$, $+\alpha q$ at the origin and $-\beta q$ at $(0,0,-d)$. The numbers $\alpha$ and $\beta$ are chosen so that the monopole and dipole terms of the potential vanish. What is the quadrupole term of the potential at a point $(x, y, 0)$ in the $xy$ plane?
- $\dfrac{q}{4\pi\epsilon_0}\dfrac{d^2}{(x^2+y^2)^{3/2}}$
- $\dfrac{q}{2\pi\epsilon_0}\dfrac{d^2}{(x^2+y^2)^{3/2}}$
- $0$
- $\dfrac{q}{4\pi\epsilon_0}\dfrac{1}{(x^2+y^2)^{1/2}}$

### Method 1: Shortcut, expand the exact potential in the plane
1. No dipole: $\sum q_i z_i = -qd + \beta q d = 0$, so $\beta = 1$. No monopole: $-q + \alpha q - q = 0$, so $\alpha = 2$.
2. In the plane, with $s = \sqrt{x^2+y^2}$, the exact potential is $V = \dfrac{q}{4\pi\epsilon_0}\left(\dfrac{2}{s} - \dfrac{2}{\sqrt{s^2+d^2}}\right)$.
3. For $s \gg d$, $\dfrac{1}{\sqrt{s^2+d^2}} \approx \dfrac1s\left(1 - \dfrac{d^2}{2s^2}\right)$, so $V \approx \dfrac{q}{4\pi\epsilon_0}\dfrac{d^2}{s^3}$, the first surviving (quadrupole) term. **Answer (a).**

### Method 2: Use the quadrupole formula
1. The axial quadrupole moment is $Q_{zz} = \sum q_i(3z_i^2 - r_i^2) = 2(-q)(2d^2) = -4qd^2$.
2. The quadrupole potential is $\dfrac{1}{4\pi\epsilon_0}\dfrac{Q_{zz}}{4r^3}(3\cos^2\theta - 1)$. In the plane $\theta = \pi/2$, so the bracket is $-1$.
3. $V = \dfrac{1}{4\pi\epsilon_0}\dfrac{4qd^2}{4s^3} = \dfrac{q d^2}{4\pi\epsilon_0 s^3}$, the same. (b) is twice this, (c) would need the quadrupole to vanish too, and (d) has monopole form, which is zero by construction.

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

## A12 | mcq | Gravitation · negative effective mass of bubbles | a | part=A
Two spherical gas bubbles, radii $r_1$ and $r_2$, float in an infinite fluid of density $\rho$; the gas has density $\rho_g < \rho$. Their centres are a distance $R \gg r_1, r_2$ apart and only gravity acts. What happens?
- They move towards each other, with attractive force $F = G(\rho - \rho_g)^2\left(\tfrac{4\pi}{3}\right)^2\dfrac{r_1^3r_2^3}{R^2}$
- They move towards each other, with attractive force $F = G(\rho - \rho_g)^2\left(\tfrac{4\pi}{3}\right)\dfrac{r_1^3r_2^3}{R^2}$
- They move apart, with repulsive force $F = G(\rho - \rho_g)^2\left(\tfrac{4\pi}{3}\right)^2\dfrac{r_1^3r_2^3}{R^2}$
- They move apart, with repulsive force $F = G(\rho - \rho_g)^2\left(\tfrac{4\pi}{3}\right)\dfrac{r_1^3r_2^3}{R^2}$

### Method 1: Shortcut, a bubble is a negative mass
1. A uniform infinite fluid exerts no net pull anywhere, so only the "missing mass" matters. Each bubble acts like a mass $-m_i$ with $m_i = (\rho - \rho_g)\tfrac{4\pi}{3}r_i^3$.
2. Bubble 1's deficit makes a field pointing away from it, of size $Gm_1/R^2$. Bubble 2, with effective mass $-m_2$, feels a force opposite to that field, i.e. towards bubble 1.
3. So they attract, with $F = Gm_1m_2/R^2 = G(\rho-\rho_g)^2\left(\tfrac{4\pi}{3}\right)^2\dfrac{r_1^3r_2^3}{R^2}$. **Answer (a).**

### Method 2: Buoyancy picture
1. Near bubble 1 the fluid is pulled less towards that spot, so the fluid's own pressure field around it acts like an anti-gravity source; the buoyant push on bubble 2 points up that "anti-field", which is towards bubble 1.
2. The product of two negative masses is positive, the same as ordinary attraction. The force must contain each volume once, so $(4\pi/3)^2$ appears; options (b) and (d) carry only one factor and have the wrong dimensions.
3. (c) and (d) get the sign wrong: one bubble alone would be repelled by a normal mass, but two bubbles attract.

### Sources
- [Lesson: Waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [Wikipedia: Buoyancy](https://en.wikipedia.org/wiki/Buoyancy)

## A13 | mcq | Thermodynamics · entropy of mixing water | a | part=A
$M$ kg of water at temperature $T_a$ is mixed, at constant pressure and with no heat lost, with $M$ kg of water at $T_b$. The specific heat at constant pressure is $C_p$. What is the entropy change of the system?
- $\Delta S = MC_p\ln\left\{1 + \dfrac{(T_a - T_b)^2}{4T_aT_b}\right\}$
- $\Delta S = MC_p\ln\left\{1 - \dfrac{(T_a + T_b)^2}{4T_aT_b}\right\}$
- $\Delta S = MC_p\ln\left\{1 + \dfrac{4T_aT_b}{(T_a - T_b)^2}\right\}$
- $\Delta S = MC_p\ln\left\{\dfrac{T_a + T_b}{\sqrt{T_aT_b}}\right\}$

### Method 1: Shortcut, final temperature is the average
1. Equal masses reach $T_f = \tfrac12(T_a + T_b)$.
2. $\Delta S = MC_p\ln\dfrac{T_f}{T_a} + MC_p\ln\dfrac{T_f}{T_b} = MC_p\ln\dfrac{(T_a+T_b)^2}{4T_aT_b}$.
3. Since $(T_a+T_b)^2 = 4T_aT_b + (T_a - T_b)^2$, this is $MC_p\ln\left\{1 + \dfrac{(T_a-T_b)^2}{4T_aT_b}\right\}$. **Answer (a).**

### Method 2: Test with equal temperatures
1. If $T_a = T_b$ nothing happens, so $\Delta S$ must be $0$.
2. (a) gives $\ln 1 = 0$. (b) gives $\ln 0$, undefined. (c) blows up. (d) gives $MC_p\ln 2 \ne 0$.
3. Only (a) survives, and it is positive whenever $T_a \ne T_b$, as the second law demands.

### Sources
- [Lesson: Laws of thermodynamics](/lessons/thermodynamics-laws)
- [Wikipedia: Entropy (classical thermodynamics)](https://en.wikipedia.org/wiki/Entropy_(classical_thermodynamics))

## A14 | mcq | Statistical mechanics · counting arrangements | a | part=A
A string holds 8 beads in a row: $n$ identical red beads and $8 - n$ identical blue ones. All arrangements are equally likely. Replacing one red bead by a blue one changes the entropy from $S$ to $S + k_B\ln 2$. What is $n$?
- 6
- 2
- 4
- 8

### Method 1: Shortcut, the ratio of multiplicities is 2
1. $S = k_B\ln\Omega$ with $\Omega = \binom{8}{n}$. After the swap there are $n - 1$ red beads.
2. We need $\dbinom{8}{n-1}\Big/\dbinom{8}{n} = \dfrac{n}{9-n} = 2$.
3. So $n = 18 - 2n$, giving $n = 6$: $\binom86 = 28 \to \binom85 = 56$. **Answer (a).**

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

## A15 | mcq | Thermodynamics · state functions on a PV diagram | a | part=A note="TIFR's posted paper says an arrow on segment MN was misdrawn in an earlier version and has been fixed; the question and its answer were not affected."
On a $P$-$V$ diagram, four states form a rectangle: K (high pressure, small volume), L (high pressure, large volume), M (low pressure, small volume) and N (low pressure, large volume). An ideal gas goes from K to N by three routes: K→L→N, straight along the diagonal K→N, and K→M→N. Which statement is true?
- The change in internal energy is the same along each path
- The same work is done along each path
- The same heat is added to the gas along each path
- No work is done along the path K→N

### Method 1: Shortcut, internal energy is a state function
1. Internal energy depends only on the state, and all three routes start at K and end at N.
2. So $\Delta U = U_N - U_K$ for every route. **Answer (a).**

### Method 2: Why the others fail
1. Work is the area under the path. K→L→N runs at high pressure while the volume grows, K→M→N at low pressure, and the diagonal in between, so the three works differ. That rules out (b).
2. Heat $Q = \Delta U + W$ then differs too, ruling out (c).
3. Along the diagonal the volume grows, so $W = \int P\,dV > 0$, ruling out (d).

### Sources
- [Lesson: Laws of thermodynamics](/lessons/thermodynamics-laws)
- [Wikipedia: State function](https://en.wikipedia.org/wiki/State_function)

## A16 | mcq | Digital electronics · fault finding with a timing diagram | a | part=A
A circuit is drawn as: input A (pin 1) into an inverter (output pin 2); pin 2 and a second input B (pin 3) go into an OR gate (output pin 4); pin 4 goes through a second inverter to the output Y (pin 5). The measured logic levels over seven equal time slots are:

| slot | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| pin 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 |
| pin 2 | 1 | 0 | 1 | 0 | 1 | 0 | 1 |
| pin 3 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |
| pin 4 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| pin 5 | 1 | 1 | 0 | 1 | 1 | 1 | 1 |

What is wrong with the instrument?
- An AND gate is used where an OR gate should have been used
- The input inverter acts like an OR gate
- Pin 4 is shorted to ground
- The output inverter is faulty

### Method 1: Shortcut, test the middle gate's truth table
1. Pin 2 is always the opposite of pin 1, so the input inverter works. Pin 5 is always the opposite of pin 4, so the output inverter works.
2. Pin 4 is 1 only in slot 3, where pins 2 and 3 are both 1. In slot 1 pin 2 is 1 but pin 4 is 0, which an OR gate would never do.
3. "1 only when both inputs are 1" is AND. **Answer (a).**

### Method 2: Why the others fail
1. (b): pin 2 is exactly NOT pin 1 in every slot.
2. (c): pin 4 does go high in slot 3, so it is not stuck at ground.
3. (d): pin 5 is NOT pin 4 in every slot.

### Sources
- [Lesson: Combinational circuits](/lessons/combinational-circuits)
- [Wikipedia: Logic gate](https://en.wikipedia.org/wiki/Logic_gate)

## A17 | mcq | Digital electronics · NAND-only circuits | a | part=A
What is the smallest number of two-input NAND gates that can produce $Y = \bar A B + \bar C$ from the inputs $A$, $B$, $C$?
- 3
- 7
- 4
- 6

### Method 1: Shortcut, De Morgan once
1. $\bar A B + \bar C = \overline{\overline{\bar A B}\cdot C}$, which is $\text{NAND}\big(\text{NAND}(\bar A, B),\, C\big)$.
2. $\bar A$ itself is $\text{NAND}(A, A)$.
3. Gates: $g_1 = \text{NAND}(A,A)$, $g_2 = \text{NAND}(g_1, B)$, $Y = \text{NAND}(g_2, C)$. That is 3 gates. **Answer (a).**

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

## A18 | mcq | Experimental physics · Poisson counting statistics | a | part=A
A student times decays of a source with a 13,000-year half-life and writes down these counts per 10 s: 158, 146, 145, 163, 154, 163, 160, 160, 152, 157, 154, 156, 149, 168, 152. The teacher suspects the numbers were made up. Why?
- The variance is much less than the mean, unlike what is expected for a Poisson distribution
- The standard deviation is much less than the variance, as expected for a Poisson distribution
- The median is less than the mean, unlike what is expected for a Poisson distribution
- The median is greater than the mean, as expected for a Poisson distribution

### Method 1: Shortcut, Poisson counts have variance equal to the mean
1. With a half-life of 13,000 years the rate is constant, so the counts should be Poisson with variance about equal to the mean.
2. The mean is $155.8$; the sample variance is only about $42$, a quarter of what Poisson needs (spread $\sqrt{156} \approx 12.5$, but the data spread is about $6.5$).
3. The numbers are too tidy. **Answer (a).**

### Method 2: Why the others fail
1. (b) and (d) describe things that would not raise suspicion, and (b) is just arithmetic: for any variance above 1, the standard deviation is smaller than the variance.
2. (c): here the median (156) is in fact slightly above the mean, and for Poisson the median sits close to the mean anyway, so the median gives no clue.

### Check it by computer
```python
import numpy as np
d = np.array([158,146,145,163,154,163,160,160,152,157,154,156,149,168,152])
print(d.mean(), d.var(ddof=1), np.median(d))   # 155.8, 42.0, 156
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Wikipedia: Poisson distribution](https://en.wikipedia.org/wiki/Poisson_distribution)
