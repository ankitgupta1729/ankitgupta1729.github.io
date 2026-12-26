---
slug: number-representation
title: Number representation: bases, two's complement and IEEE 754
subject: Digital logic
unit: Number representation
exams: gate
level: Beginner to exam level
summary: Convert between bases (fractions included), store negative numbers in sign-magnitude, ones' and two's complement, spot overflow, and encode and decode IEEE 754 floating-point numbers by hand, including zero, infinity, NaN and subnormals.
refs:
  - MIT OpenCourseWare 6.004: Computation Structures | https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/
  - Wikipedia: Two's complement | https://en.wikipedia.org/wiki/Two%27s_complement
  - Wikipedia: IEEE 754 | https://en.wikipedia.org/wiki/IEEE_754
  - Wikipedia: Single-precision floating-point format | https://en.wikipedia.org/wiki/Single-precision_floating-point_format
sims:
  - computer | Inside a computer in 3D
---

## A car odometer that runs backwards

Picture a four-digit odometer showing 0000. Roll it back one kilometre and it shows 9999. Nobody would read that as nine thousand kilometres; it plainly means "one before zero". If you add 1 to 9999 the wheels turn over to 0000 and the carry falls off the end.

Computers store negative integers exactly this way. In 4 bits, one less than 0000 is 1111, so 1111 means $-1$. This is **two's complement**, and its great advantage is that the ordinary adder needs no change at all to handle negative numbers. Before we get there, we need to be fluent in moving between bases.

## Bases and conversions

In base $r$, the digits $d_k \dots d_1 d_0 . d_{-1} d_{-2}$ mean $\sum d_i r^i$. So $(1011.01)_2 = 8 + 2 + 1 + 0.25 = 11.25$.

**Integer part to base $r$:** divide by $r$ repeatedly; the remainders, read from last to first, are the digits. For 156 in binary: 156, 78, 39, 19, 9, 4, 2, 1 give remainders 0, 0, 1, 1, 1, 0, 0, 1, so $156 = (10011100)_2$.

**Fraction part to base $r$:** multiply by $r$ repeatedly; the integer parts, read first to last, are the digits. For 0.625: $1.25 \to 1$, $0.5 \to 0$, $1.0 \to 1$, so $0.625 = (0.101)_2$.

A fraction has a finite binary expansion only if its denominator (in lowest terms) is a power of 2. 0.1 is $1/10$, so it recurs: $0.1 = (0.0\overline{0011})_2 = 0.000110011001\dots$ That single fact explains why `0.1 + 0.2 != 0.3` in most programming languages.

**Binary, octal, hex:** group bits in threes for octal and fours for hex, starting from the binary point. $10011100 = 10\,011\,100 = (234)_8$ and $1001\,1100 = (9C)_{16}$.

### Unknown-base equations

**Example.** Find $r$ if $(121)_r = (144)_8$.

$(144)_8 = 64 + 32 + 4 = 100$. And $(121)_r = r^2 + 2r + 1 = (r + 1)^2$. So $(r+1)^2 = 100$ and **$r = 9$**. Always check that every digit is less than $r$.

**Example.** For which base is $\sqrt{(224)_r} = (13)_r$?

Square the right side: $(r + 3)^2 = r^2 + 6r + 9$. The left side is $2r^2 + 2r + 4$. Equate: $r^2 - 4r - 5 = 0$, so $(r - 5)(r + 1) = 0$ and **$r = 5$** (digit 4 is allowed in base 5).

## Three ways to store negative integers

With $n$ bits:

| Scheme | How $-x$ is stored | Range | Zeros |
|---|---|---|---|
| Sign-magnitude | sign bit 1, then $x$ | $-(2^{n-1} - 1)$ to $2^{n-1} - 1$ | two (+0, −0) |
| Ones' complement | invert every bit of $x$ | $-(2^{n-1} - 1)$ to $2^{n-1} - 1$ | two (0000, 1111) |
| Two's complement | invert every bit, add 1 | $-2^{n-1}$ to $2^{n-1} - 1$ | one |

For 8 bits: sign-magnitude and ones' complement cover $-127$ to $127$; two's complement covers $-128$ to $127$.

### Why two's complement wins

In $n$ bits, two's complement stores $-x$ as $2^n - x$. So the top bit has weight $-2^{n-1}$ instead of $+2^{n-1}$, and every other bit keeps its usual weight:

$$\text{value} = -b_{n-1} 2^{n-1} + \sum_{i=0}^{n-2} b_i 2^i.$$

$11010011 = -128 + 64 + 16 + 2 + 1 = -45$. Because $-x \equiv 2^n - x \pmod{2^n}$, ordinary binary addition with the carry out thrown away gives the right answer for any mix of signs. One adder serves signed and unsigned numbers, and subtraction is "invert and add 1" (as in the [adder lesson](/lessons/combinational-circuits)).

```figure Four-bit two's complement as a wheel. Addition walks clockwise. The only place where a signed result goes wrong is the step from +7 to −8.
<svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Circle of the sixteen 4-bit patterns with their two's complement values, positive in blue and negative in coral, with the overflow boundary between plus 7 and minus 8">
<rect width="640" height="340" fill="#f7f8fe"/>
<circle cx="200" cy="170" r="98" fill="none" stroke="#64748b" stroke-width="1.5"/>
<circle cx="200.0" cy="72.0" r="4" fill="#2a3bd1"/>
<text x="200" y="57" font-size="12" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0000</text>
<text x="200" y="97" font-size="13" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">0</text>
<circle cx="237.5" cy="79.5" r="4" fill="#2a3bd1"/>
<text x="245.157" y="65.9822" font-size="12" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0001</text>
<text x="229.849" y="102.937" font-size="13" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">+1</text>
<circle cx="269.3" cy="100.7" r="4" fill="#2a3bd1"/>
<text x="283.439" y="91.5614" font-size="12" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0010</text>
<text x="255.154" y="119.846" font-size="13" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">+2</text>
<circle cx="290.5" cy="132.5" r="4" fill="#2a3bd1"/>
<text x="309.018" y="129.843" font-size="12" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0011</text>
<text x="272.063" y="145.151" font-size="13" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">+3</text>
<circle cx="298.0" cy="170.0" r="4" fill="#2a3bd1"/>
<text x="318" y="175" font-size="12" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0100</text>
<text x="278" y="175" font-size="13" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">+4</text>
<circle cx="290.5" cy="207.5" r="4" fill="#2a3bd1"/>
<text x="309.018" y="220.157" font-size="12" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0101</text>
<text x="272.063" y="204.849" font-size="13" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">+5</text>
<circle cx="269.3" cy="239.3" r="4" fill="#2a3bd1"/>
<text x="283.439" y="258.439" font-size="12" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0110</text>
<text x="255.154" y="230.154" font-size="13" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">+6</text>
<circle cx="237.5" cy="260.5" r="4" fill="#2a3bd1"/>
<text x="245.157" y="284.018" font-size="12" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0111</text>
<text x="229.849" y="247.063" font-size="13" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">+7</text>
<circle cx="200.0" cy="268.0" r="4" fill="#e8553a"/>
<text x="200" y="293" font-size="12" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1000</text>
<text x="200" y="253" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">-8</text>
<circle cx="162.5" cy="260.5" r="4" fill="#e8553a"/>
<text x="154.843" y="284.018" font-size="12" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1001</text>
<text x="170.151" y="247.063" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">-7</text>
<circle cx="130.7" cy="239.3" r="4" fill="#e8553a"/>
<text x="116.561" y="258.439" font-size="12" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1010</text>
<text x="144.846" y="230.154" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">-6</text>
<circle cx="109.5" cy="207.5" r="4" fill="#e8553a"/>
<text x="90.9822" y="220.157" font-size="12" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1011</text>
<text x="127.937" y="204.849" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">-5</text>
<circle cx="102.0" cy="170.0" r="4" fill="#e8553a"/>
<text x="82" y="175" font-size="12" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1100</text>
<text x="122" y="175" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">-4</text>
<circle cx="109.5" cy="132.5" r="4" fill="#e8553a"/>
<text x="90.9822" y="129.843" font-size="12" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1101</text>
<text x="127.937" y="145.151" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">-3</text>
<circle cx="130.7" cy="100.7" r="4" fill="#e8553a"/>
<text x="116.561" y="91.5614" font-size="12" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1110</text>
<text x="144.846" y="119.846" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">-2</text>
<circle cx="162.5" cy="79.5" r="4" fill="#e8553a"/>
<text x="154.843" y="65.9822" font-size="12" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1111</text>
<text x="170.151" y="102.937" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">-1</text>
<line x1="211.7" y1="228.8" x2="227.3" y2="307.3" stroke="#e8553a" stroke-width="3"/>
<text x="200" y="166" font-size="13" text-anchor="middle" fill="#64748b" font-family="sans-serif">4-bit</text>
<text x="200" y="184" font-size="13" text-anchor="middle" fill="#64748b" font-family="sans-serif">two's complement</text>
<text x="380" y="80" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">Adding 1 moves one step clockwise.</text>
<text x="380" y="102" font-size="13" text-anchor="start" fill="#e8553a" font-weight="bold" font-family="sans-serif">Crossing the coral line between</text>
<text x="380" y="124" font-size="13" text-anchor="start" fill="#e8553a" font-weight="bold" font-family="sans-serif">+7 (0111) and −8 (1000) is</text>
<text x="380" y="146" font-size="13" text-anchor="start" fill="#e8553a" font-weight="bold" font-family="sans-serif">signed overflow.</text>
<text x="380" y="168" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif"></text>
<text x="380" y="190" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">Crossing the top (1111 to 0000)</text>
<text x="380" y="212" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">is a carry out: fine for signed</text>
<text x="380" y="234" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">numbers, overflow for unsigned.</text>
</svg>
```

**Example.** $-45$ in 8 bits. $45 = 00101101$. Invert: $11010010$. Add 1: **$11010011 = $ 0xD3**.

Shortcut: copy the bits from the right up to and including the first 1, then invert everything to its left. $00101101$: keep the final 1, invert the rest: $11010011$.

Two traps:

- $-2^{n-1}$ has no positive partner. In 8 bits, negating $-128$ ($10000000$) gives $10000000$ again.
- **Sign extension:** to widen a two's complement number, copy the sign bit into the new places. $1101$ ($-3$ in 4 bits) becomes $11111101$ ($-3$ in 8 bits), not $00001101$.

An **arithmetic right shift** (copying the sign bit in) divides by 2 and rounds toward $-\infty$: $-5 = 11111011$ shifted right is $11111101 = -3$.

## Overflow

The sum of two $n$-bit numbers may not fit in $n$ bits.

- **Unsigned:** overflow if there is a carry out of the top bit.
- **Signed (two's complement):** overflow if two numbers of the same sign give a result of the other sign. Adding numbers of opposite signs can never overflow. Equivalently, overflow $= C_{n} \oplus C_{n-1}$, the carry out of the sign position XOR the carry into it.

**Example.** In 8 bits, $100 + 50$:

```
  01100100   (100)
+ 00110010   ( 50)
  --------
  10010110   (-106 as signed, 150 as unsigned)
```

Two positives gave a negative: **signed overflow**. The carry into bit 7 is 1 and out of it is 0, and $1 \oplus 0 = 1$ agrees. As unsigned numbers there is no carry out, so 150 is correct.

**Example.** $(-100) + (-50)$: $10011100 + 11001110 = 1\,01101010$. Dropping the carry leaves $01101010 = 106$: two negatives gave a positive, overflow. Carry into bit 7 is 0, out is 1.

## Floating point: scientific notation in binary

Integers can't hold 6.02 × 10²³ or 1.6 × 10⁻¹⁹ in 32 bits. Floating point stores a number like scientific notation: $\pm 1.f \times 2^{E}$. Any non-zero binary number can be shifted so it starts "1.", so that leading 1 is not stored (the **hidden bit**).

**IEEE 754** fixes the layout:

| Format | Sign | Exponent | Fraction | Bias |
|---|---|---|---|---|
| Single (32 bits) | 1 | 8 | 23 | 127 |
| Double (64 bits) | 1 | 11 | 52 | 1023 |

The exponent field $e$ holds $E + \text{bias}$, an unsigned number (this **biased** or excess-127 code makes larger exponents compare larger as plain integers). For normal numbers the value is

$$(-1)^s \times 1.f \times 2^{\,e - 127}, \qquad 1 \le e \le 254.$$

### Encoding by hand

**Example.** Store $-13.625$ in single precision.

1. Sign: negative, so $s = 1$.
2. Binary: $13 = 1101$, $0.625 = 0.101$, so $13.625 = 1101.101$.
3. Normalise: $1101.101 = 1.101101 \times 2^3$.
4. Exponent field: $3 + 127 = 130 = 10000010$.
5. Fraction: the bits after the point, $101101$, padded with zeros to 23 bits.
6. Assemble: $1\ 10000010\ 10110100000000000000000$. In hex, group by fours: $1100\,0001\,0101\,1010\,0000 \dots = $ **0xC15A0000**.

```figure The 32 bits of −13.625. Read the exponent field as an unsigned number and subtract 127; put "1." in front of the fraction.
<svg viewBox="0 0 600 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The 32 bits of minus 13.625 in IEEE 754 single precision: sign bit 1, exponent 10000010, fraction 1011010 followed by zeros">
<rect width="600" height="210" fill="#f7f8fe"/>
<rect x="40" y="60" width="16" height="30" fill="#e8553a" fill-opacity="0.15" stroke="#e8553a" stroke-width="1.5"/>
<text x="48" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="56" y="60" width="16" height="30" fill="#2a3bd1" fill-opacity="0.15" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="64" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="72" y="60" width="16" height="30" fill="#2a3bd1" fill-opacity="0.15" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="80" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="88" y="60" width="16" height="30" fill="#2a3bd1" fill-opacity="0.15" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="96" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="104" y="60" width="16" height="30" fill="#2a3bd1" fill-opacity="0.15" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="112" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="120" y="60" width="16" height="30" fill="#2a3bd1" fill-opacity="0.15" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="128" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="136" y="60" width="16" height="30" fill="#2a3bd1" fill-opacity="0.15" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="144" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="152" y="60" width="16" height="30" fill="#2a3bd1" fill-opacity="0.15" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="160" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="168" y="60" width="16" height="30" fill="#2a3bd1" fill-opacity="0.15" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="176" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="184" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="192" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="200" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="208" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="216" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="224" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="232" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="240" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="248" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="256" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="264" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="272" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="280" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="288" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="296" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="304" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="312" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="320" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="328" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="336" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="344" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="352" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="360" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="368" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="376" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="384" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="392" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="400" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="408" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="416" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="424" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="432" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="440" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="448" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="456" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="464" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="472" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="480" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="488" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="496" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="504" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="512" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="520" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="528" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<rect x="536" y="60" width="16" height="30" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="1.5"/>
<text x="544" y="80" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">0</text>
<text x="48" y="48" font-size="11" text-anchor="middle" fill="#64748b" font-family="sans-serif">31</text>
<text x="64" y="48" font-size="11" text-anchor="middle" fill="#64748b" font-family="sans-serif">30</text>
<text x="176" y="48" font-size="11" text-anchor="middle" fill="#64748b" font-family="sans-serif">23</text>
<text x="192" y="48" font-size="11" text-anchor="middle" fill="#64748b" font-family="sans-serif">22</text>
<text x="544" y="48" font-size="11" text-anchor="middle" fill="#64748b" font-family="sans-serif">0</text>
<path d="M41,96 v8 H55 v-8" fill="none" stroke="#e8553a" stroke-width="2"/><text x="48" y="122" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">sign</text><text x="48" y="140" font-size="12" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1: negative</text>
<path d="M57,96 v8 H183 v-8" fill="none" stroke="#2a3bd1" stroke-width="2"/><text x="120" y="122" font-size="13" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">exponent, 8 bits</text><text x="120" y="140" font-size="12" text-anchor="middle" fill="#1b2160" font-family="sans-serif">130 − 127 = 3</text>
<path d="M185,96 v8 H551 v-8" fill="none" stroke="#15803d" stroke-width="2"/><text x="368" y="122" font-size="13" text-anchor="middle" fill="#15803d" font-weight="bold" font-family="sans-serif">fraction, 23 bits (the leading 1 is not stored)</text><text x="368" y="140" font-size="12" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1.1011010… × 2³ = 1101.101 = 13.625</text>
<text x="300" y="190" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">bits 1100 0001 0101 1010 0000 … 0000  =  0xC15A0000  =  −13.625</text>
</svg>
```

### Decoding by hand

**Example.** What is 0xC1480000?

1. Binary: $1100\,0001\,0100\,1000\,0000\dots$
2. Split: $s = 1$; $e = 10000010 = 130$; $f = 1001000\dots$
3. Value: $-1.1001 \times 2^{130 - 127} = -1.1001 \times 2^3 = -1100.1 = $ **−12.5**.

Two more to practise: 0x3F400000 is $0\ 01111110\ 1000\dots = 1.1 \times 2^{-1} = $ **0.75**, and 0x41200000 is $1.01 \times 2^3 = $ **10**.

### The special values

| Exponent field | Fraction | Meaning |
|---|---|---|
| 0 | 0 | $\pm 0$ (two zeros, which compare equal) |
| 0 | non-zero | **subnormal**: $(-1)^s \times 0.f \times 2^{-126}$ |
| 1 to 254 | anything | normal number |
| 255 | 0 | $\pm\infty$ (e.g. $1/0$) |
| 255 | non-zero | **NaN**, not a number (e.g. $0/0$, $\sqrt{-1}$) |

Note the subnormal exponent is $-126$, not $-127$: it continues smoothly from the smallest normal number. Subnormals fill the gap between 0 and $2^{-126}$ with evenly spaced values, so that $x - y = 0$ only when $x = y$ (**gradual underflow**).

Limits of single precision:

- largest finite: $(2 - 2^{-23}) \times 2^{127} \approx 3.40 \times 10^{38}$;
- smallest positive normal: $2^{-126} \approx 1.18 \times 10^{-38}$;
- smallest positive subnormal: $2^{-149} \approx 1.4 \times 10^{-45}$ (bit pattern 0x00000001);
- machine epsilon (gap from 1 to the next number): $2^{-23} \approx 1.19 \times 10^{-7}$, about 7 decimal digits of precision. Double gives $2^{-52}$, about 16 digits.

The number of NaN bit patterns in single precision is $2 \times (2^{23} - 1)$: two signs, and any non-zero fraction.

### Floating-point numbers are not evenly spaced

There are exactly $2^{23}$ single-precision numbers between 1 and 2, and also $2^{23}$ between 2 and 4, so the gaps double each time the exponent goes up. Relative precision is constant; absolute precision is not. A toy format makes this easy to see.

```figure Every value of a 6-bit toy float. The same number of values sits in each power-of-two interval, so they crowd near zero; the subnormals continue the spacing of the first normal interval all the way down to 0.
<svg viewBox="0 0 600 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Number line showing every value of a tiny floating point format, crowded near zero and spread out for large values">
<rect width="600" height="245" fill="#f7f8fe"/>
<text x="300" y="26" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">All non-negative values of a toy format: 3 exponent bits (bias 3), 2 fraction bits</text>
<line x1="40" y1="70" x2="560" y2="70" stroke="#1b2160" stroke-width="1.5"/>
<line x1="40.0" y1="58" x2="40.0" y2="82" stroke="#7c3aed" stroke-width="2.5"/>
<line x1="42.3" y1="58" x2="42.3" y2="82" stroke="#7c3aed" stroke-width="2.5"/>
<line x1="44.6" y1="58" x2="44.6" y2="82" stroke="#7c3aed" stroke-width="2.5"/>
<line x1="47.0" y1="58" x2="47.0" y2="82" stroke="#7c3aed" stroke-width="2.5"/>
<line x1="49.3" y1="58" x2="49.3" y2="82" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="51.6" y1="58" x2="51.6" y2="82" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="53.9" y1="58" x2="53.9" y2="82" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="56.2" y1="58" x2="56.2" y2="82" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="58.6" y1="58" x2="58.6" y2="82" stroke="#15803d" stroke-width="2.5"/>
<line x1="63.2" y1="58" x2="63.2" y2="82" stroke="#15803d" stroke-width="2.5"/>
<line x1="67.9" y1="58" x2="67.9" y2="82" stroke="#15803d" stroke-width="2.5"/>
<line x1="72.5" y1="58" x2="72.5" y2="82" stroke="#15803d" stroke-width="2.5"/>
<line x1="77.1" y1="58" x2="77.1" y2="82" stroke="#b7791f" stroke-width="2.5"/>
<line x1="86.4" y1="58" x2="86.4" y2="82" stroke="#b7791f" stroke-width="2.5"/>
<line x1="95.7" y1="58" x2="95.7" y2="82" stroke="#b7791f" stroke-width="2.5"/>
<line x1="105.0" y1="58" x2="105.0" y2="82" stroke="#b7791f" stroke-width="2.5"/>
<line x1="114.3" y1="58" x2="114.3" y2="82" stroke="#e8553a" stroke-width="2.5"/>
<line x1="132.9" y1="58" x2="132.9" y2="82" stroke="#e8553a" stroke-width="2.5"/>
<line x1="151.4" y1="58" x2="151.4" y2="82" stroke="#e8553a" stroke-width="2.5"/>
<line x1="170.0" y1="58" x2="170.0" y2="82" stroke="#e8553a" stroke-width="2.5"/>
<line x1="188.6" y1="58" x2="188.6" y2="82" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="225.7" y1="58" x2="225.7" y2="82" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="262.9" y1="58" x2="262.9" y2="82" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="300.0" y1="58" x2="300.0" y2="82" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="337.1" y1="58" x2="337.1" y2="82" stroke="#15803d" stroke-width="2.5"/>
<line x1="411.4" y1="58" x2="411.4" y2="82" stroke="#15803d" stroke-width="2.5"/>
<line x1="485.7" y1="58" x2="485.7" y2="82" stroke="#15803d" stroke-width="2.5"/>
<line x1="560.0" y1="58" x2="560.0" y2="82" stroke="#15803d" stroke-width="2.5"/>
<text x="40" y="100" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">0</text>
<text x="77.1429" y="100" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">1</text>
<text x="114.286" y="100" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">2</text>
<text x="188.571" y="100" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">4</text>
<text x="262.857" y="100" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">6</text>
<text x="337.143" y="100" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">8</text>
<text x="411.429" y="100" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">10</text>
<text x="485.714" y="100" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">12</text>
<text x="560" y="100" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">14</text>
<text x="300" y="128" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">Zoom on 0 to 2: subnormals (violet) fill the gap evenly down to 0</text>
<line x1="40" y1="170" x2="560" y2="170" stroke="#1b2160" stroke-width="1.5"/>
<line x1="40.0" y1="158" x2="40.0" y2="182" stroke="#7c3aed" stroke-width="2.5"/>
<line x1="56.2" y1="158" x2="56.2" y2="182" stroke="#7c3aed" stroke-width="2.5"/>
<line x1="72.5" y1="158" x2="72.5" y2="182" stroke="#7c3aed" stroke-width="2.5"/>
<line x1="88.8" y1="158" x2="88.8" y2="182" stroke="#7c3aed" stroke-width="2.5"/>
<line x1="105.0" y1="158" x2="105.0" y2="182" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="121.2" y1="158" x2="121.2" y2="182" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="137.5" y1="158" x2="137.5" y2="182" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="153.8" y1="158" x2="153.8" y2="182" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="170.0" y1="158" x2="170.0" y2="182" stroke="#15803d" stroke-width="2.5"/>
<line x1="202.5" y1="158" x2="202.5" y2="182" stroke="#15803d" stroke-width="2.5"/>
<line x1="235.0" y1="158" x2="235.0" y2="182" stroke="#15803d" stroke-width="2.5"/>
<line x1="267.5" y1="158" x2="267.5" y2="182" stroke="#15803d" stroke-width="2.5"/>
<line x1="300.0" y1="158" x2="300.0" y2="182" stroke="#b7791f" stroke-width="2.5"/>
<line x1="365.0" y1="158" x2="365.0" y2="182" stroke="#b7791f" stroke-width="2.5"/>
<line x1="430.0" y1="158" x2="430.0" y2="182" stroke="#b7791f" stroke-width="2.5"/>
<line x1="495.0" y1="158" x2="495.0" y2="182" stroke="#b7791f" stroke-width="2.5"/>
<line x1="560.0" y1="158" x2="560.0" y2="182" stroke="#e8553a" stroke-width="2.5"/>
<text x="40" y="200" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">0</text>
<text x="105" y="200" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">0.25</text>
<text x="170" y="200" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">0.5</text>
<text x="235" y="200" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">0.75</text>
<text x="300" y="200" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">1</text>
<text x="365" y="200" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">1.25</text>
<text x="430" y="200" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">1.5</text>
<text x="495" y="200" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">1.75</text>
<text x="560" y="200" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">2</text>
<text x="300" y="228" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">Four values per power of two; the gap doubles at 0.5, 1, 2, 4 and 8</text>
</svg>
```

Consequences worth knowing: 0.1 is stored as 0x3DCCCCCD, which is about 0.10000000149; floating-point addition is not associative, because $(10^{20} + (-10^{20})) + 1 = 1$ but $10^{20} + (-10^{20} + 1) = 0$ (the 1 is lost when added to $-10^{20}$).

## Codes for decimal digits

**BCD** (binary-coded decimal) stores each decimal digit in 4 bits: $259 = 0010\,0101\,1001$. It wastes six of the sixteen patterns but makes decimal display and exact decimal money arithmetic easy. When two BCD digits add to more than 9, the adder adds 6 to skip the unused patterns. **Excess-3** stores digit $d$ as $d + 3$, which makes the nines' complement a simple bit inversion.

## Shortcuts and traps

- **Ranges:** two's complement $n$ bits is $-2^{n-1}$ to $2^{n-1}-1$; the other two schemes lose one value to a second zero.
- **Overflow** is about the signs of the operands and the result, not the carry out alone (that is the unsigned rule).
- **Sign-extend** negative numbers with 1s.
- **IEEE bias** is 127 for single, 1023 for double. Subnormals use $2^{-126}$ (or $2^{-1022}$) with a leading 0.
- **Hidden bit:** don't store the leading 1, and don't forget to add it back when decoding.
- **Exponent all 0s or all 1s** is never a normal number. Read the special-value table before decoding.
- **Hex grouping:** after assembling 32 bits, group in fours from the left (the sign bit is the top bit of the first hex digit).
- **Unknown base:** expand both sides as polynomials in $r$, solve, and reject any $r$ that isn't larger than every digit.

## Test yourself

<details><summary>1. Convert 0.3125 to binary.</summary>

$0.3125 \times 2 = 0.625 \to 0$, $\times 2 = 1.25 \to 1$, $0.25 \times 2 = 0.5 \to 0$, $\times 2 = 1.0 \to 1$. **0.0101**, which is $5/16$.
</details>

<details><summary>2. What is the 8-bit two's complement pattern of −1, and of −128?</summary>

$-1 = 11111111$ and $-128 = 10000000$.
</details>

<details><summary>3. In 8-bit two's complement, does 0x70 + 0x30 overflow? Does 0x90 + 0x70?</summary>

0x70 + 0x30 = 112 + 48 = 160 > 127, giving 0xA0, which reads as negative: **overflow**. 0x90 is $-112$ and 0x70 is $112$: opposite signs can't overflow, and the sum is 0x00 = 0 (carry out discarded).
</details>

<details><summary>4. Encode 0.15625 in IEEE 754 single precision.</summary>

$0.15625 = 1/32 + 1/8 = (0.00101)_2 = 1.01 \times 2^{-3}$. Exponent field $124 = 01111100$. Bits: $0\ 01111100\ 0100\dots0$ = **0x3E200000**.
</details>

<details><summary>5. Decode the single-precision value 0xC0A00000.</summary>

$s = 1$, $e = 10000001 = 129$, $f = 0100\dots$, so $-1.01 \times 2^{2} = -101_2 =$ **−5**.
</details>

<details><summary>6. Which bit pattern is the smallest positive single-precision number, and what is its value?</summary>

0x00000001: exponent field 0 (subnormal), fraction $2^{-23}$, value $2^{-23} \times 2^{-126} = 2^{-149} \approx 1.4 \times 10^{-45}$.
</details>

<details><summary>7. Find the base r for which (33)_r + (44)_r = (110)_r.</summary>

$3r + 3 + 4r + 4 = r^2 + r$, so $r^2 - 6r - 7 = 0$, $(r - 7)(r + 1) = 0$, **$r = 7$**. Check: digits 3 and 4 are below 7, and in base 7, $33 + 44 = 110$ ($24 + 32 = 56 = 49 + 7$).
</details>
