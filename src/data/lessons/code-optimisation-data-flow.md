---
slug: code-optimisation-data-flow
title: Code optimisation and data-flow analysis
subject: Compiler design
unit: Compiler design
exams: gate
level: Beginner to exam level
summary: How a compiler cuts code into basic blocks and a control-flow graph, which local and loop optimisations it applies, how liveness, reaching definitions and available expressions are computed by one iterative recipe, and how liveness decides the number of registers a piece of code needs.
refs:
  - NPTEL: Compiler Design (IISc Bangalore, Y. N. Srikant) | https://nptel.ac.in/courses/106108113
  - Stanford CS143: Compilers | https://web.stanford.edu/class/cs143/
  - Wikipedia: Data-flow analysis | https://en.wikipedia.org/wiki/Data-flow_analysis
  - Wikipedia: Live-variable analysis | https://en.wikipedia.org/wiki/Live-variable_analysis
  - Wikipedia: Register allocation | https://en.wikipedia.org/wiki/Register_allocation
---

## A block that does nothing

Here is a block of three-address code, the kind a compiler's front end produces without thinking hard ([intermediate code](/lessons/intermediate-code-generation) shows where it comes from). Suppose `a` is an integer and only `e` is used afterwards.

```
1: k  = 4
2: t1 = k * 2
3: t2 = a + t1
4: t3 = a + t1
5: b  = t3
6: c  = b * 1
7: d  = t2 - c
8: e  = d + 0
```

Follow it through, one small idea at a time.

1. **Constant propagation**: `k` is 4, so line 2 is `t1 = 4 * 2`.
2. **Constant folding**: compute it now: `t1 = 8`. Lines 3 and 4 become `a + 8`.
3. **Common subexpression elimination**: line 4 computes the same `a + 8` as line 3, and neither `a` nor `t1` changed in between. So `t3 = t2`.
4. **Copy propagation**: `b = t3 = t2`, so line 6 uses `t2`.
5. **Algebraic simplification**: `t2 * 1` is `t2`, so `c = t2`; then `d = t2 - t2 = 0` (safe for integers); then `e = 0 + 0 = 0`.
6. **Dead-code elimination**: `k, t1, t2, t3, b, c, d` are never needed after this. Delete them.

Eight instructions become **one**: `e = 0`. No single step was clever. The power comes from applying simple rules again and again, each one opening the door for the next. This lesson is about those rules, and about the analyses (data-flow analyses) that tell the compiler when a rule is safe.

## Basic blocks and the control-flow graph

Optimisations need to know which instructions always run together. A **basic block** is a maximal straight run of instructions that control enters only at the first and leaves only at the last.

To find them, first mark the **leaders**:

1. the first instruction of the program;
2. every instruction that is the **target** of a jump;
3. every instruction that comes **right after** a jump (conditional or not).

Each block runs from a leader up to, but not including, the next leader. Then draw the **control-flow graph** (CFG): one node per block, and an edge from block $X$ to block $Y$ if control can go from the end of $X$ to the start of $Y$, either by a jump or by falling through.

### Worked example: summing an array

```
1: i = 0
2: s = 0
3: if i >= n goto 9
4: t = 4 * i
5: x = a[t]
6: s = s + x
7: i = i + 1
8: goto 3
9: return s
```

Leaders: 1 (first), 3 (target of line 8), 4 (after the jump in 3), 9 (target of line 3, and after the jump in 8). So the blocks are **B1 = {1, 2}**, **B2 = {3}**, **B3 = {4 to 8}**, **B4 = {9}**: four blocks.

```figure The control-flow graph of the array sum. Leaders are in coral. The edge from B3 back to B2 is a back edge, and B2 with B3 form a loop.
<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four basic blocks B1 to B4 with edges B1 to B2, B2 to B3, B2 to B4 and a back edge from B3 to B2">
<rect width="560" height="320" fill="#f7f8fe"/>
<g font-family="monospace" font-size="14">
<rect x="190" y="14" width="190" height="58" rx="6" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="204" y="37" fill="#e8553a" font-weight="bold">1: i = 0</text><text x="204" y="60" fill="#1b2160">2: s = 0</text>
<rect x="170" y="104" width="230" height="36" rx="6" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="184" y="127" fill="#e8553a" font-weight="bold">3: if i &gt;= n goto 9</text>
<rect x="70" y="182" width="210" height="122" rx="6" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="84" y="204" fill="#e8553a" font-weight="bold">4: t = 4 * i</text><text x="84" y="226" fill="#1b2160">5: x = a[t]</text><text x="84" y="248" fill="#1b2160">6: s = s + x</text><text x="84" y="270" fill="#1b2160">7: i = i + 1</text><text x="84" y="292" fill="#1b2160">8: goto 3</text>
<rect x="360" y="200" width="160" height="36" rx="6" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="374" y="223" fill="#e8553a" font-weight="bold">9: return s</text>
</g>
<g font-family="sans-serif" font-size="14" font-weight="bold" fill="#2a3bd1"><text x="150" y="40">B1</text><text x="410" y="128">B2</text><text x="290" y="200">B3</text><text x="530" y="223">B4</text></g>
<g stroke="#1b2160" stroke-width="2" fill="none">
<line x1="285" y1="72" x2="285" y2="96"/><line x1="235" y1="140" x2="190" y2="174"/><line x1="340" y1="140" x2="425" y2="192"/>
<path d="M70 250 C20 250 20 122 162 122" stroke="#e8553a"/>
</g>
<g fill="#1b2160"><polygon points="285,104 279,94 291,94"/><polygon points="184,180 188,169 197,177"/><polygon points="432,197 420,195 427,185"/></g>
<polygon points="170,122 160,116 160,128" fill="#e8553a"/>
<text x="52" y="168" font-family="sans-serif" font-size="13" fill="#e8553a">back edge</text>
</svg>
```

A **loop** in a CFG is found through **dominators**: block $D$ dominates block $N$ if every path from the entry to $N$ passes through $D$. An edge $N \to D$ where $D$ dominates $N$ is a **back edge**, and it marks a natural loop with header $D$. Here B2 dominates B3, so B3 to B2 is a back edge and {B2, B3} is the loop.

## Local and loop optimisations

**Local** optimisations work inside one basic block, where there are no branches to worry about. **Global** ones work across the whole CFG of a function and need data-flow analysis. **Loop** optimisations are global ones aimed at loops, since that is where programs spend their time.

### Inside a block

- **Constant folding**: compute constant expressions at compile time (`4 * 2` becomes `8`).
- **Constant propagation**: replace a variable known to hold a constant by the constant.
- **Copy propagation**: after `b = t`, use `t` for `b` until either changes. This often leaves `b = t` dead.
- **Common subexpression elimination (CSE)**: reuse a value already computed, provided its operands have not changed. Within a block, the DAG (or local value numbering) finds these.
- **Algebraic simplification**: `x * 1`, `x + 0`, `x - x`, and so on.
- **Strength reduction**: replace an expensive operation by a cheaper one: `x * 2` by `x + x` or a shift, `x ** 2` by `x * x`.
- **Dead-code elimination**: remove an assignment whose result is never used later (its variable is dead). Liveness decides this.

**Peephole optimisation** slides a small window over the final code and fixes local patterns: a store followed by a load of the same location, a jump to a jump, a jump to the next instruction, unreachable code after an unconditional jump.

### Inside a loop

```
for (i = 0; i < n; i++) { x = y + z; a[i] = x * i; }
```

- **Loop-invariant code motion**: `x = y + z` gives the same value every time round (neither `y` nor `z` changes in the loop), so compute it once, before the loop. It is safe when the statement is the only definition of `x` in the loop and either its block dominates every exit or `x` is not used after the loop (otherwise, with $n = 0$, we would have assigned `x` when the original program never did).
- **Induction variables**: `i` goes up by 1 each time, so anything of the form $c \times i + d$ is also an induction variable. The byte offset `4 * i` of `a[i]` goes up by 4.
- **Strength reduction in loops**: replace `x * i` by a variable `m` that starts at 0 and does `m = m + x` each iteration; replace `4 * i` by a pointer that goes up by 4.
- **Induction-variable elimination**: once the test `i < n` is rewritten in terms of the pointer, `i` itself may become dead.
- **Loop unrolling** (fewer tests and jumps) and **loop fusion** or jamming (merge two loops over the same range) are also standard.

## Data-flow analysis: one recipe, three questions

Global optimisations need facts like "at this point, is `x` ever used again?" or "which assignments to `i` could have produced the value here?" Each fact is computed by the same recipe.

1. For each block $B$, describe its local effect by two sets (for example, what it uses and what it defines).
2. Write an equation linking the facts at the **entry** of $B$ ($\text{IN}[B]$) and its **exit** ($\text{OUT}[B]$).
3. Write how facts **combine** where edges meet: union ("on some path") or intersection ("on every path").
4. Start from an initial guess and apply the equations to every block, again and again, until nothing changes. Because the sets only grow (or only shrink) and are finite, this always stops.

### Live variables (backward, union)

A variable is **live** at a point if its current value may be used on some path from that point before it is overwritten. Liveness flows **backward**: whether `x` is live now depends on what happens later.

- $\text{use}[B]$: variables used in $B$ before any assignment to them in $B$.
- $\text{def}[B]$: variables assigned in $B$.

$$\text{IN}[B] = \text{use}[B] \cup (\text{OUT}[B] - \text{def}[B]), \qquad \text{OUT}[B] = \bigcup_{S \text{ a successor of } B} \text{IN}[S].$$

Start with every set empty. Here is the computation for the array sum, written so you can run it:

```python
blocks = {   # each instruction: (variable assigned or None, variables used)
 "B1": [("i", []), ("s", [])],
 "B2": [(None, ["i", "n"])],
 "B3": [("t", ["i"]), ("x", ["a", "t"]), ("s", ["s", "x"]), ("i", ["i"])],
 "B4": [(None, ["s"])],
}
succ = {"B1": ["B2"], "B2": ["B3", "B4"], "B3": ["B2"], "B4": []}

def use_def(code):
    use, defs = set(), set()
    for dst, uses in code:
        use |= {u for u in uses if u not in defs}   # used before assigned here
        if dst: defs.add(dst)
    return use, defs

UD = {b: use_def(c) for b, c in blocks.items()}
IN = {b: set() for b in blocks}; OUT = {b: set() for b in blocks}
changed = True
while changed:
    changed = False
    for b in reversed(list(blocks)):              # backward problem
        out = set().union(*[IN[s] for s in succ[b]])
        inn = UD[b][0] | (out - UD[b][1])
        if (inn, out) != (IN[b], OUT[b]):
            IN[b], OUT[b], changed = inn, out, True
for b in blocks:
    print(b, "IN", sorted(IN[b]), "OUT", sorted(OUT[b]))
```

It prints:

```
B1 IN ['a', 'n'] OUT ['a', 'i', 'n', 's']
B2 IN ['a', 'i', 'n', 's'] OUT ['a', 'i', 'n', 's']
B3 IN ['a', 'i', 'n', 's'] OUT ['a', 'i', 'n', 's']
B4 IN ['s'] OUT []
```

Read it: on entry only `a` and `n` are live (they are the inputs). Neither `t` nor `x` is live outside B3, so they are purely local, which is useful for register allocation. Notice that `n` is live in B3 although B3 never mentions it: B3 loops back to B2, which tests `i >= n`.

Uses of liveness: dead-code elimination (an assignment to a variable that is dead right after it can go) and register allocation (below).

### Reaching definitions (forward, union)

A **definition** is an instruction that assigns a variable. Definition $d$ **reaches** a point $p$ if there is a path from $d$ to $p$ along which that variable is not assigned again.

- $\text{gen}[B]$: definitions in $B$ that reach its end (the last assignment to each variable in $B$).
- $\text{kill}[B]$: all *other* definitions, anywhere in the program, of the variables that $B$ assigns.

$$\text{OUT}[B] = \text{gen}[B] \cup (\text{IN}[B] - \text{kill}[B]), \qquad \text{IN}[B] = \bigcup_{P \text{ a predecessor of } B} \text{OUT}[P].$$

In the array sum, name each definition by its line: $d_1$ (`i = 0`), $d_2$ (`s = 0`), $d_4, d_5, d_6, d_7$. Then $\text{gen}[B1] = \{d_1, d_2\}$, $\text{kill}[B1] = \{d_6, d_7\}$; $\text{gen}[B3] = \{d_4, d_5, d_6, d_7\}$, $\text{kill}[B3] = \{d_1, d_2\}$. Iterating:

$$\text{IN}[B2] = \text{OUT}[B1] \cup \text{OUT}[B3] = \{d_1, d_2\} \cup \{d_4, d_5, d_6, d_7\} = \{d_1, d_2, d_4, d_5, d_6, d_7\}.$$

So at the test in line 3, both $d_1$ (`i = 0`) and $d_7$ (`i = i + 1`) reach. That is why constant propagation must **not** replace `i` by 0 in the test: more than one definition reaches it. Reaching definitions give use-definition chains, which drive constant propagation and loop-invariant detection.

### Available expressions (forward, intersection)

An expression `y + z` is **available** at a point if on **every** path to that point it has been computed and neither `y` nor `z` has been assigned since. If so, the compiler can reuse the old value instead of computing it again (global CSE).

- $\text{e\_gen}[B]$: expressions computed in $B$ and not killed later in $B$.
- $\text{e\_kill}[B]$: expressions with an operand that $B$ assigns.

$$\text{OUT}[B] = \text{e\_gen}[B] \cup (\text{IN}[B] - \text{e\_kill}[B]), \qquad \text{IN}[B] = \bigcap_{P \text{ a predecessor of } B} \text{OUT}[P].$$

Because the meet is intersection, start with $\text{OUT}[\text{entry}] = \varnothing$ and every other $\text{OUT}$ equal to the set of **all** expressions; starting from empty would wrongly make everything unavailable around loops.

**Worked example.** B1: `x = a + b; y = a * b`, then branch to B2 or B3. B2: `a = a - 1; z = a + b`, then go to B3. B3: `w = a + b; v = a * b`.

- $\text{OUT}[B1] = \{a + b, a * b\}$.
- In B2, `a = a - 1` kills every expression using `a`; then `z = a + b` generates `a + b` again. So $\text{OUT}[B2] = \{a + b\}$.
- $\text{IN}[B3] = \text{OUT}[B1] \cap \text{OUT}[B2] = \{a + b\}$.

So **`a + b` is available at B3, `a * b` is not**. Note what "available" means: on each path the value was computed after the last change to `a`, even though the two paths computed it from different values of `a`. To reuse it, the compiler stores both computations in one shared temporary.

### The three side by side

| Analysis | Direction | Meet | Equation | Used for |
|---|---|---|---|---|
| Reaching definitions | forward | $\cup$ | $\text{OUT} = \text{gen} \cup (\text{IN} - \text{kill})$ | constant propagation, use-def chains |
| Live variables | backward | $\cup$ | $\text{IN} = \text{use} \cup (\text{OUT} - \text{def})$ | dead code, register allocation |
| Available expressions | forward | $\cap$ | $\text{OUT} = \text{e\_gen} \cup (\text{IN} - \text{e\_kill})$ | global CSE |
| Very busy expressions | backward | $\cap$ | $\text{IN} = \text{use} \cup (\text{OUT} - \text{kill})$ | code hoisting |

> Union means "on some path" (a may-analysis). Intersection means "on every path" (a must-analysis).

## Register allocation from liveness

A processor has few registers. Two variables can share a register if they are never live at the same time. So:

1. Compute liveness at every point between instructions.
2. Build the **interference graph**: one node per variable, an edge between two variables that are live at the same point (or where one is assigned while the other is live).
3. Colour the graph so that neighbours get different colours. Each colour is a register. The fewest colours needed is the number of registers needed without **spilling** (keeping a variable in memory).

Graph colouring is NP-hard in general, so real compilers use heuristics (Chaitin's method: repeatedly remove a node with fewer than $k$ neighbours; if none exists, choose one to spill). For **straight-line code**, it is easy: the live ranges are intervals, and the number of registers needed is exactly the **largest number of variables live at one point**.

### Worked example: how many registers?

Inputs `a` and `b` are live on entry; only `u` is live at the end.

```
1: p = a + b
2: q = p * a
3: r = p - b
4: s = q + r
5: t = s * a
6: u = t + q
```

Work backwards from $\{u\}$:

| Point | Live variables | Count |
|---|---|---|
| before 1 | a, b | 2 |
| before 2 | a, b, p | 3 |
| before 3 | a, b, p, q | **4** |
| before 4 | a, q, r | 3 |
| before 5 | a, q, s | 3 |
| before 6 | q, t | 2 |
| after 6 | u | 1 |

The maximum is 4, between instructions 2 and 3, so **4 registers** are needed.

```figure Live ranges of the worked example. Each bar runs from where a value is created to its last use. The coral line between instructions 2 and 3 crosses four bars, so four registers are needed.
<svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Live ranges of eight variables drawn as vertical bars beside six instructions; at most four bars overlap, between instructions 2 and 3">
<rect width="560" height="330" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14">
<line x1="30" y1="60" x2="540" y2="60" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 4"/>
<line x1="30" y1="96" x2="540" y2="96" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 4"/>
<line x1="30" y1="132" x2="540" y2="132" stroke="#e8553a" stroke-width="2"/>
<line x1="30" y1="168" x2="540" y2="168" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 4"/>
<line x1="30" y1="204" x2="540" y2="204" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 4"/>
<line x1="30" y1="240" x2="540" y2="240" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 4"/>
<line x1="30" y1="276" x2="540" y2="276" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 4"/>
<text x="40" y="83" fill="#1b2160" font-family="monospace">1: p = a + b</text>
<text x="40" y="119" fill="#1b2160" font-family="monospace">2: q = p * a</text>
<text x="40" y="155" fill="#1b2160" font-family="monospace">3: r = p - b</text>
<text x="40" y="191" fill="#1b2160" font-family="monospace">4: s = q + r</text>
<text x="40" y="227" fill="#1b2160" font-family="monospace">5: t = s * a</text>
<text x="40" y="263" fill="#1b2160" font-family="monospace">6: u = t + q</text>
<text x="300" y="34" fill="#1b2160" text-anchor="middle" font-weight="bold">a</text>
<rect x="294" y="46" width="12" height="176" rx="5" fill="#2a3bd1" opacity="0.85"/>
<text x="330" y="34" fill="#1b2160" text-anchor="middle" font-weight="bold">b</text>
<rect x="324" y="46" width="12" height="104" rx="5" fill="#e8553a" opacity="0.85"/>
<text x="360" y="34" fill="#1b2160" text-anchor="middle" font-weight="bold">p</text>
<rect x="354" y="78" width="12" height="72" rx="5" fill="#15803d" opacity="0.85"/>
<text x="390" y="34" fill="#1b2160" text-anchor="middle" font-weight="bold">q</text>
<rect x="384" y="114" width="12" height="144" rx="5" fill="#b7791f" opacity="0.85"/>
<text x="420" y="34" fill="#1b2160" text-anchor="middle" font-weight="bold">r</text>
<rect x="414" y="150" width="12" height="36" rx="5" fill="#e8553a" opacity="0.85"/>
<text x="450" y="34" fill="#1b2160" text-anchor="middle" font-weight="bold">s</text>
<rect x="444" y="186" width="12" height="36" rx="5" fill="#e8553a" opacity="0.85"/>
<text x="480" y="34" fill="#1b2160" text-anchor="middle" font-weight="bold">t</text>
<rect x="474" y="222" width="12" height="36" rx="5" fill="#2a3bd1" opacity="0.85"/>
<text x="510" y="34" fill="#1b2160" text-anchor="middle" font-weight="bold">u</text>
<rect x="504" y="258" width="12" height="32" rx="5" fill="#2a3bd1" opacity="0.85"/>
<text x="40" y="306" fill="#e8553a" font-size="13">coral line: a, b, p, q all live at once, so 4 registers are needed</text>
</g></svg>
```

```figure The interference graph of the same code. a, b, p and q are all live together, so they form a complete graph on four nodes and need four different colours (registers). The other variables fit into those four.
<svg viewBox="0 0 560 315" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interference graph of eight variables coloured with four colours; a, b, p and q form a complete graph on four vertices">
<rect width="560" height="315" fill="#f7f8fe"/>
<g stroke="#64748b" stroke-width="2">
<line x1="170" y1="150" x2="280" y2="90"/>
<line x1="170" y1="150" x2="280" y2="210"/>
<line x1="170" y1="150" x2="390" y2="150"/>
<line x1="170" y1="150" x2="280" y2="285"/>
<line x1="170" y1="150" x2="280" y2="30"/>
<line x1="280" y1="90" x2="280" y2="210"/>
<line x1="280" y1="90" x2="390" y2="150"/>
<line x1="280" y1="210" x2="390" y2="150"/>
<line x1="390" y1="150" x2="280" y2="285"/>
<line x1="390" y1="150" x2="280" y2="30"/>
<line x1="390" y1="150" x2="500" y2="150"/>
</g><g font-family="sans-serif" font-size="15" text-anchor="middle">
<circle cx="170" cy="150" r="18" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2.5"/><text x="170" y="155" fill="#1b2160" font-weight="bold">a</text>
<circle cx="280" cy="90" r="18" fill="#ffd7cc" stroke="#e8553a" stroke-width="2.5"/><text x="280" y="95" fill="#1b2160" font-weight="bold">b</text>
<circle cx="280" cy="210" r="18" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/><text x="280" y="215" fill="#1b2160" font-weight="bold">p</text>
<circle cx="390" cy="150" r="18" fill="#fff7e6" stroke="#b7791f" stroke-width="2.5"/><text x="390" y="155" fill="#1b2160" font-weight="bold">q</text>
<circle cx="280" cy="285" r="18" fill="#ffd7cc" stroke="#e8553a" stroke-width="2.5"/><text x="280" y="290" fill="#1b2160" font-weight="bold">r</text>
<circle cx="280" cy="30" r="18" fill="#ffd7cc" stroke="#e8553a" stroke-width="2.5"/><text x="280" y="35" fill="#1b2160" font-weight="bold">s</text>
<circle cx="500" cy="150" r="18" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2.5"/><text x="500" y="155" fill="#1b2160" font-weight="bold">t</text>
<circle cx="500" cy="260" r="18" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2.5"/><text x="500" y="265" fill="#1b2160" font-weight="bold">u</text>
<g font-size="13" text-anchor="start"><text x="20" y="230" fill="#2a3bd1">R1: a, t, u</text><text x="20" y="250" fill="#e8553a">R2: b, r, s</text><text x="20" y="270" fill="#15803d">R3: p</text><text x="20" y="290" fill="#b7791f">R4: q</text></g>
</g></svg>
```

One subtle point: before instruction 4, `r` is live and `p` is not, because 3 was the last use of `p`. So `r` can reuse `p`'s register, or `b`'s. The colouring above puts `b, r, s` in one register.

## Shortcuts and traps

- **Leaders: first, target, after a jump.** The instruction after a *conditional* jump is a leader too. Count blocks as the number of leaders.
- **use[B] means used before defined in B.** In `s = s + x`, `s` counts as used; in `t = 4 * i; x = a[t]`, `t` does not count.
- **Directions**: liveness and very busy expressions go backward; reaching definitions and available expressions go forward.
- **Initial values**: union problems start from $\varnothing$. Intersection problems start non-entry $\text{OUT}$ sets at the full set.
- **A variable can be live in a block that never mentions it**, because a later block uses it (`n` in B3 above).
- **Constant propagation needs exactly one reaching definition** with a constant value, or all reaching definitions giving the same constant.
- **Loop-invariant code motion is not always safe.** Check that the definition is the only one in the loop and that moving it cannot change a value seen after a loop that runs zero times.
- **Registers for straight-line code = maximum live at a point.** Count at every gap between instructions, including the entry (inputs) and the exit (live-out values).
- **Dead is not the same as unreachable.** Dead code runs but its result is never used; unreachable code never runs.

## Test yourself

<details><summary>1. How many basic blocks? 1: a = 1; 2: b = 2; 3: if a > b goto 6; 4: c = a; 5: goto 7; 6: c = b; 7: print c</summary>

Leaders: 1 (first), 4 (after the jump in 3), 6 (target of 3, and after the jump in 5), 7 (target of 5). So **4 blocks**: {1, 2, 3}, {4, 5}, {6}, {7}.
</details>

<details><summary>2. In a block containing x = y + 1; y = x * 2; z = y + w, what are use[B] and def[B]?</summary>

use $= \{y, w\}$: `y` is used in the first instruction before it is assigned; `x` and the second `y` are used only after being assigned here. def $= \{x, y, z\}$.
</details>

<details><summary>3. Which of these analyses is a backward analysis: reaching definitions, available expressions, live variables?</summary>

**Live variables.** Whether a variable is live depends on future uses, so information flows from the exit of a block towards its entry.
</details>

<details><summary>4. Why must available-expressions analysis start with OUT sets equal to all expressions rather than empty?</summary>

The meet is intersection. Around a loop, the header's IN is the intersection of the OUT of the block before the loop and the OUT of the loop's last block. If that last block started empty, the intersection would be empty on the first pass and could never grow back, so expressions that really are available on every path would be reported unavailable. Starting from the full set and shrinking finds the largest correct answer.
</details>

<details><summary>5. What is the minimum number of registers for this straight-line code, with a and b live on entry and only d live at the end? c = a + b; d = c * a; e = c + b; d = d - e</summary>

Live sets, working back from $\{d\}$: before `d = d - e`: $\{d, e\}$; before `e = c + b`: $\{b, c, d\}$; before `d = c * a`: $\{a, b, c\}$; before `c = a + b`: $\{a, b\}$. Maximum **3** registers.
</details>

<details><summary>6. Can the assignment t = 4 * i in the loop of the array-sum example be moved out of the loop? Why or why not?</summary>

**No.** `i` changes inside the loop (`i = i + 1`), so `4 * i` is not loop-invariant. It is an induction variable, and the right optimisation is strength reduction: start `t` at 0 before the loop and do `t = t + 4` each iteration.
</details>

<details><summary>7. A program has definitions d1: x = 5 in block B1 and d2: x = 7 in block B2, and both B1 and B2 jump to B3, which computes y = x + 1. Can constant propagation replace x by a constant in B3?</summary>

**No.** Both $d_1$ and $d_2$ reach B3 with different constants (5 and 7), so `x` is not a single known constant there. (If both had assigned 5, it could.)
</details>
