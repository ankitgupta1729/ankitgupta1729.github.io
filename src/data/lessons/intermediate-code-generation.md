---
slug: intermediate-code-generation
title: Intermediate code: three-address code, DAGs, SSA and backpatching
subject: Compiler design
unit: Compiler design
exams: gate
level: Beginner to exam level
summary: How a compiler turns a parsed program into simple three-address instructions, how those are stored as quadruples, triples or indirect triples, how a DAG finds repeated work in a basic block, what static single assignment form is, and how backpatching fills in jump targets in one pass.
refs:
  - NPTEL: Compiler Design (IISc Bangalore, Y. N. Srikant) | https://nptel.ac.in/courses/106108113
  - Stanford CS143: Compilers | https://web.stanford.edu/class/cs143/
  - Wikipedia: Three-address code | https://en.wikipedia.org/wiki/Three-address_code
  - Wikipedia: Static single-assignment form | https://en.wikipedia.org/wiki/Static_single-assignment_form
---

## Why not go straight to machine code?

Suppose you write compilers for 3 languages (C, Go, Rust) and want each to run on 4 processors (x86, ARM, RISC-V, MIPS). Writing a direct translator for every pair is $3 \times 4 = 12$ compilers. Put a common middle language between them and you need 3 front ends (language to middle) plus 4 back ends (middle to machine): 7 pieces. Add a fifth processor and you write one more back end, not three more compilers.

That middle language is the **intermediate representation** (IR). It has a second job too: optimisations written once on the IR work for every language and every machine. This is how GCC and LLVM are organised.

A good IR is easy to produce from a parse tree and easy to turn into machine code. The most common choice for exams, and the one this lesson is about, is **three-address code**. The parse tree it starts from comes from the parser and the semantic actions you met in [lexing and parsing](/lessons/lexing-and-parsing); this lesson starts where syntax-directed translation hands over.

## Three-address code

Each instruction has **at most one operator on the right side**, and so mentions at most three addresses (two operands and a result). A long expression is broken up using compiler-made **temporaries** $t_1, t_2, \dots$

`x = (a + b) * (a + b) - c` becomes

```
t1 = a + b
t2 = a + b
t3 = t1 * t2
t4 = t3 - c
x  = t4
```

The kinds of instruction are few, which is the point:

| Form | Example | Meaning |
|---|---|---|
| binary assignment | `x = y op z` | arithmetic or logic |
| unary assignment | `x = op y` | `minus`, `not`, type conversion |
| copy | `x = y` | |
| unconditional jump | `goto L` | |
| conditional jump | `if x relop y goto L` | `relop` is `<`, `==`, ... |
| procedure call | `param x` ... `call p, n` | `n` is the number of parameters |
| indexed copy | `x = y[i]`, `x[i] = y` | `i` is a byte offset |
| address and pointer | `x = &y`, `x = *y`, `*x = y` | |

Other IRs you should recognise: the **syntax tree** (the parse tree with the punctuation removed), the **DAG** (a syntax tree with shared common subexpressions, below), and **postfix** notation (`a b + a b + * c -` for the example above).

### Worked example: array references

`A` is a $10 \times 20$ array of 4-byte integers stored **row-major** (row 0 first, then row 1, ...), indices starting at 0. The element `A[i][j]` sits $i \times 20 + j$ elements after the start, so its byte offset is $(i \times 20 + j) \times 4$. The statement `x = A[i][j]` becomes

```
t1 = i * 20
t2 = t1 + j
t3 = t2 * 4
x  = A[t3]
```

If `A` starts at address 1000, then `A[3][5]` is at $1000 + (3 \times 20 + 5) \times 4 =$ **1260**. In column-major order (columns first, as in Fortran) the offset is $(j \times 10 + i) \times 4$, and the same element is at $1000 + (5 \times 10 + 3) \times 4 = 1212$. If the lower bounds are not 0, subtract them first: offset $= ((i - l_1) \times n_2 + (j - l_2)) \times w$.

## Storing it: quadruples, triples and indirect triples

Three-address code has to live in a data structure. There are three standard layouts, shown here for the five instructions above (with `t2` already replaced by `t1`, so the reuse is visible).

**Quadruples**: four fields, `op, arg1, arg2, result`. Temporaries are named explicitly.

| # | op | arg1 | arg2 | result |
|---|---|---|---|---|
| 0 | `+` | a | b | t1 |
| 1 | `*` | t1 | t1 | t3 |
| 2 | `-` | t3 | c | t4 |
| 3 | `=` | t4 | | x |

**Triples**: three fields, `op, arg1, arg2`. A result has no name: an instruction is referred to by its **position**.

| # | op | arg1 | arg2 |
|---|---|---|---|
| 0 | `+` | a | b |
| 1 | `*` | (0) | (0) |
| 2 | `-` | (1) | c |
| 3 | `=` | x | (2) |

**Indirect triples**: the triples as above, plus a separate list of pointers giving the *order of execution*, for example `35: (0), 36: (1), 37: (2), 38: (3)`.

Why three? It is a trade between space and how easily an optimiser can move code.

- Triples save space (no result field, no temporaries in the symbol table). But if the optimiser moves instruction (1) somewhere else, every reference to "(1)" must be found and changed.
- Quadruples use more space, but instructions can be moved freely, because everyone refers to `t3` by name, not by position.
- Indirect triples get both: to reorder, permute the pointer list; the triples themselves, and the references between them, stay put.

> Quadruples: names, easy to move. Triples: positions, compact but rigid. Indirect triples: positions plus a reorderable list.

## DAGs: finding repeated work in a basic block

A **basic block** is a straight run of instructions with one way in (the first) and one way out (the last), with no jumps in between. (How a program is cut into basic blocks is in [code optimisation and data flow](/lessons/code-optimisation-data-flow).) Within one block, a **directed acyclic graph** shows which values are computed from which, and shares any value computed twice.

```figure The same expression as a syntax tree (left) and as a DAG (right). The DAG builds a + b once and points to it twice, so the code needs one addition, not two.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Syntax tree for x equals a plus b times a plus b minus c with two separate plus nodes, next to a DAG with one shared plus node">
<rect width="560" height="250" fill="#f7f8fe"/>
<g stroke="#64748b" stroke-width="2">
<line x1="140" y1="40" x2="105" y2="85"/><line x1="140" y1="40" x2="200" y2="85"/>
<line x1="105" y1="85" x2="60" y2="140"/><line x1="105" y1="85" x2="150" y2="140"/>
<line x1="60" y1="140" x2="35" y2="200"/><line x1="60" y1="140" x2="85" y2="200"/>
<line x1="150" y1="140" x2="125" y2="200"/><line x1="150" y1="140" x2="175" y2="200"/>
<line x1="420" y1="40" x2="385" y2="85"/><line x1="420" y1="40" x2="480" y2="85"/>
<path d="M385 85 C360 110 360 120 385 140" fill="none"/><path d="M385 85 C410 110 410 120 385 140" fill="none"/>
<line x1="385" y1="140" x2="350" y2="200"/><line x1="385" y1="140" x2="420" y2="200"/>
</g>
<g font-family="sans-serif" font-size="15" text-anchor="middle">
<text x="130" y="236" fill="#1b2160" font-weight="bold">Syntax tree: 9 nodes</text><text x="420" y="236" fill="#1b2160" font-weight="bold">DAG: 6 nodes</text>
<circle cx="140" cy="40" r="16" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="140" y="45" fill="#1b2160">−</text>
<circle cx="105" cy="85" r="16" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="105" y="90" fill="#1b2160">*</text>
<circle cx="200" cy="85" r="16" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><text x="200" y="90" fill="#1b2160">c</text>
<circle cx="60" cy="140" r="16" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/><text x="60" y="145" fill="#1b2160">+</text>
<circle cx="150" cy="140" r="16" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/><text x="150" y="145" fill="#1b2160">+</text>
<circle cx="35" cy="200" r="16" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><text x="35" y="205" fill="#1b2160">a</text>
<circle cx="85" cy="200" r="16" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><text x="85" y="205" fill="#1b2160">b</text>
<circle cx="125" cy="200" r="16" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><text x="125" y="205" fill="#1b2160">a</text>
<circle cx="175" cy="200" r="16" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><text x="175" y="205" fill="#1b2160">b</text>
<circle cx="420" cy="40" r="16" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="420" y="45" fill="#1b2160">−</text>
<circle cx="385" cy="85" r="16" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="385" y="90" fill="#1b2160">*</text>
<circle cx="480" cy="85" r="16" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><text x="480" y="90" fill="#1b2160">c</text>
<circle cx="385" cy="140" r="16" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><text x="385" y="145" fill="#1b2160">+</text>
<circle cx="350" cy="200" r="16" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><text x="350" y="205" fill="#1b2160">a</text>
<circle cx="420" cy="200" r="16" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><text x="420" y="205" fill="#1b2160">b</text>
<text x="455" y="38" font-size="13" text-anchor="start" fill="#64748b">x</text>
</g></svg>
```

### Building the DAG of a block

Go through the instructions in order, keeping a table that says which node each variable currently names.

1. For `x = y op z`, find the nodes for `y` and `z`. If a variable has not been assigned yet in this block, make a **leaf** for its starting value (write it $y_0$).
2. If a node `op` with exactly those two children already exists, **reuse** it. Otherwise make a new node.
3. Attach the label `x` to that node, and remove `x` from whatever node it labelled before.

Step 3 is where students slip. After `b = ...`, a later use of `b` means the new node, not the leaf $b_0$; and a node computed from the old `b` is no longer "`op` with child `b`" for later instructions.

### Worked example: counting nodes and edges

Build the DAG of this block and count its nodes and edges.

```
p = q + r
r = p - s
s = q + r
t = s - q
p = t + q
```

1. `p = q + r`: leaves $q_0$, $r_0$; new node $n_1 = q_0 + r_0$, labelled `p`.
2. `r = p - s`: leaf $s_0$; new node $n_2 = n_1 - s_0$, labelled `r`.
3. `s = q + r`: `r` is now $n_2$, so this is $q_0 + n_2$, which is not $n_1$. New node $n_3$, labelled `s`.
4. `t = s - q`: new node $n_4 = n_3 - q_0$, labelled `t`.
5. `p = t + q`: new node $n_5 = n_4 + q_0$, labelled `p` (the label leaves $n_1$).

That is 3 leaves and 5 operator nodes: **8 nodes**, and each operator node has two edges to its children: **10 edges**.

Now suppose the question allows **algebraic identities**. Then `t = s - q` $= (q + r) - q = r$, so `t` labels $n_2$ and no node is made; and `p = t + q = r + q`, which is $n_3$ again by commutativity. The DAG shrinks to 3 leaves and 3 operator nodes: **6 nodes, 6 edges**. GATE has asked this kind of question; read whether identities are allowed (if the answer options include only the smaller numbers, they are).

The procedure above, written as code (this is **local value numbering**, which is how compilers actually do it):

```python
def build_dag(block, commutative="+*"):
    nodes, table, current = [], {}, {}       # nodes; (op,l,r) -> node; var -> node
    def leaf(v):
        if v not in current:
            nodes.append(("leaf", v + "0")); current[v] = len(nodes) - 1
        return current[v]
    for dst, a, op, b in block:
        l, r = leaf(a), leaf(b)
        key = (op, *sorted((l, r))) if op in commutative else (op, l, r)
        if key not in table:                 # a new computation
            nodes.append(key); table[key] = len(nodes) - 1
        current[dst] = table[key]            # dst now names this node
    edges = sum(2 for n in nodes if n[0] != "leaf")
    return len(nodes), edges

block = [("p","q","+","r"), ("r","p","-","s"), ("s","q","+","r"),
         ("t","s","-","q"), ("p","t","+","q")]
print(build_dag(block))    # (8, 10): no algebraic identities used
```

From the DAG you can read off what a block computes, find common subexpressions, spot **dead code** (a node with no live label and no parents), and regenerate shorter code by walking the DAG.

```figure The DAG of the worked example. Grey nodes and dashed edges disappear when algebraic identities are allowed: t becomes another name for n2, and the final p another name for n3.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DAG with leaves q0, r0, s0 and five operator nodes n1 to n5, where n4 and n5 are drawn grey to show they vanish under algebraic simplification">
<rect width="560" height="300" fill="#f7f8fe"/>
<g stroke="#64748b" stroke-width="2" fill="none">
<line x1="125" y1="215" x2="60" y2="270"/>
<line x1="125" y1="215" x2="190" y2="270"/>
<line x1="240" y1="165" x2="125" y2="215"/>
<line x1="240" y1="165" x2="340" y2="270"/>
<line x1="310" y1="115" x2="240" y2="165"/>
<path d="M310 115 C140 95 30 150 52 254"/>
</g>
<g stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4" fill="none">
<line x1="410" y1="85" x2="310" y2="115"/>
<line x1="490" y1="50" x2="410" y2="85"/>
<path d="M410 85 C250 40 20 70 46 258"/>
<path d="M490 50 C300 5 10 20 42 262"/>
</g>
<g font-family="sans-serif" font-size="14" text-anchor="middle">
<circle cx="60" cy="270" r="17" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><text x="60" y="275" fill="#1b2160">q0</text>
<circle cx="190" cy="270" r="17" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><text x="190" y="275" fill="#1b2160">r0</text>
<circle cx="340" cy="270" r="17" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><text x="340" y="275" fill="#1b2160">s0</text>
<circle cx="125" cy="215" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="125" y="220" fill="#1b2160">+</text>
<circle cx="240" cy="165" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="240" y="170" fill="#1b2160">−</text>
<circle cx="310" cy="115" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="310" y="120" fill="#1b2160">+</text>
<circle cx="410" cy="85" r="17" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><text x="410" y="90" fill="#64748b">−</text>
<circle cx="490" cy="50" r="17" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><text x="490" y="55" fill="#64748b">+</text>
<g font-size="13" text-anchor="start">
<text x="148" y="220" fill="#1b2160">n1: first p</text>
<text x="263" y="170" fill="#1b2160">n2: r</text>
<text x="333" y="120" fill="#1b2160">n3: s</text>
<text x="425" y="113" fill="#64748b">n4: t</text>
<text x="512" y="55" fill="#64748b">n5: p</text>
</g>
</g></svg>
```

## Static single assignment form

In **SSA form**, every variable is assigned **exactly once** in the program text. Each new assignment to `x` gets a fresh name: $x_1, x_2, \dots$, and every use refers to the one version that reaches it.

```
x = a + b          x1 = a + b
y = x * 2          y1 = x1 * 2
x = y - a    ->    x2 = y1 - a
y = x + y          y2 = x2 + y1
z = x * y          z1 = x2 * y2
```

The payoff: each use has exactly one definition, visible in its name. "Is this the same value?" becomes "is it the same name?", which makes constant propagation, dead-code removal and value numbering much simpler. LLVM's IR is in SSA form.

Straight-line code is easy. The difficulty is where control flow **joins**:

```
if (c) x = 1; else x = 2;
y = x;
```

After the `if`, `x` could be $x_1$ or $x_2$. SSA adds a **φ-function** (phi) at the join: $x_3 = \varphi(x_1, x_2)$, which means "$x_1$ if we came from the first branch, $x_2$ if from the second". Then $y_1 = x_3$. A φ is not a real instruction; it is removed before code generation by placing copies at the ends of the predecessor blocks.

**Counting**: questions ask "how many variables in the SSA form" or "which option is valid SSA". For the five-line block above, the versions are $x_1, x_2, y_1, y_2, z_1$ plus the inputs $a, b$ (never assigned, so they keep their names): **7 names**. To check an option, confirm that no name is assigned twice and that each use refers to the latest version on its path.

## Control flow and backpatching

Boolean expressions in `if` and `while` are usually translated into **jumping code**: there is no true/false value; instead, control jumps to one place if the condition is true and another if it is false. This gives **short-circuit** evaluation for free: in `a < b || c < d`, if `a < b` holds we jump to the true target without ever testing `c < d`.

The problem is that when we emit `if a < b goto ___`, we do not yet know the address of the true target: the code for it has not been generated. **Backpatching** solves this in one pass. Leave the target blank, keep a list of the blank jumps, and fill them all in when the target becomes known.

Each boolean expression $B$ carries two lists of instruction numbers:

- $B.\text{truelist}$: jumps to be filled with the target for "true";
- $B.\text{falselist}$: jumps to be filled with the target for "false".

Three helpers: `makelist(i)` makes a list holding $i$; `merge(p, q)` joins two lists; `backpatch(p, L)` writes target $L$ into every jump on list $p$. A marker $M \to \varepsilon$ records $M.\text{instr} = $ the number of the next instruction. In the table, "or" is `||`, "and" is `&&` and "not" is `!`.

| Production | Action |
|---|---|
| $B \to E_1 \text{ relop } E_2$ | truelist $=$ makelist(next), falselist $=$ makelist(next+1); emit `if E1 relop E2 goto _`; emit `goto _` |
| $B \to B_1 \text{ or } M\ B_2$ | backpatch($B_1$.falselist, $M$.instr); truelist $=$ merge($B_1$.truelist, $B_2$.truelist); falselist $= B_2$.falselist |
| $B \to B_1 \text{ and } M\ B_2$ | backpatch($B_1$.truelist, $M$.instr); truelist $= B_2$.truelist; falselist $=$ merge($B_1$.falselist, $B_2$.falselist) |
| $B \to \text{not } B_1$ | swap the two lists |
| $S \to \textbf{if}\ (B)\ M\ S_1$ | backpatch($B$.truelist, $M$.instr); $S$.nextlist $=$ merge($B$.falselist, $S_1$.nextlist) |

The `||` rule says: if $B_1$ is false, try $B_2$ (so $B_1$'s false jumps go to the start of $B_2$); if either is true, the whole thing is true. The `&&` rule is the mirror image.

### Worked example: `if (a < b || c < d && e < f) x = 1;`

`&&` binds tighter, so this is `a < b || (c < d && e < f)`. Number instructions from 100.

1. `a < b` emits 100 `if a < b goto _` and 101 `goto _`. Lists: true {100}, false {101}.
2. Marker before `c < d`: $M$.instr $= 102$.
3. `c < d` emits 102, 103. True {102}, false {103}.
4. Marker before `e < f`: 104. `e < f` emits 104, 105. True {104}, false {105}.
5. Reduce `&&`: backpatch {102} with 104. True {104}, false {103, 105}.
6. Reduce `||`: backpatch {101} with 102. True {100, 104}, false {103, 105}.
7. The `if`: the body starts at 106 (`x = 1`), so backpatch {100, 104} with 106. The false list {103, 105} goes into the statement's nextlist and is patched with 107 when the next statement begins.

```figure The finished jumping code. Green arrows are true exits, coral arrows false exits. Short-circuiting is visible: if a < b holds, control jumps straight to the body.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Eight numbered instructions from 100 to 107 with arrows showing jumps from the conditions to the body at 106 or past it to 107">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="monospace" font-size="14" fill="#1b2160">
<text x="150" y="40">100: if a &lt; b goto 106</text>
<text x="150" y="72">101: goto 102</text>
<text x="150" y="104">102: if c &lt; d goto 104</text>
<text x="150" y="136">103: goto 107</text>
<text x="150" y="168">104: if e &lt; f goto 106</text>
<text x="150" y="200">105: goto 107</text>
<text x="150" y="232">106: x = 1</text>
<text x="150" y="264">107: (next statement)</text>
</g>
<g fill="none" stroke-width="2">
<path d="M362 35 C470 60 470 215 262 227" stroke="#15803d"/>
<path d="M362 163 C410 175 410 220 262 227" stroke="#15803d"/>
<path d="M140 68 C115 75 115 95 140 100" stroke="#e8553a"/>
<path d="M362 99 C400 110 400 155 364 163" stroke="#15803d"/>
<path d="M140 132 C60 160 60 240 140 259" stroke="#e8553a"/>
<path d="M140 196 C95 210 95 245 140 259" stroke="#e8553a"/>
</g>
<g>
<polygon points="262,227 272,221 272,233" fill="#15803d"/>
<polygon points="364,163 374,157 374,169" fill="#15803d"/>
<polygon points="140,100 130,93 129,104" fill="#e8553a"/>
<polygon points="140,259 130,252 129,263" fill="#e8553a"/>
</g>
<g font-family="sans-serif" font-size="13">
<text x="478" y="130" fill="#15803d">true</text><text x="30" y="200" fill="#e8553a">false</text>
</g></svg>
```

The final code:

```
100: if a < b goto 106
101: goto 102
102: if c < d goto 104
103: goto 107
104: if e < f goto 106
105: goto 107
106: x = 1
107: ...
```

(Instruction 101 jumps to the very next instruction; an optimiser later removes such jumps.)

### Worked example: a while loop

`while (i < n) { s = s + i; i = i + 1; }` with $S \to \textbf{while}\ M_1\ (B)\ M_2\ S_1$: after $S_1$, emit `goto M1.instr`; backpatch $B$.truelist with $M_2$.instr; $S$.nextlist $= B$.falselist.

```
100: if i < n goto 102
101: goto 106
102: t1 = s + i
103: s = t1
104: i = i + 1
105: goto 100
106: ...
```

Count for exam purposes: the loop runs its test $n + 1$ times when $i$ starts at 0 and $n \ge 0$, and the body $n$ times.

## Shortcuts and traps

- **"At most three addresses"** means at most one operator on the right. `x = a + b * c` is not three-address code; it needs a temporary.
- **Triples have no result field**, and their references are positions like (2). Moving an instruction breaks those references; indirect triples fix that by reordering a list of pointers.
- **Quadruples put temporaries in the symbol table**; triples don't.
- **DAG node counts**: count leaves (one per variable used before being assigned in the block) plus operator nodes. Edges $= 2 \times$ binary operators $+ 1 \times$ unary operators. A reassigned variable makes later uses point to its new node, so "the same text" `q + r` may be a different node.
- **Read whether algebraic identities and commutativity are allowed.** They can shrink a DAG a lot.
- **SSA: one assignment per name in the text**, not one per run. A loop body assigns $x_2$ every iteration and is still SSA, with a φ at the loop header.
- **Backpatching `||`**: patch $B_1$'s **false** list to the start of $B_2$. For `&&`: patch $B_1$'s **true** list. Mixing these up is the most common error.
- **Row-major offset** for `A[i][j]` in an $m \times n$ array: $(i \times n + j) \times w$. The number of columns $n$ multiplies $i$, not the number of rows.

## Test yourself

<details><summary>1. Write the expression a = b * c + b * c - d as three-address code using as few temporaries as a DAG allows.</summary>

```
t1 = b * c
t2 = t1 + t1
t3 = t2 - d
a  = t3
```
Three temporaries (or two, if `t3` is written directly into `a`: `a = t2 - d`).
</details>

<details><summary>2. Why do indirect triples make code motion easier than plain triples?</summary>

Triples refer to results by their position, so moving an instruction changes positions and every reference must be updated. With indirect triples, the execution order is a separate list of pointers: reorder the list, and the triples (and the references between them) do not change.
</details>

<details><summary>3. How many nodes and edges does the DAG of this block have, with no algebraic identities? a = b + c; d = b + c; e = a * c; b = e - a</summary>

Leaves $b_0, c_0$. `a = b + c` makes $n_1$. `d = b + c` reuses $n_1$. `e = a * c` is $n_1 * c_0$: new node $n_2$. `b = e - a`: new node $n_3$. Total: 2 leaves + 3 operator nodes = **5 nodes**, and **6 edges**.
</details>

<details><summary>4. Convert to SSA and count all distinct variable names: x = 1; y = x + 2; x = y * x; y = y + x</summary>

$x_1 = 1$; $y_1 = x_1 + 2$; $x_2 = y_1 * x_1$; $y_2 = y_1 + x_2$. Names: $x_1, x_2, y_1, y_2$: **4**.
</details>

<details><summary>5. Using backpatching, after reducing B1 and-and B2, which list of B1 has been filled in, and with what?</summary>

$B_1$'s **truelist**, with the number of the first instruction of $B_2$ (if $B_1$ is true, we must go on to test $B_2$). $B_1$'s falselist joins $B$'s falselist, still unfilled.
</details>

<details><summary>6. A 2D array A[1..10][1..15] of 2-byte elements starts at address 500 and is stored row-major. Where is A[4][6]?</summary>

Offset $= ((4 - 1) \times 15 + (6 - 1)) \times 2 = (45 + 5) \times 2 = 100$, so the address is $500 + 100 =$ **600**.
</details>
