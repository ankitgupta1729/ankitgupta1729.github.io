---
slug: arrays-stacks-queues-lists
title: Arrays, stacks, queues and linked lists
subject: Programming and data structures
unit: Programming and data structures
exams: gate, tifr, iiith
level: Beginner to exam level
summary: The four basic ways of keeping a collection, what each operation costs, and the standard exam calculations: array address formulas, infix to postfix with a stack, circular queues, stack permutations, queues from stacks, and pointer manipulation in linked lists.
refs:
  - MIT OpenCourseWare 6.006: Introduction to Algorithms | https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/
  - NPTEL: Programming, Data Structures and Algorithms (IIT Madras) | https://nptel.ac.in/courses/106106127
  - Wikipedia: Stack (abstract data type) | https://en.wikipedia.org/wiki/Stack_(abstract_data_type)
  - Wikipedia: Circular buffer | https://en.wikipedia.org/wiki/Circular_buffer
  - Wikipedia: Shunting yard algorithm | https://en.wikipedia.org/wiki/Shunting_yard_algorithm
---

## Plates, queues and a treasure hunt

Three everyday pictures carry this whole lesson.

- A **stack of plates** in a canteen: you put clean plates on top and take from the top. The last plate in is the first out (**LIFO**).
- A **queue** at a ticket counter: people join at the back and are served from the front. First in, first out (**FIFO**).
- A **treasure hunt**: each clue tells you where the next clue is hidden. You can't jump to clue 7; you must follow 1, 2, 3 and on. Adding a new clue in the middle is easy, though: change one note to point to it, and have it point onward. That is a **linked list**.

And behind all three sits the **array**: a row of numbered boxes, where you can open box 7 directly. The skill exams test is knowing what each structure makes cheap and what it makes expensive, and doing the small calculations that follow.

| Operation | Array | Singly linked list | Doubly linked list |
|---|---|---|---|
| read the $i$-th element | $O(1)$ | $O(i)$ | $O(i)$ |
| insert or delete at the front | $O(n)$ (shift everything) | $O(1)$ | $O(1)$ |
| insert or delete after a node you hold | $O(n)$ | $O(1)$ | $O(1)$ |
| delete a node you hold (not its predecessor) | $O(n)$ | $O(n)$ (must find the predecessor) | $O(1)$ |
| insert at the end | $O(1)$ amortised (dynamic array) | $O(1)$ with a tail pointer, else $O(n)$ | $O(1)$ with a tail pointer |
| search an unsorted collection | $O(n)$ | $O(n)$ | $O(n)$ |
| binary search if sorted | $O(\log n)$ | not possible in $O(\log n)$ | not possible |

## Arrays and address arithmetic

An array is stored in one contiguous block, so the address of any element is a formula. For a one-dimensional array `A[lb..ub]` of elements of size $w$ bytes starting at address $B$:

$$\text{addr}(A[i]) = B + (i - lb) \cdot w.$$

A two-dimensional array must be flattened into a line. **Row-major** order (C, C++, Python's NumPy by default) stores row 0, then row 1; **column-major** order (Fortran, MATLAB) stores column 0, then column 1.

```figure The same 3 by 4 array laid out two ways. The small number in each cell is its position in memory. In row-major order, moving right is one step; in column-major order, moving down is one step.
<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two 3 by 4 grids numbered in row-major and column-major memory order">
<rect width="560" height="220" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<text x="140" y="28" font-weight="bold">row-major</text><text x="420" y="28" font-weight="bold">column-major</text>
<g fill="#fff" stroke="#2a3bd1" stroke-width="1.5">
<rect x="40" y="45" width="50" height="40"/><rect x="90" y="45" width="50" height="40"/><rect x="140" y="45" width="50" height="40"/><rect x="190" y="45" width="50" height="40"/>
<rect x="40" y="85" width="50" height="40"/><rect x="90" y="85" width="50" height="40"/><rect x="140" y="85" width="50" height="40"/><rect x="190" y="85" width="50" height="40"/>
<rect x="40" y="125" width="50" height="40"/><rect x="90" y="125" width="50" height="40"/><rect x="140" y="125" width="50" height="40"/><rect x="190" y="125" width="50" height="40"/>
<rect x="320" y="45" width="50" height="40"/><rect x="370" y="45" width="50" height="40"/><rect x="420" y="45" width="50" height="40"/><rect x="470" y="45" width="50" height="40"/>
<rect x="320" y="85" width="50" height="40"/><rect x="370" y="85" width="50" height="40"/><rect x="420" y="85" width="50" height="40"/><rect x="470" y="85" width="50" height="40"/>
<rect x="320" y="125" width="50" height="40"/><rect x="370" y="125" width="50" height="40"/><rect x="420" y="125" width="50" height="40"/><rect x="470" y="125" width="50" height="40"/></g>
<g font-weight="bold"><text x="65" y="70">0</text><text x="115" y="70">1</text><text x="165" y="70">2</text><text x="215" y="70">3</text><text x="65" y="110">4</text><text x="115" y="110">5</text><text x="165" y="110" fill="#e8553a">6</text><text x="215" y="110">7</text><text x="65" y="150">8</text><text x="115" y="150">9</text><text x="165" y="150">10</text><text x="215" y="150">11</text>
<text x="345" y="70">0</text><text x="395" y="70">3</text><text x="445" y="70">6</text><text x="495" y="70">9</text><text x="345" y="110">1</text><text x="395" y="110">4</text><text x="445" y="110" fill="#e8553a">7</text><text x="495" y="110">10</text><text x="345" y="150">2</text><text x="395" y="150">5</text><text x="445" y="150">8</text><text x="495" y="150">11</text></g>
<text x="140" y="190" fill="#e8553a">A[1][2] at position 1 × 4 + 2 = 6</text><text x="420" y="190" fill="#e8553a">A[1][2] at position 2 × 3 + 1 = 7</text>
</g></svg>
```

For `A[l1..u1][l2..u2]` with $R = u1 - l1 + 1$ rows and $C = u2 - l2 + 1$ columns:

$$\text{row-major: } B + \big((i - l1) \cdot C + (j - l2)\big) \cdot w, \qquad \text{column-major: } B + \big((j - l2) \cdot R + (i - l1)\big) \cdot w.$$

### Worked example 1: non-zero lower bounds

`A[-5..5][2..10]` holds 4-byte integers from address 1000. Find the address of `A[2][6]`.

- Rows: $5 - (-5) + 1 = 11$. Columns: $10 - 2 + 1 = 9$.
- Row-major: $1000 + \big((2 + 5) \times 9 + (6 - 2)\big) \times 4 = 1000 + 67 \times 4 = $ **1268**.
- Column-major: $1000 + \big((6 - 2) \times 11 + (2 + 5)\big) \times 4 = 1000 + 51 \times 4 = $ **1204**.

**Triangular matrices.** A lower-triangular $n \times n$ matrix (zeros above the diagonal) needs only $n(n+1)/2$ cells. Stored row by row with 1-based indices, rows $1$ to $i - 1$ hold $1 + 2 + \dots + (i-1) = i(i-1)/2$ elements, so element $(i, j)$ with $j \le i$ is number $i(i-1)/2 + j$. For $(40, 15)$ that is $780 + 15 = 795$, the 795th element.

**Dynamic arrays.** Python lists and C++ vectors grow by doubling their capacity when full. A single append can cost $O(n)$ (copy everything), but over $n$ appends the copies total $1 + 2 + 4 + \dots < 2n$, so the **amortised** cost per append is $O(1)$.

## Stacks

A stack supports `push(x)`, `pop()` and `top()` (peek), all $O(1)$. In an array, keep an index `top` of the last element: push is `A[++top] = x`, pop is `A[top--]`. **Overflow** is pushing onto a full array; **underflow** is popping an empty stack.

Where stacks appear: function calls (the call stack in [C programming and recursion](/lessons/c-programming-and-recursion)), undo, checking brackets, depth-first search ([graph traversals](/lessons/graph-traversals)), and expression handling.

### Balanced brackets

Scan left to right. Push every opening bracket. On a closing bracket, the stack must be non-empty and its top must be the matching opener; pop it. At the end the stack must be empty. `{[()()]}` passes; `([)]` fails at `)` because the top is `[`.

### Infix to postfix

Humans write **infix** (`a + b`); a stack machine wants **postfix** (`a b +`), which needs no brackets and no precedence rules. The conversion (Dijkstra's **shunting-yard** algorithm) uses a stack of operators:

1. An operand goes straight to the output.
2. `(` is pushed.
3. `)` pops operators to the output until the matching `(`, which is discarded.
4. An operator $o$ first pops every operator on the stack with **higher** precedence, or **equal** precedence if $o$ is left-associative, then is pushed. (Stop at a `(`.)
5. At the end, pop everything.

Precedence: `^` (highest, **right**-associative), then `*` `/`, then `+` `-` (left-associative).

### Worked example 2: a full conversion

Convert `a + b * ( c - d ) / e ^ f ^ g`.

| Read | Action | Stack (bottom → top) | Output so far |
|---|---|---|---|
| a | output | | a |
| + | push | + | a |
| b | output | + | a b |
| * | higher than +: push | + * | a b |
| ( | push | + * ( | a b |
| c, -, d | c out, push -, d out | + * ( - | a b c d |
| ) | pop to ( | + * | a b c d - |
| / | pops * (equal, left-assoc), push / | + / | a b c d - * |
| e | output | + / | a b c d - * e |
| ^ | higher than /: push | + / ^ | a b c d - * e |
| f | output | + / ^ | … e f |
| ^ | equal but right-assoc: push | + / ^ ^ | … e f |
| g | output | + / ^ ^ | … e f g |
| end | pop all | | **a b c d - * e f g ^ ^ / +** |

The stack held at most **4** symbols (`+ / ^ ^`), a number questions sometimes ask for. Note the two cases that trip people: at `/` the `*` is popped (same level, left to right), but at the second `^` nothing is popped ($e^{f^g}$ groups from the right).

**Evaluating postfix** is the mirror image: push operands; an operator pops two values, applies itself (second-popped *op* first-popped), and pushes the result. For `5 3 2 * + 9 3 / -`: push 5, 3, 2; `*` gives 6; `+` gives 11; push 9, 3; `/` gives 3; `-` gives $11 - 3 = $ **8**.

### Stack permutations

Push $1, 2, \dots, n$ in that order, popping whenever you like. Which output orders are possible? With $n = 3$, five of the six orders work; **3 1 2** is impossible: to output 3 first you must push 1, 2, 3 and pop 3, and then 2 is on top of 1, so 1 cannot come next.

The rule: an order is impossible exactly when it contains a pattern "$c$ then $a$ then $b$" with $a < b < c$ (3-1-2 pattern). The number of possible orders is the **Catalan number** $C_n = \frac{1}{n+1}\binom{2n}{n}$: 5, 14, 42 for $n = 3, 4, 5$. (These counts were checked by brute force over all permutations.)

## Queues

A queue supports `enqueue(x)` at the rear and `dequeue()` at the front, both $O(1)$ if done right. A plain array fails: after many dequeues the used part creeps right and runs off the end while the front is empty. The fix is a **circular queue**: indices wrap round with `% N`.

```c
#include <stdio.h>

#define N 8
int q[N], front = 0, rear = 0;      /* rear: where the next item goes */

int enqueue(int x) {
    if ((rear + 1) % N == front) return 0;   /* full: one slot kept empty */
    q[rear] = x;
    rear = (rear + 1) % N;
    return 1;
}

int dequeue(int *x) {
    if (front == rear) return 0;             /* empty */
    *x = q[front];
    front = (front + 1) % N;
    return 1;
}

int main(void) {
    int x, ok = 0;
    for (int i = 1; i <= 6; i++) enqueue(i * 10);
    for (int i = 0; i < 4; i++) dequeue(&x);
    for (int i = 7; i <= 12; i++) ok += enqueue(i * 10);
    printf("accepted %d, front %d, rear %d, size %d\n",
           ok, front, rear, (rear - front + N) % N);
    return 0;
}
```

Output: `accepted 5, front 4, rear 3, size 7`. Why one slot is wasted: with `front == rear` meaning "empty", a completely full array would also have `front == rear`. Keeping one slot empty makes "full" distinguishable, so an array of $N$ holds at most $N - 1$ items. (The alternative is to keep a separate count.)

```figure The circular queue after the program runs. Items 50 to 110 sit in slots 4, 5, 6, 7, 0, 1, 2; slot 3 is the one kept empty, so the queue is full and the enqueue of 120 was refused.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Eight slots in a ring, seven filled with 50 to 110, slot 3 empty, with front at 4 and rear at 3">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle" transform="translate(0,12)">
<circle cx="160" cy="45" r="24" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="160" y="50" font-weight="bold">90</text><text x="160" y="12" fill="#64748b">0</text>
<circle cx="220" cy="70" r="24" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="220" y="75" font-weight="bold">100</text><text x="247" y="48" fill="#64748b">1</text>
<circle cx="245" cy="130" r="24" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="245" y="135" font-weight="bold">110</text><text x="283" y="135" fill="#64748b">2</text>
<circle cx="220" cy="190" r="24" fill="#e2e8f0" stroke="#e8553a" stroke-width="2.5"/><text x="247" y="222" fill="#64748b">3</text>
<circle cx="160" cy="215" r="24" fill="#fff" stroke="#15803d" stroke-width="2.5"/><text x="160" y="220" font-weight="bold">50</text><text x="160" y="258" fill="#64748b">4</text>
<circle cx="100" cy="190" r="24" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="100" y="195" font-weight="bold">60</text><text x="73" y="222" fill="#64748b">5</text>
<circle cx="75" cy="130" r="24" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="75" y="135" font-weight="bold">70</text><text x="37" y="135" fill="#64748b">6</text>
<circle cx="100" cy="70" r="24" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="100" y="75" font-weight="bold">80</text><text x="73" y="48" fill="#64748b">7</text>
<g text-anchor="start"><text x="330" y="60" fill="#15803d" font-weight="bold">front = 4 (next to leave: 50)</text><text x="330" y="88" fill="#e8553a" font-weight="bold">rear = 3 (next free slot)</text><text x="330" y="126">size = (3 − 4 + 8) mod 8 = 7</text><text x="330" y="154">full, because (3 + 1) mod 8 = 4 = front</text><text x="330" y="182" fill="#64748b">items leave in the order</text><text x="330" y="202" fill="#64748b">50 60 70 80 90 100 110</text></g>
</g></svg>
```

Variants:

- A **deque** (double-ended queue) allows insertion and deletion at both ends.
- An input-restricted deque allows insertion at one end only; an output-restricted deque, deletion at one end only.
- A **priority queue** always removes the smallest (or largest) key; it is built with a heap, covered in [trees, BSTs and heaps](/lessons/trees-bst-heaps).

### Worked example 3: a queue from two stacks

Keep an **in** stack and an **out** stack. Enqueue pushes onto *in*. Dequeue pops from *out*; if *out* is empty, first pop everything from *in* and push it onto *out*, which reverses the order so the oldest item is on top.

A single dequeue can cost $O(n)$, but each item is pushed onto *in* once, moved to *out* once (one pop, one push) and popped from *out* once: **4 stack operations per item** over its whole life. So $n$ enqueues and $n$ dequeues in any order cost at most $4n$ stack operations, $O(1)$ amortised each. (A stack can also be built from two queues, but one of push or pop then costs $O(n)$ every time.)

## Linked lists

Each node holds a value and a pointer to the next node; the list is reached through a **head** pointer, and the last node points to `NULL`. A **doubly linked** list adds a pointer to the previous node; a **circular** list makes the last node point back to the first.

The core skill is pointer surgery in the right order. Reversing a list in place needs three pointers:

```c
#include <stdio.h>
#include <stdlib.h>

struct node { int val; struct node *next; };

struct node *push_front(struct node *head, int v) {
    struct node *n = malloc(sizeof *n);
    n->val = v;
    n->next = head;
    return n;
}

struct node *reverse(struct node *head) {
    struct node *prev = NULL, *cur = head;
    while (cur != NULL) {
        struct node *next = cur->next;  /* remember the rest of the list */
        cur->next = prev;               /* turn this arrow round */
        prev = cur;                     /* step both pointers forward */
        cur = next;
    }
    return prev;                        /* the old tail is the new head */
}

struct node *middle(struct node *head) {
    struct node *slow = head, *fast = head;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;              /* one step */
        fast = fast->next->next;        /* two steps */
    }
    return slow;
}

void print(struct node *h) {
    for (; h != NULL; h = h->next) printf("%d ", h->val);
    printf("\n");
}

int main(void) {
    struct node *head = NULL;
    for (int v = 5; v >= 1; v--) head = push_front(head, v);
    print(head);
    printf("middle %d\n", middle(head)->val);
    head = reverse(head);
    print(head);
    return 0;
}
```

Output: `1 2 3 4 5`, then `middle 3`, then `5 4 3 2 1`.

```figure Reversing a list, in the middle of the loop. Nodes 1 and 2 already point backwards. In this step, next saves the way to 4, the arrow from 3 is turned to point at 2, and then prev and cur both move one node right.
<svg viewBox="0 0 560 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five list nodes with the first two reversed and pointers prev, cur and next marked">
<rect width="560" height="200" fill="#f7f8fe"/>
<defs><marker id="lr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#1b2160"/></marker><marker id="lc" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#e8553a"/></marker></defs>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<g fill="#fff" stroke="#2a3bd1" stroke-width="2"><rect x="40" y="90" width="60" height="36"/><rect x="140" y="90" width="60" height="36"/><rect x="240" y="90" width="60" height="36" fill="#fde8e3"/><rect x="340" y="90" width="60" height="36"/><rect x="440" y="90" width="60" height="36"/></g>
<g font-weight="bold"><text x="70" y="113">1</text><text x="170" y="113">2</text><text x="270" y="113">3</text><text x="370" y="113">4</text><text x="470" y="113">5</text></g>
<g stroke="#1b2160" stroke-width="2" fill="none"><path d="M140,108 L104,108" marker-end="url(#lr)"/><path d="M400,108 L436,108" marker-end="url(#lr)"/><path d="M500,108 L530,108"/></g>
<text x="545" y="113">∅</text><text x="20" y="113">∅</text><path d="M40,108 L30,108" stroke="#1b2160" stroke-width="2"/>
<path d="M300,100 C320,60 330,60 340,95" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4" fill="none" marker-end="url(#lr)"/>
<text x="320" y="55" fill="#64748b">old arrow</text>
<path d="M240,108 L204,108" stroke="#e8553a" stroke-width="2.5" fill="none" marker-end="url(#lc)"/>
<text x="222" y="146" fill="#e8553a">turned</text>
<g font-weight="bold"><text x="170" y="175" fill="#7c3aed">prev</text><text x="270" y="175" fill="#e8553a">cur</text><text x="370" y="175" fill="#15803d">next</text></g>
<g stroke-width="2" fill="none"><path d="M170,160 L170,130" stroke="#7c3aed"/><path d="M270,160 L270,130" stroke="#e8553a"/><path d="M370,160 L370,130" stroke="#15803d"/></g>
<text x="280" y="28">reversed part: 2 → 1 → ∅      rest still to do: 4 → 5 → ∅</text>
</g></svg>
```

The **slow and fast pointers** in `middle` are Floyd's trick: when the fast one reaches the end, the slow one is halfway. The same pair finds a **cycle**: if the list loops, the fast pointer eventually laps the slow one and they meet; if not, the fast one reaches `NULL`. Both use $O(1)$ extra space.

### Worked example 4: tracing pointer code

```c
#include <stdio.h>
#include <stdlib.h>

struct node { int val; struct node *next; };

struct node *mystery(struct node *h) {
    if (h == NULL || h->next == NULL) return h;
    struct node *p = h, *q = NULL;
    while (p->next != NULL) {
        q = p;
        p = p->next;
    }
    q->next = NULL;
    p->next = h;
    return p;
}

int main(void) {
    struct node *h = NULL;
    for (int v = 5; v >= 1; v--) {
        struct node *n = malloc(sizeof *n);
        n->val = v; n->next = h; h = n;
    }
    h = mystery(mystery(h));
    for (struct node *t = h; t != NULL; t = t->next) printf("%d ", t->val);
    printf("\n");
    return 0;
}
```

The loop walks `p` to the last node with `q` one behind. Then `q` becomes the new tail and the old last node is linked in front. So `mystery` **moves the last node to the front**: `1 2 3 4 5` becomes `5 1 2 3 4`, and applied twice, **`4 5 1 2 3`**, which is what the program prints. Each call walks the whole list, so it costs $O(n)$; with a doubly linked circular list it would be $O(1)$.

## Shortcuts and traps

- **Address questions**: always subtract the lower bound first, and check row-major against column-major.
- **Infix to postfix**: equal precedence pops for left-associative operators but not for `^`. Unary minus and other special cases are rarely asked; if they are, the question will define the precedence.
- **Postfix evaluation**: the first value popped is the **right** operand. `8 2 -` is $8 - 2$, not $2 - 8$.
- **Circular queue**: size $= (\text{rear} - \text{front} + N) \bmod N$, capacity $N - 1$ with the "one empty slot" convention. Check which convention the question uses for `rear` (next free slot, or last item).
- **Stack permutations**: look for the 3-1-2 pattern; the count is Catalan.
- **Deleting a node in a singly linked list** needs its predecessor. (Given only a pointer to a non-last node, you can copy the next node's value into it and delete the next node instead.)
- **Pointer order matters**: save `cur->next` *before* overwriting it.

## Test yourself

<details><summary>1. Push 1, 2, 3, 4 in order with pops allowed at any time. Which of 3 2 1 4, 4 1 2 3, 2 4 3 1 and 3 1 4 2 can be produced?</summary>

**3 2 1 4** and **2 4 3 1** can. 4 1 2 3 cannot (after popping 4, the stack holds 3 on top of 2 on top of 1, so 1 can't come next); 3 1 4 2 cannot (3 is popped while 2 sits above 1). Both contain a 3-1-2 pattern.
</details>

<details><summary>2. Convert a * ( b + c ) - d / e to postfix.</summary>

**a b c + * d e / -**. At `-`, the `*` on the stack has higher precedence and is popped; `/` is pushed over `-` and popped at the end.
</details>

<details><summary>3. Evaluate the postfix expression 4 2 3 ^ * 5 - (with ^ meaning power).</summary>

$2^3 = 8$, then $4 \times 8 = 32$, then $32 - 5 = $ **27**.
</details>

<details><summary>4. A circular queue in an array of 10 has front = 7 and rear = 2, with rear the next free slot. How many items does it hold, and how many more can it take?</summary>

Size $= (2 - 7 + 10) \bmod 10 = $ **5**. Capacity is 9, so it can take **4** more.
</details>

<details><summary>5. A queue is built from two stacks as in this lesson. Starting empty, we enqueue 1 to 4, dequeue once, enqueue 5, and dequeue three times. How many push and pop operations happen in total?</summary>

Enqueue 1 to 4: 4 pushes. First dequeue: move 4 items (4 pops, 4 pushes), then 1 pop: 9. Enqueue 5: 1 push. Three dequeues pop 2, 3, 4 from *out*: 3 pops. Total $4 + 9 + 1 + 3 = $ **17**. (Item 5 is still in the *in* stack.)
</details>

<details><summary>6. An int array A[1..100][1..50] is stored column-major from address 0 with 2-byte ints. What is the address of A[10][20]?</summary>

$\big((20 - 1) \times 100 + (10 - 1)\big) \times 2 = (1900 + 9) \times 2 = $ **3818**.
</details>

<details><summary>7. Why does a singly linked list need O(n) time to delete its last node even with a tail pointer?</summary>

Deleting the tail means making the **second-to-last** node the new tail, and a singly linked list has no backward pointer, so it must walk from the head to find it. A doubly linked list does it in $O(1)$.
</details>
