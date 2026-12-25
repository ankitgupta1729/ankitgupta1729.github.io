---
slug: pipelining-hazards
title: Instruction pipelining and hazards
subject: Computer architecture
unit: Pipelining
exams: gate, iiith
level: Exam level
summary: How a processor works on five instructions at once like an assembly line, why the line sometimes has to pause (hazards), how forwarding and branch prediction keep it moving, and the speed-up formulas that GATE asks every year.
refs:
  - NPTEL: Computer Architecture and Organization (IIT Kharagpur) | https://nptel.ac.in/courses/106105163
  - MIT OpenCourseWare 6.004: Computation Structures | https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/
  - Wikipedia: Classic RISC pipeline | https://en.wikipedia.org/wiki/Classic_RISC_pipeline
  - Wikipedia: Hazard (computer architecture) | https://en.wikipedia.org/wiki/Hazard_(computer_architecture)
sims:
  - computer | Inside a computer in 3D
---

## The laundry idea

Say you have four loads of laundry. Washing takes 30 minutes, drying 30, folding 30. Done one load at a time, start to finish, four loads take 4 × 90 = 360 minutes. But as soon as load 1 moves to the dryer, the washer is free, so load 2 can start. Overlapping the stages, four loads take 90 + 3 × 30 = 180 minutes.

Nothing got faster: each load still takes 90 minutes. What improved is **throughput**, the number of loads finished per hour. That is **pipelining**, and every modern processor does it with instructions.

## The five stages

The classic RISC pipeline (MIPS or RISC-V) splits each instruction into five steps, each taking one clock cycle:

| Stage | What happens |
|---|---|
| **IF**, instruction fetch | read the instruction from memory at address PC; PC ← PC + 4 |
| **ID**, instruction decode | work out what it is; read its registers |
| **EX**, execute | the ALU computes: an add, a comparison, or an address |
| **MEM**, memory access | loads read memory; stores write it |
| **WB**, write back | write the result into the destination register |

Between stages sit **pipeline registers** that hold each instruction's partial results, so five instructions can be in five different stages at the same time.

```figure In an ideal pipeline a new instruction starts every cycle. Instruction 1 finishes in cycle 5, and after that one instruction finishes every cycle.
<svg viewBox="0 0 560 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagonal grid of IF ID EX MEM WB for four instructions across eight cycles">
<g font-family="sans-serif" font-size="13" text-anchor="middle">
<g fill="#55608f"><text x="130" y="24">1</text><text x="185" y="24">2</text><text x="240" y="24">3</text><text x="295" y="24">4</text><text x="350" y="24">5</text><text x="405" y="24">6</text><text x="460" y="24">7</text><text x="515" y="24">8</text><text x="40" y="24" text-anchor="start">cycle</text></g>
<g fill="#1b2160" text-anchor="start"><text x="20" y="62">instr 1</text><text x="20" y="102">instr 2</text><text x="20" y="142">instr 3</text><text x="20" y="182">instr 4</text></g>
<g stroke="#fff" stroke-width="2">
<rect x="105" y="42" width="50" height="30" fill="#3b4fd8"/><rect x="160" y="42" width="50" height="30" fill="#5b6be0"/><rect x="215" y="42" width="50" height="30" fill="#e8553a"/><rect x="270" y="42" width="50" height="30" fill="#f08a6e"/><rect x="325" y="42" width="50" height="30" fill="#15803d"/>
<rect x="160" y="82" width="50" height="30" fill="#3b4fd8"/><rect x="215" y="82" width="50" height="30" fill="#5b6be0"/><rect x="270" y="82" width="50" height="30" fill="#e8553a"/><rect x="325" y="82" width="50" height="30" fill="#f08a6e"/><rect x="380" y="82" width="50" height="30" fill="#15803d"/>
<rect x="215" y="122" width="50" height="30" fill="#3b4fd8"/><rect x="270" y="122" width="50" height="30" fill="#5b6be0"/><rect x="325" y="122" width="50" height="30" fill="#e8553a"/><rect x="380" y="122" width="50" height="30" fill="#f08a6e"/><rect x="435" y="122" width="50" height="30" fill="#15803d"/>
<rect x="270" y="162" width="50" height="30" fill="#3b4fd8"/><rect x="325" y="162" width="50" height="30" fill="#5b6be0"/><rect x="380" y="162" width="50" height="30" fill="#e8553a"/><rect x="435" y="162" width="50" height="30" fill="#f08a6e"/><rect x="490" y="162" width="50" height="30" fill="#15803d"/></g>
<g fill="#fff" font-weight="bold"><text x="130" y="62">IF</text><text x="185" y="62">ID</text><text x="240" y="62">EX</text><text x="295" y="62">MEM</text><text x="350" y="62">WB</text>
<text x="185" y="102">IF</text><text x="240" y="102">ID</text><text x="295" y="102">EX</text><text x="350" y="102">MEM</text><text x="405" y="102">WB</text>
<text x="240" y="142">IF</text><text x="295" y="142">ID</text><text x="350" y="142">EX</text><text x="405" y="142">MEM</text><text x="460" y="142">WB</text>
<text x="295" y="182">IF</text><text x="350" y="182">ID</text><text x="405" y="182">EX</text><text x="460" y="182">MEM</text><text x="515" y="182">WB</text></g>
</g></svg>
```

## The formulas

With $k$ stages, $n$ instructions and no stalls:

- **Time with the pipeline:** $(k + n - 1)$ cycles. The first instruction takes $k$ cycles to fill the pipe; each of the other $n - 1$ finishes one cycle later.
- **Time without it:** $n \cdot k$ cycles (if a non-pipelined machine also takes $k$ cycles per instruction).
- **Speed-up** $S = \dfrac{nk}{k + n - 1}$, which approaches $k$ as $n$ grows. A 5-stage pipeline is at most 5 times faster.

In real designs the stages are not equally long, and the pipeline registers add delay. The clock must suit the **slowest stage**:

$$\text{cycle time} = \max_i(\text{stage delay}_i) + \text{latch delay}.$$

### Worked example

Stages take 150, 120, 160, 140 and 130 ps; each pipeline register adds 10 ps.

- Non-pipelined, one instruction takes $150 + 120 + 160 + 140 + 130 = 700$ ps.
- Pipelined cycle time $= 160 + 10 = 170$ ps.
- For 1000 instructions: pipelined time $= (5 + 999) \times 170 = 170{,}680$ ps against $1000 \times 700 = 700{,}000$ ps, a speed-up of about **4.1**.
- For a very long program the speed-up tends to $700 / 170 \approx 4.12$.

With stalls, the average **CPI** (cycles per instruction) goes up from 1:

$$\text{CPI} = 1 + \text{average stall cycles per instruction}.$$

## Hazards: when the line has to pause

A **hazard** is a situation where the next instruction can't safely go into its next stage in the next cycle. There are three kinds.

### 1. Structural hazards

Two instructions need the **same hardware in the same cycle**. The textbook case is a single memory used for both instructions (IF) and data (MEM). The fix is more hardware: separate instruction and data caches. Exams assume this unless they say otherwise.

### 2. Data hazards

An instruction needs a result that an earlier instruction **hasn't produced yet**:

```
add r1, r2, r3     ; writes r1 in WB (cycle 5)
sub r4, r1, r5     ; wants r1 in ID (cycle 3), too early!
```

Data hazards come in three types, named by what the program wanted:

- **RAW (read after write):** a true dependency, as above. This is the one that matters in a simple in-order pipeline.
- **WAR (write after read)** and **WAW (write after write):** only possible when instructions can finish out of order. In the classic 5-stage pipeline they cannot happen.

**Fix 1: stall.** Hold `sub` in ID until `add` has written r1. Registers are written in the *first half* of a cycle and read in the *second half*, so `sub` can read r1 in the same cycle that `add` is in WB: 2 stall cycles here.

**Fix 2: forwarding (bypassing).** The value of `add` is known at the end of its EX stage. Extra wires carry it straight into the ALU input for `sub`'s EX stage, so there are no stalls at all.

**Forwarding can't fix everything: the load-use hazard.** A load only has its value at the end of MEM, but the next instruction wants it at the start of EX, one cycle earlier. So:

```
lw  r1, 0(r2)
add r3, r1, r4     ; needs one stall cycle even with forwarding
```

The compiler can often hide this by moving an unrelated instruction into the gap ("instruction scheduling").

Run each program below with forwarding on and off, and count the bubbles:

```widget pipeline
{"programs":{
 "ALU result used at once":["add r1, r2, r3","sub r4, r1, r5","and r6, r1, r7","or r8, r2, r9"],
 "Load followed by use":["lw r1, 0(r2)","add r3, r1, r4","sub r5, r3, r6"],
 "No dependencies":["add r1, r2, r3","sub r4, r5, r6","and r7, r8, r9","or r10, r11, r12"],
 "Chain of dependencies":["lw r1, 0(r2)","add r3, r1, r1","sub r4, r3, r1","sw r4, 4(r2)"]
}}
```

### 3. Control hazards

After a branch, which instruction should be fetched next? The pipeline doesn't know until the branch is resolved (in EX, in the basic design), but it has already fetched the next instructions.

- **Stall** until the branch resolves: costs a fixed **branch penalty** each time.
- **Predict not taken:** keep fetching the next instructions; if the branch is taken, flush them.
- **Resolve earlier:** compare registers in ID, cutting the penalty to 1 cycle.
- **Delayed branch:** the instruction after the branch always runs; the compiler fills that "delay slot" with something useful.
- **Dynamic branch prediction:** remember what each branch did last time (1-bit or 2-bit saturating counters, branch target buffers). Loops are predicted almost perfectly.

With branch frequency $f$, misprediction rate $m$ and penalty $p$ cycles:

$$\text{CPI} = 1 + f \cdot m \cdot p \quad (\text{plus any data-hazard stalls}).$$

For example, 20% branches, predicted wrongly 10% of the time, with a 3-cycle penalty: $\text{CPI} = 1 + 0.2 \times 0.1 \times 3 = 1.06$.

## How exam questions are built

1. **Draw the space–time diagram.** Rows are instructions, columns are cycles. It takes a minute and prevents nearly every mistake.
2. **Read the assumptions carefully:** is there forwarding? Split-cycle register file? Where are branches resolved? Is there a separate instruction and data memory?
3. **For dependencies,** mark the cycle where the value is produced (end of EX for ALU, end of MEM for loads; WB without forwarding) and the cycle it is needed.
4. **Count from the first IF to the last WB** for total time.

## Test yourself

<details><summary>1. A 4-stage pipeline with stage delays 60, 50, 90 and 80 ns and 10 ns latches runs 100 instructions. How long does it take?</summary>

Cycle time $= 90 + 10 = 100$ ns. Time $= (4 + 100 - 1) \times 100 = 10{,}300$ ns.
</details>

<details><summary>2. Without forwarding, and with registers written in the first half of the cycle, how many stalls does `add r1,...` followed by `sub ..., r1, ...` need?</summary>

**2 stalls.** The add writes r1 in its WB (cycle 5). The sub's ID must be in cycle 5 or later, but normally it would be in cycle 3. Check with the simulator ("ALU result used at once", forwarding off).
</details>

<details><summary>3. With full forwarding, how many stalls does a load followed immediately by an instruction using its result need?</summary>

**1 stall** (the load-use hazard). The loaded value is ready only at the end of MEM.
</details>

<details><summary>4. What is the maximum speed-up of a 6-stage pipeline over the same design without pipelining, for a very long program, if all stages are equal and latches are ignored?</summary>

It approaches **6**, the number of stages.
</details>
