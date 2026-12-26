---
slug: instructions-and-addressing-modes
title: Machine instructions, formats and addressing modes
subject: Computer architecture
unit: Computer organisation and architecture
exams: gate, iiith
level: Beginner to exam level
summary: How a machine instruction is laid out in bits, how each addressing mode finds its operand, how to count bits and memory references, how expanding opcodes squeeze more instructions into a fixed width, and what really separates CISC from RISC.
refs:
  - NPTEL: Computer Architecture and Organization (IIT Kharagpur) | https://nptel.ac.in/courses/106105163
  - MIT OpenCourseWare 6.004: Computation Structures | https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/
  - Wikipedia: Addressing mode | https://en.wikipedia.org/wiki/Addressing_mode
  - Wikipedia: Instruction set architecture | https://en.wikipedia.org/wiki/Instruction_set_architecture
  - Wikipedia: Reduced instruction set computer | https://en.wikipedia.org/wiki/Reduced_instruction_set_computer
sims:
  - computer | Inside a computer in 3D
---

## A note left for a worker

Imagine leaving instructions for someone in a warehouse. "Bring me 200 bolts" is clear: the number is in the note. "Bring me what is on shelf 200" sends them to a shelf. "Shelf 200 has a slip of paper with a shelf number on it; bring me what is on *that* shelf" sends them twice. "Start from the shelf your trolley is parked at and go 200 further" uses something they already carry.

A processor reads notes like these billions of times a second. Each **machine instruction** says what to do (the **opcode**) and where to find the things to do it with (the **operands**). The rule for turning the bits in the instruction into the actual operand is the **addressing mode**. Every one of the four notes above is a real addressing mode, and the exam questions on this topic are mostly about counting: how many bits each field needs, how many trips to memory each mode costs, and how many different instructions fit in a fixed width.

This lesson sits between number representation ([how the bits encode values](/lessons/number-representation)) and the hardware that runs instructions ([the datapath and control unit](/lessons/alu-datapath-control)).

## What an instruction contains

An instruction is a fixed or variable number of bits, split into **fields**:

- **opcode**: which operation. With $N$ distinct operations, the opcode needs at least $\lceil \log_2 N \rceil$ bits.
- **register fields**: with $R$ registers, each register name needs $\lceil \log_2 R \rceil$ bits.
- **address or immediate field**: a memory address, an offset, or a constant.
- sometimes a **mode field** that says which addressing mode each operand uses.

The machine also fixes how memory is addressed. In a **byte-addressable** memory every byte has its own address, so a 32-bit word occupies four consecutive addresses. The **endianness** says which byte of the word goes first: **big-endian** stores the most significant byte at the lowest address, **little-endian** (x86, most RISC-V systems) stores the least significant byte there. The 32-bit value `0x12345678` stored at address 100 has byte `0x12` at 100 on a big-endian machine and byte `0x78` at 100 on a little-endian one.

### How many addresses per instruction?

Instruction sets are classified by how many operand addresses an arithmetic instruction names. Compute $X = (A + B) \times (C - D)$ in each style, where A, B, C, D, X are memory variables and T is a temporary:

| Style | Program | Instructions |
|---|---|---|
| 3-address | `ADD T, A, B` · `SUB X, C, D` · `MUL X, T, X` | 3 |
| 2-address (destination is also a source) | `MOV T, A` · `ADD T, B` · `MOV X, C` · `SUB X, D` · `MUL X, T` | 5 |
| 1-address (accumulator) | `LOAD A` · `ADD B` · `STORE T` · `LOAD C` · `SUB D` · `MUL T` · `STORE X` | 7 |
| 0-address (stack) | `PUSH A` · `PUSH B` · `ADD` · `PUSH C` · `PUSH D` · `SUB` · `MUL` · `POP X` | 8 |

Fewer addresses means **shorter instructions but more of them**. A 3-address instruction holding three full memory addresses is long; a stack instruction like `ADD` needs only an opcode, because its operands are implied (the top two entries of the stack).

> Fewer addresses per instruction: shorter instructions, longer programs.

## The addressing modes, one by one

Write the address field of the instruction as $A$, a register named in it as $R$, and the contents of memory location $x$ as $M[x]$. The **effective address** (EA) is the memory address the operand is finally read from.

| Mode | Operand is | EA | Memory references to get the operand (after the fetch) |
|---|---|---|---|
| Immediate | $A$ itself | none | 0 |
| Register | the register $R$ | none | 0 |
| Direct (absolute) | $M[A]$ | $A$ | 1 |
| Indirect (memory indirect) | $M[M[A]]$ | $M[A]$ | 2 |
| Register indirect | $M[R]$ | $R$ | 1 |
| Displacement / based / indexed | $M[A + R]$ | $A + R$ | 1 |
| PC-relative | $M[\text{PC} + A]$ | $\text{PC} + A$ | 1 |
| Autoincrement $(R)+$ | $M[R]$, then $R \leftarrow R + d$ | $R$ | 1 |
| Autodecrement $-(R)$ | $R \leftarrow R - d$, then $M[R]$ | $R - d$ | 1 |
| Implied | named by the opcode (stack top, accumulator) | varies | varies |

Here $d$ is the size of the operand in addressable units (1 for bytes, 4 for 32-bit words on a byte-addressed machine).

What each one is **for**:

- **Immediate**: constants. `ADD R1, #5`. Fast, but the constant can only be as big as the field.
- **Register**: the fastest operands. Short field, no memory trip.
- **Direct**: global variables at fixed addresses. The field must be as wide as an address.
- **Indirect**: pointers stored in memory. Costs an extra memory trip.
- **Register indirect**: pointers held in a register. `*p` in C.
- **Indexed / based**: arrays and structures. In **indexed** mode the field holds the array's start and the register holds the index; in **base-register** mode the register holds the start and the field a small offset. The arithmetic $A + R$ is the same; the names say which part is large.
- **PC-relative**: branches and position-independent code. The offset is small because most branches jump nearby.
- **Autoincrement / autodecrement**: walking through an array, and pushing and popping a stack.

Where does PC point during an instruction? After fetching, the PC has already moved past the current instruction. So for a PC-relative operand, **PC means the address of the next instruction**. This is the single most common trap in this topic.

### Worked example 1: one instruction, seven modes

A word-addressed machine has an instruction `LOAD R1, 200` stored at addresses 300 and 301 (it is two words long). Register R2 holds 400. Memory holds:

| Address | 200 | 400 | 500 | 502 | 600 |
|---|---|---|---|---|---|
| Contents | 500 | 700 | 800 | 1000 | 900 |

What does R1 receive in each mode?

- **Immediate:** the field itself, **200**.
- **Direct:** $M[200] = $ **500**.
- **Indirect:** $M[M[200]] = M[500] = $ **800**.
- **Register indirect through R2:** $M[400] = $ **700**.
- **Indexed with R2:** EA $= 200 + 400 = 600$, so R1 $= $ **900**.
- **PC-relative:** the next instruction is at 302, so EA $= 302 + 200 = 502$ and R1 $= $ **1000**. (Using 300 would give EA 500 and the wrong answer 800.)
- **Autoincrement through R2:** R1 $= M[400] = $ **700**, and then R2 becomes 401.

```figure Each mode follows a different path to memory. Direct goes to 200 once; indirect goes to 200, reads 500 as an address, and goes again; indexed adds R2 to 200 and lands on 600; PC-relative adds 200 to the next instruction's address, 302.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Instruction LOAD R1, 200 with arrows to memory cells for direct, indirect, indexed and PC-relative modes">
<rect width="560" height="300" fill="#f7f8fe"/>
<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1b2160"/></marker></defs>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<rect x="20" y="30" width="150" height="40" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="95" y="55" text-anchor="middle" font-weight="bold">LOAD R1, 200</text>
<text x="95" y="22" text-anchor="middle">instruction at 300</text>
<rect x="20" y="120" width="150" height="34" fill="#fff" stroke="#7c3aed" stroke-width="2"/>
<text x="95" y="142" text-anchor="middle">R2 = 400</text>
<rect x="20" y="200" width="150" height="34" fill="#fff" stroke="#64748b" stroke-width="2"/>
<text x="95" y="222" text-anchor="middle">PC = 302 (next)</text>
<text x="440" y="22" text-anchor="middle">memory</text>
<g text-anchor="end" fill="#64748b"><text x="385" y="58">200</text><text x="385" y="108">400</text><text x="385" y="158">500</text><text x="385" y="208">502</text><text x="385" y="258">600</text></g>
<g fill="#fff" stroke="#1b2160" stroke-width="1.5"><rect x="395" y="36" width="90" height="34"/><rect x="395" y="86" width="90" height="34"/><rect x="395" y="136" width="90" height="34"/><rect x="395" y="186" width="90" height="34"/><rect x="395" y="236" width="90" height="34"/></g>
<g text-anchor="middle" font-weight="bold"><text x="440" y="58">500</text><text x="440" y="108">700</text><text x="440" y="158">800</text><text x="440" y="208">1000</text><text x="440" y="258">900</text></g>
<path d="M170,45 L340,45" stroke="#2a3bd1" stroke-width="2" fill="none" marker-end="url(#ah)"/>
<text x="250" y="38" text-anchor="middle" fill="#2a3bd1">direct</text>
<path d="M485,58 C540,80 540,130 488,150" stroke="#e8553a" stroke-width="2" fill="none" marker-end="url(#ah)"/>
<text x="520" y="102" text-anchor="middle" fill="#e8553a">indirect</text>
<text x="520" y="118" text-anchor="middle" fill="#e8553a">2nd trip</text>
<path d="M170,137 C260,150 300,240 340,252" stroke="#7c3aed" stroke-width="2" fill="none" marker-end="url(#ah)"/>
<text x="285" y="128" text-anchor="middle" fill="#7c3aed">indexed: 200 + 400</text>
<path d="M170,217 L340,203" stroke="#64748b" stroke-width="2" fill="none" marker-end="url(#ah)"/>
<text x="245" y="262" text-anchor="middle" fill="#64748b">PC-relative:</text><text x="245" y="278" text-anchor="middle" fill="#64748b">302 + 200</text>
</g></svg>
```

### Counting memory references

Exams often ask how many memory accesses an instruction makes in total. Count:

1. the **instruction fetch** (one per word of the instruction),
2. the accesses to find and read each operand (the table above),
3. one more if the result is **written** to memory.

For example, a one-word instruction `ADD @A, R1` that adds the memory-indirect operand to R1 and leaves the result in R1 makes $1 + 2 = 3$ memory references. If instead the result were stored back to $M[M[A]]$, it would be $1 + 2 + 1 = 4$ (the pointer $M[A]$ was already read, so writing needs one more access, not two, provided the processor kept the address).

## Encoding: how many bits each field gets

### Worked example 2: the immediate field

A 32-bit processor has 50 instructions and 30 general-purpose registers. Every instruction is one 32-bit word, and the instructions we care about name two registers and an unsigned immediate. How large can the immediate be?

- Opcode: $\lceil \log_2 50 \rceil = 6$ bits ($2^5 = 32 < 50 \le 64$).
- Each register: $\lceil \log_2 30 \rceil = 5$ bits, so 10 for two.
- Immediate: $32 - 6 - 10 = 16$ bits.
- Largest unsigned value: $2^{16} - 1 = $ **65,535**.

If it were a signed two's-complement field, the range would be $-2^{15}$ to $2^{15} - 1$, that is $-32{,}768$ to $32{,}767$. Read the question: "number of bits" and "maximum value" are different answers.

### Expanding opcodes

A fixed opcode width wastes space: instructions with fewer operands leave address bits unused. The fix is an **expanding opcode**. Some opcode patterns are reserved as "escape" codes that say "the real opcode continues into the next field".

```figure One 16-bit word, three formats. Of the 16 values of the first 4 bits, 14 name two-address instructions; the other 2 escape into a 10-bit opcode for one-address instructions; unused 10-bit patterns escape again into 16-bit opcodes for zero-address instructions.
<svg viewBox="0 0 560 236" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three 16-bit instruction formats with 4-bit, 10-bit and 16-bit opcodes">
<rect width="560" height="236" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<text x="20" y="28" font-weight="bold">bit 15</text><text x="540" y="28" text-anchor="end" font-weight="bold">bit 0</text>
<text x="20" y="66">2-address</text>
<rect x="110" y="45" width="100" height="32" fill="#2a3bd1"/><rect x="210" y="45" width="165" height="32" fill="#fff" stroke="#1b2160"/><rect x="375" y="45" width="165" height="32" fill="#fff" stroke="#1b2160"/>
<text x="160" y="66" text-anchor="middle" fill="#fff">opcode 4</text><text x="292" y="66" text-anchor="middle">address 6</text><text x="457" y="66" text-anchor="middle">address 6</text>
<text x="20" y="121">1-address</text>
<rect x="110" y="100" width="265" height="32" fill="#e8553a"/><rect x="375" y="100" width="165" height="32" fill="#fff" stroke="#1b2160"/>
<text x="242" y="121" text-anchor="middle" fill="#fff">opcode 10 (escape + 6)</text><text x="457" y="121" text-anchor="middle">address 6</text>
<text x="20" y="176">0-address</text>
<rect x="110" y="155" width="430" height="32" fill="#15803d"/>
<text x="325" y="176" text-anchor="middle" fill="#fff">opcode 16 (escape + 6 + 6)</text>
<text x="280" y="208" text-anchor="middle">14 two-address codes; (16 − 14) × 64 = 128 one-address codes;</text><text x="280" y="224" text-anchor="middle">each unused one-address code gives 64 zero-address codes</text>
</g></svg>
```

The counting rule: with a $k$-bit first opcode and $a$-bit address fields, if $n_2$ two-address instructions are used, the number of one-address instructions available is

$$n_1^{\max} = (2^k - n_2) \cdot 2^a,$$

and if $n_1$ of those are used, the number of zero-address instructions available is $(n_1^{\max} - n_1) \cdot 2^a$.

### Worked example 3: is the design possible?

A machine has 12-bit instructions and 4-bit address fields. It needs 15 two-address, 14 one-address and 31 zero-address instructions. Can it be done?

- Two-address: $4 + 4 + 4$ bits, so the opcode is 4 bits: 16 patterns, 15 used, **1** left.
- One-address: that 1 pattern escapes into 4 more bits: $1 \times 16 = 16$ codes, 14 used, **2** left.
- Zero-address: those 2 escape into the last 4 bits: $2 \times 16 = 32 \ge 31$. **Yes, it fits**, with one code to spare.

With 32 zero-address instructions it would still fit; with 33 it would not.

### Worked example 4: a PC-relative branch

A byte-addressed machine has 4-byte instructions. A branch at address 2000 must jump to 1960. The offset is relative to the next instruction. What offset goes in the instruction?

- The next instruction is at $2000 + 4 = 2004$.
- Offset in bytes $= 1960 - 2004 = -44$.
- Many RISC machines store the offset in **words** (instructions), since targets are always multiples of 4: $-44 / 4 = $ **$-11$**, stored in two's complement.

## Stacks, calls and zero-address code

A **stack** is a region of memory used last in, first out, with a **stack pointer** (SP) register marking the top. Stacks matter here for two reasons.

**Zero-address code.** An expression is turned into postfix (reverse Polish) form, then each operand becomes a `PUSH` and each operator an instruction with no address. For $(A + B) \times (C - D)$ the postfix is `A B + C D - *`.

```figure Evaluating A B + C D - * on a stack with A = 6, B = 4, C = 9, D = 2. Each operator pops two values and pushes one. The answer, 70, is the only value left.
<svg viewBox="0 0 560 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Seven stack snapshots during postfix evaluation">
<rect width="560" height="210" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<g fill="#fff" stroke="#1b2160" stroke-width="1.2">
<rect x="20" y="140" width="60" height="28"/>
<rect x="95" y="140" width="60" height="28"/><rect x="95" y="112" width="60" height="28"/>
<rect x="170" y="140" width="60" height="28"/>
<rect x="245" y="140" width="60" height="28"/><rect x="245" y="112" width="60" height="28"/>
<rect x="320" y="140" width="60" height="28"/><rect x="320" y="112" width="60" height="28"/><rect x="320" y="84" width="60" height="28"/>
<rect x="395" y="140" width="60" height="28"/><rect x="395" y="112" width="60" height="28"/>
<rect x="470" y="140" width="60" height="28"/></g>
<text x="50" y="159">6</text>
<text x="125" y="159">6</text><text x="125" y="131">4</text>
<text x="200" y="159" fill="#e8553a" font-weight="bold">10</text>
<text x="275" y="159">10</text><text x="275" y="131">9</text>
<text x="350" y="159">10</text><text x="350" y="131">9</text><text x="350" y="103">2</text>
<text x="425" y="159">10</text><text x="425" y="131" fill="#e8553a" font-weight="bold">7</text>
<text x="500" y="159" fill="#15803d" font-weight="bold">70</text>
<g font-weight="bold" fill="#2a3bd1"><text x="50" y="192">PUSH A</text><text x="125" y="192">PUSH B</text><text x="200" y="192">ADD</text><text x="275" y="192">PUSH C</text><text x="350" y="192">PUSH D</text><text x="425" y="192">SUB</text><text x="500" y="192">MUL</text></g>
<text x="280" y="40">the top of the stack is the highest box; operators use the top two</text>
<text x="280" y="62" fill="#64748b">SUB computes (second from top) − (top) = 9 − 2</text>
</g></svg>
```

The order matters for `SUB` and `DIV`: the operand pushed first is the left operand.

**Subroutine calls.** `CALL f` must remember where to come back to. It pushes the return address (the address of the instruction after the `CALL`) and jumps; `RET` pops it into the PC. If the stack grows towards lower addresses and SP points at the top item, a push is "SP ← SP − d, then $M[\text{SP}] \leftarrow$ value", which is exactly autodecrement addressing; a pop is autoincrement. Each call's parameters, saved registers and local variables form its **stack frame**, which is why recursion works (see [C programming and recursion](/lessons/c-programming-and-recursion)).

## CISC and RISC

Two design philosophies, both still in use:

| | CISC (x86, VAX historically) | RISC (RISC-V, ARM, MIPS) |
|---|---|---|
| Instruction length | variable (x86: 1 to 15 bytes) | fixed, usually 32 bits |
| Addressing modes | many, including memory indirect | few: register, immediate, displacement, PC-relative |
| Memory operands | arithmetic can read and write memory directly | only loads and stores touch memory (**load–store architecture**) |
| Registers | fewer (8 in 32-bit x86) | many (32 in RISC-V and MIPS) |
| Control unit | often microprogrammed | usually hardwired |
| Cycles per instruction | varies widely | close to 1 when pipelined |
| Code size | compact | larger |

Why RISC pipelines well: fixed-length instructions with fields in fixed positions can be decoded in one simple step, and with memory touched only by loads and stores, every instruction goes through the same five stages ([pipelining](/lessons/pipelining-hazards)). Modern x86 chips blur the line: they translate CISC instructions into RISC-like micro-operations internally.

## Shortcuts and traps

- **PC means the next instruction** in PC-relative mode: add the instruction's own length first.
- **Bits versus values.** A 14-bit unsigned field holds up to $2^{14} - 1 = 16{,}383$, not $2^{14}$.
- **Ceiling of the log.** 40 instructions need 6 opcode bits, not 5.32 and not 5.
- **Indirect costs two trips**, register indirect costs one. Immediate and register cost none.
- **Autoincrement**: use first, then increment. **Autodecrement**: decrement first, then use. Step by the operand size, not by 1, on a byte-addressed machine.
- **Expanding opcodes**: count leftover patterns, then multiply by $2^{\text{freed bits}}$. Don't forget that each level can use only the patterns the level above left unused.
- **Instruction fetch counts** as a memory reference if the question says "total memory references".
- In 2-address code the destination is also a source, so `SUB X, D` means $X \leftarrow X - D$.

## Test yourself

<details><summary>1. A machine has 64 registers and 45 instructions; a 32-bit instruction holds an opcode, two registers and an unsigned immediate. What is the largest immediate value?</summary>

Opcode $\lceil \log_2 45 \rceil = 6$ bits, registers $6 + 6 = 12$ bits, immediate $32 - 18 = 14$ bits. Largest value $2^{14} - 1 = $ **16,383**.
</details>

<details><summary>2. In worked example 1, suppose the cell at address 200 held 600 instead of 500. What would R1 receive in direct mode and in indirect mode?</summary>

Direct: $M[200] = $ **600**. Indirect: $M[M[200]] = M[600] = $ **900**. Indirect mode always needs two cells: the pointer and the target.
</details>

<details><summary>3. A 2-word instruction at word address 620 branches PC-relative to 530. What offset is stored?</summary>

The next instruction is at $620 + 2 = 622$. Offset $= 530 - 622 = $ **$-92$**.
</details>

<details><summary>4. A machine has 16-bit instructions and 6-bit address fields, with 13 two-address instructions using a 4-bit opcode. How many one-address instructions can it have at most?</summary>

$(2^4 - 13) \times 2^6 = 3 \times 64 = $ **192**.
</details>

<details><summary>5. How many instructions does a 0-address machine need for X = A × B + C, and what are they?</summary>

Postfix is `A B * C +`: `PUSH A`, `PUSH B`, `MUL`, `PUSH C`, `ADD`, `POP X`: **6** instructions.
</details>

<details><summary>6. Which addressing mode is most natural for accessing element i of an array whose start address is a constant known when the program is written?</summary>

**Indexed** mode: the instruction holds the array's start address and a register holds $i$ (times the element size). EA $= A + R$.
</details>
