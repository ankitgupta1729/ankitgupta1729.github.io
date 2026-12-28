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
5. The trap is option (a): the familiar max–min inequality $\max_i\min_j a_{ij}\le\min_j\max_i a_{ij}$ needs the outer max to run over rows and the outer min over columns. Here both run over columns, so it does not apply.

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
