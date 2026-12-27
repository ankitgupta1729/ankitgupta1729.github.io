---
slug: searching-and-sorting
title: Searching and sorting: binary search, the standard sorts and the n log n barrier
subject: Algorithms
unit: Algorithms
exams: gate, tifr, iiith
level: Beginner to exam level
summary: Write a binary search that is correct on the edges, trace and count the comparisons of bubble, selection, insertion, merge, quick and heap sort, know which sorts are stable and in place, prove that comparison sorting needs order n log n comparisons, and beat that bound with counting, radix and bucket sort.
refs:
  - MIT OpenCourseWare 6.006: Introduction to Algorithms | https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/
  - NPTEL: Design and Analysis of Algorithms (IIT Madras) | https://nptel.ac.in/courses/106106131
  - Wikipedia: Sorting algorithm | https://en.wikipedia.org/wiki/Sorting_algorithm
  - Wikipedia: Comparison sort (lower bound) | https://en.wikipedia.org/wiki/Comparison_sort
  - Wikipedia: Radix sort | https://en.wikipedia.org/wiki/Radix_sort
---

## A number between 1 and 1000

Think of a whole number between 1 and 1000, and I'll guess it in at most 10 tries if you tell me "higher" or "lower" each time. I start at 500. Whatever you say, half the numbers are gone, and after 10 halvings $1000 / 2^{10} < 1$, so nothing can be left to hide in. That is **binary search**, and it only works because the numbers are in order.

So order is worth paying for, and **sorting** is the payment. This lesson does both: searching a sorted array in $O(\log n)$, then the standard ways of sorting, how many comparisons each makes, why no comparison sort can beat about $n \log_2 n$ comparisons, and how sorts that don't compare keys get round that.

## Searching

**Linear search** checks elements one by one: $n$ comparisons in the worst case, about $n/2$ on average for a key that is present, and it works on anything, sorted or not, array or linked list.

**Binary search** needs a sorted array with $O(1)$ access to any index. Compare $x$ with the middle element and keep the half that can still contain it. Each step halves the range, so the classic version (stop when equal) makes at most $\lfloor \log_2 n \rfloor + 1$ comparisons of $x$ with an element: 10 for $n = 1000$, 20 for a million.

Binary search is famous for edge-case bugs. The safest form keeps a **half-open range** $[lo, hi)$ and an invariant: everything left of $lo$ is $< x$, everything from $hi$ on is $\ge x$. Then it finds the **first index whose element is $\ge x$** (C++ calls this `lower_bound`), which answers "is $x$ present?", "where would $x$ be inserted?" and "how many elements are below $x$?" all at once.

```c
#include <stdio.h>

/* first index i with a[i] >= x, or n if there is none */
int lower_bound(const int a[], int n, int x) {
    int lo = 0, hi = n;                 /* answer lies in [lo, hi] */
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;   /* avoids overflow of lo + hi */
        if (a[mid] < x) lo = mid + 1;   /* answer is to the right of mid */
        else            hi = mid;       /* mid itself may be the answer */
    }
    return lo;
}

int main(void) {
    int a[] = {3, 8, 12, 17, 21, 26, 30, 34, 37, 41, 45, 52, 58, 63, 70, 77};
    int n = 16, q[] = {37, 38, 3, 2, 80};
    for (int i = 0; i < 5; i++) {
        int k = lower_bound(a, n, q[i]);
        printf("x = %2d: index %2d, %s\n", q[i], k,
               (k < n && a[k] == q[i]) ? "found" : "not present");
    }
    return 0;
}
```

Output:

```text
x = 37: index  8, found
x = 38: index  9, not present
x =  3: index  0, found
x =  2: index  0, not present
x = 80: index 16, not present
```

```figure The search for 37 in the program. Blue cells are the live range [lo, hi), gold is mid. Each comparison throws away at least half the range: 16 cells, then 8, 3, 1 and none.
<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five rows showing binary search for the first element at least 37 in a sorted array of 16, the live range shrinking from 16 cells to 8, 3, 1 and then the answer at index 8">
<rect width="560" height="260" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<text x="33" y="32" fill="#64748b">0</text>
<text x="59" y="32" fill="#64748b">1</text>
<text x="85" y="32" fill="#64748b">2</text>
<text x="111" y="32" fill="#64748b">3</text>
<text x="137" y="32" fill="#64748b">4</text>
<text x="163" y="32" fill="#64748b">5</text>
<text x="189" y="32" fill="#64748b">6</text>
<text x="215" y="32" fill="#64748b">7</text>
<text x="241" y="32" fill="#64748b">8</text>
<text x="267" y="32" fill="#64748b">9</text>
<text x="293" y="32" fill="#64748b">10</text>
<text x="319" y="32" fill="#64748b">11</text>
<text x="345" y="32" fill="#64748b">12</text>
<text x="371" y="32" fill="#64748b">13</text>
<text x="397" y="32" fill="#64748b">14</text>
<text x="423" y="32" fill="#64748b">15</text>
<rect x="20" y="40" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="33" y="58">3</text>
<rect x="46" y="40" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="59" y="58">8</text>
<rect x="72" y="40" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="85" y="58">12</text>
<rect x="98" y="40" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="111" y="58">17</text>
<rect x="124" y="40" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="137" y="58">21</text>
<rect x="150" y="40" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="163" y="58">26</text>
<rect x="176" y="40" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="189" y="58">30</text>
<rect x="202" y="40" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="215" y="58">34</text>
<rect x="228" y="40" width="26" height="26" fill="#fdf3dc" stroke="#b7791f" stroke-width="2"/>
<text x="241" y="58">37</text>
<rect x="254" y="40" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="267" y="58">41</text>
<rect x="280" y="40" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="293" y="58">45</text>
<rect x="306" y="40" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="319" y="58">52</text>
<rect x="332" y="40" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="345" y="58">58</text>
<rect x="358" y="40" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="371" y="58">63</text>
<rect x="384" y="40" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="397" y="58">70</text>
<rect x="410" y="40" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="423" y="58">77</text>
<text x="446" y="58" text-anchor="start">37 ≥ 37: hi = 8</text>
<rect x="20" y="84" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="33" y="102">3</text>
<rect x="46" y="84" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="59" y="102">8</text>
<rect x="72" y="84" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="85" y="102">12</text>
<rect x="98" y="84" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="111" y="102">17</text>
<rect x="124" y="84" width="26" height="26" fill="#fdf3dc" stroke="#b7791f" stroke-width="2"/>
<text x="137" y="102">21</text>
<rect x="150" y="84" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="163" y="102">26</text>
<rect x="176" y="84" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="189" y="102">30</text>
<rect x="202" y="84" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="215" y="102">34</text>
<rect x="228" y="84" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="241" y="102" fill="#9aa3c0">37</text>
<rect x="254" y="84" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="267" y="102" fill="#9aa3c0">41</text>
<rect x="280" y="84" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="293" y="102" fill="#9aa3c0">45</text>
<rect x="306" y="84" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="319" y="102" fill="#9aa3c0">52</text>
<rect x="332" y="84" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="345" y="102" fill="#9aa3c0">58</text>
<rect x="358" y="84" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="371" y="102" fill="#9aa3c0">63</text>
<rect x="384" y="84" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="397" y="102" fill="#9aa3c0">70</text>
<rect x="410" y="84" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="423" y="102" fill="#9aa3c0">77</text>
<text x="446" y="102" text-anchor="start">21 < 37: lo = 5</text>
<rect x="20" y="128" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="33" y="146" fill="#9aa3c0">3</text>
<rect x="46" y="128" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="59" y="146" fill="#9aa3c0">8</text>
<rect x="72" y="128" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="85" y="146" fill="#9aa3c0">12</text>
<rect x="98" y="128" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="111" y="146" fill="#9aa3c0">17</text>
<rect x="124" y="128" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="137" y="146" fill="#9aa3c0">21</text>
<rect x="150" y="128" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="163" y="146">26</text>
<rect x="176" y="128" width="26" height="26" fill="#fdf3dc" stroke="#b7791f" stroke-width="2"/>
<text x="189" y="146">30</text>
<rect x="202" y="128" width="26" height="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1"/>
<text x="215" y="146">34</text>
<rect x="228" y="128" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="241" y="146" fill="#9aa3c0">37</text>
<rect x="254" y="128" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="267" y="146" fill="#9aa3c0">41</text>
<rect x="280" y="128" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="293" y="146" fill="#9aa3c0">45</text>
<rect x="306" y="128" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="319" y="146" fill="#9aa3c0">52</text>
<rect x="332" y="128" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="345" y="146" fill="#9aa3c0">58</text>
<rect x="358" y="128" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="371" y="146" fill="#9aa3c0">63</text>
<rect x="384" y="128" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="397" y="146" fill="#9aa3c0">70</text>
<rect x="410" y="128" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="423" y="146" fill="#9aa3c0">77</text>
<text x="446" y="146" text-anchor="start">30 < 37: lo = 7</text>
<rect x="20" y="172" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="33" y="190" fill="#9aa3c0">3</text>
<rect x="46" y="172" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="59" y="190" fill="#9aa3c0">8</text>
<rect x="72" y="172" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="85" y="190" fill="#9aa3c0">12</text>
<rect x="98" y="172" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="111" y="190" fill="#9aa3c0">17</text>
<rect x="124" y="172" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="137" y="190" fill="#9aa3c0">21</text>
<rect x="150" y="172" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="163" y="190" fill="#9aa3c0">26</text>
<rect x="176" y="172" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="189" y="190" fill="#9aa3c0">30</text>
<rect x="202" y="172" width="26" height="26" fill="#fdf3dc" stroke="#b7791f" stroke-width="2"/>
<text x="215" y="190">34</text>
<rect x="228" y="172" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="241" y="190" fill="#9aa3c0">37</text>
<rect x="254" y="172" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="267" y="190" fill="#9aa3c0">41</text>
<rect x="280" y="172" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="293" y="190" fill="#9aa3c0">45</text>
<rect x="306" y="172" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="319" y="190" fill="#9aa3c0">52</text>
<rect x="332" y="172" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="345" y="190" fill="#9aa3c0">58</text>
<rect x="358" y="172" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="371" y="190" fill="#9aa3c0">63</text>
<rect x="384" y="172" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="397" y="190" fill="#9aa3c0">70</text>
<rect x="410" y="172" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="423" y="190" fill="#9aa3c0">77</text>
<text x="446" y="190" text-anchor="start">34 < 37: lo = 8</text>
<rect x="20" y="216" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="33" y="234" fill="#9aa3c0">3</text>
<rect x="46" y="216" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="59" y="234" fill="#9aa3c0">8</text>
<rect x="72" y="216" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="85" y="234" fill="#9aa3c0">12</text>
<rect x="98" y="216" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="111" y="234" fill="#9aa3c0">17</text>
<rect x="124" y="216" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="137" y="234" fill="#9aa3c0">21</text>
<rect x="150" y="216" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="163" y="234" fill="#9aa3c0">26</text>
<rect x="176" y="216" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="189" y="234" fill="#9aa3c0">30</text>
<rect x="202" y="216" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="215" y="234" fill="#9aa3c0">34</text>
<rect x="228" y="216" width="26" height="26" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="241" y="234">37</text>
<rect x="254" y="216" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="267" y="234" fill="#9aa3c0">41</text>
<rect x="280" y="216" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="293" y="234" fill="#9aa3c0">45</text>
<rect x="306" y="216" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="319" y="234" fill="#9aa3c0">52</text>
<rect x="332" y="216" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="345" y="234" fill="#9aa3c0">58</text>
<rect x="358" y="216" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="371" y="234" fill="#9aa3c0">63</text>
<rect x="384" y="216" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="397" y="234" fill="#9aa3c0">70</text>
<rect x="410" y="216" width="26" height="26" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="423" y="234" fill="#9aa3c0">77</text>
<text x="446" y="234" text-anchor="start">lo = hi = 8: stop</text>
</g></svg>
```

Two ideas carry most of the hard questions:

- **Count occurrences** of $x$ in a sorted array: `lower_bound(x + 1) - lower_bound(x)` (for integers), $O(\log n)$.
- **Binary search on the answer**: if a yes-or-no property is monotone ("can the job be done with capacity $c$?" is false, false, …, true, true), binary search for the first true, even when there is no array at all. Finding $\lfloor\sqrt{N}\rfloor$ with integer arithmetic is the simplest case.

**Interpolation search** guesses the position from the values (like opening a dictionary near the back for "W"): $O(\log \log n)$ on average for evenly spread keys, but $O(n)$ in the worst case.

## The simple sorts: bubble, selection and insertion

All three are $\Theta(n^2)$ in the worst case and sort in place. They differ in what they do well.

**Bubble sort** sweeps left to right, swapping adjacent elements that are out of order; after pass $k$ the $k$ largest elements are in their final places. With a flag that stops when a pass makes no swap, a sorted input takes one pass ($n - 1$ comparisons).

**Selection sort** finds the minimum of the unsorted part and swaps it to the front. It always makes exactly $n(n-1)/2$ comparisons, but **at most $n - 1$ swaps**, the fewest of any standard sort, which matters when writing is expensive. The usual array version is **not stable**: the swap can carry an element past an equal one (sorting 2a, 2b, 1 swaps 2a to the end, after 2b).

**Insertion sort** grows a sorted prefix: take the next element and shift larger elements right until its place appears, as people sort a hand of cards. It is stable, very fast on nearly sorted input, and the method of choice for small arrays inside faster sorts.

### Inversions: the number that counts the work

An **inversion** is a pair of positions $i < j$ with $a[i] > a[j]$. Swapping two adjacent out-of-order elements removes exactly one inversion, so:

- bubble sort makes exactly **as many swaps as there are inversions**;
- insertion sort makes exactly that many **shifts**, and between $I$ and $I + n - 1$ comparisons, where $I$ is the number of inversions;
- insertion sort runs in $\Theta(n + I)$: linear when $I = O(n)$.

A random permutation has $n(n-1)/4$ inversions on average, which is why the average case of both is still quadratic. The most possible is $n(n-1)/2$, for a reversed array.

### Worked example 1: counting inversions and comparisons

Sort 5, 2, 4, 6, 1, 3 by insertion sort.

1. Inversions: 5 is before 2, 4, 1, 3 (4 pairs); 2 before 1 (1); 4 before 1, 3 (2); 6 before 1, 3 (2). Total $I = $ **9**, so 9 shifts and 9 swaps for bubble sort.
2. Comparisons, step by step. Insert 2: compare with 5 (shift), reach the front: 1. Insert 4: 5 (shift), 2 (stop): 2. Insert 6: 5 (stop): 1. Insert 1: 6, 5, 4, 2, all shift: 4. Insert 3: 6, 5, 4 shift, 2 stops: 4.
3. Total **12** comparisons, between $I = 9$ and $I + n - 1 = 14$ as promised.

## Merge sort and quicksort

Both are divide and conquer ([greedy, divide and conquer, DP](/lessons/greedy-divide-dp) has the general method and the master theorem). They split the work in opposite places.

### Merge sort: easy split, careful join

Split the array in halves, sort each recursively, then **merge** the two sorted halves by repeatedly taking the smaller front element. Merging lists of lengths $p$ and $q$ takes at most $p + q - 1$ comparisons (and at least $\min(p, q)$). So

$$T(n) = 2T(n/2) + \Theta(n) = \Theta(n \log n)$$

in every case. The worst-case number of comparisons is exactly $n\lceil \log_2 n \rceil - 2^{\lceil \log_2 n \rceil} + 1$: 5 for $n = 4$, 17 for $n = 8$ (checked by trying all $8!$ inputs). Merge sort is **stable** (take from the left list on ties) but needs $\Theta(n)$ extra space for arrays. It is the natural sort for linked lists, where merging needs no extra space, and for data on disk.

### Quicksort: careful split, no join

Pick a **pivot**, **partition** the array so that smaller elements come before it and larger ones after, then sort the two sides recursively. Nothing remains to combine. The **Lomuto** partition (pivot = last element) keeps a boundary $i$: everything up to $i$ is $\le$ pivot. A scanning index $j$ moves right, and each element $\le$ pivot is swapped to just past the boundary. At the end the pivot is swapped into position $i + 1$.

```figure Lomuto partition of 7 2 9 4 1 8 3 6 around the pivot 6. Green cells are known to be at most 6, coral cells larger, white not yet looked at. Seven comparisons put 6 in its final place, index 4.
<svg viewBox="0 0 560 342" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lomuto partition of 7 2 9 4 1 8 3 6 around the last element 6, one row per step, with the small, large and unseen parts coloured">
<rect width="560" height="342" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<text x="37" y="32" fill="#64748b">0</text>
<text x="71" y="32" fill="#64748b">1</text>
<text x="105" y="32" fill="#64748b">2</text>
<text x="139" y="32" fill="#64748b">3</text>
<text x="173" y="32" fill="#64748b">4</text>
<text x="207" y="32" fill="#64748b">5</text>
<text x="241" y="32" fill="#64748b">6</text>
<text x="275" y="32" fill="#64748b">7</text>
<rect x="20" y="40" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="37" y="57" font-weight="bold">7</text>
<rect x="54" y="40" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="71" y="57" font-weight="bold">2</text>
<rect x="88" y="40" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="105" y="57" font-weight="bold">9</text>
<rect x="122" y="40" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="139" y="57" font-weight="bold">4</text>
<rect x="156" y="40" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="173" y="57" font-weight="bold">1</text>
<rect x="190" y="40" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="207" y="57" font-weight="bold">8</text>
<rect x="224" y="40" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="241" y="57" font-weight="bold">3</text>
<rect x="258" y="40" width="34" height="24" fill="#fdf3dc" stroke="#b7791f" stroke-width="1.5"/>
<text x="275" y="57" font-weight="bold">6</text>
<text x="302" y="57" text-anchor="start">start: pivot 6</text>
<rect x="20" y="70" width="34" height="24" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="37" y="87" font-weight="bold">7</text>
<rect x="54" y="70" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="71" y="87" font-weight="bold">2</text>
<rect x="88" y="70" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="105" y="87" font-weight="bold">9</text>
<rect x="122" y="70" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="139" y="87" font-weight="bold">4</text>
<rect x="156" y="70" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="173" y="87" font-weight="bold">1</text>
<rect x="190" y="70" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="207" y="87" font-weight="bold">8</text>
<rect x="224" y="70" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="241" y="87" font-weight="bold">3</text>
<rect x="258" y="70" width="34" height="24" fill="#fdf3dc" stroke="#b7791f" stroke-width="1.5"/>
<text x="275" y="87" font-weight="bold">6</text>
<text x="302" y="87" text-anchor="start">j = 0: 7 > 6: just move on</text>
<rect x="20" y="100" width="34" height="24" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="37" y="117" font-weight="bold">2</text>
<rect x="54" y="100" width="34" height="24" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="71" y="117" font-weight="bold">7</text>
<rect x="88" y="100" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="105" y="117" font-weight="bold">9</text>
<rect x="122" y="100" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="139" y="117" font-weight="bold">4</text>
<rect x="156" y="100" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="173" y="117" font-weight="bold">1</text>
<rect x="190" y="100" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="207" y="117" font-weight="bold">8</text>
<rect x="224" y="100" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="241" y="117" font-weight="bold">3</text>
<rect x="258" y="100" width="34" height="24" fill="#fdf3dc" stroke="#b7791f" stroke-width="1.5"/>
<text x="275" y="117" font-weight="bold">6</text>
<text x="302" y="117" text-anchor="start">j = 1: 2 ≤ 6: i = 0, swap a[0], a[1]</text>
<rect x="20" y="130" width="34" height="24" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="37" y="147" font-weight="bold">2</text>
<rect x="54" y="130" width="34" height="24" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="71" y="147" font-weight="bold">7</text>
<rect x="88" y="130" width="34" height="24" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="105" y="147" font-weight="bold">9</text>
<rect x="122" y="130" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="139" y="147" font-weight="bold">4</text>
<rect x="156" y="130" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="173" y="147" font-weight="bold">1</text>
<rect x="190" y="130" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="207" y="147" font-weight="bold">8</text>
<rect x="224" y="130" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="241" y="147" font-weight="bold">3</text>
<rect x="258" y="130" width="34" height="24" fill="#fdf3dc" stroke="#b7791f" stroke-width="1.5"/>
<text x="275" y="147" font-weight="bold">6</text>
<text x="302" y="147" text-anchor="start">j = 2: 9 > 6: just move on</text>
<rect x="20" y="160" width="34" height="24" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="37" y="177" font-weight="bold">2</text>
<rect x="54" y="160" width="34" height="24" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="71" y="177" font-weight="bold">4</text>
<rect x="88" y="160" width="34" height="24" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="105" y="177" font-weight="bold">9</text>
<rect x="122" y="160" width="34" height="24" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="139" y="177" font-weight="bold">7</text>
<rect x="156" y="160" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="173" y="177" font-weight="bold">1</text>
<rect x="190" y="160" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="207" y="177" font-weight="bold">8</text>
<rect x="224" y="160" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="241" y="177" font-weight="bold">3</text>
<rect x="258" y="160" width="34" height="24" fill="#fdf3dc" stroke="#b7791f" stroke-width="1.5"/>
<text x="275" y="177" font-weight="bold">6</text>
<text x="302" y="177" text-anchor="start">j = 3: 4 ≤ 6: i = 1, swap a[1], a[3]</text>
<rect x="20" y="190" width="34" height="24" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="37" y="207" font-weight="bold">2</text>
<rect x="54" y="190" width="34" height="24" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="71" y="207" font-weight="bold">4</text>
<rect x="88" y="190" width="34" height="24" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="105" y="207" font-weight="bold">1</text>
<rect x="122" y="190" width="34" height="24" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="139" y="207" font-weight="bold">7</text>
<rect x="156" y="190" width="34" height="24" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="173" y="207" font-weight="bold">9</text>
<rect x="190" y="190" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="207" y="207" font-weight="bold">8</text>
<rect x="224" y="190" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="241" y="207" font-weight="bold">3</text>
<rect x="258" y="190" width="34" height="24" fill="#fdf3dc" stroke="#b7791f" stroke-width="1.5"/>
<text x="275" y="207" font-weight="bold">6</text>
<text x="302" y="207" text-anchor="start">j = 4: 1 ≤ 6: i = 2, swap a[2], a[4]</text>
<rect x="20" y="220" width="34" height="24" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="37" y="237" font-weight="bold">2</text>
<rect x="54" y="220" width="34" height="24" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="71" y="237" font-weight="bold">4</text>
<rect x="88" y="220" width="34" height="24" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="105" y="237" font-weight="bold">1</text>
<rect x="122" y="220" width="34" height="24" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="139" y="237" font-weight="bold">7</text>
<rect x="156" y="220" width="34" height="24" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="173" y="237" font-weight="bold">9</text>
<rect x="190" y="220" width="34" height="24" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="207" y="237" font-weight="bold">8</text>
<rect x="224" y="220" width="34" height="24" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="241" y="237" font-weight="bold">3</text>
<rect x="258" y="220" width="34" height="24" fill="#fdf3dc" stroke="#b7791f" stroke-width="1.5"/>
<text x="275" y="237" font-weight="bold">6</text>
<text x="302" y="237" text-anchor="start">j = 5: 8 > 6: just move on</text>
<rect x="20" y="250" width="34" height="24" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="37" y="267" font-weight="bold">2</text>
<rect x="54" y="250" width="34" height="24" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="71" y="267" font-weight="bold">4</text>
<rect x="88" y="250" width="34" height="24" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="105" y="267" font-weight="bold">1</text>
<rect x="122" y="250" width="34" height="24" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="139" y="267" font-weight="bold">3</text>
<rect x="156" y="250" width="34" height="24" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="173" y="267" font-weight="bold">9</text>
<rect x="190" y="250" width="34" height="24" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="207" y="267" font-weight="bold">8</text>
<rect x="224" y="250" width="34" height="24" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="241" y="267" font-weight="bold">7</text>
<rect x="258" y="250" width="34" height="24" fill="#fdf3dc" stroke="#b7791f" stroke-width="1.5"/>
<text x="275" y="267" font-weight="bold">6</text>
<text x="302" y="267" text-anchor="start">j = 6: 3 ≤ 6: i = 3, swap a[3], a[6]</text>
<rect x="20" y="280" width="34" height="24" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="37" y="297" font-weight="bold">2</text>
<rect x="54" y="280" width="34" height="24" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="71" y="297" font-weight="bold">4</text>
<rect x="88" y="280" width="34" height="24" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="105" y="297" font-weight="bold">1</text>
<rect x="122" y="280" width="34" height="24" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="139" y="297" font-weight="bold">3</text>
<rect x="156" y="280" width="34" height="24" fill="#fdf3dc" stroke="#b7791f" stroke-width="1.5"/>
<text x="173" y="297" font-weight="bold">6</text>
<rect x="190" y="280" width="34" height="24" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="207" y="297" font-weight="bold">8</text>
<rect x="224" y="280" width="34" height="24" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="241" y="297" font-weight="bold">7</text>
<rect x="258" y="280" width="34" height="24" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="275" y="297" font-weight="bold">9</text>
<text x="302" y="297" text-anchor="start">swap pivot into place: index 4</text>
<rect x="40" y="312" width="18" height="16" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="64" y="325" text-anchor="start">≤ pivot</text>
<rect x="170" y="312" width="18" height="16" fill="#fde8e3" stroke="#e8553a" stroke-width="1.5"/>
<text x="194" y="325" text-anchor="start">> pivot</text>
<rect x="300" y="312" width="18" height="16" fill="#fff" stroke="#c7cde6" stroke-width="1.5"/>
<text x="324" y="325" text-anchor="start">not yet seen</text>
<rect x="430" y="312" width="18" height="16" fill="#fdf3dc" stroke="#b7791f" stroke-width="1.5"/>
<text x="454" y="325" text-anchor="start">pivot</text>
</g></svg>
```

Partitioning $n$ elements costs $n - 1$ comparisons. How fast quicksort is depends on where the pivot lands:

- **Best case**, pivot always in the middle: $T(n) = 2T(n/2) + n$, so $\Theta(n \log n)$.
- **Worst case**, pivot always the smallest or largest: $T(n) = T(n-1) + (n - 1)$, so $n(n-1)/2$ comparisons, $\Theta(n^2)$. With the first or last element as pivot this happens on **already sorted or reverse-sorted** input, and with Lomuto's $\le$ test also on an array of **all equal** keys.
- **Even a lopsided split is fine** if it is a fixed fraction: always 1 to 9 gives $T(n) = T(n/10) + T(9n/10) + n = \Theta(n \log n)$.
- **Average case** (random input, or a random pivot on any input): $2(n+1)H_n - 4n \approx 1.39\, n \log_2 n$ comparisons, where $H_n$ is the $n$-th harmonic number.

Quicksort is in place apart from the recursion stack, $O(\log n)$ deep on average (and always, if you recurse on the smaller side first and loop on the larger), and **not stable**. In practice it is usually the fastest comparison sort, because its inner loop is tiny and walks memory in order.

**Selection without sorting.** To find the $k$-th smallest element, partition once and recurse only into the side that contains position $k$ (**quickselect**): $O(n)$ on average, $O(n^2)$ worst. The median-of-medians pivot (groups of 5) makes it $O(n)$ in the worst case.

### Heap sort

Build a max-heap in $O(n)$, then repeatedly swap the root with the last element of the heap and sift down: $\Theta(n \log n)$ in every case, in place, **not stable**. The heap itself is explained in [trees, BSTs and heaps](/lessons/trees-bst-heaps).

### Worked example 2: comparisons in practice

The program counts key comparisons for insertion sort, merge sort and quicksort (Lomuto, last element as pivot) on 500 distinct random keys and on the same keys already sorted.

```python
import random, math, sys
sys.setrecursionlimit(5000)

def insertion(a):
    a, c = a[:], 0
    for i in range(1, len(a)):
        x, j = a[i], i - 1
        while j >= 0:
            c += 1
            if a[j] <= x:
                break
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = x
    return c

def merge_sort(a):
    c = 0
    def ms(a):
        nonlocal c
        if len(a) <= 1:
            return a
        l, r = ms(a[:len(a) // 2]), ms(a[len(a) // 2:])
        out, i, j = [], 0, 0
        while i < len(l) and j < len(r):
            c += 1
            if l[i] <= r[j]:
                out.append(l[i]); i += 1
            else:
                out.append(r[j]); j += 1
        return out + l[i:] + r[j:]
    ms(a)
    return c

def quick(a):                          # Lomuto partition, last element as pivot
    a, c = a[:], 0
    def qs(lo, hi):
        nonlocal c
        if lo >= hi:
            return
        p, i = a[hi], lo - 1
        for j in range(lo, hi):
            c += 1
            if a[j] <= p:
                i += 1
                a[i], a[j] = a[j], a[i]
        a[i + 1], a[hi] = a[hi], a[i + 1]
        qs(lo, i)
        qs(i + 2, hi)
    qs(0, len(a) - 1)
    return c

n = 500
rnd = random.Random(7).sample(range(10 * n), n)
srt = sorted(rnd)
print("n =", n, " log2(n!) =", round(math.log2(math.factorial(n))))
for name, f in (("insertion", insertion), ("merge", merge_sort), ("quick", quick)):
    print(f"{name:9s} random {f(rnd):6d}   sorted {f(srt):6d}")
```

```text
n = 500  log2(n!) = 3767
insertion random  65467   sorted    499
merge     random   3872   sorted   2216
quick     random   4559   sorted 124750
```

Read the table. Insertion sort's roles reverse: about $n^2/4$ on random input, just $n - 1 = 499$ on sorted input. Quicksort reverses the other way: about $1.39\, n\log_2 n$ on random input (the average formula gives about 4806), but exactly $\binom{500}{2} = 124{,}750$ on sorted input. Merge sort is never far from $n \log_2 n \approx 4483$. And nobody beats $\log_2 500! \approx 3767$ on the random input, which is the next section.

### The summary table

| Sort | Best | Average | Worst | Extra space | Stable | In place |
|---|---|---|---|---|---|---|
| bubble (with early exit) | $n$ | $n^2$ | $n^2$ | $O(1)$ | yes | yes |
| selection | $n^2$ | $n^2$ | $n^2$ | $O(1)$ | no | yes |
| insertion | $n$ | $n^2$ | $n^2$ | $O(1)$ | yes | yes |
| merge | $n \log n$ | $n \log n$ | $n \log n$ | $O(n)$ | yes | no |
| quick | $n \log n$ | $n \log n$ | $n^2$ | $O(\log n)$ stack | no | yes |
| heap | $n \log n$ | $n \log n$ | $n \log n$ | $O(1)$ | no | yes |
| counting | $n + k$ | $n + k$ | $n + k$ | $O(n + k)$ | yes | no |
| radix ($d$ digits, base $k$) | $d(n + k)$ | $d(n + k)$ | $d(n + k)$ | $O(n + k)$ | yes | no |
| bucket (uniform keys) | $n$ | $n$ | $n^2$ | $O(n)$ | yes | no |

**Stable** means equal keys keep their input order. It matters when you sort by one field after another: sort students by name, then *stably* by marks, and students with equal marks stay in name order. Radix sort depends on it.

## The lower bound for comparison sorting

Every sort above except the last three learns about the input only by comparing two keys. Draw every possible run of such an algorithm on $n$ distinct keys as a **decision tree**: each internal node is a comparison, its two branches are the two answers, and each leaf is the final order the algorithm outputs.

```figure Insertion sort on three keys as a decision tree. Each of the 3! = 6 orders must be a different leaf, because the algorithm must rearrange each input differently.
<svg viewBox="0 0 560 318" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decision tree for sorting three elements a, b, c by comparisons: internal nodes are comparisons, the six leaves are the six possible orders, and the height is 3">
<rect width="560" height="318" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<line x1="280.0" y1="59.0" x2="150.0" y2="101.0" stroke="#64748b" stroke-width="1.8"/>
<text x="201" y="82" text-anchor="end" fill="#15803d">yes</text>
<line x1="280.0" y1="59.0" x2="410.0" y2="101.0" stroke="#64748b" stroke-width="1.8"/>
<text x="359" y="82" text-anchor="start" fill="#e8553a">no</text>
<line x1="150.0" y1="129.0" x2="80.0" y2="171.0" stroke="#64748b" stroke-width="1.8"/>
<text x="101" y="152" text-anchor="end" fill="#15803d">yes</text>
<line x1="150.0" y1="129.0" x2="225.0" y2="171.0" stroke="#64748b" stroke-width="1.8"/>
<text x="201.5" y="152" text-anchor="start" fill="#e8553a">no</text>
<line x1="410.0" y1="129.0" x2="335.0" y2="171.0" stroke="#64748b" stroke-width="1.8"/>
<text x="358.5" y="152" text-anchor="end" fill="#15803d">yes</text>
<line x1="410.0" y1="129.0" x2="485.0" y2="171.0" stroke="#64748b" stroke-width="1.8"/>
<text x="461.5" y="152" text-anchor="start" fill="#e8553a">no</text>
<line x1="225.0" y1="199.0" x2="180.0" y2="241.0" stroke="#64748b" stroke-width="1.8"/>
<text x="188.5" y="222" text-anchor="end" fill="#15803d">yes</text>
<line x1="225.0" y1="199.0" x2="270.0" y2="241.0" stroke="#64748b" stroke-width="1.8"/>
<text x="261.5" y="222" text-anchor="start" fill="#e8553a">no</text>
<line x1="485.0" y1="199.0" x2="440.0" y2="241.0" stroke="#64748b" stroke-width="1.8"/>
<text x="448.5" y="222" text-anchor="end" fill="#15803d">yes</text>
<line x1="485.0" y1="199.0" x2="530.0" y2="241.0" stroke="#64748b" stroke-width="1.8"/>
<text x="521.5" y="222" text-anchor="start" fill="#e8553a">no</text>
<rect x="242" y="31" width="76" height="28" rx="14" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.6"/>
<text x="280" y="50" font-weight="bold">a ≤ b ?</text>
<rect x="112" y="101" width="76" height="28" rx="14" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.6"/>
<text x="150" y="120" font-weight="bold">b ≤ c ?</text>
<rect x="372" y="101" width="76" height="28" rx="14" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.6"/>
<text x="410" y="120" font-weight="bold">a ≤ c ?</text>
<rect x="187" y="171" width="76" height="28" rx="14" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.6"/>
<text x="225" y="190" font-weight="bold">a ≤ c ?</text>
<rect x="447" y="171" width="76" height="28" rx="14" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.6"/>
<text x="485" y="190" font-weight="bold">b ≤ c ?</text>
<rect x="52" y="171" width="56" height="28" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/>
<text x="80" y="190" font-weight="bold">a b c</text>
<rect x="307" y="171" width="56" height="28" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/>
<text x="335" y="190" font-weight="bold">b a c</text>
<rect x="152" y="241" width="56" height="28" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/>
<text x="180" y="260" font-weight="bold">a c b</text>
<rect x="242" y="241" width="56" height="28" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/>
<text x="270" y="260" font-weight="bold">c a b</text>
<rect x="412" y="241" width="56" height="28" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/>
<text x="440" y="260" font-weight="bold">b c a</text>
<rect x="502" y="241" width="56" height="28" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/>
<text x="530" y="260" font-weight="bold">c b a</text>
<text x="280" y="300">6 = 3! leaves, so some path needs at least ⌈log₂ 6⌉ = 3 comparisons</text>
</g></svg>
```

A correct algorithm needs at least $n!$ leaves, one per possible order. A binary tree of height $h$ has at most $2^h$ leaves, so the worst-case number of comparisons is

$$h \ge \log_2 n! \ge \log_2 \left(\frac{n}{2}\right)^{n/2} = \frac{n}{2}\log_2\frac{n}{2} = \Omega(n \log n),$$

using that the largest $n/2$ factors of $n!$ are each at least $n/2$. (Stirling's formula sharpens this to $\log_2 n! = n\log_2 n - 1.44n + O(\log n)$.) The same argument applied to the *average* depth of a leaf shows that the average case is also $\Omega(n \log n)$. So merge sort and heap sort are **asymptotically optimal** comparison sorts.

For small $n$ the bound is often achieved: $\lceil \log_2 5! \rceil = \lceil \log_2 120 \rceil = 7$, and 5 keys can indeed be sorted with 7 comparisons in the worst case (merge insertion, also called the Ford–Johnson method), while merge sort needs 8.

The same reasoning bounds other problems. Searching a sorted array of $n$ keys has $n + 1$ outcomes (each position, or "absent"), so it needs about $\log_2(n+1)$ comparisons; binary search is optimal. Finding both the maximum and minimum needs $\lceil 3n/2 \rceil - 2$ comparisons (compare in pairs, then the larger of each pair against the maximum, the smaller against the minimum), and finding the second largest needs $n + \lceil \log_2 n \rceil - 2$ (a knockout tournament, then a final among the keys the winner beat). Those two come from adversary arguments rather than a plain count of leaves.

## Sorting in linear time

The $n \log n$ wall only stands in front of algorithms that compare. If keys are small integers, or digits of them, you can use them as **array indices** instead.

**Counting sort** for keys in $0..k-1$: count how many times each key occurs, turn the counts into prefix sums (where each key's block ends), then walk the input **from right to left**, placing each element at the end of its block. Walking backwards is what makes it stable. Time and space $\Theta(n + k)$, excellent when $k = O(n)$, useless when keys range up to $10^9$.

**Radix sort** sorts by the **least significant digit first**, using a stable sort (counting sort) for each digit. After the pass on digit $t$, the keys are sorted by their last $t$ digits, because stability keeps the earlier order among keys that tie on the new digit. With $d$ digits in base $k$, $\Theta(d(n + k))$. Sorting $n$ numbers below $n^c$ in base $n$ takes $c$ passes: $\Theta(n)$ for constant $c$.

```c
#include <stdio.h>
#include <string.h>

#define N 8

/* stable counting sort of a[] by the decimal digit at place exp (1, 10, 100) */
void count_pass(int a[], int n, int exp) {
    int out[N], cnt[10] = {0};
    for (int i = 0; i < n; i++) cnt[(a[i] / exp) % 10]++;
    for (int d = 1; d < 10; d++) cnt[d] += cnt[d - 1];      /* cnt[d]: end of digit d's block */
    for (int i = n - 1; i >= 0; i--)                        /* backwards keeps it stable */
        out[--cnt[(a[i] / exp) % 10]] = a[i];
    memcpy(a, out, n * sizeof a[0]);
}

int main(void) {
    int a[N] = {512, 38, 271, 905, 64, 330, 128, 46};
    for (int exp = 1; exp <= 100; exp *= 10) {
        count_pass(a, N, exp);
        printf("by %3d: ", exp);
        for (int i = 0; i < N; i++) printf("%d ", a[i]);
        printf("\n");
    }
    return 0;
}
```

```text
by   1: 330 271 512 64 905 46 38 128
by  10: 905 512 128 330 38 46 64 271
by 100: 38 46 64 128 271 330 512 905
```

### Worked example 3: reading a radix pass

Why is 905 first after the tens pass? Its tens digit is 0, the smallest. Among keys with tens digit 4 or 6 nothing ties, but look at 38 and 330 in the tens pass: both have tens digit 3, and 330 stays ahead of 38 because it was ahead after the units pass (units 0 before units 8). That is stability doing the work. In the last pass, 38, 46 and 64 all have hundreds digit 0 and come out in the order of their last two digits. Had the digit sort been unstable, the units pass would have been wasted.

**Bucket sort** suits real keys spread evenly over $[0, 1)$: drop each key into one of $n$ buckets by $\lfloor n x \rfloor$, sort each bucket by insertion sort, concatenate. Expected time $\Theta(n)$ when the keys are uniform; if they all fall into one bucket, $\Theta(n^2)$.

## Shortcuts and traps

- **Binary search off-by-ones**: decide whether the range is closed $[lo, hi]$ or half-open $[lo, hi)$, and update with `mid + 1` or `mid` to match. Use `lo + (hi - lo) / 2` against overflow.
- **"Best case of insertion sort"** is $\Theta(n)$ (sorted input); the best case of selection sort is still $\Theta(n^2)$.
- **Swaps**: selection sort at most $n - 1$; bubble sort exactly the number of inversions; insertion sort moves (shifts) exactly the number of inversions.
- **Quicksort's worst case** is sorted input with a first- or last-element pivot, and all-equal keys with Lomuto. Random pivots don't remove the worst case; they make it extremely unlikely on every input.
- **Median pivot found in $O(n)$** gives quicksort a worst case of $\Theta(n \log n)$; a pivot that always leaves at least a fixed fraction on each side does too.
- **Merge sort recurrences**: comparisons to merge are at most $p + q - 1$, and the number of merge passes in bottom-up merge sort is $\lceil \log_2 n \rceil$.
- **Stability**: insertion, bubble, merge, counting and radix are stable; selection, quick and heap (as usually written) are not.
- **In place**: merge sort is the odd one out among the $n \log n$ sorts. Counting and radix sort need $\Theta(n + k)$ extra space.
- **The lower bound is for comparison sorts only**. Counting and radix sort don't contradict it; they use the keys' values.
- **Radix sort must go least significant digit first** with a stable sort per digit. Most significant digit first needs recursion on each bucket.

## Test yourself

<details><summary>1. How many comparisons does the classic binary search (stop on equality) make in the worst case on a sorted array of 2000 elements?</summary>

$\lfloor \log_2 2000 \rfloor + 1 = 10 + 1 = $ **11**.
</details>

<details><summary>2. How many swaps does bubble sort make on 4, 3, 2, 1, 6, 5? How many comparisons does selection sort make on the same input?</summary>

Inversions: the reversed block 4 3 2 1 has $\binom{4}{2} = 6$, and 6 5 has 1, total **7 swaps**. Selection sort always makes $\binom{6}{2} = $ **15** comparisons.
</details>

<details><summary>3. Quicksort always picks the first element as pivot. How many comparisons does it make on the already sorted array 1, 2, ..., 10?</summary>

Each partition makes the pivot the smallest element, leaving $n - 1$ elements on one side: $9 + 8 + \dots + 1 = $ **45** comparisons, $\binom{10}{2}$.
</details>

<details><summary>4. What is the minimum number of comparisons that any comparison sort needs in the worst case to sort 6 distinct keys?</summary>

$\lceil \log_2 6! \rceil = \lceil \log_2 720 \rceil = $ **10**, since $2^9 = 512 < 720 \le 1024 = 2^{10}$. (Ten comparisons are also enough for 6 keys.)
</details>

<details><summary>5. Records are sorted by name. Which of these, applied by marks, keep students with equal marks in name order: heap sort, merge sort, insertion sort, quicksort?</summary>

The stable ones: **merge sort and insertion sort**. Heap sort and quicksort may reorder equal keys.
</details>

<details><summary>6. Sort 170, 45, 75, 90, 2, 24, 802, 66 by LSD radix sort. What is the list after the first two passes?</summary>

Units digit (stable): 170, 90, 2, 802, 24, 45, 75, 66. Tens digit: 2, 802 (tens 0), 24 (2), 45 (4), 66 (6), 170, 75 (7), 90 (9), so **2, 802, 24, 45, 66, 170, 75, 90**. The hundreds pass then gives 2, 24, 45, 66, 75, 90, 170, 802.
</details>

<details><summary>7. Merge sort is applied to 64 keys. What is the largest possible number of comparisons?</summary>

$n\lceil\log_2 n\rceil - 2^{\lceil \log_2 n\rceil} + 1 = 64 \times 6 - 64 + 1 = $ **321**.
</details>

<details><summary>8. Why does counting sort walk the input from right to left in its final loop?</summary>

The prefix sums give the **end** of each key's block, and each placement moves that end one step left. Walking the input from the right puts the last of several equal keys in the last slot of the block, so equal keys keep their input order: the sort is **stable**. Radix sort is only correct because of this.
</details>
