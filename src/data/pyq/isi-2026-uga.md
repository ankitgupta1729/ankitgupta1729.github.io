---
id: isi-2026-uga
exam: isi-cmi
year: 2026
subject: Mathematics (B.Stat and B.Math, test code UGA)
title: ISI Admission Test 2026, B.Stat/B.Math UGA (official sample paper)
paper: https://admission.isical.ac.in/PreviousQuestion/BStat-BMath-UGA-2026.pdf
source: official
status: unverified
key: ISI publishes no answer key for this sample paper, so every answer here is our own worked solution (Unofficial key). ISI's final answer key of 21 May 2026 covers the actual exam booklets, which are a different set of questions.
marking: The sample paper follows the 2026 UGA pattern: Group A has 20 questions with exactly one correct option, Group B has 10 questions with one or more correct options, and the test lasts 2 hours. ISI's 2026 answer key gives 4 marks per question; the sample paper itself does not state the marking rules.
notes: This is the paper ISI posted as its 2026 UGA sample question paper, not the booklet set in the exam on 10 May 2026 (ISI has not published that booklet; its answers in ISI's final key do not fit these questions). Group A questions are numbered A1 to A20 and Group B questions B1 to B10. Questions are restated in our own words; open the official paper for the exact wording.
---

## A1 | mcq | Calculus · definite integrals and symmetry | b | part=A
Evaluate $\displaystyle\int_{\pi/2}^{5\pi/2}\frac{e^{\tan^{-1}(\sin x)}}{e^{\tan^{-1}(\sin x)}+e^{\tan^{-1}(\cos x)}}\,dx$.
- $1$
- $\pi$
- $e$
- none of these

### Method 1: Shortcut, pair $x$ with $\pi/2-x$
1. Call the integrand $g(x)$. Swapping $x$ for $\pi/2-x$ swaps $\sin x$ and $\cos x$, so $g(x)+g(\pi/2-x)=1$.
2. $g$ has period $2\pi$, and the range $[\pi/2,5\pi/2]$ is one full period, so the integral equals the integral over any period, for example $[-3\pi/4,\,5\pi/4]$.
3. That window is mapped onto itself by $x\mapsto\pi/2-x$. So $I=\int g(x)\,dx=\int g(\pi/2-x)\,dx$, and adding, $2I=\int 1\,dx=2\pi$.
4. $I=\pi$. **Answer (b).**
5. Why not the others: $1$ and $e$ come from guessing a value of the exponential; the integrand is a number between 0 and 1 averaged over a length $2\pi$, and the symmetry makes its average exactly $\tfrac12$.

### Check it by computer
```python
import math
from scipy.integrate import quad
g = lambda x: math.exp(math.atan(math.sin(x))) / (math.exp(math.atan(math.sin(x))) + math.exp(math.atan(math.cos(x))))
print(round(quad(g, math.pi/2, 5*math.pi/2, limit=200)[0], 6), round(math.pi, 6))  # 3.141593 3.141593
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Integral, properties (Wikipedia)](https://en.wikipedia.org/wiki/Integral#Properties)

## A2 | mcq | Trigonometry · trigonometric equations | c | part=A
Find all solutions of $\cos 2\theta=\sin\theta+\cos\theta$ ($n$ is any integer).
- $\theta=0$
- $\theta=n\pi+\frac{\pi}{2}$
- $\theta=2n\pi$ or $\theta=2n\pi-\frac{\pi}{2}$ or $\theta=n\pi-\frac{\pi}{4}$
- $\theta=2n\pi$ or $\theta=n\pi+\frac{\pi}{4}$

### Method 1: Shortcut, factor $\cos 2\theta$
1. $\cos2\theta=(\cos\theta-\sin\theta)(\cos\theta+\sin\theta)$, so the equation is $(\cos\theta+\sin\theta)(\cos\theta-\sin\theta-1)=0$.
2. First factor: $\tan\theta=-1$, so $\theta=n\pi-\frac{\pi}{4}$.
3. Second factor: $\cos\theta-\sin\theta=1$, that is $\sqrt2\cos\left(\theta+\frac{\pi}{4}\right)=1$, so $\theta+\frac{\pi}{4}=2n\pi\pm\frac{\pi}{4}$, giving $\theta=2n\pi$ or $\theta=2n\pi-\frac{\pi}{2}$.
4. Together these are option (c). **Answer (c).**
5. (a) misses most solutions; (b) fails at $\theta=\pi/2$ ($\cos\pi=-1$ but $\sin+\cos=1$); (d) has the wrong sign on $\pi/4$.

### Check it by computer
```python
import math
f = lambda t: math.cos(2*t) - math.sin(t) - math.cos(t)
print([round(f(t), 12) for t in (0, -math.pi/2, 2*math.pi, -math.pi/4, 3*math.pi/4)])  # all 0
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [List of trigonometric identities (Wikipedia)](https://en.wikipedia.org/wiki/List_of_trigonometric_identities)

## A3 | mcq | Combinatorics · binomial coefficients | c | part=A
For $k\ge1$, find $\binom{n}{0}+\binom{n+1}{1}+\binom{n+2}{2}+\dots+\binom{n+k}{k}$.
- $\binom{n+k+1}{n+k}$
- $(n+k+1)\binom{n+k}{n+1}$
- $\binom{n+k+1}{n+1}$
- $\binom{n+k+1}{n}$

### Method 1: Shortcut, telescope with Pascal's rule
1. Replace $\binom{n}{0}$ by $\binom{n+1}{0}$ (both are 1).
2. Pascal: $\binom{n+1}{0}+\binom{n+1}{1}=\binom{n+2}{1}$, then $\binom{n+2}{1}+\binom{n+2}{2}=\binom{n+3}{2}$, and so on.
3. After the last term the sum is $\binom{n+k+1}{k}=\binom{n+k+1}{n+1}$. **Answer (c).**
4. Test with $n=1$, $k=2$: the sum is $1+2+3=6$. Option (c) gives $\binom{4}{2}=6$, while (a) gives $\binom43=4$, (b) gives $4\binom32=12$ and (d) gives $\binom41=4$.

### Check it by computer
```python
from math import comb
ok = all(sum(comb(n+i, i) for i in range(k+1)) == comb(n+k+1, n+1) for n in range(8) for k in range(1, 8))
print(ok)  # True
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Hockey-stick identity (Wikipedia)](https://en.wikipedia.org/wiki/Hockey-stick_identity)
