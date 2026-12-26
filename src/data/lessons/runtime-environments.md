---
slug: runtime-environments
title: Runtime environments: activation records, scope and parameter passing
subject: Compiler design
unit: Compiler design
exams: gate
level: Beginner to exam level
summary: What a compiled program keeps in memory while it runs, how each call gets its own activation record on the stack, how static and dynamic scope find a variable, how access links reach variables of enclosing procedures, and how the four ways of passing parameters give different answers on the same program.
refs:
  - NPTEL: Compiler Design (IISc Bangalore, Y. N. Srikant) | https://nptel.ac.in/courses/106108113
  - Stanford CS143: Compilers, runtime organisation lecture notes | https://web.stanford.edu/class/cs143/
  - Wikipedia: Call stack | https://en.wikipedia.org/wiki/Call_stack
  - Wikipedia: Evaluation strategy | https://en.wikipedia.org/wiki/Evaluation_strategy
  - Wikipedia: Scope (computer science) | https://en.wikipedia.org/wiki/Scope_(computer_science)
---

## Two programs, one source, two answers

Here is a tiny program. Read it and decide what it prints.

```c
#include <stdio.h>
int x = 5;
void g(void) { x = x * 2; }
void f(void) { int x = 3; g(); printf("%d\n", x); }
int main(void) { f(); printf("%d\n", x); return 0; }
```

Compiled with gcc it prints `3` and then `10`. Inside `g`, the name `x` means the global `x`, because that is the `x` you see when you *read the text* of `g`. `f`'s own `x` is never touched.

Now the same program in Bash, which looks names up differently:

```bash
x=5
g() { x=$((x * 2)); }
f() { local x=3; g; echo $x; }
f; echo $x
```

This prints `6` and then `5`. When `g` runs, Bash asks "which `x` is alive *right now*, most recently created?" That is `f`'s local `x`, so `f`'s copy doubles and the global stays 5.

Both answers are correct for their language. The difference is not in the parser or the grammar. It is in the **runtime environment**: the data structures a compiled program builds while it runs, to know where each variable lives, where to return after a call, and what each name means. The lexer and parser ([lexing and parsing](/lessons/lexing-and-parsing)) only understand the shape of the program; this lesson is about what happens when it actually runs.

## How a running program uses memory

The compiler arranges the program's memory (its address space) into regions:

- **Code**: the machine instructions. Fixed size, known at compile time.
- **Static data**: globals and `static` variables. Also fixed size, so the compiler gives each one a fixed address.
- **Heap**: memory asked for at run time (`malloc`, `new`) whose lifetime is not tied to any call. It usually grows towards higher addresses.
- **Stack**: one **activation record** (also called a **stack frame**) for every call that has started and not yet returned. It usually grows towards lower addresses, towards the heap, with free space between them.

```figure Left: the regions of a running program; the heap and the stack grow into the free space between them. Right: what a typical activation record holds. The exact order differs between compilers.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Memory layout with code, static data, heap growing down the page, free space, and stack growing up; beside it an activation record with parameters, return value, control link, access link, saved status, locals and temporaries">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" text-anchor="middle">
<text x="110" y="22" fill="#1b2160" font-weight="bold">Address space</text>
<rect x="40" y="34" width="140" height="36" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="110" y="57" fill="#1b2160">Code</text>
<rect x="40" y="70" width="140" height="36" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/><text x="110" y="93" fill="#1b2160">Static data</text>
<rect x="40" y="106" width="140" height="46" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><text x="110" y="134" fill="#1b2160">Heap</text>
<rect x="40" y="152" width="140" height="62" fill="#ffffff" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/><text x="110" y="188" fill="#64748b">free</text>
<rect x="40" y="214" width="140" height="56" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/><text x="110" y="247" fill="#1b2160">Stack</text>
<path d="M195 132 L195 168" stroke="#15803d" stroke-width="2.5"/><polygon points="189,164 201,164 195,176" fill="#15803d"/>
<path d="M195 242 L195 206" stroke="#e8553a" stroke-width="2.5"/><polygon points="189,210 201,210 195,198" fill="#e8553a"/>
<text x="40" y="290" font-size="13" text-anchor="start" fill="#64748b">low addresses at top, high at bottom</text>
<text x="400" y="22" fill="#1b2160" font-weight="bold">One activation record</text>
<g text-anchor="start">
<rect x="300" y="34" width="200" height="30" fill="#ffffff" stroke="#1b2160" stroke-width="1.5"/><text x="312" y="54" fill="#1b2160">actual parameters</text>
<rect x="300" y="64" width="200" height="30" fill="#ffffff" stroke="#1b2160" stroke-width="1.5"/><text x="312" y="84" fill="#1b2160">returned value</text>
<rect x="300" y="94" width="200" height="30" fill="#fff7e6" stroke="#b7791f" stroke-width="1.5"/><text x="312" y="114" fill="#1b2160">control link (caller)</text>
<rect x="300" y="124" width="200" height="30" fill="#fff7e6" stroke="#b7791f" stroke-width="1.5"/><text x="312" y="144" fill="#1b2160">access link (enclosing)</text>
<rect x="300" y="154" width="200" height="60" fill="#ffffff" stroke="#1b2160" stroke-width="1.5"/><text x="312" y="178" fill="#1b2160">saved machine status:</text><text x="312" y="198" fill="#1b2160">return address, registers</text>
<rect x="300" y="214" width="200" height="30" fill="#ffd7cc" stroke="#e8553a" stroke-width="1.5"/><text x="312" y="234" fill="#1b2160">local data</text>
<rect x="300" y="244" width="200" height="30" fill="#ffd7cc" stroke="#e8553a" stroke-width="1.5"/><text x="312" y="264" fill="#1b2160">temporaries</text>
</g>
<line x1="180" y1="214" x2="300" y2="34" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="180" y1="270" x2="300" y2="274" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
</g></svg>
```

### What goes in an activation record

- **Actual parameters** passed by the caller (often in registers first, then on the stack).
- **Returned value** (often in a register instead).
- **Control link** (dynamic link): a pointer to the caller's activation record, so the stack can be popped on return.
- **Access link** (static link): a pointer to the activation record of the procedure that *encloses this one in the source text*. Only languages with nested procedures (Pascal, Ada, ML, Python closures) need it. C has no nested functions, so it has none.
- **Saved machine status**: the return address and any registers the call must restore.
- **Local data** and **temporaries** the compiler created for evaluating expressions.

Everything whose size is known at compile time sits at a fixed **offset** from a frame pointer, so the code says "local `x` is at `fp - 12`" and never needs to search. A local array whose size is known only at run time goes at the end of the frame, reached through a pointer kept at a fixed offset.

### Who does what in a call

The work of a call is split between the caller (the **calling sequence**) and the callee:

1. The caller evaluates the actual parameters and stores them where the callee expects them.
2. The caller saves the return address and its frame pointer (the control link), then jumps.
3. The callee saves the registers it will use, sets up its frame pointer, and makes room for locals and temporaries.
4. On return, the callee puts the result in place, restores registers and the frame pointer, and jumps to the return address. The caller picks up the result.

## Static, stack and heap allocation

Which of the three a language needs depends on what it allows.

| Allocation | Decided | Supports recursion? | Lifetime | Example |
|---|---|---|---|---|
| Static | at compile time | no: one copy of each local | whole run | FORTRAN 77 locals, C `static` |
| Stack | at call time | yes: a fresh frame per call | one call | C, Java, Pascal locals |
| Heap | whenever asked | yes | until freed or collected | `malloc`, objects, closures |

> A language with recursion cannot use only static allocation: two live calls of the same function need two copies of its locals.

Stack allocation works because calls are **properly nested**: if `p` calls `q`, then `q` returns before `p` does. That last-in, first-out order is exactly a stack. Anything that must outlive the call that created it (a linked list built inside a function and returned, or a closure that remembers a local) cannot live in that call's frame, so it goes on the heap.

### The activation tree

Draw each call as a node and each call it makes as a child, left to right in time. That is the **activation tree**. At any moment, the frames on the stack are exactly the path from the root to the call running now.

```figure The activation tree of fib(4), with the base cases fib(1) and fib(0). The coral path is the stack at the moment the first fib(0) runs: four frames, although nine calls happen in total.
<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Activation tree of fib of 4 with nine nodes; a highlighted root-to-leaf path matches a stack of four frames shown on the right">
<rect width="560" height="270" fill="#f7f8fe"/>
<g stroke-width="2.5" fill="none">
<line x1="200" y1="45" x2="110" y2="105" stroke="#e8553a"/><line x1="200" y1="45" x2="300" y2="105" stroke="#64748b"/>
<line x1="110" y1="105" x2="60" y2="165" stroke="#e8553a"/><line x1="110" y1="105" x2="165" y2="165" stroke="#64748b"/>
<line x1="300" y1="105" x2="255" y2="165" stroke="#64748b"/><line x1="300" y1="105" x2="345" y2="165" stroke="#64748b"/>
<line x1="60" y1="165" x2="30" y2="225" stroke="#64748b"/><line x1="60" y1="165" x2="100" y2="225" stroke="#e8553a"/>
</g>
<g font-family="sans-serif" font-size="13" text-anchor="middle">
<ellipse cx="200" cy="45" rx="34" ry="16" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/><text x="200" y="50" fill="#1b2160">fib(4)</text>
<ellipse cx="110" cy="105" rx="34" ry="16" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/><text x="110" y="110" fill="#1b2160">fib(3)</text>
<ellipse cx="300" cy="105" rx="34" ry="16" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="300" y="110" fill="#1b2160">fib(2)</text>
<ellipse cx="60" cy="165" rx="34" ry="16" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/><text x="60" y="170" fill="#1b2160">fib(2)</text>
<ellipse cx="165" cy="165" rx="34" ry="16" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="165" y="170" fill="#1b2160">fib(1)</text>
<ellipse cx="255" cy="165" rx="34" ry="16" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="255" y="170" fill="#1b2160">fib(1)</text>
<ellipse cx="345" cy="165" rx="34" ry="16" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="345" y="170" fill="#1b2160">fib(0)</text>
<ellipse cx="34" cy="225" rx="30" ry="16" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><text x="34" y="230" fill="#1b2160">fib(1)</text>
<ellipse cx="102" cy="225" rx="30" ry="16" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/><text x="102" y="230" fill="#1b2160">fib(0)</text>
<text x="34" y="258" font-size="13" fill="#64748b">returned</text><text x="110" y="258" font-size="13" fill="#e8553a">running</text>
<text x="480" y="30" font-weight="bold" fill="#1b2160">Stack now</text>
<rect x="425" y="44" width="110" height="36" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/><text x="480" y="67" fill="#1b2160">fib(0)  top</text>
<rect x="425" y="80" width="110" height="36" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/><text x="480" y="103" fill="#1b2160">fib(2)</text>
<rect x="425" y="116" width="110" height="36" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/><text x="480" y="139" fill="#1b2160">fib(3)</text>
<rect x="425" y="152" width="110" height="36" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/><text x="480" y="175" fill="#1b2160">fib(4)</text>
<text x="480" y="212" fill="#64748b">deepest stack: 4</text><text x="480" y="232" fill="#64748b">total calls: 9</text>
</g></svg>
```

For `fib(n)` written this way, the stack never holds more than $n$ frames (one per level, $n, n-1, \dots, 1$), but the number of calls is $2F_{n+1} - 1$, where $F_k$ is the $k$th Fibonacci number: 9 for $n = 4$, 15 for $n = 5$. Exams like to ask both numbers in the same question. Space depends on the **depth** of the tree, time on its **size**.

## Scope: which declaration does a name mean?

The **scope rule** of a language decides, for each use of a name, which declaration it refers to.

- **Static (lexical) scope**: look at the program text. Use the nearest enclosing block or procedure, *in the source*, that declares the name. C, Java, Pascal, Python and almost every modern language do this. It can be settled at compile time.
- **Dynamic scope**: look at the run. Use the most recent declaration of that name that is still active on the call stack. Early Lisp, Bash, Perl's `local` and some macro systems do this. It can only be settled at run time.

In the opening example, `g` has no `x` of its own. Static scope asks "what encloses `g` in the text?", which is the global level, so `x` is the global. Dynamic scope asks "who called `g`, and do they have an `x`?" `f` called it, and `f` has an `x`, so that is the one.

To trace dynamic scope by hand, keep the stack of frames and, for each name, search from the top of the stack downward. To trace static scope, ignore the call order completely and read the nesting of the source.

### Worked example: a GATE-style scope trace

```
int a = 1, b = 2;
void P() { a = a + b; print(a); }
void Q() { int b = 10; P(); print(b); }
main()   { int a = 4; Q(); print(a); }
```

Here `main`, `P` and `Q` are all declared at the global level, and `main` declares its own local `a`.

**Static scope.** In `P`, both `a` and `b` are the globals (1 and 2). So $a = 1 + 2 = 3$ and `P` prints 3. `Q` prints its own `b`, 10. `main` prints its own local `a`, 4. Output: **3 10 4**.

**Dynamic scope.** When `P` runs, the stack is `main` (with `a = 4`), `Q` (with `b = 10`), `P`. The most recent `a` is `main`'s, the most recent `b` is `Q`'s. So $a = 4 + 10 = 14$, written into `main`'s `a`, and `P` prints 14. `Q` prints 10. `main` prints its `a`, now 14. Output: **14 10 14**.

## Nested procedures and access links

In languages that let one procedure be declared inside another, a procedure can use the locals of the procedures that enclose it. Those locals live in some *other* frame on the stack. Which one? Not simply the caller's: the caller may be a completely different procedure.

Give each procedure a **nesting depth**: the outermost (main program) is depth 1, a procedure declared inside it is depth 2, and so on. Each frame stores an **access link** to the most recent frame of the procedure that immediately encloses it in the text.

Two rules do all the work:

1. **Using a variable.** Code at depth $n_p$ that uses a variable declared at depth $n_x$ (with $n_x \le n_p$) follows the access link $n_p - n_x$ times, then reads at the variable's fixed offset. Both numbers are known at compile time, so the compiler emits exactly that many pointer loads.
2. **Making a call.** When a procedure at depth $n_p$ calls one at depth $n_q$:
   - if $n_q = n_p + 1$ (calling a procedure declared directly inside you), the new access link points to the caller's own frame;
   - if $n_q \le n_p$, follow $n_p - n_q + 1$ access links from the caller; the frame you reach is the new access link.

### Worked example: building the links

```
program main            (depth 1)   var x
  procedure P           (depth 2)   var y
    procedure Q         (depth 3)   var z    { uses x, y; calls R }
  procedure R           (depth 2)            { calls P }
main calls P, P calls Q, Q calls R, R calls P
```

```figure The stack after main → P → Q → R → P. Control links (left, gold) always point to the caller. Access links (right, blue) point to the enclosing procedure's latest frame, which is often not the caller.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five stacked frames main, P, Q, R, P with control links on the left pointing to the frame below and access links on the right pointing to main or P">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" text-anchor="middle">
<rect x="200" y="236" width="160" height="40" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="280" y="261" fill="#1b2160">main (depth 1): x</text>
<rect x="200" y="186" width="160" height="40" fill="#ffffff" stroke="#1b2160" stroke-width="2"/><text x="280" y="211" fill="#1b2160">P (depth 2): y</text>
<rect x="200" y="136" width="160" height="40" fill="#ffffff" stroke="#1b2160" stroke-width="2"/><text x="280" y="161" fill="#1b2160">Q (depth 3): z</text>
<rect x="200" y="86" width="160" height="40" fill="#ffffff" stroke="#1b2160" stroke-width="2"/><text x="280" y="111" fill="#1b2160">R (depth 2)</text>
<rect x="200" y="36" width="160" height="40" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/><text x="280" y="61" fill="#1b2160">P (depth 2): y  top</text>
<g stroke="#b7791f" stroke-width="2" fill="none">
<path d="M200 206 C170 206 170 256 200 256"/><path d="M200 156 C170 156 170 206 200 206"/><path d="M200 106 C170 106 170 156 200 156"/><path d="M200 56 C170 56 170 106 200 106"/>
</g>
<g fill="#b7791f"><polygon points="200,256 191,251 191,261"/><polygon points="200,206 191,201 191,211"/><polygon points="200,156 191,151 191,161"/><polygon points="200,106 191,101 191,111"/></g>
<text x="105" y="150" fill="#b7791f">control links</text><text x="105" y="170" fill="#b7791f">(to caller)</text>
<g stroke="#2a3bd1" stroke-width="2" fill="none">
<path d="M360 201 C395 201 395 244 360 244"/>
<path d="M360 151 C385 151 385 196 360 196"/>
<path d="M360 101 C440 101 440 256 360 256"/>
<path d="M360 51 C475 51 475 268 360 268"/>
</g>
<g fill="#2a3bd1"><polygon points="360,244 369,240 369,248"/><polygon points="360,196 369,191 369,201"/><polygon points="360,256 369,252 369,260"/><polygon points="360,268 369,264 369,272"/></g>
<text x="515" y="140" fill="#2a3bd1">access</text><text x="515" y="160" fill="#2a3bd1">links</text>
<text x="280" y="294" font-size="13" fill="#64748b">stack grows upward in this picture</text>
</g></svg>
```

Work through each call with rule 2:

1. main (1) calls P (2): $n_q = n_p + 1$, so P's access link points to main.
2. P (2) calls Q (3): again one deeper, so Q's access link points to P.
3. Q (3) calls R (2): $n_q \le n_p$, follow $3 - 2 + 1 = 2$ links from Q: Q to P to main. R's access link points to **main**, although Q called it.
4. R (2) calls P (2): follow $2 - 2 + 1 = 1$ link from R, reaching main. The second P's access link points to **main**.

And rule 1: inside Q (depth 3), using `y` (depth 2) follows $3 - 2 = 1$ link to P's frame; using `x` (depth 1) follows **2** links.

### Displays: the faster alternative

A **display** is a small array $d[1], d[2], \dots$ where $d[i]$ points to the latest active frame at depth $i$. A variable at depth $i$ is then one load away: `d[i]` plus offset, however deep the call. On entry, a procedure at depth $i$ saves the old $d[i]$ in its own frame and sets $d[i]$ to itself; on exit it puts the old value back. The trade: access is constant time, but every call does a save and a restore.

## Parameter passing: four answers to one program

How the actual parameter in a call is bound to the formal parameter in the procedure is the **parameter-passing mode**. Here is one program run under all four classic modes.

```
int i = 0;  int a[3] = {1, 2, 3};
void p(x, y) { x = x + 1; i = i + 1; y = y + x; }
main: p(i, a[i]);   print i, a[0], a[1], a[2]
```

- **Call by value.** `x` and `y` get copies, 0 and 1. Changing them changes nothing outside. Only `i = i + 1` reaches the global. Prints **1, 1 2 3**.
- **Call by reference.** The caller passes addresses, computed once at the call: `x` is another name for `i`, `y` for `a[0]` (since `i` was 0 then). `x = x + 1` makes `i` 1; `i = i + 1` makes `i` 2; `y = y + x` makes `a[0] = 1 + 2 = 3`. Prints **2, 3 2 3**.
- **Call by value-result** (copy-in, copy-out). Copies 0 and 1 go in, and the *addresses* of `i` and `a[0]` are remembered. Inside: local `x` becomes 1; global `i` becomes 1; local `y = 1 + 1 = 2`. On return, `x` is copied to `i` (1) and `y` to `a[0]` (2). Prints **1, 2 2 3**.
- **Call by name.** Each use of a formal re-evaluates the actual parameter's text in the caller's environment (as if the text were pasted in, with renaming to avoid clashes). `x = x + 1` is `i = i + 1`, so `i` is 1; then `i` becomes 2; `y = y + x` is `a[i] = a[i] + i` with `i = 2`, so `a[2] = 3 + 2 = 5`. Prints **2, 1 2 5**.

The difference between reference and value-result is **aliasing**: under reference, the write to the global `i` and the write through `x` hit the same cell at once; under value-result, the local copy hides the global change until the copy-back overwrites it.

This simulation runs the body under each mode. Each parameter is a pair (read, write); for call by name, the pair recomputes `a[i]` every time it is used.

```python
def run(mode):
    g = {"i": 0, "a": [1, 2, 3]}
    ref_i = (lambda: g["i"], lambda v: g.__setitem__("i", v))
    k = g["i"]                                    # a[i] decided at the call
    ref_ai = (lambda: g["a"][k], lambda v: g["a"].__setitem__(k, v))
    X, Y = ref_i, ref_ai
    if mode == "name":                            # recompute a[i] on every use
        Y = (lambda: g["a"][g["i"]], lambda v: g["a"].__setitem__(g["i"], v))
    if mode in ("value", "value-result"):         # private copies
        box = {"x": X[0](), "y": Y[0]()}
        X = (lambda: box["x"], lambda v: box.__setitem__("x", v))
        Y = (lambda: box["y"], lambda v: box.__setitem__("y", v))
    X[1](X[0]() + 1)          # x = x + 1
    g["i"] += 1               # i = i + 1
    Y[1](Y[0]() + X[0]())     # y = y + x
    if mode == "value-result":                    # copy back, left to right
        ref_i[1](box["x"]); ref_ai[1](box["y"])
    return g["i"], g["a"]

for m in ["value", "reference", "value-result", "name"]:
    print(f"{m:13}", *run(m))
```

It prints `value 1 [1, 2, 3]`, `reference 2 [3, 2, 3]`, `value-result 1 [2, 2, 3]` and `name 2 [1, 2, 5]`, matching the hand traces.

Two more modes worth naming: **call by need** (lazy evaluation, as in Haskell) is call by name with the result remembered after the first evaluation, so the argument is computed at most once. And Java and Python are **call by value where the values are references**: a method can change the object you passed, but assigning a new object to the parameter does not change the caller's variable.

### Worked example: the swap test

```
void swap(x, y) { int t = x; x = y; y = t; }
int i = 1; int a[3] = {5, 6, 7};
swap(i, a[i]);
```

- By value: nothing changes. **i = 1, a = 5 6 7.**
- By reference: `x` is `i`, `y` is `a[1]`. After the swap, **i = 6, a = 5 1 7.**
- By name: `t = i` (1); `i = a[i]` makes `i` 6; `a[i] = t` now means `a[6] = 1`, which is **out of bounds**. This is the famous reason call by name cannot write a general swap.

## The heap and garbage collection

Heap blocks are allocated in any order and freed in any order, so the heap becomes a mix of used blocks and holes. Two problems come with manual freeing:

- a **memory leak**: a block nobody points to any more but nobody freed;
- a **dangling pointer**: a pointer to a block that was freed (or to a local of a call that has returned), which may now hold something else.

Returning the address of a local is the classic dangling pointer: the frame is popped on return, and the next call reuses that memory.

Languages with **garbage collection** free blocks automatically when the program can no longer reach them from its **roots** (globals, registers and the stack):

- **Reference counting**: each block counts the pointers to it and is freed when the count hits 0. Simple and incremental, but a cycle of blocks that point to each other never reaches 0, so cycles leak.
- **Mark and sweep**: trace from the roots and mark everything reachable, then sweep through the heap and free the unmarked. Handles cycles; leaves fragmentation.
- **Copying**: copy reachable blocks into a fresh half of the heap, packed together. No fragmentation, but only half the heap is usable at a time.

## Shortcuts and traps

- **Static scope: read the text. Dynamic scope: read the stack.** For dynamic scope, write the stack of frames with their locals and search from the top.
- **The access link is not the control link.** The control link points to the caller; the access link points to the textually enclosing procedure. They coincide only when a procedure calls one nested directly inside it.
- **Hop counts are compile-time numbers**: $n_p - n_x$ for a variable, $n_p - n_q + 1$ for a call to a procedure at the same or a shallower depth.
- **Recursion needs a stack.** "Which feature forces dynamic allocation of activation records?" Recursion. "Which forces heap allocation?" Data or closures that outlive the call.
- **Space versus time in recursion**: maximum stack depth is the height of the activation tree; total calls is its number of nodes.
- **Value-result versus reference** differ only when something else can reach the same cell (a global, or the same variable passed twice). With `p(i, i)` under value-result, the copy-backs happen in some order and the last one wins; the answer depends on that order, so a good question states it.
- **Call by name re-evaluates every time.** If the actual is `a[i]` and `i` changes inside the body, later uses mean a different element.
- **Expression actuals under reference.** For `p(i + 1)` by reference, the compiler stores the value in a temporary and passes the temporary's address; the procedure's writes go to the temporary and are lost.

## Test yourself

<details><summary>1. Which of these needs a stack of activation records rather than purely static allocation: loops, recursion, global arrays, or constants?</summary>

**Recursion.** Two calls of the same procedure can be live at once, and each needs its own locals. Loops, globals and constants are all fine with static allocation.
</details>

<details><summary>2. With static scoping, a procedure at nesting depth 4 uses a variable declared at depth 1. How many access links does it follow? And with a display?</summary>

$4 - 1 =$ **3** access links. With a display, **one** load: $d[1]$, then the offset.
</details>

<details><summary>3. Under dynamic scoping, what does this print? int n = 1; void show() print n; void set() n = 7; void outer() int n = 3; set(); show(); main: outer(); show();</summary>

When `set` and `show` run inside `outer`, the most recent `n` on the stack is `outer`'s. So `set` changes `outer`'s `n` to 7 and `show` prints **7**. Back in `main`, only the global `n` is active, still 1, so the second `show` prints **1**. Output: **7 1**. (Static scope would give 7 then 7, because `set` would change the global.)
</details>

<details><summary>4. A procedure at depth 4 calls a procedure declared at depth 2. How many access links does the caller follow to find the new frame's access link, and where does it land?</summary>

$n_p - n_q + 1 = 4 - 2 + 1 =$ **3** links: from the depth-4 frame to depth 3, to depth 2, to **the latest depth-1 frame**, which is exactly the procedure that encloses a depth-2 procedure.
</details>

<details><summary>5. int x = 10; void f(y) { y = y + 5; x = x * 2; } main: f(x); print x. What is printed under call by value, call by reference and call by value-result?</summary>

- Value: `y` is a copy; only `x = x * 2` counts: **20**.
- Reference: `y` is `x`: $x = 15$, then $x = 30$: **30**.
- Value-result: local `y = 15`; global `x = 20`; on return `y` is copied to `x`: **15**.
</details>

<details><summary>6. How many calls does fib(6) make, and how deep does the stack get, if fib(n) returns n for n below 2 and fib(n-1) + fib(n-2) otherwise?</summary>

Calls: $2F_7 - 1 = 2 \times 13 - 1 =$ **25**. Deepest stack: **6** frames, fib(6) down to fib(1).
</details>

<details><summary>7. Why can reference counting fail to free memory that a mark-and-sweep collector would free?</summary>

Blocks that point to each other in a **cycle** keep each other's counts above zero even when nothing outside points to them. Mark and sweep starts from the roots, never reaches the cycle, and frees it.
</details>
