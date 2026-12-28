---
id: isi-2025-uga
exam: isi-cmi
year: 2025
subject: Mathematics (B.Stat and B.Math, test code UGA)
title: ISI Admission Test 2025, B.Stat/B.Math UGA (multiple choice)
paper: https://cheenta.com/isi-bstat-bmath-uga-2025-problem-and-solution/
source: unofficial
status: verified
key: Every answer was checked against ISI's final answer key for MCQ tests of 23 May 2025 (https://admission.isical.ac.in/Documents/IsiAdmission2025/OMR-Challenge/OMR-Final-Answer-Key-2025.pdf), row UGA, EVEN booklet, whose numbering this copy follows; all 28 scored answers agree, and ISI cancelled Q10 and Q14.
marking: 30 multiple-choice questions, each with exactly one correct option, in 2 hours; ISI's final key gives 4 marks per question and awarded full marks (4) to everyone for the cancelled Q10 and Q14. We could not find an official statement of the 2025 penalty for a wrong answer.
notes: ISI has not posted the 2025 UGA paper among its past papers, so the questions come from Cheenta Academy's public transcript of the exam, numbered as ISI's EVEN booklet. Questions are restated in our own words; the figure of Q7 is described in words. Q10 and Q14 were cancelled by ISI; our own answers to them are marked as such.
---

## Q1 | mcq | Coordinate geometry · factorising a curve | a | m=4
Which set of points in the $xy$-plane is described by $3x^3y+6xy+2xy^3=0$?
- a pair of straight lines
- an ellipse
- a pair of straight lines together with an ellipse
- a hyperbola

### Method 1: Shortcut, take out the common factor $xy$
1. Every term has $xy$ in it: $3x^3y+6xy+2xy^3=xy\,(3x^2+2y^2+6)$.
2. The bracket is at least $6$ for every real $x,y$, so it is never $0$.
3. So the curve is $xy=0$: the two axes $x=0$ and $y=0$, a pair of straight lines. **Answer (a).**
4. Why not (c): $3x^2+2y^2+6=0$ looks like an ellipse, but with $+6$ on the left it has no real points at all. (b) and (d) ignore the factor $xy$.

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols('x y', real=True)
print(sp.factor(3*x**3*y + 6*x*y + 2*x*y**3))  # x*y*(3*x**2 + 2*y**2 + 6)
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Ellipse (Wikipedia)](https://en.wikipedia.org/wiki/Ellipse)

## Q2 | mcq | Calculus · bounding a definite integral | c | m=4
Let $I=\displaystyle\int_3^5\frac{dx}{1+x^3}$. Which statement is true?
- $I<\frac{1}{64}$
- $I>\frac{1}{13}$
- $\frac{1}{63}<I<\frac{1}{14}$
- $I>\frac12\left(\frac{1}{14}+\frac{1}{63}\right)$

### Method 1: Shortcut, bound the integrand by its end values
1. $\frac{1}{1+x^3}$ decreases on $[3,5]$. Its largest value is at $x=3$: $\frac{1}{28}$. Its smallest is at $x=5$: $\frac{1}{126}$.
2. The interval has length $2$, so $2\cdot\frac{1}{126}<I<2\cdot\frac{1}{28}$, that is $\frac{1}{63}<I<\frac{1}{14}$. **Answer (c).**
3. (a) and (b) contradict these bounds.
4. (d) asks whether $I$ exceeds the midpoint $\frac{11}{252}\approx0.0437$ of the two bounds. The integrand is convex and falls steeply, so the area sits well below the trapezium; in fact $I\approx0.0348$, so (d) is false.

### Check it by computer
```python
from scipy.integrate import quad
I = quad(lambda x: 1/(1 + x**3), 3, 5)[0]
print(round(I, 4), round(1/63, 4), round(1/14, 4), round((1/14 + 1/63)/2, 4))  # 0.0348 0.0159 0.0714 0.0437
```

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Integral, estimating integrals (Wikipedia)](https://en.wikipedia.org/wiki/Integral#Properties)

## Q3 | mcq | Algebra · binomial coefficients | b | m=4
Find the coefficient of $x^8$ in $(1-3x)^6(1+9x^2)^6(1+3x)^6$.
- $-3^9\times5$
- $3^9\times5$
- $-3^8\times5$
- $3^8\times5$

### Method 1: Shortcut, pair the factors into a difference of squares twice
1. $(1-3x)(1+3x)=1-9x^2$, and $(1-9x^2)(1+9x^2)=1-81x^4$.
2. So the product is $(1-81x^4)^6$.
3. $x^8=(x^4)^2$, so the coefficient is $\binom62(-81)^2=15\cdot3^8=5\cdot3^9$. **Answer (b).**
4. (a) has the wrong sign: the square of $-81$ is positive. (c) and (d) lose the factor $3$ in $15=3\cdot5$.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
c = sp.expand((1 - 3*x)**6 * (1 + 9*x**2)**6 * (1 + 3*x)**6).coeff(x, 8)
print(c, 3**9 * 5)  # 98415 98415
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Binomial theorem (Wikipedia)](https://en.wikipedia.org/wiki/Binomial_theorem)

## Q4 | mcq | Probability · conditional probability | b | m=4
$A$ and $B$ are events with $0<P(A)<1$ and $0<P(B)<1$, and $P(A\mid B)=P(A\cap B)/P(B)$. Consider (I) $P(A\mid B^c)+P(A\mid B)=1$ and (II) $P(A^c\mid B)+P(A\mid B)=1$. In general:
- (I) is true and (II) is false
- (I) is false and (II) is true
- both (I) and (II) are true
- both (I) and (II) are false

### Method 1: Shortcut, a conditional probability is a probability
1. Given $B$, the events $A$ and $A^c$ split $B$ into two disjoint parts, so $P(A\mid B)+P(A^c\mid B)=\frac{P(A\cap B)+P(A^c\cap B)}{P(B)}=1$. (II) always holds.
2. (I) adds probabilities of the same event $A$ under two different conditions, which has no reason to give $1$.
3. Counterexample: let $A$ and $B$ be independent with $P(A)=\frac12$. Then $P(A\mid B)=P(A\mid B^c)=\frac12$ and the sum is $1$; but with $P(A)=\frac13$ the sum is $\frac23\ne1$. So (I) is false in general. **Answer (b).**

### Sources
- [Lesson: Conditional probability and Bayes' theorem](/lessons/conditional-probability-bayes)
- [Conditional probability (Wikipedia)](https://en.wikipedia.org/wiki/Conditional_probability)

## Q5 | mcq | Calculus · counting real roots | a | m=4
How many real roots does $f(x)=7x^{11}+4x^3-3$ have?
- exactly 1
- exactly 3
- exactly 5
- 11

### Method 1: Shortcut, $f$ is strictly increasing
1. $f'(x)=77x^{10}+12x^2\ge0$, and it is $0$ only at $x=0$. So $f$ is strictly increasing on the whole line.
2. $f(0)=-3<0$ and $f(1)=8>0$, so $f$ crosses zero exactly once (between $0$ and $1$). **Answer (a).**
3. (d) mixes up the degree with the number of real roots; (b) and (c) would need $f$ to turn back, which an increasing function cannot do.

### Check it by computer
```python
import numpy as np
r = np.roots([7, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, -3])
print(sum(abs(z.imag) < 1e-9 for z in r))  # 1
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Monotonic function (Wikipedia)](https://en.wikipedia.org/wiki/Monotonic_function)

## Q6 | mcq | Algebra · max and min over a matrix | d | m=4
$A=(a_{ij})$ is a real $m\times n$ matrix. Put $\alpha=\max_{1\le j\le n}\left(\min_{1\le i\le m}a_{ij}\right)$ and $\beta=\min_{1\le j\le n}\left(\max_{1\le i\le m}a_{ij}\right)$. Note that both outer operations run over the columns $j$. Which is true?
- $\alpha\le\beta$, but not necessarily $\alpha=\beta$
- $\beta\le\alpha$, but not necessarily $\alpha=\beta$
- $\alpha=\beta$
- nothing can be said in general

### Method 1: Shortcut, test two small matrices
1. Here $\alpha$ is the largest of the column minima and $\beta$ the smallest of the column maxima. They come from columns that can be chosen independently, so look for examples both ways.
2. Columns $(0,1)$ and $(5,6)$: the minima are $0,5$ so $\alpha=5$; the maxima are $1,6$ so $\beta=1$. Here $\alpha>\beta$.
3. Columns $(0,10)$ and $(1,2)$: $\alpha=\max(0,1)=1$ and $\beta=\min(10,2)=2$. Here $\alpha<\beta$.
4. Both orders happen, so no inequality holds in general. **Answer (d).**
5. The trap is option (a): the familiar max-min inequality $\max_i\min_j a_{ij}\le\min_j\max_i a_{ij}$ needs the outer max to run over rows and the outer min over columns. Here both run over columns, so it does not apply.

### Check it by computer
```python
import numpy as np
for A in (np.array([[0, 5], [1, 6]]), np.array([[0, 1], [10, 2]])):
    alpha = A.min(axis=0).max(); beta = A.max(axis=0).min()
    print(alpha, beta)  # 5 1, then 1 2
```

### Sources
- [Minimax theorem (Wikipedia)](https://en.wikipedia.org/wiki/Minimax_theorem)
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)

## Q7 | mcq | Geometry · cyclic quadrilaterals | d | m=4
$ABCD$ is a cyclic quadrilateral (the paper draws it inscribed in a circle, with $B$ at the top and $D$ at the bottom). $AB=BC$, $AD=CD$ and $AB:AD=1:3$. If $\theta=\angle ADC$, find $\cos\theta$.
- $\frac15$
- $\frac25$
- $\frac35$
- $\frac45$

### Method 1: Shortcut, the cosine rule on the diagonal $AC$ twice
1. Let $AB=BC=x$ and $AD=CD=3x$. In a cyclic quadrilateral opposite angles add to $180^\circ$, so $\angle ABC=180^\circ-\theta$ and $\cos\angle ABC=-\cos\theta$.
2. In triangle $ADC$: $AC^2=9x^2+9x^2-18x^2\cos\theta$.
3. In triangle $ABC$: $AC^2=x^2+x^2+2x^2\cos\theta$.
4. Equate: $18-18\cos\theta=2+2\cos\theta$, so $20\cos\theta=16$ and $\cos\theta=\frac45$. **Answer (d).**
5. Forgetting the sign change for the opposite angle gives $18-18\cos\theta=2-2\cos\theta$, i.e. $\cos\theta=1$, which is impossible; the other options come from arithmetic slips.

### Check it by computer
```python
import math
c = 4/5
print(round(18 - 18*c, 6), round(2 + 2*c, 6))  # 3.6 3.6
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Cyclic quadrilateral (Wikipedia)](https://en.wikipedia.org/wiki/Cyclic_quadrilateral)

## Q8 | mcq | Functions · one-to-one and onto | d | m=4
$A=[0,1]\times[0,1]$, $B=[0,2]\times[0,2]$ and $f:A\to B$ is $f(x,y)=(x^2+y,\;x+y^2)$. Then $f$ is:
- one-to-one but not onto
- onto but not one-to-one
- both one-to-one and onto
- neither one-to-one nor onto

### Method 1: Shortcut, swap the coordinates and look at a corner
1. Not one-to-one: $f(1,0)=(1,1)$ and $f(0,1)=(1,1)$.
2. Not onto: to hit $(2,0)$ we need $x+y^2=0$, so $x=y=0$; but then $x^2+y=0\ne2$.
3. So $f$ is neither. **Answer (d).**
4. The tempting (c) comes from noticing that $f$ maps $(0,0)$ to $(0,0)$ and $(1,1)$ to $(2,2)$ and assuming it fills the square in between without overlap.

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Bijection, injection and surjection (Wikipedia)](https://en.wikipedia.org/wiki/Bijection,_injection_and_surjection)

## Q9 | mcq | Number theory · sums of two squares | b | m=4
How many ordered pairs $(a,b)$ of positive integers with $a<b$ satisfy $a^2+b^2=2025$?
- $0$
- $1$
- $2$
- $6$

### Method 1: Shortcut, scale down by the common factor 9
1. $2025=45^2=9\cdot225$. A square is $0$ or $1$ mod $3$, so $a^2+b^2\equiv0\pmod 3$ forces $3\mid a$ and $3\mid b$. Write $a=3p$, $b=3q$: $p^2+q^2=225$.
2. The same argument with $225\equiv0\pmod3$ gives $p=3r$, $q=3s$ with $r^2+s^2=25$.
3. With $r,s\ge1$ and $r<s$: only $9+16=25$, so $(r,s)=(3,4)$ and $(a,b)=(27,36)$.
4. Exactly one pair. **Answer (b).**
5. Option (d) counts signs or order; (a) misses $27^2+36^2=729+1296=2025$.

### Check it by computer
```python
print([(a, b) for a in range(1, 46) for b in range(a + 1, 46) if a*a + b*b == 2025])  # [(27, 36)]
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Sum of two squares theorem (Wikipedia)](https://en.wikipedia.org/wiki/Sum_of_two_squares_theorem)

## Q10 | mcq | Combinatorics · periodic arrangements | b | m=4 unverified note="Cancelled by ISI: the final key marks this question X, and every candidate got the full 4 marks. The answer shown is our own."
Twelve boxes stand in a circle. Each box gets $1$, $2$, $3$ or $4$ balls, so that any $4$ consecutive boxes hold the same total. In how many ways can this be done?
- $4!$
- $4^4$
- $(4!)^3$
- $(4!)^4$

### Method 1: Shortcut, equal window sums force period 4
1. Number the boxes $1$ to $12$ round the circle with counts $c_1,\dots,c_{12}$. Comparing the windows $c_i+\dots+c_{i+3}$ and $c_{i+1}+\dots+c_{i+4}$ gives $c_i=c_{i+4}$.
2. So the pattern repeats every 4 boxes, and $12$ is a multiple of $4$, so it closes up round the circle. Any choice of $c_1,c_2,c_3,c_4$ works.
3. Each of the four has 4 values: $4^4=256$ ways, if the boxes are told apart by position. **Our answer (b).**
4. ISI cancelled the question and did not say why. One possible reason is that "placed along a circle" can be read as counting arrangements that differ only by a rotation as the same, which gives a different number that is not among the options.
5. (a) assumes each block of four uses $1,2,3,4$ once each; (c) and (d) count each block of four separately, forgetting that the blocks must repeat.

### Check it by computer
```python
def count(c):
    if len(c) >= 5 and sum(c[-4:]) != sum(c[:4]):
        return 0  # a straight window already breaks the rule
    if len(c) == 12:
        return int(len({sum(c[(i + k) % 12] for k in range(4)) for i in range(12)}) == 1)
    return sum(count(c + [v]) for v in range(1, 5))
print(count([]))  # 256
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Rule of product (Wikipedia)](https://en.wikipedia.org/wiki/Rule_of_product)

## Q11 | mcq | Algebra · determinants and recurrences | c | m=4
A sequence has $a_0=0$, $a_1=1$ and $a_n=5a_{n-1}+a_{n-2}$ for $n\ge2$. Find the $2\times2$ determinant $\begin{vmatrix}a_{101}&a_{100}\\a_{100}&a_{99}\end{vmatrix}$.
- $-1$
- $-5^{101}$
- $1$
- $5^{101}$

### Method 1: Shortcut, the determinant only changes sign from step to step
1. Put $D_n=a_{n+1}a_{n-1}-a_n^2$; the question asks for $D_{100}$.
2. Use $a_{n+1}=5a_n+a_{n-1}$: $D_n=5a_na_{n-1}+a_{n-1}^2-a_n^2=-\left(a_n(a_n-5a_{n-1})-a_{n-1}^2\right)=-(a_na_{n-2}-a_{n-1}^2)=-D_{n-1}$.
3. $D_1=a_2a_0-a_1^2=0-1=-1$, so $D_n=(-1)^n$ and $D_{100}=1$. **Answer (c).**
4. The powers of 5 in (b) and (d) are a red herring: the 5 cancels in step 2 (this is Cassini's identity for a Fibonacci-like sequence).

### Check it by computer
```python
a = [0, 1]
for n in range(2, 102):
    a.append(5*a[-1] + a[-2])
print(a[101]*a[99] - a[100]**2)  # 1
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Cassini and Catalan identities (Wikipedia)](https://en.wikipedia.org/wiki/Cassini_and_Catalan_identities)

## Q12 | mcq | Trigonometry · right triangles in geometric progression | d | m=4
The three sides of a right-angled triangle are in geometric progression. Find its smallest angle.
- $\tan^{-1}\left(\frac{\sqrt5-1}{2}\right)$
- $\cos^{-1}\left(\frac{2}{\sqrt5-1}\right)$
- $\sin^{-1}\left(\frac{2}{\sqrt5-1}\right)$
- $\sin^{-1}\left(\frac{\sqrt5-1}{2}\right)$

### Method 1: Shortcut, Pythagoras on $a, ar, ar^2$
1. Let the sides be $a<ar<ar^2$ with $r>1$; the hypotenuse is $ar^2$. Pythagoras: $a^2+a^2r^2=a^2r^4$, so $r^4-r^2-1=0$ and $r^2=\frac{1+\sqrt5}{2}$.
2. The smallest angle is opposite the side $a$: $\sin\theta=\frac{a}{ar^2}=\frac{2}{1+\sqrt5}=\frac{\sqrt5-1}{2}$.
3. So $\theta=\sin^{-1}\frac{\sqrt5-1}{2}$. **Answer (d).**
4. (b) and (c) are impossible: $\frac{2}{\sqrt5-1}\approx1.618>1$. (a) would need $\tan\theta=\frac{\sqrt5-1}{2}$, but $\tan\theta=\frac{a}{ar}=\frac1r\approx0.786$, not $0.618$.

### Check it by computer
```python
import math
r = math.sqrt((1 + math.sqrt(5))/2)
print(round(1 + r**2 - r**4, 12), round(1/r**2, 6), round((math.sqrt(5) - 1)/2, 6))  # 0.0 0.618034 0.618034
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Kepler triangle (Wikipedia)](https://en.wikipedia.org/wiki/Kepler_triangle)

## Q13 | mcq | Geometry · similar triangles | c | m=4
$\Delta_1$ and $\Delta_2$ are similar triangles. $S_1$: the sides of $\Delta_1$ are in arithmetic progression. $S_2$: the sides of $\Delta_1$ are in geometric progression. $S_3$: the sides of $\Delta_2$ are in arithmetic progression. $S_4$: the sides of $\Delta_2$ are in geometric progression. Which is true?
- $S_1\Rightarrow S_3$, but $S_2\not\Rightarrow S_4$
- $S_1\not\Rightarrow S_3$, but $S_2\Rightarrow S_4$
- $S_1\Rightarrow S_3$ and $S_2\Rightarrow S_4$
- $S_1\not\Rightarrow S_3$ and $S_2\not\Rightarrow S_4$

### Method 1: Shortcut, similar means every side is scaled by the same $k$
1. The sides of $\Delta_2$ are $ka,kb,kc$ when those of $\Delta_1$ are $a,b,c$, for one $k>0$.
2. If $b-a=c-b$, then $kb-ka=kc-kb$: an AP stays an AP.
3. If $b/a=c/b$, then $kb/ka=kc/kb$: a GP stays a GP. **Answer (c).**
4. The other options would need scaling to break one of these patterns, and multiplying everything by $k$ breaks neither.

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Similarity (geometry) (Wikipedia)](https://en.wikipedia.org/wiki/Similarity_(geometry))

## Q14 | mcq | Complex numbers · roots of a complex equation | d | m=4 unverified note="Cancelled by ISI: the final key marks this question X, and every candidate got the full 4 marks. The answer shown is our own."
For each $n\ge1$, $a_n$ and $b_n$ are non-zero real numbers, and $(a_n+ib_n)^n=n(a_n+ib_n)$ for all $n\ge6$. Which is true?
- no such $a_n,b_n$ exist
- $a_n=n^{\frac{1}{n+1}}\cos\frac{2\pi}{n+1}$, $b_n=n^{\frac{1}{n+1}}\sin\frac{2\pi}{n+1}$
- $a_n=n^{\frac1n}\cos\frac{2\pi}{n}$, $b_n=n^{\frac1n}\sin\frac{2\pi}{n}$
- $a_n=n^{\frac{1}{n-1}}\cos\frac{2\pi}{n-1}$, $b_n=n^{\frac{1}{n-1}}\sin\frac{2\pi}{n-1}$

### Method 1: Shortcut, divide by $z\ne0$
1. Write $z=a_n+ib_n$. Since $a_n\ne0$, $z\ne0$, and dividing gives $z^{n-1}=n$.
2. So $z=n^{\frac{1}{n-1}}e^{2\pi ik/(n-1)}$ for some integer $k$; $k=1$ is option (d), and for $n\ge6$ both its parts are non-zero because $0<\frac{2\pi}{n-1}<\frac{\pi}{2}$. **Our answer (d).**
3. (b) gives $z^{n+1}=n$, so $z^n=n/z$, not $nz$. (c) gives $z^n=n$, again not $nz$. (a) is false because (d) works for $n\ge6$.
4. A likely reason for the cancellation (ISI gave none): the question asks for non-zero $a_n,b_n$ for every $n\ge1$, but the formula in (d) gives $b_2=b_3=0$ and $a_5=0$, so no option fits the statement exactly as printed.

### Check it by computer
```python
import cmath, math
ok = True
for n in range(6, 40):
    z = n**(1/(n - 1)) * cmath.exp(2j*math.pi/(n - 1))
    ok &= abs(z**n - n*z) < 1e-9 * abs(n*z)
print(ok)  # True
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Root of unity (Wikipedia)](https://en.wikipedia.org/wiki/Root_of_unity)

## Q15 | mcq | Geometry · diagonals of a parallelogram | b | m=4
A parallelogram has adjacent sides $2$ cm and $3$ cm, and one diagonal is $\sqrt{19}$ cm. How long is the other diagonal?
- $\sqrt5$ cm
- $\sqrt7$ cm
- $\sqrt{15}$ cm
- $\sqrt{21}$ cm

### Method 1: Shortcut, the parallelogram law
1. The squares of the diagonals add to twice the sum of the squares of the sides: $d_1^2+d_2^2=2(2^2+3^2)=26$.
2. $d_2^2=26-19=7$, so $d_2=\sqrt7$ cm. **Answer (b).**
3. A check: a diagonal must be shorter than $2+3=5$ and longer than $3-2=1$; $\sqrt{21}\approx4.58$ also passes that test, so only the law settles it.

### Method 2: The cosine rule
1. With angle $\phi$ between the sides, the diagonals are $\sqrt{13\pm12\cos\phi}$.
2. $13+12\cos\phi=19$ gives $\cos\phi=\frac12$, and then the other is $\sqrt{13-6}=\sqrt7$.

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Parallelogram law (Wikipedia)](https://en.wikipedia.org/wiki/Parallelogram_law)

## Q16 | mcq | Calculus · local extrema | d | m=4
Let $f(x)=\dfrac{1}{1+|x-1|}+\dfrac{1}{1+|x+1|}$. Then $f$ has:
- neither a local maximum nor a local minimum
- a local minimum at $x=0$, but no local maximum
- local maxima at $x=\pm1$, but no local minimum
- a local minimum at $x=0$ and local maxima at $x=\pm1$

### Method 1: Shortcut, write $f$ piece by piece ($f$ is even)
1. For $0\le x\le1$: $f(x)=\frac{1}{2-x}+\frac{1}{2+x}=\frac{4}{4-x^2}$, which increases from $f(0)=1$ to $f(1)=\frac43$.
2. For $x\ge1$: $f(x)=\frac1x+\frac{1}{2+x}$, which decreases.
3. So $f$ rises to $x=1$ and falls after it: a local maximum at $x=1$, and by symmetry at $x=-1$. Near $0$, $f$ is smallest at $0$: a local minimum. **Answer (d).**
4. (b) and (c) each keep only half of the picture; (a) ignores the corners at $\pm1$, where $f$ is not differentiable but still has maxima.

### Plot
{"x":[-4,4],"y":[0,1.5],"fns":[{"f":"1/(1+Math.abs(x-1))+1/(1+Math.abs(x+1))","label":"f(x)"}],"note":"Peaks at x = ±1 (height 4/3) and a dip at x = 0 (height 1)."}

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Maxima and minima (Wikipedia)](https://en.wikipedia.org/wiki/Maxima_and_minima)

## Q17 | mcq | Calculus · integral of a step function | d | m=4
$f(x)=-1$ for $x<0$, $f(0)=0$ and $f(x)=1$ for $x>0$. Let $F(x)=\displaystyle\int_{-5}^{x}f(t)\,dt$. Then $F$ is:
- not continuous
- continuous, but nowhere differentiable
- differentiable everywhere
- differentiable everywhere except at $0$

### Method 1: Shortcut, compute $F$ outright
1. For $x\le0$: $F(x)=-(x+5)$. For $x\ge0$: $F(x)=-5+x$. Together, $F(x)=|x|-5$.
2. $|x|-5$ is continuous everywhere and differentiable everywhere except at the corner $x=0$. **Answer (d).**
3. (a) and (b) fail because an integral of a bounded function is always continuous; (c) fails because $F'$ would have to be $f$, which jumps at $0$, and a derivative cannot jump.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Fundamental theorem of calculus (Wikipedia)](https://en.wikipedia.org/wiki/Fundamental_theorem_of_calculus)

## Q18 | mcq | Calculus · limits of powers | c | m=4 note="The transcript garbles the exponent; we read it as 5/ln(n − 50), which is the reading that matches ISI's key."
Let $L=\displaystyle\lim_{n\to\infty}(n+100)^{\frac{5}{\log_e(n-50)}}$. Then:
- $2\le L\le16$
- $16\le L\le32$
- $32\le L<243$
- $L>243$

### Method 1: Shortcut, take logs
1. $\log_e\left((n+100)^{5/\log_e(n-50)}\right)=5\cdot\dfrac{\log_e(n+100)}{\log_e(n-50)}$.
2. $\log_e(n+100)-\log_e(n-50)=\log_e\frac{n+100}{n-50}\to0$ while both logs grow, so the ratio tends to $1$.
3. $L=e^5\approx148.4$, which lies in $[32,243)$. **Answer (c).**
4. The bounds are powers: $2^5=32$ and $3^5=243$, and $2<e<3$. Options (a), (b) and (d) put $e^5$ on the wrong side of these.

### Check it by computer
```python
import math
for n in (10**6, 10**12, 10**100):
    print(round(math.exp(5*math.log(n + 100)/math.log(n - 50)), 3))
print(round(math.e**5, 3))  # 148.413
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [e (mathematical constant) (Wikipedia)](https://en.wikipedia.org/wiki/E_(mathematical_constant))

## Q19 | mcq | Combinatorics · ordered factorisations | c | m=4
How many ordered 4-tuples $(a,b,c,d)$ of positive integers have $abcd=999$?
- $20$
- $48$
- $80$
- $84$

### Method 1: Shortcut, share out each prime separately
1. $999=3^3\cdot37$.
2. The three factors of $3$ go into four slots: stars and bars gives $\binom{3+3}{3}=20$ ways.
3. The single $37$ goes into one of 4 slots: $4$ ways.
4. Total $20\times4=80$. **Answer (c).**
5. (a) forgets the $37$; (d) is $\binom{9}{3}$, a stars-and-bars count with the wrong numbers.

### Check it by computer
```python
from itertools import product
d = [k for k in range(1, 1000) if 999 % k == 0]
print(sum(1 for a, b, c in product(d, repeat=3) if 999 % (a*b*c) == 0))  # 80
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Stars and bars (Wikipedia)](https://en.wikipedia.org/wiki/Stars_and_bars_(combinatorics))

## Q20 | mcq | Calculus · integrals with the floor function | a | m=4
$[x]$ is the greatest integer not exceeding $x$, and $|x|$ is the absolute value. Evaluate $\displaystyle\int_{-2}^{1}\left([x]+2\right)^{|x|}\,dx$.
- $1+\dfrac{1}{\log_e2}$
- $1+\log_e\dfrac12$
- $2-\log_e2$
- none of the above

### Method 1: Shortcut, split at the integers
1. On $[-2,-1)$: $[x]+2=0$ and $|x|>0$, so the integrand is $0$.
2. On $[-1,0)$: $[x]+2=1$, so the integrand is $1$ and contributes $1$.
3. On $[0,1)$: $[x]+2=2$ and $|x|=x$, so it contributes $\int_0^12^x\,dx=\frac{2-1}{\log_e2}=\frac{1}{\log_e2}$.
4. Total $1+\frac{1}{\log_e2}\approx2.443$. **Answer (a).**
5. (b) and (c) come from slips in $\int 2^x\,dx$, such as multiplying by $\log_e2$ instead of dividing.

### Check it by computer
```python
import math
from scipy.integrate import quad
g = lambda x: (math.floor(x) + 2)**abs(x)
I = sum(quad(g, a, a + 1)[0] for a in (-2, -1, 0))
print(round(I, 6), round(1 + 1/math.log(2), 6))  # 2.442695 2.442695
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Floor and ceiling functions (Wikipedia)](https://en.wikipedia.org/wiki/Floor_and_ceiling_functions)

## Q21 | mcq | Calculus · convolution of box functions | a | m=4
$g(x)=1$ for $x\in[0,1]$ and $g(x)=0$ otherwise. For real $x$ let $f(x)=\displaystyle\int_{-20}^{20}g(t)\,g(x-t)\,dt$. Then $f(x)$ equals:
- $x$ on $[0,1]$, $2-x$ on $[1,2]$, and $0$ otherwise
- $1+x$ on $[0,1)$, $1-x$ on $[1,2)$, and $0$ otherwise
- $1$ on $(-20,20)$, and $0$ otherwise
- none of the above

### Method 1: Shortcut, the integral is the length of an overlap
1. $g(t)g(x-t)=1$ exactly when $t\in[0,1]$ and $x-t\in[0,1]$, that is $t\in[0,1]\cap[x-1,x]$. This lies inside $[-20,20]$, so the limits do not matter.
2. For $0\le x\le1$ the overlap is $[0,x]$, of length $x$. For $1\le x\le2$ it is $[x-1,1]$, of length $2-x$. Otherwise the two intervals do not meet and $f(x)=0$.
3. So $f$ is the triangle of option (a). **Answer (a).**
4. (b) gives $f(0)=1$, but at $x=0$ the overlap is a single point; it also goes negative on $(1,2)$, which an integral of a non-negative function cannot do. (c) forgets that $g$ vanishes outside $[0,1]$.

### Check it by computer
```python
from scipy.integrate import quad
g = lambda x: 1.0 if 0 <= x <= 1 else 0.0
f = lambda x: quad(lambda t: g(t)*g(x - t), -2, 3, points=[0, 1, x - 1, x], limit=200)[0]
print([round(f(x), 4) for x in (-0.5, 0.3, 1.0, 1.6, 2.5)])  # [0.0, 0.3, 1.0, 0.4, 0.0]
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Convolution (Wikipedia)](https://en.wikipedia.org/wiki/Convolution)

## Q22 | mcq | Combinatorics · lines and intersection points | c | m=4
$n\ge3$ lines in a plane, no two parallel and no three through one point. All their points of intersection are joined to each other in pairs. How many new line segments does this create (segments not lying along the given lines)?
- $\frac{n(n-1)(n-2)}{8}$
- $\frac{n(n-1)(n-2)(n-3)}{6}$
- $\frac{n(n-1)(n-2)(n-3)}{8}$
- none of the above

### Method 1: Shortcut, all pairs of points minus pairs on a common line
1. There are $P=\binom n2$ intersection points, so $\binom P2$ segments in all.
2. Each given line holds $n-1$ of the points, so it already contains $\binom{n-1}{2}$ of those segments; over all lines, $n\binom{n-1}{2}$. (Two points lie on at most one common given line, so nothing is counted twice.)
3. New segments: $\binom{P}{2}-n\binom{n-1}{2}=\frac{n(n-1)(n-2)(n-3)}{8}$. **Answer (c).**
4. Test $n=4$: 6 points; each line holds 3, so 12 of the 15 pairs are old, and 3 are new. Formula (c) gives $\frac{24}{8}=3$; (a) gives 3 too, but (a) gives 7.5 at $n=5$, while (c) gives 15. (b) gives 4 at $n=4$.

### Method 2: Count by the two lines a new segment avoids
1. An intersection point is a pair of lines. Two points $\{p,q\}$ and $\{r,s\}$ give a new segment exactly when the pairs share no line, so the segment is fixed by 4 lines and a way to split them into two pairs.
2. $\binom n4$ choices of 4 lines, times 3 splittings: $3\binom n4=\frac{n(n-1)(n-2)(n-3)}{8}$.

### Check it by computer
```python
import sympy as sp
n = sp.symbols('n')
P = n*(n - 1)/2
print(sp.factor(P*(P - 1)/2 - n*(n - 1)*(n - 2)/2))  # n*(n - 3)*(n - 2)*(n - 1)/8
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Combination (Wikipedia)](https://en.wikipedia.org/wiki/Combination)

## Q23 | mcq | Sequences and series · counting by levels | b | m=4
A test has $n$ questions. For $i=1,2,\dots,n$, exactly $2^{n-i}$ students got at least $i$ questions wrong. The students gave $2047$ wrong answers in all. Find $n$.
- $10$
- $11$
- $12$
- $13$

### Method 1: Shortcut, add up "at least $i$" counts
1. A student with exactly $w$ wrong answers is counted once in each of the groups "at least 1", ..., "at least $w$". So the total number of wrong answers is the sum of the group sizes.
2. Total $=\sum_{i=1}^{n}2^{n-i}=2^{n-1}+\dots+2+1=2^n-1$.
3. $2^n-1=2047$ gives $2^n=2048$, so $n=11$. **Answer (b).**
4. Option (a) comes from writing the sum as $2^{n+1}-1$; the others from off-by-one slips.

### Check it by computer
```python
print([n for n in range(1, 20) if sum(2**(n - i) for i in range(1, n + 1)) == 2047])  # [11]
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Geometric series (Wikipedia)](https://en.wikipedia.org/wiki/Geometric_series)

## Q24 | mcq | Trigonometry · telescoping inverse tangents | a | m=4
For a positive integer $n$, find $\displaystyle\sum_{k=0}^{n}\tan^{-1}\frac{1}{k^2+k+1}$.
- $\tan^{-1}(n+1)$
- $\tan^{-1}\frac{1}{n+1}$
- $\tan^{-1}n$
- $\tan^{-1}\frac1n$

### Method 1: Shortcut, each term is a difference of two angles
1. $\frac{1}{k^2+k+1}=\frac{(k+1)-k}{1+k(k+1)}$, which is $\tan$ of $\tan^{-1}(k+1)-\tan^{-1}k$ (an angle in $[0,\frac{\pi}{2})$).
2. The sum telescopes: $\sum_{k=0}^{n}\left(\tan^{-1}(k+1)-\tan^{-1}k\right)=\tan^{-1}(n+1)-\tan^{-1}0=\tan^{-1}(n+1)$. **Answer (a).**
3. Check $n=1$: $\tan^{-1}1+\tan^{-1}\frac13=\tan^{-1}2$, as (a) says. (c) comes from shifting the telescoping index by one; (b) and (d) are less than $\frac{\pi}{4}$, but the $k=0$ term alone is $\frac{\pi}{4}$.

### Check it by computer
```python
import math
for n in (1, 5, 20):
    s = sum(math.atan(1/(k*k + k + 1)) for k in range(n + 1))
    print(round(s, 10) == round(math.atan(n + 1), 10))  # True
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Inverse trigonometric functions (Wikipedia)](https://en.wikipedia.org/wiki/Inverse_trigonometric_functions)

## Q25 | mcq | Geometry · largest equilateral triangle in a square | c | m=4
$d$ is the side of the largest equilateral triangle that fits inside a square of side $1$. Then:
- $d<1$
- $d=1$
- $1<d<\frac{2}{3^{1/4}}$
- $d\ge\frac{2}{3^{1/4}}$

### Method 1: Shortcut, tilt the triangle from a corner
1. A triangle with one side along a side of the square has $d=1$, so $d\ge1$, and tilting does better.
2. Put one vertex at the corner $(0,0)$ and the other two at $(1,t)$ and $(t,1)$. All three sides are equal when $1+t^2=2(1-t)^2$, that is $t=2-\sqrt3=\tan15^\circ$, and then $d=\sec15^\circ=\sqrt6-\sqrt2\approx1.035$. This is the known largest triangle, so $d>1$.
3. For the upper bound: a triangle of side $\frac{2}{3^{1/4}}$ has area $\frac{\sqrt3}{4}\cdot\frac{4}{\sqrt3}=1$, the whole area of the square, which a triangle cannot fill. So $d<\frac{2}{3^{1/4}}\approx1.52$. **Answer (c).**
4. (a) and (b) miss the tilted position; (d) is ruled out by the area.

### Check it by computer
```python
import math
t = 2 - math.sqrt(3)
sides = [math.hypot(1, t), math.hypot(t, 1), math.hypot(1 - t, t - 1)]
print([round(s, 6) for s in sides], round(2/3**0.25, 4))  # [1.035276, 1.035276, 1.035276] 1.5197
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Equilateral triangle (Wikipedia)](https://en.wikipedia.org/wiki/Equilateral_triangle)

## Q26 | mcq | Calculus · real roots of a quintic | b | m=4
Let $f(x)=(x^2+18)(x-4)x(x+4)-2$. Then:
- $f$ has exactly one real root
- $f$ has exactly 3 distinct real roots
- $f$ has 5 distinct real roots
- $f$ has a repeated root

### Method 1: Shortcut, $f$ is an odd function shifted down by 2
1. Put $g(x)=(x^2+18)(x^2-16)x=x^5+2x^3-288x$, so $f=g-2$. $g$ is odd with roots $0,\pm4$ only (the factor $x^2+18$ never vanishes).
2. $g'(x)=5x^4+6x^2-288$ is zero only at $x^2=\frac{-6+\sqrt{5796}}{10}\approx7.01$, i.e. $x\approx\pm2.65$. There $g$ has a local maximum near $595$ (at $-2.65$) and a local minimum near $-595$ (at $2.65$).
3. The line $y=2$ lies strictly between these turning values, so it meets the graph of $g$ three times: once in each of $(-4,-2.65)$, $(-2.65,0)$ and $(4,5)$. **Answer (b).**
4. (c) would need $g$ to have four turning points; it has two. (d) would need $2$ to be a turning value of $g$, which it is not. (a) ignores the large swings of $g$.

### Check it by computer
```python
import numpy as np
r = np.roots([1, 0, 2, 0, -288, -2])
print(sorted(round(float(z.real), 4) for z in r if abs(z.imag) < 1e-9))  # [-3.9982, -0.0069, 4.0018]
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Intermediate value theorem (Wikipedia)](https://en.wikipedia.org/wiki/Intermediate_value_theorem)

## Q27 | mcq | Calculus · limits using derivatives | a | m=4
Let $k$ be a positive integer and $f(x)=e^x-1$. Find $\displaystyle\lim_{x\to0}\frac{f(x)+f\left(\frac x2\right)+f\left(\frac{x}{2^2}\right)+\dots+f\left(\frac{x}{2^k}\right)}{x}$.
- $2-\frac{1}{2^k}$
- $2-\frac{1}{2^{k+1}}$
- $k$
- $2^{k+1}-1$

### Method 1: Shortcut, use $\frac{e^u-1}{u}\to1$ term by term
1. $\dfrac{f(x/2^j)}{x}=\dfrac{1}{2^j}\cdot\dfrac{e^{x/2^j}-1}{x/2^j}\to\dfrac{1}{2^j}$.
2. The limit is $\sum_{j=0}^{k}\frac{1}{2^j}=2-\frac{1}{2^k}$. **Answer (a).**
3. (b) counts one term too many; (c) treats every term as contributing $1$; (d) multiplies by $2^j$ instead of dividing.

### Check it by computer
```python
import math
k, x = 5, 1e-7
s = sum(math.expm1(x/2**j) for j in range(k + 1))/x
print(round(s, 6), 2 - 1/2**k)  # 1.96875 1.96875
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Exponential function (Wikipedia)](https://en.wikipedia.org/wiki/Exponential_function)

## Q28 | mcq | Calculus · squeeze theorem | b | m=4
Let $a_n=\dfrac{n^2}{\sqrt{n^6+1}}+\dfrac{n^2}{\sqrt{n^6+2}}+\dots+\dfrac{n^2}{\sqrt{n^6+n}}$ for $n\ge1$. Then $\lim_{n\to\infty}a_n$:
- does not exist
- is equal to $1$
- is equal to $e$
- is equal to $\frac1e$

### Method 1: Shortcut, squeeze between the smallest and largest term
1. There are $n$ terms, each between $\frac{n^2}{\sqrt{n^6+n}}$ and $\frac{n^2}{\sqrt{n^6+1}}$.
2. So $\frac{n^3}{\sqrt{n^6+n}}\le a_n\le\frac{n^3}{\sqrt{n^6+1}}$, and both bounds tend to $1$.
3. Hence $a_n\to1$. **Answer (b).**
4. $e$ and $\frac1e$ are bait from limits of the form $(1+\frac1n)^n$; nothing here is raised to a power that grows.

### Check it by computer
```python
import math
for n in (10, 100, 1000):
    print(round(sum(n*n/math.sqrt(n**6 + k) for k in range(1, n + 1)), 8))  # tends to 1
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Squeeze theorem (Wikipedia)](https://en.wikipedia.org/wiki/Squeeze_theorem)

## Q29 | mcq | Probability · expected maximum and minimum | d | m=4
Choose a 5-element subset of $\{1,2,\dots,90\}$; there are $\binom{90}{5}$ such subsets. For each, add its largest and smallest elements. What is the average of this sum over all subsets?
- $45$
- $46$
- $89$
- $91$

### Method 1: Shortcut, reflect $u\mapsto91-u$
1. Reflecting every element by $u\mapsto91-u$ maps 5-subsets one-to-one onto 5-subsets, and turns the smallest element $m$ into the largest, $91-m$.
2. So the average of the maximum equals $91$ minus the average of the minimum, and the average of max + min is $91$. **Answer (d).**
3. (a) and (b) are near the average of a single element ($45.5$); (c) is $90-1$, the sum for the most spread-out subsets only.

### Method 2: Direct formula
1. For a $k$-subset of $\{1,\dots,N\}$ the average minimum is $\frac{N+1}{k+1}$ and the average maximum is $\frac{k(N+1)}{k+1}$.
2. With $N=90$, $k=5$: $\frac{91}{6}+\frac{455}{6}=91$.

### Check it by computer
```python
from math import comb
N, k = 90, 5
tot = sum(m*comb(N - m, k - 1) for m in range(1, N + 1)) + sum(M*comb(M - 1, k - 1) for M in range(1, N + 1))
print(tot / comb(N, k))  # 91.0
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Order statistic (Wikipedia)](https://en.wikipedia.org/wiki/Order_statistic)

## Q30 | mcq | Sequences and series · telescoping products | b | m=4
Let $a_n=\dfrac{2^3-1}{2^3+1}\cdot\dfrac{3^3-1}{3^3+1}\cdots\dfrac{n^3-1}{n^3+1}$ for $n\ge2$. Then $\lim_{n\to\infty}a_n$:
- does not exist
- is equal to $\frac23$
- is equal to $1$
- is equal to $\frac12$

### Method 1: Shortcut, factor and let two products telescope
1. $\dfrac{k^3-1}{k^3+1}=\dfrac{k-1}{k+1}\cdot\dfrac{k^2+k+1}{k^2-k+1}$, and $k^2-k+1=(k-1)^2+(k-1)+1$.
2. $\prod_{k=2}^{n}\frac{k-1}{k+1}=\frac{1\cdot2}{n(n+1)}$, and $\prod_{k=2}^{n}\frac{k^2+k+1}{(k-1)^2+(k-1)+1}=\frac{n^2+n+1}{3}$.
3. So $a_n=\dfrac{2(n^2+n+1)}{3n(n+1)}\to\dfrac23$. **Answer (b).**
4. (c) assumes the factors, which tend to 1, give a product tending to 1; (a) is wrong because $a_n$ decreases and stays positive, so it must converge.

### Check it by computer
```python
from fractions import Fraction
a = Fraction(1)
for k in range(2, 2001):
    a *= Fraction(k**3 - 1, k**3 + 1)
print(a == Fraction(2*(2000**2 + 2000 + 1), 3*2000*2001), round(float(a), 6))  # True 0.666667
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Telescoping series (Wikipedia)](https://en.wikipedia.org/wiki/Telescoping_series)
