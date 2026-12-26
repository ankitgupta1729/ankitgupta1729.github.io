---
slug: combinational-circuits
title: Combinational circuits: adders, multiplexers and decoders
subject: Digital logic
unit: Combinational circuits
exams: gate
level: Beginner to exam level
summary: Build adders from gates and see why the carry chain sets the speed, then use carry-lookahead to break it; use multiplexers and decoders as building blocks and as ways to implement any function; and work out circuit delays the way GATE asks.
refs:
  - MIT OpenCourseWare 6.004: Computation Structures | https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/
  - Wikipedia: Adder (electronics) | https://en.wikipedia.org/wiki/Adder_(electronics)
  - Wikipedia: Carry-lookahead adder | https://en.wikipedia.org/wiki/Carry-lookahead_adder
  - Wikipedia: Multiplexer | https://en.wikipedia.org/wiki/Multiplexer
sims:
  - computer | Inside a computer in 3D
---

## Adding by hand, one column at a time

Add 0111 and 0011 the way you learnt in school. Rightmost column: 1 + 1 = 10, write 0, carry 1. Next: 1 + 1 + 1 = 11, write 1, carry 1. Next: 1 + 0 + 1 = 10, write 0, carry 1. Last: 0 + 0 + 1 = 1. The answer is 1010.

Every column did the same job: take two bits and a carry in, produce a sum bit and a carry out. Build one small circuit that does that job, copy it once per column, and you have an adder of any width. That is the whole story of this section, and it also explains the one weakness of such adders: column 3 can't finish until column 2 hands over its carry, which waits on column 1, and so on.

A circuit whose outputs depend only on its present inputs, with no memory, is **combinational**. Adders, multiplexers, decoders, encoders and comparators are the standard ones. (Circuits with memory are [sequential circuits](/lessons/sequential-circuits).)

## Half adders and full adders

A **half adder** adds two bits $A$ and $B$:

| A | B | carry | sum |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 |

So $S = A \oplus B$ and $C = AB$: one XOR and one AND. It is "half" because it has no carry input, so it can only serve the rightmost column.

A **full adder** adds $A$, $B$ and a carry in $C_{in}$. The sum is 1 when an odd number of inputs are 1, and the carry is 1 when at least two are, which is the majority function from the [Boolean algebra lesson](/lessons/boolean-algebra-k-maps):

$$S = A \oplus B \oplus C_{in}, \qquad C_{out} = AB + BC_{in} + AC_{in} = AB + (A \oplus B)\,C_{in}.$$

The second form of $C_{out}$ reuses the XOR already needed for the sum. It says: a carry comes out if this column **generates** one by itself ($AB$), or if it **propagates** an incoming carry ($A \oplus B = 1$ and $C_{in} = 1$). Those two words come back in the lookahead adder.

```figure A full adder: two half adders (an XOR and an AND each) plus an OR gate. P and G are the propagate and generate signals.
<svg viewBox="0 0 580 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Full adder built from two XOR gates, two AND gates and one OR gate">
<rect width="580" height="310" fill="#f7f8fe"/>
<text x="30" y="59" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">A</text>
<text x="30" y="79" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">B</text>
<text x="30" y="134" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">Cin</text>
<path d="M140,45.0 Q167.5,45.0 190,65 Q167.5,85.0 140,85.0 Q155.0,65 140,45.0 Z" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<path d="M133,45.0 Q148.0,65 133,85.0" fill="none" stroke="#1b2160" stroke-width="2"/>
<path d="M300,70.0 Q327.5,70.0 350,90 Q327.5,110.0 300,110.0 Q315.0,90 300,70.0 Z" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<path d="M293,70.0 Q308.0,90 293,110.0" fill="none" stroke="#1b2160" stroke-width="2"/>
<path d="M300,150.0 H325.0 A25.0,20.0 0 0 1 325.0,190.0 H300 Z" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<path d="M300,240.0 H325.0 A25.0,20.0 0 0 1 325.0,280.0 H300 Z" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<path d="M420,195.0 Q447.5,195.0 470,215 Q447.5,235.0 420,235.0 Q435.0,215 420,195.0 Z" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<polyline points="45,55 140,55" fill="none" stroke="#1b2160" stroke-width="2"/>
<polyline points="90,55 90,250 300,250" fill="none" stroke="#1b2160" stroke-width="2"/>
<circle cx="90" cy="55" r="3.5" fill="#1b2160"/>
<polyline points="45,75 140,75" fill="none" stroke="#1b2160" stroke-width="2"/>
<polyline points="110,75 110,270 300,270" fill="none" stroke="#1b2160" stroke-width="2"/>
<circle cx="110" cy="75" r="3.5" fill="#1b2160"/>
<polyline points="190,65 240,65 240,160 300,160" fill="none" stroke="#1b2160" stroke-width="2"/>
<polyline points="240,80 300,80" fill="none" stroke="#1b2160" stroke-width="2"/>
<circle cx="240" cy="80" r="3.5" fill="#1b2160"/>
<polyline points="58,130 260,130" fill="none" stroke="#1b2160" stroke-width="2"/>
<polyline points="260,100 260,180 300,180" fill="none" stroke="#1b2160" stroke-width="2"/>
<polyline points="260,100 300,100" fill="none" stroke="#1b2160" stroke-width="2"/>
<circle cx="260" cy="130" r="3.5" fill="#1b2160"/>
<polyline points="350,90 500,90" fill="none" stroke="#1b2160" stroke-width="2"/>
<text x="510" y="95" font-size="15" text-anchor="start" fill="#e8553a" font-weight="bold" font-family="sans-serif">S</text>
<polyline points="350,170 390,170 390,205 420,205" fill="none" stroke="#1b2160" stroke-width="2"/>
<polyline points="350,260 400,260 400,225 420,225" fill="none" stroke="#1b2160" stroke-width="2"/>
<polyline points="470,215 500,215" fill="none" stroke="#1b2160" stroke-width="2"/>
<text x="510" y="220" font-size="15" text-anchor="start" fill="#e8553a" font-weight="bold" font-family="sans-serif">Cout</text>
<text x="200" y="48" font-size="13" text-anchor="start" fill="#2a3bd1" font-family="sans-serif">P = A⊕B</text>
<text x="358" y="162" font-size="13" text-anchor="start" fill="#2a3bd1" font-family="sans-serif">P·Cin</text>
<text x="358" y="290" font-size="13" text-anchor="start" fill="#2a3bd1" font-family="sans-serif">G = AB</text>
</svg>
```

Count: a full adder is two half adders and an OR gate, so 2 XOR, 2 AND, 1 OR.

## The ripple-carry adder and its delay

Chain $n$ full adders, carry out of each feeding carry in of the next: an $n$-bit **ripple-carry adder**. It is small (it grows linearly with $n$) but slow, because the carry may have to travel through every stage. Adding 0111 1111 and 0000 0001 is the worst case: the carry born in column 0 runs all the way to the top.

Work the delay with every gate taking time $T$ and all $A_i$, $B_i$ arriving at time 0:

- Every $P_i = A_i \oplus B_i$ is ready at $T$, at the same time.
- Stage 0: $P_0 C_0$ at $2T$, then the OR gives $C_1$ at $3T$.
- Each later stage adds one AND and one OR to the carry path: $C_{i+1}$ is ready $2T$ after $C_i$.

So $C_n$ is ready at $(2n + 1)T$, and the top sum bit $S_{n-1} = P_{n-1} \oplus C_{n-1}$ at $2nT$.

```figure The carry path is the critical path. With every gate taking T, carry C(i) is ready at (2i + 1)T, so a 4-bit adder needs 9T and a 16-bit adder 33T.
<svg viewBox="0 0 600 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four full adders in a chain with the carry passing from FA0 on the right to FA3 on the left, carries ready at 3T, 5T, 7T and 9T">
<rect width="600" height="260" fill="#f7f8fe"/>
<defs><marker id="ahe8553a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#e8553a"/></marker><marker id="ah1b2160" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker></defs>
<rect x="60" y="80" width="90" height="60" rx="6" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="105" y="116" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">FA3</text>
<line x1="85" y1="40" x2="85" y2="78" stroke="#1b2160" stroke-width="2" marker-end="url(#ah1b2160)"/>
<text x="85" y="34" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">A3</text>
<line x1="125" y1="40" x2="125" y2="78" stroke="#1b2160" stroke-width="2" marker-end="url(#ah1b2160)"/>
<text x="125" y="34" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">B3</text>
<line x1="105" y1="140" x2="105" y2="178" stroke="#1b2160" stroke-width="2" marker-end="url(#ah1b2160)"/>
<text x="105" y="196" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">S3</text>
<text x="105" y="214" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">at 8T</text>
<rect x="190" y="80" width="90" height="60" rx="6" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="235" y="116" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">FA2</text>
<line x1="215" y1="40" x2="215" y2="78" stroke="#1b2160" stroke-width="2" marker-end="url(#ah1b2160)"/>
<text x="215" y="34" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">A2</text>
<line x1="255" y1="40" x2="255" y2="78" stroke="#1b2160" stroke-width="2" marker-end="url(#ah1b2160)"/>
<text x="255" y="34" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">B2</text>
<line x1="235" y1="140" x2="235" y2="178" stroke="#1b2160" stroke-width="2" marker-end="url(#ah1b2160)"/>
<text x="235" y="196" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">S2</text>
<text x="235" y="214" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">at 6T</text>
<rect x="320" y="80" width="90" height="60" rx="6" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="365" y="116" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">FA1</text>
<line x1="345" y1="40" x2="345" y2="78" stroke="#1b2160" stroke-width="2" marker-end="url(#ah1b2160)"/>
<text x="345" y="34" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">A1</text>
<line x1="385" y1="40" x2="385" y2="78" stroke="#1b2160" stroke-width="2" marker-end="url(#ah1b2160)"/>
<text x="385" y="34" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">B1</text>
<line x1="365" y1="140" x2="365" y2="178" stroke="#1b2160" stroke-width="2" marker-end="url(#ah1b2160)"/>
<text x="365" y="196" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">S1</text>
<text x="365" y="214" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">at 4T</text>
<rect x="450" y="80" width="90" height="60" rx="6" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="495" y="116" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">FA0</text>
<line x1="475" y1="40" x2="475" y2="78" stroke="#1b2160" stroke-width="2" marker-end="url(#ah1b2160)"/>
<text x="475" y="34" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">A0</text>
<line x1="515" y1="40" x2="515" y2="78" stroke="#1b2160" stroke-width="2" marker-end="url(#ah1b2160)"/>
<text x="515" y="34" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">B0</text>
<line x1="495" y1="140" x2="495" y2="178" stroke="#1b2160" stroke-width="2" marker-end="url(#ah1b2160)"/>
<text x="495" y="196" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">S0</text>
<text x="495" y="214" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">at 2T</text>
<line x1="575" y1="110" x2="543" y2="110" stroke="#e8553a" stroke-width="3" marker-end="url(#ahe8553a)"/>
<text x="568" y="100" font-size="13" text-anchor="middle" fill="#e8553a" font-family="sans-serif">C0</text>
<line x1="190" y1="110" x2="153" y2="110" stroke="#e8553a" stroke-width="3" marker-end="url(#ahe8553a)"/>
<text x="170" y="100" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">C3</text>
<text x="170" y="130" font-size="12" text-anchor="middle" fill="#e8553a" font-family="sans-serif">7T</text>
<line x1="320" y1="110" x2="283" y2="110" stroke="#e8553a" stroke-width="3" marker-end="url(#ahe8553a)"/>
<text x="300" y="100" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">C2</text>
<text x="300" y="130" font-size="12" text-anchor="middle" fill="#e8553a" font-family="sans-serif">5T</text>
<line x1="450" y1="110" x2="413" y2="110" stroke="#e8553a" stroke-width="3" marker-end="url(#ahe8553a)"/>
<text x="430" y="100" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">C1</text>
<text x="430" y="130" font-size="12" text-anchor="middle" fill="#e8553a" font-family="sans-serif">3T</text>
<line x1="60" y1="110" x2="18" y2="110" stroke="#e8553a" stroke-width="3" marker-end="url(#ahe8553a)"/>
<text x="32" y="100" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">C4</text>
<text x="32" y="130" font-size="12" text-anchor="middle" fill="#e8553a" font-family="sans-serif">9T</text>
<text x="300" y="245" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">The carry has to pass through every stage: 2 gate delays per stage</text>
</svg>
```

### Worked example: delays given per adder

GATE often gives the full adder's delays instead of gate delays. Say a full adder produces its carry 12 ns and its sum 15 ns after its last input arrives. What is the worst-case time for an 8-bit ripple-carry adder?

1. $C_1$ appears at 12 ns, $C_2$ at 24 ns, ..., $C_7$ at $7 \times 12 = 84$ ns.
2. Stage 7 now has all its inputs. Its sum is ready at $84 + 15 = 99$ ns and its carry $C_8$ at $84 + 12 = 96$ ns.
3. The last output to settle is $S_7$. **Worst case: 99 ns.**

The general rule: $(n-1)\,t_{carry} + \max(t_{sum}, t_{carry})$.

## Carry-lookahead: computing every carry at once

The ripple adder is slow because $C_{i+1}$ is written in terms of $C_i$. But we can keep substituting until every carry depends only on the inputs and $C_0$. With $G_i = A_i B_i$ and $P_i = A_i \oplus B_i$, the rule $C_{i+1} = G_i + P_i C_i$ unrolls to

$$\begin{aligned}
C_1 &= G_0 + P_0 C_0\\
C_2 &= G_1 + P_1 G_0 + P_1 P_0 C_0\\
C_3 &= G_2 + P_2 G_1 + P_2 P_1 G_0 + P_2 P_1 P_0 C_0\\
C_4 &= G_3 + P_3 G_2 + P_3 P_2 G_1 + P_3 P_2 P_1 G_0 + P_3 P_2 P_1 P_0 C_0
\end{aligned}$$

Read $C_4$ in words: a carry leaves column 3 if column 3 generates one, or column 2 generates one and column 3 passes it on, or ... or $C_0$ comes in and all four columns pass it on.

Each carry is now a two-level AND–OR expression. Timing with gate delay $T$:

| Step | Ready at |
|---|---|
| all $P_i$ and $G_i$ | $T$ |
| all carries (one AND level, one OR level) | $3T$ |
| all sums $S_i = P_i \oplus C_i$ | $4T$ |

That is $4T$ for any width, against $(2n+1)T$ for ripple: for 16 bits, $4T$ against $33T$.

The catch is hardware. For 4 bits the carry logic alone needs $1 + 2 + 3 + 4 = 10$ AND gates and 4 OR gates, and $C_4$ needs a 5-input AND and a 5-input OR. For $n$ bits the largest gate has $n + 1$ inputs and the gate count grows as $n^2$. Real designs use 4-bit lookahead blocks, each producing a block generate and block propagate, and a second level of lookahead over the blocks. The delay then grows as $\log n$ rather than $n$, which is the honest summary: ripple is $O(n)$, multi-level lookahead is $O(\log n)$, and "constant time" holds only if gates of any fan-in are allowed.

$P_i$ can also be defined as $A_i + B_i$ for the carry equations (it gives the same carries, since when $A_i = B_i = 1$ the $G_i$ term already fires), but the sum still needs the XOR.

### Subtraction for free

To compute $A - B$ in two's complement, add $A$, the bitwise complement of $B$, and 1 (see [number representation](/lessons/number-representation)). Put an XOR on each $B_i$ with a control line $M$, and also feed $M$ into $C_0$. With $M = 0$ the circuit adds; with $M = 1$ it computes $A + B' + 1 = A - B$. Signed overflow is $C_n \oplus C_{n-1}$: the carries into and out of the sign bit differ.

## Multiplexers: a switch that can compute

A **multiplexer** (mux) picks one of its $2^k$ data inputs and copies it to the output, chosen by $k$ select lines. A 2:1 mux is $Y = S'I_0 + SI_1$. A 4:1 mux is

$$Y = S_1'S_0'I_0 + S_1'S_0 I_1 + S_1 S_0' I_2 + S_1 S_0 I_3.$$

Each data input is ANDed with one minterm of the select lines. So a $2^n$:1 mux can produce any function of $n$ variables: put the variables on the select lines and wire each data input to the constant 0 or 1 from the truth table.

You can do better. With $n - 1$ variables on the selects, each data input only has to be a function of the last variable, and there are just four such functions: $0$, $1$, $x$ and $x'$.

**Example.** Implement $f(A, B, C) = \sum m(1, 2, 6, 7)$ with a 4:1 mux.

1. Put $A$ and $B$ on the selects. For each pair of rows with the same $A, B$, look at how $f$ depends on $C$.
2. $AB = 00$: rows 0 and 1 give $f = 0, 1$, so $f = C$. Connect $I_0 = C$.
3. $AB = 01$: rows 2 and 3 give $1, 0$, so $I_1 = C'$.
4. $AB = 10$: rows 4 and 5 give $0, 0$, so $I_2 = 0$.
5. $AB = 11$: rows 6 and 7 give $1, 1$, so $I_3 = 1$.

```figure Any three-variable function fits in one 4:1 mux and at most an inverter: two variables pick the row pair, and each data input is 0, 1, C or C'.
<svg viewBox="0 0 620 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A four to one multiplexer with select lines A and B and data inputs C, C prime, 0 and 1 implementing a three variable function, with a table showing how each data input was chosen">
<rect width="620" height="310" fill="#f7f8fe"/>
<path d="M200,40 L300,75 L300,215 L200,250 Z" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="250" y="150" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">4:1</text>
<text x="250" y="170" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">MUX</text>
<polyline points="120,80 200,80" fill="none" stroke="#1b2160" stroke-width="2"/>
<text x="110" y="85" font-size="15" text-anchor="end" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">C</text>
<text x="207" y="85" font-size="12" text-anchor="start" fill="#64748b" font-family="sans-serif">I0</text>
<polyline points="120,125 200,125" fill="none" stroke="#1b2160" stroke-width="2"/>
<text x="110" y="130" font-size="15" text-anchor="end" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">C'</text>
<text x="207" y="130" font-size="12" text-anchor="start" fill="#64748b" font-family="sans-serif">I1</text>
<polyline points="120,170 200,170" fill="none" stroke="#1b2160" stroke-width="2"/>
<text x="110" y="175" font-size="15" text-anchor="end" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">0</text>
<text x="207" y="175" font-size="12" text-anchor="start" fill="#64748b" font-family="sans-serif">I2</text>
<polyline points="120,215 200,215" fill="none" stroke="#1b2160" stroke-width="2"/>
<text x="110" y="220" font-size="15" text-anchor="end" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">1</text>
<text x="207" y="220" font-size="12" text-anchor="start" fill="#64748b" font-family="sans-serif">I3</text>
<polyline points="230,236 230,280" fill="none" stroke="#1b2160" stroke-width="2"/>
<polyline points="270,222 270,280" fill="none" stroke="#1b2160" stroke-width="2"/>
<text x="230" y="298" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">S1 = A</text>
<text x="275" y="298" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">S0 = B</text>
<polyline points="300,145 360,145" fill="none" stroke="#1b2160" stroke-width="2"/>
<text x="368" y="150" font-size="16" text-anchor="start" fill="#e8553a" font-weight="bold" font-family="sans-serif">f</text>
<text x="420" y="70" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">A B</text>
<text x="468" y="70" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">f(0)</text>
<text x="516" y="70" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">f(1)</text>
<text x="564" y="70" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">input</text>
<text x="420" y="100" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0 0</text>
<text x="468" y="100" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0</text>
<text x="516" y="100" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1</text>
<text x="564" y="100" font-size="13" text-anchor="middle" fill="#2a3bd1" font-family="sans-serif">C</text>
<text x="420" y="130" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0 1</text>
<text x="468" y="130" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1</text>
<text x="516" y="130" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0</text>
<text x="564" y="130" font-size="13" text-anchor="middle" fill="#2a3bd1" font-family="sans-serif">C'</text>
<text x="420" y="160" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1 0</text>
<text x="468" y="160" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0</text>
<text x="516" y="160" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0</text>
<text x="564" y="160" font-size="13" text-anchor="middle" fill="#2a3bd1" font-family="sans-serif">0</text>
<text x="420" y="190" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1 1</text>
<text x="468" y="190" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1</text>
<text x="516" y="190" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1</text>
<text x="564" y="190" font-size="13" text-anchor="middle" fill="#2a3bd1" font-family="sans-serif">1</text>
<text x="492" y="235" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">f(0), f(1): output when C = 0, 1</text>
</svg>
```

Some facts that GATE builds questions on:

- A 2:1 mux is itself universal if constants are available: $\text{NOT}\,A = \text{mux}(A;\,1, 0)$ (select $A$, $I_0 = 1$, $I_1 = 0$) and $AB = \text{mux}(A;\,0, B)$.
- A $2^n$:1 mux tree built from 2:1 muxes needs $2^n - 1$ of them (a binary tree with $2^n$ leaves). A 16:1 mux needs 15 two-input muxes or $4 + 1 = 5$ four-input ones. A 64:1 mux needs $16 + 4 + 1 = 21$ four-input muxes.
- To read a cascade of muxes, write each one's equation $Y = S'I_0 + SI_1$ and substitute, innermost first.

A **demultiplexer** does the reverse: one input routed to one of $2^k$ outputs. It is the same circuit as a decoder with an enable input.

## Decoders, encoders and comparators

### Decoders

An $n$-to-$2^n$ **decoder** has $n$ inputs and $2^n$ outputs, and exactly one output is 1: output $i$ is the minterm $m_i$. A 2-to-4 decoder gives $A'B'$, $A'B$, $AB'$, $AB$. Decoders select memory chips from the high address bits and turn opcodes into control lines.

Since every output is a minterm, **a decoder plus OR gates builds any set of functions of the same inputs**. A full adder uses one 3-to-8 decoder and two 4-input ORs: $S = \sum m(1, 2, 4, 7)$ and $C_{out} = \sum m(3, 5, 6, 7)$. If the decoder's outputs are active-low (common in real chips), use NAND gates instead of OR, by De Morgan.

Bigger decoders from smaller ones: a 4-to-16 decoder from 2-to-4 decoders uses one decoder on the top two bits to enable one of four decoders on the bottom two bits, **5 decoders** in all. A 6-to-64 decoder from 3-to-8 decoders takes $1 + 8 = 9$.

### Encoders and priority encoders

An encoder does the reverse: $2^n$ input lines, one of them active, and the output is its index in binary. If two inputs might be active at once, a **priority encoder** reports the highest one. For four inputs with $D_3$ highest:

$$Y_1 = D_3 + D_2, \qquad Y_0 = D_3 + D_2' D_1, \qquad V = D_3 + D_2 + D_1 + D_0,$$

where $V$ says "some input is active" so that the output 00 for $D_0$ can be told apart from "nothing".

### Comparators

Two $n$-bit numbers are equal when every pair of bits is equal: $E = \prod_i (A_i \odot B_i)$, an AND of XNORs. For "greater than", scan from the top bit: $A > B$ if at the first position where they differ, $A$ has the 1.

## Delay, glitches and the critical path

The **propagation delay** of a combinational circuit is the time from the last input change to the last output settling. It is set by the **critical path**, the slowest route from any input to any output, counted in gate delays (or in given ns per gate). Count levels, not gates: gates side by side work at the same time.

Two-level SOP logic is fast (2 levels, plus an inverter level if complements aren't available) but may need wide gates. Breaking wide gates into trees of 2-input gates adds $\lceil \log_2 k \rceil$ levels for a $k$-input gate.

When inputs change, outputs can briefly show wrong values before settling: a **glitch** or **hazard**. In $f = AB + A'C$ with $B = C = 1$, the output should stay 1 as $A$ changes, but if the $A'$ inverter is slow, both terms can be 0 for an instant. Adding the consensus term $BC$, redundant in the algebra, holds the output at 1 and removes this **static-1 hazard**. That is one place where the "minimal" circuit is not the best one.

## Shortcuts and traps

- **Ripple delay:** $(2n + 1)T$ with gate delay $T$, or $(n - 1)t_c + \max(t_s, t_c)$ with full-adder delays. Read whether the question counts XOR as one gate delay and whether complements are free.
- **Lookahead is constant only on paper.** It assumes unlimited fan-in. With bounded fan-in it is $O(\log n)$.
- **Mux sizing:** an $n$-variable function needs a $2^{n-1}$:1 mux (plus an inverter for $x'$), or a $2^n$:1 mux with constants only.
- **Mux tree counts:** $2^n$ inputs from 2:1 muxes needs $2^n - 1$; from 4:1 muxes, add up $2^{n-2} + 2^{n-4} + \dots + 1$.
- **Decoder trees:** count one decoder for the top bits plus one per output group below it.
- **A decoder output is a minterm; an active-low output is a maxterm.** OR the minterms you want, or NAND the active-low lines.
- **Half adder versus full adder:** a half adder can't take a carry in. A full adder = 2 half adders + 1 OR.
- **Overflow** in signed addition is carry into the sign bit XOR carry out of it, not the carry out alone.

## Test yourself

<details><summary>1. A 16-bit ripple-carry adder is built from full adders whose carry-out appears 2 ns and sum 3 ns after their inputs settle. What is the worst-case addition time?</summary>

$(16 - 1) \times 2 + \max(3, 2) = 30 + 3 =$ **33 ns**.
</details>

<details><summary>2. Write the carry C3 of a lookahead adder in terms of G, P and C0.</summary>

$C_3 = G_2 + P_2 G_1 + P_2 P_1 G_0 + P_2 P_1 P_0 C_0$.
</details>

<details><summary>3. Implement f(A,B,C) = Σm(0, 3, 5, 6) with a 4:1 mux, A and B on the selects.</summary>

$AB = 00$: rows 0, 1 give 1, 0, so $I_0 = C'$. $AB = 01$: rows 2, 3 give 0, 1, so $I_1 = C$. $AB = 10$: rows 4, 5 give 0, 1, so $I_2 = C$. $AB = 11$: rows 6, 7 give 1, 0, so $I_3 = C'$. (This is $f = (A \oplus B \oplus C)'$, the XNOR of all three.)
</details>

<details><summary>4. How many 2-to-4 decoders, each with an enable, are needed to build a 4-to-16 decoder?</summary>

**5**: one on the two high bits whose four outputs enable four decoders on the two low bits.
</details>

<details><summary>5. What does a 2:1 mux compute if its select is A, its input I0 is B and its input I1 is B prime?</summary>

$Y = A'B + AB' = A \oplus B$. A single 2:1 mux plus an inverter makes an XOR.
</details>

<details><summary>6. How many 2:1 multiplexers are needed to build a 32:1 multiplexer?</summary>

**31** ($16 + 8 + 4 + 2 + 1$).
</details>

<details><summary>7. Why does the function AB + A'C glitch, and what fixes it?</summary>

With $B = C = 1$ the output should be 1 whatever $A$ is, but as $A$ switches, the term $AB$ may turn off before $A'C$ turns on, so the output dips to 0 for a moment. Adding the consensus term $BC$ keeps a 1 on the output throughout.
</details>
