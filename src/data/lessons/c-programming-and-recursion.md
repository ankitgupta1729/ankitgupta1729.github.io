---
slug: c-programming-and-recursion
title: Programming in C: pointers, scope and recursion
subject: Programming and data structures
unit: Programming and data structures
exams: gate, iiith
level: Beginner to exam level
summary: The parts of C that exam questions are built on (storage classes and scope, pointers and arrays, strings, parameter passing, operators with side effects) and a reliable way to trace recursive functions with call stacks and recursion trees.
refs:
  - MIT OpenCourseWare 6.087: Practical Programming in C | https://ocw.mit.edu/courses/6-087-practical-programming-in-c-january-iap-2010/
  - NPTEL: Programming, Data Structures and Algorithms (IIT Madras) | https://nptel.ac.in/courses/106106127
  - Wikipedia: C syntax | https://en.wikipedia.org/wiki/C_syntax
  - Wikipedia: Evaluation strategy | https://en.wikipedia.org/wiki/Evaluation_strategy
---

## Start with a puzzle

What does this print?

```c
#include <stdio.h>

int count(void) {
    static int calls = 0;   /* initialised once, lives for the whole run */
    int local = 0;          /* created afresh on every call */
    calls++;
    local++;
    return calls * 10 + local;
}

int main(void) {
    for (int i = 0; i < 3; i++)
        printf("%d ", count());
    printf("\n");
    return 0;
}
```

It prints `11 21 31`. The variable `local` is born and dies with each call, so it is 1 every time. The variable `calls` is `static`: it is set to 0 once, before the program starts, and keeps its value between calls. If you got it right, you already understand the idea at the heart of half the C questions in GATE: **where a variable lives decides how long it lasts**. The other half are about pointers and recursion. This lesson covers all three, and every program in it was compiled with gcc and run to get the output shown.

## Where variables live: scope, lifetime, storage class

A running C program has a few regions of memory:

- the **code** (text) segment, holding the machine instructions;
- the **data** segment, holding global and `static` variables, which exist for the whole run and start at 0 unless initialised;
- the **stack**, holding each function call's local variables and parameters, created on the call and destroyed on return;
- the **heap**, holding memory from `malloc`, which lives until `free`.

Two separate questions about a variable:

- **Scope**: where in the source text can its name be used? A **block** scope variable is visible from its declaration to the closing brace; a **file** scope variable (declared outside every function) is visible from there to the end of the file.
- **Lifetime** (storage duration): when does it exist while the program runs? **Automatic** for ordinary locals (one call), **static** for globals and `static` locals (the whole run), **allocated** for heap memory.

The **storage classes**:

| Keyword | Where used | Effect |
|---|---|---|
| `auto` | locals (the default) | automatic lifetime, block scope |
| `static` | a local | static lifetime, still block scope: keeps its value between calls |
| `static` | a global or function | limits the name to this file (internal linkage) |
| `extern` | a declaration | "this is defined in another file or later" |
| `register` | locals | a hint to keep it in a register; you can't take its address |

An inner declaration **hides** an outer one with the same name for the rest of its block. In exam code, draw a box for each block and write each variable in the box where it was declared; then a name refers to the nearest enclosing box that declares it. (C uses this **static** or lexical scoping. Some questions invent a language with **dynamic** scoping, where a free name refers to the most recent *call* that declared it; read the question.)

## Pointers and arrays

A pointer holds an address. `&x` is the address of `x`; `*p` is the thing `p` points at. The two key facts:

1. **Pointer arithmetic is in elements, not bytes.** If `p` is an `int *`, then `p + 1` is the address of the next `int`, 4 bytes on, if an `int` is 4 bytes.
2. **An array's name, in most expressions, becomes a pointer to its first element.** So `a[i]` is defined as `*(a + i)`. (Which is why `i[a]` also works, as a party trick.)

```c
#include <stdio.h>

int main(void) {
    int a[] = {10, 20, 30, 40, 50};
    int *p = a + 1;          /* p points at 20 */
    printf("%d ", *p++);     /* prints 20, then p moves to 30 */
    printf("%d ", *++p);     /* p moves to 40, prints 40 */
    printf("%d ", ++*p);     /* the 40 becomes 41, prints 41 */
    printf("%d ", (*p)++);   /* prints 41, then it becomes 42 */
    printf("%d ", p[-2]);    /* two back from 42: prints 20 */
    printf("%ld\n", p - a);  /* index distance: 3 */
    return 0;
}
```

Output: `20 40 41 41 20 3`. The rule for reading these: postfix `++` binds tighter than `*`, and prefix `++` and `*` are applied right to left. So `*p++` is `*(p++)`: use the old `p`, then move it. `++*p` is `++(*p)`: change the value, not the pointer.

```figure The array from the program, after each statement. The pointer p starts at index 1 and moves twice; the last two statements change the value at index 3 instead of moving p.
<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Array of five ints with a pointer p moving from index 1 to index 3 while the value at index 3 changes from 40 to 42">
<rect width="560" height="220" fill="#f7f8fe"/>
<defs><marker id="pa" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#e8553a"/></marker></defs>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<g fill="#fff" stroke="#2a3bd1" stroke-width="2"><rect x="80" y="90" width="80" height="44"/><rect x="160" y="90" width="80" height="44"/><rect x="240" y="90" width="80" height="44"/><rect x="320" y="90" width="80" height="44" fill="#fde8e3"/><rect x="400" y="90" width="80" height="44"/></g>
<g font-weight="bold" font-size="15"><text x="120" y="118">10</text><text x="200" y="118">20</text><text x="280" y="118">30</text><text x="360" y="118">40→42</text><text x="440" y="118">50</text></g>
<g fill="#64748b"><text x="120" y="155">a[0]</text><text x="200" y="155">a[1]</text><text x="280" y="155">a[2]</text><text x="360" y="155">a[3]</text><text x="440" y="155">a[4]</text></g>
<g fill="#64748b"><text x="120" y="80">1000</text><text x="200" y="80">1004</text><text x="280" y="80">1008</text><text x="360" y="80">1012</text><text x="440" y="80">1016</text></g>
<text x="40" y="80" fill="#64748b">address</text>
<g stroke="#e8553a" stroke-width="2" fill="none"><path d="M200,30 L200,58" marker-end="url(#pa)"/><path d="M280,30 L280,58" marker-end="url(#pa)"/><path d="M360,30 L360,58" marker-end="url(#pa)"/></g>
<g fill="#e8553a"><text x="200" y="24">p = a + 1</text><text x="280" y="24">after *p++</text><text x="360" y="24">after *++p</text></g>
<text x="280" y="190">++*p and (*p)++ each add 1 to a[3], leaving p where it is</text>
<text x="280" y="210" fill="#64748b">p − a = (1012 − 1000) / 4 = 3 elements</text>
</g></svg>
```

### Two-dimensional arrays

`int m[3][4]` is an array of 3 rows, each an array of 4 `int`s, stored row after row. `m + 1` points to the *second row* (it moves 16 bytes), while `*(m + 1)`, which is `m[1]`, is that row used as an array, decaying to a pointer to its first `int`.

```c
#include <stdio.h>

int main(void) {
    int m[3][4] = {{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}};
    int (*row)[4] = m;       /* pointer to an array of 4 ints */
    printf("%d ", *(*(m + 1) + 2));        /* m[1][2] = 7 */
    printf("%d ", *(m[1] + 3));            /* m[1][3] = 8 */
    printf("%d ", (*(row + 2))[1]);        /* m[2][1] = 10 */
    printf("%zu %zu %zu\n", sizeof m, sizeof m[0], sizeof m[0][0]);
    return 0;
}
```

Output: `7 8 10 48 16 4`. The address of `m[i][j]` is $\text{base} + (i \times 4 + j) \times \text{sizeof(int)}$, the **row-major** formula. Note the declaration `int (*row)[4]`: a pointer to an array of four. Without the brackets, `int *row[4]` would be an array of four pointers.

### Strings

A string is a `char` array ending in the null character `'\0'`. `sizeof` counts the whole array including the null; `strlen` counts characters before it.

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char c[] = "CODE1234";
    char *p = c;
    printf("%s\n", p + (p[3] - p[0]));     /* 'E' - 'C' = 2 */
    printf("%zu %zu %zu\n", sizeof c, strlen(c), sizeof p);
    return 0;
}
```

Output: `DE1234` then `9 8 8` (the last is the size of a pointer on a typical 64-bit machine). `p[3] - p[0]` is the difference of two character codes, `'E'` (69) minus `'C'` (67), so `printf` starts two characters in. And `char c[] = "..."` makes a modifiable copy, while `char *s = "..."` points at a string literal that must not be modified.

## Passing parameters

**C passes every argument by value**: the function gets a copy. To let a function change the caller's variable, pass its address:

```c
#include <stdio.h>

void swap_wrong(int a, int b) { int t = a; a = b; b = t; }
void swap(int *a, int *b)     { int t = *a; *a = *b; *b = t; }

int main(void) {
    int x = 1, y = 2;
    swap_wrong(x, y);
    printf("%d %d\n", x, y);
    swap(&x, &y);
    printf("%d %d\n", x, y);
    return 0;
}
```

Output: `1 2` then `2 1`. The address is itself passed by value; what changes is the thing it points to. An array argument is passed as a pointer to its first element, which is why a function can change an array's contents, and why `sizeof` on an array parameter gives the size of a pointer, not of the array.

Exams also ask about other mechanisms, usually in pseudocode:

| Mechanism | What the callee gets | Changes visible to the caller |
|---|---|---|
| by value | a copy | never |
| by reference | an alias for the caller's variable | at once |
| by value-result | a copy, copied back on return | on return |
| by name | the argument's *expression*, re-evaluated at each use | at once, and the expression may mean something new each time |

Take `f(a, b) { a = a + b; b = a * 2; }` called as `f(i, i)` with `i = 2`:

- **By value:** `i` stays **2**.
- **By reference:** `a` and `b` are both `i`. `i = 2 + 2 = 4`, then `i = 4 × 2 = 8`. Result **8**.
- **By value-result:** `a = 2, b = 2`; then `a = 4`, `b = 8`. Both are copied back into `i`; if the copies go left to right, `i` ends as **8**, if right to left, **4**. Questions must say which.
- **By name:** like reference here, **8**. Name and reference differ when the argument is an expression such as `x[i]` and `i` changes inside the function: by name, `x[i]` then refers to a different element.

## Operators that bite

- **Integer division truncates towards zero** (C99 onwards): `-7 / 2` is `-3` and `-7 % 2` is `-1`. The sign of `%` follows the left operand: `7 % -2` is `1`.
- **`&&` and `||` short-circuit**: with `int i = 1, j = 0;`, the test `i++ || ++j` is true from its left side, so `++j` never runs and the values end as `i = 2, j = 0`. With `i = 0` instead, the left side is false, `++j` runs, and both end at 1.
- **Unsigned wrap-around**: for `unsigned int u = 0`, `u - 1` is 4294967295 (with 32-bit `unsigned int`), so `u - 1 > 0` is true, and a loop `for (unsigned k = 3; k >= 0; k--)` never ends.
- **Undefined behaviour**: `i = i++ + 1;` or `printf("%d %d", i, i++);` modify and read a variable without an ordering between them. The C standard gives no answer, so a well-set question won't ask; if one does, say "undefined".

## Recursion: frames and trees

A recursive function calls itself on a smaller input. Two parts are needed: a **base case** that returns without recursing, and a **recursive case** that moves towards it.

Each call gets its own **stack frame** with its own copies of the parameters and locals, plus the return address. Frames pile up as calls go deeper and come off as calls return. That is why every `n` below is a separate variable:

```c
#include <stdio.h>

int fact(int n) {
    if (n <= 1) return 1;      /* base case: stops the recursion */
    return n * fact(n - 1);    /* this frame waits for the call below */
}

int main(void) {
    printf("%d\n", fact(3));
    return 0;
}
```

```figure The call stack for fact(3). Calls push frames downward, each with its own n. When fact(1) returns 1, each waiting frame multiplies and returns in turn: 1, then 2, then 6.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four stacked frames for main, fact 3, fact 2 and fact 1 with return values flowing back up">
<rect width="560" height="250" fill="#f7f8fe"/>
<defs><marker id="fs" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#15803d"/></marker><marker id="fc" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#2a3bd1"/></marker></defs>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<g fill="#fff" stroke="#1b2160" stroke-width="1.5"><rect x="170" y="30" width="200" height="40"/><rect x="170" y="80" width="200" height="40"/><rect x="170" y="130" width="200" height="40"/><rect x="170" y="180" width="200" height="40" fill="#e6f4ea"/></g>
<g text-anchor="middle"><text x="270" y="55" font-weight="bold">main</text><text x="270" y="105">fact(3): n = 3, waits</text><text x="270" y="155">fact(2): n = 2, waits</text><text x="270" y="205">fact(1): n = 1, base case</text></g>
<g stroke="#2a3bd1" stroke-width="2" fill="none"><path d="M160,52 L130,52 L130,98 L160,98" marker-end="url(#fc)"/><path d="M160,102 L130,102 L130,148 L160,148" marker-end="url(#fc)"/><path d="M160,152 L130,152 L130,198 L160,198" marker-end="url(#fc)"/></g>
<text x="120" y="130" text-anchor="end" fill="#2a3bd1">calls</text>
<g stroke="#15803d" stroke-width="2" fill="none"><path d="M380,198 L410,198 L410,152 L380,152" marker-end="url(#fs)"/><path d="M380,148 L410,148 L410,102 L380,102" marker-end="url(#fs)"/><path d="M380,98 L410,98 L410,52 L380,52" marker-end="url(#fs)"/></g>
<g fill="#15803d"><text x="420" y="180">returns 1</text><text x="420" y="130">returns 2 × 1 = 2</text><text x="420" y="80">returns 3 × 2 = 6</text></g>
<text x="270" y="243" text-anchor="middle" fill="#64748b">the stack grows downward in this drawing</text>
</g></svg>
```

### Tracing with a recursion tree

When a function calls itself more than once, draw a **recursion tree**: one node per call, children for the calls it makes, in order. Then the output is read off by walking the tree in the order the code runs.

```c
#include <stdio.h>

void p(int n) {
    if (n > 0) {
        p(n - 1);
        printf("%d ", n);
        p(n - 1);
    }
}

int main(void) {
    p(3);
    printf("\n");
    return 0;
}
```

Output: `1 2 1 3 1 2 1`. The print sits *between* the two calls, so each node prints after its whole left subtree and before its right one: an in-order walk.

```figure The recursion tree of p(3), with the calls p(0) left out. The coral number beside each node is when it prints. Reading the nodes in that order gives 1 2 1 3 1 2 1.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Binary recursion tree of p 3 with print order numbers beside the nodes">
<rect width="560" height="250" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<g stroke="#64748b" stroke-width="1.6"><line x1="280" y1="50" x2="150" y2="125"/><line x1="280" y1="50" x2="410" y2="125"/><line x1="150" y1="125" x2="80" y2="200"/><line x1="150" y1="125" x2="220" y2="200"/><line x1="410" y1="125" x2="340" y2="200"/><line x1="410" y1="125" x2="480" y2="200"/></g>
<g fill="#fff" stroke="#2a3bd1" stroke-width="2"><rect x="245" y="32" width="70" height="34" rx="17"/><rect x="115" y="108" width="70" height="34" rx="17"/><rect x="375" y="108" width="70" height="34" rx="17"/><rect x="45" y="183" width="70" height="34" rx="17"/><rect x="185" y="183" width="70" height="34" rx="17"/><rect x="305" y="183" width="70" height="34" rx="17"/><rect x="445" y="183" width="70" height="34" rx="17"/></g>
<g font-weight="bold"><text x="280" y="54">p(3)</text><text x="150" y="130">p(2)</text><text x="410" y="130">p(2)</text><text x="80" y="205">p(1)</text><text x="220" y="205">p(1)</text><text x="340" y="205">p(1)</text><text x="480" y="205">p(1)</text></g>
<g fill="#e8553a" font-weight="bold"><circle cx="330" cy="30" r="11" fill="#fde8e3"/><text x="330" y="35">4</text><circle cx="200" cy="106" r="11" fill="#fde8e3"/><text x="200" y="111">2</text><circle cx="460" cy="106" r="11" fill="#fde8e3"/><text x="460" y="111">6</text><circle cx="80" cy="235" r="11" fill="#fde8e3"/><text x="80" y="240">1</text><circle cx="220" cy="235" r="11" fill="#fde8e3"/><text x="220" y="240">3</text><circle cx="340" cy="235" r="11" fill="#fde8e3"/><text x="340" y="240">5</text><circle cx="480" cy="235" r="11" fill="#fde8e3"/><text x="480" y="240">7</text></g>
</g></svg>
```

**Counting.** Let $P(n)$ be the number of numbers printed. Then $P(0) = 0$ and $P(n) = 2P(n-1) + 1$, which gives $P(n) = 2^n - 1$: 7 for $n = 3$, 1023 for $n = 10$. The same method counts calls. For the naive Fibonacci function, the number of calls $C(n)$ satisfies $C(n) = C(n-1) + C(n-2) + 1$ with $C(0) = C(1) = 1$, whose solution is $C(n) = 2F(n+1) - 1$:

```c
#include <stdio.h>

int calls = 0;

int fib(int n) {
    calls++;
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}

int main(void) {
    int r = fib(5);
    printf("fib(5) = %d after %d calls\n", r, calls);
    return 0;
}
```

Output: `fib(5) = 5 after 15 calls`, and indeed $2F(6) - 1 = 2 \times 8 - 1 = 15$. The calls grow like $1.618^n$, which is why [dynamic programming](/lessons/greedy-divide-dp) stores answers instead of recomputing them.

### Worked example: recursion with an output parameter

A GATE-style function returns one value and passes another back through a pointer:

```c
#include <stdio.h>

int g(int x, int *py) {
    if (x <= 1) {
        *py = 1;
        return 1;
    }
    int t;
    int r = g(x - 1, &t);
    *py = r;
    return r + t;
}

int main(void) {
    int y;
    int v = g(5, &y);
    printf("%d %d\n", v, y);
    return 0;
}
```

Trace from the bottom up, writing (return value, value stored through the pointer) for each `x`:

| x | r (from g(x−1)) | t (stored by g(x−1)) | stores | returns |
|---|---|---|---|---|
| 1 | | | 1 | 1 |
| 2 | 1 | 1 | 1 | 2 |
| 3 | 2 | 1 | 2 | 3 |
| 4 | 3 | 2 | 3 | 5 |
| 5 | 5 | 3 | 5 | 8 |

So it prints **`8 5`**: the function computes consecutive Fibonacci numbers in a single chain of calls, linear rather than exponential. Bottom-up tables like this are the fastest safe way to trace such code.

### Worked example: mixed recursion

```c
#include <stdio.h>

int f(int n) {
    if (n <= 0) return 1;
    if (n % 2 == 0) return f(n / 2) + n;
    return f(n - 1) * 2;
}

int main(void) {
    printf("%d\n", f(7));
    return 0;
}
```

Unwind: $f(7) = 2f(6)$, $f(6) = f(3) + 6$, $f(3) = 2f(2)$, $f(2) = f(1) + 2$, $f(1) = 2f(0) = 2$. Back up: $f(2) = 4$, $f(3) = 8$, $f(6) = 14$, $f(7) = $ **28**, which is what it prints.

**Tail recursion**: when the recursive call is the very last thing a function does (nothing waits on its result), a compiler can reuse the frame and turn the recursion into a loop. `fact` above is *not* tail recursive (the multiplication waits); a version with an accumulator, `fact(n, acc)` returning `fact(n - 1, n * acc)`, is.

## Shortcuts and traps

- **`static` locals** are initialised once and remember their value across calls, including recursive ones: every frame shares the one copy.
- **`*p++` moves the pointer; `++*p` and `(*p)++` change the value.**
- **`sizeof` an array** gives the whole array only where the array is declared; as a parameter it is a pointer.
- **`sizeof` of a string literal array counts the `'\0'`**; `strlen` doesn't.
- **Print before the recursive call** gives the order going down (pre-order); **print after** gives the reverse order coming back (post-order); between two calls gives in-order.
- **Count with a recurrence**, not by drawing a huge tree: $T(n) = 2T(n-1) + 1 \Rightarrow 2^n - 1$.
- **Value-result order** can change the answer when the same variable is passed twice.
- **Short-circuit**: in `a || b`, `b` is evaluated only when `a` is false; in `a && b`, only when `a` is true.

## Test yourself

<details><summary>1. A function h has a static int s starting at 0; h(0) returns s, otherwise it adds n to s and returns h(n minus 1). What do two consecutive calls h(3) return?</summary>

The first call adds $3 + 2 + 1$ and returns **6**. The static `s` keeps its value, so the second call adds 6 more and returns **12**. (Compiled and run: `6 12`.)
</details>

<details><summary>2. How many numbers does p(5) print, for the function p in this lesson, and what is the middle one?</summary>

$2^5 - 1 = $ **31** numbers. The middle (16th) is printed by the root between its two subtrees, so it is **5**.
</details>

<details><summary>3. With int x = 5, int *p = &x and int **q = &p, what is x after **q = 10?</summary>

`*q` is `p`, and `**q` is `*p`, which is `x`. So **x = 10**.
</details>

<details><summary>4. A procedure swap(x, y) sets t = x, x = y, y = t. It is called as swap(i, a[i]) with i = 1, a[1] = 3, a[3] = 7. What happens under call by reference and under call by name?</summary>

**By reference:** `x` is `i`, `y` is `a[1]` (fixed at the call). Then $t = 1$, $i = 3$, $a[1] = 1$. Result: $i = 3$, $a[1] = 1$, $a[3] = 7$: a correct swap.

**By name:** every use re-evaluates the expression. $t = i = 1$; $i = a[i] = a[1] = 3$; then `a[i] = t` uses the *new* $i$, so $a[3] = 1$. Result: $i = 3$, $a[1] = 3$, $a[3] = 1$: the swap fails.
</details>

<details><summary>5. How many calls does the naive fib make for fib(10)?</summary>

$2F(11) - 1 = 2 \times 89 - 1 = $ **177**.
</details>

<details><summary>6. In int m[3][4] with m stored at address 2000 and 4-byte ints, what is the address of m[2][1]?</summary>

$2000 + (2 \times 4 + 1) \times 4 = 2000 + 36 = $ **2036**.
</details>
