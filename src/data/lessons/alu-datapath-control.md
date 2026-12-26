---
slug: alu-datapath-control
title: The ALU, the datapath and the control unit
subject: Computer architecture
unit: Computer organisation and architecture
exams: gate, iiith
level: Beginner to exam level
summary: How the parts of a processor (registers, ALU, memories, multiplexers) are wired into a datapath, which control signals each instruction sets, why the slowest instruction fixes a single-cycle clock, and how hardwired and microprogrammed control units differ, with the bit-counting questions GATE asks about control words.
refs:
  - NPTEL: Computer Architecture and Organization (IIT Kharagpur) | https://nptel.ac.in/courses/106105163
  - MIT OpenCourseWare 6.004: Computation Structures | https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/
  - Wikipedia: Datapath | https://en.wikipedia.org/wiki/Datapath
  - Wikipedia: Microcode | https://en.wikipedia.org/wiki/Microcode
  - Wikipedia: Control unit | https://en.wikipedia.org/wiki/Control_unit
sims:
  - computer | Inside a computer in 3D
---

## A room full of switches

Picture a small workshop: a cupboard of labelled jars (the registers), a calculator (the ALU), a big library down the corridor (memory), and pipes between them with valves on every pipe. Nothing in the room "knows" how to add two numbers from memory. What makes it happen is someone opening and closing the right valves in the right order: open the pipe from jar 3 to the calculator, set the calculator to "add", open the pipe from the calculator back to jar 1.

That is exactly how a processor is built. The **datapath** is the plumbing: storage, functional units and the wires and multiplexers between them. The **control unit** is the valve operator: for each instruction, and each step of it, it sets a bundle of on/off **control signals**. This lesson builds both, using pieces covered elsewhere: the ALU is made of [adders and multiplexers](/lessons/combinational-circuits), the registers of [flip-flops](/lessons/sequential-circuits), and the instructions it runs are described in [machine instructions and addressing modes](/lessons/instructions-and-addressing-modes).

## The ALU and its flags

The **arithmetic logic unit** takes two $n$-bit inputs and a few **function-select** bits, and produces an $n$-bit result. A typical ALU offers add, subtract, AND, OR, XOR, NOT, shifts and set-less-than; subtraction is addition of the two's complement (invert, then add 1 through the carry-in), so the same adder does both.

Beside the result it sets **status flags**, which conditional branches test:

| Flag | Set when |
|---|---|
| **Z** (zero) | the result is all zeros |
| **N** (negative, sign) | the result's top bit is 1 |
| **C** (carry) | there is a carry out of the top bit (unsigned overflow) |
| **V** (overflow) | the signed result is wrong: two operands of the same sign gave a result of the other sign |

Two 8-bit examples make the C/V difference concrete:

- $\texttt{0x7F} + \texttt{0x01} = \texttt{0x80}$: as signed numbers $127 + 1$ came out as $-128$, so **V = 1**; there is no carry out of bit 7, so C = 0; N = 1, Z = 0.
- $\texttt{0xFF} + \texttt{0x01} = \texttt{0x00}$: unsigned $255 + 1$ wrapped to 0, so **C = 1**; as signed numbers $-1 + 1 = 0$ is right, so V = 0; Z = 1, N = 0.

The overflow flag equals the XOR of the carry into the top bit and the carry out of it (the [number representation](/lessons/number-representation) lesson proves this).

## Register transfers and the single-bus processor

We describe what the datapath does with **register transfer notation**: `R1 ← R2 + R3` means "the sum of R2 and R3 is written into R1 at the next clock edge". Each such transfer is a **micro-operation**, and an instruction is a sequence of them.

The simplest organisation joins everything to **one shared internal bus**. The processor has a PC, an instruction register IR, a memory address register MAR, a memory data register MDR, general registers, and the ALU with a register **Y** holding one input and a register **Z** holding the output. Each register has an "out" signal (drive the bus) and an "in" signal (load from the bus). Because there is only one bus, **only one register can drive it in each step**; that is why Y and Z exist.

Fetching any instruction takes three steps:

| Step | Signals | Meaning |
|---|---|---|
| 1 | PCout, MARin, Read, Select4, Add, Zin | send PC to memory; compute PC + 4 in the ALU |
| 2 | Zout, PCin, Yin, WMFC | PC ← PC + 4; wait for memory |
| 3 | MDRout, IRin | IR ← the fetched word |

Now the instruction `ADD R1, (R3)`, meaning $R1 \leftarrow R1 + M[R3]$:

| Step | Signals | Meaning |
|---|---|---|
| 4 | R3out, MARin, Read | start reading memory at the address in R3 |
| 5 | R1out, Yin, WMFC | park R1 in Y while memory works |
| 6 | MDRout, SelectY, Add, Zin | Z ← Y + MDR |
| 7 | Zout, R1in, End | R1 ← Z; start the next fetch |

Seven steps in all. A register-only `ADD R1, R2` would need six (steps 4 to 6: R1out, Yin; R2out, SelectY, Add, Zin; Zout, R1in, End). A **two-bus** or **three-bus** organisation lets two operands travel at once and the result return on a third bus, cutting the step count at the price of more wires.

## The single-cycle datapath

Modern textbooks (and GATE) more often use the RISC datapath, built from separate units with point-to-point wires. In a **single-cycle** design every instruction completes in one long clock cycle.

```figure A single-cycle RISC datapath. Blue boxes hold state, the ALU computes, grey trapezoid-like boxes are multiplexers, and coral labels are control signals. The write-back path at the bottom carries either the ALU result or the loaded word back into the register file.
<svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Single-cycle datapath with PC, instruction memory, register file, sign extend, ALU source multiplexer, ALU, data memory and write-back multiplexer, labelled with control signals">
<rect width="560" height="330" fill="#f7f8fe"/>
<defs><marker id="dp" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#1b2160"/></marker></defs>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<g fill="#fff" stroke="#2a3bd1" stroke-width="2">
<rect x="10" y="150" width="38" height="50"/><rect x="66" y="130" width="84" height="90"/><rect x="188" y="115" width="92" height="120"/><rect x="408" y="135" width="78" height="80"/></g>
<text x="29" y="180" text-anchor="middle" font-weight="bold">PC</text>
<text x="108" y="168" text-anchor="middle">instr.</text><text x="108" y="185" text-anchor="middle">memory</text>
<text x="234" y="168" text-anchor="middle">register</text><text x="234" y="185" text-anchor="middle">file</text>
<text x="447" y="170" text-anchor="middle">data</text><text x="447" y="187" text-anchor="middle">memory</text>
<ellipse cx="234" cy="275" rx="40" ry="16" fill="#fff" stroke="#64748b" stroke-width="2"/><text x="234" y="280" text-anchor="middle">sign-ext</text>
<rect x="300" y="160" width="20" height="62" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
<rect x="500" y="150" width="20" height="62" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
<polygon points="336,120 386,140 386,205 336,225 336,186 346,172 336,158" fill="#fde8e3" stroke="#e8553a" stroke-width="2"/>
<text x="366" y="177" text-anchor="middle" font-weight="bold">ALU</text>
<rect x="66" y="30" width="54" height="36" fill="#fff" stroke="#64748b" stroke-width="2"/><text x="93" y="53" text-anchor="middle">+4</text>
<g stroke="#1b2160" stroke-width="1.6" fill="none">
<path d="M48,175 L66,175" marker-end="url(#dp)"/>
<path d="M57,175 L57,48 L66,48" marker-end="url(#dp)"/>
<path d="M150,175 L188,175" marker-end="url(#dp)"/>
<path d="M165,175 L165,275 L194,275" marker-end="url(#dp)"/>
<path d="M280,145 L336,145" marker-end="url(#dp)"/>
<path d="M280,178 L300,178" marker-end="url(#dp)"/>
<path d="M274,275 L290,275 L290,205 L300,205" marker-end="url(#dp)"/>
<path d="M320,191 L336,198" marker-end="url(#dp)"/>
<path d="M386,165 L408,165" marker-end="url(#dp)"/>
<path d="M395,165 L395,125 L492,125 L492,165 L500,165" marker-end="url(#dp)"/>
<path d="M292,178 L292,232 L398,232 L398,195 L408,195" marker-end="url(#dp)"/>
<path d="M486,195 L500,195" marker-end="url(#dp)"/>
<path d="M520,181 L540,181 L540,310 L176,310 L176,220 L188,220" marker-end="url(#dp)"/>
<path d="M120,48 L140,48 L140,14 L4,14 L4,175 L10,175" marker-end="url(#dp)"/>
</g>
<g fill="#e8553a"><text x="234" y="105" text-anchor="middle">RegWrite</text><text x="310" y="245" text-anchor="middle">ALUSrc</text><text x="375" y="250" text-anchor="middle">ALU op</text><text x="447" y="108" text-anchor="middle">MemRead, MemWrite</text><text x="535" y="232" text-anchor="end">MemtoReg</text></g>
<text x="360" y="300" text-anchor="middle" fill="#15803d">write-back: ALU result or loaded word</text>
<text x="200" y="36" fill="#64748b">next PC (branch adder and its multiplexer not drawn)</text>
</g></svg>
```

Follow a **load word**, `lw r2, 8(r1)`, through it:

1. The PC addresses the instruction memory; the instruction comes out.
2. The register file reads r1; the sign-extend unit widens the 16-bit offset 8 to 32 bits.
3. The ALUSrc multiplexer picks the extended offset (not a register), and the ALU adds: address $= r1 + 8$.
4. The data memory reads that address.
5. The MemtoReg multiplexer picks the memory output, and it is written into r2.

An R-type `add` uses the second register instead of the offset, skips memory, and writes the ALU result. A `sw` reads two registers, computes the address, and writes memory; it writes no register. A `beq` subtracts the two registers and, if the ALU's Zero flag is 1, loads the PC with PC + 4 + (offset × 4).

### The control signals

The **main control** looks only at the opcode and sets:

| Instruction | RegDst | ALUSrc | MemtoReg | RegWrite | MemRead | MemWrite | Branch | ALUOp |
|---|---|---|---|---|---|---|---|---|
| R-type | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 10 |
| lw | 0 | 1 | 1 | 1 | 1 | 0 | 0 | 00 |
| sw | X | 1 | X | 0 | 0 | 1 | 0 | 00 |
| beq | X | 0 | X | 0 | 0 | 0 | 1 | 01 |

RegDst chooses which instruction field names the destination register (the `rd` field for R-type, `rt` for loads). X means "don't care": sw and beq write no register, so it doesn't matter what the write-back multiplexers choose. **RegWrite and MemWrite are never don't-cares**: a stray write would corrupt state. A small second decoder, the **ALU control**, combines ALUOp with the instruction's function field to pick add, subtract, AND, OR or set-less-than. Splitting control in two like this keeps each decoder small.

## Cycle time: the slowest instruction rules

In a single-cycle machine the clock must be long enough for the **longest path** any instruction takes. Suppose:

| Unit | Delay |
|---|---|
| instruction memory | 250 ps |
| register read | 100 ps |
| ALU | 150 ps |
| data memory | 250 ps |
| register write | 100 ps |

(Multiplexers, sign extension and wires are ignored, as exams usually do.)

```figure Each instruction class uses a different chain of units. The load uses all five, so it sets the single-cycle clock at 850 ps; a branch is finished after 500 ps but must wait out the rest of the cycle.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stacked bars of delay for lw 850, sw 750, R-type 600 and beq 500 picoseconds, with the clock line at 850">
<rect width="560" height="280" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<rect x="90.0" y="50" width="105.0" height="30" fill="#2a3bd1" stroke="#fff"/><rect x="195.0" y="50" width="42.0" height="30" fill="#7c3aed" stroke="#fff"/><rect x="237.0" y="50" width="63.0" height="30" fill="#e8553a" stroke="#fff"/><rect x="300.0" y="50" width="105.0" height="30" fill="#b7791f" stroke="#fff"/><rect x="405.0" y="50" width="42.0" height="30" fill="#15803d" stroke="#fff"/>
<rect x="90.0" y="95" width="105.0" height="30" fill="#2a3bd1" stroke="#fff"/><rect x="195.0" y="95" width="42.0" height="30" fill="#7c3aed" stroke="#fff"/><rect x="237.0" y="95" width="63.0" height="30" fill="#e8553a" stroke="#fff"/><rect x="300.0" y="95" width="105.0" height="30" fill="#b7791f" stroke="#fff"/>
<rect x="90.0" y="140" width="105.0" height="30" fill="#2a3bd1" stroke="#fff"/><rect x="195.0" y="140" width="42.0" height="30" fill="#7c3aed" stroke="#fff"/><rect x="237.0" y="140" width="63.0" height="30" fill="#e8553a" stroke="#fff"/><rect x="300.0" y="140" width="42.0" height="30" fill="#15803d" stroke="#fff"/>
<rect x="90.0" y="185" width="105.0" height="30" fill="#2a3bd1" stroke="#fff"/><rect x="195.0" y="185" width="42.0" height="30" fill="#7c3aed" stroke="#fff"/><rect x="237.0" y="185" width="63.0" height="30" fill="#e8553a" stroke="#fff"/>
<g text-anchor="end" font-weight="bold"><text x="80" y="70">lw</text><text x="80" y="115">sw</text><text x="80" y="160">R-type</text><text x="80" y="205">beq</text></g>
<text x="455" y="70">850</text><text x="413" y="115">750</text><text x="350" y="160">600</text><text x="308" y="205">500</text>
<line x1="447" y1="35" x2="447" y2="225" stroke="#1b2160" stroke-width="2" stroke-dasharray="5 4"/>
<text x="447" y="28" text-anchor="middle">clock = 850 ps</text>
<g font-size="13"><rect x="90" y="242" width="14" height="14" fill="#2a3bd1"/><text x="108" y="254">I-mem</text><rect x="160" y="242" width="14" height="14" fill="#7c3aed"/><text x="178" y="254">reg read</text><rect x="250" y="242" width="14" height="14" fill="#e8553a"/><text x="268" y="254">ALU</text><rect x="310" y="242" width="14" height="14" fill="#b7791f"/><text x="328" y="254">D-mem</text><rect x="385" y="242" width="14" height="14" fill="#15803d"/><text x="403" y="254">reg write</text></g>
</g></svg>
```

### Worked example 1: single-cycle against multi-cycle

A program is 25% loads, 10% stores, 45% R-type and 20% branches. Compare the average time per instruction for (a) the single-cycle design above and (b) a **multi-cycle** design that gives each unit its own clock cycle, so loads take 5 cycles, stores and R-type 4, branches 3.

(a) Every instruction takes one 850 ps cycle: **850 ps**.

(b) The multi-cycle clock must fit the slowest single unit, 250 ps. Average CPI $= 0.25 \times 5 + 0.10 \times 4 + 0.45 \times 4 + 0.20 \times 3 = 4.05$. Time per instruction $= 4.05 \times 250 = $ **1012.5 ps**.

The multi-cycle machine is *slower* here. Its clock is set by a 250 ps memory, so the 100 ps register steps waste 150 ps each. Multi-cycle designs pay off only when the stages are roughly balanced. (A magic single-cycle clock that stretched to fit each instruction would average $0.25 \times 850 + 0.10 \times 750 + 0.45 \times 600 + 0.20 \times 500 = 657.5$ ps; that is the bound neither design reaches.) Pipelining keeps the 250 ps clock but finishes about one instruction per cycle, which is why real processors [pipeline](/lessons/pipelining-hazards).

## Two ways to build the control unit

### Hardwired control

The control signals are produced by **combinational logic** from the opcode, the flags, and a **step counter** that a decoder turns into timing signals $T_1, T_2, \dots$. Each signal is a Boolean expression, for example

$$\text{Zin} = T_1 + T_6 \cdot \text{ADD} + T_4 \cdot \text{BR} + \dots$$

It is fast (just gate delays), but every change to the instruction set means redesigning the logic. RISC processors, with few simple instructions, use it.

### Microprogrammed control

Each instruction is carried out by a small program of **microinstructions** stored in a **control memory** (a ROM inside the processor). A microinstruction is one **control word**: the signals to assert in one step, plus information about which microinstruction comes next.

```figure A microprogrammed control unit. The opcode picks the starting address of a routine; the micro-program counter steps through it; each control word drives the datapath, and its next-address and condition fields let the sequencer branch.
<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Block diagram of opcode mapping, sequencer, micro program counter, control memory and control word fields">
<rect width="560" height="260" fill="#f7f8fe"/>
<defs><marker id="mc" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#1b2160"/></marker></defs>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<rect x="20" y="30" width="110" height="40" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="75" y="55">opcode in IR</text>
<rect x="20" y="110" width="110" height="40" fill="#fff" stroke="#64748b" stroke-width="2"/><text x="75" y="128">mapping</text><text x="75" y="143">logic</text>
<rect x="170" y="110" width="100" height="40" fill="#fff" stroke="#7c3aed" stroke-width="2"/><text x="220" y="135">sequencer</text>
<rect x="170" y="190" width="100" height="40" fill="#fff" stroke="#7c3aed" stroke-width="2"/><text x="220" y="215">μPC</text>
<rect x="310" y="160" width="110" height="80" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="365" y="195">control</text><text x="365" y="212">memory</text>
<rect x="310" y="30" width="230" height="40" fill="#fff" stroke="#e8553a" stroke-width="2"/>
<line x1="420" y1="30" x2="420" y2="70" stroke="#e8553a" stroke-width="2"/><line x1="480" y1="30" x2="480" y2="70" stroke="#e8553a" stroke-width="2"/>
<text x="365" y="55">signals</text><text x="450" y="55">cond</text><text x="510" y="55">next</text>
<text x="425" y="20">control word</text>
<text x="500" y="125" fill="#15803d">to the datapath</text>
<text x="215" y="80" fill="#64748b">flags</text>
<g stroke="#1b2160" stroke-width="1.6" fill="none">
<path d="M75,70 L75,110" marker-end="url(#mc)"/>
<path d="M130,130 L170,130" marker-end="url(#mc)"/>
<path d="M220,150 L220,190" marker-end="url(#mc)"/>
<path d="M270,210 L310,210" marker-end="url(#mc)"/>
<path d="M420,200 L460,200 L460,70" marker-end="url(#mc)"/>
<path d="M365,70 L365,95 L500,95 L500,108" marker-end="url(#mc)"/>
<path d="M450,70 L450,90 L245,90 L245,110" marker-end="url(#mc)"/>
<path d="M510,70 L510,85 L548,85 L548,250 L150,250 L150,140 L170,140" marker-end="url(#mc)"/>
<path d="M215,86 L215,110" marker-end="url(#mc)"/>
</g></g></svg>
```

Two styles of control word:

- **Horizontal**: one bit per control signal. Many signals can be active at once, so it is fast and flexible, but the words are wide.
- **Vertical**: signals that can never be active together (for example, the "out" signals on a single bus) are grouped, and each group is **encoded**. A group of $g$ signals needs $\lceil \log_2(g + 1) \rceil$ bits, the $+1$ for the code meaning "none of them". Words are narrow, but a decoder is needed after the memory, which adds delay and limits parallelism.

### Worked example 2: sizing a control word

A processor has 50 control signals and a control memory of 1024 words. The sequencer can test any one of 8 conditions (one of which is "always"), and each word holds the address of the next one.

**Horizontal:** signals 50 bits, condition select $\log_2 8 = 3$ bits, next address $\log_2 1024 = 10$ bits. Word $= 50 + 3 + 10 = $ **63 bits**, and the control memory holds $1024 \times 63 = 64{,}512$ bits.

**Vertical:** suppose the 50 signals split into 5 mutually exclusive groups of 4, 7, 15, 12 and 12. Bits per group: $\lceil \log_2 5 \rceil = 3$, $\lceil \log_2 8 \rceil = 3$, $\lceil \log_2 16 \rceil = 4$, $\lceil \log_2 13 \rceil = 4$, $4$: total 18. Word $= 18 + 3 + 10 = $ **31 bits**.

Notice the group of 7 needs 3 bits (8 codes: 7 signals and "none"), but a group of 8 would need 4.

### Hardwired or microprogrammed?

| | Hardwired | Microprogrammed |
|---|---|---|
| Speed | faster (gate delays only) | slower (a control-memory read per step) |
| Changing the instruction set | redesign the circuit | rewrite the microcode |
| Complex instructions | hard to design | easy: just a longer routine |
| Typical use | RISC | CISC (x86 still uses microcode for complex instructions) |

## Shortcuts and traps

- **Single-cycle clock = the longest instruction path**, usually the load. **Multi-cycle clock = the slowest single stage.** Pipelined clock = the slowest stage plus latch delay.
- In a **single-bus** datapath, only one "out" per step. If a question gives you two "outs" in one step, the sequence is wrong.
- **C versus V**: carry is unsigned overflow, V is signed overflow. Adding a positive and a negative number can never set V.
- **Vertical encoding needs $\lceil \log_2(g+1) \rceil$ bits** when "no signal from this group" is possible. Questions sometimes say every group always has one active signal; then it is $\lceil \log_2 g \rceil$.
- **Next-address field width** = $\log_2$(number of control-memory words), not of main memory.
- **Don't-cares** are only allowed on signals whose value cannot change state. RegWrite and MemWrite must always be 0 or 1 explicitly.

## Test yourself

<details><summary>1. With the unit delays in this lesson, what is the single-cycle clock if the data memory is made faster, at 150 ps?</summary>

The load becomes $250 + 100 + 150 + 150 + 100 = 750$ ps; the store becomes 650, R-type stays 600. Clock $= $ **750 ps**.
</details>

<details><summary>2. In 8 bits, compute 0x90 + 0x90 and give the C and V flags.</summary>

$\texttt{0x90} + \texttt{0x90} = \texttt{0x120}$, so the result byte is $\texttt{0x20}$ with **C = 1**. As signed numbers $-112 + (-112) = -224$, which doesn't fit; two negatives gave a positive, so **V = 1**.
</details>

<details><summary>3. A horizontal control word has 40 signal bits, selects one of 16 conditions, and the control memory has 512 words. How wide is the word?</summary>

$40 + 4 + 9 = $ **53 bits**.
</details>

<details><summary>4. Why does the single-bus processor need the registers Y and Z?</summary>

The ALU needs two inputs at once and produces an output, but the bus can carry only one value per step. Y holds the first operand while the second comes over the bus, and Z holds the result until the bus is free to carry it to its destination.
</details>

<details><summary>5. Write the single-bus control steps after fetch for SUB R1, R2 meaning R1 gets R1 minus R2.</summary>

Step 4: R1out, Yin. Step 5: R2out, SelectY, Sub, Zin. Step 6: Zout, R1in, End. The order matters: Y must hold the left operand R1.
</details>

<details><summary>6. A group of 15 mutually exclusive control signals is vertically encoded, and "no signal" must be possible. How many bits?</summary>

$\lceil \log_2 16 \rceil = $ **4 bits**. With 16 signals it would be 5.
</details>
