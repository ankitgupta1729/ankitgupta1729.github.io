---
slug: trees-bst-heaps
title: Trees, binary search trees, AVL trees and heaps
subject: Programming and data structures
unit: Programming and data structures
exams: gate, tifr, iiith
level: Beginner to exam level
summary: Walk a binary tree in every standard order, rebuild one from two traversals, insert into and delete from a binary search tree, keep it balanced with AVL rotations, and build and use a binary heap, including why build-heap takes only linear time.
refs:
  - MIT OpenCourseWare 6.006: Introduction to Algorithms | https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/
  - NPTEL: Programming, Data Structures and Algorithms (IIT Madras) | https://nptel.ac.in/courses/106106127
  - Wikipedia: AVL tree | https://en.wikipedia.org/wiki/AVL_tree
  - Wikipedia: Binary heap | https://en.wikipedia.org/wiki/Binary_heap
  - Wikipedia: Tree traversal | https://en.wikipedia.org/wiki/Tree_traversal
---

## A tree read out over the phone

A friend has drawn a binary tree with eight nodes labelled A to H and wants you to draw the same tree. They can't send a picture, only two lists of letters:

- visiting each node **before** its subtrees (preorder): `A B D G C E H F`
- visiting each node **between** its left and right subtrees (inorder): `D G B A H E C F`

Is that enough? It is. The first letter of the preorder list must be the root, so the root is A. Now find A in the inorder list: everything before it (`D G B`) is in A's left subtree, everything after it (`H E C F`) in the right. That tells you the left subtree has 3 nodes, so in the preorder list the 3 letters after A (`B D G`) are the left subtree and the last 4 (`C E H F`) the right. You now have two smaller copies of the same puzzle, and you repeat until each piece is a single letter.

```figure The tree from the two lists. The root A (gold) splits the inorder list into a left part (blue) and a right part (coral); the sizes of those parts then split the preorder list the same way.
<svg viewBox="0 0 560 295" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Binary tree with root A rebuilt from its preorder and inorder sequences, left subtree in blue, right subtree in coral">
<rect width="560" height="295" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<line x1="34.0" y1="144.0" x2="74.0" y2="196.0" stroke="#64748b" stroke-width="2"/>
<line x1="114.0" y1="92.0" x2="34.0" y2="144.0" stroke="#64748b" stroke-width="2"/>
<line x1="154.0" y1="40.0" x2="114.0" y2="92.0" stroke="#64748b" stroke-width="2"/>
<line x1="234.0" y1="144.0" x2="194.0" y2="196.0" stroke="#64748b" stroke-width="2"/>
<line x1="274.0" y1="92.0" x2="234.0" y2="144.0" stroke="#64748b" stroke-width="2"/>
<line x1="274.0" y1="92.0" x2="314.0" y2="144.0" stroke="#64748b" stroke-width="2"/>
<line x1="154.0" y1="40.0" x2="274.0" y2="92.0" stroke="#64748b" stroke-width="2"/>
<circle cx="34" cy="144" r="16" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="34" y="149" font-size="14" font-weight="bold">D</text>
<circle cx="74" cy="196" r="16" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="74" y="201" font-size="14" font-weight="bold">G</text>
<circle cx="114" cy="92" r="16" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="114" y="97" font-size="14" font-weight="bold">B</text>
<circle cx="154" cy="40" r="16" fill="#fdf3dc" stroke="#b7791f" stroke-width="2"/><text x="154" y="45" font-size="14" font-weight="bold">A</text>
<circle cx="194" cy="196" r="16" fill="#fde8e3" stroke="#e8553a" stroke-width="2"/><text x="194" y="201" font-size="14" font-weight="bold">H</text>
<circle cx="234" cy="144" r="16" fill="#fde8e3" stroke="#e8553a" stroke-width="2"/><text x="234" y="149" font-size="14" font-weight="bold">E</text>
<circle cx="274" cy="92" r="16" fill="#fde8e3" stroke="#e8553a" stroke-width="2"/><text x="274" y="97" font-size="14" font-weight="bold">C</text>
<circle cx="314" cy="144" r="16" fill="#fde8e3" stroke="#e8553a" stroke-width="2"/><text x="314" y="149" font-size="14" font-weight="bold">F</text>
<text x="350" y="35" text-anchor="start" font-weight="bold">preorder</text>
<rect x="350" y="42" width="24" height="26" fill="#fdf3dc" stroke="#b7791f" stroke-width="1.5"/>
<text x="362" y="60" font-weight="bold">A</text>
<rect x="376" y="42" width="24" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="388" y="60" font-weight="bold">B</text>
<rect x="402" y="42" width="24" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="414" y="60" font-weight="bold">D</text>
<rect x="428" y="42" width="24" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="440" y="60" font-weight="bold">G</text>
<rect x="454" y="42" width="24" height="26" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="466" y="60" font-weight="bold">C</text>
<rect x="480" y="42" width="24" height="26" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="492" y="60" font-weight="bold">E</text>
<rect x="506" y="42" width="24" height="26" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="518" y="60" font-weight="bold">H</text>
<rect x="532" y="42" width="24" height="26" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="544" y="60" font-weight="bold">F</text>
<text x="350" y="115" text-anchor="start" font-weight="bold">inorder</text>
<rect x="350" y="122" width="24" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="362" y="140" font-weight="bold">D</text>
<rect x="376" y="122" width="24" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="388" y="140" font-weight="bold">G</text>
<rect x="402" y="122" width="24" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="414" y="140" font-weight="bold">B</text>
<rect x="428" y="122" width="24" height="26" fill="#fdf3dc" stroke="#b7791f" stroke-width="1.5"/>
<text x="440" y="140" font-weight="bold">A</text>
<rect x="454" y="122" width="24" height="26" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="466" y="140" font-weight="bold">H</text>
<rect x="480" y="122" width="24" height="26" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="492" y="140" font-weight="bold">E</text>
<rect x="506" y="122" width="24" height="26" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="518" y="140" font-weight="bold">C</text>
<rect x="532" y="122" width="24" height="26" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="544" y="140" font-weight="bold">F</text>
<text x="350" y="88" text-anchor="start" fill="#b7791f">first letter is the root</text>
<text x="350" y="168" text-anchor="start" fill="#2a3bd1">left of A: 3 nodes</text>
<text x="350" y="186" text-anchor="start" fill="#e8553a">right of A: 4 nodes</text>
<text x="350" y="222" text-anchor="start">so preorder splits as</text>
<text x="350" y="242" text-anchor="start" font-weight="bold">A | B D G | C E H F</text>
<text x="350" y="268" text-anchor="start" fill="#64748b">then repeat on each side</text>
</g></svg>
```

This lesson is about trees like that one, and about two ways of keeping data in them so that operations become fast: the **binary search tree**, where the order of keys guides every search, and the **binary heap**, where only the largest (or smallest) key needs to be quick to reach. Trees as abstract graphs (any acyclic connected graph, spanning trees, counting labelled trees) are in [graph theory](/lessons/graph-theory); here a tree is a data structure with a root and pointers to children.

## Binary trees: words and counting facts

A **binary tree** is either empty or a root node with a left subtree and a right subtree, each itself a binary tree. "Left" and "right" matter: a root with only a left child and a root with only a right child are different trees.

- The **depth** of a node is the number of edges from the root to it. The **height** of the tree is the largest depth, so a single node has height 0. (Some books count levels from 1 and give a single node height 1. Read the question's definition every time; this lesson uses edges.)
- A **leaf** has no children. An **internal** node has at least one.
- **Full** (or proper, or strictly binary): every node has 0 or 2 children.
- **Perfect**: full, with all leaves at the same depth.
- **Complete**: every level is full except possibly the last, which is filled from the left. Heaps are complete trees.

The facts that exams use again and again, each with its one-line reason:

| Fact | Why |
|---|---|
| A binary tree of height $h$ has at most $2^{h+1} - 1$ nodes | level $d$ holds at most $2^d$ nodes; add them up |
| A binary tree with $n$ nodes has height at least $\lfloor \log_2 n \rfloor$ | invert the line above |
| $n_0 = n_2 + 1$ (leaves = nodes with two children, plus one) | count edges two ways: $n - 1 = n_1 + 2n_2$ and $n = n_0 + n_1 + n_2$ |
| $n$ nodes have $n + 1$ null child pointers | $2n$ pointers in all, $n - 1$ of them are edges |
| A full $k$-ary tree with $i$ internal nodes has $(k-1)i + 1$ leaves | each internal node adds $k$ children, total nodes $ki + 1$ |
| A complete binary tree with $n$ nodes has height $\lfloor \log_2 n \rfloor$ and $\lceil n/2 \rceil$ leaves | the last level starts at node number $2^h$ |
| Number of binary tree shapes with $n$ nodes: the Catalan number $C_n$ | root splits the rest into $i$ and $n - 1 - i$ nodes |

$C_n = \frac{1}{n+1}\binom{2n}{n}$ gives 1, 2, 5, 14, 42 for $n = 1$ to 5. The derivation and other things Catalan numbers count are in [counting and recurrences](/lessons/counting-and-recurrences). With labels, multiply by $n!$.

## The four traversals

A traversal visits every node once. The three depth-first orders differ only in *when* the root is visited:

- **Preorder**: root, left subtree, right subtree.
- **Inorder**: left subtree, root, right subtree.
- **Postorder**: left subtree, right subtree, root.

The fourth, **level order**, visits depth 0, then depth 1, and so on, left to right within a level. It uses a **queue** (from [arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)); the other three use recursion, which is a stack in disguise. Each takes $O(n)$ time. Recursive traversals use $O(h)$ stack space, so $O(n)$ for a tree that has degenerated into a chain.

For the tree in the figure: postorder is `G D B H E F C A` and level order happens to be `A B C D E F G H`. This C program rebuilds the tree from the two lists and prints both:

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct node { char key; struct node *left, *right; };

/* pre[0..n-1] and in[0..n-1] describe the same tree */
struct node *build(const char *pre, const char *in, int n) {
    if (n == 0) return NULL;
    struct node *t = malloc(sizeof *t);
    t->key = pre[0];
    int i = strchr(in, pre[0]) - in;        /* root's place in inorder */
    t->left  = build(pre + 1,     in,         i);          /* i nodes on the left */
    t->right = build(pre + 1 + i, in + i + 1, n - 1 - i);  /* the rest on the right */
    return t;
}

void post(struct node *t) {
    if (!t) return;
    post(t->left); post(t->right); putchar(t->key);
}

void level(struct node *t) {
    struct node *q[64]; int head = 0, tail = 0;
    q[tail++] = t;
    while (head < tail) {
        struct node *x = q[head++];
        putchar(x->key);
        if (x->left)  q[tail++] = x->left;
        if (x->right) q[tail++] = x->right;
    }
}

int main(void) {
    struct node *t = build("ABDGCEHF", "DGBAHECF", 8);
    printf("postorder: "); post(t);  printf("\n");
    printf("level:     "); level(t); printf("\n");
    return 0;
}
```

Output: `postorder: GDBHEFCA` and `level:     ABCDEFGH`. (Keys must be distinct for the search in the inorder list to be meaningful.)

**Expression trees.** Put operators at internal nodes and operands at leaves. Preorder then gives prefix (Polish) notation, postorder gives postfix, and inorder gives infix without the brackets, which is why inorder alone can be ambiguous: `a - b - c` could be the tree for $(a-b)-c$ or $a-(b-c)$.

### Which pairs of traversals fix the tree?

- **Inorder with any one of preorder, postorder or level order**: unique. The other list names the root; inorder splits left from right.
- **Preorder with postorder**: not unique in general. Preorder `A B` and postorder `B A` fit both "B is A's left child" and "B is A's right child". The pair is unique only when the tree is **full**, because then every internal node has both children and there is nothing to choose. In general, each node with exactly one child doubles the number of trees that fit.
- **One traversal alone**: $C_n$ shapes fit any given preorder (the labels are fixed, the shape is free).

## Binary search trees

A **binary search tree** (BST) is a binary tree whose keys obey one rule at every node:

> Everything in the left subtree is smaller than the node; everything in the right subtree is larger.

Two consequences carry the whole topic. First, **inorder traversal of a BST lists the keys in sorted order**. Second, a search can throw away a whole subtree at every step, so it costs $O(h)$ where $h$ is the height.

- **Search** for $k$: compare with the root, go left if smaller, right if larger, stop on equality or at a null pointer.
- **Insert** $k$: search for it; where the search falls off the tree, hang the new leaf.
- **Minimum and maximum**: follow left (right) pointers to the end.
- **Successor** of a node: if it has a right subtree, the minimum of that subtree; otherwise, the nearest ancestor whose left subtree contains the node.
- **Delete** a node, in three cases: a **leaf** is simply removed; a node with **one child** is replaced by that child; a node with **two children** takes the key of its inorder successor (or predecessor; the question will say which), and that successor, which has no left child, is then deleted from the right subtree by one of the first two cases.

```c
#include <stdio.h>
#include <stdlib.h>

struct node { int key; struct node *left, *right; };

struct node *insert(struct node *t, int k) {
    if (t == NULL) {
        t = malloc(sizeof *t);
        t->key = k; t->left = t->right = NULL;
    } else if (k < t->key) t->left = insert(t->left, k);
    else                   t->right = insert(t->right, k);
    return t;
}

struct node *delete(struct node *t, int k) {
    if (t == NULL) return NULL;
    if (k < t->key)      t->left  = delete(t->left, k);
    else if (k > t->key) t->right = delete(t->right, k);
    else if (t->left == NULL)  { struct node *r = t->right; free(t); return r; }
    else if (t->right == NULL) { struct node *l = t->left;  free(t); return l; }
    else {                                   /* two children */
        struct node *s = t->right;
        while (s->left) s = s->left;         /* inorder successor */
        t->key = s->key;                     /* copy it up ... */
        t->right = delete(t->right, s->key); /* ... and delete it below */
    }
    return t;
}

void pre(struct node *t) { if (t) { printf("%d ", t->key); pre(t->left); pre(t->right); } }
void in(struct node *t)  { if (t) { in(t->left); printf("%d ", t->key); in(t->right); } }

int main(void) {
    int keys[] = {50, 30, 70, 20, 40, 60, 80, 35, 45, 65};
    struct node *t = NULL;
    for (int i = 0; i < 10; i++) t = insert(t, keys[i]);
    printf("inorder:  "); in(t);  printf("\n");
    t = delete(t, 30);
    t = delete(t, 70);
    printf("preorder: "); pre(t); printf("\n");
    return 0;
}
```

Output: `inorder:  20 30 35 40 45 50 60 65 70 80` and `preorder: 50 35 20 40 45 80 60 65`.

### Worked example 1: two deletions

Insert 50, 30, 70, 20, 40, 60, 80, 35, 45, 65 into an empty BST, then delete 30 and then 70, using the successor.

1. The tree: 50 at the root; 30 (children 20 and 40) on the left; 70 (children 60 and 80) on the right; 35 and 45 under 40; 65 as the right child of 60.
2. Delete 30: two children. Its successor is the leftmost node of its right subtree: from 40 go left to **35**. Copy 35 into 30's place and delete the old 35, a leaf. The left subtree is now 35 with children 20 and 40, and 40 keeps only 45.
3. Delete 70: two children. Its right subtree is just 80, which has no left child, so the successor is **80**. Copy 80 up and delete the old 80, a leaf. The right subtree is now 80 with only a left child 60 (which still holds 65).
4. Preorder: **50 35 20 40 45 80 60 65**, as the program prints. With the predecessor rule instead, 30 would be replaced by 20 and 70 by 65.

### How tall does a BST get?

Insert keys in sorted order and every new key becomes a right child: the tree is a chain of height $n - 1$, and every operation is $O(n)$. Insert them in random order and the expected height is $O(\log n)$ (the average depth of a node is about $2 \ln n \approx 1.39 \log_2 n$). Exams like to ask how many insertion orders give a particular shape. For keys 1 to 7, the perfectly balanced tree (root 4, then 2 and 6, then 1, 3, 5, 7) arises from exactly **80** of the $7! = 5040$ orders: 4 must come first, then the three left keys and three right keys can interleave in $\binom{6}{3} = 20$ ways, and each side has 2 valid orders (its root first), giving $20 \times 2 \times 2 = 80$. A brute-force run over all 5040 orders confirms 80.

### Worked example 2: from preorder of a BST to postorder

The preorder of a BST is 40, 25, 12, 18, 33, 29, 55, 47, 61. Find its postorder.

1. A BST's inorder is just the sorted keys, so we have both lists and can rebuild as in the opening puzzle. A faster way: the root is 40; the keys smaller than 40 (25, 12, 18, 33, 29) form the left subtree in the same preorder, the larger ones (55, 47, 61) the right.
2. Left part: root 25; smaller keys 12, 18 (root 12 with right child 18); larger keys 33, 29 (root 33 with left child 29).
3. Right part: root 55 with children 47 and 61.
4. Postorder (left, right, root at every level): **18 12 29 33 25 47 61 55 40**.

## AVL trees: staying balanced with rotations

An **AVL tree** (Adelson-Velsky and Landis, 1962) is a BST in which, at every node, the heights of the two subtrees differ by at most 1. The **balance factor** is height(left) $-$ height(right), and it must be $-1$, $0$ or $+1$ everywhere (an empty subtree has height $-1$).

### Why the height stays logarithmic

Let $N(h)$ be the fewest nodes an AVL tree of height $h$ can have. The sparsest such tree has a root, one subtree of height $h - 1$ and the other of height $h - 2$, each as sparse as possible:

$$N(h) = N(h-1) + N(h-2) + 1, \qquad N(0) = 1,\ N(1) = 2.$$

This gives 1, 2, 4, 7, 12, 20, 33, 54, 88. Adding 1 to each term gives 2, 3, 5, 8, 13, …, the Fibonacci numbers, so $N(h) = F_{h+3} - 1$, and since Fibonacci numbers grow like $\varphi^h$ with $\varphi \approx 1.618$, the height of an AVL tree with $n$ nodes is below about $1.44 \log_2(n+2)$. Search, insert and delete are all $O(\log n)$.

```python
N = [1, 2]
for h in range(2, 9):
    N.append(N[-1] + N[-2] + 1)
print(N)                       # [1, 2, 4, 7, 12, 20, 33, 54, 88]

def max_height(n):             # tallest AVL tree with n nodes
    h = 0
    while N[h + 1] <= n:
        h += 1
    return h

print(max_height(15), max_height(20), max_height(53))   # 4 5 6
```

So an AVL tree with 15 nodes can be as tall as 4 (a 12-node tree of height 4 exists, but a height-5 tree needs 20), and the shortest any 15-node binary tree can be is $\lfloor \log_2 15 \rfloor = 3$.

### Rotations

After an ordinary BST insertion, walk back up towards the root. The first node whose balance factor has become $\pm 2$ is fixed by a rotation, named by the path from that node towards the new key:

| Case | New key went into | Fix |
|---|---|---|
| LL | left child's left subtree | one right rotation at the unbalanced node |
| RR | right child's right subtree | one left rotation |
| LR | left child's right subtree | left rotation at the child, then right rotation at the node |
| RL | right child's left subtree | right rotation at the child, then left rotation at the node |

A rotation changes three pointers and keeps the inorder order of keys, so the tree remains a BST. After an insertion, **one** single or double rotation always restores the balance of the whole tree, because the rotated subtree gets back the height it had before the insertion. Deletion is different: the rotated subtree can end up one shorter, and the imbalance can move up, so a deletion may need a rotation at every level, $O(\log n)$ of them.

```figure Inserting 25 unbalances node 20 by the right-left path (right to 40, then left to 30). One rotation is not enough: first rotate right at 40 to line up 20, 30 and 40, then rotate left at 20.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AVL right-left double rotation after inserting 25: first a right rotation at 40, then a left rotation at 20 makes 30 the root">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1b2160"/></marker></defs>
<line x1="43.0" y1="70.0" x2="18.0" y2="116.0" stroke="#64748b" stroke-width="2"/>
<line x1="93.0" y1="162.0" x2="68.0" y2="208.0" stroke="#64748b" stroke-width="2"/>
<line x1="118.0" y1="116.0" x2="93.0" y2="162.0" stroke="#64748b" stroke-width="2"/>
<line x1="118.0" y1="116.0" x2="143.0" y2="162.0" stroke="#64748b" stroke-width="2"/>
<line x1="43.0" y1="70.0" x2="118.0" y2="116.0" stroke="#64748b" stroke-width="2"/>
<circle cx="18" cy="116" r="14" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="18" y="121" font-weight="bold">10</text>
<circle cx="43" cy="70" r="14" fill="#fde8e3" stroke="#e8553a" stroke-width="2"/><text x="43" y="75" font-weight="bold">20</text>
<circle cx="68" cy="208" r="14" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><text x="68" y="213" font-weight="bold">25</text>
<circle cx="93" cy="162" r="14" fill="#fde8e3" stroke="#e8553a" stroke-width="2"/><text x="93" y="167" font-weight="bold">30</text>
<circle cx="118" cy="116" r="14" fill="#fde8e3" stroke="#e8553a" stroke-width="2"/><text x="118" y="121" font-weight="bold">40</text>
<circle cx="143" cy="162" r="14" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="143" y="167" font-weight="bold">50</text>
<text x="80" y="28" font-weight="bold">after inserting 25</text>
<text x="80" y="272" fill="#64748b">20 has balance −2</text>
<line x1="239.0" y1="70.0" x2="214.0" y2="116.0" stroke="#64748b" stroke-width="2"/>
<line x1="289.0" y1="116.0" x2="264.0" y2="162.0" stroke="#64748b" stroke-width="2"/>
<line x1="314.0" y1="162.0" x2="339.0" y2="208.0" stroke="#64748b" stroke-width="2"/>
<line x1="289.0" y1="116.0" x2="314.0" y2="162.0" stroke="#64748b" stroke-width="2"/>
<line x1="239.0" y1="70.0" x2="289.0" y2="116.0" stroke="#64748b" stroke-width="2"/>
<circle cx="214" cy="116" r="14" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="214" y="121" font-weight="bold">10</text>
<circle cx="239" cy="70" r="14" fill="#fde8e3" stroke="#e8553a" stroke-width="2"/><text x="239" y="75" font-weight="bold">20</text>
<circle cx="264" cy="162" r="14" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><text x="264" y="167" font-weight="bold">25</text>
<circle cx="289" cy="116" r="14" fill="#fde8e3" stroke="#e8553a" stroke-width="2"/><text x="289" y="121" font-weight="bold">30</text>
<circle cx="314" cy="162" r="14" fill="#fde8e3" stroke="#e8553a" stroke-width="2"/><text x="314" y="167" font-weight="bold">40</text>
<circle cx="339" cy="208" r="14" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="339" y="213" font-weight="bold">50</text>
<text x="276" y="28" font-weight="bold">rotate right at 40</text>
<text x="276" y="272" fill="#64748b">20, 30, 40 now in a line</text>
<line x1="433.0" y1="116.0" x2="408.0" y2="162.0" stroke="#64748b" stroke-width="2"/>
<line x1="433.0" y1="116.0" x2="458.0" y2="162.0" stroke="#64748b" stroke-width="2"/>
<line x1="483.0" y1="70.0" x2="433.0" y2="116.0" stroke="#64748b" stroke-width="2"/>
<line x1="508.0" y1="116.0" x2="533.0" y2="162.0" stroke="#64748b" stroke-width="2"/>
<line x1="483.0" y1="70.0" x2="508.0" y2="116.0" stroke="#64748b" stroke-width="2"/>
<circle cx="408" cy="162" r="14" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="408" y="167" font-weight="bold">10</text>
<circle cx="433" cy="116" r="14" fill="#fde8e3" stroke="#e8553a" stroke-width="2"/><text x="433" y="121" font-weight="bold">20</text>
<circle cx="458" cy="162" r="14" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><text x="458" y="167" font-weight="bold">25</text>
<circle cx="483" cy="70" r="14" fill="#fde8e3" stroke="#e8553a" stroke-width="2"/><text x="483" y="75" font-weight="bold">30</text>
<circle cx="508" cy="116" r="14" fill="#fde8e3" stroke="#e8553a" stroke-width="2"/><text x="508" y="121" font-weight="bold">40</text>
<circle cx="533" cy="162" r="14" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="533" y="167" font-weight="bold">50</text>
<text x="470" y="28" font-weight="bold">rotate left at 20</text>
<text x="470" y="272" fill="#64748b">balanced again</text>
<text x="67" y="60" fill="#e8553a" font-weight="bold">−2</text>
<line x1="152.0" y1="120.0" x2="194.0" y2="120.0" stroke="#1b2160" stroke-width="2" marker-end="url(#ar)"/>
<line x1="360.0" y1="120.0" x2="396.0" y2="120.0" stroke="#1b2160" stroke-width="2" marker-end="url(#ar)"/>
</g></svg>
```

### Worked example 3: a run of insertions

Insert 50, 20, 60, 10, 8, 15, 32, 46, 11, 48 into an empty AVL tree.

1. 50, 20, 60, 10: no imbalance. 50 has children 20 and 60; 10 is under 20.
2. **8**: goes left of 10. Node 20 now has a left subtree of height 1 and an empty right subtree: balance $+2$. The path is left, left: **LL**. Rotate right at 20: 10 rises with children 8 and 20.
3. **15**: goes 50 → 10 → 20 → left of 20. Now 50 has left height 2, right height 0: balance $+2$. The path from 50 is left (to 10) then right (to 20): **LR**. Rotate left at 10 (20 rises over 10, and 15 moves across to become 10's right child), then right at 50. The new root is **20**, with 10 (children 8, 15) on the left and 50 (right child 60) on the right.
4. 32, 46, 11: 32 becomes 50's left child, 46 the right child of 32, 11 the left child of 15. Every balance factor is still within $\pm 1$.
5. **48**: goes 20 → 50 → 32 → 46 → right of 46. Node 32 has an empty left subtree and a right subtree of height 1: balance $-2$. Path right, right: **RR**. Rotate left at 32: 46 rises with children 32 and 48.
6. Final tree, in preorder: **20 10 8 15 11 50 46 32 48 60**, height 3, after three rotations (one of them double).

## Binary heaps

A **max-heap** is a complete binary tree in which every node is at least as large as its children. So the maximum sits at the root, but there is no left-right order: a heap is far weaker than a BST, and that weakness is exactly what makes it cheap to maintain. It is the standard way to build a **priority queue**.

Because the tree is complete, it needs no pointers at all: store it level by level in an array. With **1-based** indices, node $i$ has parent $\lfloor i/2 \rfloor$ and children $2i$ and $2i + 1$; the leaves are positions $\lfloor n/2 \rfloor + 1$ to $n$. With **0-based** indices (as in C), the parent is $\lfloor (i-1)/2 \rfloor$ and the children are $2i + 1$ and $2i + 2$.

```figure A max-heap is a complete tree, so it fits in an array with no gaps and no pointers. Every parent is at least as large as its children, but siblings are in no particular order.
<svg viewBox="0 0 560 355" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Max-heap of ten keys drawn as a tree and stored in an array, with arrows from index 2 to its children at indices 4 and 5">
<rect width="560" height="355" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<defs><marker id="ag" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#15803d"/></marker></defs>
<line x1="280.0" y1="30.0" x2="150.0" y2="80.0" stroke="#64748b" stroke-width="2"/>
<line x1="280.0" y1="30.0" x2="410.0" y2="80.0" stroke="#64748b" stroke-width="2"/>
<line x1="150.0" y1="80.0" x2="85.0" y2="130.0" stroke="#64748b" stroke-width="2"/>
<line x1="150.0" y1="80.0" x2="215.0" y2="130.0" stroke="#64748b" stroke-width="2"/>
<line x1="410.0" y1="80.0" x2="345.0" y2="130.0" stroke="#64748b" stroke-width="2"/>
<line x1="410.0" y1="80.0" x2="475.0" y2="130.0" stroke="#64748b" stroke-width="2"/>
<line x1="85.0" y1="130.0" x2="52.5" y2="180.0" stroke="#64748b" stroke-width="2"/>
<line x1="85.0" y1="130.0" x2="117.5" y2="180.0" stroke="#64748b" stroke-width="2"/>
<line x1="215.0" y1="130.0" x2="182.5" y2="180.0" stroke="#64748b" stroke-width="2"/>
<circle cx="280" cy="30" r="16" fill="#fdf3dc" stroke="#b7791f" stroke-width="2"/><text x="280" y="35" font-size="14" font-weight="bold">20</text>
<text x="280" y="62" fill="#64748b">1</text>
<circle cx="150" cy="80" r="16" fill="#fde8e3" stroke="#e8553a" stroke-width="2"/><text x="150" y="85" font-size="14" font-weight="bold">18</text>
<text x="150" y="112" fill="#64748b">2</text>
<circle cx="410" cy="80" r="16" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="410" y="85" font-size="14" font-weight="bold">15</text>
<text x="410" y="112" fill="#64748b">3</text>
<circle cx="85" cy="130" r="16" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><text x="85" y="135" font-size="14" font-weight="bold">9</text>
<text x="85" y="162" fill="#64748b">4</text>
<circle cx="215" cy="130" r="16" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><text x="215" y="135" font-size="14" font-weight="bold">12</text>
<text x="215" y="162" fill="#64748b">5</text>
<circle cx="345" cy="130" r="16" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="345" y="135" font-size="14" font-weight="bold">7</text>
<text x="345" y="162" fill="#64748b">6</text>
<circle cx="475" cy="130" r="16" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="475" y="135" font-size="14" font-weight="bold">3</text>
<text x="475" y="162" fill="#64748b">7</text>
<circle cx="52.5" cy="180" r="16" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="52.5" y="185" font-size="14" font-weight="bold">1</text>
<text x="52.5" y="212" fill="#64748b">8</text>
<circle cx="117.5" cy="180" r="16" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="117.5" y="185" font-size="14" font-weight="bold">5</text>
<text x="117.5" y="212" fill="#64748b">9</text>
<circle cx="182.5" cy="180" r="16" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="182.5" y="185" font-size="14" font-weight="bold">10</text>
<text x="182.5" y="212" fill="#64748b">10</text>
<rect x="60" y="252" width="44" height="32" fill="#fdf3dc" stroke="#b7791f" stroke-width="1.5"/>
<text x="82" y="273" font-weight="bold">20</text>
<text x="82" y="302" fill="#64748b">1</text>
<rect x="104" y="252" width="44" height="32" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="126" y="273" font-weight="bold">18</text>
<text x="126" y="302" fill="#64748b">2</text>
<rect x="148" y="252" width="44" height="32" fill="#fff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="170" y="273" font-weight="bold">15</text>
<text x="170" y="302" fill="#64748b">3</text>
<rect x="192" y="252" width="44" height="32" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="214" y="273" font-weight="bold">9</text>
<text x="214" y="302" fill="#64748b">4</text>
<rect x="236" y="252" width="44" height="32" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="258" y="273" font-weight="bold">12</text>
<text x="258" y="302" fill="#64748b">5</text>
<rect x="280" y="252" width="44" height="32" fill="#fff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="302" y="273" font-weight="bold">7</text>
<text x="302" y="302" fill="#64748b">6</text>
<rect x="324" y="252" width="44" height="32" fill="#fff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="346" y="273" font-weight="bold">3</text>
<text x="346" y="302" fill="#64748b">7</text>
<rect x="368" y="252" width="44" height="32" fill="#fff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="390" y="273" font-weight="bold">1</text>
<text x="390" y="302" fill="#64748b">8</text>
<rect x="412" y="252" width="44" height="32" fill="#fff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="434" y="273" font-weight="bold">5</text>
<text x="434" y="302" fill="#64748b">9</text>
<rect x="456" y="252" width="44" height="32" fill="#fff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="478" y="273" font-weight="bold">10</text>
<text x="478" y="302" fill="#64748b">10</text>
<path d="M126,252 C126,234 214,234 214,249" fill="none" stroke="#15803d" stroke-width="2" marker-end="url(#ag)"/>
<path d="M134,252 C126,218 258,218 258,249" fill="none" stroke="#15803d" stroke-width="2" marker-end="url(#ag)"/>
<text x="54" y="302" text-anchor="end" fill="#64748b">index</text>
<text x="280" y="340">node at index 2: parent at 2 ÷ 2 = 1, children at 2 × 2 = 4 and 2 × 2 + 1 = 5</text>
</g></svg>
```

### The two repair moves

- **Sift up** (after inserting at the end): while the new key is larger than its parent, swap them. At most $h = \lfloor \log_2 n \rfloor$ swaps.
- **Sift down** (after the root is replaced): while the node is smaller than its larger child, swap with that child. At most $h$ swaps, each needing 2 comparisons.

So **insert** is $O(\log n)$, **find-max** is $O(1)$, and **extract-max** (move the last leaf to the root, shrink, sift down) is $O(\log n)$. Searching for an arbitrary key, or finding the **minimum** of a max-heap, is $O(n)$: the minimum is somewhere among the $\lceil n/2 \rceil$ leaves and the heap gives no hint which.

### Build-heap in O(n)

Given an unsorted array, the obvious approach inserts the keys one by one: $O(n \log n)$ in the worst case. The better way (due to Floyd) treats the array as a complete tree already and **sifts down every internal node, from the last one back to the root**. Leaves are already one-node heaps, so the work starts at position $\lfloor n/2 \rfloor$.

Why this is linear: a node at height $h$ (distance above the leaves) can sift down at most $h$ levels, and a heap has at most $\lceil n / 2^{h+1} \rceil$ nodes of height $h$. Most nodes are near the bottom and move very little. The total work is at most

$$\sum_{h=0}^{\lfloor \log_2 n \rfloor} \left\lceil \frac{n}{2^{h+1}} \right\rceil h = O\!\left(n \sum_{h \ge 0} \frac{h}{2^{h}}\right) = O(2n) = O(n),$$

using $\sum_{h \ge 0} h/2^h = 2$. For a perfect heap with $n = 2^{k+1} - 1$ nodes the exact worst case is $n - (k + 1)$ swaps: 11 swaps for 15 nodes (8 leaves move 0, 4 nodes move up to 1, 2 nodes up to 2, the root up to 3).

```c
#include <stdio.h>

int swaps = 0;

void sift_down(int a[], int n, int i) {      /* 0-based: children 2i+1, 2i+2 */
    for (;;) {
        int l = 2 * i + 1, r = l + 1, big = i;
        if (l < n && a[l] > a[big]) big = l;
        if (r < n && a[r] > a[big]) big = r;
        if (big == i) return;
        int tmp = a[i]; a[i] = a[big]; a[big] = tmp; swaps++;
        i = big;
    }
}

void build_heap(int a[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) sift_down(a, n, i);   /* last parent first */
}

int extract_max(int a[], int *n) {
    int top = a[0];
    a[0] = a[--*n];                 /* last leaf moves to the root */
    sift_down(a, *n, 0);
    return top;
}

void print(int a[], int n) { for (int i = 0; i < n; i++) printf("%d ", a[i]); printf("\n"); }

int main(void) {
    int a[] = {5, 12, 3, 9, 20, 7, 15, 1, 18, 10}, n = 10;
    build_heap(a, n);
    printf("heap:  "); print(a, n);
    printf("swaps: %d\n", swaps);
    printf("max:   %d\n", extract_max(a, &n));
    printf("after: "); print(a, n);
    return 0;
}
```

Output: `heap:  20 18 15 9 12 7 3 1 5 10`, then `swaps: 6`, `max:   20`, and `after: 18 12 15 9 10 7 3 1 5`.

### Worked example 4: build-heap by hand

Build a max-heap from 5, 12, 3, 9, 20, 7, 15, 1, 18, 10 (1-based positions 1 to 10).

1. Internal nodes are positions 5 down to 1.
2. Position 5 (key 20): its only child, 10, is smaller. No swap.
3. Position 4 (key 9): children 1 and 18. Swap with **18**.
4. Position 3 (key 3): children 7 and 15. Swap with **15**.
5. Position 2 (key 12): children 18 and 20. Swap with **20**; at position 5, 12 beats its child 10. Stop.
6. Position 1 (key 5): children 20 and 15. Swap with 20; at position 2, children 18 and 12, swap with 18; at position 4, children 1 and 9, swap with 9.
7. Result **20 18 15 9 12 7 3 1 5 10**, with **6 swaps**, exactly what the figure shows.

Inserting the same keys one at a time gives a different, equally valid heap: 20 18 15 12 10 3 7 1 5 9. Questions that ask for "the heap" always say which method.

### Heap sort, and other uses

**Heap sort** builds a max-heap ($O(n)$), then $n - 1$ times swaps the root with the last element of the heap and sifts down ($O(\log n)$ each): $O(n \log n)$ in every case, in place, but **not stable**. Sorting algorithms are compared in [searching and sorting](/lessons/searching-and-sorting). Heaps also power Dijkstra's and Prim's algorithms ([MST and shortest paths](/lessons/mst-and-shortest-paths)) and Huffman coding ([greedy, divide and conquer, DP](/lessons/greedy-divide-dp)).

A $d$-ary heap gives each node $d$ children (1-based: children of $i$ are $d(i-1)+2$ to $di+1$). It is shallower, height about $\log_d n$, so insertion is cheaper, but sift-down compares $d$ children at each level.

## Shortcuts and traps

- **Height conventions.** Edges or levels? A single node is height 0 in one book and 1 in another. Check before using $2^{h+1} - 1$.
- **Rebuilding from traversals**: inorder plus anything is unique; preorder plus postorder is unique only for full trees.
- **BST preorder to postorder**: no need to draw. Split the preorder at the first key larger than the root and recurse.
- **Valid search paths**: a sequence of keys examined while searching a BST must keep narrowing an interval. Searching for 60 along 90, 30, 80, 40, 70, 60 is fine (the interval goes $(-\infty, 90)$, $(30, 90)$, $(30, 80)$, $(40, 80)$, $(40, 70)$). Along 90, 30, 80, 25 it is impossible: after turning right at 30, nothing smaller than 30 can appear.
- **Deletion with two children**: successor or predecessor? Exams state it; the trees differ.
- **AVL**: an insertion needs at most one rotation (single or double); a deletion can need $O(\log n)$. Minimum nodes for height $h$: 1, 2, 4, 7, 12, 20, 33, 54.
- **AVL case names** come from the path from the *unbalanced node* down to the new key, not from the shape near the leaf.
- **Heap index formulas**: 1-based or 0-based? Mixing them is the commonest slip.
- **Where things sit in a max-heap of distinct keys**: the second largest is a child of the root; the third largest is at depth 1 or 2; the minimum is a leaf. The $k$-th largest is within depth $k - 1$.
- **Build-heap is $O(n)$**, not $O(n \log n)$; repeated insertion is $O(n \log n)$ in the worst case.
- **Number of max-heaps on $n$ distinct keys**: the largest is the root; choose which keys go to the left subtree (its size is fixed by completeness) and recurse. For $n = 1$ to 7: 1, 1, 2, 3, 8, 20, 80. For 7 keys, $\binom{6}{3} \times 2 \times 2 = 80$.
- **Costs to remember**: BST operations $O(h)$, which is $O(n)$ worst case and $O(\log n)$ if balanced; heap merge of two binary heaps $O(n)$ (rebuild).

## Test yourself

<details><summary>1. A binary tree has 20 leaves and 10 nodes with exactly one child. How many nodes does it have?</summary>

$n_2 = n_0 - 1 = 19$, so $n = 20 + 10 + 19 = $ **49**.
</details>

<details><summary>2. The postorder of a binary tree is D E B F C A and its inorder is D B E A F C. What is its preorder?</summary>

Postorder ends in the root: A. Inorder splits D B E | A | F C. Left part, postorder D E B: root B with children D and E. Right part, postorder F C: root C, and F comes before C in inorder, so F is C's left child. Preorder: **A B D E C F**.
</details>

<details><summary>3. Keys 1 to 100 are in a BST and we search for 55. Which of these sequences of examined keys is impossible: (a) 10, 75, 64, 43, 60, 57, 55, (b) 90, 12, 68, 34, 62, 45, 55, (c) 90, 12, 68, 34, 62, 70, 55?</summary>

Track the interval the key must lie in. (a): (10, ∞), (10, 75), (10, 64), (43, 64), (43, 60), (43, 57), and 55 is inside: possible. (b): (−∞, 90), (12, 90), (12, 68), (34, 68), (34, 62), (45, 62): possible. (c): after going left at 68 and at 62 the interval is (34, 62), and 70 lies outside it, so **(c) is impossible**.
</details>

<details><summary>4. What is the largest possible height of an AVL tree with 33 nodes, counting height in edges?</summary>

$N(6) = 33$, so a height-6 AVL tree with 33 nodes exists, and height 7 needs 54. Answer **6**.
</details>

<details><summary>5. Insert 3, 2, 1, 4, 5, 6, 7 into an empty AVL tree. What is the final preorder?</summary>

1 causes an LL rotation at 3 (2 becomes root). 5 causes RR at 3 (4 rises with 3 and 5). 6 causes RR at the root 2 (4 becomes root, 2 keeps 1 and 3). 7 causes RR at 5. The result is perfect: preorder **4 2 1 3 6 5 7**.
</details>

<details><summary>6. A max-heap is stored 1-based in the array 25, 14, 16, 13, 10, 8, 12. Insert 15, then delete the maximum. What is the array?</summary>

Insert 15 at position 8; its parent (position 4) holds 13, swap; now at position 4 its parent (position 2) holds 14, swap; parent of 2 is 25, stop: 25, 15, 16, 14, 10, 8, 12, 13. Delete max: move 13 to the root, giving 13, 15, 16, 14, 10, 8, 12; the larger child is 16, swap; at position 3, children 8 and 12 are smaller. Result **16, 15, 13, 14, 10, 8, 12**.
</details>

<details><summary>7. In a max-heap of 1023 distinct keys, how many positions could hold the smallest key, and what is the worst case number of swaps for build-heap?</summary>

The minimum must be a leaf: positions 512 to 1023, so **512** positions. The heap is perfect with $k = 9$ ($1023 = 2^{10} - 1$), so the worst case is $1023 - 10 = $ **1013** swaps.
</details>

<details><summary>8. Why can inorder traversal sort a BST in O(n) when comparison sorting needs order n log n comparisons?</summary>

The comparisons were already paid for while building the tree: $n$ insertions into a BST cost $\Omega(n \log n)$ comparisons in total, even in the best case. The traversal only reads out an order that the tree already stores.
</details>
