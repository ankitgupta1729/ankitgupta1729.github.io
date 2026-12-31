---
id: gate-2025-ma
exam: gate
year: 2025
subject: Mathematics
title: GATE 2025, Mathematics (MA)
paper: https://gate2025.iitr.ac.in/doc/2025/2025_QP/MA.pdf
source: official
status: verified
key: Every answer was checked against the final answer key published by IIT Roorkee (https://gate2025.iitr.ac.in/doc/2025/2025_Key/MA_Keys.pdf); all 65 questions agree with it, and numerical answers carry the key's accepted range.
marking: 65 questions for 100 marks in 3 hours. General Aptitude (Q1 to Q10) carries 15 marks and the Mathematics part (Q11 to Q65) 85 marks. A wrong MCQ loses 1/3 of a mark (1-mark questions) or 2/3 (2-mark questions, shown here as 0.66); MSQ and numerical-answer questions have no negative marks and no partial credit.
notes: Questions are restated in our own words; open the official paper for the exact wording and the figures. Options are listed in the paper's order, so (a) here is the paper's (A). The map of Q5, the triangle of Q7 and the folded-paper pictures of Q9 are described in words from the official paper.
---

## Q1 | mcq | General aptitude · articles | a | m=1 neg=0.33 part=GA
Fill the three blanks with articles. Ravi had ___ younger brother who taught at ___ university, and he was widely seen as ___ honourable man.
- a; a; an
- the; an; a
- a; an; a
- an; an; a

### Method 1: Shortcut, go by the first sound, not the first letter
1. "Younger" starts with a consonant sound, and the brother is mentioned for the first time, so "a younger brother".
2. "University" is spelt with a vowel but said "yoo-niversity", a consonant sound: "a university".
3. "Honourable" has a silent h, so it starts with a vowel sound: "an honourable man". **Answer (a).**
4. Option (c) falls for the letter u in "university", and (b) and (d) put "the" or "an" before "younger", which has neither a known referent nor a vowel sound.

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)
- [British Council: a, an and the](https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/articles-a-an-the)

## Q2 | mcq | General aptitude · vocabulary | b | m=1 neg=0.33 part=GA
A CEO's decision to cut the workforce was called myopic, because it gave up long-term stability for short-term gains. Which word can replace "myopic" without changing the meaning?
- visionary
- shortsighted
- progressive
- innovative

### Method 1: Shortcut, myopia is short sight
1. In medicine, myopia means short sight. Used about a decision, "myopic" means looking only at the near future.
2. The sentence even explains it: short-term gains bought at the cost of long-term stability. **Answer (b).**
3. "Visionary" is the opposite (seeing far ahead), and "progressive" and "innovative" are words of praise that the sentence's criticism does not support.

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)
- [Cambridge Dictionary: myopic](https://dictionary.cambridge.org/dictionary/english/myopic)

## Q3 | mcq | General aptitude · averages | c | m=1 neg=0.33 part=GA
A class average was worked out as 30.8. One student's mark had been entered as 24 instead of 42; after the correction the average is 31.4. How many students are in the class?
- 25
- 28
- 30
- 32

### Method 1: Shortcut, the correction is spread over everyone
1. Correcting 24 to 42 adds $42 - 24 = 18$ marks to the total.
2. The average rises by $31.4 - 30.8 = 0.6$, and that rise is the extra 18 marks shared by all $n$ students.
3. So $n = 18 / 0.6 = 30$. **Answer (c).**

### Method 2: Write the totals
1. Old total $30.8n$, new total $31.4n$, and their difference is 18.
2. $0.6n = 18$ gives $n = 30$, and the other options give a difference of 15, 16.8 or 19.2 marks instead of 18.

### Check it by computer
```python
for n in (25, 28, 30, 32):
    print(n, round(31.4 * n - 30.8 * n, 6))  # only n = 30 gives 18
```

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)
- [Khan Academy: mean](https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data)

## Q4 | mcq | General aptitude · family relations | a | m=1 neg=0.33 part=GA
P is Q's brother, S is Q's daughter, T is S's sister and R is Q's mother. Consider: (1) R is S's grandmother. (2) P is the uncle of S and T. (3) R has only one son. (4) Q has only one daughter. Which option is correct?
- Both (1) and (2) are true.
- Both (1) and (3) are true.
- Only (3) is true.
- Only (4) is true.

### Method 1: Shortcut, draw the tree
1. R is Q's mother and S is Q's daughter, so R is S's grandmother: (1) is true.
2. T is S's sister, so T is also Q's child. P is Q's brother, so P is the uncle of both S and T: (2) is true.
3. Q's sex is not given, so we cannot tell whether R has one son (P) or two (P and Q): (3) cannot be concluded.
4. S and T are both Q's daughters, so (4) is false. **Answer (a).**

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)
- [GATE 2025 MA official paper](https://gate2025.iitr.ac.in/doc/2025/2025_QP/MA.pdf)

## Q5 | mcq | General aptitude · map reading | c | m=1 neg=0.33 part=GA hint="The map is described in words; open the official paper for the picture."
A campus map (north at the top) has 1st Main Road running north to south and 5th Cross Road running east to west; they cross and make four blocks. North-west block: Library, with Physics Lab just south of it. North-east block: Canteen, with Hospital just south of it. South-west block: Hostels, with Classrooms just south of them. South-east block: Chemistry Lab. Which statement is correct?
- The library is north-west of the canteen.
- The hospital is east of the chemistry lab.
- The chemistry lab is south-east of the physics lab.
- The classrooms and the canteen are next to each other.

### Method 1: Shortcut, place each building in its block
1. The Physics Lab is in the north-west block and the Chemistry Lab in the south-east block, across both roads. So the chemistry lab is south-east of the physics lab. **Answer (c).**
2. The Library and the Canteen are on the same row, one on each side of 1st Main Road: the library is due west, not north-west.
3. The Hospital is north of the Chemistry Lab (across 5th Cross Road), not east of it.
4. The Classrooms (south-west) and the Canteen (north-east) are in opposite blocks, far from each other.

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)
- [GATE 2025 MA official paper (see the map)](https://gate2025.iitr.ac.in/doc/2025/2025_QP/MA.pdf)

## Q6 | mcq | General aptitude · reading comprehension | c | m=2 neg=0.66 part=GA
A short passage from G.K. Chesterton's essay "A Piece of Chalk": the narrator puts brown paper and chalks in his pocket, reflects that the things people carry in their pockets are ancient and poetic, and gives the pocket-knife as an example, calling it the infant of the sword. He once planned a book of poems about the things in his pocket but found it would be too long, since the age of great epics is past. Based only on the passage, which statement is true?
- The author carries a mirror in his pocket to reflect upon things.
- The author had decided to write a poem on epics.
- The pocket-knife is described as the infant of the sword.
- Epics are described as too inconvenient to write.

### Method 1: Shortcut, find the line in the passage
1. The passage itself calls the pocket-knife the infant of the sword. **Answer (c).**
2. (a) twists "reflected" (thought about) into a mirror; no mirror is mentioned.
3. (b) is wrong: he planned poems about the things in his pocket, not about epics.
4. (d) is wrong: he says the age of epics is past and the book would be too long, not that epics are inconvenient.

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)
- [Project Gutenberg: G.K. Chesterton, Tremendous Trifles](https://www.gutenberg.org/ebooks/8092)

## Q7 | mcq | General aptitude · similar triangles | a | m=2 neg=0.66 part=GA hint="The figure is described in words; open the official paper for the picture."
Triangle PQR has apex P and base QR. A segment ST, with S on PQ and T on PR, is parallel to QR. The distance between the lines ST and QR is half the distance from P to QR. Find the ratio of the area of triangle PST to the area of the trapezium SQRT.
- 1/3
- 1/4
- 2/5
- 1/2

### Method 1: Shortcut, areas of similar triangles go as the square of the scale
1. If P is at height $h$ above QR, then ST is $h/2$ above QR, so P is $h/2$ above ST.
2. Triangle PST is similar to PQR with scale factor $\frac{h/2}{h} = \frac12$, so its area is $\frac14$ of PQR.
3. The trapezium is the rest: $\frac34$ of PQR. The ratio is $\frac{1/4}{3/4} = \frac13$. **Answer (a).**
4. Option (b), $\frac14$, compares PST with the whole triangle instead of with the trapezium.

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Wikipedia: Similarity (geometry)](https://en.wikipedia.org/wiki/Similarity_(geometry))

## Q8 | mcq | General aptitude · binomial probability | a | m=2 neg=0.66 part=GA
A fair six-faced die is rolled three times. What is the probability of getting a 6 exactly once?
- 75/216
- 1/6
- 1/18
- 25/216

### Method 1: Shortcut, choose the roll, then multiply
1. The single 6 can come on any of the 3 rolls.
2. For each choice: $\frac16 \cdot \frac56 \cdot \frac56 = \frac{25}{216}$.
3. Total: $3 \times \frac{25}{216} = \frac{75}{216}$. **Answer (a).**
4. Option (d) forgets the factor 3 (it fixes which roll is the 6).

### Check it by computer
```python
from itertools import product
from fractions import Fraction
good = sum(1 for r in product(range(1, 7), repeat=3) if r.count(6) == 1)
print(Fraction(good, 216), good)  # 25/72 = 75/216
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Wikipedia: Binomial distribution](https://en.wikipedia.org/wiki/Binomial_distribution)

## Q9 | mcq | General aptitude · paper folding | a | m=2 neg=0.66 part=GA hint="The pictures are described in words; open the official paper for the figures."
A square sheet is folded along its top-left to bottom-right diagonal, so the bottom-left half lies on the top-right half. The triangle is then folded in half along the line from the top-right corner to the centre of the sheet. The result is a small right isosceles triangle whose long edge is a piece of the sheet's outer edge and whose right-angle corner (pointing down) is the sheet's centre. Three cuts are made: a small triangular notch at the middle of the long edge, a small cut near its left corner and a short slit near its right corner. The options show the unfolded sheet. (A): triangular notches at the middle of all four sides, each pointing out of the sheet, L-shaped cuts near the top-right and bottom-left corners, and small square holes near the top-left and bottom-right corners. (B): the same as (A) but with diamond-shaped holes in place of the squares. (C): the same as (A) but with the notches on the top and bottom sides pointing the other way. (D): the same notches and L-shaped cuts but one square hole at the centre and none near the corners. Which pattern is obtained?
- Pattern (A)
- Pattern (B)
- Pattern (C)
- Pattern (D)

### Method 1: Shortcut, track where each corner of the folded piece came from
1. The first fold puts the bottom-left corner on the top-right corner. The second fold, along the line through the top-right corner and the centre, puts the top-left corner on the bottom-right corner. So the folded piece has three corners: the centre (pointing down), the pair top-right with bottom-left, and the pair top-left with bottom-right.
2. The long edge is made of the sheet's four half-sides stacked together, so the notch at its middle opens at the middle of all four sides, all pointing the same way relative to the edge. That rules out (C).
3. The cut near one end of the long edge lands near one pair of opposite sheet corners (top-left and bottom-right) and keeps its square shape; the slit near the other end lands near the other pair and opens into L-shapes. Nothing is cut at the centre corner, so no hole appears at the centre. That rules out (D), and the shape of the cut rules out the diamonds of (B). **Answer (a).**

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)
- [GATE 2025 MA official paper (see the figures)](https://gate2025.iitr.ac.in/doc/2025/2025_QP/MA.pdf)

## Q10 | mcq | General aptitude · combinations with repetition | b | m=2 neg=0.66 part=GA
A shop has 4 distinct ice-cream flavours and you may take any number of scoops of each. The order of the scoops does not matter. In how many ways can you buy 3 scoops?
- 4
- 20
- 24
- 48

### Method 1: Shortcut, stars and bars
1. Choosing 3 scoops from 4 flavours with repetition allowed, order ignored, is $\binom{3 + 4 - 1}{3} = \binom{6}{3}$.
2. $\binom{6}{3} = 20$. **Answer (b).**
3. 24 is $4 \cdot 3 \cdot 2$, ordered choices with no repeats; 4 counts only the ways with three different flavours, $\binom43$.

### Method 2: Count by type
1. Three of one flavour: 4 ways. Two of one and one of another: $4 \times 3 = 12$ ways. Three different: $\binom43 = 4$ ways.
2. Total $4 + 12 + 4 = 20$.

### Check it by computer
```python
from itertools import combinations_with_replacement
print(len(list(combinations_with_replacement("ABCD", 3))))  # 20
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Wikipedia: Stars and bars](https://en.wikipedia.org/wiki/Stars_and_bars_(combinatorics))

## Q11 | mcq | Linear algebra · diagonalisable rank-one matrices | b | m=1 neg=0.33 part=MA
Let $u = (1, -3, 2)^T$. Let $S$ be the set of unit vectors $w = (w_1, w_2, w_3)^T \in \mathbb{R}^3$ (with $\|w\| = \sqrt{w_1^2 + w_2^2 + w_3^2} = 1$) for which the $3 \times 3$ matrix $u\,w^T$ is diagonalisable. Which statement is true?
- $S$ is compact and connected
- $S$ is neither compact nor connected
- $S$ is compact but not connected
- $S$ is connected but not compact

### Method 1: Shortcut, a rank-one matrix is diagonalisable exactly when its trace is not zero
1. For $w \ne 0$, $A = u w^T$ has rank 1, so 0 is an eigenvalue with a 2-dimensional eigenspace. The only other eigenvalue is $\operatorname{tr} A = w^T u = w_1 - 3w_2 + 2w_3$ (since $A u = (w^T u)\,u$).
2. If $w^T u \ne 0$, the eigenvectors give $2 + 1 = 3$ independent directions: diagonalisable. If $w^T u = 0$, then $A^2 = u (w^T u) w^T = 0$ with $A \ne 0$, a nilpotent matrix that is not diagonalisable.
3. So $S$ is the unit sphere minus the great circle $w_1 - 3w_2 + 2w_3 = 0$. That is two open hemispheres: not closed (so not compact) and not connected. **Answer (b).**
4. The trap is to think every rank-one matrix is diagonalisable; the plane $w \perp u$ makes it nilpotent.

### Check it by computer
```python
import sympy as sp
u = sp.Matrix([1, -3, 2])
for w in ([1, 0, 0], [3, 1, 0]):        # w.u = 1, and w.u = 0
    A = u * sp.Matrix([w])
    print(w, (sp.Matrix(w).T * u)[0], A.is_diagonalizable())
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Wikipedia: Diagonalizable matrix](https://en.wikipedia.org/wiki/Diagonalizable_matrix)

## Q12 | mcq | Differential equations · Laplace transform of Bessel's function | d | m=1 neg=0.33 part=MA
Let $Y(s)$ be the Laplace transform of the Bessel function $J_0(x)$; assume the transforms of $J_0$, $J_0'$ and $J_0''$ exist. Which equation does $Y$ satisfy for $s > 0$?
- $\dfrac{dY}{ds} + \dfrac{2sY}{s^2+1} = 0$
- $\dfrac{dY}{ds} - \dfrac{2sY}{s^2+1} = 0$
- $\dfrac{dY}{ds} - \dfrac{sY}{s^2+1} = 0$
- $\dfrac{dY}{ds} + \dfrac{sY}{s^2+1} = 0$

### Method 1: Shortcut, check against the known transform
1. The standard result is $\mathcal{L}\{J_0\} = \dfrac{1}{\sqrt{s^2+1}}$.
2. Then $\ln Y = -\tfrac12 \ln(s^2 + 1)$, so $\dfrac{Y'}{Y} = -\dfrac{s}{s^2+1}$, that is $Y' + \dfrac{sY}{s^2+1} = 0$. **Answer (d).**
3. The factor 2 in (a) and (b) would give $Y = (s^2+1)^{\mp 1}$, and (c) has the wrong sign: its solution grows like $\sqrt{s^2+1}$, but a Laplace transform must tend to 0.

### Method 2: Transform Bessel's equation
1. $y = J_0$ solves $x y'' + y' + x y = 0$ with $y(0) = 1$, $y'(0) = 0$.
2. Multiplying by $x$ turns into $-\frac{d}{ds}$: $\mathcal{L}\{x y''\} = -\frac{d}{ds}(s^2 Y - s) = -2sY - s^2 Y' + 1$, and $\mathcal{L}\{x y\} = -Y'$, while $\mathcal{L}\{y'\} = sY - 1$.
3. Adding: $-(s^2 + 1) Y' - sY = 0$, the same equation.

### Check it by computer
```python
import sympy as sp
x, s = sp.symbols('x s', positive=True)
Y = sp.laplace_transform(sp.besselj(0, x), x, s, noconds=True)
print(Y, sp.simplify(sp.diff(Y, s) + s * Y / (s**2 + 1)))  # 1/sqrt(s**2+1), 0
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Wikipedia: Bessel function](https://en.wikipedia.org/wiki/Bessel_function)

## Q13 | mcq | Numerical analysis · fixed-point iteration | a | m=1 neg=0.33 part=MA
The equation $x^3 + 4x^2 - 10 = 0$ has a root in $(1, \tfrac32)$. Consider two statements. S1: the iteration $x_{k+1} = \sqrt{\dfrac{10}{4 + x_k}}$ converges for every $x_0 \in (1, \tfrac32)$. S2: the iteration $x_{k+1} = \tfrac12\sqrt{10 - x_k^3}$ diverges for some $x_0 \in (1, \tfrac32)$. Which is correct?
- S1 is true and S2 is false
- S2 is true and S1 is false
- Both S1 and S2 are true
- Neither S1 nor S2 is true

### Method 1: Shortcut, check the slope of each map on the interval
1. For $g_1(x) = \sqrt{10/(4 + x)}$: $|g_1'(x)| = \dfrac{\sqrt{10}}{2(4+x)^{3/2}} \le \dfrac{\sqrt{10}}{2 \cdot 5^{3/2}} \approx 0.14$ on $[1, \tfrac32]$, and $g_1$ maps $[1, \tfrac32]$ into $[1.348, 1.415]$. A contraction of the interval into itself: S1 is true.
2. For $g_2(x) = \tfrac12\sqrt{10 - x^3}$: $g_2$ is decreasing and maps $[1, \tfrac32]$ into $[g_2(1.5), g_2(1)] = [1.287, 1.5]$, inside the interval.
3. Its slope $|g_2'(x)| = \dfrac{3x^2}{4\sqrt{10 - x^3}}$ is largest at $x = 1.5$, where it is about 0.66 < 1. So $g_2$ is also a contraction there and converges from every start: S2 is false. **Answer (a).**
4. The trap is to remember that "the iteration with $x^3$ inside a square root is slower" and call it divergent; slower is not divergent.

### Check it by computer
```python
import numpy as np
g1 = lambda x: np.sqrt(10 / (4 + x)); g2 = lambda x: 0.5 * np.sqrt(10 - x**3)
for g in (g1, g2):
    ends = []
    for x0 in np.linspace(1.001, 1.499, 50):
        x = x0
        for _ in range(200): x = g(x)
        ends.append(x)
    print(round(min(ends), 6), round(max(ends), 6))  # both 1.365230
```

### Sources
- [Wikipedia: Fixed-point iteration](https://en.wikipedia.org/wiki/Fixed-point_iteration)
- [NPTEL: Numerical methods](https://nptel.ac.in/courses/111107105)

## Q14 | mcq | Linear programming · optimal basis | b | m=1 neg=0.33 part=MA
Maximise $Z = 2x_1 + 4x_2 + 4x_3 - 3x_4$ subject to $\alpha x_1 + x_2 + x_3 = 4$, $x_1 + \beta x_2 + x_4 = 8$, $x_1, x_2, x_3, x_4 \ge 0$. S1: if $\alpha = 2$, $\beta = 1$, then $(x_1, x_2)$ is an optimal basis. S2: if $\alpha = 1$, $\beta = 4$, then $(x_3, x_2)$ is an optimal basis. Which is correct?
- S1 is true and S2 is false
- S2 is true and S1 is false
- Both S1 and S2 are true
- Neither S1 nor S2 is true

### Method 1: Shortcut, a basis must first be feasible
1. S1: with $x_3 = x_4 = 0$ the equations are $2x_1 + x_2 = 4$ and $x_1 + x_2 = 8$, giving $x_1 = -4$. The basic solution is infeasible, so it cannot be an optimal basis: S1 is false.
2. S2: with $x_1 = x_4 = 0$: $4x_2 = 8$ gives $x_2 = 2$, then $x_3 = 2$. Feasible, with $Z = 8 + 8 = 16$.
3. Optimality: with $c_B = (4, 4)$ for $(x_3, x_2)$ and $B = \begin{pmatrix}1 & 1\\0 & 4\end{pmatrix}$, the dual prices are $y = c_B B^{-1} = (4, 0)$. Reduced costs: $x_1$: $2 - (4 \cdot 1 + 0 \cdot 1) = -2 \le 0$; $x_4$: $-3 - 0 = -3 \le 0$. No entering variable improves $Z$, so the basis is optimal: S2 is true. **Answer (b).**

### Check it by computer
```python
from scipy.optimize import linprog
for a, b in ((2, 1), (1, 4)):
    r = linprog([-2, -4, -4, 3], A_eq=[[a, 1, 1, 0], [1, b, 0, 1]], b_eq=[4, 8], bounds=[(0, None)] * 4)
    print(a, b, r.x.round(6), -r.fun)  # (2,1): x2=x4=4, Z=4; (1,4): x2=x3=2, Z=16
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Wikipedia: Simplex algorithm](https://en.wikipedia.org/wiki/Simplex_algorithm)

## Q15 | mcq | Topology · connectedness of quadrics | d | m=1 neg=0.33 part=MA
In $\mathbb{R}^4$ let $S = \{x : x_1^2 + x_2^2 + x_3^2 - x_4^2 = 0\}$, $T = \{x : x_1^2 + x_2^2 + x_3^2 - x_4^2 = 1\}$ and $U = \{x : x_1^2 + x_2^2 + x_3^2 - x_4^2 = -1\}$. Which is true?
- $S$ is connected; $T$ and $U$ are not
- $T$ and $U$ are connected; $S$ is not
- $S$ and $U$ are connected; $T$ is not
- $S$ and $T$ are connected; $U$ is not

### Method 1: Shortcut, write $r = \sqrt{x_1^2 + x_2^2 + x_3^2}$ and look at $x_4$
1. $S$: $r = |x_4|$, a double cone. Its two halves ($x_4 \ge 0$ and $x_4 \le 0$) are each connected and share the origin, so $S$ is connected.
2. $T$: $r = \sqrt{1 + x_4^2} > 0$. For every $x_4$ the slice is a whole 2-sphere, and the spheres vary continuously with $x_4 \in \mathbb{R}$; $T$ is homeomorphic to $S^2 \times \mathbb{R}$, connected.
3. $U$: $x_4^2 = 1 + r^2 \ge 1$, so $x_4 \ge 1$ or $x_4 \le -1$. $U$ is cut by the gap $-1 < x_4 < 1$ into two sheets: not connected. **Answer (d).**
4. In $\mathbb{R}^3$ the one-sheeted hyperboloid is connected and the two-sheeted one is not; the same thing happens here one dimension up.

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Wikipedia: Hyperboloid](https://en.wikipedia.org/wiki/Hyperboloid)

## Q16 | mcq | Differential equations · stability of linear systems | a | m=1 neg=0.33 part=MA
Consider $\dot X = MX$ where $M$ is a $6 \times 6$ real skew-symmetric matrix. The origin is a stable critical point for:
- every such $M$
- only those $M$ with rank 2
- only those $M$ with rank 4
- only those $M$ with rank 6

### Method 1: Shortcut, skew-symmetric flows preserve length
1. $\frac{d}{dt}\|X\|^2 = 2X^T \dot X = 2X^T M X = 0$, because $X^T M X = 0$ for every skew-symmetric $M$.
2. So $\|X(t)\| = \|X(0)\|$ for all $t$: a solution that starts within $\varepsilon$ of the origin stays within $\varepsilon$. That is (Lyapunov) stability, whatever the rank. **Answer (a).**
3. The eigenvalues are purely imaginary (or 0) and $M$ is normal, hence diagonalisable over $\mathbb{C}$, so no secular growth from Jordan blocks can occur. Rank only changes how many zero eigenvalues there are, so (b), (c) and (d) restrict for no reason. The origin is stable but never asymptotically stable.

### Check it by computer
```python
import numpy as np
from scipy.linalg import expm
rng = np.random.default_rng(1)
A = rng.normal(size=(6, 6)); M = A - A.T
print(max(np.linalg.norm(expm(M * t), 2) for t in np.linspace(0, 50, 200)))  # 1.0: no growth
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Wikipedia: Lyapunov stability](https://en.wikipedia.org/wiki/Lyapunov_stability)

## Q17 | mcq | Functional analysis · norm attainment | b | m=1 neg=0.33 part=MA
Let $X = \{f \in C[0,1] : f(0) = f(1) = 0\}$ with the sup norm, and $Y = C[0,1]$ with $\|f\|_2 = \left(\int_0^1 |f|^2\right)^{1/2}$. Let $U_X$, $U_Y$ be their closed unit balls, and $Tf = \int_0^1 f$ on $X$, $Sf = \int_0^1 f$ on $Y$. S1: $\sup_{f \in U_X} |Tf|$ is attained on $U_X$. S2: $\sup_{f \in U_Y} |Sf|$ is attained on $U_Y$. Which is correct?
- S1 is true and S2 is false
- S2 is true and S1 is false
- Both S1 and S2 are true
- Neither S1 nor S2 is true

### Method 1: Shortcut, find the supremum and ask who reaches it
1. On $U_X$: $|Tf| \le \int_0^1 |f| \le 1$, and functions equal to 1 except on tiny ramps near 0 and 1 make $|Tf|$ as close to 1 as we like. So the supremum is 1.
2. Reaching 1 would need $|f| = 1$ almost everywhere with one sign, hence $f \equiv 1$ or $-1$ by continuity, which breaks $f(0) = 0$. Not attained: S1 is false.
3. On $U_Y$: by Cauchy–Schwarz $|Sf| = |\langle f, 1\rangle| \le \|f\|_2 \|1\|_2 = \|f\|_2 \le 1$, and $f \equiv 1$ is in $U_Y$ with $Sf = 1$. Attained: S2 is true. **Answer (b).**

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Wikipedia: Cauchy–Schwarz inequality](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Schwarz_inequality)

## Q18 | mcq | Calculus · Euler's theorem on homogeneous functions | b | m=1 neg=0.33 part=MA
Let $f$ be a continuously differentiable, non-zero function on $\mathbb{R}^2$ that is homogeneous of degree 4, and $g(x, y) = f(x, y)\,e^{2x + 3y}$. Where does $x g_x + y g_y = 0$ hold?
- at all points of $\mathbb{R}^2$
- at all points on the line $2x + 3y + 4 = 0$
- at all points not on the line $2x + 3y + 4 = 0$
- at all points on the line $2x + 3y = 0$

### Method 1: Shortcut, Euler's theorem plus the product rule
1. Euler's theorem: $x f_x + y f_y = 4f$.
2. $g_x = (f_x + 2f)e^{2x+3y}$ and $g_y = (f_y + 3f)e^{2x+3y}$.
3. So $x g_x + y g_y = (4f + 2xf + 3yf)e^{2x+3y} = f\,(2x + 3y + 4)\,e^{2x+3y}$, which is zero at every point of the line $2x + 3y + 4 = 0$. **Answer (b).**
4. Off the line it vanishes only where $f$ happens to be 0, so (a) and (c) fail; (d) forgets the degree 4 from Euler's theorem.

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols('x y')
f = x**4 + 3 * x**2 * y**2 + y**4          # a sample degree-4 homogeneous f
g = f * sp.exp(2 * x + 3 * y)
print(sp.factor(sp.simplify((x * g.diff(x) + y * g.diff(y)) / sp.exp(2 * x + 3 * y) / f)))  # 2x+3y+4
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Wikipedia: Homogeneous function (Euler's theorem)](https://en.wikipedia.org/wiki/Homogeneous_function)

## Q19 | mcq | Partial differential equations · classification | b | m=1 neg=0.33 part=MA
Classify $(1 + x^2)u_{xx} + 2x(1 - y^2)u_{xy} + (1 - y^2)u_{yy} + x u_x + (1 - y^2)u_y = 0$. Which is true?
- It is elliptic in $\{(x, y) : |y| \le 1\}$
- It is hyperbolic in $\{(x, y) : |y| > 1\}$
- It is elliptic in $\{(x, y) : |y| > 1\}$
- It is hyperbolic in $\{(x, y) : |y| < 1\}$

### Method 1: Shortcut, the sign of $B^2 - AC$
1. Write it as $A u_{xx} + 2B u_{xy} + C u_{yy} + \dots$ with $A = 1 + x^2$, $B = x(1 - y^2)$, $C = 1 - y^2$.
2. $B^2 - AC = x^2(1 - y^2)^2 - (1 + x^2)(1 - y^2) = -(1 - y^2)(1 + x^2 y^2)$.
3. Since $1 + x^2y^2 > 0$, the sign is that of $y^2 - 1$: positive (hyperbolic) for $|y| > 1$, negative (elliptic) for $|y| < 1$, zero (parabolic) on $|y| = 1$. **Answer (b).**
4. (a) fails on the lines $|y| = 1$, where the equation is parabolic, and (c), (d) swap the two regions.

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols('x y', real=True)
A, B, C = 1 + x**2, x * (1 - y**2), 1 - y**2
print(sp.factor(B**2 - A * C))  # (y - 1)(y + 1)(x**2 y**2 + 1)
```

### Sources
- [Wikipedia: Partial differential equation (classification)](https://en.wikipedia.org/wiki/Partial_differential_equation#Classification)
- [NPTEL: Partial differential equations](https://nptel.ac.in/courses/111103021)

## Q20 | mcq | Partial differential equations · heat equation | a | m=1 neg=0.33 part=MA
$u(x, t)$ solves $u_t = u_{xx}$ for $0 < x < \pi$, $t > 0$, with $u(0, t) = u(\pi, t) = 0$ and $u(x, 0) = \sin 4x \cos 3x$. Find $u(\pi/4, t)$.
- $\dfrac{e^{-49t}}{2\sqrt2}\left(e^{48t} - 1\right)$
- $\dfrac{e^{-49t}}{2\sqrt2}\left(1 - e^{48t}\right)$
- $\dfrac{e^{-49t}}{2\sqrt2}\left(1 + e^{48t}\right)$
- $\dfrac{e^{-49t}}{4\sqrt2}\left(1 - e^{48t}\right)$

### Method 1: Shortcut, turn the product into sine modes
1. $\sin 4x \cos 3x = \tfrac12(\sin 7x + \sin x)$. Each mode $\sin nx$ decays as $e^{-n^2 t}$.
2. $u(x, t) = \tfrac12\left(e^{-49t}\sin 7x + e^{-t}\sin x\right)$.
3. At $x = \pi/4$: $\sin\frac{7\pi}{4} = -\frac{1}{\sqrt2}$ and $\sin\frac{\pi}{4} = \frac{1}{\sqrt2}$, so $u = \frac{1}{2\sqrt2}(e^{-t} - e^{-49t}) = \frac{e^{-49t}}{2\sqrt2}(e^{48t} - 1)$. **Answer (a).**
4. A check: $u(\pi/4, 0) = \sin\pi \cos\frac{3\pi}{4} = 0$, and $u > 0$ for $t > 0$; (b) is negative and (c) is not 0 at $t = 0$.

### Check it by computer
```python
import sympy as sp
x, t = sp.symbols('x t')
u = (sp.exp(-49 * t) * sp.sin(7 * x) + sp.exp(-t) * sp.sin(x)) / 2
print(sp.simplify(u.diff(t) - u.diff(x, 2)), sp.simplify(u.subs(t, 0) - sp.sin(4 * x) * sp.cos(3 * x)))
print(sp.simplify(u.subs(x, sp.pi / 4) - sp.exp(-49 * t) * (sp.exp(48 * t) - 1) / (2 * sp.sqrt(2))))  # 0 0 0
```

### Sources
- [Lesson: Fourier series and transforms](/lessons/fourier-series-and-transforms)
- [MIT OCW 18.303: Linear PDEs](https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/)

## Q21 | mcq | Calculus · inverse function theorem | c | m=1 neg=0.33 part=MA
Let $F : \mathbb{R}^2 \to \mathbb{R}^2$, $F(x, y) = \left(x^3 - 3xy^2 - 3x,\; 3x^2y - y^3 - 3y\right)$. The inverse function theorem:
- applies at every point of $\mathbb{R}^2$
- fails to apply at exactly one point
- fails to apply at exactly two points
- fails to apply at exactly three points

### Method 1: Shortcut, recognise a complex polynomial
1. With $z = x + iy$, $z^3 = (x^3 - 3xy^2) + i(3x^2y - y^3)$, so $F$ is $z \mapsto z^3 - 3z$ written in real coordinates.
2. For an analytic map the Jacobian determinant is $|f'(z)|^2 = |3z^2 - 3|^2$.
3. It vanishes only at $z = \pm 1$, that is at $(1, 0)$ and $(-1, 0)$. The theorem fails there and applies everywhere else. **Answer (c).**
4. Counting "three points" comes from solving a cubic; the condition is on the derivative, which is quadratic.

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols('x y', real=True)
F = sp.Matrix([x**3 - 3*x*y**2 - 3*x, 3*x**2*y - y**3 - 3*y])
J = sp.factor(F.jacobian([x, y]).det())
print(J)  # 9((x-1)^2+y^2)((x+1)^2+y^2): zero only at (1,0) and (-1,0)
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Wikipedia: Inverse function theorem](https://en.wikipedia.org/wiki/Inverse_function_theorem)

## Q22 | mcq | Topology · proper maps | b | m=1 neg=0.33 part=MA
Let $f(x_1, x_2) = x_1^2 + x_2^2 - 2x_1x_2$ and $g(x_1, x_2) = 2x_1^2 + 2x_2^2 - x_1x_2$ on $\mathbb{R}^2$. S1: $f^{-1}(K)$ is compact for every compact $K \subseteq \mathbb{R}$. S2: $g^{-1}(K)$ is compact for every compact $K \subseteq \mathbb{R}$. Which is correct?
- S1 is true and S2 is false
- S2 is true and S1 is false
- Both S1 and S2 are true
- Neither S1 nor S2 is true

### Method 1: Shortcut, a positive definite form grows in every direction
1. $f = (x_1 - x_2)^2$, so $f^{-1}(\{0\})$ is the whole line $x_1 = x_2$: closed but unbounded, not compact. S1 is false.
2. $g$ has matrix $\begin{pmatrix}2 & -\frac12\\-\frac12 & 2\end{pmatrix}$ with eigenvalues $\frac32$ and $\frac52$, so $g(x) \ge \frac32\|x\|^2$.
3. If $K \subseteq [-R, R]$, then $g^{-1}(K)$ is closed (continuity) and lies in the disc $\|x\|^2 \le \frac{2R}{3}$: compact. S2 is true. **Answer (b).**

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Wikipedia: Definite quadratic form](https://en.wikipedia.org/wiki/Definite_quadratic_form)

## Q23 | msq | Linear algebra · characteristic polynomial of the inverse | a;c;d | m=1 neg=0 part=MA
Let $p_A(x)$ be the characteristic polynomial of a square matrix $A$. For which invertible $M$ is $p_M(x) - p_{M^{-1}}(x)$ a constant polynomial?
- $M = \begin{pmatrix}5 & 7\\2 & 3\end{pmatrix}$
- $M = \begin{pmatrix}3 & 1\\4 & 2\end{pmatrix}$
- $M = \begin{pmatrix}1 & 3\\2 & -1\end{pmatrix}$
- $M = \begin{pmatrix}5 & -8\\2 & -3\end{pmatrix}$

### Method 1: Shortcut, compare the $x$ coefficients
1. For a $2 \times 2$ matrix, $p_M(x) = x^2 - (\operatorname{tr} M)x + \det M$, and $\operatorname{tr} M^{-1} = \dfrac{\operatorname{tr} M}{\det M}$.
2. The difference is constant exactly when $\operatorname{tr} M = \dfrac{\operatorname{tr} M}{\det M}$, that is when $\operatorname{tr} M = 0$ or $\det M = 1$.
3. (a): $\det = 15 - 14 = 1$, yes. (b): $\det = 2$, trace 5, no. (c): trace $1 - 1 = 0$, yes. (d): $\det = -15 + 16 = 1$, yes. **Answer (a), (c), (d).**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
for M in ([[5, 7], [2, 3]], [[3, 1], [4, 2]], [[1, 3], [2, -1]], [[5, -8], [2, -3]]):
    M = sp.Matrix(M)
    print(sp.expand(M.charpoly(x).as_expr() - M.inv().charpoly(x).as_expr()))
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Wikipedia: Characteristic polynomial](https://en.wikipedia.org/wiki/Characteristic_polynomial)

## Q24 | msq | Linear programming · transportation problem | b;d | m=1 neg=0 part=MA
A balanced transportation problem has sources $S_1, S_2, S_3$ and destinations $D_1$ to $D_4$. Unit costs (rows $S_1, S_2, S_3$; columns $D_1$ to $D_4$): $S_1$: 2, 6, 20, 11; $S_2$: 12, 7, 4, 10; $S_3$: 8, 14, 16, 11. Supplies: $\alpha + 10$, $\alpha + \lambda + 10$, 5. Demands: $\alpha + 5$, 10, $\lambda + 5$, $\alpha + \lambda$, with $\alpha, \lambda > 0$. The initial basic feasible solution from the north-west corner rule costs 290. Which are true?
- $\alpha^2 + \lambda^2 = 100$
- $\alpha^2 + \alpha\lambda = 150$
- The optimal cost is 260
- The optimal cost is 290

### Method 1: Shortcut, balance first, then run the north-west corner
1. Balance: total supply $2\alpha + \lambda + 25$ equals total demand $2\alpha + 2\lambda + 20$, so $\lambda = 5$.
2. North-west corner: $x_{11} = \alpha + 5$, $x_{12} = 5$, $x_{22} = 5$, $x_{23} = 10$, $x_{24} = \alpha$, $x_{34} = 5$. Cost $2(\alpha + 5) + 30 + 35 + 40 + 10\alpha + 55 = 12\alpha + 170 = 290$, so $\alpha = 10$.
3. Then $\alpha^2 + \lambda^2 = 125$ (not 100) and $\alpha^2 + \alpha\lambda = 100 + 50 = 150$: (b) is true, (a) false.
4. Optimality by the MODI test: from $u_1 = 0$ the basic cells give $v_1 = 2$, $v_2 = 6$, $u_2 = 1$, $v_3 = 3$, $v_4 = 9$, $u_3 = 2$. Every non-basic cell has $c_{ij} - u_i - v_j \ge 0$ (for example $S_1D_4$: $11 - 9 = 2$, $S_3D_1$: $8 - 4 = 4$), so the starting solution is already optimal, with cost 290. **Answer (b), (d).**

### Check it by computer
```python
import numpy as np
from scipy.optimize import linprog
a, l = 10, 5
C = np.array([[2, 6, 20, 11], [12, 7, 4, 10], [8, 14, 16, 11]])
s, d = [a + 10, a + l + 10, 5], [a + 5, 10, l + 5, a + l]
A = [np.eye(3)[i].repeat(4) for i in range(3)] + [np.tile(np.eye(4)[j], 3) for j in range(4)]
print(linprog(C.ravel(), A_eq=A, b_eq=s + d).fun)  # 290.0
```

### Sources
- [Wikipedia: Transportation theory](https://en.wikipedia.org/wiki/Transportation_theory_(mathematics))
- [NPTEL: Operations research](https://nptel.ac.in/courses/111107128)

## Q25 | msq | Linear programming · maximising over regions | c;d | m=1 neg=0 part=MA
Let $S_1 = \{x \in \mathbb{R}^2 : 2x_1 + x_2 \le 4,\ x_1 + 2x_2 \le 5,\ x_1, x_2 \ge 0\}$ and $S_2 = \{x \in \mathbb{R}^2 : 2x_1 - x_2 \le 5,\ x_1 + 2x_2 \le 5,\ x_1, x_2 \ge 0\}$. Which are true?
- The maximum of $x_1 + x_2$ over $S_2$ is 3
- The maximum of $x_1 + x_2$ over $S_2 \setminus S_1$ is 5
- The maximum of $x_1 + x_2$ over $S_1 \cap S_2$ is 3
- The maximum of $x_1 + x_2$ over $S_1 \cup S_2$ is 4

### Method 1: Shortcut, check the corner points
1. $S_2$ has corners $(0,0)$, $(2.5, 0)$, $(3, 1)$ (where $2x_1 - x_2 = 5$ meets $x_1 + 2x_2 = 5$) and $(0, 2.5)$. The best is $(3, 1)$ with value 4, so (a) is false.
2. $S_1$ has corners $(0,0)$, $(2,0)$, $(1,2)$, $(0,2.5)$; the best is $(1,2)$ with value 3. $S_1 \subseteq S_2$ here (on $S_1$, $2x_1 - x_2 \le 4 \le 5$), so $S_1 \cap S_2 = S_1$ and its maximum is 3: (c) is true.
3. $S_1 \cup S_2 = S_2$, maximum 4: (d) is true. **Answer (c), (d).**
4. On $S_2 \setminus S_1$ the value never exceeds the maximum over $S_2$, which is 4, so 5 in (b) is impossible.

### Check it by computer
```python
from scipy.optimize import linprog
def best(rows):
    r = linprog([-1, -1], A_ub=[q[:2] for q in rows], b_ub=[q[2] for q in rows], bounds=[(0, None)] * 2)
    return -r.fun
S1, S2 = [[2, 1, 4], [1, 2, 5]], [[2, -1, 5], [1, 2, 5]]
print(best(S2), best(S1 + S2), best(S1))  # 4.0 3.0 3.0
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Wikipedia: Linear programming](https://en.wikipedia.org/wiki/Linear_programming)

## Q26 | msq | Calculus · iterated and double limits | b | m=1 neg=0 part=MA
Let $f(x, y) = \dfrac{x^2 - y^2}{x^2 + y^2} + x\sin\left(\dfrac{1}{x^2 + y^2}\right)$ for $(x, y) \ne (0, 0)$. S1: $\lim_{x \to 0}\lim_{y \to 0} f(x, y)$ exists. S2: $\lim_{y \to 0}\lim_{x \to 0} f(x, y)$ exists. S3: $\lim_{(x,y) \to (0,0)} f(x, y)$ exists. Which are correct?
- S2 and S3 are true, S1 is false
- S1 and S2 are true, S3 is false
- S1 and S3 are true, S2 is false
- S1, S2 and S3 are all true

### Method 1: Shortcut, the second term always dies; the first depends on direction
1. $\left|x\sin\frac{1}{x^2+y^2}\right| \le |x|$, so the second term tends to 0 in every sense.
2. S1: for fixed $x \ne 0$, letting $y \to 0$ gives $1 + x\sin(1/x^2)$, and then $x \to 0$ gives 1. Exists.
3. S2: for fixed $y \ne 0$, letting $x \to 0$ gives $-1 + 0$, and then $y \to 0$ gives $-1$. Exists.
4. S3: along $y = mx$ the first term is $\frac{1 - m^2}{1 + m^2}$, which changes with $m$. No double limit. **Answer (b).**
5. Two iterated limits that both exist but differ already prove that the double limit cannot exist, which rules out (a), (c) and (d).

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Wikipedia: Iterated limit](https://en.wikipedia.org/wiki/Iterated_limit)

## Q27 | num | Linear algebra · minimal polynomial | 96 | m=1 neg=0 part=MA hint="Type an integer."
$M$ is a real $7 \times 7$ matrix with characteristic polynomial $(x - 1)^\alpha (x - 2)^\beta (x - 3)^2$, where $\alpha > \beta$, and $\operatorname{rank}(M - I) = \operatorname{rank}(M - 2I) = \operatorname{rank}(M - 3I) = 5$. If $m_M$ is the minimal polynomial of $M$, find $m_M(5)$.

### Method 1: Shortcut, ranks give the number of Jordan blocks
1. Each nullity is $7 - 5 = 2$, so each eigenvalue has exactly 2 Jordan blocks. In particular $\beta \ge 2$.
2. $\alpha + \beta = 5$ with $\alpha > \beta \ge 2$ forces $\alpha = 3$, $\beta = 2$.
3. Eigenvalue 1: size 3 in 2 blocks, so blocks 2 and 1, giving the factor $(x - 1)^2$. Eigenvalues 2 and 3: size 2 in 2 blocks, so two $1 \times 1$ blocks each, giving $(x - 2)$ and $(x - 3)$.
4. $m_M(x) = (x - 1)^2(x - 2)(x - 3)$, and $m_M(5) = 16 \cdot 3 \cdot 2 = 96$. **Answer 96.**

### Check it by computer
```python
import sympy as sp
J = sp.diag(sp.Matrix([[1, 1], [0, 1]]), 1, 2, 2, 3, 3)
x = sp.symbols('x')
print([7 - (J - k * sp.eye(7)).rank() for k in (1, 2, 3)])        # nullities 2 2 2
print(((J - sp.eye(7))**2 * (J - 2 * sp.eye(7)) * (J - 3 * sp.eye(7))).is_zero_matrix, 4**2 * 3 * 2)
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Wikipedia: Jordan normal form](https://en.wikipedia.org/wiki/Jordan_normal_form)

## Q28 | num | Differential equations · Legendre polynomials | 66 | m=1 neg=0 part=MA hint="Type an integer."
$y = P_n(x)$ is the unique polynomial of degree $n$ solving $(1 - x^2)y'' - 2xy' + n(n + 1)y = 0$ with $y(1) = 1$. Find $P_{11}'(1)$.

### Method 1: Shortcut, put $x = 1$ into the equation
1. At $x = 1$ the $y''$ term drops out: $-2P_n'(1) + n(n + 1)P_n(1) = 0$.
2. So $P_n'(1) = \dfrac{n(n + 1)}{2}$, and for $n = 11$: $\dfrac{11 \cdot 12}{2} = 66$. **Answer 66.**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
print(sp.diff(sp.legendre(11, x), x).subs(x, 1))  # 66
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Wikipedia: Legendre polynomials](https://en.wikipedia.org/wiki/Legendre_polynomials)

## Q29 | num | Calculus · directional derivative along a curve | 2 | m=1 neg=0 part=MA hint="Type an integer."
The surfaces $2x^2 + 3y^2 - z^2 = 3$ and $x^2 + y^2 = z^2$ meet in a curve through $P(1, 1, \sqrt2)$. Let $\hat a$ be a unit tangent vector to that curve at $P$. Find the absolute value of the directional derivative of $f(x, y, z) = x^2 + 2y^2 - 2\sqrt{11}\,z$ at $P$ along $\hat a$.

### Method 1: Shortcut, the tangent is the cross product of the two normals
1. Normals at $P$: $\nabla(2x^2 + 3y^2 - z^2) = (4, 6, -2\sqrt2)$ and $\nabla(x^2 + y^2 - z^2) = (2, 2, -2\sqrt2)$.
2. Their cross product is $(6(-2\sqrt2) + 4\sqrt2,\ -4\sqrt2 + 8\sqrt2,\ 8 - 12) = (-8\sqrt2,\ 4\sqrt2,\ -4)$, of length $\sqrt{128 + 32 + 16} = \sqrt{176} = 4\sqrt{11}$. This vector is tangent to both surfaces, hence to the curve.
3. $\nabla f(P) = (2, 4, -2\sqrt{11})$. Its dot product with the tangent vector is $-16\sqrt2 + 16\sqrt2 + 8\sqrt{11} = 8\sqrt{11}$.
4. Divide by the length: $\dfrac{8\sqrt{11}}{4\sqrt{11}} = 2$. The sign depends on which way $\hat a$ points, which is why the question asks for the absolute value. **Answer 2.**

### Check it by computer
```python
import sympy as sp
x, y, z = sp.symbols('x y z')
P = {x: 1, y: 1, z: sp.sqrt(2)}
grad = lambda h: sp.Matrix([h.diff(v) for v in (x, y, z)]).subs(P)
t = grad(2*x**2 + 3*y**2 - z**2).cross(grad(x**2 + y**2 - z**2))
print(t.T, sp.simplify(abs(grad(x**2 + 2*y**2 - 2*sp.sqrt(11)*z).dot(t)) / t.norm()))  # 2
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Wikipedia: Directional derivative](https://en.wikipedia.org/wiki/Directional_derivative)

## Q30 | num | Calculus · volume of intersecting cylinders | 42.50..42.70 | m=1 neg=0 part=MA hint="Round off to two decimal places."
Find the volume of the solid common to the cylinders $x^2 + y^2 \le 4$ and $x^2 + z^2 \le 4$.

### Method 1: Shortcut, square cross-sections
1. At a fixed $x \in [-2, 2]$, the first cylinder gives $|y| \le \sqrt{4 - x^2}$ and the second $|z| \le \sqrt{4 - x^2}$: a square of side $2\sqrt{4 - x^2}$, area $4(4 - x^2)$.
2. Volume $= \int_{-2}^{2} 4(4 - x^2)\,dx = 4\left(16 - \frac{16}{3}\right) = \frac{128}{3} \approx 42.67$. **Answer about 42.67.**
3. This is the Steinmetz solid, whose volume is $\frac{16}{3}r^3$; with $r = 2$ it gives the same $\frac{128}{3}$.

### Check it by computer
```python
from scipy.integrate import quad
print(round(quad(lambda x: 4 * (4 - x**2), -2, 2)[0], 4))  # 42.6667
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Wikipedia: Steinmetz solid](https://en.wikipedia.org/wiki/Steinmetz_solid)

## Q31 | num | Differential equations · bounded solutions | 2 | m=1 neg=0 part=MA hint="Type an integer."
Let $W$ be the real vector space of all bounded real solutions of $y'''' + 2y'' + y = 0$ on $\mathbb{R}$. Find $\dim W$.

### Method 1: Shortcut, repeated imaginary roots bring a factor $x$
1. The auxiliary equation is $m^4 + 2m^2 + 1 = (m^2 + 1)^2 = 0$, with roots $\pm i$, each twice.
2. General solution: $y = (c_1 + c_2 x)\cos x + (c_3 + c_4 x)\sin x$.
3. The terms $x\cos x$ and $x\sin x$ are unbounded, and no combination of them stays bounded, so bounded means $c_2 = c_4 = 0$.
4. $W = \operatorname{span}\{\cos x, \sin x\}$, of dimension 2. **Answer 2.**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x'); y = sp.Function('y')
print(sp.dsolve(y(x).diff(x, 4) + 2 * y(x).diff(x, 2) + y(x)))
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Paul's Online Notes: repeated complex roots](https://tutorial.math.lamar.edu/Classes/DE/HOHigherOrder.aspx)

## Q32 | num | Vector calculus · Stokes' theorem | 18 | m=1 neg=0 part=MA hint="Type an integer."
Let $\vec F = (y - z)\hat i + (z - x)\hat j + (x - y)\hat k$, and let $S$ be the part of the sphere $x^2 + y^2 + (z - 1)^2 = 9$ with $1 \le z \le 4$, with outward unit normal $\hat n$. Find $\dfrac{1}{\pi}\left|\iint_S (\nabla \times \vec F)\cdot \hat n \, dS\right|$.

### Method 1: Shortcut, swap the dome for the flat disc
1. $\nabla \times \vec F = (-1 - 1,\ -1 - 1,\ -1 - 1) = (-2, -2, -2)$, a constant vector.
2. $S$ is the upper half of a sphere of radius 3 centred at $(0, 0, 1)$; its edge is the circle $x^2 + y^2 = 9$ in the plane $z = 1$.
3. By Stokes' theorem the flux of a curl depends only on the edge, so we may use the flat disc of radius 3 with normal $\hat k$: flux $= -2 \times 9\pi = -18\pi$.
4. $\frac{1}{\pi}|{-18\pi}| = 18$. **Answer 18.**

### Check it by computer
```python
import sympy as sp
th, ph = sp.symbols('theta phi')
r = sp.Matrix([3 * sp.sin(ph) * sp.cos(th), 3 * sp.sin(ph) * sp.sin(th), 1 + 3 * sp.cos(ph)])
n = r.diff(ph).cross(r.diff(th))                       # outward on the upper hemisphere
flux = sp.integrate(sp.Matrix([-2, -2, -2]).dot(n), (ph, 0, sp.pi / 2), (th, 0, 2 * sp.pi))
print(sp.simplify(flux / sp.pi))                       # -18
```

### Sources
- [Wikipedia: Stokes' theorem](https://en.wikipedia.org/wiki/Stokes%27_theorem)
- [MIT OCW 18.02: Stokes' theorem](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/)

## Q33 | num | Complex analysis · residues | 2 | m=1 neg=0 part=MA hint="Type an integer."
Let $C$ be the square $|x| + |y| = 1$ in the $z = x + iy$ plane, positively oriented, and $I = \dfrac{1}{2\pi i}\oint_C \dfrac{\sin z}{1 - \cos(z^3)}\,dz$. Find $120\,I$.

### Method 1: Shortcut, only the pole at 0 is inside
1. $1 - \cos(z^3) = 0$ when $z^3 = 2k\pi$. For $k \ne 0$, $|z| = (2|k|\pi)^{1/3} \ge 1.84$, outside the square (which lies in $|z| \le 1$). Only $z = 0$ is inside.
2. Near 0: $1 - \cos(z^3) = \frac{z^6}{2}\left(1 - \frac{z^6}{12} + \dots\right)$, so the integrand is $\frac{2\sin z}{z^6}\left(1 + \frac{z^6}{12} + \dots\right)$.
3. The residue is the coefficient of $z^5$ in $2\sin z\,(1 + z^6/12 + \dots)$; the $z^6$ correction is too high to matter, and the $z^5$ coefficient of $\sin z$ is $\frac{1}{120}$. So $I = \frac{2}{120}$.
4. $120\,I = 2$. **Answer 2.**

### Check it by computer
```python
import sympy as sp
z = sp.symbols('z')
print(120 * sp.residue(sp.sin(z) / (1 - sp.cos(z**3)), z, 0))  # 2
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Wikipedia: Residue theorem](https://en.wikipedia.org/wiki/Residue_theorem)

## Q34 | num | Numerical analysis · quadrature with derivatives | 20 | m=1 neg=0 part=MA hint="Type an integer."
Real numbers $\alpha, \beta, \gamma, \delta$ make $\int_{-1}^{1} f(x)\,dx = \alpha f(-1) + \beta f(1) + \gamma f'(-1) + \delta f'(1)$ exact for all polynomials of degree at most 3. Find $9(\alpha^2 + \beta^2 + \gamma^2 + \delta^2)$.

### Method 1: Shortcut, use symmetry, then two test polynomials
1. The interval is symmetric, so $\beta = \alpha$ and $\delta = -\gamma$ (reflecting $x \to -x$ turns $f'(1)$ into $-f'(-1)$).
2. $f = 1$: $2 = 2\alpha$, so $\alpha = \beta = 1$.
3. $f = x^2$: $\frac23 = \alpha + \beta + \gamma(-2) + \delta(2) = 2 - 4\gamma$, so $\gamma = \frac13$ and $\delta = -\frac13$. ($f = x$ and $f = x^3$ hold automatically by symmetry.)
4. $9\left(1 + 1 + \frac19 + \frac19\right) = 18 + 2 = 20$. **Answer 20.**

### Check it by computer
```python
import sympy as sp
x, a, b, c, d = sp.symbols('x a b c d')
eqs = [sp.integrate(f, (x, -1, 1)) - (a*f.subs(x, -1) + b*f.subs(x, 1) + c*f.diff(x).subs(x, -1) + d*f.diff(x).subs(x, 1))
       for f in (sp.Integer(1), x, x**2, x**3)]
r = sp.solve(eqs, [a, b, c, d]); print(r, 9 * sum(v**2 for v in r.values()))  # 20
```

### Sources
- [Wikipedia: Hermite interpolation](https://en.wikipedia.org/wiki/Hermite_interpolation)
- [Wikipedia: Numerical integration](https://en.wikipedia.org/wiki/Numerical_integration)

## Q35 | num | Numerical analysis · Euler's method | 1 | m=1 neg=0 part=MA hint="Type an integer."
For $y' = \sin(\pi(x + y))$, $y(0) = 0$, use Euler's method with step $h = 0.5$ to approximate $y(1)$ and $y(1.5)$. Find the approximation of $y(1.5) + 2y(1)$.

### Method 1: Shortcut, three short steps
1. $y_1 = y(0.5) \approx 0 + 0.5\sin(\pi \cdot 0) = 0$.
2. $y_2 = y(1) \approx 0 + 0.5\sin(\pi \cdot 0.5) = 0.5$.
3. $y_3 = y(1.5) \approx 0.5 + 0.5\sin(\pi \cdot 1.5) = 0.5 - 0.5 = 0$.
4. $y(1.5) + 2y(1) \approx 0 + 1 = 1$. **Answer 1.**

### Check it by computer
```python
import math
x, y, h, ys = 0.0, 0.0, 0.5, {}
for _ in range(3):
    y += h * math.sin(math.pi * (x + y)); x += h; ys[x] = y
print(round(ys[1.5] + 2 * ys[1.0], 10))  # 1.0
```

### Sources
- [Wikipedia: Euler method](https://en.wikipedia.org/wiki/Euler_method)
- [Lesson: Differential equations](/lessons/differential-equations)

## Q36 | mcq | Numerical analysis · Jacobi iteration | c | m=2 neg=0.66 part=MA
$A = [a_{ij}]$ is a real $3 \times 3$ matrix with non-zero diagonal, $D = \operatorname{diag}(a_{11}, a_{22}, a_{33})$, $D^{-1}A = \begin{pmatrix}1 & 1 & -2\\3 & 1 & 2\\1 & 1 & 1\end{pmatrix}$ and $D^{-1}b = (4, 4, 1)^T$. For the Jacobi method on $Ax = b$: S1: starting from $x_0 = (1, 1, 1)^T$, one step gives $x_1 = (5, -1, -1)^T$. S2: the iteration diverges for some starting vector. Which is correct?
- S1 is true and S2 is false
- S2 is true and S1 is false
- Both S1 and S2 are true
- Neither S1 nor S2 is true

### Method 1: Shortcut, write the iteration with $D^{-1}A$ directly
1. Jacobi: $x_{k+1} = D^{-1}b - (D^{-1}A - I)x_k$, with $D^{-1}A - I = \begin{pmatrix}0 & 1 & -2\\3 & 0 & 2\\1 & 1 & 0\end{pmatrix}$.
2. $(D^{-1}A - I)(1, 1, 1)^T = (-1, 5, 2)^T$, so $x_1 = (4 + 1,\ 4 - 5,\ 1 - 2) = (5, -1, -1)$. S1 is true.
3. The iteration matrix $G = -(D^{-1}A - I)$ has spectral radius about 2.20 > 1, so for a start whose error has a component along the dominant eigenvector, the error grows without bound. S2 is true. **Answer (c).**
4. A quick sign that convergence is not guaranteed: the matrix is not diagonally dominant (row 2 has $|3| + |2| > 1$), although that alone would not prove divergence.

### Check it by computer
```python
import numpy as np
N = np.array([[0, 1, -2], [3, 0, 2], [1, 1, 0]])
print(np.array([4, 4, 1]) - N @ np.ones(3), max(abs(np.linalg.eigvals(N))))  # [ 5 -1 -1] 2.1958
```

### Sources
- [Lesson: LU decomposition](/lessons/lu-decomposition)
- [Wikipedia: Jacobi method](https://en.wikipedia.org/wiki/Jacobi_method)

## Q37 | mcq | Differential equations · Cauchy–Euler equation | b | m=2 neg=0.66 part=MA
$y(x)$ solves $x^2y'' + 7xy' + 9y = x^{-3}\ln x$ for $x > 0$, with $y(1) = 0$ and $y'(1) = 0$. Find $y(e)$.
- $\frac13 e^{-3}$
- $\frac16 e^{-3}$
- $\frac23 e^{-3}$
- $\frac12 e^{-3}$

### Method 1: Shortcut, substitute $x = e^t$
1. With $x = e^t$ and $D = d/dt$: $D(D - 1) + 7D + 9 = (D + 3)^2$, so $(D + 3)^2 y = t\,e^{-3t}$.
2. Write $y = w\,e^{-3t}$: then $(D + 3)^2 y = w''e^{-3t}$, so $w'' = t$ and $w = \frac{t^3}{6} + c_1 + c_2 t$.
3. $x = 1$ is $t = 0$, and $y'(1) = 0$ means $dy/dt = 0$ at $t = 0$. These give $c_1 = 0$ and then $c_2 = 0$.
4. $y = \frac{t^3}{6}e^{-3t}$, and $x = e$ is $t = 1$: $y(e) = \frac16 e^{-3}$. **Answer (b).**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x', positive=True); y = sp.Function('y')
sol = sp.dsolve(x**2 * y(x).diff(x, 2) + 7 * x * y(x).diff(x) + 9 * y(x) - sp.log(x) / x**3, y(x),
                ics={y(1): 0, y(x).diff(x).subs(x, 1): 0})
print(sp.simplify(sol.rhs.subs(x, sp.E)))  # exp(-3)/6
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Wikipedia: Cauchy–Euler equation](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Euler_equation)

## Q38 | mcq | Differential equations · Abel's formula | b | m=2 neg=0.66 part=MA
$y_1, y_2$ are solutions of $(1 + x^2)y'' - xy' + (\cos^2 x)\,y = 0$ with $y_1(0) = 3$, $y_1'(0) = -1$, $y_2(0) = -5$, $y_2'(0) = 2$. With $W = y_1y_2' - y_2y_1'$, find $W(\tfrac12)$.
- $\frac{\sqrt5}{4}$
- $\frac{\sqrt5}{2}$
- $\frac{2}{\sqrt5}$
- $\frac{4}{\sqrt5}$

### Method 1: Shortcut, Abel's formula needs only the $y'$ coefficient
1. In standard form $y'' + p(x)y' + q(x)y = 0$, $p(x) = -\dfrac{x}{1 + x^2}$. Abel: $W(x) = W(0)\exp\left(-\int_0^x p\right) = W(0)\sqrt{1 + x^2}$.
2. $W(0) = 3 \cdot 2 - (-5)(-1) = 6 - 5 = 1$.
3. $W(\tfrac12) = \sqrt{1 + \tfrac14} = \dfrac{\sqrt5}{2}$. **Answer (b).**
4. Option (c) is what a sign slip in the exponent gives, $1/\sqrt{1 + x^2}$; the $\cos^2 x$ term never enters.

### Check it by computer
```python
import numpy as np
from scipy.integrate import solve_ivp
f = lambda x, u: [u[1], (x * u[1] - np.cos(x)**2 * u[0]) / (1 + x**2), u[3], (x * u[3] - np.cos(x)**2 * u[2]) / (1 + x**2)]
s = solve_ivp(f, [0, 0.5], [3, -1, -5, 2], rtol=1e-11, atol=1e-12).y[:, -1]
print(s[0] * s[3] - s[2] * s[1], np.sqrt(5) / 2)  # both 1.118034
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [Wikipedia: Abel's identity](https://en.wikipedia.org/wiki/Abel%27s_identity)

## Q39 | mcq | Calculus · constrained extremum | b | m=2 neg=0.66 part=MA
$C$ is the curve where the cone $z^2 = x^2 + y^2$ meets the plane $4x + z = 7$. Let $P$ be the point of $C$ nearest the $xy$-plane. Find the distance of $P$ from the origin.
- $\frac75$
- $\frac{7\sqrt2}{5}$
- $\frac{14}{5}$
- $\frac{14\sqrt2}{5}$

### Method 1: Shortcut, minimise $|z|$ along the curve
1. On the plane $z = 7 - 4x$; on the cone $y^2 = z^2 - x^2 = 15x^2 - 56x + 49 \ge 0$, which holds only for $x \le \frac75$ or $x \ge \frac73$.
2. For $x \le \frac75$, $z = 7 - 4x \ge \frac75$; for $x \ge \frac73$, $z \le -\frac73$. The smallest $|z|$ is $\frac75$, at $x = \frac75$, $y = 0$.
3. On the cone, the distance from the origin is $\sqrt{x^2 + y^2 + z^2} = \sqrt{2}\,|z| = \frac{7\sqrt2}{5}$. **Answer (b).**
4. Option (a) gives only the height $|z|$, not the distance from the origin.

### Check it by computer
```python
import numpy as np
x = np.linspace(-5, 5, 2_000_001); x = x[15 * x**2 - 56 * x + 49 >= 0]
z = 7 - 4 * x; i = np.argmin(abs(z))
print(x[i], z[i], np.sqrt(2) * abs(z[i]), 7 * np.sqrt(2) / 5)  # 1.4 1.4 1.9799 1.9799
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Wikipedia: Conic section](https://en.wikipedia.org/wiki/Conic_section)

## Q40 | mcq | Partial differential equations · wave equation | c | m=2 neg=0.66 part=MA
$u(x, t)$ solves $u_{tt} = 9u_{xx}$ for $x \in \mathbb{R}$, $t > 0$, with $u(x, 0) = e^x$ and $u_t(x, 0) = \sin x$. Find $u(\pi/2, \pi/6)$.
- $\frac12\left(e^\pi - \frac13\right)$
- $\frac12\left(e^\pi + \frac13\right)$
- $\frac12\left(e^\pi + \frac53\right)$
- $\frac12\left(e^\pi - \frac53\right)$

### Method 1: Shortcut, d'Alembert's formula with $c = 3$
1. $u(x, t) = \frac12\left[e^{x + 3t} + e^{x - 3t}\right] + \frac16\int_{x - 3t}^{x + 3t}\sin s\,ds$.
2. At $x = \frac\pi2$, $t = \frac\pi6$: $x + 3t = \pi$ and $x - 3t = 0$.
3. $u = \frac12(e^\pi + 1) + \frac16(\cos 0 - \cos\pi) = \frac12(e^\pi + 1) + \frac13 = \frac12\left(e^\pi + \frac53\right)$. **Answer (c).**
4. (b) drops the "+1" from $e^0$, and (a), (d) get the sign of the integral wrong.

### Check it by computer
```python
import sympy as sp
x, t, s = sp.symbols('x t s')
u = (sp.exp(x + 3*t) + sp.exp(x - 3*t)) / 2 + sp.integrate(sp.sin(s), (s, x - 3*t, x + 3*t)) / 6
print(sp.simplify(u.diff(t, 2) - 9 * u.diff(x, 2)), sp.simplify(u.subs({x: sp.pi/2, t: sp.pi/6})))
```

### Sources
- [Wikipedia: d'Alembert's formula](https://en.wikipedia.org/wiki/D%27Alembert%27s_formula)
- [MIT OCW 18.303: Linear PDEs](https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/)

## Q41 | mcq | Complex analysis · Möbius transformations | a | m=2 neg=0.66 part=MA
$T$ is the Möbius transformation with $T(0) = -3$, $T(\tfrac12) = \infty$ and $T(1) = 2$. $T$ maps the circle with centre 1 and radius $k$ onto the line $\alpha x + \beta y + \gamma = 0$. Find $\dfrac{2k(\alpha + \beta) + \gamma}{\alpha + \beta - 2k\gamma}$.
- $\frac17$
- $\frac27$
- $\frac13$
- $\frac23$

### Method 1: Shortcut, a circle goes to a line only if it passes through the pole
1. $T$ sends $\tfrac12$ to $\infty$, so a circle maps to a line exactly when it passes through $\tfrac12$. The circle centred at 1 must have $k = \tfrac12$.
2. With a pole at $\tfrac12$: $T(z) = \dfrac{az + b}{2z - 1}$. $T(0) = -b = -3$ gives $b = 3$; $T(1) = a + 3 = 2$ gives $a = -1$. So $T(z) = \dfrac{3 - z}{2z - 1}$.
3. Images of three points of the circle: $T(\tfrac32) = \tfrac34$, $T(1 + \tfrac{i}{2}) = \tfrac34 - \tfrac54 i$, $T(1 - \tfrac{i}{2}) = \tfrac34 + \tfrac54 i$. They lie on the line $x = \tfrac34$, that is $4x + 0y - 3 = 0$.
4. With $\alpha = 4$, $\beta = 0$, $\gamma = -3$, $k = \tfrac12$: $\dfrac{(4 + 0) - 3}{(4 + 0) + 3} = \dfrac17$. The ratio does not change if the line's equation is scaled. **Answer (a).**

### Check it by computer
```python
import sympy as sp
T = lambda w: (3 - w) / (2 * w - 1)
print([T(0), T(1)], [sp.simplify(T(1 + sp.exp(sp.I * th) / 2)) for th in (0, sp.pi / 2, -sp.pi / 2)])
al, be, ga, k = 4, 0, -3, sp.Rational(1, 2)
print((2 * k * (al + be) + ga) / (al + be - 2 * k * ga))  # 1/7
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Wikipedia: Möbius transformation](https://en.wikipedia.org/wiki/M%C3%B6bius_transformation)

## Q42 | mcq | Complex analysis · conformal maps of the half-plane | d | m=2 neg=0.66 part=MA
Let $U$ be the upper half-plane, $D$ the open unit disc, and $S$ the set of bijective analytic maps $f : U \to D$ with $f(i) = 0$. Find $\sup_{f \in S}|f(4i)|$.
- 0
- $\frac14$
- $\frac12$
- $\frac35$

### Method 1: Shortcut, all such maps differ by a rotation
1. Every conformal bijection $U \to D$ sending $i$ to 0 has the form $f(z) = e^{i\theta}\dfrac{z - i}{z + i}$.
2. So $|f(4i)| = \left|\dfrac{3i}{5i}\right| = \dfrac35$ for every $f \in S$, and the supremum is $\frac35$. **Answer (d).**
3. Option (a) would need $f(4i) = 0 = f(i)$, impossible for an injective map.

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Wikipedia: Cayley transform](https://en.wikipedia.org/wiki/Cayley_transform)

## Q43 | mcq | Complex analysis · analytic powers | c | m=2 neg=0.66 part=MA
$\Omega \subseteq \mathbb{C}$ is a non-empty connected open set and $f : \Omega \to \mathbb{C}$ is not constant. S1: if $f$ is continuous and $f^2$ is analytic, then $f$ is analytic. S2: if $f^2$ and $f^3$ are analytic, then $f$ is analytic. Which is correct?
- S1 is true and S2 is false
- S2 is true and S1 is false
- Both S1 and S2 are true
- Neither S1 nor S2 is true

### Method 1: Shortcut, work away from the zeros, then remove them
1. In both cases $g = f^2$ is analytic and not constant (if $f^2 \equiv c$, then in S1 a continuous $f$ with $f = \pm\sqrt c$ on a connected set is constant; in S2 $f^3 = cf$, and $c \ne 0$ makes $f = f^3/c$ analytic and so constant). So the zeros of $g$ are isolated.
2. S1: near a point where $g \ne 0$, $g$ has an analytic square root $h$, and $f/h$ is continuous with values in $\{1, -1\}$, hence locally constant. So $f = \pm h$ is analytic there. At the isolated zeros $f$ is continuous, hence bounded nearby, so Riemann's theorem removes them: $f$ is analytic. S1 is true.
3. S2: where $f^2 \ne 0$, $f = f^3/f^2$ is analytic. Near a zero $z_0$ of $f^2$, $|f| = |f^2|^{1/2}$ is bounded and tends to 0, so the singularity is removable and the extension equals $f(z_0) = 0$. S2 is true. **Answer (c).**
4. The classic counterexample $\bar z$ fails both hypotheses ($\bar z^2$ is not analytic), so it does not break either statement.

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Wikipedia: Removable singularity](https://en.wikipedia.org/wiki/Removable_singularity)

## Q44 | mcq | Topology · quotient spaces | a | m=2 neg=0.66 part=MA
On the unit sphere $S \subset \mathbb{R}^3$, call two points equivalent when their third coordinates are equal. The quotient $X = S/\!\sim$ with the quotient topology is homeomorphic to:
- the interval $[-1, 1]$
- the circle $x_1^2 + x_2^2 = 1$
- the closed disc $x_1^2 + x_2^2 \le 1$
- the cylinder $x_1^2 + x_2^2 = 1$, $-1 \le x_3 \le 1$

### Method 1: Shortcut, each class is a horizontal slice, labelled by its height
1. The class of a point is the circle of latitude at height $x_3$ (a single point at the poles), so classes correspond one-to-one with $x_3 \in [-1, 1]$.
2. The map $h : S \to [-1, 1]$, $h(x) = x_3$, is continuous, onto and constant exactly on the classes, so it induces a continuous bijection $X \to [-1, 1]$.
3. $X$ is compact (image of the compact sphere) and $[-1, 1]$ is Hausdorff, so this bijection is a homeomorphism. **Answer (a).**
4. Each circle of latitude collapses to one point, so nothing two-dimensional (disc, cylinder) or loop-shaped (circle) survives.

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Wikipedia: Quotient space (topology)](https://en.wikipedia.org/wiki/Quotient_space_(topology))

## Q45 | mcq | Functional analysis · density of polynomials | c | m=2 neg=0.66 part=MA
Let $X = C[-1, 1]$ with the sup norm and $Y = C[-1, 1]$ with $\|f\|_2 = \left(\int_{-1}^{1}|f|^2\right)^{1/2}$. Let $W$ be the real linear span of all Legendre polynomials. Which is correct?
- $W$ is dense in $X$ but not in $Y$
- $W$ is dense in $Y$ but not in $X$
- $W$ is dense in both $X$ and $Y$
- $W$ is dense in neither $X$ nor $Y$

### Method 1: Shortcut, $W$ is just all polynomials
1. $P_n$ has degree exactly $n$, so $P_0, \dots, P_n$ span all polynomials of degree at most $n$. $W$ is the space of all polynomials.
2. Weierstrass: polynomials are dense in $C[-1, 1]$ for the sup norm, so $W$ is dense in $X$.
3. $\|f\|_2 \le \sqrt2\,\|f\|_\infty$, so sup-norm approximation is also $L^2$ approximation: $W$ is dense in $Y$. **Answer (c).**

### Sources
- [Lesson: Uniform convergence](/lessons/uniform-convergence)
- [Wikipedia: Stone–Weierstrass theorem](https://en.wikipedia.org/wiki/Stone%E2%80%93Weierstrass_theorem)

## Q46 | mcq | Topology · relative openness | b | m=2 neg=0.66 part=MA
$X = \mathbb{R}$ and $Y = [0, 1]$, both with the usual distance $|x - y|$. Is $[0, \tfrac14)$ open?
- open in $X$ but not in $Y$
- open in $Y$ but not in $X$
- open in both $X$ and $Y$
- open in neither $X$ nor $Y$

### Method 1: Shortcut, look at the point 0
1. In $Y$, the ball of radius $\tfrac14$ around 0 is $\{y \in [0, 1] : |y| < \tfrac14\} = [0, \tfrac14)$, so the set is a ball of $Y$ and hence open in $Y$ (it is $(-\tfrac14, \tfrac14) \cap Y$).
2. In $X$, every interval around 0 contains negative numbers, which are not in the set, so it is not open in $\mathbb{R}$. **Answer (b).**

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Wikipedia: Subspace topology](https://en.wikipedia.org/wiki/Subspace_topology)

## Q47 | mcq | Field theory · algebraic closure of a finite field | c | m=2 neg=0.66 part=MA
$K$ is an algebraically closed field containing a finite field $F$, and $L$ is the set of elements of $K$ that are algebraic over $F$. S1: $L$ is algebraically closed. S2: $L$ is infinite. Which is correct?
- S1 is true and S2 is false
- S2 is true and S1 is false
- Both S1 and S2 are true
- Neither S1 nor S2 is true

### Method 1: Shortcut, $L$ is the algebraic closure of $F$ inside $K$
1. $L$ is a field, and any root in $K$ of a polynomial with coefficients in $L$ is algebraic over $L$, hence over $F$, hence in $L$. Since $K$ is algebraically closed, every such polynomial has its roots in $K$, so they lie in $L$: S1 is true.
2. No finite field is algebraically closed: if $L = \{a_1, \dots, a_n\}$, the polynomial $(x - a_1)\cdots(x - a_n) + 1$ has no root in $L$. So $L$ is infinite: S2 is true. **Answer (c).**

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Wikipedia: Algebraic closure](https://en.wikipedia.org/wiki/Algebraic_closure)

## Q48 | msq | Linear algebra · the map $X \mapsto AXB$ | a;b | m=2 neg=0 part=MA
$T : M_2(\mathbb{R}) \to M_2(\mathbb{R})$, $T(X) = AXB$ with $A = \begin{pmatrix}1 & -2\\1 & 4\end{pmatrix}$ and $B = \begin{pmatrix}6 & 5\\-2 & -1\end{pmatrix}$. $P$ is the matrix of $T$ in the standard basis. Which are true?
- $P$ is invertible
- $\operatorname{tr}(P) = 25$
- $\operatorname{rank}(P^2 - 4I_4) = 4$
- $\operatorname{nullity}(P - 2I_4) = 0$

### Method 1: Shortcut, eigenvalues of a Kronecker product
1. $P$ is a Kronecker product of $A$ and $B^T$ (in some order), so its eigenvalues are all products $\lambda_i\mu_j$.
2. $A$: trace 5, determinant 6, eigenvalues 2 and 3. $B$: trace 5, determinant 4, eigenvalues 1 and 4. Products: 2, 8, 3, 12.
3. No zero eigenvalue, so $P$ is invertible; $\operatorname{tr}P = 2 + 8 + 3 + 12 = 25 = \operatorname{tr}A \cdot \operatorname{tr}B$. (a) and (b) are true.
4. $A$ and $B$ are diagonalisable, so $P$ is too. $P^2$ has eigenvalues 4, 64, 9, 144, so $P^2 - 4I$ has a one-dimensional kernel and rank 3: (c) is false. $P - 2I$ has nullity 1: (d) is false. **Answer (a), (b).**

### Check it by computer
```python
import numpy as np
A = np.array([[1, -2], [1, 4]]); B = np.array([[6, 5], [-2, -1]])
P = np.column_stack([(A @ E.reshape(2, 2) @ B).ravel() for E in np.eye(4)])
I = np.eye(4)
print(round(np.linalg.det(P)), np.trace(P), np.linalg.matrix_rank(P @ P - 4 * I), 4 - np.linalg.matrix_rank(P - 2 * I))
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Wikipedia: Kronecker product](https://en.wikipedia.org/wiki/Kronecker_product)

## Q49 | msq | Linear programming · basis inverse and duality | a;c | m=2 neg=0 part=MA
Maximise $Z = 3x_1 + 5x_2$ subject to $x_1 + x_3 = 4$, $2x_2 + x_4 = 12$, $3x_1 + 2x_2 + x_5 = 18$, all $x_i \ge 0$. The optimal basis is $x_B = (x_3, x_2, x_1)^T$, with $B^{-1} = \begin{pmatrix}\alpha & \beta & -\beta\\0 & \gamma & 0\\0 & -\beta & \beta\end{pmatrix}$, and $(p, q, r)$ is the optimal dual solution. Which are true?
- $\alpha + 3\beta + 2\gamma = 3$
- $\alpha - 3\beta + 4\gamma = 1$
- $p + q + r = \frac52$
- $p^2 + q^2 + r^2 = \frac{17}{4}$

### Method 1: Shortcut, invert $B$ and read off $c_B B^{-1}$
1. The columns of $x_3, x_2, x_1$ give $B = \begin{pmatrix}1 & 0 & 1\\0 & 2 & 0\\0 & 2 & 3\end{pmatrix}$, and $B^{-1} = \begin{pmatrix}1 & \frac13 & -\frac13\\0 & \frac12 & 0\\0 & -\frac13 & \frac13\end{pmatrix}$. So $\alpha = 1$, $\beta = \frac13$, $\gamma = \frac12$.
2. (a): $1 + 1 + 1 = 3$, true. (b): $1 - 1 + 2 = 2 \ne 1$, false.
3. Dual solution: $(p, q, r) = c_B B^{-1}$ with $c_B = (0, 5, 3)$: $(0,\ \frac52 - 1,\ 1) = (0, \frac32, 1)$.
4. $p + q + r = \frac52$: (c) true. $p^2 + q^2 + r^2 = \frac94 + 1 = \frac{13}{4}$: (d) false. **Answer (a), (c).**
5. Check: the primal optimum is $x_1 = 2$, $x_2 = 6$, $Z = 36$, and the dual value is $4p + 12q + 18r = 18 + 18 = 36$.

### Check it by computer
```python
import sympy as sp
B = sp.Matrix([[1, 0, 1], [0, 2, 0], [0, 2, 3]])
print(B.inv(), sp.Matrix([[0, 5, 3]]) * B.inv())
```

### Sources
- [Wikipedia: Dual linear program](https://en.wikipedia.org/wiki/Dual_linear_program)
- [Wikipedia: Revised simplex method](https://en.wikipedia.org/wiki/Revised_simplex_method)

## Q50 | msq | Functional analysis · Hölder spaces | a;c | m=2 neg=0 part=MA
For $0 < \alpha < 1$, $C^\alpha[0, 1]$ is the space of $f : [0, 1] \to \mathbb{R}$ with finite Hölder constant $[f]_\alpha = \sup_{s \ne t}\frac{|f(t) - f(s)|}{|t - s|^\alpha}$, normed by $\|f\|_\alpha = |f(0)| + [f]_\alpha$. $C[0, 1]$ has the sup norm, and $T : C^\alpha[0, 1] \to C[0, 1]$ is $Tf = f$. Which are true?
- $T$ is a compact linear operator
- The image of $T$ is closed in $C[0, 1]$
- The image of $T$ is dense in $C[0, 1]$
- $T$ is not bounded

### Method 1: Shortcut, Arzelà–Ascoli and Weierstrass
1. $|f(t)| \le |f(0)| + [f]_\alpha t^\alpha \le \|f\|_\alpha$, so $T$ is bounded and (d) is false.
2. A bounded set in $C^\alpha$ is uniformly bounded and equicontinuous ($|f(t) - f(s)| \le M|t - s|^\alpha$), so by Arzelà–Ascoli its image is relatively compact: $T$ is compact. (a) is true.
3. Every polynomial is Lipschitz, hence in $C^\alpha$, so the image contains all polynomials and is dense (Weierstrass): (c) is true.
4. The image is not all of $C[0, 1]$: for example $f(t) = 1/\log(e/t)$ (with $f(0) = 0$) is continuous but not Hölder of any order at 0. A dense proper subspace is not closed: (b) is false. **Answer (a), (c).**

### Sources
- [Lesson: Uniform continuity](/lessons/uniform-continuity)
- [Wikipedia: Arzelà–Ascoli theorem](https://en.wikipedia.org/wiki/Arzel%C3%A0%E2%80%93Ascoli_theorem)

## Q51 | msq | Partial differential equations · first-order equations by characteristics | a;b;d | m=2 neg=0 part=MA
For $x \in \mathbb{R}$, $t > 0$: $u$ solves $u_t + 3u_x = u$, $u(x, 0) = \cos x$, and $v$ solves $v_t + 3v_x = v^2$, $v(x, 0) = \cos x$. Which are true?
- $|u(x, t)| \le e^t$ for all $x$ and $t > 0$
- $v(x, 1)$ is undefined for some $x \in \mathbb{R}$
- $v(x, 1)$ is undefined for every $x \in \mathbb{R}$
- $u(2\pi, \pi) = -e^\pi$

### Method 1: Shortcut, ride along the lines $x - 3t = $ constant
1. Along $x = x_0 + 3t$ both equations become ordinary ones in $t$: $\frac{du}{dt} = u$ and $\frac{dv}{dt} = v^2$, starting from $\cos x_0$.
2. $u = e^t\cos(x - 3t)$, so $|u| \le e^t$: (a) true. And $u(2\pi, \pi) = e^\pi\cos(-\pi) = -e^\pi$: (d) true.
3. $v = \dfrac{\cos x_0}{1 - t\cos x_0}$ with $x_0 = x - 3t$. At $t = 1$: $v(x, 1) = \dfrac{\cos(x - 3)}{1 - \cos(x - 3)}$, which blows up exactly where $\cos(x - 3) = 1$, that is at $x = 3 + 2k\pi$. (b) true, and (c) false because it is fine elsewhere. **Answer (a), (b), (d).**

### Check it by computer
```python
import sympy as sp
x, t = sp.symbols('x t')
u = sp.exp(t) * sp.cos(x - 3 * t); v = sp.cos(x - 3 * t) / (1 - t * sp.cos(x - 3 * t))
print(sp.simplify(u.diff(t) + 3 * u.diff(x) - u), sp.simplify(v.diff(t) + 3 * v.diff(x) - v**2), u.subs({x: 2 * sp.pi, t: sp.pi}))
```

### Sources
- [Wikipedia: Method of characteristics](https://en.wikipedia.org/wiki/Method_of_characteristics)
- [Lesson: Differential equations](/lessons/differential-equations)

## Q52 | msq | Partial differential equations · maximum principle for the heat equation | b;c | m=2 neg=0 part=MA
$u$ solves $u_t = 2u_{xx}$ for $0 < x < 1$, $t > 0$, with $u(0, t) = u(1, t) = 0$ and $u(x, 0) = 2x(1 - x)$. Which are true?
- $0 \le u(x, t) \le \frac14$ for all $t \ge 0$, $x \in [0, 1]$
- $u(x, t) = u(1 - x, t)$ for all $t \ge 0$, $x \in [0, 1]$
- $\int_0^1 \sqrt{u(x, t)}\,dx$ is a decreasing function of $t$
- $\int_0^1 \sqrt{u(x, t)}\,dx$ is not a decreasing function of $t$

### Method 1: Shortcut, symmetry and the sign of $u_{xx}$
1. (a): at $t = 0$, $u(\frac12, 0) = 2 \cdot \frac12 \cdot \frac12 = \frac12 > \frac14$. False.
2. (b): $w(x, t) = u(1 - x, t)$ solves the same problem (same equation, same boundary values, and $2x(1 - x)$ is symmetric about $\frac12$), so by uniqueness $w = u$. True.
3. (c): $z = u_{xx}$ also solves $z_t = 2z_{xx}$, with $z = 0$ on the boundary (there $u_t = 0$, so $u_{xx} = 0$) and $z = -4$ at $t = 0$. By the maximum principle $z \le 0$ for all $t$, so $u_t = 2u_{xx} \le 0$: $u$ never increases at any point, and $u \ge 0$ by the maximum principle. Hence $\int_0^1\sqrt{u}\,dx$ decreases. True, and (d) is its negation. **Answer (b), (c).**

### Check it by computer
```python
import numpy as np
x = np.linspace(0, 1, 2001)
def u(t):  # Fourier sine series of 2x(1-x): coefficients 16/(n pi)^3 for odd n
    return sum(16 / (n * np.pi)**3 * np.exp(-2 * (n * np.pi)**2 * t) * np.sin(n * np.pi * x) for n in range(1, 400, 2))
print([float(round(np.trapezoid(np.sqrt(np.clip(u(t), 0, None)), x), 4)) for t in (0, 0.01, 0.05, 0.1, 0.5)])  # falling
```

### Sources
- [Wikipedia: Maximum principle](https://en.wikipedia.org/wiki/Maximum_principle)
- [Lesson: Fourier series and transforms](/lessons/fourier-series-and-transforms)

## Q53 | msq | Topology · the exponential map of the plane | a;c | m=2 neg=0 part=MA
$f : \mathbb{R}^2 \to \mathbb{R}^2$, $f(x, y) = \left(e^{2\pi x}\cos 2\pi y,\ e^{2\pi x}\sin 2\pi y\right)$. Which are true?
- $f(G)$ is open for every open $G$
- $f(G)$ is closed for every closed $G$
- $f(G)$ is dense for every dense $G$
- $f$ is onto

### Method 1: Shortcut, it is $z \mapsto e^{2\pi z}$
1. With $z = x + iy$, $f(z) = e^{2\pi z}$: analytic and non-constant, so by the open mapping theorem it maps open sets to open sets. (a) true.
2. Its image is $\mathbb{C} \setminus \{0\}$: $f$ is not onto, and the closed set $G = \mathbb{R}^2$ has the non-closed image $\mathbb{R}^2 \setminus \{0\}$. (b) and (d) false.
3. If $G$ is dense, $f(G)$ is dense in $f(\mathbb{R}^2) = \mathbb{R}^2 \setminus \{0\}$ (continuity), which is itself dense in $\mathbb{R}^2$. (c) true. **Answer (a), (c).**

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Wikipedia: Open mapping theorem (complex analysis)](https://en.wikipedia.org/wiki/Open_mapping_theorem_(complex_analysis))

## Q54 | msq | Functional analysis · orthonormal sets | a;c | m=2 neg=0 part=MA
$\{x_k\}_{k \ge 1}$ is an orthonormal set in a real Hilbert space $X$, $Y = \operatorname{span}\{x_1, \dots, x_n\}$, and $S_n(x) = \sum_{k=1}^{n}\langle x, x_k\rangle x_k$. Which are true?
- $S_n(x)$ is the orthogonal projection of $x$ onto $Y$
- $S_n(x)$ is the orthogonal projection of $x$ onto $Y^\perp$
- $x - S_n(x)$ is orthogonal to $S_n(x)$ for every $x$
- $\sum_{k=1}^{n}|\langle x, x_k\rangle|^2 = \|x\|^2$ for every $x$

### Method 1: Shortcut, check the defining property of a projection
1. $S_n(x) \in Y$, and $\langle x - S_n(x), x_j\rangle = \langle x, x_j\rangle - \langle x, x_j\rangle = 0$ for $j \le n$, so $x - S_n(x) \perp Y$. That makes $S_n(x)$ the projection onto $Y$: (a) true, and (b) false since $S_n(x) \in Y$, not $Y^\perp$.
2. Because $S_n(x) \in Y$, it is orthogonal to $x - S_n(x)$: (c) true.
3. (d) is Bessel's inequality with equality, which fails in general: take $x = x_{n+1}$, where the left side is 0 and $\|x\|^2 = 1$. **Answer (a), (c).**

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Wikipedia: Bessel's inequality](https://en.wikipedia.org/wiki/Bessel%27s_inequality)

## Q55 | msq | Real analysis · a recursive approximation of $\sqrt x$ | b;d | m=2 neg=0 part=MA
On $[0, 1]$ let $f_1(x) = \frac{x}{2}$ and $f_{n+1}(x) = f_n(x) - \frac12\left(f_n(x)^2 - x\right)$ for $n \ge 1$. Which are true?
- $(f_n)$ converges pointwise but not uniformly on $[0, 1]$
- $(f_n)$ converges uniformly on $[0, 1]$
- $\sqrt x - f_n(x) > \dfrac{2\sqrt x}{2 + n\sqrt x}$ for all $x \in [0, 1]$ and $n \ge 1$
- $0 \le f_n(x) \le \sqrt x$ for all $x \in [0, 1]$ and $n \ge 1$

### Method 1: Shortcut, track the gap $\sqrt x - f_n$
1. Write $s = \sqrt x$. Then $s - f_{n+1} = (s - f_n)\left(1 - \frac{s + f_n}{2}\right)$. If $0 \le f_n \le s \le 1$, the bracket lies in $[0, 1]$, so $0 \le s - f_{n+1} \le s - f_n$, and $f_{n+1} \ge f_n \ge 0$. Starting from $0 \le \frac x2 \le \sqrt x$, induction gives (d).
2. So $f_n$ increases to a limit $L \le s$ with $L = L - \frac12(L^2 - x)$, that is $L = \sqrt x$. The limit is continuous, the terms are continuous and increase on the compact $[0, 1]$, so by Dini's theorem the convergence is uniform: (b) true and (a) false.
3. (c) fails at $x = 0$, where both sides are 0 and a strict inequality cannot hold. **Answer (b), (d).**

### Check it by computer
```python
import numpy as np
x = np.linspace(0, 1, 2001); f = x / 2; gaps = []
for n in range(1, 60):
    assert np.all((0 <= f) & (f <= np.sqrt(x) + 1e-15)); gaps.append(np.max(np.sqrt(x) - f)); f = f - (f**2 - x) / 2
print(np.round(gaps[::10], 4))  # sup gap shrinks to 0: uniform convergence
```

### Sources
- [Lesson: Uniform convergence](/lessons/uniform-convergence)
- [Wikipedia: Dini's theorem](https://en.wikipedia.org/wiki/Dini%27s_theorem)

## Q56 | msq | Real analysis · uniform convergence of a sine series | c;d | m=2 neg=0 part=MA
For $x \in (0, \pi)$ let $u_n(x) = \dfrac{\sin nx}{\sqrt n}$. Which are true?
- $\sum u_n$ converges uniformly on $(0, \pi)$
- $\sum u_n'$ converges uniformly on $(0, \pi)$
- $\sum u_n$ converges pointwise but not uniformly on $(0, \pi)$
- $\sum u_n$ converges uniformly on every compact subset of $(0, \pi)$

### Method 1: Shortcut, Dirichlet's test away from 0, a block of terms near 0
1. $\left|\sum_{k=1}^{n}\sin kx\right| \le \dfrac{1}{\sin(x/2)}$, and $\frac{1}{\sqrt n}$ decreases to 0. By Dirichlet's test the series converges for each $x$, and uniformly on any $[\delta, \pi - \delta]$ where $\sin(x/2) \ge \sin(\delta/2)$: (d) true.
2. Near 0 it is not uniform: at $x = \frac{\pi}{4N}$ the terms $k = N + 1, \dots, 2N$ have $kx \in (\frac\pi4, \frac\pi2]$, so their sum is at least $N \cdot \frac{\sin(\pi/4)}{\sqrt{2N}} = \frac{\sqrt N}{2}$, not small. The Cauchy criterion fails uniformly: (a) false and (c) true.
3. $\sum u_n' = \sum \sqrt n\cos nx$ has terms that do not tend to 0 (for example at $x = \frac\pi2$, $n = 4m$), so it does not even converge everywhere: (b) false. **Answer (c), (d).**

### Sources
- [Lesson: Uniform convergence](/lessons/uniform-convergence)
- [Wikipedia: Dirichlet's test](https://en.wikipedia.org/wiki/Dirichlet%27s_test)

## Q57 | msq | Topology · continuous maps on the circle | a;d | m=2 neg=0 part=MA
$S^1$ is the unit circle in $\mathbb{R}^2$ and $f : S^1 \to \mathbb{R}$ is continuous and not constant. Which are true?
- $f$ maps closed sets to closed sets
- $f$ is one-to-one
- $f$ is onto
- some $\lambda \in \mathbb{R}$ has $f(\cos\lambda, \sin\lambda) = f(-\cos\lambda, -\sin\lambda)$

### Method 1: Shortcut, compactness and the intermediate value theorem
1. A closed subset of the compact $S^1$ is compact, its image is compact, and compact subsets of $\mathbb{R}$ are closed: (a) true.
2. $f(S^1)$ is compact, hence bounded, so $f$ cannot be onto $\mathbb{R}$: (c) false.
3. Let $g(\lambda) = f(\cos\lambda, \sin\lambda) - f(-\cos\lambda, -\sin\lambda)$. Then $g(\lambda + \pi) = -g(\lambda)$, so $g$ takes both signs (or is 0) and by the intermediate value theorem has a zero: (d) true. That zero gives two antipodal points with the same value, so $f$ is not one-to-one: (b) false. **Answer (a), (d).**

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Wikipedia: Borsuk–Ulam theorem](https://en.wikipedia.org/wiki/Borsuk%E2%80%93Ulam_theorem)

## Q58 | msq | Topology · co-countable topology | a;c | m=2 neg=0 part=MA
$X$ is uncountable, and $U \subseteq X$ is open when $U = \emptyset$ or $X \setminus U$ is finite or countable. Which are true?
- Every compact subset of $X$ is closed
- Every closed subset of $X$ is compact
- $X$ is $T_1$ but not $T_2$
- $X$ is $T_2$

### Method 1: Shortcut, compact sets here are finite
1. If $K$ contains a countably infinite set $\{c_1, c_2, \dots\}$, the open sets $U_n = X \setminus \{c_n, c_{n+1}, \dots\}$ cover $K$ with no finite subcover. So compact sets are finite, and finite sets are countable, hence closed: (a) true.
2. $X$ itself is closed but contains an infinite countable set, so it is not compact: (b) false.
3. Points are closed (a singleton is countable), so $X$ is $T_1$. Two non-empty open sets have countable complements, so their intersection is uncountable, never empty: no two points can be separated, so not $T_2$. (c) true, (d) false. **Answer (a), (c).**

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Wikipedia: Cocountable topology](https://en.wikipedia.org/wiki/Cocountable_topology)

## Q59 | msq | Ring theory · idempotents and products | a;b;c | m=2 neg=0 part=MA
Rings are commutative with $1 \ne 0$. For a ring $R$: P1: $R \cong R_1 \times R_2$ for some rings $R_1, R_2$. P2: there are $r_1, r_2 \in R$ with $r_1^2 = r_1 \ne 0$, $r_2^2 = r_2 \ne 0$, $r_1 r_2 = 0$ and $r_1 + r_2 = 1$. P3: there are ideals $I_1, I_2$, each different from $(0)$ and from $R$, with $R = I_1 + I_2$ and $I_1 \cap I_2 = (0)$. P4: there are non-zero $a, b \in R$ with $ab = 0$. Which implications hold for every such $R$?
- P1 implies P2
- P2 implies P3
- P3 implies P4
- P4 implies P1

### Method 1: Shortcut, the standard idempotent dictionary
1. P1 ⇒ P2: in $R_1 \times R_2$ take $r_1 = (1, 0)$, $r_2 = (0, 1)$. True.
2. P2 ⇒ P3: take $I_1 = r_1 R$, $I_2 = r_2 R$. Their sum contains $r_1 + r_2 = 1$; if $x = r_1 a = r_2 b$, then $x = r_1 x = r_1 r_2 b = 0$; and $I_1 \ne R$ because $r_2 I_1 = 0$ while $r_2 \cdot 1 \ne 0$. True.
3. P3 ⇒ P4: pick non-zero $a \in I_1$, $b \in I_2$; then $ab \in I_1 \cap I_2 = (0)$. True.
4. P4 ⇏ P1: $\mathbb{Z}/4$ has $2 \cdot 2 = 0$, but its only idempotents are 0 and 1, so it is not a product of two rings. **Answer (a), (b), (c).**

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Wikipedia: Idempotent (ring theory)](https://en.wikipedia.org/wiki/Idempotent_(ring_theory))

## Q60 | msq | Field theory · minimal polynomials over subfields | a;d | m=2 neg=0 part=MA
$E \subset F \subset K$ are fields, with $F/E$ and $K/F$ not algebraic. $\alpha \in K \setminus F$ is algebraic over $F$, and $L$ is the subfield of $K$ generated over $E$ by the coefficients of the monic minimal polynomial of $\alpha$ over $F$. Which are true?
- $F(\alpha)/L(\alpha)$ is finite if and only if $F/L$ is finite
- $[L(\alpha) : L] > [F(\alpha) : F]$
- $[L(\alpha) : L] < [F(\alpha) : F]$
- $F(\alpha)/L(\alpha)$ is algebraic if and only if $F/L$ is algebraic

### Method 1: Shortcut, the minimal polynomial does not change
1. Let $m$ be the minimal polynomial of $\alpha$ over $F$. Its coefficients lie in $L \subseteq F$, and it stays irreducible over the smaller field $L$ (a factorisation over $L$ would be one over $F$). So $m$ is also the minimal polynomial over $L$, and $[L(\alpha) : L] = [F(\alpha) : F] = \deg m$. (b) and (c) are false.
2. Tower law: $[F(\alpha) : L] = [F(\alpha) : F][F : L] = [F(\alpha) : L(\alpha)][L(\alpha) : L]$. Cancelling the equal finite degrees gives $[F(\alpha) : L(\alpha)] = [F : L]$, finite or infinite together: (a) true.
3. If $F/L$ is algebraic, so is $F(\alpha)/L$, hence $F(\alpha)/L(\alpha)$. If $F(\alpha)/L(\alpha)$ is algebraic, then, since $L(\alpha)/L$ is finite, $F(\alpha)/L$ is algebraic and so is $F/L$: (d) true. **Answer (a), (d).**

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Wikipedia: Degree of a field extension](https://en.wikipedia.org/wiki/Degree_of_a_field_extension)

## Q61 | num | Linear algebra · orthogonal polynomials | 126 | m=2 neg=0 part=MA hint="Type an integer."
With $\langle f, g\rangle = \int_{-1}^{1} f(x)g(x)\,dx$ on real continuous functions on $[-1, 1]$, the polynomial $p(x) = \alpha + \beta x^2 - 30x^4$ is orthogonal to every polynomial of degree at most 3. Find $\alpha + 5\beta$.

### Method 1: Shortcut, $p$ must be a multiple of $P_4$
1. The degree-4 polynomials orthogonal to all cubics are the multiples of the Legendre polynomial $P_4(x) = \frac18(35x^4 - 30x^2 + 3)$.
2. Match the $x^4$ coefficient: $p = k(35x^4 - 30x^2 + 3)$ with $35k = -30$, so $k = -\frac67$.
3. $\beta = -30k = \frac{180}{7}$ and $\alpha = 3k = -\frac{18}{7}$, so $\alpha + 5\beta = \frac{-18 + 900}{7} = 126$. **Answer 126.**

### Method 2: Two equations
1. Orthogonality to $x$ and $x^3$ is automatic ($p$ is even). Orthogonality to 1: $2\alpha + \frac23\beta - 12 = 0$. To $x^2$: $\frac23\alpha + \frac25\beta - \frac{60}{7} = 0$.
2. Solving gives $\alpha = -\frac{18}{7}$, $\beta = \frac{180}{7}$, as before.

### Check it by computer
```python
import sympy as sp
x, a, b = sp.symbols('x a b')
p = a + b * x**2 - 30 * x**4
s = sp.solve([sp.integrate(p * x**k, (x, -1, 1)) for k in range(4)], [a, b])
print(s, s[a] + 5 * s[b])  # 126
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Wikipedia: Legendre polynomials](https://en.wikipedia.org/wiki/Legendre_polynomials)

## Q62 | num | Linear algebra · power method | 6 | m=2 neg=0 part=MA hint="Type an integer." note="Strictly, the limit is 6 for every Y with a component along (1, 1, 1); for Y orthogonal to it the ratio tends to 3 or 1. The official key gives 6, the intended generic case."
$Q(X) = 2x_1^2 + 2x_2^2 + 3x_3^2 + 4x_1x_2 + 2x_1x_3 + 2x_2x_3$ has symmetric matrix $M$. For non-zero $Y \in \mathbb{R}^3$ let $a_n = \dfrac{Y^T(M + I)^{n+1}Y}{Y^T(M + I)^nY}$. Find $\lim_{n \to \infty} a_n$.

### Method 1: Shortcut, the ratio picks out the largest eigenvalue
1. $M = \begin{pmatrix}2 & 2 & 1\\2 & 2 & 1\\1 & 1 & 3\end{pmatrix}$. Its rows give $M(1, 1, 1)^T = 5(1, 1, 1)^T$; the trace is 7 and $M(1, -1, 0)^T = 0$, so the eigenvalues are 5, 0 and 2.
2. $M + I$ has eigenvalues 6, 1, 3, all positive. Writing $Y = \sum c_i v_i$ in the orthonormal eigenbasis, $a_n = \dfrac{\sum c_i^2\lambda_i^{n+1}}{\sum c_i^2\lambda_i^n}$, which tends to the largest $\lambda_i$ with $c_i \ne 0$.
3. For a general $Y$ that is 6. **Answer 6.**

### Check it by computer
```python
import numpy as np
M = np.array([[2, 2, 1], [2, 2, 1], [1, 1, 3]]); A = M + np.eye(3); Y = np.array([1.0, -2.0, 0.5])
P = np.linalg.matrix_power
print(np.linalg.eigvalsh(M).round(6), (Y @ P(A, 41) @ Y) / (Y @ P(A, 40) @ Y))  # [0 2 5], 6.0
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Wikipedia: Rayleigh quotient](https://en.wikipedia.org/wiki/Rayleigh_quotient)

## Q63 | num | Complex analysis · Morera's theorem and residues | 8 | m=2 neg=0 part=MA hint="Type an integer."
$\alpha, \beta$ are distinct non-zero reals and $Q(z)$ is a polynomial of degree less than 5. The function $f(z) = \dfrac{\alpha^6\sin\beta z - \beta^6\left(e^{2\alpha z} - Q(z)\right)}{z^6}$ satisfies the hypothesis of Morera's theorem on $\mathbb{C} \setminus \{0\}$ (its integral over every closed curve there is 0). Find $\dfrac{\alpha}{4\beta}$.

### Method 1: Shortcut, the residue at 0 must vanish
1. $f$ is analytic on $\mathbb{C} \setminus \{0\}$, so every closed-curve integral there is $2\pi i$ times the winding number times the residue at 0. The condition means the residue is 0.
2. The residue is the coefficient of $z^5$ in the numerator. $Q$ has degree below 5, so it contributes nothing.
3. $z^5$ coefficient: $\alpha^6\dfrac{\beta^5}{5!} - \beta^6\dfrac{(2\alpha)^5}{5!} = \dfrac{\alpha^5\beta^5}{120}(\alpha - 32\beta)$.
4. Since $\alpha, \beta \ne 0$, $\alpha = 32\beta$, and $\dfrac{\alpha}{4\beta} = 8$. **Answer 8.**

### Check it by computer
```python
import sympy as sp
z, a, b = sp.symbols('z a b', nonzero=True)
num = a**6 * sp.sin(b * z) - b**6 * sp.exp(2 * a * z)
c5 = sp.series(num, z, 0, 6).removeO().coeff(z, 5)
print(sp.factor(c5), sp.solve(c5.subs(a, 4 * b * sp.Symbol('r')), sp.Symbol('r')))  # r = a/(4b) = 8
```

### Sources
- [Lesson: Complex analysis](/lessons/complex-analysis)
- [Wikipedia: Morera's theorem](https://en.wikipedia.org/wiki/Morera%27s_theorem)

## Q64 | num | Group theory · order from a conjugation relation | 3 | m=2 neg=0 part=MA hint="Type an integer."
In a group $G$ with identity $e$, $g \ne e$ with $g^2 = e$, and $h$ with $h \ne e$, $h^2 \ne e$ and $ghg^{-1} = h^2$. Find the least positive integer $n$ with $h^n = e$.

### Method 1: Shortcut, conjugate twice
1. Conjugation by $g$ is a homomorphism, so $g h^2 g^{-1} = (ghg^{-1})^2 = h^4$.
2. Conjugating $h$ by $g$ twice: $g(ghg^{-1})g^{-1} = g^2hg^{-2} = h$, and also $= gh^2g^{-1} = h^4$. So $h^4 = h$, that is $h^3 = e$.
3. $h \ne e$ and $h^2 \ne e$, so the order is exactly 3. **Answer 3.**
4. Such a group exists: in $S_3$, $g = (1\,2)$ and $h = (1\,2\,3)$ satisfy $ghg^{-1} = h^{-1} = h^2$.

### Check it by computer
```python
from sympy.combinatorics import Permutation
g, h = Permutation([1, 0, 2]), Permutation([1, 2, 0])
print(g * h * g**-1 == h**2, h.order())  # True 3
```

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [Wikipedia: Order (group theory)](https://en.wikipedia.org/wiki/Order_(group_theory))

## Q65 | num | Metric spaces · equivalent metrics | 8 | m=2 neg=0 part=MA hint="Type an integer."
On $\mathbb{R}^2$ let $d_1(x, y) = |x_1 - y_1| + |x_2 - y_2|$ and $d_2 = \dfrac{d_1}{1 + d_1}$. The open $d_1$-ball of radius $\frac17$ about $(0, 0)$ equals the open $d_2$-ball of radius $\frac1\alpha$ about $(0, 0)$. Find $\alpha$.

### Method 1: Shortcut, $t \mapsto \frac{t}{1 + t}$ is increasing
1. $d_2 < r$ means $\frac{d_1}{1 + d_1} < r$, that is $d_1 < \frac{r}{1 - r}$ (for $r < 1$).
2. We need $\frac{r}{1 - r} = \frac17$, so $7r = 1 - r$ and $r = \frac18$. Hence $\alpha = 8$. **Answer 8.**
3. Check: with $d_1 = \frac17$, $d_2 = \frac{1/7}{8/7} = \frac18$.

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Wikipedia: Metric space](https://en.wikipedia.org/wiki/Metric_space)
