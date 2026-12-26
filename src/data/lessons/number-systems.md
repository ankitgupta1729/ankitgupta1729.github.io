---
slug: number-systems
title: Number systems: divisibility, remainders, factors, bases and cyclicity
subject: Quantitative aptitude
unit: Algebra, geometry, numbers
exams: cat, upsc
level: Beginner to exam level
summary: How to count factors, find remainders of huge powers, read off last digits, count trailing zeros and move between bases, using a few clean ideas instead of long division.
refs:
  - NCERT Mathematics, Class 10, Chapter 1: Real numbers | https://ncert.nic.in/textbook.php
  - Wikipedia: Modular arithmetic | https://en.wikipedia.org/wiki/Modular_arithmetic
  - Wikipedia: Legendre's formula | https://en.wikipedia.org/wiki/Legendre%27s_formula
  - MIT OpenCourseWare 6.042J: Mathematics for Computer Science (number theory) | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/
sims:
  - primes-spiral | Primes on a spiral
---

## A question no calculator can answer

What is the remainder when $2^{100}$ is divided by 7?

$2^{100}$ has 31 digits, so dividing is out. But look at the powers of 2 and keep only the remainders on division by 7: $2, 4, 1, 2, 4, 1, \dots$ Because $2^3 = 8$ leaves 1, every third power starts the pattern again. $2^{100} = (2^3)^{33} \times 2$, and $(2^3)^{33}$ leaves $1^{33} = 1$, so $2^{100}$ leaves **2**.

That single move, "replace a number by its remainder, and look for a power that leaves 1", is the heart of this lesson. Number-system questions in CAT look varied (last digits, remainders, factors, zeros at the end of factorials, numbers in base 7), but they reduce to four tools: prime factorisation, remainder arithmetic, repeating cycles and place value.

## Divisibility rules, and why they work

Every rule comes from writing the number in place value. For $N = \overline{abcd} = 1000a + 100b + 10c + d$:

- **By 2, 5, 10:** look at the last digit, because $10$ is divisible by 2 and 5.
- **By 4 and 8:** the last two and last three digits, since 100 is divisible by 4 and 1000 by 8.
- **By 3 and 9:** the digit sum, because $10 \equiv 1$ when you divide by 9 (and by 3), so every power of 10 leaves 1.
- **By 11:** the alternating sum of digits from the right, because $10 \equiv -1$ on division by 11.
- **By 7, 11 and 13 together:** $1001 = 7 \times 11 \times 13$ and $1000 \equiv -1$. Split the number into blocks of three from the right and take the alternating sum of the blocks. For instance 123123 gives $123 - 123 = 0$, so it is divisible by 7, 11 and 13.
- **By a composite number:** split it into coprime parts. Divisible by 12 means divisible by 3 and by 4 (not by 2 and 6, which overlap).

**Example 1.** Find the digit $x$ that makes $5x2716$ divisible by 11. The alternating sum from the right is $6 - 1 + 7 - 2 + x - 5 = 5 + x$. That is a multiple of 11 only when $x = $ **6**, which makes the number 562716 $= 11 \times 51156$.

## Factors: counting, adding, pairing

Write $N = p_1^{a_1} p_2^{a_2} \cdots p_k^{a_k}$. A divisor of $N$ is built by choosing, for each prime, a power from 0 up to $a_i$. These choices are independent, so

$$\text{number of divisors} = (a_1 + 1)(a_2 + 1)\cdots(a_k + 1).$$

```figure Every divisor of 72 = 2³ × 3² is one cell of this grid: pick a power of 2 (four choices) and a power of 3 (three choices). The gold cells have both exponents even, which makes them perfect squares.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A grid of the 12 divisors of 72: columns are powers of 2 from 1 to 8, rows are powers of 3 from 1 to 9; the four perfect squares are highlighted">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif">
<text x="190" y="46" font-size="14" fill="#2a3bd1" text-anchor="middle" font-weight="bold">2<tspan baseline-shift="super" font-size="11">0</tspan> = 1</text>
<text x="270" y="46" font-size="14" fill="#2a3bd1" text-anchor="middle" font-weight="bold">2<tspan baseline-shift="super" font-size="11">1</tspan> = 2</text>
<text x="350" y="46" font-size="14" fill="#2a3bd1" text-anchor="middle" font-weight="bold">2<tspan baseline-shift="super" font-size="11">2</tspan> = 4</text>
<text x="430" y="46" font-size="14" fill="#2a3bd1" text-anchor="middle" font-weight="bold">2<tspan baseline-shift="super" font-size="11">3</tspan> = 8</text>
<text x="136" y="93" font-size="14" fill="#e8553a" text-anchor="end" font-weight="bold">3<tspan baseline-shift="super" font-size="11">0</tspan> = 1</text>
<rect x="153" y="63" width="74" height="50" rx="6" fill="#b7791f" fill-opacity="0.22" stroke="#b7791f" stroke-width="2"/>
<text x="190" y="94" font-size="17" fill="#1b2160" text-anchor="middle" font-weight="bold">1</text>
<rect x="233" y="63" width="74" height="50" rx="6" fill="#2a3bd1" fill-opacity="0.08" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="270" y="94" font-size="17" fill="#1b2160" text-anchor="middle">2</text>
<rect x="313" y="63" width="74" height="50" rx="6" fill="#b7791f" fill-opacity="0.22" stroke="#b7791f" stroke-width="2"/>
<text x="350" y="94" font-size="17" fill="#1b2160" text-anchor="middle" font-weight="bold">4</text>
<rect x="393" y="63" width="74" height="50" rx="6" fill="#2a3bd1" fill-opacity="0.08" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="430" y="94" font-size="17" fill="#1b2160" text-anchor="middle">8</text>
<text x="136" y="149" font-size="14" fill="#e8553a" text-anchor="end" font-weight="bold">3<tspan baseline-shift="super" font-size="11">1</tspan> = 3</text>
<rect x="153" y="119" width="74" height="50" rx="6" fill="#2a3bd1" fill-opacity="0.08" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="190" y="150" font-size="17" fill="#1b2160" text-anchor="middle">3</text>
<rect x="233" y="119" width="74" height="50" rx="6" fill="#2a3bd1" fill-opacity="0.08" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="270" y="150" font-size="17" fill="#1b2160" text-anchor="middle">6</text>
<rect x="313" y="119" width="74" height="50" rx="6" fill="#2a3bd1" fill-opacity="0.08" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="350" y="150" font-size="17" fill="#1b2160" text-anchor="middle">12</text>
<rect x="393" y="119" width="74" height="50" rx="6" fill="#2a3bd1" fill-opacity="0.08" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="430" y="150" font-size="17" fill="#1b2160" text-anchor="middle">24</text>
<text x="136" y="205" font-size="14" fill="#e8553a" text-anchor="end" font-weight="bold">3<tspan baseline-shift="super" font-size="11">2</tspan> = 9</text>
<rect x="153" y="175" width="74" height="50" rx="6" fill="#b7791f" fill-opacity="0.22" stroke="#b7791f" stroke-width="2"/>
<text x="190" y="206" font-size="17" fill="#1b2160" text-anchor="middle" font-weight="bold">9</text>
<rect x="233" y="175" width="74" height="50" rx="6" fill="#2a3bd1" fill-opacity="0.08" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="270" y="206" font-size="17" fill="#1b2160" text-anchor="middle">18</text>
<rect x="313" y="175" width="74" height="50" rx="6" fill="#b7791f" fill-opacity="0.22" stroke="#b7791f" stroke-width="2"/>
<text x="350" y="206" font-size="17" fill="#1b2160" text-anchor="middle" font-weight="bold">36</text>
<rect x="393" y="175" width="74" height="50" rx="6" fill="#2a3bd1" fill-opacity="0.08" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="430" y="206" font-size="17" fill="#1b2160" text-anchor="middle">72</text>
<text x="310" y="258" font-size="14" fill="#1b2160" text-anchor="middle">4 choices for the power of 2 × 3 choices for the power of 3 = 12 divisors</text>
<text x="310" y="280" font-size="13" fill="#b7791f" text-anchor="middle">gold: both exponents even, so a perfect square (2 × 2 = 4 of them)</text>
</g></svg>
```

The same grid explains the other formulas:

- **Sum of divisors:** add every cell. Each row sums to $(1 + 2 + 4 + 8)$ times the row's power of 3, so the total is $(1 + 2 + 4 + 8)(1 + 3 + 9)$. In general multiply $\frac{p^{a+1} - 1}{p - 1}$ over the primes.
- **Odd divisors:** force the power of 2 to be 0.
- **Perfect-square divisors:** allow only even exponents.
- **Ways to write $N$ as a product of two factors:** divisors pair up as $d \times \frac{N}{d}$, so there are half as many pairs (round up if $N$ is a perfect square).
- **Pairs of coprime factors:** each prime power must go wholly to one side, so with $k$ distinct primes there are $2^{k-1}$ unordered pairs.

**Example 2.** $720 = 2^4 \cdot 3^2 \cdot 5$. Divisors: $5 \cdot 3 \cdot 2 = 30$. Sum: $31 \cdot 13 \cdot 6 = 2418$. Odd divisors: $3 \cdot 2 = 6$. Perfect-square divisors: exponents of 2 from $\{0, 2, 4\}$, of 3 from $\{0, 2\}$, of 5 only 0, so $3 \cdot 2 \cdot 1 = $ **6**.

**Example 3.** In how many ways can 360 be written as a product of two coprime numbers? $360 = 2^3 \cdot 3^2 \cdot 5$ has three distinct primes, so $2^{2} = $ **4** ways: $1 \times 360$, $5 \times 72$, $8 \times 45$, $9 \times 40$.

### HCF and LCM

The HCF takes the **smaller** power of each prime, the LCM the **larger**. For two numbers, $\text{HCF} \times \text{LCM} = a \times b$ (each prime's two powers are split between the two). So if the HCF is 12, the LCM is 360 and one number is 72, the other is $\frac{12 \times 360}{72} = 60$. This product rule is **false for three numbers**, a favourite trap.

## Remainders: arithmetic that forgets

Write $a \equiv b \pmod m$ when $a$ and $b$ leave the same remainder on division by $m$. You may add, subtract and multiply remainders freely, and reduce at any step:

$$(a \times b) \bmod m = \big((a \bmod m)\times(b \bmod m)\big) \bmod m.$$

**Negative remainders save time.** $47 \equiv -1 \pmod 6$, so $47^{100} \equiv (-1)^{100} = 1$. Likewise $6^{99} \equiv (-1)^{99} \equiv -1$, which is a remainder of 6 on division by 7.

### Three theorems worth knowing

- **Fermat's little theorem.** If $p$ is prime and $p$ does not divide $a$, then $a^{p-1} \equiv 1 \pmod p$.
- **Euler's theorem.** If $\gcd(a, m) = 1$, then $a^{\varphi(m)} \equiv 1 \pmod m$, where $\varphi(m)$ counts the numbers up to $m$ coprime to $m$. For $m = p^a q^b \cdots$, $\varphi(m) = m\left(1 - \frac1p\right)\left(1 - \frac1q\right)\cdots$. So $\varphi(100) = 100 \cdot \frac12 \cdot \frac45 = 40$.
- **Wilson's theorem.** For a prime $p$, $(p - 1)! \equiv -1 \pmod p$. So $22!$ leaves $22$ on division by 23.

These theorems only promise *a* power that gives 1; a smaller one often exists, as with $2^3 \equiv 1 \pmod 7$.

**Example 4.** Remainder of $2^{1000}$ on division by 13. Fermat gives $2^{12} \equiv 1$. Since $1000 = 12 \cdot 83 + 4$, $2^{1000} \equiv 2^4 = 16 \equiv$ **3**.

**Example 5 (last two digits).** The last two digits of $3^{100}$ are its remainder mod 100. Euler gives $3^{40} \equiv 1$, so $3^{100} \equiv 3^{20}$. Square up: $3^{10} = 59049 \equiv 49$, and $49^2 = 2401 \equiv 1$. So $3^{100}$ ends in **01**.

### When the remainders are given: the Chinese remainder idea

"Find the smallest number that leaves remainders 2, 3 and 4 on division by 3, 4 and 5." Notice that each remainder is the divisor minus 1, so $N + 1$ is divisible by 3, 4 and 5, hence by their LCM 60. The smallest is **59**, and every answer has the form $60k - 1$.

When there is no such pattern, list numbers that fit the largest divisor and test them. For "remainder 1 on division by 2, 3, 4, 5 and 6, and divisible by 7", $N = 60k + 1$, and $60k + 1 \equiv 4k + 1 \pmod 7$. That is 0 when $k = 5$, so $N = 301$.

**Example 6 (CAT level).** The number $N = 123456789101112\ldots4950$ is formed by writing 1 to 50 in a row. Find its remainder on division by 9, by 4, and by 36.

By 9: the digit sum of $N$ has the same remainder as the sum of the numbers written, because each number is congruent to its own digit sum. $1 + 2 + \dots + 50 = 1275$, which leaves **6**. By 4: the last two digits are 50, which leaves **2**. By 36: we need $N \equiv 6 \pmod 9$ and $N \equiv 2 \pmod 4$. Among 0 to 35, the numbers $\equiv 6 \pmod 9$ are 6, 15, 24, 33, and only **6** leaves 2 on division by 4. (Python's big integers confirm all three.)

## Last digits and cyclicity

The last digit of a power depends only on the last digit of the base, and it repeats:

```figure Last digit of d, d², d³, d⁴, d⁵ for each last digit d. The cycles have length 1, 2 or 4, and all of these divide 4.
<svg viewBox="0 0 560 370" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Table of the last digit of n to the powers 1 to 5 for each last digit 0 to 9, with the length of the repeating cycle">
<rect width="560" height="370" fill="#f7f8fe"/>
<g font-family="sans-serif">
<text x="70" y="38" font-size="13" fill="#64748b" text-anchor="middle">last digit</text>
<text x="141" y="38" font-size="13" fill="#64748b" text-anchor="middle">power 1</text>
<text x="203" y="38" font-size="13" fill="#64748b" text-anchor="middle">power 2</text>
<text x="265" y="38" font-size="13" fill="#64748b" text-anchor="middle">power 3</text>
<text x="327" y="38" font-size="13" fill="#64748b" text-anchor="middle">power 4</text>
<text x="389" y="38" font-size="13" fill="#64748b" text-anchor="middle">power 5</text>
<text x="470" y="38" font-size="13" fill="#64748b" text-anchor="middle">cycle</text>
<rect x="40" y="52" width="490" height="25" rx="0" fill="#e6e9fb" stroke="none" stroke-width="0"/>
<text x="70" y="70" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">0</text>
<text x="141" y="70" font-size="15" fill="#15803d" text-anchor="middle" font-weight="bold">0</text>
<text x="203" y="70" font-size="15" fill="#64748b" text-anchor="middle">0</text>
<text x="265" y="70" font-size="15" fill="#64748b" text-anchor="middle">0</text>
<text x="327" y="70" font-size="15" fill="#64748b" text-anchor="middle">0</text>
<text x="389" y="70" font-size="15" fill="#64748b" text-anchor="middle">0</text>
<text x="470" y="70" font-size="15" fill="#15803d" text-anchor="middle" font-weight="bold">1</text>
<text x="70" y="95" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">1</text>
<text x="141" y="95" font-size="15" fill="#15803d" text-anchor="middle" font-weight="bold">1</text>
<text x="203" y="95" font-size="15" fill="#64748b" text-anchor="middle">1</text>
<text x="265" y="95" font-size="15" fill="#64748b" text-anchor="middle">1</text>
<text x="327" y="95" font-size="15" fill="#64748b" text-anchor="middle">1</text>
<text x="389" y="95" font-size="15" fill="#64748b" text-anchor="middle">1</text>
<text x="470" y="95" font-size="15" fill="#15803d" text-anchor="middle" font-weight="bold">1</text>
<rect x="40" y="102" width="490" height="25" rx="0" fill="#e6e9fb" stroke="none" stroke-width="0"/>
<text x="70" y="120" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">2</text>
<text x="141" y="120" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">2</text>
<text x="203" y="120" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">4</text>
<text x="265" y="120" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">8</text>
<text x="327" y="120" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">6</text>
<text x="389" y="120" font-size="15" fill="#64748b" text-anchor="middle">2</text>
<text x="470" y="120" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">4</text>
<text x="70" y="145" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">3</text>
<text x="141" y="145" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">3</text>
<text x="203" y="145" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">9</text>
<text x="265" y="145" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">7</text>
<text x="327" y="145" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">1</text>
<text x="389" y="145" font-size="15" fill="#64748b" text-anchor="middle">3</text>
<text x="470" y="145" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">4</text>
<rect x="40" y="152" width="490" height="25" rx="0" fill="#e6e9fb" stroke="none" stroke-width="0"/>
<text x="70" y="170" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">4</text>
<text x="141" y="170" font-size="15" fill="#b7791f" text-anchor="middle" font-weight="bold">4</text>
<text x="203" y="170" font-size="15" fill="#b7791f" text-anchor="middle" font-weight="bold">6</text>
<text x="265" y="170" font-size="15" fill="#64748b" text-anchor="middle">4</text>
<text x="327" y="170" font-size="15" fill="#64748b" text-anchor="middle">6</text>
<text x="389" y="170" font-size="15" fill="#64748b" text-anchor="middle">4</text>
<text x="470" y="170" font-size="15" fill="#b7791f" text-anchor="middle" font-weight="bold">2</text>
<text x="70" y="195" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">5</text>
<text x="141" y="195" font-size="15" fill="#15803d" text-anchor="middle" font-weight="bold">5</text>
<text x="203" y="195" font-size="15" fill="#64748b" text-anchor="middle">5</text>
<text x="265" y="195" font-size="15" fill="#64748b" text-anchor="middle">5</text>
<text x="327" y="195" font-size="15" fill="#64748b" text-anchor="middle">5</text>
<text x="389" y="195" font-size="15" fill="#64748b" text-anchor="middle">5</text>
<text x="470" y="195" font-size="15" fill="#15803d" text-anchor="middle" font-weight="bold">1</text>
<rect x="40" y="202" width="490" height="25" rx="0" fill="#e6e9fb" stroke="none" stroke-width="0"/>
<text x="70" y="220" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">6</text>
<text x="141" y="220" font-size="15" fill="#15803d" text-anchor="middle" font-weight="bold">6</text>
<text x="203" y="220" font-size="15" fill="#64748b" text-anchor="middle">6</text>
<text x="265" y="220" font-size="15" fill="#64748b" text-anchor="middle">6</text>
<text x="327" y="220" font-size="15" fill="#64748b" text-anchor="middle">6</text>
<text x="389" y="220" font-size="15" fill="#64748b" text-anchor="middle">6</text>
<text x="470" y="220" font-size="15" fill="#15803d" text-anchor="middle" font-weight="bold">1</text>
<text x="70" y="245" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">7</text>
<text x="141" y="245" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">7</text>
<text x="203" y="245" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">9</text>
<text x="265" y="245" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">3</text>
<text x="327" y="245" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">1</text>
<text x="389" y="245" font-size="15" fill="#64748b" text-anchor="middle">7</text>
<text x="470" y="245" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">4</text>
<rect x="40" y="252" width="490" height="25" rx="0" fill="#e6e9fb" stroke="none" stroke-width="0"/>
<text x="70" y="270" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">8</text>
<text x="141" y="270" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">8</text>
<text x="203" y="270" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">4</text>
<text x="265" y="270" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">2</text>
<text x="327" y="270" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">6</text>
<text x="389" y="270" font-size="15" fill="#64748b" text-anchor="middle">8</text>
<text x="470" y="270" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">4</text>
<text x="70" y="295" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">9</text>
<text x="141" y="295" font-size="15" fill="#b7791f" text-anchor="middle" font-weight="bold">9</text>
<text x="203" y="295" font-size="15" fill="#b7791f" text-anchor="middle" font-weight="bold">1</text>
<text x="265" y="295" font-size="15" fill="#64748b" text-anchor="middle">9</text>
<text x="327" y="295" font-size="15" fill="#64748b" text-anchor="middle">1</text>
<text x="389" y="295" font-size="15" fill="#64748b" text-anchor="middle">9</text>
<text x="470" y="295" font-size="15" fill="#b7791f" text-anchor="middle" font-weight="bold">2</text>
<text x="280" y="328" font-size="13" fill="#1b2160" text-anchor="middle">Bold digits are one full cycle; after it the pattern repeats.</text>
<text x="280" y="348" font-size="13" fill="#2a3bd1" text-anchor="middle">Every last digit repeats with period 4 (so use the power mod 4).</text>
</g></svg>
```

Because every cycle length divides 4, you can always reduce the exponent mod 4, using 4 instead of 0.

**Example 7.** Last digit of $7^{222}$: the cycle is 7, 9, 3, 1, and $222 = 4 \cdot 55 + 2$, so it is the second entry, **9**. Last digit of $13^{47}$: base ends in 3, cycle 3, 9, 7, 1, and $47 \equiv 3 \pmod 4$, so **7**.

**Example 8.** Last digit of $1^1 + 2^2 + 3^3 + \dots + 10^{10}$. Work out each last digit: 1, 4, 7, 6, 5, 6, 3, 6, 9, 0. They add to 47, so the answer is **7**.

## Factorials: powers of a prime and trailing zeros

How many times does a prime $p$ divide $n!$? Every multiple of $p$ up to $n$ gives one factor, every multiple of $p^2$ one more, and so on (**Legendre's formula**):

$$\text{power of } p \text{ in } n! = \left\lfloor \frac{n}{p} \right\rfloor + \left\lfloor \frac{n}{p^2} \right\rfloor + \left\lfloor \frac{n}{p^3} \right\rfloor + \cdots$$

```figure Counting the factors of 5 in 100!. Each multiple of 5 contributes one 5 and each multiple of 25 contributes a second, so there are 20 + 4 = 24.
<svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The numbers 1 to 100 as a 10 by 10 grid; the 20 multiples of 5 are blue and the 4 multiples of 25 are ringed in coral, giving 24 factors of 5 in 100 factorial">
<rect width="560" height="330" fill="#f7f8fe"/>
<g font-family="sans-serif">
<text x="44" y="38" font-size="11" fill="#64748b" text-anchor="middle">1</text>
<text x="72" y="38" font-size="11" fill="#64748b" text-anchor="middle">2</text>
<text x="100" y="38" font-size="11" fill="#64748b" text-anchor="middle">3</text>
<text x="128" y="38" font-size="11" fill="#64748b" text-anchor="middle">4</text>
<circle cx="156" cy="34" r="11" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="156" y="38" font-size="11" fill="#1b2160" text-anchor="middle" font-weight="bold">5</text>
<text x="184" y="38" font-size="11" fill="#64748b" text-anchor="middle">6</text>
<text x="212" y="38" font-size="11" fill="#64748b" text-anchor="middle">7</text>
<text x="240" y="38" font-size="11" fill="#64748b" text-anchor="middle">8</text>
<text x="268" y="38" font-size="11" fill="#64748b" text-anchor="middle">9</text>
<circle cx="296" cy="34" r="11" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="296" y="38" font-size="11" fill="#1b2160" text-anchor="middle" font-weight="bold">10</text>
<text x="44" y="66" font-size="11" fill="#64748b" text-anchor="middle">11</text>
<text x="72" y="66" font-size="11" fill="#64748b" text-anchor="middle">12</text>
<text x="100" y="66" font-size="11" fill="#64748b" text-anchor="middle">13</text>
<text x="128" y="66" font-size="11" fill="#64748b" text-anchor="middle">14</text>
<circle cx="156" cy="62" r="11" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="156" y="66" font-size="11" fill="#1b2160" text-anchor="middle" font-weight="bold">15</text>
<text x="184" y="66" font-size="11" fill="#64748b" text-anchor="middle">16</text>
<text x="212" y="66" font-size="11" fill="#64748b" text-anchor="middle">17</text>
<text x="240" y="66" font-size="11" fill="#64748b" text-anchor="middle">18</text>
<text x="268" y="66" font-size="11" fill="#64748b" text-anchor="middle">19</text>
<circle cx="296" cy="62" r="11" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="296" y="66" font-size="11" fill="#1b2160" text-anchor="middle" font-weight="bold">20</text>
<text x="44" y="94" font-size="11" fill="#64748b" text-anchor="middle">21</text>
<text x="72" y="94" font-size="11" fill="#64748b" text-anchor="middle">22</text>
<text x="100" y="94" font-size="11" fill="#64748b" text-anchor="middle">23</text>
<text x="128" y="94" font-size="11" fill="#64748b" text-anchor="middle">24</text>
<circle cx="156" cy="90" r="11" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.2"/>
<circle cx="156" cy="90" r="13.5" fill="none" stroke="#e8553a" stroke-width="2.5"/>
<text x="156" y="94" font-size="11" fill="#1b2160" text-anchor="middle" font-weight="bold">25</text>
<text x="184" y="94" font-size="11" fill="#64748b" text-anchor="middle">26</text>
<text x="212" y="94" font-size="11" fill="#64748b" text-anchor="middle">27</text>
<text x="240" y="94" font-size="11" fill="#64748b" text-anchor="middle">28</text>
<text x="268" y="94" font-size="11" fill="#64748b" text-anchor="middle">29</text>
<circle cx="296" cy="90" r="11" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="296" y="94" font-size="11" fill="#1b2160" text-anchor="middle" font-weight="bold">30</text>
<text x="44" y="122" font-size="11" fill="#64748b" text-anchor="middle">31</text>
<text x="72" y="122" font-size="11" fill="#64748b" text-anchor="middle">32</text>
<text x="100" y="122" font-size="11" fill="#64748b" text-anchor="middle">33</text>
<text x="128" y="122" font-size="11" fill="#64748b" text-anchor="middle">34</text>
<circle cx="156" cy="118" r="11" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="156" y="122" font-size="11" fill="#1b2160" text-anchor="middle" font-weight="bold">35</text>
<text x="184" y="122" font-size="11" fill="#64748b" text-anchor="middle">36</text>
<text x="212" y="122" font-size="11" fill="#64748b" text-anchor="middle">37</text>
<text x="240" y="122" font-size="11" fill="#64748b" text-anchor="middle">38</text>
<text x="268" y="122" font-size="11" fill="#64748b" text-anchor="middle">39</text>
<circle cx="296" cy="118" r="11" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="296" y="122" font-size="11" fill="#1b2160" text-anchor="middle" font-weight="bold">40</text>
<text x="44" y="150" font-size="11" fill="#64748b" text-anchor="middle">41</text>
<text x="72" y="150" font-size="11" fill="#64748b" text-anchor="middle">42</text>
<text x="100" y="150" font-size="11" fill="#64748b" text-anchor="middle">43</text>
<text x="128" y="150" font-size="11" fill="#64748b" text-anchor="middle">44</text>
<circle cx="156" cy="146" r="11" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="156" y="150" font-size="11" fill="#1b2160" text-anchor="middle" font-weight="bold">45</text>
<text x="184" y="150" font-size="11" fill="#64748b" text-anchor="middle">46</text>
<text x="212" y="150" font-size="11" fill="#64748b" text-anchor="middle">47</text>
<text x="240" y="150" font-size="11" fill="#64748b" text-anchor="middle">48</text>
<text x="268" y="150" font-size="11" fill="#64748b" text-anchor="middle">49</text>
<circle cx="296" cy="146" r="11" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.2"/>
<circle cx="296" cy="146" r="13.5" fill="none" stroke="#e8553a" stroke-width="2.5"/>
<text x="296" y="150" font-size="11" fill="#1b2160" text-anchor="middle" font-weight="bold">50</text>
<text x="44" y="178" font-size="11" fill="#64748b" text-anchor="middle">51</text>
<text x="72" y="178" font-size="11" fill="#64748b" text-anchor="middle">52</text>
<text x="100" y="178" font-size="11" fill="#64748b" text-anchor="middle">53</text>
<text x="128" y="178" font-size="11" fill="#64748b" text-anchor="middle">54</text>
<circle cx="156" cy="174" r="11" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="156" y="178" font-size="11" fill="#1b2160" text-anchor="middle" font-weight="bold">55</text>
<text x="184" y="178" font-size="11" fill="#64748b" text-anchor="middle">56</text>
<text x="212" y="178" font-size="11" fill="#64748b" text-anchor="middle">57</text>
<text x="240" y="178" font-size="11" fill="#64748b" text-anchor="middle">58</text>
<text x="268" y="178" font-size="11" fill="#64748b" text-anchor="middle">59</text>
<circle cx="296" cy="174" r="11" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="296" y="178" font-size="11" fill="#1b2160" text-anchor="middle" font-weight="bold">60</text>
<text x="44" y="206" font-size="11" fill="#64748b" text-anchor="middle">61</text>
<text x="72" y="206" font-size="11" fill="#64748b" text-anchor="middle">62</text>
<text x="100" y="206" font-size="11" fill="#64748b" text-anchor="middle">63</text>
<text x="128" y="206" font-size="11" fill="#64748b" text-anchor="middle">64</text>
<circle cx="156" cy="202" r="11" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="156" y="206" font-size="11" fill="#1b2160" text-anchor="middle" font-weight="bold">65</text>
<text x="184" y="206" font-size="11" fill="#64748b" text-anchor="middle">66</text>
<text x="212" y="206" font-size="11" fill="#64748b" text-anchor="middle">67</text>
<text x="240" y="206" font-size="11" fill="#64748b" text-anchor="middle">68</text>
<text x="268" y="206" font-size="11" fill="#64748b" text-anchor="middle">69</text>
<circle cx="296" cy="202" r="11" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="296" y="206" font-size="11" fill="#1b2160" text-anchor="middle" font-weight="bold">70</text>
<text x="44" y="234" font-size="11" fill="#64748b" text-anchor="middle">71</text>
<text x="72" y="234" font-size="11" fill="#64748b" text-anchor="middle">72</text>
<text x="100" y="234" font-size="11" fill="#64748b" text-anchor="middle">73</text>
<text x="128" y="234" font-size="11" fill="#64748b" text-anchor="middle">74</text>
<circle cx="156" cy="230" r="11" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.2"/>
<circle cx="156" cy="230" r="13.5" fill="none" stroke="#e8553a" stroke-width="2.5"/>
<text x="156" y="234" font-size="11" fill="#1b2160" text-anchor="middle" font-weight="bold">75</text>
<text x="184" y="234" font-size="11" fill="#64748b" text-anchor="middle">76</text>
<text x="212" y="234" font-size="11" fill="#64748b" text-anchor="middle">77</text>
<text x="240" y="234" font-size="11" fill="#64748b" text-anchor="middle">78</text>
<text x="268" y="234" font-size="11" fill="#64748b" text-anchor="middle">79</text>
<circle cx="296" cy="230" r="11" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="296" y="234" font-size="11" fill="#1b2160" text-anchor="middle" font-weight="bold">80</text>
<text x="44" y="262" font-size="11" fill="#64748b" text-anchor="middle">81</text>
<text x="72" y="262" font-size="11" fill="#64748b" text-anchor="middle">82</text>
<text x="100" y="262" font-size="11" fill="#64748b" text-anchor="middle">83</text>
<text x="128" y="262" font-size="11" fill="#64748b" text-anchor="middle">84</text>
<circle cx="156" cy="258" r="11" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="156" y="262" font-size="11" fill="#1b2160" text-anchor="middle" font-weight="bold">85</text>
<text x="184" y="262" font-size="11" fill="#64748b" text-anchor="middle">86</text>
<text x="212" y="262" font-size="11" fill="#64748b" text-anchor="middle">87</text>
<text x="240" y="262" font-size="11" fill="#64748b" text-anchor="middle">88</text>
<text x="268" y="262" font-size="11" fill="#64748b" text-anchor="middle">89</text>
<circle cx="296" cy="258" r="11" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="296" y="262" font-size="11" fill="#1b2160" text-anchor="middle" font-weight="bold">90</text>
<text x="44" y="290" font-size="11" fill="#64748b" text-anchor="middle">91</text>
<text x="72" y="290" font-size="11" fill="#64748b" text-anchor="middle">92</text>
<text x="100" y="290" font-size="11" fill="#64748b" text-anchor="middle">93</text>
<text x="128" y="290" font-size="11" fill="#64748b" text-anchor="middle">94</text>
<circle cx="156" cy="286" r="11" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.2"/>
<text x="156" y="290" font-size="11" fill="#1b2160" text-anchor="middle" font-weight="bold">95</text>
<text x="184" y="290" font-size="11" fill="#64748b" text-anchor="middle">96</text>
<text x="212" y="290" font-size="11" fill="#64748b" text-anchor="middle">97</text>
<text x="240" y="290" font-size="11" fill="#64748b" text-anchor="middle">98</text>
<text x="268" y="290" font-size="11" fill="#64748b" text-anchor="middle">99</text>
<circle cx="296" cy="286" r="11" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="1.2"/>
<circle cx="296" cy="286" r="13.5" fill="none" stroke="#e8553a" stroke-width="2.5"/>
<text x="296" y="290" font-size="10" fill="#1b2160" text-anchor="middle" font-weight="bold">100</text>
<text x="330" y="60" font-size="15" fill="#1b2160" text-anchor="start" font-weight="bold">Trailing zeros of 100!</text>
<text x="330" y="92" font-size="13" fill="#1b2160" text-anchor="start">each blue number gives one 5:</text>
<text x="330" y="112" font-size="14" fill="#2a3bd1" text-anchor="start" font-weight="bold">⌊100 / 5⌋ = 20</text>
<text x="330" y="144" font-size="13" fill="#1b2160" text-anchor="start">each ringed number gives one more:</text>
<text x="330" y="164" font-size="14" fill="#e8553a" text-anchor="start" font-weight="bold">⌊100 / 25⌋ = 4</text>
<text x="330" y="196" font-size="13" fill="#64748b" text-anchor="start">⌊100 / 125⌋ = 0, so stop</text>
<text x="330" y="232" font-size="14" fill="#1b2160" text-anchor="start">20 + 4 = 24 fives, and twos</text>
<text x="330" y="252" font-size="14" fill="#1b2160" text-anchor="start">are far more plentiful, so</text>
<text x="330" y="272" font-size="14" fill="#1b2160" text-anchor="start" font-weight="bold">100! ends in 24 zeros</text>
</g></svg>
```

A trailing zero needs one 2 and one 5. Twos are far more common, so **the number of zeros at the end of $n!$ is the power of 5**. For $100!$ that is $20 + 4 = 24$. For the power of 3 in $50!$: $16 + 5 + 1 = 22$.

For a composite divisor, factorise it and take the scarcest prime. The highest power of 12 dividing $n!$ needs pairs of 2s and single 3s, so it is $\min\left(\left\lfloor \frac{e_2}{2} \right\rfloor, e_3\right)$ where $e_2$ and $e_3$ are the powers of 2 and 3 in $n!$.

**Example 9.** Remainder of $1! + 2! + \dots + 100!$ on division by 12. From $4!$ on, every term contains $3 \times 4$, so only $1 + 2 + 6 = 9$ matters: **9**.

## Number bases

In base $b$ the digits are 0 to $b - 1$ and place values are powers of $b$: $(245)_7 = 2 \cdot 49 + 4 \cdot 7 + 5 = 131$. To go back, divide repeatedly by the new base and read the remainders from the last to the first: $131 = 5 \cdot 26 + 1$, $26 = 5 \cdot 5 + 1$, $5 = 5 \cdot 1 + 0$, $1 = 5 \cdot 0 + 1$, so $131 = (1011)_5$. In binary, $(101101)_2 = 32 + 8 + 4 + 1 = 45$.

The divisibility rules carry over with $b$ in place of 10. In base $b$, a number is divisible by $b - 1$ exactly when its digit sum is, and by $b + 1$ exactly when its alternating digit sum is.

**Example 10.** If $(123)_b = 83$, find $b$. Then $b^2 + 2b + 3 = 83$, so $b^2 + 2b - 80 = 0$, $(b + 10)(b - 8) = 0$ and **b = 8**. Check that every digit is less than $b$: yes.

Nice trap: $(121)_b = b^2 + 2b + 1 = (b + 1)^2$, a perfect square in **every** base above 2.

## Shortcuts and traps

> Reduce first, then compute. Every remainder question gets easier the moment you replace numbers by their remainders.

- **Count with inclusion and exclusion.** Numbers from 1 to 1000 divisible by 2, 3 or 5: $500 + 333 + 200 - 166 - 100 - 66 + 33 = 734$. Forgetting the triple overlap (multiples of 30) is the usual mistake.
- **Use coprime parts.** To test divisibility by 24, check 3 and 8, not 4 and 6: 36 is divisible by both 4 and 6 but not by 24.
- **1 is neither prime nor composite**, and 2 is the only even prime. Questions about "the number of primes" love both facts.
- **Exponent 0 in cyclicity.** When the exponent is a multiple of 4, use the fourth term of the cycle, not the "zeroth".
- **Fermat needs a prime and a coprime base.** $2^{6} \bmod 6$ is not 1; check before using the theorem.
- **HCF × LCM = product holds for two numbers only.**
- **Digits must be smaller than the base.** If a question writes $(352)_b$, the base is at least 6. That alone often removes options.
- **Trailing zeros versus the power of 10 in a product.** For a product like $25 \times 32 \times 125$, count 2s and 5s separately and take the smaller.

The ideas here also run through [Equations, inequalities and functions](/lessons/equations-inequalities-functions), and divisibility arguments help in [Time and work](/lessons/time-and-work) when you take the LCM of the times.

## Test yourself

<details><summary>1. How many divisors does 540 have, and how many of them are even?</summary>

$540 = 2^2 \cdot 3^3 \cdot 5$, so it has $3 \cdot 4 \cdot 2 = $ **24** divisors. An even divisor needs at least one 2, so the power of 2 is 1 or 2: $2 \cdot 4 \cdot 2 = $ **16** are even.
</details>

<details><summary>2. What is the last digit of 13 raised to the power 47?</summary>

Only the last digit 3 matters. Its cycle is 3, 9, 7, 1 and $47 \equiv 3 \pmod 4$, so the last digit is **7**.
</details>

<details><summary>3. What is the remainder when 6 to the power 99 is divided by 7?</summary>

$6 \equiv -1 \pmod 7$, so $6^{99} \equiv (-1)^{99} = -1$, which is a remainder of **6**.
</details>

<details><summary>4. How many zeros are there at the end of 250 factorial?</summary>

Power of 5: $\lfloor 250/5 \rfloor + \lfloor 250/25 \rfloor + \lfloor 250/125 \rfloor = 50 + 10 + 2 = $ **62**.
</details>

<details><summary>5. Find the smallest number that leaves remainder 1 when divided by 2, 3, 4, 5 or 6 and is divisible by 7.</summary>

$N = 60k + 1$. Mod 7 this is $4k + 1$, which is 0 for $k = 5$. So $N = $ **301** $= 7 \times 43$.
</details>

<details><summary>6. The number 52 written in base b equals 37 in decimal. Find b.</summary>

$5b + 2 = 37$, so **b = 7**. The digit 5 is less than 7, so this is allowed.
</details>

<details><summary>7. What are the last two digits of 7 to the power 100?</summary>

$7^4 = 2401 \equiv 1 \pmod{100}$, so $7^{100} = (7^4)^{25} \equiv 1$. The last two digits are **01**.
</details>
