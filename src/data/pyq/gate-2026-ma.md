---
id: gate-2026-ma
exam: gate
year: 2026
subject: Mathematics
title: GATE 2026, Mathematics (MA)
paper: https://gate2026.iitg.ac.in/doc/download/2026/QPs/MA.pdf
source: official
status: verified
key: Every answer was checked against the answer key published by IIT Guwahati (https://gate2026.iitg.ac.in/doc/download/2026/Keys/MA_Keys.pdf); all 65 questions agree with it, and numerical answers carry the key's accepted range.
marking: 65 questions for 100 marks in 3 hours. General Aptitude (Q1 to Q10) carries 15 marks and the Mathematics part (Q11 to Q65) 85 marks. A wrong MCQ loses 1/3 of a mark (1-mark questions) or 2/3 (2-mark questions, shown here as 0.66); MSQ and numerical-answer questions have no negative marks and no partial credit.
notes: Questions are restated in our own words; open the official paper for the exact wording and the figures. Options are listed in the paper's order, so (a) here is the paper's (A). The figures of Q2, Q3, Q5 and Q10 are described in words; the cube net of Q7 is described face by face.
---

## Q1 | mcq | General aptitude · reported speech | d | m=1 neg=0.33 part=GA
Suresh said, "I did it yesterday." Which option puts this sentence correctly into indirect (reported) speech?
- Suresh said that I did it yesterday.
- Suresh says I did it yesterday.
- Suresh says that he did it the day before.
- Suresh said that he had done it the day before.

### Method 1: Shortcut, three changes in reported speech
1. The reporting verb is in the past ("said"), so the tense moves one step back: simple past "did" becomes past perfect "had done".
2. The pronoun follows the speaker: Suresh's "I" becomes "he".
3. Time words shift away from the moment of speaking: "yesterday" becomes "the day before" (or "the previous day"). Only the last option makes all three changes. **Answer (d).**
4. The first option keeps "I", which would now mean the reporter. The second and third change "said" to "says", which alters the original reporting verb, and the second also keeps "I" and "yesterday".

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)
- [British Council: Reported speech](https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/reported-speech-statements)

## Q2 | mcq | General aptitude · pattern sequence | c | m=1 neg=0.33 part=GA hint="The tiles are described in words; open the official paper to see them."
A row of square tiles shows dots. In order the tiles carry 0, 1, 1, 2, 3 and 5 dots, and the next tile is missing. The four candidate tiles show: (a) 4 dots, one in each corner; (b) 6 dots in two columns of three; (c) 8 dots, a ring of three on top, one on each side in the middle row and three at the bottom; (d) 9 dots in a full 3 by 3 grid. Which tile comes next?
- 4 dots
- 6 dots
- 8 dots
- 9 dots

### Method 1: Shortcut, each count is the sum of the two before it
1. The counts 0, 1, 1, 2, 3, 5 grow by adding the previous two: $0 + 1 = 1$, $1 + 1 = 2$, $1 + 2 = 3$, $2 + 3 = 5$. This is the Fibonacci sequence.
2. The next count is $3 + 5 = 8$. **Answer (c).**
3. 6 would come from adding a constant 1 near the end, 9 from a square-number guess and 4 from nothing in the row; none fits all the given steps.

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Fibonacci sequence](https://en.wikipedia.org/wiki/Fibonacci_sequence)

## Q3 | mcq | General aptitude · vertex cover | b | m=1 neg=0.33 part=GA hint="The walkway diagram is described in words; open the official paper to see it."
An art gallery's walkways form the outline of a house shape: five junctions joined in a single closed loop of five walkways (a square with a triangular roof, the roof's apex being the fifth junction). A guard stands at a junction and watches every walkway that meets there. What is the least number of guards that watches all five walkways?
- 2
- 3
- 4
- 5

### Method 1: Shortcut, each guard covers at most two walkways
1. Every junction on the loop touches exactly two walkways, so one guard watches at most 2 of the 5.
2. Two guards watch at most 4 walkways, which is not enough, so at least 3 are needed.
3. Three are enough: label the junctions 1 to 5 around the loop and put guards at 1, 3 and 4. They watch walkways 1-2, 5-1 (from junction 1), 2-3, 3-4 (from 3) and 4-5 (from 4). **Answer (b).**
4. In graph language this is a minimum vertex cover of a 5-cycle, which has size $\lceil 5/2 \rceil = 3$.

### Check it by computer
```python
from itertools import combinations
edges = [(0, 1), (1, 2), (2, 3), (3, 4), (4, 0)]
best = min(k for k in range(6) for s in combinations(range(5), k)
           if all(a in s or b in s for a, b in edges))
print(best)  # 3
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Vertex cover](https://en.wikipedia.org/wiki/Vertex_cover)

## Q4 | mcq | General aptitude · calendar | d | m=1 neg=0.33 part=GA
In some year, 2 June falls on a Thursday. On which day of the week does 3 July of that year fall?
- Thursday
- Friday
- Saturday
- Sunday

### Method 1: Shortcut, count the odd days
1. June has 30 days, so from 2 June to 2 July is 30 days, and 3 July is 31 days after 2 June.
2. $31 = 4 \times 7 + 3$, so the weekday moves 3 places on: Thursday, then Friday, Saturday, Sunday. **Answer (d).**
3. Saturday comes from forgetting the extra day from 2 July to 3 July; leap years do not matter because February is not in the range.

### Check it by computer
```python
import datetime
print(datetime.date(2022, 6, 2).strftime("%A"), datetime.date(2022, 7, 3).strftime("%A"))  # Thursday Sunday
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)
- [Determination of the day of the week](https://en.wikipedia.org/wiki/Determination_of_the_day_of_the_week)

## Q5 | mcq | General aptitude · counting swaps | c | m=1 neg=0.33 part=GA hint="The coin rows are described in words; open the official paper to see them."
Six coins lie in a row: three heads followed by three tails (H H H T T T). One step swaps two neighbouring coins without turning them over. What is the least number of steps needed to reach the row T T T H H H?
- 3
- 6
- 9
- 12

### Method 1: Shortcut, count the pairs that must cross
1. In the final row every tail is to the left of every head, so each of the 3 heads must pass each of the 3 tails: $3 \times 3 = 9$ head-tail pairs must change order.
2. One swap of neighbours changes the order of exactly one pair, so at least 9 steps are needed.
3. Nine are enough: slide each tail leftwards past the three heads, 3 swaps per tail. **Answer (c).**
4. Counting 3 (one move per coin) or 6 ignores that each crossing of a head and a tail costs its own swap.

### Check it by computer
```python
start = "HHHTTT"
inversions = sum(1 for i in range(6) for j in range(i + 1, 6) if start[i] == "H" and start[j] == "T")
print(inversions)  # 9, the number of adjacent swaps bubble sort needs
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Inversion (discrete mathematics)](https://en.wikipedia.org/wiki/Inversion_(discrete_mathematics))

## Q6 | mcq | General aptitude · analogy | a | m=2 neg=0.66 part=GA
Exacerbate : Mitigate :: ? Pick the pair with the same relation.
- Aggravate : Alleviate
- Alleviate : Precipitate
- Aggravate : Precipitate
- Emancipate : Exonerate

### Method 1: Shortcut, name the relation first
1. To exacerbate is to make something worse; to mitigate is to make it less severe. The pair are opposites, in the order "worsen : ease".
2. Aggravate (make worse) and alleviate (ease) are opposites in the same order. **Answer (a).**
3. Alleviate : precipitate reverses the order and precipitate means "bring on suddenly", not "worsen"; aggravate : precipitate are not opposites; emancipate (set free) and exonerate (clear of blame) are both releases, so they are not opposites at all.

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)
- [Cambridge Dictionary: exacerbate](https://dictionary.cambridge.org/dictionary/english/exacerbate)

## Q7 | mcq | General aptitude · cube nets | b | m=2 neg=0.66 part=GA hint="The net and the two cubes are described in words; the official paper's figure is clearer."
A cross-shaped paper net folds into a cube. Call its centre square C; above C is T, below C is B1 and below B1 is B2 (so the column reads T, C, B1, B2 from top to bottom); left of C is L and right of C is R. The markings are: C has a thin vertical stripe down its middle; T has a shaded triangle in its bottom-right corner; L is mostly shaded, with a white square in its top-right corner; R is mostly white, with a shaded square in its top-right corner; B1 has a thin horizontal stripe across its middle; B2 has its lower half shaded. Cube (i) shows a front face that is shaded with a white square in its bottom-left corner, a top face with a stripe and a right face with a shaded triangle. Cube (ii) shows a white front face with a shaded triangle in its bottom-right corner, a top face whose front half is shaded, and a right face shaded near its top. Which cubes can be folded from the net?
- Only (i)
- Only (ii)
- Both (i) and (ii)
- Neither (i) nor (ii)

### Method 1: Shortcut, opposite faces and the shared corner
1. Opposite faces never show together: in the column T, C, B1, B2 the faces two apart are opposite (T with B1, C with B2), and L is opposite R.
2. Cube (i): its front is L (the shaded face with a white corner square) and its right face has T's triangle. T is visible, so B1 is hidden and the striped top must be C. So L, C and T meet at the cube's top-front-right corner.
3. In the net, L's white square sits at its top-right corner, which is exactly the point where L, C and T meet when folded. So on the cube the white square must touch the corner shared with the top and right faces. In (i) it sits at the far bottom-left corner instead, so (i) is impossible.
4. Cube (ii): front T with its triangle at the bottom-right, top B2 (B2 folds onto T's upper edge) with its shaded half along the shared edge, right face R. T's triangle touches T's lower edge (towards C) and right edge (towards R); R's shaded square touches the corner where R, T and B2 meet. All these match the picture. **Answer (b).**

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)
- [GATE 2026 MA official paper (see the figure)](https://gate2026.iitg.ac.in/doc/download/2026/QPs/MA.pdf)

## Q8 | mcq | General aptitude · Venn diagrams | b | m=2 neg=0.66 part=GA
Among some patients, everyone with high cholesterol also has high blood pressure (BP); some patients with high BP have diabetes; nobody has both high cholesterol and diabetes. Also: 75 patients have at least one of the three conditions, 10 have high cholesterol, 45 have high BP, and 20 have high BP and nothing else. How many patients have both diabetes and high BP?
- 0
- 15
- 20
- 10

### Method 1: Shortcut, split the BP circle
1. Cholesterol lies inside BP and stays clear of diabetes, so the 45 BP patients split into three groups: cholesterol (10), BP only (20) and BP with diabetes ($x$).
2. $10 + 20 + x = 45$ gives $x = 15$. **Answer (b).**
3. Check with the total: the patients outside BP are those with diabetes only, $75 - 45 = 30$; then diabetes has $30 + 15 = 45$ patients, a consistent picture. Choosing 20 confuses "BP only" with "BP and diabetes".

### Sources
- [Lesson: Venn diagrams](/lessons/venn-diagrams)
- [Inclusion and exclusion](https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle)

## Q9 | mcq | General aptitude · ordering puzzle | c | m=2 neg=0.66 part=GA
P, Q, R and S all have different ages. P says "I am younger than S." Q says "I am neither the youngest nor the oldest." R says "P is older than me." Who is the youngest?
- P
- Q
- R
- S

### Method 1: Shortcut, chain the two comparisons
1. From P and R: R is younger than P, and P is younger than S. So R < P < S in age.
2. Q is neither youngest nor oldest, so Q is somewhere in the middle and is not the youngest.
3. P and S each have someone younger than them (R), so neither is the youngest either. That leaves R. **Answer (c).**
4. A possible full order, youngest first, is R, P, Q, S (or R, Q, P, S); in both R is youngest. Picking P forgets R's statement.

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q10 | mcq | General aptitude · touching circles | a | m=2 neg=0.66 part=GA hint="The figure is described in words; open the official paper to see it."
Circles $C_1, C_2, C_3$ with centres $O_1, O_2, O_3$ and radii $r_1 = 2$ cm, $r_2 = 1$ cm and $r_3$ each touch the other two from outside. The angle $\angle O_1 O_3 O_2$ is $90^\circ$. Find $r_3$ in cm.
- $\frac12\left(-3 + \sqrt{17}\right)$
- $\frac12\left(3 + \sqrt{17}\right)$
- $\frac12\left(-2 + \sqrt{17}\right)$
- $\frac12\left(-3 + 2\sqrt{17}\right)$

### Method 1: Shortcut, Pythagoras on the triangle of centres
1. Circles touching from outside have centres a sum of radii apart: $O_1O_2 = 3$, $O_1O_3 = 2 + r_3$, $O_2O_3 = 1 + r_3$.
2. The right angle is at $O_3$, so $(2 + r_3)^2 + (1 + r_3)^2 = 3^2$.
3. Expanding: $2r_3^2 + 6r_3 + 5 = 9$, so $r_3^2 + 3r_3 - 2 = 0$.
4. The positive root is $r_3 = \frac{-3 + \sqrt{17}}{2} \approx 0.56$. **Answer (a).**
5. Option (b) is about 3.56, too big: then $O_1O_3$ alone would exceed $O_1O_2 = 3$, the hypotenuse. Options (c) and (d) do not satisfy the quadratic.

### Check it by computer
```python
import math
r = (-3 + math.sqrt(17)) / 2
print(round(r, 4), round((2 + r)**2 + (1 + r)**2, 6))  # 0.5616 9.0
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Tangent circles](https://en.wikipedia.org/wiki/Tangent_circles)

## Q11 | mcq | Linear algebra · quotient spaces | a | m=1 neg=0.33 part=MA
$M_3(\mathbb R)$ is the real vector space of all $3 \times 3$ real matrices and $T_3(\mathbb R)$ the subspace of upper triangular ones. The quotient space $M_3(\mathbb R)/T_3(\mathbb R)$ is isomorphic to the space of all $3 \times 3$ real matrices that are:
- skew-symmetric
- symmetric
- lower triangular
- of trace zero

### Method 1: Shortcut, finite-dimensional spaces are matched by dimension
1. $\dim M_3 = 9$ and $\dim T_3 = 6$ (the diagonal and the three entries above it), so $\dim M_3/T_3 = 9 - 6 = 3$.
2. Two real vector spaces of the same finite dimension are isomorphic, so we need a space of dimension 3.
3. Skew-symmetric $3 \times 3$ matrices are fixed by the three entries above the diagonal: dimension 3. **Answer (a).**
4. Symmetric and lower triangular matrices both have dimension 6, and trace-zero matrices dimension 8.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Quotient space (linear algebra)](https://en.wikipedia.org/wiki/Quotient_space_(linear_algebra))

## Q12 | mcq | Calculus · change of order of integration | b | m=1 neg=0.33 part=MA
$I = \displaystyle\int_0^1 \int_0^{\sqrt y} dx\,dy + \int_1^2 \int_{\sqrt{y - 1}}^{1} dx\,dy$. After changing the order of integration, $I$ equals:
- $\displaystyle\int_0^{1/2}\int_{-x}^{x} dy\,dx + \int_{1/2}^{1}\int_{-x^2}^{-x^2 + 1} dy\,dx$
- $\displaystyle\int_0^1 \int_{x^2}^{x^2 + 1} dy\,dx$
- $\displaystyle\int_0^{1/2}\int_{x^2}^{x^2 + 1} dy\,dx + \int_{1/2}^{1}\int_{\sqrt x}^{\sqrt{x + 1}} dy\,dx$
- $\displaystyle\int_0^1 \int_{x^2}^{x^2 - 1} dy\,dx$

### Method 1: Shortcut, sketch the region
1. First piece: $0 \le y \le 1$, $0 \le x \le \sqrt y$, that is $y \ge x^2$, with $x$ between 0 and 1.
2. Second piece: $1 \le y \le 2$, $\sqrt{y - 1} \le x \le 1$, that is $y \le x^2 + 1$.
3. Together, for each $x \in [0, 1]$ the region runs from the parabola $y = x^2$ up to the shifted parabola $y = x^2 + 1$ (the line $y = 1$ just joins the two pieces).
4. So $I = \int_0^1 \int_{x^2}^{x^2 + 1} dy\,dx$. **Answer (b).**
5. Option (d) has the limits upside down ($x^2 - 1 < x^2$) and gives $-1$; options (a) and (c) describe other regions.

### Check it by computer
```python
from sympy import symbols, integrate, sqrt
x, y = symbols("x y", nonnegative=True)
orig = integrate(integrate(1, (x, 0, sqrt(y))), (y, 0, 1)) + integrate(integrate(1, (x, sqrt(y - 1), 1)), (y, 1, 2))
new = integrate(integrate(1, (y, x**2, x**2 + 1)), (x, 0, 1))
print(orig, new)  # 1 1
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [MIT OCW 18.02: Changing the order of integration](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/)

## Q13 | mcq | Real analysis · Lebesgue integral | a | m=1 neg=0.33 part=MA
$C$ is the Cantor set. On $[0, 1]$ let $f(x) = x^{2026}$ for $x \in C$, $f(x) = \cos(\pi x)$ for $x \in [0, \frac12] \setminus C$ and $f(x) = \sin(\pi x)$ for $x \in [\frac12, 1] \setminus C$. The Lebesgue integral of $f$ over $[0, 1]$ is:
- $\frac{2}{\pi}$
- $\frac{1}{\pi}$
- $\frac{3}{\pi}$
- $0$

### Method 1: Shortcut, the Cantor set has measure zero
1. The Cantor set has Lebesgue measure 0, so changing $f$ on $C$ does not change the integral. We can ignore the $x^{2026}$ piece.
2. $\int_0^{1/2} \cos(\pi x)\,dx = \frac{1}{\pi}\sin\frac{\pi}{2} = \frac1\pi$.
3. $\int_{1/2}^{1} \sin(\pi x)\,dx = \frac{1}{\pi}\left(\cos\frac\pi2 - \cos\pi\right) = \frac1\pi$.
4. Total $\frac{2}{\pi}$. **Answer (a).**
5. $\frac1\pi$ counts only one piece; 0 would treat the Cantor set as carrying everything.

### Check it by computer
```python
from sympy import integrate, cos, sin, pi, symbols, Rational
x = symbols("x")
print(integrate(cos(pi*x), (x, 0, Rational(1, 2))) + integrate(sin(pi*x), (x, Rational(1, 2), 1)))  # 2/pi
```

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Cantor set](https://en.wikipedia.org/wiki/Cantor_set)

## Q14 | mcq | Group theory · Sylow theorems | b | m=1 neg=0.33 part=MA
$G$ is a group of order 595. Which statement is true?
- $G$ cannot have a proper normal subgroup.
- $G$ must have a proper normal subgroup.
- $G$ cannot have an element of order 17.
- The number of Sylow 5-subgroups is 17.

### Method 1: Shortcut, count Sylow 5-subgroups
1. $595 = 5 \times 7 \times 17$.
2. The number $n_5$ of Sylow 5-subgroups divides $7 \times 17 = 119$ and is $\equiv 1 \pmod 5$. The divisors are 1, 7, 17, 119, which leave remainders 1, 2, 2, 4 on division by 5. So $n_5 = 1$.
3. A unique Sylow subgroup is normal, so the subgroup of order 5 is a proper normal subgroup. **Answer (b).**
4. This also rules out (a) and (d) (there is one Sylow 5-subgroup, not 17). By Cauchy's theorem, 17 divides $|G|$, so $G$ does have an element of order 17, which rules out (c).

### Check it by computer
```python
def counts(p, order):
    m = order // p
    return [d for d in range(1, m + 1) if m % d == 0 and d % p == 1]
print(counts(5, 595), counts(7, 595), counts(17, 595))  # [1] [1, 85] [1, 35]
```

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Sylow theorems](https://en.wikipedia.org/wiki/Sylow_theorems)

## Q15 | mcq | Partial differential equations · Fourier transform | a | m=1 neg=0.33 part=MA
$u(x, t)$ solves the heat equation $u_t = k\,u_{xx}$ on $-\infty < x < \infty$, $t > 0$, with $u(x, 0) = e^{-a|x|}$, $a > 0$. With the Fourier transform $\hat u(w, t) = \int_{-\infty}^{\infty} u(x, t)\,e^{iwx}\,dx$, the transform $\hat u(w, t)$ equals:
- $\dfrac{2a}{a^2 + w^2}\,e^{-k w^2 t}$
- $\dfrac{a}{a^2 + w^2}\,e^{-k w^2 t}$
- $\dfrac{2a}{a^2 + w^2}\,e^{-k a^2 t}$
- $\dfrac{1}{\sqrt{4\pi k t}}\,e^{-w^2/(4kt)}$

### Method 1: Shortcut, transform the initial data, then decay each frequency
1. Transforming in $x$ turns $u_{xx}$ into $-w^2 \hat u$, so $\hat u_t = -k w^2 \hat u$ and $\hat u(w, t) = \hat u(w, 0)\,e^{-k w^2 t}$.
2. $\hat u(w, 0) = \int_{-\infty}^{\infty} e^{-a|x|} e^{iwx}\,dx = \frac{1}{a - iw} + \frac{1}{a + iw} = \frac{2a}{a^2 + w^2}$.
3. So $\hat u(w, t) = \frac{2a}{a^2 + w^2}\,e^{-k w^2 t}$. **Answer (a).**
4. Option (b) loses the factor 2 (it integrates over only half the line); (c) decays with $a$ instead of the frequency $w$; (d) is the heat kernel in $x$, not the transform of this solution.

### Check it by computer
```python
from sympy import symbols, integrate, exp, I, oo, simplify
x, w = symbols("x w", real=True); a = symbols("a", positive=True)
F = integrate(exp(-a*x + I*w*x), (x, 0, oo), conds="none") + integrate(exp(a*x + I*w*x), (x, -oo, 0), conds="none")
print(simplify(F))  # 2*a/(a**2 + w**2)
```

### Sources
- [Lesson: Fourier series and transforms](/lessons/fourier-series-and-transforms)
- [Heat equation](https://en.wikipedia.org/wiki/Heat_equation)

## Q16 | mcq | Calculus · inverse function theorem | c | m=1 neg=0.33 part=MA
$f : \mathbb R^2 \to \mathbb R^2$, $f(x, y) = (e^x \cos y,\ e^x \sin y)$. Which statement is true?
- $f$ is one-to-one.
- The Jacobian of $f$ is negative.
- $f$ is locally invertible.
- $f$ is invertible on $\mathbb R^2$.

### Method 1: Shortcut, compute the Jacobian
1. $\det \begin{pmatrix} e^x\cos y & -e^x \sin y \\ e^x \sin y & e^x \cos y \end{pmatrix} = e^{2x}(\cos^2 y + \sin^2 y) = e^{2x} > 0$ everywhere.
2. A nonzero Jacobian at every point gives, by the inverse function theorem, a local inverse near every point. **Answer (c).**
3. $f(x, y + 2\pi) = f(x, y)$, so $f$ is not one-to-one and has no global inverse; this is $z \mapsto e^z$ in real coordinates. The Jacobian is positive, not negative.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Inverse function theorem](https://en.wikipedia.org/wiki/Inverse_function_theorem)

## Q17 | mcq | Complex analysis · Cauchy-Riemann equations | b | m=1 neg=0.33 part=MA
$f : \mathbb C \to \mathbb C$, $f(z) = |z|^2 - 5\bar z + 2$. At which point is $f$ complex differentiable?
- $z = 5i$
- $z = 5$
- $z = -5i$
- $z = -5$

### Method 1: Shortcut, the $\bar z$-derivative must vanish
1. Write $f = z\bar z - 5\bar z + 2$. A smooth $f$ is complex differentiable exactly where $\partial f/\partial \bar z = 0$.
2. $\partial f/\partial \bar z = z - 5$, which is 0 only at $z = 5$. **Answer (b).**

### Method 2: Cauchy-Riemann directly
1. With $z = x + iy$: $u = x^2 + y^2 - 5x + 2$, $v = 5y$.
2. $u_x = v_y$: $2x - 5 = 5$, so $x = 5$. $u_y = -v_x$: $2y = 0$, so $y = 0$.
3. Both hold only at $(5, 0)$, and the partials are continuous there, so $f$ is differentiable at $z = 5$ and nowhere else (in particular not at $\pm 5i$ or $-5$).

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Cauchy-Riemann equations](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Riemann_equations)

## Q18 | mcq | Complex analysis · Schwarz lemma | b | m=1 neg=0.33 part=MA
$D$ is the open unit disc and $f : D \to D$ is analytic with $f(0) = 0$. Which is a possible value of $f'(0)$?
- $\frac52 i$
- $\frac{i}{10}$
- $\frac32$
- $-\frac52 i$

### Method 1: Shortcut, Schwarz's lemma
1. Schwarz's lemma: if $f$ maps $D$ into $D$ and $f(0) = 0$, then $|f'(0)| \le 1$.
2. Only $\frac{i}{10}$ has modulus at most 1, and it is reached by $f(z) = \frac{i}{10} z$. **Answer (b).**
3. The other options have moduli $\frac52$, $\frac32$, $\frac52$, all above 1.

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Schwarz lemma](https://en.wikipedia.org/wiki/Schwarz_lemma)

## Q19 | mcq | Functional analysis · Banach spaces | d | m=1 neg=0.33 part=MA
$X$ is the space of continuously differentiable real functions on $[0, 1]$, with $p_1(x) = \sup |x(t)|$, $p_2(x) = \sup |x'(t)|$ and $p_3 = p_1 + p_2$ (sups over $t \in [0, 1]$). Which is true?
- $(X, p_1)$ is a Banach space.
- $(X, p_2)$ is a Banach space.
- $(X, p_3)$ is not a Banach space.
- $(X, p_3)$ is a Banach space.

### Method 1: Shortcut, $p_3$ is the usual $C^1$ norm
1. If $x_n$ is Cauchy for $p_3$, then $x_n$ and $x_n'$ are both uniformly Cauchy, so $x_n \to x$ and $x_n' \to g$ uniformly with $x, g$ continuous.
2. Uniform convergence of derivatives lets us pass to the limit in $x_n(t) = x_n(0) + \int_0^t x_n'$, giving $x' = g$. So $x \in X$ and $p_3(x_n - x) \to 0$: complete. **Answer (d).**
3. Under $p_1$ the space is not complete: smooth functions can converge uniformly to $|t - \frac12|$, which has no derivative at $\frac12$. And $p_2$ is not even a norm, since every constant function has $p_2 = 0$.

### Sources
- [Lesson: Uniform convergence](/lessons/uniform-convergence)
- [Banach space](https://en.wikipedia.org/wiki/Banach_space)

## Q20 | mcq | Metric spaces · building new metrics | b | m=1 neg=0.33 part=MA
$X$ has at least two points and $d_1, d_2, d_3$ are metrics on $X$. Which formula is NOT a metric on $X$?
- $d(x, y) = \min(d_1(x, y), 3)$
- $d(x, y) = \max(d_2(x, y), 3)$
- $d(x, y) = \dfrac{10\,d_3(x, y)}{1 + d_3(x, y)}$
- $d(x, y) = \frac13\left(d_1 + d_2 + d_3\right)(x, y)$

### Method 1: Shortcut, test $d(x, x)$
1. A metric must give $d(x, x) = 0$. But $\max(d_2(x, x), 3) = \max(0, 3) = 3 \ne 0$. **Answer (b).**
2. The others are metrics: capping a metric at a constant keeps the triangle inequality; $t \mapsto \frac{10t}{1 + t}$ is increasing, concave and 0 at 0, so it turns a metric into a metric; and an average of metrics is a metric.

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Metric space](https://en.wikipedia.org/wiki/Metric_space)

## Q21 | msq | Linear algebra · positive definite matrices | b;c | m=1 neg=0 part=MA
$P$ is a $3 \times 3$ real symmetric positive definite matrix. Which statements are true?
- $Q^{T} P Q$ is positive definite for every nonzero $Q \in \mathbb R^{3 \times 3}$.
- $Q^{T} P Q$ is positive semidefinite for every $Q \in \mathbb R^{3 \times 3}$.
- $Q^{T} P Q$ is positive definite whenever $Q$ is nonsingular.
- $Q^{T} P Q$ fails to be positive semidefinite for some $Q$.

### Method 1: Shortcut, look at $x^T Q^T P Q x = (Qx)^T P (Qx)$
1. For any $x$, $x^T (Q^T P Q) x = y^T P y$ with $y = Qx$, and $y^T P y \ge 0$ always. So $Q^T P Q$ is always positive semidefinite: (b) is true and (d) is false.
2. If $Q$ is nonsingular, $x \ne 0$ gives $y = Qx \ne 0$, so $y^T P y > 0$: positive definite. (c) is true.
3. A nonzero but singular $Q$ (for example $Q = \mathrm{diag}(1, 0, 0)$) has some $x \ne 0$ with $Qx = 0$, so $Q^T P Q$ is not positive definite: (a) is false. **Answer (b), (c).**

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Definite matrix](https://en.wikipedia.org/wiki/Definite_matrix)

## Q22 | msq | Calculus · directional derivatives | a;b | m=1 neg=0 part=MA
$f : \mathbb R^2 \to \mathbb R$ is $f(x, y) = \dfrac{x\sqrt{x^2 + y^2}}{|x|}$ for $x \ne 0$ and $f(x, y) = 0$ for $x = 0$. Which statements are true?
- $f$ is continuous at $(0, 0)$.
- For every $u \in \mathbb R^2$, the directional derivative of $f$ at $(0, 0)$ in direction $u$ exists.
- $\frac{\partial f}{\partial x}(0, 0) = 1 = \frac{\partial f}{\partial y}(0, 0)$.
- $f$ is differentiable at $(0, 0)$.

### Method 1: Shortcut, $f$ is the distance from the origin with a sign
1. For $x \ne 0$, $\frac{x}{|x|}$ is the sign of $x$, so $f = \pm\sqrt{x^2 + y^2}$, and $f = 0$ on the $y$-axis. Hence $|f(x, y)| \le \sqrt{x^2 + y^2} \to 0$: continuous at the origin. (a) is true.
2. For $u = (u_1, u_2)$ and $t \ne 0$: if $u_1 \ne 0$, $\frac{f(tu)}{t} = \frac{\mathrm{sign}(t u_1)\,|t|\,\lVert u \rVert}{t} = \mathrm{sign}(u_1)\lVert u \rVert$, a constant; if $u_1 = 0$, $f(tu) = 0$. Either way the limit exists. (b) is true.
3. Along the $x$-axis, $f(t, 0) = t$, so $f_x(0, 0) = 1$; on the $y$-axis $f = 0$, so $f_y(0, 0) = 0$. (c) is false.
4. If $f$ were differentiable, the directional derivative would be linear in $u$: $u_1 f_x + u_2 f_y = u_1$. But in direction $(1, 1)$ it is $\sqrt 2 \ne 1$. (d) is false. **Answer (a), (b).**

### Check it by computer
```python
import math
def f(x, y):
    return 0.0 if x == 0 else x * math.hypot(x, y) / abs(x)
t = 1e-8
print(round(f(t, t) / t, 6), round(f(0, t) / t, 6), round(f(t, 0) / t, 6))  # 1.414214 0.0 1.0
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Directional derivative](https://en.wikipedia.org/wiki/Directional_derivative)

## Q23 | msq | Ring theory · irreducible polynomials | a;b;c | m=1 neg=0 part=MA
In $\mathbb Z_{11}[x]$ consider $p(x) = x^2 + x + 4$. Which statements are true?
- $p(x)$ is irreducible over $\mathbb Z_{11}$.
- $\mathbb Z_{11}[x]/\langle p(x)\rangle$ is a field.
- The ideal $\langle p(x)\rangle$ is maximal.
- The ideal $\langle p(x)\rangle$ is not prime.

### Method 1: Shortcut, a quadratic with no root is irreducible
1. A degree-2 polynomial over a field is reducible only if it has a root. Its discriminant is $1 - 16 = -15 \equiv 7 \pmod{11}$.
2. The nonzero squares mod 11 are 1, 4, 9, 5, 3; 7 is not among them, so $p$ has no root in $\mathbb Z_{11}$ and is irreducible. (a) is true.
3. In $F[x]$ over a field, an irreducible polynomial generates a maximal ideal, and the quotient by a maximal ideal is a field (here with $11^2 = 121$ elements). (b) and (c) are true.
4. Maximal ideals are prime, so (d) is false. **Answer (a), (b), (c).**

### Check it by computer
```python
print([x for x in range(11) if (x*x + x + 4) % 11 == 0])  # [] : no roots mod 11
```

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Irreducible polynomial](https://en.wikipedia.org/wiki/Irreducible_polynomial)

## Q24 | msq | Topology · cofinite topology | b;c;d | m=1 neg=0 part=MA
Give $\mathbb R$ the cofinite topology $\tau = \{A \subseteq \mathbb R : A^c \text{ is finite}\} \cup \{\emptyset\}$. Which statements are true?
- $(\mathbb R, \tau)$ is Hausdorff.
- Every finite subset of $(\mathbb R, \tau)$ is closed.
- $(\mathbb R, \tau)$ is compact.
- $(\mathbb R, \tau)$ is connected.

### Method 1: Shortcut, any two nonempty open sets meet
1. Two nonempty open sets miss only finitely many points each, and $\mathbb R$ is infinite, so they always intersect. Hence no two points can be separated: not Hausdorff, (a) false. The same fact means $\mathbb R$ is not a union of two disjoint nonempty open sets: connected, (d) true.
2. A finite set has an open complement by definition, so it is closed: (b) true.
3. Take any open cover. One nonempty member $U$ misses only finitely many points; cover each of those with one more member. Finitely many sets suffice: compact, (c) true. **Answer (b), (c), (d).**

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Cofinite topology](https://en.wikipedia.org/wiki/Cofinite_topology)

## Q25 | msq | Partial differential equations · exponential solutions | a;d | m=1 neg=0 part=MA
$a$ and $b$ are distinct positive reals. For which real $\xi, \eta$ is $f(x, y) = e^{2\xi x + \eta y}$ a solution of $a f_{xx} + b f_{yy} = 8 f$?
- $\xi = \frac{1}{\sqrt a}$, $\eta = \frac{2}{\sqrt b}$
- $\xi = 0$, $\eta = 0$
- $\xi = \frac{1}{\sqrt{2a}}$, $\eta = \frac{1}{\sqrt{2b}}$
- $\xi = 0$, $\eta = 2\sqrt{\frac{2}{b}}$

### Method 1: Shortcut, substitute and get one condition
1. $f_{xx} = 4\xi^2 f$ and $f_{yy} = \eta^2 f$, so the equation becomes $4a\xi^2 + b\eta^2 = 8$.
2. (a): $4a \cdot \frac1a + b \cdot \frac4b = 4 + 4 = 8$. True.
3. (b): $0 \ne 8$. False. (c): $4a \cdot \frac{1}{2a} + b \cdot \frac{1}{2b} = 2 + \frac12 \ne 8$. False.
4. (d): $0 + b \cdot \frac{8}{b} = 8$. True. **Answer (a), (d).**

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Separation of variables](https://en.wikipedia.org/wiki/Separation_of_variables)

## Q26 | msq | Operations research · assignment problem | b;c | m=1 neg=0 part=MA
Agents P, Q, R are to be assigned one each to tasks X, Y, Z. The costs (rows P, Q, R; columns X, Y, Z) are P: 4, 2, 8; Q: 2, 3, 7; R: 3, 1, 6. Which statements hold for an optimal assignment?
- The cost is 9.
- P is assigned to Y.
- Q is assigned to X.
- R is assigned to Y.

### Method 1: Shortcut, try the six assignments
1. With three agents there are only $3! = 6$ assignments. Listing the tasks of P, Q, R: (X, Y, Z) 13; (X, Z, Y) 12; (Y, X, Z) 10; (Y, Z, X) 12; (Z, X, Y) 11; (Z, Y, X) 14.
2. The unique minimum is 10 with P to Y, Q to X, R to Z. **Answer (b), (c).**
3. Cost 9 is not reachable; R to Y forces P and Q onto X and Z, costing at least 11.

### Method 2: Hungarian method
1. Row reduction: subtract 2, 2, 1 to get P: 2, 0, 6; Q: 0, 1, 5; R: 2, 0, 5. Column reduction (column Z minimum 5): Z becomes 1, 0, 0.
2. Zeros at P-Y, Q-X, R-Y, Q-Z, R-Z. An independent set of three zeros is P-Y, Q-X, R-Z, with original cost $2 + 2 + 6 = 10$.

### Check it by computer
```python
from itertools import permutations
C = [[4, 2, 8], [2, 3, 7], [3, 1, 6]]
print(min((sum(C[i][p[i]] for i in range(3)), p) for p in permutations(range(3))))  # (10, (1, 0, 2))
```

### Sources
- [Assignment problem](https://en.wikipedia.org/wiki/Assignment_problem)
- [Hungarian algorithm](https://en.wikipedia.org/wiki/Hungarian_algorithm)

## Q27 | msq | Ordinary differential equations · singular points | b;d | m=1 neg=0 part=MA
For $2x(x - 2)^2 y'' + 3x y' + (x - 2) y = 0$, which statements about $x = 2$ are true?
- $x = 2$ is not a singular point.
- $x = 2$ is a singular point.
- $x = 2$ is a regular singular point.
- $x = 2$ is not a regular singular point.

### Method 1: Shortcut, test $(x - 2)p$ and $(x - 2)^2 q$
1. In standard form $y'' + p y' + q y = 0$: $p = \frac{3x}{2x(x - 2)^2} = \frac{3}{2(x - 2)^2}$ and $q = \frac{1}{2x(x - 2)}$.
2. $p$ blows up at 2, so $x = 2$ is a singular point: (b) true, (a) false.
3. Regular needs $(x - 2)p = \frac{3}{2(x - 2)}$ to be analytic at 2. It is not, so the point is irregular: (d) true, (c) false. **Answer (b), (d).**
4. Note $(x - 2)^2 q = \frac{x - 2}{2x}$ is fine; one bad term is enough to make the point irregular.

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Regular singular point](https://en.wikipedia.org/wiki/Regular_singular_point)

## Q28 | num | Linear algebra · reflections | 5 | m=1 neg=0 part=MA
$T : \mathbb R^3 \to \mathbb R^3$ reflects every vector through a two-dimensional subspace (a plane through the origin), and $P$ is its matrix in the standard basis. Find $2\,\mathrm{trace}(P) - 3\det(P)$.

### Method 1: Shortcut, eigenvalues of a reflection
1. Vectors in the plane are fixed (eigenvalue 1, twice); the normal to the plane is reversed (eigenvalue $-1$).
2. $\mathrm{trace}\,P = 1 + 1 - 1 = 1$ and $\det P = 1 \cdot 1 \cdot (-1) = -1$, whatever the plane.
3. $2(1) - 3(-1) = 5$. **Answer 5.**

### Check it by computer
```python
import numpy as np
n = np.array([1.0, 2.0, 2.0]); n /= np.linalg.norm(n)
P = np.eye(3) - 2 * np.outer(n, n)  # reflection in the plane normal to n
print(round(2 * np.trace(P) - 3 * np.linalg.det(P), 6))  # 5.0
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Householder transformation](https://en.wikipedia.org/wiki/Householder_transformation)

## Q29 | num | Field theory · degree of an extension | 3 | m=1 neg=0 part=MA
Find the degree over $\mathbb Z_3$ of the field extension $\mathbb Z_3[x]/\langle x^3 - x + 1\rangle$.

### Method 1: Shortcut, degree of the irreducible polynomial
1. A cubic over a field is irreducible exactly when it has no root. Over $\mathbb Z_3$: $p(0) = 1$, $p(1) = 1$, $p(2) = 8 - 2 + 1 = 7 \equiv 1$. No roots, so it is irreducible and the quotient is a field.
2. $F[x]/\langle p \rangle$ has basis $1, x, x^2$ over $F$ when $\deg p = 3$, so the degree is 3. **Answer 3.**
3. The field has $3^3 = 27$ elements; 27 is its size, not its degree.

### Check it by computer
```python
print([(x**3 - x + 1) % 3 for x in range(3)])  # [1, 1, 1]
```

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Degree of a field extension](https://en.wikipedia.org/wiki/Degree_of_a_field_extension)

## Q30 | num | Numerical methods · modified Euler method | 1.00..1.10 | m=1 neg=0 part=MA hint="Give the value to two decimal places." note="The official key accepts any value from 1.00 to 1.10; the method gives 1.05."
$y' = x + y$ with $y(0) = 1$. Using the modified Euler method with step $h = 0.05$, find the second approximation to $y(h)$, to two decimal places.

### Method 1: Shortcut, predict once, correct twice
1. Predictor (Euler): $y^{(0)} = 1 + 0.05 \times (0 + 1) = 1.05$.
2. First correction (average the slopes at both ends): $y^{(1)} = 1 + \frac{0.05}{2}\left[(0 + 1) + (0.05 + 1.05)\right] = 1 + 0.025 \times 2.1 = 1.0525$.
3. Second correction, using $y^{(1)}$: $y^{(2)} = 1 + 0.025\left[1 + (0.05 + 1.0525)\right] = 1.0525625$.
4. To two decimals, $1.05$. **Answer 1.05** (the official key accepts 1.00 to 1.10).

### Method 2: Compare with the exact solution
1. The exact solution is $y = 2e^x - x - 1$, so $y(0.05) = 2e^{0.05} - 1.05 \approx 1.05254$. The method is accurate to about $10^{-5}$ here.

### Check it by computer
```python
import math
f = lambda x, y: x + y
h, y0 = 0.05, 1.0
y = y0 + h * f(0, y0)
for _ in range(2):
    y = y0 + h / 2 * (f(0, y0) + f(h, y))
print(round(y, 7), round(2 * math.exp(h) - h - 1, 7))  # 1.0525625 1.0525422
```

### Sources
- [Heun's method (modified Euler)](https://en.wikipedia.org/wiki/Heun%27s_method)
- [Lesson: Differential equations](/lessons/differential-equations)

## Q31 | num | Real analysis · limits of integrals | 2 | m=1 neg=0 part=MA
$\alpha = \displaystyle\lim_{n \to \infty} \int_0^1 \frac{n^2 + (\sin e^x)^n}{7n^2 + x^8}\,dx$. Find $14\alpha$.

### Method 1: Shortcut, the bounded part dies
1. $|(\sin e^x)^n| \le 1$, so the numerator is $n^2$ plus something between $-1$ and $1$, and the denominator is $7n^2$ plus something between 0 and 1.
2. Dividing top and bottom by $n^2$, the integrand tends to $\frac{1}{7}$ uniformly on $[0, 1]$, so the integrals tend to $\int_0^1 \frac17\,dx = \frac17$.
3. $14\alpha = 2$. **Answer 2.**

### Check it by computer
```python
import numpy as np
from scipy.integrate import quad
for n in (10, 100, 1000):
    val = quad(lambda x: (n**2 + np.sin(np.exp(x))**n) / (7 * n**2 + x**8), 0, 1)[0]
    print(n, round(14 * val, 5))  # tends to 2
```

### Sources
- [Lesson: Uniform convergence](/lessons/uniform-convergence)
- [Dominated convergence theorem](https://en.wikipedia.org/wiki/Dominated_convergence_theorem)

## Q32 | num | Functional analysis · operator norm | 8 | m=1 neg=0 part=MA
$X = \mathbb R^3$ with $\lVert (x, y, z)\rVert_1 = |x| + |y| + |z|$, and $T : X \to X$ is $T v = M v$ with $M = \begin{pmatrix} 1 & 1 & 3 \\ 2 & 2 & -2 \\ 1 & 3 & -3 \end{pmatrix}$. Find the operator norm $\lVert T \rVert$.

### Method 1: Shortcut, largest absolute column sum
1. For the $\ell_1$ norm, $\lVert M \rVert = \max_j \sum_i |m_{ij}|$: the largest absolute column sum.
2. Columns: $1 + 2 + 1 = 4$, $1 + 2 + 3 = 6$, $3 + 2 + 3 = 8$. **Answer 8.**
3. It is reached at $v = (0, 0, 1)$: $Mv = (3, -2, -3)$ has $\ell_1$ norm 8. The largest absolute row sum (7, from the last row) is the norm for $\ell_\infty$, so answering 7 mixes up the two norms.

### Check it by computer
```python
import numpy as np
M = np.array([[1, 1, 3], [2, 2, -2], [1, 3, -3]])
print(np.linalg.norm(M, 1))  # 8.0 (max column sum)
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Operator norm](https://en.wikipedia.org/wiki/Operator_norm)

## Q33 | num | Operations research · linear programming | 3000 | m=1 neg=0 part=MA
Maximise $z = 10x_1 + 20x_2$ subject to $x_1 \le 36$, $x_2 \ge 42$, $x_1 + x_2 \ge 48$, $5x_1 + x_2 \le 150$, $x_1, x_2 \ge 0$. Find the maximum of $z$.

### Method 1: Shortcut, push $x_2$ as high as the binding constraint allows
1. Only $5x_1 + x_2 \le 150$ limits $x_2$ from above, so on that line $x_2 = 150 - 5x_1$ and $z = 10x_1 + 20(150 - 5x_1) = 3000 - 90x_1$.
2. This is largest at $x_1 = 0$, giving $x_2 = 150$, which meets every constraint ($150 \ge 42$, $150 \ge 48$). $z = 3000$. **Answer 3000.**
3. The corner $(x_1, x_2) = (21.6, 42)$, where $x_2 = 42$ meets the line, gives only $216 + 840 = 1056$.

### Check it by computer
```python
from scipy.optimize import linprog
res = linprog([-10, -20], A_ub=[[1, 0], [0, -1], [-1, -1], [5, 1]], b_ub=[36, -42, -48, 150])
print(round(-res.fun, 6), res.x)  # 3000.0 [0. 150.]
```

### Sources
- [Linear programming](https://en.wikipedia.org/wiki/Linear_programming)
- [MIT OCW 15.053: Optimization methods](https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/)

## Q34 | num | Topology · counting topologies | 9 | m=1 neg=0 part=MA
How many topologies on $\{1, 2, 3\}$ have exactly four open sets?

### Method 1: Shortcut, two extra open sets beside $\emptyset$ and $X$
1. Besides $\emptyset$ and $X$ we need exactly two more open sets $A, B$, closed under union and intersection with each other.
2. Nested pair $A \subset B$: $A$ a singleton and $B$ a two-element set containing it: $3 \times 2 = 6$ topologies.
3. Disjoint pair with $A \cup B = X$: a singleton and its complement: 3 topologies.
4. Any other pair fails (two singletons need their union too; two different doubletons need their intersection). Total $6 + 3 = 9$. **Answer 9.**

### Check it by computer
```python
from itertools import combinations
X = frozenset({1, 2, 3})
mid = [frozenset(s) for k in (1, 2) for s in combinations(X, k)]
count = 0
for k in range(len(mid) + 1):
    for c in combinations(mid, k):
        T = set(c) | {frozenset(), X}
        if len(T) == 4 and all(a | b in T and a & b in T for a in T for b in T):
            count += 1
print(count)  # 9
```

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Finite topological space](https://en.wikipedia.org/wiki/Finite_topological_space)

## Q35 | num | Complex analysis · radius of convergence | 3 | m=1 neg=0 part=MA
The power series $\sum_{n \ge 0} a_n (z - 2)^n$ ($a_n \in \mathbb C$) converges at $z = 5$ and diverges at $z = -1$. Find its radius of convergence.

### Method 1: Shortcut, both points are at distance 3 from the centre
1. The centre is 2. Convergence at $z = 5$ (distance 3) gives $R \ge 3$.
2. Divergence at $z = -1$ (also distance 3) gives $R \le 3$, since the series converges at every point strictly inside the circle of convergence.
3. So $R = 3$. **Answer 3.**

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Radius of convergence](https://en.wikipedia.org/wiki/Radius_of_convergence)

## Q36 | mcq | Ordinary differential equations · linear systems | d | m=2 neg=0.66 part=MA
Solve $\dfrac{dy}{dx} = \begin{pmatrix} -3 & 4 \\ -2 & 3 \end{pmatrix} y$ with $y(0) = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$.
- $3\begin{pmatrix}1\\1\end{pmatrix}e^{x} + \begin{pmatrix}2\\1\end{pmatrix}e^{-x}$
- $-3\begin{pmatrix}1\\1\end{pmatrix}e^{x} + \begin{pmatrix}2\\1\end{pmatrix}e^{-x}$
- $3\begin{pmatrix}1\\1\end{pmatrix}e^{x} + 2\begin{pmatrix}2\\1\end{pmatrix}e^{-x}$
- $3\begin{pmatrix}1\\1\end{pmatrix}e^{x} - \begin{pmatrix}2\\1\end{pmatrix}e^{-x}$

### Method 1: Shortcut, check the initial value
1. All options already use the eigen-solutions $e^{x}(1, 1)$ and $e^{-x}(2, 1)$, so only the constants differ. Put $x = 0$.
2. (a) gives $(5, 4)$, (b) $(-1, -2)$, (c) $(7, 5)$, (d) $(3 - 2, 3 - 1) = (1, 2)$. **Answer (d).**

### Method 2: Eigenvalues and eigenvectors
1. Trace 0 and determinant $-9 + 8 = -1$, so $\lambda^2 - 1 = 0$ and $\lambda = \pm 1$.
2. $\lambda = 1$: $(-4, 4)$ row gives $v = (1, 1)$. $\lambda = -1$: $(-2, 4)$ row gives $v = (2, 1)$.
3. $c_1(1, 1) + c_2(2, 1) = (1, 2)$: $c_1 + 2c_2 = 1$, $c_1 + c_2 = 2$, so $c_2 = -1$, $c_1 = 3$.

### Check it by computer
```python
import numpy as np
from scipy.linalg import expm
A = np.array([[-3, 4], [-2, 3]]); x = 0.7
print(np.allclose(expm(A * x) @ [1, 2], 3 * np.array([1, 1]) * np.exp(x) - np.array([2, 1]) * np.exp(-x)))  # True
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)

## Q37 | mcq | Linear algebra · Gram-Schmidt | c | m=2 neg=0.66 part=MA
$P = \mathrm{diag}(1, 9, 16)$ and $\langle x, y\rangle_P = x^T P y$ on $\mathbb R^3$. $V$ is spanned by $(1, 0, 0)$ and $(1, 1, 1)$. Which set is an orthonormal basis of $V$ for $\langle \cdot, \cdot \rangle_P$?
- $\{(1, 0, 0),\ (0, 1, 1)\}$
- $\{(0, 1, 0),\ (0, 1, 1)\}$
- $\{(1, 0, 0),\ (0, \frac15, \frac15)\}$
- $\{(1, 0, 0),\ (0, \frac{1}{\sqrt2}, \frac{1}{\sqrt2})\}$

### Method 1: Shortcut, Gram-Schmidt with the weighted product
1. $e_1 = (1, 0, 0)$ has $\langle e_1, e_1 \rangle_P = 1$, so it is already a unit vector.
2. Remove the $e_1$ part of $(1, 1, 1)$: $\langle (1,1,1), e_1 \rangle_P = 1$, leaving $(0, 1, 1)$.
3. Its length: $\langle (0,1,1), (0,1,1) \rangle_P = 9 + 16 = 25$, so divide by 5: $(0, \frac15, \frac15)$. **Answer (c).**
4. Option (d) normalises with the ordinary dot product (length $\sqrt2$), which is the trap. Option (a) is orthogonal but $(0, 1, 1)$ has length 5. Option (b): $(0, 1, 0)$ is not even in $V$.

### Check it by computer
```python
import numpy as np
P = np.diag([1, 9, 16]); B = np.array([[1, 0, 0], [0, 0.2, 0.2]])
print(B @ P @ B.T)  # identity: orthonormal
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Gram-Schmidt process](https://en.wikipedia.org/wiki/Gram%E2%80%93Schmidt_process)

## Q38 | mcq | Complex analysis · Cauchy's theorem | c | m=2 neg=0.66 part=MA
$\Gamma$ is the circle $|z| = \frac79$, counter-clockwise. Evaluate $\displaystyle\oint_\Gamma \frac{(1 - z)(3\cos z + 5\sin z)}{1 - z^{101}}\,dz$.
- $2\pi i$
- $-2\pi i$
- $0$
- $4\pi i$

### Method 1: Shortcut, no singularity inside the circle
1. The denominator vanishes only at the 101st roots of unity, all on $|z| = 1$.
2. Inside $|z| \le \frac79$ the integrand is analytic, so by Cauchy's theorem the integral is 0. **Answer (c).**
3. Even $z = 1$, where the factor $1 - z$ cancels, lies outside the contour; the nonzero options would need a pole inside.

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Cauchy's integral theorem](https://en.wikipedia.org/wiki/Cauchy%27s_integral_theorem)

## Q39 | mcq | Complex analysis · series of analytic functions | a | m=2 neg=0.66 part=MA
On which domain does $f(z) = \sum_{n \ge 1} 5^{-n}\cos(nz)$ define an analytic function?
- $\{z : |\mathrm{Im}\,z| < \ln 5\}$
- $\{z : |\mathrm{Im}\,z| > \ln 5\}$
- $\{z : |\mathrm{Re}\,z| < \ln 5\}$
- $\{z : |\mathrm{Re}\,z| > \ln 5\}$

### Method 1: Shortcut, cosine grows with the imaginary part
1. For $z = x + iy$, $|\cos(nz)|$ lies between $\sinh(n|y|)$ and $\cosh(n|y|)$, so it grows like $\frac12 e^{n|y|}$.
2. The terms behave like $\frac12\left(\frac{e^{|y|}}{5}\right)^n$, a geometric series that converges exactly when $e^{|y|} < 5$, that is $|y| < \ln 5$.
3. On each narrower strip $|y| \le c < \ln 5$ the convergence is uniform (Weierstrass M-test), so the sum is analytic on the strip. **Answer (a).**
4. The real part plays no role (cosine is periodic in $x$), and for $|y| > \ln 5$ the terms do not even tend to 0.

### Sources
- [Lesson: Uniform convergence](/lessons/uniform-convergence)
- [Weierstrass M-test](https://en.wikipedia.org/wiki/Weierstrass_M-test)

## Q40 | mcq | Ordinary differential equations · Laplace transform | b | m=2 neg=0.66 part=MA
$\delta$ is the unit impulse. Solve $2y'' + y' + 2y = \delta(x - 5)$ with $y(0) = y'(0) = 0$. Which is true?
- $y(10) = \frac{10}{\sqrt{15}}e^{-5/4}\sin\frac{\sqrt{15}}{4}$
- $y(10) = \frac{2}{\sqrt{15}}e^{-5/4}\sin\frac{5\sqrt{15}}{4}$
- $y(10) = \frac{10}{\sqrt{15}}e^{5/4}\sin\frac{\sqrt{15}}{4}$
- $y(10) = \frac{2}{\sqrt{15}}e^{5/4}\sin\frac{5\sqrt{15}}{4}$

### Method 1: Shortcut, impulse response shifted by 5
1. Laplace transform: $(2s^2 + s + 2)Y = e^{-5s}$, so $Y = \frac{e^{-5s}}{2\left[(s + \frac14)^2 + \frac{15}{16}\right]}$.
2. $\frac{1}{2}\cdot\frac{1}{(s + \frac14)^2 + (\frac{\sqrt{15}}{4})^2}$ inverts to $\frac12 \cdot \frac{4}{\sqrt{15}} e^{-t/4}\sin\frac{\sqrt{15}\,t}{4} = \frac{2}{\sqrt{15}}e^{-t/4}\sin\frac{\sqrt{15}\,t}{4}$.
3. The factor $e^{-5s}$ shifts this to start at $x = 5$, so for $x \ge 5$ we use $t = x - 5$. At $x = 10$, $t = 5$: $y(10) = \frac{2}{\sqrt{15}}e^{-5/4}\sin\frac{5\sqrt{15}}{4}$. **Answer (b).**
4. A damped system decays, which rules out $e^{+5/4}$ in (c) and (d); (a) forgets to divide by the leading coefficient 2 and uses $t = 1$.

### Check it by computer
```python
import numpy as np
from scipy.integrate import solve_ivp
# after the impulse at x = 5: y(5) = 0, y'(5) = 1/2 (jump = 1 / leading coefficient)
sol = solve_ivp(lambda x, u: [u[1], (-u[1] - 2 * u[0]) / 2], [5, 10], [0, 0.5], rtol=1e-10, atol=1e-12)
print(round(sol.y[0, -1], 6), round(2 / np.sqrt(15) * np.exp(-1.25) * np.sin(5 * np.sqrt(15) / 4), 6))  # equal
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Laplace transform](https://en.wikipedia.org/wiki/Laplace_transform)

## Q41 | mcq | Ring theory · unique factorisation domains | c | m=2 neg=0.66 part=MA
Which of these, with the usual addition and multiplication, is a unique factorisation domain (UFD)?
- All $2 \times 2$ real matrices
- All real-valued functions (on $\mathbb R$)
- All polynomials with real coefficients
- All Riemann integrable functions on $[0, 1]$

### Method 1: Shortcut, a UFD must first be an integral domain
1. $\mathbb R$ is a field, and for any field $F$ the polynomial ring $F[x]$ is a Euclidean domain, hence a principal ideal domain, hence a UFD. **Answer (c).**
2. $2 \times 2$ matrices are not commutative and have zero divisors: $\begin{pmatrix}1&0\\0&0\end{pmatrix}\begin{pmatrix}0&0\\0&1\end{pmatrix} = 0$.
3. Real functions and Riemann integrable functions both have zero divisors: the indicator of $[0, \frac12]$ times the indicator of $(\frac12, 1]$ is the zero function, though neither factor is zero.

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Unique factorization domain](https://en.wikipedia.org/wiki/Unique_factorization_domain)

## Q42 | mcq | Functional analysis · bounded inverses | c | m=2 neg=0.66 part=MA
$\ell^\infty$ is the space of bounded real sequences with the sup norm, and $T(x_1, x_2, x_3, \dots) = (x_1, \frac{x_2}{2}, \frac{x_3}{3}, \dots)$. Which is true?
- $T$ is bounded but not one-to-one.
- $T$ is one-to-one but not bounded.
- $T$ is bounded, and its inverse (from the range of $T$) exists but is not bounded.
- $T$ is bounded, and its inverse (from the range of $T$) is bounded.

### Method 1: Shortcut, test the unit vectors
1. $|x_n / n| \le |x_n|$, so $\lVert Tx \rVert_\infty \le \lVert x \rVert_\infty$: $T$ is bounded with norm 1.
2. $Tx = 0$ forces every $x_n = 0$, so $T$ is one-to-one and the inverse $(y_n) \mapsto (n y_n)$ exists on the range.
3. For the unit vector $e_n$, $\lVert T e_n \rVert = \frac1n$ while $\lVert e_n \rVert = 1$, so the inverse multiplies some norms by $n$: it is unbounded. **Answer (c).**
4. (a) and (b) contradict steps 1 and 2, and (d) contradicts step 3. The deeper reason: the range of $T$ is not closed, so the bounded inverse theorem does not apply.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Bounded inverse theorem](https://en.wikipedia.org/wiki/Bounded_inverse_theorem)

## Q43 | mcq | Partial differential equations · wave equation | a | m=2 neg=0.66 part=MA
$u_{tt} = c^2 u_{xx}$ on the real line, $t > 0$, $c > 0$, with $u(x, 0) = 1$ for $|x| < 1$ and 0 otherwise, and $u_t(x, 0) = 0$. Using d'Alembert's formula, what is the maximum of $u(0, t)$ over $t > 0$?
- 1
- $\frac12$
- $\frac14$
- 0

### Method 1: Shortcut, two half-height pulses moving apart
1. With zero initial velocity, d'Alembert gives $u(x, t) = \frac12\left[f(x - ct) + f(x + ct)\right]$, where $f$ is the initial shape.
2. At $x = 0$: $u(0, t) = \frac12\left[f(-ct) + f(ct)\right]$. For $0 < t < \frac1c$ both terms are 1, so $u(0, t) = 1$.
3. For $t \ge \frac1c$ both pulses have passed and $u(0, t) = 0$. The maximum is 1. **Answer (a).**
4. The value $\frac12$ is the height of each travelling pulse, seen at points the pulses pass over one at a time, not at the centre.

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [d'Alembert's formula](https://en.wikipedia.org/wiki/D%27Alembert%27s_formula)

## Q44 | mcq | Partial differential equations · Laplace equation | b | m=2 neg=0.66 part=MA
$T_{xx} + T_{yy} = 0$ on the square $0 < x, y < 1$ with $T(x, 0) = x$, $T(0, y) = y$, $T(x, 1) = 1 + x$, $T(1, y) = 1 + y$. Find $T(\frac12, \frac13)$.
- $\frac76$
- $\frac56$
- $\frac16$
- $\frac12$

### Method 1: Shortcut, guess a harmonic function that fits the edges
1. $T = x + y$ is harmonic and matches all four edges: $x + 0$, $0 + y$, $x + 1$, $1 + y$.
2. The Dirichlet problem has only one solution, so $T = x + y$ and $T(\frac12, \frac13) = \frac56$. **Answer (b).**
3. $\frac76$ would come from adding 1 as if on the top or right edge; $\frac16$ from subtracting.

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Laplace's equation](https://en.wikipedia.org/wiki/Laplace%27s_equation)

## Q45 | mcq | Functional analysis · sums of sets | c | m=2 neg=0.66 part=MA
$E_1, E_2$ are subsets of a normed linear space $X$, with $E_1 + E_2 = \{x + y : x \in E_1, y \in E_2\}$ and $E_1 \times E_2$ their Cartesian product. Which statement is NOT true?
- If either $E_1$ or $E_2$ is open, then $E_1 + E_2$ is open.
- If $E_1$ and $E_2$ are convex, then $E_1 + E_2$ is convex.
- If $E_1$ and $E_2$ are closed, then $E_1 + E_2$ is closed.
- If $E_1$ and $E_2$ are connected, then $E_1 \times E_2$ is connected.

### Method 1: Shortcut, a counterexample in $\mathbb R$
1. Take $E_1 = \{2, 3, 4, \dots\}$ and $E_2 = \{-n + \frac1n : n \ge 2\}$. Both are closed (their points are at least $\frac12$ apart, so there are no limit points).
2. Pairing $n$ with $-n + \frac1n$ puts $\frac1n$ in $E_1 + E_2$ for every $n$, so 0 is a limit point. But $m - n + \frac1n$ is never 0 for whole numbers $m, n \ge 2$. So $E_1 + E_2$ is not closed and (c) fails. **Answer (c).**
3. The rest hold: if $E_1$ is open, $E_1 + E_2 = \bigcup_{y \in E_2}(E_1 + y)$ is a union of translates of an open set; a sum of convex sets is convex; a product of connected spaces is connected.

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Minkowski addition](https://en.wikipedia.org/wiki/Minkowski_addition)

## Q46 | mcq | Operations research · transportation problem | b | m=2 neg=0.66 part=MA
In a transportation problem $c_{ij}$ is the unit cost of cell $(i, j)$, with $c_{11} = 10$, $c_{12} = 12$, $c_{21} = 11$, $c_{22} = 13$. The simplex multipliers (dual values) for the current basis, which uses these four cells, are $\alpha_1 = x$, $\alpha_2 = x + 1$, $\beta_1 = y$, $\beta_2 = y + 2$, and $d_{ij}$ is the relative (reduced) cost of cell $(i, j)$. If $x = 4$, $c_{13} = 19$ and $\beta_3 = y + 5$, which is true?
- $y = 6$ and $d_{13} = 7$
- $y = 6$ and $d_{13} = 4$
- $y = 5$ and $d_{13} = 7$
- $y = 5$ and $d_{13} = 4$

### Method 1: Shortcut, $\alpha_i + \beta_j = c_{ij}$ on basic cells
1. Cell (1, 1): $\alpha_1 + \beta_1 = x + y = 10$, so with $x = 4$, $y = 6$. The other three cells agree: $4 + 8 = 12$, $5 + 6 = 11$, $5 + 8 = 13$.
2. The reduced cost of a non-basic cell is $d_{ij} = c_{ij} - (\alpha_i + \beta_j)$: $d_{13} = 19 - (4 + 11) = 4$. **Answer (b).**
3. The 7 in (a) and (c) comes from forgetting $\alpha_1$ or misreading $\beta_3$; $y = 5$ does not fit $c_{11} = 10$.

### Sources
- [Transportation theory (MODI method)](https://en.wikipedia.org/wiki/Transportation_theory_(mathematics))
- [MIT OCW 15.053: Optimization methods](https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/)

## Q47 | mcq | Topology · homeomorphisms | c | m=2 neg=0.66 part=MA
$f : X \to Y$ is a continuous bijection between topological spaces. Which condition makes $f$ a homeomorphism?
- $X$ and $Y$ are both compact.
- $X$ is Hausdorff and $Y$ is compact.
- $X$ is compact and $Y$ is Hausdorff.
- $X$ and $Y$ are both Hausdorff.

### Method 1: Shortcut, closed sets go to closed sets
1. If $X$ is compact, a closed set $F \subseteq X$ is compact, so $f(F)$ is compact. In a Hausdorff $Y$ compact sets are closed. So $f$ maps closed sets to closed sets, which makes $f^{-1}$ continuous. **Answer (c).**
2. (a) and (b) fail for the identity from a two-point set with the discrete topology to the same set with the trivial topology: both are compact (finite), the first is Hausdorff, but the inverse is not continuous.
3. (d) fails for $t \mapsto (\cos t, \sin t)$ from $[0, 2\pi)$ onto the circle: both Hausdorff, but the inverse jumps at $(1, 0)$.

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Homeomorphism](https://en.wikipedia.org/wiki/Homeomorphism)

## Q48 | msq | Linear algebra · simultaneous triangularisation | b;c | m=2 neg=0 part=MA
$P$ and $Q$ are nonzero real $3 \times 3$ matrices, and some nonsingular $S$ makes both $S^{-1}PS$ and $S^{-1}QS$ upper triangular. Which statements are true?
- $PQ - QP$ is invertible.
- $PQ - QP$ is nilpotent.
- $I + PQ - QP$ is invertible.
- If $PQ - QP \ne 0$, then $PQ - QP$ is diagonalisable.

### Method 1: Shortcut, the commutator is strictly upper triangular
1. Let $A = S^{-1}PS$ and $B = S^{-1}QS$. The diagonal of $AB$ is the product of the diagonals, and the same for $BA$, so $AB - BA$ is upper triangular with zero diagonal: strictly upper triangular.
2. A strictly upper triangular $3 \times 3$ matrix $N$ has $N^3 = 0$. Since $PQ - QP = S N S^{-1}$, it is nilpotent: (b) true, and it has determinant 0: (a) false.
3. $I + N$ is upper triangular with ones on the diagonal, so its determinant is 1: (c) true.
4. A nonzero nilpotent matrix has only the eigenvalue 0; if it were diagonalisable it would be the zero matrix. So (d) is false. **Answer (b), (c).**

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Nilpotent matrix](https://en.wikipedia.org/wiki/Nilpotent_matrix)

## Q49 | msq | Topology · compactness and connectedness | a;d | m=2 neg=0 part=MA
$S = \bigcup_{n \ge 1}\{(x, y) \in \mathbb R^2 : (x - n)^2 + y^2 = \frac{1}{n^2}\}$ with the usual topology: circles centred at $(n, 0)$ with radius $\frac1n$. Which statements are true?
- $S$ is not compact.
- $S$ is compact.
- $S$ is connected.
- $S$ is not connected.

### Method 1: Shortcut, unbounded and in separate pieces
1. $S$ contains the points $(n + \frac1n, 0)$ for every $n$, so it is unbounded and cannot be compact in $\mathbb R^2$: (a) true, (b) false.
2. Neighbouring centres are 1 apart. For $n \ge 2$ the radii add to $\frac1n + \frac{1}{n + 1} \le \frac56 < 1$, so those circles do not touch. (Circles 1 and 2 do cross, as $1 - \frac12 < 1 < 1 + \frac12$.)
3. So the circle centred at $(3, 0)$ is a separate piece, both open and closed in $S$: $S$ is not connected. **Answer (a), (d).**

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Connected space](https://en.wikipedia.org/wiki/Connected_space)

## Q50 | msq | Complex analysis · Möbius transformations | b;c | m=2 neg=0 part=MA
On the unit disc $D$ let $f(z) = \frac{z}{1 - z}$ and $g(z) = \frac{1 + z}{1 - z}$. Statement $S_1$: $f(D) \subseteq g(D)$. Statement $S_2$: $g(D) \subseteq f(D)$. Which are correct?
- $S_1$ is true.
- $S_2$ is true.
- $S_2$ is true and $S_1$ is false.
- Neither $S_1$ nor $S_2$ is true.

### Method 1: Shortcut, $g = 1 + 2f$
1. $g(z) = \frac{1 + z}{1 - z}$ maps the disc onto the right half-plane $\mathrm{Re}\,w > 0$ (the Cayley-type map).
2. Note $1 + 2f(z) = \frac{1 - z + 2z}{1 - z} = g(z)$. So $\mathrm{Re}\,g > 0$ means $\mathrm{Re}\,f > -\frac12$, and $f(D)$ is the half-plane $\mathrm{Re}\,w > -\frac12$.
3. The half-plane $\mathrm{Re}\,w > 0$ sits inside $\mathrm{Re}\,w > -\frac12$, but not the other way: $f(-\frac12) = -\frac13$ has negative real part, so it is not in $g(D)$.
4. $S_2$ true, $S_1$ false. **Answer (b), (c).**

### Check it by computer
```python
import numpy as np
z = 0.999 * np.exp(1j * np.linspace(0, 2 * np.pi, 20001)[:-1])  # points near the unit circle
print(round((z / (1 - z)).real.min(), 3), round(((1 + z) / (1 - z)).real.min(), 3))  # about -0.5 and 0
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Möbius transformation](https://en.wikipedia.org/wiki/M%C3%B6bius_transformation)

## Q51 | msq | Ordinary differential equations · Frobenius method | a;c | m=2 neg=0 part=MA
$\alpha$ and $\beta$ are the roots of the indicial equation in the Frobenius method for $2x^2 y'' - x y' + (1 - x^2) y = 0$. Which statements are true?
- $\alpha \ne \beta$
- $\alpha - \beta \in \mathbb Z$
- $\alpha - \beta \notin \mathbb Z$
- $\alpha = \beta$

### Method 1: Shortcut, read the indicial equation from the lowest terms
1. Put $y = x^r$ and keep the lowest power of $x$: $2r(r - 1) - r + 1 = 0$, that is $2r^2 - 3r + 1 = 0$.
2. $(2r - 1)(r - 1) = 0$, so the roots are $1$ and $\frac12$.
3. They are different, and their difference $\frac12$ is not an integer. **Answer (a), (c).**
4. This is the easy Frobenius case: two independent series solutions $x^{1}\sum a_n x^n$ and $x^{1/2}\sum b_n x^n$, with no logarithm.

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Frobenius method](https://en.wikipedia.org/wiki/Frobenius_method)

## Q52 | msq | Ring theory · ring homomorphisms | a;b | m=2 neg=0 part=MA
On $\mathbb Q[x]$ define $T(p(x)) = p(x^2)$. Which statements are true?
- $T$ is a ring homomorphism.
- $T$ is one-to-one.
- $T$ is onto.
- $T$ is a ring isomorphism.

### Method 1: Shortcut, substitution respects sums and products
1. Substituting $x^2$ for $x$ is evaluation at $x^2$, so $(p + q)(x^2) = p(x^2) + q(x^2)$, $(pq)(x^2) = p(x^2)q(x^2)$ and $1 \mapsto 1$: a ring homomorphism. (a) true.
2. If $p(x^2) = 0$ then all coefficients of $p$ are 0 (they reappear as the coefficients of even powers), so the kernel is zero: one-to-one. (b) true.
3. Every image has only even powers of $x$, so $x$ itself is not hit: not onto, and so not an isomorphism. **Answer (a), (b).**

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Ring homomorphism](https://en.wikipedia.org/wiki/Ring_homomorphism)

## Q53 | msq | Functional analysis · reflexivity and separability | b;c;d | m=2 neg=0 part=MA
$X$ is a normed linear space and $X'$ its dual. Which statements are true?
- If $X$ is separable and $X'$ is not, then $X$ must be reflexive.
- If $X$ is separable and $X'$ is not, then $X$ cannot be reflexive.
- If $X$ is reflexive, then $X'$ is reflexive.
- If $X'$ is separable, then $X$ is separable.

### Method 1: Shortcut, two standard theorems
1. Theorem 1: if $X'$ is separable, so is $X$. That is (d).
2. Theorem 2: $X$ is reflexive if and only if $X'$ is reflexive. That gives (c).
3. If $X$ were separable and reflexive, then $X'' \cong X$ would be separable, so by Theorem 1 (applied to $X'$) $X'$ would be separable. So a separable $X$ with non-separable dual cannot be reflexive: (b) true, (a) false. The example is $\ell^1$, whose dual $\ell^\infty$ is not separable. **Answer (b), (c), (d).**

### Sources
- [Reflexive space](https://en.wikipedia.org/wiki/Reflexive_space)
- [MIT OCW 18.102: Introduction to functional analysis](https://ocw.mit.edu/courses/18-102-introduction-to-functional-analysis-spring-2021/)

## Q54 | msq | Group theory · direct products | a;c | m=2 neg=0 part=MA
$G = \mathbb Z_{30} \oplus \mathbb Z_{12}$. Which statements are true?
- $G$ is not cyclic.
- The order of $(14, 7)$ in $G$ is 98.
- The order of $(14, 7)$ in $G$ is 60.
- $G$ has an element of order 360.

### Method 1: Shortcut, orders combine by lcm
1. $\mathbb Z_m \oplus \mathbb Z_n$ is cyclic only when $\gcd(m, n) = 1$; here $\gcd(30, 12) = 6$, so $G$ is not cyclic: (a) true.
2. In $\mathbb Z_{30}$, 14 has order $\frac{30}{\gcd(14, 30)} = 15$. In $\mathbb Z_{12}$, 7 has order $\frac{12}{\gcd(7, 12)} = 12$. The pair has order $\mathrm{lcm}(15, 12) = 60$: (c) true, (b) false.
3. Every element's order divides $\mathrm{lcm}(30, 12) = 60$, so none has order 360 = $|G|$ (which is another way to see (a)). **Answer (a), (c).**

### Check it by computer
```python
from math import lcm
a, b = 14, 7
print(next(k for k in range(1, 400) if (k * a) % 30 == 0 and (k * b) % 12 == 0), lcm(30, 12))  # 60 60
```

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)
- [Direct product of groups](https://en.wikipedia.org/wiki/Direct_product_of_groups)

## Q55 | num | Linear algebra · Jordan form | 2 | m=2 neg=0 part=MA
$J$ is the $6 \times 6$ block diagonal matrix made of the blocks $\begin{pmatrix}2&1\\0&2\end{pmatrix}$, $\begin{pmatrix}2&1\\0&2\end{pmatrix}$ and $\begin{pmatrix}3&1\\0&3\end{pmatrix}$ down the diagonal (zeros elsewhere). Find the geometric multiplicity of the eigenvalue 2.

### Method 1: Shortcut, one eigenvector per Jordan block
1. $J$ is already in Jordan form. Each Jordan block contributes exactly one independent eigenvector.
2. Two blocks belong to the eigenvalue 2, so its geometric multiplicity is 2. **Answer 2.**
3. The algebraic multiplicity is 4 (four 2s on the diagonal); answering 4 confuses the two multiplicities.

### Check it by computer
```python
import numpy as np
J = np.zeros((6, 6))
for i, lam in enumerate([2, 2, 2, 2, 3, 3]):
    J[i, i] = lam
J[0, 1] = J[2, 3] = J[4, 5] = 1
print(6 - np.linalg.matrix_rank(J - 2 * np.eye(6)))  # 2
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Jordan normal form](https://en.wikipedia.org/wiki/Jordan_normal_form)

## Q56 | num | Vector calculus · divergence theorem | 81 | m=2 neg=0 part=MA
$\alpha = \iint_S \vec F \cdot \hat n\,dS$ with $\vec F = (2x + 3z)\,\hat i + (xz - y)\,\hat j + (y^2 + 2z)\,\hat k$, where $S$ is the sphere with centre $(3, -1, 2)$ and radius 9 and $\hat n$ the outward unit normal. Find $\frac{1}{36\pi}\alpha$.

### Method 1: Shortcut, constant divergence times volume
1. $\nabla \cdot \vec F = 2 + (-1) + 2 = 3$, a constant.
2. By the divergence theorem, $\alpha = 3 \times \text{volume} = 3 \times \frac43 \pi \cdot 9^3 = 4\pi \times 729 = 2916\pi$.
3. $\frac{2916\pi}{36\pi} = 81$. **Answer 81.**
4. The centre of the sphere does not matter, because the divergence is the same everywhere.

### Check it by computer
```python
from sympy import symbols, diff, pi, Rational
x, y, z = symbols("x y z")
F = (2*x + 3*z, x*z - y, y**2 + 2*z)
div = diff(F[0], x) + diff(F[1], y) + diff(F[2], z)
print(div, div * Rational(4, 3) * pi * 9**3 / (36 * pi))  # 3 81
```

### Sources
- [Divergence theorem](https://en.wikipedia.org/wiki/Divergence_theorem)
- [MIT OCW 18.02: Multivariable calculus](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/)

## Q57 | num | Linear algebra · quadratic forms | 3 | m=2 neg=0 part=MA
Maximise $z = x^T A x$ with $A = \begin{pmatrix} 2&0&0 \\ 0&2&1 \\ 0&1&2 \end{pmatrix}$ subject to $x^T x = 1$, $x \in \mathbb R^3$.

### Method 1: Shortcut, the largest eigenvalue
1. On the unit sphere a symmetric quadratic form reaches its largest eigenvalue (Rayleigh quotient).
2. The first block gives eigenvalue 2; the block $\begin{pmatrix}2&1\\1&2\end{pmatrix}$ gives $2 \pm 1$, that is 3 and 1.
3. The maximum is 3, at $x = (0, \frac{1}{\sqrt2}, \frac{1}{\sqrt2})$. **Answer 3.**

### Check it by computer
```python
import numpy as np
print(np.linalg.eigvalsh(np.array([[2, 0, 0], [0, 2, 1], [0, 1, 2]])))  # [1. 2. 3.]
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Rayleigh quotient](https://en.wikipedia.org/wiki/Rayleigh_quotient)

## Q58 | num | Linear algebra · rank-nullity | 2 | m=2 neg=0 part=MA
$P_3(\mathbb R)$ is the space of real polynomials of degree at most 3, and $T : P_3(\mathbb R) \to \mathbb R^2$ is $T(p) = (p(1), p'(1))$. Find the nullity of $T$.

### Method 1: Shortcut, rank plus nullity is 4
1. $\dim P_3 = 4$. $T$ is onto: $T(1) = (1, 0)$ and $T(x - 1) = (0, 1)$. So the rank is 2.
2. Nullity $= 4 - 2 = 2$. **Answer 2.**

### Method 2: Describe the kernel
1. $p(1) = p'(1) = 0$ means $(x - 1)^2$ divides $p$, so $p = (x - 1)^2(a + bx)$: two free constants, dimension 2.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Rank-nullity theorem](https://en.wikipedia.org/wiki/Rank%E2%80%93nullity_theorem)

## Q59 | num | Complex analysis · Rouché's theorem | 6 | m=2 neg=0 part=MA
How many zeros does $p(z) = z^6 + 5z^3 + 4z + 11$ have in the annulus $1 < |z| < 3$?

### Method 1: Shortcut, Rouché on both circles
1. On $|z| = 3$: $|z^6| = 729$, while $|5z^3 + 4z + 11| \le 135 + 12 + 11 = 158$. The $z^6$ term wins, so $p$ has 6 zeros in $|z| < 3$.
2. On $|z| = 1$: the constant has $|11| = 11$, while $|z^6 + 5z^3 + 4z| \le 1 + 5 + 4 = 10$. The constant wins, so $p$ has no zeros in $|z| < 1$, and none on $|z| = 1$ either (the inequality is strict).
3. So all $6 - 0 = 6$ zeros lie in the annulus. **Answer 6.**

### Check it by computer
```python
import numpy as np
r = np.abs(np.roots([1, 0, 0, 5, 0, 4, 11]))
print(int(((r > 1) & (r < 3)).sum()), r.round(3).min(), r.round(3).max())  # 6 1.255 1.654
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Rouché's theorem](https://en.wikipedia.org/wiki/Rouch%C3%A9%27s_theorem)

## Q60 | num | Functional analysis · norm of an operator on L2 | 2 | m=2 neg=0 part=MA
On $L^2[0, \pi]$ let $T(f)(x) = \sin x \displaystyle\int_0^\pi f(t)\cos t\,dt + \cos x \int_0^\pi f(t)\sin t\,dt$. Find $\frac{4}{\pi}\lVert T \rVert$.

### Method 1: Shortcut, $T$ swaps two orthogonal directions
1. On $[0, \pi]$, $\int \sin^2 = \int \cos^2 = \frac\pi2$ and $\int \sin\cos = 0$. Let $e_1 = \sin x/\sqrt{\pi/2}$ and $e_2 = \cos x/\sqrt{\pi/2}$, an orthonormal pair.
2. Then $Tf = \frac{\pi}{2}\left(\langle f, e_2\rangle e_1 + \langle f, e_1 \rangle e_2\right)$: $T$ kills everything orthogonal to $e_1, e_2$ and on their span swaps the two coordinates, scaling by $\frac\pi2$.
3. A swap keeps lengths, so $\lVert Tf \rVert \le \frac\pi2 \lVert f \rVert$ with equality for $f = \sin x$. Hence $\lVert T \rVert = \frac\pi2$ and $\frac4\pi \cdot \frac\pi2 = 2$. **Answer 2.**

### Check it by computer
```python
import numpy as np
from scipy.integrate import quad
G = np.array([[quad(lambda t: u(t) * v(t), 0, np.pi)[0] for v in (np.sin, np.cos)] for u in (np.sin, np.cos)])
M = np.array([[0, 1], [1, 0]]) @ G  # T in the basis (sin, cos)
L = np.linalg.cholesky(G)
norm = np.linalg.norm(L.T @ M @ np.linalg.inv(L.T), 2)
print(round(4 / np.pi * norm, 6))  # 2.0
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Operator norm](https://en.wikipedia.org/wiki/Operator_norm)

## Q61 | num | Partial differential equations · Dirichlet problem | 2 | m=2 neg=0 part=MA
$\Omega$ is the open unit disc. $u$ solves $u_{xx} + u_{yy} = 0$ in $\Omega$ with $u = x^2 - y^2$ on the boundary circle. Find $4\left(u(\frac12, 0) - u(0, \frac12)\right)$.

### Method 1: Shortcut, the boundary data is already harmonic
1. $x^2 - y^2$ satisfies Laplace's equation ($2 - 2 = 0$), and the Dirichlet problem has a unique solution, so $u = x^2 - y^2$ inside too.
2. $u(\frac12, 0) = \frac14$ and $u(0, \frac12) = -\frac14$, so $4\left(\frac14 + \frac14\right) = 2$. **Answer 2.**
3. In polar form $u = r^2\cos 2\theta$, which is the same answer from the Fourier series solution on the disc.

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Dirichlet problem](https://en.wikipedia.org/wiki/Dirichlet_problem)

## Q62 | num | Topology · open and closed sets | 60 | m=2 neg=0 part=MA
$X = \{5, 6, 7, 8, 9, 10\}$ with the topology $\tau = \{\emptyset, X, \{5, 6, 7\}, \{8, 9, 10\}\}$. How many subsets of $X$ are neither open nor closed?

### Method 1: Shortcut, list the open and the closed sets
1. $X$ has $2^6 = 64$ subsets.
2. The closed sets are the complements of the open sets: $X$, $\emptyset$, $\{8, 9, 10\}$, $\{5, 6, 7\}$, the same four sets. So exactly 4 subsets are open or closed (all of them are both).
3. $64 - 4 = 60$. **Answer 60.**

### Check it by computer
```python
from itertools import combinations
X = frozenset(range(5, 11))
T = {frozenset(), X, frozenset({5, 6, 7}), frozenset({8, 9, 10})}
subs = [frozenset(c) for k in range(7) for c in combinations(X, k)]
print(sum(1 for s in subs if s not in T and X - s not in T))  # 60
```

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Clopen set](https://en.wikipedia.org/wiki/Clopen_set)

## Q63 | num | Operations research · LP duality | 206 | m=2 neg=0 part=MA
$\alpha, \beta \in \mathbb R$ and $(x_1, x_2, x_3, x_4) = (4, 0, 2, \beta)$ is an optimal solution of: minimise $x_1 + 3x_2 + 2x_3 - \alpha x_4$ subject to $4x_1 + x_2 + x_3 = 18$, $-3x_1 + 2x_3 + x_4 = 2$, all $x_i \ge 0$. Find the maximum value of $22(\alpha + \beta)$.

### Method 1: Shortcut, feasibility gives $\beta$, complementary slackness gives $\alpha$
1. The point must be feasible: $16 + 0 + 2 = 18$ holds, and $-12 + 4 + \beta = 2$ gives $\beta = 10$.
2. The dual is: maximise $18y_1 + 2y_2$ with $4y_1 - 3y_2 \le 1$, $y_1 \le 3$, $y_1 + 2y_2 \le 2$, $y_2 \le -\alpha$.
3. Complementary slackness: $x_1, x_3, x_4 > 0$ make their dual constraints tight: $4y_1 - 3y_2 = 1$ and $y_1 + 2y_2 = 2$ give $y_1 = \frac{8}{11}$, $y_2 = \frac{7}{11}$; then $y_2 = -\alpha$ gives $\alpha = -\frac{7}{11}$. The remaining constraint $y_1 \le 3$ holds, so the point is indeed optimal.
4. $22(\alpha + \beta) = 22\left(10 - \frac{7}{11}\right) = 220 - 14 = 206$. **Answer 206.**
5. Because three variables are positive with only two constraints, $\alpha$ has no freedom: any other value would make one of $x_1, x_3, x_4$ worth dropping or increasing.

### Check it by computer
```python
from scipy.optimize import linprog
alpha = -7 / 11
res = linprog([1, 3, 2, -alpha], A_eq=[[4, 1, 1, 0], [-3, 0, 2, 1]], b_eq=[18, 2])
print(round(res.fun, 6), round(4 + 0 + 4 - alpha * 10, 6), round(22 * (alpha + 10), 6))  # 14.363636 14.363636 206.0
```

### Sources
- [Linear programming: duality](https://en.wikipedia.org/wiki/Dual_linear_program)
- [MIT OCW 15.053: Optimization methods](https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/)

## Q64 | num | Calculus · double integrals | 10 | m=2 neg=0 part=MA
$D = [0, 2] \times [0, 2]$ and $f(t) = \lceil t \rceil$, the smallest integer at least $t$. Find $\iint_D f(x + y)\,dx\,dy$.

### Method 1: Shortcut, slice the square along the lines $x + y = k$
1. The lines $x + y = 1, 2, 3$ cut the square into four strips where $\lceil x + y \rceil$ is 1, 2, 3, 4.
2. Areas: $x + y \le 1$ is a triangle of area $\frac12$; $1 < x + y \le 2$ has area $2 - \frac12 = \frac32$; by symmetry $2 < x + y \le 3$ has $\frac32$ and $3 < x + y \le 4$ has $\frac12$ (total 4, as it should be).
3. Integral $= 1 \cdot \frac12 + 2 \cdot \frac32 + 3 \cdot \frac32 + 4 \cdot \frac12 = 0.5 + 3 + 4.5 + 2 = 10$. **Answer 10.**

### Check it by computer
```python
from fractions import Fraction as Fr
def below(s):  # area of the part of [0, 2]^2 with x + y <= s
    return Fr(s * s, 2) if s <= 2 else 4 - Fr((4 - s) ** 2, 2)
print(sum(k * (below(k) - below(k - 1)) for k in range(1, 5)))  # 10
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Floor and ceiling functions](https://en.wikipedia.org/wiki/Floor_and_ceiling_functions)

## Q65 | num | Numerical methods · Jacobi iteration | 4 | m=2 neg=0 part=MA
The Jacobi method is applied to $\begin{pmatrix}1&2&1\\0&2&2\\1&1&1\end{pmatrix}x = \begin{pmatrix}2\\2\\2\end{pmatrix}$ from $x^{(0)} = (0, 0, 0)$. Find $\left|x^{(2)}_1 + x^{(2)}_2 + x^{(2)}_3\right|$.

### Method 1: Shortcut, two sweeps using only old values
1. Solve each equation for its own unknown: $x_1 = 2 - 2x_2 - x_3$, $x_2 = 1 - x_3$, $x_3 = 2 - x_1 - x_2$.
2. First sweep from $(0, 0, 0)$: $x^{(1)} = (2, 1, 2)$.
3. Second sweep, all from $x^{(1)}$: $x_1 = 2 - 2 - 2 = -2$, $x_2 = 1 - 2 = -1$, $x_3 = 2 - 2 - 1 = -1$.
4. Sum $-4$, absolute value 4. **Answer 4.**
5. Gauss-Seidel would use new values within the sweep and give a different result; Jacobi uses only the previous iterate.

### Check it by computer
```python
import numpy as np
A = np.array([[1, 2, 1], [0, 2, 2], [1, 1, 1]], float); b = np.array([2, 2, 2], float)
D = np.diag(A); R = A - np.diag(D); x = np.zeros(3)
for _ in range(2):
    x = (b - R @ x) / D
print(x, abs(x.sum()))  # [-2. -1. -1.] 4.0
```

### Sources
- [Jacobi method](https://en.wikipedia.org/wiki/Jacobi_method)
- [Lesson: LU decomposition](/lessons/lu-decomposition)
