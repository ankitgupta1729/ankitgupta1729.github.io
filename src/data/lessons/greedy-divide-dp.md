---
slug: greedy-divide-dp
title: Greedy algorithms, divide and conquer, and dynamic programming
subject: Algorithms
unit: Algorithms
exams: gate, tifr, cmi, iiith
level: Beginner to exam level
summary: Recognise which of the three big design strategies a problem needs, prove a greedy choice safe by an exchange argument, solve divide-and-conquer recurrences with recursion trees and the master theorem, and fill in and read back the dynamic programming tables for 0/1 knapsack, longest common subsequence and matrix chain multiplication.
refs:
  - MIT OpenCourseWare 6.006: Introduction to Algorithms | https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/
  - MIT OpenCourseWare 6.046J: Design and Analysis of Algorithms | https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/
  - NPTEL: Design and Analysis of Algorithms (IIT Madras) | https://nptel.ac.in/courses/106106131
  - Wikipedia: Master theorem (analysis of algorithms) | https://en.wikipedia.org/wiki/Master_theorem_(analysis_of_algorithms)
  - Wikipedia: Huffman coding | https://en.wikipedia.org/wiki/Huffman_coding
---

## Making change: three ways to think

A shopkeeper must give Rs 6 using the fewest coins. With Indian coins of 1, 2, 5 and 10 the obvious method works: take the biggest coin that fits, repeat. Rs 6 is $5 + 1$, two coins.

Now imagine a country with coins of 1, 3 and 4. The same method takes 4, then 1, then 1: three coins. But $3 + 3$ uses two. Grabbing the biggest coin looked safe and wasn't.

The honest way is to think about the **last coin**. If it is a 1, the rest is the best way to pay 5; if a 3, the best way to pay 3; if a 4, the best way to pay 2. So, writing $c(x)$ for the fewest coins that make $x$,

$$c(x) = 1 + \min\big(c(x-1),\ c(x-3),\ c(x-4)\big), \qquad c(0) = 0,$$

and filling in $x = 0, 1, \dots, 6$ gives $0, 1, 2, 1, 1, 2, 2$. The answer is $c(6) = 2$.

These are the three strategies of this lesson:

- **Greedy**: make the choice that looks best now and never look back. Fast and simple, correct only when you can *prove* the local choice is safe.
- **Divide and conquer**: split the problem into independent smaller copies, solve them recursively, combine. Its cost is a **recurrence**.
- **Dynamic programming (DP)**: when the smaller problems overlap (paying 6 and paying 5 both need "pay 2"), solve each subproblem once, store it, and build up.

## Greedy algorithms

A greedy algorithm needs two things to be correct: the **greedy-choice property** (some optimal solution starts with the greedy choice) and **optimal substructure** (after that choice, what remains is a smaller instance of the same problem). The usual proof is an **exchange argument**: take any optimal solution, swap in the greedy choice, and show it is no worse.

### Activity selection

One hall, many requests $(s_i, f_i)$ for talks; two talks clash if their times overlap (one may start exactly when another ends). Choose as many non-clashing talks as possible.

> Sort by finish time. Take the talk that ends first, discard everything that clashes with it, repeat.

Why earliest finish is safe: let $g$ be the talk that ends first, and take any optimal schedule. Its first talk $o$ ends no earlier than $g$ (nothing ends before $g$). Replace $o$ by $g$: $g$ ends no later than $o$, so it clashes with nothing that came after $o$. The schedule is still valid and just as large, so some optimal schedule starts with $g$. Repeat the argument on the talks that start after $g$ ends. Other natural rules fail: shortest talk first, earliest start first and fewest clashes first all have counterexamples. Sorting costs $O(n \log n)$; the scan is $O(n)$.

### Worked example 1: ten requests

Requests: A (2, 5), B (1, 3), C (4, 7), D (6, 8), E (3, 10), F (9, 11), G (7, 12), H (11, 13), I (12, 15), J (14, 16).

1. By finish time: B 3, A 5, C 7, D 8, E 10, F 11, G 12, H 13, I 15, J 16.
2. Take **B** (ends 3). A starts at 2: clash. C starts at 4: take **C** (ends 7). D starts at 6: clash. E starts at 3: clash. F starts at 9: take **F** (ends 11). G starts at 7: clash. H starts at 11: take **H** (ends 13). I starts at 12: clash. J starts at 14: take **J**.
3. **5 talks**: B, C, F, H, J. A brute-force check over all subsets confirms that no 6 talks are compatible.

```figure The ten requests as bars on a time line, sorted by finish time. The greedy rule keeps the green bars: each is the earliest-ending talk that starts after the previous green bar ends.
<svg viewBox="0 0 560 304" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ten activities drawn as bars on a time line, sorted by finish time, with the five chosen by the earliest-finish rule, B, C, F, H and J, in green">
<rect width="560" height="304" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<line x1="60" y1="30" x2="60" y2="278" stroke="#e3e7f5"/>
<text x="60" y="292" fill="#64748b">0</text>
<line x1="89" y1="30" x2="89" y2="278" stroke="#e3e7f5"/>
<line x1="118" y1="30" x2="118" y2="278" stroke="#e3e7f5"/>
<text x="118" y="292" fill="#64748b">2</text>
<line x1="147" y1="30" x2="147" y2="278" stroke="#e3e7f5"/>
<line x1="176" y1="30" x2="176" y2="278" stroke="#e3e7f5"/>
<text x="176" y="292" fill="#64748b">4</text>
<line x1="205" y1="30" x2="205" y2="278" stroke="#e3e7f5"/>
<line x1="234" y1="30" x2="234" y2="278" stroke="#e3e7f5"/>
<text x="234" y="292" fill="#64748b">6</text>
<line x1="263" y1="30" x2="263" y2="278" stroke="#e3e7f5"/>
<line x1="292" y1="30" x2="292" y2="278" stroke="#e3e7f5"/>
<text x="292" y="292" fill="#64748b">8</text>
<line x1="321" y1="30" x2="321" y2="278" stroke="#e3e7f5"/>
<line x1="350" y1="30" x2="350" y2="278" stroke="#e3e7f5"/>
<text x="350" y="292" fill="#64748b">10</text>
<line x1="379" y1="30" x2="379" y2="278" stroke="#e3e7f5"/>
<line x1="408" y1="30" x2="408" y2="278" stroke="#e3e7f5"/>
<text x="408" y="292" fill="#64748b">12</text>
<line x1="437" y1="30" x2="437" y2="278" stroke="#e3e7f5"/>
<line x1="466" y1="30" x2="466" y2="278" stroke="#e3e7f5"/>
<text x="466" y="292" fill="#64748b">14</text>
<line x1="495" y1="30" x2="495" y2="278" stroke="#e3e7f5"/>
<line x1="524" y1="30" x2="524" y2="278" stroke="#e3e7f5"/>
<text x="524" y="292" fill="#64748b">16</text>
<rect x="89" y="36" width="58" height="16" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="81" y="49" text-anchor="end" font-weight="bold">B</text>
<rect x="118" y="60" width="87" height="16" rx="4" fill="#eef0f7" stroke="#aab2cc" stroke-width="1.2"/>
<text x="110" y="73" text-anchor="end" fill="#64748b" font-weight="bold">A</text>
<rect x="176" y="84" width="87" height="16" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="168" y="97" text-anchor="end" font-weight="bold">C</text>
<rect x="234" y="108" width="58" height="16" rx="4" fill="#eef0f7" stroke="#aab2cc" stroke-width="1.2"/>
<text x="226" y="121" text-anchor="end" fill="#64748b" font-weight="bold">D</text>
<rect x="147" y="132" width="203" height="16" rx="4" fill="#eef0f7" stroke="#aab2cc" stroke-width="1.2"/>
<text x="139" y="145" text-anchor="end" fill="#64748b" font-weight="bold">E</text>
<rect x="321" y="156" width="58" height="16" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="313" y="169" text-anchor="end" font-weight="bold">F</text>
<rect x="263" y="180" width="145" height="16" rx="4" fill="#eef0f7" stroke="#aab2cc" stroke-width="1.2"/>
<text x="255" y="193" text-anchor="end" fill="#64748b" font-weight="bold">G</text>
<rect x="379" y="204" width="58" height="16" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="371" y="217" text-anchor="end" font-weight="bold">H</text>
<rect x="408" y="228" width="87" height="16" rx="4" fill="#eef0f7" stroke="#aab2cc" stroke-width="1.2"/>
<text x="400" y="241" text-anchor="end" fill="#64748b" font-weight="bold">I</text>
<rect x="466" y="252" width="58" height="16" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="458" y="265" text-anchor="end" font-weight="bold">J</text>
<text x="292" y="20">sorted by finish time; green = chosen by the greedy rule</text>
<text x="30" y="292" fill="#64748b">time</text>
</g></svg>
```

### Fractional knapsack

A thief with a bag of capacity $W$ kilograms meets items of weight $w_i$ and value $v_i$, and may take **fractions** of items (gold dust, not gold bars). Sort by value per kilogram $v_i / w_i$ and take the best ratio first, splitting the last item. This is optimal: if an optimal load holds some of a worse-ratio item while a better-ratio item is left over, swapping a little weight between them raises the value.

With capacity 11 and items P (5 kg, Rs 30), Q (4, 28), R (6, 24), S (3, 9), T (7, 35), the ratios are 6, 7, 4, 3 and 5. Take Q (4 kg, Rs 28) and P (5 kg, Rs 30), then 2 of T's 7 kg (Rs 10): **Rs 68**. The same items with whole objects only (**0/1 knapsack**) defeat the greedy rule, as we will see: greedy by ratio gives Rs 58, the true best is Rs 63.

### Huffman coding

To store a text compactly, give frequent letters short codes. Codes must be **prefix-free** (no code is the start of another) so a bit string can be cut into letters without separators; a prefix-free code is a binary tree with letters at the leaves, where a letter's code is its path (left = 0, right = 1). The cost of the code is $\sum f_i \cdot \text{depth}_i$.

> Huffman's rule: put every letter in a pool with its frequency. Repeatedly remove the two smallest, join them under a new node whose frequency is their sum, and put that back. The last node is the root.

Why it is safe: in some optimal tree the two least frequent letters are siblings at the deepest level (if a more frequent letter sat deeper, swapping it up would not raise the cost). Merging them into one letter of frequency $f_x + f_y$ turns the problem into a smaller one whose cost differs by exactly $f_x + f_y$, so an optimal smaller tree gives an optimal full tree. With a heap, Huffman's algorithm runs in $O(n \log n)$.

```python
import heapq, itertools

freq = {"A": 30, "B": 25, "C": 20, "D": 12, "E": 8, "F": 5}
tie = itertools.count()                       # breaks ties between equal weights
heap = [(f, next(tie), ch) for ch, f in freq.items()]
heapq.heapify(heap)
while len(heap) > 1:
    f1, _, a = heapq.heappop(heap)            # the two smallest
    f2, _, b = heapq.heappop(heap)
    print(f"merge {f1} + {f2} = {f1 + f2}")
    heapq.heappush(heap, (f1 + f2, next(tie), (a, b)))

codes = {}
def walk(node, code):
    if isinstance(node, str):
        codes[node] = code
    else:
        walk(node[0], code + "0")
        walk(node[1], code + "1")
walk(heap[0][2], "")
print(dict(sorted(codes.items())))
print("bits for 100 letters:", sum(freq[c] * len(codes[c]) for c in freq))
```

```text
merge 5 + 8 = 13
merge 12 + 13 = 25
merge 20 + 25 = 45
merge 25 + 30 = 55
merge 45 + 55 = 100
{'A': '11', 'B': '01', 'C': '00', 'D': '100', 'E': '1011', 'F': '1010'}
bits for 100 letters: 238
```

```figure The Huffman tree from the program. Each internal node shows the total of the leaves below it; adding up the internal nodes (13 + 25 + 45 + 55 + 100 = 238) gives the cost of the code directly.
<svg viewBox="0 0 560 318" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Huffman tree for six letters with frequencies 30, 25, 20, 12, 8 and 5: internal nodes carry the merged totals, left edges are 0 and right edges 1, and each leaf shows its code">
<rect width="560" height="318" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<line x1="92.9" y1="104.2" x2="71.1" y2="131.8" stroke="#64748b" stroke-width="2"/>
<text x="73" y="116" text-anchor="end" fill="#7c3aed" font-weight="bold">0</text>
<line x1="115.1" y1="104.2" x2="136.9" y2="131.8" stroke="#64748b" stroke-width="2"/>
<text x="135" y="116" text-anchor="start" fill="#7c3aed" font-weight="bold">1</text>
<line x1="235.7" y1="40.4" x2="120.8" y2="83.6" stroke="#64748b" stroke-width="2"/>
<text x="169.25" y="60" text-anchor="end" fill="#7c3aed" font-weight="bold">0</text>
<line x1="288.3" y1="157.6" x2="249.7" y2="190.4" stroke="#64748b" stroke-width="2"/>
<text x="260" y="172" text-anchor="end" fill="#7c3aed" font-weight="bold">0</text>
<line x1="356.9" y1="216.2" x2="335.1" y2="243.8" stroke="#64748b" stroke-width="2"/>
<text x="337" y="228" text-anchor="end" fill="#7c3aed" font-weight="bold">0</text>
<line x1="379.1" y1="216.2" x2="400.9" y2="243.8" stroke="#64748b" stroke-width="2"/>
<text x="399" y="228" text-anchor="start" fill="#7c3aed" font-weight="bold">1</text>
<line x1="315.7" y1="157.6" x2="354.3" y2="190.4" stroke="#64748b" stroke-width="2"/>
<text x="344" y="172" text-anchor="start" fill="#7c3aed" font-weight="bold">1</text>
<line x1="385.3" y1="98.9" x2="317.7" y2="137.1" stroke="#64748b" stroke-width="2"/>
<text x="342.5" y="116" text-anchor="end" fill="#7c3aed" font-weight="bold">0</text>
<line x1="416.7" y1="98.9" x2="484.3" y2="137.1" stroke="#64748b" stroke-width="2"/>
<text x="459.5" y="116" text-anchor="start" fill="#7c3aed" font-weight="bold">1</text>
<line x1="269.3" y1="40.4" x2="384.2" y2="83.6" stroke="#64748b" stroke-width="2"/>
<text x="335.75" y="60" text-anchor="start" fill="#7c3aed" font-weight="bold">1</text>
<rect x="36" y="129" width="48" height="34" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
<text x="60" y="145" font-weight="bold">C</text>
<text x="60" y="159" fill="#64748b">20</text>
<text x="60" y="182" fill="#7c3aed" font-weight="bold">00</text>
<rect x="124" y="129" width="48" height="34" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
<text x="148" y="145" font-weight="bold">B</text>
<text x="148" y="159" fill="#64748b">25</text>
<text x="148" y="182" fill="#7c3aed" font-weight="bold">01</text>
<circle cx="104" cy="90" r="18" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="104" y="95" font-weight="bold">45</text>
<rect x="212" y="185" width="48" height="34" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
<text x="236" y="201" font-weight="bold">D</text>
<text x="236" y="215" fill="#64748b">12</text>
<text x="236" y="238" fill="#7c3aed" font-weight="bold">100</text>
<rect x="300" y="241" width="48" height="34" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
<text x="324" y="257" font-weight="bold">F</text>
<text x="324" y="271" fill="#64748b">5</text>
<text x="324" y="294" fill="#7c3aed" font-weight="bold">1010</text>
<rect x="388" y="241" width="48" height="34" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
<text x="412" y="257" font-weight="bold">E</text>
<text x="412" y="271" fill="#64748b">8</text>
<text x="412" y="294" fill="#7c3aed" font-weight="bold">1011</text>
<circle cx="368" cy="202" r="18" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="368" y="207" font-weight="bold">13</text>
<circle cx="302" cy="146" r="18" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="302" y="151" font-weight="bold">25</text>
<rect x="476" y="129" width="48" height="34" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
<text x="500" y="145" font-weight="bold">A</text>
<text x="500" y="159" fill="#64748b">30</text>
<text x="500" y="182" fill="#7c3aed" font-weight="bold">11</text>
<circle cx="401" cy="90" r="18" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="401" y="95" font-weight="bold">55</text>
<circle cx="252.5" cy="34" r="18" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="252.5" y="39" font-weight="bold">100</text>
</g></svg>
```

Six letters need 3 bits each with a fixed-length code, 300 bits per 100 letters; Huffman's code needs **238**, 2.38 bits per letter. At the third merge there were two weights of 25 (the letter B and the node for D, E, F); either choice gives a valid Huffman tree with the same total, though the individual codes differ. That is a common exam trap: the **cost** is unique, the **tree** may not be.

**Optimal merge pattern** is the same algorithm in disguise. Merging two sorted files of sizes $p$ and $q$ costs $p + q$; to merge files of sizes 20, 30, 10, 5, 30 into one at least cost, always merge the two smallest: $5 + 10 = 15$, $15 + 20 = 35$, $30 + 30 = 60$, $35 + 60 = 95$, total $15 + 35 + 60 + 95 = $ **205**.

## Divide and conquer and recurrences

A divide-and-conquer algorithm splits a problem of size $n$ into $a$ subproblems of size $n/b$ and spends $f(n)$ on splitting and combining, so its running time satisfies

$$T(n) = a\,T(n/b) + f(n).$$

Merge sort is $2T(n/2) + n$; binary search $T(n/2) + 1$; Karatsuba's multiplication of $n$-digit numbers, which replaces four half-size products by three, is $3T(n/2) + n$; Strassen's matrix multiplication, seven half-size products instead of eight, is $7T(n/2) + n^2$. (Linear recurrences like $T(n) = T(n-1) + T(n-2)$ are solved by characteristic equations in [counting and recurrences](/lessons/counting-and-recurrences).)

### The recursion tree

Draw the calls as a tree and add up each level. At depth $d$ there are $a^d$ calls of size $n/b^d$, costing $a^d f(n/b^d)$ in total, and the tree has $\log_b n$ levels with $a^{\log_b n} = n^{\log_b a}$ leaves.

```figure The recursion tree of T(n) = 3T(n/2) + n. Each level costs 3/2 times the level above, so the sum is dominated by the bottom: the leaves, of which there are n to the power log₂ 3.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Recursion tree for T(n) = 3T(n/2) + n: one node of cost n, three of cost n/2, nine of cost n/4; level costs grow by a factor 3/2 so the leaves dominate">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<line x1="205.8" y1="47.4" x2="100.8" y2="102.6" stroke="#64748b" stroke-width="1.6"/>
<line x1="220.0" y1="56.0" x2="220.0" y2="94.0" stroke="#64748b" stroke-width="1.6"/>
<line x1="234.2" y1="47.4" x2="339.2" y2="102.6" stroke="#64748b" stroke-width="1.6"/>
<line x1="78.1" y1="123.5" x2="50.8" y2="166.5" stroke="#64748b" stroke-width="1.6"/>
<line x1="86.7" y1="126.0" x2="86.7" y2="164.0" stroke="#64748b" stroke-width="1.6"/>
<line x1="95.2" y1="123.5" x2="122.5" y2="166.5" stroke="#64748b" stroke-width="1.6"/>
<line x1="211.4" y1="123.5" x2="184.1" y2="166.5" stroke="#64748b" stroke-width="1.6"/>
<line x1="220.0" y1="126.0" x2="220.0" y2="164.0" stroke="#64748b" stroke-width="1.6"/>
<line x1="228.6" y1="123.5" x2="255.9" y2="166.5" stroke="#64748b" stroke-width="1.6"/>
<line x1="344.8" y1="123.5" x2="317.5" y2="166.5" stroke="#64748b" stroke-width="1.6"/>
<line x1="353.3" y1="126.0" x2="353.3" y2="164.0" stroke="#64748b" stroke-width="1.6"/>
<line x1="361.9" y1="123.5" x2="389.2" y2="166.5" stroke="#64748b" stroke-width="1.6"/>
<circle cx="220.0" cy="40" r="19" fill="#fff" stroke="#2a3bd1" stroke-width="1.8"/>
<text x="220" y="45" font-weight="bold">n</text>
<circle cx="86.7" cy="110" r="19" fill="#fff" stroke="#2a3bd1" stroke-width="1.8"/>
<text x="86.6667" y="115" font-weight="bold">n/2</text>
<circle cx="220.0" cy="110" r="19" fill="#fff" stroke="#2a3bd1" stroke-width="1.8"/>
<text x="220" y="115" font-weight="bold">n/2</text>
<circle cx="353.3" cy="110" r="19" fill="#fff" stroke="#2a3bd1" stroke-width="1.8"/>
<text x="353.333" y="115" font-weight="bold">n/2</text>
<circle cx="42.2" cy="180" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="1.8"/>
<text x="42.2222" y="185" font-weight="bold">n/4</text>
<circle cx="86.7" cy="180" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="1.8"/>
<text x="86.6667" y="185" font-weight="bold">n/4</text>
<circle cx="131.1" cy="180" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="1.8"/>
<text x="131.111" y="185" font-weight="bold">n/4</text>
<circle cx="175.6" cy="180" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="1.8"/>
<text x="175.556" y="185" font-weight="bold">n/4</text>
<circle cx="220.0" cy="180" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="1.8"/>
<text x="220" y="185" font-weight="bold">n/4</text>
<circle cx="264.4" cy="180" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="1.8"/>
<text x="264.444" y="185" font-weight="bold">n/4</text>
<circle cx="308.9" cy="180" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="1.8"/>
<text x="308.889" y="185" font-weight="bold">n/4</text>
<circle cx="353.3" cy="180" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="1.8"/>
<text x="353.333" y="185" font-weight="bold">n/4</text>
<circle cx="397.8" cy="180" r="17" fill="#fff" stroke="#2a3bd1" stroke-width="1.8"/>
<text x="397.778" y="185" font-weight="bold">n/4</text>
<text x="220" y="230" fill="#64748b" font-size="18">⋮</text>
<rect x="20" y="248" width="400" height="26" fill="#fdf3dc" stroke="#b7791f" stroke-width="1.5"/>
<text x="220" y="266" font-weight="bold">3^(log₂ n) = n^(log₂ 3) ≈ n^1.585 leaves</text>
<text x="500" y="20" fill="#64748b">level cost</text>
<text x="500" y="45" fill="#e8553a" font-weight="bold">n</text>
<text x="500" y="115" fill="#e8553a" font-weight="bold">(3/2) n</text>
<text x="500" y="185" fill="#e8553a" font-weight="bold">(9/4) n</text>
<text x="500" y="266" fill="#e8553a" font-weight="bold">Θ(n^1.585)</text>
<text x="500" y="224" fill="#64748b">× 3/2 each level</text>
</g></svg>
```

Everything depends on whether the level costs **grow**, **stay level** or **shrink** going down:

- **Growing** (geometric with ratio above 1): the leaves dominate, $T(n) = \Theta(n^{\log_b a})$. For $3T(n/2) + n$, $\Theta(n^{\log_2 3}) \approx \Theta(n^{1.585})$.
- **Equal** on every level: cost per level times number of levels. For $2T(n/2) + n$, every level costs $n$, so $\Theta(n \log n)$.
- **Shrinking**: the root dominates, $T(n) = \Theta(f(n))$. For $2T(n/2) + n^2$, the levels cost $n^2, n^2/2, n^2/4, \dots$, summing to $\Theta(n^2)$.

### The master theorem

Compare $f(n)$ with $n^{\log_b a}$, the number of leaves ($a \ge 1$, $b > 1$):

1. If $f(n) = O(n^{\log_b a - \varepsilon})$ for some $\varepsilon > 0$ (polynomially smaller): $T(n) = \Theta(n^{\log_b a})$.
2. If $f(n) = \Theta(n^{\log_b a} \log^k n)$ with $k \ge 0$: $T(n) = \Theta(n^{\log_b a} \log^{k+1} n)$.
3. If $f(n) = \Omega(n^{\log_b a + \varepsilon})$ for some $\varepsilon > 0$, and the **regularity condition** $a f(n/b) \le c f(n)$ holds for some $c < 1$ and large $n$: $T(n) = \Theta(f(n))$.

"Polynomially" matters. $f(n) = n/\log n$ against $n^{\log_2 2} = n$ in $2T(n/2) + n/\log n$ is smaller, but not by any power $n^\varepsilon$, so none of the three cases applies; summing the recursion tree gives $n \sum_{d} \frac{1}{\log n - d} = \Theta(n \log \log n)$.

| Recurrence | $n^{\log_b a}$ | Case | Answer |
|---|---|---|---|
| $2T(n/2) + n$ | $n$ | 2, $k = 0$ | $\Theta(n \log n)$ |
| $T(n/2) + 1$ | $1$ | 2, $k = 0$ | $\Theta(\log n)$ |
| $8T(n/2) + n^2$ | $n^3$ | 1 | $\Theta(n^3)$ |
| $7T(n/2) + n^2$ | $n^{2.807}$ | 1 | $\Theta(n^{\log_2 7})$ |
| $3T(n/4) + n \log n$ | $n^{0.79}$ | 3 (check: $3 \cdot \frac n4 \log\frac n4 \le \frac34 n\log n$) | $\Theta(n \log n)$ |
| $2T(n/2) + n \log n$ | $n$ | 2, $k = 1$ | $\Theta(n \log^2 n)$ |
| $4T(n/2) + n^2 \log n$ | $n^2$ | 2, $k = 1$ | $\Theta(n^2 \log^2 n)$ |
| $2T(n/4) + \sqrt n$ | $n^{1/2}$ | 2, $k = 0$ | $\Theta(\sqrt n \log n)$ |
| $2T(n/2) + n/\log n$ | $n$ | none | $\Theta(n \log\log n)$ |

### Recurrences the master theorem doesn't fit

- **Unequal splits**: $T(n) = T(n/3) + T(2n/3) + n$. Every full level of the recursion tree costs $n$, and the longest path has $\log_{3/2} n$ levels, so $\Theta(n \log n)$. But $T(n) = T(n/2) + T(n/4) + n$ has level costs $n, \frac34 n, \frac9{16}n, \dots$, shrinking geometrically: $\Theta(n)$.
- **Square roots**: substitute $n = 2^m$. $T(n) = T(\sqrt n) + 1$ becomes $S(m) = S(m/2) + 1$, so $S(m) = \Theta(\log m)$ and $T(n) = \Theta(\log\log n)$. Likewise $T(n) = 2T(\sqrt n) + \log n$ becomes $S(m) = 2S(m/2) + m$: $\Theta(\log n \log\log n)$.
- **Subtract, not divide**: $T(n) = T(n-1) + n$ is $\Theta(n^2)$, and $T(n) = 2T(n-1) + 1$ is $2^n - 1$, exponential. Halving and subtracting one are worlds apart.

## Dynamic programming: the idea

The Fibonacci recursion $F(n) = F(n-1) + F(n-2)$, coded directly, recomputes the same values again and again: computing $F(20)$ makes 21,891 calls, and $F(40)$ makes over 331 million. Yet there are only $n + 1$ distinct subproblems. Storing each answer the first time (**memoisation**, top down) or filling a table from the smallest case up (**tabulation**, bottom up) makes it $O(n)$.

DP applies when a problem has

- **optimal substructure**: an optimal solution is built from optimal solutions of subproblems; and
- **overlapping subproblems**: the same subproblems recur, so storing them pays (if they never overlap, plain divide and conquer is enough).

The method, every time:

1. Define the subproblem in words: "$c(x)$ = fewest coins to make $x$".
2. Write the recurrence by asking what the **last decision** was.
3. Fix the base cases and an order of evaluation in which every value is computed before it is needed.
4. Running time = number of subproblems × work per subproblem.
5. To recover the solution itself, not just its value, store or retrace which choice won.

## 0/1 knapsack

Items $1..n$ with weights $w_i$ and values $v_i$, capacity $W$, each item taken whole or not at all. Let $K(i, c)$ be the best value using only the first $i$ items with capacity $c$. Item $i$ is either left out or, if it fits, taken:

$$K(i, c) = \max\big(K(i-1, c),\ v_i + K(i-1, c - w_i)\big), \qquad K(0, c) = 0.$$

```c
#include <stdio.h>

#define N 5
#define W 11

int main(void) {
    const char name[N] = {'P', 'Q', 'R', 'S', 'T'};
    int w[N] = {5, 4, 6, 3, 7}, v[N] = {30, 28, 24, 9, 35};
    int best[N + 1][W + 1];            /* best[i][c]: first i items, capacity c */

    for (int c = 0; c <= W; c++) best[0][c] = 0;
    for (int i = 1; i <= N; i++)
        for (int c = 0; c <= W; c++) {
            best[i][c] = best[i - 1][c];                       /* leave item i */
            if (w[i - 1] <= c && best[i - 1][c - w[i - 1]] + v[i - 1] > best[i][c])
                best[i][c] = best[i - 1][c - w[i - 1]] + v[i - 1];  /* take it */
        }
    printf("best value %d, items:", best[N][W]);
    for (int i = N, c = W; i > 0; i--)                         /* walk back */
        if (best[i][c] != best[i - 1][c]) { printf(" %c", name[i - 1]); c -= w[i - 1]; }
    printf("\nlast row:");
    for (int c = 0; c <= W; c++) printf(" %d", best[N][c]);
    printf("\n");
    return 0;
}
```

Output: `best value 63, items: T Q` and `last row: 0 0 0 9 28 30 30 37 39 58 58 63`.

### Worked example 2: why greedy fails here

1. Greedy by value per kilogram takes Q (4 kg) and P (5 kg): 9 kg, Rs 58. T (7 kg) and R (6 kg) no longer fit, nor S (3 kg). **Rs 58.**
2. The DP finds Q and T: $4 + 7 = 11$ kg exactly, Rs $28 + 35 = $ **63**.
3. Greedy wasted 2 kg of capacity, and with whole items that waste can't be filled. In the fractional problem it could, which is why greedy works there.
4. The table has $(n+1)(W+1)$ entries, each $O(1)$: $\Theta(nW)$ time. That looks polynomial but isn't: $W$ is written in $\log_2 W$ bits, so $nW$ can be exponential in the size of the input. Such running times are called **pseudo-polynomial**, and 0/1 knapsack is NP-hard (see [NP-completeness](/lessons/np-completeness)).

Space can be cut to $O(W)$ with a single row, filled from $c = W$ **down** to $w_i$ so that each item is used at most once. Filling upwards would let an item be reused, which solves the *unbounded* knapsack instead.

## Longest common subsequence

A **subsequence** keeps some letters of a string in order, not necessarily next to each other: AGO is a subsequence of MANGO. Given strings $x$ (length $m$) and $y$ (length $n$), find the longest string that is a subsequence of both. Trying all $2^m$ subsequences of $x$ is hopeless; DP is $\Theta(mn)$.

Let $L(i, j)$ be the LCS length of the first $i$ letters of $x$ and the first $j$ of $y$. Look at the last letters:

$$L(i, j) = \begin{cases} 0 & i = 0 \text{ or } j = 0,\\ L(i-1, j-1) + 1 & x_i = y_j,\\ \max\big(L(i-1, j),\ L(i, j-1)\big) & x_i \ne y_j. \end{cases}$$

If the last letters match, using them is always safe. If not, at least one of them is not in the LCS, so drop one or the other and keep the better.

```python
def lcs(x, y):
    m, n = len(x), len(y)
    L = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if x[i - 1] == y[j - 1]:
                L[i][j] = L[i - 1][j - 1] + 1          # extend a common subsequence
            else:
                L[i][j] = max(L[i - 1][j], L[i][j - 1])  # drop a letter of x or of y
    out, i, j = [], m, n                               # walk back from the corner
    while i and j:
        if x[i - 1] == y[j - 1]:
            out.append(x[i - 1]); i -= 1; j -= 1
        elif L[i - 1][j] >= L[i][j - 1]:
            i -= 1
        else:
            j -= 1
    return L, "".join(reversed(out))

L, s = lcs("MANGO", "AMONG")
for row in L:
    print(*row)
print("LCS:", s, "length", L[-1][-1])
```

It prints the table row by row (the same numbers as in the figure) and then `LCS: MNG length 3`.

```figure The LCS table for MANGO (rows) and AMONG (columns). Walking back from the bottom-right corner: on a match step diagonally (green), otherwise move to the larger neighbour (blue). The matches met on the way spell the LCS.
<svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="LCS table for MANGO and AMONG with the traceback path from the bottom-right corner shaded, matches in green, giving the common subsequence MNG of length 3">
<rect width="560" height="340" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<text x="62" y="48" font-weight="bold"></text>
<text x="106" y="48" font-weight="bold">A</text>
<text x="150" y="48" font-weight="bold">M</text>
<text x="194" y="48" font-weight="bold">O</text>
<text x="238" y="48" font-weight="bold">N</text>
<text x="282" y="48" font-weight="bold">G</text>
<text x="26" y="87" font-weight="bold"></text>
<rect x="40" y="60" width="44" height="44" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="62" y="87">0</text>
<rect x="84" y="60" width="44" height="44" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="106" y="87">0</text>
<rect x="128" y="60" width="44" height="44" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="150" y="87">0</text>
<rect x="172" y="60" width="44" height="44" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="194" y="87">0</text>
<rect x="216" y="60" width="44" height="44" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="238" y="87">0</text>
<rect x="260" y="60" width="44" height="44" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="282" y="87">0</text>
<text x="26" y="131" font-weight="bold">M</text>
<rect x="40" y="104" width="44" height="44" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="62" y="131">0</text>
<rect x="84" y="104" width="44" height="44" fill="#fff" stroke="#c7cde6" stroke-width="1"/>
<text x="106" y="131" fill="#64748b">0</text>
<rect x="128" y="104" width="44" height="44" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="150" y="131" font-weight="bold">1</text>
<rect x="172" y="104" width="44" height="44" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/>
<text x="194" y="131" font-weight="bold">1</text>
<rect x="216" y="104" width="44" height="44" fill="#fff" stroke="#c7cde6" stroke-width="1"/>
<text x="238" y="131" fill="#64748b">1</text>
<rect x="260" y="104" width="44" height="44" fill="#fff" stroke="#c7cde6" stroke-width="1"/>
<text x="282" y="131" fill="#64748b">1</text>
<text x="26" y="175" font-weight="bold">A</text>
<rect x="40" y="148" width="44" height="44" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="62" y="175">0</text>
<rect x="84" y="148" width="44" height="44" fill="#fff" stroke="#c7cde6" stroke-width="1"/>
<text x="106" y="175" fill="#64748b">1</text>
<rect x="128" y="148" width="44" height="44" fill="#fff" stroke="#c7cde6" stroke-width="1"/>
<text x="150" y="175" fill="#64748b">1</text>
<rect x="172" y="148" width="44" height="44" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/>
<text x="194" y="175" font-weight="bold">1</text>
<rect x="216" y="148" width="44" height="44" fill="#fff" stroke="#c7cde6" stroke-width="1"/>
<text x="238" y="175" fill="#64748b">1</text>
<rect x="260" y="148" width="44" height="44" fill="#fff" stroke="#c7cde6" stroke-width="1"/>
<text x="282" y="175" fill="#64748b">1</text>
<text x="26" y="219" font-weight="bold">N</text>
<rect x="40" y="192" width="44" height="44" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="62" y="219">0</text>
<rect x="84" y="192" width="44" height="44" fill="#fff" stroke="#c7cde6" stroke-width="1"/>
<text x="106" y="219" fill="#64748b">1</text>
<rect x="128" y="192" width="44" height="44" fill="#fff" stroke="#c7cde6" stroke-width="1"/>
<text x="150" y="219" fill="#64748b">1</text>
<rect x="172" y="192" width="44" height="44" fill="#fff" stroke="#c7cde6" stroke-width="1"/>
<text x="194" y="219" fill="#64748b">1</text>
<rect x="216" y="192" width="44" height="44" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="238" y="219" font-weight="bold">2</text>
<rect x="260" y="192" width="44" height="44" fill="#fff" stroke="#c7cde6" stroke-width="1"/>
<text x="282" y="219" fill="#64748b">2</text>
<text x="26" y="263" font-weight="bold">G</text>
<rect x="40" y="236" width="44" height="44" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="62" y="263">0</text>
<rect x="84" y="236" width="44" height="44" fill="#fff" stroke="#c7cde6" stroke-width="1"/>
<text x="106" y="263" fill="#64748b">1</text>
<rect x="128" y="236" width="44" height="44" fill="#fff" stroke="#c7cde6" stroke-width="1"/>
<text x="150" y="263" fill="#64748b">1</text>
<rect x="172" y="236" width="44" height="44" fill="#fff" stroke="#c7cde6" stroke-width="1"/>
<text x="194" y="263" fill="#64748b">1</text>
<rect x="216" y="236" width="44" height="44" fill="#fff" stroke="#c7cde6" stroke-width="1"/>
<text x="238" y="263" fill="#64748b">2</text>
<rect x="260" y="236" width="44" height="44" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="282" y="263" font-weight="bold">3</text>
<text x="26" y="307" font-weight="bold">O</text>
<rect x="40" y="280" width="44" height="44" fill="#f1f2f8" stroke="#c7cde6" stroke-width="1"/>
<text x="62" y="307">0</text>
<rect x="84" y="280" width="44" height="44" fill="#fff" stroke="#c7cde6" stroke-width="1"/>
<text x="106" y="307" fill="#64748b">1</text>
<rect x="128" y="280" width="44" height="44" fill="#fff" stroke="#c7cde6" stroke-width="1"/>
<text x="150" y="307" fill="#64748b">1</text>
<rect x="172" y="280" width="44" height="44" fill="#fff" stroke="#c7cde6" stroke-width="1"/>
<text x="194" y="307" fill="#64748b">2</text>
<rect x="216" y="280" width="44" height="44" fill="#fff" stroke="#c7cde6" stroke-width="1"/>
<text x="238" y="307" fill="#64748b">2</text>
<rect x="260" y="280" width="44" height="44" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/>
<text x="282" y="307" font-weight="bold">3</text>
<text x="328" y="90" text-anchor="start">cell (i, j): LCS of the first</text>
<text x="328" y="110" text-anchor="start">i letters of MANGO and the</text>
<text x="328" y="130" text-anchor="start">first j letters of AMONG</text>
<text x="328" y="170" text-anchor="start" fill="#15803d">green: letters match,</text>
<text x="328" y="190" text-anchor="start" fill="#15803d">step diagonally</text>
<text x="328" y="225" text-anchor="start" fill="#2a3bd1">blue: copy the larger</text>
<text x="328" y="245" text-anchor="start" fill="#2a3bd1">neighbour, up or left</text>
<text x="328" y="285" text-anchor="start">greens, top to bottom:</text>
<text x="328" y="305" text-anchor="start" font-weight="bold">M, N, G spell MNG</text>
</g></svg>
```

### Worked example 3: more than one answer

1. The corner holds 3, so the LCS length is **3**.
2. The traceback, preferring "up" on ties, finds **MNG**. Preferring "left" on ties finds **ANG** instead: at the cell for MA against AMO both neighbours hold 1, and going left twice reaches the match of MANGO's A with AMONG's A.
3. Both are correct. Questions that ask for "the" LCS usually ask for its length, or give options of which several may be valid; questions that ask for the **number** of distinct LCSs need a second table counting paths.
4. Cost: $(m + 1)(n + 1)$ cells, $O(1)$ each. The length alone needs only two rows, $O(\min(m, n))$ space; recovering the string needs the full table (or a cleverer divide-and-conquer method).

Edit distance (the fewest insertions, deletions and substitutions turning one string into another) has the same shape: $E(i, j) = \min\big(E(i-1, j) + 1,\ E(i, j-1) + 1,\ E(i-1, j-1) + [x_i \ne y_j]\big)$.

## Matrix chain multiplication

Multiplying a $p \times q$ matrix by a $q \times r$ matrix takes $pqr$ scalar multiplications. Matrix multiplication is associative, so a product $A_1 A_2 \cdots A_n$ can be bracketed in many ways, and the costs differ enormously. Matrix $A_i$ is $p_{i-1} \times p_i$.

Let $M(i, j)$ be the least cost of computing $A_i \cdots A_j$. The **last** multiplication splits the chain at some $k$ into $(A_i \cdots A_k)(A_{k+1} \cdots A_j)$:

$$M(i, j) = \min_{i \le k < j} \Big( M(i, k) + M(k+1, j) + p_{i-1}\, p_k\, p_j \Big), \qquad M(i, i) = 0.$$

Fill the table by chain length: all chains of length 2, then 3, up to $n$. There are $\Theta(n^2)$ subproblems, each tries up to $n$ splits: $\Theta(n^3)$ time, $\Theta(n^2)$ space. The number of bracketings is the Catalan number $C_{n-1}$ (5 for four matrices, 4862 for ten), so trying them all is exponential.

```python
def matrix_chain(p):                     # matrix i is p[i-1] x p[i]
    n = len(p) - 1
    m = [[0] * (n + 1) for _ in range(n + 1)]
    split = [[0] * (n + 1) for _ in range(n + 1)]
    for length in range(2, n + 1):       # chain length
        for i in range(1, n - length + 2):
            j = i + length - 1
            m[i][j] = min(m[i][k] + m[k + 1][j] + p[i - 1] * p[k] * p[j]
                          for k in range(i, j))
            split[i][j] = next(k for k in range(i, j)
                               if m[i][k] + m[k + 1][j] + p[i - 1] * p[k] * p[j] == m[i][j])
    def paren(i, j):
        return f"A{i}" if i == j else f"({paren(i, split[i][j])} {paren(split[i][j] + 1, j)})"
    return m, paren(1, n)

m, best = matrix_chain([10, 20, 5, 30, 10])
print("m[1][2..4] =", m[1][2:], " m[2][3..4] =", m[2][3:], " m[3][4] =", m[3][4])
print("cheapest:", m[1][4], "multiplications as", best)
```

```text
m[1][2..4] = [1000, 2500, 3000]  m[2][3..4] = [3000, 2500]  m[3][4] = 1500
cheapest: 3000 multiplications as ((A1 A2) (A3 A4))
```

### Worked example 4: four matrices by hand

$A_1$ is $10 \times 20$, $A_2$ is $20 \times 5$, $A_3$ is $5 \times 30$, $A_4$ is $30 \times 10$; so $p = (10, 20, 5, 30, 10)$.

1. Length 2: $M(1,2) = 10 \cdot 20 \cdot 5 = 1000$; $M(2,3) = 20 \cdot 5 \cdot 30 = 3000$; $M(3,4) = 5 \cdot 30 \cdot 10 = 1500$.
2. $M(1,3)$: split at 1 gives $0 + 3000 + 10 \cdot 20 \cdot 30 = 9000$; at 2 gives $1000 + 0 + 10 \cdot 5 \cdot 30 = 2500$. So **2500**.
3. $M(2,4)$: at 2 gives $0 + 1500 + 20 \cdot 5 \cdot 10 = 2500$; at 3 gives $3000 + 0 + 20 \cdot 30 \cdot 10 = 9000$. So **2500**.
4. $M(1,4)$: at 1, $0 + 2500 + 10 \cdot 20 \cdot 10 = 4500$; at 2, $1000 + 1500 + 10 \cdot 5 \cdot 10 = 3000$; at 3, $2500 + 0 + 10 \cdot 30 \cdot 10 = 5500$. Minimum **3000**, as $(A_1 A_2)(A_3 A_4)$.
5. For contrast, the worst of the five bracketings, $(A_1(A_2 A_3))A_4$, costs 12,000: four times as much for the same product.

## Shortcuts and traps

- **Greedy or DP?** If an exchange argument works, greedy. If a small counterexample breaks the greedy rule (coins 1, 3, 4; 0/1 knapsack), it's DP.
- **Activity selection sorts by finish time**, not start time or length. Weighted activity selection (each talk has a value) is DP, not greedy.
- **Huffman**: the total cost is unique even when ties give different trees. Average code length = total cost ÷ total frequency. The sum of the internal node weights is the total cost.
- **Fractional knapsack is greedy; 0/1 knapsack is DP**, $\Theta(nW)$, pseudo-polynomial.
- **Master theorem**: compare $f(n)$ with $n^{\log_b a}$ *polynomially*. $n \log n$ against $n$ is case 2 with $k = 1$, not case 3. Check regularity in case 3.
- **Change of variables** for $\sqrt n$; **recursion trees** for unequal splits.
- **Counting subproblems**: LCS $\Theta(mn)$, matrix chain $\Theta(n^2)$ subproblems and $\Theta(n^3)$ time, knapsack $\Theta(nW)$.
- **Matrix chain**: the term is $p_{i-1}\,p_k\,p_j$ (outer dimensions of the two halves and the shared inner one). Off-by-one errors in $p$'s indices are the usual slip.
- **Memoisation and tabulation** have the same asymptotic cost; memoisation computes only the subproblems actually needed, tabulation avoids recursion overhead.
- **Classic DP problems** worth recognising: coin change, rod cutting, longest increasing subsequence ($O(n^2)$, or $O(n \log n)$ with binary search), edit distance, subset sum, optimal BST, and the shortest-path DPs (Bellman–Ford, Floyd–Warshall) in [MST and shortest paths](/lessons/mst-and-shortest-paths).

## Test yourself

<details><summary>1. Five letters have probabilities 0.40, 0.30, 0.15, 0.10 and 0.05. What is the average length of a Huffman code, in bits per letter?</summary>

Merges: $0.05 + 0.10 = 0.15$; $0.15 + 0.15 = 0.30$; $0.30 + 0.30 = 0.60$; $0.40 + 0.60 = 1.00$. Sum of merged weights $= 0.15 + 0.30 + 0.60 + 1.00 = $ **2.05** bits. (Code lengths 1, 2, 3, 4, 4.)
</details>

<details><summary>2. Solve T(n) = 4T(n/2) + n squared times log n, and T(n) = T(n/2) + T(n/4) + n.</summary>

First: $n^{\log_2 4} = n^2$, and $f(n) = n^2 \log n$ is case 2 with $k = 1$: $\Theta(n^2 \log^2 n)$. Second: level costs $n, \frac34 n, \frac{9}{16} n, \dots$ shrink geometrically, so the root dominates: $\Theta(n)$.
</details>

<details><summary>3. Talks are requested at (0, 3), (2, 4), (3, 6), (1, 7), (5, 8), (6, 9), (4, 10), (8, 11), (9, 12), (11, 14), (10, 15). How many can one hall hold?</summary>

Sorted by finish time: take (0, 3); the next talk starting at 3 or later with the earliest finish is (3, 6); then (6, 9); then (9, 12). Nothing left starts at 12 or later. **4 talks**, and a brute-force check agrees that 5 is impossible.
</details>

<details><summary>4. What is the length of a longest common subsequence of KITTEN and SITTING?</summary>

**4**: ITTN (I, T, T, N appear in order in both). The DP table's corner gives 4.
</details>

<details><summary>5. Matrices of sizes 5 by 10, 10 by 3, 3 by 12 and 12 by 5 are to be multiplied. What is the least number of scalar multiplications?</summary>

$p = (5, 10, 3, 12, 5)$. $M(1,2) = 150$, $M(2,3) = 360$, $M(3,4) = 180$, $M(1,3) = 330$, $M(2,4) = 330$, and $M(1,4) = \min(0 + 330 + 250,\ 150 + 180 + 75,\ 330 + 0 + 300) = $ **405**, as $(A_1 A_2)(A_3 A_4)$.
</details>

<details><summary>6. Sorted files of 20, 30, 10, 5 and 30 records are to be merged two at a time into one file, where merging files of p and q records costs p + q. What is the least total cost?</summary>

Always merge the two smallest: 15, 35, 60, 95. Total **205**.
</details>

<details><summary>7. A 0/1 knapsack of capacity 10 has items of weights 6, 5, 5 and values 30, 20, 20. What do greedy-by-ratio and DP give?</summary>

Ratios 5, 4, 4. Greedy takes the 6 kg item (Rs 30), then nothing else fits: **Rs 30**. DP takes the two 5 kg items: **Rs 40**.
</details>

<details><summary>8. Why is the 0/1 knapsack DP, which runs in time order nW, not a polynomial-time algorithm?</summary>

Input size is measured in bits. $W$ takes only about $\log_2 W$ bits to write down, so $nW$ can be exponential in the input size: doubling the number of bits in $W$ squares $W$. The algorithm is **pseudo-polynomial**, polynomial in the numeric value of $W$ but not in its length.
</details>
