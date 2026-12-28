---
id: isi-2025-ugb
exam: isi-cmi
year: 2025
subject: Mathematics (B.Stat and B.Math)
title: ISI Admission Test 2025, B.Stat and B.Math, UGB (written paper)
paper: https://admission.isical.ac.in/PreviousQuestion/BStat-BMath-UGB-2026.pdf
source: official
status: unverified
key: ISI publishes the question paper but no solutions for UGB, so every proof here is our own, checked line by line and, where a computer helps, in Python.
marking: 8 questions, 10 points each (80 in all), answered with full working in an answer booklet; 2 hours. UGB was the afternoon paper of 11 May 2025; B.Stat and B.Math candidates also sat UGA, the multiple-choice paper, in the morning.
notes: Questions are restated in our own words; open the official paper for the exact wording and the figure of Q7, which is redrawn here. As of December 2026 ISI's admission site lists this paper under the file name BStat-BMath-UGB-2026.pdf, but its questions are the 2025 paper (they were published as the 2025 UGB on 11 May 2025, and Q4's hint is about 2025). Each answer is a full proof: Method 1 is the shortest complete argument we would write in the hall; later methods give a second route or a computer check.
---

## Q1 | long | Real analysis · fixed points and the mean value theorem | - | m=10
$f:\mathbb R\to\mathbb R$ is differentiable and $|f'(x)|<\tfrac12$ at every real $x$. Prove that $f(x_0)=x_0$ for some real $x_0$.

### Method 1: Shortcut, $f(x)-x$ falls steadily, so it must cross zero
1. Let $h(x)=f(x)-x$. We want a zero of $h$. It is differentiable (so continuous), and $h'(x)=f'(x)-1<\tfrac12-1=-\tfrac12$ everywhere.
2. Mean value theorem between $0$ and any $t>0$: $h(t)=h(0)+h'(\xi)\,t$ for some $\xi\in(0,t)$, so $h(t)<h(0)-\tfrac t2$.
3. Between any $t<0$ and $0$: $h(0)-h(t)=h'(\xi)(0-t)=h'(\xi)\,|t|<-\tfrac{|t|}2$, so $h(t)>h(0)+\tfrac{|t|}2$.
4. Choose $R=2|h(0)|+2$. Step 2 gives $h(R)<h(0)-|h(0)|-1\le-1<0$; step 3 gives $h(-R)>h(0)+|h(0)|+1\ge1>0$.
5. $h$ is continuous on $[-R,R]$, positive at the left end and negative at the right end. By the intermediate value theorem $h(x_0)=0$ for some $x_0\in(-R,R)$, that is, $f(x_0)=x_0$. **Proved.**
6. As $h'<0$, $h$ is strictly decreasing, so this fixed point is in fact the only one.

### Method 2: Follow the orbit $x,\ f(x),\ f(f(x)),\dots$
1. By the mean value theorem, $|f(u)-f(v)|=|f'(\xi)|\,|u-v|\le\tfrac12|u-v|$ for all $u,v$: $f$ at least halves distances.
2. Start at $x_0'=0$ and put $x_{n+1}=f(x_n)$. Then $|x_{n+1}-x_n|\le\tfrac12|x_n-x_{n-1}|\le\dots\le2^{-n}|x_1-x_0'|$.
3. For $m>n$, the triangle inequality and the geometric series give $|x_m-x_n|\le\left(2^{-n}+2^{-n-1}+\cdots\right)|x_1-x_0'|=2^{1-n}|x_1-x_0'|$, which tends to $0$. So $(x_n)$ is Cauchy and has a limit $L$.
4. $f$ is continuous, so $L=\lim x_{n+1}=\lim f(x_n)=f(L)$. **Proved.** (This is the Banach contraction principle in one variable.)

### Method 3: Why "less than $\tfrac12$" and not just "less than $1$"
1. The bound must stay away from $1$. The function $f(x)=x+\dfrac{1}{1+e^{x}}$ has $f'(x)=1-\dfrac{e^x}{(1+e^x)^2}$, which lies in $[\tfrac34,1)$, so $|f'|<1$ everywhere.
2. But $f(x)-x=\dfrac1{1+e^x}>0$ for every $x$: no fixed point. Here $h'=f'-1$ tends to $0$ at both ends, so $h$ can level off above $0$. Any fixed bound $k<1$ on $|f'|$ (here $k=\tfrac12$) stops this.

### Check it by computer
```python
import math
f = lambda x: 0.25*math.sin(x) + 0.2*math.cos(x) + 5        # |f'| <= 0.25 + 0.2 < 1/2
x = 0.0
for _ in range(60):
    x = f(x)
print(round(x, 10), round(f(x) - x, 12))                     # the orbit settles on a fixed point
```

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Banach fixed-point theorem](https://en.wikipedia.org/wiki/Banach_fixed-point_theorem)
- [Intermediate value theorem](https://en.wikipedia.org/wiki/Intermediate_value_theorem)

## Q2 | long | Trigonometry · identities in a triangle | - | m=10
The angles $A,B,C$ of a triangle satisfy
$$\sin^2A+\sin^2B+\sin^2C=2\left(\cos^2A+\cos^2B+\cos^2C\right).$$
Prove that the triangle has a right angle.

### Method 1: Shortcut, turn the condition into $\cos A\cos B\cos C=0$
1. Put $T=\cos^2A+\cos^2B+\cos^2C$. Using $\sin^2=1-\cos^2$, the left side is $3-T$, so the condition is $3-T=2T$, that is $T=1$.
2. Claim: in any triangle $T=1-2\cos A\cos B\cos C$. Since $C=\pi-(A+B)$, $\cos C=-\cos(A+B)=\sin A\sin B-\cos A\cos B$.
3. Then $\cos^2C+2\cos A\cos B\cos C=\cos C\left(\cos C+2\cos A\cos B\right)=\left(\sin A\sin B-\cos A\cos B\right)\left(\sin A\sin B+\cos A\cos B\right)$.
4. That is a difference of squares: $\sin^2A\sin^2B-\cos^2A\cos^2B=(1-\cos^2A)(1-\cos^2B)-\cos^2A\cos^2B=1-\cos^2A-\cos^2B$.
5. Rearranged, $\cos^2A+\cos^2B+\cos^2C=1-2\cos A\cos B\cos C$, the claim.
6. With $T=1$ we get $\cos A\cos B\cos C=0$, so some cosine is $0$. Each angle lies strictly between $0$ and $\pi$, where the cosine vanishes only at $\tfrac\pi2$. So one angle is a right angle. **Proved.**

### Method 2: The sum of squared sines sorts triangles by type
1. From Method 1, $\sin^2A+\sin^2B+\sin^2C=3-T=2+2\cos A\cos B\cos C$, and the condition says this sum equals $2$.
2. A triangle has at most one angle that is $\ge\tfrac\pi2$. If all angles are acute, all three cosines are positive and the sum is more than $2$. If one angle is obtuse, exactly one cosine is negative and the sum is less than $2$.
3. So the sum is exactly $2$ only for right triangles. **Proved.** The converse holds as well: a right angle makes the product $0$ and the condition true.

### Check it by computer
```python
import sympy as sp
A, B = sp.symbols('A B')
C = sp.pi - A - B
T = sp.cos(A)**2 + sp.cos(B)**2 + sp.cos(C)**2
print(sp.simplify(sp.expand_trig(T - (1 - 2*sp.cos(A)*sp.cos(B)*sp.cos(C)))))   # 0: the identity holds
S = lambda a, b: sum(sp.sin(t)**2 - 2*sp.cos(t)**2 for t in (a, b, sp.pi - a - b))
print(sp.N(S(sp.pi/2, 0.4), 12), sp.N(S(1.0, 1.1), 6), sp.N(S(2.0, 0.5), 6))  # 0 for right, >0 acute, <0 obtuse
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [List of trigonometric identities](https://en.wikipedia.org/wiki/List_of_trigonometric_identities)

## Q3 | long | Real analysis · differential inequalities | - | m=10
$f:[0,1]\to\mathbb R$ is differentiable with $f(0)=0$, and $|f'(x)|\le f(x)$ for all $x\in[0,1]$. Prove that $f$ is identically $0$ on $[0,1]$.

### Method 1: Shortcut, the integrating factor $e^{-x}$
1. The hypothesis gives $f(x)\ge|f'(x)|\ge0$, so $f\ge0$ on $[0,1]$.
2. Let $g(x)=e^{-x}f(x)$. Then $g'(x)=e^{-x}\left(f'(x)-f(x)\right)\le e^{-x}\left(|f'(x)|-f(x)\right)\le0$.
3. A function with $g'\le0$ on an interval never increases (mean value theorem), so $g(x)\le g(0)=0$ for all $x$.
4. As $e^{-x}>0$, this says $f(x)\le0$. Together with step 1, $f(x)=0$ for every $x\in[0,1]$. **Proved.**

### Method 2: Squeeze with powers of $x$
1. $f$ is continuous on $[0,1]$, so it has a maximum $M\ge0$ there.
2. Claim: $f(x)\le M x^n$ for every $n\ge0$ and every $x\in[0,1]$. For $n=0$ this is the definition of $M$.
3. Induction step: assume the claim for $n$ and fix $x\in(0,1]$. By the mean value theorem $f(x)=f(x)-f(0)=f'(\xi)\,x$ for some $\xi\in(0,x)$.
4. Now $f'(\xi)\le|f'(\xi)|\le f(\xi)\le M\xi^n\le Mx^n$, so $f(x)\le Mx^n\cdot x=Mx^{n+1}$. (At $x=0$ the claim is just $f(0)=0$.) The claim holds for all $n$.
5. For $0\le x<1$, $Mx^n\to0$ as $n\to\infty$, so $0\le f(x)\le0$ and $f(x)=0$. At $x=1$, continuity gives $f(1)=\lim_{x\to1^-}f(x)=0$. **Proved.**
6. Both methods are the simplest case of Grönwall's inequality: a quantity that starts at $0$ and grows at most as fast as itself stays at $0$. Without $f(0)=0$ the result fails: $f(x)=e^x$ satisfies $|f'|\le f$.

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)
- [Lesson: Differential equations](/lessons/differential-equations)
- [Grönwall's inequality](https://en.wikipedia.org/wiki/Gr%C3%B6nwall%27s_inequality)

## Q4 | long | Number theory · roots of unity and periodic points | - | m=10
On the unit circle $S^1=\{z\in\mathbb C:|z|=1\}$ let $f(z)=z^2$, with $f^{(1)}=f$ and $f^{(k+1)}=f\circ f^{(k)}$. The period of $z$ is the least $n\ge1$ with $f^{(n)}(z)=z$. Find the number of points of $S^1$ whose period is $2025$. (Hint given: $2025=3^4\times5^2$.)

### Method 1: Shortcut, count solutions of $z^{2^n}=z$ and remove smaller periods
1. $f^{(n)}(z)=z^{2^n}$. On the circle $z\ne0$, so $f^{(n)}(z)=z$ means $z^{2^n-1}=1$. Write $F(n)$ for this set: the $(2^n-1)$-th roots of unity, $2^n-1$ points.
2. If $z$ has period $p$, then $f^{(n)}(z)=z$ exactly when $p\mid n$. (Divide: $n=qp+r$ with $0\le r<p$; applying $f^{(p)}$ $q$ times returns $z$, so $f^{(r)}(z)=z$, and minimality of $p$ forces $r=0$.)
3. So a point of $F(2025)$ has period less than $2025$ exactly when its period is a proper divisor of $2025$. Each proper divisor of $3^4 5^2$ divides $675=2025/3$ or $405=2025/5$. Hence the points to remove are $F(675)\cup F(405)$.
4. A point lies in $F(675)\cap F(405)$ exactly when its period divides both $675$ and $405$, that is divides $\gcd(675,405)=135$. So the overlap is $F(135)$.
5. Inclusion and exclusion:
$$\#=(2^{2025}-1)-(2^{675}-1)-(2^{405}-1)+(2^{135}-1)=2^{2025}-2^{675}-2^{405}+2^{135}.$$
**Answer: $2^{2025}-2^{675}-2^{405}+2^{135}$ points.**

### Method 2: Möbius inversion
1. Let $P(d)$ be the number of points of period exactly $d$. Every point of $F(n)$ has a period dividing $n$ (step 2 above), so $\sum_{d\mid n}P(d)=2^n-1$.
2. Möbius inversion gives $P(n)=\sum_{d\mid n}\mu\!\left(\tfrac nd\right)(2^d-1)$.
3. $\mu(n/d)$ is nonzero only for squarefree $n/d$; for $n=2025$ these are $n/d=1,3,5,15$ with $\mu=1,-1,-1,1$. The four $-1$ terms cancel ($1-1-1+1=0$), leaving $P(2025)=2^{2025}-2^{675}-2^{405}+2^{135}$, as before.
4. A sense check: $f$ moves a point of period $2025$ round a cycle of $2025$ different points, so the answer must be a multiple of $2025$. The computer confirms it is.

### Check it by computer
```python
from sympy import divisors, mobius
def brute(n):                      # z = exp(2*pi*i*k/M) with M = 2^n - 1; squaring doubles k mod M
    M, cnt = 2**n - 1, 0
    for k in range(M):
        x, p = (2*k) % M, 1
        while x != k:
            x, p = (2*x) % M, p + 1
        cnt += (p == n)
    return cnt
for n in [4, 6, 9, 10, 12, 15]:
    print(n, brute(n), sum(mobius(n//d) * 2**d for d in divisors(n)))   # equal pairs
N = 2**2025 - 2**675 - 2**405 + 2**135
print(N % 2025, len(str(N)))      # 0 (a multiple of 2025), 610 digits
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [Möbius inversion formula](https://en.wikipedia.org/wiki/M%C3%B6bius_inversion_formula)
