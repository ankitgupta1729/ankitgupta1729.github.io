---
id: jam-2024-ma
exam: iit-jam
year: 2024
subject: Mathematics
title: IIT JAM 2024, Mathematics (MA)
paper: https://jam.iitkgp.ac.in/docs/2024_MA_QP_AK.pdf
source: official
status: verified
key: Every answer was checked against the official answer key printed with the master paper in the JAM archive (https://jam.iitkgp.ac.in/docs/2024_MA_QP_AK.pdf); the same master paper, set by IIT Madras for JAM 2024, is also on the JAM 2026 previous papers page (https://jam2026.iitb.ac.in/files/MA2024.pdf). All 60 keyed answers agree with our own working.
marking: 60 questions, 100 marks, 3 hours. Section A has 30 single-answer MCQs (Q1 to Q10 carry 1 mark, minus 1/3 for a wrong answer; Q11 to Q30 carry 2 marks, minus 2/3). Section B has 10 multiple-select questions (Q31 to Q40, 2 marks, all correct options needed, no negative or partial marks). Section C has 20 numerical answers (Q41 to Q50 carry 1 mark, Q51 to Q60 carry 2 marks, no negative marks).
notes: Questions are restated in our own words with the exact data; open the official master paper for the exact wording. Notation from the paper: Z_n is the integers modulo n, S_n the symmetric group, A_n the alternating group, M_n(R) the real n x n matrices, P_n(x) the real polynomials of degree at most n (with 0), and log is the natural logarithm.
---

## Q1 | mcq | Differential equations · Bernoulli equation | b | m=1 neg=0.33 part=A
Let $y_c : \mathbb{R} \to (0, \infty)$ solve $\dfrac{dy}{dx} - y + y^3 = 0$ with $y(0) = c > 0$. For every $c > 0$, which is true?
- $\lim_{x\to\infty} y_c(x) = 0$
- $\lim_{x\to\infty} y_c(x) = 1$
- $\lim_{x\to\infty} y_c(x) = e$
- $\lim_{x\to\infty} y_c(x)$ does not exist

### Method 1: Shortcut, read the sign of $y'$
1. Write the equation as $y' = y - y^3 = y(1 - y)(1 + y)$.
2. For $0 < y < 1$ the right side is positive, so $y$ rises; for $y > 1$ it is negative, so $y$ falls. Either way the solution is pushed towards the equilibrium $y = 1$, and it cannot cross it (uniqueness).
3. So $y_c(x) \to 1$ for every $c > 0$. **Answer (b).**
4. $0$ is also an equilibrium, but it repels positive solutions; $e$ is not an equilibrium at all.

### Method 2: Solve it as a Bernoulli equation
1. Put $v = y^{-2}$. Then $v' = -2y^{-3}y' = -2y^{-2} + 2 = -2v + 2$.
2. So $v = 1 + (c^{-2} - 1)e^{-2x}$ and $y = \left(1 + (c^{-2} - 1)e^{-2x}\right)^{-1/2}$.
3. As $x \to \infty$, $v \to 1$, so $y \to 1$.

### Check it by computer
```python
from math import exp
for c in [0.1, 1, 5]:
    print(c, (1 + (c**-2 - 1)*exp(-2*30))**-0.5)
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Bernoulli differential equation](https://en.wikipedia.org/wiki/Bernoulli_differential_equation)

## Q2 | mcq | Multivariable calculus · partial derivatives | a | m=1 neg=0.33 part=A
For a twice continuously differentiable $g : \mathbb{R} \to \mathbb{R}$, let $u_g(x, y) = \dfrac{1}{y}\displaystyle\int_{-y}^{y} g(x + t)\,dt$ for $x \in \mathbb{R}$, $y > 0$. Which identity holds for every such $g$?
- $\dfrac{\partial^2 u_g}{\partial x^2} = \dfrac{2}{y}\dfrac{\partial u_g}{\partial y} + \dfrac{\partial^2 u_g}{\partial y^2}$
- $\dfrac{\partial^2 u_g}{\partial x^2} = \dfrac{1}{y}\dfrac{\partial u_g}{\partial y} + \dfrac{\partial^2 u_g}{\partial y^2}$
- $\dfrac{\partial^2 u_g}{\partial x^2} = \dfrac{2}{y}\dfrac{\partial u_g}{\partial y} - \dfrac{\partial^2 u_g}{\partial y^2}$
- $\dfrac{\partial^2 u_g}{\partial x^2} = \dfrac{1}{y}\dfrac{\partial u_g}{\partial y} - \dfrac{\partial^2 u_g}{\partial y^2}$

### Method 1: Shortcut, test with $g(s) = s^2$
1. With $g(s) = s^2$: $\int_{-y}^{y}(x + t)^2\,dt = 2x^2y + \frac{2y^3}{3}$, so $u = 2x^2 + \frac{2y^2}{3}$.
2. Then $u_{xx} = 4$, $u_y = \frac{4y}{3}$, $u_{yy} = \frac43$.
3. (a): $\frac{2}{y}\cdot\frac{4y}{3} + \frac43 = \frac83 + \frac43 = 4$. It matches.
4. (b) gives $\frac43 + \frac43 = \frac83$, (c) gives $\frac83 - \frac43 = \frac43$, (d) gives $0$. Only (a) survives. **Answer (a).**

### Method 2: The general proof
1. Let $G' = g$. Then $yu = G(x + y) - G(x - y)$.
2. Differentiate twice in $y$: $(yu)_{yy} = g'(x + y) - g'(x - y)$. Twice in $x$: $(yu)_{xx} = g'(x + y) - g'(x - y)$.
3. So $(yu)_{yy} = y\,u_{xx}$. Since $(yu)_{yy} = 2u_y + y\,u_{yy}$, dividing by $y$ gives $u_{xx} = \frac{2}{y}u_y + u_{yy}$. This is the radial wave equation in disguise.

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols('x y', positive=True)
G = sp.Function('G')
u = (G(x + y) - G(x - y))/y
print(sp.simplify(sp.diff(u, x, 2) - (2/y*sp.diff(u, y) + sp.diff(u, y, 2))))
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Leibniz integral rule](https://en.wikipedia.org/wiki/Leibniz_integral_rule)

## Q3 | mcq | Differential equations · first order linear | a | m=1 neg=0.33 part=A
On $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, $y$ solves $\dfrac{dy}{dx} = 1 + y\sec x$ with $y(0) = 0$. Find $y\left(\frac{\pi}{6}\right)$.
- $\sqrt3\,\log\frac32$
- $\frac{\sqrt3}{2}\log\frac32$
- $\frac{\sqrt3}{2}\log 3$
- $\sqrt3\,\log 3$

### Method 1: Shortcut, integrating factor $\frac{1}{\sec x + \tan x}$
1. Write it as $y' - (\sec x)\,y = 1$. An integrating factor is $\mu = e^{-\int \sec x\,dx} = \frac{1}{\sec x + \tan x} = \frac{\cos x}{1 + \sin x}$.
2. Then $(\mu y)' = \mu = \frac{\cos x}{1 + \sin x}$, which integrates to $\log(1 + \sin x)$. With $y(0) = 0$ the constant is 0.
3. So $y = (\sec x + \tan x)\log(1 + \sin x)$.
4. At $\frac{\pi}{6}$: $\sec + \tan = \frac{2}{\sqrt3} + \frac{1}{\sqrt3} = \sqrt3$ and $1 + \sin = \frac32$. **Answer (a): $\sqrt3\log\frac32$.**
5. (b) halves the factor $\sec x + \tan x$, a slip from using $\sec x$ alone; (c) and (d) use $\log 3$, which forgets the $1 +$.

### Check it by computer
```python
from scipy.integrate import solve_ivp
from math import pi, cos, sqrt, log
s = solve_ivp(lambda x, y: 1 + y/cos(x), [0, pi/6], [0], rtol=1e-10, atol=1e-12)
print(s.y[0][-1], sqrt(3)*log(1.5))
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Integrating factor](https://en.wikipedia.org/wiki/Integrating_factor)

## Q4 | mcq | Differential equations · orthogonal trajectories | a | m=1 neg=0.33 part=A
$\mathcal{F}$ is the family of curves $x^2 + 2hxy + y^2 = 1$, $-1 < h < 1$. Which differential equation describes the orthogonal trajectories of $\mathcal{F}$?
- $(x^2y - y^3 + y)\dfrac{dy}{dx} - (xy^2 - x^3 + x) = 0$
- $(x^2y - y^3 + y)\dfrac{dy}{dx} + (xy^2 - x^3 + x) = 0$
- $(x^2y + y^3 + y)\dfrac{dy}{dx} - (xy^2 + x^3 + x) = 0$
- $(x^2y + y^3 + y)\dfrac{dy}{dx} + (xy^2 + x^3 + x) = 0$

### Method 1: Shortcut, eliminate $h$, then flip the slope
1. Differentiate: $2x + 2h(y + xy') + 2yy' = 0$, so $y' = -\dfrac{x + hy}{hx + y}$.
2. From the curve, $h = \dfrac{1 - x^2 - y^2}{2xy}$. Substituting and simplifying gives $y' = \dfrac{y(x^2 - y^2 + 1)}{x(x^2 - y^2 - 1)}$ for the family.
3. Orthogonal trajectories have slope $-1/y'$: $\dfrac{dy}{dx} = -\dfrac{x(x^2 - y^2 - 1)}{y(x^2 - y^2 + 1)}$.
4. Cross-multiply: $(x^2y - y^3 + y)\,y' + x(x^2 - y^2 - 1) = 0$, that is $(x^2y - y^3 + y)\,y' - (xy^2 - x^3 + x) = 0$. **Answer (a).**
5. (b) has the sign of the second bracket wrong, which is the family itself turned round, not its orthogonal set; (c) and (d) have $+y^3$, which cannot come from $x^2 + y^2$ terms that cancel.

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols('x y')
h = (1 - x**2 - y**2)/(2*x*y)
slope = -(x + h*y)/(h*x + y)
orth = -1/slope
print(sp.simplify((x**2*y - y**3 + y)*orth - (x*y**2 - x**3 + x)))
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Orthogonal trajectory](https://en.wikipedia.org/wiki/Orthogonal_trajectory)

## Q5 | mcq | Group theory · groups of order pq | a | m=1 neg=0.33 part=A
$G$ is a group of order 39 with exactly one subgroup of order 3 and exactly one subgroup of order 13. Which is true?
- $G$ is necessarily cyclic
- $G$ is abelian but need not be cyclic
- $G$ need not be abelian
- $G$ has 13 elements of order 13

### Method 1: Shortcut, two normal subgroups of coprime order
1. A subgroup that is the only one of its order is normal (every conjugate has the same order). So $H$ (order 3) and $K$ (order 13) are both normal.
2. $H \cap K = \{e\}$ (orders are coprime) and $|HK| = 39$, so $G \cong H \times K \cong \mathbb{Z}_3 \times \mathbb{Z}_{13} \cong \mathbb{Z}_{39}$. **Answer (a).**
3. (b) and (c) are weaker claims that fail because $G$ is forced to be cyclic. (d) is false: the subgroup of order 13 holds 12 elements of order 13, not 13.

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [Direct product of groups](https://en.wikipedia.org/wiki/Direct_product_of_groups)

## Q6 | mcq | Group theory · groups of units | d | m=1 neg=0.33 part=A
$U(n)$ is the group of units of $\mathbb{Z}_n$ under multiplication modulo $n$. Which is true?
- $U(5) \cong U(8)$
- $U(10) \cong U(12)$
- $U(8) \cong U(10)$
- $U(8) \cong U(12)$

### Method 1: Shortcut, cyclic or Klein four?
1. All four groups have order 4, so each is either $\mathbb{Z}_4$ or the Klein group $\mathbb{Z}_2 \times \mathbb{Z}_2$.
2. $U(5)$: 2 has order 4, cyclic. $U(10) = \{1, 3, 7, 9\}$: 3 has order 4, cyclic.
3. $U(8) = \{1, 3, 5, 7\}$ and $U(12) = \{1, 5, 7, 11\}$: every element squares to 1, both Klein.
4. So $U(8) \cong U(12)$. **Answer (d).** (a), (b) and (c) each pair a cyclic group with a Klein group.

### Check it by computer
```python
from math import gcd
def orders(n):
    U = [r for r in range(1, n) if gcd(r, n) == 1]
    return sorted(next(k for k in range(1, n) if pow(r, k, n) == 1) for r in U)
for n in [5, 8, 10, 12]:
    print(n, orders(n))
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Multiplicative group of integers modulo n](https://en.wikipedia.org/wiki/Multiplicative_group_of_integers_modulo_n)

## Q7 | mcq | Group theory · orders in symmetric groups | a | m=1 neg=0.33 part=A
Which statement about the symmetric group $S_{13}$ is true?
- $S_{13}$ has an element of order 42
- $S_{13}$ has no element of order 35
- $S_{13}$ has an element of order 27
- $S_{13}$ has no element of order 60

### Method 1: Shortcut, order is the lcm of disjoint cycle lengths
1. An element of $S_{13}$ has order $\operatorname{lcm}$ of its cycle lengths, and the lengths add up to at most 13.
2. $42 = \operatorname{lcm}(2, 3, 7)$ with $2 + 3 + 7 = 12 \le 13$. So order 42 exists. **Answer (a).**
3. (b) is false: a 5-cycle and a disjoint 7-cycle use 12 points and give order 35. (c) is false: order 27 needs a 27-cycle. (d) is false: cycles of length 3, 4, 5 use 12 points and give order 60.

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Landau's function](https://en.wikipedia.org/wiki/Landau%27s_function)

## Q8 | mcq | Group theory · conjugacy | a | m=1 neg=0.33 part=A
A finite group $G$ has a non-identity element that is conjugate to its own inverse. Which is true?
- The order of $G$ is necessarily even
- The order of $G$ is not necessarily even
- $G$ is necessarily cyclic
- $G$ is necessarily abelian but need not be cyclic

### Method 1: Shortcut, the conjugating element squares into the centraliser
1. Say $gxg^{-1} = x^{-1}$ with $x \ne e$. Then $g^2 x g^{-2} = g x^{-1} g^{-1} = x$, so $g^2$ commutes with $x$.
2. If $|G|$ were odd, $g$ would have odd order, so $g$ is a power of $g^2$; then $g$ commutes with $x$ and $x = x^{-1}$, so $x^2 = e$. An element of order 2 in a group of odd order is impossible (Lagrange). Contradiction.
3. So $|G|$ must be even. **Answer (a).**
4. (b) is the negation of a true statement. (c) and (d) fail for $S_3$: a transposition is conjugate to its inverse, yet $S_3$ is not abelian.

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [Conjugacy class](https://en.wikipedia.org/wiki/Conjugacy_class)

## Q9 | mcq | Linear algebra · systems and subspaces | d | m=1 neg=0.33 part=A
P: if $Ax = b$ has a unique solution, with $A$ an $m \times n$ real matrix and $b$ an $m \times 1$ vector, then $m = n$. Q: if $W$ is a subspace of a non-zero vector space $V$, then for all $u, v \in V \setminus W$, $u + v \in V \setminus W$. Which is right?
- both P and Q are true
- P is true and Q is false
- P is false and Q is true
- both P and Q are false

### Method 1: Shortcut, one small counterexample each
1. P: take $A = \begin{pmatrix}1\\1\end{pmatrix}$ ($2 \times 1$) and $b = \begin{pmatrix}1\\1\end{pmatrix}$. The only solution is $x = 1$, yet $m = 2 \ne 1 = n$. P is false.
2. Q: take $u \notin W$ and $v = -u$, also outside $W$. Then $u + v = 0 \in W$. Q is false.
3. **Answer (d).** A unique solution only needs $\operatorname{rank} A = n \le m$; tall systems can have one.

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Rouché–Capelli theorem](https://en.wikipedia.org/wiki/Rouch%C3%A9%E2%80%93Capelli_theorem)

## Q10 | mcq | Differential equations · variation of parameters | b | m=1 neg=0.33 part=A
$g : \mathbb{R} \to \mathbb{R}$ is continuous. Which function solves $y'' + y = g(x)$ with $y(0) = 0$, $y'(0) = 1$?
- $y = \sin x - \int_0^x \sin(x - t)\,g(t)\,dt$
- $y = \sin x + \int_0^x \sin(x - t)\,g(t)\,dt$
- $y = \sin x - \int_0^x \cos(x - t)\,g(t)\,dt$
- $y = \sin x + \int_0^x \cos(x - t)\,g(t)\,dt$

### Method 1: Shortcut, test with $g = 1$
1. With $g = 1$ the true solution is $y = 1 - \cos x + \sin x$ (particular solution 1, then fit $y(0) = 0$, $y'(0) = 1$).
2. (b): $\int_0^x \sin(x - t)\,dt = 1 - \cos x$, so (b) gives $\sin x + 1 - \cos x$. It matches. **Answer (b).**
3. (a) gives $\sin x - 1 + \cos x$, wrong sign. (c) and (d) add $\mp\sin x$, which breaks $y'(0) = 1$ when $g = 1$ ((d) gives $y'(0) = 1 + g(0) = 2$).

### Method 2: Why (b) always works
1. $\sin x$ handles the initial data: $\sin 0 = 0$, $\cos 0 = 1$.
2. For $y_p = \int_0^x \sin(x - t)g(t)\,dt$: $y_p' = \int_0^x \cos(x - t)g(t)\,dt$ (the boundary term is $\sin 0 \cdot g(x) = 0$) and $y_p'' = g(x) - y_p$. So $y_p'' + y_p = g$ with $y_p(0) = y_p'(0) = 0$.

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Variation of parameters](https://en.wikipedia.org/wiki/Variation_of_parameters)

## Q11 | mcq | Group theory · orders in permutation groups | a | m=2 neg=0.67 part=A
Which group has elements of orders 1, 2, 3, 4 and 5, but no element of order 6 or more?
- the alternating group $A_6$
- the alternating group $A_5$
- $S_6$
- $S_5$

### Method 1: Shortcut, list the even cycle types
1. $A_5$ has no element of order 4: a 4-cycle is odd, and in $S_5$ a 4-cycle cannot be paired with a disjoint transposition. So (b) fails.
2. $S_5$ and $S_6$ contain $(1\,2\,3)(4\,5)$ of order 6. So (c) and (d) fail.
3. $A_6$: $(1\,2\,3\,4)(5\,6)$ is even of order 4, a 5-cycle gives 5, $(1\,2)(3\,4)$ gives 2, a 3-cycle gives 3. Order 6 would need $(abc)(de)$ (odd) or a 6-cycle (odd); both are odd, and the only other even types in $S_6$ give orders 1, 2, 3, 4, 5. **Answer (a).**

### Check it by computer
```python
from itertools import permutations
from sympy.combinatorics import Permutation
orders = {Permutation(list(p)).order() for p in permutations(range(6)) if Permutation(list(p)).is_even}
print(sorted(orders))
```

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Alternating group](https://en.wikipedia.org/wiki/Alternating_group)

## Q12 | mcq | Group theory · centre of the orthogonal group | b | m=2 neg=0.67 part=A
$G = \{A \in M_2(\mathbb{R}) : AA^T = I_2\}$ under matrix multiplication, and $Z(G)$ is its centre (the matrices that commute with every element of $G$). How many elements does $Z(G)$ have?
- 1
- 2
- 4
- infinitely many

### Method 1: Shortcut, a central matrix must commute with a reflection and a rotation
1. $G$ is the orthogonal group $O(2)$: the rotations and the reflections.
2. A matrix commuting with the reflection $\operatorname{diag}(1, -1)$ must be diagonal; one commuting with the rotation by $90°$ as well must be a scalar $\lambda I$.
3. Orthogonality forces $\lambda^2 = 1$, so $Z(G) = \{I, -I\}$, and both of these do commute with everything. **Answer (b).**
4. The rotation subgroup $SO(2)$ alone is abelian (infinite centre), which tempts (d); the reflections cut it down to two.

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Orthogonal group](https://en.wikipedia.org/wiki/Orthogonal_group)

## Q13 | mcq | Linear algebra · spaces of invertible matrices | a | m=2 neg=0.67 part=A
$V \ne \{0\}$ is a complex subspace of $M_7(\mathbb{C})$ in which every non-zero matrix is invertible. What is $\dim_{\mathbb{C}} V$?
- 1
- 2
- 7
- 49

### Method 1: Shortcut, an eigenvalue always exists over $\mathbb{C}$
1. Suppose $A, B \in V$ are linearly independent. $B$ is invertible, so consider $B^{-1}A$. Over $\mathbb{C}$ it has an eigenvalue $\lambda$.
2. Then $A - \lambda B = B(B^{-1}A - \lambda I)$ is singular, yet it lies in $V$ and is non-zero (by independence). Contradiction.
3. So $\dim V \le 1$, and $V \ne \{0\}$ gives $\dim V = 1$; the multiples of $I_7$ are an example. **Answer (a).**
4. Over $\mathbb{R}$ the answer could differ (the complex numbers sit inside $M_2(\mathbb{R})$ as a 2-dimensional such space), which is why options like (b) look plausible.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Fundamental theorem of algebra](https://en.wikipedia.org/wiki/Fundamental_theorem_of_algebra)

## Q14 | mcq | Real analysis · comparison tests | d | m=2 neg=0.67 part=A
For $n \in \mathbb{N}$, $a_n = \dfrac{1}{(3n + 2)(3n + 4)}$ and $b_n = \dfrac{n^3 + \cos(3^n)}{3^n + n^3}$. Which is true?
- $\sum a_n$ converges but $\sum b_n$ diverges
- $\sum a_n$ diverges but $\sum b_n$ converges
- both $\sum a_n$ and $\sum b_n$ diverge
- both $\sum a_n$ and $\sum b_n$ converge

### Method 1: Shortcut, compare with $\frac{1}{n^2}$ and with $\frac{n^3}{3^n}$
1. $0 < a_n < \frac{1}{9n^2}$, and $\sum \frac{1}{n^2}$ converges, so $\sum a_n$ converges.
2. $0 \le b_n \le \frac{n^3 + 1}{3^n}$, and $\sum \frac{n^3 + 1}{3^n}$ converges (ratio test: ratio $\to \frac13$). So $\sum b_n$ converges.
3. **Answer (d).** The $\cos(3^n)$ term is a distraction: it is bounded by 1 and changes nothing.

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Direct comparison test](https://en.wikipedia.org/wiki/Direct_comparison_test)

## Q15 | mcq | Linear algebra · projections and reflections | a | m=2 neg=0.67 part=A
Let $a = \left(\frac{1}{\sqrt3}, -\frac{1}{\sqrt2}, \frac{1}{\sqrt6}, 0\right)^T$. P: $I_4 - aa^T$ is invertible. Q: $I_4 - 2aa^T$ is invertible. Which is right?
- P is false and Q is true
- P is true and Q is false
- both P and Q are true
- both P and Q are false

### Method 1: Shortcut, $a$ is a unit vector
1. $a^Ta = \frac13 + \frac12 + \frac16 + 0 = 1$.
2. $(I - aa^T)a = a - a(a^Ta) = 0$, so $I - aa^T$ kills $a$ and is singular. P is false. (It is the projection onto the plane orthogonal to $a$.)
3. $(I - 2aa^T)^2 = I - 4aa^T + 4a(a^Ta)a^T = I$, so $I - 2aa^T$ is its own inverse (a reflection). Q is true. **Answer (a).**

### Check it by computer
```python
import numpy as np
a = np.array([1/np.sqrt(3), -1/np.sqrt(2), 1/np.sqrt(6), 0]).reshape(4, 1)
print(np.linalg.det(np.eye(4) - a @ a.T), np.linalg.det(np.eye(4) - 2 * a @ a.T))
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Householder transformation](https://en.wikipedia.org/wiki/Householder_transformation)

## Q16 | mcq | Linear algebra · matrix equations | a | m=2 neg=0.67 part=A
$A$ is a real $6 \times 5$ matrix and $B$ a real $5 \times 4$ matrix. P: for all non-zero $A, B$ there is a non-zero $Z \in M_5(\mathbb{R})$ with $AZB = 0_{6\times4}$. Q: for all non-zero $A, B$ there is a non-zero $4 \times 6$ matrix $Y$ with $BYA = 0_{5\times5}$. Which is right?
- both P and Q are true
- P is true and Q is false
- P is false and Q is true
- both P and Q are false

### Method 1: Shortcut, count dimensions, then build a rank-one $Y$
1. P: $Z \mapsto AZB$ is a linear map from a 25-dimensional space to a 24-dimensional one, so its kernel is non-zero. P is true.
2. Q: $A$ is $6 \times 5$, so its rank is at most 5 and there is $v \ne 0$ in $\mathbb{R}^6$ with $v^TA = 0$. Take any $u \ne 0$ in $\mathbb{R}^4$ and $Y = uv^T$ ($4 \times 6$). Then $BYA = (Bu)(v^TA) = 0$. Q is true. **Answer (a).**
3. Counting alone fails for Q (24 into 25 dimensions), which tempts (b); the shape of $A$ is what rescues it.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Rank–nullity theorem](https://en.wikipedia.org/wiki/Rank%E2%80%93nullity_theorem)

## Q17 | mcq | Linear algebra · linear independence | b | m=2 neg=0.67 part=A
In $P_{11}(x)$ (dimension 12), $E = \{s_0, \dots, s_{11}\}$ is any set of 12 polynomials with $s_i(3) = 0$ for all $i$, and $F = \{r_0, \dots, r_{11}\}$ any set of 12 polynomials with $r_i(4) = 1$ for all $i$. Which is true?
- neither $E$ nor $F$ is necessarily linearly dependent
- every such $E$ is linearly dependent, but $F$ need not be
- every such $F$ is linearly dependent, but $E$ need not be
- every such $E$ and every such $F$ is linearly dependent

### Method 1: Shortcut, $E$ lives in an 11-dimensional subspace
1. $\{p \in P_{11} : p(3) = 0\}$ is the kernel of the onto map $p \mapsto p(3)$, so it has dimension 11. Twelve vectors in it are always dependent.
2. $\{p : p(4) = 1\}$ is not a subspace, and it contains a basis: $1, 1 + (x - 4), 1 + (x - 4)^2, \dots, 1 + (x - 4)^{11}$ are independent (subtract the first from the others). So $F$ need not be dependent. **Answer (b).**

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Linear independence](https://en.wikipedia.org/wiki/Linear_independence)

## Q18 | mcq | Differential equations · exactness | a | m=2 neg=0.67 part=A
For $y(8x - 9y)\,dx + 2x(x - 3y)\,dy = 0$, which is true?
- it is not exact, and $x^2$ is an integrating factor
- it is exact and homogeneous
- it is not exact, and $x^2$ is not an integrating factor
- it is not homogeneous, and $x^2$ is an integrating factor

### Method 1: Shortcut, test $M_y = N_x$ before and after multiplying by $x^2$
1. $M = 8xy - 9y^2$, $N = 2x^2 - 6xy$: $M_y = 8x - 18y$, $N_x = 4x - 6y$. Not exact.
2. After multiplying by $x^2$: $(x^2M)_y = 8x^3 - 18x^2y$ and $(x^2N)_x = 8x^3 - 18x^2y$. Equal, so $x^2$ is an integrating factor. **Answer (a).**
3. (d) is false because both $M$ and $N$ are homogeneous of degree 2; (b) and (c) fail by steps 1 and 2.

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Exact differential equation](https://en.wikipedia.org/wiki/Exact_differential_equation)

## Q19 | mcq | Real analysis · continuity | d | m=2 neg=0.67 part=A
$\lfloor x\rfloor$ is the greatest integer $\le x$. Let $f : [-2\pi, 2\pi] \to \mathbb{R}$, $f(x) = \sin\left(\min\{x,\ x - \lfloor x\rfloor\}\right)$, and let $S$ be the set of points where $f$ is discontinuous. Which is true?
- $S$ has 13 elements
- $S$ has 7 elements
- $S$ is infinite
- $S$ has 6 elements

### Method 1: Shortcut, split at $x = 0$
1. For $x < 0$: $x - \lfloor x\rfloor \ge 0 > x$, so the minimum is $x$ and $f(x) = \sin x$, continuous.
2. For $x \ge 0$: $x - \lfloor x\rfloor \le x$, so $f(x) = \sin(x - \lfloor x\rfloor)$. At each integer $k \ge 1$ it jumps from $\sin 1$ (from the left) to $\sin 0 = 0$.
3. At $x = 0$ both sides tend to $0 = f(0)$: continuous.
4. Integers in $(0, 2\pi]$: $1, 2, \dots, 6$ (as $2\pi \approx 6.28$). **Answer (d): 6 points.**
5. (a) and (b) count the negative integers too, but on the left the minimum is $x$ itself, so no jumps happen there.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Floor and ceiling functions](https://en.wikipedia.org/wiki/Floor_and_ceiling_functions)

## Q20 | mcq | Real analysis · comparison tests | a | m=2 neg=0.67 part=A
For $n \ge 3$, $a_n = (\log n + \log\log n)^{\log n}$ and $b_n = n^{\left(1 + \frac{1}{\log n}\right)}$. Which is true?
- $\sum_{n\ge3} \frac{1}{a_n}$ converges but $\sum_{n\ge3} \frac{1}{b_n}$ diverges
- $\sum \frac{1}{a_n}$ diverges but $\sum \frac{1}{b_n}$ converges
- both diverge
- both converge

### Method 1: Shortcut, rewrite both as powers of $n$
1. $n^{1/\log n} = e$, so $b_n = en$ and $\sum \frac{1}{b_n} = \frac1e\sum\frac1n$ diverges. The exponent looks bigger than 1, but the extra part is only a constant factor.
2. $a_n \ge (\log n)^{\log n} = e^{\log n \cdot \log\log n} = n^{\log\log n}$. For $n \ge e^{e^2}$ (about 1618), $\log\log n \ge 2$, so $\frac{1}{a_n} \le \frac{1}{n^2}$ and $\sum\frac{1}{a_n}$ converges. **Answer (a).**

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Convergence tests](https://en.wikipedia.org/wiki/Convergence_tests)

## Q21 | mcq | Real analysis · root test | a | m=2 neg=0.67 part=A
For $p, q, r \in \mathbb{R}$, $r \ne 0$, let $a_n = p^n n^q \left(\dfrac{n}{n + 2}\right)^{n^2}$ and $b_n = \dfrac{n^n}{n!\,r^n}\sqrt{\dfrac{n + 2}{n}}$. Which is true?
- if $1 < p < e^2$ and $q > 1$, then $\sum a_n$ converges
- if $e^2 < p < e^4$ and $q > 1$, then $\sum a_n$ converges
- if $1 < r < e$, then $\sum b_n$ converges
- if $\frac1e < r < 1$, then $\sum b_n$ converges

### Method 1: Shortcut, root test for $a_n$, Stirling for $b_n$
1. $a_n^{1/n} = p\,n^{q/n}\left(1 + \frac2n\right)^{-n} \to p\,e^{-2}$. The series converges when $p e^{-2} < 1$, that is $p < e^2$, whatever $q$ is. So (a) is true and (b) is false (the limit is above 1 there).
2. Stirling: $\frac{n^n}{n!} \approx \frac{e^n}{\sqrt{2\pi n}}$, and $\sqrt{(n + 2)/n} \to 1$. So $b_n \approx \frac{(e/r)^n}{\sqrt{2\pi n}}$, whose terms grow without bound when $0 < r < e$. So $\sum b_n$ diverges in both ranges, and (c) and (d) are false. **Answer (a).**

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Root test](https://en.wikipedia.org/wiki/Root_test)

## Q22 | mcq | Linear algebra · nilpotent operators | d | m=2 neg=0.67 part=A
On $P_7(x)$ define $T(f) = f + \dfrac{df}{dx}$. Which is true?
- $T$ is not surjective
- $T^k = 0$ for some $k \in \mathbb{N}$
- 1 and 2 are eigenvalues of $T$
- $(T - I)^r = 0$ for some $r \in \mathbb{N}$, where $I$ is the identity map

### Method 1: Shortcut, $T = I + D$ with $D$ nilpotent
1. $D = \frac{d}{dx}$ lowers degree by one, so $D^8 = 0$ on $P_7$. Hence $(T - I)^8 = D^8 = 0$. **Answer (d).**
2. In the basis $1, x, \dots, x^7$ the matrix of $T$ is upper triangular with 1s on the diagonal: the only eigenvalue is 1 and $\det T = 1$. So $T$ is invertible (not (a)), never nilpotent (not (b)), and 2 is not an eigenvalue (not (c)).

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Nilpotent matrix](https://en.wikipedia.org/wiki/Nilpotent_matrix)

## Q23 | mcq | Differential equations · long-time behaviour | a | m=2 neg=0.67 part=A
For $\alpha \in \mathbb{R}$, $y_\alpha$ solves $y' + 2y = \dfrac{1}{1 + x^2}$ on $\mathbb{R}$ with $y(0) = \alpha$. Which is true?
- $\lim_{x\to\infty} y_\alpha(x) = 0$ for every $\alpha$
- $\lim_{x\to\infty} y_\alpha(x) = 1$ for every $\alpha$
- for some $\alpha$ the limit exists and is neither 0 nor 1
- for some $\alpha$ the limit does not exist

### Method 1: Shortcut, solve with $e^{2x}$, then use L'Hospital
1. $y_\alpha(x) = e^{-2x}\left(\alpha + \int_0^x \frac{e^{2t}}{1 + t^2}\,dt\right)$.
2. The term $\alpha e^{-2x} \to 0$. For the other, L'Hospital on $\frac{\int_0^x e^{2t}/(1 + t^2)\,dt}{e^{2x}}$ gives $\frac{e^{2x}/(1 + x^2)}{2e^{2x}} = \frac{1}{2(1 + x^2)} \to 0$.
3. So every solution tends to 0. **Answer (a).**
4. The forcing term dies away, so nothing can hold the solution at 1 or any other value.

### Check it by computer
```python
from scipy.integrate import solve_ivp
for a in [-5, 0, 5]:
    s = solve_ivp(lambda x, y: 1/(1 + x*x) - 2*y, [0, 200], [a], rtol=1e-9)
    print(a, s.y[0][-1])
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [L'Hôpital's rule](https://en.wikipedia.org/wiki/L%27H%C3%B4pital%27s_rule)

## Q24 | mcq | Real analysis · continuity of compositions | a | m=2 neg=0.67 part=A
P: there are $f, g : \mathbb{R} \to \mathbb{R}$ with $f$ continuous at $x = 1$, $g$ discontinuous at $x = 1$, and $g \circ f$ continuous at $x = 1$. Q: there are $f, g$, both discontinuous at $x = 1$, with $g \circ f$ continuous at $x = 1$. Which is right?
- both P and Q are true
- both P and Q are false
- P is true and Q is false
- P is false and Q is true

### Method 1: Shortcut, let $f$ avoid the bad point of $g$
1. P: let $f \equiv 0$ and $g$ the indicator of $\{1\}$ ($g(1) = 1$, else 0). Then $g \circ f \equiv 0$, continuous. P is true.
2. Q: keep that $g$, and let $f(x) = 2$ for $x < 1$, $f(x) = 3$ for $x \ge 1$. Both jump at 1, but $f$ never takes the value 1, so $g \circ f \equiv 0$. Q is true. **Answer (a).**
3. The tempting belief "a discontinuous piece spoils the composition" only holds when $f$ actually lands on $g$'s bad point.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Continuous function](https://en.wikipedia.org/wiki/Continuous_function)

## Q25 | mcq | Real analysis · local extrema | d | m=2 neg=0.67 part=A
$f(x) = \dfrac{(x^2 + 1)^2}{x^4 + x^2 + 1}$ on $\mathbb{R}$. Which is true?
- exactly two local maxima and exactly three local minima
- exactly three local maxima and exactly two local minima
- exactly one local maximum and exactly two local minima
- exactly two local maxima and exactly one local minimum

### Method 1: Shortcut, write $f = 1 + \frac{t}{t^2 + t + 1}$ with $t = x^2$
1. $(x^2 + 1)^2 = (x^4 + x^2 + 1) + x^2$, so $f = 1 + h(x^2)$ with $h(t) = \frac{t}{t^2 + t + 1}$.
2. $h'(t) = \frac{1 - t^2}{(t^2 + t + 1)^2}$: $h$ rises on $[0, 1]$ and falls after, with its maximum at $t = 1$.
3. So $f$ has local maxima at $x = \pm1$ (value $\frac43$) and a local minimum at $x = 0$ (value 1), and nothing else; as $x \to \pm\infty$ it decreases to 1 without a turning point. **Answer (d).**

### Plot
{"x":[-4,4],"y":[0.9,1.4],"fns":[{"f":"(x*x+1)**2/(x**4+x*x+1)","label":"f(x)"}],"note":"Peaks at x = ±1, a dip at x = 0, and the graph flattens to 1."}

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Maximum and minimum](https://en.wikipedia.org/wiki/Maximum_and_minimum)

## Q26 | mcq | Differential equations · repeated roots | b | m=2 neg=0.67 part=A
$f : \mathbb{R} \to \mathbb{R}$ solves $y'' - 2y' + y = 2e^x$. P: if $f(x) > 0$ for all $x$, then $f'(x) > 0$ for all $x$. Q: if $f'(x) > 0$ for all $x$, then $f(x) > 0$ for all $x$. Which is right?
- P is true and Q is false
- P is false and Q is true
- both are true
- both are false

### Method 1: Shortcut, everything is a quadratic times $e^x$
1. The general solution is $f = (x^2 + bx + c)e^x$ (double root 1, particular part $x^2e^x$). Then $f' = (x^2 + (b + 2)x + b + c)e^x$.
2. $f > 0$ everywhere means $b^2 < 4c$. $f' > 0$ everywhere means $(b + 2)^2 < 4(b + c)$, that is $b^2 + 4 < 4c$.
3. Q: $b^2 + 4 < 4c$ implies $b^2 < 4c$. True.
4. P: $b = 0$, $c = \frac12$ gives $f = (x^2 + \frac12)e^x > 0$, but $f'(-1) = (1 - 2 + \frac12)e^{-1} < 0$. False. **Answer (b).**

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Linear differential equation](https://en.wikipedia.org/wiki/Linear_differential_equation)

## Q27 | mcq | Multivariable calculus · surface area | a | m=2 neg=0.67 part=A
For $a > b > 0$, $D = \{(x, y, z) : x^2 + y^2 + z^2 \le a^2,\ x^2 + y^2 \ge b^2\}$ (a ball with a cylindrical hole drilled through it). What is the area of the boundary of $D$?
- $4\pi(a + b)\sqrt{a^2 - b^2}$
- $4\pi\left(a^2 - b\sqrt{a^2 - b^2}\right)$
- $4\pi(a - b)\sqrt{a^2 - b^2}$
- $4\pi\left(a^2 + b\sqrt{a^2 - b^2}\right)$

### Method 1: Shortcut, Archimedes' hat-box theorem plus the inner wall
1. The hole meets the sphere where $|z| = h = \sqrt{a^2 - b^2}$. The outer boundary is the band of the sphere with $|z| \le h$.
2. A spherical band between two parallel planes has area $2\pi a \times$ (its height), so here $2\pi a \cdot 2h = 4\pi a h$.
3. The inner wall is a cylinder of radius $b$ and height $2h$: area $4\pi b h$.
4. Total $4\pi(a + b)\sqrt{a^2 - b^2}$. **Answer (a).**
5. (b) and (d) start from the whole sphere $4\pi a^2$, forgetting that the two caps removed are not flat discs; (c) subtracts the inner wall instead of adding it.

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Spherical segment](https://en.wikipedia.org/wiki/Spherical_segment)

## Q28 | mcq | Real analysis · limits | b | m=2 neg=0.67 part=A
For $n \ge 3$, a regular $n$-gon $P_n$ has circumradius $R_n$ and inradius $r_n$. Find $\displaystyle\lim_{n\to\infty}\left(\frac{R_n}{r_n}\right)^{n^2}$.
- $e^{\pi^2}$
- $e^{\pi^2/2}$
- $e^{\pi^2/3}$
- $e^{2\pi^2}$

### Method 1: Shortcut, $R_n/r_n = \sec(\pi/n)$
1. The centre, a vertex and the midpoint of a side form a right triangle with angle $\frac{\pi}{n}$ at the centre, so $\frac{r_n}{R_n} = \cos\frac{\pi}{n}$.
2. $\log\left(\sec\frac{\pi}{n}\right)^{n^2} = -n^2\log\cos\frac{\pi}{n} \approx n^2\cdot\frac12\cdot\frac{\pi^2}{n^2} = \frac{\pi^2}{2}$, using $\log\cos t \approx -\frac{t^2}{2}$.
3. The limit is $e^{\pi^2/2}$. **Answer (b).**
4. (a) forgets the $\frac12$ in $1 - \cos t \approx \frac{t^2}{2}$.

### Check it by computer
```python
from math import cos, pi, exp
n = 10**5
print((1/cos(pi/n))**(n*n), exp(pi*pi/2))
```

### Sources
- [Lesson: Mean value theorem and Taylor series](/lessons/mean-value-theorem-and-taylor)
- [Regular polygon](https://en.wikipedia.org/wiki/Regular_polygon)

## Q29 | mcq | Real analysis · Rolle's theorem | c | m=2 neg=0.67 part=A
$L_1 : y = 3x + 2$ and $L_2 : y = 4x + 3$. $f : \mathbb{R} \to \mathbb{R}$ is four times continuously differentiable, the graph of $f$ meets $L_1$ at exactly three points and $L_2$ at exactly four points. Which is true?
- $f'$ does not take the value 3 on $\mathbb{R}$
- $f''$ vanishes at most once on $\mathbb{R}$
- $f'''$ vanishes at least once on $\mathbb{R}$
- $f'$ does not take the value $\frac72$ on $\mathbb{R}$

### Method 1: Shortcut, apply Rolle to $f$ minus each line
1. $g_2 = f - (4x + 3)$ has 4 zeros, so by Rolle $g_2'$ has at least 3, $g_2''$ at least 2 and $g_2''' = f'''$ at least 1. **Answer (c).**
2. The same count shows $f'' = g_2''$ vanishes at least twice, so (b) is false.
3. $g_1 = f - (3x + 2)$ has 3 zeros, so $f' = 3$ at least twice: (a) is false. $f'$ also takes the value 4, so by the intermediate value property of derivatives it takes $\frac72$: (d) is false.

### Sources
- [Lesson: Mean value theorem and Taylor series](/lessons/mean-value-theorem-and-taylor)
- [Rolle's theorem](https://en.wikipedia.org/wiki/Rolle%27s_theorem)

## Q30 | mcq | Multivariable calculus · local extrema | a | m=2 neg=0.67 part=A
$f(x, y) = 12xy\,e^{-(2x + 3y - 2)}$ on $\mathbb{R}^2$. If $(a, b)$ is a local maximum of $f$, find $f(a, b)$.
- 2
- 6
- 12
- 0

### Method 1: Shortcut, set both partial derivatives to zero
1. $f_x = 12y(1 - 2x)e^{-(\dots)}$ and $f_y = 12x(1 - 3y)e^{-(\dots)}$.
2. Critical points: $(0, 0)$ and $\left(\frac12, \frac13\right)$. At $(0, 0)$, $f = 12xy$ to first order, a saddle.
3. At $\left(\frac12, \frac13\right)$: the Hessian has $f_{xx} = -24y\,e^{0} = -8 < 0$, $f_{yy} = -36x = -18$, $f_{xy} = 12(1 - 2x)(1 - 3y) = 0$ there, so $f_{xx}f_{yy} - f_{xy}^2 > 0$: a local maximum.
4. $f\left(\frac12, \frac13\right) = 12\cdot\frac16\cdot e^{-(1 + 1 - 2)} = 2$. **Answer (a).**
5. (d) is the value at the saddle; (b) and (c) come from dropping the factor $xy = \frac16$ or the shift $-2$ in the exponent.

### Check it by computer
```python
from scipy.optimize import minimize
from math import exp
f = lambda v: -12*v[0]*v[1]*exp(-(2*v[0] + 3*v[1] - 2))
r = minimize(f, [1, 1], bounds=[(0, 3), (0, 3)])
print(r.x, -r.fun)
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Second partial derivative test](https://en.wikipedia.org/wiki/Second_partial_derivative_test)

## Q31 | msq | Real analysis · powers of series terms | a;b | m=2 part=B
$(a_n)$ is a real sequence. Which statements are always true?
- if $\sum a_n$ converges absolutely, then $\sum a_n^2$ converges absolutely
- if $\sum a_n$ converges absolutely, then $\sum a_n^3$ converges absolutely
- if $\sum a_n$ converges, then $\sum a_n^2$ converges
- if $\sum a_n$ converges, then $\sum a_n^3$ converges

### Method 1: Shortcut, small terms get smaller when powered
1. If $\sum|a_n|$ converges, then $a_n \to 0$, so eventually $|a_n| \le 1$ and $|a_n|^2, |a_n|^3 \le |a_n|$. Comparison gives (a) and (b).
2. (c) fails for $a_n = \frac{(-1)^n}{\sqrt n}$: the series converges (alternating), but $\sum a_n^2 = \sum\frac1n$ diverges.
3. (d) fails too. Take blocks of three terms $\frac{1}{k^{1/3}}, -\frac{1}{2k^{1/3}}, -\frac{1}{2k^{1/3}}$ for $k = 1, 2, \dots$ Each block sums to 0 and the terms tend to 0, so $\sum a_n$ converges; but the cubes in a block sum to $\frac{1}{k} - \frac{2}{8k} = \frac{3}{4k}$, and $\sum\frac{3}{4k}$ diverges.
4. **Answer (a) and (b).**

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Absolute convergence](https://en.wikipedia.org/wiki/Absolute_convergence)

## Q32 | msq | Real analysis · limit comparison | a;b | m=2 part=B
Which series converge?
- $\sum_{n\ge1} n\log\left(1 + \frac{1}{n^3}\right)$
- $\sum_{n\ge1} \left(1 - \cos\frac1n\right)\log n$
- $\sum_{n\ge1} n^2\log\left(1 + \frac{1}{n^3}\right)$
- $\sum_{n\ge1} \left(1 - \cos\frac{1}{\sqrt n}\right)\log n$

### Method 1: Shortcut, replace each term by its leading size
1. $\log(1 + t) \approx t$ and $1 - \cos t \approx \frac{t^2}{2}$ for small $t$.
2. (a): $\approx \frac{1}{n^2}$, converges. (c): $\approx \frac1n$, diverges.
3. (b): $\approx \frac{\log n}{2n^2}$, converges (it is below $\frac{1}{n^{3/2}}$ for large $n$). (d): $\approx \frac{\log n}{2n}$, diverges (it is above $\frac{1}{2n}$ for $n \ge 3$).
4. **Answer (a) and (b).**

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Limit comparison test](https://en.wikipedia.org/wiki/Limit_comparison_test)

## Q33 | msq | Group theory · isomorphisms | a | m=2 part=B
Which isomorphisms of groups are true? ($\mathbb{R}^+$ is the positive reals.)
- $(\mathbb{R}, +) \cong (\mathbb{R}^+, \cdot)$
- $(\mathbb{R}\setminus\{0\}, \cdot) \cong (\mathbb{C}\setminus\{0\}, \cdot)$
- $(\mathbb{R}, +) \cong (\mathbb{C}\setminus\{0\}, \cdot)$
- $(\mathbb{R}, +) \cong (\mathbb{Q}, +)$

### Method 1: Shortcut, compare elements of finite order and size
1. (a): $x \mapsto e^x$ is a bijective homomorphism. True.
2. (b): $i$ has order 4 in $\mathbb{C}^{\times}$, but in $\mathbb{R}^{\times}$ the only elements of finite order are $\pm1$. False.
3. (c): $(\mathbb{R}, +)$ has no non-zero element of finite order, while $-1 \in \mathbb{C}^{\times}$ has order 2. False.
4. (d): $\mathbb{Q}$ is countable and $\mathbb{R}$ is not, so there is no bijection. False. **Answer (a).**

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Group isomorphism](https://en.wikipedia.org/wiki/Group_isomorphism)

## Q34 | msq | Real analysis · intermediate value theorem | b;d | m=2 part=B
$f : (1, \infty) \to (0, \infty)$ is continuous, and for every integer $n \ge 2$, $f(n)$ is the smallest prime factor of $n$. Which are true?
- $\lim_{x\to\infty} f(x)$ exists
- $\lim_{x\to\infty} f(x)$ does not exist
- the set of solutions of $f(x) = 2024$ is finite
- the set of solutions of $f(x) = 2024$ is infinite

### Method 1: Shortcut, even numbers pin $f$ at 2, primes push it up
1. $f(2k) = 2$ for every $k$, while $f(p) = p$ for every prime $p$. Along these two sequences $f$ tends to 2 and to $\infty$, so there is no limit: (b) true, (a) false.
2. For each prime $p > 2024$, $f(p - 1) = 2 < 2024 < p = f(p)$ (since $p - 1$ is even). By the intermediate value theorem $f$ takes the value 2024 in $(p - 1, p)$.
3. There are infinitely many primes, and these intervals are disjoint, so there are infinitely many solutions: (d) true, (c) false. **Answer (b) and (d).**

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Intermediate value theorem](https://en.wikipedia.org/wiki/Intermediate_value_theorem)

## Q35 | msq | Multivariable calculus · extrema and level sets | b;c | m=2 part=B
On $S = \{(x, y) : x > 0, y > 0\}$, let $f(x, y) = 2x^2 + 3y^2 - \log x - \frac16\log y$. Which are true?
- $f$ has a local maximum at exactly one point of $S$
- $f$ has a local minimum at exactly one point of $S$
- for each $(x_0, y_0) \in S$, the level set $\{(x, y) \in S : f(x, y) = f(x_0, y_0)\}$ is bounded
- for each $(x_0, y_0) \in S$, that level set is unbounded

### Method 1: Shortcut, $f$ splits into two convex one-variable pieces
1. $f = u(x) + v(y)$ with $u = 2x^2 - \log x$ and $v = 3y^2 - \frac16\log y$. Both are strictly convex ($u'' = 4 + \frac{1}{x^2} > 0$, $v'' = 6 + \frac{1}{6y^2} > 0$).
2. $u' = 4x - \frac1x = 0$ at $x = \frac12$; $v' = 6y - \frac{1}{6y} = 0$ at $y = \frac16$. That is the only critical point, and it is a minimum (convexity). So (b) is true and (a) is false.
3. $u$ and $v$ both tend to $+\infty$ at $0^+$ and at $\infty$ and are bounded below. On a level set $f = c$, each of $u(x)$ and $v(y)$ is at most $c$ minus the other's minimum, which keeps $x$ and $y$ inside closed intervals of $(0, \infty)$. So level sets are bounded: (c) true, (d) false. **Answer (b) and (c).**

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Convex function](https://en.wikipedia.org/wiki/Convex_function)

## Q36 | msq | Group theory · centres and automorphisms | b;c | m=2 part=B
$Z(G)$ is the centre of a group $G$ and $|G|$ its order. Which statements hold for every group $G$?
- if $G$ is non-abelian and $Z(G)$ has more than one element, then the centre of $G/Z(G)$ has only one element
- if $|G| \ge 2$, there is a non-trivial homomorphism from $\mathbb{Z}$ to $G$
- if $|G| \ge 2$ and $G$ is non-abelian, there is an isomorphism from $G$ to itself other than the identity
- if $|G| = p^3$ for a prime $p$, then $G$ is abelian

### Method 1: Shortcut, one counterexample or one construction each
1. (b): pick $g \ne e$ and send $n \mapsto g^n$. True.
2. (c): pick $g \notin Z(G)$ (it exists since $G$ is non-abelian). Conjugation $x \mapsto gxg^{-1}$ is an automorphism, and it moves some $x$ that does not commute with $g$. True.
3. (d): the quaternion group $Q_8$ has order $2^3$ and is not abelian. False.
4. (a): the dihedral group of order 16 has centre $\{e, r^4\}$ (two elements), and its quotient by the centre is the dihedral group of order 8, whose centre has two elements. False. **Answer (b) and (c).**
5. The tempting fact behind (a) is "$G/Z(G)$ is never a non-trivial cyclic group", which is true but says nothing about the centre of $G/Z(G)$ being trivial.

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Center (group theory)](https://en.wikipedia.org/wiki/Center_(group_theory))

## Q37 | msq | Linear algebra · row and column spaces | b;c | m=2 part=B
For a matrix $M$, Rowspace($M$) is the span of its rows and Colspace($M$) the span of its columns. Which hold for all $A, B, C \in M_{10}(\mathbb{R})$ with $A = BC$?
- Rowspace($A$) $\subseteq$ Rowspace($B$)
- Rowspace($A$) $\subseteq$ Rowspace($C$)
- Colspace($A$) $\subseteq$ Colspace($B$)
- Colspace($A$) $\subseteq$ Colspace($C$)

### Method 1: Shortcut, read the product row by row and column by column
1. Row $i$ of $BC$ is $\sum_k b_{ik}\cdot$(row $k$ of $C$): a combination of rows of $C$. So (b) holds.
2. Column $j$ of $BC$ is $B$ times column $j$ of $C$: a combination of columns of $B$. So (c) holds.
3. (a) fails: with $E_{ij}$ the matrix with a single 1 in place $(i, j)$, take $B = E_{11}$, $C = E_{12}$. Then $A = E_{12}$ has row space spanned by $e_2^T$, while $B$'s is spanned by $e_1^T$.
4. (d) fails: take $B = E_{21}$, $C = E_{11}$. Then $A = E_{21}$ has column space spanned by $e_2$, while $C$'s is spanned by $e_1$. **Answer (b) and (c).**

### Check it by computer
```python
import numpy as np
E = lambda i, j: np.eye(10)[:, [i]] @ np.eye(10)[[j], :]
B, C = E(0, 0), E(0, 1); A = B @ C
print(np.linalg.matrix_rank(np.vstack([B, A])), np.linalg.matrix_rank(B))
B, C = E(1, 0), E(0, 0); A = B @ C
print(np.linalg.matrix_rank(np.hstack([C, A])), np.linalg.matrix_rank(C))
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Row and column spaces](https://en.wikipedia.org/wiki/Row_and_column_spaces)

## Q38 | msq | Differential equations · zeros of Bessel functions | b;d | m=2 part=B
$f(x) = \displaystyle\sum_{m\ge0}\frac{(-1)^m x^{2m}}{2^{2m}(m!)^2}$ and $g(x) = \frac{x}{2}\displaystyle\sum_{m\ge0}\frac{(-1)^m x^{2m}}{2^{2m}(m + 1)!\,m!}$. Let $0 < x_1 < x_2$ be consecutive zeros of $f$ ($f(x_1) = f(x_2) = 0$, $f \ne 0$ between them), and $0 < x_3 < x_4$ consecutive zeros of $g$. Which are true?
- $f$ does not vanish in $(x_3, x_4)$
- $f$ vanishes exactly once in $(x_3, x_4)$
- $g$ does not vanish in $(x_1, x_2)$
- $g$ vanishes exactly once in $(x_1, x_2)$

### Method 1: Shortcut, $f = J_0$, $g = J_1 = -J_0'$, and the zeros interlace
1. The series are the Bessel functions $J_0$ and $J_1$, and term-by-term differentiation gives $f' = -g$.
2. Between two consecutive zeros of $f$, Rolle gives a zero of $f' = -g$: so $g$ vanishes in $(x_1, x_2)$.
3. Also $(xJ_1)' = xJ_0$, that is $(xg)' = xf$. Between consecutive positive zeros of $g$, Rolle applied to $xg$ gives a zero of $xf$, so $f$ vanishes in $(x_3, x_4)$.
4. Exactly one: if $f$ had two zeros in $(x_3, x_4)$, Rolle would put a zero of $f' = -g$ between them, inside $(x_3, x_4)$, which is impossible. Likewise two zeros of $g$ in $(x_1, x_2)$ would put a zero of $(xg)' = xf$ inside $(x_1, x_2)$. **Answer (b) and (d).**

### Check it by computer
```python
from scipy.special import jn_zeros
print(jn_zeros(0, 4))
print(jn_zeros(1, 4))
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Bessel function](https://en.wikipedia.org/wiki/Bessel_function)

## Q39 | msq | Real analysis · recursive sequences | b;c | m=2 part=B
For $0 < \alpha < 4$, $x_1 = \alpha$ and $x_{n+1} + 2 = -x_n(x_n - 4)$ for $n \in \mathbb{N}$. Which are true?
- the sequence converges for at least three distinct $\alpha \in (0, 1)$
- the sequence converges for at least three distinct $\alpha \in (1, 2)$
- the sequence converges for at least three distinct $\alpha \in (2, 3)$
- the sequence converges for at least three distinct $\alpha \in (3, 4)$

### Method 1: Shortcut, shift by 2
1. Put $u_n = x_n - 2$. The rule becomes $x_{n+1} = 2 - (x_n - 2)^2$, so $u_{n+1} = -u_n^2$.
2. If $|u_1| < 1$, then $|u_n| = |u_1|^{2^{n-1}} \to 0$ and $x_n \to 2$. If $|u_1| = 1$, $u_n = -1$ from step 2 on and $x_n \to 1$. If $|u_1| > 1$, $u_n \to -\infty$.
3. So the sequence converges exactly when $|\alpha - 2| \le 1$, that is $\alpha \in [1, 3]$.
4. $(1, 2)$ and $(2, 3)$ lie inside, with infinitely many values; $(0, 1)$ and $(3, 4)$ lie outside. **Answer (b) and (c).**

### Check it by computer
```python
def conv(a, n=60):
    x = a
    for _ in range(n):
        x = -x*(x - 4) - 2
        if abs(x) > 1e6: return False
    return True
print([conv(a) for a in [0.5, 0.9, 1.2, 1.8, 2.5, 2.9, 3.2, 3.8]])
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Logistic map](https://en.wikipedia.org/wiki/Logistic_map)

## Q40 | msq | Group theory · subgroups of the reals | b;d | m=2 part=B
$G = \{m + n\sqrt2 : m, n \in \mathbb{Z}\}$, a subgroup of $(\mathbb{R}, +)$. Which are true?
- $G$ is cyclic
- $G$ meets every non-empty open interval of $\mathbb{R}$
- $G$ is a closed subset of $\mathbb{R}$
- $G \cong \mathbb{Z}\times\mathbb{Z}$ with componentwise addition

### Method 1: Shortcut, irrational $\sqrt2$ makes $G$ dense
1. $(m, n) \mapsto m + n\sqrt2$ is a homomorphism from $\mathbb{Z}\times\mathbb{Z}$, onto $G$, and one-one because $\sqrt2$ is irrational. So (d) is true.
2. A subgroup of $\mathbb{R}$ is either cyclic ($c\mathbb{Z}$) or dense. If $G = c\mathbb{Z}$, then $1$ and $\sqrt2$ would both be integer multiples of $c$, making $\sqrt2$ rational. So $G$ is dense: (b) is true and (a) is false.
3. A dense proper subset is not closed (its closure is all of $\mathbb{R}$, and e.g. $\sqrt3 \notin G$). (c) is false. **Answer (b) and (d).**

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [Dense set](https://en.wikipedia.org/wiki/Dense_set)

## Q41 | num | Multivariable calculus · area of a region | 0.24..0.26 | m=1 part=C
Find the area of $R = \{(x, y) : 0 \le x \le 1,\ 0 \le y \le 1,\ \frac14 \le xy \le \frac12\}$ (to two decimal places).

### Method 1: Shortcut, area above a hyperbola in the unit square
1. For $0 < c < 1$, the part of the unit square with $xy \ge c$ is $\int_c^1 \left(1 - \frac{c}{x}\right)dx = 1 - c + c\log c$.
2. With $c = \frac14$: $\frac34 - \frac14\log 4 = \frac34 - \frac12\log 2$. With $c = \frac12$: $\frac12 - \frac12\log 2$.
3. The region is the difference: $\frac34 - \frac12 = \frac14$; the logarithms cancel. **Answer 0.25.**

### Check it by computer
```python
from scipy.integrate import dblquad
print(dblquad(lambda y, x: 1.0, 0.25, 1, lambda x: 0.25/x, lambda x: min(1, 0.5/x))[0])
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Multiple integral](https://en.wikipedia.org/wiki/Multiple_integral)

## Q42 | num | Differential equations · constant coefficients | 0.19..0.21 | m=1 part=C
$y$ solves $y'' + 2y' + 5y = 1$ with $y(0) = 0$, $y'(0) = 1$. Find $\lim_{x\to\infty} y(x)$ (to two decimal places).

### Method 1: Shortcut, the transient dies, the constant stays
1. The roots of $r^2 + 2r + 5 = 0$ are $-1 \pm 2i$, so the homogeneous part is $e^{-x}(\dots)$ and tends to 0 whatever the initial data.
2. A constant particular solution: $5y = 1$, $y = \frac15$.
3. The limit is $\frac15$. **Answer 0.20.**

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Linear differential equation](https://en.wikipedia.org/wiki/Linear_differential_equation)

## Q43 | num | Differential equations · critical points of solutions | 1 | m=1 part=C
For $\alpha > 0$, $y_\alpha$ solves $2y'' - y' - y = 0$ with $y(0) = 1$, $y'(0) = \alpha$. Find the smallest $\alpha$ for which $y_\alpha$ has no critical point in $\mathbb{R}$.

### Method 1: Shortcut, write $y'$ and ask when it can vanish
1. $2r^2 - r - 1 = (2r + 1)(r - 1)$, so $y = Ae^x + Be^{-x/2}$ with $A + B = 1$ and $A - \frac{B}{2} = \alpha$. Hence $A = \frac{1 + 2\alpha}{3} > 0$ and $B = \frac{2 - 2\alpha}{3}$.
2. $y' = Ae^x - \frac{B}{2}e^{-x/2} = 0$ means $e^{3x/2} = \frac{B}{2A}$, which has a solution exactly when $B > 0$.
3. So there is no critical point exactly when $B \le 0$, that is $\alpha \ge 1$. The smallest such $\alpha$ is 1. **Answer 1.**
4. At $\alpha = 1$ the solution is just $e^x$, which never has a critical point.

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Characteristic equation](https://en.wikipedia.org/wiki/Characteristic_equation_(calculus))

## Q44 | num | Linear algebra · inverse matrices | 0.15..0.18 | m=1 part=C
$M$ is the $4 \times 4$ matrix with entries $m_{ij} = |i - j|$, that is rows $(0, 1, 2, 3)$, $(1, 0, 1, 2)$, $(2, 1, 0, 1)$, $(3, 2, 1, 0)$. If $a_{ij}$ is the $(i, j)$ entry of $M^{-1}$, find $a_{4,1}$ (to two decimal places).

### Method 1: Shortcut, one cofactor over the determinant
1. $a_{4,1} = \frac{C_{1,4}}{\det M}$, where $C_{1,4}$ is the cofactor of entry $(1, 4)$.
2. $\det M = -12$ (expand, or use the known value $(-1)^{n-1}(n - 1)2^{n-2}$ for this distance matrix with $n = 4$).
3. $C_{1,4} = (-1)^{1+4}\det\begin{pmatrix}1&0&1\\2&1&0\\3&2&1\end{pmatrix} = -(1(1 - 0) - 0 + 1(4 - 3)) = -2$.
4. $a_{4,1} = \frac{-2}{-12} = \frac16 \approx 0.17$. **Answer 0.17 (key range 0.15 to 0.18).**

### Check it by computer
```python
import numpy as np
M = np.array([[abs(i - j) for j in range(4)] for i in range(4)])
print(np.linalg.det(M), np.linalg.inv(M)[3, 0])
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Adjugate matrix](https://en.wikipedia.org/wiki/Adjugate_matrix)

## Q45 | num | Linear algebra · subspaces of polynomials | 6 | m=1 part=C
$V = \{f \in P_{12}(x) : f(-x) = f(x) \text{ for all } x,\ f(2024) = 0\}$. Find $\dim V$.

### Method 1: Shortcut, count even powers, then subtract one condition
1. Even polynomials of degree at most 12 are spanned by $1, x^2, x^4, \dots, x^{12}$: dimension 7.
2. $f \mapsto f(2024)$ is a non-zero linear functional on that space (it sends 1 to 1), so its kernel has dimension $7 - 1 = 6$. **Answer 6.**

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Rank–nullity theorem](https://en.wikipedia.org/wiki/Rank%E2%80%93nullity_theorem)

## Q46 | num | Algebra · functional equations for polynomials | 3 | m=1 part=C
$S$ is the set of polynomials $f : \mathbb{R} \to \mathbb{R}$ with $f(f(x)) = (f(x))^{2024}$ for all $x$. How many elements does $S$ have?

### Method 1: Shortcut, constants or $x^{2024}$
1. If $f$ is not constant, its range is infinite and $f(t) = t^{2024}$ for every $t$ in the range. Two polynomials that agree at infinitely many points are equal, so $f(x) = x^{2024}$, which works.
2. If $f \equiv c$, then $c = c^{2024}$: $c = 0$ or $c = 1$ ($c = -1$ fails since $(-1)^{2024} = 1$).
3. $S = \{0, 1, x^{2024}\}$. **Answer 3.**

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Polynomial](https://en.wikipedia.org/wiki/Polynomial)

## Q47 | num | Real analysis · telescoping series | 1.95..2.05 | m=1 part=C
$a_1 = 1$, $b_1 = 2$, $c_1 = 3$, and $a_{n+1} = \frac{a_n + b_n}{2}$, $b_{n+1} = \frac{b_n + c_n}{2}$, $c_{n+1} = \frac{c_n + a_n}{2}$. Find $\displaystyle\sum_{n\ge1} b_nc_n(a_{n+1} - a_n) + \sum_{n\ge1}(b_{n+1}c_{n+1} - b_nc_n)\,a_{n+1}$ (to two decimal places).

### Method 1: Shortcut, the two sums telescope together
1. Add the $n$-th terms: $b_nc_na_{n+1} - b_nc_na_n + b_{n+1}c_{n+1}a_{n+1} - b_nc_na_{n+1} = a_{n+1}b_{n+1}c_{n+1} - a_nb_nc_n$.
2. So the total is $\lim a_nb_nc_n - a_1b_1c_1$.
3. The sum $a_n + b_n + c_n = 6$ never changes, and the differences halve each step (the averaging matrix has other eigenvalues of size $\frac12$), so all three tend to 2.
4. Total $2^3 - 1\cdot2\cdot3 = 8 - 6 = 2$. **Answer 2.00.**

### Check it by computer
```python
a, b, c = 1.0, 2.0, 3.0
total = 0
for _ in range(200):
    A, B, C = (a + b)/2, (b + c)/2, (c + a)/2
    total += b*c*(A - a) + (B*C - b*c)*A
    a, b, c = A, B, C
print(total)
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Telescoping series](https://en.wikipedia.org/wiki/Telescoping_series)

## Q48 | num | Multivariable calculus · surface area | 4.50..4.60 | m=1 part=C
$S = \{(x, y, z) : x^2 + y^2 + z^2 = 4,\ (x - 1)^2 + y^2 \le 1,\ z \ge 0\}$: the part of the upper hemisphere of radius 2 inside the cylinder through the centre (Viviani's window). Find its area (to two decimal places).

### Method 1: Shortcut, project onto the disc and use polar coordinates
1. For $z = \sqrt{4 - r^2}$, the area element is $\frac{2}{\sqrt{4 - r^2}}\,r\,dr\,d\theta$.
2. The disc $(x - 1)^2 + y^2 \le 1$ is $r \le 2\cos\theta$, $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$.
3. Inner integral: $\int_0^{2\cos\theta}\frac{2r}{\sqrt{4 - r^2}}\,dr = 2\left(2 - 2|\sin\theta|\right) = 4 - 4|\sin\theta|$.
4. Outer: $\int_{-\pi/2}^{\pi/2}(4 - 4|\sin\theta|)\,d\theta = 4\pi - 8 \approx 4.57$. **Answer 4.57.**
5. A slip is to drop the absolute value on $\sin\theta$, which gives $4\pi$.

### Check it by computer
```python
from scipy.integrate import dblquad
from math import cos, sqrt, pi
v = dblquad(lambda r, t: 2*r/sqrt(4 - r*r) if r < 2 else 0, -pi/2, pi/2, lambda t: 0, lambda t: 2*cos(t)*(1 - 1e-12))[0]
print(v, 4*pi - 8)
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Viviani's curve](https://en.wikipedia.org/wiki/Viviani%27s_curve)

## Q49 | num | Combinatorics · Stirling numbers | 14.95..15.05 | m=1 part=C
In $P_7(x)$ take the basis $s_0 = 1$ and $s_r(x) = x(x - 1)\cdots(x - r + 1)$ for $r = 1, \dots, 7$. If $x^5 = \sum_{k=0}^{7}\alpha_{5,k}\,s_k(x)$, find $\alpha_{5,2}$ (to two decimal places).

### Method 1: Shortcut, the coefficients are Stirling numbers of the second kind
1. $x^n = \sum_k S(n, k)\,x(x - 1)\cdots(x - k + 1)$, where $S(n, k)$ counts ways to split $n$ objects into $k$ non-empty groups.
2. $S(5, 2) = 2^4 - 1 = 15$ (each of the last four objects goes with the first object or not, minus the case "all together"). **Answer 15.00.**

### Method 2: Plug in small values
1. At $x = 0$: $0 = \alpha_{5,0}$. At $x = 1$: $1 = \alpha_{5,1}$.
2. At $x = 2$: $32 = \alpha_{5,1}\cdot2 + \alpha_{5,2}\cdot2$, so $\alpha_{5,2} = 15$.

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Stirling numbers of the second kind](https://en.wikipedia.org/wiki/Stirling_numbers_of_the_second_kind)

## Q50 | num | Linear algebra · characteristic polynomial | 31 | m=1 part=C
$M$ is the $5 \times 5$ matrix with 2s just below the diagonal ($m_{21} = m_{32} = m_{43} = m_{54} = 2$), last column $(-1, -4, 0, 3, 2)^T$, and zeros elsewhere. If $p(x)$ is the characteristic polynomial of $M$, find $p(2) - 1$.

### Method 1: Shortcut, a scaled companion matrix
1. For a companion-type matrix with sub-diagonal entries $d$ and last column $c$, $\det(xI - M) = x^5 - c_5x^4 - d\,c_4x^3 - d^2c_3x^2 - d^3c_2x - d^4c_1$.
2. With $d = 2$ and $c = (-1, -4, 0, 3, 2)$: $p(x) = x^5 - 2x^4 - 6x^3 - 0\cdot x^2 + 32x + 16$.
3. $p(2) = 32 - 32 - 48 + 64 + 16 = 32$, so $p(2) - 1 = 31$. **Answer 31.**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
M = sp.Matrix([[0,0,0,0,-1],[2,0,0,0,-4],[0,2,0,0,0],[0,0,2,0,3],[0,0,0,2,2]])
p = M.charpoly(x).as_expr()
print(sp.expand(p), p.subs(x, 2) - 1)
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Companion matrix](https://en.wikipedia.org/wiki/Companion_matrix)

## Q51 | num | Differential equations · Cauchy–Euler equation | 6 | m=2 part=C
For $\alpha \in (-2\pi, 0)$, consider $x^2y'' + \alpha xy' + y = 0$ for $x > 0$. $D$ is the set of $\alpha \in (-2\pi, 0)$ for which every real solution tends to 0 as $x \to 0^+$. Find the number of integers in $D$.

### Method 1: Shortcut, both roots must have positive real part
1. Try $y = x^r$: $r(r - 1) + \alpha r + 1 = 0$, that is $r^2 + (\alpha - 1)r + 1 = 0$.
2. Solutions are built from $x^r$ (or $x^a\cos(b\log x)$, $x^a\sin(b\log x)$ for complex $r = a \pm bi$, or $x^r\log x$ for a double root). All of them tend to 0 as $x \to 0^+$ exactly when the real parts of the roots are positive.
3. The sum of the roots is $1 - \alpha > 0$ and their product is $1 > 0$. Real roots: same sign and positive sum, so both positive. Complex roots: real part $\frac{1 - \alpha}{2} > 0$. A double root $r = 1$ ($\alpha = -1$) also works, since $x\log x \to 0$.
4. So $D$ is the whole interval $(-2\pi, 0)$. Since $2\pi \approx 6.28$, its integers are $-6, -5, \dots, -1$. **Answer 6.**

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Cauchy–Euler equation](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Euler_equation)

## Q52 | num | Real analysis · limits of integrals | 0.24..0.26 | m=2 part=C
Find $\displaystyle\lim_{t\to\infty}\frac{1}{\log\left(t^2 + \frac{1}{t^2}\right)}\int_1^{\pi t}\frac{\sin^2(5x)}{x}\,dx$ (to two decimal places).

### Method 1: Shortcut, $\sin^2$ averages to $\frac12$
1. $\sin^2(5x) = \frac12 - \frac12\cos(10x)$. So the integral is $\frac12\log(\pi t) - \frac12\int_1^{\pi t}\frac{\cos 10x}{x}\,dx$, and the last integral stays bounded (it converges as $t \to \infty$).
2. So the numerator behaves like $\frac12\log t$, and the denominator like $\log t^2 = 2\log t$.
3. The ratio tends to $\frac{1/2}{2} = \frac14$. **Answer 0.25.**

### Check it by computer
```python
from math import log, pi
from scipy.special import sici
for t in [1e8, 1e50, 1e150]:
    I = 0.5*log(pi*t) - 0.5*(sici(10*pi*t)[1] - sici(10)[1])
    print(t, I / (2*log(t) + log(1 + t**-4)))  # creeps down to 0.25
```

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Trigonometric integral](https://en.wikipedia.org/wiki/Trigonometric_integral)

## Q53 | num | Multivariable calculus · change of variables | 1.95..2.05 | m=2 part=C
$T = \{(x, y) : |x| + |y| \le 1\}$, the square with corners $(\pm1, 0)$, $(0, \pm1)$. Find $\displaystyle\iint_T \left(\cos(\pi(x - y)) - \cos(\pi(x + y))\right)^2 dx\,dy$ (to two decimal places).

### Method 1: Shortcut, rotate with $u = x + y$, $v = x - y$
1. In $u, v$ the square $T$ becomes $|u| \le 1$, $|v| \le 1$ (since $|x| + |y| = \max(|u|, |v|)$), and $dx\,dy = \frac12\,du\,dv$.
2. The integrand is $(\cos\pi v - \cos\pi u)^2 = \cos^2\pi v - 2\cos\pi u\cos\pi v + \cos^2\pi u$.
3. Over $[-1, 1]^2$: $\iint\cos^2\pi v = 2\cdot1 = 2$, the same for $\cos^2\pi u$, and $\iint\cos\pi u\cos\pi v = 0\cdot0 = 0$.
4. Total $\frac12(2 + 2) = 2$. **Answer 2.00.**

### Check it by computer
```python
import numpy as np
from scipy.integrate import dblquad
f = lambda y, x: (np.cos(np.pi*(x - y)) - np.cos(np.pi*(x + y)))**2
print(dblquad(f, -1, 1, lambda x: -(1 - abs(x)), lambda x: 1 - abs(x))[0])
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Change of variables in multiple integrals](https://en.wikipedia.org/wiki/Integration_by_substitution#Substitution_for_multiple_variables)

## Q54 | num | Multivariable calculus · integrals over a ball | 4.70..4.90 | m=2 part=C
$S$ is the open unit ball in $\mathbb{R}^3$. Find $\displaystyle\frac{1}{\pi}\iiint_S\left((x - 2y + z)^2 + (2x - y - z)^2 + (x - y + 2z)^2\right)dV$ (to two decimal places).

### Method 1: Shortcut, cross terms vanish by symmetry
1. Over the ball, $\iiint xy\,dV = \iiint yz\,dV = \iiint zx\,dV = 0$ (odd in one variable), and $\iiint x^2\,dV = \frac13\iiint r^2\,dV = \frac13\cdot\frac{4\pi}{5} = \frac{4\pi}{15}$.
2. So $\iiint(\mathbf{v}\cdot\mathbf{x})^2\,dV = |\mathbf{v}|^2\cdot\frac{4\pi}{15}$ for any fixed vector $\mathbf{v}$.
3. The three vectors $(1, -2, 1)$, $(2, -1, -1)$, $(1, -1, 2)$ each have $|\mathbf{v}|^2 = 6$, so the integral is $18\cdot\frac{4\pi}{15} = \frac{24\pi}{5}$.
4. Divided by $\pi$: $\frac{24}{5} = 4.8$. **Answer 4.80.**

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
p = rng.uniform(-1, 1, (2_000_000, 3)); p = p[(p**2).sum(1) < 1]
x, y, z = p.T
f = (x - 2*y + z)**2 + (2*x - y - z)**2 + (x - y + 2*z)**2
print(f.mean() * (4/3))
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Spherical coordinate system](https://en.wikipedia.org/wiki/Spherical_coordinate_system)

## Q55 | num | Real analysis · limits of sums | 0.30..0.40 | m=2 part=C
$a_n = \displaystyle\sum_{k=1}^{n}\frac{k^2}{n^3 + k}$. Find $\lim_{n\to\infty}a_n$ (to two decimal places).

### Method 1: Shortcut, squeeze between two sums of squares
1. For $1 \le k \le n$: $\frac{k^2}{n^3 + n} \le \frac{k^2}{n^3 + k} \le \frac{k^2}{n^3}$.
2. $\sum k^2 = \frac{n(n + 1)(2n + 1)}{6}$, so both bounds tend to $\frac{2}{6} = \frac13$.
3. The limit is $\frac13 \approx 0.33$. **Answer 0.33.**

### Check it by computer
```python
n = 10**6
print(sum(k*k/(n**3 + k) for k in range(1, n + 1)))
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Squeeze theorem](https://en.wikipedia.org/wiki/Squeeze_theorem)

## Q56 | num | Real analysis · counting roots | 5 | m=2 part=C
$f(x) = x^3 - 4x^2 + 4x - 6$ and $S(c) = \{x \in \mathbb{R} : f(x) = c\}$. Find $|S(-7)| + |S(-5)| + |S(3)|$.

### Method 1: Shortcut, compare $c$ with the turning values
1. $f'(x) = 3x^2 - 8x + 4 = (3x - 2)(x - 2)$: local maximum at $x = \frac23$, local minimum at $x = 2$.
2. $f\left(\frac23\right) = -\frac{130}{27} \approx -4.81$ and $f(2) = -6$.
3. $c = -7 < -6$: one root. $-6 < -5 < -4.81$: three roots. $c = 3 > -4.81$: one root.
4. Total $1 + 3 + 1 = 5$. **Answer 5.**

### Check it by computer
```python
import numpy as np
for c in [-7, -5, 3]:
    r = np.roots([1, -4, 4, -6 - c])
    print(c, sum(abs(z.imag) < 1e-9 for z in r))
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Cubic equation](https://en.wikipedia.org/wiki/Cubic_equation)

## Q57 | num | Multivariable calculus · symmetry of double integrals | 4.4..4.6 | m=2 part=C
$c > 0$ satisfies $\int_0^c e^{s^2}\,ds = 3$. Find $\displaystyle\int_0^c\left(\int_x^c e^{x^2 + y^2}\,dy\right)dx$ (to one decimal place).

### Method 1: Shortcut, half of a full square
1. The region $0 \le x \le y \le c$ is half of the square $[0, c]^2$, cut along the diagonal.
2. The integrand $e^{x^2}e^{y^2}$ is symmetric in $x$ and $y$, so the two halves give equal integrals.
3. The full square gives $\left(\int_0^c e^{s^2}\,ds\right)^2 = 9$, so the answer is $\frac92 = 4.5$. **Answer 4.5.**

### Check it by computer
```python
from scipy.integrate import quad, dblquad
from scipy.optimize import brentq
from math import exp
c = brentq(lambda c: quad(lambda s: exp(s*s), 0, c)[0] - 3, 0.1, 3)
print(c, dblquad(lambda y, x: exp(x*x + y*y), 0, c, lambda x: x, lambda x: c)[0])
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Fubini's theorem](https://en.wikipedia.org/wiki/Fubini%27s_theorem)

## Q58 | num | Linear algebra · spaces of functions | 5 | m=2 part=C
A function on $[0, 1]$ is piecewise linear with nodes $0 = t_0 < t_1 < \dots < t_k < t_{k+1} = 1$ if on each $(t_{j-1}, t_j)$ it equals $a_j + b_jt$. $V$ is the space of continuous piecewise linear functions on $[0, 1]$ with nodes $\frac14, \frac12, \frac34$. Find $\dim V$.

### Method 1: Shortcut, a continuous one is fixed by its values at the nodes
1. A continuous piecewise linear function is fixed by its values at $0, \frac14, \frac12, \frac34, 1$: join them by straight lines.
2. Any five values give such a function, so $V \cong \mathbb{R}^5$ ("hat" functions form a basis). **Answer 5.**
3. Counting $2 \times 4 = 8$ parameters and subtracting 3 continuity conditions gives the same 5; forgetting continuity gives the wrong 8.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Piecewise linear function](https://en.wikipedia.org/wiki/Piecewise_linear_function)

## Q59 | num | Real analysis · binomial sums | 0.98..1.02 | m=2 part=C
$a_n = \dfrac{1}{n^{n-1}}\displaystyle\sum_{k=0}^{n}\binom{n}{k}\frac{n^k}{k + 1}$ and $\beta = \lim_{n\to\infty}a_n$. Find $\log\beta$ (to two decimal places).

### Method 1: Shortcut, integrate the binomial theorem
1. $\int_0^1(1 + nt)^n\,dt = \sum_k\binom{n}{k}\frac{n^k}{k + 1}$ (expand and integrate term by term).
2. The left side is $\frac{(1 + n)^{n+1} - 1}{n(n + 1)}$.
3. So $a_n = \frac{(n + 1)^{n+1} - 1}{n^n(n + 1)} \approx \left(1 + \frac1n\right)^n \to e$.
4. $\beta = e$ and $\log\beta = 1$. **Answer 1.00.**

### Check it by computer
```python
from fractions import Fraction
from math import comb, log
n = 400
a = sum(Fraction(comb(n, k) * n**k, k + 1) for k in range(n + 1)) / Fraction(n)**(n - 1)
print(log(float(a)))
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Binomial theorem](https://en.wikipedia.org/wiki/Binomial_theorem)

## Q60 | num | Real analysis · Taylor series | 1.50..1.70 | m=2 part=C
$f(x) = \sin^{-1}x$ on $(-1, 1)$. If $a_6$ is the coefficient of $x^6$ in the Taylor series of $(f(x))^2$ about 0, find $9a_6$ (to two decimal places).

### Method 1: Shortcut, the known series of $(\sin^{-1}x)^2$
1. $(\sin^{-1}x)^2 = \frac12\sum_{n\ge1}\frac{(2x)^{2n}}{n^2\binom{2n}{n}}$.
2. For $n = 3$: $\frac12\cdot\frac{2^6}{9\cdot20} = \frac{64}{360} = \frac{8}{45}$.
3. $9a_6 = \frac{8}{5} = 1.6$. **Answer 1.60.**

### Method 2: Square the series of $\sin^{-1}x$
1. $\sin^{-1}x = x + \frac{x^3}{6} + \frac{3x^5}{40} + \dots$
2. The $x^6$ coefficient of the square is $2\cdot\frac{3}{40} + \left(\frac16\right)^2 = \frac{3}{20} + \frac{1}{36} = \frac{27 + 5}{180} = \frac{8}{45}$. Same answer.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
print(9 * sp.series(sp.asin(x)**2, x, 0, 8).removeO().coeff(x, 6))
```

### Sources
- [Lesson: Mean value theorem and Taylor series](/lessons/mean-value-theorem-and-taylor)
- [Inverse trigonometric functions](https://en.wikipedia.org/wiki/Inverse_trigonometric_functions)
