---
id: isi-2024-pca
exam: isi-cmi
year: 2024
subject: M.Tech Computer Science and Cryptology & Security, objective test (test code PCA)
title: ISI Admission Test 2024, M.Tech CS and CrS, PCA (official posted paper)
paper: https://admission.isical.ac.in/PreviousQuestion/MTech-CS-and-CrS-PCA-2024.pdf
source: official
status: unverified
key: We found no ISI answer key that covers this posted paper, so every answer here is our own worked solution (Unofficial key), each checked by hand and by computer.
marking: 30 multiple-choice questions, each with four options and exactly one correct. The posted paper does not state the marks.
notes: This is the PCA paper ISI posted on its previous question papers page for 2024. We read it from the PDF's text, which drops superscripts, some minus signs and the figure, so Q9 (the options for the inverse of a matrix cannot be told apart in the text) and Q21 (two options read the same in the text) are left out; open the official paper for them. Where a lost symbol had to be restored (the letter beta in Q1, a minus sign in Q23, the inequality sign in Q28), the restored reading is the only one that fits the paper's own data, and the method says so. Questions are restated in our own words; open the official paper for the exact wording and the figure in Q19. Q15 is left out too: the text we could read lost a symbol in what the question asks for, and guessing it would be unsafe.
---

## Q1 | mcq | Algebra · symmetric functions of roots | c
Let $\alpha$ and $\beta$ be the roots of $x^2+3x+1=0$. Find $\dfrac{\alpha^3}{\beta^3}+\dfrac{\beta^3}{\alpha^3}$.
- $320$
- $321$
- $322$
- $323$

### Method 1: Shortcut, work with $t=\alpha/\beta+\beta/\alpha$
1. From the equation, $\alpha+\beta=-3$ and $\alpha\beta=1$.
2. $t=\dfrac{\alpha^2+\beta^2}{\alpha\beta}=\dfrac{(\alpha+\beta)^2-2\alpha\beta}{\alpha\beta}=\dfrac{9-2}{1}=7$.
3. For $u=\alpha/\beta$, $u^3+u^{-3}=(u+u^{-1})^3-3(u+u^{-1})=343-21=322$. **Answer (c).**
4. The neighbours $320$, $321$, $323$ come from slips such as using $\alpha^2+\beta^2=9$ or $+3t$ instead of $-3t$; none survives the identity in step 3.

### Method 2: Use $\alpha\beta=1$ directly
1. Since $\alpha\beta=1$, $\beta=1/\alpha$, so the sum is $\alpha^6+\beta^6$.
2. $\alpha^2+\beta^2=7$ and $\alpha^2\beta^2=1$, so $\alpha^6+\beta^6=7^3-3\cdot1\cdot7=322$.
3. The printed text of this question lost the letter beta; the reading above is the one that uses both roots as the stem sets up.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
a, b = sp.solve(x**2 + 3*x + 1, x)
print(sp.simplify(a**3/b**3 + b**3/a**3))  # 322
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Vieta's formulas (Wikipedia)](https://en.wikipedia.org/wiki/Vieta%27s_formulas)

## Q2 | mcq | Logic · negating quantified statements | d
What is the negation of "for every set $X$ and every set $Y$, if $X\subseteq Y$ then $X\cap Y=\varnothing$"?
- For every set $X$ there is a set $Y$ such that if $X\subseteq Y$ then $X\cap Y=\varnothing$.
- There is a set $X$ such that for every set $Y$, if $X\subseteq Y$ then $X\cap Y=\varnothing$.
- There are sets $X$ and $Y$ with $X\subseteq Y$ and $X\cap Y=\varnothing$.
- There are sets $X$ and $Y$ with $X\subseteq Y$ and $X\cap Y\neq\varnothing$.

### Method 1: Shortcut, flip the quantifiers and negate the "if"
1. The statement is $\forall X\,\forall Y\,(P\Rightarrow Q)$ with $P$: $X\subseteq Y$ and $Q$: $X\cap Y=\varnothing$.
2. Its negation is $\exists X\,\exists Y\,\neg(P\Rightarrow Q)$, and $\neg(P\Rightarrow Q)$ is $P\wedge\neg Q$.
3. So: there are sets with $X\subseteq Y$ and $X\cap Y\neq\varnothing$. **Answer (d).**
4. (a) and (b) keep an "if ... then" and a "for all", so they are not negations. (c) forgets to negate $Q$.

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Stanford Encyclopedia of Philosophy: Classical logic](https://plato.stanford.edu/entries/logic-classical/)

## Q3 | mcq | Number theory · divisibility by 9 and 5 | d
A 12-digit number is written as the digit $a$ nine times followed by the digits $b$, $c$, $d$ (so it looks like $aaaaaaaaabcd$), with $a\neq0$; the digits need not be different. The number is divisible by $45$. How many such numbers are there?
- $180$
- $189$
- $198$
- $207$

### Method 1: Shortcut, split $45=9\times5$
1. Divisible by 5: the last digit $d$ is $0$ or $5$.
2. Divisible by 9: the digit sum $9a+b+c+d$ is a multiple of 9, and $9a$ already is, so $b+c+d\equiv0\pmod 9$. The digit $a$ is free: 9 choices.
3. $d=0$: $b+c\in\{0,9,18\}$, which has $1+10+1=12$ pairs. $d=5$: $b+c\in\{4,13\}$, which has $5+6=11$ pairs.
4. Total $9\times(12+11)=9\times23=207$. **Answer (d).**
5. $180$, $189$, $198$ come from miscounting the pairs (for example, forgetting $b+c=0$ or $b+c=18$, or treating $b+c=9$ as having 9 pairs).

### Check it by computer
```python
print(sum(1 for a in range(1, 10) for b in range(10) for c in range(10) for d in range(10)
          if int(str(a) * 9 + f"{b}{c}{d}") % 45 == 0))  # 207
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Divisibility rule (Wikipedia)](https://en.wikipedia.org/wiki/Divisibility_rule)

## Q4 | mcq | Linear algebra · rank | d
Let $a,b$ be real numbers and let $M$ be the $5\times5$ matrix with rows $(0,1,0,0,0)$, $(0,1,2,0,0)$, $(0,0,0,3,0)$, $(0,1,0,a,0)$, $(1,0,0,0,b)$. What can be said about the rank of $M$?
- It depends on $a$ but not on $b$.
- It depends on $b$ but not on $a$.
- It depends on both $a$ and $b$.
- It depends on neither $a$ nor $b$.

### Method 1: Shortcut, find the one row that is always a combination
1. Row 4 equals row 1 plus $\tfrac a3$ times row 3, for every $a$. So the rank is at most 4.
2. Rows 1, 2, 3, 5 are independent for every $b$: row 5 is the only one with a non-zero first entry, row 2 the only one with a non-zero third entry, row 3 the only one (of these) with a non-zero fourth entry, and row 1 is then non-zero.
3. So the rank is always 4, whatever $a$ and $b$ are. **Answer (d).**
4. The letters tempt you to think they matter, but $a$ sits in a row that is always dependent and $b$ sits in a row that is already independent because of its first entry.

### Check it by computer
```python
import sympy as sp
a, b = sp.symbols('a b')
M = sp.Matrix([[0,1,0,0,0],[0,1,2,0,0],[0,0,0,3,0],[0,1,0,a,0],[1,0,0,0,b]])
print(M.rank(), {M.subs({a: s, b: t}).rank() for s in (-2, 0, 5) for t in (-1, 0, 3)})  # 4 {4}
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Rank (linear algebra) (Wikipedia)](https://en.wikipedia.org/wiki/Rank_(linear_algebra))

## Q5 | mcq | Programming · recursion | b
A function is defined by `f(0) = 0` and, for $n\ge1$, `f(n) = 2*f(n-1) + 1`. Which formula gives `f(n)`?
- $2^{n+1}-2$
- $2^n-1$
- $n!-1$
- $n\cdot2^{n-1}$

### Method 1: Shortcut, try small $n$
1. $f(0)=0$, $f(1)=1$, $f(2)=3$, $f(3)=7$: one less than a power of 2.
2. Check: $2(2^{n-1}-1)+1=2^n-1$, so $f(n)=2^n-1$ satisfies both the start and the rule. **Answer (b).**
3. (a) gives $f(1)=2$, (c) gives $f(1)=0$, (d) gives $f(2)=4$: each fails an early value.

### Method 2: Add 1 to both sides
1. $f(n)+1=2\,(f(n-1)+1)$, so $f(n)+1$ doubles at each step from $f(0)+1=1$.
2. Hence $f(n)+1=2^n$.

### Check it by computer
```python
def f(n): return 0 if n == 0 else 2 * f(n - 1) + 1
print([f(n) for n in range(6)], [2**n - 1 for n in range(6)])
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)

## Q6 | mcq | Probability · random quadratic | b
The coefficients $a,b,c$ of $p(x)=ax^2+bx+c$ are each chosen uniformly at random, independently, from $\{0,1,2\}$. Find the probability that $p(x)=0$ has two distinct real roots.
- $2/27$
- $4/27$
- $1/27$
- $21/27$

### Method 1: Shortcut, list the few cases that work
1. Two roots need a genuine quadratic, $a\neq0$, and then $b^2>4ac$.
2. If $c\ge1$ then $4ac\ge4\ge b^2$, so no case works. If $c=0$ we need $b\neq0$.
3. So $a\in\{1,2\}$, $b\in\{1,2\}$, $c=0$: 4 of the 27 equally likely triples. Probability $4/27$. **Answer (b).**
4. $2/27$ counts only one value of $a$; $21/27$ counts cases with repeated or no real roots; $1/27$ is a single triple.

### Check it by computer
```python
from itertools import product
from fractions import Fraction
print(Fraction(sum(1 for a, b, c in product(range(3), repeat=3) if a and b*b - 4*a*c > 0), 27))  # 4/27
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)

## Q7 | mcq | Probability · normalising a distribution | b
Let $a<500$ be a positive integer. A box holds balls numbered $a,a+1,\dots,500$, and ball $x$ is picked with probability $\dfrac{a\,x}{(500+a)(500-a+1)}$. Find $a$.
- $1$
- $2$
- $3$
- $4$

### Method 1: Shortcut, the probabilities must add to 1
1. There are $501-a$ balls, and $a+(a+1)+\dots+500=\dfrac{(a+500)(501-a)}{2}$.
2. So the total probability is $\dfrac{a\,(a+500)(501-a)/2}{(500+a)(501-a)}=\dfrac a2$.
3. Setting $a/2=1$ gives $a=2$. **Answer (b).**
4. Any other option makes the total $1/2$, $3/2$ or $2$, which is not a probability distribution.

### Check it by computer
```python
from fractions import Fraction as F
for a in (1, 2, 3, 4):
    print(a, sum(F(a * x, (500 + a) * (501 - a)) for x in range(a, 501)))  # only a = 2 gives 1
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Arithmetic progression (Wikipedia)](https://en.wikipedia.org/wiki/Arithmetic_progression)

## Q8 | mcq | Sets · images and preimages | b
For $f:\mathbb R\to\mathbb R$ and $A\subseteq\mathbb R$, let $f(A)=\{f(x):x\in A\}$ and $f^{-1}(A)=\{x:f(x)\in A\}$. Consider (I) $f(X\cap Y)=f(X)\cap f(Y)$ for all $X,Y\subseteq\mathbb R$, and (II) $f^{-1}(X\cap Y)=f^{-1}(X)\cap f^{-1}(Y)$ for all $X,Y\subseteq\mathbb R$. Which is right?
- (I) always holds; (II) need not.
- (II) always holds; (I) need not.
- Both always hold.
- Neither always holds.

### Method 1: Shortcut, preimages respect everything, images do not
1. (II): $x\in f^{-1}(X\cap Y)$ means $f(x)\in X$ and $f(x)\in Y$, which is exactly $x\in f^{-1}(X)\cap f^{-1}(Y)$. Always true.
2. (I) fails for $f(x)=x^2$, $X=\{1\}$, $Y=\{-1\}$: $X\cap Y=\varnothing$ so the left side is empty, but $f(X)\cap f(Y)=\{1\}$.
3. So (II) always holds and (I) need not. **Answer (b).**
4. (I) does hold for one-to-one functions, which is why (a) and (c) look plausible; in general only $f(X\cap Y)\subseteq f(X)\cap f(Y)$ is guaranteed.

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Image (mathematics) (Wikipedia)](https://en.wikipedia.org/wiki/Image_(mathematics))

## Q10 | mcq | Graph theory · connected components | a
A simple undirected graph has $n$ vertices and $m$ edges, with $0\le m\le n-1$. What can be said about its number of connected components?
- It is at least $n-m$.
- It is at most $n-m$.
- It is exactly $n-m$.
- None of the above.

### Method 1: Shortcut, each edge merges at most two components
1. With no edges there are $n$ components.
2. Adding an edge either joins two components into one or falls inside one component. So each edge lowers the count by at most 1.
3. After $m$ edges there are at least $n-m$ components. **Answer (a).**
4. (c) holds only when the graph is a forest; a triangle plus isolated vertices ($n=4$, $m=3$) has 2 components, more than $n-m=1$, which also rules out (b).

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Component (graph theory) (Wikipedia)](https://en.wikipedia.org/wiki/Component_(graph_theory))

## Q11 | mcq | Programming · recursion and sums | a
A robot runs `Drive(n)`: if $n<2$ it stops; otherwise it goes $n$ km north, $n$ km west, $n$ km south, $n-1$ km east, $1$ km north, and then runs `Drive(n-2)`. Let $M(n)$ be the total distance it covers. With $[y]$ the greatest integer not exceeding $y$, which formula gives $M(n)$ for every natural number $n$?
- $4\,[n/2]\,[(n+3)/2]$
- $4\,[n/2]\,[(n+2)/2]$
- $3\,[n/2]\,[(n+2)/2]$
- $3\,[n/2]\,[(n+3)/2]$

### Method 1: Shortcut, one call covers $4n$, then test odd and even $n$
1. One call covers $n+n+n+(n-1)+1=4n$ km, so $M(n)=4\big(n+(n-2)+(n-4)+\dots\big)$, stopping before the value drops below 2.
2. Even $n$: $n+(n-2)+\dots+2=\tfrac n2\big(\tfrac n2+1\big)$. For even $n$, $[(n+3)/2]=[(n+2)/2]=\tfrac n2+1$, so (a) and (b) both fit.
3. Odd $n$: $n+(n-2)+\dots+3=\tfrac{n-1}2\cdot\tfrac{n+3}2$, which is $[n/2]\,[(n+3)/2]$ but not $[n/2]\,[(n+2)/2]$. For $n=3$: $M=12$, and (a) gives $4\cdot1\cdot3=12$ while (b) gives $8$.
4. So (a) is right for every $n$. **Answer (a).**
5. (c) and (d) use 3 per unit instead of 4, which forgets one of the four legs.

### Check it by computer
```python
def M(n): return 0 if n < 2 else 4 * n + M(n - 2)
print(all(M(n) == 4 * (n // 2) * ((n + 3) // 2) for n in range(1, 200)),
      [n for n in range(1, 10) if M(n) != 4 * (n // 2) * ((n + 2) // 2)])  # True [3, 5, 7, 9]
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Arithmetic progression (Wikipedia)](https://en.wikipedia.org/wiki/Arithmetic_progression)

## Q12 | mcq | Geometry · cosine rule | c
The sides $a,b,c$ of a triangle satisfy $c^2=a^2+b^2-ab$. Which statement is always true?
- $a\le c$ and $b\le c$
- $a>c$ and $b>c$
- $a\le c\le b$ or $b\le c\le a$
- None of the above

### Method 1: Shortcut, read the angle from the cosine rule
1. The cosine rule says $c^2=a^2+b^2-2ab\cos C$. Comparing, $2\cos C=1$, so $C=60^\circ$.
2. Then $A+B=120^\circ$, so one of $A,B$ is at least $60^\circ$ and the other at most $60^\circ$.
3. In a triangle the larger side faces the larger angle, so $c$ lies between $a$ and $b$. **Answer (c).**
4. (a) would need $C$ to be the largest angle and (b) the smallest; an equilateral triangle satisfies the equation and shows equality is possible, while $a=1$, $b=3$ (so $c=\sqrt7$) rules out both (a) and (b).

### Check it by computer
```python
import random, math
ok = True
for _ in range(10000):
    a, b = random.uniform(0.1, 5), random.uniform(0.1, 5)
    c = math.sqrt(a*a + b*b - a*b)
    ok &= min(a, b) - 1e-12 <= c <= max(a, b) + 1e-12
print(ok)  # True
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Law of cosines (Wikipedia)](https://en.wikipedia.org/wiki/Law_of_cosines)

## Q13 | mcq | Programming · recursion on binary digits | d
For non-negative integers $x,y$: $f(x,0)=0$; if $y>0$ is even, $f(x,y)=2f(x,[y/2])$; if $y$ is odd, $f(x,y)=2f(x,[y/2])+x$. Which identity holds?
- $f(x+1,y+1)=2f(x,y)+x+y$
- $f(x+1,y+1)=2f(x,y)+x+y+1$
- $f(x+1,y+1)=f(x,y)+x+y$
- $f(x+1,y+1)=f(x,y)+x+y+1$

### Method 1: Shortcut, recognise multiplication
1. This is "Russian peasant" multiplication: it reads the binary digits of $y$ and adds $x$ for each 1, doubling as it goes. So $f(x,y)=xy$ (check $f(3,5)=2f(3,2)+3=2\cdot6+3=15$).
2. Then $f(x+1,y+1)=(x+1)(y+1)=xy+x+y+1=f(x,y)+x+y+1$. **Answer (d).**
3. (c) drops the $+1$ from $1\cdot1$; (a) and (b) double $xy$, which is not what expanding the product gives.

### Method 2: Prove $f(x,y)=xy$ by induction on $y$
1. $f(x,0)=0=x\cdot0$.
2. If $y=2k$: $f=2\cdot xk=xy$. If $y=2k+1$: $f=2xk+x=xy$.

### Check it by computer
```python
def f(x, y): return 0 if y == 0 else 2 * f(x, y // 2) + (x if y % 2 else 0)
print(all(f(x + 1, y + 1) == f(x, y) + x + y + 1 for x in range(30) for y in range(30)))  # True
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [Ancient Egyptian multiplication (Wikipedia)](https://en.wikipedia.org/wiki/Ancient_Egyptian_multiplication)

## Q14 | mcq | Linear algebra · eigenvalues | c
The matrix $A=\begin{pmatrix}a&1\\2&3\end{pmatrix}$ has $1$ as an eigenvalue. Find $\det A$.
- $2$
- $3$
- $4$
- $5$

### Method 1: Shortcut, make $A-I$ singular
1. $\det(A-I)=(a-1)\cdot2-1\cdot2=2a-4=0$, so $a=2$.
2. $\det A=2\cdot3-1\cdot2=4$. **Answer (c).**
3. The other options come from a wrong $a$: $a=4/3$ gives 2, $a=5/3$ gives 3, $a=7/3$ gives 5.

### Method 2: Trace and determinant
1. Eigenvalues $1$ and $\mu$: $1+\mu=a+3$ and $\mu=3a-2$.
2. So $a+2=3a-2$, $a=2$, $\mu=4=\det A$.

### Check it by computer
```python
import numpy as np
A = np.array([[2.0, 1.0], [2.0, 3.0]])
print(np.round(sorted(np.linalg.eigvals(A)), 6), round(np.linalg.det(A), 6))  # [1. 4.] 4.0
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [MIT OCW 18.06: Linear Algebra](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/)

## Q16 | mcq | Calculus · integral of the floor function | b
For a real number $a$, find $\displaystyle\int_a^{a+1}[x]\,dx$, where $[x]$ is the greatest integer not exceeding $x$.
- $1$
- $a$
- $[a]$
- $[a]+1$

### Method 1: Shortcut, split at the integer inside the interval
1. Write $a=k+t$ with $k=[a]$ and $0\le t<1$. The interval $[a,a+1]$ contains exactly one integer jump, at $k+1$.
2. On $[k+t,k+1]$ the floor is $k$ (length $1-t$); on $[k+1,k+1+t]$ it is $k+1$ (length $t$).
3. Integral $=k(1-t)+(k+1)t=k+t=a$. **Answer (b).**
4. $[a]$ and $[a]+1$ are right only when $t=0$ or would need $t=1$; $1$ is the length of the interval, not the integral.

### Check it by computer
```python
import math
from scipy.integrate import quad
for a in (-2.7, 0.3, 3.5):
    v = quad(math.floor, a, a + 1, points=[math.floor(a) + 1])[0]
    print(a, round(v, 6))  # equals a
```

### Sources
- [Lesson: Riemann integration](/lessons/riemann-integration)
- [Floor and ceiling functions (Wikipedia)](https://en.wikipedia.org/wiki/Floor_and_ceiling_functions)

## Q17 | mcq | Logic · deductions from conditionals | c
Five countries $C_1,\dots,C_5$ obey three rules. (1) If $C_1$ buys fighter jets from $C_5$, then $C_2$ cannot buy helicopters from $C_5$. (2) If $C_3$ sells cars to $C_5$, then $C_5$ buys petroleum from $C_4$. (3) If $C_1$ does not buy fighter jets from $C_5$, or $C_5$ buys petroleum from $C_4$, then the people of $C_4$ are happy. Which statement must be true?
- If the people of $C_4$ are happy, then $C_5$ buys petroleum from $C_4$.
- If $C_5$ buys petroleum from $C_4$, then $C_1$ buys fighter jets from $C_5$.
- If the people of $C_4$ are not happy, then $C_2$ does not buy helicopters from $C_5$ and $C_3$ does not sell cars to $C_5$.
- None of the above.

### Method 1: Shortcut, take the contrapositive of rule 3
1. Letters: $J$ ($C_1$ buys jets), $H$ ($C_2$ buys helicopters), $S$ ($C_3$ sells cars), $P$ ($C_5$ buys petroleum), $Y$ ($C_4$ happy). Rules: $J\Rightarrow\neg H$, $S\Rightarrow P$, $(\neg J\vee P)\Rightarrow Y$.
2. If $\neg Y$, rule 3's contrapositive gives $J\wedge\neg P$.
3. From $J$, rule 1 gives $\neg H$. From $\neg P$, rule 2's contrapositive gives $\neg S$. So (c) must hold. **Answer (c).**
4. (a) is the converse of part of rule 3: $C_4$ could be happy because $C_1$ buys no jets. (b) fails when $J$ is false and $P$ true, which breaks no rule. Since (c) holds, (d) is wrong.

### Check it by computer
```python
from itertools import product
imp = lambda p, q: (not p) or q
ok = all(imp(not Y, (not H) and (not S))
         for J, H, S, P, Y in product([False, True], repeat=5)
         if imp(J, not H) and imp(S, P) and imp((not J) or P, Y))
print(ok)  # True
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Contraposition (Wikipedia)](https://en.wikipedia.org/wiki/Contraposition)

## Q18 | mcq | Combinatorics · coefficient in a product | a
Find the coefficient of $a^6b^4c^2$ in the expansion of $(ac+bd)^6\left(1+\dfrac ad\right)^8$.
- $\dfrac{12\times6!\times8!}{(4!)^4}$
- $\dfrac{11!}{3!\,3!\,4!}$
- $1551$
- $\dfrac{11!}{3!\,4!\,5!}$

### Method 1: Shortcut, match the powers of $c$, $b$ and $d$
1. A term of $(ac+bd)^6$ is $\binom6k(ac)^k(bd)^{6-k}$. For $c^2$ we need $k=2$, which gives $b^4$ and $a^2d^4$, coefficient $\binom62=15$.
2. The wanted term has no $d$, so from $(1+a/d)^8$ we need $(a/d)^4$, which also supplies the remaining $a^4$: coefficient $\binom84=70$.
3. Coefficient $=15\times70=1050$.
4. Option (a): $\dfrac{12\cdot720\cdot40320}{24^4}=1050$, since $\dfrac{6!}{2!\,4!}\cdot\dfrac{8!}{4!\,4!}=\dfrac{12\cdot6!\,8!}{(4!)^4}$. **Answer (a).**
5. (b) is $46200$ and (d) is $2310$, multinomials of the wrong total; $1551$ is not $1050$.

### Check it by computer
```python
import sympy as sp
from math import factorial as F
a, b, c, d = sp.symbols('a b c d')
e = sp.expand((a*c + b*d)**6 * (1 + a/d)**8)
print(e.coeff(a, 6).coeff(b, 4).coeff(c, 2), 12 * F(6) * F(8) // F(4)**4)  # 1050 1050
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Binomial theorem (Wikipedia)](https://en.wikipedia.org/wiki/Binomial_theorem)

## Q19 | mcq | Geometry · area of a band around a triangle | a | hint="The paper's figure shows the triangular park with a pavement of constant width 1 unit drawn all round its outside."
A triangular park has corners $A(0,0)$, $B(1,4)$, $C(4,0)$. A pavement of uniform width 1 unit is laid all round the outside of the park. Find the area of the pavement.
- $(9+\sqrt{17})+\pi$
- $(9+\sqrt{17})+2\pi$
- $(17+\sqrt{17})+\pi$
- $(17+\sqrt{17})+2\pi$

### Method 1: Shortcut, strips on the sides plus a full circle at the corners
1. Along each side the pavement is a rectangle of width 1, so the strips have total area $1\times$ perimeter.
2. At each corner the pavement is a circular sector of radius 1 whose angle is $180^\circ$ minus the triangle's angle there. These add to $3\cdot180^\circ-180^\circ=360^\circ$: one whole unit circle, area $\pi$.
3. Sides: $AB=\sqrt{1+16}=\sqrt{17}$, $BC=\sqrt{9+16}=5$, $CA=4$, so the perimeter is $9+\sqrt{17}$.
4. Area $=(9+\sqrt{17})+\pi$. **Answer (a).**
5. (b) counts two full circles; (c) and (d) also add the park's own area $\tfrac12\cdot4\cdot4=8$ to the strips.

### Check it by computer
```python
import numpy as np, math
P = np.array([(0, 0), (1, 4), (4, 0)], float)
h = 0.004
xs, ys = np.meshgrid(np.arange(-1.5, 5.5, h), np.arange(-1.5, 5.5, h))
pts = np.stack([xs.ravel(), ys.ravel()], 1)
def seg(p, a, b):
    t = np.clip(((p - a) @ (b - a)) / ((b - a) @ (b - a)), 0, 1)
    return np.linalg.norm(p - (a + t[:, None] * (b - a)), axis=1)
dist = np.min([seg(pts, P[i], P[(i + 1) % 3]) for i in range(3)], axis=0)
cross = lambda a, b: (b[0] - a[0]) * (pts[:, 1] - a[1]) - (b[1] - a[1]) * (pts[:, 0] - a[0])
inside = (cross(P[0], P[2]) >= 0) & (cross(P[2], P[1]) >= 0) & (cross(P[1], P[0]) >= 0)
print(round(((dist <= 1) & ~inside).sum() * h * h, 2), round(9 + math.sqrt(17) + math.pi, 2))  # both about 16.27
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Parallel curve (Wikipedia)](https://en.wikipedia.org/wiki/Parallel_curve)

## Q20 | mcq | Algebra · domain forces the value | d
A real number $a$ is such that
$$n=\frac{1-2a}{4+a}-\frac{\sqrt{|a|-3}+\sqrt{3-|a|}}{3-a}$$
is defined and is an integer. Find $n$.
- $1$
- $-1$
- $5$
- $7$

### Method 1: Shortcut, the two square roots pin down $a$
1. $\sqrt{|a|-3}$ needs $|a|\ge3$ and $\sqrt{3-|a|}$ needs $|a|\le3$, so $|a|=3$.
2. $a=3$ makes the denominator $3-a$ zero, so $a=-3$.
3. Then both roots are 0, and $n=\dfrac{1+6}{4-3}-0=7$. **Answer (d).**
4. The other options come from taking $a=3$ in the first fraction ($\tfrac{-5}{7}$, not an integer) or from sign slips; none is consistent with $a=-3$.

### Check it by computer
```python
import math
a = -3
print((1 - 2*a) / (4 + a) - (math.sqrt(abs(a) - 3) + math.sqrt(3 - abs(a))) / (3 - a))  # 7.0
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Domain of a function (Wikipedia)](https://en.wikipedia.org/wiki/Domain_of_a_function)

## Q22 | mcq | Calculus · Rolle's theorem and repeated roots | d
$P$ is a real polynomial of degree 5, and $P(x)=0$ has exactly 4 distinct real roots $\alpha_1,\alpha_2,\alpha_3,\alpha_4$. What can be said about $P'(x)=0$?
- It has exactly 3 distinct real solutions.
- It has exactly 4 distinct real solutions, none of them in $\{\alpha_1,\dots,\alpha_4\}$.
- It has exactly 4 distinct real solutions, at least two of them in $\{\alpha_1,\dots,\alpha_4\}$.
- It has exactly 4 distinct real solutions, exactly one of them in $\{\alpha_1,\dots,\alpha_4\}$.

### Method 1: Shortcut, one root must be double
1. A degree-5 polynomial has 5 roots with multiplicity, and non-real roots come in conjugate pairs. With exactly 4 distinct real roots, the fifth root is real and repeats one of them: one $\alpha_i$ is a double root and the rest are simple.
2. A double root of $P$ is a root of $P'$; a simple root is not. So exactly one $\alpha_i$ solves $P'(x)=0$.
3. Rolle's theorem gives a root of $P'$ strictly between each pair of neighbouring $\alpha$'s: 3 more, all different from the $\alpha$'s.
4. $P'$ has degree 4, so these $1+3=4$ are all its roots, and they are distinct. **Answer (d).**
5. (a) misses the double root; (b) forgets that a double root of $P$ is a root of $P'$; (c) would need two double roots, which means degree at least 6.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
P = (x - 1)**2 * (x - 2) * (x - 3) * (x - 4)
print([round(r, 4) for r in sp.Poly(sp.diff(P, x)).nroots()])  # 1.0 and three roots strictly between 1, 2, 3, 4
```

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Rolle's theorem (Wikipedia)](https://en.wikipedia.org/wiki/Rolle%27s_theorem)

## Q23 | mcq | Coordinate geometry · tangents to a circle | b
$A$ is the centre of the circle $x^2+y^2-4x-6y-12=0$. The tangents at the points $B=(2,8)$ and $D=(5,-1)$ of the circle meet at $C$. Find the area of the quadrilateral $ABCD$.
- $60$
- $75$
- $90$
- $105$

### Method 1: Shortcut, the kite is two right triangles
1. Completing squares: $(x-2)^2+(y-3)^2=25$, so $A=(2,3)$ and the radius is 5. Both $B$ and $D$ are on the circle (the PDF's text dropped the minus sign in $D$; $(5,1)$ would not lie on it).
2. The tangent at $B$ is perpendicular to $AB=(0,5)$: the line $y=8$. The tangent at $D$ is perpendicular to $AD=(3,-4)$: $3(x-5)-4(y+1)=0$, that is $3x-4y=19$.
3. They meet at $C=(17,8)$. So $BC=15$, and $ABCD$ is two right triangles $ABC$ and $ADC$ with legs 5 and 15.
4. Area $=2\times\tfrac12\times5\times15=75$. **Answer (b).**
5. $60$, $90$ and $105$ come from using a wrong tangent length (12, 18 or 21) in $r\times BC$.

### Method 2: Shoelace formula
1. Vertices in order: $A(2,3)$, $B(2,8)$, $C(17,8)$, $D(5,-1)$.
2. $\tfrac12\lvert(2\cdot8-2\cdot3)+(2\cdot8-17\cdot8)+(17\cdot(-1)-5\cdot8)+(5\cdot3-2\cdot(-1))\rvert=\tfrac12\lvert10-120-57+17\rvert=75$.

### Check it by computer
```python
pts = [(2, 3), (2, 8), (17, 8), (5, -1)]
print([(x - 2)**2 + (y - 3)**2 for x, y in pts[1::2]],
      abs(sum(x1*y2 - x2*y1 for (x1, y1), (x2, y2) in zip(pts, pts[1:] + pts[:1]))) / 2)  # [25, 25] 75.0
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Tangent lines to circles (Wikipedia)](https://en.wikipedia.org/wiki/Tangent_lines_to_circles)

## Q24 | mcq | Number theory · sum of an arithmetic progression | c
Find the sum of all 3-digit positive integers that are divisible by 7 but not by 14.
- $62\times548$
- $63\times547$
- $64\times546$
- $65\times545$

### Method 1: Shortcut, these are the odd multiples of 7
1. Divisible by 7 but not 14 means $7k$ with $k$ odd. Three digits: $100\le7k\le999$, so $15\le k\le142$, and odd $k$ runs $15,17,\dots,141$.
2. That is $\tfrac{141-15}{2}+1=64$ terms, from $105$ to $987$.
3. Sum $=64\times\tfrac{105+987}{2}=64\times546$. **Answer (c).**
4. The other options miscount the terms by one or two (62, 63, 65) and adjust the average to match; only 64 terms with average 546 is right.

### Check it by computer
```python
print(sum(n for n in range(100, 1000) if n % 7 == 0 and n % 14), 64 * 546)  # 34944 34944
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Arithmetic progression (Wikipedia)](https://en.wikipedia.org/wiki/Arithmetic_progression)

## Q25 | mcq | Calculus · Rolle's theorem with a weight | a
Let $a<b$ and let $f$ be continuous on $[a,b]$, differentiable on $(a,b)$, with $f(a)=f(b)=0$. Which statement is true?
- For every real $\alpha$ there is $x_0\in(a,b)$ with $\alpha f(x_0)+f'(x_0)=0$.
- For $\alpha\in(0,1)$ there is no $x_0\in(a,b)$ with $\alpha f(x_0)+f'(x_0)=0$.
- If some $x_0\in(a,b)$ has $\alpha f(x_0)+f'(x_0)=0$, then $\alpha$ must be a non-zero integer.
- If some $x_0\in(a,b)$ and real $\alpha$ have $\alpha f(x_0)+f'(x_0)=0$, then $\alpha$ must be $0$.

### Method 1: Shortcut, multiply by $e^{\alpha x}$
1. Fix any real $\alpha$ and let $g(x)=e^{\alpha x}f(x)$. Then $g(a)=g(b)=0$ and $g$ is differentiable on $(a,b)$.
2. Rolle's theorem gives $x_0\in(a,b)$ with $g'(x_0)=e^{\alpha x_0}\big(\alpha f(x_0)+f'(x_0)\big)=0$.
3. Since $e^{\alpha x_0}\neq0$, $\alpha f(x_0)+f'(x_0)=0$. This works for every $\alpha$. **Answer (a).**
4. Statement (a) directly contradicts (b), (c) and (d): for instance $\alpha=\tfrac12$ always has such an $x_0$, which is neither excluded nor an integer nor zero.

### Check it by computer
```python
import numpy as np
from scipy.optimize import brentq
f = lambda x: np.sin(x); df = lambda x: np.cos(x)   # f(0) = f(pi) = 0
for al in (-3, 0.5, 2.7):
    print(al, round(brentq(lambda x: al * f(x) + df(x), 1e-9, np.pi - 1e-9), 4))
```

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Rolle's theorem (Wikipedia)](https://en.wikipedia.org/wiki/Rolle%27s_theorem)

## Q26 | mcq | Combinatorics · pigeonhole in a triangle | a
$ABC$ is an equilateral triangle of side 1, and $\Delta$ is the set of points inside it or on its boundary. Which statement is true?
- Any 5 points of $\Delta$ include two at distance at most $1/2$.
- Any 5 points of $\Delta$ include two at distance strictly less than $1/2$.
- Any 6 points of $\Delta$ include two at distance strictly less than $1/2$.
- None of the above.

### Method 1: Shortcut, cut into four small triangles
1. Join the midpoints of the sides: $\Delta$ splits into 4 equilateral triangles of side $1/2$.
2. Five points in 4 pieces: two share a piece (pigeonhole), and two points of a triangle of side $1/2$ are at most $1/2$ apart. So (a) holds. **Answer (a).**
3. The 3 corners and 3 midpoints are 6 points with every pair at least $1/2$ apart, so (c) is false, and any 5 of them show (b) is false too.
4. Since (a) is true, (d) is wrong.

### Check it by computer
```python
import itertools, math
s3 = math.sqrt(3) / 2
P = [(0, 0), (1, 0), (0.5, s3), (0.5, 0), (0.25, s3 / 2), (0.75, s3 / 2)]
print(round(min(math.dist(p, q) for p, q in itertools.combinations(P, 2)), 6))  # 0.5
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Pigeonhole principle (Wikipedia)](https://en.wikipedia.org/wiki/Pigeonhole_principle)

## Q27 | mcq | Theory of computation · regular expressions | c
Over the alphabet $\{a,b\}$ let $R_1=a^*(ba^*ba^*)^*$ and $R_2=a^*(ba^*b)^*a^*$, with languages $L(R_1)$ and $L(R_2)$. Let $w=bbaaabb$. Which is correct?
- $w\in L(R_1)$ and $w\in L(R_2)$
- $w\notin L(R_1)$ and $w\in L(R_2)$
- $w\in L(R_1)$ and $w\notin L(R_2)$
- $w\notin L(R_1)$ and $w\notin L(R_2)$

### Method 1: Shortcut, say what each expression means
1. $R_1$ is exactly the strings with an even number of $b$'s: each block $ba^*ba^*$ adds two $b$'s and any $a$'s. $w$ has four $b$'s, so $w\in L(R_1)$: $w=(b\,b\,aaa)(b\,b)$ as two blocks.
2. In $R_2$, each block $ba^*b$ starts and ends with $b$, the blocks sit side by side, and only the final $a^*$ may follow. So every $a$ that comes after a $b$ must be inside a block, between its two $b$'s, or at the very end.
3. In $w$, the first block must be $bb$ (the second letter is $b$). The next letter is $a$, which cannot start a block, and it is not at the end. So $w\notin L(R_2)$. **Answer (c).**
4. (a) and (b) think $aaa$ can sit between blocks of $R_2$; (d) misses that $R_1$ allows $a$'s after the second $b$ of a block.

### Check it by computer
```python
import re
w = 'bbaaabb'
print(bool(re.fullmatch(r'a*(ba*ba*)*', w)), bool(re.fullmatch(r'a*(ba*b)*a*', w)))  # True False
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Regular expression (Wikipedia)](https://en.wikipedia.org/wiki/Regular_expression)

## Q28 | mcq | Calculus · least constant in an inequality | b
Find the least value of $\varepsilon$ such that $\dfrac{x+\varepsilon}{1-x-\varepsilon}\ge\dfrac{2x}{1-x}$ for every real $x\in[0,1/2]$.
- $1/2$
- $3-2\sqrt2$
- $0$
- $3+2\sqrt2$

### Method 1: Shortcut, solve for $\varepsilon$ and maximise
1. The map $u\mapsto\dfrac{u}{1-u}$ is increasing for $u<1$, so the inequality says $x+\varepsilon\ge\dfrac{t}{1+t}$ with $t=\dfrac{2x}{1-x}$, that is $x+\varepsilon\ge\dfrac{2x}{1+x}$.
2. So we need $\varepsilon\ge h(x)=\dfrac{2x}{1+x}-x=\dfrac{x-x^2}{1+x}$ for all $x\in[0,1/2]$.
3. $h'(x)=0$ gives $x^2+2x-1=0$, $x=\sqrt2-1\approx0.414$, inside the interval. There $h=\dfrac{(\sqrt2-1)(2-\sqrt2)}{\sqrt2}=3-2\sqrt2\approx0.172$.
4. The least $\varepsilon$ is $3-2\sqrt2$. **Answer (b).**
5. $0$ fails at $x=0.4$, $1/2$ is larger than needed, and $3+2\sqrt2>1$ makes the left side's denominator negative. The PDF's text lost the inequality sign; "at least" is the only reading under which a least $\varepsilon$ exists.

### Check it by computer
```python
import numpy as np
x = np.linspace(0, 0.5, 500001)
print(round(((x - x**2) / (1 + x)).max(), 6), round(3 - 2 * np.sqrt(2), 6))  # 0.171573 0.171573
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)

## Q29 | mcq | Calculus · limits of surds | c
Find $\displaystyle\lim_{x\to1}\frac{\sqrt{x+8}-\sqrt{8x+1}}{\sqrt{5-x}-\sqrt{7x-3}}$.
- $1/2$
- $2/3$
- $7/12$
- The limit does not exist.

### Method 1: Shortcut, rationalise top and bottom
1. At $x=1$ both top and bottom are $3-3$ and $2-2$, a $0/0$ form.
2. Top $=\dfrac{(x+8)-(8x+1)}{\sqrt{x+8}+\sqrt{8x+1}}=\dfrac{7(1-x)}{\sqrt{x+8}+\sqrt{8x+1}}$. Bottom $=\dfrac{8(1-x)}{\sqrt{5-x}+\sqrt{7x-3}}$.
3. Cancel $1-x$: the ratio tends to $\dfrac{7}{3+3}\cdot\dfrac{2+2}{8}=\dfrac76\cdot\dfrac12=\dfrac7{12}$. **Answer (c).**
4. (d) mistakes $0/0$ for "undefined"; $1/2$ and $2/3$ come from dropping the factor 7 or 8.

### Method 2: L'Hôpital's rule
1. Top derivative at 1: $\tfrac1{2\cdot3}-\tfrac8{2\cdot3}=-\tfrac76$. Bottom derivative at 1: $-\tfrac1{2\cdot2}-\tfrac7{2\cdot2}=-2$.
2. Ratio $\tfrac{7/6}{2}=\tfrac7{12}$.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
print(sp.limit((sp.sqrt(x + 8) - sp.sqrt(8*x + 1)) / (sp.sqrt(5 - x) - sp.sqrt(7*x - 3)), x, 1))  # 7/12
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [L'Hôpital's rule (Wikipedia)](https://en.wikipedia.org/wiki/L%27H%C3%B4pital%27s_rule)

## Q30 | mcq | Combinatorics · recurrences for digit strings | a
$T(n)$ is the number of $n$-digit numbers (first digit non-zero) in which no digit appears three times in a row. So $T(1)=9$ and $T(2)=90$. Which recurrence holds for $n\ge3$?
- $T(n)=9T(n-1)+9T(n-2)$
- $T(n)=9T(n-1)+8T(n-2)+9$
- $T(n)=9T(n-1)+9$
- $T(n)=9T(n-1)-9T(n-2)$

### Method 1: Shortcut, look at the last run of equal digits
1. A valid number ends in a run of length 1 or 2 of the same digit.
2. Run of length 1: take any valid $(n-1)$-digit number and append a digit different from its last one: $9T(n-1)$ ways.
3. Run of length 2: take any valid $(n-2)$-digit number and append a new digit twice: $9T(n-2)$ ways.
4. So $T(n)=9T(n-1)+9T(n-2)$. **Answer (a).**
5. Check $n=3$: $9\cdot90+9\cdot9=891=900-9$. Option (b) also gives 891 at $n=3$, so test $n=4$: the true count is $8829$, matching (a) but not (b)'s $8748$. (c) and (d) fail already at $n=3$.

### Check it by computer
```python
from itertools import product
def T(n):
    return sum(1 for s in product('0123456789', repeat=n)
               if s[0] != '0' and not any(s[i] == s[i+1] == s[i+2] for i in range(n - 2)))
t = [T(n) for n in range(1, 6)]
print(t, all(t[i] == 9*t[i-1] + 9*t[i-2] for i in range(2, 5)))  # [9, 90, 891, 8829, 87480] True
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Recurrence relation (Wikipedia)](https://en.wikipedia.org/wiki/Recurrence_relation)
