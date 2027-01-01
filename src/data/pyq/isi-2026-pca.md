---
id: isi-2026-pca
exam: isi-cmi
year: 2026
subject: M.Tech Computer Science and Cryptology & Security, objective test (test code PCA)
title: ISI Admission Test 2026, M.Tech CS and CrS, PCA (official sample paper)
paper: https://admission.isical.ac.in/PreviousQuestion/MTech-CS-and-CrS-PCA-2026.pdf
source: official
status: unverified
key: ISI publishes no answer key for this posted paper, so every answer here is our own worked solution (Unofficial key). ISI's final MCQ answer key of 21 May 2026 has PCA rows for the ODD and EVEN exam booklets, but those rows do not fit these questions, so the posted paper is a different set.
marking: 30 multiple-choice questions, each with four options and exactly one correct. The posted paper does not state the marks; the note on ISI's 2026 final MCQ key says a cancelled question earns full marks of 4, so each question carries 4 marks.
notes: This is the PCA paper ISI posted on its previous question papers page for 2026. We compared it with the PCA rows of ISI's final MCQ key (https://admission.isical.ac.in/Documents/IsiAdmission2026/MCQ-Final-Answer-Key-All-2026.pdf) and most rows disagree with the worked answers of these questions, so the key belongs to the exam booklets, which ISI has not published. Questions are restated in our own words; open the official paper for the exact wording and the figure in Q20.
---

## Q1 | mcq | Logic · valid arguments | b
Four arguments, each with two premises and a conclusion. Which of them are **valid** (the conclusion must follow whenever the premises are true)?
I1: All birds have feathers; robins are birds; so robins have feathers.
I2: All insects need oxygen; mosquitoes need oxygen; so mosquitoes are insects.
I3: All flowers need water; roses need water; so roses are flowers.
I4: All mammals walk; whales are mammals; so whales walk.
- I1, I2 and I4
- I1 and I4
- I1, I2 and I3
- I1 and I3

### Method 1: Shortcut, check the form, not the facts
1. I1 and I4 have the form "every $M$ is $P$; $S$ is an $M$; so $S$ is $P$". If the premises hold, the conclusion must hold, so both are valid.
2. I4 has a false premise (whales do not walk), which makes the argument unsound, not invalid. Validity asks only whether the conclusion follows.
3. I2 and I3 have the form "every $M$ is $P$; $S$ is $P$; so $S$ is an $M$". This is the fallacy of the undistributed middle: dogs need oxygen too, and they are not insects. So I2 and I3 are invalid even though their conclusions happen to be true.
4. Valid: I1 and I4. **Answer (b).**
5. Options (a), (c) and (d) each include I2 or I3, which are judged by their true conclusions instead of their form.

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Validity and soundness (Internet Encyclopedia of Philosophy)](https://iep.utm.edu/val-snd/)

## Q2 | mcq | Number theory · number of divisors | a
How many positive divisors does $2025$ have (counting $1$ and $2025$)?
- $15$
- $25$
- $35$
- $45$

### Method 1: Shortcut, factorise and multiply exponents plus one
1. $2025 = 45^2 = (3^2\cdot5)^2 = 3^4\cdot5^2$.
2. A divisor is $3^i5^j$ with $0\le i\le4$, $0\le j\le2$: $5\times3=15$ choices. **Answer (a).**
3. $25$ would be $5\times5$ (treating both exponents as 4), and $45$ is the square root of 2025, a divisor rather than the count of divisors.

### Check it by computer
```python
print(sum(1 for d in range(1, 2026) if 2025 % d == 0))  # 15
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)
- [Divisor function (Wikipedia)](https://en.wikipedia.org/wiki/Divisor_function)

## Q3 | mcq | Programming · recursion | d
A function `f(x)`: if `x > 1`, it prints `x`, calls `f(x-2)`, then prints `x` again; otherwise it does nothing. What does the call `f(5)` print?
- 5 5 3 3
- 5 3 5 3
- 5 5 5 5
- 5 3 3 5

### Method 1: Shortcut, a print before and after the call nests like brackets
1. `f(5)` prints 5, then runs `f(3)`, then prints 5.
2. `f(3)` prints 3, runs `f(1)` (prints nothing, since $1>1$ is false), then prints 3.
3. Output: 5, 3, 3, 5. **Answer (d).**
4. (b) forgets that the second print of 5 waits until `f(3)` has finished; (a) and (c) print a value twice in a row before recursing, which the code never does.

### Check it by computer
```python
out = []
def f(x):
    if x > 1:
        out.append(x); f(x - 2); out.append(x)
f(5)
print(out)  # [5, 3, 3, 5]
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [Recursion (computer science) (Wikipedia)](https://en.wikipedia.org/wiki/Recursion_(computer_science))

## Q4 | mcq | Logic · quantifiers and negation | b
Which two of these statements say the same thing?
S1: In every country there is a city through which a river passes.
S2: There is no country in which every city has a river passing through it.
S3: There is no country in which no city has a river passing through it.
S4: In every country, every river passes through some city.
- S1 and S2
- S1 and S3
- S2 and S4
- S2 and S3

### Method 1: Shortcut, push the "no" inside
1. Let $R(c)$ mean "a river passes through city $c$". S1 is $\forall \text{country}\ \exists c\ R(c)$.
2. S3 is $\neg\exists\text{country}\ \neg\exists c\ R(c)$. Moving the negation in gives $\forall\text{country}\ \exists c\ R(c)$, which is S1.
3. So S1 and S3 are equivalent. **Answer (b).**
4. S2 becomes $\forall\text{country}\ \exists c\ \neg R(c)$ (every country has a city without a river), a different claim. S4 is about every river, not every country having one river city. So (a), (c) and (d) fail.

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Stanford Encyclopedia of Philosophy: Classical logic](https://plato.stanford.edu/entries/logic-classical/)

## Q5 | mcq | Linear algebra · eigenvalues | c
The matrix $A=\begin{pmatrix}a&1\\2&3\end{pmatrix}$ has $1$ as an eigenvalue. Find $\det A$.
- $1$
- $2$
- $4$
- $10$

### Method 1: Shortcut, use trace and determinant
1. The eigenvalues $1$ and $\mu$ satisfy $1+\mu=a+3$ and $1\cdot\mu=\det A=3a-2$.
2. So $\mu=a+2=3a-2$, giving $a=2$ and $\det A=3(2)-2=4$. **Answer (c).**

### Method 2: Make $A-I$ singular
1. $\det(A-I)=(a-1)(3-1)-1\cdot2=2a-4=0$, so $a=2$.
2. $\det A=2\cdot3-1\cdot2=4$. The other options come from wrong values of $a$: $a=1$ gives $1$, $a=4/3$ gives $2$.

### Check it by computer
```python
import numpy as np
A = np.array([[2.0, 1.0], [2.0, 3.0]])
print(sorted(np.round(np.linalg.eigvals(A), 6)), round(np.linalg.det(A), 6))  # [1.0, 4.0] 4.0
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [MIT OCW 18.06: Linear Algebra](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/)

## Q6 | mcq | Linear algebra · rank | c
Find the rank of the $4\times4$ matrix with rows $(1,0,1,0)$, $(1,0,0,1)$, $(0,1,1,0)$, $(0,1,0,1)$.
- $1$
- $2$
- $3$
- $4$

### Method 1: Shortcut, spot one row relation
1. Row 1 minus row 2 is $(0,0,1,-1)$, and row 3 minus row 4 is also $(0,0,1,-1)$.
2. So $R_1-R_2-R_3+R_4=0$: the rows are dependent and the rank is at most 3.
3. Rows 1, 2, 3 are independent (row 3 alone has a 1 in column 2; rows 1 and 2 differ in columns 3 and 4), so the rank is exactly 3. **Answer (c).**
4. (d) would need $\det A\neq0$, but the relation above makes $\det A=0$. (a) and (b) are too small, since three rows are clearly independent.

### Check it by computer
```python
import numpy as np
A = np.array([[1,0,1,0],[1,0,0,1],[0,1,1,0],[0,1,0,1]])
print(np.linalg.matrix_rank(A))  # 3
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Rank (linear algebra) (Wikipedia)](https://en.wikipedia.org/wiki/Rank_(linear_algebra))

## Q7 | mcq | Number theory · factorials modulo n | b
Find the remainder when $1!+2!+3!+\dots+2025!$ is divided by $18$.
- $7$
- $9$
- $12$
- $16$

### Method 1: Shortcut, late factorials vanish
1. $6!=720=18\times40$, and every $m!$ with $m\ge6$ is a multiple of $6!$, so all those terms leave remainder 0.
2. The rest: $1+2+6+24+120=153$.
3. $153=8\times18+9$, so the remainder is $9$. **Answer (b).**
4. Stopping at $4!$ gives $33\equiv15$, and forgetting $1!$ gives $152\equiv8$; neither is an option, which is a sign to recount. The listed $7$, $12$, $16$ have no route from the correct terms.

### Check it by computer
```python
import math
print(sum(math.factorial(m) for m in range(1, 2026)) % 18)  # 9
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Factorial (Wikipedia)](https://en.wikipedia.org/wiki/Factorial)

## Q8 | mcq | Calculus · counting real roots | a
How many real roots does $x^7+4x^5+2x^3+x+1=0$ have?
- $1$
- $3$
- $5$
- $7$

### Method 1: Shortcut, the function only goes up
1. Let $p(x)=x^7+4x^5+2x^3+x+1$. Then $p'(x)=7x^6+20x^4+6x^2+1\ge1>0$, so $p$ is strictly increasing.
2. A strictly increasing function crosses zero at most once.
3. An odd-degree polynomial goes from $-\infty$ to $+\infty$, so it crosses exactly once (here between $-1$ and $0$, since $p(-1)=-7$ and $p(0)=1$). **Answer (a).**
4. Odd degree only tells you the count is odd; (b), (c), (d) ignore that the derivative is always positive.

### Check it by computer
```python
import numpy as np
r = np.roots([1, 0, 4, 0, 2, 0, 1, 1])
print(sum(abs(z.imag) < 1e-9 for z in r))  # 1
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Monotonic function (Wikipedia)](https://en.wikipedia.org/wiki/Monotonic_function)

## Q9 | mcq | Probability · Bayes' theorem | a
Alice tosses a fair coin 4 times and gets $Z$ heads. Bob then tosses the same coin $Z$ times and gets exactly 2 heads. Find $P(Z=3)$ given this.
- $4/9$
- $1/4$
- $2/9$
- $1/2$

### Method 1: Shortcut, weigh each possible $Z$
1. Bob can get 2 heads only if $Z\ge2$. Weight of each case: $P(Z=z)\cdot P(\text{2 heads in } z)=\frac{\binom4z}{16}\cdot\frac{\binom z2}{2^z}$.
2. $z=2$: $\frac{6}{16}\cdot\frac14=\frac{24}{256}$. $z=3$: $\frac4{16}\cdot\frac38=\frac{24}{256}$. $z=4$: $\frac1{16}\cdot\frac6{16}=\frac{6}{256}$.
3. $P(Z=3\mid\text{2 heads})=\frac{24}{24+24+6}=\frac{24}{54}=\frac49$. **Answer (a).**
4. $1/4$ is the prior $P(Z=3)$, ignoring Bob's result; $2/9$ halves the right value; $1/2$ treats $Z=2$ and $Z=3$ as the only cases.

### Check it by computer
```python
from fractions import Fraction as F
from math import comb
w = {z: F(comb(4, z), 16) * F(comb(z, 2), 2**z) for z in range(5)}
print(w[3] / sum(w.values()))  # 4/9
```

### Sources
- [Lesson: Conditional probability and Bayes' theorem](/lessons/conditional-probability-bayes)
- [MIT OCW RES.6-012: Introduction to Probability](https://ocw.mit.edu/courses/res-6-012-introduction-to-probability-spring-2018/)

## Q10 | mcq | Coordinate geometry · area of a region | d
Find the area of $R=\{(x,y): x^2+y^2\le50,\ x+y\ge0\}$.
- $10\pi$
- $15\pi$
- $20\pi$
- $25\pi$

### Method 1: Shortcut, a line through the centre halves the disc
1. The disc has radius $\sqrt{50}$ and area $50\pi$.
2. The line $x+y=0$ passes through the centre, so it cuts the disc into two equal halves.
3. Area $=25\pi$. **Answer (d).**
4. The other options would need the line to miss the centre; $x+y\ge0$ has no constant term, so it does not.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(1)
p = rng.uniform(-7.1, 7.1, (2_000_000, 2))
inside = (p[:, 0]**2 + p[:, 1]**2 <= 50) & (p[:, 0] + p[:, 1] >= 0)
print(round(inside.mean() * 14.2**2 / np.pi, 1))  # about 25.0
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [Circle, area (Wikipedia)](https://en.wikipedia.org/wiki/Circle#Area_enclosed)

## Q11 | mcq | Algorithms · asymptotic notation | b
For $f,g:\mathbb N\to\mathbb R$, $f$ is $o(g)$ ("little-oh of $g$") when $\lim_{n\to\infty}f(n)/g(n)=0$. Which statement is true?
- $n$ is $o(n^{1/2})$
- $n^{-1/2}$ is $o(n^{-1/4})$
- $n^{-1/4}$ is $o(n^{-1/2})$
- $1$ is $o(n^{-1/2})$

### Method 1: Shortcut, divide and look at the exponent
1. $n^p/n^q=n^{p-q}$ tends to 0 exactly when $p<q$. So $n^p=o(n^q)$ iff $p<q$.
2. (a): $1<\tfrac12$? No. (b): $-\tfrac12<-\tfrac14$? Yes. (c): $-\tfrac14<-\tfrac12$? No. (d): $0<-\tfrac12$? No.
3. Only (b) holds: $n^{-1/2}/n^{-1/4}=n^{-1/4}\to0$. **Answer (b).**
4. The trap is the negative exponents: $n^{-1/2}$ shrinks faster than $n^{-1/4}$, so it is the smaller one. In (c) the ratio $n^{1/4}$ grows, and in (d) the ratio $n^{1/2}$ grows.

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Big O notation, little-o (Wikipedia)](https://en.wikipedia.org/wiki/Big_O_notation#Little-o_notation)

## Q12 | mcq | Linear algebra · Cayley–Hamilton theorem | a
$A$ is a $4\times4$ upper triangular matrix with diagonal entries $-1,\ 1,\ -\tfrac12,\ \tfrac12$. Then $A^{-1}$ equals
- $5A-4A^3$
- $5A+4A^3$
- $-5A+4A^3$
- $-5A-4A^3$

### Method 1: Shortcut, Cayley–Hamilton with the diagonal as eigenvalues
1. The eigenvalues of a triangular matrix are its diagonal entries, so the characteristic polynomial is $(x^2-1)(x^2-\tfrac14)=x^4-\tfrac54x^2+\tfrac14$.
2. Cayley–Hamilton: $A^4-\tfrac54A^2+\tfrac14I=0$, that is $4A^4-5A^2+I=0$.
3. So $I=5A^2-4A^4=A(5A-4A^3)$, and $A^{-1}=5A-4A^3$. **Answer (a).**
4. Quick check on one eigenvalue: for $\lambda=-1$, $5(-1)-4(-1)^3=-1=1/\lambda$. Option (b) gives $-9$, (c) gives $1$ and (d) gives $9$, none equal to $1/\lambda=-1$.

### Check it by computer
```python
import sympy as sp
A = sp.Matrix([[-1, 2, 3, 4], [0, 1, 5, 6], [0, 0, sp.Rational(-1, 2), 7], [0, 0, 0, sp.Rational(1, 2)]])
print(A.inv() == 5*A - 4*A**3)  # True (the entries above the diagonal are arbitrary)
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Cayley–Hamilton theorem (Wikipedia)](https://en.wikipedia.org/wiki/Cayley%E2%80%93Hamilton_theorem)

## Q13 | mcq | Algebra · symmetric functions of roots | d
$\alpha,\beta,\gamma$ are the roots of $x^3+ax+1=0$. Find $\dfrac\alpha\beta+\dfrac\beta\alpha+\dfrac\beta\gamma+\dfrac\gamma\beta+\dfrac\alpha\gamma+\dfrac\gamma\alpha$.
- $a$
- $3a$
- $-1$
- $-3$

### Method 1: Shortcut, write the sum as a product minus 3
1. $(\alpha+\beta+\gamma)\left(\frac1\alpha+\frac1\beta+\frac1\gamma\right)$ expands to $3$ plus the six ratios.
2. There is no $x^2$ term, so $\alpha+\beta+\gamma=0$, and the product is $0$.
3. The six ratios add to $0-3=-3$, whatever $a$ is. **Answer (d).**
4. (a) and (b) assume the answer depends on $a$; (c) forgets that the expansion has three terms equal to 1, not one.

### Check it by computer
```python
import numpy as np
for a in (2.0, -5.0, 0.7):
    r = np.roots([1, 0, a, 1])
    s = sum(r[i] / r[j] for i in range(3) for j in range(3) if i != j)
    print(a, np.round(s, 9))  # -3 each time
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Vieta's formulas (Wikipedia)](https://en.wikipedia.org/wiki/Vieta%27s_formulas)

## Q14 | mcq | Functions · injective and surjective | c
$f:[0,1]\to[0,1]$ is $f(x)=x/2$ when $x$ is rational and $f(x)=(x+1)/2$ when $x$ is irrational. Which is true?
- $f$ is a bijection
- $f$ is neither injective nor surjective
- $f$ is injective but not surjective
- $f$ is surjective but not injective

### Method 1: Shortcut, rationals go to rationals, irrationals to irrationals
1. Rational $x$ gives a rational output in $[0,\tfrac12]$; irrational $x$ gives an irrational output in $(\tfrac12,1)$.
2. Injective: each formula is one-to-one, and a rational output can never equal an irrational output. So no two inputs share an output.
3. Not surjective: take $y=\tfrac34$ (rational, above $\tfrac12$). A rational input gives at most $\tfrac12$, and an irrational input gives an irrational number, so nothing maps to $\tfrac34$.
4. Injective but not onto. **Answer (c).**
5. (a) and (d) need every rational in $(\tfrac12,1]$ to be hit; (b) wrongly denies injectivity.

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Bijection, injection and surjection (Wikipedia)](https://en.wikipedia.org/wiki/Bijection,_injection_and_surjection)

## Q15 | mcq | Calculus · differentiability | c
$f(x)=\dfrac{\sin x}{x}$ for $x\neq0$ and $f(0)=a$. If $f$ is differentiable at $0$ with $f'(0)=b$, find $a+b$.
- $-1$
- $0$
- $1$
- $2$

### Method 1: Shortcut, Taylor series
1. $\dfrac{\sin x}{x}=1-\dfrac{x^2}{6}+\dots$. Differentiable implies continuous, so $a=\lim_{x\to0}f(x)=1$.
2. The series has no $x$ term, so the derivative at $0$ is $0$. (Also $f$ is even, and an even differentiable function has $f'(0)=0$.) So $b=0$.
3. $a+b=1$. **Answer (c).**
4. (b) takes $a=0$, which breaks continuity; (d) takes $b=1$, the derivative of $\sin x$ at 0, not of $\sin x/x$.

### Method 2: From the definition
1. $f'(0)=\lim_{h\to0}\dfrac{\frac{\sin h}{h}-1}{h}=\lim_{h\to0}\dfrac{\sin h-h}{h^2}$.
2. $\sin h-h\approx-h^3/6$, so the limit is $\lim(-h/6)=0$.

### Check it by computer
```python
import sympy as sp
h = sp.symbols('h')
print(sp.limit(sp.sin(h)/h, h, 0), sp.limit((sp.sin(h)/h - 1)/h, h, 0))  # 1 0
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Sinc function (Wikipedia)](https://en.wikipedia.org/wiki/Sinc_function)

## Q16 | mcq | Combinatorics · counting triangles | c
Ten points lie in a plane; exactly 6 of them are on one line, and apart from those no three points are collinear. How many triangles have their vertices among the 10 points?
- $10$
- $60$
- $100$
- $120$

### Method 1: Shortcut, all triples minus collinear triples
1. All choices of 3 points: $\binom{10}3=120$.
2. Triples from the 6 collinear points make no triangle: $\binom63=20$.
3. $120-20=100$. **Answer (c).**
4. (d) forgets to remove the collinear triples; (a) and (b) undercount, for example by requiring vertices off the line.

### Check it by computer
```python
from math import comb
print(comb(10, 3) - comb(6, 3))  # 100
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Combination (Wikipedia)](https://en.wikipedia.org/wiki/Combination)

## Q17 | mcq | Algebra · group homomorphisms | a
Call $\phi:\mathbb R\to\mathbb R$ a homomorphism if $\phi(x+y)=\phi(x)+\phi(y)$ for all real $x,y$. With $f(x)=2x$, $g(x)=x+1$, $h(x)=2x+1$, which is correct?
- $f$ is a homomorphism, $g$ and $h$ are not
- $g$ is a homomorphism, $f$ and $h$ are not
- $f$ and $g$ are homomorphisms, $h$ is not
- all three are homomorphisms

### Method 1: Shortcut, a homomorphism sends 0 to 0
1. Put $x=y=0$: $\phi(0)=2\phi(0)$, so $\phi(0)=0$.
2. $g(0)=1$ and $h(0)=1$, so neither is a homomorphism.
3. $f(x+y)=2x+2y=f(x)+f(y)$. **Answer (a).**
4. Functions like $x+1$ are "linear" in the school sense (straight-line graphs), which tempts (c) and (d), but the added constant breaks additivity.

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Group homomorphism (Wikipedia)](https://en.wikipedia.org/wiki/Group_homomorphism)

## Q18 | mcq | Theory of computation · regular expressions | c
$L=(a+b)(a+b)^*a(a+b)^*$ over $\{a,b\}$. Which string is **not** in $L$?
- $aaa$
- $bba$
- $abb$
- $aab$

### Method 1: Shortcut, read the expression in words
1. $(a+b)(a+b)^*$ is any non-empty string, then comes an $a$, then anything. So $L$ is the set of strings with an $a$ somewhere after the first position.
2. $aaa$, $bba$ and $aab$ all have an $a$ in position 2 or 3.
3. $abb$ has its only $a$ in position 1, so it is not in $L$. **Answer (c).**
4. The trap is $bba$, which looks unlike the others but has an $a$ at the end, and $aab$, whose second letter supplies the needed $a$.

### Check it by computer
```python
import re
for w in ["aaa", "bba", "abb", "aab"]:
    print(w, bool(re.fullmatch(r"[ab][ab]*a[ab]*", w)))  # only abb is False
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Regular expression (Wikipedia)](https://en.wikipedia.org/wiki/Regular_expression#Formal_language_theory)

## Q19 | mcq | Number systems · bases | c
In base $r$ (digits $0,\dots,r-1$), a numeral such as $234$ means $2r^2+3r+4$. If $430+240=1000$ holds in base $r$, find $r$.
- $5$
- $6$
- $7$
- $8$

### Method 1: Shortcut, turn it into an equation
1. $430_r+240_r=(4r^2+3r)+(2r^2+4r)=6r^2+7r$, and $1000_r=r^3$.
2. $r^3=6r^2+7r$ gives $r^2-6r-7=0$, so $(r-7)(r+1)=0$ and $r=7$. **Answer (c).**
3. Check by column addition in base 7: $0+0=0$; $3+4=7=10_7$, write 0 carry 1; $4+2+1=7=10_7$. Result $1000_7$.
4. In base 5 the digit 4 is allowed but $3+4=7$ carries differently and the total is $1220_5$; in bases 6 and 8 the sum is not a power of the base.

### Check it by computer
```python
for r in (5, 6, 7, 8):
    print(r, int("430", r) + int("240", r) == int("1000", r))  # True only for 7
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)
- [Positional notation (Wikipedia)](https://en.wikipedia.org/wiki/Positional_notation)

## Q20 | mcq | Linear algebra · matrix of a linear map | c
$R$ is the rectangle with corners $(0,0)$, $(4,0)$, $(4,2)$, $(0,2)$ (points written as column vectors). A linear map $T$ sends $R$ onto the parallelogram $P$ with corners $(0,0)$, $(2,0)$, $(4,-2)$, $(2,-2)$. Which matrix can represent $T$?
- $\begin{pmatrix}1&0\\0&0.5\end{pmatrix}$
- $\begin{pmatrix}0.5&1\\0&1\end{pmatrix}$
- $\begin{pmatrix}0.5&1\\0&-1\end{pmatrix}$
- $\begin{pmatrix}1&1\\0&-0.5\end{pmatrix}$

### Method 1: Shortcut, follow the two sides from the origin
1. The side along the $x_1$-axis, from $(0,0)$ to $(4,0)$, must go to the top side of $P$, from $(0,0)$ to $(2,0)$. So $T(4,0)=(2,0)$: first column $(0.5,0)$.
2. The other side, $(0,0)$ to $(0,2)$, must go to $(0,0)$ to $(2,-2)$. So $T(0,2)=(2,-2)$: second column $(1,-1)$.
3. The matrix is $\begin{pmatrix}0.5&1\\0&-1\end{pmatrix}$; it sends $(4,2)$ to $(4,-2)$, the fourth corner. **Answer (c).**
4. (a) and (b) keep $x_2\ge0$, but $P$ lies below the axis. (d) sends $(4,0)$ to $(4,0)$, which is not a corner of $P$.

### Check it by computer
```python
import numpy as np
T = np.array([[0.5, 1], [0, -1]])
print([tuple(T @ np.array(c)) for c in [(0, 0), (4, 0), (4, 2), (0, 2)]])  # corners of P
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Transformation matrix (Wikipedia)](https://en.wikipedia.org/wiki/Transformation_matrix)

## Q21 | mcq | Logic · deduction puzzle | b
Four suspects $A,B,C,D$. At least one is guilty. If $A$ is guilty, so is $B$. If $A$ and $D$ are both innocent, so is $C$. If $A$ or $C$ is innocent, so is $B$. The police find that $B$ is guilty. Who can certainly be declared guilty?
- $A$, $B$, $C$ and $D$
- $A$, $B$ and $C$
- $B$, $C$ and $D$
- $A$, $B$ and $D$

### Method 1: Shortcut, use the contrapositive of the last rule
1. "If $A$ or $C$ is innocent, then $B$ is innocent" has the contrapositive "if $B$ is guilty, then $A$ and $C$ are both guilty". $B$ is guilty, so $A$ and $C$ are guilty.
2. Nothing forces $D$: the rule about $D$ only applies when $A$ is innocent, and $A$ is guilty.
3. Both "$D$ guilty" and "$D$ innocent" satisfy every rule, so only $A$, $B$, $C$ are certain. **Answer (b).**
4. (a) and (d) declare $D$ guilty without proof; (c) leaves out $A$, who is forced guilty.

### Check it by computer
```python
from itertools import product
ok = [g for g in product([0, 1], repeat=4)          # g = (A, B, C, D), 1 = guilty
      if any(g) and (not g[0] or g[1]) and (g[0] or g[3] or not g[2])
      and (g[0] and g[2] or not g[1]) and g[1]]
print(ok, [all(s[i] for s in ok) for i in range(4)])  # A, B, C always guilty; D not fixed
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Contraposition (Wikipedia)](https://en.wikipedia.org/wiki/Contraposition)

## Q22 | mcq | Programming · loops and binary length | a
`f(x)` starts `count` at 0 and, while `x > 0`, replaces `x` by $\lfloor x/2\rfloor$ and adds 1 to `count`; it returns `count`. For a positive integer $x$, $f(x)=8$. What is the largest possible $x$?
- $255$
- $256$
- $511$
- $512$

### Method 1: Shortcut, halving until 0 counts the binary digits
1. Each step drops the last binary digit of $x$, so the loop runs once per binary digit: $f(x)$ is the number of bits of $x$.
2. $f(x)=8$ means $2^7\le x\le2^8-1$, that is $128\le x\le255$.
3. The largest is $255$. **Answer (a).**
4. $256=2^8$ needs 9 bits (so $f=9$), and $511$, $512$ give $9$ and $10$.

### Check it by computer
```python
def f(x):
    c = 0
    while x > 0:
        x //= 2; c += 1
    return c
print(max(x for x in range(1, 1000) if f(x) == 8), [f(v) for v in (256, 511, 512)])  # 255 [9, 9, 10]
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)
- [Binary number (Wikipedia)](https://en.wikipedia.org/wiki/Binary_number)

## Q23 | mcq | Combinatorics · pigeonhole principle | b
Twelve monkeys collect $N$ bananas in total, each at least one. What is the largest $N$ for which two monkeys must have the same number of bananas?
- $72$
- $77$
- $84$
- $88$

### Method 1: Shortcut, the smallest all-different total
1. If all twelve counts were different, the smallest possible total is $1+2+\dots+12=78$.
2. So with $N\le77$ the counts cannot all differ: some two monkeys tie.
3. With $N=78$ the counts $1,2,\dots,12$ avoid a tie, and for any larger $N$ you can add the extra to the monkey with 12. So the guarantee holds exactly up to $77$. **Answer (b).**
4. $72$ is also guaranteed but is not the largest; $84$ and $88$ are above $78$, where all-different counts exist.

### Check it by computer
```python
print(sum(range(1, 13)) - 1)  # 77
```

### Sources
- [Pigeonhole principle (Polymath blog)](/blog/isi-pigeonhole-principle)
- [Pigeonhole principle (Wikipedia)](https://en.wikipedia.org/wiki/Pigeonhole_principle)

## Q24 | mcq | Combinatorics · inclusion–exclusion | d
Five marbles of different sizes are each painted one of red, yellow or blue. In how many colourings is every colour used at least once?
- $32$
- $64$
- $75$
- $150$

### Method 1: Shortcut, inclusion–exclusion
1. All colourings: $3^5=243$.
2. Missing a chosen colour: $2^5=32$, for 3 colours: subtract $3\cdot32=96$.
3. Missing two colours was subtracted twice: add back $3\cdot1^5=3$.
4. $243-96+3=150$. **Answer (d).**
5. $32$ is the count missing one given colour; $75$ is half the answer, as if colourings were counted up to some symmetry, but the marbles differ in size, so no halving.

### Method 2: Split by sizes of colour groups
1. The colour counts are $3,1,1$ or $2,2,1$.
2. $3,1,1$: choose the colour used 3 times (3 ways), then $\frac{5!}{3!1!1!}=20$, giving $60$.
3. $2,2,1$: choose the colour used once (3 ways), then $\frac{5!}{2!2!1!}=30$, giving $90$. Total $150$.

### Check it by computer
```python
from itertools import product
print(sum(1 for c in product("RYB", repeat=5) if len(set(c)) == 3))  # 150
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Inclusion–exclusion principle (Wikipedia)](https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle)

## Q25 | mcq | Calculus · area between curves | b
$f(x)=x+\dfrac1x$ for $x>0$. The tangents to its graph at $x=\tfrac12$ and at $x=2$ meet at $\left(\tfrac45,\tfrac85\right)$. Find the area enclosed by the graph and these two tangents ($\log$ is the natural logarithm).
- $2\log2+\frac{15}{8}$
- $2\log2-\frac65$
- $2\log2+\frac{15}{4}$
- $2\log2-\frac35$

### Method 1: Shortcut, area under the curve minus area under the tangents
1. $f(\tfrac12)=f(2)=\tfrac52$ and $f'(x)=1-\frac1{x^2}$, so the slopes are $-3$ and $\tfrac34$. Tangents: $y=4-3x$ and $y=1+\tfrac34x$.
2. The curve is convex, so it lies above both tangents. The region runs from $x=\tfrac12$ to $x=2$ between the curve (top) and the tangent lines (bottom), which switch at $x=\tfrac45$.
3. Under the curve: $\int_{1/2}^{2}\left(x+\frac1x\right)dx=\left[\frac{x^2}2\right]_{1/2}^2+\log4=\frac{15}8+2\log2$.
4. Under the tangents: two trapezia. From $\tfrac12$ to $\tfrac45$: width $\tfrac3{10}$, heights $\tfrac52$ and $\tfrac85$, area $\tfrac{3}{10}\cdot\tfrac{41}{20}=\tfrac{123}{200}$. From $\tfrac45$ to $2$: width $\tfrac65$, heights $\tfrac85$ and $\tfrac52$, area $\tfrac65\cdot\tfrac{41}{20}=\tfrac{246}{100}$. Sum $\tfrac{123+492}{200}=\tfrac{615}{200}=\tfrac{123}{40}$.
5. Area $=2\log2+\tfrac{15}8-\tfrac{123}{40}=2\log2+\tfrac{75-123}{40}=2\log2-\tfrac65\approx0.186$. **Answer (b).**
6. (a) is the area under the curve alone, with nothing subtracted, and (c) is larger still. (d), about $0.79$, would need the trapezia to total only $\tfrac{99}{40}$, an arithmetic slip.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
f = x + 1/x
A = sp.integrate(f - (4 - 3*x), (x, sp.Rational(1, 2), sp.Rational(4, 5))) + \
    sp.integrate(f - (1 + sp.Rational(3, 4)*x), (x, sp.Rational(4, 5), 2))
print(sp.nsimplify(sp.simplify(A)), round(float(A), 6), round(float(2*sp.log(2) - sp.Rational(6, 5)), 6))
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Tangent line and area between curves (OpenStax Calculus Volume 1)](https://openstax.org/books/calculus-volume-1/pages/6-1-areas-between-curves)

## Q26 | mcq | Probability · stopping time | b
A coin with $P(\text{head})=\tfrac13$ is tossed until both a head and a tail have appeared, and then stopped. Find the probability that exactly 8 tosses are made.
- $\frac{128}{6561}$
- $\frac{130}{6561}$
- $\frac{192}{6561}$
- $\frac{256}{6561}$

### Method 1: Shortcut, seven the same, then the other face
1. Stopping at toss 8 means tosses 1 to 7 all show the same face and toss 8 shows the other.
2. Seven heads then a tail: $\left(\tfrac13\right)^7\cdot\tfrac23=\tfrac{2}{3^8}$. Seven tails then a head: $\left(\tfrac23\right)^7\cdot\tfrac13=\tfrac{128}{3^8}$.
3. Total $\tfrac{130}{6561}$ (since $3^8=6561$). **Answer (b).**
4. (a) keeps only the "seven tails" case; (d) is $2^8/3^8$, the chance of 8 tails in a row, a different event.

### Check it by computer
```python
from fractions import Fraction as F
p = F(1, 3)
print(p**7 * (1 - p) + (1 - p)**7 * p)  # 130/6561
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Geometric distribution (Wikipedia)](https://en.wikipedia.org/wiki/Geometric_distribution)

## Q27 | mcq | Graph theory · degree sequences | d
Which list can be the vertex degrees of a simple undirected graph on 5 vertices?
- $0,1,2,3,4$
- $0,3,3,4,5$
- $1,1,2,2,3$
- $2,2,3,3,4$

### Method 1: Shortcut, rule out, then build
1. (b) has a degree 5, but a vertex can have at most 4 neighbours among 5 vertices.
2. (c) has degree sum 9, which is odd; the sum is twice the number of edges, so it must be even.
3. (a) has a vertex of degree 4 (joined to everyone) and a vertex of degree 0 (joined to no one). Both cannot hold.
4. (d) works: join vertex $v_5$ (degree 4) to all others, then add the path $v_1v_3$, $v_3v_4$, $v_4v_2$. Degrees are $2,2,3,3,4$. **Answer (d).**

### Check it by computer
```python
def graphical(d):                      # Havel-Hakimi
    d = sorted(d, reverse=True)
    while d and d[0] > 0:
        k = d.pop(0)
        if k > len(d): return False
        for i in range(k): d[i] -= 1
        if min(d) < 0: return False
        d.sort(reverse=True)
    return True
print([graphical(s) for s in ([0,1,2,3,4], [0,3,3,4,5], [1,1,2,2,3], [2,2,3,3,4])])  # only the last is True
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Havel–Hakimi algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Havel%E2%80%93Hakimi_algorithm)

## Q28 | mcq | Algebra · roots in geometric progression | b
Count the polynomials $x^3+a_2x^2+a_1x+a_0$ with integer $a_0,a_1,a_2$ and $|a_0|\in\{0,1,\dots,9\}$ whose roots are distinct positive integers forming a geometric progression.
- $0$
- $1$
- $2$
- $3$

### Method 1: Shortcut, the product of the roots is the middle root cubed
1. Write the roots as $p<m<q$ with $m^2=pq$. Their product is $m^3$, and it equals $-a_0$, so $m^3\le9$ and $m\le2$.
2. $m=1$: $pq=1$ forces $p=q=1$, not distinct.
3. $m=2$: $pq=4$ with $p<2<q$ forces $p=1$, $q=4$.
4. Only the roots $1,2,4$ work, giving $(x-1)(x-2)(x-4)=x^3-7x^2+14x-8$, with $|a_0|=8$. **Answer (b).**
5. Roots $1,3,9$ or $2,4,8$ form progressions too, but their products $27$ and $64$ break $|a_0|\le9$, so (c) and (d) overcount.

### Check it by computer
```python
sols = [(p, m, q) for p in range(1, 10) for m in range(p + 1, 10) for q in range(m + 1, 100)
        if m * m == p * q and p * m * q <= 9]
print(sols)  # [(1, 2, 4)]
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Geometric progression (Wikipedia)](https://en.wikipedia.org/wiki/Geometric_progression)

## Q29 | mcq | Theory of computation · non-regular languages | c
$L_1$ and $L_2$ are both non-regular languages. Which statement is always true?
- $L_1\cup L_2$ is regular
- $L_1\cap L_2$ is finite
- both $L_1$ and $L_2$ are infinite
- $L_1\setminus L_2$ is not regular

### Method 1: Shortcut, every finite language is regular
1. A finite language can be recognised by a finite automaton (or written as a finite union of strings), so it is regular.
2. Hence a non-regular language cannot be finite: both $L_1$ and $L_2$ are infinite. **Answer (c).**
3. Counterexamples for the rest, with $L_1=L_2=\{a^nb^n:n\ge0\}$: the union is $L_1$ (non-regular, so (a) fails), the intersection is $L_1$ (infinite, so (b) fails), and $L_1\setminus L_2=\emptyset$ is regular (so (d) fails).

### Sources
- [Lesson: Pumping lemma and closure properties](/lessons/pumping-lemma-and-closure)
- [Regular language, closure properties (Wikipedia)](https://en.wikipedia.org/wiki/Regular_language#Closure_properties)

## Q30 | mcq | Graph theory · self-complementary graphs | a
The complement of a simple graph $G=(V,E)$ has the same vertices, and $uv$ is an edge of the complement exactly when it is not an edge of $G$. If $G$ has $n$ vertices and is isomorphic to its complement, which must be true?
- $n\equiv0$ or $1\pmod4$
- $n\equiv0$ or $2\pmod4$
- $n\equiv1$ or $2\pmod4$
- $n\equiv2$ or $3\pmod4$

### Method 1: Shortcut, split the edges of the complete graph in half
1. $G$ and its complement together have all $\binom n2$ possible edges, and being isomorphic, they have the same number. So $G$ has $\frac{n(n-1)}4$ edges.
2. That must be a whole number, so $4\mid n(n-1)$. As $n$ and $n-1$ have opposite parity, the even one must be a multiple of 4: $n\equiv0$ or $1\pmod4$. **Answer (a).**
3. Examples: the path on 4 vertices and the 5-cycle are self-complementary. For $n=2$ or $3$ the edge count $\tfrac12$ or $\tfrac32$ is not whole, so (b), (c), (d) include impossible cases.

### Check it by computer
```python
print([n for n in range(1, 13) if n * (n - 1) % 4 == 0])  # 1 4 5 8 9 12: n = 0 or 1 mod 4
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Self-complementary graph (Wikipedia)](https://en.wikipedia.org/wiki/Self-complementary_graph)
