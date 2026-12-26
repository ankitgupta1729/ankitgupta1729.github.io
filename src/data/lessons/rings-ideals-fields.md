---
slug: rings-ideals-fields
title: Rings, ideals and fields
subject: Abstract algebra
unit: Algebra
exams: tifr, isi-cmi, cmi, imsc
level: Intermediate to exam level
summary: Tell integral domains, PIDs, UFDs and fields apart, decide whether an ideal is prime or maximal by looking at its quotient ring, and build and compute in finite fields, with the proofs and examples TIFR, NBHM and CMI keep returning to.
refs:
  - MIT OpenCourseWare 18.702: Algebra II (Michael Artin) | https://ocw.mit.edu/courses/18-702-algebra-ii-spring-2011/
  - Judson, Abstract Algebra: Theory and Applications (free textbook), chapter 16: Rings | https://judsonbooks.org/aata-files/aata-html/rings.html
  - Judson, Abstract Algebra: Theory and Applications, chapter 22: Finite fields | https://judsonbooks.org/aata-files/aata-html/finite.html
  - Wikipedia: Principal ideal domain | https://en.wikipedia.org/wiki/Principal_ideal_domain
---

## Two clocks that behave differently

On a 12-hour clock, multiply instead of add. $3 \times 4 = 12 = 0$. Two non-zero numbers have product zero, so you cannot "divide by 3": the equation $3x = 1$ has no solution, and $3x = 3$ has three ($x = 1, 5, 9$). On a 7-hour clock nothing like this happens. Every non-zero number has an inverse ($3 \cdot 5 = 15 = 1$), and you can solve linear equations just as with fractions.

Why is 7 friendly and 12 not? Because $12 = 3 \cdot 4$ breaks up and 7 doesn't. This lesson turns that observation into a theory. The key objects are **ideals** (what you "set to zero" when you build a clock) and the test that tells you, from the ideal alone, whether the resulting arithmetic has zero divisors or is a full field. Group ideas from [Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms) carry over almost word for word.

## Rings, units and zero divisors

A **ring** $R$ has addition and multiplication: $(R, +)$ is an abelian group, multiplication is associative, and it distributes over addition. In this lesson rings are **commutative with $1 \ne 0$** unless we say otherwise ($M_2(\mathbb{R})$, the $2 \times 2$ real matrices, is the standard non-commutative example).

- A **unit** is an element with a multiplicative inverse. The units form a group $R^\times$.
- A **zero divisor** is $a \ne 0$ with $ab = 0$ for some $b \ne 0$.
- An **integral domain** has no zero divisors. Then cancellation works: $ab = ac$, $a \ne 0$ gives $a(b - c) = 0$, so $b = c$.
- A **field** is a ring in which every non-zero element is a unit. A field is a domain: if $a \ne 0$ and $ab = 0$, then $b = a^{-1}ab = 0$.

In $\mathbb{Z}_n$, $a$ is a unit exactly when $\gcd(a, n) = 1$ (Bezout gives $ax + ny = 1$), and every other non-zero $a$ is a zero divisor: with $d = \gcd(a, n) > 1$, $a \cdot \frac nd = n \cdot \frac ad \equiv 0$. So **$\mathbb{Z}_n$ is a field exactly when $n$ is prime.**

**A finite integral domain is a field.** Fix $a \ne 0$. The map $r \mapsto ar$ is one-to-one by cancellation, so on a finite set it is onto, and some $r$ has $ar = 1$. ∎

**The characteristic** is the least $n \ge 1$ with $n \cdot 1 = 0$ (or 0 if there is none). **In a domain it is 0 or a prime.** If it were $n = ab$ with $1 < a, b < n$, then $(a \cdot 1)(b \cdot 1) = n \cdot 1 = 0$, so one factor is 0, contradicting the minimality of $n$. ∎

Examples to keep in mind: $\mathbb{Z}$, $\mathbb{Z}[i] = \{a + bi : a, b \in \mathbb{Z}\}$ (Gaussian integers), $\mathbb{Z}[\sqrt{-5}]$, polynomial rings $F[x]$ and $\mathbb{Z}[x]$, $\mathbb{Z}_n$, and continuous functions $C[0, 1]$ (not a domain: two bumps with disjoint supports multiply to 0).

## Ideals and quotient rings

An **ideal** $I$ of $R$ is an additive subgroup that absorbs multiplication: $r \in R$, $a \in I$ gives $ra \in I$. It plays the role of a normal subgroup. The **principal ideal** $(a) = \{ra : r \in R\}$ consists of the multiples of $a$; $(a_1, \dots, a_k)$ is the set of all combinations $r_1a_1 + \dots + r_ka_k$.

Since $I$ is a subgroup of the abelian group $(R, +)$, cosets $a + I$ can be added. They can also be multiplied, $(a + I)(b + I) = ab + I$, and this is well defined exactly because of absorption: if $a' = a + i$, $b' = b + j$ with $i, j \in I$, then $a'b' = ab + (aj + ib + ij)$ and the bracket lies in $I$. The result is the **quotient ring** $R/I$.

A **ring homomorphism** $\varphi$ preserves $+$, $\times$ and sends $1$ to $1$. Its kernel is an ideal ($\varphi(ra) = \varphi(r) \cdot 0 = 0$), and the first isomorphism theorem holds with the same proof as for groups:

> If $\varphi : R \to S$ is a ring homomorphism, then $R/\ker\varphi \cong \varphi(R)$.

That theorem identifies quotients quickly:

- $\mathbb{Z}[x]/(x) \cong \mathbb{Z}$, by $f \mapsto f(0)$.
- $\mathbb{R}[x]/(x^2 + 1) \cong \mathbb{C}$, by $f \mapsto f(i)$. The kernel is $(x^2+1)$: a real polynomial with root $i$ also has root $-i$, so it is divisible by $(x - i)(x + i) = x^2 + 1$.
- $\mathbb{Z}[x]/(2, x) \cong \mathbb{Z}_2$, by $f \mapsto f(0) \bmod 2$. The kernel is the polynomials with even constant term, $f = 2k + xg$, which is exactly $(2, x)$.
- $\mathbb{Q}[x]/(x^2 - 1) \cong \mathbb{Q} \times \mathbb{Q}$, by $f \mapsto (f(1), f(-1))$. The kernel is the polynomials vanishing at $\pm1$, that is $(x^2 - 1)$; it is onto because $(a, b)$ is the image of $\frac{a-b}{2}x + \frac{a+b}{2}$.

**In a field, the only ideals are $(0)$ and the whole field**: an ideal containing a unit $u$ contains $u^{-1}u = 1$, and then every $r = r \cdot 1$.

## Prime and maximal ideals

> An ideal $P \ne R$ is **prime** if $ab \in P$ forces $a \in P$ or $b \in P$. An ideal $M \ne R$ is **maximal** if no ideal lies strictly between $M$ and $R$.

The two tests that make these definitions usable:

**Theorem.** (1) $R/P$ is an integral domain $\iff$ $P$ is prime. (2) $R/M$ is a field $\iff$ $M$ is maximal.

*Proof.* (1) In $R/P$ the zero is $P$, and $(a + P)(b + P) = ab + P$. "No zero divisors" says $ab + P = P$ only if $a + P = P$ or $b + P = P$, that is $ab \in P \Rightarrow a \in P$ or $b \in P$. (Also $P \ne R$ exactly when $R/P$ has $1 \ne 0$.)

(2) Suppose $R/M$ is a field and $M \subsetneq J$ for an ideal $J$. Pick $a \in J \setminus M$. Then $a + M \ne 0$ has an inverse $b + M$, so $ab - 1 \in M \subseteq J$. As $ab \in J$, we get $1 \in J$ and $J = R$. So $M$ is maximal. Conversely, let $M$ be maximal and $a \notin M$. The ideal $M + (a)$ is strictly bigger than $M$, so it is $R$ and contains 1: $1 = m + ar$ with $m \in M$. Then $(a + M)(r + M) = 1 + M$, so $a + M$ is a unit. ∎

Since fields are domains, **every maximal ideal is prime**. The converse fails: in $\mathbb{Z}[x]$, $(x)$ is prime ($\mathbb{Z}[x]/(x) \cong \mathbb{Z}$ is a domain) but not maximal ($\mathbb{Z}$ is not a field; indeed $(x) \subsetneq (2, x) \subsetneq \mathbb{Z}[x]$). And $(2, x)$ is maximal since its quotient is $\mathbb{Z}_2$.

In $\mathbb{Z}$, every ideal is $(n)$; it is prime when $n = 0$ or $n$ is a prime $p$, and maximal when $n = p$.

## Euclidean domains, PIDs and UFDs

A domain is a **principal ideal domain (PID)** if every ideal is $(a)$ for some $a$. It is a **unique factorisation domain (UFD)** if every non-zero non-unit is a product of irreducibles, uniquely up to order and unit factors. It is **Euclidean** if there is a size function $N$ to the non-negative integers allowing division with remainder: for $b \ne 0$, $a = qb + r$ with $r = 0$ or $N(r) < N(b)$.

```figure Each class of rings sits inside the previous one. In each band, the example on the right belongs to that class but not to the next one in (ℤ[(1+√−19)/2] is the standard PID that is not Euclidean; we state it without proof).
<svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nested boxes: commutative rings contain integral domains, which contain unique factorisation domains, which contain principal ideal domains, which contain Euclidean domains, which contain fields. Each band shows an example that belongs there but not to the next box in.">
<rect width="560" height="330" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="10" y="10" width="540" height="310" rx="12" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
<rect x="40" y="58" width="480" height="254" rx="12" fill="#eef1ff" stroke="#2a3bd1" stroke-width="2"/>
<rect x="70" y="106" width="420" height="198" rx="12" fill="#e2e7ff" stroke="#2a3bd1" stroke-width="2"/>
<rect x="100" y="154" width="360" height="142" rx="12" fill="#d3dafc" stroke="#2a3bd1" stroke-width="2"/>
<rect x="130" y="202" width="300" height="86" rx="12" fill="#c2cbfa" stroke="#2a3bd1" stroke-width="2"/>
<rect x="160" y="246" width="240" height="34" rx="10" fill="#15803d"/>
<text x="24" y="34" font-weight="bold">Commutative rings</text><text x="536" y="34" text-anchor="end">ℤ₁₂, ℚ[x]/(x²): zero divisors</text>
<text x="54" y="82" font-weight="bold">Integral domains</text><text x="506" y="82" text-anchor="end">ℤ[√−5]: 6 = 2·3 = (1+√−5)(1−√−5)</text>
<text x="84" y="130" font-weight="bold">UFDs</text><text x="476" y="130" text-anchor="end">ℤ[x], ℚ[x, y]: (2, x) not principal</text>
<text x="114" y="178" font-weight="bold">PIDs</text><text x="446" y="178" text-anchor="end">ℤ[(1+√−19)/2]</text>
<text x="144" y="226" font-weight="bold">Euclidean</text><text x="416" y="226" text-anchor="end">ℤ, ℤ[i], F[x]</text>
<text x="280" y="268" text-anchor="middle" fill="#ffffff" font-weight="bold">Fields: ℚ, ℝ, ℂ, ℤₚ, F_q</text>
</g>
</svg>
```

Here $u$ is a **unit**; $a, b$ are **associates** if $a = ub$; a non-zero non-unit $p$ is **irreducible** if $p = ab$ forces $a$ or $b$ to be a unit, and **prime** if $p \mid ab$ forces $p \mid a$ or $p \mid b$.

**Euclidean ⟹ PID.** Let $I \ne (0)$ be an ideal and $b \in I$ a non-zero element with $N(b)$ smallest. For $a \in I$ write $a = qb + r$. Then $r = a - qb \in I$, and $N(r) < N(b)$ is impossible, so $r = 0$ and $a \in (b)$. Hence $I = (b)$. ∎

So $\mathbb{Z}$ (with $N = |\cdot|$) and $F[x]$ for a field $F$ (with $N = \deg$) are PIDs. So is $\mathbb{Z}[i]$:

**$\mathbb{Z}[i]$ is Euclidean with $N(a + bi) = a^2 + b^2$.** Given $\alpha, \beta \ne 0$, write $\alpha/\beta = u + vi$ with $u, v$ rational, and let $q = m + ni$ with $m, n$ the nearest integers, so $|u - m|, |v - n| \le \frac12$. Put $r = \alpha - q\beta = \beta(\alpha/\beta - q)$. Since $N$ is multiplicative, $N(r) = N(\beta)\,\big((u-m)^2 + (v-n)^2\big) \le N(\beta) \cdot \frac12 < N(\beta)$. ∎

**Prime ⟹ irreducible** in any domain. If $p$ is prime and $p = ab$, then $p \mid a$ or $p \mid b$; say $a = pc$. Then $p = pcb$, so $cb = 1$ and $b$ is a unit. ∎

**In a PID, irreducible ⟹ prime, and non-zero prime ideals are maximal.** Let $p$ be irreducible and $(p) \subseteq (a)$. Then $p = ab$, so $a$ is a unit ($(a) = R$) or $b$ is a unit ($(a) = (p)$). So $(p)$ is maximal, hence a prime ideal, which says exactly that $p$ is a prime element. If $(p) \ne 0$ is a prime ideal then $p$ is prime, hence irreducible, hence $(p)$ is maximal by the same argument. ∎

Every PID is a UFD. We quote this without proof (Judson, chapter 18, has it); the main step is the "irreducible ⟹ prime" fact just proved.

**Two counterexamples that exams love.**

- **$\mathbb{Z}[\sqrt{-5}]$ is not a UFD.** Use $N(a + b\sqrt{-5}) = a^2 + 5b^2$, which is multiplicative. In $6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})$ the four factors have norms 4, 9, 6, 6. A proper factor of any of them would need norm 2 or 3, but $a^2 + 5b^2 = 2$ or $3$ has no integer solutions. So all four are irreducible, and $2$ is not an associate of $1 \pm \sqrt{-5}$ (different norms; the only units are $\pm1$, of norm 1). Two genuinely different factorisations.
- **$\mathbb{Z}[x]$ is a UFD but not a PID.** Suppose $(2, x) = (f)$. Then $f \mid 2$, so $f = \pm1$ or $\pm2$, and $f \mid x$ rules out $\pm2$. So $f = \pm 1$ and $1 \in (2, x)$. But every element $2g + xh$ has an even constant term. Contradiction.

## Fields from polynomials, and finite fields

Since $F[x]$ is a PID, the results above give:

> $F[x]/(f)$ is a field $\iff$ $f$ is irreducible over $F$. (If $f = gh$ with smaller degrees, then $(f) \subsetneq (g) \subsetneq F[x]$, and $g + (f)$ is a zero divisor.)

For degree 2 or 3, irreducible means **no root in $F$**. Over $\mathbb{Z}_2$, $x^3 + x + 1$ takes the value 1 at both 0 and 1, so $\mathbb{F}_8 = \mathbb{Z}_2[x]/(x^3 + x + 1)$ is a field with $2^3 = 8$ elements: the remainders $a + bx + cx^2$. Similarly $\mathbb{F}_9 = \mathbb{Z}_3[x]/(x^2 + 1)$ ($x^2 + 1$ has no root mod 3) and $\mathbb{F}_4 = \mathbb{Z}_2[x]/(x^2 + x + 1)$.

```figure The non-zero elements of 𝔽₈ are exactly the powers of x. Reduce with x³ = x + 1: for example x⁴ = x·x³ = x² + x. Seven steps bring you back to 1, so the multiplicative group is cyclic of order 7.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The seven non-zero elements of the field with eight elements, arranged in a circle as the powers x to the 0 up to x to the 6, each written as a polynomial of degree at most 2. Multiplying by x moves one step round the circle.">
<rect width="560" height="300" fill="#f7f8fe"/>
<defs><marker id="fa" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4.5 L0,9 z" fill="#64748b"/></marker></defs>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="294.4" y1="61.9" x2="338.1" y2="83.0" stroke="#64748b" stroke-width="1.8" marker-end="url(#fa)"/>
<line x1="357.8" y1="106.4" x2="368.6" y2="153.6" stroke="#64748b" stroke-width="1.8" marker-end="url(#fa)"/>
<line x1="362.6" y1="183.6" x2="332.4" y2="221.5" stroke="#64748b" stroke-width="1.8" marker-end="url(#fa)"/>
<line x1="305.2" y1="235.6" x2="256.8" y2="235.6" stroke="#64748b" stroke-width="1.8" marker-end="url(#fa)"/>
<line x1="228.8" y1="223.1" x2="198.6" y2="185.2" stroke="#64748b" stroke-width="1.8" marker-end="url(#fa)"/>
<line x1="190.9" y1="155.5" x2="201.7" y2="108.3" stroke="#64748b" stroke-width="1.8" marker-end="url(#fa)"/>
<line x1="220.1" y1="83.8" x2="263.8" y2="62.8" stroke="#64748b" stroke-width="1.8" marker-end="url(#fa)"/>
<circle cx="280.0" cy="55.0" r="15" fill="#2a3bd1"/><text x="280.0" y="60.0" text-anchor="middle" fill="#ffffff" font-size="13">x⁰</text>
<text x="280.0" y="30.0" text-anchor="middle">1</text>
<circle cx="354.3" cy="90.8" r="15" fill="#2a3bd1"/><text x="354.3" y="95.8" text-anchor="middle" fill="#ffffff" font-size="13">x¹</text>
<text x="377.7" y="77.1" text-anchor="start">x</text>
<circle cx="372.6" cy="171.1" r="15" fill="#2a3bd1"/><text x="372.6" y="176.1" text-anchor="middle" fill="#ffffff" font-size="13">x²</text>
<text x="401.9" y="182.8" text-anchor="start">x²</text>
<circle cx="321.2" cy="235.6" r="15" fill="#2a3bd1"/><text x="321.2" y="240.6" text-anchor="middle" fill="#ffffff" font-size="13">x³</text>
<text x="334.2" y="267.6" text-anchor="start">x + 1</text>
<circle cx="238.8" cy="235.6" r="15" fill="#2a3bd1"/><text x="238.8" y="240.6" text-anchor="middle" fill="#ffffff" font-size="13">x⁴</text>
<text x="225.8" y="267.6" text-anchor="end">x² + x</text>
<circle cx="187.4" cy="171.1" r="15" fill="#2a3bd1"/><text x="187.4" y="176.1" text-anchor="middle" fill="#ffffff" font-size="13">x⁵</text>
<text x="158.1" y="182.8" text-anchor="end">x² + x + 1</text>
<circle cx="205.7" cy="90.8" r="15" fill="#2a3bd1"/><text x="205.7" y="95.8" text-anchor="middle" fill="#ffffff" font-size="13">x⁶</text>
<text x="182.3" y="77.1" text-anchor="end">x² + 1</text>
<text x="280" y="146" text-anchor="middle" font-size="13" fill="#55608f">× x</text><text x="280" y="164" text-anchor="middle" font-size="13" fill="#55608f">one step</text>
<text x="280" y="290" text-anchor="middle" font-size="13">rule: x³ = x + 1 (coefficients mod 2); seven steps return to 1</text>
</g></svg>
```

**Facts about finite fields.**

1. **The order is a prime power $p^n$.** A finite field is a finite domain, so its characteristic is a prime $p$, and it contains $\mathbb{Z}_p$ (the multiples of 1). It is a vector space over $\mathbb{Z}_p$ of some finite dimension $n$, so it has $p^n$ elements.
2. **Freshman's dream.** In characteristic $p$, $(a + b)^p = a^p + b^p$, because $p$ divides $\binom pk$ for $0 < k < p$. So $a \mapsto a^p$ (Frobenius) is a ring homomorphism.
3. **The multiplicative group $F^\times$ is cyclic.** *Proof.* Let $|F| = q$ and let $\psi(d)$ be the number of elements of order $d$ in $F^\times$. If $\psi(d) > 0$, take $a$ of order $d$: its $d$ powers are all roots of $x^d - 1$, which has at most $d$ roots in a field, so every element of order $d$ lies in $\langle a \rangle$, a cyclic group of order $d$, which has exactly $\varphi(d)$ of them. So $\psi(d) \le \varphi(d)$ for every $d \mid q - 1$. But $\sum_{d \mid q-1} \psi(d) = q - 1 = \sum_{d \mid q-1} \varphi(d)$, so every inequality is an equality, and in particular $\psi(q - 1) = \varphi(q - 1) > 0$. ∎ A generator is called a **primitive element**; there are $\varphi(q - 1)$ of them.
4. **Existence, uniqueness, subfields** (stated without proof): for every prime power $q$ there is exactly one field of order $q$ up to isomorphism, the splitting field of $x^q - x$ over $\mathbb{Z}_p$; and $\mathbb{F}_{p^m}$ sits inside $\mathbb{F}_{p^n}$ exactly when $m \mid n$.

## Worked examples

### Example 1 (easy): units and zero divisors of Z12

Units: $\gcd(a, 12) = 1$, so **$\{1, 5, 7, 11\}$**. Every other non-zero element is a zero divisor: **$2, 3, 4, 6, 8, 9, 10$** (for instance $8 \cdot 3 = 24 \equiv 0$). Each unit is its own inverse here: $5^2 = 25 \equiv 1$, $7^2 = 49 \equiv 1$, $11^2 = 121 \equiv 1$.

### Example 2: compute in F8

Find $x^{-1}$ in $\mathbb{Z}_2[x]/(x^3 + x + 1)$. Since $x^3 = x + 1$ (signs don't matter mod 2), $x(x^2 + 1) = x^3 + x = (x + 1) + x = 1$. **So $x^{-1} = x^2 + 1$**, which matches $x^{-1} = x^6$ on the wheel.

### Example 3: identify Z[i]/(2 + i)

In the quotient, $2 + i \equiv 0$, so $i \equiv -2$ and $a + bi \equiv a - 2b$. So the map $\mathbb{Z} \to \mathbb{Z}[i]/(2+i)$, $n \mapsto n + (2+i)$, is onto. Its kernel contains $5 = (2 + i)(2 - i)$. Conversely, if $n = (2 + i)\gamma$ for an integer $n$, taking norms gives $n^2 = 5N(\gamma)$, so $5 \mid n$. The kernel is $5\mathbb{Z}$, and **$\mathbb{Z}[i]/(2 + i) \cong \mathbb{Z}_5$**, a field, so $(2+i)$ is maximal and $2 + i$ is a Gaussian prime.

```figure The ideal (2 + i) in ℤ[i]: its points (blue) form a square grid tilted and scaled by 2 + i, with cells of area N(2 + i) = 5. Each cell holds one representative of each of the 5 classes, which is why the quotient has 5 elements.
<svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gaussian integers a plus b i drawn as grid points, coloured by their remainder modulo 2 plus i. The multiples of 2 plus i, in blue, form a tilted square grid, and every tilted square of area 5 contains one point of each of the five colours.">
<rect width="560" height="330" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<line x1="56" y1="165" x2="324" y2="165" stroke="#94a3b8" stroke-width="1"/>
<line x1="190" y1="31" x2="190" y2="299" stroke="#94a3b8" stroke-width="1"/>
<polygon points="190,165 262,129 226,57 154,93" fill="#c7d0fb" fill-opacity="0.45" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="82" cy="273" r="5" fill="#b7791f"/>
<circle cx="82" cy="237" r="5" fill="#e8553a"/>
<circle cx="82" cy="201" r="5" fill="#7c3aed"/>
<circle cx="82" cy="165" r="5" fill="#15803d"/>
<circle cx="82" cy="129" r="7" fill="#2a3bd1"/>
<circle cx="82" cy="93" r="5" fill="#b7791f"/>
<circle cx="82" cy="57" r="5" fill="#e8553a"/>
<circle cx="118" cy="273" r="5" fill="#7c3aed"/>
<circle cx="118" cy="237" r="5" fill="#15803d"/>
<circle cx="118" cy="201" r="7" fill="#2a3bd1"/>
<circle cx="118" cy="165" r="5" fill="#b7791f"/>
<circle cx="118" cy="129" r="5" fill="#e8553a"/>
<circle cx="118" cy="93" r="5" fill="#7c3aed"/>
<circle cx="118" cy="57" r="5" fill="#15803d"/>
<circle cx="154" cy="273" r="7" fill="#2a3bd1"/>
<circle cx="154" cy="237" r="5" fill="#b7791f"/>
<circle cx="154" cy="201" r="5" fill="#e8553a"/>
<circle cx="154" cy="165" r="5" fill="#7c3aed"/>
<circle cx="154" cy="129" r="5" fill="#15803d"/>
<circle cx="154" cy="93" r="7" fill="#2a3bd1"/>
<circle cx="154" cy="57" r="5" fill="#b7791f"/>
<circle cx="190" cy="273" r="5" fill="#e8553a"/>
<circle cx="190" cy="237" r="5" fill="#7c3aed"/>
<circle cx="190" cy="201" r="5" fill="#15803d"/>
<circle cx="190" cy="165" r="7" fill="#2a3bd1"/>
<circle cx="190" cy="129" r="5" fill="#b7791f"/>
<circle cx="190" cy="93" r="5" fill="#e8553a"/>
<circle cx="190" cy="57" r="5" fill="#7c3aed"/>
<circle cx="226" cy="273" r="5" fill="#15803d"/>
<circle cx="226" cy="237" r="7" fill="#2a3bd1"/>
<circle cx="226" cy="201" r="5" fill="#b7791f"/>
<circle cx="226" cy="165" r="5" fill="#e8553a"/>
<circle cx="226" cy="129" r="5" fill="#7c3aed"/>
<circle cx="226" cy="93" r="5" fill="#15803d"/>
<circle cx="226" cy="57" r="7" fill="#2a3bd1"/>
<circle cx="262" cy="273" r="5" fill="#b7791f"/>
<circle cx="262" cy="237" r="5" fill="#e8553a"/>
<circle cx="262" cy="201" r="5" fill="#7c3aed"/>
<circle cx="262" cy="165" r="5" fill="#15803d"/>
<circle cx="262" cy="129" r="7" fill="#2a3bd1"/>
<circle cx="262" cy="93" r="5" fill="#b7791f"/>
<circle cx="262" cy="57" r="5" fill="#e8553a"/>
<circle cx="298" cy="273" r="5" fill="#7c3aed"/>
<circle cx="298" cy="237" r="5" fill="#15803d"/>
<circle cx="298" cy="201" r="7" fill="#2a3bd1"/>
<circle cx="298" cy="165" r="5" fill="#b7791f"/>
<circle cx="298" cy="129" r="5" fill="#e8553a"/>
<circle cx="298" cy="93" r="5" fill="#7c3aed"/>
<circle cx="298" cy="57" r="5" fill="#15803d"/>
<text x="271" y="123">2+i</text>
<text x="120" y="87">−1+2i</text>
<text x="196" y="182">0</text>
<text x="380" y="40" font-size="14" font-weight="bold">class of a + bi</text>
<text x="380" y="60" font-size="14">= a − 2b mod 5</text>
<circle cx="388" cy="88" r="7" fill="#2a3bd1"/><text x="404" y="93" font-size="14">0  (the ideal)</text>
<circle cx="388" cy="116" r="5" fill="#e8553a"/><text x="404" y="121" font-size="14">1</text>
<circle cx="388" cy="144" r="5" fill="#15803d"/><text x="404" y="149" font-size="14">2</text>
<circle cx="388" cy="172" r="5" fill="#b7791f"/><text x="404" y="177" font-size="14">3</text>
<circle cx="388" cy="200" r="5" fill="#7c3aed"/><text x="404" y="205" font-size="14">4</text>
<text x="380" y="250" font-size="13">shaded square: area 5,</text><text x="380" y="268" font-size="13">one point of each colour</text>
</g></svg>
```

The same argument shows $\mathbb{Z}[i]/(a + bi) \cong \mathbb{Z}_{a^2 + b^2}$ whenever $\gcd(a, b) = 1$.

### Example 4: prime, maximal, or neither?

- $(x^2 + 1)$ in $\mathbb{R}[x]$: $x^2 + 1$ is irreducible over $\mathbb{R}$, so **maximal** (quotient $\mathbb{C}$).
- $(x^2 + 1)$ in $\mathbb{C}[x]$: $x^2 + 1 = (x - i)(x + i)$, so **neither**; the quotient has zero divisors.
- $(x^2 + 1)$ in $\mathbb{Z}[x]$: quotient $\mathbb{Z}[i]$ (map $f \mapsto f(i)$; the kernel is $(x^2 + 1)$ because $x^2 + 1$ is monic, so division by it stays inside $\mathbb{Z}[x]$). A domain but not a field: **prime, not maximal**.
- $(x^2 - 1)$ in $\mathbb{Q}[x]$: quotient $\mathbb{Q} \times \mathbb{Q}$, which has $(1,0)(0,1) = 0$: **neither**.

### Example 5 (TIFR style): ideals of Zₙ

How many ideals does $\mathbb{Z}_{60}$ have, and how many are maximal? Ideals of $\mathbb{Z}/60\mathbb{Z}$ correspond to ideals of $\mathbb{Z}$ containing $60\mathbb{Z}$, that is to $d\mathbb{Z}$ with $d \mid 60$: **12 ideals**. The quotient by $d\mathbb{Z}/60\mathbb{Z}$ is $\mathbb{Z}_d$, a field exactly when $d$ is prime: $d = 2, 3, 5$, so **3 maximal ideals**. In a finite ring every prime ideal is maximal (a finite domain is a field), so there are 3 prime ideals too.

### Example 6 (NBHM style): counting in finite fields

How many primitive elements does $\mathbb{F}_{16}$ have? $\varphi(15) = 8$. Which subfields does $\mathbb{F}_{64}$ have? One for each divisor of 6: $\mathbb{F}_2, \mathbb{F}_4, \mathbb{F}_8, \mathbb{F}_{64}$. How many monic irreducible quadratics over $\mathbb{F}_p$? There are $p^2$ monic quadratics, and the reducible ones are $(x - a)(x - b)$: $p$ with $a = b$ and $\binom p2$ with $a \ne b$. So the count is $p^2 - p - \frac{p(p-1)}{2} = \frac{p^2 - p}{2}$: 1 over $\mathbb{F}_2$ (namely $x^2 + x + 1$), 3 over $\mathbb{F}_3$, 10 over $\mathbb{F}_5$. A brute-force check, which also counts cubics:

```python
from itertools import product
def count(p, d):
    n = 0
    for coeffs in product(range(p), repeat=d):          # monic: x^d + c_{d-1} x^{d-1} + ... + c_0
        f = lambda t: (t**d + sum(c * t**i for i, c in enumerate(coeffs))) % p
        if all(f(t) != 0 for t in range(p)):             # degree 2 or 3: no root means irreducible
            n += 1
    return n
for p in (2, 3, 5):
    print(p, count(p, 2), count(p, 3))
```

It prints `2 1 2`, `3 3 8`, `5 10 40`. (The cubic count is $\frac{p^3 - p}{3}$.)

## Shortcuts and traps

> To decide prime or maximal, compute the quotient ring: domain means prime, field means maximal.

- **"Irreducible" depends on the ring.** $x^2 + 1$ is irreducible over $\mathbb{Q}$ and $\mathbb{R}$, reducible over $\mathbb{C}$ and over $\mathbb{Z}_2$ ($= (x+1)^2$) and $\mathbb{Z}_5$ ($= (x - 2)(x - 3)$).
- **No root does not mean irreducible in degree 4 or more.** $(x^2 + 1)^2$ has no real root but is reducible.
- **$2x$ is irreducible in $\mathbb{Q}[x]$ but not in $\mathbb{Z}[x]$,** where 2 is not a unit. Units of $\mathbb{Z}[x]$ are $\pm1$; units of $F[x]$ are the non-zero constants.
- **Units of $\mathbb{Z}[i]$** are the elements of norm 1: $\pm1, \pm i$. A rational prime $p$ stays prime in $\mathbb{Z}[i]$ exactly when it is not a sum of two squares ($p \equiv 3 \pmod 4$); for example $5 = (2+i)(2-i)$, but 3 stays prime.
- **$\mathbb{F}_4 \ne \mathbb{Z}_4$.** $\mathbb{Z}_4$ has the zero divisor 2. The field with 4 elements is $\mathbb{Z}_2[x]/(x^2 + x + 1)$.
- **A subring of a field is a domain**, so $\mathbb{Z}[\sqrt{-5}] \subset \mathbb{C}$ is a domain for free. Being a domain says nothing about unique factorisation.
- **In a PID, "prime" and "maximal" agree for non-zero ideals.** $\mathbb{Z}[x]$ and $F[x, y]$ are not PIDs, which is why $(x)$ can be prime without being maximal there.

The polynomial side (roots, Eisenstein's criterion, reduction mod $p$) continues in [Polynomials and inequalities](/lessons/polynomials-inequalities), and congruence arithmetic in $\mathbb{Z}_n$ in [Number theory: congruences](/lessons/number-theory-congruences).

## Test yourself

<details><summary>1. Is Z2[x]/(x^2 + 1) a field?</summary>

**No.** Over $\mathbb{Z}_2$, $x^2 + 1 = (x + 1)^2$ (it has the root 1), so $x + 1$ is a non-zero zero divisor in the quotient.
</details>

<details><summary>2. Show that (x) is a maximal ideal of Q[x] but not of Z[x].</summary>

$\mathbb{Q}[x]/(x) \cong \mathbb{Q}$ (via $f \mapsto f(0)$), a field, so maximal. $\mathbb{Z}[x]/(x) \cong \mathbb{Z}$, a domain but not a field, so $(x)$ is prime but not maximal in $\mathbb{Z}[x]$; indeed $(x) \subsetneq (2, x)$.
</details>

<details><summary>3. How many elements does Z[i]/(3 + 2i) have, and is it a field?</summary>

$\gcd(3, 2) = 1$, so it is $\mathbb{Z}_{N(3+2i)} = \mathbb{Z}_{13}$: **13 elements, a field** (13 is prime).
</details>

<details><summary>4. Prove that 3 is irreducible in Z[√−5] but not prime.</summary>

A proper factor of 3 would have norm 3 (norms multiply to $N(3) = 9$), but $a^2 + 5b^2 = 3$ has no solution, so 3 is irreducible. It divides $(1 + \sqrt{-5})(1 - \sqrt{-5}) = 6$ but divides neither factor, since $\frac{1 \pm \sqrt{-5}}{3}$ is not in the ring. So 3 is not prime.
</details>

<details><summary>5. How many elements of order 5 are there in the multiplicative group of F16?</summary>

$\mathbb{F}_{16}^\times$ is cyclic of order 15, so it has $\varphi(5) = $ **4** elements of order 5.
</details>

<details><summary>6. True or false: every prime ideal of Z[x] is maximal.</summary>

**False.** $(x)$ is prime (quotient $\mathbb{Z}$) and $(0)$ is prime ($\mathbb{Z}[x]$ is a domain), and neither is maximal.
</details>

<details><summary>7. Find the inverse of x + 1 in F8 = Z2[x]/(x^3 + x + 1).</summary>

On the wheel, $x + 1 = x^3$, so its inverse is $x^{-3} = x^4 = $ **$x^2 + x$**. Check: $(x + 1)(x^2 + x) = x^3 + x = (x + 1) + x = 1$.
</details>
