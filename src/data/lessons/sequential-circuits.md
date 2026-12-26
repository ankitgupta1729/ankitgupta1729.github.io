---
slug: sequential-circuits
title: Sequential circuits: flip-flops, counters and state machines
subject: Digital logic
unit: Sequential circuits
exams: gate
level: Beginner to exam level
summary: See how feedback lets a circuit remember a bit, tell latches from flip-flops, use the SR, JK, D and T characteristic and excitation tables, design and analyse counters (ripple, synchronous, ring, Johnson), draw Mealy and Moore state machines, and find the fastest safe clock from setup and hold times.
refs:
  - MIT OpenCourseWare 6.004: Computation Structures | https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/
  - Wikipedia: Flip-flop (electronics) | https://en.wikipedia.org/wiki/Flip-flop_(electronics)
  - Wikipedia: Counter (digital) | https://en.wikipedia.org/wiki/Counter_(digital)
  - Wikipedia: Finite-state machine | https://en.wikipedia.org/wiki/Finite-state_machine
sims:
  - computer | Inside a computer in 3D
---

## A circuit that remembers

Press a lift button and let go. The light stays on. Something in the circuit kept the fact "someone pressed" after the press itself was gone. A [combinational circuit](/lessons/combinational-circuits) can't do that: its outputs depend only on what its inputs are right now.

The trick is **feedback**. Feed a gate's output back into its own input and the circuit can hold itself in one of two stable states. That held bit is memory, and every register, counter and processor state is built from it. Circuits whose outputs depend on the past as well as the present are **sequential**.

## The SR latch: two gates holding each other

Cross-couple two NOR gates: the output of each is an input of the other.

```figure The SR latch. Each NOR gate's output feeds the other, so once Q is 1 it keeps Q' at 0, which keeps Q at 1.
<svg viewBox="0 0 660 285" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SR latch made of two cross-coupled NOR gates with a table of its behaviour">
<rect width="660" height="285" fill="#f7f8fe"/>
<path d="M200,60.0 Q227.5,60.0 250,80 Q227.5,100.0 200,100.0 Q215.0,80 200,60.0 Z" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<circle cx="255" cy="80" r="5" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<path d="M200,180.0 Q227.5,180.0 250,200 Q227.5,220.0 200,220.0 Q215.0,200 200,180.0 Z" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<circle cx="255" cy="200" r="5" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<polyline points="60,70 200,70" fill="none" stroke="#1b2160" stroke-width="2"/>
<text x="48" y="75" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">R</text>
<polyline points="60,210 200,210" fill="none" stroke="#1b2160" stroke-width="2"/>
<text x="48" y="215" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">S</text>
<polyline points="260,80 350,80" fill="none" stroke="#1b2160" stroke-width="2"/>
<text x="360" y="85" font-size="15" text-anchor="start" fill="#e8553a" font-weight="bold" font-family="sans-serif">Q</text>
<polyline points="260,200 350,200" fill="none" stroke="#1b2160" stroke-width="2"/>
<text x="360" y="205" font-size="15" text-anchor="start" fill="#e8553a" font-weight="bold" font-family="sans-serif">Q'</text>
<polyline points="290,80 290,115 150,165 150,190 200,190" fill="none" stroke="#1b2160" stroke-width="2"/>
<circle cx="290" cy="80" r="3.5" fill="#1b2160"/>
<polyline points="305,200 305,165 165,115 165,90 200,90" fill="none" stroke="#1b2160" stroke-width="2"/>
<circle cx="305" cy="200" r="3.5" fill="#1b2160"/>
<text x="440" y="70" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">S</text>
<text x="485" y="70" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">R</text>
<text x="530" y="70" font-size="13" text-anchor="start" fill="#1b2160" font-weight="bold" font-family="sans-serif">Q next</text>
<text x="440" y="102" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0</text>
<text x="485" y="102" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0</text>
<text x="530" y="102" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">Q (hold)</text>
<text x="440" y="134" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0</text>
<text x="485" y="134" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1</text>
<text x="530" y="134" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">0 (reset)</text>
<text x="440" y="166" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1</text>
<text x="485" y="166" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0</text>
<text x="530" y="166" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">1 (set)</text>
<text x="440" y="198" font-size="13" text-anchor="middle" fill="#e8553a" font-family="sans-serif">1</text>
<text x="485" y="198" font-size="13" text-anchor="middle" fill="#e8553a" font-family="sans-serif">1</text>
<text x="530" y="198" font-size="13" text-anchor="start" fill="#e8553a" font-family="sans-serif">not allowed</text>
<text x="440" y="250" font-size="12" text-anchor="start" fill="#64748b" font-family="sans-serif">S = R = 1 drives both outputs to 0,</text>
<text x="440" y="266" font-size="12" text-anchor="start" fill="#64748b" font-family="sans-serif">and releasing both at once is a race</text>
</svg>
```

Follow it through. Say $Q = 1$, so $Q' = 0$. With $S = R = 0$, the top gate computes $(R + Q')' = (0 + 0)' = 1$, so $Q$ stays 1, and the bottom gate computes $(S + Q)' = 0$. The circuit holds 1 with no input at all. By symmetry it also holds 0.

- $S = 1$ (set) forces the bottom gate to 0, so $Q' = 0$ and then $Q = 1$.
- $R = 1$ (reset) forces $Q = 0$.
- $S = R = 1$ forces **both** outputs to 0, so $Q'$ is no longer the complement of $Q$. Worse, if both return to 0 at the same moment, the latch falls into whichever state the faster gate decides: a **race**. That input is not allowed.

The same latch built from NAND gates has **active-low** inputs ($\bar S$, $\bar R$): it holds when both are 1 and the forbidden input is 00.

### Adding a clock: the gated D latch

Put an AND gate in front of each input, both enabled by a signal $C$ (the clock or enable), and feed $D$ and $D'$ into them. Now $S$ and $R$ can never both be 1, which removes the forbidden case. When $C = 1$ the latch is **transparent**: $Q$ follows $D$. When $C = 0$ it holds whatever was there.

## Latches versus edge-triggered flip-flops

Transparency is a problem. If the output of a latch feeds logic that comes back to its own input, a change can race around the loop several times while the clock is high. We want the state to change **once per clock cycle, at one instant**.

An **edge-triggered flip-flop** does this. It samples $D$ only at the rising (or falling) edge of the clock and ignores $D$ the rest of the time. The usual construction is **master–slave**: two D latches in series with opposite enables. While the clock is low the master follows $D$ and the slave holds; when the clock rises the master freezes and the slave copies it. The output can change only at the rising edge.

```figure The same D input fed to a D latch and to a rising-edge D flip-flop. The latch copies every change while the clock is high, including the short pulse; the flip-flop only looks at the instants marked by the dashed lines.
<svg viewBox="0 0 600 275" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timing diagram of clock, data input D, output of a D latch and output of a rising edge triggered D flip-flop">
<rect width="600" height="275" fill="#f7f8fe"/>
<line x1="146" y1="20" x2="146" y2="245" stroke="#64748b" stroke-dasharray="3 4" stroke-width="1"/>
<line x1="258" y1="20" x2="258" y2="245" stroke="#64748b" stroke-dasharray="3 4" stroke-width="1"/>
<line x1="370" y1="20" x2="370" y2="245" stroke="#64748b" stroke-dasharray="3 4" stroke-width="1"/>
<line x1="482" y1="20" x2="482" y2="245" stroke="#64748b" stroke-dasharray="3 4" stroke-width="1"/>
<text x="78" y="62" font-size="13" text-anchor="end" fill="#1b2160" font-weight="bold" font-family="sans-serif">clock</text>
<polyline points="90,70 146,70 146,44 202,44 202,70 258,70 258,44 314,44 314,70 370,70 370,44 426,44 426,70 482,70 482,44 538,44 538,70 566,70" fill="none" stroke="#1b2160" stroke-width="2.5"/>
<text x="78" y="117" font-size="13" text-anchor="end" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">D</text>
<polyline points="90,125 118,125 118,99 174,99 174,125 230,125 230,99 342,99 342,125 392.4,125 392.4,99 412,99 412,125 566,125" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<text x="78" y="172" font-size="13" text-anchor="end" fill="#b7791f" font-weight="bold" font-family="sans-serif">Q latch</text>
<polyline points="90,180 146,180 146,154 174,154 174,180 258,180 258,154 370,154 370,180 392.4,180 392.4,154 412,154 412,180 566,180" fill="none" stroke="#b7791f" stroke-width="2.5"/>
<text x="78" y="227" font-size="13" text-anchor="end" fill="#e8553a" font-weight="bold" font-family="sans-serif">Q flip-flop</text>
<polyline points="90,235 146,235 146,209 370,209 370,235 566,235" fill="none" stroke="#e8553a" stroke-width="2.5"/>
<text x="146" y="262" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">rising edges</text>
<text x="431.6" y="113" font-size="12" text-anchor="start" fill="#2a3bd1" font-family="sans-serif">short pulse</text>
</svg>
```

> A latch is level-sensitive (it watches its input for as long as the clock is high). A flip-flop is edge-triggered (it looks once per edge).

## The four flip-flops and their tables

All four are edge-triggered here. $Q$ is the present state and $Q^+$ the state after the next clock edge.

| Type | Behaviour | Characteristic equation |
|---|---|---|
| **SR** | 00 hold, 01 reset, 10 set, 11 not allowed | $Q^+ = S + R'Q$, with $SR = 0$ |
| **JK** | 00 hold, 01 reset, 10 set, **11 toggle** | $Q^+ = JQ' + K'Q$ |
| **D** | $Q^+ = D$ | $Q^+ = D$ |
| **T** | 0 hold, 1 toggle | $Q^+ = T \oplus Q$ |

The JK flip-flop is the SR flip-flop with the forbidden input given a job. Trace one: start at $Q = 0$ and apply $(J,K) = (1,0), (1,1), (0,0), (1,1), (0,1)$. Set gives 1; toggle gives 0; hold keeps 0; toggle gives 1; reset gives 0. So $Q$ runs **1, 0, 0, 1, 0**.

### Excitation tables: which input causes this change?

For design you need the reverse question: to go from $Q$ to $Q^+$, what must the inputs be? X means "either".

| $Q \to Q^+$ | S R | J K | D | T |
|---|---|---|---|---|
| 0 → 0 | 0 X | 0 X | 0 | 0 |
| 0 → 1 | 1 0 | 1 X | 1 | 1 |
| 1 → 0 | 0 1 | X 1 | 0 | 1 |
| 1 → 1 | X 0 | X 0 | 1 | 0 |

The JK table has the most Xs, which is why JK designs often need the least logic. The D column is just $Q^+$ and the T column is $Q \oplus Q^+$.

### Converting one flip-flop into another

Write the wanted characteristic and solve for the available inputs:

- **T from JK:** $J = K = T$.
- **D from JK:** $J = D$, $K = D'$.
- **T from D:** $D = T \oplus Q$.
- **JK from D:** $D = JQ' + K'Q$ (the JK equation itself).

### The race-around condition

If a JK flip-flop is built as a level-triggered latch and $J = K = 1$, the output toggles, and if the clock is still high after one propagation delay, it toggles again, and again. The final value depends on how long the clock stayed high. Cures: make the clock pulse shorter than the propagation delay (fragile), or use a master–slave or edge-triggered design (standard).

## Registers and counters

A **register** is $n$ D flip-flops sharing one clock, storing an $n$-bit word. A **shift register** chains them so each clock moves every bit one place: serial-in serial-out, serial-in parallel-out, parallel-in serial-out, parallel-in parallel-out. A universal shift register can load, shift left, shift right or hold, chosen by a mux in front of each flip-flop.

### Ripple (asynchronous) counters

Connect T flip-flops with $T = 1$ (toggle every time) and clock each one from the output of the one before. Bit 0 toggles every clock; bit 1 toggles each time bit 0 falls; and so on. With falling-edge flip-flops, this counts up 0, 1, 2, ...

It is cheap but slow to settle: the change ripples through one flip-flop after another. With $n$ flip-flops of propagation delay $t_{pd}$, the count is correct only after $n \cdot t_{pd}$. If the count must be valid before the next clock, then $f_{max} = 1 / (n\, t_{pd})$. For 4 flip-flops at 10 ns each: 40 ns, **25 MHz**. In between, the counter passes through wrong values (going from 0111 to 1000 it briefly shows 0110, 0100, 0000), which is a problem for any logic that decodes it.

**Mod-N ripple counter.** For mod 10 (decade), detect the first unwanted count, 1010, with a NAND of $Q_3$ and $Q_1$ and use it to clear all flip-flops asynchronously. The counter shows 0 to 9; state 1010 exists for a few nanoseconds only.

### Synchronous counters

All flip-flops share the same clock. A binary up counter with T flip-flops toggles bit $i$ exactly when all lower bits are 1:

$$T_0 = 1, \quad T_1 = Q_0, \quad T_2 = Q_1 Q_0, \quad T_3 = Q_2 Q_1 Q_0.$$

Every output changes at the same moment, so the delay is one flip-flop plus the AND logic, independent of $n$ if the AND gates are wide enough. With $t_{pd} = 10$ ns and an AND delay of 5 ns, $f_{max} = 1/15\ \text{ns} \approx$ **66.7 MHz**, whatever the width.

### Ring and Johnson counters

A **ring counter** is a shift register whose last output feeds the first input, preloaded with a single 1: 1000, 0100, 0010, 0001, 1000... It has $n$ states with $n$ flip-flops, and each state is decoded by one output with no gates.

A **Johnson (twisted-ring) counter** feeds back the **complement** of the last output. With 3 flip-flops it runs 000, 001, 011, 111, 110, 100 and back: **$2n$ states** with $n$ flip-flops. Each state can be decoded with one 2-input AND gate.

### Designing a counter, and the self-start check

Design that 3-bit sequence 000 → 001 → 011 → 111 → 110 → 100 → 000 with D flip-flops, bits $Q_2 Q_1 Q_0$.

1. **Next-state table.** For each used state write the next one. States 010 and 101 never occur, so their next states are don't cares.
2. **One map per flip-flop input.** With D flip-flops, $D_i$ is just bit $i$ of the next state. The maps (with the two don't cares) simplify to $D_2 = Q_1$, $D_1 = Q_0$, $D_0 = Q_2'$.
3. **Check the unused states.** Put them into the equations: 010 goes to 101, and 101 goes to 010. They form a loop of their own. If noise ever puts the counter into 010, it will never return to the main sequence. This counter is **not self-starting**, the classic Johnson lockout. The fix is to choose the don't cares on purpose. Sending 101 to 011 instead gives $D_0 = Q_2' + Q_1'Q_0$ (with $D_2$ and $D_1$ unchanged); now 010 goes to 101 and then 011, back on the main cycle. A reset input is the other usual fix.

> After designing any counter with don't cares, always trace where the unused states go.

## State machines: Mealy and Moore

Any sequential circuit is a **finite-state machine**: a set of states (stored in flip-flops), a next-state function and an output function. $N$ states need $\lceil \log_2 N \rceil$ flip-flops.

- In a **Moore** machine the output depends only on the present state.
- In a **Mealy** machine it depends on the state **and** the present input. Outputs are written on the arrows as input/output.

A Mealy machine usually needs fewer states and responds in the same cycle; a Moore output is steadier because it changes only on clock edges.

### Example: detect 101, overlaps allowed

Output 1 whenever the last three bits are 101. Ask what the machine must remember: whether the tail of the input so far is nothing useful, "1", or "10".

```figure Mealy detector for 101. The output 1 is on the arrow taken when a 1 arrives after "10"; that 1 is also the start of the next possible 101, so the machine goes to "seen 1", not back to the start.
<svg viewBox="0 0 600 265" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mealy machine with three states that outputs 1 whenever the last three input bits are 1 0 1">
<rect width="600" height="265" fill="#f7f8fe"/>
<defs><marker id="ah64748b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#64748b"/></marker><marker id="ahe8553a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#e8553a"/></marker></defs>
<circle cx="110" cy="140" r="26" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="110" y="145" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">S0</text>
<circle cx="300" cy="140" r="26" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="300" y="145" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">S1</text>
<circle cx="490" cy="140" r="26" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="490" y="145" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">S2</text>
<path d="M98,116 C74,60 146,60 122,116" fill="none" stroke="#64748b" stroke-width="2" marker-end="url(#ah64748b)"/><text x="110" y="68" font-size="14" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0/0</text>
<path d="M288,116 C264,60 336,60 312,116" fill="none" stroke="#64748b" stroke-width="2" marker-end="url(#ah64748b)"/><text x="300" y="68" font-size="14" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1/0</text>
<path d="M136,132 L271,132" stroke="#64748b" stroke-width="2" marker-end="url(#ah64748b)"/><text x="203" y="122" font-size="14" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1/0</text>
<path d="M326,132 L461,132" stroke="#64748b" stroke-width="2" marker-end="url(#ah64748b)"/><text x="393" y="122" font-size="14" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0/0</text>
<path d="M466,154 Q395,190 326,154" fill="none" stroke="#e8553a" stroke-width="2.5" marker-end="url(#ahe8553a)"/><text x="395" y="192" font-size="14" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">1/1</text>
<path d="M478,163 Q300,290 122,163" fill="none" stroke="#64748b" stroke-width="2" marker-end="url(#ah64748b)"/><text x="300" y="240" font-size="14" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0/0</text>
<path d="M30,140 L82,140" stroke="#64748b" stroke-width="2" marker-end="url(#ah64748b)"/>
<text x="110" y="184" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">seen nothing</text>
<text x="300" y="184" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">seen 1</text>
<text x="510" y="184" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">seen 10</text>
</svg>
```

On input 0110101 the outputs are 0000101: the pattern ends at positions 5 and 7, and the two occurrences share a 1. Three states, so two flip-flops.

A Moore version needs a fourth state, "just saw 101", whose output is 1. Try it below: a string is accepted exactly when it ends in 101, which is when the Moore output is 1.

```widget dfa
{"title":"Moore detector for 101","states":["S0","S1","S2","S3"],"start":"S0","accept":["S3"],"alphabet":["0","1"],
 "delta":{"S0,0":"S0","S0,1":"S1","S1,0":"S2","S1,1":"S1","S2,0":"S0","S2,1":"S3","S3,0":"S2","S3,1":"S1"},
 "pos":{"S0":[80,150],"S1":[200,150],"S2":[320,150],"S3":[440,150]},"examples":["0110101","1001","10101","110"]}
```

The most common error is the arrow out of S3 (or S2 in Mealy) on the next bit. After 101, a 0 leaves "10", which is half a new match: go to S2, not S0.

## Timing: setup, hold and the fastest clock

A flip-flop needs its input **stable for a setup time $t_{su}$ before the clock edge** and a **hold time $t_h$ after it**. Its output changes a **clock-to-Q delay $t_{cq}$** after the edge. Between two flip-flops sits combinational logic with a longest delay $t_{comb}$ and a shortest delay $t_{comb,min}$.

**Setup constraint** (the clock can't be too fast): data launched at one edge must arrive a setup time before the next.

$$T_{clk} \ge t_{cq} + t_{comb} + t_{su}.$$

**Hold constraint** (the logic can't be too fast): the new data must not reach the next flip-flop before it has finished holding the old value.

$$t_{cq} + t_{comb,min} \ge t_h.$$

The clock period does not appear in the hold constraint, so a hold violation can't be fixed by slowing the clock; you must add delay in the path.

**Worked example.** $t_{cq} = 3$ ns, longest logic 12 ns, shortest logic 1 ns, $t_{su} = 2$ ns, $t_h = 1.5$ ns.

- $T_{clk} \ge 3 + 12 + 2 = 17$ ns, so $f_{max} = 1/17\ \text{ns} \approx$ **58.8 MHz**.
- Hold: $3 + 1 = 4 \ge 1.5$, satisfied.

With **clock skew** $\delta$ (the receiving flip-flop's clock arriving $\delta$ later than the sender's), the setup bound relaxes to $T_{clk} \ge t_{cq} + t_{comb} + t_{su} - \delta$ and the hold bound tightens to $t_{cq} + t_{comb,min} \ge t_h + \delta$. Skew helps one constraint exactly as much as it hurts the other.

## Shortcuts and traps

- **SR = 11** is forbidden for SR latches and flip-flops; for JK it means toggle. For a NAND latch the forbidden input is 00.
- **Characteristic versus excitation:** the first tells you $Q^+$ from the inputs; the second tells you the inputs from the transition $Q \to Q^+$. Design uses excitation tables.
- **Counting states:** ring counter $n$, Johnson $2n$, binary $2^n$. Unused states: $2^n - n$ and $2^n - 2n$.
- **Ripple counter speed** degrades with $n$; synchronous does not. A mod-$N$ ripple counter clears at count $N$, not $N - 1$.
- **Self-starting:** trace every unused state after any design with don't cares.
- **Overlapping sequence detectors:** after a match, keep the longest suffix that is still a prefix of the pattern.
- **Mealy has one fewer state** than Moore for a typical detector, and its output can change in the middle of a cycle when the input changes.
- **Hold violations** don't depend on the clock frequency.

## Test yourself

<details><summary>1. A JK flip-flop starts at Q = 1. The inputs at the next four clock edges are JK = 11, 00, 10, 01. What is Q after each edge?</summary>

Toggle to **0**, hold **0**, set **1**, reset **0**.
</details>

<details><summary>2. How many flip-flops does a mod-12 counter need, and how many states does a Johnson counter with that many flip-flops have?</summary>

$\lceil \log_2 12 \rceil = 4$ flip-flops. A 4-bit Johnson counter has $2 \times 4 = 8$ states.
</details>

<details><summary>3. Make a T flip-flop from a D flip-flop.</summary>

Feed $D = T \oplus Q$. With $T = 0$, $D = Q$ (hold); with $T = 1$, $D = Q'$ (toggle).
</details>

<details><summary>4. A 5-bit ripple counter uses flip-flops with 8 ns propagation delay. What is the highest clock frequency at which the count is always settled before the next clock edge?</summary>

$5 \times 8 = 40$ ns, so $f_{max} = 1/40$ ns $=$ **25 MHz**.
</details>

<details><summary>5. Clock-to-Q is 2 ns, setup is 1 ns, and the longest logic path between registers is 7 ns. What is the minimum clock period with no skew?</summary>

$2 + 7 + 1 =$ **10 ns** (100 MHz).
</details>

<details><summary>6. How many states does a Mealy machine need to detect the overlapping pattern 1101, and why?</summary>

**4**: it must remember the longest tail of the input that matches the start of 1101, which is one of "", "1", "11" or "110". On a 1 after "110" it outputs 1 and goes to "1" (the last 1 can start a new match).
</details>

<details><summary>7. In a 2-bit circuit of D flip-flops with D1 = Q0 and D0 = Q1 prime, starting from Q1Q0 = 00, list the states.</summary>

00 → 01 → 11 → 10 → 00. It is a 2-bit Johnson counter, which happens to count in Gray code.
</details>
