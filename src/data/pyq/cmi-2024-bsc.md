---
id: cmi-2024-bsc
exam: cmi
year: 2024
subject: Mathematics (B.Sc. Hons entrance)
title: CMI 2024, B.Sc. (Hons) Mathematics and Computer Science / Mathematics and Physics entrance
paper: https://www.cmi.ac.in/admissions/sample-qp/ugmath2024.pdf
source: official
status: verified
key: Every answer was checked against CMI's own solutions for the exam of 19 May 2024 (https://www.cmi.ac.in/admissions/sample-qp/ugmath2024-solutions.pdf), which give the Part A answers and model solutions for Part B.
marking: Part A, 40 points in 21 type-in questions numbered 2 to 22, no negative marks; it is used for screening (Part B is sure to be graded at 24 or more in Part A, or for the top 400 in Part A). Part B, 80 points in 6 problems with full written proofs (10, 15, 15, 10, 15 and 15 points). At least 2 hours are advised for Part B.
notes: Questions are restated in our own words; open CMI's paper for the exact wording. The paper numbers Part A from 2 (the instruction page counted as question 1), and CMI's solutions renumber them 1 to 21; here they are A2 to A22 and B1 to B6. Answers that are letter codes or two numbers separated by a comma are shown in full in the solution.
---

## A2 | num | Probability · total probability | 1 | m=2 neg=0 part=A hint="Answers to A2 and A3 are percentages, typed as the nearest whole number (for one third, type 33)."
A Covid test is right for 99% of people who have Covid and right for 99% of people who do not. In a city, $\tfrac1{1000}$ of the people have Covid. A person is picked uniformly at random. What is the probability (as a percentage, nearest integer) that the person tests positive?

### Method 1: Shortcut, add the two ways to test positive
1. Let $C$ = has Covid and $T$ = tests positive. A positive comes either from a sick person (true positive) or a healthy one (false positive).
2. $P(T)=P(C)\,P(T\mid C)+P(\text{not }C)\,P(T\mid\text{not }C)=\tfrac1{1000}(0.99)+\tfrac{999}{1000}(0.01)$.
3. $=\dfrac{0.99+9.99}{1000}=\dfrac{10.98}{1000}=1.098\%$.
4. The nearest integer is 1. **Answer: 1.**
5. The trap: answering 99 (the accuracy) or 0.1 (the share of sick people). Almost all positives here are false positives from the 99.9% who are healthy.

### Check it by computer
```python
from fractions import Fraction as F
pT = F(1, 1000) * F(99, 100) + F(999, 1000) * F(1, 100)
print(pT, float(100 * pT))  # 549/50000 1.098
```

### Sources
- [Lesson: Conditional probability and Bayes' theorem](/lessons/conditional-probability-bayes)
- [Wikipedia: Law of total probability](https://en.wikipedia.org/wiki/Law_of_total_probability)

## A3 | num | Probability · Bayes' theorem | 9 | m=2 neg=0 part=A hint="Type the percentage as the nearest whole number."
Same test and city as A2. A randomly chosen person has tested positive. What is the probability (percentage, nearest integer) that this person has Covid?

### Method 1: Shortcut, true positives over all positives
1. Bayes' theorem: $P(C\mid T)=\dfrac{P(C)\,P(T\mid C)}{P(T)}$.
2. The top is $\tfrac1{1000}\cdot0.99=\tfrac{0.99}{1000}$, and from A2 the bottom is $\tfrac{10.98}{1000}$.
3. $P(C\mid T)=\dfrac{0.99}{10.98}=\dfrac{11}{122}\approx9.02\%$. **Answer: 9.**
4. Why so low for a "99% accurate" test: out of 100,000 people, about 99 sick people test positive but about 999 healthy people also do. Only about 1 positive in 11 is real.

### Method 2: Count a population of 100,000
1. Sick: 100 people, of whom 99 test positive.
2. Healthy: 99,900 people, of whom 1% = 999 test positive.
3. Positives: $99+999=1098$, of whom 99 are sick: $\tfrac{99}{1098}=\tfrac{11}{122}\approx9.02\%$.

### Check it by computer
```python
from fractions import Fraction as F
pT = F(1, 1000) * F(99, 100) + F(999, 1000) * F(1, 100)
post = F(1, 1000) * F(99, 100) / pT
print(post, round(float(100 * post), 2))  # 11/122 9.02
```

### Sources
- [Lesson: Conditional probability and Bayes' theorem](/lessons/conditional-probability-bayes)
- [Wikipedia: Base rate fallacy](https://en.wikipedia.org/wiki/Base_rate_fallacy)

## A4 | num | Algebra · remainder theorem | 4 | m=1 neg=0 part=A
Let $p(x)=x^6+10x^5+11x^4+12x^3+13x^2-12x-11$. Find the remainder when $p(x)$ is divided by $x+1$.

### Method 1: Shortcut, the remainder theorem
1. Dividing by $x-a$ leaves the remainder $p(a)$. Here $x+1=x-(-1)$, so the remainder is $p(-1)$.
2. Even powers of $-1$ give $+1$ and odd powers give $-1$: $p(-1)=1-10+11-12+13+12-11$.
3. $=4$. **Answer: 4.**
4. The trap: computing $p(1)=24$ (the remainder for $x-1$), or forgetting that $-12x$ becomes $+12$.

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Wikipedia: Polynomial remainder theorem](https://en.wikipedia.org/wiki/Polynomial_remainder_theorem)

## A5 | num | Algebra · Vieta's formulas | 78 | m=2 neg=0 part=A
With $p(x)$ as in A4, let $z_1,\dots,z_6$ be its six complex roots. Find $\sum_{i=1}^6 z_i^2$.

### Method 1: Shortcut, square the sum and subtract the pairs
1. For a monic polynomial $x^6+a_5x^5+a_4x^4+\dots$, Vieta gives $\sum z_i=-a_5$ and $\sum_{i<j}z_iz_j=a_4$.
2. Here $\sum z_i=-10$ and $\sum_{i<j}z_iz_j=11$.
3. $\sum z_i^2=\left(\sum z_i\right)^2-2\sum_{i<j}z_iz_j=100-22=78$. **Answer: 78.**
4. The trap: using $+10$ for $\sum z_i$ does no harm here because it is squared, but writing $(\sum z_i)^2+2\sum z_iz_j=122$ does.

### Check it by computer
```python
import numpy as np
roots = np.roots([1, 10, 11, 12, 13, -12, -11])
print(np.round(np.sum(roots**2), 9))  # (78+0j)
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Wikipedia: Vieta's formulas](https://en.wikipedia.org/wiki/Vieta%27s_formulas)

## A6 | long | Calculus · intermediate value theorem | - | m=2 neg=0 part=A hint="On the paper this answer is typed as two numbers separated by a comma: n, then the number of the theorem." note="Typed answer on the paper: 0,3"
With $p(x)$ as in A4, find an integer $n$ of least possible absolute value such that $p$ has a real root between $n$ and $n+1$, and say which theorem justifies it. Theorems: 1 factor theorem, 2 mean value theorem, 3 intermediate value theorem, 4 fundamental theorem of algebra, 5 fundamental theorem of calculus.

### Method 1: Shortcut, a sign change on [0, 1]
1. The smallest possible $|n|$ is 0, so try $n=0$ first: $p(0)=-11<0$ and $p(1)=1+10+11+12+13-12-11=24>0$.
2. $p$ is a polynomial, so it is continuous. A continuous function that changes sign on $[0,1]$ has a zero in between: that is the **intermediate value theorem**, theorem 3.
3. So $n=0$ works, and no integer has a smaller absolute value. **Answer: 0,3.**
4. Side remark from CMI's solutions: $p(-1)=4>0$ too, so there is also a root in $(-1,0)$, but $|-1|=1$ is larger than 0.
5. Why not the others: the mean value theorem is about the derivative, not zeros; the fundamental theorem of algebra promises six complex roots but says nothing about where real ones lie; the factor theorem needs a root you already know.

### Check it by computer
```python
import numpy as np
r = np.roots([1, 10, 11, 12, 13, -12, -11])
print(sorted(x.real for x in r if abs(x.imag) < 1e-9))  # about -8.895, -1.282, -0.657, 0.774
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Wikipedia: Intermediate value theorem](https://en.wikipedia.org/wiki/Intermediate_value_theorem)

## A7 | num | Number theory · powers modulo 7 | 34 | m=3 neg=0 part=A
A frog jumps once per unit time and is at $x=2^i$ at time $t=i$. How many numbers of the form $7n+1$ ($n$ an integer) does it visit from $t=0$ to $t=99$, both ends included?

### Method 1: Shortcut, powers of 2 repeat with period 3 mod 7
1. Remainders of $2^i$ on division by 7: $1,2,4,1,2,4,\dots$ because $2^3=8\equiv1\pmod 7$.
2. So $2^i\equiv1\pmod7$ exactly when $3\mid i$.
3. The multiples of 3 from 0 to 99 are $0,3,\dots,99$: $\tfrac{99}{3}+1=34$ of them.
4. The positions $2^i$ are all different, so they are 34 different numbers. **Answer: 34.**
5. The trap: forgetting $t=0$ (position $2^0=1=7\cdot0+1$), which gives 33.

### Check it by computer
```python
print(len({2**i for i in range(100) if 2**i % 7 == 1}))  # 34
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Wikipedia: Multiplicative order](https://en.wikipedia.org/wiki/Multiplicative_order)

## A8 | num | Number theory · triangular numbers modulo 7 | 29 | m=3 neg=0 part=A
A second frog starts at $x=0$ and, just after time $t=i$, jumps $i+1$ steps to the right, so at $t=0,1,2,3,\dots$ it is at $0,1,3,6,\dots$. How many numbers of the form $7n+1$ does it visit from $t=0$ to $t=99$, both ends included?

### Method 1: Shortcut, triangular numbers repeat with period 7 mod 7
1. At time $t$ the frog is at $T_t=0+1+\dots+t=\tfrac{t(t+1)}2$.
2. $T_{t+7}-T_t=7t+28$, a multiple of 7, so the remainders repeat every 7 steps. For $t=0,\dots,6$ they are $0,1,3,6,3,1,0$.
3. Remainder 1 appears at $t\equiv1$ and $t\equiv5\pmod7$: twice in each block of 7.
4. $t=0,\dots,97$ is 14 full blocks, giving 28. The leftover times are $t=98\equiv0$ and $t=99\equiv1$; the second one counts. Total 29.
5. The positions $T_t$ are all different (the frog only moves right), so they are 29 different numbers. **Answer: 29.**

### Check it by computer
```python
pos = {t*(t+1)//2 for t in range(100)}
print(len([p for p in pos if p % 7 == 1]))  # 29
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Wikipedia: Triangular number](https://en.wikipedia.org/wiki/Triangular_number)

## A9 | num | Vectors · planes from a dot product | 6 | m=1 neg=0 part=A hint="Type the number of the option."
Let $O=(0,0,0)$, $P=(19,5,2024)$, $Q=(x,y,z)$, $\mathbf u=\overrightarrow{OP}$ and $\mathbf v=\overrightarrow{OQ}$. Describe the set $\{Q:\mathbf u\cdot\mathbf v=2024\}$. Options: 1 the empty set, 2 a single point, 3 a line, 4 a pair of lines, 5 a circle, 6 a plane perpendicular to $\mathbf u$, 7 a plane parallel to $\mathbf u$, 8 an infinite cone, 9 a finite cone, 10 a sphere, 11 none of these.

### Method 1: Shortcut, one linear equation is a plane
1. $\mathbf u\cdot\mathbf v=19x+5y+2024z=2024$ is one linear equation in $x,y,z$: a plane.
2. Its normal vector is $(19,5,2024)=\mathbf u$, so the plane is perpendicular to $\mathbf u$. **Answer: 6.**
3. Why not 7: a plane parallel to $\mathbf u$ would contain the direction $\mathbf u$, but moving along $\mathbf u$ changes $\mathbf u\cdot\mathbf v$.

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Wikipedia: Plane (mathematics)](https://en.wikipedia.org/wiki/Plane_(mathematics))

## A10 | num | Vectors · cones from a fixed angle | 8 | m=2 neg=0 part=A hint="Type the number of the option from A9's list."
With the same notation and options as A9, describe the set $\{Q:\mathbf u\cdot\mathbf v=-2024\sqrt{\mathbf v\cdot\mathbf v}\}$.

### Method 1: Shortcut, a fixed angle with u
1. $Q=O$ is in the set (both sides are 0).
2. For $\mathbf v\ne\mathbf 0$, divide by $|\mathbf u|\,|\mathbf v|$: the angle $\theta$ between $\mathbf u$ and $\mathbf v$ satisfies $\cos\theta=-\dfrac{2024}{|\mathbf u|}$.
3. $|\mathbf u|^2=19^2+5^2+2024^2=2024^2+386$, so $|\mathbf u|>2024$ and $-1<\cos\theta<0$: a fixed obtuse angle that really occurs.
4. All vectors making one fixed angle with $\mathbf u$, together with $O$, fill a cone with vertex $O$ and axis along $-\mathbf u$. Any length of $\mathbf v$ is allowed, so it is infinite. **Answer: 8.**
5. Why not 9: nothing bounds $|\mathbf v|$. Why it is only one nappe (not a double cone): the angle with $\mathbf u$ is obtuse, so $-\mathbf v$ is not in the set. CMI's list calls this an infinite cone.

### Check it by computer
```python
import numpy as np
u = np.array([19, 5, 2024.0])
c = -2024 / np.linalg.norm(u)
print(round(c, 8), np.degrees(np.arccos(c)))  # about -0.99995289, about 179.44 degrees
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Wikipedia: Cone](https://en.wikipedia.org/wiki/Cone)

## A11 | num | Vectors · spheres from a dot product | 10 | m=2 neg=0 part=A hint="Type the number of the option from A9's list."
With the same notation and options as A9, describe the set $\{Q:\mathbf u\cdot\mathbf v=2024\,(\mathbf v\cdot\mathbf v)\}$.

### Method 1: Shortcut, complete the square
1. Divide by 2024: $|\mathbf v|^2-\tfrac1{2024}\,\mathbf u\cdot\mathbf v=0$.
2. Complete the square: $\left|\mathbf v-\tfrac{\mathbf u}{4048}\right|^2=\dfrac{|\mathbf u|^2}{4048^2}$.
3. That is a sphere with centre $\tfrac{1}{4048}(19,5,2024)$ and radius $\tfrac{|\mathbf u|}{4048}$; it passes through $O$. **Answer: 10.**
4. Why not 6: the right side has $\mathbf v\cdot\mathbf v=x^2+y^2+z^2$, which makes the equation quadratic, not linear.

### Method 2: Coordinates
1. $19x+5y+2024z=2024(x^2+y^2+z^2)$.
2. All three squares have the same coefficient and there are no cross terms, which is exactly the shape of a sphere's equation; the radius squared works out positive, as in Method 1.

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Wikipedia: Sphere](https://en.wikipedia.org/wiki/Sphere)

## A12 | num | Number theory · counting divisors | 54 | m=2 neg=0 part=A
A factor of $n$ is an integer $d$ with $n=qd$ for some integer $q$. Given $2024=8\times11\times23$, how many even positive integers are factors of $2024^2$?

### Method 1: Shortcut, fix the power of 2 to be at least 1
1. $2024=2^3\cdot11\cdot23$, so $2024^2=2^6\cdot11^2\cdot23^2$.
2. A positive factor is $2^a11^b23^c$ with $0\le a\le6$, $0\le b\le2$, $0\le c\le2$.
3. Even means $a\ge1$: 6 choices for $a$, 3 for $b$, 3 for $c$, so $6\cdot3\cdot3=54$. **Answer: 54.**
4. The trap: counting all factors, $7\cdot3\cdot3=63$; the 9 odd ones ($a=0$) must go.

### Check it by computer
```python
import sympy as sp
print(sum(1 for d in sp.divisors(2024**2) if d % 2 == 0))  # 54
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Wikipedia: Divisor function](https://en.wikipedia.org/wiki/Divisor_function)

## A13 | num | Number theory · difference of squares | 22 | m=3 neg=0 part=A hint="Type a whole number, or the word infinite if there are infinitely many."
How many ordered pairs $(a,b)$ of positive integers satisfy $a^2-b^2=2024^2$?

### Method 1: Shortcut, factor as (a minus b)(a plus b)
1. $a^2-b^2=(a-b)(a+b)=N$ with $N=2024^2=2^6\cdot11^2\cdot23^2$. Put $d=a-b$ and $e=a+b$, so $de=N$ and $0<d<e$ (since $b>0$).
2. $a=\tfrac{d+e}2$ and $b=\tfrac{e-d}2$ are integers exactly when $d$ and $e$ have the same parity. Their product is even, so both must be even.
3. Both even means $d=2^j11^k23^l$ with $1\le j\le5$ and $0\le k,l\le2$: $5\cdot3\cdot3=45$ choices of $d$.
4. One of them is $d=2024$, where $d=e$ and $b=0$: not allowed. The other 44 pair up as $d<e$ and $e<d$, so there are 22 with $d<e$.
5. Each such $d$ gives exactly one pair $(a,b)$, so there are finitely many: 22. **Answer: 22.**
6. Traps: allowing $j$ in step 3 to be 0 or 6 (then $e$ or $d$ is odd); and counting $d>e$ as well, which gives negative $b$.

### Check it by computer
```python
import sympy as sp
N = 2024**2
pairs = [((d + N//d)//2, (N//d - d)//2) for d in sp.divisors(N)
         if d < N//d and (d + N//d) % 2 == 0]
print(len(pairs), all(a*a - b*b == N for a, b in pairs))  # 22 True
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Wikipedia: Difference of two squares](https://en.wikipedia.org/wiki/Difference_of_two_squares)

## A14 | num | Combinatorics · lattice paths | 0 | m=1 neg=0 part=A
A good path is a sequence of points in the plane where each step adds 1 to exactly one coordinate. (There are 924 good paths from $(0,0)$ to $(6,6)$.) How many good paths from $(0,0)$ to $(6,6)$ pass through both $(1,4)$ and $(2,3)$?

### Method 1: Shortcut, coordinates never go down
1. Along a good path both coordinates only increase, so of any two points on it, one is at least the other in both coordinates.
2. $(1,4)$ to $(2,3)$ needs $y$ to fall from 4 to 3; $(2,3)$ to $(1,4)$ needs $x$ to fall from 2 to 1. Neither is possible.
3. So no good path visits both. **Answer: 0.**

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Wikipedia: Lattice path](https://en.wikipedia.org/wiki/Lattice_path)

## A15 | num | Combinatorics · lattice paths | 180 | m=2 neg=0 part=A
With good paths as in A14, how many good paths from $(0,0)$ to $(6,6)$ pass through both $(1,2)$ and $(3,4)$?

### Method 1: Shortcut, multiply the three legs
1. From $(p,q)$ to $(r,s)$ with $r\ge p$, $s\ge q$ there are $\binom{(r-p)+(s-q)}{r-p}$ good paths: choose which steps go right.
2. $(0,0)\to(1,2)$: $\binom31=3$. $(1,2)\to(3,4)$: $\binom42=6$. $(3,4)\to(6,6)$: $\binom53=10$.
3. The legs are independent, so $3\cdot6\cdot10=180$. **Answer: 180.**

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Wikipedia: Lattice path](https://en.wikipedia.org/wiki/Lattice_path)

## A16 | num | Combinatorics · inclusion and exclusion | 376 | m=3 neg=0 part=A
With good paths as in A14, how many good paths from $(0,0)$ to $(6,6)$ miss both $(1,2)$ and $(3,4)$?

### Method 1: Shortcut, inclusion and exclusion
1. Through $(1,2)$: $\binom31\binom95=3\cdot126=378$.
2. Through $(3,4)$: $\binom73\binom53=35\cdot10=350$.
3. Through both: 180 (A15). Through at least one: $378+350-180=548$.
4. Missing both: $924-548=376$. **Answer: 376.**
5. The trap: subtracting $378+350$ from 924 without adding back the 180 paths counted twice; that gives a negative number, which is a clear warning sign.

### Check it by computer
```python
from itertools import combinations
count = 0
for right in combinations(range(12), 6):      # which of the 12 steps go right
    x = y = 0; pts = {(0, 0)}
    for k in range(12):
        if k in right: x += 1
        else: y += 1
        pts.add((x, y))
    count += (1, 2) not in pts and (3, 4) not in pts
print(count)  # 376
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Wikipedia: Inclusion–exclusion principle](https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle)

## A17 | num | Logic · functions and quantifiers | 1 | m=1 neg=0 part=A hint="Type the number of the option."
$f$ is a function with domain $X$ and codomain $Y$, where $|X|>1$ and $|Y|>1$; nothing else is known. Choose the single correct option for the statement S: "for each $x$ in $X$ there is a $y$ in $Y$ with $f(x)=y$". Options (shared with A18 to A20): 1 S is always true; 2 S is always false; 3 S holds if and only if $f$ is one-to-one; 4 if S holds then $f$ is one-to-one, but not conversely; 5 if $f$ is one-to-one then S holds, but not conversely; 6 S holds if and only if $f$ is onto; 7 if S holds then $f$ is onto, but not conversely; 8 if $f$ is onto then S holds, but not conversely; 9 S holds if and only if $f$ is constant; 10 if S holds then $f$ is constant, but not conversely; 11 if $f$ is constant then S holds, but not conversely; 12 none of these.

### Method 1: Shortcut, this is just the definition of a function
1. A function assigns to every $x$ in its domain a value $f(x)$ in the codomain. Take $y=f(x)$.
2. So S holds for every function. **Answer: 1.**
3. The trap: reading S as "onto" (that is A18, with the quantifiers swapped).

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Wikipedia: Function (mathematics)](https://en.wikipedia.org/wiki/Function_(mathematics))

## A18 | num | Logic · functions and quantifiers | 6 | m=1 neg=0 part=A hint="Type the number of the option from A17's list."
Same set-up and options as A17. S: "for each $y$ in $Y$ there is an $x$ in $X$ with $f(x)=y$".

### Method 1: Shortcut, every y is hit
1. "Every element of the codomain is a value of $f$" is word for word the definition of onto (surjective).
2. So S holds exactly when $f$ is onto. **Answer: 6.**
3. Why not 7 or 8: S and "onto" are the same statement, so both directions hold.

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Wikipedia: Surjective function](https://en.wikipedia.org/wiki/Surjective_function)

## A19 | num | Logic · functions and quantifiers | 2 | m=1 neg=0 part=A hint="Type the number of the option from A17's list."
Same set-up and options as A17. S: "there is a unique $x$ in $X$ such that $f(x)=y$ for every $y$ in $Y$".

### Method 1: Shortcut, one value cannot equal two different things
1. S needs one $x$ with $f(x)$ equal to every $y$ in $Y$ at once.
2. $Y$ has at least two different elements $y_1\ne y_2$, and $f(x)$ is a single element, so $f(x)=y_1$ and $f(x)=y_2$ cannot both hold.
3. No such $x$ exists, let alone a unique one: S is always false. **Answer: 2.**
4. The trap: reading the quantifiers in the order "for every $y$ there is a unique $x$", which would describe a one-to-one and onto function. The order in S puts "there is" first.

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Wikipedia: Quantifier (logic)](https://en.wikipedia.org/wiki/Quantifier_(logic))

## A20 | num | Logic · functions and quantifiers | 9 | m=1 neg=0 part=A hint="Type the number of the option from A17's list."
Same set-up and options as A17. S: "there is a unique $y$ in $Y$ such that $f(x)=y$ for every $x$ in $X$".

### Method 1: Shortcut, one y that every x is sent to
1. If S holds, every $x$ is sent to the same $y$: $f$ is constant.
2. If $f$ is constant with value $c$, then $y=c$ works, and no other $y$ does (each $f(x)$ is $c$, and $X$ is not empty), so it is unique: S holds.
3. Both directions hold. **Answer: 9.**
4. Why not 10 or 11: those claim one direction fails, but both directions were just proved.

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Wikipedia: Constant function](https://en.wikipedia.org/wiki/Constant_function)

## A21 | long | Calculus · derivative at a local maximum | - | m=3 neg=0 part=A hint="On the paper this answer is typed as 9 letters, one per blank, with no spaces." note="Typed answer on the paper: AEJKEILEI (9 letters)"
$f:\mathbb R\to\mathbb R$ is differentiable and has a local maximum at $a$: there are $m<a<M$ with $f(a)\ge f(x)$ for all $x\in[m,M]$. Fill blanks 1 to 9 of this proof that $f'(a)=0$. "For sufficiently __1__ $h>0$, we are given $f(a+h)$ __2__ __3__. So for such $h$ the quantity __4__ must be __5__ __6__. Letting $h\to0$ from the right, __7__ must be __8__ __9__." Options (shared with A22): A small, B large, C $\ge$, D $>$, E $\le$, F $<$, G $=$, H $\ne$, I $0$, J $f(a)$, K $\dfrac{f(a+h)-f(a)}h$, L $f'(a)$, M $f$ is differentiable, N $f$ is continuous.

### Method 1: Shortcut, the right-hand difference quotient is never positive
1. For **small** (A) $h>0$, namely $h\le M-a$, the point $a+h$ lies in $[m,M]$, so $f(a+h)\le f(a)$: blanks 2 and 3 are **E**, **J**.
2. Then the quotient $\dfrac{f(a+h)-f(a)}h$ (**K**) has numerator $\le0$ and denominator $>0$, so it is $\le0$: blanks 5 and 6 are **E**, **I**.
3. A limit of numbers that are all $\le0$ is $\le0$. The right-hand limit of the quotient is $f'(a)$ (**L**), so $f'(a)\le0$: **E**, **I**.
4. **Answer: AEJKEILEI.**
5. Traps: "large" fails because $a+h$ must stay inside $[m,M]$; strict signs (D or F) fail because $f$ may be flat near $a$, giving quotient exactly 0; and limits only keep weak inequalities anyway.

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Wikipedia: Fermat's theorem (stationary points)](https://en.wikipedia.org/wiki/Fermat%27s_theorem_(stationary_points))

## A22 | long | Calculus · derivative at a local maximum | - | m=2 neg=0 part=A hint="On the paper this answer is typed as 7 letters, one per blank, with no spaces." note="Typed answer on the paper: LCILGIM (7 letters)"
Continue A21's proof, with the same options, for blanks 10 to 16: "A parallel argument for suitable negative $h$ gives that __10__ must be __11__ __12__. Combining both gives the result: __13__ __14__ __15__. The limits used exist because __16__."

### Method 1: Shortcut, from the left the quotient is never negative
1. For small $h<0$, still $f(a+h)\le f(a)$, but now the denominator $h$ is negative, so the quotient is $\ge0$.
2. Letting $h\to0$ from the left gives $f'(a)$ (**L**) $\ge$ (**C**) $0$ (**I**).
3. Together with $f'(a)\le0$ from A21: $f'(a)$ (**L**) $=$ (**G**) $0$ (**I**).
4. Both one-sided limits exist and equal $f'(a)$ because $f$ is differentiable (**M**).
5. **Answer: LCILGIM.**
6. Trap: N ($f$ is continuous) is not enough; $|x|$ is continuous at 0 but its difference quotient has no limit there.

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Wikipedia: Fermat's theorem (stationary points)](https://en.wikipedia.org/wiki/Fermat%27s_theorem_(stationary_points))

## B1 | long | Calculus · area and volume of revolution | - | m=10 neg=0 part=B
(a) Among regions $R$ in the first quadrant bounded below by $y=x^2-x^3$ and above by a line $y=kx$ ($k$ a constant), whose whole boundary lies on these two graphs, sketch the one with the largest finite area, and give the coordinates of every point where the two graphs meet on its boundary.
(b) $R$ is rotated about the $y$-axis. Set up the volume of the solid with justification, far enough that only routine algebra or calculus is left (the final number is not required).

### Method 1: Shortcut, the best line is the tangent through the origin
1. Every line $y=kx$ passes through the origin, and so does the curve. Where else do they meet? $x^2-x^3=kx$ gives $x=0$ or $x^2-x+k=0$.
2. If $0<k<\tfrac14$, the quadratic has roots $0<x_1<x_2<1$. Near 0 the curve ($\approx x^2$) is below the line, so the enclosed region is the strip over $[0,x_1]$. Its area $A(k)=\int_0^{x_1}(kx-x^2+x^3)\,dx$ has $A'(k)=\int_0^{x_1}x\,dx>0$ (the integrand vanishes at $x_1$, so moving $x_1$ adds nothing), so the area grows with $k$.
3. If $k>\tfrac14$, the line is above the curve for every $x>0$ and the curve leaves the first quadrant at $x=1$, so nothing is enclosed: the region would be unbounded. If $k\le0$ the line is not above the curve in the first quadrant at all.
4. So the largest region comes from $k=\tfrac14$, where $x^2-x^3-\tfrac x4=-x\left(x-\tfrac12\right)^2$: the line touches the curve at $x=\tfrac12$.
5. **(a) $R$ lies between $y=x^2-x^3$ (below) and $y=\tfrac x4$ (above) for $0\le x\le\tfrac12$; the graphs meet at $(0,0)$ and touch at $(\tfrac12,\tfrac18)$.** Its area is $\int_0^{1/2}x\left(x-\tfrac12\right)^2dx=\tfrac1{192}$.

```figure The region R (shaded) between the cubic and its tangent line from the origin. The line and the curve meet at the origin and touch at (1/2, 1/8); past that point the line stays above the curve, so no larger region is enclosed.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graph of y equals x squared minus x cubed for x from 0 to 1, with the line y equals x over 4 touching it at one half, one eighth. The thin region between them from x equals 0 to one half is shaded.">
<rect width="560" height="300" fill="#f7f8fe"/>
<line x1="40" y1="250" x2="530" y2="250" stroke="#64748b" stroke-width="1.5"/>
<line x1="60" y1="270" x2="60" y2="25" stroke="#64748b" stroke-width="1.5"/>
<text x="520" y="270" font-size="14" fill="#1b2160">x</text>
<text x="68" y="36" font-size="14" fill="#1b2160">y</text>
<polygon points="60.0,250.0 67.2,244.4 74.4,238.8 81.7,233.2 88.9,227.6 96.1,222.0 103.3,216.4 110.6,210.8 117.8,205.2 125.0,199.6 132.2,194.0 139.5,188.4 146.7,182.8 153.9,177.2 161.1,171.6 168.4,165.9 175.6,160.3 182.8,154.7 190.0,149.1 197.3,143.5 204.5,137.9 211.7,132.3 218.9,126.7 226.2,121.1 233.4,115.5 240.6,109.9 247.8,104.3 255.1,98.7 262.3,93.1 269.5,87.5 262.3,93.3 255.1,99.4 247.8,105.9 240.6,112.6 233.4,119.5 226.2,126.6 218.9,133.9 211.7,141.3 204.5,148.7 197.3,156.2 190.0,163.6 182.8,171.1 175.6,178.4 168.4,185.5 161.1,192.5 153.9,199.3 146.7,205.9 139.5,212.1 132.2,218.0 125.0,223.6 117.8,228.7 110.6,233.3 103.3,237.5 96.1,241.2 88.9,244.2 81.7,246.7 74.4,248.5 67.2,249.6" fill="#b7791f" fill-opacity="0.35" stroke="none"/>
<polyline points="60.0,250.0 67.2,249.6 74.5,248.5 81.7,246.7 89.0,244.2 96.2,241.1 103.5,237.5 110.7,233.3 118.0,228.6 125.2,223.4 132.4,217.9 139.7,211.9 146.9,205.7 154.2,199.1 161.4,192.3 168.7,185.2 175.9,178.0 183.2,170.7 190.4,163.3 197.6,155.8 204.9,148.3 212.1,140.9 219.4,133.5 226.6,126.2 233.9,119.1 241.1,112.1 248.4,105.4 255.6,99.0 262.8,92.8 270.1,87.1 277.3,81.7 284.6,76.7 291.8,72.2 299.1,68.3 306.3,64.9 313.6,62.0 320.8,59.8 328.0,58.3 335.3,57.5 342.5,57.5 349.8,58.2 357.0,59.8 364.3,62.3 371.5,65.6 378.8,70.0 386.0,75.3 393.2,81.7 400.5,89.1 407.7,97.7 415.0,107.4 422.2,118.3 429.5,130.4 436.7,143.9 444.0,158.6 451.2,174.7 458.5,192.2 465.7,211.2 472.9,231.6 480.2,253.5" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="60" y1="250" x2="319.8" y2="48.5" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="60" cy="250" r="5" fill="#1b2160"/>
<circle cx="269.5" cy="87.5" r="5" fill="#1b2160"/>
<text x="68" y="285" font-size="14" fill="#1b2160">(0, 0)</text>
<text x="160" y="80" font-size="14" fill="#1b2160">(1/2, 1/8)</text>
<text x="300" y="40" font-size="14" fill="#e8553a">y = x/4</text>
<text x="400" y="60" font-size="14" fill="#2a3bd1">y = x² − x³</text>
<text x="474" y="268" font-size="14" fill="#1b2160">1</text>
<line x1="208" y1="188" x2="180" y2="170" stroke="#b7791f" stroke-width="1.5"/>
<text x="210" y="202" font-size="15" fill="#b7791f">R</text>
</svg>
```

6. (b) Shells: the vertical strip of $R$ at $x$ (from $y=x^2-x^3$ up to $y=\tfrac x4$, width $dx$) sweeps a thin cylinder of radius $x$, height $\tfrac x4-x^2+x^3$ and thickness $dx$. $R$ lies on one side of the axis, so the shells do not overlap and their volumes add up:
$$V=2\pi\int_0^{1/2}x\left(\tfrac x4-x^2+x^3\right)dx=2\pi\int_0^{1/2}x^2\left(x-\tfrac12\right)^2dx.$$
7. This is a polynomial integral, so the set-up is complete. (Carrying it out, which was not asked: $V=\dfrac{\pi}{480}$.)

### Method 2: Washers (the slicing CMI also shows)
1. For $0\le y\le\tfrac18$, the horizontal slice of $R$ runs from the line ($x=4y$) to the curve ($x=c(y)$, where $c$ inverts $y=x^2-x^3$ on $[0,\tfrac12]$; the curve is increasing there since $y'=2x-3x^2>0$).
2. Rotating gives a washer of outer radius $c(y)$ and inner radius $4y$: $V=\pi\int_0^{1/8}c(y)^2\,dy-\pi\int_0^{1/8}16y^2\,dy$.
3. The second term is a cone of radius $\tfrac12$ and height $\tfrac18$: $\tfrac\pi3\cdot\tfrac14\cdot\tfrac18=\tfrac{\pi}{96}$.
4. In the first term substitute $y=x^2-x^3$, $dy=(2x-3x^2)\,dx$: $\pi\int_0^{1/2}x^2(2x-3x^2)\,dx$. Again only routine work is left; it equals $\tfrac\pi{80}$, and $\tfrac\pi{80}-\tfrac\pi{96}=\tfrac\pi{480}$, matching Method 1.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
print(sp.factor(x**2 - x**3 - x/4))                                       # -x*(2*x - 1)**2/4
print(sp.integrate(x/4 - x**2 + x**3, (x, 0, sp.Rational(1, 2))))         # 1/192
print(sp.integrate(2*sp.pi*x*(x/4 - x**2 + x**3), (x, 0, sp.Rational(1, 2))))  # pi/480
print(sp.pi*sp.integrate(x**2*(2*x - 3*x**2), (x, 0, sp.Rational(1, 2))) - sp.pi/96)  # pi/480
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Wikipedia: Shell integration](https://en.wikipedia.org/wiki/Shell_integration)

## B2 | long | Calculus · functions defined by integrals | - | m=15 neg=0 part=B
Let $g(x)=\displaystyle\int_{10}^{x}\log_{10}\!\left(\log_{10}\left(t^2-1000t+10^{1000}\right)\right)dt$.
(a) Find the domain of $g$. Then find, saying which answers are exact and which approximate: (b) $g(1000)$; (c) the $x$ in $[10,1000]$ where $g$ has the largest slope; (d) the $x$ in $[10,1000]$ where $g$ has the smallest slope; (e) $\lim_{x\to\infty}\dfrac{\ln x}{g(x)}$, if it exists.

### Method 1: Shortcut, 10 to the 1000 swamps everything
1. Write $q(t)=t^2-1000t+10^{1000}=(t-500)^2+10^{1000}-250000$. So $q(t)\ge10^{1000}-250000>10$ for every real $t$.
2. Hence $\log_{10}q(t)>1$, so the outer $\log_{10}$ is defined and positive. The integrand $h(t)=\log_{10}(\log_{10}q(t))$ is continuous on all of $\mathbb R$, so the integral exists for every $x$ (for $x<10$ it is the negative of $\int_x^{10}$). **(a) The domain is all real numbers (exact).**
3. (b) On $[10,1000]$, $t^2-1000t$ lies between $-250000$ and $0$, so $q(t)=10^{1000}(1+\varepsilon)$ with $|\varepsilon|\le2.5\times10^{-995}$. Then $\log_{10}q(t)=1000+\log_{10}(1+\varepsilon)$ and $h(t)=3$ up to an error far below $10^{-990}$.
4. So $g(1000)\approx3\times(1000-10)=2970$. **(b) $g(1000)\approx2970$ (approximate; it is a hair below 2970, since $q(t)\le10^{1000}$ on this interval).**
5. (c), (d) By the fundamental theorem of calculus, $g'(x)=h(x)$. Both logarithms are increasing (and the inner one is above 1), so $h$ is largest or smallest exactly where $q$ is.
6. $q(t)=(t-500)^2+\text{const}$ is smallest at $t=500$ and largest where $|t-500|$ is largest: at $t=10$ it is 490, at $t=1000$ it is 500. **(c) Largest slope at $x=1000$ (exact). (d) Smallest slope at $x=500$ (exact).** The slopes differ only around the 995th decimal place, but the comparison is exact.
7. (e) From step 1, $h(t)\ge\log_{10}\log_{10}(10^{1000}-250000)>2.99$ for every $t$, so for $x>10$, $g(x)>2.99(x-10)$.
8. Then $0<\dfrac{\ln x}{g(x)}<\dfrac{\ln x}{2.99(x-10)}\to0$, because $\ln x$ grows more slowly than $x$. **(e) The limit is 0 (exact).**

### Method 2: L'Hôpital for (e)
1. Both $\ln x$ and $g(x)$ tend to $\infty$, and $g'(x)=h(x)$ exists. L'Hôpital gives $\lim\dfrac{1/x}{h(x)}$.
2. $h(x)>2.99$ always, so $\dfrac{1/x}{h(x)}\to0$. Same answer.

### Check it by computer
```python
from mpmath import mp, mpf, log10
mp.dps = 1100                                    # enough digits to see 10**1000
h = lambda t: log10(log10(t*t - 1000*t + mpf(10)**1000))
print(mp.nstr(h(500), 5), mp.nstr(h(1000), 5))   # 3.0 3.0
print(h(1000) > h(10) > h(500))                  # True
gap = max(3 - h(t) for t in range(10, 1001))     # how far h falls below 3 (integer points)
print(mp.nstr(gap, 3), mp.nstr(990 * gap, 3))    # the whole error in g(1000) is below 990*gap
# about 4.72e-999 and 4.67e-996
```

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Wikipedia: Fundamental theorem of calculus](https://en.wikipedia.org/wiki/Fundamental_theorem_of_calculus)

## B3 | long | Algebra · Schur's inequality | - | m=15 neg=0 part=B
(a) For non-negative $a,b,c$ and any real $r>0$, prove that
$$a^r(a-b)(a-c)+b^r(b-a)(b-c)+c^r(c-a)(c-b)\ge0,$$
and say exactly when equality holds. (Hint on the paper: assume $a\ge b\ge c$ and work with the first two terms.)
(b) Deduce an inequality with $a^4+b^4+c^4+abc(a+b+c)$ on one side.
(c) Show that if $a,b,c>0$ and $abc=1$, then
$$a^4+b^4+c^4+a^3+b^3+c^3+a+b+c\ge\frac{a^2+b^2}{c}+\frac{b^2+c^2}{a}+\frac{c^2+a^2}{b}+3.$$

### Method 1: Shortcut, pair the two largest terms
1. (a) The expression is symmetric: swapping any two of $a,b,c$ just permutes the three terms. So we may relabel so that $a\ge b\ge c\ge0$; that is all the hint's "what if the assumption fails" needs.
2. First two terms: $a^r(a-b)(a-c)-b^r(a-b)(b-c)=(a-b)\left[a^r(a-c)-b^r(b-c)\right]$.
3. Since $a\ge b\ge0$ and $r>0$, $a^r\ge b^r\ge0$; and $a-c\ge b-c\ge0$. So $a^r(a-c)\ge b^r(b-c)$, the bracket is $\ge0$, and so is $(a-b)\cdot[\,\cdot\,]$.
4. Third term: $c^r(c-a)(c-b)$ is $c^r\ge0$ times two factors that are both $\le0$, so it is $\ge0$. Adding, the sum is $\ge0$.
5. Equality: both parts must be 0. The third is 0 when $c=0$ or $c=b$ or $c=a$. If $b=c$, the first part is $(a-b)^2a^r$, which is 0 only if $a=b$ (or $a=0$, forcing all zero). If $c=0$, the first part is $(a-b)(a^{r+1}-b^{r+1})$, which is 0 only if $a=b$. **Equality holds exactly when $a=b=c$, or when two of the numbers are equal and the third is 0.**
6. (b) Take $r=2$ and expand: $\sum a^2(a-b)(a-c)=\sum a^4-\sum a^3(b+c)+abc(a+b+c)$. So
$$a^4+b^4+c^4+abc(a+b+c)\ \ge\ ab(a^2+b^2)+bc(b^2+c^2)+ca(c^2+a^2).$$
7. (c) With $abc=1$: $abc(a+b+c)=a+b+c$ and $ab=\tfrac1c$, $bc=\tfrac1a$, $ca=\tfrac1b$. So (b) reads $a^4+b^4+c^4+a+b+c\ge\dfrac{a^2+b^2}c+\dfrac{b^2+c^2}a+\dfrac{c^2+a^2}b$.
8. AM–GM: $a^3+b^3+c^3\ge3\sqrt[3]{a^3b^3c^3}=3abc=3$. Adding this to step 7 gives exactly the inequality in (c), with equality at $a=b=c=1$.

### Check it by computer
```python
import random, sympy as sp
a, b, c = sp.symbols('a b c')
S2 = a**2*(a-b)*(a-c) + b**2*(b-a)*(b-c) + c**2*(c-a)*(c-b)
rhs = a*b*(a**2+b**2) + b*c*(b**2+c**2) + c*a*(c**2+a**2)
print(sp.expand(S2 - (a**4+b**4+c**4 + a*b*c*(a+b+c) - rhs)))   # 0
random.seed(0); worst = 1e9
for _ in range(20000):
    x, y = random.uniform(0.1, 5), random.uniform(0.1, 5); z = 1/(x*y)
    L = x**4+y**4+z**4 + x**3+y**3+z**3 + x+y+z
    R = (x*x+y*y)/z + (y*y+z*z)/x + (z*z+x*x)/y + 3
    worst = min(worst, L - R)
print(worst >= 0)   # True
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Wikipedia: Schur's inequality](https://en.wikipedia.org/wiki/Schur%27s_inequality)

## B4 | long | Number theory · linear Diophantine equations and perfect powers | - | m=10 neg=0 part=B
Find all solutions in positive integers $x,k,y,n$, with $k>1$ and $n>1$, of $20x^k+24y^n=2024$.

### Method 1: Shortcut, solve the linear equation first, then look for powers
1. Put $A=x^k$ and $B=y^n$. Dividing by 4: $5A+6B=506$ with $A,B\ge1$.
2. Mod 6: $5A\equiv506\equiv2$, and $5\equiv-1$, so $A\equiv-2\equiv4\pmod6$. Also $B\ge1$ forces $5A\le500$, so $A\le100$.
3. So $A\in\{4,10,16,\dots,100\}$ (17 values), with $B=\dfrac{506-5A}{6}$.
4. $A$ must be a perfect power (exponent $k\ge2$). Perfect powers up to 100 are $4,8,9,16,25,27,32,36,49,64,81,100$; those $\equiv4\pmod6$ are $4,16,64,100$.
5. The matching $B$ values: $A=4\Rightarrow B=81$; $A=16\Rightarrow B=71$; $A=64\Rightarrow B=31$; $A=100\Rightarrow B=1$.
6. 71 and 31 are primes, not perfect powers. $81=3^4=9^2$, and $1=1^n$ for every $n$.
7. Now write each $A$ and $B$ as powers in every possible way: $4=2^2$; $100=10^2$; $81=3^4=9^2$ (not $81^1$, since $n>1$); $1=1^n$.
8. **Solutions: $(x,k,y,n)=(2,2,3,4)$, $(2,2,9,2)$, and $(10,2,1,n)$ for every integer $n\ge2$** (so infinitely many in all).
9. Traps: forgetting $y=1$ (which works with any exponent), and missing that 81 is both a fourth power and a square. Also note $16=2^4=4^2$ and $64=2^6=4^3=8^2$ are powers, but their partners 71 and 31 are not.

### Method 2: The general solution of the linear equation
1. One solution of $5A+6B=506$ is $(A,B)=(100,1)$. If $(A',B')$ is another, $5(A-A')=6(B'-B)$, and $\gcd(5,6)=1$ forces $A-A'=6t$, $B'-B=5t$.
2. So all solutions are $(100-6t,\,1+5t)$; both stay positive for $t=0,1,\dots,16$, ending at $(4,81)$. This is the list in Method 1, step 3, and the search for perfect powers finishes as before.

### Check it by computer
```python
sols = set()
for x in range(1, 50):
    for k in range(2, 12):
        A = 20 * x**k
        if A >= 2024: break
        if (2024 - A) % 24: continue
        B = (2024 - A) // 24
        for y in range(1, B + 1):
            for n in range(2, 12):
                if y**n == B: sols.add((x, k, y, n))
                if y**n >= B: break
print(sorted(s for s in sols if s[2] != 1), sorted({(x, k, y) for x, k, y, n in sols if y == 1}))
# [(2, 2, 3, 4), (2, 2, 9, 2)] [(10, 2, 1)]
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Wikipedia: Diophantine equation](https://en.wikipedia.org/wiki/Diophantine_equation)

## B5 | long | Complex numbers · roots and the conjugate | - | m=15 neg=0 part=B
(a) Find all complex numbers $z$ with $z^6=z+\bar z$.
(b) For an integer $n>1$, how many complex solutions does $z^n=z+\bar z$ have?

### Method 1: Shortcut, the right side is real
1. $z+\bar z=2\,\mathrm{Re}\,z$ is real. $z=0$ is always a solution. For $z\ne0$ write $z=re^{i\theta}$ with $r>0$: the equation is $r^ne^{in\theta}=2r\cos\theta$, that is $r^{n-1}e^{in\theta}=2\cos\theta$.
2. The right side is real, so $e^{in\theta}=\pm1$: $\theta=\dfrac{j\pi}n$ for $j=0,1,\dots,2n-1$, and then $e^{in\theta}=(-1)^j$.
3. The equation becomes $r^{n-1}=2(-1)^j\cos\dfrac{j\pi}n$. It has exactly one solution $r>0$ when the right side is positive, and none otherwise.
4. (a) $n=6$, $\theta=\tfrac{j\pi}6$. The good $j$ are those with $(-1)^j\cos\tfrac{j\pi}6>0$: $j=0$ ($\cos0=1$), $j=2,10$ ($\cos=\tfrac12$), and $j=5,7$ ($-\cos=\tfrac{\sqrt3}2$).
5. So $r^5=2$, $r^5=1$, $r^5=\sqrt3$ respectively. **The six solutions: $z=0$, $z=2^{1/5}$, $z=e^{\pm i\pi/3}=\tfrac12\pm\tfrac{\sqrt3}2i$, and $z=3^{1/10}e^{\pm5i\pi/6}=3^{1/10}\left(-\tfrac{\sqrt3}2\pm\tfrac12i\right)$.**
6. (b) Count the $j\in\{0,\dots,2n-1\}$ with $(-1)^j\cos\tfrac{j\pi}n>0$. Since $(-1)^j=\cos j\pi$ and $\sin j\pi=0$, this is $\cos\dfrac{j(n+1)\pi}n>0$.
7. $n$ even: $n+1$ is odd and coprime to $2n$, so $j(n+1)$ runs through all residues $m$ mod $2n$. We need $\cos\tfrac{m\pi}n>0$, that is $m\equiv-(s-1),\dots,s-1\pmod{2n}$ where $n=2s$: $2s-1=n-1$ values.
8. $n$ odd: $n+1=2u$ with $\gcd(u,n)=1$, so $\cos\tfrac{2ju\pi}n$ runs through $\cos\tfrac{2m\pi}n$ for each residue $m$ mod $n$, twice. We need $|m|<\tfrac n4$, taking for each residue the representative with $|m|<\tfrac n2$: for $n=4s+1$ that is $|m|\le s$, $2s+1$ values, so $2(2s+1)=n+1$; for $n=4s+3$ also $|m|\le s$, giving $n-1$.
9. Add the solution $z=0$. **Answer (b): $n+2$ solutions when $n\equiv1\pmod4$, and $n$ solutions otherwise.** For $n=6$ this gives 6, matching (a).
10. Trap: treating $z+\bar z$ as $2z$, which would give $z^{n-1}=2$ and miss the special role of the real part.

### Method 2: Check small n by hand
1. $n=2$: $x^2-y^2+2ixy=2x$. The imaginary part gives $xy=0$; $y=0$ gives $x^2=2x$, so $z=0,2$; $x=0$ gives $-y^2=0$. Two solutions, and $2\not\equiv1\pmod4$: formula gives 2.
2. $n=5$: test $(-1)^j\cos\tfrac{j\pi}5$ for $j=0,\dots,9$. It is positive for $j=0$ (value 1), $j=2,8$ ($\cos72^\circ>0$), $j=3,7$ ($-\cos108^\circ>0$) and $j=5$ ($-\cos180^\circ=1$), and negative or zero for $j=1,4,6,9$.
3. Six non-zero roots plus $z=0$: 7 solutions, and $5\equiv1\pmod4$ gives $n+2=7$.

### Check it by computer
```python
import math
def count(n):
    good = [j for j in range(2*n) if (-1)**j * math.cos(j*math.pi/n) > 1e-12]
    return len(good) + 1                         # + 1 for z = 0
print([(n, count(n)) for n in range(2, 14)])
# [(2, 2), (3, 3), (4, 4), (5, 7), (6, 6), (7, 7), (8, 8), (9, 11), (10, 10), (11, 11), (12, 12), (13, 15)]
for j in [0, 2, 5, 7, 10]:                       # the five non-zero roots for n = 6
    th = j*math.pi/6; r = (2*(-1)**j*math.cos(th))**(1/5)
    z = r*complex(math.cos(th), math.sin(th))
    print(j, round(r, 6), abs(z**6 - (z + z.conjugate())) < 1e-12)
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Wikipedia: Complex conjugate](https://en.wikipedia.org/wiki/Complex_conjugate)

## B6 | long | Algorithms · Boyer–Moore majority vote | - | m=15 neg=0 part=B
A list of $k$ elements (repeats allowed) is given. A majority element is one that occurs strictly more than $\tfrac k2$ times. Define $f(1)$ = the first element and $m(1)=1$; then, for $i\ge1$: $f(i+1)=f(i)$ if $m(i)>0$, and $f(i+1)$ = the $(i+1)$-th element if $m(i)=0$; $m(i+1)=m(i)-1$ if $m(i)>0$ and the $(i+1)$-th element differs from $f(i)$, and $m(i+1)=m(i)+1$ otherwise.
(a) For the list a a b a b c c b b b a b b c b (length 15), write the 15 values of $f$ and, under them, the 15 values of $m$.
(b) Prove that the list can always be split into disjoint parts A and B, where A consists of $m(k)$ elements each equal to $f(k)$, and the other $k-m(k)$ elements, B, can be split into pairs of two different elements.
(c) Show that if there is a majority element, it is $f(k)$ (you may assume (b)).
(d) Suppose $f(k)$ is the majority element. Show by examples that the number of times $f(k)$ occurs does not fix $m(k)$. Can $m(k)$ be any number in $\{0,\dots,k\}$? What constraints are there on $m(k)$?
(e) Suppose instead some element occurs exactly $\tfrac k2$ times. Must $f(k)$ be such an element?

### Method 1: Shortcut, m counts unmatched votes for the current candidate
1. Read $f(i)$ as the current candidate and $m(i)$ as how many of its copies are still unmatched. A new element equal to the candidate adds a vote; a different one cancels a vote; at $m=0$ the next element becomes the new candidate.
2. (a) Stepping through the list:

| $i$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| element | a | a | b | a | b | c | c | b | b | b | a | b | b | c | b |
| $f(i)$ | a | a | a | a | a | a | c | c | b | b | b | b | b | b | b |
| $m(i)$ | 1 | 2 | 1 | 2 | 1 | 0 | 1 | 0 | 1 | 2 | 1 | 2 | 3 | 2 | 3 |

3. (b) Induction on $i$, keeping parts A and B of the first $i$ elements with the property. At $i=1$: A = {first element}, B empty, and $m(1)=1$.
4. Step to $i+1$, with new element $e$. If $m(i)=0$, A is empty; $e$ becomes $f(i+1)$, put it in A, and $m(i+1)=1$. If $m(i)>0$ and $e=f(i)$, put $e$ in A: A has $m(i)+1$ copies of $f(i+1)=f(i)$. If $m(i)>0$ and $e\ne f(i)$, take one copy of $f(i)$ out of A and put the pair $\{f(i),e\}$, two different elements, into B: A has $m(i)-1$ copies. In every case the property holds at $i+1$.
5. (c) In B, every pair holds at most one copy of any given element, so any element occurs at most $\tfrac{|B|}2\le\tfrac k2$ times in B. A majority element occurs more than $\tfrac k2$ times, so at least one copy lies in A. Everything in A equals $f(k)$, so the majority element is $f(k)$.
6. (d) Examples: in a b c c c, $m$ runs $1,0,1,2,3$, so $m(5)=3$; in a a c c c, $m$ runs $1,2,1,0,1$, so $m(5)=1$. In both, c is the majority element and occurs 3 times, yet $m(5)$ differs.
7. Constraints (CMI's three): $m(k)\ne0$, since by (c) the majority element has a copy in A; $m(k)\le c$, where $c$ is the number of times $f(k)$ occurs, since A holds only copies of $f(k)$; and $m(k)\equiv k\pmod2$, since $m(1)=1$ and each step changes $m$ by exactly 1. So **$m(k)$ cannot be anything in $\{0,\dots,k\}$: 0 and the values of the wrong parity never occur.**
8. Conversely, every $p$ with $1\le p\le k$ and $p\equiv k\pmod2$ does occur: the list c d c d ... c d ($\tfrac{k-p}2$ pairs) followed by $p$ copies of c has $m(k)=p$, and c occurs $\tfrac{k+p}2>\tfrac k2$ times.
9. A sharper bound when $c$ is known (our addition, not in CMI's solution): B has $\tfrac{k-m(k)}2$ pairs, each with at most one copy of $f(k)$, so $c\le m(k)+\tfrac{k-m(k)}2$, that is $m(k)\ge2c-k$. With $c$ fixed, exactly the values $2c-k\le m(k)\le c$ of the same parity as $k$ occur (the computer check below confirms this for all lists of up to 9 letters from three symbols).
10. (e) No. In c a b c, $m$ runs $1,0,1,0$ and $f(4)=$ b, yet c occurs $2=\tfrac42$ times and b only once. Without a strict majority the argument of (c) breaks: all copies of c can sit in B.

### Check it by computer
```python
from itertools import product
from collections import Counter
def run(L):
    f, m = L[0], 1
    for x in L[1:]:
        if m > 0: m = m - 1 if x != f else m + 1
        else: f, m = x, 1
    return f, m
print(run("aababccbbbabbcb"), run("abccc"), run("aaccc"), run("cabc"))
# ('b', 3) ('c', 3) ('c', 1) ('b', 0)
ok = True
for k in range(1, 10):
    seen = {}
    for L in product("abc", repeat=k):
        f, m = run(L); cnt = Counter(L)
        maj = [x for x in cnt if cnt[x] > k / 2]
        if maj:
            ok &= maj[0] == f
            seen.setdefault(cnt[f], set()).add(m)
    for c, ms in seen.items():
        ok &= ms == {p for p in range(2*c - k, c + 1) if (p - k) % 2 == 0}
print(ok)  # True
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Wikipedia: Boyer–Moore majority vote algorithm](https://en.wikipedia.org/wiki/Boyer%E2%80%93Moore_majority_vote_algorithm)
