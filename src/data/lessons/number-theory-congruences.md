---
slug: number-theory-congruences
title: Number theory: divisibility, congruences, CRT, Fermat and primitive roots
subject: Mathematics
unit: Number theory
exams: tifr, isi-cmi, cmi, imsc
level: School olympiad to exam level
summary: Prove unique factorisation from Bezout's identity, solve linear congruences and systems with the Chinese remainder theorem, compute huge powers with Fermat, Euler and Wilson, and work with orders, primitive roots and quadratic residues, with full proofs and the problems ISI, CMI, TIFR and NBHM set on them.
refs:
  - MIT OpenCourseWare 18.781: Theory of Numbers | https://ocw.mit.edu/courses/18-781-theory-of-numbers-spring-2012/
  - NPTEL: A Basic Course in Number Theory | https://nptel.ac.in/courses/111101137
  - Wikipedia: Chinese remainder theorem | https://en.wikipedia.org/wiki/Chinese_remainder_theorem
  - Wikipedia: Primitive root modulo n | https://en.wikipedia.org/wiki/Primitive_root_modulo_n
---

## What day will it be in a googol days?

Today is a Monday. What day of the week will it be $10^{100}$ days from now?

You do not need to know $10^{100}$; you only need its remainder when divided by 7. Days of the week repeat every 7, so only the remainder matters. Now $10 = 7 + 3$ leaves remainder 3, and remainders multiply: $10^2$ leaves the same remainder as $3^2 = 9$, which is 2. Keep going: $3^1, 3^2, \dots, 3^6$ leave remainders $3, 2, 6, 4, 5, 1$. After six steps you are back at 1, so the pattern repeats every 6. Since $100 = 6 \times 16 + 4$, the remainder of $10^{100}$ is the same as that of $3^4$, which is 4. **Four days after Monday: Friday.**

Everything in that calculation (working only with remainders, multiplying them, noticing that powers cycle and finding the cycle length) is the subject of this lesson, made precise. Number theory questions at ISI, CMI, TIFR and NBHM are almost always about one of five tools: **Bezout's identity, congruences, the Chinese remainder theorem, Fermat–Euler, and orders.** We build each with proof.

## Divisibility, primes and the Euclidean algorithm

For integers $a, b$, we say $a \mid b$ ($a$ **divides** $b$) if $b = ak$ for some integer $k$. The **division algorithm**: for any $a$ and any $b > 0$ there are unique integers $q, r$ with $a = qb + r$ and $0 \le r < b$.

A **prime** is an integer $p > 1$ whose only positive divisors are 1 and $p$.

**There are infinitely many primes** (Euclid). Given primes $p_1, \dots, p_k$, the number $N = p_1 p_2 \cdots p_k + 1$ leaves remainder 1 on division by each $p_i$, so any prime factor of $N$ is a new prime. ∎

### The gcd and Euclid's algorithm

The **greatest common divisor** $\gcd(a, b)$ is the largest integer dividing both. The key observation: if $a = qb + r$, then the common divisors of $a$ and $b$ are exactly the common divisors of $b$ and $r$ (anything dividing two of $a, b, r$ divides the third). So $\gcd(a, b) = \gcd(b, r)$, and we can keep replacing the pair by a smaller one until the remainder is 0.

```figure Euclid's algorithm as geometry. Cut the biggest possible squares off a 252 × 198 rectangle, then off what is left, and so on. The side of the last square, 18, tiles every earlier square exactly, so it is the gcd.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A 252 by 198 rectangle cut into squares: one of side 198, three of side 54, one of side 36 and two of side 18, matching the steps of Euclid's algorithm">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="20.0" y="40.0" width="227.7" height="227.7" fill="#2a3bd1" fill-opacity="0.2" stroke="#2a3bd1" stroke-width="2"/>
<text x="133.8" y="158.8" text-anchor="middle" fill="#2a3bd1" font-size="14">198</text>
<rect x="247.7" y="40.0" width="62.1" height="62.1" fill="#e8553a" fill-opacity="0.2" stroke="#e8553a" stroke-width="2"/>
<text x="278.8" y="76.0" text-anchor="middle" fill="#e8553a" font-size="13">54</text>
<rect x="247.7" y="102.1" width="62.1" height="62.1" fill="#e8553a" fill-opacity="0.2" stroke="#e8553a" stroke-width="2"/>
<text x="278.8" y="138.1" text-anchor="middle" fill="#e8553a" font-size="13">54</text>
<rect x="247.7" y="164.2" width="62.1" height="62.1" fill="#e8553a" fill-opacity="0.2" stroke="#e8553a" stroke-width="2"/>
<text x="278.8" y="200.2" text-anchor="middle" fill="#e8553a" font-size="13">54</text>
<rect x="247.7" y="226.3" width="41.4" height="41.4" fill="#15803d" fill-opacity="0.2" stroke="#15803d" stroke-width="2"/>
<text x="268.4" y="252.0" text-anchor="middle" fill="#15803d" font-size="14">36</text>
<rect x="289.1" y="226.3" width="20.7" height="20.7" fill="#b7791f" fill-opacity="0.2" stroke="#b7791f" stroke-width="2"/>
<text x="299.4" y="241.6" text-anchor="middle" fill="#b7791f" font-size="13">18</text>
<rect x="289.1" y="247.0" width="20.7" height="20.7" fill="#b7791f" fill-opacity="0.2" stroke="#b7791f" stroke-width="2"/>
<text x="299.4" y="262.4" text-anchor="middle" fill="#b7791f" font-size="13">18</text>
<text x="345" y="80" fill="#2a3bd1">252 = 1 × 198 + 54</text>
<text x="345" y="114" fill="#e8553a">198 = 3 × 54 + 36</text>
<text x="345" y="148" fill="#15803d">54 = 1 × 36 + 18</text>
<text x="345" y="182" fill="#b7791f">36 = 2 × 18 + 0</text>
<text x="345" y="226" font-weight="bold">gcd(252, 198) = 18</text>
<text x="345" y="250" font-size="13" fill="#64748b">the last square tiles</text><text x="345" y="267" font-size="13" fill="#64748b">everything before it</text>
<text x="164.9" y="28" text-anchor="middle">a 252 × 198 rectangle</text>
</g>
</svg>
```

### Bezout's identity

Run Euclid's algorithm backwards: $18 = 54 - 36 = 54 - (198 - 3 \cdot 54) = 4 \cdot 54 - 198 = 4(252 - 198) - 198 = 4 \cdot 252 - 5 \cdot 198$. So $18 = 252 \cdot 4 + 198 \cdot (-5)$. This always works:

**Theorem (Bezout).** For integers $a, b$ not both 0, there are integers $x, y$ with $ax + by = \gcd(a, b)$. Moreover $\gcd(a, b)$ is the smallest positive integer of the form $ax + by$.

*Proof.* Let $S = \{ax + by > 0 : x, y \in \mathbb{Z}\}$; it is non-empty (it contains $a^2 + b^2$), so it has a least element $d = ax_0 + by_0$. Divide: $a = qd + r$ with $0 \le r < d$. Then $r = a - q(ax_0 + by_0)$ has the form $ax + by$, and $r < d$, so $r \notin S$, which forces $r = 0$. Hence $d \mid a$, and likewise $d \mid b$. Any common divisor of $a$ and $b$ divides $ax_0 + by_0 = d$, so it is at most $d$. Thus $d = \gcd(a, b)$. ∎

Two consequences carry most of elementary number theory.

**Euclid's lemma.** If a prime $p \mid ab$, then $p \mid a$ or $p \mid b$. *Proof.* If $p \nmid a$, then $\gcd(p, a) = 1$ (the only divisors of $p$ are 1 and $p$), so $1 = px + ay$. Multiply by $b$: $b = pbx + (ab)y$, and $p$ divides both terms. ∎ (More generally, if $n \mid ab$ and $\gcd(n, a) = 1$ then $n \mid b$, by the same proof.)

**Fundamental theorem of arithmetic.** Every integer $n > 1$ is a product of primes, uniquely up to order. *Proof.* Existence by strong induction: if $n$ is not prime, $n = ab$ with $1 < a, b < n$, and both factor. Uniqueness: if $p_1 \cdots p_r = q_1 \cdots q_s$, then $p_1$ divides the right side, so by Euclid's lemma (repeated) $p_1 \mid q_j$ for some $j$, so $p_1 = q_j$. Cancel and induct on $r$. ∎

**Linear Diophantine equations.** $ax + by = c$ has integer solutions if and only if $d = \gcd(a, b)$ divides $c$. If $(x_0, y_0)$ is one solution, all solutions are

$$x = x_0 + \frac{b}{d}\, t, \qquad y = y_0 - \frac{a}{d}\, t, \qquad t \in \mathbb{Z}.$$

*Proof.* The left side is always a multiple of $d$, so $d \mid c$ is necessary; if $c = dk$, scale Bezout's identity by $k$. For the general solution, subtracting gives $a(x - x_0) = -b(y - y_0)$; divide by $d$: $\frac{a}{d}(x - x_0) = -\frac{b}{d}(y - y_0)$. Since $\gcd(\frac ad, \frac bd) = 1$, $\frac bd$ divides $x - x_0$, say $x - x_0 = \frac bd t$, and then $y - y_0 = -\frac ad t$. ∎

## Congruences

Write $a \equiv b \pmod n$ if $n \mid a - b$: $a$ and $b$ leave the same remainder on division by $n$. Congruence mod $n$ behaves like equality for $+$, $-$ and $\times$: if $a \equiv a'$ and $b \equiv b'$, then $a + b \equiv a' + b'$ and $ab \equiv a'b'$ (because $ab - a'b' = a(b - b') + b'(a - a')$). In particular $a^k \equiv a'^k$, which is what made the googol-days calculation legal.

**Division is the exception.** $2 \cdot 3 \equiv 2 \cdot 0 \pmod 6$ but $3 \not\equiv 0$. You may cancel $c$ from $ca \equiv cb \pmod n$ only when $\gcd(c, n) = 1$ (then $n \mid c(a - b)$ forces $n \mid a - b$ by Euclid's lemma).

**Inverses.** $a$ has an inverse mod $n$ (some $x$ with $ax \equiv 1$) if and only if $\gcd(a, n) = 1$: this is exactly the solvability of $ax + ny = 1$. Mod a prime $p$, every $a \not\equiv 0$ has an inverse, so the remainders mod $p$ form a field, written $\mathbb{Z}_p$ or $\mathbb{F}_p$ (see [Rings, ideals and fields](/lessons/rings-ideals-fields)).

**Linear congruences.** $ax \equiv b \pmod n$ is solvable if and only if $d = \gcd(a, n)$ divides $b$, and then it has exactly $d$ solutions mod $n$. *Reason:* it is the Diophantine equation $ax - ny = b$; the solutions $x = x_0 + \frac nd t$ give distinct remainders mod $n$ for $t = 0, 1, \dots, d - 1$ and repeat after that.

**Quick tests.** Since $10 \equiv 1 \pmod 9$, a number is congruent mod 9 to its digit sum. Since $10 \equiv -1 \pmod{11}$, it is congruent mod 11 to its alternating digit sum (from the units digit). Since $1000 \equiv -1 \pmod{7 \cdot 11 \cdot 13}$, alternating sums of 3-digit blocks test 7, 11 and 13 at once.

## The Chinese remainder theorem

Which number leaves remainder 2 mod 3 and remainder 3 mod 5? List the numbers 0 to 14 by their pair of remainders:

```figure The Chinese remainder theorem, drawn. Every number from 0 to 14 has a pair (remainder mod 3, remainder mod 5), and all 15 pairs occur exactly once, because 3 and 5 are coprime. So remainders mod 3 and mod 5 together are the same information as the remainder mod 15.
<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A 3 by 5 grid with rows labelled by remainder mod 3 and columns by remainder mod 5; the numbers 0 to 14 each fill exactly one cell">
<rect width="560" height="260" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<text x="185.0" y="48" text-anchor="middle" fill="#2a3bd1" font-weight="bold">0</text>
<text x="255.0" y="48" text-anchor="middle" fill="#2a3bd1" font-weight="bold">1</text>
<text x="325.0" y="48" text-anchor="middle" fill="#2a3bd1" font-weight="bold">2</text>
<text x="395.0" y="48" text-anchor="middle" fill="#2a3bd1" font-weight="bold">3</text>
<text x="465.0" y="48" text-anchor="middle" fill="#2a3bd1" font-weight="bold">4</text>
<text x="136" y="91.0" text-anchor="end" fill="#e8553a" font-weight="bold">0</text>
<text x="136" y="143.0" text-anchor="end" fill="#e8553a" font-weight="bold">1</text>
<text x="136" y="195.0" text-anchor="end" fill="#e8553a" font-weight="bold">2</text>
<rect x="150" y="60" width="70" height="52" fill="#fff" fill-opacity="1" stroke="#64748b"/>
<text x="185.0" y="92.0" text-anchor="middle" font-size="17">0</text>
<rect x="220" y="112" width="70" height="52" fill="#fff" fill-opacity="1" stroke="#64748b"/>
<text x="255.0" y="144.0" text-anchor="middle" font-size="17">1</text>
<rect x="290" y="164" width="70" height="52" fill="#fff" fill-opacity="1" stroke="#64748b"/>
<text x="325.0" y="196.0" text-anchor="middle" font-size="17">2</text>
<rect x="360" y="60" width="70" height="52" fill="#fff" fill-opacity="1" stroke="#64748b"/>
<text x="395.0" y="92.0" text-anchor="middle" font-size="17">3</text>
<rect x="430" y="112" width="70" height="52" fill="#fff" fill-opacity="1" stroke="#64748b"/>
<text x="465.0" y="144.0" text-anchor="middle" font-size="17">4</text>
<rect x="150" y="164" width="70" height="52" fill="#fff" fill-opacity="1" stroke="#64748b"/>
<text x="185.0" y="196.0" text-anchor="middle" font-size="17">5</text>
<rect x="220" y="60" width="70" height="52" fill="#fff" fill-opacity="1" stroke="#64748b"/>
<text x="255.0" y="92.0" text-anchor="middle" font-size="17">6</text>
<rect x="290" y="112" width="70" height="52" fill="#fff" fill-opacity="1" stroke="#64748b"/>
<text x="325.0" y="144.0" text-anchor="middle" font-size="17">7</text>
<rect x="360" y="164" width="70" height="52" fill="#15803d" fill-opacity="0.2" stroke="#64748b"/>
<text x="395.0" y="196.0" text-anchor="middle" font-size="17">8</text>
<rect x="430" y="60" width="70" height="52" fill="#fff" fill-opacity="1" stroke="#64748b"/>
<text x="465.0" y="92.0" text-anchor="middle" font-size="17">9</text>
<rect x="150" y="112" width="70" height="52" fill="#fff" fill-opacity="1" stroke="#64748b"/>
<text x="185.0" y="144.0" text-anchor="middle" font-size="17">10</text>
<rect x="220" y="164" width="70" height="52" fill="#fff" fill-opacity="1" stroke="#64748b"/>
<text x="255.0" y="196.0" text-anchor="middle" font-size="17">11</text>
<rect x="290" y="60" width="70" height="52" fill="#fff" fill-opacity="1" stroke="#64748b"/>
<text x="325.0" y="92.0" text-anchor="middle" font-size="17">12</text>
<rect x="360" y="112" width="70" height="52" fill="#fff" fill-opacity="1" stroke="#64748b"/>
<text x="395.0" y="144.0" text-anchor="middle" font-size="17">13</text>
<rect x="430" y="164" width="70" height="52" fill="#fff" fill-opacity="1" stroke="#64748b"/>
<text x="465.0" y="196.0" text-anchor="middle" font-size="17">14</text>
<text x="325.0" y="26" text-anchor="middle" fill="#2a3bd1">remainder mod 5</text>
<text x="110" y="138.0" text-anchor="middle" fill="#e8553a" transform="rotate(-90 110 138.0)">remainder mod 3</text>
<text x="280" y="246" text-anchor="middle">each of 0 to 14 lands in its own cell: 8 is the only number with remainders (2, 3)</text>
</g>
</svg>
```

**Theorem (CRT).** If $m_1, \dots, m_k$ are pairwise coprime and $M = m_1 \cdots m_k$, then for any $r_1, \dots, r_k$ the system $x \equiv r_i \pmod{m_i}$ has a solution, unique mod $M$.

*Proof.* *Existence.* Let $M_i = M / m_i$. Then $\gcd(M_i, m_i) = 1$ (no prime of $m_i$ divides any other $m_j$), so there is $y_i$ with $M_i y_i \equiv 1 \pmod{m_i}$. Put $x = \sum_i r_i M_i y_i$. For each $j$, every term with $i \ne j$ contains the factor $m_j$ (inside $M_i$), so $x \equiv r_j M_j y_j \equiv r_j \pmod{m_j}$. *Uniqueness.* If $x, x'$ both work, $x - x'$ is divisible by each $m_i$; since they are pairwise coprime, by their product $M$ (apply Euclid's lemma prime by prime). ∎

The proof is an algorithm. For $x \equiv 2 \pmod 3$, $x \equiv 3 \pmod 5$, $x \equiv 2 \pmod 7$: $M = 105$, $M_i = 35, 21, 15$, inverses $35 \cdot 2 \equiv 1 \pmod 3$, $21 \cdot 1 \equiv 1 \pmod 5$, $15 \cdot 1 \equiv 1 \pmod 7$. So $x = 2 \cdot 35 \cdot 2 + 3 \cdot 21 \cdot 1 + 2 \cdot 15 \cdot 1 = 233 \equiv$ **$23 \pmod{105}$**. (This is the problem from the ancient Chinese text of Sunzi that gave the theorem its name.)

```python
from math import gcd

def ext_gcd(a, b):
    """Return (g, x, y) with g = gcd(a, b) = a*x + b*y."""
    if b == 0:
        return a, 1, 0
    g, x, y = ext_gcd(b, a % b)
    return g, y, x - (a // b) * y

def crt(residues, moduli):
    """Solve x = r_i (mod m_i) for pairwise coprime moduli."""
    M = 1
    for m in moduli:
        M *= m
    x = 0
    for r, m in zip(residues, moduli):
        Mi = M // m
        _, inv, _ = ext_gcd(Mi, m)          # inv * Mi = 1 (mod m)
        x += r * Mi * inv
    return x % M, M

print(ext_gcd(252, 198))
print(crt([2, 3, 2], [3, 5, 7]))
print(pow(7, 2026, 100), pow(17, -1, 23), 9 * pow(17, -1, 23) % 23)
print([g for g in range(1, 13) if len({pow(g, k, 13) for k in range(1, 13)}) == 12])
```

It prints `(18, 4, -5)`, `(23, 105)`, `49 19 10` and `[2, 6, 7, 11]`: the Bezout coefficients above, the CRT answer, and three answers from the worked examples below.

**Non-coprime moduli.** $x \equiv a \pmod m$, $x \equiv b \pmod n$ is solvable if and only if $\gcd(m, n) \mid a - b$, and then the solution is unique mod $\operatorname{lcm}(m, n)$. For example, $x \equiv 1 \pmod 4$ and $x \equiv 2 \pmod 6$ has **no** solution: the first makes $x$ odd, the second even.

**CRT splits counting problems.** A congruence $f(x) \equiv 0 \pmod{m_1 m_2}$ with coprime $m_1, m_2$ has (number of solutions mod $m_1$) × (number mod $m_2$) solutions. So $x^2 \equiv 1 \pmod{105}$ has $2 \times 2 \times 2 = 8$ solutions, since mod each odd prime $p$, $x^2 \equiv 1$ means $p \mid (x-1)(x+1)$, so $x \equiv \pm 1$.

## Fermat, Euler and Wilson

**Euler's function** $\varphi(n)$ counts the integers in $\{1, \dots, n\}$ coprime to $n$. For a prime power, $\varphi(p^k) = p^k - p^{k-1}$ (remove the multiples of $p$). The CRT bijection between remainders mod $mn$ and pairs (mod $m$, mod $n$) matches "coprime to $mn$" with "coprime to $m$ and to $n$", so $\varphi(mn) = \varphi(m)\varphi(n)$ when $\gcd(m, n) = 1$. Together:

$$\varphi(n) = n \prod_{p \mid n}\left(1 - \frac1p\right), \qquad \text{e.g. } \varphi(100) = 100 \cdot \tfrac12 \cdot \tfrac45 = 40.$$

**Euler's theorem.** If $\gcd(a, n) = 1$, then $a^{\varphi(n)} \equiv 1 \pmod n$.

*Proof.* Let $r_1, \dots, r_{\varphi(n)}$ be the remainders coprime to $n$. The numbers $ar_1, \dots, ar_{\varphi(n)}$ are also coprime to $n$, and pairwise incongruent (we may cancel $a$, as $\gcd(a, n) = 1$). So they are the same remainders in another order, and

$$\prod_i (a r_i) \equiv \prod_i r_i \pmod n \quad\Longrightarrow\quad a^{\varphi(n)} \prod r_i \equiv \prod r_i.$$

The product $\prod r_i$ is coprime to $n$, so cancel it. ∎

**Fermat's little theorem** is the case $n = p$: $a^{p-1} \equiv 1 \pmod p$ for $p \nmid a$, and so $a^p \equiv a$ for **every** $a$. The same theorem follows from Lagrange's theorem on group orders, as shown in [Groups and Lagrange's theorem](/lessons/groups-lagrange).

**Wilson's theorem.** $(p - 1)! \equiv -1 \pmod p$ for every prime $p$, and for no composite number.

*Proof.* For $p = 2, 3$ check directly. For $p \ge 5$, every $a \in \{1, \dots, p-1\}$ has an inverse mod $p$ in that set. An element is its own inverse only if $a^2 \equiv 1$, that is $p \mid (a - 1)(a + 1)$, so $a = 1$ or $a = p - 1$. The remaining numbers $2, \dots, p - 2$ split into pairs $\{a, a^{-1}\}$ with product 1. So $(p-1)! \equiv 1 \cdot (p - 1) \equiv -1$. Conversely, if $n$ is composite with a divisor $1 < a < n$, then $a \mid (n - 1)!$; if also $(n-1)! \equiv -1 \pmod n$, then $a \mid (n-1)! + 1$, so $a \mid 1$, impossible. ∎

## Orders, primitive roots and quadratic residues

If $\gcd(a, n) = 1$, the **order** of $a$ mod $n$, written $\operatorname{ord}_n(a)$, is the least $k \ge 1$ with $a^k \equiv 1 \pmod n$. It exists, by Euler's theorem.

**Lemma.** $a^m \equiv 1 \pmod n$ if and only if $\operatorname{ord}_n(a) \mid m$. In particular $\operatorname{ord}_n(a) \mid \varphi(n)$.

*Proof.* Let $k = \operatorname{ord}_n(a)$ and write $m = qk + r$ with $0 \le r < k$. Then $a^m = (a^k)^q a^r \equiv a^r$. So $a^m \equiv 1$ exactly when $a^r \equiv 1$, which (by minimality of $k$) happens exactly when $r = 0$. ∎

This lemma is why powers cycle and why the cycle length divides $\varphi(n)$. To find an order, test only the divisors of $\varphi(n)$. A related formula: $\operatorname{ord}(a^j) = \dfrac{\operatorname{ord}(a)}{\gcd(j, \operatorname{ord}(a))}$.

```figure Repeated multiplication mod 7. Starting from 1, multiplying by 3 runs through all six non-zero remainders before returning, so 3 has order 6 and is a primitive root. Multiplying by 2 returns after three steps, so 2 has order 3, a divisor of 6.
<svg viewBox="0 0 560 275" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two wheels of the residues 1 to 6 mod 7. Repeated multiplication by 3 visits all six; repeated multiplication by 2 cycles through 1, 2, 4 only">
<rect width="560" height="275" fill="#f7f8fe"/>
<defs><marker id="a3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#2a3bd1"/></marker><marker id="a2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#e8553a"/></marker></defs>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="158.5" y1="74.7" x2="209.8" y2="163.5" stroke="#2a3bd1" stroke-width="2" marker-end="url(#a3)"/>
<line x1="219.3" y1="163.0" x2="219.3" y2="119.0" stroke="#2a3bd1" stroke-width="2" marker-end="url(#a3)"/>
<line x1="202.3" y1="100.0" x2="99.7" y2="100.0" stroke="#2a3bd1" stroke-width="2" marker-end="url(#a3)"/>
<line x1="89.2" y1="114.7" x2="140.5" y2="203.5" stroke="#2a3bd1" stroke-width="2" marker-end="url(#a3)"/>
<line x1="135.3" y1="211.5" x2="97.2" y2="189.5" stroke="#2a3bd1" stroke-width="2" marker-end="url(#a3)"/>
<line x1="89.2" y1="165.3" x2="140.5" y2="76.5" stroke="#2a3bd1" stroke-width="2" marker-end="url(#a3)"/>
<circle cx="150.0" cy="60.0" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="150.0" y="65.0" text-anchor="middle">1</text>
<circle cx="219.3" cy="100.0" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="219.3" y="105.0" text-anchor="middle">2</text>
<circle cx="219.3" cy="180.0" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="219.3" y="185.0" text-anchor="middle">3</text>
<circle cx="150.0" cy="220.0" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="150.0" y="225.0" text-anchor="middle">4</text>
<circle cx="80.7" cy="180.0" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="80.7" y="185.0" text-anchor="middle">5</text>
<circle cx="80.7" cy="100.0" r="15" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="80.7" y="105.0" text-anchor="middle">6</text>
<text x="150" y="30" text-anchor="middle" font-weight="bold" fill="#2a3bd1">multiply by 3 (mod 7)</text>
<line x1="424.7" y1="68.5" x2="462.8" y2="90.5" stroke="#e8553a" stroke-width="2" marker-end="url(#a2)"/>
<line x1="470.8" y1="114.7" x2="419.5" y2="203.5" stroke="#e8553a" stroke-width="2" marker-end="url(#a2)"/>
<line x1="410.0" y1="203.0" x2="410.0" y2="79.0" stroke="#e8553a" stroke-width="2" marker-end="url(#a2)"/>
<circle cx="410.0" cy="60.0" r="15" fill="#fff" stroke="#e8553a" stroke-width="2"/>
<text x="410.0" y="65.0" text-anchor="middle">1</text>
<circle cx="479.3" cy="100.0" r="15" fill="#fff" stroke="#e8553a" stroke-width="2"/>
<text x="479.3" y="105.0" text-anchor="middle">2</text>
<circle cx="479.3" cy="180.0" r="15" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
<text x="479.3" y="185.0" text-anchor="middle">3</text>
<circle cx="410.0" cy="220.0" r="15" fill="#fff" stroke="#e8553a" stroke-width="2"/>
<text x="410.0" y="225.0" text-anchor="middle">4</text>
<circle cx="340.7" cy="180.0" r="15" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
<text x="340.7" y="185.0" text-anchor="middle">5</text>
<circle cx="340.7" cy="100.0" r="15" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
<text x="340.7" y="105.0" text-anchor="middle">6</text>
<text x="410" y="30" text-anchor="middle" font-weight="bold" fill="#e8553a">multiply by 2 (mod 7)</text>
<text x="150" y="258" text-anchor="middle" font-size="13">visits all 6: order 6, a primitive root</text>
<text x="410" y="258" text-anchor="middle" font-size="13">cycle 1 → 2 → 4 → 1: order 3</text>
</g>
</svg>
```

A **primitive root** mod $n$ is an $a$ of order exactly $\varphi(n)$: its powers run through every remainder coprime to $n$.

**Theorem.** Every prime $p$ has a primitive root; in fact it has exactly $\varphi(p - 1)$ of them.

*Proof.* Two facts first.

1. *A polynomial of degree $d \ge 0$ with coefficients mod $p$, not all zero, has at most $d$ roots mod $p$.* Induct on $d$. If $f(r) \equiv 0$, divide: $f(x) = (x - r)g(x) + f(r) \equiv (x - r) g(x)$ with $\deg g = d - 1$. A root $s \ne r$ of $f$ makes $(s - r) g(s) \equiv 0$, and $s - r$ is invertible, so $g(s) \equiv 0$. By induction $g$ has at most $d - 1$ roots.
2. *$\sum_{d \mid m} \varphi(d) = m$.* Sort the numbers $k = 1, \dots, m$ by $g = \gcd(k, m)$. Writing $k = g k'$, the condition $\gcd(k, m) = g$ means $\gcd(k', m/g) = 1$ with $1 \le k' \le m/g$: there are $\varphi(m/g)$ such $k$. As $g$ runs over the divisors of $m$, so does $m/g$.

Now for each $d \mid p - 1$ let $\psi(d)$ be the number of remainders of order exactly $d$. If $\psi(d) > 0$, take $a$ of order $d$. Its powers $1, a, \dots, a^{d-1}$ are $d$ distinct roots of $x^d - 1$, so by fact 1 they are *all* the roots. Every element of order $d$ is a root, hence a power $a^j$, and $a^j$ has order $d$ exactly when $\gcd(j, d) = 1$. So $\psi(d) = \varphi(d)$ whenever $\psi(d) \ne 0$; in all cases $\psi(d) \le \varphi(d)$. Every remainder has some order dividing $p - 1$, so

$$p - 1 = \sum_{d \mid p-1} \psi(d) \le \sum_{d \mid p - 1} \varphi(d) = p - 1,$$

by fact 2. Equality forces $\psi(d) = \varphi(d)$ for every $d$; in particular $\psi(p - 1) = \varphi(p - 1) \ge 1$. ∎

More generally (stated without proof), primitive roots mod $n$ exist **exactly** for $n = 1, 2, 4, p^k$ and $2p^k$ with $p$ an odd prime. Mod 8 there are none: $1, 3, 5, 7$ all square to 1.

### Quadratic residues

An $a$ with $p \nmid a$ is a **quadratic residue** mod $p$ if $x^2 \equiv a$ has a solution. For odd $p$, exactly half of the non-zero remainders are residues.

**Euler's criterion.** For an odd prime $p$ and $p \nmid a$: $a^{(p-1)/2} \equiv 1$ if $a$ is a quadratic residue, and $\equiv -1$ if not.

*Proof.* Let $g$ be a primitive root and $a = g^k$. If $k$ is even, $a = (g^{k/2})^2$ is a residue; if $k$ is odd and $a = (g^j)^2 = g^{2j}$, then $k \equiv 2j \pmod{p - 1}$, impossible as $p - 1$ is even. So residues are the even powers: $\frac{p-1}{2}$ of them. Next, $h = g^{(p-1)/2}$ satisfies $h^2 = 1$ and $h \ne 1$ (the order of $g$ is $p - 1$), so $h \equiv -1$ by fact 1 (the roots of $x^2 - 1$ are $\pm 1$). Then $a^{(p-1)/2} = h^k = (-1)^k$. ∎

**Corollary.** $-1$ is a square mod an odd prime $p$ if and only if $p \equiv 1 \pmod 4$, since $(-1)^{(p-1)/2} = 1$ exactly then.

## Worked examples, from routine to olympiad

**Example 1 (last two digits).** Find the last two digits of $7^{2026}$.

$7^2 = 49$, $7^4 = 2401 \equiv 1 \pmod{100}$. So $\operatorname{ord}_{100}(7) = 4$ (much smaller than $\varphi(100) = 40$; always look for a small cycle first). $2026 = 4 \cdot 506 + 2$, so $7^{2026} \equiv 7^2 = $ **$49$**.

**Example 2 (a linear congruence).** Solve $17x \equiv 9 \pmod{23}$.

$\gcd(17, 23) = 1$, so there is exactly one solution. Euclid: $23 = 17 + 6$, $17 = 2 \cdot 6 + 5$, $6 = 5 + 1$. Back-substituting, $1 = 6 - 5 = 6 - (17 - 2 \cdot 6) = 3 \cdot 6 - 17 = 3(23 - 17) - 17 = 3 \cdot 23 - 4 \cdot 17$. So $17^{-1} \equiv -4 \equiv 19$, and $x \equiv 9 \cdot 19 = 171 \equiv$ **$10 \pmod{23}$**. Check: $17 \cdot 10 = 170 = 7 \cdot 23 + 9$.

**Example 3 (Fermat and Wilson together).** Compute $2^{100} \bmod 101$, $100! \bmod 101$ and $99! \bmod 101$.

101 is prime. Fermat: **$2^{100} \equiv 1$**. Wilson: **$100! \equiv -1 \equiv 100$**. Then $100! = 100 \cdot 99! \equiv -99!$, so $-99! \equiv -1$ and **$99! \equiv 1$**.

**Example 4 (a divisibility proof).** Prove that $30 \mid n^5 - n$ for every integer $n$.

$30 = 2 \cdot 3 \cdot 5$, pairwise coprime, so it suffices to show each prime divides $n^5 - n$. Mod 5: $n^5 \equiv n$ by Fermat. Mod 3: $n^3 \equiv n$, so $n^5 = n^3 \cdot n^2 \equiv n \cdot n^2 = n^3 \equiv n$. Mod 2: $n^2 \equiv n$, so $n^5 \equiv n$. Hence $30 \mid n^5 - n$. ∎

**Example 5 (primitive roots).** How many primitive roots does 13 have? Find them.

$\varphi(12) = 4$ of them. Orders divide 12, so $a$ is a primitive root exactly when $a^4 \not\equiv 1$ and $a^6 \not\equiv 1$. For $a = 2$: $2^4 = 16 \equiv 3$, $2^6 = 64 \equiv 12 \equiv -1$: so 2 is a primitive root. The others are $2^j$ with $\gcd(j, 12) = 1$, $j \in \{1, 5, 7, 11\}$: $2, 32 \equiv 6, 128 \equiv 11, 2^{11} = 2048 \equiv 7$. **Primitive roots: 2, 6, 7, 11.**

**Example 6 (ISI style).** Prove that there are infinitely many primes of the form $4k + 3$.

Suppose $p_1, \dots, p_k$ were all of them, and let $N = 4p_1 p_2 \cdots p_k - 1$. Then $N \equiv 3 \pmod 4$ and $N$ is odd. Its prime factors are odd, so each is $\equiv 1$ or $3 \pmod 4$. If all were $\equiv 1$, their product $N$ would be $\equiv 1$. So some prime $q \equiv 3 \pmod 4$ divides $N$. But each $p_i$ divides $N + 1$, so $p_i \nmid N$; thus $q$ is a new prime of the form $4k + 3$, a contradiction. ∎ (The same trick fails for $4k + 1$, because a product of $4k+3$ primes can be $\equiv 1$. For those, use the corollary above: any prime factor $q$ of $(2 p_1 \cdots p_k)^2 + 1$ has $-1$ as a square mod $q$, so $q \equiv 1 \pmod 4$.)

**Example 7 (TIFR style).** How many solutions does $x^2 \equiv 1 \pmod{n}$ have for $n = 105$, $n = 8$ and $n = 120$?

$105 = 3 \cdot 5 \cdot 7$: two solutions mod each odd prime, so **8** by the CRT. Mod 8: $1, 3, 5, 7$ all work, **4** solutions (more than 2: mod a power of 2 the "only $\pm 1$" argument fails, since $x - 1$ and $x + 1$ can share the factor 2). $120 = 8 \cdot 3 \cdot 5$: $4 \cdot 2 \cdot 2 = $ **16**.

## Shortcuts and traps

- **Find the actual order before reaching for $\varphi(n)$.** $7^4 \equiv 1 \pmod{100}$ saves work over $\varphi(100) = 40$. Orders divide $\varphi(n)$, so test only its divisors.
- **Split a composite modulus with the CRT**, compute mod each prime power, and recombine. Last two digits means mod 4 and mod 25.
- **Cancel only by numbers coprime to the modulus.** $ax \equiv b \pmod n$ has $\gcd(a, n)$ solutions or none.
- **Fermat needs a prime and $p \nmid a$;** the version $a^p \equiv a$ needs only the prime. Euler needs $\gcd(a, n) = 1$: $2^{\varphi(10)} = 16 \not\equiv 1 \pmod{10}$.
- **Exponents reduce mod the order (or mod $\varphi(n)$), not mod $n$.** $3^{1000} \bmod 7$: reduce 1000 mod 6, giving $3^4 \equiv 4$.
- **Towers:** for $a^{b^c} \bmod n$, first find $b^c$ modulo the order of $a$ (often by a second use of Euler).
- **The converse of Fermat is false:** $561 = 3 \cdot 11 \cdot 17$ satisfies $a^{560} \equiv 1$ for every $a$ coprime to it (a Carmichael number). Wilson's theorem, by contrast, is an exact primality test, just a useless one for computation.
- **"Product of numbers $\equiv 1 \pmod 4$ is $\equiv 1$"** is the engine behind most "infinitely many primes of the form $4k+3$" style proofs; adapt it to $6k + 5$ and so on.
- **Mod 8 and other powers of 2 behave differently:** no primitive roots mod 8, and four square roots of 1.

## Test yourself

<details><summary>1. Find gcd(1071, 462) and integers x, y with 1071x + 462y equal to it.</summary>

$1071 = 2 \cdot 462 + 147$, $462 = 3 \cdot 147 + 21$, $147 = 7 \cdot 21$. So $\gcd = $ **21**. Back-substituting: $21 = 462 - 3 \cdot 147 = 462 - 3(1071 - 2 \cdot 462) = 7 \cdot 462 - 3 \cdot 1071$, so **$x = -3$, $y = 7$**.
</details>

<details><summary>2. Find the remainder when 3 to the power 1000 is divided by 7.</summary>

The order of 3 mod 7 is 6 (3 is a primitive root). $1000 = 6 \cdot 166 + 4$, so $3^{1000} \equiv 3^4 = 81 \equiv$ **4**.
</details>

<details><summary>3. Does the system x ≡ 3 (mod 8), x ≡ 7 (mod 12) have a solution? If so, find all of them.</summary>

$\gcd(8, 12) = 4$ divides $7 - 3 = 4$, so **yes**, unique mod $\operatorname{lcm} = 24$. Numbers $\equiv 7 \pmod{12}$ are $7, 19$ (mod 24); $7 \equiv 7 \pmod 8$, $19 \equiv 3 \pmod 8$. So **$x \equiv 19 \pmod{24}$**.
</details>

<details><summary>4. Find the last two digits of 3 to the power 27.</summary>

$3^{20} \equiv 1 \pmod{100}$ (the order of 3 mod 100 is 20). So $3^{27} \equiv 3^7 = 2187 \equiv$ **87**.
</details>

<details><summary>5. Prove that n to the 7th power minus n is divisible by 42 for every integer n.</summary>

$42 = 2 \cdot 3 \cdot 7$. Mod 7, Fermat gives $n^7 \equiv n$. Mod 3, $n^3 \equiv n$, so $n^7 = (n^3)^2 n \equiv n^3 \equiv n$. Mod 2, $n^2 \equiv n$, so all powers of $n$ are $\equiv n$. The three primes are coprime, so their product divides $n^7 - n$.
</details>

<details><summary>6. Does 8 have a primitive root? Does 18?</summary>

**8: no.** $\varphi(8) = 4$, but $1, 3, 5, 7$ each square to 1 mod 8, so every order is at most 2. **18: yes** ($18 = 2 \cdot 3^2$). $\varphi(18) = 6$, and 5 works: its powers mod 18 are $5, 7, 17, 13, 11, 1$.
</details>

<details><summary>7. For which odd primes p does x squared + 1 ≡ 0 (mod p) have a solution? Use this for p = 13 and p = 19.</summary>

Exactly when $-1$ is a quadratic residue, that is **$p \equiv 1 \pmod 4$** (Euler's criterion). $13 \equiv 1$: solvable, indeed $5^2 = 25 \equiv -1 \pmod{13}$. $19 \equiv 3$: **no solution**.
</details>
