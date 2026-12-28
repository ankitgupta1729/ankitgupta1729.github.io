---
id: jam-2026-ma
exam: iit-jam
year: 2026
subject: Mathematics
title: IIT JAM 2026, Mathematics (MA)
paper: https://jam.iitkgp.ac.in/docs/2026_MA_QP_AK.pdf
source: official
status: verified
key: Every answer was checked against the master answer key printed with the official JAM 2026 MA paper (organised by IIT Bombay). That key already carries the post-challenge decision to give marks to all on Q10, so it is the final key; all 59 other answers agree with our own working.
marking: 60 questions, 100 marks, 3 hours. Section A has 30 single-answer MCQs (Q1 to Q10 carry 1 mark, minus 1/3 for a wrong answer; Q11 to Q30 carry 2 marks, minus 2/3). Section B has 10 multiple-select questions (Q31 to Q40, 2 marks, all correct options needed, no negative or partial marks). Section C has 20 numerical answers (Q41 to Q50 carry 1 mark, Q51 to Q60 carry 2 marks, no negative marks).
notes: Questions are restated in our own words with the exact data; open the official paper for the exact wording. The paper's notation: [x] is the greatest integer not exceeding x, Z_n is the group of integers modulo n, S_n the symmetric group, M* the conjugate transpose. In Q10 JAM gave every candidate the mark; we still show which option is the right expression.
---

## Q1 | mcq | Real analysis · sequences | d | m=1 neg=0.33 part=A
For each positive integer $n$ let $x_n = 1 - (-1)^n + \frac1n$ and $y_n = \left(1 + \frac{1}{2n}\right)^{3n}$. Which statement is true?
- $(x_n)$ and $(y_n)$ both converge
- neither $(x_n)$ nor $(y_n)$ converges
- $(x_n)$ converges and $(y_n)$ does not
- $(x_n)$ does not converge and $(y_n)$ converges

### Method 1: Shortcut, look at even and odd terms, then use the e-limit
1. For even $n$, $x_n = 0 + \frac1n \to 0$; for odd $n$, $x_n = 2 + \frac1n \to 2$. Two different subsequence limits, so $(x_n)$ diverges.
2. $y_n = \left[\left(1 + \frac{1}{2n}\right)^{2n}\right]^{3/2} \to e^{3/2}$, so $(y_n)$ converges. **Answer (d).**
3. (a) and (c) fail because $(x_n)$ oscillates; (b) fails because $(y_n)$ has the limit $e^{3/2} \approx 4.48$.

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [e (mathematical constant): as a limit](https://en.wikipedia.org/wiki/E_(mathematical_constant))

## Q2 | mcq | Real analysis · sequences and quantifiers | d | m=1 neg=0.33 part=A
Let $x_n = (-1)^n$. Which statement about $(x_n)$ is FALSE?
- There is an $\epsilon > 0$ with $|x_n - 1| < \epsilon$ for every $n$.
- There is an $\epsilon > 0$ such that for every $M > 0$ some integer $N > M$ has $|x_N - 1| > \epsilon$.
- For every $\epsilon > 0$ and $M > 0$ some integer $N > M$ has $|x_N - 1| < \epsilon$.
- For every $\epsilon > 0$ and $M > 0$ some integer $N > M$ has $|x_N - 1| > \epsilon$.

### Method 1: Shortcut, $|x_n - 1|$ only takes the values 0 and 2
1. $|x_n - 1| = 0$ for even $n$ and $2$ for odd $n$.
2. (a) is true with $\epsilon = 3$. (b) is true with $\epsilon = 1$: odd $N$ give the value 2. (c) is true: even $N$ give 0.
3. (d) says the value 2 exceeds every $\epsilon$; with $\epsilon = 3$ no term has $|x_N - 1| > 3$. So (d) is false. **Answer (d).**

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Limit of a sequence](https://en.wikipedia.org/wiki/Limit_of_a_sequence)

## Q3 | mcq | Differential equations · Riccati type | a | m=1 neg=0.33 part=A
$f : (1, 4) \to \mathbb{R}$ is differentiable and $f'(x) = (f(x) - \pi x)^2 + \pi$ for all $x \in (1, 4)$. Which is a possible value of $f(3) - f(2)$?
- $\pi + \frac16$
- $\pi - \frac16$
- $\frac{\pi}{2} + \frac13$
- $\frac{\pi}{2} + \frac12$

### Method 1: Shortcut, substitute $g = f - \pi x$
1. Then $g' = f' - \pi = g^2$. So $g \equiv 0$ or $g(x) = \frac{-1}{x - c}$ with the pole $c$ outside $(1, 4)$, that is $c \le 1$ or $c \ge 4$.
2. $f(3) - f(2) = \pi + g(3) - g(2) = \pi + \frac{1}{(2 - c)(3 - c)}$, or exactly $\pi$ when $g \equiv 0$.
3. For $c \le 1$ or $c \ge 4$ the product $(2-c)(3-c) \ge 2$, so $f(3) - f(2)$ lies in $[\pi, \pi + \tfrac12]$.
4. $c = 0$ gives $(2)(3) = 6$, so $\pi + \frac16$ is attained. **Answer (a).**
5. (b) is below $\pi$, and (c), (d) are about $1.9$ and $2.1$, also below $\pi$; none can occur.

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Separation of variables](https://en.wikipedia.org/wiki/Separation_of_variables)

## Q4 | mcq | Differential equations · homogeneous equations | d | m=1 neg=0.33 part=A
Find the general solution of $x \sin\!\left(\frac{y}{x}\right) \frac{dy}{dx} = y \sin\!\left(\frac{y}{x}\right) + \frac{x}{2}$, $x > 0$ ($K$ is an arbitrary constant).
- $\cos\!\left(\frac{x}{y}\right) + \ln(x^2) = K$
- $\cos\!\left(\frac{y}{x}\right) + \ln(x^2) = K$
- $\cos\!\left(\frac{x}{y}\right) + \ln\sqrt{x} = K$
- $\cos\!\left(\frac{y}{x}\right) + \ln\sqrt{x} = K$

### Method 1: Shortcut, put $y = vx$
1. Then $y' = v + x v'$, and the equation becomes $x \sin v\,(v + x v') = v x \sin v + \frac{x}{2}$, so $x^2 \sin v \, v' = \frac{x}{2}$.
2. Separate: $\sin v \, dv = \frac{dx}{2x}$, so $-\cos v = \frac12 \ln x + C$.
3. That is $\cos\frac{y}{x} + \ln\sqrt{x} = K$. **Answer (d).**
4. (a) and (c) have $x/y$ inside the cosine, which a homogeneous equation in $y/x$ cannot produce; (b) has the logarithm four times too big.

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Homogeneous differential equation](https://en.wikipedia.org/wiki/Homogeneous_differential_equation)

## Q5 | mcq | Multivariable calculus · order of integration | a | m=1 neg=0.33 part=A
$f : \mathbb{R}^3 \to \mathbb{R}$ is continuous. $\int_0^2 \int_0^x \int_0^y f \, dz\, dy\, dx$ equals which iterated integral?
- $\int_0^2 \int_0^y \int_y^2 f \, dx\, dz\, dy$
- $\int_0^2 \int_0^x \int_z^2 f \, dy\, dz\, dx$
- $\int_0^2 \int_y^2 \int_0^x f \, dz\, dx\, dy$
- $\int_0^2 \int_z^2 \int_0^x f \, dy\, dx\, dz$

### Method 1: Shortcut, write the region as inequalities
1. The given limits describe $0 \le z \le y \le x \le 2$.
2. In (a): $y$ from 0 to 2, then $0 \le z \le y$, then $y \le x \le 2$. That is the same set. **Answer (a).**
3. (b) lets $y$ run up to 2 instead of up to $x$. (c) allows $z$ up to $x$, so $z > y$ is possible. (d) lets $y$ drop below $z$. Each describes a different region.

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Fubini's theorem](https://en.wikipedia.org/wiki/Fubini%27s_theorem)

## Q6 | mcq | Real analysis · continuity and extrema | b | m=1 neg=0.33 part=A
$f : (1, 2) \to \mathbb{R}$ is continuous with $\lim_{x \to 1^+} f(x) = 3$ and $\lim_{x \to 2^-} f(x) = 3$. Which is necessarily true?
- $f$ is bounded and has a maximum or a minimum, but not both
- $f$ is bounded and has a maximum or a minimum or both
- $f$ is bounded and has neither a maximum nor a minimum
- $f$ is unbounded and has no maximum or no minimum

### Method 1: Shortcut, extend to $[1, 2]$
1. Setting $f(1) = f(2) = 3$ gives a continuous function on $[1, 2]$, so $f$ is bounded.
2. If $f \equiv 3$ it has both a maximum and a minimum. If some value exceeds 3, the maximum of the extension is above 3, so it is reached inside $(1, 2)$. If some value is below 3, likewise the minimum is reached inside.
3. So $f$ always has at least one of them. **Answer (b).**
4. (a) fails for the constant function; (c) and (d) contradict steps 1 and 2.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Extreme value theorem](https://en.wikipedia.org/wiki/Extreme_value_theorem)

## Q7 | mcq | Real analysis · Rolle's theorem | b | m=1 neg=0.33 part=A
$f : \mathbb{R} \to \mathbb{R}$ is twice differentiable and $f(n) = 1$ for every integer $n$. Which is necessarily true?
- $f'(n) = 0$ for all $n \in \mathbb{Z}$
- $f'(x) = 0$ for infinitely many $x \in \mathbb{R} \setminus \mathbb{Z}$
- $f''(n) = 0$ for all $n \in \mathbb{Z}$
- $f''(x) = 0$ for infinitely many $x \in \mathbb{R} \setminus \mathbb{Z}$

### Method 1: Shortcut, Rolle on each $[n, n+1]$
1. $f(n) = f(n+1)$, so Rolle gives $c_n \in (n, n+1)$ with $f'(c_n) = 0$. Each $c_n$ is not an integer, and they are all different. **Answer (b).**
2. $f(x) = 1 + \sin(\pi x)$ kills (a): $f'(n) = \pi\cos(\pi n) = \pm\pi$. It also kills (d): $f'' = -\pi^2 \sin(\pi x)$ vanishes only at integers.
3. $f(x) = 1 + \sin^2(\pi x)$ kills (c): $f''(n) = 2\pi^2$.

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Rolle's theorem](https://en.wikipedia.org/wiki/Rolle%27s_theorem)

## Q8 | mcq | Linear algebra · elementary matrices | b | m=1 neg=0.33 part=A
$A$ is an invertible real $5 \times 5$ matrix. $B$ is obtained from $A$ by swapping columns 2 and 3 and then adding 3 times column 3 to column 5. Which statement is true?
- $B^{-1}$: swap rows 2 and 3 of $A^{-1}$, then add 3 times row 3 to row 5
- $B^{-1}$: swap rows 2 and 3 of $A^{-1}$, then add $-3$ times row 5 to row 3
- $B^{-1}$: add $-3$ times row 3 to row 5 of $A^{-1}$, then swap rows 2 and 3
- $B^{-1}$: add 3 times row 5 to row 3 of $A^{-1}$, then swap rows 2 and 3

### Method 1: Shortcut, column operations are right multiplications
1. $B = A P E$ with $P$ the swap of 2 and 3, and $E = I + 3 e_3 e_5^T$ (adds 3 times column 3 to column 5).
2. $B^{-1} = E^{-1} P^{-1} A^{-1} = (I - 3 e_3 e_5^T)\, P\, A^{-1}$.
3. Reading from the right: first $P$ swaps rows 2 and 3 of $A^{-1}$, then $I - 3e_3e_5^T$ adds $-3$ times row 5 to row 3. **Answer (b).**
4. (a) and (d) use $+3$, not the inverse; (c) and (d) do the steps in the wrong order and on the wrong rows.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(1); A = rng.normal(size=(5, 5))
B = A.copy(); B[:, [1, 2]] = B[:, [2, 1]]; B[:, 4] += 3 * B[:, 2]
C = np.linalg.inv(A); C[[1, 2]] = C[[2, 1]]; C[2] += -3 * C[4]
print(np.allclose(C, np.linalg.inv(B)))  # True
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Elementary matrix](https://en.wikipedia.org/wiki/Elementary_matrix)

## Q9 | mcq | Group theory · subgroups and quotients of S4 | d | m=1 neg=0.33 part=A
Which statement is FALSE?
- $S_3$ is isomorphic to a subgroup of $S_4$.
- $\mathbb{Z}_3$ is isomorphic to a subgroup of $S_4$.
- $S_3$ is isomorphic to a quotient group of $S_4$.
- $\mathbb{Z}_6$ is isomorphic to a quotient group of $S_4$.

### Method 1: Shortcut, list the normal subgroups of $S_4$
1. The normal subgroups of $S_4$ are $\{e\}$, the Klein group $V_4$, $A_4$ and $S_4$, so the quotients are $S_4$, $S_4/V_4 \cong S_3$, $\mathbb{Z}_2$ and the trivial group.
2. $\mathbb{Z}_6$ is not among them (a quotient of order 6 would need a normal subgroup of order 4, and the only one, $V_4$, gives the non-abelian $S_3$). **Answer (d).**
3. (a): permutations fixing 4 form $S_3$. (b): $\langle (1\,2\,3) \rangle \cong \mathbb{Z}_3$. (c): $S_4/V_4 \cong S_3$.

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Symmetric group S4](https://groupprops.subwiki.org/wiki/Symmetric_group:S4)

## Q10 | mcq | Multivariable calculus · polar coordinates | b | m=1 neg=0.33 part=A note="Marks to all (MTA): JAM gave every candidate this mark."
$T$ is the triangle with vertices $(0,0)$, $(1,0)$, $(1,1)$ and $f$ is given in polar coordinates. Write $I_1 = \int_0^{\sqrt2} \left(\int_0^{\pi/4} f\, d\theta\right) r\, dr$. The integral of $f$ over $T$ equals:
- $I_1 + \int_1^{\sqrt2} \left(\int_0^{\cos^{-1}(1/r)} f\, d\theta\right) r\, dr$
- $I_1 - \int_1^{\sqrt2} \left(\int_0^{\cos^{-1}(1/r)} f\, d\theta\right) r\, dr$
- $I_1 + \int_1^{\sqrt2} \left(\int_0^{\sin^{-1}(1/r)} f\, d\theta\right) r\, dr$
- $I_1 - \int_1^{\sqrt2} \left(\int_0^{\sin^{-1}(1/r)} f\, d\theta\right) r\, dr$

### Method 1: Shortcut, sector minus the piece beyond $x = 1$
1. $I_1$ integrates over the whole sector $0 \le \theta \le \pi/4$, $0 \le r \le \sqrt2$.
2. The triangle is the part of this sector with $x = r\cos\theta \le 1$. The extra piece has $r\cos\theta > 1$, that is $r > 1$ and $\theta < \cos^{-1}(1/r)$.
3. So $\iint_T f = I_1 - \int_1^{\sqrt2}\int_0^{\cos^{-1}(1/r)} f\, d\theta\, r\, dr$, which is option (b).
4. JAM's final key awards the mark to everyone and does not give a reason; (b) is still the correct expression. **Answer (b), marks to all.**

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Polar coordinate system: integral calculus](https://en.wikipedia.org/wiki/Polar_coordinate_system)

## Q11 | mcq | Real analysis · series | c | m=2 neg=0.67 part=A
For a real sequence $(a_n)$ let $b_n = a_n$ if $a_n \ge 0$ and $b_n = 0$ otherwise, and $c_n = a_n$ if $a_n < 0$ and $c_n = 0$ otherwise (the positive and negative parts). Which is true?
- If $\sum a_n$ diverges, then $\sum b_n$ diverges.
- If $\sum a_n$ converges but $\sum |a_n|$ diverges, then $\sum b_n$ converges.
- If $\sum a_n$ converges but $\sum |a_n|$ diverges, then $\sum b_n$ diverges.
- If $\sum a_n$ converges, then $\sum b_n$ or $\sum c_n$ converges.

### Method 1: Shortcut, add and subtract the two parts
1. $a_n = b_n + c_n$ and $|a_n| = b_n - c_n$, so $b_n = \frac12(|a_n| + a_n)$ and $c_n = \frac12(a_n - |a_n|)$.
2. If $\sum a_n$ converges and $\sum |a_n|$ diverges, then $\sum b_n = \frac12\sum(|a_n| + a_n)$ diverges (to $+\infty$). **Answer (c).**
3. (b) is the opposite of this. (d) fails for $a_n = (-1)^n/n$: both parts diverge. (a) fails for $a_n = -1$: $\sum a_n$ diverges but every $b_n = 0$.

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Conditional convergence](https://en.wikipedia.org/wiki/Conditional_convergence)

## Q12 | mcq | Real analysis · power-type series | c | m=2 neg=0.67 part=A
For which pair $(a, b)$ does $\sum_{k=1}^{\infty} \dfrac{(3x)^k}{2^{\sqrt{k}}(1-x)^k}$ converge for every $x \in (a, b)$?
- $a = -\frac14$, $b = \frac12$
- $a = -1$, $b = \frac15$
- $a = -\frac12$, $b = \frac14$
- $a = -\frac14$, $b = \frac13$

### Method 1: Shortcut, set $t = \frac{3x}{1-x}$
1. The term is $t^k / 2^{\sqrt k}$. Since $2^{\sqrt k}$ grows slower than any $r^k$ with $r > 1$, the root test gives convergence for $|t| < 1$ and divergence for $|t| > 1$. At $|t| = 1$ the terms are $\pm 2^{-\sqrt k}$, which is summable.
2. $|3x| \le |1 - x|$ means $-\frac12 \le x \le \frac14$.
3. Only (c) sits inside $[-\frac12, \frac14]$. **Answer (c).**
4. (a) and (d) reach past $x = \frac14$ (at $x = \frac13$, $t = \frac32$); (b) goes down to $-1$, where $|t| = \frac32$.

### Check it by computer
```python
for x in (-0.5, 0.25, 1/3, -1):
    print(x, abs(3*x/(1 - x)))   # converges iff this is at most 1
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Root test](https://en.wikipedia.org/wiki/Root_test)

## Q13 | mcq | Real analysis · higher derivative test | d | m=2 neg=0.67 part=A
$f : \mathbb{R} \to \mathbb{R}$ has derivatives of all orders. Which statement is FALSE?
- If $f$ is a polynomial of degree at most 5, then $f^{(6)}(x) = 0$ for all $x$.
- If $f^{(6)}(x) = 0$ for all $x$, then $f$ is a polynomial of degree at most 5.
- If $f^{(k)}(a) = 0$ for $1 \le k \le 5$ and $f^{(6)}(a) > 0$, then $f$ has a local minimum at $a$.
- If $f^{(k)}(a) = 0$ for $1 \le k \le 6$ and $f^{(7)}(a) < 0$, then $f$ has a local maximum at $a$.

### Method 1: Shortcut, the first non-zero derivative decides
1. Near $a$, $f(x) - f(a) \approx \frac{f^{(m)}(a)}{m!}(x - a)^m$ where $m$ is the first order with $f^{(m)}(a) \ne 0$.
2. If $m$ is even, this has one sign: a minimum when $f^{(m)}(a) > 0$, so (c) is true. If $m$ is odd, it changes sign at $a$: no extremum.
3. In (d), $m = 7$ is odd, so $a$ is not a local maximum. Example: $f(x) = -x^7$ at $0$. **Answer (d).**
4. (a) is clear, and (b) follows by integrating six times.

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Derivative test: higher-order test](https://en.wikipedia.org/wiki/Derivative_test)

## Q14 | mcq | Linear algebra · solution sets | d | m=2 neg=0.67 part=A
$A$ is a real $5 \times 3$ matrix of rank 2 and $b \ne 0$. The vectors $(1,2,3)^T$ and $(4,5,6)^T$ both solve $Ax = b$. Which of these is also a solution?
- $(3,3,3)^T$
- $(5,7,9)^T$
- $(5,6,9)^T$
- $(7,8,9)^T$

### Method 1: Shortcut, particular solution plus null space
1. Rank 2 with 3 columns gives a null space of dimension 1. The difference $(3,3,3)^T$ of the two solutions lies in it, so it is spanned by $(1,1,1)^T$.
2. All solutions: $(1,2,3)^T + t(1,1,1)^T$. With $t = 6$ this is $(7,8,9)^T$. **Answer (d).**
3. (a) is in the null space, so $A(3,3,3)^T = 0 \ne b$. (b) and (c) differ from $(1,2,3)^T$ by $(4,5,6)^T$ and $(4,4,6)^T$, which are not multiples of $(1,1,1)^T$.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Rank–nullity theorem](https://en.wikipedia.org/wiki/Rank%E2%80%93nullity_theorem)

## Q15 | mcq | Multivariable calculus · critical points | d | m=2 neg=0.67 part=A
$f(x, y) = (x^2 - 1)^2 + (y^2 - 1)^2$. Which is true?
- $f$ has local maxima at exactly two points.
- $f$ has local minima at exactly two points.
- $f$ has local minima at exactly three points.
- $f$ has exactly four saddle points.

### Method 1: Shortcut, the function splits as $g(x) + g(y)$
1. $g(t) = (t^2 - 1)^2$ has minima at $t = \pm 1$ and a maximum at $t = 0$.
2. Critical points of $f$ are the 9 pairs from $\{-1, 0, 1\}^2$.
3. Both coordinates $\pm1$: 4 minima. Both 0: 1 maximum. One coordinate 0 and the other $\pm 1$: max in one direction, min in the other, so a saddle; there are 4 of these. **Answer (d).**
4. So (a) (one maximum, not two), (b) and (c) (four minima) are wrong.

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols('x y'); f = (x**2 - 1)**2 + (y**2 - 1)**2
H = sp.hessian(f, (x, y)); saddles = 0
for s in sp.solve([f.diff(x), f.diff(y)], [x, y], dict=True):
    if H.subs(s).det() < 0: saddles += 1
print(saddles)  # 4
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Second partial derivative test](https://en.wikipedia.org/wiki/Second_partial_derivative_test)

## Q16 | mcq | Differential equations · orthogonal trajectories | c | m=2 neg=0.67 part=A
Find the orthogonal trajectories of the family $y = -3x - 3 + m e^x$ ($m$ real); $k$ is a real parameter.
- $x = \frac{y}{3} - \frac19 + k e^{-3y}$
- $x = \frac{y}{3} - \frac19 + k e^{3y}$
- $x = -\frac{y}{3} + \frac19 + k e^{-3y}$
- $x = -\frac{y}{3} + \frac19 + k e^{3y}$

### Method 1: Shortcut, eliminate $m$, then flip the slope
1. $y' = -3 + m e^x = -3 + (y + 3x + 3) = y + 3x$.
2. Orthogonal family: $\frac{dy}{dx} = -\frac{1}{y + 3x}$, that is $\frac{dx}{dy} + 3x = -y$ (linear in $x$).
3. Try $x = \alpha y + \beta$: $\alpha + 3\alpha y + 3\beta = -y$ gives $\alpha = -\frac13$, $\beta = \frac19$. Add the homogeneous part $k e^{-3y}$.
4. $x = -\frac{y}{3} + \frac19 + k e^{-3y}$. **Answer (c).**
5. (d) has the wrong sign in the exponential; (a) and (b) have the wrong linear part.

### Check it by computer
```python
import sympy as sp
y, k = sp.symbols('y k'); x = -y/3 + sp.Rational(1, 9) + k*sp.exp(-3*y)
print(sp.simplify(sp.diff(x, y) + 3*x + y))  # 0
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Orthogonal trajectory](https://en.wikipedia.org/wiki/Orthogonal_trajectory)

## Q17 | mcq | Multivariable calculus · partial derivatives | d | m=2 neg=0.67 part=A
$f(x, y) = \dfrac{5x^2 y - 4y^3}{x^2 + y^2}$ for $(x, y) \ne (0, 0)$ and $f(0, 0) = 0$. Which is FALSE?
- $f$ is continuous at $(0,0)$.
- $\frac{\partial f}{\partial x}(0, 1) = 0$.
- $\frac{\partial f}{\partial y}(1, 0) = 5$.
- $\frac{\partial f}{\partial y}$ is continuous at $(0,0)$.

### Method 1: Shortcut, compare $f_y$ along the two axes
1. $|f| \le \frac{9 r^3}{r^2} = 9r \to 0$, so (a) is true.
2. $f(0, y) = -4y$, so $f_y(0, 0) = -4$. On the $x$-axis away from 0, $f_y(x, 0) = \frac{5x^2}{x^2} = 5$. So $f_y(x, 0) \to 5 \ne -4$: $f_y$ is not continuous at the origin. **Answer (d).**
3. (c) is that same value 5 at $(1, 0)$. (b): $f_x = \frac{10xy(x^2 + y^2) - 2x(5x^2y - 4y^3)}{(x^2+y^2)^2}$ is 0 when $x = 0$.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Partial derivative](https://en.wikipedia.org/wiki/Partial_derivative)

## Q18 | mcq | Differential equations · Bernoulli equation | d | m=2 neg=0.67 part=A
$\phi : (-\frac{\pi}{2}, \frac{\pi}{2}) \to \mathbb{R}$ solves $(\cos x)\, y' - y = 2y^2(\sin x - 1)\cos x$ with $\phi(0) = \frac12$. Find $\phi(\pi/4)$.
- $2$
- $\frac{3 + 2\sqrt2}{2}$
- $\frac12$
- $\frac{1}{\sqrt2}$

### Method 1: Shortcut, put $v = 1/y$
1. Divide by $\cos x$: $y' - y\sec x = 2y^2(\sin x - 1)$. With $v = 1/y$, $v' = -y'/y^2$, so $v' + v \sec x = 2(1 - \sin x)$.
2. Integrating factor $\sec x + \tan x = \frac{1 + \sin x}{\cos x}$. Then $\left(v\,\frac{1+\sin x}{\cos x}\right)' = \frac{2(1 - \sin^2 x)}{\cos x} = 2\cos x$.
3. So $v(\sec x + \tan x) = 2\sin x + C$. At $x = 0$: $v = 2$, so $C = 2$.
4. At $\pi/4$: $v = \frac{\sqrt2 + 2}{\sqrt2 + 1} = \sqrt2$, so $\phi(\pi/4) = \frac{1}{\sqrt2}$. **Answer (d).**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x'); Y = (1/sp.cos(x) + sp.tan(x))/(2*sp.sin(x) + 2)
print(sp.simplify(sp.cos(x)*Y.diff(x) - Y - 2*Y**2*(sp.sin(x) - 1)*sp.cos(x)), Y.subs(x, 0), sp.nsimplify(Y.subs(x, sp.pi/4)))
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Bernoulli differential equation](https://en.wikipedia.org/wiki/Bernoulli_differential_equation)

## Q19 | mcq | Integration · improper integrals | a | m=2 neg=0.67 part=A
Find $\lim_{x \to \infty} \int_0^x e^{-t} |\sin t| \, dt$.
- $\frac{e^\pi + 1}{2(e^\pi - 1)}$
- $\frac{e^\pi - 1}{2(e^\pi + 1)}$
- $\frac{2(e^\pi + 1)}{e^\pi - 1}$
- $\frac{2(e^\pi - 1)}{e^\pi + 1}$

### Method 1: Shortcut, one hump and a geometric series
1. $|\sin t|$ has period $\pi$, so the integral over $[k\pi, (k+1)\pi]$ is $e^{-k\pi} J$ with $J = \int_0^\pi e^{-t}\sin t\, dt = \frac{1 + e^{-\pi}}{2}$.
2. Sum: $\frac{J}{1 - e^{-\pi}} = \frac{1 + e^{-\pi}}{2(1 - e^{-\pi})} = \frac{e^\pi + 1}{2(e^\pi - 1)} \approx 0.545$. **Answer (a).**
3. (b) is about 0.46 and (c), (d) are bigger than 1; the integral is below $\int_0^\infty e^{-t}dt = 1$, which kills (c) and (d) at once.

### Check it by computer
```python
from scipy.integrate import quad
import math
print(quad(lambda t: math.exp(-t)*abs(math.sin(t)), 0, 60, limit=500)[0], (math.e**math.pi + 1)/(2*(math.e**math.pi - 1)))
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Improper integral](https://en.wikipedia.org/wiki/Improper_integral)

## Q20 | mcq | Integration · area swept by a curve | a | m=2 neg=0.67 part=A
The semicircle $y = \sqrt{6x - 5 - x^2}$ is rotated clockwise about the origin through an angle $\frac{\pi}{2}$. What is the area of the region it sweeps out?
- $6\pi$
- $4\pi$
- $2\pi$
- $\pi$

### Method 1: Shortcut, each radius sweeps a quarter circle once
1. The curve is the upper half of $(x - 3)^2 + y^2 = 4$: centre $(3, 0)$, radius 2, ends at $(1, 0)$ and $(5, 0)$.
2. A point at angle $\varphi$ on it is at distance $r = \sqrt{13 + 12\cos\varphi}$ from the origin, which runs once over $[1, 5]$ as $\varphi$ goes from $\pi$ to 0. So each circle $|z| = r$, $1 \le r \le 5$, meets the curve in exactly one point.
3. That point sweeps an arc of angle $\frac{\pi}{2}$ on its circle, and these arcs fill the swept region. Area $= \int_1^5 \frac{\pi}{2}\, r\, dr = \frac{\pi}{4}(25 - 1) = 6\pi$. **Answer (a).**
4. $2\pi$ is the area of the half-disc itself, a tempting but wrong choice.

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Polar coordinate system: area](https://en.wikipedia.org/wiki/Polar_coordinate_system)

## Q21 | mcq | Real analysis · intermediate value theorem | d | m=2 neg=0.67 part=A
$f : [1, 9] \to \mathbb{R}$ is continuous, not constant, and $f(1) = f(9)$. Which is necessarily true?
- Some $c \in [4, 8]$ has $f(c) = f(c + 1)$.
- Some $c \in [3, 7]$ has $f(c) = f(c + 2)$.
- Some $c \in [2, 6]$ has $f(c) = f(c + 3)$.
- Some $c \in [1, 5]$ has $f(c) = f(c + 4)$.

### Method 1: Shortcut, half the interval and the IVT
1. Let $g(c) = f(c + 4) - f(c)$ on $[1, 5]$. Then $g(1) + g(5) = f(5) - f(1) + f(9) - f(5) = 0$.
2. So $g(1)$ and $g(5)$ are zero or of opposite signs, and the IVT gives $c \in [1, 5]$ with $g(c) = 0$. **Answer (d).**
3. The others can fail. A chord of length 3 is not forced at all (3 does not divide 8: this is the universal chord theorem). Lengths 1 and 2 are forced somewhere in $[1, 9]$, but not necessarily with $c$ in the shorter ranges given in (a) and (b).

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Universal chord theorem](https://en.wikipedia.org/wiki/Universal_chord_theorem)

## Q22 | mcq | Multivariable calculus · volumes | a | m=2 neg=0.67 part=A
$S$ is the intersection of the solid balls $x^2 + y^2 + (z - 1)^2 \le 4$ and $x^2 + y^2 + (z + 1)^2 \le 4$. Which iterated integral gives its volume?
- $8\int_0^{\sqrt3}\int_0^{\sqrt{3 - x^2}} \left(\sqrt{4 - x^2 - y^2} - 1\right) dy\, dx$
- $8\int_0^{2}\int_0^{\sqrt{4 - x^2}} \left(\sqrt{4 - x^2 - y^2} - 1\right) dy\, dx$
- $2\int_0^{2}\int_0^{\sqrt{4 - x^2}} \left(\sqrt{4 - x^2 - y^2} - 1\right) dy\, dx$
- $2\int_0^{\sqrt3}\int_0^{\sqrt{3 - x^2}} \left(\sqrt{4 - x^2 - y^2} - 1\right) dy\, dx$

### Method 1: Shortcut, the lens is two equal caps
1. The spheres meet where $z = 0$ and $x^2 + y^2 = 3$. So the lens projects onto the disc of radius $\sqrt3$.
2. Its upper half lies under the second sphere: $0 \le z \le \sqrt{4 - x^2 - y^2} - 1$.
3. Volume $= 2 \times$ (upper half) $= 2 \times 4 \times$ (first-quadrant part) $= 8\int_0^{\sqrt3}\int_0^{\sqrt{3-x^2}}(\sqrt{4 - x^2 - y^2} - 1)\,dy\,dx$. **Answer (a).**
4. (b), (c) use the radius-2 disc, where the integrand is negative near the rim; (d) has only a quarter of the right factor.

### Check it by computer
```python
from scipy.integrate import dblquad
import math
V = 8*dblquad(lambda y, x: math.sqrt(4 - x*x - y*y) - 1, 0, 3**0.5, 0, lambda x: math.sqrt(3 - x*x))[0]
print(V, 2*math.pi*(3*2 - 1)/3)  # both 10.4720 (two caps of height 1)
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Spherical cap](https://en.wikipedia.org/wiki/Spherical_cap)

## Q23 | mcq | Differential equations · second order linear | b | m=2 neg=0.67 part=A
Which function is a particular solution of $y'' + 3y' + 2y = \sin(e^x)$?
- $-e^{-x}\sin(e^x)$
- $-e^{-2x}\sin(e^x)$
- $-e^{-x}\left(\sin(e^x) + \cos(e^x)\right)$
- $-e^{-2x}\left(\sin(e^x) + \cos(e^x)\right)$

### Method 1: Shortcut, factor the operator
1. $y'' + 3y' + 2y = (D + 1)(D + 2)y$. Let $u = (D + 2)y$; then $u' + u = \sin(e^x)$, so $(e^x u)' = e^x\sin(e^x)$ and $e^x u = -\cos(e^x)$ (one choice). So $u = -e^{-x}\cos(e^x)$.
2. Then $y' + 2y = -e^{-x}\cos(e^x)$, so $(e^{2x}y)' = -e^x\cos(e^x)$ and $e^{2x}y = -\sin(e^x)$.
3. $y = -e^{-2x}\sin(e^x)$. **Answer (b).**

### Method 2: Check the options by substituting
1. Put each option into the left side; only (b) returns exactly $\sin(e^x)$ (the computer check below does this).

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x'); E = sp.exp(x)
for c, y in zip('abcd', [-sp.exp(-x)*sp.sin(E), -sp.exp(-2*x)*sp.sin(E), -sp.exp(-x)*(sp.sin(E) + sp.cos(E)), -sp.exp(-2*x)*(sp.sin(E) + sp.cos(E))]):
    print(c, sp.simplify(y.diff(x, 2) + 3*y.diff(x) + 2*y - sp.sin(E)) == 0)
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Linear differential equation](https://en.wikipedia.org/wiki/Linear_differential_equation)

## Q24 | mcq | Linear algebra · null spaces | c | m=2 neg=0.67 part=A
$e_1, \dots, e_5$ is the standard basis of $\mathbb{R}^5$ and $V$ is spanned by $e_1 + e_2$, $e_2 + e_3$, $e_3 + e_4 + e_5$. Let $S = \{P \in M_{2,5}(\mathbb{R}) : \text{null space of } P = V\}$. Which is true?
- $S$ is empty.
- $S = \{0\}$.
- $S$ is non-empty and is not a subspace of $M_{2,5}(\mathbb{R})$.
- $S$ is a non-zero subspace of $M_{2,5}(\mathbb{R})$.

### Method 1: Shortcut, count dimensions
1. The three vectors are independent, so $\dim V = 3$. A $2 \times 5$ matrix with null space $V$ must have rank $5 - 3 = 2$: its two rows must be a basis of $V^\perp$ (which has dimension 2). Such matrices exist, so $S \ne \emptyset$.
2. The zero matrix has null space $\mathbb{R}^5 \ne V$, so $0 \notin S$, and $S$ cannot be a subspace. **Answer (c).**
3. This rules out (a), (b) and (d).

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Kernel (linear algebra)](https://en.wikipedia.org/wiki/Kernel_(linear_algebra))

## Q25 | mcq | Linear algebra · positive semidefinite matrices | b | m=2 neg=0.67 part=A
$P$ is a non-zero complex $n \times n$ matrix with $v^* P v \ge 0$ for every $v \in \mathbb{C}^n$. Which is necessarily true?
- All eigenvalues of $P$ are negative real numbers.
- If $P v_1 = v_2$ and $P v_2 = v_1$, then $v_1 = v_2$.
- $v^* P v \ne 0$ for every non-zero $v$.
- All eigenvalues of $P^*$ are negative real numbers.

### Method 1: Shortcut, $P$ is Hermitian with eigenvalues at least 0
1. Over $\mathbb{C}$, $v^*Pv$ real for all $v$ forces $P = P^*$, and then $v^*Pv \ge 0$ means all eigenvalues are $\ge 0$ (positive semidefinite).
2. From $Pv_1 = v_2$, $Pv_2 = v_1$ we get $P^2 v_1 = v_1$. In an eigenbasis, $P^2$ acts by $\lambda^2$, so $v_1$ lies in the eigenspaces with $\lambda^2 = 1$, that is $\lambda = 1$ (since $\lambda \ge 0$). Hence $Pv_1 = v_1$, so $v_2 = v_1$. **Answer (b).**
3. (a), (d): eigenvalues are $\ge 0$, not negative. (c) fails for a singular example like $\mathrm{diag}(1, 0)$.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Definite matrix](https://en.wikipedia.org/wiki/Definite_matrix)

## Q26 | mcq | Group theory · homomorphisms onto Z | c | m=2 neg=0.67 part=A
$G$ is abelian, $f : G \to \mathbb{Z}$ is a surjective homomorphism and $K = \ker f$. Which is FALSE (not always true)?
- There is a homomorphism $\phi : \mathbb{Z} \to G$ with $f \circ \phi$ the identity.
- $K$ is isomorphic to a quotient group of $G$.
- For all non-zero homomorphisms $\alpha : \mathbb{Z} \to G$ and $\beta : G \to K$, $\beta \circ \alpha$ is non-zero.
- $G$ has a subgroup isomorphic to $\mathbb{Z}$.

### Method 1: Shortcut, the sequence splits: $G \cong K \oplus \mathbb{Z}$
1. Pick $g$ with $f(g) = 1$ and set $\phi(n) = ng$; then $f\phi = \mathrm{id}$, so (a) holds, and $G = K \oplus \langle g \rangle$ with $\langle g\rangle \cong \mathbb{Z}$, so (d) holds.
2. $G/\langle g \rangle \cong K$, so (b) holds.
3. For (c), take $G = \mathbb{Z} \oplus \mathbb{Z}$, $f(a, b) = b$, so $K = \mathbb{Z} \oplus 0$. Let $\alpha(n) = (0, n)$ and $\beta(a, b) = (a, 0)$: both non-zero, yet $\beta\alpha = 0$. **Answer (c).**

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Splitting lemma](https://en.wikipedia.org/wiki/Splitting_lemma)

## Q27 | mcq | Group theory · homomorphisms | c | m=2 neg=0.67 part=A
Which statement is FALSE?
- There is a surjective homomorphism from $(\mathbb{Q}, +)$ onto the multiplicative group of all complex roots of unity.
- The multiplicative group of complex numbers of modulus 1 is isomorphic to a quotient of $(\mathbb{R}, +)$.
- Every homomorphism from $\mathbb{C}^*$ (non-zero complex numbers under multiplication) into $GL_2(\mathbb{R})$ has a non-trivial kernel.
- For each $n$ there is an injective homomorphism from $S_n$ into $GL_n(\mathbb{R})$.

### Method 1: Shortcut, write a complex number as a real matrix
1. $a + bi \mapsto \begin{pmatrix} a & -b \\ b & a \end{pmatrix}$ respects multiplication and sends only $1$ to $I$. It is an injective homomorphism $\mathbb{C}^* \to GL_2(\mathbb{R})$, so (c) is false. **Answer (c).**
2. (a): $q \mapsto e^{2\pi i q}$ maps $\mathbb{Q}$ onto all roots of unity. (b): $t \mapsto e^{2\pi i t}$ gives $\mathbb{R}/\mathbb{Z} \cong S^1$. (d): permutation matrices.

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Complex number: matrix representation](https://en.wikipedia.org/wiki/Complex_number#Matrix_representation_of_complex_numbers)

## Q28 | mcq | Linear algebra · orthogonal maps | d | m=2 neg=0.67 part=A
For points $P, Q \in \mathbb{R}^3$, $\vec{PQ}$ is the vector from $P$ to $Q$ and $d(P, Q)$ its length. $F : \mathbb{R}^3 \to \mathbb{R}^3$ is linear with $d(F(P), F(Q)) = d(P, Q)$ for all $P, Q$. Which is FALSE?
- $F$ is injective.
- $F$ is surjective.
- $\vec{F(P)F(Q)} \cdot \vec{F(R)F(S)} = \vec{PQ} \cdot \vec{RS}$ for all $P, Q, R, S$.
- $\vec{F(P)F(Q)} \times \vec{F(R)F(S)} = \vec{PQ} \times \vec{RS}$ for all $P, Q, R, S$.

### Method 1: Shortcut, $F$ is orthogonal, possibly a reflection
1. A linear map preserving lengths is orthogonal: $F^TF = I$. So it is injective and surjective, and preserves dot products (polarisation). (a), (b), (c) are true.
2. For cross products, $Fu \times Fv = (\det F)\, F(u \times v)$, which is generally not $u \times v$.
3. Example: the rotation $F$ by $90°$ about the $z$-axis sends $e_1 \mapsto e_2$ and fixes $e_3$. Then $Fe_1 \times Fe_3 = e_2 \times e_3 = e_1$, while $e_1 \times e_3 = -e_2$. **Answer (d).**

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Orthogonal matrix](https://en.wikipedia.org/wiki/Orthogonal_matrix)

## Q29 | mcq | Real analysis · convergence | a | m=2 neg=0.67 part=A
$x_n = 1 + \frac12 + \dots + \frac1n - \ln n$ and $y_n = \int_1^n \frac{\cos t}{t^2}\, dt$. Which is true?
- $(x_n)$ and $(y_n)$ both converge.
- $(x_n)$ converges and $(y_n)$ does not.
- $(x_n)$ does not converge and $(y_n)$ converges.
- Neither converges.

### Method 1: Shortcut, Euler's constant and an absolutely convergent integral
1. $x_n$ is decreasing (because $\frac{1}{n+1} < \ln\frac{n+1}{n}$) and bounded below by 0, so it converges, to Euler's constant $\gamma \approx 0.5772$.
2. $\left|\frac{\cos t}{t^2}\right| \le \frac{1}{t^2}$ and $\int_1^\infty t^{-2}dt = 1$, so $y_n$ converges. **Answer (a).**

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Euler's constant](https://en.wikipedia.org/wiki/Euler%27s_constant)

## Q30 | mcq | Group theory · symmetric difference | b | m=2 neg=0.67 part=A
$G$ is the power set of $\{1, 2, 3, 4\}$ with $A \,\Delta\, B = (A \setminus B) \cup (B \setminus A)$. Which is true?
- $\{1\}$ is an identity element of $(G, \Delta)$.
- $(G, \Delta)$ is an abelian group but not cyclic.
- $(G, \Delta)$ is a group with an element of order 4.
- $(G, \Delta)$ is a group with an element of order 8.

### Method 1: Shortcut, it is $\mathbb{Z}_2^4$
1. $\Delta$ is associative and commutative, the identity is $\emptyset$, and $A \,\Delta\, A = \emptyset$: every element is its own inverse.
2. So every non-identity element has order 2, and the group of order 16 is $\mathbb{Z}_2^4$: abelian, not cyclic. **Answer (b).**
3. (a): $\{1\}\,\Delta\,\{1\} = \emptyset \ne \{1\}$. (c), (d): no element has order more than 2.

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [Symmetric difference](https://en.wikipedia.org/wiki/Symmetric_difference)

## Q31 | msq | Real analysis · local extrema | a;c;d | m=2 part=B
Which functions $f : \mathbb{R} \to \mathbb{R}$ have a local minimum at $x = 0$?
- $f(x) = \sin|x|$
- $f(x) = \sin x + \frac{x^3}{6}$
- $f(x) = x^4 + x^2 + 3$
- $f(x) = \min\{x - [x],\ 1 - x + [x]\}$

### Method 1: Shortcut, compare with $f(0)$ nearby
1. (a) $f(0) = 0$ and $\sin|x| > 0$ for $0 < |x| < \pi$: minimum.
2. (b) $f(x) = x + \frac{x^5}{120} - \dots$ is odd and increasing near 0 (since $f'(0) = 1$): no extremum.
3. (c) $f(x) - 3 = x^4 + x^2 > 0$ for $x \ne 0$: minimum.
4. (d) is the distance from $x$ to the nearest integer: 0 at $x = 0$ and positive nearby: minimum. **Answer (a), (c), (d).**

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Maximum and minimum](https://en.wikipedia.org/wiki/Maximum_and_minimum)

## Q32 | msq | Real analysis · subsequences | c;d | m=2 part=B
Which statements are true?
- Some monotone sequence diverges but has a convergent subsequence.
- Some sequence has a bounded subsequence but no convergent subsequence.
- Some sequence $(x_n)$ has, for every positive integer $m$, a subsequence converging to $m$.
- Some sequence $(x_n)$ has $|x_{n+1} - x_n| \to 0$ but does not converge.

### Method 1: Shortcut, standard examples and Bolzano–Weierstrass
1. (a) false: a monotone sequence with a convergent subsequence is bounded, so it converges.
2. (b) false: a bounded subsequence has, by Bolzano–Weierstrass, a convergent subsequence, which is also a subsequence of the original.
3. (c) true: $1;\ 1, 2;\ 1, 2, 3;\ \dots$ visits every $m$ infinitely often.
4. (d) true: $x_n = \sqrt n$ has $x_{n+1} - x_n = \frac{1}{\sqrt{n+1} + \sqrt n} \to 0$ but $x_n \to \infty$. **Answer (c), (d).**

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Bolzano–Weierstrass theorem](https://en.wikipedia.org/wiki/Bolzano%E2%80%93Weierstrass_theorem)

## Q33 | msq | Real analysis · differentiability | a;c | m=2 part=B
Which functions are differentiable at $x = 1$?
- $f(x) = |x - 1|^3$
- $f(x) = |x^2 - 1|$
- $f(x) = x^2 e^{-x^2}$ for $|x| \le 1$ and $e^{-1}$ for $|x| > 1$
- $f(x) = [x]$

### Method 1: Shortcut, check one-sided derivatives
1. (a) $|h|^3/h \to 0$: differentiable, derivative 0.
2. (b) near 1, $x^2 - 1$ changes sign with slope 2, so the one-sided derivatives are $-2$ and $2$: not differentiable.
3. (c) values match ($e^{-1}$). Left derivative: $2x e^{-x^2}(1 - x^2) = 0$ at $x = 1$; right derivative 0 (constant). Differentiable.
4. (d) jumps at 1, not even continuous. **Answer (a), (c).**

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Differentiable function](https://en.wikipedia.org/wiki/Differentiable_function)

## Q34 | msq | Real analysis · continuity and Riemann integrability | b | m=2 part=B
$f(x) = \cos x$ for rational $x$ and $f(x) = 0$ for irrational $x$. Which statements are true?
- $f$ is continuous at 0.
- $f$ is continuous at $\frac{\pi}{2}$.
- $f$ is Riemann integrable on $[0,1]$ and $\int_0^1 f = \sin 1$.
- $f$ is Riemann integrable on $[0,1]$ and $\int_0^1 f = 0$.

### Method 1: Shortcut, continuity only where $\cos x = 0$
1. Near any point both rationals and irrationals occur, so $f$ is continuous at $a$ only if $\cos a = 0$. That holds at $\frac{\pi}{2}$, not at 0.
2. On $[0, 1]$, $\cos x \ge \cos 1 > 0.5$, so every upper sum is at least $\cos 1 > 0$ while every lower sum is 0. Not Riemann integrable. **Answer (b).**

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Dirichlet function](https://en.wikipedia.org/wiki/Dirichlet_function)

## Q35 | msq | Differential equations · integrating factors | b;d | m=2 part=B
Which are integrating factors of $(2y\cos x - xy\sin x)\, dx + 2x\cos x\, dy = 0$ for $x \in (0, \frac{\pi}{4})$?
- $\frac{1}{xy}$
- $xy$
- $\sec x$
- $\sqrt{\sec x}$

### Method 1: Shortcut, test the exactness condition
1. With $M = 2y\cos x - xy\sin x$ and $N = 2x\cos x$: a factor $\mu$ works when $(\mu M)_y = (\mu N)_x$.
2. $\mu = xy$: $(\mu M)_y = 4xy\cos x - 2x^2y\sin x$ and $(\mu N)_x = (2x^2y\cos x)_x = 4xy\cos x - 2x^2y\sin x$. Equal.
3. $\mu = \sqrt{\sec x}$: $(\mu M)_y = \sqrt{\sec x}(2\cos x - x\sin x)$, and $(\mu N)_x = (2x\sqrt{\cos x})' = 2\sqrt{\cos x} - \frac{x\sin x}{\sqrt{\cos x}}$, the same. **Answer (b), (d).**
4. $\frac{1}{xy}$ and $\sec x$ leave the two sides unequal (checked below).

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols('x y', positive=True)
M = 2*y*sp.cos(x) - x*y*sp.sin(x); N = 2*x*sp.cos(x)
for c, mu in zip('abcd', [1/(x*y), x*y, 1/sp.cos(x), sp.sqrt(1/sp.cos(x))]):
    print(c, sp.simplify(sp.diff(mu*M, y) - sp.diff(mu*N, x)) == 0)
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Integrating factor](https://en.wikipedia.org/wiki/Integrating_factor)

## Q36 | msq | Multivariable calculus · limits and partial derivatives | a;c | m=2 part=B
$f(x, y) = \dfrac{x^2 y}{1 + x^2}\sin\!\left(\frac1x\right)$ for $x \ne 0$ and $f(0, y) = 0$. Which are true?
- $\lim_{y \to 0}\lim_{x \to 0} f(x, y)$ exists.
- $\frac{\partial f}{\partial x}$ is continuous at $(0, 1)$.
- $\frac{\partial f}{\partial y}$ is continuous at $(0, 1)$.
- $\lim_{(x,y) \to (0,0)} \frac{f(x, y)}{\sqrt{x^2 + y^2}}$ does not exist.

### Method 1: Shortcut, the factor $x^2\sin(1/x)$
1. (a) For fixed $y$, $f \to 0$ as $x \to 0$; then the outer limit is 0. True.
2. (b) $f_x(0, y) = 0$, but for $x \ne 0$, $f_x$ contains $-\frac{y\cos(1/x)}{1 + x^2}$, which keeps oscillating between about $\pm 1$ near $(0, 1)$. Not continuous.
3. (c) $f_y = \frac{x^2\sin(1/x)}{1 + x^2} \to 0$ as $x \to 0$, and $f_y(0, y) = 0$. Continuous. True.
4. (d) $\left|\frac{f}{r}\right| \le \frac{x^2|y|}{r} \le |x||y| \to 0$, so the limit exists (it is 0). **Answer (a), (c).**

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Iterated limit](https://en.wikipedia.org/wiki/Iterated_limit)

## Q37 | msq | Linear algebra · permutation matrices | a;b;d | m=2 part=B
$P \in M_5(\mathbb{C})$ has rows $(0,1,0,0,0)$, $(1,0,0,0,0)$, $(0,0,0,1,0)$, $(0,0,0,0,1)$, $(0,0,1,0,0)$. Which are true?
- $\operatorname{nullity}(P - I) \ge 2$
- $P$ has 4 distinct eigenvalues in $\mathbb{C}$.
- $P$ has 3 distinct eigenvalues in $\mathbb{R}$.
- Every eigenvalue $\lambda$ of $P$ has $\lambda^n = 1$ for some positive integer $n$.

### Method 1: Shortcut, a 2-cycle and a 3-cycle
1. $P$ is block diagonal: a swap of coordinates 1, 2 and a cyclic shift of 3, 4, 5. Eigenvalues: $1, -1$ from the swap and $1, \omega, \omega^2$ from the 3-cycle ($\omega = e^{2\pi i/3}$).
2. Eigenvalue 1 appears once in each block, so $\operatorname{nullity}(P - I) = 2$: (a) true.
3. Distinct eigenvalues $1, -1, \omega, \omega^2$: four, so (b) true; only two are real, so (c) false.
4. $P^6 = I$, so every eigenvalue satisfies $\lambda^6 = 1$: (d) true. **Answer (a), (b), (d).**

### Check it by computer
```python
import numpy as np
P = np.array([[0,1,0,0,0],[1,0,0,0,0],[0,0,0,1,0],[0,0,0,0,1],[0,0,1,0,0]])
print(np.round(np.linalg.eigvals(P), 4), 5 - np.linalg.matrix_rank(P - np.eye(5)))
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Permutation matrix](https://en.wikipedia.org/wiki/Permutation_matrix)

## Q38 | msq | Combinatorics · binomial sums | a | m=2 part=B
Which statements are true? ($\binom{n}{r}$ is the number of ways to choose $r$ objects from $n$.)
- $\sum_{k=0}^{6} (-1)^k\binom{13}{2k} = -64$
- $\sum_{k=0}^{6} (-1)^k\binom{13}{2k+1} = 128$
- $\sum_{k=0}^{6} (-1)^k\binom{13}{2k} = 64$
- $\sum_{k=0}^{6} (-1)^k\binom{13}{2k+1} = -128$

### Method 1: Shortcut, expand $(1 + i)^{13}$
1. $(1+i)^{13} = \sum \binom{13}{j} i^j$: its real part is $\sum (-1)^k\binom{13}{2k}$ and its imaginary part is $\sum(-1)^k\binom{13}{2k+1}$.
2. $(1 + i)^{13} = (\sqrt2)^{13} e^{13\pi i/4} = 64\sqrt2 \cdot \left(-\tfrac{1}{\sqrt2} - \tfrac{i}{\sqrt2}\right) = -64 - 64i$.
3. Both sums equal $-64$. **Answer (a).** (b) and (d) give the wrong size, (c) the wrong sign.

### Check it by computer
```python
from math import comb
print(sum((-1)**k*comb(13, 2*k) for k in range(7)), sum((-1)**k*comb(13, 2*k + 1) for k in range(7)))
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Binomial theorem](https://en.wikipedia.org/wiki/Binomial_theorem)

## Q39 | msq | Linear algebra · rank inequalities | a;b;c | m=2 part=B
$P$ is real $4 \times 6$ and $Q$ is real $6 \times 4$ with $PQ = 0$ and $QP = 0$. Which are true?
- range of $P$ $\subseteq$ null space of $Q$, and range of $Q$ $\subseteq$ null space of $P$.
- $\operatorname{rank} P + \operatorname{rank} Q \le 4$.
- If range of $P$ = null space of $Q$, then $\operatorname{rank} P + \operatorname{rank} Q = 4$.
- range of $Q$ = null space of $P$.

### Method 1: Shortcut, rank–nullity in $\mathbb{R}^4$
1. $QP = 0$ means $Q$ kills every column of $P$; $PQ = 0$ means $P$ kills every column of $Q$. That is (a).
2. In $\mathbb{R}^4$: $\operatorname{rank}P \le \dim\ker Q = 4 - \operatorname{rank}Q$. So (b).
3. If equality of spaces holds in (c), then $\operatorname{rank}P = 4 - \operatorname{rank}Q$. True.
4. (d) would give $\operatorname{rank}Q = 6 - \operatorname{rank}P$, so the ranks add to 6, contradicting (b). **Answer (a), (b), (c).**

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Rank (linear algebra)](https://en.wikipedia.org/wiki/Rank_(linear_algebra))

## Q40 | msq | Linear algebra · fields as vector spaces | b;d | m=2 part=B
$V = \left\{\dfrac{a + b\sqrt2}{c + d\sqrt2} : a, b, c, d \in \mathbb{Q},\ c^2 + d^2 \ne 0\right\} \subseteq \mathbb{R}$. Which statements are FALSE?
- $V$ is closed under addition.
- $V$ is a subspace of the real vector space $\mathbb{R}$.
- $V$ is a two-dimensional subspace of $\mathbb{R}$ over $\mathbb{Q}$.
- $V$ is a four-dimensional subspace of $\mathbb{R}$ over $\mathbb{Q}$.

### Method 1: Shortcut, rationalise the denominator
1. $\frac{a + b\sqrt2}{c + d\sqrt2} = \frac{(a + b\sqrt2)(c - d\sqrt2)}{c^2 - 2d^2}$ has the form $p + q\sqrt2$ with $p, q$ rational. So $V = \mathbb{Q}(\sqrt2)$, with basis $\{1, \sqrt2\}$ over $\mathbb{Q}$.
2. (a) true, (c) true, so (d) is false.
3. (b) false: the only subspaces of $\mathbb{R}$ over $\mathbb{R}$ are $\{0\}$ and $\mathbb{R}$, and $V$ is countable. **Answer (b), (d).**

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Quadratic field](https://en.wikipedia.org/wiki/Quadratic_field)

## Q41 | num | Real analysis · radius of convergence | 4 | m=1 part=C
Find the radius of convergence of $\sum_{n} \dfrac{(n!)^2}{(2n)!}(\ln n)^{-1} x^n$ (to one decimal place). (The paper starts at $n = 1$, where $\ln 1 = 0$; one term does not change the radius.)

### Method 1: Shortcut, ratio of coefficients
1. $\frac{a_n}{a_{n+1}} = \frac{(2n+2)(2n+1)}{(n+1)^2}\cdot\frac{\ln(n+1)}{\ln n} \to 4 \cdot 1 = 4$.
2. Radius $R = \lim \frac{a_n}{a_{n+1}} = 4$. **Answer 4.0.**
3. The factor $1/\ln n$ grows too slowly to change the radius.

### Check it by computer
```python
from math import factorial, log
a = lambda n: factorial(n)**2/factorial(2*n)/log(n)
print([a(n)/a(n + 1) for n in (50, 300)])  # tends to 4
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Radius of convergence](https://en.wikipedia.org/wiki/Radius_of_convergence)

## Q42 | num | Real analysis · series of functions | 1 | m=1 part=C
Find $\int_0^1 \left(\sum_{k=1}^{\infty} \dfrac{(\ln 2)^k x^{k-1}}{(k-1)!}\right) dx$ (to one decimal place).

### Method 1: Shortcut, recognise an exponential
1. With $j = k - 1$: the sum is $\ln 2 \sum_j \frac{(x\ln2)^j}{j!} = \ln 2 \cdot e^{x\ln 2} = 2^x \ln 2$.
2. $\int_0^1 2^x\ln 2\, dx = 2^1 - 2^0 = 1$. **Answer 1.0.**

### Sources
- [Lesson: Uniform convergence](/lessons/uniform-convergence)
- [Exponential function: power series](https://en.wikipedia.org/wiki/Exponential_function)

## Q43 | num | Real analysis · limits of sums | 1 | m=1 part=C
Find $\lim_{n \to \infty}\left(\dfrac{n^2 + 1}{\sqrt{n^6 + 1}} + \dfrac{n^2 + 2}{\sqrt{n^6 + 2}} + \dots + \dfrac{n^2 + n}{\sqrt{n^6 + n}}\right)$ (to one decimal place).

### Method 1: Shortcut, squeeze
1. There are $n$ terms. Each lies between $\frac{n^2 + 1}{\sqrt{n^6 + n}}$ and $\frac{n^2 + n}{\sqrt{n^6 + 1}}$.
2. So the sum lies between $\frac{n(n^2 + 1)}{\sqrt{n^6 + n}}$ and $\frac{n(n^2 + n)}{\sqrt{n^6 + 1}}$, and both bounds tend to 1. **Answer 1.0.**

### Check it by computer
```python
from math import sqrt
for n in (10**3, 10**5):
    print(sum((n*n + k)/sqrt(n**6 + k) for k in range(1, n + 1)))
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Squeeze theorem](https://en.wikipedia.org/wiki/Squeeze_theorem)

## Q44 | num | Real analysis · limits | 1 | m=1 part=C
Find $\lim_{x \to 0}\left(\dfrac1x - \dfrac{1}{\sin x} + e^{(1 - \cos x)/x}\right)$ (to one decimal place).

### Method 1: Shortcut, two standard limits
1. $\frac1x - \frac{1}{\sin x} = \frac{\sin x - x}{x\sin x} \approx \frac{-x^3/6}{x^2} \to 0$.
2. $\frac{1 - \cos x}{x} \approx \frac{x}{2} \to 0$, so $e^{(1 - \cos x)/x} \to 1$.
3. The limit is $0 + 1 = 1$. **Answer 1.0.**

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Taylor series](https://en.wikipedia.org/wiki/Taylor_series)

## Q45 | num | Differential equations · exact equations | 8 | m=1 part=C
The equation $(y^3 + \alpha x y^4 - 5x + \cos 2y)\, dx + (3xy^2 + 20x^2y^3 + \beta x\sin 2y)\, dy = 0$ is exact. Find $\alpha + \beta$ (to one decimal place).

### Method 1: Shortcut, match $M_y$ and $N_x$
1. $M_y = 3y^2 + 4\alpha x y^3 - 2\sin 2y$.
2. $N_x = 3y^2 + 40xy^3 + \beta\sin 2y$.
3. Matching: $4\alpha = 40$ and $-2 = \beta$. So $\alpha + \beta = 10 - 2 = 8$. **Answer 8.0.**

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Exact differential equation](https://en.wikipedia.org/wiki/Exact_differential_equation)

## Q46 | num | Multivariable calculus · chain rule | 3 | m=1 part=C
$z = \cos(4x + 5y)$ with $x = \frac{\pi}{2} + 2\theta$ and $y = -\left(\frac{\pi}{4} + \theta\right)$. Find $\frac{dz}{d\theta}$ at $\theta = \frac{\pi}{4}$ (to one decimal place).

### Method 1: Shortcut, substitute first
1. $4x + 5y = 2\pi + 8\theta - \frac{5\pi}{4} - 5\theta = \frac{3\pi}{4} + 3\theta$.
2. $\frac{dz}{d\theta} = -3\sin\left(\frac{3\pi}{4} + 3\theta\right)$. At $\theta = \frac{\pi}{4}$ the angle is $\frac{3\pi}{2}$, where $\sin = -1$.
3. So $\frac{dz}{d\theta} = 3$. **Answer 3.0.**

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Chain rule](https://en.wikipedia.org/wiki/Chain_rule)

## Q47 | num | Group theory · cyclic groups | 8 | m=1 part=C
$C_n$ is the cyclic group of order $n$. If there is a surjective homomorphism $C_n \to C_{30}$, how many distinct surjective homomorphisms $C_n \to C_{30}$ are there?

### Method 1: Shortcut, a generator must go to a generator
1. A homomorphism from $C_n = \langle g \rangle$ is fixed by the image of $g$; it is onto exactly when that image generates $C_{30}$ (possible since a surjection exists, so $30 \mid n$, and then any choice of image is allowed).
2. $C_{30}$ has $\varphi(30) = 30 \cdot \frac12 \cdot \frac23 \cdot \frac45 = 8$ generators. **Answer 8.**

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Euler's totient function](https://en.wikipedia.org/wiki/Euler%27s_totient_function)

## Q48 | num | Integration · floor function | -4 | m=1 part=C
Find $\int_0^3 \left(|x - 1| - x[x]\right) dx$ (to one decimal place).

### Method 1: Shortcut, split at the integers
1. $\int_0^3 |x - 1|\, dx = \frac12 + \frac{2^2}{2} = 2.5$ (two triangles).
2. $\int_0^3 x[x]\, dx = 0 + \int_1^2 x\, dx + \int_2^3 2x\, dx = 1.5 + 5 = 6.5$.
3. Difference $2.5 - 6.5 = -4$. **Answer $-4.0$.**

### Check it by computer
```python
from scipy.integrate import quad
import math
print(quad(lambda x: abs(x - 1) - x*math.floor(x), 0, 3, points=[1, 2])[0])
```

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Floor and ceiling functions](https://en.wikipedia.org/wiki/Floor_and_ceiling_functions)

## Q49 | num | Linear algebra · null space and row space | 3 | m=1 part=C
$A \in M_3(\mathbb{C})$ and $v = (\sqrt5\, i,\ 2i,\ x)^T$ lies in both the null space of $A$ and the range of $A^T$. Find $|x|$ (to one decimal place).

### Method 1: Shortcut, $v^Tv = 0$ (no conjugate)
1. $v$ in the range of $A^T$ means $v = A^T w$ for some $w$. $Av = 0$ then gives $v^T v = w^T A v = 0$.
2. $v^Tv = (\sqrt5 i)^2 + (2i)^2 + x^2 = -5 - 4 + x^2 = 0$, so $x^2 = 9$ and $|x| = 3$. **Answer 3.0.**
3. Trap: using the conjugate product $v^*v$ would give a positive number that can never be 0; over $\mathbb{C}$ the transpose (not the conjugate transpose) is what links the null space of $A$ to the range of $A^T$.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Row and column spaces](https://en.wikipedia.org/wiki/Row_and_column_spaces)

## Q50 | num | Linear algebra · adjugate | 16 | m=1 part=C
$P$ is a real $5 \times 5$ matrix with $\det P = 2$ and $Q$ is its matrix of cofactors. Find $\det Q$ (to one decimal place).

### Method 1: Shortcut, $\det(\operatorname{adj}P) = (\det P)^{n-1}$
1. $Q^T = \operatorname{adj}P$ and $P\operatorname{adj}P = (\det P)I$, so $\det P \cdot \det(\operatorname{adj}P) = (\det P)^5$.
2. $\det Q = \det(\operatorname{adj}P) = 2^4 = 16$. **Answer 16.0.**

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Adjugate matrix](https://en.wikipedia.org/wiki/Adjugate_matrix)

## Q51 | num | Differential equations · undetermined coefficients | -1 | m=2 part=C
$y = C_1e^{-x} + C_2e^{2x} + \alpha x e^{-x}$ ($C_1, C_2$ arbitrary) is the general solution of $y'' + \beta y' + \gamma y = -e^{-x}$. Find $\alpha(\beta + \gamma)$ (to one decimal place).

### Method 1: Shortcut, roots give $\beta, \gamma$; resonance gives $\alpha$
1. The homogeneous roots are $-1$ and $2$: $r^2 - r - 2$, so $\beta = -1$, $\gamma = -2$.
2. $-1$ is a simple root, so $y_p = \alpha x e^{-x}$ and $L[xe^{-x}] = p'(-1)e^{-x}$ with $p(r) = r^2 - r - 2$, $p'(-1) = -3$.
3. $-3\alpha = -1$, so $\alpha = \frac13$ and $\alpha(\beta + \gamma) = \frac13 \cdot (-3) = -1$. **Answer $-1.0$.**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x'); y = x*sp.exp(-x)/3
print(sp.simplify(y.diff(x, 2) - y.diff(x) - 2*y))  # -exp(-x)
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Method of undetermined coefficients](https://en.wikipedia.org/wiki/Method_of_undetermined_coefficients)

## Q52 | num | Multivariable calculus · mixed partials | 0.24..0.26 | m=2 part=C
$f(x, y) = 4x^2\tan^{-1}\!\left(\frac{y}{2x}\right) + y^3\tan^{-1}\!\left(\frac{x}{4y^2}\right)$ when $xy \ne 0$, and $f = 0$ otherwise. Find $\frac{\partial}{\partial y}\left(\frac{\partial f}{\partial x}\right)$ at $(0, 0)$ (to two decimal places).

### Method 1: Shortcut, find $f_x$ on the $y$-axis first
1. $f(0, y) = 0$, so $f_x(0, y) = \lim_{h \to 0}\frac{f(h, y)}{h}$ for $y \ne 0$.
2. $\frac{4h^2\tan^{-1}(y/2h)}{h} \to 0$ (bounded arctan times $h$), and $\frac{y^3\tan^{-1}(h/4y^2)}{h} \to \frac{y^3}{4y^2} = \frac{y}{4}$.
3. Also $f_x(0, 0) = 0$. So $f_x(0, y) = \frac{y}{4}$ for all $y$, and $\frac{\partial}{\partial y}f_x(0, 0) = \frac14 = 0.25$. **Answer 0.25 (key range 0.24 to 0.26).**

### Check it by computer
```python
import math
f = lambda x, y: 4*x*x*math.atan(y/(2*x)) + y**3*math.atan(x/(4*y*y)) if x*y != 0 else 0.0
fx = lambda y, h=1e-7: (f(h, y) - f(-h, y))/(2*h)
print((fx(1e-3) - fx(-1e-3))/2e-3)
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Symmetry of second derivatives](https://en.wikipedia.org/wiki/Symmetry_of_second_derivatives)

## Q53 | num | Multivariable calculus · double integrals | 1.1..1.3 | m=2 part=C
Find $\iint x \, dA$ over the triangle with vertices $\left(-\frac12, \frac12\right)$, $(1, 2)$, $(1, -1)$ (to one decimal place).

### Method 1: Shortcut, area times centroid
1. Edge vectors from the first vertex: $(1.5, 1.5)$ and $(1.5, -1.5)$. Area $= \frac12|1.5(-1.5) - 1.5(1.5)| = 2.25$.
2. The centroid has $\bar x = \frac{-0.5 + 1 + 1}{3} = 0.5$.
3. $\iint x\, dA = \bar x \cdot \text{area} = 1.125 \approx 1.1$. **Answer 1.125 (key range 1.1 to 1.3).**

### Method 2: Integrate directly
1. For $x \in [-\frac12, 1]$, $y$ runs from $-x$ (lower edge) to $x + 1$ (upper edge), a height $2x + 1$.
2. $\int_{-1/2}^{1} x(2x + 1)\, dx = \left[\frac{2x^3}{3} + \frac{x^2}{2}\right]_{-1/2}^{1} = \frac76 - \left(-\frac1{12} + \frac18\right) = 1.125$.

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Centroid](https://en.wikipedia.org/wiki/Centroid)

## Q54 | num | Real analysis · Leibniz rule | 0.4..0.5 | m=2 part=C
$f(x) = \displaystyle\int_0^{e^{\sin x}}\int_0^{\ln y} e^{-1/\sqrt2}(1 - t^2)\, dt\, dy$ (the factor $e^{-1/\sqrt2}$ is a constant). Find $f'(\pi/4)$ (to one decimal place).

### Method 1: Shortcut, differentiate the outer upper limit
1. Let $g(u) = \int_0^u e^{-1/\sqrt2}(1 - t^2)dt = e^{-1/\sqrt2}\left(u - \frac{u^3}{3}\right)$, so $f(x) = \int_0^{e^{\sin x}} g(\ln y)\, dy$.
2. Leibniz: $f'(x) = g(\ln e^{\sin x})\cdot e^{\sin x}\cos x = g(\sin x)\, e^{\sin x}\cos x$.
3. At $\pi/4$: $g\left(\tfrac{1}{\sqrt2}\right) = e^{-1/\sqrt2}\cdot\frac{5}{6\sqrt2}$, and $e^{\sin x}\cos x = e^{1/\sqrt2}\cdot\frac{1}{\sqrt2}$. The exponentials cancel: $f'(\pi/4) = \frac{5}{12} \approx 0.42$. **Answer 0.4 (key range 0.4 to 0.5).**

### Check it by computer
```python
import math
from scipy.integrate import quad
g = lambda u: math.exp(-1/math.sqrt(2))*(u - u**3/3)
F = lambda X: quad(lambda y: g(math.log(y)), 1e-12, math.exp(math.sin(X)), limit=200)[0]
h = 1e-5; print((F(math.pi/4 + h) - F(math.pi/4 - h))/(2*h), 5/12)
```

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Leibniz integral rule](https://en.wikipedia.org/wiki/Leibniz_integral_rule)

## Q55 | num | Multivariable calculus · volumes | 4 | m=2 part=C
Find the volume of the tetrahedron bounded by the planes $x = 1$, $y = 2$, $z = 3$ and $12x + 8y + 6z = 70$ (to one decimal place).

### Method 1: Shortcut, a right-angled corner at $(1, 2, 3)$
1. The three coordinate planes meet at $(1, 2, 3)$, where $12 + 16 + 18 = 46 < 70$.
2. Along each edge the slanted plane is reached at $x = 3$ (from $36 + 16 + 18 = 70$), $y = 5$ and $z = 7$: edge lengths 2, 3, 4.
3. Volume $= \frac16 \cdot 2 \cdot 3 \cdot 4 = 4$. **Answer 4.0.**

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Tetrahedron: volume](https://en.wikipedia.org/wiki/Tetrahedron)

## Q56 | num | Linear algebra · determinants | -1 | m=2 part=C
$M \in M_3(\mathbb{R})$ satisfies $M(\sqrt{15}, \sqrt{15}, 0)^T = (\sqrt3, \sqrt2, -5)^T$, $M(0, 0, \sqrt{30})^T = (\sqrt{15}, \sqrt{10}, \sqrt5)^T$ and $M(-\sqrt{15}, \sqrt{15}, 0)^T = (\sqrt{12}, -\sqrt{18}, 0)^T$. Find $\det M$ (to one decimal place).

### Method 1: Shortcut, $\det M = \det B / \det A$
1. Put the inputs as columns of $A$ and the outputs as columns of $B$; then $MA = B$.
2. $\det A$: the columns are orthogonal with lengths $\sqrt{30}$ each, so $|\det A| = 30^{3/2}$; with signs, $\det A = -30\sqrt{30}$.
3. The output columns are also orthogonal with lengths $\sqrt{30}$, and $\det B = 30\sqrt{30}$ (computed below). So $\det M = -1$. **Answer $-1.0$.**

### Check it by computer
```python
import numpy as np
r = np.sqrt
A = np.array([[r(15), 0, -r(15)], [r(15), 0, r(15)], [0, r(30), 0]])
B = np.array([[r(3), r(15), r(12)], [r(2), r(10), -r(18)], [-5, r(5), 0]])
print(np.linalg.det(A), np.linalg.det(B), np.linalg.det(B)/np.linalg.det(A))
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Determinant](https://en.wikipedia.org/wiki/Determinant)

## Q57 | num | Linear algebra · consistency | 6 | m=2 part=C
For real $a, b$ the system $x + 2y + 2z = 1$, $2x + 3y + z = 2$, $ax + 5y + bz = b$ has infinitely many solutions. Find $a + b$ (to one decimal place).

### Method 1: Shortcut, the third row must be a mix of the first two
1. Infinitely many solutions needs the third augmented row $(a, 5, b \mid b)$ to equal $p(1, 2, 2 \mid 1) + q(2, 3, 1 \mid 2)$.
2. Second entry: $2p + 3q = 5$. Third and fourth: $2p + q = b$ and $p + 2q = b$, so $p = q$, then $p = q = 1$.
3. So $a = p + 2q = 3$ and $b = 3$: $a + b = 6$. **Answer 6.0.**

### Check it by computer
```python
import sympy as sp
a, b = sp.symbols('a b'); x, y, z = sp.symbols('x y z')
sol = sp.solve([x + 2*y + 2*z - 1, 2*x + 3*y + z - 2, 3*x + 5*y + 3*z - 3], [x, y, z], dict=True)
print(sp.Matrix([[1, 2, 2], [2, 3, 1], [3, 5, 3]]).rank(), sol)  # rank 2, a family of solutions
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Rouché–Capelli theorem](https://en.wikipedia.org/wiki/Rouch%C3%A9%E2%80%93Capelli_theorem)

## Q58 | num | Combinatorics · stars and bars | 165 | m=2 part=C
A shop has 4 types of banana. In how many ways can 12 bananas be bought with at least one of each type?

### Method 1: Shortcut, stars and bars
1. Give one of each type first; 8 bananas remain to split freely among 4 types.
2. Number of ways $= \binom{8 + 3}{3} = \binom{11}{3} = 165$. **Answer 165.**

### Check it by computer
```python
from itertools import product
print(sum(1 for t in product(range(1, 13), repeat=4) if sum(t) == 12))
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Stars and bars](https://en.wikipedia.org/wiki/Stars_and_bars_(combinatorics))

## Q59 | num | Linear algebra · reflections | 1 | m=2 part=C
$A$ is the real $3 \times 3$ matrix with $Ax$ equal to the reflection of $x$ in the plane $\{(a, b, -a-b) : a, b \in \mathbb{R}\}$. Find the trace of $A$ (to one decimal place).

### Method 1: Shortcut, trace is the sum of eigenvalues
1. Vectors in the plane are fixed (eigenvalue 1, twice); the normal $(1, 1, 1)$ is reversed (eigenvalue $-1$).
2. Trace $= 1 + 1 - 1 = 1$. **Answer 1.0.**

### Method 2: Householder formula
1. $A = I - 2\frac{nn^T}{n^Tn}$ with $n = (1,1,1)^T$; trace $= 3 - 2 = 1$.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Householder transformation](https://en.wikipedia.org/wiki/Householder_transformation)

## Q60 | num | Combinatorics · hockey-stick identity | 924 | m=2 part=C
Find $\binom50 + \binom61 + \binom72 + \binom83 + \binom94 + \binom{10}{5} + \binom{11}{6}$.

### Method 1: Shortcut, hockey stick
1. Pascal's rule repeatedly: $\binom50 = \binom60$, then $\binom60 + \binom61 = \binom71$, $\binom71 + \binom72 = \binom82$, and so on.
2. The sum collapses to $\binom{12}{6} = 924$. **Answer 924.**

### Check it by computer
```python
from math import comb
print(sum(comb(5 + k, k) for k in range(7)), comb(12, 6))
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Hockey-stick identity](https://en.wikipedia.org/wiki/Hockey-stick_identity)
